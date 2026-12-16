<!-- TOC START -->
**Table of Contents** — 14 subtopics · 132 questions

MCQ **practice questions** for **Math** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Numerical Methods (50)](#numerical-methods-50)
- [Mathematical Logic (26)](#mathematical-logic-26)
- [Set Theory (11)](#set-theory-11)
- [Permutation, Combination & Probability (11)](#permutation-combination--probability-11)
- [Basic Arithmetic (9)](#basic-arithmetic-9)
- [Analytical Reasoning (7)](#analytical-reasoning-7)
- [Algebra (5)](#algebra-5)
- [Geometry (4)](#geometry-4)
- [Percentage, Profit & Loss (3)](#percentage-profit--loss-3)
- [Ratio & Proportion (2)](#ratio--proportion-2)
- [Time & Work (1)](#time--work-1)
- [Average & Age Problems (1)](#average--age-problems-1)
- [Speed, Time & Distance (1)](#speed-time--distance-1)
- [Matrix & Determinant (1)](#matrix--determinant-1)

<!-- TOC END -->

---

## Numerical Methods (50)

1. **The main goal of numerical analysis is:** *[nipu bhai mcq 676]*  
   (a) Exact solution  
   (b) Approximate solution  
   (c) Avoid math  
   (d) None

   answer: b — Approximate solution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Approximate solution।** যে সমস্যার হুবহু সূত্র দিয়ে উত্তর বের করা খুব কঠিন বা একেবারেই সম্ভব নয়, সেখানে Numerical analysis ধাপে ধাপে চলা পদ্ধতি (algorithm) দিয়ে কাজ চালানোর মতো একটি কাছাকাছি, অর্থাৎ আনুমানিক উত্তর (approximate solution) বের করে।

   **কেন এটিই সঠিক:**

   বাস্তবের অনেক সমস্যা বীজগণিত দিয়ে হুবহু সমাধান করা যায় না। যেমন, 5 বা তার বেশি ঘাতের বহুপদীর মূল বের করার কোনো সাধারণ সূত্র নেই। আবার $\int e^{-x^2}dx$ এর মতো integral এর কোনো সহজ বন্ধ রূপ (closed form) নেই। Continuous mathematics এর এমন সমস্যার জন্য algorithm তৈরি ও বিশ্লেষণ করাই Numerical analysis এর কাজ। Computer এই algorithm চালিয়ে "যথেষ্ট কাছাকাছি" একটি সংখ্যা দেয়, সাথে ভুল (error) কতটা বড় হতে পারে তারও একটা ধারণা দেয়।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Exact solution — হুবহু উত্তর বের করা analytical (symbolic) পদ্ধতির লক্ষ্য, numerical পদ্ধতির নয়।
   - (c) Avoid math — উল্টো, numerical পদ্ধতি পুরোটাই গণিতের উপর দাঁড়িয়ে (Taylor series, error analysis ইত্যাদি)।
   - (d) None — ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পরিভাষা | অর্থ |
   |---|---|
   | Analytical পদ্ধতি | সূত্র দিয়ে হুবহু উত্তর দেয় |
   | Numerical পদ্ধতি | বারবার হিসাব করে আনুমানিক একটি সংখ্যা দেয় |
   | Round-off error | সীমিত অঙ্কে সংখ্যা জমা রাখার কারণে ভুল |
   | Truncation error | অসীম প্রক্রিয়া মাঝপথে থামিয়ে দেওয়ার ভুল (যেমন series এর বাকি পদ বাদ দেওয়া) |
   | Absolute error | $\lvert$ true value − approximate value $\rvert$ |
   | Relative error | absolute error ÷ $\lvert$ true value $\rvert$ |

   - প্রধান বিষয়গুলো: মূল নির্ণয় (Bisection, Newton-Raphson, Secant), interpolation (Lagrange, Newton), numerical integration (Trapezoidal, Simpson), রৈখিক সমীকরণ জোট (Gauss elimination), ODE (Euler, Runge-Kutta)।

   </blockquote>
   </details>

2. **Round-off error occurs due to:** *[nipu bhai mcq 675]*  
   (a) Approximations in number storage  
   (b) Formula  
   (c) Algorithm  
   (d) None

   answer: a — Approximations in number storage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Approximations in number storage।** Computer প্রতিটি বাস্তব সংখ্যার জন্য মাত্র নির্দিষ্ট কয়েকটি অঙ্ক রাখতে পারে। তাই যে মান জমা থাকে তা আসল মানের থেকে সামান্য আলাদা হয়, এই পার্থক্যই round-off error।

   **কেন এটিই সঠিক:**

   Memory সীমিত, তাই computer সব বাস্তব সংখ্যা হুবহু রাখতে পারে না। $1/3$, $\pi$, এমনকি binary তে $0.1$ এর অঙ্কও অসীম পর্যন্ত চলে। Machine এর মধ্যে নির্দিষ্ট সংখ্যক অঙ্ক রাখে (64-bit `double` এ মোটামুটি 16টি দশমিক অঙ্ক), বাকিটা round করে বা কেটে ফেলে। Python এ ছোট একটা পরীক্ষাতেই এটা বোঝা যায়: `0.1 + 0.2` লিখলে উত্তর আসে `0.30000000000000004`, ঠিক `0.3` নয়। প্রতিবারের ভুল খুব ছোট, কিন্তু লাখ লাখ হিসাবের পর এগুলো জমে বড় হয়ে যেতে পারে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Formula — কোনো সূত্রকে ছোট করে আনুমানিক করলে (যেমন Taylor series আগেভাগে থামালে) যে ভুল হয় তা *truncation* error, round-off নয়।
   - (c) Algorithm — খারাপ algorithm round-off error কে বাড়িয়ে দিতে পারে (instability), কিন্তু এই ভুলের মূল উৎস algorithm নয়।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - **Round-off error** → জমা রাখা সংখ্যার সীমিত precision (machine এর দিক থেকে আসা ভুল)।
   - **Truncation error** → অসীম প্রক্রিয়াকে সসীম ধাপে শেষ করা (পদ্ধতির দিক থেকে আসা ভুল)।
   - **Chopping** মানে বাড়তি অঙ্ক সোজা কেটে ফেলা; **rounding** মানে নিকটতম অঙ্কে round করা।
   - Step size $h$ ছোট করলে truncation error কমে, কিন্তু round-off error বাড়তে পারে; তাই একটা সেরা $h$ থাকে।
   - প্রায় সমান দুটি সংখ্যা বিয়োগ করলে অনেকগুলো সঠিক অঙ্ক হারিয়ে যায় (*loss of significance*)।
   - Gaussian elimination এ round-off error কম রাখতে pivoting করা হয়।

   </blockquote>
   </details>

3. **Gaussian elimination is used to:** *[nipu bhai mcq 672]*  
   (a) Solve linear equations  
   (b) Differentiate functions  
   (c) Integrate functions  
   (d) Interpolation

   answer: a — Solve linear equations  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Solve linear equations।** Gaussian elimination রৈখিক সমীকরণ জোট $Ax = b$ সমাধান করে। প্রথমে coefficient matrix কে upper triangular রূপে আনা হয়, তারপর back substitution দিয়ে অজানা মানগুলো বের করা হয়।

   **কেন এটিই সঠিক:**

   পদ্ধতিটি দুই ধাপে চলে:
   - *Forward elimination*: row operation (দুটি row অদলবদল, কোনো row কে অশূন্য সংখ্যা দিয়ে গুণ, এক row এর গুণিতক অন্য row তে যোগ) দিয়ে প্রধান কর্ণের (main diagonal) নিচের সব ঘর শূন্য করা হয়। ফলে matrix টি *upper triangular* (row echelon) রূপ পায়।
   - *Back substitution*: এখন শেষ সমীকরণে মাত্র একটি অজানা থাকে। সেটি বের করে উপরের সমীকরণে বসানো হয়, এভাবে নিচ থেকে উপরে উঠতে থাকা হয়।

   উদাহরণ: $x + y = 3,\; 2x + 3y = 8$। Row 2 থেকে 2 × row 1 বিয়োগ করলে $y = 2$ পাওয়া যায়, তারপর $x = 3 - 2 = 1$।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Differentiate functions — এটি finite difference সূত্র দিয়ে করা হয়।
   - (c) Integrate functions — এটি Trapezoidal বা Simpson's rule দিয়ে করা হয়।
   - (d) Interpolation — এটি Lagrange বা Newton interpolation সূত্র দিয়ে করা হয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পদ্ধতি | শেষে matrix এর রূপ | Back substitution লাগে? |
   |---|---|---|
   | Gaussian elimination | Upper triangular | হ্যাঁ |
   | Gauss-Jordan | Identity (reduced row echelon) | না |
   | LU decomposition | $A = LU$ | Forward + back substitution দুটোই |
   | Jacobi / Gauss-Seidel | Iterative, elimination নেই | — |

   - Gaussian elimination এর খরচ: $O(n^3)$; শুধু back substitution এর খরচ: $O(n^2)$।
   - Pivoting (বড় pivot বেছে নেওয়া) শূন্য দিয়ে ভাগ এড়ায় এবং round-off error কমায়।

   </blockquote>
   </details>

4. **Pivoting in Gaussian elimination helps to:** *[nipu bhai mcq 672]*  
   (a) Reduce speed  
   (b) Avoid division by zero  
   (c) Simplify integration  
   (d) None

   answer: b — Avoid division by zero  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Avoid division by zero।** Pivoting এ row অদলবদল করে এমনভাবে সাজানো হয় যাতে pivot (কর্ণের যে উপাদান দিয়ে ভাগ করা হয়) শূন্য না হয়, এবং সম্ভব হলে ওই column এর সবচেয়ে বড় সংখ্যাটি হয়।

   **কেন এটিই সঠিক:**

   Gaussian elimination এর প্রতিটি ধাপে বর্তমান কর্ণের উপাদান দিয়ে ভাগ করতে হয়, একে বলে *pivot*। Pivot শূন্য হলে পদ্ধতিটি সেখানেই আটকে যায়। Pivot খুব ছোট হলে তা দিয়ে ভাগ করে বিশাল multiplier তৈরি হয়, আর round-off error অনেক বেড়ে যায়। Pivoting দুটো সমস্যারই সমাধান করে:
   - **Partial pivoting**: বর্তমান column এ যে row তে পরম মান (absolute value) সবচেয়ে বড়, সেই row কে pivot এর জায়গায় এনে অদলবদল করা হয়।
   - **Complete (full) pivoting**: বাকি পুরো sub-matrix এ সবচেয়ে বড় মান খোঁজা হয়, এবং row ও column দুটোই অদলবদল করা হয়।

   সবচেয়ে বড় pivot বেছে নিলে *numerical stability* বাড়ে, অর্থাৎ ভুল ছোট থাকে। Partial pivoting একটি $O(n^3)$ পদ্ধতির সাথে মাত্র মোটামুটি $O(n^2)$ তুলনা যোগ করে, তাই খরচ প্রায় বাড়ে না।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Reduce speed — কিছু ধীর করার জন্য pivoting করা হয় না; এটি করা হয় নিরাপত্তা আর নির্ভুলতার জন্য।
   - (c) Simplify integration — pivoting রৈখিক সমীকরণ সমাধানের বিষয়, integration এর নয়।
   - (d) None — ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Pivot = প্রধান কর্ণের যে উপাদান দিয়ে তার নিচের ঘরগুলো শূন্য করা হয়।
   - Partial pivoting → শুধু row অদলবদল; বাস্তবে এটাই সবচেয়ে বেশি ব্যবহৃত।
   - Complete pivoting → row ও column দুটোই অদলবদল; বেশি stable, কিন্তু ধীর।
   - *Diagonally dominant* বা *symmetric positive-definite* matrix এর ক্ষেত্রে pivoting ছাড়াই Gaussian elimination stable থাকে।
   - মূল লাভ: শূন্য বা খুব ছোট pivot এড়ানো → round-off error কম।

   </blockquote>
   </details>

5. **Gauss-Jordan method reduces the matrix to:** *[nipu bhai mcq 672]*  
   (a) Upper triangular  
   (b) Row echelon form  
   (c) Identity matrix  
   (d) Diagonal only

   answer: c — Identity matrix  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Identity matrix।** Gauss-Jordan elimination এ row operation ততক্ষণ চলতে থাকে যতক্ষণ না coefficient matrix টি identity matrix $I$ হয়ে যায়। তখন শেষ column এই সরাসরি সমাধান পাওয়া যায়।

   **কেন এটিই সঠিক:**

   Gauss-Jordan হলো Gaussian elimination এর বর্ধিত রূপ। এখানে প্রতিটি pivot এর *নিচে এবং উপরে* দুই দিকেই শূন্য করা হয়, আর প্রতিটি pivot কে 1 বানানো হয়। শেষ রূপটিকে বলে *reduced row echelon form*; একটি মাত্র সমাধান আছে এমন বর্গাকার জোটের জন্য এটি ঠিক identity matrix:

   $$[A \mid b] \;\rightarrow\; [I \mid x]$$

   এখন প্রতিটি row পড়লেই "$x_i = $ মান" পাওয়া যায়, তাই back substitution লাগে না। একই কৌশলে matrix এর inverse বের করা যায়: $[A \mid I]$ কে row-reduce করলে $[I \mid A^{-1}]$ পাওয়া যায়।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Upper triangular — সাধারণ Gaussian elimination এখানে এসেই থামে।
   - (b) Row echelon form — এটিও Gaussian elimination এর শেষ ধাপ; Gauss-Jordan আরও এগিয়ে *reduced* row echelon form পর্যন্ত যায়।
   - (d) Diagonal only — diagonal matrix এর কর্ণে 1 ছাড়া অন্য মানও থাকতে পারে; Gauss-Jordan প্রতিটি row ভাগ করে কর্ণের সব মান 1 বানিয়ে দেয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | | Gaussian elimination | Gauss-Jordan |
   |---|---|---|
   | কোথায় শূন্য করা হয় | শুধু pivot এর নিচে | Pivot এর নিচে ও উপরে |
   | শেষ রূপ | Upper triangular (row echelon) | Identity (reduced row echelon) |
   | Back substitution | লাগে | লাগে না |
   | কাজের পরিমাণ (প্রায়) | $n^3/3$ টি গুণ | $n^3/2$ টি গুণ |
   | সাধারণ ব্যবহার | $Ax=b$ সমাধান | $A^{-1}$ নির্ণয় |

   </blockquote>
   </details>

6. **Complexity of Gaussian elimination is:** *[nipu bhai mcq 672]*  
   (a) O(n²)  
   (b) O(n³)  
   (c) O(2ⁿ)  
   (d) O(n)

   answer: b — O(n³)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) O(n³)।** $n$ টি সমীকরণের জন্য Gaussian elimination এ মোটামুটি $\frac{2}{3}n^3$ টি গাণিতিক operation লাগে, তাই সময় বাড়ে $n$ এর ঘন (cube) অনুপাতে।

   **কেন এটিই সঠিক:**

   কাজটা গুনে দেখা যাক:
   - Column $k$ পরিষ্কার করতে pivot এর নিচের প্রায় $n-k$ টি row আপডেট করতে হয়, আর প্রতিটি row তে প্রায় $n-k$ টি ঘর বদলায়। তাই column $k$ এর জন্য প্রায় $(n-k)^2$ টি operation।
   - সব column এর জন্য যোগ করলে $\sum_{k}(n-k)^2 \approx n^3/3$ টি গুণ (এবং প্রায় সমান সংখ্যক যোগ), অর্থাৎ মোট প্রায় $\frac{2}{3}n^3$ টি operation।
   - Back substitution এ লাগে মাত্র প্রায় $n^2/2$, যা এর তুলনায় অনেক কম।

   Python দিয়ে শুধু গুণ/ভাগ গুনলে $n=100$ এর জন্য 343,300 টি এবং $n=1000$ এর জন্য 334,333,000 টি পাওয়া যায়; $n^3$ এর সাথে অনুপাতটি $1/3$ এর কাছে স্থির হয়। তাই $n$ দ্বিগুণ করলে কাজ প্রায় 8 গুণ বাড়ে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) O(n²) — এটি শুধু back substitution এর খরচ, বা আগে থেকেই triangular এমন জোট সমাধানের খরচ।
   - (c) O(2ⁿ) — এটি exponential সময়, যেমন সব সম্ভাব্য combination চেষ্টা করা; elimination এর চেয়ে অনেক সস্তা।
   - (d) O(n) — অনেক কম; matrix এর $n^2$ টি ঘর শুধু পড়তেই $O(n^2)$ সময় লাগে।

   **পরীক্ষার জন্য মনে রাখুন:**

   | কাজ | খরচ |
   |---|---|
   | Gaussian elimination (পুরো) | $O(n^3)$, প্রায় $2n^3/3$ flops |
   | Back / forward substitution | $O(n^2)$ |
   | Gauss-Jordan | $O(n^3)$, Gaussian এর চেয়ে প্রায় 50% বেশি কাজ |
   | LU factorization | একবার $O(n^3)$, তারপর প্রতিটি নতুন ডান পাশের জন্য $O(n^2)$ |
   | Cramer's rule (cofactor দিয়ে determinant) | $n!$ এর মতো বাড়ে — বাস্তবে অচল |

   </blockquote>
   </details>

7. **Gauss-Jordan elimination is:** *[nipu bhai mcq 672]*  
   (a) Faster than Gaussian  
   (b) Slower but more stable  
   (c) Same speed  
   (d) Never used

   answer: b — Slower but more stable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Slower but more stable।** নিশ্চিতভাবে সত্য অংশটি হলো "slower": back substitution সহ Gaussian elimination এর চেয়ে Gauss-Jordan এ প্রায় 50% বেশি হিসাব লাগে। "More stable" অংশটি বইয়ের দাবি; standard reference গুলো দুটো পদ্ধতিকে মোটামুটি সমান stable ধরে। তবুও এখানে গ্রহণযোগ্য অপশন কেবল (b)।

   **কেন এটিই সঠিক:**

   Gauss-Jordan প্রতিটি pivot এর নিচে *এবং উপরে* দুই দিকেই শূন্য করে। এই বাড়তি কাজের জন্য back substitution লাগে না, কিন্তু খরচ বেশি পড়ে:
   - Gaussian elimination + back substitution: প্রায় $n^3/3$ টি গুণ।
   - Gauss-Jordan: প্রায় $n^3/2$ টি গুণ।

   Python দিয়ে সরাসরি গুনে দেখা যায়, $n = 1000$ এর জন্য গুণ/ভাগ লাগে প্রায় $3.34 \times 10^8$ টি (Gaussian) বনাম $5.01 \times 10^8$ টি (Gauss-Jordan) — প্রায় 1.5 গুণ। অর্থাৎ Gauss-Jordan *ধীর*। এর সুবিধা হলো সুবিধাজনক হওয়া: উত্তর সরাসরি চোখের সামনে চলে আসে, আর matrix এর inverse বের করার স্বাভাবিক উপায় এটিই।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Faster than Gaussian — মিথ্যা; এতে বেশি কাজ করতে হয়।
   - (c) Same speed — মিথ্যা; দুটোই $O(n^3)$, কিন্তু Gauss-Jordan এর ধ্রুবক বড় (1/2 বনাম 1/3)।
   - (d) Never used — মিথ্যা; $A^{-1}$ বের করতে আর reduced row echelon form পেতে এটি ব্যাপকভাবে ব্যবহৃত হয়।

   **পরীক্ষার জন্য মনে রাখুন:**
   - দুটো পদ্ধতিরই সময়: $O(n^3)$।
   - Gaussian → upper triangular + back substitution; Gauss-Jordan → identity matrix, back substitution লাগে না।
   - বাস্তবে $Ax = b$ সমাধানে partial pivoting সহ Gaussian elimination (বা LU) বেশি পছন্দ করা হয়, কারণ এটি সস্তা।
   - Inverse বের করতে Gauss-Jordan দিয়ে $[A \mid I] \rightarrow [I \mid A^{-1}]$ করা হয়।
   - দুটো পদ্ধতিতেই stability আসে **pivoting** থেকে, কোন পদ্ধতি বেছে নেওয়া হলো তা থেকে নয়।

   </blockquote>
   </details>

8. **Lagrange interpolation is based on:** *[nipu bhai mcq 672]*  
   (a) Difference tables  
   (b) Polynomial basis functions  
   (c) Integration formulas  
   (d) Differential equations

   answer: b — Polynomial basis functions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Polynomial basis functions।** Lagrange interpolation এ উত্তরটি লেখা হয় কিছু বিশেষ বহুপদী $L_i(x)$ এর যোগফল হিসেবে, যাদের বলে *Lagrange basis polynomial*; প্রতিটিকে একটি data মান $y_i$ দিয়ে গুণ করা হয়।

   **কেন এটিই সঠিক:**

   *Interpolation* মানে দেওয়া data point গুলোর ঠিক উপর দিয়ে যায় এমন একটি বক্ররেখা খুঁজে বের করা, যাতে মাঝের মানগুলো অনুমান করা যায়। $(x_0,y_0), \dots, (x_n,y_n)$ বিন্দুগুলোর জন্য Lagrange এর সূত্র:

   $$P(x) = \sum_{i=0}^{n} y_i \, L_i(x), \qquad L_i(x) = \prod_{j \ne i} \frac{x - x_j}{x_i - x_j}$$

   প্রতিটি basis polynomial $L_i(x)$ নিজের বিন্দু $x_i$ তে 1, আর অন্য সব data point এ 0। তাই $x = x_i$ বসালে শুধু $y_i$ পদটি টিকে থাকে, ফলে বক্ররেখাটি প্রতিটি বিন্দুর উপর দিয়ে যায়। এখানে কোনো difference table লাগে না, আর বিন্দুগুলো সমান দূরত্বে থাকারও দরকার **নেই**।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Difference tables — এগুলো ব্যবহার করে Newton এর forward, backward ও divided difference সূত্র।
   - (c) Integration formulas — এগুলো হলো Trapezoidal ও Simpson's rule।
   - (d) Differential equations — এগুলো Euler বা Runge-Kutta পদ্ধতিতে সমাধান হয়, interpolation দিয়ে নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পদ্ধতি | x এর ব্যবধান | কী ব্যবহার করে |
   |---|---|---|
   | Lagrange | সমান বা অসমান | Basis polynomial $L_i(x)$ |
   | Newton divided difference | সমান বা অসমান | Divided difference table |
   | Newton forward | শুধু সমান | Forward difference, table এর শুরুর কাছে |
   | Newton backward | শুধু সমান | Backward difference, table এর শেষের কাছে |

   - $n+1$ টি বিন্দু → সর্বোচ্চ $n$ ঘাতের বহুপদী (interpolating polynomial অনন্য বা unique)।
   - Lagrange এর অসুবিধা: একটি নতুন বিন্দু যোগ করলে প্রতিটি পদ নতুন করে হিসাব করতে হয়।

   </blockquote>
   </details>

9. **Degree of polynomial for n points is:** *[nipu bhai mcq 672]*  
   (a) n  
   (b) n−1  
   (c) n+1  
   (d) Infinite

   answer: b — n−1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) n−1।** আলাদা আলাদা $x$ মানের $n$ টি data point এর উপর দিয়ে সর্বোচ্চ $n-1$ ঘাতের ঠিক একটিই বহুপদী যায়।

   **কেন এটিই সঠিক:**

   $n-1$ ঘাতের একটি বহুপদী, যেমন $a_0 + a_1x + \dots + a_{n-1}x^{n-1}$, এ অজানা coefficient আছে $n$ টি। প্রতিটি data point থেকে একটি করে সমীকরণ পাওয়া যায়। তাই $n$ টি বিন্দু দেয় $n$ টি অজানার জন্য $n$ টি সমীকরণ, যার সমাধান ঠিক একটি।

   সহজ উদাহরণ:
   - 2 টি বিন্দু → একটি সরলরেখা (ঘাত 1)।
   - 3 টি বিন্দু → একটি parabola (ঘাত 2)।

   Python দিয়ে $(1,3), (2,5), (4,15)$ বিন্দুগুলো নিয়ে Lagrange polynomial বের করলে পাওয়া যায় $P(x) = x^2 - x + 3$ — 3 টি বিন্দুর জন্য ঘাত 2, এবং ওই বিন্দুগুলোতে এটি ঠিক 3, 5 ও 15 দেয়। ঘাত কখনো *কম*ও হতে পারে (যেমন একই সরলরেখায় থাকা 3 টি বিন্দু দেয় ঘাত 1), তাই বলা হয় "সর্বোচ্চ $n-1$"।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) n — $n$ ঘাতের বহুপদীতে coefficient থাকে $n+1$ টি, তাই $n$ টি বিন্দু দিয়ে একে অনন্যভাবে ঠিক করা যায় না।
   - (c) n+1 — আরও বেশি মুক্ত coefficient; এমন অসংখ্য বক্ররেখা বিন্দুগুলোর উপর দিয়ে যেতে পারে।
   - (d) Infinite — বহুপদীর ঘাত সবসময় সসীম।

   **পরীক্ষার জন্য মনে রাখুন:**
   - $n$ টি বিন্দু → ঘাত $\le n-1$; একইভাবে, $n+1$ টি বিন্দু $(x_0 \dots x_n)$ → ঘাত $\le n$।
   - Interpolating polynomial **অনন্য (unique)**: Lagrange ও Newton সূত্র একই বহুপদী দেয়, শুধু লেখার ধরন আলাদা।
   - Linear interpolation = 2 টি বিন্দু; quadratic = 3 টি বিন্দু; cubic = 4 টি বিন্দু।
   - সমান ব্যবধানের বিন্দুতে খুব উঁচু ঘাতের interpolation করলে প্রান্তের কাছে বক্ররেখা বেশি দোলে (*Runge's phenomenon*)।

   </blockquote>
   </details>

10. **Newton’s divided difference method works for:** *[nipu bhai mcq 672]*  
   (a) Equally spaced points  
   (b) Unequally spaced points  
   (c) Only 2 points  
   (d) None

   answer: b — Unequally spaced points  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Unequally spaced points।** Newton এর divided difference সূত্রে প্রতিটি পার্থক্যকে $x$ এর আসল ব্যবধান দিয়ে ভাগ করা হয়, তাই $x$ মানগুলো সমান দূরত্বে না থাকলেও এটি কাজ করে।

   **কেন এটিই সঠিক:**

   *Divided difference* মানে function এর মানের পার্থক্যকে সংশ্লিষ্ট $x$ মানের পার্থক্য দিয়ে ভাগ করা:

   $$f[x_0, x_1] = \frac{f(x_1) - f(x_0)}{x_1 - x_0}, \qquad f[x_0,x_1,x_2] = \frac{f[x_1,x_2] - f[x_0,x_1]}{x_2 - x_0}$$

   হরে আসল ব্যবধান $x_1 - x_0$ বসছে, তাই কোনো নির্দিষ্ট step size $h$ লাগে না। Interpolating polynomial টি হলো:

   $$P(x) = f(x_0) + (x-x_0)f[x_0,x_1] + (x-x_0)(x-x_1)f[x_0,x_1,x_2] + \dots$$

   সমান ব্যবধানের বিন্দুতেও এটি কাজ করে, কারণ সেটা এর একটি বিশেষ ক্ষেত্র মাত্র।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Equally spaced points — সমান ব্যবধান হলো Newton এর forward ও backward সূত্রের *শর্ত*; divided difference এতে সীমাবদ্ধ নয়।
   - (c) Only 2 points — যত খুশি বিন্দু নেওয়া যায়; প্রতিটি নতুন বিন্দু একটি করে নতুন পদ যোগ করে।
   - (d) None — ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Divided difference **symmetric**: বিন্দুগুলোর ক্রম বদলালেও মান বদলায় না।
   - নতুন একটি data point যোগ করলে শুধু একটি নতুন পদ যোগ হয় — Lagrange এর তুলনায় এটি বড় সুবিধা, কারণ সেখানে সব নতুন করে হিসাব করতে হয়।
   - অসমান ব্যবধানে ব্যবহার করুন **Lagrange** বা **Newton divided difference**।
   - সমান ব্যবধানে আরও আছে Newton forward (table এর শুরু), Newton backward (table এর শেষ), এবং মাঝের জন্য Stirling/Bessel এর মতো central সূত্র।
   - $n$ ঘাতের বহুপদীর $n$-তম divided difference একটি ধ্রুবক।

   </blockquote>
   </details>

11. **Newton forward difference is best for:** *[nipu bhai mcq 672]*  
   (a) Middle values  
   (b) First values  
   (c) Last values  
   (d) None

   answer: b — First values  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) First values।** যে মান বের করতে চাই তা সমান ব্যবধানের table এর **শুরুর** কাছে হলে Newton এর forward difference সূত্র সবচেয়ে নির্ভুল ফল দেয়।

   **কেন এটিই সঠিক:**

   সূত্রটি table এর প্রথম মান $y_0$ থেকে শুরু হয় এবং table এর উপরের দিক থেকে নেওয়া forward difference ($\Delta y_0, \Delta^2 y_0, \dots$) যোগ করে:

   $$y(x) = y_0 + u\,\Delta y_0 + \frac{u(u-1)}{2!}\Delta^2 y_0 + \dots, \qquad u = \frac{x - x_0}{h}$$

   এখানে $h$ হলো পরপর দুটি $x$ মানের নির্দিষ্ট ব্যবধান। $x$ যদি $x_0$ এর কাছে হয়, তবে $u$ ছোট, ফলে পরের পদগুলো দ্রুত ছোট হয়ে যায় এবং কয়েকটি পদেই ভালো উত্তর মেলে। শুরু থেকে দূরে গেলে $u$ বড় হয়, তখন অনেক পদ লাগে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Middle values — table এর মাঝের জন্য উপযুক্ত central difference সূত্র (Gauss, Stirling, Bessel)।
   - (c) Last values — table এর শেষের জন্য উপযুক্ত Newton এর backward difference সূত্র।
   - (d) None — ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | সূত্র | কোথায় সবচেয়ে ভালো | ব্যবধান |
   |---|---|---|
   | Newton forward | Table এর শুরুতে | সমান |
   | Newton backward | Table এর শেষে | সমান |
   | Gauss / Stirling / Bessel (central) | Table এর মাঝে | সমান |
   | Newton divided difference | যেকোনো জায়গায় | অসমান চলবে |
   | Lagrange | যেকোনো জায়গায় | অসমান চলবে |

   - Forward difference: $\Delta y_i = y_{i+1} - y_i$; backward difference: $\nabla y_i = y_i - y_{i-1}$।
   - Backward সূত্রে $u = (x - x_n)/h$ নেওয়া হয়।

   </blockquote>
   </details>

12. **Central difference formula is:** *[nipu bhai mcq 672]*  
   (a) Less accurate  
   (b) More accurate  
   (c) Same as forward  
   (d) Only for last point

   answer: b — More accurate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) More accurate।** Central difference এ $x$ এর দুই পাশের বিন্দু নেওয়া হয়, ফলে প্রথম দিকের error পদগুলো কেটে যায়। এর error $O(h^2)$, যেখানে forward ও backward difference এর error $O(h)$।

   **কেন এটিই সঠিক:**

   $f(x+h)$ ও $f(x-h)$ এর Taylor series লিখে একটি থেকে অন্যটি বিয়োগ করলে $h^2$ এর পদগুলো কেটে যায়:

   $$f'(x) \approx \frac{f(x+h) - f(x-h)}{2h}, \qquad \text{error} \approx \frac{h^2}{6} f'''(x)$$

   *Order of accuracy* বলে দেয় step size $h$ ছোট করলে error কত দ্রুত কমে। $O(h^2)$ মানে $h$ অর্ধেক করলে error প্রায় 4 ভাগের 1 ভাগ হয়; $O(h)$ মানে $h$ অর্ধেক করলে error কমে মাত্র প্রায় অর্ধেক।

   Python এ $x = 1$ বিন্দুতে $f(x) = e^x$ নিয়ে পরীক্ষা:

   | h | Forward এর error | Central এর error |
   |---|---|---|
   | 0.1 | 0.1406 | 0.00453 |
   | 0.05 | 0.0691 | 0.00113 |

   Central এর error প্রায় 30 গুণ ছোট, এবং $h$ অর্ধেক করলে তা 4 ভাগের 1 ভাগে নেমে আসে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Less accurate — উল্টো; এটি এক order বেশি নির্ভুল।
   - (c) Same as forward — forward difference একপাশের (one-sided) এবং মাত্র first order।
   - (d) Only for last point — table এর শেষ বিন্দুর ডানে কোনো বিন্দু নেই, তাই সেখানে *backward* difference ব্যবহার করতে হয়।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Forward: $(f(x+h) - f(x))/h$ → $O(h)$।
   - Backward: $(f(x) - f(x-h))/h$ → $O(h)$।
   - Central: $(f(x+h) - f(x-h))/(2h)$ → $O(h^2)$।
   - দ্বিতীয় অন্তরজ (central): $(f(x+h) - 2f(x) + f(x-h))/h^2$ → $O(h^2)$।
   - $h$ খুব ছোট করলে round-off error বাড়ে, তাই $h$ কে ইচ্ছামতো ছোট করা যায় না।

   </blockquote>
   </details>

13. **Numerical differentiation is obtained from:** *[nipu bhai mcq 672]*  
   (a) Interpolation polynomial  
   (b) Integration rules  
   (c) Gaussian elimination  
   (d) Newton-Raphson

   answer: a — Interpolation polynomial  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Interpolation polynomial।** Numerical differentiation এর সূত্রগুলো পাওয়া যায় আগে table এর data দিয়ে একটি interpolation polynomial বানিয়ে, তারপর সেই বহুপদীকে অন্তরীকরণ (differentiate) করে।

   **কেন এটিই সঠিক:**

   Function যদি শুধু মানের একটি table হিসেবে জানা থাকে, তবে calculus এর নিয়ম দিয়ে সরাসরি অন্তরীকরণ করা যায় না। তাই আমরা:
   - data র উপর দিয়ে একটি interpolating polynomial $P(x)$ বসাই (Newton forward, backward, Stirling, Lagrange ইত্যাদি),
   - $P(x)$ কে অন্তরীকরণ করে $P'(x)$ কে $f'(x)$ এর আনুমানিক মান হিসেবে ধরি।

   উদাহরণ: Newton এর forward সূত্রকে $x = x_0$ বিন্দুতে অন্তরীকরণ করলে পাওয়া যায়

   $$f'(x_0) \approx \frac{1}{h}\left(\Delta y_0 - \frac{1}{2}\Delta^2 y_0 + \frac{1}{3}\Delta^3 y_0 - \dots\right)$$

   শুধু প্রথম পদ রাখলে পাওয়া যায় সহজ forward difference $(y_1 - y_0)/h$। একই ফল Taylor series দিয়েও বের করা যায়।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Integration rules — এগুলো (Trapezoidal, Simpson's) ক্ষেত্রফল অনুমান করে, ঢাল (slope) নয়।
   - (c) Gaussian elimination — এটি রৈখিক সমীকরণ জোট সমাধান করে।
   - (d) Newton-Raphson — এটি $f(x) = 0$ এর মূল বের করে; এতে অন্তরজ *ব্যবহার* হয়, কিন্তু এটি অন্তরীকরণের সূত্র তৈরি করে না।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Table এর শুরুর কাছে → Newton forward সূত্র অন্তরীকরণ করুন।
   - শেষের কাছে → Newton backward সূত্র অন্তরীকরণ করুন।
   - মাঝে → Stirling এর (central) সূত্র অন্তরীকরণ করুন।
   - Numerical differentiation *error এর প্রতি সংবেদনশীল*: data র ছোট ভুল অন্তরজে বড় হয়ে যায়। Integration এর ক্ষেত্রে উল্টো, সেখানে ভুল মসৃণ হয়ে কমে যায়।
   - Numerical integration এর সূত্রগুলোও interpolation polynomial থেকেই আসে (সেগুলোকে integrate করে)।

   </blockquote>
   </details>

14. **Forward difference formula is suitable near:** *[nipu bhai mcq 673]*  
   (a) Middle values  
   (b) End values  
   (c) Starting values  
   (d) None

   answer: c — Starting values  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Starting values।** Forward difference সূত্র $x$ থেকে সামনের দিকে $x+h, x+2h, \dots$ বিন্দুগুলো দেখে। Table এর **শুরুতে** শুধু ডান পাশেই বিন্দু থাকে, তাই সেখানে এটিই স্বাভাবিক পছন্দ।

   **কেন এটিই সঠিক:**

   Table এর প্রথম বিন্দু $x_0$ এর আগে কোনো মান নেই। *Forward difference* এর জন্য শুধু পরের মানগুলোই লাগে:

   $$\Delta y_0 = y_1 - y_0, \qquad f'(x_0) \approx \frac{y_1 - y_0}{h}$$

   Newton এর forward interpolation ও differentiation সূত্র table এর উপরের দিকের $y_0, \Delta y_0, \Delta^2 y_0, \dots$ দিয়ে তৈরি, এবং $x$ যখন $x_0$ এর কাছে থাকে তখন এগুলো সবচেয়ে দ্রুত সঠিক মানের কাছে পৌঁছায় (converge করে)।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Middle values — মাঝের জন্য সবচেয়ে ভালো central difference সূত্র (Stirling, Bessel)।
   - (b) End values — শেষে ডান পাশে কোনো বিন্দু থাকে না, তাই সেখানে backward difference ব্যবহার হয়।
   - (d) None — ভুল, কারণ (c) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Forward → table এর শুরু; Backward → table এর শেষ; Central → মাঝখান।
   - Forward operator: $\Delta f(x) = f(x+h) - f(x)$।
   - Backward operator: $\nabla f(x) = f(x) - f(x-h)$।
   - Shift operator: $E f(x) = f(x+h)$, তাই $\Delta = E - 1$ এবং $\nabla = 1 - E^{-1}$।
   - একপাশের (forward/backward) প্রথম অন্তরজের সূত্রে error $O(h)$; central সূত্রে $O(h^2)$।

   </blockquote>
   </details>

15. **Backward difference formula is suitable near:** *[nipu bhai mcq 673]*  
   (a) Beginning  
   (b) End  
   (c) Middle  
   (d) All

   answer: b — End  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) End।** Backward difference বর্তমান বিন্দু এবং তার *আগের* বিন্দুগুলো ব্যবহার করে। Table এর **শেষে** $x$ এর পরে আর কোনো বিন্দু থাকে না, তাই সেখানে এটিই সঠিক পছন্দ।

   **কেন এটিই সঠিক:**

   Table এর শেষ বিন্দু $x_n$ এ সামনের দিকে তাকানোর সুযোগ নেই। *Backward difference* পেছনের দিকে তাকায়:

   $$\nabla y_n = y_n - y_{n-1}, \qquad f'(x_n) \approx \frac{y_n - y_{n-1}}{h}$$

   Newton এর backward interpolation সূত্র শেষ মান $y_n$ থেকে শুরু হয় এবং table এর নিচের দিক থেকে $\nabla y_n, \nabla^2 y_n, \dots$ নেয়, সাথে $u = (x - x_n)/h$। $x$ যখন $x_n$ এর কাছে থাকে তখন $u$ ছোট, ফলে পদগুলো দ্রুত ছোট হয়ে মিলিয়ে যায়।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Beginning — শুরুর জন্য উপযুক্ত forward difference।
   - (c) Middle — মাঝের জন্য উপযুক্ত central difference সূত্র।
   - (d) All — প্রতিটি সূত্র শুধু নিজের অংশেই সবচেয়ে নির্ভুল; কোনো একটি সূত্র সব জায়গায় সেরা নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | Table এর অংশ | সূত্রের ধরন | উদাহরণ |
   |---|---|---|
   | শুরু | Forward ($\Delta$) | Newton forward |
   | মাঝখান | Central ($\delta$) | Stirling, Bessel, Gauss |
   | শেষ | Backward ($\nabla$) | Newton backward |

   - Backward সূত্রের একটি সাধারণ ব্যবহার: শেষ মানের একটু বাইরে *extrapolation* করা (যেমন পরের বছরের জনসংখ্যা অনুমান)।
   - এই সব সূত্রেই $x$ মানগুলো সমান ব্যবধানে থাকতে হয়।

   </blockquote>
   </details>

16. **Central difference formula for first derivative is:** *[nipu bhai mcq 673]*  
   (a) (f(x+h) − f(x))/h  
   (b) (f(x+h) − f(x−h))/(2h)  
   (c) (f(x+h) + f(x−h))/2  
   (d) None

   answer: b — (f(x+h) − f(x−h))/(2h)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) (f(x+h) − f(x−h))/(2h)।** Central difference হলো $x$ এর ঠিক বাম পাশের আর ঠিক ডান পাশের বিন্দু দুটি যোগ করা রেখার ঢাল; এই দুই বিন্দুর মধ্যে দূরত্ব $2h$।

   **কেন এটিই সঠিক:**

   অন্তরজ $f'(x)$ হলো $x$ বিন্দুতে বক্ররেখার ঢাল। Central difference দুই পাশের সমান দূরত্বের এক জোড়া বিন্দু দিয়ে এই ঢাল অনুমান করে:

   $$f'(x) \approx \frac{f(x+h) - f(x-h)}{2h}$$

   Taylor series থেকে, $f(x \pm h) = f(x) \pm h f'(x) + \frac{h^2}{2} f''(x) \pm \frac{h^3}{6} f'''(x) + \dots$। বিয়োগ করলে $f(x)$ আর $h^2$ এর পদ কেটে যায়, বাকি থাকে প্রায় $\frac{h^2}{6} f'''(x)$ পরিমাণ error, অর্থাৎ $O(h^2)$।

   Python এ দ্রুত যাচাই ($f = e^x$, $x = 1$, $h = 0.1$): এই সূত্রে error মাত্র 0.0045, যেখানে forward সূত্রে error 0.14।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) $(f(x+h) - f(x))/h$ — এটি *forward* difference, error $O(h)$।
   - (c) $(f(x+h) + f(x-h))/2$ — এটি দুটি function মানের *গড়*; এটি $f(x)$ এর নিজের মানের অনুমান, ঢালের নয়।
   - (d) None — ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | সূত্র | নাম | Error |
   |---|---|---|
   | $(f(x+h)-f(x))/h$ | Forward | $O(h)$ |
   | $(f(x)-f(x-h))/h$ | Backward | $O(h)$ |
   | $(f(x+h)-f(x-h))/(2h)$ | Central, প্রথম অন্তরজ | $O(h^2)$ |
   | $(f(x+h)-2f(x)+f(x-h))/h^2$ | Central, দ্বিতীয় অন্তরজ | $O(h^2)$ |

   </blockquote>
   </details>

17. **Error in forward difference is proportional to:** *[nipu bhai mcq 673]*  
   (a) h  
   (b) h²  
   (c) h³  
   (d) 1/h

   answer: a — h  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) h।** Forward difference $\frac{f(x+h) - f(x)}{h}$ এর truncation error প্রায় $\frac{h}{2} f''(x)$, তাই error $h$ এর সমানুপাতিক — এটি একটি *first-order* পদ্ধতি, $O(h)$।

   **কেন এটিই সঠিক:**

   *Truncation error* হলো Taylor series এর বাকি অংশ কেটে ফেলার কারণে তৈরি ভুল। লিখি:

   $$f(x+h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi)$$

   সাজিয়ে লিখলে পাই:

   $$\frac{f(x+h) - f(x)}{h} = f'(x) + \frac{h}{2} f''(\xi)$$

   বাড়তি পদ $\frac{h}{2} f''(\xi)$ টিই error, এবং এটি সরাসরি $h$ এর অনুপাতে বাড়ে বা কমে।

   Python এ $x = 1$ বিন্দুতে $f = e^x$ নিয়ে যাচাই: $h = 0.1$ হলে error 0.1406, $h = 0.05$ হলে 0.0691, আর $h = 0.025$ হলে 0.0343 — $h$ অর্ধেক করলে error ও অর্ধেক হয়, $O(h)$ এর মানে ঠিক এটাই।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) h² — এটি *central* difference এর error এর order।
   - (c) h³ — এটি Trapezoidal rule এর *local* (একটি strip এর) error, কোনো difference সূত্রের নয়।
   - (d) 1/h — round-off error $\varepsilon/h$ এর মতো আচরণ করে ($h$ ছোট হলে বাড়ে), কিন্তু সেটা সূত্রের truncation error নয়।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Forward ও backward difference → $O(h)$ (first order)।
   - Central difference → $O(h^2)$ (second order)।
   - মোট error = truncation ($\propto h$) + round-off ($\propto 1/h$), তাই সেরা $h$ খুব বড়ও না, খুব ছোটও না।
   - "Order $p$" মানে: $h$ অর্ধেক করলে error প্রায় $2^p$ দিয়ে ভাগ হয়ে যায়।

   </blockquote>
   </details>

18. **Trapezoidal rule approximates function by:** *[nipu bhai mcq 673]*  
   (a) Straight line  
   (b) Quadratic curve  
   (c) Cubic curve  
   (d) None

   answer: a — Straight line  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Straight line।** Trapezoidal rule প্রতিটি strip এর দুই প্রান্তের বিন্দুকে একটি সরলরেখা দিয়ে যুক্ত করে, ফলে বক্ররেখার নিচের ক্ষেত্রফল হয়ে যায় একটি ট্রাপিজিয়ামের (trapezium) ক্ষেত্রফল।

   **কেন এটিই সঠিক:**

   $\int_a^b f(x)\,dx$ অনুমান করতে এই নিয়ম বক্ররেখার বদলে $(a, f(a))$ ও $(b, f(b))$ বিন্দু দিয়ে যাওয়া সরলরেখা নেয় — অর্থাৎ 1 ঘাতের একটি বহুপদী। ওই রেখার নিচের অংশটি একটি ট্রাপিজিয়াম:

   $$\int_a^b f(x)\,dx \approx \frac{b-a}{2}\,[f(a) + f(b)]$$

   আরও নির্ভুল ফল পেতে $[a, b]$ কে $h$ প্রস্থের $n$ টি সমান strip এ ভাগ করে সব ট্রাপিজিয়ামের ক্ষেত্রফল যোগ করা হয় (*composite* rule):

   $$\int_a^b f\,dx \approx \frac{h}{2}\,[y_0 + 2(y_1 + y_2 + \dots + y_{n-1}) + y_n]$$

   ![Graph of a blue curve between x = a and x = b with a red straight line joining the curve's two end points; the trapezoidal rule takes the area under the red line](images/math-trapezoidal-rule-straight-line.png)
   *চিত্র: Trapezoidal rule — নীল বক্ররেখার বদলে দুই প্রান্ত যোগ করা লাল সরলরেখা নেওয়া হয়, আর তার নিচের ক্ষেত্রফলই উত্তর। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Quadratic curve — এটি Simpson's 1/3 rule (3 টি বিন্দু দিয়ে একটি parabola)।
   - (c) Cubic curve — এটি Simpson's 3/8 rule (4 টি বিন্দু দিয়ে)।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | নিয়ম | কোন বক্ররেখা | প্রতি panel এ বিন্দু | কতগুলো interval লাগে | কত ঘাত পর্যন্ত হুবহু |
   |---|---|---|---|---|
   | Trapezoidal | সরলরেখা | 2 | যেকোনো $n$ | ≤ 1 |
   | Simpson's 1/3 | Parabola | 3 | জোড় $n$ | ≤ 3 |
   | Simpson's 3/8 | Cubic | 4 | 3 এর গুণিতক | ≤ 3 |

   - তিনটিই *Newton-Cotes* সূত্র (সমান ব্যবধানের বিন্দু)।
   - Composite Trapezoidal এর error $O(h^2)$।

   </blockquote>
   </details>

19. **Simpson’s 1/3 rule uses:** *[nipu bhai mcq 673]*  
   (a) 2 intervals  
   (b) 3 intervals  
   (c) 1 interval  
   (d) 4 intervals

   answer: a — 2 intervals  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 2 intervals।** Simpson's 1/3 rule একবার প্রয়োগ করলে তা **দুটি** সমান sub-interval জুড়ে কাজ করে (তিনটি বিন্দু $a$, $m$, $b$) এবং এই তিন বিন্দুর উপর দিয়ে একটি parabola বসায়।

   **কেন এটিই সঠিক:**

   একটি parabola (2 ঘাতের বহুপদী) ঠিক করতে তিনটি বিন্দু লাগে। সমান step $h$ হলে $x_0, x_1, x_2$ বিন্দু তিনটি দুটি sub-interval তৈরি করে। Parabola টিকে integrate করলে পাওয়া যায়:

   $$\int_{x_0}^{x_2} f(x)\,dx \approx \frac{h}{3}\,[y_0 + 4y_1 + y_2]$$

   নামের "1/3" এসেছে এই $h/3$ গুণক থেকে। বড় পরিসরে নিয়মটি জোড়ায় জোড়ায় strip এর উপর বারবার প্রয়োগ হয়, তাই মোট interval সংখ্যা $n$ অবশ্যই **জোড়** হতে হবে:

   $$\int_a^b f\,dx \approx \frac{h}{3}\,[y_0 + 4(y_1 + y_3 + \dots) + 2(y_2 + y_4 + \dots) + y_n]$$

   ![Graph with a blue curve f(x) and a red parabola P(x) passing through the three points at a, the midpoint m, and b; Simpson's 1/3 rule integrates the red parabola](images/math-simpson-one-third-rule-parabola.png)
   *চিত্র: Simpson's 1/3 rule — $a$, মধ্যবিন্দু $m$ ও $b$ এই 3 টি বিন্দু (2 টি interval) দিয়ে লাল parabola বসানো হয়, তারপর সেটির নিচের ক্ষেত্রফল নেওয়া হয়। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) 3 intervals — এটি Simpson's 3/8 rule (4 টি বিন্দু, cubic)।
   - (c) 1 interval — এটি Trapezoidal rule (2 টি বিন্দু, সরলরেখা)।
   - (d) 4 intervals — এটি Boole's rule (5 টি বিন্দু, ঘাত 4)।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Simpson's 1/3: weight 1, 4, 1; গুণক $h/3$; $n$ জোড়; global error $O(h^4)$।
   - Simpson's 3/8: weight 1, 3, 3, 1; গুণক $3h/8$; $n$ হবে 3 এর গুণিতক; global error $O(h^4)$।
   - দুটো নিয়মই 3 ঘাত পর্যন্ত বহুপদীর জন্য **হুবহু** উত্তর দেয় (Python যাচাই: $\int_0^2 x^3dx = 4$ ঠিক ঠিক পাওয়া যায়)।
   - $n = 12$ নিয়ে $\int_0^1 e^x dx$ এর Python পরীক্ষা: Trapezoidal এর error ≈ $10^{-3}$, Simpson's 1/3 এর error ≈ $4.6 \times 10^{-7}$।

   </blockquote>
   </details>

20. **Simpson’s 3/8 rule uses:** *[nipu bhai mcq 673]*  
   (a) 2 points  
   (b) 3 points  
   (c) 4 points  
   (d) 5 points

   answer: c — 4 points  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 4 points।** Simpson's 3/8 rule একবার প্রয়োগ করলে সমান ব্যবধানের **চারটি** বিন্দুর উপর দিয়ে একটি cubic বহুপদী বসায়; এই চার বিন্দু তিনটি sub-interval তৈরি করে।

   **কেন এটিই সঠিক:**

   একটি cubic (3 ঘাত) ঠিক করতে চারটি বিন্দু লাগে। $x_0, x_1, x_2, x_3$ বিন্দু আর step $h$ নিয়ে সেই cubic কে integrate করলে পাওয়া যায়:

   $$\int_{x_0}^{x_3} f(x)\,dx \approx \frac{3h}{8}\,[y_0 + 3y_1 + 3y_2 + y_3]$$

   "3/8" নামটি এসেছে $3h/8$ গুণক থেকে। বারবার প্রয়োগ করলে (composite রূপে) মোট interval সংখ্যা অবশ্যই **3 এর গুণিতক** হতে হবে।

   Python যাচাই: $\int_0^3 x^3\,dx = 20.25$; 3 টি interval নিয়ে 3/8 rule ঠিক 20.25 দেয়।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) 2 points — এটি Trapezoidal rule (সরলরেখা)।
   - (b) 3 points — এটি Simpson's 1/3 rule (parabola, 2 টি interval)।
   - (d) 5 points — এটি Boole's rule (ঘাত 4, 4 টি interval)।

   **পরীক্ষার জন্য মনে রাখুন:**

   | নিয়ম | বিন্দু | Interval | Weight | গুণক |
   |---|---|---|---|---|
   | Trapezoidal | 2 | 1 | 1, 1 | $h/2$ |
   | Simpson's 1/3 | 3 | 2 | 1, 4, 1 | $h/3$ |
   | Simpson's 3/8 | 4 | 3 | 1, 3, 3, 1 | $3h/8$ |
   | Boole's | 5 | 4 | 7, 32, 12, 32, 7 | $2h/45$ |

   - Simpson's 1/3 এ $n$ জোড় হতে হয়; Simpson's 3/8 এ $n$ কে 3 দিয়ে বিভাজ্য হতে হয়; অন্য বিজোড় $n$ হলে দুটো মিলিয়ে ব্যবহার করুন।
   - দুটো Simpson নিয়মের order একই (global ভাবে $O(h^4)$); তবে একটি panel এর জন্য 3/8 rule এর error ধ্রুবক একটু বড় (3/80 বনাম 1/90)।

   </blockquote>
   </details>

21. **Error in trapezoidal rule is proportional to:** *[nipu bhai mcq 673]*  
   (a) h²  
   (b) h³  
   (c) h⁴  
   (d) h

   answer: a — h²  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) h²।** Composite Trapezoidal rule এর মোট error $E = -\frac{(b-a)}{12}\,h^2 f''(\xi)$, তাই এটি $h^2$ এর সমানুপাতিক। (শুধু *একটি* strip এর error $h^3$ এর সমানুপাতিক; প্রশ্নে "local" বা "single interval" লেখা থাকলে $h^3$ বেছে নিন।)

   **কেন এটিই সঠিক:**

   $h$ প্রস্থের একটি strip এ বক্ররেখার বদলে সরলরেখা নিলে error হয় $-\frac{h^3}{12} f''(\xi)$ — এটি *local* error। $[a, b]$ জুড়ে strip আছে $n = (b-a)/h$ টি। $n$ টি local error যোগ করলে:

   $$n \cdot \frac{h^3}{12} = \frac{b-a}{h}\cdot\frac{h^3}{12} = \frac{(b-a)\,h^2}{12}$$

   অর্থাৎ $h$ এর একটি ঘাত কমে যায়, আর *global* error হয় $O(h^2)$। সূত্রে $f''$ থাকায় বোঝা যায় সরলরেখার জন্য ($f'' = 0$) নিয়মটি হুবহু উত্তর দেয়।

   $\int_0^1 e^x dx$ এর উপর Python যাচাই: $n = 6$ এ error 0.00398, $n = 12$ এ 0.00099, $n = 24$ এ 0.00025 — প্রতিবার $h$ অর্ধেক করলে error 4 দিয়ে ভাগ হয়, অর্থাৎ $2^2$।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) h³ — এটি শুধু একটি strip এর local error, পুরো নিয়মের error নয়।
   - (c) h⁴ — এটি Simpson's rule এর global error এর order।
   - (d) h — এটি forward difference বা Euler পদ্ধতির order।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পদ্ধতি | Local error | Global error |
   |---|---|---|
   | Trapezoidal | $O(h^3)$ | $O(h^2)$ |
   | Simpson's 1/3 | $O(h^5)$ | $O(h^4)$ |
   | Simpson's 3/8 | $O(h^5)$ | $O(h^4)$ |
   | Euler (ODE) | $O(h^2)$ | $O(h)$ |
   | RK4 (ODE) | $O(h^5)$ | $O(h^4)$ |

   </blockquote>
   </details>

22. **Romberg integration is based on:** *[nipu bhai mcq 673]*  
   (a) Newton forward difference  
   (b) Richardson extrapolation  
   (c) Lagrange polynomial  
   (d) Gaussian elimination

   answer: b — Richardson extrapolation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Richardson extrapolation।** Romberg integration এ step size $h, h/2, h/4, \dots$ নিয়ে Trapezoidal rule এর ফলগুলো বের করা হয়, তারপর Richardson extrapolation দিয়ে সেগুলো বারবার মিলিয়ে error এর পদগুলো বাদ দেওয়া হয়।

   **কেন এটিই সঠিক:**

   *Richardson extrapolation* হলো প্রধান error পদটি সরিয়ে ফেলার একটি কৌশল। কোনো পদ্ধতির error যদি $\approx Ch^2$ হয়, তবে $h$ ও $h/2$ দুই step নিয়ে:

   $$R = T(h/2) + \frac{T(h/2) - T(h)}{4 - 1}$$

   এতে $h^2$ এর পদ কেটে যায় এবং error হয় $h^4$ order এর। (এই প্রথম ধাপটি আসলে Simpson's 1/3 rule ই ফিরিয়ে দেয়।) Romberg এই প্রক্রিয়াটি একটি ত্রিভুজাকার table এ বারবার করে — প্রতিটি নতুন column পরের error পদটি ($h^4$, তারপর $h^6$, ...) সরিয়ে দেয় — ফলে কয়েকটি সস্তা Trapezoidal যোগফল থেকেই খুব নির্ভুল উত্তর পাওয়া যায়।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Newton forward difference — এটি একটি interpolation সূত্র, Romberg এর মূল ধারণা নয়।
   - (c) Lagrange polynomial — এটিও আরেকটি interpolation সূত্র।
   - (d) Gaussian elimination — এটি রৈখিক সমীকরণ জোট সমাধান করে; আর একে *Gaussian quadrature* এর সাথে গুলিয়ে ফেলবেন না, সেটি আলাদা একটি integration পদ্ধতি।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Romberg = composite Trapezoidal rule + বারবার Richardson extrapolation।
   - Romberg table এর প্রতিটি column order 2 করে বাড়ায়: $O(h^2) \rightarrow O(h^4) \rightarrow O(h^6) \dots$
   - Trapezoidal rule এর প্রথম extrapolation = Simpson's 1/3 rule।
   - যে পদ্ধতির error এ $h$ এর ঘাত জানা, তার সবগুলোতেই Richardson extrapolation ব্যবহার করা যায় (numerical অন্তরজের ক্ষেত্রেও)।
   - Gaussian quadrature অসমান "সেরা" বিন্দু বেছে নেয়; Newton-Cotes নিয়মগুলো (Trapezoidal, Simpson) সমান ব্যবধান ব্যবহার করে।

   </blockquote>
   </details>

23. **Bisection method is:** *[nipu bhai mcq 673]*  
   (a) Iterative  
   (b) Direct  
   (c) Exact  
   (d) None

   answer: a — Iterative  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Iterative।** Bisection পদ্ধতিতে একই কাজ বারবার করা হয় — ব্যবধানটিকে (interval) অর্ধেক করা, তারপর যে অর্ধেকে মূল (root) আছে সেটি রেখে দেওয়া — যতক্ষণ না ব্যবধান যথেষ্ট ছোট হয়। তাই এটি একটি পুনরাবৃত্তিমূলক (iterative) পদ্ধতি।

   **কেন এটিই সঠিক:**

   Iterative পদ্ধতি একটি আনুমানিক মান দিয়ে শুরু করে, তারপর ধাপে ধাপে সেটিকে আরও ভালো করে। অন্যদিকে direct পদ্ধতি নির্দিষ্ট, সীমিত সংখ্যক ধাপেই উত্তরে পৌঁছে যায় (যেমন Gaussian elimination)। Bisection-এর কাজের ধারা এরকম:
   - এমন একটি ব্যবধান $[a, b]$ নিয়ে শুরু করুন, যেখানে $f(a)$ ও $f(b)$-এর চিহ্ন বিপরীত;
   - মধ্যবিন্দু বের করুন: $c = (a+b)/2$;
   - $[a, c]$ আর $[c, b]$-এর মধ্যে যেটিতে এখনও চিহ্নের পরিবর্তন আছে, সেটি রাখুন;
   - ব্যবধানের দৈর্ঘ্য কাঙ্ক্ষিত সহনসীমার (tolerance) চেয়ে ছোট না হওয়া পর্যন্ত এভাবে চালিয়ে যান।

   প্রতি ধাপে ব্যবধান ঠিক অর্ধেক হয়। $f(x) = x^2 - 2$-এর জন্য $[1, 2]$ থেকে Python-এ চালিয়ে দেখা গেছে, ব্যবধানের দৈর্ঘ্য হয় 0.5, 0.25, 0.125, 0.0625, 0.03125। $n$ ধাপ পরে দৈর্ঘ্য দাঁড়ায় $(b-a)/2^n$। এই পদ্ধতি সবসময় অভিসারী (converge করে), তবে ধীরে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Direct — direct পদ্ধতি নির্দিষ্ট সংখ্যক হিসাবেই শেষ হয়; কিন্তু bisection-এ কত ধাপ লাগবে তা নির্ভর করে আপনি কতটা নির্ভুলতা চান তার উপর।
   - (c) Exact — এটি প্রতি ধাপে আরও কাছাকাছি একটি আনুমানিক মান দেয়; ঠিক মূলে গিয়ে পড়া খুবই বিরল।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Bisection একটি *bracketing* পদ্ধতি (মূলকে সবসময় একটি ব্যবধানের ভেতরে আটকে রাখে) → তাই সবসময় converge করে।
   - এর অভিসরণ (convergence) *linear* — প্রতি ধাপে ত্রুটির সীমা অর্ধেক হয়।
   - সহনসীমা $\varepsilon$-এর জন্য প্রয়োজনীয় ধাপ: $n \ge \log_2\!\big((b-a)/\varepsilon\big)$।
   - অন্য নাম: *interval halving* পদ্ধতি, *Bolzano* পদ্ধতি।
   - Regula falsi (false position) পদ্ধতিও bracketing; আর Newton-Raphson ও secant হলো open পদ্ধতি (converge না-ও করতে পারে)।

   </blockquote>
   </details>

24. **Condition for applying bisection method is:** *[nipu bhai mcq 673]*  
   (a) f(a)f(b) > 0  
   (b) f(a)f(b) < 0  
   (c) f(a) = f(b)  
   (d) None

   answer: b — f(a)f(b) < 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) f(a)f(b) < 0।** Bisection চালাতে হলে $f(a)$ ও $f(b)$-এর চিহ্ন বিপরীত হতে হবে; তাহলে $f$ অবিচ্ছিন্ন (continuous) হলে বক্ররেখাটি $a$ ও $b$-এর মাঝে কোথাও না কোথাও শূন্য অতিক্রম করবেই।

   **কেন এটিই সঠিক:**

   এই শর্ত এসেছে *Intermediate Value Theorem* (মধ্যমান উপপাদ্য) থেকে: $f$ যদি $[a, b]$-এ অবিচ্ছিন্ন হয় এবং $f(a)$ ও $f(b)$-এর চিহ্ন বিপরীত হয়, তবে $(a, b)$-এর ভেতরে অন্তত একটি $c$ আছে যেখানে $f(c) = 0$। "চিহ্ন বিপরীত" কথাটিকে সংক্ষেপে লেখা হয় $f(a) \cdot f(b) < 0$ — কারণ একটি ধনাত্মক আর একটি ঋণাত্মক সংখ্যার গুণফল ঋণাত্মক। প্রতিটি ধাপে bisection দুই অর্ধেকের উপর এই একই পরীক্ষা চালায় এবং যে অর্ধেকে গুণফল তখনও ঋণাত্মক, সেটিকেই রাখে।

   ![Graph of a curve going from F(a1) above the x-axis to F(b1) below it; braces show the interval being halved step by step around the root marked in red](images/math-bisection-method-halving-interval.png)
   *চিত্র: Bisection বারবার সেই অর্ধেকটিই রাখে, যেখানে এখনও চিহ্নের পরিবর্তন আছে; এভাবে লাল চিহ্নিত মূলের চারপাশে ব্যবধান ছোট হতে থাকে। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) $f(a)f(b) > 0$ — এখানে দুটি মানের চিহ্ন একই; তাহলে মাঝে কোনো মূল না-ও থাকতে পারে, অথবা জোড় সংখ্যক মূল থাকতে পারে। তাই পদ্ধতিটি কোনো নিশ্চয়তা দিতে পারে না।
   - (c) $f(a) = f(b)$ — দুই প্রান্তে মান সমান হলে মাঝে মূল আছে কিনা, সে বিষয়ে কিছুই বোঝা যায় না।
   - (d) None — ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - শর্ত দুটি: $[a, b]$-এ $f$ অবিচ্ছিন্ন **এবং** $f(a)f(b) < 0$।
   - মধ্যবিন্দু $c = (a+b)/2$; যদি $f(a)f(c) < 0$ হয়, তবে মূল $[a, c]$-এ, নইলে $[c, b]$-এ।
   - *Regula falsi* (false position) পদ্ধতিতেও এই একই চিহ্ন-পরিবর্তনের শর্ত লাগে।
   - যে মূলে বক্ররেখা x-অক্ষকে শুধু ছুঁয়ে যায় (যেমন $x^2 = 0$), সেখানে চিহ্ন বদলায় না; তাই bisection সেই মূল খুঁজে পায় না।
   - $n$ ধাপ পরে ত্রুটি $\le (b-a)/2^n$।

   </blockquote>
   </details>

25. **Newton-Raphson method formula is:** *[nipu bhai mcq 673]*  
   (a) $x_{n+1} = x_n - f(x_n)/f'(x_n)$  
   (b) $x_{n+1} = (a+b)/2$  
   (c) $x_{n+1} = f(x_n)$  
   (d) None

   answer: a — $x_{n+1} = x_n - f(x_n)/f'(x_n)$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) $x_{n+1} = x_n - f(x_n)/f'(x_n)$।** Newton-Raphson পদ্ধতিতে বর্তমান আনুমানিক বিন্দুতে বক্ররেখার স্পর্শক (tangent) আঁকা হয়; সেই স্পর্শক x-অক্ষকে যেখানে ছেদ করে, সেটিই পরের আনুমানিক মান।

   **কেন এটিই সঠিক:**

   আনুমানিক মান $x_n$-এ স্পর্শকের সমীকরণ $y = f(x_n) + f'(x_n)(x - x_n)$। এখানে $y = 0$ বসিয়ে $x$-এর মান বের করলে পাই

   $$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$

   উদাহরণ: $f(x) = x^2 - 2$ (যার মূল $\sqrt{2}$)-এর জন্য সূত্রটি হয় $x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n}$। $x_0 = 1$ থেকে Python-এ চালালে ত্রুটিগুলো আসে মোটামুটি $8.6 \times 10^{-2}$, $2.5 \times 10^{-3}$, $2.1 \times 10^{-6}$, $1.6 \times 10^{-12}$ — অর্থাৎ প্রতি ধাপে সঠিক অঙ্কের সংখ্যা প্রায় দ্বিগুণ হয়।

   ![Blue curve y = f(x) with a red tangent line drawn at the point (x_n, f(x_n)); the tangent meets the x-axis at x_(n+1), the next Newton-Raphson guess](images/math-newton-raphson-tangent-step.png)
   *চিত্র: Newton-Raphson-এর একটি ধাপ — স্পর্শক ধরে নেমে x-অক্ষে যেখানে পৌঁছাবেন, সেটিই পরের মান। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) $(a+b)/2$ — এটি bisection পদ্ধতির মধ্যবিন্দুর সূত্র।
   - (c) $x_{n+1} = f(x_n)$ — এটি $x = f(x)$ আকারের সমীকরণের সাধারণ fixed-point iteration, Newton-এর সূত্র নয়।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - এই পদ্ধতিতে অন্তরজ $f'(x)$ লাগে; $f'(x_n) = 0$ বা শূন্যের খুব কাছাকাছি হলে পদ্ধতি ব্যর্থ হয় বা এলোমেলো আচরণ করে।
   - সরল মূলের (simple root) কাছে অভিসরণ **quadratic** (order 2); পুনরাবৃত্ত মূলে (repeated root) তা শুধু linear।
   - এটি একটি *open* পদ্ধতি: একটিমাত্র শুরুর মান লাগে, কোনো bracket নেই, তাই converge করার নিশ্চয়তাও নেই।
   - $N$-এর বর্গমূল বের করার সূত্র: $x_{n+1} = \frac{1}{2}\left(x_n + \frac{N}{x_n}\right)$।
   - Secant পদ্ধতিতে $f'(x_n)$-এর বদলে শেষ দুটি বিন্দু দিয়ে যাওয়া রেখার ঢাল ব্যবহার করা হয়।

   </blockquote>
   </details>

26. **Convergence of Newton-Raphson method is:** *[nipu bhai mcq 674]*  
   (a) Linear  
   (b) Quadratic  
   (c) Cubic  
   (d) None

   answer: b — Quadratic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Quadratic।** সরল মূলের কাছে Newton-Raphson-এর নতুন ত্রুটি মোটামুটি আগের ত্রুটির *বর্গের* একটি ধ্রুবক গুণিতক ($e_{n+1} \approx C e_n^2$); তাই এর অভিসরণের ক্রম (order of convergence) 2।

   **কেন এটিই সঠিক:**

   *Order of convergence* $p$ মানে $e_{n+1} \approx C\,e_n^{\,p}$, যেখানে $e_n$ হলো $n$-তম ধাপের ত্রুটি। Newton-Raphson-এর ক্ষেত্রে মূল $r$-এর চারপাশে Taylor series দিয়ে বিস্তার করলে পাওয়া যায়

   $$e_{n+1} \approx \frac{f''(r)}{2f'(r)}\,e_n^2$$

   অর্থাৎ ত্রুটি $10^{-3}$ হলে পরের ধাপে তা হবে প্রায় $10^{-6}$ — প্রতি ধাপে সঠিক অঙ্কের সংখ্যা প্রায় দ্বিগুণ। $x^2 - 2$-এর জন্য $x_0 = 1$ থেকে Python-এ চালিয়ে এটিই দেখা যায়: ত্রুটি $2.5 \times 10^{-3} \rightarrow 2.1 \times 10^{-6} \rightarrow 1.6 \times 10^{-12}$।

   তবে এই গতি পেতে হলে শুরুর মান ভালো হতে হবে, মূলটি *সরল* (পুনরাবৃত্ত নয়) হতে হবে, এবং $f'(r) \ne 0$ হতে হবে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Linear — এটি bisection-এর অভিসরণ (আর পুনরাবৃত্ত মূলে Newton-Raphson-এরও)।
   - (c) Cubic — Halley পদ্ধতির মতো কিছু পদ্ধতি order 3-এ পৌঁছায়, Newton-Raphson নয়।
   - (d) None — ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পদ্ধতি | অভিসরণের ক্রম | অন্তরজ লাগে? | সবসময় converge করে? |
   |---|---|---|---|
   | Bisection | 1 (linear) | না | হ্যাঁ (bracketing) |
   | Regula falsi | 1 (linear) | না | হ্যাঁ (bracketing) |
   | Fixed-point iteration | 1 (linear) | না | শুধু মূলের কাছে $\lvert g'(x)\rvert < 1$ হলে |
   | Secant | ≈ 1.618 (superlinear) | না | না |
   | Newton-Raphson | 2 (quadratic) | হ্যাঁ | না |

   </blockquote>
   </details>

27. **Secant method does not require:** *[nipu bhai mcq 674]*  
   (a) Initial guess  
   (b) Derivative  
   (c) Function value  
   (d) Iteration

   answer: b — Derivative  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Derivative।** Secant পদ্ধতিতে Newton-এর সূত্রের অন্তরজ $f'(x_n)$-এর জায়গায় শেষ দুটি বিন্দু দিয়ে যাওয়া রেখার ঢাল বসানো হয়; তাই কখনোই $f'(x)$ হিসাব করতে হয় না।

   **কেন এটিই সঠিক:**

   *Secant* হলো বক্ররেখার দুটি বিন্দু দিয়ে যাওয়া একটি সরলরেখা (ছেদক)। সবশেষ দুটি আনুমানিক মান $x_{n-1}$ ও $x_n$ নিয়ে সূত্রটি হয়:

   $$x_{n+1} = x_n - f(x_n)\,\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$$

   এখানে $\frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}$ ভগ্নাংশটি আসলে $f'(x_n)$-এর একটি finite-difference আনুমানিক মান। অন্তরজ বের করা কঠিন বা অসম্ভব হলে এই পদ্ধতি খুব কাজে আসে। বিনিময়ে দুটি শুরুর মান লাগে, আর অভিসরণ সামান্য ধীর — ক্রম প্রায় 1.618 (golden ratio)। $x^2 - 2$-এর জন্য 1 ও 2 থেকে শুরু করে Python-এ ত্রুটি আসে $4.2 \times 10^{-4} \rightarrow 2.1 \times 10^{-6} \rightarrow 3.2 \times 10^{-10}$।

   ![Red curve f(x) with blue secant lines: the line through the points at x0 and x1 meets the x-axis at x2, and the next line through x1 and x2 gives x3](images/math-secant-method-iterations.png)
   *চিত্র: Secant পদ্ধতি — শেষ দুটি বিন্দু দিয়ে যাওয়া রেখা x-অক্ষকে যেখানে কাটে, সেটিই নতুন আনুমানিক মান। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Initial guess — উল্টো, এতে *দুটি* শুরুর মান লাগে।
   - (c) Function value — প্রতি ধাপেই $f(x_n)$ ও $f(x_{n-1})$ ব্যবহার করা হয়।
   - (d) Iteration — এটি স্বভাবতই একটি পুনরাবৃত্তিমূলক পদ্ধতি।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Secant: 2টি শুরুর বিন্দু, অন্তরজ লাগে না, ক্রম ≈ 1.618, converge না-ও করতে পারে (open পদ্ধতি)।
   - Regula falsi একই secant-রেখার সূত্র ব্যবহার করে, কিন্তু মূলকে bracket-এর (চিহ্ন পরিবর্তন) ভেতরে রাখে; তাই সবসময় converge করে, তবে শুধু linear গতিতে।
   - Newton-Raphson: 1টি শুরুর বিন্দু, $f'$ লাগে, ক্রম 2।
   - প্রতি ধাপে secant-এ 1টি নতুন ফাংশন-মান লাগে; Newton-এ লাগে $f$ ও $f'$ দুটোই।

   </blockquote>
   </details>

28. **Euler’s method is:** *[nipu bhai mcq 674]*  
   (a) First-order method  
   (b) Second-order method  
   (c) Fourth-order method  
   (d) None

   answer: a — First-order method  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) First-order method।** Euler পদ্ধতির সামগ্রিক ত্রুটি (global error) ধাপের দৈর্ঘ্য $h$-এর সমানুপাতিক ($O(h)$); তাই এটি প্রথম ক্রমের (first-order) পদ্ধতি।

   **কেন এটিই সঠিক:**

   Euler পদ্ধতি দিয়ে প্রাথমিক মানের সমস্যা (initial value problem) $y' = f(x, y)$, $y(x_0) = y_0$ সমাধান করা হয়। বর্তমান বিন্দু থেকে স্পর্শক রেখা ধরে ছোট্ট একটি ধাপ $h$ এগোনো হয়:

   $$y_{n+1} = y_n + h\, f(x_n, y_n)$$

   এটি আসলে Taylor series-কে প্রথম অন্তরজের পদের পরেই কেটে ফেলা। এক ধাপে যে ত্রুটি হয় (*local error*), তা $O(h^2)$। পুরো ব্যবধান জুড়ে প্রায় $1/h$টি ধাপ থাকে, তাই *global error* দাঁড়ায় $O(h)$ — অর্থাৎ প্রথম ক্রম।

   Python-এ $y' = y$, $y(0) = 1$ নিয়ে $x = 1$ পর্যন্ত পরীক্ষা (নির্ভুল উত্তর $e$): $h = 0.1$-এ ত্রুটি 0.1245, আর $h = 0.05$-এ 0.0650। $h$ অর্ধেক করলে ত্রুটিও শুধু অর্ধেক হয় — এটিই প্রথম ক্রমের পদ্ধতির লক্ষণ।

   ![Blue exact solution curve and a red broken line A0, A1, A2, A3, A4 made of short straight tangent steps that drift away from the curve](images/math-euler-method-tangent-steps.png)
   *চিত্র: Euler পদ্ধতি ছোট ছোট স্পর্শক-ধাপ ধরে এগোয়; তাই লাল পথটি আসল নীল বক্ররেখা থেকে ধীরে ধীরে সরে যায়। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Second-order method — এটি Modified Euler / Heun পদ্ধতি (RK2)।
   - (c) Fourth-order method — এটি classical Runge-Kutta পদ্ধতি (RK4)।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পদ্ধতি | ক্রম (order) | প্রতি ধাপে ফাংশন হিসাবের সংখ্যা |
   |---|---|---|
   | Euler | 1 | 1 |
   | Modified Euler / Heun (RK2) | 2 | 2 |
   | Classical Runge-Kutta (RK4) | 4 | 4 |

   - Euler পদ্ধতি = প্রথম ক্রমের Runge-Kutta পদ্ধতি।
   - পদ্ধতিটি সহজ, কিন্তু ভালো নির্ভুলতার জন্য খুব ছোট $h$ লাগে।

   </blockquote>
   </details>

29. **Modified Euler’s method is also called:** *[nipu bhai mcq 674]*  
   (a) Runge-Kutta 2nd order  
   (b) Runge-Kutta 4th order  
   (c) Trapezoidal rule  
   (d) Gauss method

   answer: a — Runge-Kutta 2nd order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Runge-Kutta 2nd order।** Modified Euler পদ্ধতি (যার আরেক নাম *Heun পদ্ধতি*) প্রতি ধাপে দুবার ঢাল হিসাব করে এবং এর সামগ্রিক ত্রুটি $O(h^2)$; তাই এটি দ্বিতীয় ক্রমের Runge-Kutta পদ্ধতি (RK2)।

   **কেন এটিই সঠিক:**

   সাধারণ Euler পদ্ধতি শুধু ধাপের শুরুর বিন্দুর ঢাল ব্যবহার করে। Modified Euler এটিকে উন্নত করে দুই ভাগে:
   - *Predictor* (অনুমান): প্রথমে একটি সাধারণ Euler ধাপ দিয়ে শেষ মানটি আন্দাজ করা হয়, $\tilde{y} = y_n + h f(x_n, y_n)$।
   - *Corrector* (সংশোধন): এরপর শুরুর বিন্দুর ঢাল আর আন্দাজ করা শেষ বিন্দুর ঢালের গড় নেওয়া হয়:

   $$y_{n+1} = y_n + \frac{h}{2}\left[f(x_n, y_n) + f(x_{n+1}, \tilde{y})\right]$$

   এটি হুবহু Runge-Kutta-র ছাঁচে পড়ে: $k_1 = h f(x_n, y_n)$, $k_2 = h f(x_n + h, y_n + k_1)$, $y_{n+1} = y_n + \frac{1}{2}(k_1 + k_2)$। Python-এ $y' = y$ নিয়ে 0 থেকে 1 পর্যন্ত পরীক্ষা: $h = 0.1$-এ ত্রুটি 0.0042, $h = 0.05$-এ 0.0011 — প্রায় 4 গুণ কম, অর্থাৎ ক্রম সত্যিই 2।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Runge-Kutta 4th order — RK4 চারটি ঢাল ব্যবহার করে এবং চতুর্থ ক্রমের।
   - (c) Trapezoidal rule — দুই ঢালের গড় নেওয়ার ধারণাটি trapezoidal ভাবনা থেকে এসেছে ঠিকই, কিন্তু trapezoidal rule নিজে একটি সংখ্যাগত *যোগজীকরণের* (numerical integration) সূত্র (অথবা একটি implicit ODE পদ্ধতি); এই explicit পদ্ধতির নাম নয়।
   - (d) Gauss method — এটি বলতে Gaussian elimination বা Gauss quadrature বোঝায়; এর সঙ্গে কোনো সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Euler = RK1; Modified Euler / Heun = RK2; classical RK4 = চতুর্থ ক্রম।
   - Modified Euler একটি *predictor-corrector* পদ্ধতি।
   - কিছু বইয়ে *midpoint* পদ্ধতিকেও "modified Euler" বলা হয়; সেটিও RK2।
   - RK2-এর local error: $O(h^3)$; global error: $O(h^2)$।

   </blockquote>
   </details>

30. **Runge-Kutta 4th order is popular because:** *[nipu bhai mcq 674]*  
   (a) High accuracy  
   (b) Low cost  
   (c) Both  
   (d) None

   answer: c — Both  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Both।** Classical Runge-Kutta (RK4) প্রতি ধাপে মাত্র চারটি সহজ ফাংশন-হিসাব দিয়ে, কোনো অন্তরজ ছাড়াই, চতুর্থ ক্রমের নির্ভুলতা দেয়; তাই এতে উচ্চ নির্ভুলতা আর যুক্তিসংগত হিসাব-খরচের চমৎকার ভারসাম্য আছে। (কিছু বই শুধু "উচ্চ নির্ভুলতা"-র উপর জোর দেয়; এখানে "low cost" মানে একই নির্ভুলতার অন্য পদ্ধতির — যেমন Taylor series পদ্ধতির — তুলনায় সস্তা।)

   **কেন এটিই সঠিক:**

   RK4 প্রতিটি ধাপের ভেতরে চারবার ঢাল মেপে নেয়, তারপর 1, 2, 2, 1 ভার (weight) দিয়ে সেগুলো মেলায়:

   $$k_1 = h f(x_n, y_n), \quad k_2 = h f\!\left(x_n + \tfrac{h}{2}, y_n + \tfrac{k_1}{2}\right)$$
   $$k_3 = h f\!\left(x_n + \tfrac{h}{2}, y_n + \tfrac{k_2}{2}\right), \quad k_4 = h f(x_n + h, y_n + k_3)$$
   $$y_{n+1} = y_n + \tfrac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4)$$

   এর সামগ্রিক ত্রুটি $O(h^4)$। Python-এ $y' = y$ নিয়ে 0 থেকে 1 পর্যন্ত $h = 0.1$-এ পরীক্ষা: RK4-এর ত্রুটি $2.1 \times 10^{-6}$, যেখানে Euler-এর 0.12। Euler দিয়ে এই নির্ভুলতা পেতে প্রায় 650,000টি ধাপ লাগত (Python দিয়ে যাচাই করা), অথচ RK4-এ লাগে মাত্র 10টি ধাপ, প্রতিটিতে 4টি হিসাব। তাই একই নির্ভুলতার জন্য RK4 অনেক সস্তা। তা ছাড়া চতুর্থ ক্রমের Taylor পদ্ধতির মতো এতে $f$-এর কোনো অন্তরজও লাগে না।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) High accuracy — কথাটি সত্য, কিন্তু কারণের অর্ধেক মাত্র; বইয়ের উত্তরে দুটোই চাওয়া হয়েছে।
   - (b) Low cost — এটিও অর্ধেক কারণ; শুধু প্রতি ধাপের খরচ ধরলে Euler আরও সস্তা।
   - (d) None — ভুল, দুটো কারণই খাটে।

   **পরীক্ষার জন্য মনে রাখুন:**
   - RK4: প্রতি ধাপে 4টি ফাংশন-হিসাব; local error $O(h^5)$, global error $O(h^4)$।
   - ভার 1, 2, 2, 1, তারপর 6 দিয়ে ভাগ (Simpson's rule-এর মতো)।
   - RK পদ্ধতিগুলো *single-step*: শুধু আগের বিন্দুটি লাগে, তাই এরা *self-starting* (নিজে থেকেই শুরু করতে পারে)।
   - Multi-step পদ্ধতিগুলো (Adams-Bashforth, Milne) প্রায়ই প্রথম কয়েকটি শুরুর মান বের করতে RK4 ব্যবহার করে।

   </blockquote>
   </details>

31. **Local truncation error in Euler’s method is:** *[nipu bhai mcq 674]*  
   (a) O(h²)  
   (b) O(h)  
   (c) O(h³)  
   (d) O(h⁴)

   answer: a — O(h²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) O(h²)।** এক ধাপে Euler পদ্ধতি Taylor series-এর প্রথম অন্তরজের পরের সব পদ বাদ দেয়, আর বাদ পড়া প্রথম পদেই থাকে $h^2$।

   Euler পদ্ধতি সাধারণ অন্তরকলজ সমীকরণ (ODE) $y' = f(x, y)$-কে ধাপে ধাপে সমাধান করে। একটি জানা বিন্দু থেকে স্পর্শক রেখা ধরে ছোট্ট একটি দূরত্ব $h$ (*step size* বা ধাপের দৈর্ঘ্য) এগোনো হয়:

   $y_{n+1} = y_n + h\,f(x_n, y_n)$

   আসল সমাধানকে Taylor series-এ লিখলে $y(x+h) = y(x) + h\,y'(x) + \frac{h^2}{2}y''(x) + \dots$। Euler শুধু প্রথম দুটি পদ রাখে। *Local truncation error* হলো **এক** ধাপে হওয়া ত্রুটি, তাই এটি প্রথম বাদ পড়া পদ $\frac{h^2}{2}y''$-এর সমান, অর্থাৎ **O(h²)**।

   ![Euler's method: red polygon of tangent-line steps A0 to A4 drifting away from the blue exact solution curve](images/math-euler-method-tangent-steps.png)
   *চিত্র: Euler পদ্ধতি স্পর্শক রেখা (লাল) ধরে চলে, তাই আসল বক্ররেখা (নীল) থেকে ধীরে ধীরে সরে যায়। উৎস: Wikimedia Commons।*

   যাচাই: $y' = y$-এর জন্য $h$-কে 0.1 থেকে 0.05 করলে এক ধাপের ত্রুটি প্রায় 4 গুণ ($2^2$) কমে, কিন্তু $x = 1$-এ মোট ত্রুটি কমে মাত্র প্রায় 2 গুণ ($2^1$)।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) O(h) — এটি Euler-এর **global** (সামগ্রিক) ত্রুটি, local নয়। প্রায় $1/h$টি ধাপের প্রতিটি $h^2$ পরিমাণ ত্রুটি যোগ করে, ফলে মোট দাঁড়ায় $h$।
   - (c) O(h³) — এটি Heun (modified Euler)-এর মতো দ্বিতীয় ক্রমের পদ্ধতির local ত্রুটি।
   - (d) O(h⁴) — Euler-এর সঙ্গে এর কোনো সম্পর্কই নেই।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পদ্ধতি | Local ত্রুটি | Global ত্রুটি (ক্রম) |
   |---|---|---|
   | Euler | O(h²) | O(h) — প্রথম ক্রম |
   | Modified Euler / Heun / RK2 | O(h³) | O(h²) — দ্বিতীয় ক্রম |
   | Runge-Kutta 4th order (RK4) | O(h⁵) | O(h⁴) — চতুর্থ ক্রম |

   - নিয়ম: global ক্রম = local ক্রম − 1।
   - Euler সবচেয়ে সহজ one-step পদ্ধতি, কিন্তু সবচেয়ে কম নির্ভুল।

   </blockquote>
   </details>

32. **Runge-Kutta 4th order local error is:** *[nipu bhai mcq 674]*  
   (a) O(h²)  
   (b) O(h³)  
   (c) O(h⁴)  
   (d) O(h⁵)

   answer: d — O(h⁵)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) O(h⁵)।** RK4 আসল সমাধানের Taylor series-এর সঙ্গে $h^4$ পদ পর্যন্ত মিলে যায়, তাই এক ধাপের ত্রুটি শুরু হয় $h^5$ থেকে।

   *Runge-Kutta 4th order* পদ্ধতি (RK4) ODE $y' = f(x, y)$ সমাধানের একটি জনপ্রিয় উপায়। প্রতি ধাপে এটি চারটি ঢাল হিসাব করে, তারপর তাদের ভারযুক্ত গড় (weighted average) নেয়:

   - $k_1 = f(x_n, y_n)$
   - $k_2 = f(x_n + h/2,\; y_n + h k_1/2)$
   - $k_3 = f(x_n + h/2,\; y_n + h k_2/2)$
   - $k_4 = f(x_n + h,\; y_n + h k_3)$
   - $y_{n+1} = y_n + \frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)$

   এই গড় আসল Taylor series-এর সঙ্গে $h^4$ পদ পর্যন্ত হুবহু মেলে। প্রথম যে পদটি বাদ পড়ে তাতে $h^5$ আছে, তাই **local truncation error** (এক ধাপের ত্রুটি) **O(h⁵)**। পুরো ব্যবধানে প্রায় $1/h$টি ধাপ নিতে হয়, ফলে **global error** হয় O(h⁴)। এ কারণেই একে *চতুর্থ ক্রমের* (fourth-order) পদ্ধতি বলে।

   যাচাই: $y' = y$-এর জন্য $h$-কে 0.1 থেকে 0.05 করলে এক ধাপের ত্রুটি প্রায় 32 গুণ ($2^5$) কমে, আর $x = 1$-এ মোট ত্রুটি কমে প্রায় 16 গুণ ($2^4$)।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) O(h²) — এটি Euler পদ্ধতির local ত্রুটি।
   - (b) O(h³) — এটি দ্বিতীয় ক্রমের পদ্ধতির (Heun, RK2) local ত্রুটি।
   - (c) O(h⁴) — এটি RK4-এর **global** ত্রুটি, local নয়।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Local ত্রুটি O(h^(p+1)) হলে global ত্রুটি O(h^p); তখন পদ্ধতিটিকে *p* ক্রমের বলা হয়।
   - RK4-এ **প্রতি ধাপে 4টি ফাংশন-হিসাব** লাগে, f-এর কোনো অন্তরজ লাগে না।
   - Euler = RK1, Heun / modified Euler = RK2, classical RK = RK4।
   - RK পদ্ধতিগুলো *single-step* (self-starting); Adams ও Milne পদ্ধতি *multistep*।

   </blockquote>
   </details>

33. **Least square method is used to:** *[nipu bhai mcq 674]*  
   (a) Differentiate  
   (b) Integrate  
   (c) Curve fitting  
   (d) Solve ODE

   answer: c — Curve fitting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Curve fitting।** Least squares পদ্ধতি একগুচ্ছ উপাত্ত-বিন্দুকে (data points) সবচেয়ে ভালোভাবে অনুসরণ করে এমন বক্ররেখা খুঁজে বের করে।

   পরীক্ষা-নিরীক্ষা থেকে পাওয়া আসল উপাত্তে সবসময় কিছু এলোমেলো গোলমাল (noise) থাকে, তাই বিন্দুগুলো কখনো হুবহু একটি রেখা বা বক্ররেখার উপর পড়ে না। *Curve fitting* মানে এমন একটি সহজ সূত্র (সরলরেখা, পরাবৃত্ত বা exponential) বেছে নেওয়া, যা সব বিন্দুর যত কাছ দিয়ে সম্ভব যায়।

   Least squares পদ্ধতি এ কাজটি করে প্রতিটি বিন্দুর *residual* (অবশেষ) দেখে। Residual হলো উপাত্তের মান আর বক্ররেখার মানের মধ্যে খাড়া দূরত্ব: $e_i = y_i - f(x_i)$। পদ্ধতিটি বক্ররেখার ধ্রুবকগুলো এমনভাবে বেছে নেয়, যাতে **residual-গুলোর বর্গের যোগফল** $S = \sum e_i^2$ সবচেয়ে ছোট হয়। বর্গ করলে সব দূরত্ব ধনাত্মক হয়ে যায়, আর বড় দূরত্বগুলো বেশি শাস্তি পায়।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) উপাত্ত থেকে অন্তরীকরণ (differentiation) করতে finite difference (Newton-এর forward/backward সূত্র) ব্যবহার হয়, least squares নয়।
   - (b) উপাত্ত থেকে যোগজীকরণ (integration) করতে trapezoidal rule বা Simpson's rule ব্যবহার হয়।
   - (d) ODE সমাধান করা হয় Euler, Runge-Kutta, Milne ইত্যাদি পদ্ধতিতে।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Least squares = **Σ(residual)² সর্বনিম্ন করা**।
   - S-এর আংশিক অন্তরজগুলোকে (partial derivatives) শূন্য ধরলে পাওয়া যায় **normal equations**।
   - সরলরেখা $y = a + bx$-এর জন্য 2টি normal equation; পরাবৃত্ত $y = a + bx + cx^2$-এর জন্য 3টি।
   - Exponential ও power বক্ররেখাকে প্রথমে logarithm নিয়ে রৈখিক (linear) করা হয়।
   - *Interpolation*-এ বক্ররেখা প্রতিটি বিন্দু দিয়ে হুবহু যায়; *curve fitting*-এ শুধু কাছ দিয়ে যায়।
   - পদ্ধতিটি দিয়েছিলেন Gauss ও Legendre।

   </blockquote>
   </details>

34. **The normal equation in least square comes from:** *[nipu bhai mcq 674]*  
   (a) Minimizing sum of residuals  
   (b) Minimizing sum of squared residuals  
   (c) Maximizing residuals  
   (d) None

   answer: b — Minimizing sum of squared residuals  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Minimizing sum of squared residuals।** $S = \sum e_i^2$-এর অন্তরজগুলোকে শূন্যের সমান ধরলেই normal equations পাওয়া যায়।

   ধরুন $n$টি বিন্দুর মধ্য দিয়ে একটি সরলরেখা $y = a + bx$ বসাতে চাই। বিন্দু $i$-এর *residual* হলো $e_i = y_i - (a + bx_i)$। Least squares পদ্ধতি চায় নিচের রাশিটির মান যত সম্ভব ছোট হোক:

   $S = \sum (y_i - a - bx_i)^2$

   সর্বনিম্ন বিন্দুতে দুটি আংশিক অন্তরজই শূন্য হয়: $\partial S/\partial a = 0$ এবং $\partial S/\partial b = 0$। এগুলো কষে পাওয়া যায় দুটি **normal equation**:

   - $\sum y = na + b\sum x$
   - $\sum xy = a\sum x + b\sum x^2$

   **উদাহরণ** (চিত্রের চারটি বিন্দু): (1, 6), (2, 5), (3, 7), (4, 10)। এখানে $n = 4$, $\sum x = 10$, $\sum y = 28$, $\sum x^2 = 30$, $\sum xy = 77$।

   - $28 = 4a + 10b$
   - $77 = 10a + 30b$

   সমাধান করলে $b = 1.4$, $a = 3.5$; অর্থাৎ সবচেয়ে ভালো রেখা $y = 3.5 + 1.4x$। Residual-গুলোর বর্গের যোগফল 4.2, এবং অন্য কোনো রেখায় এর চেয়ে কম পাওয়া যায় না।

   ![Four red data points, a blue best-fit straight line, and green vertical segments showing the residuals](images/math-least-squares-residuals-best-fit-line.png)
   *চিত্র: সবুজ খাড়া দূরত্বগুলোই residual; least squares এদের বর্গের যোগফলকে সবচেয়ে ছোট করে। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) শুধু residual যোগ করলে ধনাত্মক আর ঋণাত্মক মানগুলো একে অপরকে কাটাকাটি করে; ফলে একটি খারাপ রেখারও যোগফল শূন্য হতে পারে।
   - (c) Residual সর্বোচ্চ করলে সবচেয়ে খারাপ রেখা পাওয়া যায়, সবচেয়ে ভালোটি নয়।
   - (d) None — ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Normal equation-এর সংখ্যা = অজানা ধ্রুবকের সংখ্যা।
   - Least squares রেখা সবসময় গড় বিন্দু $(\bar{x}, \bar{y})$ দিয়ে যায়।
   - Matrix আকারে normal equations হলো $A^T A\,x = A^T b$।

   </blockquote>
   </details>

35. **Least square fitting of straight line is:** *[nipu bhai mcq 674]*  
   (a) y = ax+b  
   (b) y = ax²+bx+c  
   (c) y = ae^x  
   (d) None

   answer: a — y = ax+b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) y = ax+b।** সরলরেখা হলো 1 ঘাতের বহুপদী (polynomial), আর $y = ax + b$ তার সাধারণ রূপ।

   *সরলরেখার least squares fitting*-এ (যার আরেক নাম *linear regression*) আমরা এমন ঢাল $a$ ও ছেদক (intercept) $b$ খুঁজি, যাতে বিন্দুগুলো থেকে রেখার খাড়া দূরত্বগুলোর বর্গের যোগফল সবচেয়ে ছোট হয়। রেখাটিতে অজানা ধ্রুবক মাত্র দুটি, তাই normal equation-ও দুটি:

   - $\sum y = a\sum x + nb$
   - $\sum xy = a\sum x^2 + b\sum x$

   এগুলো সমাধান করে পাওয়া যায় এই সূত্র:

   $a = \dfrac{n\sum xy - \sum x \sum y}{n\sum x^2 - (\sum x)^2}, \quad b = \bar{y} - a\bar{x}$

   উদাহরণ: (1, 6), (2, 5), (3, 7), (4, 10) বিন্দুগুলোর জন্য সূত্র দুটি দেয় $a = 28/20 = 1.4$ এবং $b = 7 - 1.4 \times 2.5 = 3.5$।

   ![Four red data points, a blue best-fit straight line, and green vertical segments showing the residuals](images/math-least-squares-residuals-best-fit-line.png)
   *চিত্র: এই চারটি বিন্দুর জন্য least squares রেখা $y = 1.4x + 3.5$; সবুজ খাড়া দাগগুলো residual। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) $y = ax^2 + bx + c$ হলো একটি **পরাবৃত্ত** (parabola, দ্বিঘাত বক্ররেখা), সরলরেখা নয়। এর জন্য 3টি normal equation লাগে।
   - (c) $y = ae^x$ একটি **exponential** বক্ররেখা।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | বক্ররেখা | রূপ | Normal equation |
   |---|---|---|
   | সরলরেখা | y = a + bx | 2টি |
   | পরাবৃত্ত (Parabola) | y = a + bx + cx² | 3টি |
   | Exponential | y = ae^(bx) | ln নিয়ে, তারপর 2টি |
   | Power | y = ax^b | log নিয়ে, তারপর 2টি |

   - বসানো রেখাটি সবসময় $(\bar{x}, \bar{y})$ বিন্দু দিয়ে যায়।
   - ঢাল $a$-কে বলে *x-এর উপর y-এর regression coefficient* (নির্ভরাঙ্ক)।

   </blockquote>
   </details>

36. **Least square fitting of exponential y=ae^bx is converted into:** *[nipu bhai mcq 674]*  
   (a) Linear form  
   (b) Quadratic form  
   (c) Cubic form  
   (d) None

   answer: a — Linear form  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Linear form।** দুই পাশের স্বাভাবিক লগারিদম (natural log) নিলে $y = ae^{bx}$ একটি সরলরেখার সমীকরণে পরিণত হয়।

   $y = ae^{bx}$ বক্ররেখাটি সরলরেখা নয়, তাই সরলরেখার normal equations সরাসরি এতে খাটানো যায় না। কৌশলটি হলো দুই পাশের $\ln$ (natural logarithm) নেওয়া:

   $\ln y = \ln a + bx$

   এখন নতুন নাম দিন: $Y = \ln y$, $A = \ln a$। সমীকরণটি দাঁড়ায়

   $Y = A + bx$

   এটি $x$ ও $Y$-এর মধ্যে একটি সরলরেখা। তাই ধাপগুলো হলো:

   - ধাপ ১: প্রতিটি উপাত্ত $y_i$-এর বদলে $Y_i = \ln y_i$ বসান।
   - ধাপ ২: সাধারণ দুটি normal equation দিয়ে সরলরেখা $Y = A + bx$ বসান।
   - ধাপ ৩: $a = e^A$ থেকে আসল $a$ ফিরিয়ে আনুন।

   যাচাই: $x = 1$ থেকে 5 পর্যন্ত $y = 3e^{0.5x}$ থেকে তৈরি উপাত্তে এভাবে fitting করলে ঠিক $a = 3.000$ এবং $b = 0.500$ ফেরত আসে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Quadratic form হতে হলে $x^2$ পদ লাগত; লগ নিলে এমন কোনো পদ তৈরি হয় না।
   - (c) Cubic form হতে হলে $x^3$ পদ লাগত, যা এখানে কখনো আসে না।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | বক্ররেখা | যা নিতে হবে | রৈখিক রূপ |
   |---|---|---|
   | y = ae^(bx) | ln | ln y = ln a + bx |
   | y = ab^x | log | log y = log a + x log b |
   | y = ax^b | log | log y = log a + b log x |

   - এই কৌশলে লগের মানগুলোর উপর fitting হয়, তাই ত্রুটি সর্বনিম্ন হয় $\ln y$-তে, সরাসরি $y$-তে নয়। তবু এটি একটি ভালো ও সহজ আনুমানিক পদ্ধতি।

   </blockquote>
   </details>

37. **Advantage of least squares is:** *[nipu bhai mcq 674]*  
   (a) Reduces random error effect  
   (b) Increases error  
   (c) Approximate only  
   (d) None

   answer: a — Reduces random error effect  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Reduces random error effect।** Least squares সব উপাত্ত-বিন্দু একসঙ্গে ব্যবহার করে, তাই আলাদা আলাদা পরিমাপের এলোমেলো ওঠানামা একে অপরকে অনেকটাই কাটাকাটি করে দেয়।

   প্রতিটি পরিমাপেই কিছু *random error* (দৈব ত্রুটি) থাকে: ছোট ছোট, অনুমান-অযোগ্য ভুল, যা মানকে একটু বেশি বা একটু কম করে দেয়। যদি মাত্র দুটি বেছে নেওয়া বিন্দু দিয়ে রেখা টানেন, তবে ওই দুটি বিন্দুর যেকোনো ভুল সরাসরি আপনার উত্তরে ঢুকে যাবে। Least squares পদ্ধতি বরং residual-এর বর্গের যোগফল সর্বনিম্ন করে **সব** বিন্দুর মধ্যে একসঙ্গে ভারসাম্য আনে। যে বিন্দুগুলো বেশি উঁচুতে আর যেগুলো বেশি নিচে, তারা রেখাকে উল্টো দিকে টানে; ফলে গোলমাল গড়ে মিলিয়ে যায় এবং সবচেয়ে ভালো সামগ্রিক প্রবণতাটি থেকে যায়।

   আরও কিছু সুবিধা:

   - এটি একটিই, নিরপেক্ষ উত্তর দেয়; একই উপাত্ত নিয়ে দুজন কাজ করলে দুজনেই একই রেখা পাবেন।
   - ধ্রুবকগুলো সহজ সূত্র (normal equations) থেকেই বের হয়।
   - সরলরেখা, পরাবৃত্ত, আর লগ নেওয়ার পর exponential ও power বক্ররেখা — সবকিছুতেই এটি কাজ করে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) এটি ত্রুটি বাড়ায় না; বরং সম্ভাব্য সবচেয়ে কম মোট বর্গ-ত্রুটি দেয়।
   - (c) "Approximate only" যেকোনো curve fitting-এরই বৈশিষ্ট্য, কোনো সুবিধা নয়।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - **সীমাবদ্ধতা:** বর্গ করার ফলে বড় ত্রুটিগুলো অনেক বেশি গুরুত্ব পায়, তাই পদ্ধতিটি **outlier-এর প্রতি সংবেদনশীল** (একটিমাত্র অস্বাভাবিক বিন্দুও রেখাকে টেনে সরিয়ে দিতে পারে)।
   - এটি *systematic error* (স্থির পক্ষপাত, যেমন ভুলভাবে calibrate করা মিটার) দূর করতে পারে না।
   - Least squares fitting ≠ interpolation: বসানো বক্ররেখাকে কোনো উপাত্ত-বিন্দু দিয়েই যেতে হবে, এমন নয়।

   </blockquote>
   </details>

38. **Which method always converges?** *[nipu bhai mcq 675]*  
   (a) Bisection  
   (b) Newton-Raphson  
   (c) Secant  
   (d) None

   answer: a — Bisection  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Bisection।** ফাংশনটি অবিচ্ছিন্ন হলে এবং শুরুর ব্যবধানে তার চিহ্ন বদলালে, bisection একটি মূলে converge করবেই — এর নিশ্চয়তা আছে।

   *Bisection* পদ্ধতি $f(x) = 0$-এর মূল খোঁজে। শুরু করতে হয় এমন একটি ব্যবধান $[a, b]$ দিয়ে, যেখানে $f(a)$ ও $f(b)$-এর চিহ্ন বিপরীত। *Intermediate Value Theorem* অনুযায়ী, অবিচ্ছিন্ন ফাংশন তাদের মাঝে কোথাও না কোথাও শূন্য অতিক্রম করবেই। তারপর:

   - ধাপ ১: মধ্যবিন্দু বের করুন, $m = (a + b)/2$।
   - ধাপ ২: যে অর্ধেকে চিহ্নের পরিবর্তন এখনও আছে, সেটি রাখুন।
   - ধাপ ৩: আবার একই কাজ করুন।

   মূলটি সবসময় ব্যবধানের ভেতরে আটকে থাকে, আর প্রতি ধাপে ব্যবধানের দৈর্ঘ্য অর্ধেক হয়। $n$ ধাপ পরে ত্রুটি সর্বোচ্চ $(b - a)/2^n$, তাই এটি কখনো ব্যর্থ হতে পারে না। উদাহরণ: [1, 2] ব্যবধানে $x^3 - x - 2$-এর জন্য 20 ধাপে ব্যবধান প্রায় $10^{-6}$-এ নেমে আসে এবং মূল পাওয়া যায় ≈ 1.52138।

   ![Bisection method: the interval around the red root is halved again and again, shown by shrinking braces](images/math-bisection-method-halving-interval.png)
   *চিত্র: Bisection-এর প্রতিটি ধাপ সেই অর্ধেকটিই রাখে, যেখানে এখনও চিহ্নের পরিবর্তন আছে। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Newton-Raphson দ্রুত, কিন্তু খারাপ শুরুর মান নিলে বা $f'(x) = 0$ হলে diverge করতে পারে বা একই মানগুলোর মধ্যে ঘুরপাক খেতে পারে।
   - (c) Secant পদ্ধতিও একটি *open* পদ্ধতি (কোনো bracket নেই), তাই এটিও diverge করতে পারে।
   - (d) None — ভুল, কারণ bisection সত্যিই সবসময় converge করে।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পদ্ধতি | অভিসরণের ক্রম | সবসময় converge করে? |
   |---|---|---|
   | Bisection | 1 (linear) | হ্যাঁ (bracketing) |
   | Regula Falsi | 1 (linear) | হ্যাঁ (bracketing) |
   | Secant | ≈ 1.618 | না |
   | Newton-Raphson | 2 (quadratic) | না |

   - Bisection সবচেয়ে **ধীর**, কিন্তু সবচেয়ে **নিরাপদ**।

   </blockquote>
   </details>

39. **Condition for stability in numerical ODE:** *[nipu bhai mcq 675]*  
   (a) Step size is very large  
   (b) Step size small  
   (c) Any step size  
   (d) None

   answer: b — Step size small  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Step size small।** Euler-এর মতো সাধারণ explicit পদ্ধতিতে ধাপের দৈর্ঘ্য $h$ যথেষ্ট ছোট হতে হবে, নইলে সংখ্যাগত উত্তর লাফিয়ে বিশাল হয়ে যায় (blow up করে)।

   *Stability* (স্থিতিশীলতা) মানে পদ্ধতি সামনে এগোনোর সময় ছোট ছোট ত্রুটি (rounding থেকে বা আগের ধাপ থেকে আসা) বাড়তে থাকে না। আদর্শ পরীক্ষাটি করা হয় $y' = \lambda y$ ($\lambda < 0$) সমীকরণ দিয়ে, যার আসল সমাধান ক্ষয় পেয়ে শূন্যের দিকে যায়। Euler পদ্ধতি দেয়

   $y_{n+1} = (1 + h\lambda)\,y_n$

   অর্থাৎ প্রতি ধাপে উত্তরটি $(1 + h\lambda)$ দিয়ে গুণ হয়। সংখ্যাগুলো নিয়ন্ত্রণে থাকে কেবল তখনই, যখন $|1 + h\lambda| \le 1$; এর মানে $h \le 2/|\lambda|$।

   $\lambda = -50$ নিয়ে যাচাই (সীমা $h < 0.04$):
   - $h = 0.05$: গুণক $= -1.5$; 20 ধাপ পরে $y \approx 3325$ — উত্তর বিস্ফোরিত হয়ে গেছে।
   - $h = 0.01$: গুণক $= 0.5$; $y$ ক্ষয় পেয়ে প্রায় 0 হয় — এটিই সঠিক আচরণ।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) খুব বড় $h$ নিলে $|1 + h\lambda| > 1$ হয়ে যায়, ফলে ত্রুটি বাড়তে থাকে এবং পদ্ধতি diverge করে।
   - (c) Explicit পদ্ধতিগুলো কেবল *শর্তসাপেক্ষে স্থিতিশীল* (conditionally stable), তাই যেকোনো ধাপের দৈর্ঘ্যে কাজ করে না।
   - (d) None — ভুল, কারণ (b)-ই প্রচলিত শর্ত।

   **পরীক্ষার জন্য মনে রাখুন:**
   - *Conditionally stable*: শুধু ছোট $h$-এ স্থিতিশীল (explicit Euler, explicit RK পদ্ধতি)।
   - *Unconditionally stable / A-stable*: যেকোনো $h$-এ স্থিতিশীল (implicit/backward Euler, trapezoidal পদ্ধতি)।
   - *Stiff* সমীকরণে একটি খুব দ্রুত ক্ষয়িষ্ণু অংশ থাকে, যা explicit পদ্ধতিকে খুব ছোট ধাপ নিতে বাধ্য করে; তাই stiff সমস্যায় implicit পদ্ধতি ব্যবহার করা হয়।
   - ছোট $h$ truncation error-ও কমায়, কিন্তু $h$ অতিরিক্ত ছোট হলে round-off error বেড়ে যায়।

   </blockquote>
   </details>

40. **Condition number of a matrix measures:** *[nipu bhai mcq 675]*  
   (a) Accuracy  
   (b) Stability  
   (c) Sensitivity of solution  
   (d) None

   answer: c — Sensitivity of solution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Sensitivity of solution।** উপাত্ত $A$ বা $b$ সামান্য বদলালে $Ax = b$-এর সমাধান $x$ কতটা বদলে যেতে পারে, condition number সেটিই জানায়।

   একটি বর্গাকার, বিপরীতযোগ্য (invertible) matrix $A$-এর *condition number* হলো

   $\kappa(A) = \|A\| \cdot \|A^{-1}\|$

   এখানে $\|\cdot\|$ হলো matrix-এর *norm* (matrix কতটা "বড়", তার একটি মাপ)। এটি একটি সীমা দেয়:

   $x$-এর আপেক্ষিক পরিবর্তন ≤ $\kappa(A)$ × $b$-এর আপেক্ষিক পরিবর্তন

   অর্থাৎ $\kappa(A)$ ইনপুটের ত্রুটিকে বড় করে দেখানো একটি *amplifier*-এর মতো কাজ করে। যদি $\kappa = 10^4$ হয়, তবে উপাত্তে মাত্র 0.01% ত্রুটি উত্তরে 100% পর্যন্ত ত্রুটি হয়ে দাঁড়াতে পারে।

   উদাহরণ: $A = \begin{pmatrix}1 & 1\\ 1 & 1.0001\end{pmatrix}$-এর $\kappa_\infty \approx 40{,}000$। $b = (2, 2.0001)$ হলে সমাধান $(1, 1)$। এখন $b$-কে সামান্য বদলে $(2, 2.0002)$ করুন — সমাধান লাফিয়ে হয়ে যায় $(0, 2)$।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Accuracy (নির্ভুলতা) সমস্যা ও পদ্ধতি দুটোর উপরই নির্ভর করে; condition number শুধু সমস্যাটির সংবেদনশীলতা বর্ণনা করে।
   - (b) Stability হলো একটি algorithm-এর বৈশিষ্ট্য (সে ত্রুটিকে বাড়তে দেয় কিনা), matrix-এর নয়।
   - (d) None — ভুল, কারণ (c) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - সবসময় $\kappa(A) \ge 1$; একক matrix-এর জন্য $\kappa(I) = 1$ (নিখুঁত)।
   - ছোট κ (1-এর কাছাকাছি) → **well-conditioned**; বড় κ → **ill-conditioned**।
   - Singular matrix → $\kappa = \infty$।
   - 2-norm-এ κ = বৃহত্তম singular value ÷ ক্ষুদ্রতম singular value।
   - মোটা দাগের নিয়ম: উত্তরে প্রায় $\log_{10}\kappa$টি সঠিক অঙ্ক হারিয়ে যেতে পারে।

   </blockquote>
   </details>

41. **Ill-conditioned system means:** *[nipu bhai mcq 675]*  
   (a) Large condition number  
   (b) Small condition number  
   (c) No solution  
   (d) None

   answer: a — Large condition number  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Large condition number।** কোনো সমীকরণজোটের matrix-এর condition number বড় হলে তাকে ill-conditioned বলে; তখন উপাত্তে খুব সামান্য পরিবর্তনেও সমাধানে বড় পরিবর্তন ঘটে।

   *Condition number* $\kappa(A) = \|A\|\,\|A^{-1}\|$ মাপে, $A$ বা $b$-তে ছোট পরিবর্তনের প্রতি $Ax = b$-এর সমাধান কতটা সংবেদনশীল।

   - κ 1-এর কাছাকাছি → **well-conditioned**: ইনপুটে ছোট ত্রুটি, আউটপুটেও ছোট ত্রুটি।
   - κ খুব বড় → **ill-conditioned**: matrix-টি "প্রায় singular", তাই ইনপুটের ছোট ত্রুটি বহুগুণ বড় হয়ে যায়।

   উদাহরণ: $x + y = 2$, $x + 1.0001y = 2.0001$ সমীকরণজোটের সমাধান $x = 1, y = 1$। এর matrix-এর $\kappa \approx 40{,}000$। ডান পাশের 2.0001-কে 2.0002 করলেই সমাধান হয়ে যায় $x = 0, y = 2$। জ্যামিতিকভাবে দেখলে, রেখা দুটি প্রায় সমান্তরাল; তাই সামান্য সরালেই তাদের ছেদবিন্দু অনেক দূরে চলে যায়।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Condition number ছোট হলে সমীকরণজোটটি **well**-conditioned।
   - (c) Ill-conditioned সমীকরণজোটেরও একটি অনন্য সমাধান থাকে; শুধু সেটি খুব সংবেদনশীল। "কোনো সমাধান নেই" হয় অসংগত (inconsistent) সমীকরণজোটে।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Ill-conditioning হলো **সমস্যার** বৈশিষ্ট্য, পদ্ধতির নয়। পদ্ধতি বদলে এটি সারানো যায় না; বেশি precision ব্যবহার বা rescaling কিছুটা সাহায্য করতে পারে।
   - চেনার লক্ষণ: উপাদানগুলোর তুলনায় determinant খুব ছোট, সারিগুলো প্রায় সমানুপাতিক, রেখাগুলো প্রায় সমান্তরাল।
   - *Hilbert matrix* হলো ill-conditioned matrix-এর বিখ্যাত উদাহরণ।
   - Singular matrix → κ = ∞।

   </blockquote>
   </details>

42. **Numerical method is said to be consistent if:** *[nipu bhai mcq 675]*  
   (a) Error → 0 when h → 0  
   (b) Error grows  
   (c) Stable always  
   (d) None

   answer: a — Error → 0 when h → 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Error → 0 when h → 0।** ধাপের দৈর্ঘ্য ক্রমশ ছোট করতে থাকলে যদি পদ্ধতির truncation error মিলিয়ে যায়, তবে পদ্ধতিটিকে *consistent* (সংগত) বলে।

   সংখ্যাগত পদ্ধতি একটি নির্ভুল সমীকরণকে (যেমন ODE বা PDE) ধাপের দৈর্ঘ্য $h$ ব্যবহার করে একটি বিচ্ছিন্ন (discrete) সূত্র দিয়ে প্রতিস্থাপন করে। আসল সমাধানটি ওই সূত্রে বসালে যা বাকি থাকে, সেটিই *local truncation error*। $h \to 0$ হলে এই ত্রুটি শূন্যের দিকে গেলে পদ্ধতিটি **consistent** (ODE পদ্ধতির ক্ষেত্রে: প্রতি ধাপের ত্রুটিকে $h$ দিয়ে ভাগ করলে তা শূন্যের দিকে যায়)। সহজ কথায়, গ্রিড যত সূক্ষ্ম হয়, সূত্রটি তত সত্যিকারের মূল সমীকরণে পরিণত হয়।

   উদাহরণ: Euler পদ্ধতির local error $\frac{h^2}{2}y''$। একে $h$ দিয়ে ভাগ করলে পাই $\frac{h}{2}y''$, যা $h \to 0$ হলে 0-এর দিকে যায়। তাই Euler পদ্ধতি consistent।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) ত্রুটি বাড়তে থাকলে পদ্ধতিটি অস্থিতিশীল বা অকেজো, consistent নয়।
   - (c) "Stable always" দিয়ে stability বোঝায়, যা সম্পূর্ণ আলাদা একটি বৈশিষ্ট্য।
   - (d) None — ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | বৈশিষ্ট্য | অর্থ |
   |---|---|
   | Consistency | h → 0 হলে truncation error → 0 (সূত্রটি মূল সমীকরণের সঙ্গে মিলে যায়) |
   | Stability | ধাপ এগোনোর সঙ্গে ত্রুটি সীমাহীনভাবে বাড়ে না |
   | Convergence | h → 0 হলে সংখ্যাগত সমাধান → আসল সমাধান |

   - **Lax equivalence theorem:** সুসংজ্ঞায়িত (well-posed) রৈখিক সমস্যার জন্য consistency + stability ⇔ convergence।
   - শুধু consistency যথেষ্ট নয়; consistent কিন্তু অস্থিতিশীল পদ্ধতিও শেষ পর্যন্ত ব্যর্থ হয়।

   </blockquote>
   </details>

43. **Numerical method is stable if:** *[nipu bhai mcq 675]*  
   (a) Error grows rapidly  
   (b) Error does not grow  
   (c) Error is ignored  
   (d) None

   answer: b — Error does not grow  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Error does not grow।** কোনো ধাপে হওয়া ছোট ত্রুটি যদি পরের ধাপগুলোতে বড় না হয়ে ছোটই (সীমাবদ্ধ) থাকে, তবে সংখ্যাগত পদ্ধতিটিকে *stable* (স্থিতিশীল) বলে।

   কম্পিউটারের প্রতিটি হিসাবেই খুব ছোট কিছু ত্রুটি ঢোকে: সীমিত অঙ্কের কারণে *round-off error*, আর পদ্ধতির নিজের কারণে *truncation error*। পদ্ধতিটি তার সূত্র বহুবার পুনরাবৃত্তি করে, তাই শুরুর দিকের একটি ত্রুটি পরের প্রতিটি ধাপে বয়ে যায়। যদি প্রতি ধাপে পুরোনো ত্রুটি এমন একটি সংখ্যা দিয়ে গুণ হয় যার মান (পরম মানে) 1-এর বেশি, তবে ত্রুটি বাড়ে এভাবে: $1.5, 2.25, 3.4, \dots$ — এবং খুব দ্রুত আসল উত্তরকে ছাপিয়ে যায়। এমন পদ্ধতি **unstable** (অস্থিতিশীল)। আর গুণকের পরম মান সর্বোচ্চ 1 থাকলে ত্রুটি সীমার মধ্যে থাকে, পদ্ধতিটি **stable**।

   উদাহরণ: $y' = -50y$-এ Euler পদ্ধতি প্রতি ধাপে $(1 - 50h)$ দিয়ে গুণ করে। $h = 0.01$ হলে গুণক 0.5 (stable, ত্রুটি কমে)। $h = 0.05$ হলে গুণক $-1.5$ (unstable, 20 ধাপেই উত্তর বেড়ে প্রায় 3325 হয়ে যায়)।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) দ্রুত বাড়তে থাকা ত্রুটিই তো **instability**-র (অস্থিতিশীলতা) সংজ্ঞা।
   - (c) ত্রুটি উপেক্ষা করা কোনো পদ্ধতির বৈশিষ্ট্য নয়।
   - (d) None — ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Consistent + stable ⇒ convergent (Lax equivalence theorem)।
   - *Conditionally stable*: শুধু ছোট ধাপের দৈর্ঘ্যে স্থিতিশীল (explicit Euler)।
   - *Unconditionally stable*: যেকোনো ধাপের দৈর্ঘ্যে স্থিতিশীল (implicit Euler, Crank–Nicolson)।
   - Stability হলো **পদ্ধতির** বিষয়; conditioning হলো **সমস্যার** বিষয়।

   </blockquote>
   </details>

44. **Order of accuracy of trapezoidal rule is:** *[nipu bhai mcq 675]*  
   (a) First order  
   (b) Second order  
   (c) Third order  
   (d) Fourth order

   answer: b — Second order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Second order।** Composite trapezoidal rule-এর ত্রুটি $h^2$-এর সমানুপাতিক, তাই এটি দ্বিতীয় ক্রমের নির্ভুলতা দেয়।

   *Trapezoidal rule* $\int_a^b f(x)\,dx$-এর মান আন্দাজ করে এভাবে: প্রতিটি ফালির (strip) দুই প্রান্তবিন্দু সরলরেখা দিয়ে জোড়া হয়, তারপর ট্রাপিজিয়ামগুলোর ক্ষেত্রফল যোগ করা হয়:

   $\int_a^b f(x)\,dx \approx \frac{h}{2}\left[y_0 + 2(y_1 + y_2 + \dots + y_{n-1}) + y_n\right]$

   ![Trapezoidal rule: the blue curve between a and b is replaced by a red straight line joining its end points](images/math-trapezoidal-rule-straight-line.png)
   *চিত্র: Trapezoidal rule-এ a ও b-এর মাঝের বক্ররেখাকে (নীল) প্রান্তবিন্দু জোড়া একটি সরলরেখা (লাল) দিয়ে বদলে দেওয়া হয়। উৎস: Wikimedia Commons।*

   সরলরেখা হলো 1 ঘাতের বহুপদী, তাই এই নিয়ম কেবল রৈখিক ফাংশনের জন্যই হুবহু সঠিক। একটি ফালির ত্রুটি $-\frac{h^3}{12}f''(\xi)$। $n = (b-a)/h$টি ফালির ত্রুটি যোগ করলে মোট ত্রুটি হয় $-\frac{(b-a)h^2}{12}f''(\xi)$, যা **O(h²)**। "Order of accuracy" বলতে $h$-এর এই ঘাতকেই বোঝায়, তাই নিয়মটি **দ্বিতীয় ক্রমের**।

   যাচাই: $\int_0^1 e^x dx$-এর জন্য 8টি ফালি থেকে 16টি ফালিতে গেলে ত্রুটি প্রায় 4 গুণ ($2^2$) কমে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) First order — এটি আয়তক্ষেত্র (বাম/ডান বিন্দু) নিয়মের ক্রম।
   - (c) Third order — এটি একটিমাত্র ফালির ত্রুটির ঘাত ($h^3$), পুরো নিয়মের ক্রম নয়।
   - (d) Fourth order — এটি Simpson's rule-গুলোর ক্রম।

   **পরীক্ষার জন্য মনে রাখুন:**

   | নিয়ম | যে বক্ররেখা বসায় | Composite ত্রুটি | হুবহু সঠিক যার জন্য |
   |---|---|---|---|
   | Trapezoidal | সরলরেখা | O(h²) | ঘাত ≤ 1 |
   | Simpson's 1/3 | পরাবৃত্ত (n জোড়) | O(h⁴) | ঘাত ≤ 3 |
   | Simpson's 3/8 | ত্রিঘাত বক্ররেখা (n, 3-এর গুণিতক) | O(h⁴) | ঘাত ≤ 3 |

   </blockquote>
   </details>

45. **Order of accuracy of Simpson’s 1/3 rule is:** *[nipu bhai mcq 675]*  
   (a) O(h²)  
   (b) O(h³)  
   (c) O(h⁴)  
   (d) O(h)

   answer: c — O(h⁴)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) O(h⁴)।** Composite Simpson's 1/3 rule-এর ভুল (error) $h^4$-এর সমানুপাতিক, তাই এটি চতুর্থ ক্রমের (fourth-order) নির্ভুলতা দেয়।

   **কেন এটিই সঠিক:**

   *Simpson's 1/3 rule* পাশাপাশি প্রতি তিনটি বিন্দুর মধ্য দিয়ে একটি **পরাবৃত্ত (parabola)** বসিয়ে integral-এর মান বের করে। তাই ফালির (strip) সংখ্যা $n$ অবশ্যই জোড় হতে হবে:

   $\int_a^b f(x)\,dx \approx \frac{h}{3}\left[y_0 + 4(y_1 + y_3 + \dots) + 2(y_2 + y_4 + \dots) + y_n\right]$

   এক জোড়া ফালির ভুল হলো $-\frac{h^5}{90}f^{(4)}(\xi)$। মোট $n/2$ টি জোড়া আছে, তাই মোট ভুল দাঁড়ায় $-\frac{(b-a)h^4}{180}f^{(4)}(\xi)$, অর্থাৎ **O(h⁴)**। ভুলটি চতুর্থ অন্তরজের (fourth derivative) ওপর নির্ভর করে বলে এই rule ঘাত 3 পর্যন্ত (cubic) সব বহুপদীর জন্য একদম নির্ভুল উত্তর দেয়, যদিও এটি শুধু parabola বসায়। প্রতিসাম্যের (symmetry) কারণে এটা একটা বাড়তি সুবিধা।

   যাচাই: $\int_0^1 e^x dx$-এর ক্ষেত্রে ফালি 8 থেকে 16 করলে ভুল প্রায় 16 গুণ ($2^4$) কমে যায়।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) O(h²) — এটি trapezoidal rule-এর ভুলের ক্রম।
   - (b) O(h³) — এটি trapezoidal rule-এর এক ফালির ভুল, Simpson-এর ক্রম নয়।
   - (d) O(h) — এটি সাধারণ আয়তক্ষেত্র পদ্ধতির (rectangle rule) ভুল।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Simpson's 1/3: $n$ অবশ্যই **জোড়**; ওজন (weights) 1, 4, 2, 4, …, 4, 1।
   - Simpson's 3/8: $n$ অবশ্যই **3-এর গুণিতক**; এটিও O(h⁴)।
   - Trapezoidal: যেকোনো $n$; O(h²)।
   - $h$ অর্ধেক করলে ভুল 4 গুণ কমে (trapezoidal), আর 16 গুণ কমে (Simpson)।

   </blockquote>
   </details>

46. **Advantage of bisection method:** *[nipu bhai mcq 675]*  
   (a) Very fast  
   (b) Guaranteed convergence  
   (c) Uses derivative  
   (d) None

   answer: b — Guaranteed convergence  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Guaranteed convergence।** $f$ অবিচ্ছিন্ন (continuous) হলে এবং $f(a)$ ও $f(b)$-এর চিহ্ন বিপরীত হলে bisection পদ্ধতি সবসময় একটি মূলে (root) পৌঁছায়।

   **কেন এটিই সঠিক:**

   *Bisection method* একটি ব্যবধি (bracket) $[a, b]$ ধরে রাখে, যার ভেতরে মূল আছে (কারণ এর দুই প্রান্তে $f$-এর চিহ্ন বদলায়)। প্রতি ধাপে মধ্যবিন্দুতে $f$-এর মান দেখা হয়, আর যে অর্ধেকে চিহ্ন বদল থাকে সেটুকু রাখা হয়। মূল কখনো এই ব্যবধির বাইরে যেতে পারে না, আর প্রতি ধাপে ব্যবধির দৈর্ঘ্য অর্ধেক হয়। তাই $n$ ধাপ পরে:

   ভুল ≤ $\dfrac{b - a}{2^n}$

   এর ফলে কত ধাপ লাগবে তা **আগে থেকেই** জানা যায়। যেমন, দৈর্ঘ্য 1-এর ব্যবধিতে ভুল 0.001-এর কম চাইলে $2^n > 1000$ হতে হবে, অর্থাৎ $n = 10$ ধাপ।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Bisection আসলে **ধীর**; প্রতি ধাপে মাত্র প্রায় এক binary digit নির্ভুলতা বাড়ে (রৈখিক বা linear convergence)।
   - (c) এটি শুধু ফাংশনের মানের চিহ্ন ব্যবহার করে, অন্তরজ (derivative) **নয়**। $f'(x)$ লাগে Newton-Raphson পদ্ধতিতে।
   - (d) None ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - একে *interval halving* বা *Bolzano* পদ্ধতিও বলে।
   - সুবিধা: সবসময় অভিসারী (converges), সহজ, ভুলের সীমা আগেই জানা যায়, derivative লাগে না।
   - অসুবিধা: ধীর; শুরুতে চিহ্ন বদলানো একটি ব্যবধি লাগে; $x^2 = 0$-এর মতো দ্বিমূল (double root) খুঁজে পায় না (কারণ চিহ্ন বদলায় না); ব্যবধিতে একাধিক মূল থাকলে শুধু একটি পায়।
   - Bisection ও Regula Falsi হলো *bracketing* পদ্ধতি; Newton-Raphson ও Secant হলো *open* পদ্ধতি।

   </blockquote>
   </details>

47. **Newton-Raphson may fail if:** *[nipu bhai mcq 675]*  
   (a) Initial guess is poor  
   (b) Derivative is zero  
   (c) Function not continuous  
   (d) All above

   answer: d — All above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All above।** শুরুর অনুমান (initial guess) খারাপ হলে, derivative শূন্য হলে, আর মূলের কাছে ফাংশন অবিচ্ছিন্ন (বা মসৃণ) না হলে — তিন ক্ষেত্রেই Newton-Raphson ব্যর্থ হতে পারে।

   **কেন এটিই সঠিক:**

   *Newton-Raphson method* বর্তমান অনুমানের বিন্দুতে একটি স্পর্শক (tangent) আঁকে। স্পর্শকটি x-অক্ষকে যেখানে ছেদ করে, সেটিই পরের অনুমান:

   $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$

   ![Newton-Raphson step: the red tangent at (x_n, f(x_n)) meets the x-axis at x_(n+1)](images/math-newton-raphson-tangent-step.png)
   *চিত্র: Newton-Raphson-এর একটি ধাপে স্পর্শক ধরে নেমে x-অক্ষে পৌঁছানো হয়, সেই বিন্দুই পরের অনুমান $x_{n+1}$। উৎস: Wikimedia Commons।*

   পদ্ধতিটি কাজ করে কারণ মূলের **কাছে** স্পর্শকটি বক্ররেখার প্রায় হুবহু নকল। প্রতিটি ব্যর্থতার ক্ষেত্রে এই ধারণাটিই ভেঙে যায়:

   - **(a) খারাপ শুরুর অনুমান:** মূল থেকে দূরে স্পর্শক ভুল দিকে নিয়ে যেতে পারে। উদাহরণ: $f(x) = x^3 - 2x + 2$-এ $x_0 = 0$ থেকে শুরু করলে অনুমানগুলো হয় 1, 0, 1, 0, … — চিরকাল ঘুরতেই থাকে (চক্র বা cycle)।
   - **(b) Derivative শূন্য:** $f'(x_n) = 0$ মানে স্পর্শকটি অনুভূমিক, এটি কখনো x-অক্ষকে ছেদ করে না, ফলে শূন্য দিয়ে ভাগ করতে হয়। $f'$ খুব ছোট হলেও পরের অনুমান অনেক দূরে ছিটকে যায়।
   - **(c) ফাংশন অবিচ্ছিন্ন নয়:** এই পদ্ধতিতে মূলের কাছে $f$ ও $f'$ থাকতে হবে এবং মসৃণ হতে হবে; লাফ (jump) বা তীক্ষ্ণ কোণ থাকলে স্পর্শকের কোনো অর্থ থাকে না।

   তিনটিই ব্যর্থতার কারণ, তাই (d) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - সরল মূলের (simple root) কাছে অভিসরণ **দ্বিঘাত (quadratic)**, অর্থাৎ ক্রম 2: প্রতি ধাপে সঠিক অঙ্কের সংখ্যা মোটামুটি দ্বিগুণ হয়।
   - **বহুমূলে (multiple root)** অভিসরণ নেমে রৈখিক (linear) হয়ে যায়।
   - প্রতি ধাপে $f'(x)$ লাগে; Secant পদ্ধতিতে এটি লাগে না (ক্রম ≈ 1.618)।
   - বর্গমূল বের করার Newton সূত্র: $x_{n+1} = \frac{1}{2}\left(x_n + \frac{N}{x_n}\right)$।

   </blockquote>
   </details>

48. **Iterative methods are preferred for:** *[nipu bhai mcq 676]*  
   (a) Small systems  
   (b) Large systems  
   (c) Both  
   (d) None

   answer: b — Large systems  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Large systems।** Jacobi ও Gauss-Seidel-এর মতো iterative পদ্ধতি বড় সমীকরণ-ব্যবস্থার জন্য বেশি উপযোগী, বিশেষ করে বড় *sparse* ব্যবস্থায় (যেখানে matrix-এর বেশিরভাগ ঘর শূন্য)।

   **কেন এটিই সঠিক:**

   $Ax = b$ সমাধানের দুই ধরনের পদ্ধতি আছে:

   - *প্রত্যক্ষ পদ্ধতি (direct methods)* — Gaussian elimination, LU decomposition। এগুলো নির্দিষ্ট সংখ্যক ধাপে উত্তর দেয়; $n$ টি সমীকরণের জন্য প্রায় $n^3/3$ টি গণনা লাগে। Elimination-এর সময় অনেক শূন্য ঘর অশূন্য হয়ে যায় (একে *fill-in* বলে), ফলে বড় sparse matrix-এ memory-র চাহিদা হু হু করে বাড়ে।
   - *পুনরাবৃত্তিমূলক পদ্ধতি (iterative methods)* — একটি অনুমান দিয়ে শুরু করে বারবার উন্নত করা হয়। প্রতি ধাপে শুধু matrix দিয়ে গুণ করতে হয়, তাই কেবল অশূন্য ঘরগুলো নিয়ে কাজ হয় এবং মূল sparse সংরক্ষণ অক্ষত থাকে। উত্তর যথেষ্ট নির্ভুল হলেই থামা যায়।

   দশ লক্ষ অজানা রাশির একটি ব্যবস্থায় (engineering simulation-এ যা খুব সাধারণ) direct পদ্ধতি অত্যন্ত ব্যয়বহুল, কিন্তু iterative পদ্ধতি ভালোভাবে কাজ করে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) ছোট ব্যবস্থায় direct পদ্ধতি দ্রুত, নির্ভুল (শুধু round-off error ছাড়া) এবং অভিসরণ যাচাই করতে হয় না, তাই সেখানে সেটিই পছন্দ।
   - (c) "Both" ভুল, কারণ ছোট ব্যবস্থায় সাধারণত direct পদ্ধতিই ভালো।
   - (d) None ভুল, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**
   - **Jacobi:** প্রতি ধাপে শুধু আগের ধাপের পুরোনো মান ব্যবহার করে; সমান্তরালভাবে (parallel) চালানো সহজ।
   - **Gauss-Seidel:** নতুন মান পাওয়ামাত্রই ব্যবহার করে; সাধারণত Jacobi-র চেয়ে প্রায় দ্বিগুণ দ্রুত অভিসারী হয়।
   - দুটোরই অভিসরণের যথেষ্ট শর্ত (sufficient condition): matrix-টি **strictly diagonally dominant** হওয়া।
   - Symmetric positive definite matrix-এর ক্ষেত্রেও Gauss-Seidel অভিসারী হয়।
   - SOR (successive over-relaxation) Gauss-Seidel-কে আরও দ্রুত করে।

   </blockquote>
   </details>

49. **Least square method minimizes:** *[nipu bhai mcq 676]*  
   (a) Absolute error  
   (b) Maximum error  
   (c) Sum of squared error  
   (d) None

   answer: c — Sum of squared error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Sum of squared error।** Least squares পদ্ধতি এমন বক্ররেখা বেছে নেয় যাতে $\sum e_i^2$, অর্থাৎ residual-গুলোর বর্গের যোগফল, যত কম সম্ভব হয়।

   **কেন এটিই সঠিক:**

   প্রতিটি data বিন্দুর *residual* (ভুল) হলো $e_i = y_i - f(x_i)$, অর্থাৎ পর্যবেক্ষিত মান আর বসানো বক্ররেখার মধ্যে উল্লম্ব দূরত্ব। Least squares পদ্ধতি $f$-এর ধ্রুবকগুলো এমনভাবে বাছে যাতে নিচের রাশিটি ন্যূনতম হয়:

   $S = \sum_{i=1}^{n} e_i^2$

   বর্গ কেন নেওয়া হয়?

   - বর্গ সবসময় ধনাত্মক, তাই বক্ররেখার ওপরের আর নিচের ভুল পরস্পরকে কাটাকাটি করতে পারে না।
   - বড় ভুলকে ছোট ভুলের চেয়ে বেশি শাস্তি দেওয়া হয়।
   - $S$ একটি মসৃণ ফাংশন, তাই এর অন্তরজ শূন্য ধরলে সহজ রৈখিক **normal equations** পাওয়া যায়।

   উদাহরণ: (1, 6), (2, 5), (3, 7), (4, 10) বিন্দুগুলোর জন্য সবচেয়ে ভালো সরলরেখা $y = 3.5 + 1.4x$, এতে $S = 1.1^2 + 1.3^2 + 0.7^2 + 0.9^2 = 4.2$, যা সম্ভাব্য সবচেয়ে কম মান।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) পরম ভুলের (absolute error) যোগফল ন্যূনতম করা আলাদা একটি পদ্ধতি, একে *least absolute deviations* (L1 fitting) বলে; এর কোনো সহজ সূত্র নেই।
   - (b) সর্বোচ্চ ভুল ন্যূনতম করাকে *minimax* বা *Chebyshev* নীতি বলে।
   - (d) None ভুল, কারণ (c) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | নীতি | যা ন্যূনতম করে | নাম |
   |---|---|---|
   | L2 | Σ e² | Least squares |
   | L1 | Σ \|e\| | Least absolute deviation |
   | L∞ | max \|e\| | Minimax / Chebyshev |

   - বর্গ করলে বড় ভুল আরও বড় হয়, তাই least squares পদ্ধতি বিচ্ছিন্ন মানের (outlier) প্রতি খুব সংবেদনশীল।

   </blockquote>
   </details>

50. **Truncation error arises due to:** *[nipu bhai mcq 675]*  
   (a) Approximating infinite series  
   (b) Limited storage  
   (c) Data loss  
   (d) None

   answer: a — Approximating infinite series  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Approximating infinite series।** কোনো অসীম (বা অনেক লম্বা) গাণিতিক প্রক্রিয়াকে সসীম কয়েকটি ধাপের পর থামিয়ে দিলে যে ভুল হয়, তাকেই truncation error বলে।

   **কেন এটিই সঠিক:**

   গণিতের অনেক সূত্র কেবল অসীম পর্যন্ত চালালে তবেই একদম সঠিক হয়। যেমন,

   $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$

   Computer অসীম সংখ্যক পদ যোগ করতে পারে না, তাই কয়েকটি পদের পর থামতে হয়। যে অংশটুকু বাদ পড়ে, সেটিই **truncation error**। $e^1$-এর জন্য 4 টি পদ নিলে পাই $1 + 1 + 0.5 + 0.1667 = 2.6667$, অথচ প্রকৃত মান 2.71828…; তাই truncation error প্রায় 0.0516।

   সাংখ্যিক পদ্ধতিগুলোর ভুলও একই কারণে হয়: Euler পদ্ধতি Taylor series-এর মাত্র দুটি পদ রাখে, trapezoidal rule বক্ররেখার জায়গায় সরলরেখা বসায়, ইত্যাদি। Computer-এর হিসাব একদম নিখুঁত হলেও truncation error থেকে যায়, কারণ এটি আসে **পদ্ধতি** থেকে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) সীমিত সংরক্ষণক্ষমতা (নির্দিষ্ট সংখ্যক অঙ্ক) থেকে হয় **round-off error**, truncation error নয়।
   - (c) Data loss সাংখ্যিক ভুলের কোনো প্রচলিত শ্রেণি নয়।
   - (d) None ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   | ভুলের ধরন | কারণ | উদাহরণ |
   |---|---|---|
   | Truncation | অসীম প্রক্রিয়া মাঝপথে থামানো | Taylor series কয়েক পদ পরে থামানো |
   | Round-off | যন্ত্রে সীমিত সংখ্যক অঙ্ক | 1/3 কে 0.3333 হিসেবে রাখা |
   | Inherent / data | ইনপুটেই আগে থেকে থাকা ভুল | মেপে পাওয়া মান |
   | Blunder | মানুষের ভুল | ভুল সূত্র ব্যবহার |

   - ধাপের দৈর্ঘ্য $h$ ছোট করলে truncation error কমে, কিন্তু ধাপ বাড়ে বলে round-off error বাড়ে। তাই মোট ভুল সবচেয়ে কম হয় মাঝারি $h$-এ।
   - পরম ভুল (absolute error) = |প্রকৃত মান − আসন্ন মান|; আপেক্ষিক ভুল (relative error) = পরম ভুল ÷ |প্রকৃত মান|।

   </blockquote>
   </details>

## Mathematical Logic (26)

1. **Which of the following is/are tautology:** *[nipu bhai mcq 650]*  
   (a) (a ∨ b) → (b ∧ c)  
   (b) (a ∧ b) → (b ∨ c)  
   (c) (a ∨ b) → (b → c)  
   (d) (a → b) → (b → c)

   answer: b — (a ∧ b) → (b ∨ c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) (a ∧ b) → (b ∨ c)।** বাম দিকের "a এবং b" যখনই সত্য, তখন b-ও সত্য; ফলে ডান দিকের "b অথবা c"-ও সত্য। তাই এই implication কখনোই মিথ্যা হতে পারে না।

   **কেন এটিই সঠিক:**

   *Tautology* হলো এমন একটি সূত্র (formula), যা truth value-এর **প্রতিটি** বিন্যাসে সত্য। একটি implication $P \to Q$ মাত্র একটি ক্ষেত্রে মিথ্যা: $P$ সত্য আর $Q$ মিথ্যা। তাই implication যাচাই করতে নিজেকে প্রশ্ন করুন: "বাম দিক সত্য অথচ ডান দিক মিথ্যা — এমন কি হতে পারে?" না হলে সেটি tautology।

   OR-এর জন্য $+$, AND-এর জন্য পাশাপাশি লেখা, আর NOT-এর জন্য $'$ ব্যবহার করি, সঙ্গে $P \to Q \equiv P' + Q$:

   - (a) $(a+b) \to bc = a'b' + bc$। $a = 1, b = 0$ হলে মিথ্যা। তাই এটি **Contingency** (কখনো সত্য, কখনো মিথ্যা)।
   - (b) $ab \to (b+c) = a' + b' + b + c = a' + 1 + c = 1$। **Tautology।**
   - (c) $(a+b) \to (b' + c) = a'b' + b' + c = b' + c$। $b = 1, c = 0$ হলে মিথ্যা। **Contingency।**
   - (d) $(a' + b) \to (b' + c) = ab' + b' + c = b' + c$। $b = 1, c = 0$ হলে মিথ্যা। **Contingency।**

   পূর্ণ 8-সারির truth table-ও দেখায়: শুধু (b)-ই সব সারিতে সত্য।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পরিভাষা | অর্থ |
   |---|---|
   | Tautology (valid) | প্রতিটি সারিতে সত্য |
   | Contradiction (unsatisfiable) | প্রতিটি সারিতে মিথ্যা |
   | Contingency | কিছু সারিতে সত্য, কিছু সারিতে মিথ্যা |
   | Satisfiable | অন্তত একটি সারিতে সত্য |

   - $P \to Q \equiv \lnot P \lor Q$; এটি কেবল T → F হলে মিথ্যা।
   - চেনা tautology-র ধরন: $(P \land Q) \to P$ এবং $P \to (P \lor Q)$ সবসময় সত্য।

   </blockquote>
   </details>

2. **Let a. b. c. d be propositions. Assume that the equivalence a ↔ (b∨ ¬ b) and b ↔ c hold. Then the truth-value of the formula (a ∧ b) → (a ∧ c) ∨ d is always** *[nipu bhai mcq 651]*  
   (a) True  
   (b) Faise  
   (c) Same as the truth-value of b  
   (d) Same as the truth-value of d

   answer: a — True  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) True।** প্রথম শর্ত থেকে $a$ অবশ্যই সত্য, দ্বিতীয় শর্ত থেকে $b$ আর $c$ সমান; এরপর সূত্রটি ছোট হয়ে $\lnot b \lor b \lor d$ হয়, যা সবসময় সত্য।

   **কেন এটিই সঠিক:**

   এটি GATE CS 2000-এর প্রশ্ন। মূল কৌশল: $P \to Q \equiv \lnot P \lor Q$।

   - ধাপ ১: $b \lor \lnot b$ সবসময় সত্য (law of excluded middle)। যেহেতু $a \leftrightarrow (b \lor \lnot b)$ সত্য, তাই $a$ = True।
   - ধাপ ২: $b \leftrightarrow c$ সত্য, তাই $b$ আর $c$-এর মান সবসময় একই।
   - ধাপ ৩: $(a \land b) \to ((a \land c) \lor d)$-এ $a$ = True বসালে পাই $b \to (c \lor d)$।
   - ধাপ ৪: নতুন করে লিখলে: $\lnot b \lor c \lor d$।
   - ধাপ ৫: $c$-এর জায়গায় $b$ বসাই: $\lnot b \lor b \lor d$ = True $\lor\, d$ = **True**।

   সূত্রটিকে $((a \land b) \to (a \land c)) \lor d$ হিসেবে পড়লেও একই উত্তর আসে: তখন প্রথম অংশটি $b \to c$, যা সত্য কারণ $b = c$। 16 টি সারির truth table-এ (শুধু যেসব সারিতে দুটি শর্তই খাটে সেগুলো রেখে) প্রতিবারই True আসে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) "False" (ছাপা হয়েছে "Faise") — দেওয়া শর্তে সূত্রটি কখনোই মিথ্যা হয় না।
   - (c) ও (d) — মানটি $b$ বা $d$-এর ওপর নির্ভর করে না; এটি সবসময় সত্য।

   **পরীক্ষার জন্য মনে রাখুন:**
   - $P \lor \lnot P$ = True (excluded middle); $P \land \lnot P$ = False (contradiction)।
   - $P \leftrightarrow$ True মানে $P$ সত্য; $P \leftrightarrow$ False মানে $P$ মিথ্যা।
   - $P \to Q$ কেবল তখনই মিথ্যা, যখন $P$ = T এবং $Q$ = F।
   - অগ্রাধিকার (precedence): প্রথমে $\lnot$, তারপর $\land$, তারপর $\lor$, তারপর $\to$, শেষে $\leftrightarrow$।

   </blockquote>
   </details>

3. **The following propositional statement is (P → (Q ∨ R)) ((P ∧ Q) → R)** *[nipu bhai mcq 651]*  
   (a) Satisfiable but not valid  
   (b) Valid  
   (c) A contradiction  
   (d) None of the above

   answer: a — Satisfiable but not valid  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Satisfiable but not valid।** $(P \to (Q \lor R)) \to ((P \land Q) \to R)$ বিবৃতিটি বেশিরভাগ বিন্যাসে সত্য, কিন্তু $P$ = T, $Q$ = T, $R$ = F হলে মিথ্যা।

   **কেন এটিই সঠিক:**

   এটি GATE CS 2004-এর প্রশ্ন। ছাপা প্রশ্নে দুই বন্ধনীর মাঝের প্রধান "→" চিহ্নটি বাদ পড়েছে; আসল বিবৃতি হলো $(P \to (Q \lor R)) \to ((P \land Q) \to R)$।

   আগে কয়েকটি পরিভাষা:
   - *Valid* (tautology): প্রতিটি বিন্যাসে সত্য।
   - *Satisfiable*: অন্তত একটি বিন্যাসে সত্য।
   - *Contradiction*: কোনো বিন্যাসেই সত্য নয়।

   **একটি মিথ্যা সারি খুঁজি।** Implication কেবল তখনই মিথ্যা, যখন বাম দিক সত্য আর ডান দিক মিথ্যা।
   - ডান দিক $(P \land Q) \to R$ মিথ্যা হয় শুধু $P$ = T, $Q$ = T, $R$ = F হলে।
   - এই মানে বাম দিক: $P \to (Q \lor R)$ = T → (T ∨ F) = T → T = **T**।
   - তাহলে পুরো বিবৃতি = T → F = **False**। অতএব এটি **valid নয়**।

   **একটি সত্য সারি খুঁজি।** $P$ = F নিই: তখন ডান দিক $(F \land Q) \to R$ সত্য, তাই পুরো বিবৃতিও সত্য। অতএব এটি **satisfiable**।

   বীজগণিত দিয়েও একই ফল: বিবৃতিটি সরল হয়ে $\lnot P \lor \lnot Q \lor R$ হয়, যা কেবল ওই একটি সারিতে মিথ্যা। 8-সারির truth table-এ 7 টি সারি সত্য আর 1 টি মিথ্যা।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) Valid নয়, কারণ একটি সারি মিথ্যা।
   - (c) Contradiction নয়, কারণ 7 টি সারি সত্য।
   - (d) None ভুল, কারণ (a) মিলে যায়।

   **পরীক্ষার জন্য মনে রাখুন:**
   - Valid ⇒ satisfiable, কিন্তু satisfiable ⇏ valid।
   - $F$ valid ⇔ $\lnot F$ unsatisfiable।
   - "Valid নয়" প্রমাণ করতে একটি মিথ্যা সারিই যথেষ্ট।

   </blockquote>
   </details>

4. **Consider the following well-formed formulae:** *[nipu bhai mcq 653]*  
   I. ∀x (P(x))
   II. ¬∃x (P(x))
   III. ¬∃x(¬P(x))
   IV. ∃x(¬P(x))
   Which of the above are equivalent?

   (a) I and III  
   (b) I and IV  
   (c) II and III  
   (d) II and IV

   answer: a — I and III  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) I and III।** ছাপা প্রশ্ন অনুযায়ী সূত্র I হলো $\forall x\,P(x)$, আর সূত্র III $\lnot\exists x\,\lnot P(x)$-এর অর্থও হুবহু এক: "এমন কোনো x নেই যার জন্য P মিথ্যা" = "সব x-এর জন্য P সত্য"।

   **কেন এটিই সঠিক:**

   মূল হাতিয়ার হলো *quantifier-এর De Morgan সূত্র*। একটি NOT ($\lnot$)-কে quantifier-এর ভেতরে ঢোকালে quantifier উল্টে যায়:

   - $\lnot \forall x\,P(x) \equiv \exists x\,\lnot P(x)$
   - $\lnot \exists x\,P(x) \equiv \forall x\,\lnot P(x)$

   ছাপা প্রতিটি সূত্রে এগুলো প্রয়োগ করি:

   | সূত্র | সরল রূপ | অর্থ |
   |---|---|---|
   | I. $\forall x\,P(x)$ | $\forall x\,P(x)$ | সব x-এর জন্য P সত্য |
   | II. $\lnot\exists x\,P(x)$ | $\forall x\,\lnot P(x)$ | সব x-এর জন্য P মিথ্যা |
   | III. $\lnot\exists x\,\lnot P(x)$ | $\forall x\,P(x)$ | সব x-এর জন্য P সত্য |
   | IV. $\exists x\,\lnot P(x)$ | $\exists x\,\lnot P(x)$ | কোনো কোনো x-এর জন্য P মিথ্যা |

   তাই I ও III সমতুল্য। 1 থেকে 3 আকারের domain-এ প্রতিটি predicate পরীক্ষা করলেও দেখা যায়, শুধু (I, III) জোড়াটিই সবসময় মেলে।

   লক্ষ করুন: মূল GATE CS 2009 প্রশ্নে সূত্র I ছিল $\lnot\forall x\,P(x)$। সেটি IV-এর সমান, তাই সেখানে অফিসিয়াল উত্তর (b) I and IV। ছাপা প্রশ্নে I থেকে $\lnot$ চিহ্নটি হারিয়ে গেছে, আর তাতে উত্তর বদলে (a) হয়েছে।

   **বাকি অপশনগুলো কেন ভুল (ছাপা প্রশ্ন অনুযায়ী):**
   - (b) I বলে "সব x-ই P মানে", IV বলে "কোনো একটি x P মানে না" — এরা পুরোপুরি বিপরীত।
   - (c) II হলো "সব x-এর জন্য P মিথ্যা", III হলো "সব x-এর জন্য P সত্য" — আলাদা।
   - (d) II হলো "সবার জন্য মিথ্যা", IV হলো "কারও কারও জন্য মিথ্যা" — II থেকে IV আসে, কিন্তু উল্টোটা আসে না।

   **পরীক্ষার জন্য মনে রাখুন:**
   - $\forall x\,P(x) \equiv \lnot\exists x\,\lnot P(x)$ এবং $\exists x\,P(x) \equiv \lnot\forall x\,\lnot P(x)$।
   - "সবাই P নয়" = "কেউ কেউ P নয়"।

   </blockquote>
   </details>

5. **Which one of the following is NOT logically equivalent to ¬∃x(∀y(α) ∀z(β))** *[nipu bhai mcq 654]*  
   (a) ∀x(∃z(¬β) → ∀y(α))  
   (b) ∀x(∃z(β) → ∃y(¬α))  
   (c) ∀x(∀y(α) → ∀z(¬β))  
   (d) ∀x(∃y(¬α) → ∃z(¬β))

   answer: a — ∀x(∃z(¬β) → ∀y(α))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) ∀x(∃z(¬β) → ∀y(α))।** GATE CS 2013-এর প্রচলিত উত্তরমালায় এটিই উত্তর। অপশন (a) সরল করলে হয় "P অথবা Q", অথচ দেওয়া সূত্রের অর্থ "P ও Q দুটোই একসাথে নয়"।

   **কেন এটিই সঠিক:**

   দেওয়া সূত্রটি হলো $\lnot\exists x\,(\forall y(\alpha) \land \forall z(\beta))$ (ছাপা প্রশ্নে ∧ চিহ্নটি বাদ পড়েছে)। ধরি $P = \forall y(\alpha)$ এবং $Q = \forall z(\beta)$। তাহলে $\lnot P = \exists y(\lnot\alpha)$ এবং $\lnot Q = \exists z(\lnot\beta)$।

   - দেওয়া সূত্র: $\lnot\exists x(P \land Q) \equiv \forall x\,\lnot(P \land Q) \equiv \forall x(\lnot P \lor \lnot Q) \equiv \forall x(P \to \lnot Q)$।
   - (a) $\forall x(\lnot Q \to P) \equiv \forall x(Q \lor P)$। $P$ ও $Q$ দুটোই সত্য হলে এটি সত্য, কিন্তু দেওয়া সূত্রটি মিথ্যা। তাই **সমতুল্য নয়**।

   বাকিগুলোর জন্য $X \to Y \equiv \lnot X \lor Y$ ব্যবহার করি। মূল GATE অপশনগুলোতে:
   - (b) $\forall x(\forall z(\beta) \to \exists y(\lnot\alpha)) = \forall x(Q \to \lnot P)$ — সমতুল্য।
   - (c) $\forall x(\forall y(\alpha) \to \exists z(\lnot\beta)) = \forall x(P \to \lnot Q)$ — সমতুল্য।
   - (d) $\forall x(\lnot P \to \lnot Q) = \forall x(P \lor \lnot Q)$ — এটিও **সমতুল্য নয়**।

   **অস্পষ্টতা:** (d)-ও সমতুল্য নয় বলে GATE 2013-এ এই প্রশ্নে সবাইকে নম্বর দেওয়া হয়েছিল (marks to all)। এই ছাপা কপিতে (b)-তে মূল $\forall z(\beta)$-এর বদলে $\exists z(\beta)$, আর (c)-তে মূল $\exists z(\lnot\beta)$-এর বদলে $\forall z(\lnot\beta)$ লেখা আছে। এতে এগুলোও অসমতুল্য হয়ে যায় (2-উপাদানের domain-এ পরীক্ষা করে এটি নিশ্চিত হওয়া যায়)। তাই উদ্দিষ্ট উত্তর (a), তবে প্রশ্নটি ত্রুটিপূর্ণ।

   **পরীক্ষার জন্য মনে রাখুন:**
   - $\lnot\exists x\,F \equiv \forall x\,\lnot F$; $\lnot\forall x\,F \equiv \exists x\,\lnot F$।
   - $\lnot(P \land Q) \equiv \lnot P \lor \lnot Q \equiv P \to \lnot Q \equiv Q \to \lnot P$।
   - $\lnot P \to Q \equiv P \lor Q$ ($\lnot P \lor \lnot Q$-এর সমান নয়)।

   </blockquote>
   </details>

6. **The CORRECT formula for the sentence, "not all rainy days are cold" is** *[nipu bhai mcq 654]*  
   (a) ∃d(Rainy (d)∧~Cold (d))  
   (b) ∀d(~Rainy (d)→Cold (d))  
   (c) ∃d(~Rainy (d)→ Cold (d))  
   (d) ∃d(Rainy (d)∧ Cold (d))

   answer: a — ∃d(Rainy (d)∧~Cold (d))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) ∃d(Rainy (d)∧~Cold (d))।** "সব বৃষ্টির দিন ঠান্ডা নয়" মানে "অন্তত একটি বৃষ্টির দিন আছে যেটি ঠান্ডা নয়"।

   **কেন এটিই সঠিক:**

   এটি GATE CS 2014 (Set 3)-এর প্রশ্ন। ধাপে ধাপে logic-এ রূপান্তর করি:

   - ধাপ ১: "সব বৃষ্টির দিন ঠান্ডা" = $\forall d\,(\text{Rainy}(d) \to \text{Cold}(d))$। "সব … হয় …" ধরনের বাক্যে $\forall$-এর সাথে $\to$ বসে।
   - ধাপ ২: সামনে "নয়" বসাই: $\lnot\forall d\,(\text{Rainy}(d) \to \text{Cold}(d))$।
   - ধাপ ৩: NOT-কে ভেতরে নিই; $\lnot\forall$ হয়ে যায় $\exists\lnot$: $\exists d\,\lnot(\text{Rainy}(d) \to \text{Cold}(d))$।
   - ধাপ ৪: $\lnot(P \to Q) \equiv P \land \lnot Q$ ব্যবহার করি: $\exists d\,(\text{Rainy}(d) \land \lnot\text{Cold}(d))$।

   সহজ ভাষায়: কোনো একটি দিন বৃষ্টির এবং সেটি ঠান্ডা নয়। এটিই অপশন (a)। ছোট domain-এ সব সম্ভাবনা পরীক্ষা করলেও দেখা যায়, প্রতিটি ক্ষেত্রে (a)-এর truth value "সব বৃষ্টির দিন ঠান্ডা নয়"-এর সাথে হুবহু মেলে।

   **বাকি অপশনগুলো কেন ভুল:**
   - (b) $\forall d(\lnot\text{Rainy}(d) \to \text{Cold}(d))$ বলে "বৃষ্টি নেই এমন প্রতিটি দিন ঠান্ডা" — সম্পূর্ণ আলাদা দাবি।
   - (c) $\exists d(\lnot\text{Rainy}(d) \to \text{Cold}(d))$ সত্য হয় যদি কোনো একটি দিন বৃষ্টির বা ঠান্ডা হয় — অনেক বেশি দুর্বল দাবি।
   - (d) $\exists d(\text{Rainy}(d) \land \text{Cold}(d))$ বলে "কোনো একটি বৃষ্টির দিন ঠান্ডা **হয়**"। সব বৃষ্টির দিন ঠান্ডা হলেও এটি সত্য হতে পারে, তাই "সব নয়" ভাবটি এতে ধরা পড়ে না।

   **পরীক্ষার জন্য মনে রাখুন:**

   | বাংলা বাক্য | Logic |
   |---|---|
   | সব A হলো B | ∀x(A(x) → B(x)) |
   | কিছু A হলো B | ∃x(A(x) ∧ B(x)) |
   | কোনো A-ই B নয় | ∀x(A(x) → ¬B(x)) |
   | সব A B নয় | ∃x(A(x) ∧ ¬B(x)) |

   - নিয়ম: ∀-এর সাথে → বসে, ∃-এর সাথে ∧ বসে।

   </blockquote>
   </details>

7. **Which one of the following is Not equivalent to p ↔ q?** *[nipu bhai mcq 654]*  
   (a) (¬p ∨ q) ∧ (p∨ ¬q)  
   (b) (¬p ∨ q) ∧ (p → q)  
   (c) (¬p ∧ q) ∨ (p∧ ¬q)  
   (d) (¬p ∧ ¬q) ∨ (p ∧ q)

   answer: c — (¬p ∧ q) ∨ (p∧ ¬q)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) (¬p ∧ q) ∨ (p∧ ¬q)।** এটি p ও q-এর exclusive-OR ($p \oplus q$), যা ঠিক তখনই সত্য যখন p আর q-এর মান **ভিন্ন** — অর্থাৎ $p \leftrightarrow q$-এর ঠিক উল্টো।

   **কেন এটিই সঠিক:**

   $p \leftrightarrow q$ (*biconditional*, "যদি এবং কেবল যদি") সত্য হয় যখন p আর q-এর মান **একই**। Truth table দিয়ে প্রতিটি অপশন মিলিয়ে দেখি:

   | p | q | p ↔ q | (a) | (b) ছাপা অনুযায়ী | (c) | (d) |
   |---|---|---|---|---|---|---|
   | T | T | T | T | T | F | T |
   | T | F | F | F | F | T | F |
   | F | T | F | F | T | T | F |
   | F | F | T | T | T | F | T |

   - (a) $(\lnot p \lor q) \land (p \lor \lnot q) = (p \to q) \land (q \to p) = p \leftrightarrow q$। সমতুল্য।
   - (c) $p'q + pq' = p \oplus q$। এটি $p \leftrightarrow q$ থেকে **প্রতিটি** সারিতে আলাদা — আসলে এটি $\lnot(p \leftrightarrow q)$।
   - (d) $p'q' + pq$ হলো $p \leftrightarrow q$-এর প্রচলিত "দুটোই একই" রূপ। সমতুল্য।

   **অস্পষ্টতা:** এটি GATE CS 2015 (Set 1)-এর প্রশ্ন। মূল প্রশ্নে অপশন (b) ছিল $(\lnot p \lor q) \land (q \to p)$, যা $p \leftrightarrow q$-এর সমান। এখানে ছাপা হয়েছে $(\lnot p \lor q) \land (p \to q)$, যা আসলে শুধু $p \to q$, তাই এটিও সমতুল্য নয় (F, T সারিটি দেখুন)। উদ্দিষ্ট উত্তর (c)।

   **পরীক্ষার জন্য মনে রাখুন:**
   - $p \leftrightarrow q \equiv (p \to q) \land (q \to p) \equiv (p \land q) \lor (\lnot p \land \lnot q)$ — এটি XNOR।
   - $p \oplus q \equiv (p \land \lnot q) \lor (\lnot p \land q) \equiv \lnot(p \leftrightarrow q)$ — এটি XOR।
   - $p \to q \equiv \lnot p \lor q \equiv \lnot q \to \lnot p$ (contrapositive)।

   </blockquote>
   </details>

8. **Consider the first-order logic sentence F: ∀x(∃y R(x, y)). Assuming non-empty logical domains, which of the sentences below are implied by F?** *[nipu bhai mcq 655]*  
   I. ∃y(∃x R(x, y))
   II. ∃y(∀x R(x, y))
   III. ∀y(∃x R(x, y))
   IV. ¬∃x(∀y ¬R(x, y))

   (a) IV only  
   (b) I and IV only  
   (c) II only  
   (d) II and III only

   answer: b — I and IV only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) I and IV only।** "প্রতিটি x-এর জন্য এমন কোনো y আছে যাতে R(x, y)" — এ থেকে বোঝা যায় অন্তত একটি সম্পর্কিত জোড়া আছে (I), আর এটি হুবহু "কোনো x-ই কারও সাথে সম্পর্কহীন নয়" (IV)-এর সমান।

   **কেন এটিই সঠিক:**

   F হলো $\forall x\,\exists y\,R(x, y)$: প্রতিটি x-এর জন্য অন্তত একটি y পাওয়া যায় যাতে R(x, y) সত্য। (এটি GATE CS 2017 Set 1-এর প্রশ্ন; GATE-ও বলে দিয়েছে domain খালি নয়।)

   - **I. $\exists y\,\exists x\,R(x, y)$ — F থেকে আসে।** Domain খালি নয়, তাই যেকোনো একটি x নিই। F অনুযায়ী এমন y আছে যাতে R(x, y)। তাই অন্তত একটি সম্পর্কিত জোড়া আছে। (দুটি ∃ নির্দ্বিধায় জায়গা বদল করতে পারে।)
   - **II. $\exists y\,\forall x\,R(x, y)$ — আসে না।** এটি বলে একটিমাত্র y সব x-এর জন্য খাটে। কিন্তু F-এ প্রতিটি x নিজের আলাদা y বেছে নিতে পারে। উদাহরণ: {1, 2} domain-এ R(x, y) মানে "y = x"। F সত্য, কিন্তু এমন কোনো একক y নেই যা একসাথে 1 ও 2-এর সমান।
   - **III. $\forall y\,\exists x\,R(x, y)$ — আসে না।** এটি বলে প্রতিটি y-তে কোনো না কোনো x পৌঁছায়। উদাহরণ: domain {1, 2}, R শুধু (1, 1) ও (2, 1)-এর জন্য সত্য। F খাটে, কিন্তু y = 2-তে কেউ পৌঁছায় না।
   - **IV. $\lnot\exists x\,\forall y\,\lnot R(x, y)$ — আসে।** NOT-কে ভেতরে নিলে: $\forall x\,\lnot\forall y\,\lnot R(x,y) \equiv \forall x\,\exists y\,R(x, y)$, যা F নিজেই।

   1 থেকে 3 আকারের domain-এ সব সম্পর্ক (relation) পরীক্ষা করলেও দেখা যায়: F সত্য হলে I ও IV সবসময় সত্য, কিন্তু II ও III মিথ্যা হতে পারে।

   **পরীক্ষার জন্য মনে রাখুন:**
   - $\exists y\,\forall x \Rightarrow \forall x\,\exists y$ সবসময় সত্য; উল্টোটা **নয়**।
   - একই ধরনের quantifier জায়গা বদল করতে পারে: $\forall x\forall y = \forall y\forall x$, $\exists x\exists y = \exists y\exists x$।
   - মিশ্র quantifier ($\forall\exists$ বনাম $\exists\forall$) জায়গা বদল করতে পারে না।
   - উদাহরণ: "প্রত্যেকে কাউকে না কাউকে ভালোবাসে" ($\forall x\exists y$) দাবিটি "এমন একজন আছে যাকে সবাই ভালোবাসে" ($\exists y\forall x$)-এর চেয়ে দুর্বল।

   </blockquote>
   </details>

9. **Let p, q and r be propositions and the expression (p → q) → r be a contradiction. Then, the expression (r → p) → g is** *[nipu bhai mcq 655]*  
   (a) A tautology  
   (b) A contradiction  
   (c) Always TRUE when p is FALSE  
   (d) Always TRUE when a is TRUE

   answer: d — Always TRUE when a is TRUE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Always TRUE when a is TRUE।** (প্রশ্নে ছাপা "g" আর "a" আসলে q-এর ছাপার ভুল, অর্থাৎ অপশনটি হলো "q সত্য হলে সবসময় সত্য"।) $r$ অবশ্যই মিথ্যা হওয়ায় $(r \to p) \to q$ সরল হয়ে শুধু $q$ থাকে।

   **কেন এটিই সঠিক:**

   এটি GATE CS 2017 (Set 1)-এর প্রশ্ন। নিয়মটি মনে রাখুন: $X \to Y$ **কেবল** তখনই মিথ্যা, যখন $X$ = T এবং $Y$ = F।

   - ধাপ ১: $(p \to q) \to r$ একটি contradiction (মিথ্যা)। তাই $(p \to q)$ = T এবং $r$ = F।
   - ধাপ ২: $p \to q$ = T হলে তিনটি সম্ভাবনা থাকে: (p, q) = (F, F), (F, T) অথবা (T, T)।
   - ধাপ ৩: এবার $(r \to p) \to q$ দেখি। $r$ = F হওয়ায় $r \to p$ = F → p = **T**।
   - ধাপ ৪: তাহলে $(r \to p) \to q$ = T → q = **q**। এর মান ঠিক q-এর মানের সমান।

   অনুমোদিত তিনটি ক্ষেত্র যাচাই করি (r = F):

   | p | q | (r → p) → q |
   |---|---|---|
   | F | F | F |
   | F | T | T |
   | T | T | T |

   q সত্য হলেই কেবল এটি সত্য।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) Tautology নয় — p = F, q = F সারিতে এটি মিথ্যা।
   - (b) Contradiction নয় — q = T হলে এটি সত্য।
   - (c) "p মিথ্যা হলে সবসময় সত্য" খাটে না: p = F, q = F হলে মিথ্যা আসে।

   **পরীক্ষার জন্য মনে রাখুন:**
   - $X \to Y$ মিথ্যা ⇔ X = T এবং Y = F। "Contradiction" থেকে পেছনের দিকে হিসাব করতে এটি কাজে লাগান।
   - F → যেকোনো কিছু = T (vacuous truth); যেকোনো কিছু → T = T।
   - T → Y = Y।
   - $X \to Y \equiv \lnot X \lor Y$।

   </blockquote>
   </details>

10. **Which of the following propositions is tautology?** *[nipu bhai mcq 752]*  
   (a) (p v q)→q  
   (b) p v (q→p)  
   (c) p v (p→q)  
   (d) Both (b) & (c)

   answer: c — p v (p→q)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) p v (p→q)।** p সত্য হলে প্রথম অংশই সত্য। p মিথ্যা হলে $p \to q$ সত্য। যেকোনো ক্ষেত্রেই পুরো সূত্রটি সত্য।

   **কেন এটিই সঠিক:**

   *Tautology* হলো এমন সূত্র, যা truth value-এর প্রতিটি বিন্যাসে সত্য। $p \to q \equiv \lnot p \lor q$ ব্যবহার করি:

   - (c) $p \lor (p \to q) = p \lor \lnot p \lor q = \text{T} \lor q = \text{T}$। **Tautology।**
   - (a) $(p \lor q) \to q = \lnot(p \lor q) \lor q = (\lnot p \land \lnot q) \lor q = \lnot p \lor q$। p = T, q = F হলে মিথ্যা।
   - (b) $p \lor (q \to p) = p \lor \lnot q \lor p = p \lor \lnot q$। p = F, q = T হলে মিথ্যা।

   Truth table:

   | p | q | (a) (p∨q)→q | (b) p∨(q→p) | (c) p∨(p→q) |
   |---|---|---|---|---|
   | T | T | T | T | T |
   | T | F | **F** | T | T |
   | F | T | T | **F** | T |
   | F | F | T | T | T |

   শুধু (c)-এর প্রতিটি সারিতে T।

   **বাকি অপশনগুলো কেন ভুল:**
   - (a) p = T, q = F হলে মিথ্যা হয়ে যায়।
   - (b) p = F, q = T হলে মিথ্যা হয়ে যায়।
   - (d) "(b) ও (c) দুটোই" ভুল, কারণ (b) tautology নয়।

   **পরীক্ষার জন্য মনে রাখুন:**
   - গুরুত্বপূর্ণ tautology: $p \lor \lnot p$; $p \to p$; $p \to (p \lor q)$; $(p \land q) \to p$।
   - *Modus ponens*: $(p \land (p \to q)) \to q$ একটি tautology।
   - *Contrapositive*: $(p \to q) \leftrightarrow (\lnot q \to \lnot p)$ একটি tautology।
   - দ্রুত যাচাই: সূত্রটিকে মিথ্যা বানানোর চেষ্টা করুন; না পারলে সেটি tautology।

   </blockquote>
   </details>

11. **Which of the proposition is p^ (~ p v q) is** *[nipu bhai mcq 752]*  
   (a) A tautology  
   (b) A contradiction  
   (c) Logically equivalent to p ^ q  
   (d) All of above

   answer: c — Logically equivalent to p ^ q  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Logically equivalent to p ^ q।** বণ্টন সূত্র (distributive law) প্রয়োগ করলে p ∧ (¬p ∨ q) সরল হয়ে p ∧ q হয়।

   **কেন এটিই সঠিক:**

   ধাপ ১: বন্ধনীর ওপর p-কে বণ্টন করি: p ∧ (¬p ∨ q) ≡ (p ∧ ¬p) ∨ (p ∧ q)।

   ধাপ ২: p ∧ ¬p কখনো সত্য হতে পারে না (একটি বিবৃতি আর তার বিপরীত একসাথে সত্য হয় না)। তাই এটি F (মিথ্যা)।

   ধাপ ৩: F ∨ (p ∧ q) ≡ p ∧ q, কারণ মিথ্যার সাথে OR করলে কিছুই বদলায় না (identity law)।

   | p | q | ¬p ∨ q | p ∧ (¬p ∨ q) | p ∧ q |
   |---|---|---|---|---|
   | T | T | T | T | T |
   | T | F | F | F | F |
   | F | T | T | F | F |
   | F | F | T | F | F |

   শেষ দুটি কলাম প্রতিটি সারিতে মিলে যায়, তাই সূত্র দুটি *logically equivalent* (যৌক্তিকভাবে সমতুল্য)।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) *Tautology* প্রতিটি সারিতে সত্য হয়। এই সূত্রটি তিনটি সারিতে মিথ্যা।
   - (b) *Contradiction* প্রতিটি সারিতে মিথ্যা হয়। এই সূত্রটি p = q = T হলে সত্য।
   - (d) শুধু (c) খাটে, তাই "All of above" ভুল।

   **পরীক্ষার জন্য মনে রাখুন:**

   - Tautology: সবসময় সত্য (যেমন p ∨ ¬p)। Contradiction: সবসময় মিথ্যা (যেমন p ∧ ¬p)। Contingency: কখনো সত্য, কখনো মিথ্যা।
   - এই সূত্রটি একটি contingency।
   - Absorption-ধাঁচের ফল: p ∧ (¬p ∨ q) ≡ p ∧ q এবং p ∨ (¬p ∧ q) ≡ p ∨ q।
   - Absorption laws: p ∧ (p ∨ q) ≡ p এবং p ∨ (p ∧ q) ≡ p।

   </blockquote>
   </details>

12. **Which of the following is/are tautology?** *[nipu bhai mcq 752]*  
   (a) a v b → b ^ c  
   (b) a ^ b → b v c  
   (c) a v b → (b → c)  
   (d) None of these

   answer: b — a ^ b → b v c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) a ^ b → b v c।** a ∧ b সত্য হলে b সত্য, তাই b ∨ c-ও সত্য। এই implication কখনো মিথ্যা হতে পারে না, তাই এটি tautology।

   **কেন এটিই সঠিক:**

   *Tautology* হলো এমন সূত্র, যা truth value-এর প্রতিটি পছন্দে সত্য। একটি implication X → Y কেবল একটি ক্ষেত্রে মিথ্যা: X সত্য আর Y মিথ্যা। তাই tautology যাচাই করতে বাম দিক সত্য আর ডান দিক মিথ্যা বানানোর চেষ্টা করুন।

   (b)-এর ক্ষেত্রে: a ∧ b সত্য হতে হলে a = T এবং b = T লাগবে। কিন্তু তাহলে b ∨ c = T। অর্থাৎ "বাম সত্য, ডান মিথ্যা" অসম্ভব, তাই সূত্রটি সবসময় সত্য।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) a ∨ b → b ∧ c: a = T, b = F, c = F নিন। বাম দিক T আর ডান দিক F, তাই সূত্রটি মিথ্যা।
   - (c) a ∨ b → (b → c): a = T, b = T, c = F নিন। তখন a ∨ b = T কিন্তু b → c = F, তাই সূত্রটি মিথ্যা।
   - (d) "None of these" ভুল, কারণ (b) একটি tautology।

   **পরীক্ষার জন্য মনে রাখুন:**

   - X → Y-এর জন্য দ্রুত tautology যাচাই: X = T ও Y = F হয় এমন কোনো সারি খুঁজুন। এমন সারি না থাকলে সেটি tautology।
   - প্রচলিত tautology: p ∧ q → p (simplification), p → p ∨ q (addition), (p ∧ (p → q)) → q (modus ponens)।
   - p → q ≡ ¬p ∨ q, তাই (a ∧ b) → (b ∨ c) ≡ ¬a ∨ ¬b ∨ b ∨ c। এতে ¬b ∨ b আছে বলে এটি সবসময় সত্য।

   </blockquote>
   </details>

13. **What can we correctly say about proposition P1:** *[nipu bhai mcq 752]*  
   P1 : (p v ˥q) ^ (q →r) v (r v p) [nipu bhai mcq 752]

   (a) P1 is tautology  
   (b) P1 is satisfiable  
   (c) If p is true and q is false and r is false, the P1 is true  
   (d) If p as true and q is true and r is false, then P1 is true

   answer: c — If p is true and q is false and r is false, the P1 is true  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর (বইয়ের key অনুযায়ী): (c) If p is true and q is false and r is false, the P1 is true।** p = T, q = F, r = F বসালে P1 সত্য হয়। (লক্ষ করুন: অপশন (b) ও (d)-ও সত্য বিবৃতি, অর্থাৎ এই প্রশ্নে একাধিক সঠিক অপশন আছে; key-তে (c) দেওয়া।)

   **কেন এটিই সঠিক:**

   প্রচলিত অগ্রাধিকার (precedence) মেনে P1 পড়ি (∨-এর আগে ∧ হিসাব হয়):

   P1 = [(p ∨ ¬q) ∧ (q → r)] ∨ (r ∨ p)

   অপশন (c)-এর মান p = T, q = F, r = F বসাই:

   - p ∨ ¬q = T ∨ T = T
   - q → r = F → F = T ("যদি" অংশ মিথ্যা হলে implication সত্য)
   - তাই বন্ধনী = T ∧ T = T, আর P1 = T ∨ (যা-ই হোক) = T।

   পুরো ছবিটা বুঝতে P1 সরল করি। q → r ≡ ¬q ∨ r। পুরো সূত্রটি সরল হয়ে দাঁড়ায় p ∨ r ∨ ¬q। এটি কেবল একটি সারিতে মিথ্যা: p = F, q = T, r = F।

   **অন্য অপশনগুলো সম্পর্কে:**

   - (a) Tautology নয়: p = F, q = T, r = F হলে P1 মিথ্যা।
   - (b) *Satisfiable* মানে "অন্তত একটি বিন্যাসে সত্য"। P1 8 টির মধ্যে 7 টি সারিতে সত্য, তাই (b)-ও সত্য।
   - (d) p = T হলে r ∨ p অংশটিই T, তাই P1 সত্য। (d)-ও একটি সত্য বিবৃতি।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পরিভাষা | অর্থ |
   |---|---|
   | Tautology (valid) | প্রতিটি সারিতে সত্য |
   | Satisfiable | অন্তত একটি সারিতে সত্য |
   | Contradiction (unsatisfiable) | প্রতিটি সারিতে মিথ্যা |
   | Contingency | কিছু সারিতে সত্য, কিছু সারিতে মিথ্যা |

   - প্রতিটি tautology satisfiable, কিন্তু প্রতিটি satisfiable সূত্র tautology নয়।
   - F valid হবে ঠিক তখনই, যখন ¬F unsatisfiable।

   </blockquote>
   </details>

14. **˥(P → Q) is equivalent to** *[nipu bhai mcq 752]*  
   (a) P ^ ˥Q  
   (b) P ^ Q  
   (c) ˥P v Q  
   (d) None of these

   answer: a — P ^ ˥Q  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) P ^ ˥Q।** P → Q কেবল তখনই মিথ্যা যখন P সত্য আর Q মিথ্যা; তাই এর negation হুবহু বলে "P সত্য এবং Q মিথ্যা", অর্থাৎ P ∧ ¬Q।

   **কেন এটিই সঠিক:**

   ধাপ ১: Implication-কে নতুন করে লিখি: P → Q ≡ ¬P ∨ Q।

   ধাপ ২: এর negation নিই: ¬(P → Q) ≡ ¬(¬P ∨ Q)।

   ধাপ ৩: De Morgan সূত্র প্রয়োগ করি (negation নিলে OR হয়ে যায় AND, আর প্রতিটি অংশ উল্টে যায়): ¬(¬P ∨ Q) ≡ ¬¬P ∧ ¬Q ≡ P ∧ ¬Q।

   | P | Q | P → Q | ¬(P → Q) | P ∧ ¬Q |
   |---|---|---|---|---|
   | T | T | T | F | F |
   | T | F | F | T | T |
   | F | T | T | F | F |
   | F | F | T | F | F |

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) P ∧ Q প্রথম সারিতে সত্য, অথচ সেখানে ¬(P → Q) মিথ্যা।
   - (c) ¬P ∨ Q আসলে P → Q নিজেই, এর negation নয়।
   - (d) "None of these" ভুল, কারণ (a) মিলে যায়।

   **পরীক্ষার জন্য মনে রাখুন:**

   - ¬(P → Q) ≡ P ∧ ¬Q ("যদি-তাহলে"-র negation আরেকটি "যদি-তাহলে" নয়)।
   - ¬(P ↔ Q) ≡ P ⊕ Q (exclusive OR)।
   - ¬(P ∧ Q) ≡ ¬P ∨ ¬Q এবং ¬(P ∨ Q) ≡ ¬P ∧ ¬Q (De Morgan)।
   - উদাহরণ: "বৃষ্টি হলে আমি বাসায় থাকি"-এর negation হলো "বৃষ্টি হচ্ছে এবং আমি বাসায় থাকছি না"।

   </blockquote>
   </details>

15. **In propositional logic , which of the following is equivalent to p → q?** *[nipu bhai mcq 752]*  
   (a) ~p → q  
   (b) ~p v q  
   (c) ~p v~ q  
   (d) p →q

   answer: b — ~p v q  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) ~p v q।** p → q কেবল তখনই মিথ্যা যখন p সত্য আর q মিথ্যা, আর ¬p ∨ q-এর truth table-ও হুবহু একই।

   **কেন এটিই সঠিক:**

   একটি *implication* p → q ("যদি p, তবে q") ভাঙে কেবল তখনই, যখন প্রতিশ্রুতি ভাঙা হয়: p ঘটল কিন্তু q ঘটল না। ¬p ∨ q সূত্রটিও কেবল ওই একটি ক্ষেত্রেই মিথ্যা (p = T হলে ¬p = F, আর q = F)।

   | p | q | p → q | ¬p ∨ q |
   |---|---|---|---|
   | T | T | T | T |
   | T | F | F | F |
   | F | T | T | T |
   | F | F | T | T |

   এই নিয়মকে *material implication* বা *implication elimination* বলে। সূত্র সরল করার আগে "→" চিহ্ন সরাতে এটি ব্যবহার করা হয়।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) ¬p → q ≡ p ∨ q। p = q = F হলে এটি মিথ্যা, কিন্তু সেখানে p → q সত্য।
   - (c) ¬p ∨ ¬q ≡ ¬(p ∧ q)। p = q = T হলে এটি মিথ্যা, কিন্তু সেখানে p → q সত্য।
   - (d) ছাপা অনুযায়ী এটি p → q নিজেই, তাই নিজের সাথে "সমতুল্য" হওয়া তো স্বাভাবিক। খুব সম্ভবত এটি ছাপার ভুল (হয়তো q → p, অর্থাৎ converse হওয়ার কথা ছিল)। প্রচলিত উত্তর (b)।

   **পরীক্ষার জন্য মনে রাখুন:**

   | রূপ | সূত্র | p → q-এর সমতুল্য? |
   |---|---|---|
   | Contrapositive | ¬q → ¬p | হ্যাঁ |
   | Converse | q → p | না |
   | Inverse | ¬p → ¬q | না |
   | Disjunction রূপ | ¬p ∨ q | হ্যাঁ |

   - Converse আর inverse পরস্পরের সমতুল্য।
   - p ↔ q ≡ (p → q) ∧ (q → p)।

   </blockquote>
   </details>

16. **Which of the following is TRUE about formulae in Conjunctive Normal Form?** *[nipu bhai mcq 652]*  
   (a) For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  
   (b) For any formula, there is a truth assignment for a which all the clauses evaluate to true.  
   (c) There is a formula such that for each truth assignment at most one-fourth of the clauses evaluate to true.  
   (d) None of the above

   answer: a — For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) For any formula, there is a truth assignment for which at least half the clauses evaluate to true।** যেকোনো একটি বিন্যাস, অথবা তার ঠিক উল্টো বিন্যাস — এ দুটির একটি সবসময় অন্তত অর্ধেক clause সত্য করে।

   **কেন এটিই সঠিক:**

   *Conjunctive Normal Form (CNF)* হলো কয়েকটি *clause*-এর AND, যেখানে প্রতিটি clause কয়েকটি *literal*-এর OR (literal মানে একটি variable বা তার negation)। উদাহরণ: (x ∨ ¬y) ∧ (¬x ∨ z) ∧ (y)।

   একটি বিন্যাস ও তার উল্টো বিন্যাস দিয়ে প্রমাণের ধারণা:

   - যেকোনো একটি truth assignment τ নিই। ধরি τ' হলো তার উল্টো বিন্যাস (প্রতিটি variable-এর মান উল্টে দেওয়া)।
   - কোনো clause τ-তে মিথ্যা হলে, τ-তে তার প্রতিটি literal মিথ্যা। τ'-তে ওই প্রতিটি literal সত্য হয়ে যায়, তাই clause-টি τ'-তে সত্য।
   - অর্থাৎ প্রতিটি clause হয় τ-তে, নয়তো τ'-তে (বা দুটোতেই) সত্য। মোট m টি clause থাকলে τ আর τ' মিলিয়ে অন্তত m টি clause সত্য করে। তাই এদের একটি অবশ্যই অন্তত m/2 টি clause সত্য করে।

   আরেকভাবে দেখা যায়: প্রতিটি variable-এর মান এলোমেলোভাবে (random) বাছি। k টি literal-যুক্ত একটি clause মিথ্যা হওয়ার সম্ভাবনা (1/2)^k ≤ 1/2, তাই গড়ে অন্তত অর্ধেক clause সত্য হয়।

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) প্রতিটি CNF সূত্র *satisfiable* নয়, অর্থাৎ সব clause একসাথে সত্য করার মতো বিন্যাস সবসময় থাকে না। উদাহরণ: x ∧ ¬x-এর দুটি clause-ই সত্য করে এমন কোনো বিন্যাস নেই।
   - (c) ওপরের যুক্তি অনুযায়ী কোনো না কোনো বিন্যাস সবসময় অন্তত অর্ধেক clause সত্য করে। তাই "প্রতিটি বিন্যাসে সর্বোচ্চ এক-চতুর্থাংশ clause সত্য" — এমন সূত্র থাকা অসম্ভব।
   - (d) ভুল, কারণ (a) সত্য।

   **পরীক্ষার জন্য মনে রাখুন:**

   - CNF = কয়েকটি OR-এর AND (যোগের গুণফল, POS)। DNF = কয়েকটি AND-এর OR (গুণের যোগফল, SOP)।
   - প্রতিটি propositional সূত্রকে সমতুল্য CNF ও DNF-এ রূপান্তর করা যায়।
   - SAT (একটি CNF কি satisfiable?) সমস্যাটি NP-complete; 2-SAT polynomial time-এ সমাধান করা যায়।
   - একটি clause সত্য হয় যদি তার অন্তত একটি literal সত্য হয়; পুরো CNF সত্য হয় কেবল তখনই, যখন প্রতিটি clause সত্য।

   </blockquote>
   </details>

17. **If the proposition ¬p ⇒ q is true, then the truth value of the proposition ¬ p ∨ (p ⇒ q), where ¬ is negation, '∨' is inclusive or and '⇒' is implication, is** *[nipu bhai mcq 650]*  
   (a) True  
   (b) Multiple valued  
   (c) False  
   (d) Cannot be determined

   answer: d — Cannot be determined  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Cannot be determined।** ¬p → q সত্য জানলে তিনটি সম্ভাব্য সারি (row) বাকি থাকে। এর দুটিতে ¬p ∨ (p → q) সত্য, কিন্তু একটিতে মিথ্যা। তাই নির্দিষ্ট একটি মান বলা যায় না।

   **কেন এটিই সঠিক:**

   ধাপ ১: দেওয়া তথ্যটি সরল করি। ¬p → q ≡ ¬(¬p) ∨ q ≡ p ∨ q। অর্থাৎ "¬p → q সত্য" কথাটি শুধু এটুকু জানায় যে p ও q-এর অন্তত একটি সত্য।

   ধাপ ২: যে রাশির মান চাওয়া হয়েছে সেটিও সরল করি। p → q ≡ ¬p ∨ q, তাই ¬p ∨ (p → q) ≡ ¬p ∨ ¬p ∨ q ≡ ¬p ∨ q।

   ধাপ ৩: এবার শুধু সেই সারিগুলো দেখি যেখানে p ∨ q সত্য (T = সত্য, F = মিথ্যা):

   | p | q | ¬p → q (দেওয়া আছে T) | ¬p ∨ (p → q) |
   |---|---|---|---|
   | F | T | T | T |
   | T | F | T | **F** |
   | T | T | T | T |

   দুটি সারিতে মান T, একটিতে F। দেওয়া তথ্য দিয়ে একক কোনো মান ঠিক করা যাচ্ছে না, তাই উত্তর নির্ণয় করা সম্ভব নয়।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) True — p = T, q = F সারিতে মান মিথ্যা হয়ে যায়।
   - (b) Multiple valued — দ্বি-মানবিশিষ্ট (classical) যুক্তিতে এমন কোনো সত্যমান নেই। একটি নির্দিষ্ট সারিতে কোনো উক্তি হয় T, নয়তো F।
   - (c) False — p = F, q = T এবং p = T, q = T, এই দুই সারিতে মান সত্য।

   **পরীক্ষার জন্য মনে রাখুন:**

   - p → q ≡ ¬p ∨ q, তাই ¬p → q ≡ p ∨ q।
   - "X সত্য হলে Y-এর মান কত?" ধরনের প্রশ্নের নিয়ম: শুধু যেসব সারিতে X = T সেগুলো রাখুন, তারপর সেসব সারিতে Y দেখুন। সব T হলে উত্তর True, সব F হলে False, মিশ্র হলে নির্ণয় করা যায় না।
   - "X দেওয়া আছে, Y বের করো" ধরনের যেকোনো প্রশ্নে এই কৌশল খাটে। আসলে এটি একটি ছোট সত্যক সারণি (truth table) খোঁজা।

   </blockquote>
   </details>

18. **A logical binary relation, is defined as follows:** *[nipu bhai mcq 652]*  
   | A | B | A ⊕ B |
   |---|---|---|
   | True | True | True |
   | True | False | True |
   | False | True | False |
   | False | False | True |
   Let be the unary negation (NOT) operator, with higher precedence, than . Which one of the following is equivalent to A ∧ B?

   (a) (~A ⊙ B)  
   (b) ~ (A ⊙ ~ B)  
   (c) ~(~A ⊙ ~ B)  
   (d) ~ (~A ⊙ B)

   answer: d — ~ (~A ⊙ B)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) ~ (~A ⊙ B)।** সারণি থেকে পাই A ⊙ B ≡ A ∨ ¬B। তাই ~(~A ⊙ B) ≡ ~(¬A ∨ ¬B) ≡ A ∧ B।

   (সারণির শিরোনামে অপারেটরটি ⊕ হিসেবে ছাপা হয়েছে, আর প্রশ্নের লেখায় চিহ্নটি বাদ পড়েছে। তবে এটি অপশনগুলোতে ব্যবহৃত একই অপারেটর ⊙।)

   **কেন এটিই সঠিক:**

   ধাপ ১: অপারেটরটির সূত্র বের করি। সারণিতে মাত্র একটি সারিতে মান মিথ্যা: A = F, B = T। যে সূত্র শুধু ওই সারিতেই মিথ্যা হয়, সেটি হলো A ∨ ¬B। সুতরাং A ⊙ B ≡ A ∨ ¬B (এটি আসলে B → A-এর সমান)।

   ধাপ ২: অপশন (d)-তে বসাই। ~A ⊙ B মানে A-এর জায়গায় ¬A বসানো: ¬A ∨ ¬B।

   ধাপ ৩: De Morgan-এর সূত্র দিয়ে এর negation নিই: ~(¬A ∨ ¬B) ≡ A ∧ B। মিলে গেল।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) ~A ⊙ B ≡ ¬A ∨ ¬B — এটি NAND, AND নয়।
   - (b) ~(A ⊙ ~B) ≡ ~(A ∨ B) ≡ ¬A ∧ ¬B — এটি NOR।
   - (c) ~(~A ⊙ ~B) ≡ ~(¬A ∨ B) ≡ A ∧ ¬B।

   | A | B | A ∧ B | (a) | (b) | (c) | (d) |
   |---|---|---|---|---|---|---|
   | T | T | T | F | F | F | T |
   | T | F | F | T | F | T | F |
   | F | T | F | T | F | F | F |
   | F | F | F | T | T | F | F |

   শুধু (d) কলামটিই A ∧ B-এর সঙ্গে হুবহু মেলে।

   **পরীক্ষার জন্য মনে রাখুন:**

   - সত্যক সারণিতে যদি মাত্র একটি F সারি থাকে, তবে সূত্র হবে ওই সারিতে যেসব literal মিথ্যা সেগুলোর OR। আর যদি মাত্র একটি T সারি থাকে, তবে সূত্র হবে ওই সারিতে যেসব literal সত্য সেগুলোর AND।
   - NOT-এর অগ্রাধিকার (precedence) যেকোনো binary অপারেটরের চেয়ে বেশি।
   - প্রশ্নটি GATE CS 2006-এর 28 নম্বর প্রশ্ন।

   </blockquote>
   </details>

19. **The binary operation is defined as follows:** *[nipu bhai mcq 653]*  
   | P | Q | P → B |
   |---|---|---|
   | True | True | True |
   | True | False | True |
   | False | True | False |
   | False | False | True |
   Which one of the following is equivalent to P ∨ Q?

   (a) ¬ Q → ¬P  
   (b) P → ¬Q  
   (c) ¬ P → Q  
   (d) ¬ P → ¬ Q

   answer: b — P → ¬Q  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) P → ¬Q।** এখানে "→" হলো সারণি দিয়ে সংজ্ঞায়িত একটি নতুন অপারেটর। সারণি অনুযায়ী P → Q মানে P ∨ ¬Q, তাই P → ¬Q ≡ P ∨ ¬¬Q ≡ P ∨ Q।

   **কেন এটিই সঠিক:**

   সাবধান: এই প্রশ্নে তীরচিহ্নটি সাধারণ "যদি-তবে" নয়, বরং সারণি দিয়ে বানানো একটি *নতুন* অপারেটর। (সারণির শিরোনামে "P → B" আসলে ছাপার ভুল, হবে P → Q।)

   ধাপ ১: সারণিতে মান মিথ্যা শুধু P = F এবং Q = T হলে। শুধু ওই সারিতে মিথ্যা হয় এমন সূত্র হলো P ∨ ¬Q। সুতরাং এখানে P → Q ≡ P ∨ ¬Q। (এটি সাধারণ Q → P-এর মতো আচরণ করে।)

   ধাপ ২: প্রতিটি অপশনকে নিয়ম অনুযায়ী রূপান্তর করি — "প্রথম অংশ ∨ দ্বিতীয় অংশের NOT":

   - (a) ¬Q → ¬P ≡ ¬Q ∨ ¬¬P ≡ ¬Q ∨ P
   - (b) P → ¬Q ≡ P ∨ ¬¬Q ≡ **P ∨ Q** ✔
   - (c) ¬P → Q ≡ ¬P ∨ ¬Q
   - (d) ¬P → ¬Q ≡ ¬P ∨ Q

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) P ∨ ¬Q রাশিটি P = F, Q = T হলে মিথ্যা, অথচ সেখানে P ∨ Q সত্য।
   - (c) ¬P ∨ ¬Q রাশিটি P = Q = T হলে মিথ্যা, অথচ সেখানে P ∨ Q সত্য।
   - (d) ¬P ∨ Q রাশিটি P = T, Q = F হলে মিথ্যা, অথচ সেখানে P ∨ Q সত্য।

   **পরীক্ষার জন্য মনে রাখুন:**

   - নতুন অপারেটরের অর্থ বের করতে: একমাত্র F সারিটি খুঁজুন (সেখানে মিথ্যা literal-গুলোর OR লিখুন), অথবা একমাত্র T সারিটি খুঁজুন (সেখানে সত্য literal-গুলোর AND লিখুন)।
   - সাধারণ implication-এর ক্ষেত্রে P → Q ≡ ¬P ∨ Q এবং ¬P → Q ≡ P ∨ Q।
   - প্রশ্নটি GATE CS 2009-এর 24 নম্বর প্রশ্ন (উত্তর B)।

   </blockquote>
   </details>

20. **Let P: We should be honest., Q: We should be dedicated., R: We should be overconfident. Then ‘We should be honest or dedicated but not overconfident.’ is best represented by?** *[nipu bhai mcq 661]*  
   (a) ~P V ~Q V R  
   (b) P ∧ ~Q ∧ R  
   (c) P V Q ∧ R  
   (d) P V Q ∧ ~R

   answer: d — P V Q ∧ ~R  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) P V Q ∧ ~R।** একে পড়তে হবে (P ∨ Q) ∧ ¬R হিসেবে। "সৎ অথবা নিষ্ঠাবান" হলো P ∨ Q, "but" মানে AND, আর "অতিআত্মবিশ্বাসী নয়" হলো ¬R।

   **কেন এটিই সঠিক:**

   বাক্যটিকে টুকরো টুকরো করে যুক্তির ভাষায় লিখি:

   | বাক্যের অংশ | যুক্তির রূপ |
   |---|---|
   | আমাদের সৎ হওয়া উচিত (We should be honest) | P |
   | অথবা নিষ্ঠাবান (or dedicated) | ∨ Q |
   | কিন্তু (but) | ∧ |
   | অতিআত্মবিশ্বাসী নয় (not overconfident) | ¬R |

   তাহলে পুরো উক্তিটি হলো (P ∨ Q) ∧ ¬R। অপশন (d)-তে বন্ধনী ছাড়া লেখা হয়েছে, তবে উদ্দেশ্য এই (P ∨ Q) ∧ ¬R গঠনটিই।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) ¬P ∨ ¬Q ∨ R মানে "সৎ নয়, অথবা নিষ্ঠাবান নয়, অথবা অতিআত্মবিশ্বাসী" — একেবারে উল্টো ভাব।
   - (b) P ∧ ¬Q ∧ R মানে "সৎ এবং নিষ্ঠাবান নয় এবং অতিআত্মবিশ্বাসী"।
   - (c) P ∨ Q ∧ R মানে "সৎ অথবা নিষ্ঠাবান এবং অতিআত্মবিশ্বাসী" — এখানে R-এর negation নেই।

   **পরীক্ষার জন্য মনে রাখুন:**

   | ইংরেজি শব্দ | চিহ্ন |
   |---|---|
   | and, but, although, yet (এবং, কিন্তু, যদিও) | ∧ |
   | or (অথবা) | ∨ |
   | not (নয়) | ¬ |
   | if p then q, p only if q, q whenever p | p → q |
   | p if and only if q (যদি এবং কেবল যদি) | p ↔ q |
   | p unless q (q না হলে p) | ¬q → p (≡ p ∨ q) |

   - "but" শব্দটি যুক্তিবিদ্যায় সবসময় AND হয়।
   - "p-এর জন্য q প্রয়োজনীয় (necessary)" মানে p → q; আবার "q-এর জন্য p যথেষ্ট (sufficient)" মানেও p → q।

   </blockquote>
   </details>

21. **Which of the following is De-Morgan’s law?** *[nipu bhai mcq 661]*  
   (a) P ∧ (Q v R) Ξ (P ∧ Q) v (P ∧ R)  
   (b) ~(P ∧ R) Ξ ~P v ~R, ~(P v R) Ξ ~P ∧ ~R  
   (c) P v ~P Ξ True, P ∧ ~P Ξ False  
   (d) None of the mentioned

   answer: b — ~(P ∧ R) Ξ ~P v ~R, ~(P v R) Ξ ~P ∧ ~R  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) ~(P ∧ R) Ξ ~P v ~R, ~(P v R) Ξ ~P ∧ ~R।** অর্থাৎ ¬(P ∧ R) ≡ ¬P ∨ ¬R এবং ¬(P ∨ R) ≡ ¬P ∧ ¬R। De Morgan-এর সূত্র বলে, NOT যখন বন্ধনীর ভেতরে ঢোকে, তখন AND বদলে OR হয় (আর OR বদলে AND হয়), এবং প্রতিটি অংশের negation হয়।

   **কেন এটিই সঠিক:**

   De Morgan-এর সূত্র জোড়ায় আসে:

   - ¬(P ∧ R) ≡ ¬P ∨ ¬R — "দুটোই সত্য নয়" মানে "অন্তত একটি মিথ্যা"।
   - ¬(P ∨ R) ≡ ¬P ∧ ¬R — "কোনোটিই নয়" মানে "দুটোই মিথ্যা"।

   উদাহরণ: "আমার কাছে কলম **এবং** পেনসিল আছে — কথাটি সত্য নয়" মানে "আমার কাছে কলম নেই **অথবা** পেনসিল নেই"।

   সেটের ক্ষেত্রেও একই সূত্র খাটে। সেখানে OR-এর জায়গায় ∪, AND-এর জায়গায় ∩, আর NOT-এর জায়গায় পূরক সেট (complement):

   ![Two Venn diagrams of sets A and B inside universe U: the first shades the area outside A ∪ B, equal to the complement of A intersected with the complement of B; the second shades the area outside A ∩ B, equal to the complement of A united with the complement of B](images/math-de-morgan-laws-venn.png)
   *চিত্র: Venn চিত্রে De Morgan-এর সূত্র — প্রথমটিতে A ∪ B-এর বাইরের অংশ (A-এর পূরক ∩ B-এর পূরক), দ্বিতীয়টিতে A ∩ B-এর বাইরের অংশ (A-এর পূরক ∪ B-এর পূরক)। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R) হলো *বণ্টন সূত্র (distributive law)*।
   - (c) P ∨ ¬P ≡ T এবং P ∧ ¬P ≡ F হলো *পূরক সূত্র (complement / negation law)*।
   - (d) ভুল, কারণ (b)-ই De Morgan-এর সূত্র।

   **পরীক্ষার জন্য মনে রাখুন:**

   | সূত্র | AND রূপ | OR রূপ |
   |---|---|---|
   | অভেদ (Identity) | P ∧ T ≡ P | P ∨ F ≡ P |
   | আধিপত্য (Domination) | P ∧ F ≡ F | P ∨ T ≡ T |
   | সমঘাতী (Idempotent) | P ∧ P ≡ P | P ∨ P ≡ P |
   | পূরক (Complement) | P ∧ ¬P ≡ F | P ∨ ¬P ≡ T |
   | শোষণ (Absorption) | P ∧ (P ∨ Q) ≡ P | P ∨ (P ∧ Q) ≡ P |
   | De Morgan | ¬(P ∧ Q) ≡ ¬P ∨ ¬Q | ¬(P ∨ Q) ≡ ¬P ∧ ¬Q |

   - দ্বি-negation (double negation): ¬¬P ≡ P।
   - Boolean algebra-তে একই সূত্র: (AB)' = A' + B' এবং (A + B)' = A'B'।

   </blockquote>
   </details>

22. **If P is always against the testimony of Q, then the compound statement P→(P v ~Q) is a ______** *[nipu bhai mcq 661]*  
   (a) Tautology  
   (b) Contradiction  
   (c) Contingency  
   (d) None of the mentioned

   answer: a — Tautology  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Tautology।** P ও Q-এর সম্পর্ক যা-ই হোক, P → (P ∨ ¬Q) প্রতিটি সারিতেই সত্য।

   **কেন এটিই সঠিক:**

   ধাপ ১: implication-কে OR দিয়ে লিখি: P → (P ∨ ¬Q) ≡ ¬P ∨ P ∨ ¬Q।

   ধাপ ২: ¬P ∨ P সবসময় সত্য (পূরক সূত্র)। তাই পুরো OR-টিই সবসময় সত্য।

   সহজ যুক্তি: implication মিথ্যা হয় কেবল তখনই, যখন "যদি" অংশ সত্য আর "তবে" অংশ মিথ্যা। কিন্তু P সত্য হলে P ∨ ¬Q-ও সত্য। ফলে মিথ্যা হওয়ার পরিস্থিতি কখনো আসে না।

   "P is always against the testimony of Q" কথাটির মানে P আর Q-এর সত্যমান সবসময় পরস্পরের উল্টো (P ≡ ¬Q)। সেক্ষেত্রে P ∨ ¬Q ≡ P ∨ P ≡ P, আর P → P তখনো tautology। অর্থাৎ বাড়তি শর্তটি উত্তর বদলায় না।

   | P | Q | P ∨ ¬Q | P → (P ∨ ¬Q) |
   |---|---|---|---|
   | T | T | T | T |
   | T | F | T | T |
   | F | T | F | T |
   | F | F | T | T |

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) Contradiction সব সারিতে মিথ্যা হয়; এই রাশিটি কোনো সারিতেই মিথ্যা নয়।
   - (c) Contingency কিছু সারিতে সত্য, কিছু সারিতে মিথ্যা হয়; এই রাশির কোনো মিথ্যা সারি নেই।
   - (d) ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   - Tautology: সবসময় T। Contradiction: সবসময় F। Contingency: মিশ্র।
   - p → (p ∨ q) হলো *addition* নিয়ম; এটি সবসময় tautology।
   - (p ∧ q) → p হলো *simplification* নিয়ম; এটিও tautology।
   - Tautology-র negation হলো contradiction, আর contradiction-এর negation হলো tautology।

   </blockquote>
   </details>

23. **Which of the following satisfies commutative law?** *[nipu bhai mcq 661]*  
   (a) ∧  
   (b) v  
   (c) ↔  
   (d) All of the entioned

   answer: d — All of the entioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All of the entioned।** (অর্থাৎ "All of the mentioned"।) AND (∧), OR (∨) এবং biconditional (↔) — তিনটিতেই দুই পাশের অংশ অদলবদল করলে ফল একই থাকে।

   **কেন এটিই সঠিক:**

   কোনো অপারেটরে অংশ দুটির ক্রম বদলালে যদি ফল না বদলায়, তবে সেটি *বিনিময়যোগ্য (commutative)*। যেমন পাটিগণিতে a + b = b + a।

   - P ∧ Q ≡ Q ∧ P ("দুটোই সত্য" — এটি ক্রমের ওপর নির্ভর করে না)।
   - P ∨ Q ≡ Q ∨ P ("অন্তত একটি সত্য" — ক্রমের ওপর নির্ভর করে না)।
   - P ↔ Q ≡ Q ↔ P ("দুটোর মান একই" — ক্রমের ওপর নির্ভর করে না)।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a), (b), (c) — প্রতিটিই আলাদাভাবে commutative, কিন্তু যেকোনো একটি বেছে নিলে বাকি দুটি বাদ পড়ে যায়। "All of the mentioned" তিনটিকেই ধরে।

   বিখ্যাত non-commutative সংযোজক হলো implication: P → Q আর Q → P সমতুল্য **নয়**। P = T, Q = F হলে P → Q মিথ্যা, কিন্তু Q → P সত্য।

   **পরীক্ষার জন্য মনে রাখুন:**

   | সংযোজক | Commutative? | Associative? |
   |---|---|---|
   | ∧ (AND) | হ্যাঁ | হ্যাঁ |
   | ∨ (OR) | হ্যাঁ | হ্যাঁ |
   | ↔ (XNOR / biconditional) | হ্যাঁ | হ্যাঁ |
   | ⊕ (XOR) | হ্যাঁ | হ্যাঁ |
   | → (implication) | না | না |
   | NAND (↑), NOR (↓) | হ্যাঁ | না |

   - Q → P হলো P → Q-এর *বিপরীত (converse)*; এরা সমতুল্য নয়।

   </blockquote>
   </details>

24. **The statement,” Every comedian is funny” where C(x) is “x is a comedian” and F (x) is “x is funny” and the domain consists of all people.** *[nipu bhai mcq 661]*  
   (a) ∃ x(C(x) ∧ F (x))  
   (b) ∀ x(C(x) ∧ F (x))  
   (c) ∃ x(C(x) → F (x))  
   (d) ∀ x(C(x) → F (x))

   answer: d — ∀ x(C(x) → F (x))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) ∀ x(C(x) → F (x))।** "Every comedian is funny" মানে: প্রত্যেক মানুষ x-এর জন্য, x **যদি** কৌতুক অভিনেতা (comedian) হয়, **তবে** x মজার (funny)।

   **কেন এটিই সঠিক:**

   *সার্বিক পরিমাপক (universal quantifier)* ∀x মানে "domain-এর প্রত্যেক x-এর জন্য"। এখানে domain হলো সব মানুষ, শুধু কৌতুক অভিনেতারা নয়। তাই আগে "যদি" দিয়ে কৌতুক অভিনেতাদের আলাদা করতে হবে: C(x) → F(x)। যারা কৌতুক অভিনেতা নয়, তাদের জন্য C(x) মিথ্যা, ফলে implication-টি সত্য থাকে। তাই তারা উক্তিটিকে ভাঙে না।

   সহজ নিয়ম: "সব A-ই B" লিখতে হয় ∀x (A(x) → B(x))।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) ∃x (C(x) ∧ F(x)) মানে "কোনো একজন মানুষ কৌতুক অভিনেতা এবং মজার" — অর্থাৎ "কিছু কৌতুক অভিনেতা মজার"। এটি অনেক দুর্বল দাবি।
   - (b) ∀x (C(x) ∧ F(x)) মানে "প্রত্যেক মানুষই কৌতুক অভিনেতা এবং মজার" — অনেক বেশি জোরালো দাবি।
   - (c) ∃x (C(x) → F(x)) সত্য হয়ে যায় যদি একজন মানুষও কৌতুক অভিনেতা না হয়। তাই এটি কার্যত কিছুই বলে না।

   **পরীক্ষার জন্য মনে রাখুন:**

   | বাক্য | যুক্তির রূপ |
   |---|---|
   | সব A-ই B | ∀x (A(x) → B(x)) |
   | কিছু A হলো B | ∃x (A(x) ∧ B(x)) |
   | কোনো A-ই B নয় | ∀x (A(x) → ¬B(x)) |
   | কিছু A, B নয় | ∃x (A(x) ∧ ¬B(x)) |

   - ∀-এর সঙ্গে জোড় বাঁধে →, আর ∃-এর সঙ্গে জোড় বাঁধে ∧।
   - ¬∀x P(x) ≡ ∃x ¬P(x) এবং ¬∃x P(x) ≡ ∀x ¬P(x) (quantifier-এর De Morgan সূত্র)।

   </blockquote>
   </details>

25. **“Everyone wants to learn cosmology.” This argument may be true for which domains?** *[nipu bhai mcq 661]*  
   (a) All students in your cosmology class  
   (b) All the cosmology learning students in the world  
   (c) Both of the mentioned  
   (d) None of the mentioned

   answer: c — Both of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Both of the mentioned।** "সবাই cosmology শিখতে চায়" উক্তিটি হলো ∀x W(x)। যে domain-এর প্রত্যেক সদস্যই cosmology শিখতে চায়, সেখানে এটি সত্য। দেওয়া দুটি domain-ই এমন।

   **কেন এটিই সঠিক:**

   *Domain* (বা *universe of discourse*) হলো সেই সেট, যার সদস্যদের চলক x নির্দেশ করতে পারে। quantifier-যুক্ত উক্তি সত্য না মিথ্যা, তা নির্ভর করে কোন domain বেছে নেওয়া হলো তার ওপর।

   ধরি W(x) = "x cosmology শিখতে চায়"। তাহলে "Everyone wants to learn cosmology" হলো ∀x W(x)।

   - Domain = তোমার cosmology ক্লাসের সব শিক্ষার্থী: এরা নিজেরাই ক্লাসটি বেছে নিয়েছে, তাই প্রত্যেকের জন্য W(x) সত্য ধরা যায়। উক্তিটি সত্য।
   - Domain = পৃথিবীর যত শিক্ষার্থী cosmology শিখছে: সংজ্ঞা অনুযায়ীই এরা প্রত্যেকে এটি শিখতে চায়। উক্তিটি সত্য।

   যেহেতু দুটি domain-এই উক্তিটি সত্য হতে পারে, উত্তর "দুটিই"।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) ও (b) — আলাদাভাবে প্রতিটিই ঠিক, কিন্তু যেকোনো একটি বেছে নিলে অন্য বৈধ domain-টি বাদ পড়ে যায়।
   - (d) ভুল, কারণ বৈধ domain আছে।

   **পরীক্ষার জন্য মনে রাখুন:**

   - ∀x P(x) সত্য হবে কেবল তখন, যখন domain-এর **প্রত্যেক** x-এর জন্য P(x) সত্য। একটি মাত্র বিপরীত উদাহরণ (counterexample) থাকলেই এটি মিথ্যা।
   - ∃x P(x) সত্য হয়, যদি domain-এর **অন্তত একটি** x-এর জন্য P(x) সত্য হয়।
   - Domain বদলালে সত্যমানও বদলে যেতে পারে: ∀x (x > 0) ধনাত্মক পূর্ণসংখ্যার domain-এ সত্য, কিন্তু সব পূর্ণসংখ্যার domain-এ মিথ্যা (x = −1 একটি counterexample)।
   - Domain ফাঁকা হলে ∀x P(x) সত্য আর ∃x P(x) মিথ্যা।

   </blockquote>
   </details>

26. **(A V ¬(A) V (q V T) is a __________** *[nipu bhai mcq 661]*  
   (a) Tautology  
   (b) Contradiction  
   (c) Contingency  
   (d) None of the mentioned

   answer: a — Tautology  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Tautology।** A ∨ ¬A সবসময় সত্য, q ∨ T-ও সবসময় সত্য। তাই এদের OR-ও সবসময় সত্য।

   **কেন এটিই সঠিক:**

   রাশিটিকে পড়ুন (A ∨ ¬A) ∨ (q ∨ T) হিসেবে, যেখানে T মানে "সত্য"।

   ধাপ ১: A ∨ ¬A ≡ T (পূরক সূত্র — একটি উক্তি অথবা তার বিপরীত, কোনো একটি অবশ্যই সত্য)।

   ধাপ ২: q ∨ T ≡ T (আধিপত্য সূত্র বা domination law — সত্যের সঙ্গে OR করলে ফল সবসময় সত্য)।

   ধাপ ৩: T ∨ T ≡ T।

   A ও q-এর যেকোনো মানের জন্য ফল T, তাই রাশিটি একটি *tautology*। আসলে একটি সত্য অংশই যথেষ্ট, কারণ OR সত্য হতে মাত্র একটি সত্য অংশ লাগে।

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) Contradiction হতে হলে প্রতিটি সারিতে মিথ্যা হতে হয়; এই রাশি কখনোই মিথ্যা নয়।
   - (c) Contingency হতে হলে অন্তত একটি সারিতে মিথ্যা হতে হয়; এখানে এমন কোনো সারি নেই।
   - (d) ভুল, কারণ (a) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন:**

   - আধিপত্য সূত্র (Domination): P ∨ T ≡ T এবং P ∧ F ≡ F।
   - অভেদ সূত্র (Identity): P ∨ F ≡ P এবং P ∧ T ≡ P।
   - পূরক সূত্র (Complement): P ∨ ¬P ≡ T এবং P ∧ ¬P ≡ F।
   - কোনো OR-এর যেকোনো একটি অংশ tautology হলে পুরোটাই tautology; কোনো AND-এর যেকোনো একটি অংশ contradiction হলে পুরোটাই contradiction।

   </blockquote>
   </details>

## Set Theory (11)

1. **Let S be an infinite set and S₁, S₂, ..... Sₙ be sets such that S₁ ∪ S₂ ∪ ..... ∪Sₙ = S. Then** *[nipu bhai mcq 656]*  
   (a) At least one of the sets S₁ is a finite set.  
   (b) Not more than one of the sets S₁ can be finite.  
   (c) At least one of sets S₁ is infinite.  
   (d) Not more than one the sets S₁ is an infinite set.

   answer: c — At least one of sets S₁ is infinite.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) At least one of sets S₁ is infinite।** অর্থাৎ Sᵢ সেটগুলোর অন্তত একটি অসীম। সসীম সংখ্যক সসীম সেটের সংযোগ (union) সবসময় সসীম হয়। তাই S অসীম হলে অন্তত একটি অংশকে অবশ্যই অসীম হতে হবে।

   **কেন এটিই সঠিক:**

   ধরি প্রতিটি Sᵢ সসীম, আর এদের আকার k₁, k₂, …, kₙ। তাহলে এদের সংযোগে সর্বোচ্চ k₁ + k₂ + … + kₙটি উপাদান থাকবে, যা একটি সসীম সংখ্যা। কিন্তু এটি "S অসীম" কথার বিরোধী। সুতরাং অন্তত একটি Sᵢ অসীম হতেই হবে। (এটি *বিরোধাভাসের মাধ্যমে প্রমাণ (proof by contradiction)*।)

   উদাহরণ: স্বাভাবিক সংখ্যা ℕ = {1, 2, 3} ∪ {4, 5, 6, …}। এখানে একটি অংশ সসীম, অন্যটি অসীম।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) "অন্তত একটি সেট সসীম" — এটি বাধ্যতামূলক নয়। ℕ = (জোড় সংখ্যা) ∪ (বিজোড় সংখ্যা), দুটি অংশই অসীম, কোনো সসীম সেট নেই।
   - (b) "একটির বেশি সসীম হতে পারবে না" — এটিও বাধ্যতামূলক নয়। ℕ = {1} ∪ {2} ∪ {3, 4, 5, …}-এ দুটি সসীম অংশ আছে।
   - (d) "একটির বেশি অসীম হতে পারবে না" — বাধ্যতামূলক নয়। জোড়/বিজোড়ের উদাহরণে দুটি অংশই অসীম।

   **পরীক্ষার জন্য মনে রাখুন:**

   - সসীম ∪ সসীম (সসীম সংখ্যক বার) = সসীম।
   - সসীম সেটের উপসেট সসীম; যে সেটে কোনো অসীম উপসেট আছে, সেটি নিজেও অসীম।
   - গণনাযোগ্য (countable) সংখ্যক countable সেটের সংযোগও countable (যেমন ℚ countable)।
   - ℕ, ℤ ও ℚ গণনাযোগ্যভাবে অসীম (countably infinite); ℝ অগণনীয় (uncountable)।

   </blockquote>
   </details>

2. **Let A be a finite set of size n. The number of elements in the power set of A × A is** *[nipu bhai mcq 656]*  
   (a) 2^(2^n)  
   (b) 2^(n²)  
   (c) 2n  
   (d) 2ⁿ

   answer: b — 2^(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2^(n²)।** A × A-তে n × n = n²টি ক্রমজোড় (ordered pair) আছে, আর n²টি উপাদানের সেটের উপসেট 2^(n²)টি।

   **কেন এটিই সঠিক:**

   ধাপ ১: *কার্তেসীয় গুণজ (Cartesian product)* A × A হলো এমন সব ক্রমজোড় (a, b)-এর সেট, যেখানে a ও b দুটিই A থেকে নেওয়া। a-এর n রকম পছন্দের প্রতিটির সঙ্গে b-এর n রকম পছন্দ জোড়া লাগে, তাই |A × A| = n²।

   ধাপ ২: *শক্তি সেট (power set)* P(X) হলো X-এর সব উপসেটের সেট। প্রতিটি উপাদানের জন্য সিদ্ধান্ত দুটি — "নেব" বা "নেব না"। তাই m উপাদানের সেটের উপসেট 2^mটি।

   ধাপ ৩: m = n² বসালে |P(A × A)| = 2^(n²)।

   n = 2 দিয়ে যাচাই: A = {1, 2}, A × A = {(1,1), (1,2), (2,1), (2,2)}-এ 4টি জোড়। তাই শক্তি সেটে 2⁴ = 16টি উপাদান, আর 2^(2²) = 16। ✔

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 2^(2^n) হলো শক্তি সেটের শক্তি সেট P(P(A))-এর উপাদান সংখ্যা। n = 3 হলে এটি দেয় 256, কিন্তু সঠিক মান 512।
   - (c) 2n-এর এখানে কোনো গণনাগত অর্থ নেই।
   - (d) 2ⁿ হলো |P(A)|, অর্থাৎ A-এর নিজের শক্তি সেট, A × A-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | রাশি (|A| = n) | সংখ্যা |
   |---|---|
   | A × A-এর উপাদান | n² |
   | A-এর উপসেট | 2ⁿ |
   | A-এর ওপর binary relation (A × A-এর উপসেট) | 2^(n²) |
   | Reflexive relation | 2^(n² − n) |
   | Symmetric relation | 2^(n(n+1)/2) |
   | P(P(A))-এর উপাদান | 2^(2ⁿ) |

   </blockquote>
   </details>

3. **The number of elements in the power set P(S) of the set S {(ϕ), 1, (2, 3)} is:** *[nipu bhai mcq 656]*  
   (a) 2  
   (b) 4  
   (c) 8  
   (d) None of these

   answer: c — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 8।** S = {ϕ, 1, {2, 3}}-এ উপাদান 3টি, তাই এর শক্তি সেটে উপাদান 2³ = 8টি।

   **কেন এটিই সঠিক:**

   আসল কাজ হলো S-এর উপাদান ঠিকভাবে গোনা:

   - ϕ (ফাঁকা সেট) এখানে একটি উপাদান হিসেবে লেখা, তাই এটি **একটি** উপাদান।
   - 1 একটি উপাদান।
   - {2, 3} হলো S-এর ভেতরে লেখা একটি সেট, তাই এটিও **একটি** উপাদান, দুটি নয়।

   সুতরাং |S| = 3। n উপাদানের সেটের উপসেট 2ⁿটি, কারণ প্রতিটি উপাদান কোনো উপসেটে হয় থাকবে, নয়তো থাকবে না। তাই |P(S)| = 2³ = 8।

   আটটি উপসেট হলো: ∅, {ϕ}, {1}, {{2,3}}, {ϕ, 1}, {ϕ, {2,3}}, {1, {2,3}}, এবং S নিজে।

   নিচের চিত্রে যেকোনো 3 উপাদানের সেট {x, y, z}-এর একই গঠন দেখানো হয়েছে: 1টি ফাঁকা সেট, 3টি এক-উপাদানের সেট, 3টি দুই-উপাদানের সেট আর 1টি পূর্ণ সেট = 8টি।

   ![Hasse diagram of the power set of {x, y, z}: the empty set at the bottom, then {x}, {y}, {z}, then {x,y}, {x,z}, {y,z}, and {x,y,z} at the top, with arrows showing subset inclusion](images/math-power-set-hasse-diagram-three-elements.png)
   *চিত্র: 3 উপাদানের সেটের 8টি উপসেট, অন্তর্ভুক্তি (inclusion) অনুযায়ী নিচ থেকে ওপরে সাজানো। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 2 হয় কেবল 1 উপাদানের সেটের শক্তি সেটে।
   - (b) 4 আসে ভুল করে মাত্র 2টি উপাদান গুনলে (যেমন ϕ-কে বাদ দিলে)।
   - (d) ভুল, কারণ 8 অপশনে আছে।

   **পরীক্ষার জন্য মনে রাখুন:**

   - |P(S)| = 2^|S|। প্রকৃত উপসেটের (proper subset) সংখ্যা = 2ⁿ − 1।
   - r আকারের উপসেটের সংখ্যা = C(n, r); C(3,0) + C(3,1) + C(3,2) + C(3,3) = 1 + 3 + 3 + 1 = 8।
   - ∅-এর উপসেট 1টি (নিজেই); P(∅) = {∅}-এর উপসেট 2টি।
   - সেটের ভেতরে লেখা কোনো সেট একটি মাত্র উপাদান হিসেবে গোনা হয়।
   - প্রশ্নটি GATE CS 1995-এর (Q1.20)।

   </blockquote>
   </details>

4. **Suppose X and Yare sets and |X| and |Y| are their respective cardinalities. It is given that there are exactly 97 functions from X to Y. From this one can conclude that** *[nipu bhai mcq 656]*  
   (a) |X| = 1, |Y| = 97  
   (b) |X| = 97, |Y| = 1  
   (c) |X| = 97, |Y| = 97  
   (d) None of the above

   answer: a — |X| = 1, |Y| = 97  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) |X| = 1, |Y| = 97।** X থেকে Y-তে ফাংশনের সংখ্যা |Y|^|X|। 97 একটি মৌলিক সংখ্যা, তাই |Y|^|X| = 97 হওয়া সম্ভব কেবল |Y| = 97 এবং |X| = 1 হলে।

   **কেন এটিই সঠিক:**

   একটি *ফাংশন* f: X → Y, X-এর প্রতিটি উপাদানকে Y-এর ঠিক একটি উপাদানে পাঠায়। X-এর প্রতিটি উপাদানের হাতে |Y|টি পছন্দ, আর পছন্দগুলো একে অপরের ওপর নির্ভর করে না। তাই

   ফাংশনের সংখ্যা = |Y| × |Y| × … (|X| বার) = |Y|^|X|।

   আমাদের দরকার |Y|^|X| = 97। 97 মৌলিক সংখ্যা: এর উৎপাদক শুধু 1 আর 97। তাই এটি কোনো পূর্ণসংখ্যার উচ্চতর ঘাত (power) হতে পারে না। একমাত্র উপায় 97¹, অর্থাৎ |Y| = 97 এবং |X| = 1।

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) |X| = 97, |Y| = 1 হলে ফাংশন হয় 1^97 = 1টি (সব উপাদান একমাত্র উপাদানটিতে যায়)।
   - (c) |X| = |Y| = 97 হলে ফাংশন হয় 97^97টি, বিশাল একটি সংখ্যা।
   - (d) ভুল, কারণ (a) খাটে।

   **পরীক্ষার জন্য মনে রাখুন:**

   |X| = m এবং |Y| = n হলে:

   | ধরন | সংখ্যা |
   |---|---|
   | X → Y সব ফাংশন | nᵐ |
   | এক-এক (injective), m ≤ n | n!/(n − m)! |
   | Bijection, m = n | n! |
   | সার্বিক (onto / surjective) | Σ (−1)ᵏ C(n,k) (n − k)ᵐ, k = 0 … n |
   | X থেকে Y-তে relation | 2^(mn) |

   - প্রশ্নটি GATE CS 1996-এর প্রশ্ন 1.3।

   </blockquote>
   </details>

5. **Suppose A is a finite set with n elements. The number of elements in the Largest equivalence relation of A is** *[nipu bhai mcq 657]*  
   (a) n  
   (b) n²  
   (c) 1  
   (d) n + 1

   answer: b — n²  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) n²।** A-এর ওপর সবচেয়ে বড় equivalence relation হলো A × A নিজেই, যেখানে n × n = n²টি ক্রমজোড় আছে।

   **কেন এটিই সঠিক:**

   *Equivalence relation* হলো এমন relation, যা একসঙ্গে *reflexive* (প্রত্যেক a নিজের সঙ্গে সম্পর্কিত), *symmetric* (a R b হলে b R a) এবং *transitive* (a R b ও b R c হলে a R c)।

   R = A × A relation-টি প্রত্যেক উপাদানকে প্রত্যেক উপাদানের সঙ্গে যুক্ত করে:

   - Reflexive: প্রত্যেক a-এর জন্য (a, a) আছে A × A-তে। ✔
   - Symmetric: (a, b) থাকলে (b, a)-ও আছে। ✔
   - Transitive: (a, c) সবসময়ই আছে। ✔

   A-এর ওপর কোনো relation-এ A × A-এর চেয়ে বেশি জোড় থাকতে পারে না, তাই এটিই সবচেয়ে বড় equivalence relation। এতে n²টি জোড়, আর এটি সব উপাদানকে একটিমাত্র equivalence class-এ রাখে।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) n হলো **সবচেয়ে ছোট** equivalence relation {(a, a) : a ∈ A}-এর আকার (identity বা diagonal relation)।
   - (c) n > 1 হলে মাত্র 1টি জোড় দিয়ে relation reflexive-ই হতে পারে না।
   - (d) n + 1-এর এখানে বিশেষ কোনো অর্থ নেই।

   **পরীক্ষার জন্য মনে রাখুন:**

   | n উপাদানের সেটের ওপর relation | জোড়ের সংখ্যা |
   |---|---|
   | সবচেয়ে বড় equivalence relation (A × A) | n² |
   | সবচেয়ে ছোট equivalence relation (identity) | n |
   | ফাঁকা relation | 0 (reflexive নয়) |

   - প্রতিটি equivalence relation A-এর একটি করে partition-এর সঙ্গে এক-এক মিলে যায়। n উপাদানের ওপর equivalence relation-এর সংখ্যা হলো Bell সংখ্যা Bₙ (B₃ = 5, B₄ = 15)।

   </blockquote>
   </details>

6. **The number of functions from an m element set to an n element set is** *[nipu bhai mcq 657]*  
   (a) m + n  
   (b) mⁿ  
   (c) nᵐ  
   (d) m \* n

   answer: c — nᵐ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) nᵐ।** প্রথম সেটের m উপাদানের প্রত্যেকটি দ্বিতীয় সেটের n উপাদানের যেকোনোটিতে যেতে পারে, স্বাধীনভাবে। তাই ফাংশন হয় n × n × … × n (m বার) = nᵐটি।

   **কেন এটিই সঠিক:**

   A (|A| = m) থেকে B (|B| = n)-তে একটি *ফাংশন* A-এর **প্রত্যেক** উপাদানকে B-এর ঠিক **একটি** উপাদানে পাঠায়।

   - A-এর প্রথম উপাদানের পছন্দ n রকম।
   - A-এর দ্বিতীয় উপাদানেরও পছন্দ n রকম, এভাবে চলতে থাকে।
   - গণনার গুণন নিয়ম অনুযায়ী মোট সংখ্যা nᵐ।

   উদাহরণ: A = {1, 2} (m = 2), B = {x, y, z} (n = 3)। 1 ও 2 — প্রত্যেকের 3টি করে পছন্দ, তাই ফাংশন 3² = 9টি।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) m + n হতো, যদি যেকোনো একটি সেট থেকে **একটি** উপাদান বেছে নিতে বলা হতো — এটি ফাংশন গোনা নয়।
   - (b) mⁿ ভূমিকা উল্টে দেয়: এটি n উপাদানের সেট থেকে m উপাদানের সেটে ফাংশনের সংখ্যা।
   - (d) m × n হলো A × B-এর ক্রমজোড়ের সংখ্যা, ফাংশনের সংখ্যা নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   - A → B ফাংশন: nᵐ (ভিত্তি = **লক্ষ্য** সেটের আকার, ঘাত = **উৎস** সেটের আকার)।
   - এক-এক ফাংশন (m ≤ n): ⁿPₘ = n!/(n − m)!।
   - দুটি n উপাদানের সেটের মধ্যে bijection: n!।
   - A থেকে B-তে relation: 2^(mn)।
   - 3 উপাদানের সেট থেকে 2 উপাদানের সেটে ফাংশন: 2³ = 8; 2 উপাদানের সেট থেকে 3 উপাদানের সেটে: 3² = 9।

   </blockquote>
   </details>

7. **The number of binary relations on a set with n elements is** *[nipu bhai mcq 657]*  
   (a) n²  
   (b) 2n  
   (c) 2^(2^n)  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) None of these।** n উপাদানের সেটের ওপর binary relation-এর সংখ্যা 2^(n²)। এই মানটি ছাপা অপশনগুলোর মধ্যে নেই — অপশন (c) ছাপা হয়েছে 2^(2^n), যা একটি ভিন্ন সংখ্যা।

   **কেন এটিই সঠিক:**

   সেট A-এর ওপর একটি *binary relation* হলো A × A-এর যেকোনো উপসেট।

   ধাপ ১: |A × A| = n × n = n²।

   ধাপ ২: এই n²টি ক্রমজোড়ের প্রতিটির জন্য দুটি সিদ্ধান্ত — "relation-এ থাকবে" অথবা "থাকবে না"।

   ধাপ ৩: মোট relation = 2 × 2 × … (n² বার) = 2^(n²)।

   n = 3 দিয়ে যাচাই: relation হয় 2⁹ = 512টি। ছাপা অপশন (c) দেয় 2^(2³) = 2⁸ = 256, যা ভুল। (দুটি সূত্র কাকতালীয়ভাবে কেবল n = 2-তে মেলে, তখন দুটিই 16 দেয়।)

   মূল GATE CS 1999 প্রশ্নে অপশন (c) ছিল 2^(n²); এখানে ছাপার ভুলে সেটি 2^(2^n) হয়ে গেছে। ছাপা অপশন অনুযায়ী সঠিক উত্তর তাই (d)।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) n² হলো A × A-এর ক্রমজোড়ের সংখ্যা, relation-এর সংখ্যা নয়।
   - (b) 2n-এর এখানে কোনো গণনাগত অর্থ নেই (আর 2ⁿ হলেও সেটি হতো A-এর উপসেটের সংখ্যা)।
   - (c) 2^(2^n) গোনে শক্তি সেট P(A)-এর উপসেট, A × A-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | n উপাদানের সেটের ওপর relation | সংখ্যা |
   |---|---|
   | সব binary relation | 2^(n²) |
   | Reflexive | 2^(n² − n) |
   | Irreflexive | 2^(n² − n) |
   | Symmetric | 2^(n(n+1)/2) |
   | Antisymmetric | 2ⁿ × 3^(n(n−1)/2) |
   | Reflexive ও symmetric একসঙ্গে | 2^(n(n−1)/2) |
   | Asymmetric | 3^(n(n−1)/2) |

   </blockquote>
   </details>

8. **The binary relation S = f(empty set) on set A = {1, 2, 3} is** *[nipu bhai mcq 657]*  
   (a) Neither reflexive nor symmetric  
   (b) Symmetric and reflexive  
   (c) Transitive and reflexive  
   (d) Transitive and symmetric

   answer: d — Transitive and symmetric  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Transitive and symmetric।** ফাঁকা relation-এ কোনো জোড়ই নেই, তাই symmetric ও transitive নিয়মের "যদি" অংশটি কখনো ঘটে না — দুটি শর্তই *শূন্যগতভাবে (vacuously)* সত্য। তবে এটি reflexive নয়, কারণ (1,1), (2,2), (3,3) অনুপস্থিত।

   **কেন এটিই সঠিক:**

   এখানে A = {1, 2, 3}-এর ওপর S = ϕ (ফাঁকা সেট)।

   - *Reflexive* হতে হলে A-এর প্রত্যেক a-এর জন্য (a, a) ∈ S লাগবে। S-এ কোনো জোড়ই নেই, তাই (1, 1) অনুপস্থিত। **Reflexive নয়।**
   - *Symmetric* বলে: **যদি** (a, b) ∈ S হয়, **তবে** (b, a) ∈ S। S-এ কোনো (a, b)-ই নেই, তাই শর্তটি কখনো ভাঙে না। **Symmetric।**
   - *Transitive* বলে: **যদি** (a, b) ∈ S ও (b, c) ∈ S হয়, **তবে** (a, c) ∈ S। এখানেও শর্ত ভাঙার মতো কোনো জোড় নেই। **Transitive।**

   যে "যদি … তবে …" নিয়মের "যদি" অংশটি কখনো সত্য হয় না, তাকে বলে *vacuously true* বা শূন্যগতভাবে সত্য।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) "reflexive-ও নয়, symmetric-ও নয়" — ভুল, কারণ এটি symmetric **হয়**।
   - (b) "symmetric ও reflexive" — ভুল, কারণ এটি reflexive **নয়**।
   - (c) "transitive ও reflexive" — একই কারণে ভুল।

   **পরীক্ষার জন্য মনে রাখুন:**

   | ধর্ম | ফাঁকা নয় এমন সেটের ওপর ফাঁকা relation |
   |---|---|
   | Reflexive | না |
   | Irreflexive | হ্যাঁ |
   | Symmetric | হ্যাঁ |
   | Antisymmetric | হ্যাঁ |
   | Asymmetric | হ্যাঁ |
   | Transitive | হ্যাঁ |

   - ফাঁকা সেটের ওপর ফাঁকা relation reflexive-ও (যাচাই করার মতো কিছুই নেই), তাই সেটি একটি equivalence relation।
   - প্রশ্নটি GATE CS 2002-এর 42 নম্বর প্রশ্ন (উত্তর D)।

   </blockquote>
   </details>

9. **What is the cardinality of the set of integers X defined below? X = |n| 1 ≤ n ≤ 123, n is not divisible by 2, 3 or 51** *[nipu bhai mcq 658]*  
   (a) 28  
   (b) 33  
   (c) 37  
   (d) 44

   answer: b — 33  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 33।** 1 থেকে 123-এর মধ্যে 2, 3 বা 5 দিয়ে বিভাজ্য সংখ্যা 90টি (inclusion–exclusion নীতি দিয়ে)। তাই এদের কোনোটি দিয়েই বিভাজ্য নয় এমন সংখ্যা 123 − 90 = 33টি।

   (শেষে ছাপা "51" আসলে "5}"-এর ছাপার ভুল। সেটটি হলো X = {n : 1 ≤ n ≤ 123, n, 2, 3 বা 5 দিয়ে বিভাজ্য নয়}।)

   **কেন এটিই সঠিক:**

   *অন্তর্ভুক্তি–বর্জন নীতি (inclusion–exclusion principle)* দিয়ে পরস্পর-ছেদী সেটের সংযোগ গোনা যায়, একই উপাদান দুবার না গুনে:

   |A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|

   ![Venn diagram of three overlapping sets A, B and C, labelling the regions A∩B, A∩C, B∩C and the centre A∩B∩C](images/math-inclusion-exclusion-three-sets-venn.png)
   *চিত্র: তিনটি পরস্পর-ছেদী সেট — জোড়ায় জোড়ায় ছেদ অংশগুলো বাদ দেওয়া হয়, আর মাঝের অংশটি আবার যোগ করা হয়। উৎস: Wikimedia Commons।*

   ধরি A, B, C হলো 1…123-এর মধ্যে যথাক্রমে 2, 3, 5-এর গুণিতক। ⌊123/k⌋ (ভাগফলের পূর্ণসংখ্যা অংশ) ব্যবহার করি:

   | যা দিয়ে বিভাজ্য | সংখ্যা |
   |---|---|
   | 2 | ⌊123/2⌋ = 61 |
   | 3 | ⌊123/3⌋ = 41 |
   | 5 | ⌊123/5⌋ = 24 |
   | 6 (2 ও 3) | ⌊123/6⌋ = 20 |
   | 10 (2 ও 5) | ⌊123/10⌋ = 12 |
   | 15 (3 ও 5) | ⌊123/15⌋ = 8 |
   | 30 (2, 3 ও 5) | ⌊123/30⌋ = 4 |

   ধাপ ১: |A ∪ B ∪ C| = 61 + 41 + 24 − 20 − 12 − 8 + 4 = 90।

   ধাপ ২: কোনোটি দিয়েই বিভাজ্য নয় = 123 − 90 = **33**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (c) 37 আসে শেষ ধাপটি (30-এর 4টি গুণিতক যোগ করা) ভুলে গেলে: 123 − 126 + 40 = 37।
   - (a) 28 ও (d) 44 আসে অন্য ধরনের গণনার ভুল থেকে। 1…123 সরাসরি গুনলেও ঠিক 33 পাওয়া যায়।

   **পরীক্ষার জন্য মনে রাখুন:**

   - দুটি সেটের জন্য: |A ∪ B| = |A| + |B| − |A ∩ B|।
   - "a ও b দুটো দিয়েই বিভাজ্য" (a, b সহমৌলিক হলে) = a × b দিয়ে বিভাজ্য; সাধারণভাবে ল.সা.গু. (LCM) নিতে হয়।
   - কোনোটিই নয় এমন সংখ্যা = মোট − |A ∪ B ∪ C|।
   - Euler-এর totient ফাংশনও একই ধারণা ব্যবহার করে: φ(30) = 30 × (1 − 1/2)(1 − 1/3)(1 − 1/5) = 8।
   - দ্রুত যাচাই: পরপর প্রতি 30টি সংখ্যার মধ্যে 8টি 30-এর সঙ্গে সহমৌলিক। তাই 1…120-এ 4 × 8 = 32টি, আর 121 (= 11²) আরও একটি যোগ করে — মোট 33।

   </blockquote>
   </details>

10. **Let S be a set of n elements. The number of ordered pairs in the largest and the smallest equivalence relations on Sare** *[nipu bhai mcq 658]*  
   (a) n and n  
   (b) n² and n  
   (c) n² and 0  
   (d) n and 1

   answer: b — n² and n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) n² and n।** সবচেয়ে বড় equivalence relation হলো S × S, যেখানে n²টি ক্রমজোড়; সবচেয়ে ছোটটি হলো identity relation {(a, a)}, যেখানে nটি ক্রমজোড়।

   **কেন এটিই সঠিক:**

   *Equivalence relation*-কে অবশ্যই reflexive, symmetric ও transitive হতে হয়।

   - **সবচেয়ে বড়:** S × S-এ সম্ভাব্য সব ক্রমজোড় আছে। এটি reflexive, symmetric ও transitive, আর এর চেয়ে বড় কিছু হতে পারে না। এতে n × n = **n²**টি জোড়। সব উপাদান একটিমাত্র class-এ পড়ে।
   - **সবচেয়ে ছোট:** Reflexive হওয়ার শর্তে প্রত্যেক (a, a) থাকতেই হবে, তাই অন্তত nটি জোড় লাগে। Identity relation {(a, a) : a ∈ S}-এ ঠিক এই nটি জোড়, আর এটি symmetric ও transitive-ও। তাই সবচেয়ে ছোটটিতে **n**টি জোড়। প্রতিটি উপাদান নিজের আলাদা class-এ থাকে।

   উদাহরণ S = {1, 2, 3}: সবচেয়ে বড়টিতে 9টি জোড়, সবচেয়ে ছোটটি {(1,1), (2,2), (3,3)}, যেখানে 3টি জোড়।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) n ও n — সবচেয়ে বড়টিতে n² জোড়, n নয়।
   - (c) n² ও 0 — ফাঁকা relation (0 জোড়) reflexive নয়, তাই এটি equivalence relation-ই নয়।
   - (d) n ও 1 — n > 1 হলে একটি মাত্র জোড় দিয়ে relation reflexive হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন:**

   - প্রতিটি equivalence relation identity relation-কে ধারণ করে এবং নিজে S × S-এর ভেতরে থাকে। তাই এর আকার n থেকে n²-এর মধ্যে।
   - Equivalence relation ↔ S-এর partition। এদের সংখ্যা = Bell সংখ্যা (B₁ = 1, B₂ = 2, B₃ = 5, B₄ = 15)।
   - Equivalence class-গুলো পরস্পর নিশ্ছেদ (disjoint), আর এদের সংযোগ হলো S।
   - প্রশ্নটি GATE CS 2007-এর প্রশ্ন।

   </blockquote>
   </details>

11. **If set A and B have 3 and 4 elements respectively then the number of subsets of set (A X B) is?** *[nipu bhai mcq 661]*  
   (a) 1024  
   (b) 2048  
   (c) 512  
   (d) 4096

   answer: d — 4096  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 4096।** A × B-তে 3 × 4 = 12টি ক্রমজোড়, আর 12 উপাদানের সেটের উপসেট 2¹² = 4096টি।

   **কেন এটিই সঠিক:**

   ধাপ ১: *কার্তেসীয় গুণজ (Cartesian product)* A × B হলো এমন সব ক্রমজোড় (a, b)-এর সেট, যেখানে a ∈ A এবং b ∈ B। তাই |A × B| = |A| × |B| = 3 × 4 = 12।

   ধাপ ২: 12টি জোড়ের প্রতিটি কোনো উপসেটে হয় থাকবে, নয়তো থাকবে না — প্রত্যেকের 2টি পছন্দ। তাই উপসেটের সংখ্যা 2¹²।

   ধাপ ৩: 2¹² = 2¹⁰ × 2² = 1024 × 4 = **4096**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 1024 = 2¹⁰ (এর জন্য 10টি উপাদান লাগত)।
   - (b) 2048 = 2¹¹ (এর জন্য 11টি উপাদান লাগত)।
   - (c) 512 = 2⁹ (এর জন্য 9টি উপাদান লাগত, যেমন 3 × 3)।

   **পরীক্ষার জন্য মনে রাখুন:**

   - |A × B| = |A| × |B|; সাধারণভাবে A × B ≠ B × A, তবে দুটির আকার সমান।
   - m উপাদানের সেটের উপসেট = 2ᵐ; প্রকৃত উপসেট = 2ᵐ − 1।
   - A থেকে B-তে relation-এর সংখ্যা = A × B-এর উপসেটের সংখ্যা = 2^(|A||B|)। তাই এই প্রশ্নটি আসলে জিজ্ঞেস করছে "A থেকে B-তে কয়টি relation?" — উত্তর 4096।
   - A থেকে B-তে ফাংশনের সংখ্যা = |B|^|A| = 4³ = 64।
   - 2-এর যে ঘাতগুলো মুখস্থ রাখা দরকার: 2⁸ = 256, 2⁹ = 512, 2¹⁰ = 1024, 2¹¹ = 2048, 2¹² = 4096।

   </blockquote>
   </details>

## Permutation, Combination & Probability (11)

1. **If a task can be done in m ways and another independent task can be done in n ways, how many total ways can both tasks be done?** *[nipu bhai mcq 660]*  
   (a) m + n  
   (b) m × n  
   (c) m – n  
   (d) m ÷ n

   answer: b — m × n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) m × n।** *গুণন নীতি (multiplication principle)* অনুযায়ী, একটি কাজ m উপায়ে এবং আরেকটি স্বাধীন কাজ n উপায়ে করা গেলে দুটো কাজ (একটির পর আরেকটি) একসঙ্গে করা যায় m × n উপায়ে।

   **কেন এটিই সঠিক:**

   প্রথম কাজের m উপায়ের প্রতিটির জন্য দ্বিতীয় কাজটি n উপায়ে করা যায়। অর্থাৎ প্রথম কাজের প্রতিটি পছন্দ দ্বিতীয় কাজের প্রতিটি পছন্দের সঙ্গে জোড়া লাগে, ফলে মোট m × n রকম।

   উদাহরণ: তোমার 3টি শার্ট আর 4টি প্যান্ট আছে। একটি শার্ট **এবং** একটি প্যান্ট বেছে নিলে পোশাকের সমন্বয় হয় 3 × 4 = 12 রকম।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) m + n হলো *যোগ নীতি (addition principle)*। এটি খাটে যখন দুটির **যেকোনো একটি** কাজ করা হয়, দুটো একসঙ্গে নয়। উদাহরণ: 3টি শার্ট **অথবা** 4টি প্যান্ট থেকে একটি জিনিস বাছাই: 3 + 4 = 7 উপায়।
   - (c) m − n ও (d) m ÷ n — এগুলো গণনার কোনো নিয়ম নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | নিয়ম | মূল শব্দ | সূত্র |
   |---|---|---|
   | গুণন নীতি (Multiplication principle) | AND (দুটো কাজই) | m × n |
   | যোগ নীতি (Addition principle) | OR (যেকোনো একটি কাজ, পরস্পর-ছেদী নয়) | m + n |
   | বিন্যাস (Permutation) — ক্রম গুরুত্বপূর্ণ | n থেকে r টি সাজানো | ⁿPᵣ = n!/(n − r)! |
   | সমাবেশ (Combination) — ক্রম গুরুত্বপূর্ণ নয় | n থেকে r টি বাছাই | ⁿCᵣ = n!/(r!(n − r)!) |
   | পুনরাবৃত্তিসহ (ক্রম গুরুত্বপূর্ণ) | r টি ঘর, প্রতিটিতে n টি পছন্দ | nʳ |

   </blockquote>
   </details>

2. **How many 3-letter words (no meaning needed) can be formed from the letters A, B, C if repetition is allowed?** *[nipu bhai mcq 660]*  
   (a) 6  
   (b) 9  
   (c) 27  
   (d) 3

   answer: c — 27  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 27।** তিনটি ঘরের প্রতিটিতে A, B, C — এই 3টি অক্ষরের যেকোনোটি বসানো যায় (পুনরাবৃত্তি চলবে), তাই মোট শব্দ 3 × 3 × 3 = 3³ = 27টি।

   **কেন এটিই সঠিক:**

   ধাপ ১: প্রথম অক্ষর A, B বা C হতে পারে → 3 ভাবে।

   ধাপ ২: দ্বিতীয় অক্ষর — একই অক্ষর আবার নেওয়া যাবে, তাই এখানেও 3 ভাবে।

   ধাপ ৩: তৃতীয় অক্ষর — আবারও 3 ভাবে।

   গুণন নীতি (multiplication principle) অনুযায়ী মোট 3 × 3 × 3 = **27**। AAA, ABA, CCB — এরকম সব শব্দই গণনায় আসবে।

   সাধারণ নিয়ম: n টি জিনিস থেকে r টি ঘর পূরণ করতে হলে, আর পুনরাবৃত্তি চললে, মোট সাজানোর উপায় **nʳ**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 6 = 3! — এটি পুনরাবৃত্তি **ছাড়া** শব্দের সংখ্যা (ABC, ACB, BAC, BCA, CAB, CBA)।
   - (b) 9 = 3² — পুনরাবৃত্তিসহ 2 অক্ষরের শব্দ হলে এই উত্তর আসত।
   - (d) 3 — শুধু তিন অক্ষরই একই এমন শব্দ গুনলে (AAA, BBB, CCC) এটি আসে।

   **পরীক্ষার জন্য মনে রাখুন:**

   | n টি জিনিস থেকে r টি সাজানো | সংখ্যা |
   |---|---|
   | পুনরাবৃত্তিসহ | nʳ |
   | পুনরাবৃত্তি ছাড়া | ⁿPᵣ = n!/(n − r)! |
   | n টির সবগুলো, পুনরাবৃত্তি ছাড়া | n! |

   - A, B, C দিয়ে 3 অক্ষরের শব্দ: পুনরাবৃত্তিসহ 27টি, পুনরাবৃত্তি ছাড়া 6টি।
   - 0–9 অঙ্ক দিয়ে 4 অঙ্কের PIN (পুনরাবৃত্তিসহ): 10⁴ = 10,000টি।

   </blockquote>
   </details>

3. **How many 3-digit numbers can be formed using digits 1 to 5 without repetition?** *[nipu bhai mcq 660]*  
   (a) 60  
   (b) 125  
   (c) 20  
   (d) 10

   answer: a — 60  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 60।** শতকের ঘরে 5টি অঙ্কের যেকোনোটি বসতে পারে, দশকের ঘরে বাকি 4টির একটি, আর এককের ঘরে বাকি 3টির একটি — তাই 5 × 4 × 3 = 60।

   **কেন এটিই সঠিক:**

   হাতে আছে 1, 2, 3, 4, 5 — এই পাঁচটি অঙ্ক। পুনরাবৃত্তি চলবে না, আর তালিকায় 0 নেই, তাই প্রথম ঘরে 0 বসে যাওয়ার ঝামেলাও নেই।

   - ধাপ ১: শতকের ঘর: 5 ভাবে।
   - ধাপ ২: দশকের ঘর: 4 ভাবে (আগে ব্যবহার করা অঙ্কটি বাদ)।
   - ধাপ ৩: এককের ঘর: 3 ভাবে।

   মোট = 5 × 4 × 3 = **60**। এটিই বিন্যাস (permutation) ⁵P₃ = 5!/(5 − 3)! = 120/2 = 60।

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) 125 = 5³ — পুনরাবৃত্তি **চললে** এই সংখ্যা আসত।
   - (c) 20 = ⁵P₂ — এটি পুনরাবৃত্তি ছাড়া 2 অঙ্কের সংখ্যার হিসাব।
   - (d) 10 = ⁵C₃ — ক্রম না ধরে শুধু 3টি অঙ্ক **বাছাই** করার উপায়। প্রতিটি বাছাইকে 3! = 6 ভাবে সাজানো যায়, তাই 10 × 6 = 60।

   **পরীক্ষার জন্য মনে রাখুন:**

   - ⁿPᵣ = ⁿCᵣ × r! (বিন্যাস = সমাবেশ × সাজানোর উপায়)।
   - অঙ্কের মধ্যে 0 থাকলে প্রথম ঘরে 0 বসানো যাবে না। যেমন 0–9 দিয়ে পুনরাবৃত্তি ছাড়া 3 অঙ্কের সংখ্যা = 9 × 9 × 8 = 648টি।
   - 1–5 দিয়ে পুনরাবৃত্তিসহ: 5³ = 125টি।
   - এই 60টির মধ্যে জোড় সংখ্যা কয়টি? এককের ঘরে 2 বা 4 বসবে (2 ভাবে), বাকি দুই ঘর 4 × 3 ভাবে: 2 × 4 × 3 = 24টি।

   </blockquote>
   </details>

4. **Let A and B be any two arbitrary events, then, which one of the following is true?** *[nipu bhai mcq 659]*  
   (a) P(A ∩ B) = P(A) P(B)  
   (b) P(A ∪ B) = P(A) + P(B)  
   (c) P(A|B) = P(A ∩n B)/P(B)  
   (d) P(A ∪ B) < RP(A) + P(B)

   answer: c — P(A|B) = P(A ∩n B)/P(B)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) P(A|B) = P(A ∩n B)/P(B)।** এটি শর্তসাপেক্ষ সম্ভাবনার (conditional probability) সংজ্ঞা, তাই P(B) > 0 হলে যেকোনো দুটি ঘটনা A ও B-র জন্যই এটি সত্য। (অপশনে ছাপা "∩n" আসলে মুদ্রণ ভুল; হবে ∩, অর্থাৎ P(A|B) = P(A ∩ B)/P(B)।)

   **কেন এটিই সঠিক:**

   P(A|B) মানে "B ঘটে গেছে — এটা জানার পর A ঘটার সম্ভাবনা"। B ঘটেছে জানলে পুরো নমুনা ক্ষেত্র (sample space) ছোট হয়ে শুধু B-তে নেমে আসে। B-র ভেতরে যে অংশটুকু A-তেও পড়ে, শুধু সেটুকুই আমাদের কাজের। তাই দুটির সাধারণ অংশের সম্ভাবনা P(A ∩ B)-কে P(B) দিয়ে ভাগ করি। এটি একটি সংজ্ঞা, তাই A ও B নিয়ে আলাদা কোনো শর্ত লাগে না।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) P(A ∩ B) = P(A)P(B) — শুধু তখনই সত্য যখন A ও B স্বাধীন (independent), অর্থাৎ একটি অন্যটিকে প্রভাবিত করে না। যেকোনো দুটি ঘটনার জন্য নয়।
   - (b) P(A ∪ B) = P(A) + P(B) — শুধু তখনই সত্য যখন A ও B পরস্পর বর্জনশীল (mutually exclusive), অর্থাৎ একসাথে ঘটতে পারে না, তাই P(A ∩ B) = 0।
   - (d) সাধারণভাবে P(A ∪ B) ≤ P(A) + P(B)। সমান হওয়াও সম্ভব (পরস্পর বর্জনশীল ঘটনায়), তাই "সবসময় ছোট" কথাটি সত্য নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | নিয়ম | সূত্র | কখন খাটে |
   |---|---|---|
   | যোগের নিয়ম (addition rule) | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) | সবসময় |
   | পরস্পর বর্জনশীল | P(A ∪ B) = P(A) + P(B) | P(A ∩ B) = 0 হলে |
   | স্বাধীন ঘটনা | P(A ∩ B) = P(A)·P(B) | A, B স্বাধীন হলে |
   | শর্তসাপেক্ষ | P(A\|B) = P(A ∩ B)/P(B) | P(B) > 0 হলে |
   | গুণের নিয়ম (multiplication rule) | P(A ∩ B) = P(B)·P(A\|B) | সবসময় |
   | Bayes' theorem | P(A\|B) = P(B\|A)·P(A)/P(B) | P(B) > 0 হলে |

   - A ও B স্বাধীন হলে P(A|B) = P(A)।
   - সাধারণভাবে P(A|B) ≠ P(B|A)।

   </blockquote>
   </details>

5. **A bag contains 10 white balls and 15 black balls. Two balls are drawn in succession. The probability that one of them is black and the other is white is** *[nipu bhai mcq 659]*  
   (a) 2/3  
   (b) 4/5  
   (c) 1/2  
   (d) 1/3

   answer: c — 1/2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 1/2।** একটির পর একটি বল তোলা (প্রথমটি ফেরত না রেখে) আর 25টি থেকে একসাথে 2টি বাছাই করা একই কথা। অনুকূল উপায় 10 × 15 = 150, মোট উপায় C(25, 2) = 300, তাই সম্ভাবনা 150/300 = 1/2।

   **ধাপে ধাপে সমাধান:**

   মোট বল = 10টি সাদা + 15টি কালো = 25টি।

   পদ্ধতি ১ (সমাবেশ বা combination দিয়ে):

   - 2টি বল তোলার মোট উপায়: C(25, 2) = (25 × 24)/2 = 300।
   - 1টি সাদা ও 1টি কালো তোলার উপায়: C(10, 1) × C(15, 1) = 10 × 15 = 150।
   - P = 150/300 = **1/2**।

   পদ্ধতি ২ (একটি একটি করে, ফেরত না রেখে): আগে সাদা পরে কালো, অথবা আগে কালো পরে সাদা — দুই রকমই হতে পারে।

   - P(আগে সাদা, পরে কালো) = 10/25 × 15/24 = 150/600
   - P(আগে কালো, পরে সাদা) = 15/25 × 10/24 = 150/600
   - যোগফল = 300/600 = **1/2**।

   দুই পদ্ধতিতেই একই উত্তর।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 2/3, (b) 4/5 ও (d) 1/3 — কোনো সঠিক গণনা থেকেই এগুলো আসে না। খেয়াল করুন, বল ফেরত রেখে (with replacement) তুললে উত্তর হতো 2 × 10/25 × 15/25 = 12/25, সেটিও অপশনে নেই। তাই প্রশ্নে ফেরত না রেখে তোলার কথাই বোঝানো হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন:**

   - "একটির পর একটি" বা "একসাথে" — ফেরত না রেখে তুললে দুটোর উত্তর একই, দল বাছাইয়ের মতো C(n, r) ব্যবহার করুন।
   - P(দুটিই সাদা) = C(10,2)/C(25,2) = 45/300 = 3/20।
   - P(দুটিই কালো) = C(15,2)/C(25,2) = 105/300 = 7/20।
   - যাচাই: 3/20 + 7/20 + 1/2 = 1। তিনটি ক্ষেত্র (সাদা-সাদা, কালো-কালো, একটি করে) মিলে সব সম্ভাবনা ঢেকে দেয়।
   - ফেরত রেখে তুললে প্রতিটি তোলা স্বাধীন — আলাদা আলাদা সম্ভাবনা গুণ করুন।

   </blockquote>
   </details>

6. **Two dice are thrown simultaneously. The probability that at least one of them will have 6 facing up is** *[nipu bhai mcq 659]*  
   (a) 1/36  
   (b) 1/3  
   (c) 25/36  
   (d) 11/36

   answer: d — 11/36  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 11/36।** পূরক (complement) দিয়ে করলে সহজ: P(অন্তত একটি 6) = 1 − P(কোনোটিতেই 6 নেই) = 1 − (5/6 × 5/6) = 1 − 25/36 = 11/36।

   **কেন এটিই সঠিক:**

   দুটি ছক্কা একসাথে ছুড়লে 6 × 6 = 36টি সমান সম্ভাব্য ফলাফল হয়। "অন্তত একটি 6" মানে একটিতে 6, বা অন্যটিতে 6, বা দুটিতেই 6। সরাসরি গুনতে গেলে ভুল হওয়ার সুযোগ বেশি, তাই পূরক নিয়ম (complement rule) ব্যবহার করি: P(ঘটনা) = 1 − P(ঘটনাটি না ঘটা)।

   - একটি ছক্কায় 6 না পড়ার সম্ভাবনা 5/6।
   - দুটি ছক্কা স্বাধীন, তাই P(কোনোটিতেই 6 নেই) = 5/6 × 5/6 = 25/36।
   - P(অন্তত একটি 6) = 1 − 25/36 = **11/36**।

   সরাসরি যাচাই: প্রথম ছক্কায় 6 — (6,1)…(6,6) মোট 6টি; দ্বিতীয়টিতে 6 কিন্তু প্রথমটিতে নয় — (1,6)…(5,6) আরও 5টি। মোট 36টির মধ্যে 11টি।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 1/36 — **দুটিতেই** 6 পড়ার সম্ভাবনা, অর্থাৎ শুধু (6,6)।
   - (b) 1/3 = 12/36 — এখানে (6,6) দুইবার গোনা হয়েছে (6 + 6 = 12)।
   - (c) 25/36 — **একটিতেও** 6 না পড়ার সম্ভাবনা।

   **পরীক্ষার জন্য মনে রাখুন:**

   | দুটি ছক্কার প্রশ্ন | উত্তর |
   |---|---|
   | মোট ফলাফল | 36 |
   | দুটিতেই 6 | 1/36 |
   | অন্তত একটি 6 | 11/36 |
   | কোনোটিতেই 6 নেই | 25/36 |
   | দুটিতে একই সংখ্যা (doublet) | 6/36 = 1/6 |
   | যোগফল 7 (সবচেয়ে সম্ভাব্য যোগফল) | 6/36 = 1/6 |
   | যোগফল 2 বা যোগফল 12 | প্রতিটি 1/36 |

   - "অন্তত একটি" ধরনের প্রশ্নে প্রায় সবসময় 1 − P(একটিও না) সবচেয়ে দ্রুত।

   </blockquote>
   </details>

7. **The probability that top and bottom cards of a randomly shuffled deck are both aces is** *[nipu bhai mcq 659]*  
   (a) 4/52 × 4/52  
   (b) 4/52 × 3/52  
   (c) 4/52 × 3/51  
   (d) 4/52 × 4/51

   answer: c — 4/52 × 3/51  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 4/52 × 3/51।** উপরের কার্ডটি টেক্কা (ace) হওয়ার সম্ভাবনা 4/52। তারপর বাকি 51টি কার্ডে টেক্কা থাকে মাত্র 3টি, তাই নিচের কার্ডটি টেক্কা হওয়ার সম্ভাবনা 3/51।

   **কেন এটিই সঠিক:**

   শাফল করা তাস মানে 52টি কার্ডের একটি এলোমেলো বিন্যাস। উপরের ও নিচের কার্ড দুটি আলাদা কার্ড, তাই এরা ফেরত না রেখে (without replacement) তোলা দুটি কার্ডের মতোই আচরণ করে। দ্বিতীয় ঘটনা প্রথমটির ওপর নির্ভরশীল, তাই নির্ভরশীল ঘটনার গুণের নিয়ম খাটাই:

   P(উপরে টেক্কা ও নিচে টেক্কা) = P(উপরে টেক্কা) × P(নিচে টেক্কা | উপরে টেক্কা) = 4/52 × 3/51 = 12/2652 = **1/221**।

   অন্যভাবে: দুই অবস্থানের জন্য 52টি থেকে 2টি কার্ড বাছাই। দুটিই টেক্কা হওয়ার উপায় C(4, 2) = 6, মোট উপায় C(52, 2) = 1326। 6/1326 = 1/221 — একই উত্তর।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 4/52 × 4/52 — যেন প্রথম টেক্কাটি আবার তাসে ফেরত রাখা হয়েছে (with replacement)। কিন্তু একই কার্ড উপরে ও নিচে দুই জায়গায় থাকতে পারে না।
   - (b) 4/52 × 3/52 — টেক্কা একটি কমানো হয়েছে, কিন্তু মোট কার্ড যে 51টি বাকি, তা ভুলে গেছে।
   - (d) 4/52 × 4/51 — একটি টেক্কা উপরে চলে গেলেও এখানে 4টি টেক্কাই ধরা হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন:**

   - এক প্যাকেট তাস: 52টি কার্ড, 4টি স্যুট (2টি লাল, 2টি কালো), প্রতি স্যুটে 13টি কার্ড, 4টি টেক্কা, 12টি ছবির কার্ড (J, Q, K)।
   - P(একটি কার্ড টেক্কা) = 4/52 = 1/13।
   - P(দুটি কার্ডই টেক্কা, ফেরত না রেখে) = 1/221।
   - P(দুটি কার্ডই টেক্কা, ফেরত রেখে) = (1/13)² = 1/169।
   - P(ছবির কার্ড) = 12/52 = 3/13।
   - ফেরত না রেখে তুললে প্রতিবার "অনুকূল" সংখ্যা ও মোট সংখ্যা — দুটোই 1 করে কমান।

   </blockquote>
   </details>

8. **E, and E, are events in a probability space satisfying the following constraints:** *[nipu bhai mcq 659]*  
   - Pr(E₁) = Pr(E₂)
   - Pr(E₁ ∪ E₂) = 1
   - E₁ and E₂ are independent
   The value of Pr(E,), the probability of the event E₁ is

   (a) 0  
   (b) 1/4  
   (c) 1/2  
   (d) 1

   answer: d — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 1।** ধরি Pr(E₁) = Pr(E₂) = p। স্বাধীন বলে Pr(E₁ ∩ E₂) = p², তাই p + p − p² = 1, অর্থাৎ (p − 1)² = 0, তাই p = 1। (এটি GATE CSE 2000-এর প্রশ্ন; প্রশ্নে লেখা "E," আসলে E₁, E₂-এর মুদ্রণ ভুল।)

   **ধাপে ধাপে সমাধান:**

   ধাপ ১: যেকোনো দুটি ঘটনার জন্য যোগের নিয়ম:
   Pr(E₁ ∪ E₂) = Pr(E₁) + Pr(E₂) − Pr(E₁ ∩ E₂)।

   ধাপ ২: E₁ ও E₂ স্বাধীন (independent), তাই Pr(E₁ ∩ E₂) = Pr(E₁) × Pr(E₂) = p × p = p²।

   ধাপ ৩: দেওয়া মানগুলো বসাই: 1 = p + p − p², অর্থাৎ p² − 2p + 1 = 0।

   ধাপ ৪: উৎপাদকে ভাঙি: (p − 1)² = 0, তাই p = **1**।

   যাচাই: p = 1 হলে Pr(E₁ ∪ E₂) = 1 + 1 − 1 = 1। মিলে গেছে।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 0: তাহলে Pr(E₁ ∪ E₂) = 0 + 0 − 0 = 0, 1 নয়।
   - (b) 1/4: 1/4 + 1/4 − 1/16 = 7/16, 1 নয়।
   - (c) 1/2: 1/2 + 1/2 − 1/4 = 3/4, 1 নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   - স্বাধীন ঘটনা: Pr(A ∩ B) = Pr(A)·Pr(B)। পরস্পর বর্জনশীল ঘটনা: Pr(A ∩ B) = 0।
   - শূন্য নয় এমন সম্ভাবনার দুটি ঘটনা একই সাথে স্বাধীন ও পরস্পর বর্জনশীল হতে পারে না।
   - A ও B স্বাধীন হলে A ও B′ (B-র পূরক), A′ ও B, এবং A′ ও B′ — এরাও স্বাধীন।
   - স্বাধীন ঘটনার জন্য: Pr(A ∪ B) = 1 − Pr(A′)·Pr(B′)। এখানে 1 − (1 − p)² = 1, যা থেকেও p = 1 আসে।

   </blockquote>
   </details>

9. **In how many ways can you choose 2 shirts from 5 shirts?** *[nipu bhai mcq 660]*  
   (a) 10  
   (b) 25  
   (c) 5  
   (d) 20

   answer: a — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 10।** 2টি শার্ট বেছে নেওয়া মানে বাছাই — এখানে ক্রমের কোনো গুরুত্ব নেই। তাই সমাবেশ (combination) ব্যবহার করি: C(5, 2) = 10।

   **কেন এটিই সঠিক:**

   n টি জিনিস থেকে r টি বেছে নেওয়ার উপায় যখন ক্রম গুরুত্বপূর্ণ নয়, তখন তা গুনতে সমাবেশ ব্যবহার হয়। আগে শার্ট A পরে শার্ট B নেওয়া, আর আগে B পরে A নেওয়া — একই বাছাই।

   C(n, r) = n! / (r! × (n − r)!)

   C(5, 2) = 5! / (2! × 3!) = (5 × 4) / (2 × 1) = 20 / 2 = **10**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) 25 = 5 × 5 — এখানে একই শার্ট দুবার নেওয়া চলছে, আবার ক্রমও গোনা হচ্ছে।
   - (c) 5 — মাত্র 1টি শার্ট বাছাইয়ের উপায়।
   - (d) 20 = P(5, 2) — এটি বিন্যাস (permutation)। এখানে প্রথম শার্ট, দ্বিতীয় শার্ট — এভাবে ক্রমসহ গোনা হয়, ফলে প্রতিটি জোড়া দুবার গোনা পড়ে।

   **পরীক্ষার জন্য মনে রাখুন:**

   | ধারণা | সূত্র | উদাহরণ (n = 5, r = 2) |
   |---|---|---|
   | বিন্যাস (ক্রম গুরুত্বপূর্ণ) | P(n, r) = n!/(n − r)! | 20 |
   | সমাবেশ (ক্রম গুরুত্বপূর্ণ নয়) | C(n, r) = n!/(r!(n − r)!) | 10 |
   | দুটির সম্পর্ক | P(n, r) = r! × C(n, r) | 20 = 2 × 10 |

   - C(n, r) = C(n, n − r), তাই C(5, 2) = C(5, 3) = 10।
   - C(n, 0) = C(n, n) = 1, এবং C(n, 1) = n।
   - চেনার কৌশল: "সাজানো", "ক্রম", "র‍্যাংক" (arrange, order, rank) → বিন্যাস; "বাছাই", "নির্বাচন", "কমিটি", "দল" (choose, select, committee, team) → সমাবেশ।

   </blockquote>
   </details>

10. **If in a bits string of {0,1}, of length 4, such that no two ones are together. Then the total number of such possible strings are?** *[nipu bhai mcq 661]*  
   (a) 1  
   (b) 5  
   (c) 7  
   (d) 4

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: কোনো অপশনই সঠিক নয় — আসল সংখ্যা 8।** বইয়ের উত্তর (c) 7-এ 0000 স্ট্রিংটি বাদ পড়েছে। এতে একটিও 1 নেই, তাই "পাশাপাশি দুটি 1 নেই" শর্তটি এটি অবশ্যই মানে।

   **ধাপে ধাপে সমাধান (সবগুলো লিখে দেখি):**

   4 দৈর্ঘ্যের bit string মোট 2⁴ = 16টি। এর মধ্যে যেগুলোতে কোথাও "11" নেই, শুধু সেগুলো রাখব।

   | কয়টি 1 আছে | বৈধ স্ট্রিং | সংখ্যা |
   |---|---|---|
   | 0 | 0000 | 1 |
   | 1 | 1000, 0100, 0010, 0001 | 4 |
   | 2 | 1010, 1001, 0101 | 3 |
   | 3 বা 4 | অসম্ভব (কোনো দুটি 1 পাশাপাশি পড়বেই) | 0 |
   | **মোট** | | **8** |

   **Fibonacci দিয়ে শর্টকাট:**

   ধরি a(n) = n দৈর্ঘ্যের বৈধ স্ট্রিংয়ের সংখ্যা। একটি বৈধ স্ট্রিং হয় 0 দিয়ে শেষ হয় (তার আগে n − 1 দৈর্ঘ্যের যেকোনো বৈধ স্ট্রিং), নয়তো "01" দিয়ে শেষ হয় (তার আগে n − 2 দৈর্ঘ্যের যেকোনো বৈধ স্ট্রিং)। তাই a(n) = a(n − 1) + a(n − 2), যেখানে a(1) = 2 এবং a(2) = 3। তাহলে a(3) = 5 এবং a(4) = 8। এগুলো Fibonacci সংখ্যা: a(n) = F(n + 2)।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 1 ও (d) 4 — অনেক কম।
   - (b) 5 — এটি 3 দৈর্ঘ্যের স্ট্রিংয়ের উত্তর, 4 দৈর্ঘ্যের নয়।
   - (c) 7 — শুধু 0000 বাদ দিলে এটি আসে, অর্থাৎ প্রশ্নে যদি "*অন্তত একটি* 1 থাকতে হবে" বলা থাকত। ছাপা প্রশ্নে এমন কিছু বলা নেই, তাই সঠিক সংখ্যা 8। পরীক্ষায় 8 অপশনে না থাকলে, এবং প্রশ্নকর্তা স্পষ্টতই "অন্তত একটি 1" বোঝাতে চাইলে, তখনই (c) বেছে নিন।

   **পরীক্ষার জন্য মনে রাখুন:**

   | দৈর্ঘ্য n | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|
   | পাশাপাশি দুটি 1 নেই এমন স্ট্রিং | 2 | 3 | 5 | 8 | 13 | 21 |

   - n দৈর্ঘ্যের মোট bit string = 2ⁿ।
   - n দৈর্ঘ্যে ঠিক k টি 1 আছে এমন স্ট্রিং = C(n, k)।
   - ঠিক k টি 1, কিন্তু কোনো দুটি পাশাপাশি নয় = C(n − k + 1, k)। n = 4, k = 2 হলে: C(3, 2) = 3।

   </blockquote>
   </details>

11. **Two unbiased coins are tossed. Probability of getting at least one Head?** *[nipu bhai mcq 764]*  
   (a) 1/4  
   (b) 1/2  
   (c) 3/4  
   (d) 1

   answer: c — 3/4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 3/4।** দুটি মুদ্রা ছুড়লে 4টি সমান সম্ভাব্য ফলাফল: HH, HT, TH, TT। এর মধ্যে 3টিতে (HH, HT, TH) অন্তত একটি Head আছে, তাই P = 3/4।

   **কেন এটিই সঠিক:**

   সম্ভাব্য সব ফলাফলের তালিকাকে বলে নমুনা ক্ষেত্র (sample space)। দুটি মুদ্রার ক্ষেত্রে এতে 2 × 2 = 4টি ফলাফল। শুধু TT-তে কোনো Head নেই।

   - সরাসরি গুনে: অনুকূল = 3, মোট = 4, তাই P = 3/4।
   - পূরক দিয়ে: P(অন্তত একটি H) = 1 − P(একটিও H নয়) = 1 − P(TT) = 1 − 1/4 = **3/4**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 1/4 — দুটিই Head পড়ার, বা একটিও Head না পড়ার সম্ভাবনা।
   - (b) 1/2 — ঠিক একটি Head পড়ার সম্ভাবনা (HT ও TH, 4টির মধ্যে 2টি)।
   - (d) 1 — মানে Head পড়া নিশ্চিত, কিন্তু TT-ও তো হতে পারে।

   **পরীক্ষার জন্য মনে রাখুন:**

   | কয়টি মুদ্রা | মোট ফলাফল | P(অন্তত একটি H) | P(ঠিক একটি H) | P(সবগুলো H) |
   |---|---|---|---|---|
   | 1 | 2 | 1/2 | 1/2 | 1/2 |
   | 2 | 4 | 3/4 | 2/4 = 1/2 | 1/4 |
   | 3 | 8 | 7/8 | 3/8 | 1/8 |
   | n | 2ⁿ | 1 − 1/2ⁿ | n/2ⁿ | 1/2ⁿ |

   - n বার ছুড়লে ঠিক k টি Head পড়ার সম্ভাবনা = C(n, k)/2ⁿ।

   </blockquote>
   </details>

## Basic Arithmetic (9)

1. **Find the value of (0.2 \* 0.2 \* 0.2).** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.8  
   (b) 0.08  
   (c) 0.008  
   (d) 0.0008

   answer: c — 0.008  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 0.008।** 0.2 × 0.2 × 0.2 = 0.008, কারণ 2 × 2 × 2 = 8, আর তিনটি সংখ্যায় দশমিকের পরে মোট 1 + 1 + 1 = 3টি অঙ্ক।

   **কেন এটিই সঠিক:**

   দশমিক সংখ্যা গুণ করার নিয়ম: প্রথমে দশমিক বিন্দু না ধরে সাধারণ সংখ্যার মতো গুণ করুন। তারপর সবগুলো সংখ্যায় দশমিকের পরে মোট কয়টি অঙ্ক আছে গুনুন, উত্তরে ঠিক ততগুলো ঘর রেখে দশমিক বসান।

   - 2 × 2 × 2 = 8।
   - প্রতিটি 0.2-তে দশমিকের পরে 1টি অঙ্ক, মোট 3টি।
   - 8-এ দশমিকের পরে 3 ঘর = 0.008।

   ভগ্নাংশে যাচাই: 0.2 = 1/5, তাই (1/5)³ = 1/125 = 0.008।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 0.8 — দশমিকের পরে মাত্র 1 ঘর ধরা হয়েছে।
   - (b) 0.08 — মাত্র 2 ঘর ধরা হয়েছে (এটি 0.2 × 0.4, 0.2³ নয়)।
   - (d) 0.0008 — 4 ঘর ধরা হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন:**

   - (0.1)² = 0.01, (0.1)³ = 0.001।
   - (0.2)² = 0.04, (0.3)² = 0.09, (0.3)³ = 0.027।
   - (0.5)² = 0.25, (0.5)³ = 0.125।
   - দশমিক সংখ্যার বর্গ করলে দশমিকের পরের ঘর দ্বিগুণ হয়, ঘন করলে তিনগুণ।

   </blockquote>
   </details>

2. **What is the LCM of 12, 18, and 24?** *[nipu bhai mcq clouditorg exam]*  
   (a) 36  
   (b) 48  
   (c) 72  
   (d) 96

   answer: c — 72  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 72।** 12, 18 ও 24 — তিনটি দিয়েই নিঃশেষে বিভাজ্য সবচেয়ে ছোট সংখ্যা 72: 72 ÷ 12 = 6, 72 ÷ 18 = 4, 72 ÷ 24 = 3।

   **কেন এটিই সঠিক (মৌলিক উৎপাদক পদ্ধতি):**

   ল.সা.গু. (LCM, Least Common Multiple) হলো সেই ক্ষুদ্রতম সংখ্যা, যা প্রদত্ত প্রতিটি সংখ্যার গুণিতক। প্রতিটি সংখ্যাকে মৌলিক উৎপাদকে ভাঙুন, তারপর প্রতিটি মৌলিক সংখ্যার **সর্বোচ্চ ঘাত** নিন।

   - 12 = 2² × 3
   - 18 = 2 × 3²
   - 24 = 2³ × 3

   সর্বোচ্চ ঘাত: 2³ ও 3²। ল.সা.গু. = 8 × 9 = **72**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 36: 36 ÷ 24 = 1.5, পূর্ণসংখ্যা নয়।
   - (b) 48: 48 ÷ 18 পূর্ণসংখ্যা নয়।
   - (d) 96: 96 ÷ 18 পূর্ণসংখ্যা নয়। (তাছাড়া কোনো সাধারণ গুণিতক হলেও সেটি *ক্ষুদ্রতম* হতো না।)

   **পরীক্ষার জন্য মনে রাখুন:**

   - গ.সা.গু. (HCF/GCD): সাধারণ মৌলিক উৎপাদকগুলোর **সর্বনিম্ন** ঘাত নিন। গ.সা.গু.(12, 18, 24) = 2 × 3 = 6।
   - শুধু **দুটি** সংখ্যার ক্ষেত্রে: ল.সা.গু. × গ.সা.গু. = সংখ্যা দুটির গুণফল। যেমন ল.সা.গু.(12, 18) × গ.সা.গু.(12, 18) = 36 × 6 = 216 = 12 × 18।
   - ল.সা.গু. সবসময় সবচেয়ে বড় সংখ্যাটির গুণিতক; গ.সা.গু. সবসময় সবচেয়ে ছোট সংখ্যাটিকে ভাগ করে।
   - ভগ্নাংশের ল.সা.গু. = লবগুলোর ল.সা.গু. / হরগুলোর গ.সা.গু.।

   </blockquote>
   </details>

3. **Which of the following is a prime number?** *[nipu bhai mcq clouditorg exam]*  
   (a) 51  
   (b) 87  
   (c) 91  
   (d) 97

   answer: d — 97  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 97।** 97-এর 1 ও 97 ছাড়া আর কোনো উৎপাদক নেই। বাকি তিনটি যৌগিক সংখ্যা: 51 = 3 × 17, 87 = 3 × 29, 91 = 7 × 13।

   **কেন এটিই সঠিক:**

   মৌলিক সংখ্যা (prime number) হলো 1-এর চেয়ে বড় এমন পূর্ণসংখ্যা, যার ঠিক দুটি উৎপাদক: 1 ও সংখ্যাটি নিজে। কোনো সংখ্যা n মৌলিক কি না দেখতে √n পর্যন্ত মৌলিক সংখ্যাগুলো দিয়ে ভাগ করে দেখলেই যথেষ্ট। 97-এর ক্ষেত্রে √97 ≈ 9.8, তাই 2, 3, 5 ও 7 দিয়ে দেখি:

   - 97 বিজোড় → 2 দিয়ে বিভাজ্য নয়।
   - অঙ্কগুলোর যোগফল 9 + 7 = 16 → 3 দিয়ে বিভাজ্য নয়।
   - শেষ অঙ্ক 0 বা 5 নয় → 5 দিয়ে বিভাজ্য নয়।
   - 7 × 13 = 91, 7 × 14 = 98 → 7 দিয়েও বিভাজ্য নয়।

   সুতরাং 97 মৌলিক।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 51: অঙ্কের যোগফল 6, তাই 3 দিয়ে বিভাজ্য → 51 = 3 × 17।
   - (b) 87: অঙ্কের যোগফল 15, তাই 3 দিয়ে বিভাজ্য → 87 = 3 × 29।
   - (c) 91: 91 = 7 × 13। দেখতে মৌলিক মনে হয় বলে এটি একটি পরিচিত ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন:**

   - 100 পর্যন্ত মৌলিক সংখ্যা: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97 — মোট **25টি**।
   - 2 একমাত্র জোড় মৌলিক সংখ্যা। 1 মৌলিকও নয়, যৌগিকও নয়।
   - যেগুলো দেখতে মৌলিক কিন্তু আসলে নয়: 51, 57 (3 × 19), 87, 91, 119 (7 × 17), 133 (7 × 19)।
   - অঙ্কগুলোর যোগফল 3 দিয়ে বিভাজ্য হলে সংখ্যাটিও 3 দিয়ে বিভাজ্য।

   </blockquote>
   </details>

4. **Solve: 5 + 5 / 5 \* 5 - 5** *[nipu bhai mcq clouditorg exam]*  
   (a) 0  
   (b) 5  
   (c) 25  
   (d) 10

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 5।** BODMAS নিয়মে যোগ-বিয়োগের আগে ভাগ ও গুণ করতে হয়: 5 + (5 ÷ 5) × 5 − 5 = 5 + 1 × 5 − 5 = 5 + 5 − 5 = 5।

   **ধাপে ধাপে সমাধান:**

   BODMAS (Brackets, Orders, Division, Multiplication, Addition, Subtraction) আমাদের বলে দেয় কোন কাজ আগে করতে হবে। ভাগ ও গুণের গুরুত্ব সমান, এগুলো **বাম থেকে ডানে** করতে হয়। যোগ ও বিয়োগেরও গুরুত্ব সমান, এগুলোও বাম থেকে ডানে।

   ধাপ ১: 5 ÷ 5 = 1 → রাশিটি হয় 5 + 1 × 5 − 5।

   ধাপ ২: 1 × 5 = 5 → রাশিটি হয় 5 + 5 − 5।

   ধাপ ৩: 5 + 5 = 10, তারপর 10 − 5 = **5**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 0 — কাজগুলো ভুল ক্রমে করলে এমন উত্তর আসে (যেমন আগে 5 × 5 − 5 করে ফেলা)। সঠিক নিয়মে 0 আসে না।
   - (c) 25 — শুরুর "5 +" আর শেষের "− 5" এলোমেলোভাবে বাদ দিলে এটি আসে।
   - (d) 10 — শেষের "− 5" ভুলে গেলে এটি আসে।

   **পরীক্ষার জন্য মনে রাখুন:**

   - BODMAS আর PEMDAS (Parentheses, Exponents, Multiplication/Division, Addition/Subtraction) একই নিয়ম, শুধু নাম আলাদা।
   - "গুণের আগে ভাগ" — এটি একটি ভুল ধারণা। দুটির গুরুত্ব সমান, বাম থেকে ডানে করতে হয়। যেমন 8 ÷ 2 × 4 = 4 × 4 = 16, 1 নয়।
   - বেশিরভাগ প্রোগ্রামিং ভাষাতেও (C, Java, Python) একই অগ্রাধিকার: `*`, `/`, `%` আগে, `+`, `-` পরে, বাম থেকে ডানে।

   </blockquote>
   </details>

5. **What is the square root of 0.0016?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.4  
   (b) 0.04  
   (c) 0.004  
   (d) 4

   answer: b — 0.04  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 0.04।** 0.04 × 0.04 = 0.0016, তাই √0.0016 = 0.04।

   **কেন এটিই সঠিক:**

   দশমিককে ভগ্নাংশে লিখি: 0.0016 = 16/10000। তাহলে

   √(16/10000) = √16 / √10000 = 4 / 100 = **0.04**।

   দশমিকের ঘরের নিয়ম: বর্গমূলের নিচের সংখ্যায় দশমিকের পরে 4টি অঙ্ক, বর্গমূলে থাকবে তার অর্ধেক, অর্থাৎ 2টি। √16 = 4, তাই দশমিকের পরে 2 ঘর রেখে পাই 0.04।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 0.4: 0.4 × 0.4 = 0.16, 0.0016 নয়।
   - (c) 0.004: 0.004 × 0.004 = 0.000016।
   - (d) 4: 4 × 4 = 16।

   **পরীক্ষার জন্য মনে রাখুন:**

   - এভাবে নির্ভুল বর্গমূল পেতে দশমিকের পরে **জোড়** সংখ্যক অঙ্ক থাকতে হবে (দরকার হলে একটি 0 বসান: 0.9 = 0.90)।
   - √0.01 = 0.1, √0.0001 = 0.01, √0.0016 = 0.04, √0.0081 = 0.09।
   - √0.16 = 0.4, √1.44 = 1.2, √0.000144 = 0.012।
   - দ্রুত যাচাই: উত্তরটির বর্গ করে দেখুন মূল সংখ্যা ফিরে আসে কি না।

   </blockquote>
   </details>

6. **How many minutes are there in 2/5 of an hour?** *[nipu bhai mcq clouditorg exam]*  
   (a) 12  
   (b) 20  
   (c) 24  
   (d) 30

   answer: c — 24  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 24।** 1 ঘণ্টা = 60 মিনিট, আর 60-এর 2/5 = (60 ÷ 5) × 2 = 12 × 2 = 24 মিনিট।

   **কেন এটিই সঠিক:**

   "কোনো রাশির ভগ্নাংশ অংশ" মানে ভগ্নাংশটিকে রাশিটি দিয়ে গুণ করা। আগে এক ঘণ্টার 1/5 বের করি (60 ÷ 5 = 12 মিনিট), তারপর এমন 2টি অংশ নিই (2 × 12 = 24 মিনিট)।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 12 — এটি ঘণ্টার মাত্র 1/5।
   - (b) 20 — এটি ঘণ্টার 1/3।
   - (d) 30 — এটি ঘণ্টার 1/2।

   **পরীক্ষার জন্য মনে রাখুন:**

   | ঘণ্টার ভগ্নাংশ | মিনিট |
   |---|---|
   | 1/4 | 15 |
   | 1/3 | 20 |
   | 2/5 | 24 |
   | 1/2 | 30 |
   | 3/4 | 45 |

   - 1 ঘণ্টা = 60 মিনিট = 3600 সেকেন্ড; 1 দিন = 1440 মিনিট = 86400 সেকেন্ড।
   - মিনিটকে ঘণ্টায় নিতে 60 দিয়ে ভাগ করুন: 24 মিনিট = 24/60 = 2/5 ঘণ্টা।

   </blockquote>
   </details>

7. **Which of the following is a prime number?** *[nipu bhai mcq 659]*  
   (a) 4  
   (b) 6  
   (c) 9  
   (d) 7

   answer: d — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 7।** 7-এর উৎপাদক ঠিক দুটি — 1 ও 7, তাই এটি মৌলিক। 4, 6 ও 9-এর উৎপাদক এর চেয়ে বেশি।

   **কেন এটিই সঠিক:**

   মৌলিক সংখ্যা (prime number) হলো 1-এর চেয়ে বড় এমন পূর্ণসংখ্যা, যাকে শুধু 1 ও সংখ্যাটি নিজে দিয়েই নিঃশেষে ভাগ করা যায়। যৌগিক সংখ্যা (composite number) হলো 1-এর চেয়ে বড় এমন সংখ্যা, যার অন্তত আরও একটি উৎপাদক আছে।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 4 = 2 × 2 → উৎপাদক 1, 2, 4। যৌগিক।
   - (b) 6 = 2 × 3 → উৎপাদক 1, 2, 3, 6। যৌগিক।
   - (c) 9 = 3 × 3 → উৎপাদক 1, 3, 9। যৌগিক। (বিজোড় হলেই কোনো সংখ্যা মৌলিক হয় না।)

   **পরীক্ষার জন্য মনে রাখুন:**

   - 20-এর নিচে মৌলিক সংখ্যা: 2, 3, 5, 7, 11, 13, 17, 19 (মোট 8টি)।
   - 1 মৌলিকও নয়, যৌগিকও নয়। 2 সবচেয়ে ছোট এবং একমাত্র জোড় মৌলিক সংখ্যা।
   - সহমৌলিক (co-prime বা relatively prime) সংখ্যার গ.সা.গু. = 1, যেমন 8 ও 9 — যদিও এদের কোনোটিই মৌলিক নয়।
   - যমজ মৌলিক (twin primes) — যাদের পার্থক্য 2: (3, 5), (5, 7), (11, 13), (17, 19)।
   - 100-এর নিচে মৌলিক সংখ্যা মোট 25টি।

   </blockquote>
   </details>

8. **What is Euler's Totient Function φ(9)?** *[nipu bhai mcq 660]*  
   (φ(n) = count of numbers < n that are relatively prime to n)

   (a) 3  
   (b) 6  
   (c) 4  
   (d) 5

   answer: b — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 6।** 9-এর চেয়ে ছোট যেসব সংখ্যার সাথে 9-এর কোনো সাধারণ উৎপাদক নেই, সেগুলো হলো 1, 2, 4, 5, 7, 8 — মোট ছয়টি। তাই φ(9) = 6।

   **কেন এটিই সঠিক:**

   Euler's totient function φ(n) গোনে n পর্যন্ত কয়টি ধনাত্মক পূর্ণসংখ্যা n-এর সহমৌলিক (co-prime), অর্থাৎ n-এর সাথে যাদের গ.সা.গু. 1।

   9 = 3², তাই কোনো সংখ্যা 9-এর সহমৌলিক হবে ঠিক তখনই, যখন সেটি 3-এর গুণিতক নয়।

   - 1 থেকে 8: 1, 2, 3, 4, 5, 6, 7, 8।
   - 3-এর গুণিতক (3 ও 6) বাদ দিলে থাকে 1, 2, 4, 5, 7, 8 → **6**টি সংখ্যা।

   সূত্রে যাচাই: মৌলিক সংখ্যার ঘাতের ক্ষেত্রে φ(pᵏ) = pᵏ − pᵏ⁻¹। তাই φ(3²) = 9 − 3 = 6।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 3 — এটি 9 পর্যন্ত 3-এর গুণিতকের সংখ্যা (3, 6, 9), φ যা গোনে ঠিক তার উল্টো।
   - (c) 4 ও (d) 5 — কোনো সঠিক গণনার সাথেই মেলে না।

   **পরীক্ষার জন্য মনে রাখুন:**

   | ক্ষেত্র | সূত্র | উদাহরণ |
   |---|---|---|
   | p মৌলিক | φ(p) = p − 1 | φ(7) = 6 |
   | মৌলিক সংখ্যার ঘাত | φ(pᵏ) = pᵏ − pᵏ⁻¹ | φ(8) = 8 − 4 = 4 |
   | m, n সহমৌলিক | φ(mn) = φ(m)·φ(n) | φ(15) = 2 × 4 = 8 |
   | সাধারণ সূত্র | φ(n) = n × Π(1 − 1/p) | φ(12) = 12 × 1/2 × 2/3 = 4 |

   - φ(1) = 1।
   - RSA-তে n = p × q হলে φ(n) = (p − 1)(q − 1)।
   - Euler's theorem: gcd(a, n) = 1 হলে a^φ(n) ≡ 1 (mod n)।

   </blockquote>
   </details>

9. **What is the greatest common divisor (GCD) of 12 and 18?** *[nipu bhai mcq 660]*  
   (a) 6  
   (b) 12  
   (c) 3  
   (d) 2

   answer: a — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 6।** 12-এর উৎপাদক 1, 2, 3, 4, 6, 12; আর 18-এর উৎপাদক 1, 2, 3, 6, 9, 18। দুই তালিকাতেই আছে এমন সবচেয়ে বড় সংখ্যা 6।

   **কেন এটিই সঠিক:**

   গ.সা.গু. (GCD, Greatest Common Divisor; একে HCF-ও বলে) হলো সেই বৃহত্তম সংখ্যা, যা দুটি সংখ্যাকেই নিঃশেষে ভাগ করে।

   মৌলিক উৎপাদক পদ্ধতি: 12 = 2² × 3 এবং 18 = 2 × 3²। প্রতিটি সাধারণ মৌলিক সংখ্যার **সর্বনিম্ন** ঘাত নিই: 2¹ × 3¹ = **6**।

   Euclid's algorithm (বারবার ভাগশেষ নেওয়া): GCD(18, 12) → 18 mod 12 = 6 → GCD(12, 6) → 12 mod 6 = 0 → উত্তর **6**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) 12 দিয়ে 18 নিঃশেষে ভাগ হয় না।
   - (c) 3 ও (d) 2 — দুটিই সাধারণ উৎপাদক, কিন্তু *বৃহত্তম* নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   - গ.সা.গু. × ল.সা.গু. = সংখ্যা দুটির গুণফল: 6 × 36 = 216 = 12 × 18। তাই ল.সা.গু.(12, 18) = 36।
   - Euclid's algorithm: GCD(a, b) = GCD(b, a mod b); ভাগশেষ 0 হলে থামুন।
   - GCD(a, b) = 1 হলে a ও b সহমৌলিক (co-prime)।
   - ভগ্নাংশের গ.সা.গু. = লবগুলোর গ.সা.গু. / হরগুলোর ল.সা.গু.।

   </blockquote>
   </details>

## Analytical Reasoning (7)

1. **Book : Cover :: Painting : ?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Example  
   (b) Wall  
   (c) Color  
   (d) Frame

   answer: d — Frame  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Frame।** মলাট (cover) যেমন বইকে চারপাশ থেকে ঘিরে রাখে ও রক্ষা করে, ফ্রেমও তেমনি ছবিকে ঘিরে রাখে ও রক্ষা করে।

   **কেন এটিই সঠিক:**

   "A : B :: C : ?" ধরনের সাদৃশ্য (analogy) প্রশ্নে আগে A আর B-র মধ্যে সম্পর্কটি খুঁজে বের করুন, তারপর একই সম্পর্ক C-র ওপর খাটান। এখানে সম্পর্কটি হলো "বাইরের আবরণ বা সীমানা"। বই ঘেরা থাকে মলাটে, আর ছবি (painting) ঘেরা থাকে ফ্রেমে।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) Example (উদাহরণ) — ছবির সাথে এর কোনো সম্পর্ক নেই।
   - (b) Wall (দেয়াল) — এখানে ছবি টাঙানো হয়, এটি ছবিকে ঘিরে রাখে না। এটি মিলত "Book : Shelf"-এর সাথে।
   - (c) Color (রং) — এটি দিয়ে ছবি আঁকা হয়। এটি মিলত "Book : Ink" বা "Book : Words"-এর সাথে।

   **পরীক্ষার জন্য মনে রাখুন:**

   | সম্পর্কের ধরন | উদাহরণ |
   |---|---|
   | আবরণ / ঘিরে রাখা | Book : Cover :: Painting : Frame; Letter : Envelope |
   | যন্ত্র : কাজ | Pen : Write :: Knife : Cut |
   | কারিগর : যন্ত্র | Carpenter : Saw :: Tailor : Needle |
   | অংশ : সমগ্র | Page : Book :: Petal : Flower |
   | পণ্য : কাঁচামাল | Paper : Wood :: Cloth : Cotton |

   - সম্পর্কটি সবসময় একটি ছোট বাক্যে বলে নিন ("A হলো B-র মলাট"), তারপর ঠিক সেই বাক্য দিয়ে প্রতিটি অপশন যাচাই করুন।

   </blockquote>
   </details>

2. **12 : 144 :: 15 : ?** *[nipu bhai mcq clouditorg exam]*  
   (a) 215  
   (b) 250  
   (c) 195  
   (d) 225

   answer: d — 225  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 225।** দ্বিতীয় সংখ্যাটি প্রথমটির বর্গ: 12² = 144, তাই 15² = 225।

   **কেন এটিই সঠিক:**

   "a : b :: c : ?" ধরনের সংখ্যার সাদৃশ্যে আগে খুঁজুন কোন নিয়মে a থেকে b হয়েছে, তারপর সেই নিয়ম c-তে খাটান। এখানে 12 × 12 = 144, তাই নিয়মটি হলো "সংখ্যাটির বর্গ করা"। একই নিয়মে: 15 × 15 = **225**।

   5 দিয়ে শেষ হওয়া সংখ্যার বর্গের দ্রুত কৌশল: প্রথম অঙ্কটিকে (1) তার পরের সংখ্যা (2) দিয়ে গুণ করুন, পাবেন 2; এর পরে 25 লিখে দিন → 225।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 215 ও (b) 250 — কোনোটিই পূর্ণবর্গ নয়।
   - (c) 195 = 13 × 15, 15 × 15 নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | n | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | n² | 121 | 144 | 169 | 196 | 225 | 256 | 289 | 324 | 361 | 400 |

   - সংখ্যার সাদৃশ্যে প্রচলিত নিয়মগুলো: বর্গ (n²), ঘন (n³), n² ± 1, n(n + 1), n² + n।
   - যে ঘনগুলো জানা থাকা দরকার: 2³ = 8, 3³ = 27, 4³ = 64, 5³ = 125, 6³ = 216, 7³ = 343।

   </blockquote>
   </details>

3. **13 : 169 :: 17 : ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 259  
   (b) 279  
   (c) 299  
   (d) 289

   answer: d — 289  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 289।** দ্বিতীয় সংখ্যাটি প্রথমটির বর্গ: 13² = 169, তাই 17² = 289।

   **কেন এটিই সঠিক:**

   প্রথম জোড়ার নিয়মটি খুঁজি: 13 × 13 = 169, অর্থাৎ নিয়মটি "সংখ্যাটির বর্গ করা"। একই নিয়ম 17-এ খাটাই:

   17 × 17 = 17 × 10 + 17 × 7 = 170 + 119 = **289**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 259 = 7 × 37, পূর্ণবর্গ নয়।
   - (b) 279 — পূর্ণবর্গ নয়।
   - (c) 299 = 13 × 23, পূর্ণবর্গ নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | n | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 21 | 23 | 25 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | n² | 169 | 196 | 225 | 256 | 289 | 324 | 361 | 441 | 529 | 625 |

   - কোনো পূর্ণবর্গ সংখ্যার শেষ অঙ্ক কখনো 2, 3, 7 বা 8 হয় না।
   - শর্টকাট: (a + b)² = a² + 2ab + b²। যেমন 17² = (10 + 7)² = 100 + 140 + 49 = 289।

   </blockquote>
   </details>

4. **What comes next in the series 2, 6, 12, 20, 30, ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 44  
   (b) 36  
   (c) 42  
   (d) 40

   answer: c — 42  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 42।** পাশাপাশি পদগুলোর পার্থক্য 4, 6, 8, 10; তাই পরের পার্থক্য 12, আর পরের পদ 30 + 12 = 42।

   **কেন এটিই সঠিক:**

   পদ্ধতি ১ (পার্থক্য দেখে): 6 − 2 = 4, 12 − 6 = 6, 20 − 12 = 8, 30 − 20 = 10। প্রতিবার পার্থক্য 2 করে বাড়ছে, তাই পরের পার্থক্য হবে 12। 30 + 12 = **42**।

   পদ্ধতি ২ (সূত্র দিয়ে): প্রতিটি পদ আসলে n × (n + 1)।

   - 1 × 2 = 2, 2 × 3 = 6, 3 × 4 = 12, 4 × 5 = 20, 5 × 6 = 30, **6 × 7 = 42**।

   দুই পদ্ধতিতেই একই উত্তর আসে।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 44 — এর জন্য পার্থক্য 14 হতে হতো, কিন্তু নিয়ম অনুযায়ী পার্থক্য 12।
   - (b) 36 — এটা 6², অর্থাৎ বর্গসংখ্যার আলাদা একটা ধারা; এই ধারার সাথে মেলে না।
   - (d) 40 — এখানে শেষ পার্থক্য 10-ই আবার যোগ করা হয়েছে, অথচ পার্থক্য প্রতিবার 2 করে বাড়ার কথা।

   **পরীক্ষার জন্য মনে রাখুন:**

   | নিয়ম | ধারা |
   |---|---|
   | n(n + 1) | 2, 6, 12, 20, 30, 42, 56 |
   | n² | 1, 4, 9, 16, 25, 36 |
   | n² − 1 | 3, 8, 15, 24, 35, 48 |
   | n² + 1 | 2, 5, 10, 17, 26, 37 |
   | n³ | 1, 8, 27, 64, 125 |

   - আগে পদগুলোর পার্থক্য বের করুন; পার্থক্যগুলো কোনো সহজ নিয়ম মানলে সেই নিয়মেই ধারাটা সামনে এগিয়ে নিন।

   </blockquote>
   </details>

5. **Pen : Write :: Knife : ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Sharp  
   (b) Steel  
   (c) Cut  
   (d) Kitchen

   answer: c — Cut  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Cut।** কলম (Pen) দিয়ে লেখা হয়, আর ছুরি (Knife) দিয়ে কাটা হয়। এখানে সম্পর্কটা হলো "যন্ত্র : তার মূল কাজ"।

   **কেন এটিই সঠিক:**

   "A : B :: C : ?" ধরনের প্রশ্নে A আর B-এর মধ্যে যে সম্পর্ক, C আর উত্তরের মধ্যেও ঠিক সেই সম্পর্কই থাকতে হবে। "Pen : Write" মানে "কলম দিয়ে লেখা হয়"। তাহলে "Knife : ?" হবে "ছুরি দিয়ে ___ হয়" → **cut** (কাটা)।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) Sharp (ধারালো) — এটা ছুরির একটা *গুণ*, ছুরির কাজ নয়।
   - (b) Steel (ইস্পাত) — এটা ছুরি যে *উপাদান* দিয়ে তৈরি, সেটা বোঝায়।
   - (d) Kitchen (রান্নাঘর) — এটা ছুরি সাধারণত যে *জায়গায়* ব্যবহার হয়, সেটা বোঝায়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | যন্ত্র | কাজ |
   |---|---|
   | Pen (কলম) | Write (লেখা) |
   | Knife (ছুরি) | Cut (কাটা) |
   | Needle (সুই) | Sew (সেলাই করা) |
   | Spade (কোদাল) | Dig (খোঁড়া) |
   | Broom (ঝাড়ু) | Sweep (ঝাড় দেওয়া) |
   | Microscope (অণুবীক্ষণ যন্ত্র) | Magnify (বড় করে দেখানো) |
   | Thermometer (থার্মোমিটার যন্ত্র) | Measure temperature (তাপমাত্রা মাপা) |

   - সম্পর্কের *ধরন* একই রাখুন: প্রথম জোড়ায় যদি "কাজ" থাকে, উত্তরেও "কাজ"-ই বেছে নিন; গুণ, উপাদান বা জায়গা নয়।

   </blockquote>
   </details>

6. **What comes next in the series 3, 8, 15, 24, 35, ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 46  
   (b) 50  
   (c) 45  
   (d) 48

   answer: d — 48  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 48।** প্রতিটি পদ একটি পূর্ণবর্গ সংখ্যার চেয়ে 1 কম: 2² − 1, 3² − 1, …, 6² − 1 = 35; তাই পরের পদ 7² − 1 = 48।

   **কেন এটিই সঠিক:**

   পদ্ধতি ১ (সূত্র n² − 1):

   - 2² − 1 = 3, 3² − 1 = 8, 4² − 1 = 15, 5² − 1 = 24, 6² − 1 = 35, **7² − 1 = 48**।

   পদ্ধতি ২ (পার্থক্য দেখে): 8 − 3 = 5, 15 − 8 = 7, 24 − 15 = 9, 35 − 24 = 11। পার্থক্যগুলো বিজোড় সংখ্যা, প্রতিবার 2 করে বাড়ছে; তাই পরের পার্থক্য 13। 35 + 13 = **48**।

   লক্ষ করুন: n² − 1 = (n − 1)(n + 1), তাই পদগুলোকে এভাবেও লেখা যায়: 1×3, 2×4, 3×5, 4×6, 5×7, 6×8 = 48।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 46 — এর জন্য পার্থক্য আবার 11 হতে হতো, কিন্তু পরের পার্থক্য 13।
   - (b) 50 — এটা 7² + 1, অর্থাৎ ভুল নিয়ম (n² + 1) ধরা হয়েছে।
   - (c) 45 — সূত্র বা পার্থক্যের নিয়ম, কোনোটার সাথেই মেলে না।

   **পরীক্ষার জন্য মনে রাখুন:**

   - পার্থক্য যদি 3, 5, 7, 9, … (বিজোড় সংখ্যা) হয়, বুঝবেন ধারাটা বর্গসংখ্যার উপর দাঁড়িয়ে আছে।
   - n² − 1: 3, 8, 15, 24, 35, 48, 63।
   - n² + 1: 2, 5, 10, 17, 26, 37, 50।
   - n(n + 1): 2, 6, 12, 20, 30, 42, 56।

   </blockquote>
   </details>

7. **What comes next in the series B, E, H, K, ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) O  
   (b) L  
   (c) N  
   (d) M

   answer: c — N  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) N।** প্রতিটি অক্ষর আগেরটির চেয়ে 3 ঘর পরে: B(2) → E(5) → H(8) → K(11) → N(14)।

   **কেন এটিই সঠিক:**

   অক্ষরগুলোকে বর্ণমালায় তাদের অবস্থান-সংখ্যায় বদলে নিন (A = 1, B = 2, …, Z = 26), তারপর সংখ্যার নিয়মটা খুঁজুন।

   | অক্ষর | B | E | H | K | ? |
   |---|---|---|---|---|---|
   | অবস্থান | 2 | 5 | 8 | 11 | 14 |

   প্রতিবার ব্যবধান +3, তাই পরের অবস্থান 11 + 3 = 14, যা হলো **N**। (K → L, M, N।)

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) O = 15 — এখানে লাফ +4, নিয়মের +3 নয়।
   - (b) L = 12 — এখানে লাফ মাত্র +1।
   - (d) M = 13 — এখানে লাফ +2।

   **পরীক্ষার জন্য মনে রাখুন:**

   - দ্রুত অবস্থান বের করতে "EJOTY" মনে রাখুন: E = 5, J = 10, O = 15, T = 20, Y = 25।
   - উল্টো দিক থেকে অবস্থান (Z = 1, A = 26) = 27 − সাধারণ অবস্থান।
   - অক্ষর-ধারায় সাধারণ ব্যবধানগুলো: +1, +2, +3, পালাক্রমে ব্যবধান (+1, +2, +1, +2), অথবা দুটি ধারা মিশিয়ে রাখা (1ম, 3য়, 5ম অক্ষর মিলে একটা ধারা)।

   </blockquote>
   </details>

## Algebra (5)

1. **The Newton-Raphson iteration formula is:** *[nipu bhai mcq clouditorg exam]*  
   (a) x1 = x0 + f(x0)/f'(x0)  
   (b) x1 = x0 - f(x0)/f'(x0)  
   (c) x1 = f(x0)/f'(x0)  
   (d) x1 = x0 - f'(x0)/f(x0)

   answer: b — x1 = x0 - f(x0)/f'(x0)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) x1 = x0 - f(x0)/f'(x0)।** Newton-Raphson পদ্ধতিতে x₀ বিন্দুতে বক্ররেখার স্পর্শক (tangent) আঁকা হয়; সেই স্পর্শক x-অক্ষকে যেখানে ছেদ করে, সেটাই পরের ও আরও ভালো অনুমান x₁।

   **কেন এটিই সঠিক:**

   *Newton-Raphson পদ্ধতি* দিয়ে f(x) = 0 সমীকরণের *মূল (root)* বের করা হয়, অর্থাৎ x-এর এমন মান যেখানে বক্ররেখা x-অক্ষকে ছোঁয়। একটা প্রাথমিক অনুমান x₀ থেকে শুরু করে ধাপে ধাপে মানটাকে আরও নির্ভুল করা হয়।

   (x₀, f(x₀)) বিন্দুতে স্পর্শকের ঢাল হলো f′(x₀), অর্থাৎ অন্তরজ (derivative)। স্পর্শকের সমীকরণ: y − f(x₀) = f′(x₀)(x − x₀)। এটি x-অক্ষকে কোথায় ছেদ করে দেখতে y = 0 বসাই:

   0 − f(x₀) = f′(x₀)(x₁ − x₀) → **x₁ = x₀ − f(x₀)/f′(x₀)**।

   এবার x₁ থেকে একই কাজ করে x₂ পাওয়া যায়, এভাবে চলতে থাকে: xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)।

   ![Graph of a curve y = f(x) with the red tangent line at the point (xn, f(xn)) crossing the x-axis at x(n+1), showing how Newton-Raphson moves to the next guess](images/math-newton-raphson-tangent.svg)
   *চিত্র: Newton-Raphson-এর একটি ধাপ — xₙ বিন্দুর স্পর্শক x-অক্ষকে xₙ₊₁ বিন্দুতে ছেদ করে, সেটাই পরের অনুমান। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) এখানে "−"-এর জায়গায় "+" চিহ্ন, ফলে অনুমানটা মূলের দিকে না গিয়ে উল্টো দিকে সরে যায়।
   - (c) এখানে x₀ বাদ পড়েছে, তাই এটা শুধু ধাপের দৈর্ঘ্য দেয়, নতুন বিন্দু নয়।
   - (d) ভগ্নাংশটা উল্টে গেছে (f/f′-এর বদলে f′/f)।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পদ্ধতি | কী লাগে | অভিসৃতি (convergence) |
   |---|---|---|
   | Bisection | f(a) ও f(b)-এর চিহ্ন বিপরীত | linear (ধীর, তবে সবসময় কাজ করে) |
   | Regula falsi (false position) | বিপরীত চিহ্ন | linear (সাধারণত bisection-এর চেয়ে দ্রুত) |
   | Secant | দুটি শুরুর বিন্দু, অন্তরজ লাগে না | super-linear (মাত্রা ≈ 1.618) |
   | Newton-Raphson | f′(x), একটি শুরুর বিন্দু | quadratic (মাত্রা 2, সবচেয়ে দ্রুত) |

   - f′(x₀) = 0 হলে (স্পর্শক সমান্তরাল/চ্যাপ্টা হলে) Newton-Raphson ব্যর্থ হয় বা আটকে যায়।
   - √N বের করতে Newton-Raphson সূত্রটা দাঁড়ায়: xₙ₊₁ = (xₙ + N/xₙ)/2।

   </blockquote>
   </details>

2. **The bisection method requires that f(a) and f(b):** *[nipu bhai mcq clouditorg exam]*  
   (a) Are equal  
   (b) Are both positive  
   (c) Have opposite signs  
   (d) Are both zero

   answer: c — Have opposite signs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Have opposite signs।** f যদি অবিচ্ছিন্ন (continuous) হয় এবং f(a) ও f(b)-এর চিহ্ন বিপরীত হয় (f(a)·f(b) < 0), তাহলে a আর b-এর মাঝে বক্ররেখাকে অবশ্যই x-অক্ষ পার হতে হবে; অর্থাৎ [a, b]-এর ভেতরে একটা মূল আছে।

   **কেন এটিই সঠিক:**

   *Bisection পদ্ধতি* একটা ব্যবধিকে (interval) বারবার অর্ধেক করে f(x) = 0-এর মূল খুঁজে বের করে। এর ভিত্তি হলো *Intermediate Value Theorem* (মধ্যবর্তী মান উপপাদ্য): একটা অবিচ্ছিন্ন বক্ররেখা এক প্রান্তে x-অক্ষের উপরে আর অন্য প্রান্তে নিচে থাকলে মাঝে কোথাও না কোথাও অক্ষটা পার হবেই।

   প্রতিটি ধাপে:

   - মধ্যবিন্দু বের করুন: c = (a + b)/2।
   - f(a)·f(c) < 0 হলে মূলটা [a, c]-এর মধ্যে; না হলে [c, b]-এর মধ্যে।
   - ব্যবধি যথেষ্ট ছোট না হওয়া পর্যন্ত এভাবে চালিয়ে যান।

   ![Bisection method on a falling curve: the interval [a1, b1] with F(a1) above and F(b1) below the x-axis is halved again and again around the root](images/math-bisection-method-sign-change.svg)
   *চিত্র: Bisection প্রতিবার সেই অর্ধেকটা রাখে, যেখানে চিহ্ন বদলায়। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) Are equal — দুটো মান সমান হলে (যেমন দুটোই 3) চিহ্ন বদলায় না, তাই মূল থাকার নিশ্চয়তা নেই।
   - (b) Are both positive — দুটোই ধনাত্মক হলে বক্ররেখা পুরো সময় x-অক্ষের উপরেই থেকে যেতে পারে।
   - (d) Are both zero — দুটোই শূন্য মানে a আর b নিজেরাই মূল; খোঁজার কিছু নেই, আর এটা শুরুর শর্তও নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   - শর্ত: [a, b]-এ f অবিচ্ছিন্ন এবং f(a)·f(b) < 0।
   - প্রতি ধাপে ব্যবধি অর্ধেক হয়; n ধাপ পরে এর দৈর্ঘ্য (b − a)/2ⁿ।
   - অভিসৃতি *linear* (ধীর), কিন্তু পদ্ধতিটা সবসময় মূলের দিকে যায় (converge করে)।
   - কোনো অন্তরজ লাগে না (Newton-Raphson-এর মতো নয়)।
   - Regula falsi-তেও একই চিহ্নের শর্ত লাগে, তবে মধ্যবিন্দুর বদলে জ্যা (chord) যেখানে x-অক্ষ ছেদ করে, সেখানে ভাগ করে।

   </blockquote>
   </details>

3. **Simpson's 1/3 rule requires the number of sub-intervals to be:** *[nipu bhai mcq clouditorg exam]*  
   (a) Odd  
   (b) A multiple of 3  
   (c) Even  
   (d) Prime

   answer: c — Even  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Even।** Simpson's 1/3 rule প্রতি **দুটি** উপ-ব্যবধির (sub-interval) উপর একটা করে পরাবৃত্ত (parabola) বসায়, তাই উপ-ব্যবধিগুলো জোড়ায় জোড়ায় মিলতে হবে; অর্থাৎ এদের সংখ্যা n জোড় হতে হবে।

   **কেন এটিই সঠিক:**

   *সাংখ্যিক যোগজীকরণ (numerical integration)* দিয়ে বক্ররেখার নিচের ক্ষেত্রফল আনুমানিকভাবে বের করা হয়। Simpson's 1/3 rule বক্ররেখার জায়গায় পরাবৃত্ত বসায়। একটা পরাবৃত্তের জন্য 3টি বিন্দু লাগে, আর 3টি বিন্দু h প্রস্থের 2টি উপ-ব্যবধি জুড়ে থাকে। তাই [a, b]-কে n টি সমান ভাগে ভাগ করে দুটো দুটো করে নেওয়া হয়। n বিজোড় হলে একটা ভাগ জোড়াহীন থেকে যেত।

   সূত্র (h = (b − a)/n, n জোড়):

   ∫ f(x) dx ≈ (h/3) [y₀ + 4(y₁ + y₃ + …) + 2(y₂ + y₄ + …) + yₙ]

   ![A curve f(x) between a and b approximated by a red parabola P(x) passing through the three points at a, the midpoint m and b](images/math-simpson-one-third-parabola.svg)
   *চিত্র: Simpson's 1/3 rule তিনটি বিন্দুর (দুটি উপ-ব্যবধি) মধ্য দিয়ে একটি পরাবৃত্ত বসায়। উৎস: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) Odd — বিজোড় হলে একটা ভাগ জোড়া পাবে না, তাই নিয়মটা সরাসরি প্রয়োগ করা যায় না।
   - (b) A multiple of 3 — এটা **Simpson's 3/8 rule**-এর শর্ত, যেখানে 3টি উপ-ব্যবধি জুড়ে ঘন বক্ররেখা (cubic) বসানো হয়।
   - (d) Prime — মৌলিক সংখ্যার সাথে এই নিয়মের কোনো সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন:**

   | নিয়ম | কোন রেখা বসানো হয় | n কেমন হতে হবে | সূত্রের গুণক |
   |---|---|---|---|
   | Trapezoidal | সরলরেখা | যেকোনো | h/2 |
   | Simpson's 1/3 | পরাবৃত্ত (ঘাত 2) | জোড় | h/3 |
   | Simpson's 3/8 | cubic (ঘাত 3) | 3-এর গুণিতক | 3h/8 |

   - Simpson's 1/3 rule ঘাত 3 পর্যন্ত বহুপদীর (polynomial) জন্য একদম নির্ভুল ফল দেয়।
   - 1/3 rule-এ গুণাঙ্কের (weight) ধারা: 1, 4, 2, 4, 2, …, 4, 1।

   </blockquote>
   </details>

4. **If x + y = 12 and x - y = 2, what is the value of xy?** *[nipu bhai mcq clouditorg exam]*  
   (a) 35  
   (b) 30  
   (c) 25  
   (d) 20

   answer: a — 35  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 35।** সমীকরণ দুটো যোগ করলে 2x = 14, তাই x = 7 আর y = 5। তাহলে xy = 7 × 5 = 35।

   **কেন এটিই সঠিক:**

   ধাপ ১: সমীকরণ দুটো যোগ করি: (x + y) + (x − y) = 12 + 2 → 2x = 14 → x = 7।

   ধাপ ২: x + y = 12-এ x = 7 বসাই → y = 5।

   ধাপ ৩: xy = 7 × 5 = **35**।

   যাচাই: 7 + 5 = 12 ✓ এবং 7 − 5 = 2 ✓।

   x আর y আলাদা করে বের না করেই শর্টকাট: (x + y)² − (x − y)² = 4xy, তাই 4xy = 144 − 4 = 140, আর xy = **35**।

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) 30, (c) 25 আর (d) 20 — দুটো সমীকরণই মানে এমন কোনো (x, y) জোড়া থেকে এই মানগুলো আসে না। যেমন, 25 পেতে হলে x = y = 5 হতে হতো, কিন্তু তখন x − y = 0 হয়, 2 নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   - (x + y)² = x² + 2xy + y²
   - (x − y)² = x² − 2xy + y²
   - (x + y)² − (x − y)² = 4xy
   - (x + y)² + (x − y)² = 2(x² + y²)। এখানে: 144 + 4 = 148, তাই x² + y² = 74।
   - x² − y² = (x + y)(x − y) = 12 × 2 = 24।

   </blockquote>
   </details>

5. **The set (1, 2, 3, 5, 7, 8, 9) under multiplication modulo 10 is not a group. Given below are four possible reasons. Which one of them is false?** *[nipu bhai mcq 657]*  
   (a) It is not closed  
   (b) 2 does not have an inverse  
   (c) 3 does not have an inverse  
   (d) 8 does not have an inverse

   answer: c — 3 does not have an inverse  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 3 does not have an inverse।** এই কারণটাই মিথ্যা, কারণ 3 × 7 = 21 ≡ 1 (mod 10), অর্থাৎ 3-এর বিপরীত (inverse) হলো 7। বাকি তিনটি কারণ সত্যি। (এটি GATE CSE 2006-এর প্রশ্ন।)

   **কেন এটিই সঠিক:**

   *গ্রুপ (group)* হলো এমন একটা সেট ও একটা অপারেশন, যা চারটি শর্ত মানে: *closure* (ফলাফল সেটের ভেতরেই থাকবে), *associativity* (সহযোজন), একটা *identity* (অভেদ) উপাদান, আর প্রতিটি উপাদানের একটা *inverse* (বিপরীত)। এখানে অপারেশন হলো "গুণ করো, তারপর 10 দিয়ে ভাগ করে ভাগশেষ নাও", আর identity হলো 1।

   mod 10-এ একটা উপাদান a-এর inverse থাকে কেবল তখনই, যখন gcd(a, 10) = 1। {1, 2, 3, 5, 7, 8, 9}-এর প্রতিটি উপাদান যাচাই করি:

   | উপাদান | Inverse (a × b ≡ 1 mod 10) |
   |---|---|
   | 1 | 1 |
   | 2 | নেই (gcd 2) |
   | 3 | 7 (3 × 7 = 21) |
   | 5 | নেই (gcd 5) |
   | 7 | 3 |
   | 8 | নেই (gcd 2) |
   | 9 | 9 (9 × 9 = 81) |

   **বাকি অপশনগুলো কেন উত্তর নয় (এগুলো সত্যি কারণ):**

   - (a) It is not closed — সত্যি: 2 × 5 = 10 ≡ 0 আর 2 × 2 = 4; 0 বা 4 কোনোটাই সেটে নেই।
   - (b) 2 does not have an inverse — সত্যি: 2-কে যা দিয়েই গুণ করি, ফল জোড় হয়, তাই mod 10-এ কখনো 1 হয় না।
   - (d) 8 does not have an inverse — সত্যি: 2-এর মতো একই কারণে।

   **পরীক্ষার জন্য মনে রাখুন:**

   - Group = Closure + Associativity + Identity + Inverse। এর সাথে *commutativity* (বিনিময়) যোগ হলে → *abelian group*।
   - Semigroup = closure + associativity। Monoid = semigroup + identity।
   - {1, 3, 7, 9} mod 10 গুণের অধীনে **একটি** group (সবগুলোই 10-এর সাথে সহমৌলিক)। এর আকার φ(10) = 4।
   - mod n-এ গুণের অধীনে পূর্ণসংখ্যাগুলোর মধ্যে কেবল n-এর সাথে সহমৌলিক (co-prime) উপাদানগুলো মিলেই group গঠন করে।

   </blockquote>
   </details>

## Geometry (4)

1. **If the radius of a circle is doubled, its area becomes how many times?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2 times  
   (b) 3 times  
   (c) 4 times  
   (d) 8 times

   answer: c — 4 times  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 4 times।** ক্ষেত্রফল = πr²। r-কে 2r করলে নতুন ক্ষেত্রফল π(2r)² = 4πr², অর্থাৎ আগের ক্ষেত্রফলের 4 গুণ।

   **কেন এটিই সঠিক:**

   বৃত্তের ক্ষেত্রফল ব্যাসার্ধের **বর্গের** উপর নির্ভর করে। ব্যাসার্ধ k গুণ হলে ক্ষেত্রফল হয় k² গুণ। ব্যাসার্ধ দ্বিগুণ (k = 2) হলে ক্ষেত্রফল হয় 2² = **4** গুণ।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 2 times — এটা হয় **পরিধির** (2πr) ক্ষেত্রে, কারণ পরিধি r-এর উপর নির্ভর করে, r²-এর উপর নয়।
   - (b) 3 times — 2-এর কোনো ঘাতের সাথেই মেলে না।
   - (d) 8 times = 2³ — এটা হয় **গোলকের আয়তনের** (4/3 πr³) ক্ষেত্রে, ব্যাসার্ধ দ্বিগুণ করলে।

   **পরীক্ষার জন্য মনে রাখুন:**

   | রাশি | সূত্র | ব্যাসার্ধ × k হলে | ব্যাসার্ধ দ্বিগুণ হলে |
   |---|---|---|---|
   | বৃত্তের পরিধি | 2πr | × k | 2 গুণ |
   | বৃত্তের ক্ষেত্রফল | πr² | × k² | 4 গুণ |
   | গোলকের পৃষ্ঠতলের ক্ষেত্রফল | 4πr² | × k² | 4 গুণ |
   | গোলকের আয়তন | (4/3)πr³ | × k³ | 8 গুণ |

   - ব্যাসার্ধ 10% বাড়লে ক্ষেত্রফল বাড়ে 21% (1.1² = 1.21)।
   - ব্যাসার্ধ অর্ধেক হলে ক্ষেত্রফল হয় 1/4।

   </blockquote>
   </details>

2. **The sum of the interior angles of a triangle is:** *[nipu bhai mcq clouditorg exam]*  
   (a) 90°  
   (b) 180°  
   (c) 270°  
   (d) 360°

   answer: b — 180°  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 180°।** যেকোনো ত্রিভুজের ভেতরের তিনটি কোণের (অন্তঃস্থ কোণ) যোগফল সবসময় ঠিক 180°।

   **কেন এটিই সঠিক:**

   *অন্তঃস্থ কোণ (interior angle)* হলো কোনো আকৃতির ভেতরে দুটি বাহু যেখানে মেলে, সেখানে তৈরি হওয়া কোণ। ত্রিভুজের একটি শীর্ষবিন্দু দিয়ে বিপরীত বাহুর সমান্তরাল একটা রেখা আঁকুন। এই রেখা ত্রিভুজের বাহু দুটির সাথে যে দুটি কোণ তৈরি করে, সেগুলো বাকি দুই শীর্ষের কোণের সমান (এরা *একান্তর কোণ*, alternate angles)। শীর্ষের কোণটিসহ এই তিনটি কোণ মিলে একটা সরলরেখার উপর বসে, আর সরলরেখার কোণ 180°। তাই ছোট-বড় যেকোনো ত্রিভুজে $\angle A + \angle B + \angle C = 180°$।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 90° — এটা কেবল একটা সমকোণ, সমকোণী ত্রিভুজের একটি কোণের মাপ; মোট যোগফল নয়।
   - (c) 270° — এটা তিনটি সমকোণ; কোনো সমতল ত্রিভুজের কোণের যোগফল এত হয় না।
   - (d) 360° — এটা চতুর্ভুজের (চার বাহুবিশিষ্ট আকৃতি) কোণের যোগফল, ত্রিভুজের নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | বিষয় | মান |
   |---|---|
   | $n$ বাহুবিশিষ্ট বহুভুজের অন্তঃস্থ কোণগুলোর যোগফল | $(n-2) \times 180°$ |
   | ত্রিভুজ / চতুর্ভুজ / পঞ্চভুজ / ষড়ভুজ | 180° / 360° / 540° / 720° |
   | সমবাহু ত্রিভুজের প্রতিটি কোণ | 60° |
   | যেকোনো বহুভুজের বহিঃস্থ কোণগুলোর যোগফল | 360° |
   | ত্রিভুজের একটি বহিঃস্থ কোণ | বিপরীত দুই অন্তঃস্থ কোণের যোগফলের সমান |
   | সুষম $n$-ভুজের প্রতিটি অন্তঃস্থ কোণ | $\frac{(n-2)\times180°}{n}$ |

   </blockquote>
   </details>

3. **A rectangle has a length of 10cm and width of 5cm. What is its perimeter?** *[nipu bhai mcq clouditorg exam]*  
   (a) 15cm  
   (b) 30cm  
   (c) 50cm  
   (d) 25cm

   answer: b — 30cm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 30cm।** আয়তক্ষেত্রের পরিসীমা $2 \times (\text{length} + \text{width}) = 2 \times (10 + 5) = 30$ cm।

   **কেন এটিই সঠিক:**

   *পরিসীমা (perimeter)* হলো কোনো আকৃতির চারপাশ ঘুরে আসার মোট দূরত্ব। আয়তক্ষেত্রে দুটি দৈর্ঘ্য আর দুটি প্রস্থ থাকে, তাই চারটি বাহুই যোগ করতে হবে:

   - ধাপ ১: দৈর্ঘ্য + প্রস্থ = 10 + 5 = 15 cm
   - ধাপ ২: প্রতিটি দুবার করে আছে, তাই 2 × 15 = 30 cm

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 15cm — এখানে শুধু একটি দৈর্ঘ্য আর একটি প্রস্থ যোগ হয়েছে (পরিসীমার অর্ধেক)।
   - (c) 50cm — এটা আসলে **ক্ষেত্রফল** (10 × 5 = 50), আর ক্ষেত্রফলের একক বর্গ সেমি (sq cm), সেমি নয়।
   - (d) 25cm — এখানে মাত্র তিনটি বাহু যোগ হয়েছে (10 + 10 + 5)।

   **পরীক্ষার জন্য মনে রাখুন:**

   | আকৃতি | পরিসীমা | ক্ষেত্রফল |
   |---|---|---|
   | আয়তক্ষেত্র | $2(l + w)$ | $l \times w$ |
   | $a$ বাহুবিশিষ্ট বর্গক্ষেত্র | $4a$ | $a^2$ |
   | $r$ ব্যাসার্ধের বৃত্ত | $2\pi r$ | $\pi r^2$ |
   | আয়তক্ষেত্রের কর্ণ | $\sqrt{l^2 + w^2}$ | — |

   - পরিসীমা নির্দিষ্ট থাকলে সব আয়তক্ষেত্রের মধ্যে বর্গক্ষেত্রের ক্ষেত্রফলই সবচেয়ে বেশি।

   </blockquote>
   </details>

4. **The base and height of a triangle are 12cm and 8cm respectively. Find the area.** *[nipu bhai mcq clouditorg exam]*  
   (a) 96 sq cm  
   (b) 48 sq cm  
   (c) 24 sq cm  
   (d) 20 sq cm

   answer: b — 48 sq cm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 48 sq cm।** ত্রিভুজের ক্ষেত্রফল $= \frac{1}{2} \times \text{base} \times \text{height} = \frac{1}{2} \times 12 \times 8 = 48$ বর্গ সেমি।

   **কেন এটিই সঠিক:**

   *উচ্চতা (height)* হলো ভূমি থেকে বিপরীত শীর্ষবিন্দু পর্যন্ত খাড়া (লম্ব) দূরত্ব। একই ভূমি ও উচ্চতার একটা আয়তক্ষেত্রের ঠিক অর্ধেক হলো ত্রিভুজ। আয়তক্ষেত্রের ক্ষেত্রফল হতো 12 × 8 = 96 বর্গ সেমি, তাই ত্রিভুজের ক্ষেত্রফল তার অর্ধেক:

   - ধাপ ১: ভূমি × উচ্চতা = 12 × 8 = 96
   - ধাপ ২: 96-এর অর্ধেক = 48 বর্গ সেমি

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 96 sq cm — অর্ধেক নিতে ভুলে গেছে; এটা পুরো আয়তক্ষেত্রের ক্ষেত্রফল।
   - (c) 24 sq cm — অর্ধেকের বদলে এক-চতুর্থাংশ নেওয়া হয়েছে।
   - (d) 20 sq cm — শুধু সংখ্যা দুটো যোগ করা হয়েছে (12 + 8), যা একটা দৈর্ঘ্য, ক্ষেত্রফল নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | ত্রিভুজের ধরন | ক্ষেত্রফলের সূত্র |
   |---|---|
   | যেকোনো ত্রিভুজ (ভূমি $b$, উচ্চতা $h$) | $\frac{1}{2} b h$ |
   | সমকোণী ত্রিভুজ (সমকোণের দুই বাহু $a$, $b$) | $\frac{1}{2} a b$ |
   | সমবাহু ত্রিভুজ (বাহু $a$) | $\frac{\sqrt{3}}{4} a^2$ |
   | তিন বাহু জানা থাকলে (Heron's formula) | $\sqrt{s(s-a)(s-b)(s-c)}$, যেখানে $s = \frac{a+b+c}{2}$ |

   </blockquote>
   </details>

## Percentage, Profit & Loss (3)

1. **A person buys a product for 500 TK and sells it for 600 TK. What is the percentage of profit?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10%  
   (b) 15%  
   (c) 20%  
   (d) 25%

   answer: c — 20%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 20%।** লাভ = 600 − 500 = 100 টাকা, আর লাভের শতকরা হার সবসময় ক্রয়মূল্যের উপর হিসাব হয়: $\frac{100}{500} \times 100 = 20\%$।

   **কেন এটিই সঠিক:**

   *ক্রয়মূল্য* (CP, cost price) হলো জিনিসটা কিনতে যা দিতে হয়। *বিক্রয়মূল্য* (SP, selling price) হলো বিক্রি করে যা পাওয়া যায়। SP যদি CP-র চেয়ে বেশি হয়, তাহলে পার্থক্যটাই লাভ।

   - ধাপ ১: লাভ = SP − CP = 600 − 500 = 100 টাকা
   - ধাপ ২: লাভ % = $\frac{\text{Profit}}{\text{CP}} \times 100 = \frac{100}{500} \times 100 = 20\%$

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 10% আর (b) 15% — কোনো সঠিক ধাপ থেকেই এই মান আসে না।
   - (d) 25% — 100-কে 400 দিয়ে ভাগ করলে এটা আসত; কিন্তু ক্রয়মূল্য 500, তাই এটা ঠিক নয়।
   - একটা সাধারণ ফাঁদ: SP দিয়ে ভাগ করলে আসে $\frac{100}{600} \times 100 \approx 16.67\%$, যা ভুল, কারণ লাভ % সবসময় CP-র উপর ধরা হয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | রাশি | সূত্র |
   |---|---|
   | লাভ % | $\frac{SP - CP}{CP} \times 100$ |
   | ক্ষতি % | $\frac{CP - SP}{CP} \times 100$ |
   | $x\%$ লাভে বিক্রয়মূল্য | $CP \times \frac{100 + x}{100}$ |
   | SP আর লাভ $x\%$ জানা থাকলে ক্রয়মূল্য | $SP \times \frac{100}{100 + x}$ |
   | ছাড় (discount) % | ধরা হয় লিখিত মূল্যের (marked price) উপর, CP-র উপর নয় |

   </blockquote>
   </details>

2. **What is 25% of 25% of 400?** *[nipu bhai mcq clouditorg exam]*  
   (a) 25  
   (b) 50  
   (c) 75  
   (d) 100

   answer: a — 25  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 25।** 25% দুবার নিন: 400-এর 25% হলো 100, আর 100-এর 25% হলো 25।

   **কেন এটিই সঠিক:**

   শতকরার অঙ্কে "এর" (of) মানে গুণ। আর 25% মানে $\frac{1}{4}$।

   - ধাপ ১: 400-এর 25% = $\frac{1}{4} \times 400 = 100$
   - ধাপ ২: 100-এর 25% = $\frac{1}{4} \times 100 = 25$
   - এক লাইনে: $\frac{1}{4} \times \frac{1}{4} \times 400 = \frac{400}{16} = 25$

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) 50 — এটা 100-এর 50% (অথবা 25% + 25% = 100-এর 50%); অর্থাৎ শতকরা হার দুটো গুণ না করে যোগ করা হয়েছে।
   - (c) 75 — কোনো সঠিক ধাপ থেকেই আসে না।
   - (d) 100 — এটা কেবল প্রথম ধাপ (400-এর 25%); অর্ধেক পথে থেমে যাওয়া।

   **পরীক্ষার জন্য মনে রাখুন:**

   - পরপর শতকরা হার গুণ হয়: $N$-এর $y\%$-এর $x\%$ $= \frac{x}{100} \times \frac{y}{100} \times N$।
   - কাজের ভগ্নাংশ রূপ: 50% = 1/2, 25% = 1/4, 20% = 1/5, 12.5% = 1/8, 33⅓% = 1/3।
   - $y$-এর $x\%$ আর $x$-এর $y\%$ সমান (যেমন, 50-এর 8% = 8-এর 50% = 4)।
   - প্রথমে $a\%$ বৃদ্ধি, তারপর $b\%$ বৃদ্ধি হলে মোট পরিবর্তন $a + b + \frac{ab}{100}$ শতাংশ।

   </blockquote>
   </details>

3. **Convert 3/4 into percentage.** *[nipu bhai mcq clouditorg exam]*  
   (a) 30%  
   (b) 40%  
   (c) 75%  
   (d) 80%

   answer: c — 75%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 75%।** ভগ্নাংশকে শতকরায় নিতে 100 দিয়ে গুণ করুন: $\frac{3}{4} \times 100 = 75\%$।

   **কেন এটিই সঠিক:**

   *শতকরা (percent)* মানে "প্রতি 100-তে"। তাই প্রশ্নটা দাঁড়ায়: 4-এর মধ্যে 3 হলে 100-এর মধ্যে কত? যেহেতু $\frac{100}{4} = 25$, এক-চতুর্থাংশ মানে 25%, আর তিন-চতুর্থাংশ মানে $3 \times 25 = 75\%$। দশমিকে $\frac{3}{4} = 0.75$, আর $0.75 \times 100 = 75$।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 30% আর (b) 40% — শুধু 3 আর 4 অঙ্কের পরে একটা শূন্য বসানো হয়েছে; এগুলো আসলে 3/10 আর 4/10।
   - (d) 80% — এটা 4/5, 3/4 নয়।

   **পরীক্ষার জন্য মনে রাখুন:**

   | ভগ্নাংশ | শতকরা |
   |---|---|
   | 1/2 | 50% |
   | 1/3 | 33⅓% |
   | 1/4 | 25% |
   | 3/4 | 75% |
   | 1/5 | 20% |
   | 1/8 | 12.5% |
   | 3/8 | 37.5% |

   - ভগ্নাংশ থেকে শতকরা: 100 দিয়ে গুণ করুন। শতকরা থেকে ভগ্নাংশ: 100 দিয়ে ভাগ করে লঘিষ্ঠ আকারে আনুন (75% = 75/100 = 3/4)।

   </blockquote>
   </details>

## Ratio & Proportion (2)

1. **The ratio of two numbers is 5:8 and their difference is 69. What is the value of the smaller number?** *[nipu bhai mcq clouditorg exam]*  
   (a) 105  
   (b) 115  
   (c) 125  
   (d) 135

   answer: b — 115  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 115।** সংখ্যা দুটোকে $5x$ আর $8x$ ধরুন। এদের পার্থক্য $3x = 69$, তাই $x = 23$, আর ছোট সংখ্যাটি $5 \times 23 = 115$।

   **কেন এটিই সঠিক:**

   অনুপাত 5:8 মানে একটা সংখ্যা সমান মাপের 5 ভাগ, অন্যটা একই মাপের 8 ভাগ। এক ভাগকে $x$ ধরি।

   - ধাপ ১: সংখ্যা দুটো $5x$ আর $8x$
   - ধাপ ২: পার্থক্য $= 8x - 5x = 3x = 69$, তাই $x = 23$
   - ধাপ ৩: ছোট সংখ্যা $= 5 \times 23 = 115$, বড় সংখ্যা $= 8 \times 23 = 184$
   - যাচাই: $184 - 115 = 69$ ✓ এবং $115 : 184 = 5 : 8$ ✓

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 105 — এতে $x = 21$ হয়, তখন পার্থক্য হতো $3 \times 21 = 63$, 69 নয়।
   - (c) 125 — এতে $x = 25$ হয়, তখন পার্থক্য হতো 75।
   - (d) 135 — এতে $x = 27$ হয়, তখন পার্থক্য হতো 81।

   **পরীক্ষার জন্য মনে রাখুন:**

   - অনুপাত $a:b$ আর পার্থক্য $D$ হলে: এক ভাগ $= \frac{D}{b - a}$।
   - অনুপাত $a:b$ আর যোগফল $S$ হলে: এক ভাগ $= \frac{S}{a + b}$।
   - উত্তর পাওয়ার পর সংখ্যাগুলো দুটো শর্তেই বসিয়ে যাচাই করে নিন।

   </blockquote>
   </details>

2. **If a:b = 2:3 and b:c = 4:5, then a:c = ?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8:15  
   (b) 2:5  
   (c) 6:15  
   (d) 10:12

   answer: a — 8:15  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 8:15।** সাধারণ পদ $b$-এর মাধ্যমে অনুপাত দুটো গুণ করুন: $\frac{a}{c} = \frac{a}{b} \times \frac{b}{c} = \frac{2}{3} \times \frac{4}{5} = \frac{8}{15}$।

   **কেন এটিই সঠিক:**

   $b$ দুটো অনুপাতেই আছে, কিন্তু আলাদা মান নিয়ে (প্রথমটায় 3, দ্বিতীয়টায় 4)। অনুপাত দুটো জোড়া দিতে হলে দুটোতেই $b$-কে সমান করতে হবে। 3 আর 4-এর ল.সা.গু. (LCM) হলো 12।

   - ধাপ ১: $a:b = 2:3 = 8:12$ (4 দিয়ে গুণ করে)
   - ধাপ ২: $b:c = 4:5 = 12:15$ (3 দিয়ে গুণ করে)
   - ধাপ ৩: এখন $a:b:c = 8:12:15$, তাই $a:c = 8:15$

   **বাকি অপশনগুলো কেন ভুল:**

   - (b) 2:5 — একটা অনুপাতের প্রথম সংখ্যা আর অন্যটার শেষ সংখ্যা সরাসরি নেওয়া হয়েছে; দুই জায়গায় $b$-এর মান যে আলাদা, সেটা খেয়াল করা হয়নি।
   - (c) 6:15 — শুধু এক দিকে ঠিকমতো গুণ করা হয়েছে (2 × 3 : 5 × 3); এটা আসলে 2:5-এরই সমান।
   - (d) 10:12 — সংখ্যাগুলো এমনভাবে মেশানো হয়েছে, যার কোনো অর্থ নেই।

   **পরীক্ষার জন্য মনে রাখুন:**

   - $a:c = (a:b) \times (b:c)$, অর্থাৎ প্রথম পদগুলো গুণ করুন, দ্বিতীয় পদগুলোও গুণ করুন।
   - $a:b = p:q$ আর $b:c = r:s$ হলে: $a:b:c = pr : qr : qs$।
   - $a:b$ আর $c:d$-এর মিশ্র অনুপাত (compound ratio) হলো $ac : bd$।
   - $a:b$-এর দ্বিগুণ অনুপাত (duplicate ratio) $a^2 : b^2$; উপ-দ্বিগুণ অনুপাত (sub-duplicate ratio) $\sqrt{a} : \sqrt{b}$।

   </blockquote>
   </details>

## Time & Work (1)

1. **If 15 men can complete a work in 20 days, how many days will it take for 10 men to complete the same work?** *[nipu bhai mcq clouditorg exam]*  
   (a) 25  
   (b) 30  
   (c) 35  
   (d) 40

   answer: b — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 30।** মোট কাজ একই থাকে, তাই লোকসংখ্যা × দিন স্থির: $15 \times 20 = 10 \times D_2$, ফলে $D_2 = 30$ দিন।

   **কেন এটিই সঠিক:**

   কাজটাকে *man-day* এককে মাপুন (একজন লোক এক দিনে যতটুকু কাজ করে)।

   - ধাপ ১: মোট কাজ = 15 জন × 20 দিন = 300 man-day
   - ধাপ ২: 10 জন লোক হলে দরকারি দিন = $\frac{300}{10} = 30$ দিন

   লোক কম হলে দিন বেশি লাগে। একে বলে *ব্যস্ত অনুপাত (inverse proportion)*: একটা রাশি কমলে অন্যটা এমনভাবে বাড়ে যাতে দুটোর গুণফল একই থাকে।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 25 — দিন খুব কম; 10 × 25 = 250 man-day, দরকারি 300-এর চেয়ে কম।
   - (c) 35 আর (d) 40 — এতে হয় 350 আর 400 man-day, দরকারের চেয়ে বেশি।

   **পরীক্ষার জন্য মনে রাখুন:**

   - মূল নিয়ম: $M_1 D_1 = M_2 D_2$।
   - কাজের ঘণ্টা থাকলে: $M_1 D_1 H_1 = M_2 D_2 H_2$।
   - কাজের পরিমাণ আলাদা হলে: $\frac{M_1 D_1}{W_1} = \frac{M_2 D_2}{W_2}$।
   - A একটা কাজ $a$ দিনে আর B $b$ দিনে শেষ করলে, দুজনে একসাথে লাগবে $\frac{ab}{a + b}$ দিন।

   </blockquote>
   </details>

## Average & Age Problems (1)

1. **The average age of 3 boys is 15 years. If their ages are in the ratio 3:5:7, what is the age of the youngest boy?** *[nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 9।** মোট বয়স = 15 × 3 = 45 বছর। 45-কে 3:5:7 অনুপাতে (মোট 15 ভাগ) ভাগ করলে এক ভাগ = 3 বছর, তাই সবচেয়ে ছোটজনের বয়স $3 \times 3 = 9$ বছর।

   **কেন এটিই সঠিক:**

   *গড়* = মোট ÷ সংখ্যা, তাই মোট = গড় × সংখ্যা।

   - ধাপ ১: মোট বয়স = 15 × 3 = 45 বছর
   - ধাপ ২: অনুপাতের মোট ভাগ = 3 + 5 + 7 = 15
   - ধাপ ৩: এক ভাগ = $\frac{45}{15} = 3$ বছর
   - ধাপ ৪: বয়সগুলো 9, 15 আর 21 বছর; সবচেয়ে ছোটজন 9
   - যাচাই: $\frac{9 + 15 + 21}{3} = 15$ ✓

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 7 — অনুপাতের সবচেয়ে বড় পদটাকেই সরাসরি বয়স ধরা হয়েছে।
   - (b) 8 আর (d) 10 — এগুলো দিয়ে 45-কে 3:5:7 অনুপাতে ভাগ করা যায় না।

   **পরীক্ষার জন্য মনে রাখুন:**

   - মোট = গড় × সংখ্যা।
   - কোনো রাশি $S$-কে $a:b:c$ অনুপাতে ভাগ করলে প্রথম অংশ $= \frac{a}{a+b+c} \times S$।
   - প্রত্যেকের বয়স $k$ বছর বাড়লে গড়ও $k$ বছর বাড়ে।
   - নতুন একজন যোগ হলে নতুন গড় $= \frac{\text{old total} + \text{new value}}{n + 1}$।

   </blockquote>
   </details>

## Speed, Time & Distance (1)

1. **A train 150m long is running at 54 km/hr. How much time will it take to pass a pole?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8 sec  
   (b) 10 sec  
   (c) 12 sec  
   (d) 15 sec

   answer: b — 10 sec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 10 sec।** গতিকে m/s-এ নিন: $54 \times \frac{5}{18} = 15$ m/s। একটা খুঁটি পার হতে ট্রেনকে নিজের দৈর্ঘ্যের সমান পথ যেতে হয়, তাই সময় $= \frac{150}{15} = 10$ সেকেন্ড।

   **কেন এটিই সঠিক:**

   খুঁটির প্রস্থ প্রায় শূন্য। তাই ইঞ্জিন থেকে শেষ বগি পর্যন্ত পুরো ট্রেনটা খুঁটির পাশ দিয়ে চলে গেলেই ট্রেনটা খুঁটি পার হলো। এই দূরত্ব হলো কেবল ট্রেনের দৈর্ঘ্য, 150 m।

   - ধাপ ১: একক বদলাই। 1 km/hr $= \frac{1000 \text{ m}}{3600 \text{ s}} = \frac{5}{18}$ m/s, তাই $54 \times \frac{5}{18} = 15$ m/s
   - ধাপ ২: সময় = দূরত্ব ÷ গতি $= \frac{150}{15} = 10$ s

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) 8 sec — এর জন্য গতি লাগত 18.75 m/s (67.5 km/hr)।
   - (c) 12 sec — এর জন্য গতি লাগত 12.5 m/s (45 km/hr)।
   - (d) 15 sec — এর জন্য গতি লাগত 10 m/s (36 km/hr)।

   **পরীক্ষার জন্য মনে রাখুন:**

   | পরিস্থিতি | অতিক্রান্ত দূরত্ব |
   |---|---|
   | ট্রেন খুঁটি, মানুষ বা পোস্ট পার হয় | ট্রেনের দৈর্ঘ্য |
   | ট্রেন প্ল্যাটফর্ম বা সেতু পার হয় | ট্রেনের দৈর্ঘ্য + প্ল্যাটফর্মের দৈর্ঘ্য |
   | দুটি ট্রেন একে অপরকে পার হয় | দুটি ট্রেনের দৈর্ঘ্যের যোগফল |

   - km/hr → m/s: 5/18 দিয়ে গুণ করুন। m/s → km/hr: 18/5 দিয়ে গুণ করুন।
   - আপেক্ষিক গতি (relative speed): বিপরীত দিকে চললে গতি যোগ; একই দিকে চললে গতি বিয়োগ।

   </blockquote>
   </details>

## Matrix & Determinant (1)

1. **The number of different nxn symmetric matrices with each element being either 0 or 1 is:** *[nipu bhai mcq 657]*  
   [Note: power (2,x) is same as 2*]

   (a) power(2, n)  
   (b) power(2, n²)  
   (c) power(2, (n² + n)/2)  
   (d) power (2, (n² – n)/2)

   answer: c — power(2, (n² + n)/2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) power(2, (n² + n)/2)।** একটা প্রতিসম (symmetric) ম্যাট্রিক্স পুরোপুরি ঠিক হয়ে যায় তার কর্ণ (diagonal) আর কর্ণের উপরের ঘরগুলো দিয়ে। এমন ঘর আছে $\frac{n(n+1)}{2}$টি, প্রতিটিতে 0 বা 1 বসতে পারে, তাই মোট ম্যাট্রিক্স $2^{n(n+1)/2}$টি।

   **কেন এটিই সঠিক:**

   ম্যাট্রিক্স $A$ *প্রতিসম* হয় যখন $A = A^T$, অর্থাৎ সব $i$ আর $j$-এর জন্য $a_{ij} = a_{ji}$। কর্ণটা আয়নার মতো কাজ করে: কর্ণ আর উপরের ত্রিভুজ ভরলে নিচের ত্রিভুজ বাধ্যতামূলকভাবে তার প্রতিচ্ছবি হয়ে যায়।

   - সারি 1-এ (কর্ণ থেকে ডানে) স্বাধীন ঘর $n$টি, সারি 2-এ $n - 1$টি, এভাবে কমতে কমতে শেষ সারিতে 1টি।
   - মোট স্বাধীন ঘর $= n + (n-1) + \dots + 1 = \frac{n(n+1)}{2} = \frac{n^2 + n}{2}$।
   - প্রতিটি স্বাধীন ঘরে 2টি বিকল্প, তাই মোট সংখ্যা $2^{(n^2 + n)/2}$।

   $n = 2$ দিয়ে যাচাই: স্বাধীন ঘর $a_{11}, a_{12}, a_{22}$, তাই $2^3 = 8$টি ম্যাট্রিক্স। 2×2 মাপের সব 16টি বাইনারি ম্যাট্রিক্স একে একে গুনলেও ঠিক 8টি প্রতিসম পাওয়া যায় (আর $n = 3$-এর জন্য 64টি, যা $2^6$)।

   এটি GATE CS 2004-এর 26 নম্বর প্রশ্ন; GeeksforGeeks-এও উত্তর অপশন (c)।

   **বাকি অপশনগুলো কেন ভুল:**

   - (a) $2^n$ — শুধু কর্ণের ঘরগুলোর বিকল্প গোনা হয়েছে।
   - (b) $2^{n^2}$ — প্রতিসম হোক বা না হোক, **সব** বাইনারি $n \times n$ ম্যাট্রিক্স গোনা হয়েছে।
   - (d) $2^{(n^2 - n)/2}$ — শুধু কর্ণের কঠোরভাবে উপরের ঘরগুলো গোনা হয়েছে, কর্ণটা বাদ পড়েছে।

   **পরীক্ষার জন্য মনে রাখুন:**

   | বাইনারি $n \times n$ ম্যাট্রিক্স (0/1 উপাদান) | সংখ্যা |
   |---|---|
   | সব ম্যাট্রিক্স | $2^{n^2}$ |
   | প্রতিসম (symmetric) | $2^{n(n+1)/2}$ |
   | উপরি-ত্রিভুজাকার (upper triangular, কর্ণের নিচে সব শূন্য) | $2^{n(n+1)/2}$ |
   | কর্ণ ম্যাট্রিক্স (diagonal matrix) | $2^n$ |

   - একই ধারণা দিয়ে $n$ উপাদানের সেটের উপর সম্পর্ক (relation) গোনা যায়: reflexive $2^{n^2 - n}$, symmetric $2^{n(n+1)/2}$।

   </blockquote>
   </details>
