<!-- TOC START -->
**Table of Contents** — 13 subtopics · 361 questions

MCQ **practice questions** for **Database** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [DBMS Concepts & Architecture (55)](#dbms-concepts--architecture-55)
- [SQL Commands & Queries (54)](#sql-commands--queries-54)
- [Model Test: BB AD (ICT) Exam Two — Database Management (40)](#model-test-bb-ad-ict-exam-two--database-management-40)
- [Normalization (40)](#normalization-40)
- [Keys in DBMS (35)](#keys-in-dbms-35)
- [Relational Model & Terminology (33)](#relational-model--terminology-33)
- [ER Diagram & Data Modeling (28)](#er-diagram--data-modeling-28)
- [Concurrency Control & Locking (26)](#concurrency-control--locking-26)
- [Transaction Management & ACID (20)](#transaction-management--acid-20)
- [SQL Joins (13)](#sql-joins-13)
- [PL/SQL & Triggers (7)](#plsql--triggers-7)
- [Indexing & Query Optimization (6)](#indexing--query-optimization-6)
- [Data Warehousing & Data Mining (4)](#data-warehousing--data-mining-4)

<!-- TOC END -->

---

## DBMS Concepts & Architecture (55)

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

7. **The database environment has all of the following components except** *[nipu bhai mcq 325], [nipu bhai mcq 738]*  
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

34. **Which file organization requires overflow blocks?** *[nipu bhai mcq 363]*  
   (a) Heap  
   (b) Sequential  
   (c) Hash  
   (d) Indexed

   answer: b — Sequential
   explanation: In a sequential file new records cannot be placed in their sorted position easily, so they go into overflow blocks.

35. **Choose the correct statements:** *[nipu bhai mcq 363]*  
   (a) For fixed length records unspanned organization is preferred.  
   (b) For variable length records unspanned organization is preferred.  
   (c) For fixed length records spanned organization is preferred.  
   (d) None of the above

   answer: a — For fixed length records unspanned organization is preferred.
   explanation: For fixed-length records an unspanned layout (no record split across blocks) is simple and wastes little space.

36. **Which of the following is not a file operation?** *[nipu bhai mcq 363]*  
   (a) Find Next  
   (b) Find  
   (c) Reset  
   (d) None of these

   answer: c — Reset
   explanation: Find and Find Next are standard record-level file operations; Reset (book's key) is not one of the listed record operations.

37. **Index sequential file is made of all of these except** *[nipu bhai mcq 363]*  
   (a) Primary data storage area  
   (b) Overflow area  
   (c) Hierarchy of indices  
   (d) Address of prime data track

   answer: d — Address of prime data track
   explanation: An indexed sequential file has a prime data area, an overflow area and a hierarchy of indices (book's key).

38. **In Sequential File Organization using the Pile File Method, how are new records inserted?** *[nipu bhai mcq 375]*  
   (a) In sorted order based on primary key  
   (b) At the beginning of the file  
   (c) At any available memory block  
   (d) At the end of the file

   answer: d — At the end of the file  
   explanation: In the Pile File Method, new records are inserted at the end of the file in the order they arrive, without sorting them by primary key.
   - In the pile file method of sequential file organization, a new record is automatically appended to the end of the existing file in the order of its arrival.

39. **In Heap File Organization, where is a new record inserted if the last block is full?** *[nipu bhai mcq 376]*  
   (a) In a block determined by hashing  
   (b) It’s discarded  
   (c) In any available block chosen by DBMS  
   (d) Always in block 0

   answer: c — In any available block chosen by DBMS  
   explanation: In Heap File Organization, a new record is inserted in any available block chosen by DBMS if the last block is full.

40. **The physical locations of a record is determined by a mathematical formula that transforms file key into a record location in a-** *[nipu bhai mcq 376]*  
   (a) Heap file  
   (b) Hashed file  
   (c) Both A and B  
   (d) None

   answer: b — Hashed file  
   explanation: A Hashed File Organization uses a mathematical algorithm called a hash function.
   - Direct Mapping: This formula takes a file key (search key) and converts it directly into a physical storage address or location on the disk.  
   - Heap File Contrast: A heap file places records randomly wherever space is available without using any key-based formula.

41. **What is a cluster key in clustered file organization?** *[nipu bhai mcq 376]*  
   (a) A temporary table name  
   (b) A foreign key from a secondary table only  
   (c) A shared field like foreign key used to group related records  
   (d) A unique index assigned randomly

   answer: c — A shared field like foreign key used to group related records
   explanation: In a clustered file, records of related tables are stored together, grouped by a shared field such as a foreign key — the cluster key.

42. **Each data file has a _____ describing how data is stored** *[nipu bhai mcq clouditorg exam]*  
   (a) File structure  
   (b) Records  
   (c) Fields  
   (d) Database

   answer: a — File structure
   explanation: File structure defines data organization in file.

43. **A file is basically a collection of related _____** *[nipu bhai mcq clouditorg exam]*  
   (a) Rows and Columns  
   (b) Fields  
   (c) Database  
   (d) Records

   answer: d — Records
   explanation: Files store collections of related records.

44. **ODBC stands for** *[nipu bhai mcq 737]*  
   (a) Object Database Connectivity.  
   (b) Oral Database Connectivity.  
   (c) Oracle Database Connectivity.  
   (d) Open Database Connectivity.

   answer: d — Open Database Connectivity.  
   explanation: ODBC stands for Open Database Connectivity. It is a standard programming interface that lets one application talk to many different database systems through a driver, without the program being rewritten for each one.

45. **A logical schema** *[nipu bhai mcq 737]*  
   (a) is the entire database.  
   (b) is a standard way of organising information into accessible parts.  
   (c) describes how data is actually stored on disk.  
   (d) both (A) and (c)

   answer: a — is the entire database.  
   explanation: A logical schema is the complete logical description of the database — all the tables, their columns and the relationships between them — so it stands for the entire database at the logical level. How the data is actually laid out on disk is the physical schema, not the logical one.

46. **Architecture of the database can be viewed as** *[nipu bhai mcq 737]*  
   (a) two levels.  
   (b) four levels.  
   (c) three levels.  
   (d) one level.

   answer: c — three levels.  
   explanation: The standard ANSI/SPARC database architecture has three levels: the external (view) level that each user sees, the conceptual (logical) level describing the whole database, and the internal (physical) level describing the storage.

47. **Which one of the following statements is false?** *[nipu bhai mcq 739]*  
   (a) The data dictionary is normally maintained by the database administrator.  
   (b) Data elements in the database can be modified by changing the data dictionary.  
   (c) The data dictionary contains the name and description of each data element.  
   (d) A data dictionary is a tool used exclusively by the database administrator.

   answer: b — Data elements in the database can be modified by changing the data dictionary.  
   explanation: Data elements in a database can certainly be modified — that is what UPDATE and ALTER are for — so that statement is the false one. The data dictionary really does hold the names, types and widths of all fields and is maintained by the DBMS.

48. **It is better to use files than a DBMS when there are** *[nipu bhai mcq 739]*  
   (a) Stringent real-time requirements.  
   (b) Multiple users wish to access the data.  
   (c) Complex relationships among data.  
   (d) All of the above.

   answer: b — Multiple users wish to access the data.  
   explanation: A plain file system can be faster than a DBMS when the application has stringent real-time needs and simple, fixed access patterns, because it avoids the DBMS's extra layers. Multiple users, complex relationships and shared access are the very reasons to choose a DBMS. NOTE: the book keys “multiple users wish to access the data”, which is the opposite of the usual answer, so this key should be reviewed.

49. **The property/properties of a database is/are:** *[nipu bhai mcq 738]*  
   (a) It is an integrated collection of logically related records.  
   (b) It consolidates separate files into a common pool of data records.  
   (c) Data stored in a database is independent of the application programs using it.  
   (d) All of the above.

   answer: d — All of the above.  
   explanation: 40. \*\*Consider the following statements about DBMS languages:\*\* 1. DDL is primarily used to define the structure of database objects.

50. **The external schema represents the physical storage structure of the database.** *[nipu bhai mcq 737]*  
   Which of the following is correct? [nipu bhai mcq 737]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  
   explanation: Statement 1 → True: Cardinality means the number of tuples, so it is 500. Statement 2 → True: Degree means the number of attributes, so it is 4. Statement 3 → True: The conceptual schema represents the overall logical structure of the database. Statement 4 → False: Physical storage is described by the internal schema, not the external schema.

51. **Data dictionary is** *[nipu bhai mcq 754]*  
   (a) Large collection of data mostly stored in a computer system  
   (b) The removal of noise errors and incorrect input from a database  
   (c) The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes the tables and foreign key relations hips.  
   (d) None of these

   answer: c — The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes the tables and foreign key relations hips.  
   explanation: A data dictionary is the systematic description of the syntactic structure of the data — the names, types, widths and meanings of every data item, kept as metadata about the database.

52. **The conceptual view represents only a particular user's portion of the database.** *[nipu bhai mcq 736]*  
   Which of the following statements are correct? [nipu bhai mcq 736]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  
   explanation: 1 → True: Conceptual schema represents the complete logical structure of the database. 2 → True: External schemas provide user-specific views. 3 → True: Internal schema deals with physical storage details. 4 → False: A particular user's view belongs to the external schema, not the conceptual schema.

53. **Which of the following is an Open Source DBMS?** *[nipu bhai mcq 744]*  
   (a) MySQL  
   (b) Microsoft SQL Server  
   (c) Microsoft Access  
   (d) Oracle

   answer: a — MySQL  
   explanation: MySQL is open source (its source code is freely available and it is free to use). Microsoft SQL Server, Microsoft Access and Oracle are all commercial, licensed products.

54. **Which of the following is not a database model** *[nipu bhai mcq 737]*  
   (a) Network Database Model  
   (b) Relational Database Model  
   (c) Object Oriented Database Model  
   (d) None

   answer: d — None  
   explanation: 35. A relational database contains a relation EMPLOYEE(Emp_ID, Name, Dept, Salary) having 500 tuples and 4 attributes. Consider the following statements: 1. The cardinality of the relation is 500.

55. **Complex relationships among data are generally easier to manage using a DBMS than a conventional file system.** *[nipu bhai mcq 736]*  
   Which of the following is correct? [nipu bhai mcq 736]

   (a) 1 and 2 only  
   (b) 2 and 3 only  
   (c) 1, 2 and 4 only  
   (d) 1, 2, 3 and 4

   answer: d — 1, 2, 3 and 4  
   explanation: 1 → True: For simple, single-user applications, a file system may be sufficient. 2 → True: DBMSs provide concurrency control and are designed for multiple users. 3 → True: A data dictionary stores metadata such as attribute names, data types, sizes, constraints, etc. 4 → True: DBMSs are designed to represent and manage complex relationships between data. 26. \*\*Consider the following statements about the three-schema architecture of a database:\*\* 1. The conceptual schema describes the overall logical structure of the entire database.

## SQL Commands & Queries (54)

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

37. **Which SQL command removes a table's structure and data completely?** *[nipu bhai mcq clouditorg exam]*  
   (a) TRUNCATE  
   (b) DELETE  
   (c) DROP  
   (d) REMOVE

   answer: c — DROP
   explanation: DROP TABLE deletes the table definition along with its data.

38. **Which SQL clause is used to filter groups created by GROUP BY?** *[nipu bhai mcq clouditorg exam]*  
   (a) ORDER BY  
   (b) WHERE  
   (c) LIMIT  
   (d) HAVING

   answer: d — HAVING
   explanation: WHERE filters rows before grouping; HAVING filters groups after aggregation.

39. **Query replacement: SELECT name FROM instructor1 WHERE salary\<=100000 AND salary>=90000** *[nipu bhai mcq clouditorg exam]*  
   (a) salary BETWEEN 100000 AND 90000  
   (b) salary BETWEEN 90000 AND 100000 (instructor|)  
   (c) salary BETWEEN 90000 AND 100000 (instructor1)  
   (d) salary\<=90000 AND salary>=100000

   answer: c — salary BETWEEN 90000 AND 100000 (instructor1)
   explanation: Correct BETWEEN range is lower to higher.

40. **Command used to remove/delete a relation from SQL database** *[nipu bhai mcq clouditorg exam]*  
   (a) Delete  
   (b) Drop  
   (c) Remove  
   (d) All of the above

   answer: b — Drop
   explanation: DROP removes schema objects such as table/relation.

41. **SQL stands for** *[nipu bhai mcq clouditorg exam]*  
   (a) Standard query language  
   (b) Sequential query language  
   (c) Structured query language  
   (d) Server-side query language

   answer: c — Structured query language
   explanation: SQL expands to Structured Query Language.

42. **Which statement possibly contains an error?** *[nipu bhai mcq clouditorg exam]*  
   (a) select \* from emp where empid = 10003;  
   (b) select empid from emp where empid = 10006;  
   (c) select empid from emp;  
   (d) select empid where empid = 1009 and Lastname = 'GELLER';

   answer: d — select empid where empid = 1009 and Lastname = 'GELLER';
   explanation: Option D misses FROM clause.

43. **LIKE blank to match dept_name ending with "Computer Science"** *[nipu bhai mcq clouditorg exam]*  
   (a) &  
   (b) _  
   (c) %  
   (d) $

   answer: c — %
   explanation: % wildcard is used for pattern matching.

44. **ORDER BY salary ____, name ____ for high-to-low salary and A-Z name** *[nipu bhai mcq clouditorg exam]*  
   (a) Ascending, Descending  
   (b) Asc, Desc  
   (c) Desc, Asc  
   (d) All of the above

   answer: c — Desc, Asc
   explanation: Correct ordering is salary DESC then name ASC.

45. **Which is a Data Manipulation Command?** *[nipu bhai mcq clouditorg exam]*  
   (a) Create  
   (b) Alter  
   (c) Delete  
   (d) All of the above

   answer: c — Delete
   explanation: DELETE is a DML command.

46. **Which is a Data Definition Language command?** *[nipu bhai mcq clouditorg exam]*  
   (a) Create  
   (b) Update  
   (c) Delete  
   (d) Merge

   answer: a — Create
   explanation: CREATE is DDL.

47. **Command used to delete an existing row in a table** *[nipu bhai mcq clouditorg exam]*  
   (a) Delete  
   (b) Update  
   (c) Insert  
   (d) None of the above

   answer: a — Delete
   explanation: DELETE removes rows.

48. **Which SQL command removes all rows of a table but keeps the table structure?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) DELETE DATABASE  
   (b) DROP  
   (c) TRUNCATE  
   (d) ALTER

   answer: c — TRUNCATE  
   explanation: TRUNCATE empties the table; DROP removes the table itself.

49. **Table emp has rows (A,CSE), (B,CSE), (C,EEE), (D,ICT), (E,ICT), (F,ICT). How many rows does SELECT dept, COUNT(\*) FROM emp GROUP BY dept HAVING COUNT(\*) > 1; return?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 6  
   (b) 1  
   (c) 2  
   (d) 3

   answer: c — 2  
   explanation: CSE has 2 and ICT has 3 rows, while EEE has only 1, so 2 groups remain.

50. **Which SQL clause is evaluated first when a query is executed?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) ORDER BY  
   (b) FROM  
   (c) SELECT  
   (d) WHERE

   answer: b — FROM  
   explanation: The logical order is FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.

51. **The ______ operator is used to compare a value to a list of literals values that have been specified.** *[nipu bhai mcq 740]*  
   (a) BETWEEN  
   (b) ANY  
   (c) IN  
   (d) ALL

   answer: a — BETWEEN  
   explanation: The IN operator compares a value against an explicit list of literals, as in `WHERE city IN ('Dhaka','Khulna')`. BETWEEN compares against a range, not a list. NOTE: the book keys BETWEEN, which is wrong for this wording — the answer should be IN.

52. **DDL is mainly used to insert, update, and delete individual records.** *[nipu bhai mcq 738]*  
   Which of the following is correct? [nipu bhai mcq 738]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  
   explanation: 1 → True: DDL defines database structures such as tables and schemas. 2 → True: DML performs operations such as SELECT, INSERT, UPDATE, and DELETE. 3 → True: DML can be embedded in host programming languages such as C, Java, etc. 4 → False: Record manipulation is primarily the function of DML, not DDL. 41. \*\*Consider the following DBMS operations:\*\* P: Creating a new relation Q: Inserting a tuple into an existing relation R: Granting permission to a user S: Retrieving tuples from a relation T: Modifying the structure of an existing relation Which of the following correctly classifies these operations? [nipu bhai mcq 738] a) P–DDL, Q–DML, R–DCL, S–DML, T–DDL b) P–DML, Q–DDL, R–DCL, S–DDL, T–DML c) P–DDL, Q–DCL, R–DML, S–DML, T–DDL d) P–DCL, Q–DML, R–DDL, S–DML, T–DDL Ans: a

53. **Count function in SQL returns the number of** *[nipu bhai mcq 739]*  
   (a) values.  
   (b) distinct values.  
   (c) groups.  
   (d) columns.

   answer: a — values.  
   explanation: COUNT(\*) returns how many values (rows) satisfy the query. It counts distinct values only when you ask for it explicitly with COUNT(DISTINCT column).

54. **SELECT NULL FROM EMPLOYEE;** *[nipu bhai mcq 740]*  
   Which of the following statements are syntactically valid SQL expressions? [nipu bhai mcq 740]

   (a) 1, 2, 3 and 4 only  
   (b) 1, 3, 4 and 5 only  
   (c) 1, 2 and 5 only  
   (d) 1, 3 and 5 only

   answer: b — 1, 3, 4 and 5 only  
   explanation: 1 → Valid: Retrieves the NAME column. 2 → Incorrect for NULL comparison: NULL cannot be compared using =. SQL uses: SALARY IS NULL 3 → Valid: LIKE is used for pattern matching. 4 → Valid: BETWEEN checks whether a value falls within a specified range. 5 → Valid: NULL can be selected as an expression. Therefore: 1, 3, 4 and 5 are valid.

## Model Test: BB AD (ICT) Exam Two — Database Management (40)

1. **What is the primary function of a Database Management System (DBMS)?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Managing software installation  
   (b) Data processing  
   (c) Data storage and retrieval  
   (d) Computer networking

   answer: c — Data storage and retrieval  
   explanation: A DBMS is primarily responsible for storing and retrieving data efficiently.

2. **Which of the following is NOT a characteristic of a DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Data redundancy  
   (b) Data integrity  
   (c) Data security  
   (d) Data independence

   answer: a — Data redundancy  
   explanation: A DBMS aims to reduce data redundancy, so redundancy is not a characteristic of a DBMS.

3. **Which of the following is NOT a component of DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Query Processor  
   (b) Database Engine  
   (c) Database Table  
   (d) Indexing Engine

   answer: c — Database Table  
   explanation: A database table is a data structure, not a core DBMS component.

4. **Which one is not true for DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) DBMS ensures data accuracy  
   (b) DBMS is designed to handle large volumes of data  
   (c) DBMS provides frails security  
   (d) DBMS allows multiple users and applications

   answer: c — DBMS provides frails security  
   explanation: DBMS provides security; 'frails security' is not a true DBMS property.

5. **______ is a database management system which supports multiple users concurrently.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two]*  
   (a) distributed database system  
   (b) multiuser database system  
   (c) single-user database system  
   (d) centralized database system

   answer: b — multiuser database system  
   explanation: A multiuser database system allows multiple users to access and manipulate the same database simultaneously.

6. **In which of the following formats data is stored in the database management system?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Image  
   (b) Text  
   (c) Table  
   (d) Graph

   answer: c — Table  
   explanation: Relational DBMS stores data in tables consisting of rows and columns.

7. **Which of the following is a component of the DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Data  
   (b) Data Languages  
   (c) Data Manager  
   (d) All of the above

   answer: d — All of the above  
   explanation: Data, data languages, and data manager are all considered components related to a DBMS.

8. **The core components of an ER model are:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Entities  
   (b) Attributes  
   (c) Relationships  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: Entities, attributes, and relationships are the core components of the ER model.

9. **Which one is not a true statement?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Attribute is a connection between entities  
   (b) ER diagrams represent the E-R model in a database, making them easy to convert into relations  
   (c) These diagrams serve the purpose of real-world modeling of objects  
   (d) All of the above

   answer: a — Attribute is a connection between entities  
   explanation: An attribute is a property of an entity. The connection between entities is represented by a relationship.

10. **Which statement is true?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) A candidate Key is a set of attributes that can uniquely identify a tuple  
   (b) A primary Key is a set of attributes that can uniquely identify a tuple in a relation  
   (c) A super Key uniquely identifies each tuple and cannot have NULL values  
   (d) A Foreign Key is an attribute in one relation that refers to the primary key of another relation

   answer: d — A Foreign Key is an attribute in one relation that refers to the primary key of another relation  
   explanation: A foreign key is an attribute in one relation that refers to the primary key of another relation.

11. **Which of the following is not an example of DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 369], [nipu bhai mcq clouditorg exam]*  
   (a) MySQL  
   (b) Microsoft Access  
   (c) IBM DB2  
   (d) Google

   answer: d — Google  
   explanation: Google is a search engine, not a DBMS.

12. **Which of the following is not an integrity constraint?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two]*  
   (a) Not null  
   (b) Positive  
   (c) Unique  
   (d) Check 'predicate'

   answer: b — Positive  
   explanation: Positive describes a type of value but is not a standard integrity constraint.

13. **Student(ID, name, dept name, tot_credit). In this query which attributes form the primary key?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Name  
   (b) Dept  
   (c) tot_credit  
   (d) ID

   answer: d — ID  
   explanation: ID uniquely identifies each student, while name, dept, and tot_credit can have duplicate values.

14. **The ______ operation performs a set union of two 'similarly structured' tables.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Union  
   (b) Join  
   (c) Product  
   (d) Intersect

   answer: a — Union  
   explanation: A union combines all rows from two similarly structured tables.

15. **The ______ provides a set of operations that take one or more relations as input and return a relation as an output.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Schematic representation  
   (b) Relational algebra  
   (c) Scheme diagram  
   (d) Relation flow

   answer: b — Relational algebra  
   explanation: Relational algebra takes relations as input and produces new relations as output.

16. **Which statement is not true for functional dependency?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) A functional dependency is denoted as X -> Y  
   (b) It is the foundation of database normalization  
   (c) It describes a relationship between two sets  
   (d) A many-to-many relationship is a functional dependency

   answer: d — A many-to-many relationship is a functional dependency  
   explanation: A many-to-many relationship is not a functional dependency.

17. **In SQL, which command is used to remove all rows from a table but keep its structure?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) DELETE  
   (b) DROP  
   (c) TRUNCATE  
   (d) REMOVE

   answer: c — TRUNCATE  
   explanation: TRUNCATE removes all rows but keeps the table structure. DROP deletes the structure as well.

18. **Which normal form removes transitive dependency?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: c — 3NF  
   explanation: 3NF removes transitive dependency, while 2NF removes partial dependency.

19. **Which of the following ensures that transactions are processed reliably?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Normalization  
   (b) Indexing  
   (c) ACID properties  
   (d) Deadlock

   answer: c — ACID properties  
   explanation: ACID properties ensure reliable transaction processing.

20. **Which SQL clause is used to group rows that have the same values in specified columns?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) ORDER BY  
   (b) GROUP BY  
   (c) HAVING  
   (d) DISTINCT

   answer: b — GROUP BY  
   explanation: GROUP BY groups rows for aggregate functions such as SUM, COUNT, and AVG.

21. **In relational databases, what does a foreign key represent?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) A unique identifier within the same table  
   (b) A reference to a primary key in another table  
   (c) A composite key within the same table  
   (d) A key that has NULL values

   answer: b — A reference to a primary key in another table  
   explanation: A foreign key maintains referential integrity by referencing a primary key in another table.

22. **Which of the following is NOT a valid SQL aggregate function?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) SUM()  
   (b) COUNT()  
   (c) AVG()  
   (d) UPDATE()

   answer: d — UPDATE()  
   explanation: UPDATE is a DML command, not an aggregate function.

23. **Deadlock in a database occurs when:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Two transactions wait for each other's locked resources  
   (b) A transaction runs indefinitely  
   (c) Indexing fails in a database  
   (d) Data is normalized incorrectly

   answer: a — Two transactions wait for each other's locked resources  
   explanation: Deadlock occurs when transactions wait for each other's locked resources and none can proceed.

24. **Which of the following statements about indexes is TRUE?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Index improves query performance but slows down updates/inserts  
   (b) Indexes always decrease database size  
   (c) Indexes remove duplicate rows  
   (d) Indexes are used only for foreign keys

   answer: a — Index improves query performance but slows down updates/inserts  
   explanation: Indexes make searches faster, but updates and inserts become slower because indexes must also be updated.

25. **What is the Cartesian product of two relations R(A,B) with 3 rows and S(C,D) with 4 rows?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 12  
   (c) 16  
   (d) 24

   answer: b — 12  
   explanation: Cartesian product rows = 3 x 4 = 12.

26. **SET concept is used in:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 739]*  
   (a) Network Model  
   (b) Hierarchical Model  
   (c) Relational Model  
   (d) None of these

   answer: a — Network Model  
   explanation: The SET concept is associated with the Network Model.

27. **Relational Algebra is:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 739]*  
   (a) Data Definition Language  
   (b) Meta Language  
   (c) Procedural Query Language  
   (d) None of the above

   answer: c — Procedural Query Language  
   explanation: Relational algebra is a procedural query language.

28. **Key to represent the relationship between tables is called:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 739]*  
   (a) Primary key  
   (b) Secondary Key  
   (c) Foreign Key  
   (d) None of these

   answer: c — Foreign Key  
   explanation: A foreign key represents the relationship between tables.

29. **______ produces the relation that has attributes of R1 and R2.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 739]*  
   (a) Cartesian product  
   (b) Difference  
   (c) Intersection  
   (d) Product

   answer: a — Cartesian product  
   explanation: The Cartesian product produces a relation containing attributes of both R1 and R2.

30. **Which of the following is a valid SQL type?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 349], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) CHARACTER  
   (b) NUMERIC  
   (c) FLOAT  
   (d) All of the above

   answer: d — All of the above  
   explanation: CHARACTER, NUMERIC, and FLOAT are all valid SQL data types.

31. **Which of the following statements are syntactically valid SQL expressions? (1) SELECT NAME FROM EMPLOYEE; (2) SELECT * FROM EMPLOYEE WHERE SALARY = NULL; (3) SELECT * FROM EMPLOYEE WHERE NAME LIKE 'A%'; (4) SELECT * FROM EMPLOYEE WHERE SALARY BETWEEN 30000 AND 50000; (5) SELECT NULL FROM EMPLOYEE;** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) 1, 2, 3 and 4 only  
   (b) 1, 3, 4 and 5 only  
   (c) 1, 2 and 5 only  
   (d) 1, 3 and 5 only

   answer: b — 1, 3, 4 and 5 only  
   explanation: NULL cannot be compared using =; SQL uses IS NULL. Statements 1, 3, 4, and 5 are valid.

32. **Which of the following is a comparison operator in SQL?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) =  
   (b) LIKE  
   (c) BETWEEN  
   (d) All of the above

   answer: d — All of the above  
   explanation: =, LIKE, and BETWEEN are all used for comparison or matching in SQL.

33. **A set of possible data values is called:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) attribute  
   (b) degree  
   (c) tuple  
   (d) domain

   answer: d — domain  
   explanation: A domain is the set of possible data values for an attribute.

34. **A data dictionary is a special file that contains:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) The name of all fields in all files  
   (b) The width of all fields in all files  
   (c) The data type of all fields in all files  
   (d) All of the above

   answer: d — All of the above  
   explanation: A data dictionary stores metadata such as names, widths, and data types of fields.

35. **An instance of relational schema R(A,B,C) has distinct values of A, including NULL values. Which one of the following is true?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) A is a candidate key  
   (b) A is not a candidate key  
   (c) A is a Primary Key  
   (d) Both A and C

   answer: b — A is not a candidate key  
   explanation: A candidate key cannot contain NULL values, so A is not a candidate key.

36. **The natural join is equal to:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) Cartesian Product  
   (b) Combination of Union and Cartesian product  
   (c) Combination of selection and Cartesian product  
   (d) Combination of projection and Cartesian product

   answer: d — Combination of projection and Cartesian product  
   explanation: Natural join can be expressed as a combination of projection and Cartesian product.

37. **A data manipulation command that combines the records from one or more tables is called:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) SELECT  
   (b) PROJECT  
   (c) JOIN  
   (d) PRODUCT

   answer: c — JOIN  
   explanation: JOIN combines records from one or more tables based on related columns.

38. **In E-R diagram generalisation is represented by:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) Ellipse  
   (b) Dashed ellipse  
   (c) Rectangle  
   (d) Triangle

   answer: d — Triangle  
   explanation: In E-R diagrams, generalization is represented by a triangle.

39. **A table joined with itself is called:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 741]*  
   (a) Join  
   (b) Self Join  
   (c) Outer Join  
   (d) Equal Join

   answer: b — Self Join  
   explanation: A self join is a join in which a table is joined with itself.

40. **______ data type can store unstructured data.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 741]*  
   (a) RAW  
   (b) CHAR  
   (c) NUMERIC  
   (d) VARCHAR

   answer: a — RAW  
   explanation: RAW data type can store unstructured data.

## Normalization (40)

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

19. **Functional Dependencies are the types of constraints that are based on** *[nipu bhai mcq 370], [nipu bhai mcq 743]*  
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

37. **R(A,B,C) has the FDs AB→C and C→B. The highest normal form of R is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 3NF  
   (b) 1NF  
   (c) BCNF  
   (d) 2NF

   answer: a — 3NF  
   explanation: B is a prime attribute, so 3NF holds, but C is not a superkey, so BCNF fails.

38. **Which is a bottom-up approach to database design that design by examining the relationship between attributes:** *[nipu bhai mcq 742]*  
   (a) Functional dependency  
   (b) Database modeling  
   (c) Normalization  
   (d) Decomposition

   answer: c — Normalization  
   explanation: Normalisation is the process of removing redundancy and unwanted data.

39. **Which approach starts by analyzing functional dependencies among attributes and then decomposes relations into smaller relations?** *[nipu bhai mcq 743]*  
   (a) ER Modeling  
   (b) Normalization  
   (c) Query Processing  
   (d) Indexing

   answer: b — Normalization  
   explanation: Normalization is a bottom-up approach to database design. It uses functional dependencies to identify better relational structures.

40. **Which forms are based on the concept of functional dependency:** *[nipu bhai mcq 743]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

   answer: c — 3NF  
   explanation: The table is in 3NF if every non-prime attribute of R is non-transitively dependent (i.e. directly dependent) on every superkey of R. 80. \*\*Consider relation:\*\* STUDENT(Roll, Name, Dept, DeptHead) \*\*Suppose:\*\* Dept → DeptHead What does this functional dependency mean? [nipu bhai mcq 743] a) Roll determines DeptHead b) DeptHead determines Dept c) Dept determines DeptHead d) Name determines Dept Ans: c Dept → DeptHead means for a particular department, there is only one corresponding department head.

## Keys in DBMS (35)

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

31. **Which key uniquely identifies each row of a table and cannot be NULL?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Composite attribute  
   (b) Index only  
   (c) Primary key  
   (d) Foreign key

   answer: c — Primary key  
   explanation: A primary key must be unique and non-NULL.

32. **R(A,B,C,D) has the FDs AB→C, C→D and D→A. How many candidate keys does R have?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 3  
   (b) 4  
   (c) 2  
   (d) 1

   answer: a — 3  
   explanation: The candidate keys are AB, BC and BD (B is on no right-hand side, and each of these determines all attributes).

33. **R(A,B,C) has candidate keys A and BC. How many superkeys does R have?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 6  
   (b) 7  
   (c) 5  
   (d) 4

   answer: c — 5  
   explanation: Supersets of A: A, AB, AC, ABC (4) plus BC = 5.

34. **A table on the many side of a one to many or many to many relationship must:** *[nipu bhai mcq 744]*  
   (a) Be in Second Normal Form (2NF)  
   (b) Be in Third Normal Form (3NF)  
   (c) Have a single attribute key  
   (d) Have a composite key

   answer: d — Have a composite key  
   explanation: The relation in second normal form is also in first normal form and no partial dependencies on any column in primary key.

35. **In case of entity integrity, the primary key maybe** *[nipu bhai mcq 738]*  
   (a) not Null  
   (b) Null  
   (c) both Null  
   (d) any value

   answer: a — not Null  
   explanation: Entity integrity says the primary key must uniquely identify every row, so it can never be NULL — a NULL would mean the row has no identity. It must also be unique.

## Relational Model & Terminology (33)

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

24. **What is relation calculus?** *[nipu bhai mcq clouditorg exam], [nipu bhai mcq 737]*  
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

30. **R has 12 tuples and 3 attributes; S has 5 tuples and 4 attributes. R × S (Cartesian product) has** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 60 tuples and 7 attributes  
   (b) 17 tuples and 7 attributes  
   (c) 60 tuples and 12 attributes  
   (d) 17 tuples and 12 attributes

   answer: a — 60 tuples and 7 attributes  
   explanation: Tuples multiply (12 x 5) and attributes add (3 + 4).

31. **Consider a relation STUDENT with the following structure:** *[nipu bhai mcq 737]*  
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

32. **In a relational model, relations are termed as** *[nipu bhai mcq 737]*  
   (a) Tuples.  
   (b) Attributes  
   (c) Tables.  
   (d) Rows.

   answer: c — Tables.  
   explanation: In the relational model a relation is implemented as a table: its rows are tuples and its columns are attributes. So “relation” is the formal word for a table.

33. **The cardinality of a relation refers to the number of attributes in the relation.** *[nipu bhai mcq 739]*  
   Which of the following is correct? [nipu bhai mcq 739]

   (a) 1, 2 and 4 only  
   (b) 1, 3 and 4 only  
   (c) 2, 4 and 5 only  
   (d) 1, 2, 3 and 5 only

   answer: a — 1, 2 and 4 only  
   explanation: 1 → True: A domain defines the possible/permissible values of an attribute. 2 → True: A candidate key must uniquely identify tuples and cannot contain NULL values. 3 → False: A primary key cannot contain NULL. 4 → True: Natural Join can be represented conceptually using Cartesian Product + Selection + Projection. 5 → False: Cardinality = number of tuples (rows). Degree = number of attributes (columns).

## ER Diagram & Data Modeling (28)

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

23. **In an ER diagram, a relationship is shown by a** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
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

26. **We indicate roles in E-R diagrams by labeling the lines that connect ______ to ______** *[nipu bhai mcq 744]*  
   (a) Diamond ,diamond  
   (b) Rectangle, diamond  
   (c) Rectangle, rectangle  
   (d) Diamond, rectangle

   answer: d — Diamond, rectangle  
   explanation: Diamond represents a relationship set and rectangle represents a entity set.

27. **E-R model uses this symbol to represent a weak entity set?** *[nipu bhai mcq 739]*  
   (a) Dotted rectangle.  
   (b) Diamond  
   (c) Doubly outlined rectangle  
   (d) None of these

   answer: c — Doubly outlined rectangle  
   explanation: 45. Consider the following statements: 1. A domain specifies the set of permissible values for an attribute. 2. If an attribute contains NULL values, that attribute cannot be a candidate key.

28. **An entity set that does not have sufficient attributes to form a primary key is a** *[nipu bhai mcq 738]*  
   (a) strong entity set.  
   (b) weak entity set.  
   (c) simple entity set.  
   (d) primary entity set

   answer: b — weak entity set.  
   explanation: An entity set whose own attributes cannot identify its instances uniquely is a weak entity set. It has to borrow the primary key of its owner (strong) entity, together with its own partial key, to be identified.

## Concurrency Control & Locking (26)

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

16. **Which of the following concurrency control protocols ensure both conflict serializability and freedom from deadlock?** *[nipu bhai mcq 375], [nipu bhai mcq 584]*  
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

26. **Schedule: r1(x) r2(x) w1(x) w2(x). Is it conflict serializable?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) No, the precedence graph has a cycle  
   (b) Yes, equivalent to T2 then T1  
   (c) Only if x is not shared  
   (d) Yes, equivalent to T1 then T2

   answer: a — No, the precedence graph has a cycle  
   explanation: r1(x)→w2(x) gives T1→T2 and r2(x)→w1(x) gives T2→T1, forming a cycle.

## Transaction Management & ACID (20)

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

3. **A ______ consists of a sequence of query for insert and update statements.** *[nipu bhai mcq 361], [nipu bhai mcq 741]*  
   (a) Transaction  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: a — Transaction  
   explanation: A transaction is a sequence of operation executed as a single logical unit.

4. **Which of the following makes the transaction permanent in the database?** *[nipu bhai mcq 361], [nipu bhai mcq 742]*  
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

13. **Abbreviate ACID?** *[nipu bhai mcq 741]*  
   (a) Atomicity, Consistency, Isolation, Durability  
   (b) Atomicity, Concurrency, Isolation, Duplicity  
   (c) Aggregation, Consistency, Isolation, Durability  
   (d) Atomicity, Consistency, Identity, Durability

   answer: a — Atomicity, Consistency, Isolation, Durability  
   explanation: A—Atomicity: All or Nothing C—Consistency: Valid State → Valid State I—Isolation: Transactions don't improperly interfere D—Durability: Committed data survives failures

14. **A transaction T1 updates a database and successfully executes COMMIT. Immediately afterward, the database server crashes. When the system is restarted, the updates performed by T1 are still present.** *[nipu bhai mcq 741]*  
   Which ACID property is primarily responsible for this behavior? [nipu bhai mcq 741]

   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: d — Durability  
   explanation: Once a transaction has successfully committed, its changes must not be lost because of a subsequent system crash. This guarantee is provided by Durability.

15. **A bank transaction transfers 5,000 from Account A to Account B. The system performs:** *[nipu bhai mcq 741]*  
   Debit 5,000 from A
   Credit 5,000 to B
   Suppose the system crashes after debiting A but before crediting B. Which ACID property primarily ensures that the database does not remain in this incomplete state? [nipu bhai mcq 741]

   (a) Consistency  
   (b) Atomicity  
   (c) Isolation  
   (d) Durability

   answer: b — Atomicity  
   explanation: Atomicity means the transaction is all-or-nothing: either both the debit from A and the credit to B happen, or neither does. If the system failed between the two steps, atomicity is what guarantees the debit is rolled back.

16. **In case of any shut down during a transaction before commit which of the following statements is done automatically?** *[nipu bhai mcq 742]*  
   (a) View  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: c — Rollback  
   explanation: Once a transaction has executed commit work, its effects can no longer be undone by rollback work.

17. **Which of the following best defines a transaction?** *[nipu bhai mcq 742]*  
   (a) A single SQL SELECT statement only  
   (b) A sequence of database operations treated as one logical unit  
   (c) A database table  
   (d) A backup of the database

   answer: b — A sequence of database operations treated as one logical unit  
   explanation: A transaction is a sequence of operations such as read, insert, update, or delete that forms one logical unit of work. Example: UPDATE Account SET balance = balance - 100; UPDATE Account SET balance = balance + 100; COMMIT; Both updates together can constitute one transaction.

18. **Which SQL command makes the changes of the current transaction permanent?** *[nipu bhai mcq 742]*  
   (a) SAVEPOINT  
   (b) ROLLBACK  
   (c) COMMIT  
   (d) DELETE

   answer: c — COMMIT  
   explanation: COMMIT makes every change of the current transaction permanent and visible to other users. ROLLBACK undoes them, and SAVEPOINT only marks a point you could roll back to.

19. **Suppose a transaction performs several UPDATE operations but the system crashes before COMMIT. What should happen to the uncommitted changes when the database recovers?** *[nipu bhai mcq 742]*  
   (a) They must be retained  
   (b) They must be rolled back  
   (c) They must be committed  
   (d) They are converted into a view

   answer: b — They must be rolled back  
   explanation: A transaction that has not committed should not leave its partial changes in the database. This relates to the Atomicity property of ACID. Atomicity = All or Nothing

20. **A transaction has completed all its operations successfully and is ready to commit. Which state is it in?** *[nipu bhai mcq 743]*  
   (a) Active  
   (b) Failed  
   (c) Partially committed  
   (d) Aborted

   answer: c — Partially committed  
   explanation: A simplified transaction state sequence is: Active ↓ Partially Committed ↓ Committed If an error occurs: Active → Failed → Aborted

## SQL Joins (13)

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

9. **Which of the join operations do not preserve non matched tuples?** *[nipu bhai mcq 741]*  
   (a) Left outer join  
   (b) Right outer join  
   (c) Inner join  
   (d) Natural join

   answer: c — Inner join  
   explanation: INNER JOIN: Returns all rows when there is at least one match in BOTH tables.

10. **In SQL the statement select \\* from R, S is equivalent to** *[nipu bhai mcq 741]*  
   (a) Select \\* from R natural join S  
   (b) Select \\* from R cross join S  
   (c) Select \\* from R union join S  
   (d) Select \\* from R inner join S

   answer: b — Select \\* from R cross join S  
   explanation: Listing two tables in the FROM clause with a comma produces their Cartesian product, which is exactly what CROSS JOIN does. A natural join or inner join would additionally match rows on a condition.

11. **Consider the following SQL query:** *[nipu bhai mcq 742]*  
   SELECT \*
   FROM R, S;
   Assume R has 5 tuples and S has 4 tuples. How many tuples will the result contain? [nipu bhai mcq 742]

   (a) 5  
   (b) 4  
   (c) 9  
   (d) 20

   answer: d — 20  
   explanation: FROM R, S produces the Cartesian product. |R × S| = |R| × |S| = 5 × 4 = 20 So, SELECT \\* FROM R, S; Is equivalent to: SELECT \\* FROM R CROSS JOIN S;

12. **\*\*Suppose:\*\*** *[nipu bhai mcq 743]*  
   R(A, B, C)
   S(B, C, D)
   Which operation automatically matches tuples based on their common attributes B and C? [nipu bhai mcq 743]

   (a) CROSS JOIN  
   (b) NATURAL JOIN  
   (c) UNION  
   (d) DIFFERENCE

   answer: b — NATURAL JOIN  
   explanation: NATURAL JOIN automatically joins the two relations on the attributes they share — here B and C — and keeps one copy of each. A CROSS JOIN would pair every row with every row without matching anything.

13. **Cartesian product in relational algebra is** *[nipu bhai mcq 737]*  
   (a) a Unary operator.  
   (b) a Binary operator.  
   (c) a Ternary operator.  
   (d) not defined.

   answer: b — a Binary operator.  
   explanation: The Cartesian product takes two relations and pairs every tuple of the first with every tuple of the second, so it needs two operands — it is a binary operator. Operators such as selection and projection work on one relation and are unary.

## PL/SQL & Triggers (7)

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

## Indexing & Query Optimization (6)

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

6. **Block size 2048 B, key 12 B, block pointer 8 B. The maximum order p of a B+ tree internal node is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 204  
   (b) 103  
   (c) 102  
   (d) 170

   answer: b — 103  
   explanation: p·8 + (p-1)·12 ≤ 2048 → 20p ≤ 2060 → p = 103.

## Data Warehousing & Data Mining (4)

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

4. **Data warehouse is** *[nipu bhai mcq 754]*  
   (a) The actual discovery phase of a knowledge discovery process  
   (b) The stage of selecting the right data for a KDD process  
   (c) A subject-oriented integrated time variant non-volatile collection of data in support of management  
   (d) None of these

   answer: c — A subject-oriented integrated time variant non-volatile collection of data in support of management  
   explanation: A data warehouse is a subject-oriented, integrated, time-variant and non-volatile collection of data built to support management decisions — that is Inmon's classic definition.
