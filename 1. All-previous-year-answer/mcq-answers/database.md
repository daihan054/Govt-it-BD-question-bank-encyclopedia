<!-- TOC START -->
**Table of Contents** — 14 subtopics · 267 questions

- [SQL Commands & Queries (73)](#sql-commands--queries-73)
  - [SQL Commands & Query Writing (63)](#sql-commands--query-writing-63)
  - [SQL Query Output Analysis & Tracing (10)](#sql-query-output-analysis--tracing-10)
- [DBMS Concepts & Architecture (39)](#dbms-concepts--architecture-39)
  - [DBMS Concepts, Architecture & Administration (33)](#dbms-concepts-architecture--administration-33)
  - [File Processing & Data Organization (6)](#file-processing--data-organization-6)
- [Normalization (28)](#normalization-28)
- [Transaction Management & ACID (27)](#transaction-management--acid-27)
- [Keys in DBMS (19)](#keys-in-dbms-19)
- [ER Diagram & Data Modeling (14)](#er-diagram--data-modeling-14)
- [Relational Model & Terminology (13)](#relational-model--terminology-13)
- [Data Warehousing & Data Mining (10)](#data-warehousing--data-mining-10)
- [Concurrency Control & Locking (10)](#concurrency-control--locking-10)
- [PL/SQL & Triggers (9)](#plsql--triggers-9)
- [Indexing & Query Optimization (9)](#indexing--query-optimization-9)
- [Database Fundamentals & SQL (6)](#database-fundamentals--sql-6)
- [SQL Joins (5)](#sql-joins-5)
- [Database Connectivity (JDBC/ODBC) (5)](#database-connectivity-jdbcodbc-5)

<!-- TOC END -->

---

## SQL Commands & Queries (73)

### SQL Commands & Query Writing (63)

1. **Which SQL command removes records from a table?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ALTER  
   B) DROP  
   C) DELETE  
   D) REMOVE

   answer: C — DELETE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) DELETE।** `DELETE` command table থেকে record মুছে ফেলে, কিন্তু table নিজে থেকে যায়।

   **আগে বেসিকটা বুঝি**

   Database-এ data রাখা হয় **table**-এ। একটি table-এর প্রতিটি আড়াআড়ি লাইন হলো একটি **row**। এক row-তে একজন বা একটি জিনিসের পুরো তথ্য থাকে, তাই row-এর আরেক নাম **record**। যেমন `students` table-এ প্রতিটি student-এর জন্য একটি record।

   কিছু "মুছে ফেলা" তিন রকম হতে পারে: কয়েকটি row মোছা, সব row মোছা, অথবা পুরো table-টাই তুলে দেওয়া। SQL-এ এই তিন কাজের জন্য তিনটি আলাদা command আছে।

   ![শুরুতে 3টি row-এর table; DELETE-এর পর 2টি row, TRUNCATE-এর পর খালি table, DROP-এর পর কিছুই নেই](images/database-delete-truncate-drop-0001.svg)
   *দেখুন, DELETE-এ শুধু Karim-এর row গেছে, বাকি সব ঠিক আছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চাইছে "removes records", অর্থাৎ row মোছার command।
   - ধাপ ২: কোন row মুছবে, সেটা `WHERE` দিয়ে বলা যায়। ছবির কাজটি করে এই command:

   ```sql
   DELETE FROM students WHERE id = 2;
   ```

   - ধাপ ৩: `WHERE` না লিখলে সব row মুছে যায়, তবু খালি table-টা থাকে। তাই উত্তর `DELETE`।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `ALTER` table-এর গঠন বদলায়, যেমন নতুন column যোগ করা। এটি record মোছে না।
   - (B) `DROP` শুধু record নয়, পুরো table-টাই তুলে দেয়।
   - (D) `REMOVE` শুনতে ঠিক মনে হয়, কিন্তু SQL-এ এমন কোনো command নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Command | ধরন | কী মোছে | `WHERE` চলে? | table থাকে? |
   |---|---|---|---|---|
   | `DELETE` | DML | বাছাই করা row বা সব row | হ্যাঁ | হ্যাঁ |
   | `TRUNCATE` | DDL | সব row একসঙ্গে | না | হ্যাঁ |
   | `DROP` | DDL | row সহ পুরো table | না | না |

   - DML (Data Manipulation Language) কাজ করে data নিয়ে, DDL (Data Definition Language) কাজ করে table-এর গঠন নিয়ে।
   - `WHERE` ছাড়া `DELETE` চালালে সব record চলে যায়, তাই সাবধান।

   </blockquote>
   </details>

2. **Which SQL command retrieves data from a database?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 778]*  
   (a) UPDATE  
   (b) DELETE  
   (c) SELECT  
   (d) INSERT

   answer: c — SELECT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SELECT।** Database থেকে data পড়ে এনে দেখানোর command হলো `SELECT`।

   **আগে বেসিকটা বুঝি**

   "Retrieve" মানে তুলে আনা। Data আগে থেকেই table-এ জমা আছে, আপনি শুধু সেটা দেখতে চান। কিছু যোগ, বদল বা মোছার দরকার নেই। Database-এর কাছে এভাবে data চাওয়াকে বলে **query**।

   একটি সহজ query দেখুন:

   ```sql
   SELECT name, gpa FROM students;
   ```

   - `SELECT name, gpa` = কোন কোন column দেখতে চাই
   - `FROM students` = কোন table থেকে

   **মনে রাখার সহজ উপায়**

   Data নিয়ে চারটি মূল কাজকে একসঙ্গে **CRUD** বলে। প্রশ্নের চারটি অপশন ঠিক এই চারটি কাজ:

   | কাজ | মানে | SQL command |
   |---|---|---|
   | Create | নতুন row যোগ | `INSERT` |
   | Read | data পড়া | `SELECT` |
   | Update | পুরোনো মান বদল | `UPDATE` |
   | Delete | row মোছা | `DELETE` |

   "Retrieve" হলো Read, তাই উত্তর `SELECT`।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `UPDATE` আগে থেকে থাকা row-এর মান বদলায়।
   - (b) `DELETE` table থেকে row মুছে দেয়।
   - (d) `INSERT` table-এ নতুন row যোগ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `SELECT` শুধু পড়ে, জমা থাকা data বদলায় না।
   - অনেক বইয়ে `SELECT`-কে আলাদা দলে রাখা হয়: **DQL** (Data Query Language)। Oracle-এর documentation ও কিছু বই একে DML-এর ভেতরে ধরে।
   - `SELECT *` মানে সব column।
   - `INSERT`, `UPDATE`, `DELETE` data বদলায়, তাই এগুলো **DML** (Data Manipulation Language)।

   </blockquote>
   </details>

3. **Which SQL clause filters grouped results based on an aggregate condition?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 778]*  
   (a) WHERE  
   (b) ORDER BY  
   (c) HAVING  
   (d) DISTINCT

   answer: c — HAVING  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) HAVING।** অনেকগুলো row মিলিয়ে group বানানোর পর কোন group থাকবে, সেটা ঠিক করে `HAVING`।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে দুটি শব্দ বুঝতে হবে: "grouped results" আর "aggregate condition"।

   - **Group:** `GROUP BY dept` লিখলে একই `dept`-এর সব row এক দলে চলে আসে। যেমন IT-এর সবাই এক group, HR-এর সবাই আরেক group।
   - **Aggregate function:** যে function অনেক row নিয়ে একটি মান দেয়। যেমন `COUNT()` গোনে, `SUM()` যোগ করে, `AVG()` গড় বের করে, `MAX()` ও `MIN()` সবচেয়ে বড় ও ছোট মান দেয়।
   - **Aggregate condition:** এমন শর্ত যাতে aggregate function থাকে, যেমন "যে dept-এ 2 জনের বেশি আছে"।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT dept, COUNT(*) FROM employee
   GROUP BY dept
   HAVING COUNT(*) > 2;
   ```

   ![পাঁচটি row থেকে GROUP BY দিয়ে IT (3 জন) ও HR (2 জন) group; HAVING COUNT(*) > 2 শর্তে শুধু IT থাকে](images/database-group-by-having-filter-0003.svg)
   *বাম থেকে ডানে দেখুন: row থেকে group, তারপর HAVING-এর ছাঁকনি।*

   - ধাপ ১: `GROUP BY dept` পাঁচটি row-কে দুটি group-এ ভাগ করে: IT (3 জন), HR (2 জন)।
   - ধাপ ২: `HAVING COUNT(*) > 2` প্রতিটি group পরীক্ষা করে। IT-তে 3 > 2 সত্য, HR-এ 2 > 2 মিথ্যা।
   - ধাপ ৩: result-এ শুধু IT থাকে। Group ছাঁকার এই কাজটাই `HAVING`-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `WHERE`-ও ছাঁকে, তবে group নয়, একটি একটি row। এটি group হওয়ার **আগে** চলে, তাই এতে `COUNT(*)` লেখা যায় না।
   - (b) `ORDER BY` result সাজায়, কিছু বাদ দেয় না।
   - (d) `DISTINCT` একই রকম row বারবার এলে একটি রাখে। এটি কোনো শর্ত পরীক্ষা করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | | `WHERE` | `HAVING` |
   |---|---|---|
   | কী ছাঁকে | একটি একটি row | group |
   | কখন চলে | `GROUP BY`-এর আগে | `GROUP BY`-এর পরে |
   | Aggregate function চলে? | না | হ্যাঁ |

   - লেখার ক্রম: `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`।

   </blockquote>
   </details>

4. **Which SQL statement removes all rows from a table while retaining the table structure?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 778]*  
   (a) DROP TABLE  
   (b) TRUNCATE TABLE  
   (c) ALTER TABLE  
   (d) CREATE TABLE

   answer: b — TRUNCATE TABLE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) TRUNCATE TABLE।** এটি table-এর সব row একবারে মুছে ফেলে, কিন্তু খালি table-টা রেখে দেয়।

   **আগে বেসিকটা বুঝি**

   একটি table-এর দুটি অংশ আলাদা করে ভাবুন:

   - **Structure (গঠন):** table-এর নাম, কী কী column আছে, column-এর data type ও নিয়মকানুন। এটা যেন একটি ছাপানো খালি form।
   - **Row (data):** সেই form-এ লেখা তথ্য।

   প্রশ্ন চাইছে: লেখা সব মুছে যাক, কিন্তু খালি form-টা থাকুক।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   TRUNCATE TABLE students;
   ```

   - ধাপ ১: এটি চালানোর পর `students` table-এ একটিও row থাকে না।
   - ধাপ ২: কিন্তু table, তার column ও নিয়ম আগের মতোই থাকে। তাই সঙ্গে সঙ্গে আবার নতুন row ঢোকানো যায়।
   - ধাপ ৩: "all rows" গেল, "structure" থাকল। দুটো শর্তই মিলল।

   `DELETE FROM students;` দিয়েও table খালি করা যায়, কিন্তু সেটি এই প্রশ্নের অপশনে নেই। `DELETE` একটি একটি করে row মোছে, তাই বড় table-এ `TRUNCATE` সাধারণত অনেক দ্রুত।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `DROP TABLE` row-ও মোছে, structure-ও মোছে। Table আর থাকেই না।
   - (c) `ALTER TABLE` structure বদলায়, যেমন column যোগ বা বাদ। এটি row খালি করার command নয়।
   - (d) `CREATE TABLE` নতুন table বানায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `TRUNCATE`-এ `WHERE` দেওয়া যায় না। কিছু row মুছতে হলে `DELETE ... WHERE` লাগে।
   - `TRUNCATE` data মুছলেও এটি **DDL** (Data Definition Language) command। `DELETE` হলো **DML**।
   - MySQL-এ `TRUNCATE` করলে আর rollback (আগের অবস্থায় ফেরা) করা যায় না, আর `AUTO_INCREMENT` নম্বর আবার শুরু থেকে গোনে।
   - এক লাইনে: `DELETE` = row, `TRUNCATE` = সব row, `DROP` = পুরো table।

   </blockquote>
   </details>

5. **If you want to sort the results of a student list query based on their GPA from highest to lowest, which clause would you append?** *[Combined Bank Officer (IT) 2026 NPU PreliAna 352], [Combined Bank Officer (IT) 2026 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 812]*  
   (a) GROUP BY GPA ASC  
   (b) ORDER BY GPA DESC  
   (c) SORT BY GPA  
   (d) HAVING GPA HIGHEST

   answer: b — ORDER BY GPA DESC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) ORDER BY GPA DESC।** `ORDER BY` result সাজায়, আর `DESC` বড় মানকে উপরে রাখে।

   **আগে বেসিকটা বুঝি**

   Query-র result কোন ক্রমে আসবে, সেটা না বললে database কোনো নির্দিষ্ট ক্রমের নিশ্চয়তা দেয় না। ক্রম ঠিক করতে query-র শেষে `ORDER BY` লিখতে হয়। এর দুটি দিক আছে:

   - **ASC** (ascending) = ছোট থেকে বড়। কিছু না লিখলে এটাই ধরা হয়।
   - **DESC** (descending) = বড় থেকে ছোট।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কাজটা হলো "sort", তাই clause হবে `ORDER BY`। (Clause মানে query-র একটি অংশ।)
   - ধাপ ২: কোন column ধরে সাজাব? `GPA`।
   - ধাপ ৩: "highest to lowest" মানে বড় থেকে ছোট, তাই `DESC`।

   ```sql
   SELECT name, gpa FROM students
   ORDER BY gpa DESC;
   ```

   | সাজানোর আগে | `ORDER BY gpa DESC`-এর পরে |
   |---|---|
   | Rina 3.50 | Karim 3.90 |
   | Karim 3.90 | Rina 3.50 |
   | Mitu 3.20 | Mitu 3.20 |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `GROUP BY` একই GPA-র row-গুলোকে এক দলে আনে, সাজানো এর কাজ নয়। তার ওপর `ASC` মানে ছোট থেকে বড়, যা উল্টো।
   - (c) `SORT BY` standard SQL-এ নেই।
   - (d) `HAVING` group ছাঁকে, আর `HIGHEST` নামে SQL-এ কোনো keyword নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - `DESC` লিখতেই হয়। না লিখলে ছোট থেকে বড় (`ASC`) হয়ে যায়।
   - একাধিক column দিয়ে সাজানো যায়: `ORDER BY gpa DESC, name ASC`। GPA সমান হলে নাম ধরে সাজবে।
   - `ORDER BY x, y DESC`-এ `DESC` শুধু `y`-এর জন্য, `x` হবে `ASC`।
   - শুধু প্রথম কয়েকজন চাইলে MySQL-এ `LIMIT 3`, SQL Server-এ `TOP 3`।

   </blockquote>
   </details>

6. **Which SQL command is used to retrieve data from a database?** *[Senior Officer (IT) 2026 NPU PreliAna 363], [NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 819]*  
   (a) INSERT  
   (b) UPDATE  
   (c) SELECT  
   (d) DELETE

   answer: c — SELECT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SELECT।** Table-এ জমা থাকা data পড়ে result হিসেবে দেখায় `SELECT`।

   **আগে বেসিকটা বুঝি**

   SQL-এর command-গুলোকে একটি প্রশ্ন দিয়ে আলাদা করা যায়: command চালানোর পর table-এর data কি বদলেছে?

   - বদলেছে: `INSERT`, `UPDATE`, `DELETE`
   - বদলায়নি, শুধু দেখেছি: `SELECT`

   "Retrieve data" মানে data তুলে এনে দেখা, তাই দ্বিতীয় দল।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন `customers` table থেকে শুধু ঢাকার customer-দের দেখতে চান:

   ```sql
   SELECT * FROM customers WHERE city = 'Dhaka';
   ```

   - `SELECT *` = সব column দেখাও (`*` মানে সব)
   - `FROM customers` = এই table থেকে
   - `WHERE city = 'Dhaka'` = শুধু যে row-তে city-র মান Dhaka

   যে result আসে, তাকে **result set** বলে। মূল table যেমন ছিল তেমনই থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `INSERT` নতুন row ঢোকায়।
   - (b) `UPDATE` পুরোনো row-এর মান বদলায়, যেমন কারও ঠিকানা পাল্টানো।
   - (d) `DELETE` row মুছে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `SELECT` = **DQL** (Data Query Language)। যেসব বইয়ে DQL আলাদা নেই, সেখানে `SELECT` থাকে DML-এ।
   - `INSERT`, `UPDATE`, `DELETE` = **DML**; `CREATE`, `ALTER`, `DROP`, `TRUNCATE` = **DDL**।
   - `GRANT`, `REVOKE` = **DCL**; `COMMIT`, `ROLLBACK` = **TCL**।
   - `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY` আলাদা command নয়, এগুলো `SELECT` statement-এর অংশ।

   </blockquote>
   </details>

7. **Which SQL clause is used to filter rows (records) in a query?** *[Senior Officer (IT) 2026 NPU PreliAna 348], [Senior Officer (IT) 2026 NPU PreliAna 363], [NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 820]*  
   (a) SELECT  
   (b) WHERE  
   (c) ORDER BY  
   (d) GROUP BY

   answer: b — WHERE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) WHERE।** `WHERE`-এ লেখা শর্ত যে row পূরণ করে, শুধু সেই row result-এ থাকে।

   **আগে বেসিকটা বুঝি**

   "Filter" মানে ছাঁকা: দরকারি row রেখে বাকিগুলো বাদ দেওয়া। একটি query-তে দুই ধরনের বাছাই হয়:

   - কোন **column** দেখব? এটা বলে `SELECT`।
   - কোন **row** দেখব? এটা বলে `WHERE`।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT * FROM employee WHERE salary > 50000;
   ```

   Database প্রতিটি row ধরে শর্তটি পরীক্ষা করে:

   | name | salary | `salary > 50000`? | result-এ থাকে? |
   |---|---|---|---|
   | Rina | 60000 | সত্য | হ্যাঁ |
   | Karim | 45000 | মিথ্যা | না |
   | Mitu | 72000 | সত্য | হ্যাঁ |

   Row ছাঁকার কাজটা করল `WHERE`, তাই এটাই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `SELECT` ঠিক করে কোন column দেখা যাবে, কোন row নয়।
   - (c) `ORDER BY` row সাজায়, একটি row-ও বাদ দেয় না।
   - (d) `GROUP BY` একই মানের row-গুলোকে দলে ভাগ করে। দল ছাঁকতে লাগে `HAVING`।

   **পরীক্ষার জন্য মনে রাখুন**

   - `WHERE` ছাঁকে row, `HAVING` ছাঁকে group।
   - `WHERE`-এর ভেতরে `COUNT()`, `SUM()`-এর মতো aggregate function (অনেক row থেকে এক মান বের করা function) সরাসরি চলে না।
   - `WHERE`-এ চলে: `=`, `<>`, `>`, `<`, `BETWEEN`, `IN`, `LIKE`, `IS NULL`, `AND`, `OR`, `NOT`।
   - `UPDATE` ও `DELETE`-এর সঙ্গেও `WHERE` লাগে। ভুলে না দিলে table-এর **সব** row বদলে বা মুছে যায়।

   </blockquote>
   </details>

8. **Which symbol is used as a wildcard in SQL LIKE operator?** *[Senior Officer (IT) 2026 NPU PreliAna 348], [Senior Officer (IT) 2026 NPU PreliAna 363], [NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 820]*  
   (a) #  
   (b) %  
   (c) &  
   (d) @

   answer: b — %  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) %।** `LIKE`-এর ভেতরে `%` মানে "এখানে যা খুশি, যত খুশি অক্ষর থাকতে পারে"।

   **আগে বেসিকটা বুঝি**

   `name = 'Rahim'` লিখলে হুবহু Rahim-ই খোঁজা হয়। কিন্তু অনেক সময় পুরো নাম জানা থাকে না, শুধু জানা থাকে নামটা "Ra" দিয়ে শুরু। তখন `=` নয়, লাগে **LIKE** operator। এটি একটি নকশা (pattern) মিলিয়ে দেখে।

   Pattern-এ যে চিহ্ন অন্য অক্ষরের জায়গা নেয়, তাকে বলে **wildcard**। তাসের joker যেমন যেকোনো তাস হতে পারে, wildcard তেমনি যেকোনো অক্ষর।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT * FROM students WHERE name LIKE 'Ra%';
   ```

   - `Ra` = প্রথম দুটি অক্ষর ঠিক এটাই হতে হবে
   - `%` = এরপর শূন্য বা তার বেশি যেকোনো অক্ষর

   তাই Rahim, Rakib, এমনকি শুধু "Ra"-ও মিলবে। Karim মিলবে না, কারণ শুরুতে "Ra" নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `#`, (c) `&` ও (d) `@`: standard SQL-এর `LIKE`-এ এদের কোনো wildcard অর্থ নেই। এগুলো সাধারণ অক্ষর হিসেবেই ধরা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Wildcard | মানে | উদাহরণ | মেলে |
   |---|---|---|---|
   | `%` | শূন্য বা বেশি অক্ষর | `'a%t'` | at, ant, apricot |
   | `_` | ঠিক একটি অক্ষর | `'_at'` | cat, bat |
   | `[ ]` (SQL Server) | তালিকার যেকোনো একটি অক্ষর | `'[bc]at'` | bat, cat |

   - `'%abc%'` মানে যেকোনো জায়গায় abc আছে।
   - MS Access-এ `%`-এর বদলে `*`, আর `_`-এর বদলে `?` ব্যবহার হয়।

   </blockquote>
   </details>

9. **Which SQL command is used to give user permission to access a table?** *[Senior Officer (IT) 2026 NPU PreliAna 346], [Senior Officer (IT) 2026 NPU PreliAna 363], [NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 820]*  
   (a) GRANT  
   (b) REVOKE  
   (c) COMMIT  
   (d) CREATE

   answer: a — GRANT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) GRANT।** কোনো user-কে table ব্যবহারের অনুমতি দেয় `GRANT` command।

   **আগে বেসিকটা বুঝি**

   একটি database অনেকে ব্যবহার করে, কিন্তু সবার সব কাজ করার অধিকার থাকা উচিত নয়। ব্যাংকের একজন কর্মী হয়তো হিসাব দেখতে পারবেন, কিন্তু মুছতে পারবেন না। এই অধিকারকে বলে **privilege**: কোন user কোন জিনিসের ওপর কোন কাজটি করতে পারবে।

   Privilege নিয়ন্ত্রণের command-গুলোর দলের নাম **DCL** (Data Control Language)।

   **এবার প্রশ্নটা সমাধান করি**

   "Grant" শব্দের মানেই মঞ্জুর করা। একটি উদাহরণ:

   ```sql
   GRANT SELECT, INSERT ON employee TO rahim;
   ```

   - `SELECT, INSERT` = কী কী করতে পারবে (পড়া ও নতুন row ঢোকানো)
   - `ON employee` = কোন table-এ
   - `TO rahim` = কোন user

   Rahim এখন `employee` table পড়তে ও row যোগ করতে পারবে, কিন্তু মুছতে পারবে না, কারণ `DELETE` দেওয়া হয়নি।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `REVOKE` ঠিক উল্টো: দেওয়া অনুমতি ফিরিয়ে নেয়। যেমন `REVOKE INSERT ON employee FROM rahim;`।
   - (c) `COMMIT` একটি transaction-এর (একসঙ্গে করা কয়েকটি কাজের) পরিবর্তন পাকাপাকি save করে।
   - (d) `CREATE` নতুন table বা অন্য object বানায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - DCL = `GRANT` + `REVOKE`। দেওয়ার সময় `TO`, ফেরত নেওয়ার সময় `FROM`।
   - TCL (Transaction Control Language) = `COMMIT`, `ROLLBACK`, `SAVEPOINT`।
   - `WITH GRANT OPTION` দিলে user নিজের পাওয়া অনুমতি অন্যকেও দিতে পারে।
   - পরিচিত privilege: `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `ALL PRIVILEGES`।

   </blockquote>
   </details>

10. **After groups have been established, SQL applies predicates in the HAVING Clause, allowing aggregate functions to be used.** *[Officer (IT) 2026 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 867]*  
   (a) Having  
   (b) Where  
   (c) With  
   (d) Select

   answer: a — Having  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Having।** Group তৈরি হওয়ার পরে সেই group-এর ওপর শর্ত বসায় `HAVING`।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের কঠিন শব্দগুলো ভেঙে নিই:

   - **Groups established** = `GROUP BY` দিয়ে row-গুলো দলে ভাগ করা হয়ে গেছে।
   - **Predicate** = একটি শর্ত, যার উত্তর সত্য বা মিথ্যা। যেমন `AVG(salary) > 40000`।
   - **Aggregate function** = অনেক row থেকে একটি মান বের করা function, যেমন `COUNT`, `SUM`, `AVG`।

   প্রশ্নের বাক্যটি তাই বলছে: দল বানানোর **পরে** যে clause শর্ত বসায় এবং তাতে `AVG`-এর মতো function ব্যবহার করতে দেয়, তার নাম কী? (মজার ব্যাপার, প্রশ্নের ভেতরেই "HAVING Clause" কথাটা ছাপা আছে।)

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT dept, AVG(salary) FROM employee
   GROUP BY dept
   HAVING AVG(salary) > 40000;
   ```

   - ধাপ ১: ধরুন IT-তে দুজনের salary 50000 ও 40000, আর HR-এ দুজনের 30000 ও 36000।
   - ধাপ ২: `GROUP BY dept` দুটি group বানায়। গড় হয় IT = 45000, HR = 33000।
   - ধাপ ৩: `HAVING` প্রতিটি group-এর গড় দেখে। 45000 > 40000 সত্য, 33000 > 40000 মিথ্যা।
   - ধাপ ৪: result-এ শুধু IT থাকে।

   গড় বের করতে আগে পুরো group দরকার। তাই এই শর্ত group হওয়ার আগে বসানো সম্ভবই নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `WHERE` চলে group হওয়ার **আগে**, একটি একটি row-এর ওপর। এতে aggregate function সরাসরি লেখা যায় না।
   - (c) `WITH` একটি query-র result-কে সাময়িক নাম দেয় (Common Table Expression)। এটি group ছাঁকে না।
   - (d) `SELECT` ঠিক করে কোন column দেখা যাবে।

   **পরীক্ষার জন্য মনে রাখুন**

   - কাজের ক্রম: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`।
   - `WHERE COUNT(*) > 3` ভুল, `HAVING COUNT(*) > 3` ঠিক।
   - একই query-তে `WHERE` ও `HAVING` দুটোই থাকতে পারে: আগে row ছাঁকা, পরে group ছাঁকা।

   </blockquote>
   </details>

11. **Which command is used to remove a table?** *[Officer (IT) 2026 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 870]*  
   (a) DELETE  
   (b) DROP  
   (c) REMOVE  
   (d) Truncate

   answer: b — DROP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DROP।** `DROP TABLE` পুরো table-টাকেই database থেকে তুলে দেয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি ভালো করে পড়ুন: "remove a **table**", "remove records" নয়। একটি আলমারির কথা ভাবুন:

   - `DELETE` = আলমারি থেকে কিছু কাপড় বের করা
   - `TRUNCATE` = সব কাপড় একবারে বের করে আলমারি খালি করা
   - `DROP` = আলমারিটাই ফেলে দেওয়া

   এখানে আলমারি হলো table, কাপড় হলো row।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   DROP TABLE students;
   SELECT * FROM students;   -- এখন error, কারণ table আর নেই
   ```

   `DROP`-এর পর table-এর row, column আর সংজ্ঞা (definition) কিছুই থাকে না। তাই "table সরানো" মানে `DROP`।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `DELETE` শুধু row মোছে। সব row মুছলেও খালি table থেকে যায়।
   - (c) `REMOVE` SQL-এর command নয়।
   - (d) `TRUNCATE` সব row মোছে, কিন্তু table-এর গঠন থাকে। তাই table সরানো হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে "records/rows" থাকলে `DELETE`, "all rows but keep structure" থাকলে `TRUNCATE`, "table" থাকলে `DROP`।
   - `DROP` একটি **DDL** (Data Definition Language) command, কারণ এটি database-এর গঠন বদলায়।
   - `DROP` ও `TRUNCATE`-এ `WHERE` চলে না, `DELETE`-এ চলে।
   - `DROP` দিয়ে অন্য জিনিসও সরানো যায়: `DROP DATABASE`, `DROP VIEW`, `DROP INDEX`।
   - একটি column বাদ দিতে: `ALTER TABLE students DROP COLUMN phone;`।

   </blockquote>
   </details>

12. **Which language is used to manage databases?** *[Officer (IT) 2026 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 870]*  
   (a) HTML  
   (b) SQL  
   (c) XML  
   (d) JAVA

   answer: b — SQL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SQL।** Database-এর সঙ্গে কথা বলার, মানে data রাখা, খোঁজা ও বদলানোর ভাষা হলো SQL।

   **আগে বেসিকটা বুঝি**

   **SQL** = Structured Query Language। আমরা যেসব database বেশি ব্যবহার করি, সেগুলো **relational database**: data থাকে row ও column-এর table-এ। এই table বানানো থেকে শুরু করে data খোঁজা পর্যন্ত সব কাজ SQL দিয়ে করা যায়।

   MySQL, Oracle, SQL Server, PostgreSQL হলো database software। এদের সবার মূল ভাষা SQL।

   **মনে রাখার সহজ উপায়**

   "Manage" বলতে যা যা বোঝায়, SQL-এ তার সবকিছুর command আছে:

   | কাজ | SQL command |
   |---|---|
   | table বানানো | `CREATE` |
   | data ঢোকানো, বদলানো, মোছা | `INSERT`, `UPDATE`, `DELETE` |
   | data খোঁজা | `SELECT` |
   | কে ব্যবহার করতে পারবে ঠিক করা | `GRANT`, `REVOKE` |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) HTML দিয়ে web page-এর গঠন লেখা হয়, যা browser দেখায়।
   - (c) XML-এ data tag-এর ভেতরে লিখে জমা রাখা ও এক জায়গা থেকে আরেক জায়গায় পাঠানো হয়। এটি database চালানোর ভাষা নয়।
   - (d) Java একটি সাধারণ programming language। Java program JDBC-র মাধ্যমে database-এ কাজ করতে পারে, কিন্তু তখনও সে SQL-ই পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SQL একটি **declarative** (non-procedural) ভাষা: আপনি বলেন **কী** চান, **কীভাবে** আনতে হবে সেটা database ঠিক করে।
   - SQL-এর standard: ANSI 1986, ISO 1987।
   - SQL-এর ভাগ: DDL, DML, DQL, DCL, TCL।
   - MySQL একটি software (DBMS), আর SQL একটি ভাষা। দুটো এক নয়।

   </blockquote>
   </details>

13. **The SQL statement that queries or reads data from a table is –** *[ICB Assistant Programmer 2017, Senior Officer (IT) 2026 NPU PreliAna 348], [ICB Assistant Programmer 2017 NPU PreliAna 1035], [ICB Assistant Programmer 2017 NPU PreliAna 345], [ICB Assistant Programmer 2017 NPU PreliAna 366]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) SELECT।** SQL-এ table থেকে data পড়ার একটাই statement, সেটি `SELECT`।

   **আগে বেসিকটা বুঝি**

   **Query** মানে database-কে করা একটি প্রশ্ন। যেমন "কোন কোন student-এর gpa 3.5-এর বেশি?" Database আপনার বাংলা বা ইংরেজি বোঝে না, তাই প্রশ্নটি SQL-এ লিখতে হয়। আর SQL-এ data চাওয়ার প্রশ্ন শুরু হয় `SELECT` দিয়ে।

   **এবার প্রশ্নটা সমাধান করি**

   উপরের প্রশ্নটি SQL-এ:

   ```sql
   SELECT name FROM students WHERE gpa > 3.5;
   ```

   - `SELECT name` = নামটা দেখাও
   - `FROM students` = `students` table থেকে
   - `WHERE gpa > 3.5` = যাদের gpa 3.5-এর বেশি

   এটি শুধু পড়ে, table-এর কিছু বদলায় না। প্রশ্নের "queries or reads data" কথাটার সঙ্গে তাই `SELECT` হুবহু মেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `READ` ও (c) `QUERY`: কাজের নামের সঙ্গে মিলিয়ে বানানো ফাঁদ। "Read" আর "query" হলো কাজটার **বর্ণনা**, SQL-এর statement নয়।
   - (d) None of the above হবে না, কারণ (a) ঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - ইংরেজি শব্দ দেখে SQL command ভাববেন না: `READ`, `QUERY`, `REMOVE` এগুলো data পড়া বা মোছার SQL command নয়।
   - একটি পূর্ণ `SELECT`-এর লেখার ক্রম: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`।
   - `SELECT DISTINCT city` লিখলে প্রতিটি city একবার করে আসে।
   - `SELECT` যে দলে, তার নাম DQL (Data Query Language)। কিছু বই একে DML-এ রাখে।

   </blockquote>
   </details>

14. **Which one of the following is not a command/keyword in SQL?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) REMOVE  
   (b) ORDER BY  
   (c) SELECT  
   (d) WHERE

   answer: a — REMOVE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) REMOVE।** SQL-এ `REMOVE` নামে কোনো command নেই, বাকি তিনটি প্রতিদিনের ব্যবহৃত keyword।

   **আগে বেসিকটা বুঝি**

   **Keyword** হলো এমন শব্দ, যার অর্থ ভাষাটি আগে থেকেই ঠিক করে রেখেছে। SQL শুধু নিজের keyword-গুলো চেনে। সাধারণ ইংরেজিতে "remove", "delete", "erase" প্রায় একই কথা, কিন্তু SQL-এর কাছে মোছার জন্য নির্দিষ্ট শব্দ `DELETE`, `TRUNCATE` ও `DROP`।

   **এবার প্রশ্নটা সমাধান করি**

   বাকি তিনটি অপশন একটি query-তেই বসানো যায়:

   ```sql
   SELECT name, gpa
   FROM students
   WHERE gpa > 3.0
   ORDER BY gpa DESC;
   ```

   `SELECT`, `WHERE`, `ORDER BY` তিনটিই এখানে কাজ করছে। কিন্তু `REMOVE FROM students;` লিখলে database error দেবে, কারণ শব্দটি সে চেনে না। তাই "not a command/keyword" হলো `REMOVE`।

   **বাকি অপশনগুলো কেন ভুল**

   এই তিনটি আসল SQL keyword, তাই "not" প্রশ্নের উত্তর নয়:

   - (b) `ORDER BY` result সাজায়।
   - (c) `SELECT` table থেকে data পড়ে।
   - (d) `WHERE` শর্ত দিয়ে row বাছাই করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - যেগুলো শুনতে ঠিক কিন্তু standard SQL-এ নেই: `REMOVE`, `ERASE`, `SORT BY`, `ALIGN BY`।
   - মোছার আসল command: `DELETE` (row), `TRUNCATE` (সব row), `DROP` (পুরো table)।
   - আসল clause: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`।
   - প্রশ্নে "not" থাকলে সেটির নিচে দাগ দিন। এখানে ঠিক keyword খুঁজতে গিয়ে ভুল হওয়া সহজ।

   </blockquote>
   </details>

15. **Answer the following questions, Assume table name: Employee** *[BPSC Assistant Maintenance Engineer 25.04.2025 BTBX 44 (ET: BPSC)]*
   a. Find the details of employees whose name starts with "A".
   b. Find the details employes whose name ended with "y".
   c. Find the name and phone of employees who lives in "Savar"?
   d. Find the name, phone number and salary of employees whose salary is greater than 40000 tk and who live in "Dhaka"? e. Find all the details of employees, displaying the name as "My Name", who live in "Savar".

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: নিচের পাঁচটি query।** এটি লিখিত প্রশ্ন, এখানে বেছে নেওয়ার মতো অপশন নেই। a থেকে e প্রতিটির জন্য একটি করে query লিখতে হবে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে শুধু table-এর নাম `Employee` দেওয়া, column-এর নাম দেওয়া নেই। তাই ধরে নিচ্ছি column চারটি: `name`, `phone`, `salary`, `address`। পরীক্ষার খাতায়ও এই ধরে নেওয়াটা লিখে দেবেন।

   তিনটি জিনিস লাগবে:

   - **`LIKE`** = নকশা মিলিয়ে text খোঁজা। `%` মানে "এখানে যত খুশি যেকোনো অক্ষর"।
     - `'A%'` = শুরুতে A, পরে যা খুশি
     - `'%y'` = আগে যা খুশি, শেষে y
   - **`AND`** = দুটি শর্তই সত্য হতে হবে।
   - **`AS`** = result-এ column-কে অন্য নামে দেখানো। এই নতুন নামকে **alias** বলে।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   -- a. নাম "A" দিয়ে শুরু
   SELECT * FROM Employee WHERE name LIKE 'A%';

   -- b. নাম "y" দিয়ে শেষ
   SELECT * FROM Employee WHERE name LIKE '%y';

   -- c. Savar-এ থাকেন, শুধু name ও phone
   SELECT name, phone FROM Employee WHERE address = 'Savar';

   -- d. salary 40000-এর বেশি এবং Dhaka-য় থাকেন
   SELECT name, phone, salary FROM Employee
   WHERE salary > 40000 AND address = 'Dhaka';

   -- e. সব তথ্য, name দেখাবে "My Name" নামে, Savar-এর জন্য
   SELECT name AS "My Name", phone, salary, address
   FROM Employee WHERE address = 'Savar';
   ```

   - "Details" চাইলে `SELECT *` (সব column), নির্দিষ্ট তথ্য চাইলে শুধু সেই column-এর নাম।
   - (d)-তে "greater than 40000", তাই `>`; `>=` লিখলে 40000 নিজেও চলে আসবে, যা চাওয়া হয়নি।
   - (e)-তে `*` দিয়ে একটি column-এর নাম বদলানো যায় না। তাই column-গুলো আলাদা করে লিখে `name`-এর পরে `AS "My Name"` দিতে হয়। নামের মাঝে space আছে বলে double quote লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   এখানে a থেকে e অপশন নয়, পাঁচটি আলাদা প্রশ্ন। খাতায় যে ভুলগুলো বেশি হয়:

   - `name = 'A%'` লেখা। `=` দিলে `%` wildcard থাকে না, হুবহু "A%" নামটাই খোঁজে। `LIKE` লাগবে।
   - (a) ও (b)-তে `%`-এর জায়গা উল্টে ফেলা।
   - (d)-তে `AND`-এর বদলে `OR` লেখা। তখন শুধু একটি শর্ত মিললেও row চলে আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `%` = শূন্য বা বেশি অক্ষর, `_` = ঠিক একটি অক্ষর। `'_a%'` মানে দ্বিতীয় অক্ষর a।
   - Address-এ "Savar, Dhaka"-র মতো লম্বা লেখা থাকলে `address LIKE '%Savar%'` ব্যবহার করুন।
   - `NOT LIKE` উল্টো result দেয়।
   - `salary BETWEEN 30000 AND 50000`-এ দুই প্রান্তের মানও ধরা হয়।

   </blockquote>
   </details>

16. **Which clause is executed first in an SQL query?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 NPU PreliAna 347], [Bangladesh Bank Assistant Director (ICT) 2025 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) WHERE  
   (b) SELECT  
   (c) FROM  
   (d) ORDER BY

   answer: c — FROM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) FROM।** Database আগে জানতে চায় data কোন table থেকে আসবে, তাই `FROM` সবার আগে চলে।

   **আগে বেসিকটা বুঝি**

   আমরা query **লিখি** এক ক্রমে, কিন্তু database সেটা **চালায়** অন্য ক্রমে। লেখার সময় `SELECT` সবার আগে থাকে। তবে ভাবুন, কোন table জানার আগে কি column বাছাই করা সম্ভব? না।

   রান্নার মতো ভাবুন: আগে বাজার থেকে সবজি আনবেন (`FROM`), তারপর পচাগুলো বাদ দেবেন (`WHERE`), সবশেষে থালায় সাজাবেন (`ORDER BY`)।

   **এবার প্রশ্নটা সমাধান করি**

   একটি query-র অংশগুলো এই ক্রমে কাজ করে:

   | ধাপ | Clause | কী হয় |
   |---|---|---|
   | ১ | `FROM` (ও `JOIN`) | কোন table থেকে row আসবে |
   | ২ | `WHERE` | একটি একটি row ছাঁকা |
   | ৩ | `GROUP BY` | row-গুলো দলে ভাগ |
   | ৪ | `HAVING` | দল ছাঁকা |
   | ৫ | `SELECT` | column বাছাই |
   | ৬ | `DISTINCT` | একই রকম row বাদ |
   | ৭ | `ORDER BY` | সাজানো |
   | ৮ | `LIMIT` | শুধু কয়েকটি row রাখা |

   ![একটি SELECT query-র ওপর একটির ভেতর আরেকটি বাক্স: সবচেয়ে ভেতরে FROM, তারপর WHERE, GROUP BY, SELECT, আর সবচেয়ে বাইরে ORDER BY](images/database-sql-logical-order-of-execution.webp)
   *ভেতরের বাক্স থেকে বাইরে যান: FROM প্রথম, ORDER BY শেষে। (ছবি: GeeksforGeeks)*

   এটি **logical order**, মানে result যেন এই ক্রমে কাজ করার মতোই হয়। ভেতরে database দ্রুত করার জন্য কাজের পথ বদলাতে পারে, কিন্তু result বদলায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `WHERE` দ্বিতীয়। ছাঁকার আগে ছাঁকার মতো row তো লাগবে।
   - (b) `SELECT` লেখায় প্রথম, কিন্তু চলে পঞ্চম ধাপে। এটাই প্রশ্নের মূল ফাঁদ।
   - (d) `ORDER BY` প্রায় শেষে চলে, কারণ result তৈরি হলে তবেই সাজানো যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - লেখার ক্রম: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`।
   - চলার ক্রম: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`।
   - `SELECT`-এ দেওয়া alias (নতুন নাম) সাধারণত `WHERE`-এ চলে না, কারণ `WHERE` আগে চলে। `ORDER BY`-তে চলে।
   - `WHERE` group হওয়ার আগে চলে, তাই aggregate function-এর শর্ত দিতে হয় `HAVING`-এ।

   </blockquote>
   </details>

17. **Which of the following is a DML (Data Manipulation Language) command?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 NPU PreliAna 345], [Bangladesh Bank Assistant Director (ICT) 2025 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) CREATE  
   (b) DELETE  
   (c) DROP  
   (d) ALTER

   answer: b — DELETE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DELETE।** `DELETE` table-এর ভেতরের data (row) মোছে, আর data নিয়ে কাজ করা command-ই DML।

   **আগে বেসিকটা বুঝি**

   একটি table-কে দুই ভাগে দেখুন:

   - **গঠন:** table-এর নাম, column-এর নাম ও ধরন। এর ওপর কাজ করে **DDL** (Data *Definition* Language)।
   - **ভেতরের data:** row-গুলো। এর ওপর কাজ করে **DML** (Data *Manipulation* Language)। Manipulate মানে নাড়াচাড়া করা, মানে data ঢোকানো, বদলানো, মোছা।

   ![SQL command-এর পাঁচ দল: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT), DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *DDL ও DML-এর নিচে কোন কোন command আছে মিলিয়ে নিন। (ছবি: GeeksforGeeks)*

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনকে একটি প্রশ্ন করুন: এটি কি row-এ হাত দেয়, নাকি table-এর গঠনে?

   - ধাপ ১: `CREATE`, `DROP`, `ALTER` তিনটিই table বানায়, ফেলে দেয় বা তার গঠন বদলায়। এগুলো DDL।
   - ধাপ ২: `DELETE FROM students WHERE id = 5;` চালালে শুধু একটি row যায়, table-এর গঠন একই থাকে। তাই এটি DML।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `CREATE` নতুন table বা অন্য object বানায়: DDL।
   - (c) `DROP` পুরো table সরিয়ে দেয়: DDL। `DELETE`-এর সঙ্গে গুলিয়ে ফেলা সহজ, তাই অপশনে রাখা।
   - (d) `ALTER` column যোগ, বাদ বা বদল করে: DDL।

   **পরীক্ষার জন্য মনে রাখুন**

   - DML: `INSERT`, `UPDATE`, `DELETE`।
   - DDL: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`।
   - DQL: `SELECT`; DCL: `GRANT`, `REVOKE`; TCL: `COMMIT`, `ROLLBACK`, `SAVEPOINT`।
   - `TRUNCATE` row মোছে, তবু এটি DDL।
   - কিছু বই `SELECT`-কেও DML ধরে। তবে `DELETE` সব বইয়েই DML।

   </blockquote>
   </details>

18. **Which of the following is a command of Data Definition Language (DDL)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 NPU PreliAna 345], [Bangladesh Bank Assistant Director (ICT) 2025 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 888]*  
   (a) SELECT  
   (b) INSERT  
   (c) UPDATE  
   (d) CREATE

   answer: d — CREATE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) CREATE।** `CREATE` নতুন table তৈরি করে, অর্থাৎ database-এর গঠন ঠিক করে। এটাই DDL-এর কাজ।

   **আগে বেসিকটা বুঝি**

   **DDL** = Data Definition Language। "Definition" মানে সংজ্ঞা: কী নামের table থাকবে, তাতে কোন কোন column থাকবে, কোন column-এ সংখ্যা আর কোনটায় লেখা বসবে। বাড়ি বানানোর সঙ্গে মেলালে, DDL হলো ঘর তৈরি করা, আর ঘরে আসবাব আনা-নেওয়া হলো DML।

   **এবার প্রশ্নটা সমাধান করি**

   একটি `CREATE` statement দেখুন:

   ```sql
   CREATE TABLE student (
     id   INT PRIMARY KEY,
     name VARCHAR(50)
   );
   ```

   - `student` = table-এর নাম
   - `id INT` = `id` column-এ পূর্ণসংখ্যা বসবে
   - `PRIMARY KEY` = প্রতিটি row-তে এর মান আলাদা হবে, খালিও থাকবে না
   - `name VARCHAR(50)` = সর্বোচ্চ 50 অক্ষরের লেখা

   এতে কোনো student-এর তথ্য ঢোকেনি, শুধু table-এর চেহারা ঠিক হয়েছে। তাই `CREATE` হলো DDL।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `SELECT` row পড়ে। এটি DQL (কিছু বইয়ে DML), DDL কখনোই নয়।
   - (b) `INSERT` নতুন row ঢোকায়: DML।
   - (c) `UPDATE` row-এর মান বদলায়: DML। Table-এর গঠন বদলাতে লাগে `ALTER`।

   **পরীক্ষার জন্য মনে রাখুন**

   - DDL: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`।
   - সহজ পরীক্ষা: command-টি **table**-এর গঠনে হাত দিলে DDL, **row**-এর data-তে হাত দিলে DML।
   - `CREATE` দিয়ে table ছাড়াও view, index, database বানানো যায়।
   - Oracle ও MySQL-এ DDL চালালে সঙ্গে সঙ্গে পাকা (auto-commit) হয়ে যায়।

   </blockquote>
   </details>

19. **Which statements are used to create the database structure?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 903], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 508 (ET: ANZA)]*  
   (a) DML  
   (b) DDL  
   (c) BNF  
   (d) None of these

   answer: b — DDL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DDL।** Database-এর গঠন (structure) বানানো ও বদলানোর statement-গুলোর নাম DDL।

   **আগে বেসিকটা বুঝি**

   **Database structure** মানে data ঢোকানোর আগের নকশাটা: কোন কোন table, প্রতিটিতে কী কী column, কোনটি key। একে **schema**-ও বলে। ভর্তির form ছাপানোর কথা ভাবুন। Form-এ কোন কোন ঘর থাকবে সেটা ঠিক করা হলো structure, আর form পূরণ করা হলো data ঢোকানো।

   **DDL** = Data Definition Language, অর্থাৎ "data-র চেহারা সংজ্ঞায়িত করার ভাষা"। নামেই কাজটা বলা আছে।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   CREATE TABLE account (acc_no INT PRIMARY KEY, balance DECIMAL(10,2));
   ALTER TABLE account ADD branch VARCHAR(30);
   ```

   - প্রথম লাইন `account` নামে নতুন table বানাল, তাতে দুটি column।
   - দ্বিতীয় লাইন সেই table-এ `branch` নামে আরেকটি column যোগ করল।

   দুটোই structure-এর কাজ, একটি টাকার হিসাবও এখনো ঢোকেনি। এই statement-গুলোই DDL।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DML (Data Manipulation Language) তৈরি হয়ে থাকা table-এ row ঢোকায়, বদলায়, মোছে। Structure বানায় না।
   - (c) BNF (Backus-Naur Form) হলো programming language-এর ব্যাকরণ লেখার একটি পদ্ধতি। Table বানানোর সঙ্গে এর সম্পর্ক নেই।
   - (d) None of these নয়, কারণ (b) ঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - DDL: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`, `COMMENT`।
   - DML: `INSERT`, `UPDATE`, `DELETE`।
   - DDL-এ লেখা সংজ্ঞাগুলো জমা থাকে **data dictionary**-তে। সেখানে থাকে **metadata**, মানে "data সম্পর্কে data", যেমন table ও column-এর নাম।
   - প্রশ্নে "structure", "schema", "define" শব্দ থাকলে উত্তর সাধারণত DDL।

   </blockquote>
   </details>

20. **Which of the following is not a DDL statement?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 903], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 508 (ET: ANZA)]*  
   (a) Create  
   (b) Alter  
   (c) Drop  
   (d) Select

   answer: d — Select  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Select।** `SELECT` শুধু data পড়ে, database-এর গঠনে কোনো হাত দেয় না। তাই এটি DDL নয়।

   **আগে বেসিকটা বুঝি**

   **DDL** (Data Definition Language) statement চেনার উপায় হলো: চালানোর পর database-এর গঠন বদলেছে কি না দেখা। গঠন মানে table আছে কি নেই, আর থাকলে তার column কী কী।

   **এবার প্রশ্নটা সমাধান করি**

   চারটি অপশনে এই পরীক্ষাটি চালাই:

   | Statement | চালানোর পর কী হয় | গঠন বদলায়? |
   |---|---|---|
   | `CREATE TABLE t ...` | নতুন table আসে | হ্যাঁ |
   | `ALTER TABLE t ADD ...` | table-এ নতুন column আসে | হ্যাঁ |
   | `DROP TABLE t` | table চলে যায় | হ্যাঁ |
   | `SELECT * FROM t` | শুধু result দেখা যায় | **না** |

   প্রশ্নে চাওয়া হয়েছে কোনটি DDL **নয়**, তাই উত্তর `SELECT`।

   **বাকি অপশনগুলো কেন ভুল**

   এই তিনটি সত্যিই DDL, তাই "not DDL" প্রশ্নের উত্তর হতে পারে না:

   - (a) Create নতুন table, view বা index বানায়।
   - (b) Alter আগের table-এর গঠন বদলায়।
   - (c) Drop table বা অন্য object পুরোপুরি সরায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - DDL মনে রাখুন "**CADT**" দিয়ে: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`।
   - `SELECT` কোনো বইয়ে DQL (Data Query Language), কোনো বইয়ে DML। কিন্তু DDL কোথাও নয়।
   - `SELECT` কোনো কিছুই বদলায় না, গঠনও না, data-ও না।
   - `UPDATE` ও `ALTER` গুলিয়ে ফেলবেন না: `UPDATE` মান বদলায় (DML), `ALTER` গঠন বদলায় (DDL)।

   </blockquote>
   </details>

21. **Which clause is required in an SQL query for getting information from a database?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 904], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 509 (ET: ANZA)]*  
   (a) Update  
   (b) Select  
   (c) Create  
   (d) Isolation

   answer: b — Select  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Select।** Database থেকে তথ্য পেতে হলে query-তে `SELECT` থাকতেই হবে, কারণ এটাই বলে কী দেখাতে হবে।

   **আগে বেসিকটা বুঝি**

   **Clause** মানে SQL query-র একটি অংশ, যেমন একটি বাক্যের ভেতরের টুকরো। কিছু clause না দিলেও query চলে, কিছু না দিলে চলে না। দোকানে গিয়ে "লাল রঙের, ছোট সাইজের" বললেই হবে না, আগে বলতে হবে **কী** চান। `SELECT` হলো সেই "কী চাই" অংশ।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT name, salary FROM employee WHERE dept = 'IT';
   ```

   একটি একটি অংশ বাদ দিয়ে দেখি:

   - `WHERE` বাদ দিলে query চলে, শুধু সব dept-এর row আসে।
   - `ORDER BY`, `GROUP BY` তো এখানে নেই-ই, তবু query চলছে।
   - `SELECT` বাদ দিলে database জানেই না কোন তথ্য দেখাতে হবে, তাই error।

   অর্থাৎ বাকিগুলো দরকার হলে লাগে (optional), `SELECT` লাগবেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Update জমা থাকা data বদলায়, তথ্য এনে দেখায় না।
   - (c) Create নতুন table-এর মতো object বানায়।
   - (d) Isolation কোনো clause-ই নয়। এটি transaction-এর একটি গুণ: একসঙ্গে কয়েকটি transaction চললেও একটির অসমাপ্ত কাজ অন্যটি দেখতে পায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Query-র কাঠামো (`[ ]` মানে না দিলেও চলে): `SELECT columns FROM table [WHERE] [GROUP BY] [HAVING] [ORDER BY]`।
   - Table থেকে data আনতে `SELECT`-এর সঙ্গে `FROM`-ও লাগে।
   - `SELECT *` = সব column।
   - Transaction-এর চার গুণ **ACID** = Atomicity, Consistency, Isolation, Durability।

   </blockquote>
   </details>

22. **Query.** *[BGDCL (Bakhrabad Gas) Assistant Engineer 15.03.2024 BTBX 381 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: নির্ণয় করা সম্ভব নয়।** প্রশ্নে শুধু "Query." শব্দটি আছে, আসল প্রশ্নটি হারিয়ে গেছে।

   **আগে বেসিকটা বুঝি**

   এটি একটি লিখিত প্রশ্ন ছিল। সম্ভবত এক বা একাধিক table দিয়ে SQL query লিখতে বলা হয়েছিল, কিন্তু প্রশ্ন সংগ্রহের সময় table ও প্রশ্নের বাকি অংশ বাদ পড়েছে। তাই নির্দিষ্ট উত্তর দেওয়া যায় না, আন্দাজে উত্তর বানানোও ঠিক নয়।

   তবে এ ধরনের প্রশ্নে সাধারণত কয়েকটি চেনা ধরনের query চাওয়া হয়। **Query** মানে database-এর কাছে data চাওয়া। নিচেরগুলো শিখে রাখলে এমন প্রশ্ন ধরতে পারবেন।

   **মনে রাখার সহজ উপায়**

   ধরুন `Employee` table-এ আছে `name`, `salary`, `dept_id`, আর `Department` table-এ আছে `dept_id`, `dept_name`।

   ```sql
   -- শর্ত দিয়ে row বাছাই
   SELECT name, salary FROM Employee WHERE salary > 40000;

   -- প্রতি dept-এ কতজন
   SELECT dept_id, COUNT(*) FROM Employee GROUP BY dept_id;

   -- যে dept-এ 5 জন বা বেশি
   SELECT dept_id FROM Employee
   GROUP BY dept_id HAVING COUNT(*) >= 5;

   -- দুটি table জোড়া দেওয়া
   SELECT e.name, d.dept_name
   FROM Employee e JOIN Department d ON e.dept_id = d.dept_id;

   -- দ্বিতীয় সর্বোচ্চ salary
   SELECT MAX(salary) FROM Employee
   WHERE salary < (SELECT MAX(salary) FROM Employee);
   ```

   - "প্রতি", "each" থাকলে `GROUP BY` লাগবে।
   - দল নিয়ে শর্ত থাকলে `HAVING`, একটি row নিয়ে শর্ত থাকলে `WHERE`।
   - তথ্য দুই table-এ ছড়ানো থাকলে `JOIN`।

   **পরীক্ষার জন্য মনে রাখুন**

   - লেখার ক্রম: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`।
   - `INNER JOIN` শুধু দুই পাশে মিল থাকা row রাখে; `LEFT JOIN` বাম table-এর সব row রাখে।
   - `COUNT`, `SUM`, `AVG`-এর শর্ত `WHERE`-এ নয়, `HAVING`-এ।
   - লেখার আগে তিনটি প্রশ্ন করুন: কী দেখাব, কোন table থেকে, কোন শর্তে।

   </blockquote>
   </details>

23. **Which of the following provides the ability to query information from the database and insert tuples into, delete tuples from, and modify tuples in the database?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)]*  
   (a) DML (Data Manipulation Language)  
   (b) DDL (Data Definition Language)  
   (c) Query  
   (d) Relational Schema

   answer: a — DML (Data Manipulation Language)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) DML (Data Manipulation Language)।** Table-এর row পড়া, যোগ করা, মোছা ও বদলানো, এই চারটি কাজই DML-এর।

   **আগে বেসিকটা বুঝি**

   - **Tuple** = table-এর একটি row। পড়ার বইয়ে table-কে বলে relation, আর তার row-কে বলে tuple।
   - **Query** = data চাওয়া বা খোঁজা।
   - **Manipulation** = নাড়াচাড়া করা। Data নিয়ে যত নাড়াচাড়া, সব DML।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের চারটি কাজকে SQL command-এর সঙ্গে মেলাই:

   | প্রশ্নে লেখা কাজ | সহজ কথায় | SQL command |
   |---|---|---|
   | query information | row পড়া | `SELECT` |
   | insert tuples into | নতুন row যোগ | `INSERT` |
   | delete tuples from | row মোছা | `DELETE` |
   | modify tuples | row-এর মান বদল | `UPDATE` |

   চারটিই table-এর ভেতরের data নিয়ে, table-এর গঠন নিয়ে নয়। তাই উত্তর DML। Database-এর পাঠ্যবইয়ে DML-এর মধ্যে data পড়াকেও ধরা হয়। তাই এই প্রশ্নে `SELECT`-এর কাজটিও DML-এর ভেতরে আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) DDL (Data Definition Language) table-এর গঠন বানায় ও বদলায়, যেমন `CREATE TABLE`। Tuple নিয়ে কাজ করে না।
   - (c) Query শুধু প্রথম কাজটি, মানে data পড়া। শুধু query দিয়ে row যোগ, মোছা বা বদলানো হয় না।
   - (d) Relational Schema হলো table-এর নকশা (নাম ও column)। এটি কোনো ভাষা বা command নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Procedural DML:** কী data চাই আর কীভাবে আনতে হবে, দুটোই বলতে হয়। যেমন relational algebra।
   - **Declarative (non-procedural) DML:** শুধু কী চাই সেটা বলতে হয়। যেমন SQL।
   - DML-এর যে অংশ data তুলে আনে, তার নাম **query language**।
   - Tuple = row, attribute = column, relation = table।

   </blockquote>
   </details>

24. **Which one of the followings sorts rows in SQL?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)], [NPCBL (Software) 2023 NPU PreliAna 347], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913]*  
   a) SORT BY  
   b) ALIGN BY  
   c) ORDER BY  
   d) GROUP BY

   answer: c — ORDER BY  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) ORDER BY।** SQL-এ row সাজানোর clause হলো `ORDER BY`।

   **আগে বেসিকটা বুঝি**

   **Sort** মানে ক্রম অনুযায়ী সাজানো, যেমন ছোট থেকে বড় বা A থেকে Z। এখানে ফাঁদ হলো, ইংরেজি শব্দটা "sort", কিন্তু SQL-এর keyword `SORT` নয়। "Order" শব্দেরও এক অর্থ ক্রম, SQL সেটাই নিয়েছে।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT name, salary FROM employee ORDER BY salary DESC;
   ```

   - `ORDER BY salary` = salary ধরে সাজাও
   - `DESC` = বড় থেকে ছোট (descending)। না লিখলে ছোট থেকে বড়, অর্থাৎ `ASC` (ascending)

   তিনজনের salary 45000, 72000, 60000 হলে result আসবে 72000, 60000, 45000 ক্রমে। সব row আছে, শুধু জায়গা বদলেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `SORT BY` standard SQL-এ নেই। Hive নামের একটি big data tool-এ আছে, তাও সেখানে পুরো result-এর ক্রম নিশ্চিত হয় না।
   - (b) `ALIGN BY` নামে SQL-এ কিছু নেই।
   - (d) `GROUP BY` একই মানের row-গুলোকে এক দলে আনে, যাতে প্রতি দলের `COUNT()` বা `SUM()` বের করা যায়। সাজানো এর কাজ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Default হলো `ASC`; `DESC` চাইলে লিখতে হবে।
   - দুই column ধরে সাজানো: `ORDER BY dept ASC, salary DESC`। আগে dept, একই dept-এ বেশি salary আগে।
   - Query লেখার সময় `ORDER BY` থাকে প্রায় শেষে, এর পরে শুধু `LIMIT`-এর মতো অংশ।
   - `GROUP BY` = দল বানানো, `HAVING` = দল ছাঁকা, `ORDER BY` = সাজানো।

   </blockquote>
   </details>

25. **CREATE TABLE employee (name VARCHAR, id INTEGER). What type of statement is this?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 39 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 CMPCT 231 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912], [NPCBL 2023 NPU PreliAna 345], [Combined Bank Assistant Programmer 2018 NPU PreliAna 345], [Combined Bank Assistant Programmer 2018 NPU PreliAna 366]*  
   a) DML  
   b) DDL  
   c) View  
   d) Integrity constraint

   answer: b — DDL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DDL।** `CREATE TABLE` একটি নতুন table-এর গঠন তৈরি করে, আর গঠন তৈরির statement-কে DDL বলে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের statement-টি টুকরো টুকরো করে দেখি: `CREATE TABLE employee (name VARCHAR, id INTEGER)`

   - `CREATE TABLE` = নতুন table বানাও
   - `employee` = table-এর নাম
   - `name VARCHAR` = `name` নামে একটি column, এতে লেখা (text) বসবে
   - `id INTEGER` = `id` নামে একটি column, এতে পূর্ণসংখ্যা বসবে

   এটি চালালে যা পাই, তা হলো দুটি column-এর একটি **খালি** table। কোনো employee-র নাম বা id এখনো নেই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: statement-টি কি row ঢোকাল, বদলাল বা মুছল? না। তাহলে DML নয়।
   - ধাপ ২: এটি কি table-এর চেহারা ঠিক করল? হ্যাঁ।
   - ধাপ ৩: চেহারা বা সংজ্ঞা (definition) ঠিক করার ভাষাই **DDL**, Data Definition Language।

   ![SQL command-এর পাঁচ দল: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT), DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *DDL-এর নিচে CREATE আছে কি না দেখুন। (ছবি: GeeksforGeeks)*

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DML (`INSERT`, `UPDATE`, `DELETE`) row নিয়ে কাজ করে। `INSERT INTO employee ...` লিখলে সেটি DML হতো।
   - (c) View হলো একটি query থেকে তৈরি virtual (নিজের data নেই এমন) table। সেটি বানাতে `CREATE VIEW ... AS SELECT ...` লাগে।
   - (d) Integrity constraint হলো data ঠিক রাখার নিয়ম, যেমন `PRIMARY KEY`, `NOT NULL`। প্রশ্নের statement-এ এমন কোনো নিয়ম লেখা নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - DDL: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`।
   - DML: `INSERT`, `UPDATE`, `DELETE`।
   - `CREATE` দিয়ে শুরু যেকোনো statement DDL: `CREATE TABLE`, `CREATE VIEW`, `CREATE INDEX`।
   - বাস্তবে `VARCHAR`-এর সঙ্গে সাধারণত দৈর্ঘ্য লেখা হয়, যেমন `VARCHAR(50)`।

   </blockquote>
   </details>

26. **To remove a relational table from SQL database, we use ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 55 (ET: N/A)]*  
   (ক) Delete  
   (খ) Purge  
   (গ) Remove  
   (ঘ) Drop

   answer: ঘ — Drop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) Drop।** SQL database থেকে একটি আস্ত table সরাতে `DROP TABLE` ব্যবহার হয়।

   **আগে বেসিকটা বুঝি**

   **Relational table** মানে row ও column দিয়ে সাজানো সাধারণ database table। একে সরাতে চাইলে তিনটি জিনিস যেতে হবে: row-গুলো, column-গুলো, আর database-এর খাতায় থাকা table-এর নাম ও সংজ্ঞা।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   DROP TABLE employee;
   ```

   - ধাপ ১: `employee`-এর সব row যায়।
   - ধাপ ২: column ও table-এর সংজ্ঞাও যায়।
   - ধাপ ৩: এরপর `SELECT * FROM employee;` লিখলে error আসে, কারণ এই নামে আর কোনো table নেই।

   তিনটি জিনিসই গেল, তাই উত্তর Drop।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Delete শুধু row মোছে। সব row মুছলেও খালি table-টা database-এ থেকে যায়।
   - (খ) Purge table সরানোর standard SQL command নয়। Oracle-এ মুছে ফেলা table আগে recycle bin-এ যায়। `DROP TABLE employee PURGE;` লিখলে recycle bin-এ না গিয়ে সরাসরি মুছে যায়। তবে সেখানেও মূল কাজটা করে `DROP`।
   - (গ) Remove নামে SQL-এ কোনো command নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Command | কী যায় | কী থাকে | ধরন |
   |---|---|---|---|
   | `DELETE` | বাছাই করা বা সব row | table | DML |
   | `TRUNCATE` | সব row | খালি table | DDL |
   | `DROP` | row সহ পুরো table | কিছুই না | DDL |

   - একই প্রশ্ন "remove **rows**" দিয়ে এলে উত্তর হবে `DELETE`। তাই table না row, সেটা আগে দেখুন।
   - `DROP` ও `TRUNCATE`-এ `WHERE` বসে না।

   </blockquote>
   </details>

27. **Which of the following command is a type of Data Definition language command?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 128 (ET: N/A)]*  
    a) Create  
    b) Update  
    c) Deleted  
    d) Select  

   answer: a — Create  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Create।** নতুন table বা অন্য object-এর গঠন ঠিক করে `CREATE`, তাই এটি Data Definition Language-এর command।

   **আগে বেসিকটা বুঝি**

   SQL-এর command-গুলো কাজ অনুযায়ী দলে ভাগ করা। এই প্রশ্নে দুটি দল চিনলেই হয়:

   - **Data Definition Language (DDL):** table **কেমন হবে** সেটা ঠিক করে। যেমন কোন column থাকবে।
   - **Data Manipulation Language (DML):** table-এর **ভেতরের data** নিয়ে কাজ করে।

   **এবার প্রশ্নটা সমাধান করি**

   একটি table-এর জীবনের ঘটনাগুলো পরপর সাজালে দলগুলো পরিষ্কার হয়:

   | ঘটনা | Command | দল |
   |---|---|---|
   | table বানানো হলো | `CREATE` | **DDL** |
   | একজনের নাম ঢুকল | `INSERT` | DML |
   | তার ফোন নম্বর বদলাল | `UPDATE` | DML |
   | তালিকা দেখা হলো | `SELECT` | DQL |
   | তার row মোছা হলো | `DELETE` | DML |

   অপশনের মধ্যে শুধু Create-ই table-এর গঠন নিয়ে কাজ করে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Update আগের row-এর মান বদলায়: DML। "Table বদলানো" শুনে DDL মনে হতে পারে, কিন্তু গঠন বদলায় `ALTER`।
   - (c) Deleted নামে কোনো command নেই, আসল নাম `DELETE`। সেটিও row মোছে বলে DML।
   - (d) Select row পড়ে: DQL (Data Query Language), কোনো কোনো বইয়ে DML।

   **পরীক্ষার জন্য মনে রাখুন**

   - DDL: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`।
   - DML: `INSERT`, `UPDATE`, `DELETE`।
   - DCL (Data Control Language, অনুমতি): `GRANT`, `REVOKE`।
   - TCL (Transaction Control Language, কাজ পাকা করা বা ফেরানো): `COMMIT`, `ROLLBACK`, `SAVEPOINT`।

   </blockquote>
   </details>

28. **Which one is the correct SQL statement to find the second highest mark from STUDENT database contains the marks of all students?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)]*  
   a) Select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MAX(marks) from *STUDENT*  
   b) Select MAX(marks) from *STUDENT* WHERE marks IN (select MAX(marks) from *STUDENT*  
   c) select MAX(marks) from *STUDENT*  
   d) select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MIN(marks) from *STUDENT*

   answer: a — Select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MAX(marks) from *STUDENT*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) `NOT IN (select MAX(marks) ...)` দেওয়া query-টি।** এটি আগে সর্বোচ্চ mark বাদ দেয়, তারপর বাকিদের মধ্যে সবচেয়ে বড়টি নেয়। সেটাই দ্বিতীয় সর্বোচ্চ।

   **আগে বেসিকটা বুঝি**

   - `MAX(marks)` = `marks` column-এর সবচেয়ে বড় মান।
   - `IN (...)` = মানটি তালিকার মধ্যে আছে; `NOT IN (...)` = তালিকায় নেই।
   - **Subquery** = একটি query-র ভেতরে bracket-এ লেখা আরেকটি query। ভেতরেরটি আগে চলে, তার উত্তর বাইরেরটি ব্যবহার করে।

   পরীক্ষার ফলে দ্বিতীয় জনকে খুঁজতে আপনি কী করবেন? প্রথম জনকে সরিয়ে বাকিদের মধ্যে সেরা কে দেখবেন। Query-টিও ঠিক তাই করে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন `STUDENT` table-এ mark আছে 90, 85, 90, 70, 60।

   ```sql
   SELECT MAX(marks) FROM STUDENT
   WHERE marks NOT IN (SELECT MAX(marks) FROM STUDENT);
   ```

   ![পাঁচটি mark 90, 85, 90, 70, 60; প্রথমে দুটি 90 চিহ্নিত, পরে 90 বাদ দিয়ে 85 উত্তর](images/database-second-highest-mark-0028.svg)
   *লাল ঘর বাদ পড়েছে, সবুজ ঘর উত্তর।*

   - ধাপ ১: ভেতরের query দেয় 90।
   - ধাপ ২: `WHERE marks NOT IN (90)` দুটি 90-কেই বাদ দেয়। থাকে 85, 70, 60।
   - ধাপ ৩: এদের `MAX` = **85**, অর্থাৎ দ্বিতীয় সর্বোচ্চ।

   (প্রশ্নের a, b ও d অপশনে শেষের `)` ছাপা হয়নি, এটি ছাপার ভুল।)

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `IN` দিলে শুধু 90-গুলো থাকে, তাই উত্তর আসে 90, মানে সর্বোচ্চ।
   - (c) কোনো শর্ত নেই, তাই সরাসরি সর্বোচ্চ 90।
   - (d) এটি সর্ব**নিম্ন** 60 বাদ দেয় (`MIN`)। বাকিদের মধ্যে সবচেয়ে বড় তখনও 90।

   **পরীক্ষার জন্য মনে রাখুন**

   - একই কাজ `<` দিয়ে: `SELECT MAX(marks) FROM STUDENT WHERE marks < (SELECT MAX(marks) FROM STUDENT);`
   - MySQL-এ: `SELECT DISTINCT marks FROM STUDENT ORDER BY marks DESC LIMIT 1 OFFSET 1;`। `DISTINCT` না দিলে 90 দুবার থাকায় ভুল উত্তর আসবে।
   - N-তম সর্বোচ্চের জন্য `OFFSET N-1`, অথবা `DENSE_RANK() OVER (ORDER BY marks DESC)` দিয়ে rank N নিন।
   - দ্বিতীয় সর্ব**নিম্ন** চাইলে দুই জায়গাতেই `MIN` বসবে।

   </blockquote>
   </details>

29. **Let transaction T1 has obtained a shared mode lock S on data item Q and transaction T2 has obtained an exclusive mode lock X on data item R. Consider the following statement. I: T1 can read Q but cannot write Q. II: T2 can read R but cannot write R. Which of the above statements is / are valid?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 128 (ET: N/A)]*  
    a) Only I  
    b) Only II  
    c) Both I and II  
    d) Neither I nor II

   answer: a — Only I  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Only I।** Shared lock দিয়ে শুধু পড়া যায়, তাই I ঠিক। Exclusive lock দিয়ে পড়া ও লেখা দুটোই যায়, তাই II ভুল।

   **আগে বেসিকটা বুঝি**

   - **Transaction** = database-এ একসঙ্গে করা একগুচ্ছ কাজ, যেমন টাকা পাঠানো। এখানে T1 ও T2 দুটি transaction।
   - **Data item** = যে data নিয়ে কাজ হচ্ছে, যেমন একটি account-এর balance। এখানে Q ও R।
   - **Lock** = একটি "আমি ব্যবহার করছি" চিহ্ন। এটি না থাকলে একজন পড়ার মাঝখানে অন্যজন মান বদলে গোলমাল করতে পারে।

   Lock দুই রকম:

   - **Shared (S):** অনেকে একসঙ্গে নোটিশ বোর্ড পড়ার মতো। সবাই পড়তে পারে, কেউ লিখতে পারে না।
   - **Exclusive (X):** খাতাটা একা নিজের হাতে নেওয়ার মতো। পড়াও যায়, লেখাও যায়, কিন্তু অন্য কেউ ছুঁতে পারে না।

   ![T1-এর S lock-এ Q পড়া যায়, লেখা যায় না; T2-এর X lock-এ R পড়াও যায়, লেখাও যায়](images/database-shared-exclusive-lock-0029.svg)
   *লাল তীরটি দেখুন: শুধু S lock-এ write বন্ধ।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: T1-এর আছে Q-এর ওপর S lock। I বলছে T1 পড়তে পারে, লিখতে পারে না। এটি **ঠিক**।
   - ধাপ ২: T2-এর আছে R-এর ওপর X lock। II বলছে T2 লিখতে পারে না। এটি **ভুল**, কারণ X lock লেখার জন্যই নেওয়া হয়।
   - ধাপ ৩: শুধু I ঠিক।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Only II: II মিথ্যা, তাই হবে না।
   - (c) Both I and II: II মিথ্যা, তাই দুটো একসঙ্গে ঠিক নয়।
   - (d) Neither I nor II: I সত্য, তাই এটিও নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   একজনের হাতে lock থাকা অবস্থায় অন্যজন lock চাইলে:

   | আগে আছে | অন্যজন চায় S | অন্যজন চায় X |
   |---|---|---|
   | S | পায় | অপেক্ষা |
   | X | অপেক্ষা | অপেক্ষা |

   - শুধু S আর S একসঙ্গে চলে।
   - S থেকে X-এ যাওয়াকে lock upgrade, X থেকে S-এ যাওয়াকে downgrade বলে।
   - **Two-Phase Locking (2PL):** প্রথম ভাগে শুধু lock নেওয়া, দ্বিতীয় ভাগে শুধু ছাড়া। এতে schedule conflict serializable হয়, কিন্তু deadlock হতে পারে।

   </blockquote>
   </details>

30. **Which of the following is not a DDL command?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 CMPCT 111 (ET: N/A)]*  
   a) Create  
   b) Drop  
   c) Alter  
   d) Update

   answer: d — Update  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Update।** `UPDATE` table-এর গঠন নয়, row-এর ভেতরের মান বদলায়। তাই এটি DDL নয়, DML।

   **আগে বেসিকটা বুঝি**

   এই প্রশ্নের আসল ফাঁদ দুটি শব্দ: `ALTER` ও `UPDATE`। বাংলায় দুটোরই মানে "বদলানো"। পার্থক্য হলো **কী** বদলায়:

   - `ALTER` বদলায় table-এর **গঠন**, যেমন নতুন column যোগ করা।
   - `UPDATE` বদলায় row-এর **মান**, যেমন কারও salary বাড়ানো।

   গঠন নিয়ে কাজ করা command-এর দল **DDL** (Data Definition Language), মান বা data নিয়ে কাজ করা দল **DML** (Data Manipulation Language)।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   ALTER TABLE employee ADD email VARCHAR(50);     -- নতুন column এল: DDL
   UPDATE employee SET salary = 60000 WHERE id = 7; -- একজনের মান বদলাল: DML
   ```

   - প্রথম command-এর পর **সবার** জন্য একটি নতুন ঘর (`email`) তৈরি হলো।
   - দ্বিতীয় command-এর পর column আগের মতোই, শুধু `id = 7`-এর salary বদলেছে।

   তাই চারটির মধ্যে DDL নয় শুধু Update।

   **বাকি অপশনগুলো কেন ভুল**

   এই তিনটি DDL, আর প্রশ্ন চেয়েছে কোনটি DDL **নয়**:

   - (a) Create নতুন table বানায়।
   - (b) Drop পুরো table সরিয়ে দেয়।
   - (c) Alter table-এর গঠন বদলায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `ALTER` = column বদল (DDL); `UPDATE` = মান বদল (DML)।
   - `DROP` = table মোছা (DDL); `DELETE` = row মোছা (DML)।
   - `CREATE` = table বানানো (DDL); `INSERT` = row বানানো (DML)।
   - `UPDATE`-এ `WHERE` না দিলে table-এর সব row বদলে যায়।

   </blockquote>
   </details>

31. **When three or more AND & OR conditions are combined, it is easier to use the SQL keyword(s):** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 113 (ET: N/A)]*  
   a) LIKE only  
   b) IN only  
   c) NOT IN only  
   d) Both IN and NOT IN

   answer: d — Both IN and NOT IN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Both IN and NOT IN।** একই column নিয়ে অনেকগুলো `OR` থাকলে `IN`, আর অনেকগুলো "সমান নয়" শর্ত `AND` দিয়ে জোড়া থাকলে `NOT IN` লেখা সহজ।

   **আগে বেসিকটা বুঝি**

   ধরুন Dhaka, Khulna বা Sylhet-এর customer চাই। সাধারণভাবে লিখলে `city` বারবার লিখতে হয়:

   ```sql
   WHERE city = 'Dhaka' OR city = 'Khulna' OR city = 'Sylhet'
   ```

   শহর দশটা হলে লাইনটা বিশাল হয়ে যাবে। তাই SQL-এ তালিকা দেওয়ার উপায় আছে:

   - `IN (তালিকা)` = মানটি তালিকার **যেকোনো একটির** সঙ্গে মিললেই সত্য
   - `NOT IN (তালিকা)` = মানটি তালিকার **কোনোটির** সঙ্গেই না মিললে সত্য

   **এবার প্রশ্নটা সমাধান করি**

   | লম্বা করে লেখা | ছোট করে লেখা |
   |---|---|
   | `city = 'Dhaka' OR city = 'Khulna' OR city = 'Sylhet'` | `city IN ('Dhaka','Khulna','Sylhet')` |
   | `city <> 'Dhaka' AND city <> 'Khulna' AND city <> 'Sylhet'` | `city NOT IN ('Dhaka','Khulna','Sylhet')` |

   (`<>` মানে "সমান নয়"।)

   প্রশ্নে `AND` ও `OR` দুটোর কথাই আছে। `OR`-এর জন্য `IN`, `AND`-এর জন্য `NOT IN`, তাই দুটোই লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `LIKE` নকশা মিলিয়ে text খোঁজে, যেমন `'r%'` মানে r দিয়ে শুরু। এটি অনেক শর্তকে ছোট করে না।
   - (b) শুধু `IN` বললে `AND`-এর অংশটা বাদ পড়ে।
   - (c) শুধু `NOT IN` বললে `OR`-এর অংশটা বাদ পড়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `IN` = অনেক `OR`; `NOT IN` = অনেক `AND <>`।
   - `IN`-এর ভেতরে query-ও বসে: `WHERE id IN (SELECT id FROM orders)`।
   - `NOT IN`-এর তালিকায় `NULL` (অজানা মান) থাকলে কোনো row-ই আসে না।
   - `x BETWEEN 10 AND 20` মানে `x >= 10 AND x <= 20`।
   - একসঙ্গে থাকলে আগে `NOT`, তারপর `AND`, শেষে `OR` ধরা হয়। তাই bracket দেওয়া নিরাপদ।

   </blockquote>
   </details>

32. **How to select all data from student table starting the name from letter 'r'?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 113 (ET: N/A)]*  
   a) SELECT * FROM student WHERE name LIKE 'r%';  
   b) SELECT * FROM student WHERE name LIKE '%r%';  
   c) SELECT * FROM student WHERE name LIKE '%r';  
   d) SELECT * FROM student WHERE name LIKE '_r%';

   answer: a — SELECT * FROM student WHERE name LIKE 'r%';  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) `SELECT * FROM student WHERE name LIKE 'r%';`।** `'r%'` মানে প্রথম অক্ষর r, তারপর যা খুশি। প্রশ্নও ঠিক এটাই চেয়েছে।

   **আগে বেসিকটা বুঝি**

   `LIKE` দিয়ে পুরো নাম না জেনেও নকশা (pattern) মিলিয়ে খোঁজা যায়। নকশায় দুটি বিশেষ চিহ্ন থাকে:

   - `%` = এখানে শূন্য, এক বা অনেক অক্ষর থাকতে পারে
   - `_` = এখানে ঠিক **একটি** অক্ষর থাকবে

   চিহ্নটি কোথায় বসেছে সেটাই আসল কথা। `%` যেদিকে থাকে, সেদিকটা খোলা, মানে সেদিকে যা খুশি থাকতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   "Starting from r" মানে r-এর **আগে** কিছু থাকবে না, **পরে** থাকতে পারে। তাই `%` বসবে r-এর পরে: `'r%'`।

   পাঁচটি নামে চারটি অপশনের নকশা চালিয়ে দেখি:

   | name | `'r%'` | `'%r%'` | `'%r'` | `'_r%'` |
   |---|---|---|---|---|
   | rahim | মেলে | মেলে | না | না |
   | rana | মেলে | মেলে | না | না |
   | karim | না | মেলে | না | না |
   | kabir | না | মেলে | মেলে | না |
   | arif | না | মেলে | না | মেলে |

   শুধু `'r%'` ঠিক সেই দুটি নাম আনল, যেগুলো r দিয়ে শুরু।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `'%r%'`: দুই পাশই খোলা, তাই নামের যেকোনো জায়গায় r থাকলেই মেলে।
   - (c) `'%r'`: শুধু সামনের দিক খোলা, তাই r দিয়ে **শেষ** হওয়া নাম মেলে।
   - (d) `'_r%'`: আগে ঠিক একটি অক্ষর, তারপর r। অর্থাৎ **দ্বিতীয়** অক্ষর r।

   **পরীক্ষার জন্য মনে রাখুন**

   - শুরু = `'r%'`, শেষ = `'%r'`, মাঝে বা যেকোনো জায়গায় = `'%r%'`।
   - `'r___'` (তিনটি `_`) = r দিয়ে শুরু, মোট ঠিক 4 অক্ষর, যেমন rana।
   - `NOT LIKE` উল্টো row দেয়।
   - PostgreSQL-এ `LIKE` বড়-ছোট হাতের অক্ষর আলাদা ধরে, না ধরতে চাইলে `ILIKE`। SQL Server-এ এটি collation setting-এর ওপর নির্ভর করে।

   </blockquote>
   </details>

33. **Which of the following are the five built-in functions provided by SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 115 (ET: N/A)]*  
   a) COUNT, SUM, AVG, MAX, MIN  
   b) SUM, AVG, MIN, MAX, MULT  
   c) SUM, AVG, MULT, DIV, MIN  
   d) SUM, AVG, MIN, MAX, NAME

   answer: a — COUNT, SUM, AVG, MAX, MIN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) COUNT, SUM, AVG, MAX, MIN।** SQL-এর পাঁচটি মূল built-in aggregate function এগুলোই।

   **আগে বেসিকটা বুঝি**

   **Built-in function** মানে আগে থেকে বানানো function, আপনাকে শুধু নাম ধরে ডাকতে হয়। **Aggregate** মানে অনেককে এক করা। তাই aggregate function অনেক row-এর মান নিয়ে **একটি** উত্তর দেয়।

   ধরুন চারজনের salary 30, 50, 40, 40 (হাজার)। তাহলে:

   | Function | কী করে | উত্তর |
   |---|---|---|
   | `COUNT(salary)` | কয়টি মান আছে গোনে | 4 |
   | `SUM(salary)` | সব যোগ করে | 30 + 50 + 40 + 40 = 160 |
   | `AVG(salary)` | গড় বের করে | 160 ÷ 4 = 40 |
   | `MAX(salary)` | সবচেয়ে বড় | 50 |
   | `MIN(salary)` | সবচেয়ে ছোট | 30 |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সব অপশনেই `SUM`, `AVG`, `MIN` আছে। তাই তফাত খুঁজতে হবে অচেনা নামে।
   - ধাপ ২: (b)-তে `MULT`, (c)-তে `MULT` ও `DIV`, (d)-তে `NAME`। এগুলো SQL-এর aggregate function নয়।
   - ধাপ ৩: শুধু (a)-তে পাঁচটিই আসল।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `MULT` নামে কোনো aggregate function নেই। গুণ করতে `*` চিহ্ন লাগে।
   - (c) `MULT` ও `DIV` কোনোটিই aggregate function নয়। ভাগ করতে `/` চিহ্ন লাগে।
   - (d) `NAME` কোনো aggregate function নয়, শুনতে বরং column-এর নামের মতো।

   **পরীক্ষার জন্য মনে রাখুন**

   - `COUNT(*)` সব row গোনে। বাকি সব aggregate function `NULL` (খালি বা অজানা মান) বাদ দিয়ে হিসাব করে, `COUNT(col)`-ও।
   - `COUNT(DISTINCT col)` শুধু আলাদা মানগুলো গোনে। উপরের উদাহরণে উত্তর 3।
   - `SUM` ও `AVG` সংখ্যার জন্য; `COUNT`, `MAX`, `MIN` text ও date-এও চলে।
   - এগুলো বসে `SELECT` ও `HAVING`-এ, `WHERE`-এ সরাসরি নয়।
   - `GROUP BY` দিলে প্রতি group-এর জন্য একটি করে উত্তর আসে।

   </blockquote>
   </details>

34. **Consider the following “staff” table** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 166 (ET: N/A)]*  
   | staff_name | staff_dep | city |  
   |---|---|---|  
   | Riaz | CSE | Dhaka |  
   | Toha | EEE | Rajshahi |  
   What should be the query to find the output like “Riaz(CSE)” from the staff table?  
   a) select staff_name || ‘(‘|| staff_dep ||’)’ FROM staff where city= ‘Dhaka’  
   b) select staff_name ‘(‘|| staff_dep ||’)’ FROM staff where city== ‘Dhaka’  
   c) select staff_name || ‘(‘|| staff_dep ’)’|| FROM staff where city= ‘Dhaka’  
   d) select staff_name || ‘(‘ staff_dep ||’)’ FROM staff where city= ‘Rajshahi’

   answer: a — select staff_name || ‘(‘|| staff_dep ||’)’ FROM staff where city= ‘Dhaka’  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a)।** এখানে নাম, `(`, বিভাগ ও `)` চারটি টুকরোই ঠিকমতো জোড়া লেগেছে, আর `city = 'Dhaka'` শর্তে Riaz-এর row আসে।

   **আগে বেসিকটা বুঝি**

   আমরা চাই `Riaz(CSE)`। কিন্তু table-এ `Riaz` আছে `staff_name` column-এ, `CSE` আছে `staff_dep` column-এ, আর bracket দুটি table-এ নেই-ই। তাই টুকরোগুলো জোড়া দিতে হবে।

   লেখা জোড়া দেওয়াকে বলে **concatenation**। Standard SQL-এ এর চিহ্ন `||`। এটি আঠার মতো: **প্রতি দুই টুকরোর মাঝে** একবার লাগে।

   ![চারটি টুকরো Riaz, (, CSE, ) এর মাঝে তিনটি || বসে Riaz(CSE) তৈরি](images/database-string-concatenation-0034.svg)
   *গুনে দেখুন: টুকরো 4টি, লাল `||` 3টি।*

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT staff_name || '(' || staff_dep || ')'
   FROM staff WHERE city = 'Dhaka';
   ```

   - ধাপ ১: `WHERE city = 'Dhaka'` দুই row-এর মধ্যে শুধু Riaz-এর row রাখে।
   - ধাপ ২: টুকরো বসাই: `'Riaz' || '(' || 'CSE' || ')'`।
   - ধাপ ৩: জোড়া দিলে `Riaz(CSE)`।

   প্রতিটি অপশনে দুটি জিনিস মেলান: `||` তিন জায়গাতেই আছে কি না, আর শহর Dhaka কি না।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `staff_name`-এর পরে `||` নেই। তার ওপর `==` লেখা, অথচ standard SQL-এ তুলনার চিহ্ন একটিই `=`।
   - (c) `staff_dep` ও `')'`-এর মাঝে `||` নেই, উল্টো `FROM`-এর আগে একটি বাড়তি `||` আছে। এটি syntax error (লেখার নিয়মে ভুল)।
   - (d) `'('` ও `staff_dep`-এর মাঝে `||` নেই, তাই এটিও syntax error। তাছাড়া `Rajshahi` দিলে Riaz নয়, Toha-র row আসত।

   **পরীক্ষার জন্য মনে রাখুন**

   | DBMS | লেখা জোড়া দেওয়ার উপায় |
   |---|---|
   | Standard SQL, Oracle, PostgreSQL | `'a' \|\| 'b'` |
   | MySQL | `CONCAT('a','b')`, কারণ সেখানে `\|\|` মানে সাধারণত OR |
   | SQL Server | `'a' + 'b'` বা `CONCAT('a','b')` |

   - n টি টুকরো জোড়া দিতে n − 1 টি `||` লাগে।
   - Text বসে single quote-এ: `'Dhaka'`।

   </blockquote>
   </details>

35. **উল্লেখিত কোনটি Database aggregate এর function?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 349]*  
   A) where  
   B) sum  
   C) select  
   D) from

   answer: B — sum  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) sum।** `SUM` অনেক row-এর মান যোগ করে একটি যোগফল দেয়, তাই এটি aggregate function। বাকি তিনটি function-ই নয়।

   **আগে বেসিকটা বুঝি**

   - **Function** একটি কাজ করে উত্তর ফেরত দেয়, আর এর পরে সাধারণত bracket থাকে: `SUM(salary)`।
   - **Aggregate function** অনেক row-এর মান একসঙ্গে নিয়ে **একটি** মান ফেরত দেয়।
   - **Clause** হলো query-র একটি অংশ, যা নির্দেশ দেয়: কী দেখাবে, কোথা থেকে, কোন শর্তে।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT SUM(salary) FROM employee WHERE dept = 'IT';
   ```

   চারটি অপশনই এই এক লাইনে আছে। কে কী করছে দেখুন:

   | অংশ | কাজ | ধরন |
   |---|---|---|
   | `SELECT` | কী দেখাব | clause |
   | `SUM(salary)` | salary-গুলো যোগ করে একটি সংখ্যা দেয় | **aggregate function** |
   | `FROM employee` | কোন table থেকে | clause |
   | `WHERE dept = 'IT'` | কোন row নেব | clause |

   IT-তে দুজনের salary 50000 ও 40000 হলে `SUM` দুটি row থেকে একটি মান দেবে: 90000। হিসাবের কাজটা শুধু `SUM`-ই করছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `where` শর্ত দিয়ে row বাছাই করে। Aggregate function এর ভেতরে সরাসরি বসানোও যায় না।
   - (C) `select` ঠিক করে কোন column বা হিসাব দেখানো হবে।
   - (D) `from` table-এর নাম বলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - পাঁচটি মূল aggregate function: `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`।
   - এগুলো `SELECT` বা `HAVING`-এ বসে।
   - `COUNT(*)` ছাড়া সবগুলো `NULL` (খালি মান) বাদ দেয়।
   - `GROUP BY dept` যোগ করলে প্রতি dept-এর আলাদা যোগফল পাবেন।

   </blockquote>
   </details>

36. **What is wrong statements for SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 985]*  
   a) Non-procedural language  
   b) Input can be several tables  
   c) Output is always a single table  
   d) Output can be multiple table

   answer: d — Output can be multiple table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Output can be multiple table।** একটি SQL query যত table থেকেই data নিক, result হয় একটিই table। তাই এই কথাটি ভুল।

   **আগে বেসিকটা বুঝি**

   প্রশ্ন জানতে চেয়েছে SQL সম্পর্কে কোন কথাটি **ভুল** (wrong)। দুটি বিষয় জানলেই হয়:

   - **Non-procedural:** আপনি শুধু বলেন **কী** চান, **কীভাবে** ধাপে ধাপে আনতে হবে তা বলেন না। রিকশাচালককে "নিউমার্কেট যাব" বলার মতো, কোন গলি দিয়ে যাবেন সেটা তিনি ঠিক করেন।
   - **Input ও output:** query table থেকে data নেয় (input) এবং result-ও দেয় একটি table হিসেবে (output)।

   **এবার প্রশ্নটা সমাধান করি**

   তিনটি table জোড়া দেওয়া একটি query দেখুন:

   ```sql
   SELECT s.name, c.title
   FROM student s
   JOIN enroll e ON s.id = e.sid
   JOIN course c ON e.cid = c.id;
   ```

   - Input: `student`, `enroll`, `course`, মোট 3টি table।
   - Output: `name` ও `title` column-এর **1টি** table, যেমন:

   | name | title |
   |---|---|
   | Riaz | DBMS |
   | Toha | Networking |

   Table 3টি হোক বা 10টি, result একটাই থাকে। এমনকি `SELECT COUNT(*) FROM student`-ও 1 row, 1 column-এর একটি table দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   এই তিনটি কথা **সত্য**, তাই "wrong statement" নয়:

   - (a) SQL সত্যিই non-procedural (declarative)।
   - (b) `FROM` ও `JOIN`-এ অনেক table দেওয়া যায়, উপরের query-তে যেমন।
   - (c) Output সবসময় একটি table। (c) আর (d) পরস্পর উল্টো, তাই একটিকে ভুল হতেই হতো।

   **পরীক্ষার জন্য মনে রাখুন**

   - Query-র output-ও table, তাই একটি query-র result আরেকটি query-র ভেতরে (subquery) ব্যবহার করা যায়।
   - Relational algebra **procedural** (ধাপ বলতে হয়); SQL ও relational calculus **non-procedural**।
   - SQL IBM-এ তৈরি, প্রথম নাম ছিল SEQUEL। ANSI standard হয় 1986 সালে।
   - অপশনে দুটি উল্টো কথা থাকলে আগে ওই দুটি পরীক্ষা করুন।

   </blockquote>
   </details>

37. **We can create a “View” of a relation using the “create view_name” command in SQL analyze the following information about view and find which option is correct-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 988]*  
   a) View is not visible to user  
   b) It is not a virtual table  
   c) It is not a part of the logical model  
   d) View cannot be updated

   answer: c — It is not a part of the logical model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) It is not a part of the logical model।** View আসল table নয়, আসল table-এর ওপর বসানো একটি "দেখার জানালা"। তাই এটি database-এর মূল নকশার অংশ নয়।

   **আগে বেসিকটা বুঝি**

   - **Logical model** = database-এর মূল নকশা, অর্থাৎ যে আসল table-গুলোতে (base table) data সত্যিই জমা থাকে।
   - **View** = নাম দিয়ে save করে রাখা একটি `SELECT` query। দেখতে table-এর মতো, কিন্তু সাধারণ view-এর নিজের কোনো data নেই। এজন্য একে **virtual table** বলে।

   ```sql
   CREATE VIEW cse_student AS
   SELECT id, name FROM student WHERE dept = 'CSE';

   SELECT * FROM cse_student;   -- table-এর মতোই ব্যবহার
   ```

   ![বামে logical model-এর student table, ডানে তা থেকে SELECT দিয়ে তৈরি cse_student view, যার নিজের data নেই](images/database-view-virtual-table-0037.svg)
   *বামের table-এ data জমা, ডানের view শুধু তার একটি অংশ দেখায়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `cse_student` লিখলে database ভেতরে সেই save করা `SELECT`-টি `student` table-এর ওপর চালায়।
   - ধাপ ২: অর্থাৎ data আছে `student`-এ। View আলাদা কোনো আসল table নয়।
   - ধাপ ৩: পাঠ্যবইয়ে view-এর সংজ্ঞাও এমন: যে relation logical model-এর অংশ নয়, কিন্তু user-কে virtual relation হিসেবে দেখানো হয়, সেটাই view। তাই (c) ঠিক।

   (প্রশ্নে "create view_name" ছাপা হয়েছে, আসল command `CREATE VIEW view_name AS ...`।)

   **বাকি অপশনগুলো কেন ভুল**

   - (a) User-কে দেখানোর জন্যই view বানানো হয়, তাই "not visible" ভুল।
   - (b) View একটি virtual table-ই, তাই "not a virtual table" ভুল।
   - (d) একটি table-এর ওপর সরল view সাধারণত update করা যায়, আর পরিবর্তনটা হয় আসল table-এ। `GROUP BY`, `DISTINCT` বা aggregate function থাকলে সাধারণত যায় না। তাই "cannot be updated" কথাটা সবক্ষেত্রে ঠিক নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - View-এ জমা থাকে শুধু query (definition), data নয়।
   - সুবিধা: গোপন column লুকানো (security) আর লম্বা query-কে ছোট নামে ডাকা।
   - **Materialized view** ব্যতিক্রম: এটি result জমা রাখে, তাই মাঝে মাঝে refresh করতে হয়।
   - `DROP VIEW` দিলে শুধু view যায়, আসল table ঠিক থাকে।
   - `WITH CHECK OPTION` দিলে view-এর শর্ত না মানা row view দিয়ে ঢোকানো যায় না।

   </blockquote>
   </details>

38. **Look at the following "stuff" table. What should be the query to get output like "Riaz (CSE)" from the stuff table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 989]*
   | stuff_name | stuff_dept | City |
   |---|---|---|
   | Riaz | CSE | Dhaka |
   | Toha | EEE | Rajshahi |

   (a) `select stuff_name || '(' || stuff_dept || ')' FROM stuff where city = 'Dhaka'`  
   (b) `select stuff_name '(' || stuff_dept || ')' FROM stuff where city = 'Dhaka'`  
   (c) `select stuff_name || '(' || stuff_dept ')' || FROM stuff where city = 'Dhaka'`  
   (d) `select stuff_name || '(' || stuff_dept || ')' FROM stuff where city = 'Rajshahi'`

   answer: a — `select stuff_name || '(' || stuff_dept || ')' FROM stuff where city = 'Dhaka'`  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a)।** শুধু এই query-তেই চারটি টুকরো `||` দিয়ে ঠিকমতো জোড়া এবং শহর Dhaka, যেখানে Riaz থাকেন।

   **আগে বেসিকটা বুঝি**

   `stuff` table-এ নাম আর বিভাগ দুটি আলাদা column-এ আছে। আমরা দেখাতে চাই একসঙ্গে, মাঝে bracket দিয়ে। Text জোড়া দেওয়ার এই কাজের নাম **concatenation**, আর standard SQL-এ এর operator `||`।

   নিয়ম একটাই: পাশাপাশি **প্রতি দুটি টুকরোর মাঝে** একটি করে `||` থাকবে, শুরুতে বা শেষে নয়।

   ![stuff_name, '(', stuff_dept, ')' চারটি টুকরোর মাঝে তিনটি || বসে Riaz(CSE) তৈরি](images/database-string-concatenation-0038.svg)
   *নীল টুকরো আসে column থেকে, হলুদ bracket আমরা নিজে লিখে দিই।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১, কোন row: Riaz-এর City হলো Dhaka। তাই `where city = 'Dhaka'` চাই। এতে (d) বাদ।
   - ধাপ ২, কয়টি `||`: টুকরো 4টি, তাই মাঝে 3টি `||` লাগবে, ঠিক জায়গায়। (b)-তে আছে মাত্র 2টি, আর (c)-তে একটি ভুল জায়গায়।
   - ধাপ ৩: (a) চালালে হয় `'Riaz' || '(' || 'CSE' || ')'` = `Riaz(CSE)`।

   প্রশ্নে "Riaz (CSE)" লেখায় একটি space আছে। হুবহু সেটি পেতে `'('`-এর বদলে `' ('` লিখতে হতো। তবু অপশনগুলোর মধ্যে (a)-ই ঠিক।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `stuff_name` আর `'('`-এর মাঝে `||` নেই, তাই লেখার নিয়ম ভাঙে ও error আসে।
   - (c) `stuff_dept` আর `')'`-এর মাঝে `||` নেই, আবার `FROM`-এর ঠিক আগে একটি ঝুলন্ত `||` আছে। এটিও syntax error।
   - (d) লেখার নিয়ম ঠিক আছে, query চলবেও। কিন্তু Rajshahi-র row Toha-র, তাই আসে `Toha(EEE)`।

   **পরীক্ষার জন্য মনে রাখুন**

   - `||` চলে Oracle, PostgreSQL ও standard SQL-এ।
   - MySQL-এ লিখুন `CONCAT(stuff_name, '(', stuff_dept, ')')`। সেখানে `||` সাধারণত OR বোঝায়।
   - SQL Server-এ `+` বা `CONCAT()`।
   - Oracle-এর বহু version-এ `CONCAT()` মাত্র দুটি মান নেয়, তাই বেশি টুকরোয় `||` সুবিধার।
   - তুলনায় একটি `=`, text-এ single quote।

   </blockquote>
   </details>

39. **What is the advantage of using ‘case’ while doing the update operation?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 150 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 966], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 968]*  
   a) No proper sequence is required to maintain.  
   b) It is much easier to write code with ‘case’ keyword.  
   c) Update with ‘case’ provides significant time improvement.  
   d) None of these above.

   answer: a — No proper sequence is required to maintain.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) No proper sequence is required to maintain।** `CASE` দিলে সব শর্ত এক `UPDATE`-এই থাকে, তাই কোন update আগে আর কোনটা পরে চালাব, সেই চিন্তা থাকে না।

   **আগে বেসিকটা বুঝি**

   - `UPDATE` = table-এ থাকা মান বদলানো।
   - `CASE` = SQL-এর "যদি এমন হয় তাহলে এটা, নইলে ওটা"।
   - **Sequence** = কাজের ক্রম, কোনটা আগে কোনটা পরে।

   ধরুন নিয়ম হলো: salary 100000-এর বেশি হলে 3% বাড়বে, আর 100000 বা কম হলে 5% বাড়বে। অর্থাৎ প্রত্যেকের বাড়বে **একবার**।

   **এবার প্রশ্নটা সমাধান করি**

   `CASE` ছাড়া দুটি আলাদা `UPDATE` লাগে। ধরুন ভুল ক্রমে চালালাম: আগে 5%-এরটা, পরে 3%-এরটা। একজনের salary 99000:

   | ধাপ | শর্ত | হিসাব | নতুন salary |
   |---|---|---|---|
   | ১ম `UPDATE` | 99000 <= 100000, সত্য | 99000 × 1.05 | 103950 |
   | ২য় `UPDATE` | 103950 > 100000, সত্য | 103950 × 1.03 | 107068.50 |

   একজনেরই দুবার বাড়ল, যা ভুল! ঠিক ফল পেতে আগে 3%-এর `UPDATE` চালাতে হতো। অর্থাৎ ক্রম মানতেই হয়।

   `CASE` দিয়ে এক statement-এ:

   ```sql
   UPDATE instructor
   SET salary = CASE
                  WHEN salary <= 100000 THEN salary * 1.05
                  ELSE salary * 1.03
                END;
   ```

   এখানে প্রতিটি row পুরোনো salary দিয়ে একবারই পরীক্ষা হয়। 99000 হয় 103950, ব্যস। ক্রমের ঝামেলাই নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `CASE` লেখা বরং একটু লম্বা, তাই "much easier" এর মূল সুবিধা নয়।
   - (c) এক statement-এ কিছুটা সময় বাঁচতে পারে, কিন্তু পাঠ্যবইয়ের এই উদাহরণে আসল লাভ হলো ফল ঠিক থাকা, গতি নয়।
   - (d) (a) ঠিক, তাই None হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - গঠন: `CASE WHEN শর্ত THEN মান ... ELSE মান END`।
   - উপর থেকে নিচে দেখে, **প্রথম** যে `WHEN` সত্য হয় সেটির মানই নেয়।
   - কোনো `WHEN` না মিললে আর `ELSE` না থাকলে ফল `NULL`।
   - `CASE` শুধু `UPDATE`-এ নয়, `SELECT` ও `ORDER BY`-তেও চলে।

   </blockquote>
   </details>

40. **What is the maximum length of the “varchar” in the database?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 952], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 985]*  
   a) 35000  
   b) 100  
   c) 65535  
   d) 255

   answer: c — 65535  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 65535।** MySQL-এ `VARCHAR` column-এর দৈর্ঘ্য সর্বোচ্চ 65535 পর্যন্ত লেখা যায়।

   **আগে বেসিকটা বুঝি**

   **VARCHAR** = variable character, অর্থাৎ যে লেখার দৈর্ঘ্য কম-বেশি হতে পারে। `name VARCHAR(50)` মানে নামটি সর্বোচ্চ 50 অক্ষর। "Rina" লিখলে 50 অক্ষরের জায়গা নেয় না, শুধু 4 অক্ষরের জায়গা নেয়, সঙ্গে "লেখাটা কত বড়" মনে রাখতে বাড়তি 1 বা 2 byte।

   তুলনায় `CHAR(50)` সবসময় 50 অক্ষরের জায়গা ধরে রাখে।

   (প্রশ্নে কোন database তা বলা নেই। সংখ্যাগুলো MySQL-এর সঙ্গে মেলে। অন্য database-এ সীমা আলাদা।)

   **মনে রাখার সহজ উপায়**

   65535 সংখ্যাটি এলোমেলো নয়:

   - লেখার দৈর্ঘ্য মনে রাখতে MySQL সর্বোচ্চ 2 byte ব্যবহার করে।
   - 1 byte = 8 bit, তাই 2 byte = 16 bit।
   - 16 bit-এ সবচেয়ে বড় সংখ্যা:

   $$2^{16} - 1 = 65536 - 1 = 65535$$

   একইভাবে 1 byte-এ সবচেয়ে বড় সংখ্যা $2^{8} - 1 = 255$, যা `CHAR`-এর সীমা।

   বাস্তবে একটু কম পাওয়া যায়। কারণ MySQL-এ পুরো একটি row-এর সীমাও 65535 **byte**, আর সেটা সব column মিলে ভাগ করে নেয়। বাংলা অক্ষরের মতো অক্ষর একাধিক byte নেয় বলে অক্ষরের সংখ্যা আরও কমে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 35000 কোনো পরিচিত সীমা নয়।
   - (b) 100 অনেকে column বানানোর সময় বেছে নেয়, কিন্তু এটি সর্বোচ্চ নয়।
   - (d) 255 হলো MySQL-এর `CHAR`-এর সর্বোচ্চ। খুব পুরোনো MySQL-এ (5.0.3-এর আগে) `VARCHAR`-ও 255 পর্যন্ত ছিল, তাই এটি বড় ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   | Type | সর্বোচ্চ |
   |---|---|
   | `CHAR` (MySQL) | 255 অক্ষর |
   | `VARCHAR` (MySQL) | 65535 (row-এর সীমার মধ্যে) |
   | `VARCHAR2` (Oracle) | 4000 byte, extended setting-এ 32767 byte |
   | `VARCHAR(n)` (SQL Server) | 8000 byte, `VARCHAR(MAX)`-এ 2 GB |

   - `VARCHAR`-এ মান 255 byte পর্যন্ত হলে দৈর্ঘ্যের জন্য 1 byte, তার বেশি হতে পারলে 2 byte লাগে।
   - দৈর্ঘ্য সবার সমান হলে `CHAR`, কম-বেশি হলে `VARCHAR`।

   </blockquote>
   </details>

41. **Which is not the steps of SQL Query processing?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 163 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 986]*  
   a) Parsing  
   b) Translation  
   c) Optimization  
   d) None

   answer: d — None  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) None।** Parsing, translation ও optimization তিনটিই SQL query processing-এর সত্যিকারের ধাপ। তাই "ধাপ নয়" এমন কিছু এখানে নেই।

   **আগে বেসিকটা বুঝি**

   আপনি একটি SQL query লিখলেন। Database সেটি পড়ে result দেখানো পর্যন্ত ভেতরে যা যা করে, তার নাম **query processing**। একজন রাঁধুনির মতো: আগে order-টা পড়ে বোঝেন, তারপর সবচেয়ে সহজ উপায় ভাবেন, শেষে রান্না করেন।

   ![SQL query প্রথমে parser/translator-এ যায়, তারপর optimizer (catalog দেখে), তারপর execution engine data পড়ে result দেয়](images/database-sql-query-processing-steps.webp)
   *উপর থেকে query-টি কোন কোন ঘর পার হয় দেখুন। (ছবি: GeeksforGeeks)*

   **এবার প্রশ্নটা সমাধান করি**

   `SELECT name FROM student WHERE id = 5;` দিয়ে ধাপগুলো দেখি:

   - ধাপ ১, **Parsing:** লেখার নিয়ম (syntax) ঠিক আছে কি না দেখে। `FROM`-এর জায়গায় `FORM` লিখলে এখানেই ধরা পড়ে। `student` table সত্যিই আছে কি না, তাও যাচাই করে।
   - ধাপ ২, **Translation:** query-কে database নিজের ভেতরের রূপে বদলায়, সাধারণত relational algebra-তে (table নিয়ে হিসাব করার গাণিতিক ভাষা)।
   - ধাপ ৩, **Optimization:** একই result অনেক পথে আসতে পারে, যেমন পুরো table পড়া বা index ব্যবহার করা। সবচেয়ে কম খরচের পথটি বাছে।
   - ধাপ ৪, **Evaluation:** বাছাই করা পথে query চালিয়ে result দেয়।

   (a), (b), (c) তিনটিই তালিকায় আছে, তাই উত্তর None।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Parsing একটি আসল ধাপ: syntax ও নাম যাচাই।
   - (b) Translation একটি আসল ধাপ: ভেতরের রূপে বদলানো। অনেক বইয়ে parsing-এর সঙ্গে একসঙ্গে লেখা থাকে।
   - (c) Optimization একটি আসল ধাপ: সস্তা পথ বাছা।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: Parsing ও translation, তারপর Optimization, তারপর Evaluation (execution)।
   - Optimizer যা দেয় তার নাম **query evaluation plan** বা execution plan।
   - খরচ মাপতে সবচেয়ে বেশি গুরুত্ব পায় **disk access**, মানে disk থেকে কতবার পড়তে হলো।
   - Table কত বড়, এমন তথ্য optimizer পায় database-এর **catalog** থেকে।

   </blockquote>
   </details>

42. **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 124]*  
   A) BETWEEN  
   B) ANY  
   C) IN  
   D) COMPARE

   answer: B — ANY  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) ANY।** `ANY` তুলনার চিহ্নের (`>`, `<`, `=`) সঙ্গে বসে একটি মানকে অনেকগুলো মানের সঙ্গে তুলনা করে।

   **আগে বেসিকটা বুঝি**

   সাধারণ তুলনায় দুই পাশে একটি করে মান থাকে: `salary > 40000`। কিন্তু ডান পাশে যদি একগাদা মান থাকে? যেমন HR-এর সবার salary: 30, 40, 50 (হাজার)। তখন বলতে হয় কার সঙ্গে তুলনা করব:

   - `ANY` = অন্তত **একজনের** সঙ্গে তুলনা সত্য হলেই চলবে
   - `ALL` = **সবার** সঙ্গে তুলনা সত্য হতে হবে

   ![সংখ্যারেখায় HR-এর salary 30, 40, 50; > ANY হলে 30-এর বেশি, > ALL হলে 50-এর বেশি](images/database-any-vs-all-0042.svg)
   *সবুজ অংশ ANY, নীল অংশ ALL।*

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT name FROM employee
   WHERE salary > ANY (SELECT salary FROM employee WHERE dept = 'HR');
   ```

   - ধাপ ১: ভেতরের query দেয় 30, 40, 50।
   - ধাপ ২: কারও salary 35 হলে 35 > 30 সত্য, তাই সে আসবে। `ANY`-র জন্য একটিই যথেষ্ট।
   - ধাপ ৩: কারও salary 28 হলে কোনো তুলনাই সত্য নয়, তাই সে বাদ।

   Oracle-এর documentation-এ comparison condition-এর তালিকায় `=`, `<>`, `>`, `<`, `>=`, `<=`-এর সঙ্গে `ANY`, `SOME`, `ALL` আছে। তাই প্রশ্নের উত্তর `ANY`।

   সত্যি বলতে প্রশ্নটি একটু অস্পষ্ট, কারণ `BETWEEN` ও `IN`-ও এক অর্থে মান মেলায়। তবে এগুলোকে আলাদা ধরনের condition হিসেবে ধরা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `BETWEEN` দেখে মানটি একটি সীমার ভেতরে কি না: range condition।
   - (C) `IN` দেখে মানটি তালিকায় আছে কি না: membership condition।
   - (D) `COMPARE` নামে SQL-এ তুলনার কোনো operator নেই। প্রশ্নের "তুলনা" শব্দের সঙ্গে মিলিয়ে রাখা ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - `> ANY` = সবচেয়ে **ছোটটির** চেয়ে বড়; `> ALL` = সবচেয়ে **বড়টির** চেয়ে বড়।
   - `= ANY` মানে `IN`; `<> ALL` মানে `NOT IN`।
   - `ANY` ও `SOME` একই।
   - `BETWEEN 18 AND 30`-এ 18 ও 30 দুটোই ধরা হয়।

   </blockquote>
   </details>

43. **Which one is the Data Control Language (DCL) in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 988], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 366]*  
   a) Insert  
   b) Create  
   c) Drop  
   d) Grant

   answer: d — Grant  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Grant।** `GRANT` user-কে অনুমতি দেয়, আর অনুমতি নিয়ন্ত্রণের command-ই DCL।

   **আগে বেসিকটা বুঝি**

   **DCL** = Data Control Language। এখানে "control" মানে কে কী করতে পারবে, তার নিয়ন্ত্রণ। অফিসের চাবির কথা ভাবুন: কাকে কোন ঘরের চাবি দেবেন, আর কার চাবি ফেরত নেবেন। ঘরে কী জিনিস আছে, সেটা DCL-এর বিষয় নয়।

   Database-এ এই চাবির নাম **privilege**, মানে কোনো table-এ নির্দিষ্ট কাজ করার অধিকার।

   **এবার প্রশ্নটা সমাধান করি**

   DCL-এ মূলত দুটি command:

   ```sql
   GRANT SELECT, INSERT ON student TO rahim;   -- অধিকার দিলাম
   REVOKE INSERT ON student FROM rahim;        -- একটি ফেরত নিলাম
   ```

   - প্রথমটির পর rahim `student` table পড়তে ও row যোগ করতে পারে।
   - দ্বিতীয়টির পর শুধু পড়তে পারে।

   অপশনে `GRANT` আছে, তাই উত্তর (d)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Insert table-এ নতুন row যোগ করে: DML (Data Manipulation Language)।
   - (b) Create নতুন table বা object বানায়: DDL (Data Definition Language)।
   - (c) Drop table বা object সরিয়ে দেয়: এটিও DDL।

   **পরীক্ষার জন্য মনে রাখুন**

   | দল | কী নিয়ে কাজ | Command |
   |---|---|---|
   | DDL | গঠন | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` |
   | DML | row-এর data | `INSERT`, `UPDATE`, `DELETE` |
   | DQL | data পড়া | `SELECT` |
   | DCL | অনুমতি | `GRANT`, `REVOKE` |
   | TCL | transaction | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

   - D**C**L = Control (অনুমতি), **T**CL = Transaction Control। নাম দুটি কাছাকাছি, গুলিয়ে ফেলবেন না।
   - `WITH GRANT OPTION` দিলে যিনি অনুমতি পেলেন, তিনি অন্যকেও সেটা দিতে পারেন।
   - Oracle-এর documentation `GRANT` ও `REVOKE`-কে DDL-এর তালিকায় রাখে, কিন্তু পরীক্ষায় এগুলো DCL।

   </blockquote>
   </details>

44. **Which one is database language?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 219 (ET: N/A)]*  
   A) DDL  
   B) DML  
   C) Both A & B  
   D) None

   answer: C — Both A & B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Both A & B।** Database-এর গঠন বানানোর ভাষা DDL, আর data নিয়ে কাজ করার ভাষা DML। দুটোই database language।

   **আগে বেসিকটা বুঝি**

   **Database language** হলো সেই ভাষা, যা দিয়ে আমরা **DBMS**-কে (database চালানোর software, যেমন MySQL) নির্দেশ দিই। একটি database-এ দুই ধরনের নির্দেশ লাগে:

   - "এমন একটি table বানাও" = গঠন ঠিক করা = **DDL** (Data Definition Language)
   - "এই table-এ এই data ঢোকাও, বদলাও বা দেখাও" = data নিয়ে কাজ = **DML** (Data Manipulation Language)

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   CREATE TABLE student (id INT, name VARCHAR(50));  -- DDL
   INSERT INTO student VALUES (1, 'Riaz');           -- DML
   ```

   - ধাপ ১: প্রথম লাইন ছাড়া data রাখার জায়গাই নেই, তাই DDL লাগবে।
   - ধাপ ২: দ্বিতীয় লাইন ছাড়া table খালি পড়ে থাকবে, তাই DML-ও লাগবে।
   - ধাপ ৩: দুটোই database-কে দেওয়া নির্দেশ, তাই উত্তর "Both"।

   বাস্তবে এরা দুটি আলাদা ভাষা নয়, SQL নামের একটি ভাষারই দুটি অংশ। SQL-এ আরও কয়েকটি অংশ আছে:

   ![SQL command-এর পাঁচ দল: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT), DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *একটি SQL-এর নিচে পাঁচটি দল, DDL ও DML তার দুটি। (ছবি: GeeksforGeeks)*

   **বাকি অপশনগুলো কেন ভুল**

   - (A) শুধু DDL বললে DML বাদ পড়ে, উত্তর অর্ধেক থেকে যায়।
   - (B) শুধু DML বললে DDL বাদ পড়ে।
   - (D) None নয়, কারণ দুটোই database language।

   **পরীক্ষার জন্য মনে রাখুন**

   - DML দুই রকম: **procedural** (কী চাই ও কীভাবে আনব দুটোই বলতে হয়) ও **declarative** (শুধু কী চাই বলতে হয়, যেমন SQL)।
   - DDL-এর তথ্য, মানে table ও column-এর সংজ্ঞা, জমা থাকে **data dictionary**-তে। এই তথ্যকে **metadata** বলে।
   - DCL অনুমতি দেয়-নেয়: `GRANT`, `REVOKE`। TCL transaction সামলায়: `COMMIT`, `ROLLBACK`, `SAVEPOINT`।
   - Oracle ও MySQL-এ DDL সঙ্গে সঙ্গে পাকা হয়ে যায়। DML transaction-এর ভেতরে থাকলে `COMMIT`-এর আগে ফেরানো যায়।

   </blockquote>
   </details>

45. **Which one is design language?** *[BREB 2019 NPU PreliAna 345]*  
   (a) DDL  
   (b) DML  
   (c) Both a & b  
   (d) None

   answer: a — DDL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) DDL।** Database-এর নকশা বা গঠন বানানোর ভাষা হলো DDL।

   **আগে বেসিকটা বুঝি**

   একটি table-এর দুটি দিক থাকে:

   - **গঠন (design):** table-এর নাম কী, কোন কোন column আছে, কোন column-এ সংখ্যা আর কোনটিতে লেখা বসবে। এই পুরো নকশার নাম **schema**।
   - **Data:** সেই নকশার ভেতরে বসানো আসল তথ্য, যেমন `1, Rina`।

   একটি বাড়ির কথা ভাবুন। দেয়াল আর ঘর বানানো এক কাজ, ঘরে আসবাব রাখা আরেক কাজ। SQL-এও তাই দুই ধরনের command আছে:

   - **DDL** = Data **Definition** Language। গঠন ঠিক করে (বাড়ি বানানো)।
   - **DML** = Data **Manipulation** Language। ভেতরের data বদলায় (আসবাব রাখা, সরানো)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "design language", মানে যে ভাষা দিয়ে নকশা করা হয়।
   - ধাপ ২: নিচের তিনটি command-ই নকশার কাজ করে, আর তিনটিই DDL:

   ```sql
   CREATE TABLE student (id INT, name VARCHAR(50));  -- নতুন table
   ALTER TABLE student ADD email VARCHAR(100);       -- নতুন column
   DROP TABLE student;                               -- table তুলে দেওয়া
   ```

   - ধাপ ৩: "Definition" মানে গঠন বলে দেওয়া। তাই design language = DDL।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) DML-এর `INSERT`, `UPDATE`, `DELETE` শুধু row নিয়ে কাজ করে। এতে table-এর নকশা বদলায় না।
   - (c) DML নকশার কাজ করে না, তাই "দুটোই" বলা যায় না।
   - (d) সঠিক উত্তর (a)-তে আছে, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ভাষা | কী নিয়ে কাজ | Command |
   |---|---|---|
   | DDL | গঠন (schema) | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` |
   | DML | data (row) | `INSERT`, `UPDATE`, `DELETE` |
   | DCL | অনুমতি | `GRANT`, `REVOKE` |
   | TCL | transaction | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

   - Oracle ও MySQL-এ DDL চালালে নিজে থেকেই `COMMIT` হয়ে যায়, তাই `ROLLBACK` দিয়ে ফেরানো যায় না।
   - DML-এর বদল `COMMIT` করার আগে পর্যন্ত ফেরানো যায়।

   </blockquote>
   </details>

46. **The result of a SQL SELECT statement is a ________.** *[Combined Bank Assistant Maintenance Engineer 2019 NPU PreliAna 347]*  
   (a) file  
   (b) report  
   (c) table  
   (d) form

   answer: c — table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) table।** `SELECT` চালালে যা ফেরত আসে, সেটিও row আর column দিয়ে সাজানো একটি table।

   **আগে বেসিকটা বুঝি**

   `SELECT` হলো database থেকে data চেয়ে আনার command। Relational database-এ সব data থাকে **table**-এ, মানে row (আড়াআড়ি লাইন) আর column (খাড়া ঘর) দিয়ে সাজানো ছকে।

   `SELECT` এই table থেকে কিছু row আর column বেছে আনে। বেছে আনা জিনিসটাও আবার একটি ছক। এর নাম **result set** বা result table। এটি সাময়িক, নিজে থেকে কোথাও জমা থাকে না।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন `student` table-এ এই তিনটি row আছে:

   | id | name | dept |
   |---|---|---|
   | 1 | Rina | CSE |
   | 2 | Karim | EEE |
   | 3 | Mitu | CSE |

   - ধাপ ১: চালালাম `SELECT name FROM student WHERE dept = 'CSE';`
   - ধাপ ২: ফেরত এল এটি:

   | name |
   |---|
   | Rina |
   | Mitu |

   - ধাপ ৩: এতে 1টি column আর 2টি row আছে, অর্থাৎ এটি নিজেই একটি **table**।

   এমনকি `SELECT COUNT(*) FROM student` দিলে শুধু 3 দেখা যায়, সেটিও আসলে 1 row আর 1 column-এর table।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) file: disk-এ data কোন file-এ থাকবে, সেটা DBMS সামলায়। Query-র ফল file হিসেবে আসে না।
   - (b) report: result-কে সুন্দর করে সাজিয়ে ছাপানোর জিনিস। MS Access-এর মতো tool এটি বানায়।
   - (d) form: data দেখা বা লেখার পর্দা। এটিও আলাদা tool-এর কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Input এক বা একাধিক table হতে পারে, output সব সময় **একটি** table।
   - Output-ও table বলে এক query-র ভেতরে আরেক query বসানো যায়। এর নাম **subquery**।
   - Table থেকে table পাওয়ার এই গুণের নাম **closure property**।
   - SQL non-procedural ভাষা: আপনি বলেন **কী** চান, **কীভাবে** আনতে হবে তা DBMS ঠিক করে।

   </blockquote>
   </details>

47. **All of the following logical connectives are included in SQL except—** *[Combined Bank Senior Officer (IT/ICT) 2019 NPU PreliAna 347], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1030]*  
   (a) AND  
   (b) OR  
   (c) NOR  
   (d) NOT

   answer: c — NOR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) NOR।** SQL-এ শর্ত জোড়ার শব্দ তিনটি: `AND`, `OR` আর `NOT`। `NOR` বলে কিছু নেই।

   **আগে বেসিকটা বুঝি**

   `WHERE` দিয়ে আমরা শর্ত দিই, কোন row চাই। অনেক সময় একটি শর্তে হয় না, একাধিক শর্ত জুড়তে হয়। যে শব্দ দিয়ে শর্ত জোড়া হয় বা উল্টে দেওয়া হয়, তার নাম **logical connective**।

   | Connective | কখন সত্য | উদাহরণ |
   |---|---|---|
   | `AND` | দুটি শর্তই সত্য হলে | `city = 'Dhaka' AND dept = 'CSE'` |
   | `OR` | অন্তত একটি সত্য হলে | `city = 'Dhaka' OR city = 'Khulna'` |
   | `NOT` | শর্তটি মিথ্যা হলে (উল্টে দেয়) | `NOT city = 'Dhaka'` |

   প্রশ্নে "**except**" আছে, মানে যেটি SQL-এ **নেই** সেটি খুঁজতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `AND`, `OR`, `NOT` উপরের table-এই আছে, তিনটিই SQL-এর।
   - ধাপ ২: NOR মানে "এটাও না, ওটাও না"। এটি digital circuit-এর একটি gate-এর নাম, SQL-এর শব্দ নয়।
   - ধাপ ৩: SQL-এ NOR-এর কাজ দরকার হলে `NOT` আর `OR` মিলিয়ে লিখতে হয়:

   ```sql
   SELECT * FROM student
   WHERE NOT (city = 'Dhaka' OR dept = 'CSE');
   ```

   এই query দেয় তাদের, যারা Dhaka-রও নয়, CSE-রও নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `AND` SQL-এ আছে, দুটি শর্তই মানতে হবে বোঝায়।
   - (b) `OR` SQL-এ আছে, যেকোনো একটি মানলেই চলে।
   - (d) `NOT` SQL-এ আছে, শর্ত উল্টে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - আগে কোনটা হিসাব হয়: `NOT`, তারপর `AND`, শেষে `OR`। সন্দেহ থাকলে bracket দিন।
   - SQL-এ সত্য-মিথ্যা ছাড়াও তৃতীয় একটি মান আছে: **UNKNOWN**। `NULL` (অজানা মান)-এর সঙ্গে তুলনা করলে এটি আসে।
   - `TRUE OR UNKNOWN` = TRUE, `FALSE AND UNKNOWN` = FALSE, `NOT UNKNOWN` = UNKNOWN।
   - `WHERE` শুধু TRUE হওয়া row রাখে, UNKNOWN হলে row বাদ।

   </blockquote>
   </details>

48. **In SQL, the ________ command is used to recompile a view.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 216 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 349]*  
   A) COMPILE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

   answer: C — ALTER VIEW  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) ALTER VIEW।** Oracle-এ `ALTER VIEW ... COMPILE` লিখে একটি view আবার compile করা হয়।

   **আগে বেসিকটা বুঝি**

   - **View** মানে নাম দিয়ে জমা রাখা একটি `SELECT` query। দেখতে table-এর মতো, কিন্তু নিজের কোনো data নেই। View খুললে query-টি চলে আর আসল table থেকে data আনে।
   - যে table থেকে data আসে, তার নাম **base table**।
   - **Compile** মানে জমা রাখা query-টি পরীক্ষা করে চালানোর উপযোগী করা: table আছে তো? column-এর নাম ঠিক আছে তো?

   Base table বদলে গেলে (যেমন column বদলানো হলে) Oracle view-টিকে **invalid** ধরে রাখতে পারে। তখন query-টি আবার পরীক্ষা করা দরকার। এই আবার পরীক্ষা করার নামই **recompile**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: View আগে থেকেই আছে, নতুন বানাচ্ছি না। আগে থেকে থাকা জিনিসের উপর কাজ করতে SQL-এ `ALTER` ব্যবহার হয়।
   - ধাপ ২: Oracle-এর লেখার নিয়ম:

   ```sql
   ALTER VIEW emp_view COMPILE;
   ```

   - ধাপ ৩: তাই শূন্যস্থানে বসবে **ALTER VIEW**। এতে ব্যবহারকারী view খোলার আগেই ভুল ধরা পড়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `COMPILE VIEW` নামে আলাদা command নেই। `COMPILE` শব্দটি `ALTER VIEW`-এর শেষে বসে, এখানেই ফাঁদ।
   - (B) `DEFINE VIEW` নামে SQL command নেই।
   - (D) `CREATE VIEW` নতুন view বানায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | কাজ | Command (Oracle) |
   |---|---|
   | View বানানো | `CREATE VIEW v AS SELECT ...` |
   | View-এর query বদলানো | `CREATE OR REPLACE VIEW v AS SELECT ...` |
   | Recompile করা | `ALTER VIEW v COMPILE` |
   | মুছে ফেলা | `DROP VIEW v` |

   - Oracle-এ `ALTER VIEW` দিয়ে view-এর query বদলানো যায় না। MySQL ও SQL Server-এ `ALTER VIEW v AS ...` দিয়ে query বদলানো যায়।
   - সাধারণ view শুধু query রাখে, **materialized view** data-ও রাখে।

   </blockquote>
   </details>

49. **In SQL, aggregate functions can be used in the select list or the ________ clause of a select statement or subquery. They cannot be used in a ________ clause.** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 232 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2019 NPU PreliAna 352], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1021]*  
   A) Where, having  
   B) Having, where  
   C) Group by, Having  
   D) Group by, Where

   answer: B — Having, where  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Having, where।** Aggregate function লেখা যায় `SELECT` list আর `HAVING`-এ, কিন্তু `WHERE`-এ লেখা যায় না।

   **আগে বেসিকটা বুঝি**

   - **Aggregate function** অনেক row নিয়ে একটি মান দেয়: `COUNT()` গোনে, `SUM()` যোগ করে, `AVG()` গড়, `MAX()` সবচেয়ে বড়, `MIN()` সবচেয়ে ছোট।
   - **Select list** মানে `SELECT`-এর পরে যা লেখা হয়, অর্থাৎ কী কী দেখাতে চাই।
   - `WHERE` একটি একটি **row** ছাঁকে।
   - `HAVING` ছাঁকে **group**, মানে `GROUP BY` দিয়ে বানানো দল।

   আসল কথাটা হলো, query যে ক্রমে লেখা হয় সেই ক্রমে চলে না:

   ![Query চলার ক্রম: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY; WHERE-এর সময় group নেই, HAVING-এর সময় আছে](images/database-query-order-where-having-0049.svg)
   *দেখুন, WHERE চলে GROUP BY-এর আগে আর HAVING চলে পরে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `COUNT(*)` বের করতে হলে আগে জানতে হবে কোন কোন row মিলে একটি দল।
   - ধাপ ২: `WHERE` যখন চলে তখনও দল তৈরি হয়নি, একটি একটি row দেখা হচ্ছে। তাই `WHERE COUNT(*) > 5` লিখলে error আসে। দ্বিতীয় শূন্যস্থান = **where**।
   - ধাপ ৩: `HAVING` যখন চলে তখন দল তৈরি, গোনা যায়। প্রথম শূন্যস্থান = **having**।

   ```sql
   SELECT dept, COUNT(*)
   FROM employee
   WHERE salary > 20000     -- একটি একটি row-এর শর্ত
   GROUP BY dept
   HAVING COUNT(*) > 5;     -- পুরো group-এর শর্ত
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (A) ঠিক উল্টো করে লেখা।
   - (C) `GROUP BY`-এ aggregate function বসে না, আর `HAVING`-এ বসে। দুটি শূন্যস্থানই ভুল।
   - (D) দ্বিতীয় শব্দ ঠিক, কিন্তু `GROUP BY`-এ লেখা হয় কোন column ধরে দল হবে, aggregate নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | `WHERE` | `HAVING` |
   |---|---|---|
   | ছাঁকে | row | group |
   | চলে | `GROUP BY`-এর আগে | `GROUP BY`-এর পরে |
   | Aggregate function | চলে না | চলে |

   - চলার ক্রম: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`।
   - `WHERE salary > (SELECT AVG(salary) FROM employee)` ঠিক আছে, কারণ এখানে `AVG` আছে আলাদা subquery-র select list-এ।
   - `SELECT`-এ aggregate ছাড়া যে column থাকে, সেটি সাধারণত `GROUP BY`-তেও থাকতে হয়।

   </blockquote>
   </details>

50. **To remove the duplicate rows from the result of an SQL Select statement, the---- qualifier specified include.** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2019 NPU PreliAna 350], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 366]*  
   A) only  
   B) distinct  
   C) unique  
   D) single

   answer: B — distinct  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) distinct।** `SELECT`-এর পরে `DISTINCT` লিখলে একই রকম row বারবার না এসে একবারই আসে।

   **আগে বেসিকটা বুঝি**

   - **Duplicate row** মানে result-এ হুবহু একই row একাধিকবার আসা।
   - **Qualifier** মানে এমন একটি বাড়তি শব্দ, যা মূল command-এর আচরণ একটু বদলে দেয়।

   ধরুন 5 জন customer আছে, 3 জন Dhaka-র আর 2 জন Khulna-র। শুধু জানতে চাই কোন কোন city থেকে customer আসে। তখন "Dhaka" তিনবার দেখার দরকার নেই।

   ![SELECT city দিলে 5টি row, SELECT DISTINCT city দিলে শুধু Dhaka ও Khulna](images/database-select-distinct-city-0050.svg)
   *বাঁয়ে সাধারণ SELECT, ডানে DISTINCT সহ।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `SELECT city FROM customer;` দেয় 5টি row, কারণ `SELECT` নিজে থেকে duplicate বাদ দেয় না।
   - ধাপ ২: `SELECT DISTINCT city FROM customer;` দেয় 2টি row: Dhaka, Khulna।
   - ধাপ ৩: তাই duplicate সরানোর qualifier হলো **DISTINCT**। এতে শুধু result বদলায়, আসল table-এর কিছু মোছে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `only` শব্দটি এই কাজের qualifier নয়।
   - (C) `UNIQUE` সাধারণত একটি constraint, মানে table বানানোর সময় দেওয়া নিয়ম: এই column-এ একই মান দুবার রাখা যাবে না। (Oracle-এ `SELECT UNIQUE` লেখাও চলে, তবে standard শব্দ `DISTINCT`।)
   - (D) `single` SQL-এর keyword নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `DISTINCT`-এর উল্টো হলো `ALL`। কিছু না লিখলে `ALL` ধরা হয়, মানে duplicate থাকে।
   - একাধিক column দিলে পুরো জোড়াটা মেলানো হয়: `SELECT DISTINCT city, dept`-এ city **ও** dept দুটোই এক হলে তবে duplicate।
   - `COUNT(DISTINCT city)` গোনে কয়টি আলাদা city আছে।
   - `UNION` duplicate বাদ দেয়, `UNION ALL` রেখে দেয়।
   - `DISTINCT` সব `NULL`-কে একটি মান ধরে।

   </blockquote>
   </details>

51. **The SQL statement that requires or reads data from the table is-** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 234 (ET: N/A)]*  
   A) Select  
   B) Read  
   C) Query  
   D) None of the above

   answer: A — Select  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Select।** Table থেকে data পড়ে আনার SQL statement হলো `SELECT`।

   **আগে বেসিকটা বুঝি**

   Table-এর data নিয়ে চারটি কাজ করা যায়, আর SQL-এ প্রতিটির নিজের statement আছে:

   | কাজ | Statement |
   |---|---|
   | Data পড়া | `SELECT` |
   | নতুন row ঢোকানো | `INSERT` |
   | পুরনো মান বদলানো | `UPDATE` |
   | row মোছা | `DELETE` |

   প্রশ্নের "reads data from the table" মানে প্রথম কাজটি। (প্রশ্নে "requires" ছাপা আছে, সম্ভবত "retrieves" হবে, মানে তুলে আনা।)

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT name, salary      -- কোন column চাই
   FROM employee            -- কোন table থেকে
   WHERE dept = 'IT';       -- কোন row চাই
   ```

   - ধাপ ১: এই statement শুধু IT-এর লোকদের নাম আর salary দেখায়।
   - ধাপ ২: Table-এর কোনো মান বদলায় না, শুধু পড়ে।
   - ধাপ ৩: তাই পড়ার statement হলো **SELECT**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Read: ইংরেজি অর্থে মিলে যায় বলে ফাঁদ, কিন্তু SQL-এ data আনতে `READ` লেখা হয় না।
   - (C) Query: database-এর কাছে করা প্রশ্ন বা অনুরোধের সাধারণ নাম। এটি statement-এর keyword নয়।
   - (D) (A) সঠিক, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - লেখার ক্রম: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`।
   - `SELECT *` মানে সব column।
   - `SELECT`-কে অনেক বই DML-এ রাখে, অনেকে আলাদা করে **DQL** (Data Query Language) বলে।
   - `SELECT`-এর ফল সব সময় একটি table।

   </blockquote>
   </details>

52. **Which of the following logical connectives is not included in SQL?** *[Combined Bank Senior Officer (IT) 2018 CMPCT 224 (ET: DU)]*  
   A) AND  
   B) OR  
   C) NOR  
   D) NOT

   answer: C — NOR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) NOR।** SQL-এর logical connective মোট তিনটি, `AND`, `OR`, `NOT`। `NOR` এই তালিকায় নেই।

   **আগে বেসিকটা বুঝি**

   **Logical connective** হলো এমন শব্দ যা দিয়ে একাধিক শর্ত জোড়া হয়, বা একটি শর্ত উল্টে দেওয়া হয়। এগুলো মূলত `WHERE` আর `HAVING`-এ লাগে।

   একজন student-এর কথা ধরি: city = Dhaka, dept = EEE। দেখি কোন শর্তে সে টেকে:

   | শর্ত | হিসাব | ফল |
   |---|---|---|
   | `city='Dhaka' AND dept='CSE'` | সত্য AND মিথ্যা | মিথ্যা |
   | `city='Dhaka' OR dept='CSE'` | সত্য OR মিথ্যা | সত্য |
   | `NOT dept='CSE'` | NOT মিথ্যা | সত্য |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চাইছে কোনটি SQL-এ **নেই** ("not included")।
   - ধাপ ২: `AND`, `OR`, `NOT` তিনটিই আছে, উপরের table-এ ব্যবহারও দেখলাম।
   - ধাপ ৩: NOR একটি logic gate-এর নাম, OR-এর ফল উল্টে দেয়। SQL-এ এই শব্দ নেই, তবে কাজটি এভাবে করা যায়:

   ```sql
   WHERE NOT (city = 'Dhaka' OR dept = 'CSE')
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `AND` আছে: সব শর্ত মানতে হবে।
   - (B) `OR` আছে: একটি মানলেই হয়।
   - (D) `NOT` আছে: শর্ত উল্টে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SQL-এ আছে `AND`, `OR`, `NOT`। NAND, NOR এগুলো gate-এর নাম।
   - হিসাবের ক্রম: `NOT` আগে, তারপর `AND`, শেষে `OR`।
   - `NOT (A OR B)` আর `NOT A AND NOT B` একই কথা (De Morgan-এর নিয়ম)।
   - `NULL`-এর সঙ্গে তুলনার ফল UNKNOWN, আর `WHERE` UNKNOWN row রাখে না।

   </blockquote>
   </details>

53. **What type of statement is the following?** *[Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1020]*
   ```sql
   CREATE TABLE employee (name varchar, id integer);
   ```

   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

   answer: b — DDL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DDL।** এই statement একটি নতুন table-এর গঠন বানায়, আর গঠনের কাজ করে DDL।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের statement-টি ভেঙে দেখি:

   | অংশ | মানে |
   |---|---|
   | `CREATE TABLE` | নতুন table বানাও |
   | `employee` | table-এর নাম |
   | `name varchar` | `name` নামে একটি column, তাতে লেখা বসবে (`varchar` = কম-বেশি লম্বা লেখা) |
   | `id integer` | `id` নামে একটি column, তাতে পূর্ণ সংখ্যা বসবে |

   খেয়াল করুন, কারও নাম বা id দেওয়া হয়নি। যেন একটি খালি ফর্ম ছাপানো হলো: ঘর আছে, কিন্তু কিছু লেখা নেই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: SQL statement-এর বড় দুটি দল। **DDL** (Data Definition Language) table-এর গঠন বানায় বা বদলায়। **DML** (Data Manipulation Language) ভেতরের row বদলায়।
   - ধাপ ২: আমাদের statement চলার পর table তৈরি হয়, কিন্তু row থাকে 0টি। তাই এটি গঠনের কাজ।
   - ধাপ ৩: গঠনের কাজ = **DDL**।

   তুলনা করুন, এটি হলে DML হতো, কারণ এখানে একটি row ঢুকছে:

   ```sql
   INSERT INTO employee VALUES ('Rina', 1);
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DML হলো `INSERT`, `UPDATE`, `DELETE`। এখানে কোনো row বদলায়নি।
   - (c) View হলো জমা রাখা `SELECT` query, যা table-এর মতো দেখায়। এটি statement-এর ধরন নয়, আর বানাতে লাগে `CREATE VIEW`।
   - (d) Integrity constraint হলো data ঠিক রাখার নিয়ম, যেমন `PRIMARY KEY`, `NOT NULL`, `CHECK`। এই statement-এ এমন কোনো নিয়ম লেখা নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - DDL: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`
   - DML: `INSERT`, `UPDATE`, `DELETE`
   - DQL: `SELECT`
   - DCL: `GRANT`, `REVOKE`
   - TCL: `COMMIT`, `ROLLBACK`, `SAVEPOINT`

   </blockquote>
   </details>

54. **The ________ clause is used to list the attributes desired in the result of a query.** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1020]*  
   A) Where  
   B) Select  
   C) From  
   D) Distinct

   answer: B — Select  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Select।** Result-এ কোন কোন column দেখতে চাই, তার তালিকা লেখা হয় `SELECT`-এর পরে।

   **আগে বেসিকটা বুঝি**

   - **Attribute** হলো column-এর আরেক নাম, যেমন `name`, `salary`।
   - **Clause** মানে query-র একটি অংশ। প্রতিটি clause একটি করে প্রশ্নের উত্তর দেয়:

   ```sql
   SELECT name, salary      -- কী দেখব? (column)
   FROM   employee          -- কোথা থেকে? (table)
   WHERE  salary > 30000;   -- কোনগুলো? (row)
   ```

   ![employee table থেকে SELECT name ও salary column বাছে, WHERE Karim-এর row বাদ দেয়, result-এ 2 column 2 row](images/database-select-from-where-parts-0054.svg)
   *সবুজ ঘের দেওয়া column দুটিই result-এ এসেছে, dept আসেনি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "list the attributes desired" মানে "কোন column গুলো চাই তার তালিকা"।
   - ধাপ ২: উপরের query-তে সেই তালিকা `name, salary`, আর তা বসেছে `SELECT`-এর ঠিক পরে।
   - ধাপ ৩: তাই clause-টি হলো **SELECT**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `WHERE` শর্ত দিয়ে **row** বাছে, column নয়।
   - (C) `FROM` বলে কোন table থেকে data আসবে।
   - (D) `DISTINCT` duplicate row বাদ দেয়। এটি `SELECT`-এর ভেতরের একটি বাড়তি শব্দ, আলাদা clause নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   Relational algebra হলো table নিয়ে হিসাবের গাণিতিক ভাষা। SQL-এর সঙ্গে তার মিল প্রায়ই আসে:

   | SQL clause | কাজ | Relational algebra |
   |---|---|---|
   | `SELECT` | column বাছা | projection $\pi$ |
   | `FROM` | table নেওয়া | Cartesian product $\times$ |
   | `WHERE` | row বাছা | selection $\sigma$ |

   - ফাঁদ: SQL-এর `SELECT` মানে algebra-র **projection**, আর SQL-এর `WHERE` মানে algebra-র **selection**।
   - `SELECT *` মানে সব attribute।

   </blockquote>
   </details>

55. **The result of a SQL SELECT statement is a ----** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023]*  
   A) Report  
   B) form  
   C) file  
   D) table

   answer: D — table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) table।** `SELECT` যা ফেরত দেয় তাতে row আর column থাকে, অর্থাৎ সেটি একটি table।

   **আগে বেসিকটা বুঝি**

   - **Table** (আরেক নাম relation) হলো row আর column-এর ছক।
   - **Statement** মানে database-কে দেওয়া একটি পূর্ণ নির্দেশ। `SELECT` statement বলে, "এই table থেকে এই তথ্যগুলো দাও।"
   - **Result set** হলো সেই নির্দেশের উত্তর।

   Relational database-এর একটি সুন্দর নিয়ম আছে: table দিলে table-ই ফেরত আসে। এর নাম **closure property**।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT name, salary FROM employee WHERE dept = 'IT';
   ```

   - ধাপ ১: `employee` table-এ হয়তো 10টি column আর 100টি row আছে।
   - ধাপ ২: Query বেছে নিল 2টি column (`name`, `salary`) আর শুধু IT-এর row গুলো।
   - ধাপ ৩: হাতে এল 2 column-এর ছোট একটি ছক, অর্থাৎ একটি **table**। কোনো row না মিললেও ফলটা table-ই থাকে, শুধু খালি।

   ফল যে table, তার প্রমাণ: এই result-কে আবার `FROM`-এর ভেতরে বসিয়ে নতুন query লেখা যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Report হলো result-কে শিরোনাম, মোট যোগফল ইত্যাদি দিয়ে সাজানো ছাপার কাগজ। আলাদা reporting tool তা বানায়।
   - (B) form হলো data লেখা বা দেখার পর্দা, যেমন MS Access-এর form।
   - (C) file হলো disk-এ data রাখার উপায়। Export না করলে query-র ফল file-এ যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `SELECT`-এর ফল = সাময়িক table (result set)।
   - `SELECT` query নাম দিয়ে জমা রাখলে হয় **view**।
   - ফলকে সত্যিকারের table হিসেবে রাখতে: `CREATE TABLE new_t AS SELECT ...`।
   - একটি মান ফেরত এলেও সেটি 1 row, 1 column-এর table।

   </blockquote>
   </details>

56. **In SQL, the ________ command is used to recompile a view.** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) COMPLTE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

   answer: C — ALTER VIEW  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) ALTER VIEW।** আগে থেকে থাকা view আবার compile করতে Oracle-এ `ALTER VIEW` লেখা হয়।

   **আগে বেসিকটা বুঝি**

   **View** হলো নাম দেওয়া একটি জমা `SELECT` query। যেমন অনেক column-এর `customer` table থেকে শুধু নাম আর phone দেখাতে একটি view বানানো যায়। View-এর নিজের data নেই, সে আসল table-এর উপর নির্ভর করে।

   সমস্যা হয় আসল table বদলালে। ধরুন কেউ `phone` column-টাই মুছে দিল। View-এর query তখন আর চলবে না। তাই Oracle-কে বলা হয়, "query-টি আবার পরীক্ষা করো।" এই কাজের নাম **recompile**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: SQL-এ তিনটি শব্দ সহজে মনে রাখুন: `CREATE` = নতুন বানাও, `ALTER` = যা আছে তার উপর কাজ করো, `DROP` = মুছে ফেলো।
   - ধাপ ২: Recompile হয় আগে থেকে থাকা view-এর উপর, তাই `ALTER`।
   - ধাপ ৩: পুরো command:

   ```sql
   ALTER VIEW customer_ro COMPILE;
   ```

   Query-তে এখনো ভুল থাকলে (মুছে ফেলা column চাইলে) error দেখায়, আর view **invalid** থেকে যায়। তখন query-টাই ঠিক করে `CREATE OR REPLACE VIEW` চালাতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) ছাপার ভুলে COMPLTE, হওয়ার কথা COMPILE। তবু `COMPILE VIEW` নামে command নেই, `COMPILE` বসে `ALTER VIEW`-এর শেষে।
   - (B) `DEFINE VIEW` SQL-এ নেই।
   - (D) `CREATE VIEW` নতুন view বানায়, পুরনোটি পরীক্ষা করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - বানানো: `CREATE VIEW`, recompile: `ALTER VIEW ... COMPILE`, মোছা: `DROP VIEW`।
   - Oracle-এ view-এর query বদলাতে `CREATE OR REPLACE VIEW` লাগে, `ALTER VIEW` দিয়ে হয় না।
   - View data রাখে না, শুধু query রাখে। **Materialized view** data-ও রাখে।
   - View দিয়ে কিছু column লুকিয়ে রাখা যায়, তাই এটি নিরাপত্তার কাজেও লাগে।

   </blockquote>
   </details>

57. **What is the full meaning of SQL?** *[BREB 2016 NPU PreliAna 346], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1038], [BREB Assistant General Manager (IT) 2016 CMPCT 253 (ET: N/A)]*  
   (a) Search and Query Language  
   (b) Simulation for Query Language  
   (c) Standard Query Language  
   (d) Structured Query Language

   answer: d — Structured Query Language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Structured Query Language।** SQL-এর S মানে Structured, Q মানে Query, L মানে Language।

   **আগে বেসিকটা বুঝি**

   SQL হলো relational database-এর সঙ্গে কথা বলার ভাষা। Relational database মানে যেখানে data table আকারে থাকে। নামের তিনটি অংশ:

   - **Structured** = গোছানো, নির্দিষ্ট নিয়মে সাজানো।
   - **Query** = প্রশ্ন, যেমন "কার salary 50000-এর বেশি?"
   - **Language** = ভাষা।

   শুধু প্রশ্ন নয়, SQL দিয়ে table বানানো, data ঢোকানো, বদলানো আর মোছাও যায়।

   **মনে রাখার সহজ উপায়**

   SQL-এর পুরনো নামটি মনে রাখলে উত্তর ভুলবেন না। 1974 সালে IBM-এর Donald Chamberlin ও Raymond Boyce ভাষাটির কথা প্রকাশ করেন। তখন নাম ছিল **SEQUEL**, পুরো রূপ **Structured** English Query Language। পরে নাম ছোট হয়ে SQL হয়। শুরু থেকেই S ছিল "Structured"।

   এর ভিত্তি E. F. Codd-এর relational model, যা তিনি 1970 সালে প্রকাশ করেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Search and Query Language: SQL দিয়ে খোঁজা যায় ঠিকই, কিন্তু নামের S মানে Search নয়।
   - (b) Simulation for Query Language: Simulation মানে নকল করে দেখা, SQL-এর সঙ্গে সম্পর্ক নেই।
   - (c) Standard Query Language: সবচেয়ে বড় ফাঁদ। SQL একটি standard ভাষা, এটা সত্য, কিন্তু নামের S মানে Standard নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | তথ্য |
   |---|---|
   | পুরনো নাম | SEQUEL (IBM) |
   | Relational model | E. F. Codd, 1970 |
   | ANSI standard | 1986 |
   | ISO standard | 1987 |

   - SQL **non-procedural** বা declarative ভাষা: কী চাই তা বলি, কীভাবে আনতে হবে তা বলি না।
   - **PL/SQL** হলো Oracle-এর Procedural Language extension, যাতে loop আর if-ও লেখা যায়।

   </blockquote>
   </details>

58. **You run a SELECT statement and multiple duplicate values are retrieved. What keyword can you use to retrieve only the non-duplicate data?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. DUPLICATE  
   b. SEPARATE  
   c. DISTINCT  
   d. INDEX

   answer: c — DISTINCT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) DISTINCT।** `SELECT`-এর পরে `DISTINCT` বসালে একই মান একবারের বেশি আসে না।

   **আগে বেসিকটা বুঝি**

   `SELECT` table-এর প্রতিটি row ধরে মান দেখায়। তাই একই মান table-এ অনেকবার থাকলে result-এও অনেকবার আসে। এই বারবার আসা মানই **duplicate**।

   ধরুন এক দোকানের `orders` table:

   | order_id | customer |
   |---|---|
   | 1 | Rahim |
   | 2 | Sumi |
   | 3 | Rahim |
   | 4 | Rahim |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `SELECT customer FROM orders;` দেয় Rahim, Sumi, Rahim, Rahim। মোট 4টি row।
   - ধাপ ২: `SELECT DISTINCT customer FROM orders;` দেয় Rahim, Sumi। মোট 2টি row।
   - ধাপ ৩: Distinct শব্দের মানেই "আলাদা আলাদা"। তাই duplicate ছাড়া data পেতে লাগে **DISTINCT**।

   সাবধান: `SELECT DISTINCT order_id, customer` লিখলে আবার 4টি row-ই আসবে। কারণ `DISTINCT` পুরো row মেলায়, আর order_id প্রতিটিতে আলাদা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `DUPLICATE` দিয়ে `SELECT`-এর ফল থেকে duplicate বাদ দেওয়ার নিয়ম SQL-এ নেই।
   - (b) `SEPARATE` শব্দটিও এই কাজে SQL-এ নেই।
   - (d) `INDEX` হলো বইয়ের সূচিপত্রের মতো জিনিস, data তাড়াতাড়ি খুঁজতে লাগে। এটি duplicate বাদ দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `DISTINCT` না লিখলে ধরা হয় `ALL`, মানে duplicate-ও আসে।
   - `COUNT(customer)` = 4, কিন্তু `COUNT(DISTINCT customer)` = 2।
   - `UNIQUE` constraint duplicate **জমা হতে** দেয় না, `DISTINCT` duplicate **দেখায়** না।
   - `UNION` duplicate row বাদ দেয়, `UNION ALL` দেয় না।

   </blockquote>
   </details>

59. **Which SQL keyword is used to sort the result set?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)], [NPU PreliAna 353]*  
   a. ORDER  
   b. SORT  
   c. ORDER BY  
   d. SORT BY

   answer: c — ORDER BY  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) ORDER BY।** Query-র ফল ছোট থেকে বড় বা বড় থেকে ছোট সাজাতে `ORDER BY` লাগে।

   **আগে বেসিকটা বুঝি**

   - **Result set** মানে query চালিয়ে যে row গুলো পাওয়া গেল।
   - **Sort** মানে কোনো একটি ক্রমে সাজানো।

   না বললে database কোন ক্রমে row দেবে তার নিশ্চয়তা নেই। তাই সাজানো ফল চাইলে সেটা লিখে দিতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SELECT name, salary
   FROM employee
   ORDER BY salary DESC, name ASC;
   ```

   - ধাপ ১: `ORDER BY salary` মানে salary ধরে সাজাও।
   - ধাপ ২: `DESC` (descending) মানে বড় থেকে ছোট। `ASC` (ascending) মানে ছোট থেকে বড়।
   - ধাপ ৩: দুজনের salary সমান হলে তখন `name` দেখে সাজানো হবে।

   | name | salary |
   |---|---|
   | Mitu | 50000 |
   | Karim | 40000 |
   | Rina | 40000 |

   Karim আর Rina-র salary সমান, তাই নামের ক্রমে K আগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `ORDER` একা অসম্পূর্ণ, সঙ্গে `BY` লাগবেই।
   - (b) `SORT` মানে সাজানো ঠিকই, কিন্তু SQL এই শব্দ নেয়নি।
   - (d) `SORT BY` standard SQL-এ নেই। `ORDER BY`-এর সঙ্গে গুলিয়ে দেওয়ার জন্য রাখা।

   **পরীক্ষার জন্য মনে রাখুন**

   - কিছু না লিখলে `ASC` ধরা হয়।
   - `ORDER BY` query-র শেষের দিকে বসে: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`।
   - `ORDER BY` শুধু সাজায়, `GROUP BY` দল বানায়।
   - `ORDER BY 2` মানে select list-এর দ্বিতীয় column ধরে সাজানো।

   </blockquote>
   </details>

60. **With SQL how can you insert "Olsen" as the "LastName" in the "Persons" table?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. INSERT INTO Persons(LastName) VALUES('Olsen')  
   b. INSERT INTO Persons (Olsen) VALUES('LastName')  
   c. INSERT INTO Person ('Olsen') INTO LastName  
   d. INSERT INTO Persons (LastName= 'Olsen')

   answer: a — INSERT INTO Persons(LastName) VALUES('Olsen')  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) INSERT INTO Persons(LastName) VALUES('Olsen')।** আগে লিখতে হয় কোন column-এ বসবে, তারপর `VALUES`-এর ভেতরে কী বসবে।

   **আগে বেসিকটা বুঝি**

   Table-এ নতুন row ঢোকাতে `INSERT INTO` লাগে। লেখার নিয়ম:

   ```sql
   INSERT INTO table_name (column1, column2)
   VALUES (value1, value2);
   ```

   | অংশ | মানে |
   |---|---|
   | `INSERT INTO table_name` | কোন table-এ ঢোকাব |
   | প্রথম bracket | কোন কোন column-এ |
   | `VALUES (...)` | সেই column গুলোতে কী মান |

   লেখা (text) দিতে হয় single quote-এর ভেতরে, যেমন `'Olsen'`। Table বা column-এর নামে quote লাগে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Table-এর নাম "Persons", তাই `INSERT INTO Persons`।
   - ধাপ ২: Column "LastName", তাই `(LastName)`।
   - ধাপ ৩: মান "Olsen", এটি লেখা, তাই `VALUES('Olsen')`।
   - ধাপ ৪: জুড়লে `INSERT INTO Persons(LastName) VALUES('Olsen')`, হুবহু (a)।

   `Persons`-এ আরও column থাকলে সেগুলোতে বসবে default মান, আর default না থাকলে `NULL` (খালি বা অজানা)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) জায়গা উল্টে গেছে। এখানে `Olsen`-কে column আর `'LastName'`-কে মান ধরা হয়েছে।
   - (c) Table-এর নাম `Person` (s নেই), column-এর জায়গায় মান, আর `VALUES`-ই নেই।
   - (d) `LastName= 'Olsen'` লেখার ধরনটি `UPDATE ... SET`-এর, `INSERT`-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - সব column-এর মান দিলে column-এর নাম বাদ দেওয়া যায়, তবে মান দিতে হয় table-এর column-এর ক্রমে।
   - আরেক table থেকে copy: `INSERT INTO t2 SELECT * FROM t1;`
   - থাকা মান বদলাতে: `UPDATE Persons SET LastName = 'Olsen' WHERE id = 1;`
   - `INSERT`, `UPDATE`, `DELETE` তিনটিই DML।

   </blockquote>
   </details>

61. **Which will delete all records from a table while keeping the table structure?** *[49th Special BCS NPU PreliAna 365]*  
   (a) ALTER  
   (b) DELETE  
   (c) DROP  
   (d) TRUNCATE

   answer: d — TRUNCATE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) TRUNCATE।** `TRUNCATE` এক ধাক্কায় সব record মুছে দেয়, কিন্তু খালি table-টি রেখে দেয়।

   **আগে বেসিকটা বুঝি**

   - **Record** = table-এর একটি row, মানে একজনের বা একটি জিনিসের তথ্য।
   - **Table structure** = table-এর কাঠামো: নাম, column, কোন column-এ কী ধরনের মান।

   একটি খাতার কথা ভাবুন। লেখা পাতাগুলো ফেলে দিয়ে খাতা রাখা এক কথা, পুরো খাতা ফেলে দেওয়া আরেক কথা।

   ![শুরুতে 3টি row-এর table; DELETE-এর পর 2টি row, TRUNCATE-এর পর খালি table, DROP-এর পর কিছুই নেই](images/database-delete-truncate-drop-0001.svg)
   *TRUNCATE-এর ঘরটি দেখুন: column-এর নাম আছে, row একটিও নেই।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: শর্ত দুটি: **সব** record যাবে, আর structure **থাকবে**।
   - ধাপ ২: `DROP`-এ structure থাকে না, তাই বাদ। `ALTER` record মোছে না, তাই বাদ।
   - ধাপ ৩: বাকি থাকে `DELETE` আর `TRUNCATE`। `WHERE` ছাড়া `DELETE` দিলেও সব row যায় আর table থাকে। কিন্তু `DELETE` মূলত বাছাই করে মোছার command, আর `TRUNCATE`-এর একমাত্র কাজই সব row মোছা। তাই সবচেয়ে মানানসই উত্তর **TRUNCATE**।

   ```sql
   TRUNCATE TABLE employee;
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `ALTER` table-এর কাঠামো বদলায়, যেমন column যোগ করা।
   - (b) `DELETE` দিয়েও কাজটি হয়, তবে সে একটি একটি row মোছে, তাই ধীর। "সব মোছো, কাঠামো রাখো"-র জন্য বানানো command `TRUNCATE`।
   - (c) `DROP` record-ও মোছে, table-ও তুলে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | `DELETE` | `TRUNCATE` | `DROP` |
   |---|---|---|---|
   | ধরন | DML | DDL | DDL |
   | কী যায় | বাছাই করা বা সব row | সব row | পুরো table |
   | `WHERE` | চলে | চলে না | চলে না |
   | Structure | থাকে | থাকে | থাকে না |

   - Oracle ও MySQL-এ `TRUNCATE` করলে আর `ROLLBACK` করে ফেরানো যায় না।

   </blockquote>
   </details>

62. **Which of the following will delete all records from the table with the table structure?** *[49th Special BCS (Computer Science) NPU PreliAna 845]*  
   (a) ALTER  
   (b) DELETE  
   (c) DROP  
   (d) TRUNCATE

   answer: c — DROP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) DROP।** এখানে record **সহ** table-এর structure-ও মুছতে বলা হয়েছে, আর সেটা করে শুধু `DROP`।

   **আগে বেসিকটা বুঝি**

   একটি table-এ দুটি জিনিস থাকে:

   - **Record** বা row: ভেতরের আসল data।
   - **Structure**: table-এর নাম, column আর তাদের ধরন।

   মোছার command তিনটি, পার্থক্য হলো কে কতটা মোছে:

   | Command | Record | Structure |
   |---|---|---|
   | `DELETE` | বাছাই করা বা সব যায় | থাকে |
   | `TRUNCATE` | সব যায় | থাকে |
   | `DROP` | সব যায় | **যায়** |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের আসল শব্দটি হলো "**with** the table structure"। মানে structure-সহ সব মুছবে।
   - ধাপ ২: উপরের table-এ structure যায় শুধু `DROP`-এর row-তে।
   - ধাপ ৩: তাই উত্তর **DROP**।

   ```sql
   DROP TABLE employee;
   SELECT * FROM employee;   -- এখন error: table নেই
   ```

   সাবধান: প্রায় একই প্রশ্ন আসে "**while keeping** the table structure" লিখে। সেখানে structure রাখতে হবে, তাই উত্তর হয় `TRUNCATE`। আগে দেখুন with না keeping।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `ALTER` কাঠামো বদলায় (column যোগ, বাদ), সব record মোছে না।
   - (b) `DELETE` row মোছে, খালি table থেকে যায়।
   - (d) `TRUNCATE` সব row মোছে, কিন্তু table-এর কাঠামো রেখে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `DROP` ও `TRUNCATE` হলো DDL, `DELETE` হলো DML।
   - `WHERE` চলে শুধু `DELETE`-এ।
   - `DROP` করলে table-এর index আর constraint-ও চলে যায়।
   - `DROP COLUMN` আলাদা জিনিস: `ALTER TABLE t DROP COLUMN c` শুধু একটি column সরায়।

   </blockquote>
   </details>

63. **Which DDL command deletes all rows but preserves the table structure?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. ALTER  
   B. TRUNCATE  
   C. DELETE  
   D. DROP

   answer: B — TRUNCATE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) TRUNCATE।** এটি একটি DDL command, যা সব row মুছে দেয় কিন্তু table-এর কাঠামো রাখে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে তিনটি শর্ত একসঙ্গে দেওয়া আছে:

   - **DDL command** হতে হবে। DDL (Data Definition Language) হলো table-এর গঠন নিয়ে কাজ করা command: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`। আর DML (Data Manipulation Language) row নিয়ে কাজ করে: `INSERT`, `UPDATE`, `DELETE`।
   - **সব row** মুছবে।
   - **Structure** থাকবে, মানে খালি table-এ আবার data ঢোকানো যাবে।

   ![শুরুতে 3টি row-এর table; DELETE-এর পর 2টি row, TRUNCATE-এর পর খালি table, DROP-এর পর কিছুই নেই](images/database-delete-truncate-drop-0001.svg)
   *TRUNCATE-এর পর table খালি, কিন্তু আছে। DROP-এর পর table-ই নেই।*

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি option-কে তিনটি শর্তে মিলিয়ে দেখি:

   | Command | DDL? | সব row মোছে? | Structure থাকে? |
   |---|---|---|---|
   | `ALTER` | হ্যাঁ | না | থাকে, তবে বদলায় |
   | `TRUNCATE` | হ্যাঁ | হ্যাঁ | হ্যাঁ |
   | `DELETE` | **না**, DML | `WHERE` ছাড়া দিলে হ্যাঁ | হ্যাঁ |
   | `DROP` | হ্যাঁ | হ্যাঁ | **না** |

   তিনটি শর্তই মেলে শুধু **TRUNCATE**-এ।

   `TRUNCATE` DDL কেন? সে একটি একটি row মোছে না। MySQL-এর manual বলে, কাজটি অনেকটা table `DROP` করে আবার `CREATE` করার মতো। তাই এটি দ্রুতও।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `ALTER` column যোগ, বাদ বা বদল করে, row মোছে না।
   - (C) `DELETE` সব row মুছতে পারে, কিন্তু এটি DML। প্রশ্নের "DDL" শব্দটিই একে বাদ দেয়।
   - (D) `DROP` DDL, কিন্তু table-টাই তুলে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | `DELETE` | `TRUNCATE` |
   |---|---|---|
   | `WHERE` | চলে | চলে না |
   | গতি | ধীর, একটি একটি row | দ্রুত |
   | `DELETE` trigger চলে? | হ্যাঁ | না |
   | `AUTO_INCREMENT` (MySQL) | আগের জায়গা থেকেই চলে | শুরুতে ফেরে |
   | `ROLLBACK` | `COMMIT`-এর আগে করা যায় | Oracle, MySQL-এ যায় না |

   - অন্য table-এর foreign key এই table-কে ধরে রাখলে MySQL (InnoDB) `TRUNCATE` করতে দেয় না।
   - SQL Server ও PostgreSQL-এ transaction-এর ভেতরে `TRUNCATE` ফেরানো যায়।

   </blockquote>
   </details>

### SQL Query Output Analysis & Tracing (10)

1. **Table employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement:** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 27 (ET: BIBM)]*
   ```sql
   SELECT COUNT (*) FROM employee
   WHERE SALARY > ALL(SELECT SALARY FROM EMPLOYEE);
   ```
   Prints:  
   (a) 10  
   (b) 9  
   (c) 5  
   (d) 0

   answer: d — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 0।** কোনো salary-ই তালিকার **সব** salary-র চেয়ে বড় হতে পারে না, কারণ তালিকায় সে নিজেও আছে।

   **আগে বেসিকটা বুঝি**

   Query-টি দুই ভাগে দেখি:

   - **ভেতরের query** (subquery): `SELECT SALARY FROM EMPLOYEE`। এটি 10 জনের 10টি salary-র একটি তালিকা দেয়।
   - **বাইরের query**: প্রতিটি row ধরে শর্ত মেলায়, আর `COUNT(*)` গোনে কয়টি row টিকল।

   প্রশ্নের আরও কয়েকটি শব্দ:

   - **non-NULL**: সবার salary লেখা আছে, কোনোটি অজানা নয়।
   - **UNIQUE**: কারও salary অন্য কারও সমান নয়।
   - `> ALL (তালিকা)`: তালিকার **প্রতিটি** মানের চেয়ে বড় হতে হবে। মানে তালিকার সবচেয়ে বড় মানটিকেও ছাড়াতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরি salary গুলো 10, 20, 30, ..., 100।

   ![10 থেকে 100 পর্যন্ত দশটি salary; 100-এর চেয়ে বড় কেউ নেই, তাই COUNT(*) = 0](images/database-greater-than-all-0064.svg)
   *সবুজ দাগের ডান পাশে যেতে হলে 100-এর বেশি লাগবে, সেখানে কেউ নেই।*

   - ধাপ ১: তালিকার সবচেয়ে বড় মান 100।
   - ধাপ ২: যার salary 10, তার জন্য `10 > 100` মিথ্যা। 20 থেকে 90 পর্যন্ত সবাই একইভাবে বাদ।
   - ধাপ ৩: যার salary 100, তার জন্যও `100 > 100` মিথ্যা। সমান মানে বড় নয়।
   - ধাপ ৪: একটি row-ও টিকল না, তাই `COUNT(*)` = **0**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 10 হতো যদি সবাই শর্ত মানত, যেমন `>= ANY` লিখলে।
   - (b) 9 হতো `> ANY` লিখলে, কারণ তখন সবচেয়ে ছোটটি ছাড়া সবাই টেকে।
   - (c) 5 হওয়ার কোনো কারণ নেই, এখানে অর্ধেক বাছার শর্ত নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   n টি আলাদা salary থাকলে, একই table-এর সঙ্গে তুলনায়:

   | শর্ত | মানে | কয়টি row (n = 10) |
   |---|---|---|
   | `> ALL` | সবচেয়ে বড়টির চেয়ে বড় | 0 |
   | `>= ALL` | সবচেয়ে বড়টি নিজে | 1 |
   | `> ANY` | সবচেয়ে ছোটটির চেয়ে বড় | n − 1 = 9 |
   | `>= ANY` | অন্তত একটির সমান বা বড় | n = 10 |

   - `= ANY` মানে `IN`, `<> ALL` মানে `NOT IN`।

   </blockquote>
   </details>

2. **The SQL statement** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 CMPCT 111 (ET: N/A)]*
   ```sql
   SELECT ROUND (45.926, -1) FROM DUAL;
   ```
   a) is illegal  
   b) prints garbage  
   c) prints 045.926  
   d) prints 50

   answer: d — prints 50  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) prints 50।** `-1` মানে "কাছের দশকে নাও", আর 45.926 থেকে 50 বেশি কাছে, 40 নয়।

   **আগে বেসিকটা বুঝি**

   Statement-টি ভেঙে দেখি:

   - `ROUND(সংখ্যা, d)`: সংখ্যাটিকে কাছাকাছি একটি সহজ সংখ্যায় নেয়। কতটা সূক্ষ্ম হবে তা বলে `d`।
   - `FROM DUAL`: `DUAL` হলো Oracle-এর এক row-এর ছোট্ট একটি table। কোনো আসল table ছাড়া শুধু হিসাব দেখতে এটি লাগে।

   `d`-এর তিন অবস্থা:

   | `d` | কোথায় round হয় | উদাহরণ |
   |---|---|---|
   | ধনাত্মক | দশমিকের **ডানে** `d` ঘর থাকে | `ROUND(45.926, 2)` = 45.93 |
   | 0 | পূর্ণ সংখ্যায় | `ROUND(45.926, 0)` = 46 |
   | ঋণাত্মক | দশমিকের **বাঁয়ে**: -1 দশক, -2 শতক | `ROUND(45.926, -1)` = 50 |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `d = -1`, তাই উত্তর হবে দশের গুণিতক: 10, 20, 30, 40, 50...
   - ধাপ ২: 45.926 আছে 40 আর 50-এর মাঝখানে।
   - ধাপ ৩: 40 থেকে দূরত্ব 45.926 − 40 = 5.926। 50 থেকে দূরত্ব 50 − 45.926 = 4.074।
   - ধাপ ৪: 50 বেশি কাছে, তাই ফল **50**।

   সহজ নিয়ম: দশকের ডান পাশের অঙ্কটি দেখুন। এখানে সেটি 5। 5 বা বেশি হলে দশক এক বাড়ে, তাই 40 হয় 50।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ঋণাত্মক `d` দেখে ভুল মনে হয়, কিন্তু Oracle এটি মানে।
   - (b) `ROUND` সব সময় নির্দিষ্ট ফল দেয়, এলোমেলো কিছু ছাপে না।
   - (c) 045.926 মানে সংখ্যাটি round-ই হয়নি, উল্টো সামনে 0 বসেছে। `ROUND` তা করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Expression | ফল |
   |---|---|
   | `ROUND(45.926, -2)` | 0 (45.926 থেকে 100-এর চেয়ে 0 কাছে) |
   | `TRUNC(45.926, 2)` | 45.92 |
   | `TRUNC(45.926, -1)` | 40 |

   - `ROUND` কাছেরটিতে যায়, `TRUNC` শুধু কেটে ফেলে, কখনো বাড়ায় না।

   </blockquote>
   </details>

3. **What does this query do?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 115 (ET: N/A)]*
   ```sql
   SELECT employee_number, name FROM
   employees AS Parent WHERE salary> (SELECT AVG (salary)
   FROM employee WHERE department= Parent department) ,
   ```
   a) Finds the name and ID of employees who get more than average  
   b) Finds the employee's name and ID of those who gets more than average salaries of all the departments' salaries.  
   c) Finds the name and ID of employees who get more than average salaries of his own department.  
   d) None

   answer: c — Finds the name and ID of employees who get more than average salaries of his own department.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Finds the name and ID of employees who get more than average salaries of his own department.** যাদের salary নিজের department-এর গড়ের চেয়ে বেশি, query-টি তাদের খুঁজে বের করে।

   **আগে বেসিকটা বুঝি**

   ছাপার ছোটখাটো ভুল (যেমন `Parent department`, শেষের comma) ঠিক করে লিখলে query-টি এমন:

   ```sql
   SELECT employee_number, name
   FROM   employees AS Parent
   WHERE  salary > (SELECT AVG(salary)
                    FROM   employees
                    WHERE  department = Parent.department);
   ```

   - `employees AS Parent`: বাইরের table-টির ডাকনাম দেওয়া হলো **Parent**। এমন ডাকনামকে **alias** বলে।
   - ভেতরের `SELECT AVG(salary)`: একটি গড় salary বের করে। Query-র ভেতরের এই query-র নাম **subquery**।
   - `department = Parent.department`: আসল চাবি এটি। বাইরে যে employee-কে দেখা হচ্ছে, গড় হবে শুধু **তার** department-এর লোকদের নিয়ে।

   ভেতরের query বাইরের row-এর মান ব্যবহার করছে। এমন subquery-কে বলে **correlated subquery**।

   **এবার প্রশ্নটা সমাধান করি**

   চারজন employee দিয়ে দেখি:

   ![প্রতিটি employee-র salary নিজের dept-এর গড়ের সঙ্গে তুলনা: IT-এর গড় 40, HR-এর গড় 24; Rina ও Mitu থাকে](images/database-correlated-own-dept-average-0066.svg)
   *একই রঙের row একই department-এর। Mitu-কে দেখুন: 28 কম মনে হলেও HR-এ সে গড়ের উপরে।*

   - ধাপ ১: Rina IT-এর। IT-এর গড় (50 + 30) / 2 = 40। `50 > 40` সত্য, Rina থাকবে।
   - ধাপ ২: Karim-ও IT-এর। `30 > 40` মিথ্যা, বাদ।
   - ধাপ ৩: Mitu HR-এর। HR-এর গড় (28 + 20) / 2 = 24। `28 > 24` সত্য, থাকবে।
   - ধাপ ৪: Jamal-এর `20 > 24` মিথ্যা, বাদ।

   প্রত্যেকের তুলনা হলো **নিজের** department-এর গড়ের সঙ্গে। এটাই (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শুধু "গড়ের বেশি" বললে বোঝায় পুরো company-র গড়। তখন ভেতরের query-তে `WHERE department = ...` থাকত না।
   - (b) সব department মিলিয়ে একটি গড় ধরা হয়নি, প্রতিটির গড় আলাদা।
   - (d) (c) পুরোপুরি মিলে যায়, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | সাধারণ subquery | Correlated subquery |
   |---|---|---|
   | বাইরের column ব্যবহার করে? | না | হ্যাঁ |
   | কতবার চলে (ধারণাগতভাবে) | একবার | বাইরের প্রতি row-এর জন্য একবার |
   | একা চালানো যায়? | হ্যাঁ | না |

   - `EXISTS` ও `NOT EXISTS` সাধারণত correlated subquery দিয়েই লেখা হয়।

   </blockquote>
   </details>

4. **What will be the output of the following SQL "Select Round (232.420, -2) AS Round Value"?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 103 (ET: N/A)], [Senior Officer (IT) 2021 NPU PreliAna 366], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 928]*  
   (a) 240  
   (b) 200  
   (c) 233  
   (d) Syntax error

   answer: b — 200  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 200।** `-2` মানে কাছের শতকে নেওয়া, আর 232.420-এর কাছের শতক 200।

   **আগে বেসিকটা বুঝি**

   `ROUND(232.420, -2)`-এ দুটি জিনিস আছে:

   - `232.420` = যে সংখ্যাটিকে round করব।
   - `-2` = কোন ঘরে round করব। **Minus** থাকলে দশমিকের বাঁ দিকে যেতে হয়।

   | দ্বিতীয় সংখ্যা | কাছের কোনটিতে যাবে | ফল |
   |---|---|---|
   | `1` | দশমিকের পর 1 ঘর | 232.4 |
   | `0` | পূর্ণ সংখ্যা | 232 |
   | `-1` | দশক (10-এর গুণিতক) | 230 |
   | `-2` | শতক (100-এর গুণিতক) | **200** |

   `AS Round Value` শুধু result-এর column-টির একটি নাম দেয়। এমন নামকে **alias** বলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `-2`, তাই ফল হবে 100, 200, 300-এর মতো সংখ্যা।
   - ধাপ ২: 232.420 আছে 200 আর 300-এর মাঝখানে।
   - ধাপ ৩: 200 থেকে দূরত্ব 32.42, আর 300 থেকে দূরত্ব 67.58।
   - ধাপ ৪: 200 কাছে, তাই ফল **200**।

   অঙ্ক দেখে করলে: শতকের ডানের অঙ্ক 3, যা 5-এর কম। তাই শতক 2-ই থাকে, পরের সব অঙ্ক 0।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 240 শতকের গুণিতক নয়। দশকে round করলেও 230 হতো, 240 নয়।
   - (c) 233 পাওয়া যায় `CEIL(232.42)` দিলে, যা সব সময় উপরের পূর্ণ সংখ্যায় যায়।
   - (d) ঋণাত্মক সংখ্যা দেওয়া ভুল নয়, SQL এটি মানে। তবে সত্যি চালাতে গেলে alias-এ ফাঁকা থাকলে চলবে না, লিখতে হবে `Round_Value` বা quote দিয়ে `"Round Value"`। প্রশ্ন সেটি ছাপার বিষয় ধরে `ROUND`-এর ফলই জানতে চেয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - দ্বিতীয় সংখ্যা ধনাত্মক হলে দশমিকের ডানে, ঋণাত্মক হলে বাঁয়ে round হয়।
   - ঠিক মাঝখানে হলে উপরে যায়: `ROUND(250, -2)` = 300।
   - `CEIL(232.42)` = 233, `FLOOR(232.42)` = 232।
   - `TRUNC(232.42, -1)` = 230, শুধু কেটে ফেলে।

   </blockquote>
   </details>

5. **Table Employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 88 (ET: N/A)]*
   ```sql
   SELECT COUNT(*) FROM Employee WHERE SALARY > ANY (SELECT SALARY FROM EMPLOYEE);
   ```
   prints  
   a. 0  
   b. 5  
   c. 9  
   d. 10

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 9।** সবচেয়ে কম salary-র জন ছাড়া বাকি 9 জনই অন্তত একজনের চেয়ে বেশি পান।

   **আগে বেসিকটা বুঝি**

   - `SELECT SALARY FROM EMPLOYEE` (ভেতরের query) দেয় 10টি salary-র তালিকা।
   - `> ANY (তালিকা)` মানে তালিকার **অন্তত একটি** মানের চেয়ে বড় হলেই চলে। সবচেয়ে সহজে হারানো যায় সবচেয়ে ছোট মানটিকে। তাই `> ANY` মানে দাঁড়ায় "সবচেয়ে ছোটটির চেয়ে বড়"।
   - `COUNT(*)` গোনে কয়টি row শর্ত মানল।
   - UNIQUE মানে সব salary আলাদা, non-NULL মানে কারও salary খালি নেই।

   **এবার প্রশ্নটা সমাধান করি**

   ধরি salary গুলো 10, 20, 30, ..., 100। সবচেয়ে ছোট 10।

   | Row-এর salary | অন্তত একটির চেয়ে বড়? | টিকল? |
   |---|---|---|
   | 10 | কারও চেয়ে বড় নয় (`10 > 10` মিথ্যা) | না |
   | 20 | 10-এর চেয়ে বড় | হ্যাঁ |
   | 30 | 10 আর 20-এর চেয়ে বড় | হ্যাঁ |
   | ... | ... | হ্যাঁ |
   | 100 | বাকি সবার চেয়ে বড় | হ্যাঁ |

   - ধাপ ১: 10 জনের মধ্যে বাদ পড়ল মাত্র 1 জন, সবচেয়ে কম salary যার।
   - ধাপ ২: টিকল 10 − 1 = 9 জন।
   - ধাপ ৩: `COUNT(*)` ছাপবে **9**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0 হতো `> ALL` লিখলে, কারণ তখন সবার চেয়ে বড় হতে হতো, নিজের চেয়েও।
   - (b) 5 হওয়ার মতো অর্ধেক বাছার কোনো শর্ত এখানে নেই।
   - (d) 10 হতো `>= ANY` লিখলে, কারণ তখন সবচেয়ে ছোটটিও নিজের সমান বলে টিকত।

   **পরীক্ষার জন্য মনে রাখুন**

   | শর্ত | সহজ মানে | 10টি আলাদা salary-তে ফল |
   |---|---|---|
   | `> ANY` | সবচেয়ে ছোটটির চেয়ে বড় | 9 |
   | `> ALL` | সবচেয়ে বড়টির চেয়ে বড় | 0 |
   | `< ANY` | সবচেয়ে বড়টির চেয়ে ছোট | 9 |
   | `< ALL` | সবচেয়ে ছোটটির চেয়ে ছোট | 0 |

   - `SOME` আর `ANY` একই জিনিস।
   - `= ANY` মানে `IN`।

   </blockquote>
   </details>

6. **Table programmer has 10 records. It has a non-NULL SALARY column which is also unique. What will be the output of the following SQL statement?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 945]*
   ```sql
   SELECT COUNT(*) FROM programmer
   WHERE SALARY > ALL (SELECT SALARY FROM programmer);
   ```

   (a) 0  
   (b) 5  
   (c) 9  
   (d) 10

   answer: a — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 0।** নিজের চেয়ে বড় কেউ হতে পারে না, আর তালিকায় প্রত্যেকে নিজেও আছে, তাই একজনও টেকে না।

   **আগে বেসিকটা বুঝি**

   Query-টির তিনটি অংশ:

   - `(SELECT SALARY FROM programmer)`: 10 জন programmer-এর 10টি salary-র তালিকা।
   - `SALARY > ALL (...)`: এই row-এর salary তালিকার **সবগুলোর** চেয়ে বড় হতে হবে। একটির কাছেও হারলে বা সমান হলে শর্ত মিথ্যা।
   - `COUNT(*)`: যারা টিকল তাদের সংখ্যা।

   স্কুলের পরীক্ষার কথা ভাবুন। "যে **সবার** চেয়ে বেশি পেয়েছে, নিজের চেয়েও", এমন কাউকে পাওয়া যাবে? প্রথম হওয়া ছাত্রও নিজের চেয়ে বেশি পায়নি।

   **এবার প্রশ্নটা সমাধান করি**

   ছোট করে দেখি, যেন salary 3টি: 10, 20, 30।

   | salary | > 10? | > 20? | > 30? | সবগুলো সত্য? |
   |---|---|---|---|---|
   | 10 | না | না | না | না |
   | 20 | হ্যাঁ | না | না | না |
   | 30 | হ্যাঁ | হ্যাঁ | **না** | না |

   - ধাপ ১: প্রতিটি row অন্তত নিজের কাছে এসে আটকে যায়, কারণ `x > x` কখনো সত্য নয়।
   - ধাপ ২: 3টির জায়গায় 10টি row হলেও একই ঘটনা।
   - ধাপ ৩: টিকল 0টি row, তাই output **0**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 5 পেতে হলে অর্ধেক row টিকতে হতো, এমন কোনো শর্ত নেই।
   - (c) 9 হলো `> ANY` লিখলে যে উত্তর হতো। `ALL` আর `ANY` গুলিয়ে ফেললে এই ভুল হয়।
   - (d) 10 মানে সবাই সবার চেয়ে বড়, যা অসম্ভব।

   **পরীক্ষার জন্য মনে রাখুন**

   - `> ALL` = সবচেয়ে বড়টিকে ছাড়াতে হবে, এখানে 0টি row।
   - `>= ALL` = সবচেয়ে বড়টি নিজে, এখানে 1টি row।
   - `> ANY` = সবচেয়ে ছোটটিকে ছাড়ালেই হয়, এখানে 9টি row।
   - `<> ALL` মানে `NOT IN`।
   - Subquery খালি তালিকা দিলে `> ALL` সব row-এর জন্য সত্য, আর `> ANY` মিথ্যা।

   </blockquote>
   </details>

7. **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 91 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 948], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 996]*  
   | Product ID | Delivery Date | Quantity |  
   |---|---|---|  
   | F101 | 2021-03-17 | 3 |  
   | H201 | 2021-03-17 | 2 |  
   | F101 | 2021-03-16 | 1 |  
   | H201 | 2021-03-16 | 2 |  
   a. SELECT AVG(Quantity) FROM Delivery Record WHERE Product No. = 'F101'  
   b. SELECT COUNT (*) FROM Delivery Record  
   c. SELECT SUM (Quantity) FROM Delivery Record WHERE Date = '2021-03-16'  
   d. SELECT MAX (Quantity) FROM Delivery Record

   answer: b — SELECT COUNT (*) FROM Delivery Record  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SELECT COUNT (\*) FROM Delivery Record।** এটি table-এর row গোনে আর 4 দেয়। বাকি তিনটি দেয় 2, 3 আর 3।

   **আগে বেসিকটা বুঝি**

   চারটি option-এই একটি করে **aggregate function** আছে। এরা অনেক row নিয়ে একটি মাত্র মান দেয়:

   | Function | কী করে |
   |---|---|
   | `AVG(Quantity)` | Quantity-র গড় |
   | `COUNT(*)` | কয়টি row আছে তা গোনে, ভেতরের মান দেখে না |
   | `SUM(Quantity)` | Quantity-র যোগফল |
   | `MAX(Quantity)` | সবচেয়ে বড় Quantity |

   `WHERE` থাকলে আগে শর্ত মেলা row গুলো বাছা হয়, তারপর function চলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১ (option a): `F101`-এর row দুটি, Quantity 3 আর 1। গড় = (3 + 1) / 2 = **2**।
   - ধাপ ২ (option b): table-এ মোট row 4টি। `COUNT(*)` = **4**।
   - ধাপ ৩ (option c): 2021-03-16 তারিখের row দুটি, Quantity 1 আর 2। যোগফল = 1 + 2 = **3**।
   - ধাপ ৪ (option d): Quantity গুলো 3, 2, 1, 2। সবচেয়ে বড় = **3**।
   - ধাপ ৫: 2, 4, 3, 3-এর মধ্যে সবচেয়ে বড় 4। তাই উত্তর (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) গড় মাত্র 2। যোগফল ধরে 4 ভাবলে ভুল হবে।
   - (c) শুধু এক দিনের যোগফল, তাই 3। সব row-এর যোগফল হলে 8 হতো।
   - (d) সবচেয়ে বড় একক Quantity 3।

   (প্রশ্নে table-এর নাম `Delivery Record`-এ ফাঁকা আছে, আর column-এর নামও একেক জায়গায় একেক রকম ছাপা। সত্যিকারের SQL-এ ফাঁকা থাকা নাম quote-এ দিতে হয়।)

   **পরীক্ষার জন্য মনে রাখুন**

   - `COUNT(*)` সব row গোনে, `NULL` থাকলেও।
   - `COUNT(column)` শুধু যেখানে মান আছে সেগুলো গোনে।
   - `SUM`, `AVG`, `MAX`, `MIN` `NULL` বাদ দিয়ে হিসাব করে।
   - তারিখ আর লেখা single quote-এর ভেতরে লিখতে হয়।

   </blockquote>
   </details>

8. **Consider the following relational data table, Employee. Now, find the output for the following SQL Statement?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 81 (ET: N/A)]*
   ```sql
   SELECT COUNT (*) FROM Employee, Employee, Employee
   ```
   a. 4  
   b. 27  
   c. 32  
   d. 64

   answer: d — 64  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 64।** 4টি row-এর table নিজের সঙ্গে তিনবার জুড়লে row হয় 4 × 4 × 4 = 64টি।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে Employee table-টি এখানে ছাপা নেই। উত্তর 64 থেকে বোঝা যায় মূল table-এ **4টি row** ছিল, আমরা সেটাই ধরে নিচ্ছি।

   `FROM`-এর পরে comma দিয়ে একাধিক table লিখলে, আর মেলানোর কোনো শর্ত না দিলে, database প্রথম table-এর **প্রতিটি** row-এর সঙ্গে দ্বিতীয় table-এর **প্রতিটি** row জোড়া দেয়। এর নাম **Cartesian product** বা cross join।

   জামা-প্যান্টের মতো ভাবুন: 4টি জামা আর 4টি প্যান্ট থাকলে 4 × 4 = 16 রকমে পরা যায়।

   ![e1-এর 4টি row, e1 ও e2 জুড়ে 16টি, e3 জুড়ে 64টি row](images/database-self-cartesian-product-0071.svg)
   *প্রতি ধাপে row-এর সংখ্যা 4 গুণ হচ্ছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `Employee, Employee` থেকে 4 × 4 = 16টি row।
   - ধাপ ২: তৃতীয় `Employee` জুড়লে 16 × 4 = 64টি row।
   - ধাপ ৩: `WHERE` নেই, তাই কোনো row বাদ যায় না।
   - ধাপ ৪: `COUNT(*)` = **64**।

   সত্যি চালাতে গেলে একই table-কে আলাদা ডাকনাম (**alias**) দিতে হয়, নইলে MySQL-এর মতো database error দেয় ("Not unique table/alias"):

   ```sql
   SELECT COUNT(*) FROM Employee e1, Employee e2, Employee e3;
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 4 হলো শুধু একটি table-এর row।
   - (b) 27 = 3 × 3 × 3, table-এ 3টি row থাকলে এটি হতো।
   - (c) 32 = 4 × 8, একই সংখ্যাকে তিনবার গুণ করে 32 পাওয়া যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - m row আর n row-এর table-এর Cartesian product-এ m × n টি row।
   - n row-এর table-কে k বার লিখলে $n^k$ টি row।
   - Column কিন্তু যোগ হয়: 3 column আর 2 column মিলে 5 column।
   - `FROM A, B` আর `A CROSS JOIN B` একই কথা। মেলানোর শর্ত দিলে সেটি inner join হয়।

   </blockquote>
   </details>

9. **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 185 (ET: N/A)]*  
   | Product Id | Date | Quantity |  
   |---|---|---|  
   | F101 | 2020-10-17 | 3 |  
   | H201 | 2020-10-17 | 2 |  
   | F101 | 2020-10-16 | 1 |  
   | H201 | 2020-10-16 | 2 |  
   a) SELECT AVG(Quantity) FROM Delivery Record WHERE Product id='F101'  
   b) SELECT COUNT (*) FROM Delivery Record  
   c) SELECT SUM (Quantity) FROM Delivery Record WHERE Date = '2020-10-16'  
   d) SELECT MAX (Quantity) FROM Delivery Record

   answer: b — SELECT COUNT (*) FROM Delivery Record  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SELECT COUNT (\*) FROM Delivery Record।** Table-এ 4টি row আছে, তাই এটি 4 দেয়, যা চারটির মধ্যে সবচেয়ে বড়।

   **আগে বেসিকটা বুঝি**

   এই table-এর প্রতিটি row একটি করে delivery: কোন product, কবে, কয়টি।

   - `F101`, `H201` হলো product-এর id।
   - `Quantity` হলো সেই delivery-তে কয়টি জিনিস গেছে।

   দুটি জিনিস গুলিয়ে ফেলবেন না: **কয়টি row** (`COUNT(*)`) আর **জিনিসের মোট সংখ্যা** (`SUM(Quantity)`)। প্রথমটি delivery গোনে, দ্বিতীয়টি জিনিস গোনে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি query কোন row ধরে আর কী পায়:

   | Option | কোন Quantity ধরল | হিসাব | ফল |
   |---|---|---|---|
   | (a) `AVG`, F101 | 3, 1 | (3 + 1) ÷ 2 | 2 |
   | (b) `COUNT(*)` | মান লাগে না, row গোনে | 4টি row | **4** |
   | (c) `SUM`, 2020-10-16 | 1, 2 | 1 + 2 | 3 |
   | (d) `MAX` | 3, 2, 1, 2 | সবচেয়ে বড় | 3 |

   4 সবচেয়ে বড়, তাই উত্তর (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) F101-এর দুই delivery-র গড় 2।
   - (c) 2020-10-16 তারিখে গেছে 1 + 2 = 3টি জিনিস।
   - (d) এক delivery-তে সবচেয়ে বেশি গেছে 3টি।

   **পরীক্ষার জন্য মনে রাখুন**

   - `COUNT(*)` সব row গোনে, `COUNT(column)` ওই column-এ `NULL` থাকা row বাদ দেয়।
   - `COUNT(DISTINCT column)` আলাদা আলাদা মান গোনে। এখানে `COUNT(DISTINCT Product id)`-এর ধারণা = 2 (F101, H201)।
   - `GROUP BY` না থাকলে aggregate query একটি মাত্র row ফেরত দেয়।
   - `WHERE` আগে row বাছে, তারপর `SUM` বা `AVG` হয়।

   </blockquote>
   </details>

10. **Consider the following Employee Table and the SQL query given:** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 185 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 995]*  
   | id | Date | Work_hour |  
   |---|---|---|  
   | 1 | 2020-10-18 | 8 |  
   | 1 | 2020-10-17 | 8 |  
   | 1 | 2020-10-16 | 9 |  
   | 2 | 2020-10-18 | 7 |  
   | 2 | 2020-10-16 | 8 |  
   | 3 | 2020-10-16 | 6 |  
   SELECT id, sum(work_hour) from Employee Where Work hour>6 Group BY ID;  
   How many rows are returned by the SQL query?  
   a) 3  
   b) 4  
   c) 2  
   d) 0

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 2।** `WHERE` id 3-এর একমাত্র row-টি বাদ দেয়, তাই result-এ থাকে শুধু id 1 আর id 2।

   **আগে বেসিকটা বুঝি**

   Table-এ লেখা আছে কোন employee (`id`) কোন দিন কত ঘণ্টা কাজ করেছে। Query-র অংশগুলো:

   - `Where Work hour>6`: শুধু সেই row রাখো যেখানে 6-এর **বেশি** ঘণ্টা। ঠিক 6 হলে চলবে না।
   - `Group BY ID`: একই id-র row গুলো এক দল করো।
   - `sum(work_hour)`: প্রতিটি দলের ঘণ্টার যোগফল।

   Group করলে প্রতিটি দলের জন্য result-এ **একটি** row আসে। আর ক্রম মনে রাখুন: আগে `WHERE`, পরে `GROUP BY`।

   **এবার প্রশ্নটা সমাধান করি**

   ![6টি row থেকে WHERE id 3-কে বাদ দেয়, তারপর GROUP BY দুটি দল বানায়; result id 1 = 25, id 2 = 15](images/database-where-then-group-by-0073.svg)
   *লাল row-টি দেখুন: 6 ঘণ্টা 6-এর বেশি নয়, তাই বাদ।*

   - ধাপ ১: `WHERE` পরীক্ষা: 8, 8, 9, 7, 8 সবই 6-এর বেশি, থাকবে। id 3-এর 6 থাকবে না, কারণ `6 > 6` মিথ্যা।
   - ধাপ ২: বাকি 5টি row-তে id আছে শুধু 1 আর 2। তাই দল 2টি।
   - ধাপ ৩: id 1-এর যোগফল 8 + 8 + 9 = 25, id 2-এর 7 + 8 = 15।
   - ধাপ ৪: Result-এ দুটি row, তাই উত্তর **2**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3 আসে `WHERE` ভুলে গেলে, বা `>`-কে `>=` ভাবলে। তখন id 3-ও থাকত।
   - (b) 4 সম্ভব নয়, পুরো table-এই আলাদা id মাত্র 3টি।
   - (d) 0 হতো কোনো row-ই শর্ত না মানলে, কিন্তু 5টি মেনেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `GROUP BY`-এর result-এ row-এর সংখ্যা = `WHERE`-এর পরে টিকে থাকা **আলাদা** মানের সংখ্যা।
   - চলার ক্রম: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`।
   - যোগফলের উপর শর্ত দিতে চাইলে `HAVING`: `HAVING SUM(work_hour) > 20` দিলে শুধু id 1 থাকত।
   - `>` মানে শুধু বড়, `>=` মানে বড় বা সমান। এই এক চিহ্নেই উত্তর বদলায়।

   </blockquote>
   </details>

## DBMS Concepts & Architecture (39)

### DBMS Concepts, Architecture & Administration (33)

1. **Which technique distributes database data across multiple nodes?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Normalization  
   B) Caching  
   C) Sharding  
   D) Indexing

   answer: C — Sharding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Sharding।** বড় database-কে টুকরো করে আলাদা আলাদা server-এ রাখার নাম sharding।

   **আগে বেসিকটা বুঝি**

   - **Node** মানে এখানে একটি server, অর্থাৎ একটি computer যেটি database-এর কাজ করে।
   - **Distribute** মানে ভাগ করে ছড়িয়ে দেওয়া।

   Data অনেক বেড়ে গেলে একটি server আর সামলাতে পারে না, জায়গাও ফুরায়, উত্তর দিতেও দেরি হয়। তখন table-এর row গুলো ভাগ করে কয়েকটি server-এ রাখা হয়। প্রতিটি টুকরোর নাম **shard**।

   ![6টি row-এর table id অনুযায়ী তিনটি node-এ ভাগ হয়ে গেছে, প্রতি node-এ 2টি row](images/database-sharding-by-id-0074.svg)
   *একই রঙের row গুলো একসঙ্গে একটি node-এ গেছে।*

   কোন row কোথায় যাবে, সেটা ঠিক করে একটি column। এর নাম **shard key**। ছবিতে shard key হলো `id`।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল কথা দুটি: data **ভাগ** হচ্ছে, আর যাচ্ছে **একাধিক node**-এ।
   - ধাপ ২: Sharding ঠিক এই কাজটিই করে। `id = 5` খুঁজতে শুধু Node 3-এ গেলেই হয়, অন্যদের বিরক্ত করতে হয় না।
   - ধাপ ৩: Data আরও বাড়লে নতুন node যোগ করা যায়। তাই উত্তর **Sharding**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Normalization table ভাগ করে ঠিকই, তবে একই তথ্য বারবার রাখা কমাতে। আলাদা server-এ ছড়ানো এর কাজ নয়।
   - (B) Caching বারবার লাগা data-র একটি copy দ্রুত memory-তে রাখে।
   - (D) Indexing বইয়ের সূচিপত্রের মতো, data তাড়াতাড়ি খুঁজতে সাহায্য করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | শব্দ | মানে |
   |---|---|
   | Sharding | row ভাগ করে আলাদা server-এ রাখা |
   | Horizontal partitioning | row ধরে ভাগ (sharding এরই একটি রূপ) |
   | Vertical partitioning | column ধরে ভাগ |
   | Replication | **একই** data-র copy একাধিক server-এ রাখা |

   - Horizontal scaling (scale out) = server-এর সংখ্যা বাড়ানো। Vertical scaling (scale up) = একই server-কে শক্তিশালী করা।
   - Sharding data ভাগ করে, replication data copy করে। এই পার্থক্যটি বেশি আসে।

   </blockquote>
   </details>

2. **A distributed store keeps serving requests on both sides of a network partition. According to the CAP theorem, which property is sacrificed?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 773]*  
   (a) Partition tolerance  
   (b) Availability  
   (c) Latency  
   (d) Consistency

   answer: d — Consistency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Consistency।** Network ভেঙে যাওয়ার পরও দুই পাশ উত্তর দিতে থাকলে দুই পাশের data আর মেলে না, অর্থাৎ consistency হারায়।

   **আগে বেসিকটা বুঝি**

   **Distributed store** মানে এমন database, যার data একাধিক server (node)-এ রাখা। Node গুলো network দিয়ে একে অপরকে নতুন data জানায়।

   **Network partition** মানে মাঝের network কেটে যাওয়া। তখন node গুলো চালু থাকে, কিন্তু একে অপরের সঙ্গে কথা বলতে পারে না।

   **CAP theorem** তিনটি গুণের কথা বলে:

   - **C, Consistency:** যে node-কেই জিজ্ঞেস করি, সবাই সর্বশেষ একই মান দেবে।
   - **A, Availability:** জিজ্ঞেস করলে উত্তর পাবই।
   - **P, Partition tolerance:** network কেটে গেলেও system চলতে থাকবে।

   Theorem-এর কথা হলো, তিনটি একসঙ্গে পুরোপুরি পাওয়া যায় না। Network কাটলে C আর A-র মধ্যে একটিকে ছাড়তে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![network partition-এর সময় Node A বলে 500, Node B বলে পুরনো 1000; দুই পাশই উত্তর দিচ্ছে কিন্তু মান আলাদা](images/database-cap-partition-stale-read-0075.svg)
   *একই account, একই সময়, দুই রকম উত্তর।*

   - ধাপ ১: "network partition" হয়েছে আর system চলছে, তাই **P** আছে।
   - ধাপ ২: "keeps serving requests on both sides", মানে দুই পাশই উত্তর দিচ্ছে, তাই **A** আছে।
   - ধাপ ৩: ধরুন balance ছিল 1000। Dhaka-র node-এ 500 তোলা হলো। Network নেই, তাই Khulna-র node জানতে পারল না, সে এখনো 1000 বলছে।
   - ধাপ ৪: দুই পাশ দুই কথা বলছে, তাই ছাড়া হলো **C**, অর্থাৎ Consistency।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Partition-এর মধ্যেও system চলছে, তাই partition tolerance আছে।
   - (b) দুই পাশই উত্তর দিচ্ছে, তাই availability আছে। এক পাশ উত্তর দেওয়া বন্ধ রাখলে এটি হতো উত্তর।
   - (c) Latency মানে উত্তর পেতে দেরি। CAP-এর তিন অক্ষরে এটি নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | Partition-এর সময় কী ছাড়ে | উদাহরণ |
   |---|---|---|
   | AP | Consistency | Cassandra, CouchDB |
   | CP | Availability | MongoDB, HBase |

   - CAP theorem-এর কথা বলেন **Eric Brewer** (2000), প্রমাণ করেন Gilbert ও Lynch (2002)।
   - AP system সাধারণত **eventual consistency** দেয়: network ঠিক হলে কিছু পরে সব node আবার এক হয়।

   </blockquote>
   </details>

3. **Whis is a relational databased management system (RDBMS)?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) MySQL  
    খ) Python  
    গ) Java  
    ঘ) Linux

   answer: ক — MySQL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) MySQL।** চারটির মধ্যে শুধু MySQL-ই table আকারে data রাখার software।

   **আগে বেসিকটা বুঝি**

   **RDBMS** মানে Relational Database Management System। ভেঙে বললে:

   - **Database** = গুছিয়ে রাখা data।
   - **Management System** = সেই data রাখা, খোঁজা, বদলানোর software।
   - **Relational** = data থাকে table-এ (table-এর আরেক নাম relation), আর এক table-এর সঙ্গে আরেক table-এর সম্পর্ক তৈরি করা যায়।

   যেমন একটি table-এ student-দের নাম, আরেকটিতে তাদের result। Student id দিয়ে দুটি জোড়া দিলে কার কত নম্বর তা এক জায়গায় দেখা যায়। এভাবে একই নাম বারবার লিখে রাখতে হয় না। RDBMS-এর সঙ্গে কথা বলার ভাষা হলো **SQL**।

   **মনে রাখার সহজ উপায়**

   MySQL নামের মধ্যেই "SQL" আছে, আর SQL হলো relational database-এর ভাষা। তাই নাম দেখেই চেনা যায়। এর প্রথম version আসে 1995 সালে। এটি open source, আর এখন Oracle-এর মালিকানায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Python একটি programming language, মানে program লেখার ভাষা।
   - (গ) Java-ও programming language।
   - (ঘ) Linux একটি operating system, মানে computer চালানোর মূল software।

   Python বা Java দিয়ে লেখা program MySQL ব্যবহার করতে পারে, কিন্তু নিজেরা database নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | পরিচিত উদাহরণ |
   |---|---|
   | RDBMS | MySQL, Oracle Database, PostgreSQL, SQL Server, SQLite |
   | NoSQL database | MongoDB, Cassandra, Redis |

   - NoSQL database সাধারণত data-কে table ছাড়া অন্যভাবে রাখে, তাই এগুলোকে RDBMS বলা হয় না।
   - Relational model-এর জনক **E. F. Codd** (1970)।
   - **LAMP** = Linux, Apache, MySQL, PHP। এখানে M হলো MySQL।

   </blockquote>
   </details>

4. **Data about data is called-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 904], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 509 (ET: ANZA)]*  
   (a) Data dictionary  
   (b) Data bank  
   (c) Meta Data  
   (d) Warehouse

   answer: c — Meta Data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Meta Data।** যে data অন্য data-র পরিচয় দেয়, তার নাম metadata।

   **আগে বেসিকটা বুঝি**

   মোবাইলে তোলা একটি ছবির কথা ভাবুন। ছবিটা হলো data। কিন্তু কবে তোলা, কোথায় তোলা, size কত MB, এগুলো ছবি নয়, ছবি **সম্পর্কে** তথ্য। এটাই metadata, মানে "data about data"।

   Database-এও তাই। ধরুন `Student` table-এ একটি row আছে `101, Rahim, 3.75`:

   | Data | Metadata |
   |---|---|
   | `101` | column-এর নাম `ID`, ধরন `INT`, এটি primary key |
   | `Rahim` | column-এর নাম `Name`, ধরন `VARCHAR(50)` |
   | `3.75` | column-এর নাম `CGPA`, ধরন `DECIMAL` |

   (**Primary key** হলো সেই column, যার মান প্রতিটি row-তে আলাদা।)

   **মনে রাখার সহজ উপায়**

   বাঁ পাশের জিনিস না থাকলে তথ্য নেই। ডান পাশের জিনিস না থাকলে বোঝাই যায় না 3.75 মানে CGPA নাকি টাকা। Data-র "পরিচয়পত্র" হলো metadata।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Data dictionary হলো সেই **জায়গা**, যেখানে DBMS metadata জমা রাখে। কাছাকাছি বলে সবচেয়ে বড় ফাঁদ: metadata হলো তথ্য, dictionary হলো তার খাতা।
   - (b) Data bank মানে অনেক data-র ভান্ডার।
   - (d) Warehouse মানে data warehouse, অনেক বছরের পুরনো data এক জায়গায় রেখে বিশ্লেষণ করার ব্যবস্থা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Metadata = data about data।
   - Data dictionary বা system catalog = metadata রাখার জায়গা।
   - **Active** data dictionary DBMS নিজেই update করে, **passive** হলে হাতে update করতে হয়।
   - Table-এর নাম, column-এর ধরন, constraint, index, কে কী দেখতে পারবে, এসবই metadata।

   </blockquote>
   </details>

5. **Which level of abstraction specifies the data and relationships between data?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Conceptual Level (Logical Level)

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Conceptual Level (Logical Level)।** Database-এ কোন কোন data আছে আর তাদের মধ্যে কী সম্পর্ক, তা বলা থাকে এই মাঝের level-এ।

   **আগে বেসিকটা বুঝি**

   **Abstraction** মানে যার যতটুকু দরকার তাকে ততটুকু দেখানো, বাকি জটিলতা লুকিয়ে রাখা। গাড়ি চালাতে steering চিনলেই হয়, engine-এর ভেতরটা জানতে হয় না। DBMS-ও data-কে তিনটি level-এ দেখায়:

   ![তিনটি level: উপরে view, মাঝে logical যেখানে Student, Enroll, Course-এর সম্পর্ক, নিচে physical](images/database-three-abstraction-levels-0078.svg)
   *মাঝের সবুজ ঘরটি দেখুন: সেখানেই table আর তাদের সম্পর্ক লেখা।*

   - **Physical level** (internal): data disk-এ **কীভাবে** রাখা, যেমন file, block, index। সবচেয়ে নিচের level।
   - **Logical level** (conceptual): **কী** data আছে, আর তাদের **সম্পর্ক** কী। মাঝের level।
   - **View level** (external): একজন ব্যবহারকারী **যতটুকু** দেখে। সবচেয়ে উপরের level।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি কথা আছে: "the data" (কী data) আর "relationships between data" (সম্পর্ক)।
   - ধাপ ২: "কীভাবে রাখা" জিজ্ঞেস করেনি, তাই physical নয়। "কে কতটুকু দেখে" জিজ্ঞেস করেনি, তাই view নয়।
   - ধাপ ৩: "কী data, কী সম্পর্ক" বলে **logical** level, বইভেদে নাম **conceptual** level। যেমন: Student আর Course আলাদা table, Enroll বলে কে কোন course নিয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Level | আরেক নাম | কোন প্রশ্নের উত্তর |
   |---|---|---|
   | Physical | internal | **কীভাবে** রাখা? |
   | Logical | conceptual | **কী** আছে, কী সম্পর্ক? |
   | View | external | **কে কতটুকু** দেখে? |

   - **Physical data independence:** রাখার ধরন বদলালেও logical level বদলাতে হয় না।
   - **Logical data independence:** logical level বদলালেও view বদলাতে হয় না। এটি পাওয়া বেশি কঠিন।
   - এই তিন ধাপের নকশার নাম **ANSI/SPARC three-schema architecture**।
   - একটি database-এ physical ও logical schema একটি করে, কিন্তু view অনেকগুলো হতে পারে।

   </blockquote>
   </details>

6. **Which level of abstraction specifies the data and the relationships between the data?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Logical level (আরেক নাম conceptual level)।** কোন data রাখা হবে আর কোন data-র সঙ্গে কোন data-র সম্পর্ক, তা ঠিক হয় এই level-এ।

   **আগে বেসিকটা বুঝি**

   একটি bank-এর database তিনজন মানুষ তিনভাবে দেখে:

   - **Teller** (কাউন্টারের কর্মী) শুধু পর্দায় account-এর balance দেখেন। কর্মচারীদের বেতন দেখেন না। এটি **view level**।
   - **Database administrator (DBA)** জানেন কোন কোন table আছে: `Customer`, `Account`, আর কোন customer-এর কোন account। এটি **logical level**।
   - **DBMS-এর ভেতরের অংশ** সামলায় data disk-এর কোন block-এ, কোন file-এ আছে। এটি **physical level**।

   এই যে প্রত্যেকের কাছ থেকে অদরকারি জটিলতা লুকানো থাকে, এর নাম **data abstraction**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "specifies the data" মানে কী কী data থাকবে, যেমন customer-এর নাম, account number, balance।
   - ধাপ ২: "relationships between the data" মানে সংযোগ, যেমন customer Rahim-এর account number 5001।
   - ধাপ ৩: Table, column, key আর সম্পর্ক ঠিক করার কাজ হয় **logical level**-এ। তাই উত্তর এটিই।

   (এই প্রশ্নে কোনো option ছাপা নেই, তাই level-এর নাম সরাসরি লিখতে হয়।)

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রশ্নে যে ইঙ্গিত থাকে | উত্তর |
   |---|---|
   | **how** data are stored, সবচেয়ে নিচের level | Physical |
   | **what** data, **relationships** | Logical / Conceptual |
   | **part** of the database, নির্দিষ্ট user, সবচেয়ে উপরের level | View / External |

   - DBA মূলত logical level নিয়ে কাজ করেন।
   - **Schema** = database-এর নকশা, সহজে বদলায় না। **Instance** = কোনো এক মুহূর্তে ভেতরের data, সব সময় বদলায়।
   - নিচের level বদলালেও উপরের level না বদলানোর গুণের নাম **data independence**।

   </blockquote>
   </details>

7. **Which of the following is not a function of a database administrator?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)]*  
   a) Database the design  
   b) Backing up the database  
   c) Query processing  
   d) User coordination

   answer: c — Query processing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Query processing।** Query চালানোর কাজটি DBMS software নিজে করে, কোনো মানুষকে করতে হয় না।

   **আগে বেসিকটা বুঝি**

   দুটি জিনিস আলাদা করে চিনতে হবে:

   - **Database administrator (DBA)** একজন **মানুষ**। পুরো database-এর দেখাশোনার দায়িত্ব তাঁর।
   - **DBMS** একটি **software**, যেমন MySQL বা Oracle। এটি data রাখে আর query-র উত্তর দেয়।

   একটি library-র কথা ভাবুন। কোন তাকে কী থাকবে, কে card পাবে, তা ঠিক করেন librarian (DBA)। আর বই খুঁজে আনার machine থাকলে সেটি হলো DBMS।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চাইছে কোনটি DBA-র কাজ **নয়**।
   - ধাপ ২: **Query processing** মানে আপনার লেখা SQL পড়া, ভুল আছে কি না দেখা, সবচেয়ে সহজ পথ বের করা, তারপর চালানো।
   - ধাপ ৩: একটি bank-এর database-এ সেকেন্ডে শত শত query আসে। কোনো মানুষের পক্ষে বসে বসে সেগুলো চালানো সম্ভব নয়। DBMS-এর ভেতরের **query processor** অংশটি নিজে থেকে এটি করে।
   - ধাপ ৪: তাই DBA-র কাজ নয় **Query processing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Database-এর নকশা (কোন table, কোন column) ঠিক করা DBA-র কাজ। ছাপায় শব্দ উল্টে গেছে, হবে "Design the database"।
   - (b) Backup মানে data-র বাড়তি copy রাখা, যাতে নষ্ট হলে ফেরানো যায়। এটিও DBA-র কাজ।
   - (d) User coordination মানে ব্যবহারকারীদের সঙ্গে যোগাযোগ রাখা, তাদের প্রয়োজন বোঝা। এটিও DBA-র কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   | DBA (মানুষ) করেন | DBMS (software) করে |
   |---|---|
   | schema তৈরি ও বদলানো | query processing |
   | data কীভাবে রাখা হবে তা ঠিক করা | transaction সামলানো |
   | কাকে কী অনুমতি দেওয়া হবে | একসঙ্গে অনেক user সামলানো (concurrency control) |
   | backup ও নিয়মিত দেখাশোনা | constraint মানা হচ্ছে কি না দেখা |

   - DBA index যোগ করে query দ্রুত করতে পারেন (tuning), কিন্তু query চালায় DBMS-ই।

   </blockquote>
   </details>

8. **Assume that you want to improve database performance and willing to see the amount of swap space. Which command you can use in LINUX OS environment?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 CMPCT 111 (ET: N/A)]*  
   a) Lsps -a  
   b) Swapinfo -m  
   c) Swapon -s  
   d) Swap -l and Swap -s

   answer: c — Swapon -s  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Swapon -s।** Linux-এ কোথায় কতটুকু swap space আছে আর কতটা খরচ হয়েছে, তা দেখায় `swapon -s`।

   **আগে বেসিকটা বুঝি**

   - **RAM** হলো computer-এর দ্রুত memory, চলতি কাজের data এখানে থাকে।
   - **Swap space** হলো disk-এর একটি অংশ। RAM ভরে গেলে operating system কিছু data সাময়িকভাবে এখানে সরিয়ে রাখে।

   পড়ার টেবিল আর আলমারির মতো। টেবিল (RAM) ভরে গেলে কিছু বই আলমারিতে (swap) রাখতে হয়। কিন্তু আলমারি থেকে বই আনতে সময় লাগে, কারণ disk RAM-এর চেয়ে অনেক ধীর। তাই database server বেশি swap করলে database ধীর হয়ে যায়। এ কারণেই DBA swap-এর অবস্থা দেখেন।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের আসল শব্দ **LINUX**। চারটি option-ই swap দেখার command, কিন্তু আলাদা আলাদা operating system-এর।
   - ধাপ ২: Linux-এর command `swapon`। `-s` মানে summary, অর্থাৎ সংক্ষেপে দেখাও:

   ```bash
   swapon -s         # cat /proc/swaps-এর মতোই তথ্য দেয়
   ```

   - ধাপ ৩: এটি প্রতিটি swap area-র নাম, ধরন, size আর কতটা ব্যবহার হয়েছে দেখায়। তাই উত্তর **Swapon -s**।

   (Linux-এ command ছোট হাতের অক্ষরে লিখতে হয়: `swapon`, `Swapon` নয়।)

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `lsps -a` IBM-এর **AIX**-এর command। সেখানে swap-কে বলে paging space।
   - (b) `swapinfo -m` **HP-UX**-এর command।
   - (d) `swap -l` আর `swap -s` **Solaris**-এর command।

   **পরীক্ষার জন্য মনে রাখুন**

   | Operating system | Swap দেখার command |
   |---|---|
   | Linux | `swapon -s`, `swapon --show`, `free`, `cat /proc/swaps` |
   | Solaris | `swap -l`, `swap -s` |
   | AIX | `lsps -a`, `lsps -s` |
   | HP-UX | `swapinfo` |

   - Linux-এ `mkswap` swap area তৈরি করে, `swapon` চালু করে, `swapoff` বন্ধ করে।

   </blockquote>
   </details>

9. **In oracle to change the DB_Block_size parameter, you need to-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 CMPCT 111 (ET: N/A)]*  
   a) Re-create the database  
   b) Alter the database  
   c) Move database to temporary  
   d) Update the table types of the database

   answer: a — Re-create the database  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Re-create the database।** Block-এর size ঠিক হয় database বানানোর সময়, পরে বদলাতে হলে database নতুন করে বানাতে হয়।

   **আগে বেসিকটা বুঝি**

   - Oracle data একটি একটি row ধরে disk থেকে আনে না, আনে **data block** ধরে। Block হলো Oracle-এর পড়া-লেখার সবচেয়ে ছোট একক, খাতার এক একটি পাতার মতো।
   - **Parameter** মানে একটি setting, যা database কীভাবে চলবে তা বলে দেয়।
   - `DB_BLOCK_SIZE` হলো সেই setting, যা বলে একটি block কত byte-এর হবে। Default 8192 byte (8 KB), আর সীমা 2048 থেকে 32768 byte।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি ছাপানো খাতার কথা ভাবুন। লেখা শুরুর পর পাতার মাপ বদলানো যায় না। নতুন মাপ চাইলে নতুন খাতা লাগে, পুরনো লেখা সেখানে তুলতে হয়।
   - ধাপ ২: Oracle-এর data file-ও ঠিক ওই মাপের block দিয়ে ভাগ করা থাকে।
   - ধাপ ৩: Oracle-এর manual-এ `DB_BLOCK_SIZE`-এর পাশে লেখা "Modifiable: No"। সেখানে বলা আছে, এটি database তৈরির সময় ঠিক করতে হবে, পরে বদলানো যাবে না।
   - ধাপ ৪: তাই নতুন size চাইলে নতুন database বানিয়ে পুরনো data সেখানে নিতে হয়, অর্থাৎ **Re-create the database**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `ALTER` দিয়ে অনেক setting বদলানো যায়, কিন্তু এটি নয়। এটিই মূল ফাঁদ।
   - (c) Database-কে temporary-তে সরানো block size বদলানোর কোনো উপায় নয়।
   - (d) Table-এর ধরন বদলালে block-এর size বদলায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `DB_BLOCK_SIZE` = standard block size, শুধু database তৈরির সময় ঠিক হয়।
   - Oracle 9i থেকে আলাদা block size-এর **tablespace** বানানো যায়, তাতে মূল `DB_BLOCK_SIZE` একই থাকে।
   - ছোট থেকে বড়: data block, extent, segment, tablespace।
   - বড় block বিশাল data একবারে পড়ার কাজে (data warehouse) ভালো, ছোট block অল্প অল্প row খোঁজার কাজে (OLTP) ভালো।

   </blockquote>
   </details>

10. **Which of the following controls the execution of application program and UI in two tier client/server architecture?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 CMPCT 111 (ET: N/A)]*  
   a) Modulation side  
   b) Server side  
   c) Host side  
   d) None of the above

   answer: c — Host side  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Host side।** Two-tier ব্যবস্থায় application program আর UI চলে user-এর নিজের computer-এ, অর্থাৎ client host-এ।

   **আগে বেসিকটা বুঝি**

   - **Client** হলো যে সেবা চায়, যেমন bank-এর teller-এর computer।
   - **Server** হলো যে সেবা দেয়, এখানে database রাখা computer।
   - **UI** (user interface) হলো পর্দা, button, form, মানে user যা দেখে আর চাপে।
   - **Application program** হলো কাজের program, যেমন টাকা জমা নেওয়ার software।
   - **Two-tier** মানে দুই স্তর: এক স্তরে client, আরেক স্তরে database server। মাঝে আর কেউ নেই।

   ![Two-tier: বাঁয়ে client host-এ UI ও application program, ডানে database server-এ query processing](images/database-two-tier-client-host-0083.svg)
   *বাঁ পাশের সবুজ ঘরে দেখুন, UI আর application program দুটোই সেখানে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন জানতে চায় application program আর UI কোন পাশে চলে।
   - ধাপ ২: ছবিতে দুটোই client-এর computer-এ। Server শুধু query চালায় আর data দেয়।
   - ধাপ ৩: বইয়ের ভাষায় উত্তর হলো "**client side**"। কিন্তু option-এ এই শব্দ নেই।
   - ধাপ ৪: **Host** মানে network-এ যুক্ত যেকোনো computer, client-এর computer-ও একটি host। তাই দেওয়া উত্তর **Host side**-কে "client host" অর্থে নিতে হয়।

   সতর্কতা: "host side" এই বিষয়ের প্রচলিত শব্দ নয়, সম্ভবত "client side" ছাপতে গিয়ে এমন হয়েছে। অন্য পরীক্ষায় option-এ "Client side" থাকলে সেটিই বেছে নেবেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Modulation মানে data-কে signal-এ রূপ দেওয়া। এটি communication-এর বিষয়, database-এর কোনো স্তর নয়।
   - (b) Server side query আর transaction সামলায়, UI নয়।
   - (d) Client-এর computer অর্থে (c) ধরা হয়েছে বলে None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Architecture | UI কোথায় | Application logic কোথায় |
   |---|---|---|
   | 2-tier | client | মূলত client |
   | 3-tier | client | মাঝের application server |

   - 2-tier-এ client **ODBC** বা **JDBC** দিয়ে সরাসরি database-এর সঙ্গে কথা বলে।
   - Client বেশি কাজ করলে তাকে **fat client** বলে, শুধু পর্দা দেখালে **thin client**।
   - 3-tier-এ বেশি user সামলানো সহজ আর নিরাপত্তা বেশি, কারণ client সরাসরি database ছোঁয় না।

   </blockquote>
   </details>

11. **LGWR process writes information into-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 112 (ET: N/A)]*  
   a) Database files  
   b) Control Files  
   c) Redo log Files  
   d) All of the above

   answer: c — Redo log Files  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Redo log Files।** LGWR মানে Log Writer। নামেই বোঝা যায়, সে log file-এ লেখে।

   **আগে বেসিকটা বুঝি**

   Oracle চলার সময় পেছনে কিছু ছোট program নিজে থেকে চলতে থাকে। এদের নাম **background process**। LGWR তাদের একটি।

   - **Redo log** হলো database-এ কী কী বদল হলো তার খাতা। যেমন "Rahim-এর balance 1000 থেকে 500 হলো"।
   - বদলগুলো প্রথমে লেখা হয় memory-র **redo log buffer**-এ। কিন্তু বিদ্যুৎ গেলে memory মুছে যায়।
   - তাই সেগুলো disk-এর **online redo log file**-এ তুলে রাখতে হয়। এই তোলার কাজটিই LGWR করে।

   Server হঠাৎ বন্ধ হয়ে গেলে Oracle এই খাতা পড়ে হারানো বদলগুলো আবার করে নেয়। "Redo" মানেই আবার করা।

   **এবার প্রশ্নটা সমাধান করি**

   ![LGWR redo log buffer থেকে online redo log file-এ লেখে; DBWn buffer cache থেকে data file-এ লেখে](images/database-lgwr-vs-dbwn-0084.svg)
   *বাঁ পাশের সবুজ পথটি LGWR-এর, ডান পাশেরটি DBWn-এর।*

   - ধাপ ১: LGWR পড়ে redo log buffer থেকে (memory)।
   - ধাপ ২: লেখে online redo log file-এ (disk)।
   - ধাপ ৩: User `COMMIT` করলে LGWR আগে log লিখে ফেলে, তারপর commit সম্পূর্ণ হয়। তাই commit করা data হারায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Database file (data file)-এ লেখে আরেকটি process, **DBWn** (Database Writer)।
   - (b) Control file-এ database-এর গঠনের তথ্য থাকে। সেখানে checkpoint-এর তথ্য লেখে **CKPT**।
   - (d) LGWR-এর কাজ redo log নিয়ে, সব file-এ লেখা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Process | কাজ |
   |---|---|
   | LGWR | redo log buffer থেকে redo log file-এ লেখে |
   | DBWn | বদলানো data block data file-এ লেখে |
   | CKPT | checkpoint-এর তথ্য control file ও data file-এ লেখে |
   | ARCn | ভরে যাওয়া redo log-এর copy রাখে |
   | SMON | crash-এর পর instance ঠিক করে |
   | PMON | ব্যর্থ user process-এর পরে পরিষ্কার করে |

   - LGWR লেখে: `COMMIT`-এ, প্রতি 3 সেকেন্ডে, buffer এক-তৃতীয়াংশ ভরলে, আর DBWn লেখার আগে।

   </blockquote>
   </details>

12. **Data integrity problems in a DBMS is caused due to-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 114 (ET: N/A)]*  
   a) Missing Data  
   b) Data inconsistency  
   c) Data Redundancy  
   d) Security constraints

   answer: c — Data Redundancy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Data Redundancy।** একই তথ্য অনেক জায়গায় থাকলে এক জায়গায় বদলে অন্য জায়গায় ভুলে যাওয়া হয়, আর তাতেই data ভুল হয়ে পড়ে।

   **আগে বেসিকটা বুঝি**

   - **Data integrity** = data সঠিক আর পরস্পরের সঙ্গে মিল আছে।
   - **Data redundancy** = একই তথ্য অকারণে একাধিক জায়গায় রাখা।
   - **Data inconsistency** = একই জিনিসের দুই জায়গায় দুই রকম মান।

   ![Customers file-এ Rahim-এর ঠিকানা Sylhet, Orders file-এ এখনো Dhaka; redundancy থেকে inconsistency](images/database-redundancy-two-addresses-0085.svg)
   *একজন মানুষ, দুই ঠিকানা। কোনটি ঠিক, database বলতে পারে না।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Rahim-এর ঠিকানা দুই file-এ রাখা ছিল, এটি **redundancy**।
   - ধাপ ২: Rahim Sylhet-এ চলে গেলেন। একটি file বদলানো হলো, অন্যটি হলো না। এখন দুই মান আলাদা, এটি **inconsistency**।
   - ধাপ ৩: Data আর ভরসা করার মতো রইল না, অর্থাৎ **integrity** নষ্ট।
   - ধাপ ৪: প্রশ্ন জানতে চায় সমস্যাটি কিসের **কারণে** (caused due to)। শুরুর কারণ হলো **redundancy**।

   ঠিকানা এক জায়গায় থাকলে দুই রকম হওয়ার সুযোগই থাকত না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Missing data মানে কিছু তথ্য দেওয়া নেই। এটিও সমস্যা, তবে বইয়ে integrity সমস্যার মূল কারণ হিসেবে redundancy-র কথাই বলা হয়।
   - (b) Inconsistency হলো **ফল**, কারণ নয়। সবচেয়ে বড় ফাঁদ এটিই।
   - (d) Security constraint ঠিক করে কে data দেখতে বা বদলাতে পারবে। এটি সমস্যা তৈরি করে না, বরং data রক্ষা করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রমটি মনে রাখুন: redundancy, তারপর inconsistency, তারপর integrity নষ্ট।
   - Redundancy থেকে তিনটি **anomaly** (অসুবিধা) হয়: insert, update, delete anomaly।
   - Redundancy কমানোর উপায় **normalization**, মানে table এমনভাবে ভাগ করা যাতে একটি তথ্য এক জায়গায় থাকে।
   - Integrity রক্ষার নিয়ম: primary key `NULL` হবে না (entity integrity), foreign key অন্য table-এ থাকা মানকেই দেখাবে (referential integrity)।

   </blockquote>
   </details>

13. **A collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints, is known as-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 114 (ET: N/A)]*  
   a) Data organization  
   b) Data Binding  
   c) Data schemas  
   d) Data models

   answer: d — Data models  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Data models।** Data, তার সম্পর্ক, অর্থ আর নিয়ম বর্ণনা করার ধারণাগুলোকে একসঙ্গে data model বলে।

   **আগে বেসিকটা বুঝি**

   বাড়ি বানানোর আগে architect কাগজে নকশা আঁকেন। আঁকার জন্য তাঁর কিছু চিহ্ন লাগে: দেয়ালের চিহ্ন, দরজার চিহ্ন। Database বানানোর আগেও তেমন কিছু ধারণা লাগে, যা দিয়ে data-কে বর্ণনা করা যায়। সেই ধারণার বাক্সটিই **data model**।

   প্রশ্নের সংজ্ঞাটি একটি university-র database দিয়ে মিলিয়ে দেখি:

   | সংজ্ঞার কথা | মানে | উদাহরণ |
   |---|---|---|
   | data | কী রাখা হবে | student, course |
   | data relationships | সম্পর্ক | student একটি course **নেয়** |
   | data semantics | data-র অর্থ | `3.75` মানে CGPA, টাকা নয় |
   | consistency constraints | data-কে যে নিয়ম মানতে হবে | CGPA 0 থেকে 4-এর মধ্যে |

   **মনে রাখার সহজ উপায়**

   "collection of conceptual **tools**" কথাটি দেখলেই data model। এটি Silberschatz-এর Database System Concepts বইয়ের সংজ্ঞা, পরীক্ষায় প্রায় হুবহু আসে। Model হলো আঁকার **হাতিয়ার**, আর schema হলো সেই হাতিয়ার দিয়ে আঁকা একটি নির্দিষ্ট **নকশা**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Data organization মানে data গুছিয়ে রাখা। সাধারণ কথা, এই সংজ্ঞার নাম নয়।
   - (b) Data binding হলো programming-এর কাজ, যেমন পর্দার একটি ঘরকে কোনো variable-এর সঙ্গে জুড়ে দেওয়া।
   - (c) Data schema একটি নির্দিষ্ট database-এর নকশা। সেটি আঁকা হয় data model ব্যবহার করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Data model | মূল কথা |
   |---|---|
   | Relational | data থাকে table-এ (E. F. Codd, 1970) |
   | Entity-Relationship (ER) | entity আর তাদের সম্পর্ক, নকশার কাজে (Peter Chen, 1976) |
   | Hierarchical | গাছের মতো, একজন parent-এর অনেক child |
   | Network | graph-এর মতো, একজনের একাধিক parent হতে পারে |
   | Semi-structured | XML, JSON |

   </blockquote>
   </details>

14. **Which is the oracle component that contains the memory structures and background process?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 117 (ET: N/A)]*  
   a) Instance  
   b) Server  
   c) SGA  
   d) Database files

   answer: a — Instance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Instance।** Oracle-এর যে অংশে memory structure আর background process একসঙ্গে থাকে, তার নাম instance।

   **আগে বেসিকটা বুঝি**

   Oracle-এ "database" আর "instance" এক জিনিস নয়:

   - **Database** = disk-এ থাকা **file** গুলো। Server বন্ধ থাকলেও এগুলো থাকে।
   - **Instance** = Oracle চালু করলে computer-এর memory-তে যা চলতে শুরু করে।

   একটি দোকানের মতো ভাবুন। গুদামের মাল হলো database। আর দোকান খোলার পর যে কর্মচারী আর কাজের টেবিল থাকে, সেটি instance।

   ![Instance-এর ভেতরে SGA ও background process, disk-এ database-এর data file, control file, redo log file](images/database-oracle-instance-vs-files-0087.svg)
   *বাঁ পাশের সবুজ ঘরটিই instance: দুটি অংশ একসঙ্গে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন দুটি জিনিস একসঙ্গে চাইছে: **memory structures** আর **background process**।
   - ধাপ ২: Memory structure হলো মূলত **SGA** (System Global Area), সবার ব্যবহার করা একটি বড় memory এলাকা।
   - ধাপ ৩: Background process হলো পেছনে চলা ছোট program, যেমন DBWn (data file-এ লেখে), LGWR (redo log-এ লেখে)।
   - ধাপ ৪: SGA + background process = **Instance**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Oracle server বলতে instance **আর** database দুটো মিলিয়ে বোঝায়, তাই এটি বেশি বড়।
   - (c) SGA শুধু memory-র অংশ, এতে background process নেই, তাই এটি অর্ধেক উত্তর।
   - (d) Database files থাকে disk-এ, memory-তে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | ভেতরে কী |
   |---|---|
   | Instance | SGA + background process |
   | SGA | buffer cache, shared pool, redo log buffer |
   | PGA | প্রতিটি server process-এর নিজস্ব memory |
   | Database | data file, control file, redo log file |

   - চালু হওয়ার ধাপ: `NOMOUNT` (instance চালু), `MOUNT` (control file পড়া), `OPEN` (database ব্যবহারের জন্য খোলা)।
   - **Oracle RAC**-এ একটি database-কে একাধিক instance একসঙ্গে চালায়।

   </blockquote>
   </details>

15. **The three different application logic components are which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 117 (ET: N/A)]*  
   a) Presentation, Client, and Storage  
   b) Presentation, Client, and Processing  
   c) Presentation, Processing, and Storage  
   d) Presentation, Processing, and Network

   answer: c — Presentation, Processing, and Storage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Presentation, Processing, and Storage।** যেকোনো application তিন ধরনের কাজ করে: দেখানো, হিসাব করা আর জমা রাখা।

   **আগে বেসিকটা বুঝি**

   **Application logic** মানে একটি software-এর ভেতরে যে যে কাজ হয়। ATM থেকে 500 টাকা তোলার সময় কী হয় দেখুন:

   | যা ঘটে | কোন ধরনের কাজ |
   |---|---|
   | পর্দায় menu দেখায়, আপনি 500 চাপেন | **Presentation** (দেখানো ও নেওয়া) |
   | Balance যথেষ্ট কি না দেখে, 1000 − 500 হিসাব করে | **Processing** (নিয়ম ও হিসাব) |
   | নতুন balance 500 database-এ লিখে রাখে | **Storage** (জমা রাখা ও খুঁজে আনা) |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চাইছে logic-এর তিনটি অংশ, মানে তিনটি **কাজ**, কোনো যন্ত্র বা জায়গার নাম নয়।
   - ধাপ ২: উপরের তিনটি কাজ: Presentation, Processing, Storage।
   - ধাপ ৩: তাই উত্তর (c)।

   ভুল option গুলোতে "Client" আর "Network" ঢোকানো আছে। এগুলো কাজ নয়। Client একটি computer, network হলো সংযোগ। এটুকু ধরলেই (a), (b), (d) একসঙ্গে বাদ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Client হলো যেখানে কাজ চলে সেই computer, কাজের ধরন নয়। Processing-ও বাদ পড়েছে।
   - (b) আবার Client আছে, আর Storage নেই।
   - (d) Network দুই computer-কে জোড়ে, logic-এর অংশ নয়। Storage-ও নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   কোন কাজ কোথায় চলে, তা দিয়েই client/server ব্যবস্থার ধরন ঠিক হয়:

   | ব্যবস্থা | Presentation | Processing | Storage |
   |---|---|---|---|
   | Fat client (2-tier) | client | client | server |
   | Thin client (2-tier) | client | server | server |
   | 3-tier | client | application server | database server |

   - Presentation = UI, processing = business logic, storage = database-এর কাজ।
   - Storage সাধারণত server-এই থাকে।

   </blockquote>
   </details>

16. **Of the functions provided by a DBMS. Which of the following is a means for achieving protection for data confidentiality?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 117 (ET: N/A)]*  
   a) Checking referential constraints when the data is updated  
   b) Managing a transaction that combines a series of processes as a logical Unit.  
   c) Managing the data access rights of users.  
   d) Placing an exclusive lock on the data before it is updated

   answer: c — Managing the data access rights of users.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Managing the data access rights of users.** কে কোন data দেখতে পারবে তা ঠিক করে দিলে গোপন data গোপন থাকে।

   **আগে বেসিকটা বুঝি**

   Data নিরাপদ রাখার তিনটি লক্ষ্য আছে, একসঙ্গে বলে **CIA triad**:

   - **Confidentiality** = গোপনীয়তা। যার দেখার অনুমতি নেই, সে দেখতে পারবে না।
   - **Integrity** = সঠিকতা। Data ভুলভাবে বদলাবে না।
   - **Availability** = দরকারের সময় data পাওয়া যাবে।

   প্রশ্নে আছে "data **confidentiality**", তাই খুঁজব কোন কাজটি অননুমোদিত লোককে data **দেখা** থেকে আটকায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Access right মানে অনুমতি: কে পড়তে পারবে, কে বদলাতে পারবে।
   - ধাপ ২: SQL-এ অনুমতি দেয় `GRANT`, ফেরত নেয় `REVOKE`:

   ```sql
   GRANT SELECT ON Account TO teller;      -- teller এখন দেখতে পারবে
   REVOKE SELECT ON Account FROM teller;   -- আর পারবে না
   ```

   - ধাপ ৩: যার `SELECT` অনুমতি নেই, সে `Account` table-এর balance দেখতে পারে না। গোপনীয়তা রক্ষা হলো। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   প্রতিটি option DBMS-এর আসল কাজ, কিন্তু রক্ষা করে অন্য কিছু:

   - (a) Referential constraint দেখে এক table-এর মান অন্য table-এ সত্যিই আছে কি না। এটি **integrity** রক্ষা করে।
   - (b) Transaction কয়েকটি কাজকে এক করে: হয় সব হবে, নয় কিছুই হবে না। এর নাম **atomicity**।
   - (d) Exclusive lock একজন data বদলানোর সময় অন্যদের অপেক্ষা করায়। এটি **concurrency control**, একসঙ্গে অনেকের কাজ সামলানো।

   **পরীক্ষার জন্য মনে রাখুন**

   | DBMS-এর কাজ | কী রক্ষা করে |
   |---|---|
   | Access right, view, encryption | Confidentiality |
   | Primary key, foreign key, `CHECK` | Integrity |
   | Transaction | Atomicity (সব অথবা কিছুই না) |
   | Lock | একসঙ্গে চলা কাজের সঠিকতা |
   | Backup | Availability |

   - `GRANT` ও `REVOKE` হলো **DCL** (Data Control Language)।
   - ভালো নিয়ম: প্রত্যেককে শুধু তার কাজের জন্য যতটুকু লাগে ততটুকু অনুমতি দেওয়া (least privilege)।

   </blockquote>
   </details>

17. **Oracle materialized views or SNAPSHOTS is used-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 118 (ET: N/A)]*  
   a) Hiding data from users  
   b) Dynamic data replication  
   c) Table Space Reduction  
   d) Data Abstraction

   answer: b — Dynamic data replication  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Dynamic data replication।** Materialized view এক জায়গার data-র কপি আরেক জায়গায় রাখে, আর সেই কপি নিয়মিত হালনাগাদ করে।

   **আগে বেসিকটা বুঝি**

   - **View:** একটি জমা রাখা query। এর নিজের কোনো data নেই। প্রতিবার দেখতে চাইলে query-টি নতুন করে চলে।
   - **Materialized view:** এটিও query থেকে তৈরি, কিন্তু query-র **result**-টা সত্যি সত্যি disk-এ রেখে দেয়। Oracle-এর পুরোনো version-এ এর নাম ছিল **snapshot**। নামটা মানানসই: কোনো এক মুহূর্তের table-এর ছবি তুলে রাখা।
   - **Refresh:** আসল table বদলালে ছবিটা পুরোনো হয়ে যায়। তখন কপিটাকে আবার মিলিয়ে নেওয়ার নাম refresh।
   - **Replication:** একই data-র কপি একাধিক জায়গায় রাখা।

   ![ঢাকার master site থেকে চট্টগ্রাম ও খুলনার materialized view-তে refresh হয়ে কপি যাচ্ছে; সেখানকার user কাছের কপিই পড়ে](images/database-materialized-view-replication-0090.svg)
   *সবুজ তীর দুটি দেখুন: আসল table-এর data refresh হয়ে দূরের দুই site-এ যাচ্ছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন আসল table আছে ঢাকায়। খুলনার user প্রতিবার ঢাকা থেকে data আনলে network-এ চাপ পড়ে।
   - ধাপ ২: তাই খুলনায় একটি materialized view রাখা হলো। User কাছের কপি থেকেই দ্রুত উত্তর পায়।
   - ধাপ ৩: ঢাকায় data বদলালে refresh কপিটাকেও বদলে দেয়। কপি থেমে থাকে না বলেই একে **dynamic** data replication বলা হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) User-এর কাছ থেকে data লুকানো হয় সাধারণ view আর privilege (অনুমতি) দিয়ে।
   - (c) জায়গা কমে না, উল্টো বাড়তি জায়গা লাগে, কারণ data-র একটি কপি জমা থাকে।
   - (d) Data abstraction মানে ভেতরের জটিলতা আড়াল করা। এটি three-level architecture-এর ধারণা।

   **পরীক্ষার জন্য মনে রাখুন**

   | | View | Materialized view |
   |---|---|---|
   | Data জমা রাখে? | না | হ্যাঁ |
   | সবসময় টাটকা? | হ্যাঁ | শেষ refresh পর্যন্ত |
   | মূল কাজ | নিরাপত্তা, সহজ query | replication, data warehouse-এর summary |

   - **COMPLETE** refresh: query পুরোটা আবার চালায়।
   - **FAST** refresh: শুধু বদলে যাওয়া অংশ আনে। এর জন্য সাধারণত master table-এ materialized view log লাগে।
   - **FORCE** refresh: আগে FAST চেষ্টা করে, না পারলে COMPLETE।

   </blockquote>
   </details>

18. **A distributed database has which of the following advantages over a centralized database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 118 (ET: N/A)]*  
   a) Software cost  
   b) Software complexity  
   c) Slow Response  
   d) Modular growth

   answer: d — Modular growth  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Modular growth।** Distributed database-কে একটু একটু করে বড় করা যায়: দরকার হলে শুধু নতুন একটি site যোগ করলেই চলে।

   **আগে বেসিকটা বুঝি**

   - **Centralized database:** সব data এক জায়গায়, একটি site-এ।
   - **Distributed database:** data কয়েকটি site-এ ভাগ করা, site-গুলো network দিয়ে যুক্ত। কিন্তু user-এর কাছে মনে হয় একটিই database।
   - **Modular growth:** module মানে আলাদা একটি অংশ। Modular growth মানে পুরোটা না বদলে অংশ জুড়ে জুড়ে বড় হওয়া।

   ![Centralized system-এ জায়গা শেষ হলে বড় machine লাগে; distributed system-এ network-এ শুধু Site 3 যোগ হয়](images/database-modular-growth-0091.svg)
   *ডান পাশের সবুজ ঘরটি দেখুন: নতুন site এলো, পুরোনো দুটিতে হাত পড়ল না।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি bank-এর নতুন শাখা খোলা হলো, data বেড়ে গেল।
   - ধাপ ২: Centralized হলে মূল server-টাই বড় করতে হবে। সেই সময় সবার কাজ আটকে যেতে পারে।
   - ধাপ ৩: Distributed হলে নতুন শাখায় একটি server বসিয়ে network-এ জুড়ে দিলেই হলো। চালু site-গুলো চলতে থাকে।
   - ধাপ ৪: চার অপশনের মধ্যে এটিই সুবিধা। বাকি তিনটি আসলে অসুবিধার কথা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Software cost: অনেক site সামলানোর software-এর দাম সাধারণত **বেশি**, তাই এটি অসুবিধা।
   - (b) Software complexity: data কোথায় আছে, সব কপি মিলছে কি না, এসব দেখতে হয় বলে software **বেশি জটিল**। এটিও অসুবিধা।
   - (c) Slow response: ধীর হওয়া কখনো সুবিধা নয়। বরং data কাছে থাকলে উত্তর আসে **দ্রুত**।

   **পরীক্ষার জন্য মনে রাখুন**

   | সুবিধা | অসুবিধা |
   |---|---|
   | Reliability ও availability বেশি: একটি site বন্ধ হলেও বাকিগুলো চলে | Software-এর খরচ ও জটিলতা |
   | Local control: নিজের data নিজের হাতে | Site-গুলোর মধ্যে বাড়তি message আদানপ্রদান |
   | Modular growth | Data integrity রাখা কঠিন |
   | কাছের data-তে দ্রুত response | ভুলভাবে ভাগ করলে response ধীর |

   - Data ভাগ করার উপায় দুটি: **fragmentation** (table টুকরো করা) ও **replication** (কপি রাখা)।

   </blockquote>
   </details>

19. **Which one of the following is a No-SQL Database?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 103 (ET: N/A)], [Senior Officer (IT) 2021 NPU PreliAna 366], [NPU PreliAna clouditorg exam], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 928]*  
   (a) MongoDB  
   (b) CasperDB  
   (c) ZBase  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All of the above।** MongoDB, CasperDB আর ZBase, তিনটির কোনোটিই relational table-এ data রাখে না, তাই তিনটিই NoSQL।

   **আগে বেসিকটা বুঝি**

   - **Relational database** data রাখে table-এ। আগে থেকে column ঠিক করা থাকে, আর কাজ চলে SQL ভাষায়। যেমন MySQL, Oracle।
   - **NoSQL** মানে "Not only SQL"। এগুলো table-এর বদলে অন্যভাবে data রাখে, যেমন document বা key-value জোড়া। তাই এক record-এ যা যা তথ্য আছে, আরেকটিতে তা না-ও থাকতে পারে।

   একই মানুষের তথ্য দুইভাবে রাখলে পার্থক্যটা চোখে পড়ে:

   | ধরন | যেভাবে থাকে |
   |---|---|
   | Relational table | `id=1`, `name=Rina`, `phone=NULL` (সব column থাকতেই হয়) |
   | Document | `{"id": 1, "name": "Rina", "hobby": ["chess"]}` |
   | Key-value | key `user:1`, value `Rina` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **MongoDB** JSON-এর মতো document রাখে। অনেক document মিলে হয় একটি collection। সবচেয়ে পরিচিত NoSQL এটি।
   - ধাপ ২: **CasperDB** ছোট একটি Java library। এটি memory-তে JSON object-এর collection রাখে, MongoDB-র ধারণা থেকেই নেওয়া। অর্থাৎ NoSQL।
   - ধাপ ৩: **ZBase** হলো game কোম্পানি Zynga-র distributed key-value store। Membase নামের আরেক NoSQL থেকে এটি তৈরি।
   - ধাপ ৪: তিনটিই মিলে গেল, তাই উত্তর "All of the above"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) MongoDB নিজে ঠিক, কিন্তু শুধু এটি বাছলে বাকি দুটি বাদ পড়ে। নামটা চেনা বলে সবাই এখানেই ভুল করে।
   - (b), (c) একই কারণ: প্রতিটি একটি করে নাম বলে, অথচ তিনটিই সঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   | NoSQL-এর ধরন | উদাহরণ |
   |---|---|
   | Document | MongoDB, CouchDB |
   | Key-value | Redis, DynamoDB, Riak, ZBase |
   | Wide-column | Cassandra, HBase |
   | Graph | Neo4j |

   - অপশনে একটি মাত্র NoSQL আর বাকিগুলো MySQL, Oracle ধরনের হলে সোজা MongoDB-ই উত্তর।
   - MongoDB document রাখে **BSON** (Binary JSON) format-এ।

   </blockquote>
   </details>

20. **Which one of the following statements is true with respect to a Database Management System?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 932]*  
   (a) Super key and candidate keys are similar  
   (b) Candidate keys and Unique Keys are similar  
   (c) Unique Keys and Primary Keys are similar  
   (d) Candidate keys and Primary keys are similar

   answer: b — Candidate keys and Unique Keys are similar  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Candidate keys and Unique Keys are similar।** দুটিই একটি row-কে আলাদা করে চেনায়, আর একটি table-এ দুটিই একাধিক থাকতে পারে।

   **আগে বেসিকটা বুঝি**

   **Key** মানে এমন column (বা কয়েকটি column), যার মান দেখে একটি row চেনা যায়। এই table-টি ধরুন:

   | roll | nid | name |
   |---|---|---|
   | 1 | 9001 | Rina |
   | 2 | 9002 | Karim |
   | 3 | 9003 | Rina |

   - **Super key:** row চেনাতে পারে এমন যেকোনো column-এর দল। বাড়তি column থাকলেও সমস্যা নেই। যেমন `{roll}`, `{nid}`, `{roll, name}`।
   - **Candidate key:** যে super key-তে বাড়তি কিছু নেই। এখানে `{roll}` আর `{nid}`। `{roll, name}` নয়, কারণ `name` বাদ দিলেও চেনা যায়।
   - **Primary key:** candidate key-গুলোর মধ্যে বেছে নেওয়া **একটি**, ধরুন `roll`।
   - **Alternate key:** যেটি বাছা হলো না, এখানে `nid`। SQL-এ এতে `UNIQUE` লেখা হয়, তাই একে **unique key** বলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `nid` একই সঙ্গে candidate key আর unique key। দুটির কাজ এক: মান যেন দুবার না আসে।
   - ধাপ ২: সংখ্যাও মেলে, দুটিই এক table-এ অনেকগুলো হতে পারে।
   - ধাপ ৩: তাই চারটির মধ্যে (b) সবচেয়ে মানানসই। "Similar" মানে হুবহু এক নয়: SQL-এর `UNIQUE` column-এ সাধারণত `NULL` রাখা যায়, candidate key-তে তত্ত্ব অনুযায়ী নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Super key-তে বাড়তি column থাকতে পারে, candidate key-তে পারে না।
   - (c) Primary key-তে `NULL` চলে না এবং table-এ একটিই থাকে। Unique key-তে সাধারণত `NULL` চলে, থাকেও অনেকগুলো।
   - (d) Candidate key অনেকগুলো হতে পারে, primary key তাদের মধ্যে মাত্র একটি।

   **পরীক্ষার জন্য মনে রাখুন**

   | Key | বাড়তি column? | NULL? | এক table-এ কয়টি |
   |---|---|---|---|
   | Super | থাকতে পারে | - | অনেক |
   | Candidate | না | না | এক বা একাধিক |
   | Primary | না | না | একটি |
   | Unique | - | সাধারণত চলে | অনেক |
   | Foreign | - | চলে | অনেক |

   - প্রতিটি primary key একটি candidate key, আর প্রতিটি candidate key একটি super key। উল্টোটা সবসময় সত্য নয়।

   </blockquote>
   </details>

21. **In Oracle DBMS, LGWR process is a-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 100 (ET: N/A)], [Senior Officer (IT) 2021 NPU PreliAna 366], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 925]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

   answer: b — Background Process  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Background Process।** LGWR database চালু হওয়ার সঙ্গে নিজে থেকেই চালু হয় এবং আড়ালে থেকে সবার জন্য কাজ করে।

   **আগে বেসিকটা বুঝি**

   **LGWR** মানে **Log Writer**। নামের দুটি অংশ:

   - **Log:** database-এ যা যা বদলায়, তার লিখিত হিসাব। Oracle-এ একে বলে **redo log**। বিদ্যুৎ চলে গেলে এই হিসাব দেখে হারানো কাজ আবার করা যায়।
   - **Writer:** যে লেখে। হিসাবটা প্রথমে memory-তে (redo log buffer) জমে, LGWR সেটি disk-এর online redo log file-এ লিখে দেয়।

   Oracle-এ process (চলন্ত program) মূলত দুই দলের:

   | দল | কার জন্য কাজ করে | উদাহরণ |
   |---|---|---|
   | Foreground (server process) | একজন user-এর SQL চালায় | আপনার `SELECT` চালানো process |
   | Background | পুরো database-এর দেখাশোনা করে | LGWR, DBW, SMON |

   একটি হোটেলের কথা ভাবুন। Waiter একজন অতিথির order নেয় (foreground)। রান্নাঘরের হিসাবরক্ষক কোনো একজন অতিথির নয়, সবার হিসাব লেখে (background)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: LGWR কি কোনো একজন user-এর জন্য চালু হয়? না, database instance চালু হলেই চালু হয়।
   - ধাপ ২: সে সব user-এর পরিবর্তনের হিসাব লেখে, আড়ালে থেকে।
   - ধাপ ৩: তাই এটি background process। Oracle-এর তালিকায় এটি **mandatory**, অর্থাৎ থাকতেই হবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Foreground process একজন user-এর session সামলায়, LGWR পুরো instance-এর।
   - (c) "High Priority Process" নামে Oracle-এর process-এর কোনো ভাগ নেই।
   - (d) Batch process মানে অনেক কাজ জমিয়ে একসাথে চালানো। LGWR সারাক্ষণ চলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - LGWR লেখে যখন: user `COMMIT` করে, 3 second পার হয়, redo log buffer এক-তৃতীয়াংশ ভরে, 1 MB জমে, অথবা DBW-র data লেখার আগে।
   - **DBW** (Database Writer): বদলানো data block লেখে data file-এ।
   - **CKPT**: checkpoint-এর তথ্য control file ও data file-এর header-এ লেখে।
   - **SMON**: চালু হওয়ার সময় instance recovery করে। **PMON**: নষ্ট process-এর lock ও জায়গা ছাড়ায়।
   - **ARCn**: ভরা redo log-এর কপি রাখে। **RECO**: distributed transaction-এর অমীমাংসিত কাজ মেটায়।

   </blockquote>
   </details>

22. **Running the given task in less time by increasing the degree of parallelism in DBMS is called ________.** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 174 (ET: N/A)]*  
   a) scale up  
   b) roll up  
   c) speedup  
   d) Data Warehouse

   answer: c — speedup  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) speedup।** কাজ একই রেখে বেশি processor লাগিয়ে তাড়াতাড়ি শেষ করার নামই speedup।

   **আগে বেসিকটা বুঝি**

   একটি বড় table থেকে হিসাব বের করতে একটি processor-এর অনেক সময় লাগে। কাজটা কয়েকটি processor বা disk-এ ভাগ করে একসাথে চালানো যায়। একে বলে **parallelism**, আর কয়টি একসাথে চলছে সেটি হলো **degree of parallelism**।

   Processor বাড়িয়ে দুই রকম লাভ হতে পারে:

   - **Speedup:** কাজ আগেরটাই, সময় কমে।
   - **Scaleup:** কাজ বড় হয়, processor-ও সেই অনুপাতে বাড়ে, সময় আগের মতোই থাকে।

   ![বামে speedup: 100 GB কাজ 60 s থেকে 30 s; ডানে scaleup: 200 GB কাজও 60 s-এ শেষ](images/database-speedup-vs-scaleup-0095.svg)
   *দুই পাশের data-র পরিমাণ মিলিয়ে দেখুন: বামে 100 GB-ই আছে, ডানে 200 GB হয়েছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**the given task**", মানে কাজটা নির্দিষ্ট, বড় হচ্ছে না।
   - ধাপ ২: "**in less time**", মানে সময় কমছে।
   - ধাপ ৩: একই কাজ, কম সময়। এটাই speedup।

   ছবির হিসাবে 60 s-এর কাজ 30 s-এ শেষ হলো, তাই:

   $$\text{Speedup} = \frac{60}{30} = 2$$

   2 গুণ processor-এ ঠিক 2 গুণ দ্রুত হলে তাকে **linear speedup** বলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Scale up-এ কাজও বড় হয়, আর সময় একই থাকে। নাম কাছাকাছি বলে ভুল বেশি হয়।
   - (b) Roll up হলো OLAP-এর (data বিশ্লেষণের) কাজ: ছোট হিসাব জুড়ে বড় হিসাব, যেমন জেলা থেকে বিভাগ।
   - (d) Data Warehouse হলো বিশ্লেষণের জন্য পুরোনো data-র বড় ভান্ডার।

   **পরীক্ষার জন্য মনে রাখুন**

   - Speedup = ছোট system-এর সময় ÷ বড় system-এর সময়।
   - একই কাজ, কম সময় = **speedup**। বড় কাজ, একই সময় = **scaleup**।
   - বাস্তবে পুরো লাভ পাওয়া যায় না তিন কারণে: **startup cost** (অনেক process চালু করার সময়), **interference** (একই disk বা memory নিয়ে টানাটানি), **skew** (কাজ সমান ভাগ না হওয়া)।

   </blockquote>
   </details>

23. **The collection of information stored in the database at a particular moment is called-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 987]*  
   a) Schema  
   b) Instance  
   c) Relation  
   d) Record

   answer: b — Instance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Instance।** ঠিক এই মুহূর্তে database-এ যে data আছে, সেটাই instance।

   **আগে বেসিকটা বুঝি**

   একটি database-কে দুই দিক থেকে দেখা যায়:

   - **Schema:** নকশা। কোন table আছে, কোন column আছে, কোনটিতে সংখ্যা আর কোনটিতে লেখা বসবে।
   - **Instance:** সেই নকশার ভেতরে এখন যে data বসে আছে।

   যেমন `student(roll, name)` হলো schema। এর instance সময়ের সঙ্গে বদলায়:

   | সময় | ভেতরের data (instance) | Schema |
   |---|---|---|
   | সকাল ১০টা | (1, Rina) | `student(roll, name)` |
   | সকাল ১১টা, একজন ভর্তি হলো | (1, Rina), (2, Karim) | `student(roll, name)` |

   সকাল ১০টা আর ১১টার instance আলাদা, কিন্তু schema একই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "**information stored**" মানে নকশা নয়, ভেতরের data।
   - ধাপ ২: "**at a particular moment**" মানে একটি সময়ের ছবি। পরের মুহূর্তেই বদলাতে পারে।
   - ধাপ ৩: দুটি মিলিয়ে পাওয়া যায় instance। এজন্যই এর আরেক নাম **snapshot** বা **database state**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Schema হলো নকশা, এতে data থাকে না। এটি কদাচিৎ বদলায়।
   - (c) Relation মানে একটি table। প্রশ্ন পুরো database-এর data নিয়ে।
   - (d) Record মানে মাত্র একটি row, যেমন (1, Rina)।

   **পরীক্ষার জন্য মনে রাখুন**

   - C-র সঙ্গে মিলিয়ে নিন: `int x;` লেখাটা schema-র মতো, আর এখন `x`-এর মান 5 হলে সেই 5 হলো instance-এর মতো।
   - Schema = **intension**, instance = **extension**।
   - `INSERT`, `UPDATE`, `DELETE` instance বদলায়। `CREATE`, `ALTER`, `DROP` schema বদলায়।
   - Oracle-এ "instance" শব্দের আলাদা মানে আছে: memory আর background process মিলিয়ে চলন্ত অংশটি।

   </blockquote>
   </details>

24. **Which of the following term refers to the degree to which data in a database system are accurate and correct?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 217 (ET: AUST)]*  
   A) Data integrity  
   B) Data security  
   C) Data Validity  
   D) None of these

   answer: A — Data integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Data integrity।** Database-এর data কতটা নির্ভুল ও সঠিক, সেটাই বলে data integrity।

   **আগে বেসিকটা বুঝি**

   **Integrity** শব্দের সহজ মানে অটুট ও বিশ্বাসযোগ্য থাকা। Data integrity আছে মানে data-র উপর ভরসা করা যায়। ভুল data কেমন হয় দেখুন:

   | acc_no | balance | branch | সমস্যা |
   |---|---|---|---|
   | 101 | 5000 | ঢাকা | ঠিক আছে |
   | 101 | 700 | খুলনা | একই acc_no দুবার |
   | 103 | -900 | ঢাকা | জমা কখনো ঋণাত্মক হওয়ার কথা নয় |
   | 104 | 300 | চাঁদ | এই নামে কোনো branch-ই নেই |

   DBMS যেন এমন data ঢুকতেই না দেয়, তার জন্য table বানানোর সময় নিয়ম লিখে দেওয়া হয়। এগুলোর নাম **integrity constraint**:

   ```sql
   CREATE TABLE account (
     acc_no  INT PRIMARY KEY,
     balance DECIMAL(12,2) CHECK (balance >= 0),
     branch  INT REFERENCES branch(branch_id)
   );
   ```

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের দুটি শব্দ ধরুন: **accurate** (নির্ভুল) আর **correct** (সঠিক)।
   - ধাপ ২: অর্থাৎ data-র **মান ঠিক আছে কি না**, সেই কথা হচ্ছে। কে দেখতে পারবে, সেই কথা নয়।
   - ধাপ ৩: নির্ভুলতার এই ধারণাটির নামই data integrity।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Data security দেখে **কে** data ছুঁতে পারবে। Data নিরাপদ হয়েও ভুল হতে পারে।
   - (C) Data validity দেখে মানটি ঠিক format বা সীমার মধ্যে কি না। বয়স 25 valid, কিন্তু আসল বয়স 30 হলে তা accurate নয়। তাই এটি integrity-র একটি অংশ মাত্র।
   - (D) A সঠিক, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Entity integrity:** primary key কখনো `NULL` হবে না।
   - **Referential integrity:** foreign key-র মান অন্য table-এ সত্যিই থাকতে হবে, অথবা `NULL` হবে।
   - **Domain integrity:** column-এর মান তার নির্ধারিত ধরন ও সীমার মধ্যে থাকবে।
   - Integrity = সঠিকতা, security = সুরক্ষা, consistency = data-র এক অংশের সঙ্গে আরেক অংশের বিরোধ না থাকা।

   </blockquote>
   </details>

25. **Which one is an example of DBMS?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. MS word  
   B. MS Excel  
   C. C++  
   D. MS Access

   answer: D — MS Access  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) MS Access।** চারটির মধ্যে শুধু MS Access-ই table বানিয়ে data জমা রাখা ও খোঁজার জন্য তৈরি database software।

   **আগে বেসিকটা বুঝি**

   - **Database:** গুছিয়ে রাখা অনেক তথ্য, যেমন একটি স্কুলের সব student-এর তালিকা।
   - **DBMS** (Database Management System): যে software দিয়ে database বানানো, data ঢোকানো, খোঁজা, বদলানো ও মোছা যায়।

   ব্যাপারটা একটি library-র মতো: বইগুলো হলো database, আর যে librarian বই তোলে, খুঁজে দেয় ও নিয়ম মানায়, সে হলো DBMS।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি software-কে একটি প্রশ্ন করুন: "এর মূল কাজ কী?"

   | Software | মূল কাজ | DBMS? |
   |---|---|---|
   | MS Word | চিঠি, document লেখা | না |
   | MS Excel | হিসাব ও chart | না |
   | C++ | program লেখার ভাষা | না |
   | MS Access | table, তাদের সম্পর্ক, query | **হ্যাঁ** |

   MS Access-এ একাধিক table-কে key দিয়ে জোড়া যায়, আর query দিয়ে প্রয়োজনীয় data তোলা যায়। Table-গুলোর মধ্যে সম্পর্ক থাকে বলে এটি আসলে একটি **RDBMS** (Relational DBMS)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) MS Word একটি word processor।
   - (B) MS Excel একটি spreadsheet। এতেও row আর column আছে বলে অনেকে ভুল করেন। কিন্তু Excel দুটি তালিকার সম্পর্ক পাহারা দেয় না: যে student নেই, তার নম্বরও সে লিখতে দেবে।
   - (C) C++ একটি programming language। এটি দিয়ে DBMS বানানো যায়, কিন্তু নিজে DBMS নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - DBMS-এর উদাহরণ: MS Access, Oracle, MySQL, SQL Server, PostgreSQL, DB2, SQLite।
   - MS Access-এর file: নতুনটি `.accdb` (Access 2007 থেকে), পুরোনোটি `.mdb`।
   - MS Access-এর প্রধান চার object: **Table, Query, Form, Report**।
   - PowerPoint = presentation, Excel = spreadsheet, Word = word processing।

   </blockquote>
   </details>

26. **In the hypermedia database, information bits are stored in the form of:** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 193 (ET: N/A)]*  
   (a) Cubes  
   (b) Nodes  
   (c) Signals  
   (d) Symbols

   answer: b — Nodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Nodes।** Hypermedia-তে তথ্যের প্রতিটি টুকরো একটি node-এ থাকে, আর node-গুলো link দিয়ে জোড়া থাকে।

   **আগে বেসিকটা বুঝি**

   - **Hypertext:** এমন লেখা, যার কোনো শব্দে click করলে অন্য লেখায় চলে যাওয়া যায়।
   - **Hypermedia:** একই ব্যাপার, তবে শুধু লেখা নয়, ছবি, sound, video-ও থাকে।
   - **Node:** তথ্যের একটি টুকরো বা থামার জায়গা। একটি page, একটি ছবি বা একটি video, প্রতিটিই একেকটি node।
   - **Link:** এক node থেকে আরেক node-এ যাওয়ার পথ।

   ![চারটি node: লেখা, ছবি, video ও sound; নীল তীর হলো link](images/database-hypermedia-nodes-links-0099.svg)
   *প্রতিটি রঙিন ঘর একটি node। তথ্য থাকে ঘরে, তীরে থাকে শুধু পথ।*

   **মনে রাখার সহজ উপায়**

   Website-এর কথা ভাবুন, এটিই সবচেয়ে বড় hypermedia। আপনি একটি page পড়ছেন, সেখানকার link-এ click করে আরেকটি page-এ গেলেন। Page-গুলো হলো node। তথ্য কোথায় ছিল? Page-এ, মানে **node-এ**।

   প্রশ্নের "information bits" মানে 0 আর 1-এর bit নয়, তথ্যের ছোট ছোট টুকরো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Cube থাকে OLAP বা data warehouse-এ। সেখানে একই data-কে সময়, এলাকা, পণ্য এমন কয়েক দিক থেকে দেখা হয়।
   - (c) Signal হলো তার বা বাতাসে data পাঠানোর রূপ, জমা রাখার একক নয়।
   - (d) Symbol মানে চিহ্ন। Hypermedia-তে তথ্য রাখার একক এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Database-এর ধরন | তথ্য থাকে |
   |---|---|
   | Hypermedia | node, link দিয়ে জোড়া |
   | Relational | table |
   | Hierarchical | tree (parent-child) |
   | Network | graph-এর মতো জোড়া record |
   | Multidimensional (OLAP) | cube |

   - "Hypertext" ও "hypermedia" শব্দ দুটি **Ted Nelson**-এর দেওয়া, ছাপা হয় 1965 সালে।

   </blockquote>
   </details>

27. **Data directory contains detail of-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) Data structure  
   B) Data flows  
   C) Data store  
   D) None

   answer: A — Data structure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Data structure।** Data directory-তে আসল data থাকে না, থাকে data-র গঠনের বিবরণ।

   **আগে বেসিকটা বুঝি**

   **Data directory** আর **data dictionary** এখানে একই জিনিস। Dictionary যেমন শব্দের মানে বলে, data dictionary তেমনি বলে database-এর প্রতিটি data item আসলে কী। "Data সম্পর্কে data"-কে বলে **metadata**।

   ধরুন আসল table-এ আছে `Rina, 25`। Data dictionary-তে থাকবে এরকম:

   | নাম | ধরন | দৈর্ঘ্য | সীমা | কোন দলে |
   |---|---|---|---|---|
   | `name` | CHAR | 30 | - | `student` |
   | `age` | INT | - | 5 থেকে 60 | `student` |

   "Rina" বা 25 এখানে কোথাও নেই। আছে কেবল কোন ঘরে কী ধরনের জিনিস বসবে আর কোন কোন ঘর মিলে একটি `student` record হয়। এই গঠনটাই **data structure**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Dictionary-র কাজ বিবরণ রাখা, data রাখা বা সরানো নয়।
   - ধাপ ২: সেই বিবরণ মূলত গঠনের: নাম, ধরন, দৈর্ঘ্য, কোনটির সঙ্গে কোনটি।
   - ধাপ ৩: তাই সেরা উত্তর data structure।

   একটু সততা দরকার: systems analysis-এর বইয়ে dictionary-তে data flow ও data store-এর বিবরণও লেখা হয়। তবে সেগুলোও বর্ণনা করা হয় data structure দিয়েই। তাই একটি বাছতে হলে A-ই মানায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Data flow মানে data কোথা থেকে কোথায় যাচ্ছে। এটি আঁকা হয় **DFD** (Data Flow Diagram)-এ।
   - (C) Data store মানে যেখানে আসল data জমা থাকে, যেমন একটি file।
   - (D) A মিলে যাচ্ছে, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Data dictionary = **metadata**-র ভান্ডার। DBMS-এর ভেতরে এর নাম system catalog।
   - **Active** dictionary DBMS নিজেই হালনাগাদ করে, **passive** dictionary মানুষ হাতে করে।
   - Systems analysis-এ dictionary চার জিনিসের বিবরণ রাখে: data element, data structure, data flow, data store।
   - DFD-র চার চিহ্ন: process, data flow, data store, external entity।

   </blockquote>
   </details>

28. **Which of the following terms refers to the degree to which data in a database system are accurate and correct?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) Data integrity  
   B) Data security  
   C) Data validity  
   D) None of the above

   answer: A — Data integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Data integrity।** Data সঠিক ও নির্ভুল থাকার মাত্রাকেই data integrity বলে।

   **আগে বেসিকটা বুঝি**

   একটি bank-এর database ধরুন। সেখানে data নিয়ে তিন রকম প্রশ্ন উঠতে পারে:

   | প্রশ্ন | যে বিষয়ের প্রশ্ন |
   |---|---|
   | রিনার balance কি সত্যিই 5000, নাকি ভুল লেখা? | **Data integrity** |
   | রিনার balance বাইরের কেউ দেখে ফেলছে না তো? | **Data security** |
   | Phone-এর ঘরে 11টি digit আছে তো, নাকি অক্ষর ঢুকে গেছে? | **Data validity** |

   প্রথমটি আসল মান ঠিক কি না দেখে, দ্বিতীয়টি দেখে পাহারা, তৃতীয়টি শুধু লেখার ধরন।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন বলছে "accurate and correct", মানে data বাস্তবের সঙ্গে মিলছে কি না।
   - ধাপ ২: উপরের table-এর প্রথম প্রশ্নটিই এটি।
   - ধাপ ৩: তাই উত্তর data integrity।

   DBMS এই সঠিকতা ধরে রাখে কিছু নিয়ম দিয়ে, যাদের নাম **integrity constraint**। যেমন `PRIMARY KEY` একই row দুবার আসতে দেয় না, আর `NOT NULL` জরুরি ঘর খালি রাখতে দেয় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Data security মানে অনুমতি ছাড়া কেউ যেন data দেখতে বা বদলাতে না পারে। এর হাতিয়ার password, privilege, encryption।
   - (C) Data validity মানে মানটি নিয়ম মেনে লেখা। Phone নম্বর 11 digit-এর হয়েও অন্য কারও নম্বর হতে পারে। তখন valid, কিন্তু সঠিক নয়।
   - (D) A-ই সঠিক, তাই এটি বাদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Integrity** = সঠিকতা, **security** = সুরক্ষা।
   - **Consistency** = একই data-র সব জায়গায় একই মান।
   - **Redundancy** = একই data বারবার রাখা। এতে এক জায়গায় বদলে অন্য জায়গায় না বদলালে integrity নষ্ট হয়।
   - **Data independence** = এক level-এর schema বদলালেও উপরের level ঠিক থাকা।
   - Integrity-র তিন নিয়ম: entity, referential ও domain integrity।

   </blockquote>
   </details>

29. **The following are functions of a DBMS except ________** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 251 (ET: N/A)]*  
   A) creating and processing forms  
   B) creating databases  
   C) processing data  
   D) administrating databases

   answer: A — creating and processing forms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) creating and processing forms।** Form বানানো application-এর কাজ, DBMS-এর মূল কাজ নয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে **except** আছে। মানে তিনটি DBMS-এর কাজ, একটি নয়; সেই একটিকে খুঁজতে হবে।

   একটি online ভর্তির system-এ দুটি অংশ থাকে:

   - **Application (front-end):** user যা চোখে দেখে। নাম, জন্মতারিখ লেখার ঘরওয়ালা পর্দাটির নাম **form**।
   - **DBMS (back-end):** পেছনের software, যে data জমা রাখে, খোঁজে আর পাহারা দেয়।

   পথটা এমন: user form পূরণ করে, application সেটি SQL বানিয়ে DBMS-কে পাঠায়, DBMS table-এ লেখে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি কাজ কোন অংশ করে, মিলিয়ে দেখি:

   | কাজ | কে করে | যেমন |
   |---|---|---|
   | Database তৈরি | DBMS | `CREATE TABLE ...` |
   | Data process করা | DBMS | `INSERT`, `SELECT` |
   | Database administration | DBMS | অনুমতি দেওয়া, backup |
   | **Form তৈরি ও চালানো** | **Application** | ভর্তির web page |

   Form-এর ঘরেই মিল নেই, তাই উত্তর A।

   MS Access-এ form বানানো যায় বলে দ্বিধা হতে পারে। কারণ Access-এ DBMS আর application বানানোর tool একসাথে দেওয়া আছে। Form-এর অংশটি সেই বাড়তি tool, DBMS-এর মূল কাজ নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Database তৈরি করা DBMS-এর কাজ। এতে লাগে **DDL** (Data Definition Language)।
   - (C) Data process করাও DBMS-এর কাজ। এতে লাগে **DML** (Data Manipulation Language)।
   - (D) DBMS নিরাপত্তা, backup ও recovery-র ব্যবস্থা দেয়, যা দিয়ে **DBA** (Database Administrator) database চালান।

   **পরীক্ষার জন্য মনে রাখুন**

   - DBMS-এর মূল কাজ: data definition, data manipulation, security, integrity, concurrency control (একসাথে অনেক user সামলানো), backup ও recovery, data dictionary রাখা।
   - DDL: `CREATE`, `ALTER`, `DROP`। DML: `INSERT`, `UPDATE`, `DELETE`, `SELECT`।
   - DCL: `GRANT`, `REVOKE`। TCL: `COMMIT`, `ROLLBACK`।
   - Form আর report থাকে application বা front-end-এ।

   </blockquote>
   </details>

30. **Microsoft Access is a ________** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. RDBMS  
   b. OODBMS  
   c. ORDBMS  
   d. All of these

   answer: a — RDBMS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) RDBMS।** Microsoft Access data রাখে table-এ, আর table-গুলোকে key দিয়ে একে অন্যের সঙ্গে জোড়ে।

   **আগে বেসিকটা বুঝি**

   তিনটি অপশনের শেষে একই **DBMS** (Database Management System) আছে, মানে database চালানোর software। পার্থক্য শুধু সামনের অক্ষরে, অর্থাৎ data কোন রূপে থাকে:

   - **R = Relational:** data থাকে table-এ। এক table আরেকটির সঙ্গে key দিয়ে যুক্ত।
   - **OO = Object-Oriented:** data থাকে object হিসেবে। Java বা C++-এর object-এর মতো, data আর method একসাথে।
   - **OR = Object-Relational:** মূলত table, তার সঙ্গে object-এর কিছু সুবিধা, যেমন নিজের বানানো data type।

   **এবার প্রশ্নটা সমাধান করি**

   Access-এ দুটি table ধরুন:

   | student: roll | name |
   |---|---|
   | 1 | Rina |
   | 2 | Karim |

   | result: roll | marks |
   |---|---|
   | 1 | 85 |
   | 2 | 72 |

   - ধাপ ১: Data আছে row আর column-এ সাজানো table-এ।
   - ধাপ ২: দুই table-এ `roll` আছে। সেটি ধরে জানা যায় Rina পেয়েছে 85। এই সম্পর্কই **relational** কথাটির মূল।
   - ধাপ ৩: Access-এ object বা তার method জমা রাখার ব্যবস্থা নেই। তাই এটি RDBMS।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) OODBMS সরাসরি object জমা রাখে। যেমন db4o, ObjectDB।
   - (c) ORDBMS-এ table-এর সঙ্গে object-এর সুবিধাও থাকে। পরিচিত উদাহরণ PostgreSQL।
   - (d) Access তিন রকমের একসাথে নয়, শুধু relational।

   **পরীক্ষার জন্য মনে রাখুন**

   - RDBMS: MS Access, MySQL, SQL Server, SQLite, Oracle, DB2।
   - Oracle ও DB2-তে object-এর সুবিধাও যোগ হয়েছে, তাই কোনো কোনো বইয়ে এদের ORDBMS বলা হয়।
   - MS Access প্রথম আসে **1992** সালে। এর ভেতরের engine-এর নাম আগে ছিল **Jet**, এখন **ACE**।
   - File-এর extension `.accdb` (নতুন) ও `.mdb` (পুরোনো)।
   - প্রধান চার object: Table, Query, Form, Report।

   </blockquote>
   </details>

31. **RDBMS stands for------** *[SBI 2008 NPU PreliAna 324]*  
   (a) Relational Database Management System  
   (b) Rational Development of Bank Management Software  
   (c) Regulation of Database & Management Structure  
   (d) None of this

   answer: a — Relational Database Management System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Relational Database Management System।** যে software সম্পর্কযুক্ত table-এ data রাখে ও চালায়, সেটাই RDBMS।

   **আগে বেসিকটা বুঝি**

   নামটা টুকরো করে পড়লেই মানে বেরিয়ে আসে:

   | অক্ষর | শব্দ | সহজ মানে |
   |---|---|---|
   | R | Relational | data থাকে relation-এ, মানে table-এ |
   | DB | Database | গুছিয়ে রাখা তথ্য |
   | M | Management | জমা রাখা, খোঁজা, বদলানো, পাহারা দেওয়া |
   | S | System | এই কাজগুলোর software |

   একটি bank-এ `customer` table-এ থাকে `cust_id` আর নাম, `account` table-এ থাকে `cust_id` আর balance। `cust_id` মিলিয়ে বলা যায় কোন account কার। এভাবে এক table আরেকটির সঙ্গে যুক্ত থাকে।

   **মনে রাখার সহজ উপায়**

   - ধাপ ১: আগে **DBMS** মনে রাখুন: Database Management System। এটি প্রায় সব database প্রশ্নেই আসে।
   - ধাপ ২: সামনের **R** = Relational = table। ব্যস, পুরো নাম হয়ে গেল।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) "Rational Development of Bank Management Software" বানানো নাম। পরীক্ষাটি bank-এর বলে Bank শব্দটি বসিয়ে বিভ্রান্ত করা হয়েছে।
   - (c) "Regulation of Database & Management Structure"-ও বানানো। R মানে Regulation নয়।
   - (d) (a) সঠিক, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Relational model দিয়েছেন **E. F. Codd**, 1970 সালে, IBM-এ কাজ করার সময়।
   - Relation = table, **tuple** = row, **attribute** = column।
   - **Degree** = কয়টি column, **cardinality** = কয়টি row।
   - **Primary key** একটি row চেনায়, **foreign key** অন্য table-এর row-কে দেখায়।
   - RDBMS-এর ভাষা **SQL** (Structured Query Language)।
   - উদাহরণ: Oracle, MySQL, PostgreSQL, SQL Server, DB2, SQLite, MS Access।

   </blockquote>
   </details>

32. **Data —— is the ability to modify a schema definition in a level without affecting the next higher level.** *[49th Special BCS (Computer Science) NPU PreliAna 838]*  
   (a) binding  
   (b) abstraction  
   (c) mapping  
   (d) independence

   answer: d — independence  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) independence।** নিচের level বদলালেও উপরের level-এ হাত দিতে না হলে তাকে **data independence** বলে।

   **আগে বেসিকটা বুঝি**

   **Schema** মানে database-এর নকশা। একটি database-কে তিনটি স্তর বা level-এ ভাগ করে দেখা হয়, প্রতিটির নিজের schema আছে:

   - **Internal (physical):** data disk-এ কীভাবে রাখা আছে, কোন file, কোন index।
   - **Conceptual (logical):** কোন কোন table, কোন column।
   - **External (view):** একজন user যতটুকু দেখতে পান।

   দুই level-এর মাঝে থাকে **mapping**, মানে "উপরের এই জিনিসটি নিচের ওইটি" বলে দেওয়া একটি তালিকা।

   ![তিনটি level ও মাঝের mapping; উপরের ফাঁকে logical, নিচের ফাঁকে physical data independence](images/database-data-independence-levels-0105.svg)
   *মাঝের দুটি ফাঁক দেখুন: প্রতিটি ফাঁকে একটি করে independence।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন DBA দ্রুত খোঁজার জন্য disk-এ নতুন index বানালেন। Internal level বদলে গেল।
   - ধাপ ২: `student(roll, name)` table-এর নকশা কি বদলাতে হলো? না। শুধু mapping ঠিক করলেই হলো।
   - ধাপ ৩: এক level-এর schema বদলাল, **পরের উপরের level** যেমন ছিল তেমনই রইল। প্রশ্নের সংজ্ঞা হুবহু এটাই। নিচের level থেকে উপরেরটি "স্বাধীন", তাই নাম independence।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Binding মানে একটি নামের সঙ্গে তার মান, type বা address জুড়ে দেওয়া।
   - (b) Abstraction মানে জটিল অংশ আড়াল করা। এর জন্যই level বানানো হয়েছে, কিন্তু বদলানোর স্বাধীনতার নাম এটি নয়।
   - (c) Mapping হলো দুই level-এর যোগসূত্র। এটি independence পাওয়ার **উপায়**, independence নিজে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Physical data independence:** internal schema বদলালেও conceptual schema ঠিক থাকে। যেমন নতুন index, নতুন disk। পাওয়া **সহজ**।
   - **Logical data independence:** conceptual schema বদলালেও view ও program ঠিক থাকে। যেমন table-এ নতুন column যোগ। পাওয়া **কঠিন**, কারণ program সাধারণত table-এর গঠনের উপর নির্ভর করে।
   - নিচ থেকে উপরে ক্রম: internal, conceptual, external।

   </blockquote>
   </details>

33. **Which one below is an example of a NoSQL database?** *[49th Special BCS NPU PreliAna 365], [49th Special BCS (Computer Science) NPU PreliAna 836]*  
   (a) MySQL  
   (b) MongoDB  
   (c) Oracle  
   (d) PostgreSQL

   answer: b — MongoDB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) MongoDB।** MongoDB data রাখে document হিসেবে, table-এ নয়। বাকি তিনটি table আর SQL-এর database।

   **আগে বেসিকটা বুঝি**

   **NoSQL** মানে "Not only SQL": যে database-এ data রাখতে নির্দিষ্ট column-ওয়ালা table লাগে না।

   দোকানের দুটি পণ্য রাখার কথা ভাবুন, একটি জামা আর একটি phone। জামার আছে size, phone-এর আছে RAM। Table হলে দুটি column-ই রাখতে হয়, আর অর্ধেক ঘর খালি পড়ে থাকে। MongoDB-তে প্রতিটি পণ্য একটি আলাদা **document**, যার যা দরকার শুধু তা-ই লেখা থাকে:

   ```json
   { "name": "Shirt", "size": "L" }
   { "name": "Phone", "ram": "8 GB" }
   ```

   এরকম অনেক document একসাথে থাকলে তাকে বলে **collection**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি নাম দেখে প্রশ্ন করুন: data কি table-এ থাকে?
   - ধাপ ২: MySQL, Oracle, PostgreSQL: হ্যাঁ, তিনটিতেই table আর SQL।
   - ধাপ ৩: MongoDB: না, document-এ। তাই এটিই NoSQL।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) MySQL একটি relational database। নামের ভেতরেই SQL আছে।
   - (c) Oracle Database-ও relational। (Oracle কোম্পানির "Oracle NoSQL Database" নামে আলাদা একটি পণ্য আছে, কিন্তু শুধু "Oracle" বললে relational-টিই বোঝায়।)
   - (d) PostgreSQL object-relational database। এটিও table আর SQL দিয়ে চলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | MongoDB-তে | Relational-এ |
   |---|---|
   | collection | table |
   | document | row |
   | field | column |

   - MongoDB document জমা রাখে **BSON** (Binary JSON) format-এ।
   - NoSQL-এর চার ধরন: **document** (MongoDB, CouchDB), **key-value** (Redis, DynamoDB), **wide-column** (Cassandra, HBase), **graph** (Neo4j)।
   - অনেক NoSQL চলে **BASE** নীতিতে, relational database চলে **ACID** নীতিতে।

   </blockquote>
   </details>

### File Processing & Data Organization (6)

1. **Set of numbers used to check all groups record within limits of data is classified as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) variable check  
   B) decimal check  
   C) type check  
   D) range check

   answer: D — range check  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) range check।** মানগুলো ঠিক করে দেওয়া সীমার ভেতরে আছে কি না, সেটা দেখে range check।

   **আগে বেসিকটা বুঝি**

   Computer-এ data ঢোকানোর সময় মানুষ ভুল করে: 85 লিখতে গিয়ে 850 লিখে ফেলে। এমন ভুল ধরতে data নেওয়ার আগেই program কিছু পরীক্ষা করে। এর নাম **data validation**।

   **Range** মানে সবচেয়ে ছোট আর সবচেয়ে বড় মানের মাঝের অংশ। পরীক্ষার নম্বরের range হলো 0 থেকে 100।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের "within **limits** of data" কথাটিই চাবি। Limit মানে সীমা। সীমা 0 থেকে 100 ধরে এক দল record পরীক্ষা করি:

   | নম্বর | 0 ≤ নম্বর ≤ 100? | ফল |
   |---|---|---|
   | 85 | সত্য | নেওয়া হলো |
   | 850 | মিথ্যা, 100-এর বেশি | আটকানো হলো |
   | -5 | মিথ্যা, 0-এর কম | আটকানো হলো |
   | 100 | সত্য, সীমার মানটিও চলে | নেওয়া হলো |

   - ধাপ ১: প্রশ্নের "set of numbers" হলো এই দুটি সীমা, 0 আর 100।
   - ধাপ ২: দলের প্রতিটি record-কে এদের সঙ্গে মেলানো হলো।
   - ধাপ ৩: সীমা বা range-এর সঙ্গে মেলানো হচ্ছে, তাই নাম range check।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Variable check নামে validation-এর কোনো পরিচিত পরীক্ষা নেই।
   - (B) Decimal check-ও পরিচিত নাম নয়।
   - (C) Type check দেখে মানটি কোন ধরনের, সংখ্যা নাকি অক্ষর। 850 সংখ্যা, তাই type check পার হয়ে যাবে, অথচ range check-এ আটকাবে।

   **পরীক্ষার জন্য মনে রাখুন**

   | পরীক্ষা | কী দেখে | উদাহরণ |
   |---|---|---|
   | Range check | সীমার মধ্যে কি না | নম্বর 0 থেকে 100 |
   | Type check | data type ঠিক কি না | বয়সে শুধু সংখ্যা |
   | Length check | কয়টি অক্ষর বা digit | phone-এ 11 digit |
   | Format check | লেখার ছাঁচ | তারিখ dd/mm/yyyy |
   | Presence check | ঘর খালি কি না | নাম দিতেই হবে |
   | Check digit | বাকি digit থেকে হিসাব করা বাড়তি digit | ISBN |

   - Validation পাস করা মানেই data সত্যি নয়: 85-এর জায়গায় 58 লিখলে range check ধরতে পারবে না।

   </blockquote>
   </details>

2. **Process of converting data or information in the form of which is readily available for processing is called-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) encoding  
   B) decoding  
   C) translating  
   D) data organization

   answer: A — encoding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) encoding।** Data-কে computer যে রূপে সরাসরি কাজে লাগাতে পারে, সেই রূপে বদলানোর নাম encoding।

   **আগে বেসিকটা বুঝি**

   Computer শুধু 0 আর 1 বোঝে। আপনি keyboard-এ `A` চাপলে সে অক্ষরটির ছবি দেখে না। তার দরকার একটি সংখ্যা। তাই প্রতিটি অক্ষরের জন্য আগে থেকে একটি সংখ্যা ঠিক করা আছে। এই ঠিক করা তালিকাকে বলে **code**। সবচেয়ে পরিচিত code হলো **ASCII**।

   - **Encoding:** অক্ষর থেকে code বানানো।
   - **Decoding:** code থেকে আবার অক্ষরে ফেরা।

   **এবার প্রশ্নটা সমাধান করি**

   `CAB` লেখাটি computer-এ ঢোকার সময় যা হয়:

   | অক্ষর | ASCII সংখ্যা | Binary (8 bit) |
   |---|---|---|
   | C | 67 | `01000011` |
   | A | 65 | `01000001` |
   | B | 66 | `01000010` |

   - ধাপ ১: বাঁ পাশে মানুষের লেখা, যা computer সরাসরি process করতে পারে না।
   - ধাপ ২: ডান পাশে 0 আর 1, যা "readily available for processing", মানে কাজের জন্য তৈরি।
   - ধাপ ৩: বাঁ থেকে ডানে যাওয়ার কাজটিই **encoding**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Decoding ঠিক উল্টো দিকের কাজ: `01000001` থেকে `A`-তে ফেরা।
   - (C) Translating বলতে বোঝায় এক ভাষার program-কে আরেক ভাষায় নেওয়া। এটি করে compiler, interpreter বা assembler।
   - (D) Data organization মানে data-কে file, record, field-এ গুছিয়ে রাখা। এতে data-র রূপ বদলায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - ASCII 7 bit-এর, তাই মোট 2⁷ = **128**টি চিহ্ন। Extended ASCII 8 bit, 256টি।
   - `A` = 65, `a` = 97, `0` = 48।
   - **EBCDIC** 8 bit-এর code, IBM mainframe-এ চলে।
   - **Unicode**-এ বাংলাসহ প্রায় সব ভাষার অক্ষর আছে। UTF-8-এ প্রথম 128টি চিহ্ন হুবহু ASCII।
   - Encoding আর encryption এক নয়। Encryption-এর উদ্দেশ্য গোপন রাখা, encoding-এর উদ্দেশ্য ব্যবহারযোগ্য করা।

   </blockquote>
   </details>

3. **In user facilities, copying of all records onto a main store from permanent store is considered as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009]*  
   A) delete file  
   B) rename file  
   C) save file  
   D) load file

   answer: D — load file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) load file।** Disk থেকে record কপি করে memory-তে আনাকে file load করা বলে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের দুটি পুরোনো ধাঁচের শব্দ চিনে নিলেই কাজ অর্ধেক শেষ:

   - **Permanent store:** যেখানে data স্থায়ীভাবে থাকে, যেমন hard disk বা SSD। বিদ্যুৎ গেলেও মুছে যায় না।
   - **Main store:** main memory, মানে **RAM**। CPU এখান থেকেই data নিয়ে কাজ করে। বিদ্যুৎ গেলে সব মুছে যায়।

   পড়ার টেবিলের সঙ্গে মেলান: আলমারি হলো disk, টেবিল হলো RAM। পড়তে হলে বই আলমারি থেকে টেবিলে আনতেই হবে।

   ![Permanent store থেকে main store-এ যাওয়া LOAD, উল্টো দিকে SAVE](images/database-load-vs-save-file-0109.svg)
   *সবুজ তীরটি দেখুন: disk থেকে RAM-এ যাওয়া মানে LOAD।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কোথা থেকে? "**from** permanent store", মানে disk থেকে।
   - ধাপ ২: কোথায়? "**onto** a main store", মানে RAM-এ।
   - ধাপ ৩: Disk থেকে RAM, ছবির সবুজ তীর। তাই **load file**।

   এটি কপি, সরানো নয়। Load করার পরও আসল file disk-এ থেকে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Delete file মানে file মুছে ফেলা।
   - (B) Rename file শুধু নাম বদলায়, data কোথাও যায় না।
   - (C) Save file উল্টো দিকের কাজ: RAM থেকে disk-এ লেখা। প্রশ্নের from আর onto গুলিয়ে ফেললে এখানে ভুল হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Load** = disk থেকে RAM। **Save** = RAM থেকে disk।
   - Main store = primary memory = RAM, এটি **volatile** (বিদ্যুৎ গেলে মুছে যায়)।
   - Permanent store = backing store = secondary memory, এটি **non-volatile**।
   - কাজ শেষে save না করে computer বন্ধ করলে RAM-এর নতুন পরিবর্তন হারায়, disk-এর পুরোনো কপি থাকে।

   </blockquote>
   </details>

4. **If master and transaction file have keys in same order, then it takes____** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009]*  
   A) less time  
   B) more time  
   C) many hours  
   D) many days

   answer: A — less time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) less time।** দুটি file একই ক্রমে সাজানো থাকলে একবার পড়েই সব মিলিয়ে ফেলা যায়, তাই সময় কম লাগে।

   **আগে বেসিকটা বুঝি**

   - **Master file:** মূল ও স্থায়ী হিসাব। যেমন প্রতিটি account-এর balance।
   - **Transaction file:** নতুন যা ঘটেছে তার তালিকা। যেমন আজকের জমা আর তোলা।
   - **Key:** যা দেখে record মেলানো হয়, এখানে account নম্বর।
   - **Update:** transaction file দেখে master file-এর মান ঠিক করা।

   ![Master ও transaction দুটি file-ই 101, 102, 103 ক্রমে; এক pass-এ নতুন master file তৈরি](images/database-sequential-update-one-pass-0110.svg)
   *নীল তীর দুটি দেখুন: দুই file-এই উপর থেকে নিচে নামা হচ্ছে, পেছনে ফিরতে হচ্ছে না।*

   **এবার প্রশ্নটা সমাধান করি**

   ছবির দুটি file ধরে এগোই। দুটিই নম্বরের ছোট থেকে বড় ক্রমে সাজানো।

   - ধাপ ১: দুই file-এর প্রথম record, 101 আর 101। মিলেছে, 500 + 100 = 600 লেখা হলো।
   - ধাপ ২: Master-এ এবার 102, transaction-এ 103। 102-এর কোনো transaction নেই, তাই 800 যেমন ছিল তেমনই লেখা হলো।
   - ধাপ ৩: 103 আর 103 মিলল, 300 − 50 = 250।
   - ধাপ ৪: Transaction শেষ, 104 সোজা কপি হলো।

   প্রতিটি record একবারই পড়া হলো। ক্রম এলোমেলো হলে প্রতিটি transaction-এর জন্য master file-এ আবার খুঁজতে হতো। তাই একই ক্রমে **কম সময়** লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) বেশি সময় লাগে ক্রম **না** মিললে, কারণ তখন বারবার খুঁজতে হয় বা আগে সাজিয়ে নিতে হয়।
   - (C), (D) "many hours" আর "many days" আসলে বেশি সময়েরই অন্য রূপ। ক্রম মিললে সময় বাড়ে না, কমে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Sequential update-এর আগে transaction file-কে master file-এর key-র ক্রমে **sort** করে নেওয়া হয়।
   - Sequential file-এ পুরোনো জায়গায় লেখা হয় না, একটি **নতুন master file** তৈরি হয়।
   - পুরোনো master file আর transaction file backup হিসেবে রাখা হয়। তিন প্রজন্মের backup-কে বলে **grandfather-father-son**।
   - অনেক transaction জমিয়ে একসাথে চালানোকে **batch processing** বলে।

   </blockquote>
   </details>

5. **File used to update information in computer's master file is classified as** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009]*  
   A) transaction file  
   B) direct file  
   C) order file  
   D) sequence file

   answer: A — transaction file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) transaction file।** নতুন ঘটনাগুলো transaction file-এ জমে, আর তা দেখেই master file হালনাগাদ হয়।

   **আগে বেসিকটা বুঝি**

   একটি অফিসের বেতনের হিসাব ধরুন। সেখানে দুই রকম তথ্য আছে:

   - **যা সহজে বদলায় না:** কর্মচারীর নাম, পদ, এ বছর মোট কত টাকা পেয়েছেন। এগুলো থাকে **master file**-এ।
   - **যা নতুন ঘটে:** এ মাসে কে কত ঘণ্টা কাজ করলেন। এগুলো জমে **transaction file**-এ।

   Transaction মানে এখানে একটি ঘটনা বা লেনদেন।

   **এবার প্রশ্নটা সমাধান করি**

   | Transaction file (এ মাস) | Master file, আগে | Master file, পরে |
   |---|---|---|
   | 501: বেতন 20000 | 501: মোট 60000 | 501: মোট **80000** |
   | 502: বেতন 25000 | 502: মোট 75000 | 502: মোট **100000** |

   - ধাপ ১: মাস শেষে program transaction file থেকে একটি record পড়ে।
   - ধাপ ২: কর্মচারী নম্বর (key) মিলিয়ে master file-এর record খোঁজে।
   - ধাপ ৩: নতুন পরিমাণ যোগ করে, 60000 + 20000 = 80000।
   - ধাপ ৪: যে file-এর সাহায্যে master file বদলাল, সেটি transaction file। প্রশ্ন এটাই জানতে চেয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Direct file মানে এমন file, যার যেকোনো record-এ সরাসরি যাওয়া যায়। এটি record **রাখার ধরন**, file-এর কাজ নয়।
   - (C) Order file নামে data processing-এ কোনো প্রচলিত file নেই।
   - (D) Sequence বা sequential file-এ record পরপর সাজানো থাকে। এটিও রাখার ধরন।

   **পরীক্ষার জন্য মনে রাখুন**

   | File | কী থাকে |
   |---|---|
   | Master | স্থায়ী মূল তথ্য |
   | Transaction | সাম্প্রতিক ঘটনা, master-কে update করে |
   | Reference (table) | কম বদলায় এমন তালিকা, যেমন tax-এর হার |
   | Backup | হারালে ফিরে পাওয়ার কপি |

   - **কাজ** অনুযায়ী ভাগ: master, transaction, backup। **রাখার ধরন** অনুযায়ী ভাগ: sequential, direct, indexed sequential।

   </blockquote>
   </details>

6. **Interleaving of records to form one file containing all records is classified as ____.** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) merging  
   B) finding  
   C) file learning  
   D) searching

   answer: A — merging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) merging।** কয়েকটি file-এর record মিশিয়ে একটি file বানানোর নাম merging।

   **আগে বেসিকটা বুঝি**

   - **Record:** একটি জিনিসের পুরো তথ্য, যেমন একজন student-এর নম্বর ও নাম।
   - **Interleaving:** একটির ফাঁকে আরেকটি ঢোকানো। দুই হাতের আঙুল একে অন্যের ফাঁকে গুঁজলে যেমন হয়।
   - **Merging:** দুই বা বেশি file-কে এভাবে মিলিয়ে একটি file করা। File-গুলো সাধারণত আগে থেকেই sort করা থাকে।

   ![File A (2, 5, 9) ও File B (3, 4, 11) মিলে নতুন file 2, 3, 4, 5, 9, 11](images/database-merge-two-files-0112.svg)
   *নতুন file-এর রং দেখুন: নীল আর হলুদ record একে অন্যের ফাঁকে বসেছে। এটাই interleaving।*

   **এবার প্রশ্নটা সমাধান করি**

   নিয়ম একটাই: দুই file-এর সামনের record দুটি তুলনা করুন, ছোটটি লিখুন, আর সেই file-এ এক ঘর এগোন।

   | ধাপ | A-র সামনে | B-র সামনে | লেখা হলো |
   |---|---|---|---|
   | ১ | 2 | 3 | 2 |
   | ২ | 5 | 3 | 3 |
   | ৩ | 5 | 4 | 4 |
   | ৪ | 5 | 11 | 5 |
   | ৫ | 9 | 11 | 9 |
   | ৬ | শেষ | 11 | 11 |

   শেষে পাওয়া গেল 2, 3, 4, 5, 9, 11। ছয়টি record-ই আছে, একটিই file-এ। প্রশ্নের "one file containing **all** records" ঠিক এটাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Finding মানে একটি record খুঁজে পাওয়া। এতে নতুন file তৈরি হয় না।
   - (C) "File learning" নামে file-এর কোনো কাজ নেই।
   - (D) Searching-ও record খোঁজা, file জোড়া নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Sorting** = একটি file-এর record ক্রমে সাজানো। **Merging** = কয়েকটি সাজানো file-কে একটি করা। **Searching** = একটি record খোঁজা।
   - m আর n টি record-এর দুটি sorted file merge করতে সময় লাগে **O(m + n)**, কারণ প্রতিটি record একবারই লেখা হয়।
   - তুলনা লাগে সবচেয়ে বেশি m + n − 1 বার। উপরের উদাহরণে 3 + 3 − 1 = 5 বার।
   - **Merge sort** এই কাজটিই বারবার ব্যবহার করে।

   </blockquote>
   </details>

## Normalization (28)

1. **Which normal form is used to remove partial dependency?** *[Senior Officer (IT) 2026 NPU PreliAna 340], [Senior Officer (IT) 2026 NPU PreliAna 363], [NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 778], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 820]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Boyce-Codd Normal Form (BCNF)

   answer: b — Second Normal Form (2NF)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Second Normal Form (2NF)।** Key-র একটি অংশের উপর নির্ভর করা column-কে আলাদা table-এ সরিয়ে দেয় 2NF।

   **আগে বেসিকটা বুঝি**

   - **Dependency:** একটি জানলে আরেকটি জানা যায়। `StudentID` জানলে নাম জানা যায়, লেখা হয় StudentID → StudentName।
   - **Composite key:** একটি column দিয়ে row চেনা না গেলে দুটি মিলিয়ে key বানানো হয়।
   - **Normal form:** table ভালোভাবে সাজানোর একেকটি নিয়ম। একটি পার হলে পরেরটি।

   এই table-টি ধরুন। একজন student অনেক course নেয়, তাই key হলো (StudentID, CourseID):

   | StudentID | CourseID | StudentName | Grade |
   |---|---|---|---|
   | 1 | C1 | Rina | A |
   | 1 | C2 | Rina | B |
   | 2 | C1 | Karim | A |

   ![StudentName শুধু StudentID-র উপর, Grade পুরো key-র উপর নির্ভর করে](images/database-partial-dependency-0113.svg)
   *লাল তীরটি দেখুন: key-র মাত্র এক ভাগ থেকে বেরিয়েছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `Grade` জানতে দুটিই লাগে: কোন student, কোন course। এটি **full dependency**।
   - ধাপ ২: `StudentName` জানতে `StudentID` একাই যথেষ্ট, course লাগে না। Key-র এক অংশের উপর এই নির্ভরতাই **partial dependency**।
   - ধাপ ৩: এর ফলে Rina নামটি দুবার লেখা হয়েছে।
   - ধাপ ৪: 2NF বলে, এমন column আলাদা করুন: `Student(StudentID, StudentName)` আর `Enroll(StudentID, CourseID, Grade)`। এখন Rina একবারই লেখা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1NF শুধু চায় প্রতিটি ঘরে একটি করে মান। উপরের table 1NF-এ আছে, তবু সমস্যা রয়ে গেছে।
   - (c) 3NF সরায় **transitive** dependency, যেখানে key নয় এমন column আরেক column-কে ঠিক করে।
   - (d) BCNF চায় → চিহ্নের বাঁ পাশে সবসময় key থাকুক। এটি 3NF-এর চেয়েও কড়া।

   **পরীক্ষার জন্য মনে রাখুন**

   | Normal form | যা সরায় |
   |---|---|
   | 1NF | এক ঘরে একাধিক মান |
   | 2NF | **partial** dependency |
   | 3NF | **transitive** dependency |
   | BCNF | key নয় এমন determinant |
   | 4NF | multivalued dependency |
   | 5NF | join dependency |

   - সব candidate key এক column-এর হলে partial dependency হতেই পারে না। তাই 1NF-এ থাকলেই table 2NF-এ থাকে।

   </blockquote>
   </details>

2. **Which normal form eliminates transitive dependencies of non-key attributes on candidate keys?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 779]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Fourth Normal Form (4NF)

   answer: c — Third Normal Form (3NF)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Third Normal Form (3NF)।** যে column সরাসরি key-র উপর নয়, মাঝের আরেক column ঘুরে key-র উপর নির্ভর করে, তাকে সরায় 3NF।

   **আগে বেসিকটা বুঝি**

   - **Candidate key:** যে column (বা column-এর দল) একটি row চেনায়, বাড়তি কিছু ছাড়া।
   - **Non-key attribute:** যে column কোনো candidate key-র অংশ নয়।
   - **Transitive dependency:** A থেকে B, B থেকে C, তাই A থেকে C। মানে সম্পর্কটা মাঝখানে কারও মাধ্যমে।

   | EmpID (key) | DeptID | DeptName |
   |---|---|---|
   | 11 | D1 | Accounts |
   | 12 | D1 | Accounts |
   | 13 | D2 | IT |

   ![EmpID থেকে DeptID, DeptID থেকে DeptName; লাল পথে EmpID থেকে DeptName](images/database-transitive-dependency-0114.svg)
   *মাঝের নীল ঘরটি দেখুন: DeptName জানার আসল চাবি `DeptID`, `EmpID` নয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কর্মচারী 11 জানলে dept পাই D1।
   - ধাপ ২: D1 জানলে নাম পাই Accounts। `DeptID` কিন্তু key নয়।
   - ধাপ ৩: অর্থাৎ `DeptName` ঘুরপথে key-র উপর নির্ভরশীল। তাই "Accounts" দুবার লেখা হয়েছে। নাম বদলাতে হলে দুই জায়গায় বদলাতে হবে।
   - ধাপ ৪: 3NF অনুযায়ী ভাগ করি: `Employee(EmpID, DeptID)` আর `Department(DeptID, DeptName)`। এখন নামটি একবারই আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1NF দেখে প্রতিটি ঘরে একটি মান আছে কি না।
   - (b) 2NF সরায় **partial** dependency, যেখানে composite key-র এক অংশই যথেষ্ট। এখানে key মাত্র এক column-এর, তাই table আগে থেকেই 2NF-এ আছে।
   - (d) 4NF সরায় **multivalued** dependency।

   **পরীক্ষার জন্য মনে রাখুন**

   - এক লাইনে মনে রাখুন: প্রতিটি non-key column নির্ভর করবে "the key, the whole key, and nothing but the key"-র উপর। "Whole key" = 2NF, "nothing but the key" = 3NF।
   - 3NF-এর পরীক্ষা: প্রতিটি X → A-তে হয় X একটি super key, নয়তো A কোনো candidate key-র অংশ (**prime attribute**)।
   - Partial: key-র **অংশ** → non-key। Transitive: **non-key** → non-key।

   </blockquote>
   </details>

3. **What is the use of BCNF?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Database normalization  
    খ) Fine tuning of software quality  
    গ) Indexing mechanism  
    ঘ) Hashing

   answer: ক — Database normalization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Database normalization।** BCNF হলো table গুছিয়ে সাজানোর, অর্থাৎ normalization-এর, একটি ধাপ।

   **আগে বেসিকটা বুঝি**

   **BCNF**-এর পুরো নাম **Boyce-Codd Normal Form**। নামের শেষের "Normal Form" কথাটিই উত্তর বলে দেয়।

   **Normalization** মানে একটি বড় এলোমেলো table-কে ভেঙে ছোট ছোট গোছানো table বানানো, যাতে একই তথ্য বারবার না লেখা লাগে। এর ধাপগুলোর নাম normal form:

   1NF, তারপর 2NF, 3NF, **BCNF**, 4NF, 5NF। যত সামনে, নিয়ম তত কড়া।

   **এবার প্রশ্নটা সমাধান করি**

   BCNF-এর নিয়ম এক লাইনের: কোনো column যদি আরেক column-কে ঠিক করে দেয়, তাহলে সেই প্রথমটিকে key হতে হবে।

   | student | subject | teacher |
   |---|---|---|
   | Rina | Math | Karim sir |
   | Mitu | Math | Karim sir |
   | Rina | English | Salma madam |

   - ধাপ ১: ধরুন প্রতিটি teacher একটিই subject পড়ান, তাই teacher → subject। আর একজন student একটি subject একজন teacher-এর কাছেই পড়ে, তাই key হলো (student, subject)।
   - ধাপ ২: `teacher` কি key? না, Karim sir দুই row-তে আছেন।
   - ধাপ ৩: তাই BCNF ভাঙল। "Karim sir পড়ান Math" কথাটি দুবার লেখা হয়ে গেছে।
   - ধাপ ৪: ভেঙে করি (teacher, subject) আর (student, teacher)। তথ্যটি এখন একবারই আছে।

   Table গোছানোর এই কাজটাই database normalization।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Software-এর মান ঠিক করা হয় testing আর quality assurance দিয়ে। BCNF table-এর গঠন নিয়ে।
   - (গ) Index হলো দ্রুত খোঁজার ব্যবস্থা, বইয়ের পেছনের সূচির মতো। যেমন B+ tree।
   - (ঘ) Hashing একটি key থেকে হিসাব করে তার রাখার জায়গা বের করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - BCNF দেন Raymond **Boyce** ও E. F. **Codd**, 1974 সালে। একে **3.5NF**-ও বলা হয়।
   - নিয়ম: প্রতিটি non-trivial X → Y-তে X একটি **super key**।
   - BCNF-এ থাকা প্রতিটি table 3NF-এও আছে। উল্টোটা সবসময় সত্য নয়; উপরের table 3NF-এ আছে, BCNF-এ নেই।
   - BCNF-এ ভাঙা সবসময় **lossless** (তথ্য হারায় না) করা যায়, কিন্তু সব dependency রক্ষা না-ও হতে পারে। 3NF-এ দুটিই সম্ভব।

   </blockquote>
   </details>

4. **Which normal form eliminates partial dependency on a candidate key?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 786]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: b — 2NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2NF।** 2NF-এর শর্তই হলো: key নয় এমন column পুরো candidate key-র উপর নির্ভর করবে, তার এক অংশের উপর নয়।

   **আগে বেসিকটা বুঝি**

   **Candidate key** মানে সবচেয়ে কম কয়টি column দিয়ে একটি row-কে নিশ্চিতভাবে চেনা যায়। একটি দোকানের order-এর table দেখি:

   | OrderID | ProductID | ProductName | Qty |
   |---|---|---|---|
   | 1 | P5 | কলম | 10 |
   | 1 | P7 | খাতা | 2 |
   | 2 | P5 | কলম | 4 |

   `OrderID` একা যথেষ্ট নয়, কারণ order 1 দুই row-তে আছে। `ProductID`-ও একা যথেষ্ট নয়, P5 দুবার আছে। দুটি মিলিয়ে তবেই row চেনা যায়। তাই candidate key হলো (OrderID, ProductID)।

   **Partial** মানে আংশিক। এই key-র আংশিক দিয়েই যদি কোনো column জানা যায়, সেটি partial dependency।

   **এবার প্রশ্নটা সমাধান করি**

   বাকি দুটি column-কে একই প্রশ্ন করি: "তোমাকে জানতে key-র কতটুকু লাগে?"

   - ধাপ ১: `Qty` (কয়টি): কোন order আর কোন পণ্য, দুটিই লাগে। ঠিক আছে।
   - ধাপ ২: `ProductName`: শুধু P5 জানলেই "কলম"। Order নম্বর লাগে না। এটিই **partial dependency**।
   - ধাপ ৩: ফলে "কলম" বারবার লেখা হচ্ছে। এক জায়গায় "জেল কলম" করে অন্য জায়গায় ভুলে গেলে data-তে বিরোধ।
   - ধাপ ৪: **2NF** করলে `ProductName` চলে যায় `Product(ProductID, ProductName)`-এ। `OrderItem`-এ থাকে (OrderID, ProductID, Qty)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1NF চায় প্রতিটি ঘরে একটি মান। উপরের table তা মানে, অথচ partial dependency আছে।
   - (c) 3NF-এর নিজের কাজ transitive dependency সরানো। Partial dependency তার আগের ধাপেই সরে যায়।
   - (d) BCNF-এ থাকলে partial dependency থাকে না ঠিকই, কিন্তু এই সমস্যার জন্য যে form বানানো, সেটি 2NF।

   **পরীক্ষার জন্য মনে রাখুন**

   - **P**artial আগে, **T**ransitive পরে: 2NF-এ P, 3NF-এ T। বর্ণমালাতেও P আসে T-র আগে।
   - Partial dependency হতে হলে candidate key-তে **কমপক্ষে দুটি** column থাকতে হবে।
   - 2NF = 1NF + কোনো partial dependency নেই।
   - 2NF করার উপায়: key-র যে অংশে নির্ভর করে, সেই অংশসহ column-টি নতুন table-এ নেওয়া।

   </blockquote>
   </details>

5. **If attribute A determines both attributes B and C, then it is also true that —** *[Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 903]*  
   (a) A → B  
   (b) B → A  
   (c) C → A  
   (d) (B, C) → A

   answer: a — A → B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) A → B।** A জানলে B আর C দুটিই জানা যায়, তাহলে শুধু B তো জানা যাবেই।

   **আগে বেসিকটা বুঝি**

   - **Attribute** মানে table-এর column।
   - **A → B** পড়া হয় "A determines B"। মানে A-র মান একই হলে B-র মানও একই হবে। এই সম্পর্কের নাম **functional dependency (FD)**।

   চেনা উদাহরণ নিই: A = roll, B = নাম, C = জেলা।

   | A (roll) | B (নাম) | C (জেলা) |
   |---|---|---|
   | 1 | Rina | খুলনা |
   | 2 | Karim | ঢাকা |
   | 3 | Rina | খুলনা |

   Roll 1 বললে নাম আর জেলা, দুটিই নিশ্চিতভাবে বলা যায়। তাই A → BC।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: দেওয়া আছে A → BC।
   - ধাপ ২: ডান পাশের দুটিকে আলাদা করা যায়: A → B এবং A → C। যে দুটি উত্তর একসাথে দিতে পারে, সে একটি করেও দিতে পারে। এই নিয়মের নাম **decomposition rule**।
   - ধাপ ৩: অপশনে A → B আছে। এটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   উপরের table দিয়েই তিনটি ধরা যায়, কারণ তীর উল্টো দিকে চলে না:

   - (b) B → A: নাম Rina হলে roll 1, নাকি 3? নিশ্চিত বলা যায় না।
   - (c) C → A: জেলা খুলনা হলে roll 1 বা 3, আবারও অনিশ্চিত।
   - (d) (B, C) → A: Rina আর খুলনা দুটি একসাথে জানলেও roll 1 আর 3 দুটিই মেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Decomposition:** X → YZ হলে X → Y এবং X → Z।
   - **Union:** X → Y এবং X → Z হলে X → YZ। ঠিক উল্টো কাজ।
   - ভাঙা যায় শুধু **ডান** পাশ। AB → C থেকে A → C বলা যায় না।
   - FD উল্টানো যায় না: A → B থাকলেই B → A হয় না।
   - **Armstrong's axioms** তিনটি: reflexivity, augmentation, transitivity। বাকি নিয়ম এগুলো থেকেই আসে।

   </blockquote>
   </details>

6. **If a table is normalized so that all its determinants are candidate keys then, the tableis in-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 903], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 508 (ET: ANZA)]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: d — BCNF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) BCNF।** "সব determinant-ই candidate key" কথাটি BCNF-এরই সংজ্ঞা।

   **আগে বেসিকটা বুঝি**

   - X → Y মানে X জানলে Y জানা যায়।
   - **Determinant** হলো তীরের **বাঁ পাশের** জিনিসটি, মানে X। যে অন্যকে "determine" বা ঠিক করে দেয়।
   - **Candidate key** হলো যে column (বা column-এর দল) একটি row-কে আলাদা করে চেনায়, বাড়তি কিছু ছাড়া।

   তাহলে প্রশ্নটি বলছে: এমন table, যেখানে তীরের বাঁ পাশে key ছাড়া আর কেউ বসে না।

   **এবার প্রশ্নটা সমাধান করি**

   `Employee(EmpID, DeptID, DeptName)` table-এ determinant-গুলো পরীক্ষা করি:

   | FD | Determinant | Candidate key? |
   |---|---|---|
   | EmpID → DeptID | EmpID | হ্যাঁ |
   | DeptID → DeptName | DeptID | **না** |

   - ধাপ ১: `DeptID` অন্যকে ঠিক করে, অথচ নিজে key নয়। তাই table-টি BCNF-এ নেই।
   - ধাপ ২: ভেঙে করি `Employee(EmpID, DeptID)` আর `Department(DeptID, DeptName)`।
   - ধাপ ৩: এখন প্রথমটিতে একমাত্র determinant `EmpID`, দ্বিতীয়টিতে `DeptID`। দুটিই নিজের table-এর key। এবার দুটি table-ই **BCNF**-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1NF শুধু চায় প্রতিটি ঘরে একটি মান। Determinant নিয়ে কিছু বলে না।
   - (b) 2NF শুধু partial dependency আটকায়।
   - (c) 3NF কাছাকাছি, কিন্তু একটি ছাড় দেয়: ডান পাশের column কোনো candidate key-র অংশ হলে বাঁ পাশে key না থাকলেও চলে। "**সব** determinant key" হলে সেই ছাড় আর থাকে না, তাই উত্তর BCNF।

   প্রশ্নের "tableis" একটি ছাপার ভুল, হবে "table is"।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে "**determinant**" শব্দ দেখলেই প্রথমে ভাবুন **BCNF**।
   - BCNF 3NF-এর চেয়ে কড়া, তাই নাম 3.5NF। BCNF-এ থাকা table 1NF, 2NF, 3NF সবগুলোতেই থাকে।
   - মাত্র দুটি column-এর table সবসময় BCNF-এ থাকে।
   - আনুষ্ঠানিকভাবে বলা হয়, প্রতিটি non-trivial X → Y-তে X হবে **super key**।

   </blockquote>
   </details>

7. **Which one is correct in case of normalization-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 903], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 508 (ET: ANZA)]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases

   answer: b — Normalization reduces duplicates  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Normalization reduces duplicates।** Normalization একই তথ্য বারবার লেখা কমায়, তবে একেবারে শূন্য করে না।

   **আগে বেসিকটা বুঝি**

   **Duplicate** বা redundancy মানে একই তথ্য একাধিক জায়গায়। **Normalization** মানে বড় table ভেঙে ছোট করা, যাতে একটি তথ্য এক জায়গাতেই থাকে।

   আগের table:

   | EmpID | DeptID | DeptName |
   |---|---|---|
   | 11 | D1 | Accounts |
   | 12 | D1 | Accounts |
   | 13 | D1 | Accounts |

   "Accounts" তিনবার লেখা। এবার ভাঙি:

   | EmpID | DeptID |
   |---|---|
   | 11 | D1 |
   | 12 | D1 |
   | 13 | D1 |

   | DeptID | DeptName |
   |---|---|
   | D1 | Accounts |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Accounts" ছিল 3 বার, এখন 1 বার। অর্থাৎ duplicate **কমেছে**।
   - ধাপ ২: কিন্তু `D1` এখনও বারবার আছে। এটি বাদ দেওয়া যায় না, কারণ এটিই **foreign key**: কে কোন dept-এর, সেটা এটিই বলে।
   - ধাপ ৩: কিছু পুনরাবৃত্তি রয়েই গেল। তাই "eliminates" নয়, সঠিক শব্দ "**reduces**"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Maximizes মানে সবচেয়ে বাড়ায়, ঠিক উল্টো কথা।
   - (c) Eliminates মানে পুরোপুরি দূর করে। অনেক বইয়ে হালকাভাবে এমন লেখা থাকে, তাই এটিই বড় ফাঁদ। কিন্তু foreign key-র মান তো বারবার আসেই।
   - (d) "Normalization increases" বাক্যটি অসম্পূর্ণ। বাড়ে table-এর সংখ্যা, duplicate নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Normalization-এর লক্ষ্য: redundancy কমানো এবং insert, update ও delete **anomaly** (অদলবদলের সময়কার গোলমাল) এড়ানো।
   - এর দাম: table বেশি, তাই data একসাথে দেখতে **join** বেশি লাগে।
   - **Denormalization:** দ্রুত পড়ার জন্য ইচ্ছা করে কিছু redundancy ফেরত আনা। Data warehouse-এ চলে।
   - Normalization-এর ধারণা দেন **E. F. Codd**।
   - অপশনে "reduces" আর "eliminates" দুটিই থাকলে "reduces" বেছে নিন।

   </blockquote>
   </details>

8. **If attribute A determines both attributes B and C then, it is also true that—** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 508 (ET: ANZA)]*  
   (a) A \rightarrow B  
   (b) B \rightarrow A  
   (c) C \rightarrow A  
   (d) (BC) \rightarrow A

   answer: a — A \rightarrow B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) A → B।** "A determines both B and C" কথাটির ভেতরেই "A determines B" আছে।

   **আগে বেসিকটা বুঝি**

   অপশনের `\rightarrow` লেখাটি আসলে একটি তীর চিহ্ন, →। ছাপার সময় তীরের বদলে তার code-টাই রয়ে গেছে। তাই অপশন (a) মানে **A → B**।

   A → B মানে **functional dependency**: A-র একটি মানের জন্য B-র একটিই মান। যেমন NID নম্বর → জন্মতারিখ। একটি NID নম্বরের মানুষের জন্মতারিখ একটিই।

   **এবার প্রশ্নটা সমাধান করি**

   A = NID, B = জন্মতারিখ, C = রক্তের group ধরে দেখি।

   - ধাপ ১: NID জানলে জন্মতারিখ আর রক্তের group দুটিই জানা যায়: A → BC।
   - ধাপ ২: তাহলে NID জানলে শুধু জন্মতারিখও জানা যায়: A → B।

   নিয়ম দিয়ে প্রমাণ করলে:

   - BC → B সবসময় সত্য, কারণ B নিজেই BC-র ভেতরে আছে (**reflexivity**)।
   - A → BC আর BC → B মিলিয়ে A → B (**transitivity**)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) B → A: একই দিনে হাজারো মানুষের জন্ম। জন্মতারিখ দিয়ে NID বলা যায় না।
   - (c) C → A: O+ রক্ত লাখো মানুষের। রক্তের group দিয়েও NID বলা যায় না।
   - (d) (BC) → A: একই দিনে জন্ম আর একই রক্তের group, এমন মানুষও অনেক। দুটি মিলিয়েও নিশ্চিত হওয়া যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | নিয়ম | কী বলে |
   |---|---|
   | Reflexivity | Y যদি X-এর অংশ হয়, তবে X → Y |
   | Augmentation | X → Y হলে XZ → YZ |
   | Transitivity | X → Y, Y → Z হলে X → Z |
   | Union | X → Y, X → Z হলে X → YZ |
   | Decomposition | X → YZ হলে X → Y, X → Z |
   | Pseudotransitivity | X → Y, WY → Z হলে WX → Z |

   - প্রথম তিনটি **Armstrong's axioms**, পরের তিনটি তা থেকে পাওয়া।
   - Axiom-গুলো **sound** (ভুল FD দেয় না) ও **complete** (যত FD হওয়া সম্ভব, সব বের করতে পারে)।

   </blockquote>
   </details>

9. **Which normal form is considered adequate for normal relational database design?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 8 (ET: BIBM)], [Combined Bank Senior Officer (IT) 04.10.2024 (ET: ANZA)]*  
   a) 2NF  
   b) 5NF  
   c) 4NF  
   d) 3NF

   answer: d — 3NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 3NF।** সাধারণ database-এর জন্য 3NF পর্যন্ত গেলেই বেশির ভাগ সমস্যা মিটে যায়, এর পরে যাওয়ার দরকার কমই পড়ে।

   **আগে বেসিকটা বুঝি**

   **Normal form** হলো table গোছানোর ধাপ: 1NF, 2NF, 3NF, BCNF, 4NF, 5NF। প্রতিটি ধাপ এক ধরনের সমস্যা সরায়। কিন্তু প্রতি ধাপে সাধারণত table-ও বাড়ে, আর table বাড়লে data একসাথে দেখতে বেশি **join** লাগে।

   ঘর গোছানোর মতো: মেঝে ঝাড়া আর জিনিস গুছিয়ে রাখা রোজ দরকার। কিন্তু প্রতিটি বইয়ের পাতা মোছা সাধারণত কেউ করে না। প্রশ্ন হলো, কোথায় থামলে **adequate**, মানে যথেষ্ট?

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | যে সমস্যা সরে | কতটা দেখা যায় |
   |---|---|---|
   | 1NF | এক ঘরে অনেক মান | প্রায়ই |
   | 2NF | partial dependency | প্রায়ই |
   | 3NF | transitive dependency | প্রায়ই |
   | 4NF | multivalued dependency | কম |
   | 5NF | join dependency | খুব কম |

   - ধাপ ১: 2NF-এ থামলে transitive dependency থেকে যায়, তাই একই তথ্য বারবার লেখা হয়।
   - ধাপ ২: 3NF-এ গেলে চেনা সমস্যাগুলো প্রায় শেষ।
   - ধাপ ৩: এর পরের সমস্যা বিরল, অথচ বাড়তি table-এর ঝামেলা আছে। তাই যথেষ্ট হলো **3NF**।

   Microsoft-এর নির্দেশিকাতেও 3NF-কে বেশির ভাগ application-এর জন্য দরকারি সর্বোচ্চ ধাপ বলা হয়েছে। প্রশ্নটি GATE 1998-এও এসেছিল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2NF যথেষ্ট নয়, transitive dependency থেকে যায়।
   - (b) 5NF অতিরিক্ত। বাস্তবে খুব কম লাগে।
   - (c) 4NF লাগে শুধু এক key-র সঙ্গে দুটি আলাদা তালিকা জুড়ে থাকলে। সাধারণ নকশায় তা কম হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - 3NF-এ ভাঙলে দুটি সুবিধাই সবসময় সম্ভব: **lossless** (তথ্য হারায় না) আর **dependency preserving** (সব নিয়ম টিকে থাকে)। BCNF-এ দ্বিতীয়টির নিশ্চয়তা নেই।
   - "Adequate" বা "practical design" জিজ্ঞেস করলে উত্তর **3NF**।
   - Data warehouse-এ দ্রুত পড়ার জন্য ইচ্ছা করে **denormalized** নকশা নেওয়া হয়।

   </blockquote>
   </details>

10. **Functional dependency use in which normalizations?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Second Normal Form (2NF)

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Second Normal Form (2NF)।** Functional dependency-র ধারণা প্রথম কাজে লাগে 2NF-এ। পুরো উত্তর লিখতে হলে 2NF, 3NF ও BCNF তিনটিই বলুন।

   **আগে বেসিকটা বুঝি**

   **Functional dependency (FD)** মানে একটি column-এর মান জানলে আরেকটির মান নিশ্চিত বলা যায়। যেমন গাড়ির নম্বর → মালিকের নাম। তীরের বাঁ পাশেরটি জানা, ডান পাশেরটি বের করা যায়।

   **Normalization** হলো table ভেঙে গোছানো। ভাঙতে হলে আগে জানতে হয় কে কার উপর নির্ভর করে। সেই খবরটাই দেয় FD।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি ধাপকে জিজ্ঞেস করি, "তোমার নিয়ম যাচাই করতে কি FD দেখতে হয়?"

   - ধাপ ১: **1NF:** না। শুধু দেখতে হয় প্রতিটি ঘরে একটি মান আছে কি না।
   - ধাপ ২: **2NF:** হ্যাঁ। দেখতে হয় কোনো column composite key-র শুধু এক অংশের উপর নির্ভর করছে কি না।
   - ধাপ ৩: **3NF:** হ্যাঁ। দেখতে হয় key নয় এমন column আরেকটিকে ঠিক করছে কি না।
   - ধাপ ৪: **BCNF:** হ্যাঁ। দেখতে হয় প্রতিটি FD-র বাঁ পাশে key আছে কি না।

   2NF-ই প্রথম "হ্যাঁ"। তাই একটি মাত্র নাম চাইলে **2NF**।

   **পরীক্ষার জন্য মনে রাখুন**

   | Normal form | কিসের উপর দাঁড়িয়ে |
   |---|---|
   | 1NF | প্রতি ঘরে একটি (atomic) মান |
   | 2NF | FD: partial dependency থাকবে না |
   | 3NF | FD: transitive dependency থাকবে না |
   | BCNF | FD: প্রতিটি determinant key হবে |
   | 4NF | multivalued dependency |
   | 5NF | join dependency |

   - কোন কোন column একটি column থেকে বের করা যায়, তার পুরো তালিকাকে বলে **closure**, লেখা হয় X⁺। Candidate key খুঁজতে এটি লাগে।

   </blockquote>
   </details>

11. **Which normal forms use functional dependency?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: 2NF, 3NF এবং BCNF।** এই তিনটি normal form-এর নিয়ম functional dependency দিয়েই লেখা।

   **আগে বেসিকটা বুঝি**

   **Functional dependency (FD)** লেখা হয় X → Y। মানে X-এর মান একই হলে Y-এর মানও একই হবে। যেমন RollNo → Name: roll 5 সবসময় একই মানুষ।

   সব নির্ভরতা ভালো নয়। Table-এ শুধু "key → অন্য column" ধরনের তীর থাকলে সব ঠিক। অন্য রকম তীর থাকলে একই তথ্য বারবার লেখা হয়। একেকটি normal form একেক রকম খারাপ তীর সরায়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি table ধরি: `Result(Roll, SubCode, Name, TeacherID, TeacherName, Marks)`। Key হলো (Roll, SubCode), আর প্রতিটি subject একজন teacher পড়ান।

   | তীর | সমস্যা | কোন ধাপে সরে |
   |---|---|---|
   | (Roll, SubCode) → Marks | নেই, পুরো key | - |
   | Roll → Name | key-র এক অংশ (partial) | **2NF** |
   | SubCode → TeacherID | key-র এক অংশ (partial) | **2NF** |
   | TeacherID → TeacherName | key নয়, তবু আরেকটিকে ঠিক করছে (transitive) | **3NF** |

   - ধাপ ১: প্রথমে partial তীর দুটি সরালে **2NF**।
   - ধাপ ২: তারপর TeacherID → TeacherName আলাদা table-এ গেলে **3NF**।
   - ধাপ ৩: শেষে দেখা হয়, বাকি সব তীরের বাঁ পাশে কি key আছে? থাকলে **BCNF**।
   - ধাপ ৪: তিনটি ধাপেই তীর, মানে FD দেখতে হলো। 1NF-এ শুধু প্রতি ঘরে একটি মান আছে কি না দেখা হয়, তীর লাগে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - FD লাগে: **2NF, 3NF, BCNF**। লাগে না: **1NF**।
   - **4NF** দাঁড়িয়ে multivalued dependency-র উপর, **5NF** join dependency-র উপর।
   - একটিমাত্র নাম চাইলে লিখুন 2NF, কারণ FD-র ব্যবহার শুরু সেখান থেকেই।
   - নতুন FD বের করার নিয়ম: **Armstrong's axioms** (reflexivity, augmentation, transitivity)।
   - Normal form যাচাইয়ের আগে candidate key খুঁজতে হয়, আর তা করা হয় **attribute closure** (X⁺) দিয়ে।

   </blockquote>
   </details>

12. **"There must not be any partial dependency "Which of the following Normal Forms holds this condition?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 43 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) 1NF  
   (খ) 2NF  
   (গ) 3NF  
   (ঘ) BCNF

   answer: খ — 2NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) 2NF।** "কোনো partial dependency থাকা যাবে না", এটিই 2NF-এর নিজের শর্ত।

   **আগে বেসিকটা বুঝি**

   পরীক্ষার ফলের একটি table দেখি। একজন student অনেক subject-এর পরীক্ষা দেয়:

   | RollNo | SubjectCode | StudentName | Marks |
   |---|---|---|---|
   | 1 | CS1 | Rina | 80 |
   | 1 | CS2 | Rina | 75 |
   | 2 | CS1 | Karim | 90 |

   - শুধু `RollNo` দিয়ে একটি row চেনা যায় না (1 আছে দুবার)। তাই **key** হলো (RollNo, SubjectCode) একসাথে। দুই বা বেশি column-এর key-কে **composite key** বলে।
   - `Marks` = 80, এটি বলতে কোন student আর কোন subject দুটিই লাগে।
   - `StudentName` বলতে শুধু `RollNo` লাগে। Key-র অংশমাত্র দিয়ে কাজ চলে যাচ্ছে। এর নাম **partial dependency**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি normal form-এর একটি করে মূল শর্ত আছে। প্রশ্নের শর্তটি কার, সেটাই খুঁজতে হবে।
   - ধাপ ২: 1NF-এর শর্ত প্রতি ঘরে একটি মান। 2NF-এর শর্ত **partial dependency নেই**। 3NF-এর শর্ত transitive dependency নেই।
   - ধাপ ৩: মিলে গেল **2NF**।

   উপরের table-কে 2NF-এ আনতে নামটি সরাই: `Student(RollNo, StudentName)` আর `Result(RollNo, SubjectCode, Marks)`।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 1NF partial dependency মেনে নেয়। উপরের table-টিই 1NF-এ আছে।
   - (গ) 3NF-এও partial dependency থাকে না, কারণ 3NF হতে হলে আগে 2NF হতে হয়। কিন্তু 3NF নিজে যোগ করে অন্য শর্ত: transitive dependency নেই।
   - (ঘ) BCNF-এর শর্ত প্রতিটি determinant (তীরের বাঁ পাশের column) একটি key হবে।

   **পরীক্ষার জন্য মনে রাখুন**

   - শর্ত ধরে নাম বলুন: atomic মান = **1NF**, partial নেই = **2NF**, transitive নেই = **3NF**, সব determinant key = **BCNF**, multivalued নেই = **4NF**।
   - Normal form-গুলো সিঁড়ির মতো: 3NF-এ থাকা table 1NF আর 2NF-এও থাকে।
   - সব candidate key এক column-এর হলে table 1NF-এ থাকলেই 2NF-এ থাকে।

   </blockquote>
   </details>

13. **To remove partial dependency from a database, which technique you will use?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCN

   answer: b — 2NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2NF।** Table-কে 2NF-এ নিলে partial dependency চলে যায়।

   **আগে বেসিকটা বুঝি**

   একটি কারখানা কয়েকজন supplier-এর কাছ থেকে যন্ত্রাংশ (part) কেনে:

   | SupplierID | PartID | SupplierCity | Qty |
   |---|---|---|---|
   | S1 | P1 | ঢাকা | 300 |
   | S1 | P2 | ঢাকা | 200 |
   | S2 | P1 | খুলনা | 400 |

   এখানে key হলো (SupplierID, PartID), কারণ একটি দিয়ে row চেনা যায় না।

   **Partial dependency** মানে key-র শুধু এক টুকরোর উপর নির্ভর করা। `SupplierCity` জানতে S1 জানাই যথেষ্ট, কোন part তা জানার দরকার নেই। তাই `SupplierCity` partial।

   এতে তিন রকম বিপদ হয়:

   - S1 চট্টগ্রামে চলে গেলে দুই row বদলাতে হয় (**update anomaly**)।
   - নতুন supplier S3 এখনও কিছু না দিলে তার শহর লেখা যায় না, কারণ PartID নেই (**insert anomaly**)।
   - S2-র একমাত্র row মুছলে তার শহরও হারিয়ে যায় (**delete anomaly**)।

   **এবার প্রশ্নটা সমাধান করি**

   2NF-এ নেওয়ার কাজ:

   - ধাপ ১: যে column partial, সেটি চিহ্নিত করি: `SupplierCity`।
   - ধাপ ২: সে key-র যে টুকরোর উপর নির্ভর করে, তাকে সঙ্গে নিয়ে নতুন table: `Supplier(SupplierID, SupplierCity)`।
   - ধাপ ৩: পুরোনো table-এ থাকে `Supply(SupplierID, PartID, Qty)`।
   - ধাপ ৪: এখন S1-এর শহর একবারই লেখা। তিনটি বিপদই গেল। এই কাজের নাম **2NF** করা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1NF শুধু এক ঘরে একাধিক মান থাকা বন্ধ করে।
   - (c) 3NF সরায় transitive dependency, 2NF হয়ে যাওয়ার পরের ধাপে।
   - (d) ছাপায় "BCN" আছে, বোঝানো হয়েছে **BCNF**। এর কাজ প্রতিটি determinant-কে key বানানো।

   **পরীক্ষার জন্য মনে রাখুন**

   - **2NF = partial**, **3NF = transitive**, **BCNF = determinant**, **4NF = multivalued**, **5NF = join**।
   - Partial dependency শুধু **composite key**-র table-এ হয়।
   - তিন anomaly: insert, update, delete। Normalization এগুলো এড়ানোর জন্যই।

   </blockquote>
   </details>

14. **In a schema with attributes A, B, C, D and F following set of functional dependencies are given A => B, A=>C, CD=> E, B=>D, E=>A. Which of the following functional dependencies is not implied by the above set?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 112 (ET: N/A)]*  
   a) CD=>AC  
   b) BD=>CD  
   c) BC=>CD  
   d) AC=>BC

   answer: b — BD=>CD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) BD=>CD।** B আর D জানা থাকলে C কোনোভাবেই বের করা যায় না, তাই এই FD-টি দেওয়া set থেকে আসে না।

   **আগে বেসিকটা বুঝি**

   - **Functional dependency (FD)** `A => B` মানে A জানলে B জানা যায়।
   - **Implied** মানে দেওয়া FD-গুলো থেকে বের করা যায়।
   - যাচাইয়ের উপায় **closure**। হাতে কিছু attribute নিয়ে শুরু করুন, আর দেওয়া নিয়ম দিয়ে নতুন যা যা পাওয়া যায় যোগ করতে থাকুন। শেষে যা জমল, সেটাই closure, লেখা হয় X⁺।

   এটা অনেকটা চাবির খেলার মতো। একটি চাবি দিয়ে বাক্স খুলে আরেকটি চাবি পেলেন, সেটি দিয়ে আরেকটি বাক্স।

   দেওয়া নিয়ম পাঁচটি: `A => B`, `A => C`, `CD => E`, `B => D`, `E => A`।

   (প্রশ্নে attribute-এর তালিকায় F ছাপা, কিন্তু FD-তে আছে E। এটি ছাপার ভুল, F-এর জায়গায় E হবে।)

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনের বাঁ পাশের closure বের করি। ডান পাশের সব attribute তার ভেতরে থাকলে FD-টি implied।

   | অপশন | শুরু | কীভাবে বাড়ল | Closure | ডান পাশ আছে? |
   |---|---|---|---|---|
   | a) CD=>AC | C, D | `CD => E`, `E => A`, `A => B` | {A, B, C, D, E} | হ্যাঁ |
   | **b) BD=>CD** | B, D | `B => D`, কিন্তু D তো আছেই | **{B, D}** | **C নেই** |
   | c) BC=>CD | B, C | `B => D`, `CD => E`, `E => A` | {A, B, C, D, E} | হ্যাঁ |
   | d) AC=>BC | A, C | `A => B`, `B => D`, `CD => E` | {A, B, C, D, E} | হ্যাঁ |

   BD-র ক্ষেত্রে কেন আটকে গেল? `A => B`-র জন্য A লাগে, `CD => E`-র জন্য C লাগে, `E => A`-র জন্য E লাগে। হাতে এর একটিও নেই। তাই C পাওয়ার পথ বন্ধ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) CD থেকে E, E থেকে A পাওয়া যায়, আর C আগেই ছিল। তাই implied।
   - (c) B থেকে D পাওয়া যায়, C আগেই ছিল। তাই implied।
   - (d) A থেকে B পাওয়া যায়, C আগেই ছিল। তাই implied।

   **পরীক্ষার জন্য মনে রাখুন**

   - X → Y implied কি না: X⁺ বের করুন, তাতে Y পুরোটা থাকলে হ্যাঁ।
   - "**not** implied" চাইলে যে অপশনে closure ছোট থেকে যায়, সেটিই উত্তর।
   - X⁺-এ সব attribute থাকলে X একটি **super key**। এখানে A, E, BC, CD চারটিই candidate key।
   - কোনো FD-র ডান পাশে না থাকা attribute প্রতিটি candidate key-তে থাকতেই হবে।
   - একই প্রশ্ন GATE 2005-এ এসেছিল।

   </blockquote>
   </details>

15. **Third normal form is based on the concept of ______.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 116 (ET: N/A)]*  
   a) Normal Dependency  
   b) Closure Dependency  
   c) Functional Dependency  
   d) Transitive Dependency

   answer: d — Transitive Dependency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Transitive Dependency।** 3NF বানানোই হয়েছে transitive dependency সরানোর জন্য।

   **আগে বেসিকটা বুঝি**

   **Transitive** মানে মাঝখানে একজনের হাত ঘুরে যাওয়া। রিনা চেনে করিমকে, করিম চেনে সালামকে, তাই রিনা করিমের মাধ্যমে সালাম পর্যন্ত পৌঁছায়।

   Table-এ একই ব্যাপার:

   | RollNo (key) | DeptID | DeptHead |
   |---|---|---|
   | 1 | CSE | ড. হাসান |
   | 2 | CSE | ড. হাসান |
   | 3 | EEE | ড. নাহার |

   - RollNo → DeptID (student জানলে dept জানা যায়)
   - DeptID → DeptHead (dept জানলে প্রধান জানা যায়)
   - তাই RollNo → DeptHead, কিন্তু `DeptID` ঘুরে। এটিই **transitive dependency**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সমস্যা দেখুন: CSE-র প্রধান বদলালে CSE-র প্রতিটি student-এর row বদলাতে হবে।
   - ধাপ ২: 3NF-এর নিয়ম: key নয় এমন column (`DeptID`) আরেক non-key column-কে (`DeptHead`) ঠিক করতে পারবে না।
   - ধাপ ৩: তাই ভাঙি: `Student(RollNo, DeptID)` আর `Dept(DeptID, DeptHead)`। এখন প্রধানের নাম প্রতি dept-এ একবার।
   - ধাপ ৪: 3NF-এর আসল ধারণা তাহলে **transitive dependency**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "Normal Dependency" নামে database-এ কিছু নেই।
   - (b) "Closure Dependency"-ও নেই। **Closure** হলো কোন কোন column বের করা যায় তার তালিকা, কোনো dependency-র নাম নয়।
   - (c) Functional dependency হলো বড় ধারণা, transitive dependency তারই একটি ধরন। কথাটি 3NF-এর জন্য ভুল নয়, কিন্তু 2NF আর BCNF-এর জন্যও সমান সত্য। **বিশেষ করে 3NF**-এর পরিচয় transitive দিয়েই, তাই (d) বেশি নির্দিষ্ট উত্তর।

   **পরীক্ষার জন্য মনে রাখুন**

   - 2NF: partial dependency। **3NF: transitive dependency**। 4NF: multivalued dependency। 5NF: join dependency।
   - 3NF দেন **E. F. Codd**, 1971 সালে।
   - প্রতিটি X → A-তে X যদি super key হয়, **অথবা** A যদি কোনো candidate key-র অংশ হয়, তাহলে table 3NF-এ আছে।
   - দুটি অপশনই ঠিক মনে হলে বেশি **নির্দিষ্ট**টি নিন।

   </blockquote>
   </details>

16. **If you are assigned to remove partial dependency from a database, which technique you will use?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 180 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

   answer: b — 2NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2NF।** Partial dependency সরানোর ধাপটির নাম Second Normal Form।

   **আগে বেসিকটা বুঝি**

   `Marks(StudentID, CourseID, CourseTitle, Score)` table-টি ধরুন। একজনের অনেক course, এক course-এ অনেক student। তাই একটি row চিনতে (StudentID, CourseID) দুটিই লাগে। এটিই key।

   | StudentID | CourseID | CourseTitle | Score |
   |---|---|---|---|
   | 1 | C1 | Database | 80 |
   | 2 | C1 | Database | 65 |
   | 3 | C1 | Database | 90 |

   Key-র দুই ভাগকে দুটি চাবি ভাবুন:

   - `Score`-এর তালা খুলতে **দুটি চাবিই** লাগে: কোন student, কোন course।
   - `CourseTitle`-এর তালা খোলে শুধু `CourseID` দিয়ে। এক চাবিতেই খুলে যাওয়াটা **partial dependency**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সমস্যা চোখের সামনে: "Database" তিনবার লেখা। 100 জন student হলে 100 বার।
   - ধাপ ২: Course-এর নাম বদলে "DBMS" হলে সব row বদলাতে হবে। একটি বাদ পড়লে একই course-এর দুই নাম হয়ে যাবে।
   - ধাপ ৩: 2NF-এ নামটি নিজের table-এ যায়: `Course(CourseID, CourseTitle)`।
   - ধাপ ৪: বাকিটা থাকে `Marks(StudentID, CourseID, Score)`-এ। এখন নাম একবার লেখা, বদলাতেও হয় এক জায়গায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1NF-এর কাজ এক ঘরে একটি মান রাখা। উপরের table-এ সেটা আগে থেকেই আছে।
   - (c) 3NF-এর কাজ transitive dependency সরানো। `CourseTitle` নির্ভর করছে key-র **অংশের** উপর, non-key column-এর উপর নয়। তাই এটি 2NF-এর ব্যাপার।
   - (d) BCNF পরের আরও কড়া ধাপ: তীরের বাঁ পাশে সবসময় key চাই।

   **পরীক্ষার জন্য মনে রাখুন**

   - ধরন চেনার উপায়: তীর কোথা থেকে বেরিয়েছে দেখুন। **Key-র অংশ** থেকে হলে partial (2NF), **non-key** থেকে হলে transitive (3NF)।
   - প্রশ্নে "technique" বলা হলেও উত্তর normal form-এর নাম।
   - এক জায়গায় বদলে অন্য জায়গায় ভুলে যাওয়ার সমস্যার নাম **update anomaly**।
   - 2NF হতে হলে table-কে আগে 1NF-এ থাকতে হবে।

   </blockquote>
   </details>

17. **The table in below violates the Normal Form(s). Which normal form it violates?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 150 (ET: DU)]*  
   a) All of normal forms listed here  
   b) 3NF  
   c) 2NF  
   d) 1NF

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: এই প্রশ্নের সঙ্গে table-টি ছাপা নেই, তাই শুধু এটুকু দেখে উত্তর বলা যায় না।** তবে একই পরীক্ষার একই প্রশ্ন অন্য বইয়ে table-সহ ছাপা আছে (ঠিক পরের দিকের tournament-এর প্রশ্নটি)। সেই table ধরলে উত্তর হয় **3NF**।

   **আগে বেসিকটা বুঝি**

   **Normal form** হলো table গোছানোর ধাপ: 1NF, 2NF, 3NF। ধাপগুলো সিঁড়ির মতো, নিচেরটি না পেরোলে উপরেরটিতে ওঠা যায় না। **Violate** মানে নিয়ম ভাঙা।

   Table হাতে পেলে নিচ থেকে একটি একটি করে প্রশ্ন করতে হয়:

   | ধাপ | প্রশ্ন | "হ্যাঁ" হলে |
   |---|---|---|
   | ১ | কোনো ঘরে কি একাধিক মান আছে? | 1NF ভেঙেছে |
   | ২ | কোনো column কি composite key-র শুধু এক অংশের উপর নির্ভর করে? | 2NF ভেঙেছে |
   | ৩ | কোনো non-key column কি আরেক non-key column-এর উপর নির্ভর করে? | 3NF ভেঙেছে |

   **এবার প্রশ্নটা সমাধান করি**

   অন্য ছাপার table-টিতে column চারটি: Tournament, Year, Winner, Winner Date of Birth। Key হলো (Tournament, Year)।

   - ধাপ ১: প্রতিটি ঘরে একটি করে মান। 1NF ঠিক আছে।
   - ধাপ ২: বিজয়ী কে, তা বলতে tournament আর বছর দুটিই লাগে। 2NF ঠিক আছে।
   - ধাপ ৩: জন্মতারিখ নির্ভর করে `Winner`-এর উপর, আর `Winner` key নয়। এটি **transitive dependency**। এখানেই **3NF** ভাঙল।

   **বাকি অপশনগুলো কেন ভুল**

   Tournament-এর table ধরলে:

   - (a) সব normal form ভাঙেনি, 1NF আর 2NF ঠিক আছে। এটি ঠিক হতো যদি table 1NF-ই ভাঙত, কারণ তখন উপরের সব ধাপও ভেঙে যায়।
   - (c) 2NF ভাঙেনি, key-র এক অংশের উপর কেউ নির্ভর করে না।
   - (d) 1NF ভাঙেনি, এক ঘরে একাধিক মান নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - এক ঘরে comma দিয়ে অনেক মান, যেমন `017..., 018...` দেখলেই **1NF** ভেঙেছে।
   - নিচের ধাপ ভাঙলে উপরের সব ধাপও ভাঙে। উত্তর দেওয়ার সময় **প্রথম** যে ধাপ ভেঙেছে, সাধারণত সেটিই বলতে হয়।
   - Key-র অংশ → non-key হলে 2NF, non-key → non-key হলে 3NF।

   </blockquote>
   </details>

18. **If you are told to remove the inconsistency from the course table which normalization technique you will use-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 952], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 985]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

   answer: a — 1NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 1NF।** COURSE table-এর এক ঘরে অনেকগুলো মান ঠাসা আছে, আর সেই সমস্যা সরায় 1NF।

   **আগে বেসিকটা বুঝি**

   এই প্রশ্নে table-টি ছাপা নেই। একই পরীক্ষার আরেকটি প্রশ্নে এটি দেওয়া আছে:

   | Course Title | Content |
   |---|---|
   | Web Programming | Python, CSS, JS |

   `Content`-এর ঘরটি দেখুন। একটি ঘরে তিনটি জিনিস: Python, CSS আর JS। এমন column-কে বলে **multivalued attribute**।

   **1NF (First Normal Form)**-এর নিয়ম: প্রতিটি ঘরে একটিমাত্র মান থাকবে, যাকে আর ভাঙার দরকার হয় না। এমন মানকে বলে **atomic**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এক ঘরে তালিকা থাকলে গোলমাল (inconsistency) কীভাবে হয়? কেউ লিখল "JS", আরেক row-তে কেউ লিখল "JavaScript, CSS"। একই জিনিস, দুই রকম লেখা। "কোন course-এ CSS আছে" খুঁজতেও লেখার ভেতরে হাতড়াতে হয়।
   - ধাপ ২: প্রতিটি মানকে নিজের row দিই:

   | Course Title | Content |
   |---|---|
   | Web Programming | Python |
   | Web Programming | CSS |
   | Web Programming | JS |

   - ধাপ ৩: এখন প্রতি ঘরে একটি মান। এই কাজটির নাম **1NF** করা।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 2NF সরায় partial dependency। 1NF না হওয়া পর্যন্ত এই ধাপের প্রশ্নই আসে না।
   - (c) 3NF সরায় transitive dependency, আরও পরের ধাপ।
   - (d) BCNF চায় প্রতিটি determinant key হোক। এক ঘরে অনেক মানের সমস্যা এটির কাজ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - এক ঘরে comma দিয়ে তালিকা দেখলেই উত্তর **1NF**।
   - `Phone1`, `Phone2`, `Phone3` এভাবে একই জিনিসের একাধিক column-ও (**repeating group**) 1NF-এ সরানো হয়।
   - ধাপের ক্রম: 1NF, 2NF, 3NF, BCNF, 4NF, 5NF।
   - 1NF করার পর key বদলে যেতে পারে। এখানে নতুন key হলো (Course Title, Content)।

   </blockquote>
   </details>

19. **The table below violates a normal form. Which normal form does it violate?** *[Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 968]*
   | Tournament | Year | Winner | Winner Date of Birth |
   |---|---|---|---|
   | Indiana Invitational | 1998 | Al Fredrickson | 21 July 1975 |
   | Cleveland Open | 1999 | Bob Albertson | 28 September 1968 |
   | Des Moines Masters | 1999 | Al Fredrickson | 21 July 1975 |
   | Indiana Invitational | 1999 | Chip Masterson | 14 March 1977 |

   (a) All of the normal forms listed here  
   (b) 3NF  
   (c) 2NF  
   (d) 1NF

   answer: b — 3NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 3NF।** জন্মতারিখ নির্ভর করছে বিজয়ীর উপর, অথচ বিজয়ী এই table-এর key নয়। 3NF এটা মানে না।

   **আগে বেসিকটা বুঝি**

   Table-টি বলছে কোন tournament-এ কোন বছর কে জিতেছে, আর তার জন্মতারিখ কত।

   আগে **key** খুঁজি, মানে কী দিয়ে একটি row চেনা যায়:

   - শুধু `Tournament`? Indiana Invitational দুবার আছে (1998, 1999)। হবে না।
   - শুধু `Year`? 1999 আছে তিনবার। হবে না।
   - `Tournament` আর `Year` একসাথে? প্রতিটি জোড়া একবারই আছে। হ্যাঁ।

   তাই key হলো **{Tournament, Year}**। `Winner` key নয়: Al Fredrickson দুই row-তে আছেন।

   ![{Tournament, Year} থেকে Winner, Winner থেকে Date of Birth](images/database-tournament-winner-3nf-0131.svg)
   *লাল তীরটি দেখুন: key নয় এমন একটি column থেকে বেরিয়েছে।*

   **এবার প্রশ্নটা সমাধান করি**

   নিচ থেকে একটি একটি করে normal form পরীক্ষা করি।

   - ধাপ ১, **1NF:** প্রতিটি ঘরে কি একটি মান? হ্যাঁ। ঠিক আছে।
   - ধাপ ২, **2NF:** কেউ কি key-র শুধু এক অংশের উপর নির্ভর করে? 1999 সালে তিনজন আলাদা বিজয়ী, Indiana-তে দুই বছরে দুজন। বিজয়ী জানতে দুটিই লাগে। ঠিক আছে।
   - ধাপ ৩, **3NF:** key নয় এমন column কি আরেকটিকে ঠিক করছে? `Winner` জানলেই জন্মতারিখ জানা যায়। হ্যাঁ, এটি **transitive dependency**। এখানেই নিয়ম ভাঙল।

   ফল কী? Al Fredrickson-এর জন্মতারিখ 21 July 1975 দুবার লেখা। একটিতে বদলে অন্যটিতে ভুলে গেলে এক মানুষের দুই জন্মতারিখ।

   সমাধান দুটি table: (Tournament, Year, Winner) আর (Winner, Date of Birth)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1NF ও 2NF ভাঙেনি, তাই "সব" বলা যায় না।
   - (c) 2NF ভাঙত যদি কোনো column শুধু `Tournament` বা শুধু `Year`-এর উপর নির্ভর করত।
   - (d) 1NF ভাঙত যদি এক ঘরে একাধিক বিজয়ীর নাম থাকত।

   **পরীক্ষার জন্য মনে রাখুন**

   | যা দেখবেন | যা ভেঙেছে |
   |---|---|
   | এক ঘরে অনেক মান | 1NF |
   | key-র অংশ → non-key | 2NF |
   | non-key → non-key | 3NF |
   | key নয় এমন determinant | BCNF |

   - এটি 3NF বোঝানোর বিখ্যাত উদাহরণ, Wikipedia-র "Third normal form" পাতাতেও আছে।
   - প্রথম কাজ সবসময় **key খোঁজা**। Key ভুল হলে পরের সব ভুল।

   </blockquote>
   </details>

20. **If you are assigned to remove partial dependency from a database which technique you will use?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 367], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 993]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

   answer: b — 2NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2NF।** 2NF-এর নিয়ম হলো, প্রতিটি non-key column **পুরো** key-র উপর নির্ভর করবে। তাই partial dependency আর থাকে না।

   **আগে বেসিকটা বুঝি**

   হাসপাতালের একটি table ধরি। একজন রোগী অনেক ডাক্তার দেখান, একজন ডাক্তার অনেক রোগী দেখেন:

   | PatientID | DoctorID | DoctorName | Fee |
   |---|---|---|---|
   | 1 | D1 | ডা. সালমা | 500 |
   | 2 | D1 | ডা. সালমা | 300 |
   | 1 | D2 | ডা. রহিম | 800 |

   - **Composite key:** (PatientID, DoctorID), দুটি মিলিয়ে একটি row চেনা যায়।
   - **Non-key column:** বাকি দুটি, `DoctorName` আর `Fee`।
   - **Partial dependency:** non-key column-টি key-র পুরোটা নয়, এক অংশের উপর নির্ভর করলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `Fee`: কোন রোগী কোন ডাক্তারকে দিলেন, দুটিই লাগে। D1-এর fee-ই দেখুন, রোগী বদলে 500 থেকে 300। এটি ঠিক আছে।
   - ধাপ ২: `DoctorName`: D1 মানেই ডা. সালমা, রোগী যে-ই হোক। এটি partial।
   - ধাপ ৩: আলাদা করি `Doctor(DoctorID, DoctorName)`।
   - ধাপ ৪: মূল table-এ থাকে `Visit(PatientID, DoctorID, Fee)`। দুটি table-ই এখন **2NF**-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1NF এক ঘরে একাধিক মান থাকা বন্ধ করে। উপরের table 1NF-এ থেকেও partial dependency আছে।
   - (c) 3NF সরায় transitive dependency: non-key থেকে non-key।
   - (d) 4NF সরায় **multivalued** dependency। যেমন এক ব্যক্তির কয়েকটি ভাষা আর কয়েকটি শখ, যাদের একে অন্যের সঙ্গে সম্পর্ক নেই, অথচ এক table-এ রাখা।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1NF: atomic মান। 2NF: partial নেই। 3NF: transitive নেই। BCNF: সব determinant key। 4NF: multivalued নেই। 5NF: join dependency নেই।
   - Partial শব্দের মানে আংশিক, মানে key-র **অংশ**। যেখানে key-র অংশ নেই (এক column-এর key), সেখানে partial dependency-ও নেই।
   - 2NF-এ থেকেও table-এ transitive dependency থাকতে পারে। সেটির জন্য 3NF।

   </blockquote>
   </details>

21. **Consider the following table COURSE. What is the main problem/anomaly in the COURSE table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 986], [Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 164 (ET: N/A)]*
   | Course Title | Content |
   |---|---|
   | Web Programming | Python, CSS, JS |

   (a) Attribute name is not created  
   (b) Table is larger  
   (c) Attribute has multiple value  
   (d) It has functional dependency

   answer: c — Attribute has multiple value  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Attribute has multiple value।** `Content` column-এর একটি ঘরেই তিনটি মান আছে: Python, CSS, JS।

   **আগে বেসিকটা বুঝি**

   - **Attribute** মানে table-এর column। এখানে দুটি: `Course Title` আর `Content`।
   - Relational table-এর প্রথম নিয়ম: এক row আর এক column যেখানে মেলে, সেই ঘরে **একটিই মান** থাকবে। এমন মানকে বলে **atomic**, মানে আর টুকরো করার দরকার নেই।
   - **Multivalued attribute** মানে যে column-এর এক ঘরে একাধিক মান।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `Course Title`-এর ঘরে আছে "Web Programming"। একটিই course-এর নাম, ঠিক আছে।
   - ধাপ ২: `Content`-এর ঘরে আছে "Python, CSS, JS"। Comma দিয়ে **তিনটি** আলাদা বিষয়। এখানেই সমস্যা।
   - ধাপ ৩: এতে কী অসুবিধা হয়?
     - "CSS আছে কোন course-এ" খুঁজতে `Content = 'CSS'` লিখলে কিছুই পাওয়া যাবে না, কারণ পুরো ঘরের লেখা "Python, CSS, JS"।
     - শুধু CSS বাদ দিতে হলে পুরো লেখাটি কেটে আবার লিখতে হয়।
   - ধাপ ৪: সমাধান, প্রতিটি বিষয়কে আলাদা row দেওয়া:

   | Course Title | Content |
   |---|---|
   | Web Programming | Python |
   | Web Programming | CSS |
   | Web Programming | JS |

   এটিই table-কে **1NF**-এ আনা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) দুটি column-এরই নাম দেওয়া আছে।
   - (b) Table-এ মাত্র একটি row। বড় হওয়ার প্রশ্ন নেই, আর বড় হওয়া কোনো anomaly-ও নয়।
   - (d) Functional dependency (একটি জানলে আরেকটি জানা) প্রায় সব table-এই থাকে। থাকাটা দোষ নয়, ভুল জায়গায় থাকলে তবেই সমস্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   - এক ঘরে একাধিক মান = **1NF** ভেঙেছে।
   - **Multivalued attribute:** একই জিনিস অনেকগুলো, যেমন একজনের তিনটি phone নম্বর।
   - **Composite attribute:** এক জিনিসের কয়েকটি অংশ, যেমন ঠিকানা = রাস্তা + শহর + postcode।
   - ER diagram-এ multivalued attribute আঁকা হয় **double ellipse** (দুই দাগের ডিম্বাকৃতি) দিয়ে।

   </blockquote>
   </details>

22. **Why do we need to normalize a database?** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 240 (ET: N/A)], [Combined Bank Assistant Programmer 2018 NPU PreliAna 367]*  
   A) To remove redundancy  
   B) To make data meaningful  
   C) To make database secure  
   D) To make database consistency

   answer: A — To remove redundancy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) To remove redundancy।** একই তথ্য বারবার জমা রাখা বন্ধ করাই normalization-এর মূল উদ্দেশ্য।

   **আগে বেসিকটা বুঝি**

   - **Redundancy:** একই তথ্য একাধিক জায়গায় থাকা।
   - **Normalization:** একটি বড় এলোমেলো table-কে নিয়ম মেনে কয়েকটি ছোট table-এ ভাগ করা, তারপর key দিয়ে তাদের যুক্ত রাখা।

   নিচের table-টি দেখুন। প্রতিটি row বলছে কোন student কোন course নিয়েছে, আর সেই course-এর teacher কে।

   | roll | course | teacher |
   |---|---|---|
   | 1 | DBMS | Karim |
   | 2 | DBMS | Karim |
   | 3 | OS | Salma |

   "DBMS পড়ান Karim", এই একটি তথ্য দুই row-তে লেখা। এটাই redundancy।

   **এবার প্রশ্নটা সমাধান করি**

   এই বাড়তি copy থেকে তিন রকম ঝামেলা হয়। এদের নাম **anomaly**।

   - **Update anomaly:** DBMS-এর teacher বদলালে দুই row-ই বদলাতে হবে। একটি বাদ গেলে table-এ দুই রকম তথ্য থাকবে।
   - **Insert anomaly:** নতুন course "AI" পড়াবেন Jamal, কিন্তু এখনো কোনো student নেই। তখন `roll`-এর ঘরে লেখার কিছু থাকে না, তাই তথ্যটি ঠিকমতো রাখা যায় না।
   - **Delete anomaly:** roll 3-এর row মুছলে "OS পড়ান Salma" তথ্যটিও হারিয়ে যায়।

   সমাধান হলো দুটি table করা: `(roll, course)` আর `(course, teacher)`। এখন "DBMS পড়ান Karim" লেখা থাকে মাত্র একবার। Redundancy গেল, সঙ্গে anomaly-ও গেল।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Data-র অর্থ আগে থেকেই থাকে। Normalization শুধু সেটি সাজায়।
   - (C) Security আসে user, password, `GRANT` ও `REVOKE` থেকে, table ভাগ করা থেকে নয়।
   - (D) Consistency (সব জায়গায় একই তথ্য থাকা) বাড়ে ঠিকই, তবে সেটি redundancy কমার **ফল**। মূল উদ্দেশ্য চাইলে redundancy-ই উত্তর।

   **পরীক্ষার জন্য মনে রাখুন**

   - Normalization-এর ধারণা দেন **E. F. Codd**, 1970 সালে।
   - Normalization করলে redundancy কমে, কিন্তু table ও join-এর সংখ্যা বাড়ে।
   - তিনটি anomaly: insert, update, delete।
   - Normalization-এর ভিত্তি **functional dependency**, মানে একটি column-এর মান জানলে আরেকটির মান ঠিক হয়ে যাওয়া (course জানলে teacher জানা যায়)।
   - উল্টো কাজ **denormalization**: দ্রুত পড়ার জন্য ইচ্ছা করে কিছু redundancy ফিরিয়ে আনা।

   </blockquote>
   </details>

23. **In the ________ normal form, a composite attribute is converted to individual attributes.** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1020], [NPU PreliAna 744], [Combined Bank Assistant Programmer 2018 NPU PreliAna 367]*  
   A) First  
   B) Second  
   C) Third  
   D) Fourth

   answer: A — First  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) First।** First Normal Form (1NF) চায় প্রতিটি ঘরে একটিমাত্র অখণ্ড মান, তাই composite attribute-কে এখানেই ভেঙে আলাদা করতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Attribute** মানে table-এর column, যেমন `name` বা `city`।
   - **Composite attribute** মানে এমন attribute, যার ভেতরে আরও ছোট ছোট অর্থপূর্ণ অংশ আছে। যেমন address-এর ভেতরে house, road, city, postcode থাকে।
   - **Atomic value** মানে এমন মান, যাকে আর ভাঙার দরকার নেই। যেমন শুধু `Dhaka`।
   - **Normal form** হলো table ভালোভাবে সাজানোর এক একটি ধাপ: 1NF, 2NF, 3NF ইত্যাদি। প্রথম ধাপ **1NF**-এর শর্ত হলো প্রতিটি ঘরের মান atomic হবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন একটি ঘরে পুরো address একসঙ্গে লেখা।

   | roll | address |
   |---|---|
   | 1 | 12, Mirpur Road, Dhaka, 1205 |

   - ধাপ ২: এই মানটি atomic নয়, কারণ এর চারটি অংশের আলাদা অর্থ আছে। শুধু Dhaka-র student খুঁজতে গেলেও পুরো লেখা ঘাঁটতে হবে।
   - ধাপ ৩: তাই প্রতিটি অংশকে নিজের column দেওয়া হয়।

   | roll | house | road | city | postcode |
   |---|---|---|---|---|
   | 1 | 12 | Mirpur Road | Dhaka | 1205 |

   - ধাপ ৪: এখন সব ঘরে একটি করে মান, অর্থাৎ table 1NF-এর শর্ত মানছে। Composite attribute ভাঙার কাজটি তাই **First** normal form-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Second normal form সরায় **partial dependency**: key কয়েকটি column মিলে তৈরি, অথচ কোনো column নির্ভর করে key-এর শুধু একটি অংশের উপর।
   - (C) Third normal form সরায় **transitive dependency**: key নয় এমন column আরেকটি key নয় এমন column-এর উপর নির্ভর করে।
   - (D) Fourth normal form সরায় **multivalued dependency**: একটি মানের সঙ্গে দুটি সম্পর্কহীন তালিকা জুড়ে থাকা।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1NF তিনটি জিনিস মানে না: composite attribute, multivalued attribute (এক ঘরে একাধিক phone) আর table-এর ভেতরে table।
   - Composite attribute হলে ভেঙে কয়েকটি **column** করুন।
   - Multivalued attribute হলে প্রতিটি মানের জন্য আলাদা **row** বা আলাদা **table** করুন।
   - Derived attribute অন্য মান থেকে হিসাব করা যায়, যেমন জন্মতারিখ থেকে age। এটি সাধারণত জমা রাখা হয় না।

   </blockquote>
   </details>

24. **Repeated data exists in which form?** *[Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1046]*  
   (a) Unnormalized form  
   (b) 1NF  
   (c) 2NF  
   (d) 3NF

   answer: a — Unnormalized form  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Unnormalized form।** যে table-এ এখনো normalization-এর কোনো ধাপ চালানো হয়নি, সেখানেই একই ধরনের data বারবার থাকে।

   **আগে বেসিকটা বুঝি**

   **Normalization** মানে table ধাপে ধাপে গুছিয়ে বাড়তি copy সরানো। প্রতিটি ধাপের নাম **normal form**: 1NF, 2NF, 3NF। গোছানো শুরু করার আগের অবস্থা হলো **unnormalized form**, সংক্ষেপে **UNF**।

   একটি unnormalized table দেখতে এমন:

   | order_no | customer | items |
   |---|---|---|
   | 101 | Rahim | pen, book, bag |
   | 102 | Karim | pen, ruler |

   `items`-এর এক ঘরে অনেকগুলো মান। একই ধরনের মান এভাবে দল বেঁধে বারবার এলে তাকে বলে **repeating group**।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি ধাপে কী সরে যায় দেখুন:

   | Form | কী সরে গেছে |
   |---|---|
   | UNF | কিছুই না, repeating group আছে |
   | 1NF | repeating group |
   | 2NF | key-এর একটি অংশের উপর নির্ভরতা থেকে আসা copy |
   | 3NF | key নয় এমন column-এর উপর নির্ভরতা থেকে আসা copy |

   - ধাপ ১: Repeating group থাকলে table 1NF হয়ই না। তাই (b), (c), (d) তিনটিতেই এটি আগে সরানো থাকে।
   - ধাপ ২: Repeated data যার পরিচয়ই, সেটি হলো **unnormalized form**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 1NF-এ repeating group নেই। তবে কিছু তথ্যের বাড়তি copy তখনো থাকতে পারে, তাই এখানে একটু ভেবে উত্তর দিন।
   - (c) 2NF-এ বাড়তি copy 1NF-এর চেয়ে কম।
   - (d) 3NF-এ আরও কম। চার অপশনের মধ্যে এটিই সবচেয়ে গোছানো।

   **পরীক্ষার জন্য মনে রাখুন**

   - UNF-এর চিহ্ন হলো **repeating group**; 1NF-এর প্রথম কাজ সেটি সরানো।
   - উপরের normal form-এ গেলে redundancy (বাড়তি copy) কমে, table-এর সংখ্যা বাড়ে।
   - UNF-কে কোথাও কোথাও **0NF**-ও লেখা হয়।

   </blockquote>
   </details>

25. **Repeated data exist at—** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 246 (ET: N/A)], [NPU PreliAna clouditorg exam], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 367]*  
   A) unnormalized  
   B) 1NF  
   C) 2NF  
   D) 3NF

   answer: A — unnormalized  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) unnormalized।** Table গোছানোর আগের কাঁচা অবস্থাতেই একই data বারবার পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   ধরুন একটি খাতায় student-দের phone number এভাবে লেখা হলো:

   | roll | name | phone1 | phone2 | phone3 |
   |---|---|---|---|---|
   | 1 | Rahim | 0171 | 0181 | |
   | 2 | Karim | 0191 | | |

   `phone1`, `phone2`, `phone3` আসলে একই জিনিস, শুধু বারবার লেখা। একে বলে **repeating group**। কারও চারটি phone হলে নতুন column লাগবে, আবার কারও একটি হলে ঘর ফাঁকা পড়ে থাকবে।

   এমন অগোছালো table হলো **unnormalized**। একে নিয়ম মেনে গোছানোর নাম **normalization**, আর গোছানোর ধাপগুলো হলো 1NF, 2NF, 3NF।

   **এবার প্রশ্নটা সমাধান করি**

   1NF-এ নিতে হলে phone-গুলো আলাদা row-তে যাবে:

   | roll | phone |
   |---|---|
   | 1 | 0171 |
   | 1 | 0181 |
   | 2 | 0191 |

   - ধাপ ১: এখানে আর phone1, phone2 নেই। অর্থাৎ repeated data-র দলটি **1NF-এই** ভেঙে গেছে।
   - ধাপ ২: 2NF আর 3NF আসে 1NF-এর পরে, তাই সেখানেও এটি নেই।
   - ধাপ ৩: তাহলে repeated data থাকে 1NF-এর আগে, অর্থাৎ **unnormalized** অবস্থায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 1NF-এর শর্তই হলো repeating group থাকবে না।
   - (C) 2NF-এ আরও সরে partial dependency, মানে key-এর শুধু একটি অংশের উপর নির্ভরতা।
   - (D) 3NF-এ আরও সরে transitive dependency, মানে key নয় এমন column-এর মাধ্যমে ঘুরপথে নির্ভরতা।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: UNF → 1NF → 2NF → 3NF → BCNF। ডানে গেলে বাড়তি copy কমে।
   - "Repeating group আছে" দেখলে উত্তর unnormalized; "repeating group সরায়" দেখলে উত্তর 1NF।
   - 1NF বা 2NF-এও কিছু redundancy (একই তথ্যের বাড়তি copy) থাকতে পারে, তবে সবচেয়ে বেশি থাকে unnormalized table-এ।

   </blockquote>
   </details>

26. **What is normalization?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 258 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 367], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1050]*  
   A) To Remove Redundancy  
   B) To make Database  
   C) To make data meaningful  
   D) To make database Consistency

   answer: A — To Remove Redundancy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) To Remove Redundancy।** Normalization হলো table এমনভাবে সাজানো, যাতে একটি তথ্য একবারই জমা থাকে।

   **আগে বেসিকটা বুঝি**

   **Redundancy** মানে একই তথ্যের বাড়তি copy। যেমন একটি employee table-এ প্রতিটি row-তে department-এর phone-ও লেখা:

   | emp_id | name | dept | dept_phone |
   |---|---|---|---|
   | 1 | Rahim | IT | 555 |
   | 2 | Karim | IT | 555 |
   | 3 | Salma | HR | 777 |

   IT-এর phone 555, এই তথ্য দুবার আছে। IT-তে 100 জন থাকলে 100 বার থাকত।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: খেয়াল করুন, phone আসলে employee-র নয়, **department**-এর তথ্য।
   - ধাপ ২: তাই table দুই ভাগ করি: `Employee(emp_id, name, dept)` আর `Department(dept, dept_phone)`।
   - ধাপ ৩: এখন `Department`-এ IT-এর phone একবারই আছে। বদলাতে হলে এক জায়গায় বদলালেই চলে।
   - ধাপ ৪: দরকার হলে `dept` column দিয়ে দুই table আবার জোড়া যায়, তাই কোনো তথ্য হারায় না।

   এই ভাগ করার প্রক্রিয়াই normalization, আর এর লক্ষ্য **redundancy সরানো**। প্রশ্নে "What is" লেখা থাকলেও অপশনগুলো উদ্দেশ্য বোঝাচ্ছে, তাই উত্তর সেভাবেই বাছতে হবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Database বানানো হয় `CREATE DATABASE` command দিয়ে। Normalization হলো table-এর নকশা ঠিক করা।
   - (C) "Rahim, IT" তথ্যটি আগেও অর্থপূর্ণ ছিল। Normalization অর্থ যোগ করে না।
   - (D) Consistency মানে সব জায়গায় একই ও সঠিক তথ্য থাকা। Copy কমলে এটি এমনিতেই বাড়ে, তাই এটি ফল, মূল লক্ষ্য নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | সাল | কী এলো | কে দিলেন |
   |---|---|---|
   | 1970 | 1NF | E. F. Codd |
   | 1971 | 2NF ও 3NF | E. F. Codd |
   | 1974 | BCNF | Boyce ও Codd |
   | 1977 | 4NF | Ronald Fagin |

   - Normalization-এ table **ভাগ** হয় (decomposition), আর ভাগ করা table জোড়া লাগে **join** দিয়ে।
   - Redundancy থেকে আসে insert, update ও delete anomaly।

   </blockquote>
   </details>

27. **_________reduces redundancy and improves integrity:** *[49th Special BCS (Computer Science) NPU PreliAna 842]*  
   (a) Indexing  
   (b) Normalization  
   (c) Denormalization  
   (d) Partitioning

   answer: b — Normalization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Normalization।** এটি একই তথ্যের বাড়তি copy কমায়, ফলে data ভুল বা গরমিল হওয়ার সুযোগও কমে।

   **আগে বেসিকটা বুঝি**

   - **Redundancy:** একই তথ্য কয়েক জায়গায় জমা থাকা।
   - **Integrity:** data সঠিক, পূর্ণ ও গরমিলহীন থাকা।

   দুটির সম্পর্ক একটি উদাহরণে ধরা যায়। একজন customer-এর address যদি তাঁর 5টি order-এর পাশে 5 বার লেখা থাকে, তবে বাসা বদলালে 5 জায়গা ঠিক করতে হবে। 4টি ঠিক করলেন, একটি ভুলে গেলেন। এখন কোন address সত্যি, database নিজেই জানে না। অর্থাৎ redundancy থাকলে integrity নষ্ট হওয়ার ঝুঁকি থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন দুটি কাজ চাইছে: redundancy **কমানো** এবং integrity **বাড়ানো**।
   - ধাপ ২: **Normalization** বড় table ভেঙে ছোট করে। Address চলে যায় `Customer` table-এ, একবারই লেখা থাকে। `Orders` table-এ থাকে শুধু `customer_id`।
   - ধাপ ৩: এক জায়গায় বদলালেই সব order-এর জন্য ঠিক address মেলে। দুটি কাজই হলো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Indexing বইয়ের শেষের index-এর মতো: দ্রুত খুঁজতে সাহায্য করে। এটি copy কমায় না, বরং index নিজেই কিছু বাড়তি জায়গা নেয়।
   - (c) Denormalization ঠিক উল্টো কাজ। Join কমিয়ে দ্রুত পড়ার জন্য ইচ্ছা করে redundancy **যোগ** করে।
   - (d) Partitioning একটি বড় table-কে টুকরা করে রাখে, যেমন সাল ধরে 2024, 2025। এতে search ও দেখাশোনা সহজ হয়, কিন্তু একই তথ্যের copy কমে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | কাজ | উদ্দেশ্য |
   |---|---|
   | Normalization | redundancy কমানো, integrity বাড়ানো |
   | Denormalization | দ্রুত পড়া, বদলে redundancy বাড়ে |
   | Indexing | দ্রুত খোঁজা |
   | Partitioning | বড় table ভাগ করে সামলানো |

   - যেখানে ঘন ঘন data বদলায় (bank-এর লেনদেন, **OLTP**), সেখানে normalized table ভালো।
   - যেখানে মূলত report পড়া হয় (data warehouse, **OLAP**), সেখানে denormalized table বেশি দেখা যায়।

   </blockquote>
   </details>

28. **Multivalued dependency is related to which normal form?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. 3NF  
   B. 5NF  
   C. 4NF  
   D. BCNF

   answer: C — 4NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 4NF।** Fourth Normal Form বানানোই হয়েছে multivalued dependency থেকে আসা বাড়তি row সরানোর জন্য।

   **আগে বেসিকটা বুঝি**

   **Dependency** মানে একটি column-এর মান জানলে আরেকটি column সম্পর্কে কিছু জানা যায়। দুই রকম dependency আলাদা করে চিনুন:

   - **Functional dependency** `X → Y`: একটি X-এর জন্য **একটিই** Y। যেমন একটি roll-এর একটিই name।
   - **Multivalued dependency (MVD)** `X →→ Y`: একটি X-এর জন্য Y-এর একটি **তালিকা**, আর সেই তালিকার সঙ্গে table-এর বাকি column-এর কোনো সম্পর্ক নেই।

   ধরুন Rahim দুটি course নেয় (DBMS, OS), আর তার দুটি hobby (chess, cricket)। Course আর hobby-র মধ্যে কোনো সম্পর্ক নেই। তবু এক table-এ রাখলে সব জোড়া লিখতে হয়:

   | student | course | hobby |
   |---|---|---|
   | Rahim | DBMS | chess |
   | Rahim | DBMS | cricket |
   | Rahim | OS | chess |
   | Rahim | OS | cricket |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এখানে `student →→ course` আর `student →→ hobby`, দুটি MVD আছে।
   - ধাপ ২: 2 course × 2 hobby = 4টি row লাগল। নতুন একটি hobby যোগ করলে আরও 2টি row লাগবে, প্রতিটি course-এর জন্য একটি।
   - ধাপ ৩: **4NF** বলে, এমন সম্পর্কহীন দুটি তালিকা এক table-এ রাখা যাবে না।
   - ধাপ ৪: তাই table ভেঙে `(student, course)` আর `(student, hobby)` করা হয়। এখন নতুন hobby মানে মাত্র 1টি নতুন row।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 3NF সরায় transitive dependency: key নয় এমন column আরেকটি key নয় এমন column-এর উপর নির্ভর করা।
   - (B) 5NF-এর সম্পর্ক **join dependency**-র সঙ্গে: table-টি কয়েকটি ছোট table জোড়া দিয়ে ফিরে পাওয়া যায় কি না।
   - (D) BCNF 3NF-এর কড়া রূপ। এটিও functional dependency নিয়েই কাজ করে, MVD নিয়ে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রশ্নে দেখলে | উত্তর |
   |---|---|
   | atomic value, repeating group | 1NF |
   | partial dependency | 2NF |
   | transitive dependency | 3NF |
   | প্রতিটি determinant একটি candidate key | BCNF |
   | multivalued dependency | 4NF |
   | join dependency | 5NF (Project-Join Normal Form) |

   - 4NF-এর সংজ্ঞা: যেকোনো non-trivial MVD `X →→ Y` থাকলে X-কে **super key** হতে হবে। Super key মানে যা দিয়ে প্রতিটি row আলাদা করা যায়।
   - MVD **trivial** (গুরুত্বহীন) হয়, যদি Y আগে থেকেই X-এর অংশ হয়, অথবা X ও Y মিলেই পুরো table হয়।
   - প্রতিটি functional dependency একটি MVD, কিন্তু উল্টোটা সত্যি নয়। তাই 4NF table সব সময় BCNF-ও।
   - 4NF দেন **Ronald Fagin**, 1977 সালে।

   </blockquote>
   </details>

## Transaction Management & ACID (27)

1. **A bank transfer crashes after debiting one account but before crediting the other the system rolls back the debit. Which ACID property ensures this?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 771]*  
   (a) Isolation  
   (b) Consistency  
   (c) Durability  
   (d) Atomicity

   answer: d — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Atomicity।** Transfer অর্ধেক হয়ে থেমে গেলে বাকি অর্ধেকও মুছে ফেলা, এটাই atomicity-র কাজ।

   **আগে বেসিকটা বুঝি**

   - **Transaction:** কয়েকটি কাজ মিলে একটি পুরো কাজ। Bank transfer-এ দুটি ধাপ: এক account থেকে টাকা কাটা (**debit**), আরেক account-এ যোগ করা (**credit**)।
   - **Rollback:** যতটুকু করা হয়েছে, তা ফিরিয়ে আগের অবস্থায় যাওয়া।
   - **ACID:** ভালো transaction-এর চারটি গুণ: Atomicity, Consistency, Isolation, Durability।

   "Atomic" মানে যাকে ভাগ করা যায় না। তাই **atomicity** মানে transaction-এর সব ধাপ হবে, নইলে একটিও হবে না।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন X-এ আছে 500, Y-তে 200, আর X থেকে Y-তে যাবে 100 টাকা।

   ![X = 500, Y = 200 থেকে শুরু; debit-এর পর crash, মোট 600; rollback-এর পর আবার 500 ও 200](images/database-atomicity-crash-rollback-0141.svg)
   *সবুজ বাক্সটি দেখুন: rollback-এর পর মোট টাকা আবার 700।*

   - ধাপ ১: Debit হলো, X = 400। তখনই system crash করল। Y এখনো 200।
   - ধাপ ২: মোট 700 টাকার জায়গায় 600। 100 টাকা কোথাও নেই।
   - ধাপ ৩: DBMS প্রতিটি পরিবর্তন একটি **log**-এ (হিসাবের খাতা) লিখে রাখে। চালু হয়ে সে log-এ দেখে transfer শেষ হয়নি।
   - ধাপ ৪: Log থেকে পুরনো মান নিয়ে X আবার 500 করে দেয়। আধা কাজ রইল না, তাই এটি **atomicity**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Isolation একসঙ্গে চলা **একাধিক** transaction-কে আলাদা রাখে। এখানে transaction একটিই।
   - (b) Consistency মানে নিয়ম ঠিক থাকা, যেমন মোট টাকা 700-ই থাকা। তবে আধা কাজ ফিরিয়ে নেওয়ার গুণটির নাম atomicity।
   - (c) Durability রক্ষা করে **commit হয়ে যাওয়া** কাজ। এই transfer commit-ই হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   | Property | এক কথায় | কে দেখে |
   |---|---|---|
   | Atomicity | সব, নইলে কিছুই না | recovery system (undo) |
   | Consistency | নিয়ম সব সময় ঠিক | programmer ও constraint |
   | Isolation | একজন আরেকজনকে বিরক্ত করে না | concurrency control (lock) |
   | Durability | commit হলে স্থায়ী | recovery system (redo) |

   - প্রশ্নে "crash", "half", "rolls back" থাকলে আগে atomicity ভাবুন।
   - কোনো কোনো বইয়ে atomicity-র দায়িত্ব **transaction manager**-এর নামে লেখা থাকে।

   </blockquote>
   </details>

2. **Which property of ACID guarantees that a transaction's changes committed completely or rolled back?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 789]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

   answer: c — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Atomicity।** Transaction হয় পুরোটা জমা হবে, নয় পুরোটাই বাতিল হবে, মাঝামাঝি কিছু নেই।

   **আগে বেসিকটা বুঝি**

   **Transaction** হলো কয়েকটি database কাজের একটি দল, যাকে একটি কাজ হিসেবে ধরা হয়। এর শেষ হতে পারে মাত্র দুইভাবে:

   - **Commit:** সব ধাপ ঠিকঠাক হয়েছে, এবার পরিবর্তন স্থায়ী করা হলো।
   - **Rollback:** কোথাও সমস্যা হয়েছে, তাই সব পরিবর্তন ফিরিয়ে নেওয়া হলো।

   **ACID** হলো transaction-এর চারটি গুণের নামের প্রথম অক্ষর। প্রশ্ন জানতে চাইছে, এর কোনটি "হয় পুরো commit, নয় পুরো rollback" নিশ্চিত করে।

   **এবার প্রশ্নটা সমাধান করি**

   Online-এ একটি বই কেনার transaction ভাবুন, তিনটি ধাপ:

   | ধাপ | কাজ | ফল |
   |---|---|---|
   | ১ | stock থেকে 1টি বই কমানো | হলো |
   | ২ | order লেখা | হলো |
   | ৩ | টাকা কাটা | ব্যর্থ, balance নেই |

   - ধাপ ৩ ব্যর্থ, তাই ধাপ ১ ও ২ রেখে দেওয়া যায় না। রাখলে টাকা ছাড়াই order হয়ে যেত।
   - DBMS আগের দুটি ধাপও rollback করে। Stock আগের মতো, order-ও নেই।
   - "সব অথবা কিছুই না" গুণটির নাম **atomicity**। শব্দটি এসেছে atom থেকে, যার আদি অর্থ "যাকে ভাগ করা যায় না"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Consistency দেখে transaction-এর আগে ও পরে database-এর নিয়ম ঠিক আছে কি না। যেমন balance ঋণাত্মক হবে না।
   - (b) Isolation একসঙ্গে চলা transaction-গুলোকে এমন রাখে, যেন তারা একটির পর একটি চলছে।
   - (d) Durability শুরু হয় commit-এর **পরে**: জমা হওয়া data crash হলেও থাকবে। প্রশ্নের "committed" শব্দ দেখে এটি বেছে ফেলবেন না, "or rolled back" অংশটিও পড়ুন।

   **পরীক্ষার জন্য মনে রাখুন**

   - "All or nothing", "fully done or fully undone": **Atomicity**।
   - "Permanent after commit": **Durability**।
   - "Concurrent transactions": **Isolation**।
   - "Valid state", "constraint": **Consistency**।
   - Rollback করতে DBMS **log**-এ রাখা পুরনো মান ব্যবহার করে, এর নাম **undo**।

   </blockquote>
   </details>

3. **What does ACID stand for in database transactions?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 866]*  
   (a) All Columns in Database  
   (b) Atomicity, Consistency, Isolation, Durability  
   (c) Automated Commit in Database  
   (d) Association of Conditions in Data

   answer: b — Atomicity, Consistency, Isolation, Durability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Atomicity, Consistency, Isolation, Durability।** এই চারটি গুণের প্রথম অক্ষর মিলেই ACID।

   **আগে বেসিকটা বুঝি**

   **Transaction** মানে কয়েকটি কাজ মিলে একটি পুরো কাজ, যেমন A থেকে B-তে টাকা পাঠানো। এর মাঝে বিদ্যুৎ চলে যেতে পারে, আবার একই সময়ে হাজার জন টাকা পাঠাতে পারে। তবু হিসাব যেন ঠিক থাকে, সে জন্য DBMS প্রতিটি transaction-এ চারটি গুণ বজায় রাখে।

   ![ACID-এর চারটি গুণ: Atomicity, Consistency, Isolation, Durability](images/database-acid-properties.webp)
   *চারটি নামের প্রথম অক্ষর বাম থেকে ডানে পড়ুন: A, C, I, D। ছবি: GeeksforGeeks।*

   **মনে রাখার সহজ উপায়**

   A থেকে B-তে 500 টাকা পাঠানোর উদাহরণেই চারটি ধরা যায়:

   - **A, Atomicity:** A থেকে কাটা আর B-তে যোগ, দুটিই হবে, নইলে একটিও না।
   - **C, Consistency:** পাঠানোর আগে ও পরে দুজনের মোট টাকা সমান থাকবে, কোনো নিয়ম ভাঙবে না।
   - **I, Isolation:** একই সময়ে অন্য কেউ টাকা পাঠালেও দুটি কাজ জট পাকাবে না।
   - **D, Durability:** "সফল" দেখানোর পর server বন্ধ হলেও লেনদেন মুছে যাবে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "All Columns in Database" অক্ষর মিলিয়ে বানানো কথা, এমন কোনো term নেই।
   - (c) "Automated Commit in Database"-ও বানানো। Auto-commit বলে একটি সুবিধা আছে ঠিকই, কিন্তু ACID-এর অর্থ সেটি নয়।
   - (d) "Association of Conditions in Data"-ও বানানো।

   **পরীক্ষার জন্য মনে রাখুন**

   - ACID নামটি দেন **Theo Härder** ও **Andreas Reuter**, 1983 সালে। ধারণার ভিত্তি ছিল **Jim Gray**-এর আগের কাজ।
   - Atomicity ও durability দেখে **recovery** অংশ (log); isolation দেখে **concurrency control** অংশ (lock)।
   - অনেক NoSQL database মানে **BASE**: Basically Available, Soft state, Eventually consistent।

   </blockquote>
   </details>

4. **A transaction that leaves the database in an inconsistent state if partially executed violates— [কোন transaction database কে inconsistent state-এ ফেলে, যদি এটি partial execute হয়?]** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 218]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Atomicity।** Atomicity বলে transaction পুরোটা হবে, নইলে একটুও না; আধা হয়ে থেকে গেলে এই নিয়মটিই ভাঙে।

   **আগে বেসিকটা বুঝি**

   - **Transaction:** কয়েকটি ধাপ মিলে একটি কাজ।
   - **Partially executed:** কিছু ধাপ হয়েছে, কিছু বাকি থেকে গেছে।
   - **Inconsistent state:** database-এর তথ্য আর মিলছে না, যেমন টাকার মোট হিসাব কমে গেছে।

   প্রশ্নটি কঠিন লাগে, কারণ "inconsistent" শব্দটি দেখলেই Consistency বেছে নিতে ইচ্ছা করে।

   **এবার প্রশ্নটা সমাধান করি**

   X-এ 500, Y-তে 200। X থেকে Y-তে 100 টাকা যাবে।

   | সময় | X | Y | মোট |
   |---|---|---|---|
   | শুরুতে | 500 | 200 | 700 |
   | শুধু প্রথম ধাপ হলো | 400 | 200 | 600 |
   | দুই ধাপই হলো | 400 | 300 | 700 |

   - ধাপ ১: মাঝের row-টিই partial execution। মোট 600, অর্থাৎ inconsistent state।
   - ধাপ ২: **কারণ** খুঁজুন। হিসাব মিলছে না, কারণ কাজটি **অর্ধেক** হয়ে থেমে গেছে।
   - ধাপ ৩: "অর্ধেক কাজ থাকতে পারবে না" নিয়মটির নাম **atomicity**। সেটিই এখানে ভেঙেছে, আর inconsistent state হলো তার ফল।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Consistency মানে একটি **পুরো** transaction database-কে এক সঠিক অবস্থা থেকে আরেক সঠিক অবস্থায় নেয়। প্রশ্নের জোর "if partially executed" কথাটিতে, তাই মূল কারণ atomicity।
   - (c) Isolation একসঙ্গে চলা একাধিক transaction নিয়ে। এখানে তেমন কিছু বলা নেই।
   - (d) Durability commit হওয়ার পর data টিকে থাকা নিয়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে **partial / half / incomplete** থাকলে উত্তর Atomicity, পাশে "inconsistent" লেখা থাকলেও।
   - প্রশ্নে **rule / constraint / valid state** থাকলে উত্তর Consistency।
   - আধা কাজ ফেরানোর উপায় **rollback**, যা log-এর পুরনো মান দেখে করা হয় (undo)।

   </blockquote>
   </details>

5. **Cascadeless schedules prevent:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 849]*  
   (a) deadlocks  
   (b) aborts  
   (c) reading uncommitted data  
   (d) Long transactions

   answer: c — reading uncommitted data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) reading uncommitted data।** Cascadeless schedule-এ কেউ অন্যের লেখা data পড়তে পারে কেবল সেই লেখা commit হওয়ার পরে।

   **আগে বেসিকটা বুঝি**

   - **Schedule:** কয়েকটি transaction একসঙ্গে চললে তাদের read ও write কাজগুলো যে ক্রমে হয়।
   - **Uncommitted data:** যে মান লেখা হয়েছে, কিন্তু এখনো commit (স্থায়ী) হয়নি। এটি বাতিলও হয়ে যেতে পারে। এমন মান পড়াকে বলে **dirty read**।
   - **Cascading rollback:** একটি transaction বাতিল হওয়ায় তার উপর ভরসা করা অন্যগুলোও একে একে বাতিল হওয়া, অনেকটা সারি বেঁধে রাখা domino পড়ার মতো।

   "Cascade-less" মানে যেখানে এই একের পর এক পতন নেই।

   **এবার প্রশ্নটা সমাধান করি**

   ![বামে T2 uncommitted A পড়ায় T1-এর সঙ্গে rollback হয়; ডানে T2 অপেক্ষা করে T1-এর commit-এর পর A পড়ে](images/database-cascading-vs-cascadeless-0145.svg)
   *দুই পাশের দ্বিতীয় বাক্সটি তুলনা করুন: বামে T2 আগেই পড়ে ফেলেছে, ডানে অপেক্ষা করছে।*

   - ধাপ ১: বামে T1 একটি মান A লিখল, commit করেনি। T2 সেটি পড়ে ফেলল।
   - ধাপ ২: T1 fail করলে A-এর ওই মান আর বৈধ থাকে না। T2 ভুল মান নিয়ে কাজ করেছে, তাই তাকেও rollback করতে হয়।
   - ধাপ ৩: Cascadeless schedule সমস্যার গোড়াতেই থামায়। T1 commit না করা পর্যন্ত T2 A পড়তে পারে না।
   - ধাপ ৪: তাই যা বন্ধ হলো, তা হলো **uncommitted data পড়া**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Deadlock মানে দুটি transaction একে অপরের lock-এর জন্য অপেক্ষা করে আটকে থাকা। Cascadeless নিয়ম এটি ঠেকায় না।
   - (b) T1 নিজে তখনো abort (বাতিল) হতে পারে। বন্ধ হয় শুধু সেই abort অন্যদের মধ্যে **ছড়িয়ে পড়া**।
   - (d) Transaction কত লম্বা হবে, সে বিষয়ে এই নিয়ম কিছু বলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Schedule | নিয়ম |
   |---|---|
   | Recoverable | যার লেখা পড়েছি, সে commit করার পরে আমি commit করব |
   | Cascadeless | যার লেখা পড়ব, তার commit-এর পরে **পড়ব** |
   | Strict | তার commit বা abort-এর আগে পড়বও না, **লিখবও না** |

   - প্রতিটি strict schedule cascadeless, আর প্রতিটি cascadeless schedule recoverable। উল্টোটা সব সময় সত্যি নয়।
   - Cascadeless নিয়মে uncommitted মানের উপর **write** করা যায়; strict নিয়মে যায় না।

   </blockquote>
   </details>

6. **Write-ahead logging requires:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 853]*  
   (a) Data first, log later  
   (b) No redo phase  
   (c) log record flushed before data page  
   (d) None of the above

   answer: c — log record flushed before data page  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) log record flushed before data page।** নামেই উত্তর আছে: write-**ahead** logging মানে log আগে লেখা।

   **আগে বেসিকটা বুঝি**

   - **Data page:** disk-এ table-এর data যে ছোট ছোট block-এ থাকে। কাজের সময় এটি memory-তে এনে বদলানো হয়।
   - **Log:** পরিবর্তনের খাতা। প্রতিটি **log record**-এ লেখা থাকে কোন transaction কোন মান বদলাল, পুরনো মান কত আর নতুন মান কত।
   - **Flush:** memory থেকে disk-এ লিখে ফেলা। Memory-র লেখা বিদ্যুৎ গেলে মুছে যায়, disk-এর লেখা থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন T1 একটি মান A-কে 500 থেকে 400 করল।

   ![Memory-তে A 500 থেকে 400 হয়েছে; প্রথমে log record disk-এ যায়, পরে data page disk-এ যায়](images/database-write-ahead-log-order-0146.svg)
   *তীরের নম্বর দেখুন: ১ আগে, ২ পরে।*

   - ধাপ ১: ভাবুন উল্টোটা করা হলো, data page আগে গেল। Disk-এ A = 400, আর তখনই crash।
   - ধাপ ২: T1 commit করেনি, তাই A-কে 500-এ ফেরাতে হবে। কিন্তু 500 সংখ্যাটি কোথাও লেখা নেই।
   - ধাপ ৩: Log আগে গেলে খাতায় "পুরনো 500, নতুন 400" থাকে। তখন crash যখনই হোক, ফেরানো যায়।
   - ধাপ ৪: তাই নিয়ম হলো, data page disk-এ যাওয়ার **আগে** তার log record disk-এ যাবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "Data first, log later" ঠিক উল্টো ক্রম, ধাপ ১-এর বিপদটি এখানেই।
   - (b) WAL ব্যবহার করলে সাধারণত redo phase থাকে। যেমন ARIES নামের পদ্ধতিতে redo একটি আলাদা ধাপ।
   - (d) (c) সঠিক, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Undo** করতে লাগে পুরনো মান; commit না হওয়া কাজ মোছে; এতে **atomicity** রক্ষা হয়।
   - **Redo** করতে লাগে নতুন মান; commit হওয়া কাজ আবার বসায়; এতে **durability** রক্ষা হয়।
   - একটি transaction commit হওয়ার আগে তার সব log record-ও disk-এ যেতে হয়।
   - ARIES recovery-র তিন ধাপ: **Analysis → Redo → Undo**।
   - **Checkpoint** থাকলে crash-এর পর পুরো log গোড়া থেকে পড়তে হয় না।

   </blockquote>
   </details>

7. **A to B transfer balance but not sent to B? Which property in ACID is responsible?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xviii (ET: DU)]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Atomicity।** A থেকে টাকা গেল, B-তে পৌঁছাল না, মানে কাজ অর্ধেক হলো; অর্ধেক কাজ আটকানোর দায়িত্ব atomicity-র।

   **আগে বেসিকটা বুঝি**

   টাকা পাঠানো দেখতে একটি কাজ, কিন্তু database-এ এটি দুটি `UPDATE`:

   ```sql
   UPDATE account SET balance = balance - 1000 WHERE name = 'A';
   UPDATE account SET balance = balance + 1000 WHERE name = 'B';
   COMMIT;
   ```

   এই পুরো দলটির নাম **transaction**। শেষের `COMMIT` বলে, "সব ঠিক আছে, এবার স্থায়ী করো"। **ACID** হলো transaction-এর চারটি গুণ, প্রশ্নে সেগুলোই চারটি অপশন।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের ঘটনা হলো প্রথম `UPDATE` চলেছে, দ্বিতীয়টি চলেনি।
   - ধাপ ২: **Atomicity** বলে, দুটি `UPDATE` যেন আঠা দিয়ে জোড়া। দুটিই হবে, নইলে একটিও না।
   - ধাপ ৩: তাই দ্বিতীয়টি না হলে DBMS প্রথমটিও **rollback** করে, অর্থাৎ A-র 1000 টাকা ফিরিয়ে দেয়।

   প্রশ্নের "responsible" শব্দের মানে এখানে "এই সমস্যা ঠেকানোর দায়িত্ব কার"।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Consistency বলে transaction শেষে নিয়ম ঠিক থাকবে, যেমন A ও B-র মোট টাকা একই। কিন্তু "একটি ধাপ হলো, আরেকটি হলো না" ধরনের ঘটনায় উত্তর atomicity।
   - (c) Isolation লাগে যখন একই সময়ে আরেকজনও A বা B-র টাকা বদলাচ্ছে। এখানে তেমন কেউ নেই।
   - (d) Durability দেখে commit-এর পর টাকা টিকে আছে কি না। এখানে `COMMIT` পর্যন্ত যাওয়াই হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - টাকা কাটা হলো, জমা হলো না: **Atomicity**।
   - দুজন একই সঙ্গে একই balance বদলাচ্ছে: **Isolation**।
   - "সফল" দেখানোর পর server বন্ধ, তবু টাকা ঠিক আছে: **Durability**।
   - Balance শূন্যের নিচে নামা যাবে না, এমন নিয়ম: **Consistency**।

   </blockquote>
   </details>

8. **Money is debited from account A for a transfer to account B, but it is never credited to B. Which ACID property is responsible for preventing this?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Atomicity।** A থেকে কাটা আর B-তে জমা, এই দুটিকে এক সুতোয় বেঁধে রাখে atomicity।

   **আগে বেসিকটা বুঝি**

   - **Debit:** account থেকে টাকা কাটা।
   - **Credit:** account-এ টাকা যোগ করা।
   - **Transaction:** debit আর credit মিলে যে একটি পুরো কাজ।
   - **ACID property:** যে চারটি গুণ থাকলে transaction-এর উপর ভরসা করা যায়: Atomicity, Consistency, Isolation, Durability।

   **এবার প্রশ্নটা সমাধান করি**

   ![Debit-এর পর crash হলে মোট 600 হয়; rollback করলে X = 500, Y = 200 ফিরে আসে](images/database-atomicity-crash-rollback-0141.svg)
   *ছবিতে X হলো প্রশ্নের A, আর Y হলো B। সবুজ বাক্সে সব আগের মতো।*

   - ধাপ ১: প্রশ্নে debit হয়েছে, credit হয়নি। ছবিতে এটি লাল ও হলুদ বাক্সের অবস্থা।
   - ধাপ ২: এমন আধা অবস্থা রাখা চলবে না, এই কথাটিই atomicity: **সব, নইলে কিছুই না**।
   - ধাপ ৩: কীভাবে ঠেকায়? প্রতিটি পরিবর্তনের পুরনো মান একটি **log**-এ লেখা থাকে। Credit না হলে সেই মান দেখে debit ফিরিয়ে নেওয়া হয়। এর নাম **undo** বা rollback।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Consistency বলে কেমন অবস্থা **সঠিক** (A ও B-র মোট টাকা একই থাকবে)। আধা কাজ ফিরিয়ে দিয়ে সেই অবস্থায় ফেরানোর কাজটি atomicity-র।
   - (c) Isolation একাধিক transaction একসঙ্গে চললে তাদের আলাদা রাখে।
   - (d) Durability commit হওয়া পরিবর্তন crash থেকে বাঁচায়। এখানে commit হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - Atomicity রক্ষা হয় **undo** দিয়ে, durability রক্ষা হয় **redo** দিয়ে। দুটিই log দেখে হয়।
   - Bank transfer-এর প্রশ্নে দেখুন কাজটি কোথায় থামল: **মাঝপথে** হলে atomicity, **commit-এর পরে** হলে durability।

   </blockquote>
   </details>

9. **Which one of these is not included in acid property of database?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 904], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 509 (ET: ANZA)]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Durability  
   (d) Display

   answer: d — Display  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Display।** ACID-এর D হলো Durability, Display নয়।

   **আগে বেসিকটা বুঝি**

   **ACID** হলো database **transaction**-এর চারটি গুণ। Transaction মানে কয়েকটি ধাপের একটি পুরো কাজ, যেমন টাকা পাঠানো।

   | অক্ষর | গুণ | সহজ অর্থ |
   |---|---|---|
   | A | Atomicity | সব ধাপ হবে, নইলে একটিও না |
   | C | Consistency | database-এর নিয়ম আগে ও পরে ঠিক থাকবে |
   | I | Isolation | একসঙ্গে চলা কাজগুলো একে অপরকে বিরক্ত করবে না |
   | D | Durability | commit হওয়া কাজ আর হারাবে না |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**not** included", অর্থাৎ যেটি তালিকার বাইরে সেটি চাই।
   - ধাপ ২: অপশন মেলান। Atomicity আছে, Consistency আছে, Durability আছে।
   - ধাপ ৩: **Display** নেই। Display মানে পর্দায় দেখানো। সে কাজ করে app বা website, transaction-এর গুণ এটি নয়।

   এখানে ফাঁদ হলো দুটি অপশনই D দিয়ে শুরু। তাই শুধু অক্ষর নয়, পুরো শব্দটি মনে রাখুন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Atomicity হলো A, তালিকায় আছে।
   - (b) Consistency হলো C, তালিকায় আছে।
   - (c) Durability-ই আসল D।

   **পরীক্ষার জন্য মনে রাখুন**

   - চার অপশনে তিনটি আসল গুণ থাকলে একটি বাদ পড়ে; এখানে বাদ পড়েছে **Isolation**।
   - I দিয়ে **Integrity**, A দিয়ে **Availability** বা **Authenticity** দিয়েও এমন ফাঁদ বানানো যায়। একটিও ACID-এর নয়।
   - **BASE** আলাদা জিনিস, NoSQL-এ চলে: Basically Available, Soft state, Eventually consistent।

   </blockquote>
   </details>

10. **What is the D in ACID property in database?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Durability

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Durability।** একবার commit হয়ে গেলে পরিবর্তন স্থায়ী, crash হলেও হারায় না।

   **আগে বেসিকটা বুঝি**

   **ACID** চারটি শব্দের প্রথম অক্ষর: **A**tomicity, **C**onsistency, **I**solation, **D**urability। এগুলো database **transaction**-এর গুণ। Transaction মানে কয়েকটি ধাপ মিলে একটি পুরো কাজ।

   "Durable" মানে টেকসই। Transaction-এর শেষে **commit** করলে DBMS কথা দেয়, "আপনার কাজ জমা হয়ে গেছে"। **Durability** হলো সেই কথা রাখা।

   **মনে রাখার সহজ উপায়**

   ATM থেকে টাকা জমা দিলেন, পর্দায় দেখাল "সফল"। এক সেকেন্ড পর bank-এর server বন্ধ হয়ে গেল। চালু হওয়ার পরও আপনার টাকা balance-এ আছে। এটাই durability।

   DBMS এটি পারে কীভাবে?

   - ধাপ ১: "সফল" বলার আগেই পরিবর্তনটি disk-এর একটি **log** file-এ লিখে রাখে। Disk-এর লেখা বিদ্যুৎ গেলেও থাকে।
   - ধাপ ২: Crash-এর পর চালু হয়ে log পড়ে।
   - ধাপ ৩: Commit হওয়া কোনো কাজ মূল data file-এ না পৌঁছে থাকলে সেটি আবার বসিয়ে দেয়। একে বলে **redo**।

   **পরীক্ষার জন্য মনে রাখুন**

   | অক্ষর | গুণ | চেনার শব্দ |
   |---|---|---|
   | A | Atomicity | all or nothing |
   | C | Consistency | valid state, constraint |
   | I | Isolation | concurrent transactions |
   | D | Durability | permanent, survives failure |

   - D মানে **Durability**। Data, Display, Dependency বা Distribution নয়।
   - Durability নিশ্চিত করে DBMS-এর **recovery** অংশ। Disk নিজেই নষ্ট হলে লাগে backup।

   </blockquote>
   </details>

11. **What is the D in the ACID properties of a database?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Durability।** ACID-এর D বলে, commit হওয়া data স্থায়ী, পরে system fail করলেও তা থেকে যায়।

   **আগে বেসিকটা বুঝি**

   Database-এ এক একটি পুরো কাজকে বলে **transaction**, যেমন "stock থেকে একটি কমাও, তারপর order লেখো"। কাজ শেষে `COMMIT` দিলে সেটি চূড়ান্ত হয়।

   Transaction-এর উপর ভরসা রাখতে চারটি গুণ লাগে:

   - **A = Atomicity:** পুরো কাজ হবে, নইলে কিছুই হবে না।
   - **C = Consistency:** কাজ শেষে data-র নিয়ম ভাঙা থাকবে না।
   - **I = Isolation:** একসঙ্গে চলা কাজ একে অপরের আধা ফল দেখবে না।
   - **D = Durability:** চূড়ান্ত হওয়া কাজ হারাবে না।

   **মনে রাখার সহজ উপায়**

   খাতায় কলম দিয়ে লেখার কথা ভাবুন। Commit-এর আগে data পেন্সিলে লেখা, মুছে ফেলা যায়। Commit-এর পরে কলমে লেখা, পাতা বন্ধ করলেও থাকে। **D মানে durable, টেকসই**।

   Database-এ এই "কলমের লেখা" হলো disk-এ রাখা **log**। Commit সফল বলার আগে পরিবর্তনটি log-এ লেখা হয়। পরে crash হলে সেই log দেখে কাজটি আবার বসানো হয়, যার নাম **redo**।

   **পরীক্ষার জন্য মনে রাখুন**

   - D = **Durability** = commit-এর পর স্থায়ী।
   - Durability-র দায়িত্ব DBMS-এর **recovery** অংশের; হাতিয়ার হলো log ও backup।
   - Durability শুধু **committed** কাজের জন্য। Commit না হওয়া কাজ crash-এর পর মুছে ফেলা হয়, সেটি atomicity।
   - একই রকম প্রশ্নে A, C বা I-ও চাইতে পারে, তাই চারটিই মুখস্থ রাখুন।

   </blockquote>
   </details>

12. **A transaction completes its execution is said to be-** *[NPCBL Executive Trainee (Software) 2023 CMPCT 41 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913], [NPCBL (Software) 2023 NPU PreliAna 366]*  
   a) Committed  
   b) Aborted  
   c) Rolled back  
   d) Successful

   answer: a — Committed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Committed।** সব কাজ সফলভাবে শেষ করে পরিবর্তন স্থায়ী করে ফেললে transaction-কে বলে committed।

   **আগে বেসিকটা বুঝি**

   **Transaction** মানে কয়েকটি database কাজের একটি দল। শুরু থেকে শেষ পর্যন্ত এটি কয়েকটি অবস্থার (**state**) ভেতর দিয়ে যায়:

   - **Active:** কাজ চলছে।
   - **Partially committed:** শেষ কাজটিও হয়ে গেছে, তবে এখনো স্থায়ী হয়নি।
   - **Committed:** সফলভাবে শেষ, পরিবর্তন স্থায়ী।
   - **Failed:** সমস্যা হয়েছে, আর এগোনো যাচ্ছে না।
   - **Aborted:** সব পরিবর্তন ফিরিয়ে নেওয়া হয়েছে।
   - **Terminated:** transaction system থেকে বিদায় নিয়েছে।

   ![Active থেকে partially committed, তারপর committed; সমস্যা হলে failed ও aborted; দুই পথই শেষে terminated](images/database-transaction-states-0152.svg)
   *উপরের পথটি সফলতার, নিচের পথটি ব্যর্থতার।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে বলা হয়েছে transaction তার execution **complete** করেছে, মানে সফলভাবে শেষ হয়েছে।
   - ধাপ ২: ছবির উপরের পথ ধরুন: active, partially committed, তারপর **committed**।
   - ধাপ ৩: তাই এই অবস্থার নাম committed।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Aborted ব্যর্থ পথের অবস্থা। কাজ শেষ হয়নি, ফিরিয়ে নেওয়া হয়েছে।
   - (c) Rolled back মানেও পরিবর্তন ফিরিয়ে নেওয়া হয়েছে। এটি করেই transaction aborted হয়।
   - (d) Successful সাধারণ ইংরেজি শব্দ হিসেবে ঠিক শোনায়, কিন্তু transaction-এর কোনো state-এর নাম এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - শেষ কাজটি হয়েছে, স্থায়ী হয়নি: **partially committed**। স্থায়ী হয়েছে: **committed**। এই দুটি গুলিয়ে ফেলবেন না।
   - Partially committed অবস্থা থেকেও failed হওয়া যায়, committed থেকে যায় না।
   - Abort-এর পর DBMS transaction-টি **restart** করতে পারে অথবা **kill** (একেবারে বাদ) করতে পারে।

   </blockquote>
   </details>

13. **Which one of the following commands is used to restore the database to the last committed state?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   a) Save point  
   b) Rollback  
   c) Commit  
   d) None of the

   answer: b — Rollback  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Rollback।** শেষ `COMMIT`-এর পর যা বদলেছেন, `ROLLBACK` তার সব বাতিল করে আগের জায়গায় ফেরায়।

   **আগে বেসিকটা বুঝি**

   - **Transaction:** একসঙ্গে ধরা কয়েকটি SQL কাজ।
   - **Commit:** পরিবর্তন চূড়ান্ত করা। এর আগ পর্যন্ত সব পরিবর্তন সাময়িক।
   - **Last committed state:** সর্বশেষ যে অবস্থাটি চূড়ান্ত করা হয়েছিল।

   Game-এর সঙ্গে মেলান: commit মানে game save করা, আর rollback মানে ভুল করলে শেষ save থেকে আবার শুরু করা।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   -- balance এখন 1000, আগেই commit করা
   UPDATE account SET balance = balance - 300 WHERE id = 1;  -- 700
   SAVEPOINT s;
   UPDATE account SET balance = balance - 200 WHERE id = 1;  -- 500
   ROLLBACK;                                                 -- আবার 1000
   ```

   ![COMMIT, UPDATE ১, SAVEPOINT s, UPDATE ২ পরপর; ROLLBACK TO s ফেরে savepoint-এ, ROLLBACK ফেরে COMMIT-এ](images/database-rollback-vs-savepoint-0153.svg)
   *দুটি তীর কোথায় গিয়ে থামে, তা তুলনা করুন।*

   - ধাপ ১: দুটি `UPDATE`-এর পর balance 500, কিন্তু commit হয়নি।
   - ধাপ ২: `ROLLBACK` দিলে দুটিই বাতিল, balance আবার 1000। এটাই last committed state।
   - ধাপ ৩: `ROLLBACK TO s` দিলে balance হতো 700, অর্থাৎ শুধু savepoint পর্যন্ত ফেরা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `SAVEPOINT` মাঝপথে শুধু একটি চিহ্ন বসায়, নিজে কিছু ফেরায় না।
   - (c) `COMMIT` উল্টো কাজ করে: এখনকার পরিবর্তন চূড়ান্ত করে দেয়।
   - (d) (b) সঠিক, তাই এটি হবে না। ছাপায় "None of the" পর্যন্ত আছে, পুরোটা হবে "None of the above"।

   **পরীক্ষার জন্য মনে রাখুন**

   | Command | কাজ |
   |---|---|
   | `COMMIT` | পরিবর্তন স্থায়ী করে |
   | `ROLLBACK` | শেষ commit-এ ফেরায় |
   | `SAVEPOINT s` | চিহ্ন বসায় |
   | `ROLLBACK TO s` | ওই চিহ্ন পর্যন্ত ফেরায় |

   - এগুলো **TCL** (Transaction Control Language) command।
   - Oracle-এ `CREATE`, `DROP`-এর মতো DDL command নিজে থেকেই commit করে দেয়, তাই এরপর আগের কাজ rollback করা যায় না।

   </blockquote>
   </details>

14. **Which one is not Database Transaction property?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) Atomicity  
   b) Consistency  
   c) Durability  
   d) Quality

   answer: d — Quality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Quality।** Transaction-এর চারটি গুণের তালিকায় Quality বলে কিছু নেই।

   **আগে বেসিকটা বুঝি**

   **Transaction** হলো database-এর এমন একটি কাজ, যার কয়েকটি ধাপ থাকলেও পুরোটা মিলে একটিই কাজ। এর চারটি গুণকে একসঙ্গে বলে **ACID**:

   - **Atomicity:** সব ধাপ, নইলে কোনোটিই না।
   - **Consistency:** আগে ও পরে data-র নিয়ম ঠিক থাকা।
   - **Isolation:** একসঙ্গে চলা transaction-এর একটি আরেকটির কাজে ঢুকে না পড়া।
   - **Durability:** commit-এর পর পরিবর্তন স্থায়ী থাকা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশনগুলোর প্রথম অক্ষর নিন: A, C, D, **Q**।
   - ধাপ ২: ACID-এ আছে A, C, I, D। Q অক্ষরটিই নেই।
   - ধাপ ৩: তাই **Quality** তালিকার বাইরে। Quality মানে কোনো জিনিস কতটা ভালো, এটি একটি সাধারণ শব্দ। DBMS transaction-এর জন্য এমন কোনো গুণ ঠিক করা নেই।

   **বাকি অপশনগুলো কেন ভুল**

   প্রশ্ন চাইছে যেটি গুণ **নয়**। নিচের তিনটি আসল গুণ, তাই উত্তর হবে না:

   - (a) Atomicity: log দেখে **undo** করে রক্ষা করা হয়।
   - (b) Consistency: constraint (যেমন balance শূন্যের কম নয়) আর ঠিকভাবে লেখা program দিয়ে রক্ষা হয়।
   - (c) Durability: log দেখে **redo** করে রক্ষা করা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - "কোনটি ACID নয়" প্রশ্নে অক্ষর মিলিয়ে দেখাই সবচেয়ে দ্রুত উপায়: A, C, I, D।
   - অক্ষর মিললেও শব্দটি পড়ুন। যেমন A দিয়ে Authenticity বা D দিয়ে Display থাকলে সেটিও ভুল।
   - এই প্রশ্নে বাদ পড়া চতুর্থ গুণটি **Isolation**, যা lock-এর মতো **concurrency control** দিয়ে রক্ষা করা হয়।

   </blockquote>
   </details>

15. **Which one of the following is a failure to a system?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 CMPCT 111 (ET: N/A)]*  
   a) Boot crash  
   b) Read failure  
   c) Transaction failure  
   d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All of the mentioned।** Boot crash, read failure আর transaction failure, তিনটিই database system-এ ঘটতে পারে এমন ব্যর্থতা।

   **আগে বেসিকটা বুঝি**

   **Failure** মানে এমন ঘটনা, যার কারণে database স্বাভাবিকভাবে কাজ শেষ করতে পারে না। বইয়ে একে মূলত তিন ভাগে দেখা হয়:

   - **Transaction failure:** একটি transaction (কয়েক ধাপের একটি কাজ) আর এগোতে পারছে না। যেমন ভুল input, অথবা deadlock ভাঙতে DBMS একে থামিয়ে দিয়েছে।
   - **System crash:** বিদ্যুৎ যাওয়া, hardware বা operating system-এর সমস্যায় পুরো machine থেমে যাওয়া।
   - **Disk failure:** disk নষ্ট হওয়া বা সেখান থেকে data পড়তে বা লিখতে না পারা।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনকে এই তিন ভাগে বসাই:

   | অপশন | কী ঘটে | কোন ভাগ |
   |---|---|---|
   | Boot crash | চালু হওয়ার সময়ই machine থেমে যায় | System crash |
   | Read failure | disk থেকে data পড়া যায় না | Disk failure |
   | Transaction failure | একটি transaction শেষ হতে পারে না | Transaction failure |

   তিনটিই কোনো না কোনো ভাগে পড়ে, তাই উত্তর "All of the mentioned"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a), (b), (c) আলাদা করে প্রতিটি সত্য। কিন্তু একটি বাছলে বাকি দুটি বাদ পড়ে যায়, তাই সবগুলো মিলিয়ে বলা (d)-ই পূর্ণ উত্তর।

   **পরীক্ষার জন্য মনে রাখুন**

   | Failure | কী হারায় | কীভাবে ফেরে |
   |---|---|---|
   | Transaction failure | একটি transaction-এর কাজ | rollback (undo) |
   | System crash | memory-র data | log দেখে redo ও undo |
   | Disk failure | disk-এর data | backup ও log |

   - Transaction failure দুই রকম: **logical error** (নিজের ভেতরের ভুল) ও **system error** (যেমন deadlock)।
   - **Fail-stop assumption:** ধরে নেওয়া হয় system crash-এ disk-এর data নষ্ট হয় না।
   - "All of the above" ধরনের অপশন থাকলে প্রতিটি অপশন আলাদা করে যাচাই করুন।

   </blockquote>
   </details>

16. **How can your rollback a committed transaction in any DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 112 (ET: N/A)]*  
   a) Using SQL rollback commands  
   b) Restoring the data from backups  
   c) Run the transaction again in Reverse order  
   d) All of the Above

   answer: b — Restoring the data from backups  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Restoring the data from backups।** Commit হয়ে গেলে `ROLLBACK` আর কাজ করে না, তাই আগের কোনো backup থেকে data ফিরিয়ে আনতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Commit:** পরিবর্তন চূড়ান্ত করা। ACID-এর **Durability** গুণ অনুযায়ী এরপর পরিবর্তন স্থায়ী।
   - **Rollback:** commit হয়নি এমন পরিবর্তন বাতিল করা।
   - **Backup:** কোনো এক সময়ের database-এর আলাদা করে রাখা copy।

   চিঠির সঙ্গে মেলান। ডাকবাক্সে ফেলার আগে চিঠি ছিঁড়ে ফেলা যায় (rollback)। ফেলে দেওয়ার পর (commit) আর সেই উপায় নেই।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন সকাল 10টায় backup নেওয়া হয়েছে। 11টায় কেউ ভুল করে সব customer মুছে `COMMIT` দিলেন।

   - ধাপ ১: এখন `ROLLBACK` দিলে কিছুই ফেরে না, কারণ বাতিল করার মতো চলমান transaction নেই।
   - ধাপ ২: 10টার **backup** থেকে database ফেরানো হয়।
   - ধাপ ৩: 10টা থেকে 11টার ঠিক আগ পর্যন্ত যা কাজ হয়েছিল, তা **log** (পরিবর্তনের খাতা) থেকে আবার চালানো হয়। এর নাম **point-in-time recovery**।

   প্রশ্নে "any DBMS" বলা আছে। Backup থেকে ফেরানোর উপায়টি সব DBMS-এ সাধারণভাবে খাটে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SQL-এর `ROLLBACK` শুধু চলমান, commit না হওয়া transaction বাতিল করে।
   - (c) একই কাজ উল্টো ক্রমে চালালে আগের অবস্থা ফেরে না। `DELETE` আবার চালালে মুছে যাওয়া row ফিরে আসে না।
   - (d) (a) ও (c) কাজ করে না, তাই "All of the Above" হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `COMMIT`-এর আগে: `ROLLBACK`। `COMMIT`-এর পরে: backup ও log।
   - **Compensating transaction:** নতুন একটি transaction, যা আগেরটির বিপরীত পরিবর্তন করে। যেমন ভুলে 500 যোগ হলে নতুন করে 500 বিয়োগ। এটি (c)-র "উল্টো ক্রমে চালানো" নয়।
   - Oracle-এ **Flashback** সুবিধা আছে। কিছু সময় পর্যন্ত রাখা undo data থেকে এটি commit হওয়া কাজও ফেরাতে পারে। এটি Oracle-এর বিশেষ সুবিধা, সব DBMS-এর সাধারণ নিয়ম নয়।

   </blockquote>
   </details>

17. **The packaged procedure that makes data in form permanent in the Database is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 113 (ET: N/A)]*  
   a) Post  
   b) Post form  
   c) Commit form  
   d) None of the above

   answer: c — Commit form  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Commit form।** Oracle Forms-এর `COMMIT_FORM` procedure form-এর data database-এ পাঠায় এবং commit করে স্থায়ী করে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি **Oracle Forms** নিয়ে। এটি Oracle-এর একটি tool, যা দিয়ে data লেখার পর্দা (form) বানানো হয়, যেমন customer-এর নাম-ঠিকানা লেখার পর্দা।

   - **Packaged procedure** বা **built-in:** আগে থেকেই তৈরি করে দেওয়া কাজ, নাম ধরে ডাকলেই চলে।
   - **Form-এর data:** আপনি পর্দায় যা লিখেছেন। শুরুতে এটি শুধু পর্দাতেই থাকে, database-এ যায় না।

   Data স্থায়ী হতে দুটি কাজ লাগে: database-এ **পাঠানো**, তারপর **commit** করা।

   **এবার প্রশ্নটা সমাধান করি**

   | Built-in | Database-এ পাঠায়? | Commit করে? |
   |---|---|---|
   | `POST` | হ্যাঁ | না |
   | `COMMIT_FORM` | হ্যাঁ | হ্যাঁ |

   - ধাপ ১: প্রশ্নের মূল শব্দ **permanent**। স্থায়ী হতে commit লাগবেই।
   - ধাপ ২: টেবিলে দেখুন, দুটি কাজই করে শুধু `COMMIT_FORM`।
   - ধাপ ৩: তাই উত্তর "Commit form"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `POST` form-এর data database-এ পাঠায়, কিন্তু commit করে না। তাই তখনো rollback করে সব বাতিল করা যায়।
   - (b) "Post form" নামটি `POST`-কেই মনে করায়। Post করা মানে পাঠানো, স্থায়ী করা নয়।
   - (d) (c) সঠিক, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Post** = পাঠানো, এখনো অস্থায়ী। **Commit** = স্থায়ী।
   - `POST` আর `COMMIT_FORM` দুটিই আগে form-এর data যাচাই (validate) করে নেয়।
   - সাধারণ SQL-এ একই কাজের command হলো `COMMIT`, আর বাতিলের command `ROLLBACK`।

   </blockquote>
   </details>

18. **ROLLBACK command is used to undo the changes made by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 115 (ET: N/A)]*  
   a) DDL commands  
   b) TCL commands  
   c) DML Commands  
   d) Commit command

   answer: c — DML Commands  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) DML Commands।** `INSERT`, `UPDATE`, `DELETE` দিয়ে করা পরিবর্তন commit-এর আগে পর্যন্ত `ROLLBACK` দিয়ে ফেরানো যায়।

   **আগে বেসিকটা বুঝি**

   SQL command-গুলোকে কাজ অনুযায়ী ভাগ করা হয়। এখানে তিনটি ভাগ জানলেই চলে:

   | ভাগ | পুরো নাম | কী করে | উদাহরণ |
   |---|---|---|---|
   | DML | Data Manipulation Language | table-এর **row** বদলায় | `INSERT`, `UPDATE`, `DELETE` |
   | DDL | Data Definition Language | table-এর **গঠন** বদলায় | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` |
   | TCL | Transaction Control Language | পরিবর্তন রাখা বা ফেলা ঠিক করে | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   DELETE FROM employee WHERE dept = 'HR';  -- HR-এর row গেল
   ROLLBACK;                                -- row-গুলো ফিরে এলো
   ```

   - ধাপ ১: `DELETE` একটি DML command। এর পরিবর্তন শুরুতে সাময়িক, commit-এর অপেক্ষায় থাকে।
   - ধাপ ২: `ROLLBACK` সেই সাময়িক পরিবর্তন বাতিল করে দেয়।
   - ধাপ ৩: তাই `ROLLBACK` যাদের কাজ ফেরায়, তারা **DML** command।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Oracle ও MySQL-এ `CREATE TABLE` বা `DROP TABLE`-এর মতো DDL চালালে নিজে থেকেই commit হয়ে যায়। তাই পরে `ROLLBACK` দিলে ফেরে না।
   - (b) `ROLLBACK` নিজেই একটি TCL command। TCL নিজে data বদলায় না, তাই ফেরানোর কিছুও থাকে না।
   - (d) `COMMIT` হয়ে গেলে পরিবর্তন স্থায়ী। `ROLLBACK` commit-কে বাতিল করতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `DELETE` হলো DML, rollback করা যায়। `TRUNCATE` হলো DDL, Oracle-এ rollback করা যায় না। এই দুটির তুলনা খুব আসে।
   - আরও দুটি ভাগ: **DCL** (`GRANT`, `REVOKE`) অধিকার দেয় ও ফেরত নেয়; **DQL** (`SELECT`) data দেখায়।
   - PostgreSQL ব্যতিক্রম: সেখানে বেশিরভাগ DDL-ও transaction-এর ভেতরে rollback করা যায়। সাধারণ MCQ-তে উত্তর তবু DML।

   </blockquote>
   </details>

19. **Why is set transaction used in an oracle DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 117 (ET: N/A)]*  
   a) For placing a name on a transaction  
   b) For committing a transaction  
   c) For locking a transaction  
   d) To setup transaction user parameters.

   answer: d — To setup transaction user parameters.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) To setup transaction user parameters।** Transaction শুরু হওয়ার সময় সেটি কীভাবে চলবে, `SET TRANSACTION` তা ঠিক করে দেয়।

   **আগে বেসিকটা বুঝি**

   - **Transaction:** কয়েকটি SQL কাজের একটি দল, যা একটি কাজ হিসেবে চলে।
   - **Parameter:** আগে থেকে ঠিক করে দেওয়া setting। যেমন ছবি তোলার আগে camera-র mode ঠিক করা।

   Transaction-এরও এমন setting আছে। যেমন, এটি শুধু data পড়বে নাকি বদলাতেও পারবে।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   COMMIT;                                            -- আগের transaction শেষ
   SET TRANSACTION READ ONLY NAME 'month_end_report'; -- নতুনটির setting
   SELECT SUM(balance) FROM account;
   COMMIT;
   ```

   `SET TRANSACTION` দিয়ে যা যা ঠিক করা যায়:

   | Setting | মানে |
   |---|---|
   | `READ ONLY` / `READ WRITE` | শুধু পড়বে, নাকি বদলাতেও পারবে |
   | `ISOLATION LEVEL` | একসঙ্গে চলা অন্য কাজ থেকে কতটা আলাদা থাকবে |
   | `USE ROLLBACK SEGMENT` | পুরনো মান কোথায় রাখবে (পুরনো ব্যবস্থা) |
   | `NAME` | transaction-এর একটি নাম |

   - ধাপ ১: সবগুলোই transaction-এর **setting**।
   - ধাপ ২: তাই এক কথায় এর কাজ transaction-এর parameter ঠিক করা, অর্থাৎ (d)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) নাম দেওয়া যায় ঠিকই, কিন্তু সেটি চারটি setting-এর **একটি** মাত্র। পুরো কাজটি বোঝায় (d)।
   - (b) Commit করতে লাগে `COMMIT`।
   - (c) Lock মানে অন্যদের ঢোকা আটকানো। সে জন্য আছে `LOCK TABLE`, আর `UPDATE`-এর মতো command নিজেও lock নেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `SET TRANSACTION` হতে হবে transaction-এর **প্রথম** statement। তাই উদাহরণে আগে `COMMIT` দেওয়া।
   - এর প্রভাব শুধু **চলতি** transaction-এ, পরেরটিতে নয়।
   - `READ ONLY` transaction-এ `INSERT`, `UPDATE`, `DELETE` চলে না।
   - Oracle-এ isolation level দুটি: `READ COMMITTED` (default) ও `SERIALIZABLE`।

   </blockquote>
   </details>

20. **It is a necessary requirement that the transaction is guaranteed to complete or the transaction is never started, so that an inconsistent state would not be visible except during the execution of the transaction. Such a property of transaction is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 154 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 968]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

   answer: a — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Atomicity।** "হয় শেষ হবে, নয় যেন শুরুই হয়নি", এই শর্তের নামই atomicity।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি লম্বা, তাই টুকরা করে পড়ি:

   - "guaranteed to **complete**": transaction-এর সব ধাপ হবে।
   - "or **never started**": না হলে এমন দেখাবে, যেন কোনো ধাপই চলেনি।
   - "inconsistent state would not be visible **except during the execution**": গরমিল শুধু কাজ চলার মাঝখানে থাকতে পারে, কাজ থামার পরে নয়।

   **Transaction** মানে কয়েকটি ধাপের একটি পুরো কাজ। **Inconsistent state** মানে এমন অবস্থা, যখন data-র হিসাব মেলে না।

   **এবার প্রশ্নটা সমাধান করি**

   A-তে 2000, B-তে 1000। A থেকে B-তে 500 টাকা যাবে।

   | মুহূর্ত | A | B | মোট |
   |---|---|---|---|
   | শুরুর আগে | 2000 | 1000 | 3000 |
   | মাঝখানে | 1500 | 1000 | 2500 |
   | শেষে | 1500 | 1500 | 3000 |

   - ধাপ ১: মাঝের মুহূর্তে মোট 2500, হিসাব মেলে না। কাজ চলার সময় এটি এড়ানো যায় না, প্রশ্নও সেটি মেনে নিয়েছে।
   - ধাপ ২: কিন্তু এখানেই থেমে থাকা চলবে না। হয় শেষ row-তে যাবে, নয় প্রথম row-তে ফিরবে (rollback)।
   - ধাপ ৩: এই "শেষ বা শুরু, মাঝখানে নয়" নিয়মটিই **atomicity**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) প্রশ্নে "inconsistent" শব্দ আছে বলে Consistency মনে হয়। কিন্তু Consistency বলে data-র **নিয়ম** কী, আর প্রশ্নের শর্তটি কাজ **পুরো হওয়া বা না হওয়া** নিয়ে।
   - (c) Isolation একসঙ্গে চলা কয়েকটি transaction-কে আলাদা রাখে।
   - (d) Durability commit-এর পর পরিবর্তন টিকিয়ে রাখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Complete or never started", "all or none", "either ... or not at all": সবই **Atomicity**।
   - লম্বা প্রশ্নে একটি শব্দ দেখে নয়, মূল শর্তটি খুঁজে উত্তর দিন।
   - Transaction চলার মাঝে সাময়িক গরমিল স্বাভাবিক; থেমে যাওয়ার পর গরমিল থাকা চলবে না।

   </blockquote>
   </details>

21. **After a transaction completes successfully, the changes it has made to the database persist, even if there are system failures. This property of transaction is known as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 184 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 994]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

   answer: d — Durability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Durability।** Transaction সফল হওয়ার পর system fail করলেও পরিবর্তন টিকে থাকে, এটাই durability।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের তিনটি কথা আলাদা করে দেখুন:

   - "**completes successfully**": transaction শেষ হয়ে commit (চূড়ান্ত) হয়েছে।
   - "changes **persist**": পরিবর্তন থেকে যায়। Persist মানে টিকে থাকা।
   - "even if there are **system failures**": বিদ্যুৎ গেলে বা server crash করলেও।

   এগুলো মিলিয়ে একটি গুণ চাই, যার অর্থ "টেকসই"। ইংরেজিতে durable মানে ঠিক সেটিই।

   **এবার প্রশ্নটা সমাধান করি**

   একটি সমস্যা ভাবুন। DBMS দ্রুত কাজ করতে data প্রথমে memory-তে বদলায়, আর memory-র লেখা বিদ্যুৎ গেলে মুছে যায়। তাহলে commit হওয়া data বাঁচে কীভাবে?

   - ধাপ ১: Commit সফল বলার আগে DBMS পরিবর্তনটি disk-এর **log**-এ লেখে। Log মানে পরিবর্তনের খাতা।
   - ধাপ ২: Crash হলো, memory মুছে গেল, কিন্তু log থেকে গেল।
   - ধাপ ৩: আবার চালু হয়ে **recovery manager** log পড়ে commit হওয়া কাজগুলো নতুন করে বসায়। একে বলে **redo**।
   - ধাপ ৪: ব্যবহারকারীর চোখে কিছুই হারায়নি। এই নিশ্চয়তাই **durability**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Atomicity দেখে transaction পুরো হলো নাকি হলো না। এখানে সেটি পুরো হয়েই গেছে।
   - (b) Consistency দেখে data-র নিয়ম ঠিক আছে কি না, যেমন একই roll দুজনের হবে না।
   - (c) Isolation দেখে একসঙ্গে চলা transaction একে অপরের আধা কাজ দেখছে কি না।

   **পরীক্ষার জন্য মনে রাখুন**

   - চেনার শব্দ: **persist, permanent, survive, system failure** মানে Durability।
   - "System failure" শব্দটি atomicity-র প্রশ্নেও আসে। তফাত হলো: failure **মাঝপথে** হলে atomicity, **commit-এর পরে** হলে durability।
   - Durability-র হাতিয়ার: log, redo, backup।

   </blockquote>
   </details>

22. **A transaction for which all committed changes are permanent is called ________** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. Atomic  
   b. Consistent  
   c. Isolated  
   d. Durable

   answer: d — Durable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Durable।** যে transaction-এর commit হওয়া পরিবর্তন স্থায়ী থাকে, তাকে durable বলে।

   **আগে বেসিকটা বুঝি**

   **Transaction** মানে কয়েকটি database কাজ মিলে একটি পুরো কাজ। **Commit** মানে সেই কাজ চূড়ান্ত করা।

   ACID-এর চারটি গুণ সাধারণত noun হিসেবে লেখা হয়। এই প্রশ্নে অপশনগুলো adjective, তাই আগে মিলিয়ে নিন:

   | গুণের নাম | Transaction-টি তখন |
   |---|---|
   | Atomicity | Atomic |
   | Consistency | Consistent |
   | Isolation | Isolated |
   | Durability | Durable |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল কথা দুটি: **committed** আর **permanent**।
   - ধাপ ২: "Permanent" মানে স্থায়ী, যা crash বা বিদ্যুৎ যাওয়ার পরও থাকে।
   - ধাপ ৩: Durable মানে টেকসই। দুটি একই কথা, তাই উত্তর **Durable**।

   যেমন আপনি রাত 9টায় train-এর ticket কাটলেন, commit হলো। 9টা 1 মিনিটে server বন্ধ হলো। সকালে server চালু হলে আপনার ticket ঠিকই থাকবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Atomic মানে অখণ্ড: সব ধাপ হবে, নইলে একটিও না। কাজ শেষ হওয়ার পর data কতদিন থাকবে, তা এটি বলে না।
   - (b) Consistent মানে নিয়মমাফিক: transaction শেষে data-র কোনো নিয়ম ভাঙা থাকবে না।
   - (c) Isolated মানে আলাদা: একই সময়ে চলা অন্য transaction এর আধা কাজ দেখবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Permanent after commit = Durable**।
   - Durable রাখতে commit-এর আগেই পরিবর্তন disk-এর **log**-এ লেখা হয়, পরে দরকার হলে সেখান থেকে **redo** করা হয়।
   - স্থায়ী মানে আর বদলানো যাবে না, তা নয়। নতুন transaction দিয়ে data আবার বদলানো যায়; শুধু নিজে থেকে হারিয়ে যাবে না।

   </blockquote>
   </details>

23. **Which one is NOT an ACID property?** *[49th Special BCS NPU PreliAna 361], [49th Special BCS (Computer Science) NPU PreliAna 825]*  
   (a) Authenticity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Authenticity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Authenticity।** ACID-এর A হলো Atomicity; Authenticity security-র শব্দ।

   **আগে বেসিকটা বুঝি**

   **ACID** হলো database transaction-এর চারটি গুণ। **Transaction** মানে কয়েকটি ধাপের একটি পুরো কাজ।

   ![ACID: Atomicity সব অথবা কিছুই না, Consistency সঠিক অবস্থা, Isolation একে অপরকে প্রভাবিত না করা, Durability commit-এর পর স্থায়ী](images/database-acid-properties.webp)
   *বাম দিকের A-টি দেখুন: শব্দটি Atomicity। ছবি: GeeksforGeeks।*

   **Authenticity** মানে আসল হওয়া: কোনো data বা message সত্যিই সেই উৎস থেকে এসেছে কি না, যার নাম বলা হচ্ছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**NOT**" আছে, তাই তালিকার বাইরের শব্দটি খুঁজতে হবে।
   - ধাপ ২: Consistency, Isolation, Durability হলো C, I, D। তিনটিই তালিকায় আছে।
   - ধাপ ৩: বাকি থাকে A। ACID-এর A হলো **Atomicity**, অথচ অপশনে লেখা **Authenticity**। দুটিই A দিয়ে শুরু, আর ফাঁদটি এখানেই।

   **বাকি অপশনগুলো কেন ভুল**

   এই তিনটি আসল ACID property, তাই "NOT"-এর উত্তর হতে পারে না:

   - (b) Consistency: transaction শেষে data-র নিয়ম ঠিক থাকে।
   - (c) Isolation: একসঙ্গে চলা transaction একে অপরের আধা কাজ দেখে না।
   - (d) Durability: commit হওয়া পরিবর্তন crash-এর পরও থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | কোন বিষয়ের | পুরো অর্থ |
   |---|---|---|
   | ACID | database transaction | Atomicity, Consistency, Isolation, Durability |
   | CIA triad | information security | Confidentiality, Integrity, Availability |
   | BASE | NoSQL | Basically Available, Soft state, Eventually consistent |

   - A দিয়ে তিনটি শব্দ আলাদা রাখুন: **Atomicity** (ACID), **Availability** (CIA), **Authenticity** (security, উৎস আসল কি না)।

   </blockquote>
   </details>

24. **Which command can we use to save all transactions?** *[49th Special BCS (Computer Science) NPU PreliAna 840]*  
   (a) save point  
   (b) commit  
   (c) save  
   (d) rollback

   answer: b — commit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) commit।** Transaction-এর সব পরিবর্তন স্থায়ীভাবে জমা করার SQL command হলো `COMMIT`।

   **আগে বেসিকটা বুঝি**

   `INSERT`, `UPDATE` বা `DELETE` চালালেই পরিবর্তন সঙ্গে সঙ্গে চূড়ান্ত হয় না, যদি সেগুলো একটি **transaction**-এর ভেতরে থাকে। Transaction মানে একসঙ্গে ধরা কয়েকটি কাজ। এর পরিবর্তনগুলো শুরুতে সাময়িক:

   - আপনি নিজে দেখতে পান, অন্যরা সাধারণত তখনো পুরনো data দেখে।
   - চাইলে এখনো সব বাতিল করা যায়।

   Word file-এ লেখার মতো: লিখেছেন, কিন্তু save করেননি।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   UPDATE account SET balance = balance - 500 WHERE id = 1;
   UPDATE account SET balance = balance + 500 WHERE id = 2;
   COMMIT;
   ```

   - ধাপ ১: দুটি `UPDATE` চলল, কিন্তু ফল এখনো সাময়িক।
   - ধাপ ২: `COMMIT` চলল। দুটি পরিবর্তনই **একসঙ্গে** স্থায়ী হলো, অন্য user-রাও এখন নতুন balance দেখবে।
   - ধাপ ৩: Transaction এখানেই শেষ। "Save" কাজটি করল `COMMIT`।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `SAVEPOINT` নামে save থাকলেও কিছু স্থায়ী করে না। মাঝপথে একটি চিহ্ন বসায়, যাতে দরকারে সেই পর্যন্ত ফেরা যায়।
   - (c) Word-এ save আছে, কিন্তু transaction জমা করার জন্য SQL-এ `SAVE` নামে কোনো standard command নেই।
   - (d) `ROLLBACK` উল্টো কাজ করে: জমা না করে পরিবর্তন ফেলে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `COMMIT` = রাখো, `ROLLBACK` = ফেলো, `SAVEPOINT` = চিহ্ন দাও। তিনটিই **TCL** (Transaction Control Language)।
   - `COMMIT`-এর পর `ROLLBACK` দিলে জমা হওয়া কাজ ফেরে না।
   - **Autocommit** চালু থাকলে প্রতিটি statement নিজে থেকেই commit হয়। MySQL-এ এটি শুরু থেকেই চালু থাকে।
   - Oracle-এ `CREATE`, `ALTER`, `DROP` চালালে আগের সাময়িক কাজও নিজে থেকে commit হয়ে যায়।

   </blockquote>
   </details>

25. **"Either all of its operations are executed or none." – this refers to:** *[49th Special BCS (Computer Science) NPU PreliAna 840]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

   answer: c — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Atomicity।** "সব operation চলবে, নইলে একটিও না", এটি atomicity-র একেবারে সরাসরি সংজ্ঞা।

   **আগে বেসিকটা বুঝি**

   - **Operation:** database-এর একটি ছোট কাজ, যেমন একটি মান পড়া বা লেখা।
   - **Transaction:** কয়েকটি operation মিলে একটি পুরো কাজ।
   - **Atomic:** যাকে ভাগ করা যায় না।

   তাহলে transaction atomic হওয়া মানে, বাইরে থেকে তাকে একটিমাত্র অখণ্ড কাজ মনে হবে। "অর্ধেক হয়েছে" বলে কিছু থাকবে না।

   **এবার প্রশ্নটা সমাধান করি**

   Course registration-এর উদাহরণ নিন। দুটি operation: (১) খালি seat 1টি কমানো, (২) student-এর নাম তালিকায় লেখা।

   | Operation ১ | Operation ২ | Atomicity মানলে ফল |
   |---|---|---|
   | হলো | হলো | commit, দুটিই থাকবে |
   | হলো | ব্যর্থ | rollback, ১ নম্বরটিও ফিরবে |
   | ব্যর্থ | চলেনি | কিছুই বদলাবে না |

   - ধাপ ১: মাঝের row দেখুন। ১ নম্বর রেখে দিলে একটি seat কমত, অথচ কেউ ভর্তি হতো না।
   - ধাপ ২: তাই শেষ ফল মাত্র দুটি: **দুটিই আছে**, অথবা **একটিও নেই**।
   - ধাপ ৩: প্রশ্নের "either all ... or none" ঠিক এটিই বলে। নাম **atomicity**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Consistency বলে transaction-এর আগে ও পরে নিয়ম ঠিক থাকবে, যেমন seat সংখ্যা ঋণাত্মক হবে না।
   - (b) Isolation বলে একই সময়ে দুজন registration করলে তাদের কাজ জট পাকাবে না।
   - (d) Durability বলে registration commit হলে server বন্ধ হলেও তা থাকবে।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রশ্নে যা লেখা | গুণ |
   |---|---|
   | all or none, indivisible | Atomicity |
   | integrity rules preserved | Consistency |
   | as if run one by one | Isolation |
   | persists after failure | Durability |

   - Atomicity রক্ষার উপায়: log-এ পুরনো মান রাখা, ব্যর্থ হলে সেটি ফিরিয়ে বসানো (**undo**)।

   </blockquote>
   </details>

26. **Which transaction property ensures 'all or nothing'?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Atomicity  
   B. Isolation  
   C. Durability  
   D. Consistency

   answer: A — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Atomicity।** "All or nothing" কথাটি atomicity-রই অন্য নাম: সব ধাপ হবে, নইলে কিছুই হবে না।

   **আগে বেসিকটা বুঝি**

   **Transaction** হলো কয়েকটি database কাজের দল, যা মিলে একটি কাজ হয়। এর চারটি গুণের নাম **ACID**।

   Atomicity শব্দের মূলে আছে Greek শব্দ *atomos*, অর্থ "যাকে কাটা যায় না"। Transaction-কেও মাঝখান থেকে কাটা যায় না।

   **এবার প্রশ্নটা সমাধান করি**

   X থেকে Y-তে 100 টাকা পাঠানোর transaction:

   ![Transfer-এর মাঝে crash হলে মোট 600 হয়; rollback করলে X = 500, Y = 200, মোট 700](images/database-atomicity-crash-rollback-0141.svg)
   *হলুদ বাক্সে আধা কাজের বিপদ, সবুজ বাক্সে atomicity-র সমাধান।*

   - **All:** X থেকে 100 কাটা আর Y-তে 100 যোগ, দুটিই হলো। ফল X = 400, Y = 300, এবার commit।
   - **Nothing:** মাঝে crash হলো। X-এর কাটা টাকা ফেরত এলো। ফল X = 500, Y = 200, যেন কিছুই হয়নি।

   এই দুটির বাইরে তৃতীয় কোনো ফল থাকতে পারে না। সেটিই **atomicity**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Isolation একসঙ্গে চলা transaction-দের আলাদা রাখে। এটি দুর্বল হলে dirty read (commit না হওয়া data পড়া)-এর মতো সমস্যা হয়।
   - (C) Durability commit-এর পরের কথা: জমা হওয়া পরিবর্তন crash হলেও থাকে।
   - (D) Consistency মানে নিয়ম ঠিক থাকা। এখানে নিয়ম হলো X + Y = 700, আগে ও পরে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Property | চেনার কথা | কীভাবে রক্ষা হয় |
   |---|---|---|
   | Atomicity | all or nothing | undo log, rollback |
   | Consistency | valid state | constraint, সঠিক program |
   | Isolation | concurrent | lock, timestamp |
   | Durability | permanent | redo log, backup |

   - SQL-এর চারটি isolation level, দুর্বল থেকে শক্ত: Read Uncommitted, Read Committed, Repeatable Read, Serializable।
   - **Write-ahead logging** (data-র আগে log লেখা) atomicity ও durability দুটিকেই সাহায্য করে।
   - ACID নামটি 1983 সালে দেন Theo Härder ও Andreas Reuter।

   </blockquote>
   </details>

27. **Which ACID property ensures that a transaction, once committed, will remain permanent even after a system failure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025]*  
   A) Atomicity  
   B) Consistency  
   C) Isolation  
   D) Durability

   answer: D — Durability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Durability।** Commit হওয়া transaction system fail করার পরও স্থায়ী থাকবে, এই নিশ্চয়তা দেয় durability।

   **আগে বেসিকটা বুঝি**

   - **Transaction:** কয়েকটি database কাজ মিলে একটি পুরো কাজ।
   - **Commit:** transaction সফল বলে চূড়ান্ত করা।
   - **System failure:** বিদ্যুৎ যাওয়া বা server crash করা। এতে memory-র (RAM) data মুছে যায়, disk-এর data থাকে।
   - **Log:** disk-এ রাখা একটি খাতা, যেখানে প্রতিটি পরিবর্তন লেখা হয়।

   **এবার প্রশ্নটা সমাধান করি**

   একই সময়ে দুটি transaction চলছিল, এমন সময় crash হলো:

   ![T1 crash-এর আগে commit করেছে, তাই redo হয়ে থেকে যায়; T2 commit করেনি, তাই undo হয়ে মুছে যায়](images/database-durability-redo-after-crash-0167.svg)
   *লাল দাগটি crash-এর মুহূর্ত। তার আগে কার `COMMIT` আছে, দেখুন।*

   - ধাপ ১: T1 crash-এর আগে commit করেছে। DBMS commit জানানোর আগেই পরিবর্তনটি log-এ লিখে রেখেছে।
   - ধাপ ২: Server চালু হয়ে log পড়ে। T1-এর কোনো পরিবর্তন data file-এ না পৌঁছে থাকলে আবার বসায়, অর্থাৎ **redo**। এটিই **durability**।
   - ধাপ ৩: T2 commit করেনি, তাই তার আধা কাজ মুছে ফেলে, অর্থাৎ **undo**। এটি atomicity।
   - ধাপ ৪: প্রশ্নে বলা আছে "**once committed**, will remain **permanent**"। এটি T1-এর গল্প, তাই উত্তর Durability।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Atomicity T2-এর গল্প: শেষ না হওয়া কাজের কোনো চিহ্ন থাকবে না।
   - (B) Consistency বলে data এক সঠিক অবস্থা থেকে আরেক সঠিক অবস্থায় যাবে।
   - (C) Isolation বলে T1 ও T2 একসঙ্গে চললেও একে অপরের আধা কাজ দেখবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Committed + failure = Durability**; **uncommitted + failure = Atomicity**।
   - Committed হলে redo, uncommitted হলে undo।
   - আগে log, পরে data: এই নিয়মের নাম **write-ahead logging (WAL)**।
   - Disk নিজেই নষ্ট হলে log-এ কাজ না-ও হতে পারে, তখন আলাদা জায়গার **backup** লাগে।

   </blockquote>
   </details>

## Keys in DBMS (19)

1. **A column that refers to the primary key of another table is called a-** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 771]*  
   (a) Candidate key  
   (b) Foreign key  
   (c) Super key  
   (d) Composite key

   answer: b — Foreign key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Foreign key।** যে column আরেকটি table-এর primary key-কে নির্দেশ করে, তার নাম foreign key।

   **আগে বেসিকটা বুঝি**

   - **Table:** row আর column-এ সাজানো data।
   - **Primary key (PK):** যে column দিয়ে নিজের table-এর প্রতিটি row আলাদা করে চেনা যায়। এর মান দুবার আসে না, ফাঁকাও থাকে না।
   - **Foreign key (FK):** এক table-এর এমন column, যার মান আসে **অন্য** table-এর primary key থেকে। "Foreign" মানে বাইরের।

   ![Employee table-এর dept_id foreign key হিসেবে Department table-এর primary key dept_id-কে দেখায়](images/database-foreign-key-employee-department-0168.svg)
   *তীর ধরে দেখুন: Rahim-এর dept_id 10, আর Department-এ 10 মানে IT।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `Department.dept_id` নিজের table-এর primary key।
   - ধাপ ২: `Employee.dept_id` সেই মানগুলোই ব্যবহার করে। 10 দেখে আমরা Department table-এ গিয়ে জানি, Rahim IT-তে কাজ করেন।
   - ধাপ ৩: প্রশ্নের কথাও তাই: "refers to the primary key of another table"। অর্থাৎ **foreign key**।

   যে table নির্দেশ করে (`Employee`) তাকে বলে **child**, আর যাকে নির্দেশ করে (`Department`) তাকে বলে **parent**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Candidate key নিজের table-এর row আলাদা করতে পারে, তাই primary key হওয়ার যোগ্য। অন্য table-এর সঙ্গে এর সম্পর্ক নেই।
   - (c) Super key-ও নিজের table-এর row আলাদা করে, তবে এতে বাড়তি column থাকতে পারে।
   - (d) Composite key মানে একাধিক column মিলে তৈরি key।

   **পরীক্ষার জন্য মনে রাখুন**

   - Foreign key-তে একই মান **বারবার আসতে পারে**, আর `NOT NULL` না দিলে **NULL-ও হতে পারে**।
   - একটি table-এ primary key একটি, foreign key অনেকগুলো হতে পারে।
   - Foreign key নিজের table-কেও নির্দেশ করতে পারে, যেমন `manager_id` থেকে একই table-এর `emp_id`।
   - `ON DELETE CASCADE` দিলে parent row মুছলে তার child row-গুলোও মুছে যায়।
   - Child-এর মান parent-এ থাকতেই হবে (বা NULL), এই নিয়মের নাম **referential integrity**।

   </blockquote>
   </details>

2. **Which one is used to uniquely identify a record in a database table?** *[Senior Officer (IT) 2026 NPU PreliAna 332], [Senior Officer (IT) 2026 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 821]*  
   (a) Foreign Key  
   (b) Primary Key  
   (c) Candidate Key  
   (d) Composite Key

   answer: b — Primary Key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Primary Key।** Table-এর প্রতিটি record-কে আলাদা করে চেনার জন্য যে key ঠিক করা হয়, সেটিই primary key।

   **আগে বেসিকটা বুঝি**

   - **Record:** table-এর একটি row, যেমন একজন student-এর সব তথ্য।
   - **Uniquely identify:** এমনভাবে চেনা, যাতে ঠিক একজনকেই পাওয়া যায়, দুজনকে নয়।

   | student_id | name | city |
   |---|---|---|
   | 101 | Rahim | Dhaka |
   | 102 | Rahim | Khulna |
   | 103 | Salma | Dhaka |

   "Rahim-এর তথ্য দাও" বললে দুজন আসে। "101-এর তথ্য দাও" বললে একজনই আসে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `name` দিয়ে চেনা যায় না, কারণ Rahim দুজন। `city` দিয়েও না, Dhaka-তে দুজন।
   - ধাপ ২: `student_id` প্রতিটি row-তে আলাদা, আর কারও ঘর ফাঁকা নেই।
   - ধাপ ৩: তাই `student_id`-কে **primary key** করা হয়। এর দুটি শর্ত: মান **unique** হবে, আর **NULL** (ফাঁকা) হবে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Foreign key অন্য table-এর primary key-কে নির্দেশ করে। এর মান বারবার আসতে পারে, তাই নিজের record আলাদা করে চেনা যায় না।
   - (c) Candidate key-ও row আলাদা করতে পারে, তাই এটি সবচেয়ে কাছের ফাঁদ। তবে এটি প্রার্থী মাত্র; প্রার্থীদের মধ্যে যাকে বেছে নিয়ে **ব্যবহার করা হয়** (is used), সে-ই primary key।
   - (d) Composite key মানে একাধিক column মিলে একটি key। এটি key-এর গঠন বলে, কাজ নয়। Primary key নিজেও composite হতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Key | মান আলাদা? | NULL চলে? | এক table-এ কয়টি |
   |---|---|---|---|
   | Primary key | হ্যাঁ | না | 1টি |
   | Unique key | হ্যাঁ | হ্যাঁ | একাধিক হতে পারে |
   | Foreign key | দরকার নেই | হ্যাঁ | একাধিক হতে পারে |

   - Primary key = **UNIQUE + NOT NULL**।
   - Primary key একটিই, তবে সেটি একাধিক column মিলেও হতে পারে।

   </blockquote>
   </details>

3. **In a relational, A database, which of the following represents a foreign key?** *[Senior Officer (IT) 2025 (2022 based) NPU PreliAna 365], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 880], [NPU PreliAna 373], [NPU PreliAna clouditorg exam]*  
   (a) A field that uniquely identifies a record within its own table.  
   (b) A field that links one table to another by referencing the primary key of the other table.  
   (c) A field that stores calculated results of expressions.  
   (d) A field that stores non-key attributes.

   answer: b — A field that links one table to another by referencing the primary key of the other table.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A field that links one table to another by referencing the primary key of the other table.** বাংলায়: যে field অন্য table-এর primary key উল্লেখ করে দুই table-কে যুক্ত করে, সেটিই foreign key।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের শুরুতে ছাপার ভুল আছে। "In a relational, A database" আসলে হবে "In a relational database"।

   - **Relational database:** data কয়েকটি আলাদা table-এ থাকে, আর table-গুলো একে অপরের সঙ্গে যুক্ত থাকে।
   - **Field:** table-এর column।
   - **Primary key:** যে field নিজের table-এর প্রতিটি record (row) আলাদা করে চেনায়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি দোকানের দুটি table ভাবুন:

   ```sql
   CREATE TABLE Customers (
     customer_id INT PRIMARY KEY,
     name        VARCHAR(50)
   );
   CREATE TABLE Orders (
     order_id    INT PRIMARY KEY,
     customer_id INT,
     FOREIGN KEY (customer_id) REFERENCES Customers(customer_id)
   );
   ```

   - ধাপ ১: `Customers`-এ `customer_id` হলো primary key।
   - ধাপ ২: `Orders`-এ আবার `customer_id` আছে। এটি বলে, order-টি কোন customer-এর।
   - ধাপ ৩: `REFERENCES Customers(customer_id)` মানে "এই মান ওই table-এর primary key থেকে আসবে"। ঠিক এই কাজের field-ই **foreign key**।

   এখন `Customers`-এ 5 নম্বর customer না থাকলে `Orders`-এ 5 লেখা যাবে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) নিজের table-এর record আলাদা করে চেনায় যে field, সেটি **primary key**।
   - (c) হিসাব করে পাওয়া ফল রাখে **computed (derived)** field, যেমন price × quantity।
   - (d) Key নয় এমন সাধারণ তথ্য রাখে **non-key attribute**, যেমন `name`।

   **পরীক্ষার জন্য মনে রাখুন**

   - SQL-এ foreign key চেনার শব্দ: `FOREIGN KEY` আর `REFERENCES`।
   - Foreign key থাকে **child** table-এ (`Orders`), আর নির্দেশ করে **parent** table-কে (`Customers`)।
   - দুই table-এ column-এর নাম এক হওয়া জরুরি নয়, তবে data type মিলতে হয়।
   - Parent row মুছলে কী হবে, তা ঠিক করে `ON DELETE CASCADE` (child-ও মুছবে) বা `ON DELETE SET NULL` (child-এ NULL বসবে)।

   </blockquote>
   </details>

4. **Which of the following is a database key used to link one table to another?** *[Senior Officer (IT) 2025 (2022 based) NPU PreliAna 365], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 882]*  
   (a) Primary key  
   (b) Candidate key  
   (c) Foreign key  
   (d) Composite key

   answer: c — Foreign key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Foreign key।** এক table-কে আরেক table-এর সঙ্গে জোড়ে foreign key।

   **আগে বেসিকটা বুঝি**

   **Key** মানে এমন column (বা কয়েকটি column), যা দিয়ে row চেনা বা table জোড়া যায়। সব তথ্য এক table-এ রাখলে একই কথা বারবার লিখতে হয়, তাই data কয়েকটি table-এ ভাগ করা থাকে। কিন্তু ভাগ করলে আবার জোড়ার উপায়ও চাই।

   `Teacher` table:

   | teacher_id | name |
   |---|---|
   | 1 | Karim |
   | 2 | Salma |

   `Course` table:

   | course_id | title | teacher_id |
   |---|---|---|
   | 51 | DBMS | 1 |
   | 52 | OS | 2 |
   | 53 | Networks | 1 |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: DBMS কে পড়ান? `Course` table-এ নাম নেই, আছে `teacher_id = 1`।
   - ধাপ ২: `Teacher` table-এ 1 মানে Karim। উত্তর পাওয়া গেল।
   - ধাপ ৩: দুই table-এর মাঝের এই সেতু হলো `Course.teacher_id`, অর্থাৎ **foreign key**। Query-তে দুই table একসঙ্গে দেখতে এটি দিয়েই সাধারণত `JOIN` করা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Primary key নিজের table-এর row চেনায়, যেমন `Teacher.teacher_id`। সেতুর অন্য প্রান্তে এটি থাকে, কিন্তু জোড়ার কাজটি যে key-র পরিচয়, সেটি foreign key।
   - (b) Candidate key primary key হওয়ার যোগ্য প্রার্থী, নিজের table-এর ভেতরেই এর কাজ।
   - (d) Composite key মানে একাধিক column মিলে তৈরি key, জোড়ার কথা এতে নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Primary key বলে "আমি কে", foreign key বলে "আমি কার সঙ্গে যুক্ত"।
   - **One-to-many** সম্পর্কে foreign key থাকে **many** দিকে। একজন teacher-এর অনেক course, তাই key-টি `Course`-এ।
   - **Many-to-many** সম্পর্কে (অনেক student, অনেক course) মাঝে তৃতীয় একটি table লাগে, যাতে দুটি foreign key থাকে।

   </blockquote>
   </details>

5. **In a hospital, a patient file stores name, disease, date of admission, room number, bed number, as information. Which should be the primary key in this case?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 853]*  
   (a) Name  
   (b) Date of admission  
   (c) Disease  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) None of the above।** Name, ভর্তির তারিখ বা রোগ, কোনোটিই প্রতিটি patient-এর জন্য আলাদা হবে এমন নিশ্চয়তা নেই।

   **আগে বেসিকটা বুঝি**

   **Primary key** হলো যে column দিয়ে প্রতিটি row নিশ্চিতভাবে আলাদা করা যায়। এর দুটি শর্ত:

   - মান **unique**: দুটি row-তে কখনো একই হবে না।
   - মান **NULL নয়**: কখনো ফাঁকা থাকবে না।

   খেয়াল করুন, আজ মিলছে না বললে হবে না। ভবিষ্যতেও যেন কখনো না মেলে।

   **এবার প্রশ্নটা সমাধান করি**

   Hospital-এর file-এ কয়েকজন patient:

   | name | disease | admission date | room | bed |
   |---|---|---|---|---|
   | Rahim | Dengue | 5 June | 201 | 3 |
   | Rahim | Fever | 5 June | 202 | 1 |
   | Salma | Dengue | 9 June | 201 | 3 |

   - ধাপ ১: `name` দেখুন। Rahim দুজন, তাই চলবে না।
   - ধাপ ২: `admission date` দেখুন। 5 June-এ দুজন ভর্তি।
   - ধাপ ৩: `disease` দেখুন। Dengue দুজনের।
   - ধাপ ৪: room আর bed-ও নিরাপদ নয়। প্রথম Rahim চলে যাওয়ার পর সেই 201 নম্বর room-এর 3 নম্বর bed Salma পেয়েছেন।
   - ধাপ ৫: দেওয়া তিনটি অপশনের একটিও শর্ত মানে না, তাই **None of the above**।

   ভালো নকশায় hospital প্রতিটি patient-কে একটি আলাদা নম্বর দেয়, যেমন `patient_id`। সেটিই হবে primary key।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Name: একই নামের অনেক মানুষ থাকে।
   - (b) Date of admission: এক দিনে অনেকে ভর্তি হন।
   - (c) Disease: একই রোগ অনেকের হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ভালো primary key: **unique, NULL নয়, সহজে বদলায় না, ছোট**।
   - **Natural key:** বাস্তবেই আছে এমন আলাদা মান, যেমন NID নম্বর।
   - **Surrogate key:** শুধু চেনার জন্য বানানো নম্বর, যেমন `patient_id`।
   - নাম, তারিখ, শহর বা রোগ জাতীয় column সাধারণত primary key হওয়ার যোগ্য নয়।

   </blockquote>
   </details>

6. **Which key is known as the minimal super key?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) Primary key  
   (b) Secondary key  
   (c) Foreign key  
   (d) Candidate key

   answer: d — Candidate key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Candidate key।** যে super key থেকে একটি column-ও বাদ দেওয়া যায় না, সেটিই candidate key।

   **আগে বেসিকটা বুঝি**

   ধরুন table-টি `Student(roll, name, phone)`। প্রত্যেকের `roll` আলাদা, `phone`-ও আলাদা, কিন্তু `name` মিলতে পারে।

   - **Super key:** এক বা একাধিক column-এর যে দল দিয়ে প্রতিটি row আলাদা করা যায়। বাড়তি column থাকলেও ক্ষতি নেই।
   - **Minimal:** যাতে একটিও বাড়তি column নেই। যেকোনো একটি বাদ দিলেই row আর আলাদা করা যায় না।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি দল পরীক্ষা করি:

   | Column-এর দল | Row আলাদা করে? | বাড়তি আছে? | কী হলো |
   |---|---|---|---|
   | `{roll, name}` | হ্যাঁ | হ্যাঁ, name | শুধু super key |
   | `{roll}` | হ্যাঁ | না | candidate key |
   | `{phone}` | হ্যাঁ | না | candidate key |
   | `{name}` | না | | কোনো key নয় |

   ![সবচেয়ে বাইরে super key, তার ভেতরে candidate key, সবচেয়ে ভেতরে primary key](images/database-super-candidate-primary-nested-0173.svg)
   *বাইরে থেকে ভেতরে যান: প্রতি ধাপে শর্ত কড়া হচ্ছে।*

   - ধাপ ১: Super key থেকে বাড়তি column ফেলে দিলে থাকে minimal super key।
   - ধাপ ২: উপরের table-এ সেগুলো `{roll}` আর `{phone}`, অর্থাৎ **candidate key**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Primary key-ও minimal, তবে এটি candidate key-দের মধ্যে **বেছে নেওয়া একটি**। "Minimal super key" হলো পুরো দলটির সংজ্ঞা, তাই উত্তর candidate key।
   - (b) Secondary key সাধারণত খোঁজার সুবিধার জন্য ব্যবহৃত column, যেমন `city`। কোনো কোনো বইয়ে বেছে না নেওয়া candidate key-কেও এই নামে ডাকা হয়।
   - (c) Foreign key অন্য table-এর key-কে নির্দেশ করে, নিজের row আলাদা করা এর কাজ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - সব primary key একটি candidate key, সব candidate key একটি super key। উল্টোটা সত্যি নয়।
   - বেছে না নেওয়া candidate key-র নাম **alternate key**।
   - কোনো candidate key-র অংশ এমন column-কে বলে **prime attribute**।
   - Minimal মানে সবচেয়ে কম column নয়, মানে **বাড়তি column নেই**। দুই column-এর candidate key-ও হতে পারে।
   - n টি column-এর table-এ super key সর্বোচ্চ $2^n - 1$ টি।

   </blockquote>
   </details>

7. **Which of the following is a primary key property in DBMS? [ DBMS-এ প্রাইমারি কী (Primary Key)-এর বৈশিষ্ট্য কী? ]** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 350 (ET: ANZA)]*  
   (a) Can have duplicate values  
   (b) Can be NULL  
   (c) Must be unique  
   (d) Can store multiple values

   answer: c — Must be unique  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Must be unique।** Primary key দিয়ে প্রতিটি row চেনা হয়, তাই এর মান দুটি row-তে একই হতে পারে না।

   **আগে বেসিকটা বুঝি**

   **Primary key** হলো table-এর সেই column (বা কয়েকটি column), যা দিয়ে একটি row-কে বাকি সব row থেকে আলাদা করা হয়। মানুষের বেলায় যেমন NID নম্বর: নাম মিলতে পারে, NID মেলে না।

   এই কাজ করতে তার দুটি গুণ লাগে:

   - **Unique:** একই মান দুবার আসবে না।
   - **NOT NULL:** ঘর ফাঁকা থাকবে না। **NULL** মানে "মান জানা নেই"।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   CREATE TABLE Student (
     student_id INT PRIMARY KEY,
     name       VARCHAR(50)
   );
   INSERT INTO Student VALUES (1, 'Rahim');     -- ঢুকল
   INSERT INTO Student VALUES (1, 'Karim');     -- error: 1 আগেই আছে
   INSERT INTO Student VALUES (NULL, 'Salma');  -- error: NULL চলে না
   ```

   - ধাপ ১: দ্বিতীয় `INSERT` আটকাল, কারণ 1 দুবার এলে "1 নম্বর student কে?" প্রশ্নের দুটি উত্তর হতো।
   - ধাপ ২: তৃতীয়টি আটকাল, কারণ পরিচয় ছাড়া row চেনা যায় না।
   - ধাপ ৩: অপশনে প্রথম গুণটি আছে: **Must be unique**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Duplicate মানে একই মান আবার আসা। সেটিই নিষেধ, উদাহরণের দ্বিতীয় `INSERT` দেখুন।
   - (b) NULL-ও নিষেধ, তৃতীয় `INSERT` দেখুন।
   - (d) এক ঘরে একটিই মান থাকে। "1, 2" একসঙ্গে লিখে রাখা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Primary key = **UNIQUE + NOT NULL**।
   - Primary key কখনো NULL হবে না, এই নিয়মের নাম **entity integrity**।
   - এক table-এ primary key **একটিই**, তবে সেটি কয়েকটি column মিলেও হতে পারে (**composite key**)। তখন column-গুলোর **জোড়া** unique হতে হয়, আলাদা করে প্রতিটি নয়।
   - `UNIQUE` constraint-ও duplicate আটকায়, কিন্তু সেখানে NULL রাখা যায়।

   </blockquote>
   </details>

8. **The key selected from the sets of candidate keys by database design is called ______ key:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 52 (ET: N/A)]*  
   (ক) Candidate  
   (খ) Primary  
   (গ) Super  
   (ঘ) Foreign

   answer: খ — Primary  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Primary।** কয়েকটি candidate key-র মধ্যে designer যেটি বেছে নেন, সেটিই primary key।

   **আগে বেসিকটা বুঝি**

   **Candidate key** মানে এমন column (বা column-এর দল), যা দিয়ে প্রতিটি row আলাদা করা যায় এবং যাতে বাড়তি কোনো column নেই। এক table-এ এমন key কয়েকটি থাকতে পারে।

   নির্বাচনের সঙ্গে মেলান। Candidate মানে প্রার্থী। প্রার্থী অনেকে, কিন্তু জেতেন একজন।

   **এবার প্রশ্নটা সমাধান করি**

   Table: `Employee(emp_id, nid, email, name)`

   | Column | প্রতিটি row-তে আলাদা? | Candidate key? |
   |---|---|---|
   | `emp_id` | হ্যাঁ | হ্যাঁ |
   | `nid` | হ্যাঁ | হ্যাঁ |
   | `email` | হ্যাঁ | হ্যাঁ |
   | `name` | না | না |

   - ধাপ ১: প্রার্থী তিনটি: `emp_id`, `nid`, `email`।
   - ধাপ ২: Designer একটি বাছেন। `email` বদলাতে পারে, `nid` লম্বা। `emp_id` ছোট, আর সাধারণত বদলায় না।
   - ধাপ ৩: তাই `emp_id` বাছা হলো। প্রশ্নের "selected from the sets of candidate keys" মানে এটিই, নাম **primary key**।
   - ধাপ ৪: না জেতা দুজন, `nid` আর `email`, হলো **alternate key**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Candidate হলো প্রার্থীদের পুরো দল, যেখান **থেকে** বাছা হয়। বাছা key-টির নাম চাওয়া হয়েছে।
   - (গ) Super key যেকোনো দল যা row আলাদা করে, বাড়তি column সহও। যেমন `{emp_id, name}`।
   - (ঘ) Foreign key অন্য table-এর primary key-কে নির্দেশ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | এক কথায় |
   |---|---|
   | Super key | row আলাদা করে, বাড়তি চলবে |
   | Candidate key | row আলাদা করে, বাড়তি নেই |
   | Primary key | বেছে নেওয়া candidate key |
   | Alternate key | বাছা হয়নি এমন candidate key |

   - Candidate key n টি হলে alternate key হয় n − 1 টি। এখানে 3 − 1 = 2টি।

   </blockquote>
   </details>

9. **Which of the following types of table constraints prevents the entry of duplicate rows?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 58 (ET: N/A)]*  
   (ক) Foreign keys  
   (খ) Primary keys  
   (গ) Unique keys  
   (ঘ) Candidate keys

   answer: খ — Primary keys  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Primary keys।** Primary key প্রতিটি row-তে আলাদা একটি মান রাখতে বাধ্য করে, তাই হুবহু একই row দুবার ঢুকতে পারে না।

   **আগে বেসিকটা বুঝি**

   - **Constraint:** table-এর উপর বসানো নিয়ম। নিয়ম ভাঙলে DBMS data নেয় না।
   - **Duplicate row:** এমন দুটি row, যাদের **সব** column-এর মান একই।
   - **NULL:** ঘরে মান নেই বা জানা নেই।
   - **Primary key constraint:** ওই column-এর মান আলাদা হবে, আর NULL হবে না।

   **এবার প্রশ্নটা সমাধান করি**

   (খ) আর (গ), দুটিই মানের পুনরাবৃত্তি আটকায়। তাই তফাতটা দেখি। ধরুন `email`-এ শুধু `UNIQUE` দেওয়া, কোনো primary key নেই:

   | email | name |
   |---|---|
   | NULL | Rahim |
   | NULL | Rahim |

   - ধাপ ১: PostgreSQL, MySQL-এর মতো অনেক DBMS দুটি NULL-কে "একই মান" ধরে না। তাই `UNIQUE` থাকলেও উপরের দুটি row-ই ঢুকে যায়।
   - ধাপ ২: ফলে duplicate row তৈরি হলো। অর্থাৎ `UNIQUE`-এ একটি ফাঁক আছে।
   - ধাপ ৩: **Primary key**-তে NULL নিষেধ, তাই এই ফাঁক নেই। দুটি row-র অন্তত key-র মান আলাদা হবেই, কাজেই হুবহু এক হতে পারে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Foreign key শুধু দেখে মানটি অন্য table-এ আছে কি না। একই মান বারবার আসতে পারে।
   - (গ) Unique key মান আলাদা রাখে, তাই এটি সবচেয়ে কাছের অপশন। কিন্তু NULL চলে বলে নিশ্চয়তা পূর্ণ নয়। এ ধরনের প্রশ্নে primary key-কেই উত্তর ধরা হয়।
   - (ঘ) Candidate key নকশার ধারণা। SQL-এ `CANDIDATE KEY` নামে কোনো constraint লেখা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Constraint | একই মান আটকায়? | NULL চলে? |
   |---|---|---|
   | `PRIMARY KEY` | হ্যাঁ | না |
   | `UNIQUE` | হ্যাঁ | হ্যাঁ |
   | `FOREIGN KEY` | না | হ্যাঁ |
   | `NOT NULL` | না | না |

   - SQL Server-এ `UNIQUE` column-এ NULL রাখা যায় মাত্র **একটি**।
   - এক table-এ `PRIMARY KEY` একটি, `UNIQUE` একাধিক হতে পারে।

   </blockquote>
   </details>

10. **Referential integrity in a DBMS is a form of-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 CMPCT 111 (ET: N/A)]*  
   a) Foreign key  
   b) Primary key  
   c) Assertion  
   d) Referential constraint

   answer: d — Referential constraint  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Referential constraint।** Referential integrity হলো দুই table-এর সম্পর্ক ঠিক রাখার একটি নিয়ম, আর database-এ নিয়মকে বলে constraint।

   **আগে বেসিকটা বুঝি**

   - **Constraint:** data-র উপর বসানো নিয়ম। নিয়ম না মানলে DBMS data নেয় না।
   - **Integrity:** data সঠিক ও গরমিলহীন থাকা।
   - **Primary key:** যে column নিজের table-এর প্রতিটি row আলাদা করে।
   - **Foreign key:** যে column অন্য table-এর primary key-কে নির্দেশ (refer) করে।

   "Refer" থেকেই **referential**। অর্থাৎ যাকে নির্দেশ করা হচ্ছে, সে যেন সত্যিই থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   ![Department-এ 10 ও 20 আছে; Employee-তে dept_id 10 ও NULL ঢোকে, 99 বাতিল হয়](images/database-referential-constraint-insert-0177.svg)
   *লাল বাক্সটি দেখুন: 99 নম্বর department নেই, তাই row-টি বাতিল।*

   - ধাপ ১: `Employee.dept_id` একটি foreign key, এটি `Department.dept_id`-কে নির্দেশ করে।
   - ধাপ ২: 99 নামে কোনো department নেই। Row-টি ঢুকতে দিলে Karim এমন জায়গায় কাজ করতেন, যার অস্তিত্ব নেই।
   - ধাপ ৩: DBMS এটি আটকায়। এই নিয়মের নাম **referential constraint**, আর নিয়ম মানা থাকলে যে সঠিক অবস্থা থাকে তা **referential integrity**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Foreign key হলো সেই column, যার উপর নিয়মটি বসে। এটি হাতিয়ার, নিয়মের ধরন নয়।
   - (b) Primary key আরেকটি নিয়ম রক্ষা করে, নাম **entity integrity**: key কখনো NULL হবে না।
   - (c) **Assertion** মানে এমন শর্ত, যা database-এ সব সময় সত্য থাকতে হবে। কিছু বইয়ে referential integrity-কে assertion-এর একটি **বিশেষ রূপ** বলা হয়েছে, তাই এই অপশন নিয়ে বিতর্ক আছে। এখানে উত্তর ধরা হয়েছে সরাসরি নামটি, referential constraint।

   **পরীক্ষার জন্য মনে রাখুন**

   | Integrity | কী দেখে |
   |---|---|
   | Domain | মান ঠিক ধরনের কি না, যেমন age সংখ্যা হবে |
   | Entity | primary key NULL নয় |
   | Referential | foreign key-র মান parent-এ আছে, অথবা NULL |

   - "Domain constraint, functional dependency ও referential integrity কিসের special form?" এমন প্রশ্নের প্রচলিত উত্তর **Assertion**। দুটি প্রশ্ন আলাদা করে চিনুন।
   - Parent row মুছতে গেলে কী হবে: `CASCADE` (child-ও মুছবে), `SET NULL` (child-এ NULL), `RESTRICT` বা `NO ACTION` (মুছতে দেবে না)।
   - SQL-এ assertion লেখার নিয়ম `CREATE ASSERTION`, তবে বেশিরভাগ DBMS এটি চালায় না।

   </blockquote>
   </details>

11. **Needing to assess the validity of assumed referential integrity constraints on foreign keys is a(n) _________ of normalization.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 113 (ET: N/A)]*  
   a) advantage  
   b) disadvantage  
   c) either an advantage or disadvantage  
   d) neither an advantage nor disadvantage

   answer: b — disadvantage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) disadvantage।** Normalization করলে table বাড়ে, আর table-গুলোর মাঝের প্রতিটি সংযোগ ঠিক আছে কি না তা যাচাই করার বাড়তি কাজ ঘাড়ে চাপে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি লম্বা, তাই শব্দগুলো আলাদা করে দেখি।

   - **Normalization:** একটি বড় table ভেঙে ছোট ছোট table বানানো, যাতে একই তথ্য বারবার লিখতে না হয়।
   - **Foreign key:** যে column অন্য table-এর একটি row-কে দেখায়। যেমন `employee` table-এর `dept_id` দেখায় `department` table-এর কোনো একটি dept-কে।
   - **Referential integrity constraint:** নিয়মটি হলো, foreign key-তে যে মান আছে তা অন্য table-এ সত্যিই থাকতে হবে। `dept_id = 50` লিখলে `department` table-এ 50 নম্বর dept থাকা চাই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন একটি table ছিল `employee(emp_id, name, dept_id, dept_name)`। এখানে dept-এর তথ্য একই row-তে আছে, তাই অন্য table-এ খোঁজার কিছু নেই।
   - ধাপ ২: Normalize করলে হয় `employee(emp_id, name, dept_id)` এবং `department(dept_id, dept_name)`। এখন দুটিকে জুড়ে রেখেছে foreign key `dept_id`।
   - ধাপ ৩: তাই designer-কে ভাবতে হয়, "প্রতিটি `dept_id` কি সত্যিই `department`-এ আছে? থাকা কি বাধ্যতামূলক?" DBMS-কেও insert, update ও delete-এর সময় এটি পরীক্ষা করতে হয়।
   - ধাপ ৪: যত বেশি table, তত বেশি এমন যাচাই। এটি খরচ, লাভ নয়। তাই **disadvantage**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Referential integrity নিজে ভালো জিনিস, কিন্তু প্রশ্নে বলা হয়েছে সেটি **যাচাই করার প্রয়োজন** পড়ার কথা। এই প্রয়োজনটি বাড়তি কাজ।
   - (c) কখনো সুবিধা, কখনো অসুবিধা, এমন নয়। কাজ বাড়া সব সময়ই খরচ।
   - (d) এর প্রভাব আছে, তাই "কোনোটিই নয়" বলা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Normalization-এর সুবিধা | Normalization-এর অসুবিধা |
   |---|---|
   | একই data বারবার থাকে না | table বাড়ে, তাই join বাড়ে |
   | insert, update, delete anomaly কমে | SQL query জটিল হয় |
   | data-র এক কপি, তাই মিল থাকে | অনেক join লাগলে পড়া ধীর হতে পারে |
   | design পরিষ্কার হয় | foreign key constraint যাচাই করতে হয় |

   - **Denormalization** উল্টো কাজ: পড়া দ্রুত করতে table আবার জোড়া হয়, বিনিময়ে data-র পুনরাবৃত্তি বাড়ে।

   </blockquote>
   </details>

12. **The maximum number of super keys for the relation schema R (E, F, G, H) with E as the key is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 118 (ET: N/A)]*  
   a) 5  
   b) 6  
   c) 7  
   d) 8

   answer: d — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 8।** E থাকতেই হবে, বাকি F, G, H-এর প্রতিটি থাকতেও পারে, নাও পারে; এভাবে মোট 8 রকম দল হয়।

   **আগে বেসিকটা বুঝি**

   `R (E, F, G, H)` মানে R নামের একটি table, যার চারটি column: E, F, G, H।

   - **Key:** যে column দেখে একটি row আলাদা করে চেনা যায়। এখানে E হলো key, অর্থাৎ দুটি row-তে E-র মান কখনো এক হয় না।
   - **Super key:** এমন যেকোনো column-এর দল, যা দিয়ে row চেনা যায়। দলে বাড়তি column থাকলেও অসুবিধা নেই।

   E একাই row চিনতে পারে। তাই E-র সঙ্গে F যোগ করলে `{E, F}`-ও row চিনবে। কিন্তু E ছাড়া `{F, G}` চিনতে পারবে, এমন কোনো নিশ্চয়তা নেই। অতএব নিয়ম একটাই: দলে E থাকলে সেটি super key।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: E সব দলেই থাকবে। এখানে বাছাইয়ের কিছু নেই।
   - ধাপ ২: F, G, H-এর প্রতিটির জন্য 2টি পথ: দলে থাকবে, অথবা থাকবে না।
   - ধাপ ৩: হাতে গুনে দেখি।

   | E-র সঙ্গে কয়টি column | Super key | সংখ্যা |
   |---|---|---|
   | 0 | {E} | 1 |
   | 1 | {E,F}, {E,G}, {E,H} | 3 |
   | 2 | {E,F,G}, {E,F,H}, {E,G,H} | 3 |
   | 3 | {E,F,G,H} | 1 |

   - ধাপ ৪: মোট 1 + 3 + 3 + 1 = **8**। একই হিসাব ছোট করে:

   $$2 \times 2 \times 2 = 2^3 = 8$$

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 5 এবং (b) 6 পেতে হলে উপরের তালিকার কয়েকটি দল বাদ পড়তে হয়।
   - (c) 7 আসে `{E}`-কে গুনতে ভুলে গেলে। শুধু E-ও একটি super key।

   **পরীক্ষার জন্য মনে রাখুন**

   - মোট n টি column, key একটি এবং তাতে 1টি column: super key = $2^{n-1}$।
   - Key-তে k টি column থাকলে: super key = $2^{n-k}$। যেমন 4 column-এ key `{E, F}` হলে $2^2 = 4$।
   - A আর B দুটিই আলাদা key হলে: $2^{n-1} + 2^{n-1} - 2^{n-2}$। দুটিই আছে এমন দল দুবার গোনা হয়, তাই একবার বাদ।
   - n column-এ সর্বোচ্চ super key = $2^n - 1$ (খালি দল বাদে সব), যখন প্রতিটি column একাই key।
   - বাড়তি column ছাড়া super key-র নাম **candidate key**। এখানে সেটি `{E}`।

   </blockquote>
   </details>

13. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Network Engineer 2019, BPSC Assistant Programmer 2020 NPU PreliAna 332], [BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 195 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 483]*  
   (a) Primary Key  
   (b) Foreign Key  
   (c) Entity  
   (d) Relation

   answer: a — Primary Key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Primary Key।** Primary key-র মান দুটি row-তে এক হতে পারে না, তাই প্রতিটি row আলাদা থাকে।

   **আগে বেসিকটা বুঝি**

   **Uniqueness** মানে অনন্য হওয়া, অর্থাৎ একই মান দ্বিতীয়বার না আসা। একটি class-এ "Karim" নামে তিনজন থাকতে পারে, তাই নাম দিয়ে একজনকে ঠিকভাবে চেনা যায় না। কিন্তু roll number প্রত্যেকের আলাদা। Table-এ এই roll-এর মতো কাজ করে **primary key**: যে column (বা কয়েকটি column মিলে) প্রতিটি row-কে আলাদা করে চেনায়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন `student_id` হলো primary key:

   | student_id | name |
   |---|---|
   | 101 | Karim |
   | 102 | Karim |

   - ধাপ ১: নাম দুবার এসেছে, এতে সমস্যা নেই।
   - ধাপ ২: এবার `101` দিয়ে আরেকজনকে ঢোকাতে গেলে DBMS (যে software database চালায়) error দিয়ে সেটি আটকে দেবে।
   - ধাপ ৩: অর্থাৎ uniqueness পাহারা দিচ্ছে **Primary Key**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Foreign Key অন্য table-এর row-কে দেখায়। একই dept-এ অনেক employee থাকে, তাই এর মান বারবার আসতে পারে।
   - (c) Entity হলো বাস্তবের যে জিনিসের তথ্য রাখি, যেমন Student। এটি কোনো নিয়ম বা পাহারাদার নয়।
   - (d) Relation হলো table-এরই আরেক নাম।

   **পরীক্ষার জন্য মনে রাখুন**

   - Primary key = `UNIQUE` + `NOT NULL`। `NULL` মানে মান অজানা বা নেই।
   - একটি table-এ primary key একটিই, তবে তাতে একাধিক column থাকতে পারে।
   - `UNIQUE` constraint-ও uniqueness দেয়; এটি এক table-এ অনেকবার দেওয়া যায় এবং সাধারণত `NULL` নিতে পারে।
   - **Entity integrity:** primary key-র কোনো অংশ `NULL` হতে পারে না।

   </blockquote>
   </details>

14. **For every relationship, how many possible sets of minimum cardinalities are there?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 235 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1035]*  
   A) Two  
   B) Three  
   C) Four  
   D) Six

   answer: C — Four  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Four।** সম্পর্কের দুই পাশের প্রতিটিতে দুটি করে সম্ভাবনা, তাই মোট চার রকম জোড়া হয়।

   **আগে বেসিকটা বুঝি**

   **Relationship** মানে দুটি জিনিসের মধ্যে সম্পর্ক, যেমন Employee কাজ করে Department-এ। প্রতিটি পাশ নিয়ে একটি প্রশ্ন করা যায়: "কমপক্ষে কয়জনকে এই সম্পর্কে থাকতেই হবে?" এই সবচেয়ে কম সংখ্যাটির নাম **minimum cardinality**। এর উত্তর সাধারণত দুটি:

   - **0 = optional:** না থাকলেও চলে। যেমন নতুন খোলা department-এ এখনো কোনো employee নেই।
   - **1 = mandatory:** থাকতেই হবে। যেমন প্রত্যেক employee-র একটি department চাই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি relationship-এর দুই পাশ, ধরি A ও B।
   - ধাপ ২: A পাশে 0 বা 1, B পাশেও 0 বা 1।
   - ধাপ ৩: সব জোড়া লিখে ফেলি।

   | A পাশ | B পাশ | নাম |
   |---|---|---|
   | 1 | 1 | Mandatory-Mandatory |
   | 1 | 0 | Mandatory-Optional |
   | 0 | 1 | Optional-Mandatory |
   | 0 | 0 | Optional-Optional |

   - ধাপ ৪: 2 × 2 = **4**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Two হলো শুধু এক পাশের সম্ভাবনা (0 বা 1)।
   - (B) Three আসে 1-0 আর 0-1-কে একই ধরে নিলে। "Employee-র department লাগবেই" আর "department-এর employee লাগবেই" এক কথা নয়।
   - (D) Six হয় না, কারণ 2 × 2 মাত্র 4।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Maximum cardinality** বলে সবচেয়ে বেশি কয়টি। এটি দিয়ে সম্পর্কের ধরন হয়: 1:1, 1:N, M:N।
   - **Minimum cardinality** বলে থাকা বাধ্যতামূলক কি না: 0 = partial, 1 = total participation।
   - Chen notation-এ total participation আঁকা হয় **double line** দিয়ে।
   - Crow's foot notation-এ গোল চিহ্ন (O) মানে optional, দাগ (|) মানে mandatory।

   </blockquote>
   </details>

15. **The subset of super key is a candidate key under what condition?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 231 (ET: N/A)], [NPU PreliAna 367], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1020]*  
   A) No proper subset is a super key  
   B) All subsets are super keys  
   C) Subset is a super key  
   D) Each subset is a super key

   answer: A — No proper subset is a super key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) No proper subset is a super key।** Super key থেকে একটি column-ও ফেলে দেওয়া না গেলে তবেই সেটি candidate key।

   **আগে বেসিকটা বুঝি**

   - **Super key:** এমন column-এর দল, যা দিয়ে প্রতিটি row আলাদা করে চেনা যায়। এতে বাড়তি column থাকতে পারে।
   - **Candidate key:** যে super key-তে কোনো বাড়তি column নেই।
   - **Proper subset:** একটি দলের ছোট অংশ, পুরো দলটি নয়। `{roll, name}`-এর proper subset হলো `{roll}`, `{name}` আর খালি দল `{}`।

   এটা চাবির গোছার মতো। গোছায় দরজার চাবি আর একটি খেলনা থাকলে গোছা দিয়ে দরজা খোলে ঠিকই, কিন্তু খেলনাটি বাড়তি। শুধু দরকারি চাবিটুকু রাখলে সেটি candidate key।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন `Student(roll, name, dept)`, আর `roll` সবার আলাদা।

   - ধাপ ১: `{roll, name}` দিয়ে row চেনা যায়, তাই এটি super key।
   - ধাপ ২: `name` ফেলে দিই। `{roll}` একাই row চেনে, অর্থাৎ এটিও super key। তার মানে `name` বাড়তি ছিল। `{roll, name}` candidate key **নয়**।
   - ধাপ ৩: এবার `{roll}` দেখি। এর proper subset শুধু খালি দল, যা কিছুই চেনাতে পারে না।
   - ধাপ ৪: তাই `{roll}`-এর কোনো proper subset super key নয়। এটিই **candidate key**-র শর্ত।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) সব subset super key হওয়া সম্ভব নয়; খালি দলও একটি subset, সেটি row চেনায় না।
   - (C) ছোট অংশটিই super key হলে বুঝতে হবে বাড়তি column আছে। এটি ঠিক উল্টো শর্ত।
   - (D) কথাটি (B)-এর মতোই, একই কারণে ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - Candidate key = **minimal super key**। Minimal মানে কিছু বাদ দেওয়া যায় না; এটি সবচেয়ে কম column হওয়া নয়।
   - সব candidate key-ই super key, কিন্তু সব super key candidate key নয়।
   - Candidate key থেকে বেছে নেওয়া একটি = primary key; বাকিগুলো = alternate key।
   - কোনো candidate key-র অংশ এমন attribute-কে বলে **prime attribute**।

   </blockquote>
   </details>

16. **Which of the following is a group of one or more attributes that uniquely identifies a row?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 234 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 366], [ICB Assistant Programmer 2017 NPU PreliAna 1034]*  
   A) Key  
   B) Determinant  
   C) Tuple  
   D) Relation

   answer: A — Key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Key।** এক বা একাধিক column মিলে একটি row-কে আলাদা করে চেনালে তাকে key বলে।

   **আগে বেসিকটা বুঝি**

   - **Attribute** হলো table-এর column, যেমন `roll`, `name`।
   - **Uniquely identifies a row** মানে ওই মান দেখে ঠিক একটি row খুঁজে পাওয়া, দুটি নয়।

   কখনো একটি column-ই যথেষ্ট, যেমন `roll`। কখনো দুটি লাগে। একটি course-এর অনেক section, আবার এক section নম্বর অনেক course-এ থাকতে পারে। তাই একটি class চিনতে লাগে `{course_id, section}` দুটিই। এ জন্যই প্রশ্নে লেখা "one **or more** attributes"।

   **এবার প্রশ্নটা সমাধান করি**

   | course_id | section | room |
   |---|---|---|
   | CSE101 | A | 301 |
   | CSE101 | B | 302 |
   | CSE102 | A | 301 |

   - ধাপ ১: শুধু `CSE101` বললে দুটি row মেলে, তাই `course_id` একা যথেষ্ট নয়।
   - ধাপ ২: শুধু section `A` বললেও দুটি row মেলে।
   - ধাপ ৩: `{CSE101, A}` বললে ঠিক একটি row। তাই `{course_id, section}` এই table-এর **key**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Determinant হলো functional dependency-র বাম পাশ। `A -> B` মানে A জানলে B জানা যায়; এখানে A হলো determinant। A কেবল B-কে ঠিক করে, পুরো row চেনাবেই এমন নয়। এই অপশনেই বেশি ভুল হয়।
   - (C) Tuple হলো row নিজেই, row চেনার উপায় নয়।
   - (D) Relation হলো পুরো table।

   **পরীক্ষার জন্য মনে রাখুন**

   | শব্দ | অর্থ |
   |---|---|
   | Relation | table |
   | Tuple | row |
   | Attribute | column |
   | Domain | column-এ যেসব মান বসতে পারে |
   | Degree | column-এর সংখ্যা |
   | Cardinality | row-এর সংখ্যা |

   - প্রতিটি candidate key একটি determinant, কিন্তু প্রতিটি determinant candidate key নয়।
   - **BCNF**-এর শর্ত: প্রতিটি (non-trivial) dependency-র determinant-কে key হতে হবে।
   - একাধিক column দিয়ে তৈরি key-র নাম **composite key**।

   </blockquote>
   </details>

17. **A primary key must also be-** *[Combined Bank Senior Officer (IT) 2018 CMPCT 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1030], [Combined Bank (IT/ICT) 2018 NPU PreliAna 366]*  
   A) Foreign key  
   B) Unique  
   C) Identical  
   D) Case sensitive

   answer: B — Unique  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Unique।** Primary key-র কাজ প্রতিটি row চেনানো, তাই তার মান এক row থেকে আরেক row-তে আলাদা হতেই হবে।

   **আগে বেসিকটা বুঝি**

   **Primary key** হলো table-এর সেই column (বা কয়েকটি column), যা দিয়ে প্রতিটি row চেনা হয়। মোবাইল নম্বরের কথা ভাবুন। দুজনের নম্বর এক হলে call কার কাছে যাবে, বোঝা যেত না। Row চেনার বেলাতেও একই কথা: মান আলাদা না হলে চেনাই যায় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "must also be", অর্থাৎ primary key হলে কোন গুণটি **থাকতেই হবে**।
   - ধাপ ২: দুটি row-র key যদি `5` হয়, তবে "5 নম্বর row দাও" বললে দুটি আসবে। Key-র উদ্দেশ্যই নষ্ট।
   - ধাপ ৩: তাই DBMS একই মান দ্বিতীয়বার নেয় না। গুণটি হলো **Unique**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Foreign key অন্য table-কে দেখায়। কোনো primary key একই সঙ্গে foreign key হতে **পারে**, তবে হতেই হবে এমন নয়।
   - (C) Identical মানে হুবহু এক। এটি unique-এর ঠিক উল্টো।
   - (D) Case sensitive মানে `a` আর `A`-কে আলাদা ধরা। এটি ঠিক হয় column-এর collation (অক্ষর তুলনার নিয়ম) দিয়ে, primary key দিয়ে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | নিয়ম | Primary key | `UNIQUE` constraint |
   |---|---|---|
   | একই মান দুবার | চলে না | চলে না |
   | `NULL` | চলে না | সাধারণত চলে |
   | এক table-এ কয়টি | সর্বোচ্চ 1টি | অনেকগুলো |

   - SQL Server-এ `UNIQUE` column একটিমাত্র `NULL` নেয়; PostgreSQL স্বাভাবিকভাবে একাধিক নেয়।
   - SQL Server-এ primary key দিলে সাধারণত clustered index তৈরি হয় (row-গুলো key-র ক্রমে সাজিয়ে রাখা)।

   </blockquote>
   </details>

18. **The primary key is selected from the ________** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. Candidate keys  
   b. Composite keys  
   c. Determinants  
   d. Foreign keys

   answer: a — Candidate keys  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Candidate keys।** Row চেনানোর যোগ্য key কয়েকটি থাকতে পারে; সেই প্রার্থীদের মধ্য থেকে একটিকে primary key বানানো হয়।

   **আগে বেসিকটা বুঝি**

   "Candidate" মানে প্রার্থী। নির্বাচনে যেমন কয়েকজন প্রার্থী থেকে একজন জেতে, এখানেও তাই। `student(roll_no, nid_no, name)` table-টি ধরি, যেখানে `roll_no` আর `nid_no` দুটিই সবার আলাদা।

   - **Super key:** যে column-এর দল row চেনায়, বাড়তি column থাকলেও চলে।
   - **Candidate key:** যে super key-তে বাড়তি কিছু নেই। এখানে দুটি: `{roll_no}` আর `{nid_no}`।
   - **Primary key:** candidate key-দের মধ্য থেকে designer যেটি বেছে নেন।

   ![Super key-র বড় ঘরের ভেতরে candidate key, তার ভেতরে primary key {roll_no}; {nid_no} রয়ে গেছে alternate key হিসেবে](images/database-nested-keys-student-0185.svg)
   *ভেতরের সবুজ ঘরটি দেখুন: primary key এসেছে হলুদ ঘর, অর্থাৎ candidate key থেকে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সব super key-র মধ্যে বাড়তি column-ওয়ালাগুলো বাদ দিলে থাকে candidate key: `{roll_no}`, `{nid_no}`।
   - ধাপ ২: Designer একটি বাছেন, ধরি `{roll_no}`। এটি **primary key**।
   - ধাপ ৩: যেটি বাছা হলো না, `{nid_no}`, তার নাম **alternate key**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Composite key মানে একাধিক column-এর key। Primary key composite হতে পারে, কিন্তু বাছাইটা composite key-দের মধ্য থেকে হয় না। উপরের `{roll_no}`-তে তো column একটিই।
   - (c) Determinant হলো `X -> Y`-এর বাম পাশ X। এটি পুরো row নাও চেনাতে পারে।
   - (d) Foreign key অন্য table-কে দেখায়; এর মান বারবার আসতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   - সব primary key candidate key, আর সব candidate key super key। উল্টোটা সব সময় সত্য নয়।
   - Alternate key = candidate key-গুলো থেকে primary key বাদ দিলে যা থাকে।
   - এক table-এ candidate key অনেক হতে পারে, primary key একটিই।
   - Primary key = unique + `NOT NULL`।
   - n টি attribute থাকলে সর্বোচ্চ super key = $2^n - 1$।

   </blockquote>
   </details>

19. **A primary key:** *[49th Special BCS NPU PreliAna 365], [49th Special BCS (Computer Science) NPU PreliAna 837]*  
   (a) Can have NULL  
   (b) Uniquely identifies each row  
   (c) must be a foreign key  
   (d) Can have duplicates

   answer: b — Uniquely identifies each row  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Uniquely identifies each row।** প্রতিটি row-কে আলাদা করে চেনানোই primary key-র কাজ।

   **আগে বেসিকটা বুঝি**

   আপনার National ID নম্বরের কথা ভাবুন। এক নামের হাজার মানুষ থাকতে পারে, কিন্তু একটি NID নম্বর একজনেরই। Table-এ **primary key** ঠিক এই নম্বরের মতো: একটি column (বা কয়েকটি মিলে), যার একটি মান একটিমাত্র row-কে দেখায়।

   এই কাজ করতে গেলে দুটি নিয়ম লাগে:

   - **মান আলাদা হতে হবে** (unique), নইলে দুটি row গুলিয়ে যাবে।
   - **মান থাকতেই হবে** (`NOT NULL`)। `NULL` মানে মান অজানা; অজানা কিছু দিয়ে কাউকে চেনা যায় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: চারটি অপশনকে এই দুই নিয়মের সঙ্গে মেলাই।
   - ধাপ ২: (a) দ্বিতীয় নিয়ম ভাঙে, (d) প্রথম নিয়ম ভাঙে।
   - ধাপ ৩: (c) কোনো নিয়মেই নেই।
   - ধাপ ৪: (b) সরাসরি primary key-র সংজ্ঞা, তাই এটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Primary key `NULL` হতে পারে না। এই নিয়মের নাম **entity integrity**।
   - (c) Foreign key হওয়া বাধ্যতামূলক নয়। `student` table-এর `roll` নিজেই primary key, কাউকে না দেখিয়েও।
   - (d) একই মান দুবার দিলে DBMS error দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Primary key = `UNIQUE` + `NOT NULL`।
   - Table প্রতি একটিই, তবে একাধিক column মিলে হতে পারে (composite primary key)।
   - এটি বাছা হয় **candidate key** থেকে; বাকিগুলো **alternate key**।
   - অন্য table একে দেখায় **foreign key** দিয়ে।

   </blockquote>
   </details>

## ER Diagram & Data Modeling (14)

1. **In an ER diagram, a rectangle represents:** *[Combined Bank Officer (IT) 2026 NPU PreliAna 335], [Combined Bank Officer (IT) 2026 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 812]*  
   (a) Relationship  
   (b) Attribute  
   (c) Entity  
   (d) Primary Key

   answer: c — Entity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Entity।** ER diagram-এ যে জিনিসের তথ্য রাখি, তাকে আয়তাকার বাক্সে (rectangle) আঁকা হয়।

   **আগে বেসিকটা বুঝি**

   **ER diagram** (Entity-Relationship diagram) হলো database বানানোর আগে আঁকা নকশা, বাড়ি বানানোর আগে যেমন নকশা আঁকা হয়। এতে তিনটি মূল জিনিস থাকে:

   - **Entity:** যার তথ্য রাখব, যেমন Student, Course।
   - **Attribute:** তার গুণ বা তথ্য, যেমন `name`, `roll_no`।
   - **Relationship:** দুটি entity-র সম্পর্ক, যেমন Student *enrolls* in Course।

   কোনটি কী তা এক নজরে বোঝাতে প্রতিটির আলাদা আকার ঠিক করা আছে।

   ![ER diagram-এর নয়টি চিহ্ন: rectangle-এ Entity, ellipse-এ Attribute, diamond-এ Relationship, আরও ছয়টি বিশেষ রূপ](images/database-er-symbols-entity-rectangle-0187.svg)
   *উপরের সারির তিনটি আকার আগে মুখস্থ করুন; বাকিগুলো এদেরই বদলানো রূপ।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের আকার rectangle, এবং সেটি এক দাগের সাধারণ rectangle।
   - ধাপ ২: ছবির প্রথম ঘরে এটি Student, অর্থাৎ একটি **Entity**।

   মনে রাখার উপায়: entity পরে table হয়, আর table দেখতেও আয়তাকার।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Relationship আঁকা হয় **diamond** দিয়ে।
   - (b) Attribute আঁকা হয় **ellipse** বা oval দিয়ে।
   - (d) Primary Key-ও একটি attribute, তাই ellipse; শুধু ভেতরের নামের নিচে **দাগ** থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Double rectangle = **weak entity** (নিজের key দিয়ে একা চেনা যায় না)।
   - Double ellipse = **multivalued** attribute, যেমন একাধিক phone।
   - Dashed ellipse = **derived** attribute, যেমন জন্মতারিখ থেকে বের করা age।
   - Double line = **total participation** (সবাইকে সম্পর্কে থাকতে হবে)।
   - ER model প্রস্তাব করেন **Peter Chen**, 1976 সালে। এই চিহ্নগুলো Chen notation।

   </blockquote>
   </details>

2. **Let E1 and E2 be two entities in an E/R diagram with simple single-valued attributes. R1 and R2 are two relationships between E1 and E2, where R1 is one-to-many and R2 is many-to-many. R1 and R2 do not have any attributes of their own. What is the minimum number of tables required to represent this situation in the relational model?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 112 (ET: N/A)]*  
   a) 2  
   b) 3  
   c) 4  
   d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 3।** E1-এর একটি, E2-এর একটি, আর many-to-many সম্পর্ক R2-এর একটি table লাগে; one-to-many সম্পর্ক R1-এর আলাদা table লাগে না।

   **আগে বেসিকটা বুঝি**

   - **Entity** মানে যার তথ্য রাখি। প্রতিটি entity-র একটি table হয়।
   - **One-to-many (1:N):** E1-এর একজন E2-এর অনেকের সঙ্গে যুক্ত, কিন্তু E2-এর একজন E1-এর একজনের সঙ্গেই। যেমন এক department-এ অনেক employee, কিন্তু এক employee-র এক department।
   - **Many-to-many (M:N):** দুই দিকেই অনেক। যেমন এক student অনেক course নেয়, এক course-এ অনেক student।
   - **Simple single-valued attribute:** প্রতিটি তথ্য একটিমাত্র মান। তাই attribute-এর জন্য বাড়তি table লাগবে না।

   সম্পর্ক table-এ রাখার সহজ উপায় **foreign key**, অর্থাৎ অন্য table-এর key নিজের একটি column-এ লিখে রাখা।

   **এবার প্রশ্নটা সমাধান করি**

   ![E1 ও E2-এর মধ্যে R1 (1:N) এবং R2 (M:N); ফলে তিনটি table E1, E2 (e1_id সহ) ও R2](images/database-er-one-many-and-many-many-tables-0188.svg)
   *নীচের তিনটি বাক্স দেখুন: R1 ঢুকে গেছে E2-তে, R2 পেয়েছে নিজের table।*

   - ধাপ ১: E1 আর E2-এর জন্য 2টি table।
   - ধাপ ২: R1 হলো 1:N। E2-এর প্রতিটি row-তে E1-এর একজনের id লিখলেই চলে। তাই E2-তে `e1_id` column যোগ হলো, নতুন table **0টি**।
   - ধাপ ৩: R2 হলো M:N। এক ঘরে অনেক id রাখা যায় না, তাই প্রতিটি জোড়া আলাদা row-তে রাখতে নতুন table `R2(e1_id, e2_id)` লাগে: **1টি**।
   - ধাপ ৪: মোট 2 + 0 + 1 = **3**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2 হলে M:N সম্পর্ক রাখার জায়গা থাকে না।
   - (c) 4 হয় R1-কেও আলাদা table দিলে। করা যায়, কিন্তু প্রশ্নে **minimum** চাওয়া হয়েছে।
   - (d) 5-এর কোনো ভিত্তি নেই; এখানে জিনিসই আছে চারটি: E1, E2, R1, R2।

   **পরীক্ষার জন্য মনে রাখুন**

   | যা আছে | বাড়তি table (minimum) |
   |---|---|
   | Strong entity | প্রতিটির 1টি |
   | 1:1 বা 1:N সম্পর্ক | 0, foreign key যথেষ্ট |
   | M:N সম্পর্ক | 1টি |
   | Multivalued attribute | প্রতিটির 1টি |
   | Weak entity | 1টি, তাতে মালিক entity-র key-ও থাকে |

   - 1:N-এ foreign key বসে **N পাশের** table-এ।

   </blockquote>
   </details>

3. **Which of the following is an appropriate description of the mapping between the relational model and relational database as its implementations?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 114 (ET: N/A)]*  
   a) A domain is mapped to a character type or a character string type.  
   b) A relation is mapped to a table  
   c) Attributes and columns are ordered from left to right  
   d) Neither tuples nor rows have duplicates

   answer: b — A relation is mapped to a table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A relation is mapped to a table।** তত্ত্বে যাকে relation বলে, আসল database-এ সেটিই table হিসেবে তৈরি হয়।

   **আগে বেসিকটা বুঝি**

   - **Relational model:** E. F. Codd-এর দেওয়া তত্ত্ব, অর্থাৎ কাগজে-কলমে data সাজানোর নিয়ম।
   - **Relational database:** সেই তত্ত্ব মেনে বানানো আসল জিনিস, যেমন MySQL বা Oracle-এর database।
   - **Mapping:** তত্ত্বের কোন জিনিসটি বাস্তবে কী হয়, তার মিল।

   | তত্ত্বে (model) | বাস্তবে (SQL database) |
   |---|---|
   | Relation | Table |
   | Tuple | Row |
   | Attribute | Column |
   | Domain (যেসব মান বসতে পারে) | Column-এর data type |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশনগুলোতে তত্ত্ব আর বাস্তব দুটির কথাই মেশানো। প্রতিটি দাবি **দুই জায়গাতেই** সত্য কি না দেখতে হবে।
   - ধাপ ২: (b) বলছে relation থেকে table। উপরের তালিকার প্রথম লাইনেই এটি আছে, তাই সঠিক।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Domain শুধু character বা string type হয় না। বয়সের জন্য integer, জন্মতারিখের জন্য date, এমন যেকোনো data type হতে পারে।
   - (c) SQL table-এ column-এর বাম থেকে ডান ক্রম আছে, কিন্তু তত্ত্বে attribute-এর কোনো ক্রম নেই। তাই কথাটি attribute-এর বেলায় মিথ্যা।
   - (d) তত্ত্বে relation একটি set, তাই একই tuple দুবার থাকে না। কিন্তু primary key বা `UNIQUE` না দিলে SQL table-এ হুবহু একই row দুবার থাকতে পারে। তাই row-এর বেলায় মিথ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Relation-এর গুণ: একই tuple দুবার নয়, tuple-এর ক্রম নেই, attribute-এর ক্রম নেই, প্রতি ঘরে একটি মান।
   - SQL table কিছু নিয়ম শিথিল করে: একই row দুবার থাকতে পারে, `NULL` থাকতে পারে, column-এর ক্রম আছে।
   - একই row একবার দেখাতে লেখা হয় `SELECT DISTINCT`।
   - Degree = column-এর সংখ্যা, cardinality = row-এর সংখ্যা।

   </blockquote>
   </details>

4. **What is the min and max number of tables required to convert an ER diagram with 2 entities and 1 relationship between them with partial participation constraints of both entities?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 934]*  
   (a) Min 1 and max 2  
   (b) Min 1 and max 3  
   (c) Min 2 and max 3  
   (d) Min 2 and max 2

   answer: c — Min 2 and max 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Min 2 and max 3।** দুটি entity-র দুটি table লাগবেই, আর সম্পর্কটির জন্য বড়জোর আরেকটি।

   **আগে বেসিকটা বুঝি**

   - **Entity** (যার তথ্য রাখি) সাধারণত একটি করে table হয়।
   - **Relationship** দুভাবে রাখা যায়: অন্য table-এর id নিজের একটি column-এ লিখে (**foreign key**), অথবা সম্পর্কটির জন্য আলাদা table বানিয়ে।
   - **Partial participation:** কেউ কেউ সম্পর্কের বাইরেও থাকতে পারে। যেমন কিছু employee-র গাড়ি নেই, আবার কিছু গাড়ি কারও নামে দেওয়া হয়নি।
   - সম্পর্কটি 1:1, 1:N না M:N, প্রশ্নে বলা নেই। তাই সব ধরন ধরে সবচেয়ে কম আর সবচেয়ে বেশি বের করতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সব মিলিয়ে একটি table করা যায়? গাড়ি ছাড়া employee-র row-তে গাড়ির ঘর ফাঁকা, আর employee ছাড়া গাড়ির row-তে employee-র ঘর ফাঁকা। তখন কোনো একটি id সব row-তে থাকে না, তাই primary key বসানো যায় না। অতএব 1 সম্ভব নয়।
   - ধাপ ২: 1:1 বা 1:N হলে দুটি table আর একটি foreign key-ই যথেষ্ট। তাই **minimum 2**।
   - ধাপ ৩: M:N হলে জোড়াগুলো রাখতে তৃতীয় table লাগে। তাই **maximum 3**।

   | ধরন (দুই পাশই partial) | Minimum table | সম্পর্ক কোথায় থাকে |
   |---|---|---|
   | 1:1 | 2 | যেকোনো একটি table-এ foreign key |
   | 1:N | 2 | N পাশের table-এ foreign key |
   | M:N | 3 | নিজের আলাদা table-এ |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) আর (b)-তে min 1 বলা। এক table-এ মেলানো যায় 1:1 সম্পর্কে **total participation** (সবাই সম্পর্কে আছে) থাকলে; এখানে দুই পাশই partial।
   - (d) Max 2 হলে M:N সম্পর্ক রাখা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1:1, দুই পাশ total: 1টি table যথেষ্ট। এক পাশ total হলেও প্রচলিত নিয়মে 1টি ধরা হয়।
   - 1:N: 2টি table।
   - M:N: 3টি table, participation যা-ই হোক।
   - Table মেলানো যাবে কি না বুঝতে দেখুন, এমন কোনো key আছে কি যা কোনো row-তে `NULL` হয় না।

   </blockquote>
   </details>

5. **Consider an Entity-relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater that the cardinality of E2. Which of the following is true about R?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 90 (ET: N/A)]*  
   a. Every entity in E1 is associated with exactly one entity in E2  
   b. Some entity in E1 is associated with more than one entity in E2  
   c. Every entity in E2 is associated with exactly one entity in E1  
   d. Every entity in E2 is associated with at most one entity in E1

   answer: a — Every entity in E1 is associated with exactly one entity in E2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Every entity in E1 is associated with exactly one entity in E2।** E1-এর প্রত্যেকের একজন সঙ্গী থাকতেই হবে, আবার একজনের বেশি থাকতে পারবে না।

   **প্রশ্নে একটি কথা বাদ পড়েছে:** মূল প্রশ্নে (GATE CS 2018) বলা আছে R হলো E1 থেকে E2-তে **many-to-one**। এই শর্ত ছাড়া (a) নিশ্চিতভাবে বলা যায় না। তাই শর্তটি ধরেই সমাধান করা হলো।

   **আগে বেসিকটা বুঝি**

   - **Entity set:** একই ধরনের জিনিসের দল। ধরুন E1 = সব student, E2 = সব department।
   - **Many-to-one (E1 থেকে E2):** অনেক student এক department-এ থাকতে পারে, কিন্তু একজন student-এর department **সর্বোচ্চ একটি**।
   - **Total participation:** দলের কেউ বাদ নেই, প্রত্যেকে সম্পর্কে আছে। অর্থাৎ প্রত্যেকের সঙ্গী **কমপক্ষে একটি**।
   - **Cardinality of E1:** E1-এ কয়টি entity আছে, সেই সংখ্যা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Many-to-one থেকে পাই, প্রত্যেক student-এর department ≤ 1।
   - ধাপ ২: E1-এর total participation থেকে পাই, department ≥ 1।
   - ধাপ ৩: দুটি একসঙ্গে মানলে ঠিক **1টি**। এটিই অপশন (a)।
   - ধাপ ৪: E1 বড় হওয়ার মানে কী? 4 জন student আর 3টি department হলে প্রত্যেককে বসাতে গিয়ে অন্তত একটি department-এ দুজন পড়বেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) একজন student-এর একাধিক department হলে many-to-one আর থাকে না।
   - (c) ধাপ ৪ অনুযায়ী কোনো department-এ একাধিক student আছে, তাই সবার "ঠিক একজন" নয়।
   - (d) একই কারণে "সর্বোচ্চ একজন"-ও ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - At most one + at least one = **exactly one**।
   - "At most" ঠিক করে cardinality ratio (1:1, 1:N, M:N); "at least" ঠিক করে participation।
   - Total participation আঁকা হয় double line দিয়ে, partial হয় single line দিয়ে।
   - Many-to-one-কে E1 থেকে E2-র একটি function ভাবা যায়: E1-এর প্রত্যেকের একটিই ফল।

   </blockquote>
   </details>

6. **Consider an Entity-relationship (ER) model where R is defined as a many-to-one relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater than the cardinality of E2, which of the following is true about R?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 184 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 947], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 994]*  
   a) Every entity in E1 is associated with exactly one entity in E2  
   b) Some entity in E1 is associated with more than one entity in E2  
   c) Every entity in E2 is associated with exactly one entity in E1  
   d) Every entity in E2 is associated with at most one entity on E1

   answer: a — Every entity in E1 is associated with exactly one entity in E2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Every entity in E1 is associated with exactly one entity in E2।** Many-to-one বলে "একটির বেশি নয়", total participation বলে "একটি লাগবেই"; দুটি মিলিয়ে ঠিক একটি।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে তিনটি তথ্য আছে। ধরুন E1 = credit card, E2 = customer।

   - **Many-to-one (E1 থেকে E2):** অনেক card একই customer-এর হতে পারে, কিন্তু একটি card-এর মালিক সর্বোচ্চ একজন।
   - **Total participation:** কোনো card মালিক ছাড়া নেই, কোনো customer card ছাড়া নেই।
   - **E1-এর cardinality বেশি:** card-এর সংখ্যা customer-এর সংখ্যার চেয়ে বেশি।

   ![E1-এর a1, a2, a3, a4 থেকে E2-এর b1, b2, b3-তে তীর; a1 ও a2 দুটিই b1-এ গেছে](images/database-many-to-one-total-mapping-0192.svg)
   *বাম পাশে দেখুন: প্রতিটি a থেকে ঠিক একটি তীর বের হয়েছে। লাল তীর দুটি একই b1-এ গেছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Many-to-one, তাই প্রতিটি a থেকে তীর ≤ 1।
   - ধাপ ২: E1 total, তাই প্রতিটি a থেকে তীর ≥ 1।
   - ধাপ ৩: অতএব প্রতিটি a থেকে তীর ঠিক **1টি**। উত্তর (a)।
   - ধাপ ৪: তীর মোট 4টি, কিন্তু b আছে 3টি। তাই কোনো না কোনো b-তে একাধিক তীর আসবেই। এটি দিয়ে (c) ও (d) বাদ যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) একটি a থেকে দুটি তীর বের হলে সেটি many-to-one থাকে না।
   - (c) ছবির b1-এ দুটি তীর এসেছে, তাই "প্রত্যেক b-র ঠিক একটি" মিথ্যা।
   - (d) b1-ই দেখায় "সর্বোচ্চ একটি"-ও মিথ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   - দিক খেয়াল করুন: many-to-one E1 থেকে E2 মানে **E1 হলো many পাশ**।
   - Many পাশের প্রত্যেকের সঙ্গী সর্বোচ্চ 1টি; one পাশের একজনের সঙ্গী অনেক হতে পারে।
   - Total participation = double line = কমপক্ষে 1টি।
   - Table বানালে foreign key বসবে many পাশে (E1), আর total বলে সেটি `NOT NULL` হবে।
   - Silberschatz-এর বইয়ের ER diagram-এ তীরের মাথা **one** পাশের দিকে থাকে।

   </blockquote>
   </details>

7. **A relationship is given below in an ER diagram How many tables can be created (preferred) from below diagram?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)]*
   ```
   +------------+               +-----------+
   | instructor |               |  student  |
   +------------+               +-----------+
   | ID         |  /---------\  | ID        |
   | name       |--< advisor >--| name      |
   | salary     |  \---------/  | tot_cred  |
   +------------+               +-----------+
   ```
   a) No definite numbers  
   b) Two  
   c) Three  
   d) Two or Three

   answer: b — Two  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Two।** প্রতি student-এর advisor একজন, তাই advisor-এর ID student-এর table-এই লিখে রাখা যায়; আলাদা তৃতীয় table লাগে না।

   **আগে বেসিকটা বুঝি**

   Diagram-এ তিনটি জিনিস আছে:

   - `instructor`: একটি **entity** (যার তথ্য রাখি), তার তথ্য `ID`, `name`, `salary`।
   - `student`: আরেকটি entity, তার তথ্য `ID`, `name`, `tot_cred` (মোট credit)।
   - `advisor`: এই দুটির মধ্যে **relationship**, অর্থাৎ কোন instructor কোন student-এর পরামর্শক।

   "Preferred" মানে যে নকশাটি বেশি পছন্দের: অপ্রয়োজনীয় table নেই, আবার তথ্যও হারায় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: দুটি entity থেকে দুটি table হবেই: `instructor` আর `student`।
   - ধাপ ২: সম্পর্কের ধরন দেখি। ছাপানো diagram-এ এটি স্পষ্ট করে লেখা নেই। Silberschatz-এর *Database System Concepts* বইয়ের পরিচিত উদাহরণে তীরের চিহ্ন থাকে, আর তাতে এক instructor অনেক student-এর advisor, কিন্তু এক student-এর advisor সর্বোচ্চ একজন। অর্থাৎ one-to-many।
   - ধাপ ৩: প্রতি student-এর advisor একজন বলে `student` table-এ একটি বাড়তি column দিলেই সম্পর্কটি ধরা পড়ে:

   ```sql
   instructor(ID, name, salary)
   student(ID, name, tot_cred, i_ID)   -- i_ID = advisor-এর ID
   ```

   - ধাপ ৪: `i_ID` একটি **foreign key**, মানে এটি `instructor` table-এর `ID`-কে দেখায়। মোট table **2টি**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) সম্পর্কের ধরন জানা থাকলে table-এর সংখ্যাও নির্দিষ্ট হয়ে যায়।
   - (c) Three হয় `advisor(s_ID, i_ID)` নামে আলাদা table রাখলে। সেটি করা যায়, তবে এখানে বাড়তি (redundant), তাই preferred নয়। সম্পর্ক many-to-many হলে অবশ্য তিনটিই লাগত।
   - (d) "Preferred" বললে একটি নকশাই বোঝায়, দুটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1:1 সম্পর্কে 2টি table, foreign key যেকোনো পাশে।
   - 1:N সম্পর্কে 2টি table, foreign key **N পাশে**।
   - M:N সম্পর্কে 3টি table।
   - Foreign key ভুল পাশে দিলে (`instructor`-এ `student_ID`) এক instructor-এর একজনের বেশি student রাখা যেত না।

   </blockquote>
   </details>

8. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 149 (ET: DU)]*  
   a) Two  
   b) Three  
   c) Two or Three  
   d) No definite numbers

   answer: a — Two  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Two।** দুটি entity-র দুটি table, আর তাদের সম্পর্কটি একটি বাড়তি column হয়ে তার একটির ভেতরে ঢুকে যায়।

   **প্রশ্নের ছবিটি এখানে নেই।** একই বছরের একই প্রশ্নে ছবিটি ছিল `instructor`, `advisor`, `student`-এর, তাই সেটি ধরেই ব্যাখ্যা করা হলো।

   **আগে বেসিকটা বুঝি**

   ER diagram হলো database-এর নকশা। এটি থেকে table বানানোর সময় তিনটি প্রশ্ন করতে হয়:

   - **Entity কয়টি?** যার তথ্য রাখি সেটি entity। এখানে `instructor` আর `student`, তাই 2টি।
   - **সম্পর্কটি কী?** `advisor`: কোন instructor কোন student-কে পরামর্শ দেন।
   - **এক পাশে সর্বোচ্চ কয়জন?** এক student-এর advisor একজন, কিন্তু এক instructor-এর student অনেক। একে বলে **one-to-many**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতি entity-র একটি table: মোট 2টি।
   - ধাপ ২: সম্পর্কটি আলাদা table-এ রাখলে এমন হতো:

   | s_ID | i_ID |
   |---|---|
   | S1 | I1 |
   | S2 | I1 |

   - ধাপ ৩: এখানে প্রতিটি student একবারই এসেছে, `student` table-এও সে একবারই আছে। তাহলে `i_ID` column-টি সরাসরি `student` table-এ বসালেই হয়। এই ছোট table-টি অপ্রয়োজনীয় (redundant)।
   - ধাপ ৪: সেটি বাদ দিলে থাকে **2টি** table।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Three লাগত many-to-many হলে, যেমন এক student-এর অনেক advisor থাকলে। তখন ধাপ ৩-এর কৌশল খাটে না।
   - (c) Preferred নকশা একটিই, তাই "দুই বা তিন" বলা যায় না।
   - (d) সম্পর্কের ধরন জানলে সংখ্যা নির্দিষ্ট।

   **পরীক্ষার জন্য মনে রাখুন**

   - আগে entity গুনুন, তারপর **শুধু M:N** সম্পর্কের জন্য একটি করে যোগ করুন।
   - 1:N-এ "one" পাশের key যায় "many" পাশের table-এ, foreign key হয়ে।
   - সম্পর্কের table-এর key যদি many পাশের key-র সমান হয়, সেই table বাদ দেওয়া যায়।

   </blockquote>
   </details>

9. **Consider the following relation. Which is the composite attribute in the "employee" relation?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 954]*
   ```
   +--------------+

   | Employee     |
   +--------------+

   | ID           |
   | name         |
   |   first_name |
   |   last_name  |
   | address      |
   |   city       |
   |   zip        |
   | birth_date   |
   | age()        |
   +--------------+
   ```

   (a) age, ID  
   (b) age, birth_date  
   (c) name, address  
   (d) name, age

   answer: c — name, address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) name, address।** এই দুটি attribute-এর ভেতরেই আরও ছোট ছোট অংশ আছে।

   **আগে বেসিকটা বুঝি**

   **Attribute** মানে কোনো কিছুর একটি তথ্য, যেমন employee-র `ID` বা `name`। সব attribute এক রকম নয়:

   - **Simple:** আর ভাগ করা যায় না, যেমন `ID`।
   - **Composite:** কয়েকটি ছোট অংশ মিলে তৈরি, এবং অংশগুলোর নিজের মানে আছে। "Composite" মানেই মিলিয়ে তৈরি।
   - **Derived:** লিখে রাখতে হয় না, অন্য তথ্য থেকে হিসাব করা যায়।

   প্রশ্নের বাক্সে একটি ইঙ্গিত আছে: যে নামগুলো একটু **ডানে সরানো** (indent করা), সেগুলো ঠিক উপরের নামটির অংশ।

   **এবার প্রশ্নটা সমাধান করি**

   ![employee-র attribute: name ভেঙে first_name ও last_name, address ভেঙে city ও zip; ID, birth_date ও age ভাঙে না](images/database-composite-name-address-0195.svg)
   *সবুজ দুটি দেখুন: শুধু এদের নিচেই শাখা আছে।*

   - ধাপ ১: `name`-এর নিচে ডানে সরানো আছে `first_name`, `last_name`। তাই `name` composite।
   - ধাপ ২: `address`-এর নিচে আছে `city`, `zip`। তাই `address`-ও composite।
   - ধাপ ৩: `ID`, `birth_date`, `age()`-এর নিচে কিছু নেই।
   - ধাপ ৪: উত্তর **name, address**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `ID` simple। `age()`-এর পাশের `()` বোঝায় এটি হিসাব করে বের করা হয়, অর্থাৎ derived।
   - (b) `age` derived, `birth_date` simple।
   - (d) `name` ঠিক আছে, কিন্তু `age` composite নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | উদাহরণ | ER diagram-এ চিহ্ন |
   |---|---|---|
   | Simple | `ID` | সাধারণ ellipse |
   | Composite | `name`, `address` | ellipse থেকে আরও ellipse |
   | Multivalued | একাধিক phone | double ellipse |
   | Derived | `age` | dashed ellipse |

   - Composite আর multivalued গুলিয়ে ফেলবেন না: composite = একটি মানের অনেক **অংশ**, multivalued = অনেকগুলো **মান**।
   - Table বানানোর সময় composite attribute-এর ছোট অংশগুলোই column হয়: `first_name`, `last_name`, `city`, `zip`।

   </blockquote>
   </details>

10. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 184 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 956], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 967], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 990], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 996]*
   ```
   +------------+               +------------+
   | instructor |               |   student  |
   +------------+   +---------+ +------------+
   | ID         |<--| advisor | | ID         |
   | name       |   +---------+ | name       |
   | salary     |               | tot_cred   |
   +------------+               +------------+
   ```
   a) One  
   b) Two  
   c) Three  
   d) No definite numbers

   answer: b — Two  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Two।** তীরটি বলছে প্রতি student-এর advisor সর্বোচ্চ একজন, তাই advisor-এর ID `student` table-এর একটি column হয়ে যায়; table লাগে মাত্র দুটি।

   **আগে বেসিকটা বুঝি**

   Diagram-টি পড়ার নিয়ম:

   - `instructor` ও `student` হলো **entity**, অর্থাৎ যাদের তথ্য রাখা হবে। ভেতরে তাদের attribute লেখা।
   - মাঝের `advisor` হলো তাদের **relationship**।
   - `advisor` থেকে `instructor`-এর দিকে **তীরের মাথা** আছে, `student`-এর দিকে নেই। এই notation-এ তীরের মাথা মানে "এই পাশে সর্বোচ্চ একজন"। তাই এক student-এর instructor একজন, কিন্তু এক instructor-এর student অনেক।

   **এবার প্রশ্নটা সমাধান করি**

   ![উপরে ER diagram, নিচে দুটি table; student table-এর বাড়তি i_ID column instructor-এর ID-কে দেখায়](images/database-advisor-two-tables-0196.svg)
   *সবুজ `i_ID` column-টি দেখুন: পুরো advisor সম্পর্কটি এখানেই ধরা আছে।*

   - ধাপ ১: দুটি entity থেকে `instructor(ID, name, salary)` ও `student(ID, name, tot_cred)`।
   - ধাপ ২: প্রতি student-এর advisor একজন, তাই `student`-এ একটি `i_ID` ঘরই যথেষ্ট।
   - ধাপ ৩: ছবিতে S1 আর S2 দুজনেরই `i_ID = I1`, মানে দুজনের advisor Rahman। সম্পর্কটি পুরোপুরি রাখা গেল।
   - ধাপ ৪: মোট **2টি** table।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) এক table-এ রাখলে একই instructor-এর নাম আর salary প্রতিটি student-এর row-তে বারবার লিখতে হতো।
   - (c) Three হয় `advisor(s_ID, i_ID)` আলাদা রাখলে। এখানে সেটি বাড়তি, তাই preferred নয়।
   - (d) তীর থেকেই সম্পর্কের ধরন জানা যাচ্ছে, তাই সংখ্যা নির্দিষ্ট।

   **পরীক্ষার জন্য মনে রাখুন**

   - তীরের মাথা = **one** পাশ। মাথা ছাড়া দাগ = **many** পাশ।
   - Foreign key বসে many পাশে; এখানে `student`-এ।
   - দুই দিকেই মাথা = 1:1 (2টি table); কোনো দিকেই মাথা নেই = M:N (3টি table)।
   - কোনো student-এর advisor না থাকলে তার `i_ID` হবে `NULL`।

   </blockquote>
   </details>

11. **Assume that in a table named "student", cgpa is calculated using the GPA of all courses. What kind of attribute is cgpa?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 985]*  
   (a) Multivalued  
   (b) Derived  
   (c) Output is always single side  
   (d) Composite

   answer: b — Derived  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Derived।** cgpa কেউ আলাদা করে ঠিক করে দেয় না; সব course-এর GPA থেকে হিসাব করে বের হয়।

   **আগে বেসিকটা বুঝি**

   **Attribute** হলো কোনো কিছুর একটি তথ্য, যেমন student-এর `name`। তথ্য দুভাবে পাওয়া যায়:

   - **Stored attribute:** যা সরাসরি লিখে রাখতে হয়, যেমন জন্মতারিখ।
   - **Derived attribute:** যা লিখে রাখা অন্য তথ্য থেকে হিসাব করা যায়, যেমন জন্মতারিখ থেকে বয়স। "Derive" মানে কোনো কিছু থেকে বের করে আনা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল শব্দ "**calculated** using the GPA of all courses"।
   - ধাপ ২: ধরুন একজনের তিন course-এর GPA 4.00, 3.50 ও 3.00, সব course-এর credit সমান। তাহলে cgpa = (4.00 + 3.50 + 3.00) ÷ 3 = 3.50।
   - ধাপ ৩: একটি course-এর GPA বদলালে cgpa-ও বদলে যাবে। অর্থাৎ cgpa নিজে স্বাধীন নয়, অন্যের উপর নির্ভরশীল।
   - ধাপ ৪: তাই এটি **Derived** attribute।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Multivalued মানে একজনের অনেকগুলো মান, যেমন তিনটি phone number। GPA অনেকগুলো, কিন্তু cgpa একটিই; এখানে অনেকে ভুল করেন।
   - (c) "Output is always single side" কোনো attribute-এর ধরন নয়।
   - (d) Composite মানে ছোট অংশে ভাঙা যায়, যেমন নামের first ও last। 3.50-কে এভাবে ভাঙা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে "calculated", "computed" বা "obtained from" থাকলে উত্তর সাধারণত **derived**।
   - ER diagram-এ derived attribute আঁকা হয় **dashed ellipse** দিয়ে।
   - পরিচিত উদাহরণ: date of birth থেকে age, price × quantity থেকে total।
   - Derived মান সাধারণত জমা রাখা হয় না, দরকারে হিসাব করা হয়। এতে পুরোনো মান থেকে যাওয়ার ভয় থাকে না।

   </blockquote>
   </details>

12. **Which is the composite attribute in the "employee" relation?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 986]*
   ```text
   employee
     ID
     name
       first_name
       last_name
     address
       city
       zip
     birth_date
     age
   ```

   (a) age, ID  
   (b) birth_date  
   (c) name, address  
   (d) name, age

   answer: c — name, address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) name, address।** তালিকায় শুধু এই দুটির নিচেই ছোট ছোট অংশ লেখা আছে।

   **আগে বেসিকটা বুঝি**

   **Composite attribute** হলো এমন তথ্য, যাকে অর্থপূর্ণ ছোট অংশে ভাগ করা যায়। পুরো ঠিকানার কথা ভাবুন: "Dhaka, 1207" আসলে দুটি তথ্য, একটি শহর আর একটি zip। যা আর ভাগ করা যায় না, তা **simple attribute**।

   ভাগ করে রাখলে লাভ কী? শুধু Dhaka-র employee খুঁজতে চাইলে `city` দিয়ে সরাসরি খোঁজা যায়; পুরো ঠিকানার ভেতরে হাতড়াতে হয় না।

   **এবার প্রশ্নটা সমাধান করি**

   তালিকাটি উপর থেকে নিচে পড়ি। ডানে সরানো নাম মানে উপরের নামের অংশ।

   | Attribute | নিচে অংশ আছে? | ধরন |
   |---|---|---|
   | `ID` | না | simple |
   | `name` | `first_name`, `last_name` | **composite** |
   | `address` | `city`, `zip` | **composite** |
   | `birth_date` | না | simple |
   | `age` | না | derived (জন্মতারিখ থেকে হিসাব) |

   দুটি composite পাওয়া গেল: **name** ও **address**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `age` আর `ID` কোনোটির নিচেই অংশ নেই।
   - (b) `birth_date`-কে দিন, মাস, বছরে ভাগ করা যায় বলে মনে হতে পারে। কিন্তু তালিকায় তা ভাগ করা নেই, আর database-এ এটি সাধারণত একটিমাত্র `DATE` মান।
   - (d) `name` ঠিক, `age` নয়। জোড়ার একটি ভুল হলে পুরো অপশনই ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - Composite = অংশে ভাঙা যায়; **multivalued** = একসঙ্গে অনেক মান; **derived** = হিসাব করা মান।
   - এক attribute একই সঙ্গে composite ও multivalued হতে পারে, যেমন একজনের দুটি address।
   - **Composite attribute** আর **composite key** আলাদা: composite key মানে একাধিক column মিলে একটি key।
   - ER diagram-এ composite attribute-এর ellipse থেকে আরও ছোট ellipse বের হয়।

   </blockquote>
   </details>

13. **Assume that in a table named “student” the cgpa is calculated using the all course’s gpa. What kind of attribute cgpa is?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 953]*  
   a) Multivalued  
   b) Derived  
   c) Simple  
   d) Composite

   answer: b — Derived  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Derived।** cgpa আসে অন্য তথ্য, অর্থাৎ সব course-এর gpa থেকে হিসাব হয়ে।

   **আগে বেসিকটা বুঝি**

   Table-এর প্রতিটি তথ্যকে বলে **attribute**। একটি attribute চিনতে তিনটি প্রশ্ন করা যায়:

   - মানটি কি অন্য তথ্য থেকে **হিসাব** করা যায়? হ্যাঁ হলে **derived**, না হলে **stored**।
   - মানটি কি **ছোট অংশে** ভাঙা যায়? হ্যাঁ হলে **composite**, না হলে **simple**।
   - একজনের কি **একাধিক মান** থাকতে পারে? হ্যাঁ হলে **multivalued**, না হলে **single-valued**।

   **এবার প্রশ্নটা সমাধান করি**

   cgpa-কে তিনটি প্রশ্নই করি:

   - ধাপ ১: হিসাব করা যায়? হ্যাঁ, প্রশ্নেই লেখা "calculated using the all course's gpa"। তাই derived।
   - ধাপ ২: অংশে ভাঙা যায়? না।
   - ধাপ ৩: একজনের একাধিক cgpa? না, একটিই।
   - ধাপ ৪: প্রশ্নটি জোর দিয়েছে মানটি **কীভাবে এসেছে** তার উপর, তাই উত্তর **Derived**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Multivalued হলে এক student-এর অনেকগুলো cgpa থাকত।
   - (c) cgpa ভাঙা যায় না, সে হিসেবে simple বলাও চলে। কিন্তু প্রশ্নে যে তথ্যটি দেওয়া (হিসাব করে পাওয়া), তা সবচেয়ে ঠিকভাবে বোঝায় derived।
   - (d) Composite হতে হলে `name`-এর মতো ছোট অংশ লাগত।

   **পরীক্ষার জন্য মনে রাখুন**

   | Attribute | উদাহরণ | ER diagram-এ চিহ্ন |
   |---|---|---|
   | Derived | age, cgpa | dashed ellipse |
   | Multivalued | phone number | double ellipse |
   | Composite | name, address | ellipse-এর সঙ্গে ছোট ellipse |
   | Key | student ID | নামের নিচে দাগ |

   - যেখান থেকে হিসাব হয় (এখানে course-এর gpa), সেটি **stored attribute**।
   - এক attribute একসঙ্গে একাধিক ধরনের হতে পারে; প্রশ্নের ইঙ্গিত দেখে বাছুন।

   </blockquote>
   </details>

14. **In an Entity-Relationship diagram many-to-many relationship corresponds to a -- in actual database.** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 258 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 366], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1050]*  
   A) Table  
   B) field  
   C) row  
   D) primary key

   answer: A — Table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Table।** দুই দিকেই "অনেক" হলে সম্পর্কটি কোনো একটি ঘরে ধরে না, তাই তার জন্য আলাদা একটি table বানাতে হয়।

   **আগে বেসিকটা বুঝি**

   **Many-to-many** (M:N) সম্পর্কে দুই পাশের একজন অন্য পাশের অনেকের সঙ্গে যুক্ত হতে পারে। যেমন:

   - একজন student অনেক course নিতে পারে।
   - একটি course-এ অনেক student থাকতে পারে।

   এখন এই তথ্য কোথায় লিখবেন? `Student` table-এ `course_id` column দিলে এক student-এর একটি course-ই লেখা যায়। `Course` table-এ `student_id` দিলে এক course-এ একজন student। কোনোটিতেই কাজ হয় না, কারণ table-এর এক ঘরে একটি মানই থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সমাধান হলো জোড়াগুলো আলাদা করে লেখা: "কে, কোন course"।
   - ধাপ ২: প্রতিটি জোড়ার জন্য একটি row। সব জোড়া মিলে একটি নতুন table, যেমন `Enrollment`।

   ![Student ও Course-এর মাঝে নতুন Enrollment table; এর তিনটি row-তে (1,C1), (1,C2), (2,C1) জোড়া](images/database-junction-enrollment-0200.svg)
   *মাঝের সবুজ table-টি দেখুন: Rina-র দুটি course দুটি আলাদা row-তে।*

   - ধাপ ৩: তাই ER diagram-এর M:N সম্পর্ক আসল database-এ হয় একটি **table**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Field মানে একটি column। উপরে দেখলাম, একটি column-এ M:N ধরে না। 1:N হলে একটি foreign key field-ই যথেষ্ট হতো।
   - (C) Row-তে থাকে সম্পর্কের একটিমাত্র জোড়া, পুরো সম্পর্ক নয়।
   - (D) Primary key শুধু row চেনায়, সম্পর্ক জমা রাখে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - এই মাঝের table-এর নাম **junction table**; bridge, join বা associative table-ও বলে।
   - এতে দুটি foreign key থাকে, আর সাধারণত দুটি মিলেই primary key: `(student_id, course_id)`।
   - সম্পর্কের নিজের তথ্য, যেমন grade বা ভর্তির তারিখ, এই table-এই রাখা হয়।
   - একটি M:N আসলে দুটি 1:N-এ ভেঙে যায়।
   - Entity হয় table, attribute হয় column, একজন entity হয় একটি row।

   </blockquote>
   </details>

## Relational Model & Terminology (13)

1. **What is the degree of relation?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** a degree of relationship represents the number of entity types that are associated with a relationship.

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: একটি relationship-এর সঙ্গে যতগুলো entity type যুক্ত, সেই সংখ্যাই তার degree।** এটি দেওয়া উত্তরের কথা। তবে প্রশ্নে লেখা "relation", আর relation (table)-এর degree হলো তার **attribute বা column-এর সংখ্যা**। দুটি আলাদা ধারণা, তাই দুটিই জেনে রাখুন।

   **আগে বেসিকটা বুঝি**

   নাম দুটি প্রায় এক, কিন্তু জিনিস আলাদা:

   - **Relation** = table। এটি relational model-এর শব্দ।
   - **Relationship** = দুটি বা তার বেশি জিনিসের সম্পর্ক। এটি ER diagram-এর শব্দ, যেমন Student *enrolls in* Course।
   - **Entity type** = যে ধরনের জিনিসের তথ্য রাখি, যেমন Student বা Course।

   "Degree" দুই জায়গাতেই একটি সংখ্যা, শুধু গোনার জিনিস আলাদা।

   **এবার প্রশ্নটা সমাধান করি**

   **Relationship ধরলে** (দেওয়া উত্তর) entity type গুনি:

   | নাম | Degree | উদাহরণ |
   |---|---|---|
   | Unary (recursive) | 1 | Employee আরেক Employee-কে পরিচালনা করে |
   | Binary | 2 | Student course নেয় |
   | Ternary | 3 | Supplier একটি Project-এ Part দেয় |

   Unary-তে মানুষ দুজন, কিন্তু দুজনই Employee, অর্থাৎ entity type একটিই। তাই degree 1।

   **Relation ধরলে** column গুনি: `Student(id, name, dept)`-এ column তিনটি, তাই degree 3। Row 10টি হোক বা 10,000টি, degree বদলায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নের শব্দটি খেয়াল করুন: relati**on** হলে column গুনুন, relati**onship** হলে entity type গুনুন।
   - Relation-এর **cardinality** = row-এর সংখ্যা।
   - Relationship-এর **cardinality ratio** = 1:1, 1:N বা M:N।
   - Binary relationship সবচেয়ে বেশি দেখা যায়।
   - লিখিত পরীক্ষায় শুধু "degree of a relation" এলে column-এর সংখ্যা লিখে পাশে relationship-এর কথাও উল্লেখ করা নিরাপদ।

   </blockquote>
   </details>

2. **What is the degree of a relation?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: একটি relation-এ যতগুলো attribute (column) আছে, সেই সংখ্যাই তার degree।** Row কয়টি, তাতে degree-র কিছু আসে যায় না।

   **আগে বেসিকটা বুঝি**

   Relational model হলো table দিয়ে data রাখার তত্ত্ব। এতে চেনা জিনিসগুলোর আলাদা নাম আছে:

   - **Relation** = table
   - **Attribute** = column, অর্থাৎ এক ধরনের তথ্য, যেমন `name`
   - **Tuple** = row, অর্থাৎ একজনের সব তথ্য

   একটি table-এর দুটি মাপ: পাশাপাশি কত চওড়া, আর উপর-নিচে কত লম্বা। চওড়ার মাপ **degree**, লম্বার মাপ **cardinality**।

   **এবার প্রশ্নটা সমাধান করি**

   ![Student table: id, name, dept তিনটি column তাই degree 3; চারটি row তাই cardinality 4](images/database-degree-and-cardinality-0202.svg)
   *নীল তীর পাশাপাশি column গোনে (degree), সবুজ তীর উপর-নিচে row গোনে (cardinality)।*

   - ধাপ ১: column গুনি: `id`, `name`, `dept`। মোট 3টি, তাই **degree = 3**।
   - ধাপ ২: row গুনি: 4টি, তাই cardinality = 4। উপরের নামের সারিটি গোনা হয় না, কারণ সেটি data নয়।
   - ধাপ ৩: নতুন একজন student যোগ হলে cardinality হবে 5, কিন্তু degree থাকবে 3। `phone` নামে নতুন column দিলে তবেই degree হবে 4।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Degree** = column-এর সংখ্যা; **cardinality** = row-এর সংখ্যা। MCQ-তে এ দুটি উল্টে দেওয়া হয়।
   - Data ঢোকালে বা মুছলে cardinality বদলায়; degree বদলায় table-এর গঠন বদলালে।
   - R-এর degree m ও row p, S-এর degree n ও row q হলে Cartesian product `R × S`-এর degree = m + n, cardinality = p × q।
   - ER diagram-এর **relationship**-এর degree আলাদা জিনিস: কয়টি entity type যুক্ত (unary 1, binary 2, ternary 3)।

   </blockquote>
   </details>

3. **Which one of the following is true for a tuple in a database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 116 (ET: N/A)]*  
   a) A tuple in a database represents a column  
   b) A tuple in a database represents database schema.  
   c) A tuple in a database represents a Record  
   d) A tuple in a database represents a Database topology

   answer: c — A tuple in a database represents a Record  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) A tuple in a database represents a Record।** Tuple হলো table-এর একটি row, আর একটি row-তে থাকে একজনের পুরো তথ্য, অর্থাৎ একটি record।

   **আগে বেসিকটা বুঝি**

   একই জিনিসের তিন রকম নাম চালু আছে, কারণ তিন দল মানুষ তিন ভাষায় কথা বলে:

   | তত্ত্বের ভাষা | Table-এর ভাষা | File-এর ভাষা |
   |---|---|---|
   | Relation | Table | File |
   | **Tuple** | **Row** | **Record** |
   | Attribute | Column | Field |

   তালিকাটি পাশাপাশি পড়ুন: প্রতিটি লাইনের তিনটি শব্দ একই জিনিস বোঝায়।

   **এবার প্রশ্নটা সমাধান করি**

   | id | name | city |
   |---|---|---|
   | 1 | Rina | Dhaka |
   | 2 | Karim | Khulna |

   - ধাপ ১: `(1, Rina, Dhaka)` একটি পুরো row। এটিই একটি **tuple**।
   - ধাপ ২: এতে Rina-র সব তথ্য একসঙ্গে আছে। একজনের সব তথ্য একসঙ্গে থাকলে তাকে বলে **record**।
   - ধাপ ৩: তাই tuple = row = record।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Column হলো attribute। উপরের `city`-র নিচে `Dhaka, Khulna` একটি column; এটি কোনো একজনের তথ্য নয়।
   - (b) Schema হলো table-এর নকশা: কী কী column, কোনটির data type কী। Tuple হলো সেই নকশায় বসানো আসল data।
   - (d) Topology শব্দটি network-এর গঠন বোঝাতে লাগে (star, bus)। Tuple-এর সঙ্গে সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Cardinality = tuple-এর সংখ্যা; degree = attribute-এর সংখ্যা।
   - তত্ত্ব অনুযায়ী relation-এ একই tuple দুবার থাকে না, আর tuple-এর কোনো ক্রম নেই।
   - Schema খুব কম বদলায়, tuple প্রতিদিনই বদলাতে পারে।

   </blockquote>
   </details>

4. **In a table an attribute named interest is defined as follows,** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 987]*  
   When which one is the correct format for the interest columns?  
   a) 65.2  
   b) 7.2  
   c) 19.02  
   d) 1.03

   answer: b — 7.2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 7.2।** Column-টিতে মোট 2টি digit রাখা যায়, যার 1টি থাকবে দশমিকের পরে; শুধু 7.2 এই মাপে মেলে।

   **প্রশ্নের একটি অংশ ছাপায় নেই:** "defined as follows"-এর পরে column-এর definition থাকার কথা, কিন্তু নেই। অপশন আর উত্তর মিলিয়ে দেখলে সেটি `interest numeric(2,1)` ছিল বলে ধরা যায়। নিচের সমাধান সেই ধরে।

   **আগে বেসিকটা বুঝি**

   `numeric(p, s)` হলো দশমিক সংখ্যা রাখার একটি SQL data type। ভেতরের দুটি সংখ্যার মানে:

   - **p (precision):** মোট কয়টি digit রাখা যাবে, দশমিকের আগে ও পরে মিলিয়ে।
   - **s (scale):** তার মধ্যে কয়টি দশমিকের **পরে**।

   অতএব দশমিকের আগে থাকতে পারে p − s টি digit। দশমিক বিন্দুটি গোনা হয় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `numeric(2,1)` মানে মোট 2টি digit, দশমিকের পরে 1টি।
   - ধাপ ২: দশমিকের আগে 2 − 1 = 1টি। তাই চেহারা হবে `d.d`।
   - ধাপ ৩: প্রতিটি অপশন মেলাই।

   | মান | আগে | পরে | মেলে? |
   |---|---|---|---|
   | 65.2 | 2 | 1 | না, আগে একটি digit বেশি |
   | **7.2** | 1 | 1 | **হ্যাঁ** |
   | 19.02 | 2 | 2 | না, দুই দিকেই বেশি |
   | 1.03 | 1 | 2 | না, পরে একটি digit বেশি |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 65.2 রাখতে `numeric(3,1)` লাগে। এখানে দিলে error হবে।
   - (c) 19.02 রাখতে `numeric(4,2)` লাগে।
   - (d) 1.03 হুবহু রাখতে `numeric(3,2)` লাগে। PostgreSQL-এর মতো DBMS এটিকে গোল করে 1.0 বানিয়ে রাখবে, অর্থাৎ আসল মান থাকবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - দশমিকের **আগে** digit বেশি হলে error; **পরে** বেশি হলে সাধারণত round হয়ে যায়।
   - `numeric(2,1)`-এর সবচেয়ে বড় মান 9.9; `numeric(5,2)`-এর 999.99।
   - `NUMERIC` ও `DECIMAL` হুবহু মান রাখে; `FLOAT` ও `REAL` রাখে কাছাকাছি মান। তাই টাকার হিসাবে `NUMERIC` ভালো।

   </blockquote>
   </details>

5. **Which one is an entity?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 157 (ET: N/A)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 2020 NPU PreliAna 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 998]*  
   A) Roll No.  
   B) Student  
   C) Passport No.  
   D) Department ID

   answer: B — Student  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Student।** Student একটি আস্ত জিনিস, যার তথ্য আমরা রাখি; বাকি তিনটি শুধু কারও তথ্য।

   **আগে বেসিকটা বুঝি**

   - **Entity:** বাস্তবের এমন কেউ বা কিছু, যাকে অন্যদের থেকে আলাদা করা যায় এবং যার তথ্য রাখতে চাই। মানুষ, বস্তু, জায়গা বা ঘটনা, সবই হতে পারে।
   - **Attribute:** সেই entity-র একটি গুণ বা তথ্য।

   চেনার সহজ কৌশল: নিজেকে জিজ্ঞেস করুন, "এর নিজের কি আরও তথ্য আছে?" থাকলে entity। আর "এটি কার?" প্রশ্নটি মানালে সেটি attribute।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Student-এর কি তথ্য আছে? হ্যাঁ: নাম, roll, জন্মতারিখ। তাই এটি entity।
   - ধাপ ২: Roll No. কার? Student-এর। তাই attribute।
   - ধাপ ৩: Passport No. কার? একজন মানুষের। তাই attribute।
   - ধাপ ৪: Department ID কার? Department-এর। তাই attribute।
   - ধাপ ৫: একমাত্র entity **Student**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Roll No. student-কে চেনায়, কিন্তু নিজে student নয়।
   - (C) Passport No. মানুষকে চেনায়। Passport নিজে entity হতে পারত, কিন্তু তার নম্বরটি একটি তথ্য মাত্র।
   - (D) **Department** লেখা থাকলে সেটি entity হতো। কিন্তু লেখা আছে Department **ID**, তাই attribute। এই অপশনটিই ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - নামের শেষে No., ID, Name বা Date থাকলে সাধারণত attribute।
   - ER diagram-এ entity = rectangle, attribute = ellipse, relationship = diamond।
   - একই ধরনের সব entity মিলে **entity set**; সেটিই পরে table হয়।
   - যে attribute দিয়ে entity চেনা যায়, তা **key attribute**; নামের নিচে দাগ থাকে।
   - নিজের key নেই এমন entity-কে বলে **weak entity** (double rectangle)।

   </blockquote>
   </details>

6. **Translate the following query into relational algebra.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 987]*
   ```sql
   SELECT marks FROM STUDENTS WHERE MARKS > 80
   ```

   (a) $\pi_{marks}(\sigma_{marks>80}(student))$  
   (b) $\sigma_{marks}(\pi_{marks>80}(student))$  
   (c) $\pi_{student}(\sigma_{marks>80}(student))$  
   (d) $\pi_{student}(\sigma_{marks>80}(mark))$

   answer: a — $\pi_{marks}(\sigma_{marks>80}(student))$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) $\pi_{marks}(\sigma_{marks>80}(student))$।** আগে 80-এর বেশি marks-ওয়ালা row বাছা হয়, তারপর সেখান থেকে শুধু `marks` column রাখা হয়।

   **আগে বেসিকটা বুঝি**

   **Relational algebra** হলো table নিয়ে হিসাব করার ভাষা। সাধারণ অঙ্কে সংখ্যা ঢোকে, সংখ্যা বের হয়; এখানে table ঢোকে, table বের হয়। এই প্রশ্নে দুটি চিহ্ন লাগে:

   - **σ (sigma, select):** শর্ত মেনে **row** বাছে। SQL-এর `WHERE`-এর কাজ।
   - **π (pi, project):** দরকারি **column** বাছে। SQL-এ `SELECT`-এর পরে লেখা column-তালিকার কাজ।

   চিহ্নের নিচে ছোট করে লেখা থাকে শর্ত বা column-এর নাম, আর বন্ধনীর ভেতরে থাকে table। অঙ্কের মতোই ভেতরের বন্ধনীর কাজ আগে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![student table থেকে σ দিয়ে marks > 80 এমন দুটি row, তারপর π দিয়ে শুধু marks column: 85 ও 92](images/database-select-then-project-marks-0206.svg)
   *বাম থেকে ডানে দেখুন: প্রথমে row কমেছে, তারপর column কমেছে।*

   - ধাপ ১: `WHERE MARKS > 80` একটি শর্ত, তাই $\sigma_{marks>80}(student)$।
   - ধাপ ২: `SELECT marks` একটি column-এর নাম, তাই সামনে বসে $\pi_{marks}$।
   - ধাপ ৩: জুড়ে দিলে $\pi_{marks}(\sigma_{marks>80}(student))$।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) চিহ্ন দুটি উল্টে গেছে। σ-র নিচে শর্ত লাগে, কিন্তু আছে column; π-র নিচে column লাগে, কিন্তু আছে শর্ত।
   - (c) $\pi_{student}$ লেখা, অথচ student হলো table-এর নাম, column নয়।
   - (d) এখানেও $\pi_{student}$, তার উপর table-এর জায়গায় `mark` লেখা।

   **পরীক্ষার জন্য মনে রাখুন**

   | SQL | Relational algebra |
   |---|---|
   | `WHERE` | σ (row বাছাই) |
   | `SELECT`-এর column-তালিকা | π (column বাছাই) |
   | `AS` | ρ (নাম বদল) |
   | `CROSS JOIN` | × |
   | `JOIN ... ON` | ⋈ |

   - ফাঁদ: SQL-এর `SELECT` আর relational algebra-র select (σ) এক জিনিস **নয়**।
   - π একই মান একবারই রাখে, কারণ relation-এ একই tuple দুবার থাকে না। SQL-এ এর জন্য `DISTINCT` লিখতে হয়।

   </blockquote>
   </details>

7. **Which one is not unary operator in relational algebra?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 157 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 998]*  
   A) Select  
   B) Project  
   C) Union  
   D) Renames

   answer: C — Union  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Union।** Union দুটি table মেলায়, তাই এটি unary নয়; বাকি তিনটি একটি table নিয়েই কাজ করে।

   **আগে বেসিকটা বুঝি**

   **Relational algebra** হলো table-এর উপর করা কাজগুলোর তালিকা। কাজ করতে কয়টি table লাগে, তা দিয়ে operator দুই ভাগ:

   - **Unary** ("uni" মানে এক): একটি table লাগে।
   - **Binary** ("bi" মানে দুই): দুটি table লাগে।

   অঙ্কেও এমন আছে: $\sqrt{9}$-এ একটি সংখ্যা লাগে, কিন্তু $9 + 4$-এ দুটি।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে জিজ্ঞেস করি, "কয়টি table দিতে হবে?"

   | Operator | কাজ | Table লাগে |
   |---|---|---|
   | Select (σ) | শর্ত মেনে row বাছে | 1 |
   | Project (π) | column বাছে | 1 |
   | Rename (ρ) | table বা column-এর নাম বদলায় | 1 |
   | **Union (∪)** | দুই table-এর সব row এক করে | **2** |

   প্রশ্নে "**not** unary" চাওয়া হয়েছে, তাই উত্তর **Union**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Select, যেমন $\sigma_{marks>80}(student)$: বন্ধনীতে একটিই table।
   - (B) Project, যেমন $\pi_{name}(student)$: এখানেও একটি।
   - (D) Rename, যেমন $\rho_{s}(student)$: একটি table-এর নাম বদলে `s` করা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Unary: **σ, π, ρ**। Binary: **∪, −, ×, ∩, ⋈, ÷**।
   - মৌলিক (fundamental) operator ছয়টি: σ, π, ρ, ∪, −, ×। বাকিগুলো এদের দিয়ে বানানো যায়।
   - ∪, ∩ ও − করতে দুটি table-কে **union-compatible** হতে হয়: column-এর সংখ্যা সমান এবং মিলিয়ে data type এক ধরনের।
   - Union-এ দুই table-এই থাকা একই row একবারই আসে।

   </blockquote>
   </details>

8. **The ________ operation, denoted by -, allows us to find tuples that are in one relation but are not in another.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 168 (ET: N/A)]*  
   a) Union  
   b) Set-difference  
   c) Difference  
   d) Intersection

   answer: b — Set-difference  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Set-difference।** একটি table-এ আছে কিন্তু অন্যটিতে নেই, এমন row বের করে এই operation।

   **আগে বেসিকটা বুঝি**

   - **Relation** মানে table, আর **tuple** মানে তার একটি row।
   - Relational algebra-তে একটি relation-কে **set** ধরা হয়, অর্থাৎ এমন দল যেখানে একই জিনিস দুবার থাকে না।
   - সাধারণ অঙ্কে 5 − 2 মানে 5 থেকে 2 বাদ। Set-এও তাই: `R - S` মানে R থেকে সেই row-গুলো বাদ, যেগুলো S-এও আছে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন R = যারা French শেখে {Rina, Karim, Mitu}, S = যারা German শেখে {Mitu, Jamal}।

   ![দুটি বৃত্ত R ও S; Mitu দুটিতেই, Rina ও Karim শুধু R-এ, Jamal শুধু S-এ; সবুজ অংশ R − S](images/database-set-difference-r-minus-s-0208.svg)
   *শুধু সবুজ অংশটিই `R - S`।*

   - ধাপ ১: R-এর তিনজনকে নিই: Rina, Karim, Mitu।
   - ধাপ ২: এদের মধ্যে Mitu S-এও আছে, তাই বাদ।
   - ধাপ ৩: `R - S` = {Rina, Karim}, অর্থাৎ যারা French শেখে কিন্তু German শেখে না।
   - ধাপ ৪: প্রশ্নের "in one relation but not in another" ঠিক এটিই। নাম **set-difference**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Union (∪) দুই দলের সবাইকে দেয়: Rina, Karim, Mitu, Jamal।
   - (c) Difference একই জিনিসের সংক্ষিপ্ত নাম, তাই অর্থে ভুল নয়। তবে বইয়ের পুরো নাম **set-difference**, আর সেটি অপশনে আছে। তাই (b) বেশি ঠিক।
   - (d) Intersection (∩) দেয় যারা দুই দলেই আছে: শুধু Mitu।

   **পরীক্ষার জন্য মনে রাখুন**

   - `R - S` আর `S - R` এক নয়। এখানে `S - R` = {Jamal}।
   - শর্ত: দুই relation **union-compatible**, অর্থাৎ column-এর সংখ্যা সমান ও data type মেলে।
   - SQL-এ এর নাম `EXCEPT`; Oracle-এ প্রচলিত `MINUS`।
   - Set-difference একটি মৌলিক operator। Intersection তা থেকে বানানো যায়: $R \cap S = R - (R - S)$।

   </blockquote>
   </details>

9. **Flat file database is most useful for ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 163 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1002], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 366]*  
   A) Large scale users  
   B) Banking  
   C) Small-group situation.  
   D) Chain stores

   answer: C — Small-group situation.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Small-group situation।** অল্প মানুষ আর অল্প, সরল data হলে একটি সাধারণ file-ই যথেষ্ট; বড় কাজে এটি সামলাতে পারে না।

   **আগে বেসিকটা বুঝি**

   **Flat file database** মানে সব data একটিমাত্র table বা সাধারণ file-এ রাখা, যার সঙ্গে অন্য কোনো table-এর সংযোগ নেই। যেমন একটি CSV file বা এক পাতার spreadsheet:

   ```text
   name,phone,area
   Rina,01700000001,Mirpur
   Karim,01700000002,Uttara
   ```

   প্রতিটি লাইন একজনের তথ্য। "Flat" বলার কারণ, এতে কোনো স্তর বা সম্পর্ক নেই, সব এক সমতলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সুবিধা দেখি। বানানো সহজ, খরচ কম, বিশেষ software ছাড়াই খোলা যায়।
   - ধাপ ২: অসুবিধা দেখি। একই তথ্য বারবার লিখতে হয়, একসঙ্গে অনেকে বদলাতে গেলে গোলমাল হয়, ভুল data আটকানোর নিয়ম নেই, file বড় হলে খোঁজা ধীর হয়।
   - ধাপ ৩: ২০ জনের একটি club-এ এই অসুবিধাগুলো প্রায় টেরই পাওয়া যায় না, কিন্তু সুবিধাগুলো কাজে লাগে। তাই উত্তর **Small-group situation**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) অনেক user একসঙ্গে কাজ করলে কার বদল আগে বসবে তা সামলাতে হয়, আর নিরাপত্তাও লাগে। এ কাজ DBMS-এর।
   - (B) Banking-এ account, customer, লেনদেন, সব table পরস্পর যুক্ত, আর হিসাবে ভুল চলে না। তাই relational DBMS লাগে।
   - (D) Chain store-এর অনেক শাখা, পণ্য ও বিক্রির data একসঙ্গে মেলাতে হয়। একটি file-এ তা কুলায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Flat file | Relational database |
   |---|---|---|
   | গঠন | একটি table বা file | অনেক যুক্ত table |
   | সম্পর্ক | নেই | primary key ও foreign key দিয়ে |
   | একই data বারবার | বেশি | কম |
   | কোথায় মানায় | ছোট, সরল কাজ | বড়, অনেক user-এর কাজ |

   - একই data বারবার থাকাকে বলে **redundancy**; তার এক কপি বদলালে আর অন্যটি না বদলালে হয় **inconsistency**।

   </blockquote>
   </details>

10. **What represents a row in a relational database?** *[Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 330], [Combined Bank Senior Officer (IT) 2018 CMPCT 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1030]*  
   (a) Variable  
   (b) tuple  
   (c) entity  
   (d) field

   answer: b — tuple  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) tuple।** Relational database-এর ভাষায় table-এর একটি row-এর নাম tuple।

   **আগে বেসিকটা বুঝি**

   Relational database-এ data থাকে table-এ। Table-এর দুটি দিক:

   - **Row** পাশাপাশি যায়: একজনের সব তথ্য, যেমন `(101, Rina, CSE)`।
   - **Column** উপর-নিচে যায়: সবার এক ধরনের তথ্য, যেমন সব `name`।

   এই model-এর তত্ত্বটি এসেছে অঙ্কের set theory থেকে। সেখানে কয়েকটি মান ক্রমে সাজিয়ে একসঙ্গে লিখলে তাকে **tuple** বলে। `(101, Rina, CSE)` দেখতে ঠিক তেমনই, তাই row-এর এই নাম।

   **মনে রাখার সহজ উপায়**

   Python জানলে মনে করুন, সেখানেও `(101, "Rina", "CSE")`-কে tuple বলে। গোল বন্ধনীতে পাশাপাশি লেখা মান = একটি row। আর **T**uple = **T**able-এর এক লাইন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Variable হলো programming-এ মান রাখার নাম; table-এর কোনো অংশ নয়।
   - (c) Entity হলো বাস্তবের জিনিসটি, যেমন Rina নিজে। তাঁর তথ্য table-এ বসলে যে row হয়, সেটি tuple। ভুল সবচেয়ে বেশি হয় এখানে।
   - (d) Field হলো column, যেমন `name`।

   **পরীক্ষার জন্য মনে রাখুন**

   | তত্ত্বের নাম | চলতি নাম |
   |---|---|
   | Relation | table |
   | Tuple | row, record |
   | Attribute | column, field |
   | Domain | column-এ যেসব মান চলতে পারে |

   - Tuple-এর সংখ্যা = **cardinality**; attribute-এর সংখ্যা = **degree**।

   </blockquote>
   </details>

11. **In database, a field is ________** *[BREB Assistant General Manager (IT) 2016 CMPCT 256 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1041]*  
   A) Label  
   B) Category of Information  
   C) Group of related records  
   D) Table of information

   answer: B — Category of Information  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Category of Information।** একটি field-এ সবার একই ধরনের তথ্য থাকে, যেমন শুধু নাম বা শুধু জন্মতারিখ।

   **আগে বেসিকটা বুঝি**

   একটি ফর্ম পূরণের কথা ভাবুন। ফর্মে "নাম", "জন্মতারিখ", "মোবাইল" লেখা আলাদা ঘর থাকে। প্রতিটি ঘর এক এক ধরনের তথ্যের জন্য। Database-এ এমন এক এক ধরনের ঘরই **field**, table-এ যা দেখা যায় **column** হিসেবে।

   **এবার প্রশ্নটা সমাধান করি**

   | name | birth_date | mobile |
   |---|---|---|
   | Rina | 2001-05-10 | 01700000001 |
   | Karim | 2000-11-02 | 01700000002 |

   - ধাপ ১: `name` column-এ উপর থেকে নিচে শুধু নামই আছে, কোনো তারিখ নেই।
   - ধাপ ২: অর্থাৎ এই column একটি নির্দিষ্ট **ধরনের** (category) তথ্যের জায়গা।
   - ধাপ ৩: তাই field = **Category of Information**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Label হলো field-এর পাশে দেখানো নাম বা শিরোনাম, field নিজে নয়।
   - (C) Group of related records হলো পুরো **table** বা file। উপরে দুজনের দুটি record মিলে যেমন একটি table।
   - (D) Table of information-ও পুরো table বোঝায়, তার একটি column নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   ছোট থেকে বড় ক্রমে (**data hierarchy**):

   | স্তর | কী |
   |---|---|
   | Bit | 0 বা 1 |
   | Byte | 8 bit, একটি character |
   | Field | এক ধরনের তথ্য, যেমন নাম |
   | Record | একজনের সব field একসঙ্গে |
   | File / Table | একই ধরনের সব record |
   | Database | সম্পর্কিত সব file বা table |

   - Field = column = attribute। Record = row = tuple।

   </blockquote>
   </details>

12. **What is a tuple?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. Another name for a table in an RDBMS  
   b. A row or record in a database table  
   c. An attribute attached to a record  
   d. Another name for the key linking different table in a database

   answer: b — A row or record in a database table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A row or record in a database table।** Tuple হলো table-এর একটি পুরো লাইন, যেখানে একজনের সব তথ্য থাকে।

   **আগে বেসিকটা বুঝি**

   1970 সালে E. F. Codd relational model প্রস্তাব করেন। RDBMS (relational database management system), যেমন MySQL ও Oracle, এই ধারণার উপর তৈরি। Codd-এর তত্ত্বে table-এর অংশগুলোর নিজস্ব নাম আছে। ধরুন এই STUDENT table:

   | roll | name | age |
   |---|---|---|
   | 101 | Rahim | 21 |
   | 102 | Salma | 22 |

   - পুরো table-টি একটি **relation**।
   - `roll`, `name`, `age` হলো **attribute** (column)।
   - `(101, Rahim, 21)` হলো একটি **tuple** (row)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: উপরের table-এ দুটি tuple আছে: Rahim-এর একটি, Salma-র একটি।
   - ধাপ ২: প্রতিটি tuple-এ সব column-এর একটি করে মান আছে, অর্থাৎ একজনের পুরো record।
   - ধাপ ৩: অপশনের মধ্যে "row or record" ঠিক এটিই বলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Table-এর আরেক নাম **relation**।
   - (c) Record-এর সঙ্গে জোড়া একটি গুণ, যেমন `age`, হলো **attribute**। Tuple একাধিক attribute-এর মান নিয়ে তৈরি।
   - (d) দুটি table-কে জোড়া দেয় **foreign key**।

   **পরীক্ষার জন্য মনে রাখুন**

   - Tuple = row = record।
   - Cardinality = tuple-এর সংখ্যা (উপরে 2); degree = attribute-এর সংখ্যা (উপরে 3)।
   - **Relation schema** = table-এর নাম ও column-তালিকা, যেমন `STUDENT(roll, name, age)`।
   - **Relation instance** = এই মুহূর্তে table-এ যে tuple-গুলো আছে।

   </blockquote>
   </details>

13. **Database Management system (DBMS) comprise data in tabular form with rows and column. The rows are called -------- and columns are called--------** *[SBI 2008 NPU PreliAna 330]*  
   (a) Fields/Records  
   (b) Records/Fields  
   (c) Fields/Ranges  
   (d) Records/Ranges

   answer: b — Records/Fields  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Records/Fields।** Row-তে থাকে একজনের পুরো record, আর column-এ থাকে এক ধরনের তথ্য, অর্থাৎ field।

   **আগে বেসিকটা বুঝি**

   **DBMS** (Database Management System) হলো data জমা রাখা ও খোঁজার software। এতে data থাকে table-এ, যেখানে দুটি দিক আছে:

   - **Row** = পাশাপাশি (বাম থেকে ডানে)।
   - **Column** = উপর-নিচে।

   | roll | name | dept |
   |---|---|---|
   | 1 | Rina | CSE |
   | 2 | Karim | EEE |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রথম ফাঁকা ঘর row-এর নাম। পাশাপাশি পড়লে পাই `1, Rina, CSE`, অর্থাৎ Rina-র সব তথ্য। একজনের সব তথ্য = **record**।
   - ধাপ ২: দ্বিতীয় ফাঁকা ঘর column-এর নাম। উপর-নিচে পড়লে পাই `Rina, Karim`, অর্থাৎ শুধু নাম। এক ধরনের তথ্য = **field**।
   - ধাপ ৩: প্রশ্নের ক্রম "rows, তারপর columns", তাই **Records/Fields**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শব্দ দুটি ঠিক, কিন্তু ক্রম উল্টো। তাড়াহুড়ায় এখানেই ভুল হয়।
   - (c) ও (d)-তে আছে Ranges। এটি spreadsheet-এর শব্দ, যেমন `A1:B5` ঘরগুলো। DBMS-এ column-এর নাম range নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **R**ow = **R**ecord: দুটিই R দিয়ে শুরু।
   - Row = record = tuple; column = field = attribute; table = relation।
   - কয়েকটি field মিলে একটি record, অনেক record মিলে একটি table।

   </blockquote>
   </details>

## Data Warehousing & Data Mining (10)

1. **Where is data warehousing used?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 22 (ET: BIBM)]*  
   (a) Transaction System  
   (b) Logical system  
   (c) Decision support system  
   (d) None

   answer: c — Decision support system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Decision support system।** Data warehouse-এ বহু বছরের data এক জায়গায় জমানো হয়, যাতে তা বিশ্লেষণ করে সিদ্ধান্ত নেওয়া যায়।

   **আগে বেসিকটা বুঝি**

   একটি ব্যাংকে দুই ধরনের কাজ হয়:

   - **দৈনিক লেনদেন:** টাকা জমা, তোলা, card-এ কেনা। এগুলো চলে **transaction system**-এ।
   - **সিদ্ধান্ত:** "গত পাঁচ বছরে কোন শাখা সবচেয়ে দ্রুত বেড়েছে?" এমন প্রশ্নের উত্তর খোঁজা। যে system এ কাজে সাহায্য করে, তার নাম **Decision Support System (DSS)**।

   দ্বিতীয় কাজে অনেক পুরোনো data একসঙ্গে লাগে। সেটি লেনদেনের system-এ চালালে দৈনিক কাজ ধীর হয়ে যায়। তাই data-র কপি এনে আলাদা একটি বড় ভান্ডারে রাখা হয়। এই ভান্ডারই **data warehouse**।

   **এবার প্রশ্নটা সমাধান করি**

   ![দৈনিক system থেকে ETL হয়ে data warehouse, সেখান থেকে report, OLAP ও data mining, শেষে সিদ্ধান্ত (DSS)](images/database-warehouse-to-decision-0214.svg)
   *পথের শেষে দেখুন: warehouse-এর data গিয়ে সিদ্ধান্তে কাজে লাগে।*

   - ধাপ ১: দৈনিক system থেকে data তোলা, পরিষ্কার করা ও warehouse-এ ভরা হয়। এই তিন কাজ মিলে **ETL** (Extract, Transform, Load)।
   - ধাপ ২: Warehouse-এর উপর report ও বিশ্লেষণ চলে।
   - ধাপ ৩: সেই ফল দেখে manager সিদ্ধান্ত নেন। তাই ব্যবহার **Decision support system**-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Transaction system চলতি লেনদেন সামলায়। Warehouse সেখান থেকে data নেয়, কিন্তু নিজে সেই কাজ করে না।
   - (b) Logical system এ বিষয়ে কোনো নির্দিষ্ট system-এর নাম নয়।
   - (d) সঠিক উত্তর আছে, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | OLTP (লেনদেন) | OLAP (বিশ্লেষণ) |
   |---|---|---|
   | Data | চলতি | বহু বছরের |
   | কাজ | ছোট ছোট insert, update | বড় জটিল read |
   | কোথায় | operational database | data warehouse |

   - Inmon-এর চারটি বৈশিষ্ট্য: **subject-oriented, integrated, time-variant, non-volatile**।
   - Non-volatile মানে একবার ঢোকানো data সাধারণত আর বদলানো হয় না।

   </blockquote>
   </details>

2. **What is the use of data cleaning?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 23 (ET: BIBM)]*  
   (a) To remove the noisy data  
   (b) Transformations to correct the wrong data  
   (c) Correct the inconsistencies in data  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All of the above।** ভুলভাল মান সরানো, ভুল ঠিক করা আর গরমিল মেটানো, তিনটিই data cleaning-এর কাজ।

   **আগে বেসিকটা বুঝি**

   রান্নার আগে যেমন চাল বেছে ধুয়ে নিতে হয়, data বিশ্লেষণের আগেও data পরিষ্কার করতে হয়। একেই বলে **data cleaning**। না করলে ভুল data থেকে ভুল ফল আসে। সাধারণ ময়লা তিন ধরনের:

   - **Noisy data:** এলোমেলো ভুল বা অস্বাভাবিক মান।
   - **Wrong data:** বানান বা format-এর ভুল।
   - **Inconsistent data:** একই জিনিস দুই জায়গায় দুইভাবে লেখা।

   **এবার প্রশ্নটা সমাধান করি**

   | name | age | gender | city |
   |---|---|---|---|
   | Rina | 250 | F | Dhaka |
   | Karim | 24 | Male | Dhkaa |
   | Jamal | 30 | M | Khulna |

   - ধাপ ১: বয়স 250 অসম্ভব। এটি noise, সরাতে বা ঠিক করতে হবে। এটি (a)।
   - ধাপ ২: `Dhkaa` ভুল বানান। বদলে `Dhaka` করতে হবে। এটি (b)।
   - ধাপ ৩: এক জায়গায় `Male`, অন্য জায়গায় `M`। এক রকম করতে হবে। এটি (c)।
   - ধাপ ৪: তিনটিই দরকার, তাই **All of the above**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a), (b), (c) প্রতিটি কথা সত্য, কিন্তু একা একটি বাছলে বাকি দুটি কাজ বাদ পড়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Data cleaning-এ **missing value**-ও ভরা হয়, যেমন ফাঁকা ঘরে গড় মান বসানো।
   - এটি **KDD** (Knowledge Discovery in Databases)-এর প্রথম ধাপ। প্রচলিত ক্রম: cleaning, integration, selection, transformation, data mining, pattern evaluation, knowledge presentation।
   - Data warehouse-এর **ETL**-এ cleaning হয় সাধারণত Transform অংশে।
   - **Data integration** আলাদা কাজ: নানা উৎসের data এক জায়গায় জোড়া।

   </blockquote>
   </details>

3. **Small logical units where data warehouse hold large amounts of data is known as ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 23 (ET: BIBM)]*  
   (a) Access layers  
   (b) Data marts  
   (c) Data storage  
   (d) Data miners

   answer: b — Data marts  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Data marts।** বড় data warehouse-এর data এক এক বিভাগের জন্য ছোট ছোট ভাগে রাখলে প্রতিটি ভাগকে data mart বলে।

   **আগে বেসিকটা বুঝি**

   **Data warehouse** হলো পুরো প্রতিষ্ঠানের বহু বছরের data-র বিশাল ভান্ডার, যা বিশ্লেষণের জন্য বানানো। সমস্যা হলো, Sales বিভাগের একজনের HR-এর data লাগে না। এত বড় ভান্ডারে খুঁজলে সময়ও বেশি লাগে।

   পাইকারি গুদামের সঙ্গে পাড়ার দোকানের তুলনা করুন। গুদামে (warehouse) সবই আছে, কিন্তু আপনি যান কাছের ছোট দোকানে (**mart**), যেখানে আপনার দরকারি জিনিসটুকু আছে।

   **এবার প্রশ্নটা সমাধান করি**

   ![পুরো প্রতিষ্ঠানের data warehouse থেকে তিনটি ছোট data mart: Sales, Finance ও HR](images/database-warehouse-and-data-marts-0216.svg)
   *ডানের তিনটি সবুজ ঘর দেখুন: প্রতিটি একটি বিভাগের জন্য।*

   - ধাপ ১: প্রশ্নে বলা "**small logical units**", অর্থাৎ warehouse-এর ছোট ছোট ভাগ।
   - ধাপ ২: বিষয় বা বিভাগ ধরে করা এই ভাগের নাম **data mart**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Access layer হলো যে স্তর দিয়ে user data দেখে। এর নাম data রাখার ছোট ভাগ হিসেবে চলে না।
   - (c) Data storage যেকোনো রকম data রাখার সাধারণ কথা, এই ছোট ভাগের নাম নয়।
   - (d) Data miner হলো pattern খোঁজার মানুষ বা tool।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Dependent** data mart: data আসে central warehouse থেকে।
   - **Independent:** data আসে সরাসরি উৎস system থেকে, warehouse ছাড়াই।
   - **Hybrid:** দুই জায়গা থেকেই।
   - **Inmon = top-down:** আগে warehouse, পরে data mart। **Kimball = bottom-up:** আগে data mart, সেগুলো জুড়ে warehouse।
   - Warehouse-এ অনেক বিষয়, data mart-এ একটি বিষয়।

   </blockquote>
   </details>

4. **Which of the following is an essential process in which the intelligent methods are applied to extract data patterns?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 23 (ET: BIBM)]*  
   (a) Warehousing  
   (b) Data Mining  
   (c) Text Mining  
   (d) Data Selection

   answer: b — Data Mining  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Data Mining।** বুদ্ধিদীপ্ত পদ্ধতি চালিয়ে data-র ভেতর থেকে pattern বের করার ধাপটির নামই data mining।

   **আগে বেসিকটা বুঝি**

   - **Pattern** মানে বারবার দেখা যায় এমন মিল বা নিয়ম। যেমন "যারা bread কেনে, তাদের অনেকে butter-ও কেনে"।
   - **Intelligent methods** মানে statistics ও machine learning-এর মতো পদ্ধতি, যা এই মিল নিজে খুঁজে বের করে।
   - **Mining** মানে খনন। খনিতে টনকে টন মাটি থেকে অল্প সোনা মেলে; এখানে বিশাল data থেকে অল্প কিছু কাজের জ্ঞান মেলে।

   **এবার প্রশ্নটা সমাধান করি**

   Data থেকে জ্ঞান পাওয়ার পুরো প্রক্রিয়ার নাম **KDD** (Knowledge Discovery in Databases)। এর ধাপগুলো:

   | ধাপ | কাজ |
   |---|---|
   | Data cleaning | ভুল ও এলোমেলো মান সরানো |
   | Data integration | নানা উৎসের data জোড়া |
   | Data selection | দরকারি data বেছে নেওয়া |
   | Data transformation | mining-এর উপযোগী রূপ দেওয়া |
   | **Data mining** | **intelligent method দিয়ে pattern বের করা** |
   | Pattern evaluation | কোন pattern কাজের তা বিচার |
   | Knowledge presentation | ফল সুন্দর করে দেখানো |

   প্রশ্নের বাক্যটি হুবহু পঞ্চম ধাপের বর্ণনা, তাই **Data Mining**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Warehousing data জমা ও গুছিয়ে রাখে, pattern খোঁজে না।
   - (c) Text Mining-ও pattern খোঁজে, তবে শুধু লেখা (unstructured text) থেকে। প্রশ্নে সাধারণভাবে "data patterns" বলা।
   - (d) Data Selection কেবল কোন data লাগবে তা বাছে; এটি mining-এর আগের ধাপ।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Classification:** আগে থেকে জানা দলে ফেলা, যেমন spam বা spam নয়।
   - **Clustering:** দল জানা নেই, মিল দেখে নিজে দল বানানো; যেমন k-means।
   - **Association rule:** কী কী একসঙ্গে ঘটে; যেমন Apriori।
   - **Outlier detection:** অস্বাভাবিক কিছু ধরা, যেমন card জালিয়াতি।

   </blockquote>
   </details>

5. **Hadoop written in which language?** *[BREB Assistant Programmer 2023 CMPCT 32 (ET: N/A)]*  
   (a) Java  
   (b) C++  
   (c) Pascal  
   (d) Kotlin

   answer: a — Java  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Java।** Hadoop-এর মূল code লেখা হয়েছে Java-তে।

   **আগে বেসিকটা বুঝি**

   কিছু data এত বড় যে একটি computer-এ রাখাই যায় না, পড়তেও কয়েক দিন লাগে। **Apache Hadoop** এর সমাধান: অনেকগুলো সাধারণ computer জুড়ে একটি দল (**cluster**) বানিয়ে data ভাগ করে রাখা, আর সবাইকে দিয়ে একসঙ্গে কাজ করানো। এটি open source, অর্থাৎ বিনা খরচে ব্যবহার করা যায় ও code দেখা যায়।

   **মনে রাখার সহজ উপায়**

   - Doug Cutting ও Mike Cafarella আগে **Nutch** নামে একটি web search প্রকল্প বানাচ্ছিলেন। সেখান থেকে 2006 সালে Hadoop আলাদা হয়।
   - Java program চলে JVM-এর (Java Virtual Machine) উপর, তাই একই program নানা ধরনের computer-এ চলে। নানা machine-এর cluster-এ এটি সুবিধার।
   - নামটি এসেছে Cutting-এর ছেলের খেলনা হাতি থেকে। তাই Hadoop-এর logo-ও হাতি।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) C++ Hadoop-এর মূল ভাষা নয়; C/C++ লাগে শুধু কিছু সহায়ক native অংশে।
   - (c) Pascal শেখানোর কাজে বিখ্যাত পুরোনো ভাষা; Hadoop-এ লাগেনি।
   - (d) Kotlin-ও JVM-এ চলে, তাই ধোঁকা লাগতে পারে। কিন্তু এটি প্রকাশিত হয় Hadoop-এর কয়েক বছর পরে।

   **পরীক্ষার জন্য মনে রাখুন**

   | অংশ | কাজ |
   |---|---|
   | HDFS | বড় file টুকরো (block) করে অনেক machine-এ রাখে |
   | MapReduce | অনেক machine-এ একসঙ্গে হিসাব চালায় |
   | YARN | কোন কাজ কোন machine পাবে তা ঠিক করে |
   | Hadoop Common | সবার দরকারি সাধারণ library |

   - HDFS block-এর default size **128 MB**, প্রতিটি block-এর default কপি **3টি**।
   - HDFS-এ **NameNode** হিসাব রাখে কোন block কোথায়; **DataNode** আসল data রাখে।
   - YARN এসেছে Hadoop 2 থেকে।

   </blockquote>
   </details>

6. **Business Intelligence (BI) reporting analyses can be performed using** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 CMPCT 111 (ET: N/A)]*  
   a) standard SQL only  
   b) extensions to SQL only  
   c) OLAP only  
   d) Both standard SQL and extensions to SQL

   answer: d — Both standard SQL and extensions to SQL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Both standard SQL and extensions to SQL।** সাধারণ report সাধারণ SQL-এই হয়; জটিল বিশ্লেষণের জন্য SQL-এ বাড়তি সুবিধা যোগ করা আছে। দুটিই ব্যবহার হয়।

   **আগে বেসিকটা বুঝি**

   - **Business Intelligence (BI):** জমানো data থেকে report ও বিশ্লেষণ বানানো, যাতে ব্যবসার সিদ্ধান্ত নেওয়া যায়।
   - **Standard SQL:** চেনা SQL, যেমন `SELECT`, `WHERE`, `GROUP BY`, `SUM()`।
   - **Extensions to SQL:** বিশ্লেষণ সহজ করতে SQL-এ পরে যোগ হওয়া সুবিধা, যেমন `ROLLUP`, `CUBE` ও window function।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Manager চান "প্রতি region-এ মোট বিক্রি"। সাধারণ `GROUP BY region` দিয়েই হয়।
   - ধাপ ২: এবার চান প্রতি region ও product-এর বিক্রি, সঙ্গে প্রতি region-এর উপমোট, আর শেষে সর্বমোট। `GROUP BY`-এর extension `ROLLUP` একবারেই দেয়:

   ```sql
   SELECT region, product, SUM(amount)
   FROM sales
   GROUP BY ROLLUP (region, product);
   ```

   | region | product | SUM(amount) | কী |
   |---|---|---|---|
   | Dhaka | Pen | 100 | সাধারণ group |
   | Dhaka | Book | 200 | সাধারণ group |
   | Dhaka | `NULL` | 300 | Dhaka-র উপমোট |
   | `NULL` | `NULL` | 300 | সর্বমোট |

   - ধাপ ৩: অতএব BI-তে **দুটিই** লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শুধু সাধারণ SQL-এ উপমোট বা rank বের করা যায়, তবে query লম্বা ও ঝামেলার হয়। তাই "only" ঠিক নয়।
   - (b) সরল report-এ extension লাগেই না, তাই এখানেও "only" ভুল।
   - (c) OLAP tool একটি উপায়, একমাত্র উপায় নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - অপশনে "**only**" থাকলে সাবধান; প্রায়ই সেটি ভুল হয়।
   - `ROLLUP`: ধাপে ধাপে উপমোট; n টি column-এ n + 1 স্তর।
   - `CUBE`: column-গুলোর **সব** combination-এর উপমোট; n টি column-এ $2^n$ রকম।
   - Window function-এর উদাহরণ: `RANK()`, `ROW_NUMBER()`, `SUM() OVER (...)`।
   - OLAP-এর কাজ: roll-up, drill-down, slice, dice, pivot।

   </blockquote>
   </details>

7. **A star schema has what type of relationship between a dimension and fact table?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 115 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   a) Many-to-many  
   b) One-to-one  
   c) One-to-many  
   d) All of the above

   answer: c — One-to-many  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) One-to-many।** একটি product অনেকবার বিক্রি হয়, তাই dimension table-এর একটি row-এর সঙ্গে fact table-এর অনেক row যুক্ত থাকে।

   **আগে বেসিকটা বুঝি**

   **Star schema** হলো data warehouse-এ table সাজানোর সবচেয়ে সরল উপায়। এতে দুই ধরনের table থাকে:

   - **Fact table** (মাঝখানে): যা ঘটেছে তার মাপ, যেমন কত টাকার বিক্রি। এখানে row অনেক।
   - **Dimension table** (চারপাশে): কে, কী, কখন, কোথায়, অর্থাৎ বর্ণনা। যেমন `Product`, `Customer`, `Time`, `Store`।

   মাঝে একটি আর চারপাশে কয়েকটি, দেখতে তারার মতো। তাই নাম star।

   ![মাঝে Sales fact table, চারপাশে Product, Customer, Time, Store; dimension-এর পাশে 1, fact-এর পাশে N](images/database-star-schema-one-to-many-0220.svg)
   *লাল 1 আর N দেখুন: প্রতিটি সংযোগে dimension পাশে 1, fact পাশে N।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `Product` table-এ "Pen" একবারই আছে, তার `product_id = 5`।
   - ধাপ ২: `Sales` table-এ Pen-এর প্রতিটি বিক্রির আলাদা row। 1000 বার বিক্রি হলে 1000টি row-তে `product_id = 5`।
   - ধাপ ৩: উল্টো দিকে, বিক্রির একটি row একটি product-কেই দেখায়।
   - ধাপ ৪: তাই dimension থেকে fact = **One-to-many**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Many-to-many হলে একটি `product_id` ঘরে অনেক product লাগত। তার জন্য মাঝে আরেকটি bridge table দরকার হয়।
   - (b) One-to-one হলে প্রতিটি product জীবনে একবারই বিক্রি হতো।
   - (d) সঠিক ধরন একটিই, তাই সবগুলো নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্ন "fact থেকে dimension" হলে উত্তর হবে **many-to-one**। দিক খেয়াল করুন।
   - Fact table-এ থাকে foreign key ও মাপের সংখ্যা; dimension-এ থাকে primary key ও বর্ণনা।
   - **Star:** dimension ভাঙা হয় না, join কম, query সহজ।
   - **Snowflake:** dimension normalize করে আরও ছোট table-এ ভাঙা; data-র পুনরাবৃত্তি কম, join বেশি।
   - **Fact constellation (galaxy):** একাধিক fact table কিছু dimension ভাগ করে ব্যবহার করে।

   </blockquote>
   </details>

8. **Which one of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 929]*  
   (a) Data mining is considered as a process of extracting data from large data sets  
   (b) Data warehouse is the process of pooling all the relevant data together.  
   (c) Data warehouse is created with the data generated by data mining for future use.  
   (d) None of the above statements is false

   answer: c — Data warehouse is created with the data generated by data mining for future use.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Data warehouse is created with the data generated by data mining for future use।** এখানে ক্রমটি উল্টে দেওয়া: সাধারণত আগে warehouse বানানো হয়, পরে তার data-তে mining চলে।

   **আগে বেসিকটা বুঝি**

   - **Data warehouse:** নানা উৎসের data এনে, পরিষ্কার করে, এক জায়গায় জমা রাখার ভান্ডার।
   - **Data mining:** অনেক data-র ভেতর থেকে লুকানো মিল বা pattern খুঁজে বের করা।

   একটি লাইব্রেরির কথা ভাবুন। আগে বই এনে তাকে সাজানো হয় (warehouse), তারপর কেউ সেই বই পড়ে নতুন কিছু খুঁজে পান (mining)। পড়ে পাওয়া তথ্য দিয়ে লাইব্রেরিটি তৈরি হয় না।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে চাওয়া হয়েছে **false** বাক্যটি। তাই প্রতিটি বাক্য যাচাই করি।

   - ধাপ ১: সাধারণ পথটি হলো: দৈনিক কাজের database, তারপর ETL (তোলা, রূপ বদলানো, ভরা), তারপর data warehouse, তারপর data mining।
   - ধাপ ২: (a) বলছে বড় data থেকে data বের করা। Mining-এর চলতি সংজ্ঞা, **সত্য** ধরা হয়।
   - ধাপ ৩: (b) বলছে সব দরকারি data এক জায়গায় আনা। Warehousing-এর কাজ, **সত্য**।
   - ধাপ ৪: (c) বলছে mining-এর ফল দিয়ে warehouse তৈরি হয়। পথের তীর উল্টো, তাই **মিথ্যা**। এটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) বাক্যটি সত্য, তাই উত্তর নয়। আরও ঠিক করে বললে mining শুধু data নয়, pattern বের করে।
   - (b) এটিও সত্য। সূক্ষ্মভাবে কাজটির নাম data warehous**ing**, আর ভান্ডারটির নাম data warehouse।
   - (d) (c) মিথ্যা বলে "কোনোটিই মিথ্যা নয়" কথাটি খাটে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - "False", "not" বা "incorrect" শব্দে দাগ দিয়ে তারপর অপশন পড়ুন।
   - Warehouse-এ data আসে দৈনিক কাজের database ও অন্যান্য উৎস থেকে, **ETL** হয়ে।
   - Warehouse-এর data পরিষ্কার ও গোছানো বলে mining-এর জন্য সুবিধার। তবে mining সাধারণ database-এও করা যায়।
   - **Data mart** = এক বিভাগের জন্য ছোট warehouse।

   </blockquote>
   </details>

9. **Finding useful pattern from the data in a database is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 101 (ET: N/A)], [Senior Officer (IT) 2021 NPU PreliAna 366], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 925]*  
   (a) Data Visualization  
   (b) Data Mining  
   (c) Data Analytics  
   (d) All of the above

   answer: b — Data Mining  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Data Mining।** Database-এর data থেকে কাজে লাগার মতো pattern খুঁজে বের করার নামই data mining।

   **আগে বেসিকটা বুঝি**

   **Pattern** মানে data-র ভেতরের এমন মিল, যা একটি-দুটি row দেখে বোঝা যায় না, অনেক row একসঙ্গে দেখলে ধরা পড়ে। ধরুন একটি দোকানের পাঁচটি bill:

   | Bill | কেনা জিনিস |
   |---|---|
   | 1 | bread, butter |
   | 2 | bread, butter, milk |
   | 3 | rice |
   | 4 | bread, butter |
   | 5 | bread, egg |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Bread আছে 4টি bill-এ (1, 2, 4, 5)।
   - ধাপ ২: তার মধ্যে butter-ও আছে 3টিতে (1, 2, 4)।
   - ধাপ ৩: অর্থাৎ যারা bread কেনে, তাদের 4 জনে 3 জন, মানে 75%, butter-ও কেনে। এটি একটি কাজের pattern: দোকানদার দুটি পাশাপাশি রাখতে পারেন।
   - ধাপ ৪: পাঁচটি bill হাতে গোনা যায়, পাঁচ কোটি যায় না। তখন algorithm দিয়ে এ কাজ করা হয়, আর তার নাম **data mining**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Data Visualization data-কে chart বা ছবিতে দেখায়। তা দেখে মানুষ কিছু বুঝতে পারে, কিন্তু খুঁজে বের করার কাজটির নাম এটি নয়।
   - (c) Data Analytics অনেক বড় ক্ষেত্র: data সংগ্রহ, হিসাব, বিশ্লেষণ, সিদ্ধান্ত। Pattern খোঁজার নির্দিষ্ট নাম data mining।
   - (d) নির্দিষ্ট নাম একটিই, তাই সবগুলো নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - উপরের উদাহরণটির নাম **market basket analysis**; এতে লাগে association rule। পরিচিত algorithm: Apriori, FP-Growth।
   - সেখানে 75% হলো **confidence**: bread-ওয়ালা bill-এর কত ভাগে butter আছে।
   - অন্য কাজ: classification (জানা দলে ফেলা), clustering (নিজে দল বানানো), regression (সংখ্যা অনুমান)।
   - Data mining হলো **KDD** (Knowledge Discovery in Databases)-এর একটি ধাপ; অনেক বইয়ে দুটিকে একই অর্থে লেখা হয়।

   </blockquote>
   </details>

10. **Dark data represents ________.** *[Combined Bank Senior Officer (IT) 2018 CMPCT 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1029]*  
   A) Unused data  
   B) Harmful data  
   C) Highlighted data  
   D) Important data

   answer: A — Unused data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Unused data।** যে data জমা করা আছে, কিন্তু কেউ সেটা কোনো কাজে লাগায় না, তাকেই dark data বলে।

   **আগে বেসিকটা বুঝি**

   একটি কোম্পানির প্রতিদিনের কাজে অনেক data আপনা-আপনি জমে: server-এর log file, পুরোনো email, call recording, sensor-এর reading। এর অল্প একটু অংশ দেখে report বানানো হয়। বাকিটা "পরে লাগতে পারে" ভেবে disk-এ পড়ে থাকে।

   গবেষণা প্রতিষ্ঠান Gartner এই পড়ে থাকা অংশের নাম দিয়েছে **dark data**: প্রতিষ্ঠান স্বাভাবিক কাজের সময় যে তথ্য সংগ্রহ করে, process করে ও জমা রাখে, কিন্তু সাধারণত অন্য কোনো কাজে (যেমন analytics, মানে data ঘেঁটে সিদ্ধান্ত বের করা) ব্যবহার করে না।

   **মনে রাখার সহজ উপায়**

   অন্ধকার ঘরে জিনিস থাকলেও আপনি দেখতে পান না, তাই ব্যবহারও করতে পারেন না। Dark data ঠিক তেমন: **আছে, কিন্তু অব্যবহৃত**। এখানে "dark" মানে খারাপ নয়, মানে চোখের আড়ালে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Harmful data: "dark" শুনে খারাপ কিছু মনে হয়, এটাই ফাঁদ। এই data নিজে ক্ষতিকর নয়, শুধু অব্যবহৃত।
   - (C) Highlighted data: উল্টো কথা। Highlighted মানে চোখে পড়ার মতো, আর dark data চোখের আড়ালে থাকে।
   - (D) Important data: এর ভেতরে দরকারি তথ্য থাকতেও পারে, কিন্তু সংজ্ঞাটি গুরুত্ব দিয়ে নয়, ব্যবহার না হওয়া দিয়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - উদাহরণ: পুরোনো log file, পুরোনো email, call recording, কাজে না লাগা sensor data।
   - Dark data-র বড় অংশ **unstructured** (table-এ সাজানো নয়, যেমন লেখা, শব্দ, ছবি), তাই বিশ্লেষণ করা কঠিন।
   - সমস্যা দুটি: জমা রাখার খরচ লাগে, আর গোপন তথ্য থাকলে চুরির ঝুঁকি থাকে।
   - অনেক প্রতিষ্ঠান শুধু আইনের নিয়ম মানার (compliance) জন্যও এমন data রেখে দেয়।

   </blockquote>
   </details>

## Concurrency Control & Locking (10)

1. **In database transaction scheduling, a schedule is conflict-serializable if and only if its precedence graph is:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 779]*  
   (a) Complete  
   (b) Connected  
   (c) Acyclic  
   (d) Strongly connected

   answer: c — Acyclic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Acyclic।** Precedence graph-এ ঘুরে একই জায়গায় ফিরে আসার পথ (cycle) না থাকলেই schedule-টি conflict-serializable।

   **আগে বেসিকটা বুঝি**

   - **Transaction** (T1, T2 ...): একসঙ্গে করা একগুচ্ছ read ও write, যেমন টাকা পাঠানো।
   - **Schedule:** কয়েকটি transaction একসঙ্গে চললে কার কোন কাজ কখন হলো, সেই ক্রম।
   - **Serial schedule:** একজন পুরো শেষ করার পর আরেকজন শুরু করে। এতে কখনো গোলমাল হয় না।
   - **Conflict:** দুটি ভিন্ন transaction একই data নিয়ে কাজ করছে, আর অন্তত একজন write করছে। তখন কে আগে করল, তার উপর ফল নির্ভর করে।
   - **Conflict-serializable:** মিশিয়ে চালানো হলেও, conflict-এর ক্রম না বদলে একে কোনো একটি serial schedule-এ সাজানো যায়। তাই এটি নিরাপদ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি transaction-এর জন্য একটি গোল (node) আঁকুন।
   - ধাপ ২: যেখানে conflict আছে, সেখানে যে **আগে** কাজ করেছে তার থেকে অন্যজনের দিকে তীর দিন। তীর `T1 → T2` মানে "serial ক্রমে T1-কে T2-এর আগে থাকতে হবে"। এই ছবির নামই **precedence graph**।
   - ধাপ ৩: cycle আছে কি না দেখুন।

   ![বামে T1, T3, T2-এর graph-এ cycle নেই, তাই ক্রম পাওয়া যায়; ডানে T1 ও T2-এর মধ্যে দুই দিকে তীর, তাই cycle](images/database-precedence-graph-cycle-0224.svg)
   *ডানের লাল তীর দুটি দেখুন: T1 থেকে T2, আবার T2 থেকে T1।*

   বামের ছবিতে তীর মেনে একটি ক্রম পাওয়া যায়: T1, T3, T2। ডানের ছবিতে T1-কে T2-এর আগে থাকতে হবে, আবার T2-কেও T1-এর আগে। এটা অসম্ভব। তাই cycle **না থাকা**, অর্থাৎ graph-টি **acyclic** হওয়াই শর্ত।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Complete: প্রতি জোড়া node-এর মধ্যে edge আছে। Conflict-serializable হতে এত edge লাগে না।
   - (b) Connected: সব node জোড়া লাগানো। দুটি transaction আলাদা data নিয়ে কাজ করলে graph জোড়া লাগানো থাকে না, তবু schedule ঠিক।
   - (d) Strongly connected: যেকোনো node থেকে যেকোনো node-এ যাওয়া যায়। একাধিক node থাকলে এর মানেই cycle আছে, অর্থাৎ একেবারে উল্টো।

   **পরীক্ষার জন্য মনে রাখুন**

   - Conflict তিন রকম: read-write, write-read, write-write। দুজনই read করলে conflict নেই।
   - Acyclic graph-এর **topological sort** (তীর মেনে সাজানো ক্রম) থেকেই সমান serial ক্রম মেলে।
   - সব conflict-serializable schedule **view-serializable**-ও হয়, কিন্তু উল্টোটা সব সময় সত্য নয়।
   - Cycle খোঁজা সহজ কাজ, কিন্তু view serializability পরীক্ষা করা NP-complete (খুব কঠিন ধরনের সমস্যা)।

   </blockquote>
   </details>

2. **The two phase locking protocol consists of ______** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 779], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 787], [NPU PreliAna 584]*  
   (a) growing & shrinking phase  
   (b) shrinking & creation phase  
   (c) creation & growing phase  
   (d) destruction & creation phase

   answer: a — growing & shrinking phase  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) growing & shrinking phase।** প্রথম ভাগে transaction শুধু lock নেয়, দ্বিতীয় ভাগে শুধু lock ছাড়ে।

   **আগে বেসিকটা বুঝি**

   - **Transaction:** database-এ একসঙ্গে করা একগুচ্ছ কাজ।
   - **Lock:** কোনো data পড়া বা বদলানোর আগে নেওয়া অনুমতি। যেমন trial room-এ ঢুকে দরজা আটকানো। আপনি বের না হওয়া পর্যন্ত অন্যজন অপেক্ষা করে।
   - **Protocol:** সবাইকে মানতে হয় এমন নিয়ম।

   শুধু lock নিলেই সব ঠিক হয় না। কেউ যদি একটি lock ছেড়ে দিয়ে আবার নতুন lock নেয়, তার মাঝখানে অন্য transaction ঢুকে data বদলে দিতে পারে। **Two-Phase Locking (2PL)** তাই একটি সহজ নিয়ম বেঁধে দেয়: একবার lock ছাড়া শুরু করলে আর নতুন lock নেওয়া যাবে না।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন একটি transaction-এর A, B, C তিনটি data লাগবে।

   ![হাতে থাকা lock-এর সংখ্যা: growing phase-এ A, B, C নিয়ে বাড়ে, shrinking phase-এ একে একে কমে](images/database-2pl-lock-count-0225.svg)
   *সিঁড়িটা আগে শুধু ওঠে, পরে শুধু নামে।*

   - ধাপ ১: সে lock A, lock B, lock C নেয়। হাতে lock বাড়ছে, তাই এটি **growing phase**।
   - ধাপ ২: শেষ lock-টি পাওয়ার মুহূর্তের নাম **lock point**।
   - ধাপ ৩: এরপর সে unlock করতে থাকে। হাতে lock কমছে, তাই এটি **shrinking phase**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) shrinking & creation phase: shrinking ঠিক আছে, কিন্তু "creation" নামে কোনো phase নেই।
   - (c) creation & growing phase: growing ঠিক আছে, creation নেই। আর lock ছাড়ার phase-টি বাদ পড়েছে।
   - (d) destruction & creation phase: দুটোই বানানো নাম।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | বাড়তি নিয়ম | লাভ |
   |---|---|---|
   | Basic 2PL | নেই | conflict-serializable |
   | Conservative 2PL | শুরুর আগেই সব lock নেয় | deadlock হয় না |
   | Strict 2PL | write lock রাখে commit বা abort পর্যন্ত | cascading rollback হয় না |
   | Rigorous 2PL | সব lock রাখে commit বা abort পর্যন্ত | commit-এর ক্রমই serial ক্রম |

   - **Deadlock** মানে দুজন একে অন্যের lock-এর জন্য অনন্তকাল অপেক্ষা করা। Basic, strict ও rigorous 2PL-এ এটি হতে পারে।
   - **Cascading rollback** মানে একজন rollback করলে (কাজ ফিরিয়ে নিলে) তার data পড়া অন্যদেরও rollback করতে হওয়া।

   </blockquote>
   </details>

3. **Two transactions execute concurrently. One transaction updates an account balance, while another reads the balance before the first transaction commits. Which anomaly may occur if the second transaction reads the uncommitted value?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 777]*  
   (a) Lost update  
   (b) Dirty read  
   (c) Phantom read  
   (d) Deadlock

   answer: b — Dirty read  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Dirty read।** একজন মান বদলেছে কিন্তু এখনো পাকা করেনি, আর অন্যজন সেই কাঁচা মানটাই পড়ে ফেলেছে।

   **আগে বেসিকটা বুঝি**

   - **Transaction:** একসঙ্গে করা একগুচ্ছ কাজ, যেমন account থেকে টাকা তোলা।
   - **Commit:** "কাজ শেষ, পরিবর্তন পাকা করো"। এর আগে পর্যন্ত পরিবর্তনটি কাঁচা।
   - **Rollback:** "কাজ বাতিল, আগের মান ফিরিয়ে দাও"।
   - **Concurrently:** দুটি transaction একই সময়ে চলছে।
   - **Anomaly:** একসঙ্গে চলার কারণে হওয়া গোলমাল।

   Commit হয়নি এমন data-কে বলে **dirty data**, কারণ সেটা পরে বাতিলও হয়ে যেতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন account-এ 100 টাকা আছে।

   ![T1 balance 90 লেখে, T2 সেই 90 পড়ে, তারপর T1 rollback করায় balance আবার 100 হয়](images/database-dirty-read-timeline-0226.svg)
   *উপর থেকে নিচে সময় এগোচ্ছে। লাল ঘরটি দেখুন।*

   - ধাপ ১: T1 10 টাকা তুলে balance 90 লিখল, কিন্তু commit করেনি।
   - ধাপ ২: T2 balance পড়ল, পেল 90। এটিই প্রশ্নের "reads the uncommitted value"।
   - ধাপ ৩: T1 rollback করলে আসল balance আবার 100।
   - ধাপ ৪: T2-এর হাতে 90, যে মান কখনো পাকা হয়নি। এর নাম **dirty read**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Lost update: দুজনেই একই data **বদলায়**, আর একজনের পরিবর্তন অন্যজনেরটা মুছে দেয়। এখানে বদলাচ্ছে শুধু একজন।
   - (c) Phantom read: একই query দুবার চালিয়ে দ্বিতীয়বার নতুন row দেখা, কারণ মাঝখানে অন্য কেউ insert করেছে।
   - (d) Deadlock: দুজন একে অন্যের lock-এর জন্য আটকে থাকা। এটি ভুল মান পড়া নয়, অপেক্ষার সমস্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   Isolation level ঠিক করে একটি transaction অন্যদের কাজ কতটা দেখতে পাবে।

   | Isolation level | Dirty read | Non-repeatable read | Phantom |
   |---|---|---|---|
   | READ UNCOMMITTED | হয় | হয় | হয় |
   | READ COMMITTED | হয় না | হয় | হয় |
   | REPEATABLE READ | হয় না | হয় না | হয় |
   | SERIALIZABLE | হয় না | হয় না | হয় না |

   - Non-repeatable read: একই row দুবার পড়ে দুবার আলাদা মান পাওয়া।
   - Dirty read-এর আরেক নাম **write-read (WR) conflict**।
   - Write lock commit পর্যন্ত ধরে রাখলে (strict 2PL) dirty read হয় না।

   </blockquote>
   </details>

4. **Strict two-phase locking-** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 850]*  
   (a) All locks  
   (b) Only read locks  
   (c) only write locks  
   (d) No locks

   answer: a — All locks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) All locks।** Ramakrishnan ও Gehrke-র বইয়ের সংজ্ঞায় strict 2PL-এ transaction তার সব lock শেষ পর্যন্ত ধরে রাখে। তবে অন্য বইয়ে সংজ্ঞা একটু আলাদা, নিচে সেটা বলা আছে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি ছাপায় অসম্পূর্ণ। অপশন দেখে বোঝা যায়, আসলে জানতে চেয়েছে: strict two-phase locking-এ **কোন lock-গুলো** transaction শেষ না হওয়া পর্যন্ত ধরে রাখা হয়?

   - **Lock:** কোনো data ব্যবহারের আগে নেওয়া অনুমতি।
   - **Read lock (shared):** শুধু পড়ার জন্য। অনেকে একসঙ্গে নিতে পারে।
   - **Write lock (exclusive):** বদলানোর জন্য। একবারে একজনই নিতে পারে।
   - **Two-phase locking (2PL):** আগে শুধু lock নেওয়া, তারপর শুধু ছাড়া।
   - **Commit / abort:** কাজ পাকা করে শেষ করা / বাতিল করে শেষ করা।

   সাধারণ 2PL-এ commit-এর **আগেই** lock ছাড়া যায়। তখন অন্য কেউ কাঁচা (commit না হওয়া) data পড়ে ফেলতে পারে। পরে প্রথম transaction abort করলে যারা ওই data পড়েছে তাদেরও বাতিল করতে হয়। এই একের পর এক বাতিলের নাম **cascading rollback**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সমস্যার কারণ হলো commit-এর আগে lock ছেড়ে দেওয়া।
   - ধাপ ২: Strict 2PL তাই বলে, lock ছাড়া হবে একেবারে শেষে, commit বা abort-এর সময়।
   - ধাপ ৩: Ramakrishnan ও Gehrke-র নিয়ম: transaction শেষ হলে তার **সব lock** ছাড়া হয়। এটিই (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Only read locks: read lock ধরে রেখে write lock ছেড়ে দিলে কাঁচা data ঠিকই অন্যরা পড়ে ফেলবে। কোনো বইয়ে এই সংজ্ঞা নেই।
   - (c) only write locks: এটি পুরোপুরি ভুল নয়। Silberschatz-এর বই ও Wikipedia strict 2PL-কে এভাবেই বলে, আর "সব lock" ধরে রাখাকে বলে **rigorous 2PL**। এই প্রশ্নের দেওয়া উত্তর অন্য বইটির সংজ্ঞা মেনেছে।
   - (d) No locks: 2PL নিজেই lock-এর নিয়ম, তাই lock থাকবেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | commit / abort পর্যন্ত যা ধরে রাখে |
   |---|---|
   | Basic 2PL | কিছু ধরে রাখা বাধ্যতামূলক নয় |
   | Strict 2PL (Silberschatz) | write lock |
   | Strict 2PL (Ramakrishnan), অর্থাৎ rigorous 2PL | সব lock |

   - অপশনে "exclusive / write lock until commit" এবং "all locks" দুটোই থাকলে আগে দেখুন rigorous নিয়ে আলাদা প্রশ্ন বা অপশন আছে কি না।
   - দুই সংজ্ঞাতেই cascading rollback হয় না।
   - Deadlock কিন্তু strict ও rigorous দুটোতেই হতে পারে।

   </blockquote>
   </details>

5. **Which of the following is not a factor in determining the concurrency control behavior of SQL Server?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 117 (ET: N/A)]*  
   a) Lock level  
   b) Transaction isolation level  
   c) Cursor concurrency setting  
   d) Locking hints

   answer: a — Lock level  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Lock level।** বাকি তিনটি আপনি নিজে ঠিক করে দিতে পারেন এমন setting, কিন্তু "lock level" নামে SQL Server-এ এমন কোনো setting নেই।

   **আগে বেসিকটা বুঝি**

   - **Concurrency control:** অনেক user একসঙ্গে কাজ করলেও data যেন গোলমাল না হয়, তার ব্যবস্থা। SQL Server এটি মূলত **lock** দিয়ে করে, অর্থাৎ একজন কাজ করার সময় অন্যজনকে আটকে রাখে।
   - **Cursor:** query-র ফল থেকে একটি একটি করে row নিয়ে কাজ করার উপায়।

   প্রশ্নটি জানতে চাইছে, lock কেমন আচরণ করবে তা কোন কোন জিনিস ঠিক করে, আর কোনটি করে **না**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Transaction isolation level** ঠিক করে একজন অন্যের কাঁচা পরিবর্তন দেখবে কি না, আর read lock কতক্ষণ থাকবে। যেমন READ COMMITTED-এ row পড়েই lock ছেড়ে দেয়, REPEATABLE READ-এ transaction শেষ হওয়া পর্যন্ত রাখে। এটি factor।
   - ধাপ ২: **Cursor concurrency setting** ঠিক করে cursor row পড়ার সময় lock নেবে কি না। যেমন read-only cursor row-তে lock ধরে রাখে না, scroll locks নিলে রাখে। এটিও factor।
   - ধাপ ৩: **Locking hint** হলো query-র ভেতরে লিখে দেওয়া নির্দেশ, যেমন `WITH (NOLOCK)`। এটিও factor।
   - ধাপ ৪: বাকি থাকে **Lock level**। Lock কোন স্তরে পড়বে (row, page না পুরো table), সেটা সাধারণত engine নিজেই বেছে নেয়। এটি আচরণের ফল, আলাদা setting নয়। তাই এটিই "not a factor"।

   **বাকি অপশনগুলো কেন ভুল**

   প্রশ্নে "**not** a factor" আছে। তাই যেগুলো সত্যিই factor, সেগুলো উত্তর নয়:

   - (b) Transaction isolation level: read lock কতক্ষণ থাকবে তা বলে, তাই factor।
   - (c) Cursor concurrency setting: cursor-এর lock নেওয়া ঠিক করে, তাই factor।
   - (d) Locking hints: একটি table-এর জন্য default lock বদলে দেয়, তাই factor।

   **পরীক্ষার জন্য মনে রাখুন**

   - SQL Server-এর isolation level: READ UNCOMMITTED, READ COMMITTED (default), REPEATABLE READ, SNAPSHOT, SERIALIZABLE।
   - Level বদলানোর command: `SET TRANSACTION ISOLATION LEVEL ...`
   - `NOLOCK` hint = ওই table-এর জন্য READ UNCOMMITTED, তাই dirty read হতে পারে।
   - Cursor-এর option: READ_ONLY, OPTIMISTIC, SCROLL_LOCKS।

   </blockquote>
   </details>

6. **In a DBMS, when multiple transaction programs update the same database simultaneously, which of the following is a technology that is used to prevent logical contradictions?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 117 (ET: N/A)]*  
   a) Exclusive Control  
   b) Integrity constraint  
   c) Normalization  
   d) Reorganization

   answer: a — Exclusive Control  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Exclusive Control।** একই data একসঙ্গে অনেকে বদলাতে চাইলে একবারে একজনকে সুযোগ দেওয়া, এটাই exclusive control।

   **আগে বেসিকটা বুঝি**

   "Logical contradiction" মানে এখানে data-র হিসাব না মেলা। কীভাবে হয়, একটি উদাহরণ দেখুন। একটি পণ্যের stock 10টি, আর দুজন বিক্রেতা একসঙ্গে 1টি করে বেচল:

   | সময় | Program A | Program B | stock |
   |---|---|---|---|
   | 1 | পড়ল 10 | | 10 |
   | 2 | | পড়ল 10 | 10 |
   | 3 | লিখল 9 | | 9 |
   | 4 | | লিখল 9 | **9** |

   দুটি পণ্য বিক্রি হলো, কিন্তু stock কমল মাত্র 1। A-র পরিবর্তনটি হারিয়ে গেছে। এর নাম **lost update**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: গোলমালের কারণ, A শেষ করার আগেই B পুরোনো মান পড়ে ফেলেছে।
   - ধাপ ২: সমাধান, A কাজ শুরুর সময় data-টিতে **exclusive lock** দেবে। Lock থাকা অবস্থায় B অপেক্ষা করবে।
   - ধাপ ৩: A 9 লিখে lock ছাড়লে B পড়বে 9, লিখবে 8। এবার হিসাব মিলল।
   - ধাপ ৪: এভাবে একবারে একজনকে কাজ করতে দেওয়ার নামই **exclusive control**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Integrity constraint: মান ঠিক আছে কি না তার নিয়ম, যেমন `NOT NULL`, `CHECK (stock >= 0)`। উপরের উদাহরণে 9 মানটি নিয়ম মানে, তাই constraint ভুলটি ধরতে পারত না।
   - (c) Normalization: একই তথ্য বারবার রাখা কমাতে table ভেঙে সাজানো। এটি নকশার কাজ, একসঙ্গে update ঠেকানোর নয়।
   - (d) Reorganization: disk-এ ছড়িয়ে থাকা data আবার গুছিয়ে রাখা, যাতে দ্রুত পড়া যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Shared lock (S):** শুধু পড়ার জন্য, অনেকে একসঙ্গে নিতে পারে। **Exclusive lock (X):** পড়া ও লেখার জন্য, শুধু একজন।
   - ACID-এর যে গুণটি এর সঙ্গে জড়িত: **Isolation** (এক transaction যেন অন্যের কাজে বাধা না পায়)।
   - **Pessimistic locking:** আগে থেকেই lock নেয়, ভাবে ঝামেলা হবেই। **Optimistic locking:** শেষে মিলিয়ে দেখে কেউ মাঝখানে বদলেছে কি না।
   - Lock-এর খারাপ দিক: অপেক্ষা বাড়ে, **deadlock**-ও হতে পারে।

   </blockquote>
   </details>

7. **Which of the below is responsible for controlling the interaction among simultaneous transaction?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 117 (ET: N/A)]*  
   a) Serializable controller  
   b) Concurrency Control Manager  
   c) Transportation management system  
   d) Multiple Access Protocol

   answer: b — Concurrency Control Manager  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Concurrency Control Manager।** একসঙ্গে চলা transaction-গুলোর মধ্যে কে আগে যাবে আর কে অপেক্ষা করবে, DBMS-এর এই অংশটি তা সামলায়।

   **আগে বেসিকটা বুঝি**

   DBMS একটি বড় program, যার ভেতরে নানা কাজের আলাদা অংশ আছে। একটি অফিসে যেমন আলাদা আলাদা বিভাগ থাকে।

   - **Transaction:** একসঙ্গে করা একগুচ্ছ কাজ, যেমন টাকা পাঠানো।
   - **Simultaneous / concurrent:** একই সময়ে চলা।
   - **Interaction:** একজনের কাজ অন্যজনের কাজে প্রভাব ফেলা। যেমন দুজন একই account-এর balance বদলাতে চাইছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কোনো transaction একটি data ব্যবহার করতে চাইলে আগে **concurrency control manager**-এর কাছে lock চায়।
   - ধাপ ২: Data-টি খালি থাকলে সে lock দেয়। অন্যের হাতে থাকলে অপেক্ষা করায়।
   - ধাপ ৩: ফলে সবাই মিলেমিশে চললেও শেষ ফল এমন হয়, যেন তারা একজন একজন করে চলেছে। এই গুণের নাম **serializability**।

   রাস্তার মোড়ের traffic police-এর মতো: সব গাড়িই চলে, কিন্তু কে কখন যাবে সেটা একজন ঠিক করে দেয়। প্রশ্নের "controlling the interaction" আর নামের "concurrency control" একই কথা বলছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Serializable controller: এমন নামে DBMS-এর কোনো অংশ নেই। "Serializable" হলো একটি schedule-এর গুণ।
   - (c) Transportation management system: মালপত্র পরিবহন সামলানোর software। Database-এর সঙ্গে সম্পর্ক নেই।
   - (d) Multiple Access Protocol: network-এর বিষয়। এক তারে বা এক channel-এ অনেক device কীভাবে পালা করে data পাঠাবে, তার নিয়ম (যেমন ALOHA, CSMA/CD)।

   **পরীক্ষার জন্য মনে রাখুন**

   | কাজ | কে দেখে |
   |---|---|
   | একসঙ্গে চলা transaction সামলানো (Isolation) | concurrency control manager |
   | Crash-এর পর data ঠিক করা (Atomicity, Durability) | recovery system |

   - Concurrency control-এর উপায়: lock-based (2PL), timestamp-based, validation বা optimistic, multiversion (MVCC)।
   - এই manager ঠিকমতো না বানালে **starvation** হতে পারে, মানে একটি transaction বারবার পিছিয়ে গিয়ে সুযোগই পায় না।

   </blockquote>
   </details>

8. **In strict two phase locking protocol-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 118 (ET: N/A)]*  
   a) All exclusive mode locks taken by transaction be held until transaction commit  
   b) All exclusive mode locks taken by transaction can be released before transaction commits  
   c) All locks can be released before transaction commits  
   d) None of these

   answer: a — All exclusive mode locks taken by transaction be held until transaction commit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) All exclusive mode locks taken by transaction be held until transaction commit।** Strict 2PL-এ লেখার জন্য নেওয়া lock কাজ পাকা হওয়ার আগে ছাড়া যায় না।

   **আগে বেসিকটা বুঝি**

   - **Exclusive lock (X):** data বদলানোর জন্য নেওয়া lock। এটি থাকলে অন্য কেউ ওই data ছুঁতে পারে না।
   - **Shared lock (S):** শুধু পড়ার জন্য নেওয়া lock।
   - **Two-phase locking (2PL):** আগে শুধু lock নেওয়া, পরে শুধু ছাড়া।
   - **Commit:** পরিবর্তন পাকা করা।

   Basic 2PL-এ commit-এর আগেই X lock ছেড়ে দেওয়া যায়। এখানেই বিপদ। ধরুন T1 balance 100 থেকে 90 করে lock ছেড়ে দিল, T2 সেই 90 পড়ল, তারপর T1 বাতিল হলো। এখন T2-কেও বাতিল করতে হবে, কারণ সে ভুল মান নিয়ে কাজ করেছে। T2-এর data আরও কেউ পড়ে থাকলে তাকেও। এর নাম **cascading rollback**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: বিপদের গোড়া হলো commit-এর আগে **লেখা data** অন্যের সামনে খুলে দেওয়া।
   - ধাপ ২: তাই strict 2PL একটি বাড়তি নিয়ম দেয়: X lock থাকবে commit (বা abort) পর্যন্ত।
   - ধাপ ৩: অপশন (a) ঠিক এই কথাই বলছে।

   ![Basic 2PL-এ দুই lock-ই commit-এর আগে ছাড়ে; strict-এ write lock আর rigorous-এ দুই lock-ই commit পর্যন্ত থাকে](images/database-strict-2pl-lock-duration-0231.svg)
   *লাল দাগটি commit। মাঝের সারিতে সবুজ write lock দাগ পর্যন্ত গেছে।*

   **বাকি অপশনগুলো কেন ভুল**

   - (b) X lock commit-এর আগে ছাড়া যায়: এটি basic 2PL-এর কথা। Strict 2PL ঠিক এটাই নিষেধ করে।
   - (c) All locks can be released before commit: এতে X lock-ও পড়ে, তাই একই কারণে ভুল।
   - (d) None of these: (a) ঠিক, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Strict:** X lock commit পর্যন্ত। **Rigorous:** S ও X সব lock commit পর্যন্ত।
   - কিছু বইয়ে (Ramakrishnan ও Gehrke) strict 2PL বলতেই "সব lock" ধরে রাখা বোঝায়। অপশন দেখে সিদ্ধান্ত নিন।
   - Strict 2PL cascading rollback ঠেকায়, কিন্তু **deadlock** ঠেকায় না।
   - Deadlock ঠেকায় **conservative 2PL**, যেখানে শুরুর আগেই সব lock নিতে হয়।

   </blockquote>
   </details>

9. **A shared lock allows which of the following type of transaction to occur?** *[Combined Bank Maintenance Engineer 2018 CMPCT 224 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023]*  
   A) Delete  
   B) Insert  
   C) Read  
   D) Update

   answer: C — Read  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Read।** Shared lock নিলে data শুধু পড়া যায়, বদলানো যায় না।

   **আগে বেসিকটা বুঝি**

   **Lock** হলো data ব্যবহারের আগে নেওয়া অনুমতি, যাতে একজনের কাজের মাঝখানে অন্যজন গোলমাল না করে। Lock প্রধানত দুই রকম:

   - **Shared lock (S):** "আমি শুধু পড়ব।" Shared মানে ভাগ করে নেওয়া। একটি নোটিশ বোর্ড যেমন দশজন একসঙ্গে পড়তে পারে, কারও অসুবিধা হয় না।
   - **Exclusive lock (X):** "আমি বদলাব।" Exclusive মানে একার। বোর্ডের লেখা মুছে নতুন করে লেখার সময় আর কেউ সামনে থাকতে পারে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: চারটি কাজের প্রতিটিতে একটি প্রশ্ন করুন: এতে কি data বদলায়?
   - ধাপ ২: Delete (মোছা), Insert (নতুন যোগ), Update (বদলানো): তিনটিতেই বদলায়।
   - ধাপ ৩: শুধু **Read**-এ বদলায় না। তাই shared lock-এ একমাত্র Read চলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Delete: row মুছে যায়, তাই exclusive lock লাগে।
   - (B) Insert: নতুন row যোগ হয়, তাই exclusive lock লাগে।
   - (D) Update: মান বদলে যায়, তাই exclusive lock লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   একজনের হাতে lock থাকা অবস্থায় অন্যজন চাইলে পাবে কি না:

   | আগে আছে | চাইছে S | চাইছে X |
   |---|---|---|
   | S | পায় | অপেক্ষা |
   | X | অপেক্ষা | অপেক্ষা |

   - S lock = read lock, X lock = write lock। X lock হাতে থাকলে পড়াও যায়।
   - একই data-তে অনেকগুলো S lock থাকতে পারে, কিন্তু X lock একটিই।
   - S থেকে X-এ যাওয়াকে **upgrade** বলে, X থেকে S-এ যাওয়াকে **downgrade**।
   - Two-phase locking-এ upgrade হয় growing phase-এ, downgrade হয় shrinking phase-এ।

   </blockquote>
   </details>

10. **Which of the following locks the item from access of any type?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. Implicit lock  
   b. Explicit lock  
   c. Exclusive lock  
   d. Shared lock

   answer: c — Exclusive lock  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Exclusive lock।** একজন exclusive lock নিলে অন্য কেউ ওই item পড়তেও পারে না, লিখতেও পারে না।

   **আগে বেসিকটা বুঝি**

   **Lock** মানে data-র গায়ে লাগানো "ব্যবহার হচ্ছে" চিহ্ন। প্রশ্নে "access of **any type**" কথাটাই আসল সূত্র। Access দুই রকম: পড়া (read) ও লেখা (write)। এমন lock খুঁজতে হবে, যা অন্যদের জন্য **দুটোই** বন্ধ করে।

   Lock-কে দুইভাবে ভাগ করা যায়:

   | কী দেখে ভাগ | নাম |
   |---|---|
   | কতটা আটকায় | shared, exclusive |
   | কে lock বসায় | implicit (DBMS নিজে), explicit (user command দিয়ে) |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন "কতটা আটকায়" নিয়ে। তাই উত্তর shared আর exclusive-এর একটি।
   - ধাপ ২: Shared lock থাকলেও অন্যরা পড়তে পারে। তাই "any type" আটকাল না।
   - ধাপ ৩: **Exclusive lock** থাকলে অন্যরা কোনো lock-ই পায় না, shared-ও না। তাই পড়া ও লেখা দুটোই বন্ধ।

   যেমন ATM-এর booth-এ একজন ঢুকে দরজা আটকালে বাকিরা টাকাও তুলতে পারে না, balance-ও দেখতে পারে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Implicit lock: DBMS নিজে থেকে যে lock বসায়, যেমন `UPDATE` চালালে। এটি বলে **কে** বসাল, কতটা কড়া তা বলে না।
   - (b) Explicit lock: user নিজে command দিয়ে যে lock বসায়, যেমন `LOCK TABLE emp IN SHARE MODE`। এটিও কতটা কড়া তা বলে না।
   - (d) Shared lock: লেখা আটকায়, কিন্তু পড়া চলতে থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Shared (S) = read lock, অনেকে একসঙ্গে। Exclusive (X) = write lock, একবারে একজন।
   - শুধু S-এর সঙ্গে S চলে। X কারও সঙ্গে চলে না।
   - এটি lock-এর বইয়ের নিয়ম। Oracle-এর মতো DBMS পুরোনো version রেখে দেয় (multiversion), তাই সেখানে X lock থাকলেও সাধারণ `SELECT` আগের committed মান পড়তে পারে।
   - Strict 2PL-এ X lock থাকে commit বা abort পর্যন্ত।

   </blockquote>
   </details>

## PL/SQL & Triggers (9)

1. **(a) Create an example of a trigger.** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 232]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর:** নিচে একটি trigger-এর উদাহরণ দেওয়া হলো। `employee` table-এ নতুন row ঢুকলেই এটি নিজে থেকে `audit_log` table-এ তার হিসাব লিখে রাখে।

   ```sql
   CREATE TRIGGER trg_log
   AFTER INSERT ON employee
   FOR EACH ROW
   INSERT INTO audit_log (emp_id, action, ts)
   VALUES (NEW.id, 'INSERT', NOW());
   ```

   **আগে বেসিকটা বুঝি**

   **Trigger** হলো database-এ জমা রাখা একটু SQL code, যা কোনো নির্দিষ্ট ঘটনা ঘটলে **নিজে থেকে** চলে। আপনি একে ডাকেন না, ঘটনাই একে চালায়। দরজা খুললেই বেজে ওঠা alarm-এর মতো।

   একটি trigger লিখতে চারটি জিনিস ঠিক করতে হয়:

   | প্রশ্ন | এই উদাহরণে |
   |---|---|
   | কোন ঘটনায়? (event) | `INSERT` |
   | কোন table-এ? | `employee` |
   | ঘটনার আগে না পরে? (timing) | `AFTER`, মানে পরে |
   | কী করবে? (action) | `audit_log`-এ একটি row যোগ |

   **এবার প্রশ্নটা সমাধান করি**

   ধাপ ১: trigger লেখার আগে দুটি table লাগবে (MySQL-এর নিয়মে লেখা)।

   ```sql
   CREATE TABLE employee (
       id     INT PRIMARY KEY,
       name   VARCHAR(50),
       salary DECIMAL(10,2)
   );

   CREATE TABLE audit_log (
       log_id INT AUTO_INCREMENT PRIMARY KEY,
       emp_id INT,
       action VARCHAR(20),
       ts     DATETIME
   );
   ```

   ধাপ ২: উপরের trigger-টি এক লাইন করে পড়ুন।

   - `CREATE TRIGGER trg_log`: trigger-এর নাম দিলাম `trg_log`।
   - `AFTER INSERT ON employee`: `employee`-তে insert হওয়ার পর চলবে।
   - `FOR EACH ROW`: যত row ঢুকবে, প্রতিটির জন্য একবার চলবে।
   - `NEW.id`: এইমাত্র ঢোকা row-এর `id`।
   - `NOW()`: এখনকার সময়।

   ধাপ ৩: পরীক্ষা করে দেখি।

   ```sql
   INSERT INTO employee VALUES (101, 'Rahim', 50000);
   SELECT emp_id, action FROM audit_log;
   ```

   Result-এ একটি row আসবে: `101, INSERT`। আমরা `audit_log`-এ নিজে কিছু লিখিনি, trigger লিখেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - **BEFORE** trigger: মান যাচাই বা ঠিক করতে। **AFTER** trigger: log রাখতে বা অন্য table update করতে।
   - Table trigger-এর তিন event: `INSERT`, `UPDATE`, `DELETE`।
   - `NEW` = নতুন মান, `OLD` = আগের মান। `INSERT`-এ শুধু `NEW` আছে, `DELETE`-এ শুধু `OLD`, `UPDATE`-এ দুটোই।
   - SQL Server-এ `NEW` ও `OLD`-এর বদলে `inserted` ও `deleted` নামের table থাকে।
   - Stored procedure আপনাকে `CALL` করতে হয়, trigger-কে করতে হয় না।

   </blockquote>
   </details>

2. **What are the different events in Triggers?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 113 (ET: N/A)]*  
   a) Define, Create  
   b) Drop, Comment  
   c) Insert, Update, Delete  
   d) Select, Commit

   answer: c — Insert, Update, Delete  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Insert, Update, Delete।** Table-এর data বদলায় এই তিনটি কাজে, আর data বদলালেই trigger চলে।

   **আগে বেসিকটা বুঝি**

   - **Trigger:** database-এ রাখা এমন code, যা কোনো ঘটনা ঘটলে নিজে থেকে চলে।
   - **Event:** যে ঘটনাটি trigger-কে চালু করে। যেমন alarm-এর ক্ষেত্রে "দরজা খোলা" একটি event।

   SQL-এর যে command দিয়ে table-এর ভেতরের data বদলানো হয়, তাদের বলে **DML** (Data Manipulation Language)। সেগুলো তিনটি:

   | Command | কী হয় |
   |---|---|
   | `INSERT` | নতুন row যোগ হয় |
   | `UPDATE` | থাকা row-এর মান বদলায় |
   | `DELETE` | row মুছে যায় |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সাধারণ trigger একটি table-কে পাহারা দেয়। সে খেয়াল রাখে data বদলাল কি না।
   - ধাপ ২: Data বদলানোর পথ তিনটি: insert, update, delete।
   - ধাপ ৩: তাই trigger-এর event-ও এই তিনটি। চাইলে একটি trigger-এ তিনটিই ধরা যায় (Oracle-এ):

   ```sql
   CREATE OR REPLACE TRIGGER trg_audit
   AFTER INSERT OR UPDATE OR DELETE ON employees
   FOR EACH ROW
   BEGIN
     INSERT INTO audit_log VALUES (SYSDATE, USER);
   END;
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Define, Create: `CREATE` দিয়ে table বা trigger **বানানো** হয়। "Define" নামে SQL-এ কোনো command নেই।
   - (b) Drop, Comment: `DROP` জিনিস মুছে ফেলে, `COMMENT` টীকা লেখে। এগুলো table-এর row বদলায় না।
   - (d) Select, Commit: `SELECT` শুধু পড়ে। `COMMIT` transaction পাকা করে। দুটোতেই table trigger চলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Event = কিসে চলে (INSERT, UPDATE, DELETE)। Timing = কখন চলে (BEFORE, AFTER, INSTEAD OF)। দুটো গুলিয়ে ফেলবেন না।
   - **Row-level** trigger (`FOR EACH ROW`) প্রতিটি row-এর জন্য একবার চলে। **Statement-level** trigger পুরো command-এর জন্য একবার।
   - Oracle-এ `:NEW` ও `:OLD` দিয়ে নতুন ও পুরোনো মান পাওয়া যায়।
   - Oracle-এ DDL trigger (`CREATE`, `DROP` ধরার জন্য) এবং LOGON, STARTUP-এর মতো system event-এর trigger-ও আছে। তবু "trigger events" বললে পরীক্ষায় তিনটি DML-ই উত্তর।

   </blockquote>
   </details>

3. **How can you generate debugging output from PL/SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 114 (ET: N/A)]*  
   a) DBMS_SQL  
   b) DBMS_OUTPUT  
   c) DBMS_PIPE  
   d) DBMS_LOB

   answer: b — DBMS_OUTPUT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DBMS_OUTPUT।** PL/SQL code-এর ভেতর থেকে screen-এ কিছু ছাপতে এই package ব্যবহার করা হয়।

   **আগে বেসিকটা বুঝি**

   - **PL/SQL:** Oracle-এর নিজস্ব programming language। এতে SQL-এর সঙ্গে variable, `IF`, loop ব্যবহার করা যায়।
   - **Package:** কাছাকাছি কাজের কিছু function ও procedure একসঙ্গে রাখা একটি বাক্স। Oracle-এ আগে থেকে দেওয়া package-গুলোর নাম সাধারণত `DBMS_` দিয়ে শুরু।
   - **Debugging output:** code কোথায় ভুল করছে বুঝতে মাঝপথে variable-এর মান ছেপে দেখা। C-তে যে কাজে `printf` লেখেন, ঠিক সেটাই।

   **এবার প্রশ্নটা সমাধান করি**

   ```sql
   SET SERVEROUTPUT ON
   DECLARE
     v_total NUMBER := 50;
   BEGIN
     DBMS_OUTPUT.PUT_LINE('Total = ' || v_total);
   END;
   /
   ```

   - ধাপ ১: `SET SERVEROUTPUT ON` SQL*Plus-কে বলে, ছাপা লেখাগুলো screen-এ দেখাও। এটি না দিলে কিছুই দেখা যায় না।
   - ধাপ ২: `PUT_LINE` ব্র্যাকেটের লেখাটি একটি buffer-এ (সাময়িক জমার জায়গা) রাখে। `||` দুটি লেখা জোড়া দেয়।
   - ধাপ ৩: block শেষ হলে screen-এ আসে `Total = 50`।

   নামেই সূত্র আছে: প্রশ্নে "**output**", package-এর নামেও **OUTPUT**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DBMS_SQL: dynamic SQL চালায়, মানে program চলার সময় string হিসেবে বানানো SQL।
   - (c) DBMS_PIPE: একই database instance-এর দুটি session-এর মধ্যে বার্তা পাঠায়। বার্তা যায় আরেক session-এ, screen-এ নয়।
   - (d) DBMS_LOB: LOB বা large object (বড় ছবি, video, লম্বা লেখা) নিয়ে কাজ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `PUT_LINE` = ছেপে নতুন line-এ যায়, `PUT` = একই line-এ থাকে, `GET_LINE` = buffer থেকে পড়ে।
   - ছাপা লেখা দেখা যায় পুরো block **শেষ হওয়ার পর**, চলার মাঝখানে নয়।
   - `UTL_FILE` = server-এর text file-এ পড়া ও লেখা।
   - Screen-এ লেখা হলে `DBMS_OUTPUT`, file-এ লেখা হলে `UTL_FILE`।

   </blockquote>
   </details>

4. **What is GET_BLOCK property?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 114 (ET: N/A)]*  
   a) Restricted procedure  
   b) Unrestricted procedure  
   c) Library function  
   d) None of the above

   answer: b — Unrestricted procedure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Unrestricted procedure।** এটি শুধু একটি তথ্য জেনে আনে, cursor কোথাও সরায় না, তাই যেকোনো trigger থেকে ডাকা যায়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি **Oracle Forms** নিয়ে। এটি data entry-র পর্দা (form) বানানোর tool। পুরো নামটি হলো `GET_BLOCK_PROPERTY`, প্রশ্নে সেটি ভেঙে ছাপা হয়েছে।

   - **Block:** form-এর একগুচ্ছ ঘর, সাধারণত একটি table-এর সঙ্গে যুক্ত। যেমন নাম, রোল ও নম্বরের ঘর মিলে একটি block।
   - **Property:** block-এর কোনো বৈশিষ্ট্য, যেমন এখন কোন record-এ আছে।
   - **Built-in:** Oracle Forms-এ আগে থেকে তৈরি function বা procedure।
   - **Navigation:** cursor এক ঘর বা এক block থেকে আরেকটিতে যাওয়া।

   Built-in দুই ভাগে ভাগ করা:

   | ভাগ | Navigation ঘটায়? | কোথায় ডাকা যায় |
   |---|---|---|
   | Restricted | হ্যাঁ, যেমন `GO_BLOCK` | navigation trigger-এ (Pre- ও Post-) নিষেধ |
   | Unrestricted | না, যেমন `GET_ITEM_PROPERTY` | যেকোনো trigger-এ |

   Restricted কেন নিষেধ? Cursor সরার মাঝপথেই যদি trigger আবার cursor সরাতে বলে, গোলমাল বাধে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নামে আছে `GET`, মানে কিছু জেনে আনা। এটি block-এর তথ্য ফেরত দেয়।
   - ধাপ ২: তথ্য জানতে cursor সরাতে হয় না, তাই navigation নেই।
   - ধাপ ৩: Navigation নেই মানে **unrestricted**।

   একটি কথা: এটি একটি মান ফেরত দেয়, তাই Oracle-এর reference একে বলে "unrestricted **function**"। অপশনে "procedure" লেখা, তবু সবচেয়ে কাছের উত্তর (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Restricted procedure: এটি cursor সরায় না, তাই restricted নয়।
   - (c) Library function: এটি Forms-এর নিজের built-in, বাইরে থেকে যোগ করা library-র অংশ নয়।
   - (d) None of the above: (b) মেলে, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `GO_`, `NEXT_`, `PREVIOUS_` দিয়ে শুরু হলে সাধারণত cursor সরে, তাই restricted। যেমন `GO_ITEM`, `NEXT_RECORD`।
   - `GET_..._PROPERTY` মান পড়ে, `SET_..._PROPERTY` মান বদলায়। দুটোই unrestricted।
   - `WHEN-NEW-ITEM-INSTANCE` trigger-এ restricted built-in চলে, কারণ তখন cursor পৌঁছে গেছে।

   </blockquote>
   </details>

5. **Which is not the UTL_FILE function-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 118 (ET: N/A)]*  
   a) FOPEN()  
   b) File_Close()  
   c) FCOPY  
   d) FFLUSH()

   answer: b — File_Close()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) File_Close()।** `UTL_FILE` package-এ এই নামে কিছু নেই। File বন্ধ করার আসল নাম `FCLOSE`।

   **আগে বেসিকটা বুঝি**

   - **PL/SQL:** Oracle-এর programming language।
   - **Package:** একই ধরনের কাজের function ও procedure-এর একটি বাক্স।
   - **UTL_FILE:** এমন একটি Oracle package, যা দিয়ে PL/SQL code database server-এর text file পড়তে ও লিখতে পারে।

   File নিয়ে কাজের ধাপগুলো খাতার মতোই: খোলা, লেখা, বন্ধ করা।

   ```sql
   DECLARE
     f UTL_FILE.FILE_TYPE;
   BEGIN
     f := UTL_FILE.FOPEN('MY_DIR', 'log.txt', 'w');
     UTL_FILE.PUT_LINE(f, 'Hello');
     UTL_FILE.FFLUSH(f);
     UTL_FILE.FCLOSE(f);
   END;
   ```

   - `FOPEN` file খোলে। `'w'` মানে write। ফেরত দেয় একটি file handle, পরের সব কাজে সেটি লাগে।
   - `PUT_LINE` এক line লেখে।
   - `FFLUSH` buffer-এ জমে থাকা লেখা সঙ্গে সঙ্গে file-এ পাঠায়।
   - `FCLOSE` file বন্ধ করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নামের ধরন দেখুন। File-এর কাজগুলো **F** দিয়ে শুরু, মাঝে underscore ছাড়া: `FOPEN`, `FCOPY`, `FFLUSH`।
   - ধাপ ২: `File_Close` এই ধরনে মেলে না।
   - ধাপ ৩: বন্ধ করার আসল নাম `FCLOSE`, তাই `File_Close()` বানানো নাম।

   **বাকি অপশনগুলো কেন ভুল**

   প্রশ্নে "**not**" আছে। এই তিনটি সত্যিই `UTL_FILE`-এ আছে, তাই উত্তর নয়:

   - (a) FOPEN(): file খোলে।
   - (c) FCOPY: একটি file-এর পুরোটা বা একটানা একটি অংশ নতুন file-এ কপি করে।
   - (d) FFLUSH(): জমে থাকা লেখা file-এ লিখে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - আরও আছে: `FCLOSE_ALL` (সব বন্ধ), `FREMOVE` (মোছা), `FRENAME` (নাম বদল), `GET_LINE` (এক line পড়া), `IS_OPEN` (খোলা কি না)।
   - FOPEN-এর mode: `'r'` = read, `'w'` = write, `'a'` = append (শেষে যোগ)।
   - File-এর জায়গা বলতে হয় Oracle-এর **DIRECTORY object** দিয়ে, যেমন উপরের `MY_DIR`।
   - এটি server-এর file নিয়ে কাজ করে, আপনার নিজের PC-র নয়।

   </blockquote>
   </details>

6. **________ is a statement that is executed automatically by the system.** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)]*  
   A) Trigger constraint  
   B) Assertion  
   C) Durability  
   D) Integrity

   answer: A — Trigger constraint  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Trigger constraint।** Database-এ কোনো পরিবর্তন হলে যে statement system নিজে থেকে চালায়, তার নাম trigger।

   **আগে বেসিকটা বুঝি**

   সাধারণত আপনি command না দিলে database কিছু করে না। **Trigger** এর ব্যতিক্রম। আপনি আগে থেকে বলে রাখেন: "এই table-এ এমন কিছু হলে এই কাজটা করবে।" তারপর ঘটনাটি ঘটলেই DBMS নিজে কাজটি করে।

   ঘরের smoke alarm-এর মতো: একবার লাগিয়ে রাখলেন, ধোঁয়া হলে নিজেই বাজে, কেউ চালু করে না।

   ![User INSERT লেখে, তাতে trigger নিজে থেকে চলে এবং audit_log-এ একটি row যোগ করে](images/database-trigger-event-action-0239.svg)
   *বামের হলুদ অংশটুকুই শুধু user-এর কাজ।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি সূত্র: এটি একটি **statement**, আর এটি system **automatically** চালায় (execute)।
   - ধাপ ২: Silberschatz-এর বইয়ে trigger-এর সংজ্ঞা হুবহু এই কথাই বলে: database বদলানোর ফল হিসেবে system নিজে থেকে যে statement চালায়।
   - ধাপ ৩: অপশনে নামটি "Trigger constraint" ছাপা। সাধারণ নাম শুধু **trigger**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Assertion: এমন শর্ত, যা database-কে সব সময় মানতে হবে (যেমন "কোনো branch-এর ঋণ তার জমার বেশি হবে না")। এটি শুধু **যাচাই** হয়, নিজে কোনো কাজ করে না।
   - (C) Durability: ACID-এর D। Commit হওয়া data crash হলেও হারায় না। এটি একটি গুণ, statement নয়।
   - (D) Integrity: data ঠিক ও মিল থাকা। এটিও একটি গুণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Trigger-এর তিন অংশ, সংক্ষেপে **ECA**: Event (কী ঘটল), Condition (কখন চলবে), Action (কী করবে)।
   - **Assertion = নিজে থেকে যাচাই। Trigger = নিজে থেকে কাজ।**
   - Event: INSERT, UPDATE, DELETE। Timing: BEFORE, AFTER, INSTEAD OF।
   - ব্যবহার: পরিবর্তনের হিসাব (audit log) রাখা, জটিল নিয়ম মানানো, হিসাব করা মান হালনাগাদ রাখা।

   </blockquote>
   </details>

7. **------- is a statement that is executed automatically by the system.** *[Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024]*  
   (a) Trigger  
   (b) Assertion  
   (c) Durability  
   (d) Integrity constraint

   answer: a — Trigger  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Trigger।** নির্দিষ্ট পরিবর্তন হলেই database system নিজে থেকে trigger চালিয়ে দেয়।

   **আগে বেসিকটা বুঝি**

   ধরুন নিয়ম আছে: কোনো employee-র বেতন বদলালে পুরোনো বেতন আলাদা একটি table-এ লিখে রাখতে হবে। কেউ হাতে করলে একদিন ভুলে যাবে। তাই database-কেই দায়িত্ব দেওয়া হয়। এই দায়িত্ব লেখা থাকে **trigger**-এ:

   ```sql
   CREATE TRIGGER trg_salary
   AFTER UPDATE ON employee
   FOR EACH ROW
   INSERT INTO salary_history VALUES (OLD.id, OLD.salary, NOW());
   ```

   এখানে `OLD.salary` মানে বদলানোর আগের বেতন। এখন যে-ই `UPDATE` চালাক, পুরোনো বেতন আপনা-আপনি জমা হবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Executed automatically" মানে কেউ আলাদা করে না ডাকলেও **চলে**। অর্থাৎ এটি কোনো কাজ করে।
   - ধাপ ২: উপরের উদাহরণে user শুধু `UPDATE` লিখেছে, বাকি `INSERT` system নিজে চালিয়েছে।
   - ধাপ ৩: চার অপশনের মধ্যে নিজে থেকে কাজ করে শুধু **trigger**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Assertion: পুরো database-এর জন্য একটি শর্ত, লেখা হয় `CREATE ASSERTION` দিয়ে। শর্ত ভাঙলে পরিবর্তন আটকায়, কিন্তু নিজে কোনো কাজ চালায় না।
   - (c) Durability: commit করা data স্থায়ী থাকার গুণ, এমনকি বিদ্যুৎ চলে গেলেও।
   - (d) Integrity constraint: কোন মান রাখা যাবে তার নিয়ম, যেমন `PRIMARY KEY`, `NOT NULL`, `CHECK`। এটিও শুধু ভুল মান আটকায়। সবচেয়ে বেশি ভুল এখানেই হয়, কারণ constraint-ও automatic **যাচাই** হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Integrity constraint | Trigger |
   |---|---|---|
   | কী করে | ভুল মান আটকায় | লেখা কাজটি চালায় |
   | অন্য table-এ লিখতে পারে? | না | হ্যাঁ |

   - Trigger-কে নাম ধরে ডাকা যায় না, শুধু event-এ চলে। Stored procedure-কে ডাকতে হয়।
   - Row-level trigger প্রতি row-তে একবার, statement-level trigger প্রতি statement-এ একবার চলে।
   - বেশি trigger থাকলে insert ও update ধীর হয়, আর ভুল খোঁজা কঠিন হয়।

   </blockquote>
   </details>

8. **What does a COMMIT statement do to a CURSOR?** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024]*  
   A) Open the cursor  
   B) Fetch the cursor  
   C) Close the cursor  
   D) None of this

   answer: C — Close the cursor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Close the cursor।** Commit মানে transaction শেষ, আর সেই সঙ্গে তার খোলা cursor-ও সাধারণত বন্ধ হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   - **Cursor:** query-র ফলে অনেক row এলে একটি একটি করে পড়ার উপায়। বইয়ের line-এ আঙুল রেখে এক এক line পড়ার মতো, আঙুলটাই cursor।
   - **Transaction:** একসঙ্গে করা একগুচ্ছ কাজ।
   - **COMMIT:** transaction-এর সব পরিবর্তন পাকা করে তাকে শেষ করা।

   Cursor-এর জীবন চার ধাপের:

   | ধাপ | কাজ |
   |---|---|
   | `DECLARE` | কোন query-র জন্য, তা বলা |
   | `OPEN` | query চালিয়ে প্রথম row-এর আগে দাঁড়ানো |
   | `FETCH` | পরের row আনা (বারবার) |
   | `CLOSE` | কাজ শেষ, cursor ছেড়ে দেওয়া |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Cursor খোলা হয় একটি transaction-এর ভেতরে।
   - ধাপ ২: `COMMIT` ওই transaction শেষ করে এবং তার lock ছেড়ে দেয়।
   - ধাপ ৩: তাই তার খোলা cursor-ও **বন্ধ** হয়। IBM Db2-এর documentation বলে, `WITH HOLD` ছাড়া declare করা সব cursor commit-এ বন্ধ হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Open the cursor: এটি `OPEN` statement-এর কাজ।
   - (B) Fetch the cursor: পরের row আনে `FETCH` statement।
   - (D) None of this: (C) ঠিক, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ব্যতিক্রম: `WITH HOLD` দিয়ে declare করা cursor commit-এর পরেও খোলা থাকে।
   - `ROLLBACK` করলে Db2-তে `WITH HOLD` cursor-ও বন্ধ হয়।
   - সব DBMS এক রকম নয়। Oracle-এ সাধারণ cursor commit-এর পরেও পড়া চালানো যায়, কিন্তু `FOR UPDATE` cursor থেকে `FETCH` করলে **ORA-01002: fetch out of sequence** error আসে। MCQ-তে সাধারণ নিয়মটিই উত্তর।
   - Oracle-এ cursor-এর খবর জানার চারটি attribute: `%FOUND`, `%NOTFOUND`, `%ROWCOUNT`, `%ISOPEN`।

   </blockquote>
   </details>

9. **Which of the following protocol is an SQL trigger support by oracle?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 234 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1031]*  
   A) Before  
   B) Instead of  
   C) After  
   D) All of the above

   answer: D — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) All of the above।** Oracle-এ trigger ঘটনার আগে, পরে, কিংবা ঘটনার বদলে, তিনভাবেই চলতে পারে।

   **আগে বেসিকটা বুঝি**

   **Trigger** হলো এমন code, যা table বা view-তে কোনো পরিবর্তন হলে নিজে থেকে চলে। এখন প্রশ্ন, পরিবর্তনের ঠিক **কখন** চলবে? এটাকে বলে trigger-এর **timing**। (প্রশ্নে একে "protocol" বলা হয়েছে, শব্দটি এখানে ঠিক মানায় না। আসলে timing-এর কথাই জানতে চেয়েছে।)

   **View** মানে নিজে data রাখে না এমন table। একটি query-র ফলকেই table-এর মতো দেখায়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন কেউ `INSERT` চালাল:

   | Timing | কখন চলে | উদাহরণ কাজ |
   |---|---|---|
   | **BEFORE** | row ঢোকার আগে | মান যাচাই বা ঠিক করা |
   | **AFTER** | row ঢোকার পরে | log রাখা |
   | **INSTEAD OF** | `INSERT` হয়ই না, তার জায়গায় trigger চলে | view-এর পেছনের আসল table-এ data রাখা |

   `INSTEAD OF` কেন লাগে? দুটি table জোড়া দিয়ে বানানো view-তে সরাসরি insert করলে Oracle অনেক সময় বোঝে না কোন table-এ রাখবে। তখন আপনি trigger-এ লিখে দেন:

   ```sql
   CREATE OR REPLACE TRIGGER trg_emp_view
   INSTEAD OF INSERT ON emp_dept_view
   FOR EACH ROW
   BEGIN
     INSERT INTO emp (id, name) VALUES (:NEW.id, :NEW.name);
   END;
   ```

   তিনটিই Oracle-এ আছে, তাই উত্তর "All of the above"।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Before: Oracle-এ আছে, কিন্তু একমাত্র নয়।
   - (B) Instead of: এটিও আছে, কিন্তু একমাত্র নয়।
   - (C) After: এটিও তিনটির একটি মাত্র।

   **পরীক্ষার জন্য মনে রাখুন**

   - চলার ক্রম: BEFORE statement, তারপর প্রতি row-তে BEFORE row ও AFTER row, সবশেষে AFTER statement।
   - `INSTEAD OF` trigger view-এর উপর হয় এবং সব সময় row-level।
   - `:NEW` = নতুন মান, `:OLD` = আগের মান।
   - MySQL-এ শুধু BEFORE ও AFTER আছে, INSTEAD OF নেই।
   - **Compound trigger** (Oracle 11g থেকে): একটি trigger-এর ভেতরেই কয়েকটি timing রাখা যায়।

   </blockquote>
   </details>

## Indexing & Query Optimization (9)

1. **Bitmap indexes are particularly well-suited for:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 855]*  
   (a) High-cardinality columns  
   (b) Low-cardinality columns  
   (c) large text fields  
   (d) JSON

   answer: b — Low-cardinality columns  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Low-cardinality columns।** যে column-এ আলাদা আলাদা মান অল্প কয়েকটি, যেমন gender, সেখানে bitmap index ছোট ও দ্রুত হয়।

   **আগে বেসিকটা বুঝি**

   - **Index:** data দ্রুত খুঁজে পাওয়ার জন্য আলাদা করে রাখা একটি তালিকা, বইয়ের শেষের নির্ঘণ্টের মতো।
   - **Cardinality:** একটি column-এ কতগুলো **আলাদা** মান আছে। Gender-এ 2-3টি, তাই low। Phone number-এ প্রায় প্রতিটি আলাদা, তাই high।
   - **Bitmap:** শুধু 0 আর 1-এর একটি সারি।

   Bitmap index প্রতিটি আলাদা মানের জন্য একটি bitmap রাখে। যে row-তে মানটি আছে সেখানে 1, না থাকলে 0। চারজনের একটি table দেখুন:

   | row | gender | married |
   |---|---|---|
   | 1 | M | yes |
   | 2 | F | yes |
   | 3 | F | no |
   | 4 | M | no |

   এখান থেকে bitmap হয়:

   | মান | row 1 | row 2 | row 3 | row 4 |
   |---|---|---|---|---|
   | gender = F | 0 | 1 | 1 | 0 |
   | married = yes | 1 | 1 | 0 | 0 |
   | দুটির AND | 0 | **1** | 0 | 0 |

   "বিবাহিত মহিলা কারা?" জানতে দুটি সারির AND নিলেই হলো। উত্তর row 2। Computer এই AND খুব দ্রুত করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আলাদা মান যত, bitmap তত।
   - ধাপ ২: Gender-এ 2টি মান, তাই 2টি bitmap। জায়গা খুব কম লাগে।
   - ধাপ ৩: Phone number-এ 10 লাখ আলাদা মান হলে 10 লাখ bitmap লাগবে, যার প্রায় সবই 0। এতে লাভ নেই।
   - ধাপ ৪: তাই bitmap index মানায় **low-cardinality** column-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) High-cardinality columns: একেবারে উল্টো। এখানে **B-tree** index ভালো।
   - (c) large text fields: লেখার ভেতরে শব্দ খুঁজতে full-text index লাগে।
   - (d) JSON: JSON-এর মান নানা রকম ও গভীরে থাকে। এর জন্য আলাদা ধরনের index আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bitmap index-এর আসল জায়গা **data warehouse**, যেখানে পড়া বেশি, বদলানো কম।
   - অনেকে একসঙ্গে update করে এমন system-এ (OLTP) bitmap index ভালো নয়।
   - Oracle-এ bitmap index NULL row-ও ধরে রাখে, সাধারণ B-tree index পুরোপুরি NULL key রাখে না।
   - B-tree: high cardinality ও range খোঁজা। Hash: শুধু `=` দিয়ে খোঁজা।

   </blockquote>
   </details>

2. **Which one make data access from a database faster?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 NPU PreliAna 340], [Bangladesh Bank Assistant Director (ICT) 2025 NPU PreliAna 364], [NPU PreliAna clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 886]*  
    (a) Indexing  
    (b) Normalization  
    (c) Denormalization  
    (d) All of the above  

   answer: a — Indexing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Indexing।** Index থাকলে database পুরো table না ঘেঁটে সোজা দরকারি row-তে চলে যায়।

   **আগে বেসিকটা বুঝি**

   500 পাতার একটি বইয়ে "Deadlock" কোথায় আছে খুঁজবেন। দুটি পথ আছে:

   - প্রথম পাতা থেকে শেষ পর্যন্ত উল্টে দেখা। Database-এ এর নাম **full table scan**।
   - বইয়ের শেষের নির্ঘণ্ট (index) দেখে জানা: "Deadlock, পাতা 312", তারপর সোজা 312-তে যাওয়া।

   Database-এর **index**-ও তাই। এতে সাজানো থাকে column-এর মান (**search key**) আর সেই row কোথায় আছে তার ঠিকানা (**pointer**)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন 10 লাখ row-এর table থেকে `roll = 105` চাই।
   - ধাপ ২: Index না থাকলে সবচেয়ে খারাপ অবস্থায় 10 লাখ row-ই দেখতে হয়।
   - ধাপ ৩: Index সাজানো থাকে বলে প্রতিবার অর্ধেক বাদ দিয়ে খোঁজা যায়। 10 লাখকে বারবার অর্ধেক করলে প্রায় 20 বারেই 1-এ নামে। আসল index (B+ tree) এর চেয়েও কম ধাপে পৌঁছায়।
   - ধাপ ৪: তাই data access দ্রুত করার উপায় **indexing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Normalization: একই তথ্য বারবার রাখা কমাতে table ভেঙে ছোট করা। এতে data পরিষ্কার থাকে, কিন্তু পড়ার সময় table জোড়া দিতে (join) হয়। তাই এর উদ্দেশ্য গতি নয়।
   - (c) Denormalization: join এড়াতে ইচ্ছা করে কিছু তথ্য দুই জায়গায় রাখা। কিছু query দ্রুত হতে পারে, কিন্তু update কঠিন হয়, আর ভুলের ঝুঁকি বাড়ে। এটি বিশেষ অবস্থার আপস, সাধারণ উত্তর নয়।
   - (d) All of the above: normalization গতি বাড়ানোর উপায় নয়, তাই সব ঠিক হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Index-এর দাম আছে: বাড়তি জায়গা লাগে, আর INSERT, UPDATE, DELETE ধীর হয়, কারণ index-ও বদলাতে হয়।
   - **Clustered index:** table-এর row-গুলোই key ধরে সাজানো থাকে, তাই এক table-এ একটিই। **Non-clustered index:** আলাদা তালিকা, অনেকগুলো হতে পারে।
   - **Dense index:** প্রতিটি key-এর জন্য entry আছে। **Sparse index:** কিছু key-এর জন্য।
   - PRIMARY KEY ও UNIQUE দিলে বেশির ভাগ DBMS নিজেই index বানায়।

   </blockquote>
   </details>

1.1. **Priority Scheduling (Non-Preemptive) with No Arrival Time Consider the following set of processes with their burst times and priorities:**
    | Process | Burst Time (BT) | Priority |  
    |---|---|---|  
    | P1 | 10 | 3 |  
    | P2 | 1 | 1 |  
    | P3 | 2 | 4 |  
    | P4 | 1 | 5 |  
    | P5 | 5 | 2 |  
    **Using Non-Preemptive Priority Scheduling (lower number = higher priority), what is the Average Turnaround Time (TAT)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xx (ET: DU)]*  
    (a) 10  
    (b) 8.6  
    (c) 12  
    (d) 9.2

    answer: c — 12
    explanation: running P2, P5, P1, P3, P4 by priority gives completion times 1, 6, 16, 18, 19 and an average TAT of 60/5 = 12.

3. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)]*  
   a) Heap file organization  
   b) Sequential file organization  
   c) Hashing file organization  
   d) Multi-table Clustering file organization

   answer: d — Multi-table Clustering file organization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Multi-table Clustering file organization.** It is the only technique that stores related records of *different* relations in the same block.

   In a normal file, each table (relation) is stored in its own set of blocks. In a **clustering file organization** (also called a **multi-table clustering** or *cluster file*), records of two or more tables that are often joined are stored **together in the same block**, grouped by a common column called the **cluster key**. For example, a department row is stored right next to the employee rows of that department. A join between DEPARTMENT and EMPLOYEE then needs far fewer disk reads, because the matching rows are already side by side. Oracle calls this a *table cluster*.

   ![Department and employee records stored together and grouped by the cluster key DEP_ID](images/database-cluster-file-cluster-key.webp)
   *Figure: Cluster file organization with DEP_ID as the cluster key. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **a) Heap file organization** – puts each new record anywhere there is free space; it does not group related records.
   - **b) Sequential file organization** – keeps the records of one file sorted by a key; it does not mix tables.
   - **c) Hashing file organization** – uses a hash function on one key to pick a bucket for records of one file.

   **Remember for the exam**

   | File organization | How records are placed | Best for |
   |---|---|---|
   | Heap (pile) | anywhere there is space | bulk loading, full scans |
   | Sequential | sorted by a search key | reading in key order |
   | Hash | block chosen by a hash function on a key | equality search (`=`) |
   | Clustering (multi-table) | related records of several tables in the same block | frequent joins |

   - Drawback of clustering: a query on only one of the tables becomes slower, because its rows are spread among rows of the other table.
   - Clusters can be **indexed clusters** or **hash clusters**.

   </blockquote>
   </details>

4. **Which of the following is correct for the Create index command?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 116 (ET: N/A)]*  
   a) Insert index index_name on table_name  
   b) Insert index index_name on database_name;  
   c) Create index index_name on database_name;  
   d) Create index index_name on table_name;

   answer: d — Create index index_name on table_name;  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Create index index_name on table_name;।** নতুন index বানাতে `CREATE` লাগে, আর index বানানো হয় একটি table-এর উপর।

   **আগে বেসিকটা বুঝি**

   **Index** হলো table-এর data দ্রুত খোঁজার জন্য আলাদা করে রাখা সাজানো তালিকা। Table বা view-এর মতো index-ও database-এর একটি জিনিস (object)।

   SQL-এ দুটি কাজ আলাদা:

   - নতুন **object** বানানো: `CREATE`, যেমন `CREATE TABLE`, `CREATE VIEW`।
   - থাকা table-এ নতুন **row** ঢোকানো: `INSERT`, যেমন `INSERT INTO student VALUES (...)`।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Index একটি object, row নয়। তাই শুরু হবে `CREATE INDEX` দিয়ে। এতে (a) ও (b) বাদ।
   - ধাপ ২: `ON`-এর পরে বসবে যার data খোঁজা হবে, অর্থাৎ **table**। এতে (c) বাদ।
   - ধাপ ৩: থাকে (d)।

   আসল command-এ table-এর পরে ব্র্যাকেটে column-ও লিখতে হয়। অপশনে সেটি বাদ পড়েছে:

   ```sql
   CREATE INDEX idx_name ON student (name);
   ```

   এর মানে: `student` table-এর `name` column-এর উপর `idx_name` নামে index বানাও।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Insert index ... on table_name: table ঠিক আছে, কিন্তু `INSERT` দিয়ে index বানানো যায় না।
   - (b) Insert index ... on database_name: command-ও ভুল, জায়গাও ভুল।
   - (c) Create index ... on database_name: `CREATE` ঠিক, কিন্তু index পুরো database-এর উপর হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `CREATE UNIQUE INDEX`: খোঁজা দ্রুত করে, আবার একই মান দুবার ঢোকাও আটকায়।
   - **Composite index:** একাধিক column-এর উপর, যেমন `ON emp (dept_id, salary)`।
   - মোছা: Oracle-এ `DROP INDEX idx_name;`, SQL Server-এ `DROP INDEX idx_name ON student;`, MySQL-এ `ALTER TABLE student DROP INDEX idx_name;`
   - `CREATE`, `ALTER`, `DROP` = DDL (কাঠামো)। `INSERT`, `UPDATE`, `DELETE` = DML (data)।

   </blockquote>
   </details>

5. **Database index speeds up-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 118 (ET: N/A)]*  
   a) Select queries  
   b) Where clauses  
   c) Update query  
   d) Both a and b

   answer: d — Both a and b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Both a and b।** Index-এর কাজ data দ্রুত খুঁজে দেওয়া। তাই `SELECT` আর তার `WHERE` শর্ত দুটোই দ্রুত হয়।

   **আগে বেসিকটা বুঝি**

   **Index** হলো একটি column-এর মান সাজিয়ে রাখা তালিকা, যার প্রতিটি মানের পাশে row-এর ঠিকানা লেখা। বইয়ের শেষের নির্ঘণ্টের মতো।

   একটি query দেখুন:

   ```sql
   SELECT name FROM student WHERE roll = 105;
   ```

   - `SELECT name`: কোন তথ্য **দেখাবে**।
   - `WHERE roll = 105`: কোন row-গুলো **বেছে নেবে**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Index ছাড়া database প্রতিটি row খুলে দেখবে রোল 105 কি না।
   - ধাপ ২: `roll`-এ index থাকলে তালিকা থেকে 105-এর ঠিকানা নিয়ে সোজা ওই row-তে যাবে। অর্থাৎ **WHERE**-এর খোঁজা দ্রুত হলো।
   - ধাপ ৩: খোঁজা দ্রুত হওয়ায় পুরো **SELECT** query-ও দ্রুত শেষ হলো।
   - ধাপ ৪: তাই a ও b দুটোই ঠিক।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Select queries: ঠিক কথা, কিন্তু অর্ধেক। WHERE বাদ পড়ে।
   - (b) Where clauses: এটিও অর্ধেক।
   - (c) Update query: মান বদলালে table-এর সঙ্গে ওই column-এর index-ও বদলাতে হয়, তাই বাড়তি কাজ হয়। তবে `UPDATE ... WHERE roll = 105`-এ row **খোঁজার** অংশটুকুতে index সাহায্য করে। সাধারণ নিয়ম হিসেবে index পড়া দ্রুত করে, লেখা ধীর করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Index দ্রুত করে | Index ধীর করে |
   |---|---|
   | `SELECT`, `WHERE` | `INSERT` |
   | `JOIN` | `UPDATE` (index থাকা column-এ) |
   | `ORDER BY` | `DELETE` |

   - `LIKE 'bob%'` index ব্যবহার করতে পারে। `LIKE '%bob'` সাধারণত পারে না, কারণ শুরুর অক্ষর জানা নেই।
   - ছোট table-এ index-এ তেমন লাভ হয় না।
   - প্রতিটি index বাড়তি জায়গা নেয়, তাই সব column-এ index দেওয়া ঠিক নয়।

   </blockquote>
   </details>

6. **Which of the following index is automatically created by the database server when an object is created?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 118 (ET: N/A)]*  
   a) Implicit  
   b) Single column  
   c) Unique  
   d) composite

   answer: a — Implicit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Implicit।** আপনি না বললেও database server নিজে থেকে যে index বানিয়ে নেয়, তার নাম implicit index।

   **আগে বেসিকটা বুঝি**

   - **Index:** data দ্রুত খোঁজার জন্য সাজানো তালিকা।
   - **Object:** database-এ বানানো জিনিস, যেমন table।
   - **Implicit:** মুখে না বলা, আপনা থেকে বোঝা। এর উল্টো **explicit**, মানে স্পষ্ট করে বলা।

   একটি table বানাই:

   ```sql
   CREATE TABLE student (
     roll  INT PRIMARY KEY,
     email VARCHAR(50) UNIQUE
   );
   ```

   `PRIMARY KEY` মানে `roll` কখনো একই হবে না ও খালি থাকবে না। `UNIQUE` মানে দুজনের `email` একই হবে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নতুন student ঢোকালে server-কে দেখতে হয়, এই রোল আগে আছে কি না।
   - ধাপ ২: প্রতিবার পুরো table ঘাঁটলে খুব ধীর হবে। তাই server নিজেই `roll` ও `email`-এর উপর index বানিয়ে রাখে।
   - ধাপ ৩: আমরা কোথাও `CREATE INDEX` লিখিনি, তবু index হয়ে গেল। এটিই **implicit index**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Single column: index-টি কয়টি column-এর উপর, তা বলে (একটি)। কে বানাল, তা বলে না।
   - (c) Unique: একই মান দুবার ঢুকতে দেয় না। Implicit index অনেক সময় unique হয় বলে এটিই বড় ফাঁদ। কিন্তু `CREATE UNIQUE INDEX` লিখে এটি হাতেও বানানো যায়, তাই "automatic" এর সংজ্ঞা নয়।
   - (d) composite: একাধিক column মিলিয়ে index। এটিও column-এর সংখ্যার কথা।

   **পরীক্ষার জন্য মনে রাখুন**

   | কী দেখে ভাগ | ধরন |
   |---|---|
   | কে বানাল | implicit (server নিজে), explicit (`CREATE INDEX` দিয়ে) |
   | কয়টি column | single-column, composite |
   | একই মান চলে কি না | unique, non-unique |

   - PRIMARY KEY ও UNIQUE constraint-এ index নিজে থেকে হয়।
   - FOREIGN KEY-তে Oracle ও PostgreSQL নিজে থেকে index বানায় **না**, MySQL-এর InnoDB বানায়।
   - SQL Server-এ PRIMARY KEY সাধারণত clustered index, UNIQUE সাধারণত non-clustered index বানায়।

   </blockquote>
   </details>

7. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1005]*  
   a) Heap file organization  
   b) Sequential file organization  
   c) Hashing file organization  
   d) Clustering file organization

   answer: d — Clustering file organization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Clustering file organization।** Cluster মানে গুচ্ছ। আলাদা table-এর যে record-গুলো একসঙ্গে লাগে, এই পদ্ধতি তাদের একই block-এ গুচ্ছ করে রাখে।

   **আগে বেসিকটা বুঝি**

   Database-এর data শেষ পর্যন্ত disk-এ থাকে। Disk থেকে data আসে টুকরা টুকরা করে, একেকটি টুকরার নাম **block**। **File organization** মানে কোন record কোন block-এ বসবে তার নিয়ম।

   - **Relation** = table, **record** = একটি row।
   - **Related record** = যাদের মধ্যে মিল আছে। যেমন customer 5-এর তথ্য এক table-এ, আর তার account-গুলো আরেক table-এ, দুটিতেই customer নম্বর 5।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একজন customer ও তার সব account একসঙ্গে দেখতে হলে দুটি table জোড়া দিতে (join) হয়।
   - ধাপ ২: দুটি table আলাদা block-এ থাকলে disk থেকে বেশি block আনতে হয়। Disk পড়া ধীর কাজ।
   - ধাপ ৩: মিল আছে এমন record একই block-এ রাখলে এক পড়াতেই কাজ হয়। নিচে department ও employee দিয়ে একই ব্যাপার দেখুন।

   ![বামে দুই table আলাদা block-এ, ডানে একই নম্বরের department ও employee এক block-এ](images/database-multitable-cluster-blocks-0245.svg)
   *ডান পাশে এক block পড়লেই IT-র সবাইকে পাওয়া যায়।*

   - ধাপ ৪: প্রশ্নের "different relations" আর "same block" একসঙ্গে মেলে শুধু **clustering**-এ। এর পুরো নাম multi-table clustering।

   **বাকি অপশনগুলো কেন ভুল**

   বাকি তিনটিই সাধারণত **একটি** table-এর record নিয়ে কাজ করে:

   - (a) Heap: যেখানে ফাঁকা পায় সেখানে রাখে। ঘরের কোণে স্তূপ করার মতো।
   - (b) Sequential: একটি key ধরে ক্রমে সাজায়। Attendance খাতার মতো।
   - (c) Hashing: key থেকে হিসাব করে block নম্বর বের করে। যেমন নম্বরের শেষ অঙ্ক 7 হলে 7 নম্বর বাক্স।

   **পরীক্ষার জন্য মনে রাখুন**

   - "**Different relations, same block**" দেখলেই উত্তর clustering।
   - সুবিধা: join দ্রুত। অসুবিধা: শুধু একটি table পড়লে ধীর, কারণ মাঝে মাঝে অন্য table-এর row থাকে।
   - যে column ধরে গুচ্ছ হয় তার নাম **cluster key**।
   - একে **clustered index**-এর সঙ্গে গুলাবেন না। Clustered index একটি table-এর row সাজায়, আর clustering file কয়েকটি table মেশায়।

   </blockquote>
   </details>

8. **What is the role of an index in a database?** *[49th Special BCS NPU PreliAna 365], [49th Special BCS (Computer Science) NPU PreliAna 837]*  
   (a) To store large binary objects  
   (b) To store data integrity constraints  
   (c) To boost the speed of data retrieval operations  
   (d) To group the related table together

   answer: c — To boost the speed of data retrieval operations  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) To boost the speed of data retrieval operations।** Index-এর একটাই মূল কাজ: দরকারি data দ্রুত খুঁজে বের করা।

   **আগে বেসিকটা বুঝি**

   - **Data retrieval:** জমা রাখা data খুঁজে বের করে আনা, যেমন `SELECT` query।
   - **Index:** table থেকে আলাদা একটি সাজানো তালিকা। এর প্রতিটি entry-তে দুটি জিনিস থাকে:
     - **Search key:** column-এর মান, যেমন রোল 105।
     - **Pointer:** ওই row কোথায় আছে তার ঠিকানা।

   ![Index-এ রোলগুলো সাজানো; 105-এর pointer সোজা table-এর row 2-তে যায়](images/database-index-key-pointer-0250.svg)
   *সবুজ তীরটি দেখুন: index থেকে সরাসরি দরকারি row-তে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Table-এ রোলগুলো এলোমেলো: 102, 105, 101, 103। সরাসরি খুঁজলে একটি একটি করে সব দেখতে হতো।
   - ধাপ ২: Index-এ রোল সাজানো: 101, 102, 103, 105। সাজানো তালিকায় কয়েক ধাপেই 105 পাওয়া যায়।
   - ধাপ ৩: তার পাশে লেখা "row 2"। সোজা সেখানে গিয়ে পাওয়া গেল Sima।
   - ধাপ ৪: 4টি row-তে লাভ কম, কিন্তু 10 লাখ row হলে বিশাল। তাই উত্তর গতি বাড়ানো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) To store large binary objects: বড় ছবি বা video রাখা হয় **BLOB** ধরনের column-এ, index-এ নয়।
   - (b) To store data integrity constraints: `NOT NULL`, `CHECK`-এর মতো নিয়ম জমা থাকে data dictionary-তে। PRIMARY KEY একই মান ঠেকাতে index **ব্যবহার** করে ঠিকই, কিন্তু index নিয়ম জমা রাখার জায়গা নয়।
   - (d) To group the related table together: এটি **table cluster**-এর কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - সবচেয়ে প্রচলিত index হলো **B+ tree**। এটি `=` এবং range (`BETWEEN`, `<`, `>`) দুটোতেই ভালো।
   - **Hash index** শুধু `=`-এ ভালো, range-এ কাজে আসে না।
   - দাম: বাড়তি জায়গা, আর INSERT, UPDATE, DELETE-এ বাড়তি সময়।
   - Index থাকলে query-র **ফল** বদলায় না, শুধু সময় কমে।

   </blockquote>
   </details>

## Database Fundamentals & SQL (6)

1. **(b) Consider the following tables: Customer(customerID, name), Accounts(accountID, customerID), Orders (orderID, accountID, orderAmount). Write an SQL query to display customerID, name, and total order amount of all customers whose total order amount is greater than 5000.** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 232]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর:** তিনটি table জোড়া দিয়ে customer ধরে group করুন, মোট যোগফল বের করুন, তারপর `HAVING` দিয়ে 5000-এর বেশিগুলো রাখুন।

   ```sql
   SELECT c.customerID,
          c.name,
          SUM(o.orderAmount) AS total_order_amount
   FROM Customer c
   JOIN Accounts a ON c.customerID = a.customerID
   JOIN Orders   o ON a.accountID  = o.accountID
   GROUP BY c.customerID, c.name
   HAVING SUM(o.orderAmount) > 5000;
   ```

   **আগে বেসিকটা বুঝি**

   আগে দেখুন কোন তথ্য কোথায়:

   | Table | কী আছে | পরের table-এর সঙ্গে যোগসূত্র |
   |---|---|---|
   | Customer | নাম | `customerID` |
   | Accounts | কোন account কার | `accountID` |
   | Orders | কত টাকার order | (শেষ table) |

   নাম আছে `Customer`-এ, টাকা আছে `Orders`-এ। এদের মধ্যে সরাসরি যোগ নেই, মাঝখানে `Accounts` সেতু। তাই তিনটিই লাগবে।

   - **JOIN ... ON:** যেখানে দুই table-এর মান মেলে, সেই row জোড়া দেয়।
   - **GROUP BY:** একই customer-এর সব row এক দলে আনে।
   - **SUM:** দলের টাকা যোগ করে।
   - **HAVING:** দলের উপর শর্ত দেয়।
   - `c`, `a`, `o` হলো table-এর ছোট ডাকনাম (alias)।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন Rahim-এর দুটি account, Karim-এর একটি। দুটি JOIN-এর পর পাই:

   | customerID | name | orderAmount |
   |---|---|---|
   | 1 | Rahim | 3000 |
   | 1 | Rahim | 2500 |
   | 2 | Karim | 4000 |
   | 2 | Karim | 500 |

   - ধাপ ১: `GROUP BY` দুটি দল বানায়: Rahim ও Karim।
   - ধাপ ২: `SUM`: Rahim = 3000 + 2500 = 5500, Karim = 4000 + 500 = 4500।
   - ধাপ ৩: `HAVING ... > 5000`: 5500 থাকে, 4500 বাদ যায়।
   - ধাপ ৪: Result: `1, Rahim, 5500`।

   **WHERE দিলে হবে না কেন?** `WHERE` দল তৈরি হওয়ার **আগে** একটি একটি row দেখে। তখনো যোগফলই হয়নি। তাই `WHERE SUM(...) > 5000` লিখলে error আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   - চলার ক্রম: FROM ও JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY।
   - `SELECT`-এ aggregate ছাড়া যে column থাকে, তা `GROUP BY`-তেও লিখুন। এখানে `customerID` ও `name`।
   - শুধু `name` দিয়ে group করবেন না। একই নামের দুজন এক হয়ে যাবে।
   - প্রশ্নে "total ... greater than" বা "at least N orders" থাকলে `GROUP BY` ও `HAVING` ভাবুন।

   </blockquote>
   </details>

2. **একটি ডাটাবেসে Employee টেবিল থেকে ঐ সমস্ত Employee খুঁজে বের করার SQL Command লিখুন যাদের নামের শুরুতে A এবং শেষে Y রয়েছে?** *[Petrobangla Sub-Assistant Engineer 07.06.2024 CMPCT 476 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর:** `LIKE 'A%Y'` দিয়ে খুঁজতে হবে, যার মানে শুরুতে A, মাঝে যা খুশি, শেষে Y।

   ```sql
   SELECT *
   FROM Employee
   WHERE name LIKE 'A%Y';
   ```

   **আগে বেসিকটা বুঝি**

   - `SELECT *`: সব column দেখাও।
   - `FROM Employee`: এই table থেকে।
   - `WHERE`: কোন row দেখাবে তার শর্ত।
   - **LIKE:** লেখার ধরন (pattern) মিলিয়ে দেখে। `=` চায় হুবহু মিল, `LIKE` চায় ধরনে মিল।

   Pattern-এ দুটি বিশেষ চিহ্ন (**wildcard**) আছে:

   | চিহ্ন | মানে |
   |---|---|
   | `%` | যেকোনো সংখ্যক অক্ষর, শূন্যটিও হতে পারে |
   | `_` | ঠিক একটি অক্ষর |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নামের শুরুতে A, তাই pattern শুরু `A` দিয়ে।
   - ধাপ ২: মাঝে কী আছে বা কয়টি অক্ষর, বলা নেই। তাই `%`।
   - ধাপ ৩: শেষে Y, তাই pattern শেষ `Y` দিয়ে। পুরোটা `'A%Y'`।

   মিলিয়ে দেখি:

   | নাম | মেলে? | কারণ |
   |---|---|---|
   | ANTHONY | হ্যাঁ | A দিয়ে শুরু, Y দিয়ে শেষ |
   | AY | হ্যাঁ | মাঝে শূন্যটি অক্ষর, `%` তাও মানে |
   | MARY | না | শুরু M দিয়ে |
   | ARIF | না | শেষ F দিয়ে |

   **বড় হাত, ছোট হাত:** নাম যদি `Anthony` লেখা থাকে, শেষে আছে ছোট `y`। MySQL ও SQL Server-এ সাধারণ setting-এ বড়-ছোট একই ধরা হয়, তাই মিলবে। PostgreSQL ও Oracle-এ সাধারণত আলাদা ধরা হয়, তাই মিলবে না। সব জায়গায় নিরাপদ উপায়, আগে সব বড় হাতের করে নেওয়া:

   ```sql
   SELECT * FROM Employee WHERE UPPER(name) LIKE 'A%Y';
   ```

   **পরীক্ষার জন্য মনে রাখুন**

   - `'A%'` = A দিয়ে শুরু, `'%Y'` = Y দিয়ে শেষ।
   - `'%an%'` = যেকোনো জায়গায় an আছে।
   - `'_a%'` = দ্বিতীয় অক্ষর a।
   - `'A___'` = A দিয়ে শুরু, মোট ঠিক 4 অক্ষর।
   - `=`-এর সঙ্গে `%` কাজ করে না। `name = 'A%Y'` লিখলে হুবহু `A%Y` নামটিই খুঁজবে।

   </blockquote>
   </details>

3. **b) MySql এর সাথে Database Connection করার জন্য PHP তে কোড লিখুন।** *[Titas Gas Sub-Assistant Engineer 24.05.2024 CMPCT 450 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: create a `mysqli` object with the host, user name, password and database name, then check whether the connection failed.**

   ```php
   <?php
   $host = "localhost";
   $user = "root";
   $pass = "secret";
   $db   = "school";

   $conn = new mysqli($host, $user, $pass, $db);

   if ($conn->connect_error) {
       die("Connection failed: " . $conn->connect_error);
   }
   echo "Connected successfully";

   $conn->close();
   ?>
   ```

   **How it works**

   - `mysqli` ("MySQL improved") is the PHP extension used to talk to a MySQL server.
   - `new mysqli(host, user, password, database)` opens the connection. `localhost` means the MySQL server runs on the same machine as PHP.
   - `connect_error` holds the error message when the connection fails. `die()` prints the message and stops the script.
   - `close()` frees the connection when the work is done.

   Note: since PHP 8.1, a failed `new mysqli(...)` throws a `mysqli_sql_exception` by default, so in modern code you can also wrap the line in `try { ... } catch (mysqli_sql_exception $e) { ... }`.

   **Remember for the exam**

   | Way to connect | Code |
   |---|---|
   | mysqli, object style | `$conn = new mysqli("localhost", "user", "pass", "db");` |
   | mysqli, procedural style | `$conn = mysqli_connect("localhost", "user", "pass", "db");` and check `mysqli_connect_error()` |
   | PDO (works with many databases) | `$conn = new PDO("mysql:host=localhost;dbname=db", "user", "pass");` inside `try/catch (PDOException $e)` |

   - The old `mysql_connect()` function was removed in PHP 7; do not use it.
   - Run a query with `$conn->query("SELECT ...")`; use prepared statements (`$conn->prepare(...)`) to stop SQL injection.

   </blockquote>
   </details>

4. **Write the following queries** *[Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024 CMPCT 441 (ET: JOCL)]*  
   (a) Write an SQL query to show the top 10 highest marks from the Result table.  
   (b) Write an SQL query to show the number of male and female students who passed, individually.  
   (c) Write an SQL query to show the absent students in the Result table.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer (assuming the table is `Result(student_id, name, gender, marks, status)`):**

   ```sql
   -- (a) Top 10 highest marks
   SELECT *
   FROM Result
   ORDER BY marks DESC
   LIMIT 10;

   -- (b) Number of male and female students who passed
   SELECT gender, COUNT(*) AS passed_students
   FROM Result
   WHERE status = 'Pass'
   GROUP BY gender;

   -- (c) Absent students
   SELECT *
   FROM Result
   WHERE status = 'Absent';
   ```

   **How each query works**

   - **(a)** `ORDER BY marks DESC` sorts the rows from the highest mark to the lowest. `LIMIT 10` keeps only the first 10 rows. In SQL Server write `SELECT TOP 10 * FROM Result ORDER BY marks DESC;`, and in Oracle 12c+ add `FETCH FIRST 10 ROWS ONLY`.
   - **(b)** `WHERE status = 'Pass'` first keeps only the students who passed. `GROUP BY gender` then makes one group for Male and one for Female, and `COUNT(*)` counts the rows in each group. So you get two rows, e.g. `Female 2` and `Male 1`.
   - **(c)** A simple `WHERE` filter lists the absent students. If the table marks absence by an empty mark instead of a status, use `WHERE marks IS NULL` — never `= NULL`, because a comparison with NULL is never true.

   **Remember for the exam**

   - Order of clauses: `SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT`.
   - `WHERE` filters rows **before** grouping; `HAVING` filters groups **after** grouping (e.g. `HAVING COUNT(*) > 5`).
   - Aggregate functions: `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`.
   - `ORDER BY` is ascending (`ASC`) by default; add `DESC` for highest first.

   </blockquote>
   </details>

5. **See the following relation and answer the following question. Servers (ID, DaysRunning, OsName, RamCapacity);** *[Financial Reporting Council Bangladesh Assistant Programmer 10.05.2024 CMPCT 400-401 (ET: FRCB)]*  
   a) Create table name Servers with attributes ID, DaysRunning, OsName, RamCapacity.  
   b) Write SQL query to update the server to Unix where the RamCapacity than 16GB.  
   c) Write SQL query to select the OSName for which Servers are running more than 365 days.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:**

   ```sql
   -- a) Create the table
   CREATE TABLE Servers (
       ID          INT PRIMARY KEY,
       DaysRunning INT,
       OsName      VARCHAR(50),
       RamCapacity INT          -- stored in GB
   );

   -- b) Set the OS to Unix where RAM is more than 16 GB
   UPDATE Servers
   SET OsName = 'Unix'
   WHERE RamCapacity > 16;

   -- c) OS names of servers running more than 365 days
   SELECT OsName
   FROM Servers
   WHERE DaysRunning > 365;
   ```

   **How it works**

   - **a)** `CREATE TABLE` is a DDL (Data Definition Language) command. It defines the table name, each column, and the column's data type. `PRIMARY KEY` makes `ID` unique and not NULL.
   - **b)** `UPDATE ... SET` is a DML (Data Manipulation Language) command that changes existing rows. The `WHERE` clause limits the change to rows whose `RamCapacity` is above 16. Without `WHERE`, **every** row would become Unix.
   - **c)** `SELECT OsName ... WHERE DaysRunning > 365` returns only the OS names of servers that have run for more than a year. Add `DISTINCT` (`SELECT DISTINCT OsName`) if each OS name should appear only once.

   The question's part (b) is garbled ("RamCapacity than 16GB"); it is read here as "greater than 16 GB". For "at least 16 GB" use `>=`.

   **Remember for the exam**

   | Command | Type | Job |
   |---|---|---|
   | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` | DDL | change the structure |
   | `INSERT`, `UPDATE`, `DELETE` | DML | change the data |
   | `SELECT` | DQL | read the data |
   | `GRANT`, `REVOKE` | DCL | give/take permissions |
   | `COMMIT`, `ROLLBACK` | TCL | control transactions |

   </blockquote>
   </details>

6. **Below relations are given, Employee (employee_id, name, salary, department) Leave (employee_id, date, reason, no_leaves) Holiday (Date, description)** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 355 (ET: ANZA)]*  
   i. Retrieve the names and salaries of all employees who work in the 'Sales' department.  
   ii. write query to show all employee's leave count.  
   iii. Write query to show employees who are in 'HR' department and have taken at least 5 leaves.

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:**

   ```sql
   -- i. Names and salaries of employees in the Sales department
   SELECT name, salary
   FROM Employee
   WHERE department = 'Sales';

   -- ii. Leave count of every employee (employees with no leave show 0)
   SELECT e.employee_id, e.name,
          COALESCE(SUM(l.no_leaves), 0) AS total_leaves
   FROM Employee e
   LEFT JOIN Leave l ON e.employee_id = l.employee_id
   GROUP BY e.employee_id, e.name;

   -- iii. HR employees who have taken at least 5 leaves
   SELECT e.employee_id, e.name
   FROM Employee e
   JOIN Leave l ON e.employee_id = l.employee_id
   WHERE e.department = 'HR'
   GROUP BY e.employee_id, e.name
   HAVING SUM(l.no_leaves) >= 5;
   ```

   **How each query works**

   - **(i)** A simple filter. `WHERE` keeps only rows whose `department` is `'Sales'`; `SELECT` picks the two columns. Text values go in single quotes.
   - **(ii)** We need data from two tables, so we **join** them on the common column `employee_id`. A **LEFT JOIN** keeps every employee, even one with no row in `Leave`; for them `SUM` gives `NULL`, which `COALESCE(..., 0)` turns into 0. `GROUP BY` collapses all leave rows of one employee into a single result row. If "leave count" means the number of leave records rather than the `no_leaves` total, use `COUNT(l.employee_id)` instead of the `SUM`.
   - **(iii)** `WHERE` first removes non-HR rows. Then `GROUP BY` makes one group per employee, and **HAVING** keeps only groups whose total is at least 5. An aggregate such as `SUM` cannot be used in `WHERE`, because `WHERE` runs before the groups exist.

   The `Holiday` table is not needed for these three queries.

   **Remember for the exam**

   | Clause | Runs | Can use aggregates? |
   |---|---|---|
   | `FROM` / `JOIN` | 1st | — |
   | `WHERE` | 2nd, on rows | no |
   | `GROUP BY` | 3rd | — |
   | `HAVING` | 4th, on groups | yes |
   | `SELECT` | 5th | yes |
   | `ORDER BY` | last | yes |

   - `COUNT(*)` counts rows including NULLs; `COUNT(column)` skips NULLs.
   - `INNER JOIN` = matching rows only; `LEFT JOIN` = all left rows plus matches.

   </blockquote>
   </details>

## SQL Joins (5)

1. **Which SQL join returns only rows that satisfy the join condition in** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 778]*  
   (a) LEFT JOIN  
   (b) RIGHT JOIN  
   (c) FULL OUTER JOIN  
   (d) INNER JOIN

   answer: d — INNER JOIN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) INNER JOIN.** An INNER JOIN returns only the rows whose values match the join condition in both tables.

   **Why it is right**

   A *join* combines rows of two tables using a related column, written in the `ON` condition. An INNER JOIN keeps a row only when the condition is true for a row of both tables. Rows that have no partner on the other side are dropped. Writing just `JOIN` also means INNER JOIN.

   ```sql
   SELECT s.name, c.course_name
   FROM Student s
   INNER JOIN Course c ON s.course_id = c.course_id;
   ```

   A student whose `course_id` matches no course is not in the result.

   ![Venn diagram of A INNER JOIN B: only the overlapping part of circles A and B is shaded](images/database-sql-inner-join-venn.svg)
   *Figure: INNER JOIN keeps only the overlap of A and B. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) LEFT JOIN — also keeps the left table's rows that have no match (with NULLs on the right side).
   - (b) RIGHT JOIN — also keeps the right table's rows that have no match.
   - (c) FULL OUTER JOIN — keeps all rows of both tables, matched or not.

   **Remember for the exam**

   | Join | What it returns |
   |---|---|
   | INNER JOIN | matching rows only |
   | LEFT (OUTER) JOIN | all left rows + matching right rows |
   | RIGHT (OUTER) JOIN | all right rows + matching left rows |
   | FULL (OUTER) JOIN | all rows of both tables |
   | CROSS JOIN | every row × every row (Cartesian product) |
   | SELF JOIN | a table joined with itself |
   | NATURAL JOIN | inner join on all same-named columns automatically |

   - Missing values in outer joins are filled with `NULL`.
   - MySQL has no `FULL OUTER JOIN`; emulate it with `LEFT JOIN ... UNION ... RIGHT JOIN`.

   </blockquote>
   </details>

2. **Which of the following statements correctly explains the function of SQL's JOIN clause?** *[Senior Officer (IT) 2025 (2022 based) NPU PreliAna 365], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 880]*  
   (a) It combines rows from two or more tables based on related columns  
   (b) It groups records with identical values in specified columns  
   (c) It retrieves only records that satisfy a given condition  
   (d) It deletes redundant rows from a result set

   answer: a — It combines rows from two or more tables based on related columns  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) It combines rows from two or more tables based on related columns.** That is exactly what a JOIN does.

   **Why it is right**

   In a relational database, data is split into several tables to avoid repeating it. For example, `Employee(emp_id, name, dept_id)` and `Department(dept_id, dept_name)`. To show each employee with the name of the department, the two tables must be put back together. The `JOIN` clause does this. It matches rows of the tables using a related column — usually a foreign key in one table and the primary key in the other — given in the `ON` condition.

   ```sql
   SELECT e.name, d.dept_name
   FROM Employee e
   JOIN Department d ON e.dept_id = d.dept_id;
   ```

   **Why the other options are wrong**

   - (b) Grouping records with identical values is the job of `GROUP BY`.
   - (c) Keeping only records that satisfy a condition is the job of `WHERE` (or `HAVING` for groups).
   - (d) Removing duplicate rows from a result is done by `DISTINCT`; deleting rows from a table is done by `DELETE`.

   **Remember for the exam**

   | Clause | Job |
   |---|---|
   | `JOIN ... ON` | combine rows of tables using a related column |
   | `WHERE` | filter rows |
   | `GROUP BY` | make groups of rows with the same value |
   | `HAVING` | filter groups |
   | `ORDER BY` | sort the result |
   | `DISTINCT` | remove duplicate rows from the result |
   | `UNION` | stack the results of two queries (removes duplicates; `UNION ALL` keeps them) |

   - JOIN combines tables **side by side** (more columns); UNION combines them **one below the other** (more rows).

   </blockquote>
   </details>

3. **Which join is used to include non-matching records in the output?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: Outer join** (LEFT OUTER JOIN, RIGHT OUTER JOIN or FULL OUTER JOIN). An outer join keeps rows even when they have no matching row in the other table.

   **Why it is right**

   A normal (inner) join shows only rows that match in both tables. Sometimes you also need the rows with no partner — for example, every customer, even those who never placed an order. An *outer join* does this. For the side that has no match, it fills the columns with `NULL`.

   - **LEFT OUTER JOIN** — all rows of the left table, plus matching rows of the right.
   - **RIGHT OUTER JOIN** — all rows of the right table, plus matching rows of the left.
   - **FULL OUTER JOIN** — all rows of both tables.

   ```sql
   SELECT c.name, o.order_id
   FROM Customer c
   LEFT JOIN Orders o ON c.cust_id = o.cust_id;
   -- customers with no order appear with order_id = NULL
   ```

   ![Venn diagram of A FULL JOIN B: both circles A and B are fully shaded](images/database-sql-full-join-venn.svg)
   *Figure: FULL OUTER JOIN keeps everything in A and everything in B. Source: Wikimedia Commons.*

   **Remember for the exam**

   | Join | Keeps non-matching rows of |
   |---|---|
   | INNER / EQUI / NATURAL JOIN | none |
   | LEFT OUTER JOIN | left table |
   | RIGHT OUTER JOIN | right table |
   | FULL OUTER JOIN | both tables |

   - To find rows with **no** match, use a LEFT JOIN and add `WHERE right_table.key IS NULL`.
   - The word `OUTER` is optional: `LEFT JOIN` = `LEFT OUTER JOIN`.

   </blockquote>
   </details>

4. **What type of join in needed when you wish to include rows that do not have matching values?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)], [NPCBL (Software) 2023 NPU PreliAna 366], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912], [NPU PreliAna 741]*  
   a) Equal join  
   b) Natural join  
   c) Outer join  
   d) Inner join

   answer: c — Outer join  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Outer join.** Only an outer join returns rows that have no matching value in the other table.

   **Why it is right**

   When two tables are joined, some rows may have no partner. For example, a department with no employees yet. An *outer join* keeps such rows in the result and puts `NULL` in the columns of the missing side. There are three kinds:

   - **LEFT OUTER JOIN** keeps every row of the left table.
   - **RIGHT OUTER JOIN** keeps every row of the right table.
   - **FULL OUTER JOIN** keeps every row of both tables.

   **Why the other options are wrong**

   - a) Equal join (equi join) — a join whose condition uses `=`; it returns only matching rows.
   - b) Natural join — an equi join done automatically on all columns with the same name; it also returns only matching rows, and shows each common column once.
   - d) Inner join — by definition returns only rows that match in both tables.

   **Remember for the exam**

   - Equi join, natural join and inner join all **drop** unmatched rows.
   - A *theta join* uses any comparison (`<`, `>`, `<=`, `<>`, ...) in the condition; an equi join is a theta join that uses only `=`.
   - In relational algebra the outer joins are written ⟕ (left), ⟖ (right) and ⟗ (full).
   - A natural join of two tables with no common column becomes a Cartesian product (cross join).

   </blockquote>
   </details>

5. **Which type of JOIN operation in SQL command is used to returns that do not have matching values?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 126 (ET: N/A)]*  
   a) Natural Join  
   b) EQUI Join  
   c) Outer Join  
   d) All of the above

   answer: c — Outer Join  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Outer Join.** An outer join is the join that returns rows that do not have matching values in the other table.

   **Why it is right**

   A join combines two tables using a related column. Most joins keep only rows that find a partner. An *outer join* is different: it also keeps the rows without a partner and fills the empty columns with `NULL`. It comes in three forms — LEFT, RIGHT and FULL OUTER JOIN — depending on which table's unmatched rows you want to keep.

   **Why the other options are wrong**

   - a) Natural Join — joins on all columns with the same name and keeps only matching rows.
   - b) EQUI Join — joins with an `=` condition and keeps only matching rows.
   - d) All of the above — wrong, because natural join and equi join do not return unmatched rows.

   **Remember for the exam**

   - **Inner-type joins** (inner, equi, natural, theta): matching rows only.
   - **Outer joins**: LEFT keeps all left rows, RIGHT keeps all right rows, FULL keeps all rows of both.
   - **Cross join**: every row of table A paired with every row of table B (m × n rows); no condition.
   - **Self join**: a table joined to itself, e.g. to find each employee's manager in one `Employee` table.
   - Outer joins are the only joins that can put `NULL` into columns that were not NULL in the original tables.

   </blockquote>
   </details>

## Database Connectivity (JDBC/ODBC) (5)

1. **Embedded SQL is which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 115 (ET: N/A)]*  
   a) Hard-coded SQL statements in a program language such as Java.  
   b) The process of making an application capable of generating specific SQL code on the fly  
   c) Hard-coded SQL statements in a procedure.  
   d) Hard-coded SQL statements in a trigger.

   answer: a — Hard-coded SQL statements in a program language such as Java.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Hard-coded SQL statements in a program language such as Java.** Embedded SQL means writing fixed SQL statements directly inside the source code of a general-purpose (host) language.

   **Why it is right**

   *Embedded SQL* lets a program written in a language like C, C++, COBOL or Java run SQL statements. The language that holds the SQL is called the *host language*. Each SQL statement is marked so a *preprocessor* can find it — in C it starts with `EXEC SQL`:

   ```c
   EXEC SQL SELECT name INTO :sname FROM Student WHERE id = :sid;
   ```

   Before compiling, the preprocessor replaces these statements with ordinary function calls to the database library. Because the SQL text is written in the program ahead of time, it is called **static** (hard-coded) SQL. Program variables used inside SQL are written with a colon, like `:sid`, and are called *host variables*. In Java the embedded form is called **SQLJ**.

   **Why the other options are wrong**

   - b) Building SQL code on the fly at run time is **dynamic SQL**, the opposite of embedded (static) SQL.
   - c) SQL inside a procedure is a **stored procedure** (written in PL/SQL, T-SQL etc.), stored in the database.
   - d) SQL inside a trigger is part of a **trigger**, which runs automatically on INSERT/UPDATE/DELETE.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Embedded SQL | static SQL written inside a host-language program |
   | Host language | C, C++, COBOL, Java ... that holds the SQL |
   | `EXEC SQL` | marks an embedded SQL statement in C |
   | Host variable | program variable used in SQL, written `:name` |
   | Cursor | lets the program read a multi-row result one row at a time |
   | Dynamic SQL | SQL string built and run at run time |
   | ODBC / JDBC | call-level APIs that send SQL strings at run time |

   </blockquote>
   </details>

2. **The Application program interface in a two-tier architecture DBMS is provided by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 117 (ET: N/A)]*  
   a) Close module connectivity  
   b) Open module connectivity  
   c) Open database connectivity  
   d) Close database connectivity

   answer: c — Open database connectivity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Open database connectivity.** In a two-tier DBMS, the client application talks to the database server through an API such as ODBC (or JDBC for Java).

   **Why it is right**

   In a *two-tier architecture*, there are only two parts: the **client** (the application with the user interface) and the **database server**. The client sends SQL directly to the server. To do this it needs an *API* (Application Programming Interface) — a set of functions the program calls to connect, send queries and get results.

   *ODBC (Open Database Connectivity)* is the standard API for this, created by Microsoft. The program calls ODBC functions, and an ODBC *driver* for the particular database (Oracle, MySQL, SQL Server ...) translates the calls. So the same program can work with different databases. *JDBC (Java Database Connectivity)* plays the same role for Java programs.

   ![Two-tier DBMS architecture: client applications talk directly to the database server](images/database-dbms-2-tier-architecture.webp)
   *Figure: Two-tier architecture — client connects straight to the database server. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - a), b) "Close/Open module connectivity" — these are not real database APIs.
   - d) "Close database connectivity" — no such standard exists.

   **Remember for the exam**

   | Architecture | Parts | Example |
   |---|---|---|
   | 1-tier | DBMS and user on the same machine | local MS Access |
   | 2-tier | client ↔ database server (via ODBC/JDBC) | desktop app connected to a DB server |
   | 3-tier | client ↔ application server ↔ database server | web applications |

   - ODBC: language-independent, C-based, from Microsoft.
   - JDBC: Java only, from Sun (now Oracle).
   - 3-tier is more secure and scalable because the client never touches the database directly.

   </blockquote>
   </details>

3. **Once connection is set up, program can send SQL commands to database by using** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009]*  
   A) SQLExcelConn  
   B) SQLDirect  
   C) SQLExcelDirect  
   D) SQLConnect

   answer: C — SQLExcelDirect  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) SQLExcelDirect** — the intended name is **`SQLExecDirect`** ("execute directly"); the option has a printing mistake. After the connection is set up, an ODBC program sends SQL commands to the database with `SQLExecDirect`.

   **Why it is right**

   *ODBC (Open Database Connectivity)* is a standard set of C functions that lets a program talk to any database. A typical ODBC program follows these steps:

   ```c
   SQLAllocEnv(&env);                       /* Step 1: create an environment */
   SQLAllocConnect(env, &conn);             /* Step 2: create a connection handle */
   SQLConnect(conn, "db.server.com", SQL_NTS,
              "user", SQL_NTS, "pass", SQL_NTS);  /* Step 3: open the connection */
   SQLAllocStmt(conn, &stmt);               /* Step 4: create a statement handle */
   SQLExecDirect(stmt, "SELECT name FROM student", SQL_NTS); /* Step 5: send SQL */
   /* Step 6: SQLBindCol + SQLFetch to read the rows */
   /* Step 7: SQLFreeStmt, SQLDisconnect, SQLFreeConnect, SQLFreeEnv */
   ```

   `SQLConnect` only **opens** the session. The SQL text itself is sent by `SQLExecDirect`, which prepares and runs the statement in one call. This is the sentence used in *Database System Concepts* (Silberschatz): "Once the connection is set up, the program can send SQL commands to the database by using SQLExecDirect."

   **Why the other options are wrong**

   - A) SQLExcelConn — no such ODBC function.
   - B) SQLDirect — no such ODBC function.
   - D) SQLConnect — real function, but it is used **before** this step, to open the connection; it does not send SQL commands.

   **Remember for the exam**

   | ODBC function | Job |
   |---|---|
   | `SQLAllocEnv` / `SQLAllocHandle` | create environment / handles |
   | `SQLConnect` | open a connection to the data source |
   | `SQLExecDirect` | send and run an SQL statement once |
   | `SQLPrepare` + `SQLExecute` | prepare once, run many times (faster for repeats) |
   | `SQLBindCol` | tie a result column to a program variable |
   | `SQLFetch` | get the next row of the result |
   | `SQLDisconnect` | close the connection |

   - JDBC equivalents: `DriverManager.getConnection()` ≈ SQLConnect, `Statement.executeQuery()` ≈ SQLExecDirect, `ResultSet.next()` ≈ SQLFetch.

   </blockquote>
   </details>

4. **A major challenge in mixing SQL with a general-purpose language is mismatching in the** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 348], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009]*  
   A) Definition of data  
   B) Manipulation of data  
   C) Execution of data  
   D) Output of data

   answer: B — Manipulation of data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Manipulation of data.** SQL and a general-purpose language like C or Java handle data in very different ways, and this mismatch is the main challenge in mixing them.

   **Why it is right**

   This line comes from the textbook *Database System Concepts* (Silberschatz, Korth, Sudarshan), which says the major challenge is the mismatch in the ways the two languages **manipulate data**.

   - **SQL** works on whole *relations* (tables). One query can read, filter or update thousands of rows at once and returns a set of rows.
   - **A host language** (C, Java, Python) works on one variable or one record at a time, using loops and assignments.

   So when a program runs a SQL query, it must convert a whole set of rows into something it can process one by one. This is done with a *cursor* (in embedded SQL) or a *ResultSet* (in JDBC), which walks through the result one row at a time. This gap is widely known as the **impedance mismatch**. Data types also differ between the two (for example SQL `VARCHAR(20)` versus a Java `String`), so values must be converted too.

   **Why the other options are wrong**

   - A) Definition of data — table structure is defined in SQL (DDL) alone; the challenge is not in how data is defined.
   - C) Execution of data — "executing data" is not a meaningful idea; statements are executed, not data.
   - D) Output of data — showing output is the host language's job and is not the core conflict.

   **Remember for the exam**

   - Two ways to use SQL from a program: **dynamic SQL / API** (ODBC, JDBC) and **embedded SQL** (`EXEC SQL`, SQLJ).
   - A **cursor** bridges set-at-a-time SQL and record-at-a-time code: `DECLARE` → `OPEN` → `FETCH` (repeat) → `CLOSE`.
   - **ORM** tools (Hibernate, Entity Framework) try to hide the impedance mismatch by mapping tables to objects.

   </blockquote>
   </details>

5. **In your program you want to use the JDBC-ODBC bridge drive. What code do you use?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. Class.callName("sun.jdbc.odbc.jdbcOdbcDriver")  
   b. Class.forName("sun.jdbc.odbc.JdbcOdbcDriver")  
   c. Class.callFunc("JdbcOdbcDriver")  
   d. Class.Name.init("sun.jdbc.odbc.JdbcOdbcDriver")

   answer: b — Class.forName("sun.jdbc.odbc.JdbcOdbcDriver")  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. `Class.forName("sun.jdbc.odbc.JdbcOdbcDriver")`.** `Class.forName()` loads a driver class by name at run time, and the JDBC-ODBC bridge driver's class is `sun.jdbc.odbc.JdbcOdbcDriver`.

   **Why it is right**

   *JDBC (Java Database Connectivity)* is Java's API for talking to databases. Before Java can connect, the right *driver* (the code that knows how to speak to a particular database) must be loaded. `Class.forName("...")` is a standard Java method that loads a class by its full name. When a JDBC driver class loads, it registers itself with `DriverManager`. Then the program can connect:

   ```java
   Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");   // load the bridge driver
   Connection con = DriverManager.getConnection("jdbc:odbc:myDSN", "user", "pass");
   Statement st = con.createStatement();
   ResultSet rs = st.executeQuery("SELECT * FROM student");
   ```

   The JDBC-ODBC bridge (a Type 1 driver) turns JDBC calls into ODBC calls. Note the exact spelling: `JdbcOdbcDriver` with capital J and O.

   **Why the other options are wrong**

   - a. `Class.callName(...)` — no such method in `java.lang.Class`; also `jdbcOdbcDriver` has the wrong case.
   - c. `Class.callFunc(...)` — no such method, and the package name is missing.
   - d. `Class.Name.init(...)` — not valid Java.

   **Remember for the exam**

   | Driver type | Name | How it works |
   |---|---|---|
   | Type 1 | JDBC-ODBC bridge | JDBC → ODBC → database (removed in Java 8) |
   | Type 2 | Native-API driver | uses the database's native client library |
   | Type 3 | Network protocol driver | goes through a middleware server |
   | Type 4 | Thin / pure Java driver | talks the database's own protocol directly; most used today |

   - Since JDBC 4.0 (Java 6), drivers load automatically, so `Class.forName` is no longer required, but exams still ask it.
   - Steps: load driver → get connection → create statement → execute query → process ResultSet → close.

   </blockquote>
   </details>
