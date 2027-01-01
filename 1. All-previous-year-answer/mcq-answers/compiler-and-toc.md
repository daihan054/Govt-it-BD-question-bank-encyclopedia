<!-- TOC START -->
**Table of Contents** — 2 subtopics · 17 questions

- [Automata & Formal Languages (14)](#automata--formal-languages-14)
- [Compiler Design (3)](#compiler-design-3)

<!-- TOC END -->

---

## Automata & Formal Languages (14)

1. **Which one is an example of non-turing machine type of language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Python  
    খ) Java  
    গ) SQL  
    ঘ) C++

   answer: গ — SQL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) SQL।** SQL দিয়ে database-কে প্রশ্ন করা যায়, কিন্তু সাধারণ SQL দিয়ে যেকোনো program লেখা যায় না।

   **আগে বেসিকটা বুঝি**

   - **Turing machine** হলো কাগজে-কলমে কল্পনা করা একটি খুব সরল computer। যে হিসাব ধাপে ধাপে নিয়ম মেনে করা যায়, তা এই machine-ও করতে পারে।
   - যে language দিয়ে Turing machine-এর সব কাজ করা যায়, তাকে বলে **Turing-complete**। সহজ করে বললে, এতে তিনটি জিনিস থাকে: মান জমা রাখা (variable), সিদ্ধান্ত নেওয়া (`if`), আর যতবার দরকার ততবার একই কাজ করা (`while` loop বা recursion)।
   - প্রশ্নের "non-turing machine type" মানে এমন language, যা Turing-complete **নয়**।

   **এবার প্রশ্নটা সমাধান করি**

   SQL-এ আমরা এমন লিখি:

   ```sql
   SELECT name FROM student WHERE marks > 80;
   ```

   - ধাপ ১: এখানে শুধু বলা হলো **কী** চাই: 80-এর বেশি পাওয়া student-দের নাম। **কীভাবে** খুঁজতে হবে, তা database নিজে ঠিক করে। এমন language-কে বলে **declarative** language।
   - ধাপ ২: Loop লেখার কোনো জায়গা নেই। সাধারণ SQL table থেকে data বাছাই, জোড়া লাগানো আর group করার কাজেই সীমিত।
   - ধাপ ৩: ইচ্ছেমতো loop বা recursion না থাকায় সব algorithm এতে লেখা যায় না। তাই চারটির মধ্যে উত্তর SQL।

   **একটি সতর্কতা:** SQL:1999 standard-এ `WITH RECURSIVE` যোগ হয়েছে। এটি ধরলে SQL-ও তত্ত্বের দিক থেকে Turing-complete। প্রশ্নটি recursion ছাড়া সাধারণ SQL ধরে করা।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Python-এ variable, `if`, `while` ও recursion সবই আছে, তাই এটি Turing-complete।
   - (খ) Java-ও সব ধরনের কাজের (general-purpose) language এবং Turing-complete।
   - (ঘ) C++-ও একই কারণে Turing-complete।

   **পরীক্ষার জন্য মনে রাখুন**

   - C, C++, Java, Python: general-purpose, Turing-complete।
   - সাধারণ SQL: declarative query language, Turing-complete নয়।
   - PL/SQL ও T-SQL হলো SQL-এর সঙ্গে loop ও `if` যোগ করা রূপ, তাই এগুলো Turing-complete।
   - HTML হলো markup language। এটি page-এর গঠন লেখে, হিসাব করে না।
   - Machine-এর ক্ষমতার ক্রম: Finite automaton < Pushdown automaton < Turing machine।

   </blockquote>
   </details>

2. **Which of the following matches <variable> defined below in BNF?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 871]*
   ```
   <number> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
   <letter> ::= A | B | C | D | E | F
   <letter-and-number> ::= <letter> | <number> | _
   <variable> ::= <letter> | <variable> <letter-and-number>
   ```

   (a) _B39  
   (b) 246  
   (c) 3E5  
   (d) F5_3

   answer: d — F5_3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) F5_3।** নিয়ম অনুযায়ী `<variable>`-এর প্রথম অক্ষর A থেকে F-এর একটি হতেই হবে, আর তা শুধু `F5_3`-তে আছে।

   **আগে বেসিকটা বুঝি**

   **BNF** (Backus–Naur Form) হলো একটি language-এর লেখার নিয়ম প্রকাশ করার পদ্ধতি। চিহ্নগুলোর মানে:

   - `::=` মানে "এভাবে তৈরি হয়"।
   - `|` মানে "অথবা"।
   - `< >`-এর ভেতরে থাকে একটি নিয়মের নাম। একে বলে **non-terminal**। আর `A`, `5`, `_`-এর মতো আসল অক্ষরকে বলে **terminal**।

   এবার প্রশ্নের চারটি নিয়ম পড়ি:

   | নিয়ম | সহজ কথায় |
   |---|---|
   | `<number>` | 0 থেকে 9-এর যেকোনো একটি digit |
   | `<letter>` | A থেকে F-এর যেকোনো একটি letter |
   | `<letter-and-number>` | একটি letter, অথবা একটি digit, অথবা `_` |
   | `<variable>` | একটি letter, অথবা একটি তৈরি `<variable>`-এর **ডানে** আরও একটি letter, digit বা `_` |

   শেষ নিয়মটি নিজেকেই আবার ব্যবহার করে। একে বলে **recursion**। এর ফল: শুরু হবে একটি letter দিয়ে, তারপর ডান পাশে ইচ্ছেমতো অক্ষর যোগ করা যাবে।

   **এবার প্রশ্নটা সমাধান করি**

   `F5_3` তৈরি করে দেখি:

   | ধাপ | কী যোগ হলো | এখন `<variable>` |
   |---|---|---|
   | ১ | `F` (একটি letter) | `F` |
   | ২ | `5` (একটি digit) | `F5` |
   | ৩ | `_` | `F5_` |
   | ৪ | `3` (একটি digit) | `F5_3` |

   প্রতিটি ধাপ নিয়ম মেনেছে, তাই `F5_3` একটি সঠিক `<variable>`।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `_B39` শুরু হয়েছে `_` দিয়ে। `_` শুধু পরে বসতে পারে, শুরুতে নয়।
   - (b) `246` শুরু হয়েছে digit দিয়ে।
   - (c) `3E5`-ও শুরু হয়েছে digit `3` দিয়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - এমন প্রশ্নে আগে **প্রথম অক্ষরটি** দেখুন। বেশির ভাগ ভুল অপশন সেখানেই বাদ পড়ে।
   - `<A> ::= <A> x`-এর মতো নিয়মে নিজের নাম সবার বামে থাকে, তাই এর নাম **left recursion**।
   - এই grammar-এ `G` বা `Z` চলবে না, কারণ letter শুধু A থেকে F।
   - BNF দিয়ে **context-free grammar** লেখা হয়, যা compiler-এর syntax analysis ধাপে কাজে লাগে।

   </blockquote>
   </details>

3. **How many derivation steps are required to get 'aab' from the grammar A → aA | a | b?** *[Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 894]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 3।** `aab`-তে তিনটি অক্ষর আছে, আর এই grammar প্রতি ধাপে ঠিক একটি করে অক্ষর বসায়।

   **আগে বেসিকটা বুঝি**

   **Grammar** মানে string (অক্ষরের সারি) তৈরি করার কিছু নিয়ম। `A → aA | a | b`-এর অংশগুলো দেখি:

   - বড় হাতের `A` হলো **non-terminal**। এটি একটি ফাঁকা জায়গার মতো, যাকে পরে বদলাতে হবে।
   - ছোট হাতের `a` ও `b` হলো **terminal**, অর্থাৎ আসল অক্ষর। এগুলো আর বদলায় না।
   - `→` মানে "বদলে লেখা যায়", `|` মানে "অথবা"।

   তাই `A`-কে তিনভাবে বদলানো যায়: `aA`, `a` অথবা `b`।

   শুরুর `A` থেকে একটার পর একটা বদল করে string বানানোকে বলে **derivation**। একবার বদল করা মানে **এক step**।

   **এবার প্রশ্নটা সমাধান করি**

   | Step | কোন নিয়ম | ফল |
   |---|---|---|
   | শুরু | | `A` |
   | 1 | `A → aA` | `aA` |
   | 2 | `A → aA` | `aaA` |
   | 3 | `A → b` | `aab` |

   Step 3-এর পরে আর কোনো `A` নেই, তাই কাজ শেষ। মোট **3** step।

   প্রথম দুবার `A → aA` নিতে হলো, কারণ `a` বসানোর পরও আমাদের আরেকটি `A` হাতে রাখা দরকার ছিল। শেষে `b` বসিয়ে `A`-কে সরিয়ে দিলাম।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 4 হবে না, কারণ Step 3-এর পরে বদলানোর মতো কোনো `A` নেই। শুরুর `A`-কেও এক step ধরে ফেললে এই ভুল হয়।
   - (c) 2 step-এ সম্পূর্ণ string বানালে তার length হয় মাত্র 2, যেমন `aa` বা `ab`।
   - (d) 1 step-এ পাওয়া যায় শুধু `aA`, `a` বা `b`।

   **পরীক্ষার জন্য মনে রাখুন**

   - এই grammar-এ n অক্ষরের string বানাতে ঠিক **n** step লাগে।
   - সব grammar-এ এই shortcut চলে না। যেমন `S → AB`-তে কোনো terminal বসে না, তবু সেটি এক step।
   - **Leftmost derivation**: প্রতিবার সবচেয়ে বামের non-terminal আগে বদলানো। **Rightmost derivation**: সবচেয়ে ডানেরটি আগে।
   - `A → aA`-তে non-terminal ডান পাশে, তাই এটি **right-linear grammar**। এর language সব সময় **regular**।
   - এই grammar-এর string-গুলো: যত খুশি `a`, আর শেষে একটি `a` বা `b`।

   </blockquote>
   </details>

4. **Which of the following operations is eligible in a Push Down Automaton?** *[Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 908]*  
   (a) Delete  
   (b) Push  
   (c) Insert  
   (d) None of these

   answer: b — Push  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Push।** Pushdown automaton-এর একটি stack থাকে, আর stack-এ নতুন কিছু রাখার কাজের নামই push।

   **আগে বেসিকটা বুঝি**

   - **Automaton** হলো একটি কল্পিত machine। এটি input-এর অক্ষর একটি একটি করে পড়ে, শেষে বলে string-টি "গ্রহণ" নাকি "বাতিল"।
   - সাধারণ **finite automaton**-এর আলাদা memory নেই। তাই ইচ্ছেমতো বড় সংখ্যা গুনে মনে রাখতে পারে না।
   - **Pushdown Automaton (PDA)** = finite automaton + একটি **stack**। Stack হলো থালার স্তূপের মতো memory: শুধু উপর থেকে রাখা ও তোলা যায়। শেষে রাখা জিনিস আগে ওঠে, একে বলে **LIFO** (Last In, First Out)।

   Stack-এ দুটি মূল কাজ:

   - **Push**: সবার উপরে একটি symbol রাখা।
   - **Pop**: সবার উপরের symbol-টি তুলে ফেলা।

   **এবার প্রশ্নটা সমাধান করি**

   Stack কেন লাগে, একটি উদাহরণে দেখি। ধরুন এমন string চাই যাতে আগে কিছু `a`, পরে **ঠিক ততগুলো** `b`। যেমন `aabb`।

   ![aabb পড়ার সময় stack: Z থেকে শুরু, দুবার A push, তারপর দুবার pop করে আবার শুধু Z](images/compiler-and-toc-pda-stack-aabb-0004.svg)
   *বাম থেকে ডানে দেখুন: প্রতি `a`-তে একটি A যোগ হয়, প্রতি `b`-তে একটি A সরে যায়।*

   - ধাপ ১: `Z` হলো stack-এর তলার চিহ্ন, শুরু থেকেই থাকে।
   - ধাপ ২: দুটি `a` পড়ে দুবার **push** হলো।
   - ধাপ ৩: দুটি `b` পড়ে দুবার **pop** হলো।
   - ধাপ ৪: শেষে আবার শুধু `Z`। মানে `a` ও `b` সমান, string গ্রহণ।

   অপশনের মধ্যে এই machine-এর কাজ একটিই আছে: **Push**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Delete বলতে যেকোনো জায়গা থেকে মুছে ফেলা বোঝায়। Stack-এ শুধু উপরেরটি সরানো যায়, আর তার নাম pop।
   - (c) Insert বলতে যেকোনো জায়গায় ঢোকানো বোঝায়। Stack-এ মাঝখানে কিছু ঢোকানো যায় না।
   - (d) সঠিক উত্তর (b)-তে আছে, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - PDA চেনে **context-free language**।
   - PDA লেখা হয় 7-tuple দিয়ে: (Q, Σ, Γ, δ, q₀, Z₀, F)। এর মধ্যে Γ হলো stack-এর symbol-এর set, Z₀ হলো শুরুর stack symbol।
   - PDA string গ্রহণ করতে পারে final state দিয়ে অথবা stack খালি করে। সাধারণ (nondeterministic) PDA-তে দুটির ক্ষমতা সমান।
   - একটি stack দিয়ে aⁿbⁿ মেলানো যায়, কিন্তু aⁿbⁿcⁿ মেলানো যায় না।

   </blockquote>
   </details>

5. **Complement of a regular set is-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 893], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 500 (ET: ANZA)]*  
   (a) CFG  
   (b) regular  
   (c) CSG  
   (d) None of these

   answer: b — regular  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) regular।** যে machine একটি regular set চেনে, তার "হ্যাঁ" আর "না" উল্টে দিলেই complement চেনার machine পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **Regular set** (বা regular language) হলো string-এর এমন একটি দল, যাকে একটি **DFA** চিনতে পারে।
   - **DFA** হলো কয়েকটি state (অবস্থা) নিয়ে তৈরি সরল machine। প্রতিটি অক্ষর পড়ে সে নির্দিষ্ট একটি state-এ যায়। পড়া শেষে **accepting state**-এ থাকলে string গ্রহণ, না থাকলে বাতিল।
   - **Complement** মানে "বাকি সব"। L-এ যেসব string নেই, সেগুলো নিয়ে L-এর complement।

   উদাহরণ: 0 ও 1 দিয়ে লেখা যেসব string-এ 1-এর সংখ্যা জোড়, তারা L। তাহলে complement হলো যেসব string-এ 1-এর সংখ্যা **বিজোড়**।

   **এবার প্রশ্নটা সমাধান করি**

   ![দুটি DFA: বামে E state accepting (জোড়), ডানে একই machine-এ O state accepting (বিজোড়)](images/compiler-and-toc-dfa-complement-swap-0005.svg)
   *জোড়া গোল দাগ মানে accepting state। দুই পাশে তীরগুলো একই, শুধু জোড়া দাগ জায়গা বদলেছে।*

   - ধাপ ১: বামের DFA-তে E মানে "এ পর্যন্ত জোড়", O মানে "এ পর্যন্ত বিজোড়"। E accepting, তাই এটি L চেনে।
   - ধাপ ২: Accepting আর non-accepting state অদলবদল করি। এখন O accepting।
   - ধাপ ৩: আগে যে string বাতিল হতো, এখন ঠিক সেগুলোই গ্রহণ হয়। এটাই complement।
   - ধাপ ৪: নতুন machine-টিও একটি DFA। তাই complement-ও **regular**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) CFG (context-free grammar) আরও বড় একটি দলের grammar। প্রতিটি regular set context-free-ও বটে, কিন্তু সবচেয়ে সঠিক ও নির্দিষ্ট উত্তর regular।
   - (c) CSG (context-sensitive grammar)-এর দল তার চেয়েও বড়, তাই এটিও নির্দিষ্ট উত্তর নয়।
   - (d) সঠিক উত্তর (b)-তে আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   কোনো কাজ করার পরও ফল একই দলে থাকলে বলা হয় দলটি ওই কাজে **closed**।

   | কাজ | Regular | Context-free |
   |---|---|---|
   | Union, Concatenation, Kleene star | closed | closed |
   | Intersection | closed | closed নয় |
   | Complement | closed | closed নয় |
   | Difference | closed | closed নয় |

   - অদলবদলের আগে DFA-টি complete হতে হবে, মানে প্রতিটি state-এ প্রতিটি অক্ষরের জন্য তীর থাকবে। না থাকলে একটি **dead state** যোগ করতে হয়।
   - NFA-তে সরাসরি অদলবদল করলে ভুল হতে পারে। আগে NFA থেকে DFA বানাতে হয়।

   </blockquote>
   </details>

6. **Number of steps required to get 'aab' from A→ aA|a|b—** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 12 (ET: BIBM)], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 500 (ET: ANZA)]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 3।** `A`-কে তিনবার বদলালেই `aab` পাওয়া যায়: A ⇒ aA ⇒ aaA ⇒ aab।

   **আগে বেসিকটা বুঝি**

   `A→ aA|a|b` একটি **grammar**, মানে string বানানোর নিয়ম। এটি বলছে, যেখানে `A` দেখবেন, সেখানে তিনটির যেকোনো একটি বসাতে পারবেন:

   - `aA`: একটি `a` বসল, আর কাজ চালিয়ে যাওয়ার জন্য একটি `A` রয়ে গেল।
   - `a`: একটি `a` বসল, কাজ শেষ।
   - `b`: একটি `b` বসল, কাজ শেষ।

   প্রতিবার এমন একটি বদলকে বলে একটি **derivation step**। বড় হাতের `A` (non-terminal) আর না থাকলে string তৈরি শেষ।

   **এবার প্রশ্নটা সমাধান করি**

   উল্টো দিক থেকে ভাবুন। `aab`-এর শেষে `b` আছে, তাই শেষ বদলটি অবশ্যই `A → b`। তার আগে দুটি `a` লাগবে, তাই দুবার `A → aA`।

   ![aab-এর parse tree: A থেকে a ও A, আবার a ও A, শেষে b](images/compiler-and-toc-derivation-tree-aab-0006.svg)
   *নীল গোলগুলো গুনুন: তিনটি `A`, প্রতিটি একবার করে বদলেছে। সবুজ অক্ষরগুলো উপর থেকে নিচে পড়লে `aab`।*

   - ধাপ ১: A ⇒ aA
   - ধাপ ২: aA ⇒ aaA
   - ধাপ ৩: aaA ⇒ aab

   মোট **3** step।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 4 ভুল, কারণ তিনটি বদলের পর আর কোনো `A` বাকি থাকে না।
   - (c) 2 ভুল। দুই step-এর পর হাতে থাকে `aaA`, যা এখনো অসম্পূর্ণ।
   - (d) 1 ভুল। এক step-এ বড়জোর এক অক্ষরের string শেষ করা যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - এই ছবির নাম **parse tree** বা derivation tree। Step সংখ্যা = tree-তে যতগুলো non-terminal আছে।
   - একই string-এর দুটি আলাদা parse tree থাকলে grammar-টি **ambiguous**। এখানে `aab`-এর tree একটিই।
   - `aab`-এর মতো এখানে `aaaa` বানাতে লাগবে 4 step, কারণ প্রতি step-এ একটি অক্ষর বসে।
   - `ba` এই grammar থেকে বানানো যায় না, কারণ `b` বসালে আর কোনো `A` থাকে না।

   </blockquote>
   </details>

7. **Which of the operation is eligible in Push Down Automate?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 510 (ET: ANZA)]*  
   (a) Delete  
   (b) Pushod  
   (c) Insert  
   (d) None of these

   answer: b — Pushod  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Pushod।** এটি আসলে "Push" শব্দের ছাপার ভুল, আর push হলো Push Down Automata-র stack-এ কিছু রাখার কাজ।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে "Push Down Automate" বলতে **Pushdown Automata (PDA)** বোঝানো হয়েছে। নামটি ভেঙে দেখি:

   - **Automata**: নিয়ম মেনে input-এর অক্ষর একটি একটি করে পড়া কল্পিত machine।
   - **Pushdown**: এর সঙ্গে একটি **stack** আছে। Stack এমন memory, যেখানে শুধু উপর থেকে জিনিস রাখা ও তোলা যায়, একগাদা বইয়ের মতো।

   তাই PDA stack-এ দুটি মূল কাজ করে: উপরে রাখা (**push**) আর উপর থেকে তোলা (**pop**)।

   **এবার প্রশ্নটা সমাধান করি**

   বন্ধনী `(())` ঠিকমতো মিলেছে কি না, PDA কীভাবে দেখে, সেটি খেয়াল করুন। নিয়ম: `(` পেলে push, `)` পেলে pop।

   | পড়ল | কাজ | Stack-এ আছে |
   |---|---|---|
   | `(` | push | `(` |
   | `(` | push | `((` |
   | `)` | pop | `(` |
   | `)` | pop | খালি |

   পড়া শেষে stack খালি, তাই সব বন্ধনী মিলেছে। পুরো কাজ হলো শুধু push আর pop দিয়ে। অপশনে pop নেই, push-এর কাছাকাছি আছে শুধু (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Delete stack-এর কাজের নাম নয়। উপরের জিনিস সরানোর নাম pop, আর মাঝখান থেকে কিছু সরানো যায় না।
   - (c) Insert-ও stack-এর কাজের নাম নয়। এটি list বা array-র মতো জায়গায় বলা হয়, যেখানে মাঝখানেও ঢোকানো যায়।
   - (d) ছাপার ভুল ধরে নিলে (b) সঠিক, তাই এটি নেওয়া যাবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - PDA = finite automaton + stack।
   - PDA-র চেনা উদাহরণ: aⁿbⁿ, মেলানো বন্ধনী, আর palindrome (উল্টো দিক থেকেও একই, যেমন `abba`)।
   - Nondeterministic PDA-র ক্ষমতা deterministic PDA-র চেয়ে **বেশি**। অথচ DFA ও NFA-র ক্ষমতা সমান।
   - একটির বদলে **দুটি** stack দিলে machine-টির ক্ষমতা Turing machine-এর সমান হয়।

   </blockquote>
   </details>

8. **Which of the following is the regular expression to represent all the binary strings with odd number of 1's?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 88 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 945]*  
   a. 0*(10*1)*11  
   b. 0*(10*1)*10*  
   c. (0*10*1)*0*10*  
   d. (0*10*)*1(0*10*)*

   answer: c — (0*10*1)*0*10*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) `(0*10*1)*0*10*`।** এটি আগে জোড়ায় জোড়ায় 1 বসায়, শেষে আরও একটি 1 বসায়, তাই মোট 1 সব সময় বিজোড়।

   **আগে বেসিকটা বুঝি**

   **Regular expression** হলো অনেকগুলো string-কে এক লাইনে বর্ণনা করার pattern। এখানে লাগবে:

   - `0` বা `1`: ঠিক ওই অক্ষরটি একবার।
   - `*`: এর আগের জিনিসটি **শূন্য বা তার বেশি** বার। যেমন `0*` মানে কিছু না, `0`, `00`, `000` ...
   - `( )`: ভেতরের পুরোটা এক দল। `(...)*` মানে পুরো দলটি বারবার।

   বিজোড় সংখ্যা মানে "কয়েক জোড়া + আরও একটি"। যেমন 5 = 2 + 2 + 1। আমাদের pattern-ও এই কথাটিই বলবে।

   **এবার প্রশ্নটা সমাধান করি**

   `(0*10*1)*0*10*`-কে দুই ভাগে পড়ি:

   - ধাপ ১: `(0*10*1)*`-এর প্রতিটি দলে ঠিক **দুটি** 1। দল যদি k বার আসে, 1 হয় 2k টি।
   - ধাপ ২: `0*10*`-এ ঠিক **একটি** 1।
   - ধাপ ৩: মোট 1 = 2k + 1, যা সব সময় বিজোড়।
   - ধাপ ৪: বিজোড় সব string কি পাওয়া যায়? হ্যাঁ, কারণ প্রতিটি 1-এর আগে `0*` আছে আর শেষ 1-এর পরেও `0*` আছে। তাই 0 যেখানে খুশি বসতে পারে।

   উদাহরণ: `1101` = দল `11`, তারপর `01`।

   ![1-এর সংখ্যা বিজোড় চেনার DFA: E ও O দুটি state, 1 পড়লে state বদলায়, O accepting](images/compiler-and-toc-dfa-odd-ones-0008.svg)
   *একই language-এর machine: 1 পড়লে state বদলায়, 0 পড়লে বদলায় না।*

   **বাকি অপশনগুলো কেন ভুল**

   ছোট string বসিয়ে দেখলেই ধরা পড়ে:

   - (a) `0*(10*1)*11`: শেষে `11` বাধ্যতামূলক, তাই 1 হয় জোড়। যেমন `11` গ্রহণ করে, অথচ `1` বানাতে পারে না।
   - (b) `0*(10*1)*10*`: সবচেয়ে বড় ফাঁদ। শুধু বিজোড় string-ই দেয়, কিন্তু সব দেয় না। এক জোড়া শেষ হলেই পরের অক্ষর 1 হতে হয়, তাই `1101` বাদ পড়ে। কিছু answer key-তে (b) দেওয়া আছে, কিন্তু সেটি অসম্পূর্ণ।
   - (d) `(0*10*)*1(0*10*)*`: তারকা দেওয়া দলে ইচ্ছেমতো 1 আসে, তাই জোড় `11`-ও গ্রহণ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - বিজোড় 1: `(0*10*1)*0*10*` অথবা `0*(10*10*)*10*`।
   - জোড় 1: `(0*10*1)*0*`।
   - জোড়-বিজোড় চেনার DFA-তে মাত্র **2টি** state লাগে।
   - যাচাইয়ের জন্য `1`, `01`, `10`, `11`, `1101` প্রতিটি অপশনে বসান। সঠিকটি বিজোড়গুলো সব নেবে, `11` নেবে না।

   </blockquote>
   </details>

9. **Which of the following regular expressions represents the set of all the binary strings with an odd number of 1's?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)]*  
   a. 0*+(10*1) *10*  
   b. (0*+(10*1) *)10*n  
   c. 0*+10*1*10*  
   d. (0*+10) *1*10*

   answer: a — 0*+(10*1) *10*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) `0*+(10*1) *10*`।** অপশনগুলোতে ছাপার গোলমাল আছে। "জোড়ায় জোড়ায় 1, শেষে আরও একটি 1" এই সঠিক ধারণার সবচেয়ে কাছে আছে (a)।

   **আগে বেসিকটা বুঝি**

   Regular expression একটি pattern, যা একসঙ্গে অনেক string বোঝায়। চিহ্নগুলো:

   - `*`: আগের জিনিসটি শূন্য বা তার বেশি বার।
   - `+`: এখানে মানে **অথবা** (union), যোগ নয়।
   - `( )`: ভেতরের সবটা এক দল।

   1-এর সংখ্যা বিজোড় করতে চাই "কয়েক জোড়া 1" আর "আরও একটি 1"। প্রতিটি অংশ আলাদা করে লিখি:

   - `10*1`: এক জোড়া 1, মাঝে যত খুশি 0।
   - `(0 + 10*1)*`: একটি 0 **অথবা** এক জোড়া 1, এভাবে যতবার খুশি। ফলে 1 থাকে জোড় সংখ্যায়।
   - `10*`: শেষের একটি 1, তারপর যত খুশি 0।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অংশগুলো জুড়লে নির্ভুল expression হয় `(0 + 10*1)*10*`। এতে 1 = জোড় + 1 = বিজোড়।
   - ধাপ ২: (a)-তে একই টুকরোগুলো একই ক্রমে আছে: `0*`, `+`, `10*1`, `*`, `10*`। মনে হয় ছাপার সময় bracket সরে গেছে। `(0*+10*1)*10*` লেখা থাকলে সেটি একদম সঠিক হতো।
   - ধাপ ৩: তাই পরীক্ষার উত্তর (a)।

   **সতর্কতা:** ছাপা অক্ষরে অক্ষরে পড়লে (a)-ও পুরো ঠিক নয়। তখন এর মানে "`0*` **অথবা** `(10*1)*10*`"। প্রথম ভাগ `00`-এর মতো string নেয়, যাতে কোনো 1 নেই। আবার `01` বাদ পড়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) শেষে একটি বাড়তি `n` আছে, যা binary string-এর অক্ষরই নয়। `n` বাদ দিলেও ছাপা রূপে `1101` পাওয়া যায় না।
   - (c) `0*+10*1*10*`: ডান ভাগে কমপক্ষে দুটি 1 লাগে, তাই `1` পাওয়া যায় না। আবার `11` গ্রহণ করে, যেখানে 1 জোড়।
   - (d) `(0*+10) *1*10*`: `1*` যত খুশি 1 বসাতে পারে, তাই জোড় `11`-ও চলে আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   - বিজোড় 1: `(0 + 10*1)*10*` = `(0*10*1)*0*10*` = `0*(10*10*)*10*`।
   - জোড় 1: `(0 + 10*1)*`।
   - বইয়ে `+` দুই অর্থে আসে: মাঝখানে বসলে "অথবা", উপরে ছোট করে (superscript) বসলে "এক বা তার বেশি বার"।
   - ছাপা সন্দেহজনক হলে `1`, `01`, `11` ও `1101` বসিয়ে সবচেয়ে কাছের অপশন বাছুন।

   </blockquote>
   </details>

10. **Which one of the following regular expressions represents the set of all binary strings with an odd number of 1's?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 185 (ET: N/A)]*  
   a) ((0+1)*1(0+1)*1)*10*  
   b) (0*10*10*)*0*1  
   c) 1*+(1*01*0)*1*  
   d) None

   answer: d — None  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) None।** (a), (b), (c)-র প্রতিটিতেই এমন অন্তত একটি string পাওয়া যায়, যেখানে pattern-টি ভুল করে।

   **আগে বেসিকটা বুঝি**

   **Regular expression** একটি pattern, যা অনেক string একসঙ্গে বোঝায়। `*` মানে আগের জিনিসটি শূন্য বা তার বেশি বার, `+` মানে **অথবা**। তাই `(0+1)*` মানে 0 ও 1 দিয়ে যেকোনো string।

   একটি expression সঠিক হতে হলে **দুটি** শর্তই মানতে হবে:

   - বিজোড় সংখ্যক 1-এর **সব** string দেবে, একটিও বাদ যাবে না।
   - জোড় সংখ্যক 1-এর **কোনো** string দেবে না।

   তাই ভুল প্রমাণ করতে একটি উল্টো উদাহরণই যথেষ্ট।

   **এবার প্রশ্নটা সমাধান করি**

   `01`, `10` (একটি 1, নেওয়া উচিত) আর `11`, `1111` (জোড়, নেওয়া উচিত নয়) বসিয়ে দেখি:

   | অপশন | যেখানে ধরা পড়ে | কেন |
   |---|---|---|
   | (a) | `01` নেয় না, `1111` নেয় | নিচে দেখুন |
   | (b) | `10` নেয় না | expression-এর শেষে `1` বাধ্যতামূলক |
   | (c) | `10` নেয় না, `11` নেয় | এটি আসলে 0 গোনে, 1 নয় |

   তিনটিই বাদ, তাই উত্তর **None**। সঠিক একটি expression হতো `0*(10*10*)*10*`: শুরুতে 0, তারপর জোড়ায় জোড়ায় 1, শেষে আরও একটি 1।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `((0+1)*1(0+1)*1)*10*`: দলের ভেতরের `(0+1)*` নিজেও 1 নিতে পারে। তাই একটি দল `111` হতে পারে, তার সঙ্গে শেষের `1` মিলে `1111`, মানে চারটি 1। আবার দল শূন্যবার এলে শুরুতে সরাসরি `1` চাই, তাই `01` হয় না।
   - (b) `(0*10*10*)*0*1`: 1-এর সংখ্যা ঠিকই বিজোড় থাকে, কিন্তু শেষ অক্ষর সব সময় 1। তাই `10`, `100`, `010` বাদ পড়ে।
   - (c) `1*+(1*01*0)*1*`: প্রতিটি দলে দুটি 0 আছে, 1 যত খুশি। এটি **জোড় সংখ্যক 0**-এর expression।

   **পরীক্ষার জন্য মনে রাখুন**

   | Language | Regular expression |
   |---|---|
   | বিজোড় সংখ্যক 1 | `0*(10*10*)*10*` |
   | জোড় সংখ্যক 1 | `0*(10*10*)*` |
   | জোড় সংখ্যক 0 | `(1*01*0)*1*` |
   | শেষে 1 | `(0+1)*1` |

   - একই প্রশ্ন GATE CSE 2020-তেও এসেছিল। সেখানেও কোনো অপশন সঠিক ছিল না।
   - "None" থাকলে প্রতিটি অপশনকে ছোট string দিয়ে ভাঙার চেষ্টা করুন।

   </blockquote>
   </details>

11. **Which one of the following regular expressions represents the set of all binary strings with an even number of 0's?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 994]*  
   (a) ((0+1)*1(0+1)*1)*10*  
   (b) (0*10*10*)*0*1  
   (c) 1*+(1*01*0)*1*  
   (d) None

   answer: c — 1*+(1*01*0)*1*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) `1*+(1*01*0)*1*`।** এর প্রতিটি দলে ঠিক দুটি 0 আছে, তাই মোট 0 সব সময় জোড়।

   **আগে বেসিকটা বুঝি**

   Regular expression হলো string-এর pattern। এই প্রশ্নে তিনটি চিহ্ন জানলেই চলে:

   - `*`: আগের জিনিসটি শূন্য বা তার বেশি বার।
   - `+`: **অথবা**।
   - `( )`: ভেতরের সবটা এক দল।

   "জোড় সংখ্যক 0" মানে 0টি, 2টি, 4টি ... শূন্যও জোড়, তাই `111`-এর মতো string-ও এই দলে পড়ে। 1 কতটি, তাতে কিছু যায় আসে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `1*01*0` দলটি পড়ি: কিছু 1, একটি **0**, কিছু 1, আরেকটি **0**। অর্থাৎ ঠিক দুটি 0।
   - ধাপ ২: `(1*01*0)*` মানে দলটি k বার। 0 হয় 2k টি, সব সময় জোড়।
   - ধাপ ৩: শেষের `1*` শুধু 1 যোগ করে, 0-এর সংখ্যা বদলায় না।
   - ধাপ ৪: শুরুর `1* +` মানে "অথবা শুধু 1"। শুধু 1-এর string-এ 0 আছে শূন্যটি, তাই সেটিও ঠিক।

   জোড় 0-এর যেকোনো string-কে প্রতি **দ্বিতীয় 0-এর পরে** কেটে এই pattern-এ ফেলা যায়:

   | String | কাটার পর | 0-এর সংখ্যা |
   |---|---|---|
   | `0110` | `0110` | 2 |
   | `10011` | `100` + `11` | 2 |
   | `010100` | `010` + `100` | 4 |
   | `111` | `111` (শেষের `1*`) | 0 |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `((0+1)*1(0+1)*1)*10*`: অন্তত একটি 1 লাগবেই, তাই `00` হয় না। আবার `10` নেয়, যেখানে 0 একটি (বিজোড়)।
   - (b) `(0*10*10*)*0*1`: শেষে 1 লাগবেই, তাই `00` হয় না। আবার `01` নেয়, যেখানে 0 একটি।
   - (d) None হবে না, কারণ (c) সঠিক। বিজোড় 1-এর প্রশ্নে এই একই অপশনগুলোর উত্তর ছিল None, তাই প্রশ্নে 0 নাকি 1 চেয়েছে, খেয়াল করুন।

   **পরীক্ষার জন্য মনে রাখুন**

   | Language | Regular expression |
   |---|---|
   | জোড় সংখ্যক 0 | `(1*01*0)*1*` |
   | বিজোড় সংখ্যক 0 | `1*0(1*01*0)*1*` |
   | জোড় সংখ্যক 1 | `(0*10*1)*0*` |

   - 0 ও 1 অদলবদল করলেই "জোড় 0"-এর expression থেকে "জোড় 1"-এরটি পাওয়া যায়।
   - জোড় চাইলে empty string (কিছু না থাকা string)-ও গ্রহণ হতে হবে, কারণ তাতে 0 আছে শূন্যটি।

   </blockquote>
   </details>

12. **Pushdown Automata (PDA) is equivalent in power to:** *[49th Special BCS NPU PreliAna 688], [49th Special BCS (Computer Science) NPU PreliAna 840]*  
   (a) Regular expressions  
   (b) Context-free grammars  
   (c) Context-sensitive grammars  
   (d) Turing machines

   answer: b — Context-free grammars  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Context-free grammars।** যেসব language context-free grammar দিয়ে বানানো যায়, PDA ঠিক সেগুলোই চিনতে পারে।

   **আগে বেসিকটা বুঝি**

   একটি language-কে দুই দিক থেকে দেখা যায়:

   - **Grammar** string **তৈরি** করে, কিছু নিয়ম মেনে।
   - **Automaton** (কল্পিত machine) string **যাচাই** করে, বলে সেটি language-এ আছে কি না।

   "Equivalent in power" মানে grammar যতগুলো language বানাতে পারে, machine ঠিক ততগুলোই চিনতে পারে, কমও নয় বেশিও নয়।

   - **PDA** (Pushdown Automaton) = finite automaton + একটি **stack**। Stack হলো এমন memory, যেখানে শুধু উপর থেকে রাখা ও তোলা যায়।
   - **Context-free grammar (CFG)**: এর প্রতিটি নিয়মের বামে থাকে শুধু একটি non-terminal, যেমন `S → aSb | ab`।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `S → aSb | ab` থেকে পাই `ab`, `aabb`, `aaabbb` ... মানে সমান সংখ্যক `a` ও `b`।
   - ধাপ ২: PDA এটি চেনে সহজে: প্রতি `a`-তে stack-এ একটি জিনিস রাখে, প্রতি `b`-তে একটি তোলে। শেষে stack ফাঁকা হলে সংখ্যা মিলেছে।
   - ধাপ ৩: প্রমাণিত নিয়ম হলো, যেকোনো CFG থেকে PDA বানানো যায়, আবার যেকোনো PDA থেকে CFG। তাই দুটির ক্ষমতা সমান।

   চার ধরনের grammar আর তাদের machine-এর সাজানো তালিকাকে বলে **Chomsky hierarchy**:

   ![Chomsky hierarchy: সবার ভেতরে Type 3 Regular, তার বাইরে Type 2 Context-free, তারপর Type 1 Context-sensitive, সবার বাইরে Type 0 Unrestricted](images/compiler-and-toc-chomsky-hierarchy-nested-0012.svg)
   *ভেতর থেকে বাইরে ক্ষমতা বাড়ে। সবুজ বাক্সটি PDA-র।*

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Regular expression-এর সমান হলো finite automaton। তার stack নেই, তাই aⁿbⁿ মেলাতে পারে না। এটি PDA-র চেয়ে দুর্বল।
   - (c) Context-sensitive grammar-এর সমান হলো linear bounded automaton। এটি PDA-র চেয়ে শক্তিশালী, aⁿbⁿcⁿ-ও চেনে।
   - (d) Turing machine সবচেয়ে শক্তিশালী, এর জুড়ি unrestricted (Type 0) grammar।

   **পরীক্ষার জন্য মনে রাখুন**

   - Type 3 = FA, Type 2 = PDA, Type 1 = LBA, Type 0 = TM।
   - Type-এর সংখ্যা যত **কম**, ক্ষমতা তত **বেশি**।
   - DFA ও NFA-র ক্ষমতা সমান, কিন্তু nondeterministic PDA deterministic PDA-র চেয়ে শক্তিশালী।
   - দুটি stack থাকলে PDA-র ক্ষমতা Turing machine-এর সমান হয়ে যায়।

   </blockquote>
   </details>

13. **Which one is true for a DFA?** *[49th Special BCS (Computer Science) NPU PreliAna 838]*  
   (a) DFA can have ε-transitions  
   (b) DFA accepts all context-free languages  
   (c) DFA accepts regular languages  
   (d) DFA can have multiple transitions for the same input from a state

   answer: c — DFA accepts regular languages  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) DFA accepts regular languages।** DFA ঠিক সেই language-গুলোই চিনতে পারে, যাদের নাম regular language।

   **আগে বেসিকটা বুঝি**

   **DFA** মানে Deterministic Finite Automaton। শব্দ ধরে ধরে দেখি:

   - **Automaton**: একটি কল্পিত machine, যা input-এর অক্ষর একটি একটি করে পড়ে।
   - **Finite**: এর **state** (অবস্থা) সংখ্যায় সীমিত। আলাদা কোনো memory নেই।
   - **Deterministic**: পরের পথ আগে থেকেই নির্দিষ্ট। একটি state-এ একটি অক্ষর পড়লে যাওয়ার জায়গা **ঠিক একটি**।

   পড়া শেষে machine **accepting state**-এ থাকলে string গ্রহণ হয়।

   এর ভাই **NFA** (Nondeterministic Finite Automaton)-তে একই অক্ষরে একাধিক পথ থাকতে পারে, আবার কোনো পথ না-ও থাকতে পারে। কোনো অক্ষর না পড়েই state বদলানোকে বলে **ε-transition** (ε মানে "কিছু না")। এটিও শুধু NFA-তে চলে।

   ![শেষে 0 থাকা string চেনার DFA ও NFA; DFA-তে প্রতি অক্ষরে একটি পথ, NFA-তে q0 থেকে 0-তে দুটি পথ](images/compiler-and-toc-dfa-vs-nfa-0013.svg)
   *দুটিই "শেষে 0 আছে" এমন string চেনে। ডানে লাল অংশ দেখুন: 0 পড়ে q0-তেও থাকা যায়, q1-এও যাওয়া যায়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: বামের DFA-তে `10` দিন। q0-তে `1` পড়ে q0-তেই থাকে, তারপর `0` পড়ে q1-এ যায়। q1 accepting, তাই গ্রহণ।
   - ধাপ ২: "শেষে 0", "1-এর সংখ্যা জোড়" এমন সীমিত তথ্য মনে রাখলেই যে language চেনা যায়, তাকে বলে **regular language**।
   - ধাপ ৩: DFA আর regular expression দুটি একই দলের language বোঝায়। তাই (c) সত্য।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ε-transition DFA-তে নেই, আছে ε-NFA-তে।
   - (b) সব context-free language DFA চেনে না। যেমন aⁿbⁿ মেলাতে কতগুলো `a` এসেছে তা মনে রাখতে হয়, সেজন্য stack-ওয়ালা pushdown automaton লাগে।
   - (d) একই অক্ষরে একাধিক পথ থাকা NFA-র বৈশিষ্ট্য, DFA-র নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | DFA | NFA |
   |---|---|---|
   | এক state-এ এক অক্ষরে পথ | ঠিক 1টি | 0, 1 বা অনেক |
   | ε-transition | নেই | থাকতে পারে |
   | ক্ষমতা | regular language | regular language (সমান) |

   - DFA লেখা হয় 5-tuple দিয়ে: (Q, Σ, δ, q₀, F)।
   - যেকোনো NFA থেকে DFA বানানো যায়। পদ্ধতির নাম **subset construction**।
   - n state-এর NFA থেকে DFA বানালে সর্বোচ্চ 2ⁿ state হতে পারে।

   </blockquote>
   </details>

14. **Which one of the following regular expressions represents the language: the set of all binary strings having two consecutive 0s and two consecutive 1s?** *[BPDB Assistant Engineer (CSE) 24.02.2023 (ET: BUET)], [BITAC Assistant Programmer 27.10.2023 (ET: BUTEX)]*  
   a. (0+1) *0011 (0+1)* +(0+1) *1100 (0+ 1)*  
   b. (0+1) *(00(0+1)*11+11(0+1)*00) (0+ 1)*  
   c. (0+1) *00 (0+1)* +(0+1) *11 (0 + 1)*  
   d. 00 (0+1) *11 + 11 (0+1) *00

   answer: b — (0+1) *(00(0+1)*11+11(0+1)*00) (0+ 1)*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) `(0+1) *(00(0+1)*11+11(0+1)*00) (0+ 1)*`।** এটি দুটি সম্ভাবনাই ধরে: আগে `00` পরে `11`, অথবা আগে `11` পরে `00`।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের string-এ **দুটিই** থাকতে হবে: পাশাপাশি দুটি 0 (`00`) এবং পাশাপাশি দুটি 1 (`11`)। এরা কোথায় আছে বা কোনটি আগে, তাতে সমস্যা নেই।

   - দলে আছে: `0011`, `1100`, `001011`
   - দলে নেই: `0101` (একটিও নেই), `1001` (`11` নেই), `11011` (`00` নেই)

   Regular expression-এর চিহ্ন:

   - `+` মানে **অথবা**, `*` মানে শূন্য বা তার বেশি বার।
   - `(0+1)*` মানে 0 ও 1-এর যেকোনো string, এমনকি কিছুই না। এটিকে "যা খুশি" ভাবুন।

   অপশনের ভেতরের ফাঁকা জায়গাগুলো শুধু ছাপার ফাঁক, এদের কোনো মানে নেই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `00` আগে এলে string-টি দেখতে: যা খুশি, `00`, যা খুশি, `11`, যা খুশি।
   - ধাপ ২: `11` আগে এলে: যা খুশি, `11`, যা খুশি, `00`, যা খুশি।
   - ধাপ ৩: দুটির মাঝে "অথবা" বসাই। শুরু ও শেষের "যা খুশি" দুটিতেই এক, তাই বাইরে নিয়ে আসি:

   `(0+1)* ( 00(0+1)*11 + 11(0+1)*00 ) (0+1)*`

   এটিই (b)। মিলিয়ে দেখি `001011`: `00` + `10` + `11`। ঠিক আছে।

   **বাকি অপশনগুলো কেন ভুল**

   | অপশন | সমস্যা | উদাহরণ |
   |---|---|---|
   | (a) | `00` ও `11`-কে একদম গায়ে গায়ে (`0011` বা `1100`) চায় | `001011` বাদ পড়ে |
   | (c) | "`00` আছে **অথবা** `11` আছে" বলে, দুটিই চায় না | শুধু `00`-ও নিয়ে নেয় |
   | (d) | String-এর একদম শুরুতে একটি আর একদম শেষে অন্যটি চায় | `00110` বাদ পড়ে |

   **পরীক্ষার জন্য মনে রাখুন**

   - "মাঝে w আছে": `(0+1)*w(0+1)*`
   - "w দিয়ে শুরু": `w(0+1)*`, আর "w দিয়ে শেষ": `(0+1)*w`
   - "x এবং y দুটিই আছে" চাইলে দুই ক্রমই লিখতে হয়: x আগে, অথবা y আগে।
   - দুটি "আছে" pattern-এর মাঝে শুধু `+` দিলে "এবং" হয় না, "অথবা" হয়। (c)-র ফাঁদ এটাই।

   </blockquote>
   </details>

## Compiler Design (3)

1. **What output will be generated by the compiler after lexical and syntax analysis, respectively?** *[49th Special BCS (Computer Science) NPU PreliAna 829]*  
   (a) Tokens and a parse tree  
   (b) A parse tree and tokens  
   (c) A syntax tree and intermediate codes  
   (d) Tokens and error messages

   answer: a — Tokens and a parse tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Tokens and a parse tree।** Lexical analysis code-কে টুকরো করে token বানায়, তারপর syntax analysis সেই token সাজিয়ে parse tree বানায়।

   **আগে বেসিকটা বুঝি**

   **Compiler** আমাদের লেখা program-কে machine-এর ভাষায় বদলায়। কাজটি কয়েকটি **phase** (ধাপ)-এ হয়, এক phase-এর output পরের phase-এর input।

   - **Token**: code-এর সবচেয়ে ছোট অর্থপূর্ণ টুকরো। বাংলা বাক্যে যেমন শব্দ, code-এ তেমন token: `int`-এর মতো keyword, variable-এর নাম, সংখ্যা, `+`, `;`।
   - **Parse tree**: token-গুলো grammar (ভাষার নিয়ম) মেনে কীভাবে জোড়া লেগেছে, তার গাছের মতো ছবি।

   প্রশ্নের "respectively" মানে "ক্রম অনুযায়ী"। প্রথমে lexical-এর output, তারপর syntax-এর output বলতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   ![x = a + 5; থেকে lexical analysis-এ ছয়টি token, তারপর syntax analysis-এ parse tree](images/compiler-and-toc-tokens-to-parse-tree-0015.svg)
   *বাম থেকে ডানে: একটানা লেখা, তারপর আলাদা টুকরো, তারপর গাছ (সরল করে আঁকা)।*

   - ধাপ ১: **Lexical analysis** (scanner) `x = a + 5;` অক্ষর ধরে পড়ে ছয়টি token দেয়: `x`, `=`, `a`, `+`, `5`, `;`। ফাঁকা জায়গা ও comment ফেলে দেয়।
   - ধাপ ২: **Syntax analysis** (parser) দেখে token-গুলোর ক্রম নিয়ম মানে কি না। মানলে **parse tree** বানায়।
   - ধাপ ৩: ক্রম অনুযায়ী উত্তর: tokens, তারপর parse tree।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) জিনিস দুটি ঠিক, কিন্তু ক্রম উল্টো। Token না পেলে tree বানানো যায় না।
   - (c) Lexical analysis কোনো tree বানায় না। Intermediate code আসে আরও পরে, semantic analysis-এর পরে।
   - (d) Error message যেকোনো phase-এই আসতে পারে, সেটি syntax analysis-এর মূল output নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Phase | Output |
   |---|---|
   | Lexical analysis | Tokens |
   | Syntax analysis | Parse tree / syntax tree |
   | Semantic analysis | Type যাচাই করা (annotated) tree |
   | Intermediate code generation | যেমন three-address code |
   | Code optimization | উন্নত করা intermediate code |
   | Code generation | Target / machine code |

   - Lexical analysis-এর ভিত্তি regular expression ও finite automaton, syntax analysis-এর ভিত্তি context-free grammar।
   - **Symbol table** (নাম ও type-এর তালিকা) সব phase-ই ব্যবহার করতে পারে।

   </blockquote>
   </details>

2. **Which phase in the compiler design performs data type checking?** *[49th Special BCS (Computer Science) NPU PreliAna 836], [NPU PreliAna 619], [NPU PreliAna 630]*  
   (a) Lexical analysis  
   (b) Syntax analysis  
   (c) Semantic analysis  
   (d) Code generation

   answer: c — Semantic analysis  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Semantic analysis।** Code-এর **অর্থ** ঠিক আছে কি না দেখে semantic analysis, আর data type মিলছে কি না দেখা তারই অংশ।

   **আগে বেসিকটা বুঝি**

   - **Data type** বলে একটি মান কী ধরনের: `int` মানে পূর্ণ সংখ্যা, `char*` দিয়ে লেখা (string) ধরা হয়।
   - **Type checking** মানে দেখা যে মানগুলো ঠিক জায়গায় ব্যবহার হচ্ছে কি না। যেমন সংখ্যার ঘরে লেখা ঢোকানো হচ্ছে কি না।

   একটি বাংলা বাক্য ভাবুন: "পাথরটি ভাত খায়।" ব্যাকরণ ঠিক, কিন্তু অর্থ হয় না। Compiler-ও ব্যাকরণ আর অর্থ আলাদা ধাপে দেখে। ব্যাকরণ দেখে **syntax analysis**, অর্থ দেখে **semantic analysis**।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন C-তে লেখা হলো `int a = "hello";`

   | Phase | কী দেখে | ফল |
   |---|---|---|
   | Lexical analysis | টুকরোগুলো চেনা যায়? `int`, `a`, `=`, `"hello"`, `;` | ঠিক আছে |
   | Syntax analysis | সাজানোর নিয়ম ঠিক? type, নাম, `=`, মান, `;` | ঠিক আছে |
   | Semantic analysis | `int`-এ string রাখা যায়? | **type মেলে না** |

   প্রথম দুই phase ভুলটি ধরতে পারে না, কারণ সেখানে type নিয়ে কোনো কথাই নেই। Semantic analysis **symbol table** (কোন নামের কী type, তার তালিকা) দেখে ভুলটি ধরে।

   এই phase আরও দেখে: variable ব্যবহারের আগে declare করা হয়েছে কি না, আর function-এ ঠিক সংখ্যক ও ঠিক type-এর argument দেওয়া হয়েছে কি না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Lexical analysis শুধু code-কে token-এ ভাগ করে।
   - (b) Syntax analysis শুধু গঠন দেখে, যেমন bracket বা semicolon ঠিক জায়গায় আছে কি না।
   - (d) Code generation যাচাই শেষ হওয়ার পরে machine code বানায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ভুল | কোথায় ধরা পড়ে |
   |---|---|
   | অচেনা অক্ষর, ভুলভাবে লেখা সংখ্যা | Lexical analysis |
   | Semicolon নেই, bracket মেলেনি | Syntax analysis |
   | Type মেলে না, variable declare করা নেই | Semantic analysis |
   | চলার সময় 0 দিয়ে ভাগ | সাধারণত run time |

   - Compile করার সময় type দেখা = **static** type checking, program চলার সময় দেখা = **dynamic** type checking।
   - Semantic analysis-এর output হলো **annotated tree**, মানে type-এর তথ্য যোগ করা tree।

   </blockquote>
   </details>

3. **Which optimization technique is not used for eliminating redundant codes?** *[49th Special BCS (Computer Science) NPU PreliAna 835]*  
   (a) Dead code elimination  
   (b) Partial redundancy elimination  
   (c) Common subexpression elimination  
   (d) Constant folding

   answer: d — Constant folding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Constant folding।** এটি স্থির সংখ্যার হিসাব আগেই করে রাখে, বারবার করা বা অকেজো code খুঁজে বাদ দেয় না।

   **আগে বেসিকটা বুঝি**

   - **Optimization** হলো compiler-এর সেই কাজ, যাতে program একই ফল দেয় কিন্তু দ্রুত চলে বা ছোট হয়।
   - **Redundant code** মানে বাড়তি code: যে হিসাব আগেই একবার হয়ে গেছে, অথবা যার ফল কেউ ব্যবহারই করে না।

   প্রশ্নটি জানতে চায়, চারটির মধ্যে কোনটির লক্ষ্য বাড়তি code সরানো **নয়**।

   **এবার প্রশ্নটা সমাধান করি**

   চারটি কৌশলের আগে ও পরে দেখি:

   | কৌশল | আগে | পরে |
   |---|---|---|
   | Common subexpression elimination | `x = a*b + 1; y = a*b + 2;` | `t = a*b; x = t + 1; y = t + 2;` |
   | Dead code elimination | `x = 5; x = 7;` | `x = 7;` |
   | Partial redundancy elimination | `a*b` শুধু `if`-এর পথে হয়, পরে আবার হয় | প্রতিটি পথে `a*b` একবারই হয় |
   | **Constant folding** | `x = 2 * 5;` | `x = 10;` |

   - প্রথমটিতে `a*b` দুবার হচ্ছিল, এখন একবার।
   - দ্বিতীয়টিতে `x = 5`-এর ফল কেউ পড়ার আগেই বদলে গেছে, তাই লাইনটি বাদ।
   - তৃতীয়টিতে হিসাবটি **কিছু** পথে দুবার হতো, সব পথে নয়। তাই নাম "partial"।
   - শেষটিতে `2 * 5` একবারই ছিল, আর তার ফলও দরকার। কিছুই বাড়তি ছিল না। Compiler শুধু program চলার আগে, compile করার সময়েই গুণটি সেরে রেখেছে।

   তাই উত্তর **constant folding**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Dead code elimination অকেজো code বাদ দেয়, তাই এটি redundancy কমায়।
   - (b) Partial redundancy elimination-এর নামেই "redundancy elimination" আছে।
   - (c) Common subexpression elimination একই হিসাব বারবার করা বন্ধ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Constant folding**: `3 + 4` কে compile করার সময়েই `7` করা।
   - **Constant propagation**: `x = 7` জানা থাকলে পরে `x`-এর জায়গায় সরাসরি `7` বসানো।
   - **Strength reduction**: দামি কাজের বদলে সস্তা কাজ, যেমন `x * 2`-এর বদলে `x + x`।
   - **Loop-invariant code motion**: loop-এর ভেতরে যে হিসাবের ফল বদলায় না, তা loop-এর বাইরে আনা।
   - Partial redundancy elimination একাই common subexpression elimination ও loop-invariant code motion-এর কাজ করতে পারে।

   </blockquote>
   </details>
