<!-- TOC START -->
**Table of Contents** — 14 subtopics · 296 questions

- [SQL Commands & Queries (89)](#sql-commands--queries-89)
  - [SQL Commands & Query Writing (79)](#sql-commands--query-writing-79)
  - [SQL Query Output Analysis & Tracing (10)](#sql-query-output-analysis--tracing-10)
- [DBMS Concepts & Architecture (42)](#dbms-concepts--architecture-42)
  - [DBMS Concepts, Architecture & Administration (36)](#dbms-concepts-architecture--administration-36)
  - [File Processing & Data Organization (6)](#file-processing--data-organization-6)
- [Normalization (33)](#normalization-33)
- [Transaction Management & ACID (27)](#transaction-management--acid-27)
- [Keys in DBMS (21)](#keys-in-dbms-21)
- [ER Diagram & Data Modeling (15)](#er-diagram--data-modeling-15)
- [Relational Model & Terminology (14)](#relational-model--terminology-14)
- [Data Warehousing & Data Mining (11)](#data-warehousing--data-mining-11)
- [Concurrency Control & Locking (10)](#concurrency-control--locking-10)
- [PL/SQL & Triggers (9)](#plsql--triggers-9)
- [Indexing & Query Optimization (8)](#indexing--query-optimization-8)
- [Database Fundamentals & SQL (6)](#database-fundamentals--sql-6)
- [SQL Joins (6)](#sql-joins-6)
- [Database Connectivity (JDBC/ODBC) (5)](#database-connectivity-jdbcodbc-5)

<!-- TOC END -->

---

## SQL Commands & Queries (89)

### SQL Commands & Query Writing (79)

1. **Which SQL command removes records from a table?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ALTER  
   B) DROP  
   C) DELETE  
   D) REMOVE

   answer: C — DELETE  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) DELETE.** DELETE removes rows (records) from a table, and the table itself stays.

   A *record* is one row of a table. DELETE is a DML (Data Manipulation Language) command, which means it works on the data inside the table. You can remove only some rows by adding a WHERE condition, or all rows by leaving WHERE out:

   ```sql
   DELETE FROM students WHERE gpa < 2.0;
   ```

   Why the other options are wrong:
   - **A) ALTER** changes the structure of a table, for example adding a column. It does not remove rows.
   - **B) DROP** removes the whole table object, structure and data together, not just records.
   - **D) REMOVE** is not an SQL command at all.

   **Remember for the exam:**

   | Command | Type | What it removes | WHERE allowed? | Table structure kept? |
   |---|---|---|---|---|
   | DELETE | DML | chosen rows (or all rows) | Yes | Yes |
   | TRUNCATE | DDL | all rows at once | No | Yes |
   | DROP | DDL | the whole table: rows + structure | No | No |

   - DELETE without WHERE empties the table but keeps it.
   - REMOVE, ERASE and PURGE are not standard SQL commands.

   </details>

2. **Which SQL command retrieves data from a database?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) UPDATE  
   (b) DELETE  
   (c) SELECT  
   (d) INSERT

   answer: c — SELECT  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) SELECT.** SELECT is the SQL command that reads (retrieves) data from one or more tables.

   A query is a request for data. In SQL every query starts with SELECT, followed by the columns you want and FROM with the table name:

   ```sql
   SELECT name, gpa FROM students;
   ```

   SELECT only reads. It never changes the data stored in the table.

   Why the other options are wrong:
   - **(a) UPDATE** changes values in existing rows.
   - **(b) DELETE** removes rows from a table.
   - **(d) INSERT** adds new rows to a table.

   **Remember for the exam:**
   - SELECT belongs to DQL (Data Query Language). Some books put it in DML; GeeksforGeeks lists it as DQL.
   - INSERT, UPDATE and DELETE are DML because they change the data.
   - `SELECT *` means "all columns".
   - The four basic data operations are often called CRUD: Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE).

   </details>

3. **Which SQL clause filters grouped results based on an aggregate condition?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) WHERE  
   (b) ORDER BY  
   (c) HAVING  
   (d) DISTINCT

   answer: c — HAVING  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) HAVING.** HAVING filters groups made by GROUP BY, and its condition can use aggregate functions such as COUNT() or SUM().

   An *aggregate function* takes many rows and returns one value, like COUNT(), SUM(), AVG(), MAX() and MIN(). GROUP BY puts rows with the same value into groups. After the groups are made, HAVING keeps only the groups that pass a condition:

   ```sql
   SELECT dept, COUNT(*) FROM employee
   GROUP BY dept
   HAVING COUNT(*) > 5;
   ```

   Why the other options are wrong:
   - **(a) WHERE** filters single rows *before* grouping, and it cannot contain an aggregate function.
   - **(b) ORDER BY** only sorts the result; it does not filter.
   - **(d) DISTINCT** removes duplicate rows from the result; it does not test a condition.

   **Remember for the exam:**

   | | WHERE | HAVING |
   |---|---|---|
   | Works on | single rows | groups |
   | Runs | before GROUP BY | after GROUP BY |
   | Aggregate functions allowed? | No | Yes |
   | Used with | SELECT, UPDATE, DELETE | SELECT only |

   - Order inside a query: WHERE, then GROUP BY, then HAVING, then ORDER BY.

   </details>

4. **Which SQL statement removes all rows from a table while retaining the table structure?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) DROP TABLE  
   (b) TRUNCATE TABLE  
   (c) ALTER TABLE  
   (d) CREATE TABLE

   answer: b — TRUNCATE TABLE  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) TRUNCATE TABLE.** TRUNCATE removes every row in one go, but the table, its columns and its constraints stay in place.

   After `TRUNCATE TABLE students;` the table `students` still exists and is empty, ready for new rows. TRUNCATE is a DDL (Data Definition Language) command. It is usually faster than `DELETE` without WHERE for emptying a big table, because it does not remove rows one by one.

   Why the other options are wrong:
   - **(a) DROP TABLE** removes the rows *and* the table structure. The table is gone.
   - **(c) ALTER TABLE** changes the structure (add, drop or change a column); it does not remove rows.
   - **(d) CREATE TABLE** makes a new table.

   **Remember for the exam:**

   | Command | Type | What it removes | WHERE allowed? | Table structure kept? |
   |---|---|---|---|---|
   | DELETE | DML | chosen rows (or all rows) | Yes | Yes |
   | TRUNCATE | DDL | all rows at once | No | Yes |
   | DROP | DDL | the whole table: rows + structure | No | No |

   - TRUNCATE cannot take a WHERE clause; to remove only some rows, use DELETE.

   </details>

5. **If you want to sort the results of a student list query based on their GPA from highest to lowest, which clause would you append?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 352], [Combined Bank Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) GROUP BY GPA ASC  
   (b) ORDER BY GPA DESC  
   (c) SORT BY GPA  
   (d) HAVING GPA HIGHEST

   answer: b — ORDER BY GPA DESC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ORDER BY GPA DESC.** ORDER BY sorts the result rows, and the keyword DESC (descending) puts the biggest value first.

   ```sql
   SELECT name, gpa FROM students
   ORDER BY gpa DESC;
   ```

   By default ORDER BY sorts in ascending order (ASC), from smallest to largest. Writing DESC after the column reverses it, so the highest GPA comes on top.

   Why the other options are wrong:
   - **(a) GROUP BY GPA ASC** groups rows that have the same GPA; it is not a sorting clause, and GROUP BY does not take ASC/DESC in standard SQL.
   - **(c) SORT BY GPA** is not a standard SQL clause.
   - **(d) HAVING GPA HIGHEST** is not valid SQL; HAVING filters groups, and HIGHEST is not a keyword.

   **Remember for the exam:**
   - ASC is the default; DESC must be written.
   - You can sort by many columns: `ORDER BY gpa DESC, name ASC` (ties on GPA are sorted by name).
   - ORDER BY is applied last, after WHERE, GROUP BY, HAVING and SELECT.
   - To get only the top few rows, add `LIMIT n` (MySQL) or `TOP n` (SQL Server).

   </details>

6. **Which SQL command is used to retrieve data from a database?** *[Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) INSERT  
   (b) UPDATE  
   (c) SELECT  
   (d) DELETE

   answer: c — SELECT  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) SELECT.** SELECT reads data from one or more tables and shows it as a result set.

   ```sql
   SELECT * FROM customers WHERE city = 'Dhaka';
   ```

   Here `*` means all columns. SELECT does not change any stored data; it only reads it.

   Why the other options are wrong:
   - **(a) INSERT** adds new rows.
   - **(b) UPDATE** changes values in existing rows.
   - **(d) DELETE** removes rows.

   **Remember for the exam:**
   - SELECT is the only command in DQL (Data Query Language). Older books call it DML.
   - INSERT, UPDATE, DELETE are DML; CREATE, ALTER, DROP, TRUNCATE are DDL; GRANT, REVOKE are DCL; COMMIT, ROLLBACK are TCL.
   - The clauses FROM, WHERE, GROUP BY, HAVING and ORDER BY are parts of a SELECT statement, not separate commands.

   </details>

7. **Which SQL clause is used to filter rows (records) in a query?** *[Senior Officer (IT) 2026 nipu bhai mcq 348], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) SELECT  
   (b) WHERE  
   (c) ORDER BY  
   (d) GROUP BY

   answer: b — WHERE  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) WHERE.** WHERE keeps only the rows that satisfy a condition.

   ```sql
   SELECT * FROM employee WHERE salary > 50000;
   ```

   The database checks the condition for each row. Rows where it is true go into the result; the others are skipped. WHERE works before any grouping, and it is used with SELECT, UPDATE and DELETE.

   Why the other options are wrong:
   - **(a) SELECT** chooses which columns to show, not which rows.
   - **(c) ORDER BY** sorts rows; it does not remove any.
   - **(d) GROUP BY** puts rows into groups; filtering those groups is done by HAVING.

   **Remember for the exam:**
   - WHERE filters rows; HAVING filters groups.
   - WHERE cannot use aggregate functions like COUNT() or SUM(); HAVING can.
   - Operators used in WHERE: `=`, `<>`, `>`, `<`, `BETWEEN`, `IN`, `LIKE`, `IS NULL`, `AND`, `OR`, `NOT`.
   - Without WHERE, `UPDATE` or `DELETE` changes every row in the table.

   </details>

8. **Which symbol is used as a wildcard in SQL LIKE operator?** *[Senior Officer (IT) 2026 nipu bhai mcq 348], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) #  
   (b) %  
   (c) &  
   (d) @

   answer: b — %  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) %.** In the LIKE operator, `%` stands for zero or more characters.

   LIKE searches for a pattern inside text. A *wildcard* is a special symbol that can stand for other characters:

   ```sql
   SELECT * FROM students WHERE name LIKE 'Ra%';
   ```

   This finds every name that starts with "Ra", such as Rahim, Rakib or just "Ra".

   Why the other options are wrong:
   - **(a) #**, **(c) &** and **(d) @** have no wildcard meaning in standard SQL LIKE.

   **Remember for the exam:**

   | Wildcard | Meaning | Example | Matches |
   |---|---|---|---|
   | `%` | zero or more characters | `'a%t'` | at, ant, apricot |
   | `_` | exactly one character | `'_at'` | cat, bat |
   | `[ ]` | any one character in the list (SQL Server) | `'[bc]at'` | bat, cat |
   | `-` inside `[ ]` | a range (SQL Server) | `'[a-c]%'` | starts with a, b or c |

   - `'%abc%'` means "contains abc anywhere".
   - MS Access uses `*` and `?` instead of `%` and `_`.

   </details>

9. **Which SQL command is used to give user permission to access a table?** *[Senior Officer (IT) 2026 nipu bhai mcq 346], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) GRANT  
   (b) REVOKE  
   (c) COMMIT  
   (d) CREATE

   answer: a — GRANT  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) GRANT.** GRANT gives a user a privilege (permission), such as the right to read or change a table.

   ```sql
   GRANT SELECT, INSERT ON employee TO rahim;
   ```

   A *privilege* is a right to do something on a database object. GRANT and REVOKE together form DCL (Data Control Language), the group of commands that controls who can access what.

   Why the other options are wrong:
   - **(b) REVOKE** does the opposite: it takes a granted permission back, e.g. `REVOKE INSERT ON employee FROM rahim;`.
   - **(c) COMMIT** saves the changes of a transaction permanently; it is TCL.
   - **(d) CREATE** makes a new object like a table; it is DDL.

   **Remember for the exam:**
   - DCL = GRANT + REVOKE.
   - TCL (Transaction Control Language) = COMMIT, ROLLBACK, SAVEPOINT.
   - `WITH GRANT OPTION` lets the receiving user pass the same permission on to others.
   - Common privileges: SELECT, INSERT, UPDATE, DELETE, ALL PRIVILEGES.

   </details>

10. **After groups have been established, SQL applies predicates in the HAVING Clause, allowing aggregate functions to be used.** *[Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) Having  
   (b) Where  
   (c) With  
   (d) Select

   answer: a — Having  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Having.** HAVING is the clause that applies a condition after GROUP BY has formed the groups, and it may use aggregate functions.

   The question is a fill-in-the-blank: SQL first builds groups with GROUP BY, then checks the HAVING condition on each group. Because a group holds many rows, the condition is usually an aggregate such as `COUNT(*) > 3` or `AVG(salary) > 40000`.

   ```sql
   SELECT dept, AVG(salary) FROM employee
   GROUP BY dept
   HAVING AVG(salary) > 40000;
   ```

   Why the other options are wrong:
   - **(b) Where** works on single rows *before* grouping and cannot contain aggregate functions.
   - **(c) With** starts a Common Table Expression (a named temporary result); it is not a filter on groups.
   - **(d) Select** chooses the output columns; it does not filter groups.

   **Remember for the exam:**
   - Processing order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
   - `WHERE COUNT(*) > 3` is an error; write it in HAVING.
   - HAVING is normally used together with GROUP BY.

   </details>

11. **Which command is used to remove a table?** *[Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) DELETE  
   (b) DROP  
   (c) REMOVE  
   (d) Truncate

   answer: b — DROP  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) DROP.** `DROP TABLE table_name;` removes the whole table: its rows, its columns and its definition.

   DROP is a DDL (Data Definition Language) command because it changes the structure of the database. After a DROP the table no longer exists, so any query on it gives an error.

   Why the other options are wrong:
   - **(a) DELETE** removes rows, but the empty table stays.
   - **(c) REMOVE** is not an SQL command.
   - **(d) Truncate** removes all rows, but the table structure stays.

   **Remember for the exam:**

   | Command | Type | What it removes | WHERE allowed? | Table structure kept? |
   |---|---|---|---|---|
   | DELETE | DML | chosen rows (or all rows) | Yes | Yes |
   | TRUNCATE | DDL | all rows at once | No | Yes |
   | DROP | DDL | the whole table: rows + structure | No | No |

   - DROP can also remove other objects: `DROP DATABASE`, `DROP VIEW`, `DROP INDEX`.

   </details>

12. **The SQL statement that queries or reads data from a table is –** *[ICB Assistant Programmer 2017, Senior Officer (IT) 2026 nipu bhai mcq 348], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) SELECT.** SELECT is the SQL statement that queries, that is reads, data from a table.

   ```sql
   SELECT * FROM students;
   SELECT name FROM students WHERE gpa > 3.5;
   ```

   A *query* is a question you ask the database. In SQL, every such question is written with SELECT. It only reads data and never changes it.

   Why the other options are wrong:
   - **(b) READ** and **(c) QUERY** are not SQL commands.
   - **(d) None of the above** is wrong because SELECT is correct.

   **Remember for the exam:**
   - SELECT is the only DQL (Data Query Language) command.
   - A full SELECT can have: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.
   - `SELECT DISTINCT col` returns each value only once.

   </details>

13. **Which language is used to manage databases?** *[Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) HTML  
   (b) SQL  
   (c) XML  
   (d) JAVA

   answer: b — SQL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) SQL.** SQL (Structured Query Language) is the standard language for creating, reading, changing and controlling data in a relational database.

   A *relational database* stores data in tables made of rows and columns. SQL lets you define those tables (CREATE), fill and change them (INSERT, UPDATE, DELETE), read them (SELECT) and control access (GRANT, REVOKE). MySQL, Oracle, SQL Server and PostgreSQL all use SQL.

   Why the other options are wrong:
   - **(a) HTML** is a markup language for building web pages.
   - **(c) XML** is a markup language for storing and carrying data as tagged text; it is not used to manage a database.
   - **(d) JAVA** is a general-purpose programming language. It can talk to a database (through JDBC), but it sends SQL to do so.

   **Remember for the exam:**
   - SQL is a *declarative* language: you say what you want, not how to get it.
   - SQL is standardized by ANSI and ISO.
   - SQL sub-languages: DDL, DML, DQL, DCL, TCL.
   - NoSQL databases (e.g. MongoDB) do not use tables in the same way.

   </details>

14. **Which one of the following is not a command/keyword in SQL?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) REMOVE  
   (b) ORDER BY  
   (c) SELECT  
   (d) WHERE

   answer: a — REMOVE  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) REMOVE.** REMOVE is not an SQL keyword. To take rows out of a table SQL uses DELETE, and to take a whole table out it uses DROP.

   Why the other options are SQL keywords:
   - **(b) ORDER BY** sorts the result rows.
   - **(c) SELECT** reads data from tables.
   - **(d) WHERE** filters rows with a condition.

   **Remember for the exam:**
   - Words that look right but are **not** SQL commands: REMOVE, ERASE, SORT BY, ALIGN BY, READ, QUERY.
   - Real commands for removing things: DELETE (rows), TRUNCATE (all rows), DROP (whole object).
   - Real clauses: FROM, WHERE, GROUP BY, HAVING, ORDER BY.

   </details>

15. **Answer the following questions, Assume table name: Employee** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 25 April, 2025 Exam Taker: BPSC; Lab [bitbox it book 44]]*
   a. Find the details of employees whose name starts with "A".
   b. Find the details employes whose name ended with "y".
   c. Find the name and phone of employees who lives in "Savar"?
   d. Find the name, phone number and salary of employees whose salary is greater than 40000 tk and who live in "Dhaka"? e. Find all the details of employees, displaying the name as "My Name", who live in "Savar".

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: the five queries below.** The question gives no column names, so we assume the `Employee` table has the columns `name`, `phone`, `salary` and `address`.

   The *LIKE* operator matches text against a pattern. The wildcard `%` means "zero or more characters". So `'A%'` means "starts with A" and `'%y'` means "ends with y". An *alias* (`AS`) gives a column a new name in the result.

   ```sql
   -- a. Name starts with "A"
   SELECT * FROM Employee WHERE name LIKE 'A%';

   -- b. Name ends with "y"
   SELECT * FROM Employee WHERE name LIKE '%y';

   -- c. Name and phone of employees who live in Savar
   SELECT name, phone FROM Employee WHERE address = 'Savar';

   -- d. Salary above 40000 and living in Dhaka
   SELECT name, phone, salary FROM Employee
   WHERE salary > 40000 AND address = 'Dhaka';

   -- e. All details, with name shown as "My Name", for Savar
   SELECT name AS "My Name", phone, salary, address
   FROM Employee WHERE address = 'Savar';
   ```

   Notes:
   - In (d) both conditions must hold, so we join them with `AND`.
   - In (e), `SELECT *` cannot rename one column, so list the columns and put `AS "My Name"` after `name`. Double quotes are needed because the alias has a space (MySQL also accepts back-ticks or single quotes).
   - If the address column could hold a longer text such as "Savar, Dhaka", use `address LIKE '%Savar%'` instead of `=`.

   **Remember for the exam**
   - `%` = any number of characters; `_` = exactly one character. `'_a%'` = second letter is a.
   - `NOT LIKE` gives the opposite match.
   - `WHERE` filters rows; `AND` needs both conditions, `OR` needs at least one.
   - `BETWEEN 30000 AND 50000` is inclusive of both ends.
   - Column alias: `column AS alias`; table alias: `FROM Employee e`.

   </details>

16. **Which clause is executed first in an SQL query?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 347], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) WHERE  
   (b) SELECT  
   (c) FROM  
   (d) ORDER BY

   answer: c — FROM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) FROM.** In the logical order of a query, the database first runs FROM to find the table(s) the rows come from; everything else works on those rows.

   We write SELECT first, but the database cannot pick columns until it knows which table to read. So the logical steps are:

   | Step | Clause | What happens |
   |---|---|---|
   | 1 | FROM (+ JOIN) | pick the source table(s) |
   | 2 | WHERE | filter single rows |
   | 3 | GROUP BY | make groups |
   | 4 | HAVING | filter groups |
   | 5 | SELECT | choose columns, compute values |
   | 6 | DISTINCT | remove duplicate rows |
   | 7 | ORDER BY | sort the result |
   | 8 | LIMIT / OFFSET | keep only some rows |

   ![A SELECT query with nested boxes: FROM orders is boxed first, then the WHERE conditions, then GROUP BY, then SELECT, and ORDER BY in the outermost box](images/database-sql-logical-order-of-execution.webp)
   *Figure: The database starts from the innermost box (FROM) and works outward, so ORDER BY is applied last. Source: GeeksforGeeks.*

   This is the *logical* order. The query optimizer may choose a different physical plan, but the result must be the same as this order.

   Why the other options are wrong:
   - **(a) WHERE** runs second, after FROM has supplied the rows.
   - **(b) SELECT** runs late, after WHERE, GROUP BY and HAVING.
   - **(d) ORDER BY** runs near the very end.

   **Remember for the exam:**
   - A column alias made in SELECT cannot be used in WHERE (WHERE runs before SELECT), but it can be used in ORDER BY.
   - Aggregate conditions go in HAVING because WHERE runs before grouping.

   </details>

17. **Which of the following is a DML (Data Manipulation Language) command?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 345], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) CREATE  
   (b) DELETE  
   (c) DROP  
   (d) ALTER

   answer: b — DELETE  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) DELETE.** DELETE changes the data inside a table (it removes rows), so it belongs to DML, Data Manipulation Language.

   SQL commands fall into groups by what they work on. DML commands work on the *rows* (the data). DDL (Data Definition Language) commands work on the *structure*, such as the table itself.

   ![Tree chart of SQL command types: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT) and DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *Figure: The five groups of SQL commands. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) CREATE** makes a new table or other object, so it is DDL.
   - **(c) DROP** removes a whole object, so it is DDL.
   - **(d) ALTER** changes a table's structure, so it is DDL.

   **Remember for the exam:**

   | Category | Full form | Commands | Works on |
   |---|---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME | structure (tables, schemas) |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE | rows (data) |
   | DQL | Data Query Language | SELECT | reads rows |
   | DCL | Data Control Language | GRANT, REVOKE | user permissions |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT | transactions |

   - TRUNCATE removes rows but is still DDL.
   - Some textbooks count SELECT as DML; GeeksforGeeks lists it as DQL.

   </details>

18. **Which of the following is a command of Data Definition Language (DDL)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 345], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) SELECT  
   (b) INSERT  
   (c) UPDATE  
   (d) CREATE

   answer: d — CREATE  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) CREATE.** CREATE defines a new database object such as a table, view or index, so it is a DDL (Data Definition Language) command.

   DDL commands describe the *shape* of the database: what tables exist and what columns they have. They do not deal with the individual rows.

   ```sql
   CREATE TABLE student (id INT PRIMARY KEY, name VARCHAR(50));
   ```

   Why the other options are wrong:
   - **(a) SELECT** reads rows; it is DQL (or DML in some books).
   - **(b) INSERT** adds rows; it is DML.
   - **(c) UPDATE** changes values in rows; it is DML.

   **Remember for the exam:**

   | Category | Full form | Commands | Works on |
   |---|---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME | structure (tables, schemas) |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE | rows (data) |
   | DQL | Data Query Language | SELECT | reads rows |
   | DCL | Data Control Language | GRANT, REVOKE | user permissions |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT | transactions |

   - Easy trick: if the command changes the *table*, it is DDL; if it changes the *rows*, it is DML.

   </details>

19. **Which statements are used to create the database structure?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) DML  
   (b) DDL  
   (c) BNF  
   (d) None of these

   answer: b — DDL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) DDL.** Data Definition Language statements build and change the structure of the database: tables, columns, keys, views and indexes.

   The *structure* (also called the schema) is the design of the database, like the empty form before anyone fills it in. DDL commands such as CREATE, ALTER and DROP set up that design.

   ```sql
   CREATE TABLE account (acc_no INT PRIMARY KEY, balance DECIMAL(10,2));
   ALTER TABLE account ADD branch VARCHAR(30);
   ```

   Why the other options are wrong:
   - **(a) DML** (Data Manipulation Language) inserts, updates and deletes rows; it fills the structure, it does not build it.
   - **(c) BNF** (Backus-Naur Form) is a notation for writing the grammar of a programming language; it has nothing to do with creating tables.
   - **(d) None of these** is wrong because DDL is correct.

   **Remember for the exam:**
   - DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT.
   - DML: INSERT, UPDATE, DELETE.
   - DQL: SELECT. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK, SAVEPOINT.
   - The DDL compiler stores the structure definitions in the *data dictionary* (metadata, "data about data").

   </details>

20. **Which of the following is not a DDL statement?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) Create  
   (b) Alter  
   (c) Drop  
   (d) Select

   answer: d — Select  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Select.** SELECT only reads data, so it is DQL (Data Query Language), or DML in some textbooks. It is not DDL.

   DDL (Data Definition Language) commands change the structure of the database, not the data in it. CREATE makes a new object, ALTER changes an object, and DROP removes an object. SELECT changes nothing at all.

   Why the other options are wrong (they are DDL):
   - **(a) Create** makes a new table, view or index.
   - **(b) Alter** changes an existing table, e.g. adds a column.
   - **(c) Drop** deletes a table or other object completely.

   **Remember for the exam:**
   - DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME.
   - DML: INSERT, UPDATE, DELETE.
   - DQL: SELECT.
   - DCL: GRANT, REVOKE.
   - TCL: COMMIT, ROLLBACK, SAVEPOINT.
   - Under either classification, SELECT is never DDL.

   </details>

21. **Which clause is required in an SQL query for getting information from a database?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Update  
   (b) Select  
   (c) Create  
   (d) Isolation

   answer: b — Select  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Select.** A query that gets information from a database must contain a SELECT clause, which names the columns you want back.

   ```sql
   SELECT name, salary FROM employee WHERE dept = 'IT';
   ```

   Every other clause is added only when needed. WHERE, GROUP BY, HAVING and ORDER BY are optional; SELECT is the one part a retrieval query cannot do without.

   Why the other options are wrong:
   - **(a) Update** changes existing data; it does not return information.
   - **(c) Create** builds a new database object such as a table.
   - **(d) Isolation** is not a clause. It is one of the ACID properties of transactions (transactions do not disturb each other).

   **Remember for the exam:**
   - Basic query shape: `SELECT columns FROM table [WHERE ...] [GROUP BY ...] [HAVING ...] [ORDER BY ...]`.
   - `SELECT *` returns all columns.
   - ACID = Atomicity, Consistency, Isolation, Durability.

   </details>

22. **Which statements are used to create the database structure?[ ডাটাবেজের গঠন বা কাঠামো (Structure) তৈরি করতে কোন স্টেটমেন্টগুলো ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) DML  
   (b) DDL  
   (c) BNF  
   (d) None of these

   answer: b — DDL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) DDL.** *Data Definition Language* statements such as `CREATE`, `ALTER` and `DROP` create and change the structure of a database: tables, columns, indexes, views and schemas.

   SQL commands are grouped by what they work on. DDL works on the **structure** (the schema), not on the data inside. For example:

   ```sql
   CREATE TABLE Student (id INT PRIMARY KEY, name VARCHAR(50));
   ALTER TABLE Student ADD email VARCHAR(100);
   ```

   The first line builds a new table; the second changes its structure by adding a column. Neither line puts any student data in.

   Why the others are wrong:
   - **(a) DML (Data Manipulation Language):** `INSERT`, `UPDATE`, `DELETE` change the rows inside tables, not the structure.
   - **(c) BNF (Backus-Naur Form):** a notation for writing the grammar of programming languages; it is not an SQL statement type.
   - **(d) None of these:** wrong, because DDL is correct.

   **Remember for the exam**

   | Group | Full form | Commands |
   |---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE |
   | DQL | Data Query Language | SELECT |
   | DCL | Data Control Language | GRANT, REVOKE |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT |

   - DDL commands auto-commit in most databases, so they cannot be rolled back.
   - The database's structure description is stored in the *data dictionary*.

   </details>

23. **Which of the following is not a DDL statement?[ নিচের কোনটি একটি DDL স্টেটমেন্ট নয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) Create  
   (b) Alter  
   (c) Drop  
   (d) Select

   answer: d — Select  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Select.** `SELECT` only reads data from tables, so it is a query (DQL, often counted under DML), not a DDL statement. `CREATE`, `ALTER` and `DROP` are all DDL.

   *DDL (Data Definition Language)* is the part of SQL that defines or changes the **structure** of database objects. `SELECT` does not change any structure; it just returns rows:

   ```sql
   SELECT name FROM Student WHERE id = 5;
   ```

   Why the others are DDL (so they are wrong choices):
   - **(a) Create:** makes a new database object, e.g. `CREATE TABLE`.
   - **(b) Alter:** changes an existing object's structure, e.g. adds or drops a column.
   - **(c) Drop:** removes the whole object, structure and data, from the database.

   Some books put `SELECT` in DML and others give it its own group, DQL (Data Query Language). Either way, it is not DDL.

   **Remember for the exam**
   - DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT.
   - DML: INSERT, UPDATE, DELETE (MERGE in some systems).
   - DQL: SELECT. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK, SAVEPOINT.
   - `DROP` removes the table itself; `TRUNCATE` (DDL) removes all rows but keeps the table and cannot be rolled back in most systems; `DELETE` (DML) removes chosen rows and can be rolled back.

   </details>

24. **Which clause is required in an SQL query for getting information from a database?[ ডাটাবেজ থেকে তথ্য পাওয়ার জন্য SQL কুয়েরিতে কোন ক্লজটি প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Update  
   (b) Select  
   (c) Create  
   (d) Isolation

   answer: b — Select  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Select.** The **SELECT** clause is required in every SQL query that reads data from a database, because it names the columns you want back.

   **SQL** (Structured Query Language) is the language used to talk to relational databases. A *query* is a request for data. The basic shape is:

   ```sql
   SELECT name, salary
   FROM employees
   WHERE salary > 50000;
   ```

   Here `SELECT` lists the columns, `FROM` names the table and `WHERE` filters rows. `SELECT` returns a *result set* — a set of rows from one or more tables. Without `SELECT`, nothing is retrieved.

   **Why the other options are wrong:**
   - **Update** — changes existing data; it does not retrieve it.
   - **Create** — makes a new database object such as a table (`CREATE TABLE`).
   - **Isolation** — not a clause; it is the "I" in ACID, a property of transactions.

   **Remember for the exam:**

   | Command | Category | Job |
   |---|---|---|
   | SELECT | DQL / DML | read data |
   | INSERT, UPDATE, DELETE | DML | change data |
   | CREATE, ALTER, DROP, TRUNCATE | DDL | change structure |
   | GRANT, REVOKE | DCL | permissions |
   | COMMIT, ROLLBACK | TCL | transactions |

   - Clause order: `SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY`.

   </details>

25. **Query.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: cannot be determined.** The question text here is only the single word "Query." The actual task — most likely a set of tables with SQL queries to write — was lost when the paper was copied, so no answer can be given.

   For written exams of this kind (BUET-set papers for power and gas companies), a "Query" question usually gives one or more tables and asks for SQL statements. The patterns most often asked are:

   ```sql
   -- select with a condition
   SELECT name, salary FROM Employee WHERE dept = 'Sales';

   -- count rows per group
   SELECT dept, COUNT(*) FROM Employee GROUP BY dept;

   -- filter on a group total
   SELECT dept FROM Employee GROUP BY dept HAVING COUNT(*) >= 5;

   -- join two tables
   SELECT e.name, d.dept_name
   FROM Employee e JOIN Department d ON e.dept_id = d.dept_id;

   -- second highest salary
   SELECT MAX(salary) FROM Employee
   WHERE salary < (SELECT MAX(salary) FROM Employee);
   ```

   **Remember for the exam**

   - Order of clauses: `SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY`.
   - `WHERE` filters rows before grouping; `HAVING` filters groups after grouping, so aggregates like `COUNT` and `SUM` go in `HAVING`.
   - `INNER JOIN` keeps only matching rows; `LEFT JOIN` keeps all rows of the left table.

   </details>

26. **Which of the following provides the ability to query information from the database and insert tuples into, delete tuples from, and modify tuples in the database?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) DML (Data Manipulation Language)  
   (b) DDL (Data Definition Language)  
   (c) Query  
   (d) Relational Schema

   answer: a — DML (Data Manipulation Language)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) DML (Data Manipulation Language).** DML is the part of the database language that lets users read and change the data: query rows, insert tuples, delete tuples and modify tuples.

   A *tuple* is one row of a relation (table). The wording of this question follows the classic textbook definition (Silberschatz, *Database System Concepts*), where DML covers retrieval as well as insert, delete and modify. In SQL these are:

   | Task | SQL command |
   |---|---|
   | Query (retrieve) | SELECT |
   | Insert tuples | INSERT |
   | Delete tuples | DELETE |
   | Modify tuples | UPDATE |

   Why the other options are wrong:
   - **(b) DDL** defines the structure (schema) of the database, such as CREATE TABLE; it does not work on tuples.
   - **(c) Query** is only the "read" part. A query alone cannot insert, delete or modify.
   - **(d) Relational Schema** is the design of a table (its name and attributes), not a language.

   **Remember for the exam:**
   - Procedural DML: the user says *what* data and *how* to get it (e.g. relational algebra).
   - Declarative (non-procedural) DML: the user says only *what* data is needed (e.g. SQL).
   - The part of DML that retrieves data is called the *query language*.

   </details>

27. **Which one of the followings sorts rows in SQL?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) SORT BY  
   b) ALIGN BY  
   c) ORDER BY  
   d) GROUP BY

   answer: c — ORDER BY  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) ORDER BY.** ORDER BY sorts the rows of a query result in ascending (ASC, the default) or descending (DESC) order.

   ```sql
   SELECT name, salary FROM employee ORDER BY salary DESC;
   ```

   Why the other options are wrong:
   - **a) SORT BY** is not a standard SQL clause (it exists only in some non-SQL tools such as Hive).
   - **b) ALIGN BY** does not exist in SQL.
   - **d) GROUP BY** collects rows with the same value into groups for aggregate functions like COUNT() or SUM(); its job is grouping, not sorting.

   **Remember for the exam:**
   - ASC is the default; DESC must be written.
   - Several sort keys are allowed: `ORDER BY dept ASC, salary DESC`.
   - ORDER BY is the last clause applied (before LIMIT).
   - GROUP BY + HAVING = grouping and filtering groups; ORDER BY = sorting.

   </details>

28. **CREATE TABLE employee (name VARCHAR, id INTEGER) –What type of statement is this?** *[NPCBL 2023 nipu bhai mcq 345]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity Constraint

   answer: b — DDL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) DDL.** `CREATE TABLE` defines a new table and its columns, so it is a Data Definition Language statement.

   This statement creates an empty table named `employee` with two columns, `name` (text) and `id` (whole number). It adds no rows; it only describes the structure.

   Why the other options are wrong:
   - **(a) DML** (Data Manipulation Language) works on rows: INSERT, UPDATE, DELETE. No rows are touched here.
   - **(c) View** is a virtual table built from a SELECT query (`CREATE VIEW ... AS SELECT ...`). This statement makes a real table, not a view.
   - **(d) Integrity Constraint** is a rule on data, such as PRIMARY KEY, NOT NULL or CHECK. The statement contains no such rule.

   **Remember for the exam:**
   - DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME.
   - DML: INSERT, UPDATE, DELETE. DQL: SELECT.
   - Creating a view (`CREATE VIEW`) is also DDL.
   - Integrity constraints are written *inside* DDL, e.g. `id INTEGER PRIMARY KEY`.

   </details>

29. **CREATE TABLE employee (name VARCHAR, id INTEGER). What type of statement is this?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) DML  
   b) DDL  
   c) View  
   d) Integrity constraint

   answer: b — DDL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) DDL.** `CREATE TABLE` builds a new table structure, so it is a Data Definition Language statement.

   The statement makes a table named `employee` with two columns, `name` and `id`. It defines *what the table looks like*; it does not put any data in it. That is exactly the job of DDL.

   ![Tree chart of SQL command types: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT) and DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *Figure: The five groups of SQL commands. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **a) DML** commands (INSERT, UPDATE, DELETE) change the rows, not the structure.
   - **c) View** is a virtual table made from a query; this statement creates a real base table.
   - **d) Integrity constraint** is a rule such as PRIMARY KEY, NOT NULL or FOREIGN KEY; none appears in this statement.

   **Remember for the exam:**
   - DDL changes structure: CREATE, ALTER, DROP, TRUNCATE.
   - DML changes data: INSERT, UPDATE, DELETE.
   - DCL controls access: GRANT, REVOKE.
   - TCL controls transactions: COMMIT, ROLLBACK, SAVEPOINT.

   </details>

30. **Which one of the following sorts rows in SQL?** *[NPCBL (Software) 2023 nipu bhai mcq 347], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) SORT BY  
   (b) ALIGN BY  
   (c) ORDER BY  
   (d) GROUP BY

   answer: c — ORDER BY  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) ORDER BY.** ORDER BY sorts the result rows in ascending order (`ASC`, the default) or descending order (`DESC`).

   ```sql
   SELECT * FROM student ORDER BY cgpa DESC, name;
   ```

   This lists students from highest CGPA to lowest; students with the same CGPA are sorted by name A to Z.

   Why the other options are wrong:
   - **(a) SORT BY** is not a standard SQL clause.
   - **(b) ALIGN BY** is not an SQL clause at all.
   - **(d) GROUP BY** gathers rows with the same value into groups so aggregate functions (COUNT, SUM, AVG) can work on each group. It is meant for grouping, not sorting.

   **Remember for the exam:**
   - Default order is ascending.
   - You can sort by a column number too: `ORDER BY 2` sorts by the second selected column.
   - ORDER BY runs after SELECT, so it can use a column alias.
   - NULL values come first in ascending order in some systems (e.g. MySQL) and last in others (e.g. Oracle).

   </details>

31. **To remove a relational table from SQL database, we use ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) Delete  
   (খ) Purge  
   (গ) Remove  
   (ঘ) Drop

   answer: ঘ — Drop  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) Drop.** `DROP TABLE table_name;` removes a relational table completely: its rows, its columns and its definition.

   DROP is a DDL (Data Definition Language) command because it changes the structure of the database. After DROP, the table no longer exists.

   Why the other options are wrong:
   - **(ক) Delete** removes rows only; the empty table stays in the database.
   - **(খ) Purge** is not a standard SQL command for removing a table. (Oracle uses `DROP TABLE ... PURGE` to skip its recycle bin, but the command is still DROP.)
   - **(গ) Remove** is not an SQL command.

   **Remember for the exam:**

   | Command | Type | What it removes | WHERE allowed? | Table structure kept? |
   |---|---|---|---|---|
   | DELETE | DML | chosen rows (or all rows) | Yes | Yes |
   | TRUNCATE | DDL | all rows at once | No | Yes |
   | DROP | DDL | the whole table: rows + structure | No | No |

   </details>

32. **Which of the following command is a type of Data Definition language command?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
    a) Create  
    b) Update  
    c) Deleted  
    d) Select  

   answer: a — Create  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Create.** CREATE defines a new database object such as a table, view or index, so it is a Data Definition Language (DDL) command.

   DDL commands work on the structure of the database. DML (Data Manipulation Language) commands work on the data inside that structure.

   Why the other options are wrong:
   - **b) Update** changes values in existing rows, so it is DML.
   - **c) Deleted** is not a command name; the real command DELETE removes rows, so it is DML.
   - **d) Select** reads rows, so it is DQL (or DML in some books).

   **Remember for the exam:**
   - DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME.
   - DML: INSERT, UPDATE, DELETE.
   - DQL: SELECT.
   - DCL: GRANT, REVOKE.
   - TCL: COMMIT, ROLLBACK, SAVEPOINT.

   </details>

33. **Which one is the correct SQL statement to find the second highest mark from STUDENT database contains the marks of all students?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MAX(marks) from *STUDENT*  
   b) Select MAX(marks) from *STUDENT* WHERE marks IN (select MAX(marks) from *STUDENT*  
   c) select MAX(marks) from *STUDENT*  
   d) select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MIN(marks) from *STUDENT*

   answer: a — Select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MAX(marks) from *STUDENT*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) `SELECT MAX(marks) FROM STUDENT WHERE marks NOT IN (SELECT MAX(marks) FROM STUDENT)`.** It removes the top mark first, then takes the maximum of the marks that are left, which is the second highest mark.

   Let us trace it on a small table. Marks: 90, 85, 90, 70, 60.

   - Step 1: The inner query `SELECT MAX(marks) FROM STUDENT` returns 90.
   - Step 2: `WHERE marks NOT IN (90)` keeps 85, 70, 60. Both rows with 90 are removed, so duplicates of the top mark do not cause a problem.
   - Step 3: `MAX(marks)` of 85, 70, 60 is **85**, the second highest.

   ```sql
   SELECT MAX(marks) FROM STUDENT
   WHERE marks NOT IN (SELECT MAX(marks) FROM STUDENT);
   ```

   Why the other options are wrong:
   - **b)** `IN (SELECT MAX ...)` keeps only the highest mark, so it returns 90, the highest, not the second highest.
   - **c)** Plain `SELECT MAX(marks)` returns the highest mark.
   - **d)** Removing the *lowest* mark and then taking MAX still gives the highest mark (90).

   **Remember for the exam:**
   - Same idea with `<`: `SELECT MAX(marks) FROM STUDENT WHERE marks < (SELECT MAX(marks) FROM STUDENT);`
   - MySQL: `SELECT DISTINCT marks FROM STUDENT ORDER BY marks DESC LIMIT 1 OFFSET 1;`
   - Nth highest with a window function: `DENSE_RANK() OVER (ORDER BY marks DESC)` and keep rank = N.

   </details>

34. **Let transaction T1 has obtained a shared mode lock S on data item Q and transaction T2 has obtained an exclusive mode lock X on data item R. Consider the following statement. I: T1 can read Q but cannot write Q. II: T2 can read R but cannot write R. Which of the above statements is / are valid?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
    a) Only I  
    b) Only II  
    c) Both I and II  
    d) Neither I nor II

   answer: a — Only I  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Only I.** A shared lock lets a transaction read the item but not write it, so statement I is true. An exclusive lock lets the transaction both read *and* write, so statement II ("cannot write R") is false.

   A *lock* is a mark a transaction puts on a data item so other transactions cannot use it in a conflicting way. In lock-based concurrency control there are two modes:

   - **Shared lock (S)** — a read-only lock. T1 holding S on Q may read Q but may not change it. Other transactions may also take S on Q at the same time.
   - **Exclusive lock (X)** — a read-write lock. T2 holding X on R may read and write R. While it holds X, no other transaction can get any lock on R.

   Why the other options are wrong:
   - **b) Only II** is wrong because II is false: an X lock does allow writing.
   - **c) Both I and II** is wrong because II is false.
   - **d) Neither I nor II** is wrong because I is true.

   **Remember for the exam:**

   | Held \ Requested | S | X |
   |---|---|---|
   | S | Granted (compatible) | Wait |
   | X | Wait | Wait |

   - Only S with S is compatible.
   - Upgrading S to X = lock conversion (upgrade); X to S = downgrade.
   - Two-Phase Locking (2PL): a growing phase (only acquire locks), then a shrinking phase (only release locks); it guarantees conflict-serializable schedules.

   </details>

35. **Which of the following is not a DDL command?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Create  
   b) Drop  
   c) Alter  
   d) Update

   answer: d — Update  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Update.** UPDATE changes the values stored in existing rows, so it is a DML (Data Manipulation Language) command, not DDL.

   DDL (Data Definition Language) commands change the structure of the database. DML commands change the data inside it.

   ```sql
   UPDATE employee SET salary = 60000 WHERE id = 7;   -- DML: changes data
   ALTER TABLE employee ADD email VARCHAR(50);         -- DDL: changes structure
   ```

   Why the other options are wrong (they are DDL):
   - **a) Create** makes a new table or other object.
   - **b) Drop** removes a table or other object completely.
   - **c) Alter** changes the structure of an existing table.

   **Remember for the exam:**
   - Do not mix up ALTER (DDL, changes columns) and UPDATE (DML, changes values).
   - DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME.
   - DML: INSERT, UPDATE, DELETE.
   - DQL: SELECT. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK, SAVEPOINT.

   </details>

36. **When three or more AND & OR conditions are combined, it is easier to use the SQL keyword(s):** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) LIKE only  
   b) IN only  
   c) NOT IN only  
   d) Both IN and NOT IN

   answer: d — Both IN and NOT IN  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Both IN and NOT IN.** `IN` replaces a long chain of `OR` conditions, and `NOT IN` replaces a long chain of `AND ... <>` conditions, so the query becomes short and easy to read.

   When you test one column against many values, the plain way is to repeat the column again and again:

   ```sql
   -- long way
   WHERE city = 'Dhaka' OR city = 'Khulna' OR city = 'Sylhet'
   -- short way
   WHERE city IN ('Dhaka', 'Khulna', 'Sylhet')

   -- long way
   WHERE city <> 'Dhaka' AND city <> 'Khulna' AND city <> 'Sylhet'
   -- short way
   WHERE city NOT IN ('Dhaka', 'Khulna', 'Sylhet')
   ```

   `IN` is true when the value matches **any** item in the list. `NOT IN` is true when the value matches **none** of them. Both give the same result as the long form, with less typing and fewer chances of mistakes with brackets.

   **Why the other options are wrong**
   - **a) LIKE only** – `LIKE` does pattern matching with `%` and `_`; it does not shorten a list of conditions.
   - **b) IN only** – only half the answer; it handles OR-chains but not AND-chains of "not equal".
   - **c) NOT IN only** – also only half; it handles AND-chains but not OR-chains.

   **Remember for the exam**
   - `IN` = many `OR`s; `NOT IN` = many `AND <>`s.
   - `IN` can take a subquery: `WHERE id IN (SELECT id FROM orders)`.
   - Trap: if the `NOT IN` list or subquery contains a NULL, the condition is never true and **no rows** are returned.
   - `BETWEEN 10 AND 20` replaces `x >= 10 AND x <= 20` (both ends included).
   - Precedence: `NOT` > `AND` > `OR`; use brackets when mixing them.

   </details>

37. **How to select all data from student table starting the name from letter 'r'?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) SELECT * FROM student WHERE name LIKE 'r%';  
   b) SELECT * FROM student WHERE name LIKE '%r%';  
   c) SELECT * FROM student WHERE name LIKE '%r';  
   d) SELECT * FROM student WHERE name LIKE '_r%';

   answer: a — SELECT * FROM student WHERE name LIKE 'r%';  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) `SELECT * FROM student WHERE name LIKE 'r%';`** The pattern `'r%'` means "the letter r, followed by anything", so it matches every name that **starts** with r.

   `LIKE` compares text with a *pattern* instead of an exact value. A pattern uses two *wildcards* (special characters that stand for other characters):
   - `%` – any number of characters, even zero.
   - `_` – exactly one character.

   So `'r%'` matches `rahim`, `rana` and even just `r`. `SELECT *` returns all columns of those rows.

   **Why the other options are wrong**
   - **b) `'%r%'`** – matches names that have r **anywhere** (like `karim`), not only at the start.
   - **c) `'%r'`** – matches names that **end** with r (like `kabir`).
   - **d) `'_r%'`** – matches names whose **second** letter is r (like `arif`).

   **Remember for the exam**

   | Pattern | Matches | Example match |
   |---|---|---|
   | `'r%'` | starts with r | `rahim` |
   | `'%r'` | ends with r | `kabir` |
   | `'%r%'` | has r anywhere | `karim` |
   | `'_r%'` | r is the 2nd letter | `arif` |
   | `'r___'` | starts with r, exactly 4 letters | `rana` |

   - `NOT LIKE` gives the opposite rows.
   - Case sensitivity depends on the DBMS: MySQL and SQL Server usually ignore case; PostgreSQL and Oracle do not (PostgreSQL has `ILIKE` for case-insensitive matching).
   - MS Access uses `*` and `?` instead of `%` and `_`.

   </details>

38. **Which of the following are the five built-in functions provided by SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) COUNT, SUM, AVG, MAX, MIN  
   b) SUM, AVG, MIN, MAX, MULT  
   c) SUM, AVG, MULT, DIV, MIN  
   d) SUM, AVG, MIN, MAX, NAME

   answer: a — COUNT, SUM, AVG, MAX, MIN  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) COUNT, SUM, AVG, MAX, MIN.** These are the five standard *aggregate functions* of SQL.

   An aggregate function takes the values of many rows and returns **one** summary value. They are usually used with `GROUP BY` to get one value per group:

   ```sql
   SELECT dept, COUNT(*), AVG(salary), MAX(salary)
   FROM employee
   GROUP BY dept;
   ```

   | Function | What it returns | Counts NULLs? |
   |---|---|---|
   | `COUNT(*)` | number of rows | yes |
   | `COUNT(col)` | number of non-NULL values | no |
   | `SUM(col)` | total of the values | no |
   | `AVG(col)` | average of the values | no |
   | `MAX(col)` / `MIN(col)` | largest / smallest value | no |

   **Why the other options are wrong**
   - **b)** and **c)** – `MULT` and `DIV` are not SQL functions; multiplication and division use the operators `*` and `/`.
   - **d)** – `NAME` is not a function at all.

   **Remember for the exam**
   - Aggregates are allowed in `SELECT` and `HAVING`, **not** in `WHERE`.
   - `SUM` and `AVG` work only on numbers; `COUNT`, `MAX` and `MIN` also work on text and dates.
   - All aggregates except `COUNT(*)` ignore NULL values.
   - `COUNT(DISTINCT col)` counts only different values.

   </details>

39. **What will be the output of the following SQL "Select ROUND (232.420, -2) AS Round Value?** *[Senior Officer (IT) 2021 nipu bhai mcq 366], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 928]*  
   (a) 240  
   (b) 200  
   (c) 233  
   (d) Syntax error

   answer: b — 200  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 200.** A negative second argument makes `ROUND` work on the left side of the decimal point; `-2` rounds to the nearest **hundred**, and 232.420 is nearer to 200 than to 300.

   `ROUND(number, length)` rounds a number:
   - `length` positive → keep that many digits **after** the decimal point.
   - `length` = 0 → round to a whole number.
   - `length` negative → round **before** the decimal point: -1 to tens, -2 to hundreds, -3 to thousands.

   Step by step for `ROUND(232.420, -2)`:
   - Step 1: rounding to hundreds, the candidates are 200 and 300.
   - Step 2: look at the tens digit. It is 3, which is less than 5.
   - Step 3: so round **down** → 200. (SQL Server prints it as `200.000`, keeping the scale.)

   ```sql
   SELECT ROUND(232.420, -1);   -- 230
   SELECT ROUND(232.420, -2);   -- 200
   SELECT ROUND(232.420, 0);    -- 232
   SELECT ROUND(232.420, 1);    -- 232.4
   ```

   **Why the other options are wrong**
   - **(a) 240** – that would be rounding to tens *upward*; to tens the answer is 230 anyway.
   - **(c) 233** – rounding to 0 places gives 232, not 233.
   - **(d) Syntax error** – `ROUND` with a negative length is valid. (Only the alias `Round Value` has a space and would need quotes, like `AS "Round Value"`, but the question is clearly about the rounding.)

   **Remember for the exam**
   - Ties round **away from zero**: `ROUND(1.15, 1)` = 1.2, `ROUND(-1.15, 1)` = -1.2.
   - SQL Server's optional third argument (non-zero) **truncates** instead: `ROUND(150.75, 0, 1)` = 150.
   - `CEIL`/`CEILING` always rounds up, `FLOOR` always down, `TRUNC` (Oracle) just cuts digits.
   - If the negative length is larger than the digits before the point, the result is 0: `ROUND(748.58, -4)` = 0.

   </details>

40. **Consider the following “staff” table** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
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

   **Correct answer: a) `select staff_name || '(' || staff_dep || ')' FROM staff where city = 'Dhaka'`.** `||` is the standard SQL operator that joins (concatenates) strings, and only Riaz lives in Dhaka.

   *Concatenation* means sticking strings end to end. To build `Riaz(CSE)` we need four pieces joined in order, with `||` between **every** pair:

   ```sql
   staff_name || '(' || staff_dep || ')'
   --  'Riaz'  +  '('  +   'CSE'   +  ')'   =  'Riaz(CSE)'
   ```

   The `WHERE city = 'Dhaka'` filter keeps only Riaz's row, so the output is exactly `Riaz(CSE)`.

   **Why the other options are wrong**
   - **b)** – `||` is missing after `staff_name`, and `==` is not a valid SQL comparison; SQL uses a single `=`.
   - **c)** – `||` is missing between `staff_dep` and `')'`, and there is a stray `||` just before `FROM`, so it is a syntax error.
   - **d)** – the syntax is fine, but `city = 'Rajshahi'` selects Toha and prints `Toha(EEE)`.

   **Remember for the exam**

   | DBMS | How to join strings |
   |---|---|
   | Standard SQL, Oracle, PostgreSQL, SQLite | `'a' \|\| 'b'` |
   | MySQL | `CONCAT('a', 'b')` (`\|\|` means OR by default) |
   | SQL Server | `'a' + 'b'` or `CONCAT('a', 'b')` |

   - Oracle's `CONCAT()` takes only **two** arguments, so for three or more pieces `||` is easier.
   - In SQL, `=` compares values. `==` is not valid SQL.
   - String literals use **single quotes** (`'Dhaka'`); double quotes are for identifiers (names).

   </details>

41. **উল্লেখিত কোনটি Database aggregate এর function?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 349]*  
   A) where  
   B) sum  
   C) select  
   D) from

   answer: B — sum  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) sum.** `SUM` is an aggregate function: it adds up the values of many rows and returns one total. `WHERE`, `SELECT` and `FROM` are clauses (parts of a statement), not functions.

   An *aggregate function* works on a **group of rows** and gives back a **single** value. For example:

   ```sql
   SELECT SUM(salary) FROM employee;   -- one number: total salary
   ```

   A *clause* is just a part of the SQL sentence. `SELECT` says which columns to show, `FROM` says which table to read, and `WHERE` says which rows to keep. They do not calculate anything.

   **Why the other options are wrong**
   - **A) where** – a clause that filters rows. Aggregate functions are not even allowed inside it.
   - **C) select** – the statement/clause that reads data, not a function.
   - **D) from** – the clause that names the table(s).

   **Remember for the exam**

   | Function | What it returns | Counts NULLs? |
   |---|---|---|
   | `COUNT(*)` | number of rows | yes |
   | `COUNT(col)` | number of non-NULL values | no |
   | `SUM(col)` | total of the values | no |
   | `AVG(col)` | average of the values | no |
   | `MAX(col)` / `MIN(col)` | largest / smallest value | no |

   - Aggregates go in `SELECT` or `HAVING`, never in `WHERE`.
   - Use `GROUP BY` to get one aggregate value per group.

   </details>

42. **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) BETWEEN  
   B) ANY  
   C) IN  
   D) COMPARE

   answer: B — ANY  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) ANY.** `ANY` is a comparison operator: it compares one value with every value in a list or subquery and is true if the comparison holds for **at least one** of them.

   In Oracle's SQL reference, the *comparison conditions* are `=`, `<>`/`!=`, `<`, `>`, `<=`, `>=`, together with `ANY`/`SOME` and `ALL`, which extend a normal comparison to many values. `ANY` is always written after a comparison sign:

   ```sql
   SELECT name FROM employee
   WHERE salary > ANY (SELECT salary FROM employee WHERE dept = 'HR');
   ```

   This finds employees who earn more than **at least one** HR employee (that is, more than the lowest HR salary).

   The question is a little ambiguous, because `BETWEEN` and `IN` also test values. But standard references list them as separate *range* and *membership* conditions, while `ANY` belongs to the comparison operators themselves.

   **Why the other options are wrong**
   - **A) BETWEEN** – checks whether a value lies in a range; it is a range condition.
   - **C) IN** – checks whether a value is in a list; it is a membership condition.
   - **D) COMPARE** – not an SQL keyword at all.

   **Remember for the exam**

   | Operator / condition | Job | Example |
   |---|---|---|
   | `=`, `<>`/`!=`, `<`, `>`, `<=`, `>=` | simple comparison | `salary > 5000` |
   | `ANY` / `SOME` | true if the comparison holds for **at least one** value | `salary > ANY (SELECT ...)` |
   | `ALL` | true if the comparison holds for **every** value | `salary > ALL (SELECT ...)` |
   | `BETWEEN a AND b` | range test (both ends included) | `age BETWEEN 18 AND 30` |
   | `IN (...)` | membership in a list | `city IN ('Dhaka','Khulna')` |
   | `LIKE` | pattern match | `name LIKE 'r%'` |

   - `= ANY` works like `IN`; `<> ALL` works like `NOT IN`.
   - `> ANY` means "greater than the smallest"; `> ALL` means "greater than the largest".
   - `COMPARE` is not an SQL keyword.

   </details>

43. **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 124]*  
   (a) BETWEEN  
   (b) ANY  
   (c) IN  
   (d) COMPARE

   answer: b — ANY  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ANY.** `ANY` is a comparison operator: it compares one value with every value in a list or subquery and is true if the comparison holds for **at least one** of them.

   In Oracle's SQL reference, the *comparison conditions* are `=`, `<>`/`!=`, `<`, `>`, `<=`, `>=`, together with `ANY`/`SOME` and `ALL`, which extend a normal comparison to many values. `ANY` is always written after a comparison sign:

   ```sql
   SELECT name FROM employee
   WHERE salary > ANY (SELECT salary FROM employee WHERE dept = 'HR');
   ```

   This finds employees who earn more than **at least one** HR employee (that is, more than the lowest HR salary).

   The question is ambiguous. Some references (for example Trino's SQL documentation) put `BETWEEN` (a range comparison), `IN` (a row comparison) and `ANY` all on one "comparison" page, and one book key for this question marked both (a) and (c). But only one option can be chosen, and `ANY` is the option that exists **only** to extend a comparison sign (`=`, `>`, `<` ...) to many values. Oracle's reference also files `ANY` under comparison conditions and `BETWEEN`/`IN` as separate range and membership conditions. The other copy of this BPSC question in the bank is also keyed `ANY`.

   **Why the other options are wrong**
   - **(a) BETWEEN** – checks whether a value lies in a range; it is a range condition.
   - **(c) IN** – checks whether a value is in a list; it is a membership condition.
   - **(d) COMPARE** – not an SQL keyword at all.

   **Remember for the exam**

   | Operator / condition | Job | Example |
   |---|---|---|
   | `=`, `<>`/`!=`, `<`, `>`, `<=`, `>=` | simple comparison | `salary > 5000` |
   | `ANY` / `SOME` | true if the comparison holds for **at least one** value | `salary > ANY (SELECT ...)` |
   | `ALL` | true if the comparison holds for **every** value | `salary > ALL (SELECT ...)` |
   | `BETWEEN a AND b` | range test (both ends included) | `age BETWEEN 18 AND 30` |
   | `IN (...)` | membership in a list | `city IN ('Dhaka','Khulna')` |
   | `LIKE` | pattern match | `name LIKE 'r%'` |

   - `= ANY` works like `IN`; `<> ALL` works like `NOT IN`.
   - `> ANY` means "greater than the smallest"; `> ALL` means "greater than the largest".
   - `COMPARE` is not an SQL keyword.

   </details>

44. **Which one is the data control language (DCL) in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 366]*  
   (a) insert  
   (b) create  
   (c) drop  
   (d) grant

   answer: d — grant  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) grant.** `GRANT` is a Data Control Language (DCL) command. DCL commands decide **who may do what** in the database.

   DCL deals with *privileges* (permissions). A privilege is the right to run a certain action, such as `SELECT` or `UPDATE`, on a certain object, such as a table. The database administrator gives a privilege with `GRANT` and takes it back with `REVOKE`:

   ```sql
   GRANT SELECT, INSERT ON student TO rahim;
   REVOKE INSERT ON student FROM rahim;
   ```

   ![Tree of SQL command groups: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT) and DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *Figure: The five groups of SQL commands. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) insert** – a DML (Data Manipulation Language) command; it adds rows.
   - **(b) create** – a DDL (Data Definition Language) command; it builds a table or other object.
   - **(c) drop** – also DDL; it deletes a whole object with its structure.

   **Remember for the exam**

   | Group | Full form | Commands |
   |---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE (often SELECT too) |
   | DQL | Data Query Language | SELECT |
   | DCL | Data Control Language | GRANT, REVOKE |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT |

   - DDL commands are *auto-committed* (saved at once); DML changes can be rolled back until COMMIT.
   - `GRANT ... WITH GRANT OPTION` lets the receiver pass the privilege on to others.

   </details>

45. **What is wrong statements for SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   a) Non-procedural language  
   b) Input can be several tables  
   c) Output is always a single table  
   d) Output can be multiple table

   answer: d — Output can be multiple table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Output can be multiple table.** This statement is wrong, because an SQL query always returns **one** result table, even when it reads many tables.

   SQL is built on the relational model. Every query takes one or more tables as input and produces **a single table** as output. When you join three tables, the rows are combined into one result table. This is called the *closure property*, and it is why the output of one query can be used as the input of another (a subquery).

   ```sql
   SELECT s.name, c.title
   FROM student s JOIN enroll e ON s.id = e.sid
                  JOIN course c ON e.cid = c.id;   -- 3 tables in, 1 table out
   ```

   **Why the other options are wrong (they are all true statements)**
   - **a) Non-procedural language** – true. SQL is *declarative*: you say **what** data you want, and the DBMS decides **how** to get it.
   - **b) Input can be several tables** – true; `FROM` and `JOIN` can list many tables.
   - **c) Output is always a single table** – true, as explained above.

   **Remember for the exam**
   - SQL = Structured Query Language; first developed at IBM (as SEQUEL) in the 1970s; ANSI standard since 1986.
   - Relational algebra is *procedural* (you give the steps); SQL and relational calculus are *non-procedural*.
   - Even an aggregate like `SELECT COUNT(*)` returns a table of one row and one column.
   - A stored procedure may send back several result sets, but a single `SELECT` query gives one table.

   </details>

46. **We can create a “View” of a relation using the “create view_name” command in SQL analyze the following information about view and find which option is correct-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) View is not visible to user  
   b) It is not a virtual table  
   c) It is not a part of the logical model  
   d) View cannot be updated

   answer: c — It is not a part of the logical model  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) It is not a part of the logical model.** The classic textbook definition (Silberschatz–Korth) says: a view is any relation that is **not part of the logical model** but is made visible to a user as a *virtual relation*.

   The *logical model* (logical schema) is the set of real base tables the designer created, such as `student` and `course`. A *view* is a saved `SELECT` query that sits on top of those tables. It has no rows of its own; each time you use it, the DBMS runs its query on the base tables. That is why it is called a *virtual table*.

   ```sql
   CREATE VIEW cse_student AS
   SELECT id, name FROM student WHERE dept = 'CSE';

   SELECT * FROM cse_student;   -- used just like a table
   ```

   Views are used for **security** (hide some columns or rows) and **convenience** (save a long, complex query under a short name).

   **Why the other options are wrong**
   - **a) View is not visible to user** – false; the whole point of a view is to be shown to users.
   - **b) It is not a virtual table** – false; a view *is* a virtual table.
   - **d) View cannot be updated** – false; a simple view on one table (no GROUP BY, DISTINCT, aggregates or joins) can usually be updated, and the change goes to the base table.

   **Remember for the exam**
   - A view stores only its **definition** (the query), not the data.
   - A *materialized view* does store the result and must be refreshed.
   - Views belong to the **external level** of the three-schema architecture.
   - `DROP VIEW` removes the view but does not touch the base tables.
   - `WITH CHECK OPTION` stops inserts/updates through the view that the view could not show.

   </details>

47. **Which one is the Data Control Language (DCL) in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) Insert  
   b) Create  
   c) Drop  
   d) Grant

   answer: d — Grant  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Grant.** `GRANT` is a Data Control Language (DCL) command. DCL commands decide **who may do what** in the database.

   DCL deals with *privileges* (permissions). A privilege is the right to run a certain action, such as `SELECT` or `UPDATE`, on a certain object, such as a table. The database administrator gives a privilege with `GRANT` and takes it back with `REVOKE`:

   ```sql
   GRANT SELECT, INSERT ON student TO rahim;
   REVOKE INSERT ON student FROM rahim;
   ```

   **Why the other options are wrong**
   - **a) Insert** – a DML (Data Manipulation Language) command; it adds rows.
   - **b) Create** – a DDL (Data Definition Language) command; it builds a table or other object.
   - **c) Drop** – also DDL; it deletes a whole object with its structure.

   **Remember for the exam**

   | Group | Full form | Commands |
   |---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE (often SELECT too) |
   | DQL | Data Query Language | SELECT |
   | DCL | Data Control Language | GRANT, REVOKE |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT |

   - DDL commands are *auto-committed* (saved at once); DML changes can be rolled back until COMMIT.
   - `GRANT ... WITH GRANT OPTION` lets the receiver pass the privilege on to others.

   </details>

48. **Look at the following "stuff" table. What should be the query to get output like "Riaz (CSE)" from the stuff table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*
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

   **Correct answer: (a) `select stuff_name || '(' || stuff_dept || ')' FROM stuff where city = 'Dhaka'`.** `||` joins strings in standard SQL, and the Dhaka filter picks Riaz's row.

   *Concatenation* means joining strings end to end. Four pieces must be joined, and `||` has to sit between **every** pair of them:

   ```sql
   stuff_name || '(' || stuff_dept || ')'
   --  'Riaz'  +  '('  +   'CSE'    +  ')'   =  'Riaz(CSE)'
   ```

   Only Riaz lives in Dhaka, so `WHERE city = 'Dhaka'` returns just his row. (The question shows "Riaz (CSE)" with a space; to get that exact space you would write `' ('`, but option (a) is still the only correct query.)

   **Why the other options are wrong**
   - **(b)** – there is no `||` after `stuff_name`; SQL would read `'('` as an alias or fail.
   - **(c)** – `||` is missing before `')'`, and there is an extra `||` right before `FROM`: syntax error.
   - **(d)** – valid, but `city = 'Rajshahi'` returns `Toha(EEE)`.

   **Remember for the exam**

   | DBMS | How to join strings |
   |---|---|
   | Standard SQL, Oracle, PostgreSQL, SQLite | `'a' \|\| 'b'` |
   | MySQL | `CONCAT('a', 'b')` (`\|\|` means OR by default) |
   | SQL Server | `'a' + 'b'` or `CONCAT('a', 'b')` |

   - Oracle's `CONCAT()` takes only **two** arguments, so for three or more pieces `||` is easier.
   - In SQL, `=` compares values. `==` is not valid SQL.
   - String literals use **single quotes** (`'Dhaka'`); double quotes are for identifiers (names).

   </details>

49. **What is the advantage of using ‘case’ while doing the update operation?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   a) No proper sequence is required to maintain.  
   b) It is much easier to write code with ‘case’ keyword.  
   c) Update with ‘case’ provides significant time improvement.  
   d) None of these above.

   answer: a — No proper sequence is required to maintain.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) No proper sequence is required to maintain.** With `CASE`, several conditional updates are done in **one** `UPDATE` statement, so you no longer have to worry about running separate updates in the right order.

   This comes from the standard textbook example (Silberschatz–Korth). Suppose instructors earning more than 100,000 get a 3% raise and all others get a 5% raise. With two separate statements:

   ```sql
   UPDATE instructor SET salary = salary * 1.03 WHERE salary > 100000;
   UPDATE instructor SET salary = salary * 1.05 WHERE salary <= 100000;
   ```

   The **order matters**. If you swap them, someone earning 99,000 first gets 5% (becomes 103,950) and then, now being above 100,000, gets another 3%. They are paid twice. With `CASE`, each row is tested once, using its old value, and gets exactly one raise:

   ```sql
   UPDATE instructor
   SET salary = CASE
                  WHEN salary <= 100000 THEN salary * 1.05
                  ELSE salary * 1.03
                END;
   ```

   **Why the other options are wrong**
   - **b) Easier to write code** – not the point; the `CASE` form is actually longer to type.
   - **c) Significant time improvement** – one statement may scan the table once instead of twice, but the textbook advantage is correctness (no ordering problem), not speed.
   - **d) None of these** – option (a) is correct.

   **Remember for the exam**
   - `CASE` is an *expression*: it can be used in `SELECT`, `UPDATE ... SET`, `WHERE` and `ORDER BY`.
   - Form: `CASE WHEN cond THEN value ... ELSE value END`. The first true `WHEN` wins.
   - With no `ELSE` and no matching `WHEN`, the result is NULL.
   - `UPDATE` without `WHERE` changes **every** row of the table.

   </details>

50. **What is the maximum length of the “varchar” in the database?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   a) 35000  
   b) 100  
   c) 65535  
   d) 255

   answer: c — 65535  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 65535.** In MySQL, a `VARCHAR` column can be declared with a length from 0 to 65,535.

   `VARCHAR(n)` stores *variable-length* text: it uses only as many bytes as the actual string needs, plus 1 or 2 extra bytes that record the length (1 byte if the value is up to 255 bytes, 2 bytes if longer). The upper limit 65,535 = $2^{16} - 1$, the largest number 2 bytes can hold.

   In practice the real limit is a little lower. MySQL's whole row is limited to 65,535 bytes, **shared by all columns**, and multi-byte character sets use more bytes per character. For example, in `utf8mb4` one character can take 4 bytes, so a `VARCHAR` can hold far fewer than 65,535 characters.

   **Why the other options are wrong**
   - **a) 35000** – not a defined limit of any common type.
   - **b) 100** – just a common size people choose, not a maximum.
   - **d) 255** – the maximum length of `CHAR`, and the old `VARCHAR` limit before MySQL 5.0.3.

   **Remember for the exam**

   | Type | Max length | Storage |
   |---|---|---|
   | `CHAR(n)` | 255 characters | fixed; padded with spaces |
   | `VARCHAR(n)` (MySQL) | 65,535 bytes (row limit) | variable + 1–2 length bytes |
   | `VARCHAR2(n)` (Oracle) | 4,000 bytes (32,767 with extended size) | variable |
   | `VARCHAR(n)` (SQL Server) | 8,000 bytes; `VARCHAR(MAX)` up to 2 GB | variable |
   | `TEXT` (MySQL) | 65,535 bytes | stored outside the row |

   </details>

51. **Which is not the steps of SQL Query processing?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   a) Parsing  
   b) Translation  
   c) Optimization  
   d) None

   answer: d — None  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) None.** Parsing, translation and optimization are all real steps of SQL query processing, so none of the listed options is "not a step".

   *Query processing* is the work the DBMS does to turn your SQL text into the result rows. It has three main stages:

   ![Query processing flow: SQL query goes to the parser/translator, then the optimizer (which reads the database catalog), then the execution engine, which reads the data](images/database-sql-query-processing-steps.webp)
   *Figure: Steps of SQL query processing. Source: GeeksforGeeks.*

   - **Parsing and translation** – the *parser* checks the syntax (for example, `FORM` instead of `FROM` is caught here) and the meaning (do the tables and columns exist?). Then the query is *translated* into an internal form, usually a relational-algebra expression.
   - **Optimization** – the *optimizer* builds several possible plans and picks the cheapest one, using statistics from the database catalog (table sizes, indexes).
   - **Evaluation** – the *execution engine* runs the chosen plan and returns the answer.

   **Why the other options are wrong**
   - **a) Parsing**, **b) Translation**, **c) Optimization** – each one is a genuine stage, so none of them can be the answer to "which is not a step".

   **Remember for the exam**
   - Order: Parsing & translation → Optimization → Evaluation (execution).
   - The optimizer's output is a *query evaluation plan* (also called an execution plan).
   - Cost is measured mostly by **disk accesses (block transfers and seeks)**, plus CPU time.
   - Two kinds of optimization: *heuristic* (rule-based, e.g. push selections down early) and *cost-based*.
   - Oracle calls a fresh full parse a *hard parse*; reusing a cached plan is a *soft parse*.

   </details>

52. **Which one is database language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) DDL  
   B) DML  
   C) Both A & B  
   D) None

   answer: C — Both A & B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Both A & B.** A database language has two main parts: DDL to define the structure and DML to work with the data. Both are database languages.

   A *database language* is the language users and programs use to talk to a DBMS. SQL is the common example, and its commands are grouped by job:

   ![Tree of SQL command groups: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT) and DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *Figure: The five groups of SQL commands. Source: GeeksforGeeks.*

   - **DDL (Data Definition Language)** builds and changes the *schema* (the design): `CREATE`, `ALTER`, `DROP`, `TRUNCATE`.
   - **DML (Data Manipulation Language)** reads and changes the *data* inside tables: `INSERT`, `UPDATE`, `DELETE` and `SELECT`.

   In practice DDL and DML are not separate languages; they are parts of one language, SQL.

   **Why the other options are wrong**
   - **A) DDL** and **B) DML** – each is correct alone, but the question accepts both, so picking only one is incomplete.
   - **D) None** – both are database languages.

   **Remember for the exam**
   - DML is of two types: *procedural* (you say what and how) and *non-procedural / declarative* (you say only what, e.g. SQL).
   - DDL output (the metadata) is stored in the *data dictionary*.
   - DDL is auto-committed; DML can be rolled back until `COMMIT`.
   - DCL (`GRANT`, `REVOKE`) and TCL (`COMMIT`, `ROLLBACK`, `SAVEPOINT`) are the other groups.

   </details>

53. **Which one is design language?** *[BREB 2019 nipu bhai mcq 345]*  
   (a) DDL  
   (b) DML  
   (c) Both a & b  
   (d) None

   answer: a — DDL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) DDL.** DDL (Data Definition Language) is the language for *designing* the database: it defines the structure (schema) of tables and other objects.

   A *schema* is the design or blueprint of a database: which tables exist, which columns they have, their data types and their constraints. DDL commands build and change this blueprint:

   ```sql
   CREATE TABLE student (id INT PRIMARY KEY, name VARCHAR(50));
   ALTER TABLE student ADD email VARCHAR(100);
   DROP TABLE student;
   ```

   DDL works on the **structure**, not on the rows of data. DDL commands are *auto-committed*: the change is saved at once and cannot be rolled back in most DBMSs. The definitions they create are stored in the *data dictionary* (the catalog of metadata).

   **Why the other options are wrong**
   - **(b) DML** – Data Manipulation Language works on the **data** inside tables (INSERT, UPDATE, DELETE), not on the design.
   - **(c) Both a & b** – DML does not design anything, so "both" is wrong.
   - **(d) None** – DDL fits, so this is wrong.

   **Remember for the exam**

   | Language | Works on | Commands | Rollback? |
   |---|---|---|---|
   | DDL | structure (schema) | CREATE, ALTER, DROP, TRUNCATE, RENAME | no (auto-commit) |
   | DML | data (rows) | INSERT, UPDATE, DELETE | yes, until COMMIT |
   | DCL | permissions | GRANT, REVOKE | — |
   | TCL | transactions | COMMIT, ROLLBACK, SAVEPOINT | — |

   </details>

54. **The result of a SQL SELECT statement is a ________.** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 347]*  
   (a) file  
   (b) report  
   (c) table  
   (d) form

   answer: c — table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) table.** The result of every `SELECT` statement is itself a table (a set of rows and columns), often called a *result table* or *result set*.

   SQL is built on the relational model, where every operation takes tables (relations) as input and gives a table as output. This is called the *closure property*. Because the output is a table, it can be used again like any other table: as a subquery, inside `FROM`, or saved as a view.

   ```sql
   SELECT name FROM (SELECT * FROM student WHERE dept = 'CSE') AS cse;
   ```

   Even `SELECT COUNT(*) FROM student` returns a table — one row with one column.

   **Why the other options are wrong**
   - **(a) file** – how data sits on disk is the DBMS's job, not what a query returns.
   - **(b) report** and **(d) form** – these are front-end tools (for example in MS Access) that *display* query results; they are not the result itself.

   **Remember for the exam**
   - Input can be one or many tables; output is always **one** table.
   - A table returned with one row and one column is called a *scalar* result.
   - SQL is *non-procedural* (declarative): you say **what** you want, not **how** to get it.
   - In relational algebra, the matching ideas are SELECT (σ, filters rows) and PROJECT (π, picks columns).

   </details>

55. **In SQL, the-------command is used to recompile a view.** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 349]*  
   (a) COMPILE VIEW  
   (b) DEFINE VIEW  
   (c) ALTER VIEW  
   (d) CREATE VIEW

   answer: c — ALTER VIEW  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) ALTER VIEW.** In Oracle, `ALTER VIEW view_name COMPILE;` recompiles a view.

   A *view* is a saved query that acts like a table. If a base table it uses is changed (for example, a column is altered), the database marks the view **invalid**. Recompiling means checking the view's saved query again against the current tables so it becomes valid. Oracle does this with:

   ```sql
   ALTER VIEW emp_view COMPILE;
   ```

   Recompiling finds errors early, before a user runs the view. Oracle also recompiles an invalid view automatically the next time it is used.

   **Why the other options are wrong**
   - **COMPILE VIEW** – no such SQL command; `COMPILE` is only a clause inside `ALTER VIEW`.
   - **DEFINE VIEW** – no such SQL command.
   - **CREATE VIEW** – makes a new view. (`CREATE OR REPLACE VIEW` rebuilds the definition, but it is not the recompile command.)

   **Remember for the exam**

   | Task | Command |
   |---|---|
   | Make a view | `CREATE VIEW v AS SELECT ...` |
   | Change its query | `CREATE OR REPLACE VIEW v AS ...` (Oracle) / `ALTER VIEW v AS ...` (SQL Server, MySQL) |
   | Recompile (Oracle) | `ALTER VIEW v COMPILE` |
   | Remove | `DROP VIEW v` |

   - A view stores only the query, not the data (a *materialized view* stores the data).
   - `WITH CHECK OPTION` blocks updates through the view that the view itself could not show.

   </details>

56. **In SQL, the ________ command is used to recompile a view.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) COMPILE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

   answer: C — ALTER VIEW  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) ALTER VIEW.** In Oracle, `ALTER VIEW view_name COMPILE;` recompiles a view.

   A *view* is a saved query that acts like a table. If a base table it uses is changed (for example, a column is altered), the database marks the view **invalid**. Recompiling means checking the view's saved query again against the current tables so it becomes valid. Oracle does this with:

   ```sql
   ALTER VIEW emp_view COMPILE;
   ```

   Recompiling finds errors early, before a user runs the view. Oracle also recompiles an invalid view automatically the next time it is used.

   **Why the other options are wrong**
   - **COMPILE VIEW** – no such SQL command; `COMPILE` is only a clause inside `ALTER VIEW`.
   - **DEFINE VIEW** – no such SQL command.
   - **CREATE VIEW** – makes a new view. (`CREATE OR REPLACE VIEW` rebuilds the definition, but it is not the recompile command.)

   **Remember for the exam**

   | Task | Command |
   |---|---|
   | Make a view | `CREATE VIEW v AS SELECT ...` |
   | Change its query | `CREATE OR REPLACE VIEW v AS ...` (Oracle) / `ALTER VIEW v AS ...` (SQL Server, MySQL) |
   | Recompile (Oracle) | `ALTER VIEW v COMPILE` |
   | Remove | `DROP VIEW v` |

   - A view stores only the query, not the data (a *materialized view* stores the data).
   - `WITH CHECK OPTION` blocks updates through the view that the view itself could not show.

   </details>

57. **In SQL, aggregate functions can be used in the select list or the -------clause of a select Statement or subquery. They cannot be used in a--------clause.** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 352], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) where, having  
   (b) having, where  
   (c) group by, having  
   (d) group by, where

   answer: b — having, where  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) having, where.** Aggregate functions may appear in the `SELECT` list or in the `HAVING` clause, but never in the `WHERE` clause.

   An *aggregate function* (COUNT, SUM, AVG, MAX, MIN) turns many rows into one value. The key is the **order** in which SQL runs a query's parts:

   ```sql
   SELECT   dept, COUNT(*)          -- step 5
   FROM     employee                -- step 1
   WHERE    salary > 20000          -- step 2: filters single rows
   GROUP BY dept                    -- step 3: makes groups
   HAVING   COUNT(*) > 5            -- step 4: filters whole groups
   ORDER BY dept;                   -- step 6
   ```

   `WHERE` runs **before** the groups exist, row by row, so there is nothing to count or add up yet. `HAVING` runs **after** `GROUP BY`, so the group totals are ready and can be tested. Writing `WHERE COUNT(*) > 5` gives an error.

   **Why the other options are wrong**
   - **(a) where, having** – reversed; aggregates are not allowed in `WHERE`.
   - **(c) group by, having** – `GROUP BY` takes plain column names, and `HAVING` is exactly where aggregates *are* allowed.
   - **(d) group by, where** – the first blank is wrong; aggregates do not go inside `GROUP BY`.

   **Remember for the exam**

   | | WHERE | HAVING |
   |---|---|---|
   | Filters | individual rows | groups |
   | Runs | before GROUP BY | after GROUP BY |
   | Aggregate functions | not allowed | allowed |
   | Works without GROUP BY? | yes | yes (whole table is one group), but rare |

   - Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
   - Every non-aggregated column in `SELECT` must appear in `GROUP BY`.

   </details>

58. **To remove the duplicate rows from the result of an SQL Select statement, the -- qualifier specified include.** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 350], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Only  
   (b) distinct  
   (c) Unique  
   (d) Single

   answer: b — distinct  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) distinct.** `SELECT DISTINCT` returns each different row only once, so duplicate rows disappear from the result.

   ```sql
   SELECT DISTINCT city FROM customer;
   ```

   If five customers live in Dhaka, the plain `SELECT city` shows "Dhaka" five times, but `SELECT DISTINCT city` shows it once. When several columns are listed, `DISTINCT` looks at the **whole combination**: `SELECT DISTINCT city, dept` removes a row only when both city and dept repeat. The table itself is not changed; only the result is.

   **Why the other options are wrong**
   - **(a) only** – not an SQL keyword.
   - **(c) unique** – `UNIQUE` is a *constraint* written in `CREATE TABLE` to stop duplicate values from being stored. (Old Oracle accepts `SELECT UNIQUE` as a synonym, but the standard qualifier is `DISTINCT`.)
   - **(d) single** – not an SQL keyword.

   **Remember for the exam**
   - The opposite of `DISTINCT` is `ALL`, which is the default (`SELECT ALL` keeps duplicates).
   - `COUNT(DISTINCT col)` counts only the different non-NULL values.
   - `UNION` removes duplicates; `UNION ALL` keeps them.
   - `DISTINCT` treats all NULLs as one value.

   </details>

59. **All of the following logical connectives are included in SQL except—** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 347], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   (a) AND  
   (b) OR  
   (c) NOR  
   (d) NOT

   answer: c — NOR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) NOR.** SQL has only three logical connectives: `AND`, `OR` and `NOT`. There is no `NOR`.

   A *logical connective* joins or flips conditions in a `WHERE` or `HAVING` clause:
   - `AND` – true only when both conditions are true.
   - `OR` – true when at least one condition is true.
   - `NOT` – flips true to false and false to true.

   NOR ("neither ... nor") is a gate in digital logic, but SQL has no keyword for it. You build it from the other two:

   ```sql
   SELECT * FROM student
   WHERE NOT (city = 'Dhaka' OR dept = 'CSE');   -- acts like NOR
   ```

   **Why the other options are wrong**
   - **(a) AND**, **(b) OR**, **(d) NOT** – all three are real SQL logical operators, so none of them is the exception.

   **Remember for the exam**
   - Precedence: `NOT` first, then `AND`, then `OR`. Use brackets to be safe.
   - SQL logic has **three values**: TRUE, FALSE and UNKNOWN (UNKNOWN comes from comparing with NULL).
   - `TRUE OR UNKNOWN` = TRUE; `FALSE AND UNKNOWN` = FALSE; `NOT UNKNOWN` = UNKNOWN.
   - A row is returned only when the `WHERE` condition is TRUE (not UNKNOWN).

   </details>

60. **A major challenge in mixing SQL with a general-purpose language is mismatching in the ----** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 348], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) Definition of data  
   (b) Manipulation of data  
   (c) Execution of data  
   (d) Output of data

   answer: b — Manipulation of data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Manipulation of data.** SQL and a general-purpose language like C or Java **manipulate data in different ways**: SQL works on whole sets of rows at once, while C or Java work on one variable at a time.

   When SQL is used inside a host program (called *embedded SQL* or used through an API like JDBC), the program sends a query and gets back a table that may have thousands of rows. But a C or Java variable can hold only one value, or one record, at a time. This gap is called the *impedance mismatch*. The textbook (Silberschatz–Korth) names it as the major challenge of mixing the two languages.

   The fix is a **cursor**: a pointer that walks through the result table one row at a time, so the host program can copy each row into its own variables.

   ```sql
   DECLARE c CURSOR FOR SELECT name, salary FROM employee;
   OPEN c;
   FETCH c INTO :name, :salary;   -- one row at a time
   CLOSE c;
   ```

   **Why the other options are wrong**
   - **(a) Definition of data** – both sides can agree on types; data definition is not the core problem.
   - **(c) Execution of data** – not a real concept; data is not "executed".
   - **(d) Output of data** – showing results is the host language's job and causes no clash.

   **Remember for the exam**
   - Cursor steps: `DECLARE` → `OPEN` → `FETCH` → `CLOSE`.
   - In embedded SQL, host variables are written with a colon, like `:name`.
   - Ways to use SQL from programs: embedded SQL, dynamic SQL, and APIs such as JDBC (Java) and ODBC (C).
   - SQL is set-oriented and declarative; C and Java are record-oriented and procedural.

   </details>

61. **The SQL statement that requires or reads data from the table is-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) Select  
   B) Read  
   C) Query  
   D) None of the above

   answer: A — Select  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Select.** `SELECT` is the SQL statement that reads (retrieves) data from one or more tables.

   `SELECT` asks the database for data without changing anything. Its basic form is:

   ```sql
   SELECT name, salary      -- which columns
   FROM employee            -- which table
   WHERE dept = 'IT';       -- which rows
   ```

   Because it only reads, `SELECT` is often put in its own group, DQL (Data Query Language), though many books place it under DML.

   **Why the other options are wrong**
   - **B) Read** – not an SQL keyword.
   - **C) Query** – "query" is the general name for a request to the database, not a statement keyword.
   - **D) None of the above** – `SELECT` is correct.

   **Remember for the exam**
   - Full order of clauses: `SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY`.
   - `SELECT *` returns all columns; `SELECT DISTINCT` removes duplicate rows.
   - `ORDER BY` sorts ascending (`ASC`) by default; use `DESC` for descending.
   - The result of a `SELECT` is always a table.

   </details>

62. **Which of the following logical connectives is not included in SQL?** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) AND  
   B) OR  
   C) NOR  
   D) NOT

   answer: C — NOR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) NOR.** SQL has only three logical connectives: `AND`, `OR` and `NOT`. There is no `NOR`.

   A *logical connective* joins or flips conditions in a `WHERE` or `HAVING` clause:
   - `AND` – true only when both conditions are true.
   - `OR` – true when at least one condition is true.
   - `NOT` – flips true to false and false to true.

   NOR ("neither ... nor") is a gate in digital logic, but SQL has no keyword for it. You build it from the other two:

   ```sql
   SELECT * FROM student
   WHERE NOT (city = 'Dhaka' OR dept = 'CSE');   -- acts like NOR
   ```

   **Why the other options are wrong**
   - **A) AND**, **B) OR**, **D) NOT** – all three are real SQL logical operators, so none of them is the exception.

   **Remember for the exam**
   - Precedence: `NOT` first, then `AND`, then `OR`. Use brackets to be safe.
   - SQL logic has **three values**: TRUE, FALSE and UNKNOWN (UNKNOWN comes from comparing with NULL).
   - `TRUE OR UNKNOWN` = TRUE; `FALSE AND UNKNOWN` = FALSE; `NOT UNKNOWN` = UNKNOWN.
   - A row is returned only when the `WHERE` condition is TRUE (not UNKNOWN).

   </details>

63. **To remove the duplicate rows from the result of an SQL Select statement, the---- qualifier specified include.** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) only  
   B) distinct  
   C) unique  
   D) single

   answer: B — distinct  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) distinct.** `SELECT DISTINCT` returns each different row only once, so duplicate rows disappear from the result.

   ```sql
   SELECT DISTINCT city FROM customer;
   ```

   If five customers live in Dhaka, the plain `SELECT city` shows "Dhaka" five times, but `SELECT DISTINCT city` shows it once. When several columns are listed, `DISTINCT` looks at the **whole combination**: `SELECT DISTINCT city, dept` removes a row only when both city and dept repeat. The table itself is not changed; only the result is.

   **Why the other options are wrong**
   - **A) only** – not an SQL keyword.
   - **C) unique** – `UNIQUE` is a *constraint* written in `CREATE TABLE` to stop duplicate values from being stored. (Old Oracle accepts `SELECT UNIQUE` as a synonym, but the standard qualifier is `DISTINCT`.)
   - **D) single** – not an SQL keyword.

   **Remember for the exam**
   - The opposite of `DISTINCT` is `ALL`, which is the default (`SELECT ALL` keeps duplicates).
   - `COUNT(DISTINCT col)` counts only the different non-NULL values.
   - `UNION` removes duplicates; `UNION ALL` keeps them.
   - `DISTINCT` treats all NULLs as one value.

   </details>

64. **In SQL, aggregate functions can be used in the select list or the ________ clause of a select statement or subquery. They cannot be used in a ________ clause.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) Where, having  
   B) Having, where  
   C) Group by, Having  
   D) Group by, Where

   answer: B — Having, where  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Having, where.** Aggregate functions may appear in the `SELECT` list or in the `HAVING` clause, but never in the `WHERE` clause.

   An *aggregate function* (COUNT, SUM, AVG, MAX, MIN) turns many rows into one value. The key is the **order** in which SQL runs a query's parts:

   ```sql
   SELECT   dept, COUNT(*)          -- step 5
   FROM     employee                -- step 1
   WHERE    salary > 20000          -- step 2: filters single rows
   GROUP BY dept                    -- step 3: makes groups
   HAVING   COUNT(*) > 5            -- step 4: filters whole groups
   ORDER BY dept;                   -- step 6
   ```

   `WHERE` runs **before** the groups exist, row by row, so there is nothing to count or add up yet. `HAVING` runs **after** `GROUP BY`, so the group totals are ready and can be tested. Writing `WHERE COUNT(*) > 5` gives an error.

   **Why the other options are wrong**
   - **A) Where, having** – reversed; aggregates are not allowed in `WHERE`.
   - **C) Group by, Having** – `GROUP BY` takes plain column names, and `HAVING` is exactly where aggregates *are* allowed.
   - **D) Group by, Where** – the first blank is wrong; aggregates do not go inside `GROUP BY`.

   **Remember for the exam**

   | | WHERE | HAVING |
   |---|---|---|
   | Filters | individual rows | groups |
   | Runs | before GROUP BY | after GROUP BY |
   | Aggregate functions | not allowed | allowed |
   | Works without GROUP BY? | yes | yes (whole table is one group), but rare |

   - Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
   - Every non-aggregated column in `SELECT` must appear in `GROUP BY`.

   </details>

65. **Create table employee (name varchar, id integer). What type of statement is this?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 345], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 345]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

   answer: b — DDL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) DDL.** `CREATE TABLE` defines a new table's structure, and defining structure is the job of DDL (Data Definition Language).

   `CREATE TABLE employee (name varchar, id integer)` does not add any data. It only tells the DBMS that a table called `employee` exists with two columns, `name` (text) and `id` (whole number). This kind of information about the design is called the *schema*, and it is saved in the *data dictionary*. Any command that creates, changes or removes the schema is DDL.

   ![Tree of SQL command groups: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT) and DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *Figure: The five groups of SQL commands. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) DML** – Data Manipulation Language works on rows (`INSERT`, `UPDATE`, `DELETE`); here no row is touched.
   - **(c) View** – a view is made with `CREATE VIEW ... AS SELECT ...`; this statement makes a base table.
   - **(d) Integrity constraint** – a constraint is a rule such as `PRIMARY KEY`, `NOT NULL` or `CHECK`. This statement has none (though constraints can be written inside `CREATE TABLE`, and they are part of DDL too).

   **Remember for the exam**
   - DDL: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`, `COMMENT`.
   - DDL commands are auto-committed and usually cannot be rolled back.
   - `TRUNCATE` is DDL (removes all rows fast, no `WHERE`); `DELETE` is DML (row by row, can use `WHERE`, can be rolled back).
   - `DROP` removes the table **and** its structure; `TRUNCATE` keeps the empty structure.

   </details>

66. **CREATE TABLE EMPLOYEE (NAME VARCHAR, ID INTEGER). What type of statement is this?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 366]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

   answer: b — DDL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) DDL.** `CREATE TABLE` builds the structure of a new table, and any command that defines or changes structure belongs to the **Data Definition Language (DDL)**.

   SQL commands are grouped by the job they do. A table has two parts: its *structure* (the table name, the column names and their data types) and its *data* (the rows stored inside). `CREATE TABLE EMPLOYEE (NAME VARCHAR, ID INTEGER)` stores no rows at all. It only tells the database "make a table called EMPLOYEE with a text column NAME and a number column ID". Because it works on the structure (also called the *schema*), it is a DDL statement.

   ![Tree diagram of SQL command categories: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT), DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *Figure: The main groups of SQL commands. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) DML** (Data Manipulation Language) changes the rows inside a table: `INSERT`, `UPDATE`, `DELETE`. This statement adds no rows.
   - **(c) View** is a virtual table made from a stored `SELECT` query (`CREATE VIEW ...`). It is not a type of statement.
   - **(d) Integrity constraint** is a rule on the data, such as `PRIMARY KEY`, `NOT NULL` or `UNIQUE`. The statement has no such rule.

   **Remember for the exam**

   | Group | Full name | Commands | What it works on |
   |---|---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT | Structure (schema) |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE | Data inside tables |
   | DQL | Data Query Language | SELECT | Reading data |
   | DCL | Data Control Language | GRANT, REVOKE | User permissions |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT | Transactions |

   - `TRUNCATE` is DDL, but `DELETE` is DML.
   - DDL commands are auto-committed in most databases (Oracle, MySQL), so they cannot be rolled back.

   </details>

67. **To remove the duplicate rows from the result of an SQL Select statement, the ------ qualifier specified include.** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 366]*  
   (a) Only  
   (b) distinct  
   (c) Unique  
   (d) Single

   answer: b — distinct  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) distinct.** Writing `DISTINCT` right after `SELECT` tells SQL to drop the repeated rows from the result, so each row appears only once.

   By default a `SELECT` returns every matching row, even if some rows are exactly the same. The default qualifier is `ALL`. When you write `SELECT DISTINCT`, the database compares the result rows and keeps just one copy of each.

   ```sql
   SELECT DISTINCT dept FROM employee;
   ```

   If ten employees work in three departments, this query returns only the three department names.

   **Why the other options are wrong**

   - **(a) Only** is not an SQL keyword.
   - **(c) Unique** is a *constraint* used in `CREATE TABLE` to stop duplicate values from being stored. It is not the standard qualifier for removing duplicates from a query result. (Old Oracle accepts `SELECT UNIQUE` as a synonym, but the standard keyword is `DISTINCT`.)
   - **(d) Single** is not an SQL keyword.

   **Remember for the exam**

   - `SELECT ALL` (the default) keeps duplicates; `SELECT DISTINCT` removes them.
   - With several columns, `DISTINCT` removes rows whose *combination* of values repeats.
   - `DISTINCT` treats all NULLs as equal, so NULL appears only once.
   - `COUNT(DISTINCT col)` counts the different values in a column.
   - `UNION` removes duplicates; `UNION ALL` keeps them.

   </details>

68. **What type of statement is the following?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*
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

   **Correct answer: (b) DDL.** `CREATE TABLE` defines a new table's structure (its name, columns and data types), so it is a **Data Definition Language (DDL)** statement.

   Think of a table like an empty form. DDL designs the form: which boxes exist and what type of value goes in each. DML fills in or changes the form's entries. The statement below only designs the form; no row is stored yet:

   ```sql
   CREATE TABLE employee (name varchar, id integer);
   ```

   So it changes the *schema* (the description of the database), and schema commands are DDL.

   **Why the other options are wrong**

   - **(a) DML** (Data Manipulation Language) is `INSERT`, `UPDATE` and `DELETE`. These change rows, not the table design.
   - **(c) View** is a virtual table built from a saved query. It is a database object, not a statement category.
   - **(d) Integrity constraint** is a rule such as `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL` or `CHECK`. The statement declares no rule.

   **Remember for the exam**

   - **DDL:** CREATE, ALTER, DROP, TRUNCATE, RENAME
   - **DML:** INSERT, UPDATE, DELETE
   - **DQL:** SELECT
   - **DCL:** GRANT, REVOKE
   - **TCL:** COMMIT, ROLLBACK, SAVEPOINT
   - DDL changes are committed automatically in Oracle and MySQL; DML changes can be rolled back until you `COMMIT`.

   </details>

69. **The ________ clause is used to list the attributes desired in the result of a query.** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) Where  
   B) Select  
   C) From  
   D) Distinct

   answer: B — Select  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Select.** The `SELECT` clause holds the list of attributes (columns) you want to see in the result of a query.

   A basic SQL query has three main clauses, and each has its own job:

   ```sql
   SELECT name, salary      -- which attributes to show
   FROM   employee          -- which table(s) to read
   WHERE  salary > 30000;   -- which rows to keep
   ```

   The column names written after `SELECT` decide which columns appear in the output. Writing `SELECT *` means "all attributes". In relational algebra this is the **projection** operation ($\pi$), which picks columns.

   **Why the other options are wrong**

   - **A) Where** filters *rows* with a condition. It does not choose columns. In relational algebra it matches **selection** ($\sigma$).
   - **C) From** names the relations (tables) to read the data from.
   - **D) Distinct** is only a qualifier inside the SELECT clause that removes duplicate rows. It does not list attributes.

   **Remember for the exam**

   | Clause | Job | Relational algebra |
   |---|---|---|
   | SELECT | choose columns | projection $\pi$ |
   | FROM | choose tables | Cartesian product $\times$ |
   | WHERE | filter rows | selection $\sigma$ |
   | GROUP BY | make groups | aggregation |
   | HAVING | filter groups | — |
   | ORDER BY | sort the result | — |

   - Note the trap: SQL `SELECT` = algebra *projection*, while SQL `WHERE` = algebra *selection*.

   </details>

70. **The result of a SQL SELECT statement is a ----** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) Report  
   B) form  
   C) file  
   D) table

   answer: D — table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) table.** A `SELECT` statement always returns its result as rows and columns, which is itself a table (often called a *result set* or *result table*).

   In the relational model, every operation takes relations (tables) as input and gives a relation as output. This is called the *closure property*. Because the output of `SELECT` is a table, you can use one query inside another (a *subquery*), save it as a *view*, or join it with other tables.

   ```sql
   SELECT name, salary FROM employee WHERE dept = 'IT';
   ```

   This gives back a small temporary table with two columns, `name` and `salary`, holding only the IT employees.

   **Why the other options are wrong**

   - **A) Report** is a formatted printout made by a reporting tool (for example in MS Access). SQL itself does not make reports.
   - **B) form** is a screen for entering or viewing data in a front-end tool, not a query result.
   - **C) file** is how data is stored on disk. The query result is not saved as a file unless you export it.

   **Remember for the exam**

   - The result of `SELECT` is a *result set* (a temporary table).
   - A **view** is a saved `SELECT` that acts like a virtual table.
   - `CREATE TABLE new_t AS SELECT ...` saves a query result as a real table.
   - Results of relational algebra operations are also relations (closure property).

   </details>

71. **The SQL statement that queries or reads data from a table is --** *[ICB Assistant Programmer 2017 nipu bhai mcq 345]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) SELECT.** `SELECT` is the SQL statement that reads (queries) data from one or more tables.

   `SELECT` belongs to the **Data Query Language (DQL)**. It does not change any data; it only fetches the rows and columns you ask for and shows them as a result table.

   ```sql
   SELECT name, salary FROM employee WHERE salary > 50000;
   ```

   **Why the other options are wrong**

   - **(b) READ** is not an SQL statement.
   - **(c) QUERY** is the general word for a request to a database, but there is no `QUERY` command in SQL.
   - **(d) None of the above** is wrong because `SELECT` is correct.

   **Remember for the exam**

   - Read data: `SELECT` (DQL)
   - Add rows: `INSERT` · change rows: `UPDATE` · remove rows: `DELETE` (DML)
   - Make or change tables: `CREATE`, `ALTER`, `DROP`, `TRUNCATE` (DDL)
   - Give or take permissions: `GRANT`, `REVOKE` (DCL)

   </details>

72. **The SQL statement that queries or reads data from a table is —** *[ICB Assistant Programmer 2017 nipu bhai mcq 366]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

   answer: a — SELECT  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) SELECT.** In SQL, data is read from a table with the `SELECT` statement.

   `SELECT` is a *query* statement: it only looks at the data and returns a result table. It never adds, changes or deletes rows. Because of this, it is put in its own group called the **Data Query Language (DQL)**.

   ```sql
   SELECT * FROM student;          -- all columns, all rows
   SELECT name FROM student
   WHERE  cgpa >= 3.5;             -- one column, some rows
   ```

   **Why the other options are wrong**

   - **(b) READ** does not exist as an SQL command.
   - **(c) QUERY** is just the general name for a question to a database; SQL has no `QUERY` statement.
   - **(d) None of the above** is wrong because `SELECT` is the correct command.

   **Remember for the exam**

   - `SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY` is the full clause order.
   - `SELECT *` returns all columns.
   - `SELECT DISTINCT` removes duplicate rows.
   - The DML commands that *change* data are `INSERT`, `UPDATE`, `DELETE`.

   </details>

73. **In SQL, the ________ command is used to recompile a view.** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) COMPLTE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

   answer: C — ALTER VIEW  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) ALTER VIEW.** In Oracle SQL, `ALTER VIEW view_name COMPILE;` tells the database to recompile a view explicitly.

   A **view** is a virtual table built from a saved `SELECT` query. If a base table the view uses is changed (for example, a column is dropped), the view can become *invalid*. Recompiling means the database checks the view's query again against the current tables. Doing it yourself with `ALTER VIEW ... COMPILE` lets you find errors early, before a user runs the view.

   ```sql
   ALTER VIEW customer_ro COMPILE;
   ```

   Oracle's documentation also says `ALTER VIEW` **cannot** change the query of a view. To change the definition you must use `CREATE OR REPLACE VIEW`.

   **Why the other options are wrong**

   - **A) COMPLTE VIEW** (misspelled "COMPILE VIEW") is not an SQL command. `COMPILE` is only a keyword inside `ALTER VIEW`.
   - **B) DEFINE VIEW** does not exist in SQL.
   - **D) CREATE VIEW** makes a new view (or replaces one with `OR REPLACE`); it does not recompile an existing view.

   **Remember for the exam**

   | Task | Command |
   |---|---|
   | Make a view | `CREATE VIEW v AS SELECT ...` |
   | Change its query | `CREATE OR REPLACE VIEW v AS ...` |
   | Recompile it | `ALTER VIEW v COMPILE` |
   | Remove it | `DROP VIEW v` |

   - A view stores only the query, not the data (a *materialized view* stores the data too).

   </details>

74. **What is the full meaning of SQL?** *[BREB 2016 nipu bhai mcq 346], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   (a) Search and Query Language  
   (b) Simulation for Query Language  
   (c) Standard Query Language  
   (d) Structured Query Language

   answer: d — Structured Query Language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Structured Query Language.** SQL stands for *Structured Query Language*, the standard language for working with relational databases.

   SQL lets you create tables, add and change data, delete data, and ask questions (queries) of the data. It was first built at IBM in the 1970s (its early name was SEQUEL). It became an ANSI standard in 1986 and an ISO standard in 1987. Almost every relational database system, such as Oracle, MySQL, SQL Server and PostgreSQL, uses SQL.

   **Why the other options are wrong**

   - **(a) Search and Query Language** is not the expansion.
   - **(b) Simulation for Query Language** is not the expansion.
   - **(c) Standard Query Language** is a common trap. SQL is a *standard*, but the "S" means *Structured*.

   **Remember for the exam**

   - SQL = Structured Query Language; first name SEQUEL (Structured English Query Language), IBM.
   - Relational model proposed by E. F. Codd (1970).
   - SQL is a *declarative* (non-procedural) language: you say *what* you want, not *how* to get it.
   - PL/SQL = Oracle's Procedural Language extension of SQL.

   </details>

75. **You run a SELECT statement and multiple duplicate values are retrieved. What keyword can you use to retrieve only the non-duplicate data?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. DUPLICATE  
   b. SEPARATE  
   c. DISTINCT  
   d. INDEX

   answer: c — DISTINCT  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. DISTINCT.** Adding `DISTINCT` after `SELECT` removes duplicate rows, so each value (or combination of values) appears only once in the result.

   ```sql
   SELECT DISTINCT city FROM customer;
   ```

   If 100 customers live in 5 cities, this returns just the 5 city names. When you list several columns, `DISTINCT` removes a row only when the *whole combination* of those columns is repeated. It also treats all NULLs as one value.

   **Why the other options are wrong**

   - **a. DUPLICATE** is not an SQL keyword.
   - **b. SEPARATE** is not an SQL keyword.
   - **d. INDEX** is a separate database object that speeds up searching (`CREATE INDEX`). It does not remove duplicates from a result.

   **Remember for the exam**

   - `SELECT ALL` is the default and keeps duplicates.
   - `COUNT(DISTINCT col)` counts different values only.
   - `UNION` removes duplicate rows; `UNION ALL` keeps them.
   - The `UNIQUE` constraint stops duplicates from being *stored*; `DISTINCT` hides duplicates in a *query result*.

   </details>

76. **Which SQL keyword is used to sort the result set?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)], [nipu bhai mcq 353]*  
   a. ORDER  
   b. SORT  
   c. ORDER BY  
   d. SORT BY

   answer: c — ORDER BY  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) ORDER BY.** The `ORDER BY` clause sorts the rows of a query's result.

   `ORDER BY` is written at the end of a `SELECT`. It sorts in **ascending** order (`ASC`) by default. Add `DESC` for descending order. You can sort by more than one column; the second column breaks ties in the first.

   ```sql
   SELECT name, salary
   FROM employee
   ORDER BY salary DESC, name ASC;
   ```

   **Why the other options are wrong:**

   - **(a) ORDER** - incomplete; the keyword `BY` is required.
   - **(b) SORT** and **(d) SORT BY** - not SQL keywords for sorting a result set.

   **Remember for the exam:**

   - Default order is `ASC`.
   - Clause order when writing: `SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY`.
   - Logical order of execution: `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`, so `ORDER BY` can use column aliases from `SELECT`.
   - `GROUP BY` groups rows; `ORDER BY` only sorts them.
   - You can sort by column position too: `ORDER BY 2` sorts by the second selected column.

   </details>

77. **With SQL how can you insert "Olsen" as the "LastName" in the "Persons" table?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. INSERT INTO Persons(LastName) VALUES('Olsen')  
   b. INSERT INTO Persons (Olsen) VALUES('LastName')  
   c. INSERT INTO Person ('Olsen') INTO LastName  
   d. INSERT INTO Persons (LastName= 'Olsen')

   answer: a — INSERT INTO Persons(LastName) VALUES('Olsen')  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) INSERT INTO Persons(LastName) VALUES('Olsen').** The column names go inside brackets after the table name, and the matching values go inside brackets after `VALUES`.

   The general form of `INSERT` is:

   ```sql
   INSERT INTO table_name (column1, column2, ...)
   VALUES (value1, value2, ...);
   ```

   Here we fill only one column, `LastName`, so we list just that column and give one value, `'Olsen'`. Text values are written inside single quotes. Columns not listed get their default value or NULL.

   **Why the other options are wrong:**

   - **(b)** swaps the roles: `Olsen` is placed where a column name should be, and `'LastName'` is placed as the value.
   - **(c)** uses the wrong table name (`Person`), puts a value in the column list, and uses `INTO` twice. That is not valid SQL.
   - **(d)** `(LastName = 'Olsen')` is the style of `UPDATE ... SET`, not `INSERT`. There is no `VALUES` clause.

   **Remember for the exam:**

   - Insert into all columns: `INSERT INTO Persons VALUES (1, 'Olsen', 'Ola');` - values must follow the table's column order.
   - Insert several rows: `INSERT INTO t (a) VALUES (1), (2), (3);`
   - Copy rows from another table: `INSERT INTO t2 SELECT * FROM t1;`
   - Change data: `UPDATE Persons SET LastName = 'Olsen' WHERE id = 1;`
   - Remove rows: `DELETE FROM Persons WHERE id = 1;`

   </details>

78. **Which will delete all records from a table while keeping the table structure?** *[49th Special BCS nipu bhai mcq 365]*  
   (a) ALTER  
   (b) DELETE  
   (c) DROP  
   (d) TRUNCATE

   answer: d — TRUNCATE  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) TRUNCATE.** `TRUNCATE TABLE` removes every row from a table in one go but keeps the table itself (its columns, data types, constraints and indexes) ready for new data.

   `TRUNCATE` does not delete rows one by one. It frees the storage pages that hold the data, which makes it much faster than `DELETE` for big tables. Because it works at the storage level, it is a **DDL** command, takes no `WHERE` clause, and in most databases (such as Oracle and MySQL) cannot be rolled back.

   ```sql
   TRUNCATE TABLE employee;   -- rows gone, empty table remains
   ```

   **Why the other options are wrong**

   - **(a) ALTER** changes a table's structure (add, change or drop a column). It does not delete records.
   - **(b) DELETE** without a `WHERE` clause can also empty a table and keep its structure, but it removes rows one at a time and logs each one, so it is slower. The command made *specifically* for "remove all rows, keep structure" is `TRUNCATE`.
   - **(c) DROP** removes the rows **and** the table structure; the table no longer exists.

   **Remember for the exam**

   | | DELETE | TRUNCATE | DROP |
   |---|---|---|---|
   | Type | DML | DDL | DDL |
   | Removes | chosen rows | all rows | whole table |
   | WHERE allowed | yes | no | no |
   | Structure kept | yes | yes | no |
   | Rollback | yes | usually no | usually no |
   | Speed | slow (row by row) | fast | fast |

   </details>

79. **Which of the following will delete all records from the table with the table structure?** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) ALTER  
   (b) DELETE  
   (c) DROP  
   (d) TRUNCATE

   answer: c — DROP  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) DROP.** The question asks for the command that deletes all records *with* (together with) the table structure, and only `DROP TABLE` removes both the data and the table itself.

   ```sql
   DROP TABLE employee;
   ```

   After this statement the table, all its rows, its indexes, constraints and triggers are gone. Any later query on `employee` gives an error such as "table does not exist". `DROP` is a **DDL** (Data Definition Language) command because it changes the database structure.

   *Note on the wording:* the same book also asks "delete all records **while keeping** the table structure", and that version's answer is `TRUNCATE`. Read the word "with" carefully: *with* the structure means the structure goes too, so the answer here is `DROP`.

   **Why the other options are wrong**

   - **(a) ALTER** changes a table's design (add, modify or drop a column). It does not delete all records.
   - **(b) DELETE** removes rows (all, or only those matching a `WHERE` clause), but the empty table stays.
   - **(d) TRUNCATE** removes all rows quickly, but it **keeps** the table structure for future use.

   **Remember for the exam**

   | Command | Rows removed | Structure | Type | WHERE? |
   |---|---|---|---|---|
   | DELETE | some or all | kept | DML | yes |
   | TRUNCATE | all | kept | DDL | no |
   | DROP | all | removed | DDL | no |

   - `DELETE` can be rolled back; `TRUNCATE` and `DROP` are auto-committed in Oracle and MySQL.
   - `TRUNCATE` is faster than `DELETE` because it does not log each row.

   </details>

### SQL Query Output Analysis & Tracing (10)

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 0.** `SALARY > ALL (subquery)` is true only for a salary that is bigger than *every* salary returned by the subquery. The subquery returns all 10 salaries, including the row's own salary, and no number is bigger than itself, so no row qualifies.

   The `ALL` operator compares one value with every value in a list. The condition holds only if it holds for each value in that list. So `x > ALL (list)` is the same as `x > MAX(list)`.

   **Step-by-step trace**

   Step 1: The subquery `SELECT SALARY FROM EMPLOYEE` returns all 10 salaries. Say they are 10, 20, ..., 100 (all different and none NULL, as the question says).

   Step 2: For each row, the outer query asks: is this salary bigger than all of 10, 20, ..., 100? That is the same as asking: is it bigger than 100?

   Step 3: Even the highest salary, 100, is not bigger than 100. So every row fails.

   Step 4: `COUNT(*)` counts 0 rows.

   **Why the other options are wrong**

   - **(a) 10** would need every row to pass the test; in fact none passes.
   - **(b) 9** is the answer for `> ANY` (bigger than at least one salary), where only the lowest salary fails.
   - **(c) 5** has no logical basis here.

   **Remember for the exam**

   | Expression | Means | True when |
   |---|---|---|
   | `x > ALL (list)` | greater than every value | `x > MAX(list)` |
   | `x > ANY (list)` | greater than at least one value | `x > MIN(list)` |
   | `x < ALL (list)` | smaller than every value | `x < MIN(list)` |
   | `x < ANY (list)` | smaller than at least one value | `x < MAX(list)` |
   | `x = ANY (list)` | equal to some value | same as `IN` |
   | `x <> ALL (list)` | different from every value | same as `NOT IN` |

   - With 10 unique salaries: `> ALL` gives 0, `> ANY` gives 9, `>= ALL` gives 1, `>= ANY` gives 10.

   </details>

2. **The SQL statement** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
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

   **Correct answer: d) prints 50.** In Oracle, `ROUND(n, d)` with a **negative** `d` rounds to the *left* of the decimal point. `-1` means "round to the nearest ten", and 45.926 is nearer to 50 than to 40.

   `ROUND(n, d)` rounds the number `n` to `d` places:

   - `d > 0`: digits after the decimal point are kept, e.g. `ROUND(45.926, 2) = 45.93`.
   - `d = 0` (or left out): rounds to a whole number, e.g. `ROUND(45.926) = 46`.
   - `d < 0`: rounds to tens, hundreds and so on, e.g. `ROUND(45.926, -1) = 50`.

   **Step-by-step**

   Step 1: `-1` points at the tens place. The tens digit of 45.926 is 4.

   Step 2: Look at the digit to its right, the units digit: 5.

   Step 3: 5 or more means round up, so 40 becomes 50. All digits to the right become 0.

   `DUAL` is Oracle's built-in one-row dummy table, used when you just want to calculate a value. So the statement is legal and prints 50.

   **Why the other options are wrong**

   - **a) is illegal:** a negative second argument is allowed and documented by Oracle.
   - **b) prints garbage:** `ROUND` is a well-defined function; it gives an exact result.
   - **c) prints 045.926:** `ROUND` never adds leading zeros or keeps all the decimals.

   **Remember for the exam**

   | Expression | Result |
   |---|---|
   | `ROUND(45.926, 2)` | 45.93 |
   | `ROUND(45.926, 0)` | 46 |
   | `ROUND(45.926, -1)` | 50 |
   | `ROUND(45.926, -2)` | 0 |
   | `TRUNC(45.926, 2)` | 45.92 |
   | `TRUNC(45.926, -1)` | 40 |

   - `TRUNC` just cuts digits off; it never rounds up.

   </details>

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

   answer: c — Finds the name and ID of employees who get more than average salaries of his own department.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Finds the name and ID of employees who get more than the average salary of his own department.** The inner query uses `Parent.department`, a value from the outer row, so the average is calculated again for each employee's own department.

   This is a **correlated subquery**: a subquery that uses a column from the outer query. It cannot run on its own; it runs once for every row the outer query looks at. (The printed query has small typing errors, such as `Parent department` for `Parent.department`; the intended meaning is clear.)

   ```sql
   SELECT employee_number, name
   FROM   employees AS Parent
   WHERE  salary > (SELECT AVG(salary)
                    FROM   employees
                    WHERE  department = Parent.department);
   ```

   For each employee row (called `Parent`):

   Step 1: Take that employee's department, for example "IT".

   Step 2: The inner query finds the average salary of the IT department only.

   Step 3: If this employee's salary is higher than that average, the row is kept.

   ![Flow of a correlated subquery: GET a candidate row from the outer query, EXECUTE the inner query using that row's value, USE the inner result to keep or reject the row, then repeat](images/database-correlated-subquery-flow.webp)
   *Figure: How a correlated subquery runs — get, execute, use, repeat for every outer row. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a)** "more than average" (company-wide average) would need a plain subquery `(SELECT AVG(salary) FROM employees)` with no link to the outer row.
   - **b)** "average of all departments' salaries" is again one single average for everyone; the department filter makes it per department.
   - **d) None** is wrong because option c describes the query exactly.

   **Remember for the exam**

   | | Simple (non-correlated) subquery | Correlated subquery |
   |---|---|---|
   | Uses outer column? | No | Yes |
   | Runs | once | once per outer row |
   | Can run alone? | Yes | No |
   | Speed | faster | slower |

   - `EXISTS` / `NOT EXISTS` are usually written with correlated subqueries.

   </details>

4. **What will be the output of the following SQL "Select Round (232.420, -2) AS Round Value"?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*  
   (a) 240  
   (b) 200  
   (c) 233  
   (d) Syntax error

   answer: b — 200  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 200.** `ROUND(n, -2)` rounds to the nearest **hundred**. 232.420 lies between 200 and 300 and is closer to 200, so the result is 200.

   When the second argument of `ROUND` is negative, rounding happens to the *left* of the decimal point: `-1` = nearest ten, `-2` = nearest hundred, `-3` = nearest thousand. `AS Round_Value` only gives the result column a name (an *alias*).

   **Step-by-step**

   Step 1: `-2` points at the hundreds digit of 232.420, which is 2.

   Step 2: Check the next digit to the right (the tens digit): 3.

   Step 3: 3 is less than 5, so we round down. The hundreds digit stays 2 and everything after it becomes 0.

   Result: **200**.

   **Why the other options are wrong**

   - **(a) 240** is not a multiple of 100, so it cannot be a result of rounding to hundreds. Even rounding to tens, `ROUND(232.42, -1)`, gives 230, not 240.
   - **(c) 233** would come from `CEIL(232.42)` (round up to a whole number). Even `ROUND(232.420, 0)` gives 232, not 233.
   - **(d) Syntax error:** a negative second argument is valid in Oracle, MySQL and SQL Server. (The alias needs no quotes only if written as one word, such as `Round_Value`.)

   **Remember for the exam**

   | Expression | Result |
   |---|---|
   | `ROUND(232.420, 1)` | 232.4 |
   | `ROUND(232.420)` | 232 |
   | `ROUND(232.420, -1)` | 230 |
   | `ROUND(232.420, -2)` | 200 |
   | `ROUND(250, -2)` | 300 (5 rounds up) |
   | `CEIL(232.42)` / `FLOOR(232.42)` | 233 / 232 |

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. 9.** `SALARY > ANY (subquery)` is true when a salary is bigger than **at least one** salary in the list. Every salary except the smallest one is bigger than the smallest, so 9 of the 10 rows pass.

   The `ANY` operator (also called `SOME`) compares a value with each value in a list, and it is true if the comparison is true for at least one of them. So `x > ANY (list)` is the same as `x > MIN(list)`.

   **Step-by-step trace**

   Step 1: The subquery returns all 10 salaries. Since they are unique and not NULL, say they are 10, 20, ..., 100.

   Step 2: For each row ask: is this salary bigger than at least one value in the list? That is: is it bigger than 10?

   Step 3: Salary 10 is not bigger than 10 (and not bigger than any other value), so it fails. Salaries 20 to 100 all pass.

   Step 4: `COUNT(*)` = 9.

   **Why the other options are wrong**

   - **a. 0** is the answer for `> ALL`, where a value must beat every salary, including its own.
   - **b. 5** would need a condition like "above the median"; `ANY` does not do that.
   - **d. 10** would need even the smallest salary to pass; it cannot be bigger than itself or the others.

   **Remember for the exam**

   | Expression | Means | True when |
   |---|---|---|
   | `x > ALL (list)` | greater than every value | `x > MAX(list)` |
   | `x > ANY (list)` | greater than at least one value | `x > MIN(list)` |
   | `x < ALL (list)` | smaller than every value | `x < MIN(list)` |
   | `x < ANY (list)` | smaller than at least one value | `x < MAX(list)` |
   | `x = ANY (list)` | equal to some value | same as `IN` |
   | `x <> ALL (list)` | different from every value | same as `NOT IN` |

   - With 10 unique salaries: `> ANY` = 9, `> ALL` = 0, `>= ANY` = 10, `>= ALL` = 1.

   </details>

6. **Table programmer has 10 records. It has a non-NULL SALARY column which is also unique. What will be the output of the following SQL statement?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*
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

   **Correct answer: (a) 0.** `SALARY > ALL (...)` keeps a row only if its salary is bigger than *every* salary in the table. The list also contains that row's own salary, and no value is bigger than itself, so no row passes and `COUNT(*)` returns 0.

   **How `ALL` works:** `x > ALL (list)` is true only when the comparison is true for each value in the list. That is the same as `x > MAX(list)`.

   **Step-by-step trace**

   Step 1: The subquery `SELECT SALARY FROM programmer` returns all 10 salaries (unique, no NULLs). Call them 1 to 10 for simplicity.

   Step 2: For each row ask: is the salary greater than all of 1, 2, ..., 10? In other words, is it greater than 10?

   Step 3: The largest salary, 10, is equal to 10, not greater. Every other salary is even smaller. So all 10 rows fail.

   Step 4: `COUNT(*)` counts 0 rows.

   **Why the other options are wrong**

   - **(b) 5** has no basis; `ALL` does not compare with an average or median.
   - **(c) 9** is the answer to the twin question with `> ANY` (bigger than the minimum).
   - **(d) 10** would mean every row beats every salary, which is impossible.

   **Remember for the exam**

   - `> ALL` = greater than the maximum → here 0 rows.
   - `> ANY` / `> SOME` = greater than the minimum → here 9 rows.
   - `>= ALL` → 1 row (the maximum itself).
   - `= ANY` is the same as `IN`; `<> ALL` is the same as `NOT IN`.
   - If the subquery returns an empty list, `> ALL` is true for every row and `> ANY` is false for every row.

   </details>

7. **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 91 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 948], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 996]*  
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

   **Correct answer: b. `SELECT COUNT(*) FROM Delivery Record`** gives 4, which is the largest of the four results (the others give 2, 3 and 3).

   Each option uses an **aggregate function**: a function that takes many rows and returns one value. Let us work out each one from the table.

   | Option | What it does | Rows used | Result |
   |---|---|---|---|
   | a. `AVG(Quantity)` for F101 | average quantity of F101 | 3 and 1 | (3 + 1) / 2 = **2** |
   | b. `COUNT(*)` | number of rows | all 4 rows | **4** |
   | c. `SUM(Quantity)` on 2021-03-16 | total quantity on that date | 1 and 2 | 1 + 2 = **3** |
   | d. `MAX(Quantity)` | biggest quantity | 3, 2, 1, 2 | **3** |

   So option b, with 4, is the largest.

   **Why the other options are wrong**

   - **a.** The average of F101's quantities is only 2.
   - **c.** Only two rows have the date 2021-03-16, and their quantities add up to 3.
   - **d.** The biggest single quantity in the table is 3.

   (The printed column names, like `Product No.` and `Delivery Record` with a space, would need quotes or underscores in real SQL; the intended meaning is clear.)

   **Remember for the exam**

   - `COUNT(*)` counts all rows, including rows with NULLs.
   - `COUNT(col)` counts only non-NULL values of `col`.
   - `SUM`, `AVG`, `MAX`, `MIN` ignore NULL values.
   - `AVG` = `SUM / COUNT` of the non-NULL values.
   - Aggregate functions cannot be used in `WHERE`; filter groups with `HAVING`.

   </details>

8. **Consider the following relational data table, Employee. Now, find the output for the following SQL Statement?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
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

   **Correct answer: d. 64.** Listing tables in `FROM` with commas and no join condition makes a **Cartesian product** (cross join), so the row count is $n \times n \times n = n^3$. With the 4-row Employee table this question uses, $4^3 = 64$.

   A **Cartesian product** pairs every row of one table with every row of another. If table A has *m* rows and table B has *n* rows, `A, B` gives $m \times n$ rows. Adding a third table multiplies again.

   **Step-by-step**

   Step 1: `Employee, Employee` → 4 × 4 = 16 combined rows.

   Step 2: Adding the third `Employee` → 16 × 4 = 64 rows.

   Step 3: There is no `WHERE` clause, so no row is removed. `COUNT(*)` = **64**.

   ```sql
   SELECT COUNT(*) FROM Employee e1, Employee e2, Employee e3;  -- 4 * 4 * 4 = 64
   ```

   (The table itself is not printed with this question; the answer key assumes 4 rows. Also, most real databases need different *aliases* such as `e1, e2, e3` when the same table is listed more than once.)

   **Why the other options are wrong**

   - **a. 4** is the row count of one Employee table alone.
   - **b. 27** would be the answer only if the table had 3 rows ($3^3$).
   - **c. 32** is not a cube of any whole number, so it cannot come from a three-way product of one table.

   **Remember for the exam**

   - `FROM A, B` (no condition) = `A CROSS JOIN B` → rows = rows(A) × rows(B).
   - Columns in a Cartesian product = columns(A) + columns(B).
   - A table with *n* rows joined with itself *k* times gives $n^k$ rows.
   - Adding a join condition in `WHERE` turns the product into an inner join.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) `SELECT COUNT(*) FROM Delivery Record`** returns 4, the largest value; the other three queries return 2, 3 and 3.

   All four options use **aggregate functions**, which turn many rows into one value. Work out each one from the table:

   | Option | Rows it uses | Calculation | Result |
   |---|---|---|---|
   | a) `AVG(Quantity)` where Product id = 'F101' | 3, 1 | (3 + 1) / 2 | **2** |
   | b) `COUNT(*)` | all 4 rows | count rows | **4** |
   | c) `SUM(Quantity)` where Date = '2020-10-16' | 1, 2 | 1 + 2 | **3** |
   | d) `MAX(Quantity)` | 3, 2, 1, 2 | largest | **3** |

   4 is greater than 3, 3 and 2, so option b wins.

   **Why the other options are wrong**

   - **a)** F101 has quantities 3 and 1, whose average is only 2.
   - **c)** The two rows dated 2020-10-16 add up to just 3.
   - **d)** The largest single quantity is 3.

   (Names like `Delivery Record` and `Product id` contain spaces; real SQL would need quotes or underscores, but the meaning is clear.)

   **Remember for the exam**

   - `COUNT(*)` counts every row; `COUNT(column)` skips NULLs; `COUNT(DISTINCT column)` counts different values.
   - `SUM`, `AVG`, `MIN`, `MAX` ignore NULLs.
   - `WHERE` filters rows **before** aggregation; `HAVING` filters groups **after** aggregation.
   - Without `GROUP BY`, an aggregate query returns exactly one row.

   </details>

10. **Consider the following Employee Table and the SQL query given:** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 995]*  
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

   **Correct answer: c) 2.** The `WHERE work_hour > 6` filter removes the only row of id 3 (6 hours), so only ids 1 and 2 are left, and `GROUP BY id` makes one output row for each of them.

   SQL runs the parts of this query in a fixed order: first `FROM`, then `WHERE` (filter rows), then `GROUP BY` (make groups), and last `SELECT` (show one row per group).

   **Step-by-step trace**

   Step 1 — `WHERE work_hour > 6` keeps rows with more than 6 hours:

   | id | Work_hour | Kept? |
   |---|---|---|
   | 1 | 8 | yes |
   | 1 | 8 | yes |
   | 1 | 9 | yes |
   | 2 | 7 | yes |
   | 2 | 8 | yes |
   | 3 | 6 | **no** (6 is not greater than 6) |

   Step 2 — `GROUP BY id` makes groups from the kept rows: id 1 and id 2.

   Step 3 — `SELECT id, SUM(work_hour)` gives one row per group:

   | id | sum(work_hour) |
   |---|---|
   | 1 | 25 |
   | 2 | 15 |

   So the query returns **2 rows**.

   **Why the other options are wrong**

   - **a) 3** would be right only if id 3 survived the filter; `>` is strict, so 6 is dropped.
   - **b) 4** has no basis; there are only 3 different ids in the whole table.
   - **d) 0** would need every row to fail the filter; five rows pass.

   **Remember for the exam**

   - Logical order: `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY`.
   - Number of rows from `GROUP BY` = number of different group values that survive `WHERE` (and `HAVING`).
   - `WHERE` cannot use aggregates; `HAVING SUM(work_hour) > 20` would filter groups and leave only id 1.

   </details>

## DBMS Concepts & Architecture (42)

### DBMS Concepts, Architecture & Administration (36)

1. **Which technique distributes database data across multiple nodes?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Normalization  
   B) Caching  
   C) Sharding  
   D) Indexing

   answer: C — Sharding  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Sharding.** Sharding splits one large database into smaller pieces called *shards* and stores each shard on a different server (node).

   **Why it is right**

   When one server can no longer hold all the data or handle all the requests, we can split the rows of a table into groups. Each group is a *shard*. For example, customers with IDs 1–1,000,000 go to server 1, the next million to server 2, and so on. This is called *horizontal partitioning*, because the table is cut by rows. A value called the *shard key* (such as customer ID) decides which shard a row belongs to. Each server now holds less data and serves fewer requests, so the system can grow by simply adding servers. This is called *horizontal scaling* (scale-out).

   **Why the other options are wrong**

   - **A) Normalization** splits tables to remove repeated data inside one database. It does not spread data across nodes.
   - **B) Caching** keeps a copy of frequently used data in fast memory. It speeds up reads but does not divide the data.
   - **D) Indexing** builds a lookup structure to find rows faster on the same server.

   **Remember for the exam**

   | Term | What it means |
   |---|---|
   | Sharding | Rows split across many servers (horizontal partitioning across nodes) |
   | Horizontal partitioning | Split a table by rows |
   | Vertical partitioning | Split a table by columns |
   | Replication | Same data copied to many servers (for availability) |
   | Shard key | Column that decides which shard a row goes to |
   | Scale-out vs scale-up | Add more servers vs make one server bigger |

   - MongoDB and Cassandra support sharding out of the box.

   </details>

2. **A distributed store keeps serving requests on both sides of a network partition. According to the CAP theorem, which property is sacrificed?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) Partition tolerance  
   (b) Availability  
   (c) Latency  
   (d) Consistency

   answer: d — Consistency  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Consistency.** If a system keeps answering requests on both sides of a network split, the two sides can no longer agree on the latest data, so consistency is lost.

   **Why it is right**

   The **CAP theorem** says a distributed data store can fully guarantee only two of these three properties at once:

   - **C – Consistency:** every read gets the most recent write, so all nodes show the same data.
   - **A – Availability:** every request gets a (non-error) response.
   - **P – Partition tolerance:** the system keeps working even when the network between nodes breaks (a *partition*).

   Real networks do break, so P is a must. During a partition the system has to choose. In the question, both sides keep serving requests, so the system chose **Availability**. A write on one side cannot reach the other side, so a reader on the other side may get old (stale) data. That is a loss of **Consistency**. Such a system is called an **AP** system.

   ![Venn diagram of the CAP theorem showing Consistency, Availability and Partition Tolerance circles with the CP, CA and AP overlaps](images/database-cap-theorem-venn-diagram.webp)
   *Figure: CAP theorem — a system can be CP, AP or CA. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Partition tolerance** is not given up; the system is still running across the partition.
   - **(b) Availability** is kept, because both sides still answer requests.
   - **(c) Latency** is not one of the three CAP properties.

   **Remember for the exam**

   | Type | Gives up | Examples |
   |---|---|---|
   | CP | Availability during a partition | MongoDB (default), HBase |
   | AP | Consistency during a partition | Cassandra, CouchDB, DynamoDB |
   | CA | Partition tolerance (only on a single site) | Traditional single-node RDBMS |

   - CAP was proposed by Eric Brewer.
   - AP systems usually offer *eventual consistency*: replicas agree once the network heals.

   </details>

3. **Whis is a relational databased management system (RDBMS)?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) MySQL  
    খ) Python  
    গ) Java  
    ঘ) Linux

   answer: ক — MySQL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: ক) MySQL.** MySQL is a relational database management system (RDBMS): it stores data in tables of rows and columns and is queried with SQL.

   **Why it is right**

   An **RDBMS** is software that keeps data in *relations* (tables) and lets tables be linked with keys. You read and change the data with **SQL** (Structured Query Language). MySQL, first released in 1995 and now owned by Oracle Corporation, is one of the most widely used open-source RDBMS products. It is the "M" in the popular LAMP web stack (Linux, Apache, MySQL, PHP).

   **Why the other options are wrong**

   - **খ) Python** is a general-purpose programming language, not a database system.
   - **গ) Java** is also a programming language.
   - **ঘ) Linux** is an operating system.

   **Remember for the exam**

   | Category | Examples |
   |---|---|
   | RDBMS | MySQL, Oracle, PostgreSQL, Microsoft SQL Server, MS Access, IBM DB2, SQLite, MariaDB |
   | NoSQL databases | MongoDB, Cassandra, Redis, CouchDB, HBase, Neo4j |
   | Programming languages | Python, Java, C, C++ |
   | Operating systems | Linux, Windows, macOS |

   - The relational model was proposed by **E. F. Codd** in 1970.

   </details>

4. **Data about data is called-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Data dictionary  
   (b) Data bank  
   (c) Meta Data  
   (d) Warehouse

   answer: c — Meta Data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Meta Data.** *Metadata* means "data about data": it describes other data instead of being the data itself.

   **Why it is right**

   Think of a table `Student(ID, Name, CGPA)`. The rows such as `101, Rahim, 3.75` are the data. Facts *about* that data — the column names, their data types (`INT`, `VARCHAR(50)`), their sizes, which column is the primary key, who owns the table — are **metadata**. The DBMS needs metadata to understand how to store and check the real data.

   **Why the other options are wrong**

   - **(a) Data dictionary** is the *place* (a set of system tables) where a DBMS keeps its metadata. It is a container of metadata, not the name for "data about data".
   - **(b) Data bank** is an old term for a large collection of stored data.
   - **(d) Warehouse** (data warehouse) is a big store of historical data used for analysis and reporting.

   **Remember for the exam**

   - **Metadata** = data about data.
   - **Data dictionary / system catalog** = where the DBMS stores metadata. An *active* dictionary is updated automatically by the DBMS; a *passive* one is updated by hand.
   - **Schema** = the design (structure) of the database; it is itself described by metadata.
   - **Instance** = the actual data in the database at one moment.
   - In a data warehouse, metadata also records where the data came from and how it was transformed.

   </details>

5. **Data about data is also called—[ ডেটা সম্পর্কে ডেটা (Data about data)—কে কী বলা হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Data store  
   (b) Data bank  
   (c) Meta Data  
   (d) Warehouse

   answer: c — Meta Data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Meta Data.** *Metadata* means "data about data": information that describes other data, such as its name, type, size, format, owner or creation date.

   **Why it is right:** Take a photo file. The picture itself is the data. The file name, size, date taken and camera model are metadata — they describe the photo. In a database, the table names, column names, data types and constraints are metadata. A DBMS keeps this metadata in its *data dictionary* (also called the system catalog).

   **Why the other options are wrong:**
   - (a) Data store — any place where data is kept (for example, a file or database). It is not "data about data".
   - (b) Data bank — a large collection of data, often on one subject. Again, not data about data.
   - (d) Warehouse (data warehouse) — a large store of historical data, combined from many sources, used for analysis and reporting.

   **Remember for the exam:**
   - Types of metadata: *descriptive* (title, author, keywords), *structural* (how parts are arranged), *administrative* (file type, creation date, rights).
   - Data dictionary / system catalog = where a DBMS stores metadata.
   - Data warehouse → used for OLAP (analysis); a smaller, subject-focused part is a *data mart*.
   - Data mining = finding hidden patterns in large data.

   </details>

6. **Which level of abstraction specifies the data and relationships between data?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Conceptual Level (Logical Level)

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Conceptual level (also called the Logical level).** This level describes *what* data is stored in the database and *what relationships* exist among those data.

   **Why it is right**

   A DBMS hides complex details from users through three levels of **data abstraction** (hiding details that a user does not need):

   - **Physical (internal) level** — the lowest level. It describes *how* data is actually stored: files, blocks, indexes and access paths.
   - **Logical (conceptual) level** — the middle level. It describes *what* data is stored and the relationships among them, for example the tables, their attributes, keys and constraints. The whole database is described here using simple structures, and the database administrator works at this level.
   - **View (external) level** — the highest level. Each user or program sees only the part of the database it needs.

   ![Three-schema architecture showing External, Conceptual and Physical levels with logical and physical data independence between them](images/database-three-schema-architecture-levels.jpg)
   *Figure: The three levels of the ANSI/SPARC architecture. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Level | Also called | Describes | Main user |
   |---|---|---|---|
   | Physical | Internal | How data is stored | DBMS / system designer |
   | Logical | Conceptual | What data and their relationships | DBA |
   | View | External | Part of data seen by a user | End users |

   - **Physical data independence:** change the physical level without changing the logical level.
   - **Logical data independence:** change the logical level without changing views; it is harder to achieve.
   - This three-level model is called the **ANSI/SPARC three-schema architecture**.

   </details>

7. **Which level of abstraction specifies the data and the relationships between the data?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Logical level (also called the conceptual level).** It describes what data is stored in the database and the relationships among those data.

   **Why it is right**

   *Data abstraction* means hiding details that a user does not need. A DBMS uses three levels of it:

   - **Physical level** – *how* the data is actually stored on disk (files, blocks, indexes). This is the lowest level.
   - **Logical level** – *what* data is stored and how the pieces relate: the tables, their attributes, keys and constraints. The database administrator (DBA) decides the logical design. This is the level the question asks about.
   - **View level** – the part of the database that one user or application sees. A bank teller may see account balances but not employee salaries. This is the highest level.

   Because the levels are separated, the DBA can change the storage (physical level) without users having to change their programs.

   **Remember for the exam**

   | Level | Other name | Answers the question |
   |---|---|---|
   | Physical | Internal | *How* is data stored? |
   | Logical | Conceptual | *What* data, and what relationships? |
   | View | External | *Which part* does this user see? |

   - One database has one physical schema, one logical schema and many view schemas (subschemas).
   - *Physical data independence* is between physical and logical levels; *logical data independence* is between logical and view levels.
   - The design at a level is the **schema**; the data at a moment is the **instance**.

   </details>

8. **Which of the following is not a function of a database administrator?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Database the design  
   b) Backing up the database  
   c) Query processing  
   d) User coordination

   answer: c — Query processing  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Query processing.** Query processing is carried out automatically by the DBMS software (its query processor), not by the database administrator.

   **Why it is right**

   A **database administrator (DBA)** is the person who has central control over the database. The DBA's job is to plan, protect and manage it: design the schema, decide storage, grant access rights to users, take backups and restore after failures, tune performance and coordinate with users and developers.

   **Query processing** is different. When a user runs an SQL query, the DBMS **query processor** parses it, checks it, chooses the best execution plan (*query optimization*) and runs it. This happens inside the software for every query; no person does it by hand. The DBA may *tune* performance, for example by adding indexes, but the processing itself is a DBMS function.

   ![Grid of DBA responsibilities: installation, deployment, replication, auditing, security, maintenance, backup and documentation](images/database-dba-responsibilities.webp)
   *Figure: Typical responsibilities of a DBA. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a) Database design** — the DBA defines the schema and storage structure.
   - **b) Backing up the database** — backup and recovery is a core DBA duty.
   - **d) User coordination** — the DBA creates users, grants rights and works with users and developers.

   **Remember for the exam**

   - DBA functions: schema definition, storage structure and access-method definition, schema and physical organisation changes, granting authorization, routine maintenance (backup, space monitoring, performance tuning).
   - DBMS functions: query processing, transaction management, concurrency control, recovery and integrity checking.
   - The **data administrator (DA)** handles policy and planning; the **DBA** handles the technical side.

   </details>

9. **Assume that you want to improve database performance and willing to see the amount of swap space. Which command you can use in LINUX OS environment?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Lsps -a  
   b) Swapinfo -m  
   c) Swapon -s  
   d) Swap -l and Swap -s

   answer: c — Swapon -s  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Swapon -s.** On Linux, `swapon -s` (summary) lists every active swap area with its type, size, used space and priority.

   **Why it is right**

   **Swap space** is a part of the disk that the operating system uses as extra memory when RAM is full. A database server that keeps swapping becomes slow, so a DBA checks swap usage while tuning performance. On Linux:

   ```bash
   swapon -s          # list swap areas (same as: cat /proc/swaps)
   swapon --show      # newer, more readable form
   free -h            # RAM and swap totals in human-readable units
   ```

   **Why the other options are wrong**

   The other commands also show swap, but on other Unix systems, not Linux:

   - **a) `lsps -a`** — IBM **AIX** command that lists paging spaces.
   - **b) `swapinfo -m`** — **HP-UX** command for swap (paging) information.
   - **d) `swap -l` and `swap -s`** — **Solaris** commands; `-l` lists swap areas and `-s` gives a summary.

   **Remember for the exam**

   | OS | Command to check swap |
   |---|---|
   | Linux | `swapon -s`, `free`, `cat /proc/swaps`, `vmstat` |
   | Solaris | `swap -l`, `swap -s` |
   | AIX | `lsps -a`, `lsps -s` |
   | HP-UX | `swapinfo` |

   - `mkswap` prepares a swap area, `swapon` turns it on, `swapoff` turns it off (Linux).

   </details>

10. **In oracle to change the DB_Block_size parameter, you need to-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Re-create the database  
   b) Alter the database  
   c) Move database to temporary  
   d) Update the table types of the database

   answer: a — Re-create the database  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Re-create the database.** `DB_BLOCK_SIZE` is fixed when the database is created; Oracle's reference says to set it at creation time and not alter it afterward, so the only way to change it is to create a new database.

   **Why it is right**

   A **data block** is the smallest unit of storage that Oracle reads from or writes to disk. `DB_BLOCK_SIZE` sets the size of the standard block (commonly 8 KB; usually 2 KB to 32 KB). This size is written into the structure of the SYSTEM tablespace and the data files when you run `CREATE DATABASE`. Oracle documents this parameter as *not modifiable*. To get a different standard block size you must create a new database with the new value and move (export/import) the data into it.

   **Why the other options are wrong**

   - **b) Alter the database** — `ALTER DATABASE` or `ALTER SYSTEM` cannot change `DB_BLOCK_SIZE`.
   - **c) Move database to temporary** — this is not a real way to change block size.
   - **d) Update the table types** — table types have nothing to do with the block size.

   **Remember for the exam**

   - `DB_BLOCK_SIZE` = standard block size, set once at database creation.
   - Since Oracle 9i, a database can have tablespaces with *non-standard* block sizes using the `BLOCKSIZE` clause plus the matching `DB_nK_CACHE_SIZE` buffer cache.
   - Storage hierarchy in Oracle: **data block → extent → segment → tablespace**.
   - Bigger blocks suit data warehouses (large scans); smaller blocks suit OLTP (small random reads).

   </details>

11. **Which of the following controls the execution of application program and UI in two tier client/server architecture?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Modulation side  
   b) Server side  
   c) Host side  
   d) None of the above

   answer: c — Host side  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Host side.** In a two-tier client/server system, the user interface and the application program run on the **client machine (the client host)**; the server only manages the database.

   **Why it is right**

   In a **two-tier architecture** there are only two parts:

   - **Client (tier 1):** the user's computer. It runs the *user interface* (screens, forms) and the *application program* (business logic). It connects directly to the database server, for example through ODBC or JDBC.
   - **Server (tier 2):** the database server. It does query processing, transaction management and data storage.

   So the execution of the application program and the UI is controlled on the client host. Standard references word it as "the client side", and option (c) "Host side" is the printed option that refers to that client host. Because the client does most of the work, this model is also called a **fat client** (thick client) model.

   ![Two-tier architecture: user and application on the client, connected over the network to the database system on the server](images/database-dbms-2-tier-architecture.webp)
   *Figure: DBMS 2-tier architecture. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a) Modulation side** — modulation is a data-communication term, not a tier.
   - **b) Server side** — the server handles query processing and transactions, not the UI.
   - **d) None of the above** — the client host does control the UI and application.

   **Remember for the exam**

   | Architecture | Where the application logic runs |
   |---|---|
   | 1-tier | Everything on one machine |
   | 2-tier | Client (UI + application) ↔ database server |
   | 3-tier | Client (UI) ↔ application server (logic) ↔ database server |

   - 2-tier: simple and fast for few users, but poor scalability and weaker security.
   - 3-tier: better scalability and security; used by most web applications.

   </details>

12. **LGWR process writes information into-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) Database files  
   b) Control Files  
   c) Redo log Files  
   d) All of the above

   answer: c — Redo log Files  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Redo log Files.** The Log Writer process (LGWR) writes the contents of the redo log buffer in memory to the **online redo log files** on disk.

   **Why it is right**

   Every change made to an Oracle database is first recorded as a *redo entry* in a memory area called the **redo log buffer**. **LGWR** (Log Writer) is an Oracle background process that copies these entries to the **online redo log files**. If the database crashes, Oracle replays the redo log to recover committed changes.

   LGWR writes when:

   - a user **commits** a transaction (a commit is complete only after LGWR writes the redo),
   - the redo log buffer is one-third full,
   - every three seconds,
   - before DBWn writes changed data blocks to disk (*write-ahead* rule).

   **Why the other options are wrong**

   - **a) Database files** — the data files are written by **DBWn** (Database Writer), not LGWR.
   - **b) Control files** — checkpoint information in control files and data file headers is updated by **CKPT** (Checkpoint process).
   - **d) All of the above** — wrong, because LGWR's job is only the redo log.

   **Remember for the exam**

   | Process | Writes to / does |
   |---|---|
   | LGWR | Redo log buffer → online redo log files |
   | DBWn | Dirty buffers → data files |
   | CKPT | Checkpoint info → control file and data file headers |
   | ARCn | Full online redo logs → archived redo logs (ARCHIVELOG mode) |
   | SMON | Instance recovery after a crash |
   | PMON | Cleans up after failed user processes |

   </details>

13. **Data integrity problems in a DBMS is caused due to-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Missing Data  
   b) Data inconsistency  
   c) Data Redundancy  
   d) Security constraints

   answer: c — Data Redundancy  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Data Redundancy.** When the same data is stored in several places, an update may change one copy but not the others, and the database ends up with conflicting values — an integrity problem.

   **Why it is right**

   **Data integrity** means the data is accurate and consistent. **Data redundancy** means the same fact is stored more than once. Suppose a customer's address is stored in both the `Orders` file and the `Customers` file. If the customer moves and only `Customers` is updated, the two copies now disagree. This mismatch is **data inconsistency**, and it is the *result* of redundancy. So redundancy is the *cause*, and inconsistency is the *symptom* of the integrity problem.

   This is a classic weakness of old *file-processing systems*. A DBMS reduces it by keeping data in one place and by using **normalization**, which splits tables so each fact is stored once.

   **Why the other options are wrong**

   - **a) Missing data** is a completeness issue (for example, NULL values), not the classic cause named in textbooks.
   - **b) Data inconsistency** is the *effect* that redundancy produces, not the root cause.
   - **d) Security constraints** protect data from unauthorised users; they do not cause integrity problems.

   **Remember for the exam**

   - Redundancy → inconsistency → loss of integrity.
   - Redundancy also causes **update, insert and delete anomalies**; normalization removes them.
   - Problems of file-processing systems: redundancy and inconsistency, difficulty accessing data, data isolation, integrity problems, atomicity problems, concurrent-access anomalies, security problems.
   - Integrity is enforced with **constraints**: domain, entity integrity (primary key not NULL), referential integrity (foreign key).

   </details>

14. **A collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints, is known as-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Data organization  
   b) Data Binding  
   c) Data schemas  
   d) Data models

   answer: d — Data models  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Data models.** This is the textbook definition of a data model: a collection of conceptual tools for describing data, data relationships, data semantics and consistency constraints.

   **Why it is right**

   A **data model** is the set of ideas a DBMS uses to describe the structure of a database. It tells us:

   - what **data** is stored (for example, students and courses),
   - the **relationships** among the data (a student *enrolls in* a course),
   - the **semantics**, i.e. the meaning of the data,
   - the **consistency constraints**, i.e. rules the data must obey (a CGPA must be between 0 and 4).

   Every database is built on top of some data model. The relational model, for example, describes everything as tables.

   **Why the other options are wrong**

   - **a) Data organization** is a general phrase about arranging data, not the formal term.
   - **b) Data binding** is a programming idea: linking a variable or UI element to a data source.
   - **c) Data schemas** describe the design of *one particular* database, written using a data model. The schema is the result; the model is the tool.

   **Remember for the exam**

   | Data model | Key idea |
   |---|---|
   | Relational | Data in tables (relations); E. F. Codd, 1970 |
   | Entity-Relationship (ER) | Entities, attributes, relationships; used for design; Peter Chen, 1976 |
   | Hierarchical | Tree structure, parent–child (IBM IMS) |
   | Network | Graph structure, records with many parents (CODASYL) |
   | Object-based | Objects, classes and inheritance |
   | Semi-structured | XML, JSON |

   </details>

15. **Which is the oracle component that contains the memory structures and background process?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Instance  
   b) Server  
   c) SGA  
   d) Database files

   answer: a — Instance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Instance.** In Oracle, an *instance* is the set of memory structures (the SGA) plus the background processes that run on the server and manage the database.

   **Why it is right**

   Oracle separates two things:

   - **Database** — the physical files on disk: data files, control files and online redo log files.
   - **Instance** — what runs in memory: the **System Global Area (SGA)**, a shared memory area, together with the **background processes** such as DBWn, LGWR, CKPT, SMON and PMON.

   When you "start up" Oracle, you start the instance; the instance then mounts and opens the database files. One instance normally opens one database. In **Oracle RAC** (Real Application Clusters), many instances on different servers open the same single database.

   **Why the other options are wrong**

   - **b) Server** — the Oracle server is the *instance plus the database* together, not only the memory and processes.
   - **c) SGA** — the SGA is only the shared memory part of the instance; it does not include the background processes.
   - **d) Database files** — these are on disk, not in memory.

   **Remember for the exam**

   | Part | Contains |
   |---|---|
   | Instance | SGA + background processes |
   | SGA | Database buffer cache, shared pool, redo log buffer, large pool, Java pool |
   | PGA | Private memory of each server process |
   | Database | Data files, control files, redo log files |

   - Startup stages: `NOMOUNT` (instance started) → `MOUNT` (control file read) → `OPEN` (data files and redo logs opened).

   </details>

16. **The three different application logic components are which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Presentation, Client, and Storage  
   b) Presentation, Client, and Processing  
   c) Presentation, Processing, and Storage  
   d) Presentation, Processing, and Network

   answer: c — Presentation, Processing, and Storage  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Presentation, Processing, and Storage.** Client/server application logic is divided into presentation logic, processing logic and storage logic.

   **Why it is right**

   Any database application does three kinds of work:

   - **Presentation logic** — input and output with the user: screens, forms, keyboard and mouse input, reports on the monitor or printer.
   - **Processing logic** — the business rules and data handling: checking inputs, doing calculations, deciding what to do.
   - **Storage logic** — storing and retrieving data on disk, usually done by the DBMS.

   Client/server architectures differ only in *where* these three parts run. In a two-tier system the client usually holds presentation and much of processing, while the server holds storage. In a three-tier system each part can sit on its own tier.

   ![Three-tier architecture: user and application client, then application server and database system across the network](images/database-dbms-3-tier-architecture.webp)
   *Figure: DBMS 3-tier architecture. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a) Presentation, Client, and Storage** — "client" is a machine/tier, not a logic component.
   - **b) Presentation, Client, and Processing** — again "client" is not a logic component, and storage is missing.
   - **d) Presentation, Processing, and Network** — the network connects tiers; it is not one of the logic components.

   **Remember for the exam**

   | Logic component | Typical tier |
   |---|---|
   | Presentation | Client (browser / desktop app) |
   | Processing (business logic) | Application server (middle tier) |
   | Storage (data access) | Database server |

   - *Fat client*: most processing on the client. *Thin client*: client does only presentation.

   </details>

17. **Of the functions provided by a DBMS. Which of the following is a means for achieving protection for data confidentiality?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Checking referential constraints when the data is updated  
   b) Managing a transaction that combines a series of processes as a logical Unit.  
   c) Managing the data access rights of users.  
   d) Placing an exclusive lock on the data before it is updated

   answer: c — Managing the data access rights of users.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Managing the data access rights of users.** Confidentiality means only authorised people can read the data, and a DBMS protects it by controlling who has which access rights.

   **Why it is right**

   Information security has three main goals, often called the **CIA triad**:

   - **Confidentiality** — data is not disclosed to unauthorised users.
   - **Integrity** — data is correct and is not changed wrongly.
   - **Availability** — data is available when needed.

   A DBMS protects **confidentiality** through *access control*. The DBA creates user accounts and gives each user only the rights they need, using SQL commands like:

   ```sql
   GRANT SELECT ON Account TO teller;
   REVOKE UPDATE ON Account FROM teller;
   ```

   A user without the `SELECT` privilege cannot read the table, so the data stays confidential.

   **Why the other options are wrong**

   - **a) Checking referential constraints** protects **integrity**: a foreign key must point to an existing row.
   - **b) Managing a transaction as a logical unit** gives **atomicity and consistency** (all-or-nothing updates), not secrecy.
   - **d) Placing an exclusive lock** is **concurrency control**; it stops two users changing the same data at once.

   **Remember for the exam**

   | DBMS function | Protects |
   |---|---|
   | Access rights (GRANT/REVOKE), views, encryption | Confidentiality |
   | Constraints (primary key, foreign key, CHECK) | Integrity |
   | Transactions (ACID) | Atomicity, consistency |
   | Locks, timestamps | Correct concurrent access |
   | Backup and recovery | Availability / durability |

   - Access-control models: **DAC** (discretionary, GRANT/REVOKE), **MAC** (mandatory, security labels), **RBAC** (role-based).

   </details>

18. **Oracle materialized views or SNAPSHOTS is used-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Hiding data from users  
   b) Dynamic data replication  
   c) Table Space Reduction  
   d) Data Abstraction

   answer: b — Dynamic data replication  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Dynamic data replication.** Oracle's documentation says materialized views (called *snapshots* in older releases) are used to replicate data to other sites and to cache the results of expensive queries.

   **Why it is right**

   A normal **view** is only a stored query; it holds no data. A **materialized view** actually stores the result rows of its query in a table on disk. It is kept up to date by a **refresh**, which can run on demand, on a schedule, or when the base table changes (`ON COMMIT`).

   Because it is a physical copy that refreshes itself, a materialized view can copy data from a master site to remote sites. Users there can query local data, which reduces network load and keeps working even when disconnected. This is why it is described as a tool for **data replication**. In data warehouses the same feature is used to store pre-computed summaries.

   **Why the other options are wrong**

   - **a) Hiding data from users** is done by ordinary views and privileges.
   - **c) Table space reduction** — a materialized view *uses extra* space, because it stores a copy.
   - **d) Data abstraction** is the three-level architecture idea, not the purpose of snapshots.

   **Remember for the exam**

   | Feature | View | Materialized view |
   |---|---|---|
   | Stores data? | No | Yes |
   | Always current? | Yes | Only after refresh |
   | Speed | Runs query each time | Fast reads |
   | Main use | Security, simplicity | Replication, data warehouse summaries |

   - Refresh types: **COMPLETE**, **FAST** (needs a *materialized view log*), **FORCE**.
   - **Query rewrite** lets Oracle answer a query from a materialized view automatically.

   </details>

19. **A distributed database has which of the following advantages over a centralized database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Software cost  
   b) Software complexity  
   c) Slow Response  
   d) Modular growth

   answer: d — Modular growth  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Modular growth.** A distributed database can grow by adding new sites or servers one at a time, without stopping or redesigning the sites that already work.

   **Why it is right**

   A **distributed database** is one logical database whose data is stored at several sites connected by a network. A **centralized database** keeps all data on one site. When a centralized system runs out of capacity, it usually needs a bigger machine and a disruptive upgrade. In a distributed system you simply add a new site (a new *module*) and place some data there. This easy, step-by-step expansion is called **modular growth**.

   **Why the other options are wrong**

   - **a) Software cost** — distributed systems usually cost *more* in software, so this is a disadvantage.
   - **b) Software complexity** — distributed systems are *more* complex (distributed queries, commits, concurrency).
   - **c) Slow response** — this is not an advantage; local data usually gives *faster* response.

   **Remember for the exam**

   | Advantages of distributed DB | Disadvantages |
   |---|---|
   | Increased reliability and availability | Software cost and complexity |
   | Local control of data | Processing overhead (messages) |
   | Modular growth | Data integrity is harder to keep |
   | Lower communication costs | Slow response if data is badly distributed |
   | Faster response for local queries | Harder security |

   - Data can be distributed by **fragmentation** (horizontal or vertical) and **replication**.
   - **Two-phase commit (2PC)** keeps distributed transactions atomic.

   </details>

20. **In Oracle DBMS, LGWR process is a-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

   answer: b — Background Process  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Background Process.** LGWR (Log Writer) is one of Oracle's mandatory background processes, started automatically with the instance.

   **Why it is right**

   Oracle has two kinds of processes:

   - **Foreground (server) processes** — created to serve a user session. They parse and run the user's SQL.
   - **Background processes** — started with the instance and run all the time, doing housekeeping work for everyone, not for one user.

   LGWR is a background process. It writes the redo log buffer from memory to the online redo log files on disk, for example when a user commits. Without LGWR the instance cannot run, so it is listed among the **mandatory** background processes.

   **Why the other options are wrong**

   - **(a) Foreground Process** — foreground processes serve one user session; LGWR serves the whole instance.
   - **(c) High Priority Process** — not an Oracle process category.
   - **(d) Batch Process** — batch jobs are user jobs run in groups; LGWR is not one.

   **Remember for the exam**

   | Background process | Job |
   |---|---|
   | LGWR | Writes redo log buffer to online redo log files |
   | DBWn | Writes dirty buffers to data files |
   | CKPT | Records checkpoints in control file and data file headers |
   | SMON | Instance recovery at startup; cleans temporary segments |
   | PMON | Cleans up failed user processes, frees locks |
   | ARCn | Archives filled redo logs (ARCHIVELOG mode only) |
   | RECO | Resolves in-doubt distributed transactions |

   </details>

21. **In Oracle DBMS, the LGWR process is a** *[Senior Officer (IT) 2021 nipu bhai mcq 366], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

   answer: b — Background Process  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Background Process.** LGWR is an Oracle background process: it runs automatically for the whole instance and is not tied to any user session.

   **Why it is right**

   An Oracle **instance** = shared memory (SGA) + **background processes**. Background processes start when the instance starts and keep the database working. **LGWR (Log Writer)** is one of them. Its job is to copy redo entries from the *redo log buffer* in memory to the *online redo log files* on disk. A transaction is treated as committed only after LGWR has written its redo, which is what makes recovery after a crash possible.

   **Why the other options are wrong**

   - **(a) Foreground Process** — foreground (server) processes run SQL for one connected user. LGWR works for all users.
   - **(c) High Priority Process** — this is not a category of Oracle process.
   - **(d) Batch Process** — LGWR is not a scheduled batch job; it runs continuously.

   **Remember for the exam**

   - **LGWR (Log Writer):** writes the redo log buffer to the online redo log files. Triggers: commit, buffer one-third full, every 3 seconds, before DBWn writes.
   - **SMON (System Monitor):** performs instance recovery and cleans up temporary segments.
   - **PMON (Process Monitor):** cleans up failed user processes and frees their locks.
   - **DBWn (Database Writer):** writes dirty buffers from the buffer cache to the data files.
   - **CKPT (Checkpoint):** updates control file and data file headers at checkpoints.
   - **ARCn (Archiver):** copies filled online redo logs to archive storage, only in ARCHIVELOG mode.

   </details>

22. **Which one of the following is a No-SQL Database?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Senior Officer (IT) 2021 nipu bhai mcq 366], [nipu bhai mcq clouditorg exam], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 928]*  
   (a) MongoDB  
   (b) CasperDB  
   (c) ZBase  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) All of the above.** MongoDB, CasperDB and ZBase all store data without the fixed table-and-SQL model of a relational database, so all three are NoSQL databases.

   **Why it is right**

   A **NoSQL** ("Not only SQL") database stores data in a form other than relational tables — as documents, key-value pairs, wide columns or graphs. It usually has a flexible schema and scales out across many servers.

   - **MongoDB** — the best-known *document* database. It stores JSON-like documents (BSON) in collections.
   - **ZBase** — a distributed *key-value* store built by Zynga (the FarmVille company). It was the storage backbone of almost all Zynga games.
   - **CasperDB** — a small Java in-memory database (later ported to JavaScript as Casper.js) that, like MongoDB, stores JSON objects in collections instead of relational tables.

   Since every listed product is a NoSQL store, "All of the above" is the best choice. MongoDB alone is the most famous, which is why many keys print (a), but (a) leaves out two correct items.

   **Why the other options are wrong**

   - **(a), (b), (c)** each name only one NoSQL database, while all three qualify.

   **Remember for the exam**

   | NoSQL type | Examples |
   |---|---|
   | Document | MongoDB, CouchDB, Couchbase |
   | Key-value | Redis, DynamoDB, Riak, Membase, ZBase |
   | Wide-column | Cassandra, HBase, Bigtable |
   | Graph | Neo4j, Amazon Neptune |

   - NoSQL systems usually follow **BASE** (Basically Available, Soft state, Eventual consistency) instead of strict **ACID**.
   - MongoDB is written in C++ and uses BSON; Cassandra was built at Facebook.

   </details>

23. **Which one of the following statements is true with respect to a Database Management System?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 932]*  
   (a) Super key and candidate keys are similar  
   (b) Candidate keys and Unique Keys are similar  
   (c) Unique Keys and Primary Keys are similar  
   (d) Candidate keys and Primary keys are similar

   answer: b — Candidate keys and Unique Keys are similar  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Candidate keys and Unique Keys are similar.** A unique key is a candidate key that was not picked as the primary key; both are minimal sets of columns that uniquely identify each row.

   **Why it is right**

   - A **super key** is any set of columns whose values identify each row uniquely. It may have extra, unnecessary columns.
   - A **candidate key** is a *minimal* super key: remove any column and it no longer identifies rows uniquely. A table can have several.
   - The **primary key** is the *one* candidate key the designer chooses. It cannot be NULL.
   - The remaining candidate keys are called **alternate keys**, and in SQL they are declared with a `UNIQUE` constraint, so they are called **unique keys**.

   So candidate keys and unique keys play the same role: both identify rows uniquely. That is why statement (b) is the accepted answer.

   ![Nested ovals: primary key inside candidate key inside super key](images/database-super-candidate-primary-key.jpg)
   *Figure: Every primary key is a candidate key, and every candidate key is a super key. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a)** A super key may contain extra columns; a candidate key cannot. They are not the same.
   - **(c)** A primary key cannot be NULL and there is only one per table; a unique key column can usually hold NULL and there can be many.
   - **(d)** A table can have many candidate keys but only one primary key, so they are not the same thing.

   **Remember for the exam**

   | Key | Unique? | Minimal? | NULL allowed? | How many per table |
   |---|---|---|---|---|
   | Super key | Yes | Not needed | — | Many |
   | Candidate key | Yes | Yes | — | One or more |
   | Primary key | Yes | Yes | No | Exactly one |
   | Unique / alternate key | Yes | Yes | Usually yes (one or more NULLs, depends on DBMS) | Many |
   | Foreign key | No | — | Yes | Many |

   </details>

24. **Running the given task in less time by increasing the degree of parallelism in DBMS is called ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*  
   a) scale up  
   b) roll up  
   c) speedup  
   d) Data Warehouse

   answer: c — speedup  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) speedup.** *Speedup* means running the same task in less time by adding more processors, disks or servers (more parallelism).

   **Why it is right**

   A **parallel database** uses many processors and disks at the same time. Two numbers measure how well it uses them:

   - **Speedup** — keep the task the *same* and add resources. If a query took 60 seconds on one machine and 30 seconds on two, the speedup is 60 / 30 = 2.

   $$\text{Speedup} = \frac{\text{time on small system}}{\text{time on large system}}$$

   If $N$ times more hardware gives a speedup of $N$, it is called **linear speedup**.

   - **Scaleup** — make the task $N$ times *bigger* and give $N$ times more resources. If it still finishes in the same time, we have **linear scaleup**.

   The question says "the given task in less time", so it is speedup.

   **Why the other options are wrong**

   - **a) scale up** — handles a *bigger* task in the *same* time; the task size here does not change.
   - **b) roll up** — an OLAP operation that summarises data to a higher level (for example, from city to country).
   - **d) Data Warehouse** — a store of historical data for analysis, not a performance measure.

   **Remember for the exam**

   | Term | Task size | Resources | Goal |
   |---|---|---|---|
   | Speedup | Same | More | Less time |
   | Scaleup | Larger | More (in proportion) | Same time |

   - Factors that stop perfect speedup/scaleup: **start-up cost**, **interference** (contention for shared resources) and **skew** (uneven work across processors).
   - OLAP operations: roll-up, drill-down, slice, dice, pivot.

   </details>

25. **First file of database is most useful for_____.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 366]*  
   (a) Large scale users  
   (b) Banking  
   (c) Small-group situation  
   (d) Chain stores

   answer: c — Small-group situation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Small-group situation.** The question most likely means a **flat-file database**, and a flat file works best for a small group of users with simple data.

   **Why it is right**

   A **flat-file database** keeps all data in one plain file (or one table), such as a CSV file or a single spreadsheet sheet. Each line is a record and the fields are separated by commas or tabs. There are no links between tables and no full DBMS.

   This is good enough when a few people share a small, simple list — for example, a club's member list or a small office's contact list. It is easy to create and read. But as data and users grow, the same facts get repeated, searching becomes slow, and several users cannot safely update it at once. So it is "most useful" for a **small-group situation**.

   **Why the other options are wrong**

   - **(a) Large scale users** — many users need concurrency control and security, which a flat file does not give.
   - **(b) Banking** — banks need transactions, integrity and recovery, so they use relational DBMSs.
   - **(d) Chain stores** — many branches sharing related data (stock, sales) need a relational or distributed database.

   **Remember for the exam**

   | Flat file | Relational database |
   |---|---|
   | One table / one file | Many linked tables |
   | Data repeated (redundancy) | Normalized, little repetition |
   | No real query language | SQL |
   | Few users, small data | Many users, large data |
   | Example: CSV, `/etc/passwd` | Example: MySQL, Oracle |

   </details>

26. **The collection of information stored in the database at a particular moment is called-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   a) Schema  
   b) Instance  
   c) Relation  
   d) Record

   answer: b — Instance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Instance.** The data actually stored in the database at a particular moment is called an *instance* (or *database state*, or *snapshot*).

   **Why it is right**

   A database has two sides:

   - **Schema** — the overall *design*: table names, columns, data types and constraints. It is planned once and changes rarely.
   - **Instance** — the *contents* at one moment. Every insert, update or delete creates a new instance.

   A simple comparison: in a programming language, the *type declaration* of a variable is like the schema, and the *value* the variable holds right now is like the instance.

   **Why the other options are wrong**

   - **a) Schema** — the structure or design, not the current data.
   - **c) Relation** — a table in the relational model; it has both a schema and an instance.
   - **d) Record** — one row (tuple) only, not the whole collection.

   **Remember for the exam**

   | Term | Meaning | Changes |
   |---|---|---|
   | Schema (intension) | Design of the database | Rarely |
   | Instance (extension / state) | Data at one moment | Often |
   | Physical schema | Design at storage level | — |
   | Logical schema | Design at logical level | — |
   | Subschema | Schema at the view level | — |

   - Schema = *intension*; instance = *extension*.
   - In Oracle, "instance" also means the memory + background processes; don't mix the two meanings.

   </details>

27. **Which of the following term refers to the degree to which data in a database system are accurate and correct?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*  
   A) Data integrity  
   B) Data security  
   C) Data Validity  
   D) None of these

   answer: A — Data integrity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Data integrity.** Data integrity is the degree to which the data in a database is accurate, correct and consistent.

   **Why it is right**

   **Data integrity** means the stored data can be trusted: values are correct, they agree with one another, and they follow the rules of the business. A DBMS maintains integrity using **integrity constraints**, which are rules checked every time data is inserted or changed. For example:

   ```sql
   CREATE TABLE Account (
     acc_no   INT PRIMARY KEY,                    -- entity integrity
     balance  DECIMAL(12,2) CHECK (balance >= 0), -- domain rule
     branch   INT REFERENCES Branch(branch_id)    -- referential integrity
   );
   ```

   **Why the other options are wrong**

   - **B) Data security** — protects data from unauthorised access; it is about *who* can see or change data, not whether it is correct.
   - **C) Data validity** — checks that a value is in an allowed format or range. It is only one part of integrity, not the general term for accuracy and correctness.
   - **D) None of these** — wrong, because A fits.

   **Remember for the exam**

   | Integrity type | Rule |
   |---|---|
   | Entity integrity | Primary key cannot be NULL |
   | Referential integrity | Foreign key must match an existing primary key or be NULL |
   | Domain integrity | Values must come from the column's allowed domain |
   | User-defined | Business rules (CHECK, triggers) |

   - Integrity = correctness; security = protection; consistency = no conflicting copies.

   </details>

28. **Which one is an example of DBMS?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. MS word  
   B. MS Excel  
   C. C++  
   D. MS Access

   answer: D — MS Access  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D. MS Access.** Microsoft Access is a database management system: it lets you create tables, link them, run queries and build forms and reports.

   **Why it is right**

   A **DBMS (Database Management System)** is software that stores data in an organised way and lets users add, find, update and delete it safely. **Microsoft Access** is a desktop *relational* DBMS that comes with Microsoft Office. It uses the Jet / ACE database engine and saves the database in `.accdb` (older `.mdb`) files. It supports tables, relationships, SQL queries, forms and reports, which makes it popular for small offices.

   **Why the other options are wrong**

   - **A. MS Word** — a word processor for writing documents.
   - **B. MS Excel** — a spreadsheet program. It can hold lists of data, but it has no real relationships, constraints or transaction control, so it is not a DBMS.
   - **C. C++** — a programming language.

   **Remember for the exam**

   | Software | Type |
   |---|---|
   | MS Access, Oracle, MySQL, SQL Server, PostgreSQL, DB2, SQLite | DBMS / RDBMS |
   | MS Excel, LibreOffice Calc | Spreadsheet |
   | MS Word | Word processor |
   | MS PowerPoint | Presentation |
   | C, C++, Java, Python | Programming languages |

   - MS Access file extension: `.accdb` (since Access 2007), `.mdb` (older).
   - In MS Access, the four main objects are **Tables, Queries, Forms and Reports**.

   </details>

29. **In the hypermedia database, information bits are stored in the form of:** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Cubes  
   (b) Nodes  
   (c) Signals  
   (d) Symbols

   answer: b — Nodes  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Nodes.** In a hypermedia database, each piece of information is stored in a **node**, and nodes are joined by **links** that the user can follow.

   **Why it is right**

   **Hypertext** is text that contains links to other text. **Hypermedia** extends this idea to other media, so a piece of information can be text, a picture, sound or video. In a hypermedia database:

   - each unit of information (a page, an image, a video clip) is a **node**,
   - the connections between related units are **links**,
   - the user moves from node to node by following links, instead of running fixed queries.

   The World Wide Web is the biggest example: web pages are nodes and hyperlinks are links. Because nodes can be linked in any way, a hypermedia database has no fixed schema like a relational database.

   **Why the other options are wrong**

   - **(a) Cubes** — used in OLAP / data warehouses for multidimensional analysis.
   - **(c) Signals** — a communication term, not a storage unit.
   - **(d) Symbols** — not the storage unit of hypermedia.

   **Remember for the exam**

   | Database type | Basic storage unit |
   |---|---|
   | Hypermedia | Nodes linked by links |
   | Relational | Tables (rows and columns) |
   | Hierarchical | Tree of records (parent–child) |
   | Network | Records linked as a graph (sets) |
   | OLAP / multidimensional | Data cubes |
   | Object-oriented | Objects |

   - Ted Nelson coined the terms *hypertext* and *hypermedia* in the 1960s.

   </details>

30. **Data directory contains detail of-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Data structure  
   B) Data flows  
   C) Data store  
   D) None

   answer: A — Data structure  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Data structure.** A data directory (data dictionary) holds the *definitions* of data — names, types, sizes and how elements group together — which is the structure of the data.

   **Why it is right**

   A **data dictionary** (also called a data directory or data repository) is a central catalogue of **metadata**, i.e. data about data. It does not hold the business data itself. Instead it records, for every item:

   - its name and any aliases,
   - its type and length (for example `CHAR(30)`),
   - allowed values or range,
   - which group of fields it belongs to (its **data structure**),
   - where it is used.

   So the core thing a data directory describes is the **structure** of the data. In systems analysis, the dictionary also has entries for data flows and data stores, but each of those entries is itself described in terms of data structures and data elements. This is why "data structure" is the expected answer; note that some books would say all three are recorded.

   **Why the other options are wrong**

   - **B) Data flows** — these are drawn in a *data flow diagram (DFD)*; the dictionary only describes their contents.
   - **C) Data store** — the store holds the real data; the dictionary only describes it.
   - **D) None** — wrong, because the dictionary clearly records data structures.

   **Remember for the exam**

   - Data dictionary = metadata repository = system catalog (in a DBMS).
   - **Active** dictionary: updated automatically by the DBMS. **Passive** dictionary: updated manually.
   - In structured analysis the dictionary describes four things: **data elements, data structures, data flows and data stores**.
   - DFD symbols: process, data flow, data store, external entity.

   </details>

31. **Which of the following terms refers to the degree to which data in a database system are accurate and correct?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Data integrity  
   B) Data security  
   C) Data validity  
   D) None of the above

   answer: A — Data integrity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Data integrity.** Data integrity is the term for how accurate and correct the data in a database is.

   **Why it is right**

   When data has **integrity**, it is complete, accurate and consistent, and it obeys the rules defined for it. A DBMS keeps integrity mainly through **integrity constraints**:

   - a **primary key** makes each row unique and not NULL,
   - a **foreign key** makes sure a referenced row really exists,
   - a **CHECK** constraint keeps a value inside an allowed range (for example, age ≥ 18),
   - **NOT NULL** stops required fields from being empty.

   If a customer's balance is shown as −500 when overdrafts are not allowed, or an order points to a customer who does not exist, the database has lost integrity.

   **Why the other options are wrong**

   - **B) Data security** — about protecting data from unauthorised users (passwords, privileges, encryption), not about correctness.
   - **C) Data validity** — only checks that an input matches a format or range; it is one way to support integrity, not the full idea of accuracy and correctness.
   - **D) None of the above** — wrong, because A is correct.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Data integrity | Accuracy and correctness of data |
   | Data consistency | All copies of the same data agree |
   | Data security | Protection from unauthorised access |
   | Data independence | Change one schema level without changing the next |
   | Data redundancy | Same data stored more than once |

   - Main integrity rules: entity integrity, referential integrity, domain integrity.

   </details>

32. **The following are functions of a DBMS except ________** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) creating and processing forms  
   B) creating databases  
   C) processing data  
   D) administrating databases

   answer: A — creating and processing forms  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) creating and processing forms.** Designing data-entry forms is the job of the application or front-end tool, not a core function of the DBMS.

   A **DBMS** (Database Management System) is the software that sits between users and the stored data. Its core jobs are to create the database (define tables and structure), store and process data (insert, update, delete, query), and help manage the database (security, backup, recovery, concurrency control). Forms are user-interface screens. They are built in front-end tools such as MS Access form designer, a web page or a desktop app, which then send requests to the DBMS.

   **Why the other options are wrong (they ARE DBMS functions):**
   - B) Creating databases — the DBMS defines the schema using DDL (Data Definition Language).
   - C) Processing data — the DBMS runs queries and changes data using DML (Data Manipulation Language).
   - D) Administering databases — the DBMS gives tools for user rights, backup, recovery and tuning.

   **Remember for the exam:**
   - Main DBMS functions: data definition, data storage/retrieval, data manipulation, security and authorization, integrity checking, concurrency control, backup and recovery, data dictionary management.
   - DDL = `CREATE`, `ALTER`, `DROP`; DML = `SELECT`, `INSERT`, `UPDATE`, `DELETE`; DCL = `GRANT`, `REVOKE`; TCL = `COMMIT`, `ROLLBACK`.
   - The person who manages the DBMS is the **DBA** (Database Administrator).
   - Forms and reports are front-end / application-layer objects.

   </details>

33. **Microsoft Access is a ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. RDBMS  
   b. OODBMS  
   c. ORDBMS  
   d. All of these

   answer: a — RDBMS  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. RDBMS.** Microsoft Access is a *relational database management system*: it stores data in tables made of rows and columns and links those tables with primary and foreign keys.

   An **RDBMS** is software that manages data using the relational model, where data lives in related tables and is queried with SQL. Access is a desktop RDBMS from Microsoft, first released in 1992. It uses the **Access Database Engine (ACE)**, formerly called the **Jet** engine, and adds a graphical interface with tables, queries, forms, reports, macros and modules. Its files use the extensions `.accdb` (newer) and `.mdb` (older).

   **Why the other options are wrong**

   - **b. OODBMS** (Object-Oriented DBMS) stores data as objects with methods, like objects in Java or C++ (examples: db4o, ObjectDB). Access does not store objects this way.
   - **c. ORDBMS** (Object-Relational DBMS) adds object features such as user-defined types and inheritance to a relational system (examples: PostgreSQL, Oracle). Access has no such features.
   - **d. All of these** is wrong because Access is only relational.

   **Remember for the exam**

   | Type | Examples |
   |---|---|
   | RDBMS | MS Access, MySQL, SQL Server, Oracle, DB2, SQLite |
   | ORDBMS | PostgreSQL, Oracle (object features) |
   | OODBMS | db4o, ObjectDB, Versant |
   | NoSQL | MongoDB (document), Cassandra (column), Redis (key-value), Neo4j (graph) |

   - MS Access is part of Microsoft Office / Microsoft 365 (Professional editions).
   - Its four main objects are Tables, Queries, Forms and Reports.

   </details>

34. **RDBMS stands for------** *[SBI 2008 nipu bhai mcq 324]*  
   (a) Relational Database Management System  
   (b) Rational Development of Bank Management Software  
   (c) Regulation of Database & Management Structure  
   (d) None of this

   answer: a — Relational Database Management System  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Relational Database Management System.** An RDBMS is a DBMS that stores data in related tables.

   In an RDBMS, data lives in **tables** (also called *relations*). Each table has rows (*tuples*) and columns (*attributes*). Tables are linked to each other by keys: a **primary key** identifies each row, and a **foreign key** in another table points to it. Users work with the data using **SQL** (Structured Query Language). The relational model was proposed by **E. F. Codd** in 1970.

   **Why the other options are wrong:**
   - (b) and (c) are made-up expansions; they are not the meaning of RDBMS.
   - (d) None of these — wrong, because (a) is correct.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | DBMS | Database Management System |
   | RDBMS | Relational DBMS (tables + keys + SQL) |
   | SQL | Structured Query Language |
   | Relation / Tuple / Attribute | Table / Row / Column |
   | Degree / Cardinality | Number of columns / Number of rows |

   - Popular RDBMS: Oracle, MySQL, PostgreSQL, SQL Server, IBM Db2, SQLite.
   - Father of the relational model: E. F. Codd (12 rules for RDBMS).

   </details>

35. **Data —— is the ability to modify a schema definition in a level without affecting the next higher level.** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   (a) binding  
   (b) abstraction  
   (c) mapping  
   (d) independence

   answer: d — independence  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) independence.** *Data independence* means you can change the schema at one level without having to change the schema at the next higher level.

   A **schema** is the design or structure of a database. The ANSI/SPARC **three-schema architecture** splits a database into three levels: the *internal (physical) level* (how data is stored on disk), the *conceptual (logical) level* (which tables, columns and relationships exist) and the *external (view) level* (what each user sees). Mappings connect each level to the next. Because of these mappings, a change at a lower level can be absorbed by updating the mapping, so the higher level stays the same.

   ![Three schema architecture: view level on top, logical level in the middle, physical level at the bottom, with logical data independence between view and logical levels and physical data independence between logical and physical levels](images/database-three-schema-data-independence-mappings.webp)
   *Figure: Three-schema architecture and the two kinds of data independence. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Binding — linking a name to a value, type or address; not a schema concept.
   - (b) Abstraction — hiding details from users; it is the reason for the levels, not the ability to change them safely.
   - (c) Mapping — the link between two levels; it is the *tool* that makes independence possible, not the ability itself.

   **Remember for the exam:**
   - **Physical data independence:** change the internal schema (file organisation, indexes, storage device) without changing the conceptual schema. Easier to achieve.
   - **Logical data independence:** change the conceptual schema (add/remove a column or table) without changing external views or programs. Harder to achieve.
   - Three levels: External (view) → Conceptual (logical) → Internal (physical).

   </details>

36. **Which one below is an example of a NoSQL database?** *[49th Special BCS nipu bhai mcq 365], [49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) MySQL  
   (b) MongoDB  
   (c) Oracle  
   (d) PostgreSQL

   answer: b — MongoDB  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) MongoDB.** MongoDB is a NoSQL database that stores data as flexible, JSON-like *documents* instead of fixed tables.

   **NoSQL** means "Not only SQL". These databases do not force a fixed table schema. Each record can have its own set of fields, so they scale out easily across many servers and suit big, changing data. MongoDB keeps each record as a **document** in BSON (Binary JSON) format, and groups documents into **collections** (similar to tables).

   **Why the other options are wrong:**
   - (a) MySQL — a relational database (RDBMS) that uses tables and SQL.
   - (c) Oracle — a relational database (RDBMS).
   - (d) PostgreSQL — an object-relational database (RDBMS) that uses SQL.

   **Remember for the exam:**

   | NoSQL type | Stores data as | Examples |
   |---|---|---|
   | Document store | JSON/BSON documents | MongoDB, CouchDB |
   | Key-value store | key → value pairs | Redis, DynamoDB, Riak |
   | Column-family (wide-column) | columns grouped in families | Cassandra, HBase |
   | Graph database | nodes and edges | Neo4j |

   - NoSQL systems usually follow **BASE** (Basically Available, Soft state, Eventual consistency); RDBMS follow **ACID**.
   - **CAP theorem:** a distributed system can fully guarantee only two of Consistency, Availability and Partition tolerance.

   </details>

### File Processing & Data Organization (6)

1. **Set of numbers used to check all groups record within limits of data is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) variable check  
   B) decimal check  
   C) type check  
   D) range check

   answer: D — range check  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) range check.** A range check tests whether each value lies between a set lower limit and upper limit.

   This is a type of **data validation**, which means checking input data before it is accepted, so wrong values do not enter the system. In a range check the program is given the allowed limits (for example, marks must be from 0 to 100, age from 18 to 60). Every record in the group is compared with these limits; a value outside the limits is rejected or flagged.

   **Why the other options are wrong:**
   - A) Variable check — not a standard validation check name.
   - B) Decimal check — not a standard name; checking digits/decimal places is a *format* check.
   - C) Type check — checks the *data type* (e.g. a number, not letters), not the limits.

   **Remember for the exam:**

   | Validation check | What it tests | Example |
   |---|---|---|
   | Range check | Value is between min and max | 0 ≤ marks ≤ 100 |
   | Type check | Correct data type | Age must be numeric |
   | Length check | Number of characters | Phone has 11 digits |
   | Format / picture check | Pattern of the data | Date as dd/mm/yyyy |
   | Presence check | Field is not empty | Name must be entered |
   | Check digit | Extra digit computed from the others | ISBN, bank account numbers |
   | Batch / control total | Sum of a field over a batch | Total of all amounts in a batch |

   </details>

2. **Process of converting data or information in the form of which is readily available for processing is called-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) encoding  
   B) decoding  
   C) translating  
   D) data organization

   answer: A — encoding  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) encoding.** Encoding means converting data into a coded form that the computer can readily accept and process.

   Computers only work with binary codes. So before data is processed, characters and numbers are turned into a code such as ASCII, Unicode or BCD. For example, the letter `A` is encoded as `65` (binary `01000001`) in ASCII. This conversion step is called **encoding** (or coding). Once data is in this form, it is "readily available for processing".

   **Why the other options are wrong:**
   - B) Decoding — the reverse step: turning coded data back into a human-readable form.
   - C) Translating — converting a program from one language to another (done by a compiler, interpreter or assembler).
   - D) Data organization — arranging data into files, records and fields; it does not change the data into a processable code.

   **Remember for the exam:**
   - Encoder: 2ⁿ input lines → n output lines; Decoder: n input lines → 2ⁿ output lines (digital logic).
   - Common character codes: ASCII (7-bit, 128 characters), Extended ASCII (8-bit, 256), EBCDIC (8-bit, IBM mainframes), Unicode (up to 32-bit, all scripts including Bangla).
   - Data processing cycle: Input → Processing → Output → Storage.

   </details>

3. **In user facilities, copying of all records onto a main store from permanent store is considered as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) delete file  
   B) rename file  
   C) save file  
   D) load file

   answer: D — load file  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) load file.** Loading a file means copying its records from permanent storage (disk) into the main store (main memory, RAM) so the program can work on them.

   In file processing, the **permanent store** is secondary storage such as a hard disk. It keeps data even when power is off. The **main store** is primary memory (RAM). The CPU can only work directly on data in main memory, so records must first be copied there. This copying step is called *loading*. The opposite step, writing the records from main memory back to the disk, is *saving*.

   **Why the other options are wrong:**
   - A) Delete file — removes the file; it does not copy anything into memory.
   - B) Rename file — only changes the file's name.
   - C) Save file — the opposite direction: main memory → permanent storage.

   **Remember for the exam:**
   - Load = disk → RAM; Save = RAM → disk.
   - Main store = primary memory (RAM, volatile); permanent/backing store = secondary memory (disk, non-volatile).
   - Other basic file operations: create, open, read, write, append, close, delete, rename, copy.

   </details>

4. **If master and transaction file have keys in same order, then it takes____** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) less time  
   B) more time  
   C) many hours  
   D) many days

   answer: A — less time  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) less time.** When the master file and the transaction file are sorted on the same key, the update can be done in one straight pass, so it takes less time.

   A **master file** holds the main, fairly permanent records (for example, every customer's account balance). A **transaction file** holds the recent changes (deposits, withdrawals) that must be applied to it. In *sequential* file updating, the program reads one record from each file and compares keys. If both files are in the same key order, it simply moves forward through both files together, like merging two sorted lists. It never has to go back or search, so the run is fast. If the orders differ, the transaction file must first be sorted, or every transaction needs a search of the master file, which takes much longer.

   **Why the other options are wrong:**
   - B) More time — matching order removes searching, so time goes down, not up.
   - C) Many hours and D) Many days — exaggerated; a single sequential pass is quick.

   **Remember for the exam:**
   - Sequential update = sort the transaction file into the master file's key order, then do one matching pass.
   - The update writes a **new** master file; the old master and the transaction file are kept as backup (grandfather–father–son backup).
   - This is the classic **batch processing** method.

   </details>

5. **File used to update information in computer's master file is classified as** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) transaction file  
   B) direct file  
   C) order file  
   D) sequence file

   answer: A — transaction file  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) transaction file.** A transaction file stores the new changes that are used to update the master file.

   A business keeps two kinds of file. The **master file** holds the main, long-lasting data, such as each employee's name and basic pay, or each account's balance. The **transaction file** collects the day's events, such as new sales, deposits or hours worked. In an update run, each transaction is applied to the matching master record (matched by key), and the master file becomes up to date.

   **Why the other options are wrong:**
   - B) Direct file — a file organisation (direct/random access by address), not a file's role in updating.
   - C) Order file — not a standard file type in data processing.
   - D) Sequence file — sequential file is also a way of organising records, not the file that carries updates.

   **Remember for the exam:**

   | File type | Holds | Changes how often |
   |---|---|---|
   | Master file | Permanent main records | Updated periodically |
   | Transaction file | Recent changes/events | Created every run |
   | Reference / table file | Fixed lookup data (tax rates, price lists) | Rarely |
   | Backup file | Copy kept for recovery | Each backup run |
   | Report file | Output waiting to be printed | Each run |

   </details>

6. **Interleaving of records to form one file containing all records is classified as ____.** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) merging  
   B) finding  
   C) file learning  
   D) searching

   answer: A — merging  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) merging.** Merging combines (interleaves) the records of two or more files into a single file that contains all the records.

   Usually the input files are already sorted on the same key. The merge process reads the first record of each file, writes the one with the smaller key to the output, reads the next record from that file, and repeats. The records from the different files get interleaved, and the result is one file that holds every record, still in sorted order. This is the same idea used in the merge step of merge sort.

   **Why the other options are wrong:**
   - B) Finding — locating a particular record; no new file is formed.
   - C) File learning — not a real file operation.
   - D) Searching — also locating a record by key; it does not combine files.

   **Remember for the exam:**
   - **Sorting** arranges the records of one file in key order.
   - **Merging** combines two or more sorted files into one sorted file.
   - **Collating** is often used as another word for merging/matching records from files.
   - Merging two sorted lists of sizes m and n takes O(m + n) time.

   </details>

## Normalization (33)

1. **Which normal form is used to remove partial dependency?** *[Senior Officer (IT) 2026 nipu bhai mcq 340], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Boyce-Codd Normal Form (BCNF)

   answer: b — Second Normal Form (2NF)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Second Normal Form (2NF).** 2NF removes partial dependency, where a non-key attribute depends on only part of a composite primary key.

   A **functional dependency** (FD) X → Y means: if you know X, you know Y. A **composite key** is a primary key made of two or more columns. A **partial dependency** happens when a non-key column depends on only one part of that composite key. Example: in `Enroll(StudentID, CourseID, StudentName, Grade)`, the key is (StudentID, CourseID), but `StudentName` depends on `StudentID` alone. That is a partial dependency, and it causes the same name to be repeated in many rows. To reach 2NF, we move `StudentName` into a separate `Student(StudentID, StudentName)` table.

   **Why the other options are wrong:**
   - (a) 1NF — only makes every value atomic (no repeating groups).
   - (c) 3NF — removes *transitive* dependency (non-key → non-key).
   - (d) BCNF — requires every determinant to be a candidate key; it is stricter than 3NF.

   **Remember for the exam:**

   | Normal form | Rule in one line | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups / multivalued cells |
   | 2NF | 1NF + no partial dependency | Partial dependency |
   | 3NF | 2NF + no transitive dependency | Transitive dependency |
   | BCNF | Every determinant is a candidate key (super key) | Remaining FD anomalies |
   | 4NF | BCNF + no multivalued dependency | Multivalued dependency |
   | 5NF | 4NF + no join dependency | Join dependency |

   - A table whose primary key is a single column is automatically in 2NF if it is in 1NF.

   </details>

2. **Which normal form eliminates transitive dependencies of non-key attributes on candidate keys?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Fourth Normal Form (4NF)

   answer: c — Third Normal Form (3NF)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Third Normal Form (3NF).** 3NF removes transitive dependency, where a non-key attribute depends on the key only through another non-key attribute.

   A **transitive dependency** is a chain A → B → C, where A is the key and B and C are non-key columns. Example: in `Employee(EmpID, DeptID, DeptName)`, EmpID → DeptID and DeptID → DeptName, so DeptName depends on EmpID only *through* DeptID. The department name is repeated for every employee. To reach 3NF, split it into `Employee(EmpID, DeptID)` and `Department(DeptID, DeptName)`.

   **Why the other options are wrong:**
   - (a) 1NF — only requires atomic values.
   - (b) 2NF — removes *partial* dependency on part of a composite key.
   - (d) 4NF — removes *multivalued* dependency.

   **Remember for the exam:**

   | Normal form | Rule in one line | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups / multivalued cells |
   | 2NF | 1NF + no partial dependency | Partial dependency |
   | 3NF | 2NF + no transitive dependency | Transitive dependency |
   | BCNF | Every determinant is a candidate key (super key) | Remaining FD anomalies |
   | 4NF | BCNF + no multivalued dependency | Multivalued dependency |
   | 5NF | 4NF + no join dependency | Join dependency |

   - Formal 3NF test: for every FD X → A, either X is a super key or A is a prime attribute (part of some candidate key).
   - Kent's rule: every non-key attribute must depend on "the key, the whole key, and nothing but the key".

   </details>

3. **What is the use of BCNF?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Database normalization  
    খ) Fine tuning of software quality  
    গ) Indexing mechanism  
    ঘ) Hashing

   answer: ক — Database normalization  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Database normalization.** BCNF (Boyce-Codd Normal Form) is one of the normal forms used in database normalization; it is a stricter version of 3NF.

   **Normalization** is the process of splitting tables into smaller, well-structured tables so that the same fact is not stored many times. This reduces redundancy and removes insert, update and delete anomalies. Each stage is called a *normal form*. **BCNF** says: for every non-trivial functional dependency X → Y in a table, X must be a super key (a set of columns that uniquely identifies a row). It was defined by Raymond Boyce and Edgar Codd in 1974.

   **Why the other options are wrong:**
   - (খ) Fine tuning of software quality — that is software testing / quality assurance, not BCNF.
   - (গ) Indexing mechanism — indexes (B-tree, B+ tree, hash index) speed up searches; they are not normal forms.
   - (ঘ) Hashing — a technique for mapping keys to storage addresses, not a normal form.

   **Remember for the exam:**
   - Order of normal forms: 1NF → 2NF → 3NF → BCNF → 4NF → 5NF.
   - BCNF is also called **3.5NF**.
   - Every BCNF table is in 3NF, but not every 3NF table is in BCNF.
   - Decomposition into BCNF is always lossless, but may **not** preserve all dependencies; 3NF can always be both lossless and dependency-preserving.

   </details>

4. **Which normal form eliminates partial dependency on a candidate key?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: b — 2NF  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2NF.** Second Normal Form removes partial dependency, where a non-key attribute depends on only part of a candidate key.

   A **candidate key** is a minimal set of columns that can uniquely identify a row. When the candidate key has more than one column, a non-key column might depend on only one of those columns. That is a **partial dependency**. Example: in `OrderItem(OrderID, ProductID, ProductName, Qty)`, the key is (OrderID, ProductID), but `ProductName` depends on `ProductID` alone. 2NF fixes this by moving `ProductName` into a `Product(ProductID, ProductName)` table.

   **Why the other options are wrong:**
   - (a) 1NF — only requires atomic (single) values; partial dependencies may still exist.
   - (c) 3NF — removes *transitive* dependency, and assumes 2NF is already reached.
   - (d) BCNF — removes every FD whose left side is not a super key; it is not the form specifically defined for partial dependency.

   **Remember for the exam:**

   | Normal form | Rule in one line | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups / multivalued cells |
   | 2NF | 1NF + no partial dependency | Partial dependency |
   | 3NF | 2NF + no transitive dependency | Transitive dependency |
   | BCNF | Every determinant is a candidate key (super key) | Remaining FD anomalies |
   | 4NF | BCNF + no multivalued dependency | Multivalued dependency |
   | 5NF | 4NF + no join dependency | Join dependency |

   - Partial dependency can occur only when a candidate key is composite (two or more columns).

   </details>

5. **If attribute A determines both attributes B and C then, it is also true that—** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) A \rightarrow B  
   (b) B \rightarrow A  
   (c) C \rightarrow A  
   (d) (BC) \rightarrow A

   answer: a — A \rightarrow B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) A → B.** "A determines B and C" means A → BC, and by the decomposition rule this gives A → B and A → C.

   A **functional dependency** X → Y means that each value of X is linked to exactly one value of Y. Armstrong's axioms and their derived rules tell us which new FDs follow from given ones. The **decomposition rule** says: if X → YZ, then X → Y and X → Z. So from A → BC we get A → B for certain.

   **Why the other options are wrong:**
   - (b) B → A — FDs do not work backwards. Many rows can share the same B with different A values.
   - (c) C → A — same reason; reversing an FD is not allowed.
   - (d) (BC) → A — knowing B and C together still does not have to identify A.

   **Remember for the exam:**

   | Rule | Statement |
   |---|---|
   | Reflexivity | If Y ⊆ X, then X → Y |
   | Augmentation | If X → Y, then XZ → YZ |
   | Transitivity | If X → Y and Y → Z, then X → Z |
   | Union | If X → Y and X → Z, then X → YZ |
   | Decomposition | If X → YZ, then X → Y and X → Z |
   | Pseudo-transitivity | If X → Y and WY → Z, then WX → Z |

   - The first three are **Armstrong's axioms**; the others are derived from them.

   </details>

6. **If attribute A determines both attributes B and C, then it is also true that —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) A → B  
   (b) B → A  
   (c) C → A  
   (d) (B, C) → A

   answer: a — A → B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) A → B.** Given A → BC, the decomposition rule splits the right side into A → B and A → C, so A → B must be true.

   Here, a **functional dependency** X → Y means each value of X fixes exactly one value of Y. If one value of A always fixes both B and C, then it surely fixes B alone. That is the **decomposition** (or projectivity) rule, derived from Armstrong's axioms.

   **Why the other options are wrong:**
   - (b) B → A — an FD cannot be reversed. Example: Roll → Name does not mean Name → Roll (two students can share a name).
   - (c) C → A — not implied, for the same reason.
   - (d) (B, C) → A — still a reverse direction; nothing in A → BC says B and C together fix A.

   **Remember for the exam:**
   - **Armstrong's axioms:** reflexivity (Y ⊆ X ⟹ X → Y), augmentation (X → Y ⟹ XZ → YZ), transitivity (X → Y, Y → Z ⟹ X → Z).
   - **Derived rules:** union (X → Y, X → Z ⟹ X → YZ), decomposition (X → YZ ⟹ X → Y, X → Z), pseudo-transitivity (X → Y, WY → Z ⟹ WX → Z).
   - Armstrong's axioms are **sound** (give only true FDs) and **complete** (give all implied FDs).
   - **Trivial FD:** X → Y where Y ⊆ X (e.g. AB → A).
   - Decomposition works only on the **right** side: AB → C does **not** give A → C.

   </details>

7. **Which one is correct in case of normalization-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases

   answer: b — Normalization reduces duplicates  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Normalization reduces duplicates.** Normalization reduces data redundancy (repeated data), but it does not remove every repeated value.

   **Normalization** splits a large table into smaller related tables, so each fact is stored once. For example, a department name is kept once in a `Department` table instead of being repeated in every employee row. Less repetition means less storage waste and fewer **anomalies** (errors during insert, update or delete). However, some repetition must stay: the foreign key `DeptID` still appears in many employee rows to link the tables. So normalization *reduces* duplication, it does not *eliminate* it completely.

   **Why the other options are wrong:**
   - (a) Maximizes duplicates — the opposite of the goal.
   - (c) Eliminates duplicates — too strong; foreign keys and shared values still repeat.
   - (d) Normalization increases — incomplete and wrong; it increases the number of tables, not redundancy.

   **Remember for the exam:**
   - Goals of normalization: reduce redundancy, avoid insert/update/delete anomalies, keep data consistent.
   - Cost of normalization: more tables, so more **joins** and possibly slower reads.
   - **Denormalization** deliberately adds redundancy back to speed up reads (common in data warehouses).
   - Normalization was introduced by **E. F. Codd**.

   </details>

8. **If a table is normalized so that all its determinants are candidate keys then, the tableis in-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: d — BCNF  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) BCNF.** A table in which every determinant is a candidate key is, by definition, in Boyce-Codd Normal Form.

   A **determinant** is the left side of a functional dependency: in X → Y, X is the determinant. **BCNF** says that for every non-trivial FD X → Y, X must be a candidate key (or a super key). 3NF allows one exception: an FD X → A where X is not a key is still accepted if A is a *prime attribute* (part of some candidate key). BCNF removes that exception, so it is stricter than 3NF.

   ![Nested circles showing 1NF as the largest set, then 2NF, 3NF, BCNF, 4NF and 5NF as smaller sets inside each other](images/database-normal-forms-venn-diagram.webp)
   *Figure: Each higher normal form is a subset of the lower one. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 1NF — only requires atomic values.
   - (b) 2NF — only forbids partial dependency.
   - (c) 3NF — still allows a non-key determinant when the dependent attribute is prime; so "all determinants are candidate keys" is more than 3NF demands.

   **Remember for the exam:**
   - BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF (a BCNF table is always in 3NF).
   - BCNF is sometimes called 3.5NF.
   - A relation with only two attributes is always in BCNF.
   - BCNF decomposition is always lossless but may lose some dependencies; 3NF can keep both.

   </details>

9. **If attribute A determines both attributes B and C then, it is also true that—[ যদি অ্যাট্রিবিউট A, B এবং C উভয়কেই নির্ধারণ (Determine) করে, তবে নিচের কোনটি সত্য? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) A \\to B  
   (b) B \\to A  
   (c) C \\to A  
   (d)  
   (BC) \\to A

   answer: a — A \\to B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) A → B.** If A determines both B and C (A → BC), then by the *decomposition rule* A → B and A → C are both true.

   A *functional dependency* X → Y means: whenever two rows have the same value of X, they must also have the same value of Y. We say "X determines Y". If one value of A always fixes the pair (B, C), it obviously fixes B alone, and also C alone.

   Proof using Armstrong's axioms:
   - Given A → BC.
   - By *reflexivity*, BC → B (a set always determines its own subset).
   - By *transitivity*, A → BC and BC → B give A → B.

   Why the others are wrong:
   - **(b) B → A** and **(c) C → A:** dependencies do not work backwards. Example: employee ID determines name, but two employees can share a name, so name does not determine ID.
   - **(d) BC → A:** also a reverse direction; knowing B and C together need not fix A.

   **Remember for the exam**

   | Rule | Statement |
   |---|---|
   | Reflexivity | If Y ⊆ X then X → Y |
   | Augmentation | If X → Y then XZ → YZ |
   | Transitivity | If X → Y and Y → Z then X → Z |
   | Union | If X → Y and X → Z then X → YZ |
   | Decomposition | If X → YZ then X → Y and X → Z |
   | Pseudo-transitivity | If X → Y and WY → Z then WX → Z |

   - The first three are Armstrong's axioms; the last three are derived from them. They are sound and complete.

   </details>

10. **If a table is normalized so that all its determinants are candidate keys then, the table is in—[ যদি একটি টেবিল এমনভাবে নরম্যালাইজ করা হয় যাতে তার সমস্ত ডিটারমিন্যান্ট (Determinant) ক্যান্ডিডেট কী (Candidate key) হয়, তবে টেবিলটি কোন ফর্মে আছে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: d — BCNF  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) BCNF.** Boyce-Codd Normal Form is defined exactly as: for every non-trivial functional dependency X → Y, the determinant X must be a candidate key (or superkey).

   A *determinant* is the left side of a functional dependency, the attribute set that decides other attributes. A *candidate key* is a minimal set of attributes that uniquely identifies each row. If every determinant in a table is a candidate key, no attribute can be decided by something that is not a key, so this kind of redundancy disappears. That condition is BCNF.

   Why the others are wrong:
   - **(a) 1NF:** only needs atomic (single, indivisible) values in each cell and no repeating groups.
   - **(b) 2NF:** 1NF plus no *partial dependency* (no non-key attribute depends on only part of a composite key).
   - **(c) 3NF:** 2NF plus no *transitive dependency*. 3NF still allows X → Y where X is not a key if Y is a *prime attribute* (part of some candidate key). BCNF removes that exception, so it is stricter.

   **Remember for the exam**
   - Order of strictness: 1NF ⊂ 2NF ⊂ 3NF ⊂ BCNF ⊂ 4NF ⊂ 5NF. A BCNF table is automatically in 3NF, 2NF and 1NF.
   - BCNF is sometimes called 3.5NF.
   - A BCNF decomposition is always *lossless* but may not be *dependency-preserving*; a 3NF decomposition can be both.
   - 4NF removes multivalued dependencies; 5NF removes join dependencies.
   - Every relation with only two attributes is in BCNF.

   </details>

11. **Which one is in case of normalization—[ নরম্যালাইজেশন (Normalization)-এর ক্ষেত্রে কোনটি সঠিক— ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases duplicates

   answer: b — Normalization reduces duplicates  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Normalization reduces duplicates.** Normalization organises data into well-designed tables so that each fact is stored once, which cuts down repeated (redundant) data.

   **Why it is right**

   *Normalization* is the process of splitting a large table into smaller related tables, following rules called *normal forms* (1NF, 2NF, 3NF, BCNF ...). When the same fact is copied in many rows, it causes *anomalies* — problems while inserting, updating or deleting data. Normalization removes these copies by moving them into separate tables linked by keys. Its goal, as standard references put it, is to **reduce** data redundancy and prevent anomalies. It does not remove every duplicate: foreign key values still repeat to link the tables, so "reduces" is the accurate word.

   **Why the other options are wrong**

   - (a) "maximizes duplicates" — the opposite of what normalization does.
   - (c) "eliminates duplicates" — too strong; some controlled redundancy (foreign keys) always remains.
   - (d) "increases duplicates" — that is what *denormalization* does on purpose, to make reads faster.

   **Remember for the exam**

   | Normal form | Rule |
   |---|---|
   | 1NF | every cell holds one atomic value; no repeating groups |
   | 2NF | 1NF + no partial dependency on part of a composite key |
   | 3NF | 2NF + no transitive dependency (non-key → non-key) |
   | BCNF | for every dependency X → Y, X is a super key |
   | 4NF | BCNF + no multi-valued dependency |

   - Anomalies removed: insertion, update (modification) and deletion anomalies.
   - Normalization was introduced by E. F. Codd.
   - Denormalization = adding redundancy back to speed up queries.

   </details>

12. **Which normal form is considered adequate for normal relational database design?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) 2NF  
   b) 5NF  
   c) 4NF  
   d) 3NF

   answer: d — 3NF  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) 3NF.** Third Normal Form is considered adequate for normal relational database design; higher normal forms are rarely needed in practice.

   A table in **3NF** has atomic values (1NF), no partial dependency (2NF) and no transitive dependency. At this point most redundancy and most insert/update/delete anomalies are gone. Going further (4NF, 5NF) handles rare cases such as multivalued and join dependencies, but it adds more tables and joins. So 3NF is the usual target for normal business databases. This is the keyed answer of the GATE CS 1998 question with the same wording, and Microsoft's normalization guide also calls 3NF the highest level needed for most applications.

   **Why the other options are wrong:**
   - a) 2NF — still allows transitive dependencies, so redundancy and anomalies remain.
   - b) 5NF — deals with join dependency; rarely needed in practice.
   - c) 4NF — deals with multivalued dependency; needed only in special cases.

   **Remember for the exam:**

   | Normal form | Rule in one line | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups / multivalued cells |
   | 2NF | 1NF + no partial dependency | Partial dependency |
   | 3NF | 2NF + no transitive dependency | Transitive dependency |
   | BCNF | Every determinant is a candidate key (super key) | Remaining FD anomalies |
   | 4NF | BCNF + no multivalued dependency | Multivalued dependency |
   | 5NF | 4NF + no join dependency | Join dependency |

   - 3NF decomposition can always be made **lossless and dependency-preserving**; BCNF cannot always preserve dependencies.
   - Data warehouses often use **denormalized** (star schema) designs on purpose.

   </details>

13. **Functional dependency use in which normalizations?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Second Normal Form (2NF)

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Second Normal Form (2NF) — and also 3NF and BCNF.** Functional dependency is the idea on which every normal form from 2NF upward is defined; 2NF is the first one that uses it.

   A **functional dependency** (FD) X → Y means: if two rows have the same X value, they must have the same Y value. **1NF** does not need FDs at all; it only asks that every cell holds one atomic value. From **2NF** onward, each normal form is a rule about which FDs are allowed:
   - **2NF:** no partial dependency — a non-key attribute must not depend on only part of a composite key.
   - **3NF:** no transitive dependency — a non-key attribute must not depend on another non-key attribute.
   - **BCNF:** for every FD X → Y, X must be a super key.

   So if one normal form has to be named, the answer is 2NF, but the complete answer is 2NF, 3NF and BCNF. (4NF uses *multivalued* dependency and 5NF uses *join* dependency instead.)

   **Remember for the exam:**

   | Normal form | Based on |
   |---|---|
   | 1NF | Atomic values (no FD needed) |
   | 2NF | Functional dependency (partial) |
   | 3NF | Functional dependency (transitive) |
   | BCNF | Functional dependency (determinant must be a key) |
   | 4NF | Multivalued dependency |
   | 5NF | Join dependency |

   - **Attribute closure** X⁺ (all attributes determined by X) is the tool for finding candidate keys and testing normal forms.

   </details>

14. **Which normal forms use functional dependency?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: 2NF, 3NF and BCNF.** These normal forms are all defined in terms of functional dependencies; 1NF is not.

   A **functional dependency** (FD) X → Y means each value of X fixes exactly one value of Y. For example, RollNo → Name. Normalization uses FDs to find which columns are stored in the wrong table:
   - **1NF** only needs atomic (single, indivisible) values. No FD is involved.
   - **2NF** forbids a *partial* FD: a non-key attribute depending on only part of a composite candidate key.
   - **3NF** forbids a *transitive* FD: key → non-key → non-key.
   - **BCNF** says for every non-trivial FD X → Y, X must be a super key.
   - **4NF** and **5NF** go beyond FDs: they use *multivalued* and *join* dependencies.

   **Remember for the exam:**

   | Normal form | Rule in one line | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups / multivalued cells |
   | 2NF | 1NF + no partial dependency | Partial dependency |
   | 3NF | 2NF + no transitive dependency | Transitive dependency |
   | BCNF | Every determinant is a candidate key (super key) | Remaining FD anomalies |
   | 4NF | BCNF + no multivalued dependency | Multivalued dependency |
   | 5NF | 4NF + no join dependency | Join dependency |

   - Armstrong's axioms (reflexivity, augmentation, transitivity) are used to derive new FDs from given ones.
   - The **closure** of an attribute set (X⁺) is used to find candidate keys before checking a normal form.

   </details>

15. **"There must not be any partial dependency "Which of the following Normal Forms holds this condition?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) 1NF  
   (খ) 2NF  
   (গ) 3NF  
   (ঘ) BCNF

   answer: খ — 2NF  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 2NF.** "No partial dependency" is exactly the condition of Second Normal Form (together with being in 1NF).

   A **partial dependency** means a non-key attribute depends on only part of a composite candidate key, instead of on the whole key. Example: in `Result(RollNo, SubjectCode, StudentName, Marks)` the key is (RollNo, SubjectCode). `Marks` needs both columns, but `StudentName` needs only `RollNo`, which is a partial dependency. A relation is in **2NF** when it is in 1NF and has no such partial dependency. We fix it by moving `StudentName` into a separate `Student(RollNo, StudentName)` table.

   **Why the other options are wrong:**
   - (ক) 1NF — only requires atomic values; partial dependency is allowed.
   - (গ) 3NF — also has no partial dependency (it includes 2NF), but its own defining condition is "no transitive dependency".
   - (ঘ) BCNF — its defining condition is "every determinant is a candidate key".

   **Remember for the exam:**

   | Normal form | Rule in one line | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups / multivalued cells |
   | 2NF | 1NF + no partial dependency | Partial dependency |
   | 3NF | 2NF + no transitive dependency | Transitive dependency |
   | BCNF | Every determinant is a candidate key (super key) | Remaining FD anomalies |
   | 4NF | BCNF + no multivalued dependency | Multivalued dependency |
   | 5NF | 4NF + no join dependency | Join dependency |

   - Partial dependency is possible only when the key is composite.

   </details>

16. **To remove partial dependency from a database, which technique you will use?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCN

   answer: b — 2NF  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 2NF.** Partial dependency is removed by converting the table into Second Normal Form.

   A **partial dependency** exists when the primary key is composite (made of two or more columns) and some non-key column depends on only one part of it. Example: `Supply(SupplierID, PartID, SupplierCity, Qty)` with key (SupplierID, PartID). `SupplierCity` depends only on `SupplierID`. To reach 2NF we decompose:
   - `Supplier(SupplierID, SupplierCity)`
   - `Supply(SupplierID, PartID, Qty)`

   Now every non-key column depends on the whole key of its table.

   **Why the other options are wrong:**
   - a) 1NF — makes values atomic; it does not deal with partial dependency.
   - c) 3NF — removes transitive dependency; it assumes 2NF is already done.
   - d) BCNF — makes every determinant a candidate key; not the step defined for partial dependency.

   **Remember for the exam:**

   | Normal form | Rule in one line | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups / multivalued cells |
   | 2NF | 1NF + no partial dependency | Partial dependency |
   | 3NF | 2NF + no transitive dependency | Transitive dependency |
   | BCNF | Every determinant is a candidate key (super key) | Remaining FD anomalies |
   | 4NF | BCNF + no multivalued dependency | Multivalued dependency |
   | 5NF | 4NF + no join dependency | Join dependency |

   - Normalization steps are cumulative: a table must satisfy every lower normal form first.

   </details>

17. **In a schema with attributes A, B, C, D and F following set of functional dependencies are given A => B, A=>C, CD=> E, B=>D, E=>A. Which of the following functional dependencies is not implied by the above set?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) CD=>AC  
   b) BD=>CD  
   c) BC=>CD  
   d) AC=>BC

   answer: b — BD=>CD  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) BD => CD.** The closure of {B, D} is only {B, D}, so BD cannot determine C, and BD → CD is not implied.

   To test whether X → Y follows from a set of FDs, compute the **attribute closure** X⁺: start with X, and keep adding the right side of any FD whose left side is already inside. If Y ⊆ X⁺, the FD is implied. Given FDs: A → B, A → C, CD → E, B → D, E → A. (The question says "A, B, C, D and F", but the FDs use E; this is a typo for E. This is GATE IT 2005.)

   Step 1: Option a, CD → AC. CD⁺: CD → E gives E; E → A gives A; A → B, A → C give B. So CD⁺ = {A, B, C, D, E}. It contains A and C, so it is implied.

   Step 2: Option b, BD → CD. BD⁺: B → D adds nothing new. No FD has a left side inside {B, D} that adds anything else. So BD⁺ = {B, D}. C is missing, so it is **not** implied.

   Step 3: Option c, BC → CD. BC⁺: B → D gives D, then CD → E gives E, E → A gives A. It contains C and D, so it is implied.

   Step 4: Option d, AC → BC. AC⁺: A → B gives B. It contains B and C, so it is implied.

   **Remember for the exam:**
   - X⁺ containing all attributes means X is a **super key**; a minimal such X is a **candidate key**.
   - Here A, E, CD and BC are all candidate keys (each closure is the whole schema).
   - An attribute that never appears on any right side must be in every candidate key.
   - Armstrong's axioms (reflexivity, augmentation, transitivity) justify every step of a closure.

   </details>

18. **Third normal form is based on the concept of ______.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Normal Dependency  
   b) Closure Dependency  
   c) Functional Dependency  
   d) Transitive Dependency

   answer: d — Transitive Dependency  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Transitive Dependency.** Third Normal Form is defined by removing transitive dependencies of non-key attributes on the key.

   A **transitive dependency** is an indirect dependency: if A → B and B → C, then A → C holds *through* B. When A is the key and B and C are non-key columns, C depends on the key only through another non-key column. Example: `Student(RollNo, DeptID, DeptHead)`: RollNo → DeptID and DeptID → DeptHead. The department head is repeated for every student. A table is in **3NF** when it is in 2NF and no such transitive dependency exists. E. F. Codd introduced transitive dependency and 3NF together in 1971.

   A small ambiguity: a transitive dependency is itself a kind of functional dependency, so option (c) is related, but the concept that specifically defines 3NF (and the standard key) is transitive dependency.

   **Why the other options are wrong:**
   - a) Normal dependency — not a database term.
   - b) Closure dependency — not a term; *closure* is a tool for finding implied FDs.
   - c) Functional dependency — the basis for 2NF, 3NF and BCNF in general; it is not specific to 3NF.

   **Remember for the exam:**
   - 2NF → no partial dependency; 3NF → no transitive dependency; BCNF → every determinant is a candidate key; 4NF → no multivalued dependency; 5NF → no join dependency.
   - 3NF test: for each FD X → A, X is a super key **or** A is a prime attribute.

   </details>

19. **If you are assigned to remove partial dependency from a database, which technique you will use?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

   answer: b — 2NF  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 2NF.** Second Normal Form is the step that removes partial dependency.

   **Partial dependency** means a non-key attribute depends on just one part of a composite key. Example: `Marks(StudentID, CourseID, CourseTitle, Score)` with key (StudentID, CourseID). `CourseTitle` depends only on `CourseID`, so the title repeats for every student in that course. Changing a course title would require updating many rows (an *update anomaly*). Converting to 2NF splits it into `Course(CourseID, CourseTitle)` and `Marks(StudentID, CourseID, Score)`.

   **Why the other options are wrong:**
   - a) 1NF — only removes repeating groups / multivalued cells.
   - c) 3NF — removes transitive dependency.
   - d) BCNF — makes every determinant a candidate key.

   **Remember for the exam:**

   | Normal form | Rule in one line | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups / multivalued cells |
   | 2NF | 1NF + no partial dependency | Partial dependency |
   | 3NF | 2NF + no transitive dependency | Transitive dependency |
   | BCNF | Every determinant is a candidate key (super key) | Remaining FD anomalies |
   | 4NF | BCNF + no multivalued dependency | Multivalued dependency |
   | 5NF | 4NF + no join dependency | Join dependency |

   - Anomalies that normalization prevents: **insertion** anomaly, **update** (modification) anomaly, **deletion** anomaly.

   </details>

20. **The table in below violates the Normal Form(s). Which normal form it violates?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) All of normal forms listed here  
   b) 3NF  
   c) 2NF  
   d) 1NF

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer cannot be determined: the table the question refers to is not given.** The question asks which normal form a table "below" violates, but the table was not printed, so no option can be checked.

   To answer this kind of question, check the table step by step:
   - **1NF check:** does any cell hold more than one value (a list or repeating group)? If yes, it violates 1NF — and then it automatically violates 2NF, 3NF and every higher form too, which would make "All of normal forms listed here" correct.
   - **2NF check:** is the key composite, and does any non-key column depend on only part of it? If yes, it violates 2NF (and 3NF).
   - **3NF check:** does any non-key column depend on another non-key column (a transitive dependency)? If yes, it violates 3NF.

   Because each normal form includes all the lower ones, a table that breaks 1NF breaks all of them, a table that breaks 2NF also breaks 3NF, and so on.

   **Remember for the exam:**

   | Normal form | Rule in one line | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups / multivalued cells |
   | 2NF | 1NF + no partial dependency | Partial dependency |
   | 3NF | 2NF + no transitive dependency | Transitive dependency |
   | BCNF | Every determinant is a candidate key (super key) | Remaining FD anomalies |
   | 4NF | BCNF + no multivalued dependency | Multivalued dependency |
   | 5NF | 4NF + no join dependency | Join dependency |

   - A table showing comma-separated values in a single cell (e.g. `Phone: 017..., 018...`) is the classic 1NF violation.

   </details>

21. **If you are told to remove the inconsistency from the course table which normalization technique you will use-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

   answer: a — 1NF  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1NF.** The COURSE table (shown in the next question of the same paper) keeps a list like "Python, CSS, JS" inside one Content cell. That is a multi-valued attribute, and First Normal Form is the step that removes it.

   **Why 1NF?** A table is in *First Normal Form (1NF)* when every cell holds exactly one *atomic* (indivisible) value. When one cell holds a list, the data becomes inconsistent and hard to use. For example, to find every course that teaches CSS you must search inside text, and if you rename "JS" in one row but forget another row, the data no longer agrees. 1NF fixes this by giving each course–content pair its own row:

   | Course Title | Content |
   |---|---|
   | Web Programming | Python |
   | Web Programming | CSS |
   | Web Programming | JS |

   **Why the other options are wrong:**
   - **(b) 2NF** removes partial dependency. A table must already be in 1NF before 2NF even applies.
   - **(c) 3NF** removes transitive dependency. It is a later step.
   - **(d) BCNF** is a stricter 3NF about determinants being super keys. It does not deal with multi-valued cells.

   **Remember for the exam:**

   | Normal form | What it removes / requires |
   |---|---|
   | 1NF | Atomic values only: no multi-valued, composite or repeating-group columns |
   | 2NF | 1NF + no **partial dependency** (non-key column depends on only part of a composite key) |
   | 3NF | 2NF + no **transitive dependency** (non-key column depends on another non-key column) |
   | BCNF | For every functional dependency X → Y, X must be a super key |
   | 4NF | BCNF + no multi-valued dependency |
   | 5NF | 4NF + no join dependency |

   - Normal forms are applied in order: 1NF → 2NF → 3NF → BCNF → 4NF → 5NF.
   - Multi-valued or composite attribute in one cell → think **1NF**.

   </details>

22. **Consider the following table COURSE. What is the main problem/anomaly in the COURSE table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*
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

   **Correct answer: (c) Attribute has multiple value.** The Content column stores three values (Python, CSS, JS) in one cell, so it is a *multi-valued attribute*. This breaks First Normal Form.

   **Why it is right:** In a relational table, each cell should hold one *atomic* value. Atomic means the value cannot be split into smaller useful parts. Here, Content holds a comma-separated list. This causes real problems:
   - You cannot easily search for "all courses that teach CSS".
   - Adding or removing one topic means editing a text string, which invites mistakes.
   - The DBMS cannot apply keys or constraints to each topic.

   The fix is to apply **1NF**: store one Content value per row (Web Programming–Python, Web Programming–CSS, Web Programming–JS), or move Content into a separate table linked by Course Title.

   **Why the other options are wrong:**
   - **(a) Attribute name is not created** – both columns have proper names.
   - **(b) Table is larger** – the table has only one row; size is not the problem.
   - **(d) It has functional dependency** – every table has functional dependencies (here Course Title → Content). A dependency by itself is not an anomaly.

   **Remember for the exam:**
   - **Multi-valued attribute** (e.g. several phone numbers in one cell) → violates 1NF.
   - **Composite attribute** (e.g. full address in one cell) → split into street, city, postcode for 1NF.
   - **Repeating group** (Phone1, Phone2, Phone3 columns) → also removed in 1NF.
   - Partial dependency → 2NF; transitive dependency → 3NF.

   </details>

23. **The table below violates a normal form. Which normal form does it violate?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*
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

   **Correct answer: (b) 3NF.** The column `Winner Date of Birth` depends on `Winner`, which is not a key. This is a *transitive dependency*, and Third Normal Form forbids it.

   **Why it is right:** This is the classic Tournament Winners example used on Wikipedia's "Third normal form" page.
   - The *candidate key* (the smallest set of columns that identifies a row) is **{Tournament, Year}**. One tournament has one winner per year.
   - **1NF:** every cell holds one value. ✔
   - **2NF:** no non-key column depends on only part of the key. Winner needs both Tournament and Year. ✔
   - **3NF:** a non-key column must not depend on another non-key column. But {Tournament, Year} → Winner → Winner Date of Birth. ✘

   Because of this, Al Fredrickson's birth date is stored twice. If someone updates it in one row only, the table contradicts itself. This is an *update anomaly*.

   **Fix:** split it into two tables:
   - Tournament_Winners(Tournament, Year, Winner)
   - Winner_Details(Winner, Date of Birth)

   **Why the other options are wrong:**
   - **(a) All of the normal forms** – the table does satisfy 1NF and 2NF.
   - **(c) 2NF** – there is no partial dependency on part of the composite key.
   - **(d) 1NF** – all values are atomic and there are no repeating groups.

   **Remember for the exam:**

   | Dependency pattern | Violates |
   |---|---|
   | Multi-valued / non-atomic cell | 1NF |
   | Part of key → non-key (partial) | 2NF |
   | Key → non-key → non-key (transitive) | 3NF |
   | Non-super-key → any attribute | BCNF |

   </details>

24. **If you are assigned to remove partial dependency from a database which technique you will use?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 367], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

   answer: b — 2NF  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2NF.** Second Normal Form is the step that removes *partial dependency*.

   **Why it is right:** A *partial dependency* happens when a table has a composite primary key (a key made of two or more columns) and a non-key column depends on only one part of that key.

   Example: Enrollment(StudentID, CourseID, StudentName, Grade) with key (StudentID, CourseID).
   - Grade needs both StudentID and CourseID. This is fine.
   - StudentName needs only StudentID. This is a partial dependency.

   So StudentName is repeated for every course the student takes. 2NF fixes it by moving StudentName to its own table, Student(StudentID, StudentName).

   A table is in **2NF** when:
   - it is already in 1NF, and
   - every non-key column depends on the **whole** primary key.

   ![Nested circles showing 1NF containing 2NF, 3NF, BCNF, 4NF and 5NF](images/database-normal-forms-venn-diagram.webp)
   *Figure: Each higher normal form is a stricter subset of the one before it. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 1NF** removes multi-valued and composite attributes, not partial dependency.
   - **(c) 3NF** removes *transitive* dependency (non-key → non-key).
   - **(d) 4NF** removes *multi-valued* dependency.

   **Remember for the exam:**
   - A table whose primary key is a **single column** is automatically in 2NF once it is in 1NF, because there is no "part" of the key.
   - 1NF → atomic values; 2NF → no partial dependency; 3NF → no transitive dependency; BCNF → every determinant is a super key; 4NF → no multi-valued dependency; 5NF → no join dependency.

   </details>

25. **Consider the following table named “Course”-**  
    | Course Title | Content |  
    |---|---|  
    | Web Programming | Python, CSS, JS |  
    **What is the main problem/anomalies in the Course table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
   a) Attribute name is not correct  
   b) Table is larger  
   c) Attribute has multiple value  
   d) It has functional dependency

   answer: c — Attribute has multiple value  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Attribute has multiple value.** The `Content` column stores three values (Python, CSS, JS) in one cell, so the table breaks First Normal Form.

   *First Normal Form (1NF)* says every cell of a table must hold one **atomic** (single, indivisible) value. An attribute that holds a list of values is called a *multivalued attribute*. Storing a list in one cell causes problems: you cannot easily search for courses that teach "CSS", updating one item means rewriting the whole string, and counting topics needs string parsing. The fix is to give each value its own row:

   | Course Title | Content |
   |---|---|
   | Web Programming | Python |
   | Web Programming | CSS |
   | Web Programming | JS |

   Why the other options are wrong:

   - (a) The attribute names are fine; naming is not a normalization anomaly.
   - (b) Table size is not the problem; the table is actually tiny.
   - (d) Having a functional dependency is normal in every table; it is not an anomaly by itself.

   **Remember for the exam**

   | Normal form | Rule |
   |---|---|
   | 1NF | every cell holds an atomic value; no repeating groups |
   | 2NF | 1NF + no partial dependency on part of a composite key |
   | 3NF | 2NF + no transitive dependency (non-key → non-key) |
   | BCNF | for every FD X → Y, X is a super key |

   - The three anomalies normalization removes: insertion, update and deletion anomalies.

   </details>

26. **Why do we need to normalize a database?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 367]*  
   A) To remove redundancy  
   B) To make data meaningful  
   C) To make database secure  
   D) To make database consistency

   answer: A — To remove redundancy  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) To remove redundancy.** The main goal of normalization is to store each fact only once, so repeated (redundant) data disappears.

   **Why it is right:** *Normalization* is the process of splitting a large table into smaller, well-designed tables and linking them with keys. *Redundancy* means the same data is stored in many places. Redundancy causes three problems, called *anomalies*:
   - **Insert anomaly** – you cannot add a fact without adding some other, unrelated fact.
   - **Update anomaly** – you change a value in one row but forget another copy, so the data disagrees.
   - **Delete anomaly** – deleting one row accidentally loses some other useful fact.

   By removing redundancy, normalization also removes these anomalies and so improves data integrity.

   **Why the other options are weaker:**
   - **B) To make data meaningful** – data is already meaningful before normalization; this is not its purpose.
   - **C) To make database secure** – security is handled by users, roles, GRANT/REVOKE and encryption, not by normalization.
   - **D) To make database consistency** – consistency does improve, but only as a *result* of removing redundancy. Standard references name "reduce redundancy" as the main purpose.

   **Remember for the exam:**
   - Normalization was introduced by **E. F. Codd**, the father of the relational model.
   - Normalization → less redundancy, more tables, more joins.
   - *Denormalization* → adds redundancy back on purpose to make reads faster (common in data warehouses).
   - Normalization is based on **functional dependencies**.

   </details>

27. **In which normal form, a composite attribute is-------------converted to individual attributes.** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 367]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

   answer: a — First  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) First.** In First Normal Form, every value must be atomic, so a composite attribute is broken into its individual (simple) attributes.

   **Why it is right:** A *composite attribute* is a value made of smaller parts. For example, Address = House + Street + City + Postcode, or Name = First name + Last name. Storing the whole address in one cell is not atomic, because the parts have their own meaning.

   The textbook by Elmasri and Navathe states that **1NF disallows composite attributes, multi-valued attributes and nested relations**. So, while bringing a table to 1NF, a composite attribute is replaced by its individual parts:

   | Before (not 1NF) | After (1NF) |
   |---|---|
   | Address = "12, Mirpur Road, Dhaka, 1205" | House = 12, Street = Mirpur Road, City = Dhaka, Postcode = 1205 |

   Now you can easily search, sort or group by City alone.

   **Why the other options are wrong:**
   - **(b) Second** deals with partial dependency on a composite key.
   - **(c) Third** deals with transitive dependency between non-key columns.
   - **(d) Fourth** deals with multi-valued dependency.

   **Remember for the exam:**
   - **Composite attribute** → split into simple attributes (1NF).
   - **Multi-valued attribute** → one value per row, or a separate table (1NF).
   - **Derived attribute** (e.g. Age from Date of Birth) is usually not stored at all.
   - 2NF removes partial dependency; 3NF removes transitive dependency; 4NF removes multi-valued dependency.

   </details>

28. **In the ________ normal form, a composite attribute is converted to individual attributes.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020], [nipu bhai mcq 744]*  
   A) First  
   B) Second  
   C) Third  
   D) Fourth

   answer: A — First  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) First.** First Normal Form requires atomic values, so a composite attribute is converted into individual attributes.

   **Why it is right:** A *composite attribute* is a value made of smaller parts. For example, Address = House + Street + City + Postcode, or Name = First name + Last name. Storing the whole address in one cell is not atomic, because the parts have their own meaning.

   The textbook by Elmasri and Navathe states that **1NF disallows composite attributes, multi-valued attributes and nested relations**. So, while bringing a table to 1NF, a composite attribute is replaced by its individual parts:

   | Before (not 1NF) | After (1NF) |
   |---|---|
   | Address = "12, Mirpur Road, Dhaka, 1205" | House = 12, Street = Mirpur Road, City = Dhaka, Postcode = 1205 |

   Now you can easily search, sort or group by City alone.

   **Why the other options are wrong:**
   - **B) Second** removes partial dependency on part of a composite key.
   - **C) Third** removes transitive dependency.
   - **D) Fourth** removes multi-valued dependency.

   **Remember for the exam:**
   - **Composite attribute** → split into simple attributes (1NF).
   - **Multi-valued attribute** → one value per row, or a separate table (1NF).
   - **Derived attribute** (e.g. Age from Date of Birth) is usually not stored at all.
   - 2NF removes partial dependency; 3NF removes transitive dependency; 4NF removes multi-valued dependency.

   </details>

29. **Repeated data exist at—** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) unnormalized  
   B) 1NF  
   C) 2NF  
   D) 3NF

   answer: A — unnormalized  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) unnormalized.** Repeated data and repeating groups are the defining feature of an unnormalized table; each normal form removes some of it.

   **Why it is right:** An *unnormalized* table (also called UNF, unnormalized form) is a table that has not gone through any normalization step. It usually contains:
   - **Repeating groups** – the same kind of data repeated in one row (Phone1, Phone2, Phone3), or a list in one cell.
   - **Duplicated data** – the same fact (for example a customer's address) stored in many rows.

   Normalization removes this step by step:
   - **1NF** removes repeating groups and non-atomic values.
   - **2NF** removes redundancy caused by partial dependency.
   - **3NF** removes redundancy caused by transitive dependency.

   So the form where repeated data is present by definition, and in the largest amount, is the unnormalized form.

   **Why the other options are wrong:**
   - **1NF** – repeating groups are already removed, though some redundancy can remain.
   - **2NF** and **3NF** – even less redundancy remains, because partial and transitive dependencies are removed.

   **Remember for the exam:**
   - UNF → has repeating groups.
   - Each higher normal form has **less redundancy** but **more tables** and more joins.
   - Redundancy causes insert, update and delete anomalies.
   - Denormalization adds redundancy back on purpose, for faster reads.

   </details>

30. **Repeated data exists in ——** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 367]*  
   (a) unnormalized  
   (b) 1NF  
   (c) 2NF  
   (d) 3NF

   answer: a — unnormalized  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) unnormalized.** Repeated data and repeating groups are the defining feature of an unnormalized table; each normal form removes some of it.

   **Why it is right:** An *unnormalized* table (also called UNF, unnormalized form) is a table that has not gone through any normalization step. It usually contains:
   - **Repeating groups** – the same kind of data repeated in one row (Phone1, Phone2, Phone3), or a list in one cell.
   - **Duplicated data** – the same fact (for example a customer's address) stored in many rows.

   Normalization removes this step by step:
   - **1NF** removes repeating groups and non-atomic values.
   - **2NF** removes redundancy caused by partial dependency.
   - **3NF** removes redundancy caused by transitive dependency.

   So the form where repeated data is present by definition, and in the largest amount, is the unnormalized form.

   **Why the other options are wrong:**
   - **1NF** – repeating groups are already removed, though some redundancy can remain.
   - **2NF** and **3NF** – even less redundancy remains, because partial and transitive dependencies are removed.

   **Remember for the exam:**
   - UNF → has repeating groups.
   - Each higher normal form has **less redundancy** but **more tables** and more joins.
   - Redundancy causes insert, update and delete anomalies.
   - Denormalization adds redundancy back on purpose, for faster reads.

   </details>

31. **Repeated data exists in which form?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   (a) Unnormalized form  
   (b) 1NF  
   (c) 2NF  
   (d) 3NF

   answer: a — Unnormalized form  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Unnormalized form.** Repeated data and repeating groups are the defining feature of an unnormalized table; each normal form removes some of it.

   **Why it is right:** An *unnormalized* table (also called UNF, unnormalized form) is a table that has not gone through any normalization step. It usually contains:
   - **Repeating groups** – the same kind of data repeated in one row (Phone1, Phone2, Phone3), or a list in one cell.
   - **Duplicated data** – the same fact (for example a customer's address) stored in many rows.

   Normalization removes this step by step:
   - **1NF** removes repeating groups and non-atomic values.
   - **2NF** removes redundancy caused by partial dependency.
   - **3NF** removes redundancy caused by transitive dependency.

   So the form where repeated data is present by definition, and in the largest amount, is the unnormalized form.

   **Why the other options are wrong:**
   - **1NF** – repeating groups are already removed, though some redundancy can remain.
   - **2NF** and **3NF** – even less redundancy remains, because partial and transitive dependencies are removed.

   **Remember for the exam:**
   - UNF → has repeating groups.
   - Each higher normal form has **less redundancy** but **more tables** and more joins.
   - Redundancy causes insert, update and delete anomalies.
   - Denormalization adds redundancy back on purpose, for faster reads.

   </details>

32. **What is normalization?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 367], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   A) To Remove Redundancy  
   B) To make Database  
   C) To make data meaningful  
   D) To make database Consistency

   answer: A — To Remove Redundancy  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) To Remove Redundancy.** Normalization is the process of organizing tables so that each fact is stored in only one place, which removes redundancy (repeated data).

   **Why it is right:** *Normalization* splits a big, messy table into smaller tables and connects them with primary keys and foreign keys. It follows a set of rules called *normal forms* (1NF, 2NF, 3NF, BCNF and so on). When the same data is stored in many places, three problems appear:
   - **Insert anomaly** – you cannot insert one fact without another.
   - **Update anomaly** – a change in one copy is missed in another copy.
   - **Delete anomaly** – deleting a row loses other useful data.

   Removing redundancy removes these anomalies and improves data integrity.

   **Why the other options are wrong:**
   - **B) To make Database** – a database is created with CREATE DATABASE; normalization is a design step, not creation.
   - **C) To make data meaningful** – meaning comes from the data itself, not from normalization.
   - **D) To make database Consistency** – consistency improves only as a side effect; the main aim is removing redundancy.

   **Remember for the exam:**
   - Introduced by **E. F. Codd** (1NF in 1970, 2NF and 3NF in 1971).
   - BCNF was defined by **Boyce and Codd** (1974).
   - Normalization uses **functional dependencies**.
   - Most real systems aim for **3NF** or **BCNF**.

   </details>

33. **_________reduces redundancy and improves integrity:** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) Indexing  
   (b) Normalization  
   (c) Denormalization  
   (d) Partitioning

   answer: b — Normalization  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Normalization.** Normalization organizes data into well-structured tables, so each fact is stored once. This reduces redundancy and improves *data integrity* (the accuracy and consistency of data).

   **Why it is right:** When the same data is stored in many rows, one copy can be updated while another is not, and the data becomes wrong. Normalization splits tables using rules called normal forms (1NF, 2NF, 3NF, BCNF), based on *functional dependencies* (rules like "StudentID decides StudentName"). With each fact in one place, insert, update and delete anomalies disappear.

   **Why the other options are wrong:**
   - **(a) Indexing** – builds a lookup structure (like a book's index) to make searches faster. It does not remove redundancy; it actually stores extra data.
   - **(c) Denormalization** – the opposite of normalization. It adds redundancy on purpose to avoid joins and speed up reads.
   - **(d) Partitioning** – divides a large table into smaller pieces (by range, list or hash) for performance and easier management. It does not remove redundancy.

   **Remember for the exam:**

   | Technique | Main purpose |
   |---|---|
   | Normalization | Reduce redundancy, improve integrity |
   | Denormalization | Faster reads, at the cost of redundancy |
   | Indexing | Faster searching |
   | Partitioning | Split big tables for performance/manageability |

   - OLTP systems (banking) prefer normalized designs; data warehouses (OLAP) often use denormalized designs such as star schemas.

   </details>

## Transaction Management & ACID (27)

1. **A bank transfer crashes after debiting one account but before crediting the other the system rolls back the debit. Which ACID property ensures this?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Isolation  
   (b) Consistency  
   (c) Durability  
   (d) Atomicity

   answer: d — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Atomicity.** Rolling back the debit because the credit never happened is exactly the "all or nothing" rule of atomicity.

   **Why it is right:** A *transaction* is a group of database operations that must be treated as one unit of work. A bank transfer of 100 taka from account X to account Y has two steps:
   - Step T1: Read X, X = X − 100, Write X.
   - Step T2: Read Y, Y = Y + 100, Write Y.

   *Atomicity* means "all or nothing". Either both steps take effect, or neither does. If the system crashes after T1 but before T2, 100 taka would simply vanish. To stop this, the DBMS keeps a *log* (a record of every change). After the crash, the recovery system reads the log and **undoes (rolls back)** the half-finished debit, so X gets its money back.

   ![Bank transfer transaction with step T1 debiting X by 100 and step T2 crediting Y by 100](images/database-atomicity-bank-transfer.webp)
   *Figure: A transfer is one transaction made of two steps; atomicity makes sure both happen or neither does. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Isolation** – keeps two transactions running at the same time from seeing each other's unfinished work. No second transaction is involved here.
   - **(b) Consistency** – the rule that the total money stays the same is a consistency rule, but the property that *performs the rollback* of a half-done transaction is atomicity.
   - **(c) Durability** – protects changes that were already **committed**. This transfer never committed.

   **Remember for the exam:**

   | Property | Meaning in one line | Ensured by |
   |---|---|---|
   | **A**tomicity | All or nothing | Transaction manager (undo using the log) |
   | **C**onsistency | Database moves from one valid state to another | Application programmer / integrity constraints |
   | **I**solation | Concurrent transactions do not see each other's half-done work | Concurrency control manager (locks) |
   | **D**urability | Committed changes survive crashes | Recovery manager (log, redo) |

   </details>

2. **Which property of ACID guarantees that a transaction's changes committed completely or rolled back?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

   answer: c — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Atomicity.** Atomicity guarantees that a transaction is either fully committed or fully rolled back – never left half done.

   **Why it is right:** A *transaction* is a set of operations treated as one unit, such as "debit account A, then credit account B". *Atomicity* (from "atom", something that cannot be divided) means the transaction cannot be split into a done part and a not-done part.
   - If every operation succeeds, the transaction **commits** and all changes are saved.
   - If any operation fails (an error, a crash, a power cut), the DBMS **rolls back** (undoes) every change the transaction made, using its log.

   So the database never shows a state where only some of the operations happened.

   **Why the other options are wrong:**
   - **(a) Consistency** – makes sure a transaction keeps all rules and constraints valid (for example, a balance never goes negative).
   - **(b) Isolation** – makes concurrent transactions behave as if they ran one after another.
   - **(d) Durability** – makes sure that after a commit, changes survive crashes.

   **Remember for the exam:**

   | Property | Meaning in one line | Ensured by |
   |---|---|---|
   | **A**tomicity | All or nothing | Transaction manager (undo using the log) |
   | **C**onsistency | Database moves from one valid state to another | Application programmer / integrity constraints |
   | **I**solation | Concurrent transactions do not see each other's half-done work | Concurrency control manager (locks) |
   | **D**urability | Committed changes survive crashes | Recovery manager (log, redo) |

   - Keywords: "all or nothing" → Atomicity; "permanent after commit" → Durability; "concurrent / interleaved" → Isolation; "valid state / constraints" → Consistency.

   </details>

3. **What does ACID stand for in database transactions?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) All Columns in Database  
   (b) Atomicity, Consistency, Isolation, Durability  
   (c) Automated Commit in Database  
   (d) Association of Conditions in Data

   answer: b — Atomicity, Consistency, Isolation, Durability  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Atomicity, Consistency, Isolation, Durability.** ACID is the set of four properties that every reliable database transaction must have.

   **Why it is right:** A *transaction* is one logical unit of work, like a money transfer. To keep data correct even with crashes and many users, the DBMS guarantees four properties:
   - **Atomicity** – all operations of the transaction happen, or none of them do.
   - **Consistency** – the transaction takes the database from one valid state to another valid state; all rules and constraints still hold.
   - **Isolation** – transactions that run at the same time do not interfere; the result is as if they ran one by one.
   - **Durability** – once a transaction commits, its changes are permanent, even after a power failure.

   ![The four ACID properties: Atomicity, Consistency, Isolation and Durability](images/database-acid-properties.webp)
   *Figure: The four ACID properties of a transaction. Source: GeeksforGeeks.*

   **Why the other options are wrong:** "All Columns in Database", "Automated Commit in Database" and "Association of Conditions in Data" are made-up expansions; none of them is a real database term.

   **Remember for the exam:**
   - The term ACID was coined by **Andreas Reuter and Theo Härder** in 1983, building on Jim Gray's work.
   - Atomicity and Durability are provided by the **recovery** system (logs, undo/redo).
   - Isolation is provided by **concurrency control** (locking, timestamps).
   - Many NoSQL systems follow **BASE** instead (Basically Available, Soft state, Eventually consistent).

   </details>

4. **A transaction that leaves the database in an inconsistent state if partially executed violates— [কোন transaction database কে inconsistent state-এ ফেলে, যদি এটি partial execute হয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 218]]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Atomicity.** Atomicity means a transaction runs **completely or not at all**. If a transaction stops halfway and leaves the database in a wrong (inconsistent) state, the all-or-nothing rule — atomicity — has been broken.

   **Why it is right:** A *transaction* is a group of database operations that must act as one unit. Example: transfer 100 taka from account X to account Y. It has two steps: subtract 100 from X, then add 100 to Y. If the system crashes after the first step, 100 taka simply disappears. Atomicity prevents this: the DBMS either finishes both steps or *rolls back* (undoes) the first one. The *transaction manager* (with the recovery system's log) enforces it.

   ![Bank transfer transaction: X goes from 500 to 400 in T1 and Y goes from 200 to 300 in T2; both steps must happen together](images/database-atomicity-bank-transfer.webp)
   *Figure: A transfer of 100 from X to Y — both halves must run, or neither. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **Consistency:** a correct transaction moves the database from one valid state to another. The *result* here is inconsistent, but the property that partial execution breaks is atomicity.
   - **Isolation:** concurrent transactions must not see each other's unfinished work.
   - **Durability:** once committed, changes survive crashes.

   **Remember for the exam:**

   | Property | Meaning | Ensured by |
   |---|---|---|
   | Atomicity | all or nothing | transaction manager (undo/rollback) |
   | Consistency | valid state → valid state | application programmer / constraints |
   | Isolation | transactions do not interfere | concurrency control manager |
   | Durability | committed data is permanent | recovery manager (redo, log) |

   </details>

5. **Cascadeless schedules prevent:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) deadlocks  
   (b) aborts  
   (c) reading uncommitted data  
   (d) Long transactions

   answer: c — reading uncommitted data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) reading uncommitted data.** In a cascadeless schedule, a transaction may read a data item only after the transaction that wrote it has committed. So no transaction ever reads uncommitted (dirty) data.

   **Why it is right:** A *schedule* is the order in which the operations of several transactions are run. Suppose T1 writes A, T2 reads that new A, and then T1 fails and is rolled back. T2 has used a value that never officially existed, so T2 must also be rolled back. If T3 read from T2, it must roll back too. This chain reaction is called a *cascading rollback* (or cascading abort), and it wastes a lot of work.

   A *cascadeless schedule* stops the chain at its source. It does not allow T2 to read A until T1 has committed. Since nobody reads uncommitted data, an abort never spreads to other transactions.

   ![Tree of schedule types: serial and non-serial, serializable and non-serializable, and recoverable schedules split into cascading, cascadeless and strict](images/database-types-of-schedules.webp)
   *Figure: Cascadeless schedules are a kind of recoverable schedule. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) deadlocks** – deadlocks come from transactions waiting for each other's locks; cascadeless schedules do not prevent them.
   - **(b) aborts** – a transaction can still abort. Only the *cascading* of that abort to others is prevented.
   - **(d) Long transactions** – the schedule type has nothing to do with how long a transaction is.

   **Remember for the exam:**

   | Schedule | Rule | Prevents |
   |---|---|---|
   | Recoverable | A reader commits only after the writer it read from commits | Non-recoverable state |
   | Cascadeless | Read only committed data | Cascading rollback, dirty read |
   | Strict | Neither read nor write an item until its writer commits or aborts | Dirty read and dirty write |

   - Strict ⊂ Cascadeless ⊂ Recoverable.
   - **Strict two-phase locking** produces strict schedules.

   </details>

6. **Write-ahead logging requires:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Data first, log later  
   (b) No redo phase  
   (c) log record flushed before data page  
   (d) None of the above

   answer: c — log record flushed before data page  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) log record flushed before data page.** Write-ahead logging (WAL) says that the log record describing a change must be written to stable storage **before** the changed data page is written to disk.

   **Why it is right:** A *log* is a file where the DBMS records every change: which transaction changed which item, the old value and the new value. *Stable storage* means storage that survives a crash, such as disk. The WAL rule is:
   - First, write (flush) the log record of the change to disk.
   - Only then, write the modified data page to the database on disk.
   - A transaction counts as committed only when its commit log record is on disk.

   Why this order? If the system crashes at any point, the log on disk always knows about every change that might be in the database. The recovery system can then **undo** changes of unfinished transactions (using old values) and **redo** changes of committed transactions (using new values). If data were written first and the crash came before the log, the system would have no record to undo it.

   **Why the other options are wrong:**
   - **(a) Data first, log later** – this is the exact opposite of WAL and makes recovery impossible.
   - **(b) No redo phase** – WAL-based recovery (for example ARIES) has analysis, **redo** and undo phases.
   - **(d) None of the above** – wrong, because (c) is correct.

   **Remember for the exam:**
   - WAL supports **atomicity** (via undo) and **durability** (via redo).
   - **ARIES** recovery uses WAL and three phases: Analysis → Redo → Undo.
   - A **checkpoint** limits how much of the log must be scanned after a crash.
   - Undo uses the **old value**; redo uses the **new value** in the log record.

   </details>

7. **A to B transfer balance but not sent to B? Which property in ACID is responsible?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Atomicity.** Money leaving A but never reaching B means the transaction was only half done. Atomicity is the property that forbids this.

   **Why it is right:** A transfer is one *transaction* with two steps: debit A, then credit B. *Atomicity* means "all or nothing". If a failure happens between the two steps, the DBMS uses its log to **roll back** the debit, so A gets the money back. Either both steps are applied or neither is.

   **Why the other options are wrong:**
   - **(b) Consistency** – the rule "total money must stay the same" is a consistency rule, but the property that guarantees the transfer is not half-applied is atomicity.
   - **(c) Isolation** – about many transactions running at the same time without interfering. Only one transaction is involved here.
   - **(d) Durability** – about keeping **committed** changes after a crash. A half-done transfer was never committed.

   **Remember for the exam:**
   - "All or nothing" → **Atomicity**.
   - "Stays valid / obeys constraints" → **Consistency**.
   - "Concurrent transactions don't interfere" → **Isolation**.
   - "Committed data survives a crash" → **Durability**.
   - Atomicity is achieved with **undo** using the log; durability with **redo** using the log.

   </details>

8. **Money is debited from account A for a transfer to account B, but it is never credited to B. Which ACID property is responsible for preventing this?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Atomicity.** Atomicity guarantees that the debit from A and the credit to B happen together or not at all, so money can never disappear halfway.

   **Why it is right:** A *transaction* is a group of database operations that must be treated as one unit of work. A bank transfer of 100 taka from account X to account Y has two steps:
   - Step T1: Read X, X = X − 100, Write X.
   - Step T2: Read Y, Y = Y + 100, Write Y.

   *Atomicity* means "all or nothing". Either both steps take effect, or neither does. If the system crashes after T1 but before T2, 100 taka would simply vanish. To stop this, the DBMS keeps a *log* (a record of every change). After the crash, the recovery system reads the log and **undoes (rolls back)** the half-finished debit, so X gets its money back.

   ![Bank transfer transaction with step T1 debiting X by 100 and step T2 crediting Y by 100](images/database-atomicity-bank-transfer.webp)
   *Figure: A transfer is one transaction made of two steps; atomicity makes sure both happen or neither does. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Consistency** – checks that rules hold (for example, the total of A + B is unchanged). It states the goal, but atomicity is what prevents the half-done transfer.
   - **(c) Isolation** – stops concurrent transactions from seeing each other's unfinished work.
   - **(d) Durability** – keeps already-committed changes safe after a crash.

   **Remember for the exam:**

   | Property | Meaning in one line | Ensured by |
   |---|---|---|
   | **A**tomicity | All or nothing | Transaction manager (undo using the log) |
   | **C**onsistency | Database moves from one valid state to another | Application programmer / integrity constraints |
   | **I**solation | Concurrent transactions do not see each other's half-done work | Concurrency control manager (locks) |
   | **D**urability | Committed changes survive crashes | Recovery manager (log, redo) |

   </details>

9. **Which one of these is not included in acid property of database?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Durability  
   (d) Display

   answer: d — Display  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Display.** ACID stands for Atomicity, Consistency, Isolation and Durability. "Display" is not one of them.

   **Why it is right:** ACID is the set of four properties that make a database transaction reliable:
   - **Atomicity** – all or nothing.
   - **Consistency** – the database stays in a valid state.
   - **Isolation** – concurrent transactions do not interfere.
   - **Durability** – committed changes are permanent.

   Showing data on screen ("display") is a job of the application or the user interface, not a property of a transaction.

   **Why the other options are wrong:** (a) Atomicity, (b) Consistency and (c) Durability are all real ACID properties, so they cannot be the "not included" answer.

   **Remember for the exam:**
   - The missing ACID letter in such questions is often **Isolation**.
   - Fake options that appear often: Display, Quality, Integrity, Availability, Security.
   - **BASE** (NoSQL) = Basically Available, Soft state, Eventually consistent.

   </details>

10. **Which one of these is not included in ACID property of database?[ নিচের কোনটি ডাটাবেজের ACID প্রোপার্টির অন্তর্ভুক্ত নয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Display  
   (d) Durability

   answer: c — Display  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Display.** ACID stands for Atomicity, Consistency, Isolation and Durability, so "Display" is not one of them.

   A *transaction* is a group of database operations treated as one unit of work, for example moving 1000 taka from account X to account Y (debit X, credit Y). The ACID properties guarantee that such transactions stay reliable even with crashes and many users at once.

   ![The four ACID properties of a database transaction](images/database-acid-properties.webp)
   *Figure: ACID properties. Source: GeeksforGeeks.*

   - **Atomicity:** all or nothing; if the credit fails, the debit is undone.
   - **Consistency:** the database moves from one valid state to another; total money stays correct.
   - **Isolation:** concurrent transactions do not see each other's half-done work.
   - **Durability:** once committed, changes survive a power cut or crash.

   Why the others are wrong (they are real ACID properties):
   - **(a) Atomicity**, **(b) Consistency** and **(d) Durability** are all in ACID. The missing fourth letter is I for **Isolation**, not "Display".

   **Remember for the exam**

   | Property | Ensured by |
   |---|---|
   | Atomicity | Transaction manager / recovery (undo log) |
   | Consistency | Application programmer + integrity constraints |
   | Isolation | Concurrency control (locking, timestamps) |
   | Durability | Recovery manager (redo log, write-ahead logging) |

   - NoSQL systems often follow BASE (Basically Available, Soft state, Eventually consistent) instead of ACID.

   </details>

11. **What is the D in ACID property in database?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Durability

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Durability.** The D in ACID stands for Durability – once a transaction commits, its changes are permanent and survive crashes.

   **Why it is right:** ACID = **A**tomicity, **C**onsistency, **I**solation, **D**urability. *Durability* means that once a transaction is **committed**, its changes are stored permanently on non-volatile storage (such as disk). They are not lost even if the system crashes or the power fails a second later.

   How does the DBMS do this? Before saying "commit successful", it writes the transaction's log records to disk (write-ahead logging). After a crash, the recovery system reads the log and **redoes** committed changes that had not yet reached the data files.

   **Remember for the exam:**

   | Letter | Property | Key phrase |
   |---|---|---|
   | A | Atomicity | All or nothing |
   | C | Consistency | Valid state to valid state |
   | I | Isolation | Concurrent transactions do not interfere |
   | D | Durability | Committed changes survive crashes |

   - Durability is ensured by the **recovery manager** using logs, checkpoints and backups.

   </details>

12. **What is the D in the ACID properties of a database?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Durability.** The D in ACID stands for Durability – once a transaction commits, its changes are permanent and survive crashes.

   **Why it is right:** ACID = **A**tomicity, **C**onsistency, **I**solation, **D**urability. *Durability* means that once a transaction is **committed**, its changes are stored permanently on non-volatile storage (such as disk). They are not lost even if the system crashes or the power fails a second later.

   How does the DBMS do this? Before saying "commit successful", it writes the transaction's log records to disk (write-ahead logging). After a crash, the recovery system reads the log and **redoes** committed changes that had not yet reached the data files.

   **Remember for the exam:**

   | Letter | Property | Key phrase |
   |---|---|---|
   | A | Atomicity | All or nothing |
   | C | Consistency | Valid state to valid state |
   | I | Isolation | Concurrent transactions do not interfere |
   | D | Durability | Committed changes survive crashes |

   - Durability is ensured by the **recovery manager** using logs, checkpoints and backups.

   </details>

13. **A transaction completes its execution is said to be** *[NPCBL (Software) 2023 nipu bhai mcq 366]*  
   (a) Committed  
   (b) Aborted  
   (c) Rolled back  
   (d) Successful

   answer: a — Committed  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Committed.** A transaction that finishes all its operations successfully enters the *committed* state, and its changes become permanent.

   **Why it is right:** A transaction moves through a set of *states* while it runs:
   - **Active** – it is running its read and write operations.
   - **Partially committed** – its last operation has run, but the changes may still be only in memory.
   - **Committed** – it has finished successfully and its changes are saved permanently in the database.
   - **Failed** – an error stopped it.
   - **Aborted** – it has been rolled back, and the database is back to the state before it started.
   - **Terminated** – it has left the system, either after commit or after abort.

   ![Transaction state diagram: Active to Partially Committed to Committed, Active or Partially Committed to Failed to Aborted, and both Committed and Aborted to Terminated](images/database-transaction-states-diagram.webp)
   *Figure: States of a transaction in a DBMS. Source: GeeksforGeeks.*

   So a transaction that completes its execution successfully is said to be **committed**.

   **Why the other options are wrong:**
   - **Aborted** – the transaction failed and was undone; it did not complete.
   - **Rolled back** – the action of undoing a failed transaction's changes; it leads to the aborted state.
   - **Successful** – plain English, not the name of a transaction state in DBMS terminology.

   **Remember for the exam:**
   - Committed and aborted are the two ways a transaction can end; both lead to **terminated**.
   - After abort, the system may **restart** the transaction (if the error was not in its logic) or **kill** it.
   - Once committed, a transaction cannot be undone by ROLLBACK; only a new *compensating transaction* can reverse its effect.

   </details>

14. **A transaction completes its execution is said to be-** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Committed  
   b) Aborted  
   c) Rolled back  
   d) Successful

   answer: a — Committed  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Committed.** A transaction that finishes all its operations successfully enters the *committed* state, and its changes become permanent.

   **Why it is right:** A transaction moves through a set of *states* while it runs:
   - **Active** – it is running its read and write operations.
   - **Partially committed** – its last operation has run, but the changes may still be only in memory.
   - **Committed** – it has finished successfully and its changes are saved permanently in the database.
   - **Failed** – an error stopped it.
   - **Aborted** – it has been rolled back, and the database is back to the state before it started.
   - **Terminated** – it has left the system, either after commit or after abort.

   So a transaction that completes its execution successfully is said to be **committed**.

   **Why the other options are wrong:**
   - **Aborted** – the transaction failed and was undone; it did not complete.
   - **Rolled back** – the action of undoing a failed transaction's changes; it leads to the aborted state.
   - **Successful** – plain English, not the name of a transaction state in DBMS terminology.

   **Remember for the exam:**
   - Committed and aborted are the two ways a transaction can end; both lead to **terminated**.
   - After abort, the system may **restart** the transaction (if the error was not in its logic) or **kill** it.
   - Once committed, a transaction cannot be undone by ROLLBACK; only a new *compensating transaction* can reverse its effect.

   </details>

15. **Which one of the following commands is used to restore the database to the last committed state?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) Save point  
   b) Rollback  
   c) Commit  
   d) None of the

   answer: b — Rollback  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Rollback.** ROLLBACK undoes every change made since the last COMMIT, so the database goes back to its last committed state.

   **Why it is right:** A *transaction* is a group of SQL statements treated as one unit. Until you run COMMIT, its changes are temporary. If something goes wrong, the ROLLBACK command throws those temporary changes away. The data then looks exactly as it did right after the last successful COMMIT.

   ```sql
   UPDATE account SET balance = balance - 500 WHERE id = 1;
   ROLLBACK;   -- the update is undone; balance is back to its last committed value
   ```

   **Why the other options are wrong:**
   - **a) Save point** – SAVEPOINT only marks a point inside the transaction. It does not restore anything by itself (you use ROLLBACK TO SAVEPOINT for that, and it returns to the savepoint, not to the last commit).
   - **c) Commit** – COMMIT does the opposite: it makes the current changes permanent.
   - **d) None of the** – wrong, because Rollback is correct.

   **Remember for the exam:**

   | Command | Type | What it does |
   |---|---|---|
   | COMMIT | TCL | Makes the current transaction's changes permanent |
   | ROLLBACK | TCL | Undoes all changes since the last COMMIT |
   | ROLLBACK TO SAVEPOINT s | TCL | Undoes only the changes made after savepoint s |
   | SAVEPOINT s | TCL | Marks a point inside a transaction to roll back to |

   - TCL = Transaction Control Language.
   - In Oracle, DDL statements (CREATE, ALTER, DROP, TRUNCATE) cause an automatic commit, so they cannot be rolled back.

   </details>

16. **Which one is not Database Transaction property?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   a) Atomicity  
   b) Consistency  
   c) Durability  
   d) Quality

   answer: d — Quality  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Quality.** The four transaction properties are Atomicity, Consistency, Isolation and Durability (ACID). Quality is not one of them.

   **Why it is right:** Every reliable database transaction must follow ACID:
   - **Atomicity** – all operations happen, or none do.
   - **Consistency** – the database moves from one valid state to another.
   - **Isolation** – transactions running at the same time do not affect each other.
   - **Durability** – committed changes are permanent, even after a crash.

   "Quality" is a general word about how good something is. It is not a defined transaction property.

   **Why the other options are wrong:** (a) Atomicity, (b) Consistency and (c) Durability are all ACID properties, so they are included.

   **Remember for the exam:**
   - Atomicity → handled with **undo** (log).
   - Durability → handled with **redo** (log) and backups.
   - Isolation → handled by **concurrency control** (locks, timestamps).
   - Consistency → handled by **integrity constraints** and correct application code.
   - Common fake options: Quality, Display, Integrity, Availability.

   </details>

17. **Which one of the following is a failure to a system?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Boot crash  
   b) Read failure  
   c) Transaction failure  
   d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) All of the mentioned.** A boot crash, a read failure and a transaction failure are all kinds of failure that can hit a database system, and the recovery system must handle each of them.

   **Why it is right:** GeeksforGeeks groups failures in a DBMS into three classes:
   - **Transaction failure** – one transaction cannot continue. This can be a *logical error* (bad input, a bug, division by zero) or a *system error* (the DBMS kills it, for example to break a deadlock).
   - **System crash** – a hardware or software fault, power cut or operating-system error stops the whole system. Contents of main memory are lost, but disk is assumed safe. A crash while the machine is starting up (a boot crash) belongs here.
   - **Disk / data-transfer failure** – a head crash, a bad sector, or a **read/write error** on the disk destroys or blocks stored data.

   So each option names a real failure that the system must survive.

   **Why the other single options are incomplete:** a), b) and c) are each correct alone, but the question offers "All of the mentioned", which covers all three.

   **Remember for the exam:**

   | Failure | What is lost | Recovered with |
   |---|---|---|
   | Transaction failure | One transaction's work | Undo (rollback) using the log |
   | System crash | Main memory (volatile) | Log: redo committed, undo uncommitted |
   | Disk failure | Data on disk | Backup / archive copy + log |

   - The *fail-stop assumption*: a system crash does not corrupt non-volatile storage.

   </details>

18. **How can your rollback a committed transaction in any DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) Using SQL rollback commands  
   b) Restoring the data from backups  
   c) Run the transaction again in Reverse order  
   d) All of the Above

   answer: b — Restoring the data from backups  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Restoring the data from backups.** A committed transaction is permanent (that is the D, Durability, of ACID), so the ROLLBACK command can no longer undo it. To go back you must restore an earlier copy of the data.

   **Why it is right:** ROLLBACK works only on changes that are **not yet committed**. Once COMMIT runs, the DBMS treats the changes as final and removes the undo information it needed for rollback. If a committed change must be reversed (for example, someone deleted the wrong rows and committed), the usual way is:
   - restore the database from a **backup** taken before the mistake, and
   - apply the log (**point-in-time recovery**) up to just before the bad transaction.

   **Why the other options are wrong:**
   - **a) Using SQL rollback commands** – ROLLBACK affects only the current, uncommitted transaction.
   - **c) Run the transaction again in reverse order** – replaying the same statements in reverse does not undo them (running a DELETE again does not bring rows back). What exists in practice is a separate *compensating transaction* that writes the opposite changes, but that is not "running the transaction in reverse".
   - **d) All of the Above** – wrong, because a) and c) do not work.

   **Remember for the exam:**
   - COMMIT → permanent; ROLLBACK → undo uncommitted work only.
   - Durability guarantees committed data survives crashes, which is also why it cannot simply be rolled back.
   - Oracle offers **Flashback** features to view or restore past data; SQL Server and PostgreSQL support **point-in-time restore** from backups plus logs.

   </details>

19. **The packaged procedure that makes data in form permanent in the Database is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) Post  
   b) Post form  
   c) Commit form  
   d) None of the above

   answer: c — Commit form  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Commit form.** In Oracle Forms, the built-in procedure COMMIT_FORM writes the form's pending changes to the database **and commits them**, making them permanent.

   **Why it is right:** *Oracle Forms* is Oracle's tool for building data-entry screens. It offers ready-made procedures called *built-ins*. According to Oracle's documentation, COMMIT_FORM:
   - validates the form,
   - for each block, sends the pending inserts, updates and deletes to the database, and
   - performs a database **COMMIT**.

   Only after a commit are the changes permanent and visible to other users.

   **Why the other options are wrong:**
   - **a) Post** and **b) Post form** – POST sends the form's changes to the database but does **not** commit them. The changes stay inside the current transaction and can still be rolled back. A later COMMIT_FORM makes posted data permanent.
   - **d) None of the above** – wrong, because Commit form is correct.

   **Remember for the exam:**

   | Oracle Forms built-in | Effect |
   |---|---|
   | POST | Writes changes to the database, no commit |
   | COMMIT_FORM | Writes changes **and** commits them (permanent) |
   | CLEAR_FORM | Clears the form; can ask to discard or commit changes |
   | EXIT_FORM | Leaves the form |

   - In plain SQL, the matching statement is **COMMIT**; to undo uncommitted work, **ROLLBACK**.

   </details>

20. **ROLLBACK command is used to undo the changes made by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) DDL commands  
   b) TCL commands  
   c) DML Commands  
   d) Commit command

   answer: c — DML Commands  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) DML Commands.** ROLLBACK undoes uncommitted changes made by DML statements such as INSERT, UPDATE and DELETE.

   **Why it is right:** SQL commands are grouped by job:
   - *DML* (Data Manipulation Language) – INSERT, UPDATE, DELETE, MERGE. They change the **rows** of a table.
   - *DDL* (Data Definition Language) – CREATE, ALTER, DROP, TRUNCATE. They change the **structure** of the database.
   - *TCL* (Transaction Control Language) – COMMIT, ROLLBACK, SAVEPOINT. They control transactions.

   DML changes are held inside the current transaction until COMMIT. ROLLBACK throws them away:

   ```sql
   DELETE FROM employee WHERE dept = 'HR';
   ROLLBACK;   -- the deleted rows come back
   ```

   **Why the other options are wrong:**
   - **a) DDL commands** – in Oracle and MySQL every DDL statement is automatically committed, so ROLLBACK cannot undo it.
   - **b) TCL commands** – ROLLBACK is itself a TCL command; it controls transactions rather than undoing TCL commands.
   - **d) Commit command** – once COMMIT runs, the changes are permanent; ROLLBACK cannot undo a commit.

   **Remember for the exam:**

   | Command | Type | What it does |
   |---|---|---|
   | COMMIT | TCL | Makes the current transaction's changes permanent |
   | ROLLBACK | TCL | Undoes all changes since the last COMMIT |
   | ROLLBACK TO SAVEPOINT s | TCL | Undoes only the changes made after savepoint s |
   | SAVEPOINT s | TCL | Marks a point inside a transaction to roll back to |

   - TCL = Transaction Control Language.
   - DCL = GRANT, REVOKE; DQL = SELECT.
   - **TRUNCATE** is DDL (cannot be rolled back in Oracle); **DELETE** is DML (can be rolled back).

   </details>

21. **Why is set transaction used in an oracle DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) For placing a name on a transaction  
   b) For committing a transaction  
   c) For locking a transaction  
   d) To setup transaction user parameters.

   answer: d — To setup transaction user parameters.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) To setup transaction user parameters.** In Oracle, `SET TRANSACTION` sets the properties of the transaction that is about to run, before it does any work.

   A *transaction* is a group of SQL statements that must succeed or fail together. `SET TRANSACTION` lets you choose how that transaction should behave. It must be the **first statement** of the transaction, and it can appear only once in it.

   ```sql
   SET TRANSACTION READ ONLY NAME 'month_end_report';
   ```

   It can set these things:

   - **READ ONLY / READ WRITE** - whether the transaction may change data.
   - **ISOLATION LEVEL** - `SERIALIZABLE` or `READ COMMITTED`.
   - **USE ROLLBACK SEGMENT** - which rollback (undo) segment it uses.
   - **NAME** - a label for the transaction, shown in the `V$TRANSACTION` view.

   So its job is to set up the transaction's parameters in general.

   **Why the other options are wrong:**

   - **(a)** Naming is only one of its four options, not its main purpose. This is the one tricky option, but (d) is the full answer.
   - **(b)** Committing is done by `COMMIT`, not `SET TRANSACTION`.
   - **(c)** Locks are taken by `LOCK TABLE` or automatically by DML statements, not by `SET TRANSACTION`.

   **Remember for the exam:**

   | Command | What it does |
   |---|---|
   | `SET TRANSACTION` | Sets mode, isolation level, rollback segment or name; must be first |
   | `COMMIT` | Saves the transaction's changes permanently |
   | `ROLLBACK` | Undoes the changes |
   | `SAVEPOINT` | Marks a point you can roll back to |
   | `LOCK TABLE` | Locks a table explicitly |

   </details>

22. **It is a necessary requirement that the transaction is guaranteed to complete or the transaction is never started, so that an inconsistent state would not be visible except during the execution of the transaction. Such a property of transaction is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 154 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

   answer: a — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Atomicity.** Atomicity means a transaction runs completely or not at all, so a half-done (inconsistent) state is never left in the database.

   A *transaction* is a set of operations treated as one unit of work. Think of a bank transfer: take 500 taka from account A, then add 500 taka to account B. If the system crashes after the first step, money would vanish. Atomicity stops this. Either both steps finish (**commit**), or the DBMS undoes the finished step (**rollback**) as if the transaction never started. The in-between state is seen only while the transaction is running, which is exactly what the question describes.

   **Why the other options are wrong:**

   - **(b) Consistency** - a transaction must move the database from one valid state to another (rules and constraints hold). It is about correctness, not all-or-nothing.
   - **(c) Isolation** - transactions running at the same time must not see each other's half-done work.
   - **(d) Durability** - once committed, changes survive crashes.

   **Remember for the exam:**

   | Property | One-line meaning | Handled by |
   |---|---|---|
   | Atomicity | All or nothing | Transaction (recovery) manager, undo log |
   | Consistency | Valid state to valid state | Programmer + integrity constraints |
   | Isolation | No interference between concurrent transactions | Concurrency control (locks) |
   | Durability | Committed data is permanent | Recovery manager, redo log |

   - Key phrases: "all or none" = Atomicity; "persist after failure" = Durability; "concurrent execution" = Isolation.

   </details>

23. **After a transaction completes successfully, the changes it has made to the database persist, even if there are system failures. This property of transaction is known as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

   answer: d — Durability  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Durability.** Durability means that once a transaction is committed, its changes stay in the database even if the system crashes right after.

   When a transaction commits, the DBMS promises that the result is permanent. It keeps this promise by first writing the changes to a *log* on stable storage (disk). If power fails before the data pages are written, the recovery manager reads the log on restart and *redoes* the committed changes. So a successful bank deposit is never "forgotten" because of a crash.

   **Why the other options are wrong:**

   - **(a) Atomicity** - about all-or-nothing execution, not about surviving failure after commit.
   - **(b) Consistency** - about keeping data valid (constraints hold) before and after the transaction.
   - **(c) Isolation** - about concurrent transactions not disturbing each other.

   **Remember for the exam:**

   - **A**tomicity - all or nothing; ensured by undo / rollback.
   - **C**onsistency - valid state to valid state; ensured by constraints and correct programs.
   - **I**solation - concurrent runs give the same result as some serial order; ensured by concurrency control (locking, timestamps).
   - **D**urability - committed data is permanent; ensured by the recovery system (logs, redo, backups).
   - Clue words: "persist", "survive failure", "permanent" -> Durability.

   </details>

24. **A transaction for which all committed changes are permanent is called ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Atomic  
   b. Consistent  
   c. Isolated  
   d. Durable

   answer: d — Durable  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. Durable.** *Durability* means that once a transaction is committed, its changes are permanent and survive any later failure, such as a power cut or system crash.

   A **transaction** is a group of database operations that must be treated as one unit, like moving money from account A to account B. Every reliable transaction follows the four **ACID** properties. For durability, the DBMS writes the committed changes to a log on disk (stable storage). If the system crashes, the *recovery manager* uses this log to redo the committed work, so nothing committed is lost.

   ![ACID properties: A = Atomicity (all or nothing), C = Consistency (valid state), I = Isolation (transactions do not affect each other), D = Durability (permanent after commit)](images/database-acid-properties.webp)
   *Figure: The four ACID properties. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a. Atomic** means "all or nothing": either every operation of the transaction happens or none does. It is about completeness, not permanence.
   - **b. Consistent** means a transaction takes the database from one valid state to another, obeying all rules (for example, total money stays the same).
   - **c. Isolated** means transactions running at the same time do not see each other's unfinished changes.

   **Remember for the exam**

   | Property | Key idea | Ensured by |
   |---|---|---|
   | Atomicity | all or nothing | Transaction manager (undo / rollback) |
   | Consistency | valid state to valid state | Application programmer + constraints |
   | Isolation | no interference | Concurrency control manager (locks) |
   | Durability | committed = permanent | Recovery manager (logs, redo) |

   </details>

25. **Which one is NOT an ACID property?** *[49th Special BCS nipu bhai mcq 361], [49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) Authenticity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Authenticity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Authenticity.** The four ACID properties are Atomicity, Consistency, Isolation and Durability. Authenticity is not one of them.

   ACID is a set of four guarantees that a DBMS gives for every *transaction* (a group of operations that form one unit of work). Together they keep data correct even when many users work at once or the system crashes.

   ![Diagram listing the four ACID properties: Atomicity all-or-nothing, Consistency valid state, Isolation no interference, Durability permanent after commit](images/database-acid-properties.webp)
   *Figure: The four ACID properties of a transaction. Source: GeeksforGeeks.*

   - **Atomicity** - the whole transaction happens, or none of it does.
   - **Consistency** - the database moves from one valid state to another valid state.
   - **Isolation** - transactions running at the same time do not disturb each other.
   - **Durability** - once committed, the changes are saved permanently, even after a crash.

   **Why the other options are wrong:**

   - **(b) Consistency**, **(c) Isolation** and **(d) Durability** are the C, I and D of ACID, so they *are* ACID properties.
   - **Authenticity** means proving who a user is. It belongs to security (the CIA / authentication topic), not to transactions.

   **Remember for the exam:**

   - ACID = **A**tomicity, **C**onsistency, **I**solation, **D**urability.
   - Atomicity -> recovery (undo); Isolation -> concurrency control; Durability -> recovery (redo, logs); Consistency -> integrity constraints.
   - NoSQL systems often follow **BASE** (Basically Available, Soft state, Eventually consistent) instead of strict ACID.
   - Do not confuse ACID with the security triad **CIA** (Confidentiality, Integrity, Availability).

   </details>

26. **Which command can we use to save all transactions?** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) save point  
   (b) commit  
   (c) save  
   (d) rollback

   answer: b — commit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) commit.** `COMMIT` permanently saves all the changes made by the current transaction.

   Changes made by `INSERT`, `UPDATE` or `DELETE` are temporary at first. Only the current session can see them, and they can still be undone. When you run `COMMIT`, the DBMS makes them permanent and visible to every user, and the transaction ends.

   ```sql
   UPDATE account SET balance = balance - 500 WHERE id = 1;
   UPDATE account SET balance = balance + 500 WHERE id = 2;
   COMMIT;
   ```

   **Why the other options are wrong:**

   - **(a) save point** - `SAVEPOINT` only marks a point inside a transaction so that you can roll back part of it. It does not save anything permanently.
   - **(c) save** - there is no standard SQL `SAVE` command for transactions.
   - **(d) rollback** - `ROLLBACK` does the opposite: it cancels the changes.

   **Remember for the exam:**

   | TCL command | Job |
   |---|---|
   | `COMMIT` | Make changes permanent |
   | `ROLLBACK` | Undo changes since the last commit |
   | `SAVEPOINT name` | Mark a point inside a transaction |
   | `ROLLBACK TO name` | Undo only up to that savepoint |
   | `SET TRANSACTION` | Set the transaction's properties |

   - These are **TCL** (Transaction Control Language) commands.
   - In Oracle, a **DDL** command (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) does an automatic (implicit) commit.

   </details>

27. **"Either all of its operations are executed or none." – this refers to:** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

   answer: c — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Atomicity.** "Either all of its operations are executed or none" is the textbook definition of atomicity.

   The word *atomic* means "cannot be split". A transaction is treated as one single unit. If any step fails, the DBMS uses its log to undo the steps that already ran (*rollback*). If every step succeeds, the changes are saved (*commit*). There is no third outcome where only part of the work remains.

   Example: in an online purchase, "reduce stock" and "create order" must both happen. If the order step fails, the stock change is undone too.

   **Why the other options are wrong:**

   - **(a) Consistency** - the database must obey all its rules before and after the transaction.
   - **(b) Isolation** - concurrent transactions must not see each other's unfinished work.
   - **(d) Durability** - committed changes must survive crashes.

   **Remember for the exam:**

   | Clue in the question | Property |
   |---|---|
   | "all or none", "never partially" | Atomicity |
   | "valid state", "integrity rules hold" | Consistency |
   | "concurrent", "as if run one by one" | Isolation |
   | "persist", "survive system failure" | Durability |

   - Atomicity and Durability are ensured by the **recovery manager**; Isolation by the **concurrency-control manager**.

   </details>

## Keys in DBMS (21)

1. **A column that refers to the primary key of another table is called a-** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Candidate key  
   (b) Foreign key  
   (c) Super key  
   (d) Composite key

   answer: b — Foreign key  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Foreign key.** A foreign key is a column (or set of columns) in one table that refers to the primary key of another table.

   A foreign key creates a link between two tables. The table that holds the primary key is the *parent* (referenced) table. The table that holds the foreign key is the *child* (referencing) table. Every foreign key value must either match an existing primary key value in the parent table or be NULL. This rule is called *referential integrity*.

   ![Two tables: department_info with primary key dept_ID, and employee_info whose dept_id column is a foreign key referring to it](images/database-foreign-key-example.webp)
   *Figure: dept_id in employee_info is a foreign key that refers to the primary key dept_ID of department_info. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **(a) Candidate key** - any minimal set of columns that can uniquely identify a row *in its own table*.
   - **(c) Super key** - any set of columns that uniquely identifies a row (it may have extra columns).
   - **(d) Composite key** - a key made of two or more columns.

   **Remember for the exam:**

   - A foreign key **can** have duplicate values and **can** be NULL (unless declared NOT NULL).
   - A table can have many foreign keys but only one primary key.
   - A foreign key can refer to its own table (self-reference), e.g. `manager_id -> employee.emp_id`.
   - `ON DELETE CASCADE` deletes child rows when the parent row is deleted.

   </details>

2. **Which one is used to uniquely identify a record in a database table?** *[Senior Officer (IT) 2026 nipu bhai mcq 332], [Senior Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Foreign Key  
   (b) Primary Key  
   (c) Candidate Key  
   (d) Composite Key

   answer: b — Primary Key  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Primary Key.** A primary key is the column (or set of columns) chosen to uniquely identify every record in a table.

   A primary key has two rules: its values must be **unique**, and it can **never be NULL**. Because of this, no two rows can have the same primary key, so each record can be found exactly. For example, `student_id` in a `Student` table is a good primary key, while `name` is not, because two students may share a name.

   **Why the other options are wrong:**

   - **(a) Foreign Key** - links to another table's primary key. Its values can repeat, so it does not identify a record in its own table.
   - **(c) Candidate Key** - also unique, but it is only a *candidate*. The one actually used to identify records is the primary key.
   - **(d) Composite Key** - just means a key made of more than one column; it describes the shape of a key, not its role.

   **Remember for the exam:**

   | Key | Unique? | NULL allowed? | How many per table |
   |---|---|---|---|
   | Primary key | Yes | No | Exactly one |
   | Candidate key | Yes | No | One or more |
   | Unique key | Yes | Yes (usually) | Many |
   | Foreign key | No | Yes | Many |

   - Primary key = **unique + NOT NULL**. Most DBMSs build an index on it automatically.

   </details>

3. **In a relational, A database, which of the following represents a foreign key?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880], [nipu bhai mcq 373], [nipu bhai mcq clouditorg exam]*  
   (a) A field that uniquely identifies a record within its own table.  
   (b) A field that links one table to another by referencing the primary key of the other table.  
   (c) A field that stores calculated results of expressions.  
   (d) A field that stores non-key attributes.

   answer: b — A field that links one table to another by referencing the primary key of the other table.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) A field that links one table to another by referencing the primary key of the other table.** That is exactly what a foreign key is.

   In a relational database, data is split into several tables. A foreign key is how one table points to a row in another table. For example, an `Orders` table has a `customer_id` column that refers to `Customers.customer_id`. The DBMS checks that every `customer_id` in `Orders` really exists in `Customers` (or is NULL). This check is called *referential integrity*.

   ```sql
   CREATE TABLE Orders (
     order_id    INT PRIMARY KEY,
     customer_id INT REFERENCES Customers(customer_id)
   );
   ```

   **Why the other options are wrong:**

   - **(a)** A field that uniquely identifies a record in its own table is a **primary key**, not a foreign key.
   - **(c)** A field that stores calculated results is a **derived / computed attribute**.
   - **(d)** A field that stores non-key data is a **non-key (non-prime) attribute**.

   **Remember for the exam:**

   - Foreign key lives in the **child** (referencing) table; the primary key it points to is in the **parent** (referenced) table.
   - Foreign key values may repeat and may be NULL.
   - It is the tool used to represent one-to-many and many-to-many relationships.
   - Referential actions: `ON DELETE CASCADE`, `ON DELETE SET NULL`, `ON UPDATE CASCADE`.

   </details>

4. **Which of the following is a database key used to link one table to another?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) Primary key  
   (b) Candidate key  
   (c) Foreign key  
   (d) Composite key

   answer: c — Foreign key  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Foreign key.** A foreign key links one table to another by holding values of the other table's primary key.

   Relational databases keep related data in separate tables to avoid repetition. To connect them, the child table stores a copy of the parent's key value. For example, `Employee.dept_id` stores a value from `Department.dept_id`. With this link, a `JOIN` can bring the employee and department data back together.

   **Why the other options are wrong:**

   - **(a) Primary key** - identifies each row *within its own table*. It is the target of a link, not the link itself.
   - **(b) Candidate key** - any column set that could serve as the primary key; it does not refer to another table.
   - **(d) Composite key** - a key made from two or more columns; it says nothing about linking.

   **Remember for the exam:**

   - Primary key = "who am I" (identity inside the table).
   - Foreign key = "who do I belong to" (link to another table).
   - Referential integrity: a foreign key value must match a parent primary key value or be NULL.
   - In a one-to-many relationship, the foreign key goes on the **many** side.
   - A many-to-many relationship needs a third (junction) table holding two foreign keys.

   </details>

5. **In a hospital, a patient file stores name, disease, date of admission, room number, bed number, as information. Which should be the primary key in this case?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Name  
   (b) Date of admission  
   (c) Disease  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) None of the above.** None of the given fields is guaranteed to be different for every patient, so none can be the primary key.

   A *primary key* must be **unique** for every row and must **never be NULL**. Check each choice:

   - **(a) Name** - two patients can have the same name, e.g. two "Rahim Uddin".
   - **(b) Date of admission** - many patients are admitted on the same day.
   - **(c) Disease** - many patients can have the same disease.

   Room number and bed number fail too: a bed is reused by a new patient after the old one leaves. So the right design is to add a new attribute such as `patient_id` (a *surrogate key*), which the hospital gives to each patient and which never repeats.

   **Remember for the exam:**

   - A good primary key is **unique**, **not NULL**, **stable** (does not change) and preferably **small**.
   - **Natural key** - a real-world value that is unique, e.g. NID number.
   - **Surrogate key** - an artificial value such as an auto-increment ID, used when no natural key is safe.
   - A **composite key** (two or more columns together) can also be a primary key if the combination is always unique.
   - Names, dates and categories (like disease) are almost never safe primary keys.

   </details>

6. **Which key is known as the minimal super key?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Primary key  
   (b) Secondary key  
   (c) Foreign key  
   (d) Candidate key

   answer: d — Candidate key  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Candidate key.** A candidate key is a *minimal* super key: it identifies each row uniquely, and if you remove any attribute from it, it no longer does.

   A *super key* is any set of attributes that uniquely identifies a row. It may contain extra, unnecessary attributes. Example: in `Student(roll, name, phone)`, the sets `{roll}`, `{roll, name}` and `{roll, name, phone}` are all super keys. Only `{roll}` is minimal, because nothing can be removed from it. So `{roll}` is a candidate key. If `phone` is also unique, `{phone}` is another candidate key.

   ![Nested ovals: Super Key outermost, Candidate Key inside it, Primary Key innermost](images/database-super-candidate-primary-key.jpg)
   *Figure: Every primary key is a candidate key, and every candidate key is a super key. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **(a) Primary key** - it is one candidate key that the designer picks. It is minimal too, but the name for "minimal super key" is candidate key.
   - **(b) Secondary key** - a non-unique attribute used for searching, e.g. `city`.
   - **(c) Foreign key** - refers to another table's key; it need not be unique.

   **Remember for the exam:**

   - Super key ⊇ Candidate key ⊇ Primary key.
   - Candidate keys **not** chosen as primary are called **alternate keys**.
   - Attributes that belong to any candidate key are **prime attributes**.
   - A relation with n attributes has at most $2^n - 1$ super keys.

   </details>

7. **Which of the following is a primary key property in DBMS? [ DBMS-এ প্রাইমারি কী (Primary Key)-এর বৈশিষ্ট্য কী? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 350]]*  
   (a) Can have duplicate values  
   (b) Can be NULL  
   (c) Must be unique  
   (d) Can store multiple values

   answer: c — Must be unique  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Must be unique.** A primary key identifies each row of a table, so no two rows can have the same primary key value.

   **Why it is right**

   A *primary key* is the column (or set of columns) chosen to identify every row of a table on its own. For example, `student_id` in a `Student` table. To do this job it must follow two rules:

   - **Unique** — no two rows can share the same value.
   - **NOT NULL** — every row must have a value; an empty key cannot identify anything.

   The DBMS enforces both rules automatically. If you try to insert a duplicate or NULL key, the insert is rejected. This rule is called *entity integrity*.

   ![Diagram showing that every candidate key is a super key and the primary key is the one candidate key chosen](images/database-super-candidate-primary-key.jpg)
   *Figure: Super key, candidate key and primary key. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Can have duplicate values — duplicates would make two rows look the same, so this breaks the key's job.
   - (b) Can be NULL — a primary key column is always NOT NULL.
   - (d) Can store multiple values — a key cell must hold one atomic value (1NF).

   **Remember for the exam**

   | Key | Unique? | NULL allowed? | How many per table |
   |---|---|---|---|
   | Primary key | yes | no | only one |
   | Candidate key | yes | no | one or more |
   | Unique key | yes | yes (usually one NULL) | many |
   | Foreign key | no | yes | many |

   - A primary key made of two or more columns is a *composite key*.
   - A *super key* is any set of columns that identifies a row; a minimal super key is a *candidate key*.
   - A foreign key in one table refers to the primary key of another table.

   </details>

8. **The key selected from the sets of candidate keys by database design is called ______ key:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) Candidate  
   (খ) Primary  
   (গ) Super  
   (ঘ) Foreign

   answer: খ — Primary  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Primary.** The candidate key that the database designer picks to identify rows is called the primary key.

   A table may have several *candidate keys*. Each one is a minimal set of attributes that uniquely identifies a row. For example, in `Employee(emp_id, nid, email, name)`, the columns `emp_id`, `nid` and `email` are all unique, so all three are candidate keys. The designer chooses one of them, usually the shortest and most stable, such as `emp_id`. That chosen key is the **primary key**. The others become **alternate keys**.

   **Why the other options are wrong:**

   - **(ক) Candidate** - this is the whole group the choice is made *from*, not the chosen one.
   - **(গ) Super** - any set that identifies rows uniquely, even with extra attributes; it is not "selected" by the designer.
   - **(ঘ) Foreign** - a column that refers to the primary key of another table.

   **Remember for the exam:**

   | Key | Definition |
   |---|---|
   | Super key | Any attribute set that identifies a row uniquely |
   | Candidate key | Minimal super key |
   | Primary key | The candidate key chosen by the designer |
   | Alternate key | Candidate keys not chosen as primary |
   | Composite key | A key with two or more attributes |
   | Foreign key | Refers to the primary key of another table |

   - Only one primary key per table; it is unique and NOT NULL.

   </details>

9. **Which of the following types of table constraints prevents the entry of duplicate rows?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 58 (ET: N/A)]*  
   (ক) Foreign keys  
   (খ) Primary keys  
   (গ) Unique keys  
   (ঘ) Candidate keys

   answer: খ — Primary keys  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Primary keys.** A primary key constraint makes every row's key value unique and not NULL, so two identical rows can never be stored.

   A *duplicate row* is a row that is the same as another row in every column. If a table has a primary key, each row must have a different key value. Since two rows already differ in the key, they can never be full duplicates. The primary key also forbids NULL, so there is no loophole.

   **Why the other options are wrong:**

   - **(গ) Unique keys** - a UNIQUE constraint also stops repeated values in its column, which is why this is a tempting choice. But it usually allows NULL. Two rows with NULL in the unique column and the same values elsewhere can both be stored. So it does not fully guarantee "no duplicate rows". Standard answer keys for this question give primary key.
   - **(ক) Foreign keys** - foreign key values are allowed to repeat; they only check that a value exists in the parent table.
   - **(ঘ) Candidate keys** - a design idea (a possible key), not a table constraint you declare in SQL. The one you declare is the primary key.

   **Remember for the exam:**

   | Constraint | Stops duplicates? | NULL allowed? | Per table |
   |---|---|---|---|
   | `PRIMARY KEY` | Yes | No | One |
   | `UNIQUE` | Yes (in its column) | Yes | Many |
   | `FOREIGN KEY` | No | Yes | Many |
   | `NOT NULL` | No | No | Many |
   | `CHECK` | No | - | Many |

   - Primary key = UNIQUE + NOT NULL. Entity integrity rule: the primary key can never be NULL.

   </details>

10. **Referential integrity in a DBMS is a form of-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Foreign key  
   b) Primary key  
   c) Assertion  
   d) Referential constraint

   answer: d — Referential constraint  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Referential constraint.** Referential integrity is a kind of integrity *constraint* - the rule that every foreign key value must match an existing primary key value in the referenced table, or be NULL.

   An *integrity constraint* is a rule the DBMS enforces to keep data correct. Referential integrity is the rule between two tables. Suppose `Employee.dept_id` refers to `Department.dept_id`. Then you cannot insert an employee with `dept_id = 99` if department 99 does not exist. You also cannot delete a department that still has employees, unless an action such as `ON DELETE CASCADE` is defined. This rule is also called a *referential integrity constraint* or *foreign key constraint*.

   **Why the other options are wrong:**

   - **(a) Foreign key** - the foreign key is the *tool* (the column) that the constraint is declared on, not the kind of rule itself.
   - **(b) Primary key** - the primary key enforces *entity integrity* (unique, not NULL), a different rule.
   - **(c) Assertion** - an assertion is a general SQL rule (`CREATE ASSERTION`) that can check any condition across tables. It is not the specific form of referential integrity.

   **Remember for the exam:**

   | Integrity rule | Enforced by | Meaning |
   |---|---|---|
   | Domain constraint | Data type, `CHECK` | Values come from the allowed set |
   | Entity integrity | Primary key | Primary key is unique and never NULL |
   | Referential integrity | Foreign key | Foreign key matches a parent key or is NULL |
   | Key constraint | `UNIQUE`, primary key | No two rows share a key value |

   - Actions on violation: `CASCADE`, `SET NULL`, `SET DEFAULT`, `RESTRICT` / `NO ACTION`.

   </details>

11. **Needing to assess the validity of assumed referential integrity constraints on foreign keys is a(n) _________ of normalization.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) advantage  
   b) disadvantage  
   c) either an advantage or disadvantage  
   d) neither an advantage nor disadvantage

   answer: b — disadvantage  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) disadvantage.** Normalization splits data into more tables joined by foreign keys, and every one of those foreign-key links has to be checked and enforced, which is extra work.

   *Normalization* is the process of breaking a large table into smaller, well-structured tables to remove repeated data and update anomalies. Each split creates a new relationship, and each relationship is held together by a *foreign key* with a *referential integrity constraint* (a foreign key value must exist in the parent table). The designer must check that each of these assumed constraints is really valid for the data, and the DBMS must check them on every insert, update and delete. This added effort is a cost, so it is counted on the **disadvantage** side.

   **Why the other options are wrong:**

   - **(a) advantage** - checking more constraints does not improve the design; it is effort the design creates.
   - **(c) either** and **(d) neither** - the effect is clearly a cost, so it is not neutral and not both.

   **Remember for the exam:**

   | Normalization advantages | Normalization disadvantages |
   |---|---|
   | Removes insert, update and delete anomalies | More tables, so more joins |
   | Less duplicated data, saves space | More complicated SQL queries |
   | Better data consistency | Slower reads because of joins |
   | Cleaner, flexible design | More foreign-key constraints to define and check |

   - **Denormalization** reverses this trade-off: faster reads and simpler queries, but more duplication and anomalies.

   </details>

12. **The maximum number of super keys for the relation schema R (E, F, G, H) with E as the key is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) 5  
   b) 6  
   c) 7  
   d) 8

   answer: d — 8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 8.** Every super key must contain E, and each of the other three attributes F, G, H can be either present or absent, giving $2^3 = 8$ super keys.

   A *super key* is any set of attributes that uniquely identifies a row. If E alone is a key, then adding any other attributes to E still gives a set that identifies rows uniquely. So every set that contains E is a super key, and no set without E is (since E is the only key).

   Step 1: Fix E inside the set.
   Step 2: For F, G and H, choose "in" or "out" - 2 choices each.
   Step 3: Total = $2 \times 2 \times 2 = 8$.

   The 8 super keys are: {E}, {E,F}, {E,G}, {E,H}, {E,F,G}, {E,F,H}, {E,G,H}, {E,F,G,H}.

   **Why the other options are wrong:**

   - **(a) 5**, **(b) 6**, **(c) 7** - these miss some combinations. 7 would wrongly leave out {E} itself, which is also a super key.

   **Remember for the exam:**

   - With n attributes and **one** single-attribute candidate key: super keys = $2^{n-1}$.
   - With n attributes and two single-attribute keys A and B: super keys = $2^{n-1} + 2^{n-1} - 2^{n-2}$ (inclusion-exclusion).
   - With a composite key {A, B}: super keys = $2^{n-2}$.
   - Maximum possible super keys for n attributes = $2^n - 1$ (every non-empty subset).
   - Candidate key = minimal super key; here only {E}.

   </details>

13. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Network Engineer 2019, BPSC Assistant Programmer 2020 nipu bhai mcq 332]*  
   (a) Primary Key  
   (b) Foreign Key  
   (c) Entity  
   (d) Relation

   answer: a — Primary Key  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Primary Key.** A primary key makes sure every row in a table is unique, because its value can never repeat and can never be NULL.

   The question asks which item ensures *uniqueness* in a database table. A *primary key* is the column (or columns) chosen to identify each row. The DBMS rejects any insert or update that would give two rows the same primary key value. For example, two students can never share the same `student_id`.

   **Why the other options are wrong:**

   - **(b) Foreign Key** - points to the primary key of another table. Its values can repeat (many employees in one department), so it does not ensure uniqueness.
   - **(c) Entity** - a real-world thing (like Student) that a table represents. It is not a constraint.
   - **(d) Relation** - just the formal name for a table.

   **Remember for the exam:**

   - Primary key = UNIQUE + NOT NULL; only one per table.
   - `UNIQUE` constraint also ensures uniqueness but allows NULL and can be used many times in a table.
   - Foreign key = link between tables; may repeat; may be NULL.
   - Entity integrity: no part of the primary key may be NULL.
   - Relation = table, tuple = row, attribute = column.

   </details>

14. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) Primary Key  
   B) Foreign Key  
   C) Entity  
   D) Relation

   answer: A — Primary Key  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Primary Key.** A *primary key* is the column (or set of columns) whose value must be **unique** and **not NULL** in every row, so it guarantees that each row in the table can be told apart.

   When a column is declared as the primary key, the database refuses any `INSERT` or `UPDATE` that would repeat an existing key value or leave it empty. That is how uniqueness of rows (called *entity integrity*) is enforced.

   ```sql
   CREATE TABLE student (
     roll_no INT PRIMARY KEY,   -- unique and NOT NULL
     name    VARCHAR(50)
   );
   ```

   **Why the other options are wrong**

   - **B) Foreign Key** links a column to the primary key of another table (*referential integrity*). It can repeat and can be NULL, so it does not ensure uniqueness.
   - **C) Entity** is a real-world thing (a student, a book) that a table describes, not a rule.
   - **D) Relation** is the formal name of a table itself, not a uniqueness rule.

   **Remember for the exam**

   - Primary key: unique + NOT NULL; only **one** per table (it may span several columns = composite key).
   - `UNIQUE` constraint: unique but allows NULL (in most DBMSs); a table can have many.
   - Candidate key: any minimal set of columns that could be the primary key.
   - Foreign key: duplicates and NULLs allowed; enforces referential integrity.
   - Primary key enforces *entity integrity*.

   </details>

15. **A primary key must also be——** *[Combined Bank (IT/ICT) 2018 nipu bhai mcq 366]*  
   (a) Foreign key  
   (b) Unique  
   (c) Identical  
   (d) Case sensitive

   answer: b — Unique  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Unique.** A primary key must be unique (and also not NULL), because its whole job is to tell one row apart from every other row.

   If two rows had the same primary key value, the DBMS could not tell which row you mean. So a primary key constraint is really two rules together: **UNIQUE** and **NOT NULL**.

   **Why the other options are wrong:**

   - **(a) Foreign key** - a primary key does not have to refer to another table. (A column can be both, as in a one-to-one link, but it is not required.)
   - **(c) Identical** - the opposite of what we need; identical values would break uniqueness.
   - **(d) Case sensitive** - case sensitivity depends on the data type and collation settings, not on being a primary key.

   **Remember for the exam:**

   - Primary key properties: unique, not NULL, one per table, should rarely change.
   - It may be one column (simple key) or several columns (composite key).
   - Every primary key is a candidate key; every candidate key is a super key.
   - Most DBMSs automatically create an index on the primary key.

   </details>

16. **For every relationship, how many possible sets of minimum cardinalities are there?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   A) Two  
   B) Three  
   C) Four  
   D) Six

   answer: C — Four  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Four.** Each side of a relationship has a minimum cardinality of either 0 (optional) or 1 (mandatory), so there are 2 × 2 = 4 possible pairs.

   *Minimum cardinality* is the smallest number of entities on one side that must take part in the relationship. It answers: "Must every instance take part?" If yes, the minimum is 1 (**mandatory**). If no, it is 0 (**optional**). A binary relationship has two sides, and each side has its own minimum. That gives four sets:

   | Side A | Side B | Name |
   |---|---|---|
   | 1 | 1 | Mandatory - Mandatory |
   | 1 | 0 | Mandatory - Optional |
   | 0 | 1 | Optional - Mandatory |
   | 0 | 0 | Optional - Optional |

   Example: "every employee must belong to a department, but a department may have no employee" is mandatory-optional.

   **Why the other options are wrong:**

   - **A) Two** - counts only one side (0 or 1).
   - **B) Three** - forgets that mandatory-optional and optional-mandatory are different.
   - **D) Six** - mixes in *maximum* cardinality; minimum alone gives only four.

   **Remember for the exam:**

   - **Maximum cardinality** gives the relationship type: 1:1, 1:N, M:N.
   - **Minimum cardinality** gives participation: 0 = optional (partial), 1 = mandatory (total).
   - In Chen notation, total participation is drawn with a **double line**.
   - In crow's foot notation, a circle (O) means optional, a bar (|) means mandatory.

   </details>

17. **The subset of super key is a candidate key under what condition?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [nipu bhai mcq 367], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) No proper subset is a super key  
   B) All subsets are super keys  
   C) Subset is a super key  
   D) Each subset is a super key

   answer: A — No proper subset is a super key  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) No proper subset is a super key.** A super key is a candidate key only when it is *minimal* - that is, none of its proper subsets can still identify rows uniquely.

   A *super key* is any set of attributes that uniquely identifies each row. A *proper subset* of a set is a smaller part of it (not the whole set). If you can drop an attribute and the remaining set still identifies rows, the original set had an extra attribute, so it is not minimal. A candidate key has no extra attributes.

   Example in `Student(roll, name, dept)` where `roll` is unique:

   - `{roll, name}` is a super key, but its subset `{roll}` is also a super key, so `{roll, name}` is **not** a candidate key.
   - `{roll}` has no proper subset (other than the empty set) that is a super key, so it **is** a candidate key.

   **Why the other options are wrong:**

   - **B) All subsets are super keys** - impossible; the empty set and many small subsets cannot identify rows.
   - **C) Subset is a super key** - if a smaller subset is already a super key, the set is *not* minimal. This is the opposite condition.
   - **D) Each subset is a super key** - same mistake as B.

   **Remember for the exam:**

   - Candidate key = minimal super key.
   - Primary key = the chosen candidate key; alternate keys = the rest.
   - Prime attribute = an attribute that is part of some candidate key.
   - To test a candidate key with FDs: its closure must contain all attributes, and no proper subset's closure should.

   </details>

18. **A primary key must also be-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Foreign key  
   B) Unique  
   C) Identical  
   D) Case sensitive

   answer: B — Unique  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Unique.** A primary key value must be unique for every row, and it also cannot be NULL.

   A *primary key* is the attribute (or set of attributes) used to identify each row of a table. For it to do this job, no two rows may share the same value. That is why the DBMS rejects a duplicate primary key value with an error. Because a NULL is "unknown", the primary key is also NOT NULL.

   **Why the other options are wrong:**

   - **A) Foreign key** - a primary key does not need to refer to another table.
   - **C) Identical** - identical values would mean duplicates, the opposite of a key.
   - **D) Case sensitive** - case sensitivity comes from the column's collation (character comparison rules), not from the primary key rule.

   **Remember for the exam:**

   | Rule | Primary key | Unique key |
   |---|---|---|
   | Duplicates allowed | No | No |
   | NULL allowed | No | Yes (usually) |
   | Number per table | One | Many |
   | Default index (most DBMSs) | Clustered (e.g. SQL Server) | Non-clustered |

   - Entity integrity rule: primary key attributes cannot be NULL.

   </details>

19. **Which of the following is a group of one or more attributes that uniquely identifies a row?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 366], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   A) Key  
   B) Determinant  
   C) Tuple  
   D) Relation

   answer: A — Key  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Key.** A key is a group of one or more attributes (columns) whose values uniquely identify a row.

   In the relational model, we need a way to pick out one exact row. A *key* is a column, or a set of columns, that does this. For example, `roll_no` identifies a student, and `{course_id, section}` together may identify a class. Super key, candidate key and primary key are all special kinds of key.

   **Why the other options are wrong:**

   - **B) Determinant** - in a functional dependency `A -> B`, A is the determinant. It decides the value of B but does not have to identify a whole row uniquely.
   - **C) Tuple** - a tuple is the row itself, not the attributes that identify it.
   - **D) Relation** - a relation is the whole table.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Relation | Table |
   | Tuple | Row |
   | Attribute | Column |
   | Domain | Set of allowed values for an attribute |
   | Degree | Number of attributes (columns) |
   | Cardinality | Number of tuples (rows) |
   | Key | Attribute(s) that identify a row uniquely |
   | Determinant | Left side of a functional dependency |

   - Every candidate key is a determinant, but not every determinant is a key (that gap is what BCNF fixes).

   </details>

20. **The primary key is selected from the ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Candidate keys  
   b. Composite keys  
   c. Determinants  
   d. Foreign keys

   answer: a — Candidate keys  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. Candidate keys.** The database designer looks at all the candidate keys of a table and picks one of them to be the primary key.

   A **super key** is any set of columns that can uniquely identify a row, even if it has extra columns. A **candidate key** is a *minimal* super key: remove any column from it and it can no longer identify rows uniquely. A table may have several candidate keys. For example, a STUDENT table may have both `roll_no` and `nid_no` as candidate keys. The designer chooses one (say `roll_no`) as the **primary key**; the ones not chosen are called **alternate keys**.

   ![Nested ovals showing that every primary key is a candidate key and every candidate key is a super key](images/database-super-candidate-primary-key.jpg)
   *Figure: Every primary key is a candidate key, and every candidate key is a super key. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **b. Composite keys** are keys made of two or more columns. A primary key *may* be composite, but it is chosen from the candidate keys, not from composite keys as a group.
   - **c. Determinants** are the left-hand side of a functional dependency (in X → Y, X is the determinant). This is a normalization term.
   - **d. Foreign keys** refer to the primary key of another table; they can repeat and be NULL, so they cannot be the primary key source.

   **Remember for the exam**

   - Primary key ⊆ Candidate keys ⊆ Super keys.
   - Alternate key = candidate key − primary key.
   - Every table has at least one candidate key; only one primary key.
   - Primary key: unique + NOT NULL.
   - With *n* attributes, the maximum number of super keys is $2^n - 1$.

   </details>

21. **A primary key:** *[49th Special BCS nipu bhai mcq 365], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) Can have NULL  
   (b) Uniquely identifies each row  
   (c) must be a foreign key  
   (d) Can have duplicates

   answer: b — Uniquely identifies each row  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Uniquely identifies each row.** That is the purpose of a primary key.

   A *primary key* is a column, or a set of columns, chosen so that each row in a table has a different value. It is like a National ID number: one number points to exactly one person. To do this job, the primary key follows two rules: its values must be **unique**, and they can **never be NULL** (empty or unknown).

   **Why the other options are wrong:**

   - **(a) Can have NULL** - false. NULL means "unknown", and an unknown value cannot identify a row. This is the *entity integrity* rule.
   - **(c) must be a foreign key** - false. A primary key does not have to refer to any other table.
   - **(d) Can have duplicates** - false. Duplicates would make two rows look the same, which defeats the purpose.

   **Remember for the exam:**

   - Primary key = **UNIQUE + NOT NULL**.
   - Only **one** primary key per table, but it may contain several columns (composite primary key).
   - It is chosen from the **candidate keys**; the rest are **alternate keys**.
   - Other tables refer to it through **foreign keys**.
   - Unlike a primary key, a `UNIQUE` column usually allows NULL.

   </details>

## ER Diagram & Data Modeling (15)

1. **In an ER diagram, a rectangle represents:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 335], [Combined Bank Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Relationship  
   (b) Attribute  
   (c) Entity  
   (d) Primary Key

   answer: c — Entity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Entity.** In an ER (Entity-Relationship) diagram, a rectangle stands for an entity set.

   An *entity* is a real-world thing about which we store data, such as Student, Employee or Course. An ER diagram uses a small set of shapes so that anyone can read the design: rectangles for entities, ellipses for attributes and diamonds for relationships. Lines connect them.

   ![Table of ER diagram symbols: rectangle for entity, ellipse for attribute, diamond for relationship, line for links, double ellipse for multivalued attribute, double rectangle for weak entity](images/database-er-diagram-symbols.webp)
   *Figure: Common ER diagram symbols. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **(a) Relationship** - drawn as a **diamond**.
   - **(b) Attribute** - drawn as an **ellipse (oval)**.
   - **(d) Primary Key** - drawn as an ellipse with the attribute name **underlined**.

   **Remember for the exam:**

   | Shape | Meaning |
   |---|---|
   | Rectangle | Strong entity |
   | Double rectangle | Weak entity |
   | Diamond | Relationship |
   | Double diamond | Identifying relationship (for a weak entity) |
   | Ellipse | Attribute |
   | Underlined name in ellipse | Key attribute |
   | Double ellipse | Multivalued attribute |
   | Dashed ellipse | Derived attribute |
   | Double line | Total participation |

   - The ER model was proposed by **Peter Chen** in 1976.

   </details>

2. **Let E1 and E2 be two entities in an E/R diagram with simple single-valued attributes. R1 and R2 are two relationships between E1 and E2, where R1 is one-to-many and R2 is many-to-many. R1 and R2 do not have any attributes of their own. What is the minimum number of tables required to represent this situation in the relational model?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) 2  
   b) 3  
   c) 4  
   d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3.** E1 and E2 each need a table, the one-to-many R1 needs no table of its own, and the many-to-many R2 needs its own table: 2 + 0 + 1 = 3.

   This is a known GATE question on converting an ER diagram to tables. The rules are:

   Step 1: Every strong entity gets its own table. So E1 and E2 give **2 tables**.
   Step 2: A **one-to-many** relationship needs no separate table. Put the primary key of the "one" side as a foreign key in the table of the "many" side. So R1 adds **0 tables**.
   Step 3: A **many-to-many** relationship cannot be stored as a single foreign key, because each row on either side can link to many rows on the other side. It needs its own *junction* table, holding the primary keys of both E1 and E2. So R2 adds **1 table**.

   Total = 3. Since the attributes are simple and single-valued, no extra tables are needed for multivalued attributes.

   ![Student and Compulsory Courses entities joined by a many-to-many enrolls relationship, n on one side and m on the other](images/database-er-many-to-many-student-course.webp)
   *Figure: A many-to-many relationship like this needs its own table, e.g. Enrolls(S-id, C-id). Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **(a) 2** - forgets that the M:N relationship needs a separate table.
   - **(c) 4** and **(d) 5** - wrongly give the 1:N relationship (or something else) its own table; that is not the *minimum*.

   **Remember for the exam:**

   | ER element | Minimum tables |
   |---|---|
   | Strong entity | 1 each |
   | 1:1 relationship | 0 (foreign key on either side; total participation may merge both) |
   | 1:N relationship | 0 (foreign key on the N side) |
   | M:N relationship | 1 (junction table) |
   | Multivalued attribute | 1 extra table |
   | Weak entity | 1 (includes owner's key) |

   </details>

3. **Which of the following is an appropriate description of the mapping between the relational model and relational database as its implementations?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) A domain is mapped to a character type or a character string type.  
   b) A relation is mapped to a table  
   c) Attributes and columns are ordered from left to right  
   d) Neither tuples nor rows have duplicates

   answer: b — A relation is mapped to a table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) A relation is mapped to a table.** When the relational model is implemented in a real database system, each relation is stored as a table.

   The *relational model* is the theory; a *relational database* (MySQL, Oracle and so on) is its implementation. The mapping is: relation -> table, tuple -> row, attribute -> column, domain -> data type of a column.

   **Why the other options are wrong:**

   - **(a)** A domain is the set of allowed values for an attribute. It can map to *any* data type (integer, date, decimal, string), not only to character types.
   - **(c)** In the theory, attributes have **no order**, and neither do tuples. A table shows columns left to right only for display, but the model does not depend on that order.
   - **(d)** In the theory, a relation is a *set*, so tuples have no duplicates. But a real SQL table **can** hold duplicate rows if it has no primary key or unique constraint. So "neither tuples nor rows have duplicates" is false for rows.

   **Remember for the exam:**

   | Relational model | SQL implementation |
   |---|---|
   | Relation | Table |
   | Tuple | Row |
   | Attribute | Column |
   | Domain | Data type (plus constraints) |
   | Degree | Number of columns |
   | Cardinality | Number of rows |

   - Properties of a relation: no duplicate tuples, tuples unordered, attributes unordered, every value atomic (1NF).
   - SQL tables relax two of these: rows may repeat, and `SELECT DISTINCT` is needed to remove repeats.

   </details>

4. **What is the min and max number of tables required to convert an ER diagram with 2 entities and 1 relationship between them with partial participation constraints of both entities?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) Min 1 and max 2  
   (b) Min 1 and max 3  
   (c) Min 2 and max 3  
   (d) Min 2 and max 2

   answer: c — Min 2 and max 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Min 2 and max 3.** Each entity always needs its own table, so you can never go below 2. The relationship can get its own table, so you can never need more than 3.

   **Why.** When we turn an ER diagram into tables, every *strong entity* (an entity that has its own primary key) becomes a table. So E1 and E2 always give 2 tables. The relationship R may be stored in two ways:

   - **As a separate table** that holds the primary keys of both entities. This always works, so 3 tables is the maximum.
   - **Merged into one entity's table** as a foreign key (a column that points to the other table's primary key). This works for one-to-one and one-to-many relationships.

   *Partial participation* means some entities do not take part in the relationship. Because of that, we cannot fold both entities into a single table without creating many NULL values. So the minimum is 2 (for 1:1 or 1:N), and it becomes 3 for M:N.

   ![ER diagram of a many-to-one relationship where Student enrolls in Course, which needs at least two tables](images/database-many-to-one-min-tables.webp)
   *Figure: Many-to-one relationship — the Enroll relationship is merged into the Student table, so 2 tables are enough. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) and (b): 1 table is possible only when there is *total* participation (every entity takes part), not partial.
   - (d): Max 2 is wrong because an M:N relationship needs a third table.

   **Remember for the exam** — minimum number of tables for two entities and one relationship:

   | Cardinality (both sides partial) | Minimum tables | How the relationship is stored |
   |---|---|---|
   | 1 : 1 | 2 | foreign key in either entity table |
   | 1 : N | 2 | foreign key in the N-side table |
   | M : N | 3 | its own (junction) table |

   - 1 : 1 with **total** participation on at least one side → everything can merge into **1** table.
   - The maximum is always 3: one table per entity plus one for the relationship.

   </details>

5. **Consider an Entity-relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater that the cardinality of E2. Which of the following is true about R?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*  
   a. Every entity in E1 is associated with exactly one entity in E2  
   b. Some entity in E1 is associated with more than one entity in E2  
   c. Every entity in E2 is associated with exactly one entity in E1  
   d. Every entity in E2 is associated with at most one entity in E1

   answer: a — Every entity in E1 is associated with exactly one entity in E2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. Every entity in E1 is associated with exactly one entity in E2.** The standard version of this question says R is *many-to-one* from E1 to E2; with total participation of E1, each E1 entity has exactly one partner in E2.

   **Why.** *Cardinality ratio* tells how many entities on one side can link to entities on the other side. *Total participation* means every entity in the set must take part in the relationship.

   - Many-to-one from E1 to E2 means one E1 entity can be linked to **at most one** E2 entity.
   - E1 participates totally, so every E1 entity is linked to **at least one** E2 entity.
   - Together: every E1 entity is linked to **exactly one** E2 entity.

   Since E1 has more entities than E2 and every E1 entity needs a partner, some E2 entities must be shared by several E1 entities.

   **Why the other options are wrong**
   - b: A many-to-one relationship never lets an E1 entity link to more than one E2 entity.
   - c: E1 is bigger than E2, so at least one E2 entity must be linked to more than one E1 entity — "exactly one" fails.
   - d: For the same reason, "at most one" fails for E2.

   **Remember for the exam**
   - **Many-to-one from E1 to E2:** each E1 entity links to **at most one** E2 entity; an E2 entity may link to many E1 entities.
   - **Total participation** (double line in the diagram): **every** entity of that set takes part — "at least one".
   - At most one + at least one = **exactly one**.
   - **Partial participation** (single line): some entities may take part in no relationship at all.
   - In an ER diagram, an arrow points toward the "one" side.

   </details>

6. **Consider an Entity-relationship (ER) model where R is defined as a many-to-one relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater than the cardinality of E2, which of the following is true about R?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   a) Every entity in E1 is associated with exactly one entity in E2  
   b) Some entity in E1 is associated with more than one entity in E2  
   c) Every entity in E2 is associated with exactly one entity in E1  
   d) Every entity in E2 is associated with at most one entity on E1

   answer: a — Every entity in E1 is associated with exactly one entity in E2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Every entity in E1 is associated with exactly one entity in E2.** Many-to-one gives "at most one" E2 partner and total participation gives "at least one", so the result is exactly one.

   **Why.** A *many-to-one* relationship from E1 to E2 means many E1 entities can share the same E2 entity, but one E1 entity can point to only one E2 entity. *Total participation* of E1 means no E1 entity is left out. So every E1 entity has one and only one E2 partner.

   E1 has more entities than E2 (its *cardinality*, the number of entities, is larger). Every E1 entity needs a partner, so by simple counting, some E2 entity must be linked to two or more E1 entities.

   ![ER diagram where many Credit cards belong to one Customer, with an arrow toward the one side](images/database-many-to-one-er-arrow.png)
   *Figure: A many-to-one relationship — many credit cards belong to one customer; the double line shows total participation. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - b) Many-to-one forbids an E1 entity from having more than one E2 partner.
   - c) Since |E1| > |E2|, some E2 entity must have more than one E1 partner, so "exactly one" is false.
   - d) "At most one" is false for the same counting reason.

   **Remember for the exam**
   - **Many-to-one from E1 to E2:** each E1 entity links to **at most one** E2 entity; an E2 entity may link to many E1 entities.
   - **Total participation** (double line in the diagram): **every** entity of that set takes part — "at least one".
   - At most one + at least one = **exactly one**.
   - **Partial participation** (single line): some entities may take part in no relationship at all.
   - In an ER diagram, an arrow points toward the "one" side.

   </details>

7. **A relationship is given below in an ER diagram How many tables can be created (preferred) from below diagram?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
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

   **Correct answer: b) Two.** In the textbook *advisor* example, a student has at most one advisor (instructor), so *advisor* is one-to-many from instructor to student. Its data fits into the **student** table as a foreign key, so the preferred design has only two tables: `instructor` and `student`.

   **Why.** Every entity set becomes a table: `instructor(ID, name, salary)` and `student(ID, name, tot_cred)`. A relationship could also become a table, `advisor(s_ID, i_ID)`. But when the relationship is many-to-one, its primary key is the same as the "many" side's key (`s_ID`). Such a table is *redundant* (it repeats information the student table can hold). So we add one column, `i_ID` (the advisor's ID), to the student table and drop the advisor table:

   ```sql
   student(ID, name, tot_cred, i_ID)   -- i_ID is a foreign key to instructor(ID)
   ```

   **Why the other options are wrong**
   - a) The number is definite once the cardinality is known.
   - c) Three tables are needed only for a many-to-many relationship (or if you keep the redundant advisor table, which is not preferred).
   - d) The question asks for the preferred design, which is one number: two.

   **Remember for the exam** — turning a relationship into tables:

   | Relationship | Preferred tables for 2 entities | Where the relationship goes |
   |---|---|---|
   | One-to-one | 2 | foreign key in either table |
   | One-to-many / many-to-one | 2 | foreign key in the "many" side table |
   | Many-to-many | 3 | a separate junction table with both keys |

   - Each strong entity set always becomes its own table.
   - A *redundant* relationship table (one whose key is the same as the many-side table's key) is dropped and merged.

   </details>

8. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*  
   a) Two  
   b) Three  
   c) Two or Three  
   d) No definite numbers

   answer: a — Two  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Two.** This is the textbook *instructor – advisor – student* diagram. A student has at most one advisor, so the relationship is one-to-many and is stored as a foreign key in the student table. Only two tables are needed.

   **Why.** Each entity set becomes one table: `instructor` and `student`. A relationship becomes a table only when it cannot be merged. For a one-to-many (or many-to-one) relationship, we put the primary key of the "one" side (the instructor's ID) as a *foreign key* (a column that refers to another table's primary key) in the "many" side table (student). The separate `advisor` table would be *redundant*, so the preferred design drops it.

   **Why the other options are wrong**
   - b) Three tables are needed only for a many-to-many relationship.
   - c) The question asks for the preferred design, so the answer is one number, not "two or three".
   - d) Once the cardinality is known, the number of tables is definite.

   **Remember for the exam** — turning a relationship into tables:

   | Relationship | Preferred tables for 2 entities | Where the relationship goes |
   |---|---|---|
   | One-to-one | 2 | foreign key in either table |
   | One-to-many / many-to-one | 2 | foreign key in the "many" side table |
   | Many-to-many | 3 | a separate junction table with both keys |

   - Each strong entity set always becomes its own table.
   - A *redundant* relationship table (one whose key is the same as the many-side table's key) is dropped and merged.

   </details>

9. **Consider the following relation. Which is the composite attribute in the "employee" relation?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954]*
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

   **Correct answer: (c) name, address.** A *composite attribute* is an attribute that can be split into smaller, meaningful parts. In the figure, `name` has the parts `first_name` and `last_name`, and `address` has the parts `city` and `zip`.

   **Why.** In an ER model, an *attribute* is a property of an entity (for example, the name of an employee). Some attributes are a single piece of data. Others are built from sub-parts. The indentation in the relation shows which attributes have sub-parts. Only `name` and `address` are followed by indented sub-attributes, so these two are composite.

   ![ER diagram of Student whose address attribute is split into City, State and Street](images/database-er-composite-attribute.jpg)
   *Figure: A composite attribute — address is made of City, State and Street. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) `age` is a *derived* attribute (calculated from `birth_date`), and `ID` is a simple attribute.
   - (b) `birth_date` is simple, and `age()` is derived — the `()` hints that it is computed.
   - (d) `name` is composite, but `age` is derived, not composite.

   **Remember for the exam** — types of attributes and their ER symbols:

   | Attribute | Meaning | Example | ER symbol |
   |---|---|---|---|
   | Simple | cannot be divided | ID, roll_no | oval |
   | Composite | made of smaller parts | name, address | oval with sub-ovals |
   | Multivalued | many values for one entity | phone numbers | double oval |
   | Derived | calculated from another attribute | age (from birth_date) | dashed oval |
   | Key | uniquely identifies an entity | ID | underlined name |

   </details>

10. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 996]*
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

   **Correct answer: b) Two.** The arrow from *advisor* to *instructor* means each student has at most one advisor — a many-to-one relationship from student to instructor. Such a relationship is stored as a foreign key in the `student` table, so only two tables are needed.

   **Why.** In ER notation, an arrow points to the "one" side. Here many students can share one instructor as advisor, but a student has only one advisor. When converting to tables:

   - `instructor(ID, name, salary)` — one table.
   - `student(ID, name, tot_cred, i_ID)` — one table; `i_ID` is a *foreign key* (a column that refers to the primary key of another table) holding the advisor's ID.

   A separate `advisor(s_ID, i_ID)` table would have the same key as `student`, so it is *redundant* and is merged into `student`.

   ![ER diagram of Student enrolling in Course with an arrow toward Course, showing a many-to-one relationship](images/database-many-to-one-min-tables.webp)
   *Figure: Many-to-one relationship — the relationship merges into the "many" side table, giving 2 tables. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - a) Instructor and student are two different entity sets, so one table cannot hold both cleanly.
   - c) Three tables are needed only for many-to-many, or when the redundant advisor table is kept.
   - d) The arrow fixes the cardinality, so the number is definite.

   **Remember for the exam** — turning a relationship into tables:

   | Relationship | Preferred tables for 2 entities | Where the relationship goes |
   |---|---|---|
   | One-to-one | 2 | foreign key in either table |
   | One-to-many / many-to-one | 2 | foreign key in the "many" side table |
   | Many-to-many | 3 | a separate junction table with both keys |

   - Each strong entity set always becomes its own table.
   - A *redundant* relationship table (one whose key is the same as the many-side table's key) is dropped and merged.

   </details>

11. **Assume that in a table named "student", cgpa is calculated using the GPA of all courses. What kind of attribute is cgpa?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) Multivalued  
   (b) Derived  
   (c) Output is always single side  
   (d) Composite

   answer: b — Derived  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Derived.** A *derived attribute* is an attribute whose value is calculated from other data instead of being stored directly. cgpa is computed from the GPA of all courses, so it is derived.

   **Why.** Some attributes are *stored* (we save them in the table, like `birth_date`). Others can be worked out from stored values whenever we need them, like `age` from `birth_date`, or a student's `cgpa` from course GPAs. In an ER diagram, a derived attribute is drawn as a **dashed oval**.

   ![ER diagram of Student with roll_no, name, DOB and a dashed oval for the derived attribute Age](images/database-er-derived-attribute-age.jpg)
   *Figure: Age is a derived attribute (dashed oval) calculated from DOB. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Multivalued means one entity has several values (e.g. many phone numbers). A student has only one cgpa.
   - (c) "Output is always single side" is not a type of attribute.
   - (d) Composite means the attribute is made of parts (e.g. name = first + last). cgpa has no parts.

   **Remember for the exam** — types of attributes and their ER symbols:

   | Attribute | Meaning | Example | ER symbol |
   |---|---|---|---|
   | Simple | cannot be divided | ID, roll_no | oval |
   | Composite | made of smaller parts | name, address | oval with sub-ovals |
   | Multivalued | many values for one entity | phone numbers | double oval |
   | Derived | calculated from another attribute | age (from birth_date) | dashed oval |
   | Key | uniquely identifies an entity | ID | underlined name |

   </details>

12. **Which is the composite attribute in the "employee" relation?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*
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

   **Correct answer: (c) name, address.** A *composite attribute* is made of other, smaller attributes. `name` is made of `first_name` and `last_name`, and `address` is made of `city` and `zip`.

   **Why.** An *attribute* describes an entity, such as an employee's ID or name. When an attribute has sub-attributes under it, it is composite. In the listing, only `name` and `address` have indented sub-attributes. The rest (`ID`, `birth_date`, `age`) stand alone.

   **Why the other options are wrong**
   - (a) `age` and `ID` have no sub-parts. `age` is a *derived* attribute (calculated from `birth_date`).
   - (b) `birth_date` is a simple, stored attribute.
   - (d) `name` is composite, but `age` is not.

   **Remember for the exam** — types of attributes and their ER symbols:

   | Attribute | Meaning | Example | ER symbol |
   |---|---|---|---|
   | Simple | cannot be divided | ID, roll_no | oval |
   | Composite | made of smaller parts | name, address | oval with sub-ovals |
   | Multivalued | many values for one entity | phone numbers | double oval |
   | Derived | calculated from another attribute | age (from birth_date) | dashed oval |
   | Key | uniquely identifies an entity | ID | underlined name |

   </details>

13. **Assume that in a table named “student” the cgpa is calculated using the all course’s gpa. What kind of attribute cgpa is?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*  
   a) Multivalued  
   b) Derived  
   c) Simple  
   d) Composite

   answer: b — Derived  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Derived.** CGPA is not entered directly; it is calculated from the GPAs of all the courses, so it is a **derived attribute**.

   In the ER (Entity-Relationship) model, an *attribute* is a property of an entity, such as a student's name or roll number. A **derived attribute** is one whose value can be worked out from other stored attributes. The classic example is *Age*, which can be computed from *Date of Birth*. The attribute it is computed from (DOB, or here the course GPAs) is called a **stored attribute**. In an ER diagram a derived attribute is drawn as a **dashed (dotted) ellipse**.

   ![ER diagram of the Student entity with attributes roll_no (underlined), name, DOB and Age drawn as a dashed ellipse](images/database-er-derived-attribute-age.jpg)
   *Figure: Age is a derived attribute (dashed ellipse) computed from DOB. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a) Multivalued** means one entity can have many values, such as several phone numbers. A student has only one CGPA.
   - **c) Simple** means the attribute cannot be divided and is stored as it is. CGPA is not stored independently; it depends on other values.
   - **d) Composite** means the attribute splits into parts, such as Name → First, Middle, Last. CGPA does not split into parts.

   **Remember for the exam**

   | Attribute type | Meaning | Example | ER symbol |
   |---|---|---|---|
   | Simple | cannot be divided | Roll no | plain ellipse |
   | Composite | made of sub-parts | Name, Address | ellipse with child ellipses |
   | Single-valued | one value | Age | plain ellipse |
   | Multivalued | many values | Phone numbers | double ellipse |
   | Derived | computed from others | Age, CGPA | dashed ellipse |
   | Key | identifies the entity | Student ID | underlined name |

   </details>

14. **In an Entity-Relationship diagram many-to-many relationship corresponds to a -- in actual database.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*  
   A) Table  
   B) field  
   C) row  
   D) primary key

   answer: A — Table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Table.** A many-to-many relationship cannot be stored with just one foreign key, so in the real database it becomes a separate **table** (a *junction table*) that holds the primary keys of both entities.

   **Why.** In a *many-to-many* (M:N) relationship, one student can enroll in many courses, and one course can have many students. If we put a single `course_id` column in the student table, a student could have only one course. So we create a new table, for example `Enrollment(student_id, course_id)`. Each row says "this student takes this course". Both columns are *foreign keys* (columns that refer to another table's primary key), and together they form the primary key of the new table.

   ![ER diagram where Student enrolls in Compulsory Courses with cardinality n to m](images/database-er-many-to-many-student-course.webp)
   *Figure: A many-to-many relationship — Student (n) enrolls in Courses (m); "enrolls" becomes its own table. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - B) A field is one column; a single column cannot hold many links per row.
   - C) A row is one record, not a whole relationship.
   - D) A primary key is only the identifier of a table, not the structure that stores the relationship.

   **Remember for the exam**
   - Entity set → table; attribute → column (field); one entity → row (tuple/record).
   - 1:1 or 1:N relationship → a **foreign key** column, no new table.
   - M:N relationship → a new **junction table** (also called bridge, link, associative or cross-reference table).
   - The junction table's primary key is usually the **combination** of the two foreign keys.
   - Any attributes of the M:N relationship itself (e.g. grade, enroll_date) go into the junction table.

   </details>

15. **In an Entity-Relationship many-to-many relationship corresponds to a- ---in actual database.** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 366], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) Table  
   (b) field  
   (c) row  
   (d) primary key

   answer: a — Table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Table.** In the real database, a many-to-many relationship is turned into its own **table** (a *junction* or *bridge* table) that stores the primary keys of both related tables.

   **Why.** A *foreign key* (a column that refers to the primary key of another table) can hold only one value per row. That is enough for one-to-one and one-to-many links, but not for many-to-many. For example, a student takes many courses and a course has many students. So we build `Enrollment(student_id, course_id)`. Each row stores one student–course pair, and the two columns together are the primary key.

   **Why the other options are wrong**
   - (b) A field (column) holds one value per row, so it cannot store many partners.
   - (c) A row is one record of a table, not the relationship as a whole.
   - (d) A primary key only identifies rows; it is part of the new table, not the table itself.

   **Remember for the exam**
   - Entity set → table; attribute → column (field); one entity → row (tuple/record).
   - 1:1 or 1:N relationship → a **foreign key** column, no new table.
   - M:N relationship → a new **junction table** (also called bridge, link, associative or cross-reference table).
   - The junction table's primary key is usually the **combination** of the two foreign keys.
   - Any attributes of the M:N relationship itself (e.g. grade, enroll_date) go into the junction table.

   </details>

## Relational Model & Terminology (14)

1. **What is the degree of relation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** a degree of relationship represents the number of entity types that are associated with a relationship.

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: the degree of a relation is the number of attributes (columns) it has.** The given answer describes the degree of a *relationship* in an ER diagram, which is a different idea: the number of entity types (entity sets) that take part in it.

   **Why.** In the relational model, a *relation* is a table, an *attribute* is a column and a *tuple* is a row. The **degree** of a relation counts its columns. For example, `Student(id, name, dept)` has degree 3, no matter how many rows it holds.

   In the ER model, a *relationship* connects entity sets. Its **degree** counts how many entity sets it connects:

   - **Unary** (degree 1): one entity set related to itself, e.g. an employee manages employees.
   - **Binary** (degree 2): two entity sets, e.g. student *enrolls in* course. This is the most common.
   - **Ternary** (degree 3): three entity sets, e.g. supplier *supplies* part *to* project.

   Exams use both meanings, so read the word carefully: *relation* (table) or *relationship* (ER link).

   **Remember for the exam**

   | Term | Meaning | Example |
   |---|---|---|
   | Degree of a **relation** (table) | number of attributes (columns) | `Student(id, name, dept)` → 3 |
   | Cardinality of a **relation** | number of tuples (rows) | 50 students → 50 |
   | Degree of a **relationship** (ER) | number of entity sets taking part | unary = 1, binary = 2, ternary = 3 |
   | Cardinality ratio of a relationship | 1:1, 1:N, M:N | one student, many courses |

   - A *unary* (recursive) relationship links an entity set to itself, e.g. Employee *manages* Employee.

   </details>

2. **What is the degree of a relation?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: the degree of a relation is the number of attributes (columns) in it.**

   **Why.** In the relational model, a *relation* is a table. Each column is an *attribute* and each row is a *tuple*. The **degree** counts the attributes. It depends only on the table's design (its *schema*), not on how much data is stored. For example, `Student(id, name, dept)` has degree 3, whether it holds 0 rows or 1,000 rows.

   Do not mix it up with **cardinality**, which is the number of tuples (rows) and changes as rows are inserted or deleted.

   ![A STUDENT relation showing attributes as columns, tuples as rows, degree across the columns and cardinality down the rows](images/database-relational-model-terminology.webp)
   *Figure: Relational model terms — degree is the count of attributes, cardinality is the count of tuples. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Term | Meaning | Example |
   |---|---|---|
   | Degree of a **relation** (table) | number of attributes (columns) | `Student(id, name, dept)` → 3 |
   | Cardinality of a **relation** | number of tuples (rows) | 50 students → 50 |
   | Degree of a **relationship** (ER) | number of entity sets taking part | unary = 1, binary = 2, ternary = 3 |
   | Cardinality ratio of a relationship | 1:1, 1:N, M:N | one student, many courses |

   - A *unary* (recursive) relationship links an entity set to itself, e.g. Employee *manages* Employee.

   </details>

3. **Which one of the following is true for a tuple in a database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) A tuple in a database represents a column  
   b) A tuple in a database represents database schema.  
   c) A tuple in a database represents a Record  
   d) A tuple in a database represents a Database topology

   answer: c — A tuple in a database represents a Record  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) A tuple in a database represents a Record.** A *tuple* is one row of a table, and one row holds all the values of a single record (for example, one student).

   **Why.** In the relational model, data is kept in *relations* (tables). Each row is called a tuple and each column is called an *attribute*. A tuple such as `(1, 'Ram', 'Delhi')` gives every attribute value for one real-world item. In file-processing language, the same thing is called a *record*.

   **Why the other options are wrong**
   - a) A column is an *attribute* (or field), not a tuple.
   - b) The database *schema* is the overall design (table names, columns, types), not one row.
   - d) "Database topology" is not a relational term; it is not what a tuple means.

   **Remember for the exam** — the same thing has three names:

   | Formal (relational model) | Table view | File view |
   |---|---|---|
   | Relation | Table | File |
   | Tuple | Row | Record |
   | Attribute | Column | Field |
   | Domain | allowed values of a column | — |

   - Degree = number of attributes; cardinality = number of tuples.

   </details>

4. **In a table an attribute named interest is defined as follows,** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   When which one is the correct format for the interest columns?  
   a) 65.2  
   b) 7.2  
   c) 19.02  
   d) 1.03

   answer: b — 7.2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 7.2.** The `interest` column is defined as `numeric(2,1)`: at most 2 digits in total, and exactly 1 of them after the decimal point. Only 7.2 fits that format.

   **Why.** In SQL, `NUMERIC(p, s)` (also written `DECIMAL(p, s)`) stores exact decimal numbers.

   - **p (precision)** = the total number of digits, before and after the decimal point.
   - **s (scale)** = the number of digits after the decimal point.

   So digits allowed before the point = p − s = 2 − 1 = 1. A valid value looks like `d.d`, for example 7.2, 0.5 or 9.9.

   Check each option:

   | Value | Digits in total | Digits after point | Fits numeric(2,1)? |
   |---|---|---|---|
   | 65.2 | 3 | 1 | No — 2 digits before the point |
   | 7.2 | 2 | 1 | **Yes** |
   | 19.02 | 4 | 2 | No |
   | 1.03 | 3 | 2 | No — 2 digits after the point |

   **Remember for the exam**
   - `NUMERIC(5,2)` holds values from −999.99 to 999.99.
   - 1234.567 has precision 7 and scale 3.
   - `NUMERIC` and `DECIMAL` are exact types; `FLOAT` and `REAL` are approximate.
   - `CHAR(n)` is fixed length; `VARCHAR(n)` is variable length up to n characters.

   </details>

5. **Flat file database is most useful for ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   A) Large scale users  
   B) Banking  
   C) Small-group situation.  
   D) Chain stores

   answer: C — Small-group situation.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Small-group situation.** A *flat file database* keeps all data in one simple table or plain file with no links between tables. That is easy to set up and fine for a small group with simple data, but it does not scale.

   **Why.** A flat file stores every record as one line (for example, a CSV file or one spreadsheet sheet). There are no relationships, no foreign keys and little support for many users at once. So the same data gets repeated (*redundancy*), updates can leave copies out of step (*inconsistency*), and searching gets slow as the file grows. These problems do not matter much for a club member list or a class roster, but they matter a lot for big systems.

   **Why the other options are wrong**
   - A) Large numbers of users need concurrency control and security, which a flat file lacks.
   - B) Banking needs transactions, many related tables and strict integrity — a relational DBMS is used.
   - D) Chain stores share large, related data (stock, branches, sales) across sites, which needs a relational or distributed database.

   **Remember for the exam**

   | Flat file | Relational database |
   |---|---|
   | one table / plain text file | many related tables |
   | no keys or relationships | primary and foreign keys |
   | high redundancy | redundancy reduced by normalization |
   | good for small, simple data | good for large, multi-user data |
   | e.g. CSV file, `/etc/passwd` | e.g. MySQL, Oracle |

   </details>

6. **Which one is an entity?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   A) Roll No.  
   B) Student  
   C) Passport No.  
   D) Department ID

   answer: B — Student  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Student.** An *entity* is a real-world object or thing that we store data about and that can be told apart from others. A student is such an object; the other options are only properties (attributes) of an entity.

   **Why.** In the ER model, an *entity* is a "thing" — a person, place, object or event — such as a student, a teacher or a course. A group of similar entities is an *entity set*, which becomes a table. An *attribute* is a property that describes an entity, such as a student's roll number or name; it becomes a column.

   **Why the other options are wrong**
   - A) Roll No. describes a student — it is an attribute (often the key attribute).
   - C) Passport No. describes a person — it is an attribute.
   - D) Department ID describes a department — it is an attribute (the key of the Department entity).

   **Remember for the exam**
   - Entity → drawn as a **rectangle**; attribute → **oval**; relationship → **diamond**.
   - Weak entity (no key of its own) → **double rectangle**.
   - Key attribute → **underlined** name in the oval.
   - Entity set → table; entity → row; attribute → column.

   </details>

7. **Translate the following query into relational algebra.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*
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

   **Correct answer: (a) $\pi_{marks}(\sigma_{marks>80}(student))$.** First select the rows with marks above 80 (σ), then keep only the `marks` column (π).

   **Why.** *Relational algebra* is a set of operations that take tables as input and give a table as output. SQL queries are translated into it.

   - **σ (sigma, select)** picks rows that meet a condition. It matches the SQL `WHERE` clause. $\sigma_{marks>80}(student)$ keeps students whose marks are above 80.
   - **π (pi, project)** picks columns. It matches the column list after SQL `SELECT`. $\pi_{marks}(\dots)$ keeps only the marks column.

   Putting them together, the inner operation runs first:

   ```sql
   SELECT marks FROM students WHERE marks > 80;
   ```

   becomes $\pi_{marks}(\sigma_{marks>80}(student))$.

   **Why the other options are wrong**
   - (b) Swaps the operators: σ needs a condition, and π needs a column list, not a condition.
   - (c) Projects "student", which is the table name, not a column.
   - (d) Projects "student" and also uses "mark" as the table, which is wrong.

   **Remember for the exam**

   | SQL | Relational algebra |
   |---|---|
   | `WHERE` | σ (select) |
   | column list in `SELECT` | π (project) |
   | `AS` (rename) | ρ (rename) |
   | `UNION` / `EXCEPT` / `INTERSECT` | ∪ / − / ∩ |
   | `CROSS JOIN` | × (Cartesian product) |
   | `JOIN ... ON` | ⋈ (join) |

   </details>

8. **Which one is not unary operator in relational algebra?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   A) Select  
   B) Project  
   C) Union  
   D) Renames

   answer: C — Union  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Union.** A *unary* operator works on one relation (table). Union needs two relations, so it is a *binary* operator.

   **Why.** Relational algebra operators are grouped by how many input tables they take:

   - **Unary** (one table): Select (σ) picks rows, Project (π) picks columns, Rename (ρ) gives a new name to a table or column.
   - **Binary** (two tables): Union (∪) returns all rows that are in either table (duplicates removed). Both tables must be *union-compatible* — the same number of columns with matching domains.

   **Why the other options are wrong**
   - A) Select works on a single relation — unary.
   - B) Project works on a single relation — unary.
   - D) Rename works on a single relation — unary.

   **Remember for the exam**

   | Unary | Binary |
   |---|---|
   | Select σ | Union ∪ |
   | Project π | Set difference − |
   | Rename ρ | Cartesian product × |
   | | Intersection ∩, Join ⋈, Division ÷ |

   - The six **fundamental** operators: σ, π, ρ, ∪, −, ×. Intersection, join and division can be built from them.
   - Union, intersection and difference need union-compatible tables.

   </details>

9. **The ________ operation, denoted by -, allows us to find tuples that are in one relation but are not in another.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Union  
   b) Set-difference  
   c) Difference  
   d) Intersection

   answer: b — Set-difference  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Set-difference.** The set-difference operation, written $R - S$, gives the tuples (rows) that are in relation *R* but not in relation *S*.

   **Relational algebra** is the formal set of operations used to query relations (tables). Set difference is one of its six *basic* operators. For example, if `FRENCH` holds the students who learn French and `GERMAN` holds those who learn German, then

   $\pi_{name}(FRENCH) - \pi_{name}(GERMAN)$

   gives the students who learn French but not German. Like union, set difference works only on **union-compatible** relations: both must have the same number of attributes, with matching domains (data types). Note that $R - S$ is not the same as $S - R$.

   ![Tree of relational algebra operators: basic operators select, project, union, set difference, Cartesian product, rename; derived operators join, intersection, division](images/database-relational-algebra-operators.webp)
   *Figure: Basic and derived operators of relational algebra. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a) Union** ($\cup$) gives tuples that are in *either* relation, not "in one but not the other".
   - **c) Difference** sounds close, but the standard textbook name of the `-` operation is *set-difference*; it is the exact term the question (taken from Silberschatz's textbook) expects.
   - **d) Intersection** ($\cap$) gives tuples that are in *both* relations.

   **Remember for the exam**

   | Operator | Symbol | Basic / derived |
   |---|---|---|
   | Select | $\sigma$ | basic (filters rows) |
   | Project | $\pi$ | basic (chooses columns) |
   | Union | $\cup$ | basic |
   | Set difference | $-$ | basic |
   | Cartesian product | $\times$ | basic |
   | Rename | $\rho$ | basic |
   | Intersection | $\cap$ | derived: $R \cap S = R - (R - S)$ |
   | Join | $\bowtie$ | derived |
   | Division | $\div$ | derived |

   - In SQL, set difference is `EXCEPT` (Oracle: `MINUS`).

   </details>

10. **What represents a row in a relational database?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 330]*  
   (a) Variable  
   (b) tuple  
   (c) entity  
   (d) field

   answer: b — tuple  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) tuple.** In a relational database, a row of a table is called a *tuple*. It holds one value for each column and describes one item, such as one student.

   **Why.** The relational model uses its own formal words. A table is a *relation*, a column is an *attribute*, and a row is a *tuple*. In everyday language a row is also called a *record*.

   **Why the other options are wrong**
   - (a) A variable is a programming term, not a part of a table.
   - (c) An entity is a real-world object in the ER model; it is stored as a row, but the row itself is called a tuple.
   - (d) A field is a column, not a row.

   **Remember for the exam** — the same thing has three names:

   | Formal (relational model) | Table view | File view |
   |---|---|---|
   | Relation | Table | File |
   | Tuple | Row | Record |
   | Attribute | Column | Field |
   | Domain | allowed values of a column | — |

   - Degree = number of attributes; cardinality = number of tuples.

   </details>

11. **What represents a row in a relational database?** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) variable  
   B) tuple  
   C) entity  
   D) field

   answer: B — tuple  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) tuple.** In the relational model, a row of a table is called a *tuple*.

   The relational model uses formal names for the parts of a table. The table itself is a *relation*. Each row, which holds the data about one item (for example one student), is a *tuple*. Each column is an *attribute*.

   ![STUDENT relation showing attributes as columns, tuples as rows, domains above each column, degree across and cardinality down](images/database-relational-model-terminology.webp)
   *Figure: Relational model terms on a STUDENT table. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **A) variable** - a programming term for a named storage location, not a part of a table.
   - **C) entity** - a real-world thing in the ER model. One row *describes* one entity, but the relational name for the row is tuple.
   - **D) field** - another name for a column (attribute) or a single cell, not a whole row.

   **Remember for the exam:**

   | Relational term | Table term | File term |
   |---|---|---|
   | Relation | Table | File |
   | Tuple | Row | Record |
   | Attribute | Column | Field |
   | Degree | Number of columns | - |
   | Cardinality | Number of rows | - |
   | Domain | Allowed values of a column | - |

   - A relation's schema is its name plus its attributes, e.g. `STUDENT(ROLL_NO, NAME, CITY)`.

   </details>

12. **In database, a field is ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1041]*  
   A) Label  
   B) Category of Information  
   C) Group of related records  
   D) Table of information

   answer: B — Category of Information  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Category of Information.** A *field* is one column of a table. It holds one kind (category) of data, such as Name or Date of Birth, for every record.

   **Why.** Data in a table is organized in two directions. Going across, a *record* (row) collects all the facts about one item. Going down, a *field* (column) collects one type of fact for all items. For example, in a Student table, `Name` is a field and every row stores a name in it.

   **Why the other options are wrong**
   - A) A label is just the caption shown for a field, not the field itself.
   - C) A group of related records is a **table** (or file).
   - D) A table of information is the whole **table**, not one field.

   **Remember for the exam** — data hierarchy, smallest to largest:

   | Level | Meaning |
   |---|---|
   | Bit → Byte (character) | smallest units of data |
   | Field | one category of data, e.g. Name |
   | Record | related fields about one item (a row) |
   | File / Table | group of related records |
   | Database | group of related files/tables |

   </details>

13. **What is a tuple?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Another name for a table in an RDBMS  
   b. A row or record in a database table  
   c. An attribute attached to a record  
   d. Another name for the key linking different table in a database

   answer: b — A row or record in a database table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. A row or record in a database table.** In the relational model, a **tuple** is one row of a relation (table); it holds the values of one record, such as one student.

   The relational model, proposed by E. F. Codd, uses formal names for the parts of a table. A *relation* is the table, an *attribute* is a column, and a *tuple* is a row. For example, in a STUDENT table, the row `(101, 'Rahim', 21)` is one tuple.

   ![STUDENT relation showing domains above each column, attributes, tuples, degree and cardinality](images/database-relational-model-terminology.webp)
   *Figure: Domains, attributes, tuples, degree and cardinality of a relation. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a.** Another name for a table is a **relation**, not a tuple.
   - **c.** A property attached to a record (a column) is an **attribute**.
   - **d.** The key that links different tables is a **foreign key**.

   **Remember for the exam**

   | Relational term | Common term |
   |---|---|
   | Relation | Table |
   | Tuple | Row / record |
   | Attribute | Column / field |
   | Domain | Set of allowed values of an attribute |
   | Degree (arity) | Number of attributes (columns) |
   | Cardinality | Number of tuples (rows) |
   | Relation schema | Table name + attribute list |
   | Relation instance | The rows present at one moment |

   </details>

14. **Database Management system (DBMS) comprise data in tabular form with rows and column. The rows are called -------- and columns are called--------** *[SBI 2008 nipu bhai mcq 330]*  
   (a) Fields/Records  
   (b) Records/Fields  
   (c) Fields/Ranges  
   (d) Records/Ranges

   answer: b — Records/Fields  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Records/Fields.** In a DBMS table, each **row** is a *record* (all the data about one item) and each **column** is a *field* (one type of data for every item).

   **Why.** Think of a Student table. One row holds everything about one student: roll, name, department — that row is a record. One column, say `Name`, holds the names of all students — that column is a field. In formal relational terms a record is a *tuple* and a field is an *attribute*.

   **Why the other options are wrong**
   - (a) Reverses the two words: rows are records, not fields.
   - (c) and (d) "Ranges" is a spreadsheet term (a block of cells), not a DBMS name for columns.

   **Remember for the exam** — the same thing has three names:

   | Formal (relational model) | Table view | File view |
   |---|---|---|
   | Relation | Table | File |
   | Tuple | Row | Record |
   | Attribute | Column | Field |
   | Domain | allowed values of a column | — |

   - Degree = number of attributes; cardinality = number of tuples.

   </details>

## Data Warehousing & Data Mining (11)

1. **Where is data warehousing used?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*  
   (a) Transaction System  
   (b) Logical system  
   (c) Decision support system  
   (d) None

   answer: c — Decision support system  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Decision support system.** A *data warehouse* stores large amounts of cleaned, historical data from many sources so that managers can analyse it and make decisions. That is exactly what a *Decision Support System* (DSS) needs.

   **Why.** Daily work, such as recording a bank deposit, runs on an *operational* or *transaction* system (OLTP). That data is copied, cleaned and combined into a data warehouse through the ETL process. Managers then run reports, OLAP analysis and data mining on the warehouse to answer questions like "which branch grew fastest in the last five years?". Systems that support such choices are called decision support systems.

   ![Data warehouse architecture: operational systems and flat files feed ETL into the data warehouse, which serves OLAP, data mining and reporting](images/database-data-warehouse-architecture.webp)
   *Figure: Data warehouse architecture — data flows from sources through ETL into the warehouse and out to analysis tools. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Transaction systems handle current day-to-day operations; the warehouse is kept separate from them.
   - (b) "Logical system" is not a standard use of a data warehouse.
   - (d) A correct option exists, so "None" is wrong.

   **Remember for the exam** — OLTP vs OLAP:

   | | OLTP (operational DB) | OLAP (data warehouse) |
   |---|---|---|
   | Purpose | day-to-day transactions | analysis and decision making |
   | Data | current, detailed | historical, summarized |
   | Operations | many short inserts/updates | mostly complex reads |
   | Users | clerks, customers | managers, analysts |
   | Design | normalized | star / snowflake schema |

   - Bill Inmon's definition: a data warehouse is **subject-oriented, integrated, time-variant and non-volatile**.
   - Data enters through **ETL** — Extract, Transform, Load.

   </details>

2. **What is the use of data cleaning?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) To remove the noisy data  
   (b) Transformations to correct the wrong data  
   (c) Correct the inconsistencies in data  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) All of the above.** *Data cleaning* (also called data cleansing) fixes data problems before the data is loaded into a warehouse: it removes noisy data, corrects wrong values and resolves inconsistencies.

   **Why.** Data from many sources is often dirty. Data cleaning is part of the *transform* step in ETL and the first step of data preprocessing. It does three main jobs:

   - **Removes noise** — random errors or outliers, e.g. an age of 250.
   - **Corrects wrong data** through transformations, e.g. fixing a misspelt city name or a wrong format.
   - **Resolves inconsistencies** — the same thing stored in different ways, e.g. "M" in one source and "Male" in another, or dates in two formats.

   It also fills in *missing values*, for example with the column's average. Since (a), (b) and (c) are all part of data cleaning, (d) is correct.

   **Remember for the exam** — steps of KDD (Knowledge Discovery in Databases):

   | Step | What it does |
   |---|---|
   | Data cleaning | remove noise and inconsistent data |
   | Data integration | combine data from many sources |
   | Data selection | pick the data relevant to the task |
   | Data transformation | convert into forms fit for mining (e.g. summarize) |
   | Data mining | apply intelligent methods to find patterns |
   | Pattern evaluation | keep only the interesting patterns |
   | Knowledge presentation | show results with visualization |

   </details>

3. **Small logical units where data warehouse hold large amounts of data is known as ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) Access layers  
   (b) Data marts  
   (c) Data storage  
   (d) Data miners

   answer: b — Data marts  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Data marts.** A *data mart* is a small, subject-focused part of a data warehouse that serves one department or business area, such as sales, finance or marketing.

   **Why.** A full data warehouse holds data for the whole organization, which makes it very large. Most users need only their own slice. A data mart keeps just that slice, so it is smaller, faster to query and easier to manage. Data marts can be:

   - **Dependent** — built from data already in the central warehouse.
   - **Independent** — built directly from source systems, without a central warehouse.
   - **Hybrid** — a mix of both.

   **Why the other options are wrong**
   - (a) An access layer is the part of the system that users and tools connect to; it is not a unit that holds data.
   - (c) "Data storage" is a general term, not the name of these small logical units.
   - (d) Data miners are people or tools that look for patterns, not storage units.

   **Remember for the exam**
   - Data warehouse: enterprise-wide, many subjects. Data mart: one department, one subject.
   - **Inmon** approach: top-down — build the warehouse first, then data marts from it.
   - **Kimball** approach: bottom-up — build data marts first and join them into a warehouse.
   - **Metadata** is "data about data" and describes what the warehouse contains.

   </details>

4. **Which of the following is an essential process in which the intelligent methods are applied to extract data patterns?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) Warehousing  
   (b) Data Mining  
   (c) Text Mining  
   (d) Data Selection

   answer: b — Data Mining  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Data Mining.** *Data mining* is the essential step of knowledge discovery in which intelligent methods (statistics, machine learning, pattern recognition) are applied to large data sets to extract useful patterns.

   **Why.** Organizations collect huge amounts of data. Data mining searches that data for hidden, useful patterns — for example, "customers who buy bread often buy butter" (*association rules*), or groups of similar customers (*clustering*). It is one step of the larger *KDD* (Knowledge Discovery in Databases) process, which also includes cleaning, integration, selection and transformation of data.

   **Why the other options are wrong**
   - (a) Warehousing stores and organizes data for analysis; it does not itself discover patterns.
   - (c) Text mining is a special kind of mining for unstructured text only, not the general process named here.
   - (d) Data selection only picks the relevant data before mining starts.

   **Remember for the exam** — common data mining tasks:

   | Task | What it finds | Example |
   |---|---|---|
   | Classification | assigns items to known classes | spam / not spam |
   | Clustering | groups similar items, no labels given | customer segments |
   | Association rules | items that occur together | bread → butter (market basket) |
   | Regression / prediction | predicts a number | next month's sales |
   | Outlier detection | unusual items | credit card fraud |

   - Apriori is the classic association rule algorithm; k-means is the classic clustering algorithm.

   </details>

5. **Hadoop written in which language?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Java  
   (b) C++  
   (c) Pascal  
   (d) Kotlin

   answer: a — Java  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Java.** Apache Hadoop, the open-source framework for storing and processing big data on clusters of ordinary computers, is written mainly in Java.

   **Why.** Hadoop was created by Doug Cutting and Mike Cafarella and first released in 2006. Its main code — the file system and the processing engine — is in Java, so it runs on the Java Virtual Machine. Some small native parts and scripts use C and shell, but Java is the language of the framework. MapReduce programs are usually written in Java too, though other languages can be used through *Hadoop Streaming*.

   **Why the other options are wrong**
   - (b) C++ is used only for a few native helper libraries, not the framework.
   - (c) Pascal is not used in Hadoop.
   - (d) Kotlin is not used to write Hadoop.

   **Remember for the exam** — core Hadoop modules:

   | Module | Job |
   |---|---|
   | HDFS (Hadoop Distributed File System) | stores data in blocks across many machines |
   | MapReduce | processes data in parallel (map, then reduce) |
   | YARN (Yet Another Resource Negotiator) | manages cluster resources and schedules jobs |
   | Hadoop Common | shared libraries and utilities |

   - HDFS default block size: 128 MB (Hadoop 2 and later); default replication factor: 3.
   - HDFS master: **NameNode**; workers: **DataNodes**.

   </details>

6. **Business Intelligence (BI) reporting analyses can be performed using** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) standard SQL only  
   b) extensions to SQL only  
   c) OLAP only  
   d) Both standard SQL and extensions to SQL

   answer: d — Both standard SQL and extensions to SQL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Both standard SQL and extensions to SQL.** Simple BI reports can be written with ordinary SQL (`SELECT`, `GROUP BY`, aggregate functions). For deeper analysis, databases add *SQL extensions* for OLAP, such as `ROLLUP`, `CUBE` and window functions.

   **Why.** *Business Intelligence* (BI) means turning stored data into reports and analysis that help managers decide. A lot of it is just summarizing data — totals, averages and counts — which standard SQL already does well. But analysts also want subtotals at several levels, rankings and running totals. For these, SQL was extended with OLAP features (added to the SQL standard in SQL:1999 and SQL:2003), and vendors add their own extra functions too.

   ```sql
   SELECT region, product, SUM(amount)
   FROM sales
   GROUP BY ROLLUP (region, product);   -- subtotals per region plus a grand total
   ```

   **Why the other options are wrong**
   - a) Standard SQL alone cannot easily produce multi-level subtotals and rankings.
   - b) Extensions alone is too narrow; many reports need only plain SQL.
   - c) OLAP tools are one way, but BI reporting is also done directly in SQL, so "only" is wrong.

   **Remember for the exam**
   - `ROLLUP` — subtotals along one hierarchy (e.g. year → month) plus a grand total.
   - `CUBE` — subtotals for **every** combination of the listed columns.
   - `RANK()`, `ROW_NUMBER()` and `SUM() OVER (...)` are window (analytic) functions.
   - OLAP operations: roll-up, drill-down, slice, dice, pivot.

   </details>

7. **A star schema has what type of relationship between a dimension and fact table?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) Many-to-many  
   b) One-to-one  
   c) One-to-many  
   d) All of the above

   answer: c — One-to-many  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) One-to-many.** In a star schema, one row of a dimension table (for example, one product) is linked to many rows of the fact table (many sales of that product). The fact table holds a foreign key to each dimension.

   **Why.** A *star schema* is the simplest data warehouse design. It has one central **fact table** that stores measurable numbers (*facts* or *measures*, like quantity or total sales) and several **dimension tables** around it that describe those numbers (product, customer, time, employee). Each fact row points to exactly one row in each dimension through a *foreign key*, while one dimension row can be referenced by many fact rows. That is a one-to-many relationship from dimension to fact. Drawn out, it looks like a star.

   ![Star schema with a central SALES fact table linked to Time, Product, Customer and Employee dimension tables](images/database-star-schema-sales.webp)
   *Figure: Star schema — the SALES fact table in the middle holds foreign keys to the four dimension tables. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - a) Many-to-many would need a bridge table; in a basic star schema each fact row has only one value per dimension.
   - b) One-to-one would mean each product is sold only once, which is not how sales data works.
   - d) Only one-to-many is correct.

   **Remember for the exam**

   | | Star schema | Snowflake schema |
   |---|---|---|
   | Dimension tables | denormalized (one table each) | normalized (split into sub-tables) |
   | Joins needed | fewer, faster queries | more joins |
   | Redundancy | more | less |

   - **Fact constellation** (galaxy schema): several fact tables share dimension tables.
   - Fact table: many rows, mostly foreign keys and numbers; dimension tables: fewer rows, descriptive text.

   </details>

8. **Finding useful pattern from the data in a database is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*  
   (a) Data Visualization  
   (b) Data Mining  
   (c) Data Analytics  
   (d) All of the above

   answer: b — Data Mining  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Data Mining.** Data mining is the process of finding useful, hidden patterns in a large amount of stored data.

   A database or a data warehouse can hold millions of rows. Nobody can read all of them by eye. **Data mining** uses statistics and machine learning algorithms to dig through this data and pull out patterns that were not known before, such as "customers who buy bread often also buy butter". Data mining is one step of a bigger process called **KDD** (*Knowledge Discovery in Databases*). Because of this, data mining is sometimes simply called "knowledge discovery".

   Why the other options are wrong:
   - **(a) Data Visualization** only shows data as charts and graphs. It presents data; it does not search for hidden patterns by itself.
   - **(c) Data Analytics** is the broad job of examining data to answer business questions. It may use data mining, but the specific name for pattern discovery is data mining.
   - **(d) All of the above** is wrong because only (b) is the exact term.

   **Remember for the exam**
   - KDD steps: data cleaning → data integration → data selection → data transformation → **data mining** → pattern evaluation → knowledge presentation.
   - Main data mining tasks:

   | Task | What it does | Example algorithm |
   |---|---|---|
   | Classification | puts items into known classes | Decision tree, Naive Bayes |
   | Clustering | groups similar items, no labels given | k-means |
   | Association rules | finds items that occur together | Apriori, FP-Growth |
   | Regression | predicts a number | Linear regression |

   - Market basket analysis = association rule mining.
   - A **data warehouse** stores cleaned historical data; data mining is what you run on it.

   </details>

9. **Finding valuable patterns from the data in a database is known as** *[Senior Officer (IT) 2021 nipu bhai mcq 366], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) Data Visualization  
   (b) Data Mining  
   (c) Data Analytics  
   (d) All of the above

   answer: b — Data Mining  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Data Mining.** Data mining is the process of finding useful, hidden patterns in a large amount of stored data.

   A database or a data warehouse can hold millions of rows. Nobody can read all of them by eye. **Data mining** uses statistics and machine learning algorithms to dig through this data and pull out patterns that were not known before, such as "customers who buy bread often also buy butter". Data mining is one step of a bigger process called **KDD** (*Knowledge Discovery in Databases*). Because of this, data mining is sometimes simply called "knowledge discovery".

   Why the other options are wrong:
   - **(a) Data Visualization** only shows data as charts and graphs. It presents data; it does not search for hidden patterns by itself.
   - **(c) Data Analytics** is the broad job of examining data to answer business questions. It may use data mining, but the specific name for pattern discovery is data mining.
   - **(d) All of the above** is wrong because only (b) is the exact term.

   **Remember for the exam**
   - KDD steps: data cleaning → data integration → data selection → data transformation → **data mining** → pattern evaluation → knowledge presentation.
   - Main data mining tasks:

   | Task | What it does | Example algorithm |
   |---|---|---|
   | Classification | puts items into known classes | Decision tree, Naive Bayes |
   | Clustering | groups similar items, no labels given | k-means |
   | Association rules | finds items that occur together | Apriori, FP-Growth |
   | Regression | predicts a number | Linear regression |

   - Market basket analysis = association rule mining.
   - A **data warehouse** stores cleaned historical data; data mining is what you run on it.

   </details>

10. **Which one of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*  
   (a) Data mining is considered as a process of extracting data from large data sets  
   (b) Data warehouse is the process of pooling all the relevant data together.  
   (c) Data warehouse is created with the data generated by data mining for future use.  
   (d) None of the above statements is false

   answer: c — Data warehouse is created with the data generated by data mining for future use.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Data warehouse is created with the data generated by data mining for future use.** This is false because the order is reversed: the warehouse is built first, and data mining is then done *on* the warehouse.

   A **data warehouse** is a large central store that collects data from many different sources (sales system, HR system, branches), cleans it, and keeps it in one consistent format for reporting and analysis. The loading process is called **ETL** — Extract, Transform, Load. **Data mining** is the next step: it searches this large store to find hidden patterns, trends and relationships (for example, "customers who buy X also buy Y").

   So the flow is: *operational databases → ETL → data warehouse → data mining / reporting*.

   **Why the other options are true (so not the answer)**
   - **(a)** Data mining is described as extracting useful knowledge from large data sets. True (it extracts patterns, often called "knowledge discovery").
   - **(b)** A data warehouse pools all relevant data together in one place. True.
   - **(d)** Wrong, because (c) is false.

   **Remember for the exam**

   | Data warehouse | Data mining |
   |---|---|
   | Stores integrated, historical data | Analyses that data |
   | Built using ETL | Uses classification, clustering, association rules |
   | Subject-oriented, integrated, time-variant, non-volatile (Inmon) | Also called KDD (Knowledge Discovery in Databases) |
   | Comes first | Comes after |

   - **OLAP** = analysis on the warehouse; **OLTP** = day-to-day transactions.
   - A **data mart** is a small warehouse for one department.

   </details>

11. **Dark data represents ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) Unused data  
   B) Harmful data  
   C) Highlighted data  
   D) Important data

   answer: A — Unused data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Unused data.** Dark data is data that an organisation collects and stores during normal work but never analyses or uses.

   Think of the server log files, old emails, sensor readings and scanned forms that a company keeps on its disks "just in case". The data exists, but nobody looks at it, so it gives no value. The research firm Gartner defines dark data as information assets that are collected, processed and stored during regular business activities but are generally not used for other purposes such as analytics. It is called "dark" because it stays hidden, like an unlit room. Storing it still costs money and can be a security risk.

   Why the other options are wrong:
   - **B) Harmful data** – dark data is not harmful by nature; it is simply not used.
   - **C) Highlighted data** – this is the opposite idea; dark data is hidden, not highlighted.
   - **D) Important data** – it may contain useful facts, but the defining point is that it is unused.

   **Remember for the exam**
   - Examples of dark data: archived web server logs, unused IoT sensor streams, call recordings, old customer emails.
   - Most dark data is **unstructured** (text, audio, images), which makes it hard to analyse.
   - Big Data "V"s: Volume, Velocity, Variety, Veracity, Value.
   - **Data lake** = raw data stored in its original form; if it is never used, it can turn into a "data swamp" full of dark data.

   </details>

## Concurrency Control & Locking (10)

1. **In database transaction scheduling, a schedule is conflict-serializable if and only if its precedence graph is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) Complete  
   (b) Connected  
   (c) Acyclic  
   (d) Strongly connected

   answer: c — Acyclic  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Acyclic.** A schedule is conflict-serializable if and only if its precedence graph has no directed cycle.

   A **schedule** is the order in which the operations of several transactions run. Two operations **conflict** when they belong to different transactions, use the same data item, and at least one of them is a write (read–write, write–read, or write–write).

   To test a schedule, we draw a **precedence graph** (also called a serialization graph):
   - Step 1: draw one node for each transaction.
   - Step 2: for each conflicting pair, draw an arrow from the transaction whose operation comes first to the other transaction.
   - Step 3: check for a cycle.

   If there is **no cycle**, the schedule is conflict-serializable, and a topological sort of the graph gives an equivalent serial order. If there is a cycle (for example T1 → T2 and T2 → T1), no serial order can respect all conflicts, so the schedule is not conflict-serializable.

   ![Precedence graph with three transactions T1, T2 and T3 with edges T1 to T2, T1 to T3 and T3 to T2, forming no cycle](images/database-precedence-graph-acyclic-example.png)
   *Figure: An acyclic precedence graph; its serial order is T1 → T3 → T2. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Complete** – a complete graph with arrows both ways would contain cycles.
   - **(b) Connected** – connectivity has nothing to do with serializability; even a disconnected graph can be serializable.
   - **(d) Strongly connected** – a strongly connected graph (with two or more nodes) always has a cycle, so it means the schedule is NOT serializable.

   **Remember for the exam**
   - Acyclic precedence graph ⇔ conflict-serializable.
   - Every conflict-serializable schedule is also view-serializable, but not the other way round.
   - Testing **view** serializability is NP-complete; testing conflict serializability is easy (cycle detection).
   - Two-phase locking (2PL) always produces conflict-serializable schedules.

   </details>

2. **The two phase locking protocol consists of ______** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787], [nipu bhai mcq 584]*  
   (a) growing & shrinking phase  
   (b) shrinking & creation phase  
   (c) creation & growing phase  
   (d) destruction & creation phase

   answer: a — growing & shrinking phase  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) growing & shrinking phase.** In Two-Phase Locking (2PL), a transaction first only takes locks (growing phase) and then only gives locks back (shrinking phase).

   A **lock** is a permission a transaction must hold before it reads or writes a data item. The 2PL protocol puts one simple rule on every transaction:
   - **Growing phase** – the transaction may acquire new locks, but it may not release any lock.
   - **Shrinking phase** – the transaction may release locks, but it may not acquire any new lock.

   The moment the transaction gets its last lock is called the **lock point**. After the lock point it can only shrink. Following this rule guarantees that the schedule is **conflict-serializable**, which means the result is the same as running the transactions one after another.

   ![Graph of locks held over time, rising during the growing phase to the lock point and then falling during the shrinking phase](images/database-two-phase-locking-growing-shrinking.webp)
   *Figure: Growing phase, lock point and shrinking phase in 2PL. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b), (c), (d)** – "creation" and "destruction" are not phases of 2PL. The only two phases are growing and shrinking.

   **Remember for the exam**

   | Variant | Extra rule | Benefit |
   |---|---|---|
   | Basic 2PL | growing then shrinking | conflict-serializable |
   | Conservative (static) 2PL | lock everything before starting | no deadlock |
   | Strict 2PL | hold exclusive (write) locks until commit/abort | no cascading rollback |
   | Rigorous 2PL | hold all locks until commit/abort | strict + commit order = serial order |

   - Basic 2PL does **not** prevent deadlock.
   - Basic 2PL can still suffer cascading rollbacks.

   </details>

3. **Two transactions execute concurrently. One transaction updates an account balance, while another reads the balance before the first transaction commits. Which anomaly may occur if the second transaction reads the uncommitted value?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Lost update  
   (b) Dirty read  
   (c) Phantom read  
   (d) Deadlock

   answer: b — Dirty read  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Dirty read.** A dirty read happens when one transaction reads a value that another transaction has changed but not yet committed.

   Suppose T1 takes 10 taka out of an account, so the balance changes from 100 to 90, but T1 has not committed yet. Now T2 reads the balance and sees 90. If T1 then fails and rolls back, the real balance goes back to 100. T2 has used a value (90) that never officially existed. That wrong read is called a **dirty read**, or a *write–read (WR) conflict*. The data was "dirty" because it was not yet committed.

   Why the other options are wrong:
   - **(a) Lost update** – two transactions both update the same item, and one update overwrites the other. Here only one transaction writes.
   - **(c) Phantom read** – a transaction runs the same query twice and sees new rows the second time because another transaction inserted them.
   - **(d) Deadlock** – two transactions wait for each other's locks forever; it is a waiting problem, not a wrong-read problem.

   **Remember for the exam**

   | Problem | Also called | Prevented first at isolation level |
   |---|---|---|
   | Dirty read | WR conflict / temporary update | READ COMMITTED |
   | Non-repeatable read | RW conflict | REPEATABLE READ |
   | Phantom read | new rows appear | SERIALIZABLE |
   | Lost update | WW conflict | locking / higher isolation |

   - READ UNCOMMITTED is the only standard level that allows dirty reads.
   - Strict 2PL prevents dirty reads because write locks are kept until commit.

   </details>

4. **Strict two-phase locking-** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 850]*  
   (a) All locks  
   (b) Only read locks  
   (c) only write locks  
   (d) No locks

   answer: a — All locks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer (exam key): (a) All locks.** In the textbook definition used by Ramakrishnan & Gehrke, a transaction under *strict two-phase locking* keeps **all** of its locks until it commits or aborts. Another common textbook (Silberschatz) keeps only the write locks till the end, so (c) is the other accepted convention.

   The printed question is incomplete, but the options show it asks: *which locks does strict 2PL hold until the transaction ends?*

   **Why it is right**

   A *lock* stops other transactions from using a data item while one transaction works on it. A *shared (read) lock* lets others read but not write. An *exclusive (write) lock* lets nobody else read or write.

   In basic **two-phase locking (2PL)**, a transaction has two phases: a *growing phase* (it only takes locks) and a *shrinking phase* (it only releases locks). Basic 2PL gives serializable schedules, but a transaction may release a write lock before it commits. Then another transaction can read that uncommitted value, and if the first one aborts, the second must be rolled back too. This is a **cascading rollback**.

   **Strict 2PL** fixes this by releasing locks only at commit or abort. In Ramakrishnan & Gehrke (*Database Management Systems*), the rule is: "all locks held by a transaction are released when the transaction is completed". That is option (a).

   **About the other options**

   - **(c) only write locks:** this is how Silberschatz (*Database System Concepts*), GeeksforGeeks and Wikipedia define strict 2PL; they call "hold all locks till commit" **rigorous 2PL**. Under that convention (c) is right, so the question is ambiguous.
   - **(b) Only read locks:** holding read locks alone does not stop other transactions from reading uncommitted writes, so no textbook defines strict 2PL this way.
   - **(d) No locks:** 2PL is a locking protocol; it always uses locks.

   **Remember for the exam**

   | Variant | Locks held till commit/abort | Key property |
   |---|---|---|
   | Basic 2PL | none (release in shrinking phase) | conflict-serializable; cascading rollback possible |
   | Strict 2PL (Silberschatz) | exclusive (write) locks | cascadeless, recoverable |
   | Strict 2PL (Ramakrishnan) = Rigorous 2PL (Silberschatz) | all locks | cascadeless; transactions serialize in commit order |
   | Conservative 2PL | all locks taken before the transaction starts | deadlock-free |

   - Basic, strict and rigorous 2PL can all still deadlock.

   </details>

5. **Which of the following is not a factor in determining the concurrency control behavior of SQL Server?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Lock level  
   b) Transaction isolation level  
   c) Cursor concurrency setting  
   d) Locking hints

   answer: a — Lock level  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Lock level.** Microsoft's documentation says SQL Server's locking behaviour is decided by three settings: the transaction isolation level, the cursor concurrency setting and locking hints. "Lock level" is not one of these settings.

   **Concurrency control** is the set of rules a database uses so that many users can work at the same time without corrupting data. In SQL Server, the locks taken by a statement or a cursor come from:
   - **Transaction isolation level** – set with `SET TRANSACTION ISOLATION LEVEL ...`; it decides how long shared locks are held and which anomalies are allowed.
   - **Cursor concurrency setting** – read-only, optimistic or scroll locks; it decides whether a cursor locks rows as it reads them.
   - **Locking hints** – keywords written in the query, such as `WITH (NOLOCK)`, `WITH (UPDLOCK)` or `WITH (TABLOCK)`, which override the default locking for that table.

   The *granularity* of a lock (row, page or table) is chosen by the engine itself, not by a separate "lock level" setting, so option a is the odd one out.

   Why the other options are wrong:
   - **b) Transaction isolation level** – a real factor.
   - **c) Cursor concurrency setting** – a real factor.
   - **d) Locking hints** – a real factor.

   **Remember for the exam**
   - SQL Server isolation levels: READ UNCOMMITTED, READ COMMITTED (default), REPEATABLE READ, SERIALIZABLE, SNAPSHOT.
   - `NOLOCK` = same as READ UNCOMMITTED for that table, so dirty reads are possible.
   - Cursor concurrency options: READ_ONLY, OPTIMISTIC, SCROLL_LOCKS.
   - Lock escalation: many row/page locks can be turned into one table lock.

   </details>

6. **In a DBMS, when multiple transaction programs update the same database simultaneously, which of the following is a technology that is used to prevent logical contradictions?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Exclusive Control  
   b) Integrity constraint  
   c) Normalization  
   d) Reorganization

   answer: a — Exclusive Control  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Exclusive Control.** Exclusive control (locking) lets only one transaction update a data item at a time, so simultaneous updates cannot leave the database in a contradictory state.

   When two programs update the same record at the same moment, one change can overwrite the other (a *lost update*), and the stored data no longer matches reality. To stop this, the DBMS uses **exclusive control**: before a transaction changes an item, it puts an **exclusive lock** on it. While that lock is held, no other transaction can read or write the item; they must wait. When the first transaction commits and releases the lock, the next one proceeds and sees the correct, updated value.

   Why the other options are wrong:
   - **b) Integrity constraint** – a rule on the data itself (e.g. primary key, NOT NULL, CHECK). It checks values, but it does not coordinate two transactions running at the same time.
   - **c) Normalization** – a table design method that removes redundancy; it has nothing to do with simultaneous updates.
   - **d) Reorganization** – physically rearranging stored data to improve performance.

   **Remember for the exam**
   - Shared lock (S) = read only, many transactions can share it.
   - Exclusive lock (X) = read and write, only one transaction can hold it.
   - S is compatible with S; X is compatible with nothing.
   - Too much exclusive control can cause **deadlock** (two transactions waiting for each other).
   - Exclusive control supports the **Isolation** property of ACID.

   </details>

7. **Which of the below is responsible for controlling the interaction among simultaneous transaction?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Serializable controller  
   b) Concurrency Control Manager  
   c) Transportation management system  
   d) Multiple Access Protocol

   answer: b — Concurrency Control Manager  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Concurrency Control Manager.** The concurrency control manager is the DBMS component that controls how simultaneous transactions interact, so that the database stays consistent.

   When many transactions run at the same time, their reads and writes interleave. The **concurrency control manager** decides which operation may run and when. It grants and releases locks (or checks timestamps), makes a transaction wait when needed, and ensures the final schedule is **serializable**, meaning its result equals some one-after-another order of the same transactions. GeeksforGeeks notes that a badly designed concurrency control manager can even cause starvation, which shows that this component is responsible for scheduling.

   Why the other options are wrong:
   - **a) Serializable controller** – not a real DBMS component; "serializable" is a property of a schedule.
   - **c) Transportation management system** – a logistics software term, unrelated to databases.
   - **d) Multiple Access Protocol** – a networking term (ALOHA, CSMA/CD) for sharing a communication channel.

   **Remember for the exam**
   - Transaction manager / recovery manager → Atomicity and Durability.
   - Concurrency control manager → Isolation.
   - Application programmer + integrity constraints → Consistency.
   - Concurrency control methods: lock-based (2PL), timestamp-based, validation (optimistic), multiversion (MVCC).

   </details>

8. **In strict two phase locking protocol-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) All exclusive mode locks taken by transaction be held until transaction commit  
   b) All exclusive mode locks taken by transaction can be released before transaction commits  
   c) All locks can be released before transaction commits  
   d) None of these

   answer: a — All exclusive mode locks taken by transaction be held until transaction commit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) All exclusive mode locks taken by transaction be held until transaction commit.** That is exactly the extra rule strict 2PL adds to basic two-phase locking.

   In basic **two-phase locking (2PL)**, a transaction may start releasing locks after its lock point, even before it commits. Another transaction might then read data written by a transaction that later aborts. That reader must also be rolled back, which can chain on to more transactions; this is a **cascading rollback**. **Strict 2PL** stops this by keeping every **exclusive (write) lock** until the transaction commits or aborts. No one can see uncommitted writes, so schedules are **cascadeless** and recoverable. Shared (read) locks may still be released earlier.

   Why the other options are wrong:
   - **b)** Releasing exclusive locks before commit is what basic 2PL allows; it is exactly what strict 2PL forbids.
   - **c)** Releasing all locks before commit is again the basic behaviour and allows cascading rollbacks.
   - **d) None of these** – wrong, because (a) is correct.

   **Remember for the exam**

   | Protocol | Locks held until commit | Main gain |
   |---|---|---|
   | Basic 2PL | none required | conflict-serializable |
   | Strict 2PL | exclusive locks | no cascading rollback |
   | Rigorous 2PL | all locks | serialization order = commit order |
   | Conservative 2PL | locks taken before start | no deadlock |

   </details>

9. **A shared lock allows which of the following type of transaction to occur?** *[Combined Bank Maintenance Engineer 2018 compact it 224 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) Delete  
   B) Insert  
   C) Read  
   D) Update

   answer: C — Read  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Read.** A shared lock (S-lock) allows a transaction only to read a data item; other transactions can also hold shared locks on it, but nobody can write it.

   DBMSs use two basic lock modes:
   - **Shared lock (S)** – "I am only reading." Many transactions can hold an S-lock on the same item at the same time, because reading does not change data.
   - **Exclusive lock (X)** – "I am changing it." Only one transaction can hold it, and it allows both reading and writing.

   Insert, update and delete all change the data, so they need an exclusive lock. Only the read operation is possible under a shared lock.

   Why the other options are wrong:
   - **A) Delete**, **B) Insert**, **D) Update** – all modify data, so they need an exclusive (X) lock, not a shared one.

   **Remember for the exam**

   Lock compatibility matrix:

   | Held \ Requested | S | X |
   |---|---|---|
   | S | Yes | No |
   | X | No | No |

   - S-lock = read lock; X-lock = write lock.
   - Upgrading S → X happens in the growing phase of 2PL; downgrading X → S happens in the shrinking phase.
   - An exclusive lock blocks every other lock on that item.

   </details>

10. **Which of the following locks the item from access of any type?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Implicit lock  
   b. Explicit lock  
   c. Exclusive lock  
   d. Shared lock

   answer: c — Exclusive lock  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Exclusive lock.** An *exclusive lock* (X-lock, or write lock) lets only the transaction holding it read and write the item; every other transaction is blocked from any kind of access (no read, no write) until the lock is released.

   A **lock** is a flag that a transaction puts on a data item to control who else may use it at the same time. This is how a DBMS does *concurrency control* (keeping many simultaneous transactions safe). There are two main lock modes:

   - **Shared lock (S-lock, read lock):** the holder may only read. Many transactions can hold an S-lock on the same item together.
   - **Exclusive lock (X-lock, write lock):** the holder may read and write. No other transaction can get any lock on that item.

   **Lock compatibility matrix**

   | Held \ Requested | Shared (S) | Exclusive (X) |
   |---|---|---|
   | Shared (S) | granted | wait |
   | Exclusive (X) | wait | wait |

   **Why the other options are wrong**

   - **a. Implicit lock** is a lock the DBMS places automatically (for example, on a row being updated). The word describes *how* the lock is set, not how strict it is.
   - **b. Explicit lock** is a lock the user asks for with a command such as `LOCK TABLE`. Again, it describes how the lock is set.
   - **d. Shared lock** still lets other transactions read the item, so it does not block access of every type.

   **Remember for the exam**

   - S-lock = read only, many holders; X-lock = read + write, one holder.
   - **Two-Phase Locking (2PL):** a growing phase (only get locks) then a shrinking phase (only release locks); it ensures conflict serializability.
   - **Strict 2PL** holds all X-locks until commit/abort, avoiding cascading rollbacks.
   - 2PL can still cause **deadlock**.

   </details>

## PL/SQL & Triggers (9)

1. **(a) Create an example of a trigger.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 232]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** A *trigger* is a stored block of SQL that the database runs **automatically** when a chosen event (INSERT, UPDATE or DELETE) happens on a table. Example (MySQL syntax): every time a new employee is inserted, record it in an audit table.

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

   CREATE TRIGGER trg_log
   AFTER INSERT ON employee
   FOR EACH ROW
   INSERT INTO audit_log(emp_id, action, ts)
   VALUES (NEW.id, 'INSERT', NOW());
   ```

   **How it works:**

   - `CREATE TRIGGER trg_log` — gives the trigger a name.
   - `AFTER INSERT ON employee` — the *timing* (AFTER) and *event* (INSERT) on the table it watches.
   - `FOR EACH ROW` — the body runs once for every inserted row (a *row-level* trigger).
   - `NEW.id` — `NEW` holds the values of the row just inserted. (`OLD` holds the previous values in UPDATE and DELETE triggers.)

   Test it:

   ```sql
   INSERT INTO employee VALUES (101, 'Rahim', 50000);
   SELECT * FROM audit_log;
   -- one row: emp_id = 101, action = 'INSERT', ts = current time
   ```

   No application code wrote to `audit_log`; the trigger did it.

   **A second common example** — a `BEFORE` trigger that blocks bad data:

   ```sql
   CREATE TRIGGER trg_check_salary
   BEFORE INSERT ON employee
   FOR EACH ROW
   BEGIN
       IF NEW.salary < 0 THEN
           SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Salary cannot be negative';
       END IF;
   END;
   ```

   **Remember for the exam:**

   | Point | Detail |
   |---|---|
   | Timing | BEFORE (validate/modify data), AFTER (logging, updating other tables), INSTEAD OF (on views) |
   | Events | INSERT, UPDATE, DELETE (DML triggers); CREATE/ALTER/DROP (DDL triggers) |
   | Level | row-level (FOR EACH ROW) or statement-level |
   | Old/new values | `NEW` and `OLD` in MySQL/Oracle/PostgreSQL; `inserted` and `deleted` tables in SQL Server |
   | Uses | audit logs, enforcing business rules, keeping summary tables updated |

   - A trigger cannot be called directly like a stored procedure; it fires only on its event.

   </details>

2. **What are the different events in Triggers?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) Define, Create  
   b) Drop, Comment  
   c) Insert, Update, Delete  
   d) Select, Commit

   answer: c — Insert, Update, Delete  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Insert, Update, Delete.** A DML trigger fires automatically when an INSERT, UPDATE or DELETE statement runs on its table (or view).

   A **trigger** is a stored block of code that the database runs by itself when a certain *event* happens. You do not call a trigger; the event calls it. For ordinary table triggers, the events are the three **DML** (*Data Manipulation Language*) statements that change data: `INSERT`, `UPDATE` and `DELETE`. One trigger can listen to one of them or to several, for example:

   ```sql
   CREATE OR REPLACE TRIGGER trg_audit
   AFTER INSERT OR UPDATE OR DELETE ON employees
   FOR EACH ROW
   BEGIN
     INSERT INTO audit_log VALUES (SYSDATE, USER);
   END;
   ```

   Why the other options are wrong:
   - **a) Define, Create** – "Define" is not a SQL statement event; CREATE is DDL, not a DML trigger event.
   - **b) Drop, Comment** – these are DDL statements; they are not the standard trigger events asked about here.
   - **d) Select, Commit** – SELECT only reads data, and COMMIT ends a transaction; neither fires a DML trigger.

   **Remember for the exam**
   - Timing: **BEFORE**, **AFTER**, **INSTEAD OF** (INSTEAD OF is for views).
   - Level: **row-level** (`FOR EACH ROW`, runs once per affected row) vs **statement-level** (runs once per statement).
   - Inside a row trigger, Oracle uses `:OLD` and `:NEW` to see the old and new values.
   - Oracle also has DDL triggers (CREATE, ALTER, DROP) and database event triggers (LOGON, STARTUP), but the classic answer for "trigger events" is INSERT, UPDATE, DELETE.

   </details>

3. **How can you generate debugging output from PL/SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) DBMS_SQL  
   b) DBMS_OUTPUT  
   c) DBMS_PIPE  
   d) DBMS_LOB

   answer: b — DBMS_OUTPUT  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) DBMS_OUTPUT.** Oracle's DBMS_OUTPUT package lets PL/SQL code send messages to a buffer that the client shows on screen; Oracle documents it as especially useful for displaying PL/SQL debugging information.

   **PL/SQL** is Oracle's procedural extension of SQL. To see what a block is doing (for example, the value of a variable), you print it with `DBMS_OUTPUT.PUT_LINE`:

   ```sql
   SET SERVEROUTPUT ON;
   DECLARE
     v_total NUMBER := 50;
   BEGIN
     DBMS_OUTPUT.PUT_LINE('Total = ' || v_total);
   END;
   /
   ```

   Output is disabled by default, so in SQL*Plus you first run `SET SERVEROUTPUT ON`. The messages appear only after the block finishes.

   Why the other options are wrong:
   - **a) DBMS_SQL** – used to run *dynamic* SQL (SQL built as a string at run time).
   - **c) DBMS_PIPE** – lets two sessions in the same instance send messages to each other through a pipe.
   - **d) DBMS_LOB** – works with large objects (BLOB, CLOB, BFILE).

   **Remember for the exam**
   - `DBMS_OUTPUT.PUT_LINE` = print a line; `PUT` = print without newline; `GET_LINE` = read from the buffer.
   - `UTL_FILE` = read and write operating-system text files from PL/SQL.
   - `DBMS_JOB` / `DBMS_SCHEDULER` = schedule jobs.
   - `DBMS_LOCK` = user-defined locks and `SLEEP`.

   </details>

4. **What is GET_BLOCK property?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Restricted procedure  
   b) Unrestricted procedure  
   c) Library function  
   d) None of the above

   answer: b — Unrestricted procedure  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Unrestricted procedure.** In Oracle Forms, GET_BLOCK_PROPERTY is an **unrestricted** built-in, so it can be called from any trigger, including navigation triggers.

   **Oracle Forms** is a tool for building data-entry screens. A **block** in a form is a group of items, usually linked to one database table. `GET_BLOCK_PROPERTY` returns information about a block, such as its current record, its query status or its WHERE clause. You call it once for each property you want.

   Oracle Forms divides its built-in subprograms into two groups:
   - **Restricted** built-ins cause navigation (moving the cursor between items, records or blocks), for example `GO_BLOCK` or `NEXT_RECORD`. They are not allowed in navigation triggers such as PRE-TEXT-ITEM or POST-BLOCK.
   - **Unrestricted** built-ins do not cause navigation, so they can be used in any trigger. GET_BLOCK_PROPERTY only reads a value, so it is unrestricted.

   Note: Oracle's reference strictly calls it an "unrestricted *function*" (it returns a value), but among the given options (b) is the one that matches.

   Why the other options are wrong:
   - **a) Restricted procedure** – it causes no navigation, so it is not restricted.
   - **c) Library function** – it is a built-in of Forms, not a function from an attached PL/SQL library.
   - **d) None of the above** – wrong, because (b) is the matching choice.

   **Remember for the exam**
   - Restricted (navigational) built-ins: GO_BLOCK, GO_ITEM, NEXT_RECORD, EXECUTE_QUERY.
   - Unrestricted built-ins: GET_BLOCK_PROPERTY, SET_ITEM_PROPERTY, GET_ITEM_PROPERTY, MESSAGE.
   - `SET_BLOCK_PROPERTY` changes a block property; `GET_BLOCK_PROPERTY` reads one.

   </details>

5. **Which is not the UTL_FILE function-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) FOPEN()  
   b) File_Close()  
   c) FCOPY  
   d) FFLUSH()

   answer: b — File_Close()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) File_Close().** Oracle's UTL_FILE package has no subprogram called File_Close; the procedure that closes a file is named **FCLOSE**.

   **UTL_FILE** is an Oracle package that lets PL/SQL code read and write text files on the database server's operating system. Its subprogram names all start with F for "file": `FOPEN` opens a file and returns a file handle, `FCLOSE` closes it, `FCOPY` copies part of a file to a new file, and `FFLUSH` writes any pending output to disk.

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

   Why the other options are wrong:
   - **a) FOPEN()** – a real UTL_FILE function; it opens a file.
   - **c) FCOPY** – a real UTL_FILE procedure; it copies lines from one file to a new file.
   - **d) FFLUSH()** – a real UTL_FILE procedure; it forces buffered data to be written.

   **Remember for the exam**
   - Other UTL_FILE members: `FCLOSE_ALL`, `FREMOVE` (delete), `FRENAME`, `GET_LINE` (read), `PUT_LINE` (write), `IS_OPEN`, `FSEEK`.
   - FOPEN open modes: `'r'` read, `'w'` write, `'a'` append.
   - The file location is given as an Oracle DIRECTORY object.

   </details>

6. **________ is a statement that is executed automatically by the system.** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Trigger constraint  
   B) Assertion  
   C) Durability  
   D) Integrity

   answer: A — Trigger constraint  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Trigger constraint.** The statement that the system executes automatically is a **trigger**; option A is the one that names it.

   A **trigger** is a stored program that the DBMS runs **automatically** when a specified event happens, such as an INSERT, UPDATE or DELETE on a table. The user never calls it directly; the event "fires" it. Silberschatz's textbook defines it as a statement that the system executes automatically as a side effect of a modification to the database. Triggers are used for auditing changes, keeping derived values up to date and enforcing complex business rules.

   A trigger is described by the **ECA** model: **E**vent (what fires it), **C**ondition (when it should act) and **A**ction (what it does).

   Why the other options are wrong:
   - **B) Assertion** – a condition the database must always satisfy (`CREATE ASSERTION`). The DBMS checks it, but it is not a statement that performs actions.
   - **C) Durability** – an ACID property: once committed, changes survive crashes.
   - **D) Integrity** – a general goal (correct, consistent data), not a statement.

   **Remember for the exam**
   - Trigger timing: BEFORE, AFTER, INSTEAD OF (views).
   - Trigger level: row-level (`FOR EACH ROW`) or statement-level.
   - Assertion = rule checked automatically; Trigger = action executed automatically.
   - Too many triggers make the database slow and hard to debug.

   </details>

7. **------- is a statement that is executed automatically by the system.** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Trigger  
   (b) Assertion  
   (c) Durability  
   (d) Integrity constraint

   answer: a — Trigger  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Trigger.** A trigger is a statement that the database system executes automatically when a certain change happens to the database.

   A **trigger** is a stored program that the DBMS runs **automatically** when a specified event happens, such as an INSERT, UPDATE or DELETE on a table. The user never calls it directly; the event "fires" it. Silberschatz's textbook defines it as a statement that the system executes automatically as a side effect of a modification to the database. Triggers are used for auditing changes, keeping derived values up to date and enforcing complex business rules.

   A trigger is described by the **ECA** model: **E**vent (what fires it), **C**ondition (when it should act) and **A**ction (what it does).

   Why the other options are wrong:
   - **(b) Assertion** – a condition that the database must always satisfy (`CREATE ASSERTION`). It is checked, not executed as an action.
   - **(c) Durability** – the ACID property that committed changes are permanent, even after a crash.
   - **(d) Integrity constraint** – a rule such as PRIMARY KEY, NOT NULL or CHECK that limits which values are allowed; it does not run code.

   **Remember for the exam**
   - Trigger events: INSERT, UPDATE, DELETE (DML); Oracle also supports DDL and system event triggers.
   - Trigger timing: BEFORE, AFTER, INSTEAD OF (for views).
   - Row-level trigger runs once per row; statement-level trigger runs once per statement.
   - Assertion = automatically checked rule; Trigger = automatically executed action.

   </details>

8. **What does a COMMIT statement do to a CURSOR?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) Open the cursor  
   B) Fetch the cursor  
   C) Close the cursor  
   D) None of this

   answer: C — Close the cursor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Close the cursor.** When a transaction is committed, the open cursors of that transaction are closed (unless the cursor was declared `WITH HOLD`).

   A **cursor** is a pointer that lets a program walk through the rows of a query result one by one: you `OPEN` it, `FETCH` rows from it, and `CLOSE` it. A cursor belongs to the current **transaction**. A `COMMIT` ends that transaction: it saves the changes permanently and releases the locks. Because the transaction is over, the database also closes the cursors opened in it. IBM Db2, Informix and SQL Anywhere documentation all state that a COMMIT closes every open cursor that was not declared WITH HOLD. A `WITH HOLD` cursor is the exception; it stays open after the commit so the program can continue fetching.

   Why the other options are wrong:
   - **A) Open the cursor** – opening is done only by the `OPEN` statement (or a cursor FOR loop).
   - **B) Fetch the cursor** – fetching rows is done by `FETCH`, not by COMMIT.
   - **D) None of this** – wrong, since the standard answer is that COMMIT closes the cursor.

   **Remember for the exam**
   - Cursor steps: DECLARE → OPEN → FETCH → CLOSE.
   - COMMIT: saves changes, releases locks, closes non-hold cursors.
   - ROLLBACK: undoes changes and closes cursors (even WITH HOLD ones in most systems).
   - Oracle cursor attributes: `%FOUND`, `%NOTFOUND`, `%ROWCOUNT`, `%ISOPEN`.
   - Implicit cursor = created by Oracle for every DML/SELECT INTO; explicit cursor = declared by the programmer.

   </details>

9. **Which of the following protocol is an SQL trigger support by oracle?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   A) Before  
   B) Instead of  
   C) After  
   D) All of the above

   answer: D — All of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) All of the above.** Oracle supports BEFORE, AFTER and INSTEAD OF triggers.

   The *timing point* of a trigger tells when it runs compared to the triggering statement:
   - **BEFORE** – runs before the INSERT, UPDATE or DELETE is applied. Good for checking or changing the new values first.
   - **AFTER** – runs after the statement has changed the data. Good for auditing and logging.
   - **INSTEAD OF** – runs *in place of* the statement. Oracle allows it on **views**, so you can make a complex view (for example, a join view) updatable by writing your own INSERT/UPDATE/DELETE logic.

   Since all three are supported, "All of the above" is the correct choice.

   ```sql
   CREATE OR REPLACE TRIGGER trg_emp_view
   INSTEAD OF INSERT ON emp_dept_view
   FOR EACH ROW
   BEGIN
     INSERT INTO emp(id, name) VALUES (:NEW.id, :NEW.name);
   END;
   ```

   Why the other options are wrong:
   - **A) Before**, **B) Instead of**, **C) After** – each one alone is only part of the answer.

   **Remember for the exam**
   - Oracle firing order: BEFORE statement → BEFORE row → AFTER row → AFTER statement.
   - INSTEAD OF triggers are row-level and are defined on views.
   - `:OLD` and `:NEW` give the old and new row values in row triggers.
   - Compound trigger (Oracle 11g+) combines several timing points in one trigger.

   </details>

## Indexing & Query Optimization (8)

1. **Bitmap indexes are particularly well-suited for:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) High-cardinality columns  
   (b) Low-cardinality columns  
   (c) large text fields  
   (d) JSON

   answer: b — Low-cardinality columns  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Low-cardinality columns.** A bitmap index keeps one bit-string for each distinct value, so it is small and fast only when a column has few distinct values.

   **Cardinality** means the number of distinct values in a column. *Low cardinality* = few distinct values (gender, marital status, yes/no flag); *high cardinality* = many distinct values (national ID, phone number).

   A **bitmap index** stores, for each distinct value, a string of bits with one bit per row: 1 if the row has that value, 0 otherwise. For a `gender` column with values M and F, there are only two bitmaps. Conditions such as `gender = 'F' AND status = 'Married'` are answered by a fast bitwise AND of the bitmaps. If the column had a million distinct values, it would need a million bitmaps, which is wasteful. Oracle's documentation says bitmap indexes give the most benefit when the number of distinct values is small compared with the number of rows.

   Why the other options are wrong:
   - **(a) High-cardinality columns** – these are better served by a **B-tree** index.
   - **(c) Large text fields** – these need a full-text (inverted) index.
   - **(d) JSON** – JSON documents use special JSON/search indexes, not bitmaps.

   **Remember for the exam**

   | Index | Best for | Typical system |
   |---|---|---|
   | Bitmap | low cardinality, read-mostly data | data warehouse (OLAP) |
   | B-tree / B+ tree | high cardinality, range queries | OLTP |
   | Hash | equality search (`=`) only | — |

   - Bitmap indexes are costly to update, so they suit data warehouses, not busy OLTP tables.

   </details>

2. **Which one make data access from a database faster?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 340], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
    (a) Indexing  
    (b) Normalization  
    (c) Denormalization  
    (d) All of the above  

   answer: a — Indexing  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Indexing.** An index gives the database a direct path to the rows it needs, so it does not have to scan the whole table.

   An **index** works like the index at the back of a book. Each entry holds a **search key** (a column value) and a **pointer** to where the matching row is stored on disk. Indexes are usually kept as a B+ tree, so a lookup touches only a few disk blocks instead of every block of the table. This makes SELECT queries and WHERE filters much faster.

   Why the other options are wrong:
   - **(b) Normalization** – splits data into more tables to remove redundancy and update anomalies. It improves data quality, but queries often need more joins, so it does not make reading faster.
   - **(c) Denormalization** – adds some redundancy to avoid joins. It can speed up specific reports, but it is a design trade-off, not the standard technique for faster access, and it makes updates harder.
   - **(d) All of the above** – wrong, because normalization does not speed up access.

   **Remember for the exam**
   - Index cost: extra disk space, and slower INSERT, UPDATE and DELETE (the index must be updated too).
   - Primary (clustered) index: the table is sorted on the key; only one per table.
   - Secondary (non-clustered) index: a separate structure; many per table.
   - Dense index = an entry for every record; sparse index = an entry for only some records (one per block).
   - Primary key and UNIQUE constraints automatically create an index.

   </details>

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

3. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*  
   a) Heap file organization  
   b) Sequential file organization  
   c) Hashing file organization  
   d) Multi-table Clustering file organization

   answer: d — Multi-table Clustering file organization  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

4. **Which of the following is correct for the Create index command?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Insert index index_name on table_name  
   b) Insert index index_name on database_name;  
   c) Create index index_name on database_name;  
   d) Create index index_name on table_name;

   answer: d — Create index index_name on table_name;  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Create index index_name on table_name;** An index is created with the `CREATE INDEX` statement and it is always built on a table (and its columns), not on a whole database.

   The full standard syntax names the column (or columns) too:

   ```sql
   CREATE INDEX idx_emp_name ON employees (last_name);
   CREATE UNIQUE INDEX idx_emp_email ON employees (email);
   CREATE INDEX idx_emp_dept_sal ON employees (dept_id, salary);
   DROP INDEX idx_emp_name;
   ```

   Option d is the only one that uses the right keyword (`CREATE`) and the right target (a table). The question's options leave out the column list, so d is the best match.

   Why the other options are wrong:
   - **a) Insert index ... on table_name** – `INSERT` adds rows to a table; it cannot create an index.
   - **b) Insert index ... on database_name** – wrong keyword and wrong target.
   - **c) Create index ... on database_name** – right keyword, but an index cannot be created on a database; it belongs to a table.

   **Remember for the exam**
   - `CREATE UNIQUE INDEX` also stops duplicate values.
   - An index on two or more columns is a **composite** index.
   - `DROP INDEX` syntax differs: Oracle/PostgreSQL use `DROP INDEX name;`, SQL Server uses `DROP INDEX name ON table;`, MySQL uses `ALTER TABLE t DROP INDEX name;`.
   - Indexes speed up reads but slow down INSERT, UPDATE and DELETE.

   </details>

5. **Database index speeds up-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Select queries  
   b) Where clauses  
   c) Update query  
   d) Both a and b

   answer: d — Both a and b  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Both a and b.** An index speeds up data retrieval, so it helps SELECT queries and the WHERE conditions that filter rows.

   An **index** is a sorted structure (usually a B+ tree) that stores column values with pointers to the rows. When a query says `SELECT * FROM student WHERE roll = 105`, the DBMS can look up 105 in the index and jump straight to the row, instead of reading the whole table (a *full table scan*). So both the SELECT statement and its WHERE clause run faster. Indexes also help `ORDER BY`, `GROUP BY` and join conditions on the indexed columns.

   Why the other options are wrong:
   - **c) Update query** – an UPDATE must change the table *and* every index on the changed columns, so indexes usually make updates slower. (An index can help an UPDATE find its rows through its WHERE clause, but the classic answer is that indexes speed up reads, not writes.)
   - **a)** and **b)** alone are each only half of the answer.

   **Remember for the exam**
   - Indexes help: SELECT, WHERE, JOIN, ORDER BY, GROUP BY.
   - Indexes hurt: INSERT, UPDATE, DELETE (index maintenance) and disk space.
   - Avoid indexes on small tables, on columns that change very often, and on columns with very few values (unless using a bitmap index).
   - A query with `LIKE '%abc'` (leading wildcard) usually cannot use a normal index.

   </details>

6. **Which of the following index is automatically created by the database server when an object is created?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Implicit  
   b) Single column  
   c) Unique  
   d) composite

   answer: a — Implicit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Implicit.** Implicit indexes are indexes that the database server creates automatically when an object is created, for example when a table has a PRIMARY KEY or UNIQUE constraint.

   When you write:

   ```sql
   CREATE TABLE student (
     roll  INT PRIMARY KEY,
     email VARCHAR(50) UNIQUE
   );
   ```

   you never wrote `CREATE INDEX`, but the DBMS still builds a unique index on `roll` and another on `email`. It needs these indexes to check quickly that no duplicate value is inserted. Because they are created "silently" by the system, they are called **implicit indexes**. Oracle, PostgreSQL, SQL Server, MySQL and SQLite all do this.

   Why the other options are wrong:
   - **b) Single column** – an index on one column; you create it yourself with CREATE INDEX.
   - **c) Unique** – an index that forbids duplicates. Implicit indexes are often unique, but a unique index can also be created by hand, so "unique" does not mean "automatic".
   - **d) Composite** – an index on two or more columns, normally created by the user.

   **Remember for the exam**
   - Types of index by columns: single-column, composite (multi-column).
   - Types by values: unique, non-unique.
   - Types by creation: implicit (automatic) vs explicit (`CREATE INDEX`).
   - A FOREIGN KEY does **not** automatically get an index in Oracle or PostgreSQL (MySQL InnoDB does create one).

   </details>

7. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   a) Heap file organization  
   b) Sequential file organization  
   c) Hashing file organization  
   d) Clustering file organization

   answer: d — Clustering file organization  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Clustering file organization.** Clustering file organization stores related records of different relations in the same disk block.

   In a normal file, each table (relation) is stored in its own set of blocks. In a **clustering file organization** (also called a **multi-table clustering** or *cluster file*), records of two or more tables that are often joined are stored **together in the same block**, grouped by a common column called the **cluster key**. For example, a department row is stored right next to the employee rows of that department. A join between DEPARTMENT and EMPLOYEE then needs far fewer disk reads, because the matching rows are already side by side. Oracle calls this a *table cluster*.

   ![Department and employee records stored together and grouped by the cluster key DEP_ID](images/database-cluster-file-cluster-key.webp)
   *Figure: Cluster file organization with DEP_ID as the cluster key. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **a) Heap file organization** – a new record goes anywhere there is free space; related records are not grouped.
   - **b) Sequential file organization** – records of one file are kept sorted by a key; different tables are not mixed.
   - **c) Hashing file organization** – a hash function on one key chooses the bucket for each record of one file.

   **Remember for the exam**

   | File organization | How records are placed | Best for |
   |---|---|---|
   | Heap (pile) | anywhere there is space | bulk loading, full scans |
   | Sequential | sorted by a search key | reading in key order |
   | Hash | block chosen by a hash function on a key | equality search (`=`) |
   | Clustering (multi-table) | related records of several tables in the same block | frequent joins |

   - Drawback of clustering: a query on only one of the tables becomes slower, because its rows are spread among rows of the other table.
   - Clusters can be **indexed clusters** or **hash clusters**.

   </details>

8. **What is the role of an index in a database?** *[49th Special BCS nipu bhai mcq 365], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) To store large binary objects  
   (b) To store data integrity constraints  
   (c) To boost the speed of data retrieval operations  
   (d) To group the related table together

   answer: c — To boost the speed of data retrieval operations  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) To boost the speed of data retrieval operations.** An index is a separate data structure that lets the DBMS find rows quickly without scanning the whole table.

   Each index entry has two parts: a **search key** (a copy of a column value) and a **data reference** (a pointer to the disk block where the row with that value is stored). The entries are kept sorted, usually in a B+ tree, so the DBMS can find a key in a few steps, just like using the index at the back of a book instead of reading every page.

   ![An index entry made of a search key and a data reference pointer](images/database-index-structure-search-key-pointer.webp)
   *Figure: Structure of an index entry – search key plus data reference. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) To store large binary objects** – images and files are stored as BLOB/CLOB columns, not in indexes.
   - **(b) To store data integrity constraints** – constraints are kept in the data dictionary. A PRIMARY KEY or UNIQUE constraint may *use* an index to check duplicates, but the index's role is fast lookup.
   - **(d) To group related tables together** – that is a **cluster**, a different storage structure.

   **Remember for the exam**
   - Ordered indexes: primary (clustered), secondary (non-clustered), dense, sparse, multilevel.
   - Hash index: fast for `=` searches, useless for ranges.
   - B+ tree index: good for both `=` and range (`BETWEEN`, `<`, `>`).
   - Cost of indexes: extra storage and slower INSERT/UPDATE/DELETE.

   </details>

## Database Fundamentals & SQL (6)

1. **(b) Consider the following tables: Customer(customerID, name), Accounts(accountID, customerID), Orders (orderID, accountID, orderAmount). Write an SQL query to display customerID, name, and total order amount of all customers whose total order amount is greater than 5000.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 232]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** join the three tables, group by customer, and filter the groups with HAVING.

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

   How it works, step by step:
   - Step 1: `Customer JOIN Accounts` matches each customer with every account they own, using `customerID`.
   - Step 2: `JOIN Orders` matches each account with every order placed from it, using `accountID`. Now each row is one order, with its customer's ID and name next to it.
   - Step 3: `GROUP BY c.customerID, c.name` collapses all order rows of one customer into a single group.
   - Step 4: `SUM(o.orderAmount)` adds up the order amounts inside each group.
   - Step 5: `HAVING SUM(o.orderAmount) > 5000` keeps only the groups whose total is above 5000.

   Quick test: if customer 1 has two accounts with orders of 3000 and 2500, the total is 5500, so customer 1 appears. A customer with orders of 4000 and 500 (total 4500) does not appear.

   Why HAVING and not WHERE? `WHERE` filters single rows **before** grouping, so it cannot see a SUM. `HAVING` filters **groups after** the aggregate is calculated. Writing `WHERE SUM(o.orderAmount) > 5000` is an error.

   **Remember for the exam**
   - Logical order of a query: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
   - Every non-aggregated column in SELECT must appear in GROUP BY (here `customerID` and `name`).
   - Aggregate functions: SUM, COUNT, AVG, MIN, MAX.
   - Use `LEFT JOIN` if customers without any orders must also be listed (they would show a NULL total).

   </details>

2. **একটি ডাটাবেসে Employee টেবিল থেকে ঐ সমস্ত Employee খুঁজে বের করার SQL Command লিখুন যাদের নামের শুরুতে A এবং শেষে Y রয়েছে?** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 476]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:**

   ```sql
   SELECT *
   FROM Employee
   WHERE name LIKE 'A%Y';
   ```

   The `LIKE` operator compares a text column with a **pattern**. Two wildcard characters are used in patterns:
   - `%` means "any number of characters, including none".
   - `_` means "exactly one character".

   So `'A%Y'` means: the first character is `A`, then anything (or nothing), and the last character is `Y`. Names such as "Ashley", "Anthony" or "AY" match; "Mary" (does not start with A) and "Arif" (does not end with Y) do not.

   Case sensitivity: in MySQL, SQL Server (default settings) and SQLite, LIKE ignores letter case, so 'A%Y' also matches "Aronny". In Oracle and PostgreSQL, LIKE is case-sensitive, so a name ending in lowercase "y" will not match 'A%Y'. To be safe there, write:

   ```sql
   SELECT * FROM Employee WHERE UPPER(name) LIKE 'A%Y';
   ```

   **Remember for the exam**

   | Pattern | Meaning |
   |---|---|
   | `'A%'` | starts with A |
   | `'%Y'` | ends with Y |
   | `'%an%'` | contains "an" anywhere |
   | `'_a%'` | second letter is a |
   | `'A___'` | starts with A and has exactly 4 letters |

   - `NOT LIKE` gives the opposite result.
   - PostgreSQL has `ILIKE` for a case-insensitive match.

   </details>

3. **b) MySql এর সাথে Database Connection করার জন্য PHP তে কোড লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

4. **Write the following queries** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 441]]*  
   (a) Write an SQL query to show the top 10 highest marks from the Result table.  
   (b) Write an SQL query to show the number of male and female students who passed, individually.  
   (c) Write an SQL query to show the absent students in the Result table.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

5. **See the following relation and answer the following question. Servers (ID, DaysRunning, OsName, RamCapacity);** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 400-401]]*  
   a) Create table name Servers with attributes ID, DaysRunning, OsName, RamCapacity.  
   b) Write SQL query to update the server to Unix where the RamCapacity than 16GB.  
   c) Write SQL query to select the OSName for which Servers are running more than 365 days.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

6. **Below relations are given, Employee (employee_id, name, salary, department) Leave (employee_id, date, reason, no_leaves) Holiday (Date, description)** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 355]]*  
   i. Retrieve the names and salaries of all employees who work in the 'Sales' department.  
   ii. write query to show all employee's leave count.  
   iii. Write query to show employees who are in 'HR' department and have taken at least 5 leaves.

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

## SQL Joins (6)

1. **Which SQL join returns only rows that satisfy the join condition in** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) LEFT JOIN  
   (b) RIGHT JOIN  
   (c) FULL OUTER JOIN  
   (d) INNER JOIN

   answer: d — INNER JOIN  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

2. **Which of the following statements correctly explains the function of SQL's JOIN clause?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) It combines rows from two or more tables based on related columns  
   (b) It groups records with identical values in specified columns  
   (c) It retrieves only records that satisfy a given condition  
   (d) It deletes redundant rows from a result set

   answer: a — It combines rows from two or more tables based on related columns  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

3. **Which join is used to include non-matching records in the output?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

4. **What type of join in needed when you wish to include rows that do not have matching values?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) Equal join  
   b) Natural join  
   c) Outer join  
   d) Inner join

   answer: c — Outer join  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

5. **What type of join is needed when you wish to include rows that do not have matching values?** *[NPCBL (Software) 2023 nipu bhai mcq 366], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912], [nipu bhai mcq 741]*  
   (a) Equal join  
   (b) Natural join  
   (c) Outer join  
   (d) Inner join

   answer: c — Outer join  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Outer join.** An outer join keeps the rows that have no matching value in the other table and fills the missing columns with `NULL`.

   **Why it is right**

   Think of a `Student` table and an `Enrollment` table. Some students have not enrolled in any course. An inner join would hide those students. An outer join keeps them:

   ```sql
   SELECT s.name, e.course_id
   FROM Student s
   LEFT OUTER JOIN Enrollment e ON s.id = e.student_id;
   ```

   A student with no enrollment still appears, with `course_id = NULL`. LEFT keeps unmatched rows of the left table, RIGHT keeps those of the right table, and FULL keeps unmatched rows of both.

   **Why the other options are wrong**

   - (a) Equal join (equi join) — joins with an `=` condition and returns only matching rows.
   - (b) Natural join — joins automatically on same-named columns; unmatched rows are dropped.
   - (d) Inner join — returns only rows that match in both tables.

   **Remember for the exam**

   | Join | Matching rows | Unmatched left rows | Unmatched right rows |
   |---|---|---|---|
   | Inner / Equi / Natural | yes | no | no |
   | Left outer | yes | yes | no |
   | Right outer | yes | no | yes |
   | Full outer | yes | yes | yes |

   - `LEFT JOIN` and `LEFT OUTER JOIN` are the same thing; the word OUTER is optional.

   </details>

6. **Which type of JOIN operation in SQL command is used to returns that do not have matching values?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Natural Join  
   b) EQUI Join  
   c) Outer Join  
   d) All of the above

   answer: c — Outer Join  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

## Database Connectivity (JDBC/ODBC) (5)

1. **Embedded SQL is which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Hard-coded SQL statements in a program language such as Java.  
   b) The process of making an application capable of generating specific SQL code on the fly  
   c) Hard-coded SQL statements in a procedure.  
   d) Hard-coded SQL statements in a trigger.

   answer: a — Hard-coded SQL statements in a program language such as Java.  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

2. **The Application program interface in a two-tier architecture DBMS is provided by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Close module connectivity  
   b) Open module connectivity  
   c) Open database connectivity  
   d) Close database connectivity

   answer: c — Open database connectivity  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

3. **A major challenge in mixing SQL with a general-purpose language is mismatching in the** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*  
   A) Definition of data  
   B) Manipulation of data  
   C) Execution of data  
   D) Output of data

   answer: B — Manipulation of data  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

4. **Once connection is set up, program can send SQL commands to database by using** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) SQLExcelConn  
   B) SQLDirect  
   C) SQLExcelDirect  
   D) SQLConnect

   answer: C — SQLExcelDirect  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

5. **In your program you want to use the JDBC-ODBC bridge drive. What code do you use?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Class.callName("sun.jdbc.odbc.jdbcOdbcDriver")  
   b. Class.forName("sun.jdbc.odbc.JdbcOdbcDriver")  
   c. Class.callFunc("JdbcOdbcDriver")  
   d. Class.Name.init("sun.jdbc.odbc.JdbcOdbcDriver")

   answer: b — Class.forName("sun.jdbc.odbc.JdbcOdbcDriver")  

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>
