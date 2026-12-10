<!-- TOC START -->
**Table of Contents** — 13 subtopics · 169 questions

MCQ **previous-year questions** for **Database**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [SQL Commands & Queries (52)](#sql-commands--queries-52)
- [DBMS Concepts & Architecture (22)](#dbms-concepts--architecture-22)
- [Normalization (19)](#normalization-19)
- [Transaction Management & ACID (18)](#transaction-management--acid-18)
- [ER Diagram & Data Modeling (15)](#er-diagram--data-modeling-15)
- [Keys in DBMS (13)](#keys-in-dbms-13)
- [Indexing & Query Optimization (8)](#indexing--query-optimization-8)
- [Relational Model & Terminology (7)](#relational-model--terminology-7)
- [PL/SQL & Triggers (5)](#plsql--triggers-5)
- [SQL Joins (3)](#sql-joins-3)
- [Concurrency Control & Locking (3)](#concurrency-control--locking-3)
- [Data Warehousing & Data Mining (2)](#data-warehousing--data-mining-2)
- [Database Connectivity (JDBC/ODBC) (2)](#database-connectivity-jdbcodbc-2)

<!-- TOC END -->

---

## SQL Commands & Queries (52)

1. **To divide a class C network into a maximum of 14 subnets- each capable of having up to 14 hosts. The subnet mask used should be ------------** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) 255.255.255.240  
   (b) 255.255.255.192  
   (c) 255.255.255.78  
   (d) 255.255.255.0

   answer: a — 255.255.255.240  
   explanation: 14 subnets and 14 hosts each need 4 subnet bits and 4 host bits in the last octet: 2^4 - 2 = 14 either way. Four borrowed bits give the mask 255.255.255.240.

2. **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask use should be** *[Sonali Bank Ltd. Assistant Engineer 2016 nipu bhai mcq 486]*  
   (a) 255.255.255.0  
   (b) 255.255.255.192  
   (c) 255.255.255.78  
   (d) 255.255.255.240

   answer: d — 255.255.255.240  
   explanation: 14 subnets and 14 hosts each need 4 subnet bits and 4 host bits in the last octet, since 2^4 - 2 = 14 both ways. Borrowing 4 bits gives 255.255.255.240.

3. **Which SQL command retrieves data from a database?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) UPDATE  
   (b) DELETE  
   (c) SELECT  
   (d) INSERT

   answer: c — SELECT  
   explanation: SELECT: Retrieves data from a database. UPDATE: Modifies existing records in a table. DELETE: Removes records from a table. INSERT: Adds new records to a table.

4. **Which SQL clause filters grouped results based on an aggregate condition?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) WHERE  
   (b) ORDER BY  
   (c) HAVING  
   (d) DISTINCT

   answer: c — HAVING  
   explanation: HAVING: Filters grouped results based on aggregate conditions. WHERE: Filters individual rows before grouping. ORDER BY: Sorts query results in ascending or descending order. DISTINCT: Removes duplicate records from query results.

5. **Which SQL statement removes all rows from a table while retaining the table structure?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) DROP TABLE  
   (b) TRUNCATE TABLE  
   (c) ALTER TABLE  
   (d) CREATE TABLE

   answer: b — TRUNCATE TABLE  
   explanation: TRUNCATE TABLE: Removes all rows but retains the table structure. DROP TABLE: Deletes the entire table, including its structure. ALTER TABLE: Modifies the table structure. CREATE TABLE: Creates a new table.

6. **Which SQL join returns only rows that satisfy the join condition in** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) LEFT JOIN  
   (b) RIGHT JOIN  
   (c) FULL OUTER JOIN  
   (d) INNER JOIN

   answer: d — INNER JOIN  
   explanation: INER JOIN = Matching rows only. LEFT JOIN = All left rows. RIGHT JOIN = All right rows. FULL JOIN = All rows from both tables.

7. **If you want to sort the results of a student list query based on their GPA from highest to lowest, which clause would you append?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) GROUP BY GPA ASC  
   (b) ORDER BY GPA DESC  
   (c) SORT BY GPA  
   (d) HAVING GPA HIGHEST

   answer: b — ORDER BY GPA DESC  
   explanation: In SQL, the ORDER BY clause is used to sort the result set, and the DESC keyword specifies that the sorting should be in descending order (from highest to lowest).

8. **Which SQL command is used to retrieve data from a database?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) INSERT  
   (b) UPDATE  
   (c) SELECT  
   (d) DELETE

   answer: c — SELECT  
   explanation: The SELECT statement is used in SQL to retrieve or fetch data from one or more database tables. Example: SELECT \\\* FROM Student;

9. **Which SQL clause is used to filter rows (records) in a query?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) SELECT  
   (b) WHERE  
   (c) ORDER BY  
   (d) GROUP BY

   answer: b — WHERE  
   explanation: The WHERE \*\*clause\*\* is used to filter individual rows (records) in a SQL query. It extracts only the records that fulfill a specified condition.

10. **Which symbol is used as a wildcard in SQL LIKE operator?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) #  
   (b) %  
   (c) &  
   (d) @

   answer: b — %  
   explanation: % (percent) – Matches zero or more characters. \*\*Example:\*\* SELECT \\\* FROM student WHERE name LIKE ‘A%’;

11. **Which SQL command is used to give user permission to access a table?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) GRANT  
   (b) REVOKE  
   (c) COMMIT  
   (d) CREATE

   answer: a — GRANT  
   explanation: GRANT used to give privileges/permissions to a user (like SELECT, INSERT, UPDATE etc) on a database object (table, view). \*\*Example:\*\* GRANT SELECT ON student TO Table1;

12. **What is the best method to protect passwords when storing them in a database?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) Store passwords as plain text  
   (b) Store passwords using encryption only  
   (c) Store passwords using salted hashing  
   (d) Store passwords in a text file

   answer: c — Store passwords using salted hashing  
   explanation: The best method to protect passwords in a database is salted hashing using a slow, secure hashing algorithm. A salt is added to the hashing process to force their uniqueness, increase their complexity without increasing user requirements, and mitigate password attacks like hash tables.

13. **Which one of the following is not a command/keyword in SQL?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) REMOVE  
   (b) ORDER BY  
   (c) SELECT  
   (d) WHERE

   answer: a — REMOVE  
   explanation: \*\*REMOVE\*\* → Not an SQL command SQL uses \*\*DELETE\*\* to remove records, not \*\*REMOVE.\*\*

14. **Which concept ensures that a sender cannot deny having sent a message?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Non-repudiation  
   (d) Availability

   answer: c — Non-repudiation  
   explanation: \*\*Confidentiality:\*\* Ensures data is accessible only to authorized users. Integrity: Ensures data is not altered during transmission. \*\*Non-repudiation (Correct):\*\* Ensures sender cannot deny sending the message. Availability: Ensures systems and data are accessible when needed.

15. **After groups have been established, SQL applies predicates in the clause, allowing aggregate functions to be used.** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) Having  
   (b) Where  
   (c) With  
   (d) Select

   answer: a — Having  
   explanation: In SQL, the HAVING clause is used to apply conditions to groups of data after the GROUP BY clause. It allows the use of aggregate functions such as SUM, COUNT, AVG, MAX and MIN to filter grouped results. See the following table find the department where average salary more then 45000. | Department | Salary | |---|---| | IT | 50000 | | IT | 60000 | | HR | 40000 | | HR | 45000 | \*\*SQL:\*\* ```sql SELECT Department, AVG(Salary) FROM Employee GROUP BY Department HAVING AVG(Salary) > 45000; ``` \*\*Result:\*\* IT

16. **Which command is used to remove a table?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) DELETE  
   (b) DROP  
   (c) REMOVE  
   (d) Truncate

   answer: b — DROP  
   explanation: DROP command is used to completely remove a table from the database. Truncate Removes all rows but keeps the table structure

17. **Which clause is executed first in an SQL query?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) WHERE  
   (b) SELECT  
   (c) FROM  
   (d) ORDER BY

   answer: c — FROM  
   explanation: The **FROM clause is always executed first** to pull the source table(s) into memory. The logical order is FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY, so SELECT and ORDER BY run near the end and WHERE can only filter rows after FROM has supplied them.

18. **Which of the following is a DML (Data Manipulation Language) command?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) CREATE  
   (b) DELETE  
   (c) DROP  
   (d) ALTER

   answer: b — DELETE  
   explanation: DML (Data Manipulation Language) is the part of SQL that changes the data inside tables. Examples: SELECT, INSERT, UPDATE, **DELETE**. CREATE, DROP and ALTER change the structure of tables, so they are DDL commands.

19. **Which of the following is a command of Data Definition Language (DDL)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) SELECT  
   (b) INSERT  
   (c) UPDATE  
   (d) CREATE

   answer: d — CREATE  
   explanation: DDL commands define or change the structure of database objects: **CREATE**, ALTER, DROP, TRUNCATE and RENAME. SELECT, INSERT and UPDATE work on the data inside tables, so they are DML commands.

20. **Which statements are used to create the database structure?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) DML  
   (b) DDL  
   (c) BNF  
   (d) None of these

   answer: b — DDL  
   explanation:

   - **DDL (Data Definition Language)** defines the structure of the database, e.g. `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`.
   - **DML (Data Manipulation Language)** works on the data itself, e.g. `INSERT`, `UPDATE`, `DELETE`.
   - BNF (Backus-Naur Form) is a notation for describing grammars, not a database language.

21. **Which of the following is not a DDL statement?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) CREATE  
   (b) ALTER  
   (c) DROP  
   (d) SELECT

   answer: d — SELECT  
   explanation: `CREATE`, `ALTER` and `DROP` change the structure of database objects, so they are DDL statements. `SELECT` only reads data, so it is a DML (some books say DQL) statement, not DDL.

22. **Which clause is required in an SQL query for getting information from a database?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Update  
   (b) Select  
   (c) Create  
   (d) Isolation

   answer: b — Select  
   explanation: The SQL `SELECT` statement retrieves data from a database. It names the columns to fetch and the table to fetch them from. Examples:

   ```sql
   SELECT first_name, last_name FROM employees;
   SELECT * FROM employees;
   SELECT * FROM employees WHERE department = 'Sales';
   SELECT * FROM employees ORDER BY first_name ASC;
   ```

   `UPDATE` changes data, `CREATE` builds objects, and Isolation is an ACID property, not an SQL clause.

23. **CREATE TABLE employee (name VARCHAR, id INTEGER). What type of statement is this?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

   answer: b — DDL  
   explanation: `CREATE TABLE` defines the structure (schema) of a table, so it is a **DDL** (Data Definition Language) statement, like `ALTER` and `DROP`. DML statements (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) work on the data inside tables, not on their structure.

24. **Which one of the following sorts rows in SQL?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) SORT BY  
   (b) ALIGN BY  
   (c) ORDER BY  
   (d) GROUP BY

   answer: c — ORDER BY  
   explanation: `ORDER BY` sorts the result rows in ascending (`ASC`, default) or descending (`DESC`) order. `GROUP BY` groups rows for aggregate functions, and `SORT BY` / `ALIGN BY` are not standard SQL clauses.

25. **Table programmer has 10 records. It has a non-NULL SALARY column which is also unique. What will be the output of the following SQL statement?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*
   ```sql
   SELECT COUNT(*) FROM programmer
   WHERE SALARY > ALL (SELECT SALARY FROM programmer);
   ```

   (a) 0  
   (b) 5  
   (c) 9  
   (d) 10

   answer: a — 0  
   explanation: The sub-query returns all 10 salaries. `SALARY > ALL (...)` is true only for a salary that is greater than **every** salary in the table, including itself. No value is greater than itself, so not even the maximum salary qualifies.

   Therefore no row satisfies the condition, and `COUNT(*)` returns **0**.

26. **The following table (DeliveryRecord) shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 948]*
   | Product ID | Delivery Date | Quantity |
   |---|---|---|
   | F101 | 2021-03-17 | 3 |
   | H201 | 2021-03-17 | 2 |
   | F101 | 2021-03-16 | 1 |
   | H201 | 2021-03-16 | 2 |

   (a) `SELECT AVG(Quantity) FROM DeliveryRecord WHERE ProductNo = 'F101'`  
   (b) `SELECT COUNT(*) FROM DeliveryRecord`  
   (c) `SELECT MAX(Quantity) FROM DeliveryRecord`  
   (d) `SELECT SUM(Quantity) FROM DeliveryRecord WHERE date = '2021-03-16'`

   answer: b — `SELECT COUNT(*) FROM DeliveryRecord`  
   explanation: Work out each query on the table:

   - (a) Average quantity of F101 = (3 + 1) / 2 = **2**
   - (b) COUNT(*) counts all rows = **4**
   - (c) Maximum quantity = **3**
   - (d) Sum of quantities on 2021-03-16 = 1 + 2 = **3**

   The largest value is 4, from option (b).

27. **What will be the output of the following SQL query?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 928]*
   ```sql
   SELECT ROUND(232.420, -2) AS RoundValue;
   ```

   (a) 240  
   (b) 200  
   (c) 233  
   (d) Syntax error

   answer: b — 200  
   explanation: `ROUND(number, decimals)` rounds a number to the given number of decimal places. A **negative** value for `decimals` rounds to the **left** of the decimal point: -1 rounds to tens, -2 rounds to hundreds.

   So `ROUND(232.420, -2)` rounds 232.420 to the nearest hundred. The tens digit is 3 (less than 5), so it rounds down to **200**. 240 would be rounding to tens upward, and 233 would be rounding to 0 decimals upward, both wrong.

   More examples (SQL Server, where an optional third argument other than 0 truncates instead of rounding):

   ```sql
   SELECT ROUND(12.3456, 2);     -- 12.3500
   SELECT ROUND(12.3456, 2, 1);  -- 12.3400 (truncated)
   SELECT ROUND(123.467, 0);     -- 123.000
   SELECT ROUND(-23.456, 2, 1);  -- -23.450 (truncated)
   ```

28. **What is the maximum length of the VARCHAR data type in a database (MySQL)?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*  
   (a) 35000  
   (b) 100  
   (c) 65535  
   (d) 255

   answer: c — 65535  
   explanation: A VARCHAR (variable character) column stores text of varying length. In MySQL the maximum is **65,535 bytes**, because that is the maximum row size.

   - With a 1-byte character set (e.g. latin1/ASCII) that allows up to 65,535 characters.
   - With utf8 (3 bytes per character) it drops to about 21,844 characters.

   The whole row (all columns together) must also stay within 65,535 bytes. 255 was the limit only in very old MySQL versions (before 5.0.3).

29. **Which statement is wrong about SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*  
   (a) Non procedural language  
   (b) Input can be several tables  
   (c) Output is always a single table  
   (d) Output can be multiple tables

   answer: d — Output can be multiple tables  
   explanation: SQL is a non-procedural (declarative) language: you say *what* data you want, not *how* to get it. A query can take input from several tables (e.g. with a join), but the result of one query is always a single table (relation). So ‘Output can be multiple tables’ is the wrong statement.

30. **In a table, an attribute named interest is defined as `interest numeric(2,1)`. Which one is the correct format for the interest column?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956]*  
   (a) 65.2  
   (b) 7.2  
   (c) 19.02  
   (d) 1.03

   answer: b — 7.2  
   explanation: The syntax is `NUMERIC(precision, scale)`:

   - **precision** = total number of digits (before + after the decimal point);
   - **scale** = number of digits after the decimal point.

   So `numeric(2,1)` allows 2 digits in total with exactly 1 after the point, i.e. one digit before the point: values like `7.2`.

   - 65.2 has 3 digits (precision 3) - too many.
   - 19.02 has 4 digits with scale 2 - too many.
   - 1.03 has scale 2 - too many decimal digits.

   For example, the number 1234.567 has precision 7 and scale 3.

31. **We can create a "view" of a relation using the `CREATE VIEW view_name` command in SQL. Analyze the following information about views and find which option is correct.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956]*  
   (a) View is not visible to user  
   (b) It is not a virtual table  
   (c) It is not a part of the logical model  
   (d) View cannot be updated

   answer: c — It is not a part of the logical model  
   explanation: A **view** is a *virtual table*: it stores no data of its own and is built from a query on the real tables each time it is used.

   - Views are made **visible to users** (that is their purpose), so (a) is wrong.
   - A view **is** a virtual table, so (b) is wrong.
   - Simple views (on one table, without aggregates, `DISTINCT`, `GROUP BY`, etc.) **can** be updated, so (d) is wrong.
   - A view is **not part of the logical (conceptual) model** of the database; it belongs to the external / view level of the schema. So (c) is correct.

32. **Which one is a data control language (DCL) command in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956]*  
   (a) insert  
   (b) create  
   (c) drop  
   (d) grant

   answer: d — grant  
   explanation: **DCL (Data Control Language)** commands deal with the rights, permissions and other controls of the database system:

   - **GRANT** - gives a user access privileges to the database.
   - **REVOKE** - takes back privileges given with GRANT.

   `INSERT` is a DML command, while `CREATE` and `DROP` are DDL commands.

33. **Look at the following "stuff" table. What should be the query to get output like "Riaz (CSE)" from the stuff table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958]*
   | stuff_name | stuff_dept | City |
   |---|---|---|
   | Riaz | CSE | Dhaka |
   | Toha | EEE | Rajshahi |

   (a) `select stuff_name || '(' || stuff_dept || ')' FROM stuff where city = 'Dhaka'`  
   (b) `select stuff_name '(' || stuff_dept || ')' FROM stuff where city = 'Dhaka'`  
   (c) `select stuff_name || '(' || stuff_dept ')' || FROM stuff where city = 'Dhaka'`  
   (d) `select stuff_name || '(' || stuff_dept || ')' FROM stuff where city = 'Rajshahi'`

   answer: a — `select stuff_name || '(' || stuff_dept || ')' FROM stuff where city = 'Dhaka'`  
   explanation: In standard SQL (Oracle, PostgreSQL) `||` is the **string concatenation** operator. Every piece being joined must be separated by `||`:

   `stuff_name || '(' || stuff_dept || ')'` → `Riaz(CSE)`

   Riaz lives in Dhaka, so the filter must be `city = 'Dhaka'`.

   - (b) is missing `||` after `stuff_name`.
   - (c) is missing `||` before `')'` and has a stray `||` before `FROM` - a syntax error.
   - (d) filters on Rajshahi, which returns Toha (EEE), not Riaz.

34. **What is the advantage of using CASE while doing the update operation?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   (a) No proper sequence is required to maintain  
   (b) It is much easier to write code with the CASE keyword  
   (c) Update with CASE provides significant time improvement  
   (d) None of the above

   answer: c — Update with CASE provides significant time improvement  
   explanation: With CASE, one UPDATE statement can set different values for different rows in a single pass over the table, instead of running many separate UPDATE statements. This gives a big **time improvement**.

   ```sql
   UPDATE employee
   SET salary = CASE
       WHEN grade = 'A' THEN salary * 1.10
       WHEN grade = 'B' THEN salary * 1.05
       ELSE salary
   END;
   ```

35. **USER150 and USER153 can do certain tasks, and USER151 and USER152 can do certain other tasks, as depicted in the picture. For this reason, two ______ have been created.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978]*
   ```text
     ( CREATE  )        ( SELECT    )        ( INSERT    )
     (  TABLE  )        ( ON Orders )        ( ON Orders )
           \            /           \            /
            \          /             \          /
           [ Account MGR ]          [ Inventory MGR ]
             /         \              /         \
            /           \____    ____/           \
           /                 \  /                 \
          /                   \/                   \
         /                    /\                    \
   [USER150]  [USER151]  [USER152]  [USER153]
   ```

   (a) Roles  
   (b) Privileges  
   (c) Functions  
   (d) Stored Procedures

   answer: a — Roles  
   explanation: A **role** is a named group of privileges. The DBA grants privileges (CREATE TABLE, SELECT ON Orders, INSERT ON Orders) to a role once, and then grants the role to every user who needs that set of tasks.

   In the picture, the privileges are collected into two roles, Account MGR and Inventory MGR, and each role is given to two users. The ovals are the privileges themselves; functions and stored procedures are program code, not permission groups.

36. **What is the maximum length of "varchar" in a database?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) 35000  
   (b) 100  
   (c) 65515  
   (d) 255

   answer: c — 65515  
   explanation: In MySQL (from version 5.0.3), a VARCHAR column can be up to 65,535 bytes, but that limit is shared with the rest of the row and a few bytes are used to store the length, so the usable maximum is a little less than 65,535. Among the options, 65515 is the intended answer. 255 was the old VARCHAR limit before MySQL 5.0.3.

37. **Which is the wrong statement about SQL?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) Non-procedural language  
   (b) Input can be several tables  
   (c) Output is always a single table  
   (d) Output can be multiple table

   answer: d — Output can be multiple table  
   explanation: The book marks (c), but (c) is actually a true statement.

   As Silberschatz explains, SQL is a non-procedural language; a query takes as input several tables (possibly only one) and always returns a single table as its result. So (a), (b) and (c) are correct, and the wrong statement is (d), "Output can be multiple table".

38. **In a table, an attribute interest is defined as follows: interest numeric(2, 1). Which one is the correct format for the interest column?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   (a) 65.2  
   (b) 7.2  
   (c) 19.02  
   (d) 1.03

   answer: b — 7.2  
   explanation: `numeric(p, d)` means p total digits, of which d are after the decimal point. numeric(2, 1) therefore allows 2 digits in total with 1 after the point, i.e. the form x.x. Only 7.2 fits; 65.2 has 3 digits, and 19.02 and 1.03 have 2 digits after the point.

39. **Which one is a Data Control Language (DCL) command in SQL?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   (a) Insert  
   (b) Create  
   (c) Drop  
   (d) Grant

   answer: d — Grant  
   explanation: SQL command groups:

   - DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME
   - DML: SELECT, INSERT, UPDATE, DELETE, MERGE
   - DCL: GRANT, REVOKE

   So GRANT is the DCL command.

40. **Consider the following "staff" table. What should be the query to get output like "Riaz(CSE)" from the staff table?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*
   | Staff_name | Staff_dep | city |
   |---|---|---|
   | Riaz | CSE | Dhaka |
   | Toha | EEE | Rajshahi |

   (a) select staff_name || '(' || staff_dep || ')' FROM staff where city = 'Dhaka'  
   (b) select staff_name '(' || staff_dep || ')' FROM staff where city = 'Dhaka'  
   (c) select staff_name || '(' || staff_dep ')' || FROM staff where city == 'Dhaka'  
   (d) select staff_name || '(' staff_dep || ')' FROM staff where city = 'Rajshahi'

   answer: a — select staff_name || '(' || staff_dep || ')' FROM staff where city = 'Dhaka'  
   explanation: `||` is the string concatenation operator. Option (a) joins staff_name, '(', staff_dep and ')' and keeps the row where city = 'Dhaka', which gives Riaz(CSE).

   - (b) is missing `||` after staff_name.
   - (c) is missing `||` before ')', has a stray `||` before FROM, and uses `==`, which is not SQL.
   - (d) picks Rajshahi (Toha's row) and is missing a `||`.

41. **Consider the following Employee table and the SQL query given. How many rows are returned by the SQL query?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 995]*
   | id | Date | Work_hour |
   |---|---|---|
   | 1 | 2020-10-18 | 8 |
   | 1 | 2020-10-17 | 8 |
   | 1 | 2020-10-16 | 9 |
   | 2 | 2020-10-18 | 7 |
   | 2 | 2020-10-16 | 8 |
   | 3 | 2020-10-16 | 6 |

   ```sql
   SELECT id, SUM(work_hour) FROM Employee WHERE work_hour > 6 GROUP BY id;
   ```

   (a) 3  
   (b) 4  
   (c) 2  
   (d) 0

   answer: c — 2  
   explanation: The `WHERE work_hour > 6` filter runs first: id 1 keeps 8, 8, 9; id 2 keeps 7, 8; id 3's only row (6) is removed. Then `GROUP BY id` makes one row per remaining id — id 1 (sum 25) and id 2 (sum 15). So **2 rows** are returned.

42. **The following table shows the delivery records of an online shop (table Delivery_Record). Which of the SQL statements results in the largest value?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 996]*
   | Product_ID | Date | Quantity |
   |---|---|---|
   | F101 | 2020-10-17 | 3 |
   | H201 | 2020-10-17 | 2 |
   | F101 | 2020-10-16 | 1 |
   | H201 | 2020-10-16 | 2 |

   (a) SELECT AVG(Quantity) FROM Delivery_Record WHERE Product_ID = 'F101'  
   (b) SELECT COUNT(*) FROM Delivery_Record  
   (c) SELECT MAX(Quantity) FROM Delivery_Record  
   (d) SELECT SUM(Quantity) FROM Delivery_Record WHERE Date = '2020-10-16'

   answer: b — SELECT COUNT(*) FROM Delivery_Record  
   explanation: Results of each query:

   - (a) AVG of F101 = (3 + 1) / 2 = 2
   - (b) COUNT(*) = **4** rows
   - (c) MAX(Quantity) = 3
   - (d) SUM on 2020-10-16 = 1 + 2 = 3

   So (b) gives the largest value.

43. **USER150 and USER153 can do certain tasks, and USER151 and USER152 can also do certain tasks, as depicted in the picture. For this reason, two ______ have been created.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*
   ```
   Privileges:  CREATE TABLE     SELECT ON Orders     INSERT ON Orders
                     \              /         \             /
   Roles:           [ Account MGR ]          [ Inventory MGR ]
                      /        \                /         \
   Users:        USER150    USER153         USER151     USER152
   ```

   (a) Roles  
   (b) Privileges  
   (c) Functions  
   (d) Stored Procedures

   answer: a — Roles  
   explanation: A **role** is a named group of privileges. The DBA grants privileges (such as `CREATE TABLE`, `SELECT ON Orders`, `INSERT ON Orders`) to a role like `Account MGR` or `Inventory MGR`, and then grants the role to users. Every user who has the role gets all its privileges at once. The two boxes in the picture, Account MGR and Inventory MGR, are therefore two **roles**; the items above them are the privileges.

44. **In SQL, the ______ command is used to recompile a view.** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) COMPILE VIEW  
   (b) DEFINE VIEW  
   (c) ALTER VIEW  
   (d) CREATE VIEW

   answer: c — ALTER VIEW  
   explanation: The **ALTER VIEW** command is used to modify a view; in Oracle, `ALTER VIEW view_name COMPILE;` explicitly recompiles a view. `CREATE VIEW` makes a new view, and `COMPILE VIEW` and `DEFINE VIEW` are not SQL commands.

45. **What type of statement is the following?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*
   ```sql
   CREATE TABLE employee (name varchar, id integer);
   ```

   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

   answer: b — DDL  
   explanation: `CREATE TABLE` defines the structure of a relation, so it is a **Data Definition Language (DDL)** statement. `CREATE`, `ALTER`, `DROP` and `TRUNCATE` are DDL. DML statements such as `INSERT`, `UPDATE` and `DELETE` change the data inside a table, not its structure.

46. **The ------- clause is used to list the attributes desired in the result of a query.** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   (a) Where  
   (b) Select  
   (c) From  
   (d) Distinct

   answer: b — Select  
   explanation: The **SELECT** clause lists the columns (attributes) to show in the result. `FROM` names the tables, `WHERE` filters rows, and `DISTINCT` only removes duplicate rows.

47. **In SQL, aggregate functions can be used in the select list or the ------- clause of a select statement or subquery. They cannot be used in a ------- clause.** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) Where, having  
   (b) Having, where  
   (c) Group by, having  
   (d) Group by, where

   answer: b — Having, where  
   explanation: Aggregate functions such as `SUM`, `COUNT` and `AVG` can appear in the `SELECT` list or in the **HAVING** clause, which filters groups after grouping. They cannot appear in the **WHERE** clause, because `WHERE` filters individual rows before any groups are formed. Example: `SELECT dept, AVG(salary) FROM emp GROUP BY dept HAVING AVG(salary) > 50000;`

48. **The result of an SQL SELECT statement is a:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   (a) Report  
   (b) Form  
   (c) File  
   (d) Table

   answer: d — Table  
   explanation: A `SELECT` statement returns a result set of zero or more rows with named columns from one or more tables or views. This result set is itself a **table** (a relation). SELECT is the most commonly used data query language (DQL) command.

49. **To remove duplicate rows from the result of an SQL SELECT statement, the ------- qualifier should be included.** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Only  
   (b) Distinct  
   (c) Unique  
   (d) Single

   answer: b — Distinct  
   explanation: `SELECT DISTINCT column FROM table;` returns each distinct row only once. `UNIQUE` is a constraint used when creating a table, not a SELECT qualifier.

50. **All of the following logical connectives are included in SQL except** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   (a) AND  
   (b) OR  
   (c) NOR  
   (d) NOT

   answer: c — NOR  
   explanation: SQL's logical operators are `AND`, `OR` and `NOT` (used in `WHERE` clauses). There is no `NOR` operator in SQL; you would have to write `NOT (a OR b)`.

51. **The SQL statement that queries or reads data from a table is** *[ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT  
   explanation: The SQL `SELECT` statement is used to read, search and retrieve data from a table, e.g. `SELECT * FROM students;`. `READ` and `QUERY` are not SQL commands.

52. **What is the full meaning of SQL?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   (a) Search and Query Language  
   (b) Simulation for Query Language  
   (c) Standard Query Language  
   (d) Structured Query Language

   answer: d — Structured Query Language  
   explanation: SQL stands for **Structured Query Language**. It is used to communicate with a database: to create tables, and to insert, update, delete and query data. According to ANSI, it is the standard language for relational database management systems.

## DBMS Concepts & Architecture (22)

1. **What does the DNS database contain?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 486]*  
   (a) Name server Records  
   (b) Hostname-to-address records  
   (c) Hostname Aliase  
   (d) All of these

   answer: d — All of these  
   explanation: A DNS database holds name server (NS) records, hostname-to-address (A) records and hostname aliases (CNAME), so all three are in it.

2. **If data is stored in a SQL database, which attack is possible to hack the data?** *[Senior Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Phishing Attack  
   (b) SQL Injection Attack  
   (c) DDoS Attack  
   (d) Man-in-the-Middle Attack

   answer: b — SQL Injection Attack  
   explanation: Data held in a SQL database is exposed to SQL injection, where crafted input changes the meaning of the query the application sends. Phishing, DDoS and MITM attack the user, the service and the channel instead.

3. **The most effective primary defense against SQL injection is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) Parameterized queries  
   (b) Longer passwords  
   (c) Longer session timeouts  
   (d) Disabling cookies

   answer: a — Parameterized queries  
   explanation: Parameterized queries → also called prepared statements are the most effective primary defense against SQL injection. It prevents user input from being interpreted as executable SQL code. Longer passwords → Improve password security. Longer session timeouts → Do not prevent SQL injection. Disabling cookies → Does not prevent SQL injection.

4. **Which attack redirects users to a fake website?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) Phishing  
   (b) Pharming  
   (c) Man-in-the-Middle (MitM)  
   (d) SQL Injection

   answer: b — Pharming  
   explanation: Pharming or DNS cache poisioning → A cyberattack that redirects a user's web traffic from a legitimate website to a fake, fraudulent website. Phishing is a type of Social Engineering Attack in which an attacker tricks people into revealing sensitive information, such as passwords, banking details, or login credentials, by using fake emails, SMS messages, or malicious links.

5. **Blockchain is best described as:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) A centralized database controlled by one organization  
   (b) A distributed and tamper-resistant digital ledger  
   (c) A computer virus  
   (d) A web browser technology

   answer: b — A distributed and tamper-resistant digital ledger  
   explanation: Blockchain is best described as a distributed and tamper-resistant digital ledger.

6. **Data —— is the ability to modify a schema definition in a level without affecting the next higher level.** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   (a) binding  
   (b) abstraction  
   (c) mapping  
   (d) independence

   answer: d — independence  
   explanation: Data independence is the ability to modify a schema definition in a level without affecting the next higher level. This DBMS concept ensures changes to physical storage or logical structure (such as adding/removing attributes) do not disrupt user applications or external views. \*\*Binding:\*\* Assigns values or types to variables. Abstraction: Hides unnecessary details. \*\*Mapping:\*\* Connects schemas at different levels. \*\*Independence (Correct):\*\* Modify schema without affecting higher levels.

7. **Which of the following effectively mitigates "Social Engineering" attacks?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) Installing a stronger firewall  
   (b) Regular security awareness training for employees  
   (c) Increasing the complexity of database passwords  
   (d) Upgrading the server RAM

   answer: b — Regular security awareness training for employees  
   explanation: Training mitigates social engineering. Social engineering meAns: Tricking people into giving information or doing something they shouldn't. The attacker attacks the person, not necessarily the computer. Regular security awareness training mitigates social engineering

8. **Data about data is called —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Data dictionary  
   (b) Data bank  
   (c) Meta Data  
   (d) Warehouse

   answer: c — Meta Data  
   explanation: **Metadata** is "data about data". It describes other data: its type, source, owner, structure, relationships and meaning, e.g. a table's column names and data types. A data dictionary is a repository that stores metadata, but the term for the data about data itself is metadata.

9. **Which level of abstraction specifies the data and the relationships between the data?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Logical level (conceptual/logical schema)**

   DBMS has three levels of abstraction:

   - **Physical level** – how the data is actually stored on disk.
   - **Logical level** – what data is stored and the relationships among the data (tables, attributes, keys).
   - **View level** – the part of the database that a particular user sees.

10. **In Oracle DBMS, the LGWR process is a** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

   answer: b — Background Process  
   explanation: LGWR is one of Oracle's **background processes**, which run automatically for the instance and are not tied to a user session.

   - **LGWR (Log Writer):** writes the redo log buffer to the online redo log files.
   - **SMON (System Monitor):** handles instance recovery and cleans up temporary segments.
   - **PMON (Process Monitor):** cleans up failed user processes and frees their locked resources.
   - **DBWn (Database Writer):** writes dirty buffers from the database buffer cache to the data files.
   - **ARCn (Archiver):** copies online redo log files to archive storage (only in ARCHIVELOG mode).

11. **Which one of the following is a NoSQL database?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 928]*  
   (a) MongoDB  
   (b) CasperDB  
   (c) ZBase  
   (d) All of the above

   answer: a — MongoDB  
   explanation: **MongoDB** is a NoSQL, document-based database. A NoSQL ("non-SQL" or non-relational) database stores and retrieves data in forms other than the tables used by relational databases.

   Types of NoSQL databases with examples:

   - **Key-value:** Memcached, Coherence, DynamoDB, Redis, Aerospike
   - **Graph-based:** Neo4j, Amazon Neptune
   - **Document-based:** MongoDB, CouchDB, Cloudant, OrientDB, BaseX
   - **Wide-column:** Cassandra, HBase

12. **The collection of information stored in the database at a particular moment is called -** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955]*  
   (a) Schema  
   (b) Instance  
   (c) Relation  
   (d) Record

   answer: b — Instance  
   explanation: **Database terms**

   - **Instance:** the collection of data stored in the database at a particular moment in time. It changes as data is added, updated or deleted.
   - **Schema:** the overall design or blueprint of the database. It stays mostly fixed over time.
   - **Relation:** a table in a relational database that organises data into rows and columns.
   - **Record:** a single row of data in a table, representing one item or entity.

   So the data at one particular moment is the **instance**.

13. **Flat file databases are most useful for ____** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 964]*  
   (a) Large scale users  
   (b) Banking  
   (c) Small group situation  
   (d) Chain stores

   answer: c — Small group situation  
   explanation: A **flat file database** (text database) stores all data in one plain table or text file, such as a CSV file or a single Excel sheet, with no relations between tables. It is simple and fine for **small groups** with little data, but it becomes slow and full of duplicate data for large users, banks or chain stores.

14. **Related records of different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975]*  
   (a) Heap file organization  
   (b) Sequential file organization  
   (c) Hashing file organization  
   (d) Clustering file organization

   answer: d — Clustering file organization  
   explanation: In clustering (multitable clustering) file organization, records of two or more related tables are stored in the same file block, usually grouped by the join key. The key attribute that links them is stored only once, so joins on that key become fast.

   Heap, sequential and hashing organizations store the records of only one relation in a file.

15. **The collection of information stored in the database at a particular moment is called-** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   (a) Schema  
   (b) Instance  
   (c) Relation  
   (d) Record

   answer: b — Instance  
   explanation: The collection of information stored in the database at a particular moment is called an **instance** (a snapshot of the data). The **schema** is the overall design of the database, which changes rarely.

16. **We can create a "View" of a relation using the CREATE VIEW command in SQL. Analyze the following information about views and find which option is correct-** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   (a) View is not visible to user  
   (b) It is not virtual table  
   (c) It is not a part of logical model  
   (d) View cannot be updated

   answer: c — It is not a part of logical model  
   explanation: The book marks (a), but its own notes support (c).

   Silberschatz defines a view as "any relation that is not part of the logical model but is made visible to a user as a virtual relation". So:

   - (a) is wrong: a view is made visible to the user.
   - (b) is wrong: a view is a virtual table.
   - (c) is correct: a view is not part of the logical model.
   - (d) is wrong: simple views can be updated.

17. **A flat-file database is most useful for ______.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   (a) Large scale users  
   (b) Banking  
   (c) Small-group situation  
   (d) Chain stores

   answer: c — Small-group situation  
   explanation: A flat-file database keeps all data in one simple table or file, with no links between tables. It is easy to build and fine for a **small group** with little data. Large users, banks and chain stores have huge, related data, so they need a relational DBMS instead.

18. **Related records of different relations can be stored on the same block using which file organization technique?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) Heap file organization  
   (b) Sequential file organization  
   (c) Hashing file organization  
   (d) Clustering file organization

   answer: d — Clustering file organization  
   explanation: In **clustering (cluster) file organization**, records from two or more related tables are stored together in the same file and even in the same disk block, grouped by the key that joins them. This makes joins on that key fast because the related rows are read in one block access.

19. **In user facilities, copying of all records onto a main store from a permanent store is considered as** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) delete file  
   (b) rename file  
   (c) save file  
   (d) load file

   answer: d — load file  
   explanation: **Loading** a file means copying its records from permanent (secondary) storage, such as a disk, into the main store (main memory) so they can be used. **Saving** is the opposite: copying from main memory to permanent storage.

20. **If the master file and the transaction file have keys in the same order, then updating takes** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) less time  
   (b) more time  
   (c) many hours  
   (d) many days

   answer: a — less time  
   explanation: When both files are sorted on the same key, the update can be done in **one sequential pass**: each transaction is matched with its master record as the two files are read side by side. No searching back and forth is needed, so it takes **less time**.

21. **A file used to update information in a computer's master file is classified as** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) transaction file  
   (b) direct file  
   (c) order file  
   (d) sequence file

   answer: a — transaction file  
   explanation: A **master file** holds the permanent main data (e.g. customer balances). A **transaction file** holds the day's changes (deposits, withdrawals), and it is used to update the master file.

22. **Interleaving of records to form one file containing all records is classified as** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   (a) merging  
   (b) finding  
   (c) file learning  
   (d) searching

   answer: a — merging  
   explanation: **Merging** combines (interleaves) the records of two or more files, usually sorted on the same key, into one single file that contains all the records in order.

## Normalization (19)

1. **Which normal form primarily eliminates partial functional dependencies on a candidate key?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Boyce-Codd Normal Form (BCNF)

   answer: b — Second Normal Form (2NF)  
   explanation: First Normal Form (1NF): Atomic values (no repeating groups). Second Normal Form (2NF): Eliminates partial dependencies. Third Normal Form (3NF): Eliminates transitive dependencies. Boyce-Codd Normal Form (BCNF): Every determinant must be a superkey. Fourth Normal Form (4NF): Eliminates non-trivial multivalued dependencies.

2. **Which normal form eliminates transitive dependencies of non-key attributes on candidate keys?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Fourth Normal Form (4NF)

   answer: c — Third Normal Form (3NF)  
   explanation: Third Normal Form removes transitive dependencies: no non-key attribute may depend on another non-key attribute. 2NF only removes partial dependencies on part of a composite key, and 4NF deals with multivalued dependencies.

3. **Which normal form eliminates partial dependency on a candidate key?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: b — 2NF  
   explanation: 1NF(First Normal Form) → Remove multivalued attributes. 2NF(Second Normal Form) → Remove partial dependency. 3NF(Third Normal Form) → Remove functional dependency. BCNF(Boyce-Codd Normal Form) → Make sure every determinant is a candidate key.

4. **Which normal form is used to remove partial dependency?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Boyce-Codd Normal Form (BCNF)

   answer: b — Second Normal Form (2NF)  
   explanation: The \*\*Second Normal Form (2NF)\*\* is used to remove partial dependency. Every non-key attribute must depend on the whole primary key, not just a part of it.

5. **_________reduces redundancy and improves integrity:** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) Indexing  
   (b) Normalization  
   (c) Denormalization  
   (d) Partitioning

   answer: b — Normalization  
   explanation: Normalization is a database design process that reduces redundancy and improves data integrity by organizing data into well-structured tables. \*\*Other options:\*\* Indexing: Speeds up data retrieval. Denormalization: Adds redundancy for performance. Partitioning: Divides data for management/performance.

6. **If attribute A determines both attributes B and C, then it is also true that —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) A → B  
   (b) B → A  
   (c) C → A  
   (d) (B, C) → A

   answer: a — A → B  
   explanation: Given A → BC, the **decomposition rule** splits the right side: A → B and A → C. So A → B is always true.

   - B → A: not necessarily true; knowing B does not have to identify A.
   - C → A: not necessarily true for the same reason.
   - (B, C) → A: not necessarily true; functional dependencies do not work in reverse.

7. **Which one is correct in the case of normalization?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases duplicates

   answer: b — Normalization reduces duplicates  
   explanation: Normalization organizes the fields and tables of a database to **reduce** redundancy (duplicate data) and unwanted dependencies. It cannot remove duplication completely, because foreign keys must repeat key values across tables, so "reduces" is correct and "eliminates" is too strong.

8. **If a table is normalized so that all its determinants are candidate keys, then the table is in —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: d — BCNF  
   explanation: A relation is in **Boyce-Codd Normal Form (BCNF)** if, and only if, every determinant is a candidate key. BCNF is a stricter form of 3NF: when a table has more than one candidate key, anomalies can remain even in 3NF, and BCNF removes them.

9. **Which normal forms use functional dependency?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: 2NF, 3NF and BCNF**

   1NF only requires atomic (single) values. The higher normal forms are defined using functional dependencies:

   - **2NF** – no partial dependency of a non-key attribute on part of a candidate key.
   - **3NF** – no transitive dependency of a non-key attribute on a key.
   - **BCNF** – for every functional dependency X → Y, X must be a super key.

10. **"There must not be any partial dependency." Which of the following Normal Forms holds this condition?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: b — 2NF  
   explanation: **2NF** = 1NF + no partial dependency, i.e. no non-key attribute depends on only part of a composite candidate key. (3NF additionally removes transitive dependency, and BCNF requires every determinant to be a super key.)

11. **If you are told to remove the inconsistency from the COURSE table, which normalization technique will you use?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*
   | Course Title | Content |
   |---|---|
   | Web Programming | Python, CSS, JS |

   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: a — 1NF  
   explanation: The COURSE table stores several values (Python, CSS, JS) in one Content cell, i.e. a multi-valued attribute. First Normal Form (1NF) requires every cell to hold one atomic value, so 1NF is the step that fixes it — for example, by giving each course–content pair its own row.

12. **Consider the following table COURSE. What is the main problem/anomaly in the COURSE table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954]*
   | Course Title | Content |
   |---|---|
   | Web Programming | Python, CSS, JS |

   (a) Attribute name is not created  
   (b) Table is larger  
   (c) Attribute has multiple value  
   (d) It has functional dependency

   answer: c — Attribute has multiple value  
   explanation: The main problem is that an **attribute has multiple values**.

   - **Multi-valued attribute:** the Content column holds a comma-separated list (Python, CSS, JS) instead of one value per cell.
   - **Violates 1NF:** First Normal Form requires every attribute value to be atomic (indivisible).

13. **The table below violates a normal form. Which normal form does it violate?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*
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
   explanation: The candidate key is **{Tournament, Year}**.

   - Every value is atomic, so the table is in **1NF**.
   - The key has no partial dependency (Winner depends on the whole key), so it is in **2NF**.
   - But `Winner Date of Birth` depends on `Winner`, which is a non-key column: {Tournament, Year} → Winner → Winner Date of Birth. This is a **transitive dependency**, so the table violates **3NF**.

   The fix is to move Winner and Winner Date of Birth into a separate table. Otherwise the same person's date of birth is repeated and can become inconsistent (an update anomaly).

14. **If you are told to remove the inconsistency from the Course table, which normalization technique will you use?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*
   | Course Title | Content |
   |---|---|
   | Web Programming | Python, CSS, JS |

   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

   answer: a — 1NF  
   explanation: In the Course table the Content column holds several values in one cell ("Python, CSS, JS"), i.e. a multivalued, non-atomic attribute. First Normal Form (1NF) requires every attribute to hold only atomic values, so converting the table to 1NF (one content item per row) removes this problem.

15. **Consider the following table named "Course". What is the main problem/anomaly in the Course table?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*
   | Course Title | Content |
   |---|---|
   | Web Programming | Python, CSS, JS |

   (a) Attribute name is not correct  
   (b) Table is larger  
   (c) Attribute has multiple value  
   (d) It has functional dependency

   answer: c — Attribute has multiple value  
   explanation: In the given table the Content column holds several values ("Python, CSS, JS") in a single cell. This is a multivalued (non-atomic) attribute, which violates First Normal Form.

16. **If you are assigned to remove partial dependency from a database, which technique will you use?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

   answer: b — 2NF  
   explanation: For a table to be in Second Normal Form (2NF), it must satisfy two conditions:

   - The table should be in First Normal Form.
   - There should be no partial dependency (no non-key attribute depends on only part of a composite key).

   So removing partial dependency is done by 2NF. 3NF removes transitive dependency.

17. **In the ------- normal form, a composite attribute is converted to individual attributes.** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

   answer: a — First  
   explanation: **First Normal Form (1NF)** requires every attribute to hold atomic (indivisible) values, so a composite attribute must be split into individual attributes. Conditions of 1NF:

   - Values of each attribute are atomic.
   - No composite or multi-valued attributes.
   - All entries in a column are of the same kind.
   - Each column has a unique name.
   - No two rows are identical.

18. **Repeated data exists in which form?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   (a) Unnormalized form  
   (b) 1NF  
   (c) 2NF  
   (d) 3NF

   answer: a — Unnormalized form  
   explanation: **Normalization** is the process of organising a database to reduce redundancy (repeated data) and improve data integrity; it was proposed by E. F. Codd. An **unnormalized** table still has repeating groups and repeated data. 1NF removes repeating groups, and 2NF and 3NF remove the remaining redundancy caused by partial and transitive dependencies.

19. **What is normalization?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) To Remove Redundancy  
   (b) To make Database  
   (c) To make data meaningful  
   (d) To make database Consistency

   answer: a — To Remove Redundancy  
   explanation: **Normalization** is a database design process that organizes tables to **reduce redundancy** (repeated data) and improve data integrity. It splits large tables into smaller related ones, which removes insertion, update and deletion anomalies. Better consistency is a result of removing redundancy, which is its main aim.

## Transaction Management & ACID (18)

1. **A bank transfer crashes after debiting one account but before crediting the other the system rolls back the debit. Which ACID property ensures this?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Isolation  
   (b) Consistency  
   (c) Durability  
   (d) Atomicity

   answer: d — Atomicity  
   explanation: Atomicity is an ACID property that ensures a transaction is completed entirely or not at all. In this bank transfer example: i. The system debits money from Account A. ii. Before crediting Account B, the system crashes. iii. The system rolls back the debit operation. iv. The money remains in Account A. This means the transaction is treated as a single unit: Either all operations succeed, or none of them take effect.

2. **Which property of ACID guarantees that a transaction's changes committed completely or rolled back?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

   answer: c — Atomicity  
   explanation: Atomicity ensures that a database transaction is completed entirely or not at all. If any part of the transaction fails, all changes are rolled back.

3. **UX stands for:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) User Execution  
   (b) User Experience  
   (c) Universal Extension  
   (d) Unified Exchange

   answer: b — User Experience  
   explanation: It refers to the \*\*overall experience a user has when interacting with a website, mobile app, software, or system.\*\* Example: Consider a banking app: ▪ Easy to log in → Good UX ▪ Simple navigation → Good UX ▪ Fast response → Good UX ▪ Easy-to-understand error messages → Good UX ▪ Easy transaction process → Good UX

4. **What does RTGS stand for in banking?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) Real-Time Gross Settlement  
   (b) Ready Transaction Gross System  
   (c) Reserve Transfer Gross System  
   (d) Real-Time General Settlement

   answer: a — Real-Time Gross Settlement  
   explanation: RTGS stands for Real-Time Gross Settlement — a system in which large interbank payments are settled one by one, immediately, instead of being batched up for later clearing.

5. **What is the full meaning of RTGS?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) Real Time Gross Settlement  
   (b) Real Transfer Global System  
   (c) Rapid Transaction Guarantee Service  
   (d) Real Time Gateway System

   answer: a — Real Time Gross Settlement  
   explanation: RTGS stands for Real Time Gross Settlement. ▪ Real Time → Transactions are processed immediately. ▪ Gross → Each transaction is settled individually, not netted with others. ▪ Settlement → The actual transfer of funds between banks is completed. ▪ BEFTN → Bangladesh Electronic Fund Transfer Network. ▪ NPSB → National Payment Switch Bangladesh.

6. **Which one is not an ACID property?** *[49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) Authenticity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Authenticity  
   explanation: ACID properties are used in database transactions to ensure reliability. They are: A – Atomicity (Translation will successfully complete or failure.) C – Consistency (database remains valid before and after transaction) I – Isolation (transactions do not interfere with each other) D – Durability (if one translation is commit then data permanently store in database .If system is crash or failure data will not loss.) Authenticity is not part of ACID.

7. **Which command can we use to save all transactions?** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) save point  
   (b) commit  
   (c) save  
   (d) rollback

   answer: b — commit  
   explanation: In DBMS/SQL, the COMMIT command is used to permanently save all transactions made in the database. COMMIT: Saves all changes permanently. ROLLBACK: Cancels changes and restores previous state. SAVEPOINT: Creates a point to rollback to later.

8. **"Either all of its operations are executed or none." – this refers to:** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

   answer: c — Atomicity  
   explanation: ACID properties are used in database transactions to ensure reliability. They are: A – Atomicity (transaction is all-or-nothing) C – Consistency (database remains valid before and after transaction) I – Isolation (transactions do not interfere with each other) D – Durability (committed data is permanently saved)

9. **Cascadeless schedules prevent:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) deadlocks  
   (b) aborts  
   (c) reading uncommitted data  
   (d) Long transactions

   answer: c — reading uncommitted data  
   explanation: In database systems, a cascadeless schedule ensures that a transaction can only read data that has already been committed by the transaction that modified it. Because transactions never read uncommitted data, the failure and rollback (abort) of one transaction will never force other transactions to roll back in a "cascading" chain reaction.

10. **Write-ahead logging requires:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Data first, log later  
   (b) No redo phase  
   (c) log record flushed before data page  
   (d) None of the above

   answer: c — log record flushed before data page  
   explanation: Write-ahead logging requires the log record of a change to reach stable storage before the modified data page is written. That ordering is what lets the system redo or undo the change after a crash.

11. **What does ACID stand for in database transactions?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) All Columns in Database  
   (b) Atomicity, Consistency, Isolation, Durability  
   (c) Automated Commit in Database  
   (d) Association of Conditions in Data

   answer: b — Atomicity, Consistency, Isolation, Durability  
   explanation: ACID stands for Atomicity, Consistency, Isolation and Durability — the four guarantees a database transaction must satisfy.

12. **Money is debited from account A for a transfer to account B, but it is never credited to B. Which ACID property is responsible for preventing this?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Atomicity  
   explanation: A transfer has two steps: debit A and credit B. **Atomicity** means a transaction is "all or nothing": either both steps happen, or neither does. If the system fails after debiting A but before crediting B, atomicity makes the database roll back the debit, so the money is not lost.

   Consistency is about keeping rules (like total balance) valid, isolation about concurrent transactions not interfering, and durability about committed changes surviving crashes.

13. **Which one of these is not included in the ACID properties of a database?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Durability  
   (d) Display

   answer: d — Display  
   explanation: ACID stands for **Atomicity, Consistency, Isolation and Durability**, the four properties that make a database transaction reliable. "Display" is not one of them.

14. **What is the D in the ACID properties of a database?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Durability**

   ACID = Atomicity, Consistency, Isolation, Durability. Durability means that once a transaction is committed, its changes are saved permanently and survive a system crash or power failure.

15. **A transaction that completes its execution successfully is said to be** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) Committed  
   (b) Aborted  
   (c) Rolled back  
   (d) Successful

   answer: a — Committed  
   explanation: After a transaction finishes all its operations successfully and its changes are made permanent, it enters the **committed** state. A transaction that fails is **aborted** and its changes are **rolled back**.

16. **A transaction must be guaranteed to either complete fully or never start, so that an inconsistent state is never visible except during the execution of the transaction. Such a property of a transaction is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Atomicity  
   explanation: **Atomicity** means "all or nothing": either every operation of the transaction is done, or none of it is. A half-finished transaction is rolled back, so no partial result is left behind.

   Consistency is about keeping database rules valid, isolation is about concurrent transactions not seeing each other's intermediate work, and durability is about committed data surviving failures.

17. **Which one is not a database transaction property?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Durability  
   (d) Quality

   answer: d — Quality  
   explanation: The ACID properties of a transaction are **Atomicity, Consistency, Isolation and Durability**. "Quality" is not one of them.

18. **After a transaction completes successfully, the changes it has made to the database persist, even if there are system failures. This property of a transaction is known as:** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: d — Durability  
   explanation: **Durability** ensures that once a transaction commits, its changes are permanently saved and survive crashes or power failures. Atomicity is all-or-nothing, consistency keeps rules valid, and isolation keeps concurrent transactions from interfering.

## ER Diagram & Data Modeling (15)

1. **Consider an Entity-Relationship (ER) model where R is defined as a many-to-one relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and the cardinality of E1 is greater than the cardinality of E2, which of the following is true about R?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947]*  
   (a) Every entity in E1 is associated with exactly one entity in E2.  
   (b) Some entity in E1 is associated with more than one entity in E2.  
   (c) Every entity in E2 is associated with exactly one entity in E1.  
   (d) Every entity in E2 is associated with at most one entity in E1.

   answer: a — Every entity in E1 is associated with exactly one entity in E2.  
   explanation: R is **many-to-one** from E1 to E2, so each entity in E1 is related to **at most one** entity in E2. Since E1 participates **totally**, each entity in E1 is related to **at least one** entity in E2. Together this means every entity in E1 is associated with **exactly one** entity in E2.

   - (b) is wrong: many-to-one forbids an E1 entity from linking to more than one E2 entity.
   - (c) and (d) are wrong: E1 has more entities than E2 and every E1 entity is linked, so at least one E2 entity must be linked to more than one E1 entity.

2. **What is the min and max number of tables required to convert an ER diagram with 2 entities and 1 relationship between them with partial participation constraints of both entities?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) Min 1 and max 2  
   (b) Min 1 and max 3  
   (c) Min 2 and max 3  
   (d) Min 2 and max 2

   answer: c — Min 2 and max 3  
   explanation:

   - **Maximum 3 tables:** if the relationship is many-to-many, it needs its own table besides the two entity tables.
   - **Minimum 2 tables:** with one-to-one or one-to-many, the relationship can be merged into one entity's table as a foreign key. The two entities could be merged into a single table only if at least one side had total participation; here both are partial, so at least 2 tables are needed.

3. **Assume that in a table named "student" the cgpa is calculated using all the courses' gpa. What kind of attribute is cgpa?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*  
   (a) Multivalued  
   (b) Derived  
   (c) Simple  
   (d) Composite

   answer: b — Derived  
   explanation: A **derived attribute** is not stored directly; its value is calculated from other attributes. CGPA is computed from the GPAs of the courses, so it is derived. Other examples: `age` derived from `date_of_birth`, or `average_salary` of a department.

4. **Consider the following relation. Which is the composite attribute in the "employee" relation?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954]*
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
   explanation: A **composite attribute** is an attribute whose value can be split into smaller, meaningful sub-parts.

   - **name** is split into `first_name` and `last_name`.
   - **address** is split into `city` and `zip`.

   So `name` and `address` are the composite attributes. `ID` and `birth_date` are simple attributes, and `age()` is a **derived** attribute (it is calculated from `birth_date`), so the other options are wrong.

5. **A relation is given below in an ER diagram. How many tables can be created (preferred) from the diagram?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956]*
   ```
   +------------+                                +-----------+

   | Instructor |                 /\             |  Student  |
   +------------+               /    \           +-----------+

   | ID         |-------------< Advisor >--------| ID        |
   | Name       |               \    /           | Name      |
   | Salary     |                 \/             | Tot_cred  |
   +------------+                                +-----------+
   ```

   (a) No definite number  
   (b) Two  
   (c) Three  
   (d) Two or Three

   answer: b — Two  
   explanation: `Instructor` and `Student` are entity sets, so each becomes one table.

   `Advisor` is a **one-to-many** relationship: one instructor advises many students, but each student has only one advisor. For a one-to-many relationship we do not need a separate table - we simply add the instructor's ID as a **foreign key** in the `Student` table (on the "many" side).

   So the preferred design has **two** tables:

   - `Instructor(ID, Name, Salary)`
   - `Student(ID, Name, Tot_cred, Instructor_ID)`

   A third `Advisor` table would be needed only for a many-to-many relationship.

6. **Which one is an entity?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 962]*  
   (a) Roll no  
   (b) Student  
   (c) Passport no  
   (d) Department ID

   answer: b — Student  
   explanation: An entity is a real-world thing (person, place or object) about which we store data. **Student** is an entity. Roll no, Passport no and Department ID are only **attributes** (properties) that describe an entity.

7. **A relation is given below in an ER diagram. How many tables can be created (preferred) from the diagram below?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*
   ```
   +------------+                                +-----------+

   | Instructor |                 /\             |  Student  |
   +------------+               /    \           +-----------+

   | ID         |-------------< Advisor >--------| ID        |
   | Name       |               \    /           | Name      |
   | Salary     |                 \/             | Tot_cred  |
   +------------+                                +-----------+
   ```

   (a) No definite number  
   (b) Two  
   (c) Three  
   (d) Two or Three

   answer: b — Two  
   explanation: The book reads Advisor as a **one-to-many** relationship (one instructor advises many students, each student has one advisor). For one-to-many, the preferred design does not need a separate table for the relationship: add the instructor's ID as a foreign key in the Student table. So only **two** tables are made: Instructor(ID, Name, Salary) and Student(ID, Name, Tot_cred, advisor_ID). A many-to-many Advisor would need a third table.

8. **Assume that in a table named "student", cgpa is calculated using the GPA of all courses. What kind of attribute is cgpa?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) Multivalued  
   (b) Derived  
   (c) Output is always single side  
   (d) Composite

   answer: b — Derived  
   explanation: A derived attribute is one whose value is not stored directly but is calculated from other attributes. Here cgpa is computed from the GPA of all courses, so it is a derived attribute. It is not multivalued (one student has one cgpa) and not composite (it is not made of sub-parts).

9. **Which is the composite attribute in the "employee" relation?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*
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
   explanation: An attribute that is made up of other attributes is called a composite attribute. Here name is made of first_name and last_name, and address is made of city and zip, so both are composite. ID, birth_date and age are simple attributes (age is also a derived attribute).

10. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from the diagram below?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*
   ```text
   +------------+                                +-----------+

   | Instructor |                 /\             |  Student  |
   +------------+               /    \           +-----------+

   | ID         |-------------< Advisor >--------| ID        |
   | Name       |               \    /           | Name      |
   | Salary     |                 \/             | Tot_cred  |
   +------------+                                +-----------+
   ```

   (a) Two  
   (b) Three  
   (c) Two or Three  
   (d) No definite number

   answer: a — Two  
   explanation: Advisor is a one-to-many relationship between Instructor and Student (each student has at most one advisor). For one-to-many relationships the relationship set does not need its own table: we simply add the instructor's ID as a foreign key in the Student table (the "many" side). So the preferred design has two tables: Instructor and Student.

11. **Consider an Entity-Relationship (ER) model where R is a many-to-one relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and the cardinality of E1 is greater than the cardinality of E2, which of the following is true about R?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   (a) Every entity in E1 is associated with exactly one entity in E2  
   (b) Some entity in E1 is associated with more than one entity in E2  
   (c) Every entity in E2 is associated with exactly one entity in E1  
   (d) Every entity in E2 is associated with at most one entity in E1

   answer: a — Every entity in E1 is associated with exactly one entity in E2  
   explanation: R is many-to-one from E1 to E2, so each E1 entity can be linked to **at most one** E2 entity. Because E1 participates totally, each E1 entity is linked to **at least one** E2 entity. Together: every entity in E1 is associated with **exactly one** entity in E2.

   ```
      E1              E2
     ( a1 )---------> ( b1 )
     ( a2 )--------->
     ( a3 )---------> ( b2 )
     ( a4 )--------->
   ```

   An entity in E2 can be linked to many E1 entities, so (c) and (d) are false, and (b) breaks the many-to-one rule.

12. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from the diagram below?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 996]*
   ```text
   +------------+                              +------------+

   | Instructor |              /\              | Student    |
   | ID         |<-----------< Advisor >-------| ID         |
   | name       |              \/              | name       |
   | salary     |                              | tot_cred   |
   +------------+                              +------------+
   ```

   (a) One  
   (b) Two  
   (c) Three  
   (d) No definite number

   answer: b — Two  
   explanation: Advisor is a one-to-many relationship between Instructor and Student. For a one-to-many relationship, we do not need a separate relationship table: put the instructor's ID as a foreign key in the Student table (the "many" side). So only **two tables** are needed: Instructor and Student.

13. **Which one is an entity?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   (a) Roll No  
   (b) Student  
   (c) Passport No  
   (d) Department ID

   answer: b — Student  
   explanation: An entity is a real-world object about which data is stored; it is drawn as a rectangle in an E-R diagram. **Student** is an entity, while Roll No, Passport No and Department ID are attributes that describe entities.

14. **For every relationship, how many possible sets of minimum cardinalities are there?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   (a) Two  
   (b) Three  
   (c) Four  
   (d) Six

   answer: c — Four  
   explanation: Each side of a relationship can have a minimum cardinality of either 0 (optional) or 1 (mandatory). Two sides with two choices each give 2 × 2 = **four** sets: optional-optional, optional-mandatory, mandatory-optional and mandatory-mandatory.

15. **In an Entity-Relationship model, a many-to-many relationship corresponds to a ____ in the actual database** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) Table  
   (b) field  
   (c) row  
   (d) primary key

   answer: a — Table  
   explanation: A many-to-many relationship cannot be stored with just a foreign key in one table. It is turned into a separate **table** (a junction or bridge table) that holds the primary keys of both related tables as foreign keys. For example, Student–Course becomes an Enrollment table.

## Keys in DBMS (13)

1. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Primary Key  
   (b) Foreign Key  
   (c) Entity  
   (d) Null

   answer: a — Primary Key  
   explanation: A primary key guarantees uniqueness: no two rows may share its value and it cannot be NULL. A foreign key only points at another table's key.

2. **A column that refers to the primary key of another table is called a-** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Candidate key  
   (b) Foreign key  
   (c) Super key  
   (d) Composite key

   answer: b — Foreign key  
   explanation: A Foreign Key is a column (or group of columns) in one table that refers to the primary key of another table. Example: Student table: Student_ID (Primary Key) Marks table: Student_ID (Foreign Key)

3. **In an ER diagram, a rectangle represents:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Relationship  
   (b) Attribute  
   (c) Entity  
   (d) Primary Key

   answer: c — Entity  
   explanation: \*\*Rectangle → Entity\*\* \*\*Diamond → Relationship\*\* \*\*Oval → Attribute\*\* Underlined Attribute → Primary Key

4. **Which one is used to uniquely identify a record in a database table?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Foreign Key  
   (b) Primary Key  
   (c) Candidate Key  
   (d) Composite Key

   answer: b — Primary Key  
   explanation: A \*\*primary key\*\* is used to uniquely identify a record or row in a database table.

5. **A primary key:** *[49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) Can have NULL  
   (b) Uniquely identifies each row  
   (c) must be a foreign key  
   (d) Can have duplicates

   answer: b — Uniquely identifies each row  
   explanation: A Primary Key is a specific column (or set of columns) in a database table that ensures every record is unique. By definition, it cannot contain NULL values, because you can't identify something that is "nothing" or unknown. It also cannot have duplicates; every entry in that column must be one-of-a-kind, like a Fingerprint or a National ID number.

6. **In a hospital, a patient file stores name, disease, date of admission, room number, bed number, as information. Which should be the primary key in this case?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Name  
   (b) Date of admission  
   (c) Disease  
   (d) None of the above

   answer: d — None of the above  
   explanation: A primary key must uniquely identify each patient record. Given attributes: ▪ Name → Two patients can have the same name ▪ Date of admission → Multiple patients can be admitted on the same date ▪ Disease → Many patients can have the same disease Therefore, none of these can reliably serve as a primary key.

7. **Which key is known as the minimal super key?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Primary key  
   (b) Secondary key  
   (c) Foreign key  
   (d) Candidate key

   answer: d — Candidate key  
   explanation: A candidate key is a minimal super key — it identifies a row uniquely and no attribute can be removed from it without losing that property. The primary key is just the candidate key the designer chooses.

8. **In a relational database, which of the following represents a foreign key?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) A field that uniquely identifies a record within its own table.  
   (b) A field that links one table to another by referencing the primary key of the other table.  
   (c) A field that stores calculated results of expressions.  
   (d) A field that stores non-key attributes.

   answer: b — A field that links one table to another by referencing the primary key of the other table.  
   explanation: A **foreign key** is a column (or set of columns) in one table that refers to the primary key of another table, creating a link between the two tables.

   Option (a) describes a primary key.

9. **Which of the following is a database key used to link one table to another?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) Primary key  
   (b) Candidate key  
   (c) Foreign key  
   (d) Composite key

   answer: c — Foreign key  
   explanation: A **foreign key** is a column that refers to the primary key of another table, which links the two tables and maintains the relationship between them.

   A primary key identifies rows in its own table; a candidate key is any column set that could be the primary key; a composite key is a key made of more than one column.

10. **Which one of the following statements is valid for a Database Management System?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 932]*  
   (a) Super key and candidate keys are similar  
   (b) Candidate keys and unique keys are similar  
   (c) Unique keys and primary keys are similar  
   (d) Candidate keys and primary keys are similar

   answer: c — Unique keys and primary keys are similar  
   explanation: A **unique key** and a **primary key** are similar: both are constraints that force every value in the column(s) to be different, so both uniquely identify a row. The small differences are that a primary key cannot be NULL and a table has only one, while a table can have several unique keys that may allow NULL.

   - **Super key:** any set of one or more attributes that uniquely identifies a record.
   - **Candidate key:** a minimal super key (no attribute can be removed).
   - **Primary key:** the one candidate key chosen to identify rows; the other candidate keys are called alternate keys.
   - A primary key with more than one column is called a composite key.

11. **A super key is a candidate key under what condition?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   (a) No proper subset is a super key  
   (b) All subsets are super keys  
   (c) Subset is a super key  
   (d) Each subset is a super key

   answer: a — No proper subset is a super key  
   explanation: A **candidate key** is a *minimal* super key: it uniquely identifies each row, and if you remove any attribute from it, it no longer does. So a super key is a candidate key only when **no proper subset of it is itself a super key**. If some smaller subset were also a super key, the original key would have extra, unnecessary attributes.

12. **A primary key must also be** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   (a) Foreign key  
   (b) Unique  
   (c) Identical  
   (d) Case sensitive

   answer: b — Unique  
   explanation: A primary key identifies each row, so its value must be **unique** (and not NULL). It does not have to be a foreign key, and values must never be identical across rows.

13. **Which of the following is a group of one or more attributes that uniquely identifies a row?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) Key  
   (b) Determinant  
   (c) Tuple  
   (d) Relation

   answer: a — Key  
   explanation: A **key** is one or more attributes whose values uniquely identify each row, like a student ID or phone number. A tuple is the row itself, a relation is the whole table, and a determinant is the left side of a functional dependency.

## Indexing & Query Optimization (8)

1. **The chromatic index of a bipartite graph with at least one edge is:** *[49th Special BCS (Computer Science) nipu bhai mcq 830]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: \*\*Bipartite Graphs\*\* The chromatic number of a bipartite graph (with at least 1 edge) is 2. [Figure: bipartite graph diagram]

2. **In an array-based implementation of a complete binary tree, what is the index of the left child of a node at index i (assuming zero-based indexing)?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) 2i  
   (b) 2i + 1  
   (c) i + 1  
   (d) i - 1

   answer: b — 2i + 1  
   explanation: In a complete binary tree stored in an array (zero-based indexing): If a node is at index i: Left child index = 2i + 1 Right child index = 2i + 2 Parent index = ceil (i - 1) / 2 In a complete binary tree, we must complete the current level entirely from left to right before moving down to a new level. Nodes in a complete binary tree can have 1 or 2 children, though the single child must always be a left child because while inserting data we can not insert data as right child of a parent if there is no left child of that parent, we must need to insert the left child first. A complete binary tree can be implemented very easily using array as a complete binary tree contains absolutely no gaps. Assuming a 0-indexed array for a complete binary tree, if a node is at index i, then its left child will be at 2i + 1 index and right child will be at 2i + 2 index.

3. **What is the role of an index in a database?** *[49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) To store large binary objects  
   (b) To store data integrity constraints  
   (c) To boost the speed of data retrieval operations  
   (d) To group the related table together

   answer: c — To boost the speed of data retrieval operations  
   explanation: Indexing is a very useful technique that helps optimizing the search time in database queries. Indexing improves the query speed, optimized data sorting.

4. **What data structure is often results in a time-space tradeoff by using extra memory to speed up operations?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) Arrays  
   (b) Hash tables  
   (c) Stacks  
   (d) Queues

   answer: b — Hash tables  
   explanation: Hash tables use extra memory for an underlying array and hash calculations to reduce search, insertion, and deletion times down to an average of O(1) constant time. \*\*Examples of other similar tradeoffs:\*\* ▪ B-Trees/Indexing Trees: Use extra memory pointers and node structures to speed up database and disk searches. ▪ Memoization: Store previously computed results in memory to avoid repeating expensive calculations.

5. **Which one makes data access from a database faster?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
   (a) Indexing  
   (b) Normalization  
   (c) Denormalization  
   (d) All of the above

   answer: a — Indexing  
   explanation: **Indexing** improves performance by building a data structure (usually a B-tree) that lets the database find rows without scanning the whole table. Normalization is about removing redundancy and often adds joins, so it does not speed up reads. Denormalization can help some read queries, but it is a design trade-off, while indexing is the standard technique for faster data access.

6. **Which one is not a step of SQL query processing?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*  
   (a) Parsing  
   (b) Translation  
   (c) Optimization  
   (d) none

   answer: d — none  
   explanation: SQL query processing has these steps: **parsing and translation** (check syntax and convert the query to relational algebra), **optimization** (pick the cheapest execution plan) and **evaluation/execution**. Parsing, translation and optimization are all steps, so the answer is ‘none’.

7. **Which of the following is not a step of SQL query processing?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   (a) Parsing  
   (b) Translation  
   (c) Optimization  
   (d) None

   answer: d — None  
   explanation: The steps of SQL query processing are:

   - Parsing and translation
   - Optimization
   - Evaluation

   Parsing, translation and optimization are all steps, so the answer is "None".

8. **Which data structure is used for indexing?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Binary tree  
   (b) B+ tree  
   (c) Stack  
   (d) Linked list

   answer: b — B+ tree  
   explanation: Databases use the **B+ tree** for indexes. It is a balanced, wide (multi-way) tree, so it stays shallow and needs few disk reads, and all keys are in linked leaf nodes, which makes range queries fast.

## Relational Model & Terminology (7)

1. **What is the degree of a relation?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: The number of attributes (columns) in the relation.**

   The degree of a relation (table) is its number of attributes (columns). Do not confuse it with **cardinality**, which is the number of tuples (rows). For example, a table `Student(id, name, dept)` has degree 3.

2. **Translate the following query into relational algebra.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955]*
   ```sql
   SELECT marks FROM STUDENTS WHERE MARKS > 80
   ```

   (a) $\pi_{marks}(\sigma_{marks>80}(student))$  
   (b) $\sigma_{marks}(\pi_{marks>80}(student))$  
   (c) $\pi_{student}(\sigma_{marks>80}(student))$  
   (d) $\pi_{student}(\sigma_{marks>80}(mark))$

   answer: a — $\pi_{marks}(\sigma_{marks>80}(student))$  
   explanation: In relational algebra:

   - **σ (select)** picks the rows (tuples) that satisfy a condition: $\sigma_p(r)$, where p is the condition and r is the relation (table). It matches the SQL `WHERE` clause.
   - **π (project)** picks the columns: it matches the column list after SQL `SELECT`.

   So first filter the rows with $\sigma_{marks>80}(student)$, then keep only the `marks` column with π:

   $\pi_{marks}(\sigma_{marks>80}(student))$

   Option (b) swaps the two operators, and options (c) and (d) project a table name instead of the `marks` column.

3. **Which one is not a unary operation in relational algebra?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 962]*  
   (a) Select  
   (b) Project  
   (c) Union  
   (d) Rename

   answer: c — Union  
   explanation: A unary operation works on **one** relation. The three basic unary operations of relational algebra are **SELECT (σ)**, **PROJECT (π)** and **RENAME (ρ)**. **UNION (∪)** needs two relations, so it is a binary operation.

4. **Translate the following query to relational algebra:** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*
   ```sql
   SELECT marks
   FROM student
   WHERE marks > 80;
   ```

   (a) $\Pi_{marks}$ ($\sigma_{marks>80}$ (students))  
   (b) $\sigma_{marks}$ ($\Pi_{marks>80}$ (students))  
   (c) $\Pi_{students}$ ($\sigma_{marks>80}$ (students))  
   (d) $\Pi_{students}$ ($\sigma_{marks>80}$ (marks))

   answer: a — $\Pi_{marks}$ ($\sigma_{marks>80}$ (students))  
   explanation: The WHERE clause becomes a selection $\sigma$ (it picks rows) and the SELECT list becomes a projection $\Pi$ (it picks columns). So first select the rows with marks > 80, then project the marks column:

   $\Pi_{marks}(\sigma_{marks>80}(students))$

   Option (b) swaps the two operators, and options (c) and (d) project a table name instead of the marks column.

5. **Which one is not a unary operation in relational algebra?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   (a) Select  
   (b) Project  
   (c) Union  
   (d) Rename

   answer: c — Union  
   explanation: Unary operations work on a single relation: **Select (σ), Project (π) and Rename (ρ)**. **Union** needs two relations, so it is a binary operation.

6. **What represents a row in a relational database?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   (a) variable  
   (b) tuple  
   (c) entity  
   (d) field

   answer: b — tuple  
   explanation: In the relational model a row is called a **tuple** and a column is called an attribute (field). An entity is a real-world thing described in an ER model, not a row.

7. **In a database, a field is a:** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1041]*  
   (a) Label  
   (b) Category of information  
   (c) Group of related records  
   (d) Table of information

   answer: b — Category of information  
   explanation: The book marks (c), but a group of related records is a **table** (file), not a field. A **field** is a single **category of information**, stored as a column, such as Name, Age or Phone. A group of related fields makes a **record** (row), and a group of related records makes a **table**.

## PL/SQL & Triggers (5)

1. **Which attack tries common passwords against many different accounts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) SQL injection  
   (b) Password spraying  
   (c) XSS  
   (d) Replay attack

   answer: b — Password spraying  
   explanation: Password spraying tries a small number of commonly used passwords against a large number of different user accounts. Attackers use this method to stay below account lockout thresholds, which usually trigger after several failed attempts on a single account. Example: An attacker tries Welcome123 against 500 employee accounts instead of trying hundreds of passwords against one account.

2. **In the Model-View-Controller (MVC) architecture used in web applications, which component is responsible for handling HTTP requests such as GET and POST?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   (a) Model  
   (b) View  
   (c) Controller  
   (d) Both Model and View

   answer: c — Controller  
   explanation: MVC (Model–View–Controller) is a software design pattern that divides a web application into three main components: | Component | Responsibility | |---|---| | Model | Handles data and database logic | | View | Manages the user interface (UI) | | Controller | Handles user requests and application flow | \*\*The Controller is responsible for:\*\* - Handling HTTP requests such as GET, POST, PUT, and DELETE - Processing user input - Calling the appropriate business logic - Managing communication between the Model and the View In simple terms, the Controller acts as an intermediary that receives user requests, interacts with the Model to process data, and then returns the result through the View.

3. **------- is a statement that is executed automatically by the system.** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Trigger  
   (b) Assertion  
   (c) Durability  
   (d) Integrity constraint

   answer: a — Trigger  
   explanation: A **trigger** is a statement (or block) that the DBMS runs automatically as a side effect of a change to the database, such as an INSERT, UPDATE or DELETE on a table. An assertion is a condition the database must always satisfy, and durability is an ACID property.

4. **What does a COMMIT statement do to a CURSOR?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Open the cursor  
   (b) Fetch the cursor  
   (c) Close the cursor  
   (d) None of these

   answer: d — None of these  
   explanation: `COMMIT` makes all changes of the current transaction permanent; it does not open or fetch a cursor. In Oracle PL/SQL, `COMMIT` does not close an open cursor either, so the expected answer is (d). (Note: some systems, like DB2 and standard SQL, close cursors on commit unless they are declared `WITH HOLD`.)

5. **Which of the following is an SQL trigger supported by Oracle?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   (a) BEFORE  
   (b) INSTEAD OF  
   (c) AFTER  
   (d) All the above

   answer: d — All the above  
   explanation: Oracle supports all three trigger timings: `BEFORE` triggers fire before the DML statement, `AFTER` triggers fire after it, and `INSTEAD OF` triggers (on views) run in place of the statement.

## SQL Joins (3)

1. **Which of the following statements correctly explains the function of SQL's JOIN clause?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) It combines rows from two or more tables based on related columns  
   (b) It groups records with identical values in specified columns  
   (c) It retrieves only records that satisfy a given condition  
   (d) It deletes redundant rows from a result set

   answer: a — It combines rows from two or more tables based on related columns  
   explanation: A **JOIN** combines rows from two or more tables based on a related column (usually a foreign key).

   **Example:** tables `Students(id, name)` and `Marks(student_id, marks)`:

   ```sql
   SELECT Students.name, Marks.marks
   FROM Students
   JOIN Marks ON Students.id = Marks.student_id;
   ```

   (b) is `GROUP BY`, (c) is `WHERE`, and (d) is `DISTINCT`.

2. **Which join is used to include non-matching records in the output?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Outer join (LEFT, RIGHT or FULL OUTER JOIN)**

   An inner join keeps only rows that match in both tables. An outer join also keeps the rows that have no match: LEFT JOIN keeps all rows of the left table, RIGHT JOIN keeps all rows of the right table, and FULL OUTER JOIN keeps all rows of both. The missing side is filled with `NULL`.

3. **What type of join is needed when you wish to include rows that do not have matching values?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Equal join  
   (b) Natural join  
   (c) Outer join  
   (d) Inner join

   answer: c — Outer join  
   explanation: An **outer join** (LEFT, RIGHT or FULL) keeps rows even when there is no matching row in the other table, filling the missing columns with `NULL`. Equi join, natural join and inner join return only the matching rows.

## Concurrency Control & Locking (3)

1. **In database transaction scheduling, a schedule is conflict-serializable if and only if its precedence graph is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) Complete  
   (b) Connected  
   (c) Acyclic  
   (d) Strongly connected

   answer: c — Acyclic  
   explanation: A schedule is conflict-serializable if and only if its precedence (serialization) graph has no directed cycle. If the graph is acyclic, the schedule is conflict-serializable.

2. **The two phase locking protocol consists of ______** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) growing & shrinking phase  
   (b) shrinking & creation phase  
   (c) creation & growing phase  
   (d) destruction & creation phase

   answer: a — growing & shrinking phase  
   explanation: The Two-Phase Locking (2PL) Protocol consists of two phases: i. Growing Phase: A transaction can acquire locks but cannot release any locks. ii. Shrinking Phase: A transaction can release locks but cannot acquire any new locks.

3. **A shared lock allows which of the following types of transaction to occur?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   (a) Delete  
   (b) Insert  
   (c) Read  
   (d) Update

   answer: c — Read  
   explanation: A **shared (S) lock** lets many transactions read the same data at the same time, but none of them can update, insert or delete it while the lock is held. Changing data needs an exclusive (X) lock.

## Data Warehousing & Data Mining (2)

1. **Finding valuable patterns from the data in a database is known as** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) Data Visualization  
   (b) Data Mining  
   (c) Data Analytics  
   (d) All of the above

   answer: b — Data Mining  
   explanation: Analyzing large databases to discover useful, previously unknown patterns is called **data mining**. It combines database systems, statistics and machine learning, and is also called knowledge discovery in databases (KDD). Data visualization only presents data as charts, and data analytics is the broader activity of examining data to answer questions.

2. **Which one of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*  
   (a) Data mining is considered a process of extracting data from large data sets  
   (b) Data warehouse is the process of pooling all the relevant data together.  
   (c) Data warehouse is created with the data generated by Data Mining for future use.  
   (d) None of the above statements is false

   answer: c — Data warehouse is created with the data generated by Data Mining for future use.  
   explanation: Statement (c) is false because the order is reversed: the data warehouse is built first, and **data mining is performed on the data stored in a data warehouse**, not the other way round.

   - Data mining is the process of extracting useful patterns from large data sets; a data warehouse is the process of pooling all relevant data together.
   - A data warehouse integrates data from various operational or external sources into a single central repository.
   - Data mining finds patterns such as customers' buying habits, while the data warehouse supports business systems such as CRM.

## Database Connectivity (JDBC/ODBC) (2)

1. **A major challenge in mixing SQL with a general-purpose language is the mismatch in the** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) Definition of data  
   (b) Manipulation of data  
   (c) Execution of data  
   (d) Output of data

   answer: b — Manipulation of data  
   explanation: SQL works on whole **sets of rows** at once, while general-purpose languages like C or Java work on **one variable or record at a time**. This mismatch in how the two languages **manipulate data** is the main challenge, and it is why tools such as cursors are needed to step through SQL results one row at a time.

2. **Once a connection is set up, a program can send SQL commands to the database by using** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) SQLExecConn  
   (b) SQLDirect  
   (c) SQLExecDirect  
   (d) SQLConnect

   answer: c — SQLExecDirect  
   explanation: The book marks (d), but the answer is (c). In **ODBC**, `SQLConnect` only opens the connection to the database. Once the connection is set up, the program sends SQL commands with **`SQLExecDirect`** (Silberschatz, *Database System Concepts*).
