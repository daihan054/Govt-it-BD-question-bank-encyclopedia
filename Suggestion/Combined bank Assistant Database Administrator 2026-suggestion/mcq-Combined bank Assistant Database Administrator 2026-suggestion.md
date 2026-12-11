# কম্বাইন্ড ব্যাংক অ্যাসিস্ট্যান্ট ডেটাবেজ অ্যাডমিনিস্ট্রেটর ২০২৬ — MCQ সাজেশন

**ভিত্তি:** [`2. All-previous-year-question/`](../../2.%20All-previous-year-question/)-এর ৪৮টি `.md` ফাইল সম্পূর্ণ পড়া হয়েছে — ৭,৭৪৭টি প্রশ্ন, ৪১০টি আলাদা পরীক্ষা, ২০০৭–২০২৬। MCQ অংশে ৪,২০৭টি প্রশ্ন। এই পদের **৮টি পরীক্ষার ৩১৮টি রেকর্ড** (MCQ ১৮৬ + লিখিত ১৩২)।

**মূল রেফারেন্স প্রশ্নপত্র:**

| পরীক্ষা | MCQ | লিখিত |
|---|---|---|
| `Sonali and Janata Bank Assistant Database Administrator 25-09-2021` (৮৮) + `Sonali and Janata Bank Assistant Database Administrator 25.09.2021` (৯) — একই পত্র, দুই বানানে | **৯৭** | – |
| `Sonali Bank Ltd. Assistant Database Administrator 2020` | ৮৯ | – |
| `BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022` | – | ৪৫ |
| `BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022` | – | ৩৩ |
| `Sonali Bank PLC Assistant Database Administrator 23.02.2024` | – | ২৬ |
| `Sonali & Janata Bank Ltd. Assistant Database Administrator 2022` | – | ১১ |
| `RAKUB Assistant Database Administrator 2020` | – | ১২ |
| `Palli Sanchay Bank Assistant Database Administrator 2018` | – | ৫ |

## প্রশ্নপত্রের গঠন — সরাসরি গোনা, এবং এটাই সবচেয়ে গুরুত্বপূর্ণ তথ্য

`Sonali and Janata Bank Assistant Database Administrator 25-09-2021`-এর ৯৭টি MCQ-র বিভাজন (`25.09.2021` বানানে ট্যাগ করা ৯টিসহ):

| অংশ | নম্বর | বিস্তারিত |
|---|---|---|
| **database** | **৪৫** | **প্রায় অর্ধেক প্রশ্নই শুধু ডেটাবেজ থেকে** |
| **সাধারণ** | **৩৯** | বাংলা ১০ · English ১০ · গণিত ১০ · GK ৯ |
| বাকি IT | ~১৩ | microprocessor ৩ · security ২ · networks ২ · web ২ · cloud ১ · computer-fundamental ১ · oop ১ · SE ১ |

`Sonali Bank Ltd. Assistant Database Administrator 2020`-এর ৮৯টি গোনা MCQ: database ১৭ · GK ১২ · গণিত ১১ · বাংলা ১০ · English ১০ · c-programming ৫ · data-structure ৫ · operating-system ৫ · networks ৩ · oop ৩ · algorithm ২ · dld ২ · microprocessor ২ · programming-languages ১ · web ১।

**এই পদের প্রশ্নপত্রে একটি বিষয় (database) একাই প্রায় অর্ধেক দখল করে।** কৌশল সোজা: ডেটাবেজ ১০০% করুন, আর সাধারণ অংশের ৪০ ছাড়বেন না। এই দুটোই মিলে ৮৫ নম্বর।

### স্টারের অর্থ

| স্টার | মানে |
|---|---|
| ★★★★★ | ADBA-র MCQ পত্রে বহুবার এসেছে (×৩ বা তার বেশি), বা database-এর মূল এলাকা |
| ★★★★ | এই পদের পত্রে এসেছে, অথবা সাবটপিকটা খুব বড় |
| ★★★ | ব্যাংক সেক্টরে নিয়মিত আসে |
| ★★ | আছে, কিন্তু ঘনত্ব কম |
| ★ | বিরল — সময় থাকলে দেখবেন |

`SJ'21` = Sonali and Janata Bank Assistant Database Administrator 25-09-2021 (+ 25.09.2021) · `SB'20` = Sonali Bank Ltd. Assistant Database Administrator 2020 · `(৭২)` = পুরো MCQ ফোল্ডারে ঐ সাবটপিকের মোট প্রশ্ন · `×১৩` = এই পদের পত্রগুলোতে গোনা হিট

---

## Important topic

| Topic | ★ | Subtopic | ★ | প্রমাণ |
|---|---|---|---|---|
| **Database** | ★★★★★ | SQL Commands & Queries — **DDL/DML/DCL/TCL, SELECT/WHERE/GROUP BY/HAVING, aggregate ফাংশন, subquery** | ★★★★★ | **×১৩ — এই পদের সর্বোচ্চ হিট** · **(৭২) সর্ববৃহৎ** |
| | | DBMS Concepts & Architecture — **DBA-র দায়িত্ব, 3-tier architecture, schema, view, data independence** | ★★★★★ | **×১২** · (৩৯) |
| | | Transaction Management & ACID — commit/rollback/savepoint, atomicity | ★★★★★ | ×৫ · (২৫) |
| | | PL/SQL & Triggers — stored procedure, function, trigger, cursor | ★★★★★ | **×৪ — শুধু এই পদেই PL/SQL-এর এত ওজন** · (৯) |
| | | Concurrency Control & Locking — **lock, deadlock, two-phase locking, isolation level** | ★★★★★ | **×৪ — বাকি সব পরীক্ষা মিলে মাত্র ×৬** · (১০) |
| | | Normalization — 1NF/2NF/3NF/BCNF, partial ও transitive dependency | ★★★★★ | ×৪ · (২৭) |
| | | Keys in DBMS — primary/candidate/super/foreign/unique key | ★★★★★ | ×৩ · (১৯) |
| | | ER Diagram & Data Modeling — entity, attribute, relationship, cardinality | ★★★★★ | ×৬ · (১৪) |
| | | Indexing & Query Optimization — B-Tree, B+ Tree, clustered বনাম non-clustered | ★★★★★ | ×৩ · (৮) |
| | | Data Warehousing & Data Mining — DW বনাম DM, OLAP বনাম OLTP, ETL | ★★★★★ | ×২ · (১০) |
| | | Relational Model & Terminology — tuple, degree, cardinality, relational algebra | ★★★★★ | ×৪ · (১৩) |
| | | Database Connectivity (JDBC/ODBC) | ★★★★★ | ×২ · (৫) |
| | | SQL Joins — inner/left/right/full outer | ★★★★ | (৫) |
| **বাংলা (১০ নম্বর)** | ★★★★★ | বাংলা ব্যাকরণ — সন্ধি, সমাস, কারক, প্রকৃতি-প্রত্যয়, শুদ্ধ-অশুদ্ধ | ★★★★★ | **SJ'21 ও SB'20 — দুই পত্রেই বাংলা ঠিক ১০** · ×১৩ · **(১৯২) সর্ববৃহৎ** |
| | | বাংলা সাহিত্য — কবি-সাহিত্যিক, গ্রন্থ, চরিত্র | ★★★★★ | ×৬ · (১৪০) |
| | | বাগধারা ও প্রবাদ · এক কথায় প্রকাশ | ★★★★ | ×১ · (২২)+(১১) |
| **ইংরেজি (১০ নম্বর)** | ★★★★★ | English Grammar — preposition, right form of verb, voice, narration, correction | ★★★★★ | **দুই পত্রেই English ঠিক ১০** · ×১২ · **(২২৭) সর্ববৃহৎ** |
| | | Idioms & Phrases | ★★★★★ | ×৩ · (৩২) |
| | | Vocabulary, Synonyms & Antonyms · English Literature | ★★★★★ | ×২+×২ · (৮২)+(২৪) |
| | | Spelling | ★★★★ | ×১ · (২৩) |
| **GK (৯–১২ নম্বর)** | ★★★★★ | Bangladesh Affairs — মুক্তিযুদ্ধ, সংবিধান, অর্থনীতি, সাম্প্রতিক | ★★★★★ | ×১০ · **(২১৯) সর্ববৃহৎ** |
| | | International Affairs — সংস্থা, সদর দপ্তর, পুরস্কার | ★★★★★ | ×৯ · (১৫৫) |
| | | Everyday Science · Geography & Environment · Sports | ★★★★ | Geography ও Sports ×১ করে · (৯৮)+(৩৪)+(২৭) |
| **গণিত (১০–১১ নম্বর)** | ★★★★★ | Time, Work & Distance | ★★★★★ | ×৩ · (১১) |
| | | Percentage, Profit & Loss · Ratio & Proportion | ★★★★★ | ×২+×৩ · (৪১)+(১৩) |
| | | Algebra · Basic Arithmetic · Geometry · Arithmetic & Number Series · Set Theory | ★★★★★ | Algebra ×৪ · Basic Arithmetic ×৪ · Geometry ও Set Theory ×১ করে · (৭২)+(২৩)+(৩৯)+(২০)+(১৭) |
| | | Average & Age · Permutation & Combination · Probability & Statistics | ★★★ | Permutation ×১ · (১২)+(১২)+(১১) |
| **C Programming** | ★★★ | Output Tracing — pointer, লুপ, operator precedence-এর আউটপুট | ★★★★★ | **SB'20-এ c-programming-এর ৫টিই** · ×৫ · **(৪৭) সর্ববৃহৎ** |
| | | Control Statements & Loops · Arrays & Functions · Data Types & Variables | ★★★ | (২৯)+(১৮)+(২০) |
| **Microprocessor & Architecture** | ★★★ | RAID & Storage Architecture — **RAID 0/1/5/10, ডেটাবেজ সার্ভারে কোনটা** | ★★★★★ | **×৩ — DBA পদে RAID-র ওজন অন্য পদের চেয়ে বেশি** · (১৪) |
| | | Memory Hierarchy · CPU & Registers · Secondary Storage (HDD & Disk) | ★★★ | Memory Hierarchy ×১ · (৫১)+(৫৯)+(১৪) |
| **Operating System** | ★★★ | Process Management & Scheduling — FCFS/SJF/RR, process বনাম thread | ★★★★★ | ×৪ · **(৪৫) সর্ববৃহৎ** |
| | | OS Concepts & Multiprogramming · Virtual Memory & Paging · Linux Commands | ★★★ | (২৯)+(২৫)+(২০) |
| | | Deadlock · File Systems & Disk Management | ★★★ | Deadlock ×১ · (১৩)+(১২) |
| **Data Structure** | ★★★ | Stack & Queue · Tree & Binary Search Tree | ★★★★★ | ×২+×৩ · (৪৮)+(৩৮) |
| | | Data Structure Basics · Linked List · Hashing & Hash Tables | ★★★ | (২৬)+(১৩)+(৪) |
| **Computer Networks** | ★★★ | Application Layer Protocols · Networking Fundamentals · Subnetting · Network Devices | ★★★ | (৯৪)+(৭৮)+(৫১)+(৫৭) |
| | | OSI & TCP-IP Model · Multiplexing & Data Rate · IPv6 · Routing | ★★★ | (৩১)+(২৭)+(১৮)+(১৭) |
| **DLD** | ★★★ | Number Systems & Binary Arithmetic — বেস রূপান্তর, 2's complement | ★★★★★ | ×২ · **(৭১) সর্ববৃহৎ** |
| | | Logic Gates & Universal Gates · Boolean Algebra · Sequential Circuits | ★★★ | (২৪)+(১৫)+(১৩) |
| **OOP** | ★★★ | Java Programming — JVM, bytecode, static | ★★★★★ | ×৩ · **(৫৯) সর্ববৃহৎ** |
| | | Polymorphism & Overloading · OOP Concepts & Principles · Inheritance | ★★★ | (২৪)+(২২)+(১৩) |
| **Web Technology** | ★★★ | HTML, XML & Web Fundamentals · PHP & Server-Side · Scripting & JavaScript | ★★★ | (২৮)+(১১)+(১১) |
| | | Web Services & APIs · Full Stack & Web Servers · HTTP & Status Codes | ★★★ | (১০)+(৮)+(৯) |
| **Computer / Network Security** | ★★★ | Cryptography — hashing, encryption at rest, symmetric বনাম asymmetric | ★★★★ | ×১ · (২৫) |
| | | Cyber Attacks & Threats — **SQL injection** | ★★★★ | **(৩৮) সর্ববৃহৎ** — DBA পদে SQL injection বিশেষভাবে প্রাসঙ্গিক |
| | | Security Protocols · Malware · CIA Triad · Web Vulnerabilities | ★★★ | Web Vulnerabilities ×১ · (১৭)+(১১)+(১৭)+(৭) |
| **Computer Fundamental** | ★★ | Hardware Components & Peripherals · Software Types · Acronyms · Generations | ★★★ | (৭২)+(৪৮)+(২১)+(৩৩) |
| **Cloud Computing** | ★★ | Cloud Computing Fundamentals · Cloud Service Models | ★★★ | (১৯)+(৯) |
| **Software Engineering** | ★★ | Software Testing · SDLC Models · Software Design & Metrics | ★★ | (২৭)+(২৭)+(১৫) |
| **Algorithm** | ★★ | Sorting · Searching · Graph Algorithms | ★★ | Graph ×২ · (২৭)+(২২)+(২৩) |
| **Programming Languages** | ★★ | Python · Visual Basic & .NET | ★★ | (১৫)+(৭) |

---

## Prediction

**কম্বাইন্ড ব্যাংক Assistant Database Administrator ২০২৬-এর MCQ-তে যেগুলো আসার সবচেয়ে বেশি সম্ভাবনা।** *(ভবিষ্যতের প্রশ্ন কেউ নিশ্চিত বলতে পারে না; স্টার আমার আত্মবিশ্বাসের মাত্রা, যা পুরোপুরি ঐতিহাসিক ডেটার ওপর দাঁড়ানো।)*

| # | যা আসবে | কেন | ★ |
|---|---|---|---|
| ১ | **প্রশ্নপত্রের প্রায় অর্ধেকই ডেটাবেজ** | `Sonali and Janata Bank Assistant Database Administrator 25-09-2021`-এর ৯৭ MCQ গোনা: **database ৪৫**। বাকি সব IT বিষয় মিলে মাত্র ~১৩ | ★★★★★ |
| ২ | **সাধারণ অংশ ~৪০ — বাংলা ১০, English ১০, গণিত ১০–১১, GK ৯–১২** | **দুই ADBA পত্রেই বাংলা ও English হুবহু ১০/১০**; গণিত ১০ ও ১১, GK ৯ ও ১২ | ★★★★★ |
| ৩ | **SQL — DDL/DML/DCL/TCL শ্রেণিবিন্যাস; GROUP BY/HAVING; aggregate ফাংশন; subquery** | **×১৩ — এই পদের সর্বোচ্চ হিট সাবটপিক**; **(৭২) সর্ববৃহৎ** | ★★★★★ |
| ৪ | **DBA-র দায়িত্ব; 3-tier architecture; schema বনাম instance; data independence; view** | **×১২** — পদের নামেই DBA, তাই এটা প্রতি পত্রেই | ★★★★★ |
| ৫ | **ACID — commit, rollback, savepoint, atomicity বনাম durability** | ×৫; (২৫) | ★★★★★ |
| ৬ | **PL/SQL — stored procedure, function, trigger, cursor-এর পার্থক্য** | **×৪ — শুধু এই পদেই PL/SQL এত আসে**; (৯) | ★★★★★ |
| ৭ | **Concurrency control — lock-এর প্রকার, two-phase locking, isolation level, deadlock** | **×৪ — বাকি সব পরীক্ষার MCQ মিলে মাত্র ×৬**; (১০) | ★★★★★ |
| ৮ | **Normalization — কোন normal form, partial বনাম transitive dependency** | ×৪; (২৭) | ★★★★★ |
| ৯ | **Key — primary/candidate/super/foreign/unique-এর পার্থক্য** | ×৩; (১৯) | ★★★★★ |
| ১০ | **Indexing — clustered বনাম non-clustered, B-Tree বনাম B+ Tree** | ×৩; (৮) | ★★★★★ |
| ১১ | **ER diagram — entity, attribute, relationship, cardinality, weak entity** | ×৬; (১৪) | ★★★★★ |
| ১২ | **Data warehouse বনাম data mining; OLTP বনাম OLAP; ETL** | ×২; (১০) | ★★★★★ |
| ১৩ | **Relational model-এর পরিভাষা — tuple, degree, cardinality, relational algebra** | ×৪; (১৩) | ★★★★★ |
| ১৪ | **JDBC/ODBC — ডেটাবেজ সংযোগ** | ×২; (৫); Officer (IT) ৩১ জুলাই ২০২৬-এর লিখিততেও JDBC-র ধাপ | ★★★★★ |
| ১৫ | **বাংলা ব্যাকরণ — সন্ধি, সমাস, কারক, শুদ্ধ বানান** | ×১৩; **(১৯২) সর্ববৃহৎ**; বাংলা ঠিক ১০ প্রতিটি পত্রে | ★★★★★ |
| ১৬ | **English grammar — preposition, right form of verb, voice** | ×১২; **(২২৭) সর্ববৃহৎ**; English ঠিক ১০ প্রতিটি পত্রে | ★★★★★ |
| ১৭ | **বাংলাদেশ ও আন্তর্জাতিক সাম্প্রতিক GK** | ×১০+×৯ | ★★★★★ |
| ১৮ | **বাংলা সাহিত্য — কবি-সাহিত্যিক ও গ্রন্থ** | ×৬; (১৪০) | ★★★★★ |
| ১৯ | **সময়-কাজ-দূরত্ব; শতকরা-লাভক্ষতি; অনুপাত** | ×৩+×২+×৩; গণিত ১০–১১ প্রতিটি পত্রে | ★★★★★ |
| ২০ | **Idioms & Phrases** | ×৩; (৩২) | ★★★★ |
| ২১ | **RAID level — ডেটাবেজ সার্ভারে কোনটা ও কেন** | **×৩ — DBA পদে RAID-র ওজন অন্য পদের চেয়ে বেশি**; Sonali PLC ADBA'24-এর লিখিততেও RAID দুইবার | ★★★★ |
| ২২ | **C output tracing — pointer ও লুপ** | **SB'20-এ c-programming ৫**; ×৫; **(৪৭) সর্ববৃহৎ** | ★★★★ |
| ২৩ | **Process বনাম thread; FCFS/SJF/RR চেনা** | **SB'20-এ OS ৫**; ×৪; **(৪৫) সর্ববৃহৎ** | ★★★★ |
| ২৪ | **বেস রূপান্তর ও 2's complement** | ×২; **(৭১) dld-র সর্ববৃহৎ** | ★★★★ |
| ২৫ | **Stack/Queue ও Tree/BST-র মৌলিক প্রশ্ন** | ×২ ও ×৩; **SB'20-এ data-structure ৫** | ★★★★ |
| ২৬ | **Java — JVM, bytecode, static** | ×৩; **(৫৯) সর্ববৃহৎ** | ★★★★ |
| ২৭ | **SQL injection — কীভাবে হয়, কীভাবে ঠেকাবেন** | **(৩৮) security-র সর্ববৃহৎ**; DBA পদে এটা সবচেয়ে প্রাসঙ্গিক নিরাপত্তা প্রশ্ন | ★★★★ |
| ২৮ | **প্রোটোকলের পূর্ণরূপ ও port; নেটওয়ার্কের মৌলিক পরিভাষা** | **SB'20-এ networks ৩**; **(৯৪)+(৭৮) সর্ববৃহৎ** | ★★★ |

---

## যাচাইকরণ নোট

সব স্টার, সংখ্যা আর পরীক্ষার নাম `2. All-previous-year-question/`-এর ভেতরের আসল exam tag থেকে গোনা — কোনোটাই অনুমান করা নয়। Prediction অংশটা ঐতিহাসিক প্যাটার্ন থেকে করা পূর্বাভাস, নিশ্চয়তা নয়।
