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

2. **Which SQL command retrieves data from a database?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) UPDATE  
   (b) DELETE  
   (c) SELECT  
   (d) INSERT

3. **Which SQL clause filters grouped results based on an aggregate condition?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) WHERE  
   (b) ORDER BY  
   (c) HAVING  
   (d) DISTINCT

4. **Which SQL statement removes all rows from a table while retaining the table structure?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) DROP TABLE  
   (b) TRUNCATE TABLE  
   (c) ALTER TABLE  
   (d) CREATE TABLE

5. **If you want to sort the results of a student list query based on their GPA from highest to lowest, which clause would you append?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 352], [Combined Bank Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) GROUP BY GPA ASC  
   (b) ORDER BY GPA DESC  
   (c) SORT BY GPA  
   (d) HAVING GPA HIGHEST

6. **Which SQL command is used to retrieve data from a database?** *[Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) INSERT  
   (b) UPDATE  
   (c) SELECT  
   (d) DELETE

7. **Which SQL clause is used to filter rows (records) in a query?** *[Senior Officer (IT) 2026 nipu bhai mcq 348], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) SELECT  
   (b) WHERE  
   (c) ORDER BY  
   (d) GROUP BY

8. **Which symbol is used as a wildcard in SQL LIKE operator?** *[Senior Officer (IT) 2026 nipu bhai mcq 348], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) #  
   (b) %  
   (c) &  
   (d) @

9. **Which SQL command is used to give user permission to access a table?** *[Senior Officer (IT) 2026 nipu bhai mcq 346], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) GRANT  
   (b) REVOKE  
   (c) COMMIT  
   (d) CREATE

10. **After groups have been established, SQL applies predicates in the HAVING Clause, allowing aggregate functions to be used.** *[Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) Having  
   (b) Where  
   (c) With  
   (d) Select

11. **Which command is used to remove a table?** *[Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) DELETE  
   (b) DROP  
   (c) REMOVE  
   (d) Truncate

12. **The SQL statement that queries or reads data from a table is –** *[ICB Assistant Programmer 2017, Senior Officer (IT) 2026 nipu bhai mcq 348], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

13. **Which language is used to manage databases?** *[Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) HTML  
   (b) SQL  
   (c) XML  
   (d) JAVA

14. **Which one of the following is not a command/keyword in SQL?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) REMOVE  
   (b) ORDER BY  
   (c) SELECT  
   (d) WHERE

15. **Answer the following questions, Assume table name: Employee** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 25 April, 2025 Exam Taker: BPSC; Lab [bitbox it book 44]]*
   a. Find the details of employees whose name starts with "A".
   b. Find the details employes whose name ended with "y".
   c. Find the name and phone of employees who lives in "Savar"?
   d. Find the name, phone number and salary of employees whose salary is greater than 40000 tk and who live in "Dhaka"? e. Find all the details of employees, displaying the name as "My Name", who live in "Savar".

16. **Which clause is executed first in an SQL query?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 347], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) WHERE  
   (b) SELECT  
   (c) FROM  
   (d) ORDER BY

17. **Which of the following is a DML (Data Manipulation Language) command?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 345], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) CREATE  
   (b) DELETE  
   (c) DROP  
   (d) ALTER

18. **Which of the following is a command of Data Definition Language (DDL)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 345], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) SELECT  
   (b) INSERT  
   (c) UPDATE  
   (d) CREATE

19. **Which statements are used to create the database structure?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) DML  
   (b) DDL  
   (c) BNF  
   (d) None of these

20. **Which of the following is not a DDL statement?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) Create  
   (b) Alter  
   (c) Drop  
   (d) Select

21. **Which clause is required in an SQL query for getting information from a database?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Update  
   (b) Select  
   (c) Create  
   (d) Isolation

22. **Which statements are used to create the database structure?[ ডাটাবেজের গঠন বা কাঠামো (Structure) তৈরি করতে কোন স্টেটমেন্টগুলো ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) DML  
   (b) DDL  
   (c) BNF  
   (d) None of these

23. **Which of the following is not a DDL statement?[ নিচের কোনটি একটি DDL স্টেটমেন্ট নয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) Create  
   (b) Alter  
   (c) Drop  
   (d) Select

24. **Which clause is required in an SQL query for getting information from a database?[ ডাটাবেজ থেকে তথ্য পাওয়ার জন্য SQL কুয়েরিতে কোন ক্লজটি প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Update  
   (b) Select  
   (c) Create  
   (d) Isolation

25. **Query.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381]]*

26. **Which of the following provides the ability to query information from the database and insert tuples into, delete tuples from, and modify tuples in the database?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) DML (Data Manipulation Language)  
   (b) DDL (Data Definition Language)  
   (c) Query  
   (d) Relational Schema

27. **Which one of the followings sorts rows in SQL?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) SORT BY  
   b) ALIGN BY  
   c) ORDER BY  
   d) GROUP BY

28. **CREATE TABLE employee (name VARCHAR, id INTEGER) –What type of statement is this?** *[NPCBL 2023 nipu bhai mcq 345]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity Constraint

29. **CREATE TABLE employee (name VARCHAR, id INTEGER). What type of statement is this?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) DML  
   b) DDL  
   c) View  
   d) Integrity constraint

30. **Which one of the following sorts rows in SQL?** *[NPCBL (Software) 2023 nipu bhai mcq 347], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) SORT BY  
   (b) ALIGN BY  
   (c) ORDER BY  
   (d) GROUP BY

31. **To remove a relational table from SQL database, we use ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) Delete  
   (খ) Purge  
   (গ) Remove  
   (ঘ) Drop

32. **Which of the following command is a type of Data Definition language command?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Create  
   b) Update  
   c) Deleted  
   d) Select  
   24. Let transaction T1 has obtained a shared mode lock S on data item Q and transaction T2 has obtained an exclusive mode lock X on data item R. Consider the following statement.  
   I: T1 can read Q but cannot write Q.  
   II: T2 can read R but cannot write R.  
   Which of the above statements is / are valid? *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Only I  
   b) Only II  
   c) Both I and II  
   d) Neither I nor II

33. **Which one is the correct SQL statement to find the second highest mark from STUDENT database contains the marks of all students?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MAX(marks) from *STUDENT*  
   b) Select MAX(marks) from *STUDENT* WHERE marks IN (select MAX(marks) from *STUDENT*  
   c) select MAX(marks) from *STUDENT*  
   d) select MAX(marks) from *STUDENT* WHERE marks NOT IN (select MIN(marks) from *STUDENT*

34. **Let transaction T1 has obtained a shared mode lock S on data item Q and transaction T2 has obtained an exclusive mode lock X on data item R. Consider the following statement. I: T1 can read Q but cannot write Q. II: T2 can read R but cannot write R. Which of the above statements is / are valid?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
    a) Only I  
    b) Only II  
    c) Both I and II  
    d) Neither I nor II

35. **Which of the following is not a DDL command?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Create  
   b) Drop  
   c) Alter  
   d) Update

36. **When three or more AND & OR conditions are combined, it is easier to use the SQL keyword(s):** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) LIKE only  
   b) IN only  
   c) NOT IN only  
   d) Both IN and NOT IN

37. **How to select all data from student table starting the name from letter 'r'?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) SELECT * FROM student WHERE name LIKE 'r%';  
   b) SELECT * FROM student WHERE name LIKE '%r%';  
   c) SELECT * FROM student WHERE name LIKE '%r';  
   d) SELECT * FROM student WHERE name LIKE '_r%';

38. **Which of the following are the five built-in functions provided by SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) COUNT, SUM, AVG, MAX, MIN  
   b) SUM, AVG, MIN, MAX, MULT  
   c) SUM, AVG, MULT, DIV, MIN  
   d) SUM, AVG, MIN, MAX, NAME

39. **What will be the output of the following SQL "Select ROUND (232.420, -2) AS Round Value?** *[Senior Officer (IT) 2021 nipu bhai mcq 366], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 928]*  
   (a) 240  
   (b) 200  
   (c) 233  
   (d) Syntax error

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

41. **উল্লেখিত কোনটি Database aggregate এর function?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 349]*  
   A) where  
   B) sum  
   C) select  
   D) from

42. **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) BETWEEN  
   B) ANY  
   C) IN  
   D) COMPARE

43. **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 124]*  
   (a) BETWEEN  
   (b) ANY  
   (c) IN  
   (d) COMPARE

44. **Which one is the data control language (DCL) in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 366]*  
   (a) insert  
   (b) create  
   (c) drop  
   (d) grant

45. **What is wrong statements for SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   a) Non-procedural language  
   b) Input can be several tables  
   c) Output is always a single table  
   d) Output can be multiple table

46. **We can create a “View” of a relation using the “create view_name” command in SQL analyze the following information about view and find which option is correct-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) View is not visible to user  
   b) It is not a virtual table  
   c) It is not a part of the logical model  
   d) View cannot be updated

47. **Which one is the Data Control Language (DCL) in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) Insert  
   b) Create  
   c) Drop  
   d) Grant

48. **Look at the following "stuff" table. What should be the query to get output like "Riaz (CSE)" from the stuff table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*
   | stuff_name | stuff_dept | City |
   |---|---|---|
   | Riaz | CSE | Dhaka |
   | Toha | EEE | Rajshahi |

   (a) `select stuff_name || '(' || stuff_dept || ')' FROM stuff where city = 'Dhaka'`  
   (b) `select stuff_name '(' || stuff_dept || ')' FROM stuff where city = 'Dhaka'`  
   (c) `select stuff_name || '(' || stuff_dept ')' || FROM stuff where city = 'Dhaka'`  
   (d) `select stuff_name || '(' || stuff_dept || ')' FROM stuff where city = 'Rajshahi'`

49. **What is the advantage of using ‘case’ while doing the update operation?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   a) No proper sequence is required to maintain.  
   b) It is much easier to write code with ‘case’ keyword.  
   c) Update with ‘case’ provides significant time improvement.  
   d) None of these above.

50. **What is the maximum length of the “varchar” in the database?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   a) 35000  
   b) 100  
   c) 65535  
   d) 255

51. **Which is not the steps of SQL Query processing?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   a) Parsing  
   b) Translation  
   c) Optimization  
   d) None

52. **Which one is database language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) DDL  
   B) DML  
   C) Both A & B  
   D) None

53. **Which one is design language?** *[BREB 2019 nipu bhai mcq 345]*  
   (a) DDL  
   (b) DML  
   (c) Both a & b  
   (d) None

54. **The result of a SQL SELECT statement is a ________.** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 347]*  
   (a) file  
   (b) report  
   (c) table  
   (d) form

55. **In SQL, the-------command is used to recompile a view.** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 349]*  
   (a) COMPILE VIEW  
   (b) DEFINE VIEW  
   (c) ALTER VIEW  
   (d) CREATE VIEW

56. **In SQL, the ________ command is used to recompile a view.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) COMPILE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

57. **In SQL, aggregate functions can be used in the select list or the -------clause of a select Statement or subquery. They cannot be used in a--------clause.** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 352], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) where, having  
   (b) having, where  
   (c) group by, having  
   (d) group by, where

58. **To remove the duplicate rows from the result of an SQL Select statement, the -- qualifier specified include.** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 350], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Only  
   (b) distinct  
   (c) Unique  
   (d) Single

59. **All of the following logical connectives are included in SQL except—** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 347], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   (a) AND  
   (b) OR  
   (c) NOR  
   (d) NOT

60. **A major challenge in mixing SQL with a general-purpose language is mismatching in the ----** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 348], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) Definition of data  
   (b) Manipulation of data  
   (c) Execution of data  
   (d) Output of data

61. **The SQL statement that requires or reads data from the table is-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) Select  
   B) Read  
   C) Query  
   D) None of the above

62. **Which of the following logical connectives is not included in SQL?** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) AND  
   B) OR  
   C) NOR  
   D) NOT

63. **To remove the duplicate rows from the result of an SQL Select statement, the---- qualifier specified include.** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) only  
   B) distinct  
   C) unique  
   D) single

64. **In SQL, aggregate functions can be used in the select list or the ________ clause of a select statement or subquery. They cannot be used in a ________ clause.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) Where, having  
   B) Having, where  
   C) Group by, Having  
   D) Group by, Where

65. **Create table employee (name varchar, id integer). What type of statement is this?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 345], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 345]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

66. **CREATE TABLE EMPLOYEE (NAME VARCHAR, ID INTEGER). What type of statement is this?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 366]*  
   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

67. **To remove the duplicate rows from the result of an SQL Select statement, the ------ qualifier specified include.** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 366]*  
   (a) Only  
   (b) distinct  
   (c) Unique  
   (d) Single

68. **What type of statement is the following?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*
   ```sql
   CREATE TABLE employee (name varchar, id integer);
   ```

   (a) DML  
   (b) DDL  
   (c) View  
   (d) Integrity constraint

69. **The ________ clause is used to list the attributes desired in the result of a query.** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) Where  
   B) Select  
   C) From  
   D) Distinct

70. **The result of a SQL SELECT statement is a ----** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) Report  
   B) form  
   C) file  
   D) table

71. **The SQL statement that queries or reads data from a table is --** *[ICB Assistant Programmer 2017 nipu bhai mcq 345]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

72. **The SQL statement that queries or reads data from a table is —** *[ICB Assistant Programmer 2017 nipu bhai mcq 366]*  
   (a) SELECT  
   (b) READ  
   (c) QUERY  
   (d) None of the above

73. **In SQL, the ________ command is used to recompile a view.** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) COMPLTE VIEW  
   B) DEFINE VIEW  
   C) ALTER VIEW  
   D) CREATE VIEW

74. **What is the full meaning of SQL?** *[BREB 2016 nipu bhai mcq 346], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   (a) Search and Query Language  
   (b) Simulation for Query Language  
   (c) Standard Query Language  
   (d) Structured Query Language

75. **You run a SELECT statement and multiple duplicate values are retrieved. What keyword can you use to retrieve only the non-duplicate data?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. DUPLICATE  
   b. SEPARATE  
   c. DISTINCT  
   d. INDEX

76. **Which SQL keyword is used to sort the result set?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)], [nipu bhai mcq 353]*  
   a. ORDER  
   b. SORT  
   c. ORDER BY  
   d. SORT BY

77. **With SQL how can you insert "Olsen" as the "LastName" in the "Persons" table?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. INSERT INTO Persons(LastName) VALUES('Olsen')  
   b. INSERT INTO Persons (Olsen) VALUES('LastName')  
   c. INSERT INTO Person ('Olsen') INTO LastName  
   d. INSERT INTO Persons (LastName= 'Olsen')

78. **Which will delete all records from a table while keeping the table structure?** *[49th Special BCS nipu bhai mcq 365]*  
   (a) ALTER  
   (b) DELETE  
   (c) DROP  
   (d) TRUNCATE

79. **Which of the following will delete all records from the table with the table structure?** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) ALTER  
   (b) DELETE  
   (c) DROP  
   (d) TRUNCATE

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

2. **The SQL statement** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
   ```sql
   SELECT ROUND (45.926, -1) FROM DUAL;
   ```
   a) is illegal  
   b) prints garbage  
   c) prints 045.926  
   d) prints 50

3. **What does this query do?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*
   ```sql
   SELECT employee_number, name FROM
   employees AS Parent WHERE salary> (SELECT AVG (salary)
   FROM employee WHWRE department= Parent department) ,
   ```
   a) Finds the name and ID of employees who get more than average  
   b) Finds the employee's name and ID of those who gets more than average salaries of all the departments' salaries.  
   c) Finds the name and ID of employees who get more than average salaries of his own department.  
   d) None

4. **What will be the output of the following SQL "Select Round (232.420, -2) AS Round Value"?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*  
   (a) 240  
   (b) 200  
   (c) 233  
   (d) Syntax error

5. **Table Employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
   ```sql
   SELECT COUNT(*) FROM Employee WHERE SALARY > ANY (SELECT SALARY FROM EMPLOYEE);
   ```
   prints  
   a. 0  
   b. 5  
   c. 9  
   d. 10

6. **Table programmer has 10 records. It has a non-NULL SALARY column which is also unique. What will be the output of the following SQL statement?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*
   ```sql
   SELECT COUNT(*) FROM programmer
   WHERE SALARY > ALL (SELECT SALARY FROM programmer);
   ```

   (a) 0  
   (b) 5  
   (c) 9  
   (d) 10

7. **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 91 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 948], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 996]*  
   | Product ID | Delivery Data | Quantity |  
   |---|---|---|  
   | F101 | 2021-03-17 | 3 |  
   | H201 | 2021-03-17 | 2 |  
   | F101 | 2021-03-16 | 1 |  
   | H201 | 2021-03-16 | 2 |  
   a. SELECT AVE(Quantity) FROM Delivery Record WHERE Product No. = 'F101'  
   b. SELECT COUNT (*) FROM Delivery Record  
   c. SELECT SUM (Quantity) FROM Delivery Record WHERE data = '2021-03-16'  
   d. SELECT MAX (Quantity) FROM Delivery Record

8. **Consider the following relational data table, Employee. Now, find the output for the following SQL Statement?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
   ```sql
   SELECT COUNT (*) FROM Employee, Employee, Employee
   ```
   a. 4  
   b. 27  
   c. 32  
   d. 64

9. **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*  
   | Product Id | Date | Quantity |  
   |---|---|---|  
   | F101 | 2020-10-17 | 3 |  
   | H201 | 2020-10-17 | 2 |  
   | F101 | 2020-10-16 | 1 |  
   | H201 | 2020-10-16 | 2 |  
   a) SELECT AVE(Quantity) FROM Delivery Record WHERE Product id='F101'  
   b) SELECT COUNT (*) FROM Delivery Record  
   c) SELECT SUM (Quantity) FROM Delivery Record WHERE Date = '2020-10-16'  
   d) SELECT MAX (Quantity) FROM Delivery Record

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

## DBMS Concepts & Architecture (42)

### DBMS Concepts, Architecture & Administration (36)

1. **Which technique distributes database data across multiple nodes?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Normalization  
   B) Caching  
   C) Sharding  
   D) Indexing

2. **A distributed store keeps serving requests on both sides of a network partition. According to the CAP theorem, which property is sacrificed?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) Partition tolerance  
   (b) Availability  
   (c) Latency  
   (d) Consistency

3. **Whis is a relational databased management system (RDBMS)?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) MySQL  
   খ) Python  
   গ) Java  
   ঘ) Linux

4. **Data about data is called-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Data dictionary  
   (b) Data bank  
   (c) Meta Data  
   (d) Warehouse

5. **Data about data is also called—[ ডেটা সম্পর্কে ডেটা (Data about data)—কে কী বলা হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Data store  
   (b) Data bank  
   (c) Meta Data  
   (d) Warehouse

6. **Which level of abstraction specifies the data and relationships between data?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Conceptual Level (Logical Level)

7. **Which level of abstraction specifies the data and the relationships between the data?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

8. **Which of the following is not a function of a database administrator?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Database the design  
   b) Backing up the database  
   c) Query processing  
   d) User coordination

9. **Assume that you want to improve database performance and willing to see the amount of swap space. Which command you can use in LINUX OS environment?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Lsps -a  
   b) Swapinfo -m  
   c) Swapon -s  
   d) Swap -l and Swap -s

10. **In oracle to change the DB_Block_size parameter, you need to-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Re-create the database  
   b) Alter the database  
   c) Move database to temporary  
   d) Update the table types of the database

11. **Which of the following controls the execution of application program and UI in two tier client/server architecture?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Modulation side  
   b) Server side  
   c) Host side  
   d) None of the above

12. **LGWR process writes information into-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) Database files  
   b) Control Files  
   c) Redo log Files  
   d) All of the above

13. **Data integrity problems in a DBMS is caused due to-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Missing Data  
   b) Data inconsistency  
   c) Data Redundancy  
   d) Security constraints

14. **A collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints, is known as-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Data organization  
   b) Data Binding  
   c) Data schemas  
   d) Data models

15. **Which is the oracle component that contains the memory structures and background process?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Instance  
   b) Server  
   c) SGA  
   d) Database files

16. **The three different application logic components are which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Presentation, Client, and Storage  
   b) Presentation, Client, and Processing  
   c) Presentation, Processing, and Storage  
   d) Presentation, Processing, and Network

17. **Of the functions provided by a DBMS. Which of the following is a means for achieving protection for data confidentiality?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Checking referential constraints when the data is updated  
   b) Managing a transaction that combines a series of processes as a logical Unit.  
   c) Managing the data access rights of users.  
   d) Placing an exclusive lock on the data before it is updated

18. **Oracle materialized views or SNAPSHOTS is used-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Hiding data from users  
   b) Dynamic data replication  
   c) Table Space Reduction  
   d) Data Abstraction

19. **A distributed database has which of the following advantages over a centralized database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Software cost  
   b) Software complexity  
   c) Slow Response  
   d) Modular growth

20. **In Oracle DBMS, LGWR process is a-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

21. **In Oracle DBMS, the LGWR process is a** *[Senior Officer (IT) 2021 nipu bhai mcq 366], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) Foreground Process  
   (b) Background Process  
   (c) High Priority Process  
   (d) Batch Process

22. **Which one of the following is a No-SQL Database?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Senior Officer (IT) 2021 nipu bhai mcq 366], [nipu bhai mcq clouditorg exam], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 928]*  
   (a) MongoDB  
   (b) CasperDB  
   (c) ZBase  
   (d) All of the above

23. **Which one of the following statements is true with respect to a Database Management System?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 932]*  
   (a) Super key and candidate keys are similar  
   (b) Candidate keys and Unique Keys are similar  
   (c) Unique Keys and Primary Keys are similar  
   (d) Candidate keys and Primary keys are similar

24. **Running the given task in less time by increasing the degree of parallelism in DBMS is called ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*  
   a) scale up  
   b) roll up  
   c) speedup  
   d) Data Warehouse

25. **First file of database is most useful for_____.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 366]*  
   (a) Large scale users  
   (b) Banking  
   (c) Small-group situation  
   (d) Chain stores

26. **The collection of information stored in the database at a particular moment is called-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   a) Schema  
   b) Instance  
   c) Relation  
   d) Record

27. **Which of the following term refers to the degree to which data in a database system are accurate and correct?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*  
   A) Data integrity  
   B) Data security  
   C) Data Validity  
   D) None of these

28. **Which one is an example of DBMS?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. MS word  
   B. MS Excel  
   C. C++  
   D. MS Access

29. **In the hypermedia database, information bits are stored in the form of:** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Cubes  
   (b) Nodes  
   (c) Signals  
   (d) Symbols

30. **Data directory contains detail of-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Data structure  
   B) Data flows  
   C) Data store  
   D) None

31. **Which of the following terms refers to the degree to which data in a database system are accurate and correct?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Data integrity  
   B) Data security  
   C) Data validity  
   D) None of the above

32. **The following are functions of a DBMS except ________** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) creating and processing forms  
   B) creating databases  
   C) processing data  
   D) administrating databases

33. **Microsoft Access is a ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. RDBMS  
   b. OODBMS  
   c. ORDBMS  
   d. All of these

34. **RDBMS stands for------** *[SBI 2008 nipu bhai mcq 324]*  
   (a) Relational Database Management System  
   (b) Rational Development of Bank Management Software  
   (c) Regulation of Database & Management Structure  
   (d) None of this

35. **Data —— is the ability to modify a schema definition in a level without affecting the next higher level.** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   (a) binding  
   (b) abstraction  
   (c) mapping  
   (d) independence

36. **Which one below is an example of a NoSQL database?** *[49th Special BCS nipu bhai mcq 365], [49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) MySQL  
   (b) MongoDB  
   (c) Oracle  
   (d) PostgreSQL

### File Processing & Data Organization (6)

1. **Set of numbers used to check all groups record within limits of data is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) variable check  
   B) decimal check  
   C) type check  
   D) range check

2. **Process of converting data or information in the form of which is readily available for processing is called-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) encoding  
   B) decoding  
   C) translating  
   D) data organization

3. **In user facilities, copying of all records onto a main store from permanent store is considered as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) delete file  
   B) rename file  
   C) save file  
   D) load file

4. **If master and transaction file have keys in same order, then it takes____** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) less time  
   B) more time  
   C) many hours  
   D) many days

5. **File used to update information in computer's master file is classified as** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) transaction file  
   B) direct file  
   C) order file  
   D) sequence file

6. **Interleaving of records to form one file containing all records is classified as ____.** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) merging  
   B) finding  
   C) file learning  
   D) searching

## Normalization (33)

1. **Which normal form is used to remove partial dependency?** *[Senior Officer (IT) 2026 nipu bhai mcq 340], [Senior Officer (IT) 2026 nipu bhai mcq 363], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Boyce-Codd Normal Form (BCNF)

2. **Which normal form eliminates transitive dependencies of non-key attributes on candidate keys?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Fourth Normal Form (4NF)

3. **What is the use of BCNF?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) Database normalization  
   খ) Fine tuning of software quality  
   গ) Indexing mechanism  
   ঘ) Hashing

4. **Which normal form eliminates partial dependency on a candidate key?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

5. **If attribute A determines both attributes B and C then, it is also true that—** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) A \rightarrow B  
   (b) B \rightarrow A  
   (c) C \rightarrow A  
   (d) (BC) \rightarrow A

6. **If attribute A determines both attributes B and C, then it is also true that —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) A → B  
   (b) B → A  
   (c) C → A  
   (d) (B, C) → A

7. **Which one is correct in case of normalization-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases

8. **If a table is normalized so that all its determinants are candidate keys then, the tableis in-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

9. **If attribute A determines both attributes B and C then, it is also true that—[ যদি অ্যাট্রিবিউট A, B এবং C উভয়কেই নির্ধারণ (Determine) করে, তবে নিচের কোনটি সত্য? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) A \\to B  
   (b) B \\to A  
   (c) C \\to A  
   (d)  
   (BC) \\to A

10. **If a table is normalized so that all its determinants are candidate keys then, the table is in—[ যদি একটি টেবিল এমনভাবে নরম্যালাইজ করা হয় যাতে তার সমস্ত ডিটারমিন্যান্ট (Determinant) ক্যান্ডিডেট কী (Candidate key) হয়, তবে টেবিলটি কোন ফর্মে আছে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

11. **Which one is in case of normalization—[ নরম্যালাইজেশন (Normalization)-এর ক্ষেত্রে কোনটি সঠিক— ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) Normalization maximizes duplicates  
   (b) Normalization reduces duplicates  
   (c) Normalization eliminates duplicates  
   (d) Normalization increases duplicates

12. **Which normal form is considered adequate for normal relational database design?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) 2NF  
   b) 5NF  
   c) 4NF  
   d) 3NF

13. **Functional dependency use in which normalizations?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Second Normal Form (2NF)

14. **Which normal forms use functional dependency?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

15. **"There must not be any partial dependency "Which of the following Normal Forms holds this condition?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) 1NF  
   (খ) 2NF  
   (গ) 3NF  
   (ঘ) BCNF

16. **To remove partial dependency from a database, which technique you will use?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCN

17. **In a schema with attributes A, B, C, D and F following set of functional dependencies are given A => B, A=>C, CD=> E, B=>D, E=>A. Which of the following functional dependencies is not implied by the above set?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) CD=>AC  
   b) BD=>CD  
   c) BC=>CD  
   d) AC=>BC

18. **Third normal form is based on the concept of ______.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Normal Dependency  
   b) Closure Dependency  
   c) Functional Dependency  
   d) Transitive Dependency

19. **If you are assigned to remove partial dependency from a database, which technique you will use?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

20. **The table in below violates the Normal Form(s). Which normal form it violates?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) All of normal forms listed here  
   b) 3NF  
   c) 2NF  
   d) 1NF

21. **If you are told to remove the inconsistency from the course table which normalization technique you will use-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   a) 1NF  
   b) 2NF  
   c) 3NF  
   d) BCNF

22. **Consider the following table COURSE. What is the main problem/anomaly in the COURSE table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*
   | Course Title | Content |
   |---|---|
   | Web Programming | Python, CSS, JS |

   (a) Attribute name is not created  
   (b) Table is larger  
   (c) Attribute has multiple value  
   (d) It has functional dependency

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

24. **If you are assigned to remove partial dependency from a database which technique you will use?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 367], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

25. **Consider the following table named “Course”-**  
    | Course Title | Content |  
    |---|---|  
    | Web Programming | Python, CSS, JS |  
    **What is the main problem/anomalies in the Course table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
   a) Attribute name is not correct  
   b) Table is larger  
   c) Attribute has multiple value  
   d) It has functional dependency

26. **Why do we need to normalize a database?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 367]*  
   A) To remove redundancy  
   B) To make data meaningful  
   C) To make database secure  
   D) To make database consistency

27. **In which normal form, a composite attribute is-------------converted to individual attributes.** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 367]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

28. **In the ________ normal form, a composite attribute is converted to individual attributes.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020], [nipu bhai mcq 744]*  
   A) First  
   B) Second  
   C) Third  
   D) Fourth

29. **Repeated data exist at—** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) unnormalized  
   B) 1NF  
   C) 2NF  
   D) 3NF

30. **Repeated data exists in ——** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 367]*  
   (a) unnormalized  
   (b) 1NF  
   (c) 2NF  
   (d) 3NF

31. **Repeated data exists in which form?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   (a) Unnormalized form  
   (b) 1NF  
   (c) 2NF  
   (d) 3NF

32. **What is normalization?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 367], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   A) To Remove Redundancy  
   B) To make Database  
   C) To make data meaningful  
   D) To make database Consistency

33. **_________reduces redundancy and improves integrity:** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) Indexing  
   (b) Normalization  
   (c) Denormalization  
   (d) Partitioning

## Transaction Management & ACID (27)

1. **A bank transfer crashes after debiting one account but before crediting the other the system rolls back the debit. Which ACID property ensures this?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Isolation  
   (b) Consistency  
   (c) Durability  
   (d) Atomicity

2. **Which property of ACID guarantees that a transaction's changes committed completely or rolled back?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

3. **What does ACID stand for in database transactions?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) All Columns in Database  
   (b) Atomicity, Consistency, Isolation, Durability  
   (c) Automated Commit in Database  
   (d) Association of Conditions in Data

4. **A transaction that leaves the database in an inconsistent state if partially executed violates— [কোন transaction database কে inconsistent state-এ ফেলে, যদি এটি partial execute হয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 218]]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

5. **Cascadeless schedules prevent:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) deadlocks  
   (b) aborts  
   (c) reading uncommitted data  
   (d) Long transactions

6. **Write-ahead logging requires:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Data first, log later  
   (b) No redo phase  
   (c) log record flushed before data page  
   (d) None of the above

7. **A to B transfer balance but not sent to B? Which property in ACID is responsible?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

8. **Money is debited from account A for a transfer to account B, but it is never credited to B. Which ACID property is responsible for preventing this?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

9. **Which one of these is not included in acid property of database?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Durability  
   (d) Display

10. **Which one of these is not included in ACID property of database?[ নিচের কোনটি ডাটাবেজের ACID প্রোপার্টির অন্তর্ভুক্ত নয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Atomicity  
   (b) Consistency  
   (c) Display  
   (d) Durability

11. **What is the D in ACID property in database?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Durability

12. **What is the D in the ACID properties of a database?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

13. **A transaction completes its execution is said to be** *[NPCBL (Software) 2023 nipu bhai mcq 366]*  
   (a) Committed  
   (b) Aborted  
   (c) Rolled back  
   (d) Successful

14. **A transaction completes its execution is said to be-** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Committed  
   b) Aborted  
   c) Rolled back  
   d) Successful

15. **Which one of the following commands is used to restore the database to the last committed state?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) Save point  
   b) Rollback  
   c) Commit  
   d) None of the

16. **Which one is not Database Transaction property?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   a) Atomicity  
   b) Consistency  
   c) Durability  
   d) Quality

17. **Which one of the following is a failure to a system?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Boot crash  
   b) Read failure  
   c) Transaction failure  
   d) All of the mentioned

18. **How can your rollback a committed transaction in any DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) Using SQL rollback commands  
   b) Restoring the data from backups  
   c) Run the transaction again in Reverse order  
   d) All of the Above

19. **The packaged procedure that makes data in form permanent in the Database is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) Post  
   b) Post form  
   c) Commit form  
   d) None of the above

20. **ROLLBACK command is used to undo the changes made by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) DDL commands  
   b) TCL commands  
   c) DML Commands  
   d) Commit command

21. **Why is set transaction used in an oracle DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) For placing a name on a transaction  
   b) For committing a transaction  
   c) For locking a transaction  
   d) To setup transaction user parameters.

22. **It is a necessary requirement that the transaction is guaranteed to complete or the transaction is never started, so that an inconsistent state would not be visible except during the execution of the transaction. Such a property of transaction is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 154 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

23. **After a transaction completes successfully, the changes it has made to the database persist, even if there are system failures. This property of transaction is known as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   a) Atomicity  
   b) Consistency  
   c) Isolation  
   d) Durability

24. **A transaction for which all committed changes are permanent is called ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Atomic  
   b. Consistent  
   c. Isolated  
   d. Durable

25. **Which one is NOT an ACID property?** *[49th Special BCS nipu bhai mcq 361], [49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) Authenticity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

26. **Which command can we use to save all transactions?** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) save point  
   (b) commit  
   (c) save  
   (d) rollback

27. **"Either all of its operations are executed or none." – this refers to:** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

## Keys in DBMS (21)

1. **A column that refers to the primary key of another table is called a-** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Candidate key  
   (b) Foreign key  
   (c) Super key  
   (d) Composite key

2. **Which one is used to uniquely identify a record in a database table?** *[Senior Officer (IT) 2026 nipu bhai mcq 332], [Senior Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Foreign Key  
   (b) Primary Key  
   (c) Candidate Key  
   (d) Composite Key

3. **In a relational, A database, which of the following represents a foreign key?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880], [nipu bhai mcq 373], [nipu bhai mcq clouditorg exam]*  
   (a) A field that uniquely identifies a record within its own table.  
   (b) A field that links one table to another by referencing the primary key of the other table.  
   (c) A field that stores calculated results of expressions.  
   (d) A field that stores non-key attributes.

4. **Which of the following is a database key used to link one table to another?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) Primary key  
   (b) Candidate key  
   (c) Foreign key  
   (d) Composite key

5. **In a hospital, a patient file stores name, disease, date of admission, room number, bed number, as information. Which should be the primary key in this case?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Name  
   (b) Date of admission  
   (c) Disease  
   (d) None of the above

6. **Which key is known as the minimal super key?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Primary key  
   (b) Secondary key  
   (c) Foreign key  
   (d) Candidate key

7. **Which of the following is a primary key property in DBMS? [ DBMS-এ প্রাইমারি কী (Primary Key)-এর বৈশিষ্ট্য কী? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 350]]*  
   (a) Can have duplicate values  
   (b) Can be NULL  
   (c) Must be unique  
   (d) Can store multiple values

8. **The key selected from the sets of candidate keys by database design is called ______ key:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) Candidate  
   (খ) Primary  
   (গ) Super  
   (ঘ) Foreign

9. **Which of the following types of table constraints prevents the entry of duplicate rows?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 58 (ET: N/A)]*  
   (ক) Foreign keys  
   (খ) Primary keys  
   (গ) Unique keys  
   (ঘ) Candidate keys

10. **Referential integrity in a DBMS is a form of-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) Foreign key  
   b) Primary key  
   c) Assertion  
   d) Referential constraint

11. **Needing to assess the validity of assumed referential integrity constraints on foreign keys is a(n) _________ of normalization.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) advantage  
   b) disadvantage  
   c) either an advantage or disadvantage  
   d) neither an advantage nor disadvantage

12. **The maximum number of super keys for the relation schema R (E, F, G, H) with E as the key is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) 5  
   b) 6  
   c) 7  
   d) 8

13. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Network Engineer 2019, BPSC Assistant Programmer 2020 nipu bhai mcq 332]*  
   (a) Primary Key  
   (b) Foreign Key  
   (c) Entity  
   (d) Relation

14. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) Primary Key  
   B) Foreign Key  
   C) Entity  
   D) Relation

15. **A primary key must also be——** *[Combined Bank (IT/ICT) 2018 nipu bhai mcq 366]*  
   (a) Foreign key  
   (b) Unique  
   (c) Identical  
   (d) Case sensitive

16. **For every relationship, how many possible sets of minimum cardinalities are there?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   A) Two  
   B) Three  
   C) Four  
   D) Six

17. **The subset of super key is a candidate key under what condition?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [nipu bhai mcq 367], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) No proper subset is a super key  
   B) All subsets are super keys  
   C) Subset is a super key  
   D) Each subset is a super key

18. **A primary key must also be-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Foreign key  
   B) Unique  
   C) Identical  
   D) Case sensitive

19. **Which of the following is a group of one or more attributes that uniquely identifies a row?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 366], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   A) Key  
   B) Determinant  
   C) Tuple  
   D) Relation

20. **The primary key is selected from the ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Candidate keys  
   b. Composite keys  
   c. Determinants  
   d. Foreign keys

21. **A primary key:** *[49th Special BCS nipu bhai mcq 365], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) Can have NULL  
   (b) Uniquely identifies each row  
   (c) must be a foreign key  
   (d) Can have duplicates

## ER Diagram & Data Modeling (15)

1. **In an ER diagram, a rectangle represents:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 335], [Combined Bank Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Relationship  
   (b) Attribute  
   (c) Entity  
   (d) Primary Key

2. **Let E1 and E2 be two entities in an E/R diagram with simple single-valued attributes. R1 and R2 are two relationships between E1 and E2, where R1 is one-to-many and R2 is many-to-many. R1 and R2 do not have any attributes of their own. What is the minimum number of tables required to represent this situation in the relational model?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*  
   a) 2  
   b) 3  
   c) 4  
   d) 5

3. **Which of the following is an appropriate description of the mapping between the relational model and relational database as its implementations?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) A domain is mapped to a character type or a character string type.  
   b) A relation is mapped to a table  
   c) Attributes and columns are ordered from left to right  
   d) Neither tuples nor rows have duplicates

4. **What is the min and max number of tables required to convert an ER diagram with 2 entities and 1 relationship between them with partial participation constraints of both entities?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) Min 1 and max 2  
   (b) Min 1 and max 3  
   (c) Min 2 and max 3  
   (d) Min 2 and max 2

5. **Consider an Entity-relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater that the cardinality of E2. Which of the following is true about R?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*  
   a. Every entity in E1 is associated with exactly one entity in E2  
   b. Some entity in E1 is associated with more than one entity in E2  
   c. Every entity in E2 is associated with exactly one entity in E1  
   d. Every entity in E2 is associated with at most one entity in E1

6. **Consider an Entity-relationship (ER) model where R is defined as a many-to-one relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater than the cardinality of E2, which of the following is true about R?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   a) Every entity in E1 is associated with exactly one entity in E2  
   b) Some entity in E1 is associated with more than one entity in E2  
   c) Every entity in E2 is associated with exactly one entity in E1  
   d) Every entity in E2 is associated with at most one entity on E1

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

8. **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*  
   a) Two  
   b) Three  
   c) Two or Three  
   d) No definite numbers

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

11. **Assume that in a table named "student", cgpa is calculated using the GPA of all courses. What kind of attribute is cgpa?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) Multivalued  
   (b) Derived  
   (c) Output is always single side  
   (d) Composite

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

13. **Assume that in a table named “student” the cgpa is calculated using the all course’s gpa. What kind of attribute cgpa is?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*  
   a) Multivalued  
   b) Derived  
   c) Simple  
   d) Composite

14. **In an Entity-Relationship diagram many-to-many relationship corresponds to a -- in actual database.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*  
   A) Table  
   B) field  
   C) row  
   D) primary key

15. **In an Entity-Relationship many-to-many relationship corresponds to a- ---in actual database.** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 366], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) Table  
   (b) field  
   (c) row  
   (d) primary key

## Relational Model & Terminology (14)

1. **What is the degree of relation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** a degree of relationship represents the number of entity types that are associated with a relationship.

2. **What is the degree of a relation?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

3. **Which one of the following is true for a tuple in a database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) A tuple in a database represents a column  
   b) A tuple in a database represents database schema.  
   c) A tuple in a database represents a Record  
   d) A tuple in a database represents a Database topology

4. **In a table an attribute named interest is defined as follows,** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   When which one is the correct format for the interest columns?  
   a) 65.2  
   b) 7.2  
   c) 19.02  
   d) 1.03

5. **Flat file database is most useful for ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   A) Large scale users  
   B) Banking  
   C) Small-group situation.  
   D) Chain stores

6. **Which one is an entity?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   A) Roll No.  
   B) Student  
   C) Passport No.  
   D) Department ID

7. **Translate the following query into relational algebra.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*
   ```sql
   SELECT marks FROM STUDENTS WHERE MARKS > 80
   ```

   (a) $\pi_{marks}(\sigma_{marks>80}(student))$  
   (b) $\sigma_{marks}(\pi_{marks>80}(student))$  
   (c) $\pi_{student}(\sigma_{marks>80}(student))$  
   (d) $\pi_{student}(\sigma_{marks>80}(mark))$

8. **Which one is not unary operator in relational algebra?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   A) Select  
   B) Project  
   C) Union  
   D) Renames

9. **The ________ operation, denoted by -, allows us to find tuples that are in one relation but are not in another.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Union  
   b) Set-difference  
   c) Difference  
   d) Intersection

10. **What represents a row in a relational database?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 330]*  
   (a) Variable  
   (b) tuple  
   (c) entity  
   (d) field

11. **What represents a row in a relational database?** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) variable  
   B) tuple  
   C) entity  
   D) field

12. **In database, a field is ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1041]*  
   A) Label  
   B) Category of Information  
   C) Group of related records  
   D) Table of information

13. **What is a tuple?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Another name for a table in an RDBMS  
   b. A row or record in a database table  
   c. An attribute attached to a record  
   d. Another name for the key linking different table in a database

14. **Database Management system (DBMS) comprise data in tabular form with rows and column. The rows are called -------- and columns are called--------** *[SBI 2008 nipu bhai mcq 330]*  
   (a) Fields/Records  
   (b) Records/Fields  
   (c) Fields/Ranges  
   (d) Records/Ranges

## Data Warehousing & Data Mining (11)

1. **Where is data warehousing used?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*  
   (a) Transaction System  
   (b) Logical system  
   (c) Decision support system  
   (d) None

2. **What is the use of data cleaning?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) To remove the noisy data  
   (b) Transformations to correct the wrong data  
   (c) Correct the inconsistencies in data  
   (d) All of the above

3. **Small logical units where data warehouse hold large amounts of data is known as ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) Access layers  
   (b) Data marts  
   (c) Data storage  
   (d) Data miners

4. **Which of the following is an essential process in which the intelligent methods are applied to extract data patterns?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) Warehousing  
   (b) Data Mining  
   (c) Text Mining  
   (d) Data Selection

5. **Hadoop written in which language?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Java  
   (b) C++  
   (c) Pascal  
   (d) Kotlin

6. **Business Intelligence (BI) reporting analyses can be performed using** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*  
   a) standard SQL only  
   b) extensions to SQL only  
   c) OLAP only  
   d) Both standard SQL and extensions to SQL

7. **A star schema has what type of relationship between a dimension and fact table?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) Many-to-many  
   b) One-to-one  
   c) One-to-many  
   d) All of the above

8. **Finding useful pattern from the data in a database is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*  
   (a) Data Visualization  
   (b) Data Mining  
   (c) Data Analytics  
   (d) All of the above

9. **Finding valuable patterns from the data in a database is known as** *[Senior Officer (IT) 2021 nipu bhai mcq 366], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) Data Visualization  
   (b) Data Mining  
   (c) Data Analytics  
   (d) All of the above

10. **Which one of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*  
   (a) Data mining is considered as a process of extracting data from large data sets  
   (b) Data warehouse is the process of pooling all the relevant data together.  
   (c) Data warehouse is created with the data generated by data mining for future use.  
   (d) None of the above statements is false

11. **Dark data represents ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) Unused data  
   B) Harmful data  
   C) Highlighted data  
   D) Important data

## Concurrency Control & Locking (10)

1. **In database transaction scheduling, a schedule is conflict-serializable if and only if its precedence graph is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) Complete  
   (b) Connected  
   (c) Acyclic  
   (d) Strongly connected

2. **The two phase locking protocol consists of ______** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787], [nipu bhai mcq 584]*  
   (a) growing & shrinking phase  
   (b) shrinking & creation phase  
   (c) creation & growing phase  
   (d) destruction & creation phase

3. **Two transactions execute concurrently. One transaction updates an account balance, while another reads the balance before the first transaction commits. Which anomaly may occur if the second transaction reads the uncommitted value?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Lost update  
   (b) Dirty read  
   (c) Phantom read  
   (d) Deadlock

4. **Strict two-phase locking-** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 850]*  
   (a) All locks  
   (b) Only read locks  
   (c) only write locks  
   (d) No locks

5. **Which of the following is not a factor in determining the concurrency control behavior of SQL Server?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Lock level  
   b) Transaction isolation level  
   c) Cursor concurrency setting  
   d) Locking hints

6. **In a DBMS, when multiple transaction programs update the same database simultaneously, which of the following is a technology that is used to prevent logical contradictions?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Exclusive Control  
   b) Integrity constraint  
   c) Normalization  
   d) Reorganization

7. **Which of the below is responsible for controlling the interaction among simultaneous transaction?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Serializable controller  
   b) Concurrency Control Manager  
   c) Transportation management system  
   d) Multiple Access Protocol

8. **In strict two phase locking protocol-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) All exclusive mode locks taken by transaction be held until transaction commit  
   b) All exclusive mode locks taken by transaction can be released before transaction commits  
   c) All locks can be released before transaction commits  
   d) None of these

9. **A shared lock allows which of the following type of transaction to occur?** *[Combined Bank Maintenance Engineer 2018 compact it 224 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) Delete  
   B) Insert  
   C) Read  
   D) Update

10. **Which of the following locks the item from access of any type?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Implicit lock  
   b. Explicit lock  
   c. Exclusive lock  
   d. Shared lock

## PL/SQL & Triggers (9)

1. **(a) Create an example of a trigger.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 232]]*

2. **What are the different events in Triggers?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) Define, Create  
   b) Drop, Comment  
   c) Insert, Update, Delete  
   d) Select, Commit

3. **How can you generate debugging output from PL/SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) DBMS_SQL  
   b) DBMS_OUTPUT  
   c) DBMS_PIPE  
   d) DBMS_LOB

4. **What is GET_BLOCK property?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*  
   a) Restricted procedure  
   b) Unrestricted procedure  
   c) Library function  
   d) None of the above

5. **Which is not the UTL_FILE function-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) FOPEN()  
   b) File_Close()  
   c) FCOPY  
   d) FFLUSH()

6. **________ is a statement that is executed automatically by the system.** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Trigger constraint  
   B) Assertion  
   C) Durability  
   D) Integrity

7. **------- is a statement that is executed automatically by the system.** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Trigger  
   (b) Assertion  
   (c) Durability  
   (d) Integrity constraint

8. **What does a COMMIT statement do to a CURSOR?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) Open the cursor  
   B) Fetch the cursor  
   C) Close the cursor  
   D) None of this

9. **Which of the following protocol is an SQL trigger support by oracle?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   A) Before  
   B) Instead of  
   C) After  
   D) All of the above

## Indexing & Query Optimization (8)

1. **Bitmap indexes are particularly well-suited for:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) High-cardinality columns  
   (b) Low-cardinality columns  
   (c) large text fields  
   (d) JSON

2. **Which one make data access from a database faster?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 340], [Bangladesh Bank Assistant Director (ICT) 2025 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
    (a) Indexing  
    (b) Normalization  
    (c) Denormalization  
    (d) All of the above  

3. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*  
   a) Heap file organization  
   b) Sequential file organization  
   c) Hashing file organization  
   d) Multi-table Clustering file organization

4. **Which of the following is correct for the Create index command?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Insert index index_name on table_name  
   b) Insert index index_name on database_name;  
   c) Create index index_name on database_name;  
   d) Create index index_name on table_name;

5. **Database index speeds up-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Select queries  
   b) Where clauses  
   c) Update query  
   d) Both a and b

6. **Which of the following index is automatically created by the database server when an object is created?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) Implicit  
   b) Single column  
   c) Unique  
   d) composite

7. **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   a) Heap file organization  
   b) Sequential file organization  
   c) Hashing file organization  
   d) Clustering file organization

8. **What is the role of an index in a database?** *[49th Special BCS nipu bhai mcq 365], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) To store large binary objects  
   (b) To store data integrity constraints  
   (c) To boost the speed of data retrieval operations  
   (d) To group the related table together

## Database Fundamentals & SQL (6)

1. **(b) Consider the following tables: Customer(customerID, name), Accounts(accountID, customerID), Orders (orderID, accountID, orderAmount). Write an SQL query to display customerID, name, and total order amount of all customers whose total order amount is greater than 5000.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 232]]*

2. **একটি ডাটাবেসে Employee টেবিল থেকে ঐ সমস্ত Employee খুঁজে বের করার SQL Command লিখুন যাদের নামের শুরুতে A এবং শেষে Y রয়েছে?** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 476]]*

3. **b) MySql এর সাথে Database Connection করার জন্য PHP তে কোড লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*

4. **Write the following queries** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 441]]*  
   (a) Write an SQL query to show the top 10 highest marks from the Result table.  
   (b) Write an SQL query to show the number of male and female students who passed, individually.  
   (c) Write an SQL query to show the absent students in the Result table.

5. **See the following relation and answer the following question. Servers (ID, DaysRunning, OsName, RamCapacity);** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 400-401]]*  
   a) Create table name Servers with attributes ID, DaysRunning, OsName, RamCapacity.  
   b) Write SQL query to update the server to Unix where the RamCapacity than 16GB.  
   c) Write SQL query to select the OSName for which Servers are running more than 365 days.

6. **Below relations are given, Employee (employee_id, name, salary, department) Leave (employee_id, date, reason, no_leaves) Holiday (Date, description)** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 355]]*  
   i. Retrieve the names and salaries of all employees who work in the 'Sales' department.  
   ii. write query to show all employee's leave count.  
   iii. Write query to show employees who are in 'HR' department and have taken at least 5 leaves.

## SQL Joins (6)

1. **Which SQL join returns only rows that satisfy the join condition in** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) LEFT JOIN  
   (b) RIGHT JOIN  
   (c) FULL OUTER JOIN  
   (d) INNER JOIN

2. **Which of the following statements correctly explains the function of SQL's JOIN clause?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) It combines rows from two or more tables based on related columns  
   (b) It groups records with identical values in specified columns  
   (c) It retrieves only records that satisfy a given condition  
   (d) It deletes redundant rows from a result set

3. **Which join is used to include non-matching records in the output?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

4. **What type of join in needed when you wish to include rows that do not have matching values?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) Equal join  
   b) Natural join  
   c) Outer join  
   d) Inner join

5. **What type of join is needed when you wish to include rows that do not have matching values?** *[NPCBL (Software) 2023 nipu bhai mcq 366], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912], [nipu bhai mcq 741]*  
   (a) Equal join  
   (b) Natural join  
   (c) Outer join  
   (d) Inner join

6. **Which type of JOIN operation in SQL command is used to returns that do not have matching values?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Natural Join  
   b) EQUI Join  
   c) Outer Join  
   d) All of the above

## Database Connectivity (JDBC/ODBC) (5)

1. **Embedded SQL is which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Hard-coded SQL statements in a program language such as Java.  
   b) The process of making an application capable of generating specific SQL code on the fly  
   c) Hard-coded SQL statements in a procedure.  
   d) Hard-coded SQL statements in a trigger.

2. **The Application program interface in a two-tier architecture DBMS is provided by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*  
   a) Close module connectivity  
   b) Open module connectivity  
   c) Open database connectivity  
   d) Close database connectivity

3. **A major challenge in mixing SQL with a general-purpose language is mismatching in the** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*  
   A) Definition of data  
   B) Manipulation of data  
   C) Execution of data  
   D) Output of data

4. **Once connection is set up, program can send SQL commands to database by using** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) SQLExcelConn  
   B) SQLDirect  
   C) SQLExcelDirect  
   D) SQLConnect

5. **In your program you want to use the JDBC-ODBC bridge drive. What code do you use?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*  
   a. Class.callName("sun.jdbc.odbc.jdbcOdbcDriver")  
   b. Class.forName("sun.jdbc.odbc.jdbcOdbcDriver")  
   c. Class.callFunc("JdbcOdbcDriver")  
   d. Class.Name.init("sun.jdbc.odbc.JdbcOdbcDriver")
