<!-- TOC START -->
**Table of Contents** — 8 subtopics · 105 questions

- [Software Testing (32)](#software-testing-32)
- [SDLC Models (29)](#sdlc-models-29)
- [Software Design & Metrics (17)](#software-design--metrics-17)
- [Software Engineering Fundamentals (10)](#software-engineering-fundamentals-10)
- [Design Patterns (6)](#design-patterns-6)
- [Cost Estimation & COCOMO (4)](#cost-estimation--cocomo-4)
- [Software Quality & Reliability (4)](#software-quality--reliability-4)
- [Software Requirements Engineering (3)](#software-requirements-engineering-3)

<!-- TOC END -->

---

## Software Testing (32)

1. **Testing performed to decide whether a system meets the customer's requirements and can be accepted is:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 773]*  
   (a) Unit testing  
   (b) Integration testing  
   (c) Acceptance testing  
   (d) Regression testing

   answer: c — Acceptance testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Acceptance testing।** Customer যা চেয়েছিল software তা করছে কি না দেখে "গ্রহণ করলাম" বলার পরীক্ষাটির নামই acceptance testing।

   **আগে বেসিকটা বুঝি**

   **Testing** মানে software চালিয়ে বা পরীক্ষা করে ভুল খোঁজা। একটি বড় software অনেক ছোট অংশ দিয়ে তৈরি। তাই পরীক্ষাও একবারে হয় না, নিচ থেকে উপরে চারটি ধাপে হয়:

   ![চারটি testing level সিঁড়ির মতো: unit, integration, system, acceptance; শেষ ধাপ acceptance সবুজ](images/software-engineering-testing-levels-0001.svg)
   *সবুজ ধাপটি দেখুন: সবার শেষে, আর পরীক্ষা করে customer নিজে।*

   - **Unit** = code-এর একটি ছোট টুকরা, যেমন একটি function।
   - **Module** = কয়েকটি function মিলে একটি কাজের অংশ, যেমন login অংশ।
   - **Requirement** = customer software-এর কাছে যা যা চেয়েছে, তার লিখিত তালিকা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে বলা আছে "meets the customer's requirements"। মানে মিলিয়ে দেখা হচ্ছে customer-এর চাওয়ার সাথে, code-এর সাথে নয়।
   - ধাপ ২: আরও বলা আছে "can be accepted"। মানে শেষে একটি সিদ্ধান্ত হবে: software নেব, নাকি নেব না।
   - ধাপ ৩: এই সিদ্ধান্ত হয় একদম শেষ level-এ, অর্থাৎ **acceptance testing**-এ। Customer বা end user বাস্তব কাজের মতো করে software চালান। সব ঠিক থাকলে সম্মতি দেন, তারপর software চালু হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Unit testing শুধু একটি ছোট function বা class আলাদা করে দেখে। সাধারণত developer এটি করেন, customer নয়।
   - (b) Integration testing দেখে, কয়েকটি module জোড়া লাগালে একে অন্যের সাথে ঠিকমতো কাজ করে কি না।
   - (d) Regression testing করা হয় code বদলানোর পর। আগে যা ঠিক ছিল তা এখনও ঠিক আছে কি না, সেটা দেখা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: Unit → Integration → System → Acceptance।
   - Acceptance testing-এর ধরন: User (UAT), Business (BAT), Contract (CAT), Regulation (RAT), Operational (OAT), **Alpha** ও **Beta**।
   - System testing-এ পুরো software-কে সব requirement-এর সাথে মেলায় test team। Acceptance testing-এ সিদ্ধান্ত দেন customer।
   - Acceptance testing এক ধরনের **validation**: "আমরা কি সঠিক জিনিসটাই বানাচ্ছি?"

   </blockquote>
   </details>

2. **Which testing level verifies interactions between integrated software components?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 785]*  
   (a) Unit testing  
   (b) Integration testing  
   (c) Stress testing  
   (d) Acceptance testing

   answer: b — Integration testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Integration testing।** আলাদা আলাদা অংশ জোড়া লাগানোর পর তারা একসাথে ঠিক চলে কি না, সেটা দেখাই integration testing-এর কাজ।

   **আগে বেসিকটা বুঝি**

   একটি বড় software অনেকগুলো **component** বা **module** দিয়ে তৈরি। Component মানে software-এর একটি আলাদা অংশ, যার নিজের একটি কাজ আছে।

   ধরুন একটি online shop-এ দুটি component আছে:

   - **Cart**: কী কী কিনছেন, মোট কত টাকা, তা হিসাব করে।
   - **Payment**: টাকা কেটে নেয়।

   দুটি অংশ আলাদাভাবে ঠিক থাকতে পারে। কিন্তু Cart যদি টাকার পরিমাণ পাঠায় লেখা (text) হিসেবে, আর Payment আশা করে সংখ্যা, তাহলে জোড়া লাগালেই সমস্যা হবে। এই ভুল কোনো একটি অংশের ভেতরে নেই, আছে দুটির **মাঝখানে**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের "integrated" মানে জোড়া লাগানো।
   - ধাপ ২: "interactions" মানে অংশগুলোর মধ্যে কথাবার্তা: কে কাকে call করে, কী data পাঠায়।
   - ধাপ ৩: জোড়া লাগানো অংশের কথাবার্তা যাচাই করে **integration testing**। এটি হয় unit testing-এর পরে, system testing-এর আগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Unit testing-এ একটি অংশকে একা পরীক্ষা করা হয়। তাই দুটি অংশের মাঝের ভুল ধরা পড়ে না।
   - (c) Stress testing-এ ইচ্ছা করে ক্ষমতার চেয়ে বেশি চাপ দেওয়া হয়, system কখন ও কীভাবে ভেঙে পড়ে তা দেখতে।
   - (d) Acceptance testing-এ customer দেখেন পুরো software তাঁর চাহিদা মেটায় কি না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Integration testing যে ভুল খোঁজে তার নাম **interface error**।
   - জোড়া লাগানোর চারটি উপায়: **Big-Bang** (সব একসাথে), **Top-down** (উপর থেকে নিচে), **Bottom-up** (নিচ থেকে উপরে), **Sandwich/Hybrid** (দুদিক থেকে)।
   - **Stub** = নিচের যে module এখনো তৈরি হয়নি, তার নকল। Top-down-এ লাগে।
   - **Driver** = উপরের যে module call করবে, তার নকল। Bottom-up-এ লাগে।
   - Level-এর ক্রম: Unit → Integration → System → Acceptance।

   </blockquote>
   </details>

3. **What is a Bug?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) A type of computer hardware  
   (b) An error or defect in a software program  
   (c) A computer virus only  
   (d) A programming language

   answer: b — An error or defect in a software program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) An error or defect in a software program।** Program-এর ভেতরে থাকা যে ভুলের কারণে ফলাফল ভুল আসে, তাকেই bug বলে।

   **আগে বেসিকটা বুঝি**

   ধরুন নিয়ম হলো 40 বা তার বেশি পেলে pass। Programmer লিখলেন:

   ```c
   if (marks > 40) printf("Pass");
   ```

   লেখা উচিত ছিল `>=`। এখন কেউ ঠিক 40 পেলে program তাকে pass দেখাবে না। এই এক ঘটনায় তিনটি আলাদা শব্দ আছে:

   | শব্দ | মানে | এই উদাহরণে |
   |---|---|---|
   | Error / Mistake | মানুষের করা ভুল | Programmer ভুলে `>` লিখলেন |
   | Defect / Bug / Fault | সেই ভুল code-এ থেকে যাওয়া | Code-এর ভেতরের `marks > 40` |
   | Failure | চালানোর সময় user যে ভুল ফল দেখেন | 40 পেয়েও Pass দেখাল না |

   **মনে রাখার সহজ উপায়**

   Bug শব্দের সাধারণ অর্থ পোকা। 1947 সালে Harvard-এর Mark II computer-এর ভেতরে সত্যিই একটি মথ আটকে ছিল। Engineer-রা সেটি খাতায় সেঁটে লিখেছিলেন "first actual case of bug being found"। যান্ত্রিক ত্রুটিকে bug বলার চল আগেও ছিল, তবে এই গল্পটিই সবচেয়ে বিখ্যাত। তাই ভাবুন: program-এর ভেতরে লুকিয়ে থাকা একটি "পোকা", যা কাজ নষ্ট করে। পোকা খুঁজে সরানোই হলো **debugging**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Bug থাকে program-এর ভেতরে। এটি কোনো hardware বা যন্ত্রাংশ নয়।
   - (c) Virus হলো ক্ষতি করার জন্য **ইচ্ছা করে** লেখা program। Bug সাধারণত **অনিচ্ছাকৃত** ভুল।
   - (d) Programming language হলো C, Java, Python। Bug কোনো ভাষা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ধারাবাহিকতা: Error (মানুষ) → Defect/Bug (code) → Failure (user যা দেখে)।
   - **Testing** দেখায় যে bug আছে। **Debugging** তার কারণ খুঁজে ঠিক করে।
   - Defect থাকলেই failure হয় না। যে code-এ ভুল, সেটি চললে তবেই failure দেখা যায়।

   </blockquote>
   </details>

4. **Which test ensures that interfaces and linkages between software modules work properly?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 883]*  
   (a) Functional test  
   (b) Integration test  
   (c) Performance test  
   (d) Unit test

   answer: b — Integration test  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Integration test।** দুটি module-এর সংযোগ ঠিক আছে কি না, সেটাই integration test দেখে।

   **আগে বেসিকটা বুঝি**

   **Module** মানে software-এর একটি আলাদা অংশ। **Interface** মানে দুটি module যেখানে একে অন্যের সাথে যুক্ত হয়, আর যে নিয়মে কথা বলে: function-এর নাম কী, কী কী মান পাঠাতে হবে, ফেরত কী আসবে।

   একটি shop software-এর `Cart` ও `Payment` module দেখুন:

   ![Cart module থেকে Payment module-এ amount যাচ্ছে, উত্তরে status ফেরত আসছে; মাঝের interface অংশ সবুজ](images/software-engineering-interface-cart-payment-0004.svg)
   *মাঝের সবুজ অংশটিই interface। Integration test এই জায়গাটি পরীক্ষা করে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের "interfaces and linkages" মানে module-দের সংযোগের জায়গা।
   - ধাপ ২: সংযোগ পরীক্ষা করতে হলে অন্তত দুটি module লাগবে। একটি module একা পরীক্ষা করলে হবে না।
   - ধাপ ৩: Module জোড়া লাগিয়ে তাদের মাঝের আদান-প্রদান যাচাই করে **integration test**। যেমন: Cart ঠিক পরিমাণ টাকা পাঠাল কি না, আর Payment-এর উত্তর Cart ঠিক বুঝল কি না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Functional test দেখে একটি সুবিধা requirement অনুযায়ী ঠিক output দেয় কি না। ভেতরের সংযোগ তার বিষয় নয়।
   - (c) Performance test মাপে গতি, response time আর বেশি চাপে system কেমন চলে।
   - (d) Unit test একটি module-কে একা দেখে, তাই দুই module-এর সংযোগ ধরতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে "interface", "linkage", "interaction between modules" দেখলেই উত্তর **integration testing**।
   - সময়: unit testing-এর **পরে**, system testing-এর **আগে**।
   - Top-down integration-এ **stub** লাগে, bottom-up integration-এ **driver** লাগে।
   - Big-Bang-এ সব module একবারে জোড়া হয়, তাই ভুলটা ঠিক কোথায় তা খুঁজে পাওয়া কঠিন।

   </blockquote>
   </details>

5. **Which one is not a focus of white box testing method?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 853]*  
   (a) Code coverage  
   (b) Data flow and variable  
   (c) User perspective  
   (d) Code logic and flow

   answer: c — User perspective  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) User perspective।** White box testing তাকায় code-এর ভেতরে, আর user কখনো code দেখেন না। তাই user-এর চোখে দেখা এর বিষয় নয়।

   **আগে বেসিকটা বুঝি**

   Software-কে একটি বাক্স ভাবুন। পরীক্ষা করার দুটি উপায় আছে:

   - **White box testing**: বাক্সটি স্বচ্ছ। Tester ভেতরের source code দেখেন আর সেই code ধরে ধরে পরীক্ষা বানান।
   - **Black box testing**: বাক্সটি বন্ধ। Tester শুধু input দেন আর output দেখেন, ঠিক একজন user-এর মতো।

   | বিষয় | White box | Black box |
   |---|---|---|
   | Code দেখা যায়? | হ্যাঁ | না |
   | পরীক্ষা বানানো হয় কী দেখে | Code-এর গঠন | Requirement (কী চাওয়া হয়েছিল) |
   | অন্য নাম | Structural, glass box, clear box | Functional, behavioural, closed box |
   | সাধারণত কে করেন | Developer | Tester বা user |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**not** a focus" আছে। মানে যেটি white box-এর বিষয় **নয়**, সেটি খুঁজতে হবে।
   - ধাপ ২: প্রতিটি অপশনের জন্য ভাবুন, "এটা জানতে কি code দেখতে হয়?"
   - ধাপ ৩: Coverage, data flow, logic তিনটির জন্যই code দেখা লাগে। শুধু user perspective-এর জন্য লাগে না। এটি black box testing-এর বিষয়।

   **বাকি অপশনগুলো কেন ভুল**

   এই তিনটি আসলেই white box-এর বিষয়, তাই উত্তর হবে না:

   - (a) Code coverage মাপে, পরীক্ষাগুলো code-এর কত ভাগ চালিয়েছে।
   - (b) Data flow and variable দেখে, কোন variable কোথায় মান পেল আর কোথায় ব্যবহার হলো। মান দেওয়ার আগেই ব্যবহার হলে ধরা পড়ে।
   - (d) Code logic and flow দেখে, `if`, loop আর ভেতরের পথগুলো ঠিক চলে কি না।

   **পরীক্ষার জন্য মনে রাখুন**

   - White box technique: statement, branch, condition ও path coverage, basis path (cyclomatic complexity), loop testing, data flow testing।
   - Black box technique: equivalence partitioning, boundary value analysis, decision table, state transition।
   - White box = structural = glass box = clear box।
   - প্রশ্নে "not" আছে কি না, আগে দেখে নিন।

   </blockquote>
   </details>

6. **In software testing, which technique is called structural testing?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 854]*  
   (a) Black box  
   (b) Regression  
   (c) System  
   (d) White box

   answer: d — White box  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) White box।** এই পরীক্ষা বানানো হয় program-এর ভেতরের গঠন (structure) দেখে, তাই এর আরেক নাম structural testing।

   **আগে বেসিকটা বুঝি**

   **Structure** মানে গঠন। Program-এর গঠন বলতে বোঝায় তার ভেতরের statement, `if`-এর শাখা (branch), loop আর এক মাথা থেকে আরেক মাথায় যাওয়ার পথ (path)।

   ছোট একটি উদাহরণ:

   ```c
   if (age >= 18) printf("Adult");
   else printf("Child");
   ```

   Code দেখলেই বোঝা যায়, এর দুটি পথ আছে। তাই দুটি পথই চালাতে `age = 20` আর `age = 10` দিয়ে দুটি পরীক্ষা লাগবে। আমরা পরীক্ষার মান ঠিক করলাম **code-এর গঠন দেখে**। এটাই **white box testing**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Structural" মানে গঠনভিত্তিক।
   - ধাপ ২: গঠন দেখতে হলে বাক্সের ভেতর দেখা যেতে হবে।
   - ধাপ ৩: ভেতর দেখা যায় **white box** testing-এ। তাই একে glass box (কাচের বাক্স) বা clear box-ও বলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Black box testing code দেখে না, শুধু input আর output মেলায়। এর অন্য নাম functional বা behavioural testing। এটি structural-এর ঠিক উল্টো।
   - (b) Regression testing মানে code বদলের পর পুরোনো পরীক্ষাগুলো আবার চালানো। এটি গঠনভিত্তিক কোনো technique নয়।
   - (c) System testing একটি **level**: পুরো software একসাথে পরীক্ষা করা হয়। এটি technique-এর নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - White box = **structural** = glass box = clear box = open box।
   - Black box = **functional** = behavioural = closed box।
   - Grey box = ভেতরের কিছুটা জানা থাকে (যেমন database-এর নকশা), কিন্তু পরীক্ষা হয় বাইরে থেকে।
   - White box technique: statement, branch (decision), condition, path coverage, basis path testing (**cyclomatic complexity**), loop testing, data flow testing।
   - Black box technique: equivalence partitioning, **boundary value analysis**, decision table, cause-effect graph, state transition।

   </blockquote>
   </details>

7. **Integration testing is the process of testing the _____ between two software units or modules.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 889]*  
   (a) Performance  
   (b) Functionality  
   (c) Interface  
   (d) Security

   answer: c — Interface  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Interface।** দুটি module যেখানে জোড়া লাগে, সেই সংযোগস্থলের নাম interface, আর integration testing ঠিক সেখানেই পরীক্ষা চালায়।

   **আগে বেসিকটা বুঝি**

   **Unit** বা **module** মানে software-এর একটি ছোট আলাদা অংশ। দুটি module-কে দুটি puzzle-এর টুকরা ভাবুন। প্রতিটি টুকরা একা নিখুঁত হতে পারে, তবু পাশাপাশি বসালে খাঁজ না-ও মিলতে পারে। যে খাঁজে তারা মেলে, সেটাই **interface**।

   Code-এ দেখুন। একটি module-এ আছে:

   ```c
   int divide(int total, int people);
   ```

   অন্য module লিখল `divide(4, 100)`, অথচ দরকার ছিল `divide(100, 4)`। মান দুটির ক্রম উল্টে গেছে। `divide` নিজে ঠিক আছে, ভুল হয়েছে **call করার জায়গায়**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: শূন্যস্থানের পরে আছে "between two software units"। মানে এমন কিছু, যা দুটি অংশের **মাঝে** থাকে।
   - ধাপ ২: Performance, functionality, security কোনো একটি অংশের বা পুরো software-এর গুণ। এগুলো "মাঝে" থাকে না।
   - ধাপ ৩: মাঝে থাকে **interface**।

   Interface-এর সাধারণ ভুল: parameter-এর সংখ্যা ভুল, data type ভুল, মান পাঠানোর ক্রম ভুল, ফেরত আসা মান ভুল বোঝা, সময়ের গরমিল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Performance মানে গতি আর চাপ সামলানো। এটি দেখে performance, load ও stress testing।
   - (b) Functionality মানে requirement অনুযায়ী কাজ করা। এটি মূলত functional ও system testing দেখে।
   - (d) Security মানে আক্রমণ আর অনুমতি ছাড়া ঢোকা থেকে রক্ষা। এটি security testing-এর কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Integration testing → **interface error** খোঁজে, unit testing-এর পরে হয়।
   - **Stub** = যাকে call করা হবে তার নকল (top-down)। **Driver** = যে call করবে তার নকল (bottom-up)।
   - **Big-Bang** = সব একবারে জোড়া, সহজ কিন্তু ভুলের জায়গা খুঁজে পাওয়া কঠিন।
   - **Sandwich / Hybrid** = top-down আর bottom-up একসাথে, মাঝখানে এসে মেলে।
   - Integration testing black box ও white box দুভাবেই করা যায়।

   </blockquote>
   </details>

8. **Which of the following testing strategy is related to the boundary value analysis?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 14 (ET: BIBM)], [Combined Bank Officer (IT) 2024 NPU PreliAna 419], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 899], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 504 (ET: ANZA)]*  
   (a) White-box testing  
   (b) Black box testing  
   (c) White box and black box testing  
   (d) None of these

   answer: b — Black box testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Black box testing।** Boundary value analysis-এর পরীক্ষাগুলো বানাতে শুধু নিয়মের সীমা জানলেই চলে, code দেখতে হয় না।

   **আগে বেসিকটা বুঝি**

   **Black box testing** মানে software-এর ভেতরের code না দেখে শুধু input দিয়ে output যাচাই করা।

   **Boundary** মানে সীমা বা কিনারা। **Boundary value analysis (BVA)** মানে input-এর ঠিক সীমার মান, তার একটু আগের আর একটু পরের মান দিয়ে পরীক্ষা করা।

   ধরুন একটি form-এ লেখা আছে: "বয়স 18 থেকে 56 হতে হবে।" BVA এই মানগুলো বেছে নেয়:

   ![বয়স 18 থেকে 56-এর রেখা; 17 ও 57 লাল (invalid), 18, 19, 55, 56 সবুজ (valid)](images/software-engineering-bva-age-0008.svg)
   *দুই সীমার গা ঘেঁষে থাকা মানগুলো দেখুন। Bug বেশি লুকায় এখানেই।*

   কিনারায় কেন? কারণ programmer প্রায়ই `<=`-এর জায়গায় ভুলে `<` লেখেন। তখন মাঝের মান 30 ঠিক চলে, কিন্তু ঠিক 56 দিলে ভুল হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: উপরের 17, 18, 19, 55, 56, 57 বাছতে আমাদের কী জানা লাগল? শুধু "18 থেকে 56" নিয়মটি।
   - ধাপ ২: Source code দেখা লাগেনি।
   - ধাপ ৩: Code না দেখে পরীক্ষা বানানো মানেই **black box testing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) White box testing-এর পরীক্ষা আসে code থেকে, যেমন statement, branch বা path coverage। BVA-তে code লাগে না।
   - (c) প্রচলিত বইয়ে BVA-কে black box technique হিসেবেই ধরা হয়, দুটোর নয়।
   - (d) Black box সঠিক উত্তর, তাই "None of these" হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Black box technique: **Equivalence Partitioning (EP)**, **BVA**, Decision Table, Cause-Effect Graph, State Transition।
   - EP input-কে কয়েকটি দলে ভাগ করে প্রতি দল থেকে একটি মান নেয়। BVA নেয় দলের **কিনারার** মান। দুটি সাধারণত একসাথে ব্যবহার হয়।
   - সাধারণ BVA: প্রতি variable-এ min, min+1, max−1, max এই 4টি, আর সবার জন্য একটি মাঝের মান। তাই n টি variable-এ test case = **4n + 1**।
   - Robust BVA-তে min−1 আর max+1-ও থাকে, তাই test case = **6n + 1**।

   </blockquote>
   </details>

9. **Objective of integration testing is to find _____** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 899], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 504 (ET: ANZA)], [Combined Bank Officer (IT) 2024 NPU PreliAna 419]*  
   (a) design error  
   (b)-functional error  
   (c) interface error  
   (d) coding error

   answer: c — interface error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) interface error।** Unit-গুলো আলাদাভাবে আগেই পরীক্ষা হয়ে গেছে, তাই জোড়া লাগানোর সময় খোঁজা হয় জোড়ের ভুল, অর্থাৎ interface error।

   **আগে বেসিকটা বুঝি**

   **Interface** মানে দুটি module-এর সংযোগের জায়গা: একটি অন্যটিকে call করে, data পাঠায়, ফল ফেরত নেয়।

   একটি উদাহরণ ভাবুন। একটি module তারিখ পাঠাচ্ছে "দিন/মাস" হিসেবে, যেমন 05/12। অন্য module সেটি পড়ছে "মাস/দিন" হিসেবে। প্রথমটি বোঝাচ্ছে 5 December, দ্বিতীয়টি বুঝছে 12 May। দুজনের নিজের code-এ কোনো ভুল নেই, তবু ফল ভুল। এটাই **interface error**।

   প্রতিটি testing level-এর নিজের লক্ষ্য আছে:

   | Testing level | মূলত কোন ভুল খোঁজে |
   |---|---|
   | Unit testing | একটি module-এর ভেতরের code বা logic-এর ভুল |
   | Integration testing | Module-দের মাঝের **interface error** |
   | System testing | পুরো software requirement-এর সাথে না মেলা |
   | Acceptance testing | Customer-এর বাস্তব চাহিদার সাথে না মেলা |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Integration testing-এর আগে unit testing হয়েছে। মানে একক module-এর ভুল প্রায় ধরা শেষ।
   - ধাপ ২: এখন নতুন কাজ একটাই: module জোড়া লাগানো।
   - ধাপ ৩: তাই নতুন ভুলও আসবে জোড়ের জায়গায়। সেটাই **interface error**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Design error মানে নকশার ভুল। এটি মূলত code লেখার আগেই design review আর inspection-এ ধরা হয়।
   - (b) Functional error মানে কোনো সুবিধা requirement অনুযায়ী কাজ না করা। এটি functional ও system testing-এর প্রধান লক্ষ্য।
   - (d) Coding error মানে একটি module-এর ভেতরের ভুল। এটি unit testing-এর কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - জোড়া মেলানো: Unit → coding error, Integration → **interface error**।
   - Interface error-এর উদাহরণ: parameter ভুল, data format ভুল, ফেরত মান ভুল বোঝা, একই data নিয়ে দুই module-এর দুই ধারণা।
   - Top-down integration-এ **stub**, bottom-up integration-এ **driver** লাগে।

   </blockquote>
   </details>

10. **______ is a type of software testing where a group of individuals, usually from within the organization, use the software in a simulated or controlled environment to uncover defects.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 CMPCT 42 (ET: N/A)]*  
   (a) Alpha Testing  
   (b) User Acceptance Testing  
   (c) Beta Testing  
   (d) Regression Testing

   answer: a — Alpha Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Alpha Testing।** প্রতিষ্ঠানের ভেতরের লোক সাজানো পরিবেশে software চালিয়ে ভুল খুঁজলে তাকে alpha testing বলে।

   **আগে বেসিকটা বুঝি**

   Software বানানো শেষ হলেই সবার হাতে দেওয়া হয় না। আগে কিছু মানুষ ব্যবহার করে দেখেন। এটি হয় দুই দফায়:

   - **Alpha**: গ্রিক বর্ণমালার প্রথম অক্ষর, তাই এটি **প্রথম** দফা। যে প্রতিষ্ঠান software বানিয়েছে, তাদের নিজের অফিসে নিজের লোক ব্যবহার করেন।
   - **Beta**: দ্বিতীয় অক্ষর, তাই এটি **দ্বিতীয়** দফা। বাইরের আসল user নিজের জায়গায় ব্যবহার করেন।

   **Simulated environment** মানে সাজানো বা নকল পরিবেশ। অফিসের ভেতরেই এমন ব্যবস্থা করা হয়, যেন আসল ব্যবহারের মতো লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের সূত্রগুলো একটি একটি করে মেলান:

   - "from within the organization" → ভেতরের লোক → alpha।
   - "simulated or controlled environment" → সাজানো পরিবেশ → alpha।
   - "uncover defects" → ভুল খোঁজা। Developer কাছেই থাকেন, তাই ভুল দেখেই দ্রুত ঠিক করতে পারেন।

   তিনটি মিলে উত্তর **alpha testing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) User Acceptance Testing করেন customer বা end user, software নেবেন কি না সেই সিদ্ধান্তের জন্য। প্রশ্নে বলা আছে ভেতরের লোক।
   - (c) Beta testing করেন বাইরের আসল user, নিজের জায়গায়, আসল পরিবেশে।
   - (d) Regression testing মানে code বদলের পর পুরোনো পরীক্ষা আবার চালানো। কে বা কোথায় করছে, সেটা এর বিষয় নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Alpha testing | Beta testing |
   |---|---|---|
   | কোথায় | Developer-এর জায়গায় | User-এর জায়গায় |
   | কে | ভেতরের লোক (developer, QA) | বাইরের আসল user |
   | পরিবেশ | সাজানো, নিয়ন্ত্রিত | আসল, চলমান |
   | পদ্ধতি | White box ও black box | মূলত black box |
   | কখন | আগে | Alpha-র পরে, release-এর আগে |

   - দুটিই **acceptance testing**-এর ধরন।
   - কোথাও কোথাও release-এর আগে শেষ যাচাইকে gamma testing বলা হয়।

   </blockquote>
   </details>

11. **Which of the following testing techniques includes how well the user will understand and interact with the system?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 CMPCT 42 (ET: N/A)]*  
   (a) Alpha Testing  
   (b) User Acceptance Testing  
   (c) Beta Testing  
   (d) Usability Testing

   answer: d — Usability Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Usability Testing।** User কত সহজে system বোঝেন ও ব্যবহার করতে পারেন, সেটা মাপার পরীক্ষাই usability testing।

   **আগে বেসিকটা বুঝি**

   **Usability** শব্দটি ভাঙলে use + ability, মানে "ব্যবহার করতে পারার যোগ্যতা"।

   ধরুন একটি mobile banking app টাকা ঠিকমতোই পাঠায়। কিন্তু "Send Money" button এত লুকানো যে user খুঁজেই পান না। Program-এর হিসাবে ভুল নেই, তবু app-টি ব্যবহার করা কঠিন। এই সমস্যা ধরে usability testing।

   কীভাবে হয়? কয়েকজন আসল user-কে একটি কাজ দেওয়া হয়, যেমন "অন্য account-এ 500 টাকা পাঠান"। পাশে বসে দেখা হয়:

   - তিনি কোথায় আটকে যাচ্ছেন
   - কত সময় লাগছে
   - কতবার ভুল করছেন

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "how well the user will **understand**", মানে বোঝা সহজ কি না।
   - ধাপ ২: আরও আছে "**interact** with the system", মানে ব্যবহার সহজ কি না।
   - ধাপ ৩: বোঝা আর ব্যবহার, দুটিই usability। তাই উত্তর **usability testing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Alpha testing-এ প্রতিষ্ঠানের ভেতরের লোক সব ধরনের ভুল খোঁজেন। সহজে ব্যবহার করা যায় কি না, শুধু সেটা নয়।
   - (b) User Acceptance Testing-এ দেখা হয় software customer-এর কাজের চাহিদা মেটায় কি না। নামে "User" আছে বলে ভুল করবেন না।
   - (c) Beta testing-এ আসল user নিজের জায়গায় চালিয়ে বাকি থাকা ভুল জানান।

   **পরীক্ষার জন্য মনে রাখুন**

   - Usability মাপার পাঁচটি দিক (Jakob Nielsen): **learnability** (শিখতে কত সহজ), **efficiency** (কাজ কত দ্রুত), **memorability** (পরে মনে থাকে কি না), **errors** (কত ভুল হয়), **satisfaction** (user কতটা খুশি)।
   - এটি **non-functional testing**, কারণ দেখা হয় system *কত ভালোভাবে* কাজ করে।
   - পদ্ধতি: think-aloud, moderated ও unmoderated session, A/B testing, eye-tracking।
   - অন্য non-functional test: performance, load, stress, security, compatibility, reliability, recovery, portability।

   </blockquote>
   </details>

12. **______ testing is a testing technique where the actual data verified in the real environment.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 CMPCT 42 (ET: N/A)]*  
   (a) Regression Testing  
   (b) Alpha Testing  
   (c) Beta Testing  
   (d) None of the above

   answer: c — Beta Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Beta Testing।** আসল user নিজের আসল data দিয়ে, নিজের আসল পরিবেশে software চালিয়ে দেখলে সেটি beta testing।

   **আগে বেসিকটা বুঝি**

   পরীক্ষার পরিবেশ দুই রকম হতে পারে:

   - **সাজানো পরিবেশ**: developer-এর অফিস, বানানো নাম ও বানানো হিসাব। এখানে হয় **alpha testing**।
   - **আসল পরিবেশ (real environment)**: user-এর নিজের computer, নিজের network, নিজের প্রতিদিনের কাজ। এখানে হয় **beta testing**।

   আসল পরিবেশ কেন দরকার? ধরুন একটি দোকানের হিসাবের software অফিসে 50টি বানানো পণ্য দিয়ে দারুণ চলেছে। কিন্তু আসল দোকানে আছে 20,000 পণ্য, পুরোনো computer আর ধীর internet। তখন এমন সমস্যা বের হয়, যা অফিসে কখনো দেখা যায়নি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "actual data" → বানানো নয়, আসল data।
   - ধাপ ২: "real environment" → developer-এর অফিস নয়, user-এর জায়গা।
   - ধাপ ৩: আসল data + আসল পরিবেশ = **beta testing**। User সমস্যা জানান, আর developer চূড়ান্ত release-এর আগে তা ঠিক করেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Regression testing মানে code বদলানোর পর পুরোনো পরীক্ষা আবার চালানো। আসল data বা পরিবেশ এর শর্ত নয়।
   - (b) Alpha testing হয় developer-এর জায়গায়, সাজানো ও নিয়ন্ত্রিত পরিবেশে।
   - (d) Beta testing ঠিক মেলে, তাই "None of the above" হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Beta = user-এর জায়গা + **real data + real environment** + বাইরের আসল user।
   - Beta testing-এর আরেক নাম **field testing**। এটি মূলত black box।
   - Beta হয় alpha-র **পরে**। দুটিই acceptance testing-এর ধরন।
   - **Open beta** = যে কেউ যোগ দিতে পারে। **Closed beta** = শুধু আমন্ত্রিত user।

   </blockquote>
   </details>

13. **Which of the below testing is related to Non-functional testing?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 CMPCT 42 (ET: N/A)]*  
   (a) Unit testing  
   (b) Black-box testing  
   (c) Performance testing  
   (d) None of the above

   answer: c — Performance testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Performance testing।** এটি দেখে না software *কী* করে, দেখে *কত ভালোভাবে* করে; তাই এটি non-functional।

   **আগে বেসিকটা বুঝি**

   Testing-এর দুটি বড় পরিবার আছে। একটি login page দিয়ে পার্থক্যটা দেখুন:

   - **Functional testing** জিজ্ঞাসা করে: "ঠিক password দিলে কি login হয়?" মানে কাজটা **হয় কি না**।
   - **Non-functional testing** জিজ্ঞাসা করে: "একসাথে 1,000 জন login করলে কি 2 সেকেন্ডের মধ্যে হয়?" মানে কাজটা **কত ভালো হয়**।

   | Functional testing | Non-functional testing |
   |---|---|
   | Unit, integration, system, smoke, sanity, regression, acceptance | **Performance**, load, stress, volume, scalability, usability, security, compatibility, reliability, recovery |
   | Software কী করে | Software কত ভালোভাবে করে |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আমাদের এমন একটি পরীক্ষা খুঁজতে হবে, যা গতি, স্থিরতা, নিরাপত্তা বা সহজ ব্যবহারের মতো গুণ মাপে।
   - ধাপ ২: **Performance** মানে গতি, response time আর কত memory বা CPU লাগছে। এগুলো গুণ।
   - ধাপ ৩: তাই performance testing non-functional।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Unit testing দেখে একটি ছোট function ঠিক ফল দেয় কি না। এটি functional।
   - (b) Black-box testing একটি **উপায়**: code না দেখে পরীক্ষা করা। এই উপায়ে functional ও non-functional দুটিই করা যায়। তাই একে আলাদা করে non-functional বলা যায় না।
   - (d) Performance testing মেলে, তাই "None of the above" হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Functional = "**কী** করে", Non-functional = "**কেমন** করে"।
   - **Load testing** = স্বাভাবিক ও সর্বোচ্চ প্রত্যাশিত চাপে পরীক্ষা।
   - **Stress testing** = সীমার বেশি চাপ দিয়ে দেখা, কীভাবে ভাঙে আর কীভাবে ফিরে আসে।
   - Load ও stress দুটিই performance testing-এর ভেতরে পড়ে।

   </blockquote>
   </details>

14. **Which of the following testing is also called Acceptance testing?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 CMPCT 42 (ET: N/A)]*  
   (a) Beta testing  
   (b) White-box testing  
   (c) Grey box testing tab  
   (d) Alpha testing

   answer: a — Beta testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Beta testing।** আসল user নিজের জায়গায় চালিয়ে software গ্রহণযোগ্য কি না বলেন, তাই beta testing-কে acceptance testing বলা হয়।

   **আগে বেসিকটা বুঝি**

   **Acceptance** মানে গ্রহণ করা। **Acceptance testing** হলো শেষ level-এর পরীক্ষা, যেখানে প্রশ্ন একটাই: "যাঁদের জন্য software বানানো, তাঁরা কি এটা নেবেন?"

   এই উত্তর সবচেয়ে ভালো দিতে পারেন আসল user। **Beta testing**-এ ঠিক সেটাই হয়: release-এর আগে একদল আসল user নিজের computer বা phone-এ software চালান এবং মতামত দেন।

   Acceptance testing-এর কয়েকটি ধরন আছে, beta তার একটি:

   ![Acceptance testing-এর সাতটি ধরন: UAT, business, contract, regulatory, operational, alpha ও beta testing](images/software-engineering-types-of-acceptance-testing.webp)
   *তালিকায় alpha আর beta দুটিই আছে, খেয়াল করুন। ছবি: GeeksforGeeks।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: White-box আর grey box হলো পরীক্ষার **উপায়** (code কতটা দেখা যায়)। এগুলো বাদ।
   - ধাপ ২: বাকি থাকে alpha আর beta। কড়া হিসাবে দুটিই acceptance testing-এর ধরন, তাই প্রশ্নটি একটু অস্পষ্ট।
   - ধাপ ৩: কিন্তু "গ্রহণ" করেন আসল user, আর আসল user থাকেন beta-তে। তাই সবচেয়ে উপযুক্ত উত্তর **beta testing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) White-box testing-এ code-এর ভেতর দেখা হয়। Acceptance testing-এ user code দেখেন না।
   - (c) Grey box testing-এ ভেতরের কিছুটা জেনে বাইরে থেকে পরীক্ষা হয়। এটি একটি technique। (অপশনের শেষের "tab" শব্দটি ছাপার ভুল।)
   - (d) Alpha testing করেন developer-এর প্রতিষ্ঠানের ভেতরের লোক। তাঁরা আসল গ্রহণকারী নন, তাই beta-র চেয়ে কম মেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Acceptance testing হয় system testing-এর পরে, release-এর আগে।
   - ধরন: UAT (user), BAT (business), CAT (contract), RAT (regulation), OAT (operational), alpha, beta।
   - একটাই বাছতে হলে acceptance testing-এর সাথে **beta** মেলান।
   - Acceptance testing হলো **validation**: সঠিক জিনিসটি বানানো হয়েছে কি না।

   </blockquote>
   </details>

15. **Which is the correct definition of BUG?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 127 (ET: N/A)]*  
   a) A difficult syntax error in a program  
   b) A logical error in a program  
   c) Documenting programs  
   d) All of the above

   answer: b — A logical error in a program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A logical error in a program।** Program চলে, কিন্তু ভেতরের চিন্তার ভুলে ফল ভুল আসে; চারটি অপশনের মধ্যে bug-এর এটাই সবচেয়ে কাছের সংজ্ঞা।

   **আগে বেসিকটা বুঝি**

   Program-এ তিন রকম ভুল হয়:

   | ভুলের ধরন | কখন ধরা পড়ে | উদাহরণ |
   |---|---|---|
   | Syntax error | Compile করার সময়, compiler নিজেই বলে দেয় | `;` বা bracket বাদ পড়া |
   | Run-time error | চলার সময়, program মাঝপথে বন্ধ হয়ে যায় | 0 দিয়ে ভাগ |
   | Logical error | কেউ বলে দেয় না, output পরীক্ষা করে ধরতে হয় | `<=`-এর জায়গায় `<` |

   **Syntax** মানে ভাষার ব্যাকরণ। **Logic** মানে সমাধানের চিন্তা। একটি logical error দেখুন:

   ```c
   int avg = a + b / 2;
   ```

   গড় বের করতে লেখা উচিত ছিল `(a + b) / 2`। ব্যাকরণ ঠিক আছে, তাই compiler কোনো error দেবে না। কিন্তু a = 4, b = 6 দিলে 5 না এসে আসবে 4 + 3 = 7। কারণ `/` আগে হয়, `+` পরে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Bug মানে program-এর ভেতরে লুকিয়ে থাকা ভুল, যা ভুল ফল দেয়।
   - ধাপ ২: Syntax error লুকিয়ে থাকে না। Compiler সাথে সাথে জানায়, আর program চলেই না।
   - ধাপ ৩: Logical error লুকিয়ে থাকে, উপরের `avg`-এর মতো। তাই এটাই **bug**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Syntax error যত "কঠিন"-ই হোক, compiler তা ধরে ফেলে। Bug-এর সংজ্ঞা এটি নয়।
   - (c) Documenting programs মানে comment, manual ইত্যাদি লেখা। এর সাথে bug-এর সম্পর্ক নেই।
   - (d) a আর c ভুল, তাই "All of the above" হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Syntax error → compiler ধরে। Logical error → **testing** করে ধরতে হয়।
   - **Debugging** = bug খুঁজে বের করে ঠিক করা।
   - Error (মানুষের ভুল) → Bug/Defect (code-এর ত্রুটি) → Failure (user-এর দেখা ভুল ফল)।
   - অপশনে "error or defect in a software program" থাকলে সেটাই আরও পূর্ণ সংজ্ঞা।

   </blockquote>
   </details>

16. **Which of the following is the appropriate set of test cases, (A, B) when the part of a program shown is tested by decision condition coverage (branch coverage)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 947]*
   ```c
   if(A OR B) X = X+1;
   else X = X-1;
   ```
   a. {(False, True)}  
   b. {(False, True), (*True, False), (True, True)}  
   c. {(False, True), (True, False)}  
   d. {(False, False), (True, True)}

   answer: d — {(False, False), (True, True)}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) {(False, False), (True, True)}।** শুধু এই set-টি দিলে `if` আর `else` দুটি অংশই একবার করে চলে।

   **আগে বেসিকটা বুঝি**

   আগে code-টি পড়ি:

   - `A` আর `B` দুটি **condition**, প্রতিটি True বা False হতে পারে।
   - `A OR B` হলো পুরো **decision** (সিদ্ধান্ত)। OR-এর নিয়ম: **যেকোনো একটি** True হলেই ফল True। ফল False হয় শুধু যখন **দুটিই** False।
   - ফল True হলে `X = X+1` চলে, False হলে `X = X-1` চলে। এই দুটি রাস্তাকে বলে **branch** (শাখা)।

   **Branch coverage** মানে এমন সব পরীক্ষা বাছা, যাতে প্রতিটি branch অন্তত একবার চলে। না চালালে সেই অংশের ভুল ধরা পড়বে না।

   অপশনের `(A, B)` জোড়া মানে একটি পরীক্ষা। যেমন `(False, True)` মানে A = False, B = True।

   ![A OR B decision থেকে দুটি branch: True হলে X = X+1, False হলে X = X-1; কোন test কোন পথে যায়](images/software-engineering-branch-a-or-b-0016.svg)
   *False-এর পথে যাওয়ার টিকিট মাত্র একটি: (False, False)।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি set-এর প্রতিটি জোড়ায় `A OR B` বের করি (T = True, F = False)।

   | Set | জোড়া (A, B) | `A OR B` | দুটি branch-ই চলল? |
   |---|---|---|---|
   | a | (F,T) | T | না, `else` চলেনি |
   | b | (F,T), (T,F), (T,T) | T, T, T | না, `else` চলেনি |
   | c | (F,T), (T,F) | T, T | না, `else` চলেনি |
   | d | (F,F), (T,T) | F, T | **হ্যাঁ** |

   - ধাপ ২: প্রশ্নে "decision condition coverage"-ও বলা আছে। তার শর্ত: পুরো decision-এর সাথে A আর B **আলাদাভাবেও** True ও False হতে হবে। Set d-তে A একবার F, একবার T; B-ও একবার F, একবার T। তাই শর্ত পূরণ হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) একটাই পরীক্ষা, তাতে ফল True। `X = X-1` কখনো চলে না।
   - (b) তিনটি পরীক্ষা থাকলেও তিনটির ফলই True। সংখ্যা বেশি মানেই coverage বেশি নয়। (`*True`-এর তারকা চিহ্নটি ছাপার ভুল।)
   - (c) A আর B দুটিই True ও False হয়েছে, তবু `A OR B` প্রতিবার True। তাই `else` বাদ পড়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Shortcut: `A OR B`-তে False branch চালাতে `(F,F)` লাগবেই। `A AND B`-তে True branch চালাতে `(T,T)` লাগবেই।
   - 100% branch coverage হলে 100% statement coverage-ও হয়, উল্টোটা সব সময় সত্য নয়।
   - Condition coverage = প্রতিটি ছোট condition T ও F হয়। এতে branch বাদ পড়তে পারে (set c দেখুন)।
   - Decision/condition coverage = condition coverage + branch coverage।
   - Multiple condition coverage = সব combination। 2টি condition-এ $2^2 = 4$ টি test।

   </blockquote>
   </details>

17. **Software goes through a phase in which errors are verified and studied on simulated user environments. This is referred as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 183 (ET: N/A)]*  
   a) Alpha testing  
   b) Beta testing  
   C) Gamma testing  
   d) Delta testing

   answer: a — Alpha testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Alpha testing।** সাজানো user পরিবেশে (simulated user environment) ভুল খুঁজে বিশ্লেষণ করার ধাপটিই alpha testing।

   **আগে বেসিকটা বুঝি**

   **Simulated** মানে আসলের মতো করে সাজানো। Pilot যেমন আসল বিমানে ওঠার আগে simulator-এ অনুশীলন করেন, software-ও তেমনি আসল user-এর হাতে যাওয়ার আগে সাজানো পরিবেশে চালানো হয়।

   এই কাজটি হয় যে প্রতিষ্ঠান software বানিয়েছে, তাদের নিজের জায়গায়। Developer পাশেই থাকেন। কোথাও ভুল হলে একই অবস্থা আবার তৈরি করে ভুলটি ভালোভাবে দেখা যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "errors are verified and studied" মানে ভুল যাচাই ও বিশ্লেষণ। এর জন্য নিয়ন্ত্রিত পরিবেশ সুবিধাজনক।
   - ধাপ ২: "**simulated** user environments" মানে user-এর পরিবেশের নকল। এটাই প্রশ্নের মূল সূত্র।
   - ধাপ ৩: নকল পরিবেশ → **alpha**। প্রশ্নে simulated-এর জায়গায় "live" বা "user's site" থাকলে উত্তর হতো beta।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Beta testing হয় user-এর জায়গায়, **আসল** পরিবেশে।
   - (C) Gamma testing বলতে কোথাও কোথাও release-এর ঠিক আগের শেষ যাচাই বোঝায়। সাজানো পরিবেশের ধাপ এটি নয়।
   - (d) Delta testing নামে software engineering-এ কোনো প্রচলিত ধাপ নেই। গ্রিক অক্ষরের ধারা মেলাতে অপশনটি বসানো।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Alpha | Beta |
   |---|---|---|
   | জায়গা | Developer-এর | User-এর |
   | পরিবেশ | **Simulated** | **Real / live** |
   | কে করেন | ভেতরের দল, অল্প কিছু আমন্ত্রিত user | বাইরের আসল user |
   | Developer পাশে থাকেন? | হ্যাঁ | না |

   - ক্রম: Alpha → Beta → (Gamma, থাকলে) → Release।
   - Alpha ও beta দুটিই acceptance testing-এর ধরন।

   </blockquote>
   </details>

18. **________ is an integration testing that is commonly used when software products are being developed. It is designed as a pacing mechanism for time-critical project, allowing the software team to assess its project on a frequent basis.** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 151 (ET: DU)]*  
   a) Unit testing  
   b) Function testing  
   c) Regression testing  
   d) Smoke testing

   answer: d — Smoke testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Smoke testing।** নতুন build ঘন ঘন, এমনকি প্রতিদিন, দ্রুত পরীক্ষা করে project-এর অবস্থা বোঝার উপায়টির নাম smoke testing।

   **আগে বেসিকটা বুঝি**

   **Build** মানে এ পর্যন্ত লেখা সব code জোড়া লাগিয়ে তৈরি একটি চলার মতো version।

   **Smoke** মানে ধোঁয়া। নতুন একটি যন্ত্রে প্রথমবার বিদ্যুৎ দিয়ে আগে দেখা হয় ধোঁয়া বের হচ্ছে কি না। ধোঁয়া বের হলে আর খুঁটিনাটি পরীক্ষার মানে নেই। Software-এও তাই:

   - নতুন build তৈরি হলো।
   - শুধু সবচেয়ে জরুরি কাজগুলো দ্রুত দেখা হলো: app খোলে তো? Login হয় তো? টাকা পাঠানো যায় তো?
   - একটি জরুরি কাজ নষ্ট থাকলে build ফেরত যায়। সব ঠিক থাকলে বিস্তারিত testing শুরু হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "integration testing" → প্রতিবার নতুন code জোড়া লাগিয়ে পরীক্ষা হয়।
   - ধাপ ২: "**pacing mechanism**" → pace মানে গতি। প্রতিদিন পরীক্ষা হলে দল একটি নিয়মিত তালে এগোয়।
   - ধাপ ৩: "**time-critical project**" আর "assess on a frequent basis" → সময় কম, তাই ঘন ঘন অবস্থা জানা দরকার।
   - ধাপ ৪: Pressman-এর software engineering বইয়ে **smoke testing**-কে এভাবেই পরিচয় করানো হয়: প্রতিদিন build জোড়া লাগিয়ে পুরো product-টি একবার দ্রুত পরীক্ষা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Unit testing একটি module-কে একা দেখে, এটি integration-এর উপায় নয়।
   - (b) Function testing প্রতিটি সুবিধা requirement অনুযায়ী খুঁটিয়ে দেখে। রোজকার দ্রুত যাচাই এটি নয়।
   - (c) Regression testing দেখে code বদলের পর পুরোনো সুবিধা ভেঙেছে কি না। Project-এর গতি ঠিক রাখা এর উদ্দেশ্য নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Smoke testing | Sanity testing |
   |---|---|---|
   | পরিধি | চওড়া কিন্তু অগভীর: পুরো build-এর মূল কাজ | সরু কিন্তু গভীর: শুধু বদলানো অংশ |
   | কখন | প্রতিটি নতুন build-এ | ছোট একটি সংশোধনের পরে |
   | প্রশ্ন | Build কি আরও পরীক্ষার যোগ্য? | সংশোধনটা কি কাজ করেছে? |

   - Smoke testing-এর আরেক নাম **Build Verification Testing (BVT)**।
   - লাভ: integration-এর ঝুঁকি কমে, ভুল দ্রুত ধরা পড়ে, অগ্রগতি মাপা সহজ হয়।
   - এটি বিস্তারিত functional বা regression testing-এর বিকল্প নয়।

   </blockquote>
   </details>

19. **কোন Testing দিয়ে Input-Output ঠিক আছে কিনা বুঝা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) Black-box Testing  
   B) Integration Testing  
   C) White-box testing  
   D) Load Testing

   answer: A — Black-box Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Black-box Testing।** এখানে শুধু input দিয়ে output মেলানো হয়, ভেতরের code দেখা হয় না।

   **আগে বেসিকটা বুঝি**

   একটি ATM-এর কথা ভাবুন। আপনি card ও PIN দেন আর টাকার পরিমাণ লেখেন, এগুলো **input**। Machine টাকা দেয়, এটি **output**। ভেতরে কী code চলছে, আপনি জানেন না। তবু machine ঠিক কাজ করছে কি না, আপনি বলতে পারেন।

   **Black-box testing** ঠিক এভাবে হয়। Software-কে একটি কালো বন্ধ বাক্স ধরা হয়, যার ভেতর দেখা যায় না:

   ![Black box testing: বন্ধ বাক্সে input ঢোকে আর output বের হয়; শুধু input ও output যাচাই করা হয়](images/software-engineering-black-box-testing-input-output.webp)
   *মাঝের বাক্স বন্ধ। যাচাই হয় শুধু input আর output। ছবি: GeeksforGeeks।*

   যেমন একটি যোগ করার program-এর test case:

   | Input | যা আসার কথা | যা এসেছে | ফল |
   |---|---|---|---|
   | 2, 3 | 5 | 5 | Pass |
   | -1, 1 | 0 | 0 | Pass |
   | 10, 20 | 30 | 200 | **Fail** |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে এমন testing, যা দিয়ে input-output ঠিক আছে কি না বোঝা যায়।
   - ধাপ ২: উপরের table-এ আমরা code একবারও দেখিনি, শুধু input আর output মিলিয়েছি।
   - ধাপ ৩: এটাই **black-box testing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Integration Testing দেখে জোড়া লাগানো module-দের মাঝের সংযোগ (interface) ঠিক আছে কি না।
   - (C) White-box testing দেখে code-এর ভেতর: statement, branch, path।
   - (D) Load Testing দেখে অনেক user একসাথে এলে system কেমন চলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Black box = functional = behavioural testing। Requirement দেখে করা হয়, tester-এর programming জানা বাধ্যতামূলক নয়।
   - Technique: equivalence partitioning, boundary value analysis, decision table, cause-effect graph, state transition।
   - White box = structural = glass box। Technique: statement, branch, path coverage, cyclomatic complexity।
   - Grey box = দুটির মিশ্রণ।

   </blockquote>
   </details>

20. **________ is the final stage of the testing process conducted before software release. This is referred as:** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 180 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1008]*  
   a) Alpha testing  
   b) Beta testing  
   c) Gamma testing  
   d) Delta testing

   answer: c — Gamma testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Gamma testing।** Alpha আর beta শেষ হওয়ার পর, release-এর ঠিক আগের চূড়ান্ত যাচাইকে gamma testing বলা হয়।

   **আগে বেসিকটা বুঝি**

   **Release** মানে software সবার জন্য ছাড়া। তার আগে software কয়েক হাত ঘুরে আসে। গ্রিক বর্ণমালার প্রথম তিন অক্ষর alpha (α), beta (β), gamma (γ) দিয়ে এই ধাপগুলোর নাম দেওয়া হয়েছে:

   ![সময়রেখা: Alpha, তারপর Beta, তারপর Gamma, শেষে Release; Gamma সবুজ](images/software-engineering-alpha-beta-gamma-0020.svg)
   *সবুজ ঘরটি দেখুন: release-এর ঠিক আগের ধাপ gamma।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**final stage** ... before software release"। মানে ধারার শেষটি খুঁজছি।
   - ধাপ ২: ক্রম হলো alpha → beta → gamma → release।
   - ধাপ ৩: Release-এর ঠিক আগে **gamma**। তখন software প্রায় চূড়ান্ত, যাকে **release candidate** বলে। নতুন সুবিধা আর যোগ হয় না, শুধু খুব গুরুতর ভুল থাকলে ঠিক করা হয়।

   একটি কথা জেনে রাখুন: gamma সব জায়গায় স্বীকৃত ধাপ নয়, সময়ের অভাবে অনেক project-এ এটি বাদও যায়। তখন beta-ই শেষ ধাপ। এই প্রশ্নে অপশনে gamma আছে, তাই উত্তর gamma।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Alpha testing **প্রথম** ধাপ। প্রতিষ্ঠানের ভেতরের লোক সাজানো পরিবেশে করেন।
   - (b) Beta testing মাঝের ধাপ। আসল user নিজের জায়গায় চালান, আর তাঁদের মতামত অনুযায়ী তখনও পরিবর্তন করা যায়।
   - (d) Delta testing কোনো প্রচলিত ধাপ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Alpha = সাজানো পরিবেশ, ভেতরের লোক।
   - Beta = আসল পরিবেশ, আসল user।
   - Gamma = release-এর আগে শেষ প্রস্তুতি যাচাই, শুধু গুরুতর ভুল ঠিক হয়।
   - তিনটিই system testing-এর পরে হয়।
   - "simulated" → alpha, "live / user's site" → beta, "final stage before release" → gamma।

   </blockquote>
   </details>

21. **Modified software goes through a phase where it is tested in the user’s site or live environment. This is referred as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 967], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 997]*  
   a) Alpha testing  
   b) Beta testing  
   c) Gamma testing  
   d) Delta testing

   answer: b — Beta testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Beta testing।** User-এর নিজের জায়গায়, চলমান আসল পরিবেশে software পরীক্ষা হলে তার নাম beta testing।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের দুটি শব্দ আগে বুঝি:

   - **User's site** = যেখানে user কাজ করেন, যেমন bank-এর একটি শাখা অফিস। Developer-এর অফিস নয়।
   - **Live environment** = যেখানে আসল কাজ চলছে: আসল গ্রাহক, আসল টাকা, আসল network। সাজানো কিছু নয়।

   ধরুন একটি bank-এর software বদলানো হলো। আগে developer নিজের অফিসে দেখলেন, এটি **alpha testing**। তারপর একটি শাখায় বসিয়ে সেখানকার কর্মীদের প্রতিদিনের কাজে ব্যবহার করতে দেওয়া হলো, এটি **beta testing**। কর্মীরা সমস্যা জানালে সব শাখায় দেওয়ার আগেই ঠিক করা যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কোথায়? "user's site" → alpha বাদ, কারণ alpha হয় developer-এর জায়গায়।
   - ধাপ ২: কেমন পরিবেশ? "live environment" → আসল পরিবেশ।
   - ধাপ ৩: User-এর জায়গা + আসল পরিবেশ = **beta testing**। "Modified software" কথাটি শুধু বলছে, software-এ সংশোধনের পরে এই ধাপে আসা হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Alpha testing হয় developer-এর জায়গায়, সাজানো (simulated) পরিবেশে।
   - (c) Gamma testing, যেখানে এটি মানা হয়, release-এর আগের শেষ যাচাই। এটি user-এর চলমান কাজের মধ্যে পরীক্ষা নয়।
   - (d) Delta testing নামে প্রচলিত কোনো ধাপ নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Beta = real user + real data + real environment + **user's site**।
   - অন্য নাম **field testing**। এটি **user acceptance testing**-এর একটি ধরন, মূলত black box।
   - Beta-র সময় developer সাধারণত উপস্থিত থাকেন না।
   - Closed beta = আমন্ত্রিত user, open beta = সবার জন্য খোলা।

   </blockquote>
   </details>

22. **A Non-Functional Software testing is done to check if the user interface is easy to use and understand-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) Security Testing  
   B) Unit testing  
   C) Block Box Testing  
   D) Usability Testing

   answer: D — Usability Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Usability Testing।** User interface বোঝা ও ব্যবহার করা সহজ কি না, সেটা দেখে usability testing।

   **আগে বেসিকটা বুঝি**

   - **User interface (UI)** = পর্দায় user যা দেখেন ও চাপেন: button, menu, লেখা, form।
   - **Non-functional testing** = কাজটা হয় কি না তা নয়, কাজটা *কত ভালোভাবে* হয় তা দেখা। যেমন কত দ্রুত, কত নিরাপদ, কত সহজে।

   একটি form-এ ভুল হলে যদি শুধু লেখা আসে "Error 402", user বুঝবেন না কী করতে হবে। যদি লেখা আসে "Phone নম্বর 11 সংখ্যার হতে হবে", সাথে সাথে বুঝবেন। দুটি form একই কাজ করে, কিন্তু দ্বিতীয়টির **usability** ভালো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Non-Functional" → unit testing বাদ, কারণ সেটি functional।
   - ধাপ ২: "user interface is **easy to use and understand**" → সহজ ব্যবহার, নিরাপত্তা নয়। তাই security testing-ও বাদ।
   - ধাপ ৩: সহজে ব্যবহার করতে পারা = use + ability = **usability testing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Security Testing-ও non-functional, কিন্তু দেখে data আক্রমণ থেকে নিরাপদ কি না।
   - (B) Unit testing-এ developer একটি ছোট code অংশ ঠিক ফল দেয় কি না দেখেন।
   - (C) Black box testing একটি সাধারণ উপায়: code না দেখে পরীক্ষা করা। এটি বিশেষভাবে সহজ ব্যবহার নিয়ে নয়। (অপশনে "Block Box" ছাপার ভুল।)

   **পরীক্ষার জন্য মনে রাখুন**

   - Usability-র পাঁচ গুণ: **learnability, efficiency, memorability, errors, satisfaction**।
   - পদ্ধতি: think-aloud (user মুখে বলতে বলতে কাজ করেন), moderated/unmoderated session, A/B testing, eye-tracking।
   - **Accessibility testing** কাছাকাছি বিষয়: দৃষ্টিহীন বা অন্য প্রতিবন্ধী মানুষ system ব্যবহার করতে পারেন কি না।
   - অন্য non-functional test: performance, load, stress, security, compatibility, reliability, recovery।

   </blockquote>
   </details>

23. **The name of the testing which is done to make sure the existing features are not affected by new changes** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 419], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) Recursive testing  
   B) Regression testing  
   C) Whitebox testing  
   D) Unit testing

   answer: B — Regression testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Regression testing।** Code বদলানোর পর আগের সুবিধাগুলো আগের মতোই চলছে কি না, সেটা দেখাই regression testing।

   **আগে বেসিকটা বুঝি**

   **Regression** মানে পিছিয়ে যাওয়া। Software-এ এর মানে: যা আগে ঠিক ছিল, নতুন পরিবর্তনের পর তা নষ্ট হয়ে যাওয়া।

   কেন এমন হয়? Software-এর অংশগুলো একে অন্যের সাথে জড়িত। ধরুন bank software-এ সুদের হিসাবে একটি ভুল ঠিক করা হলো। একই হিসাব মাসিক statement-ও ব্যবহার করে। এখন সুদ ঠিক, কিন্তু statement ভেঙে গেল।

   তাই পরিবর্তনের পর পুরোনো পরীক্ষাগুলো **আবার** চালানো হয়:

   | Test | পরিবর্তনের আগে | পরিবর্তনের পরে |
   |---|---|---|
   | Login | Pass | Pass |
   | সুদের হিসাব | Fail (bug ছিল) | Pass (ঠিক হলো) |
   | মাসিক statement | Pass | **Fail** (নতুন করে ভাঙল) |

   শেষ লাইনের মতো ঘটনা ধরাই regression testing-এর কাজ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "existing features" → আগে থেকে থাকা সুবিধা।
   - ধাপ ২: "not affected by new changes" → নতুন পরিবর্তনে যেন নষ্ট না হয়।
   - ধাপ ৩: পুরোনো সুবিধা + নতুন পরিবর্তন = **regression testing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Recursive testing নামে প্রচলিত কোনো testing নেই। নামটা regression-এর মতো শোনায়, তাই ফাঁদ।
   - (C) Whitebox testing মানে code-এর ভেতর দেখে পরীক্ষা করা। পরিবর্তনের পর পুরোনো সুবিধা দেখা এর সংজ্ঞা নয়।
   - (D) Unit testing একটি ছোট অংশকে একা পরীক্ষা করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Regression testing হয় **পরিবর্তনের পরে**: bug fix, নতুন সুবিধা, যেকোনো সংশোধন।
   - **Retesting** (confirmation testing) আলাদা: ঠিক করা bug-টি সত্যিই ঠিক হয়েছে কি না, শুধু সেটা দেখে।
   - ধরন: retest-all (সব test), test selection (শুধু প্রভাবিত test), test prioritization (জরুরিগুলো আগে)।
   - বারবার চালাতে হয় বলে **automation**-এর জন্য খুব উপযুক্ত, যেমন Selenium দিয়ে।

   </blockquote>
   </details>

24. **Which kind of software testing strategy starts with testing the fundamental components first?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 216 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2019 NPU PreliAna 419]*  
   A) Top-down testing  
   B) Bottom-up testing  
   C) Stress Testing  
   D) Back to Back testing

   answer: B — Bottom-up testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Bottom-up testing।** সবচেয়ে নিচের মৌলিক (fundamental) module আগে পরীক্ষা করে ধীরে ধীরে উপরে ওঠা হয় বলে এর নাম bottom-up।

   **আগে বেসিকটা বুঝি**

   একটি program-এর module-গুলো ধাপে ধাপে সাজানো থাকে। উপরের module নিচের module-কে call করে, মানে কাজ করতে বলে:

   - **উপরে**: মূল পর্দা বা `main`।
   - **মাঝে**: যেমন "report বানাও" অংশ।
   - **নিচে**: সবচেয়ে মৌলিক কাজ, যেমন database থেকে data পড়া বা যোগফল বের করা। বাকি সবাই এদের উপর নির্ভর করে।

   এগুলো কোন দিক থেকে পরীক্ষা করবেন? দুটি উপায়:

   ![Bottom-up নিচ থেকে উপরে যায় ও driver লাগে; top-down উপর থেকে নিচে যায় ও stub লাগে](images/software-engineering-bottom-up-top-down-0024.svg)
   *বাম পাশের তীর দেখুন: bottom-up শুরু হয় নিচের fundamental module থেকে।*

   Bottom-up-এ নিচের module তৈরি, কিন্তু যে উপরের module তাকে call করবে সেটি নেই। তাই একটি ছোট নকল program লেখা হয়, যা নিচের module-কে call করে test data দেয়। এর নাম **driver**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "fundamental components" মানে মৌলিক অংশ, অর্থাৎ সবচেয়ে **নিচের** module।
   - ধাপ ২: "starts with ... first" মানে শুরু নিচ থেকে।
   - ধাপ ৩: নিচ থেকে শুরু = **bottom-up testing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Top-down testing শুরু হয় **উপরের** মূল module থেকে। নিচের যেগুলো তৈরি হয়নি, তাদের জায়গায় **stub** বসে।
   - (C) Stress Testing-এ ক্ষমতার বেশি চাপ দিয়ে দেখা হয় system কখন ভাঙে। Module কোন ক্রমে পরীক্ষা হবে, তার সাথে সম্পর্ক নেই।
   - (D) Back to Back testing-এ একই program-এর দুই বা বেশি version-এ একই input দিয়ে output মেলানো হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | উপায় | শুরু | নকল module |
   |---|---|---|
   | Top-down | উপরের module | **Stub** |
   | Bottom-up | নিচের module | **Driver** |
   | Sandwich / Hybrid | দুদিক থেকে | Stub ও driver দুটিই |
   | Big-Bang | সব একসাথে | সাধারণত লাগে না, কিন্তু ভুল খোঁজা কঠিন |

   - Top-down-এ তাড়াতাড়ি পুরো system-এর একটি কাঠামো দেখা যায়।
   - Bottom-up-এ মৌলিক module শুরুতেই ভালোভাবে পরীক্ষা হয়, কিন্তু উপরের পর্দা (UI) পরীক্ষা হয় দেরিতে।

   </blockquote>
   </details>

25. **Testing of software with actual data and in actual environment is known as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 419]*  
   A) Regression testing  
   B) Beta testing  
   C) Alpha testing  
   D) None of these

   answer: B — Beta testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Beta testing।** আসল data আর আসল পরিবেশ, এই দুটি একসাথে পাওয়া যায় beta testing-এ।

   **আগে বেসিকটা বুঝি**

   Software পরীক্ষার data দুই রকম:

   - **Test data**: বানানো data, যেমন "Test User 1", টাকা 100।
   - **Actual data**: আসল data, যেমন দোকানের আজকের আসল বিক্রির হিসাব।

   পরিবেশও দুই রকম: developer-এর সাজানো অফিস, অথবা user-এর নিজের কাজের জায়গা।

   ধরুন একটি pharmacy-র জন্য software বানানো হলো। Developer অফিসে বানানো ওষুধের তালিকা দিয়ে দেখলেন, এটি **alpha**। তারপর একটি আসল pharmacy সেটি দিয়ে সারা মাস আসল বিক্রি চালাল, এটি **beta**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "actual data" → বানানো data নয়, তাই alpha মেলে না।
   - ধাপ ২: "actual environment" → user-এর নিজের জায়গা।
   - ধাপ ৩: দুটি মিলে **beta testing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Regression testing দেখে, code বদলের পর পুরোনো সুবিধা ঠিক আছে কি না।
   - (C) Alpha testing হয় developer-এর জায়গায়, নিয়ন্ত্রিত পরিবেশে, সাধারণত test data দিয়ে।
   - (D) Beta testing মেলে, তাই "None of these" হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Alpha testing | Beta testing |
   |---|---|---|
   | জায়গা | Developer-এর | User বা customer-এর |
   | পরিবেশ | Simulated | **Actual / live** |
   | Data | Test data | **Actual data** |
   | কে করেন | ভেতরের লোক | আসল end user |
   | পদ্ধতি | White box ও black box | Black box |

   - দুটিই acceptance testing-এর ধরন। Beta-র আরেক নাম **field testing**।

   </blockquote>
   </details>

26. **Test case is written by-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 249 (ET: N/A)]*  
   A) Tester  
   B) Developer  
   C) Test Engineer  
   D) Designer

   answer: A — Tester  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Tester।** Software-এর কোন কাজ কীভাবে পরীক্ষা হবে তা লিখে রাখা tester-এর মূল দায়িত্ব।

   **আগে বেসিকটা বুঝি**

   **Test case** মানে একটি পরীক্ষার লিখিত নির্দেশনা: কী করতে হবে, কী input দিতে হবে, আর ফল কী আসার কথা। Login page-এর একটি test case:

   | ঘর | মান |
   |---|---|
   | Test case ID | TC-01 |
   | কী দেখা হচ্ছে | ভুল password দিলে login হবে না |
   | Steps | Login page খুলুন, নাম ও ভুল password দিন, Login চাপুন |
   | Expected result | "Wrong password" লেখা আসবে |
   | Actual result | চালানোর পর লেখা হবে |
   | Status | Pass / Fail |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Test case বানাতে requirement document (customer কী চেয়েছে) পড়তে হয়, তারপর প্রতিটি চাওয়ার জন্য পরীক্ষা লিখতে হয়।
   - ধাপ ২: এই কাজ যাঁর পেশা, তিনি **tester**। তিনিই পরে test case চালিয়ে pass বা fail লেখেন।
   - ধাপ ৩: অপশনে "Test Engineer"-ও আছে, যা আসলে tester-এরই আরেক পদবি। দুটি প্রায় একই হলেও পরীক্ষায় সাধারণ ও প্রচলিত শব্দ **Tester**-ই উত্তর ধরা হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Developer code লেখেন। তিনি নিজের code-এর জন্য ছোট **unit test** লেখেন, পুরো software-এর আনুষ্ঠানিক test case নয়।
   - (C) Test Engineer অর্থে ভুল নয়, tester-এরই আরেক নাম। তবে এই প্রশ্নের দেওয়া উত্তর Tester।
   - (D) Designer system-এর কাঠামো বা পর্দার নকশা করেন, পরীক্ষা লেখেন না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Tester / QA → system ও functional test case। Developer → unit test। Developer ও tester মিলে → integration test। End user / client → acceptance test (UAT)।
   - Test case-এর অংশ: ID, description, pre-condition, steps, test data, expected result, actual result, status।
   - **STLC** = Software Testing Life Cycle। এর *test case development* ধাপে test case লেখা হয়।

   </blockquote>
   </details>

27. **testing is performed without knowledge of the internal implementation?** *[49th Special BCS NPU PreliAna 419], [49th Special BCS (Computer Science) NPU PreliAna 832]*  
   (a) White box  
   (b) Black box  
   (c) Unit  
   (d) Integration

   answer: b — Black box  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Black box।** ভেতরের code না জেনে শুধু বাইরে থেকে পরীক্ষা করার নাম black box testing।

   **আগে বেসিকটা বুঝি**

   **Internal implementation** মানে কাজটা ভেতরে কীভাবে করা হয়েছে: কোন ভাষায় লেখা, কী code, কী logic।

   একটি calculator নিন। আপনি 7 × 8 চাপলেন, পর্দায় 56 এল। আপনি জানেন না ভেতরে গুণ করা হয়েছে, নাকি 7-কে আটবার যোগ করা হয়েছে। জানার দরকারও নেই। ফল ঠিক এসেছে, এটুকু যাচাই করাই **black box testing**। বাক্সটি "কালো", মানে ভেতর দেখা যায় না।

   | বিষয় | Black box | White box |
   |---|---|---|
   | Code জানা লাগে? | না | হ্যাঁ |
   | অন্য নাম | Closed box, functional, behavioural | Glass box, clear box, structural |
   | মূলত কে করেন | Tester | Developer |
   | Technique | Equivalence partitioning, boundary value analysis, decision table | Statement, branch, path coverage, cyclomatic complexity |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "without knowledge of the internal implementation" মানে ভেতরের কিছু না জেনে।
   - ধাপ ২: ভেতর না জানা = বন্ধ, কালো বাক্স = **black box**।

   (প্রশ্নের শুরুতে একটি শূন্যস্থান থাকার কথা, ছাপায় সেটি বাদ পড়েছে: "____ testing is performed ...")

   **বাকি অপশনগুলো কেন ভুল**

   - (a) White box ঠিক উল্টো। এখানে code, path আর logic জানতেই হয়।
   - (c) Unit একটি testing **level**: একটি function বা class পরীক্ষা করা। সাধারণত developer করেন, যিনি code জানেন।
   - (d) Integration-ও একটি level। এখানে দেখা হয় module-গুলো একসাথে চলে কি না। "Code না জানা" এর সংজ্ঞা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Code **না** জেনে → black box। Code **জেনে** → white box। **কিছুটা** জেনে → grey box।
   - Unit, integration, system, acceptance হলো level। Black box, white box হলো technique। দুটি গুলিয়ে ফেলবেন না।
   - Black box-এর test আসে requirement থেকে, white box-এর test আসে code থেকে।

   </blockquote>
   </details>

28. **24 defects were found before release and 6 after release. What is the DRE (Defect Removal Efficiency)?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. 80%  
   B. 25%  
   C. 75%  
   D. 20%

   answer: A — 80%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 80%।** মোট 30টি defect-এর মধ্যে 24টিই release-এর আগে ধরা পড়েছে, আর 30-এর মধ্যে 24 মানে 80%।

   **আগে বেসিকটা বুঝি**

   - **Defect** = software-এর ভেতরের ভুল, মানে bug।
   - **Release** = software user-এর হাতে দেওয়া।
   - **Defect Removal Efficiency (DRE)** = সব ভুলের মধ্যে কত ভাগ আমরা user-এর হাতে যাওয়ার **আগেই** ধরতে পেরেছি।

   মাছ ধরার জাল ভাবুন। পুকুরে মোট 30টি মাছ ছিল। জালে উঠেছে 24টি, ফসকে গেছে 6টি। জালটি কত ভালো? 30-এর মধ্যে 24। DRE ঠিক এই হিসাব:

   ![মোট 30টি defect-এর bar; 24টি সবুজ (release-এর আগে, 80%), 6টি লাল (release-এর পরে, 20%)](images/software-engineering-dre-24-6-0028.svg)
   *সবুজ অংশ মোটের কত ভাগ, সেটাই DRE।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Release-এর আগে ধরা পড়েছে E = 24।
   - ধাপ ২: Release-এর পরে ধরা পড়েছে D = 6। এগুলো ফসকে গিয়েছিল।
   - ধাপ ৩: মোট defect = 24 + 6 = 30।
   - ধাপ ৪: আগে ধরা পড়ার ভাগ বের করি:

   $$DRE = \frac{E}{E + D} = \frac{24}{30} = 0.8 = 80\%$$

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 25% আসে 6 ÷ 24 করলে। নিচে মোট সংখ্যা (30) না বসিয়ে 24 বসানোর ভুল।
   - (C) 75% আসে (24 − 6) ÷ 24 করলে। এমন কোনো সূত্র নেই।
   - (D) 20% আসে 6 ÷ 30 করলে। এটি **ফসকে যাওয়া** defect-এর ভাগ, DRE-র উল্টো দিক (1 − DRE)।

   **পরীক্ষার জন্য মনে রাখুন**

   - সূত্র: **DRE = E / (E + D)**। উপরে "আগে ধরা", নিচে "মোট"।
   - আদর্শ মান **1** (100%): একটি defect-ও user-এর কাছে যায়নি। খুব ভালো দলের DRE 95%-এর উপরে থাকে (Capers Jones)।
   - দ্রুত অনুশীলন: আগে 90, পরে 10 হলে DRE = 90/100 = 90%।
   - এক ধাপের DRE: $DRE_i = E_i / (E_i + E_{i+1})$। এখানে $E_i$ হলো ধাপ i-তে ধরা error, আর $E_{i+1}$ হলো ধাপ i-র যে error পরের ধাপে গিয়ে ধরা পড়ল।
   - **Defect density** আলাদা জিনিস: defect সংখ্যা ÷ software-এর size, যেমন প্রতি KLOC (হাজার লাইন code)-এ কতটি।

   </blockquote>
   </details>

29. **'Are we building the right product?' refers to which activity?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Debugging  
   B. Validation  
   C. Inspection  
   D. Verification

   answer: B — Validation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Validation।** "সঠিক **জিনিসটি** বানাচ্ছি তো?" মানে user যা চান সেটাই হচ্ছে কি না, আর এটাই validation।

   **আগে বেসিকটা বুঝি**

   একটি sofa বানাতে দিলেন। দুই রকম যাচাই হতে পারে:

   - কারখানা মাপের কাগজ মিলিয়ে দেখল: দৈর্ঘ্য ঠিক, রং ঠিক, সেলাই ঠিক। কাগজে যা লেখা, হুবহু তাই হয়েছে। এটি **verification**।
   - Sofa ঘরে এল। আপনি বসে দেখলেন আরাম লাগছে কি না, ঘরে মানাচ্ছে কি না। এটি **validation**।

   Sofa কাগজ অনুযায়ী নিখুঁত হয়েও আপনার ঘরের জন্য বেশি বড় হতে পারে। মানে verification-এ pass, validation-এ fail।

   Software-এ "মাপের কাগজ" হলো **specification** (কী বানানো হবে তার লিখিত বর্ণনা)।

   **এবার প্রশ্নটা সমাধান করি**

   Barry Boehm দুটি ছোট প্রশ্ন দিয়ে পার্থক্যটা বুঝিয়েছেন:

   - ধাপ ১: "Are we building the product **right**?" → বানানোর **কাজটা** ঠিকভাবে হচ্ছে তো? → verification।
   - ধাপ ২: "Are we building the **right product**?" → **জিনিসটাই** ঠিক তো? → validation।
   - ধাপ ৩: প্রশ্নে আছে "the **right product**"। তাই উত্তর **validation**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Debugging মানে জানা একটি সমস্যার কারণ code-এ খুঁজে ঠিক করা।
   - (C) Inspection মানে দল মিলে নিয়ম মেনে document বা code পড়ে ভুল খোঁজা। এটি verification-এর একটি উপায়।
   - (D) Verification-এর প্রশ্ন "building the product **right**"। Right শব্দটির জায়গা বদলে দেওয়াই এখানে ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Verification | Validation |
   |---|---|---|
   | কার সাথে মেলায় | Specification, design | User-এর আসল চাহিদা |
   | ধরন | মূলত static (code না চালিয়ে) | মূলত dynamic (code চালিয়ে) |
   | উপায় | Review, walkthrough, inspection | Testing, বিশেষ করে acceptance, alpha, beta |
   | V-model-এ | বাম দিক | ডান দিক |

   - মনে রাখার কৌশল: Validation-এর প্রশ্নে "**right product**" পাশাপাশি থাকে।
   - Verification and Validation-এর standard হলো **IEEE 1012**।
   - Testing দেখায় defect আছে, debugging তা সরায়।

   </blockquote>
   </details>

30. **What is a temporary module that imitates a lower-level module during integration testing called?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Prototype  
   B. Driver  
   C. Stub  
   D. Test oracle

   answer: C — Stub  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Stub।** নিচের যে module এখনো তৈরি হয়নি, তার জায়গায় বসানো ছোট নকল module-এর নাম stub।

   **আগে বেসিকটা বুঝি**

   **Integration testing** মানে আলাদা module জোড়া লাগিয়ে একসাথে পরীক্ষা করা। Program-এর module-গুলো উপর-নিচে সাজানো থাকে: **উপরের** module কাজ করতে বলে (call করে), **নিচের** module কাজটি করে ফল ফেরত দেয়।

   সমস্যা হলো, সব module একসাথে তৈরি হয় না। ধরুন টাকা পাঠানোর পর্দা `payment` তৈরি, কিন্তু নিচের `checkBalance()` এখনো লেখা হয়নি। তখন tester একটি নকল লেখেন:

   ```c
   int checkBalance(int accountNo) {
       return 5000;
   }
   ```

   এটি আসলে কোনো account দেখে না, সব সময় 5000 ফেরত দেয়। তবু এটুকু দিয়েই `payment` পরীক্ষা করা যায়। এই নকলটিই **stub**।

   ![বামে stub: উপরের আসল payment module নিচের নকল stub-কে call করে; ডানে driver: উপরের নকল driver নিচের আসল checkBalance-কে call করে](images/software-engineering-stub-vs-driver-0030.svg)
   *হলুদ ঘর দুটি নকল। Stub থাকে নিচে, driver থাকে উপরে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "temporary module that imitates" → সাময়িক নকল module। তাই উত্তর stub অথবা driver।
   - ধাপ ২: কার নকল? "**lower-level** module" → নিচের module-এর।
   - ধাপ ৩: নিচের module-এর নকল = **stub**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Prototype হলো পুরো software-এর প্রাথমিক নমুনা, যা user-কে দেখিয়ে মতামত নেওয়া হয়।
   - (B) Driver-ও নকল module, কিন্তু **উপরের** module-এর। এটি নিচের আসল module-কে call করে। Bottom-up-এ লাগে।
   - (D) Test oracle হলো সেই উৎস (মানুষ, document বা অন্য program), যা থেকে জানা যায় সঠিক output কী হওয়ার কথা।

   **পরীক্ষার জন্য মনে রাখুন**

   - **S**tub = **S**ubordinate (নিচে), called program, **top-down** integration-এ লাগে।
   - **D**river = **D**ominant (উপরে), calling program, **bottom-up** integration-এ লাগে।
   - Sandwich / hybrid integration-এ stub ও driver দুটিই লাগে।
   - Top-down-এ নিচের অংশ নেই বলে stub, bottom-up-এ উপরের অংশ নেই বলে driver।
   - Unit testing-এর **mock** ও **fake** একই ধারণার আরও উন্নত রূপ, যেমন Java-র Mockito।

   </blockquote>
   </details>

31. **Which testing is done by real users in a real-world environment?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Beta testing  
   B. Regression testing  
   C. Alpha testing  
   D. System testing

   answer: A — Beta testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Beta testing।** আসল user নিজের phone, computer ও network-এ প্রায় তৈরি software চালিয়ে দেখলে সেটি beta testing।

   **আগে বেসিকটা বুঝি**

   একটি mobile banking app-এর যাত্রা ভাবুন:

   - প্রথমে bank-এর নিজের IT ও QA কর্মীরা অফিসে বসে app চালালেন। ভুল পেলেই পাশের developer ঠিক করলেন। এটি **alpha testing**।
   - তারপর app-টি "beta" নামে 5,000 জন আগ্রহী গ্রাহককে দেওয়া হলো। কেউ চালালেন পুরোনো phone-এ, কেউ ধীর internet-এ, কেউ গ্রামে। তাঁরা সমস্যা জানালেন। এটি **beta testing**।
   - সমস্যাগুলো ঠিক করে সবার জন্য app ছাড়া হলো।

   দ্বিতীয় ধাপেই software প্রথমবার বাস্তব পৃথিবীর মুখোমুখি হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "**real users**" → কর্মী বা tester নয়, আসল গ্রাহক।
   - ধাপ ২: "**real-world environment**" → অফিসের lab নয়, গ্রাহকের নিজের জায়গা।
   - ধাপ ৩: দুটি শর্তই মেলে শুধু **beta testing**-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Regression testing মানে code বদলের পর পুরোনো test আবার চালানো, যেন আগের সুবিধা ভেঙে না যায়।
   - (C) Alpha testing করেন প্রতিষ্ঠানের ভেতরের লোক, developer-এর জায়গায়, নিয়ন্ত্রিত পরিবেশে।
   - (D) System testing-এ test team পুরো software-কে requirement-এর সাথে মেলায়, test environment-এ। এটি acceptance testing-এর আগের level।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Alpha | Beta |
   |---|---|---|
   | কে | ভেতরের tester, QA | আসল end user |
   | কোথায় | Developer-এর lab | User-এর নিজের জায়গা |
   | Developer থাকেন? | হ্যাঁ | না |
   | ভুল ঠিক হয় | সাথে সাথে | মতামত জমা করে পরে |

   - মনে রাখার কৌশল: **A**lpha = **A**t developer's site, **B**eta = **B**y the buyer।
   - দুটিই acceptance testing-এর ধরন। ক্রম: unit → integration → system → acceptance (alpha → beta)।
   - Open beta সবার জন্য, closed beta শুধু আমন্ত্রিতদের জন্য।

   </blockquote>
   </details>

32. **Which tool is used for load testing?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. SonarQube  
   B. Apache JMeter  
   C. JUnit  
   D. Selenium

   answer: B — Apache JMeter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Apache JMeter।** অনেক user একসাথে এলে system কেমন চলে, তা নকল user দিয়ে মাপার জন্যই JMeter ব্যবহার হয়।

   **আগে বেসিকটা বুঝি**

   **Load** মানে চাপ। **Load testing** মানে প্রত্যাশিত সংখ্যক user একসাথে এলে software কত দ্রুত ও ঠিকভাবে সাড়া দেয়, তা দেখা। যেমন বেতনের দিনে 10,000 জন একসাথে internet banking-এ ঢুকলে কী হবে?

   পরীক্ষার জন্য 10,000 জন মানুষ জোগাড় করা যায় না। তাই একটি tool লাগে, যা নিজেই হাজার হাজার **নকল user** হয়ে request পাঠায় আর সময় মাপে।

   JMeter-এ এই তিনটি অংশ থাকে:

   - **Thread Group**: কতজন নকল user, কত সময়ে শুরু করবে, কতবার করবে। একটি thread = একজন user।
   - **Sampler**: কী request পাঠাবে, যেমন HTTP, FTP বা JDBC (database)।
   - **Listener**: ফল দেখায় table বা graph-এ, যেমন response time ও error।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন "load testing"-এর tool চায়।
   - ধাপ ২: চারটি অপশনের কাজ আলাদা করি: code পড়া (SonarQube), চাপ দেওয়া (JMeter), function পরীক্ষা (JUnit), browser চালানো (Selenium)।
   - ধাপ ৩: চাপ দেওয়ার tool **Apache JMeter**। এটি Java-তে লেখা, open source, Apache Software Foundation-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) SonarQube code না চালিয়ে শুধু পড়ে bug, নিরাপত্তার ফাঁক ও খারাপ লেখা ধরে। একে static code analysis বলে।
   - (C) JUnit দিয়ে Java-র একটি method বা class পরীক্ষা করা হয় (unit testing)।
   - (D) Selenium নিজে থেকে browser চালায়: button চাপে, form ভরে। এটি web UI-এর functional ও regression testing-এর জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   | কাজ | Tool |
   |---|---|
   | Load / performance testing | **JMeter**, LoadRunner, Gatling, k6, Locust |
   | Web UI automation | Selenium, Cypress, Playwright |
   | Mobile app automation | Appium |
   | Unit testing | JUnit, TestNG (Java), NUnit (.NET), pytest (Python) |
   | Static code analysis | SonarQube, PMD, Checkstyle |
   | API testing | Postman, SoapUI |

   - Load = প্রত্যাশিত চাপ। Stress = সীমার বেশি চাপ। Spike = হঠাৎ চাপ। Soak (endurance) = অনেকক্ষণ ধরে স্বাভাবিক চাপ, memory leak ধরতে।
   - মাপা হয়: response time, throughput (প্রতি সেকেন্ডে কত request), error rate।

   </blockquote>
   </details>

## SDLC Models (29)

1. **Which document records IT incidents and their resolutions?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Purchase requisition  
   B) User manual  
   C) Incident register  
   D) Attendance sheet

   answer: C — Incident register  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Incident register।** IT সেবায় কী সমস্যা হলো আর কীভাবে সমাধান হলো, তা যে খাতায় বা list-এ লেখা থাকে সেটিই incident register।

   **আগে বেসিকটা বুঝি**

   **Incident** মানে অনাকাঙ্ক্ষিত ঘটনা, যাতে কোনো IT সেবা বন্ধ হয় বা খারাপ চলে। যেমন server বন্ধ হয়ে গেল, printer কাজ করছে না, কেউ login করতে পারছেন না।

   **Register** মানে নথিভুক্ত করার খাতা। **Resolution** মানে সমাধান।

   একটি incident register দেখতে এমন হতে পারে:

   | নম্বর | সময় | কী হয়েছে | গুরুত্ব | কে দেখেছেন | সমাধান |
   |---|---|---|---|---|---|
   | 101 | 10:05 | Server বন্ধ | High | রহিম | Power supply বদলানো |
   | 102 | 11:30 | Login হচ্ছে না | Medium | করিম | Password reset |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি জিনিস লেখা থাকার কথা: "IT incidents" আর "their resolutions"।
   - ধাপ ২: উপরের table-এ দুটিই আছে: কী হয়েছে আর কীভাবে ঠিক হলো।
   - ধাপ ৩: তাই উত্তর **incident register** (একে incident log-ও বলে)। পরে একই সমস্যা আবার হলে এই খাতা দেখে দ্রুত সমাধান করা যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Purchase requisition হলো কিছু কেনার অনুমতি চাওয়ার form।
   - (B) User manual হলো system কীভাবে ব্যবহার করতে হয় তার নির্দেশিকা।
   - (D) Attendance sheet-এ থাকে কর্মীদের হাজিরা।

   **পরীক্ষার জন্য মনে রাখুন**

   - ITIL হলো IT সেবা পরিচালনার প্রচলিত নিয়মাবলি। এতে incident-এর ধাপ: identification → logging → categorization → prioritization → diagnosis → escalation → resolution → closure।
   - **Incident** = সেবায় বাধা; লক্ষ্য দ্রুত সেবা চালু করা।
   - **Problem** = এক বা একাধিক incident-এর পেছনের মূল কারণ; লক্ষ্য কারণটি দূর করা।
   - **Change log** = system-এ কী কী অনুমোদিত পরিবর্তন হলো তার হিসাব।
   - **Service desk** = যেখানে user সমস্যা জানান।

   </blockquote>
   </details>

2. **Which maintenance activity is appropriate when a bank must comply with a new regulatory requirement?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Corrective  
   B) Adaptive  
   C) Perfective  
   D) Preventive

   answer: B — Adaptive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Adaptive।** নিয়ম বদলেছে বাইরে থেকে, আর software-কে সেই নতুন নিয়মের সাথে মানিয়ে নিতে হচ্ছে। মানিয়ে নেওয়াই adaptive maintenance।

   **আগে বেসিকটা বুঝি**

   **Software maintenance** মানে software চালু হওয়ার **পরে** তাতে পরিবর্তন করা। কেন পরিবর্তন করছি, তার উপর ভিত্তি করে চার ধরন:

   | ধরন | কেন করা হয় | Bank-এর উদাহরণ |
   |---|---|---|
   | Corrective | ভুল ঠিক করতে | সুদের হিসাব ভুল আসছিল |
   | **Adaptive** | চারপাশ বদলেছে, মানিয়ে নিতে | নতুন tax-এর নিয়ম, নতুন operating system |
   | Perfective | আরও ভালো করতে | Report দ্রুত করা, নতুন পর্দা |
   | Preventive | ভবিষ্যতের সমস্যা ঠেকাতে | এলোমেলো code গুছিয়ে লেখা |

   **Adapt** মানেই মানিয়ে নেওয়া। চারপাশ (environment) বলতে শুধু hardware বা operating system নয়, আইন আর সরকারি নিয়মও।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Software-এ কি কোনো ভুল ছিল? না। তাই corrective নয়।
   - ধাপ ২: User কি আরও ভালো কিছু চেয়েছেন? না। তাই perfective নয়।
   - ধাপ ৩: ভবিষ্যতের সমস্যা ঠেকানো হচ্ছে? না। তাই preventive নয়।
   - ধাপ ৪: "new **regulatory requirement**" মানে নিয়ন্ত্রক সংস্থার (যেমন Bangladesh Bank) নতুন নিয়ম। বাইরের পরিবেশ বদলেছে, তাই **adaptive**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Corrective = user বা tester যে bug পেয়েছেন, তা ঠিক করা।
   - (C) Perfective = নতুন সুবিধা যোগ করা বা গতি ও ব্যবহারের সুবিধা বাড়ানো।
   - (D) Preventive = এখন সমস্যা নেই, তবু code গুছিয়ে রাখা, যেন পরে সমস্যা না হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - আইন, নীতি, OS, hardware, database বদল → **adaptive**।
   - Swanson প্রথমে তিনটি ধরন দেন: corrective, adaptive, perfective। Preventive পরে যোগ হয়।
   - বইয়ের হিসাবে সবচেয়ে বেশি কাজ লাগে **perfective**-এ (পুরোনো জরিপে প্রায় 50 থেকে 60%)।

   </blockquote>
   </details>

3. **In the Software Development Life Cycle (SDLC), which phase primarily identifies user needs and system requirements?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 768]*  
   (a) Requirements analysis  
   (b) Coding  
   (c) Deployment  
   (d) Maintenance

   answer: a — Requirements analysis  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Requirements analysis।** User কী চান আর system-কে কী করতে হবে, তা খুঁজে লিখে ফেলার ধাপটিই requirements analysis।

   **আগে বেসিকটা বুঝি**

   **SDLC** = Software Development Life Cycle, মানে software তৈরির শুরু থেকে শেষ পর্যন্ত ধাপগুলো। বাড়ি বানানোর সাথে মিলিয়ে দেখুন:

   | SDLC-এর ধাপ | বাড়ি বানানোয় | কী পাওয়া যায় |
   |---|---|---|
   | Requirements analysis | মালিক কয়টি ঘর চান, জানা | SRS |
   | Design | নকশা আঁকা | Design document |
   | Coding | ইট গাঁথা | Source code |
   | Testing | সব ঠিক আছে কি না দেখা | Test report |
   | Deployment | মালিক উঠলেন | চালু system |
   | Maintenance | মেরামত | নতুন version |

   **Requirement** মানে চাহিদা। এটি দুই রকম:

   - **Functional**: system কী করবে, যেমন "টাকা পাঠানো যাবে"।
   - **Non-functional**: কত ভালোভাবে করবে, যেমন "3 সেকেন্ডের মধ্যে" বা "নিরাপদে"।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "identifies user needs" → user-এর সাথে কথা বলে চাহিদা জানা। এটি বাড়ির মালিককে জিজ্ঞাসা করার মতো, একদম শুরুর কাজ।
   - ধাপ ২: "system requirements" → চাহিদাগুলো লিখে ফেলা। লেখা document-এর নাম **SRS (Software Requirements Specification)**।
   - ধাপ ৩: দুটি কাজই হয় **requirements analysis** ধাপে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Coding-এ design দেখে program লেখা হয়। চাহিদা তার আগেই ঠিক হয়ে যায়।
   - (c) Deployment-এ তৈরি software user-এর জন্য চালু করা হয়।
   - (d) Maintenance-এ চালু software-এর ভুল ঠিক করা ও উন্নতি করা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: Planning → **Requirements** → Design → Coding → Testing → Deployment → Maintenance।
   - Requirements ধাপের output = **SRS**। পরের সব ধাপ এর উপর দাঁড়ায়।
   - চাহিদা জানার উপায়: interview, questionnaire, brainstorming, observation, prototyping।
   - এই ধাপের ভুল যত দেরিতে ধরা পড়ে, ঠিক করতে তত বেশি খরচ হয়।

   </blockquote>
   </details>

4. **In Scrum, a fixed-length iteration that produces a potentially shippable increment is called a:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 772]*  
   (a) Backlog  
   (b) Sprint  
   (c) Epic  
   (d) Burndown

   answer: b — Sprint  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Sprint।** Scrum-এ নির্দিষ্ট মাপের যে ছোট সময়ে দল ব্যবহারযোগ্য একটি অংশ বানিয়ে ফেলে, তার নাম sprint।

   **আগে বেসিকটা বুঝি**

   **Scrum** হলো কাজ ছোট ছোট ভাগে করে software বানানোর একটি পদ্ধতি। প্রশ্নের তিনটি শব্দ আগে বুঝি:

   - **Iteration** = একই চক্র বারবার করা: পরিকল্পনা, বানানো, দেখানো, আবার পরিকল্পনা।
   - **Fixed-length** = সময় আগে থেকে ঠিক করা, যেমন 2 সপ্তাহ। কাজ শেষ না হলেও সময় বাড়ে না।
   - **Increment** = এই চক্রে যোগ হওয়া নতুন অংশ, যা সত্যিই ব্যবহার করা যায়।

   ![Scrum চক্র: product backlog থেকে sprint planning, sprint backlog, তারপর 1 থেকে 4 সপ্তাহের sprint, প্রতিদিন daily scrum, শেষে increment](images/software-engineering-scrum-sprint-cycle.webp)
   *মাঝের বড় চক্রটি একটি sprint, শেষে বের হয় increment। ছবি: GeeksforGeeks।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "fixed-length iteration" → একটি **সময়কাল** খুঁজছি, কোনো list বা chart নয়।
   - ধাপ ২: "produces a potentially shippable increment" → সময় শেষে user-কে দেওয়ার মতো একটি অংশ তৈরি হয়।
   - ধাপ ৩: Scrum-এ এই সময়কালের নাম **sprint**। দৈর্ঘ্য এক মাস বা তার কম, সাধারণত 1 থেকে 4 সপ্তাহ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Backlog হলো কাজের **তালিকা**, সময়কাল নয়।
   - (c) Epic হলো একটি বড় user story (user-এর চাহিদার ছোট বর্ণনা), যাকে পরে ছোট ছোট story-তে ভাঙা হয়।
   - (d) Burndown হলো একটি **chart**, যা দেখায় আর কত কাজ বাকি।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Product Owner** product backlog-এর ক্রম ঠিক করেন। **Scrum Master** Scrum ঠিকমতো চলতে সাহায্য করেন। **Developers** increment বানান।
   - **Product backlog** = সব চাওয়ার তালিকা। **Sprint backlog** = এই sprint-এর জন্য বাছা কাজ ও পরিকল্পনা।
   - Sprint-এর ভেতরে হয়: sprint planning, daily scrum (15 মিনিট), sprint review, sprint retrospective।
   - একটি sprint শেষ হলেই পরেরটি শুরু হয়।
   - Increment গণ্য হয় "**Definition of Done**" পূরণ হলে।

   </blockquote>
   </details>

5. **Which development model emphasizes short iterations and frequent feedback?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 788]*  
   (a) Waterfall  
   (b) Agile  
   (c) Big bang  
   (d) Pure maintenance

   answer: b — Agile  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Agile।** ছোট ছোট চক্রে কাজ করা আর প্রতি চক্রে customer-এর মতামত নেওয়াই Agile-এর মূল কথা।

   **আগে বেসিকটা বুঝি**

   **Iteration** মানে একটি ছোট কাজের চক্র, সাধারণত 1 থেকে 4 সপ্তাহ। প্রতি চক্রে দল একটু পরিকল্পনা করে, একটু বানায়, একটু পরীক্ষা করে, তারপর customer-কে দেখায়।

   **Feedback** মানে দেখার পর customer-এর মতামত: "এটা ভালো, কিন্তু button-টা বড় করুন।"

   রান্নার সাথে মেলান। একজন রাঁধুনি রান্নার মাঝে মাঝে চেখে লবণ ঠিক করেন, এটি **Agile**। আরেকজন সব রান্না শেষ করে একবারে পরিবেশন করেন, তখন লবণ বেশি হলে আর উপায় নেই, এটি **Waterfall**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "short iterations" → ছোট চক্রে কাজ। Waterfall-এ চক্র নেই, সোজা একটি লাইন।
   - ধাপ ২: "frequent feedback" → বারবার মতামত। এর জন্য customer-কে বারবার চলমান software দেখাতে হয়।
   - ধাপ ৩: দুটিই আছে **Agile**-এ। তাই শেষ দিকেও চাহিদা বদলালে পরের iteration-এ তা যোগ করা যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Waterfall-এ একটি ধাপ শেষ করে পরের ধাপে যাওয়া হয়। Customer software দেখেন প্রায় শেষে।
   - (c) Big bang-এ পরিকল্পনা প্রায় থাকে না। সব শক্তি coding-এ যায়, আর পুরো product একবারে বের হয়।
   - (d) Pure maintenance কোনো development model নয়, শুধু আগের software ঠিকঠাক রাখা।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Agile Manifesto** (2001)-এ আছে 4টি value ও 12টি principle।
   - চার value: individuals and interactions, working software, customer collaboration, responding to change।
   - Agile পদ্ধতি: Scrum, Extreme Programming (XP), Kanban, FDD, DSDM, Crystal।
   - XP-র চর্চা: pair programming (দুজন একসাথে code), test-driven development, continuous integration, small releases।

   </blockquote>
   </details>

6. **Which model is known as linear sequential model?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 861]*  
   (a) Agile  
   (b) Spiral  
   (c) Waterfall  
   (d) V-Model

   answer: c — Waterfall  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Waterfall।** এর ধাপগুলো একটির পর একটি সোজা লাইনে চলে, তাই এর আরেক নাম linear sequential model।

   **আগে বেসিকটা বুঝি**

   নামটি ভাঙলেই উত্তর পাওয়া যায়:

   - **Linear** = সরল রেখার মতো, ঘুরে আসা নেই।
   - **Sequential** = পরপর, একটি শেষ হলে আরেকটি শুরু।

   **Waterfall** মানে জলপ্রপাত। পানি উপর থেকে সিঁড়ির মতো ধাপে ধাপে নিচে নামে, কিন্তু নিজে থেকে উপরে ওঠে না। Waterfall model-ও তাই: Requirements → Design → Coding → Testing → Deployment → Maintenance। এক ধাপের ফল পরের ধাপের শুরু।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কোন model-এ কাজ ঘুরে ঘুরে হয়? Agile আর Spiral-এ। এগুলো linear নয়, বাদ।
   - ধাপ ২: বাকি V-Model আর Waterfall, দুটিই sequential। কিন্তু V-Model-এর পরিচয় হলো প্রতিটি development ধাপের সাথে একটি testing ধাপ জোড়া থাকা।
   - ধাপ ৩: "Linear sequential model" নামটি **waterfall**-এর জন্যই ব্যবহার হয়। আরেক নাম classic life cycle।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Agile ছোট ছোট চক্রে বারবার কাজ করে।
   - (b) Spiral-ও চক্রাকারে চলে, আর প্রতি চক্রে **risk analysis** (ঝুঁকি বিচার) হয়। প্রস্তাব করেন Barry Boehm।
   - (d) V-Model হলো waterfall-এর বর্ধিত রূপ, নাম Verification and Validation model।

   **পরীক্ষার জন্য মনে রাখুন**

   | Model | চেনার উপায় |
   |---|---|
   | Waterfall | Linear sequential, classic life cycle |
   | V-Model | প্রতি ধাপের সাথে testing ধাপ |
   | Spiral | Risk-driven (Boehm) |
   | Prototyping | চাহিদা অস্পষ্ট হলে আগে নমুনা বানানো |
   | RAD | খুব কম সময়, প্রায় 60 থেকে 90 দিন |
   | Incremental | ভাগে ভাগে product দেওয়া |

   - Waterfall-এর উৎস ধরা হয় Winston Royce-এর 1970 সালের paper-কে, যদিও সেখানে "waterfall" শব্দটি নেই।
   - Waterfall ভালো, যখন চাহিদা পরিষ্কার ও স্থির।

   </blockquote>
   </details>

7. **Which of the following is a key principle of "Agile" project management?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 863]*  
   (a) Detailed documentation is more important than working software  
   (b) Following a plan is more important than responding to change  
   (c) Iterative development and customer collaboration  
   (d) Contract negotiation is the primary goal

   answer: c — Iterative development and customer collaboration  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Iterative development and customer collaboration।** Agile ছোট চক্রে বারবার বানায়, আর পুরো সময় customer-কে সাথে রাখে।

   **আগে বেসিকটা বুঝি**

   - **Iterative development** = একবারে সব না বানিয়ে ছোট একটি অংশ বানানো, দেখানো, শোধরানো, তারপর পরের অংশ।
   - **Customer collaboration** = customer-কে শুধু শুরুতে নয়, সব সময় সাথে নিয়ে কাজ করা।

   2001 সালে **Agile Manifesto** নামে একটি ছোট ঘোষণা লেখা হয়। এতে চারটি value আছে। "**over**" মানে বামেরটি ডানেরটির চেয়ে বেশি গুরুত্ব পায় (ডানেরটি একেবারে বাতিল নয়):

   | বেশি গুরুত্ব | over | কম গুরুত্ব |
   |---|---|---|
   | Individuals and interactions | > | Processes and tools |
   | **Working software** | > | Comprehensive documentation |
   | **Customer collaboration** | > | Contract negotiation |
   | **Responding to change** | > | Following a plan |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশন (a) বলছে documentation > working software। Table-এ উল্টো।
   - ধাপ ২: অপশন (b) বলছে plan > change। এটিও উল্টো।
   - ধাপ ৩: অপশন (d) বলছে contract-ই প্রধান। Table-এ customer collaboration উপরে।
   - ধাপ ৪: শুধু (c) table-এর সাথে মেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Agile-এ চলমান software-ই বড় কথা, মোটা document নয়।
   - (b) Agile-এ পরিবর্তন মেনে নেওয়া plan আঁকড়ে থাকার চেয়ে জরুরি।
   - (d) Contract নিয়ে দর-কষাকষি Agile-এর প্রধান লক্ষ্য নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Agile Manifesto: **4 values, 12 principles**, সাল 2001।
   - কিছু principle: তাড়াতাড়ি ও বারবার কাজের software দেওয়া, শেষ দিকেও পরিবর্তন মেনে নেওয়া, ব্যবসার লোক ও developer প্রতিদিন একসাথে কাজ করা, মুখোমুখি কথা বলা।
   - অগ্রগতির প্রধান মাপ হলো **working software**।
   - ফাঁদ: প্রশ্নে প্রায়ই একটি value উল্টে দেওয়া থাকে, যেমন "plan over change"।

   </blockquote>
   </details>

8. **Which of the following explains a Sprint in Scrum methodology?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 883]*  
   (a) A daily meeting for review and planning  
   (b) A fixed-length period to develop a product increment  
   (c) A self-organizing team responsible for development  
   (d) A list of tasks to be completed

   answer: b — A fixed-length period to develop a product increment  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A fixed-length period to develop a product increment।** Sprint হলো একটি বাঁধা সময়, যার শেষে product-এর একটি নতুন ব্যবহারযোগ্য অংশ পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   Sprint শব্দের অর্থ অল্প দূরত্বের জোরে দৌড়। **Scrum** পদ্ধতিতে লম্বা project-কে এমন অনেক ছোট দৌড়ে ভাগ করা হয়। প্রতিটির সময় আগে থেকে বাঁধা, এক মাস বা তার কম।

   ধরুন 2 সপ্তাহের sprint। একটি sprint-এর ভেতরটা এমন:

   ![2 সপ্তাহের একটি sprint-এর সময়রেখা: শুরুতে planning, প্রতিদিন daily scrum, শেষে review ও retrospective, ফলাফল increment](images/software-engineering-sprint-timeline-0040.svg)
   *পুরো নীল বাক্সটিই sprint। Daily scrum তার ভেতরের ছোট একটি সভা মাত্র।*

   **Increment** মানে এই sprint-এ যোগ হওয়া কাজের অংশ, যেমন "login" সুবিধাটি তৈরি ও পরীক্ষিত।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Sprint একটি সময়কাল, তাই উত্তরে "period" ধরনের শব্দ থাকবে।
   - ধাপ ২: সময়টি বাঁধা, তাই "fixed-length"। কাজ শেষ না হলে সময় বাড়ে না, বাকি কাজ product backlog-এ ফেরত যায়।
   - ধাপ ৩: শেষে নতুন অংশ পাওয়া যায়, তাই "product increment"। তিনটিই আছে অপশন **(b)**-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) এটি **Daily Scrum**-এর কাছাকাছি: sprint-এর ভেতরে প্রতিদিন 15 মিনিটের সভা।
   - (c) এটি **Scrum Team**-এর বর্ণনা, মানে কাজ করার মানুষজন।
   - (d) এটি **backlog**, মানে কাজের তালিকা।

   **পরীক্ষার জন্য মনে রাখুন**

   | Scrum event | সর্বোচ্চ সময় (এক মাসের sprint-এ) | কেন |
   |---|---|---|
   | Sprint planning | 8 ঘণ্টা | কী কাজ হবে ঠিক করা |
   | Daily scrum | 15 মিনিট | অগ্রগতি দেখা |
   | Sprint review | 4 ঘণ্টা | তৈরি অংশ দেখানো |
   | Sprint retrospective | 3 ঘণ্টা | কাজের ধরন আরও ভালো করা |

   - তিন artifact: product backlog, sprint backlog, increment।
   - তিন দায়িত্ব: Product Owner, Scrum Master, Developers।
   - Sprint বাতিল করতে পারেন শুধু **Product Owner**।

   </blockquote>
   </details>

9. **(b) What is the advantage of the Agile methodology over the Waterfall methodology?** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 235]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Agile-এ ছোট ছোট ভাগে চলমান software পাওয়া যায় আর মাঝপথে চাহিদা বদলানো সহজ; Waterfall-এ দুটিই কঠিন।**

   **আগে বেসিকটা বুঝি**

   **Methodology** মানে software বানানোর কাজটা কীভাবে সাজানো হবে, তার পদ্ধতি।

   - **Waterfall**: একটি ধাপ পুরো শেষ করে পরের ধাপে যাওয়া। Requirements → Design → Coding → Testing → Deployment → Maintenance। Customer চলমান software দেখেন প্রায় শেষে।
   - **Agile**: কাজকে 1 থেকে 4 সপ্তাহের ছোট চক্রে (**sprint** বা iteration) ভাগ করা। প্রতিটি চক্রে একটু পরিকল্পনা, একটু বানানো, একটু পরীক্ষা, তারপর customer-কে দেখানো।

   ![উপরে Waterfall: customer শুধু শুরু ও শেষে; নিচে Agile: চারটি sprint, প্রতিটির শেষে customer-এর feedback](images/software-engineering-agile-vs-waterfall-feedback-0041.svg)
   *কমলা তীরগুলো দেখুন: Agile-এ customer প্রতি sprint-এর শেষে মতামত দেন।*

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন কাজ শুরুর তিন মাস পরে customer বললেন, "login-এ OTP লাগবে।" Waterfall-এ তখন হয়তো coding শেষের দিকে, ফিরে গিয়ে SRS, design আর code তিনটিই বদলাতে হবে। Agile-এ এটি পরের sprint-এর কাজ হিসেবে ঢুকে যায়। এখান থেকেই সুবিধাগুলো আসে:

   - **পরিবর্তন সহজ:** নতুন চাহিদা পরের sprint-এ যোগ করা যায়।
   - **আগে আগে ফল:** customer শুরু থেকেই ব্যবহারযোগ্য অংশ পান।
   - **নিয়মিত feedback:** বোঝার ভুল এক sprint পরেই ধরা পড়ে, মাসের পর মাস পরে নয়।
   - **ঝুঁকি কম:** প্রতি sprint-এ testing হয়, তাই bug তাড়াতাড়ি ও কম খরচে ঠিক হয়।
   - **দলের সমন্বয় ভালো:** প্রতিদিনের ছোট সভায় সবাই জানেন কে কী করছেন।

   **পরীক্ষার জন্য মনে রাখুন**

   - এক লাইনে: Waterfall = **linear, fixed**; Agile = **iterative, flexible**।
   - Waterfall ভালো যখন চাহিদা পরিষ্কার ও স্থির। Agile ভালো যখন চাহিদা বদলাতে পারে।
   - Agile framework: Scrum, Kanban, Extreme Programming (XP)।
   - Agile Manifesto (2001)-এর চার value: individuals and interactions, working software, customer collaboration, responding to change।
   - Waterfall-এর আরেক নাম *linear sequential model*।

   </blockquote>
   </details>

10. **Key disadvantage of the sequential waterfall model is:** *[49th Special BCS NPU PreliAna 419], [49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 857]*  
   (a) Lack of documentation  
   (b) Overlapping phases  
   (c) Lack of client feedback  
   (d) Too many prototypes

   answer: c — Lack of client feedback  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Lack of client feedback।** Client চলমান software দেখেন প্রায় শেষে, তাই মাঝপথে মতামত দেওয়ার সুযোগ থাকে না।

   **আগে বেসিকটা বুঝি**

   **Sequential waterfall model**-এ কাজ একটির পর একটি ধাপে হয়, পেছনে ফেরা নেই:

   | ধাপ | Client কি থাকেন? |
   |---|---|
   | Requirements (কী চাই) | হ্যাঁ |
   | Design (নকশা) | প্রায় না |
   | Coding | না |
   | Testing | প্রায় না |
   | Deployment (হাতে দেওয়া) | হ্যাঁ |

   **Client feedback** মানে কাজ দেখে client-এর মতামত। Table-এ দেখুন, মাঝের লম্বা সময়ে client প্রায় নেই।

   দরজিকে জামার মাপ দিয়ে এলেন, আর তিন মাস পরে একবারে তৈরি জামা পেলেন। মাঝে একবারও গায়ে দিয়ে দেখেননি। ঢিলা হলে তখন আর সহজে ঠিক করা যায় না। Waterfall-এর সমস্যা এটাই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Key **disadvantage**" → waterfall-এর আসল দুর্বলতা খুঁজছি।
   - ধাপ ২: (a), (b), (d) তিনটিই এমন কথা, যা waterfall-এ ঘটেই না। তাই দুর্বলতা হতে পারে না।
   - ধাপ ৩: Client শেষে গিয়ে "এটা তো চাইনি" বললে ফেরা কঠিন ও খরচের। তাই উত্তর **lack of client feedback**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Waterfall-এ বরং **অনেক** documentation হয়: SRS, design document, test plan। এটি এর শক্তির দিক।
   - (b) Waterfall-এ ধাপগুলো একটির উপর আরেকটি পড়ে না। একটি শেষ হলে তবেই পরেরটি।
   - (d) Prototype মানে আগেভাগে বানানো নমুনা। এটি prototyping model-এর বিষয়, waterfall-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - সুবিধা: সহজে বোঝা যায়, ধাপ ও milestone পরিষ্কার, documentation ভালো, ছোট ও স্থির চাহিদার project-এ উপযুক্ত।
   - অসুবিধা: feedback কম, পরিবর্তন কঠিন, testing দেরিতে, শেষের আগে চলমান software নেই, বড় ও অস্পষ্ট project-এ ঝুঁকি বেশি।
   - **Iterative waterfall model**-এ আগের ধাপে ফেরার পথ (feedback path) যোগ করা হয়।

   </blockquote>
   </details>

11. **What is the major drawback of waterfall Model?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) It is difficult to manage  
   (b) It requires too many resources  
   (c) It is inflexible and not suitable for changing requirements  
   (d) It lacks proper documentation

   answer: c — It is inflexible and not suitable for changing requirements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) It is inflexible and not suitable for changing requirements।** Waterfall-এ চাহিদা শুরুতেই পাকা করা হয়, তাই পরে বদলাতে গেলে প্রায় সব ধাপ আবার করতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Requirement** = customer software-এর কাছে কী চান।
   - **Inflexible** = যা সহজে বদলানো যায় না।
   - **Waterfall model** = একটি ধাপ পুরো শেষ করে পরের ধাপ। যেমন বহুতল ভবন: ভিত্তি, তারপর একতলা, তারপর দোতলা। দশতলায় উঠে ভিত্তি বদলাতে চাইলে নিচ থেকে সব ভাঙতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন testing চলছে, তখন customer বললেন, "হিসাব টাকার সাথে dollar-এও দেখাতে হবে।" কী কী করতে হবে?

   - ধাপ ১: SRS (চাহিদার document) আবার লিখতে হবে।
   - ধাপ ২: Design আর database বদলাতে হবে।
   - ধাপ ৩: Code বদলে আবার পুরো testing করতে হবে।

   একটি ছোট চাওয়ার জন্য প্রায় সব ধাপে ফিরতে হলো। বাস্তবে চাহিদা প্রায়ই বদলায়, তাই এই **অনমনীয়তাই** সবচেয়ে বড় দুর্বলতা, অপশন **(c)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Waterfall চালানো বরং সহজ, কারণ প্রতিটি ধাপের শুরু, শেষ আর ফল পরিষ্কার।
   - (b) বেশি resource লাগা waterfall-এর পরিচিত অভিযোগ নয়।
   - (d) Waterfall-এ প্রতি ধাপে document তৈরি হয়। Documentation এর শক্তি, দুর্বলতা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | পরিস্থিতি | উপযুক্ত model |
   |---|---|
   | চাহিদা পরিষ্কার ও স্থির | Waterfall |
   | চাহিদা অস্পষ্ট, আগে দেখাতে হবে | Prototyping |
   | বড় ও ঝুঁকিপূর্ণ project | Spiral |
   | চাহিদা বারবার বদলায় | Agile |
   | প্রতি ধাপের সাথে testing পরিকল্পনা | V-Model |
   | সময় খুব কম, তৈরি component আছে | RAD |

   - Waterfall-এর drawback হিসেবে প্রশ্নে আসে: inflexible, client feedback কম, testing দেরিতে, শেষের আগে চলমান software নেই।

   </blockquote>
   </details>

12. **ধরুন একটি প্রজেক্ট ডেভেলপমেন্ট করবেন এতে আনুষাঙ্গিক অনেক কিছুই প্রয়োজন। একটি প্রজেক্ট ডেভেলপ করা পরিপূর্ণ ভাবে করা সম্ভব না সে ক্ষেত্রে এর কস্টিং বা বাজেট সাশ্রয়ী করা দরকার এর জন্যে agile বা waterfall প্রজেক্ট ডেভেলপ করার ক্ষেত্রে আপনি কোনটি নির্বাচন করবেন? কেন করবেন ব্যাখ্যা করুন।** *[Petrobangla Sub-Assistant Engineer 07.06.2024 CMPCT 475 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Agile।** পুরো project একবারে করা যখন সম্ভব নয় আর বাজেটও সীমিত, তখন জরুরি অংশ আগে বানিয়ে ধাপে ধাপে এগোনোই সাশ্রয়ী, আর সেটিই Agile।

   **আগে বেসিকটা বুঝি**

   - **Waterfall**: সব চাহিদা শুরুতে ঠিক করে একটির পর একটি ধাপ শেষ করা। ব্যবহার করার মতো software পাওয়া যায় শেষে।
   - **Agile**: ছোট চক্রে (**sprint**, সাধারণত 1 থেকে 4 সপ্তাহ) কাজ করা। প্রতি sprint-এ একটি ব্যবহারযোগ্য অংশ তৈরি হয় আর customer দেখে মতামত দেন।

   ধরুন একটি দোকানের software-এ 10টি সুবিধা দরকার, কিন্তু টাকা আছে 6টির মতো।

   | টাকা ফুরালে | Waterfall | Agile |
   |---|---|---|
   | কী হাতে থাকে | অর্ধেক লেখা code, কিছুই চলে না | সবচেয়ে জরুরি 6টি সুবিধা, চলছে |
   | কাজে লাগে? | না | হ্যাঁ |

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের দুটি শর্ত ধরে উত্তর সাজান:

   - ধাপ ১: "পরিপূর্ণভাবে করা সম্ভব না" → সবটা একবারে জানা বা করা যাচ্ছে না। Waterfall-এ শুরুতেই সব চাহিদা জানতে হয়, তাই মেলে না। Agile অল্প জেনেও শুরু করতে পারে।
   - ধাপ ২: "বাজেট সাশ্রয়ী" → টাকা নষ্ট হয় মূলত দেরিতে ধরা ভুলে। Waterfall-এ ভুল বোঝা ধরা পড়ে testing-এর সময়, তখন design ও code আবার করতে হয়। Agile-এ এক sprint পরেই ধরা পড়ে, তাই নষ্ট হয় বড়জোর এক sprint-এর কাজ।
   - ধাপ ৩: Agile-এ কাজ গুরুত্ব অনুযায়ী সাজানো থাকে। দামি অথচ কম দরকারি কাজ সহজেই বাদ দেওয়া যায়।

   **লিখিত উত্তরের জন্য:** আমি Agile নির্বাচন করব। কারণ: (১) অগ্রাধিকার অনুযায়ী ধাপে ধাপে কাজ, (২) দ্রুত ব্যবহারযোগ্য ফল, (৩) নিয়মিত feedback-এ ভুল ও অপচয় কম, (৪) চাহিদা বদলালে খরচ কম।

   তবে চাহিদা একদম পরিষ্কার ও স্থির হলে এবং চুক্তিতে বাজেট বাঁধা থাকলে waterfall-এ হিসাব করা সহজ। Agile-এর জন্য customer-কে নিয়মিত সময় দিতে হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Waterfall | Agile |
   |---|---|---|
   | চলন | Linear, sequential | Iterative, incremental |
   | চাহিদা | শুরুতে স্থির | মাঝে বদলানো যায় |
   | Customer থাকেন | মূলত শুরু ও শেষে | প্রতি sprint-এ |
   | দেরিতে বদলের খরচ | অনেক বেশি | তুলনামূলক কম |
   | উপযুক্ত | স্থির, পরিষ্কার project | অস্পষ্ট বা বদলানো চাহিদা |

   - Agile framework: Scrum, Kanban, XP।

   </blockquote>
   </details>

13. **How many steps in waterfall model?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 22 (ET: BIBM)]*  
   (a) 5  
   (b) 6  
   (c) 7  
   (d) 8

   answer: b — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 6।** Waterfall model-এর সবচেয়ে প্রচলিত রূপে ছয়টি ধাপ ধরা হয়।

   **আগে বেসিকটা বুঝি**

   **Waterfall model** মানে software বানানোর কাজকে পরপর কয়েকটি ধাপে ভাগ করা। একটি ধাপ শেষ না হলে পরেরটি শুরু হয় না। ছয়টি ধাপ হলো:

   - **Requirements**: user কী চান তা জেনে লেখা। লেখা document-এর নাম SRS।
   - **Design**: কীভাবে বানানো হবে তার নকশা, database-সহ।
   - **Development**: code লেখা।
   - **Testing**: ভুল খুঁজে বের করা।
   - **Deployment**: user-এর কাছে চালু করা।
   - **Maintenance**: চালু হওয়ার পরে ভুল ঠিক করা ও বদলানো।

   ![Waterfall model-এর ছয়টি ধাপ সিঁড়ির মতো: Requirements, Design, Development, Testing, Deployment, Maintenance](images/software-engineering-waterfall-model-phases.webp)
   *উপর থেকে নিচে গুনে দেখুন, মোট ছয়টি। ছবি: GeeksforGeeks।*

   **মনে রাখার সহজ উপায়**

   ধাপগুলোর প্রথম অক্ষর: **R-D-D-T-D-M**। একটি দোকান খোলার মতো ভাবুন: কী দরকার জানা (R), নকশা (D), বানানো (D), পরীক্ষা (T), উদ্বোধন (D), দেখাশোনা (M)।

   একটি সতর্কতা: সব বইয়ে সংখ্যাটি এক নয়। কেউ কিছু ধাপ জোড়া দিয়ে 5টি বলেন, কেউ ভেঙে 7টি বলেন। তবে বেশির ভাগ জায়গায় 6টি ধরা হয়, তাই এই প্রশ্নের উত্তর 6।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 5 আসে যখন দুটি ধাপ এক করে ধরা হয়, যেমন testing ও deployment একসাথে।
   - (c) 7 আসে যখন একটি ধাপ বাড়িয়ে ধরা হয়, যেমন শুরুতে feasibility study। Royce-এর 1970 সালের paper-এও 7টি ধাপ ছিল।
   - (d) 8 ধাপের waterfall প্রচলিত নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - অন্য নাম: linear sequential model, classic life cycle।
   - উৎস হিসেবে ধরা হয় **Winston Royce, 1970**।
   - প্রতিটি ধাপ শেষে একটি ফল থাকে: SRS → design document → code → test report।
   - মূল waterfall-এ পেছনে ফেরার পথ নেই। **Iterative waterfall**-এ আছে।

   </blockquote>
   </details>

14. **Which of the following is an appropriate category of system maintenance performed for the purpose of modifying the system to cope with changes in the software environment?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 113 (ET: N/A)]*  
   a) Preventive maintenance  
   b) Corrective maintenance  
   c) Adaptive maintenance  
   d) Perfective maintenance

   answer: c — Adaptive maintenance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Adaptive maintenance।** চারপাশের software বদলে গেলে system-কে তার সাথে মানিয়ে নেওয়ার কাজই adaptive maintenance।

   **আগে বেসিকটা বুঝি**

   **Maintenance** মানে system চালু হওয়ার পরে তাতে পরিবর্তন করা।

   **Software environment** মানে আপনার program যেসব জিনিসের উপর ভর করে চলে: operating system, database, compiler, browser, অন্য যুক্ত software।

   ধরুন আপনার phone-এ একটি app ভালোই চলছিল। Phone-এর Android নতুন version হলো, আর app খুলছে না। App-এর code-এ কোনো ভুল হয়নি, **চারপাশ** বদলেছে। এখন app-টিকে নতুন Android-এর উপযোগী করাই **adaptive maintenance**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "modifying the system" → system-এ পরিবর্তন হচ্ছে।
   - ধাপ ২: কেন? "to **cope with changes** in the software **environment**" → চারপাশের বদলের সাথে মানিয়ে নিতে।
   - ধাপ ৩: Adapt = মানিয়ে নেওয়া। তাই **adaptive maintenance**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Preventive maintenance-এ আগেভাগে code গুছানো হয় (refactoring), যেন ভবিষ্যতে সমস্যা না হয়।
   - (b) Corrective maintenance-এ user-এর জানানো bug ঠিক করা হয়।
   - (d) Perfective maintenance-এ নতুন সুবিধা যোগ বা গতি বাড়ানো হয়, কারণ user আরও ভালো চান।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Corrective** = ভুল ঠিক, **Adaptive** = মানিয়ে নেওয়া, **Perfective** = আরও ভালো করা, **Preventive** = আগেভাগে ঠেকানো।
   - Environment-এর মধ্যে OS, hardware, database ছাড়াও আইন ও ব্যবসার নিয়ম পড়ে।
   - বইয়ের হিসাবে সবচেয়ে বেশি কাজ লাগে perfective-এ (প্রায় 50% বা তার বেশি)।
   - পুরো জীবনচক্রে maintenance-এই সাধারণত সবচেয়ে বেশি খরচ হয়।
   - পুরোনো (legacy) system-এ **reverse engineering** (code দেখে নকশা বের করা) ও **re-engineering** (নতুন করে গড়া) লাগে।

   </blockquote>
   </details>

15. **A branch office, location or other data processing centers, where a newly developed system is used under normal operating conditions for several months, to test it, is called:** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 173 (ET: N/A)]*  
   a) Beta test data  
   b) String test data  
   c) Alpha test data  
   d) System test data

   answer: a — Beta test data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Beta test data।** আসল শাখা অফিসে স্বাভাবিক কাজের মধ্যে কয়েক মাস চালিয়ে দেখা মানে beta test, আর সেই সময়ের data হলো beta test data।

   **আগে বেসিকটা বুঝি**

   একটি bank নতুন software বানাল। একবারে 500 শাখায় দিলে বিপদ হতে পারে। তাই আগে **একটি** শাখায় দিয়ে কয়েক মাস আসল কাজ চালানো হলো। এই শাখাটিকে বলে **beta test site**, আর কাজটিকে বলে **beta testing**।

   Software-এর পরীক্ষা কয়েক ধাপে হয়, প্রতি ধাপে data-ও আলাদা:

   | পরীক্ষা | কোথায় | Data |
   |---|---|---|
   | String test | Developer-এর কাছে | কয়েকটি সম্পর্কিত program একসাথে পরীক্ষার data |
   | System test | Test environment | পুরো system পরীক্ষার data |
   | Alpha test | Developer-এর প্রতিষ্ঠানে | ভেতরের পরীক্ষার data |
   | **Beta test** | Branch বা user-এর জায়গা | আসল কাজের data |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "A **branch office**, location..." → developer-এর জায়গা নয়, user-এর জায়গা।
   - ধাপ ২: "under **normal operating conditions**" → সাজানো নয়, প্রতিদিনের আসল কাজ।
   - ধাপ ৩: "for several months, to **test** it" → লম্বা সময় ধরে পরীক্ষা, এখনো চূড়ান্ত নয়।
   - ধাপ ৪: তিনটিই মেলে **beta**-র সাথে।

   প্রশ্নের ভাষা একটু এলোমেলো: বর্ণনাটি আসলে একটি *জায়গার* (beta test site), কিন্তু অপশনে আছে "data"। অপশনগুলোর মধ্যে beta-ই মেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) String test-এ পরস্পর নির্ভরশীল কয়েকটি program (একটি "string") একসাথে পরীক্ষা হয়, পুরো system test-এর আগে।
   - (c) Alpha test হয় developer-এর জায়গায়, নিয়ন্ত্রিত পরিবেশে।
   - (d) System test করে test team, test environment-এ, user-এর হাতে যাওয়ার আগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Branch / user's site + normal conditions = **beta**।
   - ক্রম: string (integration) → system → alpha → beta।
   - Beta-তে developer সাধারণত থাকেন না, পরিবেশ নিয়ন্ত্রিত নয়। আরেক নাম field testing।
   - Alpha ও beta দুটিই acceptance testing-এর ধরন।

   </blockquote>
   </details>

16. **________ is natural language statements that look like programming code.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 163 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001]*  
   A) Source code  
   B) Object code  
   C) Pseudo code  
   D) IPO chart

   answer: C — Pseudo code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Pseudo code।** সাধারণ English বাক্য, কিন্তু সাজানো program-এর মতো করে, একেই pseudocode বলে।

   **আগে বেসিকটা বুঝি**

   **Pseudo** মানে নকল। তাই pseudocode মানে "নকল code": দেখতে code-এর মতো, কিন্তু computer এটি চালাতে পারে না। এটি লেখা হয় **মানুষের** জন্য, যেন আসল code লেখার আগে চিন্তাটা গুছিয়ে নেওয়া যায়।

   একই কাজের দুটি রূপ দেখুন। Pseudocode:

   ```text
   READ marks
   IF marks >= 40 THEN
       PRINT "Pass"
   ELSE
       PRINT "Fail"
   END IF
   ```

   আসল C code:

   ```c
   scanf("%d", &marks);
   if (marks >= 40) printf("Pass");
   else printf("Fail");
   ```

   প্রথমটি English জানলেই পড়া যায়, সেখানে `;` বা `&`-এর নিয়ম নেই। দ্বিতীয়টিতে একটি `;` বাদ গেলেও compile হবে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "**natural language** statements" → মানুষের ভাষার বাক্য, যেমন English।
   - ধাপ ২: "look like **programming code**" → কিন্তু দেখতে code-এর মতো।
   - ধাপ ৩: উপরের প্রথম লেখাটি ঠিক তাই। উত্তর **pseudo code**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Source code হলো C বা Java-র মতো ভাষায় লেখা আসল program, যার কঠোর নিয়ম (syntax) আছে।
   - (B) Object code হলো compiler-এর বানানো machine-এর ভাষা, 0 আর 1। মানুষ সহজে পড়তে পারে না।
   - (D) IPO chart হলো একটি ছক, যেখানে Input, Process, Output আলাদা ঘরে লেখা থাকে। এটি code-এর মতো বাক্য নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Pseudocode-এর নির্দিষ্ট কোনো syntax নেই, compile বা run করা যায় না।
   - Logic পরিকল্পনার উপায়: algorithm, **pseudocode** (লেখা), **flowchart** (ছবি), decision table, structure chart, IPO chart।
   - Flowchart চিহ্ন: oval = start/stop, rectangle = process, diamond = decision, parallelogram = input/output।
   - ধারা: pseudocode → source code → (compiler) → object code।

   </blockquote>
   </details>

17. **The process of making object code form one system work on another type of system is called ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 162 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001], [Combined Bank Officer (IT) 2020 NPU PreliAna 964]*  
   A) Porting  
   B) Designing  
   C) Developing  
   D) Coding

   answer: A — Porting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Porting।** এক ধরনের system-এর program অন্য ধরনের system-এ চালানোর উপযোগী করার কাজকেই porting বলে।

   **আগে বেসিকটা বুঝি**

   - **Source code** = মানুষের লেখা program, যেমন C-তে।
   - **Object code** = compiler সেটিকে যে machine-এর ভাষায় বদলে দেয়।
   - **System / platform** = CPU আর operating system মিলে যে পরিবেশ, যেমন Windows computer বা Android phone।

   প্রতিটি CPU-র নিজের নির্দেশের ভাষা আছে, প্রতিটি operating system-এর নিজের নিয়ম আছে। তাই Windows-এর জন্য বানানো program সরাসরি phone-এ চলে না। যে কাজ করে একে নতুন জায়গায় চালানো হয়, সেটিই **porting**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "from one system" → "on another type of system"। মানে এক platform থেকে আরেক platform-এ নেওয়া।
   - ধাপ ২: নতুন কিছু বানানো হচ্ছে না, আগে থেকে থাকা জিনিসকে মানিয়ে নেওয়া হচ্ছে। তাই designing, developing, coding বাদ।
   - ধাপ ৩: এই কাজের নাম **porting**। বাস্তবে সাধারণত source code দরকারমতো বদলে নতুন system-এর জন্য আবার compile করা হয়।

   মনে রাখার উপায়: port মানে বন্দর। জাহাজ যেমন এক বন্দর থেকে মাল আরেক বন্দরে নেয়, porting তেমনি program-কে এক platform থেকে আরেকটিতে নেয়। (প্রশ্নে "form" ছাপার ভুল, হবে "from"।)

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Designing মানে বানানোর আগে system-এর কাঠামো পরিকল্পনা করা।
   - (C) Developing মানে নতুন software তৈরির পুরো কাজ।
   - (D) Coding মানে programming ভাষায় নির্দেশ লেখা।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Portability** = software কত সহজে এক platform থেকে আরেকটিতে নেওয়া যায়। এটি ISO 9126 মডেলে software quality-র একটি গুণ।
   - Java portable, কারণ **bytecode** যেকোনো JVM-এ চলে ("write once, run anywhere")।
   - C source পর্যায়ে portable: একই code প্রতিটি machine-এ আবার compile করতে হয়।
   - **Cross compiler** এক machine-এ চলে, কিন্তু অন্য machine-এর জন্য code বানায়।
   - Compiler → object code, linker → executable, loader → memory-তে তোলে।

   </blockquote>
   </details>

18. **Programmers being roughly out the logic they will use in the ________ stage of software SDLC.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000]*  
   A) Design  
   B) Development  
   C) Implementation  
   D) Testing

   answer: A — Design  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Design।** Code লেখার আগে logic-এর খসড়া করা হয় design ধাপে।

   **আগে বেসিকটা বুঝি**

   - **Logic** = কাজটি কোন ধাপে, কোন শর্তে হবে, সেই চিন্তা।
   - **Rough out** = খসড়া করা, মোটামুটি রূপ দাঁড় করানো।
   - **SDLC** = software তৈরির ধাপগুলো, শুরু থেকে শেষ।

   রচনা লেখার আগে আমরা যেমন points লিখে নিই, programmer-ও তেমনি আগে খসড়া করেন। যেমন "তিনটি সংখ্যার বড়টি বের করো" কাজের খসড়া:

   ```text
   max = a
   IF b > max THEN max = b
   IF c > max THEN max = c
   PRINT max
   ```

   এখনো কোনো programming ভাষা লাগেনি, শুধু **কীভাবে** হবে তা ঠিক হলো। এই কাজটিই design।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Requirements ধাপ বলে **কী** করতে হবে।
   - ধাপ ২: Design ধাপ বলে **কীভাবে** করতে হবে। Logic-এর খসড়া এখানেই, pseudocode বা flowchart দিয়ে।
   - ধাপ ৩: Development ধাপে সেই খসড়া আসল code হয়।
   - ধাপ ৪: প্রশ্নে আছে "**roughly** out the logic they **will use**"। মানে পরে ব্যবহার হবে, এখনো code হয়নি। তাই **design**। (প্রশ্নের বাক্যটি ছাপায় একটু ভুল আছে, অর্থ "rough out the logic"।)

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Development-এ খসড়া নয়, আসল code লেখা হয়।
   - (C) Implementation-এ তৈরি system বসিয়ে চালু করা হয়।
   - (D) Testing-এ তৈরি program চালিয়ে ভুল খোঁজা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Program তৈরির ধারা: সমস্যা বোঝা → **design (logic পরিকল্পনা)** → code → test ও debug → document → চালু ও maintenance।
   - Design-এর tool: algorithm, pseudocode, flowchart, structure chart, decision table।
   - **Top-down design** = বড় সমস্যাকে ভেঙে ছোট module বানানো (stepwise refinement)।
   - **Desk checking** = চালানোর আগে কাগজে হাতে ধরে logic মিলিয়ে দেখা।

   </blockquote>
   </details>

19. **Which of the following is a project scheduling method that can be applied to software development?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 216 (ET: AUST)]*  
   A) PERT  
   B) CPM  
   C) Both A & B  
   D) CMM

   answer: C — Both A & B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Both A & B।** PERT আর CPM দুটিই project-এর সময়সূচি বানানোর পদ্ধতি, আর দুটিই software project-এ ব্যবহার করা যায়।

   **আগে বেসিকটা বুঝি**

   **Project scheduling** মানে ঠিক করা: কোন কাজ কখন শুরু হবে, কোনটির পরে কোনটি, আর মোট কত দিন লাগবে।

   PERT ও CPM দুটিই কাজগুলোকে তীর দিয়ে যুক্ত করে একটি **network diagram** আঁকে। ছোট একটি software project দেখুন:

   ![Design 4 দিন, তারপর Coding 6 দিন ও Manual 2 দিন পাশাপাশি, দুটি শেষে Testing 3 দিন; critical path Design-Coding-Testing 13 দিন](images/software-engineering-critical-path-0051.svg)
   *লাল পথটি দেখুন: সবচেয়ে লম্বা পথ, 4 + 6 + 3 = 13 দিন।*

   - Design → Coding → Testing পথে 4 + 6 + 3 = **13 দিন**।
   - Design → Manual → Testing পথে 4 + 2 + 3 = 9 দিন।

   Testing শুরু করতে দুটিই শেষ হতে হবে, তাই project 13 দিনের আগে শেষ হবে না। এই সবচেয়ে লম্বা পথের নাম **critical path**। এর কোনো কাজ এক দিন পিছালে পুরো project এক দিন পিছাবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **CPM** (Critical Path Method) প্রতিটি কাজের **একটি** নির্দিষ্ট সময় ধরে। এটি scheduling পদ্ধতি।
   - ধাপ ২: **PERT** (Program Evaluation and Review Technique) সময় অনিশ্চিত হলে **তিনটি** অনুমান নেয়: optimistic (O), most likely (M), pessimistic (P)। এটিও scheduling পদ্ধতি।
   - ধাপ ৩: A ও B দুটিই ঠিক, তাই উত্তর **Both A & B**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) PERT ঠিক, কিন্তু একা বললে CPM বাদ পড়ে।
   - (B) CPM ঠিক, কিন্তু একা বললে PERT বাদ পড়ে।
   - (D) CMM (Capability Maturity Model) মাপে একটি প্রতিষ্ঠানের software তৈরির প্রক্রিয়া কতটা পরিণত। এটি scheduling নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - PERT-এর প্রত্যাশিত সময়: $t_e = (O + 4M + P)/6$। যেমন O = 2, M = 4, P = 12 হলে (2 + 16 + 12)/6 = 5 দিন।
   - PERT = **probabilistic**, CPM = **deterministic**।
   - Critical path = **সবচেয়ে লম্বা** পথ = project শেষ করার সবচেয়ে কম সময়। এর কাজগুলোর **slack** (বাড়তি সময়) 0।
   - **Gantt chart** = সময়ের বিপরীতে কাজের bar chart, এটিও scheduling-এর tool।
   - CMM-এর 5 level: Initial → Repeatable → Defined → Managed → Optimizing।
   - COCOMO দিয়ে effort ও খরচ অনুমান করা হয়, এটি scheduling পদ্ধতি হিসেবে ধরা হয় না।

   </blockquote>
   </details>

20. **Program background, program functions and computing requirements are part of-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) decision box  
   B) statement box  
   C) operations detail  
   D) none of these

   answer: C — operations detail  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) operations detail।** এগুলো program সম্পর্কে লেখা বর্ণনা, আর (A) ও (B) flowchart-এর চিহ্ন; তাই বর্ণনার অংশ হিসেবে operations detail-ই মেলে।

   **আগে বেসিকটা বুঝি**

   Program বানানোর সাথে তার সম্পর্কে লেখাও রাখতে হয়, একে **program documentation** বলে। যাঁরা পরে program চালাবেন বা ঠিক করবেন, তাঁরা এটি পড়েন। প্রশ্নের তিনটি জিনিস এখানে থাকে:

   | লেখার বিষয় | মানে | উদাহরণ |
   |---|---|---|
   | Program background | কেন বানানো হলো | হাতে বেতনের হিসাবে দেরি হতো |
   | Program functions | কী কী কাজ করে | বেতন হিসাব, payslip ছাপা |
   | Computing requirements | চালাতে কী লাগে | 4 GB RAM, Windows, database |

   অন্যদিকে **decision box** আর **statement box** হলো **flowchart**-এর (ছবি দিয়ে logic দেখানোর) চিহ্ন। এগুলোর ভেতরে থাকে একটি করে শর্ত বা কাজ, পুরো program-এর বর্ণনা নয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: তিনটি জিনিসই লম্বা বর্ণনা, একটি ছোট বাক্সে লেখার মতো নয়। তাই (A) ও (B) বাদ।
   - ধাপ ২: এগুলো জানায় program কেন, কী কাজে আর কী দিয়ে চলে। মানে program **চালানোর বিস্তারিত** তথ্য।
   - ধাপ ৩: তাই উত্তর **operations detail**।

   জেনে রাখুন: "operations detail" নামটি আজকের প্রচলিত বইয়ে তেমন পাওয়া যায় না। প্রশ্নটি পরীক্ষায় এই উত্তরেই এসেছে, আর অপশন বাদ দেওয়ার পদ্ধতিতেও এটিই থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) decision box হলো diamond আকৃতির চিহ্ন, ভেতরে হ্যাঁ/না প্রশ্ন থাকে, যেমন `marks >= 40?`।
   - (B) statement box হলো rectangle আকৃতির চিহ্ন, ভেতরে একটি কাজ থাকে, যেমন `sum = a + b`।
   - (D) (C) মেলে, তাই "none of these" হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Flowchart চিহ্ন: oval = start/stop, rectangle = process, **diamond = decision**, parallelogram = input/output, তীর = flow line, ছোট বৃত্ত = connector।
   - Program documentation-এ থাকে: program-এর বর্ণনা, flowchart বা pseudocode, source listing, test data ও ফল, user/operator manual।
   - ভালো documentation থাকলে maintenance সহজ হয়।

   </blockquote>
   </details>

21. **Which of the following is not a Software Development Life Cycle Phase?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 395], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 419], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) Test Closure  
   B) Coding  
   C) Testing  
   D) None of these

   answer: A — Test Closure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Test Closure.** Test closure is the last phase of the *Software Testing Life Cycle (STLC)*, not a phase of the Software Development Life Cycle (SDLC).

   The SDLC describes how the whole software is built: requirement analysis, design, coding, testing, deployment and maintenance. Testing is one phase inside it. The STLC zooms into that testing work and has its own phases. Test closure is the STLC phase where the testing team checks that testing is complete, collects test metrics, writes the test closure report and records lessons learned.

   Why the other options are wrong:
   - **B) Coding** – a core SDLC phase (also called implementation or development).
   - **C) Testing** – also a core SDLC phase.
   - **D) None of these** – wrong, because Test Closure is not an SDLC phase.

   **Remember for the exam:**

   | SDLC phases | STLC phases |
   |---|---|
   | Planning / feasibility | Requirement analysis (for testing) |
   | Requirement analysis | Test planning |
   | Design | Test case development |
   | Coding | Test environment setup |
   | Testing | Test execution |
   | Deployment | **Test closure** |
   | Maintenance | |

   - STLC runs inside the testing part of the SDLC.
   - The main output of test planning is the *test plan*; of test closure, the *test closure report*.

   </blockquote>
   </details>

22. **Which of the following requires the most time in SDLC?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 249 (ET: N/A)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 395], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 419], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) Requirement Analysis  
   B) Testing  
   C) Deployment  
   D) Design

   answer: B — Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Testing.** Among the phases given, testing usually takes the most time and effort, because the software is tested at many levels and every bug found must be fixed and re-tested.

   Testing is not one quick check. The software goes through unit testing, integration testing, system testing and acceptance testing. At each level, defects are found, sent back to developers, fixed and tested again (*regression testing*). Many textbooks say testing can take about 30–50% of the development effort. That is why it is the longest of the listed phases.

   Why the other options are wrong:
   - **A) Requirement Analysis** – very important, but usually shorter than testing.
   - **C) Deployment** – installing and releasing the software is a short phase.
   - **D) Design** – takes real effort, but less than the repeated testing cycles.

   Note: if **maintenance** were an option, it would be the answer for the whole life of a product, since maintenance often costs 60% or more of total life-cycle cost. Here it is not listed, so testing is the best choice.

   **Remember for the exam:**
   - Longest/costliest phase over the whole product life → **maintenance**.
   - Most effort among development phases → **testing**.
   - Most expensive errors to fix → errors made in the **requirements** phase.
   - Levels of testing (in order): unit → integration → system → acceptance.

   </blockquote>
   </details>

23. **Waterfall model phase in which system design is prepared and this system design helps is specifying system requirements and define overall system architecture is-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 419], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) planning  
   B) modeling  
   C) construction  
   D) communication

   answer: B — modeling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) modeling.** In Pressman's waterfall model, the *modeling* phase is where analysis and design are done — the system design is prepared and the overall architecture is defined.

   Roger Pressman describes the waterfall model using five generic *framework activities*. Each activity flows into the next:
   - **Communication** – project initiation and requirement gathering with the customer.
   - **Planning** – estimating, scheduling and tracking.
   - **Modeling** – *analysis* and *design*: turning requirements into a system design and architecture.
   - **Construction** – coding and testing.
   - **Deployment** – delivery, support and feedback.

   The question describes "system design is prepared ... define overall system architecture", which matches modeling.

   Why the other options are wrong:
   - **A) planning** – deals with estimates, schedule and resources, not system design.
   - **C) construction** – writes the code and tests it, using the design already made.
   - **D) communication** – collects requirements from the customer; no design is produced yet.

   **Remember for the exam:**

   | Pressman activity | Tasks inside it |
   |---|---|
   | Communication | Project initiation, requirement gathering |
   | Planning | Estimating, scheduling, tracking |
   | Modeling | Analysis, design |
   | Construction | Code, test |
   | Deployment | Delivery, support, feedback |

   - These five activities form the *generic process framework* used by every Pressman process model.
   - *Umbrella activities* (project tracking, risk management, quality assurance, configuration management) run across all of them.

   </blockquote>
   </details>

24. **Method used in writing and design of a program is termed as-** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 215 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2019 NPU PreliAna 419]*  
   A) Bottom-up method  
   B) top-down method  
   C) split method  
   D) None of these

   answer: B — top-down method  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) top-down method.** The top-down method is the standard approach for writing and designing a program: start with the whole problem and break it step by step into smaller parts.

   In top-down design, the programmer first writes the main task in one line, then splits it into a few sub-tasks, then splits each sub-task again, until every piece is small enough to code easily. This is also called *stepwise refinement*. It produces a tree of modules, which makes the program easy to understand, test and maintain. Structured programming languages like C and Pascal follow this approach.

   Why the other options are wrong:
   - **A) Bottom-up method** – builds small, low-level parts first and joins them into bigger ones. It is a real method (common in object-oriented programming), but the classic method named for program writing and design is top-down.
   - **C) split method** – not a standard name for a program design method.
   - **D) None of these** – wrong, because top-down is a correct answer.

   **Remember for the exam:**

   | Point | Top-down | Bottom-up |
   |---|---|---|
   | Starts from | Overall problem | Small basic modules |
   | Direction | Big → small | Small → big |
   | Typical in | Structured/procedural (C, Pascal) | Object-oriented (C++, Java) |
   | Integration testing needs | **Stubs** (dummy lower modules) | **Drivers** (dummy upper modules) |

   - Other names for top-down design: stepwise refinement, structured design, modular programming.

   </blockquote>
   </details>

25. **In which model prototype can be developed?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)]*  
   A) Unified Process  
   B) Waterfall Model  
   C) Evolutionary-model  
   D) All of the above

   answer: C — Evolutionary-model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Evolutionary-model.** A prototype is developed in the evolutionary (prototyping) model, which builds a quick working model early and keeps improving it from user feedback.

   A *prototype* is an early, simple version of the software that shows how the final system will look and work. In the prototyping model the team gathers basic requirements, makes a quick design, builds the prototype, lets users try it, and refines it again and again. In *evolutionary prototyping* the prototype is not thrown away; it is improved step by step until it becomes the final product. Pressman lists prototyping and spiral under the "evolutionary process models".

   ![Prototyping model: requirement gathering, quick design, build a prototype, initial user evaluation, refining prototype, implement product and maintain](images/software-engineering-prototyping-model-phases.webp)
   *Figure: Phases of the prototyping model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **A) Unified Process** – an iterative use-case-driven process. It may build architectural prototypes, but it is not *the* prototype model.
   - **B) Waterfall Model** – strictly sequential; no prototype is built.
   - **D) All of the above** – cannot be right because waterfall has no prototyping stage.

   **Remember for the exam:**
   - Prototyping is best when requirements are unclear or the user interface is important.
   - **Throwaway (rapid) prototyping** – prototype is discarded after requirements are clear.
   - **Evolutionary prototyping** – prototype grows into the final system.
   - Other types: incremental prototyping, extreme prototyping (web apps).
   - Drawback: users may think the prototype is the finished product.

   </blockquote>
   </details>

26. **In Agile, backlog refers to the list of:** *[49th Special BCS (Computer Science) NPU PreliAna 831]*  
   (a) completed tasks  
   (b) pending bugs  
   (c) features and tasks to be developed  
   (d) rejected requirements

   answer: c — features and tasks to be developed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) features and tasks to be developed.** In Agile, the backlog is an ordered list of all the features, user stories, fixes and tasks that the team still has to build.

   The *product backlog* is owned by the Product Owner. The most valuable items sit at the top, and they are written in more detail because they will be built soon. At the start of each sprint, the team picks top items into the *sprint backlog*, which is the work for that sprint plus a plan for doing it. The backlog keeps changing as new needs appear — this is called *backlog refinement* (or grooming).

   Why the other options are wrong:
   - **(a) completed tasks** – finished work leaves the backlog; it becomes part of the increment.
   - **(b) pending bugs** – bugs can be backlog items, but the backlog is much more than a bug list.
   - **(d) rejected requirements** – rejected items are removed from the backlog, not kept in it.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Product backlog | Ordered list of everything the product needs; owned by Product Owner |
   | Sprint backlog | Items chosen for one sprint + the plan; owned by developers |
   | User story | "As a [user], I want [goal] so that [reason]" |
   | Epic | A big story split into smaller stories |
   | Story points | Relative estimate of effort |
   | Burndown chart | Shows remaining work against time |
   | Velocity | Story points finished per sprint |

   </blockquote>
   </details>

27. **In Agile, software is delivered:** *[49th Special BCS (Computer Science) NPU PreliAna 834]*  
   (a) at the end of the project  
   (b) in small incremental iterations  
   (c) after complete documentation  
   (d) only when all features have been implemented

   answer: b — in small incremental iterations  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) in small incremental iterations.** Agile delivers working software little by little, at the end of every short iteration, instead of one big delivery at the end.

   An *iteration* (called a *sprint* in Scrum) lasts about 1–4 weeks. In each one, the team designs, codes and tests a few features, so a small working piece of the product — an *increment* — is ready to show or release. Each new increment adds to the previous ones. The customer can start using useful parts early and give feedback that shapes the next iteration.

   Why the other options are wrong:
   - **(a) at the end of the project** – that is how the waterfall model delivers.
   - **(c) after complete documentation** – Agile values working software over comprehensive documentation.
   - **(d) only when all features have been implemented** – Agile releases useful parts early; it does not wait for everything.

   **Remember for the exam:**
   - *Iterative* = repeat the cycle again and again to improve; *incremental* = add a new piece each time. Agile is both.
   - Agile principle: "Deliver working software frequently, from a couple of weeks to a couple of months, with a preference for the shorter timescale."
   - Working software is the primary measure of progress.
   - Continuous integration (CI) and continuous delivery (CD) support frequent delivery.

   </blockquote>
   </details>

28. **Which SDLC model is risk-driven?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Spiral model  
   B. RAD model  
   C. Waterfall model  
   D. V-model

   answer: A — Spiral model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Spiral model.** Barry Boehm's spiral model is called *risk-driven* because every loop of the spiral starts by finding the biggest risks and reducing them (often by building a prototype) before more money is spent.

   An *SDLC model* (Software Development Life Cycle model) is a plan for the order in which a team does requirements, design, coding, testing and delivery. Boehm first described the spiral model in 1986 and published it widely in 1988 (IEEE *Computer*). His own words: it creates "a risk-driven approach to the software process rather than a primarily document-driven or code-driven process." A *risk* is anything that might go wrong, such as unclear requirements, a new technology, a tight budget or a too-short deadline.

   The project moves round and round a spiral. Each loop is one phase, and each loop passes through **four quadrants**:
   - **Quadrant 1 – Determine objectives:** set goals, find alternative solutions and constraints.
   - **Quadrant 2 – Identify and resolve risks:** do risk analysis; build prototypes to test risky ideas.
   - **Quadrant 3 – Development and test:** design, code and test this loop's product.
   - **Quadrant 4 – Plan the next iteration:** review with the customer and plan the next loop.

   The distance from the centre shows the **cumulative cost**; the angle shows **progress**. Because of the loops, the spiral model is also an *evolutionary* and *iterative* model, and Boehm called it a "meta-model" because it can include waterfall or prototyping inside it.

   ![Boehm's spiral model drawn as a spiral crossing four quadrants labelled Determine objectives, Identify and resolve risks, Development and test, and Plan the next iteration, with prototypes 1, 2 and an operational prototype in the risk quadrant and cumulative cost growing outward](images/software-engineering-spiral-model-boehm.png)
   *Notice that every loop crosses quadrant 2 (risk analysis and prototyping) before any code is written.*
   *Image: Wikimedia Commons (public domain)*

   Why the other options are wrong:
   - **B) RAD model** – Rapid Application Development (James Martin, 1991). It aims at *speed*: very short cycles (about 60–90 days), reusable components, user workshops and time-boxing. It is not built around risk analysis.
   - **C) Waterfall model** – a linear, step-by-step, *document-driven* model (usually traced to Winston Royce, 1970). One phase must finish before the next starts; risk shows up late.
   - **D) V-model** – an extension of waterfall where every development phase has a matching testing phase (verification and validation model). It is *test-driven* planning, not risk-driven.

   **Remember for the exam**

   | Model | Key word | Best for |
   |---|---|---|
   | Waterfall | Linear, sequential, document-driven | Small projects with clear, fixed requirements |
   | V-model | Verification & validation, testing planned for each phase | Safety-critical systems with stable requirements |
   | Prototyping | Throw-away or evolutionary sample for user feedback | Unclear requirements |
   | Incremental | Deliver in parts (increments) | Early partial delivery |
   | Spiral | Risk-driven, four quadrants, prototypes | Large, costly, high-risk projects |
   | RAD | Speed, components, time-box | Projects needing quick delivery with active users |
   | Agile (Scrum, XP, Kanban) | Iterative, short sprints, working software | Changing requirements |

   - Spiral = Waterfall + Prototyping + **risk analysis**.
   - Main drawback of spiral: costly, and it needs experts in risk assessment; not good for small, low-risk projects.
   - Inventor: **Barry Boehm** (also known for COCOMO cost model and the "right product / product right" V&V questions).
   - **WINWIN spiral model** is a later Boehm version that adds stakeholder negotiation at the start of each loop.
   - Trap: "Which model has no risk analysis?" answer is usually Waterfall.

   </blockquote>
   </details>

29. **Which software development methodology follows a linear sequential model rather than an Agile iterative approach?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Scrum  
   B. Kanban  
   C. Extreme Programming (XP)  
   D. Waterfall

   answer: D — Waterfall  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Waterfall.** The Waterfall model is a linear, sequential model: requirements, design, implementation, testing, deployment and maintenance happen one after another, and each phase must finish before the next one starts. Scrum, Kanban and XP are all Agile approaches.

   The name comes from the picture of water falling down steps; it flows only downward. Its first detailed description is usually traced to **Winston W. Royce (1970)**, although Royce himself warned against using it without feedback loops. Waterfall is *plan-driven* and *document-driven*: all requirements are fixed at the start and signed off, and the customer usually sees working software only near the end.

   *Agile* is the opposite idea. The **Agile Manifesto (2001)** values "individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan." Agile methods build software in small, repeated cycles (*iterations*), show working software often, and welcome changing requirements.

   Everyday example: building a bridge is like Waterfall; you cannot change the design after the pillars are built. Cooking a new dish for friends is like Agile; you taste, adjust and taste again.

   Why the other options are wrong:
   - **A) Scrum** – an Agile framework with fixed-length iterations called **sprints** (one month or less, often 2 weeks). Roles: Product Owner, Scrum Master, Developers. Events: Sprint Planning, Daily Scrum (15 minutes), Sprint Review, Sprint Retrospective. Artifacts: Product Backlog, Sprint Backlog, Increment.
   - **B) Kanban** – an Agile/Lean method that shows work on a board (To Do, In Progress, Done) and limits **work in progress (WIP)**. Work flows continuously; there are no fixed sprints or fixed roles. It came from Toyota's production system.
   - **C) Extreme Programming (XP)** – an Agile method by **Kent Beck** (late 1990s, Chrysler C3 project). It is iterative with short releases and uses practices such as pair programming, test-driven development (TDD), continuous integration, refactoring, small releases and an on-site customer.

   **Remember for the exam**

   | Point | Waterfall | Agile (Scrum, Kanban, XP) |
   |---|---|---|
   | Flow | Linear, sequential | Iterative, incremental |
   | Requirements | Fixed at the start | Can change any time |
   | Customer involvement | Mainly at start and end | Continuous |
   | Delivery | One big delivery at the end | Small working pieces often |
   | Documentation | Heavy | Light ("just enough") |
   | Testing | A separate phase after coding | Throughout every iteration |
   | Risk | Problems found late | Problems found early |
   | Best for | Small projects with clear, stable requirements; fixed contracts | Projects with changing or unclear requirements |

   - Waterfall phases: Requirements analysis → System design → Implementation (coding) → Testing (integration and system) → Deployment → Maintenance.
   - Other linear/plan-driven models: **V-model** (waterfall with a matching test phase for each step). Iterative models: Spiral, Incremental, RAD, Prototyping, RUP.
   - XP's original four values: communication, simplicity, feedback, courage; **respect** was added in 2004.
   - Scrum's five values: commitment, courage, focus, openness, respect.
   - Other Agile methods: DSDM, Crystal, Feature-Driven Development (FDD), Lean Software Development, SAFe (scaled Agile).
   - The Agile Manifesto has **4 values and 12 principles**, written by 17 software developers who met at Snowbird, Utah in February 2001.

   </blockquote>
   </details>

## Software Design & Metrics (17)

1. **Which architecture allows application components to scale independently?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Monolithic architecture  
   B) Two-tier architecture  
   C) Microservices architecture  
   D) Multi-tier architecture

   answer: C — Microservices architecture  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Microservices architecture.** In microservices, each part of the application is a separate small service, so each one can be scaled on its own.

   *Scaling* means adding more computing power or more copies of a program to handle more users. In a microservices design, an online shop could have separate services for products, cart, orders and payments, each running in its own process and often with its own database. If only the payment service is busy, the team adds more copies of just that service. Each service can also be deployed and updated independently.

   Why the other options are wrong:
   - **A) Monolithic architecture** – the whole application is one unit. To scale one busy part, you must scale the entire application.
   - **B) Two-tier architecture** – client and server/database; the server side is still scaled as one block.
   - **D) Multi-tier architecture** – splits the system into layers (presentation, business logic, data). Layers can be scaled, but not each individual business component.

   **Remember for the exam:**

   | Point | Monolithic | Microservices |
   |---|---|---|
   | Structure | One single unit | Many small services |
   | Deployment | Whole app together | Each service separately |
   | Scaling | Whole app | Each service independently |
   | Failure | Can bring down the whole app | Usually limited to one service |
   | Technology | One stack | Each service can use its own |

   - Services talk through APIs (often REST) or message brokers; an *API gateway* is the single entry point for clients.
   - Docker (containers) and Kubernetes (orchestration) are commonly used to run microservices.

   </blockquote>
   </details>

2. **Which architecture decomposes an application into small, independently deployable services?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 773]*  
   (a) Microservices  
   (b) Monolithic  
   (c) Layered  
   (d) Peer-to-peer

   answer: a — Microservices  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Microservices.** Microservices architecture breaks an application into small services, each doing one business job, and each service can be deployed on its own.

   Each microservice is small, runs in its own process and usually owns its own database (the *database per service* pattern). Clients reach the services through an *API gateway*, and services talk to each other with APIs or through a *message broker*. Because the services are loosely connected, one team can change and redeploy its service without touching the others.

   ![Microservices architecture: web and mobile clients call an API gateway that routes to catalog, cart, discount and ordering services, each with its own database, linked by a message broker](images/software-engineering-microservices-api-gateway-architecture.webp)
   *Figure: A microservices system with an API gateway and a database per service. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b) Monolithic** – the whole application is built and deployed as one single unit.
   - **(c) Layered** – the code is arranged in horizontal layers (presentation, business, data), but it is usually deployed as one application.
   - **(d) Peer-to-peer** – computers (peers) talk directly to each other with no central server; it is about network roles, not splitting an application into services.

   **Remember for the exam:**
   - Microservices features: small and focused, independent deployment, independent scaling, own database, technology freedom, fault isolation.
   - Supporting tools: Docker containers, Kubernetes, API gateway, service discovery, message brokers (Kafka, RabbitMQ).
   - Older related idea: **SOA** (Service-Oriented Architecture) uses larger services, often linked by an enterprise service bus (ESB).
   - Moving a monolith to microservices step by step uses the *Strangler Fig* pattern.

   </blockquote>
   </details>

3. **A control-flow graph (one connected component) has 14 edges and 11 nodes. Its cyclomatic complexity is:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 773]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 5.** For a control-flow graph, cyclomatic complexity is $V(G) = E - N + 2P$, and here that gives 14 − 11 + 2 = 5.

   **Cyclomatic complexity** (proposed by Thomas McCabe in 1976) counts the number of *linearly independent paths* through a program. A *control-flow graph* (CFG) draws each block of code as a **node** and each possible jump between blocks as an **edge**. *P* is the number of connected components, which is 1 for a single program or function.

   Step-by-step:

   - Step 1: E = 14 edges, N = 11 nodes, P = 1.
   - Step 2: $V(G) = E - N + 2P = 14 - 11 + 2 \times 1$.
   - Step 3: $V(G) = 3 + 2 = 5$.

   So the program has 5 independent paths, and basis path testing needs at least 5 test cases.

   Why the other options are wrong:

   - (a) 3 is only E − N; it forgets the + 2P part.
   - (b) 4 would be E − N + 1, which is not the formula for one component.
   - (d) 6 has no basis in the formula.

   ![Flowchart with Start, A = 10, a decision B > C with Yes branch A = B and No branch A = C, both joining Print A, B, C, then Stop](images/software-engineering-cyclomatic-complexity-control-flow-graph.webp)
   *Figure: A small program as a control-flow graph. It has one decision, so V(G) = 2. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Way to compute V(G) | Formula |
   |---|---|
   | Edges and nodes | E − N + 2P (E − N + 2 for one program) |
   | Decision points | P + 1, where P = number of predicate (decision) nodes |
   | Regions | number of closed regions of the planar graph + 1 outer region |
   | Strongly connected graph (exit joined back to entry) | E − N + P |

   - V(G) is used in **white box** testing (basis path testing).
   - V(G) = number of independent paths = minimum number of test cases for basis path coverage.
   - 1–10 is usually treated as simple, low-risk code; above 10 the code gets harder to test.

   </blockquote>
   </details>

4. **A good software design should have:** *[NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two], [Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 773]*  
   (a) High cohesion and low coupling  
   (b) Low cohesion and low coupling  
   (c) High cohesion and high coupling  
   (d) Low cohesion and high coupling

   answer: a — High cohesion and low coupling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) High cohesion and low coupling.** A good module does one focused job (high cohesion) and depends on other modules as little as possible (low coupling).

   A **module** is one part of a program, such as a function, class or file. Two measures describe how good the split into modules is:

   - **Cohesion** tells how strongly the parts *inside* one module belong together. High cohesion means everything in the module works toward one clear purpose.
   - **Coupling** tells how much one module depends on *other* modules. Low coupling means a change in one module rarely breaks another.

   With high cohesion and low coupling, modules are easy to understand, test, reuse and change one at a time.

   Why the other options are wrong:

   - (b) Low cohesion means a module mixes unrelated jobs, so it is hard to understand and maintain.
   - (c) High coupling means modules depend heavily on each other, so one change spreads everywhere.
   - (d) Low cohesion and high coupling is the worst combination of all.

   ![Types of cohesion arranged from high (functional) at the top to low (coincidental) at the bottom](images/software-engineering-cohesion-types-high-to-low.png)
   *Figure: Types of cohesion from best to worst. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Cohesion, best to worst: **Functional** > Sequential > Communicational > Procedural > Temporal > Logical > **Coincidental**.
   - Coupling, best to worst: **Data** > Stamp > Control > External > Common > **Content**.
   - Best cohesion = functional; worst cohesion = coincidental.
   - Best coupling = data coupling; worst coupling = content coupling.
   - Cohesion is an *intra*-module measure; coupling is an *inter*-module measure.

   </blockquote>
   </details>

5. **What is a key characteristic of microservices?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 791]*  
   (a) Single executable for all functions  
   (b) Independent deployment  
   (c) One shared process  
   (d) No network communication

   answer: b — Independent deployment  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Independent deployment.** In a microservices system, each small service can be built, deployed and scaled on its own, without redeploying the rest of the application.

   **Microservices** is an architecture style where one application is split into many small services. Each service handles one business function (for example, cart, payment or orders), often keeps its own database, and talks to other services over the network, usually through APIs (HTTP/REST, gRPC or a message broker). Because the services are loosely coupled, a team can update the payment service today without touching the cart service.

   Why the other options are wrong:

   - (a) A single executable for all functions is a **monolithic** application, the opposite of microservices.
   - (c) One shared process is again a monolith; microservices run as separate processes.
   - (d) Microservices *depend* on network communication, because each service runs separately.

   ![Microservices architecture: web and mobile clients call an API Gateway, which routes to Catalog, Shopping Cart, Discount and Ordering services, each with its own database, connected by a message broker](images/software-engineering-microservices-api-gateway-architecture.webp)
   *Figure: Microservices behind an API gateway, each with its own database. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Point | Monolithic | Microservices |
   |---|---|---|
   | Deployment | whole app at once | each service separately |
   | Scaling | whole app | each service separately |
   | Database | usually one shared | often one per service |
   | Technology | one stack | each service may use its own |
   | Failure | one bug can bring down all | failure is more isolated |

   - **API Gateway**: the single entry point that routes client requests to the right service.
   - Common challenges: network latency, data consistency, harder testing and debugging.

   </blockquote>
   </details>

6. **Which UML diagram is primarily used to represent the interactions between users and a software system?** *[Combined Bank Officer (IT) 2026 NPU PreliAna 313], [Combined Bank Officer (IT) 2026 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 809]*  
   (a) Class Diagram  
   (b) Sequence Diagram  
   (c) Use Case Diagram  
   (d) Activity Diagram

   answer: c — Use Case Diagram  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Use Case Diagram.** A use case diagram shows the users (actors) of a system and the functions (use cases) they can use.

   **UML** (Unified Modeling Language) is a standard set of diagrams for designing software. A **use case diagram** gives a high-level picture of *what* the system does for its users:

   - **Actor** (stick figure): a user, another system or a device outside the system.
   - **Use case** (oval): one function the system offers, such as "Withdraw cash".
   - **System boundary** (rectangle): separates the system from its actors.
   - Relationships: association (actor to use case), `<<include>>`, `<<extend>>` and generalization.

   It is usually drawn during requirement analysis, before any detailed design.

   Why the other options are wrong:

   - (a) A **class diagram** shows classes, attributes, methods and their relationships — the static structure, not user interaction.
   - (b) A **sequence diagram** shows messages between objects in time order; it describes *how* one scenario runs inside the system, not the overall user–system functions.
   - (d) An **activity diagram** shows the flow of steps in a process, like a flowchart.

   ![UML 2.x diagram types: 7 structural diagrams and 7 behavioral diagrams including 4 interaction diagrams](images/software-engineering-uml-diagram-types.webp)
   *Figure: The UML diagram family. Source: GeeksforGeeks.*

   **Remember for the exam**

   - UML 2.x has 14 diagrams: 7 **structural** + 7 **behavioral**.
   - Structural: class, object, component, deployment, package, composite structure, profile.
   - Behavioral: use case, activity, state machine, plus 4 interaction diagrams (sequence, communication, timing, interaction overview).
   - `<<include>>` = always performed; `<<extend>>` = optional or conditional behaviour.

   </blockquote>
   </details>

7. **Which principle is followed during user interface design?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 855]*  
   (a) High coupling  
   (b) User-centered design  
   (c) sequential processing  
   (d) Cost optimization

   answer: b — User-centered design  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) User-centered design.** A user interface (UI) should be designed around the needs, goals and abilities of the people who will use it.

   **User-centered design (UCD)** is a design approach that keeps the user in focus at every stage. Designers first study who the users are, what tasks they do and where they work. They then build designs, test them with real users, and improve them again and again (an *iterative* process). The result is an interface that is easy to learn, easy to use and pleasant.

   Why the other options are wrong:

   - (a) **High coupling** means modules depend heavily on each other. It is a code design flaw to avoid, not a UI principle.
   - (c) **Sequential processing** describes how a computer runs tasks one after another; it says nothing about how a screen should look or behave.
   - (d) **Cost optimization** is a project management goal, not a UI design principle.

   **Remember for the exam**

   - Core UCD principles: understand users, tasks and environment; involve users throughout; evaluate with users; iterate; consider the whole user experience; use a multidisciplinary team.
   - Shneiderman's "golden rules" of UI design include: strive for consistency, offer informative feedback, prevent errors, permit easy reversal of actions (undo), and reduce short-term memory load.
   - **Usability** is the quality goal of UI design: learnability, efficiency, memorability, few errors, satisfaction.

   </blockquote>
   </details>

8. **In a class definition with 10 methods, to make the class maximally cohesive number ofconnections required among the methods are-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 899], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 504 (ET: ANZA)]*  
   (a) 90  
   (b) 100  
   (c) 10  
   (d) 45

   answer: d — 45  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 45.** A class is maximally cohesive when every method is connected to every other method, and 10 methods have 10 × 9 / 2 = 45 such pairs.

   **Cohesion** of a class measures how closely its methods are related. Two methods are *connected* when they work on (use) the same instance variable. Maximum cohesion means every method is directly connected to every other method, so the methods form a *complete graph*.

   Step-by-step:

   - Step 1: Each connection joins one pair of methods.
   - Step 2: The number of different pairs from n methods is $\binom{n}{2} = \dfrac{n(n-1)}{2}$.
   - Step 3: For n = 10: $\dfrac{10 \times 9}{2} = 45$.

   The same question appeared in ISRO CS 2020, with the key "45 direct connections and 0 indirect connections".

   Why the other options are wrong:

   - (a) 90 = 10 × 9 counts every pair twice (A–B and B–A are the same connection).
   - (b) 100 = 10 × 10 also counts each method with itself.
   - (c) 10 connections would only link the methods in a ring, not every pair.

   **Remember for the exam**

   - Pairs among n items = n(n − 1)/2 (also the number of edges in a complete graph Kₙ).
   - **TCC** (Tight Class Cohesion) = direct connections ÷ n(n − 1)/2; **LCC** (Loose Class Cohesion) also counts indirect connections.
   - **LCOM** (Lack of Cohesion of Methods) counts method pairs that share *no* variable; lower LCOM = better cohesion.
   - Good design: **high cohesion, low coupling**.

   </blockquote>
   </details>

9. **Cyclomatic complexity is a software metric used in _____** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 14 (ET: BIBM)], [Combined Bank Officer (IT) 2024 NPU PreliAna 419], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 899], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 505 (ET: ANZA)]*  
   (a) White box testing  
   (b) Black box testing  
   (c) Grey box testing  
   (d) None of these

   answer: a — White box testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) White box testing.** Cyclomatic complexity is computed from the program's control-flow graph, so the tester must see the code's internal structure — that is white box testing.

   **White box testing** (also called glass box or structural testing) designs test cases by looking *inside* the code: its branches, loops and paths. **Cyclomatic complexity**, V(G), counts the number of linearly independent paths through the code. In **basis path testing**, a white box technique, the tester draws the control-flow graph, computes V(G), and writes at least V(G) test cases so that every independent path runs at least once.

   Why the other options are wrong:

   - (b) **Black box testing** checks inputs and outputs only, without looking at the code, so it cannot use a code-structure metric.
   - (c) **Grey box testing** uses partial knowledge of the internals (for example the database design), but path counting from the full control-flow graph is classic white box work.
   - (d) "None of these" is wrong because (a) is correct.

   **Remember for the exam**

   | White box techniques | Black box techniques |
   |---|---|
   | Basis path testing (uses V(G)) | Equivalence partitioning |
   | Statement / branch / condition coverage | Boundary value analysis |
   | Loop testing | Decision table testing |
   | Data flow testing | State transition testing |

   - V(G) = E − N + 2 = decision nodes + 1 = number of regions.
   - Cyclomatic complexity was introduced by **Thomas McCabe** (1976).

   </blockquote>
   </details>

10. **The degree of interaction between two modules is known as-** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) Cohesion  
   b) Strength  
   c) Inheritance  
   d) Coupling

   answer: d — Coupling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Coupling.** Coupling is the degree of interaction, or interdependence, between two modules.

   When one module calls another, passes data to it, or shares global data with it, the two modules are *coupled*. The more they depend on each other, the higher the coupling. Good design aims for **low coupling**, so that a change inside one module has little effect on the others.

   Why the other options are wrong:

   - a) **Cohesion** measures how strongly the elements *inside one* module belong together, not the interaction between two modules.
   - b) **Strength** is sometimes used as another name for cohesion ("module strength"), so it is also about the inside of one module.
   - c) **Inheritance** is an object-oriented feature where a class reuses another class's members; it is not a measure.

   ![Types of coupling arranged from best (data coupling) at the top to worst (content coupling) at the bottom](images/software-engineering-coupling-types-best-to-worst.png)
   *Figure: Types of coupling from best (lowest) to worst (highest). Source: GeeksforGeeks.*

   **Remember for the exam**

   | Coupling type | What the modules share |
   |---|---|
   | Data (best) | only simple data parameters |
   | Stamp | a whole data structure (record) |
   | Control | a flag that controls the other's logic |
   | External | an external format, device or protocol |
   | Common | global data |
   | Content (worst) | one module changes or jumps into another's code |

   - Coupling = *inter*-module; cohesion = *intra*-module.
   - Good design: **low coupling, high cohesion**.

   </blockquote>
   </details>

11. **Assuming the existence of a start and end nodes for a program graph (PG), the total number of Paths is equivalent to _______ set of test data required to test software.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 939]*  
   (a) Minimum  
   (b) Maximum  
   (c) Optimum  
   (d) Supreme

   answer: a — Minimum  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Minimum.** Each path from the start node to the end node must be run by at least one test case, so the number of paths gives the *minimum* number of test data sets needed.

   A **program graph** (or control-flow graph) shows each block of code as a node and each jump as an edge, with one start node and one end node. In **path testing**, a white box technique, the goal is to run every path at least once. One set of test data drives the program along one path, so you need *at least* as many test data sets as there are paths to cover. You may add more tests (for boundaries, errors, and so on), so the path count is a lower bound, not an upper limit.

   In practice, the full number of paths can be huge (loops create very many). So testers use the **independent paths**, counted by cyclomatic complexity V(G), and V(G) is the minimum number of test cases for **basis path testing**.

   Why the other options are wrong:

   - (b) Maximum: more tests than paths are always allowed, so the path count is not a maximum.
   - (c) Optimum: the count does not say anything about the best (optimal) test set.
   - (d) Supreme: this is not a testing term.

   **Remember for the exam**

   - V(G) = E − N + 2 = predicate nodes + 1 = number of regions.
   - V(G) = number of independent paths = minimum test cases for basis path coverage.
   - Coverage strength: path coverage ⊃ branch coverage ⊃ statement coverage.
   - A loop can make the total number of paths infinite, which is why basis paths are used.

   </blockquote>
   </details>

12. **In software development, value adjustment factors include the following among others:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 936], [NPU PreliAna 414]*  
   (a) the criticality of the performance and reusability of the code  
   (b) number of lines of code in the software.  
   (c) number of technical manpower and hardware costs  
   (d) time period available and the level of user friendliness

   answer: a — the criticality of the performance and reusability of the code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) the criticality of the performance and reusability of the code.** The value adjustment factor (VAF) in function point analysis is built from 14 general system characteristics, and *performance criticality* and *code reusability* are two of them.

   **Function point (FP) analysis**, created by Allan Albrecht at IBM, measures software size by its functions, not by lines of code. First the five function types are counted to get the **unadjusted function points (UFP)**. Then each of the **14 general system characteristics (GSCs)** is rated from 0 (no influence) to 5 (essential). Their total is F (0 to 70).

   - $VAF = 0.65 + 0.01 \times F$, so VAF lies between 0.65 and 1.35.
   - $FP = UFP \times VAF$.

   Why the other options are wrong:

   - (b) Lines of code is a different size metric (LOC); FP is designed to be independent of LOC.
   - (c) Manpower and hardware cost are cost inputs, not GSCs.
   - (d) Time available is a schedule constraint; "user friendliness" alone is not how the GSCs are listed.

   **Remember for the exam**

   - The 14 GSCs: data communications, distributed data processing, **performance**, heavily used configuration, transaction rate, online data entry, end-user efficiency, online update, complex processing, **reusability**, installation ease, operational ease, multiple sites, facilitate change.
   - Five function types: External Input (EI), External Output (EO), External Inquiry (EQ), Internal Logical File (ILF), External Interface File (EIF).
   - VAF range 0.65–1.35 (each GSC 0–5, so F is 0–70).
   - VAF is also called CAF (Complexity Adjustment Factor) in some books.

   </blockquote>
   </details>

13. **________ is qualitative measure that refers to the number of connections between a ‘calling’ and a ‘called’ module and the complexity of these connections.** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 969]*  
   a) Coupling  
   b) Cohesion  
   c) Both A and B  
   d) None of them

   answer: a — Coupling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Coupling.** Coupling describes how many connections exist between a calling module and a called module, and how complex those connections are.

   **Coupling** is a *qualitative* measure: we describe it as low or high, or by type (data, stamp, control and so on), rather than as an exact number. When a module calls another, they are connected through parameters, shared data or control flags. Few, simple connections (such as passing a couple of values) mean **low coupling**. Many or complex connections (such as sharing global data or changing each other's code) mean **high coupling**. Low coupling makes modules easier to change and test on their own.

   Why the other options are wrong:

   - b) **Cohesion** is about the relationship among the elements *inside one* module, not the links between a calling and a called module.
   - c) "Both A and B" is wrong because cohesion does not describe connections between modules.
   - d) "None of them" is wrong because coupling fits exactly.

   **Remember for the exam**

   - Coupling = *inter*-module (between modules); cohesion = *intra*-module (inside one module).
   - Coupling types, best to worst: Data → Stamp → Control → External → Common → Content.
   - Cohesion types, best to worst: Functional → Sequential → Communicational → Procedural → Temporal → Logical → Coincidental.
   - Pressman: coupling is "a qualitative indication of the degree to which a module is connected to other modules"; cohesion is "a qualitative indication of the degree to which a module focuses on just one thing".
   - Goal: **low coupling, high cohesion**.

   </blockquote>
   </details>

14. **ISO 9126 quality factors consist of –** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 968]*  
   a) process-ability, consistency, usefulness, adaptability, rationality and transportability  
   b) functionality, reliability, effectiveness, usability, maintainability and portability  
   c) functionality, consistency, effectiveness, adaptability, maintainability and transportability  
   d) None of them.

   answer: b — functionality, reliability, effectiveness, usability, maintainability and portability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) functionality, reliability, effectiveness, usability, maintainability and portability.** ISO 9126 defines six quality characteristics; option b lists them, except that the standard's word is **efficiency**, not "effectiveness".

   **ISO/IEC 9126** is an international standard for software product quality. Its six main characteristics are:

   - **Functionality**: does it do what is needed? (suitability, accuracy, interoperability, security)
   - **Reliability**: does it keep working? (maturity, fault tolerance, recoverability)
   - **Usability**: is it easy to use? (understandability, learnability, operability, attractiveness)
   - **Efficiency**: does it use time and resources well? (time behaviour, resource utilisation)
   - **Maintainability**: is it easy to change? (analysability, changeability, stability, testability)
   - **Portability**: can it move to another environment? (adaptability, installability, co-existence, replaceability)

   Option b matches five of the six names exactly and has "effectiveness" in the place of efficiency, so it is clearly the intended answer.

   Why the other options are wrong:

   - a) Process-ability, consistency, usefulness, rationality and transportability are not ISO 9126 characteristics.
   - c) Consistency, adaptability and transportability are not main characteristics (adaptability is only a sub-characteristic of portability).
   - d) "None of them" is wrong because b is the standard's list.

   ![ISO/IEC 9126 quality model tree: internal and external quality has six characteristics, and the quality in use model has effectiveness, productivity, safety and satisfaction](images/software-engineering-iso-9126-quality-model.png)
   *Figure: The ISO 9126 quality model. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Memory trick for the six: **F-R-U-E-M-P** (Functionality, Reliability, Usability, Efficiency, Maintainability, Portability).
   - ISO 9126's separate "quality in use" model has four: effectiveness, productivity, safety, satisfaction.
   - ISO 9126 was replaced by **ISO/IEC 25010** (2011), which has eight characteristics: it adds **security** and **compatibility**.
   - Other quality models: McCall (1977), Boehm (1978).

   </blockquote>
   </details>

15. **DFD stands for-** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 240 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   A) data file disk  
   B) data flow diagram  
   C) disk flat database  
   D) disk file database

   answer: B — data flow diagram  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) data flow diagram.** A DFD is a picture that shows how data moves through a system — from where it enters, through the processes that change it, to where it is stored or sent out.

   A **Data Flow Diagram (DFD)** models a system from the point of view of its data. It does not show control logic such as loops or decisions. It uses four symbols:

   - **External entity**: a person, organisation or system outside the system that sends or receives data (rectangle).
   - **Process**: work that turns input data into output data (circle or rounded rectangle).
   - **Data store**: a place where data is kept, such as a file or table (two parallel lines or an open rectangle).
   - **Data flow**: an arrow labelled with the data that moves.

   Why the other options are wrong:

   - A) "Data file disk", C) "disk flat database" and D) "disk file database" are not real expansions; they just mix storage words.

   ![Table of DFD symbols in Yourdon-DeMarco, Gane-Sarson, SSADM and Unified notations for external entity, process, data store and data flow](images/software-engineering-dfd-symbols.webp)
   *Figure: DFD symbols in the common notations. Source: GeeksforGeeks.*

   **Remember for the exam**

   - **Level 0 DFD** = **context diagram**: the whole system as a single process with its external entities.
   - Level 1 splits that process into main sub-processes; Level 2 goes deeper.
   - Two popular notations: **Yourdon & DeMarco** (process = circle) and **Gane & Sarson** (process = rounded rectangle).
   - DFD is a tool of **structured analysis**; a **data dictionary** describes every data item used in the DFD.
   - A DFD shows *data* flow; a flowchart shows *control* flow.

   </blockquote>
   </details>

16. **What is a code smell?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. A syntax error in the source code that stops it from compiling  
   B. Hidden malicious code that triggers when a condition is met  
   C. A run-time bug that crashes the program on certain inputs  
   D. A surface sign in working code that hints at a deeper problem

   answer: D — A surface sign in working code that hints at a deeper problem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) A surface sign in working code that hints at a deeper problem.** Martin Fowler defines a code smell as "a surface indication that usually corresponds to a deeper problem in the system." The code still compiles and runs; the smell only warns that its design may be weak.

   The term was coined by **Kent Beck** and made popular in Martin Fowler's 1999 book *Refactoring: Improving the Design of Existing Code* (chapter "Bad Smells in Code"). A smell is like a bad smell in a kitchen: it does not prove the food is rotten, but it tells you to go and check. In the same way, a very long method does not break the program, but it often means the method is doing too many jobs, which makes the code hard to read, test and change.

   The usual cure for a code smell is **refactoring**: changing the internal structure of code *without* changing what it does from the outside. For example, a long method is split into small methods (Extract Method), and copied code is moved into one shared function.

   Why the other options are wrong:
   - **A) A syntax error that stops compiling** – that is a *compile-time error*. A smelly program compiles fine.
   - **B) Hidden malicious code that triggers on a condition** – that is a *logic bomb* (a type of malware), a security threat, not a design issue.
   - **C) A run-time bug that crashes the program on certain inputs** – that is a *run-time error* or defect. A smell does not by itself make the program fail.

   **Remember for the exam**

   | Common code smell | What it looks like | Typical refactoring |
   |---|---|---|
   | Duplicated code | Same code copied in several places | Extract Method, Pull Up Method |
   | Long method | One method with many lines doing many things | Extract Method |
   | Large class (God class) | One class knows and does too much | Extract Class |
   | Long parameter list | A method takes many parameters | Introduce Parameter Object |
   | Feature envy | A method uses another class's data more than its own | Move Method |
   | Data clumps | The same group of variables always travel together | Extract Class |
   | Primitive obsession | Using plain ints/strings instead of small objects (Money, Date) | Replace Primitive with Object |
   | Switch statements | Same switch/if-else chain repeated | Replace Conditional with Polymorphism |
   | Shotgun surgery | One change forces small edits in many classes | Move Method/Field |
   | Divergent change | One class changed for many different reasons | Extract Class |
   | Dead code | Code that is never used | Remove it |
   | Comments (as deodorant) | Heavy comments explaining confusing code | Rename, Extract Method |
   | Speculative generality | Hooks built "just in case" that nobody uses | Collapse Hierarchy, Inline Class |

   - **Technical debt** = the future cost of choosing a quick, messy solution now. Code smells are signs of technical debt.
   - Tools such as **SonarQube**, PMD and ESLint detect smells automatically through static analysis.
   - **Anti-pattern** = a common but bad solution at design level (for example Spaghetti Code, God Object). A code smell is a smaller, code-level warning.
   - Refactoring keeps behaviour the same; it should be done with good unit tests in place so you can prove nothing broke.
   - Smell vs bug: a bug makes the program give wrong results; a smell makes the program hard to maintain.

   </blockquote>
   </details>

17. **Which database structure is preferred in microservices?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Centralized data warehouse  
   B. Shared database  
   C. Database per service  
   D. Federated database

   answer: C — Database per service  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Database per service.** In a microservices system, each service should own its data and keep it in its own private database. Other services can reach that data only through the owning service's API, which keeps services loosely coupled and independently deployable.

   *Microservices architecture* builds one application as a set of small, independent services. Each service does one business job (orders, payments, customers), runs in its own process, and is usually owned by one small team. The opposite is a *monolith*, where the whole application is one big program with one big database.

   The **Database per Service** pattern (described on microservices.io by Chris Richardson) says a service's tables are private to it. Why this matters:
   - **Loose coupling** – a team can change its table design without breaking other services.
   - **Independent deployment and scaling** – the Orders service and its database can be scaled up during Eid shopping without touching the Customer service.
   - **Right tool for the job (polyglot persistence)** – one service can use MySQL, another MongoDB, another Redis.
   - **Fault isolation** – if one database goes down, the other services keep running.

   Privacy can be done at three levels: private tables per service, a private schema per service, or a separate database server per service.

   The price: queries that need data from many services and transactions across services become harder. These are solved with the **Saga** pattern (a chain of local transactions with compensating steps), **API Composition**, **CQRS** (separate read model) and **event-driven** messaging.

   ![Microservices architecture in which web and mobile clients call an API gateway that routes requests to catalog, shopping cart, discount and ordering services, each with its own separate database, connected by a message broker](images/software-engineering-microservices-api-gateway-architecture.webp)
   *Notice that every service box has its own database; no two services share one.*
   *Image: GeeksforGeeks*

   Why the other options are wrong:
   - **A) Centralized data warehouse** – a large store that collects historical data from many systems for reporting and analysis (OLAP, business intelligence). It is not the live operational database of a microservice.
   - **B) Shared database** – all services read and write the same database. It is simple and gives easy ACID transactions, but it couples services tightly (one schema change can break many services), so it is widely treated as an anti-pattern for microservices. It is mainly used as a temporary step when breaking up a monolith.
   - **D) Federated database** – a system that makes several separate, independent databases look like one virtual database to the user. It is a data-integration technique, not the standard microservices pattern.

   **Remember for the exam**

   | Microservices pattern | Purpose |
   |---|---|
   | Database per service | Each service owns private data |
   | API Gateway | Single entry point for clients; routes, authenticates, rate-limits |
   | Service discovery / registry | Services find each other's network address (for example Eureka, Consul) |
   | Circuit breaker | Stops calling a failing service to prevent cascading failure (for example Resilience4j, Hystrix) |
   | Saga | Manages a transaction that spans several services |
   | CQRS | Separate models for writing (commands) and reading (queries) |
   | Event sourcing | Store every change as an event instead of only the current state |
   | Strangler fig | Replace a monolith step by step with microservices |
   | Sidecar / service mesh | Helper container handles networking, security, monitoring (for example Istio) |

   - Microservices vs monolith: microservices scale and deploy *independently*; a monolith deploys as one unit.
   - Microservices usually talk through REST/HTTP, gRPC or message brokers (Kafka, RabbitMQ).
   - They are commonly packaged in Docker containers and managed by Kubernetes.
   - Trap: "shared database" looks simple, but it breaks the main goal of microservices, which is independence.

   </blockquote>
   </details>

## Software Engineering Fundamentals (10)

1. **What does ACT stands for in In Boehm model for software maintenance?** *[NPU PreliAna 424], [Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 779]*  
   (a) Actual change track  
   (b) Annual change track  
   (c) Annual change traffic  
   (d) Actual change traffic

   answer: c — Annual change traffic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Annual change traffic.** In Boehm's maintenance model, ACT is the fraction of a program's source code that is changed (added, deleted or modified) in one year.

   Barry Boehm estimated yearly **maintenance effort** from the development effort and the amount of yearly change. He called the yearly change **Annual Change Traffic (ACT)**:

   - $ACT = \dfrac{KLOC_{added} + KLOC_{deleted}}{KLOC_{total}}$ (modified lines count too)
   - $AME = ACT \times SDE$

   Here **AME** is the Annual Maintenance Effort in person-months and **SDE** is the Software Development Effort in person-months (some books write SDT or DEV).

   Example: if ACT = 20% (0.2) and SDE = 700 PM, then AME = 0.2 × 700 = 140 PM per year.

   Why the other options are wrong:

   - (a) "Actual change track", (b) "Annual change track" and (d) "Actual change traffic" all change one word of the real term; Boehm's term is **Annual Change Traffic**.

   **Remember for the exam**

   - Boehm's model comes from **COCOMO** work; intermediate COCOMO multiplies by the effort adjustment factor: AME = ACT × SDE × EAF.
   - Four types of maintenance: **corrective** (fix bugs), **adaptive** (fit a new OS or hardware), **perfective** (add or improve features), **preventive** (make future changes easier).
   - Perfective maintenance usually takes the biggest share of maintenance effort.
   - Other maintenance models: Quick-fix, Iterative enhancement, Reuse-oriented, Boehm, Taute.

   </blockquote>
   </details>

2. **Which of the following tools is primarily used for version control?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 808]*  
   (a) Docker  
   (b) Git  
   (c) Jenkins  
   (d) Eclipse

   answer: b — Git  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Git.** Git is a version control system: it records every change to the source code so that a team can see the history, work in parallel and go back to an older version.

   A **version control system (VCS)** tracks changes to files over time. **Git**, created by Linus Torvalds in 2005, is a *distributed* VCS: every developer has a full copy of the repository, including its history, on their own computer. Changes are saved with `git commit` and shared with `git push` and `git pull`, usually through hosts such as GitHub or GitLab.

   Why the other options are wrong:

   - (a) **Docker** packages an application and its dependencies into a *container* so it runs the same everywhere; it does not track code history.
   - (c) **Jenkins** is an automation server for **CI/CD** (continuous integration and delivery): it builds, tests and deploys code.
   - (d) **Eclipse** is an **IDE** (integrated development environment) for writing and debugging code.

   **Remember for the exam**

   | Tool | Main purpose |
   |---|---|
   | Git, SVN, Mercurial, CVS | version control |
   | GitHub, GitLab, Bitbucket | hosting for Git repositories |
   | Jenkins, GitHub Actions | CI/CD automation |
   | Docker | containerization |
   | Kubernetes | container orchestration |
   | Maven, Gradle | build and dependency management (Java) |
   | Eclipse, IntelliJ, VS Code | IDE / editor |

   - Centralized VCS: SVN, CVS (one central server). Distributed VCS: Git, Mercurial.

   </blockquote>
   </details>

3. **Which Git command is used in file local repository?** *[Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 817]*  
   (a) git clone  
   (b) git init  
   (c) git push  
   (d) git pull

   answer: b — git init  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) git init.** `git init` creates a new, empty Git repository in the current folder on your own computer — a *local* repository.

   When you run `git init`, Git makes a hidden `.git` folder. This folder stores everything Git needs: the object database (all versions of your files), references to branches and tags, and settings. From then on, Git can track the files in that folder.

   ```bash
   cd my-project
   git init          # create the local repository (.git folder)
   git add .         # stage the files
   git commit -m "first commit"
   ```

   The question's wording is unclear, but it is asking which command sets up a local repository.

   Why the other options are wrong:

   - (a) `git clone` copies an *existing* remote repository to your computer. It also gives you a local repository, but by downloading one, not by creating a new one in a folder.
   - (c) `git push` sends your local commits *to* a remote repository.
   - (d) `git pull` downloads changes *from* a remote and merges them into your current branch.

   **Remember for the exam**

   | Command | What it does |
   |---|---|
   | `git init` | create a new local repository |
   | `git clone <url>` | copy a remote repository |
   | `git add` | move changes to the staging area |
   | `git commit` | save staged changes in local history |
   | `git push` | upload local commits to a remote |
   | `git pull` | `git fetch` + `git merge` |
   | `git status` | show changed and staged files |
   | `git log` | show commit history |

   </blockquote>
   </details>

4. **Which tool is used for version control?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 862]*  
   (a) Git  
   (b) Jenkins  
   (c) Docker  
   (d) Maven

   answer: a — Git  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Git.** Git tracks every change made to source code and lets developers manage versions, branches and history.

   **Version control** means keeping a record of every change to a set of files, so you can see who changed what, compare versions and roll back mistakes. **Git** is the most widely used version control system. It is *distributed*: each developer has the full repository and history locally, and teams share changes through a remote such as GitHub.

   Why the other options are wrong:

   - (b) **Jenkins** is a CI/CD (continuous integration / continuous delivery) server that automatically builds, tests and deploys code. It *uses* Git, but it is not version control itself.
   - (c) **Docker** creates and runs applications inside lightweight *containers*.
   - (d) **Maven** is a build tool for Java projects; it compiles code and downloads dependencies (libraries).

   **Remember for the exam**

   - Version control tools: **Git**, SVN (Subversion), Mercurial, CVS.
   - Centralized VCS: one central server (SVN, CVS). Distributed VCS: every user has a full copy (Git, Mercurial).
   - Git was created by **Linus Torvalds** in 2005 for Linux kernel development.
   - DevOps toolchain at a glance: Git (code) → Maven/Gradle (build) → Jenkins (CI/CD) → Docker (container) → Kubernetes (orchestration).

   </blockquote>
   </details>

5. **Source code translation and Program modularization are the activities of** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 869]*  
   (a) Reverse engineering  
   (b) Forward engineering  
   (c) Reengineering  
   (d) Testing

   answer: c — Reengineering  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Reengineering.** Source code translation and program modularisation are two of the activities in the software **re-engineering** process, as listed by Ian Sommerville.

   **Software re-engineering** means taking an existing (often old, or *legacy*) system and restructuring or rewriting part of it so that it becomes easier to maintain, without changing what it does. Sommerville gives these activities:

   - **Source code translation**: convert the code from an old language to a newer one (for example, FORTRAN to C).
   - **Reverse engineering**: analyse the code to recover its design.
   - **Program structure improvement**: restructure the control flow to make it easier to read.
   - **Program modularisation**: collect related parts of the program into the same module.
   - **Data re-engineering**: clean up and restructure the data the program uses.

   Why the other options are wrong:

   - (a) **Reverse engineering** is only one step *inside* re-engineering; it analyses the system but does not translate or reorganise it.
   - (b) **Forward engineering** is normal development, from requirements and design down to new code. It does not take old code as input to translate or modularise.
   - (d) **Testing** runs the program to find defects; it does not change the code structure.

   ![Software re-engineering process model as a cycle: inventory analysis, document restructuring, reverse engineering, code restructuring, data restructuring, forward engineering](images/software-engineering-reengineering-process-model.jpg)
   *Figure: Pressman's software re-engineering process model. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Re-engineering = reverse engineering + restructuring + forward engineering.
   - **Pressman's** six-step model: inventory analysis → document restructuring → reverse engineering → code restructuring → data restructuring → forward engineering.
   - **Sommerville's** activities: source code translation, reverse engineering, program structure improvement, program modularisation, data re-engineering.
   - Reverse engineering goes from code to design (higher abstraction); forward engineering goes from design to code.

   </blockquote>
   </details>

6. **The main goal of project scheduling is to:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 852]*  
   (a) minimize coding error  
   (b) allocate resources & set deadlines  
   (c) test software early  
   (d) improve documentation quality

   answer: b — allocate resources & set deadlines  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) allocate resources & set deadlines.** Project scheduling decides which task is done when and by whom, so that people and other resources are assigned and every task gets a deadline.

   **Project scheduling** is a part of software project management. The manager breaks the project into tasks, estimates how long each takes, finds which tasks depend on others, assigns people, hardware and software to each task, and fixes start dates, end dates and **milestones** (checkpoints such as "design approved"). A good schedule shows the team what to do next and lets the manager spot delays early.

   Why the other options are wrong:

   - (a) Minimizing coding errors is the aim of code reviews and testing, not of scheduling.
   - (c) Testing early is a quality practice (for example, in the V-model or test-driven development); a schedule may *include* test tasks, but that is not its main goal.
   - (d) Documentation quality is handled by technical writing and reviews.

   **Remember for the exam**

   | Tool | What it shows |
   |---|---|
   | **WBS** (Work Breakdown Structure) | the project broken into smaller tasks |
   | **Gantt chart** | bar chart of tasks against time; good for resource allocation |
   | **PERT chart** | task network with optimistic, most likely and pessimistic times |
   | **CPM** (Critical Path Method) | the longest chain of dependent tasks; any delay on it delays the whole project |

   - PERT expected time = (O + 4M + P) / 6.
   - Activities on the critical path have zero slack (float).

   </blockquote>
   </details>

7. **Alpha-Beta pruning can: ?** *[49th Special BCS NPU PreliAna 419]*  
   (a) change the final minimax result  
   (b) Only reduces the number of nodes evaluated  
   (c) increase the depth of the tree  
   (d) Increase the branching factor

   answer: b — Only reduces the number of nodes evaluated  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Only reduces the number of nodes evaluated.** Alpha-beta pruning skips branches that cannot change the final decision, so it gives exactly the same result as plain minimax while looking at fewer nodes.

   **Minimax** is a search algorithm for two-player games (like chess or tic-tac-toe). The MAX player picks the move with the highest score and the MIN player picks the lowest. **Alpha-beta pruning** speeds it up with two values:

   - **α (alpha)**: the best (highest) score MAX can already guarantee.
   - **β (beta)**: the best (lowest) score MIN can already guarantee.

   When **α ≥ β** at a node, the remaining children of that node cannot affect the final choice, so they are *pruned* (not evaluated). The game tree itself does not change.

   Why the other options are wrong:

   - (a) It never changes the final minimax value; the pruned branches could not have been chosen anyway.
   - (c) It does not increase the depth of the tree. (Because it saves time, a program *can* afford to search deeper in the same time, but the pruning itself does not change the tree.)
   - (d) It does not change the branching factor (the number of moves per position).

   **Remember for the exam**

   | Point | Minimax | With alpha-beta |
   |---|---|---|
   | Result | optimal move | same optimal move |
   | Time (worst case) | O(b^d) | O(b^d) |
   | Time (best move ordering) | O(b^d) | **O(b^(d/2))** |

   - b = branching factor, d = depth.
   - Best case lets the search go about twice as deep in the same time.
   - Move ordering matters: checking the best moves first gives the most pruning.

   </blockquote>
   </details>

8. **Adaptive maintenance is required when:** *[49th Special BCS (Computer Science) NPU PreliAna 845]*  
   (a) errors are found in software  
   (b) user requirements are stable  
   (c) documentation is missing  
   (d) the environment such as OS, hardware changes

   answer: d — the environment such as OS, hardware changes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) the environment such as OS, hardware changes.** Adaptive maintenance changes the software so that it keeps working when its environment changes — a new operating system, new hardware, a new database or new laws and rules.

   **Software maintenance** is any change made to software after it is delivered. The software itself may be correct, but the world around it changes. For example, a bank application must be updated when the bank moves to a new OS version or a new database server. That kind of change is **adaptive** maintenance: the software *adapts* to its new surroundings.

   Why the other options are wrong:

   - (a) Fixing errors found in the software is **corrective** maintenance.
   - (b) Stable user requirements mean there is *no* need to change; new or changed requirements lead to **perfective** maintenance.
   - (c) Missing documentation is improved through **preventive** maintenance (making future maintenance easier), not adaptive.

   **Remember for the exam**

   | Type | Trigger | Example |
   |---|---|---|
   | Corrective | bugs found in use | fix a wrong interest calculation |
   | Adaptive | environment changes | port the app to a new OS |
   | Perfective | new or changed user needs | add a new report, speed up a screen |
   | Preventive | future problems | refactor code, update documentation |

   - Perfective maintenance usually takes the largest share (about 50%) of maintenance effort.
   - Preventive maintenance is also called *re-engineering* in some books.

   </blockquote>
   </details>

9. **Software is modified after release to fix bugs reported by its users. Which type of maintenance is this?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Preventive maintenance  
   B. Perfective maintenance  
   C. Adaptive maintenance  
   D. Corrective maintenance

   answer: D — Corrective maintenance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Corrective maintenance.** Fixing bugs that users report after the software is delivered is corrective maintenance: it *corrects* faults.

   *Software maintenance* means any change made to software after it has been delivered to the customer. The international standard ISO/IEC/IEEE 14764 groups maintenance into four types. E. Burton Swanson first described three of them in 1976 (corrective, adaptive, perfective); preventive was added later.

   **Corrective maintenance** is "reactive": something already went wrong. A user finds that the loan interest is calculated wrongly, or the app crashes when a name has a special character. The team finds the fault and releases a fix (a *patch* or *hotfix*). The standard defines it as a modification made after delivery to correct problems that were discovered.

   Everyday example: you buy a new car, and the window will not roll down. The dealer repairs it. That is corrective. If a new law later requires a new type of number plate and the dealer changes it, that is adaptive. If you ask for a better sound system, that is perfective. A routine service to stop future breakdowns is preventive.

   Why the other options are wrong:
   - **A) Preventive maintenance** – changes made to stop *future* problems before they happen, for example refactoring complex code, updating documentation, or fixing latent (hidden) faults that have not yet caused a failure.
   - **B) Perfective maintenance** – adding new features or improving performance, usability or maintainability because users asked for improvements, even though nothing is broken.
   - **C) Adaptive maintenance** – changing software so it keeps working in a changed *environment*: a new operating system, new hardware, new database version, new laws or business rules.

   **Remember for the exam**

   | Type | Trigger | Example | Nature |
   |---|---|---|---|
   | Corrective | Bug or failure found | Fix a wrong calculation, a crash | Reactive |
   | Adaptive | Environment changes (OS, hardware, law, policy) | Move to a new OS, new VAT rule | Proactive/reactive |
   | Perfective | User wants improvement or new feature | Faster report, new screen | Proactive |
   | Preventive | Avoid future problems | Refactoring, code restructuring, documentation | Proactive |

   - ISO/IEC 14764 groups corrective and preventive as **corrections**, and adaptive and perfective as **enhancements**.
   - Surveys (Lientz and Swanson) show adaptive plus perfective work takes about 75% of maintenance effort, with perfective the single largest share; corrective plus preventive take only about 25%.
   - Maintenance usually costs more than development over the life of a system (often 60–80% of total cost).
   - **Emergency maintenance** is a sub-type of corrective done urgently to keep a system running.
   - **Lehman's laws** of software evolution: a program used in the real world must keep changing, or it becomes less useful (law of continuing change), and its complexity grows unless work is done to reduce it.
   - **Re-engineering** = restructuring old (legacy) software to make it easier to maintain; **reverse engineering** = studying existing code to recover its design.
   - Trap: "fix bugs" = corrective; "new environment" = adaptive; "new features" = perfective; "future problems" = preventive.

   </blockquote>
   </details>

10. **Which type of maintenance deals with changes in the software's environment?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Perfective maintenance  
   B. Corrective maintenance  
   C. Adaptive maintenance  
   D. Preventive maintenance

   answer: C — Adaptive maintenance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Adaptive maintenance.** Adaptive maintenance changes software so that it keeps working when its *environment* changes, such as a new operating system, new hardware, a new database version, or new laws and business rules.

   *Software maintenance* is any change made to software after delivery. ISO/IEC/IEEE 14764 defines adaptive maintenance as a modification made after delivery "to keep a software product usable in a changed or changing environment." The software itself has no bug; the world around it has changed.

   The *environment* of a program means everything it depends on or must obey:
   - **Technical environment** – operating system (for example Windows 10 to Windows 11), hardware, compilers, browsers, cloud platform, third-party libraries and APIs.
   - **Business and legal environment** – government regulations, tax rules, central bank directives, company policies.

   Example: Bangladesh Bank issues a new rule on how loan classification must be reported. The bank's software has no bug, but it must be changed to follow the new rule. That change is adaptive maintenance. Another example: an Android app must be updated because Google's new Android version stops supporting an old permission method.

   Why the other options are wrong:
   - **A) Perfective maintenance** – improving the software or adding new features because users ask for them (better speed, new reports, nicer screens). The environment has not changed; user wishes have.
   - **B) Corrective maintenance** – fixing bugs and errors that users or testers have found.
   - **D) Preventive maintenance** – restructuring or documenting the code to prevent future problems and make it easier to maintain (refactoring, removing dead code).

   **Remember for the exam**

   | Type | One-line meaning | Key word in the question |
   |---|---|---|
   | Corrective | Fix faults found after release | "bug", "error", "defect reported" |
   | Adaptive | Fit a changed environment | "new OS", "new hardware", "new law/regulation", "platform migration" |
   | Perfective | Improve or add features | "user request", "enhancement", "performance improvement" |
   | Preventive | Stop future problems | "refactoring", "restructuring", "latent faults", "future maintainability" |

   - The first three types (corrective, adaptive, perfective) were named by **E. B. Swanson (1976)**; preventive came later in IEEE/ISO standards.
   - ISO/IEC 14764 groups adaptive and perfective as **enhancements**, corrective and preventive as **corrections**.
   - About 75% of maintenance effort goes to adaptive plus perfective work, and only about 25% to corrective plus preventive (classic survey figures).
   - Migrating a system to the cloud or to a new database engine is a common example of adaptive maintenance.
   - Trap: "new government regulation" sounds like a "new requirement" (perfective), but because the change is forced by the outside environment, exam keys mark it adaptive.

   </blockquote>
   </details>

## Design Patterns (6)

1. **Which pattern ensures a class has only one instance with a global access point?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 774]*  
   (a) Factory Method  
   (b) Builder  
   (c) Singleton  
   (d) Decorator

   answer: c — Singleton  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Singleton.** The Singleton pattern makes sure a class has only one object (instance) and gives one global way to reach it.

   A **design pattern** is a proven, reusable solution to a common design problem. **Singleton** is a *creational* pattern (it controls how objects are created). It is built in three steps:

   - Make the **constructor private**, so no other code can call `new`.
   - Keep the one object in a **private static** field.
   - Provide a **public static** method, usually `getInstance()`, that creates the object the first time and returns the same object every time after.

   ```java
   class Logger {
       private static Logger instance;
       private Logger() { }
       public static Logger getInstance() {
           if (instance == null) instance = new Logger();
           return instance;
       }
   }
   ```

   Typical uses: a logger, a configuration manager, a database connection pool, a thread pool.

   Why the other options are wrong:

   - (a) **Factory Method** lets subclasses decide which class to create; it can create many objects.
   - (b) **Builder** builds a complex object step by step (e.g., a long object with many optional fields).
   - (d) **Decorator** is a *structural* pattern that adds new behaviour to an object by wrapping it.

   **Remember for the exam**

   | GoF category | Patterns |
   |---|---|
   | Creational (5) | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
   | Structural (7) | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
   | Behavioral (11) | Observer, Strategy, Command, Iterator, State, Template Method, Chain of Responsibility, Mediator, Memento, Visitor, Interpreter |

   - GoF = "Gang of Four" (Gamma, Helm, Johnson, Vlissides), 23 patterns in total.

   </blockquote>
   </details>

2. **In the Model-View-Controller (MVC) architecture used in web applications, which component is responsible for handling HTTP requests such as GET and POST?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 868]*  
   (a) Model  
   (b) View  
   (c) Controller  
   (d) Both Model and View

   answer: c — Controller  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Controller.** In MVC, the Controller receives the user's request (such as an HTTP GET or POST), decides what to do, talks to the Model and then picks the View to send back.

   **MVC (Model–View–Controller)** is a design pattern that splits an application into three parts, so that data, screens and logic stay separate:

   - **Model**: the data and business rules; it reads from and writes to the database.
   - **View**: what the user sees — the HTML page or screen. It only displays data.
   - **Controller**: the middle layer. It handles incoming requests and user input, calls the Model, and passes the result to the View.

   In a web framework (Spring MVC, ASP.NET MVC, Laravel, Django-style routing), a URL such as `GET /students/5` is routed to a **controller action**, which loads student 5 from the Model and returns a View.

   Why the other options are wrong:

   - (a) The **Model** holds data and logic, but it never receives HTTP requests directly.
   - (b) The **View** only shows data; it passes user actions to the Controller.
   - (d) Both Model and View are wrong for the reasons above.

   ![MVC design pattern: the user sends a request to the Controller, the Controller contacts the Model, the Model returns data, the Controller delivers it to the View, and the View shows it to the user](images/software-engineering-mvc-design-pattern.webp)
   *Figure: Request flow in MVC. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Request flow: User → **Controller** → Model → Controller → **View** → User.
   - Main benefit: **separation of concerns** — UI, data and logic can change independently.
   - Related patterns: **MVP** (Model–View–Presenter), **MVVM** (Model–View–ViewModel, used with data binding).
   - Django calls its version **MVT** (Model–View–Template).

   </blockquote>
   </details>

3. **Design pattern for hierarchical structure is ______** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 26 (ET: BIBM)]*  
   (a) Structure chart  
   (b) DFD  
   (c) ERD  
   (d) UML

   answer: a — Structure chart  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Structure chart.** A structure chart shows the hierarchical structure of a program's modules — which module calls which, from the top module down.

   A **structure chart** is a design tool from **structured design**. It is drawn as a tree:

   - The top box is the main (control) module.
   - Lines go down to the sub-modules it calls, and from them to lower sub-modules.
   - Small arrows show the data (open circle) and control flags (filled circle) passed between modules.
   - Special symbols show a conditional call (diamond) and a loop (curved arrow).

   So it is the natural way to show the **hierarchy** of a design. It is usually derived from a DFD by *transform analysis* or *transaction analysis*. (Strictly, a structure chart is a design *notation*, not a "design pattern" in the GoF sense; the question uses "design pattern" loosely.)

   Why the other options are wrong:

   - (b) A **DFD** shows how data flows between processes, stores and entities; it shows no calling hierarchy.
   - (c) An **ERD** (Entity-Relationship Diagram) shows database entities and their relationships.
   - (d) **UML** is a whole family of object-oriented diagrams, not a specific chart for module hierarchy.

   **Remember for the exam**

   | Tool | Shows |
   |---|---|
   | Structure chart | hierarchy of modules (who calls whom) |
   | DFD | flow of data through processes |
   | ERD | entities, attributes, relationships (database) |
   | Flowchart | step-by-step control flow |
   | HIPO chart | Hierarchy plus Input-Process-Output of each module |

   - A structure chart shows *what* each module calls, not the order or logic inside a module.

   </blockquote>
   </details>

4. **Which of the following is a design pattern?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 215 (ET: AUST)]*  
   A) Factory  
   B) List  
   C) Queue  
   D) All of these

   answer: A — Factory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Factory.** Factory is a creational design pattern; List and Queue are data structures, not design patterns.

   A **design pattern** is a general, reusable solution to a problem that keeps coming up in software design. It is a description of how to arrange classes and objects, not ready-made code. The **Factory** pattern (Factory Method) creates objects through a method instead of calling `new` with a concrete class directly. The caller asks the factory for "a shape" and the factory decides whether to return a `Circle` or a `Square`. This keeps the calling code loosely coupled to the concrete classes.

   Why the other options are wrong:

   - B) A **List** is a data structure that stores items in order.
   - C) A **Queue** is a data structure with FIFO (first in, first out) order.
   - D) "All of these" is wrong because List and Queue are not design patterns.

   **Remember for the exam**

   - Design patterns were made popular by the **Gang of Four (GoF)** book (1994): 23 patterns in 3 groups.
   - **Creational**: Singleton, Factory Method, Abstract Factory, Builder, Prototype.
   - **Structural**: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy.
   - **Behavioral**: Observer, Strategy, Command, Iterator, State, Template Method, Chain of Responsibility, Mediator, Memento, Visitor, Interpreter.
   - **Iterator** is a pattern that *walks through* a list or queue; the list itself is not a pattern.
   - Architectural patterns: MVC, layered, client-server, microservices.

   </blockquote>
   </details>

5. **Which of the following is a design pattern?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 238 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1037]*  
   A) List  
   B) Queue  
   C) Factory  
   D) All of above

   answer: C — Factory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Factory.** The Factory pattern is a creational design pattern; List and Queue are data structures.

   A **design pattern** is a tested template for solving a common design problem in object-oriented code. The **Factory** pattern puts object creation inside a special method (the *factory method*). Client code asks the factory for an object of a general type, and the factory decides which concrete class to create. Example: `ShapeFactory.getShape("circle")` returns a `Circle` object, so the client never writes `new Circle()` itself. This makes it easy to add new classes later without changing the client.

   Why the other options are wrong:

   - A) A **List** is a data structure: an ordered collection of items.
   - B) A **Queue** is a data structure that follows FIFO (first in, first out).
   - D) "All of above" is wrong because List and Queue are not design patterns.

   **Remember for the exam**

   | Pattern | Category | One-line idea |
   |---|---|---|
   | Factory Method | Creational | subclass decides which object to create |
   | Abstract Factory | Creational | creates families of related objects |
   | Singleton | Creational | only one instance |
   | Adapter | Structural | converts one interface into another |
   | Decorator | Structural | adds behaviour by wrapping |
   | Observer | Behavioral | notifies all subscribers on change |
   | Strategy | Behavioral | swaps algorithms at run time |

   - GoF book (1994): 23 patterns — 5 creational, 7 structural, 11 behavioral.

   </blockquote>
   </details>

6. **Which one is a behavioral design pattern?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Singleton  
   B. Factory Method  
   C. Observer  
   D. Adapter

   answer: C — Observer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Observer.** Observer is a behavioral design pattern because it is about how objects talk to each other: when one object changes, all objects that "subscribed" to it are told automatically.

   A *design pattern* is a tested, reusable solution to a common design problem in object-oriented software. It is not finished code; it is a template you adapt. The famous catalogue comes from the 1994 book *Design Patterns: Elements of Reusable Object-Oriented Software* by Gamma, Helm, Johnson and Vlissides, called the **Gang of Four (GoF)**. It lists **23 patterns** in three groups:
   - **Creational** – how objects are *created*.
   - **Structural** – how classes and objects are *combined* into bigger structures.
   - **Behavioral** – how objects *communicate* and share responsibility.

   **How Observer works:** one object is the *subject* (publisher). Other objects are *observers* (subscribers). Observers register with the subject. When the subject's state changes, it calls a method (for example `update()`) on every observer. Everyday example: you subscribe to a YouTube channel; when a new video is uploaded, every subscriber gets a notification. Uses: GUI event listeners, stock price tickers, the "View" updating in MVC. It is also called **Publish–Subscribe** or **Dependents**.

   ```
   Subject (YouTube channel)
     ├── attach(observer)
     ├── detach(observer)
     └── notify()  ──►  observer1.update()
                   ──►  observer2.update()
   ```

   Why the other options are wrong:
   - **A) Singleton** – a *creational* pattern. It makes sure a class has only one object and gives a global access point to it (for example one database connection pool or one logger).
   - **B) Factory Method** – a *creational* pattern. A method decides which subclass object to create, so the caller does not use `new` with a concrete class.
   - **D) Adapter** – a *structural* pattern. It converts one interface into another that the client expects, like a plug adapter for a foreign socket. Also called *Wrapper*.

   **Remember for the exam**

   | Category (count) | Patterns |
   |---|---|
   | Creational (5) | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
   | Structural (7) | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
   | Behavioral (11) | Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor |

   - Memory trick for structural: **"ABCDFFP"** (Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy).
   - Quick one-liners often asked:
     - **Strategy** – swap algorithms at run time (for example different payment methods).
     - **Iterator** – visit items of a collection one by one without exposing its inside.
     - **Command** – wrap a request as an object (supports undo/redo).
     - **State** – an object changes behaviour when its internal state changes.
     - **Template Method** – a base class fixes the steps of an algorithm; subclasses fill in some steps.
     - **Decorator** – add new responsibilities to an object at run time without changing its class.
     - **Facade** – one simple interface in front of a complex subsystem.
     - **Proxy** – a stand-in object that controls access to the real one.
     - **Prototype** – create new objects by cloning an existing one.
     - **Builder** – build a complex object step by step.
   - **MVC** (Model–View–Controller) is an *architectural* pattern, not one of the 23 GoF patterns, but it uses Observer, Strategy and Composite inside.
   - Trap: "Factory" alone is often confused; both Factory Method and Abstract Factory are creational.

   </blockquote>
   </details>

## Cost Estimation & COCOMO (4)

1. **Which of the following is an appropriate definition of earned value in project management?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 883]*  
   (a) Work completed measured in terms of budget authorized for that work  
   (b) A time-phased budget estimating total project cost  
   (c) The authorized budget for planned work  
   (d) Actual cost incurred for performed work

   answer: a — Work completed measured in terms of budget authorized for that work  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Work completed measured in terms of budget authorized for that work.** Earned value (EV) is the budgeted cost of the work that has actually been done so far.

   **Earned Value Management (EVM)** is a project control method that compares three numbers at a given date:

   - **Planned Value (PV)**, also called BCWS (Budgeted Cost of Work Scheduled): the budget for the work that *should* be done by now.
   - **Earned Value (EV)**, also called BCWP (Budgeted Cost of Work Performed): the budget for the work that *has* been done.
   - **Actual Cost (AC)**, also called ACWP (Actual Cost of Work Performed): the money actually spent on that work.

   Example: the total budget is Tk 4,000 and 20% of the work is complete, so EV = 0.20 × 4,000 = Tk 800, whatever was really spent.

   Why the other options are wrong:

   - (b) A time-phased budget for the whole project is the **performance measurement baseline** (the PV curve), not EV.
   - (c) The authorized budget for *planned* work is **Planned Value (PV)**.
   - (d) The actual cost of performed work is **Actual Cost (AC / ACWP)**.

   **Remember for the exam**

   | Measure | Formula | Meaning |
   |---|---|---|
   | Schedule Variance (SV) | EV − PV | negative = behind schedule |
   | Cost Variance (CV) | EV − AC | negative = over budget |
   | Schedule Performance Index (SPI) | EV ÷ PV | < 1 = behind schedule |
   | Cost Performance Index (CPI) | EV ÷ AC | < 1 = over budget |
   | Estimate at Completion (EAC) | BAC ÷ CPI | forecast final cost |

   - **BAC** (Budget at Completion) = total planned budget of the project.
   - EV is always the first term in every variance and index.

   </blockquote>
   </details>

2. **Which of the following explains the COCOMO model in software estimation?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 883]*  
   (a) Effort and duration estimated from software size  
   (b) Effort estimated from duration  
   (c) Size and duration estimated from effort  
   (d) Size and effort estimated from duration

   answer: a — Effort and duration estimated from software size  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Effort and duration estimated from software size.** COCOMO takes the size of the software (in KLOC, thousands of lines of code) and calculates the effort in person-months and the development time in months.

   **COCOMO** (Constructive Cost Model) was published by **Barry Boehm** in 1981. It is an *algorithmic* (formula-based) estimation model. In **Basic COCOMO**:

   - Effort: $E = a \times (KLOC)^b$ person-months
   - Development time: $T = c \times E^d$ months
   - Average staff: $E / T$ persons

   The constants a, b, c, d depend on the project type. So the chain is **size → effort → duration**.

   Example (organic, 32 KLOC): E = 2.4 × 32^1.05 ≈ 91 PM; T = 2.5 × 91^0.38 ≈ 13.9 months.

   Why the other options are wrong:

   - (b) Effort is not estimated from duration; duration is estimated *from* effort.
   - (c) Size is the *input* of COCOMO, not an output.
   - (d) Same problem: size is the input, and duration is the last output, not the starting point.

   **Remember for the exam**

   | Project type | a | b | c | d | Description |
   |---|---|---|---|---|---|
   | Organic | 2.4 | 1.05 | 2.5 | 0.38 | small team, familiar, simple |
   | Semi-detached | 3.0 | 1.12 | 2.5 | 0.35 | medium size and experience |
   | Embedded | 3.6 | 1.20 | 2.5 | 0.32 | tight hardware or rule constraints |

   - Three levels: **Basic** (size only), **Intermediate** (adds 15 cost drivers → EAF), **Detailed** (cost drivers per phase and module).
   - **COCOMO II** (1995/2000) has three sub-models: Application Composition, Early Design, Post-Architecture.

   </blockquote>
   </details>

3. **Which one is used for Software development project scheduling?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 853]*  
   (a) Pie chart  
   (b) Bar chart  
   (c) Gantt chart  
   (d) All of the above

   answer: c — Gantt chart  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Gantt chart.** A Gantt chart is the standard tool for showing a software project's schedule: every task is a horizontal bar placed on a timeline.

   **Why it is right**

   *Project scheduling* means deciding when each task starts, how long it runs and when it ends. A Gantt chart draws this as a calendar:

   - the left side lists the tasks (for example, requirements, design, coding, testing),
   - the top shows time (days, weeks or months),
   - each task is a bar; its length is the task's duration,
   - arrows can show *dependencies* (task B cannot start until task A finishes),
   - shading on a bar can show how much of the task is done.

   So a manager can see the whole plan, the overlaps and the progress at a glance.

   ![Gantt chart with tasks as horizontal bars on a weekly timeline, showing percent complete, a today line and start-to-start, finish-to-start and finish-to-finish dependency arrows](images/software-engineering-gantt-chart-anatomy.png)
   *Figure: Parts of a Gantt chart. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) Pie chart shows parts of a whole (shares, percentages). It has no time axis, so it cannot show a schedule.
   - (b) Bar chart compares amounts between categories. A Gantt chart is a special kind of bar chart, but a plain bar chart is not a scheduling tool.
   - (d) All of the above is wrong because the pie chart and the plain bar chart are not used for scheduling.

   **Remember for the exam**

   | Tool | What it shows |
   |---|---|
   | Gantt chart | Task bars on a timeline; schedule and progress (invented by Henry Gantt) |
   | PERT chart | Network of tasks with optimistic, most likely and pessimistic time estimates |
   | CPM | Finds the *critical path*, the longest chain of tasks that fixes the project length |
   | Work Breakdown Structure (WBS) | Splits the project into smaller tasks (a tree), done before scheduling |

   - PERT expected time: $t_e = (t_o + 4t_m + t_p)/6$.
   - A task on the critical path has zero *slack* (float); delaying it delays the whole project.

   </blockquote>
   </details>

4. **There are 32 kilo lines of code of an organic software. The normal development time (in months) using COCOMO model:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) 6  
   (b) 7  
   (c) 14  
   (d) 21

   answer: c — 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 14.** Using the Basic COCOMO formulas for an organic project, 32 KLOC needs about 91 person-months of effort and about 14 months of development time.

   **Why it is right**

   *COCOMO* (Constructive Cost Model, by Barry Boehm) estimates effort and time from the size of the code in *KLOC* (thousands of lines of code). Basic COCOMO uses two formulas:

   - Effort: $E = a \times (KLOC)^b$ person-months
   - Development time: $T_{dev} = c \times E^d$ months

   For an *organic* project (small team, familiar problem) the constants are a = 2.4, b = 1.05, c = 2.5, d = 0.38.

   Step 1: Effort

   $E = 2.4 \times 32^{1.05} = 2.4 \times 38.05 \approx 91.3$ person-months

   Step 2: Development time

   $T_{dev} = 2.5 \times 91.3^{0.38} = 2.5 \times 5.56 \approx 13.9 \approx 14$ months

   Step 3 (extra): Average team size = $E / T_{dev} = 91.3 / 13.9 \approx 6.6$, so about 7 people.

   **Why the other options are wrong**

   - (a) 6 and (b) 7 are close to the average number of *people* (about 6.6), not the time in months.
   - (d) 21 does not come from the organic formulas; the effort and time above give about 14 months.

   **Remember for the exam**

   | Mode | a | b | c | d | Typical project |
   |---|---|---|---|---|---|
   | Organic | 2.4 | 1.05 | 2.5 | 0.38 | Small team, well-known problem (2-50 KLOC) |
   | Semi-detached | 3.0 | 1.12 | 2.5 | 0.35 | Medium size, mixed experience |
   | Embedded | 3.6 | 1.20 | 2.5 | 0.32 | Tight hardware or rules, e.g. ATM, air traffic control |

   - Effort is in person-months; time is in months; people = effort / time.
   - Basic COCOMO uses only size; Intermediate COCOMO adds 15 *cost drivers* (EAF); Detailed COCOMO applies drivers phase by phase.

   </blockquote>
   </details>

## Software Quality & Reliability (4)

1. **Which of the following is the appropriate description of a hot site in a backup configuration?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 875]*  
   (a) A shared site prepared for loading backup data and programs after failure  
   (b) A standby site updated in real time via network, allowing immediate resumption  
   (c) A spare site prepared beforehand where hardware and backups are loaded manually  
   (d) A spare site with hardware only, backups restored when failure occurs

   answer: b — A standby site updated in real time via network, allowing immediate resumption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A standby site updated in real time via network, allowing immediate resumption.** A *hot site* is a fully ready backup site that keeps a live copy of the data, so work can move there almost at once.

   **Why it is right**

   A *backup site* (or disaster recovery site) is a second location a company can use when its main data centre fails because of fire, flood, power loss and so on. Backup sites are graded by how ready they are:

   - A **hot site** already has the same hardware, software and network links running. Data is copied to it continuously over the network, so it is always up to date. When the main site fails, operations switch over in minutes or even seconds.
   - It is the fastest option, but also the most expensive, because a second full system must be kept running all the time.

   **Why the other options are wrong**

   - (a) A shared site that is only *prepared for loading* backups is not ready to run at once; it is a shared (reciprocal) site, not a hot site.
   - (c) A spare site where hardware exists but backups are loaded by hand after the failure is a *warm site*.
   - (d) A spare site where data must be restored only after the failure is also not hot; at best it is a warm site, and an empty room with only power and space is a *cold site*.

   **Remember for the exam**

   | Site | Equipment ready? | Data up to date? | Recovery time | Cost |
   |---|---|---|---|---|
   | Hot | Yes, running | Yes, real-time copy | Seconds to hours | Highest |
   | Warm | Yes, partly | No, restore latest backup | Hours to days | Medium |
   | Cold | No (space and power only) | No | Days to weeks | Lowest |

   - *RTO* (Recovery Time Objective): how fast the system must be back.
   - *RPO* (Recovery Point Objective): how much recent data loss is acceptable.
   - A low RTO and low RPO need a hot site.

   </blockquote>
   </details>

2. **Which of the following is an example of a fail-safe concept for improving the security and reliability of an information system?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 878]*  
   (a) Even when the user performs an incorrect operation, a problem does not occur in the system.  
   (b) Even when there is a partial system fault, the required functions of the overall system are maintained.  
   (c) When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.  
   (d) When a system failure occurs, processing is continued by switching to a standby system.

   answer: c — When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.** *Fail-safe* means that when something breaks, the system moves to a safe state, even if that means stopping.

   **Why it is right**

   Reliability design has several "F" terms that exams like to mix up. Fail-safe puts **safety first**: the designer accepts that the system may stop, as long as the failure causes no harm. Examples:

   - a railway signal turns red when its power fails, so trains stop;
   - a machine shuts itself down when it overheats;
   - a lift (elevator) locks its brakes when a cable sensor fails.

   Option (c) says exactly this: a device fails, and the system stops safely to keep damage small.

   **Why the other options are wrong**

   - (a) Stopping a user's wrong operation from causing trouble is *fool-proof* design (protection against human error).
   - (b) Keeping the main functions running during a partial fault, maybe with lower performance, is *fail-soft* (graceful degradation).
   - (d) Continuing work by switching to a standby system is *fail-over*, a way to achieve *fault tolerance*.

   **Remember for the exam**

   | Term | Idea in one line |
   |---|---|
   | Fail-safe | On failure, go to a safe state (often stop) |
   | Fail-soft | On failure, cut off the faulty part and keep running with reduced function |
   | Fail-over | On failure, switch automatically to a standby system |
   | Fail-back | Return work from the standby to the repaired main system |
   | Fault tolerance | Keep full normal operation despite faults, usually through redundancy |
   | Fault avoidance | Prevent faults from happening (better parts, testing, maintenance) |
   | Fool-proof | Design so that users cannot make dangerous mistakes |

   </blockquote>
   </details>

3. **Which of the following describes a fail-over system?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 879]*  
   (a) When a device fails, the system automatically switches to another standby system.  
   (b) The system can detect and correct single-bit memory errors.  
   (c) The system can perform rollback recovery after transaction failure.  
   (d) The system stops safely to avoid further damage.

   answer: a — When a device fails, the system automatically switches to another standby system.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) When a device fails, the system automatically switches to another standby system.** That automatic switch from a failed main system to a backup is what *fail-over* means.

   **Why it is right**

   In a fail-over setup there are at least two systems: a *primary* (active) one and a *standby* (backup) one. The standby keeps checking the primary, often with a "heartbeat" signal. When the primary stops responding, the standby takes over its work, usually without anyone doing it by hand. Users may notice only a short pause. Fail-over is a common way to build *high availability* and *fault tolerance*, for example in database clusters, web server pairs and bank core systems.

   **Why the other options are wrong**

   - (b) Detecting and correcting single-bit memory errors is done by *ECC memory* (Error-Correcting Code), using extra check bits such as a Hamming code.
   - (c) Undoing a failed transaction to a safe earlier point is *rollback recovery* in a database, using a log.
   - (d) Stopping safely to avoid more damage is *fail-safe*, not fail-over.

   **Remember for the exam**

   - **Fail-over**: switch to the standby when the primary fails.
   - **Fail-back**: move work back to the primary after it is repaired.
   - **Active-standby** (active-passive): only one system works at a time; the other waits.
   - **Active-active**: both systems share the load; if one fails, the other carries all of it.
   - **Hot standby**: backup is running and up to date, so takeover is almost instant. **Cold standby**: backup must be started and loaded first, so takeover is slow.
   - Fail-safe = stop safely; fail-soft = keep running with reduced function; fool-proof = guard against user mistakes.

   </blockquote>
   </details>

4. **MTBF = 90 and MTTR = 10. What is the availability?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. 90%  
   B. 10%  
   C. 11.1%  
   D. 80%

   answer: A — 90%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) 90%.** Availability = MTBF / (MTBF + MTTR) = 90 / (90 + 10) = 90 / 100 = 0.90, which is 90%.

   *Availability* tells us what share of the total time a system is up and usable. Two numbers decide it:
   - **MTBF (Mean Time Between Failures)** – on average, how long the system runs before it breaks. Bigger is better.
   - **MTTR (Mean Time To Repair)** – on average, how long it takes to fix the system after a failure. Smaller is better.

   Think of a bank ATM. It works for 90 hours, then breaks and needs 10 hours to repair, then works for 90 hours again, and so on. In every cycle of 90 + 10 = 100 hours, it is usable for 90 hours. So it is available 90 out of 100 hours = 90%. The formula is just "up time divided by total time".

   **Step by step**
   - Step 1: Write the formula: A = MTBF / (MTBF + MTTR).
   - Step 2: Put in the values: A = 90 / (90 + 10).
   - Step 3: Add the bottom: A = 90 / 100.
   - Step 4: Change to percent: A = 0.9 × 100 = 90%.

   Why the other options are wrong:
   - **B) 10%** – this is MTTR / (MTBF + MTTR) = 10/100, the share of time the system is *down* (unavailability), not available.
   - **C) 11.1%** – this is MTTR / MTBF = 10/90. It divides the wrong numbers and has no standard meaning.
   - **D) 80%** – this is (MTBF − MTTR) / (MTBF + MTTR) = 80/100, a wrong formula. Do not subtract MTTR on top.

   **Remember for the exam**

   | Term | Meaning | Formula / note |
   |---|---|---|
   | MTBF | Average working time between two failures (repairable systems) | Total up time / number of failures |
   | MTTF | Mean Time To Failure, used for items that are thrown away, not repaired (for example a bulb) | Total up time / number of units failed |
   | MTTR | Average time to repair and bring back to service | Total repair time / number of repairs |
   | Availability (A) | Share of time the system is usable | A = MTBF / (MTBF + MTTR) |
   | Unavailability | Share of time the system is down | 1 − A = MTTR / (MTBF + MTTR) |
   | Failure rate (λ) | Failures per unit time | λ = 1 / MTBF |
   | Repair rate (μ) | Repairs per unit time | μ = 1 / MTTR |

   - Some books write A = MTTF / (MTTF + MTTR). In MCQs, treat MTBF and MTTF the same way unless the question says otherwise.
   - To raise availability, either make MTBF longer (fewer failures) or make MTTR shorter (faster repair).
   - Quick practice: MTBF = 50 h, MTTR = 10 h gives A = 50/60 ≈ 83.3%. MTBF = 99 h, MTTR = 1 h gives A = 99%.
   - **"Nines" of availability** (per year, about 8,760 hours):

   | Availability | Name | Downtime per year (about) |
   |---|---|---|
   | 99% | two nines | 3.65 days |
   | 99.9% | three nines | 8.76 hours |
   | 99.99% | four nines | 52.6 minutes |
   | 99.999% | five nines | 5.26 minutes |

   - **Reliability vs availability:** reliability is the chance the system works *without failing* for a given time; availability is the share of time it is *up*, even if it failed and was repaired in between. A system that fails often but is fixed in seconds can have high availability but low reliability.
   - Systems in series (all must work): A_total = A1 × A2. Systems in parallel (any one is enough): A_total = 1 − (1 − A1)(1 − A2).

   </blockquote>
   </details>

## Software Requirements Engineering (3)

1. **Which one is an example of non-functional properties of a software system?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Coding  
    খ) Debug  
    গ) Security  
    ঘ) Proto

   answer: গ — Security  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Security.** Security is a *non-functional* property: it says how well the system protects itself, not what job the system does.

   **Why it is right**

   Software requirements come in two groups:

   - **Functional requirements** say *what* the system must do: its features and its response to inputs. Example: "The user can transfer money to another account."
   - **Non-functional requirements** say *how well* the system must do it. They are quality attributes and constraints. Example: "All account data must be encrypted" (security) or "A balance check must finish within 2 seconds" (performance).

   Security fits the second group. It does not add a new feature; it sets a quality level that every feature must meet.

   **Why the other options are wrong**

   - (ক) Coding is an activity in the development process (writing the program), not a property of the finished system.
   - (খ) Debug (debugging) is the activity of finding and fixing bugs; it is also a process step, not a property.
   - (ঘ) Proto (prototype) is an early working model used to understand requirements; it is a technique, not a property.

   **Remember for the exam**

   | Non-functional property | Meaning |
   |---|---|
   | Performance | Speed, response time, throughput |
   | Security | Protection from unauthorized access |
   | Reliability | Works correctly without failure over time |
   | Availability | Fraction of time the system is up (e.g. 99.9%) |
   | Usability | Easy to learn and use |
   | Scalability | Handles more users or data by adding resources |
   | Maintainability / Portability | Easy to change / easy to move to another platform |

   - Functional requirements are often shown with *use cases*; non-functional ones are often called *quality attributes* or "-ilities".

   </blockquote>
   </details>

2. **If every requirement can be checked by a cost-effective process, then software requirement specification (SRS) is called-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 898], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 503 (ET: ANZA)]*  
   (a) Complete  
   (b) Traceable  
   (c) Verifiable  
   (d) Modifiable

   answer: c — Verifiable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Verifiable.** By the IEEE 830 definition, an SRS is *verifiable* when for every requirement there is some finite, cost-effective process (a test, an inspection or an analysis) that can check whether the software meets it.

   **Why it is right**

   An *SRS* (Software Requirements Specification) is the document that lists what the software must do. A requirement is useful only if we can later prove it was met. "The system should be fast" cannot be checked, because "fast" has no measure. "The system shall answer a search in under 2 seconds" can be checked with a simple test. When every requirement in the SRS is written in such a measurable way, the whole SRS is called verifiable.

   **Why the other options are wrong**

   - (a) Complete means the SRS contains every requirement and the response to every kind of input, with no "to be determined" gaps.
   - (b) Traceable means the origin of each requirement is clear and each one can be followed forward to design, code and test cases.
   - (d) Modifiable means the SRS is organized so that changes can be made easily and consistently, without repeating the same requirement in many places.

   **Remember for the exam**

   | SRS quality | Key phrase in the question |
   |---|---|
   | Correct | Every requirement is one the software really must meet |
   | Unambiguous | Each requirement has only one meaning |
   | Complete | Nothing is missing |
   | Consistent | No two requirements conflict |
   | Ranked | Requirements are marked by importance and stability |
   | Verifiable | Each requirement can be checked by a cost-effective process |
   | Modifiable | Easy to change; structure and style allow safe changes |
   | Traceable | Origin is clear and it links forward to design, code, tests |

   - These eight qualities come from IEEE Std 830-1998.

   </blockquote>
   </details>

3. **A specification stating 'The system should have availability of 99% and process 1,000 requests in 10 seconds' represents which type of requirement?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Functional requirement  
   B. Non-functional requirement  
   C. Domain constraint  
   D. Business rule

   answer: B — Non-functional requirement  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Non-functional requirement.** "99% availability" and "1,000 requests in 10 seconds" do not describe *what* the system does; they describe *how well* it must do it (availability and performance). Such quality targets are non-functional requirements.

   *Requirements* are statements of what the customer needs from a system. They are written in the **SRS (Software Requirements Specification)** document and split into two main kinds:
   - **Functional requirements (FR)** – the services and behaviour the system must provide: inputs, processing, outputs. They answer "*What* should the system do?" Example: "The system shall let a customer transfer money between two accounts." "The system shall send an SMS after every withdrawal."
   - **Non-functional requirements (NFR)** – the qualities and constraints of the system. They answer "*How well* should the system do it?" Example: "Each page shall load within 3 seconds." "The system shall be available 99.9% of the time." "All passwords shall be stored encrypted."

   In the question, "availability of 99%" is an **availability/reliability** requirement, and "process 1,000 requests in 10 seconds" (that is, 100 requests per second) is a **performance (throughput)** requirement. Both are measurable quality targets, so both are NFRs. A good NFR is always measurable, like these, not vague like "the system should be fast."

   Why the other options are wrong:
   - **A) Functional requirement** – describes a feature or action (for example "the system shall generate a monthly account statement"). The statement in the question names no feature; it gives quality numbers.
   - **C) Domain constraint** – a domain requirement comes from the application field itself, such as a banking interest-calculation rule or a medical safety standard that every system in that field must follow. Availability and throughput are general quality attributes, not rules of a specific domain.
   - **D) Business rule** – a policy of the organisation that the software must enforce, for example "a savings account cannot be overdrawn" or "transfers above 5 lakh taka need manager approval."

   **Remember for the exam**

   | Point | Functional | Non-functional |
   |---|---|---|
   | Question answered | What does it do? | How well does it do it? |
   | Focus | Features, behaviour | Quality attributes, constraints |
   | Example | Login, fund transfer, print report | Speed, uptime, security, usability |
   | Testing | Functional testing (unit, integration, system) | Performance, load, security, usability testing |
   | If missing | Feature is absent | System may work but be unusable or unsafe |

   Common NFR categories (sometimes called the "-ilities"):
   - **Performance** – response time, throughput, latency.
   - **Availability** – percentage of uptime (99.9% = three nines).
   - **Reliability** – MTBF, failure rate.
   - **Scalability** – handles more users or data by adding resources.
   - **Security** – authentication, encryption, access control.
   - **Usability** – easy to learn and use.
   - **Maintainability**, **portability**, **interoperability**, **recoverability** (RTO/RPO), **compliance** (legal/regulatory).

   - Sommerville splits NFRs into **product**, **organisational** and **external** requirements.
   - The **FURPS+** model: Functionality, Usability, Reliability, Performance, Supportability (+ design, implementation, interface, physical constraints).
   - ISO/IEC 25010 (earlier ISO 9126) defines the standard software quality characteristics.
   - **User requirements** are written in plain language for customers; **system requirements** are detailed and technical for developers.
   - Trap: a sentence with numbers about speed, time, uptime or capacity is almost always an NFR.

   </blockquote>
   </details>
