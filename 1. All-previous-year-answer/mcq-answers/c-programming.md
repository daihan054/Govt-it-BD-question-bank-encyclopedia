<!-- TOC START -->
**Table of Contents** — 10 subtopics · 165 questions

- [Output Tracing (47)](#output-tracing-47)
- [Control Statements & Loops (29)](#control-statements--loops-29)
- [Data Types & Variables (22)](#data-types--variables-22)
- [Arrays & Functions (18)](#arrays--functions-18)
- [Operators & Expressions (17)](#operators--expressions-17)
- [Pointers & Memory Allocation (12)](#pointers--memory-allocation-12)
- [Programming Concepts (7)](#programming-concepts-7)
  - [Programming & OOP Concepts (6)](#programming--oop-concepts-6)
- [Recursion (7)](#recursion-7)
- [Storage Classes & Scope (4)](#storage-classes--scope-4)
- [Flowcharts & Algorithms (2)](#flowcharts--algorithms-2)

<!-- TOC END -->

---

## Output Tracing (47)

1. **What is the final value of x?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 769]*  
   ```c
   x = 0;
   for (i=1; i<=5; i++) {
   if (i % 2 == 0) continue;
   x = x + 1;
   }
   ```

   (a) 15  
   (b) 9  
   (c) 6  
   (d) 12

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: ছাপানো অপশনগুলোর কোনোটিই নয়, x-এর শেষ মান 3।** `i` জোড় হলে `continue` ওই পাকটা ছেড়ে দেয়, তাই `x` বাড়ে শুধু `i` = 1, 3 আর 5-এর সময়, মানে মোট 3 বার।

   **আগে বেসিকটা বুঝি**

   **Loop** মানে একই কাজ বারবার করা। প্রতিবার ঘোরাকে বলে এক **iteration** (এক পাক)। এই code-এর অংশগুলো হলো:

   - `i=1`: গোনা শুরু 1 থেকে।
   - `i<=5`: `i` যতক্ষণ 5 বা তার কম, ততক্ষণ loop চলবে।
   - `i++`: প্রতি পাকের শেষে `i` 1 করে বাড়ে।
   - `i % 2 == 0`: `%` দিলে ভাগশেষ পাওয়া যায়। 2 দিয়ে ভাগ করে ভাগশেষ 0 মানে `i` জোড়।
   - `continue`: "এই পাকের বাকি কাজ বাদ, পরের পাকে যাও"। `for` loop-এ তখন সোজা `i++`-এ চলে যায়, এরপর আবার শর্ত দেখে।

   তাই `i` জোড় হলে নিচের লাইন `x = x + 1` আর চলে না।

   **এবার প্রশ্নটা সমাধান করি**

   শুরুতে `x = 0`। এক পাক এক পাক করে দেখি:

   | i | i জোড়? | কী হলো | x |
   |---|---|---|---|
   | 1 | না | `x = x + 1` চলল | 1 |
   | 2 | হ্যাঁ | `continue`, বাদ | 1 |
   | 3 | না | `x = x + 1` চলল | 2 |
   | 4 | হ্যাঁ | `continue`, বাদ | 2 |
   | 5 | না | `x = x + 1` চলল | **3** |

   এরপর `i` হয় 6, আর `6 <= 5` মিথ্যা, তাই loop শেষ। `x` = **3**। এই মান কোনো অপশনে নেই, সম্ভবত প্রশ্ন ছাপাতে ভুল হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 15 = 1+2+3+4+5। `continue` না থাকলে আর লাইনটি `x = x + i` হলে এটি আসত।
   - (b) 9 = 1+3+5, মানে বিজোড় সংখ্যাগুলোর যোগফল। লাইনটি `x = x + i` হলে এটিই উত্তর হতো।
   - (c) 6 = 2+4, মানে জোড় সংখ্যাগুলোর যোগফল।
   - (d) 12 এই code-এর কোনো হিসাবেই আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `continue` শুধু **চলতি পাকের** বাকি অংশ বাদ দেয়, loop চলতে থাকে। `break` **পুরো loop** থামিয়ে দেয়।
   - `continue`-এর পর `for` loop যায় update অংশে (`i++`), কিন্তু `while` ও `do-while` যায় সরাসরি শর্তে।
   - `x = x + 1` গোনে কতবার চলল, আর `x = x + i` মানগুলো যোগ করে। এই পার্থক্যটা আগে দেখে নিন।
   - `i % 2 == 0` মানে জোড়, `i % 2 != 0` মানে বিজোড়।

   </blockquote>
   </details>

2. **What is the output for the following C code segment?** *[Combined Bank Senior Officer (IT) 2025 NPU PreliAna 42], [Combined Bank Senior Officer (IT) 2025 NPU PreliAna 73], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 821]*  
   ```c
   int i;
   if ( printf ("0") ) i = 5;
   else i = 3;
   printf("%d", i);
   ```

   (a) 3  
   (b) 5  
   (c) 03  
   (d) 05

   answer: d — 05  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 05।** `if`-এর ভেতরের `printf` নিজেই পর্দায় 0 লেখে, তারপর শর্তটা সত্য হয় বলে `i` হয় 5, আর সেই 5 বসে 0-এর ঠিক পাশে।

   **আগে বেসিকটা বুঝি**

   `printf()` একটি **function**, মানে একটি তৈরি করা কাজ, যেটা নাম ধরে ডাকলে চলে। `printf` দুটি কাজ করে:

   - (১) পর্দায় লেখা দেখায়।
   - (২) কাজ শেষে একটি সংখ্যা ফেরত দেয়। সংখ্যাটি হলো **কয়টি character ছাপা হলো**। এই ফেরত দেওয়া মানকে বলে **return value**।

   `printf("0")` ছাপে একটিমাত্র character, তাই ফেরত দেয় **1**।

   আর C-তে `if` শর্তকে সংখ্যা হিসেবে দেখে: মান **0 হলে মিথ্যা**, 0 ছাড়া **যেকোনো কিছু হলে সত্য**।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | যে code চলে | পর্দায় | কী হলো |
   |---|---|---|---|
   | ধাপ ১ | `printf("0")` | `0` | ফেরত এল 1 |
   | ধাপ ২ | `if (1)` | `0` | 1 সত্য, তাই `i = 5`, `else` বাদ |
   | ধাপ ৩ | `printf("%d", i)` | `05` | আগের 0-এর পাশে 5 বসল |

   মাঝে কোনো space বা `\n` (নতুন লাইন) নেই, তাই দুটি লেখা জোড়া লেগে output হয় **05**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3: শর্তকে মিথ্যা ধরা হয়েছে, আবার শর্তের ভেতরে ছাপা 0-ও ভুলে যাওয়া হয়েছে।
   - (b) 5: `i`-এর মান ঠিক, কিন্তু শর্ত পরীক্ষার সময় যে 0 ছাপা হয়ে গেছে, সেটা বাদ পড়েছে।
   - (c) 03: `"0"` লেখা দেখে অনেকে ভাবেন `printf` 0 ফেরত দেয়। আসলে ফেরত দেয় character-এর সংখ্যা, 1।

   **পরীক্ষার জন্য মনে রাখুন**

   - `printf()` ফেরত দেয় কয়টি character ছাপা হলো (error হলে negative সংখ্যা)।
   - `scanf()` ফেরত দেয় কয়টি মান ঠিকমতো পড়া গেল (কিছু পড়ার আগেই input শেষ হলে `EOF`)।
   - `puts()` সফল হলে একটি non-negative মান ফেরত দেয়।
   - `printf("%d", printf("Hello"))` ছাপে `Hello5`: ভেতরেরটা আগে চলে, তারপর 5টি অক্ষরের হিসাব ছাপা হয়।
   - `if (printf(""))` মিথ্যা, কারণ খালি string-এ 0টি character।

   </blockquote>
   </details>

3. **What is the value printed by the following program? (05)** *[BREB Assistant Programmer 21.12.2025 BTBX 311]*

   ```c
   #include <stdio.h>
   int f(int *a, int n) {
       if (n <= 0) return 0;
       else if (*a % 2 == 0) return *a + f(a + 1, n - 1);
       else return *a - f(a + 1, n - 1);
   }
   int main() {
       int a[] = {12, 7, 13, 4, 11, 6};
       printf("%d", f(a, 6));
       return 0;
   }
   ```

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: 15।** function-টি array-র প্রতিটি সংখ্যা দেখে: জোড় হলে বাকি অংশের ফল যোগ করে, বিজোড় হলে বাকি অংশের ফল বিয়োগ করে। (প্রশ্নে কোনো অপশন নেই, তাই ছাপা মানটিই উত্তর।)

   **আগে বেসিকটা বুঝি**

   - `int a[] = {12, 7, 13, 4, 11, 6}`: এটি একটি **array**, মানে পাশাপাশি রাখা 6টি সংখ্যা।
   - `int *a`: এটি একটি **pointer**, যা একটি ঘরের ঠিকানা রাখে। `*a` মানে ওই ঠিকানার ঘরে যে মান আছে।
   - `a + 1`: পরের ঘরের ঠিকানা।
   - `n`: আর কয়টি সংখ্যা বাকি আছে।
   - `*a % 2 == 0`: 2 দিয়ে ভাগশেষ 0, মানে সংখ্যাটি জোড়।

   `f` নিজের ভেতরে আবার `f`-কে ডাকে। একে বলে **recursion**। প্রতি ডাকে array-র একটি সংখ্যা কমে যায়। `n <= 0` হলে আর ডাকে না, সোজা 0 ফেরত দেয়। থামার এই শর্তের নাম **base case**।

   নিয়মটা তাহলে এমন:

   - সংখ্যা জোড় হলে ফল = সংখ্যা **+** বাকিদের ফল
   - সংখ্যা বিজোড় হলে ফল = সংখ্যা **−** বাকিদের ফল

   **এবার প্রশ্নটা সমাধান করি**

   12-এর ফল জানতে 7-এর ফল লাগে, 7-এর জন্য 13-এর ফল লাগে, এভাবে শেষ পর্যন্ত। তাই হিসাব শুরু করতে হয় **শেষ সংখ্যা থেকে**।

   ![ছয়টি সংখ্যা 12, 7, 13, 4, 11, 6 এবং ডান থেকে বামে ফেরত আসা মান 6, 5, 9, 4, 3, 15](images/c-programming-recursion-even-odd-0003.svg)
   *ডান দিক থেকে পড়ুন: নিচের প্রতিটি মান তার বাম পাশের সংখ্যার হিসাবে কাজে লাগে।*

   | ধাপ | সংখ্যা | জোড় না বিজোড় | হিসাব | ফেরত |
   |---|---|---|---|---|
   | ধাপ ১ | 6 | জোড় | 6 + 0 | 6 |
   | ধাপ ২ | 11 | বিজোড় | 11 − 6 | 5 |
   | ধাপ ৩ | 4 | জোড় | 4 + 5 | 9 |
   | ধাপ ৪ | 13 | বিজোড় | 13 − 9 | 4 |
   | ধাপ ৫ | 7 | বিজোড় | 7 − 4 | 3 |
   | ধাপ ৬ | 12 | জোড় | 12 + 3 | **15** |

   ধাপ ১-এর 0 এসেছে base case থেকে, কারণ 6-এর পরে আর কোনো সংখ্যা নেই। `main` সবশেষে ছাপে **15**।

   **পরীক্ষার জন্য মনে রাখুন**

   - Recursion-এর হিসাব **base case থেকে উল্টো দিকে** করুন, তাহলে যোগ-বিয়োগের চিহ্নে ভুল হয় না।
   - বিয়োগ থাকলে তার পরের পুরো অংশের চিহ্ন উল্টে যায়। তাই "জোড়গুলো যোগ, বিজোড়গুলো বিয়োগ" করে সোজা হিসাব করলে ভুল হবে।
   - `*(a+1)` আর `a[1]` একই জিনিস। `a + 1` এক **element** এগোয়, এক byte নয়।
   - Base case না থাকলে function থামে না, শেষে **stack overflow** হয় (function-এর জন্য রাখা memory ফুরিয়ে যায়)।

   </blockquote>
   </details>

4. **(a) Find the output of this program.** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 230]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: দেওয়া সম্ভব নয়, কারণ প্রশ্নে program-টিই নেই।** "Find the output of this program" লেখা আছে, কিন্তু code ছাপা হয়নি, অপশনও নেই।

   **আগে বেসিকটা বুঝি**

   এটি মূল প্রশ্নপত্রের একটি লিখিত প্রশ্নের (a) অংশ ছিল। **Output** মানে program চালালে পর্দায় যা দেখা যায়। সেটা বের করতে code-এর প্রতিটি লাইন লাগে, তাই code ছাড়া উত্তর অনুমান করা ঠিক হবে না।

   **এবার প্রশ্নটা সমাধান করি**

   পরীক্ষায় code দেওয়া থাকলে এভাবে এগোবেন। একে বলে **tracing**, মানে নিজে computer সেজে লাইন ধরে ধরে চলা:

   - ধাপ ১: একটি ছোট table বানান, প্রতিটি variable-এর জন্য একটি column।
   - ধাপ ২: একটি করে লাইন পড়ুন আর যে variable বদলাল, তার নতুন মান লিখুন।
   - ধাপ ৩: Loop থাকলে প্রতি পাকের জন্য একটি করে row লিখুন।
   - ধাপ ৪: `printf` বা `cout` পেলে যা ছাপা হয় ঠিক তা-ই লিখুন, space আর নতুন লাইনসহ।

   ছোট উদাহরণ: `int i = 5; printf("%d ", i++); printf("%d", i);`। প্রথম `printf` পুরোনো মান 5 ছাপে, তারপর `i` হয় 6, দ্বিতীয়টি ছাপে 6। Output `5 6`।

   **পরীক্ষার জন্য মনে রাখুন**

   - `i++` আগে পুরোনো মান দেয়, পরে বাড়ায়। `++i` আগে বাড়ায়, পরে নতুন মান দেয়।
   - দুটি `int` ভাগ করলে দশমিক অংশ বাদ যায়: `7 / 2` = 3।
   - `printf("%d", 'A')` ছাপে 65, কারণ `%d` অক্ষরের ASCII code দেখায়।
   - `\n` না থাকলে পরের লেখা আগেরটির ঠিক পাশে বসে।

   </blockquote>
   </details>

5. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 884]*
   ```cpp
   int main() {
   int x=3, y=2;
   if (x==3)
   y=2;
   else
   y=3;
   cout<<x<<" "<<y<<endl;
   return 0;
   }
   ```
   (a) 3 3  
   (b) 3 2  
   (c) 2 3  
   (d) 3 1

   answer: b — 3 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 3 2।** `x`-এর মান 3, তাই শর্ত সত্য হয়, `y` হয় 2, আর `cout` দুটি মান মাঝে space দিয়ে ছাপে।

   **আগে বেসিকটা বুঝি**

   - `int x=3, y=2;`: দুটি variable (মান রাখার নাম দেওয়া ঘর)। `x`-এ 3, `y`-তে 2।
   - `x==3`: দুটি সমান চিহ্ন মানে **তুলনা**, "x কি 3-এর সমান?" এতে `x` বদলায় না।
   - `y=2`: একটি সমান চিহ্ন মানে **assignment**, "y-তে 2 রাখো"।
   - `if ... else`: শর্ত সত্য হলে `if`-এর কাজ, মিথ্যা হলে `else`-এর কাজ। দুটির **একটিই** চলে, কখনো দুটি একসঙ্গে নয়।
   - `cout<<`: C++-এ পর্দায় ছাপার উপায়। `" "` একটি space ছাপে, `endl` নতুন লাইনে নিয়ে যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: শুরুতে `x = 3`, `y = 2`।
   - ধাপ ২: `x==3` মানে `3==3`, সত্য।
   - ধাপ ৩: তাই `y=2` চলে। `y` আগেও 2 ছিল, এখনো 2। `else`-এর `y=3` বাদ।
   - ধাপ ৪: `cout` ছাপে `x`, তারপর space, তারপর `y`: **3 2**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3 3 আসত `else` চললে, কিন্তু শর্ত সত্য।
   - (c) 2 3-এ মান দুটি উল্টে গেছে। `cout`-এ আগে `x`, পরে `y`।
   - (d) 3 1: code-এর কোথাও `y`-তে 1 রাখা হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - `==` তুলনা করে, `=` মান বসায়। `if (x = 3)` লিখলে `x`-এ 3 বসে এবং শর্ত সব সময় সত্য হয়।
   - `{ }` না দিলে `if` বা `else`-এর অধীনে শুধু **পরের একটি statement** থাকে।
   - `cout`-এ যে ক্রমে `<<` দিয়ে লেখা থাকে, সে ক্রমেই ছাপা হয়।
   - `endl` নতুন লাইনে নেয় এবং জমে থাকা output সঙ্গে সঙ্গে পাঠিয়ে দেয় (flush)।

   </blockquote>
   </details>

6. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 884]*
   ```cpp
   int fun(int *p) {
   *p = *p + 10;
   return *p;
   }
   int main() {
   int x = 5;
   cout << fun(&x);
   return 0;
   }
   ```
   (a) 15  
   (b) 10  
   (c) 25  
   (d) 5

   answer: a — 15  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 15।** `fun`-কে `x`-এর ঠিকানা দেওয়া হয়েছে, তাই সে আসল `x`-এ 10 যোগ করে 15 বানায় এবং সেই মানই ফেরত দেয়।

   **আগে বেসিকটা বুঝি**

   Memory-র প্রতিটি ঘরের একটি **address** (ঠিকানা) আছে, যেমন বাড়ির নম্বর। যে variable অন্য একটি variable-এর address রাখে, তাকে বলে **pointer**।

   - `&x` = `x`-এর address।
   - `int *p` = `p` একটি pointer, যা একটি `int`-এর address রাখবে।
   - `*p` = `p` যে ঠিকানা ধরে আছে, সেই ঘরের মান।

   ![main-এর x ঘরে 5 বদলে 15 হচ্ছে, আর fun-এর p সেই x-এর দিকে নির্দেশ করছে](images/c-programming-pointer-pass-address-0006.svg)
   *`p`-এর তীর আসল `x`-এর দিকে, তাই `*p` বদলালে `x`-ই বদলায় (1000 একটি কাল্পনিক address)।*

   `fun(&x)` লেখায় `x`-এর মানের copy নয়, তার **address** পাঠানো হয়। এভাবে পাঠানোকে বলে **pass by pointer** (call by address)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `main`-এ `x = 5`।
   - ধাপ ২: `fun(&x)` ডাকা হলো। এখন `p` ধরে আছে `x`-এর address, তাই `*p` = 5।
   - ধাপ ৩: `*p = *p + 10` মানে 5 + 10 = 15, আর সেটা রাখা হলো ওই ঘরেই। এখন `x` = 15।
   - ধাপ ৪: `return *p;` ফেরত দেয় 15, `cout` ছাপে **15**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 10 হলো শুধু যোগ করা সংখ্যাটি, আগের 5 বাদ পড়েছে।
   - (c) 25 আসত 10 দুইবার যোগ হলে, কিন্তু `fun` একবারই ডাকা হয়েছে।
   - (d) 5 হলো `x`-এর পুরোনো মান। কিন্তু ছাপা হচ্ছে `fun`-এর ফেরত দেওয়া মান।

   **পরীক্ষার জন্য মনে রাখুন**

   | পদ্ধতি | কীভাবে লেখে | আসল variable বদলায়? |
   |---|---|---|
   | Pass by value | `void f(int a)`, ডাক `f(x)` | না, copy-তে কাজ হয় |
   | Pass by pointer | `void f(int *a)`, ডাক `f(&x)` | হ্যাঁ, `*a` দিয়ে |
   | Pass by reference (শুধু C++) | `void f(int &a)`, ডাক `f(x)` | হ্যাঁ, `a` হলো `x`-এর আরেক নাম |

   - Pass by pointer-এর সবচেয়ে পরিচিত উদাহরণ `swap(&a, &b)`।
   - `&` দেয় address, `*` দেয় সেই address-এর মান।

   </blockquote>
   </details>

7. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 906], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 511 (ET: ANZA)]*
   ```c
   int main() {
   int x = 107;
   char y = 'Q';
   printf("%c%d",x, y);
   return 0;
   }
   ```
   (a) 107, Q  
   (b) k, 81  
   (c) k, Q  
   (d) Q, K

   answer: b — k, 81  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) k, 81।** `%c` 107 সংখ্যাটিকে অক্ষর হিসেবে দেখায়, সেটি `k`; আর `%d` অক্ষর `'Q'`-কে সংখ্যা হিসেবে দেখায়, সেটি 81।

   **আগে বেসিকটা বুঝি**

   Computer অক্ষর চেনে না, চেনে শুধু সংখ্যা। তাই প্রতিটি অক্ষরের একটি নম্বর ঠিক করা আছে। এই তালিকার নাম **ASCII**। যেমন `'A'` = 65, `'a'` = 97।

   তাই C-তে `char y = 'Q';` লিখলে `y`-এর ঘরে আসলে `'Q'`-এর নম্বরটি থাকে।

   **Format specifier** (`%` দিয়ে শুরু চিহ্ন) `printf`-কে বলে মানটি কী চেহারায় দেখাতে হবে:

   - `%c` = character, মানে "এই নম্বরের অক্ষরটি দেখাও"
   - `%d` = decimal, মানে "সংখ্যাটিই দেখাও"

   ![ASCII table: decimal 81 হলো Q আর 107 হলো k](images/c-programming-ascii-table.png)
   *Decimal 81-এর পাশে Q, আর 107-এর পাশে k দেখুন। Source: Wikimedia Commons.*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রথম `%c` পায় `x` = 107। Table মুখস্থ না থাকলে গুনুন: `'a'` = 97, তাই 107 হলো `a`-র 10 ঘর পরের অক্ষর: b, c, d, e, f, g, h, i, j, **k**।
   - ধাপ ২: এরপর `%d` পায় `y` = `'Q'`। `'A'` = 65, আর Q হলো A-র 16 ঘর পরে, তাই 65 + 16 = **81**।
   - ধাপ ৩: `"%c%d"`-এর মাঝে কিছু নেই, তাই পর্দায় আসলে দেখা যায় `k81`।

   অপশনে comma ও space বাড়তি ছাপা হয়েছে, তবে মান দুটি শুধু (b)-তেই ঠিক।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 107, Q আসত specifier দুটি উল্টো হলে, মানে `"%d%c"`।
   - (c) k, Q আসত দুটিই `%c` হলে।
   - (d) Q, K-তে ক্রমও উল্টো, আবার 107 হলো ছোট হাতের `k`, বড় হাতের `K` হলো 75।

   **পরীক্ষার জন্য মনে রাখুন**

   - `'0'` = 48, `'A'` = 65, `'Z'` = 90, `'a'` = 97, `'z'` = 122, space = 32।
   - ছোট হাতের অক্ষর = বড় হাতের অক্ষর + 32। তাই `'q'` = 81 + 32 = 113।
   - `%d`/`%i` int, `%c` char, `%f` float/double, `%s` string, `%u` unsigned, `%x` hex, `%o` octal, `%p` pointer।

   </blockquote>
   </details>

8. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 906], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 511 (ET: ANZA)]*
   ```c
   int main() {
   int data [2][3][2]={0,1,2,3,4,5,6,7,8,9,10,11};
   int i=0,j=2, k = 1;
   printf("%d\n", data [i][j][k]);
   return 0;
   }
   ```
   (a) 0  
   (b) 5  
   (c) 6  
   (d) 11

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 5।** `data[0][2][1]` মানে প্রথম block-এর শেষ row-এর দ্বিতীয় column, আর সেই ঘরে আছে 5।

   **আগে বেসিকটা বুঝি**

   `int data[2][3][2]` একটি 3D array। তিনটি সংখ্যা বাম থেকে ডানে তিনটি জিনিস বলে:

   - প্রথম `2` = মোট 2টি **block** (প্রতিটি block আসলে একটি 2D array, মানে একটি ছোট table)
   - দ্বিতীয় `3` = প্রতিটি block-এ 3টি **row**
   - তৃতীয় `2` = প্রতিটি row-তে 2টি **column**

   তাই মোট ঘর = 2 × 3 × 2 = 12টি, আর `{0,1,2,...,11}`-এ ঠিক 12টি মান দেওয়া আছে।

   মানগুলো কোন ঘরে কোনটা বসে? C আগে একটি row ভরে, তারপর পরের row-তে যায়। একটি block-এর সব row ভরে গেলে পরের block শুরু হয়। এই নিয়মের নাম **row-major order**। তাই ঘরগুলো এমন হয়:

   ![int data[2][3][2] কে দুটি block হিসেবে আঁকা; block 0-এর row 2, column 1 ঘরে 5](images/c-programming-3d-array-2x3x2-blocks.svg)
   *সবুজ ঘরটি দেখুন: block 0, row 2, column 1।*

   মনে রাখুন, C-তে গোনা শুরু হয় **0** থেকে। তাই প্রথম block হলো block 0, আর তৃতীয় row হলো row 2।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `i=0, j=2, k=1`, তাই `data[i][j][k]` মানে `data[0][2][1]`।
   - ধাপ ২: `[0]` = block 0। এর তিনটি row হলো `{0,1}`, `{2,3}`, `{4,5}`।
   - ধাপ ৩: `[2]` = row 2, অর্থাৎ `{4,5}`।
   - ধাপ ৪: `[1]` = column 1, অর্থাৎ দ্বিতীয় মান **5**। এটাই output।

   **ছবি না এঁকে হিসাব করার উপায়:** `data[0][2][1]`-এর আগে কতগুলো ঘর পার হতে হয়, সেটা গুনুন। একটি block-এ 3 × 2 = 6টি ঘর, একটি row-তে 2টি ঘর।

   $$\text{position} = 0 \times 6 + 2 \times 2 + 1 = 5$$

   এখানে মানগুলো 0 থেকে পরপর সাজানো, তাই 5 নম্বর position-এর মানও 5।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0 আছে `data[0][0][0]`-এ, একদম প্রথম ঘরে।
   - (c) 6 আছে `data[1][0][0]`-এ। block 0 শেষ হওয়ার পর block 1-এর প্রথম ঘর এটি।
   - (d) 11 আছে `data[1][2][1]`-এ, একদম শেষ ঘরে। `i`-এর মান 1 হলে এটি উত্তর হতো।

   **পরীক্ষার জন্য মনে রাখুন**

   - `a[X][Y][Z]`: X টি block, প্রতি block-এ Y টি row, প্রতি row-তে Z টি column। মোট element = X × Y × Z।
   - `a[i][j][k]`-এর position = i × (Y × Z) + j × Z + k। 2D `a[R][C]`-তে `a[i][j]`-এর position = i × C + j।
   - Address = base address + position × একটি element-এর size।
   - Array declare করার সময় মান দেওয়া থাকলে শুধু **প্রথম** সংখ্যাটি খালি রাখা যায়: `int a[][3][2] = {...};`
   - C ও C++ row-major order মানে, Fortran ও MATLAB column-major order মানে।

   </blockquote>
   </details>

9. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 907], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 511 (ET: ANZA)]*
   ```c
   int main() {
   int i= 11, j = 3;
   printf("%d\n", i|j);
   return 0;
   }
   ```
   (a) 11  
   (b) 12  
   (c) 13  
   (d) 14

   answer: a — 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 11।** 11 আর 3-কে binary-তে লিখে OR করলে আবার 11-ই পাওয়া যায়, কারণ 3-এর সব 1 আগে থেকেই 11-এর মধ্যে আছে।

   **আগে বেসিকটা বুঝি**

   Computer সংখ্যা রাখে **binary**-তে, মানে শুধু 0 আর 1 দিয়ে। প্রতিটি 0 বা 1-কে বলে **bit**। ডান থেকে বামে bit-গুলোর মূল্য 1, 2, 4, 8, ...

   - 11 = 8 + 2 + 1, তাই binary-তে `1011`
   - 3 = 2 + 1, তাই binary-তে `0011`

   `|` হলো **bitwise OR**। এটি একই জায়গার দুটি bit মেলায়: **অন্তত একটি 1 হলে ফল 1**, দুটিই 0 হলে ফল 0।

   দুটি দাগের `||` কিন্তু আলাদা জিনিস। ওটা logical OR, শুধু সত্য (1) বা মিথ্যা (0) দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   একই column-এর দুটি bit মিলিয়ে নিচে ফল লিখি:

   | Bit-এর মূল্য | 8 | 4 | 2 | 1 |
   |---|---|---|---|---|
   | `i` = 11 | 1 | 0 | 1 | 1 |
   | `j` = 3 | 0 | 0 | 1 | 1 |
   | `i\|j` | **1** | **0** | **1** | **1** |

   ফল `1011` = 8 + 0 + 2 + 1 = **11**। `%d` এটিকে সাধারণ সংখ্যা হিসেবে ছাপে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 12 = `1100`। এতে মূল্য 4-এর bit 1, কিন্তু 11 বা 3 কারও ওই bit 1 নয়।
   - (c) 13 = `1101`। এখানেও মূল্য 4-এর bit 1, যা আসা সম্ভব নয়।
   - (d) 14 হলো 11 + 3। `|` যোগ করে না, bit মেলায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Operator | নাম | 11 ও 3 দিয়ে ফল |
   |---|---|---|
   | `&` | AND (দুটিই 1 হলে 1) | 3 |
   | `\|` | OR (অন্তত একটি 1 হলে 1) | 11 |
   | `^` | XOR (দুটি আলাদা হলে 1) | 8 |
   | `~` | NOT (bit উল্টে দেয়) | `~11` = -12 |
   | `<<` | left shift | `11 << 1` = 22 |
   | `>>` | right shift | `11 >> 1` = 5 |

   - `11 || 3` = 1, কারণ `||` শুধু সত্য-মিথ্যা দেখে।
   - Non-negative সংখ্যায় `x | y` কখনো বড় সংখ্যাটির চেয়ে ছোট হয় না।
   - `~x` = -(x + 1)।

   </blockquote>
   </details>

10. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 904], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 509 (ET: ANZA)], [Officer (IT) 2024 NPU PreliAna 71]*
   ```c
   int main() {
   int x=20, y=10, z=5;
   printf("%d", x>y>z);
   return 0;
   }
   ```
   (a) 20  
   (b) 10  
   (c) 0  
   (d) 1

   answer: c — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 0।** C আগে `20>10` দেখে 1 পায়, তারপর দেখে `1>5`, যা মিথ্যা, তাই 0 ছাপে।

   **আগে বেসিকটা বুঝি**

   দুটি কথা জানলেই এই প্রশ্ন সহজ:

   - (১) `>` একটি তুলনা করে এবং ফল দেয় একটি **সংখ্যা**: সত্য হলে **1**, মিথ্যা হলে **0**। বড় সংখ্যাটি ফেরত দেয় না।
   - (২) সমান গুরুত্বের operator পাশাপাশি থাকলে কোনটি আগে হবে, সেই নিয়মকে বলে **associativity**। `>`-এর জন্য নিয়ম হলো **বাম থেকে ডানে**।

   তাই `x>y>z` মানে `(x>y)>z`। একই রকম উদাহরণ `100 / 10 * 10`: বাম থেকে আগে `100 / 10` = 10, পরে `10 * 10` = 100।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `x=20`, `y=10`, `z=5` বসালে পাই `(20>10)>5`।
   - ধাপ ২: `20>10` সত্য, তাই এর জায়গায় বসে **1**। এখানেই 20 আর 10 হারিয়ে গেল।
   - ধাপ ৩: এখন আছে `1>5`। এটি মিথ্যা, তাই ফল **0**।
   - ধাপ ৪: `printf` ছাপে **0**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 20 আর (b) 10: `>` কখনো সংখ্যা দুটির একটি ফেরত দেয় না, দেয় শুধু 1 বা 0।
   - (d) 1 আসে গণিতের মতো পড়লে, "20 বড় 10-এর চেয়ে, 10 বড় 5-এর চেয়ে, তাই সত্য"। C এভাবে একসঙ্গে তুলনা করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `<`, `>`, `<=`, `>=`, `==`, `!=` সবগুলোর ফল 1 অথবা 0, আর সবগুলো বাম থেকে ডানে চলে।
   - `y` মাঝখানে আছে কি না দেখতে লিখতে হয় `x > y && y > z`। এই প্রশ্নে সেটি লিখলে 1 আসত।
   - `10 < 20 < 5` হয় `1 < 5`, মানে 1 (সত্য), যদিও 20 < 5 মিথ্যা।
   - গুরুত্বের ক্রম (precedence): `<` `>` `<=` `>=` আগে, তারপর `==` `!=`, তারপর `&&`, তারপর `||`।

   </blockquote>
   </details>

11. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 905], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 509-510 (ET: ANZA)], [Officer (IT) 2024 NPU PreliAna 71]*
   ```c
   int main() {
   double k=0;
   for(k=0.0;k<3.0; k++)
   printf("muli");
   return 0;
   }
   ```
   (a) run time error  
   (b) muli is printed infinitely  
   (c) muli is printed twice  
   (d) muli is printed thrice

   answer: d — muli is printed thrice  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) muli is printed thrice।** `k` 0, 1 আর 2 থাকার সময় একবার করে মোট 3 বার ছাপা হয়; `k` 3 হলেই loop থেমে যায়।

   **আগে বেসিকটা বুঝি**

   `for(k=0.0; k<3.0; k++)`-এর তিনটি অংশ:

   - `k=0.0`: শুরু। একবারই চলে।
   - `k<3.0`: শর্ত। প্রতি পাকের **আগে** দেখা হয়। সত্য হলে ভেতরের কাজ চলে, মিথ্যা হলে loop শেষ।
   - `k++`: প্রতি পাকের **পরে** `k` 1 বাড়ে।

   `double` হলো দশমিকসহ সংখ্যা রাখার type। Loop-এর গণনায় সাধারণত `int` থাকে, কিন্তু `double`-ও চলে। `k++` তখন 1.0 যোগ করে।

   ![for loop-এর flowchart: শুরু, শর্ত, body, update, আবার শর্ত](images/c-programming-for-loop-flowchart.png)
   *দেখুন, update-এর পর আবার শর্তে ফিরে আসে। Source: GeeksforGeeks.*

   **এবার প্রশ্নটা সমাধান করি**

   | পাক | k | `k<3.0`? | ছাপে |
   |---|---|---|---|
   | ১ম | 0.0 | সত্য | muli |
   | ২য় | 1.0 | সত্য | muli |
   | ৩য় | 2.0 | সত্য | muli |
   | - | 3.0 | মিথ্যা (3 কখনো 3-এর চেয়ে ছোট নয়) | loop শেষ |

   মোট **3 বার**। `\n` নেই বলে পর্দায় দেখা যায় `mulimulimuli`।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) run time error: `double` দিয়ে loop চালানো C-তে বৈধ, চলার সময় কোনো সমস্যা হয় না।
   - (b) infinitely: `k` প্রতিবার 1 বাড়ে, তাই একসময় 3.0 হয় এবং শর্ত মিথ্যা হয়।
   - (c) twice: `k = 0.0`-এর প্রথম পাকটি গোনা হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - 0 থেকে শুরু করে `k < n` হলে loop চলে **n বার**, `k <= n` হলে **n + 1 বার**। এখানে `k <= 3.0` হলে 4 বার ছাপত।
   - 0.0, 1.0, 2.0-এর মতো ছোট পূর্ণসংখ্যা `double`-এ একদম ঠিকঠাক থাকে, তাই তুলনায় ভুল হয় না।
   - 0.1-এর মতো ভগ্নাংশ binary-তে ঠিকঠাক রাখা যায় না। তাই `for (x = 0.0; x != 1.0; x += 0.1)` হয়তো কখনোই থামবে না। এজন্য loop-এর গণনায় `int` ব্যবহার করাই নিরাপদ।

   </blockquote>
   </details>

12. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 905], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 510 (ET: ANZA)], [Officer (IT) 2024 NPU PreliAna 71]*
   ```c
   int main() {
   int i,j, count;
   count=0;for (i=0; i<5; i++) {
   for(j=0;j<i;j++) {
   count++;
   }
   }
   printf("%d", count);
   return 0;
   }
   ```
   (a) 1  
   (b) 5  
   (c) 10  
   (d) 25

   answer: c — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 10।** ভেতরের loop যথাক্রমে 0, 1, 2, 3 ও 4 বার চলে, আর সব মিলিয়ে `count` হয় 10।

   **আগে বেসিকটা বুঝি**

   একটি loop-এর ভেতরে আরেকটি loop থাকলে তাকে বলে **nested loop**। ঘড়ির মতো ভাবুন: বাইরের loop ঘণ্টার কাঁটা, ভেতরেরটা মিনিটের কাঁটা। বাইরেরটা এক ঘর এগোতে ভেতরেরটা **নিজের সব পাক** শেষ করে।

   - বাইরের loop: `i` = 0, 1, 2, 3, 4 (মোট 5 পাক)।
   - ভেতরের loop: `j` শুরু 0 থেকে, চলে যতক্ষণ `j<i`। শেষ সীমা এখানে নির্দিষ্ট সংখ্যা নয়, **`i`**। তাই `i` যত, ভেতরেরটা তত বার চলে।
   - `count++`: ভেতরের loop প্রতিবার চললে `count` 1 বাড়ে। মানে `count` গুনছে ভেতরের কাজ মোট কতবার হলো।

   **এবার প্রশ্নটা সমাধান করি**

   | i | `j`-এর মান | ভেতরে কতবার | count |
   |---|---|---|---|
   | 0 | নেই (`0<0` মিথ্যা) | 0 | 0 |
   | 1 | 0 | 1 | 1 |
   | 2 | 0, 1 | 2 | 3 |
   | 3 | 0, 1, 2 | 3 | 6 |
   | 4 | 0, 1, 2, 3 | 4 | **10** |

   মোট 0 + 1 + 2 + 3 + 4 = **10**। বাইরের loop `n` বার চললে সূত্র দাঁড়ায় $n(n-1)/2$, এখানে $5 \times 4 / 2 = 10$।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1 পাওয়া যায় শুধু `i = 1` পর্যন্ত গুনলে।
   - (b) 5 হলো বাইরের loop কতবার চলে। কিন্তু `count++` আছে ভেতরের loop-এ।
   - (d) 25 = 5 × 5 আসত ভেতরের শর্ত `j<5` হলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | ভেতরের শর্ত (`j` শুরু 0 থেকে) | মোট কতবার | n = 5 হলে |
   |---|---|---|
   | `j < n` | $n \times n$ | 25 |
   | `j < i` | $n(n-1)/2$ | 10 |
   | `j <= i` | $n(n+1)/2$ | 15 |

   - তিনটিরই time complexity $O(n^2)$, মানে `n` দ্বিগুণ হলে কাজ প্রায় চারগুণ হয়।

   </blockquote>
   </details>

13. **Which of the following Output of this program?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 348 (ET: ANZA)]*
   ```c
   #include <stdio.h>
   int main() {
   static int i=5;
   if (--i) {
   printf("%d ",i);
   main() ;
   }
   }
   ```
   (A) 4 3 2 1  
   (B) 1 2 3 4  
   (C) 4 4 4 4  
   (D) 0 0 0 0

   answer: A — 4 3 2 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 4 3 2 1।** `i` একটি `static` variable, তাই `main` যতবারই ডাকা হোক একই `i` ব্যবহার হয়। প্রতিবার সেটি 1 কমে ও ছাপা হয়, 0 হলে থামে।

   **আগে বেসিকটা বুঝি**

   - **`static int i=5;`**: সাধারণ local variable function ডাকলে নতুন করে তৈরি হয়, শেষ হলে মুছে যায়। `static` variable তৈরি হয় **একবারই**, আর আগের মান মনে রাখে। তাই `= 5` বসে শুধু একবার, প্রতি ডাকে নয়।
   - **`--i`**: আগে 1 কমায়, তারপর নতুন মান দেয় (pre-decrement)।
   - **`if (--i)`**: কমানোর পর মান 0 ছাড়া যেকোনো কিছু হলে সত্য, 0 হলে মিথ্যা।
   - **`main();`**: `main` নিজেই নিজেকে ডাকছে। একে বলে **recursion**। C-তে `main`-এর জন্যও এটি বৈধ।

   **এবার প্রশ্নটা সমাধান করি**

   | কততম `main` | আগে i | `--i`-এর পরে | শর্ত | ছাপে |
   |---|---|---|---|---|
   | ১ম | 5 | 4 | সত্য | 4 |
   | ২য় | 4 | 3 | সত্য | 3 |
   | ৩য় | 3 | 2 | সত্য | 2 |
   | ৪র্থ | 2 | 1 | সত্য | 1 |
   | ৫ম | 1 | 0 | মিথ্যা | কিছু না |

   ৫ম `main` আর কাউকে ডাকে না, তাই সবাই একে একে ফিরে যায়। `printf` আছে পরের ডাকের **আগে**, তাই মানগুলো কমার ক্রমেই ছাপা হয়: **4 3 2 1**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 1 2 3 4: উল্টো ক্রমে ছাপতে হলে `printf` ডাকের পরে থাকতে হতো, আর প্রতি ডাকের নিজের আলাদা মান থাকতে হতো।
   - (C) 4 4 4 4: `static` না থাকলে প্রতি ডাকে `i` আবার 5 হতো, তাই প্রতিবার 4 ছাপত। তবে তখন মাত্র চারবার নয়, stack overflow না হওয়া পর্যন্ত চলত।
   - (D) 0 0 0 0: `printf` যদি `main();`-এর **পরে** থাকত, তাহলে ফেরার সময় একই `i` ততক্ষণে 0, তাই চারবার 0 ছাপত।

   **পরীক্ষার জন্য মনে রাখুন**

   - `static` variable-এর শুরুর মান না দিলে 0 হয়। সাধারণ (auto) local variable-এ থাকে garbage, মানে আবোলতাবোল মান।
   - `static` local variable বেঁচে থাকে program শেষ হওয়া পর্যন্ত (lifetime), কিন্তু ব্যবহার করা যায় শুধু নিজের block-এর ভেতরে (scope)।
   - `--i` আগে কমায়, পরে ব্যবহার করে। `i--` আগে পুরোনো মান ব্যবহার করে, পরে কমায়।
   - C-এর চারটি প্রধান storage class: `auto`, `extern`, `static`, `register`।

   </blockquote>
   </details>

14. **Given Output:** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 349 (ET: ANZA)]*
   ```c
   #include <stdio.h>
   int main() {
   int y = 0;
   int x = (y != 0);
   printf("%d", x);
   return 0;
   }
   ```
   (A) 0  
   (B) 1  
   (C) A bog negative Number  
   (D) Compiler Error

   answer: A — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 0।** `y` আসলেই 0, তাই "`y` কি 0 থেকে আলাদা?" প্রশ্নের উত্তর "না", আর C-তে "না"-এর মান 0।

   **আগে বেসিকটা বুঝি**

   `!=` মানে **"সমান নয়"**। `y != 0` লিখলে C প্রশ্ন করে: "`y` কি 0 থেকে আলাদা?"

   C এই প্রশ্নের উত্তর "হ্যাঁ/না" শব্দে দেয় না, দেয় সংখ্যায়:

   - সত্য হলে **1**
   - মিথ্যা হলে **0**

   ফলটি একটি সাধারণ `int`, তাই অন্য সংখ্যার মতো একে variable-এ রাখা যায়। `int x = (y != 0);` ঠিক সেটাই করছে: তুলনার ফল `x`-এ রাখছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `y = 0`।
   - ধাপ ২: `y != 0` মানে `0 != 0`। 0 তো 0-এর সমান, তাই কথাটি মিথ্যা, ফল **0**।
   - ধাপ ৩: `x = 0`।
   - ধাপ ৪: `printf("%d", x)` ছাপে **0**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 1 আসত `y`-তে 0 ছাড়া অন্য কিছু থাকলে, যেমন `y = 7`।
   - (C) বড় negative সংখ্যা (অপশনে "big" ভুলে "bog" ছাপা): তুলনার ফল সব সময় ঠিক 0 বা 1, তাই এমন মান আসার সুযোগ নেই।
   - (D) Compiler Error: তুলনার ফল `int`-এ রাখা C-তে সম্পূর্ণ বৈধ।

   **পরীক্ষার জন্য মনে রাখুন**

   - `==`, `!=`, `<`, `>`, `<=`, `>=`: সবগুলোর ফল `int` type-এর 1 বা 0।
   - `!x`-এর মান 1 হয় যখন `x` = 0, নইলে 0। তাই `!!x` যেকোনো non-zero মানকে 1 বানায়।
   - শর্তে 0 ছাড়া সবকিছু সত্য, negative সংখ্যাও।
   - `y != 0` তুলনা করে, কিন্তু `y =! 0` লিখলে `y`-তে `!0`, মানে 1 বসে যায়।

   </blockquote>
   </details>

15. **What will be the output of this C program?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 19 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 968], [Combined Bank Assistant Programmer 15.02.2024 BTBX 346 (ET: ANZA)], [Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 153 (ET: DU)]*
   ```c
   #include<stdio.h>
   int main() {
   float p=10.5;
   int a=5*p+5.0;
   printf("%d\n",a);
   return 0;
   }
   ```
   a) 57.500000  
   b) 57  
   c) 57.000000  
   d) The program has errors and will not run.

   answer: b — 57  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 57।** হিসাবের ফল 57.5, কিন্তু `a` একটি `int`, আর `int` দশমিকের পরের অংশ রাখতে পারে না, তাই থাকে 57।

   **আগে বেসিকটা বুঝি**

   - `float p=10.5;`: `float` দশমিকসহ সংখ্যা রাখে।
   - `int a`: `int` শুধু পূর্ণসংখ্যা রাখে।
   - `%d`: `int` ছাপার চিহ্ন। দশমিক দেখায় না।

   এক type-এর মান অন্য type-এ বদলানোকে বলে **type conversion**। এখানে দুই জায়গায় সেটা আপনাআপনি ঘটে:

   - (১) **হিসাবের সময়:** `int` আর দশমিক সংখ্যা মিশলে C আগে `int`-কে দশমিক বানায়। তাই 5 হয় 5.0, কিছু হারায় না।
   - (২) **রাখার সময়:** দশমিক মান `int`-এ রাখলে দশমিকের পরের অংশ **কেটে ফেলা হয়**। একে বলে **truncation**। এটি rounding নয়, মানে কাছের পূর্ণসংখ্যায় নেয় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `5*p` = 5 × 10.5 = 52.5। গুণ আগে হয়, যোগ পরে।
   - ধাপ ২: `52.5 + 5.0` = 57.5।
   - ধাপ ৩: 57.5-কে `a`-তে রাখতে গিয়ে .5 কাটা পড়ে, `a` = **57**।
   - ধাপ ৪: `printf("%d\n",a)` ছাপে **57**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 57.500000 দেখা যেত ফলটা `float`-এ রেখে `%f` দিয়ে ছাপলে।
   - (c) 57.000000-ও `%f`-এর চেহারা। `%d` কখনো দশমিক ছাপে না।
   - (d) কোনো error নেই। দশমিক মান `int`-এ রাখা বৈধ, কিছু compiler শুধু warning দেয় যে তথ্য হারাতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   - দশমিক থেকে `int`-এ গেলে 0-এর দিকে কাটা হয়: `(int)7.9` = 7, `(int)-7.9` = -7।
   - Rounding চাইলে positive সংখ্যায় `(int)(x + 0.5)` অথবা `math.h`-এর `round()`।
   - আপনাআপনি হলে **implicit** conversion (এই প্রশ্ন), `(int)x` লিখে করলে **explicit** conversion বা cast।
   - হিসাবে ছোট type বড় type-এ ওঠে: `char`/`short` → `int` → `long` → `float` → `double` → `long double`।
   - `%f` নিজে থেকে দশমিকের পরে 6 ঘর দেখায়।

   </blockquote>
   </details>

16. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 26 (ET: BIBM)]*
   ```c
   void main() {
   int i=i++, j=j++, k=k++;
   printf("%d %d %d", i, j, k);
   }
   ```
   (a) 1 1 1  
   (b) 0 0 0  
   (c) garbage values  
   (d) Error

   answer: c — garbage values  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) garbage values।** `i`, `j`, `k`-কে কোনো শুরুর মান দেওয়ার আগেই তাদের নিজেদের মান ব্যবহার করা হয়েছে, তাই কী ছাপা হবে তা আগে থেকে বলা যায় না।

   **আগে বেসিকটা বুঝি**

   `int i;` লিখলে memory-তে একটি ঘর বরাদ্দ হয়, কিন্তু ঘরটি পরিষ্কার করা হয় না। আগে ওই জায়গায় যা ছিল, তা-ই থেকে যায়। এই অজানা মানকেই বলে **garbage value**।

   এবার `int i=i++`-এর দুই পাশ দেখুন:

   - বাম পাশের `i`: নতুন variable, যেটা এখন তৈরি হচ্ছে।
   - ডান পাশের `i++`: "`i`-এর এখনকার মান দাও, তারপর 1 বাড়াও"।

   ডান পাশের `i` কোন `i`? C-তে `=`-এর আগেই, নাম লেখা শেষ হলে নতুন variable চালু হয়ে যায়। তাই ডান পাশের `i`-ও **সেই নতুন `i`-ই**, যার ভেতরে তখনও garbage।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `int i=i++` নিজের garbage মান নিয়ে নিজেকেই দেয়। শুরুর কোনো ঠিক মান কোথাও নেই।
   - ধাপ ২: `j=j++` আর `k=k++`-এও একই ঘটনা। এখানে comma শুধু তিনটি আলাদা declaration আলাদা করছে।
   - ধাপ ৩: `printf` তিনটি অজানা মান ছাপে, তাই উত্তর **garbage values**।

   C-এর নিয়মে এমন code-এর ফল ঠিক করা নেই। একে বলে **undefined behaviour**। আলাদা compiler-এ বা আলাদা সময়ে আলাদা output আসতে পারে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1 1 1: ধরে নেওয়া হয়েছে শুরুতে সবাই 0 ছিল, পরে 1 বেড়েছে। Local variable নিজে থেকে 0 হয় না।
   - (b) 0 0 0: নিজে থেকে 0 হয় শুধু global আর `static` variable।
   - (d) Error: লেখার নিয়মে (syntax) ভুল নেই, তাই compile হয়। Compiler বড়জোর warning দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Local (auto) variable-এর default মান garbage, `static` ও global variable-এর default মান 0।
   - `i = i++;` (C-তে) আর `printf("%d %d", i++, i++);` এগুলোও undefined behaviour।
   - Compile করার সময় warning চালু রাখলে (`gcc -Wall`) মান না দেওয়া variable ব্যবহারের অনেক ভুল ধরা পড়ে।
   - `void main()` standard নয়, standard হলো `int main(void)`।

   </blockquote>
   </details>

17. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 27 (ET: BIBM)]*
   ```c
   void main() {
   struct xx {
   int x=3;
   char name[] = "hello";
   };
   struct xx *s = malloc(sizeof(struct xx));
   printf("%d", s->x);
   printf("%s", s->name);
   }
   ```
   (a) 3 hello  
   (b) Compiler Error  
   (c) Linking error  
   (d) None of these

   answer: b — Compiler Error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Compiler Error।** C-তে structure-এর নকশার ভেতরে member-কে মান দেওয়া যায় না, তাই `int x=3;` লাইনেই compiler আটকে যায়।

   **আগে বেসিকটা বুঝি**

   **Structure** (`struct`) দিয়ে কয়েক রকম তথ্য এক নামে বাঁধা যায়। ভেতরের প্রতিটি অংশকে বলে **member**। এখানে member দুটি: `x` আর `name`।

   `struct xx { ... };` লেখা মানে একটি **নকশা** তৈরি করা, আসল জিনিস নয়। বাড়ির নকশায় যেমন লেখা থাকে "এখানে একটি ঘর হবে", কিন্তু নকশার ভেতরে আসবাব রাখা যায় না। তেমনি নকশার সময় memory-তে কোনো ঘর তৈরি হয় না, তাই 3 রাখার জায়গাও নেই।

   আসল ঘর তৈরি হয় **variable** বানালে, আর মান দিতে হয় তখন:

   ```c
   struct xx {
       int x;
       char name[6];
   };
   struct xx v = {3, "hello"};
   ```

   `name[6]` কেন? `hello`-র 5টি অক্ষর আর শেষে string শেষ বোঝানোর `'\0'`, মোট 6।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `int x=3;` নকশার ভেতরে মান দিচ্ছে। C-তে নিষেধ, তাই error।
   - ধাপ ২: `char name[] = "hello";`-এ একই ভুল, তার ওপর array-র size-ও লেখা নেই।
   - ধাপ ৩: Compile-ই হলো না, তাই `malloc` বা `printf` চলার প্রশ্নই আসে না। উত্তর **Compiler Error**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3 hello: program চললে তবেই কিছু ছাপা হতো, কিন্তু এটি চলার পর্যায়ে যায় না।
   - (c) Linking error আসে compile সফল হওয়ার **পরে**, যেমন কোনো function-এর code খুঁজে না পেলে।
   - (d) None of these নয়, কারণ (b) ঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - C-তে `struct`-এর নকশায় মান দেওয়া যায় না। C++11 থেকে C++-এ `int x = 3;` লেখা যায়।
   - নাম ধরে মান দেওয়া যায় (C99): `struct xx v = {.x = 3, .name = "hello"};`
   - কিছু member-কে মান দিলে বাকিগুলো 0 হয়ে যায়।
   - Size ছাড়া array (`char name[]`) শুধু struct-এর **শেষ** member হতে পারে (flexible array member), তবে তাকেও নকশায় মান দেওয়া যায় না।
   - `malloc` যে memory দেয় তাতে garbage থাকে, `calloc` দেয় 0 ভরা memory।

   </blockquote>
   </details>

18. **Assume that the size of an integer is 4 bytes, predict the output of following program.** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 28 (ET: BIBM)]*
   ```c
   #include <stdio.h>
   int main() {
   int i = 12;
   int j = sizeof(i++);
   printf("%d %d", i, j);
   return 0;
   }
   ```
   (a) 12 4  
   (b) 13 4  
   (c) Compiler Error  
   (d) 0 4

   answer: a — 12 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 12 4।** `sizeof` শুধু দেখে জিনিসটি কত byte জায়গা নেয়, ভেতরের `i++` সে চালায় না। তাই `i` 12-ই থাকে আর `j` হয় 4।

   **আগে বেসিকটা বুঝি**

   `sizeof` একটি **operator** (function নয়), যা বলে কোনো type বা মান memory-তে কত **byte** নেয়।

   এর একটি আলাদা স্বভাব আছে। "এই বাক্সে কত কেজি চাল ধরে?" জানতে চাল ঢালতে হয় না, বাক্সের মাপ দেখলেই চলে। `sizeof`-ও তেমনি ভেতরের কাজটি করে না, শুধু তার **type** দেখে।

   - `i++`-এর type কী? `i` একটি `int`, তাই `i++`-ও `int`।
   - `int` কত byte? প্রশ্নেই বলা আছে 4।

   Compiler program চালানোর আগেই `sizeof(i++)`-এর জায়গায় 4 বসিয়ে দেয়। চলার সময় সেখানে আর `i++` থাকেই না।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | লাইন | i | j |
   |---|---|---|---|
   | ধাপ ১ | `int i = 12;` | 12 | - |
   | ধাপ ২ | `int j = sizeof(i++);` | 12 (বাড়ল না) | 4 |
   | ধাপ ৩ | `printf("%d %d", i, j);` | ছাপে **12** | ছাপে **4** |

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 13 4: ধরা হয়েছে `i++` চলেছে। এটাই এই প্রশ্নের ফাঁদ।
   - (c) Compiler Error: `sizeof`-এর ভেতরে `i++`-এর মতো expression লেখা বৈধ।
   - (d) 0 4: `i`-তে কোথাও 0 রাখা হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - `sizeof(a = 6)` লিখলেও `a` বদলায় না, `sizeof(f())` লিখলেও `f` চলে না।
   - ব্যতিক্রম **VLA** (variable-length array, যার size চলার সময় ঠিক হয়): তখন `sizeof` চলার সময় হিসাব হয়।
   - `sizeof`-এর ফলের type `size_t`, যা unsigned (negative হয় না)।
   - সাধারণ size: `char` 1, `int` 4, `float` 4, `double` 8, pointer 8 (64-bit) বা 4 (32-bit)।
   - `int a[10]` হলে `sizeof(a)` = 40, আর `sizeof(a)/sizeof(a[0])` = 10, মানে element-এর সংখ্যা।

   </blockquote>
   </details>

19. **How many times will loop iterate?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 38 (ET: N/A)]*  
   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: নির্ণয় করা যায় না।** প্রশ্নে "loop কতবার চলবে" জিজ্ঞেস করা হয়েছে, কিন্তু loop-এর code-ই ছাপা হয়নি। তাই 9, 10, 8 বা infinite, কোনোটিই যাচাই করার উপায় নেই।

   **আগে বেসিকটা বুঝি**

   Loop-এর একবার চলাকে বলে এক **iteration**। কতবার চলবে তা জানতে code থেকে তিনটি জিনিস লাগে:

   - (১) গণনা **কোথা থেকে শুরু** (যেমন `i = 0`)
   - (২) **কোন শর্তে চলে** (যেমন `i < 10`)
   - (৩) প্রতিবার **কতটা বদলায়** (যেমন `i++`)

   তিনটির একটিও না জানলে উত্তর দেওয়া যায় না, আর এখানে তিনটিই নেই।

   **এবার প্রশ্নটা সমাধান করি**

   Code দেওয়া থাকলে কীভাবে বের করবেন, তা 10 দিয়ে দেখি:

   | Loop | `i`-এর মান | কতবার |
   |---|---|---|
   | `for (i = 0; i < 10; i++)` | 0 থেকে 9 | 10 |
   | `for (i = 1; i <= 10; i++)` | 1 থেকে 10 | 10 |
   | `for (i = 0; i <= 10; i++)` | 0 থেকে 10 | 11 |
   | `for (i = 1; i < 10; i++)` | 1 থেকে 9 | 9 |
   | `for (i = 0; i < 10; i--)` | 0, -1, -2, ... | `i` শুধু কমে, তাই infinite ধরা হয় |

   দেখুন, শুরুর মান বা `<`/`<=` একটু বদলালেই উত্তর 9, 10 বা 11 হয়ে যাচ্ছে। এজন্যই code ছাড়া অপশন বাছা যায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 9, (b) 10, (c) 8: প্রতিটিই কোনো না কোনো loop-এর জন্য ঠিক হতে পারে। যেমন `i = 1` থেকে `i < 10` হলে 9, `i = 1` থেকে `i < 9` হলে 8। কোনটি জিজ্ঞেস করা হয়েছে, জানা নেই।
   - (d) infinite তখনই হয়, যখন শর্ত কখনো মিথ্যা হয় না। সেটিও code না দেখে বলা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `i = a` থেকে `i < b`, প্রতিবার `s` করে বাড়লে চলে $\lceil (b-a)/s \rceil$ বার (ভাগফল ভগ্নাংশ হলে উপরের পূর্ণসংখ্যা নিন)।
   - `for (i = 1; i < n; i *= 2)` চলে প্রায় $\log_2 n$ বার, কারণ `i` প্রতিবার দ্বিগুণ হয়।
   - `<` আর `<=` গুলিয়ে একবার কম-বেশি গোনার ভুলকে বলে **off-by-one error**। প্রথম ও শেষ মান হাতে মিলিয়ে নিন।
   - `for (;;)` আর `while (1)` ইচ্ছে করে বানানো infinite loop, থামে `break` বা `return` দিয়ে।
   - `for (...)`-এর ঠিক পরে `;` থাকলে loop-এর ভেতরে কিছু থাকে না, পরের লাইন চলে মাত্র একবার।

   </blockquote>
   </details>

20. **What will be the output of the following “C” code fragment?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913], [NPCBL 2023 NPU PreliAna 47], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 74]*
   ```c
   x=0;
   while (x<100)
   x+=2;
   print(x);
   ```
   a) 99  
   b) 100  
   c) 101  
   d) 98

   answer: b — 100  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 100।** `x` 2 করে বাড়তে বাড়তে 100 হলে `x<100` মিথ্যা হয়, loop থামে, আর তখনকার মান 100-ই ছাপা হয়।

   **আগে বেসিকটা বুঝি**

   - `while (x<100)`: "যতক্ষণ `x` 100-এর চেয়ে ছোট, ততক্ষণ নিচের কাজটি করো"। প্রতি পাকের **আগে** শর্ত দেখা হয়।
   - `x+=2`: এটি `x = x + 2`-এর ছোট রূপ।
   - `{ }` নেই, তাই loop-এর ভেতরে আছে শুধু ঠিক পরের একটি লাইন, `x+=2;`। `print(x);` loop-এর **বাইরে**, তাই একবারই চলে, একদম শেষে।

   আসল C-তে `print(x)` নয়, `printf("%d", x)` লিখতে হয়। এখানে "x ছাপাও" বোঝানো হয়েছে।

   **এবার প্রশ্নটা সমাধান করি**

   মাঝের পাকগুলো একই রকম, তাই শুরু আর শেষটা দেখলেই হয়:

   | x | `x<100`? | নতুন x |
   |---|---|---|
   | 0 | সত্য | 2 |
   | 2 | সত্য | 4 |
   | ... | সত্য | ... |
   | 96 | সত্য | 98 |
   | 98 | সত্য | **100** |
   | 100 | মিথ্যা | loop শেষ |

   98 থাকতে শর্ত সত্য ছিল, তাই আরও 2 যোগ হয়ে 100 হলো। এবার `100<100` মিথ্যা। Loop-এর বাইরে এসে ছাপে **100**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 99 আর (c) 101 বিজোড়। 0 থেকে শুরু করে 2 করে যোগ করলে কখনো বিজোড় সংখ্যা আসে না।
   - (d) 98 হলো শেষ মান, যা শর্ত **পাস করেছে**। কিন্তু এর পরেও একবার 2 যোগ হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Loop শেষে variable-এ থাকে সেই **প্রথম মান, যাতে শর্ত মিথ্যা হলো**, শেষ সত্য মানটি নয়।
   - এখানে loop চলেছে 100 ÷ 2 = 50 বার।
   - শুরু `x=1` হলে মান হতো 1, 3, ..., 99, 101, আর ছাপত 101।
   - `while` আগে শর্ত দেখে, তাই 0 বারও চলতে পারে। `do-while` অন্তত একবার চলে।

   </blockquote>
   </details>

21. **Which is the correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)]*
   ```c
   int i = 4; printf("%d %d", +1,i++); printf("%d", i++);
   ```
   a) 4 5 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 1 4 5

   answer: d — 1 4 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 1 4 5।** `+1` মানে শুধু 1, প্রথম `i++` দেয় 4, আর তারপর `i` হয় 5, যা দ্বিতীয় `printf` ছাপে।

   **আগে বেসিকটা বুঝি**

   - `i++` হলো **post-increment**: আগে `i`-এর **পুরোনো মান** দেয়, তারপর `i` 1 বাড়ায়। "আগে ব্যবহার, পরে বাড়ানো"।
   - `+1` দেখে অনেকে ভাবেন `i + 1`। আসলে এখানে `i` নেই। একা `+` চিহ্নটি **unary plus**, যা সংখ্যাকে যেমন আছে তেমনই রাখে। `+1` মানে 1, যেমন `-1` মানে ঋণাত্মক 1।
   - `"%d %d"`: প্রথম `%d` পায় `+1`, দ্বিতীয় `%d` পায় `i++`।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | code | ছাপে | এরপর i |
   |---|---|---|---|
   | ধাপ ১ | `int i = 4;` | - | 4 |
   | ধাপ ২ | `printf("%d %d", +1,i++);` | `1 4` | 5 |
   | ধাপ ৩ | `printf("%d", i++);` | `5` | 6 |

   প্রথম `printf`-এর শেষে space বা `\n` নেই, তাই পর্দায় হুবহু দেখা যায় `1 45`। মান তিনটি 1, 4, 5, যা শুধু (d)-তে আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 4 5 6: `+1`-এর জায়গায় `i`-এর মান ধরা হয়েছে এবং `i` একবার বেশি বাড়ানো হয়েছে।
   - (b) 5 7 8: `+1`-কে `i + 1` = 5 ধরা হয়েছে, বাকি মানও মেলে না।
   - (c) 6 4 6: প্রথম মান 6 হওয়ার কোনো উপায় নেই। এই উত্তরটি আসলে `+1`-এর জায়গায় `++i` থাকা একটি কাছাকাছি প্রশ্নের।

   **পরীক্ষার জন্য মনে রাখুন**

   | `i = 4` হলে | যে মান পাওয়া যায় | পরে i |
   |---|---|---|
   | `i++` | 4 | 5 |
   | `++i` | 5 | 5 |
   | `i--` | 4 | 3 |
   | `--i` | 3 | 3 |
   | `+i` | 4 | 4 |
   | `-i` | -4 | 4 |

   - একই `printf`-এ `i++` দুইবার থাকলে (`printf("%d %d", i++, i++)`) ফলের নিশ্চয়তা নেই, একে বলে undefined behaviour। এখানে প্রতি `printf`-এ একবার করে আছে, তাই সমস্যা নেই।

   </blockquote>
   </details>

22. **Which is correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)]*
   ```c
   int a = 100; int *p = &a +2; *p = 22; printf("%d", a);
   ```
   a) 100  
   b) 22  
   c) Error  
   d) Garbage value

   answer: a — 100  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 100।** `p` আসলে `a`-কে ধরে নেই, ধরে আছে `a`-র দুই ঘর পরের জায়গা। তাই সেখানে 22 লিখলে `a` বদলায় না।

   **আগে বেসিকটা বুঝি**

   - `&a` = `a`-র **address**, মানে memory-তে তার ঠিকানা।
   - `int *p` = একটি **pointer**, যা একটি address রাখে।
   - `*p = 22` = `p` যে ঠিকানা ধরে আছে, সেই ঘরে 22 লেখো।
   - `&a + 2` = `a` থেকে **2টি `int` ঘর** পরের address। Pointer-এ 1 যোগ করলে 1 byte নয়, এক পুরো element এগোয়। একটি `int` 4 byte হলে 2 ঘর মানে 8 byte।

   ![1000 ঠিকানায় a-র ঘরে 100, আর p নির্দেশ করছে 1008 ঠিকানার ঘরে যেখানে 22 লেখা হচ্ছে](images/c-programming-pointer-plus-two-0022.svg)
   *`p`-এর তীর `a`-র ঘরে নয়, 1008-এ। তাই 22 বসে অন্য জায়গায়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `a = 100`। ধরি এর address 1000।
   - ধাপ ২: `p = &a + 2` = 1000 + 2 × 4 = 1008।
   - ধাপ ৩: `*p = 22` লেখে 1008-এর ঘরে। `a` আছে 1000-এ, তাই ছোঁয়া লাগে না।
   - ধাপ ৪: `printf("%d", a)` ছাপে **100**।

   একটা সতর্কতা: 1008-এর ঘরটি আমাদের নেওয়া জায়গা নয়। এমন জায়গায় লেখা C-তে **undefined behaviour**, মানে ফলের কোনো নিশ্চয়তা নেই, program crash-ও করতে পারে। পরীক্ষায় স্বাভাবিক ফল 100-ই ধরা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 22 হতো `int *p = &a;` হলে, কারণ তখন `p` ঠিক `a`-কেই ধরত।
   - (c) Error: লেখার নিয়মে ভুল নেই, তাই compile হয়।
   - (d) Garbage value: `a`-তে 100 রাখা হয়েছে, তাই তার মান অজানা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `p + n` এগোয় `n × sizeof(*p)` byte।
   - Pointer বৈধভাবে array-র শেষ element-এর **এক ঘর পর** পর্যন্ত যেতে পারে, কিন্তু সেই ঘর পড়া বা লেখা যায় না।
   - `int a[10]`-এ `a[10]`-তে কিছু লেখা নিশ্চিত error নয়, undefined behaviour।
   - একই array-র দুটি pointer বিয়োগ করলে মাঝের **element-এর সংখ্যা** পাওয়া যায়, byte নয়।

   </blockquote>
   </details>

23. **Find the correct output:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 988]*
   ```c
   int a = 10,b = 20; a ^= b; b ^= a; a ^= b;
   printf("%d %d", a, b);
   ```
   a) 20 30  
   b) 10 30  
   c) 20 10  
   d) Garbage Value

   answer: c — 20 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 20 10।** এই তিনটি লাইন মিলে `a` আর `b`-এর মান অদলবদল করে, আর তার জন্য তৃতীয় কোনো variable লাগে না।

   **আগে বেসিকটা বুঝি**

   - `^` হলো **bitwise XOR**। এটি দুটি সংখ্যার একই জায়গার bit (0 বা 1) মেলায়: **bit দুটি আলাদা হলে 1, একই হলে 0**।
   - `a ^= b` মানে `a = a ^ b`।

   XOR-এর একটি মজার গুণ: একই সংখ্যা দিয়ে **দুইবার** XOR করলে আগের মান ফিরে আসে। কারণ `x ^ x` = 0, আর `x ^ 0` = x। এই গুণ দিয়েই অদলবদল হয়।

   Binary-তে (bit-এর মূল্য 16, 8, 4, 2, 1):

   - 10 = 8 + 2 = `01010`
   - 20 = 16 + 4 = `10100`

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | লাইন | Bit-এর হিসাব | a | b |
   |---|---|---|---|---|
   | শুরু | | | 10 | 20 |
   | ধাপ ১ | `a ^= b` | `01010 ^ 10100` = `11110` | 30 | 20 |
   | ধাপ ২ | `b ^= a` | `10100 ^ 11110` = `01010` | 30 | **10** |
   | ধাপ ৩ | `a ^= b` | `11110 ^ 01010` = `10100` | **20** | 10 |

   ধাপ ১-এ `a`-র ভেতরে দুটি সংখ্যাই মিশে গেছে। ধাপ ২-এ সেখান থেকে 20 সরিয়ে `b` পেল পুরোনো `a`, ধাপ ৩-এ 10 সরিয়ে `a` পেল পুরোনো `b`। ছাপে **20 10**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 20 30: `a` ঠিক, কিন্তু 30 হলো মাঝপথের মান, যা ধাপ ১-এ `a`-তে ছিল।
   - (b) 10 30: এখানেও মাঝপথের 30 রয়ে গেছে, আর `a` বদলায়নি।
   - (d) Garbage Value: `a` ও `b` দুটিতেই শুরুর মান দেওয়া আছে, তাই অজানা কিছু আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - 10 আর 20 দিয়ে: `a & b` = 0, `a | b` = 30, `a ^ b` = 30।
   - XOR swap-এর ক্রম মনে রাখুন: `a`, `b`, `a`। মানে `a ^= b; b ^= a; a ^= b;`
   - তৃতীয় variable ছাড়া আরেক উপায়: `a = a + b; b = a - b; a = a - b;`। তবে যোগফল `int`-এর সীমা ছাড়ালে overflow হয়।
   - গুণ-ভাগ দিয়েও হয় (`a = a * b; b = a / b; a = a / b;`), কিন্তু কোনোটি 0 হলে চলে না।
   - দুটি নাম যদি একই ঘর বোঝায়, XOR swap সেই মানকে 0 বানিয়ে দেয়, কারণ `x ^ x` = 0।

   </blockquote>
   </details>

24. **What is the output for the following C code segment?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 84 (ET: N/A)]*
   ```c
   int i;
   if(printf("0")) i = 5;
   else i = 3;
   printf("%d",i);
   ```
   a. 3  
   b. 5  
   c. 03  
   d. 05

   answer: d — 05  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 05।** শর্ত পরীক্ষা করতে গিয়েই একটি 0 ছাপা হয়ে যায়, আর শর্ত সত্য হওয়ায় `i` = 5 তার পাশে বসে।

   **আগে বেসিকটা বুঝি**

   এখানে `if`-এর শর্তের জায়গায় একটি `printf` বসানো। তাই দুটি প্রশ্নের উত্তর জানতে হবে।

   **প্রশ্ন ১: শর্তের ভেতরে `printf` থাকলে কি সত্যিই ছাপে?** হ্যাঁ। শর্তের মান জানতে C-কে `printf` চালাতেই হয়, আর চললেই লেখা পর্দায় চলে আসে।

   **প্রশ্ন ২: তাহলে শর্তের মান কত?** `printf` কাজ শেষে একটি সংখ্যা ফেরত দেয় (**return value**): কয়টি character সে ছাপল। `"0"`-তে character একটি, তাই মান 1।

   C-তে 0 মানে মিথ্যা, আর 0 ছাড়া সব সংখ্যা সত্য। তাই 1 সত্য।

   খেয়াল করুন, **যা ছাপা হলো** (0) আর **যা ফেরত এল** (1), এই দুটি আলাদা জিনিস। প্রশ্নের ফাঁদ এখানেই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `printf("0")` চলল। পর্দায় `0`, ফেরত এল 1।
   - ধাপ ২: `if(1)` সত্য, তাই `i = 5`। `else i = 3;` বাদ।
   - ধাপ ৩: `printf("%d",i)` ছাপল `5`, আগের `0`-এর ঠিক পাশে।

   পর্দায় সব মিলিয়ে **05**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3: `else` চলেছে ধরা হয়েছে, শর্তের ছাপা 0-ও বাদ গেছে।
   - (b) 5: শুধু শেষ `printf`-এর output। প্রথমটির 0 বাদ পড়েছে।
   - (c) 03: ছাপা হওয়া 0-কেই শর্তের মান ভেবে শর্ত মিথ্যা ধরলে এটি আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `printf()`-এর return value = ছাপা character-এর সংখ্যা। `printf("Hello")` দেয় 5, `printf("Hi\n")` দেয় 3 (`\n` একটি character)।
   - `scanf()`-এর return value = কয়টি মান ঠিকমতো পড়া গেল। `puts()` সফল হলে non-negative মান দেয়।
   - `printf("%d", printf("Hello"))` ছাপে `Hello5`।
   - `if (printf(""))` মিথ্যা, কারণ কিছুই ছাপা হয় না, মান 0।

   </blockquote>
   </details>

25. **Consider the function fun (x, y) below. That is the value of fun (4, 3)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 87 (ET: N/A)]*
   ```c
   int fun(int x, int y) {
   if (x == 0)
   return y;
   return fun(x - 1, x + y);
   }
   ```
   a. 13  
   b. 12  
   c. 9  
   d. 10

   answer: a — 13  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 13।** প্রতিবার `x`-এর মান `y`-এর সঙ্গে যোগ হয় আর `x` 1 করে কমে। `x` যখন 0 হয়, তখন জমে থাকা `y` = 3 + 4 + 3 + 2 + 1 = 13 ফেরত আসে।

   **আগে বেসিকটা বুঝি**

   `fun` নিজের ভেতরে আবার `fun`-কে ডাকে। একে বলে **recursion**। এতে দুটি অংশ থাকে:

   - **থামার শর্ত (base case):** `if (x == 0) return y;` মানে `x` 0 হলে আর ডাকবে না, `y` ফেরত দেবে।
   - **নিজেকে ডাকা:** `return fun(x - 1, x + y);` মানে নতুন ডাকে `x`-এর জায়গায় যাবে `x - 1`, আর `y`-এর জায়গায় যাবে `x + y`।

   `y`-কে একটি মাটির ব্যাংক ভাবুন। প্রতি ডাকে `x` টাকা জমে, তারপর `x` 1 কমে। `x` শেষ হলে ব্যাংকে যা আছে সেটাই উত্তর।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | ডাক | `x == 0`? | নতুন x | নতুন y |
   |---|---|---|---|---|
   | ধাপ ১ | `fun(4, 3)` | না | 4 − 1 = 3 | 4 + 3 = 7 |
   | ধাপ ২ | `fun(3, 7)` | না | 3 − 1 = 2 | 3 + 7 = 10 |
   | ধাপ ৩ | `fun(2, 10)` | না | 2 − 1 = 1 | 2 + 10 = 12 |
   | ধাপ ৪ | `fun(1, 12)` | না | 1 − 1 = 0 | 1 + 12 = 13 |
   | ধাপ ৫ | `fun(0, 13)` | হ্যাঁ | - | ফেরত **13** |

   যোগের সময় সব সময় **পুরোনো** `x` ব্যবহার হয়, কমানো `x` নয়।

   **ছোট পথ:** `y`-এর সঙ্গে 1 থেকে `x` পর্যন্ত সব সংখ্যা যোগ হচ্ছে, তাই ফল = $y + x(x+1)/2 = 3 + 4 \times 5/2 = 13$।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 12 আসে এক ধাপ আগেই থেমে গেলে, `fun(1, 12)`-তে। তখনও `x` 0 হয়নি।
   - (c) 9 = 4 + 3 + 2, শুরুর `y` = 3 আর শেষের 1 বাদ পড়লে।
   - (d) 10 = 4 + 3 + 2 + 1, শুরুর `y` = 3 যোগ করতে ভুলে গেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Base case না থাকলে recursion থামে না, শেষে **stack overflow** হয়।
   - এখানে function মোট `x + 1` বার ডাকা হয় (4 হলে 5 বার)।
   - নিজেকে ডাকাটাই শেষ কাজ হলে তাকে বলে **tail recursion**। একে সহজে loop-এ বদলানো যায়।
   - প্রতি ডাকের জন্য memory-র stack-এ আলাদা জায়গা (**stack frame**) তৈরি হয়, সেখানে ওই ডাকের `x` ও `y` থাকে।

   </blockquote>
   </details>

26. **Find Output:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 90 (ET: N/A)]*
   ```c
   #include<stdio.h>
   struct Testnode { char x, y, z; };
   int main() {
   struct Testnode node1 = {'1', '0', 'c'+3};
   struct Testnode *node2 = &node1;
   printf("%c, %c", *((char*)node2+1),*((char*)node2+2));
   return 0;
   }
   ```
   Which one is the output of the above program?  
   a. 0, f  
   b. 0, c+3  
   c. '0', 'c+3'  
   d. '0', 'f'

   answer: a — 0, f  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 0, f।** pointer-টি struct-এর প্রথম byte থেকে 1 ও 2 ঘর এগিয়ে দ্বিতীয় আর তৃতীয় member পড়ে। সেগুলো `'0'` আর `'c'+3`, মানে `'f'`।

   **আগে বেসিকটা বুঝি**

   - `struct Testnode { char x, y, z; };`: **structure** মানে কয়েকটি মান এক নামে বাঁধা। এখানে তিনটি `char`: `x`, `y`, `z`।
   - একটি `char` ঠিক **1 byte** জায়গা নেয়। তিনটি `char` memory-তে পরপর বসে: শুরু থেকে 0, 1 ও 2 byte দূরে।
   - `{'1', '0', 'c'+3}`: তিনটি মান ক্রম অনুযায়ী `x`, `y`, `z`-এ যায়। অক্ষর আসলে একটি নম্বর (ASCII code)। `'c'` = 99, তাই `'c'+3` = 102, যা `'f'`-এর নম্বর (c-এর পরে d, e, f)।
   - `node2 = &node1`: `node2` একটি **pointer**, এতে আছে `node1`-এর ঠিকানা।
   - `(char*)node2`: এই ঠিকানাকে "`char`-এর ঠিকানা" হিসেবে দেখো। ফলে `+1` করলে ঠিক 1 byte এগোয়। একে বলে **type cast**।

   ![node1-এর তিনটি ঘর x, y, z-এ 1, 0, f; p+1 দেখায় y, p+2 দেখায় z](images/c-programming-struct-char-bytes-0026.svg)
   *ছবিতে `p` মানে `(char*)node2`। সবুজ দুটি ঘরই ছাপা হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `*((char*)node2+1)` = শুরু থেকে 1 byte পরের ঘর = `y` = `'0'`।
   - ধাপ ২: `*((char*)node2+2)` = শুরু থেকে 2 byte পরের ঘর = `z` = `'f'`।
   - ধাপ ৩: `"%c, %c"` দুটি অক্ষর ছাপে, মাঝে comma ও space: **0, f**।

   `(char*)` না লিখে শুধু `node2+1` লিখলে এক পুরো struct, মানে 3 byte এগোত।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 0, c+3: `'c'+3` কোনো লেখা নয়, এটি একটি যোগ। আগেই হিসাব হয়ে 102 হয়ে গেছে।
   - (c) '0', 'c+3': একই ভুল, সঙ্গে quote চিহ্নও আছে।
   - (d) '0', 'f': `%c` শুধু অক্ষরটি ছাপে, quote (`' '`) ছাপে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - এটি GATE CS 2018-এর একটি প্রশ্নের বদলানো রূপ। সেখানে তৃতীয় মান ছিল `'a'+2`, উত্তর `0, c`।
   - `'0'` = 48, `'1'` = 49, `'a'` = 97, `'c'` = 99, `'f'` = 102।
   - `T*` pointer-এ `n` যোগ করলে `n × sizeof(T)` byte এগোয়।
   - `char`-এর সঙ্গে `int` বা `double` member থাকলে মাঝে ফাঁকা byte (**padding**) থাকতে পারে। তাই struct-এর size সব সময় member-গুলোর যোগফল নয়।

   </blockquote>
   </details>

27. **What is the correct output of the following C program statements?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 81 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 88 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 186 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 945], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 994]*
   ```c
   int array[]={6, 7, 8, 9, 0, 1, 2, 4, 5, 6}, *p=array+5;
   printf("%d\n",p[1]);
   ```
   a. 1  
   b. 2  
   c. 3  
   d. Compile Error

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2।** `p` দাঁড়িয়ে আছে `array[5]`-এ। `p[1]` মানে সেখান থেকে এক ঘর পরে, অর্থাৎ `array[6]`, যেখানে আছে 2।

   **আগে বেসিকটা বুঝি**

   এক লাইনে দুটি জিনিস তৈরি হয়েছে:

   - `int array[]={6, 7, 8, ...}`: 10টি সংখ্যার **array** (পাশাপাশি ঘর)। ঘরের নম্বর বা **index** শুরু হয় **0** থেকে।
   - `*p=array+5`: `p` একটি **pointer**, মানে একটি ঘরের ঠিকানা রাখে। `array` নামটি নিজেই প্রথম ঘরের ঠিকানা দেয়, তাই `array+5` হলো index 5-এর ঘরের ঠিকানা।

   তাহলে `p[1]` কী? `p[n]` মানে সব সময় `*(p + n)`: "**`p` যেখানে আছে সেখান থেকে** `n` ঘর পরের মান"। `p` শুরু হয় 5 থেকে, তাই `p`-এর 0 নম্বর ঘর আসলে `array`-র 5 নম্বর ঘর।

   ![array-র দশটি ঘর; p নির্দেশ করছে index 5-এ, p[1] হলো index 6-এর মান 2](images/c-programming-pointer-offset-0027.svg)
   *সবুজ ঘরটি `p[1]`: `p`-এর ঘর থেকে এক ঘর ডানে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Index ধরে গুনি: 0→6, 1→7, 2→8, 3→9, 4→0, 5→1, 6→2।
   - ধাপ ২: `p = array+5`, তাই `p` আছে index 5-এ, যেখানে মান 1।
   - ধাপ ৩: `p[1]` = `*(p+1)` = `array[6]` = **2**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1 হলো `p[0]` বা `*p`, অর্থাৎ `p` যে ঘরে আছে ঠিক সেটি।
   - (c) 3 এই array-তে নেই-ই। 2-এর পরে সরাসরি 4 আছে, খেয়াল করুন।
   - (d) Compile Error: একই লাইনে array ও pointer বানানো এবং pointer-এ `[ ]` ব্যবহার, দুটিই বৈধ।

   **পরীক্ষার জন্য মনে রাখুন**

   - `a[i]` = `*(a + i)` = `*(i + a)` = `i[a]`। চারটিই একই মান।
   - `p[-1]`-ও লেখা যায়, যদি array-র ভেতরে থাকে। এখানে `p[-1]` = `array[4]` = 0।
   - `sizeof(array)` দেয় পুরো array-র size (`int` 4 byte হলে 10 × 4 = 40 byte), কিন্তু `sizeof(p)` দেয় শুধু pointer-এর size।

   </blockquote>
   </details>

28. **What does the following function do?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 944]*
   ```c
   int fun(int x, int y) {
   if (y == 0) return 0;
   return (x + fun(x, y-1));
   }
   ```
   a. x+y  
   b. x+x*y  
   c. x*y  
   d. xy

   answer: c — x*y  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) x*y।** function-টি `x`-কে মোট `y` বার যোগ করে, আর একই সংখ্যা বারবার যোগ করাই তো গুণ।

   **আগে বেসিকটা বুঝি**

   ছোটবেলায় গুণ শেখা মনে করুন: 3 × 4 মানে 3-কে 4 বার যোগ, 3 + 3 + 3 + 3 = 12। এই code ঠিক সেটাই করে, তবে loop দিয়ে নয়, **recursion** দিয়ে (function নিজেই নিজেকে ডাকে)।

   - `if (y == 0) return 0;`: থামার শর্ত (**base case**)। 0 বার যোগ করলে ফল 0।
   - `return (x + fun(x, y-1));`: একটি `x` নিজে যোগ করো, বাকি `y-1` বারের কাজ পরের ডাককে দাও।

   `x` কখনো বদলায় না, শুধু `y` 1 করে কমে। মানে `y` এখানে গণনার কাজ করছে।

   **এবার প্রশ্নটা সমাধান করি**

   এমন প্রশ্নে ছোট দুটি সংখ্যা বসিয়ে দেখাই সবচেয়ে সহজ। ধরি `fun(3, 4)`:

   | ধাপ | ডাক | কী ফেরত দেবে |
   |---|---|---|
   | ধাপ ১ | `fun(3,4)` | 3 + `fun(3,3)` |
   | ধাপ ২ | `fun(3,3)` | 3 + `fun(3,2)` |
   | ধাপ ৩ | `fun(3,2)` | 3 + `fun(3,1)` |
   | ধাপ ৪ | `fun(3,1)` | 3 + `fun(3,0)` |
   | ধাপ ৫ | `fun(3,0)` | 0 |

   নিচ থেকে উপরে যোগ করলে 0, 3, 6, 9, **12**। আর 12 = 3 × 4, তাই function-টি বের করে **x*y** (`y` 0 বা তার বেশি হলে)।

   **বাকি অপশনগুলো কেন ভুল**

   3 আর 4 বসিয়ে মিলিয়ে নিন, আমাদের ফল 12:

   - (a) x+y = 7। `x` একবার নয়, `y` বার যোগ হয়।
   - (b) x+x*y = 3 + 12 = 15। এটি হতো base case-এ 0-এর বদলে `x` ফেরত দিলে।
   - (d) xy: সম্ভবত $x^y$ (power) বোঝাতে চেয়েছে, ছাপায় ঘাত নেমে গেছে। $3^4$ = 81, এর জন্য যোগ নয়, বারবার **গুণ** করতে হতো।

   **পরীক্ষার জন্য মনে রাখুন**

   - Power: `return a * power(a, b-1);`, base case `b == 0` হলে 1।
   - 1 থেকে n-এর যোগফল: `return n + sum(n-1);`, base case `n == 0` হলে 0।
   - Factorial: `return n * fact(n-1);`, base case `n == 0` হলে 1।
   - এই function ডাকা হয় মোট `y + 1` বার, তাই time ও stack-এর জায়গা দুটিই $O(y)$।
   - `y` negative হলে কমতে কমতে 0-তে পৌঁছায় না, শেষে stack overflow হয়।

   </blockquote>
   </details>

29. **What will be the output of the following program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 940]*
   ```c
   int i;
   if (printf("0"))
       i = 5;
   else
       i = 3;
   printf("%d", i);
   ```

   (a) 3  
   (b) 5  
   (c) 03  
   (d) 05

   answer: d — 05  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 05।** প্রথম `printf` ছাপে 0, দ্বিতীয় `printf` ছাপে 5, আর মাঝে কিছু না থাকায় দেখা যায় 05।

   **আগে বেসিকটা বুঝি**

   - `if (শর্ত)`: শর্তের মান 0 হলে মিথ্যা, অন্য যেকোনো সংখ্যা হলে সত্য।
   - `printf("0")`: পর্দায় 0 অক্ষরটি ছাপে। কাজ শেষে জানায় সে **কয়টি character ছেপেছে**। এই জানানো সংখ্যাকে বলে **return value**।

   দোকানদারকে "একটি কলম দিন" বললে তিনি কলম দেন, আবার খাতায় লেখেন "1টি বিক্রি"। এখানে কলম হলো পর্দার `0`, আর খাতার লেখা হলো return value 1। `if` দেখে খাতার 1, পর্দার 0 নয়।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | কী চলল | শর্ত বা `i` | পর্দা |
   |---|---|---|---|
   | ধাপ ১ | `printf("0")` | return value 1 | `0` |
   | ধাপ ২ | `if (1)` সত্য | `i = 5` | `0` |
   | ধাপ ৩ | `printf("%d", i)` | `i` = 5 | `05` |

   `else`-এর `i = 3` কখনো চলে না। Output **05**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3: `else` চলেনি, আর প্রথমে ছাপা 0-ও এতে নেই।
   - (b) 5: `i` ঠিক আছে, শুধু শর্তের ভেতরে ছাপা 0 বাদ পড়েছে।
   - (c) 03: return value 0 ভাবলে এটি আসে, কিন্তু আসল return value 1।

   **পরীক্ষার জন্য মনে রাখুন**

   - শর্তের ভেতরে `printf` থাকলে দুটি কাজ আলাদা করুন: কী ছাপল, আর কয়টি character ছাপল।
   - `if (printf("0"))` সত্য হয়, কিন্তু `if (0)` মিথ্যা।
   - `if (printf(""))` মিথ্যা, কারণ 0টি character ছাপা হয়।
   - `scanf()` ফেরত দেয় কয়টি মান ঠিকমতো পড়া গেল, কিছু পড়ার আগেই input শেষ হলে `EOF`।
   - `printf("%d", printf("Hello"))` ছাপে `Hello5`।

   </blockquote>
   </details>

30. **If any error occurs due to violation of programming rule is ________.** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 173 (ET: N/A)]*  
   a) Syntax error  
   b) Run-time Errors  
   c) Linker Errors  
   d) Logical Errors

   answer: a — Syntax error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Syntax error।** Programming language-এর লেখার নিয়ম ভাঙলে যে error হয়, তার নামই syntax error।

   **আগে বেসিকটা বুঝি**

   বাংলা বা ইংরেজির মতো programming language-এরও ব্যাকরণ আছে। কোথায় `;` বসবে, bracket কীভাবে জোড়া লাগবে, keyword-এর বানান কী হবে, এসব নিয়মকে বলে **syntax**।

   **Compiler** হলো সেই program, যা আমাদের লেখা code-কে computer-এর ভাষায় বদলায়। ব্যাকরণ ভাঙা থাকলে compiler লাইনটা বুঝতেই পারে না, তাই থেমে error দেখায়।

   ```c
   int a = 10      /* শেষে ; নেই, তাই syntax error */
   printf("%d", a);
   ```

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের আসল কথা "violation of programming rule", মানে language-এর নিয়ম ভাঙা। এবার দেখি কোন error কোন পর্যায়ে ধরা পড়ে:

   ![Compile, link, run আর output, এই চার পর্যায়ে কোথায় কোন error ধরা পড়ে](images/c-programming-error-stages-0030.svg)
   *বাম থেকে ডানে দেখুন: লেখার নিয়ম ভাঙলে প্রথম পর্যায়েই, compile-এর সময়, ধরা পড়ে।*

   নিয়ম ভাঙার error ধরে compiler, একদম শুরুতে। তাই উত্তর **Syntax error**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Run-time error হয় program **চলার সময়**, যেমন কোনো সংখ্যাকে 0 দিয়ে ভাগ করলে। লেখার নিয়ম সেখানে ঠিকই থাকে।
   - (c) Linker error হয় যখন linker (যে টুকরোগুলো জোড়া দেয়) কোনো function খুঁজে পায় না, যেমন `main()`-এর বদলে `Main()` লিখলে।
   - (d) Logical error-এ program ঠিকমতো চলে, কিন্তু ফল ভুল আসে, যেমন `-`-এর জায়গায় `+` লিখলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Error | কখন ধরা পড়ে | উদাহরণ |
   |---|---|---|
   | Syntax | compile-এর সময় | `;` বাদ, `{` বন্ধ না করা, `int 2x;` |
   | Semantic | compile-এর সময় | `a + b = c;` (লেখা গোছানো, কিন্তু অর্থ হয় না) |
   | Linker | link করার সময় | `Main()` লেখা |
   | Run-time | চলার সময় | `x / 0`, ভুল pointer ব্যবহার |
   | Logical | কেউ ধরে না, output ভুল | `for(i=0;i<3;i++);` শেষে বাড়তি `;` |

   </blockquote>
   </details>

31. **Find output:** *[DPDC Junior Assistant Manager (ICT) 2020 NPU PreliAna 311]*  
   ```c
   int main ()
   {
   int i = -3, j = 1, k = 0, m;
   m = ++i || ++j && ++k;
   printf ("%d %d %d %d", i, j, k, m);
   return 0;
   }
   ```

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: -2 1 0 1।** `++i` করলে `i` হয় -2, যা C-তে সত্য। `||`-এর বাম পাশ সত্য হলেই ফল জানা হয়ে যায়, তাই ডান পাশ আর চলেই না। (প্রশ্নে কোনো অপশন নেই।)

   **আগে বেসিকটা বুঝি**

   - `++i`: আগে 1 বাড়ায়, তারপর নতুন মান দেয়।
   - `||` (OR, "অথবা"): দুই পাশের **অন্তত একটি** সত্য হলেই ফল সত্য।
   - `&&` (AND, "এবং"): **দুটিই** সত্য হলে ফল সত্য।
   - C-তে 0 মিথ্যা, বাকি সব সংখ্যা সত্য, **negative সংখ্যাও**।
   - `&&` ও `||`-এর ফল সব সময় 1 (সত্য) বা 0 (মিথ্যা)।

   আরেকটি দরকারি নিয়ম **short-circuit**। ধরুন শর্ত হলো "বৃষ্টি হলে অথবা ছুটি থাকলে বাসায় থাকব"। বৃষ্টি হচ্ছে দেখলে আর ছুটির খোঁজ নেওয়ার দরকার নেই। C-ও তাই করে: `||`-এর বাম পাশ সত্য হলে **ডান পাশ একদম চালায় না**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `&&`-এর গুরুত্ব `||`-এর চেয়ে বেশি, তাই লাইনটি পড়তে হয় `m = (++i) || ((++j) && (++k));`
   - ধাপ ২: গুরুত্ব বেশি মানে আগে চলা নয়, শুধু bracket কোথায় বসবে তা বলে। চলা শুরু হয় `||`-এর **বাম পাশ** থেকে: `++i` করলে `i` = -3 + 1 = **-2**।
   - ধাপ ৩: -2 শূন্য নয়, তাই সত্য। Short-circuit হলো, `++j` আর `++k` চলল না। `j` = **1**, `k` = **0** আগের মতোই।
   - ধাপ ৪: পুরো শর্ত সত্য, তাই `m` = **1** (-2 নয়)।

   ছাপে **-2 1 0 1**।

   সাধারণ ভুল হলো `j` ও `k` বাড়িয়ে `-2 2 1 1` লেখা।

   **পরীক্ষার জন্য মনে রাখুন**

   - `A || B`: `A` সত্য হলে `B` বাদ। `A && B`: `A` মিথ্যা হলে `B` বাদ।
   - গুরুত্বের ক্রম: `!`, তারপর `<` `>`, তারপর `==`, তারপর `&&`, তারপর `||`, তারপর `?:`, শেষে `=`।
   - `&&` ও `||`-এ বাম পাশ পুরো শেষ হওয়ার পরেই ডান পাশ শুরু হয়। এই জায়গাকে বলে **sequence point**।
   - একই রকম প্রশ্ন: `i = -1; m = ++i && ++j;`। এখানে `i` হয় 0, মিথ্যা, তাই `++j` বাদ আর `m` = 0।

   </blockquote>
   </details>

32. **Write down the output of the program:** *[NACTAR AI (ICT) 2020 NPU PreliAna 312]*  
   ```c
   int main ()
   {
   int i = 0;
   for (i = 0; i < 20; i++)
   {
   switch (i)
   {
   case 0:
   i += 5;
   case 1:
   i += 2;
   case 5:
   i += 5;
   default:
   i += 4;
   break;
   }
   }
   printf ("%d", i);
   return 0;
   }
   ```

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: 22।** `case`-গুলোতে `break` নেই, তাই একবার ঢুকলে নিচের সব case-ও চলে। মাত্র দুই পাকে `i` 20 পার হয়ে 22 হয়ে যায়। (প্রশ্নে কোনো অপশন নেই।)

   **আগে বেসিকটা বুঝি**

   - `switch (i)`: `i`-এর মান দেখে মিলে যাওয়া `case`-এ লাফ দেয়।
   - `case 0:`: "মান 0 হলে এখান থেকে শুরু করো"।
   - `default:`: কোনো case না মিললে এখানে আসে।
   - `break;`: `switch` থেকে বের হয়ে যায়।

   `case` আসলে শুধু **ঢোকার দরজা**, দেয়াল নয়। ভেতরে ঢুকলে `break` না পাওয়া পর্যন্ত নিচের সব লাইন চলতে থাকে, পরের case-এর মান মিলুক বা না মিলুক। একে বলে **fall-through**। এই code-এ `break` আছে শুধু `default`-এ।

   `i += 5` মানে `i = i + 5`। আর `for` loop প্রতি পাকের শেষে `i++` করে।

   **এবার প্রশ্নটা সমাধান করি**

   **১ম পাক**, `i` = 0, তাই `case 0`-তে ঢোকে:

   | লাইন | i |
   |---|---|
   | `case 0`: `i += 5` | 5 |
   | `case 1`: `i += 2` | 7 |
   | `case 5`: `i += 5` | 12 |
   | `default`: `i += 4` | 16 |
   | `break`, তারপর loop-এর `i++` | **17** |

   **২য় পাক**, `17 < 20` সত্য। 17-এর জন্য কোনো case নেই, তাই শুধু `default` চলে:

   | লাইন | i |
   |---|---|
   | `default`: `i += 4` | 21 |
   | `break`, তারপর loop-এর `i++` | **22** |

   এবার `22 < 20` মিথ্যা, loop শেষ। ছাপে **22**।

   শেষের `i++` ভুলে গেলে 21 লেখা হয়ে যায়। আর `break` এখানে শুধু `switch` থেকে বের করে, loop থেকে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `break` না থাকলে মিলে যাওয়া case থেকে নিচের সব case চলে (fall-through)।
   - `default` ঐচ্ছিক, `switch`-এর যেকোনো জায়গায় লেখা যায়, তবে একটিই থাকতে পারে।
   - কোনো case না মিললে এবং `default` না থাকলে `switch`-এর কিছুই চলে না।
   - `case`-এর মান হতে হয় integer constant (`int`, `char`, enum)। `float`, string বা variable চলে না।
   - একই মানের দুটি `case` থাকলে compile error।

   </blockquote>
   </details>

33. **Find the output:** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 163 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 990]*
   ```c
   int a= 10, c, b;
   c = (a=99)? b = 11:20;
   printf("%d, %d", a, c);
   ```
   a) 11, 99  
   b) 99, 11  
   c) 20, 11  
   d) 99, 20

   answer: b — 99, 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 99, 11।** `(a=99)` তুলনা নয়, এটি `a`-তে 99 বসিয়ে দেয়। 99 শূন্য নয় বলে শর্ত সত্য, তাই `c` পায় `b = 11`-এর মান, 11।

   **আগে বেসিকটা বুঝি**

   **`=` আর `==` আলাদা।** `a = 99` মানে "`a`-তে 99 রাখো"। `a == 99` মানে "`a` কি 99-এর সমান?" এখানে আছে একটি `=`, মানে রাখা।

   আর রাখার কাজটির নিজেরও একটি মান থাকে: **যে মান রাখা হলো, সেটাই**। তাই `(a=99)`-এর মান 99।

   **`? :` হলো ছোট করে লেখা if-else।** এর নাম **conditional operator** বা **ternary operator** (তিনটি অংশ আছে বলে):

   ```c
   শর্ত ? সত্য হলে এটি : মিথ্যা হলে এটি
   ```

   প্রশ্নের লাইনটি ভাগ করলে দাঁড়ায়:

   | অংশ | প্রশ্নে |
   |---|---|
   | শর্ত | `(a=99)` |
   | সত্য হলে | `b = 11` |
   | মিথ্যা হলে | `20` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `a=99` চলল। পুরোনো 10 মুছে `a` = **99**।
   - ধাপ ২: শর্তের মান 99। C-তে 0 ছাড়া সবই সত্য, তাই মাঝের অংশ বাছা হলো।
   - ধাপ ৩: `b = 11` চলল। `b` = 11, আর এই অংশের মানও 11।
   - ধাপ ৪: সেই মান গেল `c`-তে, `c` = **11**।
   - ধাপ ৫: `printf("%d, %d", a, c)` ছাপে **99, 11**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 11, 99: মান দুটি উল্টে গেছে। আগে `a`, পরে `c` ছাপা হয়।
   - (c) 20, 11: `a`-তে কখনো 20 রাখা হয়নি।
   - (d) 99, 20: `c` = 20 হতো শর্ত মিথ্যা হলে, মানে `(a=0)` লিখলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `if (a = 5)` সব সময় সত্য, `if (a = 0)` সব সময় মিথ্যা। তুলনা করতে `==` লাগে।
   - `? :`-এর শেষ দুই অংশের **একটিই** চলে, অন্যটি বাদ।
   - C-তে `?:`-এর গুরুত্ব `||`-এর চেয়ে কম, কিন্তু `=`-এর চেয়ে বেশি।
   - `?:` ডান থেকে জোড়া লাগে: `x ? 1 : y ? 2 : 3` মানে `x ? 1 : (y ? 2 : 3)`।

   </blockquote>
   </details>

34. **What will be the output of following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 990]*
   ```c
   int x=5, y=5, z=5;
   printf("%d", ++z+y-1-y+z+x++);
   ```
   a) 15  
   b) 17  
   c) 16  
   d) 19

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 16।** `++z` প্রথমেই `z`-কে 6 বানায়, তাই `z` দুই জায়গাতেই 6 ধরা হয়, আর `x++` দেয় পুরোনো মান 5। যোগ-বিয়োগ করলে 16।

   **আগে বেসিকটা বুঝি**

   `++` চিহ্নটি variable-এর **আগে** না **পরে**, তাতেই পার্থক্য:

   - `++z` (**pre-increment**): আগে বাড়ে, পরে ব্যবহার। `z` = 5 থাকলে হয় 6, আর ব্যবহারও হয় 6।
   - `x++` (**post-increment**): আগে ব্যবহার, পরে বাড়ে। `x` = 5 থাকলে ব্যবহার হয় 5, পরে `x` হয় 6।

   `+` আর `-`-এর গুরুত্ব সমান, তাই হিসাব চলে বাম থেকে ডানে।

   **এবার প্রশ্নটা সমাধান করি**

   `++z+y-1-y+z+x++`-এর প্রতিটি অংশের মান বসাই:

   | অংশ | মান | এ পর্যন্ত ফল |
   |---|---|---|
   | `++z` | 6 | 6 |
   | `+y` | 5 | 11 |
   | `-1` | 1 | 10 |
   | `-y` | 5 | 5 |
   | `+z` | 6 (আগেই বেড়েছে) | 11 |
   | `+x++` | 5 (পুরোনো মান) | **16** |

   ছাপে **16**।

   একটি সতর্কতা: এখানে একই হিসাবের মধ্যে `z` বাড়ানোও হয়েছে, আবার আলাদা করে পড়াও হয়েছে। কোনটি আগে হবে, C-এর নিয়মে তা ঠিক করা নেই, তাই খাতা-কলমে এটি **undefined behaviour**। প্রচলিত compiler সাধারণত 16 দেয়, আর পরীক্ষার উত্তরও 16।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 15 আসে দ্বিতীয় `z`-কে 6-এর বদলে 5 ধরলে।
   - (b) 17 আসে `x++`-এর জায়গায় নতুন মান 6 বসালে।
   - (d) 19 কোনো স্বাভাবিক হিসাবেই আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `++x` নতুন মান দেয়, `x++` পুরোনো মান দেয়। দুটিতেই শেষে `x` 1 বাড়ে। `--x` ও `x--`-এও একই নিয়ম।
   - একই হিসাবে একটি variable বদলানো ও পড়া (`++z + z`), বা দুইবার বদলানো (`i++ + ++i`) undefined behaviour।
   - যেখানে আগের সব কাজ শেষ হওয়া নিশ্চিত, সেই জায়গাকে বলে **sequence point**। যেমন statement-এর শেষের `;`, `&&`, `||`, `?:`-এর শর্তের পরে, comma operator।
   - এমন MCQ-তে বাম থেকে ডানে মান বসিয়ে table বানালে ভুল কম হয়।

   </blockquote>
   </details>

35. **Which is the correct output?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 180 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991]*
   ```c
   int i = 4;
   printf ("%d%d", ++i, i++);
   printf ("%d ", i++);
   ```
   a) 5 4 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 4 5 7

   answer: c — 6 4 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 6 4 6।** পরীক্ষায় ধরা হয় `printf`-এর মানগুলো **ডান দিক থেকে** হিসাব হয়। তাই আগে `i++` দেয় 4, পরে `++i` দেয় 6, আর শেষ `printf` ছাপে 6।

   **আগে বেসিকটা বুঝি**

   - `i++`: **পুরোনো** মান দেয়, তারপর `i` 1 বাড়ে।
   - `++i`: আগে `i` 1 বাড়ে, তারপর **নতুন** মান দেয়।
   - **Argument**: function-এর bracket-এর ভেতরে comma দিয়ে দেওয়া মান। প্রথম `printf`-এ format-এর পরে দুটি argument: `++i` আর `i++`।

   ছাপা হয় বাম থেকে ডানে, কিন্তু argument-গুলোর **হিসাব** কোন দিক থেকে শুরু হবে, C তা ঠিক করে দেয়নি। অনেক compiler (যেমন প্রচলিত x86 GCC) ডান দিক থেকে শুরু করে। এই ধরনের MCQ সেই নিয়মেই বানানো।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | কী হিসাব হলো | যে মান পাওয়া গেল | এরপর i |
   |---|---|---|---|
   | ধাপ ১ | ডানের `i++` | 4 (পুরোনো মান) | 5 |
   | ধাপ ২ | বামের `++i` | 6 (নতুন মান) | 6 |
   | ধাপ ৩ | প্রথম `printf` ছাপে | `64` | 6 |
   | ধাপ ৪ | দ্বিতীয় `printf`, `i++` | 6 (পুরোনো মান) | 7 |

   ধাপ ৩-এ বামের `%d` পায় `++i` = 6, ডানের `%d` পায় `i++` = 4। `"%d%d"`-তে space নেই, তাই পর্দায় আসলে `646` দেখা যায়। অপশনে ফাঁক দিয়ে লেখা: **6 4 6**।

   তবে একই `printf`-এ `i` দুইবার বদলেছে, তাই C-এর নিয়মে এটি **undefined behaviour**। অন্য compiler ভিন্ন output দিতে পারে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 5 4 6: `++i`-কে 5 ধরা হয়েছে, মানে ডানের `i++`-এ `i` যে আগেই 5 হয়ে গেছে তা বাদ পড়েছে।
   - (b) 5 7 8: `i` 4 থেকে শুরু হয়ে এই মানগুলো কোনো ক্রমেই আসে না।
   - (d) 4 5 7: `++i` কখনো পুরোনো মান 4 দিতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - এমন MCQ-তে নিয়ম: **হিসাব ডান থেকে বামে, ছাপা বাম থেকে ডানে**।
   - C standard-এ argument-এর হিসাবের ক্রম **unspecified** (ঠিক করা নেই)।
   - Argument-এর মাঝের comma আর comma operator এক নয়। Argument-এর comma **sequence point** নয়।
   - `printf("%d %d", i++, i++)`-ও undefined behaviour। নিরাপদ উপায়: আগে আলাদা লাইনে বাড়ান, পরে ছাপুন।

   </blockquote>
   </details>

36. **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 987]*
   ```c
   printf("%d",sizeof(int));
   ```
   a) 2  
   b) 4  
   c) 1  
   d) 8

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 4।** আজকের সাধারণ 32-bit ও 64-bit compiler-এ একটি `int` 4 byte জায়গা নেয়, আর `sizeof` সেই byte-এর সংখ্যাই বলে।

   **আগে বেসিকটা বুঝি**

   - **Byte**: memory মাপার একক। 1 byte = 8 bit।
   - **`int`**: পূর্ণসংখ্যা রাখার type।
   - **`sizeof`**: একটি operator, যা বলে কোনো type বা variable কত byte জায়গা নেয়।

   C standard `int`-এর একটিই নির্দিষ্ট size বেঁধে দেয়নি। শুধু বলেছে, **কমপক্ষে 16 bit (2 byte)** হতে হবে। আসল size ঠিক করে compiler আর machine:

   - পুরোনো 16-bit compiler (যেমন Turbo C): 2 byte
   - এখনকার compiler (GCC, Clang, MSVC): **4 byte**

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `sizeof(int)` = এখনকার compiler-এ 4।
   - ধাপ ২: `printf` সেই সংখ্যাটি ছাপে: **4**।

   প্রশ্নে "16-bit" বা "Turbo C" লেখা থাকলে উত্তর হতো 2। কিছু লেখা না থাকলে 4 ধরুন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2 হলো পুরোনো 16-bit compiler-এ `int`-এর size, আর এখনকার `short`-এর size।
   - (c) 1 হলো `char`-এর size।
   - (d) 8 হলো `double`, `long long` আর 64-bit machine-এ pointer-এর size।

   **পরীক্ষার জন্য মনে রাখুন**

   | Type | Size (byte) | Format |
   |---|---|---|
   | `char` | 1 | `%c` |
   | `short` | 2 | `%hd` |
   | `int` | 4 | `%d` |
   | `long` | 8 (64-bit Linux), 4 (Windows) | `%ld` |
   | `long long` | 8 | `%lld` |
   | `float` | 4 | `%f` |
   | `double` | 8 | `%f` (`scanf`-এ `%lf`) |
   | pointer | 8 (64-bit), 4 (32-bit) | `%p` |

   - `sizeof(char)` সব compiler-এই 1।
   - `sizeof`-এর ফলের type `size_t`, তাই ছাপার সঠিক চিহ্ন `%zu`।

   </blockquote>
   </details>

37. **Which for loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 952]*  
   a) for(int x=10; k<=5; x/9)  
   b) for(int x=10; x>=2; --x)  
   c) for(int x=10; x>=200; x=3*x)  
   d) for(int x=10; x>=0; x+=2)

   answer: a — for(int x=10; k<=5; x/9)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) for(int x=10; k<=5; x/9)।** এখানে তৈরি করা হয়েছে `x`, কিন্তু শর্তে ব্যবহার হয়েছে `k`, যাকে কোথাও তৈরি করা হয়নি। তাই compiler error দেয়।

   **আগে বেসিকটা বুঝি**

   `for` loop-এর গঠন:

   ```c
   for (শুরু; শর্ত; বদল)
   ```

   - **শুরু**: একবার চলে, যেমন `int x=10`।
   - **শর্ত**: প্রতি পাকের আগে দেখা হয়। সত্য হলে loop চলে।
   - **বদল**: প্রতি পাকের শেষে চলে, যেমন `--x`।

   C-তে যেকোনো variable ব্যবহারের **আগে তাকে declare করতে হয়**, মানে type আর নাম জানাতে হয় (`int k;`)।

   আরেকটি কথা: "invalid" মানে compiler যা মানবে না। কোনো loop একবারও না চললে বা কখনো না থামলেও লেখা হিসেবে সেটি valid।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে দেখি: সব variable declare করা আছে কি না।

   | অপশন | declare করা | ব্যবহার করা | কী হয় |
   |---|---|---|---|
   | (a) | `x` | `x`, **`k`** | compile error |
   | (b) | `x` | `x` | 10 থেকে 2 পর্যন্ত, 9 বার চলে |
   | (c) | `x` | `x` | 0 বার চলে |
   | (d) | `x` | `x` | চলতেই থাকে |

   তাই invalid হলো **(a)**। এর `x/9` অংশও অর্থহীন, কারণ ভাগফল কোথাও রাখা হয় না, `x` বদলায় না। তবে শুধু এটুকুর জন্য error হতো না।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `--x` দিয়ে 10, 9, ..., 2 হয়ে থামে। একদম স্বাভাবিক loop।
   - (c) শুরুতেই `10>=200` মিথ্যা, তাই একবারও চলে না। কিন্তু লেখা বৈধ।
   - (d) `x` 10, 12, 14 করে বাড়ে, `x>=0` সত্যই থাকে, তাই কার্যত infinite loop। এটিও compile হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `for`-এর তিনটি অংশই খালি রাখা যায়, কিন্তু দুটি `;` লাগবেই: `for(;;)` একটি বৈধ infinite loop।
   - `for(int x = ...)` লেখা যায় C99 থেকে, আর সেই `x` শুধু loop-এর ভেতরেই চেনা যায়।
   - Declare না করা variable ব্যবহার করলে compile error, run-time error নয়।
   - `x/9` `x`-কে বদলায় না, বদলাতে লিখতে হয় `x = x/9` বা `x /= 9`।

   </blockquote>
   </details>

38. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 967]*
   ```c
   #include<stdio.h>
   int main() {
   int i=1;
   do{
   printf("%d-",i++);
   }while(i<=0);
   return 0;
   }
   ```
   a) 1-2-  
   b) 1-  
   c) No output (Output screen will be empty  
   d) The program will cause an infinite loop and has to be stopped manually

   answer: b — 1-  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 1-।** `do-while` loop শর্ত দেখার **আগেই** কাজটি একবার করে ফেলে। তাই `1-` একবার ছাপা হয়, এরপর শর্ত মিথ্যা দেখে থেমে যায়।

   **আগে বেসিকটা বুঝি**

   - `do { ... } while(শর্ত);`: আগে ভেতরের কাজ করো, **পরে** শর্ত দেখো। শর্ত সত্য হলে আবার করো।
   - `while(শর্ত) { ... }`: উল্টো, **আগে** শর্ত দেখো, সত্য হলে তবেই কাজ করো।

   `do-while` হলো আগে খাবার, পরে "আর নেবেন?" প্রশ্ন। তাই একবার খাওয়া হবেই।

   - `i++`: পুরোনো মান দেয়, তারপর `i` 1 বাড়ায়।
   - `"%d-"`: সংখ্যাটি ছেপে তার পাশে একটি `-` ছাপে।

   ![do-while loop-এর flowchart: আগে body চলে, তারপর শর্ত দেখা হয়](images/c-programming-do-while-loop-flowchart.png)
   *দেখুন, শর্তের ঘরটি body-র নিচে, মানে পরে আসে। Source: GeeksforGeeks.*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `i = 1`।
   - ধাপ ২: শর্ত না দেখেই ভেতরে ঢোকে। `printf("%d-",i++)` পুরোনো মান দিয়ে ছাপে `1-`, তারপর `i` = 2।
   - ধাপ ৩: এবার শর্ত: `2<=0` মিথ্যা। Loop শেষ।

   মোট output: **1-**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1-2- হতো প্রথম পাকের পর শর্ত সত্য হলে, কিন্তু `2<=0` মিথ্যা।
   - (c) No output হতো `while(i<=0)` দিয়ে লিখলে, কারণ শুরুতেই `1<=0` মিথ্যা।
   - (d) Infinite loop নয়, কারণ শর্ত প্রথমবারেই মিথ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   | Loop | শর্ত কখন দেখে | কমপক্ষে কতবার চলে |
   |---|---|---|
   | `for` | আগে (entry-controlled) | 0 |
   | `while` | আগে (entry-controlled) | 0 |
   | `do-while` | পরে (exit-controlled) | **1** |

   - `do-while`-এর শেষে `while(শর্ত)`-এর পরে `;` দিতেই হয়।
   - Menu দেখানোর মতো কাজ, যা অন্তত একবার করতেই হবে, তাতে `do-while` মানায়।

   </blockquote>
   </details>

39. **What will happen if this C program is compiled and executed?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 969]*
   ```c
   #include<stdio.h>
   int main() {
   return 0;
   }
   ```
   a) The program will show some garbage output  
   b) There will be a compile error and the program will not execute  
   c) No output (Output screen will be empty)  
   d) There will be a run-time error

   answer: c — No output (Output screen will be empty)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) No output (Output screen will be empty)।** Program-টি ঠিকঠাক চলে, কিন্তু এতে কিছু ছাপার কোনো নির্দেশ নেই, তাই পর্দা খালি থাকে।

   **আগে বেসিকটা বুঝি**

   - `#include<stdio.h>`: `printf`, `scanf`-এর মতো function-এর পরিচয় যোগ করে। যোগ করেও ব্যবহার না করলে সমস্যা নেই।
   - `int main() { ... }`: প্রতিটি C program চলা শুরু করে `main` থেকে।
   - `return 0;`: `main` শেষ হয় এবং operating system-কে 0 পাঠায়, যার মানে "সব ঠিকঠাক শেষ হয়েছে"।

   এখানে মূল কথা: **return করা আর ছাপা এক জিনিস নয়**। `return 0;`-এর 0 যায় operating system-এর কাছে, পর্দায় নয়। পর্দায় লিখতে `printf`, `puts` বা `putchar` লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Compile হবে কি? হ্যাঁ, লেখায় কোনো ভুল নেই। এটি একটি ছোট কিন্তু সম্পূর্ণ C program।
   - ধাপ ২: চললে কী হয়? `main` শুরু হয়েই 0 পাঠিয়ে শেষ।
   - ধাপ ৩: ছাপার লাইন আছে? নেই। তাই **No output**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Garbage output আসতে পারে মান না দেওয়া variable **ছাপলে**। এখানে variable-ও নেই, ছাপাও নেই।
   - (b) Compile error নয়, কারণ `;`, bracket, `main` সব ঠিক আছে।
   - (d) Run-time error হয় চলার সময় অসম্ভব কাজ করলে, যেমন 0 দিয়ে ভাগ। এখানে তেমন কোনো কাজই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - `main` থেকে 0 ফেরত (`return 0;` বা `EXIT_SUCCESS`) মানে সফল, 0 ছাড়া অন্য মান সাধারণত ব্যর্থতা বোঝায়।
   - C99 থেকে `main`-এ `return` না লিখলেও শেষের `}`-এ পৌঁছালে নিজে থেকে 0 ফেরত যায়।
   - `main`-এর standard রূপ দুটি: `int main(void)` আর `int main(int argc, char *argv[])`। `void main()` standard নয়।
   - `return 0;`-এর জায়গায় `printf("%d", 0);` থাকলে তবেই পর্দায় 0 দেখা যেত।

   </blockquote>
   </details>

40. **Which type of following errors is generated when the program is being execute?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 159 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999], [Combined Bank Officer (IT) 2020 NPU PreliAna 963]*  
   A) Syntax error  
   B) Semantic error  
   C) Run-time error  
   D) Linker error

   answer: C — Run-time error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Run-time error।** Program চলার সময়কে বলে run time, আর ঠিক তখনই যে error দেখা দেয় সেটিই run-time error।

   **আগে বেসিকটা বুঝি**

   একটি C program তিনটি পর্যায় পার হয়:

   - (১) **Compile**: compiler আমাদের code পড়ে, নিয়ম মিলিয়ে দেখে, computer-এর ভাষায় বদলায়।
   - (২) **Link**: linker আলাদা টুকরো আর library-র function জোড়া দিয়ে চালানোর মতো file (executable) বানায়।
   - (৩) **Run (execute)**: সেই file চালানো হয়।

   প্রশ্নের "being execute" মানে তৃতীয় পর্যায় (ছাপায় "executed" হবে)।

   **এবার প্রশ্নটা সমাধান করি**

   Compiler সব ভুল আগে থেকে ধরতে পারে না কেন? কারণ কিছু ভুল নির্ভর করে **চলার সময়ের মানের** ওপর। যেমন:

   ```c
   int n;
   scanf("%d", &n);
   int x = 10 / n;
   ```

   লেখার নিয়ম ঠিক, তাই compile হয়। ব্যবহারকারী 2 দিলে ভালোই চলে। কিন্তু 0 দিলে 10-কে 0 দিয়ে ভাগ করতে হয়, যা সম্ভব নয়, তাই program সাধারণত মাঝপথে বন্ধ হয়ে যায়। Error ধরা পড়ল চলার সময়, তাই এটি **Run-time error**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Syntax error: লেখার নিয়ম ভাঙা, যেমন `;` বাদ দেওয়া। Compile-এর সময়ই ধরা পড়ে।
   - (B) Semantic error: লেখা গোছানো, কিন্তু অর্থ হয় না, যেমন `a + b = c;`। এটিও compiler ধরে।
   - (D) Linker error: জোড়া দেওয়ার সময় কোনো function না পেলে হয়, যেমন `main()`-এর বদলে `Main()` লিখলে। তখনও program চলা শুরু হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   | Error | কখন | উদাহরণ |
   |---|---|---|
   | Syntax | compile-এর সময় | `;` নেই |
   | Semantic | compile-এর সময় | `a + b = c;` |
   | Linker | link করার সময় | `Main()` |
   | Run-time | চলার সময় | 0 দিয়ে ভাগ, segmentation fault |
   | Logical | error দেখায় না, ফল ভুল | ভুল সূত্র, `==`-এর জায়গায় `=` |

   - **Segmentation fault**: যে memory ব্যবহারের অনুমতি নেই সেখানে গেলে হয়, যেমন `NULL` pointer-এর মান পড়তে গেলে।
   - প্রশ্নে "wrong output but no error message" থাকলে উত্তর logical error।

   </blockquote>
   </details>

41. **Find output in C- Program:** *[BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*
   ```c
   #include<stdio.h>
   int main() {
   printf("%c", 100);
   return 0;
   }
   ```
   A) 100  
   B) one hundred  
   C) d  
   D) 0

   answer: C — d  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) d।** `%c` সংখ্যাটিকে অক্ষরের নম্বর হিসেবে পড়ে, আর 100 নম্বর অক্ষর হলো ছোট হাতের `d`।

   **আগে বেসিকটা বুঝি**

   Computer-এর memory-তে অক্ষর থাকে না, থাকে সংখ্যা। কোন সংখ্যা কোন অক্ষর, তার একটি ঠিক করা তালিকা আছে, নাম **ASCII** (American Standard Code for Information Interchange)। স্কুলের রোল নম্বরের মতো: রোল 97 হলো `a`, 98 হলো `b`।

   `printf`-এ `%` দিয়ে শুরু চিহ্ন (**format specifier**) বলে দেয় সংখ্যাটি কীভাবে দেখাতে হবে:

   - `%d`: সংখ্যা হিসেবে দেখাও
   - `%c`: এই নম্বরের **অক্ষরটি** দেখাও (c = character)

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `printf("%c", 100)`-এ চিহ্ন `%c`, তাই 100 নম্বর অক্ষর খুঁজতে হবে।
   - ধাপ ২: মনে রাখুন `'a'` = 97। এবার গুনুন:

   | নম্বর | 97 | 98 | 99 | 100 |
   |---|---|---|---|---|
   | অক্ষর | a | b | c | **d** |

   - ধাপ ৩: ছাপে **d**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 100 ছাপত `%d` থাকলে।
   - (B) one hundred: `printf` কখনো সংখ্যাকে কথায় লেখে না।
   - (D) 0: অক্ষর `'0'`-এর নম্বর 48, 100 নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | অক্ষর | ASCII code |
   |---|---|
   | `'0'` থেকে `'9'` | 48 থেকে 57 |
   | `'A'` থেকে `'Z'` | 65 থেকে 90 |
   | `'a'` থেকে `'z'` | 97 থেকে 122 |
   | space | 32 |
   | newline `'\n'` | 10 |
   | null `'\0'` | 0 |

   - ছোট হাতের অক্ষর = বড় হাতের অক্ষর + 32।
   - উল্টোটাও আসে: `printf("%d", 'A')` ছাপে 65, `printf("%c", 65)` ছাপে A।
   - Standard ASCII 7 bit-এর, মোট 128টি code (0 থেকে 127)। Extended ASCII 8 bit-এর, 256টি।

   </blockquote>
   </details>

42. **What will be a value of x?** *[JU CSE Admission 2016 NPU PreliAna 311]*  
   ```c
   int number = 4;
   printf ("x=%d", (number < 0) ? -1 : (number == 0) ? 0 : 1);
   ```

   (a) 1  
   (b) -1  
   (c) 0  
   (d) None

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 1।** `number`-এর মান 4, এটি 0-এর চেয়ে ছোট নয়, আবার 0-ও নয়, তাই শেষের মান 1 পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   Code-এর `? :` চিহ্ন দুটি মিলে একটি operator, নাম **conditional operator**। এটি এক লাইনে লেখা ছোট `if-else`:

   `শর্ত ? শর্ত সত্য হলে এই মান : শর্ত মিথ্যা হলে এই মান`

   যেমন `(5 > 3) ? 10 : 20`-এর মান 10, কারণ 5 > 3 সত্য।

   প্রশ্নে একটির ভেতরে আরেকটি `?:` আছে। প্রথমটির "মিথ্যা হলে" অংশেই দ্বিতীয়টি বসে আছে। Bracket দিয়ে লিখলে পরিষ্কার হয়:

   ```c
   (number < 0) ? -1 : ( (number == 0) ? 0 : 1 )
   ```

   সাধারণ `if-else`-এ লিখলে একই কথা দাঁড়ায়:

   ```c
   if (number < 0)       মান -1
   else if (number == 0) মান 0
   else                  মান 1
   ```

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | কী পরীক্ষা হচ্ছে | ফল | এরপর কোথায় যাবে |
   |---|---|---|---|
   | ধাপ ১ | `4 < 0` | মিথ্যা | প্রথম `:`-এর পরের অংশে |
   | ধাপ ২ | `4 == 0` | মিথ্যা | দ্বিতীয় `:`-এর পরের অংশে |
   | ধাপ ৩ | আর কোনো শর্ত নেই | মান **1** | `printf`-এ |

   `printf("x=%d", 1)` লেখার `%d`-এর জায়গায় 1 বসায়, তাই পর্দায় আসে `x=1`।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) -1 আসত `number` ঋণাত্মক হলে, যেমন -7।
   - (c) 0 আসত `number` ঠিক 0 হলে।
   - (d) None নয়, কারণ যেকোনো `number`-এর জন্য এই expression থেকে একটি মান বের হবেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - `?:` হলো C-এর একমাত্র **ternary** operator, মানে এর তিনটি operand লাগে।
   - দুই মানের মধ্যে শুধু একটিই হিসাব করা হয়, অন্যটি ছোঁয়াই হয় না।
   - একাধিক `?:` থাকলে ডান দিক থেকে জোড়া বাঁধে (right-to-left associativity)।
   - Precedence: `?:` আসে `=`-এর আগে, কিন্তু `<`, `==`, `&&`-এর পরে।
   - দুটির বড়টি বের করা: `max = (a > b) ? a : b;`

   </blockquote>
   </details>

43. **What will be output if you compile & and execute following C code?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 272 (ET: N/A)]*
   ```c
   void main() {
   const int i=5;
   i++;
   printf("%d", i);
   }
   ```
   a. 5  
   b. 6  
   c. 0  
   d. Compiler Error

   answer: d — Compiler Error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Compiler Error।** `i`-কে `const` বলা হয়েছে, মানে এর মান বদলানো নিষেধ, অথচ `i++` সেটাই বদলাতে চায়।

   **আগে বেসিকটা বুঝি**

   `const int i=5;` লাইনটি ভেঙে দেখি:

   - `int` = `i`-তে পূর্ণসংখ্যা থাকবে।
   - `=5` = শুরুর মান 5।
   - `const` = এই variable **read-only**। শুধু পড়া যাবে, নতুন মান লেখা যাবে না।

   আর `i++` মানে `i = i + 1`। অর্থাৎ `i` পড়ো, 1 যোগ করো, তারপর ফল আবার `i`-তে **লেখো**। এই লেখার কাজেই সমস্যা।

   **Compiler** হলো যে program আমাদের C code-কে চালানোর উপযোগী file বানিয়ে দেয়। চালানোর আগেই সে code পরীক্ষা করে। নিয়ম ভাঙা পেলে error দেখিয়ে থেমে যায়, এটিই **compile error**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `const int i=5;` ঠিক আছে। `i`-এর মান 5, আর এটি read-only হয়ে গেল।
   - ধাপ ২: `i++;` read-only জিনিসে লিখতে চায়। Compiler এখানে error দেয়: "increment of read-only variable 'i'"।
   - ধাপ ৩: Program তৈরিই হয় না, তাই `printf` চলার সুযোগ নেই, কোনো output-ও নেই।

   (`void main()` standard নয়, standard হলো `int main()`। অনেক compiler এটি মেনে নেয়। এখানে আসল error `i++`-এর জন্য।)

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 5 ছাপা হতো `i++` লাইনটি না থাকলে।
   - (b) 6 ছাপা হতো `const` শব্দটি না থাকলে।
   - (c) 0 আসার কোনো কারণই code-এ নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - `const` variable-এ মান দিতে হয় declare করার সময়েই। পরে `i = 6`, `i++`, `i += 1` সবই compile error।
   - `const int *p`: `p` দিয়ে মান বদলানো যায় না, কিন্তু `p`-কে অন্য ঠিকানায় নেওয়া যায়।
   - `int *const p`: `p`-কে অন্য ঠিকানায় নেওয়া যায় না, কিন্তু মান বদলানো যায়।
   - `const int *const p`: দুটির কোনোটিই বদলানো যায় না।
   - `#define PI 3.14`-এর কোনো type নেই, শুধু লেখা বদলে দেয়। `const float PI = 3.14;`-এর type আছে।

   </blockquote>
   </details>

44. **Find output:** *[Bangladesh Bank Assistant Programmer 2011 NPU PreliAna 311]*  
   ```c
   void main()
   {
   const int i= 5;
   i++;
   printf ("%d", i);
   return 0;
   }
   ```

   (a) 5  
   (b) 6  
   (c) 0  
   (d) Compile error

   answer: d — Compile error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Compile error।** `const` দেওয়া variable-এর মান `i++` দিয়ে বাড়ানো যায় না, তাই code-টি compile-ই হয় না।

   **আগে বেসিকটা বুঝি**

   Variable-কে একটি বাক্স ভাবুন। সাধারণ `int i = 5;` হলো খোলা বাক্স, যখন খুশি নতুন মান রাখা যায়। `const int i = 5;` হলো ভেতরে 5 রেখে তালা মারা কাচের বাক্স। মানটি দেখা যায়, বদলানো যায় না।

   - `i` পড়া, যেমন `printf("%d", i)`: চলবে।
   - `i`-তে লেখা, যেমন `i = 6`, `i++`, `i += 2`: চলবে না।

   `i++` দেখতে ছোট, কিন্তু কাজে এটি `i = i + 1`। তাই এটিও লেখার মধ্যেই পড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `const int i= 5;` দিয়ে `i` তালাবদ্ধ হলো।
   - ধাপ ২: `i++;` তালাবদ্ধ বাক্সে নতুন মান রাখতে চায়। Compiler জানায় `i` একটি read-only variable, তাই error।
   - ধাপ ৩: Error থাকলে চালানোর মতো program তৈরি হয় না। তাই 5 বা 6 কিছুই ছাপা হয় না।

   এই code-এ আরেকটি গোলমাল আছে। `void main()` মানে "এই function কোনো মান ফেরত দেবে না", অথচ শেষে লেখা `return 0;`। Compiler ভেদে এটি warning বা error দেয়। তবে উত্তর ঠিক করতে `i++`-ই যথেষ্ট।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 5 ভাবলে ধরে নেওয়া হয় compiler চুপচাপ `i++` বাদ দিয়ে দেবে। C তা করে না, error দেয়।
   - (b) 6 হতো `const` না থাকলে।
   - (c) 0 code-এর কোথাও থেকে আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে `const` দেখলেই খুঁজুন নিচে কোথাও মান বদলানো হচ্ছে কি না। হলে উত্তর compile error।
   - এটি **compile time** error, runtime error নয়। Program চলা শুরুই করে না।
   - `void` function-এ শুধু `return;` লেখা যায়, `return 0;` নয়।
   - `main`-এর standard রূপ `int main(void)`।

   </blockquote>
   </details>

45. **Find output:** *[Bangladesh Bank Assistant Programmer 2007 NPU PreliAna 311]*  
   ```c
   int x = 0, y = 5;
   x = y++;
   printf ("%d %d", x, y);
   ```

   (a) 5, 6  
   (b) 6, 6  
   (c) 6, 15  
   (d) 5, 5

   answer: a — 5, 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 5, 6।** `y++` আগে পুরনো মান 5 দিয়ে দেয়, তারপর `y` বেড়ে 6 হয়।

   **আগে বেসিকটা বুঝি**

   `++` মানে মান 1 বাড়ানো। তবে `++` কোন পাশে আছে তার উপর ফল বদলায়:

   - `y++` (**post-increment**, `++` পরে): আগে পুরনো মানটি ব্যবহার, পরে বাড়ানো।
   - `++y` (**pre-increment**, `++` আগে): আগে বাড়ানো, পরে নতুন মানটি ব্যবহার।

   `++` যেদিকে, বাড়ানোর কাজটিও সেই সময়ে। পরে লেখা মানে পরে বাড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   `x = y++;` লাইনটি ভেঙে লিখলে দুটি কাজ হয়: `x = y;` তারপর `y = y + 1;`

   | ধাপ | কী ঘটল | `x` | `y` |
   |---|---|---|---|
   | ধাপ ১ | `int x = 0, y = 5;` | 0 | 5 |
   | ধাপ ২ | `y`-এর পুরনো মান `x`-এ গেল | 5 | 5 |
   | ধাপ ৩ | এবার `y` 1 বাড়ল | 5 | 6 |

   `printf` ছাপে `5 6`। অপশনে মাঝে comma দেওয়া আছে, তবে বোঝানো হয়েছে এটাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 6, 6 হতো `x = ++y;` লিখলে। তখন `y` আগে 6 হয়ে তারপর `x`-এ যেত।
   - (c) 6, 15-এর সাথে code-এর কোনো সম্পর্ক নেই। কোথাও 15 তৈরি হয় না।
   - (d) 5, 5 ভাবলে `y`-এর পরে বেড়ে যাওয়াটা বাদ পড়ে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   শুরুতে `y = 5` ধরে:

   | Code | `x` | `y` |
   |---|---|---|
   | `x = y++;` | 5 | 6 |
   | `x = ++y;` | 6 | 6 |
   | `x = y--;` | 5 | 4 |
   | `x = --y;` | 4 | 4 |

   - `y++;` একা এক লাইনে থাকলে `++y;`-এর সাথে কোনো পার্থক্য নেই।
   - `++` শুধু variable-এর উপর চলে। `5++` বা `(a+b)++` compile error।
   - একই expression-এ `y++ + y` লেখা **undefined behaviour**, মানে ফল কী হবে C ঠিক করে দেয়নি।

   </blockquote>
   </details>

46. **Find the output of the following code snippet:** *[49th Special BCS NPU PreliAna 70], [49th Special BCS (Computer Science) NPU PreliAna 847]*  
   ```c
   #include <stdio.h>
   #define MULTIPLY(a,b) a/b
   int main() {
       int x = 5, y = 2, result;
       result = MULTIPLY(y+x, y+x);
       printf("%d", result);
       return 0;
   }
   ```

   (a) 1  
   (b) 7  
   (c) 9  
   (d) Runtime error

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 9।** Macro আগে হিসাব করে না, শুধু লেখাটা হুবহু বসিয়ে দেয়, তাই bracket ছাড়া হিসাবের ক্রম পাল্টে যায়।

   **আগে বেসিকটা বুঝি**

   `#define MULTIPLY(a,b) a/b` একটি **macro**। Macro মানে লেখা বদলানোর নিয়ম: code-এ যেখানে `MULTIPLY(..., ...)` পাবে, সেখানে `a/b` লেখাটা বসাও। কাজটি করে **preprocessor**, compile শুরু হওয়ার আগেই।

   Function আর macro-র পার্থক্য এখানেই:

   - Function আগে `y+x` হিসাব করে 7 বানাত, তারপর 7 নিয়ে ভেতরে যেত।
   - Macro হিসাব করে না। `a`-র জায়গায় `y+x` অক্ষরগুলোই বসায়।

   (নাম `MULTIPLY` হলেও ভেতরে আছে `/`, মানে ভাগ। এটি একটি ফাঁদ। নাম নয়, ভেতরের লেখা দেখতে হবে।)

   আরেকটি কথা: C-তে int-কে int দিয়ে ভাগ করলে দশমিকের পরের অংশ ফেলে দেওয়া হয়। তাই `5/2` = 2, 2.5 নয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `a`-র জায়গায় `y+x`, `b`-র জায়গায়ও `y+x` বসাই:

   ```c
   MULTIPLY(y+x, y+x)
   a / b
   y+x/y+x        /* কোনো bracket যোগ হয়নি */
   ```

   - ধাপ ২: মান বসাই, `x = 5`, `y = 2`: `2 + 5/2 + 5`।
   - ধাপ ৩: `/`-এর কাজ `+`-এর আগে হয়। তাই মাঝের `5/2` আগে, ফল 2।
   - ধাপ ৪: 2 + 2 + 5 = **9**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1 আসে যদি `(y+x)/(y+x)` = 7/7 ভাবেন। Macro-তে bracket নেই, তাই তা হয় না।
   - (b) 7 শুধু `y+x`-এর মান, পুরো হিসাবের নয়।
   - (d) Runtime error হয় না। ভাগ হচ্ছে `y` = 2 দিয়ে, 0 দিয়ে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Macro-র প্রশ্নে আগে হাতে লেখাটা বসিয়ে নিন, তারপর হিসাব করুন।
   - নিরাপদ macro: প্রতিটি parameter-এ এবং পুরোটাতে bracket, যেমন `#define DIV(a,b) ((a)/(b))`।
   - `#define SQUARE(x) x*x` হলে `SQUARE(2+3)` = `2+3*2+3` = 11, 25 নয়।
   - `SQUARE(i++)`-এ `i++` দুবার বসে যায়, ফল undefined। Function-এ এই সমস্যা নেই।
   - Macro কোনো type পরীক্ষা করে না।

   </blockquote>
   </details>

47. **What is the output of the following C code?** *[49th Special BCS NPU PreliAna 58], [49th Special BCS (Computer Science) NPU PreliAna 841]*  
   ```c
   int main() {
       int arr[5] = {1, 2, 3, 4, 5};
       int *p = (arr + 2);
       printf("%d", p[-1]);
       return 0;
   }
   ```

   (a) 2  
   (b) 3  
   (c) Undefined behaviour  
   (d) Compilation error

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 2।** `p` আছে মান 3-এর ঘরে, আর `p[-1]` মানে তার ঠিক এক ঘর আগেরটি, সেখানে আছে 2।

   **আগে বেসিকটা বুঝি**

   - `int arr[5] = {1, 2, 3, 4, 5};` = পাশাপাশি পাঁচটি ঘর। ঘরের নম্বর (**index**) শুরু হয় 0 থেকে, তাই `arr[0]` = 1 আর `arr[4]` = 5।
   - **Pointer** হলো এমন variable, যা কোনো মান নয়, একটি ঘরের ঠিকানা মনে রাখে। `int *p` তেমন একটি pointer।
   - Array-এর নাম `arr` একা লিখলে প্রথম ঘরের ঠিকানা বোঝায়। `arr + 2` মানে সেখান থেকে 2 ঘর সামনে, অর্থাৎ `arr[2]`-এর ঠিকানা।
   - `p[i]` আসলে `*(p + i)`-এর ছোট রূপ: "`p` থেকে `i` ঘর সরে সেই ঘরের মানটা দাও।" `i` ঋণাত্মক হলে পেছনে সরে।

   ![পাঁচ ঘরের array 1 2 3 4 5; p আছে index 2-এর ঘরে, p[-1] তার আগের ঘর index 1, মান 2](images/c-programming-negative-index-pointer-0047.svg)
   *নীল ঘরে `p`, তার এক ঘর বামে সবুজ ঘরটি `p[-1]`।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `p = arr + 2`, তাই `p` আছে `arr[2]`-তে, মান 3।
   - ধাপ ২: `p[-1]` = `*(p - 1)`, মানে 1 ঘর পেছনে।
   - ধাপ ৩: index 2 - 1 = 1, আর `arr[1]` = **2**। এটাই output।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 3 হলো `p[0]`, অর্থাৎ `p` যে ঘরে দাঁড়িয়ে আছে।
   - (c) Undefined behaviour হতো array-এর বাইরে গেলে, যেমন `arr[-1]`। এখানে `arr[1]` array-এর ভেতরেই আছে।
   - (d) Pointer-এ ঋণাত্মক index লেখা C-তে বৈধ, তাই compile error নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - `arr[i]`, `*(arr + i)`, `*(i + arr)` আর `i[arr]` চারটিই এক জিনিস।
   - `p + 1` মানে 1 byte নয়, 1 **element** সামনে। `int` 4 byte হলে ঠিকানা 4 বাড়ে।
   - একই array-এর দুটি pointer বিয়োগ করলে মাঝে কতটি element আছে তা পাওয়া যায়।
   - ঋণাত্মক index চলবে কি না, তা ঠিক হয় ঘরটি array-এর ভেতরে পড়ে কি না তা দিয়ে।

   </blockquote>
   </details>

## Control Statements & Loops (29)

1. **Which loop executes at least once?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) for  
    খ) while  
    গ) do while  
    ঘ) for each

   answer: গ — do while  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) do while।** এই loop আগে কাজ করে, পরে শর্ত দেখে, তাই অন্তত একবার চলবেই।

   **আগে বেসিকটা বুঝি**

   **Loop** মানে একই কাজ বারবার করানোর ব্যবস্থা। প্রতিটি loop-এ দুটি জিনিস থাকে:

   - **Body**: যে কাজটি বারবার হবে (`{ }`-এর ভেতরের লাইনগুলো)।
   - **Condition**: কতক্ষণ চলবে তার শর্ত। শর্ত সত্য থাকলে চলে, মিথ্যা হলে থামে।

   এখন প্রশ্ন হলো, শর্তটা কখন দেখা হয়? সিনেমা হলে ঢোকার **আগে** ticket দেখলে, ticket ছাড়া কেউ ঢুকতেই পারে না। কিন্তু বের হওয়ার সময় দেখলে, সবাই অন্তত একবার ঢুকে পড়েছে।

   - `for` আর `while` ঢোকার আগে দেখে।
   - `do while` বের হওয়ার সময় দেখে।

   **এবার প্রশ্নটা সমাধান করি**

   ইচ্ছা করে এমন শর্ত নিই যা শুরু থেকেই মিথ্যা:

   ```c
   int i = 10;
   do {
       printf("Hello");
   } while (i < 5);
   ```

   - ধাপ ১: `do` দেখে program সোজা body-তে ঢোকে, কোনো শর্ত দেখে না। `Hello` ছাপা হয়।
   - ধাপ ২: এবার শর্ত: `10 < 5` মিথ্যা, তাই loop থামে।
   - ধাপ ৩: শর্ত মিথ্যা হয়েও কাজ হলো 1 বার। এর জায়গায় `while (i < 5)` হলে হতো 0 বার।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) `for` শুরুতেই শর্ত দেখে, তাই 0 বারও চলতে পারে।
   - (খ) `while`-ও শুরুতে শর্ত দেখে, 0 বার চলতে পারে।
   - (ঘ) `for each` নামে C-তে কোনো loop নেই। Java, C#-এ আছে। সেখানেও তালিকা খালি হলে 0 বার চলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Loop | শর্ত কখন দেখে | কমপক্ষে কতবার চলে |
   |---|---|---|
   | `for` | body-র আগে | 0 |
   | `while` | body-র আগে | 0 |
   | `do while` | body-র পরে | 1 |

   - `do while`-এর শেষে semicolon লাগে: `while (i < 5);`
   - `for`, `while` = **entry-controlled**; `do while` = **exit-controlled**।

   </blockquote>
   </details>

2. **Which loop is guaranteed to execute at least once?** *[Combined Bank Officer (IT) 2026 NPU PreliAna 42], [Combined Bank Officer (IT) 2026 NPU PreliAna 73], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 803]*  
   (a) for  
   (b) while  
   (c) do...while  
   (d) None of the above

   answer: c — do...while  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) do...while।** এর body লেখা থাকে শর্তের আগে, তাই শর্ত পরীক্ষার আগেই একবার কাজ হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   Loop একই কাজ বারবার করে, যতক্ষণ তার শর্ত (condition) সত্য থাকে। প্রশ্নের "guaranteed" কথাটার মানে: শর্ত যেমনই হোক, **নিশ্চিতভাবে** একবার চলবে কোনটি?

   উত্তর লুকিয়ে আছে code লেখার ক্রমেই। Program উপর থেকে নিচে চলে:

   ```c
   while (condition) {   /* আগে শর্ত */
       body              /* পরে কাজ */
   }

   do {
       body              /* আগে কাজ */
   } while (condition);  /* পরে শর্ত */
   ```

   **এবার প্রশ্নটা সমাধান করি**

   শুরুতে `i = 5`, আর শর্ত `i < 3`, যা প্রথম থেকেই মিথ্যা। Body-তে আছে `i++`, মানে `i` 1 বাড়াও।

   | Loop | কী ঘটে | Body কতবার | শেষে `i` |
   |---|---|---|---|
   | `while (i < 3) { i++; }` | `5 < 3` মিথ্যা, ভেতরে ঢোকেই না | 0 | 5 |
   | `do { i++; } while (i < 3);` | আগে `i` হয় 6, পরে `6 < 3` মিথ্যা, থামে | 1 | 6 |

   শর্ত মিথ্যা হওয়ার পরও `do...while` একবার চলেছে। এটাই প্রশ্নের "guarantee"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `for` প্রথমবার ঢোকার আগেও শর্ত দেখে। শর্ত মিথ্যা হলে একবারও চলে না।
   - (b) `while`-এর বেলাতেও তাই।
   - (d) None of the above নয়, কারণ `do...while` এই নিশ্চয়তা দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - আগে শর্ত: `for`, `while` (entry-controlled বা pre-test loop)। কমপক্ষে 0 বার।
   - আগে কাজ: `do...while` (exit-controlled বা post-test loop)। কমপক্ষে 1 বার।
   - `while (condition)`-এর পরে semicolon লাগে শুধু `do...while`-এ।
   - Menu দেখানোর program-এ `do...while` মানানসই, কারণ menu অন্তত একবার দেখাতেই হয়।

   </blockquote>
   </details>

3. **Which statement always executes at least one block?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 824]*  
   (a) if  
   (b) switch  
   (c) if-else  
   (d) none

   answer: c — if-else  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) if-else।** শর্ত সত্য হলে `if`-এর block চলে, মিথ্যা হলে `else`-এর block চলে, তাই একটি না একটি চলবেই।

   **আগে বেসিকটা বুঝি**

   **Block** মানে `{ }`-এর ভেতরে রাখা এক দল লাইন। `if`, `if-else` আর `switch` হলো **selection statement**: শর্ত দেখে ঠিক করে কোন block চলবে।

   মূল কথা হলো, "শর্ত না মিললে কী হবে" সেই ব্যবস্থা আছে কি না:

   ```c
   if (x > 0)
       printf("positive");      /* শর্ত সত্য হলে */
   else
       printf("not positive");  /* শর্ত মিথ্যা হলে */
   ```

   **এবার প্রশ্নটা সমাধান করি**

   `x = -3` ধরে তিনটি statement মিলিয়ে দেখি:

   - ধাপ ১: শুধু `if (x > 0)`: শর্ত মিথ্যা, বিকল্প নেই। কোনো block চলল না।
   - ধাপ ২: `switch (x)`, যার ভেতরে শুধু `case 1` আর `case 2`: -3 কারও সাথে মেলে না। `default` না থাকলে কিছুই চলে না।
   - ধাপ ৩: `if-else`: শর্ত মিথ্যা, তাই `else`-এর block চলল। `x` ধনাত্মক হলে `if`-এর block চলত। কোনোভাবেই ফাঁকা যাওয়ার উপায় নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শুধু `if`-এ শর্ত মিথ্যা হলে কিছুই চলে না।
   - (b) `switch`-এ কোনো `case` না মিললে, আর `default` না থাকলে, কিছুই চলে না। `default` লেখা বাধ্যতামূলক নয়।
   - (d) none নয়, কারণ `if-else` নিশ্চয়তা দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Statement | কয়টি block চলতে পারে |
   |---|---|
   | `if` | 0 বা 1 |
   | `if-else` | ঠিক 1 |
   | শেষে `else` ছাড়া `else if` ladder | 0 বা 1 |
   | `default` ছাড়া `switch` | 0 হতে পারে |

   - C-তে 0 মানে মিথ্যা, 0 ছাড়া যেকোনো মান সত্য।
   - `else` জোড়া বাঁধে তার সবচেয়ে কাছের জোড়াহীন `if`-এর সাথে (dangling else নিয়ম)।
   - Loop-এর মধ্যে অন্তত একবার চলার নিশ্চয়তা দেয় `do-while`।

   </blockquote>
   </details>

4. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 508 (ET: ANZA)], [Officer (IT) 2024 NPU PreliAna 47], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 903]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i = 0; i = 0; i--)  
   (d) for (i=n-1; i>-1; i--)

   answer: d — for (i=n-1; i>-1; i--)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) for (i=n-1; i>-1; i--)।** এটি উল্টো দিক থেকে চললেও ঠিক একই index-গুলোতে যায়: 0 থেকে n-1।

   **আগে বেসিকটা বুঝি**

   `for`-এর bracket-এ semicolon দিয়ে আলাদা করা তিনটি অংশ থাকে। `for (i = 0; i < n; i++)`-এ:

   - `i = 0` = কোথা থেকে শুরু।
   - `i < n` = কতক্ষণ চলবে। এটি মিথ্যা হলেই থামে।
   - `i++` = প্রতি পাকের শেষে `i` 1 বাড়ে। (`i--` হলে 1 কমে।)

   প্রশ্নটি জানতে চাইছে: কোন loop-এ `i` মূল loop-এর মতো **একই মানগুলো** নেয়? ক্রম উল্টো হলেও চলবে, মানগুলো এক হতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   n নিয়ে ভাবা কঠিন, তাই n = 5 ধরি। মূল loop-এ `i` হয় 0, 1, 2, 3, 4। 5 হলে `5 < 5` মিথ্যা, তাই থামে।

   ![n = 5 ধরে মূল loop ও চারটি অপশনের i কোন কোন মান নেয়; শুধু (d) মূলটির মতো 0 থেকে 4 নেয়](images/c-programming-for-loop-index-range-0051.svg)
   *প্রথম সারির সাথে মিলিয়ে দেখুন, শুধু (d) হুবহু মেলে।*

   - ধাপ ১: (d)-তে শুরু `i = n-1` = 4।
   - ধাপ ২: `i > -1` মানে 0 পর্যন্ত চলবে, কারণ `0 > -1` সত্য, কিন্তু `-1 > -1` মিথ্যা।
   - ধাপ ৩: তাই `i` হয় 4, 3, 2, 1, 0। মূল loop-এর সেই পাঁচটি মানই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `i` হয় 5, 4, 3, 2, 1। বাড়তি 5 ঢুকেছে, 0 বাদ পড়েছে।
   - (b) `i` হয় 4, 3, 2, 1। `i>0` বলে 0 বাদ পড়েছে।
   - (c) মাঝে `i = 0`, এটি `==` নয়, assignment। এর মান 0, আর C-তে 0 মানে মিথ্যা, তাই loop একবারও চলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - n ঘরের array-তে index 0 থেকে n-1 পর্যন্ত।
   - উল্টো দিকে ঘোরার দুটি রূপ একই: `i > -1` আর `i >= 0`।
   - এমন প্রশ্নে n-এর জায়গায় ছোট সংখ্যা বসিয়ে প্রথম ও শেষ মান মিলিয়ে নিন।
   - `i < n`-এর বদলে `i <= n` লিখলে এক ঘর বেশি চলে, একে বলে **off-by-one** error।
   - `=` মান বসায়, `==` তুলনা করে।

   </blockquote>
   </details>

5. **Which of the following statements about the "do while" loop is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) The condition is checked before the loop body is executed for the first time.  
   b) The loop body is guaranteed to execute at least once.  
   c) The loop condition must always be false for the loop to execute.  
   d) The "do while" loop and "while" loop have identical behavior in all cases.

   answer: b — The loop body is guaranteed to execute at least once.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) The loop body is guaranteed to execute at least once.** `do while` আগে কাজটি করে, তারপর শর্ত দেখে, তাই একবার চলা নিশ্চিত।

   **আগে বেসিকটা বুঝি**

   Loop-এর **body** হলো যে লাইনগুলো বারবার চলে, আর **condition** হলো চলতে থাকার শর্ত। `while` আর `do while` দুটিতেই এই দুই জিনিস আছে, শুধু ক্রম আলাদা:

   ![বামে while: আগে শর্ত, পরে body; ডানে do while: আগে body, পরে শর্ত](images/c-programming-while-vs-do-while-0052.svg)
   *উপরের প্রথম ঘরটি দেখুন: `while`-এ শর্ত, `do while`-এ body।*

   ছবিতে `do while`-এর প্রথম ঘরে পৌঁছাতে কোনো শর্ত পার হতে হয় না। তাই body একবার চলবেই। কথায় বললে, "আগে একবার করো, তারপর দেখো আবার করতে হবে কি না।"

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি বাক্য ছবির সাথে মেলাই:

   - ধাপ ১: (a) বলছে শর্ত আগে দেখা হয়। `do while`-এ শর্ত আছে নিচে, তাই ভুল।
   - ধাপ ২: (b) বলছে body অন্তত একবার চলে। Body আছে সবার উপরে, তাই **ঠিক**।
   - ধাপ ৩: (c) বলছে শর্ত মিথ্যা হলে loop চলে। ছবিতে "সত্য" তীরটিই আবার body-তে ফেরে, তাই ভুল।
   - ধাপ ৪: (d) বলছে দুটি সব সময় একই আচরণ করে। শুরুতেই শর্ত মিথ্যা হলে `while` চলে 0 বার, `do while` 1 বার, তাই ভুল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) এটি `while` আর `for`-এর বর্ণনা।
   - (c) উল্টো কথা। শর্ত **সত্য** থাকলে loop আবার চলে, মিথ্যা হলে থামে।
   - (d) শর্ত শুরুতে সত্য হলে দুটি একই ফল দেয়, কিন্তু "in all cases" নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | `while` | `do while` |
   |---|---|---|
   | শর্ত দেখে | body-র আগে | body-র পরে |
   | কমপক্ষে চলে | 0 বার | 1 বার |
   | ধরন | entry-controlled | exit-controlled |
   | `while(...)`-এর পরে semicolon | না | হ্যাঁ |

   - `do while`-এর ভেতরে `continue` দিলে program সরাসরি নিচের শর্তে যায়।
   - MCQ-তে "always", "in all cases" লেখা বাক্য বেশি সাবধানে যাচাই করুন।

   </blockquote>
   </details>

6. **Write a C program to check whether a given integer is a palindrome number or not.** *[BGDCL (Bakhrabad Gas) Assistant Engineer 15.03.2024 BTBX 381-382 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর:** সংখ্যাটির অঙ্কগুলো উল্টে নতুন একটি সংখ্যা বানাই, সেটি মূল সংখ্যার সমান হলে সংখ্যাটি palindrome।

   **আগে বেসিকটা বুঝি**

   **Palindrome number** মানে যে সংখ্যা সামনে থেকে বা পেছন থেকে পড়লে একই থাকে। যেমন 121, 1331, 7। কিন্তু 123 উল্টালে 321, তাই এটি palindrome নয়।

   অঙ্ক উল্টাতে তিনটি ছোট কৌশল লাগে:

   - `n % 10` = 10 দিয়ে ভাগের **ভাগশেষ**, মানে শেষ অঙ্ক। 121 % 10 = 1।
   - `n / 10` = int-এর ভাগে দশমিক বাদ যায়, তাই শেষ অঙ্কটি মুছে যায়। 121 / 10 = 12।
   - `reversed * 10 + digit` = ডান পাশে নতুন অঙ্ক জোড়া। 12-এর পাশে 1 জুড়তে 12 × 10 + 1 = 121।

   ```c
   #include <stdio.h>

   int main() {
       int n, temp, digit, reversed = 0;

       printf("Enter an integer: ");
       scanf("%d", &n);

       temp = n;                              /* n অক্ষত থাকুক */

       while (temp > 0) {
           digit = temp % 10;                 /* শেষ অঙ্ক নিলাম */
           reversed = reversed * 10 + digit;  /* পাশে জুড়লাম */
           temp = temp / 10;                  /* শেষ অঙ্ক মুছলাম */
       }

       if (n == reversed)
           printf("%d is a palindrome number.\n", n);
       else
           printf("%d is not a palindrome number.\n", n);

       return 0;
   }
   ```

   `temp` কেন লাগল? Loop চলতে চলতে `temp` শেষ হয়ে 0 হয়ে যায়। `n` নিজে ব্যবহার করলে শেষে তুলনা করার মতো মূল সংখ্যা আর থাকত না।

   **এবার প্রশ্নটা সমাধান করি**

   `n = 121` দিয়ে program-টি হাতে চালাই। শুরুতে `temp = 121`, `reversed = 0`:

   | পাক | `digit` | `reversed` | `temp` |
   |---|---|---|---|
   | ধাপ ১ | 1 | 0 × 10 + 1 = 1 | 12 |
   | ধাপ ২ | 2 | 1 × 10 + 2 = 12 | 1 |
   | ধাপ ৩ | 1 | 12 × 10 + 1 = 121 | 0 |

   `temp` 0 হওয়ায় loop থামে। `n` = 121 আর `reversed` = 121 সমান, তাই output: `121 is a palindrome number.`

   ঋণাত্মক সংখ্যায় (যেমন -121) loop একবারও চলে না, `reversed` থাকে 0। দুটি সমান নয়, তাই "not a palindrome" আসে। এটাই ঠিক, কারণ minus চিহ্ন উল্টো দিকে মেলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - শেষ অঙ্ক `n % 10`, শেষ অঙ্ক বাদ `n / 10`।
   - একই loop দিয়ে অঙ্কের যোগফল (`sum += digit`) আর অঙ্ক গোনা (`count++`) যায়।
   - **Armstrong number**: প্রতিটি অঙ্কের ঘাত (মোট অঙ্কসংখ্যা অনুযায়ী) যোগ করলে মূল সংখ্যা আসে। 153 = 1³ + 5³ + 3³।
   - Loop চলে যতগুলো অঙ্ক ততবার, তাই time complexity O(d), d = অঙ্কসংখ্যা।

   </blockquote>
   </details>

7. **What can be used to terminate for(;;)?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** break statement

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: `break` statement।** `for(;;)` নিজে থেকে কখনো থামে না, `break` তাকে মাঝপথে থামিয়ে বের করে আনে।

   **আগে বেসিকটা বুঝি**

   সাধারণ `for`-এ তিনটি অংশ থাকে: `for (শুরু; শর্ত; পরিবর্তন)`। যেমন `for (i = 0; i < 5; i++)`।

   C-তে তিনটি অংশই খালি রাখা যায়, শুধু দুটি semicolon থাকতে হয়। তাই `for(;;)` বৈধ code। মাঝের শর্তটি খালি থাকলে C ধরে নেয় শর্ত **সব সময় সত্য**। শর্ত কখনো মিথ্যা হয় না, loop-ও কখনো থামে না। একে বলে **infinite loop**।

   **এবার প্রশ্নটা সমাধান করি**

   শর্ত দিয়ে যখন থামানো যাচ্ছে না, তখন ভেতর থেকে বের হতে হবে। সেই কাজ করে `break`:

   ```c
   int i = 0;
   for (;;) {
       if (i == 5)
           break;
       printf("%d ", i);
       i++;
   }
   ```

   - ধাপ ১: `i` = 0 থেকে 4 পর্যন্ত `i == 5` মিথ্যা, তাই ছাপা হয় `0 1 2 3 4`।
   - ধাপ ২: `i` = 5 হলে `break` চলে। Loop সেখানেই শেষ।
   - ধাপ ৩: Program চলে যায় loop-এর `}`-এর পরের লাইনে।

   `break`-কে সাধারণত একটি `if`-এর ভেতরে রাখা হয়। নইলে প্রথম পাকেই loop শেষ হয়ে যেত।

   `return` (পুরো function শেষ), `exit()` (পুরো program শেষ) আর `goto` (অন্য লাইনে লাফ) দিয়েও বের হওয়া যায়। তবে শুধু loop থামানোর সাধারণ উপায় `break`, পরীক্ষার উত্তরও এটাই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Statement | কী শেষ হয় |
   |---|---|
   | `break` | সবচেয়ে কাছের loop বা `switch` |
   | `continue` | শুধু চলতি পাক, loop চলতেই থাকে |
   | `return` | চলতি function |
   | `exit()` | পুরো program |

   - একই রকম infinite loop: `for(;;)`, `while(1)`, `do { } while(1);`।
   - Loop-এর ভেতরে loop থাকলে `break` শুধু ভেতরেরটি থেকে বের করে।

   </blockquote>
   </details>

8. **What can be used to terminate a for(;;) loop?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: `break` statement।** এই loop-এ থামার কোনো শর্ত লেখা নেই, তাই ভেতর থেকে `break` দিয়ে বের হতে হয়।

   **আগে বেসিকটা বুঝি**

   `for(;;)` লেখাটি ভেঙে দেখি। Bracket-এর ভেতরে থাকার কথা `শুরু; শর্ত; পরিবর্তন`। এখানে তিনটিই খালি:

   - শুরু খালি = আলাদা করে কিছু প্রস্তুত করার নেই।
   - শর্ত খালি = C একে "সব সময় সত্য" ধরে।
   - পরিবর্তন খালি = পাকের শেষে কিছু বদলানোর নেই।

   মানে দাঁড়ায় "চিরকাল চলতে থাকো", অর্থাৎ **infinite loop**। দরজা ছাড়া ঘরের মতো, `break` হলো ভেতর থেকে বের হওয়ার পথ।

   **এবার প্রশ্নটা সমাধান করি**

   বাস্তব একটি উদাহরণ: user 0 না দেওয়া পর্যন্ত সংখ্যার বর্গ দেখাও।

   ```c
   int n;
   for (;;) {
       scanf("%d", &n);
       if (n == 0)
           break;
       printf("%d\n", n * n);
   }
   printf("Done");
   ```

   - ধাপ ১: user 4 দিল। `4 == 0` মিথ্যা, তাই 16 ছাপা হলো, loop আবার শুরু।
   - ধাপ ২: user 0 দিল। শর্ত সত্য, `break` চলল।
   - ধাপ ৩: loop ওখানেই শেষ, program গেল পরের লাইনে, ছাপা হলো `Done`।

   কতবার চলবে আগে জানা নেই, এমন কাজে `for(;;)` আর `break` একসাথে ব্যবহার করা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `for(;;)` থামানোর উত্তর `break`। এছাড়া `return`, `exit()`, `goto` দিয়েও বের হওয়া যায়।
   - `continue` দিয়ে থামে **না**। এটি শুধু বাকি অংশ বাদ দিয়ে পরের পাকে যায়।
   - `for`-এর শর্ত খালি রাখা যায়, কিন্তু `while()`-এর শর্ত খালি রাখলে compile error।
   - `for(;;)` আর `while(1)` একই কাজ করে।

   </blockquote>
   </details>

9. **Which keyword is used to skip the rest of a loop and carry on from the top of the loop again?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)], [NPCBL 2023 NPU PreliAna 42], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 74], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913]*  
   a) Break  
   b) resume  
   c) continue  
   d) skip

   answer: c — continue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) continue।** `continue` চলতি পাকের বাকি কাজ বাদ দিয়ে loop-কে পরের পাকে নিয়ে যায়।

   **আগে বেসিকটা বুঝি**

   **Keyword** হলো এমন শব্দ, যার অর্থ C আগেই ঠিক করে রেখেছে, যেমন `for`, `if`। Loop-এর একবার ঘোরাকে বলে এক পাক বা **iteration**।

   ধরুন আপনি 1 থেকে 5 রোল ডাকছেন, আর 3 রোলের ছাত্র অনুপস্থিত। দুটি কাজ করা যায়:

   - 3-কে বাদ দিয়ে 4-এ চলে যাওয়া। এটি `continue`।
   - রোল ডাকাই বন্ধ করে দেওয়া। এটি `break`।

   ![0 থেকে 4 পর্যন্ত loop-এ i == 3 হলে: continue দিলে 3 বাদ পড়ে 4 ছাপা হয়, break দিলে 3-এ এসে loop শেষ](images/c-programming-continue-vs-break-0056.svg)
   *উপরে `continue`, নিচে `break`। 3-এর পরে কী হয় দেখুন।*

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   for (int i = 0; i < 5; i++) {
       if (i == 3) continue;
       printf("%d ", i);
   }
   ```

   - ধাপ ১: `i` = 0, 1, 2-তে শর্ত মিথ্যা, তাই ছাপা হয় `0 1 2`।
   - ধাপ ২: `i` = 3 হলে `continue` চলে। নিচের `printf` বাদ যায়।
   - ধাপ ৩: loop থামে না, উপরে ফেরে। `i++` হয়ে `i` = 4, ছাপা হয় `4`।

   Output: `0 1 2 4`। প্রশ্নের "skip the rest" আর "carry on from the top" দুটিই মিলে গেল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `break` loop থেকে একেবারে বের করে দেয়, উপরে ফেরে না। (C-তে keyword-টি ছোট হাতের `break`।)
   - (b) `resume` নামে C-তে কোনো keyword নেই।
   - (d) `skip` নামেও নেই। প্রশ্নে "skip" শব্দটি আছে বলে এটি ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - `continue` = এই পাক বাদ, পরের পাক চলবে। `break` = loop শেষ।
   - `for`-এ `continue`-এর পরে আগে `i++` হয়, তারপর শর্ত দেখা হয়।
   - `while` আর `do-while`-এ `continue` সোজা শর্তে যায়। তাই `i++` তার আগে না থাকলে infinite loop হতে পারে।
   - `continue` শুধু loop-এর ভেতরে চলে, একা `switch`-এ নয়। `break` দুটিতেই চলে।

   </blockquote>
   </details>

10. **How many times will the loop iterate?** *[NPCBL 2023 NPU PreliAna 47], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 74], [NPU PreliAna clouditorg exam], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913]*  
   ```c
   for (i=0; i!= 11; i+=2)
   printf(" i= %d\n", i) ;
   ```

   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: d — infinite  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) infinite।** `i` শুধু জোড় সংখ্যা হয়, কখনো ঠিক 11 হয় না, তাই থামার শর্ত আসে না।

   **আগে বেসিকটা বুঝি**

   `for (i=0; i!= 11; i+=2)`-এর তিন অংশ:

   - `i=0` = শুরু 0 থেকে।
   - `i!= 11` = "`i` যতক্ষণ 11-এর **সমান নয়**, ততক্ষণ চলো।" থামবে শুধু `i` ঠিক 11 হলে।
   - `i+=2` = প্রতি পাকের শেষে `i` 2 বাড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   0 থেকে 2 করে লাফ দিলে `i` কোন কোন ঘরে পড়ে?

   ![0 থেকে 2 করে লাফ দিয়ে 8, 10, 12, 14: 11-এর উপর দিয়ে চলে যায়](images/c-programming-loop-jumps-over-11-0057.svg)
   *লাল 11-তে কোনো লাফ এসে পড়ে না।*

   | ধাপ | `i` | `i != 11`? |
   |---|---|---|
   | ধাপ ১ | 0 | সত্য, চলো |
   | ধাপ ২ | 2 | সত্য, চলো |
   | ... | 4, 6, 8 | সত্য, চলো |
   | ধাপ ৬ | 10 | সত্য, চলো |
   | ধাপ ৭ | 12 | এখনো সত্য, 11 পার হয়ে গেছে |

   12-ও 11-এর সমান নয়, 14-ও নয়। শর্ত কখনো মিথ্যা হয় না, তাই loop **infinite**।

   (কাগজে-কলমে `i` একসময় int-এর সীমা ছাড়িয়ে যাবে, তাকে বলে overflow। C-তে তার ফল নির্দিষ্ট নয়। পরীক্ষার উত্তর infinite-ই।)

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 9, (b) 10, (c) 8: তিনটিতেই ধরে নেওয়া হয়েছে loop 11-এর কাছে গিয়ে থামবে। কিন্তু `!=` "বড় হয়ে গেছে কি না" দেখে না, শুধু "সমান কি না" দেখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `for (i=0; i<11; i+=2)` হলে চলত **6** বার: 0, 2, 4, 6, 8, 10।
   - `for (i=a; i<b; i+=s)` কতবার চলে: (b - a) ÷ s, ভাগ না মিললে উপরের পূর্ণসংখ্যা। এখানে 11 ÷ 2 = 5.5, তাই 6।
   - `!=` দেখলে পরীক্ষা করুন, মানটি ঠিক সেই সংখ্যায় পড়ে কি না।
   - 2 করে বাড়লে `!=`-এর বদলে `<` ব্যবহার করা নিরাপদ।

   </blockquote>
   </details>

11. **Consider int i=0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913], [NPCBL 2023 NPU PreliAna 47], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 73]*  
   a) for(;;){}  
   b) while ( ){}  
   c) while ( ++i<0) { --i;}  
   d) do {++i; while(--i<=0);

   answer: c — while ( ++i<0) { --i;}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) while ( ++i<0) { --i;}।** `++i` করলেই `i` হয় 1, যা 0-এর চেয়ে ছোট নয়, তাই loop শুরুতেই শেষ।

   **আগে বেসিকটা বুঝি**

   **Infinite loop** মানে যে loop নিজে থেকে কখনো থামে না, কারণ তার শর্ত কখনো মিথ্যা হয় না। প্রশ্ন চাইছে কোনটি এমন **নয়**, মানে কোনটি থামে।

   দুটি চিহ্ন জানা দরকার:

   - `++i` = **আগে** `i` 1 বাড়াও, তারপর নতুন মানটি ব্যবহার করো।
   - `--i` = আগে 1 কমাও, তারপর ব্যবহার করো।

   শর্তের ভেতরে `++i` থাকলে শর্ত পরীক্ষা করার সময়ই `i` বদলে যায়। ফাঁদটা এখানেই।

   **এবার প্রশ্নটা সমাধান করি**

   শুরুতে `i = 0`। (c) ধরি: `while ( ++i<0) { --i;}`

   - ধাপ ১: `++i`-এ `i` হয় 1।
   - ধাপ ২: `1 < 0` মিথ্যা।
   - ধাপ ৩: Body-তে ঢোকাই হলো না, loop শেষ। Body চলল 0 বার। তাই এটি infinite নয়।

   (d)-ও দেখি, কারণ দেখতে কাছাকাছি: `do {++i;} while(--i<=0);`

   - `++i`-এ `i` হয় 1, তারপর শর্তে `--i`-এ আবার 0।
   - `0 <= 0` সত্য, তাই আবার ঘোরে। প্রতি পাকে `i` 1 হয়ে 0-তে ফেরে, শর্ত প্রতিবার সত্য। এটি infinite।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `for(;;){}`-এ শর্ত খালি, C একে সব সময় সত্য ধরে। তাই infinite।
   - (b) `while ( ){}`-ও infinite বোঝাতে দেওয়া। আসলে C-তে `while`-এর শর্ত খালি রাখা যায় না, এটি compile error, তাই থামার মতো বৈধ loop-ও নয়।
   - (d) উপরে দেখলাম, infinite। (ছাপায় শেষের `}` বাদ পড়েছে।)

   **পরীক্ষার জন্য মনে রাখুন**

   | লেখা | ফল |
   |---|---|
   | `for(;;)` | infinite |
   | `while(1)` | infinite |
   | `do { } while(1);` | infinite |
   | `while()` | compile error |

   - (c)-তে `i++<0` লেখা থাকলেও loop থামত: পুরনো মান 0 দিয়ে `0 < 0` মিথ্যা।
   - `while`-এ শর্ত শুরুতেই মিথ্যা হলে body একবারও চলে না, `do-while`-এ একবার চলে।

   </blockquote>
   </details>

12. **The ________ loop is especially useful when you process a menu selection?** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 170 (ET: N/A)]*  
   a) while  
   b) do-while  
   c) for  
   d) switch

   answer: b — do-while  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) do-while।** Menu আগে দেখাতে হয়, পছন্দ আসে পরে, আর `do-while`-ও আগে কাজ করে, পরে শর্ত দেখে।

   **আগে বেসিকটা বুঝি**

   ATM-এর পর্দার কথা ভাবুন: "1. Balance, 2. Withdraw, 0. Exit"। এই তালিকাই **menu**, আর আপনার বেছে নেওয়া নম্বরটি **selection**। একটি কাজ শেষ হলে menu আবার আসে, যতক্ষণ না আপনি Exit বেছে নেন।

   তাহলে কাজের ক্রম হলো:

   - Menu দেখাও (অন্তত একবার দেখাতেই হবে)।
   - পছন্দ পড়ো এবং কাজ করো।
   - পছন্দ 0 না হলে আবার শুরু থেকে।

   **এবার প্রশ্নটা সমাধান করি**

   এই ক্রমের সাথে `do-while` হুবহু মেলে। এর body উপরে, শর্ত নিচে:

   ```c
   int choice;
   do {
       printf("1. Add  2. Delete  0. Exit\n");
       scanf("%d", &choice);
       /* choice অনুযায়ী কাজ */
   } while (choice != 0);
   ```

   - ধাপ ১: Program সোজা body-তে ঢোকে, menu দেখায়।
   - ধাপ ২: user ধরুন 1 দিল। কাজ হলো, শর্ত `1 != 0` সত্য, menu আবার এলো।
   - ধাপ ৩: user 0 দিল। `0 != 0` মিথ্যা, loop শেষ।

   `while` হলে শর্তটি আগে দেখত। তখনো `choice`-এ কোনো মান নেই, তাই আগে বানানো একটি মান বসিয়ে নিতে হতো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `while` দিয়েও করা যায়, কিন্তু প্রথমবার ঢুকতে বাড়তি ব্যবস্থা লাগে।
   - (c) `for` মানায় যখন আগে থেকেই জানা থাকে কতবার চলবে। user কখন Exit দেবে তা জানা নেই।
   - (d) `switch` loop-ই নয়, এটি একবার বেছে নেয়। তবে `do-while`-এর **ভেতরে** কোন নম্বরে কোন কাজ, তা ঠিক করতে `switch` ব্যবহার হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Menu-driven program = বাইরে `do-while`, ভেতরে `switch`।
   - "সঠিক input না দেওয়া পর্যন্ত আবার চাও", এমন কাজেও `do-while`।
   - কতবার চলবে জানা থাকলে `for`, না জানা থাকলে `while` বা `do-while`।
   - `do-while`-এর শেষে semicolon দিতে হয়।

   </blockquote>
   </details>

13. **Which of the following for loop statements is invalid?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 985]*  
   (a) for (int x = 0; x <= 5; x += 2)  
   (b) for (int x = 10; x >= 2; --x)  
   (c) for (int x = 10; x <= 200; x = x * 3)  
   (d) for (int x = 10; x >= 0; x / 9)

   answer: d — for (int x = 10; x >= 0; x / 9)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) for (int x = 10; x >= 0; x / 9)।** শেষ অংশে `x / 9` শুধু ভাগ করে, ফলটা `x`-এ রাখে না, তাই `x` কখনো বদলায় না।

   **আগে বেসিকটা বুঝি**

   `for`-এর তিনটি অংশ: `for (শুরু; শর্ত; update)`। **Update** অংশের কাজ হলো প্রতি পাকের শেষে variable-টি বদলে দেওয়া, যাতে একসময় শর্ত মিথ্যা হয়ে loop থামে।

   এখন দুটি লেখার পার্থক্য দেখুন:

   - `x / 9` = ভাগফল বের করো। কোথায় রাখবে বলা নেই, তাই ফলটি হারিয়ে যায়। `x` আগের মতোই থাকে।
   - `x = x / 9` = ভাগফল বের করে `x`-এ **রাখো**। এবার `x` বদলায়।

   Calculator-এ হিসাব করে কাগজে না লেখার মতো ব্যাপার।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: (d)-তে শুরু `x = 10`।
   - ধাপ ২: `10 >= 0` সত্য, body চলে।
   - ধাপ ৩: update `x / 9` = 1, কিন্তু রাখা হলো না। `x` এখনো 10।
   - ধাপ ৪: আবার `10 >= 0` সত্য। এভাবে চলতেই থাকে।

   তাই update হিসেবে এটি অর্থহীন। Java-তে এটি compile-ই হয় না ("not a statement"), কারণ সেখানে update অংশে assignment, `++`/`--` বা method call-এর মতো কিছু থাকতে হয়। C-তে compile হয়, তবে infinite loop হয়ে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `x += 2`: `x` হয় 0, 2, 4, তারপর 6-এ থামে। ঠিক আছে।
   - (b) `--x`: `x` 10 থেকে কমে 2 পর্যন্ত যায়, 1-এ থামে। ঠিক আছে।
   - (c) `x = x * 3`: `x` হয় 10, 30, 90, তারপর 270 হয়ে 200 ছাড়ায়, থামে। ঠিক আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Update | `x` বদলায়? |
   |---|---|
   | `x++`, `--x` | হ্যাঁ |
   | `x += 2`, `x = x * 3`, `x /= 9` | হ্যাঁ |
   | `x + 1`, `x * 3`, `x / 9` | না |

   - `x /= 9` লিখলে লেখাটি বৈধ হতো, কিন্তু শর্ত `x >= 0` বলে তবু থামত না: 10, 1, 0, 0, ... আর 0 >= 0 সব সময় সত্য।
   - `for`-এর ভেতরে `int x` declare করা C-তে C99 থেকে চলে, Java ও C++-এ শুরু থেকেই।

   </blockquote>
   </details>

14. **C programming language এ নিচের কোনটিকে “if” দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer 2019 NPU PreliAna 42]*  
   (a) switch  
   (b) structure  
   (c) return  
   (d) for

   answer: a — switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) switch।** `switch` যা করে, অর্থাৎ মান দেখে একটি পথ বেছে নেওয়া, `if` দিয়েও ঠিক সেটাই করা যায়।

   **আগে বেসিকটা বুঝি**

   `if` একটি শর্ত দেখে সিদ্ধান্ত নেয়: সত্য হলে এই কাজ, নইলে অন্য কাজ। তাই একে `if` দিয়ে বদলানো যাবে শুধু সেই জিনিসকেই, যার কাজও **সিদ্ধান্ত নেওয়া**।

   `switch`-ও সিদ্ধান্ত নেয়। এটি একটি মান নিয়ে নিচের `case`-গুলোর সাথে মেলায়, যেটি মেলে সেখান থেকে কাজ শুরু করে। কোনোটি না মিললে `default` চলে।

   **এবার প্রশ্নটা সমাধান করি**

   একই কাজ দুইভাবে:

   ```c
   switch (n) {
       case 1:  printf("One"); break;
       case 2:  printf("Two"); break;
       default: printf("Other");
   }

   if (n == 1)      printf("One");
   else if (n == 2) printf("Two");
   else             printf("Other");
   ```

   - ধাপ ১: `case 1:` মানে "n কি 1-এর সমান?", তাই এটি `if (n == 1)`।
   - ধাপ ২: `case 2:` হয়ে যায় `else if (n == 2)`।
   - ধাপ ৩: `default:` হয়ে যায় শেষের `else`।

   n-এর যেকোনো মানে দুটি code একই ফল দেয়। তাই `switch`-কে `if` দিয়ে replace করা যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) structure (`struct`) কয়েকটি আলাদা data-কে এক নামে রাখে, যেমন ছাত্রের নাম ও রোল। কোনো সিদ্ধান্ত নেয় না।
   - (c) `return` function শেষ করে মান ফেরত পাঠায়।
   - (d) `for` একই কাজ বারবার করায়। `if` একবারই পরীক্ষা করে, নিজে ঘুরতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | দল | Statement |
   |---|---|
   | Selection (বেছে নেওয়া) | `if`, `if-else`, `switch` |
   | Iteration (বারবার করা) | `for`, `while`, `do-while` |
   | Jump (লাফ দেওয়া) | `break`, `continue`, `goto`, `return` |

   - উল্টোটা সব সময় হয় না: `x > 10`-এর মতো range বা float-এর শর্ত `if`-এ চলে, `switch`-এ চলে না।
   - `switch`-এ চলে শুধু integer জাতীয় মান: `int`, `char`, `enum`।

   </blockquote>
   </details>

15. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লেখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 45], [BPSC Assistant Network Engineer 2019 NPU PreliAna 73]*  
   A) break  
   B) switch  
   C) continue  
   D) if

   answer: A — break  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) break।** `break` চলামাত্র loop শেষ হয়ে যায়, বাকি পাকগুলো আর হয় না।

   **আগে বেসিকটা বুঝি**

   Loop একই কাজ বারবার করে, আর সাধারণত থামে তার শর্ত মিথ্যা হলে। কিন্তু অনেক সময় মাঝপথেই কাজ হয়ে যায়। যেমন 100টি নামের তালিকায় আপনি "Rahim" খুঁজছেন। 7 নম্বরে পেয়ে গেলে বাকি 93টি দেখার দরকার নেই। তখনই লাগে `break`।

   প্রশ্নের "তৎক্ষণাৎ" শব্দটি খেয়াল করুন। মানে শর্ত মিথ্যা হওয়ার অপেক্ষা না করে তখনই বের হওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   for (int i = 0; i < 10; i++) {
       if (i == 3) break;
       printf("%d ", i);
   }
   printf("End");
   ```

   - ধাপ ১: `i` = 0, 1, 2-তে `i == 3` মিথ্যা, তাই ছাপা হয় `0 1 2`।
   - ধাপ ২: `i` = 3 হলে `break` চলে। শর্ত `3 < 10` তখনো সত্য, তবু loop শেষ।
   - ধাপ ৩: Program loop-এর পরের লাইনে যায়, ছাপা হয় `End`।

   Output: `0 1 2 End`।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) `switch` কয়েকটি পথ থেকে একটি বেছে নেয়, loop থামায় না।
   - (C) `continue` শুধু চলতি পাকটি বাদ দেয়, loop চলতেই থাকে। উপরের code-এ `continue` দিলে 3 বাদে 0 থেকে 9 সব ছাপা হতো।
   - (D) `if` ঠিক করে **কখন** বের হতে হবে, কিন্তু বের করার কাজটি করে `break`।

   **পরীক্ষার জন্য মনে রাখুন**

   - `break` চলে দুই জায়গায়: loop আর `switch`। `switch`-এ এটি পরের `case`-এ গড়িয়ে যাওয়া (fall-through) আটকায়।
   - Loop-এর ভেতরে loop থাকলে `break` শুধু ভেতরেরটি থামায়। সবগুলো থেকে একবারে বের হতে `goto` বা `return` লাগে।
   - `break` = loop শেষ, `return` = function শেষ, `exit()` = program শেষ।

   </blockquote>
   </details>

16. **Which of the following format is a correct format for declaration of function?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1021], [Combined Bank Assistant Programmer 2019 NPU PreliAna 298], [Combined Bank Assistant Programmer 2018 NPU PreliAna 316]*  
   A) return-type function-name (argument type);  
   B) return-type function-name (argument type) {}  
   C) return-type (argument type) function-name;  
   D) return-type {} function-name

   answer: A — return-type function-name (argument type);  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) return-type function-name (argument type);।** Declaration শুধু function-এর পরিচয় জানায়, ভেতরের code দেয় না, আর শেষে semicolon থাকে।

   **আগে বেসিকটা বুঝি**

   **Function** হলো নাম দেওয়া একটি কাজ, যাকে নাম ধরে ডাকলে কাজটি করে দেয়। একটি function নিয়ে লেখা হয় দুইভাবে:

   - **Declaration** (বা **prototype**): শুধু পরিচয়। Compiler-কে আগেই জানানো যে "এই নামে একটি function আছে।"
   - **Definition**: আসল কাজ, `{ }`-এর ভেতরে code সহ।

   ```c
   int add(int, int);         /* declaration */

   int add(int a, int b) {    /* definition */
       return a + b;
   }
   ```

   বইয়ের সূচিপত্রে অধ্যায়ের নাম থাকার মতো হলো declaration, আর পুরো অধ্যায়টি হলো definition।

   **এবার প্রশ্নটা সমাধান করি**

   `int add(int, int);` লাইনটি টুকরো করি:

   | টুকরো | নাম | মানে |
   |---|---|---|
   | `int` | return-type | কাজ শেষে কী ধরনের মান ফেরত দেবে |
   | `add` | function-name | কী নামে ডাকব |
   | `(int, int)` | argument type | কী ধরনের মান দিতে হবে |
   | `;` | semicolon | কথা এখানেই শেষ, body নেই |

   ক্রমটি হলো return-type, function-name, (argument type), তারপর `;`। এটি হুবহু অপশন (A)।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) শেষে `{}` আছে। `{}` মানে body, তাই এটি declaration নয়, definition।
   - (C) ক্রম উল্টো। নাম আগে আসে, bracket-এর argument পরে।
   - (D) return-type-এর পরে `{}` বসানো C-র কোনো নিয়মেই পড়ে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Declaration = body নেই, `;` আছে। Definition = body আছে, শেষে `;` লাগে না।
   - Declaration-এ argument-এর নাম না দিলেও চলে, শুধু type যথেষ্ট। Definition-এ নাম লাগে।
   - একটি function অনেকবার declare করা যায়, কিন্তু define করা যায় একবার।
   - `void` return-type মানে function কোনো মান ফেরত দেয় না।
   - Function ডাকাকে বলে **call**: `add(2, 3);`

   </blockquote>
   </details>

17. **Which Control statement can be executed at least once?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 235 (ET: N/A)]*  
   A) While  
   B) For  
   C) do-while  
   D) None of the above

   answer: C — do-while  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) do-while।** তিনটি loop-এর মধ্যে শুধু এটিই শর্ত দেখার আগে একবার কাজ করে ফেলে।

   **আগে বেসিকটা বুঝি**

   **Control statement** মানে যে statement ঠিক করে program কোন পথে চলবে বা কোন কাজ বারবার হবে। Loop-ও এর মধ্যে পড়ে।

   প্রতিটি loop-এ একটি শর্ত আর একটি body (বারবার করার কাজ) থাকে। প্রশ্নের "executed at least once" মানে, শর্ত শুরু থেকেই মিথ্যা হলেও body কি একবার চলবে?

   দোকানের কথা ভাবুন। কেউ আগে টাকা দেখে তারপর খাবার দেয় (`while`, `for`)। কেউ আগে খাওয়ায়, পরে টাকা চায় (`do-while`)। দ্বিতীয় দোকানে টাকা না থাকলেও একবার খাওয়া হয়ে যায়।

   **এবার প্রশ্নটা সমাধান করি**

   `x = 10` আর শর্ত `x < 5` নিয়ে তিনটি loop চালাই। শর্তটি শুরু থেকেই মিথ্যা:

   ```c
   int x = 10;
   while (x < 5)     { printf("A"); }
   for ( ; x < 5; )  { printf("B"); }
   do { printf("C"); } while (x < 5);
   ```

   - ধাপ ১: `while` আগে শর্ত দেখল, মিথ্যা। `A` ছাপা হলো না।
   - ধাপ ২: `for`-ও আগে শর্ত দেখল, মিথ্যা। `B` ছাপা হলো না।
   - ধাপ ৩: `do-while` আগে `C` ছাপল, পরে শর্ত দেখল, মিথ্যা, থামল।

   পুরো output শুধু `C`। তাই উত্তর do-while।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) While শর্ত মিথ্যা পেলে 0 বার চলে।
   - (B) For-ও শর্ত মিথ্যা পেলে 0 বার চলে।
   - (D) None of the above নয়, কারণ do-while মিলে গেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Entry-controlled (ঢোকার মুখে শর্ত): `for`, `while`, কমপক্ষে 0 বার।
   - Exit-controlled (বেরোনোর মুখে শর্ত): `do-while`, কমপক্ষে 1 বার।
   - লেখার নিয়ম: `do { ... } while (cond);` শেষের `;` ভুলবেন না।
   - শর্ত শুরুতে সত্য হলে `while` আর `do-while` একই ফল দেয়।

   </blockquote>
   </details>

18. **Which of the following cannot be checked in a switch-case statement?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 238 (ET: N/A)]*  
   A) Character  
   B) Integer  
   C) Float  
   D) None of above

   answer: C — Float  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Float।** `switch` শুধু পূর্ণসংখ্যা জাতীয় মান মেলাতে পারে, float তেমন মান নয়।

   **আগে বেসিকটা বুঝি**

   `switch` একটি মান নেয়, তারপর নিচের `case`-গুলোর সাথে মেলায়। যেটির **হুবহু সমান**, সেখান থেকে কাজ শুরু হয়:

   ```c
   switch (grade) {
       case 'A': printf("Excellent"); break;
       case 'B': printf("Good");      break;
       default:  printf("Try again");
   }
   ```

   "হুবহু সমান" কথাটাই আসল। পূর্ণসংখ্যা হুবহু মেলানো সহজ: 5 মানে 5-ই। কিন্তু float হলো দশমিক সংখ্যা, আর computer সব দশমিক সংখ্যা নিখুঁতভাবে রাখতে পারে না। 0.1 ভেতরে রাখা হয় 0.1-এর খুব কাছের একটি মান হিসেবে। তাই float দিয়ে হুবহু মেলানো ভরসার নয়। C-র নিয়মও বলে, `switch`-এর মান আর `case`-এর মান integer type হতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Character কি integer জাতীয়? হ্যাঁ। `'A'` ভেতরে সংখ্যা 65 হিসেবে থাকে (ASCII code)। তাই চলে।
   - ধাপ ২: Integer তো নিজেই পূর্ণসংখ্যা। চলে।
   - ধাপ ৩: Float পূর্ণসংখ্যা নয়। `float f; switch (f)` লিখলে compiler error দেয়। এটাই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Character চলে, যেমন `case 'A':`।
   - (B) Integer চলে, এটিই সবচেয়ে সাধারণ ব্যবহার।
   - (D) None of above নয়, কারণ float সত্যিই চলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | `switch`-এ চলে | চলে না |
   |---|---|
   | `int`, `char`, `short`, `long`, `enum` | `float`, `double` |
   | `case 2+3:` (constant expression) | `case x:` (variable) |
   | | string, যেমন `"abc"` |

   - একই মানের দুটি `case` থাকলে compile error।
   - `break` না দিলে পরের `case`-ও চলতে থাকে, একে বলে **fall-through**।
   - `default` ঐচ্ছিক।
   - Float বা range পরীক্ষা করতে `if-else` ব্যবহার করুন।

   </blockquote>
   </details>

19. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Combined Bank Maintenance Engineer 2018 CMPCT 227 (ET: N/A)]*  
    A) /*+-  
    B) *-/+  
    C) +-/*  
    D) /*+-  

   answer: A — /*+-  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) /\*+-।** C-তে ভাগ আর গুণ আগে হয়, যোগ আর বিয়োগ পরে হয়।

   **আগে বেসিকটা বুঝি**

   `10 + 20 * 30` হিসাব করতে গেলে দুটি রাস্তা দেখা যায়: আগে যোগ (30 × 30 = 900), নাকি আগে গুণ (10 + 600 = 610)? দুজন দুই ফল পেলে চলবে না। তাই C ঠিক করে দিয়েছে কোন চিহ্নের কাজ আগে। এই অগ্রাধিকারের নাম **precedence**, প্রশ্নে একেই "hierarchy" বলা হয়েছে।

   চিহ্ন চারটি দুই স্তরে ভাগ করা:

   - উপরের স্তর (আগে হয়): `*` আর `/`, সাথে `%`।
   - নিচের স্তর (পরে হয়): `+` আর `-`।

   একই স্তরের দুটি চিহ্ন পাশাপাশি এলে **বাম থেকে ডানে** হিসাব হয়। এর নাম **associativity**।

   (প্রশ্নে "algorithm operation" ছাপা হয়েছে, বোঝানো হয়েছে arithmetic operation।)

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সঠিক ক্রমে প্রথম দুটি হতে হবে `/` আর `*`, শেষ দুটি `+` আর `-`।
   - ধাপ ২: (A)-তে `/ * + -` ঠিক তাই। `/` আর `*` একই স্তরের, তাই নিজেদের মধ্যে কে আগে লেখা তাতে কিছু আসে যায় না।

   হাতে মিলিয়ে দেখি:

   ```c
   10 + 20 * 30    /* 20*30 আগে: 10 + 600 = 610 */
   20 / 5 * 2      /* একই স্তর, বাম থেকে: 4 * 2 = 8 */
   20 - 6 / 2      /* 6/2 আগে: 20 - 3 = 17 */
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (B) `-` বসেছে `/`-এর আগে। বিয়োগ কখনো ভাগের আগে হয় না।
   - (C) যোগ-বিয়োগ আগে, গুণ-ভাগ পরে, পুরো উল্টো।
   - (D) ছাপায় (A)-র মতোই, এটি ছাপার ভুল। সাধারণত এই প্রশ্নে অপশন দুটি আলাদা থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   আগে থেকে পরে:

   | স্তর | Operator | দিক |
   |---|---|---|
   | Unary | `++ -- !` | ডান থেকে বাম |
   | গুণ জাতীয় | `* / %` | বাম থেকে ডান |
   | যোগ জাতীয় | `+ -` | বাম থেকে ডান |
   | তুলনা | `< <= > >=`, তারপর `== !=` | বাম থেকে ডান |
   | Logical | `&&`, তারপর OR | বাম থেকে ডান |
   | Conditional ও assignment | `?:`, তারপর `=` | ডান থেকে বাম |

   - সন্দেহ হলে bracket দিন, `( )`-এর ভেতরেরটি আগে হয়।

   </blockquote>
   </details>

20. **What are the final values of a and c in the following C statement? (initialize value a=2, c=1) c=c? c=2:a=0;** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 233 (ET: N/A)]*  
   A) a=0, c=0  
   B) a=2, c=2  
   C) a=2, c=2  
   D) a=1, c=2

   answer: B — a=2, c=2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) a=2, c=2।** `c`-এর মান 1, মানে শর্ত সত্য, তাই শুধু `c=2` চলে, `a=0` অংশে যাওয়াই হয় না।

   **আগে বেসিকটা বুঝি**

   `শর্ত ? প্রথম অংশ : দ্বিতীয় অংশ`, এটি **conditional operator**, এক লাইনের `if-else`। শর্ত সত্য হলে শুধু প্রথম অংশ চলে, মিথ্যা হলে শুধু দ্বিতীয় অংশ। দুটি কখনো একসাথে চলে না।

   প্রশ্নের শর্তটি শুধু `c`, কোনো তুলনা নেই। C-তে নিয়ম হলো: মান 0 হলে মিথ্যা, 0 ছাড়া যেকোনো কিছু সত্য।

   Statement-টি তাহলে এভাবে পড়তে হবে:

   - `c = ( ... )` = পুরো ফলটা শেষে `c`-তে যাবে।
   - `c ?` = `c` কি 0 ছাড়া কিছু?
   - `c=2` = সত্য হলে এটি।
   - `a=0` = মিথ্যা হলে এটি।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | কী ঘটল | `a` | `c` |
   |---|---|---|---|
   | ধাপ ১ | শুরুর মান | 2 | 1 |
   | ধাপ ২ | শর্ত `c` = 1, তাই সত্য | 2 | 1 |
   | ধাপ ৩ | প্রথম অংশ `c=2` চলল | 2 | 2 |
   | ধাপ ৪ | সেই 2 আবার `c`-তে বসল | 2 | 2 |

   `a=0` কখনো চলেনি, তাই `a` আগের 2-ই রইল। শেষে a=2, c=2।

   (একটি সূক্ষ্ম কথা: bracket ছাড়া `c=c? c=2:a=0;` লিখলে C compiler আসলে error দেয়, C++ মেনে নেয়। C-তে ঠিক লেখা হলো `c = c ? (c=2) : (a=0);`। প্রশ্নে এই অর্থই ধরা হয়েছে।)

   **বাকি অপশনগুলো কেন ভুল**

   - (A) a=0, c=0 হতো `c` শুরুতে 0 থাকলে, তখন দ্বিতীয় অংশ চলত।
   - (C) ছাপায় (B)-র মতোই, ছাপার ভুল।
   - (D) `a`-কে 1 বানায় এমন কিছু code-এ নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - `?:`-এর দুই অংশের মাত্র একটি চলে। না চলা অংশের assignment-ও হয় না।
   - C-তে 0 মিথ্যা, বাকি সব সত্য, -1-ও সত্য।
   - Assignment-এরও একটি মান আছে: `(c = 2)`-এর মান 2।
   - `?:`-এর ভেতরে assignment লিখলে bracket দিন।

   </blockquote>
   </details>

21. **What is an example of iteration in C?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 231 (ET: N/A)], [Combined Bank Assistant Programmer 2018 NPU PreliAna 74], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1020]*  
   A) for  
   B) while  
   C) do-while  
   D) all of the above

   answer: D — all of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) all of the above।** Iteration মানে বারবার করা, আর তিনটিই সেই কাজ করে।

   **আগে বেসিকটা বুঝি**

   **Iteration** মানে একই কাজ একাধিকবার করা। Program-এ এর জন্য যে ব্যবস্থা, তাকে বলে **loop**। C-তে loop তিন রকম: `for`, `while`, `do-while`।

   তিনটির কাজ একই, শুধু সুবিধা আলাদা:

   - `for`: শুরু, শর্ত আর বাড়ানো এক লাইনে থাকে। কতবার চলবে জানা থাকলে ভালো।
   - `while`: শুধু শর্ত থাকে, আগে শর্ত দেখে। কতবার চলবে জানা না থাকলে ভালো।
   - `do-while`: আগে একবার কাজ করে, পরে শর্ত দেখে।

   **এবার প্রশ্নটা সমাধান করি**

   `0 1 2` ছাপাতে তিনটিই ব্যবহার করে দেখি:

   ```c
   for (i = 0; i < 3; i++)
       printf("%d ", i);

   i = 0;
   while (i < 3) { printf("%d ", i); i++; }

   i = 0;
   do { printf("%d ", i); i++; } while (i < 3);
   ```

   - ধাপ ১: তিনটিতেই `printf` চলে 3 বার, output একই।
   - ধাপ ২: অর্থাৎ তিনটিই iteration-এর উদাহরণ।
   - ধাপ ৩: (A), (B), (C) তিনটিই সত্য, তাই সবচেয়ে সম্পূর্ণ উত্তর (D)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) for ঠিক উদাহরণ, কিন্তু একা নয়।
   - (B) while-ও ঠিক, কিন্তু একা নয়।
   - (C) do-while-ও ঠিক, কিন্তু একা নয়। শুধু একটি বাছলে বাকি দুটিকে অস্বীকার করা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | দল | কাজ | সদস্য |
   |---|---|---|
   | Iteration | বারবার করা | `for`, `while`, `do-while` |
   | Selection | বেছে নেওয়া | `if`, `if-else`, `switch` |
   | Jump | লাফ দেওয়া | `break`, `continue`, `goto`, `return` |

   - **Recursion** (function নিজেকে নিজে ডাকা) দিয়েও কাজ বারবার হয়, তবে এটি iteration statement নয়।
   - `switch` কোনো loop নয়, এ নিয়ে প্রায়ই ফাঁদ থাকে।

   </blockquote>
   </details>

22. **Which control statement can be executed at least once?** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 75], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024], [ICB Assistant Programmer 2017 NPU PreliAna 1035]*  
   A) While  
   B) for  
   C) do-while  
   D) All of the above

   answer: C — do-while  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) do-while।** এর শর্ত থাকে একদম শেষে, তাই শর্ত পর্যন্ত পৌঁছানোর আগেই কাজ একবার হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   Loop-এর দুটি অংশ: **body** (যে কাজ বারবার হবে) আর **condition** (চলতে থাকার শর্ত)। Condition কোথায় বসেছে, সেটাই এই প্রশ্নের সব:

   - উপরে থাকলে সে দারোয়ানের মতো: শর্ত না মিললে ঢুকতেই দেয় না। একে বলে **entry-controlled**। `for` আর `while` এমন।
   - নিচে থাকলে ঢোকার সময় কেউ আটকায় না, বেরোনোর সময় জিজ্ঞেস করে "আবার যাবে?" একে বলে **exit-controlled**। `do-while` এমন।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   int n = 0;
   do {
       printf("runs once\n");
   } while (n > 5);
   ```

   - ধাপ ১: `n` = 0। `do`-তে কোনো শর্ত নেই, তাই সোজা ভেতরে।
   - ধাপ ২: `runs once` ছাপা হলো।
   - ধাপ ৩: এবার শর্ত `0 > 5`, মিথ্যা। Loop শেষ।

   শর্ত একবারও সত্য হয়নি, তবু body একবার চলেছে। একই শর্তে `while (n > 5) { ... }` কিছুই ছাপত না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) While উপরে শর্ত দেখে, 0 বার চলতে পারে।
   - (B) for-ও উপরে শর্ত দেখে, 0 বার চলতে পারে।
   - (D) All of the above নয়। "at least once"-এর নিশ্চয়তা while আর for দিতে পারে না। (তারা একাধিকবার চলতে *পারে*, কিন্তু চলবেই এমন নয়।)

   **পরীক্ষার জন্য মনে রাখুন**

   - "at least once", "guaranteed", "exit-controlled", "post-test" এই শব্দগুলো দেখলে উত্তর do-while।
   - "entry-controlled", "pre-test" দেখলে for / while।
   - `do { ... } while (cond);` শেষে semicolon আছে।
   - ব্যবহার: menu দেখানো, সঠিক input না আসা পর্যন্ত আবার চাওয়া।

   </blockquote>
   </details>

23. **Which of the following doesn’t require an ‘&’ for the input in scanf ( ) ?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1022], [Combined Bank Assistant Programmer 2018 NPU PreliAna 74]*  
   A) char name [10];  
   B) int name [10];  
   C) float name[10];  
   D) double name [10];

   answer: A — char name [10];  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) char name [10];।** `char` array-তে একটি শব্দ পড়তে শুধু `name` লিখলেই হয়, কারণ array-এর নাম নিজেই ঠিকানা।

   **আগে বেসিকটা বুঝি**

   `scanf` keyboard থেকে মান নিয়ে memory-তে রাখে। রাখতে হলে তাকে জানতে হয় **কোথায়** রাখবে, অর্থাৎ ঠিকানা (address)।

   - `&` চিহ্নের মানে "এর ঠিকানা"। `int age;` হলে `age` মানে ভেতরের মান, আর `&age` মানে তার ঠিকানা। তাই লিখতে হয় `scanf("%d", &age);`
   - **Array** হলো পাশাপাশি অনেকগুলো ঘর। Array-এর শুধু নাম লিখলে C সেটিকে **প্রথম ঘরের ঠিকানা** ধরে নেয়। `name` আর `&name[0]` একই ঠিকানা। একে বলে **array decay**।

   তাই যার নাম নিজেই ঠিকানা, তার আগে আবার `&` লাগে না।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   char name[10];
   scanf("%s", name);        /* & নেই */
   ```

   - ধাপ ১: `char name[10]` = 10টি অক্ষরের ঘর। এতে একটি শব্দ বা **string** রাখা যায়।
   - ধাপ ২: `%s` মানে "একটি পুরো শব্দ পড়ো"। `Rahim` লিখলে অক্ষরগুলো একবারেই পরপর ঘরে বসে যায়।
   - ধাপ ৩: শুরুর ঠিকানা হিসেবে `name` যথেষ্ট, তাই `&` লাগে না।

   বাকি তিনটিও array, তবে তাদের জন্য `%s`-এর মতো "পুরো array একবারে পড়ো" কোনো format নেই। একটি একটি ঘর পড়তে হয়, আর একটি ঘরের জন্য `&` লাগে: `scanf("%d", &name[i]);`

   **বাকি অপশনগুলো কেন ভুল**

   - (B) `int` array: ঘরে ঘরে পড়তে `&name[i]` লাগে।
   - (C) `float` array: একই কথা, `%f` দিয়ে `&name[i]`।
   - (D) `double` array: একই কথা, `%lf` দিয়ে `&name[i]`।

   **পরীক্ষার জন্য মনে রাখুন**

   - `%s` দিয়ে string পড়তে `&` লাগে না। `%d`, `%f`, `%lf`, `%c` দিয়ে সাধারণ variable পড়তে লাগে।
   - `%s` ফাঁকা জায়গা (space) পেলেই থামে। পুরো লাইন পড়তে `fgets(name, 10, stdin)`।
   - 10 ঘরে সর্বোচ্চ 9 অক্ষর, শেষ ঘরে বসে `\0`। তাই নিরাপদ রূপ `scanf("%9s", name)`।
   - Pointer-এও `&` লাগে না: `int *p = &x; scanf("%d", p);`

   </blockquote>
   </details>

24. **Which is the value of “d” after this line of code has been executed?**
    `double d = Math.round(2.5+math.random());` *[Combined Bank Maintenance Engineer 2018 CMPCT 227 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1025], [ICB Assistant Programmer 2017 NPU PreliAna 1032]*  
    A) 2  
    B) 2.5  
    C) 3  
    D) 4

   answer: C — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 3।** যোগফল সব সময় 2.5 থেকে 3.5-এর একটু নিচে থাকে, আর এই পুরো এলাকার সব সংখ্যা round করলে 3 হয়।

   **আগে বেসিকটা বুঝি**

   এটি Java-র code। (Java-তে লেখা হয় `Math.random()`, M বড় হাতের। প্রশ্নে `math` ছাপার ভুল।) দুটি method বুঝতে হবে:

   - `Math.random()` = প্রতিবার একটি এলোমেলো দশমিক সংখ্যা দেয়। সবচেয়ে ছোট হতে পারে 0.0, আর সব সময় 1.0-এর **কম**। যেমন 0.27 বা 0.9999, কিন্তু কখনো 1.0 নয়।
   - `Math.round()` = সবচেয়ে কাছের পূর্ণসংখ্যা দেয়। ঠিক মাঝখানে, যেমন 2.5 হলে, উপরেরটি নেয়: 3।

   **এবার প্রশ্নটা সমাধান করি**

   এলোমেলো সংখ্যা জানা নেই, তাই দুই প্রান্ত পরীক্ষা করি:

   - ধাপ ১: সবচেয়ে ছোট যোগফল = 2.5 + 0.0 = 2.5। Round করলে 3।
   - ধাপ ২: সবচেয়ে বড় যোগফল 2.5 + 0.9999... = 3.4999..., অর্থাৎ 3.5-এর একটু কম। Round করলে 3।
   - ধাপ ৩: মাঝের সব সংখ্যাও 3-এর সবচেয়ে কাছে, তাই ফল সব সময় **3**।

   ![সংখ্যারেখায় 2.5 (আছে) থেকে 3.5 (নেই) পর্যন্ত এলাকার সব মান round হয়ে 3](images/c-programming-math-round-range-0071.svg)
   *সবুজ এলাকার যেকোনো সংখ্যার সবচেয়ে কাছের পূর্ণসংখ্যা 3।*

   `d` একটি `double`, তাই ভেতরে থাকে 3.0। মান 3-ই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 2 পেতে যোগফল 2.5-এর কম হতে হতো, তা অসম্ভব।
   - (B) 2.5 একটি দশমিক সংখ্যা। `Math.round` পূর্ণসংখ্যা ছাড়া কিছু দেয় না।
   - (D) 4 পেতে যোগফল 3.5 বা বেশি লাগত। `Math.random()` কখনো 1.0 হয় না, তাই 3.5-এ পৌঁছায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Method | কাজ | 2.5 | -2.5 | 3.7 |
   |---|---|---|---|---|
   | `Math.round` | কাছেরটি | 3 | -2 | 4 |
   | `Math.floor` | নিচেরটি | 2.0 | -3.0 | 3.0 |
   | `Math.ceil` | উপরেরটি | 3.0 | -2.0 | 4.0 |

   - `Math.random()`-এর সীমা: 0.0 সহ, 1.0 বাদে।
   - 1 থেকে 6 পর্যন্ত এলোমেলো পূর্ণসংখ্যা: `(int)(Math.random() * 6) + 1`।
   - `Math.round(double)` দেয় `long`, `Math.round(float)` দেয় `int`।

   </blockquote>
   </details>

25. **Which of the following cannot be checked in a switch-case statement?** *[ICB Assistant Programmer 2017 NPU PreliAna 75], [ICB Assistant Programmer 2017 NPU PreliAna 1037]*  
   (a) Character  
   (b) Integer  
   (c) Float  
   (d) None of the above

   answer: c — Float  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Float।** `switch-case`-এ শুধু integer জাতীয় মান দেওয়া যায়, দশমিক সংখ্যা দেওয়া যায় না।

   **আগে বেসিকটা বুঝি**

   `switch`-কে lift-এর button-এর মতো ভাবুন। 1, 2, 3 চাপলে ঠিক সেই তলায় যায়। 2.37 তলার কোনো button নেই। `switch`-ও তেমনি আলাদা আলাদা, গোনা যায় এমন মান নিয়ে কাজ করে:

   - `switch (x)`: `x` হলো যে মানটি পরীক্ষা হবে।
   - `case 2:`: "`x` কি ঠিক 2?"

   C-র নিয়ম: `x` হতে হবে **integer type**, আর `case`-এর পাশের মানটি হতে হবে integer constant, মানে আগে থেকে লেখা নির্দিষ্ট পূর্ণসংখ্যা।

   **এবার প্রশ্নটা সমাধান করি**

   কোনটি integer type-এর মধ্যে পড়ে দেখি:

   | লেখা | চলে? | কারণ |
   |---|---|---|
   | `case 'A':` | হ্যাঁ | `'A'` ভেতরে সংখ্যা 65 |
   | `case 5:` | হ্যাঁ | সরাসরি পূর্ণসংখ্যা |
   | `case 2.3:` | না | float, compile error |

   তাই যেটি পরীক্ষা করা যায় **না**, সেটি Float।

   Float বাদ দেওয়ার যুক্তিও আছে। 2.3-এর মতো সংখ্যা computer হুবহু রাখতে পারে না, খুব কাছের একটি মান রাখে। তাই "ঠিক সমান কি না" প্রশ্নের উত্তর নির্ভরযোগ্য হতো না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Character চলে, কারণ `char` আসলে ছোট একটি integer।
   - (b) Integer চলে, `switch` এর জন্যই বানানো।
   - (d) None of the above নয়, Float-ই সেই নিষিদ্ধ type।

   **পরীক্ষার জন্য মনে রাখুন**

   - চলে: `int`, `char`, `short`, `long`, `enum`। চলে না: `float`, `double`, string।
   - Java 7 থেকে `switch`-এ String চলে, C-তে চলে না।
   - `case x:` (variable) আর `case x > 5:` ধরনের শর্ত লেখা যায় না, `case 3+4:` লেখা যায়।
   - Float বা range লাগলে `if-else if` ব্যবহার করুন, যেমন `if (f > 2.0 && f < 3.0)`।
   - প্রতিটি `case`-এর শেষে `break` না দিলে পরের `case`-ও চলে।

   </blockquote>
   </details>

26. **Consider the following code**
    ```c
    #include<stdio.h>
    int main (int argc, char *argv[]){
    return 0;}
    ```
    **What is the maximum length of character array argv in the above code?** *[Combined Bank Maintenance Engineer 2018 CMPCT 227 (ET: N/A)]*  
    A) 0  
    B) 1  
    C) Undefined  
    D) -1  

   answer: C — Undefined  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Undefined।** `argv` কত বড় হবে তা ঠিক হয় program চালানোর সময় user কয়টি শব্দ লেখে তা দিয়ে, code-এ কোনো সীমা লেখা নেই।

   **আগে বেসিকটা বুঝি**

   Program চালানোর সময় নামের পরে বাড়তি শব্দ লেখা যায়, যেমন `./prog hello 42`। এগুলোকে বলে **command-line argument**। এই শব্দগুলো `main`-এর কাছে পৌঁছায় দুটি variable দিয়ে:

   - `int argc` (argument count) = মোট কয়টি শব্দ, program-এর নামসহ।
   - `char *argv[]` (argument vector) = শব্দগুলোর তালিকা। প্রতিটি ঘরে একটি শব্দের ঠিকানা (pointer) থাকে।

   ![./prog hello 42 চালালে argc 3; argv[0] ./prog, argv[1] hello, argv[2] 42, argv[3] NULL](images/c-programming-argv-array-0073.svg)
   *তিনটি শব্দ, তাই `argc` = 3। শেষে সব সময় একটি NULL থাকে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `char *argv[]`-এ `[ ]` খালি। Code-এ কোনো মাপ দেওয়া নেই।
   - ধাপ ২: `./prog` চালালে `argc` = 1, `./prog a b c` চালালে `argc` = 4। একই code, প্রতিবার আলাদা মাপ।
   - ধাপ ৩: C ভাষা কোনো সর্বোচ্চ সংখ্যা বেঁধে দেয়নি। তাই code দেখে maximum বলা যায় না, উত্তর **Undefined**।

   বাস্তবে একটি সীমা আসে operating system থেকে, আর তা একেক system-এ একেক রকম। যেমন Windows-এ পুরো command line সর্বোচ্চ 32767 অক্ষর।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 0 নয়। সাধারণভাবে চালালে অন্তত program-এর নাম `argv[0]`-তে থাকে।
   - (B) 1 শুধু তখন, যখন নামের পরে কিছু লেখা হয় না। এটি maximum নয়।
   - (D) -1 কোনো array-এর মাপ হতেই পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `argv[0]` = program-এর নাম, প্রথম আসল argument `argv[1]`।
   - `argv[argc]` সব সময় `NULL`।
   - সব argument আসে **string** হয়ে। `"42"`-কে সংখ্যা বানাতে `atoi(argv[2])`।
   - `char *argv[]` আর `char **argv` parameter হিসেবে একই।

   </blockquote>
   </details>

27. **Which are the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 245 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 316]*  
   A) Keywords  
   B) Constant  
   C) volatile  
   D) Above all

   answer: D — Above all  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Above all।** প্রশ্নটির ভাষা দুর্বল, তবে keyword, constant আর `volatile` তিনটিই C program লেখার অংশ, তাই answer key-তে "সবগুলো" ধরা হয়েছে।

   **আগে বেসিকটা বুঝি**

   **Structured programming** মানে program-কে এলোমেলো লাফ (`goto`) ছাড়া, ছোট ছোট block ও function-এ গুছিয়ে লেখা। এতে তিন ধরনের গঠন লাগে:

   - **Sequence**: লাইনগুলো পরপর চলে।
   - **Selection**: শর্ত দেখে পথ বাছা (`if`, `switch`)।
   - **Iteration**: বারবার করা (`for`, `while`)।

   C একটি structured language। C-র একটি program ভাঙতে ভাঙতে সবচেয়ে ছোট যে অর্থপূর্ণ টুকরো পাওয়া যায়, তাকে বলে **token**। যেমন `int x = 10;`-এ টুকরো পাঁচটি: `int`, `x`, `=`, `10`, `;`।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশন C-র অংশ কি না দেখি:

   - ধাপ ১: **Keywords** = C-র সংরক্ষিত শব্দ, যেমন `int`, `if`, `while`। Token-এর একটি ধরন।
   - ধাপ ২: **Constant** = যে মান বদলায় না, যেমন `10`, `3.14`, `'A'`। এটিও token-এর একটি ধরন।
   - ধাপ ৩: **`volatile`** = নিজেই একটি keyword। এটি compiler-কে বলে, "এই variable-এর মান program-এর বাইরে থেকেও (যেমন hardware) বদলাতে পারে, তাই প্রতিবার memory থেকে নতুন করে পড়ো।"

   তিনটিই C-তে আছে, তাই উত্তর Above all।

   **একটু সাবধান:** কড়াভাবে ধরলে constant কোনো keyword নয়, আর এগুলো structured programming-এর আলাদা কোনো "keyword"-ও নয়। প্রশ্নটি এভাবেই এসেছে, আর key-তে (D) দেওয়া।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Keywords ঠিক, কিন্তু একমাত্র নয়।
   - (B) Constant-ও C-র অংশ, একা বাছলে বাকি দুটি বাদ পড়ে।
   - (C) `volatile` একটি মাত্র keyword, তাই এটিও একা পুরো উত্তর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - C-র token: keyword, identifier, constant, string, operator, special symbol।
   - C89-এ keyword **32টি**। C99 আরও 5টি যোগ করে: `inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary`।
   - Type qualifier: `const`, `volatile`, আর C99 থেকে `restrict`।
   - Storage class: `auto`, `register`, `static`, `extern`।
   - Structured programming-এর তিন গঠন: sequence, selection, iteration।

   </blockquote>
   </details>

28. **What does the continue statement do inside a loop?** *[49th Special BCS NPU PreliAna 45], [49th Special BCS NPU PreliAna 73], [NPU PreliAna clouditorg exam], [49th Special BCS (Computer Science) NPU PreliAna 834]*  
   (a) Exits the loop entirely  
   (b) Terminates the program  
   (c) Re-execute the loop twice  
   (d) Skip the rest of the current iteration and move to the next

   answer: d — Skip the rest of the current iteration and move to the next  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Skip the rest of the current iteration and move to the next।** `continue` শুধু এই পাকের বাকিটুকু ছেড়ে দেয়, loop চলতে থাকে।

   **আগে বেসিকটা বুঝি**

   Loop-এর একবার ঘোরাকে বলে এক **iteration**। Loop 5 বার ঘুরলে 5টি iteration।

   `continue`-এর কাজ বুঝতে গান শোনার app ভাবুন। কোনো গান ভালো না লাগলে "Next" চাপেন: ওই গানের বাকিটুকু বাদ, পরের গান শুরু। App বন্ধ হয় না। `continue` হলো সেই Next button, আর app বন্ধ করাটা `break`।

   **এবার প্রশ্নটা সমাধান করি**

   1 থেকে 5-এর মধ্যে শুধু বিজোড় সংখ্যা ছাপাই:

   ```c
   for (int i = 1; i <= 5; i++) {
       if (i % 2 == 0) continue;
       printf("%d ", i);
   }
   ```

   `i % 2 == 0` মানে 2 দিয়ে ভাগ করলে ভাগশেষ 0, অর্থাৎ জোড় সংখ্যা।

   | `i` | জোড়? | কী হলো |
   |---|---|---|
   | 1 | না | `1` ছাপা |
   | 2 | হ্যাঁ | `continue`, `printf` বাদ |
   | 3 | না | `3` ছাপা |
   | 4 | হ্যাঁ | `continue`, `printf` বাদ |
   | 5 | না | `5` ছাপা |

   Output `1 3 5`। 2-তে `continue` হওয়ার পরও loop 3, 4, 5-এ গেছে। তাই (d)-র বর্ণনাই ঠিক।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Loop থেকে পুরো বের হওয়া `break`-এর কাজ। তখন output হতো শুধু `1`।
   - (b) Program বন্ধ করে `exit()`।
   - (c) একই পাক দুবার চালানোর কোনো statement C-তে নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - `continue`-এর পরে program কোথায় যায়: `for`-এ আগে `i++`, তারপর শর্ত; `while` ও `do-while`-এ সরাসরি শর্ত।
   - `while` loop-এ `i++` যেন `continue`-এর **আগে** থাকে, নইলে `i` আটকে গিয়ে infinite loop হতে পারে।
   - `continue` শুধু loop-এ চলে; `break` চলে loop ও `switch` দুটিতেই।
   - `return` function শেষ করে, `goto` অন্য লাইনে লাফ দেয়।

   </blockquote>
   </details>

29. **Which loop is an exit-controlled loop?** *[49th Special BCS (Computer Science) NPU PreliAna 831]*  
   (a) for loop  
   (b) while loop  
   (c) do while loop  
   (d) None of the above

   answer: c — do while loop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) do while loop।** এর শর্ত বসে loop থেকে বেরোনোর মুখে, একদম শেষে।

   **আগে বেসিকটা বুঝি**

   নামটাই ভেঙে দেখি: **exit** মানে বের হওয়া, **controlled** মানে নিয়ন্ত্রিত। অর্থাৎ যে loop-এর পাহারাদার (শর্ত) দাঁড়িয়ে আছে বের হওয়ার দরজায়। তেমনি **entry-controlled** মানে পাহারাদার ঢোকার দরজায়।

   - Entry-controlled: আগে শর্ত, সত্য হলে তবেই body (loop-এর কাজ)।
   - Exit-controlled: আগে body, তারপর শর্ত, সত্য হলে আবার body।

   ![বামে while: ঢোকার মুখে শর্ত; ডানে do while: body-র পরে বেরোনোর মুখে শর্ত](images/c-programming-while-vs-do-while-0052.svg)
   *হীরা আকৃতির শর্তের ঘরটি কোথায়, দেখুন: বামে উপরে, ডানে নিচে।*

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি loop-এর লেখার ধরন থেকেই শর্তের জায়গা ধরা যায়:

   - ধাপ ১: `for (i=0; i<5; i++) { body }`: শর্ত `i<5` আছে body-র **আগে**। Entry-controlled।
   - ধাপ ২: `while (i<5) { body }`: শর্ত body-র **আগে**। Entry-controlled।
   - ধাপ ৩: `do { body } while (i<5);`: শর্ত body-র **পরে**। এটাই exit-controlled।

   ফল কী দাঁড়ায়? `do while`-এর body শর্ত মিথ্যা হলেও অন্তত একবার চলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) for loop entry-controlled।
   - (b) while loop-ও entry-controlled। নামে "while" দুটিতেই আছে, তাই গুলিয়ে ফেলবেন না: `do` আছে কি না দেখুন।
   - (d) None of the above নয়, do while মিলে গেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Entry-controlled | Exit-controlled |
   |---|---|---|
   | অন্য নাম | pre-test loop | post-test loop |
   | কোনগুলো | `for`, `while` | `do while` |
   | কমপক্ষে চলে | 0 বার | 1 বার |

   - C-তে exit-controlled loop একটিই।
   - `do while`-এর শেষে semicolon লাগে।

   </blockquote>
   </details>

## Data Types & Variables (22)

1. **Which of the following is a valid C variable name?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 775]*  
   (a) 2 value  
   (b) total_marks  
   (c) float  
   (d) total-marks

   answer: b — total_marks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) total_marks।** এতে শুধু অক্ষর আর underscore আছে, শুরু হয়েছে অক্ষর দিয়ে, আর এটি C-র সংরক্ষিত শব্দও নয়।

   **আগে বেসিকটা বুঝি**

   **Variable** হলো memory-র একটি ঘর, যেখানে মান রাখা হয়। ঘরটিকে ডাকার জন্য যে নাম দিই, সেটিই variable name (আরেক নাম **identifier**)। নাম দেওয়ার নিয়ম চারটি:

   - **কী কী থাকতে পারে:** অক্ষর (`A-Z`, `a-z`), অঙ্ক (`0-9`) আর underscore (`_`)। আর কিছু নয়।
   - **শুরু:** অক্ষর বা `_` দিয়ে, অঙ্ক দিয়ে নয়।
   - **ফাঁকা জায়গা:** space চলবে না।
   - **Keyword নয়:** `int`, `float`, `while`-এর মতো শব্দ C নিজের কাজে রেখে দিয়েছে, নাম হিসেবে দেওয়া যাবে না।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি নাম চার নিয়মে যাচাই করি:

   | নাম | চিহ্ন ঠিক? | শুরু ঠিক? | Keyword নয়? | ফল |
   |---|---|---|---|---|
   | `2 value` | না, space আছে | না, `2` | হ্যাঁ | অবৈধ |
   | `total_marks` | হ্যাঁ | হ্যাঁ, `t` | হ্যাঁ | **বৈধ** |
   | `float` | হ্যাঁ | হ্যাঁ | না | অবৈধ |
   | `total-marks` | না, `-` আছে | হ্যাঁ | হ্যাঁ | অবৈধ |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `2 value`-এ দুটি ভুল: অঙ্ক দিয়ে শুরু, মাঝে space।
   - (c) `float` একটি keyword, দশমিক সংখ্যার data type।
   - (d) `total-marks`-এ `-` হলো বিয়োগ চিহ্ন। C পড়বে "`total` থেকে `marks` বিয়োগ"।

   **পরীক্ষার জন্য মনে রাখুন**

   - `_` (underscore) চলে, `-` (hyphen) চলে না। এই দুটির পার্থক্যই সবচেয়ে বেশি আসে।
   - বৈধ: `_count`, `num1`, `value2`। অবৈধ: `1num`, `my var`, `a@b`।
   - C **case-sensitive**: `Total` আর `total` দুটি আলাদা নাম।
   - তাই `Int` বৈধ নাম (keyword হলো ছোট হাতের `int`), তবে না দেওয়াই ভালো।

   </blockquote>
   </details>

2. **Which datatype stores whole numbers in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) float  
    খ) double  
    গ) char  
    ঘ) int

   answer: ঘ — int  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) int।** `int` হলো integer-এর সংক্ষেপ, মানে পূর্ণসংখ্যা, যাতে দশমিক অংশ নেই।

   **আগে বেসিকটা বুঝি**

   **Whole number** বা পূর্ণসংখ্যা মানে ভাঙা অংশ ছাড়া সংখ্যা: 0, 42, -5। আর 3.14 পূর্ণসংখ্যা নয়।

   **Data type** হলো variable-এর ধরন। এটি compiler-কে দুটি কথা জানায়: ঘরে কী জাতীয় জিনিস থাকবে, আর কতটা জায়গা লাগবে। রান্নাঘরে যেমন চালের জন্য একরকম পাত্র, তেলের জন্য আরেক রকম।

   | Data type | কী রাখে | উদাহরণ |
   |---|---|---|
   | `int` | পূর্ণসংখ্যা | `int age = 25;` |
   | `float` | দশমিক সংখ্যা | `float pi = 3.14f;` |
   | `double` | দশমিক সংখ্যা, বেশি নিখুঁত | `double d = 3.14159265;` |
   | `char` | একটি অক্ষর | `char g = 'A';` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে whole number, অর্থাৎ দশমিক ছাড়া।
   - ধাপ ২: `float` আর `double` দশমিকের জন্য, বাদ।
   - ধাপ ৩: `char` অক্ষরের জন্য, বাদ।
   - ধাপ ৪: থাকল **`int`**।

   `int`-এ দশমিক দিলে কী হয়? `int x = 3.9;` লিখলে `x`-এ থাকে 3, দশমিকের পরের অংশ ফেলে দেওয়া হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) `float` ভাঙা সংখ্যা রাখে, যেমন 3.14।
   - (খ) `double`-ও তাই, শুধু আরও বেশি ঘর পর্যন্ত নিখুঁত।
   - (গ) `char` একটি অক্ষর রাখে। ভেতরে সেটি ছোট একটি সংখ্যা (`'A'` = 65), তবে সাধারণ পূর্ণসংখ্যা রাখার type এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Type | সাধারণ size | Format specifier |
   |---|---|---|
   | `char` | 1 byte | `%c` |
   | `int` | 4 byte | `%d` |
   | `float` | 4 byte | `%f` |
   | `double` | 8 byte | `%lf` |

   - 4 byte `int`-এর সীমা: -2147483648 থেকে 2147483647।
   - Size compiler-এর উপর নির্ভর করে; পুরনো 16-bit compiler-এ `int` 2 byte।
   - `short`, `long`, `unsigned` দিয়ে `int`-এর size বা সীমা বদলানো যায়।

   </blockquote>
   </details>

3. **Which one is a valid variable name in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 2value  
    খ) int  
    গ) total-marks  
    ঘ) First-name

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: ছাপা অপশনগুলোর কোনোটিই নয়।** চারটি নামই C-র নাম দেওয়ার কোনো না কোনো নিয়ম ভাঙে। (ঘ) সম্ভবত `First_name` হওয়ার কথা ছিল, সেটি হলে বৈধ হতো।

   **আগে বেসিকটা বুঝি**

   **Variable name** হলো memory-র একটি ঘরের নাম, যেখানে আমরা মান রাখি। C সব নাম মানে না। নিয়মগুলো:

   - শুধু অক্ষর, অঙ্ক আর underscore (`_`) চলে।
   - প্রথমটি অঙ্ক হতে পারবে না।
   - Space বা `-`, `@`, `#`-এর মতো চিহ্ন চলে না।
   - C-র **keyword** (আগে থেকে সংরক্ষিত শব্দ, যেমন `int`) নাম হতে পারে না।

   `-` আর `_` দেখতে কাছাকাছি, কিন্তু আলাদা। `-` হলো বিয়োগ চিহ্ন, তাই `a-b` মানে "a বিয়োগ b"। `_` কোনো হিসাব করে না, তাই নামের ভেতরে শব্দ জোড়ার কাজে লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `2value`: শুরুতে `2`, অঙ্ক। বাদ।
   - ধাপ ২: `int`: keyword। বাদ।
   - ধাপ ৩: `total-marks`: `-` আছে। C পড়ে `total - marks`। বাদ।
   - ধাপ ৪: `First-name`: এতেও `-` আছে। C পড়ে `First - name`। বাদ।

   কেউ টিকল না। প্রশ্নকর্তা খুব সম্ভব (ঘ)-তে `First_name` চেয়েছিলেন, ছাপায় underscore-এর জায়গায় hyphen বসে গেছে। পরীক্ষায় এমন অবস্থায় (ঘ)-ই সবচেয়ে কাছের উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) `2value` অঙ্ক দিয়ে শুরু। `value2` হলে ঠিক হতো।
   - (খ) `int` একটি data type-এর নাম, তাই সংরক্ষিত।
   - (গ) `total-marks`-এ hyphen। `total_marks` হলে ঠিক হতো।
   - (ঘ) `First-name`-এ hyphen। `First_name` হলে ঠিক হতো।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | বৈধ? | কারণ |
   |---|---|---|
   | `First_name`, `_temp`, `value2` | হ্যাঁ | সব নিয়ম মানে |
   | `2value` | না | অঙ্ক দিয়ে শুরু |
   | `First-name` | না | hyphen |
   | `my name` | না | space |
   | `float` | না | keyword |

   - C case-sensitive: `First_name` আর `first_name` আলাদা variable।

   </blockquote>
   </details>

4. **C কী ধরনের programming language?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)]*  
   A) Low level language  
   B) Mid-level language  
   C) High level language  
   D) None of these

   answer: B — Mid-level language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Mid-level language।** C মানুষের পড়ার মতো সহজ, আবার computer-এর memory পর্যন্ত সরাসরি পৌঁছাতে পারে, তাই একে মাঝামাঝি স্তরে রাখা হয়।

   **আগে বেসিকটা বুঝি**

   Programming language-এর "level" মানে ভাষাটি **hardware-এর কত কাছে, আর মানুষের ভাষার কত কাছে**।

   ![তিন স্তর: নিচে hardware-এর কাছে low-level (machine code, assembly), মাঝে C, উপরে মানুষের কাছে high-level (Python, Java)](images/c-programming-language-levels-0080.svg)
   *মাঝের সবুজ ঘরটি দেখুন: C দুই দিকেরই সুবিধা রাখে।*

   - **Low-level**: machine code (শুধু 0 আর 1) ও assembly (`MOV`, `ADD`-এর মতো ছোট নির্দেশ)। Hardware-এর খুব কাছে, মানুষের জন্য কঠিন।
   - **High-level**: Python, Java। ইংরেজির মতো পড়া যায়, hardware-এর খুঁটিনাটি লুকানো থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   C-তে দুই দিকের জিনিসই আছে:

   - ধাপ ১: High-level-এর মতো: `if`, `for`, function, পড়ার মতো নাম।
   - ধাপ ২: Low-level-এর মতো: **pointer** দিয়ে memory-র ঠিকানা ধরে কাজ করা, `&`, `<<` দিয়ে আলাদা আলাদা bit বদলানো।
   - ধাপ ৩: দুটি একসাথে থাকায় নাম **mid-level** (বা middle-level) language।

   এ কারণেই C দিয়ে operating system (UNIX) ও device driver লেখা যায়, আবার সাধারণ application-ও।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Low level নয়। C-কে আগে compiler দিয়ে machine code বানাতে হয়, আর একই code অল্প বদলে নানা computer-এ চলে।
   - (C) High level আংশিক সত্য, অনেক লেখক C-কে high-level-ই বলেন। তবে pointer ও bit-এর কাজের জন্য পরীক্ষায় প্রচলিত উত্তর mid-level।
   - (D) None of these নয়, (B) মেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - C তৈরি করেন **Dennis Ritchie**, **Bell Labs**-এ, **1972** সালের দিকে, UNIX-এর কাজের জন্য।
   - ধারা: BCPL, তারপর B (Ken Thompson), তারপর C।
   - C একটি procedural, structured ও compiled language।
   - Assembly-ও low-level; শুধু machine code computer সরাসরি বোঝে।

   </blockquote>
   </details>

5. **নিচের কোনটি C ভাষার Keyword নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Programmer 2019 NPU PreliAna 33]*  
   A) struct  
   B) int  
   C) star  
   D) float

   answer: C — star  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) star।** `struct`, `int`, `float` C-র সংরক্ষিত শব্দ, কিন্তু `star` সাধারণ একটি ইংরেজি শব্দ।

   **আগে বেসিকটা বুঝি**

   **Keyword** হলো যে শব্দের অর্থ C আগেই ঠিক করে রেখেছে। যেমন `int` দেখলেই compiler বোঝে "এবার পূর্ণসংখ্যার variable আসছে"। তাই এই শব্দগুলো আপনি নিজের variable বা function-এর নাম হিসেবে দিতে পারবেন না।

   চেনার সহজ পরীক্ষা: শব্দটিকে variable-এর নাম বানিয়ে দেখুন।

   ```c
   int star = 5;    /* ঠিক আছে, star keyword নয় */
   int float = 5;   /* compile error, float keyword */
   ```

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `struct` = কয়েকটি আলাদা data এক দলে রাখার keyword। যেমন ছাত্রের নাম ও রোল একসাথে।
   - ধাপ ২: `int` = পূর্ণসংখ্যার data type, keyword।
   - ধাপ ৩: `float` = দশমিক সংখ্যার data type, keyword।
   - ধাপ ৪: `star` তালিকায় নেই। তাই "keyword নয়" প্রশ্নের উত্তর এটি।

   C-তে `*` চিহ্নকে মুখে "star" বলা হয় (গুণ আর pointer-এ লাগে)। কিন্তু সেটি একটি operator, `star` শব্দটি নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `struct` keyword।
   - (B) `int` keyword।
   - (D) `float` keyword। প্রশ্ন চেয়েছে যেটি keyword **নয়**, তাই এ তিনটি বাদ।

   **পরীক্ষার জন্য মনে রাখুন**

   C89 (ANSI C)-এ keyword মোট **32টি**, সব ছোট হাতের অক্ষরে:

   | কাজ | Keyword |
   |---|---|
   | Data type | `char int float double void short long signed unsigned` |
   | সিদ্ধান্ত ও loop | `if else switch case default for while do` |
   | লাফ | `break continue goto return` |
   | নিজের type বানানো | `struct union enum typedef` |
   | Storage class | `auto register static extern` |
   | অন্যান্য | `const volatile sizeof` |

   - দেখতে keyword মনে হলেও নয়: `main`, `printf`, `scanf`, `include`, `define`, `string`।
   - `Int` বা `FLOAT` keyword নয়, কারণ C বড়-ছোট হাতের অক্ষর আলাদা ধরে।

   </blockquote>
   </details>

6. **C programming language এ নিচের কোনটিকে "if" দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) switch  
   B) structure  
   C) return  
   D) for

   answer: A — switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) switch।** `switch` আর `if` দুটিই শর্ত দেখে পথ বেছে নেয়, তাই `switch`-এর কাজ `if` দিয়ে করা যায়।

   **আগে বেসিকটা বুঝি**

   একটি জিনিসকে আরেকটি দিয়ে replace করা যায় তখনই, যখন দুটির কাজ একই। তাই আগে জেনে নিই অপশনের কোনটির কাজ কী:

   | অপশন | কাজ |
   |---|---|
   | `switch` | মান দেখে একটি পথ **বেছে নেয়** |
   | structure | নানা রকম data এক নামে **জড়ো করে** |
   | `return` | function থেকে মান নিয়ে **ফেরত আসে** |
   | `for` | একই কাজ **বারবার করে** |

   আর `if`-এর কাজ? শর্ত সত্য না মিথ্যা দেখে পথ **বেছে নেওয়া**। মিল শুধু `switch`-এর সাথে। দুটিকেই বলে **selection statement**।

   **এবার প্রশ্নটা সমাধান করি**

   বারের নাম দেখানোর একটি `switch`-কে `if`-এ বদলাই:

   ```c
   switch (day) {
       case 1:  printf("Sat"); break;
       case 2:  printf("Sun"); break;
       default: printf("Other");
   }
   ```

   - ধাপ ১: `case 1:` বদলে লিখি `if (day == 1) printf("Sat");`
   - ধাপ ২: `case 2:` বদলে লিখি `else if (day == 2) printf("Sun");`
   - ধাপ ৩: `default:` বদলে লিখি `else printf("Other");`

   `day = 2` দিলে দুটি রূপেই `Sun` ছাপা হয়, `day = 9` দিলে `Other`। `break`-এর আর দরকার নেই, কারণ `else if`-এ একটি পথ চললে বাকিগুলো নিজে থেকেই বাদ যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) structure data গোছায়, সিদ্ধান্ত নেয় না।
   - (C) `return` function শেষ করে, কিছু বেছে নেয় না।
   - (D) `for` একটি loop। `if` একবার পরীক্ষা করেই শেষ, বারবার ঘোরাতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - সব `switch`-কে `if-else`-এ লেখা যায়, কিন্তু সব `if`-কে `switch`-এ নয়।
   - `if` পারে, `switch` পারে না: range (`x > 50`), float, দুটি শর্ত একসাথে (`a > 1 && b < 5`)।
   - `switch`-এর `case`-এ `break` না দিলে পরের `case`-ও চলে (fall-through)।
   - ছোট `if-else`-কে `?:` দিয়েও লেখা যায়: `max = (a > b) ? a : b;`

   </blockquote>
   </details>

7. **What is the minimum value that can be stored accurately in a 32-bit signed integer of C programming language?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1007]*  
   a) 0  
   b) -2^{31}  
   c) -2^{31}-1  
   d) -2^{32}

   answer: b — -2^{31}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) -2^{31}।** 32 bit-এর অর্ধেক pattern negative সংখ্যার জন্য রাখা থাকে, আর তাদের মধ্যে সবচেয়ে ছোটটি হলো −2³¹।

   **আগে বেসিকটা বুঝি**

   - **Bit** মানে একটি ঘর, যাতে 0 অথবা 1 থাকে। 32টি ঘরে মোট 2³² রকম সাজানো (pattern) বানানো যায়।
   - **Signed integer** মানে যে পূর্ণসংখ্যা negative আর positive দুটোই হতে পারে।
   - Computer negative সংখ্যা রাখে **two's complement** নিয়মে। এই নিয়মে একদম বামের bit-এর ওজন negative, বাকি সব bit-এর ওজন positive।

   32 bit আঁকা কঠিন, তাই ছোট করে 4 bit দিয়ে দেখি। এখানে বামের bit-এর ওজন −8, বাকি তিনটির ওজন 4, 2, 1।

   ![4-bit signed integer-এর 16টি pattern: 1000 হলো −8, 1111 হলো −1, 0000 হলো 0, 0111 হলো 7](images/c-programming-4bit-signed-patterns-0083.svg)
   *সবুজ ঘরটি দেখুন: সবচেয়ে ছোট সংখ্যা −8, আর ডান মাথায় সবচেয়ে বড় সংখ্যা 7।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সবচেয়ে ছোট মান পেতে negative ওজনের bit-টি 1 রাখুন, বাকি সব 0। তাহলে কোনো positive ওজন যোগ হয় না।
   - ধাপ ২: 4 bit-এ সেটি `1000` = −8 = −2³। খেয়াল করুন, ঘাতটি bit-এর সংখ্যার চেয়ে 1 কম।
   - ধাপ ৩: 32 bit-এ বামের bit-এর ওজন −2³¹। তাই `1000...0` (একটি 1, তারপর 31টি 0) = **−2³¹** = −2,147,483,648।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0 হলো **unsigned** int-এর সর্বনিম্ন মান, কারণ সেখানে negative সংখ্যা নেই।
   - (c) −2³¹ − 1 সীমার ঠিক এক ঘর নিচে। এটি রাখতে 33 bit লাগে।
   - (d) −2³² আরও অনেক নিচে, 32 bit-এ ধরে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - n-bit signed: $-2^{n-1}$ থেকে $2^{n-1}-1$। n-bit unsigned: $0$ থেকে $2^n-1$।
   - 8 bit: −128 থেকে 127। 16 bit: −32,768 থেকে 32,767।
   - Negative দিকে একটি সংখ্যা বেশি, কারণ 0 একটি non-negative pattern নিয়ে নেয়।
   - C-তে এই মানের নাম `INT_MIN`, থাকে `<limits.h>`-এ।
   - One's complement আর sign-magnitude নিয়মে 0 দুই রকম (+0, −0), তাই সেখানে সর্বনিম্ন মান $-(2^{n-1}-1)$।
   - Two's complement বের করার উপায়: সব bit উল্টে দিন, তারপর 1 যোগ করুন।

   </blockquote>
   </details>

8. **C programming এ নিচের কোনটি Invalid variable name?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)], [BPSC Assistant Programmer 2019 NPU PreliAna 33], [BPSC Assistant Programmer 2020 NPU PreliAna 483]*  
   A) Average  
   B) No#of-students  
   C) Xyz  
   D) y23z

   answer: B — No#of-students  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) No#of-students।** এই নামে `#` আর `-` আছে, অথচ C-তে নামের ভেতরে এই চিহ্নগুলো চলে না।

   **আগে বেসিকটা বুঝি**

   **Variable** হলো memory-র একটি ঘর, যেখানে মান রাখা হয়। সেই ঘরের নামটাই variable name। C-তে নাম দেওয়ার তিনটি মূল নিয়ম:

   - ব্যবহার করা যাবে শুধু অক্ষর (`a-z`, `A-Z`), অঙ্ক (`0-9`) আর underscore (`_`)।
   - প্রথম চিহ্নটি অঙ্ক হতে পারবে না।
   - C-র নিজের সংরক্ষিত শব্দ (keyword), যেমন `int` বা `while`, নাম হিসেবে দেওয়া যাবে না।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি নাম নিয়মের সাথে মিলিয়ে দেখি:

   | নাম | কী কী আছে | প্রথম চিহ্ন | ফল |
   |---|---|---|---|
   | `Average` | শুধু অক্ষর | A | valid |
   | `No#of-students` | অক্ষর, `#`, `-` | N | **invalid** |
   | `Xyz` | শুধু অক্ষর | X | valid |
   | `y23z` | অক্ষর ও অঙ্ক | y | valid |

   `#` আর `-` কেন চলে না? কারণ C-তে এদের আলাদা কাজ আছে। `#` দিয়ে শুরু হয় `#include`-এর মতো নির্দেশ, আর `-` মানে বিয়োগ। তাই compiler পুরো লেখাটিকে একটি নাম হিসেবে পড়তে পারে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `Average` valid। বড় হাতের অক্ষর দিয়ে শুরু করা যায়।
   - (C) `Xyz` valid।
   - (D) `y23z` valid। অঙ্ক মাঝখানে থাকলে সমস্যা নেই, শুধু শুরুতে থাকা মানা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Valid: `_total`, `rate2`, `max_value`।
   - Invalid: `2rate` (অঙ্ক দিয়ে শুরু), `max-value` (hyphen), `my name` (ফাঁকা জায়গা), `float` (keyword)।
   - C বড় আর ছোট হাতের অক্ষর আলাদা ধরে, তাই `Sum`, `sum`, `SUM` তিনটি আলাদা variable।
   - Option-এ `#`, `-`, `@`, `%`, `.` বা ফাঁকা জায়গা দেখলেই সেটি invalid।

   </blockquote>
   </details>

9. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 967], [Combined Bank Assistant Programmer 2020 NPU PreliAna 74]*  
   a) 10^{32}  
   b) 2^{32}  
   c) 2^{32}-1  
   d) 2^{31}-1

   answer: d — 2^{31}-1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 2^{31}-1।** 32 bit-এর একটি bit চিহ্ন (+ বা −) বোঝাতে চলে যায়, তাই সংখ্যার জন্য থাকে 31 bit।

   **আগে বেসিকটা বুঝি**

   **Signed integer** মানে যে পূর্ণসংখ্যা negative বা positive দুটোই হতে পারে। একদম বামের bit-কে বলে **sign bit**:

   - sign bit 0 হলে সংখ্যাটি 0 বা positive
   - sign bit 1 হলে সংখ্যাটি negative

   তাহলে সবচেয়ে বড় সংখ্যা পেতে sign bit হবে 0, আর বাকি সব bit হবে 1।

   শুধু 1 দিয়ে বানানো binary সংখ্যার মান কত হয়, ছোট উদাহরণে দেখি:

   | Binary | মান | অন্যভাবে |
   |---|---|---|
   | `11` (2টি 1) | 2 + 1 = 3 | 2² − 1 |
   | `111` (3টি 1) | 4 + 2 + 1 = 7 | 2³ − 1 |
   | `1111` (4টি 1) | 8 + 4 + 2 + 1 = 15 | 2⁴ − 1 |

   নিয়মটা ধরা গেল: k টি 1 থাকলে মান 2ᵏ − 1।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: মোট 32 bit, এর 1টি sign bit। বাকি 31টি।
   - ধাপ ২: সবচেয়ে বড় pattern হলো `0111...1`, অর্থাৎ একটি 0 আর তারপর 31টি 1।
   - ধাপ ৩: 31টি 1-এর মান 2³¹ − 1 = **2,147,483,647**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 10³² একটি 33 অঙ্কের বিশাল সংখ্যা। এখানে 2-এর জায়গায় 10 লিখে বিভ্রান্ত করা হয়েছে।
   - (b) 2³² হলো 32 bit-এ মোট কতটি pattern হয় তার সংখ্যা, কোনো pattern-এর মান নয়।
   - (c) 2³² − 1 হলো 32-bit **unsigned** int-এর সর্বোচ্চ মান, কারণ সেখানে sign bit নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Type | সর্বনিম্ন | সর্বোচ্চ |
   |---|---|---|
   | signed n-bit | $-2^{n-1}$ | $2^{n-1}-1$ |
   | unsigned n-bit | 0 | $2^n-1$ |
   | 8-bit signed | −128 | 127 |
   | 16-bit signed | −32,768 | 32,767 |
   | 32-bit signed | −2,147,483,648 | 2,147,483,647 |
   | 32-bit unsigned | 0 | 4,294,967,295 |

   - C-তে এই মান `INT_MAX` নামে `<limits.h>`-এ আছে।
   - `INT_MAX`-এর সাথে 1 যোগ করলে signed overflow হয়। C-তে এর ফল নির্দিষ্ট নয় (undefined behaviour)।

   </blockquote>
   </details>

10. **Which format specifier is used for typing double data?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 218 (ET: N/A)], [NPU PreliAna 75]*  
   A) %f  
   B) %lf  
   C) %d  
   D) %s

   answer: B — %lf  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) %lf।** `scanf()` দিয়ে `double` মান input নিতে `%lf` লিখতে হয়।

   **আগে বেসিকটা বুঝি**

   - **`double`** হলো দশমিক সংখ্যার data type। সাধারণত 8 byte জায়গা নেয়। `float`-ও দশমিক সংখ্যা রাখে, তবে 4 byte-এ, তাই তার সূক্ষ্মতা কম।
   - **Format specifier** হলো `%` দিয়ে শুরু হওয়া ছোট সংকেত। এটি `printf()` বা `scanf()`-কে জানায় কোন ধরনের data আসছে।
   - `%lf`-এর `l` এসেছে long থেকে। মনে রাখুন "long float", অর্থাৎ বড় float, মানে double।

   প্রশ্নের "typing double data" বলতে keyboard থেকে double মান নেওয়া বোঝানো হয়েছে।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   double d;
   scanf("%lf", &d);
   ```

   - ধাপ ১: `scanf()`-কে আমরা variable-এর মান নয়, **ঠিকানা** দিই (`&d`)। সে ওই ঠিকানায় গিয়ে মান লিখে আসে।
   - ধাপ ২: শুধু ঠিকানা দেখে বোঝা যায় না কত byte লিখতে হবে। সেটা বলে দেয় format specifier।
   - ধাপ ৩: `%f` বললে সে `float` হিসেবে 4 byte লেখে, `%lf` বললে `double` হিসেবে 8 byte লেখে। `d` একটি double, তাই **`%lf`** লাগবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `%f` হলো `float`-এর জন্য। `scanf()`-এ double-এর সাথে দিলে ভুল মান জমা হয়।
   - (C) `%d` হলো `int`-এর জন্য। `d` দেখে double ভাববেন না, এটি decimal integer।
   - (D) `%s` হলো string-এর জন্য, অর্থাৎ অক্ষরের সারি।

   **পরীক্ষার জন্য মনে রাখুন**

   | Specifier | Type |
   |---|---|
   | `%d`, `%i` | int |
   | `%u` | unsigned int |
   | `%ld` | long int |
   | `%f` | float |
   | `%lf` | double |
   | `%Lf` | long double |
   | `%c` / `%s` | char / string |
   | `%x` / `%o` | hexadecimal / octal |
   | `%p` | pointer (ঠিকানা) |
   | `%e` | scientific notation |

   - `printf()`-এ `%f` দিয়েই float আর double দুটোই ছাপা যায়, কারণ সেখানে float নিজে থেকে double হয়ে যায়। C99 থেকে `printf()`-এ `%lf`-ও চলে।
   - `scanf()`-এ কিন্তু `%f` আর `%lf` আলাদা রাখতেই হবে।

   </blockquote>
   </details>

11. **‘b’ এর ASCII value কত?** *[BPSC Assistant Programmer 2019 NPU PreliAna 33]*  
   (a) 66  
   (b) 98  
   (c) 3000  
   (d) 1

   answer: b — 98  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 98।** ASCII-তে ছোট হাতের `a`-এর নম্বর 97, তার পরের অক্ষর `b`, তাই 98।

   **আগে বেসিকটা বুঝি**

   Computer শুধু সংখ্যা রাখতে পারে, অক্ষর নয়। তাই প্রতিটি অক্ষরকে একটি নম্বর দেওয়া হয়েছে। এই নম্বরের তালিকার নাম **ASCII** (American Standard Code for Information Interchange)। এটি 7 bit-এর code, তাই মোট 2⁷ = 128টি চিহ্ন আছে, নম্বর 0 থেকে 127।

   C-তে `char`-এর ভেতরে আসলে এই নম্বরটিই থাকে:

   ```c
   printf("%c", 'b');   /* b  */
   printf("%d", 'b');   /* 98 */
   ```

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অক্ষরগুলোর নম্বর পরপর সাজানো। তাই পুরো তালিকা মুখস্থ লাগে না, শুধু শুরুর নম্বর জানলেই হয়।
   - ধাপ ২: ছোট হাতের শুরু `'a'` = 97।
   - ধাপ ৩: `'b'` তার ঠিক পরে, তাই 97 + 1 = **98**।

   মিলিয়ে দেখি: বড় হাতের `'B'` = 66। ছোট হাতের নম্বর সবসময় 32 বেশি, তাই 66 + 32 = 98। দুই পথেই একই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 66 হলো বড় হাতের `'B'`-এর নম্বর। প্রশ্নে আছে ছোট হাতের `b`, ফাঁদটা এখানেই।
   - (c) 3000 ASCII-র সীমার (0 থেকে 127) বাইরে।
   - (d) 1 একটি control character (Start of Heading), কোনো অক্ষর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | চিহ্ন | ASCII value |
   |---|---|
   | `'\0'` (null) | 0 |
   | `'\n'` (newline) | 10 |
   | ফাঁকা জায়গা (space) | 32 |
   | `'0'` থেকে `'9'` | 48 থেকে 57 |
   | `'A'` থেকে `'Z'` | 65 থেকে 90 |
   | `'a'` থেকে `'z'` | 97 থেকে 122 |

   - ছোট হাতের value = বড় হাতের value + 32।
   - অঙ্কের চিহ্নকে সংখ্যা বানাতে `'0'` বিয়োগ করুন: `'5' - '0'` = 53 − 48 = 5।
   - Extended ASCII 8 bit ব্যবহার করে, তাই সেখানে 256টি চিহ্ন।

   </blockquote>
   </details>

12. **Suppose a C program has floating constant 1.414, what's the best way to convert it as a float data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 74], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1013]*  
    A) (float)1.414  
    B) float (1.414)  
    C) 1.414f or 1.414F  
    D) None of these  

   answer: C — 1.414f or 1.414F  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 1.414f or 1.414F।** সংখ্যার শেষে `f` বা `F` লিখলেই constant-টি শুরু থেকে `float` হয়।

   **আগে বেসিকটা বুঝি**

   - **Constant** মানে code-এ সরাসরি লেখা মান, যেমন `10` বা `1.414`।
   - দশমিক বিন্দু থাকলে সেটি **floating constant**।
   - অনেকে ভাবেন `1.414` একটি float। আসলে C একে ধরে **`double`**। `double` বেশি জায়গা নেয় (সাধারণত 8 byte), `float` নেয় 4 byte।

   ধরন বদলাতে সংখ্যার শেষে একটি অক্ষর বসানো যায়, যাকে বলে **suffix**:

   ```c
   1.414     /* double      */
   1.414f    /* float       */
   1.414L    /* long double */
   ```

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আমাদের দরকার `float` ধরনের 1.414।
   - ধাপ ২: `f` বা `F` suffix দিলে constant-টির type-ই হয় `float`। আলাদা করে রূপান্তর করার কিছু থাকে না।
   - ধাপ ৩: লেখাও সবচেয়ে ছোট আর পরিষ্কার। তাই "best way" হলো **`1.414f` বা `1.414F`**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `(float)1.414`-কে বলে **cast**। এটিও কাজ করে, তবে এখানে আগে একটি double ধরা হয়, পরে তাকে float বানানো হয়। প্রশ্ন সবচেয়ে ভালো উপায় চেয়েছে, তাই এটি নয়।
   - (B) `float (1.414)` লেখার ধরনটি C++-এর। C-তে এটি syntax error।
   - (D) সঠিক উপায় (C)-তে আছে, তাই "None" হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Suffix ছাড়া দশমিক constant = `double`।
   - `f`/`F` = float, `l`/`L` = long double।
   - Integer constant-এর suffix: `u`/`U` = unsigned, `l`/`L` = long, `ll`/`LL` = long long। যেমন `10UL`।
   - `3.0e2` মানে 3.0 × 10² = 300.0, এটিও double।
   - float-এ প্রায় 6-7টি, double-এ প্রায় 15-16টি অঙ্ক ঠিক থাকে।

   </blockquote>
   </details>

13. **Consider the following variable declarations and definitions in C: (i) int var_9=1 (ii) int 9_var=2 (iii) int _=3. Choose the correct statement w.r.t above variables.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1013]*  
    A) Both (i) and (ii) are valid  
    B) Only (i) is valid  
    C) Both (i) and (iii) are valid  
    D) All of these

   answer: C — Both (i) and (iii) are valid  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Both (i) and (iii) are valid।** `var_9` আর `_` নিয়ম মানে, কিন্তু `9_var` শুরু হয়েছে অঙ্ক দিয়ে, যা C মানে না।

   **আগে বেসিকটা বুঝি**

   `int var_9=1` লেখার তিনটি অংশ: `int` = কোন ধরনের মান, `var_9` = variable-এর নাম, `1` = শুরুর মান। তিনটি declaration-এ type আর মান ঠিকই আছে। তাই পরীক্ষা করতে হবে শুধু **নাম**।

   Variable বা function-এর নামকে বলে **identifier**। নিয়ম:

   - থাকতে পারে শুধু অক্ষর, অঙ্ক আর underscore (`_`)।
   - প্রথম চিহ্নটি হবে অক্ষর অথবা `_`। অঙ্ক হলে চলবে না।

   **এবার প্রশ্নটা সমাধান করি**

   - (i) `var_9`: শুরু `v` দিয়ে, 9 আছে শেষে। **Valid**।
   - (ii) `9_var`: শুরু 9 দিয়ে। Compiler অঙ্ক দেখে ভাবে একটি সংখ্যা আসছে, তাই নাম হিসেবে নেয় না। **Invalid**।
   - (iii) `_`: নামটি মাত্র একটি underscore। দেখতে অদ্ভুত, কিন্তু `_` দিয়ে শুরু করা যায় আর এক চিহ্নের নামও চলে। **Valid**।

   তাই valid হলো (i) আর (iii)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) এতে (ii) আছে, যেটি অঙ্ক দিয়ে শুরু বলে invalid।
   - (B) (iii)-ও valid, তাই "Only (i)" ঠিক নয়। শুধু `_` দেখে অনেকে একে ভুল ভাবেন।
   - (D) (ii) invalid, তাই "All" হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - অঙ্ক নামের মাঝে বা শেষে চলে, শুরুতে চলে না।
   - `_` অক্ষরের মতোই, শুরু, মাঝ, শেষ সব জায়গায় চলে।
   - Keyword (`int`, `char`, `return`) নাম হতে পারে না।
   - `__` দিয়ে, বা `_`-এর পর বড় হাতের অক্ষর দিয়ে শুরু নাম compiler ও library-র জন্য সংরক্ষিত। নিজের program-এ এগুলো এড়িয়ে চলুন।

   </blockquote>
   </details>

14. **Variable which use same name in whole program and in its all routines thus best classified as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) middle variable  
   B) default variable  
   C) local variable  
   D) global variable

   answer: D — global variable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) global variable।** যে variable-কে program-এর সব function একই নামে ব্যবহার করতে পারে, সেটিই global variable।

   **আগে বেসিকটা বুঝি**

   - **Routine** মানে program-এর একেকটি কাজের অংশ। C-তে একে আমরা **function** বলি।
   - একটি variable-এর নাম program-এর যতটুকু জায়গায় চেনা যায়, সেটুকু হলো তার **scope**।

   Variable কোথায় declare করা হলো, তার উপরেই scope নির্ভর করে:

   - function-এর **ভেতরে** করলে শুধু সেই function চেনে। এটি local variable।
   - সব function-এর **বাইরে** করলে তার পরে লেখা সব function চেনে। এটি global variable।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   int total = 0;                    /* সব function-এর বাইরে: global */

   void add(int x) { total += x; }   /* এখানেও total চেনা */

   int main(void) {
       add(5);
       printf("%d", total);          /* এখানেও চেনা, output 5 */
       return 0;
   }
   ```

   - ধাপ ১: প্রশ্নে আছে "whole program and in its all routines", অর্থাৎ পুরো program আর তার সব function।
   - ধাপ ২: উপরে `total` ঠিক তাই। `add()` তার মান বদলায়, `main()` সেই বদলানো মানটিই দেখে।
   - ধাপ ৩: এমন variable-এর নাম **global variable**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) "middle variable" নামে C-তে কিছু নেই।
   - (B) "default variable" নামেও কোনো variable নেই।
   - (C) local variable শুধু নিজের function বা block-এর ভেতরে চেনা যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Local | Global |
   |---|---|---|
   | কোথায় declare | function বা block-এর ভেতরে | সব function-এর বাইরে |
   | কতক্ষণ থাকে | block চলা পর্যন্ত | পুরো program চলা পর্যন্ত |
   | মান না দিলে | অনিশ্চিত (garbage) | 0 |
   | সাধারণত কোথায় থাকে | stack | data segment |

   - Local আর global-এর নাম এক হলে ওই block-এ local-টিই কাজ করে।
   - অন্য file-এর global variable ব্যবহার করতে `extern` লাগে।
   - Global variable-এর আগে `static` লিখলে সেটি শুধু নিজের file-এ সীমাবদ্ধ থাকে।

   </blockquote>
   </details>

15. **Which one of the following is not a valid identifier?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 235 (ET: N/A)]*  
    A) _compact  
    B) compact  
    C) com-pact  
    D) com_pact  

   answer: C — com-pact  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) com-pact।** নামের মাঝে `-` আছে, আর C সেটিকে বিয়োগ চিহ্ন হিসেবে পড়ে।

   **আগে বেসিকটা বুঝি**

   **Identifier** হলো program-এ দেওয়া নাম: variable, function বা array-র নাম। এতে থাকতে পারে শুধু অক্ষর, অঙ্ক আর underscore (`_`), আর শুরুটা অঙ্ক দিয়ে করা যায় না।

   প্রশ্নের মূল প্যাঁচ দুটি কাছাকাছি চিহ্ন নিয়ে:

   - `_` হলো underscore। এটি নামের ভেতরে চলে।
   - `-` হলো hyphen। C-তে এটি বিয়োগের operator, তাই নামের ভেতরে চলে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: চারটি option-এর অক্ষর একই, তফাত শুধু চিহ্নে। তাই চিহ্নগুলোই দেখি।
   - ধাপ ২: `_compact` আর `com_pact`-এ আছে `_`, `compact`-এ কোনো চিহ্ন নেই। তিনটিই ঠিক।
   - ধাপ ৩: `com-pact`-এ আছে `-`। Compiler পড়ে "`com` থেকে `pact` বিয়োগ", অর্থাৎ দুটি নাম আর একটি operator। তাই এটি একটি identifier **নয়**।

   **বাকি অপশনগুলো কেন ভুল**

   প্রশ্ন চেয়েছে কোনটি valid **নয়**। নিচের তিনটি valid, তাই উত্তর হবে না:

   - (A) `_compact`: `_` দিয়ে নাম শুরু করা যায়।
   - (B) `compact`: শুধু অক্ষর।
   - (D) `com_pact`: দুই শব্দ জোড়া দেওয়ার প্রচলিত উপায়ই হলো `_`।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুই শব্দ জোড়া দিতে `total_marks` লিখুন, `total-marks` নয়।
   - নামে ফাঁকা জায়গা, `#`, `$`, `@`, `%`, `.` রাখবেন না।
   - `Compact` আর `compact` দুটি আলাদা নাম।
   - নাম লেখার প্রচলিত ধরন: snake_case (`max_value`), camelCase (`maxValue`), PascalCase (`MaxValue`)।

   </blockquote>
   </details>

10.1. **Consider the following code**
    ```c
    #include<stdio.h>
    int main (int argc, char *argv[]){
    return 0;
    }
    ```
    **What is the maximum length of character array argv in the above code?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 236 (ET: N/A)]*  
    A) 0  
    B) 1  
    C) Undefined  
    D) -1  

    answer: C — Undefined  
    explanation: The length of the array depends on the command line arguments passed to the program, so it is undefined at compile time.

10.2. **Which is the value of “d” after this line of code has been executed?**
    `double d=Math.round(2.5+Math.random());` *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 236 (ET: N/A)]*  
    A) 2  
    B) 2.5  
    C) 3  
    D) 4

    answer: C — 3  
    explanation: Math.random() returns a value between 0.0 and 1.0. So 2.5 + Math.random() is between 2.5 and 3.5. Math.round() rounds it to the nearest integer, which will be 3.

16. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 236 (ET: N/A)]*  
   A) /*+-  
   B) *-/+  
   C) +-/*  
   D) /*+-

   answer: A — /*+-  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) / * + -.** In C, division `/` and multiplication `*` have higher precedence than addition `+` and subtraction `-`, so the hierarchy is `/ *` first, then `+ -`.

   **Why it is right**

   *Operator precedence* decides which operator is applied first when an expression has several operators. C puts the arithmetic operators in two levels:

   - Higher level: `*`, `/`, `%` (multiply, divide, remainder).
   - Lower level: `+`, `-` (add, subtract).

   Operators on the **same** level are evaluated by *associativity*. For arithmetic operators it is **left to right**. So `/` and `*` are really equal; whichever comes first from the left is done first. The textbook answer writes them as `/ * + -`.

   Example: `20 / 4 * 2 + 3 - 1` → `5 * 2 + 3 - 1` → `10 + 3 - 1` → `12`.

   ![Diagram showing 10 + 20 * 30: multiplication is done first giving 10 + 600, then addition gives 610](images/c-programming-operator-precedence-table.webp)
   *Figure: Higher-precedence `*` is evaluated before `+`. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - B) `* - / +` puts `-` above `/`, but `-` has lower precedence than `/`.
   - C) `+ - / *` puts the low-level operators first, which is the reverse of C's rule.
   - D) The printed option D is the same text as A; it repeats the correct order (a printing error in the source), so A is taken as the key.

   **Remember for the exam**

   | Level (high → low) | Operators | Associativity |
   |---|---|---|
   | Postfix | `()` `[]` `->` `.` `++` `--` | left to right |
   | Unary | `!` `~` `++` `--` `-` `*` `&` `sizeof` (type) | right to left |
   | Multiplicative | `*` `/` `%` | left to right |
   | Additive | `+` `-` | left to right |
   | Shift | `<<` `>>` | left to right |
   | Relational | `<` `<=` `>` `>=` | left to right |
   | Equality | `==` `!=` | left to right |
   | Logical | `&&` then `||` | left to right |
   | Conditional | `?:` | right to left |
   | Assignment | `=` `+=` `-=` ... | right to left |
   | Comma | `,` | left to right |

   </blockquote>
   </details>

17. **Which one of the following is not a valid identifier?** *[ICB Assistant Programmer 2017 NPU PreliAna 1031]*  
   (a) _mysum  
   (b) mysun  
   (c) my-sun  
   (d) _my_sun

   answer: c — my-sun  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) my-sun।** মাঝখানের `-` একটি বিয়োগ চিহ্ন, তাই `my-sun` একটি নাম হিসেবে গণ্য হয় না।

   **আগে বেসিকটা বুঝি**

   Program-এ আমরা variable, function, array-কে যে নাম দিই, তাকে বলে **identifier**। নামটি valid কি না, তিনটি প্রশ্ন করলেই বোঝা যায়:

   - সব চিহ্ন কি অক্ষর, অঙ্ক বা `_`?
   - শুরুটা কি অঙ্ক ছাড়া অন্য কিছু দিয়ে?
   - শব্দটি কি keyword (যেমন `int`, `while`) নয়?

   তিনটির উত্তরই "হ্যাঁ" হলে নামটি valid।

   **এবার প্রশ্নটা সমাধান করি**

   | নাম | চিহ্ন ঠিক? | শুরু ঠিক? | Keyword নয়? | ফল |
   |---|---|---|---|---|
   | `_mysum` | হ্যাঁ | হ্যাঁ | হ্যাঁ | valid |
   | `mysun` | হ্যাঁ | হ্যাঁ | হ্যাঁ | valid |
   | `my-sun` | না, `-` আছে | হ্যাঁ | হ্যাঁ | **invalid** |
   | `_my_sun` | হ্যাঁ | হ্যাঁ | হ্যাঁ | valid |

   `int my-sun = 5;` লিখলে compiler `my` পর্যন্ত নাম পড়ে, তারপর হঠাৎ বিয়োগ চিহ্ন পেয়ে error দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `_mysum` valid। শুরুতে underscore থাকা কোনো ভুল নয়।
   - (b) `mysun` valid, শুধু অক্ষর।
   - (d) `_my_sun` valid। একাধিক underscore থাকলেও সমস্যা নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | Valid? | কারণ |
   |---|---|---|
   | `total_1` | হ্যাঁ | অক্ষর, `_`, অঙ্ক |
   | `1total` | না | অঙ্ক দিয়ে শুরু |
   | `total-1` | না | hyphen |
   | `my name` | না | ফাঁকা জায়গা |
   | `int` | না | keyword |
   | `$sum` | না | standard C-র নিয়মে `$` নেই (কিছু compiler মেনে নেয়) |

   - বড়-ছোট হাতের অক্ষর আলাদা: `name` আর `Name` দুটি ভিন্ন নাম।

   </blockquote>
   </details>

18. **Hungarian notation is used to ________.** *[BREB Assistant General Manager (IT) 2016 CMPCT 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1039]*  
   A) Design system manual  
   B) Design user manual  
   C) Define name of the variable  
   D) All

   answer: C — Define name of the variable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Define name of the variable।** Hungarian notation হলো variable-এর নাম রাখার একটি ধরন, যেখানে নামের শুরুতে ছোট একটি সংকেত থাকে।

   **আগে বেসিকটা বুঝি**

   `count` নামটি দেখে বোঝা যায় না এতে পূর্ণসংখ্যা আছে, নাকি অন্য কিছু। **Hungarian notation**-এ নামের সামনে দু-একটি অক্ষর বসানো হয়, যা দেখে variable-এর type বা কাজ বোঝা যায়। এই সামনের অংশকে বলে **prefix**।

   | Prefix | মানে | উদাহরণ |
   |---|---|---|
   | `i`, `n` | integer | `iCount`, `nItems` |
   | `b` | boolean (সত্য/মিথ্যা) | `bFound` |
   | `ch` | character | `chInitial` |
   | `sz` | `\0` দিয়ে শেষ হওয়া string | `szName` |
   | `p` | pointer | `pNode` |

   যেমন `iCount` দেখেই বোঝা যায়, এটি integer আর কিছু একটা গোনে।

   **মনে রাখার সহজ উপায়**

   এই পদ্ধতি বানিয়েছিলেন **Charles Simonyi**, যাঁর জন্ম Hungary-তে। তাই নাম "Hungarian"। তিনি Xerox PARC-এ কাজ করার পর Microsoft-এ যান, আর সেখান থেকে Windows programming-এর মাধ্যমে পদ্ধতিটি ছড়িয়ে পড়ে।

   মিলটা এভাবে মনে রাখুন: Hungary-তে মানুষের নামে বংশের নাম আগে আসে। এখানেও নামের আগে type বসে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) System manual হলো system কীভাবে চলে তার কাগজপত্র। Notation-এর সাথে এর সম্পর্ক নেই।
   - (B) User manual হলো ব্যবহারকারীর নির্দেশিকা, এটিও আলাদা জিনিস।
   - (D) A আর B ভুল, তাই "All" হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Systems Hungarian:** prefix দেখায় data type। যেমন `lAccountNum`, এখানে `l` = long।
   - **Apps Hungarian:** prefix দেখায় কাজ বা অর্থ। যেমন `rwPosition`, এখানে `rw` = row।
   - নাম রাখার অন্য ধরন: camelCase (`totalMarks`), PascalCase (`TotalMarks`), snake_case (`total_marks`)।
   - Constant-এর নাম সাধারণত সব বড় হাতের হয়: `MAX_SIZE`।

   </blockquote>
   </details>

19. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 246 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 316]*  
   A) floor ()  
   B) ceil ()  
   C) both A & B  
   D) None

   answer: B — ceil ()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) ceil ()।** `ceil()` সংখ্যাকে উপরের দিকের পূর্ণসংখ্যায় নিয়ে যায়, তাই 9.87 হয় 10।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি জানতে চায়: কোন function দিলে 9.87 বদলে 10 হয়?

   9.87 দুটি পূর্ণসংখ্যার মাঝে আছে, নিচে 9 আর উপরে 10। C-র `<math.h>`-এ দুই দিকে যাওয়ার দুটি function আছে:

   - **`ceil()`** এসেছে *ceiling* থেকে, মানে ঘরের ছাদ। ছাদ উপরে, তাই এটি **উপরে** যায়।
   - **`floor()`** মানে মেঝে। মেঝে নিচে, তাই এটি **নিচে** যায়।

   ![সংখ্যারেখায় 9 ও 10-এর মাঝে 9.87; floor() নিয়ে যায় 9-এ, ceil() নিয়ে যায় 10-এ](images/c-programming-floor-ceil-number-line-0095.svg)
   *সবুজ তীরটি দেখুন: ceil() ডানে 10-এর দিকে যায়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 9.87-এর সমান বা বড় পূর্ণসংখ্যাগুলো হলো 10, 11, 12...
   - ধাপ ২: `ceil()` দেয় এদের মধ্যে সবচেয়ে ছোটটি, অর্থাৎ **10**।

   `ceil()` দশমিক অংশ 0.5-এর বেশি না কম, তা দেখে না। `ceil(9.01)`-ও 10।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `floor(9.87)` দেয় 9, কারণ এটি নিচে নামে।
   - (C) `floor()` 10 দেয় না, তাই "both" ঠিক নয়।
   - (D) `ceil()` কাজটি করে, তাই "None" ঠিক নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Function | কাজ | 9.87 | −9.87 |
   |---|---|---|---|
   | `ceil(x)` | উপরের দিকে | 10 | −9 |
   | `floor(x)` | নিচের দিকে | 9 | −10 |
   | `round(x)` | সবচেয়ে কাছের পূর্ণসংখ্যা | 10 | −10 |
   | `trunc(x)` | দশমিক অংশ কেটে ফেলে | 9 | −9 |

   - Negative সংখ্যায় সাবধান: −9 সংখ্যাটি −9.87-এর চেয়ে বড়, তাই `ceil(-9.87)` = −9।
   - এরা পূর্ণ মান দেয়, কিন্তু return type `double`।
   - `(int)9.87` = 9, কারণ `int`-এ cast করলে দশমিক অংশ বাদ যায়।
   - `fabs()` double-এর, `abs()` int-এর চিহ্ন বাদ দেওয়া মান দেয়।

   </blockquote>
   </details>

20. **Which of the following is not derived data type in C?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 272 (ET: N/A)]*  
   a. Function  
   b. Pointer  
   c. Enumeration  
   d. Array

   answer: c — Enumeration  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Enumeration।** Enumeration (`enum`) programmer নিজে বানায়, তাই এটি user-defined type। বাকি তিনটি derived type।

   **আগে বেসিকটা বুঝি**

   **Data type** বলে দেয় একটি variable-এ কী ধরনের মান থাকবে। পরীক্ষার বইগুলোতে C-র data type তিন দলে ভাগ করা হয়:

   - **Basic (primitive):** C-তে তৈরি অবস্থায় থাকে। যেমন `int`, `char`, `float`।
   - **Derived:** basic type-কে ভিত্তি করে গড়া। "Derived" মানে অন্য কিছু থেকে পাওয়া।
   - **User-defined:** programmer নিজে keyword দিয়ে নতুন type বানায়।

   ![C data type-এর তিন দল: Basic (int, char, float, double, void), Derived (array, pointer, function), User-defined (struct, union, enum)](images/c-programming-data-type-families-0096.svg)
   *সবুজ ঘরটি দেখুন: enum আছে User-defined দলে।*

   `enum` দিয়ে কয়েকটি সংখ্যাকে নাম দেওয়া যায়, যাতে code পড়তে সহজ হয়:

   ```c
   enum Color { RED, GREEN, BLUE };   /* RED = 0, GREEN = 1, BLUE = 2 */
   ```

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটিকে জিজ্ঞেস করুন, "কিসের উপর ভিত্তি করে গড়া?"
   - ধাপ ২: Array হলো *int-এর* array। Pointer হলো *int-এর* pointer। Function হলো এমন function যা *int* ফেরত দেয়। তিনটিই অন্য type থেকে এসেছে, তাই derived।
   - ধাপ ৩: `enum Color` কোনো type থেকে আসেনি, আমরা নিজেরা বানিয়েছি। তাই derived **নয়** এটিই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Function derived, কারণ এর type আসে return type আর parameter থেকে।
   - (b) Pointer derived, কারণ এটি কোনো type-এর ঠিকানা রাখে।
   - (d) Array derived, কারণ এটি একই type-এর অনেক মানের সারি।

   **পরীক্ষার জন্য মনে রাখুন**

   - Derived: **array, pointer, function**। User-defined: **struct, union, enum**।
   - C standard `struct` আর `union`-কেও derived type বলে। তাই option-এ এদের সাথে `enum` থাকলে `enum`-ই বাছুন।
   - `enum`-এ মান না দিলে 0 থেকে শুরু হয়ে 1 করে বাড়ে। `enum {A = 5, B}` হলে B = 6।
   - `struct`-এ প্রতিটি member-এর আলাদা জায়গা, `union`-এ সবাই একই জায়গা ভাগ করে।
   - `typedef` নতুন type বানায় না, পুরোনো type-এর আরেকটি নাম দেয়।

   </blockquote>
   </details>

## Arrays & Functions (18)

1. **c) একটি Array তে সংখ্যক n পুর্নসংখ্যা রয়েছে, সেখান থেকে সর্বোচ্চবার রয়েছে এমন সংখ্যা বের করার জন্য পছন্দমত ভাষায় কোড লিখুন।** *[Titas Gas Sub-Assistant Engineer 24.05.2024 CMPCT 450-451 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর:** প্রতিটি সংখ্যা কতবার এসেছে তা গুনুন, তারপর যার count সবচেয়ে বেশি সেটি print করুন। এটি লিখিত ধরনের প্রশ্ন, তাই কোনো option নেই।

   **আগে বেসিকটা বুঝি**

   - **Array** মানে একই ধরনের অনেক মানের সারি। যেমন `{3, 1, 3, 2, 1, 3}`-এ n = 6টি সংখ্যা।
   - "সর্বোচ্চবার রয়েছে এমন সংখ্যা" মানে যেটি সবচেয়ে বেশি বার এসেছে। এখানে 3 এসেছে 3 বার, তাই উত্তর 3। এমন সংখ্যাকে **mode** বলে। সবচেয়ে বড় সংখ্যার সাথে গুলিয়ে ফেলবেন না।

   হাতে করলে আপনি খাতায় দুই column-এর তালিকা বানাতেন: সংখ্যা আর তার count। Program-এ এই তালিকার কাজ করে **hash map** (C++-এ `unordered_map`)। এতে একটি key দিলে তার value প্রায় সাথে সাথে পাওয়া যায়। এখানে key = সংখ্যা, value = count।

   **এবার প্রশ্নটা সমাধান করি**

   ```cpp
   #include <iostream>
   #include <vector>
   #include <unordered_map>
   using namespace std;

   int main() {
       int n;
       cin >> n;
       vector<int> a(n);
       for (int i = 0; i < n; i++) cin >> a[i];

       unordered_map<int, int> cnt;
       for (int x : a) cnt[x]++;            // গোনার অংশ

       int best = 0, bestCount = 0;
       for (auto &p : cnt) {                // সবচেয়ে বড় count খোঁজা
           if (p.second > bestCount) {
               bestCount = p.second;
               best = p.first;
           }
       }
       cout << best << " (" << bestCount << " times)" << endl;
       return 0;
   }
   ```

   - ধাপ ১: `cnt[x]++` মানে x-এর count 1 বাড়াও। নতুন সংখ্যা হলে count 0 থেকে শুরু হয়।
   - ধাপ ২: দ্বিতীয় loop-এ `p.first` হলো সংখ্যা, `p.second` তার count। আগের চেয়ে বড় count পেলে সেটি `best`-এ রাখি।

   `{3, 1, 3, 2, 1, 3}` দিয়ে গোনার trace:

   | পড়া হলো | 3-এর count | 1-এর count | 2-এর count |
   |---|---|---|---|
   | 3 | 1 | 0 | 0 |
   | 1 | 1 | 1 | 0 |
   | 3 | 2 | 1 | 0 |
   | 2 | 2 | 1 | 1 |
   | 1 | 2 | 2 | 1 |
   | 3 | **3** | 2 | 1 |

   সবচেয়ে বড় count 3, তাই output: `3 (3 times)`।

   **পরীক্ষার জন্য মনে রাখুন**

   | পদ্ধতি | সময় | বাড়তি জায়গা |
   |---|---|---|
   | দুটি nested loop-এ প্রতিটিকে গোনা | $O(n^2)$ | $O(1)$ |
   | Sort করে পাশাপাশি একই মান গোনা | $O(n \log n)$ | $O(1)$ (in-place sort হলে) |
   | Hash map | গড়ে $O(n)$ | $O(n)$ |
   | Count array (মান 0 থেকে k হলে) | $O(n + k)$ | $O(k)$ |

   - দুটি সংখ্যা সমান বার এলে এই code যেকোনো একটি দেয়। ছোটটি চাইলে count সমান হলে `p.first < best` শর্তও দেখতে হবে।
   - শুধু C জানলে দুটি nested loop-এর উত্তর লিখলেও হবে, তবে সেটি ধীর।

   </blockquote>
   </details>

2. **Which of the following correctly accesses the seventh element stored in arr, an array with 100 elements?** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 27 (ET: BIBM)]*  
   a) arr[6]  
   b) arr[7]  
   c) arr{6}  
   d) arr{7}

   answer: a — arr[6]  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) arr[6]।** C-তে গোনা শুরু হয় 0 থেকে, তাই সপ্তম element-এর index 6।

   **আগে বেসিকটা বুঝি**

   - **Array** হলো পাশাপাশি সাজানো একই ধরনের অনেক ঘর। `arr`-এ এমন 100টি ঘর আছে।
   - প্রতিটি ঘরের একটি নম্বর থাকে, তার নাম **index**। ঘরের মান পেতে square bracket-এর ভেতরে index লিখি: `arr[index]`।

   Index আসলে বলে "শুরু থেকে কত ঘর সরতে হবে"। প্রথম ঘরে যেতে সরতে হয় না, তাই তার index 0।

   ![arr[0] থেকে arr[7] পর্যন্ত ঘর; 7ম element হলো arr[6], শুরু থেকে 6 ঘর দূরে](images/c-programming-seventh-element-offset-0098.svg)
   *উপরের ক্রম আর ভেতরের index মিলিয়ে দেখুন: index সবসময় 1 কম।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: k-তম element-এর index = k − 1।
   - ধাপ ২: সপ্তম মানে k = 7, তাই index = 7 − 1 = 6।
   - ধাপ ৩: C-তে index লেখা হয় `[ ]`-এ। তাই উত্তর **`arr[6]`**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `arr[7]` অষ্টম element। 1 থেকে গুনলে এই ভুলটি হয়।
   - (c) `arr{6}`-এ index ঠিক, কিন্তু `{ }` দিয়ে element ধরা যায় না। এটি compile হয় না।
   - (d) `arr{7}`-এ bracket আর index দুটোই ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - n element-এর array-তে index 0 থেকে n − 1। এখানে শেষ element `arr[99]`।
   - `arr[100]` সীমার বাইরে। C এটি আটকায় না, কিন্তু ফল অনিশ্চিত (undefined behaviour)।
   - `arr[i]` আর `*(arr + i)` একই জিনিস।
   - `arr[i]`-এর ঠিকানা = base address + i × একটি element-এর size।
   - `{ }` লাগে শুরুর মান দিতে: `int a[3] = {1, 2, 3};`

   </blockquote>
   </details>

3. **The number of values a function can return at a time?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 73], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912], [NPCBL (Software) 2023 NPU PreliAna 297], [NPU PreliAna clouditorg exam]*  
   a) 1  
   b) 2  
   c) 0  
   d) more than 2

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 1।** C-তে একটি function `return` দিয়ে একবারে একটি মানই ফেরত দিতে পারে।

   **আগে বেসিকটা বুঝি**

   **Function** হলো একটি কাজের জন্য আলাদা করে লেখা code। তাকে input দিলে সে কাজ শেষে একটি ফল ফেরত দেয়। ফেরত দেওয়ার শব্দটি হলো **`return`**।

   ```c
   int square(int x) {
       return x * x;
   }
   ```

   নামের আগের `int` হলো **return type**। এটি বলে কোন ধরনের মান ফিরবে। জায়গাটিতে মাত্র একটি type লেখা যায়, তাই ফেরতও আসে একটি মান। `int r = square(5);` লিখলে `r` পায় 25।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `return` চললেই function সেখানে শেষ হয়ে যায়।
   - ধাপ ২: তাই পরপর দুটি `return` লিখলেও দ্বিতীয়টিতে পৌঁছানো যায় না।
   - ধাপ ৩: `return a, b;` লিখলেও দুটি মান যায় না। Comma operator শুধু শেষেরটি, অর্থাৎ `b` ফেরত দেয়।

   তাই একবারে সর্বোচ্চ **1টি** মান।

   বেশি ফল দরকার হলে একটি `struct`-এ সব মান ভরে সেটি ফেরত দেওয়া হয়। তখনও ফেরত যায় একটিই জিনিস:

   ```c
   struct Pair { int q, r; };
   struct Pair divide(int a, int b) {
       struct Pair p = { a / b, a % b };   /* ভাগফল ও ভাগশেষ একসাথে */
       return p;
   }
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (b) আর (d): এক `return`-এ দুই বা তার বেশি আলাদা মান পাঠানো যায় না।
   - (c) 0: `void` function কিছু ফেরত দেয় না, সেটা ঠিক। কিন্তু প্রশ্ন হলো কতটি ফেরত দিতে **পারে**, আর তা 1।

   **পরীক্ষার জন্য মনে রাখুন**

   - `void` return type মানে কোনো মান ফেরত আসবে না।
   - একটি function-এ অনেক `return` থাকতে পারে (যেমন if/else-এ), কিন্তু প্রতি call-এ চলে একটি।
   - একাধিক ফল পাওয়ার উপায়: pointer parameter, `struct`, array বা global variable।
   - পুরোনো C (C89)-তে return type না লিখলে `int` ধরা হতো। C99 থেকে type লেখা বাধ্যতামূলক।

   </blockquote>
   </details>

4. **Which of the following do not return any value?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 53 (ET: N/A)]*  
   (ক) Constructor function  
   (খ) Friend function  
   (গ) In line Function  
   (ঘ) Member Functions

   answer: ক — Constructor function  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Constructor function।** Constructor-এর কোনো return type নেই, এমনকি `void`-ও নয়, তাই এটি কোনো মান ফেরত দেয় না।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি C++-এর class নিয়ে। দুটি শব্দ আগে জানি:

   - **class** হলো একটি নকশা, যেমন বাক্সের নকশা `Box`।
   - **object** হলো সেই নকশা থেকে বানানো আসল জিনিস, যেমন `Box b;` লিখলে `b`।

   Object তৈরি হওয়ার মুহূর্তে তার ভেতরের variable-গুলোতে শুরুর মান বসাতে হয়। এই কাজটি যে function নিজে থেকে করে, সেটিই **constructor**। চেনার উপায়: এর নাম আর class-এর নাম একই।

   ```cpp
   class Box {
       int w;
   public:
       Box() { w = 0; }             // constructor, return type নেই
       int getW() { return w; }     // সাধারণ member function, int ফেরত দেয়
   };
   ```

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: উপরে `getW()`-এর আগে `int` আছে, কিন্তু `Box()`-এর আগে কিছুই নেই।
   - ধাপ ২: Constructor-কে আমরা নিজেরা call করি না। `Box b;` লিখলেই C++ তাকে চালায়।
   - ধাপ ৩: এর কাজ শুধু object-টি প্রস্তুত করা, ফল ফেরত দেওয়া নয়। ভেতরে `return 5;` লিখলে compile error হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) **Friend function** class-এর বাইরের function, যাকে class-এর private অংশ দেখার অনুমতি দেওয়া হয়েছে। এটি মান ফেরত দিতে পারে।
   - (গ) **Inline function**-এ compiler-কে অনুরোধ করা হয়, call করার জায়গায় function-এর code-টাই বসিয়ে দাও। এটিও মান ফেরত দিতে পারে।
   - (ঘ) **Member function** class-এর ভেতরের সাধারণ function, যেমন `getW()`। মান ফেরত দিতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Constructor | Destructor |
   |---|---|---|
   | নাম | `Box()` | `~Box()` |
   | কখন চলে | object তৈরি হলে | object শেষ হলে |
   | Return type | নেই | নেই |
   | Parameter | থাকতে পারে | থাকে না |
   | Overload | করা যায় | করা যায় না |
   | `virtual` | হতে পারে না | হতে পারে |

   - Constructor-এর ধরন: default, parameterized, copy (C++11 থেকে move-ও)।
   - আপনি কোনো constructor না লিখলে compiler নিজে একটি default constructor দেয়।

   </blockquote>
   </details>

5. **Assuming an int is of 4 bytes, What is the size of “int array[15]”?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 55 (ET: N/A)]*  
   (ক) 15  
   (খ) 19  
   (গ) 11  
   (ঘ) 60

   answer: ঘ — 60  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) 60।** 15টি ঘর, প্রতিটিতে 4 byte, তাই মোট 60 byte।

   **আগে বেসিকটা বুঝি**

   `int array[15]` লেখাটির তিনটি অংশ:

   - `int` = প্রতিটি ঘরে একটি পূর্ণসংখ্যা থাকবে
   - `array` = নাম
   - `15` = মোট ঘরের সংখ্যা

   **Byte** হলো memory-র মাপ। প্রশ্নে বলা আছে একটি `int` 4 byte জায়গা নেয়। প্রশ্নের "size" মানে পুরো array কত byte জায়গা নেয়, কয়টি ঘর আছে তা নয়।

   Array-র ঘরগুলো memory-তে গায়ে গায়ে বসে, মাঝে ফাঁকা থাকে না। তাই সব ঘরের জায়গা শুধু যোগ করলেই মোট পাওয়া যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 1টি ঘর = 4 byte, 2টি ঘর = 8 byte, 3টি ঘর = 12 byte।
   - ধাপ ২: অর্থাৎ মোট size = ঘরের সংখ্যা × একটি ঘরের size।
   - ধাপ ৩: 15 × 4 = **60 byte**।

   Program-এ একই জিনিস দেখতে `sizeof` লাগে:

   ```c
   int array[15];
   printf("%zu", sizeof(array));      /* 60 */
   printf("%zu", sizeof(array[0]));   /* 4  */
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 15 হলো ঘরের সংখ্যা, byte-এর সংখ্যা নয়।
   - (খ) 19 আসে 15 + 4 করলে। এখানে গুণ হবে, যোগ নয়।
   - (গ) 11 আসে 15 − 4 করলে, যার কোনো অর্থ নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - ঘরের সংখ্যা = `sizeof(arr) / sizeof(arr[0])`। এখানে 60 / 4 = 15।
   - Function-এর parameter হিসেবে array নিলে এই সূত্র চলে না। সেখানে `arr` শুধু একটি pointer, তার size 4 বা 8 byte।
   - প্রচলিত size: `char` 1, `short` 2, `int` 4, `float` 4, `double` 8, `long long` 8 byte।
   - 2D array: `int a[3][4]` = 3 × 4 × 4 = 48 byte।
   - `sizeof` একটি operator, function নয়।

   </blockquote>
   </details>

6. **In C++, The library function exit() causes an exit from-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 57 (ET: N/A)]*  
   (ক) a block of statements  
   (খ) a loop in which it occurs  
   (গ) a function in which it occurs  
   (ঘ) a program in which it occurs

   answer: ঘ — a program in which it occurs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) a program in which it occurs।** `exit()` যেখান থেকেই ডাকুন, পুরো program সেখানেই শেষ হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   একটি program-কে একটার ভেতরে আরেকটা বাক্স ভাবুন। সবচেয়ে বাইরে **program**, তার ভেতরে **function**, তার ভেতরে **loop** (যে code বারবার চলে)। আপনি loop-এর ভেতরে থাকলে কতটুকু বাইরে যেতে চান, তার জন্য আলাদা আলাদা নির্দেশ আছে।

   ![program-এর ভেতরে function, তার ভেতরে loop; break loop থেকে, return function থেকে, exit() পুরো program থেকে বের করে](images/c-programming-exit-return-break-0102.svg)
   *লাল তীরটি দেখুন: exit() সবচেয়ে বাইরের বাক্স থেকেও বের করে দেয়।*

   **এবার প্রশ্নটা সমাধান করি**

   ```cpp
   #include <cstdlib>
   void check(int x) {
       if (x < 0) exit(1);   // program এখানেই শেষ
   }
   ```

   - ধাপ ১: `exit()` একটি **library function**, মানে আগে থেকে তৈরি। C++-এ এটি থাকে `<cstdlib>`-এ, C-তে `<stdlib.h>`-এ।
   - ধাপ ২: `check()`-এর ভেতরে `exit(1)` চললে শুধু `check()` নয়, `main()`-এর বাকি কাজও আর চলে না।
   - ধাপ ৩: অর্থাৎ বের হওয়া হয় **পুরো program** থেকে।

   Bracket-এর সংখ্যাটি operating system-কে জানায় program কীভাবে শেষ হলো: 0 মানে ঠিকঠাক, অন্য সংখ্যা সাধারণত সমস্যা বোঝায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) একটি block শেষ হয় তার `}`-এ পৌঁছালে।
   - (খ) Loop থেকে বের হতে লাগে `break`।
   - (গ) Function থেকে বের হতে লাগে `return`।

   **পরীক্ষার জন্য মনে রাখুন**

   | নির্দেশ | কী শেষ হয় |
   |---|---|
   | `continue` | loop-এর শুধু এই বারের পাক |
   | `break` | সবচেয়ে কাছের loop বা `switch` |
   | `return` | বর্তমান function |
   | `exit()` | পুরো program, গুছিয়ে |
   | `abort()` | পুরো program, না গুছিয়ে (অস্বাভাবিক সমাপ্তি) |

   - "গুছিয়ে" মানে: `exit()` আগে `atexit()`-এ জমা রাখা function চালায়, buffer-এ আটকে থাকা output লিখে দেয়, খোলা file বন্ধ করে।
   - `main()`-এর ভেতরে `return 0;` আর `exit(0);` কার্যত একই কাজ করে।

   </blockquote>
   </details>

7. **Which of the following is correct to initialize arrays in C?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 83 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 940]*  
   a. int array = (1, 2, 3, 4, 5)  
   b. int array = {1, 2, 3, 4, 5}  
   c. int array() = (1, 2, 3, 4, 5)  
   d. int array[5] = {1, 2, 3, 4, 5}

   answer: d — int array[5] = {1, 2, 3, 4, 5}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) int array[5] = {1, 2, 3, 4, 5}।** Array-তে ঘরের সংখ্যা লেখা হয় `[ ]`-এ, আর মানগুলো `{ }`-এ। এ দুটোই ঠিক আছে শুধু (d)-তে।

   **আগে বেসিকটা বুঝি**

   **Initialize** করা মানে array বানানোর সময়ই ঘরগুলোতে মান বসিয়ে দেওয়া। লেখার নিয়ম:

   ```c
   int array[5] = {1, 2, 3, 4, 5};
   ```

   - `int` = প্রতিটি ঘরে পূর্ণসংখ্যা
   - `array` = নাম
   - `[5]` = 5টি ঘর। এই square bracket-ই compiler-কে বলে "এটি একটি array"
   - `{1, 2, 3, 4, 5}` = মানগুলো, প্রথম ঘর থেকে একে একে বসে

   | Index | 0 | 1 | 2 | 3 | 4 |
   |---|---|---|---|---|---|
   | মান | 1 | 2 | 3 | 4 | 5 |

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি option-এ দুটি জিনিস মিলাই:

   | Option | নামের পরে `[ ]`? | মান `{ }`-এ? |
   |---|---|---|
   | a | না | না, `( )` |
   | b | না | হ্যাঁ |
   | c | না, `( )` | না, `( )` |
   | **d** | **হ্যাঁ** | **হ্যাঁ** |

   দুটোতেই "হ্যাঁ" শুধু **d**-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `[ ]` নেই, তাই `array` একটি সাধারণ `int`। `( )`-এর ভেতরে comma দিলে শেষ মানটি নেওয়া হয়, তাই এতে জমা হয় শুধু 5।
   - (b) এটিও একটি মাত্র `int`। এক ঘরে পাঁচটি মান দেওয়া C-র নিয়মে ভুল।
   - (c) নামের পরে `( )` দিলে সেটি function বোঝায়, array নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - মান দেওয়া থাকলে সংখ্যাটি ছাড়া যায়: `int a[] = {1, 2, 3};` নিজে থেকে 3 ঘরের হয়।
   - কম মান দিলে বাকি ঘরে 0: `int a[5] = {1, 2};` মানে 1, 2, 0, 0, 0।
   - ঘরের চেয়ে বেশি মান দেওয়া ভুল।
   - `int a[5] = {[2] = 7};` শুধু index 2-তে 7 বসায়, বাকি 0 (C99 থেকে)।
   - `char s[] = "hi";` 3 ঘরের: `h`, `i`, `\0`।
   - মান না দিলে local array-তে garbage থাকে, global বা `static` array-তে 0।

   </blockquote>
   </details>

8. **What is the access methodology in array?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 83 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 940]*  
   a. Sequential  
   b. Random  
   c. Rational  
   d. Stochastic

   answer: b — Random  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Random।** Array-র যেকোনো ঘরে সরাসরি যাওয়া যায়, আগের ঘরগুলো পার হতে হয় না।

   **আগে বেসিকটা বুঝি**

   **Access** মানে data-র কাছে গিয়ে তা পড়া বা বদলানো। যাওয়ার ধরন মূলত দুটি:

   - **Sequential access:** শুরু থেকে একটির পর একটি পার হয়ে যেতে হয়, পুরোনো ক্যাসেটের ফিতার মতো।
   - **Random access:** যেটি চাই সরাসরি সেখানে যাওয়া যায়, বইয়ের পৃষ্ঠা নম্বর ধরে খোলার মতো।

   এখানে "random" মানে এলোমেলো নয়, বরং "ইচ্ছামতো যেকোনোটি"।

   ![Array-তে এক লাফে a[4]; linked list-এ পঞ্চমটিতে যেতে চারটি ধাপ](images/c-programming-random-vs-sequential-0104.svg)
   *সবুজ তীর এক লাফে পৌঁছায়, লাল তীরগুলোকে একে একে যেতে হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   Array এক লাফে যায় কীভাবে? কারণ ঘরগুলো পাশাপাশি আর সবার মাপ সমান। তাই ঠিকানা হিসাব করা যায়:

   - ধাপ ১: ধরুন `int a[6]` শুরু হয়েছে 2000 ঠিকানায়, প্রতিটি `int` 4 byte।
   - ধাপ ২: `a[4]` শুরু থেকে 4 ঘর দূরে, মানে 4 × 4 = 16 byte দূরে।
   - ধাপ ৩: ঠিকানা = 2000 + 16 = 2016। মাঝের ঘরগুলো ছুঁতেই হয়নি।

   `a[0]` হোক বা `a[5]`, একই এক হিসাব। তাই সময়ও সমান, যাকে লেখা হয় O(1)। এটিই **random access**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Sequential access linked list বা tape-এর বৈশিষ্ট্য। Array-ও চাইলে একে একে পড়া যায়, তবে তার নিজস্ব সুবিধা হলো random access।
   - (c) "Rational" নামে কোনো access পদ্ধতি নেই।
   - (d) "Stochastic" মানে সম্ভাবনানির্ভর, পরিসংখ্যানের শব্দ।

   **পরীক্ষার জন্য মনে রাখুন**

   | Structure | Access | i-তম element পেতে সময় |
   |---|---|---|
   | Array | random (direct) | O(1) |
   | Linked list | sequential | O(n) |
   | Stack | শুধু উপরেরটি (LIFO) | উপরেরটি O(1) |
   | Queue | সামনে ও পেছনে (FIFO) | সামনেরটি O(1) |

   - `a[i]`-এর ঠিকানা = base address + i × element-এর size।
   - Array-র দুর্বলতা: মাঝে insert বা delete করলে বাকি ঘর সরাতে হয়, সময় O(n)।
   - RAM = Random Access Memory, নামটি এসেছে এই একই ধারণা থেকে।

   </blockquote>
   </details>

9. **An n*n array v is defined as follows: v[i, j]=i-j for all i, j; 1<=i<=n, 1<=j<=n, the sum of the element of array v is** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 74], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1016], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 943], [NPU PreliAna 100]*  
   A) 0  
   B) n-1  
   C) n^2-3n+2  
   D) n^2(n+1)/2

   answer: A — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 0।** প্রতিটি positive মানের জন্য ঠিক সমান একটি negative মান আছে, তাই সব কাটাকাটি হয়ে যোগফল 0।

   **আগে বেসিকটা বুঝি**

   - **n*n array** মানে n টি row আর n টি column-এর একটি ছক।
   - `v[i, j]` হলো i নম্বর row আর j নম্বর column-এর ঘর। এখানে i আর j দুটোই 1 থেকে n পর্যন্ত।
   - `v[i, j] = i - j` মানে প্রতিটি ঘরের মান = row নম্বর − column নম্বর।

   n অজানা থাকলে বুঝতে কষ্ট হয়। তাই n = 3 ধরে ছকটি বানাই:

   | | j=1 | j=2 | j=3 |
   |---|---|---|---|
   | **i=1** | 1−1 = 0 | 1−2 = −1 | 1−3 = −2 |
   | **i=2** | 2−1 = 1 | 2−2 = 0 | 2−3 = −1 |
   | **i=3** | 3−1 = 2 | 3−2 = 1 | 3−3 = 0 |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কোনাকুনি ঘরগুলোতে (i = j) মান 0।
   - ধাপ ২: `v[1,2]` = −1 আর `v[2,1]` = 1, যোগফল 0। `v[1,3]` = −2 আর `v[3,1]` = 2, যোগফল 0। `v[2,3]` = −1 আর `v[3,2]` = 1, যোগফল 0।
   - ধাপ ৩: কারণটা সব n-এর জন্যই খাটে। i আর j অদলবদল করলে $i-j$ হয়ে যায় $j-i$, অর্থাৎ শুধু চিহ্ন বদলায়। তাই মোট যোগফল **0**।

   সূত্র দিয়েও মেলাই। প্রতিটি i আসে n টি column-এ, প্রতিটি j আসে n টি row-তে:

   $$\sum_{i=1}^{n}\sum_{j=1}^{n}(i-j) = n\cdot\frac{n(n+1)}{2} - n\cdot\frac{n(n+1)}{2} = 0$$

   **বাকি অপশনগুলো কেন ভুল**

   - (B) n − 1: n = 3 হলে 2 হয়, অথচ আসল যোগফল 0।
   - (C) n² − 3n + 2: n = 3 হলে 9 − 9 + 2 = 2, এটিও মেলে না।
   - (D) n²(n+1)/2 হলো শুধু i-গুলোর যোগফল। j বাদ দিতে ভুলে গেলে এটি আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   - এমন MCQ-তে n = 2 বা 3 বসিয়ে option মেলানো সবচেয়ে দ্রুত উপায়। তবে n = 1 বা 2 নিলে (B) বা (C)-ও 0 দিতে পারে, তাই 3 নেওয়া নিরাপদ।
   - যে matrix-এ $v[j,i] = -v[i,j]$, তাকে **skew-symmetric** বলে। এর কোনাকুনি ঘর সব 0, মোট যোগফলও 0।
   - **Symmetric** matrix-এ $v[j,i] = v[i,j]$, যেমন $v[i,j] = i + j$।
   - $1 + 2 + \dots + n = \frac{n(n+1)}{2}$।

   </blockquote>
   </details>

10. **When you pass array as an argument to a function, which actually gets passed?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 191 (ET: N/A)]*  
   (a) Base address of the array  
   (b) The first element of the array  
   (c) Address of the first element of the array  
   (d) Address of the last element of the array

   answer: a — Base address of the array  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Base address of the array।** Function-এ পুরো array যায় না, যায় শুধু array কোথায় শুরু হয়েছে সেই ঠিকানা।

   **আগে বেসিকটা বুঝি**

   - **Argument** মানে function-কে call করার সময় bracket-এ যা দিই। `show(a, 5)`-এ argument দুটি: `a` আর `5`।
   - Memory-র প্রতিটি ঘরের একটি ঠিকানা (address) থাকে। Array-র শুরুর ঠিকানাকে বলে **base address**।
   - যে variable ঠিকানা রাখে, তার নাম **pointer**।

   Array অনেক বড় হতে পারে। প্রতিবার সব মান copy করলে সময় আর জায়গা দুটোই নষ্ট হতো। C তাই শুধু শুরুর ঠিকানাটি দেয়, বন্ধুকে পুরো বাড়ি না পাঠিয়ে বাড়ির ঠিকানা পাঠানোর মতো।

   ![a[5]-এর পাঁচটি ঘর 2000 থেকে শুরু; show() function-এর arr-এ শুধু 2000 ঠিকানাটি আছে](images/c-programming-array-base-address-0106.svg)
   *নিচের হলুদ ঘরটি দেখুন: function পায় শুধু 2000, পাঁচটি মান নয়।*

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   void show(int arr[], int n);   /* int *arr লিখলেও একই */

   int a[5] = {1, 2, 3, 4, 5};
   show(a, 5);
   ```

   - ধাপ ১: Argument হিসেবে শুধু নাম `a` লিখলে C সেটিকে প্রথম element-এর ঠিকানায় বদলে নেয়। এর নাম **array decay**।
   - ধাপ ২: ছবির হিসাবে সেই ঠিকানা 2000। `arr`-এ এটিই জমা হয়।
   - ধাপ ৩: 2000 হলো পুরো array-র শুরু, অর্থাৎ **base address**।

   ফল: function-এর ভেতরে `arr[0] = 99;` লিখলে আসল `a[0]`-ই বদলে যায়, কারণ দুজন একই জায়গায় কাজ করছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) প্রথম element-এর **মান** (1) যায় না, যায় তার ঠিকানা।
   - (c) প্রথম element-এর ঠিকানা আর base address আসলে **একই** ঠিকানা, তাই কথাটি ভুল নয়। তবে প্রচলিত শব্দ "base address", আর answer key-ও (a)।
   - (d) শেষ element-এর ঠিকানা কখনো যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Function-এর ভেতরে `sizeof(arr)` দেয় pointer-এর size (4 বা 8 byte), array-র নয়। তাই ঘরের সংখ্যা আলাদা argument-এ দিতে হয়।
   - Function যাতে মান বদলাতে না পারে, সেজন্য লিখুন `const int arr[]`।
   - 2D array-তে প্রথম সংখ্যা বাদে বাকিগুলো লিখতেই হয়: `void f(int m[][4], int rows);`
   - সত্যিই পুরো array copy করে পাঠাতে চাইলে সেটিকে `struct`-এর ভেতরে রাখতে হয়।

   </blockquote>
   </details>

11. **int number [] = {10,20,30,40,50}; number[3] =?** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 240 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 NPU PreliAna 74]*  
   A) 10  
   B) 20  
   C) 30  
   D) 40

   answer: D — 40  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 40।** গোনা শুরু হয় 0 থেকে, তাই `number[3]` হলো চতুর্থ মান, অর্থাৎ 40।

   **আগে বেসিকটা বুঝি**

   `int number [] = {10,20,30,40,50};` লাইনটি একটি array বানায়:

   - `int` = মানগুলো পূর্ণসংখ্যা
   - `number` = array-র নাম
   - `[]` খালি = ঘর কয়টি তা লেখা হয়নি। Compiler মান গুনে নিজেই 5 ধরে নেয়।
   - `{...}` = পাঁচটি মান

   `number[3]`-এর 3 হলো **index**, অর্থাৎ ঘরের নম্বর। C-তে প্রথম ঘরের নম্বর 1 নয়, **0**।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি মানের নিচে 0 থেকে নম্বর বসাই:

   | মান | 10 | 20 | 30 | **40** | 50 |
   |---|---|---|---|---|---|
   | Index | 0 | 1 | 2 | **3** | 4 |

   - ধাপ ১: Index 3 খুঁজি।
   - ধাপ ২: তার উপরে আছে 40। তাই `number[3]` = **40**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 10 হলো `number[0]`, একদম প্রথমটি।
   - (B) 20 হলো `number[1]`।
   - (C) 30 হলো `number[2]`। 1 থেকে গোনা শুরু করলে এই ভুল উত্তর আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   - n ঘরের array-তে index 0 থেকে n − 1। এখানে শেষ মান `number[4]` = 50।
   - `number[5]` array-র বাইরে। C সাবধান করে না, কিন্তু ফল অনিশ্চিত।
   - `number[i]`, `*(number + i)` আর `i[number]` তিনটিই C-তে একই ঘর বোঝায়।
   - ঘরের সংখ্যা খালি রাখা যায় শুধু তখনই, যখন সাথে মান দেওয়া থাকে।

   </blockquote>
   </details>

12. **What is the maximum length of the array argv in the following code?** *[Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1025]*
   ```c
   #include <stdio.h>
   int main(int argc, char *argv[]) {
       return 0;
   }
   ```

   (a) 0  
   (b) 1  
   (c) Undefined  
   (d) -1

   answer: c — Undefined  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Undefined।** `argv`-তে কয়টি জিনিস থাকবে তা ঠিক হয় program চালানোর সময়, code দেখে বলা যায় না।

   **আগে বেসিকটা বুঝি**

   Program সাধারণত চালানো হয় command line থেকে, নাম লিখে। নামের পরে আরও কিছু শব্দ লেখা যায়, যেমন:

   ```
   ./prog hello 42
   ```

   এই বাড়তি শব্দগুলোকে বলে **command-line argument**। এগুলো `main()` পায় দুটি parameter-এ:

   - `argc` (argument count) = মোট কয়টি শব্দ, program-এর নামসহ
   - `argv` (argument vector) = শব্দগুলোর array। `char *argv[]` মানে এর প্রতিটি ঘরে একটি string-এর ঠিকানা থাকে।

   উপরের উদাহরণে `argc` = 3, আর `argv` এমন:

   | ঘর | ভেতরে |
   |---|---|
   | `argv[0]` | `"./prog"` (program-এর নাম) |
   | `argv[1]` | `"hello"` |
   | `argv[2]` | `"42"` |
   | `argv[3]` | `NULL` (তালিকা শেষের চিহ্ন) |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `char *argv[]`-এর `[]` খালি, তাই code-এ কোনো দৈর্ঘ্য লেখা নেই।
   - ধাপ ২: `./prog` লিখলে argument 1টি, `./prog a b c d` লিখলে 5টি। যিনি চালান, তাঁর উপর নির্ভর করে।
   - ধাপ ৩: C-র নিয়মে কোনো সর্বোচ্চ সংখ্যাও বেঁধে দেওয়া নেই। তাই maximum length এখানে **undefined**, মানে নির্ধারিত নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0: সাধারণত অন্তত program-এর নামটি থাকে।
   - (b) 1: বাড়তি কিছু না লিখলে 1টি হয়, কিন্তু সেটি সর্বোচ্চ নয়।
   - (d) −1: দৈর্ঘ্য কখনো negative হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `argv[0]` = program-এর নাম। প্রথম আসল argument `argv[1]`।
   - `argv[argc]` সবসময় `NULL`।
   - `char *argv[]` আর `char **argv` এখানে একই অর্থ দেয়।
   - Argument সব string হয়ে আসে। `"42"`-কে সংখ্যা বানাতে `atoi(argv[1])` বা `strtol()` লাগে।
   - বাস্তবে operating system পুরো command line-এর মোট মাপের একটি সীমা রাখে।

   </blockquote>
   </details>

13. **Two dimensional arrays are also called?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 234 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1031]*  
   A) table array  
   B) matrix array  
   C) both A and B  
   D) none of the above

   answer: C — both A and B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) both A and B।** 2D array দেখতে row আর column-এর ছকের মতো, তাই একে table-ও বলে, matrix-ও বলে।

   **আগে বেসিকটা বুঝি**

   সাধারণ (1D) array হলো এক সারি ঘর। **Two-dimensional (2D) array** হলো কয়েকটি সারি একটির নিচে আরেকটি, মানে array-র array। এর জন্য দুটি সংখ্যা লাগে:

   ```c
   int marks[3][4];     /* 3টি row, 4টি column, মোট 12টি ঘর */
   marks[1][2] = 75;    /* row 1, column 2 */
   ```

   ![3টি row ও 4টি column-এর ছক; marks[1][2] ঘরে 75](images/c-programming-2d-array-grid-0109.svg)
   *আগে row ধরে নামুন, তারপর column ধরে ডানে যান।*

   **মনে রাখার সহজ উপায়**

   একই ছক, দুই জায়গায় দুই নাম:

   - খাতা বা spreadsheet-এ row আর column-এর ছককে বলি **table**। সেখান থেকে "table array"।
   - গণিতে সংখ্যার এমন ছককে বলি **matrix**। সেখান থেকে "matrix array"।

   দুটি নামই ঠিক, তাই উত্তর **both A and B**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) নামটি ঠিক, কিন্তু শুধু এটি বাছলে matrix নামটি বাদ পড়ে।
   - (B) একই কারণে অসম্পূর্ণ, table নামটি বাদ পড়ে।
   - (D) দুটি নামই চালু আছে, তাই "none" হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `a[m][n]`-এ মোট ঘর = m × n, মোট byte = m × n × একটি element-এর size।
   - C মানগুলো রাখে **row-major order**-এ: আগে পুরো row 0, তারপর row 1।
   - `a[i][j]`-এর ঠিকানা = base + (i × n + j) × element-এর size। এখানে n হলো column-এর সংখ্যা।
   - Fortran আর MATLAB রাখে column-major order-এ, মানে column ধরে ধরে।
   - মান দেওয়া থাকলে প্রথম সংখ্যাটি (row) খালি রাখা যায়, দ্বিতীয়টি যায় না: `int a[][3] = {{1,2,3},{4,5,6}};`

   </blockquote>
   </details>

14. **The smallest element of array index is called it-** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 235 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1031], [NPU PreliAna 126]*  
   A) Lower Bound  
   B) Upper Bound  
   C) Range  
   D) Extraction

   answer: A — Lower Bound  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Lower Bound।** Array-র index যেখান থেকে শুরু হয়, মানে সবচেয়ে ছোট index, তার নাম lower bound।

   **আগে বেসিকটা বুঝি**

   Array-র প্রতিটি ঘরের একটি নম্বর আছে, সেটিই **index**। **Bound** মানে সীমা। Index-এর দুই মাথায় দুটি সীমা:

   - **Lower bound (LB)** = সবচেয়ে ছোট index
   - **Upper bound (UB)** = সবচেয়ে বড় index

   C-র `int a[5]`-এ দেখি:

   | a[0] | a[1] | a[2] | a[3] | a[4] |
   |---|---|---|---|---|
   | **LB = 0** | | | | **UB = 4** |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "smallest element of array index" মানে index-গুলোর মধ্যে সবচেয়ে ছোটটি। Array-র সবচেয়ে ছোট **মান** নয়।
   - ধাপ ২: ছোট দিকের সীমা = lower bound। তাই উত্তর **Lower Bound**।

   LB সবসময় 0 হয় না। Pascal-এ নিজে ঠিক করা যায়, যেমন `array[5..15]`-এ LB = 5, UB = 15। এতে ঘর কয়টি? 5 আর 15 দুটোই ধরতে হবে, তাই 15 − 5 + 1 = 11টি।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Upper Bound হলো সবচেয়ে **বড়** index।
   - (C) Range বলতে LB থেকে UB পর্যন্ত পুরো বিস্তার বোঝায়, একটি index নয়।
   - (D) Extraction মানে কিছু বের করে আনা। Array-র সীমার সাথে এর সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Element-এর সংখ্যা (length) = UB − LB + 1। শেষের +1 ভুলবেন না।
   - `A[k]`-এর ঠিকানা = base address + w × (k − LB)। এখানে w = একটি element-এর size।
   - C ও Java-তে LB = 0, আর n ঘরের array-তে UB = n − 1।
   - সীমার বাইরে গেলে Java `ArrayIndexOutOfBoundsException` দেয়, C কিছুই পরীক্ষা করে না।

   </blockquote>
   </details>

15. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT) 2018 CMPCT 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1027], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 314]*  
   A) Dynamic  
   B) const  
   C) a and b  
   D) none of the mentioned

   answer: B — const  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) const।** যোগ-বিয়োগে vector দুটি শুধু পড়তে হয়, বদলাতে হয় না। তাই এদের `const` reference হিসেবে নেওয়া হয়।

   **আগে বেসিকটা বুঝি**

   - **vector** হলো C++-এর এমন array, যার মাপ দরকারমতো বাড়ে-কমে।
   - **Vector arithmetic** মানে দুটি vector-এর একই অবস্থানের মান যোগ বা বিয়োগ করা। যেমন {1, 2} + {3, 4} = {4, 6}।
   - **Reference** (`&`) হলো আগে থেকে থাকা কোনো object-এর আরেকটি নাম। Reference দিয়ে নিলে function আসল জিনিসটিই ব্যবহার করে, copy বানায় না।
   - **`const`** মানে "বদলানো যাবে না"।

   **এবার প্রশ্নটা সমাধান করি**

   ```cpp
   vector<int> add(const vector<int>& a, const vector<int>& b) {
       vector<int> c(a.size());
       for (size_t i = 0; i < a.size(); i++)
           c[i] = a[i] + b[i];      // a, b শুধু পড়া হচ্ছে
       return c;
   }
   ```

   - ধাপ ১: লাখ মানের vector copy করলে অনেক সময় লাগে। `&` দিলে copy হয় না।
   - ধাপ ২: কিন্তু `&` দিলে function ভুল করে আসল vector বদলে ফেলতে পারে। `c = a + b` করতে গিয়ে `a` বদলে গেলে সেটি মারাত্মক ভুল।
   - ধাপ ৩: সামনে `const` বসালে বদলানোর চেষ্টা করলেই compile error হয়। তাই দ্রুতও হলো, নিরাপদও হলো। দরকার **const** reference।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) "Dynamic reference" বলে C++-এ কিছু নেই। Dynamic শব্দটি আসে `new` দিয়ে memory নেওয়ার প্রসঙ্গে।
   - (C) A ভুল, তাই "a and b" হতে পারে না।
   - (D) `const` সঠিক, তাই "none" নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | কীভাবে নেওয়া | Copy হয়? | আসলটি বদলানো যায়? |
   |---|---|---|
   | `T x` (by value) | হ্যাঁ | না |
   | `T& x` (by reference) | না | হ্যাঁ |
   | `const T& x` | না | না |
   | `T* x` (pointer) | শুধু ঠিকানা | হ্যাঁ, `*x` দিয়ে |

   - বড় object শুধু পড়তে হলে `const T&`, আসলটি বদলাতে হলে `T&`।
   - `std::vector`-এ `const_reference` নামে একটি type-ও আছে, যা দিয়ে element শুধু পড়া যায়।

   </blockquote>
   </details>

16. **What is the length of character pointer in below code?** *[ICB Assistant Programmer 2017 NPU PreliAna 75], [NPU PreliAna clouditorg exam]*  
   ```c
   char *str = "Hello"; printf("%d",strlen(str));
   ```

   (a) 3  
   (b) 5  
   (c) 2  
   (d) undefined

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 5।** `strlen()` গোনে string-এ কয়টি অক্ষর আছে, আর "Hello"-তে আছে 5টি।

   **আগে বেসিকটা বুঝি**

   - **String** হলো অক্ষরের সারি। C প্রতিটি string-এর শেষে নিজে থেকে একটি বিশেষ চিহ্ন `'\0'` বসায়। এর নাম **null character**, কাজ হলো "string এখানে শেষ" জানানো।
   - `char *str = "Hello";` মানে `str` একটি **pointer**। এতে "Hello" লেখাটি নেই, আছে প্রথম অক্ষর `H`-এর ঠিকানা।
   - **`strlen()`** ওই ঠিকানা থেকে শুরু করে `'\0'` পাওয়া পর্যন্ত অক্ষর গোনে। `'\0'`-কে নিজে গোনে না।

   ![str দেখাচ্ছে H-কে; H e l l o এই 5টি ঘর strlen গোনে, \0 সহ 6টি ঘর sizeof গোনে](images/c-programming-strlen-hello-0112.svg)
   *নীল দাগটি দেখুন: strlen থামে `\0`-এর ঠিক আগে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `str` থেকে শুরু: `H` (1), `e` (2), `l` (3), `l` (4), `o` (5)।
   - ধাপ ২: পরের ঘরে `'\0'`, তাই গোনা শেষ।
   - ধাপ ৩: `strlen(str)` = 5, আর `printf` সেটিই ছাপে: **5**।

   প্রশ্নে "length of character pointer" লেখা থাকলেও code মাপছে string-এর দৈর্ঘ্য, pointer-এর নিজের মাপ নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3 আর (c) 2: "Hello"-র অক্ষরসংখ্যার সাথে মেলে না। দুটি `l`-কেই আলাদা করে গুনতে হয়।
   - (d) undefined: string-টির শেষে `'\0'` ঠিকমতো আছে, তাই দৈর্ঘ্য নিশ্চিত। `'\0'` না থাকলে ফল অনিশ্চিত হতো।

   **পরীক্ষার জন্য মনে রাখুন**

   | লেখা | মান | কেন |
   |---|---|---|
   | `strlen("Hello")` | 5 | `'\0'` বাদে |
   | `sizeof("Hello")` | 6 | `'\0'` সহ |
   | `char s[] = "Hello"; sizeof(s)` | 6 | পুরো array |
   | `char *p = "Hello"; sizeof(p)` | 8 (64-bit) বা 4 (32-bit) | pointer-এর নিজের মাপ |

   - `strlen()` আছে `<string.h>`-এ।
   - `strlen()`-এর return type `size_t`, তাই নিখুঁত format specifier `%zu`।

   </blockquote>
   </details>

17. **In C, if you pass an array as an argument to a function, what actually gets passed?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 271 (ET: N/A)], [NPU PreliAna 723]*  
   a. Value of elements in array  
   b. First element of the array  
   c. Base address of the array  
   d. Address of the last element of the array

   answer: c — Base address of the array  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Base address of the array।** C পুরো array copy করে না, শুধু array-র শুরুর ঠিকানাটি function-কে দেয়।

   **আগে বেসিকটা বুঝি**

   Array-র মানগুলো memory-তে পাশাপাশি থাকে, আর প্রতিটির একটি ঠিকানা আছে। যেমন `int arr[3] = {1, 2, 3};` যদি 1000 থেকে শুরু হয়:

   | Element | `arr[0]` | `arr[1]` | `arr[2]` |
   |---|---|---|---|
   | মান | 1 | 2 | 3 |
   | ঠিকানা | **1000** | 1004 | 1008 |

   প্রথম ঘরের ঠিকানা 1000-ই হলো পুরো array-র **base address**। শুরুটা জানলেই বাকি ঘর বের করা যায়, কারণ প্রতিটি ঘর 4 byte পরপর।

   **এবার প্রশ্নটা সমাধান করি**

   নিচের code দিয়ে নিজেই প্রমাণ দেখুন:

   ```c
   void f(int a[], int n) { a[0] = 99; }

   int main(void) {
       int arr[3] = {1, 2, 3};
       f(arr, 3);
       printf("%d", arr[0]);   /* 99 */
       return 0;
   }
   ```

   - ধাপ ১: `f(arr, 3)`-তে `arr` লেখা মানে `&arr[0]`, অর্থাৎ 1000।
   - ধাপ ২: `f`-এর `a` সেই 1000 পায়। `int a[]` লেখা থাকলেও এটি আসলে একটি pointer, মানে ঠিকানা রাখার variable।
   - ধাপ ৩: `a[0] = 99` সরাসরি 1000 ঠিকানায় লেখে, তাই `main()`-এর `arr[0]` বদলে 99 হয়।

   মানগুলো copy হয়ে গেলে `arr[0]` 1-ই থাকত। বদলে গেছে, মানে ভেতরে গেছে আসল জায়গার ঠিকানা: **base address**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) মানগুলো গেলে আসল array বদলাত না, উপরের পরীক্ষাতেই তা দেখা গেল।
   - (b) প্রথম element-এর মান নয়, তার ঠিকানা যায়।
   - (d) শেষ নয়, শুরুর ঠিকানা যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `arr` আর `&arr[0]` একই ঠিকানা দেয়।
   - Array পাঠানোকে অনেক বই "call by reference"-এর মতো আচরণ বলে, কারণ আসল array বদলানো যায়।
   - একটি সাধারণ `int` পাঠালে কিন্তু মানের copy যায় (call by value)।
   - Function-এর ভেতরে `sizeof(a)` হলো pointer-এর size। তাই দৈর্ঘ্য `n` আলাদা করে পাঠাতে হয়।

   </blockquote>
   </details>

18. **Which one is correct to declare and initialize an array in C?** *[49th Special BCS NPU PreliAna 52], [49th Special BCS NPU PreliAna 73], [49th Special BCS (Computer Science) NPU PreliAna 842]*  
   (a) int arr(5) = {1,2,3,4,5};  
   (b) int arr[5] = {1,2,3,4,5};  
   (c) int arr() = 1,2,3,4,5;  
   (d) Array arr(5) = {1,2,3,4,5};

   answer: b — int arr[5] = {1,2,3,4,5};  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) int arr[5] = {1,2,3,4,5};।** C-তে array-র মাপ বসে square bracket `[ ]`-এ, আর মানগুলো curly brace `{ }`-এ।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে দুটি কাজ একসাথে চাওয়া হয়েছে:

   - **Declare** করা = compiler-কে জানানো "এই নামে, এই ধরনের, এতগুলো ঘর লাগবে"।
   - **Initialize** করা = ঘরগুলোতে শুরুর মান বসানো।

   দুটি মিলিয়ে ছাঁচটি এমন:

   ```c
   type name[size] = {value1, value2, ...};
   ```

   C-তে তিন রকম bracket-এর তিনটি আলাদা কাজ:

   | Bracket | কাজ |
   |---|---|
   | `[ ]` | array-র মাপ বা index |
   | `{ }` | মানের তালিকা বা code block |
   | `( )` | function বা হিসাবের ক্রম |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নামের পরে `[ ]` আছে কোথায়? শুধু (b)-তে `arr[5]`।
   - ধাপ ২: মানগুলো `{ }`-এ আছে? হ্যাঁ, `{1,2,3,4,5}`।
   - ধাপ ৩: type C-র নিজস্ব? হ্যাঁ, `int`। শেষে semicolon-ও আছে।

   সব মিলে গেল, তাই উত্তর **(b)**। এতে `arr[0]` = 1, `arr[4]` = 5।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `arr(5)`: গোল bracket দেওয়ায় এটি array হয় না।
   - (c) `arr()` function বোঝায়, আর মানগুলোতে `{ }` নেই। এটি syntax error।
   - (d) `Array` নামে C-তে কোনো type নেই, আবার `( )`-ও ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - `int a[] = {1, 2, 3};` valid, মাপ নিজে থেকে 3 হয়।
   - `int a[5] = {1, 2};` মানে 1, 2, 0, 0, 0।
   - সব ঘর 0 করতে: `int a[5] = {0};`
   - `int a[2] = {1, 2, 3};` ভুল, কারণ ঘরের চেয়ে মান বেশি।
   - `a[5]`-এর শেষ element `a[4]`, `a[5]` নয়।

   </blockquote>
   </details>

## Operators & Expressions (17)

1. **Which operator is used for assignment in C/C++ programming language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [NPU PreliAna clouditorg exam]*  
    ক) =  
    খ) ==  
    গ) !=  
    ঘ) <=

   answer: ক — =  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) =।** একটি মাত্র সমান চিহ্ন ডান পাশের মানকে বাম পাশের variable-এ রাখে।

   **আগে বেসিকটা বুঝি**

   - **Operator** হলো যে চিহ্ন কোনো কাজ করায়।
   - **Assignment** মানে variable-এ মান রাখা। Variable-কে একটি বাক্স ভাবলে, assignment হলো বাক্সে জিনিস ঢোকানো।

   গণিতে `=` মানে "দুই পাশ সমান"। C-তে `=` মানে "ডান পাশের মানটি বাম পাশে রাখো"। এই পার্থক্যটাই আসল কথা।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   int x;
   x = 10;
   x = x + 5;
   ```

   - ধাপ ১: `x = 10;` চললে `x`-এ 10 বসে।
   - ধাপ ২: `x = x + 5;` গণিতে অসম্ভব, কিন্তু C-তে ঠিক। আগে ডান পাশ হিসাব হয়: 10 + 5 = 15।
   - ধাপ ৩: সেই 15 বসে `x`-এ। মান রাখার এই কাজটি করছে **`=`**।

   বাম পাশে এমন কিছু থাকতে হবে যেখানে মান রাখা যায়। তাই `10 = x;` লিখলে error।

   **বাকি অপশনগুলো কেন ভুল**

   বাকি তিনটি **তুলনা** করে, কিছু রাখে না। ফল দেয় 1 (সত্য) বা 0 (মিথ্যা):

   - (খ) `==` জিজ্ঞেস করে "দুটি কি সমান?"
   - (গ) `!=` জিজ্ঞেস করে "দুটি কি আলাদা?"
   - (ঘ) `<=` জিজ্ঞেস করে "বামেরটি কি ছোট বা সমান?"

   **পরীক্ষার জন্য মনে রাখুন**

   - সাধারণ ভুল: `if (x == 5)`-এর জায়গায় `if (x = 5)` লেখা। এতে তুলনা হয় না, x-এ 5 বসে যায় আর শর্ত সবসময় সত্য হয়।
   - সংক্ষিপ্ত রূপ: `x += 3` মানে `x = x + 3`। একইভাবে `-=`, `*=`, `/=`, `%=`, `&=`, `^=`, `<<=`, `>>=`।
   - Assignment চলে ডান থেকে বামে: `a = b = 5`-এ আগে b, তারপর a পায় 5।

   </blockquote>
   </details>

2. **What is the value of 5%2 in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 0  
    খ) 1  
    গ) 2  
    ঘ) 2.5

   answer: খ — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) 1।** `%` দেয় ভাগশেষ, আর 5-কে 2 দিয়ে ভাগ করলে 1 অবশিষ্ট থাকে।

   **আগে বেসিকটা বুঝি**

   C-তে `%` শতকরা চিহ্ন নয়। এর নাম **modulus operator**, কাজ হলো ভাগ করার পর যা বাকি থাকে (ভাগশেষ) তা দেওয়া।

   ভাবুন, 5টি আম 2 জনকে সমান ভাগে দেবেন। প্রত্যেকে পাবে 2টি, আর হাতে থাকবে 1টি। এখানে:

   - প্রত্যেকের ভাগ = 2, এটি দেয় `5 / 2`
   - হাতে বাকি = 1, এটি দেয় `5 % 2`

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 5-এর ভেতরে 2 পুরোপুরি যায় 2 বার: 2 × 2 = 4।
   - ধাপ ২: বাকি থাকে 5 − 4 = 1।
   - ধাপ ৩: তাই `5 % 2` = **1**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 0 হতো যদি 5 সংখ্যাটি 2 দিয়ে নিঃশেষে ভাগ যেত, যেমন `4 % 2`।
   - (গ) 2 হলো ভাগফল, অর্থাৎ `5 / 2`। `/` আর `%` গুলিয়ে ফেললে এটি আসে।
   - (ঘ) 2.5 হলো দশমিকসহ ভাগ, `5.0 / 2`। `%` কখনো দশমিক ফল দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `5 / 2` = 2, কারণ দুটি integer-এর ভাগে দশমিক অংশ বাদ যায়।
   - জোড় সংখ্যা চেনার উপায়: `n % 2 == 0`।
   - `%` শুধু integer-এ চলে। `5.5 % 2` দিলে compile error; দশমিকের জন্য `<math.h>`-এর `fmod()` আছে।
   - C99 থেকে ভাগশেষের চিহ্ন হয় বাম পাশের সংখ্যার মতো: `-5 % 2` = −1, `5 % -2` = 1।
   - `n % 10` দেয় n-এর শেষ অঙ্ক।
   - ডান পাশে 0 থাকলে (`5 % 0`) ফল অনির্ধারিত (undefined behaviour)।

   </blockquote>
   </details>

3. **Which C operator below has a right to left associativity?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 854]*  
   (a) \\*  
   (b) +  
   (c) ?  
   (d) =

   answer: d — =  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) =।** পাশাপাশি কয়েকটি `=` থাকলে সবচেয়ে ডানেরটি আগে কাজ করে।

   **আগে বেসিকটা বুঝি**

   একটি হিসাবে **একই স্তরের** দুটি operator পাশাপাশি থাকলে কোনটি আগে হবে? এই দিক ঠিক করার নিয়মের নাম **associativity**।

   - **Left to right:** বামেরটি আগে। যেমন `10 - 3 - 2` = `(10 - 3) - 2` = 5।
   - **Right to left:** ডানেরটি আগে।

   (স্তর আলাদা হলে, যেমন `+` আর `*`, তখন দেখা হয় precedence, associativity নয়।)

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন `c`-তে আছে 7, আর লেখা হলো `a = b = c;`

   | যদি | কীভাবে পড়া হয় | ফল |
   |---|---|---|
   | বাম থেকে ডান | `(a = b) = c` | আগে `a` পেত `b`-র পুরোনো মান, `b` 7 পেত না |
   | ডান থেকে বাম | `a = (b = c)` | আগে `b` = 7, তারপর `a` = 7 |

   - ধাপ ১: আমরা চাই `a` আর `b` দুটিই 7 হোক।
   - ধাপ ২: সেটি হয় শুধু ডান থেকে বামে গেলে। C-ও তা-ই করে।
   - ধাপ ৩: তাই right to left associativity আছে **`=`**-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `*` চলে বাম থেকে ডানে। ছাপায় এর আগে বাড়তি `\` চিহ্ন আছে, সেটি ধরবেন না।
   - (b) `+`-ও চলে বাম থেকে ডানে।
   - (c) `?` আসলে `?:` operator-এর অর্ধেক। পুরো `?:`-ও C-তে right to left, তাই option-টি পুরোপুরি ভুল বলা যায় না। তবে একা `?` কোনো operator নয়, আর answer key-তে আছে `=`।

   **পরীক্ষার জন্য মনে রাখুন**

   Right to left মাত্র তিন দলের:

   | দল | উদাহরণ |
   |---|---|
   | Unary (এক operand-এর): `!` `~` `++` `--` `*` `&` `sizeof` | `*p++`, `- -x` |
   | Conditional `?:` | `a ? b : c ? d : e` |
   | Assignment: `=` `+=` `-=` `*=` ... | `a = b = c` |

   - বাকি সব left to right: গুণ-ভাগ, যোগ-বিয়োগ, shift, তুলনা, bitwise, `&&`, comma।
   - মনে রাখার সূত্র: **U**nary, **C**onditional, **A**ssignment (UCA) ডান থেকে বামে।

   </blockquote>
   </details>

4. **What is the precedence of arithmetic operators (from highest to lowest)?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009]*  
   A) %, +, /, *, -  
   B) +, -, %, *, /  
   C) %, +, -, *, /  
   D) %, *, /, +, -

   answer: D — %, *, /, +, -  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) %, *, /, +, -।** গুণ, ভাগ আর ভাগশেষ আগে হয়, যোগ-বিয়োগ পরে। এই ক্রম মানে শুধু (D)।

   **আগে বেসিকটা বুঝি**

   - **Arithmetic operator** হলো হিসাবের পাঁচটি চিহ্ন: `+` যোগ, `-` বিয়োগ, `*` গুণ, `/` ভাগ, `%` ভাগশেষ।
   - **Precedence** হলো অগ্রাধিকার: এক লাইনে কয়েকটি operator থাকলে কে আগে কাজ করবে।

   স্কুলে শেখা "আগে গুণ-ভাগ, পরে যোগ-বিয়োগ" নিয়মটিই এখানে চলে। নতুন শুধু `%`, সেটি গুণ-ভাগের দলে।

   | স্তর | Operator |
   |---|---|
   | উপরের (আগে) | `*` `/` `%` |
   | নিচের (পরে) | `+` `-` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সঠিক option-এ প্রথম তিনটি হবে `%`, `*`, `/`, যেকোনো ক্রমে। কারণ এরা তিনজন সমান।
   - ধাপ ২: শেষ দুটি হবে `+`, `-`।
   - ধাপ ৩: মিলিয়ে দেখলে শুধু **(D)**-তে তা আছে।

   একটি উদাহরণ, `10 + 6 % 4 * 2`:

   - `%` আর `*` সমান স্তরের, তাই বাম থেকে ডানে: আগে `6 % 4` = 2
   - তারপর 2 * 2 = 4
   - সবশেষে 10 + 4 = 14

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `+` বসেছে `/` আর `*`-এর আগে।
   - (B) পুরো উল্টো, `+` আর `-` সবার আগে।
   - (C) `+` আর `-` বসেছে `*` আর `/`-এর আগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুই স্তরেই associativity বাম থেকে ডান।
   - Arithmetic-এর উপরে আছে `()` আর unary operator (`++`, `--`, unary `-`)।
   - Arithmetic-এর নিচে ক্রমে: তুলনা (`<`, `>`), সমতা (`==`), `&&`, logical OR, `?:`, সবশেষে assignment (`=`) আর comma।
   - C-তে ঘাত বা power-এর operator নেই। `^` হলো bitwise XOR, ঘাতের জন্য লাগে `pow()`।
   - সন্দেহ হলে bracket দিন: `(10 + 6) % 4`।

   </blockquote>
   </details>

5. **For a given integer, which of the following operators can be used to set and reset a particular bit respectively?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1013]*  
   A) | and &  
   B) && and ||  
   C) & and |  
   D) || and &&

   answer: A — | and &  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) | and &।** একটি bit-কে 1 করতে লাগে OR (`|`), আর 0 করতে লাগে AND (`&`)।

   **আগে বেসিকটা বুঝি**

   Computer-এ প্রতিটি integer থাকে 0 আর 1-এর সারি হিসেবে, যেমন 5 = `0101`। ডান দিক থেকে bit-গুলোর নম্বর 0, 1, 2, 3।

   - **Set** মানে একটি bit-কে **1** করা।
   - **Reset** (বা clear) মানে একটি bit-কে **0** করা।

   Bitwise operator প্রতিটি bit আলাদাভাবে মেলায়:

   | নিয়ম | মানে |
   |---|---|
   | b OR 1 = 1 | 1 দিয়ে OR করলে সবসময় 1 |
   | b OR 0 = b | 0 দিয়ে OR করলে বদলায় না |
   | b AND 0 = 0 | 0 দিয়ে AND করলে সবসময় 0 |
   | b AND 1 = b | 1 দিয়ে AND করলে বদলায় না |

   **এবার প্রশ্নটা সমাধান করি**

   শুধু একটি bit বদলাতে একটি সাহায্যকারী সংখ্যা লাগে, যার নাম **mask**। `1 << n` মানে 1-কে n ঘর বামে সরানো, তাই শুধু n নম্বর bit-এ 1 থাকে।

   ![5 = 0101-কে 0010 দিয়ে OR করে 0111 = 7; 7 = 0111-কে 1110 দিয়ে AND করে 0110 = 6](images/c-programming-bit-set-reset-0119.svg)
   *রঙিন ঘর উপর থেকে নিচে পড়ুন: বামে 0 হলো 1, ডানে 1 হলো 0।*

   - ধাপ ১ (set): mask-এ দরকারি bit 1, বাকি 0। OR করলে ওই bit 1 হয়, বাকিগুলো আগের মতো: `x = x | (1 << n);`
   - ধাপ ২ (reset): এবার mask উল্টো চাই, দরকারি bit 0 আর বাকি 1। `~` সব bit উল্টে দেয়। তারপর AND: `x = x & ~(1 << n);`
   - ধাপ ৩: প্রশ্নে "set and reset **respectively**", অর্থাৎ প্রথমে set-এর, পরে reset-এর operator। তাই **`|` and `&`**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) আর (D): `&&` ও `||` হলো logical operator। এরা পুরো সংখ্যাকে সত্য/মিথ্যা ধরে শুধু 1 বা 0 দেয়, আলাদা bit ছোঁয় না।
   - (C) operator দুটি ঠিক, কিন্তু ক্রম উল্টো।

   **পরীক্ষার জন্য মনে রাখুন**

   - Toggle (0 হলে 1, 1 হলে 0): `x ^ (1 << n)`।
   - n নম্বর bit দেখা: `(x >> n) & 1`।
   - `x & 1` হলে 1 মানে বিজোড়, 0 মানে জোড়।
   - `x & (x - 1)` সবচেয়ে ডানের 1-টিকে 0 করে। x > 0 হলে এর ফল 0 মানে x হলো 2-এর ঘাত (1, 2, 4, 8 ...)।

   </blockquote>
   </details>

6. **Let x be an integer which can take a value of 0 or 1. The statement if (x==0) x=1; else x=0; is equivalent to which of the following?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1013], [NPU PreliAna 63]*  
   A) x=1+x  
   B) x=1-x  
   C) x=x-1  
   D) x=1%x

   answer: B — x=1-x  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) x=1-x।** 1 থেকে x বিয়োগ করলে 0 হয়ে যায় 1, আর 1 হয়ে যায় 0, ঠিক যা if-else করে।

   **আগে বেসিকটা বুঝি**

   ```c
   if (x == 0) x = 1;
   else        x = 0;
   ```

   বাংলায় পড়লে: x যদি 0 হয়, তাকে 1 বানাও; না হলে 0 বানাও। অর্থাৎ মানটি শুধু উল্টে যায়, বাতির সুইচের মতো। একে বলে **toggle** করা।

   প্রশ্নে বলা আছে x শুধু 0 বা 1 হতে পারে। তাই মাত্র দুটি অবস্থা পরীক্ষা করলেই সব জানা যায়। **Equivalent** মানে দুটি অবস্থাতেই একই ফল দিতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি option-এ x = 0 আর x = 1 বসাই:

   | আগের x | চাই | A: 1+x | B: 1-x | C: x-1 | D: 1%x |
   |---|---|---|---|---|---|
   | 0 | 1 | 1 | **1** | −1 | 0 দিয়ে ভাগ, ভুল |
   | 1 | 0 | 2 | **0** | 0 | 0 |

   - ধাপ ১: প্রথম row-তে 1 দেয় A আর B।
   - ধাপ ২: দ্বিতীয় row-তে 0 দেয় B, C, D।
   - ধাপ ৩: দুই row-তেই মেলে শুধু **B**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) x = 1 হলে 2 দেয়, অথচ চাই 0। শুধু x = 0 দিয়ে পরীক্ষা করলে এটিকে ঠিক মনে হয়।
   - (C) x = 0 হলে −1 দেয়, অথচ চাই 1।
   - (D) x = 0 হলে `1 % 0` হয়, যা C-তে undefined behaviour। Program বন্ধও হয়ে যেতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   0 আর 1-এর মধ্যে toggle করার কয়েকটি উপায়:

   - `x = 1 - x;`
   - `x = !x;` (logical NOT)
   - `x = x ^ 1;` (1 দিয়ে XOR)
   - `x = (x == 0) ? 1 : 0;`
   - যেকোনো দুটি মান a আর b-এর মধ্যে toggle: `x = a + b - x;`। এখানে a = 0, b = 1 বসালে 1 − x পাওয়া যায়।

   </blockquote>
   </details>

7. **Which of the declaration is correct?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 237 (ET: N/A)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 74], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015], [ICB Assistant Programmer 2017 NPU PreliAna 1034]*  
   A) int length;  
   B) char int  
   C) int long;  
   D) float double;

   answer: A — int length;  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) int length;।** এখানে একটি type, একটি বৈধ নাম আর শেষে semicolon, তিনটিই ঠিক আছে।

   **আগে বেসিকটা বুঝি**

   **Declaration** মানে compiler-কে জানানো "এই নামে একটি variable লাগবে, তাতে এই ধরনের মান থাকবে"। এর তিনটি অংশ:

   | অংশ | `int length;`-এ |
   |---|---|
   | Data type (কী ধরনের মান) | `int` |
   | নাম (identifier) | `length` |
   | শেষের চিহ্ন | `;` |

   নামটি আপনার বানানো হতে হবে। `int`, `long`, `char`, `float`, `double`-এর মতো **keyword** C নিজের কাজে রেখেছে, তাই এগুলো নাম হতে পারে না।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি option-এ দ্বিতীয় শব্দটি, মানে নামের জায়গাটি দেখি:

   - (A) `length`: সাধারণ শব্দ, keyword নয়। **ঠিক**।
   - (B) `int`: keyword।
   - (C) `long`: keyword। দেখতে `length`-এর কাছাকাছি, ফাঁদ এখানেই।
   - (D) `double`: keyword।

   তাই সঠিক declaration শুধু **`int length;`**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) `char int`: দুটিই type, কোনো নাম নেই। শেষে semicolon-ও নেই।
   - (C) `int long;`: C এটিকে পড়ে "long int" type হিসেবে, কিন্তু কোনো variable-এর নাম পায় না। তাই এটি কিছুই declare করে না।
   - (D) `float double;`: দুটি type একসাথে, নাম নেই। Error হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `long int x;` আর `long x;` দুটিই valid, কারণ শেষে নাম `x` আছে।
   - একসাথে কয়েকটি declare করা যায়: `int a, b, c;`
   - Valid নাম: `length`, `_count`, `total2`। Invalid: `2total`, `my-var`, `my var`, `float`।
   - C বড়-ছোট হাতের অক্ষর আলাদা ধরে। `Int` keyword নয়, তাই নাম হিসেবে চলে, যদিও দেওয়া ভালো নয়।

   </blockquote>
   </details>

8. **What is the final values of a and c in the following C statement?** *[Combined Bank Assistant Programmer 2018 NPU PreliAna 75]*  
   ```c
   (initialize value a = 2,c = 1) c = c? a = 0:2;
   ```

   (a) a = 0,c = 0  
   (b) a = 2, c = 2  
   (c) a = 2,c = 2  
   (d) a = 1,c = 2

   answer: a — a = 0,c = 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) a = 0,c = 0।** c-এর মান 1, মানে শর্ত সত্য। তাই `a = 0` অংশটি চলে, আর সেই 0-ই c-তে বসে।

   **আগে বেসিকটা বুঝি**

   `? :` হলো এক লাইনে লেখা if-else। এর নাম **conditional operator**:

   ```c
   শর্ত ? সত্য হলে এটি : মিথ্যা হলে এটি
   ```

   আরও দুটি নিয়ম জানা লাগবে:

   - C-তে **0 মানে মিথ্যা**, 0 ছাড়া যেকোনো সংখ্যা **সত্য**।
   - `a = 0` শুধু a-তে 0 রাখে না, লেখাটির নিজেরও একটি মান থাকে। সেটি হলো যে মান রাখা হলো, এখানে 0।

   **এবার প্রশ্নটা সমাধান করি**

   `c = c? a = 0:2;` লাইনটি bracket দিয়ে ভাগ করলে সহজ হয়:

   ```c
   c = ( c ? (a = 0) : 2 );
   ```

   | ধাপ | কী হয় | a | c |
   |---|---|---|---|
   | শুরু | দেওয়া মান | 2 | 1 |
   | ১ | শর্ত `c` দেখা হয়: 1, তাই সত্য | 2 | 1 |
   | ২ | মাঝের অংশ `a = 0` চলে, তার মান 0 | **0** | 1 |
   | ৩ | `: 2` অংশটি বাদ যায় | 0 | 1 |
   | ৪ | পাওয়া মান 0 বসে বাম পাশের `c`-তে | 0 | **0** |

   তাই শেষে **a = 0, c = 0**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) আর (c) ছাপায় একই: a = 2, c = 2। শুরুতে c = 0 হলে শর্ত মিথ্যা হতো, a বদলাত না আর c হতো 2। কিন্তু এখানে c = 1।
   - (d) a = 1 কোথাও বসানোই হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - `?:`-এর দুটি অংশের **একটিই** চলে, অন্যটি ছোঁয়াও হয় না।
   - C-তে তিনটি operand নেওয়া একমাত্র operator এটি, তাই একে **ternary operator**-ও বলে।
   - Assignment-এর precedence `?:`-এর নিচে, তাই বাম পাশের `c =` সবার শেষে হয়।
   - `x = y = 0` কাজ করে, কারণ `y = 0`-এর নিজের মান 0।
   - দুটি সংখ্যার বড়টি: `max = (a > b) ? a : b;`

   </blockquote>
   </details>

9. **What are the final values of a and c after the following C statement? (Initial values: a = 2, c = 1)** *[Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1022]*
   ```c
   int a = 2, c = 1;
   c = c ? a = 0 : 2;
   ```

   (a) a = 0, c = 0  
   (b) a = 2, c = 2  
   (c) a = 2, c = 2  
   (d) a = 1, c = 2

   answer: a — a = 0, c = 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) a = 0, c = 0।** `c`-এর মান 1, মানে শর্ত সত্য। তাই `a = 0` অংশটি চলে, আর সেই 0-ই `c`-তে বসে।

   **আগে বেসিকটা বুঝি**

   `c = c ? a = 0 : 2;` লাইনে তিনটি জিনিস আছে:

   - **`? :` (conditional operator):** এটি এক লাইনের if-else। গঠন হলো `শর্ত ? সত্য হলে : মিথ্যা হলে`। দুটি অংশের **একটিই** চলে, অন্যটি বাদ যায়।
   - **সত্য-মিথ্যা:** C-তে 0 মানে মিথ্যা, 0 ছাড়া যেকোনো সংখ্যা সত্য।
   - **`a = 0`-এর নিজের মান আছে:** `=` দিয়ে মান বসানোকে **assignment** বলে। বসানোর পর পুরো `a = 0` অংশটির মান হয় সেই বসানো মান, অর্থাৎ 0।

   `?` আর `:`-এর মাঝের অংশকে C এমনভাবে পড়ে যেন সেটি bracket-এর ভেতরে আছে। তাই লাইনটি আসলে:

   ```c
   c = (c ? (a = 0) : 2);
   ```

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | কী হয় | a | c |
   |---|---|---|---|
   | শুরু | `int a = 2, c = 1;` | 2 | 1 |
   | ধাপ ১ | শর্ত `c` = 1, অর্থাৎ সত্য | 2 | 1 |
   | ধাপ ২ | মাঝের `a = 0` চলে, এর মান 0; `2` বাদ যায় | 0 | 1 |
   | ধাপ ৩ | পাওয়া 0 বাঁ পাশের `c`-তে বসে | **0** | **0** |

   **বাকি অপশনগুলো কেন ভুল**

   - (b) আর (c) প্রশ্নে হুবহু একই ছাপা: `a = 2, c = 2`। শুরুতে `c` 0 হলে শর্ত মিথ্যা হতো, `a` বদলাত না আর `c` হতো 2। এখানে `c` = 1।
   - (d) `a`-তে 1 কোথাও বসানো হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - `? :` হলো C-র একমাত্র **ternary** operator, কারণ এটি তিনটি অংশ (operand) নেয়।
   - `x = y = 0;` কাজ করে, কারণ `y = 0`-এর মান 0, সেটিই `x`-এ যায়।
   - `?:` ডান থেকে বামে দল বাঁধে: `a ? b : c ? d : e` মানে `a ? b : (c ? d : e)`।
   - -5-ও সত্য, কারণ শুধু 0-ই মিথ্যা।

   </blockquote>
   </details>

10. **Which of the following correctly shows the hierarchy of arithmetic operations in C?** *[Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1025], [ICB Assistant Programmer 2017 NPU PreliAna 1036]*  
   (a) / + * -  
   (b) * - / +  
   (c) + - / *  
   (d) / * + -

   answer: d — / * + -  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) / * + -।** C আগে ভাগ ও গুণ করে, তারপর যোগ ও বিয়োগ। শুধু এই অপশনেই `/` ও `*` দুটোই আগে আছে।

   **আগে বেসিকটা বুঝি**

   `2 + 3 * 4`-এ কোন কাজটি আগে হবে? এটা ঠিক করার নিয়মকেই এখানে **hierarchy** বলা হয়েছে। এর আরেক নাম **precedence**, মানে কোন operator-এর অগ্রাধিকার বেশি। Operator হলো `+`, `*`-এর মতো চিহ্ন, যা একটি কাজ বোঝায়।

   | স্তর | Operator | কাজ |
   |---|---|---|
   | উপরের স্তর (আগে) | `*` `/` `%` | গুণ, ভাগ, ভাগশেষ |
   | নিচের স্তর (পরে) | `+` `-` | যোগ, বিয়োগ |

   একই স্তরের দুটি operator পাশাপাশি থাকলে **বাম থেকে ডানে** হিসাব হয়। এই নিয়মের নাম **associativity**। তাই `/` আর `*` সমান মর্যাদার, কে আগে লেখা তাতে কিছু যায় আসে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সঠিক ক্রমে প্রথম দুটি চিহ্ন হতে হবে `/` আর `*`।
   - ধাপ ২: শেষ দুটি হতে হবে `+` আর `-`।
   - ধাপ ৩: এই শর্ত মেলে কেবল (d)-তে।

   একটি উদাহরণে নিয়মটি দেখুন, `8 - 6 / 2 * 3 + 1`:

   - `6 / 2` = 3, তাই থাকে `8 - 3 * 3 + 1`
   - `3 * 3` = 9, তাই থাকে `8 - 9 + 1`
   - `8 - 9` = -1, তারপর `-1 + 1` = **0**

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `+`-কে `*`-এর আগে রেখেছে।
   - (b) `-`-কে `/`-এর আগে রেখেছে।
   - (c) পুরো ক্রমটাই উল্টো, যোগ-বিয়োগ আগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bracket `( )` সবার আগে: `(2 + 3) * 4` = 20, কিন্তু `2 + 3 * 4` = 14।
   - `%` ও `*`, `/`-এর সমান স্তরে।
   - দুটি `int` ভাগ করলে দশমিক অংশ বাদ যায়: `7 / 2` = 3।
   - C-তে power-এর কোনো operator নেই। `^` হলো bitwise XOR; power-এর জন্য `<math.h>`-এর `pow(a, b)`।

   </blockquote>
   </details>

11. **What is not the kind of data type?** *[BREB Assistant General Manager (IT) 2016 CMPCT 254 (ET: N/A)]*  
   A) Logical  
   B) Text  
   C) Number  
   D) Currency

   answer: D — Currency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Currency।** টাকার অঙ্ক আসলে একটি Number, শুধু দেখানোর ধরনটা আলাদা। তাই এটি আলাদা মৌলিক ধরন নয়।

   **আগে বেসিকটা বুঝি**

   **Data type** মানে তথ্যটি কোন ধরনের। এটি জানলে computer বোঝে মানটি নিয়ে কী কী করা যাবে। সংখ্যা যোগ করা যায়, কিন্তু নাম যোগ করা যায় না। Excel-এর মতো spreadsheet-এ মৌলিক ধরনগুলো এমন:

   | ধরন | কী রাখে | উদাহরণ |
   |---|---|---|
   | Number | হিসাবের সংখ্যা | 25, 3.14 |
   | Text | অক্ষর, শব্দ | Dhaka |
   | Logical (Boolean) | শুধু দুটি মান | TRUE, FALSE |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি ঘরে 1500 লিখুন। এটি Number।
   - ধাপ ২: ঘরটির format বদলে Currency করুন। এখন দেখাবে ৳1,500.00।
   - ধাপ ৩: ভেতরের মান কিন্তু 1500-ই আছে, যোগ-বিয়োগও আগের মতোই চলে। বদলেছে শুধু চেহারা, অর্থাৎ **format**।

   তাই চারটির মধ্যে Currency-ই মৌলিক ধরন নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Logical একটি মৌলিক ধরন, মান TRUE বা FALSE।
   - B) Text একটি মৌলিক ধরন, নাম-ঠিকানা এতে থাকে।
   - C) Number একটি মৌলিক ধরন, Currency এরই সাজানো রূপ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Excel-এর `TYPE()` function-এ Number = 1, Text = 2, Logical = 4, Error = 16। Currency-র কোনো আলাদা code নেই।
   - Excel-এ Currency, Percentage, Date হলো number **format**।
   - **MS Access আলাদা:** সেখানে Currency সত্যিই একটি field data type, আর Logical-এর নাম Yes/No। প্রশ্নে Access লেখা থাকলে সাবধান।
   - C-র মৌলিক type: `char`, `int`, `float`, `double`, `void`। Currency নামে কিছু নেই।

   </blockquote>
   </details>

12. **Which keyword is used in C language?** *[BREB Assistant General Manager (IT) 2016 CMPCT 255 (ET: N/A)]*  
   A) ing  
   B) for  
   C) select  
   D) href

   answer: B — for  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) for।** `for` C-র নিজের একটি সংরক্ষিত শব্দ, যা দিয়ে loop লেখা হয়। বাকি তিনটি C-র শব্দ নয়।

   **আগে বেসিকটা বুঝি**

   **Keyword** হলো এমন শব্দ, যার অর্থ C ভাষা আগে থেকেই ঠিক করে রেখেছে। Compiler (যে program আপনার code-কে machine-এর ভাষায় বদলায়) শব্দটি দেখলেই বোঝে কী করতে হবে। তাই keyword-কে নিজের variable-এর নাম বানানো যায় না: `int for = 5;` লিখলে compile error।

   `for` দিয়ে একই কাজ বারবার করানো হয়, একে **loop** বলে:

   ```c
   for (int i = 0; i < 3; i++)
       printf("%d ", i);      /* output: 0 1 2 */
   ```

   এখানে `i` শুরু হয় 0 থেকে, প্রতিবার 1 বাড়ে, আর `i < 3` মিথ্যা হলেই loop থামে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি অপশন কোন ভাষার শব্দ, সেটা ভাবুন।
   - ধাপ ২: `select` পাওয়া যায় SQL-এ, `href` পাওয়া যায় HTML-এ, `ing` কোথাও নেই।
   - ধাপ ৩: C-তে আছে শুধু `for`।

   **বাকি অপশনগুলো কেন ভুল**

   - A) `ing` C-র কোনো শব্দই নয়।
   - C) `select` SQL-এর keyword; database থেকে তথ্য তুলতে লাগে।
   - D) `href` HTML-এর একটি attribute; link কোথায় যাবে তা বলে, যেমন `<a href="...">`।

   **পরীক্ষার জন্য মনে রাখুন**

   - ANSI C (C89)-এ keyword **32টি**। C99-এ যোগ হয় আরও 5টি: `inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary`।
   - C89-এর সব keyword ছোট হাতের অক্ষরে। `For` বা `FOR` keyword নয়।
   - Loop-এর keyword তিনটি: `for`, `while`, `do`।
   - `main`, `printf`, `scanf`, `include` keyword **নয়**। প্রথম তিনটি function-এর নাম, শেষটি preprocessor-এর নির্দেশ।

   </blockquote>
   </details>

13. **Which is logical operator?** *[BREB Assistant General Manager (IT) 2016 CMPCT 253 (ET: N/A)], [NPU PreliAna 75], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1040]*  
   A) +  
   B) >=  
   C) AND  
   D) <<

   answer: C — AND  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) AND।** দুটি শর্ত একসাথে সত্য কি না, সেটা দেখে AND। শর্ত জোড়া লাগানোর এই কাজটাই logical operator-এর।

   **আগে বেসিকটা বুঝি**

   **Operator** হলো একটি চিহ্ন বা শব্দ, যা মানের উপর কোনো কাজ করে। কাজের ধরন অনুযায়ী এদের আলাদা দল আছে। **Logical operator** কাজ করে সত্য (true) আর মিথ্যা (false) নিয়ে। এরা তিনটি:

   | নাম | C-তে লেখা হয় | কখন সত্য |
   |---|---|---|
   | AND | `&&` | দুটি শর্তই সত্য হলে |
   | OR | `\|\|` | অন্তত একটি সত্য হলে |
   | NOT | `!` | শর্তটি মিথ্যা হলে (উল্টে দেয়) |

   C-তে চিহ্ন লেখা হয়, কিন্তু SQL বা Visual Basic-এর মতো ভাষায় সরাসরি `AND` শব্দটিই লেখা হয়। প্রশ্নে সেই নামটিই দেওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি বাস্তব শর্ত ধরুন: "বয়স 18 বা বেশি **এবং** NID আছে।"
   - ধাপ ২: C-তে এটি `age >= 18 && hasNid`।
   - ধাপ ৩: এখানে `>=` শুধু একটি তুলনা করছে, আর `&&` দুটি শর্তকে জোড়া দিচ্ছে। জোড়া দেওয়ার কাজটি AND-এর, তাই এটিই logical operator।

   **বাকি অপশনগুলো কেন ভুল**

   - A) `+` যোগ করে, এটি arithmetic operator।
   - B) `>=` দুটি মান তুলনা করে, এটি relational operator। এর ফল সত্য/মিথ্যা হলেও এটি শর্ত জোড়া দেয় না।
   - D) `<<` একটি সংখ্যার bit বাম দিকে সরায়, এটি bitwise operator।

   **পরীক্ষার জন্য মনে রাখুন**

   - Arithmetic: `+ - * / %`
   - Relational: `< > <= >= == !=`
   - Logical: `&& || !`
   - Bitwise: `& | ^ ~ << >>`
   - `&&` আর `||` **short-circuit** করে: বাম পাশ দেখেই ফল জানা গেলে ডান পাশ আর হিসাব করে না। যেমন `0 && x`-এ `x` দেখা হয় না।

   </blockquote>
   </details>

14. **The escape sequence “\b” in C programming is -----** *[BREB Assistant General Manager (IT) 2016 CMPCT 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1038]*  
   A) Backspace  
   B) Next Line  
   C) Tab  
   D) None of these

   answer: A — Backspace  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Backspace।** `\b` cursor-কে এক ঘর পেছনে নেয়। `b` দিয়ে backspace, এভাবেই মনে রাখুন।

   **আগে বেসিকটা বুঝি**

   Program-এর লেখার মধ্যে কিছু জিনিস সরাসরি টাইপ করা কঠিন, যেমন নতুন লাইন বা tab। এগুলো বোঝাতে C-তে `\` (backslash) দিয়ে একটি অক্ষর লেখা হয়। এর নাম **escape sequence**। দেখতে দুটি অক্ষর হলেও C এটিকে **একটিই** character ধরে।

   **Cursor** হলো screen-এর সেই জায়গা, যেখানে পরের অক্ষরটি ছাপা হবে।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   printf("abc\bd");
   ```

   - ধাপ ১: `abc` ছাপা হলো, cursor এখন `c`-এর পরে।
   - ধাপ ২: `\b` cursor-কে এক ঘর পেছনে, `c`-এর উপরে আনল। খেয়াল করুন, `\b` নিজে কিছু মোছে না।
   - ধাপ ৩: এবার `d` ছাপা হলো, আর সেটি `c`-এর জায়গা দখল করল। বেশির ভাগ terminal-এ দেখা যাবে `abd`।

   তাই `\b` হলো Backspace।

   **বাকি অপশনগুলো কেন ভুল**

   - B) Next Line হলো `\n`।
   - C) Tab হলো `\t`।
   - D) সঠিক উত্তর A-তেই আছে, তাই None of these নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Escape | কাজ | মনে রাখুন |
   |---|---|---|
   | `\n` | নতুন লাইন | newline |
   | `\t` | ডানে tab | tab |
   | `\b` | এক ঘর পেছনে | backspace |
   | `\r` | একই লাইনের শুরুতে | return |
   | `\a` | beep শব্দ | alert |
   | `\f` | নতুন পৃষ্ঠা | form feed |
   | `\v` | খাড়া tab | vertical |
   | `\0` | string-এর শেষ চিহ্ন | null |

   - `\` নিজে ছাপাতে `\\`, আর `"` ছাপাতে `\"` লিখতে হয়।

   </blockquote>
   </details>

15. **Which of the following will not increase the value of variable c by 1?** *[BREB Assistant General Manager (IT) 2016 CMPCT 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1039], [BREB 2016 NPU PreliAna 75]*  
   A) c++  
   B) c = c + 1  
   C) c + 1 >= c  
   D) c += 1

   answer: C — c + 1 >= c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) c + 1 >= c।** এটি শুধু দুটি মান তুলনা করে। `c`-তে নতুন কিছু লেখে না, তাই `c` আগের মতোই থাকে।

   **আগে বেসিকটা বুঝি**

   **Variable** হলো নাম দেওয়া একটি ঘর, যেখানে মান থাকে। ঘরের মান বদলাতে হলে সেখানে নতুন মান **লিখতে** হয়। C-তে লেখার উপায় মূলত দুটি:

   - **Assignment:** `=` এবং এর ছোট রূপ `+=`, `-=` ইত্যাদি।
   - **Increment / decrement:** `++` (1 বাড়ায়) আর `--` (1 কমায়)।

   এগুলোর কোনোটি না থাকলে শুধু হিসাব হয়, ঘরের মান বদলায় না। খাতায় `5 + 1` হিসাব করলেই তো পকেটের 5 টাকা 6 টাকা হয়ে যায় না।

   **এবার প্রশ্নটা সমাধান করি**

   ধরি শুরুতে `c = 5`:

   | Expression | কী হয় | পরে `c` |
   |---|---|---|
   | `c++` | 1 বাড়িয়ে লেখে | 6 |
   | `c = c + 1` | 5 + 1 = 6 হিসাব করে `c`-তে লেখে | 6 |
   | `c += 1` | `c = c + 1`-এর ছোট রূপ | 6 |
   | `c + 1 >= c` | 6 >= 5 সত্য, ফল 1; কোথাও লেখে না | **5** |

   `>=`-এর মধ্যে `=` চিহ্ন দেখে ভুল করবেন না। এটি "বড় বা সমান" তুলনার operator, assignment নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - A), B) আর D) তিনটিই `c`-কে ঠিক 1 বাড়ায়। প্রশ্ন চেয়েছে যেটি বাড়ায় **না**।

   **পরীক্ষার জন্য মনে রাখুন**

   - `c++` আগে পুরোনো মান দেয়, পরে বাড়ায়। `++c` আগে বাড়ায়, পরে নতুন মান দেয়। শুধু একা লিখলে দুটির ফল একই।
   - তুলনার operator (`<`, `>`, `<=`, `>=`, `==`, `!=`) C-তে 1 বা 0 দেয়।
   - `c + 1;` একা লেখা C-তে বৈধ, কিন্তু কোনো কাজ করে না।

   </blockquote>
   </details>

16. **Find out the error in following block of code: if (x=100) cout<<"x is 100";** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 271 (ET: N/A)]*  
   a. 100 should be enclosed in quotations  
   b. There is no semicolon at the end of first line  
   c. Equals to operator mistake  
   d. Variable x should not be inside quotation

   answer: c — Equals to operator mistake  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Equals to operator mistake।** সমান কি না দেখতে `==` লাগে, কিন্তু এখানে লেখা হয়েছে একটি `=`, যা মান বসিয়ে দেয়।

   **আগে বেসিকটা বুঝি**

   দেখতে কাছাকাছি হলেও দুটি operator-এর কাজ একেবারে আলাদা:

   | Operator | নাম | কাজ | উদাহরণ |
   |---|---|---|---|
   | `=` | assignment | ডান পাশের মান বাঁ পাশের variable-এ বসায় | `x = 100` মানে "x-এ 100 রাখো" |
   | `==` | equality | দুটি মান সমান কি না দেখে | `x == 100` মানে "x কি 100?" |

   `if (...)`-এর ভেতরে থাকে শর্ত। C/C++-এ শর্তের মান 0 হলে মিথ্যা, 0 ছাড়া অন্য কিছু হলে সত্য। আর `cout <<` C++-এ লেখা ছাপায়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরি `x`-এ আগে ছিল 5, আর code হলো `if (x=100) cout<<"x is 100";`

   - ধাপ ১: `x=100` চলল, `x`-এর 5 মুছে 100 বসল।
   - ধাপ ২: পুরো `x=100`-এর মান 100, যা 0 নয়। তাই শর্ত **সবসময় সত্য**।
   - ধাপ ৩: `x is 100` ছাপা হলো, যদিও `x` আসলে 5 ছিল!

   সঠিক code:

   ```cpp
   if (x == 100) cout << "x is 100";
   ```

   ভুল code-টিও compile হয়, বড়জোর compiler একটি warning দেয়। তাই এটি **logical error** (চলে, কিন্তু ভুল ফল দেয়), syntax error নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - a. 100 একটি সংখ্যা, একে quotation-এ রাখলে সেটি লেখা (string) হয়ে যেত।
   - b. `if (...)`-এর পরে semicolon বসে না। বসালে `if` ওখানেই শেষ হয়ে যেত।
   - d. শর্তের `x` quotation-এর ভেতরে নেই। `"x is 100"`-এর `x` ছাপানোর লেখার অংশ, সেটি ঠিকই আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `if (x = 0)` সবসময় মিথ্যা, কারণ বসানো মান 0।
   - `if (x = 5)` সবসময় সত্য।
   - অনেকে `if (100 == x)` লেখেন। ভুলে `100 = x` হয়ে গেলে compiler সাথে সাথে error দেয়।

   </blockquote>
   </details>

17. **Which of the following is not a logical operator?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 271 (ET: N/A)]*  
   a. &  
   b. &&  
   c. ||  
   d. |

   answer: a — &  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) &।** একটি `&` হলো bitwise AND, logical AND লিখতে দুটি লাগে: `&&`।

   **আগে বেসিকটা বুঝি**

   - **Logical operator** পুরো মানটাকে একটি সত্য/মিথ্যা হিসেবে দেখে। 0 মানে মিথ্যা, বাকি সব সত্য। ফল হয় 1 বা 0। এরা হলো `&&` (AND), `||` (OR), `!` (NOT)।
   - **Bitwise operator** সংখ্যাটিকে binary-তে ভেঙে প্রতিটি **bit** (0 বা 1-এর একটি ঘর) আলাদা করে মেলায়। এরা হলো `&`, `|`, `^`, `~`, `<<`, `>>`।

   **এবার প্রশ্নটা সমাধান করি**

   6 আর 3 দিয়ে পার্থক্যটা দেখুন। Binary-তে 6 = `110`, 3 = `011`।

   - ধাপ ১: `6 && 3` দেখে 6 সত্য, 3-ও সত্য। ফল **1**।
   - ধাপ ২: `6 & 3` ঘরে ঘরে মেলায়। দুটি bit-ই 1 হলে তবেই 1:

   | | 4-এর ঘর | 2-এর ঘর | 1-এর ঘর |
   |---|---|---|---|
   | 6 | 1 | 1 | 0 |
   | 3 | 0 | 1 | 1 |
   | `6 & 3` | 0 | 1 | 0 |

   - ধাপ ৩: ফল `010` = **2**। অর্থাৎ `&` সত্য/মিথ্যা বলেনি, bit নিয়ে কাজ করেছে। তাই এটি logical operator নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - b. `&&` হলো logical AND।
   - c. `||` হলো logical OR।
   - d. `|` নিয়ে প্রশ্নে সমস্যা আছে। এটিও bitwise (OR), তাই এটিও আসলে logical operator নয়। সম্ভবত এখানে `!` ছাপার কথা ছিল। দেওয়া উত্তর `&`, তাই এই প্রশ্নে `&`-ই ধরুন।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুটি চিহ্ন (`&&`, `||`) = logical; একটি চিহ্ন (`&`, `|`) = bitwise।
   - `!` হলো logical NOT, `~` হলো bitwise NOT।
   - `&&` ও `||` বাম পাশ দেখেই ফল জানলে ডান পাশ বাদ দেয় (short-circuit)। `&` ও `|` সবসময় দুই পাশই হিসাব করে।
   - `5 & 3` = 1 (`101 & 011` = `001`), `5 | 3` = 7, `5 ^ 3` = 6।

   </blockquote>
   </details>

## Pointers & Memory Allocation (12)

1. **Which C function releases dynamically allocated memory?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 776]*  
   (a) malloc()  
   (b) calloc()  
   (c) realloc()  
   (d) free()

   answer: d — free()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) free()।** Program চলার সময় ধার নেওয়া memory ফেরত দেয় `free()`। নামেই কাজ: memory-কে মুক্ত করা।

   **আগে বেসিকটা বুঝি**

   সব সময় আগে থেকে জানা যায় না কতটা memory লাগবে। যেমন, user কতজন student-এর নম্বর দেবে, তা program চলার আগে অজানা। তাই C-তে program **চলার সময়** দরকারমতো memory চাওয়া যায়। এর নাম **dynamic memory allocation**। এই memory আসে **heap** নামের একটি এলাকা থেকে।

   বই ধার নেওয়ার মতো ভাবুন: library (heap) থেকে বই নিলেন, পড়া শেষে ফেরত দিতে হবে। নিজে ফেরত না দিলে বই আটকেই থাকবে।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   int *ptr = malloc(5 * sizeof(int)); /* 5টি int-এর জায়গা নিলাম */
   /* ... কাজ করলাম ... */
   free(ptr);                          /* জায়গা ফেরত দিলাম */
   ptr = NULL;                         /* পুরোনো ঠিকানা মুছে দিলাম */
   ```

   - ধাপ ১: `malloc` জায়গা দেয়, আর তার ঠিকানা থাকে `ptr`-এ।
   - ধাপ ২: `free(ptr)` না ডাকা পর্যন্ত জায়গাটি আটকে থাকে।
   - ধাপ ৩: প্রশ্নের "releases" মানে ছেড়ে দেওয়া। সেটি করে **`free()`**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `malloc()` memory **নেয়**। ভেতরে শুরুতে কী মান থাকবে তার ঠিক নেই (garbage)।
   - (b) `calloc()`-ও memory **নেয়**, তবে সব byte 0 করে দেয়।
   - (c) `realloc()`-এর কাজ আগে নেওয়া জায়গার **size বদলানো**।

   **পরীক্ষার জন্য মনে রাখুন**

   | Function | কাজ | শুরুর মান |
   |---|---|---|
   | `malloc(size)` | একটি block নেয় | garbage |
   | `calloc(n, size)` | n টি element-এর জায়গা নেয় | 0 |
   | `realloc(ptr, size)` | size বদলায় | পুরোনো মান থাকে |
   | `free(ptr)` | ফেরত দেয় | নেই |

   - চারটিই `<stdlib.h>`-এ আছে।
   - জায়গা না পেলে `malloc`, `calloc`, `realloc` দেয় `NULL`।
   - `free` করতে ভুলে গেলে **memory leak**। `free` করার পরও পুরোনো ঠিকানা ধরে রাখা pointer হলো **dangling pointer**।
   - একই জায়গা দুবার `free` করা undefined behaviour (ফল কী হবে বলা যায় না)।

   </blockquote>
   </details>

2. **Given,** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 769]*  
   ```c
   int a[ ] = { 10, 20, 30, 40 }
   int *p = a;
   p++;
   *p = *p + 5;
   ```
   **What is a[0] + a[1] ?**

   (a) 35  
   (b) 30  
   (c) 25  
   (d) 15

   answer: a — 35  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 35।** Pointer এক ঘর এগিয়ে `a[1]`-এ যায় আর সেখানে 5 যোগ করে। `a[1]` হয় 25, তাই 10 + 25 = 35।

   **আগে বেসিকটা বুঝি**

   - `int a[] = {10, 20, 30, 40}` = পাশাপাশি চারটি ঘর। গোনা শুরু 0 থেকে, তাই `a[0]` = 10, `a[1]` = 20।
   - **Pointer** এমন variable, যা একটি ঘরের ঠিকানা (address) রাখে। `int *p = a;` লিখলে `p`-তে বসে প্রথম ঘর `a[0]`-এর ঠিকানা, কারণ array-এর নাম একা লিখলে প্রথম ঘরের ঠিকানা বোঝায়।
   - `p++` মানে pointer **এক ঘর** সামনে যায়, এক byte নয়।
   - `*p` মানে "`p` যে ঘরে আছে, সেই ঘরের মান"। `*p = ...` লিখলে সেই ঘরের মানই বদলে যায়, অর্থাৎ array-টাই বদলায়।

   **এবার প্রশ্নটা সমাধান করি**

   ![উপরে p আছে a[0]-এ, মান 10 20 30 40; নিচে p গেছে a[1]-এ, মান 20 থেকে 25 হয়েছে](images/c-programming-pointer-step-add-five-0133.svg)
   *লাল তীরটি দেখুন: `p` আগে সরে, তারপর নতুন ঘরে 5 যোগ হয়।*

   | ধাপ | Statement | কী হয় | Array |
   |---|---|---|---|
   | ১ | `int *p = a;` | `p` আছে `a[0]`-এ | 10, 20, 30, 40 |
   | ২ | `p++;` | `p` গেল `a[1]`-এ | 10, 20, 30, 40 |
   | ৩ | `*p = *p + 5;` | `a[1]` = 20 + 5 = 25 | 10, **25**, 30, 40 |

   শেষে `a[0] + a[1]` = 10 + 25 = **35**।

   ছাপা code-এর প্রথম লাইনের শেষে semicolon নেই। এটি ছাপার ভুল ধরে নিয়ে হিসাব করা হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 30 হলো পুরোনো যোগফল 10 + 20, যেখানে 5 যোগ হওয়াটা ধরা হয়নি।
   - (c) 25 শুধু `a[1]`-এর নতুন মান, `a[0]` যোগ করা হয়নি।
   - (d) 15 হলো 10 + 5, অর্থাৎ শুধু `a[0]`-তে 5 যোগ করলে যা হতো।

   **পরীক্ষার জন্য মনে রাখুন**

   - `a` আর `&a[0]` একই ঠিকানা। `a[i]` আর `*(a + i)` একই মান।
   - `int` 4 byte হলে `p++`-এ ঠিকানা বাড়ে 4।
   - `*p++` মান দিয়ে **pointer** সরায়, `(*p)++` ঘরের **মান** 1 বাড়ায়।
   - `p++` বৈধ, কিন্তু `a++` নয়, কারণ array-এর নামকে সরানো যায় না।

   </blockquote>
   </details>

3. **Which one below declares a function pointer (f) pointing to a function taking an int and a float and returning a double?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 852]*  
   (a) double \\*f (int, float)  
   (b) double (\\*f) (int, float)  
   (c) (\\*double) f (int, float)  
   (d) double f\\* (int, float)

   answer: b — double (\\*f) (int, float)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) double (\*f) (int, float)।** `(*f)`-এর bracket বলে দেয় `f` একটি pointer, আর বাকিটা বলে সে কেমন function-কে দেখায়।

   **আগে বেসিকটা বুঝি**

   Pointer সাধারণত কোনো variable-এর ঠিকানা রাখে। কিন্তু function-ও memory-তে থাকে, তাই তারও ঠিকানা আছে। যে pointer একটি function-এর ঠিকানা রাখে, সেটি **function pointer**।

   প্রশ্নের function-টি কেমন, আগে সেটা আলাদা করি:

   - সে নেয় (taking): একটি `int` আর একটি `float`
   - সে ফেরত দেয় (returning): একটি `double`

   Function pointer লেখার গঠন:

   ```c
   return_type (*pointer_name)(parameter_types);
   ```

   **এবার প্রশ্নটা সমাধান করি**

   নাম থেকে শুরু করে বাইরের দিকে পড়ুন, `double (*f)(int, float)`:

   - ধাপ ১: `(*f)` = `f` একটি pointer।
   - ধাপ ২: `(int, float)` = সে দেখায় এমন function-কে, যা `int` ও `float` নেয়।
   - ধাপ ৩: `double` = সেই function `double` ফেরত দেয়।

   **Bracket কেন লাগল?** `()`-এর জোর `*`-এর চেয়ে বেশি। Bracket ছাড়া `double *f(int, float)` লিখলে `f` আগে `()`-এর সাথে জোড়া লাগে। তখন মানে হয়: `f` নিজেই একটি function, যা `double *` ফেরত দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) এতে `(*f)`-এর bracket নেই, তাই `f` হয়ে গেছে function, pointer নয়। ফাঁদটা এখানেই।
   - (c) `(*double)` লেখা যায় না, কারণ `*` বসে নামের আগে, type-কে ঘিরে নয়।
   - (d) `f*` লেখা যায় না, `*` নামের পরে বসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Declaration | মানে |
   |---|---|
   | `int *f(int);` | function, `int *` ফেরত দেয় |
   | `int (*f)(int);` | function-এর pointer |
   | `int (*f[5])(int);` | 5টি function pointer-এর array |

   - ব্যবহার: `f = myFunc;` তারপর `f(2, 3.5f)` বা `(*f)(2, 3.5f)`।
   - `qsort()`-কে তুলনার function পাঠাতে function pointer লাগে। এভাবে পাঠানো function-কে **callback** বলে।

   </blockquote>
   </details>

4. **How will you declare an array (Arr) of four pointers to float?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 851]*  
   (a) float Arr[4];  
   (b) (float) Arr[4];  
   (c) float \\*Arr[4];  
   (d) Ptr (float) Arr[4];

   answer: c — float \\*Arr[4];  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) float \*Arr[4];।** `Arr` চার ঘরের একটি array, আর প্রতিটি ঘরে থাকে একটি করে `float *`।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি টুকরো করে নিন: "an array of **four pointers** to **float**"।

   - **Array:** একই ধরনের অনেকগুলো ঘর পাশাপাশি। `Arr[4]` মানে 4টি ঘর।
   - **Pointer to float:** এমন variable, যা একটি `float`-এর ঠিকানা রাখে। এর type লেখা হয় `float *`।

   তাই চাই এমন array, যার 4টি ঘরের প্রতিটিতে একটি ঠিকানা থাকবে:

   | ঘর | `Arr[0]` | `Arr[1]` | `Arr[2]` | `Arr[3]` |
   |---|---|---|---|---|
   | ভেতরে | একটি float-এর ঠিকানা | একটি float-এর ঠিকানা | একটি float-এর ঠিকানা | একটি float-এর ঠিকানা |

   **এবার প্রশ্নটা সমাধান করি**

   C-র declaration পড়তে হয় **নাম থেকে শুরু করে**। আর `[]`-এর জোর `*`-এর চেয়ে বেশি, তাই আগে `[]` পড়বেন। `float *Arr[4]`:

   - ধাপ ১: `Arr[4]` = `Arr` হলো 4 ঘরের array।
   - ধাপ ২: `*` = প্রতিটি ঘরে একটি pointer।
   - ধাপ ৩: `float` = প্রতিটি pointer একটি float-কে দেখায়।

   ব্যবহার করলে এমন হয়:

   ```c
   float x = 1.5, y = 2.5;
   float *Arr[4];
   Arr[0] = &x;               /* & মানে "ঠিকানা" */
   Arr[1] = &y;
   printf("%.1f", *Arr[1]);   /* 2.5 */
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `float Arr[4];` হলো 4টি সাধারণ float-এর array, এতে pointer নেই।
   - (b) `(float) Arr[4];` type cast (এক type-কে অন্য type বানানো)-এর মতো দেখতে, নতুন variable declare করে না।
   - (d) `Ptr` নামে C-তে কোনো keyword নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - `float *Arr[4];` = 4টি pointer-এর **array**।
   - `float (*Arr)[4];` = 4 float-এর array-র দিকে **একটি pointer**। Bracket পড়লেই অর্থ বদলায়।
   - 64-bit system-এ একটি pointer 8 byte, তাই `float *Arr[4]`-এর size = 4 × 8 = 32 byte।
   - অনেক string একসাথে রাখতে এমন array কাজে লাগে: `char *names[3] = {"A", "B", "C"};`

   </blockquote>
   </details>

5. **Address stored in the pointer variable is of type ______** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 73]*  
   a) Integer  
   b) Float  
   c) Character  
   d) Double

   answer: a — Integer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Integer।** Memory-র ঠিকানা সবসময় একটি পূর্ণ সংখ্যা, তাই pointer-এর ভেতরে যা থাকে তা integer ধরনের।

   **আগে বেসিকটা বুঝি**

   Memory-কে একটি লম্বা রাস্তা ভাবুন, যার প্রতিটি বাড়ির একটি নম্বর আছে। বাড়ি হলো এক একটি byte, আর নম্বরটি হলো তার **address**। বাড়ির নম্বর যেমন 12.5 বা "ক" হয় না, address-ও তেমনি সবসময় পূর্ণ সংখ্যা।

   **Pointer** হলো এমন variable, যা অন্য একটি variable-এর address রাখে।

   ![x-এর মান 10 আর ঠিকানা 1000; pointer p-এর ভেতরে আছে 1000](images/c-programming-pointer-holds-address-0136.svg)
   *বাম ঘরটি দেখুন: `p` নিজে রাখে 1000, অর্থাৎ `x`-এর ঠিকানা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরি `int x = 10;` বসেছে 1000 নম্বর address-এ। `int *p = &x;` লিখলে `p`-তে বসে 1000। এখানে `&x` মানে "x-এর ঠিকানা"।
   - ধাপ ২: এবার `float y = 2.5;` আর `float *q = &y;` ধরুন। `y`-এর মান দশমিক হলেও `q`-তে থাকবে `y`-এর ঠিকানা, যেমন 2000। সেটিও পূর্ণ সংখ্যা।
   - ধাপ ৩: তাহলে `int *`, `float *`, `char *` যা-ই হোক, ভেতরের address একটি **Integer**।

   `float *`-এর `float` শব্দটি বলে ঠিকানায় **গেলে** কী পাবেন। ঠিকানাটি কী ধরনের, তা বলে না।

   **বাকি অপশনগুলো কেন ভুল**

   - b) Float আর d) Double-এ দশমিক অংশ থাকে, address-এ থাকে না।
   - c) Character একটি অক্ষর রাখে, address কোনো অক্ষর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `&` ঠিকানা দেয়, `*` ঠিকানায় থাকা মান দেয়।
   - সাধারণ computer-এ সব ধরনের data pointer-এর size সমান: 32-bit-এ 4 byte, 64-bit-এ 8 byte।
   - Address ছাপাতে `%p` লাগে, সাধারণত hexadecimal-এ দেখায় (যেমন `0x7ffd1234`)।
   - সূক্ষ্মভাবে, C standard pointer-কে `int` নয়, আলাদা type ধরে। Address-কে সত্যিই integer variable-এ রাখতে হলে `<stdint.h>`-এর `uintptr_t` ব্যবহার হয়। তবে MCQ-তে উত্তর Integer।

   </blockquote>
   </details>

6. **What is the output of the following program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 947], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1004]*
   ```c
   struct Testnode {
       char x, y, z;
   };

   int main() {
       struct Testnode node1 = {'1', '0', 'c' + 3};
       struct Testnode *node2 = &node1;
       printf("%c, %c", *((char*)node2 + 1), *((char*)node2 + 2));
       return 0;
   }
   ```

   (a) 0, f  
   (b) 0, c+3  
   (c) '0', 'c+3'  
   (d) '0', 'f'

   answer: a — 0, f  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 0, f।** Structure-এর তিনটি `char` পাশাপাশি তিন byte-এ আছে। `+ 1` দিলে দ্বিতীয়টি (`0`), `+ 2` দিলে তৃতীয়টি (`f`) পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **Structure** (`struct`) কয়েকটি variable-কে এক নামে বেঁধে রাখে। এখানে `Testnode`-এ তিনটি member: `x`, `y`, `z`। তিনটিই `char`, অর্থাৎ প্রতিটি 1 byte।
   - `node1 = {'1', '0', 'c' + 3}` মানগুলো ক্রমে বসায়: `x = '1'`, `y = '0'`, `z = 'c' + 3`।
   - `'c' + 3` কী? প্রতিটি অক্ষর memory-তে একটি সংখ্যা (**ASCII code**)। `'c'` = 99, তাই 99 + 3 = 102, আর 102 হলো `'f'`। আঙুলে গুনলেও হয়: c → d → e → f।
   - `node2 = &node1` মানে `node2`-তে আছে `node1`-এর ঠিকানা।
   - `(char*)node2` হলো **type cast**। এটি বলে: "ঠিকানাটিকে একটি `char`-এর ঠিকানা ধরো।" ফলে `+ 1` করলে এক লাফে পুরো structure নয়, মাত্র 1 byte সরে।

   ![তিন byte: x='1', y='0', z='f'; (char*)node2 আছে x-এ, +1 দিলে y, +2 দিলে z](images/c-programming-struct-char-bytes-0137.svg)
   *সবুজ দুটি ঘরই ছাপা হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `(char*)node2 + 1` = `y`-এর ঠিকানা। সামনের `*` সেখানকার মান আনে: `'0'`।
   - ধাপ ২: `(char*)node2 + 2` = `z`-এর ঠিকানা, মান `'f'`।
   - ধাপ ৩: `printf`-এর `%c` শুধু অক্ষরটি ছাপে, quote চিহ্ন নয়। তাই output **`0, f`**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `c+3` লেখা হিসেবে থাকে না। যোগটি আগে হয়ে `f` হয়, তারপর জমা হয়।
   - (c) এখানে quote-ও ছাপা, আর যোগও করা হয়নি। দুটিই ভুল।
   - (d) মান ঠিক, কিন্তু `%c` কখনো `' '` চিহ্ন ছাপে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `'A'` = 65, `'a'` = 97, `'0'` = 48। তাই `'A' + 1` = `'B'`।
   - `'0'` (অক্ষর) আর `0` (সংখ্যা) এক নয়।
   - Structure-এর member declare করা ক্রমেই memory-তে বসে। আলাদা size-এর type মেশালে মাঝে খালি byte (**padding**) থাকতে পারে।
   - Pointer দিয়ে member পড়ার সাধারণ উপায়: `node2->y`।

   </blockquote>
   </details>

7. **Address variable রাখা যায় কোনটিতে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)]*  
   A) Break  
   B) Int  
   C) Pointer  
   D) Float

   answer: C — Pointer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Pointer।** অন্য variable-এর memory address রাখার জন্যই pointer বানানো হয়েছে।

   **আগে বেসিকটা বুঝি**

   আপনি `int n = 5;` লিখলে computer memory-তে একটি জায়গা নেয় আর সেখানে 5 রাখে। তাহলে `n`-এর দুটি জিনিস আছে:

   - **মান (value):** 5
   - **ঠিকানা (address):** memory-র কত নম্বর জায়গায় আছে, ধরি 2000

   সাধারণ variable রাখে মান। আর **pointer** এমন variable, যা রাখে ঠিকানা।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   int n = 5;
   int *p = &n;        /* p-তে n-এর ঠিকানা */
   printf("%d", *p);   /* 5 */
   ```

   - ধাপ ১: `&n` মানে "`n`-এর ঠিকানা দাও", এখানে 2000।
   - ধাপ ২: `int *p`-এর `*` বলছে `p` একটি pointer। তাই সে 2000 রাখতে পারে।
   - ধাপ ৩: পরে `*p` লিখলে 2000 নম্বর জায়গায় গিয়ে মান 5 আনে।

   ঠিকানা রাখার কাজটা তাই **Pointer**-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - A) `break` একটি keyword, loop বা `switch` থেকে বের করে আনে। এতে কিছু রাখা যায় না।
   - B) `int` পূর্ণ সংখ্যার **মান** রাখে, যেমন 5। Address দেখতে পূর্ণ সংখ্যা হলেও সেটি রাখার নিয়ম pointer-এ।
   - D) `float` দশমিক সংখ্যা রাখে, যেমন 3.14।

   **পরীক্ষার জন্য মনে রাখুন**

   - `&` = address-of (ঠিকানা), `*` = dereference (ঠিকানার মান)।
   - `int **pp` = pointer-এর pointer, যা আরেকটি pointer-এর ঠিকানা রাখে।
   - `void *` = **generic pointer**, যেকোনো type-এর data-র ঠিকানা রাখতে পারে।
   - `NULL` pointer কোনো কিছুকেই দেখায় না।

   </blockquote>
   </details>

8. **C-programming এ address রাখার জন্য কোনটি সাধারণত ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 58], [BPSC Assistant Network Engineer 2019 NPU PreliAna 73]*  
   A) break  
   B) pointer  
   C) char  
   D) float

   answer: B — pointer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) pointer।** C-তে address রাখতে `*` চিহ্ন দিয়ে pointer variable declare করা হয়, যেমন `int *p;`।

   **আগে বেসিকটা বুঝি**

   **Address** হলো memory-তে একটি variable কোথায় আছে, সেই নম্বর। বন্ধুর বাড়ির ঠিকানা কাগজে লিখে রাখার মতো ভাবুন। কাগজে বাড়িটা নেই, আছে শুধু ঠিকানা; ঠিকানা ধরে গেলে বাড়ি পাওয়া যায়। **Pointer** হলো সেই কাগজ।

   Pointer declare করার নিয়ম: `type *name;`। এখানে type বলে ঠিকানায় গেলে কী ধরনের মান পাওয়া যাবে:

   | Declaration | কার ঠিকানা রাখে |
   |---|---|
   | `int *ip;` | একটি `int`-এর |
   | `float *fp;` | একটি `float`-এর |
   | `char *cp;` | একটি `char`-এর |

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   char c = 'Z';
   char *p = &c;       /* &c = c-এর ঠিকানা */
   printf("%c", *p);   /* Z */
   ```

   - ধাপ ১: `c` নামের ঘরে আছে `'Z'`।
   - ধাপ ২: `&c` দিয়ে সেই ঘরের ঠিকানা নিয়ে `p`-তে রাখা হলো।
   - ধাপ ৩: `*p` সেই ঠিকানায় গিয়ে `Z` নিয়ে এল।

   ঠিকানা আছে `p`-তে, আর `p` একটি **pointer**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) `break` একটি keyword, loop বা `switch` থামায়।
   - C) `char` একটি অক্ষর রাখে। উপরের উদাহরণে `c` হলো `char`, কিন্তু ঠিকানা আছে `p`-তে।
   - D) `float` দশমিক সংখ্যা রাখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Pointer-এর ব্যবহার: `malloc` দিয়ে নেওয়া memory ধরা, function থেকে বাইরের variable বদলানো, array ও string, linked list।
   - **Wild pointer:** declare করা হয়েছে, কিন্তু কোনো ঠিকানা বসানো হয়নি।
   - **Dangling pointer:** যে memory আগেই ছেড়ে দেওয়া হয়েছে, তার ঠিকানা এখনো ধরে আছে।
   - **Null pointer:** ইচ্ছা করে `NULL` দেওয়া, কাউকে দেখায় না।

   </blockquote>
   </details>

9. **What is the following declaration for? int (*a)[10];** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) Pointer to an array of 10 integers  
   (b) Array of 10 function Pointers returning integer  
   (c) A pointer of to function returning an array to 10 integers  
   (d) Array of 10 integers pointers

   answer: a — Pointer to an array of 10 integers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Pointer to an array of 10 integers।** `(*a)`-এর bracket বলে `a` আগে একটি pointer, আর সে দেখায় 10টি `int`-এর গোটা একটি array-কে।

   **আগে বেসিকটা বুঝি**

   - **Array** = একই ধরনের অনেকগুলো ঘর পাশাপাশি। `[10]` মানে 10টি ঘর।
   - **Pointer** = যে variable ঠিকানা রাখে। `*` দিয়ে বোঝানো হয়।

   C-র declaration নাম থেকে শুরু করে পড়তে হয়। সাধারণত `[]`-এর জোর `*`-এর চেয়ে বেশি, তাই `[]` আগে পড়া হয়। কিন্তু `( )` দিলে ভেতরেরটা আগে পড়তে হয়। এজন্য একটি bracket পুরো অর্থ বদলে দেয়:

   ![উপরে int (*a)[10]: একটি pointer গোটা 10 ঘরের array দেখায়; নিচে int *a[10]: 10টি pointer-এর array](images/c-programming-array-pointer-two-kinds-0140.svg)
   *উপরে pointer একটি, নিচে pointer দশটি।*

   **এবার প্রশ্নটা সমাধান করি**

   `int (*a)[10];` পড়ি:

   - ধাপ ১: `(*a)` = `a` একটি pointer।
   - ধাপ ২: `[10]` = সে দেখায় 10 ঘরের একটি array-কে।
   - ধাপ ৩: `int` = প্রতিটি ঘরে একটি `int`।

   সব মিলিয়ে: 10টি integer-এর array-র দিকে একটি pointer। ব্যবহার:

   ```c
   int arr[10];
   int (*a)[10] = &arr;
   (*a)[2] = 7;          /* arr[2] = 7 */
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 10টি function pointer-এর array লিখতে হয় `int (*a[10])(void);`।
   - (c) C-তে function কখনো array ফেরত দিতে পারে না, তাই এমন type-ই হয় না।
   - (d) 10টি integer pointer-এর array হলো `int *a[10];`, অর্থাৎ bracket ছাড়া। সবচেয়ে বেশি গুলায় এটির সাথেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Declaration | মানে |
   |---|---|
   | `int *a[10];` | 10টি pointer-এর array |
   | `int (*a)[10];` | 10 int-এর array-র pointer |
   | `int (*a)(int);` | function-এর pointer |
   | `int *a(int);` | function, `int *` ফেরত দেয় |

   - `int` 4 byte হলে `int (*a)[10]`-এ `a + 1` এক লাফে 40 byte সরে, কারণ সে গোটা array পার হয়।
   - Function-এ 2D array পাঠাতে এটি লাগে: `void f(int (*m)[10])`।

   </blockquote>
   </details>

10. **What is printed by the code below (the length of the string the character pointer points to)?** *[ICB Assistant Programmer 2017 NPU PreliAna 1035]*
   ```c
   char *str = "Hello";
   printf("%d", strlen(str));
   ```

   (a) 4  
   (b) 5  
   (c) 2  
   (d) undefined

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 5।** `strlen()` string-এ কয়টি অক্ষর আছে তা গোনে, আর "Hello"-তে আছে 5টি অক্ষর।

   **আগে বেসিকটা বুঝি**

   - C-তে **string** মানে পরপর সাজানো কয়েকটি অক্ষর, যার শেষে একটি বিশেষ চিহ্ন `'\0'` থাকে। এর নাম **null character**। এটি বলে: "string এখানে শেষ।" আপনি না লিখলেও C নিজে এটি বসায়।
   - `char *str = "Hello";` মানে `str` একটি pointer, যা প্রথম অক্ষর `H`-এর ঠিকানা রাখে।
   - `strlen()` (string length) সেই ঠিকানা থেকে গোনা শুরু করে এবং `'\0'` পেলেই থামে। `'\0'`-কে গোনে **না**।

   ![ছয়টি ঘর H e l l o \0; প্রথম পাঁচটি গোনা হয়, \0-তে থামে](images/c-programming-strlen-hello-cells-0141.svg)
   *সবুজ পাঁচটি ঘর গোনা হয়, শেষের ধূসর ঘরে থামে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `str` আছে `H`-এ। গুনি: H (1), e (2), l (3), l (4), o (5)।
   - ধাপ ২: পরের ঘরে `'\0'`, তাই থামি।
   - ধাপ ৩: `strlen(str)` = **5**, সেটিই ছাপা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 4 হলো শেষ অক্ষর `o`-এর index (0 থেকে গুনলে), সংখ্যা নয়।
   - (c) 2 শুধু `l` কয়বার আছে তার সাথে মেলে। `strlen` তা গোনে না।
   - (d) `str` একটি ঠিকঠাক string-কেই দেখায়, তাই দৈর্ঘ্য স্পষ্টভাবে 5।

   **পরীক্ষার জন্য মনে রাখুন**

   | Expression | মান | কারণ |
   |---|---|---|
   | `strlen("Hello")` | 5 | `'\0'` বাদে |
   | `sizeof("Hello")` | 6 | `'\0'` সহ |
   | `char *p = "Hello"; sizeof(p)` | 8 (64-bit) | শুধু pointer-এর size |

   - `strlen()` আছে `<string.h>`-এ। এটি `size_t` type (চিহ্নহীন পূর্ণ সংখ্যা) ফেরত দেয়, তাই ঠিক format `%zu`। প্রশ্নে `%d` আছে, সাধারণ computer-এ তাতেও 5-ই দেখা যায়।
   - `str[0] = 'C';` লেখা উচিত নয়। `"Hello"`-র মতো string literal বদলানো undefined behaviour। বদলাতে চাইলে `char s[] = "Hello";`।

   </blockquote>
   </details>

11. **Which header file should be included to use functions like malloc() and calloc()?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 271 (ET: N/A)]*  
   a. memory.h  
   b. stdlib.h  
   c. string.h  
   d. dos.h

   answer: b — stdlib.h  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) stdlib.h।** `malloc()` ও `calloc()`-এর পরিচয় লেখা আছে এই header file-এ।

   **আগে বেসিকটা বুঝি**

   `malloc()` আর `calloc()` আপনি নিজে লেখেননি, এগুলো C-র সাথে তৈরি অবস্থায় আসে। কিন্তু compiler-কে আগে জানাতে হয় function-টির নাম কী, কী নেয়, কী ফেরত দেয়। এই পরিচয়গুলো লেখা থাকে **header file**-এ, যার নাম `.h` দিয়ে শেষ হয়। `#include` লিখে সেটি program-এ যোগ করা হয়।

   `malloc` ও `calloc`-এর কাজ: program চলার সময় দরকারমতো memory নেওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   #include <stdlib.h>

   int *p = malloc(5 * sizeof(int));
   free(p);
   ```

   - ধাপ ১: নামটি ভাঙুন: **std** + **lib** = standard library, অর্থাৎ সাধারণ কাজের function-এর ভাণ্ডার।
   - ধাপ ২: C standard memory নেওয়া ও ছাড়ার চারটি function-ই এখানে রেখেছে: `malloc`, `calloc`, `realloc`, `free`।
   - ধাপ ৩: তাই উত্তর `stdlib.h`।

   **বাকি অপশনগুলো কেন ভুল**

   - a. `memory.h` নাম দেখে ফাঁদে পড়া সহজ। এটি পুরোনো, standard-এর বাইরের একটি header; এতে `memcpy`-র মতো byte copy করার function থাকত।
   - c. `string.h`-এ আছে string-এর কাজ: `strlen`, `strcpy`, `strcmp`।
   - d. `dos.h` পুরোনো Turbo C-র header, শুধু DOS-এর কাজের জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   | Header | পরিচিত function |
   |---|---|
   | `<stdio.h>` | `printf`, `scanf`, `fopen`, `fputc` |
   | `<stdlib.h>` | `malloc`, `calloc`, `realloc`, `free`, `exit`, `atoi`, `rand` |
   | `<string.h>` | `strlen`, `strcpy`, `strcmp`, `memset` |
   | `<math.h>` | `sqrt`, `pow`, `ceil`, `floor` |
   | `<ctype.h>` | `isdigit`, `isalpha`, `toupper` |

   - `malloc`-এর memory-তে garbage থাকে, `calloc`-এর memory 0 দিয়ে ভরা।

   </blockquote>
   </details>

12. **In C/C++, which expression increments the pointer rather than the value it points to?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. (*p)++  
   B. *p++  
   C. *p += 1  
   D. ++*p

   answer: B — *p++  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) \*p++।** এখানে `++` লাগে `p`-এর সাথে, তাই pointer পরের ঘরে সরে যায়। ঘরের মান বদলায় না।

   **আগে বেসিকটা বুঝি**

   - **Pointer** `p` রাখে একটি ঘরের ঠিকানা।
   - `*p` মানে সেই ঘরের **মান**।

   তাই "বাড়ানো" দুই রকম হতে পারে: `p` বাড়ালে pointer পরের ঘরে যায়, আর `*p` বাড়ালে ঘরের সংখ্যাটি 1 বাড়ে। প্রশ্ন চেয়েছে প্রথমটি।

   `*` আর `++` একসাথে থাকলে কে আগে? দুটি নিয়ম:

   - পরে বসা `++` (**postfix**, যেমন `p++`) `*`-এর চেয়ে শক্তিশালী, তাই সে আগে `p`-কে ধরে।
   - আগে বসা `++` (**prefix**, যেমন `++p`) আর `*` সমান শক্তির। তখন **ডান থেকে বামে** পড়তে হয়, অর্থাৎ যেটি `p`-এর কাছে সেটি আগে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরি array `{10, 20, 30}`, `p` আছে 10-এর ঘরে।

   ![*p++ করলে p যায় 20-এর ঘরে; (*p)++ করলে p একই ঘরে থাকে, 10 হয় 11](images/c-programming-star-p-plusplus-compare-0143.svg)
   *মাঝের সারিতে pointer সরেছে, নিচের সারিতে মান বেড়েছে।*

   | অপশন | C যেভাবে পড়ে | কী বাড়ে |
   |---|---|---|
   | A. `(*p)++` | bracket আগে, তাই মান | মান: 10 → 11 |
   | B. `*p++` | `*(p++)` | **pointer**: পরের ঘরে |
   | C. `*p += 1` | `*p = *p + 1` | মান: 10 → 11 |
   | D. `++*p` | `++(*p)` | মান: 10 → 11 |

   `*p++` পুরোনো ঘরের মান 10 দেয়, আর `p` চলে যায় 20-এর ঘরে।

   **বাকি অপশনগুলো কেন ভুল**

   - A. Bracket জোর করে আগে `*p` করায়, তাই মান বাড়ে।
   - C. `*p`-তে 1 যোগ করে সেখানেই লেখে, pointer নড়ে না।
   - D. `*` আছে `p`-এর কাছে, তাই আগে মান পাওয়া যায়, তারপর সেই মান বাড়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Pointer সরায়: `*p++` (আগে মান দেয়, পরে সরে) আর `*++p` (আগে সরে, পরে মান দেয়)।
   - `int` 4 byte হলে `p++`-এ ঠিকানা 4 বাড়ে, 1 নয়।
   - `while (*dst++ = *src++);` এই কৌশলেই string copy হয়।
   - দুটি pointer **যোগ** করা যায় না, তবে একই array-এর দুটি pointer **বিয়োগ** করা যায়।
   - Array-এর নামে `a++` লেখা যায় না, `p++` যায়।

   </blockquote>
   </details>

## Programming Concepts (7)

1. **Which symbol is used to end a statement in C/C++?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [NPU PreliAna clouditorg exam]*  
    ক) :  
    খ) ;  
    গ) .  
    ঘ) ,

   answer: খ — ;  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) ;।** C/C++-এ একটি নির্দেশ কোথায় শেষ হলো, তা semicolon দিয়ে জানানো হয়।

   **আগে বেসিকটা বুঝি**

   **Statement** হলো computer-কে দেওয়া একটি পূর্ণ নির্দেশ, যেমন "a-তে 5 রাখো"। বাংলা বাক্যের শেষে যেমন দাঁড়ি (।) দিই, C/C++-এর statement-এর শেষে তেমনি semicolon (`;`) দিতে হয়। একে বলে **statement terminator**।

   Compiler নতুন লাইন দেখে বাক্যের শেষ বোঝে না, সে খোঁজে `;`। তাই এক লাইনে তিনটি statement লেখা যায়:

   ```c
   int a = 5; a = a + 1; printf("%d", a);   /* output: 6 */
   ```

   আবার একটি লম্বা statement কয়েক লাইনেও ভাঙা যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: উপরের লাইনে প্রতিটি নির্দেশের পরে কোন চিহ্ন আছে দেখুন: `;`।
   - ধাপ ২: একটি `;` বাদ দিলে compiler দুই নির্দেশকে একটিই ভাবে এবং error দেয়, যেমন `expected ';'`।
   - ধাপ ৩: তাই statement শেষ করার চিহ্ন **`;`**।

   **বাকি অপশনগুলো কেন ভুল**

   - ক) `:` বসে `case 1:` বা `default:`-এর পরে, `goto`-র label-এ আর `? :` operator-এ।
   - গ) `.` দিয়ে structure বা object-এর member ধরা হয়, যেমন `s.age`।
   - ঘ) `,` আলাদা জিনিস ভাগ করে, যেমন `int a, b;`।

   **পরীক্ষার জন্য মনে রাখুন**

   - `#include` আর `#define` লাইনের শেষে `;` বসে **না**। এগুলো statement নয়, preprocessor-এর নির্দেশ।
   - Function বা loop-এর শেষ `}`-এর পরে `;` লাগে না। কিন্তু `struct` definition শেষ হয় `};` দিয়ে।
   - শুধু `;` লিখলে সেটি **null statement**, যা কিছুই করে না।
   - ফাঁদ: `for (i = 0; i < 5; i++);`-এর শেষের বাড়তি `;`-এর জন্য loop খালি ঘোরে, নিচের লাইনটি চলে মাত্র একবার।

   </blockquote>
   </details>

### Programming & OOP Concepts (6)

1. **Which of the following is used to restrict access to certain details of an object in OOP? [ OOP-এ কোনটি object-এর কিছু বিস্তারিত তথ্য অ্যাক্সেস সীমিত করতে ব্যবহৃত হয়?]** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 218]*  
   (a) Polymorphism  
   (b) Inheritance  
   (c) Abstraction  
   (d) Encapsulation

   answer: d — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Encapsulation।** এটি object-এর data-কে ভেতরে আটকে রাখে, বাইরের code সরাসরি ছুঁতে পারে না।

   **আগে বেসিকটা বুঝি**

   - **Object** হলো এমন জিনিস, যার কিছু তথ্য (data) আর কিছু কাজ (method) আছে। যেমন একটি bank account: তথ্য হলো balance, কাজ হলো টাকা জমা দেওয়া।
   - **Class** হলো সেই object বানানোর নকশা।
   - **Encapsulation** মানে data আর method-কে একই class-এ ভরে রাখা এবং data-তে সরাসরি ঢোকা বন্ধ করা। ওষুধের capsule যেমন ভেতরের গুঁড়াকে ঢেকে রাখে।

   ATM-এর কথা ভাবুন। টাকা আছে ভেতরে, কিন্তু আপনি হাত ঢুকিয়ে নিতে পারেন না। Card আর PIN দিয়ে নিয়ম মেনে নিতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ```java
   class Account {
       private double balance;
       public double getBalance() { return balance; }
       public void deposit(double amt) {
           if (amt > 0) balance += amt;
       }
   }
   ```

   - ধাপ ১: `private` মানে `balance`-কে শুধু এই class-এর ভেতর থেকে ধরা যায়।
   - ধাপ ২: বাইরে থেকে `acc.balance = -500` লিখলে compile error।
   - ধাপ ৩: টাকা জমা দিতে হলে `deposit()` দিয়ে যেতে হবে, আর সে আগে পরীক্ষা করে `amt > 0` কি না।

   প্রশ্নের "restrict access" কথাটিই এখানে সূত্র। Access আটকানো = **Encapsulation**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Polymorphism মানে একই নামের method ভিন্ন জায়গায় ভিন্ন কাজ করা।
   - (b) Inheritance মানে এক class অন্য class-এর গুণ উত্তরাধিকার হিসেবে পাওয়া।
   - (c) Abstraction সবচেয়ে কাছের ভুল। এটি জটিলতা লুকিয়ে শুধু দরকারি অংশ দেখায়। যেমন গাড়ির brake চাপলেই থামে, ভেতরে কী হয় জানতে হয় না। এর লক্ষ্য সহজ করা, access আটকানো নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধারণা | এক কথায় | কী দিয়ে হয় |
   |---|---|---|
   | Encapsulation | data আটকে রাখা | `private`, getter/setter |
   | Abstraction | জটিলতা লুকানো | abstract class, interface |
   | Inheritance | গুণ পাওয়া | `extends`, C++-এ `:` |
   | Polymorphism | এক নাম, অনেক রূপ | overloading, overriding |

   - প্রশ্নে "data hiding" বা "restrict access" থাকলে Encapsulation।
   - Java-তে access কম থেকে বেশি: `private` < default < `protected` < `public`।

   </blockquote>
   </details>

2. **C কি ধরনের programming language?** *[BPSC Assistant Programmer 2019 NPU PreliAna 32], [BPSC Assistant Programmer 2019 NPU PreliAna 73], [NPU PreliAna clouditorg exam]*  
   (a) Low level language  
   (b) Mid-level language  
   (c) High level  
   (d) None

   answer: b — Mid-level language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Mid-level language।** C-তে মানুষের বোঝার মতো সহজ লেখাও আছে, আবার hardware-এর কাছাকাছি কাজও করা যায়। তাই একে মাঝামাঝি ধরা হয়।

   **আগে বেসিকটা বুঝি**

   Programming language-কে ভাগ করা হয় এটি মানুষের ভাষার কাছে, নাকি machine-এর কাছে, তা দেখে:

   - **Low-level language:** machine-এর কাছাকাছি। যেমন machine code (শুধু 0 আর 1) ও Assembly। লেখা কঠিন, কিন্তু hardware-এর উপর নিয়ন্ত্রণ বেশি।
   - **High-level language:** মানুষের ভাষার কাছাকাছি। যেমন Python, Java। লেখা সহজ, hardware-এর খুঁটিনাটি আড়ালে থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   C-তে দুই দিকের বৈশিষ্ট্যই আছে:

   | High-level-এর মতো | Low-level-এর মতো |
   |---|---|
   | `if`, `for` দিয়ে সহজ লেখা | pointer দিয়ে memory address ধরা |
   | function ও structure | bitwise operator দিয়ে bit বদলানো |
   | এক code নানা computer-এ compile করা যায় | operating system ও device driver লেখা যায় |

   দুই পাশেই টিক পড়ছে, তাই পাঠ্যবই C-কে বলে **mid-level (middle-level)** language।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Low level বলতে শুধু machine code আর Assembly বোঝায়। C তার চেয়ে অনেক সহজে পড়া যায়।
   - (c) High level পুরোপুরি ভুল নয়। কঠোরভাবে ভাগ করলে C-ও high-level-এ পড়ে, কারণ এর code machine-এর নিজের নির্দেশ নয়, compiler দিয়ে অনুবাদ করে নিতে হয়। তবে অপশনে Mid-level থাকলে পরীক্ষায় সেটিই উত্তর।
   - (d) সঠিক অপশন আছে, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - C বানান **Dennis Ritchie**, **Bell Labs**-এ। মূল কাজ হয় **1972** সালে।
   - বংশধারা: BCPL → B → C।
   - Unix operating system পরে C দিয়ে নতুন করে লেখা হয়।
   - C একটি **procedural** ও **structured** language, object-oriented নয়।
   - "Mid-level" পাঠ্যবইয়ের প্রচলিত নাম, কোনো আনুষ্ঠানিক শ্রেণি নয়।

   </blockquote>
   </details>

3. **Which one is a keyword in the C language?** *[BREB Assistant General Manager (IT) 2016 NPU PreliAna 1040]*  
   (a) img  
   (b) for  
   (c) Select  
   (d) Href

   answer: b — for  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) for।** `for` C-র সংরক্ষিত শব্দ, এটি দিয়ে একই কাজ বারবার করানো হয়।

   **আগে বেসিকটা বুঝি**

   C program-এ দুই রকম শব্দ থাকে:

   - **Keyword:** C ভাষা নিজে যে শব্দের অর্থ ঠিক করে রেখেছে। যেমন `int`, `if`, `for`।
   - **Identifier:** আপনি নিজে যে নাম দেন। যেমন variable `total` বা function `add`।

   Keyword-কে identifier বানানো নিষেধ। `int total = 5;` চলে, কিন্তু `int for = 5;` দিলে compile error, কারণ `for` দেখলেই compiler একটি loop আশা করে।

   **এবার প্রশ্নটা সমাধান করি**

   একটি সহজ পরীক্ষা করুন: শব্দটি দিয়ে C-তে variable-এর নাম দেওয়া যায় কি?

   - ধাপ ১: `int img;`, `int Select;`, `int Href;` তিনটিই C-তে চলে। তাই এগুলো keyword নয়।
   - ধাপ ২: `int for;` চলে না।
   - ধাপ ৩: তাই keyword হলো **`for`**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `img` HTML-এর একটি tag, web page-এ ছবি বসায়।
   - (c) `Select` আসলে SQL-এর keyword, database থেকে তথ্য তোলে।
   - (d) `Href` HTML-এর attribute, link-এর ঠিকানা বলে।

   **পরীক্ষার জন্য মনে রাখুন**

   C89-এর 32টি keyword দল ধরে:

   | দল | Keyword |
   |---|---|
   | Data type | `int` `char` `float` `double` `void` `short` `long` `signed` `unsigned` |
   | শর্ত ও loop | `if` `else` `switch` `case` `default` `for` `while` `do` |
   | লাফ দেওয়া | `break` `continue` `goto` `return` |
   | Storage class | `auto` `register` `static` `extern` |
   | নিজের type | `struct` `union` `enum` `typedef` |
   | Qualifier ও অন্য | `const` `volatile` `sizeof` |

   - C **case-sensitive**: `for` keyword, কিন্তু `For` একটি সাধারণ নাম।
   - `sizeof` দেখতে function-এর মতো হলেও এটি keyword ও operator।

   </blockquote>
   </details>

4. **Which of the following are keywords of a structured programming language such as C?** *[Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1045]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

   answer: d — Above all  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Above all।** `const` আর `volatile` দুটিই C-র keyword। একটিকে বেছে নিলে অন্যটি বাদ পড়ে, তাই "সবগুলো" উত্তর।

   **আগে বেসিকটা বুঝি**

   **Keyword** হলো C-র সংরক্ষিত শব্দ, যার অর্থ আগে থেকে ঠিক করা। এগুলো দিয়ে variable-এর নাম দেওয়া যায় না।

   এই দুটি keyword-কে বলে **type qualifier**। এরা variable-এর type-এর সাথে একটি বাড়তি শর্ত জুড়ে দেয়:

   - **`const`** (constant): মান একবার দেওয়ার পর আর বদলানো যাবে না।

   ```c
   const int MAX = 10;
   MAX = 20;            /* compile error */
   ```

   - **`volatile`** (হঠাৎ বদলে যেতে পারে): এই মান আপনার program-এর বাইরে থেকেও বদলাতে পারে, যেমন hardware-এর কারণে। সাধারণত compiler সময় বাঁচাতে আগে পড়া মানটিই আবার ব্যবহার করে। `volatile` তাকে বলে: "প্রতিবার memory থেকে নতুন করে পড়ো।"

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: (b) `const` keyword কি? হ্যাঁ।
   - ধাপ ২: (c) `volatile` keyword কি? হ্যাঁ।
   - ধাপ ৩: দুটি অপশন একসাথে সঠিক, তাই এদের সবাইকে ধরে এমন অপশন **(d)** নিতে হবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "Keywords" শব্দটি নিজে C-র keyword নয়, এটি পুরো দলের নাম। সম্ভবত প্রশ্ন ছাপায় ভুল হয়েছে।
   - (b) আর (c) আলাদাভাবে সঠিক, কিন্তু একা নিলে উত্তর অসম্পূর্ণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Type qualifier: `const`, `volatile`, আর C99-এ যোগ হওয়া `restrict`।
   - `volatile` **storage class নয়**। Storage class হলো `auto`, `register`, `static`, `extern`।
   - দুটি একসাথেও চলে: `const volatile int status;` মানে আপনার program এটি লিখতে পারবে না, কিন্তু hardware বদলাতে পারে।
   - C89-এ মোট keyword 32টি।

   </blockquote>
   </details>

5. **Which function is used to turn the value 9.87 into 10?** *[Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1046]*  
   (a) floor()  
   (b) ceil()  
   (c) both  
   (d) None

   answer: b — ceil()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) ceil()।** `ceil()` দশমিক সংখ্যাকে উপরের দিকের পূর্ণ সংখ্যায় নেয়, তাই 9.87 হয় 10।

   **আগে বেসিকটা বুঝি**

   9.87 আছে দুটি পূর্ণ সংখ্যা 9 আর 10-এর মাঝে। এখান থেকে দুই দিকে যাওয়া যায়:

   - **`ceil()`** এসেছে *ceiling* (ছাদ) থেকে। এটি **উপরে** যায়: x-এর সমান বা বড় সবচেয়ে ছোট পূর্ণ সংখ্যা।
   - **`floor()`** মানে মেঝে। এটি **নিচে** যায়: x-এর সমান বা ছোট সবচেয়ে বড় পূর্ণ সংখ্যা।

   ![Number line-এ 9.87; ceil ডানে 10-এ যায়, floor বামে 9-এ যায়](images/c-programming-ceil-floor-number-line-0149.svg)
   *সবুজ তীর ছাদের দিকে, নীল তীর মেঝের দিকে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 9.87-এর সমান বা বড় পূর্ণ সংখ্যা 10, 11, 12, ...।
   - ধাপ ২: এদের মধ্যে সবচেয়ে ছোট 10।
   - ধাপ ৩: তাই `ceil(9.87)` = **10**।

   ```c
   #include <math.h>
   printf("%.1f", ceil(9.87));    /* 10.0 */
   printf("%.1f", floor(9.87));   /* 9.0 */
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `floor()` দিলে 9 হয়, 10 নয়।
   - (c) দুটির ফল আলাদা, তাই both নয়।
   - (d) `ceil()` দিয়ে কাজ হয়, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | x | `ceil(x)` | `floor(x)` | `round(x)` |
   |---|---|---|---|
   | 9.87 | 10 | 9 | 10 |
   | 2.3 | 3 | 2 | 2 |
   | -2.3 | -2 | -3 | -2 |
   | -2.7 | -2 | -3 | -3 |

   - ঋণাত্মক সংখ্যায় সাবধান: -2 বড়, -3 ছোট। তাই `ceil(-2.7)` = -2।
   - সংখ্যা আগে থেকেই পূর্ণ হলে দুটিই একই মান দেয়: `ceil(5.0)` = 5।
   - দুটিই `<math.h>`-এ আছে এবং `double` ফেরত দেয়, `int` নয়।
   - `round()` কাছের পূর্ণ সংখ্যায় যায়। 9.87-এ সেটিও 10 দিত, কিন্তু অপশনে নেই।
   - `(int)9.87` দশমিক অংশ কেটে ফেলে, ফল 9।

   </blockquote>
   </details>

6. **_______is used in C to write a single character to a file.** *[49th Special BCS (Computer Science) NPU PreliAna 844]*  
   (a) fputs()  
   (b) fprintf()  
   (c) fputc()  
   (d) fwrite()

   answer: c — fputc()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) fputc()।** নামের শেষের `c` মানে character: এটি file-এ একটি অক্ষর লেখে।

   **আগে বেসিকটা বুঝি**

   C-তে file-এ কিছু লিখতে তিনটি কাজ লাগে: file খোলা (`fopen`), লেখা, আর বন্ধ করা (`fclose`)। `fopen` একটি **file pointer** (`FILE *`) দেয়, যা দিয়ে খোলা file-টিকে চেনা যায়।

   লেখার function কয়েকটি। এদের নামের শুরুর `f` মানে file, আর বাকিটা বলে কী লিখবে।

   **এবার প্রশ্নটা সমাধান করি**

   নাম ভেঙে দেখুন:

   - ধাপ ১: `fputc` = **f** (file) + **put** (রাখো) + **c** (character)।
   - ধাপ ২: প্রশ্নে আছে "a single character to a file", হুবহু এই কাজ।

   ```c
   FILE *fp = fopen("out.txt", "w");   /* লেখার জন্য খুললাম */
   fputc('A', fp);                     /* একটি অক্ষর লিখলাম */
   fclose(fp);                         /* বন্ধ করলাম */
   ```

   - ধাপ ৩: কাজ শেষে `out.txt`-তে থাকবে শুধু `A`। আরেকবার `fputc('B', fp)` ডাকলে `B` বসত ঠিক তার পরে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `fputs()`-এর `s` মানে string, এটি গোটা একটি string লেখে।
   - (b) `fprintf()` হলো `printf()`-এর file রূপ, সাজানো (formatted) লেখা লেখে, যেমন `fprintf(fp, "%d", x)`।
   - (d) `fwrite()` একসাথে অনেক byte-এর block লেখে, সাধারণত binary file-এ।

   **পরীক্ষার জন্য মনে রাখুন**

   | লেখে | পড়ে | কী নিয়ে |
   |---|---|---|
   | `fputc()`, `putc()` | `fgetc()`, `getc()` | একটি character |
   | `fputs()` | `fgets()` | string / লাইন |
   | `fprintf()` | `fscanf()` | formatted data |
   | `fwrite()` | `fread()` | binary block |

   - `fputc()` সফল হলে লেখা character-টি ফেরত দেয়, ব্যর্থ হলে `EOF`।
   - আগে character, পরে file pointer: `fputc(ch, fp)`।
   - সবগুলোই `<stdio.h>`-এ আছে। Screen-এ একটি অক্ষর ছাপায় `putchar()`।

   </blockquote>
   </details>

## Recursion (7)

1. **How many values does f(3) print?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 770]*  
   ```c
   void f(int n) {
   if (n>0)
   {
   f(n − 1);
   print n;
   f(n − 1);
   }
   ```

   (a) 3  
   (b) 6  
   (c) 7  
   (d) 8

   answer: c — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 7।** `n` বড় হলে প্রতিটি call নিজে একবার ছাপে, আর আরও দুটি call করে। সব মিলিয়ে `f(3)` ছাপে 7 বার।

   **আগে বেসিকটা বুঝি**

   **Recursion** মানে একটি function নিজেকেই আবার ডাকা। এখানে `f(n)` তিনটি কাজ করে, যদি `n > 0` হয়:

   - প্রথমে `f(n − 1)` ডাকে
   - তারপর `n` ছাপে
   - শেষে আবার `f(n − 1)` ডাকে

   `n` যদি 0 হয়, শর্ত মিথ্যা, তাই কিছুই ছাপে না। এখানেই থামা। Code-টি আধা-কৃত্রিম ভাষায় (pseudocode) লেখা, শেষে একটি `}`-ও বাদ পড়েছে, তবে কাজ বোঝা যায়।

   **এবার প্রশ্নটা সমাধান করি**

   ছোট থেকে বড়তে উঠি। প্রতিবার হিসাব: বাম call-এর ছাপা + নিজের 1 বার + ডান call-এর ছাপা।

   | Call | হিসাব | কয়বার ছাপে | কী ছাপে |
   |---|---|---|---|
   | `f(0)` | কিছু না | 0 | |
   | `f(1)` | 0 + 1 + 0 | 1 | 1 |
   | `f(2)` | 1 + 1 + 1 | 3 | 1 2 1 |
   | `f(3)` | 3 + 1 + 3 | **7** | 1 2 1 3 1 2 1 |

   ছবিতেও একই জিনিস গোনা যায়:

   ![f(3) থেকে দুটি f(2), চারটি f(1), আটটি f(0)-এর tree; সবুজ সাতটি call ছাপে](images/c-programming-recursion-tree-f3-prints-0151.svg)
   *সবুজ ঘরগুলো একবার করে ছাপে, ধূসর `f(0)` ছাপে না।*

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3 পাওয়া যায় প্রতি স্তরে একটি করে ধরলে (3, 2, 1)। আসলে নিচের স্তরে call বাড়ে।
   - (b) 6 পাওয়া যায় দুই পাশের 3 + 3 ধরে `f(3)`-এর নিজের ছাপাটি ভুলে গেলে।
   - (d) 8 হলো $2^3$; এটি `f(0)` call-এর সংখ্যা, যারা কিছুই ছাপে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - সূত্র: ছাপার সংখ্যা = $2^n - 1$। এখানে $2^3 - 1 = 7$।
   - মোট call (`f(0)` সহ) = $2^{n+1} - 1$, এখানে 15।
   - এক call থেকে একাধিক recursive call হলে তাকে **tree recursion** বলে।
   - Tower of Hanoi-তেও n disk সরাতে $2^n - 1$ বার নাড়াতে হয়, কারণ গঠন একই।
   - Time complexity: $O(2^n)$।

   </blockquote>
   </details>

2. **When a function is called more than one time that is called?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** This is known as function reusability or recursion or Idempotence

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Recursion (function reusability)।** পরীক্ষার প্রচলিত উত্তর recursion, অর্থাৎ function যখন নিজেকে বারবার ডাকে।

   **আগে বেসিকটা বুঝি**

   **Function** হলো নাম দেওয়া একটি কাজের অংশ, আর তাকে কাজ করতে বলাকে বলে **call**। একটি function অনেকবার call হতে পারে দুইভাবে। দেওয়া উত্তরে তিনটি শব্দ আছে, কিন্তু এদের মানে এক নয়:

   | শব্দ | মানে | উদাহরণ |
   |---|---|---|
   | Reusability | একবার লিখে নানা জায়গা থেকে ব্যবহার | `printf()` দশ জায়গায় ডাকা |
   | Recursion | function নিজের ভেতর থেকে নিজেকেই ডাকে | `fact(3)` ডাকে `fact(2)` |
   | Idempotence | একবার করলে যা ফল, বারবার করলেও তা-ই | lift-এর button একবার বা পাঁচবার চাপা |

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের ভাষা একটু ঢিলেঢালা: "called more than one time" বলেছে, কে ডাকছে বলেনি।

   - ধাপ ১: নানা জায়গা থেকে বারবার ডাকা বোঝালে সঠিক শব্দ **reusability**।
   - ধাপ ২: নিজেই নিজেকে বারবার ডাকা বোঝালে সঠিক শব্দ **recursion**। পরীক্ষায় সাধারণত এটিই জানতে চায়।
   - ধাপ ৩: Idempotence আসলে ডাকার নাম নয়, এটি ফলাফলের একটি গুণ।

   Recursion দেখতে এমন:

   ```c
   int fact(int n) {
       if (n == 0) return 1;       /* থামার শর্ত */
       return n * fact(n - 1);     /* নিজেকেই ডাকছে */
   }
   ```

   `fact(3)` = 3 × 2 × 1 × 1 = 6।

   **পরীক্ষার জন্য মনে রাখুন**

   - Recursion-এ দুটি অংশ লাগে: **base case** (কোথায় থামবে) আর **recursive case** (নিজেকে ছোট মান দিয়ে ডাকা)।
   - Base case না থাকলে call জমতে জমতে **stack overflow** হয়।
   - নিজেকে সরাসরি ডাকলে direct recursion; A ডাকে B, B ডাকে A হলে indirect recursion।
   - Recursion-এ call-গুলো মনে রাখা হয় **stack**-এ।
   - পরিচিত উদাহরণ: factorial, Fibonacci, Tower of Hanoi, tree traversal।

   </blockquote>
   </details>

3. **When a function calls itself directly or indirectly, it is called?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Recursion।** কোনো function নিজেকেই আবার ডাকলে, সরাসরি হোক বা অন্যের মাধ্যমে, সেই কৌশলের নাম recursion।

   **আগে বেসিকটা বুঝি**

   দুটি আয়না মুখোমুখি রাখলে আয়নার ভেতরে আয়না দেখা যায়। Recursion-ও তেমন: function-এর কাজের ভেতরে সেই একই function, তবে প্রতিবার সমস্যাটি একটু **ছোট** হয়। ছোট হতে হতে এমন জায়গায় আসে, যার উত্তর জানা। সেই থামার জায়গাকে বলে **base case**।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের দুটি শব্দ দেখুন, "directly or indirectly":

   **Directly (direct recursion):** function নিজের ভেতরেই নিজেকে ডাকে।

   ```c
   int sum(int n) {
       if (n == 0) return 0;      /* base case */
       return n + sum(n - 1);     /* নিজেকে ডাকল */
   }
   ```

   `sum(3)` চলে এভাবে:

   - ধাপ ১: `sum(3)` = 3 + `sum(2)`
   - ধাপ ২: `sum(2)` = 2 + `sum(1)`, আর `sum(1)` = 1 + `sum(0)`
   - ধাপ ৩: `sum(0)` = 0, এখানে থামে। এবার ফিরে এসে 1 + 0 = 1, 2 + 1 = 3, 3 + 3 = **6**।

   **Indirectly (indirect recursion):** A ডাকে B-কে, আর B আবার ডাকে A-কে। ঘুরে সেই A-তেই ফেরা হলো।

   ```c
   void B(int n);
   void A(int n) { if (n > 0) B(n - 1); }
   void B(int n) { if (n > 0) A(n - 1); }
   ```

   দুই ক্ষেত্রেই নাম একটিই: **Recursion**।

   **পরীক্ষার জন্য মনে রাখুন**

   - Base case না থাকলে call থামে না, শেষে **stack overflow** হয়।
   - **Tail recursion:** recursive call-টিই শেষ কাজ। **Head recursion:** call আগে, বাকি কাজ পরে।
   - **Tree recursion:** এক call থেকে দুই বা বেশি call, যেমন Fibonacci।
   - Recursion ব্যবহার করে **stack** (LIFO: যে শেষে ঢোকে, সে আগে বেরোয়)।
   - Recursion দিয়ে করা কাজ loop দিয়েও করা যায়। Loop-এ সাধারণত memory কম লাগে, কারণ প্রতিবার নতুন call জমে না।

   </blockquote>
   </details>

4. **What is the name of the technique in which a function uses multiple copies of itself?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Recursion।** Function নিজেকে ডাকলে একই function-এর কয়েকটি চলমান "কপি" একসাথে memory-তে থাকে।

   **আগে বেসিকটা বুঝি**

   "Copy" বলতে এখানে code-এর কপি নয়, function-এর এক একটি **চলমান call** বোঝানো হয়েছে।

   একটি function ডাকা হলে computer তার জন্য memory-তে একটি আলাদা জায়গা বানায়। সেখানে থাকে তার parameter, নিজের (local) variable আর কাজ শেষে কোথায় ফিরবে। এই জায়গার নাম **stack frame** (বা activation record)। Frame-গুলো থালার মতো একটির উপর আরেকটি জমে। এই স্তূপটি হলো **call stack**।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   int fact(int n) {
       if (n == 0) return 1;
       return n * fact(n - 1);
   }
   ```

   `fact(3)` ডাকলে:

   ![call stack-এ নিচ থেকে fact(3), fact(2), fact(1), fact(0); প্রতিটির আলাদা n; উপর থেকে ফেরে 1, 1, 2, 6](images/c-programming-recursion-stack-frames-0154.svg)
   *প্রতিটি ঘর একই function-এর একটি কপি, প্রতিটির `n` আলাদা।*

   - ধাপ ১: `fact(3)` শেষ হতে পারে না, কারণ তার `fact(2)`-এর ফল চাই। তাই সে অপেক্ষা করে।
   - ধাপ ২: একইভাবে `fact(2)` আর `fact(1)` অপেক্ষা করে। `fact(0)` ডাকা হলে মোট চারটি কপি জমা।
   - ধাপ ৩: `fact(0)` দেয় 1। তারপর উপর থেকে একটি একটি করে শেষ হয়: 1 × 1 = 1, 2 × 1 = 2, 3 × 2 = **6**।

   একই function-এর অনেক কপি ব্যবহার করার এই কৌশলই **recursion**।

   **পরীক্ষার জন্য মনে রাখুন**

   - Recursion-এর data structure হলো **stack**; যে শেষে ঢোকে, সে আগে বেরোয় (LIFO)।
   - থামার শর্ত না থাকলে বা কপি খুব বেশি হলে **stack overflow**।
   - সাধারণ local variable প্রতি কপিতে **আলাদা**, কিন্তু `static` local variable সব কপিতে **একটাই**।
   - Recursion-এ code ছোট হয়, tree-র মতো কাজে সুবিধা। Loop-এ memory কম লাগে।
   - `fact(n)` ডাকলে মোট call = n + 1টি।

   </blockquote>
   </details>

5. **Consider the following recursive function fun (x,y) . What is the value of fun (4,3) ?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 204 (ET: AUST)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 944], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1014]*
   ```c
   int fun (int x, int y) {
   if(x==0)
   return y;
   return fun (x-1, x+y)
   }
   ```
   A) 9  
   B) 10  
   C) 12  
   D) 13

   answer: D — 13  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 13।** প্রতিবার `x`-এর মান `y`-তে যোগ হয় আর `x` 1 কমে। শুরুর 3-এর সাথে 4, 3, 2, 1 যোগ হয়ে 13।

   **আগে বেসিকটা বুঝি**

   `fun` একটি **recursive function**, মানে সে নিজেকেই আবার ডাকে। এতে দুটি অংশ:

   - `if (x == 0) return y;` = থামার শর্ত (**base case**)। `x` শূন্য হলে `y`-এর মানটাই উত্তর।
   - `return fun(x-1, x+y)` = নিজেকে নতুন মান দিয়ে ডাকা। নতুন `x` = পুরোনো `x - 1`, নতুন `y` = পুরোনো `x + y`।

   খেয়াল করুন, `x + y`-তে **পুরোনো** `x` লাগে, কমানো `x` নয়। ভুল সাধারণত এখানেই হয়। (Code-এর শেষ `return`-এ একটি semicolon ছাপা হয়নি, এতে হিসাব বদলায় না।)

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | Call | x কি 0? | পরের call |
   |---|---|---|---|
   | ১ | `fun(4, 3)` | না | `fun(3, 4 + 3)` = `fun(3, 7)` |
   | ২ | `fun(3, 7)` | না | `fun(2, 3 + 7)` = `fun(2, 10)` |
   | ৩ | `fun(2, 10)` | না | `fun(1, 2 + 10)` = `fun(1, 12)` |
   | ৪ | `fun(1, 12)` | না | `fun(0, 1 + 12)` = `fun(0, 13)` |
   | ৫ | `fun(0, 13)` | হ্যাঁ | থামে, `y` = **13** ফেরত দেয় |

   এই 13-ই আগের সব call হয়ে অপরিবর্তিত ফিরে আসে।

   **শর্টকাট:** `y`-তে যোগ হয় 4 + 3 + 2 + 1 = 10। তাই উত্তর 3 + 10 = 13।

   **বাকি অপশনগুলো কেন ভুল**

   - A) 9 কোনো ধাপেই `y`-এর মান হয় না। কমানো `x` যোগ করলে (3 + 3 + 2 + 1 + 0) এটি আসে।
   - B) 10 হলো ধাপ ৩-এর `y`, তখনো `x` = 2।
   - C) 12 হলো ধাপ ৪-এর `y`, অর্থাৎ এক ধাপ আগে থেমে গেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - সূত্র: `fun(x, y)` = $y + \frac{x(x+1)}{2}$। এখানে $3 + \frac{4 \times 5}{2} = 13$।
   - মোট call = x + 1, এখানে 5টি।
   - Recursive call-টিই শেষ কাজ, তাই এটি **tail recursion**।
   - `x` ঋণাত্মক হলে কখনো 0-তে পৌঁছাত না, stack overflow হতো।

   </blockquote>
   </details>

6. **How many function calls will be performed to execute the following recursive function?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 156 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 965]*
   ```c
   void function(int N) {
   if (N==0)
   return;
   function(N+1);
   }
   ```
   a) N  
   b) 2*N  
   c) Infinite  
   d) The answer can vary depending on the initial value of N

   answer: d — The answer can vary depending on the initial value of N  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) The answer can vary depending on the initial value of N।** Function থামে শুধু N = 0 হলে। N কোথা থেকে শুরু হচ্ছে, তার উপর নির্ভর করে সে 0-তে পৌঁছাবে কি না।

   **আগে বেসিকটা বুঝি**

   এটি একটি **recursive function**, মানে নিজেকেই ডাকে। দুটি লাইন দেখুন:

   - `if (N == 0) return;` = থামার শর্ত (**base case**)।
   - `function(N + 1);` = প্রতিবার N-কে 1 **বাড়িয়ে** আবার ডাকে।

   সংখ্যারেখায় ভাবুন: প্রতিটি call N-কে এক ঘর **ডানে** নেয়। থামার জায়গা শুধু 0-তে।

   **এবার প্রশ্নটা সমাধান করি**

   তিন রকম শুরু পরীক্ষা করি:

   | শুরুর N | N যেভাবে চলে | মোট call |
   |---|---|---|
   | 0 | 0, সাথে সাথে থামে | 1 |
   | -3 | -3, -2, -1, 0 | 4 |
   | 5 | 5, 6, 7, 8, ... কখনো 0 নয় | থামে না |

   - ধাপ ১: N = 0 হলে মাত্র 1টি call।
   - ধাপ ২: N ঋণাত্মক হলে ডানে যেতে যেতে 0-তে পৌঁছায়। -3-এর জন্য 4টি, অর্থাৎ 3 + 1।
   - ধাপ ৩: N ধনাত্মক হলে 0 পেছনে পড়ে থাকে, আর N আরও দূরে যায়। বাস্তবে memory ফুরিয়ে **stack overflow** হয়ে program বন্ধ হয়ে যায়।

   তিন ক্ষেত্রে তিন রকম উত্তর, তাই **(d)**।

   **বাকি অপশনগুলো কেন ভুল**

   - a) N কোনো ক্ষেত্রেই মেলে না। N = 0 হলে 0টি নয়, 1টি call হয়।
   - b) `2*N`-এর মতো কিছু code-এ নেই, প্রতি call থেকে একটিই নতুন call হয়।
   - c) Infinite শুধু ধনাত্মক N-এ সত্য। এটিই সবচেয়ে বড় ফাঁদ, কারণ আমরা অভ্যাসে N-কে ধনাত্মক ধরি।

   **পরীক্ষার জন্য মনে রাখুন**

   - Recursive call-কে base case-এর **দিকে** যেতে হয়, নইলে infinite recursion।
   - এখানে `N + 1`-এর বদলে `N - 1` থাকলে ধনাত্মক N-এ থামত, call হতো N + 1টি।
   - প্রতিটি call memory নেয়। তাই infinite recursion একসময় crash করে, কিন্তু infinite loop অনন্তকাল চলতে পারে।
   - প্রশ্নে variable-এর মান বলা না থাকলে 0, ধনাত্মক আর ঋণাত্মক তিনটিই বসিয়ে দেখুন।

   </blockquote>
   </details>

7. **An algorithm that calls itself directly or indirectly is known as?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 234 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1035]*  
   A) Sub Algorithm  
   B) Recursion  
   C) Polish Notation  
   D) Traversal algorithm

   answer: B — Recursion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Recursion।** যে algorithm নিজের ভেতরে নিজেকেই আবার ব্যবহার করে, তার কৌশলকে recursion বলে।

   **আগে বেসিকটা বুঝি**

   **Algorithm** হলো কোনো কাজ করার ধাপে ধাপে নিয়ম। কিছু কাজের ভেতরে একই কাজের ছোট রূপ লুকিয়ে থাকে। যেমন **factorial**: $4! = 4 \times 3 \times 2 \times 1$। এটিকে লেখা যায় $4! = 4 \times 3!$। অর্থাৎ 4-এর factorial বের করতে 3-এর factorial লাগে, যা একই ধরনের কিন্তু ছোট কাজ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: $4! = 4 \times 3!$, তারপর $3! = 3 \times 2!$, $2! = 2 \times 1!$, $1! = 1 \times 0!$। প্রতিবার algorithm নিজেকেই ডাকছে।
   - ধাপ ২: $0! = 1$ জানা, তাই এখানে থামে। এটি **base case**।
   - ধাপ ৩: এবার ফিরে এসে গুণ: 1, 1, 2, 6, **24**।

   নিজেকে ডেকে সমস্যা ছোট করার এই কৌশলই **Recursion**। "Directly" মানে A নিজেই A-কে ডাকে; "indirectly" মানে A ডাকে B-কে, B আবার ডাকে A-কে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Sub Algorithm হলো বড় algorithm-এর ভেতরে ব্যবহৃত আলাদা একটি ছোট algorithm। সেটির নিজেকে ডাকার দরকার নেই।
   - C) Polish Notation হলো expression লেখার একটি নিয়ম, যেখানে operator আগে বসে: `A + B`-কে লেখা হয় `+ A B`।
   - D) Traversal algorithm কোনো tree বা graph-এর প্রতিটি node একবার করে ঘুরে দেখে। এটি recursion দিয়ে লেখা যায়, কিন্তু নামটি ঘুরে দেখার কাজ বোঝায়, নিজেকে ডাকা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুটি শর্ত: একটি base case থাকবে, আর প্রতি call base case-এর দিকে এগোবে।
   - Recursion চলে **stack**-এর উপর। Base case না থাকলে stack overflow।
   - Recursive algorithm-এর উদাহরণ: factorial, Fibonacci, Tower of Hanoi, merge sort, quick sort, binary search, tree traversal।
   - Polish notation = **prefix** (operator আগে), Reverse Polish notation = **postfix** (operator পরে, `A B +`)।

   </blockquote>
   </details>

## Storage Classes & Scope (4)

1. **Which of the following is not a storage class specifier in C?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 348 (ET: ANZA)]*  
   (A) auto  
   (B) register  
   (C) static  
   (D) extern  
   (E) volatile

   answer: E — volatile  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (E) volatile।** বাকি চারটি বলে variable কোথায় ও কতক্ষণ থাকবে। `volatile` তা বলে না, এটি আলাদা দলের শব্দ।

   **আগে বেসিকটা বুঝি**

   Variable বানালে কয়েকটি প্রশ্ন আসে: এটি memory-র কোথায় থাকবে? কতক্ষণ বাঁচবে (**lifetime**)? Code-এর কোন অংশ থেকে দেখা যাবে (**scope**)? মান না দিলে শুরুতে কী থাকবে? এসবের উত্তর ঠিক করে **storage class**। C-তে পাঠ্যবইয়ের চারটি:

   | Storage class | কোথায় থাকে | শুরুর মান | Scope | Lifetime |
   |---|---|---|---|---|
   | `auto` | stack | garbage | নিজের block | block শেষ পর্যন্ত |
   | `register` | CPU register (সম্ভব হলে) | garbage | নিজের block | block শেষ পর্যন্ত |
   | `static` | data segment | 0 | block বা নিজের file | পুরো program |
   | `extern` | data segment | 0 | সব file | পুরো program |

   Garbage মানে আগে থেকে পড়ে থাকা এলোমেলো মান। Block মানে `{ }`-এর ভেতরের অংশ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশনগুলোকে table-এর সাথে মেলান। `auto`, `register`, `static`, `extern` চারটিই আছে।
   - ধাপ ২: `volatile` নেই। এটি একটি **type qualifier**। এটি compiler-কে বলে: "এই মান বাইরে থেকে (যেমন hardware থেকে) হঠাৎ বদলাতে পারে, তাই প্রতিবার memory থেকে নতুন করে পড়ো।"
   - ধাপ ৩: থাকার জায়গা বা আয়ু নিয়ে সে কিছু বলে না। তাই এটিই storage class নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `auto` হলো block-এর ভেতরের variable-এর default storage class, না লিখলেও ধরে নেওয়া হয়।
   - (B) `register` দ্রুত ব্যবহারের জন্য CPU-র ভেতরে রাখতে অনুরোধ করে।
   - (C) `static` পুরো program জুড়ে variable বাঁচিয়ে রাখে।
   - (D) `extern` অন্য জায়গায় বানানো global variable ব্যবহার করতে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Storage class: **a**uto, **r**egister, **s**tatic, **e**xtern। Type qualifier: `const`, `volatile`, `restrict`।
   - C-তে `register` variable-এর address (`&`) নেওয়া যায় না।
   - C standard ব্যাকরণের সুবিধার জন্য `typedef`-কেও storage class specifier-এর তালিকায় রাখে। "কোনটি storage class specifier" প্রশ্নে এটি মনে রাখুন।

   </blockquote>
   </details>

2. **In C, static storage class cannot be used with:** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 349 (ET: ANZA)]*  
   (A) Global variable  
   (B) Function parameter  
   (C) Function name  
   (D) Local variable

   answer: B — Function parameter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Function parameter।** Parameter প্রতি call-এ নতুন করে তৈরি হয়, তাই তাকে `static` করার নিয়ম C-তে নেই।

   **আগে বেসিকটা বুঝি**

   - **Function parameter** হলো function-এর bracket-এর ভেতরের variable, যা বাইরে থেকে মান নেয়। `void f(int p)`-তে `p` একটি parameter। Function ডাকলে `p` জন্মায়, শেষ হলে মুছে যায়।
   - **`static`** একটি storage class। কোথায় লেখা হচ্ছে তার উপর এর কাজ নির্ভর করে:

   | কোথায় | `static` কী করে |
   |---|---|
   | Local variable | একবারই তৈরি হয়, call শেষ হলেও মান মনে রাখে |
   | Global variable | অন্য file থেকে দেখা যায় না |
   | Function | অন্য file থেকে ডাকা যায় না |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `static` local মানে "একবার বানাও, সারাক্ষণ রাখো"।
   - ধাপ ২: Parameter মানে "প্রতিবার নতুন মান নিয়ে নতুন করে বানাও"। দুটি কথা একে অপরের উল্টো।
   - ধাপ ৩: C standard-ও বলে, parameter-এ storage class হিসেবে শুধু `register` লেখা যায়। `static` লিখলে compile error।

   ```c
   static int g;               /* চলে: global variable */
   static void help(void);     /* চলে: function */
   void f(static int p);       /* ERROR: parameter */
   void h(register int p);     /* C-তে চলে */
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Global variable-এ চলে; variable-টি তখন শুধু ওই file-এর নিজস্ব হয়।
   - (C) Function name-এ চলে; function-টি শুধু ওই file থেকে ডাকা যায়।
   - (D) Local variable-এ চলে; এটিই `static`-এর সবচেয়ে পরিচিত ব্যবহার।

   **পরীক্ষার জন্য মনে রাখুন**

   - `static` variable-এ মান না দিলে শুরুতে **0** থাকে এবং initialize হয় **একবার**।
   - Parameter-এ অনুমতি আছে শুধু `register`-এর; `auto`, `static`, `extern` নয়।
   - Global-এ `static` দিলে **internal linkage** হয়, মানে নামটি শুধু নিজের file-এ চেনা।
   - ব্যতিক্রম দেখে ঘাবড়াবেন না: `void f(int a[static 5])` C99-এ বৈধ। এখানে `static` storage class নয়, শুধু বলে array-তে অন্তত 5টি element থাকবে।

   </blockquote>
   </details>

3. **Which of the following storage classes have global visibility in C/C++?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 349 (ET: ANZA)]*  
   (A) Auto  
   (B) Extern  
   (C) Static  
   (D) Register

   answer: B — Extern  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Extern।** `extern` দিয়ে এক file-এর variable অন্য সব file থেকেও ব্যবহার করা যায়, তাই এটি পুরো program-এ দৃশ্যমান।

   **আগে বেসিকটা বুঝি**

   **Visibility** (বা scope) মানে variable-টির নাম কোন কোন জায়গা থেকে চেনা যায়। কোনো নাম চেনা যায় শুধু একটি ঘরে, কোনোটি পুরো বাড়িতে, কোনোটি সারা শহরে। C program-ও অনেকগুলো file মিলে হতে পারে, তাই প্রশ্ন হলো: নামটি অন্য file থেকে চেনা যাবে কি?

   এখানে দুটি শব্দ আলাদা করুন:

   - **Definition:** variable-টি সত্যিই বানানো, memory নেওয়া। যেমন `int count = 5;`
   - **Declaration:** শুধু জানানো যে "এটি আছে, হয়তো অন্য কোথাও"। যেমন `extern int count;`

   **এবার প্রশ্নটা সমাধান করি**

   ![file1.c-তে int count = 5 definition, file2.c-তে extern int count declaration; দুটিই একই count দেখায়](images/c-programming-extern-two-files-0160.svg)
   *দুই file থেকে দুটি তীর একই ঘরে যাচ্ছে।*

   - ধাপ ১: `file1.c`-তে `count` বানানো হলো।
   - ধাপ ২: `file2.c`-তে `extern int count;` লেখায় নতুন variable তৈরি হলো না, শুধু পুরোনোটির কথা জানানো হলো।
   - ধাপ ৩: program জোড়া লাগানোর সময় **linker** দুটি নামকে একই variable-এ মিলিয়ে দেয়। তাই `count` সব file-এ চেনা, অর্থাৎ **global visibility**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `auto` variable শুধু নিজের `{ }` block-এ চেনা।
   - (C) `static` local হলে শুধু block-এ, আর static global হলে শুধু নিজের file-এ চেনা। অন্য file থেকে নয়।
   - (D) `register` variable-ও শুধু নিজের block-এ চেনা।

   **পরীক্ষার জন্য মনে রাখুন**

   | Storage class | কোথা থেকে দেখা যায় | কতক্ষণ বাঁচে | শুরুর মান |
   |---|---|---|---|
   | `auto` | block | block শেষ পর্যন্ত | garbage |
   | `register` | block | block শেষ পর্যন্ত | garbage |
   | `static` | block বা একটি file | পুরো program | 0 |
   | `extern` | সব file | পুরো program | 0 |

   - `extern int x;` নতুন memory নেয় না, definition নেয়।
   - Visibility আর lifetime এক নয়: static local বাঁচে পুরো program, কিন্তু দেখা যায় শুধু block থেকে।

   </blockquote>
   </details>

4. **In C, to retain the values of variables between function calls, we should use:** *[49th Special BCS (Computer Science) NPU PreliAna 825]*  
   (a) auto  
   (b) extern  
   (c) static  
   (d) register

   answer: c — static  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) static।** `static` variable function শেষ হলেও মুছে যায় না, তাই পরের call-এ আগের মান পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   Function-এর ভেতরে সাধারণ variable বানালে (এটি **auto**) সেটি function শুরু হলে জন্মায়, শেষ হলে মরে যায়। পরের বার ডাকলে আবার একদম নতুন। সাদা board-এ লিখে class শেষে মুছে ফেলার মতো।

   `static` লিখলে variable-টি থাকে **data segment** নামের memory-তে, যা পুরো program চলা পর্যন্ত থাকে। এটি খাতায় লেখার মতো: পরের দিনও লেখা থাকে। শুরুর মানটিও বসে মাত্র **একবার**।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   void count(void) {
       static int x = 0;
       x++;
       printf("%d ", x);
   }
   ```

   `main()` থেকে `count()` তিনবার ডাকি:

   | ধাপ | `static int x = 0` হলে ছাপে | শুধু `int x = 0` হলে ছাপে |
   |---|---|---|
   | ১ম call | 0 থেকে বেড়ে 1 | 1 |
   | ২য় call | আগের 1 থেকে বেড়ে **2** | আবার 0 থেকে, 1 |
   | ৩য় call | আগের 2 থেকে বেড়ে **3** | আবার 0 থেকে, 1 |

   `static`-এ output `1 2 3`, `static` ছাড়া `1 1 1`। প্রশ্নের "retain the values between function calls" মানে ঠিক এটাই: দুই call-এর মাঝে মান ধরে রাখা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `auto` variable function শেষ হলেই মুছে যায়, উপরের table-এর ডান পাশের মতো।
   - (b) `extern` নতুন কিছু বানায় না, অন্য জায়গায় বানানো global variable-এর কথা জানায়। Global variable-ও মান রাখে, তবে function-এর নিজের variable-এর মান ধরে রাখার জন্য ঠিক করা storage class হলো `static`।
   - (d) `register` variable-কে CPU-র ভেতরে রাখতে অনুরোধ করে, কিন্তু function শেষ হলে সেটিও মুছে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Static local: **scope** শুধু নিজের function-এ, কিন্তু **lifetime** পুরো program।
   - মান না দিলে `static`-এ 0 থাকে, `auto`-তে garbage।
   - `static int x = 0;`-এর 0 বসে একবারই, প্রতি call-এ নয়। Output-এর প্রশ্নে এটাই ফাঁদ।
   - `auto` থাকে stack-এ, `static` আর global থাকে data segment-এ।
   - Local variable-এর default storage class `auto`।

   </blockquote>
   </details>

## Flowcharts & Algorithms (2)

1. **In flowchart what does below represent?** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*
   ```
   +-------+
   |       |
   (       )
   |       |
   +-------+
   ```
   a. Document  
   b. Database  
   c. Terminal  
   d. Process

   answer: c — Terminal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Terminal।** ছবির দুই পাশ গোল করা। গোল প্রান্তের ঘর দিয়ে flowchart-এর শুরু আর শেষ বোঝানো হয়।

   **আগে বেসিকটা বুঝি**

   **Flowchart** হলো কোনো কাজের ধাপগুলো ছবি দিয়ে দেখানো। প্রতি ধরনের কাজের আলাদা আকৃতি আছে, আর তীর বলে কোনটির পর কোনটি। তাই লেখা না পড়েও আকৃতি দেখে বোঝা যায় ধাপটি কী ধরনের।

   **Terminal** মানে প্রান্ত, যেমন bus terminal হলো যাত্রার শুরু বা শেষ। Flowchart-এও terminal-এ লেখা থাকে Start, Stop বা End।

   ![চারটি আকৃতি: গোল প্রান্তের Terminal, চারকোনা Process, নিচে ঢেউ Document, ড্রামের মতো Database](images/c-programming-flowchart-terminal-four-shapes-0162.svg)
   *সবুজ আকৃতিটির দুই পাশ গোল, প্রশ্নের ছবির মতো।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের ছবিটি অক্ষর দিয়ে আঁকা। মাঝের লাইনে দুই পাশে আছে `(` আর `)`।
   - ধাপ ২: এগুলো দিয়ে বোঝানো হয়েছে, বাম ও ডান পাশ বাঁকা বা গোল।
   - ধাপ ৩: চার অপশনের মধ্যে দুই পাশ গোল শুধু **Terminal**-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - a. Document-এর নিচের দিক ঢেউখেলানো, যেন ছেঁড়া কাগজ।
   - b. Database-এর আকৃতি cylinder, অর্থাৎ ড্রামের মতো। এর বাঁকা অংশ উপরে ও নিচে, পাশে নয়।
   - d. Process সাধারণ চারকোনা ঘর, কোনাগুলো ধারালো।

   **পরীক্ষার জন্য মনে রাখুন**

   | আকৃতি | মানে |
   |---|---|
   | Oval / গোল প্রান্তের ঘর | Terminal (Start / End) |
   | Rectangle | Process (হিসাব, মান বসানো) |
   | Parallelogram (হেলানো চারকোনা) | Input / Output |
   | Diamond | Decision (Yes / No) |
   | ছোট circle | একই পৃষ্ঠার connector |
   | Pentagon (পাঁচকোনা) | অন্য পৃষ্ঠার connector |
   | তীর | কোন দিকে এগোবে |

   </blockquote>
   </details>

2. **In a flowchart, a diamond generally stands for -----------------------** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) Start/End  
   (b) Decision  
   (c) Processing  
   (d) Input / output

   answer: b — Decision  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Decision।** Diamond-এর ভেতরে একটি প্রশ্ন থাকে, আর উত্তর অনুযায়ী পথ দুই ভাগ হয়।

   **আগে বেসিকটা বুঝি**

   **Flowchart** হলো কাজের ধাপ ছবিতে দেখানো। এক এক আকৃতি এক এক ধরনের কাজ বোঝায়। বেশির ভাগ ধাপে একটি কাজ করে পরেরটিতে চলে যাওয়া হয়। কিন্তু কখনো থেমে ভাবতে হয়: "বৃষ্টি হচ্ছে? হ্যাঁ হলে ছাতা নাও, না হলে এমনি বেরোও।" এই সিদ্ধান্ত নেওয়ার জায়গাটিই **Decision**।

   **এবার প্রশ্নটা সমাধান করি**

   একটি সংখ্যা 0-এর চেয়ে বড় কি না, সেটা দেখার flowchart:

   ![Diamond-এর ভেতরে x > 0 ?; Yes গেলে positive ছাপাও, No গেলে not positive ছাপাও](images/c-programming-flowchart-diamond-yes-no-0163.svg)
   *Diamond-এ ঢোকে একটি তীর, বেরোয় দুটি।*

   - ধাপ ১: Diamond-এর ভেতরে শর্ত `x > 0 ?`।
   - ধাপ ২: `x` = 5 হলে উত্তর Yes, বাম পথে যায়। `x` = -2 হলে No, ডান পথে যায়।
   - ধাপ ৩: শর্ত দেখে পথ বাছা মানে সিদ্ধান্ত নেওয়া, তাই diamond = **Decision**। C-র `if-else` আঁকতে এটিই লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Start/End আঁকা হয় oval বা গোল প্রান্তের ঘর দিয়ে (Terminal)।
   - (c) Processing আঁকা হয় rectangle দিয়ে, যেমন `sum = a + b`।
   - (d) Input/Output আঁকা হয় parallelogram (হেলানো চারকোনা) দিয়ে, যেমন "Read x"।

   **পরীক্ষার জন্য মনে রাখুন**

   - Oval = Start/End, rectangle = process, parallelogram = input/output, diamond = decision, circle = connector।
   - Diamond থেকে সাধারণত **দুটি** পথ বের হয়: Yes/No বা True/False।
   - Loop-ও diamond দিয়ে আঁকা হয়। একটি পথ ঘুরে আগের ধাপে ফেরে, অন্যটি loop থেকে বেরিয়ে যায়।
   - সহজ সূত্র: ঘর থেকে একটি পথ বেরোলে সেটি কাজ, দুটি পথ বেরোলে সেটি সিদ্ধান্ত।

   </blockquote>
   </details>
