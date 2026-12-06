<!-- TOC START -->
**Table of Contents** — 15 subtopics · 409 questions

- [SQL Commands & Queries (113)](#sql-commands--queries-113)
  - [SQL Commands & Query Writing (96)](#sql-commands--query-writing-96)
  - [SQL Query Output Analysis & Tracing (9)](#sql-query-output-analysis--tracing-9)
  - [Off-topic / Misplaced (DBMS & Relational Concepts) (8)](#off-topic--misplaced-dbms--relational-concepts-8)
- [DBMS Concepts & Architecture (59)](#dbms-concepts--architecture-59)
  - [DBMS Concepts, Architecture & Administration (46)](#dbms-concepts-architecture--administration-46)
  - [File Processing & Data Organization (10)](#file-processing--data-organization-10)
  - [Off-topic / Misplaced (3)](#off-topic--misplaced-3)
- [Model Test: BB AD (ICT) Exam Two — Database Management (40)](#model-test-bb-ad-ict-exam-two--database-management-40)
- [Keys in DBMS (35)](#keys-in-dbms-35)
  - [Keys, Constraints & Uniqueness (33)](#keys-constraints--uniqueness-33)
  - [Off-topic / Misplaced (2)](#off-topic--misplaced-2)
- [Normalization (34)](#normalization-34)
- [ER Diagram & Data Modeling (26)](#er-diagram--data-modeling-26)
- [Relational Model & Terminology (24)](#relational-model--terminology-24)
  - [Relational Model Fundamentals (23)](#relational-model-fundamentals-23)
  - [Off-topic / Misplaced (Networking/Hardware) (1)](#off-topic--misplaced-networkinghardware-1)
- [Transaction Management & ACID (23)](#transaction-management--acid-23)
  - [ACID Properties & Transaction Control (22)](#acid-properties--transaction-control-22)
  - [Off-topic / Misplaced (SQL Clause) (1)](#off-topic--misplaced-sql-clause-1)
- [Data Warehousing & Data Mining (10)](#data-warehousing--data-mining-10)
- [SQL Joins (10)](#sql-joins-10)
- [PL/SQL & Triggers (8)](#plsql--triggers-8)
- [Concurrency Control & Locking (8)](#concurrency-control--locking-8)
- [Database Fundamentals & SQL (7)](#database-fundamentals--sql-7)
  - [SQL Query Writing Tasks (5)](#sql-query-writing-tasks-5)
  - [Off-topic / Misplaced (Keys & Normalization Concepts) (2)](#off-topic--misplaced-keys--normalization-concepts-2)
- [Indexing & Query Optimization (7)](#indexing--query-optimization-7)
- [Database Connectivity (JDBC/ODBC) (5)](#database-connectivity-jdbcodbc-5)

<!-- TOC END -->

---

## SQL Commands & Queries (113)

### SQL Commands & Query Writing (96)

1. **Which clause is executed first in an SQL query?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [BB AD(ICT)-25 nipu bhai mcq 347], [BB AD(ICT)-25 nipu bhai mcq 364]*  
   (a) WHERE  
   (b) SELECT  
   (c) FROM  
   (d) ORDER BY

   answer: c — FROM  
   explanation: Logical processing starts with FROM to build the source rows, then WHERE, GROUP BY, HAVING, SELECT and finally ORDER BY.

2. **Which of the following is a DML (Data Manipulation Language) command?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [BB AD(ICT)-25 nipu bhai mcq 345], [BB AD(ICT)-25 nipu bhai mcq 364]*  
   (a) CREATE  
   (b) DELETE  
   (c) DROP  
   (d) ALTER

   answer: b — DELETE  
   explanation: DELETE changes the rows inside a table, so it is DML; CREATE, DROP and ALTER change the structure and are DDL.

3. **Which of the following is a command of Data Definition Language (DDL)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [BB AD(ICT)-25 nipu bhai mcq 345], [BB AD(ICT)-25 nipu bhai mcq 364]*  
   (a) SELECT  
   (b) INSERT  
   (c) UPDATE  
   (d) CREATE

   answer: d — CREATE  
   explanation: CREATE defines a new database object, which is data definition; SELECT, INSERT and UPDATE work on the data itself.

4. **Which statements are used to create the database structure?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) DML  
   (b) DDL  
   (c) BNF  
   (d) None of these

   answer: b — DDL  
   explanation: Data Definition Language statements such as CREATE and ALTER build and change the structure of the database.

5. **Which of the following is not a DDL statement?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Create  
   (b) Alter  
   (c) Drop  
   (d) Select

   answer: d — Select  
   explanation: SELECT reads data and belongs to DML/DQL; CREATE, ALTER and DROP are DDL.

6. **Which clause is required in an SQL query for getting information from a database?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Update  
   (b) Select  
   (c) Create  
   (d) Isolation

   answer: b — Select  
   explanation: Every query that retrieves data must have a SELECT clause naming the columns wanted.

7. **CREATE TABLE employee (name VARCHAR, id INTEGER). What type of statement is this?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   a) DML  
   b) DDL  
   c) View  
   d) Integrity constraint

   answer: b — DDL  
   explanation: CREATE TABLE defines a new structure, which makes it a Data Definition Language statement.

8. **Which one of the followings sorts rows in SQL?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) SORT BY  
   b) ALIGN BY  
   c) ORDER BY  
   d) GROUP BY

   answer: c — ORDER BY  
   explanation: ORDER BY sorts the result rows; GROUP BY aggregates them instead.

9. **Which of the following provides the ability to query information from the database and insert tuples into, delete tuples from, and modify tuples in the database?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) DML (Data Manipulation Language)  
   (b) DDL (Data Definition Language)  
   (c) Query  
   (d) Relational Schema

   answer: a — DML (Data Manipulation Language)  
   explanation: DML covers SELECT, INSERT, DELETE and UPDATE — all the operations on the rows themselves.

10. **To remove a relational table from SQL database, we use ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) Delete  
   (খ) Purge  
   (গ) Remove  
   (ঘ) Drop

   answer: ঘ — Drop  
   explanation: DROP TABLE removes the whole table and its structure; DELETE only removes rows.

11. **Which of the following command is a type of Data Definition language command?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*  
    a) Create  
    b) Update  
    c) Deleted  
    d) Select  

    answer: a — Create  
    explanation: CREATE defines a new object, which is DDL.

12. **Let transaction T1 has obtained a shared mode lock S on data item Q and transaction T2 has obtained an exclusive mode lock X on data item R. Consider the following statement. I: T1 can read Q but cannot write Q. II: T2 can read R but cannot write R. Which of the above statements is / are valid?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*  
    a) Only I  
    b) Only II  
    c) Both I and II  
    d) Neither I nor II

    answer: a — Only I  
    explanation: A shared lock allows reading but not writing, while an exclusive lock allows both reading and writing. So statement I is valid and statement II is invalid.

13. **Which one is the correct SQL statement to find the second highest mark from STUDENT database contains the marks of all students?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MAX(marks) from *STUDENT*  
   b) Select MAX(marks) from *STUDENT* WHERE marks IN (select MAX(marks) from *STUDENT*  
   c) select MAX(marks) from *STUDENT*  
   d) select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MIN(marks) from *STUDENT*

   answer: a — Select MAX(marks) from STUDENT WHERE marks NOT IN (select MAX(marks) from STUDENT)  
   explanation: Excluding the highest mark and then taking the maximum of what is left gives the second highest.

14. **Which of the following is not a DDL command?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Create  
   b) Drop  
   c) Alter  
   d) Update

   answer: d — Update  
   explanation: UPDATE modifies row data, so it is DML; CREATE, DROP and ALTER are DDL.

15. **When three or more AND & OR conditions are combined, it is easier to use the SQL keyword(s):** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) LIKE only  
   b) IN only  
   c) NOT IN only  
   d) Both IN and NOT IN

   answer: d — Both IN and NOT IN  
   explanation: IN and NOT IN collapse a long chain of OR or AND comparisons into one readable list.

16. **How to select all data from student table starting the name from letter 'r'?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) SELECT * FROM student WHERE name LIKE 'r%';  
   b) SELECT * FROM student WHERE name LIKE '%r%';  
   c) SELECT * FROM student WHERE name LIKE '%r';  
   d) SELECT * FROM student WHERE name LIKE '_r%';

   answer: a — SELECT * FROM student WHERE name LIKE 'r%';  
   explanation: The % wildcard after r matches any characters following it, so the pattern finds names starting with r.

17. **Which of the following are the five built-in functions provided by SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) COUNT, SUM, AVG, MAX, MIN  
   b) SUM, AVG, MIN, MAX, MULT  
   c) SUM, AVG, MULT, DIV, MIN  
   d) SUM, AVG, MIN, MAX, NAME

   answer: a — COUNT, SUM, AVG, MAX, MIN  
   explanation: These five are SQL's standard aggregate functions.

18. **Which is not the steps of SQL Query processing?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Parsing  
   b) Translation  
   c) Optimization  
   d) None

   answer: d — None  
   explanation: Parsing, translation and optimization are all genuine stages of query processing, followed by evaluation.

19. **Which one is the Data Control Language (DCL) in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) Insert  
   b) Create  
   c) Drop  
   d) Grant

   answer: d — Grant  
   explanation: GRANT and REVOKE control privileges, which is what Data Control Language means.

20. **We can create a “View” of a relation using the “create view_name” command in SQL analyze the following information about view and find which option is correct-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) View is not visible to user  
   b) It is not a virtual table  
   c) It is not a part of the logical model  
   d) View cannot be updated

   answer: c — It is not a part of the logical model  
   explanation: A view is a virtual table defined on top of the logical schema; it is visible to users and many views are updatable.

21. **Consider the following “staff” table** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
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

22. **What is the maximum length of the “varchar” in the database?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) 35000  
   b) 100  
   c) 65535  
   d) 255

   answer: c — 65535  
   explanation: A MySQL row is limited to 65,535 bytes, which caps the length of a VARCHAR column.

23. **What is wrong statements for SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Non-procedural language  
   b) Input can be several tables  
   c) Output is always a single table  
   d) Output can be multiple table

   answer: d — Output can be multiple table  
   explanation: A SQL query may read many tables but always returns exactly one result table, so this statement is wrong.

24. **What is the advantage of using ‘case’ while doing the update operation?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) No proper sequence is required to maintain.  
   b) It is much easier to write code with ‘case’ keyword.  
   c) Update with ‘case’ provides significant time improvement.  
   d) None of these above.

   answer: c — Update with 'case' provides significant time improvement  
   explanation: One UPDATE with a CASE expression replaces several separate UPDATE statements, so the table is scanned once instead of many times.

25. **উল্লেখিত কোনটি Database aggregate এর function?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC-AP-2020 nipu bhai mcq 349]*  
   A) where  
   B) sum  
   C) select  
   D) from

   answer: B — sum  
   explanation: SUM aggregates many rows into one value; WHERE, SELECT and FROM are clauses, not functions.

26. **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) BETWEEN  
   B) ANY  
   C) IN  
   D) COMPARE

   answer: B — ANY  
   explanation: ANY compares a value against every value a subquery returns and is true if the comparison holds for at least one of them. 

27. **In SQL, the ________ command is used to recompile a view.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) COMPILE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

   answer: C — ALTER VIEW  
   explanation: ALTER VIEW ... COMPILE recompiles an invalidated view definition.

28. **Which one is database language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) DDL  
   B) DML  
   C) Both A & B  
   D) None

   answer: C — Both A & B  
   explanation: DDL defines the structure and DML manipulates the data — both are parts of the database language.

29. **The SQL statement that requires or reads data from the table is-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) Select  
   B) Read  
   C) Query  
   D) None of the above

   answer: A — Select  
   explanation: SELECT is the statement that reads rows out of a table.

30. **Which of the following logical connectives is not included in SQL?** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) AND  
   B) OR  
   C) NOR  
   D) NOT

   answer: C — NOR  
   explanation: SQL provides AND, OR and NOT; there is no NOR connective.

31. **The result of a SQL SELECT statement is a ----** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) Report  
   B) form  
   C) file  
   D) table

   answer: D — table  
   explanation: A SELECT returns a result set arranged in rows and columns, which is itself a table.

32. **To remove the duplicate rows from the result of an SQL Select statement, the---- qualifier specified include.** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) only  
   B) distinct  
   C) unique  
   D) single

   answer: B — distinct  
   explanation: SELECT DISTINCT removes repeated rows from the result.

33. **The ________ clause is used to list the attributes desired in the result of a query.** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*  
   A) Where  
   B) Select  
   C) From  
   D) Distinct

   answer: B — Select  
   explanation: The SELECT clause lists the columns or expressions that appear in the result.

34. **In SQL, aggregate functions can be used in the select list or the ________ clause of a select statement or subquery. They cannot be used in a ________ clause.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) Where, having  
   B) Having, where  
   C) Group by, Having  
   D) Group by, Where

   answer: B — Having, where  
   explanation: Aggregates are computed after grouping, so they can appear in SELECT and HAVING but not in WHERE, which filters rows before grouping.

35. **In SQL, the ________ command is used to recompile a view.** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) COMPLTE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

   answer: C — ALTER VIEW  
   explanation: ALTER VIEW is the command that recompiles an existing view.

36. **You run a SELECT statement and multiple duplicate values are retrieved. What keyword can you use to retrieve only the non-duplicate data?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. DUPLICATE  
   b. SEPARATE  
   c. DISTINCT  
   d. INDEX

   answer: c — DISTINCT  
   explanation: DISTINCT keeps only one copy of each repeated row in the result.

37. **Which SQL command removes records from a table?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ALTER  
   B) DROP  
   C) DELETE  
   D) REMOVE

   answer: C — DELETE  
   explanation: DELETE removes selected rows; DROP removes a database object such as a table; ALTER changes its structure.

38. **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC-AP-2020 nipu bhai mcq 124]*  
   (a) BETWEEN  
   (b) ANY  
   (c) IN  
   (d) COMPARE

   answer: a, c — BETWEEN; IN

39. **Create table employee (name varchar, id integer). What type of statement is this?** *[Combined (AP)-2018 nipu bhai mcq 345], [Com(AP)-18 nipu bhai mcq 345]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

   answer: b — DDL

40. **The SQL statement that queries or reads data from a table is --** *[ICB(AP)-2017 nipu bhai mcq 345]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT

41. **CREATE TABLE employee (name VARCHAR, id INTEGER) –What type of statement is this?** *[NPCBL-2023 nipu bhai mcq 345]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity Constraint

   answer: b — DDL

42. **Which one is design language?** *[BREB-2019 nipu bhai mcq 345]*  
   (a) DDL  
   (b) DML  
   (c) Both a & b  
   (d) None

   answer: a — DDL  
   explanation: DDL: Data Definition Language All DDL commands are auto-committed. That means it saves all the changes permanently in the database.

43. **Which SQL command is used to give user permission to access a table?** *[SO-IT-2026 nipu bhai mcq 346], [SO-IT-2026 nipu bhai mcq 363]*  
   (a) GRANT  
   (b) REVOKE  
   (c) COMMIT  
   (d) CREATE

   answer: a — GRANT

44. **The database language that allows you to access or maintain data in a database** *[nipu bhai mcq 346]*  
   (a) DCL  
   (b) DML  
   (c) DDL  
   (d) All of the Mentioned

   answer: b — DML  
   explanation: DML- Data Manipulation Language- access or maintained Data

45. **A database language concerned with the definition of the whole database structure and schema is** *[nipu bhai mcq 346]*  
   (a) DCL  
   (b) DML  
   (c) DDL  
   (d) All of the Mentioned

   answer: c — DDL  
   explanation: Data Definition Language is used for the to define the data structure of the Table.

46. **What is the full meaning of SQL?** *[BREB-2016 nipu bhai mcq 346]*  
   (a) Search and Query Language  
   (b) Simulation for Query Language  
   (c) Standard Query Language  
   (d) Structured Query Language

   answer: d — Structured Query Language

47. **Which of the following is the original purpose of SQL?** *[nipu bhai mcq 346]*  
   (a) To define the data structures  
   (b) To specify the syntax and semantics of SQL data definition language  
   (c) To specify the syntax and semantics of SQL manipulation language  
   (d) All of the above.

   answer: d — All of the above.

48. **SQL can be used to:** *[nipu bhai mcq 347]*  
   (a) create database structures only.  
   (b) query database data only.  
   (c) modify database data only.  
   (d) All of the above can be done by SQL.

   answer: d — All of the above can be done by SQL.

49. **The result of a SQL SELECT statement is a ________.** *[Com( AME) 2019 nipu bhai mcq 347]*  
   (a) file  
   (b) report  
   (c) table  
   (d) form

   answer: c — table

50. **Which of the following do you need to consider when you make a table in SQL?** *[nipu bhai mcq 347]*  
   (a) Data types  
   (b) Primary keys  
   (c) Default values  
   (d) All of the above

   answer: d — All of the above

51. **All of the following logical connectives are included in SQL except—** *[Com bank SO(IT/ICT)-2019 nipu bhai mcq 347]*  
   (a) AND  
   (b) OR  
   (c) NOR  
   (d) NOT

   answer: c — NOR

52. **Which one of the following sorts rows in SQL?** *[NPCBL-Software-23 nipu bhai mcq 347]*  
   (a) SORT BY  
   (b) ALIGN BY  
   (c) ORDER BY  
   (d) GROUP BY

   answer: c — ORDER BY

53. **A major challenge in mixing SQL with a general-purpose language is mismatching in the ----** *[PKB-(Programmer)-2019 nipu bhai mcq 348]*  
   (a) Definition of data  
   (b) Manipulation of data  
   (c) Execution of data  
   (d) Output of data

   answer: d — Output of data

54. **The SQL statement that queries or reads data from a table is –** *[ICB (AP)-2017, SO-IT-2026 nipu bhai mcq 348]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT

55. **Which SQL clause is used to filter rows (records) in a query?** *[SO-IT-2026 nipu bhai mcq 348], [SO-IT-2026 nipu bhai mcq 363]*  
   (a) SELECT  
   (b) WHERE  
   (c) ORDER BY  
   (d) GROUP BY

   answer: b — WHERE

56. **Which operator performs pattern matching?** *[nipu bhai mcq 348]*  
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

57. **Which symbol is used as a wildcard in SQL LIKE operator?** *[SO-IT-2026 nipu bhai mcq 348], [SO-IT-2026 nipu bhai mcq 363]*  
   (a) #  
   (b) %  
   (c) &  
   (d) @

   answer: b — %

58. **Which SQL function is used to count the number of rows in a SQL query?** *[nipu bhai mcq 348]*  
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

59. **Which of the following group functions ignore NULL values?** *[nipu bhai mcq 349]*  
   (a) MAX  
   (b) COUNT  
   (c) SUM  
   (d) All of the above

   answer: d — All of the above

60. **________ removes all rows from a table without logging the individual row deletions.** *[nipu bhai mcq 349]*  
   (a) DELETE  
   (b) REMOVE  
   (c) DROP  
   (d) TRUNCATE

   answer: d — TRUNCATE  
   explanation: TRUNCATE statement is a Data Definition Language (DDL) operation that marks the extents of a table for deallocation.

61. **What operator tests column for the absence of data?** *[nipu bhai mcq 349]*  
   (a) EXISTS operator  
   (b) NOT operator  
   (c) IS NULL operator  
   (d) None of these

   answer: c — IS NULL operator  
   explanation: Always use IS NULL to look for NULL values. Syntax:
   SELECT "column_name" FROM "table_name"  
   WHERE "column_name" IS NULL

62. **NULL is** *[nipu bhai mcq 349]*  
   (a) the same as 0 for integer  
   (b) the same as blank for character  
   (c) the same as 0 for integer and blank for character  
   (d) not a value

   answer: d — not a value

63. **In SQL, which command(s) is(are) used to change a table's storage characteristics?** *[nipu bhai mcq 349]*  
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

64. **In SQL, the-------command is used to recompile a view.** *[Com. Off(IT/ICT)-2019 nipu bhai mcq 349]*  
   (a) COMPILE VIEW  
   (b) DEFINE VIEW  
   (c) ALTER VIEW  
   (d) CREATE VIEW

   answer: c — ALTER VIEW

65. **Which of the SQL statements is correct?** *[nipu bhai mcq 350]*  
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

66. **To remove the duplicate rows from the result of an SQL Select statement, the -- qualifier specified include.** *[Com. (AME) -2019 nipu bhai mcq 350]*  
   (a) Only  
   (b) distinct  
   (c) Unique  
   (d) Single

   answer: b — distinct

67. **The SQL WHERE clause:** *[nipu bhai mcq 350]*  
   (a) limits the row data are returned.  
   (b) limits the column data that are returned.  
   (c) Both A and B are correct.  
   (d) Neither A nor B are correct.

   answer: a — limits the row data are returned.

68. **The HAVING clause does which of the following?** *[nipu bhai mcq 350]*  
   (a) Acts EXACTLY like a WHERE clause.  
   (b) Acts like a WHERE clause but is used for columns rather than groups.  
   (c) Acts like a WHERE clause but is used for groups rather than rows.  
   (d) Acts like a WHERE clause but is used for rows rather than columns.

   answer: c — Acts like a WHERE clause but is used for groups rather than rows.

69. **If you want to sort the results of a student list query based on their GPA from highest to lowest, which clause would you append?** *[Com. Ofc-IT-2026 nipu bhai mcq 352], [Com. Ofc-IT-2026 nipu bhai mcq 364]*  
   (a) GROUP BY GPA ASC  
   (b) ORDER BY GPA DESC  
   (c) SORT BY GPA  
   (d) HAVING GPA HIGHEST

   answer: b — ORDER BY GPA DESC

70. **What does the SQL function "LENGTH()" do?** *[nipu bhai mcq 352]*  
   (a) Adds two numbers together  
   (b) Concatenates two or more strings  
   (c) Converts a string to lowercase  
   (d) Returns the length of a string

   answer: d — Returns the length of a string  
   explanation: The LENGTH() function returns the number of characters in a string in SQL.

71. **In SQL, aggregate functions can be used in the select list or the -------clause of a select Statement or subquery. They cannot be used in a--------clause.** *[Com (AME) -2019 nipu bhai mcq 352]*  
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

72. **Which SQL keyword is used to retrieve only unique values?** *[nipu bhai mcq 353]*  
   (a) DISTINCTIVE  
   (b) UNIQUE  
   (c) DISTINCT  
   (d) DIFFERENT

   answer: c — DISTINCT

73. **A command that lets you change one or more fields in a record is** *[nipu bhai mcq 353]*  
   (a) Insert  
   (b) Modify  
   (c) Look-up  
   (d) All of the above

   answer: b — Modify  
   explanation: Sometimes we need to change the data type of a column. To do this, we use the ALTER TABLE Modify Column command.
   Syntax: ALTER TABLE table_name  
   MODIFY column_name "New Data Type"

74. **SELECT SUBSTR('123456789', INSTR('abcabcabc', 'b'), 4) FROM DUAL;** *[nipu bhai mcq 353]*  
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

75. **Which SQL keyword is used to sort the result-set?** *[nipu bhai mcq 353]*  
   (a) SORT BY  
   (b) ORDER  
   (c) ORDER BY  
   (d) SORT

   answer: c — ORDER BY

76. **Table Employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement SELECT COUNT(\*) FROM Employee WHERE SALARY > ANY (SELECT SALARY FROM EMPLOYEE); So result is..** *[nipu bhai mcq 353]*  
   (a) 10  
   (b) 9  
   (c) 5  
   (d) 0

   answer: b — 9  
   explanation: ANY compares a value with each of the values in a list or results from a query and evaluates to true if the result of an inner query contains at least one row. ANY must be preceded by comparison operators (=, >, <, <=, >=, <>).
   Employee table has 10 records and each value in non-NULL. SALARY column is unique i.e different. So, in those 10 records one of the records will be minimum which cannot be greater than any nine value of the salary column. Hence the condition  
   WHERE SALARY > ANY (SELECT SALARY FROM employee) will be true nine times.  
   So, the COUNT(\*) outputs =9.

77. **Which of the following is TRUE about subqueries?** *[nipu bhai mcq 355]*  
   (a) Subqueries cannot be nested  
   (b) Subqueries must return single row only  
   (c) Non-correlated Subqueries are executed before outer query  
   (d) Subqueries cannot use aggregate functions

   answer: c — Non-correlated Subqueries are executed before outer query

78. **Which of the following is true about the result of a sub-query?** *[nipu bhai mcq 355]*  
   (a) The result of a sub-query is generally ignored when executed.  
   (b) The result of a sub-query doesn't give a result, it is just helpful in speeding up the main query execution  
   (c) The result of a sub-query is used by the main query.  
   (d) The result of a sub-query is always NULL

   answer: c — The result of a sub-query is used by the main query.

79. **How would you use a subquery in a SELECT statement to return values based on a column in another table?** *[nipu bhai mcq 355]*  
   (a) SELECT column1 FROM table1 WHERE column2 = (SELECT column2 FROM table2);  
   (b) SELECT column1 FROM table1 JOIN (SELECT column2 FROM table2) ON column1 = column2;  
   (c) SELECT column1 FROM table1 WHERE column2 IN (SELECT column2 FROM table2);  
   (d) SELECT column1, column2 FROM table1 WHERE column1 = (SELECT column2 FROM table2);

   answer: a — SELECT column1 FROM table1 WHERE column2 = (SELECT column2 FROM table2);  
   explanation: Here, a subquery is used in the WHERE clause to return values based on a column from another table.

80. **Which type of subquery is used when the inner query depends on the outer query and uses values from the outer query?** *[nipu bhai mcq 355]*  
   (a) Uncorrelated subquery  
   (b) Nested subquery  
   (c) Correlated subquery  
   (d) Self-contained subquery

   answer: c — Correlated subquery  
   explanation: A correlated subquery is used when the inner query depends on the outer query and references its values.

81. **Which of the following is updatable?** *[nipu bhai mcq 358]*  
   (a) View with a single defining table if view attributes contain the primary key or some other candidate key of the base relation.  
   (b) View defined on multiple tables using joins.  
   (c) View defined using grouping and aggregate functions.  
   (d) All of the above

   answer: a — View with a single defining table if view attributes contain the primary key or some other candidate key of the base relation.

82. **Which of the following is correct statement about SQL?** *[nipu bhai mcq 358]*  
   (a) Data Control Language provides facilities to retrieve data.  
   (b) Data Manipulation Language can delete all records and tables in a database.  
   (c) Data Definition Language provides facilities to add more data into a database while providing integrity of data.  
   (d) Data Definition Language provides facilities to modify structures of tables.

   answer: d — Data Definition Language provides facilities to modify structures of tables.

83. **Which of the following is correct?** *[nipu bhai mcq 359]*  
   (a) An SQL query automatically eliminates duplicates.  
   (b) An SQL query will not work if there are no indexes on the relations.  
   (c) SQL permits attribute names to be repeated in the same relation.  
   (d) None of the above

   answer: d — None of the above

84. **In SQL, relations can contain null values, and comparisons with null values are treated as unknown. Which of the following pairs is not equivalent?** *[nipu bhai mcq 359]*  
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

85. **Which of the following is true of the data manipulation language (DML)?** *[nipu bhai mcq 359]*  
   (a) It refers to data using physical addresses.  
   (b) It cannot interface with high-level programming language.  
   (c) It is used to define the physical characteristics of each record.  
   (d) None of the above

   answer: d — None of the above

86. **Consider the following statements:** *[nipu bhai mcq 359]*  
   S₁ : We can use IN in place of = ANY.
   S₂ : We can use IN in place of = ALL.
   Which one of the following is true?

   (a) S₁ is true  
   (b) S₂ is true  
   (c) Both S₁ and S₂ are true  
   (d) None of the above

   answer: a — S₁ is true  
   explanation: 'IN' can be used in place of ANY but not in place of ALL. Because IN will return true if at least one of the values in the set return true.

87. **Which SQL command is used to retrieve data from a database?** *[SO-IT-2026 nipu bhai mcq 363]*  
   (a) INSERT  
   (b) UPDATE  
   (c) SELECT  
   (d) DELETE

   answer: c — SELECT

88. **After groups have been established, SQL applies predicates in the HAVING Clause, allowing aggregate functions to be used.** *[Officer(IT)-2026 nipu bhai mcq 364]*  
   (a) Having  
   (b) Where  
   (c) With  
   (d) Select

   answer: a — Having  
   explanation: The HAVING clause is used to apply conditions after GROUP BY. It allows the use of aggregate functions such as SUM(), COUNT(), and AVG(), which cannot be used in the WHERE clause.

89. **Which language is used to manage databases?** *[Officer(IT)-2026 nipu bhai mcq 364]*  
   (a) HTML  
   (b) SQL  
   (c) XML  
   (d) JAVA

   answer: b — SQL

90. **Which command is used to remove a table?** *[Officer(IT)-2026 nipu bhai mcq 364]*  
   (a) DELETE  
   (b) DROP  
   (c) REMOVE  
   (d) Truncate

   answer: b — DROP

91. **Which will delete all records from a table while keeping the table structure?** *[49th special BCS nipu bhai mcq 365]*  
   (a) ALTER  
   (b) DELETE  
   (c) DROP  
   (d) TRUNCATE

   answer: d — TRUNCATE

92. **What will be the output of the following SQL "Select ROUND (232.420, -2) AS Round Value?** *[SO(IT)- 2021 nipu bhai mcq 366]*  
   (a) 240  
   (b) 200  
   (c) 233  
   (d) Syntax error

   answer: b — 200

93. **Which one is the data control language (DCL) in SQL?** *[SBL-ADA-2020 nipu bhai mcq 366]*  
   (a) insert  
   (b) create  
   (c) drop  
   (d) grant

   answer: d — grant

94. **CREATE TABLE EMPLOYEE (NAME VARCHAR, ID INTEGER). What type of statement is this?** *[Combined(AP)-2018 nipu bhai mcq 366]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

   answer: b — DDL

95. **The SQL statement that queries or reads data from a table is —** *[ICB(AP)-2017 nipu bhai mcq 366]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT

96. **To remove the duplicate rows from the result of an SQL Select statement, the ------ qualifier specified include.** *[Combined(AME)-2018 nipu bhai mcq 366]*  
   (a) Only  
   (b) distinct  
   (c) Unique  
   (d) Single

   answer: b — distinct

### SQL Query Output Analysis & Tracing (9)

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

5. **Consider the following relational data table, Employee. Now, find the output for the following SQL Statement?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
   ```sql
   SELECT COUNT (*) FROM Employee, Employee, Employee
   ```
   a. 4  
   b. 27  
   c. 32  
   d. 64

   answer: d — 64  
   explanation: Listing the table three times makes a Cartesian product, so the count is n³; with 4 rows in Employee that is 64. 

6. **Table Employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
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

7. **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 91 (ET: N/A)]*  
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

## DBMS Concepts & Architecture (59)

### DBMS Concepts, Architecture & Administration (46)

1. **Data about data is called-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Data dictionary  
   (b) Data bank  
   (c) Meta Data  
   (d) Warehouse

   answer: c — Meta Data  
   explanation: Metadata describes other data — column names, types, sizes and constraints — rather than the values themselves.

2. **Which level of abstraction specifies the data and relationships between data?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Conceptual Level (Logical Level)

   answer: Conceptual Level (Logical Level)  
   explanation: The conceptual level describes what data is stored and how the items relate, hiding the physical storage details from the user.

3. **Which of the following is not a function of a database administrator?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Database the design  
   b) Backing up the database  
   c) Query processing  
   d) User coordination

   answer: c — Query processing  
   explanation: Query processing is done automatically by the DBMS engine; the DBA designs the schema, takes backups and manages users.

4. **Assume that you want to improve database performance and willing to see the amount of swap space. Which command you can use in LINUX OS environment?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Lsps -a  
   b) Swapinfo -m  
   c) Swapon -s  
   d) Swap -l and Swap -s

   answer: c — Swapon -s  
   explanation: swapon -s lists each swap area with its size and usage on Linux.

5. **In oracle to change the DB_Block_size parameter, you need to-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Re-create the database  
   b) Alter the database  
   c) Move database to temporary  
   d) Update the table types of the database

   answer: a — Re-create the database  
   explanation: DB_BLOCK_SIZE is fixed when the database is created and cannot be altered afterwards, so the database must be rebuilt.

6. **Which of the following controls the execution of application program and UI in two tier client/server architecture?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Modulation side  
   b) Server side  
   c) Host side  
   d) None of the above

   answer: c — Host side  
   explanation: In a two-tier design the client host runs the user interface and application logic while the server only manages the data. 

7. **LGWR process writes information into-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) Database files  
   b) Control Files  
   c) Redo log Files  
   d) All of the above

   answer: c — Redo log Files  
   explanation: The Log Writer flushes the redo log buffer to the online redo log files so committed changes can be recovered.

8. **Data integrity problems in a DBMS is caused due to-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Missing Data  
   b) Data inconsistency  
   c) Data Redundancy  
   d) Security constraints

   answer: c — Data Redundancy  
   explanation: When the same fact is stored in several places, updating one copy and not the others leaves the database inconsistent.

9. **A collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints, is known as-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Data organization  
   b) Data Binding  
   c) Data schemas  
   d) Data models

   answer: d — Data models  
   explanation: A data model is the set of concepts used to describe data, relationships, semantics and constraints.

10. **Which is the oracle component that contains the memory structures and background process?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Instance  
   b) Server  
   c) SGA  
   d) Database files

   answer: a — Instance  
   explanation: An Oracle instance is the SGA memory structures plus the background processes; the database is the files on disk.

11. **The three different application logic components are which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Presentation, Client, and Storage  
   b) Presentation, Client, and Processing  
   c) Presentation, Processing, and Storage  
   d) Presentation, Processing, and Network

   answer: c — Presentation, Processing, and Storage  
   explanation: Application logic splits into the presentation layer, the processing (business logic) layer and the data storage layer.

12. **Of the functions provided by a DBMS. Which of the following is a means for achieving protection for data confidentiality?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Checking referential constraints when the data is updated  
   b) Managing a transaction that combines a series of processes as a logical Unit.  
   c) Managing the data access rights of users.  
   d) Placing an exclusive lock on the data before it is updated

   answer: c — Managing the data access rights of users  
   explanation: Confidentiality is protected by granting each user only the privileges they need; the other options address integrity or concurrency.

13. **Oracle materialized views or SNAPSHOTS is used-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Hiding data from users  
   b) Dynamic data replication  
   c) Table Space Reduction  
   d) Data Abstraction

   answer: b — Dynamic data replication  
   explanation: A materialized view stores a physical copy of a query result and refreshes it, which is how snapshots replicate data between sites.

14. **A distributed database has which of the following advantages over a centralized database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Software cost  
   b) Software complexity  
   c) Slow Response  
   d) Modular growth

   answer: d — Modular growth  
   explanation: A distributed database lets new sites and servers be added incrementally without redesigning the whole system.

15. **In Oracle DBMS, LGWR process is a-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

   answer: b — Background Process  
   explanation: LGWR is one of Oracle's mandatory background processes, started with the instance.

16. **Which one of the following is a No-SQL Database?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [SO(IT)- 2021 nipu bhai mcq 366]*  
   (a) MongoDB  
   (b) CasperDB  
   (c) ZBase  
   (d) All of the above

   answer: a — MongoDB  
   explanation: MongoDB is a document-oriented NoSQL database; CasperDB and ZBase are not standard products.

17. **Which one of the following statements is true with respect to a Database Management System?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) Super key and candidate keys are similar  
   (b) Candidate keys and Unique Keys are similar  
   (c) Unique Keys and Primary Keys are similar  
   (d) Candidate keys and Primary keys are similar

   answer: b — Candidate keys and Unique Keys are similar  
   explanation: Every candidate key uniquely identifies a row and is enforced by a UNIQUE constraint; a super key need not be minimal and a primary key is just the one candidate key chosen. 

18. **The collection of information stored in the database at a particular moment is called-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) Schema  
   b) Instance  
   c) Relation  
   d) Record

   answer: b — Instance  
   explanation: A schema is the design, while the instance is the actual data held at a given moment.

19. **Running the given task in less time by increasing the degree of parallelism in DBMS is called ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*  
   a) scale up  
   b) roll up  
   c) speedup  
   d) Data Warehouse

   answer: c — speedup  
   explanation: Speedup means finishing the same task faster by adding parallel resources; scale-up means handling a larger task in the same time.

20. **Which of the following term refers to the degree to which data in a database system are accurate and correct?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*  
   A) Data integrity  
   B) Data security  
   C) Data Validity  
   D) None of these

   answer: A — Data integrity  
   explanation: Data integrity means the stored data is accurate, consistent and valid throughout its life.

21. **Which one is an example of DBMS?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. MS word  
   B. MS Excel  
   C. C++  
   D. MS Access

   answer: D — MS Access  
   explanation: MS Access is a relational database management system; Word and Excel are office applications and C++ is a language.

22. **In the hypermedia database, information bits are stored in the form of:** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Cubes  
   (b) Nodes  
   (c) Signals  
   (d) Symbols

   answer: b — Nodes  
   explanation: Hypermedia stores information in nodes that are joined by links the user can follow.

23. **Data directory contains detail of-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Data structure  
   B) Data flows  
   C) Data store  
   D) None

   answer: A — Data structure  
   explanation: The data dictionary or directory records the definitions of the data — names, types, lengths and structure.

24. **Which of the following terms refers to the degree to which data in a database system are accurate and correct?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Data integrity  
   B) Data security  
   C) Data validity  
   D) None of the above

   answer: A — Data integrity  
   explanation: Integrity is the measure of how accurate and correct the data in the database is.

25. **The following are functions of a DBMS except ________** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) creating and processing forms  
   B) creating databases  
   C) processing data  
   D) administrating databases

   answer: A — creating and processing forms  
   explanation: Forms belong to the application front end; the DBMS creates databases, processes data and supports administration.

26. **Whis is a relational databased management system (RDBMS)?** *[BPSC AP/AME 29-10-2026]*  
    ক) MySQL  
    খ) Python  
    গ) Java  
    ঘ) Linux

    answer: ক — MySQL  
    explanation: `MySQL` হলো একটি জনপ্রিয় Relational Database Management System (RDBMS)। Python ও Java হলো প্রোগ্রামিং ভাষা এবং Linux হলো অপারেটিং সিস্টেম।

27. **Which technique distributes database data across multiple nodes?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Normalization  
   B) Caching  
   C) Sharding  
   D) Indexing

   answer: C — Sharding  
   explanation: Sharding horizontally splits a dataset into smaller parts and distributes them across database servers.

28. **RDBMS stands for------** *[SBI-2008 nipu bhai mcq 324]*  
   (a) Relational Database Management System  
   (b) Rational Development of Bank Management Software  
   (c) Regulation of Database & Management Structure  
   (d) None of this

   answer: a — Relational Database Management System

29. **What is the primary difference between a file system and a DBMS in terms of data organization?** *[nipu bhai mcq 324]*  
   (a) File systems primarily manage data in a hierarchical structure of files and directories, while DBMSs manage structured data with defined relationships.  
   (b) File systems offer advanced querying capabilities, while DBMSs are limited to simple file retrieval.  
   (c) DBMSs focus solely on storing images and multimedia, while file systems handle text files.  
   (d) File systems provide robust data security features, which are absent in DBMSs.

   answer: a — File systems primarily manage data in a hierarchical structure of files and directories, while DBMSs manage structured data with defined relationships.

30. **Redundancy is dangerous as it is a potential threat to data** *[nipu bhai mcq 324]*  
   (a) Integrity  
   (b) Consistency  
   (c) Sufficiency  
   (d) Both (a) and (b) above

   answer: d — Both (a) and (b) above  
   explanation: Redundancy is dangerous as it is a potential threat to data integrity as well as data consistency.

31. **Controlling redundancy in a database management system helps to** *[nipu bhai mcq 325]*  
   (a) Avoid duplication of effort.  
   (b) Avoid unnecessary wastage of storage space  
   (c) Avoid inconsistence among data.  
   (d) All of the above

   answer: d — All of the above

32. **Which of the following is not usually part of the responsibilities of a database administrator?** *[nipu bhai mcq 325]*  
   (a) Approving structural changes to the database.  
   (b) Designing data entry screens.  
   (c) Ensuring that an adequate back-up regime is in place.  
   (d) Issuing accounts to users and monitoring the performance of the system.

   answer: b — Designing data entry screens.  
   explanation: DBA manages structure, backup, security.

33. **A specific example where physical data independence would not hold is** *[nipu bhai mcq 325]*  
   (a) When data file is changed from an unordered file to a sorted file.  
   (b) When an additional access structure, (example, an index) is created for a relation.  
   (c) When DBA decides to store the data in a B tree.  
   (d) When the user writes an application program to join tables.

   answer: d — When the user writes an application program to join tables.  
   explanation: physical data independence means storage changes should not affect program.

34. **Data Independency in DBMS is known as** *[nipu bhai mcq 325]*  
   (a) Data modeling  
   (b) Data hiding  
   (c) Data capturing  
   (d) Data consistency

   answer: a — Data modeling  
   explanation: Data Independency in DBMS is known as Data Modelling.

35. **The database environment has all of the following components except** *[nipu bhai mcq 325]*  
   (a) Users  
   (b) Separate files  
   (c) Database  
   (d) Database administration

   answer: b — Separate files

36. **The way a particular application views the data from the database that the application uses is a** *[nipu bhai mcq 325]*  
   (a) Module  
   (b) Relational  
   (c) Schema  
   (d) Subschema

   answer: d — Subschema  
   explanation: A subschema define a subset of schema, used by application to access only needed data.

37. **A data dictionary doesn't provide information about** *[nipu bhai mcq 325]*  
   (a) Where data is located  
   (b) The size of the disk storage disk  
   (c) Who owns or is responsible for the data.  
   (d) How the data is used.

   answer: b — The size of the disk storage disk  
   explanation: Data dictionary provide information about: Where data is located. How data is used. Who is responsible for data.

38. **The database administrator is, in effect, the coordinator between the — and the —** *[nipu bhai mcq 325]*  
   (a) DBMS; database  
   (b) Application program; database  
   (c) Database; users  
   (d) Application programs; users

   answer: c — Database; users

39. **Which of the following is not an advantage of the database approach?** *[nipu bhai mcq 326]*  
   (a) Elimination of the data redundancy  
   (b) Ability to associate related data  
   (c) Increased security  
   (d) All of the above are advantages

   answer: d — All of the above are advantages

40. **What does the data dictionary identify?** *[nipu bhai mcq 326]*  
   (a) Field names  
   (b) Field types  
   (c) Field formates  
   (d) All of the above

   answer: d — All of the above  
   explanation: Data dictionary identify field names, types and formats.

41. **Which is one function of a database management system (DBMS)?** *[nipu bhai mcq 326]*  
   (a) Ensuring usability  
   (b) Identifying what a user needs  
   (c) Deciding what to do with legacy systems  
   (d) Preventing errors arising, while enabling multiple, simultaneous users

   answer: d — Preventing errors arising, while enabling multiple, simultaneous users

42. **Which of the following best describes the internal level of the ANSI/SPARC three level architecture?** *[nipu bhai mcq 326]*  
   (a) The internal level is concerned with the layout of records and their locations within disk blocks.  
   (b) The internal level is concerned with the data as seen by individuals internal to the enterprise.  
   (c) The internal level is concerned with the users view of the data.  
   (d) The internal level provides a conceptual view of the data structure.

   answer: a — The internal level is concerned with the layout of records and their locations within disk blocks.

43. **Manager's salary details are hidden from the employee. This is** *[nipu bhai mcq 330]*  
   (a) Conceptual level data hiding  
   (b) Physical level data hiding  
   (c) External level data hiding  
   (d) None of the above

   answer: c — External level data hiding  
   explanation: External level: It is the user's view of the database. Conceptual level: It is the logical structure of the entire database as seen by DBA. Physical level: Physical schema describes details of how data is stored: files, indices etc. on the random access disk system.

44. **Which one below is an example of a NoSQL database?** *[49th special BCS nipu bhai mcq 365]*  
   (a) MySQL  
   (b) MongoDB  
   (c) Oracle  
   (d) PostgreSQL

   answer: b — MongoDB

45. **In Oracle DBMS, the LGWR process is a** *[SO(IT)- 2021 nipu bhai mcq 366]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

   answer: b — Background Process

46. **First file of database is most useful for_____.** *[SBL&JBL(O-IT)-2020 nipu bhai mcq 366]*  
   (a) Large scale users  
   (b) Banking  
   (c) Small-group situation  
   (d) Chain stores

   answer: c — Small-group situation

### File Processing & Data Organization (10)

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

7. **Which file organization requires overflow blocks?** *[nipu bhai mcq 363]*  
   (a) Heap  
   (b) Sequential  
   (c) Hash  
   (d) Indexed

   answer: b — Sequential

8. **Choose the correct statements:** *[nipu bhai mcq 363]*  
   (a) For fixed length records unspanned organization is preferred.  
   (b) For variable length records unspanned organization is preferred.  
   (c) For fixed length records spanned organization is preferred.  
   (d) None of the above

   answer: a — For fixed length records unspanned organization is preferred.

9. **Which of the following is not a file operation?** *[nipu bhai mcq 363]*  
   (a) Find Next  
   (b) Find  
   (c) Reset  
   (d) None of these

   answer: c — Reset

10. **Index sequential file is made of all of these except** *[nipu bhai mcq 363]*  
   (a) Primary data storage area  
   (b) Overflow area  
   (c) Hierarchy of indices  
   (d) Address of prime data track

   answer: d — Address of prime data track

### Off-topic / Misplaced (3)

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

## Model Test: BB AD (ICT) Exam Two — Database Management (40)

1. **What is the primary function of a Database Management System (DBMS)?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Managing software installation  
   (b) Data processing  
   (c) Data storage and retrieval  
   (d) Computer networking

   answer: c — Data storage and retrieval  
   explanation: A DBMS is primarily responsible for storing and retrieving data efficiently.

2. **Which of the following is NOT a characteristic of a DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Data redundancy  
   (b) Data integrity  
   (c) Data security  
   (d) Data independence

   answer: a — Data redundancy  
   explanation: A DBMS aims to reduce data redundancy, so redundancy is not a characteristic of a DBMS.

3. **Which of the following is NOT a component of DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Query Processor  
   (b) Database Engine  
   (c) Database Table  
   (d) Indexing Engine

   answer: c — Database Table  
   explanation: A database table is a data structure, not a core DBMS component.

4. **Which one is not true for DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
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

6. **In which of the following formats data is stored in the database management system?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Image  
   (b) Text  
   (c) Table  
   (d) Graph

   answer: c — Table  
   explanation: Relational DBMS stores data in tables consisting of rows and columns.

7. **Which of the following is a component of the DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Data  
   (b) Data Languages  
   (c) Data Manager  
   (d) All of the above

   answer: d — All of the above  
   explanation: Data, data languages, and data manager are all considered components related to a DBMS.

8. **The core components of an ER model are:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Entities  
   (b) Attributes  
   (c) Relationships  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: Entities, attributes, and relationships are the core components of the ER model.

9. **Which one is not a true statement?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Attribute is a connection between entities  
   (b) ER diagrams represent the E-R model in a database, making them easy to convert into relations  
   (c) These diagrams serve the purpose of real-world modeling of objects  
   (d) All of the above

   answer: a — Attribute is a connection between entities  
   explanation: An attribute is a property of an entity. The connection between entities is represented by a relationship.

10. **Which statement is true?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) A candidate Key is a set of attributes that can uniquely identify a tuple  
   (b) A primary Key is a set of attributes that can uniquely identify a tuple in a relation  
   (c) A super Key uniquely identifies each tuple and cannot have NULL values  
   (d) A Foreign Key is an attribute in one relation that refers to the primary key of another relation

   answer: d — A Foreign Key is an attribute in one relation that refers to the primary key of another relation  
   explanation: A foreign key is an attribute in one relation that refers to the primary key of another relation.

11. **Which of the following is not an example of DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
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

13. **Student(ID, name, dept name, tot_credit). In this query which attributes form the primary key?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Name  
   (b) Dept  
   (c) tot_credit  
   (d) ID

   answer: d — ID  
   explanation: ID uniquely identifies each student, while name, dept, and tot_credit can have duplicate values.

14. **The ______ operation performs a set union of two 'similarly structured' tables.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Union  
   (b) Join  
   (c) Product  
   (d) Intersect

   answer: a — Union  
   explanation: A union combines all rows from two similarly structured tables.

15. **The ______ provides a set of operations that take one or more relations as input and return a relation as an output.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Schematic representation  
   (b) Relational algebra  
   (c) Scheme diagram  
   (d) Relation flow

   answer: b — Relational algebra  
   explanation: Relational algebra takes relations as input and produces new relations as output.

16. **Which statement is not true for functional dependency?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) A functional dependency is denoted as X -> Y  
   (b) It is the foundation of database normalization  
   (c) It describes a relationship between two sets  
   (d) A many-to-many relationship is a functional dependency

   answer: d — A many-to-many relationship is a functional dependency  
   explanation: A many-to-many relationship is not a functional dependency.

17. **In SQL, which command is used to remove all rows from a table but keep its structure?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) DELETE  
   (b) DROP  
   (c) TRUNCATE  
   (d) REMOVE

   answer: c — TRUNCATE  
   explanation: TRUNCATE removes all rows but keeps the table structure. DROP deletes the structure as well.

18. **Which normal form removes transitive dependency?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: c — 3NF  
   explanation: 3NF removes transitive dependency, while 2NF removes partial dependency.

19. **Which of the following ensures that transactions are processed reliably?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Normalization  
   (b) Indexing  
   (c) ACID properties  
   (d) Deadlock

   answer: c — ACID properties  
   explanation: ACID properties ensure reliable transaction processing.

20. **Which SQL clause is used to group rows that have the same values in specified columns?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) ORDER BY  
   (b) GROUP BY  
   (c) HAVING  
   (d) DISTINCT

   answer: b — GROUP BY  
   explanation: GROUP BY groups rows for aggregate functions such as SUM, COUNT, and AVG.

21. **In relational databases, what does a foreign key represent?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) A unique identifier within the same table  
   (b) A reference to a primary key in another table  
   (c) A composite key within the same table  
   (d) A key that has NULL values

   answer: b — A reference to a primary key in another table  
   explanation: A foreign key maintains referential integrity by referencing a primary key in another table.

22. **Which of the following is NOT a valid SQL aggregate function?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) SUM()  
   (b) COUNT()  
   (c) AVG()  
   (d) UPDATE()

   answer: d — UPDATE()  
   explanation: UPDATE is a DML command, not an aggregate function.

23. **Deadlock in a database occurs when:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Two transactions wait for each other's locked resources  
   (b) A transaction runs indefinitely  
   (c) Indexing fails in a database  
   (d) Data is normalized incorrectly

   answer: a — Two transactions wait for each other's locked resources  
   explanation: Deadlock occurs when transactions wait for each other's locked resources and none can proceed.

24. **Which of the following statements about indexes is TRUE?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Index improves query performance but slows down updates/inserts  
   (b) Indexes always decrease database size  
   (c) Indexes remove duplicate rows  
   (d) Indexes are used only for foreign keys

   answer: a — Index improves query performance but slows down updates/inserts  
   explanation: Indexes make searches faster, but updates and inserts become slower because indexes must also be updated.

25. **What is the Cartesian product of two relations R(A,B) with 3 rows and S(C,D) with 4 rows?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) 7  
   (b) 12  
   (c) 16  
   (d) 24

   answer: b — 12  
   explanation: Cartesian product rows = 3 x 4 = 12.

26. **SET concept is used in:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Network Model  
   (b) Hierarchical Model  
   (c) Relational Model  
   (d) None of these

   answer: a — Network Model  
   explanation: The SET concept is associated with the Network Model.

27. **Relational Algebra is:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Data Definition Language  
   (b) Meta Language  
   (c) Procedural Query Language  
   (d) None of the above

   answer: c — Procedural Query Language  
   explanation: Relational algebra is a procedural query language.

28. **Key to represent the relationship between tables is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Primary key  
   (b) Secondary Key  
   (c) Foreign Key  
   (d) None of these

   answer: c — Foreign Key  
   explanation: A foreign key represents the relationship between tables.

29. **______ produces the relation that has attributes of R1 and R2.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Cartesian product  
   (b) Difference  
   (c) Intersection  
   (d) Product

   answer: a — Cartesian product  
   explanation: The Cartesian product produces a relation containing attributes of both R1 and R2.

30. **Which of the following is a valid SQL type?** *[Coaching Exam: BB AD (ICT) EXAM TWO], [nipu bhai mcq 349]*  
   (a) CHARACTER  
   (b) NUMERIC  
   (c) FLOAT  
   (d) All of the above

   answer: d — All of the above  
   explanation: CHARACTER, NUMERIC, and FLOAT are all valid SQL data types.

31. **Which of the following statements are syntactically valid SQL expressions? (1) SELECT NAME FROM EMPLOYEE; (2) SELECT * FROM EMPLOYEE WHERE SALARY = NULL; (3) SELECT * FROM EMPLOYEE WHERE NAME LIKE 'A%'; (4) SELECT * FROM EMPLOYEE WHERE SALARY BETWEEN 30000 AND 50000; (5) SELECT NULL FROM EMPLOYEE;** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) 1, 2, 3 and 4 only  
   (b) 1, 3, 4 and 5 only  
   (c) 1, 2 and 5 only  
   (d) 1, 3 and 5 only

   answer: b — 1, 3, 4 and 5 only  
   explanation: NULL cannot be compared using =; SQL uses IS NULL. Statements 1, 3, 4, and 5 are valid.

32. **Which of the following is a comparison operator in SQL?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) =  
   (b) LIKE  
   (c) BETWEEN  
   (d) All of the above

   answer: d — All of the above  
   explanation: =, LIKE, and BETWEEN are all used for comparison or matching in SQL.

33. **A set of possible data values is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) attribute  
   (b) degree  
   (c) tuple  
   (d) domain

   answer: d — domain  
   explanation: A domain is the set of possible data values for an attribute.

34. **A data dictionary is a special file that contains:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) The name of all fields in all files  
   (b) The width of all fields in all files  
   (c) The data type of all fields in all files  
   (d) All of the above

   answer: d — All of the above  
   explanation: A data dictionary stores metadata such as names, widths, and data types of fields.

35. **An instance of relational schema R(A,B,C) has distinct values of A, including NULL values. Which one of the following is true?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) A is a candidate key  
   (b) A is not a candidate key  
   (c) A is a Primary Key  
   (d) Both A and C

   answer: b — A is not a candidate key  
   explanation: A candidate key cannot contain NULL values, so A is not a candidate key.

36. **The natural join is equal to:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Cartesian Product  
   (b) Combination of Union and Cartesian product  
   (c) Combination of selection and Cartesian product  
   (d) Combination of projection and Cartesian product

   answer: d — Combination of projection and Cartesian product  
   explanation: Natural join can be expressed as a combination of projection and Cartesian product.

37. **A data manipulation command that combines the records from one or more tables is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) SELECT  
   (b) PROJECT  
   (c) JOIN  
   (d) PRODUCT

   answer: c — JOIN  
   explanation: JOIN combines records from one or more tables based on related columns.

38. **In E-R diagram generalisation is represented by:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Ellipse  
   (b) Dashed ellipse  
   (c) Rectangle  
   (d) Triangle

   answer: d — Triangle  
   explanation: In E-R diagrams, generalization is represented by a triangle.

39. **A table joined with itself is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) Join  
   (b) Self Join  
   (c) Outer Join  
   (d) Equal Join

   answer: b — Self Join  
   explanation: A self join is a join in which a table is joined with itself.

40. **______ data type can store unstructured data.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*  
   (a) RAW  
   (b) CHAR  
   (c) NUMERIC  
   (d) VARCHAR

   answer: a — RAW  
   explanation: RAW data type can store unstructured data.

## Keys in DBMS (35)

### Keys, Constraints & Uniqueness (33)

1. **The key selected from the sets of candidate keys by database design is called ______ key:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) Candidate  
   (খ) Primary  
   (গ) Super  
   (ঘ) Foreign

   answer: খ — Primary  
   explanation: The designer picks one candidate key to identify rows, and that chosen key becomes the primary key.

2. **Which of the following types of table constraints prevents the entry of duplicate rows?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 58 (ET: N/A)]*  
   (ক) Foreign keys  
   (খ) Primary keys  
   (গ) Unique keys  
   (ঘ) Candidate keys

   answer: গ — Unique keys  
   explanation: A UNIQUE constraint rejects any row whose value repeats one already stored, which is what stops duplicates.

3. **Referential integrity in a DBMS is a form of-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Foreign key  
   b) Primary key  
   c) Assertion  
   d) Referential constraint

   answer: d — Referential constraint  
   explanation: Referential integrity is the constraint that a foreign key value must match an existing primary key value or be null, and it is enforced through foreign keys. 

4. **Needing to assess the validity of assumed referential integrity constraints on foreign keys is a(n) _________ of normalization.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) advantage  
   b) disadvantage  
   c) either an advantage or disadvantage  
   d) neither an advantage nor disadvantage

   answer: b — disadvantage  
   explanation: Splitting tables creates more foreign keys, and every one of them has to be checked on each insert, update and delete, which costs work.

5. **The maximum number of super keys for the relation schema R (E, F, G, H) with E as the key is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) 5  
   b) 6  
   c) 7  
   d) 8

   answer: d — 8  
   explanation: Any attribute set containing E is a super key, and the other three attributes give 2³ = 8 possible combinations.

6. **Which of the following is a group of one or more attributes that uniquely identifies a row?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [ICB(AP)-2017 nipu bhai mcq 366]*  
   A) Key  
   B) Determinant  
   C) Tuple  
   D) Relation

   answer: A — Key  
   explanation: A key is one or more attributes whose values uniquely identify a row.

7. **For every relationship, how many possible sets of minimum cardinalities are there?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) Two  
   B) Three  
   C) Four  
   D) Six

   answer: C — Four  
   explanation: Each side's minimum cardinality is either 0 or 1, so the two sides give 2 × 2 = 4 combinations.

8. **A primary key must also be-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*  
   A) Foreign key  
   B) Unique  
   C) Identical  
   D) Case sensitive

   answer: B — Unique  
   explanation: A primary key must uniquely identify each row and cannot be null.

9. **The subset of super key is a candidate key under what condition?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) No proper subset is a super key  
   B) All subsets are super keys  
   C) Subset is a super key  
   D) Each subset is a super key

   answer: A — No proper subset is a super key  
   explanation: A candidate key is a minimal super key — remove any attribute and it stops identifying rows uniquely.

10. **In airline reservation system, the entities are date, flight number, place of departure, destination, type of plane and seats available. The primary key is** *[nipu bhai mcq 330]*  
   (a) Flight number  
   (b) Flight number + place of departure  
   (c) Flight number + date  
   (d) Flight number + destination

   answer: c — Flight number + date  
   explanation: The primary key is used to identify uniquely each and every entity. In which no attribute is redundant. By using the flight number and date we can identify the information regarding any plane.

11. **What is TRUE about Keys?** *[nipu bhai mcq 330]*  
   (a) Relational databases rely heavily on keys  
   (b) Any row or record in the table can be uniquely identified with this field  
   (c) Relationships between tables can also be established using it  
   (d) All of the above

   answer: d — All of the above  
   explanation: In case of Keys - i. Relational databases rely heavily on keys ii. Any row or record in the table can be uniquely identified with this field iii. Relationships between tables can also be established using it

12. **Which one is used to uniquely identify a record in a database table?** *[SO-IT-2026 nipu bhai mcq 332], [SO-IT-2026 nipu bhai mcq 364]*  
   (a) Foreign Key  
   (b) Primary Key  
   (c) Candidate Key  
   (d) Composite Key

   answer: b — Primary Key

13. **What is TRUE about the Candidate key?** *[nipu bhai mcq 332]*  
   (a) Candidate keys are considered for all attributes except the primary key  
   (b) Both the candidate keys and the primary key are equally strong  
   (c) Both A and B  
   (d) None of the above

   answer: c — Both A and B  
   explanation: In case of Candidate Key - Candidate keys are considered for all attributes except the primary key Both the candidate keys and the primary key are equally strong

14. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC-ANE-2019, BPSC-AP-2020 nipu bhai mcq 332]*  
   (a) Primary Key  
   (b) Foreign Key  
   (c) Entity  
   (d) Relation

   answer: a — Primary Key

15. **Choose the correct statements:** *[nipu bhai mcq 332]*  
   (a) An alternate key is a candidate key that is not a primary key.  
   (b) An alternate key is a primary key that is not a candidate key.  
   (c) An alternate key is a candidate key that is also a primary key.  
   (d) None of the above

   answer: a — An alternate key is a candidate key that is not a primary key.  
   explanation: An alternate key is a key associated with one or more columns whose values uniquely identify every row in the table, but where is not the primary key. So, it can be said that an alternate key is a candidate key which is not a primary key.

16. **An attribute of the table matching the primary key of another table, is called as** *[nipu bhai mcq 333]*  
   (a) Foreign key  
   (b) Secondary key  
   (c) Candidate key  
   (d) Composite key

   answer: a — Foreign key  
   explanation: A foreign key is an attribute (or a collection of attributes) in one relation that uniquely identities a raw of another relation or the same relation.

17. **The employee salary should not be greater than 2000. This is** *[nipu bhai mcq 333]*  
   (a) Integrity constraint  
   (b) Referential constraint  
   (c) Over-defined constraint  
   (d) Feasible constraint

   answer: a — Integrity constraint  
   explanation: One type of Integrity constraint is domain. Constraints which says that the value of attribute must be within the domain. Here domain is that the employee salary should not be greater than 2000.

18. **A super key is defined as a set of attributes that** *[nipu bhai mcq 333]*  
   (a) uniquely identifies a tuple and has no redundant attribute  
   (b) uniquely identifies a tuple but may contain extra attributes  
   (c) is chosen by the DBA only  
   (d) is always minimal

   answer: b — uniquely identifies a tuple but may contain extra attributes  
   explanation: A super key uniquely identifies a tuple, but it may include unnecessary (extra) attributes.

19. **Which of the following is a minimal super key?** *[nipu bhai mcq 333]*  
   (a) Super key  
   (b) Foreign key  
   (c) Candidate key  
   (d) Composite key

   answer: c — Candidate key  
   explanation: A candidate key is a super key with no redundant attributes (minimal).

20. **If a relation has more than one candidate key, then** *[nipu bhai mcq 333]*  
   (a) all are primary keys  
   (b) one is chosen as primary key and others are alternate keys  
   (c) none can be primary key  
   (d) all are foreign keys

   answer: b — one is chosen as primary key and others are alternate keys  
   explanation: Only one candidate key is selected as the primary key; the rest become alternate keys.

21. **Select the correct statement from the following on referential integrity.** *[nipu bhai mcq 337]*  
   (a) Referential integrity constraints check whether the primary key values are unique.  
   (b) Referential integrity constraints are specified between two relations in a schema.  
   (c) Referential integrity constraints check whether an attribute value lies in the given range.  
   (d) Referential integrity constraints are specified between entities having recursive relationships

   answer: b — Referential integrity constraints are specified between two relations in a schema.  
   explanation: Referential integrity constraint is a constraint of data which, when satisfied requires that: "Every value of one attribute of a relation to exist as a value of another attribute in a different relation

22. **Consider the following statements 1. An entity integrity constraint states that no primary key value can be null 2. A referential integrity constraint is specified between two relations 3. A foreign key cannot be used to refer to its own relation. Identify which of the above statements is/are correct?** *[nipu bhai mcq 338]*  
   (a) Only 1  
   (b) Only 2  
   (c) Only 2 and 3  
   (d) Only 1 and 2

   answer: d — Only 1 and 2

23. **Which of the following statements concerning relational database is true?** *[nipu bhai mcq 338]*  
   (a) A foreign key field may be null.  
   (b) A primary key field may be null.  
   (c) All relations must be in at least third normal form  
   (d) The primary key fields of a relation must be adjacent

   answer: a — A foreign key field may be null.  
   explanation: A foreign key field may be null since there may be no entries in the referenced relations for the foreign key attribute.

24. **Consider the entity relationship which consists of two entity sets, customer and loan, related through a binary relationship set borrower. A directed line(->) from the relationship set borrower to the entity set loan specified that borrower is either a______ or ______ relationship.** *[nipu bhai mcq 338]*  
   (a) One to one, many to one  
   (b) many to many, one to many  
   (c) Many to many, one to one  
   (d) One to One, Many to Many

   answer: a — One to one, many to one

25. **If a system can enforce referential integrity, then this ensures that** *[nipu bhai mcq 338]*  
   (a) A record can never contain a null value for a foreign key attribute.  
   (b) A non-null foreign key attribute always refers to another record.  
   (c) A foreign key attributes in a record always refers to another record which contains nulls.  
   (d) A foreign key attribute in a record always refers to another record which does not contain nulls.

   answer: b — A non-null foreign key attribute always refers to another record.

26. **Which of the following statements is correct with respect to entity integrity?** *[nipu bhai mcq 354]*  
   (a) Entity integrity constraints specify that primary key values can be composite.  
   (b) Entity integrity constraints are specified on individual relations.  
   (c) Entity integrity constraints are specified between weak entities.  
   (d) When entity integrity rules are enforced, a tuple in one relation that refers to another relation must refer to an existing tuple.

   answer: b — Entity integrity constraints are specified on individual relations.  
   explanation: According to entity integrity primary key of relation should not contain null values.

27. **Let R(a, b, c) and S(d, e, f) be two relations which d is the foreign key of S that refers to the primary key of R. Consider the following four operations R and S** *[nipu bhai mcq 357]*  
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

28. **The following table has two attributes A and C where A is the primary key and C is the foreign key referencing A with on-delete cascade.** *[nipu bhai mcq 359]*  
   ![Table with first row A: 2 3 4 6 7 9 6 and second row B: 4 4 3 2 2 5 4](images/database-p359-q146-fk-table.jpg)

   The set of all tuples that must be additionally deleted to preserve referential integrity when the tuple (2, 4) is deleted is

   (a) (3, 4) and (6, 4)  
   (b) (5, 2) and (7, 2)  
   (c) (5, 2) (7,2) and (9,5)  
   (d) (3, 4), (4, 3) and (6, 4)

   answer: c — (5, 2) (7,2) and (9,5)  
   explanation: When a primary key is detected, any row referencing it via foreign key is automatically detected. (2,4) deleted means A=2 is removed. (5,2), (7,2) automatically deleted. A=5 deleted then (9,5) auto deleted.

   ![Primary key A / Foreign key C table](images/database-p359-q146-exp-pk-fk-table.jpg)

29. **Constraints are specified as a part of** *[nipu bhai mcq 360]*  
   (a) Data definition  
   (b) Data manipulation  
   (c) Data control  
   (d) None of these

   answer: a — Data definition

30. **In a relational, A database, which of the following represents a foreign key?** *[SO-IT-25 (22 based) nipu bhai mcq 365]*  
   (a) A field that uniquely identifies a record within its own table.  
   (b) A field that links one table to another by referencing the primary key of the other table.  
   (c) A field that stores calculated results of expressions.  
   (d) A field that stores non-key attributes.

   answer: b — A field that links one table to another by referencing the primary key of the other table.  
   explanation: A foreign key references the primary key of another table and is used to establish relationships between tables.

31. **Which of the following is a database key used to link one table to another?** *[SO-IT-25 (22 based) nipu bhai mcq 365]*  
   (a) Primary key  
   (b) Candidate key  
   (c) Foreign key  
   (d) Composite key

   answer: c — Foreign key

32. **A primary key:** *[49th special BCS nipu bhai mcq 365]*  
   (a) Can have NULL  
   (b) Uniquely identifies each row  
   (c) must be a foreign key  
   (d) Can have duplicates

   answer: b — Uniquely identifies each row

33. **A primary key must also be——** *[Combined(IT/ICT)-2018 nipu bhai mcq 366]*  
   (a) Foreign key  
   (b) Unique  
   (c) Identical  
   (d) Case sensitive

   answer: b — Unique

### Off-topic / Misplaced (2)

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

## Normalization (34)

1. **Which normal form is considered adequate for normal relational database design?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) 2NF  
   b) 5NF  
   c) 4NF  
   d) 3NF

   answer: d — 3NF  
   explanation: 3NF removes partial and transitive dependencies and is normally enough for practical designs; higher forms are rarely needed.

2. **Which one is correct in case of normalization-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases

   answer: b — Normalization reduces duplicates  
   explanation: Splitting data into related tables removes repeated storage of the same fact, cutting redundancy and update anomalies.

3. **If attribute A determines both attributes B and C then, it is also true that—** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) A \rightarrow B  
   (b) B \rightarrow A  
   (c) C \rightarrow A  
   (d) (BC) \rightarrow A

   answer: a — A → B  
   explanation: Saying A determines B and C means both A→B and A→C hold; the reverse directions do not follow.

4. **If a table is normalized so that all its determinants are candidate keys then, the tableis in-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: d — BCNF  
   explanation: Boyce-Codd Normal Form is exactly the condition that every determinant is a candidate key.

5. **Functional dependency use in which normalizations?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Second Normal Form (2NF)

   answer: Second Normal Form (2NF)  
   explanation: 2NF removes partial functional dependency, where a non-key attribute depends on only part of a composite primary key.

6. **"There must not be any partial dependency "Which of the following Normal Forms holds this condition?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*  
   (ক) 1NF  
   (খ) 2NF  
   (গ) 3NF  
   (ঘ) BCNF

   answer: খ — 2NF  
   explanation: A relation is in 2NF when it is in 1NF and no non-key attribute depends on part of a composite key.

7. **To remove partial dependency from a database, which technique you will use?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCN

   answer: b — 2NF  
   explanation: Partial dependency is exactly what the second normal form eliminates.

8. **In a schema with attributes A, B, C, D and F following set of functional dependencies are given A => B, A=>C, CD=> E, B=>D, E=>A. Which of the following functional dependencies is not implied by the above set?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) CD=>AC  
   b) BD=>CD  
   c) BC=>CD  
   d) AC=>BC

   answer: b — BD=>CD  
   explanation: The closure of BD is only {B, D} since B→D adds nothing new and nothing gives C, so BD cannot determine C.

9. **Third normal form is based on the concept of ______.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Normal Dependency  
   b) Closure Dependency  
   c) Functional Dependency  
   d) Transitive Dependency

   answer: d — Transitive Dependency  
   explanation: 3NF requires that no non-key attribute depends on another non-key attribute, which removes transitive dependency.

10. **If you are told to remove the inconsistency from the course table which normalization technique you will use-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

   answer: c — 3NF  
   explanation: Update inconsistency comes from transitive dependency among non-key attributes, which 3NF removes.

11. **If you are assigned to remove partial dependency from a database, which technique you will use?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

   answer: b — 2NF  
   explanation: Second normal form is defined by the absence of partial dependency on a composite key.

12. **The table in below violates the Normal Form(s). Which normal form it violates?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) All of normal forms listed here  
   b) 3NF  
   c) 2NF  
   d) 1NF

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

13. **Why do we need to normalize a database?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) To remove redundancy  
   B) To make data meaningful  
   C) To make database secure  
   D) To make database consistency

   answer: A — To remove redundancy  
   explanation: Normalization splits data so each fact is stored once, which removes redundancy and the insert, update and delete anomalies it causes.

14. **In the ________ normal form, a composite attribute is converted to individual attributes.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) First  
   B) Second  
   C) Third  
   D) Fourth

   answer: A — First  
   explanation: 1NF requires atomic values, so a composite attribute such as "address" is broken into street, city and postcode.

15. **Repeated data exist at—** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*  
   A) unnormalized  
   B) 1NF  
   C) 2NF  
   D) 3NF

   answer: A — unnormalized  
   explanation: An unnormalized relation still holds repeating groups and duplicated data; normalization progressively removes them.

16. **What is normalization?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*  
   A) To Remove Redundancy  
   B) To make Database  
   C) To make data meaningful  
   D) To make database Consistency

   answer: A — To Remove Redundancy  
   explanation: Normalization organises tables so each piece of data is stored in exactly one place.

17. **What is the use of BCNF?** *[BPSC AP/AME 29-10-2026]*  
    ক) Database normalization  
    খ) Fine tuning of software quality  
    গ) Indexing mechanism  
    ঘ) Hashing

    answer: ক — Database normalization  
    explanation: `BCNF` (Boyce-Codd Normal Form) হলো Database Normalization-এর একটি উচ্চতর স্তর যা 3NF-এর চেয়েও কঠোর এবং ডেটা রিডানড্যান্সি ও অ্যানোমালি দূর করতে ব্যবহৃত হয়।

18. **Which normal form is used to remove partial dependency?** *[SO-IT-2026 nipu bhai mcq 340], [SO-IT-2026 nipu bhai mcq 363]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Boyce-Codd Normal Form (BCNF)

   answer: b — Second Normal Form (2NF)

19. **Which normal form is considered adequate for relational database design?** *[nipu bhai mcq 340]*  
   (a) 2 NF  
   (b) 3 NF  
   (c) 4NF  
   (d) BCNF

   answer: b — 3 NF  
   explanation: 3NF is considered to be most adequate to relational database design. It always preserves dependency as compare to BCNF which is more restrictive form of 3NF. Although it does not eliminate redundancy due to MVD's but it does satisfies two essential properties. 1. If eliminates redundancy due to FD's. 2. It preserves FD's. 4NF is not considered to be adequate because does not preserve FD's always.

20. **By normalizing relations or sets of relations, one minimizes ____.** *[nipu bhai mcq 340]*  
   (a) Data  
   (b) Fields  
   (c) Redundancy  
   (d) Database

   answer: c — Redundancy  
   explanation: By normalizing relations or sets of relations, one minimizes redundancy.

21. **When a relation is in 2NF and there is ____, it is in 3NF.** *[nipu bhai mcq 340]*  
   (a) Transitive Dependency  
   (b) No Transition Dependency  
   (c) Relational Dependency  
   (d) No Relational Dependency

   answer: b — No Transition Dependency  
   explanation: When a relation is in 2NF and there is no transition dependency, it is in 3NF.

22. **What is TRUE about the First Normal Form (1NF)?** *[nipu bhai mcq 340]*  
   (a) If a relation contains an atomic value, it will be 1NF.  
   (b) A table attribute cannot contain more than one value, according to this rule.  
   (c) A single-valued attribute can only be stored in it.  
   (d) All of the above

   answer: d — All of the above  
   explanation: In case of First Normal Form (1NF)- If a relation contains an atomic value, it will be 1NF. A table attribute cannot contain more than one value, according to this rule. A single-valued attribute can only be stored in it.

23. **What is TRUE about the Second Normal Form (2NF)?** *[nipu bhai mcq 340]*  
   (a) Relational must belong to 1NF in the 2NF.  
   (b) All attributes other than the primary key are fully functional in the second normal form  
   (c) Both A and B  
   (d) None of the above

   answer: c — Both A and B  
   explanation: In case of Second Normal Form (2NF) - Relational must belong to 1NF in the 2NF. All attributes other than the primary key are fully functional in the second normal form

24. **What is TRUE about the Third Normal Form (3NF)?** *[nipu bhai mcq 340]*  
   (a) When a relation is in 2NF and does not contain transitive partial dependencies, it will be in 3NF.  
   (b) Data duplication is reduced by using 3NF.  
   (c) It helps maintain the integrity of the data.  
   (d) All of the above

   answer: d — All of the above  
   explanation: In case of Third Normal Form (3NF) - When a relation is in 2NF and does not contain transitive partial dependencies, it will be in 3NF. Data duplication is reduced by using 3NF. It helps maintain the integrity of the data.

25. **If every non key attribute is functionally dependent on the primary key, then the relation will be in** *[nipu bhai mcq 341]*  
   (a) First normal form  
   (b) Second normal form.  
   (c) Third normal form  
   (d) Fourth normal form

   answer: c — Third normal form  
   explanation: Consider, X → A Since, X is a non key attribute and A is the prime attribute which in turn is consisting of prime attributes the given relation is free from transitive dependency and hence the given relation will be in 3NF

26. **Given the functional dependencies: X → W, X → Y, Y → Z and Z → PQ. Which of the following does not hold good?** *[nipu bhai mcq 341]*  
   (a) X→ Z  
   (b) W → Z  
   (c) X → WY  
   (d) None of these

   answer: c — X → WY  
   explanation: Here, X → W, X → Y, Y → Z, Z → PQ. Since, X → Y, Y → Z ⇒ X → Z; X → Y, X → W ⇒ X → YW. Since there is no FD's for which W functionally depends on other attributes.

27. **For a database relation A(a, b, c, d) where the domains of a, b, c and d include only atomic values, only the following functional dependencies and those that can be inferred from them hold. a → c, b → d. The relation is in** *[nipu bhai mcq 341]*  
   (a) First normal form but not in second normal form  
   (b) Second normal form but not in third normal form  
   (c) Third normal form.  
   (d) None of the above

   answer: a — First normal form but not in second normal form  
   explanation: Since for Database relation R(a, b, c, d) all values are atomic and a → c, b → d. Here neither a, b, c, d are primary key. The primary key is 'ab' prime attributes – (a, b) here part of key (a in a → c and b in b → d) is dependent on non key hence there is a partial dependency and the relation is not in 2NF

28. **Third normal form is inadequate in situations where the relation** *[nipu bhai mcq 341]*  
   (a) Has multiple candidate keys  
   (b) Has candidate keys that are composite  
   (c) Has overlapped candidate keys  
   (d) All of the above

   answer: d — All of the above  
   explanation: Third normal form is considered adequate for relational database design. It is inadequate in all situations with the relation having multiple, composite or overlapping candidate keys.

29. **If a relation scheme is in BCNF, then it is also in** *[nipu bhai mcq 342]*  
   (a) First normal form  
   (b) Second normal form  
   (c) Third normal form  
   (d) All of the above

   answer: d — All of the above  
   explanation: BCNF is the more restrictive compared to 3NF. 3NF is more restrictive as compared to 2NF and so on.

30. **For relation R(A, B, C, D, E, F) the set of FD's are [A → BC, B → CD, C → DE, D → EF, E → FA] What is the candidate key for R?** *[nipu bhai mcq 342]*  
   (a) A  
   (b) C  
   (c) D  
   (d) F

   answer: d — F  
   explanation: According to the given set of functional dependencies A+ = ACE (hence not a key) C+ = CEA (hence not a key) D+ = DEAC (hence not a key) F+ = ABDEFC (key)

31. **A set of FDs is given for a relation R(A, B, C, D, E, F, G): (A → B, BC → DE, AEF → G). What is the closure of {A, C}+ under this set?** *[nipu bhai mcq 342]*  
   (a) A, B, C  
   (b) A, B, C, D  
   (c) A, B, C, D, E, F  
   (d) A, B, C, D, E

   answer: d — A, B, C, D, E  
   explanation: R(A, B, C, D, E, F, G) As A → B, BC → DE ∴ (AC)+ = {A, B, C, D, E} Hence (d) is the correct option.

32. **Relation R has attributes A, B, C, D, E, F, G, H, I, J and satisfies FD's: ABD → E, C → J, AB → G, CI → I, B → F, G → HI. Find candidate key** *[nipu bhai mcq 343]*  
   (a) A, B, C. I  
   (b) A, B, C, D, G  
   (c) A, B, C, D, E  
   (d) A, B, C, D

   answer: d — A, B, C, D  
   explanation: R(A, B, C, D, E, F, G, H, I, J) A+ = {A}; (ABCD)+ = {A, B, C, D, G, E, F, H, I}; B+ = {B, F}; C+ = {C, J}; Hence (ABCD) is the candidate key; D+ = {D}; E+ = {E}; F+ = {F}; G+ = {G, H, I}

33. **Consider the relation R with four attributes A, B, C and D the functional dependencies {(A, B) → (C, D) and C → D}. Which of the following statements is/are correct?** *[nipu bhai mcq 343]*  
   (a) C is key for relation R  
   (b) R is in 3 NF  
   (c) Functional dependency C → D violates 3 NF  
   (d) R is in BCNF

   answer: c — Functional dependency C → D violates 3 NF  
   explanation: {(A, B) → (C, D) and C → D} for (A, B) → (C, D) The candidate key is A B also if C → D i.e. non key going for non-key hence C is neither a key and D is not a prime attribute hence C → D violating 3NF condition.

34. **Consider a relation schema R= (A, B, C, D, E, F, G, H, I) on which the following functional dependency hold (ABD → E, AB → G, B → F, C → J, CJ → I. G → H) then what are the candidate keys of R?** *[nipu bhai mcq 343]*  
   (a) A, B, C, D  
   (b) A, B, G, F  
   (c) A, B, C, I  
   (d) A, B, C

   answer: a — A, B, C, D  
   explanation: R = {A, B, C, D, E, F, G, I} FD = {ABD → E, AB → G, B → F, C → J. CJ → I, G → H} Since J does not belong to the R hence the Functional Dependency C → J and CJ → I is not valid but C → I is valid. Hence the remaining FD's are {ABD → E, AB → G, B → F, C → I, G → H} ∴ The candidate key is {A, B, C, D}

## ER Diagram & Data Modeling (26)

1. **Let E1 and E2 be two entities in an E/R diagram with simple single-valued attributes. R1 and R2 are two relationships between E1 and E2, where R1 is one-to-many and R2 is many-to-many. R1 and R2 do not have any attributes of their own. What is the minimum number of tables required to represent this situation in the relational model?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) 2  
   b) 3  
   c) 4  
   d) 5

   answer: b — 3  
   explanation: E1 and E2 each need a table, the one-to-many R1 folds into the "many" side as a foreign key, but the many-to-many R2 needs its own table.

2. **Which of the following is an appropriate description of the mapping between the relational model and relational database as its implementations?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) A domain is mapped to a character type or a character string type.  
   b) A relation is mapped to a table  
   c) Attributes and columns are ordered from left to right  
   d) Neither tuples nor rows have duplicates

   answer: b — A relation is mapped to a table  
   explanation: In the relational model a relation becomes a table, a tuple becomes a row and an attribute becomes a column.

3. **What is the min and max number of tables required to convert an ER diagram with 2 entities and 1 relationship between them with partial participation constraints of both entities?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) Min 1 and max 2  
   (b) Min 1 and max 3  
   (c) Min 2 and max 3  
   (d) Min 2 and max 2

   answer: c — Min 2 and max 3  
   explanation: The two entities always need their own tables, and with partial participation on both sides the relationship needs a third table, though it can sometimes be merged.

4. **Consider an Entity-relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater that the cardinality of E2. Which of the following is true about R?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*  
   a. Every entity in E1 is associated with exactly one entity in E2  
   b. Some entity in E1 is associated with more than one entity in E2  
   c. Every entity in E2 is associated with exactly one entity in E1  
   d. Every entity in E2 is associated with at most one entity in E1

   answer: a — Every entity in E1 is associated with exactly one entity in E2  
   explanation: R is many-to-one from E1 to E2 and E1 participates totally, so each E1 entity maps to exactly one E2 entity.

5. **A relationship is given below in an ER diagram How many tables can be created (preferred) from below diagram?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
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

6. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*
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

7. **Consider an Entity-relationship (ER) model where R is defined as a many-to-one relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater than the cardinality of E2, which of the following is true about R?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) Every entity in E1 is associated with exactly one entity in E2  
   b) Some entity in E1 is associated with more than one entity in E2  
   c) Every entity in E2 is associated with exactly one entity in E1  
   d) Every entity in E2 is associated with at most one entity on E1

   answer: a — Every entity in E1 is associated with exactly one entity in E2  
   explanation: Many-to-one from E1 to E2 with total participation means every E1 entity maps to exactly one E2 entity.

8. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*  
   a) Two  
   b) Three  
   c) Two or Three  
   d) No definite numbers

   answer: a — Two  
   explanation: A many-to-one relationship is represented by adding a foreign key to the "many" side, so two tables suffice.

9. **In an Entity-Relationship diagram many-to-many relationship corresponds to a -- in actual database.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*  
   A) Table  
   B) field  
   C) row  
   D) primary key

   answer: A — Table  
   explanation: A many-to-many relationship cannot be held by a foreign key, so it becomes its own junction table holding both keys.

10. **A data model is a collection of conceptual tools for describing** *[nipu bhai mcq 329]*  
   (a) Data and data relationships.  
   (b) Data semantics and consistency constraints.  
   (c) Data, data relationship, data semantics and consistency constraints.  
   (d) None of the above

   answer: c — Data, data relationship, data semantics and consistency constraints.  
   explanation: Data models are the basic entities through which abstraction in a DBMS in introduced. It actually defines how data is connected to each other and how they are processed and stored inside the system.

11. **Choose the incorrect statements: 1. In network model, data is represented by a collection of records, and relationship among data are represented by links. 2. In hierarchical model, data and relationships among data are represented by records and links respectively. 3. In hierarchical model, the records are organized as a collection of arbitrary graphs. 4. In network model, the records are organized as a collection of trees.** *[nipu bhai mcq 329]*  
   (a) 1 and 3 only  
   (b) 2 and 3 only  
   (c) 3 and 4 only  
   (d) All are correct

   answer: c — 3 and 4 only

12. **Choose the correct statement:** *[nipu bhai mcq 329]*  
   (a) Network models are complicated by physical keys, but the relational model is faster because it uses logical keys.  
   (b) Network models are complicated by logical keys, but the relational model is faster because it uses physical keys.  
   (c) Network model are complicated by logical keys, but the relational model is slower because it uses physical keys.  
   (d) Network model are complicated by physical keys, but the relational model is slower because it uses logical keys.

   answer: b — Network models are complicated by logical keys, but the relational model is faster because it uses physical keys.

13. **In an ER diagram, a rectangle represents:** *[Com. Ofc-IT-2026 nipu bhai mcq 335], [Com. Ofc-IT-2026 nipu bhai mcq 364]*  
   (a) Relationship  
   (b) Attribute  
   (c) Entity  
   (d) Primary Key

   answer: c — Entity

14. **The data in the database at particular moment of time is called** *[nipu bhai mcq 335]*  
   (a) Specialization  
   (b) snapshot  
   (c) intension  
   (d) extension

   answer: d — extension  
   explanation: In database terminology, extension refers to the actual data stored in the database at a specific moment in time. Since database contents change frequently, the extension also changes over time. Intension → Database schema (structure), which is relatively stable. Extension → Current data (state of the database)

15. **E-R modeling technique is a** *[nipu bhai mcq 335]*  
   (a) Top-down approach  
   (b) Bottom-up approach  
   (c) Left-right approach  
   (d) Both top-down and bottom-up

   answer: d — Both top-down and bottom-up

16. **In an E-R diagram ellipses represent** *[nipu bhai mcq 335]*  
   (a) Entity sets  
   (b) Relationship among entity sets  
   (c) Attributes  
   (d) Link between attributes and entity sets

   answer: c — Attributes  
   explanation: In a E-R diagram, a rectangle represents entity set, relationship among entity set are represented by diamond box. Attributes are represented by ellipse and the link between attributes and entity set are represented by straight lines.

17. **Generally speaking, for a weak entity set to be meaningful it must be part of a** *[nipu bhai mcq 335]*  
   (a) One-to-one relationship  
   (b) One-to-many relationship  
   (c) Many-to-many relationship  
   (d) None of the above

   answer: b — One-to-many relationship  
   explanation: One strong entity may have many dependent weak entities but the weak entity must have exactly one strong entity.

18. **Consider an entity set employee that records information about all the employees of a bank. We may have a relationship set works-for, that is modeled by ordered pair of employee entities. The employee set is then a ——.** *[nipu bhai mcq 336]*  
   (a) Normal entity set  
   (b) Recursive entity set  
   (c) Multivalued entity set  
   (d) None of the above

   answer: b — Recursive entity set  
   explanation: Employee set is recursive entity set because employee has to work for some person which is also the employee of the bank. Each employee is recursively linked with the employee set itself.

19. **Which of the following statements is FALSE about weak entity set?** *[nipu bhai mcq 336]*  
   (a) Weak entities can be deleted automatically when their strong entity is deleted.  
   (b) Weak entity set avoids the data duplication and consequent possible inconsistencies caused by duplicating the key of the strong entity.  
   (c) A weak entity set has no primary keys unless attributes of the strong entity set on which it depends are included  
   (d) Tuples in a weak entity set are not partitioned according to their relationship with tuples in a strong entity set.

   answer: d — Tuples in a weak entity set are not partitioned according to their relationship with tuples in a strong entity set.  
   explanation: A weak entity set has no primary keys unless attributes of the strong entity set on which it depends are included are correct but Tuples in a weak entity set are not partitioned according to their relationship with tuples in a strong entity set. This is Incorrect, because tuples in a weak entity set are partitioned according to their relationship with tuples in a strong entity set.

20. **Consider the following Entity Relationship Diagram (ERD):** *[nipu bhai mcq 336]*  
   ![ERD with entities PERSON (Name, NID) and EXAM (ExamID, ExamName) joined by the relationship QUALIFICATION (QualifiedDate), M to N](images/database-p336-q44-erd-person-qualification-exam.jpg)

   Which of the following possible relations will not hold if the above ERD is mapped into a relation model?

   (a) Person (NID, Name)  
   (b) Qualification (NID. ExamID. QualifiedDate)  
   (c) Exam (ExamID. NID. ExamName)  
   (d) Exam (ExamID, ExamName)

   answer: c — Exam (ExamID. NID. ExamName)  
   explanation: For the given E-R diagram, there will be follow in 3 relations: I. Person (NID Name) II. Exam (Exam ID. ExamName) III. Qualification (NID, ExamID, Qualified date) Nature of the relationship: one person can qualify many exams; one exam can be qualified by many persons. This is a Many-to-Many (M:N) relationship. Relational databases cannot directly store M:N relationships, so we must break it using a junction (associative) table here, Qualification.

21. **The following diagram represents the dependent entity from an Entity Relationship diagram:** *[nipu bhai mcq 337]*  
   ![ERD of the weak entity DEPENDENT with attributes Name, Gender, Birth Date, Address, Relationship and Age](images/database-p337-q45-erd-dependent-weak-entity.jpg)

   Select the characteristics which are represented by the above diagram.

   (a) BirthDate is a derived attribute  
   (b) Gender is an atomic attribute  
   (c) Address is a multivalued attribute  
   (d) Name is a key attribute

   answer: d — Name is a key attribute  
   explanation: Birthdate is not a derived attribute rather Age is a derived attributed which is represented by a dashed ellipse. There is no specific representation for atomic attribute. As per the given ERD, address is not multivalued attribute. Since the ellipse is underlined, hence name represents the key attribute.

22. **The attribute AGE is calculated from DATE_OF_BIRTH. The attribute AGE is** *[nipu bhai mcq 337]*  
   (a) Single valued  
   (b) Multi valued  
   (c) Composite  
   (d) Derived

   answer: d — Derived  
   explanation: The value for this type of attribute can be derived from the values of other related attributes or entities.

23. **Consider the entities 'hotel room', and 'person' with a many to many relationship 'loading' as shown below:** *[nipu bhai mcq 337]*  
   ![Hotel Room and Person connected through the Lodging relationship](images/database-p337-q47-erd-hotel-room-lodging-person.jpg)

   If we wish to store information about the rent payment to be made by person(s) occupying different hotel rooms, then this information should appear as an attribute of

   (a) Person  
   (b) Hotel Room  
   (c) Lodging  
   (d) None of the above

   answer: c — Lodging  
   explanation: Since it's a many to many relationships. Hence hotel room can be occupied by multiple person and a person can lodge multiple rooms. Hence the rate payment should appear as an attribute of lodging.

24. **Entity set TRANSACTION has the attributes transaction number, date, amount. Entity set ACCOUNT has the attributes account number, customer name, balance. Which is the discriminator of the weak entity?** *[nipu bhai mcq 342]*  
   (a) Account number  
   (b) Transaction number  
   (c) (Account number, date)  
   (d) Date

   answer: b — Transaction number  
   explanation: We can clearly see that transaction is the weak entity with the discriminator (key for weak entity) as transaction number. This discriminator is used to uniquely identify each transaction of a particular account.

25. **Which is the primary key of the weak entity?** *[nipu bhai mcq 342]*  
   (a) Account number  
   (b) (Account number, transaction number)  
   (c) (Account number, date)  
   (d) (Transaction number, date)

   answer: b — (Account number, transaction number)  
   explanation: In order to identify each transaction of any account the key of strong entity with the addition of the discriminator of weak entity can be taken. Here [Account number, transaction number] act as the primary key of weak entity. This is because weak entity has no existence without strong entity.

26. **In an Entity-Relationship many-to-many relationship corresponds to a- ---in actual database.** *[JBL AEO(IT)-2015 nipu bhai mcq 366]*  
   (a) Table  
   (b) field  
   (c) row  
   (d) primary key

   answer: a — Table

## Relational Model & Terminology (24)

### Relational Model Fundamentals (23)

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

5. **Which one is an entity?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*  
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

7. **In database, a field is ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*  
   A) Label  
   B) Category of Information  
   C) Group of related records  
   D) Table of information

   answer: B — Category of Information  
   explanation: A field is a single column holding one category of data, such as name or date of birth, for every record.

8. **The set of permitted values for each attribute is called its** *[nipu bhai mcq 329]*  
   (a) Attribute set  
   (b) Attribute range  
   (c) Domain  
   (d) Group

   answer: c — Domain  
   explanation: Domain is defined as the set of permitted values for each attribute. The values of that attribute must lie within the defined domain.

9. **A______ in a table represents a relationship among a set of values.** *[nipu bhai mcq 330]*  
   (a) Column  
   (b) Key  
   (c) Row  
   (d) Entry

   answer: c — Row  
   explanation: Column has only one set of values. Keys are constraints and row is one whole set of attributes. Entry is just a piece of data.

10. **The term ______ is used to refer to a row.** *[nipu bhai mcq 330]*  
   (a) Attribute  
   (b) Tuple  
   (c) Field  
   (d) Instance

   answer: b — Tuple  
   explanation: Tuple is one entry of the relation with several attributes which are fields.

11. **Database Management system (DBMS) comprise data in tabular form with rows and column. The rows are called -------- and columns are called--------** *[SBI-2008 nipu bhai mcq 330]*  
   (a) Fields/Records  
   (b) Records/Fields  
   (c) Fields/Ranges  
   (d) Records/Ranges

   answer: b — Records/Fields

12. **What represents a row in a relational database?** *[Combined SO(IT/ICT)-2018 nipu bhai mcq 330]*  
   (a) Variable  
   (b) tuple  
   (c) entity  
   (d) field

   answer: b — tuple

13. **The column of a table is referred to as the** *[nipu bhai mcq 332]*  
   (a) Tuple  
   (b) Attribute  
   (c) Entity  
   (d) Degree

   answer: b — Attribute  
   explanation: Every column of the table is referred to as attribute. Row of the table are called as tupples. Number of columns in the table defines the degree of the table.

14. **Relation C is the join of relation A and relation B on condition p. Which of the following statements must be true in all cases?** *[nipu bhai mcq 338]*  
   (a) The cardinality of C is greater than the cardinality of A.  
   (b) The arity of C is greater than the arity of A.  
   (c) The cardinality of C is less than the cardinality of A.  
   (d) None of the above

   answer: b — The arity of C is greater than the arity of A.

15. **A relation (from the relational database model) consists of a set of tuples, which implies that** *[nipu bhai mcq 353]*  
   (a) Relational model supports multi-valued attributes whose values can be represented in sets.  
   (b) For any two tuples, the values associated with all of their attributes may be the same.  
   (c) For any two tuples, the value associated with one or more of their attributes must differ.  
   (d) All tuples in a particular relation may have different attributes.

   answer: c — For any two tuples, the value associated with one or more of their attributes must differ.

16. **Which of the following operations is not pen the five basic set operations in relational** *[nipu bhai mcq 356]*  
   (a) Union  
   (b) Division  
   (c) Cartesian Product  
   (d) Set Difference

   answer: b — Division  
   explanation: Five primitive operators of Codd's algebra are the selection, the projection the Cartesian product, the set union and the set difference.

17. **Which of the following relational algebraic operation is not a commutative operation?** *[nipu bhai mcq 356]*  
   (a) Union  
   (b) Intersection  
   (c) Selection  
   (d) Projection

   answer: d — Projection

18. **Consider a banking database with the following relation with three attributes loans (br_name loan_no, amount). Find the appropriate query for the given statements below: "Find the loan number for each loan of an amount greater than 20000"** *[nipu bhai mcq 357]*  
   (a) {t|t∈ loans ^ t [amount] > 20000) where 't' is a tuple  
   (b) {t| ∃ s∈ loans (t[loan_no] = S[loan_no] ^ [amount] > 20000}  
   (c) {t| ∀ s∈ loans (t[loan_no] = S[loan_no] ^ [amount] > 20000}  
   (d) None of the above.

   answer: b — {t| ∃ s∈ loans (t[loan_no] = S[loan_no] ^ [amount] > 20000}  
   explanation: Loans (br_name, loan_no, amount)
   For the query "find the loan number for each loan of an amount greater than 20000".  
   We have to check for each loan to find a loan amount which is greater than 20,000.  
   Clearly (b) [t|∃ s∈e loans (t [loan_no.] = S[loan_no.] ^[amount] > 20000)

19. **Let r and s be two relations over the relation schemas R and S respectively, and let A be an attribute in R. Then the relational algebra expression σA=a (r ⋈ s) is always equal to** *[nipu bhai mcq 357]*  
   (a) σA=a (r)  
   (b) r  
   (c) σA=a (r) ⋈ s  
   (d) None of these

   answer: c — σA=a (r) ⋈ s

20. **Which of the following is wrong?** *[nipu bhai mcq 357]*  
   (a) πl₁ l₂ (E₁ ⋈θ E₂) = (πl₁ (E₁)) ⋈θ (πl₁ (E₂))  
   (b) σp(E₁ − E₂) = σp(E₁) − E₂  
   (c) σθ1 ^ θ2(E) = σθ1 (σθ2 (E))  
   (d) E₁ ⋈ E₂ = E₂ ⋈θ E₁

   answer: d — E₁ ⋈ E₂ = E₂ ⋈θ E₁  
   explanation: E₁ ⋈ E₂ = E ⋈θ E₁ is not equivalent because θ join is not cumulative hence the entries in E₁ ⋈θ E₂ and E₂ ⋈θ E₁ may not be same.

21. **Join Selectivity of a relation R in a natural join with a relation S is the ------** *[nipu bhai mcq 358]*  
   (a) Ratio of the distinct attribute values for attribute A participating in the join to the total number of distinct attributes for the same attribute in R  
   (b) Ratio of the non-distinct attribute values for attribute A participating in the join to the total number of distinct values for the same. attribute in R  
   (c) Ratio of the distinct attribute values for attribute A participating in the join to the total number of non-distinct values for the same attribute in R.  
   (d) None of the above

   answer: a — Ratio of the distinct attribute values for attribute A participating in the join to the total number of distinct attributes for the same attribute in R

22. **Information about a collection of students is given by the relation studinfo (studId, name, sex). The relation enroll (studid, CourseId) gives which student has enrolled for (or taken) what course(s). Assume that every course is taken by at least one male and at least one female student. What does the following relational algebra expression represent?** *[nipu bhai mcq 358]*  
   πcourseid ((πstudid(σsex="female" (studinfo)) × πcourseid (enroll))− enroll)

   (a) Courses in which all the female students are enrolled  
   (b) Courses in which a proper subset of female students are enrolled  
   (c) Courses in which only male students are enrolled  
   (d) None of the above

   answer: b — Courses in which a proper subset of female students are enrolled

23. **Select the relational expression which could possibly return the following result:** *[nipu bhai mcq 358]*  
   ![Result table with attributes a and c: rows (1, 2) and (2, 3)](images/database-p358-q140-relational-result-table.jpg)

   (a) Πa, c (σa=cR)  
   (b) Πa\<c (Πa, cR)  
   (c) Πa<2R  
   (d) σa\<c (Πa, c R)

   answer: d — σa\<c (Πa, c R)  
   explanation: As we can see clearly both entries of (a < c). Also for selecting the entries we have to project on R.

### Off-topic / Misplaced (Networking/Hardware) (1)

1. **Which one is TRUE for RFID?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)]*  
   A) Uses electromagnetic signal  
   B) Uses laser beam  
   C) Uses optical signal  
   D) Uses infrared

   answer: A — Uses electromagnetic signal  
   explanation: RFID tags and readers communicate over radio frequency electromagnetic waves, not light.

## Transaction Management & ACID (23)

### ACID Properties & Transaction Control (22)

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

3. **A transaction completes its execution is said to be-** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*  
   a) Committed  
   b) Aborted  
   c) Rolled back  
   d) Successful

   answer: a — Committed  
   explanation: A transaction that finishes all its operations successfully enters the committed state and its changes become permanent.

4. **What is the D in ACID property in database?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Durability

   answer: Durability  
   explanation: Durability guarantees that once a transaction commits, its changes survive crashes and power loss.

5. **Which one of the following commands is used to restore the database to the last committed state?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Save point  
   b) Rollback  
   c) Commit  
   d) None of the

   answer: b — Rollback  
   explanation: ROLLBACK undoes everything done since the last COMMIT, returning the database to that committed state.

6. **Which one is not Database Transaction property?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) Atomicity  
   b) Consistency  
   c) Durability  
   d) Quality

   answer: d — Quality  
   explanation: The transaction properties are Atomicity, Consistency, Isolation and Durability; quality is not among them.

7. **Which one of the following is a failure to a system?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Boot crash  
   b) Read failure  
   c) Transaction failure  
   d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: A boot crash, a read failure and a transaction failure are all system failures the recovery manager must handle.

8. **How can your rollback a committed transaction in any DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) Using SQL rollback commands  
   b) Restoring the data from backups  
   c) Run the transaction again in Reverse order  
   d) All of the Above

   answer: b — Restoring the data from backups  
   explanation: A commit is final and cannot be rolled back, so the only way back is to restore from a backup and replay the logs.

9. **The packaged procedure that makes data in form permanent in the Database is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) Post  
   b) Post form  
   c) Commit form  
   d) None of the above

   answer: c — Commit form  
   explanation: COMMIT_FORM writes the changes held in the form's buffer permanently into the database.

10. **ROLLBACK command is used to undo the changes made by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) DDL commands  
   b) TCL commands  
   c) DML Commands  
   d) Commit command

   answer: c — DML Commands  
   explanation: ROLLBACK undoes uncommitted INSERT, UPDATE and DELETE work; DDL statements auto-commit and cannot be rolled back.

11. **Why is set transaction used in an oracle DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) For placing a name on a transaction  
   b) For committing a transaction  
   c) For locking a transaction  
   d) To setup transaction user parameters.

   answer: d — To setup transaction user parameters  
   explanation: SET TRANSACTION configures the transaction before it begins — its isolation level, read-only or read-write mode and rollback segment.

12. **After a transaction completes successfully, the changes it has made to the database persist, even if there are system failures. This property of transaction is known as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

   answer: d — Durability  
   explanation: Durability is the guarantee that committed changes survive any later system failure.

13. **It is a necessary requirement that the transaction is guaranteed to complete or the transaction is never started, so that an inconsistent state would not be visible except during the execution of the transaction. Such a property of transaction is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 154 (ET: DU)]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

   answer: a — Atomicity  
   explanation: Atomicity makes a transaction all-or-nothing, so no partial, inconsistent state is ever left behind.

14. **TCL stands for:** *[nipu bhai mcq 346]*  
   (a) Transaction control language  
   (b) Transaction command languages  
   (c) Transaction connect languages  
   (d) None of the Mentioned

   answer: a — Transaction control language

15. **A transaction completes its execution is said to be** *[nipu bhai mcq 346]*  
   (a) Committed  
   (b) Aborted  
   (c) Rolled back  
   (d) Failed

   answer: a — Committed  
   explanation: A transaction the completer's its execution is said to be Committed.

16. **Which one is NOT an ACID property?** *[49th special BCS nipu bhai mcq 361]*  
   (a) Authenticity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Authenticity

17. **A ______ consists of a sequence of query for insert and update statements.** *[nipu bhai mcq 361]*  
   (a) Transaction  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: a — Transaction  
   explanation: A transaction is a sequence of operation executed as a single logical unit.

18. **Which of the following makes the transaction permanent in the database?** *[nipu bhai mcq 361]*  
   (a) View  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: b — Commit  
   explanation: Commit work commits the current transaction.

19. **The “all-or-none” property is commonly referred to as ________** *[nipu bhai mcq 361]*  
   (a) Isolation  
   (b) Durability  
   (c) Atomicity  
   (d) None of the mentioned

   answer: c — Atomicity

20. **Which of the following schemes are used for ensuring atomicity?** *[nipu bhai mcq 362]*  
   (a) Log with deferred modification  
   (b) Log with immediate modification  
   (c) Shadow paging  
   (d) All of the above

   answer: d — All of the above  
   explanation: The following schemes ensure atomicity:
   - Log with deferred and immediate modification.  
   - Shadow paging.

21. **Which of the following cannot be restarted?** *[nipu bhai mcq 362]*  
   (a) Transaction aborted due to software error.  
   (b) Transaction aborted due to hardware error  
   (c) Transaction not aborted due to hardware or software error but aborted due to internal logic.  
   (d) Observable external writes.

   answer: d — Observable external writes.

22. **A transaction completes its execution is said to be** *[NPCBL-Software-23 nipu bhai mcq 366]*  
   (a) Committed  
   (b) Aborted  
   (c) Rolled back  
   (d) Successful

   answer: a — Committed

### Off-topic / Misplaced (SQL Clause) (1)

1. **Which SQL keyword is used to sort the result set?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. ORDER  
   b. SORT  
   c. ORDER BY  
   d. SORT BY

   answer: c — ORDER BY  
   explanation: ORDER BY sorts the rows of the result set, ascending by default.

## Data Warehousing & Data Mining (10)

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

7. **A star schema has what type of relationship between a dimension and fact table?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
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

9. **Dark data represents ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) Unused data  
   B) Harmful data  
   C) Highlighted data  
   D) Important data

   answer: A — Unused data  
   explanation: Dark data is information an organisation collects and stores but never analyses or uses.

10. **Finding valuable patterns from the data in a database is known as** *[SO(IT)- 2021 nipu bhai mcq 366]*  
   (a) Data Visualization  
   (b) Data Mining  
   (c) Data Analytics  
   (d) All of the above

   answer: b — Data Mining

## SQL Joins (10)

1. **What type of join in needed when you wish to include rows that do not have matching values?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) Equal join  
   b) Natural join  
   c) Outer join  
   d) Inner join

   answer: c — Outer join  
   explanation: An outer join keeps unmatched rows from one or both tables and fills the missing side with NULLs; an inner join drops them.

2. **Which type of JOIN operation in SQL command is used to returns that do not have matching values?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Natural Join  
   b) EQUI Join  
   c) Outer Join  
   d) All of the above

   answer: c — Outer Join  
   explanation: LEFT, RIGHT and FULL OUTER JOIN all return rows that have no match on the other side, padded with NULLs.

3. **How many join types in join condition:** *[nipu bhai mcq 352]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  
   explanation: inner join, left join, right join, full join, equijoin.

4. **Which join refers to join records from the write table that have no matching key in the left table are include in the result set?** *[nipu bhai mcq 352]*  
   (a) Left outer join  
   (b) Right outer join  
   (c) Full outer join  
   (d) Half outer join

   answer: b — Right outer join  
   explanation: A right outer join will return all the rows that an inner join returns plus one row for each of the other rows in the second table that did not have a match in the first table. It is the same as a left outer join with the tables specified in the opposite order.

5. **Which SQL JOIN type returns all rows from both tables, joining records where available?** *[nipu bhai mcq 352]*  
   (a) INNER JOIN  
   (b) LEFT JOIN  
   (c) RIGHT JOIN  
   (d) FULL JOIN

   answer: d — FULL JOIN  
   explanation: The FULL JOIN returns all rows from both tables, joining records where available and filling in NULLs for missing matches.

6. **Which JOIN includes all records from both tables, filling NULLs where there are no matches?** *[nipu bhai mcq 352]*  
   (a) INNER JOIN  
   (b) CROSS JOIN  
   (c) FULL OUTER JOIN  
   (d) SELF JOIN

   answer: c — FULL OUTER JOIN  
   explanation: FULL OUTER JOIN returns all rows from both tables with NULLs where no match exists.

7. **What does a CROSS JOIN do?** *[nipu bhai mcq 352]*  
   (a) Matches only the common records  
   (b) Returns Cartesian product of two tables  
   (c) Returns only distinct records  
   (d) Works only on primary keys

   answer: b — Returns Cartesian product of two tables  
   explanation: CROSS JOIN multiplies all rows from one table with all rows of another.

8. **Natural join is based on** *[nipu bhai mcq 356]*  
   (a) Primary key only  
   (b) Foreign key only  
   (c) All common attributes  
   (d) No condition

   answer: c — All common attributes

9. **Which of the following statements correctly explains the function of SQL's JOIN clause?** *[SO-IT-25 (22 based) nipu bhai mcq 365]*  
   (a) It combines rows from two or more tables based on related columns  
   (b) It groups records with identical values in specified columns  
   (c) It retrieves only records that satisfy a given condition  
   (d) It deletes redundant rows from a result set

   answer: a — It combines rows from two or more tables based on related columns

10. **What type of join is needed when you wish to include rows that do not have matching values?** *[NPCBL-Software-23 nipu bhai mcq 366]*  
   (a) Equal join  
   (b) Natural join  
   (c) Outer join  
   (d) Inner join

   answer: c — Outer join

## PL/SQL & Triggers (8)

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

8. **A trigger is** *[nipu bhai mcq 361]*  
   (a) A statement that enables to start any DBMS  
   (b) A statement that is executed by the user when debugging an application program.  
   (c) A condition the system tests for the validity of the database user.  
   (d) A statement that is executed automatically, by the system as a side effect of a modification to the database.

   answer: d — A statement that is executed automatically, by the system as a side effect of a modification to the database.  
   explanation: A trigger is actually a procedural code that is automatically executed in response to certain events on a particular table or view in a database.

## Concurrency Control & Locking (8)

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

6. **The concept of locking can be used to solve the problem of** *[nipu bhai mcq 361]*  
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

7. **What are the potential problems when a DBMS executes multiple transactions concurrently?** *[nipu bhai mcq 361]*  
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

8. **Assume transaction A holds a shared lock R transaction B also requests for a shared lock R, it will** *[nipu bhai mcq 362]*  
   (a) Result in a deadlock situation  
   (b) Immediately be granted  
   (c) Immediately be rejected  
   (d) Be granted as soon as it is released by A

   answer: b — Immediately be granted  
   explanation: Since transaction A holds only a shared lock on R, any number of transactions can read the data from the requested item using shared locking Hence B's request will be granted immediately, option (b) is correct.

## Database Fundamentals & SQL (7)

### SQL Query Writing Tasks (5)

1. **(b) Consider the following tables: Customer(customerID, name), Accounts(accountID, customerID), Orders (orderID, accountID, orderAmount). Write an SQL query to display customerID, name, and total order amount of all customers whose total order amount is greater than 5000.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 232]]*

   answer: SELECT c.customerID, c.name, SUM(o.orderAmount) AS total FROM Customer c JOIN Accounts a ON c.customerID = a.customerID JOIN Orders o ON a.accountID = o.accountID GROUP BY c.customerID, c.name HAVING SUM(o.orderAmount) > 5000;  
   explanation: The two joins link a customer to their accounts and those accounts to their orders, GROUP BY collapses each customer to one row, and HAVING filters on the aggregate because WHERE cannot.

2. **See the following relation and answer the following question. Servers (ID, DaysRunning, OsName, RamCapacity);** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 400-401]]*  
   a) Create table name Servers with attributes ID, DaysRunning, OsName, RamCapacity.  
   b) Write SQL query to update the server to Unix where the RamCapacity than 16GB.  
   c) Write SQL query to select the OSName for which Servers are running more than 365 days.

   answer: a) CREATE TABLE Servers (ID INT PRIMARY KEY, DaysRunning INT, OsName VARCHAR(50), RamCapacity INT); b) UPDATE Servers SET OsName = 'Unix' WHERE RamCapacity > 16; c) SELECT OsName FROM Servers WHERE DaysRunning > 365;  
   explanation: CREATE defines the structure, UPDATE ... WHERE changes only the matching rows, and SELECT ... WHERE returns the OS names of long-running servers.

3. **Write the following queries** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 441]]*  
   (a) Write an SQL query to show the top 10 highest marks from the Result table.  
   (b) Write an SQL query to show the number of male and female students who passed, individually.  
   (c) Write an SQL query to show the absent students in the Result table.

   answer: (a) SELECT * FROM Result ORDER BY marks DESC LIMIT 10; (b) SELECT gender, COUNT(*) FROM Result WHERE status='Pass' GROUP BY gender; (c) SELECT * FROM Result WHERE status='Absent';  
   explanation: ORDER BY ... DESC with LIMIT takes the top rows, GROUP BY gender counts each group separately, and a simple WHERE filter lists the absentees.

4. **b) MySql এর সাথে Database Connection করার জন্য PHP তে কোড লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*

   answer: $conn = new mysqli("localhost", "user", "password", "dbname"); if ($conn->connect_error) { die("Connection failed: " . $conn->connect_error); }  
   explanation: The mysqli object opens the connection and connect_error reports failure; PDO is the alternative — new PDO("mysql:host=localhost;dbname=db", $user, $pass).

5. **একটি ডাটাবেসে Employee টেবিল থেকে ঐ সমস্ত Employee খুঁজে বের করার SQL Command লিখুন যাদের নামের শুরুতে A এবং শেষে Y রয়েছে?** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 476]]*

   answer: SELECT * FROM Employee WHERE name LIKE 'A%Y';  
   explanation: The pattern anchors A at the start, allows any characters in between with %, and requires Y at the end.

### Off-topic / Misplaced (Keys & Normalization Concepts) (2)

1. **Which of the following is a primary key property in DBMS? [ DBMS-এ প্রাইমারি কী (Primary Key)-এর বৈশিষ্ট্য কী? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 350]]*  
   (a) Can have duplicate values  
   (b) Can be NULL  
   (c) Must be unique  
   (d) Can store multiple values

   answer: c — Must be unique  
   explanation: A primary key uniquely identifies each row, so it can never repeat and can never be NULL.

2. **Which one is in case of normalization—[ নরম্যালাইজেশন (Normalization)-এর ক্ষেত্রে কোনটি সঠিক— ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases duplicates

   answer: b — Normalization reduces duplicates  
   explanation: Splitting data into related tables stores each fact once, cutting redundancy and the anomalies it causes.

## Indexing & Query Optimization (7)

1. **Which one make data access from a database faster?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [BB AD(ICT)-25 nipu bhai mcq 340], [BB AD(ICT)-25 nipu bhai mcq 364]*  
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

2. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*  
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

6. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*  
   a) Heap file organization  
   b) Sequential file organization  
   c) Hashing file organization  
   d) Clustering file organization

   answer: d — Clustering file organization  
   explanation: Clustering places related records from different relations in the same block, cutting the disk reads a join needs.

7. **What is the role of an index in a database?** *[49th special BCS nipu bhai mcq 365]*  
   (a) To store large binary objects  
   (b) To store data integrity constraints  
   (c) To boost the speed of data retrieval operations  
   (d) To group the related table together

   answer: c — To boost the speed of data retrieval operations

## Database Connectivity (JDBC/ODBC) (5)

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
