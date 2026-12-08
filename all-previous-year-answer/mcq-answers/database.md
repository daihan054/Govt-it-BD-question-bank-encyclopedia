<!-- TOC START -->
**Table of Contents** — 15 subtopics · 553 questions

- [SQL Commands & Queries (130)](#sql-commands--queries-130)
  - [SQL Commands & Query Writing (113)](#sql-commands--query-writing-113)
    - [Previous Year Questions (65)](#previous-year-questions-65)
    - [Practice Questions (48)](#practice-questions-48)
  - [SQL Query Output Analysis & Tracing (9)](#sql-query-output-analysis--tracing-9)
    - [Previous Year Questions (9)](#previous-year-questions-9)
  - [Off-topic / Misplaced (DBMS & Relational Concepts) (8)](#off-topic--misplaced-dbms--relational-concepts-8)
    - [Previous Year Questions (8)](#previous-year-questions-8)
- [DBMS Concepts & Architecture (83)](#dbms-concepts--architecture-83)
  - [DBMS Concepts, Architecture & Administration (64)](#dbms-concepts-architecture--administration-64)
    - [Previous Year Questions (31)](#previous-year-questions-31)
    - [Practice Questions (33)](#practice-questions-33)
  - [File Processing & Data Organization (16)](#file-processing--data-organization-16)
    - [Previous Year Questions (6)](#previous-year-questions-6)
    - [Practice Questions (10)](#practice-questions-10)
  - [Off-topic / Misplaced (3)](#off-topic--misplaced-3)
    - [Previous Year Questions (3)](#previous-year-questions-3)
- [Normalization (57)](#normalization-57)
  - [Previous Year Questions (21)](#previous-year-questions-21)
  - [Practice Questions (36)](#practice-questions-36)
- [Keys in DBMS (47)](#keys-in-dbms-47)
  - [Keys, Constraints & Uniqueness (45)](#keys-constraints--uniqueness-45)
    - [Previous Year Questions (15)](#previous-year-questions-15)
    - [Practice Questions (30)](#practice-questions-30)
  - [Off-topic / Misplaced (2)](#off-topic--misplaced-2)
    - [Previous Year Questions (2)](#previous-year-questions-2)
- [Model Test: BB AD (ICT) Exam Two — Database Management (40)](#model-test-bb-ad-ict-exam-two--database-management-40)
  - [Previous Year Questions (40)](#previous-year-questions-40)
- [Relational Model & Terminology (39)](#relational-model--terminology-39)
  - [Relational Model Fundamentals (38)](#relational-model-fundamentals-38)
    - [Previous Year Questions (9)](#previous-year-questions-9-1)
    - [Practice Questions (29)](#practice-questions-29)
  - [Off-topic / Misplaced (Networking/Hardware) (1)](#off-topic--misplaced-networkinghardware-1)
    - [Previous Year Questions (1)](#previous-year-questions-1)
- [ER Diagram & Data Modeling (36)](#er-diagram--data-modeling-36)
  - [Previous Year Questions (11)](#previous-year-questions-11)
  - [Practice Questions (25)](#practice-questions-25)
- [Concurrency Control & Locking (30)](#concurrency-control--locking-30)
  - [Previous Year Questions (5)](#previous-year-questions-5)
  - [Practice Questions (25)](#practice-questions-25-1)
- [Transaction Management & ACID (28)](#transaction-management--acid-28)
  - [ACID Properties & Transaction Control (27)](#acid-properties--transaction-control-27)
    - [Previous Year Questions (15)](#previous-year-questions-15-1)
    - [Practice Questions (12)](#practice-questions-12)
  - [Off-topic / Misplaced (SQL Clause) (1)](#off-topic--misplaced-sql-clause-1)
    - [Previous Year Questions (1)](#previous-year-questions-1-1)
- [PL/SQL & Triggers (14)](#plsql--triggers-14)
  - [Previous Year Questions (7)](#previous-year-questions-7)
  - [Practice Questions (7)](#practice-questions-7)
- [Data Warehousing & Data Mining (13)](#data-warehousing--data-mining-13)
  - [Previous Year Questions (10)](#previous-year-questions-10)
  - [Practice Questions (3)](#practice-questions-3)
- [Indexing & Query Optimization (12)](#indexing--query-optimization-12)
  - [Previous Year Questions (7)](#previous-year-questions-7-1)
  - [Practice Questions (5)](#practice-questions-5)
- [SQL Joins (12)](#sql-joins-12)
  - [Previous Year Questions (4)](#previous-year-questions-4)
  - [Practice Questions (8)](#practice-questions-8)
- [Database Fundamentals & SQL (7)](#database-fundamentals--sql-7)
  - [SQL Query Writing Tasks (5)](#sql-query-writing-tasks-5)
    - [Previous Year Questions (5)](#previous-year-questions-5-1)
  - [Off-topic / Misplaced (Keys & Normalization Concepts) (2)](#off-topic--misplaced-keys--normalization-concepts-2)
    - [Previous Year Questions (2)](#previous-year-questions-2-1)
- [Database Connectivity (JDBC/ODBC) (5)](#database-connectivity-jdbcodbc-5)
  - [Previous Year Questions (5)](#previous-year-questions-5-2)

<!-- TOC END -->

---

## SQL Commands & Queries (130)

### SQL Commands & Query Writing (113)

#### Previous Year Questions (65)

1. **Which SQL command removes records from a table?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ALTER  
   B) DROP  
   C) DELETE  
   D) REMOVE

   answer: C — DELETE  
   explanation: DELETE removes selected rows; DROP removes a database object such as a table; ALTER changes its structure.

2. **Which SQL command is used to give user permission to access a table?** *[Senior Officer (IT) 2026 nipu bhai mcq 346], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam]*  
   (a) GRANT  
   (b) REVOKE  
   (c) COMMIT  
   (d) CREATE

   answer: a — GRANT
   explanation: GRANT gives privileges; REVOKE takes them back.

3. **The SQL statement that queries or reads data from a table is –** *[ICB Assistant Programmer 2017, Senior Officer (IT) 2026 nipu bhai mcq 348]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT

4. **Which SQL clause is used to filter rows (records) in a query?** *[Senior Officer (IT) 2026 nipu bhai mcq 348], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam]*  
   (a) SELECT  
   (b) WHERE  
   (c) ORDER BY  
   (d) GROUP BY

   answer: b — WHERE
   explanation: WHERE filters rows before grouping.

5. **Which symbol is used as a wildcard in SQL LIKE operator?** *[Senior Officer (IT) 2026 nipu bhai mcq 348], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam]*  
   (a) #  
   (b) %  
   (c) &  
   (d) @

   answer: b — %
   explanation: % matches any sequence of characters (and _ matches a single character).

6. **If you want to sort the results of a student list query based on their GPA from highest to lowest, which clause would you append?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 352], [Combined Bank Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam]*  
   (a) GROUP BY GPA ASC  
   (b) ORDER BY GPA DESC  
   (c) SORT BY GPA  
   (d) HAVING GPA HIGHEST

   answer: b — ORDER BY GPA DESC
   explanation: ORDER BY ... DESC sorts from highest to lowest.

7. **Which SQL command is used to retrieve data from a database?** *[Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam]*  
   (a) INSERT  
   (b) UPDATE  
   (c) SELECT  
   (d) DELETE

   answer: c — SELECT
   explanation: SELECT retrieves data from one or more tables.

8. **After groups have been established, SQL applies predicates in the HAVING Clause, allowing aggregate functions to be used.** *[Officer (IT) 2026 nipu bhai mcq 364]*  
   (a) Having  
   (b) Where  
   (c) With  
   (d) Select

   answer: a — Having  
   explanation: The HAVING clause is used to apply conditions after GROUP BY. It allows the use of aggregate functions such as SUM(), COUNT(), and AVG(), which cannot be used in the WHERE clause.

9. **Which language is used to manage databases?** *[Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam]*  
   (a) HTML  
   (b) SQL  
   (c) XML  
   (d) JAVA

   answer: b — SQL
   explanation: SQL is the standard language for managing relational databases.

10. **Which command is used to remove a table?** *[Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam]*  
   (a) DELETE  
   (b) DROP  
   (c) REMOVE  
   (d) Truncate

   answer: b — DROP
   explanation: DROP TABLE removes the table structure and its data.

11. **Which clause is executed first in an SQL query?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 347], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam]*  
   (a) WHERE  
   (b) SELECT  
   (c) FROM  
   (d) ORDER BY

   answer: c — FROM  
   explanation: Logical processing starts with FROM to build the source rows, then WHERE, GROUP BY, HAVING, SELECT and finally ORDER BY.

12. **Which of the following is a DML (Data Manipulation Language) command?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 345], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam]*  
   (a) CREATE  
   (b) DELETE  
   (c) DROP  
   (d) ALTER

   answer: b — DELETE  
   explanation: DELETE changes the rows inside a table, so it is DML; CREATE, DROP and ALTER change the structure and are DDL.

13. **Which of the following is a command of Data Definition Language (DDL)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 345], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam]*  
   (a) SELECT  
   (b) INSERT  
   (c) UPDATE  
   (d) CREATE

   answer: d — CREATE  
   explanation: CREATE defines a new database object, which is data definition; SELECT, INSERT and UPDATE work on the data itself.

14. **Which statements are used to create the database structure?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) DML  
   (b) DDL  
   (c) BNF  
   (d) None of these

   answer: b — DDL  
   explanation: Data Definition Language statements such as CREATE and ALTER build and change the structure of the database.

15. **Which of the following is not a DDL statement?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Create  
   (b) Alter  
   (c) Drop  
   (d) Select

   answer: d — Select  
   explanation: SELECT reads data and belongs to DML/DQL; CREATE, ALTER and DROP are DDL.

16. **Which clause is required in an SQL query for getting information from a database?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Update  
   (b) Select  
   (c) Create  
   (d) Isolation

   answer: b — Select  
   explanation: Every query that retrieves data must have a SELECT clause naming the columns wanted.

17. **Which of the following provides the ability to query information from the database and insert tuples into, delete tuples from, and modify tuples in the database?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) DML (Data Manipulation Language)  
   (b) DDL (Data Definition Language)  
   (c) Query  
   (d) Relational Schema

   answer: a — DML (Data Manipulation Language)  
   explanation: DML covers SELECT, INSERT, DELETE and UPDATE — all the operations on the rows themselves.

18. **CREATE TABLE employee (name VARCHAR, id INTEGER). What type of statement is this?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   a) DML  
   b) DDL  
   c) View  
   d) Integrity constraint

   answer: b — DDL  
   explanation: CREATE TABLE defines a new structure, which makes it a Data Definition Language statement.

19. **Which one of the followings sorts rows in SQL?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) SORT BY  
   b) ALIGN BY  
   c) ORDER BY  
   d) GROUP BY

   answer: c — ORDER BY  
   explanation: ORDER BY sorts the result rows; GROUP BY aggregates them instead.

20. **CREATE TABLE employee (name VARCHAR, id INTEGER) –What type of statement is this?** *[NPCBL 2023 nipu bhai mcq 345]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity Constraint

   answer: b — DDL

21. **Which one of the following sorts rows in SQL?** *[NPCBL (Software) 2023 nipu bhai mcq 347]*  
   (a) SORT BY  
   (b) ALIGN BY  
   (c) ORDER BY  
   (d) GROUP BY

   answer: c — ORDER BY

22. **To remove a relational table from SQL database, we use ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) Delete  
   (খ) Purge  
   (গ) Remove  
   (ঘ) Drop

   answer: ঘ — Drop  
   explanation: DROP TABLE removes the whole table and its structure; DELETE only removes rows.

23. **Which of the following command is a type of Data Definition language command?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
    a) Create  
    b) Update  
    c) Deleted  
    d) Select  

    answer: a — Create  
    explanation: CREATE defines a new object, which is DDL.

24. **Which one is the correct SQL statement to find the second highest mark from STUDENT database contains the marks of all students?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MAX(marks) from *STUDENT*  
   b) Select MAX(marks) from *STUDENT* WHERE marks IN (select MAX(marks) from *STUDENT*  
   c) select MAX(marks) from *STUDENT*  
   d) select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MIN(marks) from *STUDENT*

   answer: a — Select MAX(marks) from STUDENT WHERE marks NOT IN (select MAX(marks) from STUDENT)  
   explanation: Excluding the highest mark and then taking the maximum of what is left gives the second highest.

25. **Let transaction T1 has obtained a shared mode lock S on data item Q and transaction T2 has obtained an exclusive mode lock X on data item R. Consider the following statement. I: T1 can read Q but cannot write Q. II: T2 can read R but cannot write R. Which of the above statements is / are valid?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
    a) Only I  
    b) Only II  
    c) Both I and II  
    d) Neither I nor II

    answer: a — Only I  
    explanation: A shared lock allows reading but not writing, while an exclusive lock allows both reading and writing. So statement I is valid and statement II is invalid.

26. **Which of the following is not a DDL command?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Create  
   b) Drop  
   c) Alter  
   d) Update

   answer: d — Update  
   explanation: UPDATE modifies row data, so it is DML; CREATE, DROP and ALTER are DDL.

27. **When three or more AND & OR conditions are combined, it is easier to use the SQL keyword(s):** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) LIKE only  
   b) IN only  
   c) NOT IN only  
   d) Both IN and NOT IN

   answer: d — Both IN and NOT IN  
   explanation: IN and NOT IN collapse a long chain of OR or AND comparisons into one readable list.

28. **How to select all data from student table starting the name from letter 'r'?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) SELECT * FROM student WHERE name LIKE 'r%';  
   b) SELECT * FROM student WHERE name LIKE '%r%';  
   c) SELECT * FROM student WHERE name LIKE '%r';  
   d) SELECT * FROM student WHERE name LIKE '_r%';

   answer: a — SELECT * FROM student WHERE name LIKE 'r%';  
   explanation: The % wildcard after r matches any characters following it, so the pattern finds names starting with r.

29. **Which of the following are the five built-in functions provided by SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) COUNT, SUM, AVG, MAX, MIN  
   b) SUM, AVG, MIN, MAX, MULT  
   c) SUM, AVG, MULT, DIV, MIN  
   d) SUM, AVG, MIN, MAX, NAME

   answer: a — COUNT, SUM, AVG, MAX, MIN  
   explanation: These five are SQL's standard aggregate functions.

30. **What will be the output of the following SQL "Select ROUND (232.420, -2) AS Round Value?** *[Senior Officer (IT) 2021 nipu bhai mcq 366]*  
   (a) 240  
   (b) 200  
   (c) 233  
   (d) Syntax error

   answer: b — 200

31. **Which is not the steps of SQL Query processing?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Parsing  
   b) Translation  
   c) Optimization  
   d) None

   answer: d — None  
   explanation: Parsing, translation and optimization are all genuine stages of query processing, followed by evaluation.

32. **Which one is the Data Control Language (DCL) in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) Insert  
   b) Create  
   c) Drop  
   d) Grant

   answer: d — Grant  
   explanation: GRANT and REVOKE control privileges, which is what Data Control Language means.

33. **We can create a “View” of a relation using the “create view_name” command in SQL analyze the following information about view and find which option is correct-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) View is not visible to user  
   b) It is not a virtual table  
   c) It is not a part of the logical model  
   d) View cannot be updated

   answer: c — It is not a part of the logical model  
   explanation: A view is a virtual table defined on top of the logical schema; it is visible to users and many views are updatable.

34. **Consider the following “staff” table** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   | staff_name | staff_dep | city |  
   |---|---|---|  
   | Riaz | CSE | Dhaka |  
   | Toha | EEE | Rajshahi |  
   What should be the query to find the output like “Riaz(CSE)” from the staff table?  
   a) select staff_name || ‘(‘|| staff_dep ||’)’ FROM staff where city= ‘Dhaka’  
   b) select staff_name ‘(‘|| staff_dep ||’)’ FROM staff where city== ‘Dhaka’  
   c) select staff_name || ‘(‘|| staff_dep ’)’|| FROM staff where city= ‘Dhaka’  
   d) select staff_name || ‘(‘ staff_dep ||’)’ FROM staff where city= ‘Rajshahi’

   answer: a — select staff_name || '(' || staff_dep ||')' FROM staff where city= 'Dhaka'  
   explanation: || concatenates strings in SQL, and each literal needs its own || on both sides, with a single = for comparison.

35. **What is the maximum length of the “varchar” in the database?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) 35000  
   b) 100  
   c) 65535  
   d) 255

   answer: c — 65535  
   explanation: A MySQL row is limited to 65,535 bytes, which caps the length of a VARCHAR column.

36. **What is wrong statements for SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Non-procedural language  
   b) Input can be several tables  
   c) Output is always a single table  
   d) Output can be multiple table

   answer: d — Output can be multiple table  
   explanation: A SQL query may read many tables but always returns exactly one result table, so this statement is wrong.

37. **What is the advantage of using ‘case’ while doing the update operation?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) No proper sequence is required to maintain.  
   b) It is much easier to write code with ‘case’ keyword.  
   c) Update with ‘case’ provides significant time improvement.  
   d) None of these above.

   answer: c — Update with 'case' provides significant time improvement  
   explanation: One UPDATE with a CASE expression replaces several separate UPDATE statements, so the table is scanned once instead of many times.

38. **উল্লেখিত কোনটি Database aggregate এর function?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 349]*  
   A) where  
   B) sum  
   C) select  
   D) from

   answer: B — sum  
   explanation: SUM aggregates many rows into one value; WHERE, SELECT and FROM are clauses, not functions.

39. **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) BETWEEN  
   B) ANY  
   C) IN  
   D) COMPARE

   answer: B — ANY  
   explanation: ANY compares a value against every value a subquery returns and is true if the comparison holds for at least one of them. 

40. **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 124]*  
   (a) BETWEEN  
   (b) ANY  
   (c) IN  
   (d) COMPARE

   answer: a, c — BETWEEN; IN

41. **Which one is the data control language (DCL) in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 366]*  
   (a) insert  
   (b) create  
   (c) drop  
   (d) grant

   answer: d — grant

42. **In SQL, the ________ command is used to recompile a view.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)], [nipu bhai mcq clouditorg exam]*  
   A) COMPILE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

   answer: C — ALTER VIEW  
   explanation: ALTER VIEW ... COMPILE recompiles an invalidated view definition.

43. **Which one is database language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) DDL  
   B) DML  
   C) Both A & B  
   D) None

   answer: C — Both A & B  
   explanation: DDL defines the structure and DML manipulates the data — both are parts of the database language.

44. **Which one is design language?** *[BREB 2019 nipu bhai mcq 345]*  
   (a) DDL  
   (b) DML  
   (c) Both a & b  
   (d) None

   answer: a — DDL  
   explanation: DDL: Data Definition Language All DDL commands are auto-committed. That means it saves all the changes permanently in the database.

45. **The result of a SQL SELECT statement is a ________.** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 347]*  
   (a) file  
   (b) report  
   (c) table  
   (d) form

   answer: c — table

46. **All of the following logical connectives are included in SQL except—** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 347]*  
   (a) AND  
   (b) OR  
   (c) NOR  
   (d) NOT

   answer: c — NOR

47. **A major challenge in mixing SQL with a general-purpose language is mismatching in the ----** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 348]*  
   (a) Definition of data  
   (b) Manipulation of data  
   (c) Execution of data  
   (d) Output of data

   answer: d — Output of data

48. **In SQL, the-------command is used to recompile a view.** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 349]*  
   (a) COMPILE VIEW  
   (b) DEFINE VIEW  
   (c) ALTER VIEW  
   (d) CREATE VIEW

   answer: c — ALTER VIEW

49. **To remove the duplicate rows from the result of an SQL Select statement, the -- qualifier specified include.** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 350]*  
   (a) Only  
   (b) distinct  
   (c) Unique  
   (d) Single

   answer: b — distinct

50. **In SQL, aggregate functions can be used in the select list or the -------clause of a select Statement or subquery. They cannot be used in a--------clause.** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 352]*  
   (a) where, having  
   (b) having, where  
   (c) group by, having  
   (d) group by, where

   answer: b — having, where  
   explanation: Syntax:
   SELECT column_name(s)  
   FROM table_name  
   WHERE condition  
   GROUP BY column_name(s)  
   HAVING condition  
   ORDER BY column_name(s);  
   SQL:  
   SELECT COUNT(CustomerID) , Country FROM Customers  
   GROUP BY Country HAVING COUNT(CustomerID) >5;

51. **The SQL statement that requires or reads data from the table is-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) Select  
   B) Read  
   C) Query  
   D) None of the above

   answer: A — Select  
   explanation: SELECT is the statement that reads rows out of a table.

52. **Which of the following logical connectives is not included in SQL?** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) AND  
   B) OR  
   C) NOR  
   D) NOT

   answer: C — NOR  
   explanation: SQL provides AND, OR and NOT; there is no NOR connective.

53. **The result of a SQL SELECT statement is a ----** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) Report  
   B) form  
   C) file  
   D) table

   answer: D — table  
   explanation: A SELECT returns a result set arranged in rows and columns, which is itself a table.

54. **To remove the duplicate rows from the result of an SQL Select statement, the---- qualifier specified include.** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) only  
   B) distinct  
   C) unique  
   D) single

   answer: B — distinct  
   explanation: SELECT DISTINCT removes repeated rows from the result.

55. **The ________ clause is used to list the attributes desired in the result of a query.** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*  
   A) Where  
   B) Select  
   C) From  
   D) Distinct

   answer: B — Select  
   explanation: The SELECT clause lists the columns or expressions that appear in the result.

56. **In SQL, aggregate functions can be used in the select list or the ________ clause of a select statement or subquery. They cannot be used in a ________ clause.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) Where, having  
   B) Having, where  
   C) Group by, Having  
   D) Group by, Where

   answer: B — Having, where  
   explanation: Aggregates are computed after grouping, so they can appear in SELECT and HAVING but not in WHERE, which filters rows before grouping.

57. **Create table employee (name varchar, id integer). What type of statement is this?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 345], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 345]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

   answer: b — DDL

58. **CREATE TABLE EMPLOYEE (NAME VARCHAR, ID INTEGER). What type of statement is this?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 366]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

   answer: b — DDL

59. **To remove the duplicate rows from the result of an SQL Select statement, the ------ qualifier specified include.** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 366]*  
   (a) Only  
   (b) distinct  
   (c) Unique  
   (d) Single

   answer: b — distinct

60. **The SQL statement that queries or reads data from a table is --** *[ICB Assistant Programmer 2017 nipu bhai mcq 345]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT

61. **The SQL statement that queries or reads data from a table is —** *[ICB Assistant Programmer 2017 nipu bhai mcq 366]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT

62. **In SQL, the ________ command is used to recompile a view.** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) COMPLTE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

   answer: C — ALTER VIEW  
   explanation: ALTER VIEW is the command that recompiles an existing view.

63. **What is the full meaning of SQL?** *[BREB 2016 nipu bhai mcq 346]*  
   (a) Search and Query Language  
   (b) Simulation for Query Language  
   (c) Standard Query Language  
   (d) Structured Query Language

   answer: d — Structured Query Language

64. **You run a SELECT statement and multiple duplicate values are retrieved. What keyword can you use to retrieve only the non-duplicate data?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. DUPLICATE  
   b. SEPARATE  
   c. DISTINCT  
   d. INDEX

   answer: c — DISTINCT  
   explanation: DISTINCT keeps only one copy of each repeated row in the result.

65. **Which will delete all records from a table while keeping the table structure?** *[49th Special BCS nipu bhai mcq 365]*  
   (a) ALTER  
   (b) DELETE  
   (c) DROP  
   (d) TRUNCATE

   answer: d — TRUNCATE

#### Practice Questions (48)

1. **The database language that allows you to access or maintain data in a database** *[nipu bhai mcq 346]*  
   (a) DCL  
   (b) DML  
   (c) DDL  
   (d) All of the Mentioned

   answer: b — DML  
   explanation: DML- Data Manipulation Language- access or maintained Data

2. **A database language concerned with the definition of the whole database structure and schema is** *[nipu bhai mcq 346]*  
   (a) DCL  
   (b) DML  
   (c) DDL  
   (d) All of the Mentioned

   answer: c — DDL  
   explanation: Data Definition Language is used for the to define the data structure of the Table.

3. **Which of the following is the original purpose of SQL?** *[nipu bhai mcq 346]*  
   (a) To define the data structures  
   (b) To specify the syntax and semantics of SQL data definition language  
   (c) To specify the syntax and semantics of SQL manipulation language  
   (d) All of the above.

   answer: d — All of the above.
   explanation: SQL was designed to define data structures and to give the syntax and meaning of both its data definition and data manipulation parts.

4. **SQL can be used to:** *[nipu bhai mcq 347]*  
   (a) create database structures only.  
   (b) query database data only.  
   (c) modify database data only.  
   (d) All of the above can be done by SQL.

   answer: d — All of the above can be done by SQL.
   explanation: SQL can create structures (DDL), query data (SELECT) and change data (INSERT, UPDATE, DELETE).

5. **Which of the following do you need to consider when you make a table in SQL?** *[nipu bhai mcq 347]*  
   (a) Data types  
   (b) Primary keys  
   (c) Default values  
   (d) All of the above

   answer: d — All of the above
   explanation: When creating a table you choose each column's data type, the primary key and any default values.

6. **Which operator performs pattern matching?** *[nipu bhai mcq 348]*  
   (a) BETWEEN operators  
   (b) LIKE operator  
   (c) EXISTS operator  
   (d) None of these

   answer: b — LIKE operator  
   explanation: LIKE is a keyword that is used in the WHERE clause. Basically, LIKE allows us to do a search based operation on a pattern rather than specifying exactly what is desired (as in IN) or spell out a range (as in BETWEEN).
   The syntax is as follows:  
   SELECT "column_name"FROM "table_name"  
   WHERE "column_name" LIKE {PATTERN}  
   {PATTERN} often consists of wildcards. In SQL, there are two wildcards:  
   % (percent sign) represents zero, one, or more characters. _ (underscore) represents exactly one character.

   | Pattern | Meaning | Example | Result |
   |---|---|---|---|
   | % (percent) | Matches zero or more characters | WHERE name LIKE 'A%' | Names starting with A (e.g., Ali, Aman, Anika) |
   | _ (underscore) | Matches exactly one character | WHERE name LIKE 'J_n' | Names like Jan, Jon, Jun |
   | [] (brackets, in some DBs like SQL Server) | Matches any single character within the set/range | WHERE name LIKE '[CK]at' | Cat, Kat |
   | [^] or [!] | Matches any single character not in the set | WHERE name LIKE '[^C]at' | Bat, Mat (but not Cat) |
   | LIKE '%text%' | Finds value containing substring | WHERE name LIKE '%pa%' | Matches Ripa, panita, pantusha |
   | LIKE 'text%' | Finds value starting with substring | WHERE name LIKE 'Ram%' | Matches Ramesh, Ramen |
   | LIKE '%text' | Finds value ending with substring | WHERE name LIKE '%esh' | Matches priesh, Ganesh |

7. **Which SQL function is used to count the number of rows in a SQL query?** *[nipu bhai mcq 348]*  
   (a) COUNT()  
   (b) NUMBER()  
   (c) SUM()  
   (d) COUNT(\*)

   answer: d — COUNT(\*)  
   explanation: COUNT(\*) takes null value row into consideration.
   The ISO standard defines five (5) aggregate functions namely;  
   AVG():- Average of the column.  
   COUNT():- Number of records. The COUNT function returns the total number of values in the specified field. It works on both numeric and non-numeric data types.  
   MAX():- maximum of the column. The MAX function is the opposite of the MIN function. It returns the largest value from the specified table field.  
   MIN():- minimum of the column. The MIN function returns the smallest value in the specified table field.  
   SUM():- Sum of the column. SUM function which returns the sum of all the values in the specified column. SUM works on numeric fields only

8. **Which of the following group functions ignore NULL values?** *[nipu bhai mcq 349]*  
   (a) MAX  
   (b) COUNT  
   (c) SUM  
   (d) All of the above

   answer: d — All of the above
   explanation: Aggregate functions such as MAX, SUM and COUNT(column) skip NULL values (only COUNT(*) counts every row).

9. **________ removes all rows from a table without logging the individual row deletions.** *[nipu bhai mcq 349]*  
   (a) DELETE  
   (b) REMOVE  
   (c) DROP  
   (d) TRUNCATE

   answer: d — TRUNCATE  
   explanation: TRUNCATE statement is a Data Definition Language (DDL) operation that marks the extents of a table for deallocation.

10. **What operator tests column for the absence of data?** *[nipu bhai mcq 349]*  
   (a) EXISTS operator  
   (b) NOT operator  
   (c) IS NULL operator  
   (d) None of these

   answer: c — IS NULL operator  
   explanation: Always use IS NULL to look for NULL values. Syntax:
   SELECT "column_name" FROM "table_name"  
   WHERE "column_name" IS NULL

11. **NULL is** *[nipu bhai mcq 349]*  
   (a) the same as 0 for integer  
   (b) the same as blank for character  
   (c) the same as 0 for integer and blank for character  
   (d) not a value

   answer: d — not a value
   explanation: NULL means "unknown or missing"; it is not 0 and not a blank string.

12. **In SQL, which command(s) is(are) used to change a table's storage characteristics?** *[nipu bhai mcq 349]*  
   (a) ALTER TABLE  
   (b) MODIFY TABLE  
   (c) CHANGE TABLE  
   (d) All of the above

   answer: a — ALTER TABLE  
   explanation: To change the structure of the table we use ALTER TABLE. Syntax:
   ALTER TABLE "table_name"  
   ADD "column_name" datatype  
   OR  
   ALTER TABLE "table_name"  
   DROP COLUMN "column_name"

13. **Which of the SQL statements is correct?** *[nipu bhai mcq 350]*  
   (a) SELECT Username AND Password FROM Users  
   (b) SELECT Username, Password FROM Users  
   (c) SELECT Username, Password WHERE Username = 'user1'  
   (d) None of these

   answer: b — SELECT Username, Password FROM Users  
   explanation: Correct order of SELECT, FROM and WHERE clause is as follow:
   SELECT column_name1, column_name2, ....FROM table_name  
   WHERE condition  
   Note : DISTINCT is use to remove repeating data.  
   Summary  
   - The SQL WHERE clause is used to restrict the number of rows affected by a SELECT, UPDATE or DELETE query.  
   - The WHERE clause can be used in conjunction with logical operators such as AND and OR, comparison operators such as !=, = etc.  
   - When used with the AND logical operator, all the criteria must be met.  
   - When used with the OR logical operator, any of the criteria must be met.  
   - The key word IN is used to select rows matching a list of values.

14. **The SQL WHERE clause:** *[nipu bhai mcq 350]*  
   (a) limits the row data are returned.  
   (b) limits the column data that are returned.  
   (c) Both A and B are correct.  
   (d) Neither A nor B are correct.

   answer: a — limits the row data are returned.
   explanation: WHERE filters rows; the SELECT list decides which columns are returned.

15. **The HAVING clause does which of the following?** *[nipu bhai mcq 350]*  
   (a) Acts EXACTLY like a WHERE clause.  
   (b) Acts like a WHERE clause but is used for columns rather than groups.  
   (c) Acts like a WHERE clause but is used for groups rather than rows.  
   (d) Acts like a WHERE clause but is used for rows rather than columns.

   answer: c — Acts like a WHERE clause but is used for groups rather than rows.
   explanation: HAVING filters groups made by GROUP BY, while WHERE filters individual rows.

16. **What does the SQL function "LENGTH()" do?** *[nipu bhai mcq 352]*  
   (a) Adds two numbers together  
   (b) Concatenates two or more strings  
   (c) Converts a string to lowercase  
   (d) Returns the length of a string

   answer: d — Returns the length of a string  
   explanation: The LENGTH() function returns the number of characters in a string in SQL.

17. **Which SQL keyword is used to retrieve only unique values?** *[nipu bhai mcq 353]*  
   (a) DISTINCTIVE  
   (b) UNIQUE  
   (c) DISTINCT  
   (d) DIFFERENT

   answer: c — DISTINCT
   explanation: SELECT DISTINCT returns each different value only once.

18. **A command that lets you change one or more fields in a record is** *[nipu bhai mcq 353]*  
   (a) Insert  
   (b) Modify  
   (c) Look-up  
   (d) All of the above

   answer: b — Modify  
   explanation: Sometimes we need to change the data type of a column. To do this, we use the ALTER TABLE Modify Column command.
   Syntax: ALTER TABLE table_name  
   MODIFY column_name "New Data Type"

19. **SELECT SUBSTR('123456789', INSTR('abcabcabc', 'b'), 4) FROM DUAL;** *[nipu bhai mcq 353]*  
   (a) 6789  
   (b) 2345  
   (c) 1234  
   (d) 456789

   answer: b — 2345  
   explanation: INSTR Function:- The INSTR function in SQL is used to find the starting location of a pattern in a string. The syntax for the INSTR function is as follows:
   INSTR (str, pattern): Find the starting location of pattern in string str.  
   SUBSTR Function:- The Substring function in SQL is used to grab a portion of the stored data. The syntax for the SUBSTR function is as follows:  
   SUBSTR(str,pos,len): Starting with the position pos in string str select the characters upto the length len.In the above query,  
   INSTR('abcabcabc', 'b') outputs 2 as the starting location of pattern and 4 is length so start from 2 and total result = 2345 which is length 4

20. **Which SQL keyword is used to sort the result-set?** *[nipu bhai mcq 353]*  
   (a) SORT BY  
   (b) ORDER  
   (c) ORDER BY  
   (d) SORT

   answer: c — ORDER BY
   explanation: ORDER BY sorts the result set, ascending by default or descending with DESC.

21. **Table Employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement SELECT COUNT(\*) FROM Employee WHERE SALARY > ANY (SELECT SALARY FROM EMPLOYEE); So result is..** *[nipu bhai mcq 353]*  
   (a) 10  
   (b) 9  
   (c) 5  
   (d) 0

   answer: b — 9  
   explanation: ANY compares a value with each of the values in a list or results from a query and evaluates to true if the result of an inner query contains at least one row. ANY must be preceded by comparison operators (=, >, <, <=, >=, <>).
   Employee table has 10 records and each value in non-NULL. SALARY column is unique i.e different. So, in those 10 records one of the records will be minimum which cannot be greater than any nine value of the salary column. Hence the condition  
   WHERE SALARY > ANY (SELECT SALARY FROM employee) will be true nine times.  
   So, the COUNT(\*) outputs =9.

22. **Which of the following is TRUE about subqueries?** *[nipu bhai mcq 355]*  
   (a) Subqueries cannot be nested  
   (b) Subqueries must return single row only  
   (c) Non-correlated Subqueries are executed before outer query  
   (d) Subqueries cannot use aggregate functions

   answer: c — Non-correlated Subqueries are executed before outer query
   explanation: A non-correlated subquery does not depend on the outer query, so it runs once first and its result is used by the outer query.

23. **Which of the following is true about the result of a sub-query?** *[nipu bhai mcq 355]*  
   (a) The result of a sub-query is generally ignored when executed.  
   (b) The result of a sub-query doesn't give a result, it is just helpful in speeding up the main query execution  
   (c) The result of a sub-query is used by the main query.  
   (d) The result of a sub-query is always NULL

   answer: c — The result of a sub-query is used by the main query.
   explanation: The outer (main) query uses the value or rows returned by the subquery.

24. **How would you use a subquery in a SELECT statement to return values based on a column in another table?** *[nipu bhai mcq 355]*  
   (a) SELECT column1 FROM table1 WHERE column2 = (SELECT column2 FROM table2);  
   (b) SELECT column1 FROM table1 JOIN (SELECT column2 FROM table2) ON column1 = column2;  
   (c) SELECT column1 FROM table1 WHERE column2 IN (SELECT column2 FROM table2);  
   (d) SELECT column1, column2 FROM table1 WHERE column1 = (SELECT column2 FROM table2);

   answer: a — SELECT column1 FROM table1 WHERE column2 = (SELECT column2 FROM table2);  
   explanation: Here, a subquery is used in the WHERE clause to return values based on a column from another table.

25. **Which type of subquery is used when the inner query depends on the outer query and uses values from the outer query?** *[nipu bhai mcq 355]*  
   (a) Uncorrelated subquery  
   (b) Nested subquery  
   (c) Correlated subquery  
   (d) Self-contained subquery

   answer: c — Correlated subquery  
   explanation: A correlated subquery is used when the inner query depends on the outer query and references its values.

26. **Which of the following is updatable?** *[nipu bhai mcq 358]*  
   (a) View with a single defining table if view attributes contain the primary key or some other candidate key of the base relation.  
   (b) View defined on multiple tables using joins.  
   (c) View defined using grouping and aggregate functions.  
   (d) All of the above

   answer: a — View with a single defining table if view attributes contain the primary key or some other candidate key of the base relation.
   explanation: A view on a single table that includes a key of the base table can be updated, because each view row maps to exactly one base row.

27. **Which of the following is correct statement about SQL?** *[nipu bhai mcq 358]*  
   (a) Data Control Language provides facilities to retrieve data.  
   (b) Data Manipulation Language can delete all records and tables in a database.  
   (c) Data Definition Language provides facilities to add more data into a database while providing integrity of data.  
   (d) Data Definition Language provides facilities to modify structures of tables.

   answer: d — Data Definition Language provides facilities to modify structures of tables.
   explanation: DDL commands such as ALTER TABLE change the structure of tables.

28. **Which of the following is correct?** *[nipu bhai mcq 359]*  
   (a) An SQL query automatically eliminates duplicates.  
   (b) An SQL query will not work if there are no indexes on the relations.  
   (c) SQL permits attribute names to be repeated in the same relation.  
   (d) None of the above

   answer: d — None of the above
   explanation: SQL keeps duplicates unless DISTINCT is used, works without indexes, and does not allow two attributes with the same name in one relation.

29. **In SQL, relations can contain null values, and comparisons with null values are treated as unknown. Which of the following pairs is not equivalent?** *[nipu bhai mcq 359]*  
   (a) x = 5 not (not (x = 5))  
   (b) x = 5; x > 4 and x < 6, where x is an integer  
   (c) x ≠ 5 not (x=5)  
   (d) None of the above

   answer: c — x ≠ 5 not (x=5)  
   explanation: Considering each of the given pairs:
   x = 5; false not (not (x = 5)) = not(not(false));  
   false  
   x = 5, false x > 4 and x < 6 = false and false  
   = false  
   x ≠ 5, false not (x > 5) = not(false): true

30. **Which of the following is true of the data manipulation language (DML)?** *[nipu bhai mcq 359]*  
   (a) It refers to data using physical addresses.  
   (b) It cannot interface with high-level programming language.  
   (c) It is used to define the physical characteristics of each record.  
   (d) None of the above

   answer: d — None of the above
   explanation: DML works with logical data (not physical addresses), can be embedded in high-level languages, and does not define physical storage, so none applies.

31. **Consider the following statements:** *[nipu bhai mcq 359]*  
   S₁ : We can use IN in place of = ANY.
   S₂ : We can use IN in place of = ALL.
   Which one of the following is true?

   (a) S₁ is true  
   (b) S₂ is true  
   (c) Both S₁ and S₂ are true  
   (d) None of the above

   answer: a — S₁ is true  
   explanation: 'IN' can be used in place of ANY but not in place of ALL. Because IN will return true if at least one of the values in the set return true.

32. **In SQL, which command is used to issue multiple CREATE TABLE, CREATE VIEW and GRANT statements in a single transaction?** *[nipu bhai mcq 371]*  
   (a) CREATE PACKAGE  
   (b) CREATE SCHEMA  
   (c) CREATE CLUSTER  
   (d) All of the mentioned

   answer: b — CREATE SCHEMA  
   explanation: The CREATE SCHEMA statement in SQL allows for the creation of multiple tables and views, and the execution of multiple GRANT statements within a single transaction. This provides a way to define a logical group of database objects and their associated permissions in a single, atomic operation.

33. **Which character function can be used to return a specific portion of a character string?** *[nipu bhai mcq 371]*  
   (a) INSTR  
   (b) SUBSTRING  
   (c) SUBSTR  
   (d) POS

   answer: c — SUBSTR  
   explanation: The character function used to return a specified portion of a character string is SUBSTR (or SUBSTRING in some database systems).

34. **Query ___ is the activity performed in extracting data from the database.** *[nipu bhai mcq 371]*  
   (a) Result  
   (b) Inhibition  
   (c) System  
   (d) Processing

   answer: d — Processing  
   explanation: Query Processing is the activity performed in extracting data from the database.

35. **In SQL, which command(s) is/are used to change a table’s storage characteristics?** *[nipu bhai mcq 372]*  
   (a) ALTER TABLE  
   (b) MODIFY TABLE  
   (c) CHANGE TABLE  
   (d) All of the Mentioned

   answer: a — ALTER TABLE  
   explanation: This is the standard SQL command used for modifying the structure of an existing table. This includes operations such as adding, dropping, or modifying columns, adding or dropping constraints, and, crucially, changing storage characteristics like table type (e.g., changing from MyISAM to InnoDB in MySQL), compression settings, or other physical storage parameters.
   MODIFY TABLE and CHANGE TABLE:  
   While some database systems might have specific keywords or clauses that resemble these (e.g., MODIFY COLUMN or CHANGE COLUMN within an ALTER TABLE statement), they are not standalone SQL commands for altering a table's storage characteristics. The primary command remains ALTER TABLE.  
   Therefore, the correct answer is a) ALTER TABLE

36. **If the salary column contains NULL values, which statement is correct?** *[nipu bhai mcq 374]*  
   (a) NULL values are counted  
   (b) NULL values are treated as zero  
   (c) NULL values are ignored  
   (d) Query returns error

   answer: c — NULL values are ignored  
   explanation: - Any comparison with NULL results in UNKNOWN
   - WHERE clause selects only TRUE  
   - NULL rows are ignored

37. **After groups have been established, SQL applies predicates in the ________ clause, allowing aggregate functions to be used.** *[nipu bhai mcq clouditorg exam]*  
   (a) Having  
   (b) Where  
   (c) With  
   (d) Select

   answer: a — Having
   explanation: The HAVING clause is used to apply conditions after GROUP BY. It allows the use of aggregate functions such as SUM(), COUNT(), and AVG(), which cannot be used in the WHERE clause.

38. **Which SQL command removes a table's structure and data completely?** *[nipu bhai mcq clouditorg exam]*  
   (a) TRUNCATE  
   (b) DELETE  
   (c) DROP  
   (d) REMOVE

   answer: c — DROP
   explanation: DROP TABLE deletes the table definition along with its data.

39. **Which SQL clause is used to filter groups created by GROUP BY?** *[nipu bhai mcq clouditorg exam]*  
   (a) ORDER BY  
   (b) WHERE  
   (c) LIMIT  
   (d) HAVING

   answer: d — HAVING
   explanation: WHERE filters rows before grouping; HAVING filters groups after aggregation.

40. **Query replacement: SELECT name FROM instructor1 WHERE salary\<=100000 AND salary>=90000** *[nipu bhai mcq clouditorg exam]*  
   (a) salary BETWEEN 100000 AND 90000  
   (b) salary BETWEEN 90000 AND 100000 (instructor|)  
   (c) salary BETWEEN 90000 AND 100000 (instructor1)  
   (d) salary\<=90000 AND salary>=100000

   answer: c — salary BETWEEN 90000 AND 100000 (instructor1)
   explanation: Correct BETWEEN range is lower to higher.

41. **Command used to remove/delete a relation from SQL database** *[nipu bhai mcq clouditorg exam]*  
   (a) Delete  
   (b) Drop  
   (c) Remove  
   (d) All of the above

   answer: b — Drop
   explanation: DROP removes schema objects such as table/relation.

42. **SQL stands for** *[nipu bhai mcq clouditorg exam]*  
   (a) Standard query language  
   (b) Sequential query language  
   (c) Structured query language  
   (d) Server-side query language

   answer: c — Structured query language
   explanation: SQL expands to Structured Query Language.

43. **Which statement possibly contains an error?** *[nipu bhai mcq clouditorg exam]*  
   (a) select \* from emp where empid = 10003;  
   (b) select empid from emp where empid = 10006;  
   (c) select empid from emp;  
   (d) select empid where empid = 1009 and Lastname = 'GELLER';

   answer: d — select empid where empid = 1009 and Lastname = 'GELLER';
   explanation: Option D misses FROM clause.

44. **LIKE blank to match dept_name ending with "Computer Science"** *[nipu bhai mcq clouditorg exam]*  
   (a) &  
   (b) _  
   (c) %  
   (d) $

   answer: c — %
   explanation: % wildcard is used for pattern matching.

45. **ORDER BY salary ____, name ____ for high-to-low salary and A-Z name** *[nipu bhai mcq clouditorg exam]*  
   (a) Ascending, Descending  
   (b) Asc, Desc  
   (c) Desc, Asc  
   (d) All of the above

   answer: c — Desc, Asc
   explanation: Correct ordering is salary DESC then name ASC.

46. **Which is a Data Manipulation Command?** *[nipu bhai mcq clouditorg exam]*  
   (a) Create  
   (b) Alter  
   (c) Delete  
   (d) All of the above

   answer: c — Delete
   explanation: DELETE is a DML command.

47. **Which is a Data Definition Language command?** *[nipu bhai mcq clouditorg exam]*  
   (a) Create  
   (b) Update  
   (c) Delete  
   (d) Merge

   answer: a — Create
   explanation: CREATE is DDL.

48. **Command used to delete an existing row in a table** *[nipu bhai mcq clouditorg exam]*  
   (a) Delete  
   (b) Update  
   (c) Insert  
   (d) None of the above

   answer: a — Delete
   explanation: DELETE removes rows.

### SQL Query Output Analysis & Tracing (9)

#### Previous Year Questions (9)

1. **Table employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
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
   explanation: The subquery returns every salary including the row's own, and no value can be greater than itself, so no row qualifies.

2. **The SQL statement** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
   ```sql
   SELECT ROUND (45.926, -1) FROM DUAL;
   ```
   a) is illegal  
   b) prints garbage  
   c) prints 045.926  
   d) prints 50

   answer: d — prints 50  
   explanation: A negative second argument rounds to the left of the decimal point, so -1 rounds 45.926 to the nearest ten, giving 50.

3. **What does this query do?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*
   ```sql
   SELECT employee_number, name FROM
   employees AS Parent WHERE salary> (SELECT AVG (salary)
   FROM employee WHERE department= Parent department) ,
   ```
   a) Finds the name and ID of employees who get more than average  
   b) Finds the employee's name and ID of those who gets more than average salaries of all the departments' salaries.  
   c) Finds the name and ID of employees who get more than average salaries of his own department.  
   d) None

   answer: c — Finds the name and ID of employees who get more than average salaries of his own department  
   explanation: The correlated subquery re-computes the average for each row's own department, so the comparison is department by department.

4. **What will be the output of the following SQL "Select Round (232.420, -2) AS Round Value"?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*  
   (a) 240  
   (b) 200  
   (c) 233  
   (d) Syntax error

   answer: b — 200  
   explanation: -2 rounds to the nearest hundred, and 232.420 is closer to 200 than to 300.

5. **Table Employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
   ```sql
   SELECT COUNT(*) FROM Employee WHERE SALARY > ANY (SELECT SALARY FROM EMPLOYEE);
   ```
   prints  
   a. 0  
   b. 5  
   c. 9  
   d. 10

   answer: c — 9  
   explanation: "> ANY" means greater than at least one salary, which every row satisfies except the smallest, leaving 9 of the 10.

6. **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 91 (ET: N/A)]*  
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
   explanation: COUNT(*) gives 4, while AVG for F101 is 2, SUM for 2021-03-16 is 3 and MAX quantity is 3.

7. **Consider the following relational data table, Employee. Now, find the output for the following SQL Statement?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
   ```sql
   SELECT COUNT (*) FROM Employee, Employee, Employee
   ```
   a. 4  
   b. 27  
   c. 32  
   d. 64

   answer: d — 64  
   explanation: Listing the table three times makes a Cartesian product, so the count is n³; with 4 rows in Employee that is 64. 

8. **Consider the following Employee Table and the SQL query given:** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*  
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
   explanation: Only the rows with work_hour above 6 survive the WHERE, leaving ids 1 and 2 (id 3 has exactly 6), so grouping gives 2 rows.

9. **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*  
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
   explanation: COUNT(*) returns 4, beating AVG for F101 (2), SUM on 2020-10-16 (3) and MAX quantity (3).

### Off-topic / Misplaced (DBMS & Relational Concepts) (8)

#### Previous Year Questions (8)

1. **Assume that in a table named “student” the cgpa is calculated using the all course’s gpa. What kind of attribute cgpa is?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Multivalued  
   b) Derived  
   c) Simple  
   d) Composite

   answer: b — Derived  
   explanation: CGPA is computed from the individual course GPAs rather than stored independently, so it is a derived attribute.

2. **The ________ operation, denoted by -, allows us to find tuples that are in one relation but are not in another.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Union  
   b) Set-difference  
   c) Difference  
   d) Intersection

   answer: b — Set-difference  
   explanation: The set-difference operator (-) returns the tuples present in the first relation and absent from the second.

3. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) Primary Key  
   B) Foreign Key  
   C) Entity  
   D) Relation

   answer: A — Primary Key  
   explanation: A primary key must be unique and not null, so it identifies each row exactly once.

4. **What is a tuple?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Another name for a table in an RDBMS  
   b. A row or record in a database table  
   c. An attribute attached to a record  
   d. Another name for the key linking different table in a database

   answer: b — A row or record in a database table  
   explanation: In relational terms a tuple is one row of a relation.

5. **The primary key is selected from the ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Candidate keys  
   b. Composite keys  
   c. Determinants  
   d. Foreign keys

   answer: a — Candidate keys  
   explanation: All the attributes that could uniquely identify a row are candidate keys, and the designer picks one of them as the primary key.

6. **A transaction for which all committed changes are permanent is called ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Atomic  
   b. Consistent  
   c. Isolated  
   d. Durable

   answer: d — Durable  
   explanation: Durability guarantees committed changes survive crashes and power loss.

7. **Which of the following locks the item from access of any type?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Implicit lock  
   b. Explicit lock  
   c. Exclusive lock  
   d. Shared lock

   answer: c — Exclusive lock  
   explanation: An exclusive (write) lock blocks every other transaction from reading or writing the item.

8. **Microsoft Access is a ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. RDBMS  
   b. OODBMS  
   c. ORDBMS  
   d. All of these

   answer: a — RDBMS  
   explanation: Microsoft Access stores data in related tables with keys, which makes it a relational database management system.

## DBMS Concepts & Architecture (83)

### DBMS Concepts, Architecture & Administration (64)

#### Previous Year Questions (31)

1. **Which technique distributes database data across multiple nodes?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Normalization  
   B) Caching  
   C) Sharding  
   D) Indexing

   answer: C — Sharding  
   explanation: Sharding horizontally splits a dataset into smaller parts and distributes them across database servers.

2. **Whis is a relational databased management system (RDBMS)?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) MySQL  
    খ) Python  
    গ) Java  
    ঘ) Linux

    answer: ক — MySQL  
    explanation: `MySQL` হলো একটি জনপ্রিয় Relational Database Management System (RDBMS)। Python ও Java হলো প্রোগ্রামিং ভাষা এবং Linux হলো অপারেটিং সিস্টেম।

3. **Data about data is called-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [nipu bhai mcq clouditorg exam]*  
   (a) Data dictionary  
   (b) Data bank  
   (c) Meta Data  
   (d) Warehouse

   answer: c — Meta Data  
   explanation: Metadata describes other data — column names, types, sizes and constraints — rather than the values themselves.

4. **Which level of abstraction specifies the data and relationships between data?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Conceptual Level (Logical Level)

   answer: Conceptual Level (Logical Level)  
   explanation: The conceptual level describes what data is stored and how the items relate, hiding the physical storage details from the user.

5. **Which of the following is not a function of a database administrator?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Database the design  
   b) Backing up the database  
   c) Query processing  
   d) User coordination

   answer: c — Query processing  
   explanation: Query processing is done automatically by the DBMS engine; the DBA designs the schema, takes backups and manages users.

6. **Assume that you want to improve database performance and willing to see the amount of swap space. Which command you can use in LINUX OS environment?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Lsps -a  
   b) Swapinfo -m  
   c) Swapon -s  
   d) Swap -l and Swap -s

   answer: c — Swapon -s  
   explanation: swapon -s lists each swap area with its size and usage on Linux.

7. **In oracle to change the DB_Block_size parameter, you need to-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Re-create the database  
   b) Alter the database  
   c) Move database to temporary  
   d) Update the table types of the database

   answer: a — Re-create the database  
   explanation: DB_BLOCK_SIZE is fixed when the database is created and cannot be altered afterwards, so the database must be rebuilt.

8. **Which of the following controls the execution of application program and UI in two tier client/server architecture?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Modulation side  
   b) Server side  
   c) Host side  
   d) None of the above

   answer: c — Host side  
   explanation: In a two-tier design the client host runs the user interface and application logic while the server only manages the data. 

9. **LGWR process writes information into-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) Database files  
   b) Control Files  
   c) Redo log Files  
   d) All of the above

   answer: c — Redo log Files  
   explanation: The Log Writer flushes the redo log buffer to the online redo log files so committed changes can be recovered.

10. **Data integrity problems in a DBMS is caused due to-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Missing Data  
   b) Data inconsistency  
   c) Data Redundancy  
   d) Security constraints

   answer: c — Data Redundancy  
   explanation: When the same fact is stored in several places, updating one copy and not the others leaves the database inconsistent.

11. **A collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints, is known as-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Data organization  
   b) Data Binding  
   c) Data schemas  
   d) Data models

   answer: d — Data models  
   explanation: A data model is the set of concepts used to describe data, relationships, semantics and constraints.

12. **Which is the oracle component that contains the memory structures and background process?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Instance  
   b) Server  
   c) SGA  
   d) Database files

   answer: a — Instance  
   explanation: An Oracle instance is the SGA memory structures plus the background processes; the database is the files on disk.

13. **The three different application logic components are which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Presentation, Client, and Storage  
   b) Presentation, Client, and Processing  
   c) Presentation, Processing, and Storage  
   d) Presentation, Processing, and Network

   answer: c — Presentation, Processing, and Storage  
   explanation: Application logic splits into the presentation layer, the processing (business logic) layer and the data storage layer.

14. **Of the functions provided by a DBMS. Which of the following is a means for achieving protection for data confidentiality?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Checking referential constraints when the data is updated  
   b) Managing a transaction that combines a series of processes as a logical Unit.  
   c) Managing the data access rights of users.  
   d) Placing an exclusive lock on the data before it is updated

   answer: c — Managing the data access rights of users  
   explanation: Confidentiality is protected by granting each user only the privileges they need; the other options address integrity or concurrency.

15. **Oracle materialized views or SNAPSHOTS is used-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Hiding data from users  
   b) Dynamic data replication  
   c) Table Space Reduction  
   d) Data Abstraction

   answer: b — Dynamic data replication  
   explanation: A materialized view stores a physical copy of a query result and refreshes it, which is how snapshots replicate data between sites.

16. **A distributed database has which of the following advantages over a centralized database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Software cost  
   b) Software complexity  
   c) Slow Response  
   d) Modular growth

   answer: d — Modular growth  
   explanation: A distributed database lets new sites and servers be added incrementally without redesigning the whole system.

17. **In Oracle DBMS, LGWR process is a-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

   answer: b — Background Process  
   explanation: LGWR is one of Oracle's mandatory background processes, started with the instance.

18. **Which one of the following is a No-SQL Database?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Senior Officer (IT) 2021 nipu bhai mcq 366], [nipu bhai mcq clouditorg exam]*  
   (a) MongoDB  
   (b) CasperDB  
   (c) ZBase  
   (d) All of the above

   answer: a — MongoDB  
   explanation: MongoDB is a document-oriented NoSQL database; CasperDB and ZBase are not standard products.

19. **Which one of the following statements is true with respect to a Database Management System?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) Super key and candidate keys are similar  
   (b) Candidate keys and Unique Keys are similar  
   (c) Unique Keys and Primary Keys are similar  
   (d) Candidate keys and Primary keys are similar

   answer: b — Candidate keys and Unique Keys are similar  
   explanation: Every candidate key uniquely identifies a row and is enforced by a UNIQUE constraint; a super key need not be minimal and a primary key is just the one candidate key chosen. 

20. **In Oracle DBMS, the LGWR process is a** *[Senior Officer (IT) 2021 nipu bhai mcq 366]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

   answer: b — Background Process

21. **The collection of information stored in the database at a particular moment is called-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) Schema  
   b) Instance  
   c) Relation  
   d) Record

   answer: b — Instance  
   explanation: A schema is the design, while the instance is the actual data held at a given moment.

22. **Running the given task in less time by increasing the degree of parallelism in DBMS is called ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*  
   a) scale up  
   b) roll up  
   c) speedup  
   d) Data Warehouse

   answer: c — speedup  
   explanation: Speedup means finishing the same task faster by adding parallel resources; scale-up means handling a larger task in the same time.

23. **First file of database is most useful for_____.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 366]*  
   (a) Large scale users  
   (b) Banking  
   (c) Small-group situation  
   (d) Chain stores

   answer: c — Small-group situation

24. **Which of the following term refers to the degree to which data in a database system are accurate and correct?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*  
   A) Data integrity  
   B) Data security  
   C) Data Validity  
   D) None of these

   answer: A — Data integrity  
   explanation: Data integrity means the stored data is accurate, consistent and valid throughout its life.

25. **Which one is an example of DBMS?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. MS word  
   B. MS Excel  
   C. C++  
   D. MS Access

   answer: D — MS Access  
   explanation: MS Access is a relational database management system; Word and Excel are office applications and C++ is a language.

26. **In the hypermedia database, information bits are stored in the form of:** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Cubes  
   (b) Nodes  
   (c) Signals  
   (d) Symbols

   answer: b — Nodes  
   explanation: Hypermedia stores information in nodes that are joined by links the user can follow.

27. **Data directory contains detail of-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Data structure  
   B) Data flows  
   C) Data store  
   D) None

   answer: A — Data structure  
   explanation: The data dictionary or directory records the definitions of the data — names, types, lengths and structure.

28. **Which of the following terms refers to the degree to which data in a database system are accurate and correct?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Data integrity  
   B) Data security  
   C) Data validity  
   D) None of the above

   answer: A — Data integrity  
   explanation: Integrity is the measure of how accurate and correct the data in the database is.

29. **The following are functions of a DBMS except ________** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) creating and processing forms  
   B) creating databases  
   C) processing data  
   D) administrating databases

   answer: A — creating and processing forms  
   explanation: Forms belong to the application front end; the DBMS creates databases, processes data and supports administration.

30. **RDBMS stands for------** *[SBI 2008 nipu bhai mcq 324]*  
   (a) Relational Database Management System  
   (b) Rational Development of Bank Management Software  
   (c) Regulation of Database & Management Structure  
   (d) None of this

   answer: a — Relational Database Management System

31. **Which one below is an example of a NoSQL database?** *[49th Special BCS nipu bhai mcq 365]*  
   (a) MySQL  
   (b) MongoDB  
   (c) Oracle  
   (d) PostgreSQL

   answer: b — MongoDB

#### Practice Questions (33)

1. **What is the primary difference between a file system and a DBMS in terms of data organization?** *[nipu bhai mcq 324]*  
   (a) File systems primarily manage data in a hierarchical structure of files and directories, while DBMSs manage structured data with defined relationships.  
   (b) File systems offer advanced querying capabilities, while DBMSs are limited to simple file retrieval.  
   (c) DBMSs focus solely on storing images and multimedia, while file systems handle text files.  
   (d) File systems provide robust data security features, which are absent in DBMSs.

   answer: a — File systems primarily manage data in a hierarchical structure of files and directories, while DBMSs manage structured data with defined relationships.
   explanation: A file system stores data as files in folders, while a DBMS stores structured data with defined relationships and constraints.

2. **Redundancy is dangerous as it is a potential threat to data** *[nipu bhai mcq 324]*  
   (a) Integrity  
   (b) Consistency  
   (c) Sufficiency  
   (d) Both (a) and (b) above

   answer: d — Both (a) and (b) above  
   explanation: Redundancy is dangerous as it is a potential threat to data integrity as well as data consistency.

3. **Controlling redundancy in a database management system helps to** *[nipu bhai mcq 325]*  
   (a) Avoid duplication of effort.  
   (b) Avoid unnecessary wastage of storage space  
   (c) Avoid inconsistence among data.  
   (d) All of the above

   answer: d — All of the above
   explanation: Less redundancy means less repeated work, less wasted storage and fewer inconsistent copies of data.

4. **Which of the following is not usually part of the responsibilities of a database administrator?** *[nipu bhai mcq 325]*  
   (a) Approving structural changes to the database.  
   (b) Designing data entry screens.  
   (c) Ensuring that an adequate back-up regime is in place.  
   (d) Issuing accounts to users and monitoring the performance of the system.

   answer: b — Designing data entry screens.  
   explanation: DBA manages structure, backup, security.

5. **A specific example where physical data independence would not hold is** *[nipu bhai mcq 325]*  
   (a) When data file is changed from an unordered file to a sorted file.  
   (b) When an additional access structure, (example, an index) is created for a relation.  
   (c) When DBA decides to store the data in a B tree.  
   (d) When the user writes an application program to join tables.

   answer: d — When the user writes an application program to join tables.  
   explanation: physical data independence means storage changes should not affect program.

6. **Data Independency in DBMS is known as** *[nipu bhai mcq 325]*  
   (a) Data modeling  
   (b) Data hiding  
   (c) Data capturing  
   (d) Data consistency

   answer: b — Data hiding
   explanation: Data independence hides how and where data is stored from the users and programs, so it is also called data hiding.

7. **The database environment has all of the following components except** *[nipu bhai mcq 325]*  
   (a) Users  
   (b) Separate files  
   (c) Database  
   (d) Database administration

   answer: b — Separate files
   explanation: A database environment has users, the database and its administration; separate stand-alone files belong to the older file-processing approach.

8. **The way a particular application views the data from the database that the application uses is a** *[nipu bhai mcq 325]*  
   (a) Module  
   (b) Relational  
   (c) Schema  
   (d) Subschema

   answer: d — Subschema  
   explanation: A subschema define a subset of schema, used by application to access only needed data.

9. **A data dictionary doesn't provide information about** *[nipu bhai mcq 325]*  
   (a) Where data is located  
   (b) The size of the disk storage disk  
   (c) Who owns or is responsible for the data.  
   (d) How the data is used.

   answer: b — The size of the disk storage disk  
   explanation: Data dictionary provide information about: Where data is located. How data is used. Who is responsible for data.

10. **The database administrator is, in effect, the coordinator between the — and the —** *[nipu bhai mcq 325]*  
   (a) DBMS; database  
   (b) Application program; database  
   (c) Database; users  
   (d) Application programs; users

   answer: c — Database; users
   explanation: The DBA links the users' needs to the database, managing access, structure and performance.

11. **Which of the following is not an advantage of the database approach?** *[nipu bhai mcq 326]*  
   (a) Elimination of the data redundancy  
   (b) Ability to associate related data  
   (c) Increased security  
   (d) All of the above are advantages

   answer: d — All of the above are advantages
   explanation: Removing redundancy, linking related data and better security are all advantages of the database approach.

12. **What does the data dictionary identify?** *[nipu bhai mcq 326]*  
   (a) Field names  
   (b) Field types  
   (c) Field formates  
   (d) All of the above

   answer: d — All of the above  
   explanation: Data dictionary identify field names, types and formats.

13. **Which is one function of a database management system (DBMS)?** *[nipu bhai mcq 326]*  
   (a) Ensuring usability  
   (b) Identifying what a user needs  
   (c) Deciding what to do with legacy systems  
   (d) Preventing errors arising, while enabling multiple, simultaneous users

   answer: d — Preventing errors arising, while enabling multiple, simultaneous users
   explanation: A DBMS controls concurrent access so that many users can work at the same time without corrupting the data.

14. **Which of the following best describes the internal level of the ANSI/SPARC three level architecture?** *[nipu bhai mcq 326]*  
   (a) The internal level is concerned with the layout of records and their locations within disk blocks.  
   (b) The internal level is concerned with the data as seen by individuals internal to the enterprise.  
   (c) The internal level is concerned with the users view of the data.  
   (d) The internal level provides a conceptual view of the data structure.

   answer: a — The internal level is concerned with the layout of records and their locations within disk blocks.
   explanation: The internal (physical) level describes how records are stored on disk and where they are placed in blocks.

15. **Manager's salary details are hidden from the employee. This is** *[nipu bhai mcq 330]*  
   (a) Conceptual level data hiding  
   (b) Physical level data hiding  
   (c) External level data hiding  
   (d) None of the above

   answer: c — External level data hiding  
   explanation: External level: It is the user's view of the database. Conceptual level: It is the logical structure of the entire database as seen by DBA. Physical level: Physical schema describes details of how data is stored: files, indices etc. on the random access disk system.

16. **____ is a database management system which supports multiple users concurrently.** *[nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) distributed database system  
   (b) multiuser database system  
   (c) single-user database system  
   (d) centralized database system

   answer: b — multiuser database system  
   explanation: A multiuser database system allows multiple users to access and manipulate the same database simultaneously. This is crucial for applications where many people need to work with shared data, such as in a business setting with multiple employees accessing customer information or a large online project with many collaborators.
   Other options are incorrect:  
   a) distributed database system: A distributed database system spreads the database across multiple computers in a network.  
   c) single-user database system: A single-user database system is designed for use by only one user at a time. This is often used for personal applications or small, simple databases.  
   d) centralized database system: While the term "centralized" might suggest a single location, it doesn't necessarily preclude multi-user access.

17. **What is the main limitation of hierarchical Databases?** *[nipu bhai mcq 371]*  
   (a) Limited capacity (unable to hold much data)  
   (b) Limited flexibility in accessing data  
   (c) Overhead associated with maintaining indexes  
   (d) The performance of the database is poor

   answer: b — Limited flexibility in accessing data  
   explanation: Hierarchical databases have a strict one-to-many relationship structure, meaning a child record can only have one parent record. This limits the ability to represent complex relationships like many-to-many or relationships where a record can have multiple parents. This inflexibility makes it difficult to query data that involves complex relationships, especially when compared to relational databases which allow for more flexible connections between tables.
   Other options are incorrect:  
   a) Limited capacity (unable to hold much data):  
   While hierarchical databases might not be as scalable as relational databases, capacity is not the primary limitation. The structural limitations of the hierarchical model are the bigger issue.  
   c) Overhead associated with maintaining indexes:  
   Indexing is a general optimization technique that can improve performance in any database system, not just hierarchical ones. While maintaining indexes can incur some overhead, it's not a fundamental limitation inherent to the hierarchical structure itself.  
   d) The performance of the database is poor:  
   Performance can be an issue in hierarchical databases, but it's more related to the complexity of queries on complex relationships rather than the inherent performance of the database itself. Scalability issues can also contribute to performance problems in large hierarchical databases. However, for simple, hierarchical queries, the performance can be reasonable.

18. **Initial queries from users are translated into a ____ database language such as SQL.** *[nipu bhai mcq 372]*  
   (a) Low-level  
   (b) Medium-level  
   (c) High-level  
   (d) None

   answer: c — High-level  
   explanation: SQL (Structured Query Language) is considered a high-level language because it is designed to be more human-readable and abstract, allowing users to interact with databases using commands that resemble natural language. This contrasts with low-level languages, which are closer to machine code and require a deeper understanding of computer architecture. The database system then translates these high-level SQL queries into lower-level operations for execution.

19. **Which of the following is not a function of DBA?** *[nipu bhai mcq 372]*  
   (a) Network maintenance  
   (b) Routine maintenance  
   (c) Defining the schema  
   (d) Data access through authorization

   answer: a — Network maintenance  
   explanation: The role of database administrator is to manage the DBMS.

20. **Copies of same data at multiple places is** *[nipu bhai mcq clouditorg exam]*  
   (a) Data Repository  
   (b) Data Inconsistency  
   (c) Data Mining  
   (d) Data Redundancy

   answer: d — Data Redundancy
   explanation: Duplicate storage of same data is redundancy.

21. **Data about data is** *[nipu bhai mcq clouditorg exam]*  
   (a) Directory  
   (b) Sub Data  
   (c) Warehouse  
   (d) Meta Data

   answer: d — Meta Data
   explanation: Metadata describes other data.

22. **Database Management Query language is generally designed for _____** *[nipu bhai mcq clouditorg exam]*  
   (a) Support end-users using English-like commands  
   (b) Specifying database structure  
   (c) Supporting complex application development  
   (d) All of the above

   answer: d — All of the above
   explanation: Query language supports all these goals.

23. **Used for creating relation structure and deleting relation** *[nipu bhai mcq clouditorg exam]*  
   (a) DML  
   (b) Query  
   (c) Relational Schema  
   (d) DDL

   answer: d — DDL
   explanation: DDL defines and changes schema objects.

24. **DBMS is a type of _____ software** *[nipu bhai mcq clouditorg exam]*  
   (a) System software  
   (b) Application software  
   (c) General software  
   (d) Both A and C

   answer: a — System software
   explanation: DBMS is commonly categorized as system software.

25. **Ability to query/insert/delete/modify tuples is provided by** *[nipu bhai mcq clouditorg exam]*  
   (a) DML  
   (b) DDL  
   (c) Query  
   (d) Relational Schema

   answer: a — DML
   explanation: DML handles data retrieval and manipulation.

26. **DBA refers to** *[nipu bhai mcq clouditorg exam]*  
   (a) Data Bank Administrator  
   (b) Database Administrator  
   (c) Data Administrator  
   (d) None of the above

   answer: b — Database Administrator
   explanation: DBA stands for Database Administrator.

27. **Purpose of DML** *[nipu bhai mcq clouditorg exam]*  
   (a) Addition of new structure  
   (b) Manipulation and processing of database data  
   (c) Definition of physical structure  
   (d) All of the above

   answer: b — Manipulation and processing of database data
   explanation: DML is for data operations like insert, update, delete, select.

28. **The term Data refers to** *[nipu bhai mcq clouditorg exam]*  
   (a) Electronic representation of information  
   (b) Basic information  
   (c) Raw facts and figures  
   (d) Both A and C

   answer: c — Raw facts and figures
   explanation: Data is typically raw facts and figures.

29. **Used in application programs to request data from DBMS** *[nipu bhai mcq clouditorg exam]*  
   (a) Data Manipulation Language  
   (b) Data Definition Language  
   (c) Data Control Language  
   (d) All of the above

   answer: a — Data Manipulation Language
   explanation: SELECT and other retrieval operations are in DML.

30. **DBMS can be considered as a collection of _____ enabling create/maintain database** *[nipu bhai mcq clouditorg exam]*  
   (a) Translators  
   (b) Programs  
   (c) Keys  
   (d) Language activity

   answer: b — Programs
   explanation: DBMS is a set of software programs.

31. **Collection of information stored in DB at a specific time is** *[nipu bhai mcq clouditorg exam]*  
   (a) Independence  
   (b) Instance of database  
   (c) Schema  
   (d) Data domain

   answer: b — Instance of database
   explanation: Snapshot at a moment is DB instance.

32. **Data independence refers to** *[nipu bhai mcq clouditorg exam]*  
   (a) Data defined separately from programs  
   (b) Program independence from logical attributes  
   (c) Program independence from physical attributes  
   (d) Both B and C

   answer: d — Both B and C
   explanation: It includes both logical and physical data independence.

33. **Total view of database content is** *[nipu bhai mcq clouditorg exam]*  
   (a) Conceptual view  
   (b) Physical view  
   (c) Internal view  
   (d) External view

   answer: a — Conceptual view
   explanation: Conceptual level gives overall logical view of database.

### File Processing & Data Organization (16)

#### Previous Year Questions (6)

1. **In user facilities, copying of all records onto a main store from permanent store is considered as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*  
   A) delete file  
   B) rename file  
   C) save file  
   D) load file

   answer: D — load file  
   explanation: Loading copies the records from permanent storage into main memory ready for processing.

2. **If master and transaction file have keys in same order, then it takes____** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*  
   A) less time  
   B) more time  
   C) many hours  
   D) many days

   answer: A — less time  
   explanation: When both files are sorted on the same key they can be merged in a single pass, with no searching or re-sorting.

3. **File used to update information in computer's master file is classified as** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*  
   A) transaction file  
   B) direct file  
   C) order file  
   D) sequence file

   answer: A — transaction file  
   explanation: A transaction file holds the day's changes that are applied to the master file during the update run.

4. **Interleaving of records to form one file containing all records is classified as ____.** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*  
   A) merging  
   B) finding  
   C) file learning  
   D) searching

   answer: A — merging  
   explanation: Merging interleaves records from two or more sorted files into one file that keeps the ordering.

5. **Set of numbers used to check all groups record within limits of data is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*  
   A) variable check  
   B) decimal check  
   C) type check  
   D) range check

   answer: D — range check  
   explanation: A range check verifies that each value falls between a defined lower and upper limit.

6. **Process of converting data or information in the form of which is readily available for processing is called-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*  
   A) encoding  
   B) decoding  
   C) translating  
   D) data organization

   answer: A — encoding  
   explanation: Encoding converts data into the form the system can process.

#### Practice Questions (10)

1. **Which file organization requires overflow blocks?** *[nipu bhai mcq 363]*  
   (a) Heap  
   (b) Sequential  
   (c) Hash  
   (d) Indexed

   answer: b — Sequential
   explanation: In a sequential file new records cannot be placed in their sorted position easily, so they go into overflow blocks.

2. **Choose the correct statements:** *[nipu bhai mcq 363]*  
   (a) For fixed length records unspanned organization is preferred.  
   (b) For variable length records unspanned organization is preferred.  
   (c) For fixed length records spanned organization is preferred.  
   (d) None of the above

   answer: a — For fixed length records unspanned organization is preferred.
   explanation: For fixed-length records an unspanned layout (no record split across blocks) is simple and wastes little space.

3. **Which of the following is not a file operation?** *[nipu bhai mcq 363]*  
   (a) Find Next  
   (b) Find  
   (c) Reset  
   (d) None of these

   answer: c — Reset
   explanation: Find and Find Next are standard record-level file operations; Reset (book's key) is not one of the listed record operations.

4. **Index sequential file is made of all of these except** *[nipu bhai mcq 363]*  
   (a) Primary data storage area  
   (b) Overflow area  
   (c) Hierarchy of indices  
   (d) Address of prime data track

   answer: d — Address of prime data track
   explanation: An indexed sequential file has a prime data area, an overflow area and a hierarchy of indices (book's key).

5. **In Sequential File Organization using the Pile File Method, how are new records inserted?** *[nipu bhai mcq 375]*  
   (a) In sorted order based on primary key  
   (b) At the beginning of the file  
   (c) At any available memory block  
   (d) At the end of the file

   answer: d — At the end of the file  
   explanation: In the Pile File Method, new records are inserted at the end of the file in the order they arrive, without sorting them by primary key.
   - In the pile file method of sequential file organization, a new record is automatically appended to the end of the existing file in the order of its arrival.

6. **In Heap File Organization, where is a new record inserted if the last block is full?** *[nipu bhai mcq 376]*  
   (a) In a block determined by hashing  
   (b) It’s discarded  
   (c) In any available block chosen by DBMS  
   (d) Always in block 0

   answer: c — In any available block chosen by DBMS  
   explanation: In Heap File Organization, a new record is inserted in any available block chosen by DBMS if the last block is full.

7. **The physical locations of a record is determined by a mathematical formula that transforms file key into a record location in a-** *[nipu bhai mcq 376]*  
   (a) Heap file  
   (b) Hashed file  
   (c) Both A and B  
   (d) None

   answer: b — Hashed file  
   explanation: A Hashed File Organization uses a mathematical algorithm called a hash function.
   - Direct Mapping: This formula takes a file key (search key) and converts it directly into a physical storage address or location on the disk.  
   - Heap File Contrast: A heap file places records randomly wherever space is available without using any key-based formula.

8. **What is a cluster key in clustered file organization?** *[nipu bhai mcq 376]*  
   (a) A temporary table name  
   (b) A foreign key from a secondary table only  
   (c) A shared field like foreign key used to group related records  
   (d) A unique index assigned randomly

   answer: c — A shared field like foreign key used to group related records
   explanation: In a clustered file, records of related tables are stored together, grouped by a shared field such as a foreign key — the cluster key.

9. **Each data file has a _____ describing how data is stored** *[nipu bhai mcq clouditorg exam]*  
   (a) File structure  
   (b) Records  
   (c) Fields  
   (d) Database

   answer: a — File structure
   explanation: File structure defines data organization in file.

10. **A file is basically a collection of related _____** *[nipu bhai mcq clouditorg exam]*  
   (a) Rows and Columns  
   (b) Fields  
   (c) Database  
   (d) Records

   answer: d — Records
   explanation: Files store collections of related records.

### Off-topic / Misplaced (3)

#### Previous Year Questions (3)

1. **The ________ format is usually used to store data.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) BCD  
   B) Decimal  
   C) Hexadecimal  
   D) Octal

   answer: A — BCD  
   explanation: Binary Coded Decimal stores each decimal digit in its own four-bit group, which suits business and financial data.

2. **From where the data is captured in the SQL Server Database?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. Automatic call decider  
   b. Automation call distributor  
   c. Automatic call distributor  
   d. Automatic historical data

   answer: c — Automatic call distributor  
   explanation: The ACD records each call's routing and handling events, and those records are captured into the SQL Server database.

3. **What is the purpose of data logger?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. keeps historical data  
   b. keeps all the data for delivery purpose  
   c. keeps the code for the tracking  
   d. keeps automatic call distribution

   answer: a — keeps historical data  
   explanation: The Logger writes call and configuration records to the database so historical reports can be produced.

## Normalization (57)

### Previous Year Questions (21)

1. **What is the use of BCNF?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Database normalization  
    খ) Fine tuning of software quality  
    গ) Indexing mechanism  
    ঘ) Hashing

    answer: ক — Database normalization  
    explanation: `BCNF` (Boyce-Codd Normal Form) হলো Database Normalization-এর একটি উচ্চতর স্তর যা 3NF-এর চেয়েও কঠোর এবং ডেটা রিডানড্যান্সি ও অ্যানোমালি দূর করতে ব্যবহৃত হয়।

2. **Which normal form is used to remove partial dependency?** *[Senior Officer (IT) 2026 nipu bhai mcq 340], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Boyce-Codd Normal Form (BCNF)

   answer: b — Second Normal Form (2NF)
   explanation: 2NF removes partial dependency of non-key attributes on part of a composite key.

3. **Which one is correct in case of normalization-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases

   answer: b — Normalization reduces duplicates  
   explanation: Splitting data into related tables removes repeated storage of the same fact, cutting redundancy and update anomalies.

4. **If attribute A determines both attributes B and C then, it is also true that—** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) A \rightarrow B  
   (b) B \rightarrow A  
   (c) C \rightarrow A  
   (d) (BC) \rightarrow A

   answer: a — A → B  
   explanation: Saying A determines B and C means both A→B and A→C hold; the reverse directions do not follow.

5. **If a table is normalized so that all its determinants are candidate keys then, the tableis in-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: d — BCNF  
   explanation: Boyce-Codd Normal Form is exactly the condition that every determinant is a candidate key.

6. **Which normal form is considered adequate for normal relational database design?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) 2NF  
   b) 5NF  
   c) 4NF  
   d) 3NF

   answer: d — 3NF  
   explanation: 3NF removes partial and transitive dependencies and is normally enough for practical designs; higher forms are rarely needed.

7. **Functional dependency use in which normalizations?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Second Normal Form (2NF)

   answer: Second Normal Form (2NF)  
   explanation: 2NF removes partial functional dependency, where a non-key attribute depends on only part of a composite primary key.

8. **"There must not be any partial dependency "Which of the following Normal Forms holds this condition?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*  
   (ক) 1NF  
   (খ) 2NF  
   (গ) 3NF  
   (ঘ) BCNF

   answer: খ — 2NF  
   explanation: A relation is in 2NF when it is in 1NF and no non-key attribute depends on part of a composite key.

9. **To remove partial dependency from a database, which technique you will use?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCN

   answer: b — 2NF  
   explanation: Partial dependency is exactly what the second normal form eliminates.

10. **In a schema with attributes A, B, C, D and F following set of functional dependencies are given A => B, A=>C, CD=> E, B=>D, E=>A. Which of the following functional dependencies is not implied by the above set?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) CD=>AC  
   b) BD=>CD  
   c) BC=>CD  
   d) AC=>BC

   answer: b — BD=>CD  
   explanation: The closure of BD is only {B, D} since B→D adds nothing new and nothing gives C, so BD cannot determine C.

11. **Third normal form is based on the concept of ______.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Normal Dependency  
   b) Closure Dependency  
   c) Functional Dependency  
   d) Transitive Dependency

   answer: d — Transitive Dependency  
   explanation: 3NF requires that no non-key attribute depends on another non-key attribute, which removes transitive dependency.

12. **If you are told to remove the inconsistency from the course table which normalization technique you will use-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

   answer: c — 3NF  
   explanation: Update inconsistency comes from transitive dependency among non-key attributes, which 3NF removes.

13. **If you are assigned to remove partial dependency from a database, which technique you will use?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

   answer: b — 2NF  
   explanation: Second normal form is defined by the absence of partial dependency on a composite key.

14. **The table in below violates the Normal Form(s). Which normal form it violates?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) All of normal forms listed here  
   b) 3NF  
   c) 2NF  
   d) 1NF

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

15. **If you are assigned to remove partial dependency from a database which technique you will use?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 367]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

   answer: b — 2NF

16. **Why do we need to normalize a database?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 367]*  
   A) To remove redundancy  
   B) To make data meaningful  
   C) To make database secure  
   D) To make database consistency

   answer: A — To remove redundancy  
   explanation: Normalization splits data so each fact is stored once, which removes redundancy and the insert, update and delete anomalies it causes.

17. **In the ________ normal form, a composite attribute is converted to individual attributes.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) First  
   B) Second  
   C) Third  
   D) Fourth

   answer: A — First  
   explanation: 1NF requires atomic values, so a composite attribute such as "address" is broken into street, city and postcode.

18. **In which normal form, a composite attribute is-------------converted to individual attributes.** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 367]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

   answer: a — First  
   explanation: 1NF (First Normal Form) Rules
   Each table cell should contain a single value.  
   Each record needs to be unique.

19. **Repeated data exist at—** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) unnormalized  
   B) 1NF  
   C) 2NF  
   D) 3NF

   answer: A — unnormalized  
   explanation: An unnormalized relation still holds repeating groups and duplicated data; normalization progressively removes them.

20. **Repeated data exists in ——** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 367]*  
   (a) unnormalized  
   (b) 1NF  
   (c) 2NF  
   (d) 3NF

   answer: a — unnormalized

21. **What is normalization?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 367]*  
   A) To Remove Redundancy  
   B) To make Database  
   C) To make data meaningful  
   D) To make database Consistency

   answer: A — To Remove Redundancy  
   explanation: Normalization organises tables so each piece of data is stored in exactly one place.

### Practice Questions (36)

1. **Which normal form is considered adequate for relational database design?** *[nipu bhai mcq 340]*  
   (a) 2 NF  
   (b) 3 NF  
   (c) 4NF  
   (d) BCNF

   answer: b — 3 NF  
   explanation: 3NF is considered to be most adequate to relational database design. It always preserves dependency as compare to BCNF which is more restrictive form of 3NF. Although it does not eliminate redundancy due to MVD's but it does satisfies two essential properties. 1. If eliminates redundancy due to FD's. 2. It preserves FD's. 4NF is not considered to be adequate because does not preserve FD's always.

2. **By normalizing relations or sets of relations, one minimizes ____.** *[nipu bhai mcq 340]*  
   (a) Data  
   (b) Fields  
   (c) Redundancy  
   (d) Database

   answer: c — Redundancy  
   explanation: By normalizing relations or sets of relations, one minimizes redundancy.

3. **When a relation is in 2NF and there is ____, it is in 3NF.** *[nipu bhai mcq 340]*  
   (a) Transitive Dependency  
   (b) No Transition Dependency  
   (c) Relational Dependency  
   (d) No Relational Dependency

   answer: b — No Transition Dependency  
   explanation: When a relation is in 2NF and there is no transition dependency, it is in 3NF.

4. **What is TRUE about the First Normal Form (1NF)?** *[nipu bhai mcq 340]*  
   (a) If a relation contains an atomic value, it will be 1NF.  
   (b) A table attribute cannot contain more than one value, according to this rule.  
   (c) A single-valued attribute can only be stored in it.  
   (d) All of the above

   answer: d — All of the above  
   explanation: In case of First Normal Form (1NF)- If a relation contains an atomic value, it will be 1NF. A table attribute cannot contain more than one value, according to this rule. A single-valued attribute can only be stored in it.

5. **What is TRUE about the Second Normal Form (2NF)?** *[nipu bhai mcq 340]*  
   (a) Relational must belong to 1NF in the 2NF.  
   (b) All attributes other than the primary key are fully functional in the second normal form  
   (c) Both A and B  
   (d) None of the above

   answer: c — Both A and B  
   explanation: In case of Second Normal Form (2NF) - Relational must belong to 1NF in the 2NF. All attributes other than the primary key are fully functional in the second normal form

6. **What is TRUE about the Third Normal Form (3NF)?** *[nipu bhai mcq 340]*  
   (a) When a relation is in 2NF and does not contain transitive partial dependencies, it will be in 3NF.  
   (b) Data duplication is reduced by using 3NF.  
   (c) It helps maintain the integrity of the data.  
   (d) All of the above

   answer: d — All of the above  
   explanation: In case of Third Normal Form (3NF) - When a relation is in 2NF and does not contain transitive partial dependencies, it will be in 3NF. Data duplication is reduced by using 3NF. It helps maintain the integrity of the data.

7. **If every non key attribute is functionally dependent on the primary key, then the relation will be in** *[nipu bhai mcq 341]*  
   (a) First normal form  
   (b) Second normal form.  
   (c) Third normal form  
   (d) Fourth normal form

   answer: c — Third normal form  
   explanation: Consider, X → A Since, X is a non key attribute and A is the prime attribute which in turn is consisting of prime attributes the given relation is free from transitive dependency and hence the given relation will be in 3NF

8. **Given the functional dependencies: X → W, X → Y, Y → Z and Z → PQ. Which of the following does not hold good?** *[nipu bhai mcq 341]*  
   (a) X→ Z  
   (b) W → Z  
   (c) X → WY  
   (d) None of these

   answer: b — W → Z
   explanation: From X we get W, Y, then Z and PQ, so X → Z and X → WY hold; but W determines nothing, so W → Z does not hold.

9. **For a database relation A(a, b, c, d) where the domains of a, b, c and d include only atomic values, only the following functional dependencies and those that can be inferred from them hold. a → c, b → d. The relation is in** *[nipu bhai mcq 341]*  
   (a) First normal form but not in second normal form  
   (b) Second normal form but not in third normal form  
   (c) Third normal form.  
   (d) None of the above

   answer: a — First normal form but not in second normal form  
   explanation: Since for Database relation R(a, b, c, d) all values are atomic and a → c, b → d. Here neither a, b, c, d are primary key. The primary key is 'ab' prime attributes – (a, b) here part of key (a in a → c and b in b → d) is dependent on non key hence there is a partial dependency and the relation is not in 2NF

10. **Third normal form is inadequate in situations where the relation** *[nipu bhai mcq 341]*  
   (a) Has multiple candidate keys  
   (b) Has candidate keys that are composite  
   (c) Has overlapped candidate keys  
   (d) All of the above

   answer: d — All of the above  
   explanation: Third normal form is considered adequate for relational database design. It is inadequate in all situations with the relation having multiple, composite or overlapping candidate keys.

11. **If a relation scheme is in BCNF, then it is also in** *[nipu bhai mcq 342]*  
   (a) First normal form  
   (b) Second normal form  
   (c) Third normal form  
   (d) All of the above

   answer: d — All of the above  
   explanation: BCNF is the more restrictive compared to 3NF. 3NF is more restrictive as compared to 2NF and so on.

12. **For relation R(A, B, C, D, E, F) the set of FD's are [A → BC, B → CD, C → DE, D → EF, E → FA] What is the candidate key for R?** *[nipu bhai mcq 342]*  
   (a) A  
   (b) C  
   (c) D  
   (d) F

   answer: a — A
   explanation: A → BC → D → E, F, so A determines every attribute and is a candidate key (C and D are keys too); F determines nothing, so F is not a key.

13. **A set of FDs is given for a relation R(A, B, C, D, E, F, G): (A → B, BC → DE, AEF → G). What is the closure of {A, C}+ under this set?** *[nipu bhai mcq 342]*  
   (a) A, B, C  
   (b) A, B, C, D  
   (c) A, B, C, D, E, F  
   (d) A, B, C, D, E

   answer: d — A, B, C, D, E  
   explanation: R(A, B, C, D, E, F, G) As A → B, BC → DE ∴ (AC)+ = {A, B, C, D, E} Hence (d) is the correct option.

14. **Relation R has attributes A, B, C, D, E, F, G, H, I, J and satisfies FD's: ABD → E, C → J, AB → G, CI → I, B → F, G → HI. Find candidate key** *[nipu bhai mcq 343]*  
   (a) A, B, C. I  
   (b) A, B, C, D, G  
   (c) A, B, C, D, E  
   (d) A, B, C, D

   answer: d — A, B, C, D  
   explanation: R(A, B, C, D, E, F, G, H, I, J) A+ = {A}; (ABCD)+ = {A, B, C, D, G, E, F, H, I}; B+ = {B, F}; C+ = {C, J}; Hence (ABCD) is the candidate key; D+ = {D}; E+ = {E}; F+ = {F}; G+ = {G, H, I}

15. **Consider the relation R with four attributes A, B, C and D the functional dependencies {(A, B) → (C, D) and C → D}. Which of the following statements is/are correct?** *[nipu bhai mcq 343]*  
   (a) C is key for relation R  
   (b) R is in 3 NF  
   (c) Functional dependency C → D violates 3 NF  
   (d) R is in BCNF

   answer: c — Functional dependency C → D violates 3 NF  
   explanation: {(A, B) → (C, D) and C → D} for (A, B) → (C, D) The candidate key is A B also if C → D i.e. non key going for non-key hence C is neither a key and D is not a prime attribute hence C → D violating 3NF condition.

16. **Consider a relation schema R= (A, B, C, D, E, F, G, H, I) on which the following functional dependency hold (ABD → E, AB → G, B → F, C → J, CJ → I. G → H) then what are the candidate keys of R?** *[nipu bhai mcq 343]*  
   (a) A, B, C, D  
   (b) A, B, G, F  
   (c) A, B, C, I  
   (d) A, B, C

   answer: a — A, B, C, D  
   explanation: R = {A, B, C, D, E, F, G, I} FD = {ABD → E, AB → G, B → F, C → J. CJ → I, G → H} Since J does not belong to the R hence the Functional Dependency C → J and CJ → I is not valid but C → I is valid. Hence the remaining FD's are {ABD → E, AB → G, B → F, C → I, G → H} ∴ The candidate key is {A, B, C, D}

17. **Which statement is not true for functional dependency?** *[nipu bhai mcq 369]*  
   (a) A functional dependency is denoted as X→Y  
   (b) foundation of database normalization  
   (c) describes a relationship between two sets  
   (d) a many-to-many relationship is a functional dependency

   answer: d — a many-to-many relationship is a functional dependency  
   explanation: A functional dependency represents a one-to-many or one-to-one relationship, not a many-to-many relationship.
   Options are correct:  
   a) A functional dependency is denoted as X→Y:  
   This is the standard notation for representing a functional dependency, where X is the determinant and Y is the dependent attribute.  
   b) foundation of database normalization:  
   Functional dependencies are the core concept used in database normalization to structure tables efficiently and eliminate redundancy.  
   c) describes a relationship between two sets:  
   A functional dependency describes a relationship between two sets of attributes, where knowing the value of one set (the determinant) allows you to determine the value of the other set (the dependent).

18. **Tables in second normal form (2NF):** *[nipu bhai mcq 370]*  
   (a) Eliminate all hidden dependencies  
   (b) Eliminate the possibility of a insertion anomalies  
   (c) Have a composite key  
   (d) Have all non key fields depend on the whole primary key

   answer: d — Have all non key fields depend on the whole primary key
   explanation: In 2NF there are no partial dependencies: every non-key field depends on the whole primary key, not on part of it.

19. **Functional Dependencies are the types of constraints that are based on** *[nipu bhai mcq 370]*  
   (a) Key  
   (b) Key revisited  
   (c) Superset key  
   (d) None of the mentioned

   answer: a — Key  
   explanation: A functional dependency (FD) describes a relationship between attributes in a database where the value of one attribute (the "determinant") uniquely determines the value of another attribute (the "dependent"). Keys, by definition, uniquely identify rows in a table, making them the foundation for functional dependencies.
   Options are incorrect:  
   b) Key revisited:  
   While "key" is the correct answer, "key revisited" is not a standard term in database terminology related to functional dependencies.  
   c) Superset key:  
   A super key is any set of attributes that uniquely identifies a tuple in a relation. While functional dependencies involve keys, they are not specifically based on super keys. A super key can contain a key as a subset, but the dependency is based on the key itself.  
   d) None of the mentioned:  
   This option is incorrect because functional dependencies are directly related to keys.

20. **The primary purpose of normalizing a database is to:** *[nipu bhai mcq 370]*  
   (a) Reduce the database size  
   (b) Increase query speed  
   (c) Reduce data redundancy and improve data integrity  
   (d) Simplify security management

   answer: c — Reduce data redundancy and improve data integrity  
   explanation: ✓ Normalization is the process of organizing a database to:
   ✓ Minimize duplicate data (redundancy)  
   ✓ Ensure data consistency and integrity  
   ✓ Make updates, deletions, and insertions more efficient and accurate  
   Other options:  
   (a) Reduce database size → May happen indirectly, but not the main goal.  
   (b) Increase query speed → Normalization may sometimes slow queries due to joins.  
   (d) Simplify security → Security is handled by access controls, not normalization.

21. **A table is in 3NF if it is in 2NF and if it has no ___________** *[nipu bhai mcq 372]*  
   (a) Functional Dependencies  
   (b) Transitive Dependencies  
   (c) Trivial Functional Dependency  
   (d) Multivalued Dependencies

   answer: b — Transitive Dependencies  
   explanation: For a relation to be in Third Normal Form, it must be in Second Normal form and the following must satisfy: No non-prime attribute is transitively dependent on prime key attribute For any non-trivial functional dependency, X -> A, then either X is a super key or, A is prime attribute.

22. **Which normal form is concerned with removing partial dependency between columns of a database table?** *[nipu bhai mcq 372]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: b — 2NF  
   explanation: 1NF (First Normal Form): Ensures that the table has atomic values and no repeating groups.
   2NF (Second Normal Form):  
   Achieved when the table is in 1NF.  
   Removes partial dependency, i.e., no non-prime attribute depends on a part of a composite primary key.  
   3NF (Third Normal Form): Removes transitive dependencies (non-prime attributes depending on other non-prime attributes).  
   BCNF (Boyce-Codd Normal Form): Stronger version of 3NF, removes anomalies when a determinant is not a candidate key.

23. **The ____________ normalization introduced by Chris Date, Hugh Darwen, and Nikos Lorentzos.** *[nipu bhai mcq 372]*  
   (a) Third  
   (b) Fourth  
   (c) Fifth  
   (d) Sixth

   answer: d — Sixth  
   explanation: Chris Date, Hugh Darwen, and Nikos Lorentzos introduced Sixth Normal form (6NF).

24. **False statement for normalization-** *[nipu bhai mcq 372]*  
   (a) Normalization organizes data into multiple tables based on logical relationships, making the database more manageable and understandable.  
   (b) Normalization aims to eliminate duplicate data  
   (c) Minimize redundancy and improve data integrity  
   (d) It doesn’t follow a series of guidelines

   answer: d — It doesn’t follow a series of guidelines  
   explanation: Normalization is a systematic process in database design that follows a series of well-defined guidelines known as "normal forms" (e.g., First Normal Form (1NF), Second Normal Form (2NF), Third Normal Form (3NF), Boyce-C odd Normal Form (BCNF), etc.). These normal forms provide rules and criteria for organizing data to minimize redundancy and improve data integrity. Statements a, b, and c accurately describe the objectives and benefits of normalization.

25. **Which normal form is concerned with removing transitive dependency?** *[nipu bhai mcq 374]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: c — 3NF  
   explanation: 3NF is also the highest normal form

26. **Consider a relation R(A, B, C, D, E) with the following functional dependencies:** *[nipu bhai mcq 374]*  
   A → BC
   B → D
   CD → E
   Which of the following statements is TRUE?

   (a) A is a candidate key  
   (b) {A, C} is a candidate key  
   (c) R is in 3NF but not in BCNF  
   (d) R is not in 2NF

   answer: a — A is a candidate key  
   explanation: Step 1: Find closure of A
   - A → BC  
   - B → D  
   - C and D → E  
   So, A+ = {A, B, C, D, E}  
   → A is a candidate key  
   Step 2: Normal Form check  
   - B → D (B is non-prime, D is non-prime)  
   → Violates 3NF and BCNF  
   So only option A is correct.

27. **Which of the following is the primary objective of performing Denormalization in a database?** *[nipu bhai mcq 376]*  
   (a) To eliminate all redundant data and functional dependencies  
   (b) To improve the performance of read-intensive queries by reducing the number of joins  
   (c) To ensure the database strictly adheres to the Domain-Key Normal Form (DKNF)  
   (d) To increase the speed of INSERT and UPDATE operations by simplifying the table structure

   answer: b — To improve the performance of read-intensive queries by reducing the number of joins
   explanation: Denormalization adds some redundancy so that frequent read queries need fewer joins and run faster.

28. **In which of the following scenarios is Denormalization most likely to be preferred over high levels of Normalization?** *[nipu bhai mcq 376]*  
   (a) A banking system where data consistency and atomicity of transactions are the highest priority  
   (b) A real-time inventory system where stock levels are updated thousands of times per second  
   (c) A reporting dashboard for an e-commerce site that aggregates millions of historical sales records  
   (d) A metadata repository that requires strict adherence to 5NF to prevent join dependencies

   answer: c — A reporting dashboard for an e-commerce site that aggregates millions of historical sales records  
   explanation: Denormalization is most likely to be preferred in scenario (c) A reporting dashboard for an e-commerce site that aggregates millions of historical sales records.

29. **Which of the following operations is commonly reduced through denormalization?** *[nipu bhai mcq 376]*  
   (a) Projection  
   (b) Selection  
   (c) Join  
   (d) Aggregation

   answer: c — Join  
   explanation: Denormalization intentionally introduces redundancy into a database to reduce the need for expensive join operations, improving query performance.

30. **Which of the following best differentiates normalization and denormalization?** *[nipu bhai mcq 376]*  
   (a) Normalization increases query speed; denormalization decreases it  
   (b) Normalization removes redundant data; denormalization adds it for performance  
   (c) Normalization is used only in NoSQL databases  
   (d) Denormalization ensures referential integrity

   answer: b — Normalization removes redundant data; denormalization adds it for performance
   explanation: Normalization removes redundancy; denormalization adds some back on purpose to speed up reads.

31. **In which scenario is denormalization most beneficial?** *[nipu bhai mcq 376]*  
   (a) When updates are frequent  
   (b) When data changes frequently  
   (c) When reads are frequent and joins are expensive  
   (d) When memory usage must be minimized

   answer: c — When reads are frequent and joins are expensive
   explanation: Denormalization helps read-heavy systems where joins are costly, at the price of harder updates.

32. **R(A, B, C, D) is a relation. Which of the following does not have a lossless-join, dependency preserving BCNF decomposition?** *[nipu bhai mcq 376]*  
   (a) A→B, B→CD  
   (b) A → B, B → C, C→D  
   (c) AB →C, C → AD  
   (d) A →BCD

   answer: c — AB →C, C → AD  
   explanation: - AB→C
   - C→AD  
   From C→AD, we get C→A, so C→AB (using augmentation with B appropriately through the given dependencies), and hence the dependencies create a problematic structure for a dependency-preserving BCNF decomposition.  
   The other options can be decomposed into BCNF relations while preserving their dependencies.

33. **Relation R with an associated set of functional dependencies, F, is decomposed into BCNF. The redundancy (arising out of functional dependencies) in the resulting set of relations is –** *[nipu bhai mcq 377]*  
   (a) Zero  
   (b) More than zero but less than that of an equivalent 3NF decomposition  
   (c) Proportional to the size of F⁺  
   (d) Indeterminate

   answer: a — Zero  
   explanation: - BCNF: Zero redundancy from functional dependencies. However, it does not guarantee dependency preservation.
   - 3NF: Allows some redundancy to ensure that all functional dependencies are preserved (X → Y is allowed if X is a superkey or Y) is a prime attribute).

34. **The main purpose of normalization is to** *[nipu bhai mcq clouditorg exam]*  
   (a) increase redundancy  
   (b) reduce data redundancy  
   (c) encrypt data  
   (d) speed up the network

   answer: b — reduce data redundancy
   explanation: It also avoids update, insert and delete problems.

35. **Second Normal Form (2NF) removes** *[nipu bhai mcq clouditorg exam]*  
   (a) partial dependency  
   (b) transitive dependency  
   (c) all null values  
   (d) primary keys

   answer: a — partial dependency
   explanation: 3NF removes transitive dependency. 1NF needs atomic values.

36. **Third Normal Form (3NF) removes:** *[nipu bhai mcq clouditorg exam]*  
   (a) Transitive dependency  
   (b) Partial dependency  
   (c) Primary keys  
   (d) Multivalued attributes

   answer: a — Transitive dependency
   explanation: 3NF requires that no non-key attribute depends transitively on the primary key.

## Keys in DBMS (47)

### Keys, Constraints & Uniqueness (45)

#### Previous Year Questions (15)

1. **Which one is used to uniquely identify a record in a database table?** *[Senior Officer (IT) 2026 nipu bhai mcq 332], [Senior Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam]*  
   (a) Foreign Key  
   (b) Primary Key  
   (c) Candidate Key  
   (d) Composite Key

   answer: b — Primary Key
   explanation: The primary key uniquely identifies each record and cannot be NULL.

2. **In a relational, A database, which of the following represents a foreign key?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365]*  
   (a) A field that uniquely identifies a record within its own table.  
   (b) A field that links one table to another by referencing the primary key of the other table.  
   (c) A field that stores calculated results of expressions.  
   (d) A field that stores non-key attributes.

   answer: b — A field that links one table to another by referencing the primary key of the other table.  
   explanation: A foreign key references the primary key of another table and is used to establish relationships between tables.

3. **Which of the following is a database key used to link one table to another?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam]*  
   (a) Primary key  
   (b) Candidate key  
   (c) Foreign key  
   (d) Composite key

   answer: c — Foreign key
   explanation: A foreign key links a table to the primary key of another table.

4. **The key selected from the sets of candidate keys by database design is called ______ key:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) Candidate  
   (খ) Primary  
   (গ) Super  
   (ঘ) Foreign

   answer: খ — Primary  
   explanation: The designer picks one candidate key to identify rows, and that chosen key becomes the primary key.

5. **Which of the following types of table constraints prevents the entry of duplicate rows?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 58 (ET: N/A)]*  
   (ক) Foreign keys  
   (খ) Primary keys  
   (গ) Unique keys  
   (ঘ) Candidate keys

   answer: গ — Unique keys  
   explanation: A UNIQUE constraint rejects any row whose value repeats one already stored, which is what stops duplicates.

6. **Referential integrity in a DBMS is a form of-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Foreign key  
   b) Primary key  
   c) Assertion  
   d) Referential constraint

   answer: d — Referential constraint  
   explanation: Referential integrity is the constraint that a foreign key value must match an existing primary key value or be null, and it is enforced through foreign keys. 

7. **Needing to assess the validity of assumed referential integrity constraints on foreign keys is a(n) _________ of normalization.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) advantage  
   b) disadvantage  
   c) either an advantage or disadvantage  
   d) neither an advantage nor disadvantage

   answer: b — disadvantage  
   explanation: Splitting tables creates more foreign keys, and every one of them has to be checked on each insert, update and delete, which costs work.

8. **The maximum number of super keys for the relation schema R (E, F, G, H) with E as the key is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) 5  
   b) 6  
   c) 7  
   d) 8

   answer: d — 8  
   explanation: Any attribute set containing E is a super key, and the other three attributes give 2³ = 8 possible combinations.

9. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Network Engineer 2019, BPSC Assistant Programmer 2020 nipu bhai mcq 332]*  
   (a) Primary Key  
   (b) Foreign Key  
   (c) Entity  
   (d) Relation

   answer: a — Primary Key

10. **Which of the following is a group of one or more attributes that uniquely identifies a row?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 366]*  
   A) Key  
   B) Determinant  
   C) Tuple  
   D) Relation

   answer: A — Key  
   explanation: A key is one or more attributes whose values uniquely identify a row.

11. **For every relationship, how many possible sets of minimum cardinalities are there?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) Two  
   B) Three  
   C) Four  
   D) Six

   answer: C — Four  
   explanation: Each side's minimum cardinality is either 0 or 1, so the two sides give 2 × 2 = 4 combinations.

12. **A primary key must also be-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*  
   A) Foreign key  
   B) Unique  
   C) Identical  
   D) Case sensitive

   answer: B — Unique  
   explanation: A primary key must uniquely identify each row and cannot be null.

13. **The subset of super key is a candidate key under what condition?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [nipu bhai mcq 367]*  
   A) No proper subset is a super key  
   B) All subsets are super keys  
   C) Subset is a super key  
   D) Each subset is a super key

   answer: A — No proper subset is a super key  
   explanation: A candidate key is a minimal super key — remove any attribute and it stops identifying rows uniquely.

14. **A primary key must also be——** *[Combined Bank (IT/ICT) 2018 nipu bhai mcq 366]*  
   (a) Foreign key  
   (b) Unique  
   (c) Identical  
   (d) Case sensitive

   answer: b — Unique

15. **A primary key:** *[49th Special BCS nipu bhai mcq 365]*  
   (a) Can have NULL  
   (b) Uniquely identifies each row  
   (c) must be a foreign key  
   (d) Can have duplicates

   answer: b — Uniquely identifies each row

#### Practice Questions (30)

1. **In airline reservation system, the entities are date, flight number, place of departure, destination, type of plane and seats available. The primary key is** *[nipu bhai mcq 330]*  
   (a) Flight number  
   (b) Flight number + place of departure  
   (c) Flight number + date  
   (d) Flight number + destination

   answer: c — Flight number + date  
   explanation: The primary key is used to identify uniquely each and every entity. In which no attribute is redundant. By using the flight number and date we can identify the information regarding any plane.

2. **What is TRUE about Keys?** *[nipu bhai mcq 330]*  
   (a) Relational databases rely heavily on keys  
   (b) Any row or record in the table can be uniquely identified with this field  
   (c) Relationships between tables can also be established using it  
   (d) All of the above

   answer: d — All of the above  
   explanation: In case of Keys - i. Relational databases rely heavily on keys ii. Any row or record in the table can be uniquely identified with this field iii. Relationships between tables can also be established using it

3. **What is TRUE about the Candidate key?** *[nipu bhai mcq 332]*  
   (a) Candidate keys are considered for all attributes except the primary key  
   (b) Both the candidate keys and the primary key are equally strong  
   (c) Both A and B  
   (d) None of the above

   answer: c — Both A and B  
   explanation: In case of Candidate Key - Candidate keys are considered for all attributes except the primary key Both the candidate keys and the primary key are equally strong

4. **Choose the correct statements:** *[nipu bhai mcq 332]*  
   (a) An alternate key is a candidate key that is not a primary key.  
   (b) An alternate key is a primary key that is not a candidate key.  
   (c) An alternate key is a candidate key that is also a primary key.  
   (d) None of the above

   answer: a — An alternate key is a candidate key that is not a primary key.  
   explanation: An alternate key is a key associated with one or more columns whose values uniquely identify every row in the table, but where is not the primary key. So, it can be said that an alternate key is a candidate key which is not a primary key.

5. **An attribute of the table matching the primary key of another table, is called as** *[nipu bhai mcq 333]*  
   (a) Foreign key  
   (b) Secondary key  
   (c) Candidate key  
   (d) Composite key

   answer: a — Foreign key  
   explanation: A foreign key is an attribute (or a collection of attributes) in one relation that uniquely identities a raw of another relation or the same relation.

6. **The employee salary should not be greater than 2000. This is** *[nipu bhai mcq 333]*  
   (a) Integrity constraint  
   (b) Referential constraint  
   (c) Over-defined constraint  
   (d) Feasible constraint

   answer: a — Integrity constraint  
   explanation: One type of Integrity constraint is domain. Constraints which says that the value of attribute must be within the domain. Here domain is that the employee salary should not be greater than 2000.

7. **A super key is defined as a set of attributes that** *[nipu bhai mcq 333]*  
   (a) uniquely identifies a tuple and has no redundant attribute  
   (b) uniquely identifies a tuple but may contain extra attributes  
   (c) is chosen by the DBA only  
   (d) is always minimal

   answer: b — uniquely identifies a tuple but may contain extra attributes  
   explanation: A super key uniquely identifies a tuple, but it may include unnecessary (extra) attributes.

8. **Which of the following is a minimal super key?** *[nipu bhai mcq 333]*  
   (a) Super key  
   (b) Foreign key  
   (c) Candidate key  
   (d) Composite key

   answer: c — Candidate key  
   explanation: A candidate key is a super key with no redundant attributes (minimal).

9. **If a relation has more than one candidate key, then** *[nipu bhai mcq 333]*  
   (a) all are primary keys  
   (b) one is chosen as primary key and others are alternate keys  
   (c) none can be primary key  
   (d) all are foreign keys

   answer: b — one is chosen as primary key and others are alternate keys  
   explanation: Only one candidate key is selected as the primary key; the rest become alternate keys.

10. **Select the correct statement from the following on referential integrity.** *[nipu bhai mcq 337]*  
   (a) Referential integrity constraints check whether the primary key values are unique.  
   (b) Referential integrity constraints are specified between two relations in a schema.  
   (c) Referential integrity constraints check whether an attribute value lies in the given range.  
   (d) Referential integrity constraints are specified between entities having recursive relationships

   answer: b — Referential integrity constraints are specified between two relations in a schema.  
   explanation: Referential integrity constraint is a constraint of data which, when satisfied requires that: "Every value of one attribute of a relation to exist as a value of another attribute in a different relation

11. **Consider the following statements 1. An entity integrity constraint states that no primary key value can be null 2. A referential integrity constraint is specified between two relations 3. A foreign key cannot be used to refer to its own relation. Identify which of the above statements is/are correct?** *[nipu bhai mcq 338]*  
   (a) Only 1  
   (b) Only 2  
   (c) Only 2 and 3  
   (d) Only 1 and 2

   answer: d — Only 1 and 2
   explanation: A primary key can never be NULL and referential integrity links two relations; a foreign key can refer to its own relation, so 3 is false.

12. **Which of the following statements concerning relational database is true?** *[nipu bhai mcq 338]*  
   (a) A foreign key field may be null.  
   (b) A primary key field may be null.  
   (c) All relations must be in at least third normal form  
   (d) The primary key fields of a relation must be adjacent

   answer: a — A foreign key field may be null.  
   explanation: A foreign key field may be null since there may be no entries in the referenced relations for the foreign key attribute.

13. **Consider the entity relationship which consists of two entity sets, customer and loan, related through a binary relationship set borrower. A directed line(->) from the relationship set borrower to the entity set loan specified that borrower is either a______ or ______ relationship.** *[nipu bhai mcq 338]*  
   (a) One to one, many to one  
   (b) many to many, one to many  
   (c) Many to many, one to one  
   (d) One to One, Many to Many

   answer: a — One to one, many to one
   explanation: An arrow towards loan means each borrower link involves at most one loan for a customer, i.e. one-to-one or many-to-one.

14. **If a system can enforce referential integrity, then this ensures that** *[nipu bhai mcq 338]*  
   (a) A record can never contain a null value for a foreign key attribute.  
   (b) A non-null foreign key attribute always refers to another record.  
   (c) A foreign key attributes in a record always refers to another record which contains nulls.  
   (d) A foreign key attribute in a record always refers to another record which does not contain nulls.

   answer: b — A non-null foreign key attribute always refers to another record.
   explanation: Referential integrity means every non-null foreign key value must match an existing referenced record.

15. **Which of the following statements is correct with respect to entity integrity?** *[nipu bhai mcq 354]*  
   (a) Entity integrity constraints specify that primary key values can be composite.  
   (b) Entity integrity constraints are specified on individual relations.  
   (c) Entity integrity constraints are specified between weak entities.  
   (d) When entity integrity rules are enforced, a tuple in one relation that refers to another relation must refer to an existing tuple.

   answer: b — Entity integrity constraints are specified on individual relations.  
   explanation: According to entity integrity primary key of relation should not contain null values.

16. **Let R(a, b, c) and S(d, e, f) be two relations which d is the foreign key of S that refers to the primary key of R. Consider the following four operations R and S** *[nipu bhai mcq 357]*  
   1. Insert into R
   2. Insert into S
   3. Delete from R
   4. Delete from S
   Which of the following is true about the referent integrity constraint above?

   (a) None of 1, 2, 3 or 4 can cause its violation  
   (b) All of 1, 2, 3 and 4 can cause its violation  
   (c) Both 1 and 4 can cause its violation  
   (d) Both 2 and 3 can cause its violation

   answer: d — Both 2 and 3 can cause its violation  
   explanation: Referential integrity constraint: In relational model, two relation are related to each other over the basis of attributes. Every value of referencing attribute must be null or be available in the referenced attribute
   R(a, b, c) and S(d, e, f)  
   Here d is the foreign key of S that refers to the primary key of R  
   i. Insert into R will not cause any violation.  
   ii. Insert into S may cause violation because for each entry in 'S' it must be in 'R'  
   iii. Delete from R may cause violation because for the deleted entry in R there may be referenced entry in the relation S  
   iv. Delete from S will not cause any violation. Hence (d) is the correct option.

17. **The following table has two attributes A and C where A is the primary key and C is the foreign key referencing A with on-delete cascade.** *[nipu bhai mcq 359]*  
   ![Table with first row A: 2 3 4 6 7 9 6 and second row B: 4 4 3 2 2 5 4](images/database-p359-q146-fk-table.jpg)

   The set of all tuples that must be additionally deleted to preserve referential integrity when the tuple (2, 4) is deleted is

   (a) (3, 4) and (6, 4)  
   (b) (5, 2) and (7, 2)  
   (c) (5, 2) (7,2) and (9,5)  
   (d) (3, 4), (4, 3) and (6, 4)

   answer: c — (5, 2) (7,2) and (9,5)  
   explanation: When a primary key is detected, any row referencing it via foreign key is automatically detected. (2,4) deleted means A=2 is removed. (5,2), (7,2) automatically deleted. A=5 deleted then (9,5) auto deleted.

   ![Primary key A / Foreign key C table](images/database-p359-q146-exp-pk-fk-table.jpg)

18. **Constraints are specified as a part of** *[nipu bhai mcq 360]*  
   (a) Data definition  
   (b) Data manipulation  
   (c) Data control  
   (d) None of these

   answer: a — Data definition
   explanation: Constraints such as PRIMARY KEY and CHECK are declared with DDL, as part of data definition.

19. **Which statement is true?** *[nipu bhai mcq 368]*  
   (a) A candidate Key is a set of attributes that can uniquely identify a tuple.  
   (b) A primary Key is a set of attributes that can uniquely identify a tuple in a relation.  
   (c) A super Key uniquely identifies each tuple in a relation. It must contain unique values and cannot have NULL values.  
   (d) A Foreign Key is an attribute in one relation that refers to the primary key of another relation.

   answer: d — A Foreign Key is an attribute in one relation that refers to the primary key of another relation.  
   explanation: A candidate key: This is a set of attributes that can uniquely identify a tuple in a relation.
   A primary key: This is a selected candidate key. It is the chosen key that will be used to uniquely identify each tuple in a relation.  
   A super key: This is any set of attributes that can uniquely identify a tuple in a relation. A candidate key is a subset of a super key.

20. **Which of the following is not an integrity constraint?** *[nipu bhai mcq 369], [nipu bhai mcq clouditorg exam]*  
   (a) Not null  
   (b) Positive  
   (c) Unique  
   (d) Check ‘predicate’

   answer: b — Positive  
   explanation: Positive is a descriptive term for a type of value (e.g., a number greater than zero), but it is not a constraint itself.

21. **Student(ID, name, dept name, tot_credit)** *[nipu bhai mcq 369]*  
   In this query which attributes form the primary key?

   (a) Name  
   (b) Dept  
   (c) tot_credit  
   (d) ID

   answer: d — ID  
   explanation: The attributes name, dept and tot_cred can have same values unlike ID.

22. **Which of the following is always a super key?** *[nipu bhai mcq 373]*  
   (a) Candidate key  
   (b) Primary key  
   (c) Any set of attributes that uniquely identifies tuples  
   (d) Foreign key

   answer: c — Any set of attributes that uniquely identifies tuples  
   explanation: A super key is any set of attributes that uniquely identifies tuples.
   - Candidate key = minimal super key  
   - Primary key = chosen candidate key

23. **Which property is NOT required for a candidate key?** *[nipu bhai mcq 373]*  
   (a) Uniqueness  
   (b) Minimality  
   (c) Atomicity  
   (d) Non-null values

   answer: c — Atomicity  
   explanation: A candidate key must be:
   - Unique  
   - Minimal  
   - Non-null

24. **Atomicity is a property of attributes (1NF), not a key requirement.** *[nipu bhai mcq 373]*  
   A foreign key in a relation:

   (a) Must be unique  
   (b) Can have NULL values  
   (c) Must reference a primary key only  
   (d) Cannot repeat values

   answer: b — Can have NULL values  
   explanation: A foreign key:
   - May contain NULL values  
   - Can reference primary key or candidate key  
   - Can have duplicate values

25. **Which integrity constraint ensures that foreign key values match referenced keys?** *[nipu bhai mcq 373]*  
   (a) Domain integrity  
   (b) Entity integrity  
   (c) Referential integrity  
   (d) Functional integrity

   answer: c — Referential integrity  
   explanation: - Referential integrity ensures valid references between relations
   - Foreign key must match a referenced key or be NULL

26. **Entity integrity states that:** *[nipu bhai mcq 373]*  
   (a) Foreign keys cannot be NULL  
   (b) Primary key attributes cannot be NULL  
   (c) Attributes must be atomic  
   (d) Domains must be predefined

   answer: b — Primary key attributes cannot be NULL  
   explanation: Entity integrity rule ensures that primary key attributes are never NULL, so each tuple is uniquely identifiable.

27. **In a relational database, which of the following represents a foreign key?** *[nipu bhai mcq 373], [nipu bhai mcq clouditorg exam]*  
   (a) A field that uniquely identifies a record within its own table.  
   (b) A field that links one table to another by referencing the primary key of the other table.  
   (c) A field that stores calculated results of expressions.  
   (d) A field that stores non-key attributes.

   answer: b — A field that links one table to another by referencing the primary key of the other table.  
   explanation: A foreign key is an attribute (or set of attributes) in one table that refers to the primary key of another table.
   - It is used to establish and enforce a relationship between two tables.  
   - It ensures referential integrity, meaning the referenced value must exist in the parent table (or be NULL).

28. **A key that uniquely identifies each row and cannot be NULL is the** *[nipu bhai mcq clouditorg exam]*  
   (a) primary key  
   (b) foreign key  
   (c) composite attribute  
   (d) index only

   answer: a — primary key
   explanation: A table has only one primary key.

29. **A foreign key** *[nipu bhai mcq clouditorg exam]*  
   (a) must be unique in its own table always  
   (b) is the same as a candidate key  
   (c) cannot be NULL ever  
   (d) refers to the primary key of another table

   answer: d — refers to the primary key of another table
   explanation: It creates a link between two tables.

30. **A minimal set of attributes that can uniquely identify a row is a** *[nipu bhai mcq clouditorg exam]*  
   (a) foreign key  
   (b) non-key attribute  
   (c) candidate key  
   (d) composite attribute

   answer: c — candidate key
   explanation: One candidate key is chosen as the primary key.

### Off-topic / Misplaced (2)

#### Previous Year Questions (2)

1. **What represents a row in a relational database?** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) variable  
   B) tuple  
   C) entity  
   D) field

   answer: B — tuple  
   explanation: In relational terminology a row is a tuple and a column is an attribute.

2. **With SQL how can you insert "Olsen" as the "LastName" in the "Persons" table?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. INSERT INTO Persons(LastName) VALUES('Olsen')  
   b. INSERT INTO Persons (Olsen) VALUES('LastName')  
   c. INSERT INTO Person ('Olsen') INTO LastName  
   d. INSERT INTO Persons (LastName= 'Olsen')

   answer: a — INSERT INTO Persons(LastName) VALUES('Olsen')  
   explanation: INSERT names the columns in parentheses and supplies the matching values after VALUES.

## Model Test: BB AD (ICT) Exam Two — Database Management (40)

### Previous Year Questions (40)

1. **What is the primary function of a Database Management System (DBMS)?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Managing software installation  
   (b) Data processing  
   (c) Data storage and retrieval  
   (d) Computer networking

   answer: c — Data storage and retrieval  
   explanation: A DBMS is primarily responsible for storing and retrieving data efficiently.

2. **Which of the following is NOT a characteristic of a DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Data redundancy  
   (b) Data integrity  
   (c) Data security  
   (d) Data independence

   answer: a — Data redundancy  
   explanation: A DBMS aims to reduce data redundancy, so redundancy is not a characteristic of a DBMS.

3. **Which of the following is NOT a component of DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Query Processor  
   (b) Database Engine  
   (c) Database Table  
   (d) Indexing Engine

   answer: c — Database Table  
   explanation: A database table is a data structure, not a core DBMS component.

4. **Which one is not true for DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) DBMS ensures data accuracy  
   (b) DBMS is designed to handle large volumes of data  
   (c) DBMS provides frails security  
   (d) DBMS allows multiple users and applications

   answer: c — DBMS provides frails security  
   explanation: DBMS provides security; 'frails security' is not a true DBMS property.

5. **______ is a database management system which supports multiple users concurrently.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) distributed database system  
   (b) multiuser database system  
   (c) single-user database system  
   (d) centralized database system

   answer: b — multiuser database system  
   explanation: A multiuser database system allows multiple users to access and manipulate the same database simultaneously.

6. **In which of the following formats data is stored in the database management system?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Image  
   (b) Text  
   (c) Table  
   (d) Graph

   answer: c — Table  
   explanation: Relational DBMS stores data in tables consisting of rows and columns.

7. **Which of the following is a component of the DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Data  
   (b) Data Languages  
   (c) Data Manager  
   (d) All of the above

   answer: d — All of the above  
   explanation: Data, data languages, and data manager are all considered components related to a DBMS.

8. **The core components of an ER model are:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Entities  
   (b) Attributes  
   (c) Relationships  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: Entities, attributes, and relationships are the core components of the ER model.

9. **Which one is not a true statement?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Attribute is a connection between entities  
   (b) ER diagrams represent the E-R model in a database, making them easy to convert into relations  
   (c) These diagrams serve the purpose of real-world modeling of objects  
   (d) All of the above

   answer: a — Attribute is a connection between entities  
   explanation: An attribute is a property of an entity. The connection between entities is represented by a relationship.

10. **Which statement is true?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) A candidate Key is a set of attributes that can uniquely identify a tuple  
   (b) A primary Key is a set of attributes that can uniquely identify a tuple in a relation  
   (c) A super Key uniquely identifies each tuple and cannot have NULL values  
   (d) A Foreign Key is an attribute in one relation that refers to the primary key of another relation

   answer: d — A Foreign Key is an attribute in one relation that refers to the primary key of another relation  
   explanation: A foreign key is an attribute in one relation that refers to the primary key of another relation.

11. **Which of the following is not an example of DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 369], [nipu bhai mcq clouditorg exam]*  
   (a) MySQL  
   (b) Microsoft Access  
   (c) IBM DB2  
   (d) Google

   answer: d — Google  
   explanation: Google is a search engine, not a DBMS.

12. **Which of the following is not an integrity constraint?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Not null  
   (b) Positive  
   (c) Unique  
   (d) Check 'predicate'

   answer: b — Positive  
   explanation: Positive describes a type of value but is not a standard integrity constraint.

13. **Student(ID, name, dept name, tot_credit). In this query which attributes form the primary key?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Name  
   (b) Dept  
   (c) tot_credit  
   (d) ID

   answer: d — ID  
   explanation: ID uniquely identifies each student, while name, dept, and tot_credit can have duplicate values.

14. **The ______ operation performs a set union of two 'similarly structured' tables.** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Union  
   (b) Join  
   (c) Product  
   (d) Intersect

   answer: a — Union  
   explanation: A union combines all rows from two similarly structured tables.

15. **The ______ provides a set of operations that take one or more relations as input and return a relation as an output.** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Schematic representation  
   (b) Relational algebra  
   (c) Scheme diagram  
   (d) Relation flow

   answer: b — Relational algebra  
   explanation: Relational algebra takes relations as input and produces new relations as output.

16. **Which statement is not true for functional dependency?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) A functional dependency is denoted as X -> Y  
   (b) It is the foundation of database normalization  
   (c) It describes a relationship between two sets  
   (d) A many-to-many relationship is a functional dependency

   answer: d — A many-to-many relationship is a functional dependency  
   explanation: A many-to-many relationship is not a functional dependency.

17. **In SQL, which command is used to remove all rows from a table but keep its structure?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) DELETE  
   (b) DROP  
   (c) TRUNCATE  
   (d) REMOVE

   answer: c — TRUNCATE  
   explanation: TRUNCATE removes all rows but keeps the table structure. DROP deletes the structure as well.

18. **Which normal form removes transitive dependency?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: c — 3NF  
   explanation: 3NF removes transitive dependency, while 2NF removes partial dependency.

19. **Which of the following ensures that transactions are processed reliably?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Normalization  
   (b) Indexing  
   (c) ACID properties  
   (d) Deadlock

   answer: c — ACID properties  
   explanation: ACID properties ensure reliable transaction processing.

20. **Which SQL clause is used to group rows that have the same values in specified columns?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) ORDER BY  
   (b) GROUP BY  
   (c) HAVING  
   (d) DISTINCT

   answer: b — GROUP BY  
   explanation: GROUP BY groups rows for aggregate functions such as SUM, COUNT, and AVG.

21. **In relational databases, what does a foreign key represent?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) A unique identifier within the same table  
   (b) A reference to a primary key in another table  
   (c) A composite key within the same table  
   (d) A key that has NULL values

   answer: b — A reference to a primary key in another table  
   explanation: A foreign key maintains referential integrity by referencing a primary key in another table.

22. **Which of the following is NOT a valid SQL aggregate function?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) SUM()  
   (b) COUNT()  
   (c) AVG()  
   (d) UPDATE()

   answer: d — UPDATE()  
   explanation: UPDATE is a DML command, not an aggregate function.

23. **Deadlock in a database occurs when:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Two transactions wait for each other's locked resources  
   (b) A transaction runs indefinitely  
   (c) Indexing fails in a database  
   (d) Data is normalized incorrectly

   answer: a — Two transactions wait for each other's locked resources  
   explanation: Deadlock occurs when transactions wait for each other's locked resources and none can proceed.

24. **Which of the following statements about indexes is TRUE?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Index improves query performance but slows down updates/inserts  
   (b) Indexes always decrease database size  
   (c) Indexes remove duplicate rows  
   (d) Indexes are used only for foreign keys

   answer: a — Index improves query performance but slows down updates/inserts  
   explanation: Indexes make searches faster, but updates and inserts become slower because indexes must also be updated.

25. **What is the Cartesian product of two relations R(A,B) with 3 rows and S(C,D) with 4 rows?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 12  
   (c) 16  
   (d) 24

   answer: b — 12  
   explanation: Cartesian product rows = 3 x 4 = 12.

26. **SET concept is used in:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Network Model  
   (b) Hierarchical Model  
   (c) Relational Model  
   (d) None of these

   answer: a — Network Model  
   explanation: The SET concept is associated with the Network Model.

27. **Relational Algebra is:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Data Definition Language  
   (b) Meta Language  
   (c) Procedural Query Language  
   (d) None of the above

   answer: c — Procedural Query Language  
   explanation: Relational algebra is a procedural query language.

28. **Key to represent the relationship between tables is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Primary key  
   (b) Secondary Key  
   (c) Foreign Key  
   (d) None of these

   answer: c — Foreign Key  
   explanation: A foreign key represents the relationship between tables.

29. **______ produces the relation that has attributes of R1 and R2.** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Cartesian product  
   (b) Difference  
   (c) Intersection  
   (d) Product

   answer: a — Cartesian product  
   explanation: The Cartesian product produces a relation containing attributes of both R1 and R2.

30. **Which of the following is a valid SQL type?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 349], [nipu bhai mcq clouditorg exam]*  
   (a) CHARACTER  
   (b) NUMERIC  
   (c) FLOAT  
   (d) All of the above

   answer: d — All of the above  
   explanation: CHARACTER, NUMERIC, and FLOAT are all valid SQL data types.

31. **Which of the following statements are syntactically valid SQL expressions? (1) SELECT NAME FROM EMPLOYEE; (2) SELECT * FROM EMPLOYEE WHERE SALARY = NULL; (3) SELECT * FROM EMPLOYEE WHERE NAME LIKE 'A%'; (4) SELECT * FROM EMPLOYEE WHERE SALARY BETWEEN 30000 AND 50000; (5) SELECT NULL FROM EMPLOYEE;** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) 1, 2, 3 and 4 only  
   (b) 1, 3, 4 and 5 only  
   (c) 1, 2 and 5 only  
   (d) 1, 3 and 5 only

   answer: b — 1, 3, 4 and 5 only  
   explanation: NULL cannot be compared using =; SQL uses IS NULL. Statements 1, 3, 4, and 5 are valid.

32. **Which of the following is a comparison operator in SQL?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) =  
   (b) LIKE  
   (c) BETWEEN  
   (d) All of the above

   answer: d — All of the above  
   explanation: =, LIKE, and BETWEEN are all used for comparison or matching in SQL.

33. **A set of possible data values is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) attribute  
   (b) degree  
   (c) tuple  
   (d) domain

   answer: d — domain  
   explanation: A domain is the set of possible data values for an attribute.

34. **A data dictionary is a special file that contains:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) The name of all fields in all files  
   (b) The width of all fields in all files  
   (c) The data type of all fields in all files  
   (d) All of the above

   answer: d — All of the above  
   explanation: A data dictionary stores metadata such as names, widths, and data types of fields.

35. **An instance of relational schema R(A,B,C) has distinct values of A, including NULL values. Which one of the following is true?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) A is a candidate key  
   (b) A is not a candidate key  
   (c) A is a Primary Key  
   (d) Both A and C

   answer: b — A is not a candidate key  
   explanation: A candidate key cannot contain NULL values, so A is not a candidate key.

36. **The natural join is equal to:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Cartesian Product  
   (b) Combination of Union and Cartesian product  
   (c) Combination of selection and Cartesian product  
   (d) Combination of projection and Cartesian product

   answer: d — Combination of projection and Cartesian product  
   explanation: Natural join can be expressed as a combination of projection and Cartesian product.

37. **A data manipulation command that combines the records from one or more tables is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) SELECT  
   (b) PROJECT  
   (c) JOIN  
   (d) PRODUCT

   answer: c — JOIN  
   explanation: JOIN combines records from one or more tables based on related columns.

38. **In E-R diagram generalisation is represented by:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Ellipse  
   (b) Dashed ellipse  
   (c) Rectangle  
   (d) Triangle

   answer: d — Triangle  
   explanation: In E-R diagrams, generalization is represented by a triangle.

39. **A table joined with itself is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) Join  
   (b) Self Join  
   (c) Outer Join  
   (d) Equal Join

   answer: b — Self Join  
   explanation: A self join is a join in which a table is joined with itself.

40. **______ data type can store unstructured data.** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq clouditorg exam]*  
   (a) RAW  
   (b) CHAR  
   (c) NUMERIC  
   (d) VARCHAR

   answer: a — RAW  
   explanation: RAW data type can store unstructured data.

## Relational Model & Terminology (39)

### Relational Model Fundamentals (38)

#### Previous Year Questions (9)

1. **What is the degree of relation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** a degree of relationship represents the number of entity types that are associated with a relationship.

   answer: The degree of a relationship is the number of entity types taking part in it  
   explanation: A unary relationship involves one entity type, binary two and ternary three; for a relation (table) the degree instead means its number of attributes.

2. **Which one of the following is true for a tuple in a database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) A tuple in a database represents a column  
   b) A tuple in a database represents database schema.  
   c) A tuple in a database represents a Record  
   d) A tuple in a database represents a Database topology

   answer: c — A tuple in a database represents a Record  
   explanation: A tuple is one row of a table, which holds all the field values of a single record.

3. **In a table an attribute named interest is defined as follows,** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   When which one is the correct format for the interest columns?  
   a) 65.2  
   b) 7.2  
   c) 19.02  
   d) 1.03

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

4. **Which one is not unary operator in relational algebra?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*  
   A) Select  
   B) Project  
   C) Union  
   D) Renames

   answer: C — Union  
   explanation: Union combines two relations, so it is a binary operator; select, project and rename each work on a single relation.

5. **Which one is an entity?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) Roll No.  
   B) Student  
   C) Passport No.  
   D) Department ID

   answer: B — Student  
   explanation: Student is a real-world object with its own attributes, while roll no, passport no and department ID are attributes of an entity.

6. **Flat file database is most useful for ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*  
   A) Large scale users  
   B) Banking  
   C) Small-group situation.  
   D) Chain stores

   answer: C — Small-group situation  
   explanation: A flat file stores everything in one table with no relationships, which suits a small, simple dataset but not large multi-user systems.

7. **What represents a row in a relational database?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 330]*  
   (a) Variable  
   (b) tuple  
   (c) entity  
   (d) field

   answer: b — tuple

8. **In database, a field is ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*  
   A) Label  
   B) Category of Information  
   C) Group of related records  
   D) Table of information

   answer: B — Category of Information  
   explanation: A field is a single column holding one category of data, such as name or date of birth, for every record.

9. **Database Management system (DBMS) comprise data in tabular form with rows and column. The rows are called -------- and columns are called--------** *[SBI 2008 nipu bhai mcq 330]*  
   (a) Fields/Records  
   (b) Records/Fields  
   (c) Fields/Ranges  
   (d) Records/Ranges

   answer: b — Records/Fields

#### Practice Questions (29)

1. **The set of permitted values for each attribute is called its** *[nipu bhai mcq 329]*  
   (a) Attribute set  
   (b) Attribute range  
   (c) Domain  
   (d) Group

   answer: c — Domain  
   explanation: Domain is defined as the set of permitted values for each attribute. The values of that attribute must lie within the defined domain.

2. **A______ in a table represents a relationship among a set of values.** *[nipu bhai mcq 330]*  
   (a) Column  
   (b) Key  
   (c) Row  
   (d) Entry

   answer: c — Row  
   explanation: Column has only one set of values. Keys are constraints and row is one whole set of attributes. Entry is just a piece of data.

3. **The term ______ is used to refer to a row.** *[nipu bhai mcq 330]*  
   (a) Attribute  
   (b) Tuple  
   (c) Field  
   (d) Instance

   answer: b — Tuple  
   explanation: Tuple is one entry of the relation with several attributes which are fields.

4. **The column of a table is referred to as the** *[nipu bhai mcq 332]*  
   (a) Tuple  
   (b) Attribute  
   (c) Entity  
   (d) Degree

   answer: b — Attribute  
   explanation: Every column of the table is referred to as attribute. Row of the table are called as tupples. Number of columns in the table defines the degree of the table.

5. **Relation C is the join of relation A and relation B on condition p. Which of the following statements must be true in all cases?** *[nipu bhai mcq 338]*  
   (a) The cardinality of C is greater than the cardinality of A.  
   (b) The arity of C is greater than the arity of A.  
   (c) The cardinality of C is less than the cardinality of A.  
   (d) None of the above

   answer: b — The arity of C is greater than the arity of A.
   explanation: A join's result has the attributes of both relations, so its arity (number of columns) is larger; its number of rows can be anything.

6. **A relation (from the relational database model) consists of a set of tuples, which implies that** *[nipu bhai mcq 353]*  
   (a) Relational model supports multi-valued attributes whose values can be represented in sets.  
   (b) For any two tuples, the values associated with all of their attributes may be the same.  
   (c) For any two tuples, the value associated with one or more of their attributes must differ.  
   (d) All tuples in a particular relation may have different attributes.

   answer: c — For any two tuples, the value associated with one or more of their attributes must differ.
   explanation: A relation is a set, so no two tuples can be identical; they must differ in at least one attribute.

7. **Which of the following operations is not pen the five basic set operations in relational** *[nipu bhai mcq 356]*  
   (a) Union  
   (b) Division  
   (c) Cartesian Product  
   (d) Set Difference

   answer: b — Division  
   explanation: Five primitive operators of Codd's algebra are the selection, the projection the Cartesian product, the set union and the set difference.

8. **Which of the following relational algebraic operation is not a commutative operation?** *[nipu bhai mcq 356]*  
   (a) Union  
   (b) Intersection  
   (c) Selection  
   (d) Projection

   answer: d — Projection
   explanation: Union, intersection and selection give the same result in either order, but projecting in a different order can fail or give different columns.

9. **Consider a banking database with the following relation with three attributes loans (br_name loan_no, amount). Find the appropriate query for the given statements below: "Find the loan number for each loan of an amount greater than 20000"** *[nipu bhai mcq 357]*  
   (a) {t|t∈ loans ^ t [amount] > 20000) where 't' is a tuple  
   (b) {t| ∃ s∈ loans (t[loan_no] = S[loan_no] ^ [amount] > 20000}  
   (c) {t| ∀ s∈ loans (t[loan_no] = S[loan_no] ^ [amount] > 20000}  
   (d) None of the above.

   answer: b — {t| ∃ s∈ loans (t[loan_no] = S[loan_no] ^ [amount] > 20000}  
   explanation: Loans (br_name, loan_no, amount)
   For the query "find the loan number for each loan of an amount greater than 20000".  
   We have to check for each loan to find a loan amount which is greater than 20,000.  
   Clearly (b) [t|∃ s∈e loans (t [loan_no.] = S[loan_no.] ^[amount] > 20000)

10. **Let r and s be two relations over the relation schemas R and S respectively, and let A be an attribute in R. Then the relational algebra expression σA=a (r ⋈ s) is always equal to** *[nipu bhai mcq 357]*  
   (a) σA=a (r)  
   (b) r  
   (c) σA=a (r) ⋈ s  
   (d) None of these

   answer: c — σA=a (r) ⋈ s
   explanation: The condition A = a only involves r's attribute, so the selection can be done on r before the join.

11. **Which of the following is wrong?** *[nipu bhai mcq 357]*  
   (a) πl₁ l₂ (E₁ ⋈θ E₂) = (πl₁ (E₁)) ⋈θ (πl₁ (E₂))  
   (b) σp(E₁ − E₂) = σp(E₁) − E₂  
   (c) σθ1 ^ θ2(E) = σθ1 (σθ2 (E))  
   (d) E₁ ⋈ E₂ = E₂ ⋈θ E₁

   answer: d — E₁ ⋈ E₂ = E₂ ⋈θ E₁  
   explanation: E₁ ⋈ E₂ = E ⋈θ E₁ is not equivalent because θ join is not cumulative hence the entries in E₁ ⋈θ E₂ and E₂ ⋈θ E₁ may not be same.

12. **Join Selectivity of a relation R in a natural join with a relation S is the ------** *[nipu bhai mcq 358]*  
   (a) Ratio of the distinct attribute values for attribute A participating in the join to the total number of distinct attributes for the same attribute in R  
   (b) Ratio of the non-distinct attribute values for attribute A participating in the join to the total number of distinct values for the same. attribute in R  
   (c) Ratio of the distinct attribute values for attribute A participating in the join to the total number of non-distinct values for the same attribute in R.  
   (d) None of the above

   answer: a — Ratio of the distinct attribute values for attribute A participating in the join to the total number of distinct attributes for the same attribute in R
   explanation: Join selectivity is the fraction of R's distinct values of the join attribute that actually take part in the join.

13. **Information about a collection of students is given by the relation studinfo (studId, name, sex). The relation enroll (studid, CourseId) gives which student has enrolled for (or taken) what course(s). Assume that every course is taken by at least one male and at least one female student. What does the following relational algebra expression represent?** *[nipu bhai mcq 358]*  
   πcourseid ((πstudid(σsex="female" (studinfo)) × πcourseid (enroll))− enroll)

   (a) Courses in which all the female students are enrolled  
   (b) Courses in which a proper subset of female students are enrolled  
   (c) Courses in which only male students are enrolled  
   (d) None of the above

   answer: b — Courses in which a proper subset of female students are enrolled
   explanation: The expression finds (female student, course) pairs that are missing from enroll, so it returns courses that not all female students took — a proper subset of them.

14. **Select the relational expression which could possibly return the following result:** *[nipu bhai mcq 358]*  
   ![Result table with attributes a and c: rows (1, 2) and (2, 3)](images/database-p358-q140-relational-result-table.jpg)

   (a) Πa, c (σa=cR)  
   (b) Πa\<c (Πa, cR)  
   (c) Πa<2R  
   (d) σa\<c (Πa, c R)

   answer: d — σa\<c (Πa, c R)  
   explanation: As we can see clearly both entries of (a < c). Also for selecting the entries we have to project on R.

15. **The ______ operation performs a set union of two “similarly structured” tables** *[nipu bhai mcq 369]*  
   (a) Union  
   (b) Join  
   (c) Product  
   (d) Intersect

   answer: a — Union  
   explanation: A union combines all the rows from two tables that have the same structure and olumn names, essentially merging the data sets together, without considering duplicate entries.

16. **The ________ provides a set of operations that take one or more relations as input and return a relation as an output.** *[nipu bhai mcq 369]*  
   (a) Schematic representation  
   (b) Relational algebra  
   (c) Scheme diagram  
   (d) Relation flow

   answer: b — Relational algebra  
   explanation: Relational algebra is a set of operations that can be used to manipulate data stored in relational databases. It takes relations (tables) as input and produces new relations as output.

17. **Which of the following operations does not modify the database?** *[nipu bhai mcq 372]*  
   (a) Sorting  
   (b) Append  
   (c) Insertion at the beginning  
   (d) Modify

   answer: a — Sorting  
   explanation: Sorting does not involving addition/ insertion or modification of any element.

18. **Which of the following operations is based on relational algebra?** *[nipu bhai mcq 373]*  
   (a) rename and union  
   (b) select and union  
   (c) only union  
   (d) rename, select and union

   answer: d — rename, select and union  
   explanation: Rename, select and union are some of the operations of relational algebra.

19. **Which of the following is NOT allowed in a relation but is allowed in a table?** *[nipu bhai mcq 373]*  
   (a) Duplicate rows  
   (b) NULL values  
   (c) Atomic attributes  
   (d) Fixed number of columns

   answer: a — Duplicate rows  
   explanation: In the relational model, a relation is a set of tuples, and sets do not allow duplicate elements.
   A table in practice (e.g., in SQL) may contain duplicate rows unless constrained.

20. **A relation has 10 attributes and 50 tuples. What are its degree and cardinality?** *[nipu bhai mcq 373]*  
   (a) Degree = 50, Cardinality = 10  
   (b) Degree = 10, Cardinality = 50  
   (c) Degree = 50, Cardinality = 50  
   (d) Degree = 10, Cardinality = 10

   answer: b — Degree = 10, Cardinality = 50
   explanation: Degree is the number of attributes (10) and cardinality is the number of tuples (50).

21. **In relational databases, a NULL value represents:** *[nipu bhai mcq 373]*  
   (a) Zero  
   (b) Empty string  
   (c) Unknown or not applicable  
   (d) False

   answer: c — Unknown or not applicable  
   explanation: NULL means:
   - Value is unknown, missing, or not applicable  
   - It is not zero or empty string

22. **Which of the following correctly represents a relational schema?** *[nipu bhai mcq 373]*  
   (a) STUDENT(name, roll, age)  
   (b) STUDENT = {name, roll, age}  
   (c) STUDENT(name: string, roll: int)  
   (d) STUDENT(name → roll → age)

   answer: a — STUDENT(name, roll, age)  
   explanation: A relational schema is written as: RelationName(Attribute1, Attribute2, ...)

23. **Which statement about tuples in a relation is TRUE?** *[nipu bhai mcq 373]*  
   (a) Tuples are ordered  
   (b) Order of tuples affects the relation  
   (c) Tuples have no order  
   (d) Tuples must be sorted by primary key

   answer: c — Tuples have no order  
   explanation: In the relational model, a relation is a set, so tuple order does not matter.

24. **What is relation calculus?** *[nipu bhai mcq clouditorg exam]*  
   (a) Procedural language  
   (b) Non-procedural language  
   (c) High-level language  
   (d) Data Definition language

   answer: b — Non-procedural language
   explanation: Relational calculus specifies what to retrieve, not how.

25. **Rows of a relation are known as _____** *[nipu bhai mcq clouditorg exam]*  
   (a) Degree  
   (b) Tuples  
   (c) Entity  
   (d) All of the above

   answer: b — Tuples
   explanation: The rows of a relation are called tuples; degree means the number of columns, and an entity is a separate concept (the source key said All of the above).

26. **Number of tuples in a relation is called** *[nipu bhai mcq clouditorg exam]*  
   (a) Entity  
   (b) Column  
   (c) Cardinality  
   (d) None of the above

   answer: c — Cardinality
   explanation: Cardinality is count of tuples/rows.

27. **In relation database, tuples divided into fields are known as** *[nipu bhai mcq clouditorg exam]*  
   (a) Queries  
   (b) Domains  
   (c) Relations  
   (d) All of the above

   answer: b — Domains
   explanation: Domains define allowable values/field-level perspective.

28. **In relational table, attribute corresponds to** *[nipu bhai mcq clouditorg exam]*  
   (a) Entity  
   (b) Row  
   (c) Column  
   (d) Both B and C

   answer: c — Column
   explanation: Attribute is a column.

29. **Number of attributes in a relation is** *[nipu bhai mcq clouditorg exam]*  
   (a) Degree  
   (b) Row  
   (c) Column  
   (d) All of the above

   answer: a — Degree
   explanation: Degree is the count of attributes/columns.

### Off-topic / Misplaced (Networking/Hardware) (1)

#### Previous Year Questions (1)

1. **Which one is TRUE for RFID?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)]*  
   A) Uses electromagnetic signal  
   B) Uses laser beam  
   C) Uses optical signal  
   D) Uses infrared

   answer: A — Uses electromagnetic signal  
   explanation: RFID tags and readers communicate over radio frequency electromagnetic waves, not light.

## ER Diagram & Data Modeling (36)

### Previous Year Questions (11)

1. **In an ER diagram, a rectangle represents:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 335], [Combined Bank Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam]*  
   (a) Relationship  
   (b) Attribute  
   (c) Entity  
   (d) Primary Key

   answer: c — Entity
   explanation: Rectangles represent entities, ellipses attributes and diamonds relationships.

2. **Let E1 and E2 be two entities in an E/R diagram with simple single-valued attributes. R1 and R2 are two relationships between E1 and E2, where R1 is one-to-many and R2 is many-to-many. R1 and R2 do not have any attributes of their own. What is the minimum number of tables required to represent this situation in the relational model?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) 2  
   b) 3  
   c) 4  
   d) 5

   answer: b — 3  
   explanation: E1 and E2 each need a table, the one-to-many R1 folds into the "many" side as a foreign key, but the many-to-many R2 needs its own table.

3. **Which of the following is an appropriate description of the mapping between the relational model and relational database as its implementations?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) A domain is mapped to a character type or a character string type.  
   b) A relation is mapped to a table  
   c) Attributes and columns are ordered from left to right  
   d) Neither tuples nor rows have duplicates

   answer: b — A relation is mapped to a table  
   explanation: In the relational model a relation becomes a table, a tuple becomes a row and an attribute becomes a column.

4. **What is the min and max number of tables required to convert an ER diagram with 2 entities and 1 relationship between them with partial participation constraints of both entities?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) Min 1 and max 2  
   (b) Min 1 and max 3  
   (c) Min 2 and max 3  
   (d) Min 2 and max 2

   answer: c — Min 2 and max 3  
   explanation: The two entities always need their own tables, and with partial participation on both sides the relationship needs a third table, though it can sometimes be merged.

5. **Consider an Entity-relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater that the cardinality of E2. Which of the following is true about R?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*  
   a. Every entity in E1 is associated with exactly one entity in E2  
   b. Some entity in E1 is associated with more than one entity in E2  
   c. Every entity in E2 is associated with exactly one entity in E1  
   d. Every entity in E2 is associated with at most one entity in E1

   answer: a — Every entity in E1 is associated with exactly one entity in E2  
   explanation: R is many-to-one from E1 to E2 and E1 participates totally, so each E1 entity maps to exactly one E2 entity.

6. **A relationship is given below in an ER diagram How many tables can be created (preferred) from below diagram?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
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
   explanation: For a many-to-one advisor relationship the link folds into the student table as a foreign key, so only instructor and student tables are needed.

7. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*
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
   explanation: The arrow marks a many-to-one relationship, which is stored as a foreign key in the student table rather than a separate table.

8. **Consider an Entity-relationship (ER) model where R is defined as a many-to-one relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater than the cardinality of E2, which of the following is true about R?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) Every entity in E1 is associated with exactly one entity in E2  
   b) Some entity in E1 is associated with more than one entity in E2  
   c) Every entity in E2 is associated with exactly one entity in E1  
   d) Every entity in E2 is associated with at most one entity on E1

   answer: a — Every entity in E1 is associated with exactly one entity in E2  
   explanation: Many-to-one from E1 to E2 with total participation means every E1 entity maps to exactly one E2 entity.

9. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*  
   a) Two  
   b) Three  
   c) Two or Three  
   d) No definite numbers

   answer: a — Two  
   explanation: A many-to-one relationship is represented by adding a foreign key to the "many" side, so two tables suffice.

10. **In an Entity-Relationship diagram many-to-many relationship corresponds to a -- in actual database.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*  
   A) Table  
   B) field  
   C) row  
   D) primary key

   answer: A — Table  
   explanation: A many-to-many relationship cannot be held by a foreign key, so it becomes its own junction table holding both keys.

11. **In an Entity-Relationship many-to-many relationship corresponds to a- ---in actual database.** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 366]*  
   (a) Table  
   (b) field  
   (c) row  
   (d) primary key

   answer: a — Table

### Practice Questions (25)

1. **A data model is a collection of conceptual tools for describing** *[nipu bhai mcq 329]*  
   (a) Data and data relationships.  
   (b) Data semantics and consistency constraints.  
   (c) Data, data relationship, data semantics and consistency constraints.  
   (d) None of the above

   answer: c — Data, data relationship, data semantics and consistency constraints.  
   explanation: Data models are the basic entities through which abstraction in a DBMS in introduced. It actually defines how data is connected to each other and how they are processed and stored inside the system.

2. **Choose the incorrect statements: 1. In network model, data is represented by a collection of records, and relationship among data are represented by links. 2. In hierarchical model, data and relationships among data are represented by records and links respectively. 3. In hierarchical model, the records are organized as a collection of arbitrary graphs. 4. In network model, the records are organized as a collection of trees.** *[nipu bhai mcq 329]*  
   (a) 1 and 3 only  
   (b) 2 and 3 only  
   (c) 3 and 4 only  
   (d) All are correct

   answer: c — 3 and 4 only
   explanation: In the hierarchical model records form trees and in the network model they form general graphs, so statements 3 and 4 are wrong.

3. **Choose the correct statement:** *[nipu bhai mcq 329]*  
   (a) Network models are complicated by physical keys, but the relational model is faster because it uses logical keys.  
   (b) Network models are complicated by logical keys, but the relational model is faster because it uses physical keys.  
   (c) Network model are complicated by logical keys, but the relational model is slower because it uses physical keys.  
   (d) Network model are complicated by physical keys, but the relational model is slower because it uses logical keys.

   answer: d — Network model are complicated by physical keys, but the relational model is slower because it uses logical keys.
   explanation: The network model uses physical pointers (physical keys), which make it complex; the relational model uses logical keys, which make it slower but simpler.

4. **The data in the database at particular moment of time is called** *[nipu bhai mcq 335]*  
   (a) Specialization  
   (b) snapshot  
   (c) intension  
   (d) extension

   answer: d — extension  
   explanation: In database terminology, extension refers to the actual data stored in the database at a specific moment in time. Since database contents change frequently, the extension also changes over time. Intension → Database schema (structure), which is relatively stable. Extension → Current data (state of the database)

5. **E-R modeling technique is a** *[nipu bhai mcq 335]*  
   (a) Top-down approach  
   (b) Bottom-up approach  
   (c) Left-right approach  
   (d) Both top-down and bottom-up

   answer: a — Top-down approach
   explanation: ER modelling starts from the overall entities and breaks them into attributes and relationships, a top-down approach.

6. **In an E-R diagram ellipses represent** *[nipu bhai mcq 335]*  
   (a) Entity sets  
   (b) Relationship among entity sets  
   (c) Attributes  
   (d) Link between attributes and entity sets

   answer: c — Attributes  
   explanation: In a E-R diagram, a rectangle represents entity set, relationship among entity set are represented by diamond box. Attributes are represented by ellipse and the link between attributes and entity set are represented by straight lines.

7. **Generally speaking, for a weak entity set to be meaningful it must be part of a** *[nipu bhai mcq 335]*  
   (a) One-to-one relationship  
   (b) One-to-many relationship  
   (c) Many-to-many relationship  
   (d) None of the above

   answer: b — One-to-many relationship  
   explanation: One strong entity may have many dependent weak entities but the weak entity must have exactly one strong entity.

8. **Consider an entity set employee that records information about all the employees of a bank. We may have a relationship set works-for, that is modeled by ordered pair of employee entities. The employee set is then a ——.** *[nipu bhai mcq 336]*  
   (a) Normal entity set  
   (b) Recursive entity set  
   (c) Multivalued entity set  
   (d) None of the above

   answer: b — Recursive entity set  
   explanation: Employee set is recursive entity set because employee has to work for some person which is also the employee of the bank. Each employee is recursively linked with the employee set itself.

9. **Which of the following statements is FALSE about weak entity set?** *[nipu bhai mcq 336]*  
   (a) Weak entities can be deleted automatically when their strong entity is deleted.  
   (b) Weak entity set avoids the data duplication and consequent possible inconsistencies caused by duplicating the key of the strong entity.  
   (c) A weak entity set has no primary keys unless attributes of the strong entity set on which it depends are included  
   (d) Tuples in a weak entity set are not partitioned according to their relationship with tuples in a strong entity set.

   answer: d — Tuples in a weak entity set are not partitioned according to their relationship with tuples in a strong entity set.  
   explanation: A weak entity set has no primary keys unless attributes of the strong entity set on which it depends are included are correct but Tuples in a weak entity set are not partitioned according to their relationship with tuples in a strong entity set. This is Incorrect, because tuples in a weak entity set are partitioned according to their relationship with tuples in a strong entity set.

10. **Consider the following Entity Relationship Diagram (ERD):** *[nipu bhai mcq 336]*  
   ![ERD with entities PERSON (Name, NID) and EXAM (ExamID, ExamName) joined by the relationship QUALIFICATION (QualifiedDate), M to N](images/database-p336-q44-erd-person-qualification-exam.jpg)

   Which of the following possible relations will not hold if the above ERD is mapped into a relation model?

   (a) Person (NID, Name)  
   (b) Qualification (NID. ExamID. QualifiedDate)  
   (c) Exam (ExamID. NID. ExamName)  
   (d) Exam (ExamID, ExamName)

   answer: c — Exam (ExamID. NID. ExamName)  
   explanation: For the given E-R diagram, there will be follow in 3 relations: I. Person (NID Name) II. Exam (Exam ID. ExamName) III. Qualification (NID, ExamID, Qualified date) Nature of the relationship: one person can qualify many exams; one exam can be qualified by many persons. This is a Many-to-Many (M:N) relationship. Relational databases cannot directly store M:N relationships, so we must break it using a junction (associative) table here, Qualification.

11. **The following diagram represents the dependent entity from an Entity Relationship diagram:** *[nipu bhai mcq 337]*  
   ![ERD of the weak entity DEPENDENT with attributes Name, Gender, Birth Date, Address, Relationship and Age](images/database-p337-q45-erd-dependent-weak-entity.jpg)

   Select the characteristics which are represented by the above diagram.

   (a) BirthDate is a derived attribute  
   (b) Gender is an atomic attribute  
   (c) Address is a multivalued attribute  
   (d) Name is a key attribute

   answer: d — Name is a key attribute  
   explanation: Birthdate is not a derived attribute rather Age is a derived attributed which is represented by a dashed ellipse. There is no specific representation for atomic attribute. As per the given ERD, address is not multivalued attribute. Since the ellipse is underlined, hence name represents the key attribute.

12. **The attribute AGE is calculated from DATE_OF_BIRTH. The attribute AGE is** *[nipu bhai mcq 337]*  
   (a) Single valued  
   (b) Multi valued  
   (c) Composite  
   (d) Derived

   answer: d — Derived  
   explanation: The value for this type of attribute can be derived from the values of other related attributes or entities.

13. **Consider the entities 'hotel room', and 'person' with a many to many relationship 'loading' as shown below:** *[nipu bhai mcq 337]*  
   ![Hotel Room and Person connected through the Lodging relationship](images/database-p337-q47-erd-hotel-room-lodging-person.jpg)

   If we wish to store information about the rent payment to be made by person(s) occupying different hotel rooms, then this information should appear as an attribute of

   (a) Person  
   (b) Hotel Room  
   (c) Lodging  
   (d) None of the above

   answer: c — Lodging  
   explanation: Since it's a many to many relationships. Hence hotel room can be occupied by multiple person and a person can lodge multiple rooms. Hence the rate payment should appear as an attribute of lodging.

14. **Entity set TRANSACTION has the attributes transaction number, date, amount. Entity set ACCOUNT has the attributes account number, customer name, balance. Which is the discriminator of the weak entity?** *[nipu bhai mcq 342]*  
   (a) Account number  
   (b) Transaction number  
   (c) (Account number, date)  
   (d) Date

   answer: b — Transaction number  
   explanation: We can clearly see that transaction is the weak entity with the discriminator (key for weak entity) as transaction number. This discriminator is used to uniquely identify each transaction of a particular account.

15. **Which is the primary key of the weak entity?** *[nipu bhai mcq 342]*  
   (a) Account number  
   (b) (Account number, transaction number)  
   (c) (Account number, date)  
   (d) (Transaction number, date)

   answer: b — (Account number, transaction number)  
   explanation: In order to identify each transaction of any account the key of strong entity with the addition of the discriminator of weak entity can be taken. Here [Account number, transaction number] act as the primary key of weak entity. This is because weak entity has no existence without strong entity.

16. **Which one is not true statement?** *[nipu bhai mcq 368]*  
   (a) Attribute is a connection between entities  
   (b) ER diagrams represent the E-R model in a database, making them easy to convert into relations  
   (c) These diagrams serve the purpose of real-world modeling of objects which makes them intently useful.  
   (d) All of the above

   answer: a — Attribute is a connection between entities  
   explanation: An attribute: It is a characteristic or property of an entity, like a person's name or age. It's not the connection between entities.
   The connection between entities: It is represented by a relationship in an ER diagram.

17. **Which statement is true-** *[nipu bhai mcq 372]*  
   (a) In an E-R diagram an entity set is represent by a Rectangle  
   (b) In an E-R diagram an entity set is represent by a Ellipse  
   (c) In an E-R diagram an entity set is represent by a Diamond box  
   (d) In an E-R diagram an entity set is represent by a Circle

   answer: a — In an E-R diagram an entity set is represent by a Rectangle  
   explanation: The correct statement is a) In an E-R diagram an entity set is represented by a Rectangle.
   Rectangle: Rectangles are used to symbolize entities, which are the main objects or things being represented in the database.  
   Ellipse: Ellipses typically represent attributes, which are the characteristics or properties of an entity.  
   Diamond: Diamonds represent relationships between entities.  
   Circle: Circles are not commonly used in ER diagrams for representing entity sets.

18. **Which of the following correctly describes a weak entity?** *[nipu bhai mcq 374]*  
   (a) An entity that has more than one key  
   (b) An entity that does not have a primary key of its own  
   (c) An entity that participates totally in all relationships  
   (d) An entity with only one attribute

   answer: b — An entity that does not have a primary key of its own  
   explanation: A weak entity:
   - Cannot be uniquely identified by its own attributes  
   - Depends on a strong (owner) entity  
   - Uses a partial key along with the owner's key

19. **Total participation of an entity set in a relationship implies that:** *[nipu bhai mcq 374]*  
   (a) Every entity must participate in at least one relationship instance  
   (b) Some entities may not participate in any relationship  
   (c) Participation is optional  
   (d) Entity has multiple relationships

   answer: a — Every entity must participate in at least one relationship instance  
   explanation: Total participation means every entity instance of the entity set must participate in the relationship.
   (Shown by double line in ER diagram)

20. **Which of the following is an example of a multivalued attribute?** *[nipu bhai mcq 374]*  
   (a) Age  
   (b) Date of birth  
   (c) Phone numbers  
   (d) Roll number

   answer: c — Phone numbers  
   explanation: An entity can have multiple phone numbers, so it is a multivalued attribute (represented by double oval).

21. **Which of the following is correct after mapping to relational model?** *[nipu bhai mcq 374]*  
   (a) W will have its own primary key  
   (b) W will include primary key of S as foreign key  
   (c) W cannot have any key  
   (d) W does not require a table

   answer: b — W will include primary key of S as foreign key  
   explanation: A weak entity set W depends on strong entity S.
   - Weak entity uses owner's primary key  
   - Primary key of W = (Partial key + PK of S)

22. **In an ER diagram, an entity is shown by a** *[nipu bhai mcq clouditorg exam]*  
   (a) diamond  
   (b) ellipse  
   (c) triangle  
   (d) rectangle

   answer: d — rectangle
   explanation: Diamond = relationship, ellipse = attribute.

23. **In an ER diagram, a relationship is shown by a** *[nipu bhai mcq clouditorg exam]*  
   (a) rectangle  
   (b) ellipse  
   (c) diamond  
   (d) circle

   answer: c — diamond
   explanation: It connects entities.

24. **One-to-many relationship means** *[nipu bhai mcq clouditorg exam]*  
   (a) One class may have many teachers  
   (b) One teacher can have many classes  
   (c) Many classes may have many teachers  
   (d) Many teachers may have many classes

   answer: b — One teacher can have many classes
   explanation: One entity instance relates to many instances of another entity.

25. **Grouping lower entities into one higher-level entity is** *[nipu bhai mcq clouditorg exam]*  
   (a) Specialization  
   (b) Generalization  
   (c) Aggregation  
   (d) None of the above

   answer: b — Generalization
   explanation: Generalization is bottom-up abstraction.

## Concurrency Control & Locking (30)

### Previous Year Questions (5)

1. **Which of the following is not a factor in determining the concurrency control behavior of SQL Server?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Lock level  
   b) Transaction isolation level  
   c) Cursor concurrency setting  
   d) Locking hints

   answer: a — Lock level  
   explanation: SQL Server decides concurrency from the transaction isolation level, the cursor concurrency setting and any locking hints; "lock level" is not one of those settings.

2. **In a DBMS, when multiple transaction programs update the same database simultaneously, which of the following is a technology that is used to prevent logical contradictions?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Exclusive Control  
   b) Integrity constraint  
   c) Normalization  
   d) Reorganization

   answer: a — Exclusive Control  
   explanation: An exclusive lock stops any other transaction touching the item while it is being updated, so the two updates cannot contradict each other.

3. **Which of the below is responsible for controlling the interaction among simultaneous transaction?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Serializable controller  
   b) Concurrency Control Manager  
   c) Transportation management system  
   d) Multiple Access Protocol

   answer: b — Concurrency Control Manager  
   explanation: The concurrency control manager grants and releases locks and enforces a serializable schedule among running transactions.

4. **In strict two phase locking protocol-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) All exclusive mode locks taken by transaction be held until transaction commit  
   b) All exclusive mode locks taken by transaction can be released before transaction commits  
   c) All locks can be released before transaction commits  
   d) None of these

   answer: a — All exclusive mode locks taken by transaction be held until transaction commit  
   explanation: Holding write locks to the end prevents other transactions reading uncommitted data, so cascading rollbacks cannot happen.

5. **A shared lock allows which of the following type of transaction to occur?** *[Combined Bank Maintenance Engineer 2018 compact it 224 (ET: N/A)]*  
   A) Delete  
   B) Insert  
   C) Read  
   D) Update

   answer: C — Read  
   explanation: A shared lock lets many transactions read the item at once but blocks any write.

### Practice Questions (25)

1. **The concept of locking can be used to solve the problem of** *[nipu bhai mcq 361]*  
   1. Lost update
   2. Uncommitted dependency
   3. Inconsistent data
   4. Deadlock

   (a) 1 and 4  
   (b) 2, 3 and 4  
   (c) 1, 2 and 3  
   (d) All 1, 2, 3 and 4 can be solved

   answer: c — 1, 2 and 3  
   explanation: The concept of locking can be used to solve the problem of lost update, uncommitted dependency and prevents inconsistency among data but it is not capable of preventing the deadlock always.

2. **What are the potential problems when a DBMS executes multiple transactions concurrently?** *[nipu bhai mcq 361]*  
   1. The lost update problem
   2. The dirty read problem
   3. The unrepeatable read problem
   4. The phantom problem

   (a) 3 and 4 only  
   (b) 1, 2 and 4 only  
   (c) 2 and 3 only  
   (d) All of 1, 2, 3 and 4

   answer: d — All of 1, 2, 3 and 4  
   explanation: Lost update problem, dirty read problem, unrepeatable read problem and phantom problems are potential problems that might occur when a DBMS executes multiple transactions concurrently.

3. **Assume transaction A holds a shared lock R transaction B also requests for a shared lock R, it will** *[nipu bhai mcq 362]*  
   (a) Result in a deadlock situation  
   (b) Immediately be granted  
   (c) Immediately be rejected  
   (d) Be granted as soon as it is released by A

   answer: b — Immediately be granted  
   explanation: Since transaction A holds only a shared lock on R, any number of transactions can read the data from the requested item using shared locking Hence B's request will be granted immediately, option (b) is correct.

4. **Which of the following steps must be taken while choosing a victim?** *[nipu bhai mcq 370]*  
   (a) Avoiding starvation  
   (b) Number of transactions involved in rollback  
   (c) Data items used by the transaction  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: While choosing a victim we much choose the one with a minimum cost. That is the one which avoids starvation, the one with the least number of transaction involved in the rollback and the one with the least amount of data items used.

5. **The deadlock state can be changed back to stable state by using ________ statement.** *[nipu bhai mcq 370]*  
   (a) Commit  
   (b) Rollback  
   (c) Savepoint  
   (d) Deadlock

   answer: b — Rollback  
   explanation: The deadlock state in a database system can be changed back to a stable state by using the Rollback statement.

6. **The deadlock in a set of a transaction can be determined by** *[nipu bhai mcq 370]*  
   (a) Read-only graph  
   (b) Wait graph  
   (c) Wait-for graph  
   (d) All of the mentioned

   answer: c — Wait-for graph
   explanation: A wait-for graph has an edge Ti → Tj when Ti waits for a lock held by Tj; a cycle in it means deadlock.

7. **During the execution of a transaction, a deadlock occurs. What is a typical solution to resolve this issue?** *[nipu bhai mcq 370]*  
   (a) Increasing the transaction timeout period  
   (b) Rolling back one of the transactions involved in the deadlock  
   (c) Eliminating all indexes on the tables involved  
   (d) Splitting the transaction into smaller transactions

   answer: b — Rolling back one of the transactions involved in the deadlock  
   explanation: A deadlock occurs when two or more transactions are waiting indefinitely for resources held by each other.
   Typical solution:  
   The DBMS detects the deadlock and rolls back one of the transactions to break the cycle.  
   The rolled-back transaction can then be retried later.  
   Other options:  
   (a) Increasing timeout → Doesn't solve deadlocks; it just delays detection.  
   (c) Eliminating indexes → Unrelated; may affect performance, not deadlock.  
   (d) Splitting transactions → Might help reduce contention, but does not guarantee deadlock resolution.

8. **Selecting the victim to be rollbacked to the previous state is determined by the minimum cost. The factors determining cost of rollback is** *[nipu bhai mcq 371]*  
   (a) How long the transaction has computed, and how much longer the transaction will compute before it completes its designated task  
   (b) How many data items the transaction has used  
   (c) How many more data items the transaction needs for it to complete  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: We should roll back those transactions that will incur the minimum cost.

9. **Challenges of Lock-Based Protocols** *[nipu bhai mcq 371]*  
   (a) Deadlock  
   (b) Starvation  
   (c) a & b  
   (d) none

   answer: c — a & b  
   explanation: Challenges of Lock-Based Protocols
   Deadlock: A situation where two or more transactions are waiting for each other to release a lock, creating a circular dependency that blocks all involved transactions.  
   Starvation: One transaction might be repeatedly denied access to a resource by the lock manager, preventing it from ever acquiring the lock it needs.

10. **In lock-based protocols for databases, there are generally ___ primary types of locks.** *[nipu bhai mcq 371]*  
   (a) 8  
   (b) 6  
   (c) 3  
   (d) 2

   answer: d — 2  
   explanation: Types of Locks
   Shared Lock (S-Lock): Also known as a read lock, it allows multiple transactions to read the same data item concurrently but prevents any from writing to it.  
   Exclusive Lock (X-Lock): Also known as a write lock, it allows only one transaction to access a data item for both reading and writing, and no other transactions can access it simultaneously.

11. **If Locking as well as Unlocking can be performed in 2 phases, a transaction is considered to follow the Two-Phase Locking protocol. The two phases are known as** *[nipu bhai mcq 371]*  
   (a) growing phases  
   (b) shrinking phases  
   (c) a & b  
   (d) none of above

   answer: c — a & b  
   explanation: The two phases are known as the growing and shrinking phases.
   1. Growing Phase: In this phase, we can acquire new locks on data items, but none of these locks can be released.  
   2. Shrinking Phase: In this phase, the existing locks can be released, but no new locks can be obtained.

12. **The causes of starvation :** *[nipu bhai mcq 372]*  
   (a) When the locked item waiting scheme is not correctly controlled.  
   (b) When a resource leak occurs.  
   (c) The same transaction is repeatedly chosen as a victim.  
   (d) above all

   answer: d — above all  
   explanation: When a transaction must wait an unlimited period for a lock, it is referred to as starvation. The following are the causes of starvation:
   1. When the locked item waiting scheme is not correctly controlled.  
   2. When a resource leak occurs.  
   3. The same transaction is repeatedly chosen as a victim.

13. **Which of the following schedules is conflict serializable?** *[nipu bhai mcq 374]*  
   (a) T1 → T2 → T3  
   (b) T2 → T1 → T3  
   (c) T1 → T3 → T2  
   (d) All of the above

   answer: d — All of the above  
   explanation: Consider three transactions:
   - T1: R(A), W(A)  
   - T2: R(A), W(A)  
   - T3: R(B), W(B)  
   - Conflicts occur only on same data item  
   - T3 accesses B, no conflict with T1 or T2  
   - T1 and T2 can be serialized in any order

14. **Consider the following two statements about database transaction schedules:** *[nipu bhai mcq 375]*  
   I. Strict two-phase locking protocol generates conflict serializable schedules that are also recoverable.
   II. Timestamp-ordering concurrency control protocol with Thomas write rule can generate view serializable schedules that are not conflict serializable.
   Which of the above statements is/are TRUE?

   (a) Both I and II  
   (b) Neither I nor II  
   (c) II only  
   (d) I only

   answer: a — Both I and II  
   explanation: - Strict two-phase locking protocol generates conflict serializable schedules that are also recoverable
   - Timestamp-ordering concurrency control protocol with Thomas write rule can generate view serializable schedules that are not conflict serializable.

15. **In a database management system that utilizes the Graph-Based Tree Protocol for concurrency control, a transaction T1 has successfully locked data items at nodes A and B, where A is the parent of B. If T1 now released its lock on A, which of the following actions can T1 legally perform next?** *[nipu bhai mcq 375]*  
   (a) T1 can re-lock node $A$ at any time if it needs to update it again  
   (b) T1 can lock a child node C of B, provided it still holds the lock on B  
   (c) T1 cannot acquire any new locks because it has entered its shrinking phase  
   (d) T1 can lock the root node of the tree to initiate a new traversal path

   answer: b — T1 can lock a child node C of B, provided it still holds the lock on B  
   explanation: - Transaction T1 can legally lock a child node C of B, provided it still holds the lock on B. Therefore, the correct option is (b).

16. **Which of the following concurrency control protocols ensure both conflict serializability and freedom from deadlock?** *[nipu bhai mcq 375]*  
   I. 2-phase locking
   II. Time-stamp ordering

   (a) I only  
   (b) II only  
   (c) Both I and II  
   (d) Neither I nor II

   answer: b — II only
   explanation: 2PL gives serializability but can deadlock; timestamp ordering gives conflict serializability and never makes transactions wait, so no deadlock.

17. **Which of the following properties is ALWAYS guaranteed by any schedule that strictly follows the Two-Phase Locking (2PL) protocol?** *[nipu bhai mcq 375]*  
   (a) Freedom from Deadlocks  
   (b) Freedom from Cascading Rollbacks  
   (c) View Serializability but not Conflict Serializablity  
   (d) Conflict Serializability

   answer: d — Conflict Serializability  
   explanation: - The fundamental theorem of the Two-Phase Locking (2PL) protocol states that any schedule generated by transactions strictly adhering to 2PL is guaranteed to be conflict serializable.
   - By enforcing a strict division between a growing phase (acquiring locks) and a shrinking phase (releasing locks), it ensures that the resulting precedence graph contains no cycles.  
   - Since conflict serializability is a stricter standard that automatically implies view serializability, it completely fulfills the system's serializability guarantees.

18. **Consider the Strict Two-Phase Locking (Strict 2PL) protocol. Which of the following statements is TRUE?** *[nipu bhai mcq 375]*  
   (a) It ensures serializability but may cause deadlocks  
   (b) It ensures serializability and prevents deadlocks  
   (c) It prevents deadlocks but does not ensure serializability  
   (d) It neither ensures serializability nor prevents deadlocks

   answer: a — It ensures serializability but may cause deadlocks
   explanation: Strict 2PL holds exclusive locks until commit, giving serializable and cascade-free schedules, but transactions can still deadlock.

19. **In a database management system using Multiple Granularity Locking (MGL), the data    items are organized in a tree hierarchy. If a transaction intends to explicitly lock a node at a lower level of the hierarchy in an Exclusive (X) mode, what lock must it first implicitly or explicitly obtain on all the ancestor nodes of that target node?** *[nipu bhai mcq 375]*  
   (a) Shared (S) lock  
   (b) Intent Shared (IS) lock  
   (c) Intent Exclusive (IX) lock  
   (d) No lock is required on ancestor nodes

   answer: c — Intent Exclusive (IX) lock  
   explanation: In Multiple Granularity Locking (MGL), a transaction must acquire the appropriate intention lock on all ancestor nodes before locking a target node at a lower level:
   - To lock a node in Shared (S) or Intent Shared (IS) mode, its ancestors must first be locked in Intent Shared (IS) or Intent Exclusive (IX) mode (or stronger).  
   - To lock a node in Exclusive (X), Intent Exclusive (IX), or Shared and Intent Exclusive (SIX) mode, all its ancestor nodes must be locked in Intent Exclusive (IX) or Shared and Intent Exclusive (SIX) mode.  
   Therefore, to explicitly place an Exclusive (X) lock on a lower-level node, a transaction must first obtain an Intent Exclusive (IX) lock (or SIX) on all its ancestors.

20. **What is a serial schedule in DBMS?** *[nipu bhai mcq 377]*  
   (a) Transactions are interleaved  
   (b) Transactions are executed in parallel  
   (c) Transactions are executed one after another  
   (d) Transactions skip certain operations

   answer: c — Transactions are executed one after another
   explanation: In a serial schedule one transaction finishes completely before the next one starts.

21. **Which of the following types of schedule always preserves consistency?** *[nipu bhai mcq 377]*  
   (a) Non-serial schedule  
   (b) Serial schedule  
   (c) Preemptive schedule  
   (d) Parallel schedule

   answer: b — Serial schedule
   explanation: Running transactions one at a time, each taking the database from one consistent state to another, always keeps it consistent.

22. **Which schedule allows concurrent execution but still ensures correctness like a serial schedule?** *[nipu bhai mcq 377]*  
   (a) Non-serializable schedule  
   (b) Serial schedule  
   (c) Serializable schedule  
   (d) Cascading schedule

   answer: c — Serializable schedule  
   explanation: - Serializable schedule: A concurrent schedule (non-serial) is called a serializable schedule if its outcome and effect on the database are equivalent to some serial execution of the same transactions. It permits interleaving and concurrent execution while maintaining consistency and correctness.
   - Serial schedule: Executes transactions one after another without any concurrency or interleaving at all.  
   - Non-serializable schedule: Does not guarantee equivalence to a serial schedule and can lead to inconsistent database states.  
   - Cascading schedule: Refers to a schedule where uncommitted transactions can cause a chain reaction of rollbacks (abort cascades), which is a separate property dealing with recoverability rather than basic serial equivalence.

23. **Which technique detects deadlocks using a cycle in a graph?** *[nipu bhai mcq 377]*  
   (a) Timeout method  
   (b) Wait-Die Scheme  
   (c) Wait-for Graph  
   (d) Lock Timeout

   answer: c — Wait-for Graph  
   explanation: - Wait-for Graph (WFG): This is a directed graph used for deadlock detection. Nodes represent processes, and edges represent a process waiting for another process to release a resource. If the graph contains a cycle, it indicates a deadlock.
   - Timeout method / Lock Timeout: These techniques do not look for cycles; they simply abort a transaction if it waits longer than a specified time limit.  
   - Wait-Die Scheme: This is a deadlock prevention technique based on timestamps, not a detection technique using graphs.

24. **What is the primary difference between Wait-Die and Wound-wait schemes?** *[nipu bhai mcq 377]*  
   (a) One uses exclusive locks, the other doesn’t  
   (b) Wait-Die uses preemption, Wound-Wait doesn’t  
   (c) Wait-Die lets older transactions wait; Wound-Wait forces younger to abort  
   (d) Wait-Die is for detection; Wound-Wait is for avoidance

   answer: c — Wait-Die lets older transactions wait; Wound-Wait forces younger to abort
   explanation: In wait-die an older transaction waits and a younger one is aborted; in wound-wait an older transaction forces (wounds) the younger one to abort.

25. **Which strategy can be used to avoid deadlocks in smaller databases?** *[nipu bhai mcq 377]*  
   (a) Restart the database frequently  
   (b) Random lock allocation  
   (c) Enforce lock ordering and use READ COMMITTED level  
   (d) Abort all long transactions

   answer: c — Enforce lock ordering and use READ COMMITTED level
   explanation: Always taking locks in the same order and holding them for less time (READ COMMITTED) greatly reduces deadlocks.

## Transaction Management & ACID (28)

### ACID Properties & Transaction Control (27)

#### Previous Year Questions (15)

1. **A to B transfer balance but not sent to B? Which property in ACID is responsible?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Atomicity  
   explanation: The transfer must happen completely or not at all; money leaving A without reaching B means the transaction was not atomic.

2. **Which one of these is not included in acid property of database?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Durability  
   (d) Display

   answer: d — Display  
   explanation: ACID stands for Atomicity, Consistency, Isolation and Durability — display is not one of them.

3. **What is the D in ACID property in database?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Durability

   answer: Durability  
   explanation: Durability guarantees that once a transaction commits, its changes survive crashes and power loss.

4. **A transaction completes its execution is said to be-** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*  
   a) Committed  
   b) Aborted  
   c) Rolled back  
   d) Successful

   answer: a — Committed  
   explanation: A transaction that finishes all its operations successfully enters the committed state and its changes become permanent.

5. **A transaction completes its execution is said to be** *[NPCBL (Software) 2023 nipu bhai mcq 366]*  
   (a) Committed  
   (b) Aborted  
   (c) Rolled back  
   (d) Successful

   answer: a — Committed

6. **Which one of the following commands is used to restore the database to the last committed state?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) Save point  
   b) Rollback  
   c) Commit  
   d) None of the

   answer: b — Rollback  
   explanation: ROLLBACK undoes everything done since the last COMMIT, returning the database to that committed state.

7. **Which one is not Database Transaction property?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) Atomicity  
   b) Consistency  
   c) Durability  
   d) Quality

   answer: d — Quality  
   explanation: The transaction properties are Atomicity, Consistency, Isolation and Durability; quality is not among them.

8. **Which one of the following is a failure to a system?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Boot crash  
   b) Read failure  
   c) Transaction failure  
   d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: A boot crash, a read failure and a transaction failure are all system failures the recovery manager must handle.

9. **How can your rollback a committed transaction in any DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) Using SQL rollback commands  
   b) Restoring the data from backups  
   c) Run the transaction again in Reverse order  
   d) All of the Above

   answer: b — Restoring the data from backups  
   explanation: A commit is final and cannot be rolled back, so the only way back is to restore from a backup and replay the logs.

10. **The packaged procedure that makes data in form permanent in the Database is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) Post  
   b) Post form  
   c) Commit form  
   d) None of the above

   answer: c — Commit form  
   explanation: COMMIT_FORM writes the changes held in the form's buffer permanently into the database.

11. **ROLLBACK command is used to undo the changes made by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) DDL commands  
   b) TCL commands  
   c) DML Commands  
   d) Commit command

   answer: c — DML Commands  
   explanation: ROLLBACK undoes uncommitted INSERT, UPDATE and DELETE work; DDL statements auto-commit and cannot be rolled back.

12. **Why is set transaction used in an oracle DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) For placing a name on a transaction  
   b) For committing a transaction  
   c) For locking a transaction  
   d) To setup transaction user parameters.

   answer: d — To setup transaction user parameters  
   explanation: SET TRANSACTION configures the transaction before it begins — its isolation level, read-only or read-write mode and rollback segment.

13. **After a transaction completes successfully, the changes it has made to the database persist, even if there are system failures. This property of transaction is known as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

   answer: d — Durability  
   explanation: Durability is the guarantee that committed changes survive any later system failure.

14. **It is a necessary requirement that the transaction is guaranteed to complete or the transaction is never started, so that an inconsistent state would not be visible except during the execution of the transaction. Such a property of transaction is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 154 (ET: DU)]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

   answer: a — Atomicity  
   explanation: Atomicity makes a transaction all-or-nothing, so no partial, inconsistent state is ever left behind.

15. **Which one is NOT an ACID property?** *[49th Special BCS nipu bhai mcq 361]*  
   (a) Authenticity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Authenticity

#### Practice Questions (12)

1. **TCL stands for:** *[nipu bhai mcq 346]*  
   (a) Transaction control language  
   (b) Transaction command languages  
   (c) Transaction connect languages  
   (d) None of the Mentioned

   answer: a — Transaction control language
   explanation: TCL (Transaction Control Language) has commands like COMMIT, ROLLBACK and SAVEPOINT.

2. **A transaction completes its execution is said to be** *[nipu bhai mcq 346]*  
   (a) Committed  
   (b) Aborted  
   (c) Rolled back  
   (d) Failed

   answer: a — Committed  
   explanation: A transaction the completer's its execution is said to be Committed.

3. **A ______ consists of a sequence of query for insert and update statements.** *[nipu bhai mcq 361]*  
   (a) Transaction  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: a — Transaction  
   explanation: A transaction is a sequence of operation executed as a single logical unit.

4. **Which of the following makes the transaction permanent in the database?** *[nipu bhai mcq 361]*  
   (a) View  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: b — Commit  
   explanation: Commit work commits the current transaction.

5. **The “all-or-none” property is commonly referred to as ________** *[nipu bhai mcq 361]*  
   (a) Isolation  
   (b) Durability  
   (c) Atomicity  
   (d) None of the mentioned

   answer: c — Atomicity
   explanation: Atomicity means a transaction is done completely or not at all.

6. **Which of the following schemes are used for ensuring atomicity?** *[nipu bhai mcq 362]*  
   (a) Log with deferred modification  
   (b) Log with immediate modification  
   (c) Shadow paging  
   (d) All of the above

   answer: d — All of the above  
   explanation: The following schemes ensure atomicity:
   - Log with deferred and immediate modification.  
   - Shadow paging.

7. **Which of the following cannot be restarted?** *[nipu bhai mcq 362]*  
   (a) Transaction aborted due to software error.  
   (b) Transaction aborted due to hardware error  
   (c) Transaction not aborted due to hardware or software error but aborted due to internal logic.  
   (d) Observable external writes.

   answer: d — Observable external writes.
   explanation: Once a transaction has written something visible outside the system (for example printed or sent), that action cannot be undone or restarted.

8. **Identify the characteristics of transactions** *[nipu bhai mcq 371]*  
   (a) Atomicity  
   (b) Durability  
   (c) Isolation  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: Atomicity:
   A transaction is treated as a single, indivisible unit. Either all of its operations is completed successfully, or none of them are.  
   Durability:  
   Once a transaction is committed, its changes are permanently stored in the database and persist even in the event of a system failure.  
   Isolation:  
   Transactions executed concurrently do not interfere with each other. It appears as if each transaction is running alone.  
   Key point: These three properties, collectively known as ACID (Atomicity, Consistency, Isolation, and Durability), are crucial for ensuring data integrity and consistency in a database system.

9. **Transaction processing is associated with everything below except** *[nipu bhai mcq 371]*  
   (a) Producing detail summary or exception reports  
   (b) Recording a business activity  
   (c) Confirming an action or triggering a response  
   (d) Maintaining a data

   answer: c — Confirming an action or triggering a response  
   explanation: Collections of operations that form a single logical unit of work are called transactions.

10. **ACID properties of a transaction are** *[nipu bhai mcq 373]*  
   (a) atomicity, constant, integrity, durability.  
   (b) atomicity, consistency, isolation, durability.  
   (c) atomicity, compact, in-built, durability.  
   (d) automatically, consistency, isolation, database.

   answer: b — atomicity, consistency, isolation, durability.  
   explanation: ACID properties are atomicity, consistency, isolation and durability.

11. **Command used to restore database to last committed state** *[nipu bhai mcq clouditorg exam]*  
   (a) Save point  
   (b) Rollback  
   (c) Commit  
   (d) Both A and B

   answer: b — Rollback
   explanation: ROLLBACK undoes uncommitted changes.

12. **Command used to save transaction permanently** *[nipu bhai mcq clouditorg exam]*  
   (a) Commit  
   (b) Rollback  
   (c) Save point  
   (d) None of the above

   answer: a — Commit
   explanation: COMMIT makes transaction changes permanent.

### Off-topic / Misplaced (SQL Clause) (1)

#### Previous Year Questions (1)

1. **Which SQL keyword is used to sort the result set?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. ORDER  
   b. SORT  
   c. ORDER BY  
   d. SORT BY

   answer: c — ORDER BY  
   explanation: ORDER BY sorts the rows of the result set, ascending by default.

## PL/SQL & Triggers (14)

### Previous Year Questions (7)

1. **What are the different events in Triggers?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) Define, Create  
   b) Drop, Comment  
   c) Insert, Update, Delete  
   d) Select, Commit

   answer: c — Insert, Update, Delete  
   explanation: A DML trigger fires on INSERT, UPDATE or DELETE, either before or after the statement or row.

2. **How can you generate debugging output from PL/SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) DBMS_SQL  
   b) DBMS_OUTPUT  
   c) DBMS_PIPE  
   d) DBMS_LOB

   answer: b — DBMS_OUTPUT  
   explanation: DBMS_OUTPUT.PUT_LINE writes text to the output buffer, which the client displays for debugging.

3. **What is GET_BLOCK property?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Restricted procedure  
   b) Unrestricted procedure  
   c) Library function  
   d) None of the above

   answer: b — Unrestricted procedure  
   explanation: GET_BLOCK_PROPERTY only reads a property value, so it can be called from any trigger, including navigation triggers.

4. **Which is not the UTL_FILE function-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) FOPEN()  
   b) File_Close()  
   c) FCOPY  
   d) FFLUSH()

   answer: b — File_Close()  
   explanation: The package's procedures are FOPEN, FCLOSE, FCOPY and FFLUSH — there is no File_Close().

5. **Which of the following protocol is an SQL trigger support by oracle?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) Before  
   B) Instead of  
   C) After  
   D) All of the above

   answer: D — All of the above  
   explanation: Oracle supports BEFORE and AFTER triggers on tables and INSTEAD OF triggers on views.

6. **________ is a statement that is executed automatically by the system.** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Trigger constraint  
   B) Assertion  
   C) Durability  
   D) Integrity

   answer: A — Trigger constraint  
   explanation: A trigger is a statement the database executes automatically when a specified event occurs on a table.

7. **What does a COMMIT statement do to a CURSOR?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Open the cursor  
   B) Fetch the cursor  
   C) Close the cursor  
   D) None of this

   answer: C — Close the cursor  
   explanation: COMMIT releases the locks and closes any open cursor that was not declared WITH HOLD.

### Practice Questions (7)

1. **A trigger is** *[nipu bhai mcq 361]*  
   (a) A statement that enables to start any DBMS  
   (b) A statement that is executed by the user when debugging an application program.  
   (c) A condition the system tests for the validity of the database user.  
   (d) A statement that is executed automatically, by the system as a side effect of a modification to the database.

   answer: d — A statement that is executed automatically, by the system as a side effect of a modification to the database.  
   explanation: A trigger is actually a procedural code that is automatically executed in response to certain events on a particular table or view in a database.

2. **The CREATE TRIGGER statement is used to create the trigger. THE ______ clause specifies the table name on which the trigger is to be attached. The ______ specifies that this is an AFTER INSERT trigger.** *[nipu bhai mcq 369]*  
   (a) for insert, on  
   (b) On, for insert  
   (c) For, insert  
   (d) None of the mentioned

   answer: b — On, for insert  
   explanation: The triggers run after an insert, update or delete on a table. They are not supported for views.

3. **The variables in the triggers are declared using** *[nipu bhai mcq 369]*  
   (a) –  
   (b) @  
   (c) :  
   (d) /@

   answer: b — @  
   explanation: In SQL, "@" is a prefix used to declare variables within a trigger or a stored procedure, such as DECLARE @variable_name DataType.

4. **Which of the following is NOT an Oracle-supported trigger?** *[nipu bhai mcq 369]*  
   (a) BEFORE  
   (b) DURING  
   (c) AFTER  
   (d) INSTEAD OF

   answer: b — DURING  
   explanation: Key points about Oracle triggers:
   BEFORE triggers:  
   Execute before the triggering DML statement is completed, allowing you to modify data before it's inserted, updated, or deleted.  
   AFTER triggers:  
   Execute after the triggering DML statement is completed, allowing you to perform actions based on the updated data.  
   INSTEAD OF triggers:  
   Replace the original DML statement with the trigger's logic, effectively overriding the default behavior of the DML operation

5. **Trigger is special type of ______ procedure.** *[nipu bhai mcq 369]*  
   (a) Stored  
   (b) Function  
   (c) View  
   (d) Table

   answer: a — Stored  
   explanation: Triggers are used to assess/evaluate data before or after data modification using DDL and DML statements.

6. **How many types of triggers are present in SQL Server?** *[nipu bhai mcq 369]*  
   (a) 4  
   (b) 5  
   (c) 8  
   (d) 9

   answer: a — 4  
   explanation: SQL Server supports four main types of triggers:
   DML (Data Manipulation Language) Triggers:  
   These triggers execute in response to DML events like INSERT, UPDATE, or DELETE statements on a table or view.  
   DDL (Data Definition Language) Triggers:  
   These triggers execute in response to DDL events like CREATE, ALTER, or DROP statements on database objects (e.g., tables, views, stored procedures).  
   Logon Triggers:  
   These triggers fire in response to a LOGON event, which occurs when a user successfully establishes a session with SQL Server.  
   CLR (Common Language Runtime) Triggers:  
   These triggers are implemented using a .NET language (like C# or VB.NET) that can be used to perform more complex operations than traditional T-SQL triggers.

7. **Point out the wrong statement.** *[nipu bhai mcq 369]*  
   (a) We can have an INSTEAD OF insert/update/delete trigger on a table that successfully executed.  
   (b) DML Triggers are used to evaluate data after data manipulation using DML statements  
   (c) INSTEAD OF triggers cause their source DML operation to skip  
   (d) AFTER triggers cause their source DML operation to skip

   answer: d — AFTER triggers cause their source DML operation to skip  
   explanation: INSTEAD OF triggers cause their source DML operation to skip and they just execute the code provided inside them.

## Data Warehousing & Data Mining (13)

### Previous Year Questions (10)

1. **Where is data warehousing used?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*  
   (a) Transaction System  
   (b) Logical system  
   (c) Decision support system  
   (d) None

   answer: c — Decision support system  
   explanation: A data warehouse holds cleaned historical data for analysis and reporting that supports management decisions, not day-to-day transactions.

2. **What is the use of data cleaning?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) To remove the noisy data  
   (b) Transformations to correct the wrong data  
   (c) Correct the inconsistencies in data  
   (d) All of the above

   answer: d — All of the above  
   explanation: Data cleaning removes noise, corrects wrong values and resolves inconsistencies before the data enters the warehouse.

3. **Small logical units where data warehouse hold large amounts of data is known as ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) Access layers  
   (b) Data marts  
   (c) Data storage  
   (d) Data miners

   answer: b — Data marts  
   explanation: A data mart is a subject-specific subset of the warehouse serving one department such as sales or finance.

4. **Which of the following is an essential process in which the intelligent methods are applied to extract data patterns?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) Warehousing  
   (b) Data Mining  
   (c) Text Mining  
   (d) Data Selection

   answer: b — Data Mining  
   explanation: Data mining applies statistical and machine learning methods to discover patterns hidden in large data sets.

5. **Hadoop written in which language?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Java  
   (b) C++  
   (c) Pascal  
   (d) Kotlin

   answer: a — Java  
   explanation: Apache Hadoop is written in Java.

6. **Business Intelligence (BI) reporting analyses can be performed using** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) standard SQL only  
   b) extensions to SQL only  
   c) OLAP only  
   d) Both standard SQL and extensions to SQL

   answer: d — Both standard SQL and extensions to SQL  
   explanation: BI reports use ordinary SQL plus OLAP extensions such as CUBE, ROLLUP and window functions.

7. **A star schema has what type of relationship between a dimension and fact table?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) Many-to-many  
   b) One-to-one  
   c) One-to-many  
   d) All of the above

   answer: c — One-to-many  
   explanation: In a star schema each dimension row relates to many fact rows, with the fact table holding the foreign keys.

8. **Finding useful pattern from the data in a database is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*  
   (a) Data Visualization  
   (b) Data Mining  
   (c) Data Analytics  
   (d) All of the above

   answer: b — Data Mining  
   explanation: Data mining is the discovery of useful, previously unknown patterns in stored data.

9. **Finding valuable patterns from the data in a database is known as** *[Senior Officer (IT) 2021 nipu bhai mcq 366]*  
   (a) Data Visualization  
   (b) Data Mining  
   (c) Data Analytics  
   (d) All of the above

   answer: b — Data Mining

10. **Dark data represents ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) Unused data  
   B) Harmful data  
   C) Highlighted data  
   D) Important data

   answer: A — Unused data  
   explanation: Dark data is information an organisation collects and stores but never analyses or uses.

### Practice Questions (3)

1. **Data warehouse provides** *[nipu bhai mcq 374]*  
   (a) transaction responsiveness.  
   (b) storage, functionality responsiveness to queries.  
   (c) demand and supply responsiveness.  
   (d) storage of transactions.

   answer: b — storage, functionality responsiveness to queries.
   explanation: A data warehouse stores integrated historical data and is designed to answer analytical queries quickly, not to process transactions.

2. **Huge collection of data from many sources is called** *[nipu bhai mcq clouditorg exam]*  
   (a) Data Management  
   (b) Data Mining  
   (c) Data Warehouse  
   (d) Both B and C

   answer: c — Data Warehouse
   explanation: Central integrated store of large data is Data Warehouse.

3. **Used to extract/filter information from data warehouse** *[nipu bhai mcq clouditorg exam]*  
   (a) Data redundancy  
   (b) Data recovery tool  
   (c) Data mining  
   (d) Both B and C

   answer: c — Data mining
   explanation: Data mining techniques extract useful patterns/information.

## Indexing & Query Optimization (12)

### Previous Year Questions (7)

1. **Which one make data access from a database faster?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 340], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam]*  
    (a) Indexing  
    (b) Normalization  
    (c) Denormalization  
    (d) All of the above  

    answer: a — Indexing  
    explanation: An index gives a direct path to matching rows instead of scanning the table.

1.1. **Priority Scheduling (Non-Preemptive) with No Arrival Time Consider the following set of processes with their burst times and priorities:**
    | Process | Burst Time (BT) | Priority |  
    |---|---|---|  
    | P1 | 10 | 3 |  
    | P2 | 1 | 1 |  
    | P3 | 2 | 4 |  
    | P4 | 1 | 5 |  
    | P5 | 5 | 2 |  
    **Using Non-Preemptive Priority Scheduling (lower number = higher priority), what is the Average Turnaround Time (TAT)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
    (a) 10  
    (b) 8.6  
    (c) 12  
    (d) 9.2

    answer: c — 12
    explanation: running P2, P5, P1, P3, P4 by priority gives completion times 1, 6, 16, 18, 19 and an average TAT of 60/5 = 12.

2. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*  
   a) Heap file organization  
   b) Sequential file organization  
   c) Hashing file organization  
   d) Multi-table Clustering file organization

   answer: d — Multi-table Clustering file organization  
   explanation: Multi-table clustering stores related rows of different relations in the same block so a join reads far fewer blocks.

3. **Which of the following is correct for the Create index command?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Insert index index_name on table_name  
   b) Insert index index_name on database_name;  
   c) Create index index_name on database_name;  
   d) Create index index_name on table_name;

   answer: d — Create index index_name on table_name;  
   explanation: An index is built on a table, and the syntax is CREATE INDEX name ON table(column).

4. **Database index speeds up-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Select queries  
   b) Where clauses  
   c) Update query  
   d) Both a and b

   answer: d — Both a and b  
   explanation: An index speeds up retrieval, so it helps SELECT statements and the WHERE conditions that filter them; it actually slows down inserts and updates.

5. **Which of the following index is automatically created by the database server when an object is created?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Implicit  
   b) Single column  
   c) Unique  
   d) composite

   answer: a — Implicit  
   explanation: The server creates an implicit index automatically to enforce a primary key or unique constraint.

6. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)]*  
   a) Heap file organization  
   b) Sequential file organization  
   c) Hashing file organization  
   d) Clustering file organization

   answer: d — Clustering file organization  
   explanation: Clustering places related records from different relations in the same block, cutting the disk reads a join needs.

7. **What is the role of an index in a database?** *[49th Special BCS nipu bhai mcq 365]*  
   (a) To store large binary objects  
   (b) To store data integrity constraints  
   (c) To boost the speed of data retrieval operations  
   (d) To group the related table together

   answer: c — To boost the speed of data retrieval operations

### Practice Questions (5)

1. **An index in a database is used to:** *[nipu bhai mcq 370]*  
   (a) Decrease storage space  
   (b) Increase data redundancy  
   (c) Speed up data retrieval  
   (d) Secure the database

   answer: c — Speed up data retrieval  
   explanation: An index in a database is a data structure (like a sorted list or B-tree) that helps the DBMS quickly locate rows in a table without scanning the entire table.
   Key points:  
   Improves query performance, especially for large tables.  
   Can be created on one or more columns of a table.  
   Other options:  
   (a) Decrease storage space → Incorrect, indexes consume extra storage.  
   (b) Increase data redundancy → Incorrect, indexes don't duplicate table data meaningfully.  
   (d) Secure the database → Incorrect, indexes are for performance, not security.

2. **How many columns are there in Structure of Index?** *[nipu bhai mcq 370]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: a — 2  
   explanation: A standard database index, such as one on a database table, typically consists of two main columns: a Search Key (the indexed column's value) and a Data Pointer (or reference) to the actual data row.
   Search Key (or Key Value):  
   This is a copy of the data from one or more columns of the original table. The data in this column is stored in a sorted order to allow for quick searching.  
   Data Pointer (or Reference):  
   This column contains a direct link or pointer to the location of the complete row of data in the main table.

3. **How many indexing methods are there?** *[nipu bhai mcq 370]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4  
   explanation: The indexing methods are -
   i. Ordered  
   ii. Primary  
   iii. Clustering  
   iv. Secondary

4. **Which of the following is the type of primary index?** *[nipu bhai mcq 370]*  
   (a) Dense Index  
   (b) Spare Index  
   (c) Both A and B  
   (d) None of the above

   answer: c — Both A and B  
   explanation: The type of primary index are -
   i. Dense Index  
   ii. Spare Index

5. **Searches are usually made ___ by sorting the indices.** *[nipu bhai mcq 371]*  
   (a) Slower  
   (b) Dimmer  
   (c) Faster  
   (d) Stopped

   answer: c — Faster  
   explanation: Searches are usually made faster by sorting the indices.
   Why other options are incorrect:  
   Slower: Sorting an index actually improves search performance, not makes it slower.  
   Dimmer: "Dimmer" is not related to database performance or indexing in any way.  
   Stopped: Sorting an index does not stop searches; it enhances them.

## SQL Joins (12)

### Previous Year Questions (4)

1. **Which of the following statements correctly explains the function of SQL's JOIN clause?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam]*  
   (a) It combines rows from two or more tables based on related columns  
   (b) It groups records with identical values in specified columns  
   (c) It retrieves only records that satisfy a given condition  
   (d) It deletes redundant rows from a result set

   answer: a — It combines rows from two or more tables based on related columns
   explanation: JOIN combines rows from two or more tables using related columns.

2. **What type of join in needed when you wish to include rows that do not have matching values?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) Equal join  
   b) Natural join  
   c) Outer join  
   d) Inner join

   answer: c — Outer join  
   explanation: An outer join keeps unmatched rows from one or both tables and fills the missing side with NULLs; an inner join drops them.

3. **What type of join is needed when you wish to include rows that do not have matching values?** *[NPCBL (Software) 2023 nipu bhai mcq 366]*  
   (a) Equal join  
   (b) Natural join  
   (c) Outer join  
   (d) Inner join

   answer: c — Outer join

4. **Which type of JOIN operation in SQL command is used to returns that do not have matching values?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Natural Join  
   b) EQUI Join  
   c) Outer Join  
   d) All of the above

   answer: c — Outer Join  
   explanation: LEFT, RIGHT and FULL OUTER JOIN all return rows that have no match on the other side, padded with NULLs.

### Practice Questions (8)

1. **How many join types in join condition:** *[nipu bhai mcq 352]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  
   explanation: inner join, left join, right join, full join, equijoin.

2. **Which join refers to join records from the write table that have no matching key in the left table are include in the result set?** *[nipu bhai mcq 352]*  
   (a) Left outer join  
   (b) Right outer join  
   (c) Full outer join  
   (d) Half outer join

   answer: b — Right outer join  
   explanation: A right outer join will return all the rows that an inner join returns plus one row for each of the other rows in the second table that did not have a match in the first table. It is the same as a left outer join with the tables specified in the opposite order.

3. **Which SQL JOIN type returns all rows from both tables, joining records where available?** *[nipu bhai mcq 352]*  
   (a) INNER JOIN  
   (b) LEFT JOIN  
   (c) RIGHT JOIN  
   (d) FULL JOIN

   answer: d — FULL JOIN  
   explanation: The FULL JOIN returns all rows from both tables, joining records where available and filling in NULLs for missing matches.

4. **Which JOIN includes all records from both tables, filling NULLs where there are no matches?** *[nipu bhai mcq 352]*  
   (a) INNER JOIN  
   (b) CROSS JOIN  
   (c) FULL OUTER JOIN  
   (d) SELF JOIN

   answer: c — FULL OUTER JOIN  
   explanation: FULL OUTER JOIN returns all rows from both tables with NULLs where no match exists.

5. **What does a CROSS JOIN do?** *[nipu bhai mcq 352]*  
   (a) Matches only the common records  
   (b) Returns Cartesian product of two tables  
   (c) Returns only distinct records  
   (d) Works only on primary keys

   answer: b — Returns Cartesian product of two tables  
   explanation: CROSS JOIN multiplies all rows from one table with all rows of another.

6. **Natural join is based on** *[nipu bhai mcq 356]*  
   (a) Primary key only  
   (b) Foreign key only  
   (c) All common attributes  
   (d) No condition

   answer: c — All common attributes
   explanation: A natural join matches rows on all attributes with the same name in both tables.

7. **In SQL, the JOIN clause is used to:** *[nipu bhai mcq 372]*  
   (a) Combine rows from only two tables based on related columns  
   (b) Delete matching rows in two tables  
   (c) Update matching columns in two tables  
   (d) Combine rows from two or more tables based on related columns

   answer: d — Combine rows from two or more tables based on related columns  
   explanation: The JOIN clause in SQL is used to combine rows from two or more tables based on a related column between them (usually a foreign key).
   Types of JOINs:  
   INNER JOIN: Returns only matching rows.  
   LEFT (OUTER) JOIN: Returns all rows from the left table, matched or not.  
   RIGHT (OUTER) JOIN: Returns all rows from the right table, matched or not.  
   FULL OUTER JOIN: Returns all rows from both tables, with NULLs for unmatched rows.  
   Other options are incorrect:  
   (a) → JOIN can combine more than two tables.  
   (b) → JOIN does not delete rows.  
   (c) → JOIN does not update rows.

8. **Equivalent replacement of: SELECT name, course_id FROM instructor, teaches WHERE instructor_ID=teaches_ID;** *[nipu bhai mcq clouditorg exam]*  
   (a) Select name,course_id from teaches,instructor where instructor_id = course_id;  
   (b) Select name, course_id from instructor natural join teaches;  
   (c) Select name, course_id from instructor;  
   (d) Select course_id from instructor join teaches;

   answer: b — Select name, course_id from instructor natural join teaches;
   explanation: Natural join can represent this join on common attributes.

## Database Fundamentals & SQL (7)

### SQL Query Writing Tasks (5)

#### Previous Year Questions (5)

1. **(b) Consider the following tables: Customer(customerID, name), Accounts(accountID, customerID), Orders (orderID, accountID, orderAmount). Write an SQL query to display customerID, name, and total order amount of all customers whose total order amount is greater than 5000.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 232]]*

   answer: SELECT c.customerID, c.name, SUM(o.orderAmount) AS total FROM Customer c JOIN Accounts a ON c.customerID = a.customerID JOIN Orders o ON a.accountID = o.accountID GROUP BY c.customerID, c.name HAVING SUM(o.orderAmount) > 5000;  
   explanation: The two joins link a customer to their accounts and those accounts to their orders, GROUP BY collapses each customer to one row, and HAVING filters on the aggregate because WHERE cannot.

2. **একটি ডাটাবেসে Employee টেবিল থেকে ঐ সমস্ত Employee খুঁজে বের করার SQL Command লিখুন যাদের নামের শুরুতে A এবং শেষে Y রয়েছে?** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 476]]*

   answer: SELECT * FROM Employee WHERE name LIKE 'A%Y';  
   explanation: The pattern anchors A at the start, allows any characters in between with %, and requires Y at the end.

3. **b) MySql এর সাথে Database Connection করার জন্য PHP তে কোড লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*

   answer: $conn = new mysqli("localhost", "user", "password", "dbname"); if ($conn->connect_error) { die("Connection failed: " . $conn->connect_error); }  
   explanation: The mysqli object opens the connection and connect_error reports failure; PDO is the alternative — new PDO("mysql:host=localhost;dbname=db", $user, $pass).

4. **Write the following queries** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 441]]*  
   (a) Write an SQL query to show the top 10 highest marks from the Result table.  
   (b) Write an SQL query to show the number of male and female students who passed, individually.  
   (c) Write an SQL query to show the absent students in the Result table.

   answer: (a) SELECT * FROM Result ORDER BY marks DESC LIMIT 10; (b) SELECT gender, COUNT(*) FROM Result WHERE status='Pass' GROUP BY gender; (c) SELECT * FROM Result WHERE status='Absent';  
   explanation: ORDER BY ... DESC with LIMIT takes the top rows, GROUP BY gender counts each group separately, and a simple WHERE filter lists the absentees.

5. **See the following relation and answer the following question. Servers (ID, DaysRunning, OsName, RamCapacity);** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 400-401]]*  
   a) Create table name Servers with attributes ID, DaysRunning, OsName, RamCapacity.  
   b) Write SQL query to update the server to Unix where the RamCapacity than 16GB.  
   c) Write SQL query to select the OSName for which Servers are running more than 365 days.

   answer: a) CREATE TABLE Servers (ID INT PRIMARY KEY, DaysRunning INT, OsName VARCHAR(50), RamCapacity INT); b) UPDATE Servers SET OsName = 'Unix' WHERE RamCapacity > 16; c) SELECT OsName FROM Servers WHERE DaysRunning > 365;  
   explanation: CREATE defines the structure, UPDATE ... WHERE changes only the matching rows, and SELECT ... WHERE returns the OS names of long-running servers.

### Off-topic / Misplaced (Keys & Normalization Concepts) (2)

#### Previous Year Questions (2)

1. **Which one is in case of normalization—[ নরম্যালাইজেশন (Normalization)-এর ক্ষেত্রে কোনটি সঠিক— ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases duplicates

   answer: b — Normalization reduces duplicates  
   explanation: Splitting data into related tables stores each fact once, cutting redundancy and the anomalies it causes.

2. **Which of the following is a primary key property in DBMS? [ DBMS-এ প্রাইমারি কী (Primary Key)-এর বৈশিষ্ট্য কী? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 350]]*  
   (a) Can have duplicate values  
   (b) Can be NULL  
   (c) Must be unique  
   (d) Can store multiple values

   answer: c — Must be unique  
   explanation: A primary key uniquely identifies each row, so it can never repeat and can never be NULL.

## Database Connectivity (JDBC/ODBC) (5)

### Previous Year Questions (5)

1. **Embedded SQL is which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Hard-coded SQL statements in a program language such as Java.  
   b) The process of making an application capable of generating specific SQL code on the fly  
   c) Hard-coded SQL statements in a procedure.  
   d) Hard-coded SQL statements in a trigger.

   answer: a — Hard-coded SQL statements in a program language such as Java  
   explanation: Embedded SQL puts fixed SQL text directly inside host-language source, which a precompiler then translates.

2. **The Application program interface in a two-tier architecture DBMS is provided by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Close module connectivity  
   b) Open module connectivity  
   c) Open database connectivity  
   d) Close database connectivity

   answer: c — Open database connectivity  
   explanation: ODBC is the standard API that lets an application talk to any database through the matching driver.

3. **A major challenge in mixing SQL with a general-purpose language is mismatching in the** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*  
   A) Definition of data  
   B) Manipulation of data  
   C) Execution of data  
   D) Output of data

   answer: A — Definition of data  
   explanation: SQL works on sets of rows while a host language works on single variables and objects, and their type systems differ — the classic impedance mismatch.

4. **Once connection is set up, program can send SQL commands to database by using** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*  
   A) SQLExcelConn  
   B) SQLDirect  
   C) SQLExcelDirect  
   D) SQLConnect

   answer: D — SQLConnect  
   explanation: SQLConnect establishes the session with the data source, after which SQL statements can be sent.

5. **In your program you want to use the JDBC-ODBC bridge drive. What code do you use?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Class.callName("sun.jdbc.odbc.jdbcOdbcDriver")  
   b. Class.forName("sun.jdbc.odbc.JdbcOdbcDriver")  
   c. Class.callFunc("JdbcOdbcDriver")  
   d. Class.Name.init("sun.jdbc.odbc.JdbcOdbcDriver")

   answer: b — Class.forName("sun.jdbc.odbc.JdbcOdbcDriver")  
   explanation: Class.forName loads and registers the JDBC driver class at runtime before DriverManager.getConnection is called.
