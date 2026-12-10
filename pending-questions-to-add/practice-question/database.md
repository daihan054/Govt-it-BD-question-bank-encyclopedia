<!-- TOC START -->
**Table of Contents** — 10 subtopics · 83 questions

MCQ **practice questions** for **Database**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [DBMS Concepts & Architecture (22)](#dbms-concepts--architecture-22)
- [SQL Commands & Queries (20)](#sql-commands--queries-20)
- [Transaction Management & ACID (10)](#transaction-management--acid-10)
- [Relational Model & Terminology (8)](#relational-model--terminology-8)
- [Normalization (7)](#normalization-7)
- [Keys in DBMS (6)](#keys-in-dbms-6)
- [Indexing & Query Optimization (5)](#indexing--query-optimization-5)
- [SQL Joins (3)](#sql-joins-3)
- [ER Diagram & Data Modeling (1)](#er-diagram--data-modeling-1)
- [PL/SQL & Triggers (1)](#plsql--triggers-1)

<!-- TOC END -->

---

## DBMS Concepts & Architecture (22)

1. **Which of the following maintains the Domain Name System?** *[nipu bhai mcq 488]*  
   (a) a single server  
   (b) a single computer  
   (c) distributed database system  
   (d) none of the mentioned

   answer: c — distributed database system  
   explanation: A domain name system is maintained by a distributed database system. It is a collection of multiple, logically interrelated databases distributed over a computer network.

2. **Which pillar of the CIA Triad is compromised if an unauthorized hacker modifies account balances in a bank database?** *[nipu bhai mcq 507]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) Non-repudiation

   answer: b — Integrity  
   explanation: Unauthorized modification or tampering with data directly violates the Integrity principle.

3. **Which tool could be used for detecting vulnerability through sql injection?** *[nipu bhai mcq 510]*  
   (a) nmap  
   (b) sqlmap  
   (c) bit defender  
   (d) UML

   answer: b — sqlmap  
   explanation: sqlmap automates finding and exploiting SQL injection holes in web applications. nmap scans ports, Bitdefender is an antivirus and UML is a modelling notation.

4. **When there is an excessive amount of data flow, which the system cannot handle, ______ attack takes place.** *[nipu bhai mcq 512]*  
   (a) Database crash attack  
   (b) DoS (Denial of Service) attack  
   (c) Data overflow Attack  
   (d) Buffer Overflow attack

   answer: d — Buffer Overflow attack  
   explanation: The Buffer overflow attack takes place when an excessive amount of data occurs in the buffer, which it cannot handle and lead to data being over-flow into its adjoined storage. This attack can cause a system or application crash and can lead to malicious entry-point.

5. **Which of this is an example of physical hacking?** *[nipu bhai mcq 513]*  
   (a) Remote Unauthorised access  
   (b) Inserting malware loaded USB to a system  
   (c) SQL Injection on SQL vulnerable site  
   (d) DDoS (Distributed Denial of Service) attack

   answer: b — Inserting malware loaded USB to a system  
   explanation: If a suspicious gain access to server room or into any confidential area with a malicious pen-drive loaded with malware which will get triggered automatically once inserted to USB port of any employee's PC; such attacks come under physical hacking, because that person in gaining unauthorized physical access to any room or organization first, then managed to get an employee's PC also, all done physically – hence breaching physical security.

6. **The primary objective of a Denial-of-Service attack is to:** *[nipu bhai mcq 514]*  
   (a) Steal encrypted passwords  
   (b) Make a service unavailable to legitimate users  
   (c) Modify database records  
   (d) Guess user passwords

   answer: b — Make a service unavailable to legitimate users  
   explanation: A Denial-of-Service attack aims to make a service unavailable to its legitimate users by exhausting its bandwidth, connections or CPU. Stealing or changing data is not its purpose.

7. **Consider the following:** *[nipu bhai mcq 514]*  
   A server receives an enormous number of requests.
   Legitimate users cannot access the service.
   The attack originates from many compromised machines.
   The attack is most likely:

   (a) Phishing  
   (b) DDoS  
   (c) SQL Injection  
   (d) Brute Force

   answer: b — DDoS  
   explanation: A flood of requests from many compromised machines that locks legitimate users out is a DDoS attack. Phishing, SQL injection and brute force do not work by exhausting a service.

8. **Consider the following statements:** *[nipu bhai mcq 514]*  
   1. SQL Injection targets database queries.
   2. It can potentially expose confidential data.
   3. Parameterized queries can help prevent it.
   4. It is primarily a physical security attack.
   Which are correct?

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) All four

   answer: b — 1, 2 and 3 only  
   explanation: SQL injection targets the database query, can expose confidential data, and parameterized queries are the standard defence, so statements 1, 2 and 3 hold. It is a software attack, not a physical one, so statement 4 is wrong.

9. **An attacker repeatedly tries different password combinations until the correct password is found. This is:** *[nipu bhai mcq 514]*  
   (a) Phishing  
   (b) Brute-force attack  
   (c) DNS spoofing  
   (d) SQL injection

   answer: b — Brute-force attack  
   explanation: Trying password after password until one works is a brute-force attack. Phishing tricks the user into handing the password over instead.

10. **Match the following:** *[nipu bhai mcq 514]*  
   | Attack | Characteristic |
   |---|---|
   | P. Phishing | 1. Repeated password guessing |
   | Q. SQL Injection | 2. Deceptive communication |
   | R. Brute Force | 3. Malicious database input |
   | S. DDoS | 4. Service unavailability |
   Choose the correct combination:

   (a) P-2, Q-3, R-1, S-4  
   (b) P-3, Q-2, R-4, S-1  
   (c) P-1, Q-4, R-2, S-3  
   (d) P-4, Q-1, R-3, S-2

   answer: a — P-2, Q-3, R-1, S-4  
   explanation: Phishing is deceptive communication, SQL injection feeds malicious input into a database query, brute force is repeated password guessing and DDoS makes a service unavailable - so P-2, Q-3, R-1, S-4.

11. **______ is the practice and precautions taken to protect valuable information from unauthorised access, recording, disclosure or destruction.** *[nipu bhai mcq 516]*  
   (a) Network Security  
   (b) Database Security  
   (c) Information Security  
   (d) Physical Security

   answer: c — Information Security  
   explanation: Information Security (abbreviated as InfoSec) is a process or set of processes used for protecting valuable information for alteration, destruction, deletion or disclosure by unauthorised users.

12. **Which of the following is a component of cyber security?** *[nipu bhai mcq 533]*  
   (a) Internet Of Things  
   (b) AI  
   (c) Database  
   (d) Attacks

   answer: a — Internet Of Things  
   explanation: The Internet of Things (IoT) is a network of physical objects embedded with sensors, software, and other technologies to connect and exchange data with other devices and systems through the internet.

13. **Which of the following is a type of cyber attack?** *[nipu bhai mcq 533]*  
   (a) Phishing  
   (b) SQL Injections  
   (c) Password Attack  
   (d) All of the above

   answer: d — All of the above  
   explanation: Attacks are Phishing, SQL Injections, and Password Attack. Phishing: The attacker sends a large number of fraudulent emails and gains access to the system. SQL Injections: The attacker gains access to the protected information by adding malicious code to the SQL server. Password Attack: Attackers gain access to the passwords unethically and gain access to the confidential data.

14. **Which of the following is an example of social engineering attack?** *[nipu bhai mcq 534]*  
   (a) SQL Injection  
   (b) Phishing email  
   (c) Denial of Service (DoS)  
   (d) Man-in-the-middle

   answer: b — Phishing email  
   explanation: Social engineering manipulates people to divulge confidential information. Phishing emails trick users into giving passwords or sensitive data.

15. **Which table is a permanent data bases that has an entry for each terminal symbol?** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Terminal table  
   (b) Literal table  
   (c) Identifier table  
   (d) Reductions

   answer: a — Terminal table  
   explanation: Terminal table is permanent database that has an entry for each terminal symbol.

16. **____ is not an application of AI.** *[nipu bhai mcq 690]*  
   (a) Database Management System  
   (b) Digital Assistants  
   (c) Natural Language Processing  
   (d) Computer Vision

   answer: a — Database Management System  
   explanation: DBMS is a traditional software system for managing dat(a) Digital assistants, NLP, and computer vision are direct applications of AI.

17. **ODBC stands for** *[nipu bhai mcq 737]*  
   (a) Object Database Connectivity.  
   (b) Oral Database Connectivity.  
   (c) Oracle Database Connectivity.  
   (d) Open Database Connectivity.

   answer: d — Open Database Connectivity.  
   explanation: ODBC stands for Open Database Connectivity. It is a standard programming interface that lets one application talk to many different database systems through a driver, without the program being rewritten for each one.

18. **A logical schema** *[nipu bhai mcq 737]*  
   (a) is the entire database.  
   (b) is a standard way of organising information into accessible parts.  
   (c) describes how data is actually stored on disk.  
   (d) both (A) and (c)

   answer: a — is the entire database.  
   explanation: A logical schema is the complete logical description of the database — all the tables, their columns and the relationships between them — so it stands for the entire database at the logical level. How the data is actually laid out on disk is the physical schema, not the logical one.

19. **Architecture of the database can be viewed as** *[nipu bhai mcq 737]*  
   (a) two levels.  
   (b) four levels.  
   (c) three levels.  
   (d) one level.

   answer: c — three levels.  
   explanation: The standard ANSI/SPARC database architecture has three levels: the external (view) level that each user sees, the conceptual (logical) level describing the whole database, and the internal (physical) level describing the storage.

20. **The database environment has all of the following components except:** *[nipu bhai mcq 738]*  
   (a) users.  
   (b) separate files.  
   (c) database.  
   (d) database administrator.

   answer: a — users.  
   explanation: A database environment consists of the database itself, the DBMS, the users and the database administrator; the whole point of it is to replace the old scheme of separate, unconnected files. So “separate files” is the odd one out. NOTE: the book keys “users”, which does not match the usual reading of this question, so the key should be reviewed.

21. **Which one of the following statements is false?** *[nipu bhai mcq 739]*  
   (a) The data dictionary is normally maintained by the database administrator.  
   (b) Data elements in the database can be modified by changing the data dictionary.  
   (c) The data dictionary contains the name and description of each data element.  
   (d) A data dictionary is a tool used exclusively by the database administrator.

   answer: b — Data elements in the database can be modified by changing the data dictionary.  
   explanation: Data elements in a database can certainly be modified — that is what UPDATE and ALTER are for — so that statement is the false one. The data dictionary really does hold the names, types and widths of all fields and is maintained by the DBMS.

22. **It is better to use files than a DBMS when there are** *[nipu bhai mcq 739]*  
   (a) Stringent real-time requirements.  
   (b) Multiple users wish to access the data.  
   (c) Complex relationships among data.  
   (d) All of the above.

   answer: b — Multiple users wish to access the data.  
   explanation: A plain file system can be faster than a DBMS when the application has stringent real-time needs and simple, fixed access patterns, because it avoids the DBMS's extra layers. Multiple users, complex relationships and shared access are the very reasons to choose a DBMS. NOTE: the book keys “multiple users wish to access the data”, which is the opposite of the usual answer, so this key should be reviewed.

## SQL Commands & Queries (20)

1. **In a sliding window ARQ scheme, the transmitter's window size is N and the receiver's window size is M. The minimum number of distinct sequence numbers required to ensure correct operation of the ARQ scheme is** *[nipu bhai mcq 466]*  
   (a) min (M, N)  
   (b) max (M, N)  
   (c) M + N  
   (d) MN

   answer: c — M + N  
   explanation: In sliding window protocol: Minimum number of sequence number = M+N Since at any time number of unacknowledged frames are Mat receiver and same time N packets are transmitted by sender. So, M+ Ns minimum sequence number.

2. **How do two devices become part of a network?** *[nipu bhai mcq 488]*  
   (a) PIDs of the processes running of different devices are same  
   (b) a process in one device is able to exchange information with a process in another device  
   (c) a process is active and another is inactive  
   (d) a process is running on both devices

   answer: b — a process in one device is able to exchange information with a process in another device  
   explanation: A computer network, or data network, is a digital telecommunications network which allows nodes to share resources. In computer networks, computing devices exchange data with each other using connections between nodes. The nodes have certain processes which enable them to share a specific type of data using a distinct protocol.

3. **Which of the following statement is/are FALSE?** *[nipu bhai mcq 493]*  
   (i) A firewall acts as a packet filter inspecting all the packets entering the local network.
   (ii) Digital signatures do not provide no repudiation.
   (iii) Asymmetric cryptography uses both public and private keys.

   (a) Only (ii) and (iii)  
   (b) Only (ii)  
   (c) (iii) Only  
   (d) None of the above

   answer: b — Only (ii)  
   explanation: Option a: A firewall acts as a packet filter inspecting all the packets entering the local network. True, A packet-filtering firewall examines each packet that crosses the firewall and tests the packet according to a set of rules that you set up. If the packet passes the test, it's allowed to pass to the local network. If the packet doesn't pass, it's rejected. Packet filters are the least expensive type of firewall. Option b: Digital signatures do not provide nonrepudiation. False, Digital signatures (combined with other measures) can offer non-repudiation when it comes to online transactions, where it is crucial to ensure that a party to a contract or a communication can't deny the authenticity of their signature on a document or send the message in the first place. Option c: Asymmetric cryptography uses both public and private keys. True, Asymmetric Encryption uses two distinct, yet related keys. One key, the Public Key, is used for encryption and the other, the Private Key, is for decryption. As implied in the name, the Private Key is intended to be private so that only the authenticated recipient can decrypt the message. Hence the correct answer is Only (ii).

4. **When integrity is lacking in a security system, ______ occurs.** *[nipu bhai mcq 515]*  
   (a) Database hacking  
   (b) Data deletion  
   (c) Data tampering  
   (d) Data leakage

   answer: c — Data tampering  
   explanation: The term data tampering is used when integrity is compromised in any security model and checking its integrity later becomes costlier. Example: let suppose you sent $50 to an authorised person and in between a Man in the Middle (MiTM) attack takes place and the value has tampered to $500. This is how integrity is compromised.

5. **If a system contains n processors and n processes then what will be maximum and minimum processes in running state respectively.** *[nipu bhai mcq 554]*  
   (a) n, n  
   (b) n, 0  
   (c) n², 0  
   (d) n², n²

   answer: b — n, 0  
   explanation: When system contains 'n' processor and 'n' processes, then maximum number of processes in running state can be 'n' with each processor containing maximum of one process in the running state. The minimum number is zero with no processor having a process in running state.

6. **If there are 32 segments, each of size 1 K bytes, then the logical address should have** *[nipu bhai mcq 572]*  
   (a) 13 bits  
   (b) 14 bits  
   (c) 15 bits  
   (d) 16 bits

   answer: c — 15 bits  
   explanation: To specify a particular segment, 5 bits are required (since 2^5 = 32). Having selected a segment, to select a particular byte one needs 10 bits (since 2^10 1K byte). So, totally 5 + 10 = 15 bits are needed.

7. **Pushing an element into stack already having five elements and stack size of 5, then stack becomes** *[nipu bhai mcq 729]*  
   (a) Overflow  
   (b) Crash  
   (c) Underflow  
   (d) User flow

   answer: a — Overflow  
   explanation: The stack is filled with 5 elements and pushing one more element causes a stack overflow. This results in overwriting memory, code and loss of unsaved work on the computer.

8. **Assume that we use Bubble Sort to sort n distinct elements in ascending order. When does the best case of Bubble Sort occur?** *[nipu bhai mcq 734]*  
   (a) When elements are sorted in ascending order  
   (b) When elements are sorted in descending order  
   (c) When elements are not sorted by any order  
   (d) There is no best case for Bubble Sort. It always takes O(n\\*n) time

   answer: a — When elements are sorted in ascending order  
   explanation: In the best-case scenario, the array is already sorted, but just in case, bubble sort performs O(n) comparisons. As a result, the time complexity of bubble sort in the best-case scenario is O(n). Hence Option(a) is the correct answer.

9. **The property/properties of a database is/are:** *[nipu bhai mcq 738]*  
   (a) It is an integrated collection of logically related records.  
   (b) It consolidates separate files into a common pool of data records.  
   (c) Data stored in a database is independent of the application programs using it.  
   (d) All of the above.

   answer: d — All of the above.  
   explanation: 40. \*\*Consider the following statements about DBMS languages:\*\* 1. DDL is primarily used to define the structure of database objects.

10. **DDL is mainly used to insert, update, and delete individual records.** *[nipu bhai mcq 738]*  
   Which of the following is correct? [nipu bhai mcq 738]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  
   explanation: 1 → True: DDL defines database structures such as tables and schemas. 2 → True: DML performs operations such as SELECT, INSERT, UPDATE, and DELETE. 3 → True: DML can be embedded in host programming languages such as C, Java, etc. 4 → False: Record manipulation is primarily the function of DML, not DDL. 41. \*\*Consider the following DBMS operations:\*\* P: Creating a new relation Q: Inserting a tuple into an existing relation R: Granting permission to a user S: Retrieving tuples from a relation T: Modifying the structure of an existing relation Which of the following correctly classifies these operations? [nipu bhai mcq 738] a) P–DDL, Q–DML, R–DCL, S–DML, T–DDL b) P–DML, Q–DDL, R–DCL, S–DDL, T–DML c) P–DDL, Q–DCL, R–DML, S–DML, T–DDL d) P–DCL, Q–DML, R–DDL, S–DML, T–DDL Ans: a

11. **Count function in SQL returns the number of** *[nipu bhai mcq 739]*  
   (a) values.  
   (b) distinct values.  
   (c) groups.  
   (d) columns.

   answer: a — values.  
   explanation: COUNT(\*) returns how many values (rows) satisfy the query. It counts distinct values only when you ask for it explicitly with COUNT(DISTINCT column).

12. **Which of the following is a valid SQL type?** *[nipu bhai mcq 740]*  
   (a) CHARACTER  
   (b) NUMERIC  
   (c) FLOAT  
   (d) All of the above

   answer: d — All of the above  
   explanation: 52. \*\*Consider the following SQL statements:\*\* 1. SELECT NAME FROM EMPLOYEE; 2. SELECT \\* FROM EMPLOYEE WHERE SALARY = NULL;

13. **SELECT NULL FROM EMPLOYEE;** *[nipu bhai mcq 740]*  
   Which of the following statements are syntactically valid SQL expressions? [nipu bhai mcq 740]

   (a) 1, 2, 3 and 4 only  
   (b) 1, 3, 4 and 5 only  
   (c) 1, 2 and 5 only  
   (d) 1, 3 and 5 only

   answer: b — 1, 3, 4 and 5 only  
   explanation: 1 → Valid: Retrieves the NAME column. 2 → Incorrect for NULL comparison: NULL cannot be compared using =. SQL uses: SALARY IS NULL 3 → Valid: LIKE is used for pattern matching. 4 → Valid: BETWEEN checks whether a value falls within a specified range. 5 → Valid: NULL can be selected as an expression. Therefore: 1, 3, 4 and 5 are valid.

14. **Which of the following is a comparison operator in SQL?** *[nipu bhai mcq 740]*  
   (a) =  
   (b) LIKE  
   (c) BETWEEN  
   (d) All of the above

   answer: d — All of the above  
   explanation: SQL's comparison operators include the ordinary ones such as = , <, > and also LIKE for pattern matching and BETWEEN for range tests, so all of them count as comparison operators.

15. **A table joined with itself is called** *[nipu bhai mcq 741]*  
   (a) Join  
   (b) Self Join  
   (c) Outer Join  
   (d) Equal Join

   answer: b — Self Join  
   explanation: Joining a table with itself is a self join. It is used when rows of the same table are related to each other — for example matching each employee with their manager, where both are rows in the Employee table.

16. **Which of the join operations do not preserve non matched tuples?** *[nipu bhai mcq 741]*  
   (a) Left outer join  
   (b) Right outer join  
   (c) Inner join  
   (d) Natural join

   answer: c — Inner join  
   explanation: INNER JOIN: Returns all rows when there is at least one match in BOTH tables.

17. **What type of join is needed when you wish to include rows that do not have matching values?** *[nipu bhai mcq 741]*  
   (a) Equi-join  
   (b) Natural join  
   (c) Outer join  
   (d) All of the mentioned

   answer: c — Outer join  
   explanation: An outer join does not require each record in the two joined tables to have a matching record..

18. **In SQL the statement select \\* from R, S is equivalent to** *[nipu bhai mcq 741]*  
   (a) Select \\* from R natural join S  
   (b) Select \\* from R cross join S  
   (c) Select \\* from R union join S  
   (d) Select \\* from R inner join S

   answer: b — Select \\* from R cross join S  
   explanation: Listing two tables in the FROM clause with a comma produces their Cartesian product, which is exactly what CROSS JOIN does. A natural join or inner join would additionally match rows on a condition.

19. **Consider the following SQL query:** *[nipu bhai mcq 742]*  
   SELECT \*
   FROM R, S;
   Assume R has 5 tuples and S has 4 tuples. How many tuples will the result contain? [nipu bhai mcq 742]

   (a) 5  
   (b) 4  
   (c) 9  
   (d) 20

   answer: d — 20  
   explanation: FROM R, S produces the Cartesian product. |R × S| = |R| × |S| = 5 × 4 = 20 So, SELECT \\* FROM R, S; Is equivalent to: SELECT \\* FROM R CROSS JOIN S;

20. **\*\*Suppose:\*\*** *[nipu bhai mcq 743]*  
   R(A, B, C)
   S(B, C, D)
   Which operation automatically matches tuples based on their common attributes B and C? [nipu bhai mcq 743]

   (a) CROSS JOIN  
   (b) NATURAL JOIN  
   (c) UNION  
   (d) DIFFERENCE

   answer: b — NATURAL JOIN  
   explanation: NATURAL JOIN automatically joins the two relations on the attributes they share — here B and C — and keeps one copy of each. A CROSS JOIN would pair every row with every row without matching anything.

## Transaction Management & ACID (10)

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

## Normalization (7)

1. **Cryptography primarily deals with:** *[nipu bhai mcq 520]*  
   (a) Data compression  
   (b) Secure communication  
   (c) Database normalization  
   (d) CPU scheduling

   answer: b — Secure communication  
   explanation: Cryptography is concerned with protecting information and secure communication.

2. **Which of the following is TRUE about formulae in Conjunctive Normal Form?** *[nipu bhai mcq 652]*  
   (a) For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  
   (b) For any formula, there is a truth assignment for a which all the clauses evaluate to true.  
   (c) There is a formula such that for each truth assignment at most one-fourth of the clauses evaluate to true.  
   (d) None of the above

   answer: a — For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  
   explanation: In conjunction normal form, for any particular assignment of truth values, all except one clause, will always evaluate to true. So, the proportion of clauses which evaluate to true to the total number of clauses is equal to = (2ⁿ – 1)/2ⁿ. Now putting n = 1, 2, we get ≥ 1/2, 3/4, 7/8 .... All of these proportions are ≥ 1/2 and so choice (a) at least half of the clauses evaluate to true, is the correct answer.

3. **Which is a bottom-up approach to database design that design by examining the relationship between attributes:** *[nipu bhai mcq 742]*  
   (a) Functional dependency  
   (b) Database modeling  
   (c) Normalization  
   (d) Decomposition

   answer: c — Normalization  
   explanation: Normalisation is the process of removing redundancy and unwanted data.

4. **Which approach starts by analyzing functional dependencies among attributes and then decomposes relations into smaller relations?** *[nipu bhai mcq 743]*  
   (a) ER Modeling  
   (b) Normalization  
   (c) Query Processing  
   (d) Indexing

   answer: b — Normalization  
   explanation: Normalization is a bottom-up approach to database design. It uses functional dependencies to identify better relational structures.

5. **Which forms are based on the concept of functional dependency:** *[nipu bhai mcq 743]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

   answer: c — 3NF  
   explanation: The table is in 3NF if every non-prime attribute of R is non-transitively dependent (i.e. directly dependent) on every superkey of R. 80. \*\*Consider relation:\*\* STUDENT(Roll, Name, Dept, DeptHead) \*\*Suppose:\*\* Dept → DeptHead What does this functional dependency mean? [nipu bhai mcq 743] a) Roll determines DeptHead b) DeptHead determines Dept c) Dept determines DeptHead d) Name determines Dept Ans: c Dept → DeptHead means for a particular department, there is only one corresponding department head.

6. **In the ______ normal form, a composite attribute is converted to individual attributes.** *[nipu bhai mcq 744]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

   answer: a — First  
   explanation: The first normal form is used to eliminate the duplicate information.

7. **A table on the many side of a one to many or many to many relationship must:** *[nipu bhai mcq 744]*  
   (a) Be in Second Normal Form (2NF)  
   (b) Be in Third Normal Form (3NF)  
   (c) Have a single attribute key  
   (d) Have a composite key

   answer: d — Have a composite key  
   explanation: The relation in second normal form is also in first normal form and no partial dependencies on any column in primary key.

## Keys in DBMS (6)

1. **In case of entity integrity, the primary key maybe** *[nipu bhai mcq 738]*  
   (a) not Null  
   (b) Null  
   (c) both Null  
   (d) any value

   answer: a — not Null  
   explanation: Entity integrity says the primary key must uniquely identify every row, so it can never be NULL — a NULL would mean the row has no identity. It must also be unique.

2. **E-R model uses this symbol to represent a weak entity set?** *[nipu bhai mcq 739]*  
   (a) Dotted rectangle.  
   (b) Diamond  
   (c) Doubly outlined rectangle  
   (d) None of these

   answer: c — Doubly outlined rectangle  
   explanation: 45. Consider the following statements: 1. A domain specifies the set of permissible values for an attribute. 2. If an attribute contains NULL values, that attribute cannot be a candidate key.

3. **Key to represent the relationship between tables is called** *[nipu bhai mcq 739]*  
   (a) Primary key  
   (b) Secondary Key  
   (c) Foreign Key  
   (d) None of these

   answer: c — Foreign Key  
   explanation: A foreign key is a column in one table that holds the primary-key value of another table, and that is what records the relationship between the two tables.

4. **An instance of relational schema R (A, B, C) has distinct values of A, including NULL values. Which one of the following is true?** *[nipu bhai mcq 740]*  
   (a) A is a candidate key  
   (b) A is not a candidate key  
   (c) A is a Primary Key  
   (d) Both (A) and ©

   answer: b — A is not a candidate key  
   explanation: A candidate key must be unique and must never be NULL. Since the column A contains NULL values, A cannot be a candidate key (and therefore cannot be the primary key either).

5. **Data dictionary is** *[nipu bhai mcq 754]*  
   (a) Large collection of data mostly stored in a computer system  
   (b) The removal of noise errors and incorrect input from a database  
   (c) The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes the tables and foreign key relations hips.  
   (d) None of these

   answer: c — The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes the tables and foreign key relations hips.  
   explanation: A data dictionary is the systematic description of the syntactic structure of the data — the names, types, widths and meanings of every data item, kept as metadata about the database.

6. **Data cleaning is** *[nipu bhai mcq 754]*  
   (a) Large collection of data mostly stored in a computer system  
   (b) The removal of noise errors and incorrect input from a database  
   (c) The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes of the tables and foreign key relationships.  
   (d) None of these

   answer: b — The removal of noise errors and incorrect input from a database  
   explanation: Data cleaning is the step that removes noise, errors and inconsistent records from the data before it is analysed, so that the results of mining or reporting can be trusted.

## Indexing & Query Optimization (5)

1. **Which in-place procedure deletes the element at index k from a 1D array of length n (shifting remaining)?** *[nipu bhai mcq 722]*  
   (a) Swap A[k] with A[n−1], then reduce length by 1  
   (b) For i from k to n−2, set A[i] = A[i+1]  
   (c) Mark A[k] as null  
   (d) Reverse subarray [k..n−1]

   answer: b — For i from k to n−2, set A[i] = A[i+1]  
   explanation: Shifts all elements after index k one position left to fill the gap, effectively deleting the element at k in-place.

2. **When does the Array Index Out Of Bounds Exception occur?** *[nipu bhai mcq 728]*  
   (a) Compile-time  
   (b) Run-time  
   (c) Not an error  
   (d) Not an exception at all

   answer: b — Run-time  
   explanation: array index out of bounds exception is a run-time exception and the compilation is error-free.

3. **What are the advantages of arrays?** *[nipu bhai mcq 728]*  
   (a) Objects of mixed data types can be stored  
   (b) Elements in an array cannot be sorted  
   (c) Index of first element of an array is 1  
   (d) Easier to store elements of same data type

   answer: d — Easier to store elements of same data type  
   explanation: Arrays stores elements of same data type and present in continuous memory locations. Arrays are of fixed size. If we insert elements less than the allocated size, unoccupied positions can’t be used again. Wastage will occur in memory.

4. **The data structure required for Breadth First Traversal on a graph is?** *[nipu bhai mcq 730]*  
   (a) Stack  
   (b) Array  
   (c) Queue  
   (d) Tree

   answer: c — Queue  
   explanation: In Breadth First Search Traversal, BFS, starting vertex is first taken and adjacent vertices which are unvisited are also taken. Again, the first vertex which was added as an unvisited adjacent vertex list will be considered to add further unvisited vertices of the graph. To get first unvisited vertex we need to follows First In First Out principle. Queue uses FIFO principle. 147. \*\*Consider the following statements:\*\* i. First-in-first out types of computations are efficiently supported by STACKS. ii. Implementing LISTS on linked lists is more efficient than implementing LISTS on an array for almost all the basic LIST operations. iii. Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices. iv. Last-in-first-out type of computations are efficiently supported by QUEUES. Which of the following is correct? [nipu bhai mcq 730] a) (ii) is true b) (i) and (ii) are true c) (iii) is true d) (ii) and (iv) are true Ans: c \*\*The correct statement is: iii.\*\* Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices. i. STACKS are used to implement Last-in-First-Out (LIFO) operations, not First-in-First-out (FIFO) operations. Therefore, statement i is incorrect. ii. Implementing LISTS on a linked list is more efficient for some operations, such as adding or removing elements in the middle of the list, but it is less efficient for other operations, such as accessing elements by index. Therefore, the statement is incorrect. iii. Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices. This is because with a circular array, the front and rear indices wrap around when they reach the end of the array, making it more efficient to enqueue and dequeue elements. Therefore, the statement is correct. iv. QUEUES are used to implement First-in-First-out (FIFO) operations, not Last-in-First-out (LIFO) operations. Therefore, statement iv is incorrect. Hence Option (C) is the correct answer.

5. **Match the following:** *[nipu bhai mcq 734]*  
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

## ER Diagram & Data Modeling (1)

1. **An entity set that does not have sufficient attributes to form a primary key is a** *[nipu bhai mcq 738]*  
   (a) strong entity set.  
   (b) weak entity set.  
   (c) simple entity set.  
   (d) primary entity set

   answer: b — weak entity set.  
   explanation: An entity set whose own attributes cannot identify its instances uniquely is a weak entity set. It has to borrow the primary key of its owner (strong) entity, together with its own partial key, to be identified.

## PL/SQL & Triggers (1)

1. **The conceptual view represents only a particular user's portion of the database.** *[nipu bhai mcq 736]*  
   Which of the following statements are correct? [nipu bhai mcq 736]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  
   explanation: 1 → True: Conceptual schema represents the complete logical structure of the database. 2 → True: External schemas provide user-specific views. 3 → True: Internal schema deals with physical storage details. 4 → False: A particular user's view belongs to the external schema, not the conceptual schema.
