<!-- TOC START -->
**Table of Contents** — 11 subtopics · 108 questions

MCQ **previous-year questions** for **Database**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [SQL Commands & Queries (29)](#sql-commands--queries-29)
- [Transaction Management & ACID (21)](#transaction-management--acid-21)
- [DBMS Concepts & Architecture (13)](#dbms-concepts--architecture-13)
- [Keys in DBMS (13)](#keys-in-dbms-13)
- [Normalization (10)](#normalization-10)
- [Relational Model & Terminology (8)](#relational-model--terminology-8)
- [Indexing & Query Optimization (5)](#indexing--query-optimization-5)
- [SQL Joins (3)](#sql-joins-3)
- [PL/SQL & Triggers (3)](#plsql--triggers-3)
- [Concurrency Control & Locking (2)](#concurrency-control--locking-2)
- [ER Diagram & Data Modeling (1)](#er-diagram--data-modeling-1)

<!-- TOC END -->

---

## SQL Commands & Queries (29)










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

3. **Assume that we use Bubble Sort to sort n distinct elements in ascending order. When does the best case of Bubble Sort occur?** *[nipu bhai mcq 734]*  
   (a) When elements are sorted in ascending order  
   (b) When elements are sorted in descending order  
   (c) When elements are not sorted by any order  
   (d) There is no best case for Bubble Sort. It always takes O(n\\*n) time

   answer: a — When elements are sorted in ascending order  
   explanation: In the best-case scenario, the array is already sorted, but just in case, bubble sort performs O(n) comparisons. As a result, the time complexity of bubble sort in the best-case scenario is O(n). Hence Option(a) is the correct answer.

4. **The property/properties of a database is/are:** *[nipu bhai mcq 738]*  
   (a) It is an integrated collection of logically related records.  
   (b) It consolidates separate files into a common pool of data records.  
   (c) Data stored in a database is independent of the application programs using it.  
   (d) All of the above.

   answer: d — All of the above.  
   explanation: 40. \*\*Consider the following statements about DBMS languages:\*\* 1. DDL is primarily used to define the structure of database objects.

5. **DDL is mainly used to insert, update, and delete individual records.** *[nipu bhai mcq 738]*  
   Which of the following is correct? [nipu bhai mcq 738]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  
   explanation: 1 → True: DDL defines database structures such as tables and schemas. 2 → True: DML performs operations such as SELECT, INSERT, UPDATE, and DELETE. 3 → True: DML can be embedded in host programming languages such as C, Java, etc. 4 → False: Record manipulation is primarily the function of DML, not DDL. 41. \*\*Consider the following DBMS operations:\*\* P: Creating a new relation Q: Inserting a tuple into an existing relation R: Granting permission to a user S: Retrieving tuples from a relation T: Modifying the structure of an existing relation Which of the following correctly classifies these operations? [nipu bhai mcq 738] a) P–DDL, Q–DML, R–DCL, S–DML, T–DDL b) P–DML, Q–DDL, R–DCL, S–DDL, T–DML c) P–DDL, Q–DCL, R–DML, S–DML, T–DDL d) P–DCL, Q–DML, R–DDL, S–DML, T–DDL Ans: a

6. **Count function in SQL returns the number of** *[nipu bhai mcq 739]*  
   (a) values.  
   (b) distinct values.  
   (c) groups.  
   (d) columns.

   answer: a — values.  
   explanation: COUNT(\*) returns how many values (rows) satisfy the query. It counts distinct values only when you ask for it explicitly with COUNT(DISTINCT column).

7. **Which of the following is a valid SQL type?** *[nipu bhai mcq 740]*  
   (a) CHARACTER  
   (b) NUMERIC  
   (c) FLOAT  
   (d) All of the above

   answer: d — All of the above  
   explanation: 52. \*\*Consider the following SQL statements:\*\* 1. SELECT NAME FROM EMPLOYEE; 2. SELECT \\* FROM EMPLOYEE WHERE SALARY = NULL;

8. **SELECT NULL FROM EMPLOYEE;** *[nipu bhai mcq 740]*  
   Which of the following statements are syntactically valid SQL expressions? [nipu bhai mcq 740]

   (a) 1, 2, 3 and 4 only  
   (b) 1, 3, 4 and 5 only  
   (c) 1, 2 and 5 only  
   (d) 1, 3 and 5 only

   answer: b — 1, 3, 4 and 5 only  
   explanation: 1 → Valid: Retrieves the NAME column. 2 → Incorrect for NULL comparison: NULL cannot be compared using =. SQL uses: SALARY IS NULL 3 → Valid: LIKE is used for pattern matching. 4 → Valid: BETWEEN checks whether a value falls within a specified range. 5 → Valid: NULL can be selected as an expression. Therefore: 1, 3, 4 and 5 are valid.

9. **Which of the following is a comparison operator in SQL?** *[nipu bhai mcq 740]*  
   (a) =  
   (b) LIKE  
   (c) BETWEEN  
   (d) All of the above

   answer: d — All of the above  
   explanation: SQL's comparison operators include the ordinary ones such as = , <, > and also LIKE for pattern matching and BETWEEN for range tests, so all of them count as comparison operators.

10. **A table joined with itself is called** *[nipu bhai mcq 741]*  
   (a) Join  
   (b) Self Join  
   (c) Outer Join  
   (d) Equal Join

   answer: b — Self Join  
   explanation: Joining a table with itself is a self join. It is used when rows of the same table are related to each other — for example matching each employee with their manager, where both are rows in the Employee table.

11. **Which of the join operations do not preserve non matched tuples?** *[nipu bhai mcq 741]*  
   (a) Left outer join  
   (b) Right outer join  
   (c) Inner join  
   (d) Natural join

   answer: c — Inner join  
   explanation: INNER JOIN: Returns all rows when there is at least one match in BOTH tables.

12. **What type of join is needed when you wish to include rows that do not have matching values?** *[nipu bhai mcq 741]*  
   (a) Equi-join  
   (b) Natural join  
   (c) Outer join  
   (d) All of the mentioned

   answer: c — Outer join  
   explanation: An outer join does not require each record in the two joined tables to have a matching record..

13. **In SQL the statement select \\* from R, S is equivalent to** *[nipu bhai mcq 741]*  
   (a) Select \\* from R natural join S  
   (b) Select \\* from R cross join S  
   (c) Select \\* from R union join S  
   (d) Select \\* from R inner join S

   answer: b — Select \\* from R cross join S  
   explanation: Listing two tables in the FROM clause with a comma produces their Cartesian product, which is exactly what CROSS JOIN does. A natural join or inner join would additionally match rows on a condition.

14. **Consider the following SQL query:** *[nipu bhai mcq 742]*  
   SELECT \*
   FROM R, S;
   Assume R has 5 tuples and S has 4 tuples. How many tuples will the result contain? [nipu bhai mcq 742]

   (a) 5  
   (b) 4  
   (c) 9  
   (d) 20

   answer: d — 20  
   explanation: FROM R, S produces the Cartesian product. |R × S| = |R| × |S| = 5 × 4 = 20 So, SELECT \\* FROM R, S; Is equivalent to: SELECT \\* FROM R CROSS JOIN S;

15. **\*\*Suppose:\*\*** *[nipu bhai mcq 743]*  
   R(A, B, C)
   S(B, C, D)
   Which operation automatically matches tuples based on their common attributes B and C? [nipu bhai mcq 743]

   (a) CROSS JOIN  
   (b) NATURAL JOIN  
   (c) UNION  
   (d) DIFFERENCE

   answer: b — NATURAL JOIN  
   explanation: NATURAL JOIN automatically joins the two relations on the attributes they share — here B and C — and keeps one copy of each. A CROSS JOIN would pair every row with every row without matching anything.

16. **Which SQL command retrieves data from a database?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) UPDATE  
   (b) DELETE  
   (c) SELECT  
   (d) INSERT

   answer: c — SELECT  
   explanation: SELECT: Retrieves data from a database. UPDATE: Modifies existing records in a table. DELETE: Removes records from a table. INSERT: Adds new records to a table.

17. **Which SQL clause filters grouped results based on an aggregate condition?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) WHERE  
   (b) ORDER BY  
   (c) HAVING  
   (d) DISTINCT

   answer: c — HAVING  
   explanation: HAVING: Filters grouped results based on aggregate conditions. WHERE: Filters individual rows before grouping. ORDER BY: Sorts query results in ascending or descending order. DISTINCT: Removes duplicate records from query results.

18. **Which SQL statement removes all rows from a table while retaining the table structure?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) DROP TABLE  
   (b) TRUNCATE TABLE  
   (c) ALTER TABLE  
   (d) CREATE TABLE

   answer: b — TRUNCATE TABLE  
   explanation: TRUNCATE TABLE: Removes all rows but retains the table structure. DROP TABLE: Deletes the entire table, including its structure. ALTER TABLE: Modifies the table structure. CREATE TABLE: Creates a new table.

19. **Which SQL join returns only rows that satisfy the join condition in** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) LEFT JOIN  
   (b) RIGHT JOIN  
   (c) FULL OUTER JOIN  
   (d) INNER JOIN

   answer: d — INNER JOIN  
   explanation: INER JOIN = Matching rows only. LEFT JOIN = All left rows. RIGHT JOIN = All right rows. FULL JOIN = All rows from both tables.

20. **If you want to sort the results of a student list query based on their GPA from highest to lowest, which clause would you append?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) GROUP BY GPA ASC  
   (b) ORDER BY GPA DESC  
   (c) SORT BY GPA  
   (d) HAVING GPA HIGHEST

   answer: b — ORDER BY GPA DESC  
   explanation: In SQL, the ORDER BY clause is used to sort the result set, and the DESC keyword specifies that the sorting should be in descending order (from highest to lowest).

21. **Which SQL command is used to retrieve data from a database?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) INSERT  
   (b) UPDATE  
   (c) SELECT  
   (d) DELETE

   answer: c — SELECT  
   explanation: The SELECT statement is used in SQL to retrieve or fetch data from one or more database tables. Example: SELECT \\\* FROM Student;

22. **Which SQL clause is used to filter rows (records) in a query?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) SELECT  
   (b) WHERE  
   (c) ORDER BY  
   (d) GROUP BY

   answer: b — WHERE  
   explanation: The WHERE \*\*clause\*\* is used to filter individual rows (records) in a SQL query. It extracts only the records that fulfill a specified condition.

23. **Which symbol is used as a wildcard in SQL LIKE operator?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) #  
   (b) %  
   (c) &  
   (d) @

   answer: b — %  
   explanation: % (percent) – Matches zero or more characters. \*\*Example:\*\* SELECT \\\* FROM student WHERE name LIKE ‘A%’;

24. **Which SQL command is used to give user permission to access a table?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) GRANT  
   (b) REVOKE  
   (c) COMMIT  
   (d) CREATE

   answer: a — GRANT  
   explanation: GRANT used to give privileges/permissions to a user (like SELECT, INSERT, UPDATE etc) on a database object (table, view). \*\*Example:\*\* GRANT SELECT ON student TO Table1;

25. **What is the best method to protect passwords when storing them in a database?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) Store passwords as plain text  
   (b) Store passwords using encryption only  
   (c) Store passwords using salted hashing  
   (d) Store passwords in a text file

   answer: c — Store passwords using salted hashing  
   explanation: The best method to protect passwords in a database is salted hashing using a slow, secure hashing algorithm. A salt is added to the hashing process to force their uniqueness, increase their complexity without increasing user requirements, and mitigate password attacks like hash tables.

26. **Which one of the following is not a command/keyword in SQL?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) REMOVE  
   (b) ORDER BY  
   (c) SELECT  
   (d) WHERE

   answer: a — REMOVE  
   explanation: \*\*REMOVE\*\* → Not an SQL command SQL uses \*\*DELETE\*\* to remove records, not \*\*REMOVE.\*\*

27. **Which concept ensures that a sender cannot deny having sent a message?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Non-repudiation  
   (d) Availability

   answer: c — Non-repudiation  
   explanation: \*\*Confidentiality:\*\* Ensures data is accessible only to authorized users. Integrity: Ensures data is not altered during transmission. \*\*Non-repudiation (Correct):\*\* Ensures sender cannot deny sending the message. Availability: Ensures systems and data are accessible when needed.

28. **After groups have been established, SQL applies predicates in the clause, allowing aggregate functions to be used.** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) Having  
   (b) Where  
   (c) With  
   (d) Select

   answer: a — Having  
   explanation: In SQL, the HAVING clause is used to apply conditions to groups of data after the GROUP BY clause. It allows the use of aggregate functions such as SUM, COUNT, AVG, MAX and MIN to filter grouped results. See the following table find the department where average salary more then 45000. | Department | Salary | |---|---| | IT | 50000 | | IT | 60000 | | HR | 40000 | | HR | 45000 | \*\*SQL:\*\* ```sql SELECT Department, AVG(Salary) FROM Employee GROUP BY Department HAVING AVG(Salary) > 45000; ``` \*\*Result:\*\* IT

29. **Which command is used to remove a table?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) DELETE  
   (b) DROP  
   (c) REMOVE  
   (d) Truncate

   answer: b — DROP  
   explanation: DROP command is used to completely remove a table from the database. Truncate Removes all rows but keeps the table structure

## Transaction Management & ACID (21)







1. **Abbreviate ACID?** *[nipu bhai mcq 741]*  
   (a) Atomicity, Consistency, Isolation, Durability  
   (b) Atomicity, Concurrency, Isolation, Duplicity  
   (c) Aggregation, Consistency, Isolation, Durability  
   (d) Atomicity, Consistency, Identity, Durability

   answer: a — Atomicity, Consistency, Isolation, Durability  
   explanation: A—Atomicity: All or Nothing C—Consistency: Valid State → Valid State I—Isolation: Transactions don't improperly interfere D—Durability: Committed data survives failures

2. **A transaction T1 updates a database and successfully executes COMMIT. Immediately afterward, the database server crashes. When the system is restarted, the updates performed by T1 are still present.** *[nipu bhai mcq 741]*  
   Which ACID property is primarily responsible for this behavior? [nipu bhai mcq 741]

   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: d — Durability  
   explanation: Once a transaction has successfully committed, its changes must not be lost because of a subsequent system crash. This guarantee is provided by Durability.

3. **A bank transaction transfers 5,000 from Account A to Account B. The system performs:** *[nipu bhai mcq 741]*  
   Debit 5,000 from A
   Credit 5,000 to B
   Suppose the system crashes after debiting A but before crediting B. Which ACID property primarily ensures that the database does not remain in this incomplete state? [nipu bhai mcq 741]

   (a) Consistency  
   (b) Atomicity  
   (c) Isolation  
   (d) Durability

   answer: b — Atomicity  
   explanation: Atomicity means the transaction is all-or-nothing: either both the debit from A and the credit to B happen, or neither does. If the system failed between the two steps, atomicity is what guarantees the debit is rolled back.

4. **A ______ consists of a sequence of query and/or update statements.** *[nipu bhai mcq 741]*  
   (a) Transaction  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: a — Transaction  
   explanation: Transaction is a set of operation until commit.

5. **Which of the following makes the transaction permanent in the database?** *[nipu bhai mcq 742]*  
   (a) View  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: b — Commit  
   explanation: Commit work commits the current transaction.

6. **In case of any shut down during a transaction before commit which of the following statements is done automatically?** *[nipu bhai mcq 742]*  
   (a) View  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: c — Rollback  
   explanation: Once a transaction has executed commit work, its effects can no longer be undone by rollback work.

7. **Which of the following best defines a transaction?** *[nipu bhai mcq 742]*  
   (a) A single SQL SELECT statement only  
   (b) A sequence of database operations treated as one logical unit  
   (c) A database table  
   (d) A backup of the database

   answer: b — A sequence of database operations treated as one logical unit  
   explanation: A transaction is a sequence of operations such as read, insert, update, or delete that forms one logical unit of work. Example: UPDATE Account SET balance = balance - 100; UPDATE Account SET balance = balance + 100; COMMIT; Both updates together can constitute one transaction.

8. **Which SQL command makes the changes of the current transaction permanent?** *[nipu bhai mcq 742]*  
   (a) SAVEPOINT  
   (b) ROLLBACK  
   (c) COMMIT  
   (d) DELETE

   answer: c — COMMIT  
   explanation: COMMIT makes every change of the current transaction permanent and visible to other users. ROLLBACK undoes them, and SAVEPOINT only marks a point you could roll back to.

9. **Suppose a transaction performs several UPDATE operations but the system crashes before COMMIT. What should happen to the uncommitted changes when the database recovers?** *[nipu bhai mcq 742]*  
   (a) They must be retained  
   (b) They must be rolled back  
   (c) They must be committed  
   (d) They are converted into a view

   answer: b — They must be rolled back  
   explanation: A transaction that has not committed should not leave its partial changes in the database. This relates to the Atomicity property of ACID. Atomicity = All or Nothing

10. **A transaction has completed all its operations successfully and is ready to commit. Which state is it in?** *[nipu bhai mcq 743]*  
   (a) Active  
   (b) Failed  
   (c) Partially committed  
   (d) Aborted

   answer: c — Partially committed  
   explanation: A simplified transaction state sequence is: Active ↓ Partially Committed ↓ Committed If an error occurs: Active → Failed → Aborted

11. **A bank transfer crashes after debiting one account but before crediting the other the system rolls back the debit. Which ACID property ensures this?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Isolation  
   (b) Consistency  
   (c) Durability  
   (d) Atomicity

   answer: d — Atomicity  
   explanation: Atomicity is an ACID property that ensures a transaction is completed entirely or not at all. In this bank transfer example: i. The system debits money from Account A. ii. Before crediting Account B, the system crashes. iii. The system rolls back the debit operation. iv. The money remains in Account A. This means the transaction is treated as a single unit: Either all operations succeed, or none of them take effect.

12. **Which property of ACID guarantees that a transaction's changes committed completely or rolled back?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

   answer: c — Atomicity  
   explanation: Atomicity ensures that a database transaction is completed entirely or not at all. If any part of the transaction fails, all changes are rolled back.

13. **UX stands for:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) User Execution  
   (b) User Experience  
   (c) Universal Extension  
   (d) Unified Exchange

   answer: b — User Experience  
   explanation: It refers to the \*\*overall experience a user has when interacting with a website, mobile app, software, or system.\*\* Example: Consider a banking app: ▪ Easy to log in → Good UX ▪ Simple navigation → Good UX ▪ Fast response → Good UX ▪ Easy-to-understand error messages → Good UX ▪ Easy transaction process → Good UX

14. **What does RTGS stand for in banking?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) Real-Time Gross Settlement  
   (b) Ready Transaction Gross System  
   (c) Reserve Transfer Gross System  
   (d) Real-Time General Settlement

   answer: a — Real-Time Gross Settlement  
   explanation: RTGS stands for Real-Time Gross Settlement — a system in which large interbank payments are settled one by one, immediately, instead of being batched up for later clearing.

15. **What is the full meaning of RTGS?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) Real Time Gross Settlement  
   (b) Real Transfer Global System  
   (c) Rapid Transaction Guarantee Service  
   (d) Real Time Gateway System

   answer: a — Real Time Gross Settlement  
   explanation: RTGS stands for Real Time Gross Settlement. ▪ Real Time → Transactions are processed immediately. ▪ Gross → Each transaction is settled individually, not netted with others. ▪ Settlement → The actual transfer of funds between banks is completed. ▪ BEFTN → Bangladesh Electronic Fund Transfer Network. ▪ NPSB → National Payment Switch Bangladesh.

16. **Which one is not an ACID property?** *[49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) Authenticity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: a — Authenticity  
   explanation: ACID properties are used in database transactions to ensure reliability. They are: A – Atomicity (Translation will successfully complete or failure.) C – Consistency (database remains valid before and after transaction) I – Isolation (transactions do not interfere with each other) D – Durability (if one translation is commit then data permanently store in database .If system is crash or failure data will not loss.) Authenticity is not part of ACID.

17. **Which command can we use to save all transactions?** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) save point  
   (b) commit  
   (c) save  
   (d) rollback

   answer: b — commit  
   explanation: In DBMS/SQL, the COMMIT command is used to permanently save all transactions made in the database. COMMIT: Saves all changes permanently. ROLLBACK: Cancels changes and restores previous state. SAVEPOINT: Creates a point to rollback to later.

18. **"Either all of its operations are executed or none." – this refers to:** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) Consistency  
   (b) Isolation  
   (c) Atomicity  
   (d) Durability

   answer: c — Atomicity  
   explanation: ACID properties are used in database transactions to ensure reliability. They are: A – Atomicity (transaction is all-or-nothing) C – Consistency (database remains valid before and after transaction) I – Isolation (transactions do not interfere with each other) D – Durability (committed data is permanently saved)

19. **Cascadeless schedules prevent:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) deadlocks  
   (b) aborts  
   (c) reading uncommitted data  
   (d) Long transactions

   answer: c — reading uncommitted data  
   explanation: In database systems, a cascadeless schedule ensures that a transaction can only read data that has already been committed by the transaction that modified it. Because transactions never read uncommitted data, the failure and rollback (abort) of one transaction will never force other transactions to roll back in a "cascading" chain reaction.

20. **Write-ahead logging requires:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Data first, log later  
   (b) No redo phase  
   (c) log record flushed before data page  
   (d) None of the above

   answer: c — log record flushed before data page  
   explanation: Write-ahead logging requires the log record of a change to reach stable storage before the modified data page is written. That ordering is what lets the system redo or undo the change after a crash.

21. **What does ACID stand for in database transactions?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) All Columns in Database  
   (b) Atomicity, Consistency, Isolation, Durability  
   (c) Automated Commit in Database  
   (d) Association of Conditions in Data

   answer: b — Atomicity, Consistency, Isolation, Durability  
   explanation: ACID stands for Atomicity, Consistency, Isolation and Durability — the four guarantees a database transaction must satisfy.

## DBMS Concepts & Architecture (13)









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

3. **ODBC stands for** *[nipu bhai mcq 737]*  
   (a) Object Database Connectivity.  
   (b) Oral Database Connectivity.  
   (c) Oracle Database Connectivity.  
   (d) Open Database Connectivity.

   answer: d — Open Database Connectivity.  
   explanation: ODBC stands for Open Database Connectivity. It is a standard programming interface that lets one application talk to many different database systems through a driver, without the program being rewritten for each one.

4. **A logical schema** *[nipu bhai mcq 737]*  
   (a) is the entire database.  
   (b) is a standard way of organising information into accessible parts.  
   (c) describes how data is actually stored on disk.  
   (d) both (A) and (c)

   answer: a — is the entire database.  
   explanation: A logical schema is the complete logical description of the database — all the tables, their columns and the relationships between them — so it stands for the entire database at the logical level. How the data is actually laid out on disk is the physical schema, not the logical one.

5. **Architecture of the database can be viewed as** *[nipu bhai mcq 737]*  
   (a) two levels.  
   (b) four levels.  
   (c) three levels.  
   (d) one level.

   answer: c — three levels.  
   explanation: The standard ANSI/SPARC database architecture has three levels: the external (view) level that each user sees, the conceptual (logical) level describing the whole database, and the internal (physical) level describing the storage.

6. **The database environment has all of the following components except:** *[nipu bhai mcq 738]*  
   (a) users.  
   (b) separate files.  
   (c) database.  
   (d) database administrator.

   answer: a — users.  
   explanation: A database environment consists of the database itself, the DBMS, the users and the database administrator; the whole point of it is to replace the old scheme of separate, unconnected files. So “separate files” is the odd one out. NOTE: the book keys “users”, which does not match the usual reading of this question, so the key should be reviewed.

7. **Which one of the following statements is false?** *[nipu bhai mcq 739]*  
   (a) The data dictionary is normally maintained by the database administrator.  
   (b) Data elements in the database can be modified by changing the data dictionary.  
   (c) The data dictionary contains the name and description of each data element.  
   (d) A data dictionary is a tool used exclusively by the database administrator.

   answer: b — Data elements in the database can be modified by changing the data dictionary.  
   explanation: Data elements in a database can certainly be modified — that is what UPDATE and ALTER are for — so that statement is the false one. The data dictionary really does hold the names, types and widths of all fields and is maintained by the DBMS.

8. **It is better to use files than a DBMS when there are** *[nipu bhai mcq 739]*  
   (a) Stringent real-time requirements.  
   (b) Multiple users wish to access the data.  
   (c) Complex relationships among data.  
   (d) All of the above.

   answer: b — Multiple users wish to access the data.  
   explanation: A plain file system can be faster than a DBMS when the application has stringent real-time needs and simple, fixed access patterns, because it avoids the DBMS's extra layers. Multiple users, complex relationships and shared access are the very reasons to choose a DBMS. NOTE: the book keys “multiple users wish to access the data”, which is the opposite of the usual answer, so this key should be reviewed.

9. **The most effective primary defense against SQL injection is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) Parameterized queries  
   (b) Longer passwords  
   (c) Longer session timeouts  
   (d) Disabling cookies

   answer: a — Parameterized queries  
   explanation: Parameterized queries → also called prepared statements are the most effective primary defense against SQL injection. It prevents user input from being interpreted as executable SQL code. Longer passwords → Improve password security. Longer session timeouts → Do not prevent SQL injection. Disabling cookies → Does not prevent SQL injection.

10. **Which attack redirects users to a fake website?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) Phishing  
   (b) Pharming  
   (c) Man-in-the-Middle (MitM)  
   (d) SQL Injection

   answer: b — Pharming  
   explanation: Pharming or DNS cache poisioning → A cyberattack that redirects a user's web traffic from a legitimate website to a fake, fraudulent website. Phishing is a type of Social Engineering Attack in which an attacker tricks people into revealing sensitive information, such as passwords, banking details, or login credentials, by using fake emails, SMS messages, or malicious links.

11. **Blockchain is best described as:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) A centralized database controlled by one organization  
   (b) A distributed and tamper-resistant digital ledger  
   (c) A computer virus  
   (d) A web browser technology

   answer: b — A distributed and tamper-resistant digital ledger  
   explanation: Blockchain is best described as a distributed and tamper-resistant digital ledger.

12. **Data —— is the ability to modify a schema definition in a level without affecting the next higher level.** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   (a) binding  
   (b) abstraction  
   (c) mapping  
   (d) independence

   answer: d — independence  
   explanation: Data independence is the ability to modify a schema definition in a level without affecting the next higher level. This DBMS concept ensures changes to physical storage or logical structure (such as adding/removing attributes) do not disrupt user applications or external views. \*\*Binding:\*\* Assigns values or types to variables. Abstraction: Hides unnecessary details. \*\*Mapping:\*\* Connects schemas at different levels. \*\*Independence (Correct):\*\* Modify schema without affecting higher levels.

13. **Which of the following effectively mitigates "Social Engineering" attacks?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) Installing a stronger firewall  
   (b) Regular security awareness training for employees  
   (c) Increasing the complexity of database passwords  
   (d) Upgrading the server RAM

   answer: b — Regular security awareness training for employees  
   explanation: Training mitigates social engineering. Social engineering meAns: Tricking people into giving information or doing something they shouldn't. The attacker attacks the person, not necessarily the computer. Regular security awareness training mitigates social engineering

## Keys in DBMS (13)










1. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Primary Key  
   (b) Foreign Key  
   (c) Entity  
   (d) Null

   answer: a — Primary Key  
   explanation: A primary key guarantees uniqueness: no two rows may share its value and it cannot be NULL. A foreign key only points at another table's key.

2. **In case of entity integrity, the primary key maybe** *[nipu bhai mcq 738]*  
   (a) not Null  
   (b) Null  
   (c) both Null  
   (d) any value

   answer: a — not Null  
   explanation: Entity integrity says the primary key must uniquely identify every row, so it can never be NULL — a NULL would mean the row has no identity. It must also be unique.

3. **E-R model uses this symbol to represent a weak entity set?** *[nipu bhai mcq 739]*  
   (a) Dotted rectangle.  
   (b) Diamond  
   (c) Doubly outlined rectangle  
   (d) None of these

   answer: c — Doubly outlined rectangle  
   explanation: 45. Consider the following statements: 1. A domain specifies the set of permissible values for an attribute. 2. If an attribute contains NULL values, that attribute cannot be a candidate key.

4. **Key to represent the relationship between tables is called** *[nipu bhai mcq 739]*  
   (a) Primary key  
   (b) Secondary Key  
   (c) Foreign Key  
   (d) None of these

   answer: c — Foreign Key  
   explanation: A foreign key is a column in one table that holds the primary-key value of another table, and that is what records the relationship between the two tables.

5. **An instance of relational schema R (A, B, C) has distinct values of A, including NULL values. Which one of the following is true?** *[nipu bhai mcq 740]*  
   (a) A is a candidate key  
   (b) A is not a candidate key  
   (c) A is a Primary Key  
   (d) Both (A) and ©

   answer: b — A is not a candidate key  
   explanation: A candidate key must be unique and must never be NULL. Since the column A contains NULL values, A cannot be a candidate key (and therefore cannot be the primary key either).

6. **Data dictionary is** *[nipu bhai mcq 754]*  
   (a) Large collection of data mostly stored in a computer system  
   (b) The removal of noise errors and incorrect input from a database  
   (c) The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes the tables and foreign key relations hips.  
   (d) None of these

   answer: c — The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes the tables and foreign key relations hips.  
   explanation: A data dictionary is the systematic description of the syntactic structure of the data — the names, types, widths and meanings of every data item, kept as metadata about the database.

7. **Data cleaning is** *[nipu bhai mcq 754]*  
   (a) Large collection of data mostly stored in a computer system  
   (b) The removal of noise errors and incorrect input from a database  
   (c) The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes of the tables and foreign key relationships.  
   (d) None of these

   answer: b — The removal of noise errors and incorrect input from a database  
   explanation: Data cleaning is the step that removes noise, errors and inconsistent records from the data before it is analysed, so that the results of mining or reporting can be trusted.

8. **A column that refers to the primary key of another table is called a-** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Candidate key  
   (b) Foreign key  
   (c) Super key  
   (d) Composite key

   answer: b — Foreign key  
   explanation: A Foreign Key is a column (or group of columns) in one table that refers to the primary key of another table. Example: Student table: Student_ID (Primary Key) Marks table: Student_ID (Foreign Key)

9. **In an ER diagram, a rectangle represents:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Relationship  
   (b) Attribute  
   (c) Entity  
   (d) Primary Key

   answer: c — Entity  
   explanation: \*\*Rectangle → Entity\*\* \*\*Diamond → Relationship\*\* \*\*Oval → Attribute\*\* Underlined Attribute → Primary Key

10. **Which one is used to uniquely identify a record in a database table?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Foreign Key  
   (b) Primary Key  
   (c) Candidate Key  
   (d) Composite Key

   answer: b — Primary Key  
   explanation: A \*\*primary key\*\* is used to uniquely identify a record or row in a database table.

11. **A primary key:** *[49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) Can have NULL  
   (b) Uniquely identifies each row  
   (c) must be a foreign key  
   (d) Can have duplicates

   answer: b — Uniquely identifies each row  
   explanation: A Primary Key is a specific column (or set of columns) in a database table that ensures every record is unique. By definition, it cannot contain NULL values, because you can't identify something that is "nothing" or unknown. It also cannot have duplicates; every entry in that column must be one-of-a-kind, like a Fingerprint or a National ID number.

12. **In a hospital, a patient file stores name, disease, date of admission, room number, bed number, as information. Which should be the primary key in this case?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Name  
   (b) Date of admission  
   (c) Disease  
   (d) None of the above

   answer: d — None of the above  
   explanation: A primary key must uniquely identify each patient record. Given attributes: ▪ Name → Two patients can have the same name ▪ Date of admission → Multiple patients can be admitted on the same date ▪ Disease → Many patients can have the same disease Therefore, none of these can reliably serve as a primary key.

13. **Which key is known as the minimal super key?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Primary key  
   (b) Secondary key  
   (c) Foreign key  
   (d) Candidate key

   answer: d — Candidate key  
   explanation: A candidate key is a minimal super key — it identifies a row uniquely and no attribute can be removed from it without losing that property. The primary key is just the candidate key the designer chooses.

## Normalization (10)







1. **Which is a bottom-up approach to database design that design by examining the relationship between attributes:** *[nipu bhai mcq 742]*  
   (a) Functional dependency  
   (b) Database modeling  
   (c) Normalization  
   (d) Decomposition

   answer: c — Normalization  
   explanation: Normalisation is the process of removing redundancy and unwanted data.

2. **Which approach starts by analyzing functional dependencies among attributes and then decomposes relations into smaller relations?** *[nipu bhai mcq 743]*  
   (a) ER Modeling  
   (b) Normalization  
   (c) Query Processing  
   (d) Indexing

   answer: b — Normalization  
   explanation: Normalization is a bottom-up approach to database design. It uses functional dependencies to identify better relational structures.

3. **Which forms are based on the concept of functional dependency:** *[nipu bhai mcq 743]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

   answer: c — 3NF  
   explanation: The table is in 3NF if every non-prime attribute of R is non-transitively dependent (i.e. directly dependent) on every superkey of R. 80. \*\*Consider relation:\*\* STUDENT(Roll, Name, Dept, DeptHead) \*\*Suppose:\*\* Dept → DeptHead What does this functional dependency mean? [nipu bhai mcq 743] a) Roll determines DeptHead b) DeptHead determines Dept c) Dept determines DeptHead d) Name determines Dept Ans: c Dept → DeptHead means for a particular department, there is only one corresponding department head.

4. **In the ______ normal form, a composite attribute is converted to individual attributes.** *[nipu bhai mcq 744]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

   answer: a — First  
   explanation: The first normal form is used to eliminate the duplicate information.

5. **A table on the many side of a one to many or many to many relationship must:** *[nipu bhai mcq 744]*  
   (a) Be in Second Normal Form (2NF)  
   (b) Be in Third Normal Form (3NF)  
   (c) Have a single attribute key  
   (d) Have a composite key

   answer: d — Have a composite key  
   explanation: The relation in second normal form is also in first normal form and no partial dependencies on any column in primary key.

6. **Which normal form primarily eliminates partial functional dependencies on a candidate key?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Boyce-Codd Normal Form (BCNF)

   answer: b — Second Normal Form (2NF)  
   explanation: First Normal Form (1NF): Atomic values (no repeating groups). Second Normal Form (2NF): Eliminates partial dependencies. Third Normal Form (3NF): Eliminates transitive dependencies. Boyce-Codd Normal Form (BCNF): Every determinant must be a superkey. Fourth Normal Form (4NF): Eliminates non-trivial multivalued dependencies.

7. **Which normal form eliminates transitive dependencies of non-key attributes on candidate keys?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Fourth Normal Form (4NF)

   answer: c — Third Normal Form (3NF)  
   explanation: Third Normal Form removes transitive dependencies: no non-key attribute may depend on another non-key attribute. 2NF only removes partial dependencies on part of a composite key, and 4NF deals with multivalued dependencies.

8. **Which normal form eliminates partial dependency on a candidate key?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: b — 2NF  
   explanation: 1NF(First Normal Form) → Remove multivalued attributes. 2NF(Second Normal Form) → Remove partial dependency. 3NF(Third Normal Form) → Remove functional dependency. BCNF(Boyce-Codd Normal Form) → Make sure every determinant is a candidate key.

9. **Which normal form is used to remove partial dependency?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) First Normal Form (1NF)  
   (b) Second Normal Form (2NF)  
   (c) Third Normal Form (3NF)  
   (d) Boyce-Codd Normal Form (BCNF)

   answer: b — Second Normal Form (2NF)  
   explanation: The \*\*Second Normal Form (2NF)\*\* is used to remove partial dependency. Every non-key attribute must depend on the whole primary key, not just a part of it.

10. **_________reduces redundancy and improves integrity:** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) Indexing  
   (b) Normalization  
   (c) Denormalization  
   (d) Partitioning

   answer: b — Normalization  
   explanation: Normalization is a database design process that reduces redundancy and improves data integrity by organizing data into well-structured tables. \*\*Other options:\*\* Indexing: Speeds up data retrieval. Denormalization: Adds redundancy for performance. Partitioning: Divides data for management/performance.

## Relational Model & Terminology (8)







1. **Consider a relation STUDENT with the following structure:** *[nipu bhai mcq 737]*  
   | Roll_No | Name | Department | CGPA |
   |---|---|---|---|
   | 101 | A | CSE | 8.5 |
   | 102 | B | EEE | 7.8 |
   | 103 | C | CSE | 9.1 |
   | 104 | D | ME | 8.0 |
   Which of the following is false?

   (a) Cardinality = 4 and Degree = 4  
   (b) Here number of attribute is 4.  
   (c) Roll_no may be primary key.  
   (d) Cardinality = 8 and Degree = 4

   answer: d — Cardinality = 8 and Degree = 4  
   explanation: Cardinality = number of tuples/rows = 4. Degree = number of attributes/columns = 4. Therefore: Cardinality = 4, Degree = 4.

2. **Relational calculus is a** *[nipu bhai mcq 737]*  
   (a) Procedural language.  
   (b) Non- Procedural language.  
   (c) Data definition language.  
   (d) High-level language.

   answer: b — Non- Procedural language.  
   explanation: Relational calculus is non-procedural (declarative): you only state what you want, not how to get it. Relational algebra is the procedural counterpart, where you spell out the sequence of operations.

3. **In a relational model, relations are termed as** *[nipu bhai mcq 737]*  
   (a) Tuples.  
   (b) Attributes  
   (c) Tables.  
   (d) Rows.

   answer: c — Tables.  
   explanation: In the relational model a relation is implemented as a table: its rows are tuples and its columns are attributes. So “relation” is the formal word for a table.

4. **The external schema represents the physical storage structure of the database.** *[nipu bhai mcq 737]*  
   Which of the following is correct? [nipu bhai mcq 737]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  
   explanation: Statement 1 → True: Cardinality means the number of tuples, so it is 500. Statement 2 → True: Degree means the number of attributes, so it is 4. Statement 3 → True: The conceptual schema represents the overall logical structure of the database. Statement 4 → False: Physical storage is described by the internal schema, not the external schema.

5. **The cardinality of a relation refers to the number of attributes in the relation.** *[nipu bhai mcq 739]*  
   Which of the following is correct? [nipu bhai mcq 739]

   (a) 1, 2 and 4 only  
   (b) 1, 3 and 4 only  
   (c) 2, 4 and 5 only  
   (d) 1, 2, 3 and 5 only

   answer: a — 1, 2 and 4 only  
   explanation: 1 → True: A domain defines the possible/permissible values of an attribute. 2 → True: A candidate key must uniquely identify tuples and cannot contain NULL values. 3 → False: A primary key cannot contain NULL. 4 → True: Natural Join can be represented conceptually using Cartesian Product + Selection + Projection. 5 → False: Cardinality = number of tuples (rows). Degree = number of attributes (columns).

6. **SET concept is used in:** *[nipu bhai mcq 739]*  
   (a) Network Model  
   (b) Hierarchical Model  
   (c) Relational Model  
   (d) None of these

   answer: a — Network Model  
   explanation: The network data model is the one built on the SET concept: a set type links one owner record to many member records, which is how the model represents many-to-many relationships.

7. **Relational Algebra is** *[nipu bhai mcq 739]*  
   (a) Data Definition Language.  
   (b) Meta Language  
   (c) Procedural Query Language  
   (d) None of the above

   answer: c — Procedural Query Language  
   explanation: Relational algebra is a procedural query language: a query is written as a sequence of operations (select, project, join, union) that say exactly how the answer is to be produced.

8. **A set of possible data values is called** *[nipu bhai mcq 740]*  
   (a) attribute.  
   (b) degree.  
   (c) tuple.  
   (d) domain.

   answer: d — domain.  
   explanation: The set of all permitted values for an attribute is its domain — for example the domain of a “grade” column might be {A, B, C, D, F}. An attribute is the column itself, a tuple is a row, and degree is the number of attributes.

## Indexing & Query Optimization (5)







1. **Match the following:** *[nipu bhai mcq 734]*  
   | List - I | List - II |
   |---|---|
   | (a) Sequential Search | (i) Dynamic programming principle |
   | (b)Branch - and - bound | (ii) repeatedly double index |
   | (c) Exponential Search | (iii) O(LogN) |
   | (d) Binary Search | (iv)O(N) |
   | | (a) | (b) | (c) | (d) |
   |---|---|---|---|---|
   | (1) | (i) | (iv) | (iii) | (ii) |
   | (2) | (iv) | (i) | (ii) | (iii) |
   | (3) | (i) | (iv) | (ii) | (iii) |
   | (4) | (iv) | (ii) | (i) | (iii) |

   (a) (1)  
   (b) (2)  
   (c) (3)  
   (d) (4)

   answer: b — (2)  
   explanation: Sequential Search takes O(N) time complexity for doing the search operation. For branch and bound search Dynamic programming principle can be used to discard redundant partial paths. In Exponential Search, we repeatedly double the index until either i is greater than or equal to the length of the array or the value at index i is greater than or equal to the target value x. Binary Search takes O(LogN) time complexity for doing the search operation. So, option (B) is correct.

2. **The chromatic index of a bipartite graph with at least one edge is:** *[49th Special BCS (Computer Science) nipu bhai mcq 830]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: \*\*Bipartite Graphs\*\* The chromatic number of a bipartite graph (with at least 1 edge) is 2. [Figure: bipartite graph diagram]

3. **In an array-based implementation of a complete binary tree, what is the index of the left child of a node at index i (assuming zero-based indexing)?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) 2i  
   (b) 2i + 1  
   (c) i + 1  
   (d) i - 1

   answer: b — 2i + 1  
   explanation: In a complete binary tree stored in an array (zero-based indexing): If a node is at index i: Left child index = 2i + 1 Right child index = 2i + 2 Parent index = ceil (i - 1) / 2 In a complete binary tree, we must complete the current level entirely from left to right before moving down to a new level. Nodes in a complete binary tree can have 1 or 2 children, though the single child must always be a left child because while inserting data we can not insert data as right child of a parent if there is no left child of that parent, we must need to insert the left child first. A complete binary tree can be implemented very easily using array as a complete binary tree contains absolutely no gaps. Assuming a 0-indexed array for a complete binary tree, if a node is at index i, then its left child will be at 2i + 1 index and right child will be at 2i + 2 index.

4. **What is the role of an index in a database?** *[49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) To store large binary objects  
   (b) To store data integrity constraints  
   (c) To boost the speed of data retrieval operations  
   (d) To group the related table together

   answer: c — To boost the speed of data retrieval operations  
   explanation: Indexing is a very useful technique that helps optimizing the search time in database queries. Indexing improves the query speed, optimized data sorting.

5. **What data structure is often results in a time-space tradeoff by using extra memory to speed up operations?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) Arrays  
   (b) Hash tables  
   (c) Stacks  
   (d) Queues

   answer: b — Hash tables  
   explanation: Hash tables use extra memory for an underlying array and hash calculations to reduce search, insertion, and deletion times down to an average of O(1) constant time. \*\*Examples of other similar tradeoffs:\*\* ▪ B-Trees/Indexing Trees: Use extra memory pointers and node structures to speed up database and disk searches. ▪ Memoization: Store previously computed results in memory to avoid repeating expensive calculations.

## SQL Joins (3)







1. **Cartesian product in relational algebra is** *[nipu bhai mcq 737]*  
   (a) a Unary operator.  
   (b) a Binary operator.  
   (c) a Ternary operator.  
   (d) not defined.

   answer: b — a Binary operator.  
   explanation: The Cartesian product takes two relations and pairs every tuple of the first with every tuple of the second, so it needs two operands — it is a binary operator. Operators such as selection and projection work on one relation and are unary.

2. **______ produces the relation that has attributes of R1 and R2** *[nipu bhai mcq 739]*  
   (a) Cartesian product  
   (b) Difference  
   (c) Intersection  
   (d) Product

   answer: a — Cartesian product  
   explanation: The Cartesian product of R1 and R2 produces a relation whose attributes are all the attributes of R1 followed by all the attributes of R2, with every row of R1 paired with every row of R2.

3. **The natural join is equal to:** *[nipu bhai mcq 740]*  
   (a) Cartesian Product  
   (b) Combination of Union and Cartesian product  
   (c) Combination of selection and Cartesian product  
   (d) Combination of projection and Cartesian product

   answer: d — Combination of projection and Cartesian product  
   explanation: A natural join is built from simpler operations: take the Cartesian product, keep only the rows where the common attributes are equal (selection), then remove the duplicate copy of those common columns (projection). The book's key points at the projection-plus-product wording; the selection step is part of it too.

## PL/SQL & Triggers (3)







1. **The conceptual view represents only a particular user's portion of the database.** *[nipu bhai mcq 736]*  
   Which of the following statements are correct? [nipu bhai mcq 736]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  
   explanation: 1 → True: Conceptual schema represents the complete logical structure of the database. 2 → True: External schemas provide user-specific views. 3 → True: Internal schema deals with physical storage details. 4 → False: A particular user's view belongs to the external schema, not the conceptual schema.

2. **Which attack tries common passwords against many different accounts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) SQL injection  
   (b) Password spraying  
   (c) XSS  
   (d) Replay attack

   answer: b — Password spraying  
   explanation: Password spraying tries a small number of commonly used passwords against a large number of different user accounts. Attackers use this method to stay below account lockout thresholds, which usually trigger after several failed attempts on a single account. Example: An attacker tries Welcome123 against 500 employee accounts instead of trying hundreds of passwords against one account.

3. **In the Model-View-Controller (MVC) architecture used in web applications, which component is responsible for handling HTTP requests such as GET and POST?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   (a) Model  
   (b) View  
   (c) Controller  
   (d) Both Model and View

   answer: c — Controller  
   explanation: MVC (Model–View–Controller) is a software design pattern that divides a web application into three main components: | Component | Responsibility | |---|---| | Model | Handles data and database logic | | View | Manages the user interface (UI) | | Controller | Handles user requests and application flow | \*\*The Controller is responsible for:\*\* - Handling HTTP requests such as GET, POST, PUT, and DELETE - Processing user input - Calling the appropriate business logic - Managing communication between the Model and the View In simple terms, the Controller acts as an intermediary that receives user requests, interacts with the Model to process data, and then returns the result through the View.

## Concurrency Control & Locking (2)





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

## ER Diagram & Data Modeling (1)







1. **An entity set that does not have sufficient attributes to form a primary key is a** *[nipu bhai mcq 738]*  
   (a) strong entity set.  
   (b) weak entity set.  
   (c) simple entity set.  
   (d) primary entity set

   answer: b — weak entity set.  
   explanation: An entity set whose own attributes cannot identify its instances uniquely is a weak entity set. It has to borrow the primary key of its owner (strong) entity, together with its own partial key, to be identified.
