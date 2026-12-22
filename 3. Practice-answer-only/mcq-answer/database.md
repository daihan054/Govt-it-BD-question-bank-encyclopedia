<!-- TOC START -->
**Table of Contents** — 13 subtopics · 361 questions

MCQ **practice questions** for **Database** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [DBMS Concepts & Architecture (55)](#dbms-concepts--architecture-55)
- [SQL Commands & Queries (54)](#sql-commands--queries-54)
- [Normalization (41)](#normalization-41)
- [Model Test: BB AD (ICT) Exam Two — Database Management (40)](#model-test-bb-ad-ict-exam-two--database-management-40)
- [Keys in DBMS (34)](#keys-in-dbms-34)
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a).** A file system keeps data as separate files inside folders (a hierarchy of directories), while a DBMS keeps structured data together with the relationships and rules that connect it.

   A *file system* is the part of the operating system that names files and puts them in folders. It knows where a file is, but it does not know what is inside it. If two files hold the same customer, the file system cannot see that.

   A *DBMS* (Database Management System) is software that stores data in an organised structure, such as tables, and also stores the links between them (for example, every order belongs to one customer). Because the DBMS understands the structure, it can check rules, answer queries and let many users share the data safely.

   **Why the other options are wrong:**
   - (b) It is the other way round. A DBMS gives powerful querying (for example SQL); a file system only opens and reads whole files.
   - (c) A DBMS stores all kinds of data, mainly text and numbers. It is not only for images.
   - (d) Again reversed. A DBMS gives stronger security (user accounts, permissions on tables) than a plain file system.

   **Remember for the exam:**

   | Point | File system | DBMS |
   |---|---|---|
   | Redundancy (repeated data) | High | Controlled |
   | Consistency | Weak | Strong |
   | Query language | None | Yes (SQL) |
   | Many users at once | Poor | Yes (concurrency control) |
   | Backup and recovery | Manual | Built in |
   | Data independence | No | Yes |
   | Integrity constraints | Hard to enforce | Easy to enforce |

   </blockquote>
   </details>

2. **Redundancy is dangerous as it is a potential threat to data** *[nipu bhai mcq 324]*  
   (a) Integrity  
   (b) Consistency  
   (c) Sufficiency  
   (d) Both (a) and (b) above

   answer: d — Both (a) and (b) above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b).** Redundancy (keeping the same data in more than one place) threatens both data integrity and data consistency.

   When the same fact is stored twice, someone must update both copies every time it changes. If one copy is updated and the other is forgotten, the two copies disagree. This is called *data inconsistency*. Once the data disagrees with itself, we can no longer trust it to be correct, so *data integrity* (accuracy and validity of the data) is also lost.

   Example: a student's phone number is stored in the Library file and in the Exam file. The student changes the number and only the Library file is updated. Now the database gives two different answers.

   **Why the other options are wrong:**
   - (a) Integrity alone is only half the answer; consistency is also harmed.
   - (b) Consistency alone is only half the answer; integrity is also harmed.
   - (c) "Sufficiency" is not a standard database property; redundancy does not threaten it.

   **Remember for the exam:**
   - Redundancy leads to three update problems called *anomalies*: insertion, deletion and update anomaly.
   - Redundancy wastes storage space and repeats work.
   - **Normalization** is the main technique to remove redundancy.
   - Some redundancy is added on purpose for speed; this is called *denormalization*.
   - Copies of the same data in many places = *data redundancy*; copies that do not match = *data inconsistency*.

   </blockquote>
   </details>

3. **Controlling redundancy in a database management system helps to** *[nipu bhai mcq 325]*  
   (a) Avoid duplication of effort.  
   (b) Avoid unnecessary wastage of storage space  
   (c) Avoid inconsistence among data.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** When a DBMS controls redundancy, it saves repeated work, saves storage space and stops copies of data from disagreeing.

   *Redundancy* means the same data is stored more than once. In the old file-processing approach, each department kept its own files, so a customer's address might be stored five times. A DBMS keeps one shared copy (or a controlled number of copies), and every program uses it.

   This gives three benefits at once:
   - **Less duplication of effort** — data is entered and updated only once, not by every department.
   - **Less wasted storage** — one copy takes less disk space than five copies.
   - **Fewer inconsistencies** — if there is only one copy, two copies cannot disagree.

   **Why the other options are wrong:**
   - (a), (b) and (c) are each true, but each is only one benefit. The question asks what controlling redundancy helps with, and all three are correct, so "All of the above" is the best answer.

   **Remember for the exam:**
   - Advantages of the database approach: controlled redundancy, data sharing, data consistency, integrity constraints, security (restricting unauthorised access), backup and recovery, concurrency control, data independence.
   - Disadvantages of the database approach: high cost of software and hardware, complexity, need for trained staff (DBA), single point of failure.
   - The process used to reduce redundancy in table design is **normalization**.

   </blockquote>
   </details>

4. **Which of the following is not usually part of the responsibilities of a database administrator?** *[nipu bhai mcq 325]*  
   (a) Approving structural changes to the database.  
   (b) Designing data entry screens.  
   (c) Ensuring that an adequate back-up regime is in place.  
   (d) Issuing accounts to users and monitoring the performance of the system.

   answer: b — Designing data entry screens.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Designing data entry screens.** Data entry screens are part of the front-end application, which is built by application programmers, not by the database administrator.

   A *Database Administrator (DBA)* is the person who controls and looks after the whole database system. The DBA works on the database itself: its structure, its storage, its users and its safety. The screens that clerks use to type in data (forms, buttons, text boxes) belong to the application program that sits on top of the database. Designing them is the job of application developers or UI designers.

   ![GeeksforGeeks figure listing eight DBA responsibilities: installation, deployment, replication, auditing, security, maintenance, backup and documentation](images/database-dba-responsibilities.webp)
   *Figure: Main responsibilities of a DBA. Source: GeeksforGeeks.*

   **Why the other options are wrong (they are real DBA jobs):**
   - (a) Approving structural changes — the DBA defines and changes the schema (tables, columns, indexes).
   - (c) Making sure there is a good backup plan — backup and recovery is a core DBA duty.
   - (d) Issuing user accounts and monitoring performance — the DBA grants access rights and tunes the system.

   **Remember for the exam — DBA duties:**
   - Schema definition (using DDL) and changes to the schema.
   - Storage structure and access method definition (indexes, file organisation).
   - Granting authorization (user accounts, GRANT / REVOKE).
   - Routine maintenance: backup, recovery, freeing disk space, upgrades.
   - Performance monitoring and tuning.
   - Not DBA jobs: network maintenance, designing data entry screens, writing business application code.

   </blockquote>
   </details>

5. **A specific example where physical data independence would not hold is** *[nipu bhai mcq 325]*  
   (a) When data file is changed from an unordered file to a sorted file.  
   (b) When an additional access structure, (example, an index) is created for a relation.  
   (c) When DBA decides to store the data in a B tree.  
   (d) When the user writes an application program to join tables.

   answer: d — When the user writes an application program to join tables.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d).** Options (a), (b) and (c) are all changes to how data is *stored*, and physical data independence is exactly the promise that such changes do not affect programs. Option (d) is the only case that is not a storage change, so it is the intended answer.

   *Physical data independence* means we can change the internal (physical) schema — file organisation, indexes, storage devices, B-trees, hashing — without changing the conceptual schema or the application programs. The DBMS hides these details through the *logical-to-physical mapping*: it updates the mapping and the programs keep working.

   ![GeeksforGeeks figure of the three schema architecture: view level, logical level and physical level, with the view-logical mapping giving logical data independence and the logical-physical mapping giving physical data independence](images/database-three-schema-data-independence-mappings.webp)
   *Figure: The two mappings that give logical and physical data independence. Source: GeeksforGeeks.*

   **Why the other options are not the answer:**
   - (a) Changing an unordered (heap) file into a sorted file is a physical change; programs are not affected.
   - (b) Adding an index is the textbook example of physical data independence.
   - (c) Storing data in a B-tree is a storage structure choice; programs are not affected.
   - (d) A program that joins tables works on the logical structure (tables and columns), not on storage. It is not a physical-level change, so physical data independence does not apply to it.

   Note: the wording of this question is loose; the book's intended answer is (d) because it is the odd one out.

   **Remember for the exam:**

   | | Physical data independence | Logical data independence |
   |---|---|---|
   | Change made at | Internal / physical schema | Conceptual / logical schema |
   | Protected level | Conceptual schema | External schema (views) and programs |
   | Example change | New index, new file organisation, new storage device | Add or remove a column, split a table |
   | Difficulty | Easier to achieve | Harder to achieve |

   </blockquote>
   </details>

6. **Data Independency in DBMS is known as** *[nipu bhai mcq 325]*  
   (a) Data modeling  
   (b) Data hiding  
   (c) Data capturing  
   (d) Data consistency

   answer: b — Data hiding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Data hiding.** Data independence works by hiding how and where data is stored from users and programs, so in MCQ books it is also called *data hiding*.

   *Data independence* is the ability to change the schema at one level of the database without having to change the schema at the next higher level. A program asks for "the salary of employee 101". It does not know whether the salary is in a sorted file, a hashed file or on a new disk. Those details are *hidden* from it by the DBMS. Because they are hidden, they can change freely — that is independence.

   The fuller textbook term is *data abstraction*: showing users only what they need and hiding the complex details below. Data independence is the result of this hiding.

   **Why the other options are wrong:**
   - (a) Data modeling is the design of the database structure (for example with an ER diagram). It is not independence.
   - (c) Data capturing means collecting or entering data into the system.
   - (d) Data consistency means all copies of the data agree. It is a result of controlled redundancy, not of independence.

   **Remember for the exam:**
   - Two types: **physical** data independence (change storage without changing the logical schema) and **logical** data independence (change the logical schema without changing views/programs).
   - Logical data independence is harder to achieve than physical.
   - Three levels of abstraction: physical (internal), logical (conceptual), view (external).
   - Data independence is achieved through the **mappings** between these levels.

   </blockquote>
   </details>

7. **The database environment has all of the following components except** *[nipu bhai mcq 325], [nipu bhai mcq 738]*  
   (a) Users  
   (b) Separate files  
   (c) Database  
   (d) Database administration

   answer: b — Separate files  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Separate files.** A database environment is built around one shared database; separate, unconnected files belong to the older file-processing approach that databases replaced.

   A *database environment* is the whole set-up in which a database is used. Its main parts are the **users** (end users, programmers, analysts), the **database** (the shared, integrated collection of data), the **DBMS** software that manages it, the **application programs**, and the **database administration** (the DBA who controls it). Textbooks also list hardware, software, data, people and procedures.

   ![GeeksforGeeks figure showing end users and database applications connected to the database management system, which in turn connects to the database](images/database-dbms-system-environment.png)
   *Figure: Users and applications reach the database through the DBMS. Source: GeeksforGeeks.*

   In the file-processing system, every department kept its own *separate files*. That caused redundancy and inconsistency. The database approach replaces those separate files with one integrated database, so "separate files" is not a component of the database environment.

   **Why the other options are wrong (they are components):**
   - (a) Users — they are the reason the database exists.
   - (c) Database — the central store of shared data.
   - (d) Database administration — the DBA manages and protects the database.

   **Remember for the exam:**
   - Five components of a database system: hardware, software, data, people (users), procedures.
   - Types of database users: naive (end) users, application programmers, sophisticated users, DBA.
   - File-processing system problems: redundancy, inconsistency, difficult data access, isolated data, integrity problems, poor security, concurrent-access problems.

   </blockquote>
   </details>

8. **The way a particular application views the data from the database that the application uses is a** *[nipu bhai mcq 325]*  
   (a) Module  
   (b) Relational  
   (c) Schema  
   (d) Subschema

   answer: d — Subschema  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Subschema.** A subschema is the part of the database structure that one particular application program is allowed to see and use.

   The *schema* is the full description of the whole database: all record types, fields and relationships. Most applications need only a small part of it. A payroll program needs employee and salary data, but not the inventory tables. So the DBA defines a *subschema* for it: a subset of the schema, written for that program. At run time, the DBMS lets the program see only what is in its subschema. This keeps programs simple and protects the rest of the data.

   The idea comes from the CODASYL network model, but it matches the *external level* (user views) of the three-level architecture.

   **Why the other options are wrong:**
   - (a) Module is a general programming word for a piece of a program, not a view of data.
   - (b) "Relational" describes a type of data model (tables), not one application's view.
   - (c) Schema is the whole logical design of the database, not one application's limited view.

   **Remember for the exam:**
   - Schema = overall logical design of the database; it changes rarely.
   - Instance = the actual data stored at one moment; it changes often.
   - Subschema = a subset of the schema seen by one application (similar to an external schema / view).
   - External schema = user view; conceptual schema = whole logical structure; internal schema = physical storage.
   - A database has one conceptual schema and one internal schema, but can have many external schemas (subschemas).

   </blockquote>
   </details>

9. **A data dictionary doesn't provide information about** *[nipu bhai mcq 325]*  
   (a) Where data is located  
   (b) The size of the disk storage disk  
   (c) Who owns or is responsible for the data.  
   (d) How the data is used.

   answer: b — The size of the disk storage disk  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The size of the disk storage disk.** A data dictionary describes the data (its names, types, location, owner and use); it does not record the hardware size of the disk.

   A *data dictionary* is a central store of *metadata* — data about data. For every data item it records things such as: its name, its type and size (for example `CHAR(30)`), its format, where it is stored (which table or file), who owns it or is responsible for it, which programs and users use it, its constraints, and its relationships with other items. DBAs, designers and the DBMS itself read the dictionary to understand the database.

   The total capacity of the physical disk is a property of the hardware, not of the data. The operating system knows it; the data dictionary does not describe it.

   **Why the other options are wrong (they are in the data dictionary):**
   - (a) Where data is located — the dictionary records the table/file holding each item.
   - (c) Who owns or is responsible for the data — ownership is part of the metadata.
   - (d) How the data is used — the dictionary records which programs, reports and users use each item.

   **Remember for the exam:**
   - Data dictionary = metadata repository = "data about data".
   - In relational systems it is also called the **system catalog**.
   - Two kinds: **active** (integrated, updated automatically by the DBMS) and **passive** (stand-alone, updated by hand).
   - It stores field names, data types, sizes, formats, constraints, indexes, users and access rights.

   </blockquote>
   </details>

10. **The database administrator is, in effect, the coordinator between the — and the —** *[nipu bhai mcq 325]*  
   (a) DBMS; database  
   (b) Application program; database  
   (c) Database; users  
   (d) Application programs; users

   answer: c — Database; users  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Database; users.** The DBA stands between the database and its users: he or she turns users' needs into database structures and controls who may use what.

   A *Database Administrator (DBA)* is the person (or team) with central control over the database. On one side are the users — managers, clerks, programmers — each with their own data needs. On the other side is the database — its schema, storage and security. The DBA listens to the users, decides how the data should be organised, grants access rights, and keeps the database fast and safe for everyone. In this sense the DBA is the *coordinator* between the database and the users.

   **Why the other options are wrong:**
   - (a) DBMS and database — the DBMS software already connects to the database automatically; no person needs to coordinate them.
   - (b) Application program and database — the DBMS handles this link; the DBA's role is wider than one program.
   - (d) Application programs and users — this is the job of system analysts and application developers, not the DBA.

   **Remember for the exam:**
   - The DBA has **central control** over both the data and the programs that access it.
   - DBA duties: schema definition, storage structure and access method definition, schema and physical changes, granting authorization, routine maintenance (backup, disk space, upgrades), performance tuning.
   - The DBA uses **DDL** to define the schema and **DCL** (GRANT, REVOKE) to control access.

   </blockquote>
   </details>

11. **Which of the following is not an advantage of the database approach?** *[nipu bhai mcq 326]*  
   (a) Elimination of the data redundancy  
   (b) Ability to associate related data  
   (c) Increased security  
   (d) All of the above are advantages

   answer: d — All of the above are advantages  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above are advantages.** Removing redundancy, linking related data and improving security are all real advantages of the database approach, so none of (a)–(c) is "not an advantage".

   The *database approach* stores an organisation's data in one integrated database managed by a DBMS, instead of in separate files owned by each department.
   - **Elimination (control) of redundancy** — one shared copy instead of many copies.
   - **Ability to associate related data** — the DBMS stores relationships (for example, which orders belong to which customer), so related data can be joined easily in a query.
   - **Increased security** — the DBA can give each user only the rights he or she needs, for example read-only access to some tables.

   Because all three listed points are advantages, the option that says "All of the above are advantages" is correct. (Strictly, a DBMS *controls* redundancy rather than removing every copy, but in MCQs this is listed as an advantage.)

   **Why the other options are wrong:**
   - (a), (b) and (c) are each a genuine advantage, so each is the wrong choice for "not an advantage".

   **Remember for the exam:**

   | Advantages of DBMS | Disadvantages of DBMS |
   |---|---|
   | Controlled redundancy | High cost (software, hardware, training) |
   | Data consistency and integrity | Complexity |
   | Data sharing and concurrency control | Larger size, needs more memory |
   | Security and authorization | Single point of failure |
   | Backup and recovery | Performance overhead for small, simple jobs |
   | Data independence | |

   </blockquote>
   </details>

12. **What does the data dictionary identify?** *[nipu bhai mcq 326]*  
   (a) Field names  
   (b) Field types  
   (c) Field formates  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A data dictionary records each field's name, its type and its format (along with size, constraints and more).

   A *data dictionary* holds *metadata*, which means data that describes other data. For each field (column) in the database it usually stores:
   - the **field name** (for example `emp_name`),
   - the **field type** (for example text, integer, date),
   - the **field format** or size (for example `DD-MM-YYYY`, `VARCHAR(40)`),
   - plus a description, allowed values, constraints, default values and which tables use it.

   So all three listed items are identified by the data dictionary.

   **Why the other options are wrong:**
   - (a), (b) and (c) are each correct but incomplete; the dictionary identifies all of them, so "All of the above" is the best answer.

   **Remember for the exam:**
   - Data dictionary = metadata = "data about data".
   - In SQL databases it is also called the **system catalog** (e.g. `INFORMATION_SCHEMA` views).
   - **Active** dictionary: managed and updated automatically by the DBMS.
   - **Passive** dictionary: separate from the DBMS and updated manually.
   - It does **not** store the actual data values (the employees' real names) and does not store hardware facts like disk capacity.

   </blockquote>
   </details>

13. **Which is one function of a database management system (DBMS)?** *[nipu bhai mcq 326]*  
   (a) Ensuring usability  
   (b) Identifying what a user needs  
   (c) Deciding what to do with legacy systems  
   (d) Preventing errors arising, while enabling multiple, simultaneous users

   answer: d — Preventing errors arising, while enabling multiple, simultaneous users  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Preventing errors arising, while enabling multiple, simultaneous users.** A DBMS lets many users work on the same data at the same time and makes sure their work does not corrupt the data.

   When two users change the same record at the same moment, problems can happen: one update can be lost, or a user can read half-finished data. A DBMS prevents this with *concurrency control* — rules such as locking that decide which transaction may use a data item and when. It also supports *transactions*, which follow the ACID properties (Atomicity, Consistency, Isolation, Durability), and *recovery*, which repairs the database after a crash. These are core jobs of the DBMS software itself.

   **Why the other options are wrong:**
   - (a) Ensuring usability is a goal of user-interface design, not a function of the DBMS.
   - (b) Identifying what a user needs is requirements analysis, done by system analysts and designers.
   - (c) Deciding what to do with legacy (old) systems is a management or planning decision, not something the DBMS software does.

   **Remember for the exam — functions of a DBMS:**
   - Data definition (DDL) and data storage management.
   - Data manipulation and querying (DML, SQL).
   - Concurrency control for many simultaneous users.
   - Transaction management (ACID).
   - Backup and recovery after failures.
   - Security and authorization.
   - Integrity enforcement (constraints) and a data dictionary.

   </blockquote>
   </details>

14. **Which of the following best describes the internal level of the ANSI/SPARC three level architecture?** *[nipu bhai mcq 326]*  
   (a) The internal level is concerned with the layout of records and their locations within disk blocks.  
   (b) The internal level is concerned with the data as seen by individuals internal to the enterprise.  
   (c) The internal level is concerned with the users view of the data.  
   (d) The internal level provides a conceptual view of the data structure.

   answer: a — The internal level is concerned with the layout of records and their locations within disk blocks.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a).** The internal level of the ANSI/SPARC architecture describes how data is physically stored — the layout of records and where they are placed in disk blocks.

   The *ANSI/SPARC three-level architecture* (1975) splits a database into three levels so that users are separated from storage details:
   - **External level** — how each user or program sees the data (views).
   - **Conceptual level** — the logical structure of the whole database: entities, attributes, relationships and constraints, with no storage details.
   - **Internal level** — the physical storage: record layout, file organisation, indexes, compression, encryption, and the placement of records in disk blocks.

   ![GeeksforGeeks figure of the ANSI-SPARC three-level architecture: several user views at the external level, one conceptual schema, one internal schema, and the physical database at the bottom](images/database-ansi-sparc-three-level-architecture.jpg)
   *Figure: The ANSI-SPARC three-level architecture. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) "Data as seen by people inside the enterprise" is a user view, which is the external level. "Internal" does not mean "internal staff".
   - (c) The user's view of the data is the external level.
   - (d) A conceptual view of the data structure is the conceptual level.

   **Remember for the exam:**

   | Level | Also called | Describes | How many |
   |---|---|---|---|
   | External | View level | What a user sees | Many |
   | Conceptual | Logical level | What data is stored and how it is related | One |
   | Internal | Physical level | How data is stored on disk | One |

   - External/conceptual mapping gives **logical** data independence.
   - Conceptual/internal mapping gives **physical** data independence.

   </blockquote>
   </details>

15. **Manager's salary details are hidden from the employee. This is** *[nipu bhai mcq 330]*  
   (a) Conceptual level data hiding  
   (b) Physical level data hiding  
   (c) External level data hiding  
   (d) None of the above

   answer: c — External level data hiding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) External level data hiding.** Hiding the manager's salary from an employee is done by giving the employee a view that leaves that data out, and views belong to the external level.

   The *external level* (view level) is the highest level of the three-level architecture. It decides *which part* of the database each user can see. The DBA can create a view for ordinary employees that shows names and departments but not the manager's salary. The salary still exists in the database (conceptual level) and on disk (physical level); it is simply hidden from that user's view. This is how views support security.

   **Why the other options are wrong:**
   - (a) Conceptual level data hiding — the conceptual level describes the whole logical database (all tables and columns, including salary). It is the DBA's view, not a per-user restriction.
   - (b) Physical level data hiding — this hides storage details (files, indexes, blocks) from users. It has nothing to do with which user may see which salary.
   - (d) None of the above — wrong, because (c) is correct.

   **Remember for the exam:**
   - External level = user view; hides **parts of the data** from a user (security, simplicity).
   - Conceptual level = logical structure of the entire database, as seen by the DBA; hides **storage details**.
   - Physical level = how data is stored: files, indexes, blocks on disk.
   - In SQL a user view is made with `CREATE VIEW`, and access is controlled with `GRANT` / `REVOKE`.

   </blockquote>
   </details>

16. **____ is a database management system which supports multiple users concurrently.** *[nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) distributed database system  
   (b) multiuser database system  
   (c) single-user database system  
   (d) centralized database system

   answer: b — multiuser database system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) multiuser database system.** A multiuser database system lets many users read and change the same database at the same time.

   Databases are often grouped by **how many users** they support at once:
   - A *single-user* system allows only one user at a time. It is used on personal computers, for example a small Microsoft Access file.
   - A *multiuser* system allows many users at the same time. A bank's database, used by hundreds of tellers and ATMs at once, is a multiuser system.

   To support many users safely, a multiuser DBMS needs *concurrency control* (for example locking), so that two users changing the same record do not spoil each other's work.

   **Why the other options are wrong:**
   - (a) Distributed database system — this describes **where** the data is: spread over several computers at different sites. It is a classification by location, not by number of users.
   - (c) Single-user database system — supports only one user at a time, the opposite of the question.
   - (d) Centralized database system — the data is kept at **one site**. It can be single-user or multiuser, so the term does not mean "supports multiple users".

   **Remember for the exam — ways to classify a DBMS:**

   | Basis | Types |
   |---|---|
   | Number of users | Single-user, multiuser |
   | Number of sites (location) | Centralized, distributed (homogeneous / heterogeneous) |
   | Data model | Hierarchical, network, relational, object-oriented |
   | Purpose | General-purpose, special-purpose |

   </blockquote>
   </details>

17. **What is the main limitation of hierarchical Databases?** *[nipu bhai mcq 371]*  
   (a) Limited capacity (unable to hold much data)  
   (b) Limited flexibility in accessing data  
   (c) Overhead associated with maintaining indexes  
   (d) The performance of the database is poor

   answer: b — Limited flexibility in accessing data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Limited flexibility in accessing data.** In a hierarchical database, data can only be reached by following the fixed parent-to-child paths of a tree, so queries that do not follow those paths are hard.

   The *hierarchical model* stores data as a tree. The top record is the *root*. Each record (node) can have many children but **only one parent**, so every relationship is one-to-many. To find a record you start at the root and walk down a predefined path.

   ![GeeksforGeeks figure of a hierarchical database: a PLAYER root record with three child records P_POSITION, P_PLACE and P_BDATE](images/database-hierarchical-model-player-tree.png)
   *Figure: A simple hierarchical (tree) structure. Source: GeeksforGeeks.*

   This rigid shape is its main limitation. A many-to-many relationship (a student takes many courses and a course has many students) cannot be shown directly; the data must be copied under each parent, which also creates redundancy. Changing the structure later is difficult, and new kinds of queries that do not follow the tree are awkward. That is why the problem is described as **limited flexibility**.

   **Why the other options are wrong:**
   - (a) Limited capacity — hierarchical systems such as IBM's IMS hold huge amounts of data; size is not the issue.
   - (c) Index-maintenance overhead — this affects every kind of database, not specially the hierarchical model.
   - (d) Poor performance — for queries that follow the tree, hierarchical databases are actually very fast.

   **Remember for the exam:**

   | Model | Structure | Relationship | Example |
   |---|---|---|---|
   | Hierarchical | Tree | One-to-many (one parent) | IBM IMS |
   | Network | Graph | Many-to-many (many parents) | IDMS (CODASYL) |
   | Relational | Tables | Any, via keys | Oracle, MySQL |

   </blockquote>
   </details>

18. **Initial queries from users are translated into a ____ database language such as SQL.** *[nipu bhai mcq 372]*  
   (a) Low-level  
   (b) Medium-level  
   (c) High-level  
   (d) None

   answer: c — High-level  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) High-level.** Users write their queries in a high-level database language such as SQL; the DBMS then translates them into low-level steps it can run.

   A *high-level* (or *declarative*) language lets the user say **what** data is wanted, not **how** to find it. For example:

   ```sql
   SELECT name FROM Student WHERE cgpa > 3.5;
   ```

   This line does not say which file to open, which index to use, or in what order to read blocks. The DBMS works that out. In *query processing*, the DBMS first scans and parses the SQL, translates it into an internal form (usually a relational algebra expression or query tree), the *query optimizer* picks an efficient plan, and finally the plan is executed using low-level operations.

   **Why the other options are wrong:**
   - (a) Low-level — a low-level (procedural, record-at-a-time) language makes the user state how to reach each record. SQL is not like this.
   - (b) Medium-level — this is not a standard category for database languages.
   - (d) None — wrong, because "high-level" is the correct term.

   **Remember for the exam:**
   - SQL is a high-level, **non-procedural** (declarative) language.
   - Relational algebra is **procedural** (it gives the order of operations); relational calculus is non-procedural.
   - Steps of query processing: parsing and translation → optimization → evaluation (execution).
   - The internal form after translation is usually a relational algebra expression or a query tree.

   </blockquote>
   </details>

19. **Which of the following is not a function of DBA?** *[nipu bhai mcq 372]*  
   (a) Network maintenance  
   (b) Routine maintenance  
   (c) Defining the schema  
   (d) Data access through authorization

   answer: a — Network maintenance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Network maintenance.** Looking after the computer network is the job of the network administrator, not the database administrator.

   A *Database Administrator (DBA)* is responsible for the database and the DBMS. The DBA decides how data is structured, who may use it, how it is stored, and how it is protected and recovered. The network (routers, switches, cables, IP settings) is a separate area handled by network administrators.

   **Why the other options are wrong (they are DBA functions):**
   - (b) Routine maintenance — the DBA takes backups, frees disk space, applies upgrades and monitors jobs.
   - (c) Defining the schema — the DBA creates the original database schema using DDL statements.
   - (d) Data access through authorization — the DBA grants and revokes access rights, so each user sees only allowed data.

   **Remember for the exam — DBA functions (Korth list):**
   - Schema definition.
   - Storage structure and access-method definition.
   - Schema and physical-organisation modification.
   - Granting of authorization for data access.
   - Routine maintenance: periodic backup, ensuring enough free disk space, monitoring jobs and performance.

   Not DBA functions: network maintenance, designing data-entry screens, writing business application programs.

   </blockquote>
   </details>

20. **Copies of same data at multiple places is** *[nipu bhai mcq clouditorg exam]*  
   (a) Data Repository  
   (b) Data Inconsistency  
   (c) Data Mining  
   (d) Data Redundancy

   answer: d — Data Redundancy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Data Redundancy.** Keeping copies of the same data in several places is called *data redundancy*.

   *Redundancy* means "more than needed". If a customer's address is stored in the Sales file, the Billing file and the Delivery file, the same fact is stored three times. This wastes space and creates a risk: if the address changes in one file only, the copies no longer match.

   **Why the other options are wrong:**
   - (a) Data repository — a central place where data is stored and managed, such as a data warehouse or data dictionary. It does not mean duplicate copies.
   - (b) Data inconsistency — this is what happens **because of** redundancy: the copies disagree with each other. The copies themselves are redundancy; their mismatch is inconsistency.
   - (c) Data mining — finding useful patterns in large amounts of data.

   **Remember for the exam:**
   - Redundancy → can cause inconsistency → harms integrity.
   - Redundancy causes insertion, update and deletion **anomalies**.
   - **Normalization** removes redundancy; **denormalization** adds some back on purpose for faster reads.
   - A DBMS gives **controlled** redundancy, not zero redundancy (some copies, such as backups and replicas, are useful).

   </blockquote>
   </details>

21. **Data about data is** *[nipu bhai mcq clouditorg exam]*  
   (a) Directory  
   (b) Sub Data  
   (c) Warehouse  
   (d) Meta Data

   answer: d — Meta Data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Meta Data.** *Metadata* means "data about data" — information that describes other data.

   Example: in a table `Student(roll INT, name VARCHAR(40))`, the actual rows such as `(101, 'Rahim')` are data. The facts that there is a column called `name`, that its type is `VARCHAR(40)`, and that `roll` is the primary key are metadata. In a DBMS, metadata is stored in the *data dictionary* (also called the *system catalog*).

   **Why the other options are wrong:**
   - (a) Directory — a folder or a list of names (for example, a file directory). It is a place, not "data about data".
   - (b) Sub data — not a standard database term.
   - (c) Warehouse — a *data warehouse* is a large store of historical data used for analysis and reporting.

   **Remember for the exam:**
   - Metadata is stored in the **data dictionary / system catalog**.
   - Types of metadata: **descriptive** (title, author), **structural** (how parts are organised), **administrative** (creation date, access rights).
   - Data = raw facts; information = processed, meaningful data; metadata = data about data.

   </blockquote>
   </details>

22. **Database Management Query language is generally designed for _____** *[nipu bhai mcq clouditorg exam]*  
   (a) Support end-users using English-like commands  
   (b) Specifying database structure  
   (c) Supporting complex application development  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A database query language such as SQL is designed to serve end users with English-like commands, to define the database structure, and to support the building of application programs.

   A *query language* is the language used to talk to a DBMS. SQL, the standard one, covers several jobs:
   - **English-like commands for end users** — `SELECT name FROM Student WHERE dept = 'CSE';` reads almost like a sentence, so non-programmers can learn it.
   - **Specifying database structure** — SQL includes a *Data Definition Language* (DDL): `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`.
   - **Supporting application development** — SQL statements can be embedded in programs written in C, Java, Python and others (embedded SQL, JDBC, stored procedures), so complex applications are built on it.

   Because one language does all three, the best answer is "All of the above".

   **Why the other options are wrong:**
   - (a), (b) and (c) are each true, but each covers only one purpose.

   **Remember for the exam — parts of SQL:**

   | Part | Purpose | Commands |
   |---|---|---|
   | DDL | Define structure | CREATE, ALTER, DROP, TRUNCATE, RENAME |
   | DML | Change data | INSERT, UPDATE, DELETE |
   | DQL | Read data | SELECT |
   | DCL | Control access | GRANT, REVOKE |
   | TCL | Control transactions | COMMIT, ROLLBACK, SAVEPOINT |

   </blockquote>
   </details>

23. **Used for creating relation structure and deleting relation** *[nipu bhai mcq clouditorg exam]*  
   (a) DML  
   (b) Query  
   (c) Relational Schema  
   (d) DDL

   answer: d — DDL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) DDL.** The *Data Definition Language* (DDL) is used to create, change and delete the structure of relations (tables).

   A *relation* is a table. Its structure — its name, its columns and their types, its keys — is defined with DDL commands:

   ```sql
   CREATE TABLE Student (
     roll INT PRIMARY KEY,
     name VARCHAR(40)
   );
   ALTER TABLE Student ADD cgpa DECIMAL(3,2);
   DROP TABLE Student;
   ```

   `CREATE` makes the relation structure and `DROP` deletes the whole relation (structure and data). DDL statements change the *schema*, and the DBMS records the change in the data dictionary.

   **Why the other options are wrong:**
   - (a) DML (Data Manipulation Language) works on the **rows** inside a table — INSERT, UPDATE, DELETE — not on the table structure.
   - (b) Query — a query is a request to retrieve data (SELECT); it does not create or drop tables.
   - (c) Relational schema — this is the **description** of a relation (e.g. `Student(roll, name)`); it is the thing created, not the tool that creates it.

   **Remember for the exam:**
   - DDL commands: CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT.
   - DDL commands are **auto-committed** in most DBMSs (they cannot be rolled back).
   - `DROP` removes structure and data; `TRUNCATE` removes all rows but keeps the structure; `DELETE` (DML) removes chosen rows and can be rolled back.

   </blockquote>
   </details>

24. **DBMS is a type of _____ software** *[nipu bhai mcq clouditorg exam]*  
   (a) System software  
   (b) Application software  
   (c) General software  
   (d) Both A and C

   answer: a — System software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) System software.** In most textbooks and exam keys, a DBMS is classed as system software because it manages a basic computer resource — data — and provides services to other programs.

   *System software* runs and manages the computer and gives a platform on which other programs work; examples are the operating system, compilers and utilities. *Application software* does a specific task for the end user, such as a word processor or a payroll program.

   A DBMS (Oracle, MySQL, SQL Server) does not by itself do a business task. It stores, protects and serves data to many application programs, handles concurrency, recovery and security, and works closely with the operating system. That platform role is why it is called system software. A payroll program built **on** the DBMS is the application software.

   Note: a few sources call a DBMS application software, because the user installs it on top of the OS. For MCQs, the standard answer is system software.

   **Why the other options are wrong:**
   - (b) Application software — the programs that use the DBMS are applications; the DBMS itself is the platform.
   - (c) General software — not a standard category of software.
   - (d) Both A and C — C is not a real category, so this cannot be right.

   **Remember for the exam:**
   - DBMS = a collection of **programs** to create, maintain and use a database.
   - Examples: Oracle, MySQL, PostgreSQL, SQL Server, DB2, MS Access.
   - DBMS + database = **database system**.

   </blockquote>
   </details>

25. **Ability to query/insert/delete/modify tuples is provided by** *[nipu bhai mcq clouditorg exam]*  
   (a) DML  
   (b) DDL  
   (c) Query  
   (d) Relational Schema

   answer: a — DML  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) DML.** The *Data Manipulation Language* (DML) gives the ability to query, insert, delete and modify tuples (rows).

   A *tuple* is one row of a relation (table). DML is the part of a database language that works on these rows, not on the table structure:

   ```sql
   SELECT * FROM Student WHERE roll = 101;              -- query
   INSERT INTO Student VALUES (102, 'Karim');           -- insert
   UPDATE Student SET name = 'Karim Uddin' WHERE roll = 102;  -- modify
   DELETE FROM Student WHERE roll = 101;                -- delete
   ```

   In classic textbooks (Korth), SELECT is counted as part of DML; newer tutorials sometimes put it in a separate group called DQL.

   **Why the other options are wrong:**
   - (b) DDL defines and changes the **structure** (CREATE, ALTER, DROP), not the rows.
   - (c) Query covers only retrieval; it cannot insert, delete or modify.
   - (d) Relational schema is the description of a table, not a language.

   **Remember for the exam:**
   - Two types of DML: **procedural** (user says what data and how to get it, e.g. relational algebra) and **non-procedural / declarative** (user says only what data, e.g. SQL).
   - DML changes can be undone with `ROLLBACK` until a `COMMIT`.
   - The part of DML used only for retrieval is called the **query language**.

   </blockquote>
   </details>

26. **DBA refers to** *[nipu bhai mcq clouditorg exam]*  
   (a) Data Bank Administrator  
   (b) Database Administrator  
   (c) Data Administrator  
   (d) None of the above

   answer: b — Database Administrator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Database Administrator.** DBA stands for **Database Administrator**, the person who has central control over the database and the DBMS.

   The DBA defines the schema, chooses storage structures and indexes, grants access rights to users, takes backups, recovers the database after failures and tunes its performance.

   **Why the other options are wrong:**
   - (a) Data Bank Administrator — not a standard term.
   - (c) Data Administrator (DA) — a real but **different** role. The DA is a manager who sets policies about what data the organisation keeps and how it is used. The DBA is the technical person who implements those policies in the DBMS.
   - (d) None of the above — wrong, because (b) is correct.

   **Remember for the exam:**

   | Role | Focus |
   |---|---|
   | Data Administrator (DA) | Policy, planning, data standards (managerial) |
   | Database Administrator (DBA) | Schema, security, backup, performance (technical) |
   | Database designer | Designs the logical and physical structure |
   | Application programmer | Writes programs that use the database |
   | End user | Uses the database through applications or queries |

   </blockquote>
   </details>

27. **Purpose of DML** *[nipu bhai mcq clouditorg exam]*  
   (a) Addition of new structure  
   (b) Manipulation and processing of database data  
   (c) Definition of physical structure  
   (d) All of the above

   answer: b — Manipulation and processing of database data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Manipulation and processing of database data.** DML (Data Manipulation Language) is used to work with the data stored inside tables — to retrieve, insert, update and delete it.

   DML does not touch the structure of the database. It works on the *instance* — the actual data present at a moment. Typical DML statements are `SELECT`, `INSERT`, `UPDATE` and `DELETE`. Example:

   ```sql
   UPDATE Account SET balance = balance - 500 WHERE acc_no = 'A-101';
   ```

   **Why the other options are wrong:**
   - (a) Addition of new structure — adding a table or column is done with DDL (`CREATE`, `ALTER`).
   - (c) Definition of physical structure — storage details are defined by the storage definition language / DDL, usually by the DBA.
   - (d) All of the above — wrong, because (a) and (c) are DDL jobs.

   **Remember for the exam:**
   - DDL works on the **schema** (structure); DML works on the **instance** (data).
   - DML = INSERT, UPDATE, DELETE (+ SELECT in older books); DQL = SELECT.
   - DCL = GRANT, REVOKE; TCL = COMMIT, ROLLBACK, SAVEPOINT.
   - DML changes can be rolled back; DDL changes are usually auto-committed.

   </blockquote>
   </details>

28. **The term Data refers to** *[nipu bhai mcq clouditorg exam]*  
   (a) Electronic representation of information  
   (b) Basic information  
   (c) Raw facts and figures  
   (d) Both A and C

   answer: c — Raw facts and figures  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Raw facts and figures.** *Data* means raw, unprocessed facts and figures — numbers, words, symbols — that have no meaning on their own until they are processed.

   Example: `85, 72, 91` are just numbers (data). When we process them and say "Rahim's average mark is 82.7", we get *information* — processed data that has meaning and helps in decision making.

   **Why the other options are wrong:**
   - (a) Electronic representation of information — data does not have to be electronic (marks written on paper are also data), and data comes **before** information, not from it.
   - (b) Basic information — information is already processed data; raw data is not yet information.
   - (d) Both A and C — wrong, because (a) is not the correct definition.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Data | Raw facts and figures |
   | Information | Processed, meaningful data |
   | Metadata | Data about data |
   | Database | Organised collection of related data |
   | DBMS | Software to create, manage and use a database |

   - The smallest unit of data in a file/database hierarchy: bit → byte → field → record → file → database.

   </blockquote>
   </details>

29. **Used in application programs to request data from DBMS** *[nipu bhai mcq clouditorg exam]*  
   (a) Data Manipulation Language  
   (b) Data Definition Language  
   (c) Data Control Language  
   (d) All of the above

   answer: a — Data Manipulation Language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Data Manipulation Language.** Application programs ask the DBMS for data by sending DML statements such as `SELECT`.

   A program — for example, a banking app written in Java — does not read the database files itself. It sends DML requests to the DBMS, often by *embedding* SQL inside the program code:

   ```c
   EXEC SQL SELECT balance INTO :bal FROM Account WHERE acc_no = :acc;
   ```

   The DBMS runs the request and returns the data to the program. Requesting (retrieving) and changing data are both DML jobs.

   **Why the other options are wrong:**
   - (b) Data Definition Language — defines the structure (CREATE, ALTER, DROP); it does not fetch data.
   - (c) Data Control Language — controls permissions (GRANT, REVOKE); it does not fetch data.
   - (d) All of the above — wrong, because DDL and DCL are not used to request data.

   **Remember for the exam:**
   - When SQL is written inside a host language (C, COBOL, Java), it is called **embedded SQL**; the program is the **host program**.
   - APIs such as **ODBC** and **JDBC** let programs send SQL to a DBMS.
   - The DML part used only for retrieval is called the **query language**.

   </blockquote>
   </details>

30. **DBMS can be considered as a collection of _____ enabling create/maintain database** *[nipu bhai mcq clouditorg exam]*  
   (a) Translators  
   (b) Programs  
   (c) Keys  
   (d) Language activity

   answer: b — Programs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Programs.** A DBMS is a collection of interrelated **programs** (software) that let users create, maintain and use a database.

   The standard textbook definition: *a database management system is a collection of interrelated data and a set of programs to access those data.* These programs include the query processor, the storage manager, the transaction manager, the buffer manager and utilities for backup and loading. Together they let users define the database (DDL), put data in it, query and change it (DML), and keep it safe.

   **Why the other options are wrong:**
   - (a) Translators — compilers and interpreters translate code; a DBMS contains a query compiler, but it is much more than translators.
   - (c) Keys — keys (primary key, foreign key) are parts of the table design, not what the DBMS is made of.
   - (d) Language activity — not a meaningful term here.

   **Remember for the exam:**
   - Database = collection of related data.
   - DBMS = collection of programs to manage the database.
   - Database system = database + DBMS (+ applications).
   - Main DBMS components: query processor (DDL interpreter, DML compiler, query evaluation engine) and storage manager (authorization and integrity manager, transaction manager, file manager, buffer manager).
   - Examples of DBMS: Oracle, MySQL, PostgreSQL, SQL Server, IBM DB2, MS Access.

   </blockquote>
   </details>

31. **Collection of information stored in DB at a specific time is** *[nipu bhai mcq clouditorg exam]*  
   (a) Independence  
   (b) Instance of database  
   (c) Schema  
   (d) Data domain

   answer: b — Instance of database  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Instance of database.** The data stored in a database at one particular moment is called an *instance* (also called a *database state* or *snapshot*).

   A database has two sides. The **schema** is the design: table names, column names, data types and constraints. It is planned once and changes rarely. The **instance** is the actual data sitting in those tables right now. Every INSERT, UPDATE or DELETE creates a new instance, but the schema stays the same. A simple way to remember it: the schema is like the empty form, and the instance is the form filled in with today's values.

   **Why the other options are wrong:**
   - (a) Independence (data independence) is the ability to change one level of the schema without changing the next level up. It is not a collection of data.
   - (c) Schema is the overall design of the database, not the data stored at a given time.
   - (d) Data domain is the set of allowed values for one attribute (for example, age between 0 and 150).

   **Remember for the exam:**

   | Term | Meaning | Changes often? |
   |---|---|---|
   | Schema (intension) | Logical design / structure of the database | Rarely |
   | Instance (extension, state) | Data in the database at one moment | Very often |
   | Domain | Set of allowed values of an attribute | Rarely |
   | Metadata | "Data about data", kept in the data dictionary | With the schema |

   - Schema = **intension**, instance = **extension**.
   - A schema is defined with DDL; an instance is changed with DML.

   </blockquote>
   </details>

32. **Data independence refers to** *[nipu bhai mcq clouditorg exam]*  
   (a) Data defined separately from programs  
   (b) Program independence from logical attributes  
   (c) Program independence from physical attributes  
   (d) Both B and C

   answer: d — Both B and C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both B and C.** Data independence means application programs do not depend on how the data is logically arranged (logical data independence) or on how it is physically stored (physical data independence).

   Data independence is the ability to change the schema at one level of the database without having to change the schema at the next higher level, and so without rewriting the programs that use the data. It comes from the three-schema (ANSI/SPARC) architecture, where *mappings* connect the levels and absorb the change.

   - **Physical data independence:** you can change the internal (storage) level — new indexes, a different file organization, moving data to a new disk — without touching the conceptual schema or the programs. Programs are independent of the *physical attributes* of data. This is option (c).
   - **Logical data independence:** you can change the conceptual schema — add a new column or a new table — without changing the external views or the programs that use them. Programs are independent of the *logical attributes* of data. This is option (b).

   ![Three-schema architecture showing logical data independence between the view and logical levels, and physical data independence between the logical and physical levels](images/database-three-schema-data-independence-mappings.webp)
   *Figure: Where logical and physical data independence sit in the three-schema architecture. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) "Data defined separately from programs" describes a benefit of a DBMS in general, but it is not the full definition of data independence.
   - (b) and (c) alone are each only half of the idea.

   **Remember for the exam:**
   - Physical data independence is **easier** to achieve; logical data independence is **harder**.
   - Physical independence lies between the conceptual and internal levels; logical independence lies between the external and conceptual levels.
   - A file-processing system has almost no data independence, so a change in file format forces a change in the programs.

   </blockquote>
   </details>

33. **Total view of database content is** *[nipu bhai mcq clouditorg exam]*  
   (a) Conceptual view  
   (b) Physical view  
   (c) Internal view  
   (d) External view

   answer: a — Conceptual view  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Conceptual view.** The conceptual view (conceptual level) shows the whole logical content of the database — all entities, attributes, relationships and constraints — for the entire organization.

   In the three-level (ANSI/SPARC) architecture, each level gives a different view of the same data. The **conceptual view** is the "total" or "community" view. It says *what* data is stored and how the pieces relate, but hides *how* it is stored on disk. The database administrator (DBA) designs it. There is only one conceptual view per database.

   **Why the other options are wrong:**
   - (b) Physical view and (c) Internal view are the same lowest level. They describe how data is stored: files, blocks, indexes, record layout. They do not give the logical total picture.
   - (d) External view is a user's or application's own part of the database. Each user sees only the portion they need, not the total content.

   **Remember for the exam:**

   | Level | Also called | Describes | How many per database |
   |---|---|---|---|
   | External | View level, user view | Part of the database seen by one user group | Many |
   | Conceptual | Logical level, community view | Whole database: entities, relationships, constraints | One |
   | Internal | Physical level, storage view | How data is stored: files, indexes, blocks | One |

   - External ↔ conceptual mapping gives **logical** data independence.
   - Conceptual ↔ internal mapping gives **physical** data independence.

   </blockquote>
   </details>

34. **Which file organization requires overflow blocks?** *[nipu bhai mcq 363]*  
   (a) Heap  
   (b) Sequential  
   (c) Hash  
   (d) Indexed

   answer: b — Sequential  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Sequential.** In a sequential file, records are kept sorted by a search key. When a new record arrives and there is no free space at its correct sorted position, it is put into an **overflow block** and linked in with a pointer.

   A sequential file stores records one after another in the order of a *search key* (for example, roll number). To keep this order, insertion follows these steps (as described in Silberschatz, *Database System Concepts*):

   - Step 1: Find the place where the new record should go in key order.
   - Step 2: If that block has free space, insert the record there.
   - Step 3: If there is no free space, put the record in an **overflow block** and update the pointer chain so the logical order is still correct.

   Over time, many overflow blocks make reading slow, because the records are no longer physically in order. So the file must be **reorganized** from time to time.

   **Why the other options are wrong:**
   - (a) Heap: records are not kept in any order, so a new record simply goes into any block with space. No overflow block is needed.
   - (c) Hash: a hash file deals with a full bucket using *overflow buckets* (bucket overflow / chaining). This is a related idea, but the textbook term "overflow blocks" for keeping order belongs to the sequential file.
   - (d) Indexed: an index file just points to records; the overflow area belongs to the data file it indexes.

   **Remember for the exam:**
   - Heap file → insert anywhere, fast insert, slow search.
   - Sequential (sorted) file → fast ordered reading, costly insert, needs overflow blocks and periodic reorganization.
   - Hash file → bucket address = h(key); full bucket → overflow bucket chain.
   - Indexed sequential (ISAM) → prime area + index + overflow area.

   </blockquote>
   </details>

35. **Choose the correct statements:** *[nipu bhai mcq 363]*  
   (a) For fixed length records unspanned organization is preferred.  
   (b) For variable length records unspanned organization is preferred.  
   (c) For fixed length records spanned organization is preferred.  
   (d) None of the above

   answer: a — For fixed length records unspanned organization is preferred.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) For fixed length records unspanned organization is preferred.** With fixed-length records, an unspanned layout keeps each record wholly inside one block, so every record starts at a known position and is easy to find.

   Records are stored inside disk *blocks*. There are two ways to place them:

   - **Unspanned organization:** a record is never split across two blocks. If the remaining space in a block is too small for the next record, that space is left empty.
   - **Spanned organization:** a record may start in one block and continue in the next. A pointer at the end of the first block tells where the rest of the record is.

   For **fixed-length records** (every record has the same size, and the block is bigger than one record), unspanned is the natural choice. The number of records per block (the *blocking factor*) is simply $bfr = \lfloor B / R \rfloor$, where B is the block size and R is the record size. Record *i* starts at a fixed offset, so reading it is simple and fast. Only a little space is wasted at the end of each block.

   **Why the other options are wrong:**
   - (b) For variable-length records, a spanned layout is usually preferred, because it avoids wasting large unused gaps at the end of blocks.
   - (c) Spanned is not needed for fixed-length records smaller than a block; it only adds pointer overhead.
   - (d) Statement (a) is correct, so "None of the above" is wrong.

   **Remember for the exam:**
   - Record larger than a block → **spanned** is compulsory.
   - Fixed-length, record smaller than block → **unspanned** (simple, fixed offsets).
   - Variable-length → spanned is preferred to cut wasted space.
   - Blocking factor (unspanned) = $\lfloor B/R \rfloor$; unused space per block = $B - bfr \times R$.

   </blockquote>
   </details>

36. **Which of the following is not a file operation?** *[nipu bhai mcq 363]*  
   (a) Find Next  
   (b) Find  
   (c) Reset  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** Find, Find Next and Reset are all standard operations on a file, as listed in Elmasri and Navathe's *Fundamentals of Database Systems*. So there is no option that is "not a file operation".

   A program works on a file through a small set of operations. Most of them work on one record at a time, using a *file pointer* that marks the *current record*:

   - **Open** – prepares the file for use, loads its header and sets the pointer to the start.
   - **Reset** – moves the pointer of an already open file back to the **beginning** of the file.
   - **Find (Locate)** – searches for the first record that matches a condition and makes it the current record.
   - **FindNext** – searches for the **next** record that matches the same condition.
   - **Read (Get)** – copies the current record into a program variable.
   - **Insert, Delete, Modify** – add a new record, remove the current record, change field values of the current record.
   - **Close** – finishes using the file and releases its buffers.

   **Why the other options are wrong:**
   - (a) Find Next is a real file operation (FindNext).
   - (b) Find is a real file operation (also called Locate).
   - (c) Reset is a real file operation too; the book key that marks it as "not a file operation" is wrong.

   **Remember for the exam:**
   - **Record-at-a-time** operations: Reset, Find, FindNext, Read, Insert, Delete, Modify.
   - **Set-at-a-time** operations: FindAll (all matching records), FindOrdered (all records in order), Find n, Reorganize.
   - **Scan** = Find + FindNext + Read combined: returns the first record after Open/Reset, otherwise the next one.
   - Open and Close work on the whole file, not on a record.

   </blockquote>
   </details>

37. **Index sequential file is made of all of these except** *[nipu bhai mcq 363]*  
   (a) Primary data storage area  
   (b) Overflow area  
   (c) Hierarchy of indices  
   (d) Address of prime data track

   answer: d — Address of prime data track  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Address of prime data track.** An indexed sequential file has three main parts: the prime (primary) data area, the overflow area and a hierarchy of indices. The address of a prime data track is just a value stored *inside* an index entry, not a separate part of the file.

   An **indexed sequential file** (ISAM, Indexed Sequential Access Method) keeps records sorted by key, like a sequential file, but also builds an index so a record can be reached directly. It is made of:

   - **Prime (primary) data area** – where records are first loaded, in key order.
   - **Overflow area** – where new records go when their place in the prime area is full. They are linked with pointers.
   - **Hierarchy of indices** – usually a master index, a cylinder index and a track index. A search goes from the top index down to the right track.

   Each track-index entry holds the highest key on a track and the address of that track. So the "address of the prime data track" is data kept within the index hierarchy, not a fourth component.

   **Why the other options are wrong:**
   - (a) Primary data storage area is a real part of the file.
   - (b) Overflow area is a real part of the file.
   - (c) Hierarchy of indices is a real part of the file.

   **Remember for the exam:**
   - ISAM supports both **sequential** access (in key order) and **direct/random** access (through the index).
   - ISAM index is **static**: many inserts fill the overflow area, slow down search, and force reorganization.
   - A **B+ tree** index is the dynamic replacement for ISAM; it rebalances itself on insert/delete.
   - ISAM index levels: master index → cylinder index → track index → data.

   </blockquote>
   </details>

38. **In Sequential File Organization using the Pile File Method, how are new records inserted?** *[nipu bhai mcq 375]*  
   (a) In sorted order based on primary key  
   (b) At the beginning of the file  
   (c) At any available memory block  
   (d) At the end of the file

   answer: d — At the end of the file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) At the end of the file.** In the pile file method, records are stored one after another in the order they arrive, so every new record is simply appended at the end of the file.

   **Sequential file organization** stores records one after the other. GeeksforGeeks describes two ways to do this:

   - **Pile file method:** no sorting at all. Records are kept in arrival order. A new record (say R2) just goes after the last record (R4), even if its key is smaller.
   - **Sorted file method:** records are kept in sorted order of a key. A new record is first placed at the end, and then the file is sorted again so the record moves to its correct place.

   ![Pile file method: records R1, R3, ... R5, R4 in a row, and the new record R2 is placed after R4 at the end of the file](images/database-pile-file-new-record-at-end.webp)
   *Figure: Inserting a new record in the pile file method. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Sorted order by primary key is the *sorted file method*, not the pile method.
   - (b) Records are never pushed to the beginning; that would need shifting every record.
   - (c) "Any available block" describes the *heap* file organization, where the DBMS picks a block.

   **Remember for the exam:**

   | Method | Where does a new record go? | Search |
   |---|---|---|
   | Pile (sequential) | At the end, arrival order | Linear scan |
   | Sorted (sequential) | End, then re-sorted into key order | Binary search possible |
   | Heap | Any free block chosen by DBMS | Linear scan |
   | Hash | Bucket given by hash(key) | Direct (one access) |

   - Sequential files suit **magnetic tape** and batch jobs that read every record (for example, payroll).

   </blockquote>
   </details>

39. **In Heap File Organization, where is a new record inserted if the last block is full?** *[nipu bhai mcq 376]*  
   (a) In a block determined by hashing  
   (b) It’s discarded  
   (c) In any available block chosen by DBMS  
   (d) Always in block 0

   answer: c — In any available block chosen by DBMS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) In any available block chosen by DBMS.** In a heap file there is no ordering, so if the last data block is full, the DBMS simply stores the new record in some other block that has free space. It does not have to be the next block.

   **Heap file organization** is the simplest way to store records. Records are placed in data blocks with **no sorting and no key-based placement**. Normally a new record goes to the end of the file. If that last block is full, the DBMS finds any block with free space and puts the record there. Managing where records go is entirely the DBMS's job.

   ![Heap file: records R1, R5, R6, R4, R5 point to scattered data blocks, and the new record R2 is placed in a block chosen by the DBMS](images/database-heap-file-new-record-any-block.webp)
   *Figure: A new record in a heap file goes to any data block the DBMS selects. Source: GeeksforGeeks.*

   Because records are in no order, searching, updating or deleting a record needs a scan from the start of the file. This is fine for small tables but slow for big ones.

   **Why the other options are wrong:**
   - (a) Choosing a block by a hash function is *hash* file organization, not heap.
   - (b) The record is never thrown away; the DBMS always finds space.
   - (d) There is no rule that a record must go to block 0.

   **Remember for the exam:**
   - Heap file = **unordered file**; insertion is very fast (O(1)).
   - Search in a heap file = linear scan, average about half the blocks (b/2), worst case all b blocks.
   - Good for **bulk loading** data and for small tables.
   - Deleting leaves empty gaps, so a heap file needs periodic reorganization.

   </blockquote>
   </details>

40. **The physical locations of a record is determined by a mathematical formula that transforms file key into a record location in a-** *[nipu bhai mcq 376]*  
   (a) Heap file  
   (b) Hashed file  
   (c) Both A and B  
   (d) None

   answer: b — Hashed file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Hashed file.** In a hashed (hash) file, a mathematical formula called a *hash function* takes the record's key and turns it directly into the address of the block (bucket) where the record is stored.

   In **hash file organization**, each record has a *hash key* (usually the primary key). The hash function h(key) calculates a **bucket address**, and the record is stored in that bucket. To find a record later, the DBMS applies the same function to the key and goes straight to that bucket — no scan and no index lookup. A simple example is h(key) = key mod number_of_buckets.

   ![Hash file organization: data records with keys 98, 106, 104 and 102 are mapped by a hash function to data bucket addresses 1 to 4](images/database-hash-file-organization-buckets.webp)
   *Figure: A hash function maps each record key to a data bucket address. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Heap file places records wherever there is free space, with no formula on the key.
   - (c) "Both" is wrong because a heap file uses no such formula.
   - (d) "None" is wrong because the hashed file does exactly this.

   **Remember for the exam:**
   - Hash file = **direct (random) access** file; best for equality search such as `WHERE id = 101`.
   - Bad for **range queries** (`BETWEEN`), because nearby keys are scattered.
   - **Collision** = two keys map to the same bucket; handled by overflow chaining or open addressing.
   - **Static hashing**: fixed number of buckets. **Dynamic hashing** (extendible, linear hashing): buckets grow and shrink with the data.

   </blockquote>
   </details>

41. **What is a cluster key in clustered file organization?** *[nipu bhai mcq 376]*  
   (a) A temporary table name  
   (b) A foreign key from a secondary table only  
   (c) A shared field like foreign key used to group related records  
   (d) A unique index assigned randomly

   answer: c — A shared field like foreign key used to group related records  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A shared field like foreign key used to group related records.** In a cluster file, records from two or more related tables are stored together, and the column they share (for example DEP_ID) is the *cluster key* that groups them.

   **Cluster file organization** is used when two tables are often joined on the same condition. Instead of keeping EMPLOYEE and DEPARTMENT in separate files, the DBMS stores each department's row next to the rows of the employees who work in it. The common column on which the tables are joined — here DEP_ID, which is a primary key in DEPARTMENT and a foreign key in EMPLOYEE — is called the **cluster key**. Because related rows sit in the same block, a join needs fewer disk reads.

   ![Cluster file: DEPARTMENT and EMPLOYEE rows stored together, grouped by DEP_ID, which is marked as the cluster key](images/database-cluster-file-cluster-key.webp)
   *Figure: DEPARTMENT and EMPLOYEE stored as one cluster, grouped by the cluster key DEP_ID. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A cluster key is a column, not a temporary table name.
   - (b) It is a field common to the tables; it is not "only" a foreign key of a secondary table.
   - (d) It is not unique and not assigned randomly; many employee rows share one DEP_ID value.

   **Remember for the exam:**
   - **Indexed cluster**: records grouped by the cluster key value.
   - **Hash cluster**: a hash function is applied to the cluster key to pick the block.
   - Good for frequent **joins** on the same column and for 1:M relationships.
   - Bad when the cluster key changes often or when the tables are mostly used separately.

   </blockquote>
   </details>

42. **Each data file has a _____ describing how data is stored** *[nipu bhai mcq clouditorg exam]*  
   (a) File structure  
   (b) Records  
   (c) Fields  
   (d) Database

   answer: a — File structure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) File structure.** Every data file has a file structure: a fixed description of how its data is arranged — which fields each record has, their order, their size and their type.

   The **file structure** (also called the record format or file layout) is what lets a program read a file correctly. It tells the program, for example, that each record is 60 bytes: the first 10 bytes are the student ID, the next 40 bytes are the name, and the last 10 bytes are the date of birth. Without it, the stored bytes would have no meaning. In a DBMS, this description is kept as metadata in the data dictionary.

   **Why the other options are wrong:**
   - (b) Records are the rows stored *in* the file, not the description of how they are stored.
   - (c) Fields are single data items inside a record; they are part of the structure, not the description itself.
   - (d) A database is a collection of related files/tables, not something inside one file.

   **Remember for the exam:**
   - Data hierarchy (smallest to largest): **bit → byte (character) → field → record → file → database**.
   - Field = one attribute (column); record = one row; file = a collection of related records.
   - **Fixed-length** records make the file structure simple; **variable-length** records need separators or length prefixes.

   </blockquote>
   </details>

43. **A file is basically a collection of related _____** *[nipu bhai mcq clouditorg exam]*  
   (a) Rows and Columns  
   (b) Fields  
   (c) Database  
   (d) Records

   answer: d — Records  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Records.** A file is a collection of related records, such as all student records of a university.

   In the traditional data hierarchy, small units build bigger units. Characters make up **fields** (one data item, like "Name"). Related fields make up a **record** (all the data about one student). Related records make up a **file** (data about all students). Related files make up a **database**.

   **Why the other options are wrong:**
   - (a) "Rows and Columns" is the table view in a relational database; a file is described in terms of records.
   - (b) Fields are grouped into records first, not directly into files.
   - (c) A database is a collection of files, so it is a level above a file.

   **Remember for the exam:**

   | Level | Example |
   |---|---|
   | Field | Roll = 101 |
   | Record | (101, Rahim, CSE) |
   | File / Table | All student records |
   | Database | Student + Course + Result files |

   - In relational terms: field = attribute (column), record = tuple (row), file = relation (table).

   </blockquote>
   </details>

44. **ODBC stands for** *[nipu bhai mcq 737]*  
   (a) Object Database Connectivity.  
   (b) Oral Database Connectivity.  
   (c) Oracle Database Connectivity.  
   (d) Open Database Connectivity.

   answer: d — Open Database Connectivity.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Open Database Connectivity.** ODBC is a standard API (Application Programming Interface) created by Microsoft that lets one application talk to many different database systems through a driver.

   An application calls standard ODBC functions. An **ODBC driver** for the chosen DBMS (MySQL, Oracle, SQL Server, and so on) translates these calls into the commands that DBMS understands. So the same program can work with a different database just by changing the driver, without being rewritten.

   **Why the other options are wrong:**
   - (a) Object Database Connectivity, (b) Oral Database Connectivity and (c) Oracle Database Connectivity are not real expansions. ODBC is not tied to Oracle or to object databases.

   **Remember for the exam:**
   - **ODBC** = Open Database Connectivity (Microsoft, language-independent, mainly C/C++).
   - **JDBC** = Java Database Connectivity (the Java equivalent).
   - **OLE DB** and **ADO** are other Microsoft data-access technologies.
   - **DSN** = Data Source Name, the saved connection settings used by ODBC.

   </blockquote>
   </details>

45. **A logical schema** *[nipu bhai mcq 737]*  
   (a) is the entire database.  
   (b) is a standard way of organising information into accessible parts.  
   (c) describes how data is actually stored on disk.  
   (d) both (A) and (c)

   answer: a — is the entire database.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) is the entire database.** A logical schema is the complete logical design of the whole database — every table, column, key and relationship — so in this MCQ it is described as "the entire database". (Some answer sites pick (b); the usual key is (a).)

   A **schema** is the overall description of a database. It can be written at different levels:

   - **Logical schema** (conceptual level): describes *all* the data in the database in logical terms — tables, attributes, data types, primary and foreign keys and constraints. It is the full picture of the database, but it says nothing about files or disk blocks.
   - **Physical schema** (internal level): describes how this data is actually stored on the disk — files, indexes, block sizes, record placement.
   - **External schema / view** (view level): describes only the part of the database one user group sees.

   **Why the other options are wrong:**
   - (b) "A standard way of organising information into accessible parts" is a vague description of a data model in general, not the specific meaning of a logical schema.
   - (c) How data is actually stored on disk is the **physical** schema, not the logical schema.
   - (d) Because (c) is wrong, "both (A) and (C)" is also wrong.

   **Remember for the exam:**

   | Schema | Level | Describes |
   |---|---|---|
   | External / subschema | View | One user's part of the database |
   | Logical / conceptual | Logical | Whole database: tables, keys, relationships |
   | Physical / internal | Storage | Files, indexes, blocks on disk |

   - A database has many external schemas but only **one** logical and **one** physical schema.

   </blockquote>
   </details>

46. **Architecture of the database can be viewed as** *[nipu bhai mcq 737]*  
   (a) two levels.  
   (b) four levels.  
   (c) three levels.  
   (d) one level.

   answer: c — three levels.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) three levels.** The standard ANSI/SPARC architecture divides a database into three levels: external, conceptual and internal.

   The **three-schema architecture** separates what users see from how data is stored, so each part can change without breaking the others.

   - **External level (view level):** the part of the database that one user or application sees. There can be many external views.
   - **Conceptual level (logical level):** the whole database in logical terms — entities, attributes, relationships and constraints. There is only one.
   - **Internal level (physical level):** how the data is actually stored — files, records, indexes, access paths. There is only one.

   Between the levels there are *mappings*. These mappings are what give the database **data independence**.

   ![Three-level DBMS architecture: external level at the top, conceptual level in the middle, physical level at the bottom connected to the data store, with logical and physical data independence between them](images/database-three-schema-architecture-levels.jpg)
   *Figure: The three levels of DBMS architecture and where data independence lies. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Two levels: the standard model has three, not two. (Do not confuse it with 2-tier client–server architecture.)
   - (b) Four levels: no standard DBMS architecture has four schema levels.
   - (d) One level: a single level would give no data independence at all.

   **Remember for the exam:**
   - Proposed by **ANSI/SPARC** in 1975.
   - External ↔ conceptual mapping → **logical** data independence (harder).
   - Conceptual ↔ internal mapping → **physical** data independence (easier).
   - Do not mix up the three-*schema* architecture with **1-tier, 2-tier and 3-tier** application architectures.

   </blockquote>
   </details>

47. **Which one of the following statements is false?** *[nipu bhai mcq 739]*  
   (a) The data dictionary is normally maintained by the database administrator.  
   (b) Data elements in the database can be modified by changing the data dictionary.  
   (c) The data dictionary contains the name and description of each data element.  
   (d) A data dictionary is a tool used exclusively by the database administrator.

   answer: b — Data elements in the database can be modified by changing the data dictionary.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Data elements in the database can be modified by changing the data dictionary.** This statement is false. The data dictionary only holds *metadata* (data about data). Editing a description in the dictionary does not change the actual data values stored in the database.

   A **data dictionary** is a store of metadata. For each data element it records the name, description, data type, width, allowed values, owner and where it is used. It is mainly maintained by the **database administrator (DBA)**, and in many systems the DBMS keeps it up to date automatically (then it is called an *active* data dictionary). Users, designers and programmers read it to understand the database, while the DBA uses it to control and document the data.

   The stored values themselves are changed with **DML** statements such as UPDATE, and the structure is changed with **DDL** statements such as ALTER TABLE — not by rewriting dictionary entries.

   **Why the other options are wrong (they are true or are the accepted key):**
   - (a) The data dictionary is normally maintained by the DBA — true.
   - (c) It contains the name and description of each data element — true; this is its main job.
   - (d) "Used exclusively by the DBA" is an overstatement, since designers and programmers also read it, but the standard key for this question (for example on Careers360) marks (b) as the false one.

   **Remember for the exam:**
   - Data dictionary = **metadata repository**, also called the **system catalog** in an RDBMS.
   - **Active** dictionary: updated automatically by the DBMS. **Passive** dictionary: updated by hand, separate from the DBMS.
   - It stores table names, column names, data types, constraints, users, privileges and indexes.

   </blockquote>
   </details>

48. **It is better to use files than a DBMS when there are** *[nipu bhai mcq 739]*  
   (a) Stringent real-time requirements.  
   (b) Multiple users wish to access the data.  
   (c) Complex relationships among data.  
   (d) All of the above.

   answer: a — Stringent real-time requirements.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Stringent real-time requirements.** A DBMS adds overhead (security checks, concurrency control, recovery, integrity checks). When a program must respond within very strict time limits, this overhead can make it miss its deadline, so plain files may be the better choice.

   A DBMS is usually better than a file system, but it has a cost. Every request passes through extra software layers: the query processor, the lock manager, the logging and recovery manager, and the access-control checks. Elmasri and Navathe (*Fundamentals of Database Systems*, "When Not to Use a DBMS") say regular files may be preferable when:

   - the database and its applications are **simple, well defined and not expected to change**;
   - there are **stringent real-time requirements** that the DBMS overhead might not meet;
   - the system is an **embedded** device with little storage, where a full DBMS does not fit;
   - there is **no multiple-user access** to the data.

   **Why the other options are wrong:**
   - (b) Multiple users accessing the data is a reason **for** a DBMS, which provides concurrency control and security. The book's key here is wrong.
   - (c) Complex relationships among data are also handled much better by a DBMS (keys, joins, integrity constraints).
   - (d) Since (b) and (c) are wrong, "All of the above" is wrong.

   **Remember for the exam:**

   | Need | Better choice |
   |---|---|
   | Many concurrent users | DBMS |
   | Complex relationships, integrity | DBMS |
   | Backup and recovery | DBMS |
   | Hard real-time response, tiny embedded system | Plain files |
   | Simple single-user, unchanging data | Plain files |

   - Problems of the file system that a DBMS solves: **data redundancy, inconsistency, difficult access, isolation, integrity, atomicity, concurrent access and security problems**.

   </blockquote>
   </details>

49. **The property/properties of a database is/are:** *[nipu bhai mcq 738]*  
   (a) It is an integrated collection of logically related records.  
   (b) It consolidates separate files into a common pool of data records.  
   (c) Data stored in a database is independent of the application programs using it.  
   (d) All of the above.

   answer: d — All of the above.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A database is an integrated collection of logically related records, it pools data that used to sit in separate files, and its data is independent of the programs that use it. All three statements are properties of a database.

   - **(a) Integrated collection of logically related records:** a database is not a random pile of data. It holds data that belongs together, such as students, courses and results of one university, with the links between them.
   - **(b) Consolidates separate files into a common pool:** in a file system, each department kept its own files, often with the same data copied many times. A database brings them into one shared pool, which cuts **redundancy** and avoids **inconsistency**.
   - **(c) Data independent of application programs:** the data is described in the DBMS (schema and data dictionary), not inside each program. So the storage or structure can change without rewriting every program. This is **data independence**.

   Since every statement is true, the answer is "All of the above".

   **Remember for the exam:**
   - Key features of the database approach: **self-describing** (catalog holds metadata), **program–data independence**, **data abstraction**, **multiple views**, **sharing and concurrency**.
   - File system problems removed by a DBMS: redundancy, inconsistency, isolation, integrity problems, atomicity problems, concurrent-access anomalies, security problems.
   - Database = data; DBMS = the software that manages it; database system = database + DBMS + applications.

   </blockquote>
   </details>

50. **The external schema represents the physical storage structure of the database.** *[nipu bhai mcq 737]*  
   Which of the following is correct? [nipu bhai mcq 737]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 2 and 3 only.** The printed statement — "The external schema represents the physical storage structure of the database" — is **false**, so any option that includes it is wrong. In the original question it was statement 4, and statements 1 to 3 were true.

   Note: this entry lost its first three statements during transcription. From the source question, they were about a relation EMPLOYEE(Emp_ID, Name, Dept, Salary) with 500 tuples and 4 attributes:

   - **Statement 1 – the cardinality is 500: true.** *Cardinality* is the number of tuples (rows) in a relation.
   - **Statement 2 – the degree is 4: true.** *Degree* (or arity) is the number of attributes (columns).
   - **Statement 3 – the conceptual schema represents the overall logical structure of the database: true.**
   - **Statement 4 – the external schema represents the physical storage structure: false.** The external schema is a **user view** (a part of the database for one user group). Physical storage is described by the **internal** schema.

   So only 1, 2 and 3 are correct → option (b).

   **Why the other options are wrong:**
   - (a) 1 and 2 only misses true statement 3.
   - (c) and (d) include false statement 4.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Cardinality | Number of rows (tuples) |
   | Degree / arity | Number of columns (attributes) |
   | External schema | User view, many per database |
   | Conceptual schema | Whole logical structure, one |
   | Internal schema | Physical storage, one |

   </blockquote>
   </details>

51. **Data dictionary is** *[nipu bhai mcq 754]*  
   (a) Large collection of data mostly stored in a computer system  
   (b) The removal of noise errors and incorrect input from a database  
   (c) The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes the tables and foreign key relations hips.  
   (d) None of these

   answer: c — The systematic description of the syntactic structure of a specific database. It describes the structure of the attributes the tables and foreign key relations hips.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The systematic description of the syntactic structure of a specific database.** A data dictionary describes the structure of the database: its tables, attributes, data types and foreign-key relationships. In short, it is *metadata* — data about the data.

   A **data dictionary** (called the **system catalog** in a relational DBMS) stores facts such as:

   - names of all tables, views and indexes;
   - for each column: name, data type, size, default value and whether NULL is allowed;
   - primary keys, foreign keys and other constraints;
   - users, their privileges, and who owns each object.

   The DBMS reads the dictionary every time it runs a query, for example to check that a column exists and that the user may access it.

   **Why the other options are wrong:**
   - (a) A "large collection of data stored in a computer system" describes a database or a data warehouse, not a data dictionary.
   - (b) Removing noise, errors and incorrect input is **data cleaning** (data cleansing).
   - (d) Since (c) is correct, "None of these" is wrong.

   **Remember for the exam:**
   - Data dictionary = metadata = "data about data".
   - **Active** dictionary: maintained automatically by the DBMS. **Passive** dictionary: maintained separately by hand.
   - It is created and changed through **DDL** statements (CREATE, ALTER, DROP).
   - The DBA is its main keeper, but designers, programmers and the DBMS itself all use it.

   </blockquote>
   </details>

52. **The conceptual view represents only a particular user's portion of the database.** *[nipu bhai mcq 736]*  
   Which of the following statements are correct? [nipu bhai mcq 736]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 2 and 3 only.** The printed statement — "The conceptual view represents only a particular user's portion of the database" — is **false**. A single user's portion is the **external** view. In the original question this was statement 4, and statements 1 to 3 were true.

   Note: this entry lost its first three statements during transcription. From the source question about the three-schema architecture, they were:

   - **Statement 1 – the conceptual schema represents the complete logical structure of the database: true.** It is one "community view" of all the data.
   - **Statement 2 – external schemas provide user-specific views: true.** Each user group sees only the part it needs.
   - **Statement 3 – the internal schema deals with physical storage details: true.** Files, indexes and record layout belong here.
   - **Statement 4 – the conceptual view represents only one user's portion: false.** That is the job of the external schema.

   So only 1, 2 and 3 are correct → option (b).

   **Why the other options are wrong:**
   - (a) 1 and 2 only misses true statement 3.
   - (c) and (d) include false statement 4.

   **Remember for the exam:**
   - External level → **many** views, one per user group.
   - Conceptual level → **one** logical description of the whole database, designed by the DBA.
   - Internal level → **one** physical description of storage.
   - The three-schema architecture was proposed by **ANSI/SPARC**; its goal is to separate user applications from the physical database.

   </blockquote>
   </details>

53. **Which of the following is an Open Source DBMS?** *[nipu bhai mcq 744]*  
   (a) MySQL  
   (b) Microsoft SQL Server  
   (c) Microsoft Access  
   (d) Oracle

   answer: a — MySQL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) MySQL.** MySQL is an open-source relational DBMS. Its source code is freely available under the GNU GPL, and its Community Edition can be downloaded and used for free.

   *Open source* means anyone can read, change and share the program's source code. MySQL was first released in 1995 by the Swedish company MySQL AB. It was bought by Sun Microsystems in 2008, and Sun was bought by Oracle in 2010. Oracle sells commercial editions too, but the community version is still open source. It is the "M" in the popular **LAMP** stack (Linux, Apache, MySQL, PHP).

   **Why the other options are wrong:**
   - (b) Microsoft SQL Server is a commercial, proprietary DBMS (it has a free "Express" edition, but its code is closed).
   - (c) Microsoft Access is a proprietary desktop DBMS sold with Microsoft Office.
   - (d) Oracle Database is a commercial, proprietary DBMS.

   **Remember for the exam:**

   | Open source DBMS | Proprietary DBMS |
   |---|---|
   | MySQL, MariaDB | Oracle Database |
   | PostgreSQL | Microsoft SQL Server |
   | SQLite | Microsoft Access |
   | MongoDB (Community), Cassandra, Redis | IBM Db2, Sybase |

   - **MariaDB** is a community fork of MySQL created after Oracle bought it.

   </blockquote>
   </details>

54. **Which of the following is not a database model** *[nipu bhai mcq 737]*  
   (a) Network Database Model  
   (b) Relational Database Model  
   (c) Object Oriented Database Model  
   (d) None

   answer: d — None  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None.** The network model, the relational model and the object-oriented model are all real database models, so none of the given options is "not a database model".

   A **database model** (data model) is the way a DBMS organizes data and the links between data:

   - **Network model:** data is stored as records connected by links, forming a graph. A child record can have **many parents** (many-to-many). It was standardized by **CODASYL**.
   - **Relational model:** data is stored in **tables** (relations) of rows and columns, linked through keys. Proposed by **E. F. Codd** in 1970. Used by MySQL, Oracle and SQL Server.
   - **Object-oriented model:** data is stored as **objects** with attributes and methods, supporting classes, inheritance and encapsulation, as in OOP languages.

   Since all three are valid models, the answer is "None".

   **Remember for the exam:**

   | Model | Structure | Relationship support | Example |
   |---|---|---|---|
   | Hierarchical | Tree (parent–child) | One-to-many only | IBM IMS |
   | Network | Graph of records | Many-to-many | IDMS (CODASYL) |
   | Relational | Tables | Through keys | MySQL, Oracle |
   | Object-oriented | Objects and classes | References | db4o, ObjectDB |
   | Object-relational | Tables + object features | Both | PostgreSQL |

   - The **ER model** is a *conceptual* (design) model, drawn as diagrams before building the tables.

   </blockquote>
   </details>

55. **Complex relationships among data are generally easier to manage using a DBMS than a conventional file system.** *[nipu bhai mcq 736]*  
   Which of the following is correct? [nipu bhai mcq 736]

   (a) 1 and 2 only  
   (b) 2 and 3 only  
   (c) 1, 2 and 4 only  
   (d) 1, 2, 3 and 4

   answer: d — 1, 2, 3 and 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1, 2, 3 and 4.** The printed statement — "Complex relationships among data are generally easier to manage using a DBMS than a conventional file system" — is **true**. In the original question it was statement 4, and the other three statements were also true.

   Note: this entry lost its first three statements during transcription. From the source question comparing DBMSs with file systems, they were:

   - **Statement 1 – for simple, single-user applications, a file system may be sufficient: true.** A DBMS adds cost and overhead that a tiny, fixed application may not need.
   - **Statement 2 – a DBMS provides concurrency control and is designed for multiple users: true.** *Concurrency control* stops users who work at the same time from corrupting each other's changes.
   - **Statement 3 – a data dictionary stores metadata such as attribute names, data types, sizes and constraints: true.**
   - **Statement 4 – complex relationships are easier to manage with a DBMS: true.** Keys, joins and integrity constraints let a DBMS represent and enforce relationships.

   All four are correct → option (d).

   **Why the other options are wrong:**
   - (a), (b) and (c) each leave out at least one true statement.

   **Remember for the exam:**
   - Use a DBMS for: many users, shared data, complex relationships, integrity, security, backup and recovery.
   - Plain files may be enough for: simple single-user programs, small fixed data, strict real-time or embedded systems.
   - File-system problems: **redundancy, inconsistency, data isolation, integrity, atomicity, concurrent access, security**.

   </blockquote>
   </details>

## SQL Commands & Queries (54)

1. **The database language that allows you to access or maintain data in a database** *[nipu bhai mcq 346]*  
   (a) DCL  
   (b) DML  
   (c) DDL  
   (d) All of the Mentioned

   answer: b — DML  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) DML.** Data Manipulation Language is the part of SQL used to access and maintain the data inside the tables: reading it, adding to it, changing it and deleting it.

   SQL commands are grouped by what they do. **DML (Data Manipulation Language)** works on the *data* (rows), not on the structure. Its main commands are:

   - `SELECT` – read (retrieve) data;
   - `INSERT` – add new rows;
   - `UPDATE` – change existing rows;
   - `DELETE` – remove rows.

   Many textbooks (for example Korth) count SELECT as part of DML; some newer sources put it in a separate group called DQL.

   **Why the other options are wrong:**
   - (a) DCL (Data Control Language) controls **permissions** with GRANT and REVOKE; it does not read or change data.
   - (c) DDL (Data Definition Language) defines and changes the **structure** (CREATE, ALTER, DROP, TRUNCATE), not the stored values.
   - (d) "All of the mentioned" is wrong because only DML is used for accessing and maintaining data.

   **Remember for the exam:**

   | Group | Purpose | Commands |
   |---|---|---|
   | DDL | Define structure | CREATE, ALTER, DROP, TRUNCATE, RENAME |
   | DML | Work with data | SELECT, INSERT, UPDATE, DELETE, MERGE |
   | DCL | Permissions | GRANT, REVOKE |
   | TCL | Transactions | COMMIT, ROLLBACK, SAVEPOINT |

   - DML can be **procedural** (says *what* and *how*) or **non-procedural/declarative** (says only *what*; SQL is declarative).

   </blockquote>
   </details>

2. **A database language concerned with the definition of the whole database structure and schema is** *[nipu bhai mcq 346]*  
   (a) DCL  
   (b) DML  
   (c) DDL  
   (d) All of the Mentioned

   answer: c — DDL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DDL.** Data Definition Language is used to define and change the structure of the database — its schema — such as tables, columns, data types, keys and indexes.

   **DDL (Data Definition Language)** works on database *objects*, not on the rows inside them. With DDL you create a table, add a column, change a data type or remove a table. Every DDL command updates the **data dictionary**, because it changes the metadata that describes the database. In most DBMSs (such as Oracle and MySQL), a DDL command is **auto-committed**, so it cannot be rolled back.

   ![Tree of SQL command groups: DDL with CREATE, DROP, ALTER, TRUNCATE; DML with INSERT, UPDATE, DELETE; TCL with COMMIT, SAVEPOINT, ROLLBACK; DQL with SELECT; DCL with GRANT, REVOKE](images/database-sql-command-types.webp)
   *Figure: The main groups of SQL commands. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) DCL controls user permissions (GRANT, REVOKE), not the structure.
   - (b) DML changes the data inside tables (INSERT, UPDATE, DELETE), not the schema.
   - (d) "All of the mentioned" is wrong because only DDL defines the database structure.

   **Remember for the exam:**
   - DDL commands: **CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT**.
   - `DROP` removes the table and its structure; `TRUNCATE` removes all rows but keeps the structure (DDL, fast, no WHERE); `DELETE` removes chosen rows (DML, can use WHERE, can be rolled back).
   - The output of DDL is stored in the **data dictionary** (system catalog).

   </blockquote>
   </details>

3. **Which of the following is the original purpose of SQL?** *[nipu bhai mcq 346]*  
   (a) To define the data structures  
   (b) To specify the syntax and semantics of SQL data definition language  
   (c) To specify the syntax and semantics of SQL manipulation language  
   (d) All of the above.

   answer: d — All of the above.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** SQL was designed to do all three jobs: define the data structures, and give the syntax and meaning of both its data definition part (DDL) and its data manipulation part (DML).

   SQL (Structured Query Language) began at IBM in the early 1970s as **SEQUEL** (Structured English Query Language). It was built for IBM's **System R**, the first experimental relational DBMS, to define and work with data stored in relational tables. From the start, it combined two roles in one language:

   - **Defining structures** – creating relations, choosing attributes and their types (the DDL part).
   - **Manipulating data** – querying, inserting, deleting and updating rows (the DML part).

   The SQL standard specifies the exact syntax (how statements are written) and semantics (what they mean) of both parts, so that programs can be moved between DBMSs that follow the standard.

   **Why the other options are wrong:**
   - (a), (b) and (c) are each only one part of SQL's purpose, so choosing one alone is incomplete.

   **Remember for the exam:**
   - SQL was developed at **IBM** by **Donald Chamberlin and Raymond Boyce** (1974), based on **E. F. Codd's** relational model.
   - Standardized by **ANSI in 1986** and **ISO in 1987**.
   - SQL is a **declarative (non-procedural)** language: you say *what* you want, not *how* to get it.
   - SQL is **not case-sensitive** for keywords.

   </blockquote>
   </details>

4. **SQL can be used to:** *[nipu bhai mcq 347]*  
   (a) create database structures only.  
   (b) query database data only.  
   (c) modify database data only.  
   (d) All of the above can be done by SQL.

   answer: d — All of the above can be done by SQL.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above can be done by SQL.** SQL can create database structures (DDL), query data (SELECT) and modify data (INSERT, UPDATE, DELETE). It is a complete database language, not a single-purpose tool.

   One reason SQL became the standard language of relational databases is that it covers every common database task in one language:

   - **Create structures** – `CREATE TABLE`, `ALTER TABLE`, `CREATE INDEX`, `CREATE VIEW`.
   - **Query data** – `SELECT ... FROM ... WHERE ...`.
   - **Modify data** – `INSERT`, `UPDATE`, `DELETE`.
   - **Control access and transactions** – `GRANT`, `REVOKE`, `COMMIT`, `ROLLBACK`.

   ```sql
   CREATE TABLE student (roll INT PRIMARY KEY, name VARCHAR(40));
   INSERT INTO student VALUES (1, 'Rahim');
   SELECT name FROM student WHERE roll = 1;
   ```

   **Why the other options are wrong:**
   - (a), (b) and (c) each use the word "only", but SQL is not limited to any one of these jobs.

   **Remember for the exam:**
   - SQL sub-languages: **DDL, DML, DCL, TCL** (and sometimes **DQL** for SELECT).
   - SQL is **declarative**; procedural extensions add loops and variables: **PL/SQL** (Oracle), **T-SQL** (SQL Server).

   </blockquote>
   </details>

5. **Which of the following do you need to consider when you make a table in SQL?** *[nipu bhai mcq 347]*  
   (a) Data types  
   (b) Primary keys  
   (c) Default values  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** When you create a table, you must choose a data type for every column, decide the primary key, and decide which columns need default values.

   A `CREATE TABLE` statement is where the structure of a table is fixed, so these design choices are made here:

   - **Data types** – what kind of value each column holds (INT, VARCHAR(50), DATE, DECIMAL(10,2)). This controls storage size and which operations are allowed.
   - **Primary key** – the column (or set of columns) that uniquely identifies each row. It cannot be NULL and cannot repeat.
   - **Default values** – a value the DBMS fills in automatically when an INSERT leaves the column out.

   ```sql
   CREATE TABLE employee (
     emp_id    INT PRIMARY KEY,
     name      VARCHAR(50) NOT NULL,
     join_date DATE DEFAULT CURRENT_DATE,
     salary    DECIMAL(10,2) DEFAULT 0
   );
   ```

   **Why the other options are wrong:**
   - (a), (b) and (c) are each only one of the things to consider; all three matter.

   **Remember for the exam:**
   - Common column constraints: **NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT**.
   - PRIMARY KEY = UNIQUE + NOT NULL; a table has only **one** primary key (it may be composite).
   - A table can have many UNIQUE constraints, and UNIQUE columns may hold NULL.
   - `CHAR(n)` is fixed length; `VARCHAR(n)` is variable length.

   </blockquote>
   </details>

6. **Which operator performs pattern matching?** *[nipu bhai mcq 348]*  
   (a) BETWEEN operators  
   (b) LIKE operator  
   (c) EXISTS operator  
   (d) None of these

   answer: b — LIKE operator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) LIKE operator.** `LIKE` checks whether a text value matches a *pattern* (a template with wildcard characters), so it is SQL's pattern-matching operator.

   `LIKE` is used inside the `WHERE` clause. Instead of asking for one exact value, you describe the shape of the value. Two wildcards (special characters that stand for unknown characters) do the work:

   ```sql
   SELECT name FROM student WHERE name LIKE 'A%';   -- starts with A
   SELECT name FROM student WHERE name LIKE '_a%';  -- second letter is a
   ```

   **Why the other options are wrong**

   - **(a) BETWEEN** checks whether a value lies in a range, e.g. `salary BETWEEN 1000 AND 5000`. It does not match patterns.
   - **(c) EXISTS** checks whether a subquery returns at least one row. It returns TRUE or FALSE; it does not look at text patterns.
   - **(d) None of these** is wrong because LIKE is correct.

   **Remember for the exam**

   | Wildcard / form | Meaning | Example match |
   |---|---|---|
   | `%` | zero or more characters | `'Ra%'` → Ram, Rahim |
   | `_` | exactly one character | `'J_n'` → Jan, Jon |
   | `[abc]` (SQL Server) | any one character in the set | `'[CK]at'` → Cat, Kat |
   | `[^abc]` (SQL Server) | any one character not in the set | `'[^C]at'` → Bat |
   | `NOT LIKE` | rows that do *not* match | `NOT LIKE '%a%'` |

   - `IN` = match one of a list of exact values; `BETWEEN` = range (both ends included).
   - `LIKE '%text%'` = contains, `'text%'` = starts with, `'%text'` = ends with.

   </blockquote>
   </details>

7. **Which SQL function is used to count the number of rows in a SQL query?** *[nipu bhai mcq 348]*  
   (a) COUNT()  
   (b) NUMBER()  
   (c) SUM()  
   (d) COUNT(\*)

   answer: d — COUNT(\*)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) COUNT(\*).** `COUNT(*)` counts every row returned by the query, including rows that contain NULL values.

   `COUNT` is an *aggregate function*: it takes many rows and returns one number. The form you write inside the brackets changes what is counted:

   ```sql
   SELECT COUNT(*)      FROM employee;  -- all rows
   SELECT COUNT(salary) FROM employee;  -- rows where salary is NOT NULL
   SELECT COUNT(DISTINCT dept) FROM employee; -- different non-NULL depts
   ```

   So when the question asks for "the number of rows", `COUNT(*)` is the exact answer.

   **Why the other options are wrong**

   - **(a) COUNT()** with empty brackets is not valid SQL; `COUNT` needs `*` or a column/expression.
   - **(b) NUMBER()** is not an SQL aggregate function (in Oracle, NUMBER is a data type).
   - **(c) SUM()** adds up the values of a numeric column; it does not count rows.

   **Remember for the exam**

   | Function | Returns | NULL handling |
   |---|---|---|
   | `COUNT(*)` | number of rows | counts NULL rows too |
   | `COUNT(col)` | number of non-NULL values | ignores NULL |
   | `SUM(col)` | total (numeric only) | ignores NULL |
   | `AVG(col)` | average (numeric only) | ignores NULL |
   | `MAX(col)` / `MIN(col)` | largest / smallest | ignores NULL |

   - These five are the standard ISO aggregate functions.
   - Aggregate functions are often used with `GROUP BY`, and their results are filtered with `HAVING`.

   </blockquote>
   </details>

8. **Which of the following group functions ignore NULL values?** *[nipu bhai mcq 349]*  
   (a) MAX  
   (b) COUNT  
   (c) SUM  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** `MAX`, `SUM` and `COUNT(column)` all skip NULL values when they calculate.

   A *group function* (also called an aggregate function) works on a set of rows and returns one value. SQL treats NULL as "unknown", so group functions simply leave NULLs out. For example, if salaries are 100, NULL, 300:

   | Function | Result | Why |
   |---|---|---|
   | `MAX(salary)` | 300 | NULL is not compared |
   | `SUM(salary)` | 400 | NULL is not added |
   | `COUNT(salary)` | 2 | NULL is not counted |
   | `AVG(salary)` | 200 | 400 / 2, not 400 / 3 |

   **Why the other options are not enough**

   - **(a) MAX**, **(b) COUNT** and **(c) SUM** are each correct on their own, but the question asks which functions ignore NULL, and all three do. So (d) is the complete answer.

   **Remember for the exam**

   - The only exception is `COUNT(*)`: it counts rows, so NULL rows are included.
   - `AVG` ignores NULL, so it divides by the count of non-NULL values. To treat NULL as zero, write `AVG(COALESCE(salary, 0))` (or `NVL` in Oracle).
   - If every value in a column is NULL, `SUM`, `AVG`, `MAX`, `MIN` return NULL, but `COUNT(col)` returns 0.
   - `GROUP BY` puts all NULLs into one group.

   </blockquote>
   </details>

9. **________ removes all rows from a table without logging the individual row deletions.** *[nipu bhai mcq 349]*  
   (a) DELETE  
   (b) REMOVE  
   (c) DROP  
   (d) TRUNCATE

   answer: d — TRUNCATE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) TRUNCATE.** `TRUNCATE TABLE` removes all rows at once by releasing the table's data pages, so it does not write a log entry for each deleted row.

   `TRUNCATE` is a *DDL* (Data Definition Language) command. It keeps the table structure (columns, constraints) but empties it. Because it frees whole storage blocks instead of deleting rows one by one, it is very fast and uses little transaction log space. It also usually resets an identity/auto-increment counter.

   ![Tree diagram of SQL command categories: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT), DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *Figure: Types of SQL commands — TRUNCATE is DDL, DELETE is DML. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) DELETE** is DML. It removes rows one at a time (optionally with `WHERE`) and logs each deleted row, so it is slower.
   - **(b) REMOVE** is not an SQL command.
   - **(c) DROP** deletes the whole table — data *and* structure — not just its rows.

   **Remember for the exam**

   | Point | DELETE | TRUNCATE | DROP |
   |---|---|---|---|
   | Type | DML | DDL | DDL |
   | `WHERE` allowed? | Yes | No | No |
   | Removes | chosen rows | all rows | table itself |
   | Structure kept? | Yes | Yes | No |
   | Logging | each row | page deallocation only | minimal |
   | Speed | slowest | fast | fast |
   | Fires DELETE triggers? | Yes | No | No |

   - DELETE can be rolled back; whether TRUNCATE can be rolled back depends on the DBMS (Oracle auto-commits DDL; SQL Server allows rollback inside a transaction).

   </blockquote>
   </details>

10. **What operator tests column for the absence of data?** *[nipu bhai mcq 349]*  
   (a) EXISTS operator  
   (b) NOT operator  
   (c) IS NULL operator  
   (d) None of these

   answer: c — IS NULL operator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IS NULL operator.** `IS NULL` tests whether a column has no value (NULL), that is, data is absent.

   NULL means "missing or unknown". It is not a value like 0 or an empty string, so you cannot compare it with `=`. In SQL, `salary = NULL` gives UNKNOWN, never TRUE, so it returns no rows. That is why SQL has special operators:

   ```sql
   SELECT name FROM employee WHERE phone IS NULL;      -- no phone stored
   SELECT name FROM employee WHERE phone IS NOT NULL;  -- phone present
   ```

   **Why the other options are wrong**

   - **(a) EXISTS** checks whether a *subquery* returns any row. It does not test a column for a missing value.
   - **(b) NOT** only reverses a condition (TRUE ↔ FALSE). `NOT (phone = NULL)` is still UNKNOWN.
   - **(d) None of these** is wrong because IS NULL is the right operator.

   **Remember for the exam**

   - Test for NULL with `IS NULL` / `IS NOT NULL`, never `= NULL` or `<> NULL`.
   - Any comparison with NULL (`=, <>, <, >`) gives UNKNOWN (SQL's third truth value).
   - `WHERE` keeps only rows where the condition is TRUE, so UNKNOWN rows are dropped.
   - Replace NULL with a value: `COALESCE(col, 0)` (standard), `NVL` (Oracle), `ISNULL` (SQL Server), `IFNULL` (MySQL).
   - `NULL + 5` = NULL; any arithmetic with NULL gives NULL.

   </blockquote>
   </details>

11. **NULL is** *[nipu bhai mcq 349]*  
   (a) the same as 0 for integer  
   (b) the same as blank for character  
   (c) the same as 0 for integer and blank for character  
   (d) not a value

   answer: d — not a value  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) not a value.** NULL is a marker that means "the value is missing or unknown". It is not 0 and not a blank (empty string).

   Think of a student whose phone number we do not know. Storing 0 would claim the number is zero; storing '' would claim it is empty. NULL honestly says "we don't know". Because NULL is not a real value, SQL cannot compare it normally: `NULL = NULL` is not TRUE, it is UNKNOWN.

   **Why the other options are wrong**

   - **(a) same as 0 for integer** — wrong. `0` is a known number; `0 + 5 = 5`, but `NULL + 5 = NULL`.
   - **(b) same as blank for character** — wrong. `''` (empty string) is a known value of length 0. (Oracle is an odd exception that stores '' as NULL, but by the SQL standard they differ.)
   - **(c)** combines two wrong statements, so it is also wrong.

   **Remember for the exam**

   | Expression | Result |
   |---|---|
   | `NULL = NULL` | UNKNOWN |
   | `NULL + 10` | NULL |
   | `NULL AND FALSE` | FALSE |
   | `NULL AND TRUE` | UNKNOWN |
   | `NULL OR TRUE` | TRUE |
   | `NOT NULL`-condition (`NOT UNKNOWN`) | UNKNOWN |

   - Test with `IS NULL` / `IS NOT NULL`.
   - A primary key column can never be NULL (entity integrity rule).
   - Aggregate functions ignore NULL, except `COUNT(*)`.

   </blockquote>
   </details>

12. **In SQL, which command(s) is(are) used to change a table's storage characteristics?** *[nipu bhai mcq 349]*  
   (a) ALTER TABLE  
   (b) MODIFY TABLE  
   (c) CHANGE TABLE  
   (d) All of the above

   answer: a — ALTER TABLE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ALTER TABLE.** `ALTER TABLE` is the SQL command that changes an existing table — its columns, constraints and storage characteristics.

   *Storage characteristics* are physical settings of a table, such as its tablespace, storage engine or space parameters. In Oracle you change them with clauses like `ALTER TABLE emp MOVE TABLESPACE users;` or `ALTER TABLE emp PCTFREE 20;`; in MySQL with `ALTER TABLE emp ENGINE = InnoDB;`. The same command also changes the logical structure:

   ```sql
   ALTER TABLE emp ADD email VARCHAR(50);
   ALTER TABLE emp DROP COLUMN email;
   ALTER TABLE emp MODIFY salary NUMBER(10,2);  -- Oracle / MySQL
   ```

   **Why the other options are wrong**

   - **(b) MODIFY TABLE** is not an SQL command. `MODIFY` exists only as a clause *inside* `ALTER TABLE`.
   - **(c) CHANGE TABLE** is not an SQL command. MySQL's `CHANGE` is also just a clause of `ALTER TABLE` (to rename a column).
   - **(d) All of the above** is wrong because (b) and (c) do not exist.

   **Remember for the exam**

   - `ALTER TABLE` is DDL (Data Definition Language), like `CREATE`, `DROP`, `TRUNCATE`, `RENAME`.
   - Common clauses: `ADD`, `DROP COLUMN`, `MODIFY` (Oracle/MySQL), `ALTER COLUMN` (SQL Server/PostgreSQL), `RENAME TO`, `ADD CONSTRAINT`.
   - To change *data* inside rows, use `UPDATE` (DML), not `ALTER`.

   </blockquote>
   </details>

13. **Which of the SQL statements is correct?** *[nipu bhai mcq 350]*  
   (a) SELECT Username AND Password FROM Users  
   (b) SELECT Username, Password FROM Users  
   (c) SELECT Username, Password WHERE Username = 'user1'  
   (d) None of these

   answer: b — SELECT Username, Password FROM Users  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SELECT Username, Password FROM Users.** Column names in a SELECT list are separated by commas, and the query must say which table to read with `FROM`.

   The basic order of clauses in a SELECT statement is fixed:

   ```sql
   SELECT column1, column2      -- which columns
   FROM   table_name            -- which table
   WHERE  condition             -- which rows (optional)
   GROUP BY ... HAVING ...      -- groups (optional)
   ORDER BY ...;                -- sorting (optional)
   ```

   Option (b) follows this rule exactly.

   **Why the other options are wrong**

   - **(a)** uses `AND` between column names. `AND` is a logical operator for conditions (in `WHERE`), not a separator for columns.
   - **(c)** has no `FROM` clause, so SQL does not know which table holds `Username`.
   - **(d) None of these** is wrong because (b) is valid.

   **Remember for the exam**

   - Written order: `SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY`.
   - Logical execution order: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.
   - `SELECT *` returns all columns; `SELECT DISTINCT` removes duplicate rows.
   - `WHERE` uses `AND` (all conditions true), `OR` (any condition true), `IN` (match a list), `BETWEEN`, `LIKE`.

   </blockquote>
   </details>

14. **The SQL WHERE clause:** *[nipu bhai mcq 350]*  
   (a) limits the row data are returned.  
   (b) limits the column data that are returned.  
   (c) Both A and B are correct.  
   (d) Neither A nor B are correct.

   answer: a — limits the row data are returned.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) limits the row data that are returned.** `WHERE` is a row filter: it keeps only the rows for which its condition is TRUE.

   A table is a grid of rows and columns. In a SELECT statement, two different parts control the two directions:

   - The **SELECT list** chooses the *columns* (vertical cut). In relational algebra this is *projection* (π).
   - The **WHERE clause** chooses the *rows* (horizontal cut). In relational algebra this is *selection* (σ).

   ```sql
   SELECT name, salary        -- columns
   FROM   employee
   WHERE  dept = 'IT';        -- rows
   ```

   **Why the other options are wrong**

   - **(b)** Limiting columns is the job of the SELECT list, not WHERE.
   - **(c)** WHERE does only one of the two jobs, so "both" is wrong.
   - **(d)** WHERE clearly limits rows, so "neither" is wrong.

   **Remember for the exam**

   | Clause | Filters | Can use aggregate (SUM, COUNT)? |
   |---|---|---|
   | `WHERE` | individual rows, before grouping | No |
   | `HAVING` | groups, after `GROUP BY` | Yes |
   | SELECT list | columns | Yes |

   - WHERE works with SELECT, UPDATE and DELETE; HAVING works only with SELECT.
   - Relational algebra: σ (sigma) = select rows, π (pi) = project columns.

   </blockquote>
   </details>

15. **The HAVING clause does which of the following?** *[nipu bhai mcq 350]*  
   (a) Acts EXACTLY like a WHERE clause.  
   (b) Acts like a WHERE clause but is used for columns rather than groups.  
   (c) Acts like a WHERE clause but is used for groups rather than rows.  
   (d) Acts like a WHERE clause but is used for rows rather than columns.

   answer: c — Acts like a WHERE clause but is used for groups rather than rows.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Acts like a WHERE clause but is used for groups rather than rows.** `HAVING` filters the groups formed by `GROUP BY`, while `WHERE` filters single rows.

   SQL first picks rows with `WHERE`, then puts them into groups with `GROUP BY`, then keeps or drops whole groups with `HAVING`. Because HAVING runs after grouping, it can use aggregate functions such as `COUNT` or `AVG`, which WHERE cannot.

   ```sql
   SELECT dept, AVG(salary)
   FROM   employee
   WHERE  status = 'active'        -- filter rows
   GROUP BY dept
   HAVING AVG(salary) > 50000;     -- filter groups
   ```

   **Why the other options are wrong**

   - **(a)** HAVING is not exactly like WHERE; it works at a different stage and allows aggregates.
   - **(b)** HAVING is for groups, not columns. Columns are chosen by the SELECT list.
   - **(d)** It is WHERE, not HAVING, that works on individual rows.

   **Remember for the exam**

   | Point | WHERE | HAVING |
   |---|---|---|
   | Filters | rows | groups |
   | When | before `GROUP BY` | after `GROUP BY` |
   | Aggregate functions | not allowed | allowed |
   | Works in | SELECT, UPDATE, DELETE | SELECT only |

   - Execution order: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.
   - `WHERE COUNT(*) > 5` is an error; write `HAVING COUNT(*) > 5`.

   </blockquote>
   </details>

16. **What does the SQL function "LENGTH()" do?** *[nipu bhai mcq 352]*  
   (a) Adds two numbers together  
   (b) Concatenates two or more strings  
   (c) Converts a string to lowercase  
   (d) Returns the length of a string

   answer: d — Returns the length of a string  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Returns the length of a string.** `LENGTH(str)` returns how many characters are in the string.

   ```sql
   SELECT LENGTH('Dhaka');   -- 5
   ```

   **Why the other options are wrong**

   - **(a)** Adding numbers uses the `+` operator.
   - **(b)** Joining strings uses `CONCAT()` or `||` (Oracle, PostgreSQL).
   - **(c)** Converting to lowercase uses `LOWER()`.

   **Remember for the exam**

   | Function | Purpose |
   |---|---|
   | `LENGTH()` (`LEN()` in SQL Server) | number of characters |
   | `UPPER()` / `LOWER()` | change case |
   | `CONCAT()` / `||` | join strings |
   | `SUBSTR()` / `SUBSTRING()` | part of a string |
   | `INSTR()` | position of a substring |
   | `TRIM()`, `LTRIM()`, `RTRIM()` | remove spaces |
   | `REPLACE()` | replace text |

   - In MySQL, `LENGTH()` counts bytes and `CHAR_LENGTH()` counts characters; they differ for multi-byte text such as Bangla.

   </blockquote>
   </details>

17. **Which SQL keyword is used to retrieve only unique values?** *[nipu bhai mcq 353]*  
   (a) DISTINCTIVE  
   (b) UNIQUE  
   (c) DISTINCT  
   (d) DIFFERENT

   answer: c — DISTINCT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DISTINCT.** `SELECT DISTINCT` removes duplicate rows from the result, so each different value appears only once.

   ```sql
   SELECT DISTINCT city FROM customer;
   ```

   If five customers live in Dhaka, "Dhaka" appears once.

   **Why the other options are wrong**

   - **(a) DISTINCTIVE** and **(d) DIFFERENT** are not SQL keywords.
   - **(b) UNIQUE** is a *constraint* used when creating a table (`email VARCHAR(50) UNIQUE`) to stop duplicate values being stored. It is not used in a SELECT to filter results. (Old Oracle accepts `SELECT UNIQUE` as a synonym, but the standard keyword is DISTINCT.)

   **Remember for the exam**

   - SQL keeps duplicates by default (`SELECT` = `SELECT ALL`); relational algebra removes them automatically.
   - `DISTINCT` applies to the whole row: `SELECT DISTINCT city, country` removes rows where *both* match.
   - `COUNT(DISTINCT city)` counts different non-NULL cities.
   - `UNION` removes duplicates; `UNION ALL` keeps them.
   - DISTINCT treats all NULLs as one value.

   </blockquote>
   </details>

18. **A command that lets you change one or more fields in a record is** *[nipu bhai mcq 353]*  
   (a) Insert  
   (b) Modify  
   (c) Look-up  
   (d) All of the above

   answer: b — Modify  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Modify.** A *modify* (edit/update) command changes the values of one or more fields in a record that already exists.

   In database terms, a *record* is one row and a *field* is one column value inside that row. Basic record operations are: add a new record, look up an existing one, modify its fields, and delete it. In SQL the modify operation is written with `UPDATE`:

   ```sql
   UPDATE student
   SET    phone = '01700000000', city = 'Khulna'   -- two fields changed
   WHERE  roll = 15;
   ```

   **Why the other options are wrong**

   - **(a) Insert** adds a brand-new record; it does not change an existing one.
   - **(c) Look-up** only searches for and shows a record; nothing is changed.
   - **(d) All of the above** is wrong because Insert and Look-up do not change fields.

   **Remember for the exam**

   | Operation | SQL command | Type |
   |---|---|---|
   | Add record | `INSERT` | DML |
   | Change fields of a record | `UPDATE` | DML |
   | Remove record | `DELETE` | DML |
   | Read/look up | `SELECT` | DQL/DML |
   | Change a column's data type | `ALTER TABLE ... MODIFY` | DDL |

   - Do not confuse `UPDATE` (changes data in rows) with `ALTER TABLE ... MODIFY` (changes a column's definition).

   </blockquote>
   </details>

19. **SELECT SUBSTR('123456789', INSTR('abcabcabc', 'b'), 4) FROM DUAL;** *[nipu bhai mcq 353]*  
   (a) 6789  
   (b) 2345  
   (c) 1234  
   (d) 456789

   answer: b — 2345  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2345.** `INSTR('abcabcabc','b')` returns 2, so the query becomes `SUBSTR('123456789', 2, 4)`, which takes 4 characters starting at position 2.

   Two Oracle string functions are used here:

   - `INSTR(str, pattern)` — returns the *position* where `pattern` first appears in `str` (positions start at 1; 0 if not found).
   - `SUBSTR(str, start, len)` — returns `len` characters of `str`, starting at position `start`.

   **Step-by-step trace**

   Step 1: In `'abcabcabc'`, position 1 is `a`, position 2 is `b`. So `INSTR(...) = 2`.

   Step 2: `SUBSTR('123456789', 2, 4)`:

   | Position | 1 | 2 | 3 | 4 | 5 | 6 | ... |
   |---|---|---|---|---|---|---|---|
   | Char | 1 | **2** | **3** | **4** | **5** | 6 | ... |

   Start at position 2 and take 4 characters → `'2345'`.

   `DUAL` is Oracle's one-row dummy table used when you just want to compute an expression.

   **Why the other options are wrong**

   - **(a) 6789** would need a start of 6.
   - **(c) 1234** would need a start of 1.
   - **(d) 456789** would need start 4 and length 6.

   **Remember for the exam**

   - `INSTR` returns a position (a number); `SUBSTR` returns text.
   - `SUBSTR('HELLO', 2)` with no length → `'ELLO'` (to the end).
   - A negative start counts from the end: `SUBSTR('HELLO', -3, 2)` → `'LL'`.
   - `INSTR('abcabc','b',1,2)` → 5 (second occurrence).

   </blockquote>
   </details>

20. **Table Employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement SELECT COUNT(\*) FROM Employee WHERE SALARY > ANY (SELECT SALARY FROM EMPLOYEE); So result is..** *[nipu bhai mcq 353]*  
   (a) 10  
   (b) 9  
   (c) 5  
   (d) 0

   answer: b — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 9.** `SALARY > ANY (...)` is TRUE when a salary is greater than *at least one* salary in the table; every salary except the smallest one passes.

   `> ANY` means "greater than some value in the list". With a list of values, this is the same as "greater than the minimum of the list".

   **Step-by-step reasoning**

   Step 1: The subquery returns all 10 salaries. They are all different (UNIQUE) and none is NULL.

   Step 2: `SALARY > ANY (list)` is the same as `SALARY > MIN(list)`.

   Step 3: The lowest salary is not greater than itself, and nothing is below it, so that row fails.

   Step 4: Each of the other 9 salaries is greater than the minimum, so those rows pass.

   Step 5: `COUNT(*)` = 9.

   (If salaries were not unique, every row with the minimum value would fail, so the answer could be less than 9.)

   **Why the other options are wrong**

   - **(a) 10** would mean even the smallest salary is greater than some salary — impossible.
   - **(c) 5** has no basis; ANY is not about the middle value.
   - **(d) 0** would be the answer for `> ALL`, because no salary is greater than every salary including itself.

   **Remember for the exam**

   | Expression | Equivalent to |
   |---|---|
   | `x > ANY (S)` | `x > MIN(S)` |
   | `x < ANY (S)` | `x < MAX(S)` |
   | `x > ALL (S)` | `x > MAX(S)` |
   | `x < ALL (S)` | `x < MIN(S)` |
   | `x = ANY (S)` | `x IN (S)` |
   | `x <> ALL (S)` | `x NOT IN (S)` |

   - `SOME` is a synonym for `ANY`.

   </blockquote>
   </details>

21. **Which of the following is TRUE about subqueries?** *[nipu bhai mcq 355]*  
   (a) Subqueries cannot be nested  
   (b) Subqueries must return single row only  
   (c) Non-correlated Subqueries are executed before outer query  
   (d) Subqueries cannot use aggregate functions

   answer: c — Non-correlated Subqueries are executed before outer query  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Non-correlated subqueries are executed before the outer query.** A non-correlated subquery does not use any value from the outer query, so the DBMS can run it once first and give its result to the outer query.

   A *subquery* is a SELECT written inside another SQL statement. A *non-correlated* (simple, independent) subquery can run on its own:

   ```sql
   SELECT name FROM employee
   WHERE  salary > (SELECT AVG(salary) FROM employee);
   ```

   Here the inner query computes the average once; then the outer query compares each row with that single number.

   **Why the other options are wrong**

   - **(a)** Subqueries *can* be nested inside other subqueries (many levels deep).
   - **(b)** Subqueries can return many rows; you then use `IN`, `ANY`, `ALL` or `EXISTS` instead of `=`. Only a *single-row* (scalar) subquery must return one row.
   - **(d)** Subqueries often use aggregate functions, as in the `AVG` example above.

   **Remember for the exam**

   | Point | Non-correlated | Correlated |
   |---|---|---|
   | Uses outer query's columns? | No | Yes |
   | Runs | once, before outer query | once per outer row |
   | Can run alone? | Yes | No |
   | Speed | usually faster | can be slower |

   - Single-row subquery → `=, <, >`; multi-row subquery → `IN, ANY, ALL`.
   - Subqueries can appear in `WHERE`, `HAVING`, `FROM` (derived table) and the SELECT list (scalar subquery).

   </blockquote>
   </details>

22. **Which of the following is true about the result of a sub-query?** *[nipu bhai mcq 355]*  
   (a) The result of a sub-query is generally ignored when executed.  
   (b) The result of a sub-query doesn't give a result, it is just helpful in speeding up the main query execution  
   (c) The result of a sub-query is used by the main query.  
   (d) The result of a sub-query is always NULL

   answer: c — The result of a sub-query is used by the main query.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The result of a sub-query is used by the main query.** The inner query produces a value or a set of rows, and the outer (main) query uses that result to finish its own work.

   For example:

   ```sql
   SELECT name FROM student
   WHERE  dept_id IN (SELECT dept_id FROM department WHERE building = 'A');
   ```

   The subquery returns the list of department IDs in building A. The main query then uses that list to pick the matching students. Without the subquery's result, the main query could not decide which rows to keep.

   **Why the other options are wrong**

   - **(a)** The result is not ignored — it is the whole reason the subquery exists.
   - **(b)** A subquery does return a result. It is not a speed-up trick; in fact, some subqueries are slower than an equivalent join.
   - **(d)** The result is NULL only when no value is found (for a scalar subquery); it is not "always" NULL.

   **Remember for the exam**

   - Inner query = subquery; outer query = main query.
   - A subquery must be inside brackets `( )`.
   - A scalar subquery returns one value; a multi-row subquery returns a list; a table subquery (in `FROM`) returns a whole table.
   - `ORDER BY` is normally not allowed inside a subquery in a `WHERE` clause.
   - Many subqueries can be rewritten as joins.

   </blockquote>
   </details>

23. **How would you use a subquery in a SELECT statement to return values based on a column in another table?** *[nipu bhai mcq 355]*  
   (a) SELECT column1 FROM table1 WHERE column2 = (SELECT column2 FROM table2);  
   (b) SELECT column1 FROM table1 JOIN (SELECT column2 FROM table2) ON column1 = column2;  
   (c) SELECT column1 FROM table1 WHERE column2 IN (SELECT column2 FROM table2);  
   (d) SELECT column1, column2 FROM table1 WHERE column1 = (SELECT column2 FROM table2);

   answer: c — SELECT column1 FROM table1 WHERE column2 IN (SELECT column2 FROM table2);  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) `SELECT column1 FROM table1 WHERE column2 IN (SELECT column2 FROM table2);`** The subquery returns a *list* of values from another table, and `IN` correctly checks whether `column2` matches any value in that list.

   The subquery `SELECT column2 FROM table2` has no `WHERE`, so it normally returns many rows. An operator used with a subquery must fit the number of rows it returns:

   - `=`, `<`, `>` need a **single-row** (scalar) subquery.
   - `IN`, `ANY`, `ALL`, `EXISTS` work with a **multi-row** subquery.

   So option (c) works for any number of rows in `table2`.

   **Why the other options are wrong**

   - **(a)** uses `=`. It works only if `table2` happens to have exactly one row. With two or more rows, the DBMS raises an error such as "single-row subquery returns more than one row" (Oracle) or "Subquery returns more than 1 row" (MySQL). The book's key gives (a), but it is not the reliable answer.
   - **(b)** puts the subquery in `FROM` as a derived table but gives it no alias, which most DBMSs require, and it is a join rather than a WHERE-subquery filter.
   - **(d)** compares `column1` (a column of table1) with `column2` of table2 using `=`, so it has the same multi-row problem and compares the wrong columns.

   **Remember for the exam**

   | Subquery returns | Use |
   |---|---|
   | one value | `=, <>, <, >, <=, >=` |
   | many values (one column) | `IN`, `NOT IN`, `ANY`, `ALL` |
   | just "any row or not" | `EXISTS`, `NOT EXISTS` |
   | a whole table (in `FROM`) | derived table — needs an alias |

   - `= ANY` is the same as `IN`; `<> ALL` is the same as `NOT IN`.

   </blockquote>
   </details>

24. **Which type of subquery is used when the inner query depends on the outer query and uses values from the outer query?** *[nipu bhai mcq 355]*  
   (a) Uncorrelated subquery  
   (b) Nested subquery  
   (c) Correlated subquery  
   (d) Self-contained subquery

   answer: c — Correlated subquery  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Correlated subquery.** A correlated subquery refers to a column of the outer query, so it depends on the outer query and is re-run for each row the outer query looks at.

   ```sql
   SELECT e.name, e.salary
   FROM   employee e
   WHERE  e.salary > (SELECT AVG(salary)
                      FROM   employee
                      WHERE  dept_id = e.dept_id);   -- uses outer row
   ```

   For each employee `e`, the inner query finds the average salary of *that employee's* department. The inner query cannot run alone, because `e.dept_id` comes from the outer row.

   ![Flow of a correlated subquery: GET a candidate row from the outer query, EXECUTE the inner query using that row's value, USE the inner result to keep or reject the row, then repeat](images/database-correlated-subquery-flow.webp)
   *Figure: How a correlated subquery runs — get, execute, use, repeat for every outer row. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Uncorrelated subquery** and **(d) Self-contained subquery** are the same idea: the inner query does *not* use outer values and runs only once.
   - **(b) Nested subquery** just means one query inside another; it does not say the inner query depends on the outer one. (Many books use "nested" for the non-correlated kind.)

   **Remember for the exam**

   - Correlated: runs once per outer row; usually slower; cannot run independently.
   - Non-correlated: runs once, before the outer query; can run independently.
   - `EXISTS` / `NOT EXISTS` subqueries are usually correlated.
   - Correlated subqueries can also appear in `UPDATE` and `DELETE` statements.

   </blockquote>
   </details>

25. **Which of the following is updatable?** *[nipu bhai mcq 358]*  
   (a) View with a single defining table if view attributes contain the primary key or some other candidate key of the base relation.  
   (b) View defined on multiple tables using joins.  
   (c) View defined using grouping and aggregate functions.  
   (d) All of the above

   answer: a — View with a single defining table if view attributes contain the primary key or some other candidate key of the base relation.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A view with a single defining table whose attributes contain the primary key or another candidate key of the base table.** Such a view is updatable because every view row maps to exactly one row of the base table.

   A *view* is a virtual table defined by a query; it stores no data itself. When you update a view, the DBMS must turn that change into a change on the real (base) table. This is only possible if the DBMS can tell exactly which base row to change. If the view comes from one table and includes a key, each view row points to one unique base row, so the update is unambiguous (Elmasri & Navathe's rule).

   **Why the other options are wrong**

   - **(b) Views defined on multiple tables using joins** are generally not updatable: one view row is built from several base rows, so the change may be ambiguous. (Some DBMSs allow limited updates on one *key-preserved* table.)
   - **(c) Views with grouping and aggregate functions** are never updatable: a row such as `AVG(salary) = 50000` summarises many base rows, so there is no single row to change.
   - **(d) All of the above** is wrong because (b) and (c) are not updatable.

   **Remember for the exam**

   A view is usually **not** updatable if its query contains:

   - `GROUP BY`, `HAVING` or aggregate functions (`SUM`, `AVG`, `COUNT` ...)
   - `DISTINCT`
   - joins of several tables
   - set operations (`UNION`, `INTERSECT`, `MINUS`)
   - computed/derived columns (for those columns)

   Other view facts:

   - `WITH CHECK OPTION` stops an update through a view that would make the row disappear from the view.
   - A *materialized view* stores its result physically; a normal view does not.

   </blockquote>
   </details>

26. **Which of the following is correct statement about SQL?** *[nipu bhai mcq 358]*  
   (a) Data Control Language provides facilities to retrieve data.  
   (b) Data Manipulation Language can delete all records and tables in a database.  
   (c) Data Definition Language provides facilities to add more data into a database while providing integrity of data.  
   (d) Data Definition Language provides facilities to modify structures of tables.

   answer: d — Data Definition Language provides facilities to modify structures of tables.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Data Definition Language provides facilities to modify structures of tables.** DDL commands such as `CREATE`, `ALTER`, `DROP` and `TRUNCATE` define and change the structure (schema) of database objects.

   SQL commands are grouped by what they do:

   ![Tree diagram of SQL command categories: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT), DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *Figure: The five groups of SQL commands. Source: GeeksforGeeks.*

   `ALTER TABLE emp ADD email VARCHAR(50);` is a DDL statement that changes a table's structure, which is exactly what option (d) says.

   **Why the other options are wrong**

   - **(a)** DCL (`GRANT`, `REVOKE`) controls *permissions*. Retrieving data is done by `SELECT` (DQL/DML).
   - **(b)** DML (`DELETE`) can delete all *records*, but it cannot delete *tables*. Removing a table needs `DROP TABLE`, which is DDL.
   - **(c)** Adding data is done by `INSERT`, which is DML, not DDL.

   **Remember for the exam**

   | Group | Full form | Commands | Works on |
   |---|---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME | structure |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE | data in rows |
   | DQL | Data Query Language | SELECT | reading data |
   | DCL | Data Control Language | GRANT, REVOKE | permissions |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT | transactions |

   - DDL is auto-committed in Oracle; DML changes need COMMIT.
   - Many books put SELECT under DML.

   </blockquote>
   </details>

27. **Which of the following is correct?** *[nipu bhai mcq 359]*  
   (a) An SQL query automatically eliminates duplicates.  
   (b) An SQL query will not work if there are no indexes on the relations.  
   (c) SQL permits attribute names to be repeated in the same relation.  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** All three statements are false: SQL does not remove duplicates by itself, it works without indexes, and it does not allow two columns with the same name in one table. (This is a GATE CS question; the official answer is (d).)

   **Why each of (a), (b), (c) is wrong**

   - **(a) "An SQL query automatically eliminates duplicates."** — False. SQL treats a table as a *multiset* (bag), so duplicate rows stay in the result. You must write `SELECT DISTINCT` to remove them. (Pure relational algebra, in contrast, works on sets and removes duplicates.)
   - **(b) "An SQL query will not work if there are no indexes."** — False. An *index* is an extra data structure (often a B+ tree) that only speeds up searching. Without an index the DBMS simply scans the whole table; the query still gives the correct answer, just more slowly.
   - **(c) "SQL permits attribute names to be repeated in the same relation."** — False. Each column (attribute) name in one table must be unique, otherwise SQL could not tell which column you mean. `CREATE TABLE t (a INT, a INT);` gives an error.

   Since none of (a)–(c) is true, (d) is correct.

   **Remember for the exam**

   - SQL = bag (multiset) semantics; relational algebra = set semantics.
   - `UNION`, `INTERSECT`, `EXCEPT` remove duplicates by default; `UNION ALL` keeps them.
   - Indexes affect speed only, never the result of a query.
   - A primary key automatically gets an index in most DBMSs.
   - Column names must be unique within a table, but the same name may appear in different tables (use `table.column` to tell them apart).

   </blockquote>
   </details>

28. **In SQL, relations can contain null values, and comparisons with null values are treated as unknown. Which of the following pairs is not equivalent?** *[nipu bhai mcq 359]*  
   (a) x = 5 not (not (x = 5))  
   (b) x = 5; x > 4 and x < 6, where x is an integer  
   (c) x ≠ 5 not (x=5)  
   (d) None of the above

   answer: c — x ≠ 5 not (x=5)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) x ≠ 5 and not (x = 5).** This is GATE CSE 2000; the original question adds: *"Suppose all comparisons with a null value are treated as false."* Under that rule, when x is NULL, `x ≠ 5` is FALSE but `not (x = 5)` becomes TRUE, so the pair is not equivalent.

   When x has a real value, all three pairs give the same result. So only x = NULL can break a pair. Treat every comparison with NULL as FALSE and check each pair.

   **Step-by-step check with x = NULL**

   | Pair | Left side | Right side | Equivalent? |
   |---|---|---|---|
   | (a) `x = 5` vs `not(not(x = 5))` | FALSE | not(not(FALSE)) = FALSE | Yes |
   | (b) `x = 5` vs `x > 4 and x < 6` | FALSE | FALSE and FALSE = FALSE | Yes |
   | (c) `x ≠ 5` vs `not(x = 5)` | FALSE (a comparison) | not(FALSE) = **TRUE** | **No** |

   In (c), `x ≠ 5` is itself a comparison, so it becomes FALSE. But in `not(x = 5)` only the inner `x = 5` is a comparison; it becomes FALSE, and then `not` turns it into TRUE. The two sides differ.

   For (b), x is an integer, so the only integer strictly between 4 and 6 is 5; for non-NULL x both sides always agree.

   **Ambiguity:** the printed question drops the "treated as false" sentence. Under true SQL three-valued logic (comparisons give UNKNOWN and `not UNKNOWN = UNKNOWN`), all three pairs would match and (d) would be right. The standard answer key, which assumes the GATE wording, is (c).

   **Remember for the exam**

   | p | NOT p | p AND UNKNOWN | p OR UNKNOWN |
   |---|---|---|---|
   | TRUE | FALSE | UNKNOWN | TRUE |
   | FALSE | TRUE | FALSE | UNKNOWN |
   | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN |

   - SQL's `WHERE` keeps only TRUE rows; FALSE and UNKNOWN rows are dropped.

   </blockquote>
   </details>

29. **Which of the following is true of the data manipulation language (DML)?** *[nipu bhai mcq 359]*  
   (a) It refers to data using physical addresses.  
   (b) It cannot interface with high-level programming language.  
   (c) It is used to define the physical characteristics of each record.  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** A DML works with data at the logical level, can be embedded in high-level languages, and does not define physical record layout, so none of (a)–(c) is true.

   A *Data Manipulation Language (DML)* is the part of a database language used to insert, update, delete and retrieve data — in SQL: `INSERT`, `UPDATE`, `DELETE` (and `SELECT`). A key idea of a DBMS is *data independence*: users and programs talk about tables and columns, and the DBMS hides how and where the data is physically stored.

   **Why the other options are wrong**

   - **(a) "It refers to data using physical addresses."** — False. DML refers to data by logical names, e.g. `WHERE roll = 10`. The DBMS works out the disk address itself.
   - **(b) "It cannot interface with high-level programming languages."** — False. DML can be *embedded* in host languages such as C, Java, COBOL or Python (embedded SQL, JDBC, ODBC). The host language is then called the *host language* and the DML the *data sublanguage*.
   - **(c) "It is used to define the physical characteristics of each record."** — False. Defining structure is the job of DDL, and physical storage details belong to the storage definition language / internal schema.

   **Remember for the exam**

   - Procedural DML: says *what* data and *how* to get it (e.g. relational algebra).
   - Non-procedural (declarative) DML: says only *what* data is needed (e.g. SQL, relational calculus).
   - The DML compiler translates DML statements into low-level instructions for the query evaluation engine.
   - Three-schema architecture: external (views) → conceptual (logical) → internal (physical).

   </blockquote>
   </details>

30. **Consider the following statements:** *[nipu bhai mcq 359]*  
   S₁ : We can use IN in place of = ANY.
   S₂ : We can use IN in place of = ALL.
   Which one of the following is true?

   (a) S₁ is true  
   (b) S₂ is true  
   (c) Both S₁ and S₂ are true  
   (d) None of the above

   answer: a — S₁ is true  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) S₁ is true.** `IN` means "equal to at least one value in the list", which is exactly what `= ANY` means. It does not mean "equal to every value", which is `= ALL`.

   **Why S₁ is true**

   `x = ANY (S)` is TRUE when x equals *some* value in S. `x IN (S)` is TRUE when x is one of the values in S. These are the same test, and SQL documentation (e.g. Microsoft SQL Server) states that `= ANY` is equivalent to `IN`.

   ```sql
   SELECT name FROM emp WHERE dept_id IN    (SELECT id FROM dept WHERE city = 'Dhaka');
   SELECT name FROM emp WHERE dept_id = ANY (SELECT id FROM dept WHERE city = 'Dhaka');
   -- same result
   ```

   **Why S₂ is false**

   `x = ALL (S)` is TRUE only when x equals *every* value in S. If S holds two different values, no x can equal both, so the result is FALSE. `IN` would still return TRUE if x matched one of them. So `IN` cannot replace `= ALL`.

   **Why the other options are wrong**

   - **(b)** S₂ is false, as shown.
   - **(c)** Both cannot be true because S₂ is false.
   - **(d)** S₁ is true, so "none" is wrong.

   **Remember for the exam**

   | Form | Same as |
   |---|---|
   | `= ANY` | `IN` |
   | `<> ALL` | `NOT IN` |
   | `<> ANY` | NOT the same as `NOT IN` (TRUE if x differs from at least one value) |
   | `> ANY` | `> MIN` |
   | `> ALL` | `> MAX` |

   - `SOME` = `ANY`.
   - If the subquery returns an empty set: `ANY` → FALSE, `ALL` → TRUE.

   </blockquote>
   </details>

31. **In SQL, which command is used to issue multiple CREATE TABLE, CREATE VIEW and GRANT statements in a single transaction?** *[nipu bhai mcq 371]*  
   (a) CREATE PACKAGE  
   (b) CREATE SCHEMA  
   (c) CREATE CLUSTER  
   (d) All of the mentioned

   answer: b — CREATE SCHEMA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) CREATE SCHEMA.** In Oracle, the `CREATE SCHEMA` statement lets you run several `CREATE TABLE`, `CREATE VIEW` and `GRANT` statements together as one transaction.

   A *schema* is the collection of database objects (tables, views, etc.) owned by one user. `CREATE SCHEMA` groups many object-creating statements into one unit. If all of them succeed, they are committed together; if any one fails, the whole statement is rolled back, so nothing is created. This all-or-nothing behaviour is what "single transaction" means.

   ```sql
   CREATE SCHEMA AUTHORIZATION oe
      CREATE TABLE new_product (id NUMBER, color VARCHAR2(10))
      CREATE VIEW  new_product_view AS SELECT color FROM new_product
      GRANT SELECT ON new_product_view TO hr
   ```

   **Why the other options are wrong**

   - **(a) CREATE PACKAGE** creates a PL/SQL package (a group of procedures and functions). It does not bundle table/view/grant statements.
   - **(c) CREATE CLUSTER** creates a cluster, a storage structure that stores rows of related tables physically together.
   - **(d) All of the mentioned** is wrong because only CREATE SCHEMA does this.

   **Remember for the exam**

   - In Oracle, `CREATE SCHEMA` does not create a new user/schema; the schema name must equal your username (the schema is created by `CREATE USER`). It only *populates* the schema.
   - The order of the statements inside `CREATE SCHEMA` does not matter.
   - In SQL Server, PostgreSQL and MySQL, `CREATE SCHEMA` creates a new namespace (in MySQL it is a synonym of `CREATE DATABASE`).

   </blockquote>
   </details>

32. **Which character function can be used to return a specific portion of a character string?** *[nipu bhai mcq 371]*  
   (a) INSTR  
   (b) SUBSTRING  
   (c) SUBSTR  
   (d) POS

   answer: c — SUBSTR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) SUBSTR.** In Oracle SQL, `SUBSTR(str, start, length)` returns a chosen portion of a character string.

   ```sql
   SELECT SUBSTR('BANGLADESH', 1, 6) FROM DUAL;   -- 'BANGLA'
   ```

   This book's questions follow Oracle (they use `DUAL`, `INSTR` and so on), and Oracle's character function for this job is `SUBSTR`.

   **Ambiguity:** `SUBSTRING` (option b) does the same job in standard SQL, SQL Server, MySQL and PostgreSQL, but it is not an Oracle function, so the expected answer is SUBSTR.

   **Why the other options are wrong**

   - **(a) INSTR** returns the *position* (a number) of a substring, not the substring itself. `INSTR('BANGLADESH','DESH')` → 7.
   - **(b) SUBSTRING** — correct in other DBMSs, but not the Oracle function the question expects.
   - **(d) POS** is not a standard SQL character function. (PostgreSQL uses `POSITION`, which also returns a number.)

   **Remember for the exam**

   | Need | Oracle | SQL Server | MySQL |
   |---|---|---|---|
   | Part of a string | `SUBSTR` | `SUBSTRING` | `SUBSTR` / `SUBSTRING` |
   | Position of text | `INSTR` | `CHARINDEX` | `INSTR` / `LOCATE` |
   | Length | `LENGTH` | `LEN` | `LENGTH` / `CHAR_LENGTH` |
   | Join strings | `||` or `CONCAT` | `+` or `CONCAT` | `CONCAT` |

   - Positions in SQL strings start at 1, not 0.

   </blockquote>
   </details>

33. **Query ___ is the activity performed in extracting data from the database.** *[nipu bhai mcq 371]*  
   (a) Result  
   (b) Inhibition  
   (c) System  
   (d) Processing

   answer: d — Processing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Processing.** *Query processing* is the whole set of activities a DBMS performs to extract data from the database for a query.

   When you send an SQL query, the DBMS does not run it directly. It goes through these stages:

   - **Parsing and translation** — checks the syntax, checks that the tables/columns exist, and turns the SQL into an internal form (a relational algebra expression).
   - **Optimization** — the *query optimizer* compares different ways (plans) of running the query and picks the cheapest one, for example using an index instead of a full scan.
   - **Evaluation** — the *query evaluation engine* runs the chosen plan and returns the result.

   **Why the other options are wrong**

   - **(a) Result** is the output of the query, not the activity.
   - **(b) Inhibition** has no meaning in DBMS query handling.
   - **(c) System** is too general; "query system" is not the name of this activity.

   **Remember for the exam**

   - Steps: Parser/Translator → Optimizer → Evaluation engine.
   - A *query execution plan* (evaluation plan) is a sequence of relational algebra operations with the algorithm chosen for each.
   - *Cost-based optimization* picks the plan with the lowest estimated cost (mostly disk I/O).
   - *Heuristic optimization* applies rules such as "do selection and projection as early as possible".

   </blockquote>
   </details>

34. **In SQL, which command(s) is/are used to change a table’s storage characteristics?** *[nipu bhai mcq 372]*  
   (a) ALTER TABLE  
   (b) MODIFY TABLE  
   (c) CHANGE TABLE  
   (d) All of the Mentioned

   answer: a — ALTER TABLE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ALTER TABLE.** `ALTER TABLE` is the only real SQL command among the options, and it is the command used to change an existing table's structure and its storage characteristics.

   *Storage characteristics* are the physical settings of a table, for example which tablespace it lives in, its space-usage parameters, or its storage engine. Examples:

   ```sql
   ALTER TABLE emp MOVE TABLESPACE users;   -- Oracle: move to another tablespace
   ALTER TABLE emp PCTFREE 20;              -- Oracle: change block space setting
   ALTER TABLE emp ENGINE = InnoDB;         -- MySQL: change storage engine
   ```

   **Why the other options are wrong**

   - **(b) MODIFY TABLE** is not an SQL command. `MODIFY` is only a clause inside `ALTER TABLE` (to change a column's definition).
   - **(c) CHANGE TABLE** is not an SQL command. MySQL's `CHANGE` is a clause inside `ALTER TABLE` (to rename and redefine a column).
   - **(d) All of the Mentioned** is wrong because (b) and (c) do not exist as commands.

   **Remember for the exam**

   | Task | Command |
   |---|---|
   | Add a column | `ALTER TABLE t ADD col type` |
   | Remove a column | `ALTER TABLE t DROP COLUMN col` |
   | Change a column type | `ALTER TABLE t MODIFY col type` (Oracle/MySQL) |
   | Rename a table | `ALTER TABLE t RENAME TO t2` / `RENAME t TO t2` |
   | Add a constraint | `ALTER TABLE t ADD CONSTRAINT ...` |

   - `ALTER TABLE` is DDL; to change values in rows use `UPDATE` (DML).

   </blockquote>
   </details>

35. **If the salary column contains NULL values, which statement is correct?** *[nipu bhai mcq 374]*  
   (a) NULL values are counted  
   (b) NULL values are treated as zero  
   (c) NULL values are ignored  
   (d) Query returns error

   answer: c — NULL values are ignored  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) NULL values are ignored.** Aggregate functions such as `SUM(salary)`, `AVG(salary)` and `COUNT(salary)` skip NULL salaries, and a `WHERE salary > ...` comparison with NULL gives UNKNOWN, so those rows are left out.

   The question does not show the query, so we answer for the usual cases:

   - **Aggregate functions** (`SUM`, `AVG`, `MAX`, `MIN`, `COUNT(salary)`) leave NULL values out of the calculation.
   - **Comparisons** like `salary > 30000` return UNKNOWN for a NULL salary. `WHERE` keeps only rows where the condition is TRUE, so the NULL rows are dropped.

   Example with salaries 100, NULL, 300:

   | Query | Result |
   |---|---|
   | `SUM(salary)` | 400 |
   | `AVG(salary)` | 200 (400 / 2) |
   | `COUNT(salary)` | 2 |
   | `COUNT(*)` | 3 |
   | `WHERE salary > 50` | 2 rows |

   **Why the other options are wrong**

   - **(a) NULL values are counted** — only `COUNT(*)` counts them; `COUNT(salary)` and all other aggregates do not.
   - **(b) treated as zero** — false. If NULL were zero, `AVG` above would be 133.3, not 200. Use `COALESCE(salary, 0)` if you want zero.
   - **(d) Query returns error** — NULLs are normal in SQL and do not cause errors.

   **Remember for the exam**

   - `COUNT(*)` is the one aggregate that includes NULL rows.
   - To find NULL salaries, use `WHERE salary IS NULL`, never `= NULL`.
   - `ORDER BY` places NULLs first or last depending on the DBMS (Oracle: last in ascending order).

   </blockquote>
   </details>

36. **Which SQL command removes a table's structure and data completely?** *[nipu bhai mcq clouditorg exam]*  
   (a) TRUNCATE  
   (b) DELETE  
   (c) DROP  
   (d) REMOVE

   answer: c — DROP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DROP.** `DROP TABLE` deletes the whole table: its rows **and** its structure (the table definition).

   After `DROP TABLE student;` the table no longer exists. Its columns, data, indexes, constraints and permissions are all gone. If you run `SELECT * FROM student;` after that, you get an error like "table does not exist". This is why DROP is a **DDL** (Data Definition Language) command: it changes the database structure, not just the data.

   ```sql
   DROP TABLE student;
   ```

   **Why the other options are wrong**

   - **(a) TRUNCATE** removes all rows but keeps the empty table, so the structure survives.
   - **(b) DELETE** removes rows (all of them, or only those that match a `WHERE` condition). The table stays.
   - **(d) REMOVE** is not an SQL command.

   **Remember for the exam**

   | Command | Type | What it removes | Keeps table structure? | WHERE allowed? |
   |---|---|---|---|---|
   | DELETE | DML | Some or all rows | Yes | Yes |
   | TRUNCATE | DDL | All rows | Yes | No |
   | DROP | DDL | Rows + structure + indexes, constraints, permissions | No | No |

   - TRUNCATE is usually faster than DELETE because it does not remove rows one by one.
   - `DROP DATABASE db_name;` removes a whole database in the same way.

   </blockquote>
   </details>

37. **Which SQL clause is used to filter groups created by GROUP BY?** *[nipu bhai mcq clouditorg exam]*  
   (a) ORDER BY  
   (b) WHERE  
   (c) LIMIT  
   (d) HAVING

   answer: d — HAVING  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) HAVING.** HAVING filters the **groups** that `GROUP BY` makes, usually with a condition on an aggregate function like `COUNT()` or `SUM()`.

   An *aggregate function* turns many rows into one value, e.g. `COUNT(*)`, `SUM(salary)`, `AVG(salary)`. Once rows are grouped, you often want to keep only some groups, such as "departments with more than 5 employees". The `WHERE` clause cannot do this, because it runs **before** the groups exist. HAVING runs **after** grouping, so it can test the group's total or count.

   ```sql
   SELECT dept, COUNT(*)
   FROM emp
   WHERE salary > 20000
   GROUP BY dept
   HAVING COUNT(*) > 5;
   ```

   Here WHERE first drops low-salary rows, then GROUP BY builds groups, then HAVING keeps only the big groups.

   **Why the other options are wrong**

   - **(a) ORDER BY** only sorts the result; it removes nothing.
   - **(b) WHERE** filters single rows before grouping and cannot use aggregates like `COUNT(*) > 5`.
   - **(c) LIMIT** just cuts the result to the first N rows.

   **Remember for the exam**

   | | WHERE | HAVING |
   |---|---|---|
   | Filters | Single rows | Groups |
   | Runs | Before GROUP BY | After GROUP BY |
   | Can use aggregate functions? | No | Yes |
   | Works without GROUP BY? | Yes | Yes (whole table is one group), but normally used with it |

   - Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.

   </blockquote>
   </details>

38. **Query replacement: SELECT name FROM instructor1 WHERE salary\<=100000 AND salary>=90000** *[nipu bhai mcq clouditorg exam]*  
   (a) salary BETWEEN 100000 AND 90000  
   (b) salary BETWEEN 90000 AND 100000 (instructor|)  
   (c) salary BETWEEN 90000 AND 100000 (instructor1)  
   (d) salary\<=90000 AND salary>=100000

   answer: c — salary BETWEEN 90000 AND 100000 (instructor1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) `salary BETWEEN 90000 AND 100000`** on table `instructor1`. BETWEEN must be written as *lower value* AND *higher value*, and it includes both ends.

   The original query is:

   ```sql
   SELECT name FROM instructor1
   WHERE salary <= 100000 AND salary >= 90000;
   ```

   It keeps salaries from 90000 up to 100000, both ends included. `BETWEEN` is a short way to write exactly this range check:

   ```sql
   SELECT name FROM instructor1
   WHERE salary BETWEEN 90000 AND 100000;
   ```

   `x BETWEEN a AND b` means `x >= a AND x <= b`. So the smaller value must come first. Option (c) also keeps the same table name, `instructor1`.

   **Why the other options are wrong**

   - **(a)** `BETWEEN 100000 AND 90000` means `salary >= 100000 AND salary <= 90000`, which no value can satisfy, so it returns no rows.
   - **(b)** has the right range but names a different table (`instructor|` is a typo, not `instructor1`).
   - **(d)** `salary <= 90000 AND salary >= 100000` is also impossible, so it returns nothing.

   **Remember for the exam**

   - BETWEEN is **inclusive**: both 90000 and 100000 are kept.
   - `NOT BETWEEN a AND b` keeps values outside the range.
   - BETWEEN works with numbers, dates and text (e.g. `name BETWEEN 'A' AND 'M'`).
   - `IN (v1, v2, ...)` checks a list of exact values; BETWEEN checks a range.

   </blockquote>
   </details>

39. **Command used to remove/delete a relation from SQL database** *[nipu bhai mcq clouditorg exam]*  
   (a) Delete  
   (b) Drop  
   (c) Remove  
   (d) All of the above

   answer: b — Drop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Drop.** In SQL, a *relation* means a table, and `DROP TABLE` removes the table completely from the database.

   In relational database theory, a table is called a **relation**, a row is a **tuple**, and a column is an **attribute**. So "remove a relation" means "remove a whole table". Only DROP does this: it deletes the table's data and its definition (schema), so the table no longer exists.

   ```sql
   DROP TABLE instructor;
   ```

   **Why the other options are wrong**

   - **(a) Delete** removes **tuples** (rows) from a relation, but the relation itself remains, possibly empty.
   - **(c) Remove** is not an SQL command.
   - **(d) All of the above** is wrong because Delete and Remove do not remove a relation.

   **Remember for the exam**

   | Command | Type | What it removes | Keeps table structure? | WHERE allowed? |
   |---|---|---|---|---|
   | DELETE | DML | Some or all rows | Yes | Yes |
   | TRUNCATE | DDL | All rows | Yes | No |
   | DROP | DDL | Rows + structure + indexes, constraints, permissions | No | No |

   - Relational terms: relation = table, tuple = row, attribute = column, domain = set of allowed values of an attribute.

   </blockquote>
   </details>

40. **SQL stands for** *[nipu bhai mcq clouditorg exam]*  
   (a) Standard query language  
   (b) Sequential query language  
   (c) Structured query language  
   (d) Server-side query language

   answer: c — Structured query language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Structured Query Language.** SQL is the standard language used to create, read, change and control data in relational databases.

   SQL was first developed at IBM in the 1970s (as SEQUEL) and was later standardised by ANSI (1986) and ISO (1987). One SQL statement can define tables, insert rows, query data or give permissions. Popular database systems such as MySQL, Oracle, SQL Server and PostgreSQL all use SQL.

   **Why the other options are wrong**

   - **(a) Standard query language**, **(b) Sequential query language** and **(d) Server-side query language** are not the expansion of SQL. They are made-up names.

   **Remember for the exam**

   - SQL is a **declarative** language: you say *what* data you want, not *how* to get it.
   - SQL is divided into DDL, DML, DQL, DCL and TCL.
   - Original IBM name: SEQUEL (Structured English Query Language).
   - Related expansions: DBMS = Database Management System, RDBMS = Relational DBMS.

   </blockquote>
   </details>

41. **Which statement possibly contains an error?** *[nipu bhai mcq clouditorg exam]*  
   (a) select \* from emp where empid = 10003;  
   (b) select empid from emp where empid = 10006;  
   (c) select empid from emp;  
   (d) select empid where empid = 1009 and Lastname = 'GELLER';

   answer: d — select empid where empid = 1009 and Lastname = 'GELLER';  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d).** `select empid where empid = 1009 and Lastname = 'GELLER';` has no `FROM` clause, so the database does not know which table `empid` comes from, and it raises an error.

   A basic query needs to name the columns and the table they come from:

   ```sql
   SELECT column_list
   FROM table_name
   WHERE condition;
   ```

   `SELECT` says *which columns*, `FROM` says *which table*, and `WHERE` (optional) says *which rows*. Without `FROM`, a column name like `empid` cannot be found.

   **Why the other options are correct statements**

   - **(a)** `select * from emp where empid = 10003;` is valid. `*` means all columns.
   - **(b)** `select empid from emp where empid = 10006;` is valid.
   - **(c)** `select empid from emp;` is valid. WHERE is optional, so it returns every row.

   **Remember for the exam**

   - Clause order when **writing**: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY.
   - SQL keywords are not case-sensitive (`select` = `SELECT`).
   - Text values go in single quotes: `'GELLER'`.
   - Some systems (e.g. MySQL) allow `SELECT 1+1;` without FROM, but only for constant expressions, never for table columns.

   </blockquote>
   </details>

42. **LIKE blank to match dept_name ending with "Computer Science"** *[nipu bhai mcq clouditorg exam]*  
   (a) &  
   (b) _  
   (c) %  
   (d) $

   answer: c — %  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) %.** In a `LIKE` pattern, `%` matches any sequence of zero or more characters, so `'%Computer Science'` matches any text that **ends** with "Computer Science".

   ```sql
   SELECT dept_name
   FROM department
   WHERE dept_name LIKE '%Computer Science';
   ```

   The `%` at the front says "anything (or nothing) may come before". So "Computer Science" and "Dept. of Computer Science" both match.

   **Why the other options are wrong**

   - **(a) &** is not a wildcard in SQL LIKE.
   - **(b) _** (underscore) matches exactly **one** character, so it cannot stand for a prefix of any length.
   - **(d) $** is not a LIKE wildcard (it marks end-of-line only in regular expressions).

   **Remember for the exam**

   | Pattern | Meaning | Example match |
   |---|---|---|
   | `'A%'` | Starts with A | Asif, Ali |
   | `'%A'` | Ends with A | Rina |
   | `'%com%'` | Contains "com" anywhere | Computer, telecom |
   | `'_a%'` | Second letter is a | Rahim, Hasan |
   | `'____'` | Exactly 4 characters | Riya |

   - `%` = zero or more characters; `_` = exactly one character.
   - Use `NOT LIKE` to exclude a pattern.

   </blockquote>
   </details>

43. **ORDER BY salary ____, name ____ for high-to-low salary and A-Z name** *[nipu bhai mcq clouditorg exam]*  
   (a) Ascending, Descending  
   (b) Asc, Desc  
   (c) Desc, Asc  
   (d) All of the above

   answer: c — Desc, Asc  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Desc, Asc.** `ORDER BY salary DESC, name ASC` sorts salaries from high to low, and for equal salaries sorts names from A to Z.

   `ORDER BY` sorts the result rows. `ASC` means ascending (small to big, A to Z) and `DESC` means descending (big to small, Z to A). When you list two columns, SQL sorts by the first column; the second column is used only to break ties.

   ```sql
   SELECT name, salary
   FROM instructor
   ORDER BY salary DESC, name ASC;
   ```

   **Why the other options are wrong**

   - **(a) Ascending, Descending** has the order reversed, and SQL keywords are `ASC`/`DESC`, not full words.
   - **(b) Asc, Desc** would give low-to-high salary and Z-to-A names, the opposite of what is asked.
   - **(d) All of the above** cannot be right because (a) and (b) are wrong.

   **Remember for the exam**

   - Default sort order is **ASC**, so `ORDER BY name` = `ORDER BY name ASC`.
   - Each column has its own direction: `ORDER BY a DESC, b` sorts b ascending.
   - ORDER BY is logically the last major step (after SELECT), so it may use column aliases.
   - You can sort by column position too: `ORDER BY 2 DESC`.

   </blockquote>
   </details>

44. **Which is a Data Manipulation Command?** *[nipu bhai mcq clouditorg exam]*  
   (a) Create  
   (b) Alter  
   (c) Delete  
   (d) All of the above

   answer: c — Delete  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Delete.** DELETE is a **DML** (Data Manipulation Language) command: it changes the data stored in a table by removing rows.

   DML commands work on the **data** inside tables: adding rows (INSERT), changing them (UPDATE) and removing them (DELETE). DDL commands work on the **structure** of the database, such as creating or changing a table.

   **Why the other options are wrong**

   - **(a) Create** is DDL; it builds a new table or other object.
   - **(b) Alter** is DDL; it changes a table's structure, e.g. adds a column.
   - **(d) All of the above** is wrong because Create and Alter are not DML.

   **Remember for the exam**

   | Group | Full name | Commands |
   |---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE (MERGE in some books) |
   | DQL | Data Query Language | SELECT |
   | DCL | Data Control Language | GRANT, REVOKE |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT |

   - Many books put SELECT inside DML too; GeeksforGeeks lists it separately as DQL.
   - DML changes can be undone with ROLLBACK before COMMIT.

   </blockquote>
   </details>

45. **Which is a Data Definition Language command?** *[nipu bhai mcq clouditorg exam]*  
   (a) Create  
   (b) Update  
   (c) Delete  
   (d) Merge

   answer: a — Create  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Create.** CREATE is a **DDL** (Data Definition Language) command because it defines a new database object such as a table, view or index.

   DDL commands define or change the **structure** (schema) of the database. For example, `CREATE TABLE student (id INT, name VARCHAR(50));` builds a new table. The other three options change only the **data** inside tables, so they are DML.

   **Why the other options are wrong**

   - **(b) Update** is DML; it changes values in existing rows.
   - **(c) Delete** is DML; it removes rows.
   - **(d) Merge** is DML; it inserts or updates rows depending on a match (an "upsert").

   **Remember for the exam**

   | Group | Full name | Commands |
   |---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE (MERGE in some books) |
   | DQL | Data Query Language | SELECT |
   | DCL | Data Control Language | GRANT, REVOKE |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT |

   - DDL commands in most systems auto-commit, so they usually cannot be rolled back.

   </blockquote>
   </details>

46. **Command used to delete an existing row in a table** *[nipu bhai mcq clouditorg exam]*  
   (a) Delete  
   (b) Update  
   (c) Insert  
   (d) None of the above

   answer: a — Delete  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Delete.** The `DELETE` command removes one or more existing rows from a table.

   ```sql
   DELETE FROM student
   WHERE id = 105;
   ```

   The `WHERE` clause chooses which rows to remove. If you leave WHERE out, **all** rows are deleted, but the table itself stays.

   **Why the other options are wrong**

   - **(b) Update** changes values inside existing rows; it does not remove them.
   - **(c) Insert** adds new rows.
   - **(d) None of the above** is wrong because Delete does the job.

   **Remember for the exam**

   | Command | Job | Syntax |
   |---|---|---|
   | INSERT | Add row | `INSERT INTO t VALUES (...);` |
   | UPDATE | Change row | `UPDATE t SET col = v WHERE ...;` |
   | DELETE | Remove row | `DELETE FROM t WHERE ...;` |
   | TRUNCATE | Remove all rows, fast | `TRUNCATE TABLE t;` |
   | DROP | Remove whole table | `DROP TABLE t;` |

   - INSERT, UPDATE and DELETE are DML and can be rolled back before COMMIT.

   </blockquote>
   </details>

47. **Which SQL command removes all rows of a table but keeps the table structure?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) DELETE DATABASE  
   (b) DROP  
   (c) TRUNCATE  
   (d) ALTER

   answer: c — TRUNCATE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) TRUNCATE.** `TRUNCATE TABLE` removes every row in one go but keeps the table, its columns and constraints, so it is ready for new data.

   ```sql
   TRUNCATE TABLE orders;
   ```

   After this, `orders` still exists but is empty. TRUNCATE is a DDL command. It does not log each row's removal one by one, so it is usually much faster than `DELETE FROM orders;` on a big table. It cannot take a `WHERE` clause, because it always empties the whole table.

   **Why the other options are wrong**

   - **(a) DELETE DATABASE** is not a valid SQL command (a database is removed with `DROP DATABASE`).
   - **(b) DROP** removes the table itself, structure included.
   - **(d) ALTER** changes the table's structure (add/drop a column); it does not delete rows.

   **Remember for the exam**

   | Command | Type | What it removes | Keeps table structure? | WHERE allowed? |
   |---|---|---|---|---|
   | DELETE | DML | Some or all rows | Yes | Yes |
   | TRUNCATE | DDL | All rows | Yes | No |
   | DROP | DDL | Rows + structure + indexes, constraints, permissions | No | No |

   - In many systems TRUNCATE also resets an auto-increment counter back to its start value; DELETE does not.
   - DELETE fires row-level triggers; TRUNCATE does not.

   </blockquote>
   </details>

48. **Table emp has rows (A,CSE), (B,CSE), (C,EEE), (D,ICT), (E,ICT), (F,ICT). How many rows does SELECT dept, COUNT(\*) FROM emp GROUP BY dept HAVING COUNT(\*) > 1; return?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 6  
   (b) 1  
   (c) 2  
   (d) 3

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** The query returns one row per department that has more than one employee, and only CSE and ICT qualify.

   **Step 1: GROUP BY dept** makes one group per department:

   | dept | rows in group | COUNT(*) |
   |---|---|---|
   | CSE | A, B | 2 |
   | EEE | C | 1 |
   | ICT | D, E, F | 3 |

   **Step 2: HAVING COUNT(*) > 1** keeps only groups whose count is above 1. CSE (2) and ICT (3) pass; EEE (1) fails.

   **Step 3: SELECT dept, COUNT(*)** prints one row per remaining group:

   | dept | COUNT(*) |
   |---|---|
   | CSE | 2 |
   | ICT | 3 |

   So **2 rows** are returned.

   **Why the other options are wrong**

   - **(a) 6** is the number of input rows; GROUP BY turns them into groups first.
   - **(b) 1** would be right only if the condition were `> 2` (just ICT).
   - **(d) 3** is the number of groups **before** HAVING removes EEE.

   **Remember for the exam**

   - GROUP BY gives one output row per group.
   - HAVING filters groups; WHERE filters rows before grouping.
   - `COUNT(*)` counts rows; `COUNT(col)` counts non-NULL values of col.

   </blockquote>
   </details>

49. **Which SQL clause is evaluated first when a query is executed?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) ORDER BY  
   (b) FROM  
   (c) SELECT  
   (d) WHERE

   answer: b — FROM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) FROM.** The database must first know which table(s) to read, so FROM is processed first, even though SELECT is written first.

   The order in which we **write** a query is not the order in which it is **logically processed**. The database starts by loading the table(s) in FROM (and doing any JOINs), then filters rows, groups them, filters groups, and only then picks the columns in SELECT. The real execution plan may be rearranged by the query optimizer, but the result always behaves as if this logical order were followed.

   **Why the other options are wrong**

   - **(a) ORDER BY** is near the end; it sorts the final result.
   - **(c) SELECT** comes after FROM, WHERE, GROUP BY and HAVING.
   - **(d) WHERE** is second; it filters rows that FROM has already supplied.

   **Remember for the exam**

   | Step | Clause | What it does |
   |---|---|---|
   | 1 | FROM (and JOIN) | Picks the table(s) |
   | 2 | WHERE | Filters single rows |
   | 3 | GROUP BY | Makes groups |
   | 4 | HAVING | Filters groups |
   | 5 | SELECT | Picks columns, computes expressions |
   | 6 | DISTINCT | Removes duplicate rows |
   | 7 | ORDER BY | Sorts the result |
   | 8 | LIMIT / OFFSET | Cuts the result |

   - Because WHERE runs before SELECT, a column alias made in SELECT cannot be used in WHERE, but it can be used in ORDER BY.

   </blockquote>
   </details>

50. **The ______ operator is used to compare a value to a list of literals values that have been specified.** *[nipu bhai mcq 740]*  
   (a) BETWEEN  
   (b) ANY  
   (c) IN  
   (d) ALL

   answer: c — IN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IN.** The `IN` operator checks whether a value equals any value in a list that you write out, e.g. `WHERE city IN ('Dhaka', 'Khulna', 'Sylhet')`.

   `IN` is a short form of many `OR` conditions. These two queries are the same:

   ```sql
   SELECT name FROM customer
   WHERE city IN ('Dhaka', 'Khulna', 'Sylhet');

   SELECT name FROM customer
   WHERE city = 'Dhaka' OR city = 'Khulna' OR city = 'Sylhet';
   ```

   The values inside the brackets are *literals*, meaning fixed values typed in the query. The list may also come from a subquery: `WHERE id IN (SELECT ...)`.

   **Why the other options are wrong**

   - **(a) BETWEEN** compares a value with a **range** (low AND high), not with a list of separate values. The book's key is wrong here.
   - **(b) ANY** compares a value with the values returned by a **subquery** using an operator, e.g. `salary > ANY (SELECT ...)`.
   - **(d) ALL** also works with a subquery and needs the condition to be true for every returned value.

   **Remember for the exam**

   | Operator | Checks | Example |
   |---|---|---|
   | IN | Value is in a list | `dept IN ('CSE','EEE')` |
   | BETWEEN | Value is in a range (inclusive) | `age BETWEEN 18 AND 25` |
   | LIKE | Value matches a pattern | `name LIKE 'A%'` |
   | ANY / SOME | True for at least one subquery value | `x > ANY (...)` |
   | ALL | True for every subquery value | `x > ALL (...)` |

   - `= ANY (...)` means the same as `IN (...)`.

   </blockquote>
   </details>

51. **DDL is mainly used to insert, update, and delete individual records.** *[nipu bhai mcq 738]*  
   Which of the following is correct? [nipu bhai mcq 738]

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3 and 4

   answer: b — 1, 2 and 3 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 2 and 3 only.** Statements 1-3 are true; statement 4 ("DDL is mainly used to insert, update, and delete individual records") is false, because working with records is the job of DML, not DDL.

   *Note: the four statements are missing from this entry. From the book's explanation they are: (1) DDL defines database structures such as tables and schemas; (2) DML performs SELECT, INSERT, UPDATE and DELETE; (3) DML can be embedded in a host programming language; (4) DDL is mainly used to insert, update, and delete individual records.*

   **Checking each statement**

   - **Statement 1 - True.** DDL (Data Definition Language) commands such as CREATE, ALTER and DROP define and change the database **structure** (schema).
   - **Statement 2 - True.** DML (Data Manipulation Language) works on the **data**: INSERT, UPDATE, DELETE, and in many books SELECT too.
   - **Statement 3 - True.** DML can be written inside programs in languages like C or Java. This is called *embedded SQL*; the host language is the general-purpose language that holds the SQL.
   - **Statement 4 - False.** Inserting, updating and deleting records is DML work. DDL never touches individual rows.

   So only 1, 2 and 3 are correct.

   **Why the other options are wrong**

   - **(a) 1 and 2 only** leaves out the true statement 3.
   - **(c) 2, 3 and 4 only** includes the false statement 4 and drops the true statement 1.
   - **(d) 1, 2, 3 and 4** includes the false statement 4.

   **Remember for the exam**

   | Group | Full name | Commands |
   |---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE (MERGE in some books) |
   | DQL | Data Query Language | SELECT |
   | DCL | Data Control Language | GRANT, REVOKE |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT |

   - Quick test: if it changes the **shape** of a table, it is DDL; if it changes the **rows**, it is DML; if it gives or takes **permission**, it is DCL.

   </blockquote>
   </details>

52. **Count function in SQL returns the number of** *[nipu bhai mcq 739]*  
   (a) values.  
   (b) distinct values.  
   (c) groups.  
   (d) columns.

   answer: a — values.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) values.** `COUNT` is an aggregate function that returns how many values (or rows) match the query.

   An *aggregate function* takes many rows and gives back one number. `COUNT` comes in three common forms:

   ```sql
   SELECT COUNT(*) FROM emp;               -- number of rows
   SELECT COUNT(phone) FROM emp;           -- number of non-NULL phone values
   SELECT COUNT(DISTINCT dept) FROM emp;   -- number of different dept values
   ```

   In every form, the result is a count of values. It counts **distinct** values only when you write `DISTINCT` yourself.

   **Why the other options are wrong**

   - **(b) distinct values** is true only for `COUNT(DISTINCT col)`, not for COUNT in general.
   - **(c) groups** is wrong; with GROUP BY, COUNT gives the number of rows **inside each** group, not the number of groups.
   - **(d) columns** is wrong; COUNT never counts columns.

   **Remember for the exam**

   | Function | Returns | Ignores NULL? |
   |---|---|---|
   | COUNT(*) | Number of rows | No (counts all rows) |
   | COUNT(col) | Number of non-NULL values | Yes |
   | SUM(col) | Total | Yes |
   | AVG(col) | Average | Yes |
   | MAX / MIN(col) | Largest / smallest | Yes |

   </blockquote>
   </details>

53. **SELECT NULL FROM EMPLOYEE;** *[nipu bhai mcq 740]*  
   Which of the following statements are syntactically valid SQL expressions? [nipu bhai mcq 740]

   (a) 1, 2, 3 and 4 only  
   (b) 1, 3, 4 and 5 only  
   (c) 1, 2 and 5 only  
   (d) 1, 3 and 5 only

   answer: b — 1, 3, 4 and 5 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 3, 4 and 5 only.** Statements 1, 3, 4 and 5 are correct SQL; statement 2 is the odd one out because it compares with NULL using `=`, which never works.

   *Note: the five statements are missing from this entry. From the book's explanation they are, roughly: (1) a query that selects the NAME column; (2) a query with `WHERE SALARY = NULL`; (3) a query using `LIKE`; (4) a query using `BETWEEN`; (5) `SELECT NULL FROM EMPLOYEE;`.*

   **Checking each statement**

   - **Statement 1 - Valid.** Selecting a column such as `SELECT NAME FROM EMPLOYEE;` is basic SQL.
   - **Statement 2 - Wrong.** `NULL` means "unknown value". Any comparison with it using `=` gives *unknown*, never true, so `WHERE SALARY = NULL` returns no rows. The right form is `WHERE SALARY IS NULL`.
   - **Statement 3 - Valid.** `LIKE` does pattern matching, e.g. `NAME LIKE 'A%'`.
   - **Statement 4 - Valid.** `BETWEEN` checks an inclusive range, e.g. `SALARY BETWEEN 20000 AND 50000`.
   - **Statement 5 - Valid.** `SELECT NULL FROM EMPLOYEE;` is allowed. It prints one NULL value for every row of EMPLOYEE.

   One point of ambiguity: most databases will actually *accept* `SALARY = NULL` without a syntax error; it is a logical mistake, not a parse error. The book treats it as the incorrect one, which gives option (b).

   **Why the other options are wrong**

   - **(a)** includes statement 2 and leaves out statement 5.
   - **(c)** includes statement 2 and leaves out 3 and 4.
   - **(d)** leaves out the valid statement 4.

   **Remember for the exam**

   - Test for NULL with `IS NULL` / `IS NOT NULL`, never `= NULL`.
   - `NULL = NULL` is *unknown*, not true.
   - Aggregates like SUM, AVG and COUNT(col) skip NULLs; `COUNT(*)` does not.
   - Any arithmetic with NULL gives NULL: `5 + NULL` = NULL.

   </blockquote>
   </details>

54. **Consider the following DBMS operations:** *[nipu bhai mcq 738]*  
   P: Creating a new relation  
   Q: Inserting a tuple into an existing relation  
   R: Granting permission to a user  
   S: Retrieving tuples from a relation  
   T: Modifying the structure of an existing relation  
   Which of the following correctly classifies these operations?  
   (a) P–DDL, Q–DML, R–DCL, S–DML, T–DDL  
   (b) P–DML, Q–DDL, R–DCL, S–DDL, T–DML  
   (c) P–DDL, Q–DCL, R–DML, S–DML, T–DDL  
   (d) P–DCL, Q–DML, R–DDL, S–DML, T–DDL  

   answer: a — P–DDL, Q–DML, R–DCL, S–DML, T–DDL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) P–DDL, Q–DML, R–DCL, S–DML, T–DDL.** Commands that change the *structure* are DDL, commands that work on the *data rows* are DML, and commands that control *permissions* are DCL.

   SQL commands are grouped by what they act on:
   - **DDL (Data Definition Language)** defines or changes the structure (schema) of database objects. Creating a new relation is `CREATE TABLE` (P), and changing its structure is `ALTER TABLE` (T). Both are DDL.
   - **DML (Data Manipulation Language)** works on the data stored inside tables. Inserting a tuple (row) is `INSERT` (Q). Retrieving tuples is `SELECT` (S). Classic DBMS textbooks put retrieval under DML; some sources, such as GeeksforGeeks, give `SELECT` its own group called DQL (Data Query Language). Either way, S is not DDL or DCL.
   - **DCL (Data Control Language)** gives or takes away access rights. Granting permission is `GRANT` (R).

   ![Tree of SQL command types: DDL (CREATE, DROP, ALTER, TRUNCATE), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, SAVEPOINT, ROLLBACK), DQL (SELECT) and DCL (GRANT, REVOKE)](images/database-sql-command-types.webp)
   *Figure: Types of SQL commands. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) calls creating a relation DML and inserting a row DDL — both swapped; it also calls retrieval DDL and ALTER DML.
   - (c) calls INSERT a DCL command and GRANT a DML command — swapped.
   - (d) calls CREATE a DCL command and GRANT a DDL command — swapped.

   **Remember for the exam:**

   | Group | Commands |
   |---|---|
   | DDL | CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT |
   | DML | INSERT, UPDATE, DELETE (and SELECT in classic books) |
   | DQL | SELECT |
   | DCL | GRANT, REVOKE |
   | TCL | COMMIT, ROLLBACK, SAVEPOINT |

   - `TRUNCATE` is DDL (removes all rows, keeps the structure); `DELETE` is DML (removes chosen rows, can be rolled back).
   - `DROP` removes the table itself, structure and data together.

   </blockquote>
   </details>

## Normalization (41)

1. **Which normal form is considered adequate for relational database design?** *[nipu bhai mcq 340]*  
   (a) 2 NF  
   (b) 3 NF  
   (c) 4NF  
   (d) BCNF

   answer: b — 3 NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3 NF.** Third Normal Form is considered adequate for normal relational database design, because it removes most redundancy and anomalies while always allowing a lossless, dependency-preserving decomposition.

   **Why it is right**

   Each higher normal form is stricter than the one before, as the nested circles show. 3NF removes partial and transitive dependencies, which cause most insert, update and delete anomalies. A very useful property is that **any** relation can be broken into 3NF tables that are both *lossless* (joining them gives back the original data) and *dependency preserving* (every functional dependency can still be checked inside a single table). BCNF is stricter, but a BCNF decomposition may lose some dependencies. 4NF and 5NF deal with rare multivalued and join dependencies. So most practical designs stop at 3NF.

   ![Nested circles showing 1NF containing 2NF, then 3NF, BCNF, 4NF and 5NF at the centre](images/database-normal-forms-venn-diagram.webp)
   *Figure: Each normal form is a subset of the one outside it. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) 2 NF:** still allows transitive dependency, so anomalies remain.
   - **(c) 4NF:** handles multivalued dependency; stricter than needed for normal design and may not preserve all FDs.
   - **(d) BCNF:** stricter than 3NF; dependency preservation is not always possible.

   **Remember for the exam**

   - Lossless + dependency-preserving decomposition is always possible up to **3NF**.
   - Lossless decomposition is always possible up to **BCNF**, but dependency preservation is not guaranteed.
   - Every BCNF relation is in 3NF; not every 3NF relation is in BCNF.
   - A relation with only two attributes is always in BCNF.

   </blockquote>
   </details>

2. **By normalizing relations or sets of relations, one minimizes ____.** *[nipu bhai mcq 340]*  
   (a) Data  
   (b) Fields  
   (c) Redundancy  
   (d) Database

   answer: c — Redundancy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Redundancy.** Normalization splits relations into well-designed smaller relations so that the same fact is not stored many times; that is, it minimizes *redundancy*.

   **Why it is right**

   *Redundancy* means storing the same data in more than one place. For example, if a department's name and head are repeated in every employee row, the same information is copied again and again. This wastes space and causes *anomalies*:

   - **Insertion anomaly:** cannot add a new department until an employee joins it.
   - **Update anomaly:** changing the head means editing many rows; missing one leaves the data inconsistent.
   - **Deletion anomaly:** deleting the last employee also deletes the department's details.

   Normalization uses functional dependencies to split the table (e.g. into `Employee` and `Department`), so each fact is stored once.

   **Why the other options are wrong**

   - **(a) Data:** normalization keeps all the data; nothing useful is lost.
   - **(b) Fields:** the total number of fields may even grow, since key columns are repeated across tables to link them.
   - **(d) Database:** normalization does not shrink or remove the database itself.

   **Remember for the exam**

   - Goal of normalization: reduce redundancy and remove insertion, update and deletion anomalies.
   - Normalization was introduced by **E. F. Codd**.
   - *Denormalization* adds controlled redundancy back to make reads faster.
   - A good decomposition must be **lossless join**; ideally also **dependency preserving**.

   </blockquote>
   </details>

3. **When a relation is in 2NF and there is ____, it is in 3NF.** *[nipu bhai mcq 340]*  
   (a) Transitive Dependency  
   (b) No Transition Dependency  
   (c) Relational Dependency  
   (d) No Relational Dependency

   answer: b — No Transition Dependency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) No Transition Dependency.** A relation is in 3NF when it is already in 2NF and has no *transitive dependency* ("transition dependency" in the option is a misspelling of this).

   A *functional dependency* (FD) X → Y means: if you know X, you know exactly one value of Y. A *transitive dependency* is a chain like `StudentID → DeptID → DeptName`. Here DeptName depends on the key only *through* another non-key column, DeptID. This causes repeated data: the department name is stored again for every student of that department. 3NF removes such chains by moving `DeptID, DeptName` into a separate table.

   Why the other options are wrong:

   - **(a) Transitive Dependency** — this is exactly what 3NF forbids, so having it keeps the table out of 3NF.
   - **(c) Relational Dependency** — not a standard term in normalization.
   - **(d) No Relational Dependency** — also not a standard term; it does not define any normal form.

   **Remember for the exam**

   - 1NF removes multi-valued (non-atomic) cells.
   - 2NF = 1NF + no *partial* dependency.
   - 3NF = 2NF + no *transitive* dependency.
   - BCNF = for every FD X → Y, X must be a superkey.
   - Formal 3NF test: for every non-trivial FD X → A, either X is a superkey or A is a prime attribute (part of some candidate key).

   </blockquote>
   </details>

4. **What is TRUE about the First Normal Form (1NF)?** *[nipu bhai mcq 340]*  
   (a) If a relation contains an atomic value, it will be 1NF.  
   (b) A table attribute cannot contain more than one value, according to this rule.  
   (c) A single-valued attribute can only be stored in it.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** All three statements describe the same rule of First Normal Form: every cell of the table must hold one single, indivisible value.

   An *atomic value* is a value that cannot be split further in the table's meaning — for example, one phone number, not "0171..., 0181..." in the same cell. A relation is in 1NF when every attribute (column) holds only such single values and there are no repeating groups. If a student has two phone numbers, 1NF says store them in two rows (or a separate table), not in one cell.

   Why each statement is true:

   - **(a)** A relation whose attributes hold only atomic values is, by definition, in 1NF.
   - **(b)** "An attribute cannot contain more than one value" is the same rule said the other way round.
   - **(c)** "Only single-valued attributes can be stored" is again the same rule.

   Since (a), (b) and (c) are all correct, (d) is the answer.

   **Remember for the exam**

   - 1NF is the base of all other normal forms: a table must be in 1NF before it can be in 2NF, 3NF or BCNF.
   - 1NF problems: multi-valued attributes, composite attributes stored as one string, repeating groups (Phone1, Phone2, Phone3 columns).
   - A table in 1NF can still have partial and transitive dependencies — those are fixed by 2NF and 3NF.
   - Every relation in the pure relational model is in 1NF by definition.

   </blockquote>
   </details>

5. **What is TRUE about the Second Normal Form (2NF)?** *[nipu bhai mcq 340]*  
   (a) Relational must belong to 1NF in the 2NF.  
   (b) All attributes other than the primary key are fully functional in the second normal form  
   (c) Both A and B  
   (d) None of the above

   answer: c — Both A and B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both A and B.** 2NF has two conditions: the relation must already be in 1NF, and every non-key attribute must be *fully* functionally dependent on the primary key.

   *Full functional dependency* means a non-key column depends on the **whole** key, not on just a part of it. This only matters when the key is *composite* (made of two or more columns). Example: in `Enroll(StudentID, CourseID, CourseName)`, the key is (StudentID, CourseID), but `CourseName` depends on `CourseID` alone. That is a *partial dependency*, so the table is not in 2NF. The fix is to move `CourseID, CourseName` into its own `Course` table.

   Why the other options are wrong:

   - **(a) alone** and **(b) alone** each state only half of the definition; both conditions are needed together.
   - **(d) None of the above** — wrong, because both statements are true.

   **Remember for the exam**

   - Partial dependency = non-prime attribute depends on a *proper part* of a candidate key.
   - If every candidate key has a single column, a 1NF table is automatically in 2NF.
   - A *prime attribute* is a column that is part of some candidate key; a *non-prime attribute* is not part of any candidate key.
   - 2NF does not remove transitive dependency — that is the job of 3NF.

   </blockquote>
   </details>

6. **What is TRUE about the Third Normal Form (3NF)?** *[nipu bhai mcq 340]*  
   (a) When a relation is in 2NF and does not contain transitive partial dependencies, it will be in 3NF.  
   (b) Data duplication is reduced by using 3NF.  
   (c) It helps maintain the integrity of the data.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** 3NF means the relation is in 2NF and has no transitive dependency; because of this it stores less duplicate data and keeps data consistent.

   A *transitive dependency* is when a non-key column depends on another non-key column, e.g. `EmpID → DeptID → DeptName`. In such a table the department name is repeated for every employee of that department. If the name changes, many rows must be changed, and a missed row makes the data inconsistent (an *update anomaly*). 3NF splits the table so each fact is stored once.

   Why each statement is true:

   - **(a)** This is the definition of 3NF (2NF + no transitive dependency). The phrase "transitive partial dependencies" is loose wording, but the intended meaning is correct.
   - **(b)** Removing transitive dependencies removes repeated data, so duplication is reduced.
   - **(c)** With each fact stored in one place, update, insert and delete anomalies drop, so *data integrity* (correctness and consistency of data) is better kept.

   **Remember for the exam**

   - 3NF formal rule: for every non-trivial FD X → A, X is a superkey **or** A is a prime attribute.
   - BCNF drops the "or A is prime" part, so BCNF is stricter than 3NF.
   - A 3NF decomposition that is both lossless and dependency preserving always exists; for BCNF it may not.
   - Most practical database designs stop at 3NF or BCNF.

   </blockquote>
   </details>

7. **If every non key attribute is functionally dependent on the primary key, then the relation will be in** *[nipu bhai mcq 341]*  
   (a) First normal form  
   (b) Second normal form.  
   (c) Third normal form  
   (d) Fourth normal form

   answer: b — Second normal form.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Second normal form.** The statement says every non-key attribute depends (fully) on the primary key. That is exactly the 2NF condition — no partial dependency. It says nothing about transitive dependency, so 3NF is not guaranteed.

   Think of it this way. 2NF only asks: "Does every non-key column depend on the **whole** key?" 3NF asks one more thing: "Does any non-key column depend on **another non-key** column?" The question only answers the first.

   Example: `R(A, B, C)` with key A and FDs `A → B`, `B → C`.

   - Every non-key attribute (B and C) depends on the key A — B directly, C through B. So the given condition holds.
   - There is no partial dependency (the key has one column), so R **is** in 2NF.
   - But `B → C` is a non-key → non-key dependency, a transitive dependency, so R is **not** in 3NF.

   So the condition guarantees 2NF, not 3NF.

   Why the other options are wrong:

   - **(a) First normal form** — true but not the best answer; the condition gives more than 1NF.
   - **(c) Third normal form** — would also need "no transitive dependency", which the statement does not promise.
   - **(d) Fourth normal form** — needs BCNF plus no multivalued dependency; far beyond the given condition.

   **Remember for the exam**

   - "Fully functionally dependent on the primary key" → **2NF**.
   - "Depends on the key, the whole key, and nothing but the key" → **3NF**.
   - "Every determinant is a candidate key" → **BCNF**.
   - "No multivalued dependency" → **4NF**; "no join dependency" → **5NF**.

   </blockquote>
   </details>

8. **Given the functional dependencies: X → W, X → Y, Y → Z and Z → PQ. Which of the following does not hold good?** *[nipu bhai mcq 341]*  
   (a) X→ Z  
   (b) W → Z  
   (c) X → WY  
   (d) None of these

   answer: b — W → Z  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) W → Z.** Nothing in the given FDs starts from W, so W cannot determine Z. Both X → Z and X → WY can be derived, so they hold.

   To check whether an FD P → Q holds, find the *attribute closure* P⁺ — the set of all attributes that P can determine using the given FDs — and see if Q is inside it.

   Given: `X → W`, `X → Y`, `Y → Z`, `Z → PQ`.

   - Step 1: X⁺ starts as {X}.
   - Step 2: X → W and X → Y give {X, W, Y}.
   - Step 3: Y → Z gives {X, W, Y, Z}.
   - Step 4: Z → PQ gives X⁺ = {X, W, Y, Z, P, Q}.
   - Step 5: W⁺ = {W} only, because no FD has W on its left side.

   Why each option is right or wrong:

   - **(a) X → Z** holds — Z is in X⁺ (by transitivity: X → Y and Y → Z).
   - **(b) W → Z** does **not** hold — Z is not in W⁺ = {W}.
   - **(c) X → WY** holds — by the union rule, X → W and X → Y give X → WY.
   - **(d) None of these** — wrong, because (b) does not hold.

   **Remember for the exam — Armstrong's axioms**

   | Rule | Statement |
   |---|---|
   | Reflexivity | If Y ⊆ X, then X → Y |
   | Augmentation | If X → Y, then XZ → YZ |
   | Transitivity | If X → Y and Y → Z, then X → Z |
   | Union (derived) | If X → Y and X → Z, then X → YZ |
   | Decomposition (derived) | If X → YZ, then X → Y and X → Z |
   | Pseudo-transitivity (derived) | If X → Y and WY → Z, then WX → Z |

   </blockquote>
   </details>

9. **For a database relation A(a, b, c, d) where the domains of a, b, c and d include only atomic values, only the following functional dependencies and those that can be inferred from them hold. a → c, b → d. The relation is in** *[nipu bhai mcq 341]*  
   (a) First normal form but not in second normal form  
   (b) Second normal form but not in third normal form  
   (c) Third normal form.  
   (d) None of the above

   answer: a — First normal form but not in second normal form  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) First normal form but not in second normal form.** The only candidate key is `ab`, and both `a → c` and `b → d` are partial dependencies, so 2NF fails. All values are atomic, so 1NF holds.

   Step 1 — find the key. a and b never appear on the right side of any FD, so every key must contain both. (ab)⁺ = {a, b} + c (from a → c) + d (from b → d) = {a, b, c, d}. So `ab` is the only candidate key.

   Step 2 — check 1NF. The question says all domains hold only atomic values, so R is in 1NF.

   Step 3 — check 2NF. The non-prime attributes are c and d. `c` depends only on `a`, which is a part of the key; `d` depends only on `b`, also a part of the key. These are *partial dependencies*, so R is **not** in 2NF.

   Why the other options are wrong:

   - **(b) 2NF but not 3NF** — R is not even in 2NF.
   - **(c) 3NF** — impossible, because 3NF needs 2NF first.
   - **(d) None of the above** — wrong, because (a) is exactly right.

   **Remember for the exam**

   - Quick key trick: an attribute that never appears on the right side of any FD must be in **every** candidate key.
   - Partial dependency appears only when the candidate key is composite.
   - Fix: decompose into `R1(a, c)`, `R2(b, d)`, `R3(a, b)` — every table is now in BCNF.
   - This question is from GATE CS 1997.

   </blockquote>
   </details>

10. **Third normal form is inadequate in situations where the relation** *[nipu bhai mcq 341]*  
   (a) Has multiple candidate keys  
   (b) Has candidate keys that are composite  
   (c) Has overlapped candidate keys  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** 3NF is not enough when a relation has more than one candidate key, the keys are composite, and the keys overlap (share a column). This gap is why BCNF was introduced.

   A *candidate key* is a minimal set of columns that identifies each row uniquely. 3NF allows an FD X → A where X is not a superkey, as long as A is a *prime attribute* (part of some candidate key). When several composite keys overlap, such FDs can still cause repeated data and anomalies, yet 3NF does not catch them. BCNF closes the gap by requiring the left side of every non-trivial FD to be a superkey.

   Example: `Teach(Student, Subject, Teacher)` with `Teacher → Subject` and `(Student, Subject) → Teacher`. Keys are (Student, Subject) and (Student, Teacher) — multiple, composite and overlapping. The table is in 3NF (Subject is prime) but not in BCNF (Teacher is not a superkey).

   Why picking one option alone is not enough:

   - **(a), (b), (c)** each name one part of the same situation; textbooks (Korth, Navathe) list all three together, so (d) is the answer.

   **Remember for the exam**

   - If a relation has only one candidate key, 3NF and BCNF are the same.
   - BCNF is also called "3.5NF".
   - Every BCNF relation is in 3NF, but not every 3NF relation is in BCNF.
   - BCNF decomposition is always lossless but may not preserve all dependencies.

   </blockquote>
   </details>

11. **If a relation scheme is in BCNF, then it is also in** *[nipu bhai mcq 342]*  
   (a) First normal form  
   (b) Second normal form  
   (c) Third normal form  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Normal forms are nested: each higher form includes all the rules of the lower ones. So a BCNF relation is automatically in 3NF, 2NF and 1NF.

   Each normal form is defined as "the previous form + one more rule". 2NF = 1NF + no partial dependency. 3NF = 2NF + no transitive dependency. BCNF = for every non-trivial FD X → Y, X is a superkey — and this rule is stronger than the 3NF rule, so it also removes partial and transitive dependencies. Because BCNF is more restrictive, any relation that passes BCNF also passes every weaker test.

   ![Venn diagram of nested normal forms: 1NF contains 2NF, which contains 3NF, then BCNF, 4NF and 5NF at the centre](images/database-normal-forms-venn-diagram.webp)
   *Figure: Normal forms are nested — every inner form is also in all outer forms. Source: GeeksforGeeks.*

   Why picking only one option is incomplete:

   - **(a) 1NF**, **(b) 2NF**, **(c) 3NF** — each is true, but each alone leaves out the other two. (d) covers all.

   **Remember for the exam**

   - Order from weakest to strongest: 1NF → 2NF → 3NF → BCNF → 4NF → 5NF → 6NF (DKNF is also defined as an ideal form).
   - The reverse is not true: a 3NF relation need not be in BCNF.
   - A relation with only two attributes is always in BCNF.
   - 4NF deals with multivalued dependency; 5NF (also called PJNF) deals with join dependency.

   </blockquote>
   </details>

12. **For relation R(A, B, C, D, E, F) the set of FD's are [A → BC, B → CD, C → DE, D → EF, E → FA] What is the candidate key for R?** *[nipu bhai mcq 342]*  
   (a) A  
   (b) C  
   (c) D  
   (d) F

   answer: a — A  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A** (as the book expects). A⁺ contains every attribute, so A is a candidate key. Note: C and D are candidate keys as well, so options (b) and (c) are also correct — the question is badly framed. Only F is definitely not a key.

   To test a candidate key, compute its *closure* (everything it determines). If the closure is all of R and the set is minimal (a single attribute is always minimal), it is a candidate key.

   FDs: `A → BC`, `B → CD`, `C → DE`, `D → EF`, `E → FA`.

   - A⁺: A → B, C; B → D; C → E; D → F. So A⁺ = {A, B, C, D, E, F}. **Key.**
   - C⁺: C → D, E; D → F; E → A; A → B. So C⁺ = all. **Key.**
   - D⁺: D → E, F; E → A; A → B, C. So D⁺ = all. **Key.**
   - F⁺: no FD starts with F, so F⁺ = {F}. **Not a key.**
   - In fact B⁺ and E⁺ are also all of R, so A, B, C, D and E are all candidate keys.

   Why the options stand as they do:

   - **(a) A** — a candidate key; the book's intended answer.
   - **(b) C** and **(c) D** — also candidate keys, so the question has more than one correct option.
   - **(d) F** — wrong; F determines nothing else.

   **Remember for the exam**

   - *Super key*: any set whose closure is all attributes. *Candidate key*: a minimal super key. *Primary key*: the one candidate key chosen by the designer.
   - When FDs form a cycle (A → … → E → A), every attribute in the cycle tends to be a key.
   - An attribute that never appears on any right-hand side must be in every key.

   </blockquote>
   </details>

13. **A set of FDs is given for a relation R(A, B, C, D, E, F, G): (A → B, BC → DE, AEF → G). What is the closure of {A, C}+ under this set?** *[nipu bhai mcq 342]*  
   (a) A, B, C  
   (b) A, B, C, D  
   (c) A, B, C, D, E, F  
   (d) A, B, C, D, E

   answer: d — A, B, C, D, E  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A, B, C, D, E.** Starting from {A, C} and applying the FDs repeatedly adds B, then D and E. G cannot be added because F is never reached.

   The *closure* {A, C}⁺ is the set of all attributes that A and C together can determine. Algorithm: start with the set itself, then keep applying any FD whose left side is fully inside the set, until nothing new is added.

   FDs: `A → B`, `BC → DE`, `AEF → G`.

   - Step 1: start with {A, C}.
   - Step 2: A → B is usable (A is in the set). Set = {A, B, C}.
   - Step 3: BC → DE is usable (B and C are in the set). Set = {A, B, C, D, E}.
   - Step 4: AEF → G needs F, but F is not in the set and no FD produces F. Stop.

   So {A, C}⁺ = {A, B, C, D, E}.

   Why the other options are wrong:

   - **(a) A, B, C** — stops too early; BC → DE still applies.
   - **(b) A, B, C, D** — misses E, which comes with D from BC → DE.
   - **(c) A, B, C, D, E, F** — F is never derived; nothing determines F.

   **Remember for the exam**

   - If X⁺ contains all attributes, X is a super key.
   - Closure is used to: test whether an FD holds (Y ⊆ X⁺?), find candidate keys, and check equivalence of two FD sets.
   - Attributes that appear on no right side (here A, C, F) must be in every candidate key — so the key of this R must include A, C and F; (ACF)⁺ = all, so ACF is the candidate key.

   </blockquote>
   </details>

14. **Relation R has attributes A, B, C, D, E, F, G, H, I, J and satisfies FD's: ABD → E, C → J, AB → G, CI → I, B → F, G → HI. Find candidate key** *[nipu bhai mcq 343]*  
   (a) A, B, C. I  
   (b) A, B, C, D, G  
   (c) A, B, C, D, E  
   (d) A, B, C, D

   answer: d — A, B, C, D  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A, B, C, D.** (ABCD)⁺ gives all ten attributes, and A, B, C and D are each required, so ABCD is the (only) candidate key.

   FDs: `ABD → E`, `C → J`, `AB → G`, `CI → I`, `B → F`, `G → HI`.

   Step 1 — find attributes that never appear on a right side: A, B, C, D. They cannot be derived, so every candidate key must contain all four.

   Step 2 — compute (ABCD)⁺:

   - Start {A, B, C, D}.
   - ABD → E adds E; C → J adds J; AB → G adds G; B → F adds F.
   - G → HI adds H and I.
   - Result: {A, B, C, D, E, F, G, H, I, J} = all of R.

   Step 3 — ABCD is minimal, because removing any of A, B, C, D leaves an attribute that nothing can produce. So it is a candidate key, and it is the only one.

   Why the other options are wrong:

   - **(a) A, B, C, I** — misses D, and D cannot be derived, so its closure never contains D.
   - **(b) A, B, C, D, G** — a super key, but not minimal (G is already derived from AB).
   - **(c) A, B, C, D, E** — also a super key with an extra attribute E (from ABD).

   **Remember for the exam**

   - Candidate key = minimal super key; adding any attribute to a candidate key gives a super key, not a candidate key.
   - `CI → I` is a *trivial* FD (the right side is inside the left side), so it gives no new information.
   - Non-prime attributes here (E, F, G, H, I, J) depend on parts of the key (e.g. B → F), so this relation is not even in 2NF.

   </blockquote>
   </details>

15. **Consider the relation R with four attributes A, B, C and D the functional dependencies {(A, B) → (C, D) and C → D}. Which of the following statements is/are correct?** *[nipu bhai mcq 343]*  
   (a) C is key for relation R  
   (b) R is in 3 NF  
   (c) Functional dependency C → D violates 3 NF  
   (d) R is in BCNF

   answer: c — Functional dependency C → D violates 3 NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Functional dependency C → D violates 3NF.** The only candidate key is AB. In C → D, C is not a superkey and D is not a prime attribute, so the 3NF rule is broken.

   Step 1 — key: A and B never appear on a right side, and (AB)⁺ = {A, B, C, D}. So AB is the only candidate key. Prime attributes: A, B. Non-prime: C, D.

   Step 2 — 2NF: no non-prime attribute depends on only A or only B, so R is in 2NF.

   Step 3 — 3NF test for C → D: for every non-trivial FD X → Y, either X must be a superkey or Y must be prime. Here C⁺ = {C, D}, so C is not a superkey, and D is not prime. Both conditions fail, so C → D violates 3NF. It is a *transitive dependency*: AB → C → D.

   Why the other options are wrong:

   - **(a) C is key** — wrong; C⁺ = {C, D} does not include A and B.
   - **(b) R is in 3NF** — wrong; C → D breaks 3NF.
   - **(d) R is in BCNF** — wrong; BCNF is stricter than 3NF, and R is not even in 3NF.

   **Remember for the exam**

   - Fix: decompose into `R1(A, B, C)` and `R2(C, D)`. Both are in BCNF, and the join on C is lossless because C is the key of R2.
   - A non-key → non-key FD is the typical sign of a 3NF violation.
   - A part-of-key → non-key FD is the typical sign of a 2NF violation.

   </blockquote>
   </details>

16. **Consider a relation schema R= (A, B, C, D, E, F, G, H, I) on which the following functional dependency hold (ABD → E, AB → G, B → F, C → J, CJ → I. G → H) then what are the candidate keys of R?** *[nipu bhai mcq 343]*  
   (a) A, B, C, D  
   (b) A, B, G, F  
   (c) A, B, C, I  
   (d) A, B, C

   answer: a — A, B, C, D  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A, B, C, D.** A, B, C and D never appear on the right side of any FD, so every key must contain them, and (ABCD)⁺ covers every attribute of R.

   Note: the FDs mention J, but J is not listed in R. Whether J is counted or not, the answer is the same: C → J and CJ → I together give C → I.

   FDs: `ABD → E`, `AB → G`, `B → F`, `C → J`, `CJ → I`, `G → H`.

   Compute (ABCD)⁺:

   - Start {A, B, C, D}.
   - ABD → E adds E; AB → G adds G; B → F adds F.
   - C → J adds J; then CJ → I adds I.
   - G → H adds H.
   - Result: {A, B, C, D, E, F, G, H, I} (+ J) = every attribute of R.

   ABCD is minimal, because none of A, B, C, D can be produced by any FD.

   Why the other options are wrong:

   - **(b) A, B, G, F** — misses C and D, which nothing can derive.
   - **(c) A, B, C, I** — misses D, so D (and E) are never reached.
   - **(d) A, B, C** — misses D as well.

   **Remember for the exam**

   - First list the attributes that appear on **no** right-hand side; they form the core of every candidate key.
   - If the core's closure already covers all attributes, the core is the **only** candidate key.
   - This is the same pattern as GATE-style "find the candidate key" questions: always check minimality after finding a super key.

   </blockquote>
   </details>

17. **Which statement is not true for functional dependency?** *[nipu bhai mcq 369]*  
   (a) A functional dependency is denoted as X→Y  
   (b) foundation of database normalization  
   (c) describes a relationship between two sets  
   (d) a many-to-many relationship is a functional dependency

   answer: d — a many-to-many relationship is a functional dependency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) a many-to-many relationship is a functional dependency.** This is false. In an FD X → Y, each value of X maps to exactly **one** value of Y. A many-to-many relationship lets one value map to many values, so it cannot be an FD.

   A *functional dependency* (FD) is a constraint between two sets of attributes in a relation. X → Y means: whenever two rows have the same X value, they must also have the same Y value. X is called the *determinant* and Y the *dependent*. Example: `RollNo → Name` — one roll number always gives one name. But `Student ↔ Course` is many-to-many: one student takes many courses, so `Student → Course` does not hold.

   Why the other statements are true:

   - **(a)** X → Y is the standard notation of an FD.
   - **(b)** FDs are the foundation of normalization; 2NF, 3NF and BCNF are all defined using FDs.
   - **(c)** An FD describes a relationship between two sets of attributes (X and Y).

   **Remember for the exam**

   - *Trivial FD*: Y ⊆ X (e.g. AB → A). *Non-trivial FD*: Y is not a subset of X.
   - *Fully functional dependency*: Y depends on the whole X, not on any proper subset.
   - *Multivalued dependency* X →→ Y: one X value gives a **set** of Y values; it is the basis of 4NF.
   - FD rules (Armstrong's axioms): reflexivity, augmentation, transitivity.

   </blockquote>
   </details>

18. **Tables in second normal form (2NF):** *[nipu bhai mcq 370]*  
   (a) Eliminate all hidden dependencies  
   (b) Eliminate the possibility of a insertion anomalies  
   (c) Have a composite key  
   (d) Have all non key fields depend on the whole primary key

   answer: d — Have all non key fields depend on the whole primary key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Have all non key fields depend on the whole primary key.** That is the 2NF rule: no *partial dependency*, so no non-key field depends on only part of a composite key.

   Example: `OrderLine(OrderID, ProductID, Qty, ProductName)` with key (OrderID, ProductID). `Qty` depends on both columns — fine. `ProductName` depends only on `ProductID` — a partial dependency. To reach 2NF, move `ProductName` into a `Product(ProductID, ProductName)` table. Now every non-key field in each table depends on the whole key.

   Why the other options are wrong:

   - **(a) Eliminate all hidden dependencies** — no; transitive dependencies can still remain in 2NF (removed only in 3NF), and multivalued ones remain until 4NF.
   - **(b) Eliminate insertion anomalies** — no; a 2NF table with a transitive dependency still has insertion, update and deletion anomalies.
   - **(c) Have a composite key** — not required. A table with a single-column key is in 2NF automatically once it is in 1NF.

   **Remember for the exam**

   - 2NF only matters for tables with a composite candidate key.
   - *Insertion anomaly*: cannot add a fact without unrelated data. *Update anomaly*: the same fact must be changed in many rows. *Deletion anomaly*: deleting a row loses an unrelated fact.
   - 3NF removes transitive dependency; BCNF requires every determinant to be a candidate key.

   </blockquote>
   </details>

19. **Functional Dependencies are the types of constraints that are based on** *[nipu bhai mcq 370], [nipu bhai mcq 743]*  
   (a) Key  
   (b) Key revisited  
   (c) Superset key  
   (d) None of the mentioned

   answer: a — Key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Key.** A functional dependency is a generalisation of the idea of a key. A key says "these columns decide the whole row"; an FD says "these columns decide some other columns".

   If K is a key of relation R, then K → (all attributes of R). So a key constraint is just a special FD whose right side is the whole relation. FDs widen this idea: X → Y can hold even when X is not a key (for example `DeptID → DeptName` inside an Employee table). This is why textbooks such as Korth describe FDs as constraints based on, and extending, the notion of keys. This MCQ appears in Sanfoundry's DBMS set with answer "Key".

   Why the other options are wrong:

   - **(b) Key revisited** — not a database term; it is a distractor.
   - **(c) Superset key** — not a standard term (the real term is *super key*); FDs are not defined from it.
   - **(d) None of the mentioned** — wrong, because (a) is correct.

   **Remember for the exam**

   - *Super key*: any set of attributes that uniquely identifies a row.
   - *Candidate key*: a minimal super key. *Primary key*: the chosen candidate key (no NULLs).
   - X is a super key of R exactly when X → R (X⁺ = all attributes).
   - FDs are used to find keys, test normal forms, and check lossless and dependency-preserving decompositions.

   </blockquote>
   </details>

20. **The primary purpose of normalizing a database is to:** *[nipu bhai mcq 370]*  
   (a) Reduce the database size  
   (b) Increase query speed  
   (c) Reduce data redundancy and improve data integrity  
   (d) Simplify security management

   answer: c — Reduce data redundancy and improve data integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Reduce data redundancy and improve data integrity.** Normalization splits data into well-structured tables so each fact is stored once. That removes duplicate data and keeps the data correct and consistent.

   *Data redundancy* means the same fact stored in many places. *Data integrity* means the data stays accurate and consistent. When a customer's address is stored in every order row, changing it needs many updates, and missing one makes the data disagree with itself (an *anomaly*). Normalization stores the address once in a Customer table and links orders to it with a key.

   Why the other options are wrong:

   - **(a) Reduce the database size** — this can happen as a side effect, but it is not the main goal.
   - **(b) Increase query speed** — often the opposite; more tables mean more joins, which can slow reads. (That is why *denormalization* exists.)
   - **(d) Simplify security management** — security is handled by users, roles and privileges (GRANT/REVOKE), not by normalization.

   **Remember for the exam**

   - Normalization was introduced by **E. F. Codd** (1NF in 1970; 2NF and 3NF in 1971; BCNF with Boyce in 1974).
   - It removes three anomalies: **insertion, update, deletion**.
   - Normalization is done by **decomposition**, which must be **lossless** (no data lost on join) and ideally **dependency preserving**.
   - Denormalization adds redundancy back on purpose to speed up reads.

   </blockquote>
   </details>

21. **A table is in 3NF if it is in 2NF and if it has no ___________** *[nipu bhai mcq 372]*  
   (a) Functional Dependencies  
   (b) Transitive Dependencies  
   (c) Trivial Functional Dependency  
   (d) Multivalued Dependencies

   answer: b — Transitive Dependencies  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Transitive Dependencies.** A table is in 3NF when it is in 2NF and no non-key attribute depends on the key through another non-key attribute.

   A *transitive dependency* is a chain A → B → C, where A is the key and B and C are non-key columns. Example: `Student(RollNo, HallID, HallName)` — `RollNo → HallID` and `HallID → HallName`, so HallName depends on RollNo only through HallID. The hall name repeats for every student of that hall. Splitting into `Student(RollNo, HallID)` and `Hall(HallID, HallName)` puts the table in 3NF.

   Why the other options are wrong:

   - **(a) Functional Dependencies** — every table with a key has FDs (the key determines every column), so 3NF cannot forbid them.
   - **(c) Trivial Functional Dependency** — trivial FDs like AB → A always hold and cause no problem.
   - **(d) Multivalued Dependencies** — these are removed in 4NF, not 3NF.

   **Remember for the exam**

   - Formal 3NF rule: for every non-trivial FD X → A, X is a superkey **or** A is a prime attribute.
   - Codd's phrase: every non-key attribute must depend on "the key, the whole key, and nothing but the key".
   - 2NF → no partial dependency; 3NF → no transitive dependency; BCNF → every determinant is a candidate key; 4NF → no multivalued dependency.

   </blockquote>
   </details>

22. **Which normal form is concerned with removing partial dependency between columns of a database table?** *[nipu bhai mcq 372]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: b — 2NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2NF.** Second Normal Form removes *partial dependency* — a non-key column that depends on only part of a composite key.

   A partial dependency can only exist when the key has two or more columns. Example: in `Result(StudentID, SubjectCode, Marks, SubjectName)`, the key is (StudentID, SubjectCode). `SubjectName` depends on `SubjectCode` alone, which is half of the key. 2NF fixes it by moving `SubjectName` to a `Subject(SubjectCode, SubjectName)` table.

   Why the other options are wrong:

   - **(a) 1NF** — deals with atomic values and repeating groups, not dependencies between columns.
   - **(c) 3NF** — removes *transitive* dependency (non-key → non-key).
   - **(d) BCNF** — requires every determinant to be a superkey; it handles anomalies left after 3NF, such as overlapping candidate keys.

   **Remember for the exam**

   | Normal form | Condition (on top of the previous form) | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups, multi-valued cells |
   | 2NF | No non-key attribute depends on only part of a candidate key | Partial dependency |
   | 3NF | No non-key attribute depends on another non-key attribute | Transitive dependency |
   | BCNF | For every non-trivial FD X → Y, X is a superkey | Anomalies from overlapping candidate keys |
   | 4NF | No non-trivial multivalued dependency | Multivalued dependency |
   | 5NF | No non-trivial join dependency | Join dependency |

   </blockquote>
   </details>

23. **The ____________ normalization introduced by Chris Date, Hugh Darwen, and Nikos Lorentzos.** *[nipu bhai mcq 372]*  
   (a) Third  
   (b) Fourth  
   (c) Fifth  
   (d) Sixth

   answer: d — Sixth  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Sixth.** Sixth Normal Form (6NF) was defined by C. J. Date, Hugh Darwen and Nikos Lorentzos in their book *Temporal Data and the Relational Model* (2003).

   A relation is in 6NF when it cannot be split any further without losing information — every *join dependency* it has is trivial. In practice, a 6NF table holds a key plus at most one other attribute. The authors designed it for *temporal data* — data with time intervals, like "this employee had this salary from date X to date Y" — so that each fact can change over time on its own.

   Why the other options are wrong:

   - **(a) Third** — defined by E. F. Codd in 1971.
   - **(b) Fourth** — defined by Ronald Fagin in 1977 (multivalued dependency).
   - **(c) Fifth** — defined by Ronald Fagin in 1979 (join dependency, also called PJNF).

   **Remember for the exam**

   | Normal form | Introduced by | Year |
   |---|---|---|
   | 1NF | E. F. Codd | 1970 |
   | 2NF, 3NF | E. F. Codd | 1971 |
   | BCNF | Raymond Boyce and E. F. Codd | 1974 |
   | 4NF | Ronald Fagin | 1977 |
   | 5NF (PJNF) | Ronald Fagin | 1979 |
   | DKNF | Ronald Fagin | 1981 |
   | 6NF | Date, Darwen, Lorentzos | 2003 |

   - 6NF is used in some data warehouses (e.g. Anchor Modeling).

   </blockquote>
   </details>

24. **False statement for normalization-** *[nipu bhai mcq 372]*  
   (a) Normalization organizes data into multiple tables based on logical relationships, making the database more manageable and understandable.  
   (b) Normalization aims to eliminate duplicate data  
   (c) Minimize redundancy and improve data integrity  
   (d) It doesn’t follow a series of guidelines

   answer: d — It doesn’t follow a series of guidelines  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) It doesn't follow a series of guidelines.** This is false. Normalization follows a clear step-by-step set of rules called *normal forms* (1NF, 2NF, 3NF, BCNF, 4NF, 5NF).

   Normalization is a systematic design process. You start with one big table, check it against 1NF, then 2NF, then 3NF and so on, and at each step you split the table to remove one kind of problem (non-atomic values, partial dependency, transitive dependency …). Each normal form is a guideline with an exact test, so the process is anything but guideline-free.

   Why the other statements are true:

   - **(a)** Normalization splits data into several related tables linked by keys, which makes the design easier to manage and understand.
   - **(b)** A main aim is removing duplicate data.
   - **(c)** Less redundancy means fewer anomalies, so data integrity improves.

   **Remember for the exam**

   - Normalization works by **decomposition** (splitting a relation into smaller ones).
   - A good decomposition is **lossless** (joining the parts gives back exactly the original rows) and **dependency preserving** (every FD can still be checked inside one table).
   - Normalization removes **insertion, update and deletion** anomalies.
   - The opposite process, **denormalization**, adds controlled redundancy to speed up reads.

   </blockquote>
   </details>

25. **Which normal form is concerned with removing transitive dependency?** *[nipu bhai mcq 374]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: c — 3NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3NF.** Third Normal Form removes *transitive dependency*, where a non-key column depends on another non-key column instead of directly on the key. (3NF is **not** the highest normal form — BCNF, 4NF, 5NF and 6NF come after it.)

   Example: `Employee(EmpID, DeptID, DeptLocation)` has `EmpID → DeptID` and `DeptID → DeptLocation`. DeptLocation reaches the key only through DeptID, which is a transitive dependency. Storing the location in every employee row wastes space and causes update anomalies. 3NF splits it into `Employee(EmpID, DeptID)` and `Dept(DeptID, DeptLocation)`.

   Why the other options are wrong:

   - **(a) 1NF** — makes values atomic; does not deal with dependencies.
   - **(b) 2NF** — removes *partial* dependency (non-key depends on part of a composite key).
   - **(d) BCNF** — goes further than 3NF: every determinant must be a superkey. It is not the form "concerned with removing transitive dependency"; that is the textbook description of 3NF.

   **Remember for the exam**

   | Normal form | Condition (on top of the previous form) | Removes |
   |---|---|---|
   | 1NF | Every cell holds one atomic value | Repeating groups, multi-valued cells |
   | 2NF | No non-key attribute depends on only part of a candidate key | Partial dependency |
   | 3NF | No non-key attribute depends on another non-key attribute | Transitive dependency |
   | BCNF | For every non-trivial FD X → Y, X is a superkey | Anomalies from overlapping candidate keys |
   | 4NF | No non-trivial multivalued dependency | Multivalued dependency |
   | 5NF | No non-trivial join dependency | Join dependency |

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A is a candidate key.** A⁺ contains all five attributes and A is a single attribute, so A is a candidate key (in fact the only one).

   Step 1 — closure of A:

   - Start {A}.
   - A → BC adds B and C.
   - B → D adds D.
   - CD → E adds E (both C and D are now in the set).
   - So A⁺ = {A, B, C, D, E}. A is a super key and, being a single attribute, it is minimal, so A is a candidate key. A never appears on a right side, so every key must contain A — A is the **only** candidate key.

   Step 2 — normal form:

   - Prime attribute: A. Non-prime: B, C, D, E.
   - 2NF: the key has one column, so a partial dependency is impossible. R **is** in 2NF.
   - 3NF: in B → D, B is not a superkey and D is not prime. So R is **not** in 3NF (and so not in BCNF).

   Why the other options are wrong:

   - **(b) {A, C} is a candidate key** — {A, C} is a super key but not minimal, because A alone is a key.
   - **(c) R is in 3NF but not in BCNF** — R is not even in 3NF (B → D and CD → E violate it).
   - **(d) R is not in 2NF** — false; with a single-attribute key there is no partial dependency.

   **Remember for the exam**

   - A relation whose every candidate key is a single attribute is always in 2NF (if it is in 1NF).
   - Super key = closure is everything; candidate key = minimal super key.
   - 3NF violation sign: non-key → non-key FD (here B → D).

   </blockquote>
   </details>

27. **Which of the following is the primary objective of performing Denormalization in a database?** *[nipu bhai mcq 376]*  
   (a) To eliminate all redundant data and functional dependencies  
   (b) To improve the performance of read-intensive queries by reducing the number of joins  
   (c) To ensure the database strictly adheres to the Domain-Key Normal Form (DKNF)  
   (d) To increase the speed of INSERT and UPDATE operations by simplifying the table structure

   answer: b — To improve the performance of read-intensive queries by reducing the number of joins  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) To improve the performance of read-intensive queries by reducing the number of joins.** Denormalization adds some redundant data on purpose so that frequent queries can read from fewer tables.

   *Denormalization* is an optimization done **after** a database has been normalized. In a fully normalized design, data is spread over many tables, and a query often needs several *joins* (combining rows from two tables on a matching key). Joins are expensive on large tables. By copying a few columns (e.g. customer name into the Orders table), or storing pre-computed totals or summary tables, reads become faster and simpler.

   Why the other options are wrong:

   - **(a) Eliminate redundant data** — that is the goal of normalization; denormalization *adds* redundancy.
   - **(c) Adhere to DKNF** — Domain-Key Normal Form is an ideal normal form; denormalization moves away from normal forms, not toward them.
   - **(d) Speed up INSERT and UPDATE** — the opposite; redundant copies must all be updated, so writes become slower and harder.

   **Remember for the exam**

   - Denormalization techniques: duplicate columns, pre-computed (derived) columns, summary/aggregate tables, merging tables, materialized views.
   - Good for: read-heavy systems, reporting, data warehouses (OLAP).
   - Bad for: write-heavy systems (OLTP) where consistency matters most.
   - Cost: extra storage, risk of inconsistent copies, more complex updates.

   </blockquote>
   </details>

28. **In which of the following scenarios is Denormalization most likely to be preferred over high levels of Normalization?** *[nipu bhai mcq 376]*  
   (a) A banking system where data consistency and atomicity of transactions are the highest priority  
   (b) A real-time inventory system where stock levels are updated thousands of times per second  
   (c) A reporting dashboard for an e-commerce site that aggregates millions of historical sales records  
   (d) A metadata repository that requires strict adherence to 5NF to prevent join dependencies

   answer: c — A reporting dashboard for an e-commerce site that aggregates millions of historical sales records  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A reporting dashboard for an e-commerce site that aggregates millions of historical sales records.** This is a read-heavy workload on data that rarely changes, which is exactly where denormalization pays off.

   *Denormalization* stores some data redundantly (for example, summary tables of daily sales, or the product name copied into each sales row) so that queries need fewer joins and fewer repeated calculations. A dashboard mostly *reads* and *aggregates* large volumes of old data. Historical sales are not updated, so the main downside of redundancy — keeping many copies in sync — hardly matters. Data warehouses and reporting systems use star schemas, which are denormalized for this reason.

   Why the other options are wrong:

   - **(a) Banking system** — consistency and atomic transactions come first; redundant copies risk inconsistent balances, so a normalized design is preferred.
   - **(b) Real-time inventory with thousands of updates per second** — write-heavy; every redundant copy would need updating, slowing writes and risking mismatches.
   - **(d) Strict 5NF metadata repository** — the requirement itself is high normalization, the opposite of denormalization.

   **Remember for the exam**

   | Workload | Typical design |
   |---|---|
   | OLTP (banking, orders, inventory) — many small writes | Normalized (3NF/BCNF) |
   | OLAP (reports, dashboards, data warehouse) — large reads | Denormalized (star / snowflake schema) |

   - Star schema = one fact table + denormalized dimension tables; snowflake schema normalizes the dimensions.

   </blockquote>
   </details>

29. **Which of the following operations is commonly reduced through denormalization?** *[nipu bhai mcq 376]*  
   (a) Projection  
   (b) Selection  
   (c) Join  
   (d) Aggregation

   answer: c — Join  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Join.** Denormalization copies related data into one table, so queries no longer have to *join* several tables to get it.

   A *join* combines rows from two tables on a matching column, such as `Orders.Customer_ID = Customers.Customer_ID`. In a normalized design, customer details live only in the Customers table, so showing an order with the customer's name and city needs a join every time. On large tables this is one of the most expensive operations a database does.

   ![Normalized structure: a Customers table and an Orders table linked by a JOIN on Customer_ID](images/database-denormalization-normalized-structure.webp)
   *Figure: In the normalized design, reading an order with its customer's name needs a JOIN. Source: GeeksforGeeks.*

   If Customer_Name and City are copied into the Orders table, the same query reads one table only — no join.

   Why the other options are wrong:

   - **(a) Projection** — choosing columns (π). Every query still selects its columns; denormalization does not reduce this.
   - **(b) Selection** — choosing rows by a condition (σ, the WHERE clause). Still needed in either design.
   - **(d) Aggregation** — summary tables can pre-compute some aggregates, but the operation denormalization is mainly known for reducing is the join.

   **Remember for the exam**

   - Relational algebra: σ = selection (rows), π = projection (columns), ⋈ = join, × = Cartesian product, ∪ ∩ − = set operations.
   - Denormalization trades **faster reads** for **extra storage and harder updates**.
   - Materialized views are a controlled way to store pre-joined or pre-aggregated data.

   </blockquote>
   </details>

30. **Which of the following best differentiates normalization and denormalization?** *[nipu bhai mcq 376]*  
   (a) Normalization increases query speed; denormalization decreases it  
   (b) Normalization removes redundant data; denormalization adds it for performance  
   (c) Normalization is used only in NoSQL databases  
   (d) Denormalization ensures referential integrity

   answer: b — Normalization removes redundant data; denormalization adds it for performance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Normalization removes redundant data; denormalization adds it for performance.** These two processes move in opposite directions: one splits tables to remove duplicates, the other merges or copies data back to make reads faster.

   *Normalization* divides data into smaller related tables so that every fact is stored once; this protects data integrity. *Denormalization* is applied later on a normalized design: it deliberately repeats some data so frequent queries avoid joins.

   ![Denormalized Orders table where Customer_Name and City are repeated in every order row](images/database-denormalization-denormalized-structure.webp)
   *Figure: A denormalized Orders table — the customer's name and city are repeated (e.g. Rahul, Delhi appears twice) so no join is needed. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a)** It is the reverse: normalization can slow reads (more joins); denormalization usually speeds them up.
   - **(c)** Normalization is a core relational (SQL) database concept; NoSQL systems actually tend to use denormalized data.
   - **(d)** Referential integrity is ensured by foreign key constraints; denormalization makes integrity harder to keep, not easier.

   **Remember for the exam**

   | Point | Normalization | Denormalization |
   |---|---|---|
   | Redundancy | Removed | Added on purpose |
   | Number of tables | More | Fewer |
   | Joins needed | More | Fewer |
   | Read speed | Slower | Faster |
   | Write / update | Easier, consistent | Harder, risk of inconsistency |
   | Best for | OLTP | OLAP, reporting |

   </blockquote>
   </details>

31. **In which scenario is denormalization most beneficial?** *[nipu bhai mcq 376]*  
   (a) When updates are frequent  
   (b) When data changes frequently  
   (c) When reads are frequent and joins are expensive  
   (d) When memory usage must be minimized

   answer: c — When reads are frequent and joins are expensive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) When reads are frequent and joins are expensive.** Denormalization saves join work on every read, so it pays off when the same data is read very often and joining it is costly.

   *Denormalization* copies data (or stores pre-computed totals) so a query can get everything from one table. The price is that every copy must be updated whenever the data changes. So the trade-off is simple: if reads are many and writes are few, the time saved on reads is much bigger than the extra cost of updates.

   Why the other options are wrong:

   - **(a) When updates are frequent** — each update must change every redundant copy, so frequent updates make denormalization costly and risky.
   - **(b) When data changes frequently** — same problem as (a); copies can go out of sync, causing inconsistent data.
   - **(d) When memory usage must be minimized** — denormalization stores duplicate data, so it uses **more** storage, not less.

   **Remember for the exam**

   - Use denormalization when: read-heavy workload, costly frequent joins, reporting/analytics, repeated aggregates.
   - Avoid it when: write-heavy workload, strict consistency needed, storage is tight, normalized queries are already fast.
   - Common forms: redundant columns, derived (pre-computed) columns, summary tables, materialized views, merged tables.

   </blockquote>
   </details>

32. **R(A, B, C, D) is a relation. Which of the following does not have a lossless-join, dependency preserving BCNF decomposition?** *[nipu bhai mcq 376]*  
   (a) A→B, B→CD  
   (b) A → B, B → C, C→D  
   (c) AB →C, C → AD  
   (d) A →BCD

   answer: c — AB →C, C → AD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) AB → C, C → AD.** Here C → A breaks BCNF, but any decomposition that fixes it separates A, B and C, so the dependency AB → C can no longer be checked in one table. (GATE CS 2001.)

   *BCNF* needs the left side of every non-trivial FD to be a superkey. A decomposition is *lossless* when joining the parts gives back exactly the original rows, and *dependency preserving* when every FD can be checked inside a single part.

   Option (c): `AB → C`, `C → AD`.

   - Keys: (AB)⁺ = {A, B, C, D}, so AB is a key. C⁺ = {C, A, D} is not a key.
   - C → AD violates BCNF (C is not a superkey).
   - Split on it: `R1(C, A, D)` and `R2(C, B)`. Lossless (C is the key of R1), both parts in BCNF.
   - But AB → C now has A in R1 and B in R2 — it cannot be checked in one table. Keeping `ABC` together does not help, because C → A still violates BCNF there. So no lossless, dependency-preserving BCNF decomposition exists.

   Why the other options are wrong (each has such a decomposition):

   - **(a) A → B, B → CD** — `R1(A, B)`, `R2(B, C, D)`; both in BCNF, all FDs kept.
   - **(b) A → B, B → C, C → D** — `R1(A, B)`, `R2(B, C)`, `R3(C, D)`; all in BCNF, all FDs kept.
   - **(d) A → BCD** — A is the key and the only determinant, so R is already in BCNF.

   **Remember for the exam**

   - A **3NF** decomposition that is lossless and dependency preserving **always** exists.
   - A **BCNF** decomposition that is lossless always exists, but it may **not** preserve dependencies.
   - Lossless test for a split into R1 and R2: R1 ∩ R2 must be a key of R1 or of R2.
   - Classic warning sign: a non-key attribute determines part of a composite key (here C → A with key AB).

   </blockquote>
   </details>

33. **Relation R with an associated set of functional dependencies, F, is decomposed into BCNF. The redundancy (arising out of functional dependencies) in the resulting set of relations is –** *[nipu bhai mcq 377]*  
   (a) Zero  
   (b) More than zero but less than that of an equivalent 3NF decomposition  
   (c) Proportional to the size of F⁺  
   (d) Indeterminate

   answer: a — Zero  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Zero.** In BCNF the left side of every non-trivial functional dependency is a superkey, so no fact decided by a functional dependency can be stored twice.

   A *functional dependency* (FD) X → Y means: if two rows have the same X, they must have the same Y. Redundancy appears when X is **not** a key — then many rows share the same X and all of them repeat the same Y. *Boyce-Codd Normal Form* (BCNF) says: for every non-trivial FD X → Y, X must be a *superkey* (a set of attributes that identifies each row uniquely). If X is a superkey, no two rows can share X, so Y is never repeated. That is why the redundancy that comes **from FDs** is zero. (Redundancy from *multivalued dependencies* can still exist; 4NF removes that.)

   ![Nested circles showing 1NF containing 2NF, which contains 3NF, then BCNF, 4NF and 5NF in the centre](images/database-normal-forms-venn-diagram.webp)
   *Figure: Each higher normal form is a stricter subset of the one before it. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (b) "More than zero" is false — BCNF leaves no FD-based redundancy at all.
   - (c) Redundancy does not grow with the size of F⁺ (the closure of F) after a BCNF decomposition.
   - (d) It is not indeterminate; the BCNF definition fixes it at zero.

   **Remember for the exam**

   | Point | 3NF | BCNF |
   |---|---|---|
   | Rule for X → Y | X is a superkey **or** Y is a prime attribute | X must be a superkey |
   | FD-based redundancy | Some may remain | Zero |
   | Lossless decomposition always possible? | Yes | Yes |
   | Dependency-preserving always possible? | Yes | **No** |

   - This question is GATE CS 2002.
   - *Prime attribute* = an attribute that is part of some candidate key.

   </blockquote>
   </details>

34. **The main purpose of normalization is to** *[nipu bhai mcq clouditorg exam]*  
   (a) increase redundancy  
   (b) reduce data redundancy  
   (c) encrypt data  
   (d) speed up the network

   answer: b — reduce data redundancy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) reduce data redundancy.** Normalization splits a badly designed table into smaller, well-structured tables so the same fact is not stored again and again.

   *Redundancy* means the same data is repeated in many rows. For example, if a department's name and head are stored in every employee row, a change of head must be made in hundreds of rows. Repetition wastes space and causes **anomalies** (problems when we change data):
   - *Insertion anomaly* — you cannot add a fact without adding some unrelated fact.
   - *Update anomaly* — you change one copy and forget another, so the data becomes inconsistent.
   - *Deletion anomaly* — deleting one row accidentally removes another fact you wanted to keep.

   Normalization uses functional dependencies to decompose tables and remove these problems.

   **Why the other options are wrong**
   - (a) It *decreases* redundancy, not increases it. (Increasing redundancy on purpose for speed is called *denormalization*.)
   - (c) Encryption is a security topic, not a design topic.
   - (d) Normalization has nothing to do with network speed.

   **Remember for the exam**
   - Normalization was introduced by **E. F. Codd**.
   - Goals: remove redundancy, avoid anomalies, keep data consistent.
   - Order: 1NF → 2NF → 3NF → BCNF → 4NF → 5NF.
   - Decomposition must be **lossless** (joining back gives the original table) and ideally **dependency preserving**.
   - Downside of heavy normalization: more tables, so more joins in queries.

   </blockquote>
   </details>

35. **Second Normal Form (2NF) removes** *[nipu bhai mcq clouditorg exam]*  
   (a) partial dependency  
   (b) transitive dependency  
   (c) all null values  
   (d) primary keys

   answer: a — partial dependency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) partial dependency.** A table is in 2NF when it is in 1NF and no non-prime attribute depends on only *part* of a composite candidate key.

   A *partial dependency* happens when the key has two or more columns and some non-key column depends on just one of them. Example: in `Enroll(StudentID, CourseID, CourseName)` the key is (StudentID, CourseID), but `CourseID → CourseName`. CourseName depends on only half of the key, so it repeats for every student in that course. 2NF fixes this by moving `CourseID, CourseName` into a separate `Course` table.

   Note: if the primary key has only **one** column, a partial dependency is impossible, so any 1NF table with a single-column key is already in 2NF.

   **Why the other options are wrong**
   - (b) Transitive dependency is removed by **3NF**, not 2NF.
   - (c) Null values are not what normal forms deal with.
   - (d) Normalization never removes primary keys; every table still needs one.

   **Remember for the exam**

   | Normal form | Condition / what it removes |
   |---|---|
   | 1NF | Atomic (single) values, no repeating groups |
   | 2NF | 1NF + no partial dependency |
   | 3NF | 2NF + no transitive dependency |
   | BCNF | Every determinant is a superkey |
   | 4NF | BCNF + no multivalued dependency |
   | 5NF | 4NF + no join dependency |

   </blockquote>
   </details>

36. **Third Normal Form (3NF) removes:** *[nipu bhai mcq clouditorg exam]*  
   (a) Transitive dependency  
   (b) Partial dependency  
   (c) Primary keys  
   (d) Multivalued attributes

   answer: a — Transitive dependency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Transitive dependency.** A table is in 3NF when it is in 2NF and no non-prime attribute depends on the key *through* another non-prime attribute.

   A *transitive dependency* is a chain: Key → X and X → Y, where X is not a key. Then Y depends on the key only indirectly. Example: `Student(Roll, Dept, DeptHead)` with `Roll → Dept` and `Dept → DeptHead`. DeptHead is repeated for every student of the same department. 3NF splits it into `Student(Roll, Dept)` and `Department(Dept, DeptHead)`.

   Formal test: for every non-trivial FD X → Y, either X is a superkey **or** Y is a *prime attribute* (part of some candidate key).

   **Why the other options are wrong**
   - (b) Partial dependency is removed by **2NF**.
   - (c) Primary keys are never removed; they are needed in every table.
   - (d) Multivalued attributes are removed by **1NF** (atomic values); multivalued *dependencies* are removed by **4NF**.

   **Remember for the exam**
   - 1NF → atomic values.
   - 2NF → no partial dependency (non-prime depends on whole key).
   - 3NF → no transitive dependency (non-prime depends only on the key).
   - Easy rhyme: "the key, the whole key, and nothing but the key."
   - BCNF → every determinant must be a superkey (stricter than 3NF).
   - 3NF decomposition is always lossless **and** dependency preserving.

   </blockquote>
   </details>

37. **R(A,B,C) has the FDs AB→C and C→B. The highest normal form of R is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 3NF  
   (b) 1NF  
   (c) BCNF  
   (d) 2NF

   answer: a — 3NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3NF.** Every attribute of R is part of some candidate key, so 3NF holds; but in C → B the left side C is not a superkey, so BCNF fails.

   **Step 1: Find the candidate keys.**
   - AB⁺ = {A, B, C} (using AB → C). So **AB** is a key.
   - AC⁺ = {A, C, B} (using C → B). So **AC** is a key.
   - A alone, B alone or C alone cannot reach all attributes, so both keys are minimal.

   **Step 2: Find prime attributes.** A *prime attribute* is one that belongs to some candidate key. Here A, B and C are all prime.

   **Step 3: Check each normal form.**
   - 2NF: needs no non-prime attribute partially dependent on a key. There are no non-prime attributes, so 2NF holds.
   - 3NF: for each FD X → Y, X must be a superkey **or** Y must be prime. AB → C: AB is a superkey. C → B: B is prime. So 3NF holds.
   - BCNF: for each FD X → Y, X must be a superkey. C → B fails, because C is not a superkey.

   So the highest normal form is **3NF**.

   **Why the other options are wrong**
   - (b) 1NF and (d) 2NF are true, but they are not the *highest*.
   - (c) BCNF fails because of C → B.

   **Remember for the exam**
   - If **all attributes are prime**, the relation is at least in 3NF.
   - If **every candidate key is a single attribute**, a 3NF relation is also in 2NF automatically (no partial dependency possible).
   - If a relation has only **two attributes**, it is always in BCNF.
   - This pattern (AB → C, C → B) is the classic "3NF but not BCNF" case: any BCNF decomposition of it loses the dependency AB → C.

   </blockquote>
   </details>

38. **Which is a bottom-up approach to database design that design by examining the relationship between attributes:** *[nipu bhai mcq 742]*  
   (a) Functional dependency  
   (b) Database modeling  
   (c) Normalization  
   (d) Decomposition

   answer: c — Normalization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Normalization.** Normalization is the bottom-up design technique: it starts from individual attributes and the functional dependencies between them, and builds well-formed tables from there.

   There are two broad ways to design a database:
   - **Top-down** — start with big things (entities and relationships) and refine them. This is *ER modeling*.
   - **Bottom-up** — start with small things (attributes) and examine how they depend on each other. This is *normalization*.

   Normalization looks at *functional dependencies* (X → Y: the value of X decides the value of Y). Using them, it groups attributes that truly belong together and splits apart those that cause redundancy, step by step through 1NF, 2NF, 3NF and BCNF.

   **Why the other options are wrong**
   - (a) A functional dependency is the *tool* normalization uses, not the design approach itself.
   - (b) Database (ER) modeling is a **top-down** approach.
   - (d) Decomposition is one *step* inside normalization (splitting a table), not the whole approach.

   **Remember for the exam**
   - Top-down design = ER model / conceptual modeling.
   - Bottom-up design = normalization (also called *design by synthesis*).
   - In practice, designers use ER modeling first and then normalization to check and refine the tables.
   - Normalization was proposed by E. F. Codd; 1NF in 1970, 2NF and 3NF in 1971, BCNF in 1974.

   </blockquote>
   </details>

39. **Which approach starts by analyzing functional dependencies among attributes and then decomposes relations into smaller relations?** *[nipu bhai mcq 743]*  
   (a) ER Modeling  
   (b) Normalization  
   (c) Query Processing  
   (d) Indexing

   answer: b — Normalization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Normalization.** Normalization studies the functional dependencies among attributes and then decomposes (splits) a relation into smaller relations that have less redundancy.

   How normalization works:
   - **Step 1:** List the attributes and the *functional dependencies* (FDs) among them. An FD X → Y means X decides Y.
   - **Step 2:** Find the candidate keys.
   - **Step 3:** Check the table against 1NF, 2NF, 3NF and BCNF.
   - **Step 4:** If a rule is broken, *decompose* the table into smaller ones so that each FD's left side becomes a key of its own table.

   Each split must be **lossless** — joining the pieces back must give the original data with no fake (spurious) rows.

   **Why the other options are wrong**
   - (a) ER modeling starts with entities and relationships (top-down), not with FDs.
   - (c) Query processing is about turning SQL into an efficient execution plan.
   - (d) Indexing builds extra structures (like B+ trees) to speed up searches; it does not change table design.

   **Remember for the exam**
   - Normalization = bottom-up design; ER modeling = top-down design.
   - Two properties of a good decomposition: **lossless join** and **dependency preservation**.
   - Lossless test for splitting R into R1 and R2: the common attributes (R1 ∩ R2) must be a key of R1 or of R2.
   - 3NF can always keep both properties; BCNF guarantees lossless but not always dependency preservation.

   </blockquote>
   </details>

40. **Which forms are based on the concept of functional dependency:** *[nipu bhai mcq 743]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) 4NF

   answer: c — 3NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3NF.** 3NF is defined directly in terms of functional dependencies: no non-prime attribute may depend on the key transitively, through another non-key attribute.

   A *functional dependency* (FD) X → Y means the value of X decides the value of Y. 3NF says: for every non-trivial FD X → Y, either X is a *superkey* (identifies each row) or Y is a *prime attribute* (part of some candidate key). This rule only makes sense in the language of FDs, so 3NF is the textbook example of an FD-based normal form.

   Small note on the wording: 2NF (no partial dependency) and BCNF are also based on FDs. The usual answer key for this MCQ still marks 3NF, so pick 3NF in the exam.

   **Why the other options are wrong**
   - (a) 1NF is about *atomic values* (no lists or repeating groups in a cell); it uses no dependencies.
   - (b) 2NF uses FDs too, but the standard key for this question is 3NF.
   - (d) 4NF is based on *multivalued dependencies* (MVDs), not FDs.

   **Remember for the exam**

   | Normal form | Based on |
   |---|---|
   | 1NF | Atomic values (no dependency concept) |
   | 2NF | FDs — no partial dependency |
   | 3NF | FDs — no transitive dependency |
   | BCNF | FDs — every determinant is a superkey |
   | 4NF | Multivalued dependencies |
   | 5NF (PJNF) | Join dependencies |

   - Example FD: in `STUDENT(Roll, Name, Dept, DeptHead)`, `Dept → DeptHead` means each department has exactly one head.

   </blockquote>
   </details>

41. **Consider relation: STUDENT(Roll, Name, Dept, DeptHead) Suppose: Dept → DeptHead What does this functional dependency mean?** *[nipu bhai mcq 743]*  
   (a) Roll determines DeptHead  
   (b) DeptHead determines Dept  
   (c) Dept determines DeptHead  
   (d) Name determines Dept  

   answer: c — Dept determines DeptHead  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Dept determines DeptHead.** The arrow X → Y is read "X determines Y", so Dept → DeptHead means each department has exactly one department head.

   A **functional dependency (FD)** X → Y says: if two rows have the same value of X, they must also have the same value of Y. The left side X is called the **determinant**, and the right side Y is called the **dependent**. For example:

   | Roll | Name | Dept | DeptHead |
   |---|---|---|---|
   | 1 | Rahim | CSE | Dr. Karim |
   | 2 | Karim | CSE | Dr. Karim |
   | 3 | Sumi | EEE | Dr. Hasan |

   Both CSE rows show the same head. If one CSE row showed a different head, the FD Dept → DeptHead would be broken.

   **Why the other options are wrong:**
   - (a) Roll determines DeptHead — this can be *derived* (Roll → Dept and Dept → DeptHead give Roll → DeptHead), but it is not what the given FD says.
   - (b) DeptHead determines Dept — this reverses the arrow. An FD works in one direction only; X → Y does not mean Y → X.
   - (d) Name determines Dept — not given, and not safe: two students can have the same name but study in different departments.

   **Remember for the exam:**
   - **Trivial FD**: Y is part of X, e.g. {Roll, Name} → Name.
   - **Transitive dependency**: X → Y and Y → Z give X → Z. Here Roll → Dept → DeptHead is transitive.
   - A transitive dependency of a non-key attribute on the key breaks **3NF**. Fix it by splitting: STUDENT(Roll, Name, Dept) and DEPARTMENT(Dept, DeptHead).
   - **Armstrong's axioms**: reflexivity, augmentation, transitivity.

   </blockquote>
   </details>

## Model Test: BB AD (ICT) Exam Two — Database Management (40)

1. **What is the primary function of a Database Management System (DBMS)?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Managing software installation  
   (b) Data processing  
   (c) Data storage and retrieval  
   (d) Computer networking

   answer: c — Data storage and retrieval  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Data storage and retrieval.** A DBMS (Database Management System) is software whose main job is to store data safely and let users get it back quickly and correctly.

   Before DBMS, data was kept in separate files, which caused duplicate data, inconsistent copies and hard searching. A DBMS keeps all the data in one organised place and gives a query language (like SQL) to **store, retrieve, update and delete** it. Around that main job it also handles security, backup and recovery, and safe use by many users at once.

   **Why the other options are wrong**

   - **(a) Managing software installation** is the job of the operating system or a package manager.
   - **(b) Data processing** is too general; any program processes data. A DBMS specialises in organised storage and retrieval.
   - **(d) Computer networking** is handled by network hardware and protocols, not a DBMS.

   **Remember for the exam**

   - Examples of DBMS: MySQL, Oracle, SQL Server, PostgreSQL, MS Access, IBM DB2, SQLite.
   - Main advantages: less redundancy, data consistency, data security, data integrity, concurrent access, backup and recovery, data independence.
   - Database = the organised data; DBMS = the software that manages it; Database System = database + DBMS + users + applications.

   </blockquote>
   </details>

2. **Which of the following is NOT a characteristic of a DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Data redundancy  
   (b) Data integrity  
   (c) Data security  
   (d) Data independence

   answer: a — Data redundancy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Data redundancy.** *Data redundancy* means the same data is stored many times. A DBMS is designed to **reduce** redundancy, so it is not a characteristic (good feature) of a DBMS.

   In old file-based systems, each department kept its own files. A student's address might be stored in the library file, the accounts file and the hostel file. If it changed in one place only, the copies would disagree. A DBMS stores shared data once (helped by normalization) so it controls redundancy and keeps data consistent.

   **Why the other options are wrong** (they are real DBMS characteristics)

   - **(b) Data integrity**: the DBMS enforces rules (constraints) so stored data stays correct and valid.
   - **(c) Data security**: the DBMS lets only authorised users see or change data.
   - **(d) Data independence**: you can change how data is stored without changing the programs that use it.

   **Remember for the exam**

   | Problem in file systems | How DBMS fixes it |
   |---|---|
   | Data redundancy | Controlled, data stored once |
   | Data inconsistency | One copy, so no conflicting copies |
   | Hard data access | Query language (SQL) |
   | Weak security | Users, roles, GRANT/REVOKE |
   | Concurrent access problems | Transactions and locking |
   | No recovery | Backup, logs, recovery manager |

   - Two types of data independence: **logical** (change conceptual schema without changing external views) and **physical** (change storage without changing conceptual schema).

   </blockquote>
   </details>

3. **Which of the following is NOT a component of DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Query Processor  
   (b) Database Engine  
   (c) Database Table  
   (d) Indexing Engine

   answer: c — Database Table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Database Table.** A table is the **data** that a DBMS stores and manages; it is not one of the software parts that make up the DBMS.

   A DBMS is a piece of software made of working parts. The **query processor** reads a query, checks it and plans the fastest way to run it. The **database engine** (storage engine) does the actual storing, reading and updating of data on disk. **Indexing** support builds and uses indexes, which are lookup structures that find rows quickly without scanning the whole table. A table, by contrast, is just the rows and columns of user data that these parts work on.

   ![Diagram of DBMS structure: users, DBA and application programs send queries to the query processor, DDL compiler and DML compiler, which pass through authorization control, command processor, query optimizer, transaction manager, scheduler, recovery manager and buffer manager down to the data files and data dictionary on disk](images/database-dbms-structure-components.png)
   *Figure: Components of a database system. Source: GeeksforGeeks.*

   **Why the other options are wrong** (they are DBMS components)

   - **(a) Query Processor**: interprets and optimizes queries.
   - **(b) Database Engine**: the core part that stores and retrieves the data.
   - **(d) Indexing Engine**: creates and uses indexes to speed up searches.

   **Remember for the exam**

   - **Query processor** parts: DDL interpreter, DML compiler, embedded DML pre-compiler, query optimizer / evaluation engine.
   - **Storage manager** parts: authorization manager, integrity manager, transaction manager, file manager, buffer manager.
   - **Disk storage**: data files, data dictionary (metadata, "data about data"), indices.

   </blockquote>
   </details>

4. **Which one is not true for DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) DBMS ensures data accuracy  
   (b) DBMS is designed to handle large volumes of data  
   (c) DBMS provides frails security  
   (d) DBMS allows multiple users and applications

   answer: c — DBMS provides frails security  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DBMS provides frails security.** "Frail" means weak. A DBMS gives **strong** security, so this statement is not true.

   A DBMS protects data with user accounts, passwords, roles and permissions. With SQL's DCL commands (`GRANT` and `REVOKE`) the administrator decides who can read or change each table. Views can hide sensitive columns, and many systems also encrypt data and keep audit logs. So weak ("frail") security is the opposite of what a DBMS offers.

   **Why the other options are true statements**

   - **(a) Ensures data accuracy**: integrity constraints (NOT NULL, UNIQUE, CHECK, primary and foreign keys) stop wrong data from entering.
   - **(b) Handles large volumes of data**: indexing, storage management and query optimization let a DBMS manage millions of rows efficiently.
   - **(d) Allows multiple users and applications**: concurrency control lets many users work on the same data at the same time safely.

   **Remember for the exam**

   - Security tools in a DBMS: authentication (who you are), authorization (what you may do), views, encryption, auditing.
   - `GRANT SELECT ON emp TO user1;` gives permission; `REVOKE SELECT ON emp FROM user1;` takes it back.
   - ACID properties of a transaction: Atomicity, Consistency, Isolation, Durability.

   </blockquote>
   </details>

5. **______ is a database management system which supports multiple users concurrently.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two]*  
   (a) distributed database system  
   (b) multiuser database system  
   (c) single-user database system  
   (d) centralized database system

   answer: b — multiuser database system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) multiuser database system.** A multiuser database system lets many users read and change the same database at the same time.

   When several people work on the same data together (for example, many bank tellers updating accounts), the DBMS must stop them from interfering with each other. A multiuser DBMS does this with **concurrency control**, such as locks and transactions, so the data stays correct even when two users act at the same moment. Oracle, SQL Server, MySQL and PostgreSQL are multiuser systems.

   **Why the other options are wrong**

   - **(a) Distributed database system** describes **where** data is stored: on several computers at different sites. That is about location, not about number of users.
   - **(c) Single-user database system** allows only one user at a time, e.g. a personal database on a laptop like early MS Access use.
   - **(d) Centralized database system** stores all data at one site. It can be single-user or multiuser, so it is not the defining term.

   **Remember for the exam**

   | Classification by | Types |
   |---|---|
   | Number of users | Single-user, Multiuser |
   | Location of data | Centralized, Distributed (homogeneous / heterogeneous) |
   | Data model | Hierarchical, Network, Relational, Object-oriented, NoSQL |

   - Concurrency problems a multiuser DBMS must prevent: lost update, dirty read, unrepeatable read, phantom read.

   </blockquote>
   </details>

6. **In which of the following formats data is stored in the database management system?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Image  
   (b) Text  
   (c) Table  
   (d) Graph

   answer: c — Table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Table.** In a relational DBMS, data is stored in **tables**, made of rows and columns.

   Each table holds data about one kind of thing, such as students. Each **row** (also called a *tuple* or *record*) is one student. Each **column** (also called an *attribute* or *field*) is one property, such as name or roll number. Tables are linked to each other by keys. This simple table format, proposed by E. F. Codd in 1970, is why most popular DBMSs (MySQL, Oracle, SQL Server) are called relational.

   **Why the other options are wrong**

   - **(a) Image**: a DBMS can store an image as a value (BLOB), but images are not its storage format.
   - **(b) Text**: text is just one data type inside a column.
   - **(d) Graph**: graph databases (e.g. Neo4j) exist, but the standard DBMS format asked in exams is the table.

   **Remember for the exam**

   | Formal term | Common term |
   |---|---|
   | Relation | Table |
   | Tuple | Row / record |
   | Attribute | Column / field |
   | Degree | Number of columns |
   | Cardinality | Number of rows |
   | Domain | Allowed values of a column |

   </blockquote>
   </details>

7. **Which of the following is a component of the DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Data  
   (b) Data Languages  
   (c) Data Manager  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Data, data languages and the data manager are all listed as components of a DBMS environment.

   A DBMS is more than one program. Textbooks describe it as a set of parts that work together:

   - **Data**: the actual facts stored, plus *metadata* (data about the data, kept in the data dictionary).
   - **Data languages**: the languages used to talk to the DBMS, such as DDL (define structure), DML (change data) and DCL (permissions). SQL contains all of these.
   - **Data manager**: the part that handles the actual reading and writing of data, and helps recovery after a failure.

   Since all three are components, the answer is "All of the above".

   **Why the other options are wrong**

   - **(a)**, **(b)** and **(c)** are each correct but incomplete on their own.

   **Remember for the exam**

   - Five components of a database system: **hardware, software, data, procedures, users** (some books add database access language).
   - Other DBMS modules: query processor, DDL compiler, DML compiler, query optimizer, transaction manager, buffer manager, file manager, data dictionary.
   - Types of users: DBA (database administrator), application programmers, end users (naive and sophisticated).

   </blockquote>
   </details>

8. **The core components of an ER model are:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 368], [nipu bhai mcq clouditorg exam]*  
   (a) Entities  
   (b) Attributes  
   (c) Relationships  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** An ER (Entity-Relationship) model is built from three core parts: **entities**, **attributes** and **relationships**.

   The ER model, proposed by Peter Chen in 1976, is a way to draw the design of a database before building tables.

   - An **entity** is a real-world thing we store data about, such as Student or Course.
   - An **attribute** is a property of an entity, such as Student's roll number or name.
   - A **relationship** is a link between entities, such as "Student *enrolls in* Course".

   ![Tree chart of the ER model: Entity splits into strong and weak entity; Attribute into key, composite, multivalued and derived attributes; Relationship into one-to-one, one-to-many, many-to-one and many-to-many](images/database-er-model-components.webp)
   *Figure: Components of the ER model. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Entities**, **(b) Attributes** and **(c) Relationships** are each only one part; the model needs all three.

   **Remember for the exam**

   - ER diagram symbols: entity = rectangle, attribute = ellipse (oval), relationship = diamond, weak entity = double rectangle, multivalued attribute = double ellipse, derived attribute = dashed ellipse, key attribute = underlined name.
   - Cardinality types: 1:1, 1:N, N:1, M:N.
   - The ER model is a **conceptual** (high-level) data model; it is later converted into relational tables.

   </blockquote>
   </details>

9. **Which one is not a true statement?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Attribute is a connection between entities  
   (b) ER diagrams represent the E-R model in a database, making them easy to convert into relations  
   (c) These diagrams serve the purpose of real-world modeling of objects  
   (d) All of the above

   answer: a — Attribute is a connection between entities  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) "Attribute is a connection between entities."** This is false: an attribute is a **property** of one entity. The connection between entities is a **relationship**.

   In an ER diagram, the attribute *Name* simply describes the entity *Student*. To connect *Student* with *Course* we draw a **relationship**, such as *Enrolls*, shown as a diamond joined to both entities by lines.

   ![Table of ER diagram symbols: rectangle for entity, ellipse for attribute, diamond for relationship, line for links, double ellipse for multivalued attribute and double rectangle for weak entity](images/database-er-diagram-symbols.webp)
   *Figure: Symbols used in ER diagrams. Source: GeeksforGeeks.*

   **Why the other options are true statements**

   - **(b)** ER diagrams are the drawn form of the E-R model, and each entity and relationship maps neatly into a table (relation), so conversion is easy.
   - **(c)** ER diagrams model real-world objects (people, products, accounts) and how they are connected.
   - **(d) All of the above** is not the answer, because (b) and (c) are true.

   **Remember for the exam**

   - Attribute types: simple vs composite (Name → First, Last), single-valued vs multivalued (phone numbers), stored vs derived (Age derived from Date of Birth), key attribute (underlined).
   - A **weak entity** has no key of its own and depends on a strong (owner) entity through an *identifying relationship* (double diamond).
   - **Degree** of a relationship = number of entities taking part: unary, binary, ternary.

   </blockquote>
   </details>

10. **Which statement is true?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) A candidate Key is a set of attributes that can uniquely identify a tuple  
   (b) A primary Key is a set of attributes that can uniquely identify a tuple in a relation  
   (c) A super Key uniquely identifies each tuple and cannot have NULL values  
   (d) A Foreign Key is an attribute in one relation that refers to the primary key of another relation

   answer: d — A Foreign Key is an attribute in one relation that refers to the primary key of another relation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A Foreign Key is an attribute in one relation that refers to the primary key of another relation.** This is the exact textbook definition of a foreign key.

   A **foreign key** links two tables. For example, `Enroll.student_id` refers to `Student.id`. The DBMS then makes sure every `student_id` in Enroll really exists in Student; this rule is called *referential integrity*.

   Note on ambiguity: statements (a) and (b) are also true by standard definitions. Only (c) is clearly false, because a super key is not required to be NULL-free; the NOT NULL rule belongs to the primary key. The key gives (d).

   ![Nested ovals showing that every primary key is a candidate key and every candidate key is a super key](images/database-super-candidate-primary-key.jpg)
   *Figure: Relation between super key, candidate key and primary key. Source: GeeksforGeeks.*

   **Looking at the other options**

   - **(a)** True: a candidate key uniquely identifies a tuple, and it is *minimal* (no extra attribute).
   - **(b)** True: a primary key is the candidate key chosen to identify tuples.
   - **(c)** False: a super key uniquely identifies tuples, but "cannot have NULL values" is the rule for a primary key, not a super key.

   **Remember for the exam**

   | Key | Meaning | NULL allowed? |
   |---|---|---|
   | Super key | Any set of attributes that identifies a row uniquely | Not restricted |
   | Candidate key | Minimal super key | Depends; usually unique |
   | Primary key | Chosen candidate key | No |
   | Alternate key | Candidate keys not chosen as primary | Yes |
   | Foreign key | Refers to another table's primary key | Yes, and duplicates allowed |
   | Composite key | Key made of two or more columns | - |

   - Every primary key is a candidate key, and every candidate key is a super key, but not the other way round.

   </blockquote>
   </details>

11. **Which of the following is not an example of DBMS?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 369], [nipu bhai mcq clouditorg exam]*  
   (a) MySQL  
   (b) Microsoft Access  
   (c) IBM DB2  
   (d) Google

   answer: d — Google  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Google.** Google is a company and a web search engine, not a database management system.

   A DBMS is software that stores, organises and retrieves data for users and programs. The other three options are well-known DBMS products. Google does use huge databases internally (such as Bigtable and Spanner), but "Google" itself is a company and its search engine, so it is not an example of a DBMS.

   **Why the other options are wrong** (they are DBMSs)

   - **(a) MySQL**: an open-source relational DBMS, now owned by Oracle.
   - **(b) Microsoft Access**: a desktop relational DBMS that is part of Microsoft Office.
   - **(c) IBM DB2**: IBM's relational DBMS used in large enterprises.

   **Remember for the exam**

   | Type | Examples |
   |---|---|
   | Relational (RDBMS) | MySQL, Oracle, SQL Server, PostgreSQL, IBM DB2, MS Access, SQLite, MariaDB |
   | Document (NoSQL) | MongoDB, CouchDB |
   | Key-value (NoSQL) | Redis, Amazon DynamoDB |
   | Column-family (NoSQL) | Cassandra, HBase, Google Bigtable |
   | Graph | Neo4j |

   - Search engines: Google, Bing, Yahoo, DuckDuckGo.

   </blockquote>
   </details>

12. **Which of the following is not an integrity constraint?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two]*  
   (a) Not null  
   (b) Positive  
   (c) Unique  
   (d) Check 'predicate'

   answer: b — Positive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Positive.** SQL has no integrity constraint called "Positive". A "must be positive" rule is written with a CHECK constraint, such as `CHECK (salary > 0)`.

   An *integrity constraint* is a rule the DBMS enforces on every insert or update so the stored data stays valid. SQL offers a fixed set of them:

   ```sql
   CREATE TABLE emp (
     id     INT PRIMARY KEY,
     email  VARCHAR(50) UNIQUE,
     name   VARCHAR(50) NOT NULL,
     salary INT CHECK (salary > 0),
     dept   INT REFERENCES department(id)
   );
   ```

   **Why the other options are wrong** (they are real integrity constraints)

   - **(a) Not null**: the column must always have a value.
   - **(c) Unique**: no two rows can have the same value in that column.
   - **(d) Check 'predicate'**: every row must satisfy the given condition (the *predicate*), e.g. `salary > 0`.

   **Remember for the exam**

   | Constraint | Rule |
   |---|---|
   | NOT NULL | Value cannot be empty |
   | UNIQUE | No duplicates (NULL usually allowed) |
   | PRIMARY KEY | UNIQUE + NOT NULL |
   | FOREIGN KEY | Value must exist in the referenced table |
   | CHECK | Row must satisfy a condition |
   | DEFAULT | Value used when none is given |

   - Broader integrity types: **domain** integrity, **entity** integrity (primary key not NULL), **referential** integrity (foreign key).

   </blockquote>
   </details>

13. **Student(ID, name, dept name, tot_credit). In this query which attributes form the primary key?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Name  
   (b) Dept  
   (c) tot_credit  
   (d) ID

   answer: d — ID  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ID.** A *primary key* is a column (or set of columns) whose value is different for every row, so it can pick out one row with no confusion. In `Student(ID, name, dept_name, tot_credit)`, only `ID` is unique for every student.

   **Why it is right**

   A relation (table) needs one attribute that never repeats and is never empty. Two students can have the same name, can study in the same department and can earn the same total credits. But the university gives each student a different ID number. So `ID` uniquely identifies each row and becomes the primary key. In schema notation the primary key is often underlined: Student(<u>ID</u>, name, dept_name, tot_credit).

   **Why the other options are wrong**

   - **(a) Name:** two students can share the same name.
   - **(b) Dept:** many students belong to one department, so it repeats a lot.
   - **(c) tot_credit:** many students can have the same total credit.

   **Remember for the exam**

   | Key | Meaning |
   |---|---|
   | Super key | Any set of attributes that uniquely identifies a row (may have extra attributes) |
   | Candidate key | A minimal super key (no extra attribute) |
   | Primary key | The candidate key chosen by the designer; unique and NOT NULL |
   | Alternate key | A candidate key that was not chosen as primary key |
   | Foreign key | An attribute that refers to the primary key of another table |
   | Composite key | A key made of two or more attributes |

   - A table can have only **one** primary key but many candidate keys.

   </blockquote>
   </details>

14. **The ______ operation performs a set union of two 'similarly structured' tables.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Union  
   (b) Join  
   (c) Product  
   (d) Intersect

   answer: a — Union  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Union.** The *union* operation (∪) takes all rows of two similarly structured tables and returns them together in one table, removing duplicates.

   **Why it is right**

   "Similarly structured" means the two tables are *union compatible*: they have the same number of columns, and the matching columns have the same domain (data type). Only then can rows from both tables be placed in one result. For example, if `Depositor(name)` and `Borrower(name)` both hold customer names, `Depositor ∪ Borrower` gives every customer who has an account, a loan, or both. Each name appears only once, because a relation is a set and has no duplicate rows.

   **Why the other options are wrong**

   - **(b) Join:** combines rows from two tables side by side using a matching condition; it is not a set union.
   - **(c) Product:** the Cartesian product pairs every row of one table with every row of the other.
   - **(d) Intersect:** returns only the rows that are present in **both** tables, not all rows.

   **Remember for the exam**

   | Operation | Symbol | Result | Needs union compatibility? |
   |---|---|---|---|
   | Union | ∪ | Rows in R or S (or both) | Yes |
   | Intersection | ∩ | Rows in both R and S | Yes |
   | Set difference | − | Rows in R but not in S | Yes |
   | Cartesian product | × | Every row of R paired with every row of S | No |

   - In SQL, `UNION` removes duplicates; `UNION ALL` keeps them.

   </blockquote>
   </details>

15. **The ______ provides a set of operations that take one or more relations as input and return a relation as an output.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Schematic representation  
   (b) Relational algebra  
   (c) Scheme diagram  
   (d) Relation flow

   answer: b — Relational algebra  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Relational algebra.** Relational algebra is a set of operations that take one or two relations (tables) as input and always give a new relation as output.

   **Why it is right**

   A *relation* is a table of rows and columns. Relational algebra is the formal query language behind SQL. Each operation works on whole tables and returns a table. Because the output is again a relation, you can feed it into the next operation. This property is called *closure*, and it lets us build big queries from small steps, for example $\pi_{name}(\sigma_{dept='CSE'}(Student))$.

   ![Tree of relational algebra operators: basic operators select, project, union, set difference, Cartesian product, rename; derived operators join, intersection, division](images/database-relational-algebra-operators.webp)
   *Figure: Basic and derived operators of relational algebra. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Schematic representation:** just means a drawing of a design; it has no operations.
   - **(c) Schema diagram:** a picture of tables, keys and links; it does not process data.
   - **(d) Relation flow:** not a standard DBMS term.

   **Remember for the exam**

   - Relational algebra is **procedural**: you say *what* to get and *how* (the order of operations).
   - Relational calculus (tuple and domain) is **non-procedural**: you only say *what* you want.
   - Basic (fundamental) operators: select σ, project π, union ∪, set difference −, Cartesian product ×, rename ρ.
   - Derived operators: intersection ∩, join ⋈, division ÷.
   - σ picks rows; π picks columns.

   </blockquote>
   </details>

16. **Which statement is not true for functional dependency?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) A functional dependency is denoted as X -> Y  
   (b) It is the foundation of database normalization  
   (c) It describes a relationship between two sets  
   (d) A many-to-many relationship is a functional dependency

   answer: d — A many-to-many relationship is a functional dependency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A many-to-many relationship is a functional dependency.** This statement is false. A *functional dependency* needs each value of X to match exactly one value of Y, which a many-to-many relationship does not give.

   **Why it is right**

   A functional dependency (FD), written **X → Y**, means: if two rows have the same value for X, they must have the same value for Y. In other words, X *determines* Y. Example: `roll_no → name`, because one roll number always gives one name. X and Y are both **sets of attributes**, so an FD describes a relationship between two sets. In a many-to-many relationship (for example, students and courses), one student takes many courses and one course has many students. So neither side fixes a single value on the other side, and no FD holds.

   **Why the other options are wrong** (they are all true statements)

   - **(a)** An FD is indeed written as X → Y (X is the determinant, Y is the dependent).
   - **(b)** FDs are the base of normalization: 2NF, 3NF and BCNF are all defined using FDs.
   - **(c)** An FD links two sets of attributes, X and Y.

   **Remember for the exam**

   | FD type | Meaning | Example |
   |---|---|---|
   | Trivial | Y is a subset of X | {roll, name} → name |
   | Non-trivial | Y is not a subset of X | roll → name |
   | Partial | Non-key attribute depends on part of a composite key | removed by 2NF |
   | Transitive | A → B and B → C, so A → C | removed by 3NF |
   | Multivalued | A →→ B | removed by 4NF |

   - Armstrong's axioms: reflexivity, augmentation, transitivity.

   </blockquote>
   </details>

17. **In SQL, which command is used to remove all rows from a table but keep its structure?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) DELETE  
   (b) DROP  
   (c) TRUNCATE  
   (d) REMOVE

   answer: c — TRUNCATE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) TRUNCATE.** `TRUNCATE TABLE` deletes every row of a table in one step but keeps the table's structure (columns, data types, constraints) so you can insert new rows later.

   **Why it is right**

   Sometimes we want an empty table, not a missing table. `TRUNCATE` does this quickly because it does not remove rows one by one; it releases the data pages of the table. It is a DDL (Data Definition Language) command and cannot take a `WHERE` clause, so it is all-or-nothing.

   ```sql
   TRUNCATE TABLE Employee;   -- all rows gone, table still exists
   DELETE FROM Employee WHERE dept = 'HR';  -- only HR rows gone
   DROP TABLE Employee;       -- table and its data are gone
   ```

   **Why the other options are wrong**

   - **(a) DELETE:** can also remove all rows, but it works row by row, is slower, and is usually chosen to remove *selected* rows with `WHERE`. The standard answer for "remove all rows, keep structure" is TRUNCATE.
   - **(b) DROP:** removes the whole table, including its structure.
   - **(d) REMOVE:** is not an SQL command.

   **Remember for the exam**

   | Feature | DELETE | TRUNCATE | DROP |
   |---|---|---|---|
   | Type | DML | DDL | DDL |
   | WHERE clause | Yes | No | No |
   | Structure kept | Yes | Yes | No |
   | Speed | Slower | Faster | Fast |
   | Fires row triggers | Yes | No | No |

   </blockquote>
   </details>

18. **Which normal form removes transitive dependency?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) 1NF  
   (b) 2NF  
   (c) 3NF  
   (d) BCNF

   answer: c — 3NF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3NF.** Third Normal Form removes *transitive dependency*, where a non-key attribute depends on another non-key attribute instead of directly on the key.

   **Why it is right**

   A transitive dependency looks like this: A → B and B → C, so A → C only *through* B. Example: in `Student(roll, dept, dept_head)`, `roll → dept` and `dept → dept_head`. The head's name is repeated for every student of a department, so changing the head means changing many rows (an *update anomaly*). 3NF fixes this by splitting the table:

   - `Student(roll, dept)`
   - `Department(dept, dept_head)`

   A table is in 3NF when it is in 2NF and no non-prime attribute is transitively dependent on a candidate key. (A *prime attribute* is one that is part of some candidate key.)

   **Why the other options are wrong**

   - **(a) 1NF:** removes repeating groups and multi-valued cells; every cell must be atomic.
   - **(b) 2NF:** removes *partial* dependency (a non-key attribute depending on only part of a composite key).
   - **(d) BCNF:** a stricter 3NF; it requires every determinant to be a super key. Transitive dependency is already gone at 3NF.

   **Remember for the exam**

   | Normal form | Removes |
   |---|---|
   | 1NF | Multi-valued / non-atomic values |
   | 2NF | Partial dependency |
   | 3NF | Transitive dependency |
   | BCNF | Any FD whose left side is not a super key |
   | 4NF | Multivalued dependency |
   | 5NF | Join dependency |

   </blockquote>
   </details>

19. **Which of the following ensures that transactions are processed reliably?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Normalization  
   (b) Indexing  
   (c) ACID properties  
   (d) Deadlock

   answer: c — ACID properties  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ACID properties.** ACID (Atomicity, Consistency, Isolation, Durability) is the set of rules a DBMS follows so that every transaction is processed safely and reliably.

   **Why it is right**

   A *transaction* is a group of database operations that must act as one unit, such as moving money from account A to account B. If the system fails halfway, money could vanish. ACID prevents this:

   - **Atomicity:** all steps happen or none happen (all-or-nothing).
   - **Consistency:** the database moves from one valid state to another valid state.
   - **Isolation:** transactions running at the same time do not disturb each other.
   - **Durability:** once committed, the change survives crashes and power cuts.

   **Why the other options are wrong**

   - **(a) Normalization:** organizes tables to reduce redundancy; it is about design, not transaction safety.
   - **(b) Indexing:** speeds up searching; it does not make transactions reliable.
   - **(d) Deadlock:** is a problem where transactions wait for each other forever; it hurts reliability.

   **Remember for the exam**

   | Property | Ensured by |
   |---|---|
   | Atomicity | Transaction manager, undo using log |
   | Consistency | Programmer / integrity constraints |
   | Isolation | Concurrency control (locking, timestamps) |
   | Durability | Recovery manager, redo using log |

   - Transaction states: Active → Partially committed → Committed, or Failed → Aborted.

   </blockquote>
   </details>

20. **Which SQL clause is used to group rows that have the same values in specified columns?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) ORDER BY  
   (b) GROUP BY  
   (c) HAVING  
   (d) DISTINCT

   answer: b — GROUP BY  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) GROUP BY.** `GROUP BY` collects rows that have the same value in the given column(s) into groups, so an aggregate function can give one result per group.

   **Why it is right**

   An *aggregate function* (COUNT, SUM, AVG, MIN, MAX) turns many rows into one value. With `GROUP BY`, it runs once for each group instead of once for the whole table.

   ```sql
   SELECT dept, COUNT(*) AS total, AVG(salary) AS avg_sal
   FROM Employee
   GROUP BY dept;
   ```

   This gives one row per department with its employee count and average salary.

   **Why the other options are wrong**

   - **(a) ORDER BY:** only sorts rows (ASC by default, or DESC); it does not group them.
   - **(c) HAVING:** filters groups *after* `GROUP BY`, for example `HAVING COUNT(*) > 5`. It does not form the groups.
   - **(d) DISTINCT:** removes duplicate rows from the output, but no aggregate is calculated per group.

   **Remember for the exam**

   - Logical order of a query: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.
   - `WHERE` filters rows before grouping; `HAVING` filters groups after grouping.
   - An aggregate function cannot be used in `WHERE`; use `HAVING` instead.
   - Every non-aggregated column in `SELECT` must appear in `GROUP BY`.

   </blockquote>
   </details>

21. **In relational databases, what does a foreign key represent?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) A unique identifier within the same table  
   (b) A reference to a primary key in another table  
   (c) A composite key within the same table  
   (d) A key that has NULL values

   answer: b — A reference to a primary key in another table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A reference to a primary key in another table.** A *foreign key* is a column in one table whose values must match the primary key (or a unique key) of another table. It links the two tables.

   **Why it is right**

   In the figure, `dept_id` is the primary key of `department_info`. The same column in `employee_info` is a foreign key. Every `dept_id` in the employee table must already exist in the department table. This rule is called *referential integrity*: a child row can never point to a parent row that does not exist.

   ![Department table with primary key dept_ID linked by an arrow to the dept_id foreign key column of the employee table](images/database-foreign-key-example.webp)
   *Figure: Foreign key in employee_info referring to the primary key of department_info. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a)** A unique identifier within the same table is a primary or candidate key.
   - **(c)** A key made of several columns is a composite key, not necessarily a foreign key.
   - **(d)** A foreign key *may* be NULL, but allowing NULL is not what defines it.

   **Remember for the exam**

   - A foreign key can hold duplicate values and NULL values (unlike a primary key).
   - A foreign key can refer to its own table (self-referencing), e.g. `manager_id → emp_id`.
   - `ON DELETE CASCADE` deletes child rows automatically when the parent row is deleted.
   - The table with the foreign key is the *referencing (child)* table; the other is the *referenced (parent)* table.

   </blockquote>
   </details>

22. **Which of the following is NOT a valid SQL aggregate function?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) SUM()  
   (b) COUNT()  
   (c) AVG()  
   (d) UPDATE()

   answer: d — UPDATE()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) UPDATE().** `UPDATE` is a DML command that changes existing rows. It is not an aggregate function.

   **Why it is right**

   An *aggregate function* takes a set of values from many rows and returns a single value. SQL's standard aggregate functions are `COUNT()`, `SUM()`, `AVG()`, `MIN()` and `MAX()`. `UPDATE` is a full statement (`UPDATE Employee SET salary = 50000 WHERE id = 7;`), not a function that returns a value.

   **Why the other options are wrong**

   - **(a) SUM():** adds the values of a numeric column; it is an aggregate.
   - **(b) COUNT():** counts rows or non-NULL values; it is an aggregate.
   - **(c) AVG():** returns the average of a numeric column; it is an aggregate.

   **Remember for the exam**

   | Function | Returns | NULL handling |
   |---|---|---|
   | COUNT(*) | Number of rows | Counts rows with NULL too |
   | COUNT(col) | Number of non-NULL values | Ignores NULL |
   | SUM(col) | Total | Ignores NULL |
   | AVG(col) | Average | Ignores NULL |
   | MIN / MAX | Smallest / largest | Ignores NULL |

   - DML commands: SELECT, INSERT, UPDATE, DELETE.

   </blockquote>
   </details>

23. **Deadlock in a database occurs when:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Two transactions wait for each other's locked resources  
   (b) A transaction runs indefinitely  
   (c) Indexing fails in a database  
   (d) Data is normalized incorrectly

   answer: a — Two transactions wait for each other's locked resources  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Two transactions wait for each other's locked resources.** A *deadlock* happens when each transaction holds a lock that another needs, and each waits for the other, so none of them can ever continue.

   **Why it is right**

   A *lock* stops other transactions from using a data item while one transaction works on it. In the figure, T1 holds a lock on `Student` and asks for `Grade`. T2 holds `Grade` and asks for `Student`. Each one waits for the other forever. This is a circular wait, and the DBMS must step in, usually by aborting (rolling back) one transaction, called the *victim*.

   ![T1 holds Student and requests Grade while T2 holds Grade and requests Student, forming a circular wait](images/database-deadlock-two-transactions.png)
   *Figure: Two transactions in a deadlock. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b)** A transaction that runs forever is an endless loop or long transaction; nobody is waiting on a lock cycle.
   - **(c)** An index failure is a storage or index problem, not a deadlock.
   - **(d)** Poor normalization causes redundancy and anomalies, not deadlock.

   **Remember for the exam**

   - Four necessary (Coffman) conditions: mutual exclusion, hold and wait, no preemption, circular wait.
   - Detection: a **wait-for graph**; a cycle in it means deadlock.
   - Prevention by timestamps:

   | Scheme | Older asks younger's item | Younger asks older's item |
   |---|---|---|
   | Wait-Die (non-preemptive) | Older waits | Younger dies (rolled back) |
   | Wound-Wait (preemptive) | Older wounds (aborts) younger | Younger waits |

   - *Starvation* is different: one transaction keeps waiting while others keep getting the resource.

   </blockquote>
   </details>

24. **Which of the following statements about indexes is TRUE?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) Index improves query performance but slows down updates/inserts  
   (b) Indexes always decrease database size  
   (c) Indexes remove duplicate rows  
   (d) Indexes are used only for foreign keys

   answer: a — Index improves query performance but slows down updates/inserts  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Index improves query performance but slows down updates/inserts.** An index makes searching fast, but every INSERT, UPDATE or DELETE must also change the index, which adds extra work.

   **Why it is right**

   An *index* is a separate sorted structure (usually a B+ tree) that stores key values with pointers to the rows, like the index at the back of a book. With it, the DBMS jumps straight to the matching rows instead of scanning the whole table. The cost is that the index must always stay in step with the table. So writing data becomes slower, and the index itself takes extra disk space.

   **Why the other options are wrong**

   - **(b)** Indexes need extra storage, so they *increase* database size.
   - **(c)** Indexes do not delete duplicate rows. (A *unique* index can stop new duplicates from being inserted, but that is a constraint, not removal.)
   - **(d)** Indexes can be built on any column that is searched often, not only on foreign keys.

   **Remember for the exam**

   | Index type | Key idea |
   |---|---|
   | Primary index | On the ordering key field of a sorted file |
   | Clustered index | Data rows stored physically in index order; only one per table |
   | Secondary (non-clustered) | Separate structure with pointers; many per table |
   | Dense index | One entry for every search key value |
   | Sparse index | Entries for only some values (one per block) |

   - Most DBMSs use **B+ trees** for indexes; hash indexes suit equality search only.

   </blockquote>
   </details>

25. **What is the Cartesian product of two relations R(A,B) with 3 rows and S(C,D) with 4 rows?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 12  
   (c) 16  
   (d) 24

   answer: b — 12  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 12.** The Cartesian product pairs every row of R with every row of S, so the number of rows is $3 \times 4 = 12$.

   **Why it is right**

   The *Cartesian product* (also called cross product, symbol ×) joins each tuple (row) of the first relation with each tuple of the second, with no condition.

   Step 1: R has 3 rows, S has 4 rows.
   Step 2: Each of the 3 rows of R is joined with all 4 rows of S, giving 4 new rows each.
   Step 3: Total rows = 3 × 4 = **12**.

   The result's columns are all columns of R followed by all columns of S: (A, B, C, D), so the *degree* is 2 + 2 = 4.

   **Why the other options are wrong**

   - **(a) 7:** this is 3 + 4, which is the row count you might get from a union, not a product.
   - **(c) 16:** this is 4 × 4; R has only 3 rows.
   - **(d) 24:** this is 3 × 4 × 2; there is no reason to double the result.

   **Remember for the exam**

   | Operation on R (m rows, a columns) and S (n rows, b columns) | Rows | Columns |
   |---|---|---|
   | R × S | m × n | a + b |
   | R ∪ S | at most m + n | a (= b) |
   | R ∩ S | at most min(m, n) | a |
   | R ⋈ S (natural join) | 0 to m × n | a + b − common |

   - In SQL, a cross product is `SELECT * FROM R, S;` or `R CROSS JOIN S`.

   </blockquote>
   </details>

26. **SET concept is used in:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 739]*  
   (a) Network Model  
   (b) Hierarchical Model  
   (c) Relational Model  
   (d) None of these

   answer: a — Network Model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Network Model.** The *set* is the basic building block of the network data model (the CODASYL/DBTG model), where it links one owner record type to many member record types.

   **Why it is right**

   In the network model, data is stored as *records*, and relationships are stored as *set types*. Each set type has one **owner** record type and one **member** record type, and it shows a one-to-many (1:N) link. For example, the set `DEPT-EMP` has a department record as owner and its employee records as members. A record can be a member of many sets, so a record can have many parents. This turns the data into a graph (network) instead of a tree.

   **Why the other options are wrong**

   - **(b) Hierarchical Model:** uses parent–child links in a tree; each child has only one parent. Its basic idea is the tree, not the CODASYL set.
   - **(c) Relational Model:** stores data in tables and links them with foreign keys, not with owner–member sets.
   - **(d) None of these:** wrong, because the network model uses the SET concept.

   **Remember for the exam**

   | Model | Structure | Relationship | Example system |
   |---|---|---|---|
   | Hierarchical | Tree | Parent–child (1:N) | IBM IMS |
   | Network | Graph | Owner–member sets (M:N via link records) | IDMS (CODASYL) |
   | Relational | Tables | Foreign keys | Oracle, MySQL |

   - The relational model was proposed by E. F. Codd in 1970.

   </blockquote>
   </details>

27. **Relational Algebra is:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 739]*  
   (a) Data Definition Language  
   (b) Meta Language  
   (c) Procedural Query Language  
   (d) None of the above

   answer: c — Procedural Query Language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Procedural Query Language.** Relational algebra is a procedural query language: the user gives both *what* data is wanted and the *order of operations* to get it.

   **Why it is right**

   In relational algebra you write a sequence of operations. For example, $\pi_{name}(\sigma_{salary>50000}(Employee))$ means "first select the rows with salary above 50000, then project the name column". Because the steps are spelled out, it is called *procedural*. Every operation takes relations as input and gives a relation as output, so steps can be chained.

   **Why the other options are wrong**

   - **(a) Data Definition Language:** DDL creates and changes structures (`CREATE`, `ALTER`, `DROP`). Relational algebra only queries data.
   - **(b) Meta Language:** a language used to describe another language; this is not what relational algebra is.
   - **(d) None of the above:** wrong, because (c) is correct.

   **Remember for the exam**

   | Language | Type | Says |
   |---|---|---|
   | Relational algebra | Procedural | What + how |
   | Tuple relational calculus | Non-procedural | Only what (uses tuple variables) |
   | Domain relational calculus | Non-procedural | Only what (uses domain variables) |
   | SQL | Mainly declarative (non-procedural) | Only what |

   - Relational algebra and safe relational calculus have the same expressive power (Codd's theorem).
   - Basic operators: σ, π, ∪, −, ×, ρ.

   </blockquote>
   </details>

28. **Key to represent the relationship between tables is called:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 739]*  
   (a) Primary key  
   (b) Secondary Key  
   (c) Foreign Key  
   (d) None of these

   answer: c — Foreign Key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Foreign Key.** A *foreign key* is the key that represents a relationship between two tables by storing the primary key value of one table inside another table.

   **Why it is right**

   Suppose `Department(dept_id, dept_name)` and `Employee(emp_id, name, dept_id)`. The `dept_id` column in `Employee` is a foreign key. It tells us which department each employee belongs to. So the link (relationship) between the two tables lives in this column. The DBMS checks that every foreign key value exists in the parent table; this is called *referential integrity*.

   **Why the other options are wrong**

   - **(a) Primary key:** uniquely identifies rows inside its own table; it does not by itself connect two tables.
   - **(b) Secondary key:** an attribute used for searching or indexing that need not be unique; it does not link tables.
   - **(d) None of these:** wrong, because the foreign key is the correct term.

   **Remember for the exam**

   - Primary key: unique and NOT NULL; one per table.
   - Foreign key: may repeat and may be NULL; many per table.
   - A 1:N relationship is shown by putting the foreign key on the "many" side.
   - An M:N relationship needs a separate *junction (bridge) table* with two foreign keys.
   - Referential actions: `CASCADE`, `SET NULL`, `SET DEFAULT`, `RESTRICT` / `NO ACTION`.

   </blockquote>
   </details>

29. **______ produces the relation that has attributes of R1 and R2.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 739]*  
   (a) Cartesian product  
   (b) Difference  
   (c) Intersection  
   (d) Product

   answer: a — Cartesian product  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Cartesian product.** The Cartesian product R1 × R2 produces a relation whose attributes are all the attributes of R1 followed by all the attributes of R2.

   **Why it is right**

   The *Cartesian product* joins every tuple of R1 with every tuple of R2. Each new tuple contains the values of one R1 row and one R2 row, so the result schema holds the attributes of both relations. If R1 has attributes (A, B) and R2 has (C, D), then R1 × R2 has (A, B, C, D). If R1 has m rows and R2 has n rows, the result has m × n rows.

   **Why the other options are wrong**

   - **(b) Difference:** R1 − R2 keeps the rows of R1 that are not in R2. Its attributes are the same as R1's; it needs union compatible relations.
   - **(c) Intersection:** R1 ∩ R2 keeps only common rows; again the attributes are the same as R1's.
   - **(d) Product:** a loose name for the same idea; in relational algebra the defined operation is called the Cartesian (cross) product, so (a) is the precise answer.

   **Remember for the exam**

   - Degree (number of columns) of R1 × R2 = degree(R1) + degree(R2).
   - Cardinality (number of rows) of R1 × R2 = rows(R1) × rows(R2).
   - Theta join = selection on a Cartesian product: $R \bowtie_{\theta} S = \sigma_{\theta}(R \times S)$.
   - If two relations share a column name, rename (ρ) is used to keep the names distinct.

   </blockquote>
   </details>

30. **Which of the following is a valid SQL type?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq 349], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) CHARACTER  
   (b) NUMERIC  
   (c) FLOAT  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** `CHARACTER`, `NUMERIC` and `FLOAT` are all data types defined in standard SQL.

   **Why it is right**

   A *data type* tells the DBMS what kind of value a column may store. The SQL standard defines:

   - **CHARACTER(n)** (short form `CHAR(n)`): a fixed-length string of n characters.
   - **NUMERIC(p, s)**: an exact number with p total digits and s digits after the decimal point, e.g. `NUMERIC(8,2)` stores 123456.78.
   - **FLOAT(n)**: an approximate floating-point number with at least n binary digits of precision.

   ```sql
   CREATE TABLE Item (
     code   CHARACTER(5),
     price  NUMERIC(8,2),
     weight FLOAT
   );
   ```

   **Why the other options are wrong**

   - **(a), (b), (c)** are each correct alone, so choosing just one of them leaves out the other valid types.

   **Remember for the exam**

   | Group | Standard SQL types |
   |---|---|
   | Character string | CHAR / CHARACTER, VARCHAR / CHARACTER VARYING |
   | Exact numeric | NUMERIC, DECIMAL, INTEGER, SMALLINT, BIGINT |
   | Approximate numeric | FLOAT, REAL, DOUBLE PRECISION |
   | Date and time | DATE, TIME, TIMESTAMP, INTERVAL |
   | Large objects | CLOB, BLOB |

   - `CHAR` pads with spaces to its full length; `VARCHAR` stores only the characters used.

   </blockquote>
   </details>

31. **Which of the following statements are syntactically valid SQL expressions? (1) SELECT NAME FROM EMPLOYEE; (2) SELECT * FROM EMPLOYEE WHERE SALARY = NULL; (3) SELECT * FROM EMPLOYEE WHERE NAME LIKE 'A%'; (4) SELECT * FROM EMPLOYEE WHERE SALARY BETWEEN 30000 AND 50000; (5) SELECT NULL FROM EMPLOYEE;** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*  
   (a) 1, 2, 3 and 4 only  
   (b) 1, 3, 4 and 5 only  
   (c) 1, 2 and 5 only  
   (d) 1, 3 and 5 only

   answer: b — 1, 3, 4 and 5 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 3, 4 and 5 only.** This is the intended answer: statement 2 uses `= NULL`, which is the wrong way to test for NULL. Strictly speaking it still *parses*, but it can never match any row, so exam keys treat it as the invalid one.

   **Why it is right**

   `NULL` means "unknown or missing value". Any comparison with NULL, such as `SALARY = NULL`, gives the result **UNKNOWN**, not TRUE. A `WHERE` clause keeps only rows where the condition is TRUE, so statement 2 always returns zero rows. The correct way to test for NULL is `IS NULL`:

   ```sql
   SELECT * FROM EMPLOYEE WHERE SALARY IS NULL;
   ```

   The other four statements are correct SQL:

   - **Statement 1:** `SELECT NAME FROM EMPLOYEE;` is a normal projection.
   - **Statement 3:** `LIKE 'A%'` finds names starting with A (`%` = any number of characters).
   - **Statement 4:** `BETWEEN 30000 AND 50000` is an inclusive range test.
   - **Statement 5:** `SELECT NULL FROM EMPLOYEE;` is allowed; it prints a NULL value once for each row.

   **Why the other options are wrong**

   - **(a), (c):** include statement 2, the misuse of `= NULL`.
   - **(d):** leaves out statement 4, which is perfectly valid.

   **Remember for the exam**

   - Test NULL with `IS NULL` / `IS NOT NULL`, never with `=` or `<>`.
   - `NULL = NULL` is UNKNOWN, not TRUE.
   - SQL uses three-valued logic: TRUE, FALSE, UNKNOWN.
   - Aggregates (except `COUNT(*)`) ignore NULL values.
   - `LIKE` wildcards: `%` = zero or more characters, `_` = exactly one character.

   </blockquote>
   </details>

32. **Which of the following is a comparison operator in SQL?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) =  
   (b) LIKE  
   (c) BETWEEN  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** `=`, `LIKE` and `BETWEEN` are all used in SQL to compare a column with a value in a `WHERE` condition, so all three count as comparison operators.

   **Why it is right**

   A *comparison operator* checks a value against something and returns TRUE, FALSE or UNKNOWN. SQL has the simple symbols and a few keyword operators (often called *special comparison operators*):

   ```sql
   SELECT * FROM Emp WHERE dept = 'IT';                  -- equal to
   SELECT * FROM Emp WHERE name LIKE 'Ra%';              -- pattern match
   SELECT * FROM Emp WHERE salary BETWEEN 20000 AND 40000; -- range
   ```

   **Why the other options are wrong**

   - **(a), (b), (c):** each one is correct, but choosing only one leaves out the other two valid operators.

   **Remember for the exam**

   | Operator | Meaning |
   |---|---|
   | `=`, `<>` or `!=` | Equal, not equal |
   | `<`, `>`, `<=`, `>=` | Less / greater than |
   | `BETWEEN a AND b` | Value in the range a to b, **both ends included** |
   | `IN (...)` | Value matches any value in a list |
   | `LIKE` | Pattern match with `%` and `_` |
   | `IS NULL` | Value is missing |

   - Logical operators are different: `AND`, `OR`, `NOT`.
   - `NOT BETWEEN`, `NOT IN` and `NOT LIKE` are the negated forms.

   </blockquote>
   </details>

33. **A set of possible data values is called:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) attribute  
   (b) degree  
   (c) tuple  
   (d) domain

   answer: d — domain  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) domain.** A *domain* is the set of all allowed (possible) values for an attribute.

   **Why it is right**

   Every column of a relation takes its values from a domain. For example, the domain of `age` may be whole numbers from 18 to 60, and the domain of `gender` may be {Male, Female, Other}. The domain also fixes the data type, so a value outside it is rejected. Values in a domain should be *atomic* (cannot be split further), which is the idea behind 1NF.

   **Why the other options are wrong**

   - **(a) attribute:** a column name (a property) such as `age`; it *uses* a domain but is not the set of values.
   - **(b) degree:** the number of attributes (columns) in a relation.
   - **(c) tuple:** a single row of a relation.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Relation | Table |
   | Tuple | Row |
   | Attribute | Column |
   | Domain | Set of allowed values of an attribute |
   | Degree (arity) | Number of columns |
   | Cardinality | Number of rows |
   | Relation schema | Name + attributes, e.g. Student(ID, name) |
   | Relation instance | The rows present at one moment |

   - A *domain constraint* checks that each value is from the attribute's domain.

   </blockquote>
   </details>

34. **A data dictionary is a special file that contains:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) The name of all fields in all files  
   (b) The width of all fields in all files  
   (c) The data type of all fields in all files  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A *data dictionary* stores metadata (data about data), including the name, width (size) and data type of every field in every file or table.

   **Why it is right**

   The DBMS needs a central place that describes the database itself. That place is the data dictionary (also called the *system catalog*). For each field it records things like the field name, its data type (number, text, date), its width or length, which table it belongs to, keys and constraints. Users and the DBMS read it to understand the database structure, but it holds no actual business data such as a customer's name.

   **Why the other options are wrong**

   - **(a), (b), (c)** are each true, but each one is only part of what the dictionary keeps. Since all three are stored, "All of the above" is the complete answer.

   **Remember for the exam**

   - Data dictionary = metadata = "data about data".
   - In a DBMS it is also called the **system catalog**.
   - *Active* (online) dictionary: updated automatically by the DBMS. *Passive* (offline) dictionary: maintained by hand.
   - It typically stores: table names, column names, data types, sizes, keys, constraints, indexes, users and access rights.
   - DDL statements (`CREATE`, `ALTER`) change the data dictionary.

   </blockquote>
   </details>

35. **An instance of relational schema R(A,B,C) has distinct values of A, including NULL values. Which one of the following is true?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) A is a candidate key  
   (b) A is not a candidate key  
   (c) A is a Primary Key  
   (d) Both A and C

   answer: b — A is not a candidate key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A is not a candidate key.** A candidate key must uniquely identify every row, and a key attribute may not hold NULL. Because A contains NULL values, A is not accepted as a candidate key.

   **Why it is right**

   A *candidate key* is a minimal set of attributes that uniquely identifies each tuple. NULL means "unknown", so a NULL in a key cannot tell us which row we mean; two unknowns could even be the same real value. Under the usual textbook rule (entity integrity), key attributes must not be NULL, so A fails. Also, a key is a rule about all possible instances; seeing distinct values in one instance does not prove A is a key.

   **Why the other options are wrong**

   - **(a) A is a candidate key:** fails because of the NULL values.
   - **(c) A is a Primary Key:** a primary key is chosen from the candidate keys and must be UNIQUE and NOT NULL, so A cannot be one.
   - **(d) Both A and C:** both parts are false.

   Note: in SQL, a `UNIQUE` constraint (not a primary key) does allow NULLs, so some answer keys mark "A is a candidate key". The standard answer used in these exams is (b).

   **Remember for the exam**

   | Key | Unique? | NULL allowed? |
   |---|---|---|
   | Primary key | Yes | No |
   | Candidate key | Yes | No (textbook rule) |
   | UNIQUE constraint | Yes | Yes (in SQL) |
   | Foreign key | No | Yes |

   - Entity integrity: primary key attributes cannot be NULL.
   - Referential integrity: a foreign key must match a parent key or be NULL.

   </blockquote>
   </details>

36. **The natural join is equal to:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) Cartesian Product  
   (b) Combination of Union and Cartesian product  
   (c) Combination of selection and Cartesian product  
   (d) Combination of projection and Cartesian product

   answer: d — Combination of projection and Cartesian product  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Combination of projection and Cartesian product.** This is the answer standard question banks give. Strictly, a natural join is a Cartesian product, then a selection on equal common attributes, then a projection that removes the duplicate columns.

   **Why it is right**

   A *natural join* (R ⋈ S) joins two relations on all attributes with the same name and keeps only one copy of each common column. It can be written as:

   $$R \bowtie S = \pi_{\text{all distinct attributes}}\big(\sigma_{R.A = S.A}(R \times S)\big)$$

   Step 1: Cartesian product R × S pairs every row of R with every row of S.
   Step 2: Selection σ keeps only pairs whose common attributes are equal.
   Step 3: Projection π drops the repeated common column.

   Among the given options, (d) is the one that names projection, which is the step that makes a natural join different from a theta join or equi-join.

   **Why the other options are wrong**

   - **(a) Cartesian product:** alone it keeps all pairs, matched or not. It equals a natural join only when R and S share no attribute.
   - **(b) Union and Cartesian product:** union is not used in a join.
   - **(c) Selection and Cartesian product:** this gives an equi-join, which still keeps both copies of the common column.

   **Remember for the exam**

   | Join | Definition |
   |---|---|
   | Theta join | σθ(R × S), any condition (<, >, =, ...) |
   | Equi-join | Theta join using only `=`; common column appears twice |
   | Natural join | Equi-join on same-named columns + duplicate column removed |
   | Outer join | Also keeps unmatched rows, filling NULLs |

   </blockquote>
   </details>

37. **A data manipulation command that combines the records from one or more tables is called:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) SELECT  
   (b) PROJECT  
   (c) JOIN  
   (d) PRODUCT

   answer: c — JOIN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) JOIN.** `JOIN` is the data manipulation operation that combines records (rows) from two or more tables, usually by matching related columns.

   **Why it is right**

   Data is spread over many tables after normalization. A JOIN brings it back together. For example:

   ```sql
   SELECT e.name, d.dept_name
   FROM Employee e
   JOIN Department d ON e.dept_id = d.dept_id;
   ```

   Each employee row is combined with the matching department row, so the output shows the name with the department name.

   **Why the other options are wrong**

   - **(a) SELECT:** in relational algebra, select (σ) picks rows from **one** table that satisfy a condition; it does not combine tables.
   - **(b) PROJECT:** project (π) picks columns from **one** table.
   - **(d) PRODUCT:** the Cartesian product pairs every row with every row, with no matching; it does not combine records by their relationship.

   **Remember for the exam**

   | SQL join | Returns |
   |---|---|
   | INNER JOIN | Only matching rows from both tables |
   | LEFT OUTER JOIN | All left rows + matches (NULL if none) |
   | RIGHT OUTER JOIN | All right rows + matches |
   | FULL OUTER JOIN | All rows from both sides |
   | CROSS JOIN | Cartesian product |
   | SELF JOIN | A table joined with itself |
   | NATURAL JOIN | Matches all same-named columns automatically |

   </blockquote>
   </details>

38. **In E-R diagram generalisation is represented by:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 740]*  
   (a) Ellipse  
   (b) Dashed ellipse  
   (c) Rectangle  
   (d) Triangle

   answer: d — Triangle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Triangle.** In an E-R diagram, generalization (and specialization) is drawn with a triangle, usually labelled **IS-A** (or ISA).

   **Why it is right**

   *Generalization* is a bottom-up process: common attributes of several lower-level entities are pulled up into one higher-level entity. For example, `FACULTY` and `STUDENT` both have a name and an address, so they are generalized into `PERSON`. In the diagram, the higher-level entity sits above the triangle and the lower-level entities hang below it. The lower-level entities *inherit* the attributes of the higher-level one.

   ![PERSON entity with attributes P_NAME and P_ADD connected through an IS-A triangle to FACULTY and STUDENT entities](images/database-er-generalization-is-a-triangle.webp)
   *Figure: Generalization of FACULTY and STUDENT into PERSON using an IS-A triangle. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Ellipse:** shows an attribute.
   - **(b) Dashed ellipse:** shows a derived attribute (e.g. age from date of birth).
   - **(c) Rectangle:** shows an entity set.

   **Remember for the exam**

   | Symbol | Meaning |
   |---|---|
   | Rectangle | Strong entity |
   | Double rectangle | Weak entity |
   | Ellipse | Attribute |
   | Underlined ellipse | Key attribute |
   | Double ellipse | Multivalued attribute |
   | Dashed ellipse | Derived attribute |
   | Diamond | Relationship |
   | Double diamond | Identifying relationship |
   | Triangle (IS-A) | Generalization / specialization |

   - Generalization = bottom-up; specialization = top-down; aggregation = treating a relationship as an entity.

   </blockquote>
   </details>

39. **A table joined with itself is called:** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 741]*  
   (a) Join  
   (b) Self Join  
   (c) Outer Join  
   (d) Equal Join

   answer: b — Self Join  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Self Join.** A self join joins a table with itself, so rows of the same table can be compared with each other.

   **Why it is right**

   It is not a new join keyword. We simply use the same table twice with two different *aliases* (short names), so SQL can treat them as two copies. A classic use is an employee table where `manager_id` points to another employee's `emp_id`:

   ```sql
   SELECT e.name AS employee, m.name AS manager
   FROM Employee e
   JOIN Employee m ON e.manager_id = m.emp_id;
   ```

   Here `e` stands for the employee copy and `m` for the manager copy of the same table.

   **Why the other options are wrong**

   - **(a) Join:** a general term for combining tables; it does not say the table is joined with itself.
   - **(c) Outer Join:** keeps unmatched rows from one or both tables, filling NULLs; it is about missing matches, not the same table.
   - **(d) Equal Join:** (equi-join) uses an `=` condition between any two tables; again not specific to one table.

   **Remember for the exam**

   - Self join **needs table aliases**; otherwise column names would be ambiguous.
   - It is used for hierarchies (employee–manager), finding pairs in one table, or comparing rows.
   - A self join can be inner or outer (e.g. `LEFT JOIN` to also list the top boss with NULL manager).
   - A foreign key that refers to its own table (self-referencing key) is usually queried with a self join.

   </blockquote>
   </details>

40. **______ data type can store unstructured data.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 741]*  
   (a) RAW  
   (b) CHAR  
   (c) NUMERIC  
   (d) VARCHAR

   answer: a — RAW  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) RAW.** The Oracle `RAW` data type stores binary data exactly as it is given, so it is used for unstructured data such as images, sound or other files.

   **Why it is right**

   *Unstructured data* has no fixed character or number format, for example a picture, an audio clip or a document file. The database must keep its exact bytes. `RAW` (and the older `LONG RAW`) stores bytes without converting them between character sets, so the data comes back unchanged. Character types would try to read the bytes as text, and number types only hold numbers.

   **Why the other options are wrong**

   - **(b) CHAR:** fixed-length character string; meant for text.
   - **(c) NUMERIC:** stores numbers only.
   - **(d) VARCHAR:** variable-length character string; meant for text.

   **Remember for the exam**

   | Type (Oracle) | Stores |
   |---|---|
   | RAW(n) | Binary data, up to 2000 bytes (32767 with extended size) |
   | LONG RAW | Binary data up to 2 GB (old, replaced by BLOB) |
   | BLOB | Large binary object (images, video) |
   | CLOB | Large character text |
   | BFILE | Pointer to a binary file stored outside the database |

   - In standard SQL / SQL Server, the binary types are `BINARY`, `VARBINARY` and `BLOB`.
   - New designs should use **BLOB** instead of LONG RAW.

   </blockquote>
   </details>

## Keys in DBMS (34)

1. **In airline reservation system, the entities are date, flight number, place of departure, destination, type of plane and seats available. The primary key is** *[nipu bhai mcq 330]*  
   (a) Flight number  
   (b) Flight number + place of departure  
   (c) Flight number + date  
   (d) Flight number + destination

   answer: c — Flight number + date  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Flight number + date.** The same flight number flies every day, so the number alone repeats; flight number together with the date points to exactly one flight.

   A *primary key* is the set of attributes that uniquely identifies each row, with no extra (unnecessary) attribute. Think of flight "BG-147". It runs Dhaka → Chattogram today, tomorrow and the day after. So many rows have the same flight number, and the flight number cannot be the key by itself. Once we add the date, "BG-147 on 10-12-2026" is one single flight, with one plane type and one count of seats available.

   **Why the other options are wrong**
   - (a) Flight number alone repeats every day, so it is not unique.
   - (b) Flight number + place of departure still repeats daily — the same flight leaves the same airport every day.
   - (d) Flight number + destination has the same problem; the destination does not change day to day.

   **Remember for the exam**
   - A key made of two or more attributes is a **composite key** — flight number + date is one.
   - The key must be **minimal**: adding departure place to (flight number, date) would make a *super key*, not a candidate key.
   - Ask yourself: "Which attribute changes from one row to the next for the same thing?" — that attribute (here the date) usually belongs in the key.
   - Similar exam cases: (RollNo, CourseID) for enrollment, (AccountNo, TransactionDate, TransactionID) for transactions.

   </blockquote>
   </details>

2. **What is TRUE about Keys?** *[nipu bhai mcq 330]*  
   (a) Relational databases rely heavily on keys  
   (b) Any row or record in the table can be uniquely identified with this field  
   (c) Relationships between tables can also be established using it  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Keys are central to the relational model: they identify each row uniquely, and they link tables together.

   A *key* is an attribute (column) or a set of attributes whose values identify a row. All three statements are true:
   - **(a)** A relational database has no pointers between rows. It finds and connects data only through key values, so it relies heavily on keys.
   - **(b)** A key value is unique, so using it you can pick out exactly one row (record).
   - **(c)** A *foreign key* in one table stores the primary key value of another table. This is how relationships (for example, Employee → Department) are built.

   Since (a), (b) and (c) are all correct, the answer is (d).

   **Remember for the exam**

   | Key | Meaning |
   |---|---|
   | Super key | Any set of attributes that identifies rows uniquely (may have extra attributes) |
   | Candidate key | A minimal super key |
   | Primary key | The candidate key chosen by the designer; no NULLs, unique |
   | Alternate key | A candidate key not chosen as primary key |
   | Composite key | A key made of two or more attributes |
   | Foreign key | An attribute that refers to the primary key of another (or the same) table |
   | Surrogate key | An artificial key (like an auto-number ID) with no business meaning |

   </blockquote>
   </details>

3. **What is TRUE about the Candidate key?** *[nipu bhai mcq 332]*  
   (a) Candidate keys are considered for all attributes except the primary key  
   (b) Both the candidate keys and the primary key are equally strong  
   (c) Both A and B  
   (d) None of the above

   answer: c — Both A and B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both A and B.** This quiz treats both statements as true: candidate keys are the "other" possible keys besides the chosen primary key, and every candidate key is just as able to identify rows as the primary key.

   A *candidate key* is a **minimal super key** — a smallest set of attributes that can uniquely identify every row. A table can have several candidate keys. The designer picks one of them as the *primary key*.

   - Statement (b) is clearly right: all candidate keys are "equally strong", because each one alone can uniquely identify rows. The primary key is not more unique than the others; it is simply the one chosen.
   - Statement (a) is loosely worded. Strictly, the primary key is itself one of the candidate keys; the candidate keys that are left over are called *alternate keys*. The quiz means that candidate keys are the keys considered apart from the one already picked as primary key. With that reading, the expected answer is (c).

   **Why the other options are wrong**
   - (a) alone or (b) alone — the quiz accepts both statements, so picking one is incomplete.
   - (d) None — wrong, because (b) is certainly true.

   **Remember for the exam**
   - Every primary key is a candidate key; every candidate key is a super key.
   - Candidate key = minimal super key (no attribute can be removed).
   - Primary key: unique and **NOT NULL**; only one per table.
   - Candidate keys not chosen → **alternate keys**.
   - Example: in `Student(Roll, Email, Name)`, Roll and Email are candidate keys; if Roll is primary, Email is the alternate key.

   </blockquote>
   </details>

4. **Choose the correct statements:** *[nipu bhai mcq 332]*  
   (a) An alternate key is a candidate key that is not a primary key.  
   (b) An alternate key is a primary key that is not a candidate key.  
   (c) An alternate key is a candidate key that is also a primary key.  
   (d) None of the above

   answer: a — An alternate key is a candidate key that is not a primary key.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) An alternate key is a candidate key that is not a primary key.** When a table has several candidate keys, one becomes the primary key and the rest are called alternate keys.

   A *candidate key* is a minimal set of attributes that uniquely identifies each row. Suppose `Employee(EmpID, NID, Email, Name)`. Here EmpID, NID (national ID) and Email are each unique, so all three are candidate keys. If the designer chooses **EmpID** as the *primary key*, then **NID** and **Email** are *alternate keys*. They could still identify rows, but they were not selected. In SQL, alternate keys are usually declared with a `UNIQUE` constraint.

   **Why the other options are wrong**
   - (b) Every primary key is a candidate key, so "a primary key that is not a candidate key" cannot exist.
   - (c) A candidate key that *is* the primary key is just the primary key, not an alternate key.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**
   - Candidate keys = Primary key + Alternate keys.
   - Alternate key is also called a *secondary key* in some books.
   - Primary key: no NULL allowed. Alternate key with `UNIQUE`: in most DBMSs, NULL is allowed unless you also add `NOT NULL`.
   - A table has exactly **one** primary key but can have **zero or more** alternate keys.

   </blockquote>
   </details>

5. **An attribute of the table matching the primary key of another table, is called as** *[nipu bhai mcq 333]*  
   (a) Foreign key  
   (b) Secondary key  
   (c) Candidate key  
   (d) Composite key

   answer: a — Foreign key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Foreign key.** A foreign key is a column in one table whose values must match the primary key values of another (referenced) table.

   The foreign key is the "link" between two tables. The table that holds the foreign key is the *referencing* (child) table. The table whose primary key it points to is the *referenced* (parent) table. In the figure, `employee_info.dept_id` is a foreign key that points to `department_info.dept_ID`. Each employee's dept_id must be a department that really exists (or be NULL).

   ![Two tables: department_info with primary key dept_ID, and employee_info with foreign key dept_id pointing to it](images/database-foreign-key-example.webp)
   *Figure: A foreign key in the referencing table points to the primary key of the referenced table. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (b) A secondary key is an alternate or non-unique search key; it does not point to another table.
   - (c) A candidate key is a minimal unique identifier **inside** its own table.
   - (d) A composite key is any key made of two or more columns; it says nothing about another table.

   **Remember for the exam**
   - Foreign key values may **repeat** and may be **NULL** (unless declared NOT NULL).
   - A foreign key can refer to its **own** table (self-referencing), e.g. `Employee.manager_id → Employee.emp_id`.
   - The rule it enforces is called **referential integrity**.
   - Actions on parent delete/update: `CASCADE`, `SET NULL`, `SET DEFAULT`, `RESTRICT` / `NO ACTION`.

   </blockquote>
   </details>

6. **The employee salary should not be greater than 2000. This is** *[nipu bhai mcq 333]*  
   (a) Integrity constraint  
   (b) Referential constraint  
   (c) Over-defined constraint  
   (d) Feasible constraint

   answer: a — Integrity constraint  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Integrity constraint.** "Salary must not be greater than 2000" limits the values a column may take, which is a *domain* type of integrity constraint.

   An *integrity constraint* is a rule that the data in a database must always obey, so the data stays correct and meaningful. The DBMS rejects any insert or update that breaks the rule. A *domain constraint* is the kind of integrity constraint that restricts the allowed values of one attribute — its data type, range or format. In SQL this rule is written with `CHECK`:

   ```sql
   CREATE TABLE Employee (
     EmpID  INT PRIMARY KEY,
     Salary INT CHECK (Salary <= 2000)
   );
   ```

   **Why the other options are wrong**
   - (b) A referential constraint is about a foreign key matching a primary key in another table — it does not limit a value range.
   - (c) "Over-defined constraint" is not a standard DBMS term.
   - (d) "Feasible constraint" comes from optimization (linear programming), not database integrity.

   **Remember for the exam**
   - **Domain constraint** — values must be of the right type/range (`CHECK`, `NOT NULL`, data type).
   - **Entity integrity** — primary key cannot be NULL.
   - **Key constraint** — key values must be unique (`PRIMARY KEY`, `UNIQUE`).
   - **Referential integrity** — a foreign key must match an existing primary key or be NULL.
   - Constraints across many tables can be written as **assertions**; procedural rules use **triggers**.

   </blockquote>
   </details>

7. **A super key is defined as a set of attributes that** *[nipu bhai mcq 333]*  
   (a) uniquely identifies a tuple and has no redundant attribute  
   (b) uniquely identifies a tuple but may contain extra attributes  
   (c) is chosen by the DBA only  
   (d) is always minimal

   answer: b — uniquely identifies a tuple but may contain extra attributes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) uniquely identifies a tuple but may contain extra attributes.** A super key only has to be unique; it does not have to be minimal.

   A *tuple* is a row. A *super key* is any set of one or more attributes whose combined value is different for every row. Because minimality is not required, you can add any extra attribute to a super key and it stays a super key. Example: in `Student(Roll, Name, Dept)`, {Roll} is a super key, and so are {Roll, Name} and {Roll, Name, Dept}. The whole set of attributes of a relation is always a super key.

   ![Three nested ovals: Super Key on the outside, Candidate Key inside it, Primary Key in the centre](images/database-super-candidate-primary-key.jpg)
   *Figure: Every primary key is a candidate key, and every candidate key is a super key. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) "No redundant attribute" describes a **candidate key**, not a super key.
   - (c) A super key is a property of the data, not a choice made by the DBA. The DBA *chooses* the primary key.
   - (d) "Always minimal" is again the candidate key; a super key may be non-minimal.

   **Remember for the exam**
   - Super key ⊇ Candidate key ⊇ Primary key.
   - Candidate key = minimal super key.
   - If a relation has n attributes and one attribute A is a candidate key, the number of super keys containing A is $2^{n-1}$.
   - The set of all attributes is always a super key.

   </blockquote>
   </details>

8. **Which of the following is a minimal super key?** *[nipu bhai mcq 333]*  
   (a) Super key  
   (b) Foreign key  
   (c) Candidate key  
   (d) Composite key

   answer: c — Candidate key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Candidate key.** A candidate key is a super key from which no attribute can be removed without losing uniqueness — that is what "minimal" means.

   Start with a *super key*: any set of attributes that uniquely identifies each row. Now try removing attributes one by one. If removing any attribute makes the set non-unique, the set is *minimal*, and that minimal super key is called a *candidate key*. Example: in `Student(Roll, Email, Name)`, {Roll, Name} is a super key but not minimal, because {Roll} alone is unique. {Roll} and {Email} are minimal, so both are candidate keys.

   **Why the other options are wrong**
   - (a) A super key need not be minimal; it may contain extra attributes.
   - (b) A foreign key refers to another table's key; it is not required to be unique in its own table.
   - (d) A composite key just has two or more attributes; it may or may not be minimal.

   **Remember for the exam**
   - Minimal super key = candidate key.
   - Chosen candidate key = primary key; the rest = alternate keys.
   - A candidate key can be a single attribute (simple) or several attributes (composite).
   - Attributes that appear in any candidate key are **prime attributes**; the others are **non-prime** — these words are used in 2NF/3NF definitions.

   </blockquote>
   </details>

9. **If a relation has more than one candidate key, then** *[nipu bhai mcq 333]*  
   (a) all are primary keys  
   (b) one is chosen as primary key and others are alternate keys  
   (c) none can be primary key  
   (d) all are foreign keys

   answer: b — one is chosen as primary key and others are alternate keys  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) one is chosen as primary key and others are alternate keys.** A table can have many candidate keys but only one primary key.

   A *candidate key* is any minimal set of attributes that identifies each row uniquely. If a table has several of them, the designer picks **one** to be the *primary key* — usually the shortest, most stable one that never changes and is never NULL. The candidate keys that were not picked are called *alternate keys*. Example: `Customer(CustID, NID, Phone)` — all three are unique. Choose CustID as the primary key; NID and Phone become alternate keys.

   **Why the other options are wrong**
   - (a) A relation can have only **one** primary key (though that key may have several columns).
   - (c) One of them must be chosen as the primary key, so "none" is wrong.
   - (d) A foreign key points to another table's key; candidate keys are not foreign keys by default.

   **Remember for the exam**
   - Candidate keys = 1 primary key + 0 or more alternate keys.
   - Primary key rules: unique, NOT NULL, ideally stable.
   - Alternate keys are enforced with `UNIQUE` in SQL.
   - A primary key with two or more columns is a **composite primary key** — it is still one key.

   </blockquote>
   </details>

10. **Select the correct statement from the following on referential integrity.** *[nipu bhai mcq 337]*  
   (a) Referential integrity constraints check whether the primary key values are unique.  
   (b) Referential integrity constraints are specified between two relations in a schema.  
   (c) Referential integrity constraints check whether an attribute value lies in the given range.  
   (d) Referential integrity constraints are specified between entities having recursive relationships

   answer: b — Referential integrity constraints are specified between two relations in a schema.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Referential integrity constraints are specified between two relations in a schema.** The rule connects a foreign key in one relation to the primary key of another relation.

   *Referential integrity* says: every value of a foreign key must either be NULL or match an existing primary key value in the referenced relation. Because it involves a "referencing" relation and a "referenced" relation, it is defined **between two relations** (they can also be the same relation in a self-reference). Example: `Employee.dept_id` must be a `dept_id` that exists in `Department`.

   **Why the other options are wrong**
   - (a) Checking that primary key values are unique is the **key constraint** (and NOT NULL is entity integrity).
   - (c) Checking that a value lies in a given range is a **domain constraint** (`CHECK`).
   - (d) It is not limited to entities with recursive relationships; it applies to any foreign key.

   **Remember for the exam**

   | Constraint | Specified on | Rule |
   |---|---|---|
   | Domain | One attribute | Value must be in the allowed type/range |
   | Key | One relation | Key values must be unique |
   | Entity integrity | One relation | Primary key cannot be NULL |
   | Referential integrity | Two relations | Foreign key = existing primary key value or NULL |

   - This is a standard GATE-style question.

   </blockquote>
   </details>

11. **Consider the following statements 1. An entity integrity constraint states that no primary key value can be null 2. A referential integrity constraint is specified between two relations 3. A foreign key cannot be used to refer to its own relation. Identify which of the above statements is/are correct?** *[nipu bhai mcq 338]*  
   (a) Only 1  
   (b) Only 2  
   (c) Only 2 and 3  
   (d) Only 1 and 2

   answer: d — Only 1 and 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Only 1 and 2.** Statements 1 and 2 are true; statement 3 is false because a foreign key can refer to its own relation.

   Check each statement:
   - **Statement 1 — true.** *Entity integrity* says no primary key value can be NULL. The primary key is how we tell rows apart, and NULL means "unknown", so a NULL key could not identify anything.
   - **Statement 2 — true.** *Referential integrity* is defined between two relations: the referencing relation (holding the foreign key) and the referenced relation (holding the primary key).
   - **Statement 3 — false.** A foreign key may point to the primary key of the **same** relation. This is called a *self-referencing* or *recursive* foreign key.

   ```sql
   CREATE TABLE Employee (
     EmpID     INT PRIMARY KEY,
     Name      VARCHAR(50),
     ManagerID INT REFERENCES Employee(EmpID)
   );
   ```

   Here each employee's ManagerID points to another row of the same Employee table.

   **Why the other options are wrong**
   - (a) Only 1 — misses statement 2, which is true.
   - (b) Only 2 — misses statement 1, which is true.
   - (c) Only 2 and 3 — statement 3 is false.

   **Remember for the exam**
   - Primary key: unique + NOT NULL (entity integrity).
   - Foreign key: may be NULL, may repeat, may refer to its own table.
   - Self-referencing foreign keys model hierarchies: manager–employee, category–subcategory, prerequisite courses.

   </blockquote>
   </details>

12. **Which of the following statements concerning relational database is true?** *[nipu bhai mcq 338]*  
   (a) A foreign key field may be null.  
   (b) A primary key field may be null.  
   (c) All relations must be in at least third normal form  
   (d) The primary key fields of a relation must be adjacent

   answer: a — A foreign key field may be null.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A foreign key field may be null.** A NULL foreign key simply means "this row is not linked to any row in the other table yet", which referential integrity allows.

   Example: in `Employee(EmpID, Name, DeptID)`, a newly hired employee may not be given a department yet. Then `DeptID` is NULL. Referential integrity only demands that a **non-null** foreign key value must match an existing primary key. A NULL value matches nothing and breaks no rule. If the designer wants every employee to have a department, they must add `NOT NULL` to the foreign key column.

   **Why the other options are wrong**
   - (b) A primary key can **never** be NULL — this is the *entity integrity* rule.
   - (c) The relational model does not force any normal form. Tables in 1NF or 2NF are still valid relations; 3NF is only a good design goal.
   - (d) The columns of a primary key can appear anywhere in the table; column order does not matter in a relation.

   **Remember for the exam**
   - Primary key → unique + NOT NULL.
   - Foreign key → may be NULL, may repeat (many children can point to one parent).
   - Unique key → unique, but usually allows NULL.
   - In a relation, the order of rows and the order of columns are not important.
   - A relation must at least be in **1NF** (atomic values) to be called a relation.

   </blockquote>
   </details>

13. **Consider the entity relationship which consists of two entity sets, customer and loan, related through a binary relationship set borrower. A directed line(->) from the relationship set borrower to the entity set loan specified that borrower is either a______ or ______ relationship.** *[nipu bhai mcq 338]*  
   (a) One to one, many to one  
   (b) many to many, one to many  
   (c) Many to many, one to one  
   (d) One to One, Many to Many

   answer: a — One to one, many to one  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) One to one, many to one.** In Chen/Silberschatz ER notation an arrow means "at most one", so an arrow pointing at loan says each customer is linked to at most one loan.

   *Mapping cardinality* tells how many entities on one side can be linked to entities on the other side through a relationship set. In the Silberschatz notation:
   - A **directed line (→)** from the relationship set to an entity set means "**one**" on that side.
   - An **undirected line (—)** means "**many**".

   Here the arrow goes from *borrower* to *loan*, so each customer can borrow at most one loan. The customer side has no arrow, so we don't know yet:
   - If customer also has an arrow → each loan has at most one customer → **one-to-one**.
   - If customer has a plain line → a loan can have many customers → **many-to-one** (customer to loan).

   So the relationship is either one-to-one or many-to-one.

   ![ER diagram: many Credit card entities linked by Belongs to with an arrow pointing to one Customer](images/database-many-to-one-er-arrow.png)
   *Figure: A many-to-one relationship — the arrow points to the "one" side. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (b), (c), (d) include **many-to-many** (or one-to-many from customer to loan). Those need the loan side to be "many", but the arrow says loan is "one".

   **Remember for the exam**
   - Arrow (→) = one; plain line (—) = many.
   - Double line = **total participation** (every entity must take part).
   - Four cardinalities: 1:1, 1:N, N:1, M:N.
   - An M:N relationship needs its own table when converted to relations.

   </blockquote>
   </details>

14. **If a system can enforce referential integrity, then this ensures that** *[nipu bhai mcq 338]*  
   (a) A record can never contain a null value for a foreign key attribute.  
   (b) A non-null foreign key attribute always refers to another record.  
   (c) A foreign key attributes in a record always refers to another record which contains nulls.  
   (d) A foreign key attribute in a record always refers to another record which does not contain nulls.

   answer: b — A non-null foreign key attribute always refers to another record.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A non-null foreign key attribute always refers to another record.** Referential integrity guarantees that every foreign key value that is not NULL matches a real row in the referenced table.

   *Referential integrity* is the rule that keeps links between tables valid. If an `Order` row has `CustomerID = 105`, then a `Customer` row with ID 105 must exist. The DBMS enforces this by:
   - rejecting an insert or update of a child row whose foreign key value has no matching parent, and
   - blocking, cascading or setting NULL when a parent row that is still referenced is deleted or updated.

   NULL foreign keys are allowed — they just mean "no link".

   **Why the other options are wrong**
   - (a) Referential integrity does **not** ban NULL foreign keys. To ban them you need an extra `NOT NULL` constraint.
   - (c) The referenced record has nothing to do with containing NULLs.
   - (d) Same problem — the rule says nothing about NULLs inside the referenced record (its primary key cannot be NULL, but other columns can).

   **Remember for the exam**
   - Operations that can violate referential integrity: **insert into child**, **update child's foreign key**, **delete from parent**, **update parent's primary key**.
   - Operations that are always safe: **insert into parent**, **delete from child**.
   - `ON DELETE CASCADE` deletes child rows automatically; `ON DELETE SET NULL` sets their foreign key to NULL.
   - This is GATE CS 1997.

   </blockquote>
   </details>

15. **Which of the following statements is correct with respect to entity integrity?** *[nipu bhai mcq 354]*  
   (a) Entity integrity constraints specify that primary key values can be composite.  
   (b) Entity integrity constraints are specified on individual relations.  
   (c) Entity integrity constraints are specified between weak entities.  
   (d) When entity integrity rules are enforced, a tuple in one relation that refers to another relation must refer to an existing tuple.

   answer: b — Entity integrity constraints are specified on individual relations.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Entity integrity constraints are specified on individual relations.** The rule "primary key cannot be NULL" is checked inside each relation by itself; it does not involve any other relation.

   *Entity integrity* says: no attribute that is part of the primary key may contain NULL. The reason: the primary key is how we identify each *entity* (row). A NULL means "unknown", and an unknown value cannot identify anything. Because the check only looks at the primary key of one table, it is defined on **individual relations**.

   **Why the other options are wrong**
   - (a) Whether a key may be composite (multi-column) is a design choice, not what entity integrity says.
   - (c) It is not limited to weak entities; it applies to every relation with a primary key.
   - (d) "A tuple that refers to another relation must refer to an existing tuple" is the definition of **referential integrity**, not entity integrity.

   **Remember for the exam**
   - Entity integrity → one relation → primary key NOT NULL.
   - Referential integrity → two relations → foreign key matches a primary key or is NULL.
   - Key constraint → key values are unique.
   - Domain constraint → each value is from the attribute's allowed domain.
   - Entity integrity + key constraint together give the full meaning of `PRIMARY KEY` in SQL (unique + NOT NULL).

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both 2 and 3 can cause its violation.** Inserting a child row (into S) or deleting a parent row (from R) can break the link; the other two operations cannot.

   Here **R** is the *referenced* (parent) relation and **S** is the *referencing* (child) relation, because `S.d` is a foreign key pointing to R's primary key. Referential integrity requires every non-null `d` value in S to exist in R.

   Check each operation:
   - **Step 1 — Insert into R:** adds a new parent value. No child points to it yet, so nothing breaks. Safe.
   - **Step 2 — Insert into S:** the new row's `d` may be a value that does not exist in R. This **can violate** the rule.
   - **Step 3 — Delete from R:** the deleted parent value may still be used by some rows in S, leaving them pointing to nothing. This **can violate** the rule (unless CASCADE / SET NULL is set).
   - **Step 4 — Delete from S:** removing a child row removes a reference; no row is left dangling. Safe.

   **Why the other options are wrong**
   - (a) Operations 2 and 3 can violate it.
   - (b) Operations 1 and 4 can never violate it.
   - (c) 1 and 4 are exactly the two safe operations.

   **Remember for the exam**

   | Operation | Parent (referenced) | Child (referencing) |
   |---|---|---|
   | Insert | Safe | May violate |
   | Delete | May violate | Safe |
   | Update key / FK | May violate | May violate |

   - This is GATE CS 1997.

   </blockquote>
   </details>

17. **The following table has two attributes A and C where A is the primary key and C is the foreign key referencing A with on-delete cascade.** *[nipu bhai mcq 359]*  
   ![Table with first row A: 2 3 4 6 7 9 6 and second row B: 4 4 3 2 2 5 4](images/database-p359-q146-fk-table.jpg)

   The set of all tuples that must be additionally deleted to preserve referential integrity when the tuple (2, 4) is deleted is

   (a) (3, 4) and (6, 4)  
   (b) (5, 2) and (7, 2)  
   (c) (5, 2) (7,2) and (9,5)  
   (d) (3, 4), (4, 3) and (6, 4)

   answer: c — (5, 2) (7,2) and (9,5)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) (5, 2), (7, 2) and (9, 5).** Deleting key 2 removes every row whose C is 2, and that in turn removes every row whose C is one of the newly deleted keys — the cascade continues.

   The table (A is the primary key, C is a foreign key referring to A, with `ON DELETE CASCADE`):

   | A | C |
   |---|---|
   | 2 | 4 |
   | 3 | 4 |
   | 4 | 3 |
   | 5 | 2 |
   | 7 | 2 |
   | 9 | 5 |
   | 6 | 4 |

   `ON DELETE CASCADE` means: when a parent row is deleted, every row that refers to it is deleted automatically.

   - **Step 1:** Delete (2, 4). The key value **A = 2** disappears.
   - **Step 2:** Rows with **C = 2** now point to nothing, so they are deleted: **(5, 2)** and **(7, 2)**. Keys 5 and 7 disappear.
   - **Step 3:** Rows with **C = 5**: **(9, 5)** is deleted. Rows with C = 7: none.
   - **Step 4:** Key 9 disappears. Rows with C = 9: none. The cascade stops.

   Additionally deleted: (5, 2), (7, 2), (9, 5).

   **Why the other options are wrong**
   - (a) and (d) delete rows with C = 4 — but C = 4 points to A = 4, which is still present. Deleting (2, 4) removes key 2, not key 4.
   - (b) stops after one level and forgets that deleting key 5 also removes (9, 5).

   **Remember for the exam**
   - Cascade follows the **primary key value of the deleted row** (A), not its foreign key value (C).
   - Cascade is **recursive** — keep going until no more rows are affected.
   - Other options: `SET NULL` (child FK becomes NULL), `RESTRICT` / `NO ACTION` (delete is refused).
   - This is GATE CS 2005.

   </blockquote>
   </details>

18. **Constraints are specified as a part of** *[nipu bhai mcq 360]*  
   (a) Data definition  
   (b) Data manipulation  
   (c) Data control  
   (d) None of these

   answer: a — Data definition  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Data definition.** Constraints are part of the table's structure (schema), so they are declared with DDL commands such as `CREATE TABLE` and `ALTER TABLE`.

   *DDL (Data Definition Language)* is the part of SQL that defines the structure of the database: tables, columns, data types and the rules on them. A *constraint* is such a rule — for example `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `NOT NULL`, `CHECK`, `DEFAULT`. Because they describe the schema, they are written while defining the table:

   ```sql
   CREATE TABLE Account (
     AccNo   INT PRIMARY KEY,
     Balance DECIMAL(10,2) CHECK (Balance >= 0)
   );
   ALTER TABLE Account ADD CONSTRAINT uq_acc UNIQUE (AccNo);
   ```

   The DBMS stores these rules in its *data dictionary* and checks them on every insert, update and delete.

   **Why the other options are wrong**
   - (b) DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) works with the data; it is *checked* by constraints but does not define them.
   - (c) DCL (`GRANT`, `REVOKE`) controls user permissions, not data rules.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**

   | SQL part | Commands |
   |---|---|
   | DDL | CREATE, ALTER, DROP, TRUNCATE, RENAME |
   | DML | SELECT, INSERT, UPDATE, DELETE |
   | DCL | GRANT, REVOKE |
   | TCL | COMMIT, ROLLBACK, SAVEPOINT |

   - The schema and its constraints are stored in the **data dictionary** (metadata).

   </blockquote>
   </details>

19. **Which statement is true?** *[nipu bhai mcq 368]*  
   (a) A candidate Key is a set of attributes that can uniquely identify a tuple.  
   (b) A primary Key is a set of attributes that can uniquely identify a tuple in a relation.  
   (c) A super Key uniquely identifies each tuple in a relation. It must contain unique values and cannot have NULL values.  
   (d) A Foreign Key is an attribute in one relation that refers to the primary key of another relation.

   answer: d — A Foreign Key is an attribute in one relation that refers to the primary key of another relation.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A Foreign Key is an attribute in one relation that refers to the primary key of another relation.** This is the exact, standard definition; the other statements are incomplete or wrong.

   Look at each statement carefully:
   - **(a)** A candidate key does identify a tuple uniquely, but the definition misses the key word **minimal**. Without "minimal" it describes a super key.
   - **(b)** A primary key does identify tuples, but it is more specific: it is the **one candidate key chosen** by the designer, and it can never be NULL. The statement again reads like a super key.
   - **(c)** This mixes up terms. "Must contain unique values and cannot have NULL values" is the rule for a **primary key**, not a super key. A super key is only a set of attributes that identifies rows; nothing about NULL is part of its definition.
   - **(d)** Correct and complete: a *foreign key* in one relation refers to the primary key of another (or the same) relation, and it links the two tables.

   Strictly, (a) and (b) are not false, only loose; but (d) is the only statement that matches the textbook definition exactly, so it is the intended answer.

   **Remember for the exam**
   - Super key: any set of attributes that identifies tuples (may have extra attributes).
   - Candidate key: **minimal** super key.
   - Primary key: chosen candidate key; unique + NOT NULL.
   - Foreign key: refers to a primary (or unique) key; may be NULL and may repeat.
   - Relation: Super key ⊇ Candidate key ⊇ Primary key.

   </blockquote>
   </details>

20. **Which of the following is not an integrity constraint?** *[nipu bhai mcq 369], [nipu bhai mcq clouditorg exam]*  
   (a) Not null  
   (b) Positive  
   (c) Unique  
   (d) Check ‘predicate’

   answer: b — Positive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Positive.** SQL has no constraint called "positive". To keep a number positive you must write it yourself as a `CHECK` constraint.

   An *integrity constraint* is a rule that the DBMS enforces on the data so it stays valid. In SQL the built-in constraints are `NOT NULL`, `UNIQUE`, `PRIMARY KEY`, `FOREIGN KEY`, `CHECK` and `DEFAULT`. "Positive" is only a description of a value (greater than zero). It becomes a rule only when written with CHECK:

   ```sql
   Salary INT CHECK (Salary > 0)
   ```

   ![Mind map of integrity constraints: entity integrity, referential integrity, domain constraints (NOT NULL, CHECK), key constraints (PRIMARY KEY, UNIQUE), assertions and triggers](images/database-integrity-constraints-types.webp)
   *Figure: Types of integrity constraints. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) `NOT NULL` is a real constraint: the column must always have a value.
   - (c) `UNIQUE` is a real constraint: no two rows can have the same value in that column.
   - (d) `CHECK (predicate)` is a real constraint: each row must make the predicate (condition) true.

   **Remember for the exam**
   - NOT NULL and CHECK are **domain** constraints.
   - PRIMARY KEY and UNIQUE are **key** constraints.
   - PRIMARY KEY = UNIQUE + NOT NULL.
   - FOREIGN KEY enforces **referential integrity**.
   - Multi-table rules → **assertion**; rules that run code on an event → **trigger**.

   </blockquote>
   </details>

21. **Student(ID, name, dept name, tot_credit)** *[nipu bhai mcq 369]*  
   In this query which attributes form the primary key?

   (a) Name  
   (b) Dept  
   (c) tot_credit  
   (d) ID

   answer: d — ID  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ID.** Each student has a different ID, while name, department and total credits can be the same for many students.

   A *primary key* must have a **unique** value in every row and must never be NULL. Look at the attributes of `Student(ID, name, dept_name, tot_credit)`:
   - Two students can share the same **name** (for example, two "Rahim"s).
   - Many students study in the same **dept_name** (for example, CSE).
   - Many students can have the same **tot_credit** (for example, 120).
   - **ID** is given so that each student gets a different number.

   So ID is the only attribute that can identify a student uniquely, and it is the primary key. (In Silberschatz's university schema, the primary key is shown underlined: Student(<u>ID</u>, name, dept_name, tot_cred).)

   **Why the other options are wrong**
   - (a) Name can repeat.
   - (b) Department is shared by many students; in fact dept_name is a **foreign key** to the Department table.
   - (c) Total credits can repeat.

   **Remember for the exam**
   - Pick the attribute whose value is **never repeated** and **never missing**.
   - In schema notation, the primary key is **underlined**.
   - dept_name in Student → foreign key referencing Department(dept_name).
   - Good primary keys are short, stable (do not change) and have no business meaning that might change.

   </blockquote>
   </details>

22. **Which of the following is always a super key?** *[nipu bhai mcq 373]*  
   (a) Candidate key  
   (b) Primary key  
   (c) Any set of attributes that uniquely identifies tuples  
   (d) Foreign key

   answer: c — Any set of attributes that uniquely identifies tuples  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Any set of attributes that uniquely identifies tuples.** That is exactly the definition of a super key, so it is a super key in every case.

   A *super key* is any set of one or more attributes that has a different value for every *tuple* (row). Minimality is not needed; extra attributes are allowed. Option (c) restates this definition, so it is always a super key.

   A note on the wording: candidate keys and primary keys are also super keys (a candidate key is a minimal super key, and a primary key is a chosen candidate key). So (a) and (b) are not false. But (c) is the most general and defining answer, and it is the one the answer key expects.

   **Why the other options are wrong**
   - (a) and (b) — true, but they are special cases of (c); the question wants the general definition.
   - (d) A foreign key is **not** always a super key. Its values may repeat (many employees in one department), so it usually cannot identify rows in its own table.

   **Remember for the exam**
   - Super key ⊇ Candidate key ⊇ Primary key.
   - Candidate key = minimal super key; primary key = chosen candidate key.
   - The set of all attributes of a relation is always a super key.
   - If a relation has n attributes and a single attribute is the only candidate key, there are $2^{n-1}$ super keys.
   - A foreign key is about linking tables, not about uniqueness.

   </blockquote>
   </details>

23. **Which property is NOT required for a candidate key?** *[nipu bhai mcq 373]*  
   (a) Uniqueness  
   (b) Minimality  
   (c) Atomicity  
   (d) Non-null values

   answer: c — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Atomicity.** A candidate key needs to be unique, minimal and non-NULL. Atomicity is a rule about attribute values (First Normal Form), not about keys.

   A **candidate key** is a column, or a small set of columns, that can identify every row of a table on its own. It must have three properties:

   - **Uniqueness** – no two rows can have the same key value.
   - **Minimality** – you cannot remove any column from the key and still keep it unique. If you can, it is only a super key.
   - **Non-null** – a row with a NULL key could not be identified, so most textbooks (and GeeksforGeeks) say a candidate key should not hold NULL.

   **Atomicity** means each cell holds one single, indivisible value. That is the condition for **First Normal Form (1NF)**. It applies to every attribute in the table, so it is not a special requirement of a candidate key.

   **Why the other options are wrong:**
   - (a) Uniqueness – this is the main job of any key.
   - (b) Minimality – this is what separates a candidate key from a super key.
   - (d) Non-null values – needed so every row can be identified.

   **Remember for the exam:**

   | Key | Unique? | Minimal? | NULL allowed? |
   |---|---|---|---|
   | Super key | Yes | Not needed | – |
   | Candidate key | Yes | Yes | No |
   | Primary key | Yes | Yes | No (never) |
   | Alternate key | Yes | Yes | Candidate key not chosen as primary |
   | Foreign key | No | – | Yes |

   - Atomic values → 1NF. Atomicity in transactions (ACID) is a different idea.

   </blockquote>
   </details>

24. **Atomicity is a property of attributes (1NF), not a key requirement.** *[nipu bhai mcq 373]*  
   A foreign key in a relation:

   (a) Must be unique  
   (b) Can have NULL values  
   (c) Must reference a primary key only  
   (d) Cannot repeat values

   answer: b — Can have NULL values  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Can have NULL values.** A foreign key is allowed to be NULL, which simply means "this row is not linked to any row in the other table yet".

   A **foreign key** is a column in one table (the *referencing* or child table) whose values must match values of a key in another table (the *referenced* or parent table). It builds the link between two tables. For example, `dept_id` in an `employee` table points to `dept_id` in a `department` table.

   A foreign key is not a key of its own table, so the usual key rules do not apply to it:

   - It **can repeat**. Many employees can work in the same department, so the value `101` can appear many times.
   - It **can be NULL**. A new employee who has no department yet can have `dept_id = NULL`. Referential integrity only says: the value must match a parent key **or** be NULL.
   - It can point to the parent's **primary key or any unique/candidate key**.

   **Why the other options are wrong:**
   - (a) Must be unique – false; many child rows can share the same parent value.
   - (c) Must reference a primary key only – false; a UNIQUE (candidate) key can also be referenced.
   - (d) Cannot repeat values – false; repetition is normal on the "many" side.

   **Remember for the exam:**
   - Foreign key → enforces **referential integrity**.
   - Primary key → enforces **entity integrity** (never NULL).
   - A foreign key can refer to its own table (self-referencing), e.g. `manager_id` in `employee`.
   - `ON DELETE CASCADE` / `SET NULL` decide what happens to child rows when the parent row is deleted.
   - If a foreign key column is also part of the child's primary key, then that part cannot be NULL.

   </blockquote>
   </details>

25. **Which integrity constraint ensures that foreign key values match referenced keys?** *[nipu bhai mcq 373]*  
   (a) Domain integrity  
   (b) Entity integrity  
   (c) Referential integrity  
   (d) Functional integrity

   answer: c — Referential integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Referential integrity.** Referential integrity makes sure every foreign key value matches an existing key value in the referenced table (or is NULL).

   An **integrity constraint** is a rule the DBMS checks so that the data stays correct. **Referential integrity** is the rule between two tables. If `employee.dept_id` is a foreign key to `department.dept_id`, then every `dept_id` stored in `employee` must exist in `department`. You cannot add an employee to department 999 if department 999 does not exist, and you cannot delete department 101 while employees still point to it (unless a rule like `ON DELETE CASCADE` handles them).

   ![Department table with primary key dept_ID referenced by the dept_id foreign key column of the employee table](images/database-foreign-key-example.webp)
   *Figure: A foreign key in the referencing table points to the primary key of the referenced table. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Domain integrity – checks that each value comes from the allowed set of values (data type, range, CHECK).
   - (b) Entity integrity – says the primary key cannot be NULL.
   - (d) Functional integrity – not a standard integrity constraint; *functional dependency* is a normalization idea.

   **Remember for the exam:**

   | Constraint | What it guarantees |
   |---|---|
   | Domain | Value is from the attribute's domain (type, range) |
   | Key | Key values are unique |
   | Entity integrity | Primary key is never NULL |
   | Referential integrity | Foreign key matches a parent key or is NULL |

   - The table holding the foreign key = **referencing / child** table; the other = **referenced / parent** table.

   </blockquote>
   </details>

26. **Entity integrity states that:** *[nipu bhai mcq 373]*  
   (a) Foreign keys cannot be NULL  
   (b) Primary key attributes cannot be NULL  
   (c) Attributes must be atomic  
   (d) Domains must be predefined

   answer: b — Primary key attributes cannot be NULL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Primary key attributes cannot be NULL.** Entity integrity says no part of a primary key may be NULL, so every row can always be identified.

   An **entity** is one real-world thing stored as one row, such as one student. We tell rows apart by their **primary key**. If the primary key were NULL, that row would have no identity: the database could not find it, update it, or let another table point to it. So the **entity integrity rule** forbids NULL in any primary key column. For a composite primary key (two or more columns), **none** of the columns may be NULL.

   ![Integrity constraints branching into entity integrity, referential integrity, domain, key constraints, triggers and assertions](images/database-integrity-constraints-types.webp)
   *Figure: Types of integrity constraints in a DBMS. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Foreign keys cannot be NULL – wrong; foreign keys are allowed to be NULL (referential integrity).
   - (c) Attributes must be atomic – that is the rule of First Normal Form (also part of domain constraints).
   - (d) Domains must be predefined – a domain constraint idea, not entity integrity.

   **Remember for the exam:**
   - Entity integrity → primary key: **NOT NULL + UNIQUE**.
   - Referential integrity → foreign key value must exist in the parent table or be NULL.
   - Domain constraint → value must belong to the attribute's domain.
   - In SQL, declaring `PRIMARY KEY` automatically adds NOT NULL and UNIQUE.

   </blockquote>
   </details>

27. **A key that uniquely identifies each row and cannot be NULL is the** *[nipu bhai mcq clouditorg exam]*  
   (a) primary key  
   (b) foreign key  
   (c) composite attribute  
   (d) index only

   answer: a — primary key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) primary key.** The primary key is the key chosen to identify every row uniquely, and it can never be NULL.

   A table may have several **candidate keys** (minimal sets of columns that are unique). The database designer picks **one** of them as the **primary key**. Two rules then apply to it:

   - **Unique** – no two rows have the same primary key value.
   - **NOT NULL** – every row must have a value (entity integrity rule).

   A table can have only one primary key, although that key may be made of several columns (a composite primary key).

   **Why the other options are wrong:**
   - (b) foreign key – it links to another table; its values can repeat and can be NULL.
   - (c) composite attribute – an attribute made of smaller parts, like `Name` = first + last name; it is not a key.
   - (d) index only – an index speeds up searching; it does not by itself guarantee uniqueness or non-NULL.

   **Remember for the exam:**
   - Primary key = chosen candidate key; other candidate keys = **alternate keys**.
   - UNIQUE constraint vs PRIMARY KEY: UNIQUE allows NULL (in most DBMSs) and a table can have many UNIQUE constraints; only one PRIMARY KEY.
   - A primary key made of two or more columns = **composite key**.
   - A primary key that is an artificial number (e.g. auto-increment ID) = **surrogate key**.

   </blockquote>
   </details>

28. **A foreign key** *[nipu bhai mcq clouditorg exam]*  
   (a) must be unique in its own table always  
   (b) is the same as a candidate key  
   (c) cannot be NULL ever  
   (d) refers to the primary key of another table

   answer: d — refers to the primary key of another table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) refers to the primary key of another table.** A foreign key is a column whose values point to the primary key (or another unique key) of a different table, creating a link between the two tables.

   For example, `employee.dept_id` refers to `department.dept_id`. The employee table is the **child** (referencing) table and the department table is the **parent** (referenced) table. Because of this link, the DBMS can join the two tables and can stop us from storing a `dept_id` that does not exist.

   **Why the other options are wrong:**
   - (a) must be unique in its own table always – false; many employees can share the same `dept_id`.
   - (b) is the same as a candidate key – false; a candidate key identifies rows of its own table, while a foreign key refers to another table.
   - (c) cannot be NULL ever – false; a foreign key may be NULL when the row is not linked yet.

   **Remember for the exam:**

   | | Primary key | Foreign key |
   |---|---|---|
   | Unique? | Yes | No, can repeat |
   | NULL? | Never | Allowed |
   | How many per table? | One | Many |
   | Integrity rule | Entity integrity | Referential integrity |

   - A foreign key can also point to its own table (self-referencing), e.g. `employee.manager_id → employee.emp_id`.
   - Strictly, it may reference any candidate (UNIQUE) key, not only the primary key.

   </blockquote>
   </details>

29. **A minimal set of attributes that can uniquely identify a row is a** *[nipu bhai mcq clouditorg exam]*  
   (a) foreign key  
   (b) non-key attribute  
   (c) candidate key  
   (d) composite attribute

   answer: c — candidate key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) candidate key.** A candidate key is a *minimal* super key: it identifies every row uniquely, and no column can be removed from it without losing that uniqueness.

   Start with a **super key**: any set of columns that is unique for every row. For a `Student(roll, name, phone)` table, `{roll}`, `{roll, name}` and `{roll, name, phone}` are all super keys. Some of them carry extra columns. When we remove every extra column and keep only the smallest unique sets, we get the **candidate keys** – here `{roll}`, and also `{phone}` if every student has a different phone. One candidate key is chosen as the **primary key**; the rest become **alternate keys**.

   ![Nested ovals: primary key inside candidate key inside super key](images/database-super-candidate-primary-key.jpg)
   *Figure: Every primary key is a candidate key, and every candidate key is a super key. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) foreign key – refers to a key of another table; it does not identify rows of its own table.
   - (b) non-key attribute – an attribute that is not part of any candidate key.
   - (d) composite attribute – an attribute made of sub-parts (e.g. address = street + city); not a key concept.

   **Remember for the exam:**
   - Primary key ⊆ Candidate keys ⊆ Super keys.
   - Candidate key = **minimal** super key.
   - Attributes that appear in some candidate key = **prime attributes**; the others = **non-prime attributes** (used in 2NF/3NF).
   - A candidate key made of two or more columns is a **composite** candidate key.

   </blockquote>
   </details>

30. **Which key uniquely identifies each row of a table and cannot be NULL?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Composite attribute  
   (b) Index only  
   (c) Primary key  
   (d) Foreign key

   answer: c — Primary key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Primary key.** A primary key must be unique for every row and can never be NULL.

   The **primary key** is the candidate key the designer picks as the main identifier of the table. The DBMS enforces two rules on it:

   - **Uniqueness** – two rows cannot share the same primary key value.
   - **Entity integrity** – the value cannot be NULL, because a row without an identifier could not be found or referenced.

   In SQL, writing `PRIMARY KEY` on a column automatically makes it both UNIQUE and NOT NULL.

   **Why the other options are wrong:**
   - (a) Composite attribute – an attribute split into parts (like full name = first + last); it is about attribute structure, not identification.
   - (b) Index only – an index helps search faster; a plain index allows duplicates and NULLs.
   - (d) Foreign key – links to another table; it can repeat and can be NULL.

   **Remember for the exam:**
   - One table → only **one** primary key (it may span several columns).
   - UNIQUE key → unique but usually allows NULL; a table can have many.
   - Candidate keys not chosen as primary → **alternate keys**.
   - Primary key + foreign key together create the parent–child relationship between tables.

   </blockquote>
   </details>

31. **R(A,B,C,D) has the FDs AB→C, C→D and D→A. How many candidate keys does R have?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 3  
   (b) 4  
   (c) 2  
   (d) 1

   answer: a — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3.** The candidate keys are AB, BC and BD.

   To find candidate keys we use the **attribute closure** ($X^+$): the set of all attributes that $X$ can determine using the given functional dependencies (FDs). If $X^+$ contains every attribute of R, then X is a super key; if no smaller part of X does that, X is a candidate key.

   Step 1: Find attributes that never appear on the right side of any FD. The FDs are AB→C, C→D, D→A. The right sides are C, D and A, so **B** never appears there. Nothing can determine B, so **B must be in every key**.

   Step 2: Check B alone: $B^+ = \{B\}$. Not a key.

   Step 3: Add one more attribute to B:
   - $AB^+$: AB→C gives C, C→D gives D → $\{A,B,C,D\}$. Key.
   - $BC^+$: C→D gives D, D→A gives A → $\{A,B,C,D\}$. Key.
   - $BD^+$: D→A gives A, AB→C gives C → $\{A,B,C,D\}$. Key.

   Step 4: Each of these has only two attributes and neither part alone (A, B, C or D) is a key, so all three are minimal. Any set of three or more attributes containing B already contains one of these keys, so it is only a super key.

   **Candidate keys = {AB, BC, BD} → 3.**

   **Why the other options are wrong:**
   - (b) 4, (c) 2, (d) 1 – they do not match the closure calculation above.

   **Remember for the exam:**
   - An attribute on **no right side** must be in every candidate key.
   - An attribute on **no left side but on a right side** can never be part of a candidate key that is minimal (it is always derived).
   - **Prime attribute** = belongs to at least one candidate key. Here A, B, C, D are all prime, so R is in 3NF.

   </blockquote>
   </details>

32. **R(A,B,C) has candidate keys A and BC. How many superkeys does R have?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 6  
   (b) 7  
   (c) 5  
   (d) 4

   answer: c — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 5.** The super keys are A, AB, AC, ABC and BC.

   A **super key** is any set of attributes that contains at least one candidate key. So we count every subset of {A, B, C} that contains A **or** contains BC.

   Step 1: Super keys that contain A. The other two attributes, B and C, may each be present or absent: $2^2 = 4$ sets → A, AB, AC, ABC.

   Step 2: Super keys that contain BC. Only A is free: $2^1 = 2$ sets → BC, ABC.

   Step 3: ABC was counted twice, so subtract it once (inclusion–exclusion):
   $4 + 2 - 1 = 5$.

   Super keys = {A, AB, AC, BC, ABC} → **5**.

   **Why the other options are wrong:**
   - (a) 6 – counts ABC twice.
   - (b) 7 – counts all 7 non-empty subsets, but B alone and C alone are not super keys.
   - (d) 4 – counts only the supersets of A and forgets BC.

   **Remember for the exam:**
   - With n attributes and a single candidate key of k attributes: super keys = $2^{n-k}$.
   - With two candidate keys K1 and K2: super keys = $2^{n-|K1|} + 2^{n-|K2|} - 2^{n-|K1 \cup K2|}$.
   - Here: $2^{3-1} + 2^{3-2} - 2^{3-3} = 4 + 2 - 1 = 5$.
   - Every candidate key is a super key, but not every super key is a candidate key.

   </blockquote>
   </details>

33. **A table on the many side of a one to many or many to many relationship must:** *[nipu bhai mcq 744]*  
   (a) Be in Second Normal Form (2NF)  
   (b) Be in Third Normal Form (3NF)  
   (c) Have a single attribute key  
   (d) Have a composite key

   answer: d — Have a composite key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Have a composite key.** This is the answer usually given for this MCQ, because the "many side" table it has in mind is the linking (junction) table, whose key is made of two foreign keys.

   A **many-to-many (M:N)** relationship, like *Student – Course*, cannot be stored with a single foreign key. We create a third table, the **junction (associative) table**, e.g. `Enrollment(student_id, course_id)`. This table is on the "many" side of two one-to-many relationships. Neither `student_id` nor `course_id` alone is unique there (one student takes many courses, one course has many students), so the key must be the **combination** `(student_id, course_id)` – a **composite key**.

   Note the ambiguity: in a plain one-to-many relationship (e.g. *Department – Employee*), the many-side table `Employee` can have a simple key `emp_id` plus a foreign key `dept_id`. So the statement is strictly true only for the junction table, but (d) is still the best of the four options.

   **Why the other options are wrong:**
   - (a) Be in 2NF and (b) Be in 3NF – normal forms are design goals for every table; they are not forced by being on the many side.
   - (c) Have a single attribute key – the junction table needs more than one attribute to be unique.

   **Remember for the exam:**

   | Relationship | How it is mapped to tables |
   |---|---|
   | 1 : 1 | Foreign key on either side (usually the total-participation side) |
   | 1 : N | Foreign key on the **N (many)** side |
   | M : N | New junction table; key = both foreign keys (composite) |

   - A composite key is a key made of two or more attributes.
   - Relationship attributes of M:N (e.g. `grade`) go into the junction table.

   </blockquote>
   </details>

34. **In case of entity integrity, the primary key maybe** *[nipu bhai mcq 738]*  
   (a) not Null  
   (b) Null  
   (c) both Null  
   (d) any value

   answer: a — not Null  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) not Null.** Under entity integrity, a primary key value can never be NULL.

   The **entity integrity rule** protects the identity of each row. Every row (entity) is found by its **primary key**. NULL means "unknown" or "missing". If the primary key were NULL, the row would have no identity: we could not tell it apart from other rows, and no foreign key could point to it. So every primary key value – and every column of a composite primary key – must be **NOT NULL**, and it must also be unique.

   **Why the other options are wrong:**
   - (b) Null – exactly what entity integrity forbids.
   - (c) both Null – meaningless and also forbidden.
   - (d) any value – the value must be unique and non-NULL, and it must come from the attribute's domain.

   **Remember for the exam:**
   - Entity integrity → primary key is **NOT NULL** (and unique).
   - Referential integrity → foreign key must match a parent key value **or be NULL**.
   - Domain integrity → each value belongs to the attribute's domain.
   - SQL: `PRIMARY KEY` = `UNIQUE` + `NOT NULL` automatically.

   </blockquote>
   </details>

## Relational Model & Terminology (33)

1. **The set of permitted values for each attribute is called its** *[nipu bhai mcq 329]*  
   (a) Attribute set  
   (b) Attribute range  
   (c) Domain  
   (d) Group

   answer: c — Domain  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Domain.** The domain of an attribute is the set of all values that the attribute is allowed to take.

   In the relational model each column (attribute) has a **domain**. For example, the domain of `Age` might be whole numbers from 18 to 60, and the domain of `Gender` might be {Male, Female, Other}. Every value stored in that column must come from its domain. The DBMS checks this with **domain constraints** – the data type, `CHECK` rules and `NOT NULL`. The domain values should also be **atomic** (indivisible), which is the rule of First Normal Form.

   ![STUDENT relation showing domains above each column, attributes, tuples, degree and cardinality](images/database-relational-model-terminology.webp)
   *Figure: Domains, attributes, tuples, degree and cardinality of a relation. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Attribute set – this means a group of attributes (columns), not the allowed values.
   - (b) Attribute range – informal phrase, not the standard term; a range is just one way to describe a domain.
   - (d) Group – not a relational model term.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Relation | Table |
   | Tuple | Row |
   | Attribute | Column |
   | Domain | Set of allowed values of an attribute |
   | Degree (arity) | Number of attributes |
   | Cardinality | Number of tuples |
   | Relation schema | Name + attribute list, e.g. `Student(roll, name, age)` |
   | Relation instance | The rows present at a given moment |

   </blockquote>
   </details>

2. **A______ in a table represents a relationship among a set of values.** *[nipu bhai mcq 330]*  
   (a) Column  
   (b) Key  
   (c) Row  
   (d) Entry

   answer: c — Row  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Row.** A row (tuple) holds one value for each column, and together those values are related to each other – they describe one fact or one entity.

   The word *relation* in "relational model" comes from mathematics. A mathematical relation is a set of tuples, and each tuple says "these values belong together". In a table, one **row** such as `(101, 'Rahim', 'CSE')` says that the ID 101, the name Rahim and the department CSE are related – they describe the same student. That is why textbooks (Korth) say *a row in a table represents a relationship among a set of values*, and why a table is called a **relation**.

   **Why the other options are wrong:**
   - (a) Column – a column holds values of **one** attribute for all rows; it is not a relationship among different values.
   - (b) Key – a key is a constraint used to identify rows.
   - (d) Entry – a single cell value, only one piece of data.

   **Remember for the exam:**
   - Table = **relation**, row = **tuple**, column = **attribute**.
   - A relation is a **set** of tuples → no duplicate rows, and row order does not matter.
   - Column order also does not matter in theory.
   - Number of rows = **cardinality**; number of columns = **degree**.

   </blockquote>
   </details>

3. **The term ______ is used to refer to a row.** *[nipu bhai mcq 330]*  
   (a) Attribute  
   (b) Tuple  
   (c) Field  
   (d) Instance

   answer: b — Tuple  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Tuple.** In relational model terms, a row of a table is called a tuple.

   A **tuple** is an ordered list of values, one value for each attribute of the relation. In a `STUDENT(ROLL_NO, NAME, CITY, PHONE, AGE)` relation, the row `(1, RAM, DELHI, 9455123451, 18)` is one tuple. It describes one student. The number of tuples in a relation is its **cardinality**.

   ![STUDENT relation: columns labelled attributes, rows labelled tuples, with degree and cardinality marked](images/database-relational-model-terminology.webp)
   *Figure: Rows are tuples, columns are attributes. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Attribute – the name for a **column**, not a row.
   - (c) Field – another word for a single column/value in a record, not a whole row.
   - (d) Instance – a **relation instance** is the whole set of rows at one moment, not a single row.

   **Remember for the exam:**

   | Relational model | Table language | File language |
   |---|---|---|
   | Relation | Table | File |
   | Tuple | Row | Record |
   | Attribute | Column | Field |
   | Degree | Number of columns | – |
   | Cardinality | Number of rows | – |

   - A tuple with n values is called an **n-tuple**.

   </blockquote>
   </details>

4. **The column of a table is referred to as the** *[nipu bhai mcq 332]*  
   (a) Tuple  
   (b) Attribute  
   (c) Entity  
   (d) Degree

   answer: b — Attribute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Attribute.** Each column of a relation is called an attribute; it stores one property of the entity, such as Name or Age.

   An **attribute** is a named column. All values in it come from the same **domain** (the set of allowed values). For example, in `STUDENT(ROLL_NO, NAME, AGE)` there are three attributes. The number of attributes is called the **degree** (or **arity**) of the relation, so this relation has degree 3.

   **Why the other options are wrong:**
   - (a) Tuple – a **row**, not a column.
   - (c) Entity – a real-world object (one student); in a table it is shown by a row, not a column.
   - (d) Degree – the **count** of columns, not the column itself.

   **Remember for the exam:**
   - Column = attribute; row = tuple; table = relation.
   - Degree / arity = number of attributes (columns). A relation with 1 attribute is *unary*, 2 is *binary*, 3 is *ternary*.
   - Cardinality = number of tuples (rows).
   - Attribute types in the ER model: simple vs composite, single-valued vs multi-valued, stored vs derived, key attribute.
   - In ER diagrams an attribute is drawn as an **oval**.

   </blockquote>
   </details>

5. **Relation C is the join of relation A and relation B on condition p. Which of the following statements must be true in all cases?** *[nipu bhai mcq 338]*  
   (a) The cardinality of C is greater than the cardinality of A.  
   (b) The arity of C is greater than the arity of A.  
   (c) The cardinality of C is less than the cardinality of A.  
   (d) None of the above

   answer: b — The arity of C is greater than the arity of A.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The arity of C is greater than the arity of A.** A join on a condition puts the columns of A and the columns of B side by side, so C always has more columns than A; the number of rows, however, can be anything.

   Two words first:
   - **Arity (degree)** = number of attributes (columns).
   - **Cardinality** = number of tuples (rows).

   A **theta join** $A \bowtie_p B$ is the same as $\sigma_p(A \times B)$. The Cartesian product glues every row of A to every row of B, so the result has all columns of A **plus** all columns of B. So arity(C) = arity(A) + arity(B), which is always greater than arity(A) because B has at least one column.

   The row count is not fixed. If no pair satisfies p, C is empty (0 rows). If almost every pair satisfies p, C can have up to $|A| \times |B|$ rows, which is more than |A|. So nothing about cardinality is true "in all cases".

   **Why the other options are wrong:**
   - (a) Cardinality of C greater than A – false when few or no rows match (C can even be empty).
   - (c) Cardinality of C less than A – false when many rows match (C can have up to |A|·|B| rows).
   - (d) None of the above – wrong because (b) always holds.

   **Remember for the exam:**

   | Operation | Degree of result | Cardinality of result |
   |---|---|---|
   | $A \times B$ | deg A + deg B | \|A\| × \|B\| |
   | $A \bowtie_\theta B$ | deg A + deg B | 0 to \|A\| × \|B\| |
   | Natural join | deg A + deg B − common attributes | 0 to \|A\| × \|B\| |
   | $\sigma(A)$ | deg A | ≤ \|A\| |
   | $\pi(A)$ | ≤ deg A | ≤ \|A\| |

   </blockquote>
   </details>

6. **A relation (from the relational database model) consists of a set of tuples, which implies that** *[nipu bhai mcq 353]*  
   (a) Relational model supports multi-valued attributes whose values can be represented in sets.  
   (b) For any two tuples, the values associated with all of their attributes may be the same.  
   (c) For any two tuples, the value associated with one or more of their attributes must differ.  
   (d) All tuples in a particular relation may have different attributes.

   answer: c — For any two tuples, the value associated with one or more of their attributes must differ.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) For any two tuples, the value associated with one or more of their attributes must differ.** A relation is a mathematical *set*, and a set never contains the same element twice, so two tuples must differ in at least one attribute.

   In set theory, {1, 2, 2} is the same set as {1, 2} – duplicates are not counted. The relational model defines a relation as a **set of tuples**, so the same rule applies: there are no duplicate rows. Every pair of tuples is different in at least one attribute value. This is also why every relation has at least one super key – in the worst case, the set of **all** attributes together is unique.

   **Why the other options are wrong:**
   - (a) Multi-valued attributes – wrong; the relational model needs **atomic** (single) values in each cell (First Normal Form). "Set of tuples" has nothing to do with multi-valued cells.
   - (b) All attribute values may be the same – that would be a duplicate tuple, which a set does not allow.
   - (d) Tuples may have different attributes – wrong; all tuples of a relation follow the same schema, so they have the same attributes.

   **Remember for the exam:**
   - Properties of a relation: no duplicate tuples; order of tuples does not matter; order of attributes does not matter (in theory); every value is atomic; all values of a column come from the same domain.
   - SQL tables are **multisets (bags)**: they *can* hold duplicate rows unless a key is declared. `SELECT DISTINCT` removes duplicates.

   </blockquote>
   </details>

7. **Which of the following operations is not pen the five basic set operations in relational** *[nipu bhai mcq 356]*  
   (a) Union  
   (b) Division  
   (c) Cartesian Product  
   (d) Set Difference

   answer: b — Division  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Division.** Division is a *derived* operator: it can be written using the basic operators (projection, Cartesian product and set difference), so it is not one of the basic operations.

   **Relational algebra** is a set of operations that take relations as input and give a relation as output. Codd's basic (fundamental) operations are the ones that cannot be built from the others:

   - **Selection (σ)** – picks rows.
   - **Projection (π)** – picks columns.
   - **Union (∪)** – rows in either relation.
   - **Set difference (−)** – rows in the first but not the second.
   - **Cartesian product (×)** – every row of one paired with every row of the other.

   Many books also add **Rename (ρ)** as a sixth basic operation. Everything else – intersection, joins and division – is **derived** from these.

   ![Tree of relational algebra operators: basic operators (select, project, union, set difference, Cartesian product, rename) and derived operators (join, intersection, division)](images/database-relational-algebra-operators.webp)
   *Figure: Basic and derived operators of relational algebra. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Union, (c) Cartesian product, (d) Set difference – all three are basic operations.

   **Remember for the exam:**
   - Intersection: $R \cap S = R - (R - S)$.
   - Theta join: $R \bowtie_\theta S = \sigma_\theta(R \times S)$.
   - Division answers "**for all**" questions, e.g. *students who took all courses*: $R \div S = \pi_X(R) - \pi_X((\pi_X(R) \times S) - R)$.
   - Union, intersection and difference need **union-compatible** relations (same number of attributes with matching domains).

   </blockquote>
   </details>

8. **Which of the following relational algebraic operation is not a commutative operation?** *[nipu bhai mcq 356]*  
   (a) Union  
   (b) Intersection  
   (c) Selection  
   (d) Projection

   answer: d — Projection  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Projection.** Two projections cannot, in general, be done in either order and give the same result, while union, intersection and selection can.

   An operation is **commutative** if changing the order does not change the result.

   - **Union:** $R \cup S = S \cup R$ – always true.
   - **Intersection:** $R \cap S = S \cap R$ – always true.
   - **Selection:** $\sigma_{p}(\sigma_{q}(R)) = \sigma_{q}(\sigma_{p}(R))$ – true, because both filters must pass anyway; the order of filtering does not matter.
   - **Projection:** $\pi_{A}(\pi_{A,B}(R))$ works, but $\pi_{A,B}(\pi_{A}(R))$ fails, because after the inner projection keeps only A, column B no longer exists. So the order of projections **cannot** be freely swapped. The rule we have instead is the *cascade* rule: $\pi_{L1}(\pi_{L2}(R)) = \pi_{L1}(R)$ only when $L1 \subseteq L2$.

   **Why the other options are wrong:**
   - (a) Union – commutative.
   - (b) Intersection – commutative.
   - (c) Selection – commutative (and can also be cascaded: $\sigma_{p \wedge q}(R) = \sigma_p(\sigma_q(R))$).

   **Remember for the exam:**

   | Operation | Commutative? | Associative? |
   |---|---|---|
   | Union | Yes | Yes |
   | Intersection | Yes | Yes |
   | Set difference | **No** | **No** |
   | Cartesian product | Yes (up to column order) | Yes |
   | Natural / theta join | Yes | Natural join yes |
   | Selection | Yes | – |
   | Projection | **No** | – |

   </blockquote>
   </details>

9. **Consider a banking database with the following relation with three attributes loans (br_name loan_no, amount). Find the appropriate query for the given statements below: "Find the loan number for each loan of an amount greater than 20000"** *[nipu bhai mcq 357]*  
   (a) {t|t∈ loans ^ t [amount] > 20000) where 't' is a tuple  
   (b) {t| ∃ s∈ loans (t[loan_no] = S[loan_no] ^ [amount] > 20000}  
   (c) {t| ∀ s∈ loans (t[loan_no] = S[loan_no] ^ [amount] > 20000}  
   (d) None of the above.

   answer: b — {t| ∃ s∈ loans (t[loan_no] = S[loan_no] ^ [amount] > 20000}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) {t | ∃ s ∈ loans (t[loan_no] = s[loan_no] ∧ s[amount] > 20000)}.** The result tuple t must contain only the loan number, so we say "there exists a loan s whose amount is more than 20000, and t takes its loan_no".

   **Tuple relational calculus (TRC)** is a non-procedural query language. A query has the form $\{t \mid P(t)\}$: "all tuples t for which the condition P is true". Two quantifiers are used:

   - $\exists s \in r$ – "there **exists** a tuple s in relation r such that…"
   - $\forall s \in r$ – "**for all** tuples s in r…"

   The question wants only the **loan number**, not the whole loan row. So t is a new one-column tuple. We take some tuple s from `loans`, check `s[amount] > 20000`, and copy its loan number: `t[loan_no] = s[loan_no]`. Because one matching s is enough, the quantifier is $\exists$. This is the textbook (Korth) form of the query.

   **Why the other options are wrong:**
   - (a) $\{t \mid t \in loans \wedge t[amount] > 20000\}$ – a valid query, but it returns the **whole** tuple (br_name, loan_no, amount), not just the loan number.
   - (c) Uses $\forall$ – it would require **every** loan to have the same loan number and an amount above 20000, which is wrong.
   - (d) None of the above – wrong because (b) is correct.

   **Remember for the exam:**
   - Relational algebra equivalent: $\pi_{loan\_no}(\sigma_{amount > 20000}(loans))$.
   - Relational algebra is **procedural** (says how); TRC and DRC are **non-procedural** (say what).
   - **Safe** expression = one that always returns a finite result.
   - DRC (domain relational calculus) uses variables for single values: $\{\langle l \rangle \mid \exists b, a\ (\langle b, l, a \rangle \in loans \wedge a > 20000)\}$.

   </blockquote>
   </details>

10. **Let r and s be two relations over the relation schemas R and S respectively, and let A be an attribute in R. Then the relational algebra expression σA=a (r ⋈ s) is always equal to** *[nipu bhai mcq 357]*  
   (a) σA=a (r)  
   (b) r  
   (c) σA=a (r) ⋈ s  
   (d) None of these

   answer: c — σA=a (r) ⋈ s  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) σA=a (r) ⋈ s.** The selection condition uses only attribute A, which belongs to r, so we can apply it to r first and then do the join – the result is the same.

   This is a standard **equivalence rule** used by the query optimizer, called **pushing selection down** (rule: selection distributes over join when the condition involves only one side):

   $\sigma_{\theta}(E_1 \bowtie E_2) = \sigma_{\theta}(E_1) \bowtie E_2$, if θ uses only attributes of $E_1$.

   Why it works: every row of $r \bowtie s$ is made from one row of r and one row of s. Its value of A comes from the r-row. So "A = a" in the joined row is true exactly when it was true in the r-row. Filtering r first keeps exactly those r-rows. Doing it first is also faster, because the join then works on fewer rows.

   **Why the other options are wrong:**
   - (a) $\sigma_{A=a}(r)$ – this drops the join; it has only r's columns and ignores whether a matching s-row exists.
   - (b) r – no selection and no join at all.
   - (d) None of these – wrong because (c) is always equal.

   **Remember for the exam (Korth equivalence rules):**
   - $\sigma_{\theta1 \wedge \theta2}(E) = \sigma_{\theta1}(\sigma_{\theta2}(E))$ – cascade of selection.
   - $\sigma_{\theta1}(\sigma_{\theta2}(E)) = \sigma_{\theta2}(\sigma_{\theta1}(E))$ – selection is commutative.
   - $\sigma_\theta(E_1 \times E_2) = E_1 \bowtie_\theta E_2$.
   - $E_1 \bowtie_\theta E_2 = E_2 \bowtie_\theta E_1$ – join is commutative.
   - Heuristic: do **selections early**, then projections, then joins.

   </blockquote>
   </details>

11. **Which of the following is wrong?** *[nipu bhai mcq 357]*  
   (a) πl₁ l₂ (E₁ ⋈θ E₂) = (πl₁ (E₁)) ⋈θ (πl₁ (E₂))  
   (b) σp(E₁ − E₂) = σp(E₁) − E₂  
   (c) σθ1 ^ θ2(E) = σθ1 (σθ2 (E))  
   (d) E₁ ⋈ E₂ = E₂ ⋈θ E₁

   answer: d — E₁ ⋈ E₂ = E₂ ⋈θ E₁  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) E₁ ⋈ E₂ = E₂ ⋈θ E₁.** As printed, the left side is a *natural* join and the right side is a *theta* join with an arbitrary condition θ, so the two sides are not the same operation and are not equal in general.

   These options come from the **equivalence rules** (Korth) that a query optimizer uses to rewrite a query into a faster but equal form. Check each one:

   - (a) $\pi_{L1 \cup L2}(E_1 \bowtie_\theta E_2) = \pi_{L1}(E_1) \bowtie_\theta \pi_{L2}(E_2)$ – a real rule (projection distributes over theta join), valid when θ uses only attributes in $L1 \cup L2$. The printed second $l_1$ is a typo for $l_2$.
   - (b) $\sigma_p(E_1 - E_2) = \sigma_p(E_1) - E_2$ – a real rule. Any row removed by "$- E_2$" is removed anyway, so we do not need to filter $E_2$ (it also equals $\sigma_p(E_1) - \sigma_p(E_2)$).
   - (c) $\sigma_{\theta1 \wedge \theta2}(E) = \sigma_{\theta1}(\sigma_{\theta2}(E))$ – a real rule (cascade of selections).
   - (d) Natural join on one side, theta join on the other – not an equivalence rule, so this is the wrong statement.

   Note: the old explanation claimed theta join is "not commutative". That is false. Korth's rule 5 says $E_1 \bowtie_\theta E_2 = E_2 \bowtie_\theta E_1$ (only the column order changes). Option (d) is wrong only because the two sides use different joins.

   **Remember for the exam:**
   - Commutative: union, intersection, natural join, theta join, Cartesian product, selection.
   - **Not** commutative: set difference, (cascaded) projection, division.
   - Associative: union, intersection, natural join; theta join with a condition rule.
   - Selection distributes over ∪, ∩ and −; projection distributes over ∪ (not over −).

   </blockquote>
   </details>

12. **Join Selectivity of a relation R in a natural join with a relation S is the ------** *[nipu bhai mcq 358]*  
   (a) Ratio of the distinct attribute values for attribute A participating in the join to the total number of distinct attributes for the same attribute in R  
   (b) Ratio of the non-distinct attribute values for attribute A participating in the join to the total number of distinct values for the same. attribute in R  
   (c) Ratio of the distinct attribute values for attribute A participating in the join to the total number of non-distinct values for the same attribute in R.  
   (d) None of the above

   answer: a — Ratio of the distinct attribute values for attribute A participating in the join to the total number of distinct attributes for the same attribute in R  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a).** Join selectivity of R (with respect to S on attribute A) is the fraction of R's **distinct** values of A that actually take part in the join.

   **Selectivity** tells the query optimizer how much of a relation survives an operation. It is a number between 0 and 1. For a natural join of R and S on a common attribute A, look at the **distinct** values of A in R. Some of these values also appear in S (they "participate" in the join); others do not and their rows disappear. So:

   $\text{join selectivity of } R = \dfrac{\text{distinct values of } A \text{ in } R \text{ that also appear in } S}{\text{total distinct values of } A \text{ in } R}$

   Example: R has distinct A values {1, 2, 3, 4} and S has {2, 4, 7}. The participating values are {2, 4}, so the selectivity of R is 2/4 = 0.5 – roughly half of R's rows will find a partner. The optimizer uses such numbers to estimate result sizes and choose a cheap join order (this same idea is used in semijoin-based plans in distributed databases).

   **Why the other options are wrong:**
   - (b) Uses *non-distinct* values on top – counting duplicates breaks the ratio; selectivity is based on distinct values.
   - (c) Uses *non-distinct* values in the denominator – mixes two different kinds of counts, so the fraction is not meaningful.
   - (d) None of the above – wrong because (a) matches the definition.

   **Remember for the exam:**
   - Selectivity close to 0 → very few rows survive (highly selective); close to 1 → almost all survive.
   - Selection on equality: selectivity ≈ 1 / V(R, A), where V(R, A) = number of distinct values of A in R.
   - Estimated size of $R \bowtie S$ on A ≈ $\dfrac{|R| \times |S|}{\max(V(R,A), V(S,A))}$.
   - **Semijoin** $R \ltimes S$ keeps only the R rows that have a match in S.

   </blockquote>
   </details>

13. **Information about a collection of students is given by the relation studinfo (studId, name, sex). The relation enroll (studid, CourseId) gives which student has enrolled for (or taken) what course(s). Assume that every course is taken by at least one male and at least one female student. What does the following relational algebra expression represent?** *[nipu bhai mcq 358]*  
   πcourseid ((πstudid(σsex="female" (studinfo)) × πcourseid (enroll))− enroll)

   (a) Courses in which all the female students are enrolled  
   (b) Courses in which a proper subset of female students are enrolled  
   (c) Courses in which only male students are enrolled  
   (d) None of the above

   answer: b — Courses in which a proper subset of female students are enrolled  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Courses in which a proper subset of female students are enrolled.** The expression lists the courses that are missing at least one female student; since every course has at least one female, those courses are taken by some, but not all, female students. This is GATE CSE 2007.

   Read the expression from the inside out:

   Step 1: $\pi_{studid}(\sigma_{sex="female"}(studinfo))$ – the IDs of **all female students**.

   Step 2: $\times\ \pi_{courseid}(enroll)$ – pair every female student with every course. This is the list of **all possible** (female student, course) pairs.

   Step 3: $-\ enroll$ – remove the pairs that really exist. What remains are the pairs (female student F, course C) where **F did not take C**.

   Step 4: $\pi_{courseid}(\ldots)$ – keep only the course IDs. A course appears if **at least one female student did not take it**.

   Now use the given assumption: every course is taken by **at least one** female student. So each course in the result is taken by some females but not by all of them – a **proper subset** of the female students. A course taken by all female students produces no leftover pair, so it is not in the result.

   **Why the other options are wrong:**
   - (a) All female students enrolled – those courses are exactly the ones **removed**; they are the complement of the answer.
   - (c) Only male students enrolled – impossible under the assumption that each course has at least one female.
   - (d) None of the above – wrong because (b) is exact.

   **Remember for the exam:**
   - Pattern "$(\text{all } X) \times (\text{all } Y) - R$" finds the **missing** pairs.
   - Courses taken by **all** females = $\pi_{courseid}(enroll) - (\text{this expression})$, which is the same as the **division** $enroll \div \pi_{studid}(\sigma_{female}(studinfo))$.
   - Division answers "for all" queries.

   </blockquote>
   </details>

14. **Select the relational expression which could possibly return the following result:** *[nipu bhai mcq 358]*  
   ![Result table with attributes a and c: rows (1, 2) and (2, 3)](images/database-p358-q140-relational-result-table.jpg)

   (a) Πa, c (σa=cR)  
   (b) Πa\<c (Πa, cR)  
   (c) Πa<2R  
   (d) σa\<c (Πa, c R)

   answer: d — σa\<c (Πa, c R)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) σa<c (Πa,c R).** The result has only columns a and c, and in both rows a is smaller than c (1 < 2 and 2 < 3), so we project a and c and then select the rows where a < c.

   The result table has two columns, **a** and **c**, and the rows (1, 2) and (2, 3).

   - To get only columns a and c from R, we need a **projection** $\pi_{a,c}(R)$.
   - In both rows a < c holds, so a **selection** $\sigma_{a<c}$ on the projected table can produce exactly these rows.

   So $\sigma_{a<c}(\pi_{a,c}(R))$ can return this result.

   **Why the other options are wrong:**
   - (a) $\pi_{a,c}(\sigma_{a=c}R)$ – keeps only rows where a **equals** c, such as (1, 1); but here 1 ≠ 2 and 2 ≠ 3.
   - (b) $\pi_{a<c}(\pi_{a,c}R)$ – a projection takes a **list of attributes**, not a condition like a < c, so this is not a valid expression.
   - (c) $\pi_{a<2}R$ – same mistake: a condition is written under π. Even read as a selection it would return all of R's columns and drop the row with a = 2.

   **Remember for the exam:**
   - **σ (selection)** takes a **condition** and picks **rows**; the number of columns stays the same.
   - **π (projection)** takes a **list of attributes** and picks **columns**; it also removes duplicate rows.
   - Selection and projection can be swapped only if the selection condition uses attributes that the projection keeps.
   - Degree of $\pi_{a,c}(R)$ = 2, whatever the degree of R.

   </blockquote>
   </details>

15. **The ______ operation performs a set union of two “similarly structured” tables** *[nipu bhai mcq 369]*  
   (a) Union  
   (b) Join  
   (c) Product  
   (d) Intersect

   answer: a — Union  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Union.** The union operation combines the rows of two union-compatible ("similarly structured") tables into one table.

   $R \cup S$ returns every tuple that is in R, in S, or in both. Because a relation is a set, a tuple that appears in both is kept **only once** – union removes duplicates. Union only works when the two tables are **union-compatible**:

   - They have the **same number of attributes**, and
   - the matching attributes have the **same (compatible) domains**.

   That is what "similarly structured" means in the question. In SQL, `UNION` removes duplicates, while `UNION ALL` keeps them.

   **Why the other options are wrong:**
   - (b) Join – combines **columns** of two tables by matching rows; the tables need not have the same structure.
   - (c) Product (Cartesian product) – pairs every row of one table with every row of the other; also no union-compatibility needed.
   - (d) Intersect – keeps only rows present in **both** tables, not all rows.

   **Remember for the exam:**

   | Operation | Result | Needs union-compatible? |
   |---|---|---|
   | $R \cup S$ | Rows in R or S | Yes |
   | $R \cap S$ | Rows in both | Yes |
   | $R - S$ | Rows in R not in S | Yes |
   | $R \times S$ | All row pairs | No |

   - Cardinality of $R \cup S$: at least max(|R|, |S|), at most |R| + |S|.

   </blockquote>
   </details>

16. **The ________ provides a set of operations that take one or more relations as input and return a relation as an output.** *[nipu bhai mcq 369]*  
   (a) Schematic representation  
   (b) Relational algebra  
   (c) Scheme diagram  
   (d) Relation flow

   answer: b — Relational algebra  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Relational algebra.** Relational algebra is a procedural query language whose operations take one or more relations as input and always return a new relation as output.

   Because each operation returns a relation, the output of one operation can be fed into another. This property is called **closure**, and it lets us build long queries such as $\pi_{name}(\sigma_{dept='CSE'}(Student))$. Operations that take **one** relation are called *unary* (σ select, π project, ρ rename). Operations that take **two** relations are called *binary* (∪ union, − set difference, × Cartesian product, joins, ∩, ÷).

   **Why the other options are wrong:**
   - (a) Schematic representation – a general phrase for drawing a design; it has no operations.
   - (c) Schema diagram – a picture of tables, keys and foreign keys; it shows structure, it does not compute anything.
   - (d) Relation flow – not a standard database term.

   **Remember for the exam:**
   - Relational algebra is **procedural** (you say *how* to get the result).
   - Relational calculus (TRC, DRC) is **non-procedural** (you say *what* you want).
   - Relational algebra is the theoretical base of SQL; the optimizer turns SQL into an algebra expression tree.
   - Basic operators: σ, π, ∪, −, ×, ρ. Derived: ∩, joins, ÷.
   - A query language as powerful as relational algebra is called **relationally complete**.

   </blockquote>
   </details>

17. **Which of the following operations does not modify the database?** *[nipu bhai mcq 372]*  
   (a) Sorting  
   (b) Append  
   (c) Insertion at the beginning  
   (d) Modify

   answer: a — Sorting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Sorting.** Sorting only changes the order in which rows are shown; it does not add, remove or change any stored value.

   **Modifying** a database means changing the data stored in it. In SQL these are the DML (Data Manipulation Language) commands `INSERT`, `UPDATE` and `DELETE`. Sorting is done at query time, for example with `ORDER BY`:

   ```sql
   SELECT * FROM student ORDER BY name;
   ```

   This query returns the rows in name order, but the stored table is exactly the same after it runs. Also, in the relational model a relation is a set, so the order of rows has no meaning – changing the order is not a change of data.

   **Why the other options are wrong:**
   - (b) Append – adds a new record at the end, so the data changes.
   - (c) Insertion at the beginning – adds a new record, so the data changes.
   - (d) Modify – changes existing values (an `UPDATE`).

   **Remember for the exam:**
   - Data-changing DML: `INSERT`, `UPDATE`, `DELETE`, `MERGE`.
   - Read-only: `SELECT` (with `ORDER BY`, `GROUP BY`, `WHERE`) – the stored data is not changed.
   - DDL (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) changes the **structure** (schema).
   - An index or a clustered organisation can store rows in sorted order physically, but that is a storage choice, not a change of the data values.

   </blockquote>
   </details>

18. **Which of the following operations is based on relational algebra?** *[nipu bhai mcq 373]*  
   (a) rename and union  
   (b) select and union  
   (c) only union  
   (d) rename, select and union

   answer: d — rename, select and union  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) rename, select and union.** All three – rename (ρ), select (σ) and union (∪) – are operations of relational algebra; in fact all three are basic (fundamental) operations.

   Relational algebra has six basic operations:

   | Symbol | Operation | Type | What it does |
   |---|---|---|---|
   | σ | Select | Unary | Picks rows that meet a condition |
   | π | Project | Unary | Picks columns |
   | ρ | Rename | Unary | Gives a new name to a relation or attribute |
   | ∪ | Union | Binary | Rows in either relation |
   | − | Set difference | Binary | Rows in the first but not the second |
   | × | Cartesian product | Binary | Every row paired with every row |

   Rename is needed, for example, when a relation is joined with itself (a self-join) – we give the second copy a different name such as $\rho_{S}(Student)$ so its columns can be told apart.

   **Why the other options are wrong:**
   - (a) rename and union – true but incomplete; select is also an operation.
   - (b) select and union – also incomplete; rename is missing.
   - (c) only union – far too narrow.

   **Remember for the exam:**
   - Unary operations: σ, π, ρ. Binary: ∪, −, ×, ⋈, ∩, ÷.
   - Derived operations: intersection, natural/theta join, outer joins, division.
   - Union and set difference need union-compatible relations.
   - SQL mapping: σ → `WHERE`, π → `SELECT` column list, ρ → `AS`, ∪ → `UNION`, × → `CROSS JOIN`.

   </blockquote>
   </details>

19. **Which of the following is NOT allowed in a relation but is allowed in a table?** *[nipu bhai mcq 373]*  
   (a) Duplicate rows  
   (b) NULL values  
   (c) Atomic attributes  
   (d) Fixed number of columns

   answer: a — Duplicate rows  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Duplicate rows.** In the relational model a relation is a *set* of tuples, and a set can never hold the same element twice. A real SQL table, however, can store two identical rows if no key or UNIQUE constraint stops it.

   **Why it is right:** A *tuple* is one row of a relation. Codd defined a relation using set theory, so every tuple must be different from every other tuple. This is why every relation always has at least one key (in the worst case, all attributes together). SQL tables are "multisets" (bags): `SELECT` may even return repeated rows unless you write `DISTINCT`.

   **Why the other options are wrong:**
   - (b) NULL values are allowed in a relation (except in primary key attributes); NULL marks a missing or unknown value.
   - (c) Atomic attributes are not just allowed — they are required. Every value must be single and indivisible (this is First Normal Form).
   - (d) A fixed number of columns is also required; every tuple of a relation has the same set of attributes.

   **Remember for the exam:**

   | Property of a relation | Rule |
   |---|---|
   | Duplicate tuples | Not allowed (relation = set) |
   | Order of tuples | Does not matter |
   | Order of attributes | Does not matter (in the formal model) |
   | Attribute values | Atomic (single-valued) |
   | Attribute names | Unique within a relation |
   | SQL table | A multiset — duplicates possible; use `DISTINCT` or a key to remove them |

   </blockquote>
   </details>

20. **A relation has 10 attributes and 50 tuples. What are its degree and cardinality?** *[nipu bhai mcq 373]*  
   (a) Degree = 50, Cardinality = 10  
   (b) Degree = 10, Cardinality = 50  
   (c) Degree = 50, Cardinality = 50  
   (d) Degree = 10, Cardinality = 10

   answer: b — Degree = 10, Cardinality = 50  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Degree = 10, Cardinality = 50.** *Degree* counts the attributes (columns) and *cardinality* counts the tuples (rows).

   **Why it is right:** An *attribute* is a named column, such as `Name` or `Age`. A *tuple* is one row of data. The relation has 10 attributes, so its degree is 10. It holds 50 tuples, so its cardinality is 50. Degree is part of the structure and rarely changes; cardinality changes every time a row is inserted or deleted.

   **Why the other options are wrong:**
   - (a) It swaps the two terms.
   - (c) Degree cannot be 50; there are only 10 columns.
   - (d) Cardinality cannot be 10; there are 50 rows.

   **Remember for the exam:**

   | Term | Counts | Other name |
   |---|---|---|
   | Degree | columns / attributes | Arity |
   | Cardinality | rows / tuples | — |
   | Unary / binary / ternary relation | degree 1 / 2 / 3 | — |
   | Domain | the set of allowed values of one attribute | — |

   - In R × S: degree adds, cardinality multiplies.
   - Note: "cardinality" in an ER model means something else — the mapping ratio of a relationship (1:1, 1:N, M:N).

   </blockquote>
   </details>

21. **In relational databases, a NULL value represents:** *[nipu bhai mcq 373]*  
   (a) Zero  
   (b) Empty string  
   (c) Unknown or not applicable  
   (d) False

   answer: c — Unknown or not applicable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Unknown or not applicable.** NULL is a special marker that says "there is no value here" — the value is missing, unknown, or does not apply to this row.

   **Why it is right:** Suppose a `STUDENT` table has a `Phone` column. If we do not know a student's phone number, we store NULL. If a student has no middle name, `Middle_Name` is NULL because the value does not apply. NULL is not a value of any type; it is the absence of a value.

   **Why the other options are wrong:**
   - (a) Zero is a real number. A salary of 0 and an unknown salary (NULL) mean different things.
   - (b) An empty string `''` is a known text value of length zero, not a missing value.
   - (d) False is a real Boolean value. Comparisons with NULL give a third result, UNKNOWN.

   **Remember for the exam:**
   - Any comparison with NULL (`=`, `<`, `<>`) gives UNKNOWN, so SQL uses `IS NULL` / `IS NOT NULL`.
   - `NULL = NULL` is not TRUE; two NULLs are not considered equal.
   - Arithmetic with NULL gives NULL: `5 + NULL = NULL`.
   - Aggregate functions (`SUM`, `AVG`, `MAX`, `MIN`, `COUNT(col)`) skip NULLs; `COUNT(*)` counts every row.
   - A primary key can never be NULL (entity integrity rule); a foreign key may be NULL.

   </blockquote>
   </details>

22. **Which of the following correctly represents a relational schema?** *[nipu bhai mcq 373]*  
   (a) STUDENT(name, roll, age)  
   (b) STUDENT = {name, roll, age}  
   (c) STUDENT(name: string, roll: int)  
   (d) STUDENT(name → roll → age)

   answer: a — STUDENT(name, roll, age)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) STUDENT(name, roll, age).** A relational schema is written as the relation name followed by its attribute names in parentheses: `RelationName(A1, A2, ..., An)`.

   **Why it is right:** A *relational schema* describes the structure of a relation — its name and its list of attributes. It does not contain any data. For example, `STUDENT(StudentID, Name, Age, Course)` is the schema; the rows stored at a moment are the *relation instance*. The primary key is usually shown underlined, e.g. STUDENT(<u>roll</u>, name, age).

   **Why the other options are wrong:**
   - (b) Curly braces with `=` is set notation, not the standard schema notation.
   - (c) It lists data types and also leaves out the `age` attribute, so it does not describe the same relation; types belong to the domain definition, not the usual schema notation.
   - (d) Arrows `→` show functional dependencies (e.g. roll → name), not a schema.

   **Remember for the exam:**
   - Schema = structure (intension), fairly stable. Instance = data at one moment (extension), changes often.
   - Relation schema: `R(A1, ..., An)`; degree of R = n.
   - Database schema = the set of all relation schemas in the database.
   - Domain = set of allowed values of one attribute, written `dom(Ai)`.

   </blockquote>
   </details>

23. **Which statement about tuples in a relation is TRUE?** *[nipu bhai mcq 373]*  
   (a) Tuples are ordered  
   (b) Order of tuples affects the relation  
   (c) Tuples have no order  
   (d) Tuples must be sorted by primary key

   answer: c — Tuples have no order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Tuples have no order.** A relation is a set of tuples, and the elements of a set have no order.

   **Why it is right:** A *tuple* is a row of a relation. Because the relational model is built on set theory, the relation {t1, t2, t3} is the same relation as {t3, t1, t2}. When you need rows in a certain order, you ask for it in the query (for example with `ORDER BY` in SQL); the order is not part of the stored relation itself.

   **Why the other options are wrong:**
   - (a) Tuples are not ordered in a relation.
   - (b) Changing the order of tuples gives the same relation, so order has no effect.
   - (d) There is no rule that tuples must be sorted by primary key; sorting is a physical storage or query-output choice.

   **Remember for the exam:**
   - Tuples: unordered, no duplicates.
   - Attributes: unordered in the formal definition when each value is paired with its attribute name.
   - Values: atomic.
   - In SQL, row order of a result is guaranteed only with `ORDER BY`.

   </blockquote>
   </details>

24. **What is relation calculus?** *[nipu bhai mcq clouditorg exam], [nipu bhai mcq 737]*  
   (a) Procedural language  
   (b) Non-procedural language  
   (c) High-level language  
   (d) Data Definition language

   answer: b — Non-procedural language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Non-procedural language.** Relational calculus describes *what* data you want, not *how* to get it.

   **Why it is right:** A *procedural* query language makes you list the steps to compute the answer. A *non-procedural* (declarative) language only states the condition the result must satisfy, and the system decides the steps. Relational calculus writes a query as a logical formula, for example `{ t | t ∈ STUDENT ∧ t.age > 20 }` — "all tuples t of STUDENT whose age is above 20". It says nothing about the order of operations.

   **Why the other options are wrong:**
   - (a) Procedural describes relational algebra, where you apply operators (σ, π, ⋈) in a given order.
   - (c) "High-level language" is too vague; it is not the standard classification asked here.
   - (d) A Data Definition Language (DDL) creates or changes structure (`CREATE`, `ALTER`, `DROP`); calculus is a query language.

   **Remember for the exam:**

   | Language | Type | Key idea |
   |---|---|---|
   | Relational algebra | Procedural | Operators: σ select, π project, ∪, −, ×, ρ rename |
   | Tuple relational calculus (TRC) | Non-procedural | Variables range over tuples |
   | Domain relational calculus (DRC) | Non-procedural | Variables range over attribute values; basis of QBE |
   | SQL | Mostly declarative | Based on both algebra and TRC |

   - Safe relational calculus and relational algebra have the same expressive power (Codd's theorem).

   </blockquote>
   </details>

25. **Rows of a relation are known as _____** *[nipu bhai mcq clouditorg exam]*  
   (a) Degree  
   (b) Tuples  
   (c) Entity  
   (d) All of the above

   answer: b — Tuples  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Tuples.** In the relational model each row of a relation is called a *tuple*.

   **Why it is right:** A relation is a table. Every row stores the data of one item, such as one student, and the formal name for such a row is a tuple. Each column is called an *attribute*.

   **Why the other options are wrong:**
   - (a) Degree is the number of columns (attributes), not a row.
   - (c) An entity is a real-world object in the ER model. A tuple may describe an entity, but "entity" is not the relational name for a row.
   - (d) Since (a) and (c) are wrong, "All of the above" is wrong.

   **Remember for the exam:**

   | Formal term | Common term | File-system term |
   |---|---|---|
   | Relation | Table | File |
   | Tuple | Row | Record |
   | Attribute | Column | Field |
   | Degree | Number of columns | — |
   | Cardinality | Number of rows | — |
   | Domain | Set of allowed values | — |

   </blockquote>
   </details>

26. **Number of tuples in a relation is called** *[nipu bhai mcq clouditorg exam]*  
   (a) Entity  
   (b) Column  
   (c) Cardinality  
   (d) None of the above

   answer: c — Cardinality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Cardinality.** The cardinality of a relation is the number of tuples (rows) it holds.

   **Why it is right:** If a `STUDENT` relation stores 120 rows, its cardinality is 120. The value changes whenever rows are inserted or deleted.

   **Why the other options are wrong:**
   - (a) An entity is one real-world object, not a count.
   - (b) A column is an attribute; the number of columns is called the degree.
   - (d) Since (c) is correct, "None of the above" is wrong.

   **Remember for the exam:**
   - Cardinality = number of rows; Degree (arity) = number of columns.
   - R × S: cardinality = |R| × |S|, degree = deg(R) + deg(S).
   - R ∪ S has at most |R| + |S| tuples; R ∩ S has at most min(|R|, |S|) tuples.
   - In an ER diagram, "cardinality ratio" means 1:1, 1:N or M:N — a different use of the word.

   </blockquote>
   </details>

27. **In relation database, tuples divided into fields are known as** *[nipu bhai mcq clouditorg exam]*  
   (a) Queries  
   (b) Domains  
   (c) Relations  
   (d) All of the above

   answer: b — Domains  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Domains.** This is the answer the standard MCQ key gives: each tuple is split into fields, and each field takes its value from a *domain*. Strictly speaking, the fields are the *attributes*, and each attribute draws its values from a domain; "Attributes" is not among the options, so "Domains" is the closest choice.

   **Why it is right:** A tuple (row) is divided into several fields, one per column. A *domain* is the set of all allowed atomic values for one column. For example, the domain of `Age` may be whole numbers from 18 to 60, and the domain of `Gender` may be {M, F}. Since each field of a tuple belongs to one column and its value must come from that column's domain, the quiz calls these fields domains.

   **Why the other options are wrong:**
   - (a) Queries are requests to read or change data, not parts of a tuple.
   - (c) Relations are whole tables, not parts of a row.
   - (d) Since (a) and (c) are wrong, "All of the above" is wrong.

   **Remember for the exam:**
   - Domain = set of atomic values allowed for an attribute, e.g. `dom(Age) = {18..60}`.
   - Domain constraint: every value in a column must belong to its domain.
   - Several attributes may share one domain (e.g. `Phone_Home`, `Phone_Office`).
   - Row = tuple = record; column = attribute = field.

   </blockquote>
   </details>

28. **In relational table, attribute corresponds to** *[nipu bhai mcq clouditorg exam]*  
   (a) Entity  
   (b) Row  
   (c) Column  
   (d) Both B and C

   answer: c — Column  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Column.** An attribute is a named column of a relation.

   **Why it is right:** In a table `STUDENT(Roll, Name, Age)`, `Roll`, `Name` and `Age` are the attributes. Each attribute appears as one column heading, and every row has one value under it.

   **Why the other options are wrong:**
   - (a) An entity is a real-world object (like one student); in a table it becomes a row, not a column.
   - (b) A row is a tuple, not an attribute.
   - (d) "Both B and C" is wrong because a row is not an attribute.

   **Remember for the exam:**
   - Attribute = column = field; tuple = row = record; relation = table = file.
   - Number of attributes = degree (arity).
   - In an ER diagram an attribute is drawn as an ellipse (oval); a key attribute has its name underlined.

   </blockquote>
   </details>

29. **Number of attributes in a relation is** *[nipu bhai mcq clouditorg exam]*  
   (a) Degree  
   (b) Row  
   (c) Column  
   (d) All of the above

   answer: a — Degree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Degree.** The degree (also called *arity*) of a relation is the number of attributes it has.

   **Why it is right:** The relation `EMPLOYEE(ID, Name, Dept, Salary)` has 4 attributes, so its degree is 4. Degree comes from the schema, so it stays the same when rows are added or removed.

   **Why the other options are wrong:**
   - (b) A row is one tuple; the number of rows is the cardinality.
   - (c) A column is one attribute itself, not the count of attributes.
   - (d) Since (b) and (c) are wrong, "All of the above" is wrong.

   **Remember for the exam:**
   - Degree 1 = unary relation, 2 = binary, 3 = ternary, n = n-ary.
   - Projection π reduces degree; selection σ keeps degree but may reduce cardinality.
   - Natural join R ⋈ S: degree = deg(R) + deg(S) − number of common attributes.
   - Cartesian product R × S: degree = deg(R) + deg(S).

   </blockquote>
   </details>

30. **R has 12 tuples and 3 attributes; S has 5 tuples and 4 attributes. R × S (Cartesian product) has** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 60 tuples and 7 attributes  
   (b) 17 tuples and 7 attributes  
   (c) 60 tuples and 12 attributes  
   (d) 17 tuples and 12 attributes

   answer: a — 60 tuples and 7 attributes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 60 tuples and 7 attributes.** In a Cartesian product the number of tuples is multiplied and the number of attributes is added.

   **Why it is right:** The Cartesian product R × S pairs *every* tuple of R with *every* tuple of S. Each result tuple contains all the attributes of R followed by all the attributes of S.

   - Tuples: 12 × 5 = 60
   - Attributes: 3 + 4 = 7

   **Why the other options are wrong:**
   - (b) 17 tuples comes from adding the rows (12 + 5); that is not how a product works.
   - (c) 12 attributes comes from multiplying the columns (3 × 4); attributes are added, not multiplied.
   - (d) It makes both mistakes.

   **Remember for the exam:**

   | Operation | Result tuples | Result attributes |
   |---|---|---|
   | R × S | \|R\| × \|S\| | deg(R) + deg(S) |
   | R ⋈ S (natural join) | between 0 and \|R\| × \|S\| | deg(R) + deg(S) − common |
   | σ (selection) | ≤ \|R\| | same as R |
   | π (projection) | ≤ \|R\| (duplicates removed) | chosen attributes |
   | R ∪ S, R − S, R ∩ S | need union-compatible R and S | same as R |

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Cardinality = 8 and Degree = 4.** This statement is false because the table has only 4 rows, so its cardinality is 4, not 8.

   **Why it is right:** Count the parts of the STUDENT table:
   - Rows (tuples): 101, 102, 103, 104 → 4, so **cardinality = 4**.
   - Columns (attributes): Roll_No, Name, Department, CGPA → 4, so **degree = 4**.

   Cardinality 8 would only be true if we wrongly counted all values or something else; there are just 4 tuples.

   **Why the other options are true (so they are not the answer):**
   - (a) Cardinality = 4 and Degree = 4 — correct, as counted above.
   - (b) The number of attributes is 4 — correct.
   - (c) Roll_No has a different value in every row and identifies each student, so it can be the primary key — correct.

   **Remember for the exam:**
   - Cardinality = number of rows; degree = number of columns.
   - A primary key must be unique and NOT NULL.
   - Total number of cells (values) = cardinality × degree = 16 here.

   </blockquote>
   </details>

32. **In a relational model, relations are termed as** *[nipu bhai mcq 737]*  
   (a) Tuples.  
   (b) Attributes  
   (c) Tables.  
   (d) Rows.

   answer: c — Tables.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Tables.** In the relational model a relation is simply a table made of rows and columns.

   **Why it is right:** E. F. Codd used the mathematical word *relation* for what we normally draw as a table. Each relation has a name, a fixed set of columns (attributes) and a set of rows (tuples). So "relation" is the formal term and "table" is the everyday term.

   **Why the other options are wrong:**
   - (a) Tuples are the rows inside a relation, not the relation itself.
   - (b) Attributes are the columns of a relation.
   - (d) Rows are tuples, a part of the relation.

   **Remember for the exam:**

   | Relational model | SQL / everyday | Old file system |
   |---|---|---|
   | Relation | Table | File |
   | Tuple | Row | Record |
   | Attribute | Column | Field |
   | Domain | Data type + allowed values | — |
   | Relation schema | Table structure | Record layout |
   | Relation instance | Table contents at a moment | — |

   </blockquote>
   </details>

33. **The cardinality of a relation refers to the number of attributes in the relation.** *[nipu bhai mcq 739]*  
   Which of the following is correct? [nipu bhai mcq 739]

   (a) 1, 2 and 4 only  
   (b) 1, 3 and 4 only  
   (c) 2, 4 and 5 only  
   (d) 1, 2, 3 and 5 only

   answer: a — 1, 2 and 4 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1, 2 and 4 only** (based on the usual five statements of this question — see the note). Statement 5, "the cardinality of a relation refers to the number of attributes", is false, because cardinality counts tuples, not attributes.

   **Why it is right:** The printed entry shows only one of the five statements. The usual set of statements for this question, and their status, is:
   - Statement 1 — "A domain defines the set of permitted values for an attribute." **True.** A domain is the set of allowed atomic values of a column.
   - Statement 2 — "A candidate key uniquely identifies each tuple and cannot hold NULL." **True.** A candidate key is a minimal set of attributes that is unique for every row.
   - Statement 3 — "A primary key may contain NULL values." **False.** The entity integrity rule forbids NULL in any primary key attribute.
   - Statement 4 — "A natural join can be expressed using Cartesian product, selection and projection." **True.** R ⋈ S = π(σ(R × S)): take the product, keep rows where common attributes match, then remove the duplicate columns.
   - Statement 5 — "The cardinality of a relation is the number of attributes." **False.** Cardinality is the number of tuples (rows); the number of attributes is the degree.

   So only 1, 2 and 4 are correct.

   **Why the other options are wrong:**
   - (b) includes 3, which is false.
   - (c) includes 5, which is false.
   - (d) includes 3 and 5, both false.

   **Remember for the exam:**
   - Entity integrity: primary key ≠ NULL. Referential integrity: a foreign key value must match a primary key value or be NULL.
   - Super key ⊇ candidate key; the chosen candidate key = primary key; the other candidate keys = alternate keys.
   - Cardinality = rows, degree = columns.

   </blockquote>
   </details>

## ER Diagram & Data Modeling (28)

1. **A data model is a collection of conceptual tools for describing** *[nipu bhai mcq 329]*  
   (a) Data and data relationships.  
   (b) Data semantics and consistency constraints.  
   (c) Data, data relationship, data semantics and consistency constraints.  
   (d) None of the above

   answer: c — Data, data relationship, data semantics and consistency constraints.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Data, data relationship, data semantics and consistency constraints.** This is the textbook definition of a data model (Silberschatz/Korth).

   **Why it is right:** A *data model* is a set of ideas and tools used to describe the structure of a database. It tells us four things:
   - **Data** — what items are stored (e.g. student name, roll).
   - **Data relationships** — how the items are linked (a student *takes* a course).
   - **Data semantics** — what the data means (roll is a unique number for one student).
   - **Consistency constraints** — rules the data must obey (CGPA must be between 0 and 4).

   **Why the other options are wrong:**
   - (a) It names only data and relationships and leaves out semantics and constraints.
   - (b) It names only semantics and constraints and leaves out the data and relationships.
   - (d) Option (c) is correct, so "None of the above" is wrong.

   **Remember for the exam:**

   | Data model | Structure | Example |
   |---|---|---|
   | Hierarchical | Tree (parent–child, 1:N) | IBM IMS |
   | Network | Graph of records and links (M:N allowed) | CODASYL / IDMS |
   | Relational | Tables (relations) | Oracle, MySQL |
   | Entity–Relationship | Entities, attributes, relationships (conceptual design) | ER diagram |
   | Object-based | Objects with methods | Object-relational DBs |
   | Semi-structured | Self-describing tags | XML, JSON |

   </blockquote>
   </details>

2. **Choose the incorrect statements: 1. In network model, data is represented by a collection of records, and relationship among data are represented by links. 2. In hierarchical model, data and relationships among data are represented by records and links respectively. 3. In hierarchical model, the records are organized as a collection of arbitrary graphs. 4. In network model, the records are organized as a collection of trees.** *[nipu bhai mcq 329]*  
   (a) 1 and 3 only  
   (b) 2 and 3 only  
   (c) 3 and 4 only  
   (d) All are correct

   answer: c — 3 and 4 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3 and 4 only.** Statements 3 and 4 swap the two models: the *hierarchical* model organises records as trees, and the *network* model organises them as arbitrary graphs.

   **Why it is right:** Both older models store data as *records* (groups of fields) and connect them with *links* (pointers).
   - **Hierarchical model:** records are arranged as a collection of trees. Each child record has exactly one parent, so only one-to-many links are possible.
   - **Network model:** records are arranged as a collection of arbitrary graphs. A record may have many parents, so many-to-many links are possible.

   So statements 1 and 2 (records + links in both models) are correct, while 3 (hierarchical = graphs) and 4 (network = trees) are incorrect.

   **Why the other options are wrong:**
   - (a) Statement 1 is correct, so "1 and 3" is wrong.
   - (b) Statement 2 is correct, so "2 and 3" is wrong.
   - (d) Statements 3 and 4 are wrong, so "All are correct" is wrong.

   **Remember for the exam:**

   | Feature | Hierarchical | Network | Relational |
   |---|---|---|---|
   | Structure | Tree | Graph | Tables |
   | Parents per child | One | Many | — (keys) |
   | Relationships | 1:1, 1:N | 1:1, 1:N, M:N | All, through foreign keys |
   | Links | Physical pointers | Physical pointers | Logical (key values) |
   | Example | IBM IMS | CODASYL, IDMS | Oracle, MySQL |

   </blockquote>
   </details>

3. **Choose the correct statement:** *[nipu bhai mcq 329]*  
   (a) Network models are complicated by physical keys, but the relational model is faster because it uses logical keys.  
   (b) Network models are complicated by logical keys, but the relational model is faster because it uses physical keys.  
   (c) Network model are complicated by logical keys, but the relational model is slower because it uses physical keys.  
   (d) Network model are complicated by physical keys, but the relational model is slower because it uses logical keys.

   answer: d — Network model are complicated by physical keys, but the relational model is slower because it uses logical keys.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Network models are complicated by physical keys, but the relational model is slower because it uses logical keys.** The network model links records with physical pointers, which makes it hard to design and change. The relational model links tables through key values, which is simpler but needs extra work (searching or joining) at run time.

   **Why it is right:** A *physical key* (pointer) stores the actual disk address of the related record. Following a pointer is very fast, but the programmer must manage these pointers, and changing the structure means rewriting them — this is the complexity of the network model. A *logical key* is a data value, such as `DeptID = 10`. To find the related row, the DBMS must look up that value, usually with an index or a join. This gives *data independence* and simplicity, but the lookup costs time, so the relational approach is described as slower.

   **Why the other options are wrong:**
   - (a) The relational model does not get its speed from logical keys; a value lookup is slower than following a direct pointer.
   - (b) and (c) Network models do not rely on logical keys, and the relational model does not use physical keys.

   **Remember for the exam:**
   - Network/hierarchical: physical pointers → fast navigation, complex, low data independence.
   - Relational: logical keys (primary key – foreign key) → simple, flexible, high data independence; joins cost time.
   - Indexes are used in relational systems to reduce the cost of key lookups.

   </blockquote>
   </details>

4. **The data in the database at particular moment of time is called** *[nipu bhai mcq 335]*  
   (a) Specialization  
   (b) snapshot  
   (c) intension  
   (d) extension

   answer: d — extension  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) extension.** The actual data stored in the database at a particular moment is called the *extension* (also the database state, instance or snapshot); the schema is the *intension*.

   **Why it is right:** Every database has two sides:
   - **Intension** = the *schema*, i.e. the structure: table names, columns, types and constraints. It is defined at design time and rarely changes.
   - **Extension** = the *data* that fills that structure right now. Every insert, update or delete gives the database a new extension.

   Elmasri & Navathe say the data at a particular moment is called a *database state* or *snapshot*, and that this state is the *extension* of the schema. So both "snapshot" and "extension" describe the same idea; the formal term paired with intension is extension, which is the expected answer.

   **Why the other options are wrong:**
   - (a) Specialization is an ER-model idea (splitting an entity set into sub-classes), not the stored data.
   - (b) Snapshot is an informal synonym used in the textbook, but the formal term this question wants is extension (see the note).
   - (c) Intension is the schema, the opposite of the data.

   **Remember for the exam:**

   | Term | Meaning | Changes often? |
   |---|---|---|
   | Schema / intension | Structure of the database | No |
   | Instance / state / extension / snapshot | Data at one moment | Yes |
   | Empty state | Schema defined, no data yet | — |
   | Valid state | Data that satisfies all constraints | — |

   </blockquote>
   </details>

5. **E-R modeling technique is a** *[nipu bhai mcq 335]*  
   (a) Top-down approach  
   (b) Bottom-up approach  
   (c) Left-right approach  
   (d) Both top-down and bottom-up

   answer: a — Top-down approach  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Top-down approach.** ER modelling starts from the big picture — the main entities and their relationships — and then adds the detail (attributes, keys, constraints).

   **Why it is right:** In a *top-down* design you begin with high-level objects of the business, such as STUDENT, COURSE and TEACHER, link them with relationships like *enrolls* and *teaches*, and then refine each entity with its attributes. The ER diagram is then mapped into tables. *Bottom-up* design goes the other way: it starts from individual attributes (often from existing forms and reports) and groups them into relations — this is what normalization does.

   **Why the other options are wrong:**
   - (b) Bottom-up describes normalization, not ER modelling.
   - (c) "Left-right approach" is not a database design method.
   - (d) Designers may combine both methods in a full project, but the ER technique itself is classified as top-down.

   **Remember for the exam:**

   | Technique | Approach | Starts from |
   |---|---|---|
   | ER modelling | Top-down | Entities and relationships |
   | Normalization | Bottom-up | Attributes and functional dependencies |
   | Mixed / inside-out | Combination | Most important entities, then spread outward |

   - Database design steps: requirement analysis → conceptual design (ER) → logical design (tables) → physical design (indexes, storage).
   - ER model was proposed by Peter Chen in 1976.

   </blockquote>
   </details>

6. **In an E-R diagram ellipses represent** *[nipu bhai mcq 335]*  
   (a) Entity sets  
   (b) Relationship among entity sets  
   (c) Attributes  
   (d) Link between attributes and entity sets

   answer: c — Attributes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Attributes.** In an ER diagram an ellipse (oval) stands for an attribute of an entity or relationship.

   **Why it is right:** An *attribute* is a property that describes an entity, such as `Name` or `Roll` of a STUDENT. In Chen's ER notation every attribute is drawn as an ellipse and joined to its entity rectangle with a straight line.

   ![Table of ER diagram symbols: rectangle for entity, ellipse for attribute, diamond for relationship, line for links, double ellipse for multivalued attribute, double rectangle for weak entity](images/database-er-diagram-symbols.webp)
   *Figure: Basic ER diagram symbols. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Entity sets are drawn as rectangles.
   - (b) Relationships among entity sets are drawn as diamonds.
   - (d) Links between attributes and entity sets are plain lines.

   **Remember for the exam:**

   | Symbol | Meaning |
   |---|---|
   | Rectangle | Strong entity set |
   | Double rectangle | Weak entity set |
   | Diamond | Relationship set |
   | Double diamond | Identifying relationship (for a weak entity) |
   | Ellipse | Attribute |
   | Ellipse with underlined name | Key attribute |
   | Ellipse with dashed underline | Partial key (discriminator) of a weak entity |
   | Double ellipse | Multivalued attribute |
   | Dashed ellipse | Derived attribute |
   | Ellipse joined to smaller ellipses | Composite attribute |
   | Double line | Total participation |

   </blockquote>
   </details>

7. **Generally speaking, for a weak entity set to be meaningful it must be part of a** *[nipu bhai mcq 335]*  
   (a) One-to-one relationship  
   (b) One-to-many relationship  
   (c) Many-to-many relationship  
   (d) None of the above

   answer: b — One-to-many relationship  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) One-to-many relationship.** A weak entity set is meaningful only when it is linked to its owner (strong) entity set by a one-to-many identifying relationship: one owner can have many weak entities, but each weak entity belongs to exactly one owner.

   **Why it is right:** A *weak entity set* has no primary key of its own. It depends on a *strong* (owner) entity set for its identity. For example, a LOAN can have many PAYMENTs, and payment number 1 means nothing until we know which loan it belongs to. So the owner side is "one" and the weak side is "many", and the weak entity has *total participation* (every payment must belong to some loan).

   ![ER diagram where strong entity Customer is linked by the double-diamond Borrows relationship to the weak entity Loan drawn as a double rectangle](images/database-weak-entity-identifying-relationship.webp)
   *Figure: A strong entity and a weak entity joined by an identifying relationship. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) One-to-one would allow only one weak entity per owner; the main use of weak entities is to hold many dependent items per owner.
   - (c) In many-to-many, a weak entity could have several owners, so its identity would not be fixed.
   - (d) Option (b) is correct.

   **Remember for the exam:**
   - Weak entity → double rectangle; identifying relationship → double diamond.
   - Participation of the weak entity is always total (double line).
   - Partial key (discriminator) → dashed underline.
   - Primary key of a weak entity = owner's primary key + its partial key.
   - Examples: Employee–Dependent, Loan–Payment, Order–Order Item, Hotel–Room.

   </blockquote>
   </details>

8. **Consider an entity set employee that records information about all the employees of a bank. We may have a relationship set works-for, that is modeled by ordered pair of employee entities. The employee set is then a ——.** *[nipu bhai mcq 336]*  
   (a) Normal entity set  
   (b) Recursive entity set  
   (c) Multivalued entity set  
   (d) None of the above

   answer: b — Recursive entity set  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Recursive entity set.** When a relationship set like *works-for* connects the employee entity set to itself, the same entity set plays two roles, so it is called recursive.

   **Why it is right:** In *works-for*, one employee is the worker and another employee is the manager — but both come from the same EMPLOYEE set. A relationship in which one entity set takes part more than once, in different *roles*, is called a *recursive* (or *unary*) relationship, and the entity set is described as recursive. The ordered pair (worker, manager) shows which role each employee plays.

   ![ER diagram of a unary relationship: the Person entity linked to itself through the Married to diamond](images/database-er-unary-recursive-relationship.webp)
   *Figure: A unary (recursive) relationship — one entity set related to itself. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A "normal" entity set does not explain a relationship from the set to itself.
   - (c) "Multivalued" describes an attribute with many values (like several phone numbers), not an entity set.
   - (d) Option (b) is correct.

   **Remember for the exam:**
   - Degree of a relationship = number of entity sets taking part: unary (recursive) = 1, binary = 2, ternary = 3, n-ary = n.
   - In a recursive relationship, *role names* (e.g. manager, worker) are written on the lines.
   - Examples: Employee *supervises* Employee, Course *is prerequisite of* Course, Person *is married to* Person.
   - Mapping a 1:N recursive relationship: add a foreign key to the same table, e.g. `EMPLOYEE(EmpID, Name, ManagerID)`.

   </blockquote>
   </details>

9. **Which of the following statements is FALSE about weak entity set?** *[nipu bhai mcq 336]*  
   (a) Weak entities can be deleted automatically when their strong entity is deleted.  
   (b) Weak entity set avoids the data duplication and consequent possible inconsistencies caused by duplicating the key of the strong entity.  
   (c) A weak entity set has no primary keys unless attributes of the strong entity set on which it depends are included  
   (d) Tuples in a weak entity set are not partitioned according to their relationship with tuples in a strong entity set.

   answer: d — Tuples in a weak entity set are not partitioned according to their relationship with tuples in a strong entity set.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d)** is the FALSE statement. Tuples of a weak entity set *are* partitioned (grouped) according to the strong-entity tuple they belong to.

   **Why it is right:** A weak entity depends on an owner entity. For example, every PAYMENT belongs to one LOAN. If we group the payment tuples by loan, each group contains all payments of one loan, and the groups do not overlap. Inside one group, the partial key (payment number) tells the tuples apart. So weak-entity tuples are partitioned by their relationship with the strong entity, and option (d) says the opposite.

   **Why the other options are true (so they are not the answer):**
   - (a) Because a weak entity cannot exist without its owner, deleting the owner can delete its weak entities automatically (cascade delete).
   - (b) Modelling it as a weak entity, instead of copying the owner's key into a separate strong entity, avoids storing the owner key twice in the ER design and the inconsistencies that duplication can cause (Silberschatz/Korth).
   - (c) A weak entity set has only a partial key; it gets a primary key only by adding the owner's primary key.

   **Remember for the exam:**
   - Weak entity: no full key of its own, total participation, double rectangle.
   - Identifying relationship: many-to-one from weak to owner, double diamond.
   - Discriminator / partial key: dashed underline.
   - Primary key of weak entity = owner PK + discriminator.
   - When the identifying relationship is mapped to tables, it needs no separate table; the owner key goes into the weak entity's table.

   </blockquote>
   </details>

10. **Consider the following Entity Relationship Diagram (ERD):** *[nipu bhai mcq 336]*  
   ![ERD with entities PERSON (Name, NID) and EXAM (ExamID, ExamName) joined by the relationship QUALIFICATION (QualifiedDate), M to N](images/database-p336-q44-erd-person-qualification-exam.jpg)

   Which of the following possible relations will not hold if the above ERD is mapped into a relation model?

   (a) Person (NID, Name)  
   (b) Qualification (NID. ExamID. QualifiedDate)  
   (c) Exam (ExamID. NID. ExamName)  
   (d) Exam (ExamID, ExamName)

   answer: c — Exam (ExamID. NID. ExamName)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Exam (ExamID, NID, ExamName).** In a many-to-many (M:N) relationship, the key of one entity is never placed inside the other entity's table; it goes into a separate relationship table.

   **Why it is right:** PERSON and EXAM are linked by QUALIFICATION, which is M:N — one person can qualify in many exams and one exam can be qualified by many persons. If we put `NID` inside the EXAM table, one exam would need many NIDs, which breaks atomic values or repeats exam rows. The correct mapping makes three relations:
   - `Person(NID, Name)`
   - `Exam(ExamID, ExamName)`
   - `Qualification(NID, ExamID, QualifiedDate)` — primary key (NID, ExamID); both are foreign keys. The relationship's own attribute `QualifiedDate` also lives here.

   ![ER diagram of a many-to-many relationship: Student (S-id) n to m enrolls Compulsory Courses (C-id)](images/database-er-many-to-many-student-course.webp)
   *Figure: An M:N relationship like this one is mapped to its own table holding both keys. Source: GeeksforGeeks.*

   **Why the other options are wrong (they are valid relations):**
   - (a) `Person(NID, Name)` — the normal table for the PERSON entity.
   - (b) `Qualification(NID, ExamID, QualifiedDate)` — the correct table for the M:N relationship.
   - (d) `Exam(ExamID, ExamName)` — the normal table for the EXAM entity.

   **Remember for the exam:**

   | Relationship | Minimum tables (both partial) | Where the relationship goes |
   |---|---|---|
   | 1 : 1 | 2 | FK on either side (total side preferred) |
   | 1 : N | 2 | FK on the N side |
   | M : N | 3 | Separate table with both keys as composite PK |
   | Multivalued attribute | +1 | Separate table (entity key + value) |

   </blockquote>
   </details>

11. **The following diagram represents the dependent entity from an Entity Relationship diagram:** *[nipu bhai mcq 337]*  
   ![ERD of the weak entity DEPENDENT with attributes Name, Gender, Birth Date, Address, Relationship and Age](images/database-p337-q45-erd-dependent-weak-entity.jpg)

   Select the characteristics which are represented by the above diagram.

   (a) BirthDate is a derived attribute  
   (b) Gender is an atomic attribute  
   (c) Address is a multivalued attribute  
   (d) Name is a key attribute

   answer: d — Name is a key attribute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Name is a key attribute.** In the given diagram the `Name` ellipse is underlined, and an underlined attribute name is the ER symbol for a key attribute.

   **Why it is right:** ER notation uses the shape and style of the ellipse to show the attribute type. A *key attribute* is one whose value identifies an entity, and it is shown with its name underlined. (For a weak entity such as DEPENDENT, the underline is often dashed and the attribute is called the partial key or discriminator, but it is still the key-type attribute of that entity.)

   **Why the other options are wrong:**
   - (a) BirthDate is a stored attribute. The derived attribute in the diagram is `Age`, drawn as a dashed ellipse, because age can be calculated from the birth date.
   - (b) Gender is indeed single and indivisible, but ER notation has no special symbol for an "atomic" attribute, so the diagram does not *represent* this as a characteristic.
   - (c) Address is drawn as a normal single ellipse, not a double ellipse, so it is not shown as multivalued.

   **Remember for the exam:**

   | Attribute type | ER symbol | Example |
   |---|---|---|
   | Key | Underlined name | Roll_No |
   | Partial key (weak entity) | Dashed underline | Dependent name |
   | Composite | Ellipse with sub-ellipses | Address → Street, City |
   | Multivalued | Double ellipse | Phone_No |
   | Derived | Dashed ellipse | Age (from DOB) |
   | Simple / single-valued | Plain ellipse | Gender |

   </blockquote>
   </details>

12. **The attribute AGE is calculated from DATE_OF_BIRTH. The attribute AGE is** *[nipu bhai mcq 337]*  
   (a) Single valued  
   (b) Multi valued  
   (c) Composite  
   (d) Derived

   answer: d — Derived  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Derived.** AGE is not stored directly; it is calculated from DATE_OF_BIRTH, so it is a derived attribute.

   **Why it is right:** A *derived attribute* is an attribute whose value can be worked out from other attributes. A *stored attribute* is the one actually saved. Here DATE_OF_BIRTH is stored and AGE = today's date − DATE_OF_BIRTH. Storing AGE would be risky because it changes every year. In an ER diagram a derived attribute is drawn as a dashed ellipse.

   ![ER diagram of the Student entity with attributes roll_no (underlined), name, DOB and Age drawn as a dashed ellipse](images/database-er-derived-attribute-age.jpg)
   *Figure: Age is a derived attribute (dashed ellipse) computed from DOB. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) AGE does hold one value per person, but the question is about how its value is obtained — calculated, which is "derived".
   - (b) A multivalued attribute holds several values for one entity, such as several phone numbers; a person has one age.
   - (c) A composite attribute can be split into smaller parts, such as Name → First, Middle, Last; AGE cannot be split.

   **Remember for the exam:**
   - Stored vs derived: DOB (stored) → Age (derived); Join_Date → Experience; Unit_Price × Qty → Total.
   - Symbols: derived = dashed ellipse, multivalued = double ellipse, key = underlined, composite = ellipse with sub-ellipses.
   - Derived attributes are usually not stored as table columns; they are computed in queries or views.

   </blockquote>
   </details>

13. **Consider the entities 'hotel room', and 'person' with a many to many relationship 'loading' as shown below:** *[nipu bhai mcq 337]*  
   ![Hotel Room and Person connected through the Lodging relationship](images/database-p337-q47-erd-hotel-room-lodging-person.jpg)

   If we wish to store information about the rent payment to be made by person(s) occupying different hotel rooms, then this information should appear as an attribute of

   (a) Person  
   (b) Hotel Room  
   (c) Lodging  
   (d) None of the above

   answer: c — Lodging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Lodging.** The rent depends on *which* person stays in *which* room, so it belongs to the relationship LODGING, not to either entity alone.

   **Why it is right:** LODGING is many-to-many: a room can be occupied by many persons (over time or shared), and a person can occupy many rooms. A rent payment is a fact about one particular (person, room) pair. If we put it in PERSON, we could not say which room the payment was for; if we put it in HOTEL ROOM, we could not say who paid. An attribute that describes the pairing itself is called a *descriptive attribute* of the relationship. When the ER diagram is turned into tables, LODGING becomes its own table `Lodging(PersonID, RoomNo, Rent)`.

   **Why the other options are wrong:**
   - (a) A person may stay in many rooms, so one rent value in PERSON cannot match all of them.
   - (b) A room may hold many persons, so one rent value in HOTEL ROOM cannot match all of them.
   - (d) Option (c) is correct.

   **Remember for the exam:**
   - In an M:N relationship, a descriptive attribute must stay on the relationship.
   - In a 1:N relationship, such an attribute may be moved to the entity on the N side.
   - In a 1:1 relationship, it may be moved to either entity.
   - Examples: `Grade` on Student–*enrolls*–Course; `Hours` on Employee–*works_on*–Project; `Quantity` on Order–*contains*–Product.

   </blockquote>
   </details>

14. **Entity set TRANSACTION has the attributes transaction number, date, amount. Entity set ACCOUNT has the attributes account number, customer name, balance. Which is the discriminator of the weak entity?** *[nipu bhai mcq 342]*  
   (a) Account number  
   (b) Transaction number  
   (c) (Account number, date)  
   (d) Date

   answer: b — Transaction number  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Transaction number.** TRANSACTION is the weak entity (it cannot exist without an ACCOUNT), and its *discriminator* is the transaction number, which tells apart the transactions of the same account.

   **Why it is right:** A *discriminator* (or *partial key*) is the attribute of a weak entity that separates its tuples *within one owner*. Transaction number 1, 2, 3 ... is repeated for every account, so it is not unique by itself, but inside one account each transaction number is different. Date or amount cannot do this, because one account may have two transactions on the same date or for the same amount.

   **Why the other options are wrong:**
   - (a) Account number is the primary key of the strong (owner) entity ACCOUNT, not the discriminator of TRANSACTION.
   - (c) (Account number, date) is not unique — two transactions on one day would clash — and it mixes in the owner key.
   - (d) Date alone repeats across transactions, so it cannot tell them apart.

   **Remember for the exam:**
   - Strong entity: ACCOUNT, key = account number.
   - Weak entity: TRANSACTION, discriminator = transaction number (drawn with a dashed underline).
   - Primary key of the weak entity = owner key + discriminator = (account number, transaction number).
   - Identifying relationship (e.g. *log*) is drawn as a double diamond; TRANSACTION has total participation.

   </blockquote>
   </details>

15. **Which is the primary key of the weak entity?** *[nipu bhai mcq 342]*  
   (a) Account number  
   (b) (Account number, transaction number)  
   (c) (Account number, date)  
   (d) (Transaction number, date)

   answer: b — (Account number, transaction number)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (Account number, transaction number).** The primary key of a weak entity is the primary key of its owner (strong) entity plus its own discriminator.

   **Why it is right:** Transaction number alone is not unique, because transaction 1 exists for every account. Account number alone is not unique either, because one account has many transactions. Together, (account number, transaction number) points to exactly one transaction. When the weak entity is mapped to a table, the owner's key is copied in as a foreign key and becomes part of the composite primary key: `TRANSACTION(AccountNo, TransNo, Date, Amount)`.

   ![ER diagram where the weak entity Payment, with dashed-underlined partial key Payment number, depends on the strong entity through the Loan Payment identifying relationship; the owner has key Loan number](images/database-weak-entity-partial-key-loan-payment.webp)
   *Figure: Weak entity with a partial key; its full key is the owner's key plus the partial key. Source: GeeksforGeeks.*

   The figure works the same way: Payment's primary key is (Loan number, Payment number), just as here it is (Account number, Transaction number).

   **Why the other options are wrong:**
   - (a) Account number alone repeats for every transaction of that account.
   - (c) (Account number, date) fails when an account has two transactions on the same day.
   - (d) (Transaction number, date) leaves out the owner key, so two accounts could share the same pair.

   **Remember for the exam:**
   - Weak entity PK = owner PK + discriminator (partial key).
   - The owner PK inside the weak entity's table is also a foreign key, usually with `ON DELETE CASCADE`.
   - The identifying relationship needs no separate table.

   </blockquote>
   </details>

16. **Which one is not true statement?** *[nipu bhai mcq 368]*  
   (a) Attribute is a connection between entities  
   (b) ER diagrams represent the E-R model in a database, making them easy to convert into relations  
   (c) These diagrams serve the purpose of real-world modeling of objects which makes them intently useful.  
   (d) All of the above

   answer: a — Attribute is a connection between entities  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Attribute is a connection between entities.** This statement is false. An attribute is a property of an entity, while the connection between entities is called a *relationship*.

   An *entity* is a real-world object we store data about, such as a Student. An *attribute* describes that entity, such as Name or Roll. A *relationship* links two or more entities, such as Student *enrolls in* Course. So calling an attribute "a connection between entities" mixes up two different ideas.

   **Why the other options are not the answer:**
   - (b) is true. ER diagrams show the E-R model in picture form, and each entity set and relationship set maps easily to a table (relation).
   - (c) is true. ER diagrams model real-world objects, which is why designers find them useful.
   - (d) "All of the above" is wrong because (b) and (c) are true statements.

   **Remember for the exam:**

   | Term | Meaning | ER symbol |
   |---|---|---|
   | Entity | A real-world object | Rectangle |
   | Attribute | A property of an entity | Ellipse (oval) |
   | Relationship | Association between entities | Diamond |
   | Key attribute | Uniquely identifies an entity | Underlined oval |

   - The ER model was proposed by Peter Chen in 1976.

   </blockquote>
   </details>

17. **Which statement is true-** *[nipu bhai mcq 372]*  
   (a) In an E-R diagram an entity set is represent by a Rectangle  
   (b) In an E-R diagram an entity set is represent by a Ellipse  
   (c) In an E-R diagram an entity set is represent by a Diamond box  
   (d) In an E-R diagram an entity set is represent by a Circle

   answer: a — In an E-R diagram an entity set is represent by a Rectangle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) In an E-R diagram an entity set is represented by a Rectangle.** In Chen's ER notation, every entity set is drawn as a rectangle with its name inside.

   An *entity set* is a group of similar objects, such as all students or all employees. ER diagrams use a small set of fixed shapes so that anyone can read the design at a glance. The rectangle is reserved for entity sets.

   ![Table of ER diagram symbols: rectangle for entity, ellipse for attribute, diamond for relationship, line for links, double ellipse for multivalued attribute, double rectangle for weak entity](images/database-er-diagram-symbols.webp)
   *Figure: Basic ER diagram symbols. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) An ellipse (oval) shows an attribute, not an entity set.
   - (c) A diamond shows a relationship set.
   - (d) A circle is not a standard symbol for an entity set in Chen notation.

   **Remember for the exam:**
   - Double rectangle = weak entity set.
   - Double ellipse = multivalued attribute; dashed ellipse = derived attribute.
   - Underlined attribute = key (primary key) attribute.
   - Double diamond = identifying relationship (links a weak entity to its owner).
   - Double line = total participation.

   </blockquote>
   </details>

18. **Which of the following correctly describes a weak entity?** *[nipu bhai mcq 374]*  
   (a) An entity that has more than one key  
   (b) An entity that does not have a primary key of its own  
   (c) An entity that participates totally in all relationships  
   (d) An entity with only one attribute

   answer: b — An entity that does not have a primary key of its own  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) An entity that does not have a primary key of its own.** A weak entity cannot be identified by its own attributes alone, so it depends on another entity.

   A *weak entity* is an entity whose attributes are not enough to make each row unique. It depends on a *strong entity* (also called the *owner* or *identifying* entity). It has a *partial key* (also called a *discriminator*) that is unique only inside one owner. Its full key is: owner's primary key + partial key. Example: a Loan (strong) has many Payments (weak). Payment number 1 exists for every loan, so Payment needs the loan number to be unique.

   **Why the other options are wrong:**
   - (a) Having more than one key (several candidate keys) is normal for strong entities. It does not make an entity weak.
   - (c) A weak entity has total participation in its *identifying* relationship only, not in all relationships. Total participation alone does not define a weak entity.
   - (d) The number of attributes has nothing to do with being weak.

   **Remember for the exam:**
   - Weak entity symbol: double rectangle.
   - Identifying relationship symbol: double diamond.
   - Partial key: underlined with a dashed line.
   - A weak entity always has total participation (double line) in its identifying relationship.
   - The identifying relationship is usually one-to-many (owner to weak entity).

   </blockquote>
   </details>

19. **Total participation of an entity set in a relationship implies that:** *[nipu bhai mcq 374]*  
   (a) Every entity must participate in at least one relationship instance  
   (b) Some entities may not participate in any relationship  
   (c) Participation is optional  
   (d) Entity has multiple relationships

   answer: a — Every entity must participate in at least one relationship instance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Every entity must participate in at least one relationship instance.** Total participation means no entity in the set may be left out of the relationship.

   A *participation constraint* tells whether every entity in a set must take part in a relationship. In *total participation*, each entity must appear in at least one relationship instance. Example: if every Loan must belong to some Customer, then Loan has total participation in the Borrows relationship. It is also called *existence dependency*. In an ER diagram it is shown with a double line between the entity set and the diamond.

   **Why the other options are wrong:**
   - (b) "Some entities may not participate" describes partial participation, the opposite.
   - (c) "Participation is optional" is again partial participation.
   - (d) Participation is about whether an entity takes part in one given relationship, not how many relationships it has.

   **Remember for the exam:**

   | Participation | Meaning | Symbol |
   |---|---|---|
   | Total | Every entity must take part | Double line |
   | Partial | Some entities may not take part | Single line |

   - A weak entity always has total participation in its identifying relationship.
   - Cardinality (1:1, 1:N, M:N) and participation together are called *structural constraints*.

   </blockquote>
   </details>

20. **Which of the following is an example of a multivalued attribute?** *[nipu bhai mcq 374]*  
   (a) Age  
   (b) Date of birth  
   (c) Phone numbers  
   (d) Roll number

   answer: c — Phone numbers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Phone numbers.** One person can have several phone numbers, so this attribute can hold more than one value for the same entity.

   A *multivalued attribute* is an attribute that can have more than one value for a single entity. In an ER diagram it is drawn as a double ellipse. When we map it to tables, it gets its own separate table (for example, `Phone(StudentID, PhoneNo)`), because one cell of a relation must hold only one value (First Normal Form).

   **Why the other options are wrong:**
   - (a) Age has one value at a time. It is usually a *derived* attribute, because it can be calculated from date of birth.
   - (b) Date of birth is a single-valued, stored attribute.
   - (d) Roll number is single-valued and usually the key attribute.

   **Remember for the exam:**

   | Attribute type | Example | ER symbol |
   |---|---|---|
   | Simple | Roll | Ellipse |
   | Composite | Name (First, Last) | Ellipse with sub-ellipses |
   | Multivalued | Phone numbers, emails | Double ellipse |
   | Derived | Age (from DOB) | Dashed ellipse |
   | Key | Student ID | Underlined name |

   </blockquote>
   </details>

21. **Which of the following is correct after mapping to relational model?** *[nipu bhai mcq 374]*  
   (a) W will have its own primary key  
   (b) W will include primary key of S as foreign key  
   (c) W cannot have any key  
   (d) W does not require a table

   answer: b — W will include primary key of S as foreign key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) W will include primary key of S as foreign key.** Here W is a weak entity set and S is its strong (owner) entity set. When W becomes a table, it must carry S's primary key so that each row can be identified.

   Note: the question text does not define W and S; from the options, W is the weak entity and S is its owner.

   A weak entity has only a *partial key* (discriminator). The partial key is unique only for one owner. So, when mapping to the relational model:
   - Create a table for W with all its own attributes.
   - Add the primary key of S as a *foreign key* (a column that refers to the key of another table).
   - The primary key of W's table = primary key of S + partial key of W.

   Example: `Payment(LoanNo, PaymentNo, Date, Amount)` where `LoanNo` is a foreign key to `Loan`, and the primary key is (`LoanNo`, `PaymentNo`).

   **Why the other options are wrong:**
   - (a) W has no full primary key of its own; that is what makes it weak.
   - (c) W's table does have a key: the composite key described above.
   - (d) W does need its own table; otherwise its data would be lost.

   **Remember for the exam:**
   - The identifying relationship (double diamond) does not need a separate table; it is captured by the foreign key.
   - Foreign key usually uses `ON DELETE CASCADE`, because a weak entity cannot exist without its owner.
   - Strong entity → own table with own primary key.
   - M:N relationship → separate table with both keys.

   </blockquote>
   </details>

22. **In an ER diagram, an entity is shown by a** *[nipu bhai mcq clouditorg exam]*  
   (a) diamond  
   (b) ellipse  
   (c) triangle  
   (d) rectangle

   answer: d — rectangle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) rectangle.** In an ER diagram an entity (entity set) is drawn as a rectangle with its name inside.

   An *entity* is a real-world thing about which we store data, such as Student, Book or Employee. ER diagrams use fixed shapes so the design is easy to read. The rectangle always means an entity set.

   **Why the other options are wrong:**
   - (a) A diamond shows a relationship.
   - (b) An ellipse shows an attribute.
   - (c) A triangle is used in the extended ER model to show specialization/generalization (the "IS-A" link), not an entity.

   **Remember for the exam:**
   - Rectangle = entity; double rectangle = weak entity.
   - Ellipse = attribute; double ellipse = multivalued; dashed ellipse = derived.
   - Diamond = relationship; double diamond = identifying relationship.
   - Line = link between parts; double line = total participation.

   </blockquote>
   </details>

23. **In an ER diagram, a relationship is shown by a** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) rectangle  
   (b) ellipse  
   (c) diamond  
   (d) circle

   answer: c — diamond  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) diamond.** A relationship set is drawn as a diamond, with lines joining it to the entity sets it connects.

   A *relationship* is an association between two or more entities, for example Student *enrolls in* Course. The diamond holds the relationship name, and its lines go to the rectangles (entity sets) on both sides. A relationship can also have its own attributes, such as the Grade a student gets in a course.

   **Why the other options are wrong:**
   - (a) A rectangle shows an entity set.
   - (b) An ellipse shows an attribute.
   - (d) A circle is not a standard Chen ER symbol for a relationship.

   **Remember for the exam:**
   - Double diamond = identifying relationship of a weak entity.
   - The number of entity sets in a relationship is its *degree*: unary (1), binary (2), ternary (3).
   - Cardinality ratios: 1:1, 1:N, N:1, M:N; written near the lines.
   - Role names are written on the lines that connect the diamond to the rectangles.

   </blockquote>
   </details>

24. **One-to-many relationship means** *[nipu bhai mcq clouditorg exam]*  
   (a) One class may have many teachers  
   (b) One teacher can have many classes  
   (c) Many classes may have many teachers  
   (d) Many teachers may have many classes

   answer: b — One teacher can have many classes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) One teacher can have many classes.** In a one-to-many relationship, one entity on one side is linked to many entities on the other side, while each of those is linked back to only one.

   *Cardinality* (mapping cardinality) tells how many entities of one set can be linked to one entity of another set. In a *one-to-many (1:N)* relationship, one teacher can teach many classes, but each class is taught by only one teacher. The clue is the word "one" followed by "many".

   Note: option (a), "One class may have many teachers", is also a 1:N pattern seen from the class side. The book expects (b), which is the usual textbook example and states the "one → many" order directly.

   **Why the other options are not the answer:**
   - (a) It reverses the usual example and does not say each teacher has only one class, so it is a weaker fit.
   - (c) and (d) "Many ... many" describe a many-to-many (M:N) relationship.

   **Remember for the exam:**

   | Cardinality | Example |
   |---|---|
   | 1:1 | One person – one passport |
   | 1:N | One department – many employees |
   | N:1 | Many students – one adviser |
   | M:N | Many students – many courses |

   - In mapping, a 1:N relationship is stored by putting the "one" side's key as a foreign key in the "many" side's table.
   - An M:N relationship needs its own separate table.

   </blockquote>
   </details>

25. **Grouping lower entities into one higher-level entity is** *[nipu bhai mcq clouditorg exam]*  
   (a) Specialization  
   (b) Generalization  
   (c) Aggregation  
   (d) None of the above

   answer: b — Generalization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Generalization.** Generalization combines several lower-level entity sets that share common features into one higher-level entity set. It is a *bottom-up* process.

   Example: Faculty and Student both have a name and an address. We pull these shared attributes up into a new, more general entity called Person. Faculty and Student then become sub-classes of Person, linked by an "IS-A" relationship (Student IS-A Person). This makes the schema smaller and removes repeated attributes.

   ![ER diagram where FACULTY and STUDENT are generalized into PERSON through an IS-A triangle](images/database-er-generalization-is-a-triangle.webp)
   *Figure: Generalization of Faculty and Student into Person. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Specialization is the reverse: it splits one higher-level entity into lower-level sub-groups (top-down).
   - (c) Aggregation treats a relationship set as an entity so that it can take part in another relationship.
   - (d) Wrong, because generalization fits exactly.

   **Remember for the exam:**

   | Concept | Direction | Key idea |
   |---|---|---|
   | Generalization | Bottom-up | Many sub-classes → one super-class |
   | Specialization | Top-down | One super-class → many sub-classes |
   | Aggregation | — | Relationship treated as an entity |

   - Generalization and specialization are both shown with a triangle labelled IS-A.
   - Sub-classes *inherit* the attributes of the super-class.
   - These belong to the Enhanced (Extended) ER model, EER.

   </blockquote>
   </details>

26. **We indicate roles in E-R diagrams by labeling the lines that connect ______ to ______** *[nipu bhai mcq 744]*  
   (a) Diamond ,diamond  
   (b) Rectangle, diamond  
   (c) Rectangle, rectangle  
   (d) Diamond, rectangle

   answer: d — Diamond, rectangle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Diamond, rectangle.** Role names are written on the lines that join a relationship's diamond to an entity set's rectangle.

   A *role* is the function an entity plays in a relationship. Roles matter most in a *recursive* relationship, where the same entity set appears twice. Example: in the relationship Works_For, an Employee can be a "manager" or a "worker". Both lines go from the Works_For diamond to the same Employee rectangle, so we label one line "manager" and the other "worker" to show who is who. Without these labels, the diagram would be unclear.

   **Why the other options are wrong:**
   - (a) Two diamonds are never joined directly; relationships connect to entity sets, not to other relationships.
   - (b) The order matters only in wording; the textbook phrase is "lines that connect diamonds to rectangles", which matches (d).
   - (c) Two rectangles are not joined directly in Chen notation; a diamond always sits between them.

   **Remember for the exam:**
   - Recursive (unary) relationship: an entity set related to itself, e.g. Employee manages Employee.
   - Roles are usually implicit and only need to be written when they are not obvious.
   - Lines also link attributes (ellipses) to entity sets (rectangles).
   - Double line between rectangle and diamond = total participation.

   </blockquote>
   </details>

27. **E-R model uses this symbol to represent a weak entity set?** *[nipu bhai mcq 739]*  
   (a) Dotted rectangle.  
   (b) Diamond  
   (c) Doubly outlined rectangle  
   (d) None of these

   answer: c — Doubly outlined rectangle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Doubly outlined rectangle.** A weak entity set is drawn as a rectangle with a double border.

   A *weak entity set* cannot be uniquely identified by its own attributes. It depends on a strong (owner) entity set. The double outline warns the reader that this entity needs its owner's key to be identified. Its *identifying relationship* is drawn as a double diamond, and its *partial key* is underlined with a dashed line.

   ![ER diagram: Payment is a weak entity drawn as a double rectangle, linked to Officer by the double-diamond identifying relationship Loan Payment; Payment number is a partial key with a dashed underline](images/database-weak-entity-partial-key-loan-payment.webp)
   *Figure: A weak entity (Payment) with its identifying relationship. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A dotted (dashed) shape is used for a *derived attribute* (dashed ellipse), not for a weak entity.
   - (b) A diamond shows a relationship set.
   - (d) Wrong, because the double rectangle is the standard symbol.

   **Remember for the exam:**
   - Weak entity = double rectangle; identifying relationship = double diamond.
   - Partial key (discriminator) = dashed underline.
   - Weak entity's primary key = owner's primary key + partial key.
   - A weak entity always has total participation (double line) in the identifying relationship.

   </blockquote>
   </details>

28. **An entity set that does not have sufficient attributes to form a primary key is a** *[nipu bhai mcq 738]*  
   (a) strong entity set.  
   (b) weak entity set.  
   (c) simple entity set.  
   (d) primary entity set

   answer: b — weak entity set.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) weak entity set.** An entity set that does not have enough attributes to form a primary key is called a weak entity set.

   A *primary key* is a set of attributes that uniquely identifies every row. A weak entity set has only a *partial key* (discriminator), which is unique only within one owner. So it must borrow the primary key of its *owner* (strong) entity set. Example: Dependent (weak) of an Employee (strong). Two employees can both have a child named "Rafi", so the name alone is not unique; we need EmployeeID + DependentName.

   **Why the other options are wrong:**
   - (a) A strong entity set has its own primary key, the opposite of what is asked.
   - (c) "Simple entity set" is not a standard ER term (we say *simple attribute*, not simple entity).
   - (d) "Primary entity set" is not a standard ER term either.

   **Remember for the exam:**

   | | Strong entity | Weak entity |
   |---|---|---|
   | Own primary key | Yes | No (partial key only) |
   | Symbol | Single rectangle | Double rectangle |
   | Relationship to owner | Normal diamond | Double diamond |
   | Participation | Total or partial | Always total in identifying relationship |

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1, 2 and 3.** Locking solves the lost update, uncommitted dependency and inconsistent data problems, but it does not solve deadlock; in fact, locking can *cause* deadlock.

   A *lock* is a flag a transaction puts on a data item so that other transactions cannot use it in a conflicting way at the same time. By forcing transactions to wait for each other, locking prevents the classic concurrency problems:
   - **Lost update:** two transactions update the same item and one change is overwritten. A write lock stops the second one from reading the old value too early.
   - **Uncommitted dependency (dirty read):** a transaction reads a value written by another transaction that later rolls back. Holding the lock until commit prevents this.
   - **Inconsistent analysis (inconsistent data):** a summary reads some values before and some after another transaction's update. Locks keep the values stable while they are being read.

   But when two transactions each hold a lock the other one needs, both wait forever. That is a *deadlock*, and it comes from locking itself.

   **Why the other options are wrong:**
   - (a) and (b) include deadlock (4), which locking does not solve.
   - (d) Deadlock cannot be solved just by locking; it needs detection (wait-for graph) or prevention (wait-die, wound-wait).

   **Remember for the exam:**
   - Two lock types: shared (S, read) and exclusive (X, write).
   - Two-phase locking (2PL) guarantees conflict serializability but not deadlock freedom.
   - Deadlock handling: prevention, avoidance, detection + recovery (roll back a victim).
   - Timestamp ordering avoids deadlock because no transaction waits.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of 1, 2, 3 and 4.** All four are classic problems that can happen when transactions run at the same time without proper concurrency control.

   *Concurrency control* is the part of a DBMS that keeps data correct when many transactions run together. If it is missing or weak, these problems appear:
   - **Lost update:** two transactions write the same item; one write overwrites the other, so one change is lost.
   - **Dirty read (temporary update):** a transaction reads a value written by another transaction that later fails and rolls back.
   - **Unrepeatable read:** a transaction reads the same item twice and gets different values, because another transaction changed it in between.
   - **Phantom problem:** a transaction runs the same query twice and sees new or missing rows, because another transaction inserted or deleted rows.

   **Why the other options are wrong:**
   - (a), (b) and (c) each leave out at least one real problem from the list.

   **Remember for the exam:**

   | SQL isolation level | Dirty read | Unrepeatable read | Phantom |
   |---|---|---|---|
   | Read Uncommitted | Possible | Possible | Possible |
   | Read Committed | Prevented | Possible | Possible |
   | Repeatable Read | Prevented | Prevented | Possible |
   | Serializable | Prevented | Prevented | Prevented |

   - Another listed problem is the *incorrect summary* (inconsistent analysis) problem.
   - Dirty read is also called the *uncommitted dependency* or WR conflict problem.

   </blockquote>
   </details>

3. **Assume transaction A holds a shared lock R transaction B also requests for a shared lock R, it will** *[nipu bhai mcq 362]*  
   (a) Result in a deadlock situation  
   (b) Immediately be granted  
   (c) Immediately be rejected  
   (d) Be granted as soon as it is released by A

   answer: b — Immediately be granted  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Immediately be granted.** Shared locks are compatible with each other, so B gets its shared lock on R at once.

   A *shared lock (S-lock)* is a read lock. Reading does not change data, so many transactions can read the same item at the same time safely. An *exclusive lock (X-lock)* is a write lock; only one transaction can hold it, and nobody else can hold any lock on that item meanwhile. The DBMS uses a *lock compatibility matrix* to decide:

   | Held \ Requested | S | X |
   |---|---|---|
   | **S** | Granted | Wait |
   | **X** | Wait | Wait |

   A holds S on R, and B requests S on R. The matrix says S + S is compatible, so the request is granted right away.

   **Why the other options are wrong:**
   - (a) Deadlock needs a cycle of waiting transactions. Nobody is waiting here.
   - (c) There is no conflict, so there is no reason to reject.
   - (d) B does not need to wait for A to release the lock; that would happen only if B asked for an X-lock.

   **Remember for the exam:**
   - Only S–S is compatible; every pair involving X conflicts.
   - Upgrade (S → X) is allowed only in the growing phase of 2PL; downgrade (X → S) only in the shrinking phase.
   - A transaction waiting for X while others keep getting S can *starve*.

   </blockquote>
   </details>

4. **Which of the following steps must be taken while choosing a victim?** *[nipu bhai mcq 370]*  
   (a) Avoiding starvation  
   (b) Number of transactions involved in rollback  
   (c) Data items used by the transaction  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** When a deadlock is found, the DBMS rolls back one transaction (the *victim*), and all three listed points must be considered when choosing it.

   A *deadlock* is a cycle of transactions, each waiting for a lock held by the next. To break it, the system aborts one of them. The goal is to pick the victim with the *minimum cost*:
   - **Avoiding starvation:** if cost alone decides, the same transaction may be chosen again and again and never finish. So the number of times it was already rolled back should be counted in the cost.
   - **Number of transactions involved in rollback:** rolling back one transaction may force others that read its data to roll back too (cascading rollback). Fewer is better.
   - **Data items used by the transaction:** a transaction that has used many data items has done more work, so rolling it back wastes more.

   **Why the other options are not enough alone:**
   - (a), (b) and (c) are each one factor; a good victim choice uses all of them.

   **Remember for the exam:**
   - Deadlock recovery steps: select a victim → roll back (total or partial) → avoid starvation.
   - *Total rollback*: abort and restart the whole transaction. *Partial rollback*: undo only as far as needed to break the deadlock.
   - Detection tool: wait-for graph (a cycle means deadlock).
   - Prevention schemes: wait-die (non-preemptive) and wound-wait (preemptive).

   </blockquote>
   </details>

5. **The deadlock state can be changed back to stable state by using ________ statement.** *[nipu bhai mcq 370]*  
   (a) Commit  
   (b) Rollback  
   (c) Savepoint  
   (d) Deadlock

   answer: b — Rollback  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Rollback.** A deadlock is broken by rolling back one of the waiting transactions, which releases its locks and returns the system to a stable state.

   In a *deadlock*, transactions wait for each other in a cycle, so none can go forward. ROLLBACK undoes all changes of a transaction and frees every lock it holds. Once the victim's locks are released, the other transactions can continue. The rolled-back transaction can be restarted later.

   **Why the other options are wrong:**
   - (a) COMMIT saves a transaction's work permanently. A deadlocked transaction cannot finish its work, so it cannot commit.
   - (c) SAVEPOINT only marks a point inside a transaction for a later partial rollback; by itself it releases nothing.
   - (d) "Deadlock" is not an SQL statement.

   **Remember for the exam:**
   - TCL (Transaction Control Language) commands: `COMMIT`, `ROLLBACK`, `SAVEPOINT`.
   - `ROLLBACK TO savepoint_name` undoes work only back to that savepoint (partial rollback).
   - After a ROLLBACK, the database is back in the consistent state it had before the transaction (Atomicity in ACID).

   </blockquote>
   </details>

6. **The deadlock in a set of a transaction can be determined by** *[nipu bhai mcq 370]*  
   (a) Read-only graph  
   (b) Wait graph  
   (c) Wait-for graph  
   (d) All of the mentioned

   answer: c — Wait-for graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Wait-for graph.** A DBMS detects deadlock by building a wait-for graph and checking it for a cycle.

   A *wait-for graph* has one node for each active transaction. An edge Ti → Tj means Ti is waiting for a lock that Tj holds. If the graph contains a *cycle* (a closed loop), the transactions in that loop are waiting for each other forever, which is a deadlock. The system checks the graph from time to time, or when a transaction waits too long.

   ![Wait-for graph with two transactions T1 and T2: T1 waits for lock R1 held by T2, and T2 waits for lock R2 held by T1, forming a cycle](images/database-wait-for-graph-deadlock-cycle.png)
   *Figure: A cycle T1 → T2 → T1 in the wait-for graph means deadlock. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) "Read-only graph" is not a deadlock tool.
   - (b) "Wait graph" is not the standard name.
   - (d) Wrong, because only the wait-for graph is correct.

   **Remember for the exam:**
   - Cycle in wait-for graph ⇔ deadlock.
   - *Precedence (serialization) graph* is different: it tests conflict serializability, not deadlock.
   - After detection, the DBMS picks a victim and rolls it back.
   - In operating systems the similar tool is the *resource allocation graph*.

   </blockquote>
   </details>

7. **During the execution of a transaction, a deadlock occurs. What is a typical solution to resolve this issue?** *[nipu bhai mcq 370]*  
   (a) Increasing the transaction timeout period  
   (b) Rolling back one of the transactions involved in the deadlock  
   (c) Eliminating all indexes on the tables involved  
   (d) Splitting the transaction into smaller transactions

   answer: b — Rolling back one of the transactions involved in the deadlock  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Rolling back one of the transactions involved in the deadlock.** The DBMS breaks the waiting cycle by choosing a victim and rolling it back.

   A *deadlock* happens when two or more transactions wait for locks held by each other, so none of them can continue. The DBMS detects this (usually with a wait-for graph). It then aborts one transaction, called the *victim*, and rolls back its changes. This releases its locks, so the others can finish. The victim is usually restarted later. Real systems such as SQL Server and MySQL InnoDB do exactly this and report a "deadlock victim" error.

   **Why the other options are wrong:**
   - (a) A longer timeout only makes the transactions wait longer; the cycle stays.
   - (c) Dropping indexes has nothing to do with lock cycles and would only hurt performance.
   - (d) Smaller transactions can lower the chance of future deadlocks, but they do not resolve a deadlock that is already happening.

   **Remember for the exam:**
   - Deadlock handling methods: prevention, avoidance, detection and recovery.
   - Prevention schemes using timestamps: *wait-die* (older waits, younger dies) and *wound-wait* (older wounds younger, younger waits).
   - Victim selection = minimum cost; count earlier rollbacks to avoid starvation.

   </blockquote>
   </details>

8. **Selecting the victim to be rollbacked to the previous state is determined by the minimum cost. The factors determining cost of rollback is** *[nipu bhai mcq 371]*  
   (a) How long the transaction has computed, and how much longer the transaction will compute before it completes its designated task  
   (b) How many data items the transaction has used  
   (c) How many more data items the transaction needs for it to complete  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** The cost of rolling back a victim depends on all three listed factors.

   When a deadlock is detected, the DBMS must roll back some transaction. It should pick the one whose rollback costs the least. Standard textbooks (Silberschatz, *Database System Concepts*) list these cost factors:
   - **Work done and work left:** how long the transaction has run, and how much longer it needs. Rolling back a nearly finished transaction wastes a lot.
   - **Data items used:** how many items it has already locked and used.
   - **Data items still needed:** how many more items it must lock to finish. A transaction that still needs many items is likely to get stuck again.
   - **Number of transactions affected:** how many other transactions would also have to roll back.

   **Why the other options are not enough alone:**
   - (a), (b) and (c) are each only one of the cost factors.

   **Remember for the exam:**
   - Recovery steps: selection of a victim → rollback → handling starvation.
   - *Total rollback*: abort and restart from the beginning. *Partial rollback*: undo just enough to break the deadlock (needs extra bookkeeping).
   - Starvation fix: include the number of times a transaction was already rolled back in its cost.

   </blockquote>
   </details>

9. **Challenges of Lock-Based Protocols** *[nipu bhai mcq 371]*  
   (a) Deadlock  
   (b) Starvation  
   (c) a & b  
   (d) none

   answer: c — a & b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) a & b.** Lock-based protocols can suffer from both deadlock and starvation.

   A *lock-based protocol* makes transactions take locks before reading or writing data. Waiting for locks creates two classic problems:
   - **Deadlock:** two or more transactions each hold a lock the other needs, so all of them wait forever. Example: T1 holds A and waits for B, while T2 holds B and waits for A.
   - **Starvation:** one transaction waits for a very long (unbounded) time even though others keep making progress. Example: T1 wants an exclusive lock on X, but other transactions keep getting shared locks on X, so T1 is always pushed back.

   **Why the other options are wrong:**
   - (a) and (b) are each only half of the answer.
   - (d) "none" is wrong because both problems are real.

   **Remember for the exam:**
   - Basic 2PL: conflict serializable, but deadlock and cascading rollback are possible.
   - Strict 2PL: holds X-locks until commit → no cascading rollback.
   - Rigorous 2PL: holds all locks until commit.
   - Conservative (static) 2PL: takes all locks before starting → deadlock-free.
   - Starvation fixes: first-come-first-served lock queue, raise priority with age, wait-die/wound-wait.

   </blockquote>
   </details>

10. **In lock-based protocols for databases, there are generally ___ primary types of locks.** *[nipu bhai mcq 371]*  
   (a) 8  
   (b) 6  
   (c) 3  
   (d) 2

   answer: d — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2.** Lock-based protocols use two basic lock types: shared (S) and exclusive (X).

   - **Shared lock (S-lock, read lock):** lets a transaction read an item. Many transactions can hold S-locks on the same item at the same time, because reading does not change data.
   - **Exclusive lock (X-lock, write lock):** lets a transaction read and write an item. While one transaction holds it, no other transaction can hold any lock on that item.

   Only S with S is compatible; any pair involving X must wait.

   **Why the other options are wrong:**
   - (a) 8, (b) 6 and (c) 3 do not match the standard model. Extra modes such as intention locks (IS, IX, SIX) exist in multiple-granularity locking, but the two *primary* lock types are S and X.

   **Remember for the exam:**
   - Commands: `lock-S(Q)`, `lock-X(Q)`, `unlock(Q)`.
   - Upgrade S → X happens in the growing phase; downgrade X → S in the shrinking phase.
   - Simplistic lock protocol: lock before each operation, unlock right after.
   - Multiple granularity locking adds IS, IX and SIX modes (5 modes in total with S and X).

   </blockquote>
   </details>

11. **If Locking as well as Unlocking can be performed in 2 phases, a transaction is considered to follow the Two-Phase Locking protocol. The two phases are known as** *[nipu bhai mcq 371]*  
   (a) growing phases  
   (b) shrinking phases  
   (c) a & b  
   (d) none of above

   answer: c — a & b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) a & b.** The two phases of Two-Phase Locking (2PL) are the growing phase and the shrinking phase.

   *Two-Phase Locking* is a rule about the order of lock and unlock actions inside each transaction:
   - **Growing phase:** the transaction may acquire new locks, but may not release any.
   - **Shrinking phase:** the transaction may release locks, but may not acquire any new one.

   The moment the transaction gets its last lock is called the *lock point*. After that point it only releases. Following this rule guarantees that the schedule is *conflict serializable* (equivalent to some serial order).

   ![Two-phase locking timeline: locks are acquired during the growing phase up to the lock point, then released during the shrinking phase](images/database-two-phase-locking-growing-shrinking.webp)
   *Figure: Growing phase, lock point and shrinking phase in 2PL. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) and (b) each name only one of the two phases.
   - (d) Wrong, because both named phases are correct.

   **Remember for the exam:**
   - Transactions are serialized in the order of their lock points.
   - Basic 2PL does not prevent deadlock or cascading rollback.
   - Strict 2PL: hold X-locks until commit (no cascading rollback, recoverable).
   - Rigorous 2PL: hold all locks until commit.
   - Conservative 2PL: get every lock before starting (deadlock-free).

   </blockquote>
   </details>

12. **The causes of starvation :** *[nipu bhai mcq 372]*  
   (a) When the locked item waiting scheme is not correctly controlled.  
   (b) When a resource leak occurs.  
   (c) The same transaction is repeatedly chosen as a victim.  
   (d) above all

   answer: d — above all  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) above all.** All three listed points are standard causes of starvation in a DBMS.

   *Starvation* happens when a transaction waits for a lock (or a resource) for an unbounded time while other transactions keep making progress. It is different from deadlock: in deadlock nobody moves, but in starvation others move and one transaction is left behind. The common causes are:
   - **Poorly controlled waiting scheme for locked items:** for example, readers keep getting shared locks, so a writer waiting for an exclusive lock never gets a turn.
   - **Resource leak:** resources are lost or never released because of errors, so some transactions never get them.
   - **Same victim chosen again and again:** during deadlock recovery, if cost alone decides, the same transaction may be rolled back every time and never finish.

   **Why the other options are not enough alone:**
   - (a), (b) and (c) are each just one of the causes.

   **Remember for the exam:**
   - Fixes: first-come-first-served lock queue; raise priority as waiting time grows (aging); count earlier rollbacks in victim cost.
   - Wait-die and wound-wait avoid starvation because a restarted transaction keeps its original timestamp and eventually becomes the oldest.
   - Other causes: unfair priorities, too much demand for limited resources.

   </blockquote>
   </details>

13. **Which of the following schedules is conflict serializable?** *[nipu bhai mcq 374]*  
   (a) T1 → T2 → T3  
   (b) T2 → T1 → T3  
   (c) T1 → T3 → T2  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Each option describes a *serial* order of the three transactions, and every serial schedule is conflict serializable.

   Note: the question does not show the actual schedule. The book's solution assumes T1: R(A), W(A); T2: R(A), W(A); T3: R(B), W(B).

   Two operations *conflict* when all three are true: they belong to different transactions, they use the same data item, and at least one of them is a write. A schedule is *conflict serializable* if we can swap non-conflicting neighbouring operations and turn it into a serial schedule. In a serial schedule, one transaction finishes completely before the next starts, so it is already serial and trivially conflict serializable.

   In the assumed example, T3 uses only B, so it conflicts with nobody and can be placed anywhere. T1 and T2 both use A, but running them one after the other in either order is valid. So T1→T2→T3, T2→T1→T3 and T1→T3→T2 are all fine.

   **Why the single options are not the full answer:**
   - (a), (b) and (c) are each correct, so choosing just one would leave out the others.

   **Remember for the exam:**
   - Test for conflict serializability: draw a *precedence graph* (edge Ti → Tj when an operation of Ti conflicts with a later operation of Tj). No cycle ⇔ conflict serializable.
   - A topological sort of that graph gives the equivalent serial order.
   - Every conflict serializable schedule is view serializable, but not the other way round.
   - Conflict pairs: R-W, W-R, W-W on the same item; R-R never conflicts.

   </blockquote>
   </details>

14. **Consider the following two statements about database transaction schedules:** *[nipu bhai mcq 375]*  
   I. Strict two-phase locking protocol generates conflict serializable schedules that are also recoverable.
   II. Timestamp-ordering concurrency control protocol with Thomas write rule can generate view serializable schedules that are not conflict serializable.
   Which of the above statements is/are TRUE?

   (a) Both I and II  
   (b) Neither I nor II  
   (c) II only  
   (d) I only

   answer: a — Both I and II  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Both I and II.** Both statements are true; this is a GATE CSE 2019 question whose official answer is "both".

   **Statement I is true.** *Strict 2PL* is two-phase locking where a transaction keeps all its exclusive (write) locks until it commits or aborts. Because it is still 2PL, every schedule is *conflict serializable*. Because no other transaction can read uncommitted data, there are no dirty reads, so schedules are *recoverable* and even *cascadeless* (no cascading rollback).

   **Statement II is true.** In *timestamp ordering*, each transaction gets a timestamp, and conflicting operations must follow timestamp order. The *Thomas write rule* says: if T tries to write X but a younger transaction has already written X, simply ignore T's outdated write instead of aborting T. Such "blind write" schedules can be *view serializable* without being *conflict serializable*. Example (T1 older than T2): T1: R(A); T2: W(A); T1: W(A). This schedule is not conflict serializable, because the conflicts go T1 → T2 and T2 → T1. The Thomas write rule ignores T1's outdated write, and the result is view equivalent to the serial order T1 → T2.

   **Why the other options are wrong:**
   - (b) Neither: wrong, both are true.
   - (c) and (d) each reject one true statement.

   **Remember for the exam:**

   | Protocol | Conflict serializable | Deadlock-free | Cascadeless |
   |---|---|---|---|
   | Basic 2PL | Yes | No | No |
   | Strict 2PL | Yes | No | Yes |
   | Conservative 2PL | Yes | Yes | No |
   | Basic timestamp ordering | Yes | Yes | No |
   | Timestamp + Thomas write rule | View serializable only | Yes | No |
   | Tree protocol | Yes | Yes | No |

   </blockquote>
   </details>

15. **In a database management system that utilizes the Graph-Based Tree Protocol for concurrency control, a transaction T1 has successfully locked data items at nodes A and B, where A is the parent of B. If T1 now released its lock on A, which of the following actions can T1 legally perform next?** *[nipu bhai mcq 375]*  
   (a) T1 can re-lock node $A$ at any time if it needs to update it again  
   (b) T1 can lock a child node C of B, provided it still holds the lock on B  
   (c) T1 cannot acquire any new locks because it has entered its shrinking phase  
   (d) T1 can lock the root node of the tree to initiate a new traversal path

   answer: b — T1 can lock a child node C of B, provided it still holds the lock on B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) T1 can lock a child node C of B, provided it still holds the lock on B.** In the tree protocol, a transaction may lock a node only if it currently holds the lock on that node's parent.

   The *graph-based (tree) protocol* arranges data items as a tree and uses only exclusive locks. Its rules are:
   - The first lock of a transaction can be on any node.
   - After that, a node can be locked only if the transaction holds the lock on its parent.
   - A node can be unlocked at any time.
   - A node that the transaction has locked and unlocked cannot be locked again by it.

   T1 holds B, so it may lock C (a child of B). Releasing A does not matter here, because C's parent is B, not A.

   ![A tree of data items: A is the root with children B and C; B has children D, E and F; D has G and H; E has I; H has J](images/database-tree-protocol-database-graph.png)
   *Figure: Data items arranged as a tree for the tree protocol. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Once T1 unlocks A, it can never relock A.
   - (c) The tree protocol is not two-phase; a transaction may still take new locks after releasing some.
   - (d) The root (A here) has no parent that T1 holds, and T1 already used A; only the first lock may be on an arbitrary node.

   **Remember for the exam:**
   - Tree protocol guarantees conflict serializability and freedom from deadlock.
   - It does not guarantee recoverability or cascadelessness.
   - Advantage: locks can be released early, so more concurrency, shorter waits.
   - Drawback: may lock extra nodes it does not need; needs the tree structure known in advance.

   </blockquote>
   </details>

16. **Which of the following concurrency control protocols ensure both conflict serializability and freedom from deadlock?** *[nipu bhai mcq 375], [nipu bhai mcq 584]*  
   I. 2-phase locking
   II. Time-stamp ordering

   (a) I only  
   (b) II only  
   (c) Both I and II  
   (d) Neither I nor II

   answer: b — II only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) II only.** Timestamp ordering gives both conflict serializability and deadlock freedom; two-phase locking gives serializability but can still deadlock. This is GATE CSE 2010, answer (B).

   **2-phase locking (2PL):** a transaction first acquires locks (growing phase) and then releases them (shrinking phase). This guarantees *conflict serializability*. But transactions wait for each other's locks, so a cycle of waiting (deadlock) can form. Example: T1 locks A and wants B, T2 locks B and wants A.

   **Timestamp ordering (TO):** each transaction gets a unique timestamp when it starts. Conflicting operations must happen in timestamp order; if an operation comes "too late", the transaction is rolled back and restarted with a new timestamp. Conflict edges always go from older to younger, so the precedence graph has no cycle → conflict serializable. And since no transaction ever *waits* for a lock, a deadlock cannot form.

   **Why the other options are wrong:**
   - (a) and (c) include 2PL, which is not deadlock-free.
   - (d) Wrong, because timestamp ordering satisfies both conditions.

   **Remember for the exam:**
   - Basic TO can cause starvation (a transaction keeps getting restarted) and is not cascadeless.
   - Conservative 2PL (all locks taken up front) is deadlock-free.
   - Tree protocol is also both conflict serializable and deadlock-free.
   - Thomas write rule (TO variant) gives view serializability.

   </blockquote>
   </details>

17. **Which of the following properties is ALWAYS guaranteed by any schedule that strictly follows the Two-Phase Locking (2PL) protocol?** *[nipu bhai mcq 375]*  
   (a) Freedom from Deadlocks  
   (b) Freedom from Cascading Rollbacks  
   (c) View Serializability but not Conflict Serializablity  
   (d) Conflict Serializability

   answer: d — Conflict Serializability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Conflict Serializability.** Every schedule that follows the two-phase locking rule is guaranteed to be conflict serializable.

   In *2PL*, each transaction has a *growing phase* (only acquire locks) and a *shrinking phase* (only release locks). The point where it holds all its locks is called the *lock point*. If we order transactions by their lock points, every conflict between them goes in that same order. So the *precedence graph* (a graph of who must come before whom) can never have a cycle, and the schedule is equivalent to a serial schedule: it is *conflict serializable*. Conflict serializability also implies view serializability.

   **Why the other options are wrong:**
   - (a) 2PL does not prevent deadlock; two transactions can each hold a lock the other needs.
   - (b) Basic 2PL allows a transaction to read data written by another uncommitted transaction (after that one starts releasing locks), so cascading rollbacks are possible. Strict 2PL is needed to prevent them.
   - (c) 2PL gives conflict serializability, which is stronger than (and includes) view serializability, so "view but not conflict" is false.

   **Remember for the exam:**

   | 2PL variant | Extra rule | Deadlock-free? | Cascadeless? |
   |---|---|---|---|
   | Basic 2PL | Two phases only | No | No |
   | Strict 2PL | Keep X-locks till commit | No | Yes |
   | Rigorous 2PL | Keep all locks till commit | No | Yes |
   | Conservative 2PL | Get all locks before start | Yes | No (not by itself) |

   </blockquote>
   </details>

18. **Consider the Strict Two-Phase Locking (Strict 2PL) protocol. Which of the following statements is TRUE?** *[nipu bhai mcq 375]*  
   (a) It ensures serializability but may cause deadlocks  
   (b) It ensures serializability and prevents deadlocks  
   (c) It prevents deadlocks but does not ensure serializability  
   (d) It neither ensures serializability nor prevents deadlocks

   answer: a — It ensures serializability but may cause deadlocks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) It ensures serializability but may cause deadlocks.** Strict 2PL is still a two-phase locking protocol, so it gives serializable schedules, but it does nothing to stop two transactions from waiting for each other forever.

   **Two-Phase Locking (2PL)** splits every transaction into two phases. In the *growing phase* it only takes locks. In the *shrinking phase* it only releases locks. Because of this rule, every 2PL schedule is *conflict serializable* (its result equals some serial order). **Strict 2PL** adds one more rule: all *exclusive (write) locks* are held until the transaction commits or aborts. This stops other transactions from reading uncommitted data, so the schedule is also *recoverable* and *cascadeless* (one abort never forces others to abort). But locks are still requested one by one while the transaction runs. So T1 can hold A and wait for B while T2 holds B and waits for A — a **deadlock**.

   **Why the other options are wrong:**
   - (b) Strict 2PL does not prevent deadlocks; only Conservative 2PL does.
   - (c) It does ensure serializability; that is the whole point of 2PL.
   - (d) It ensures serializability, so "neither" is false.

   **Remember for the exam:**

   | 2PL variant | Extra rule | Serializable? | Cascadeless? | Deadlock-free? |
   |---|---|---|---|---|
   | Basic 2PL | growing then shrinking | Yes | No | No |
   | Strict 2PL | hold X-locks till commit/abort | Yes | Yes | No |
   | Rigorous 2PL | hold all locks (S and X) till commit | Yes | Yes | No |
   | Conservative (Static) 2PL | take all locks before starting | Yes | Not guaranteed | Yes |

   - The point where a transaction gets its last lock is called the **lock point**; the serial order follows the lock points.

   </blockquote>
   </details>

19. **In a database management system using Multiple Granularity Locking (MGL), the data    items are organized in a tree hierarchy. If a transaction intends to explicitly lock a node at a lower level of the hierarchy in an Exclusive (X) mode, what lock must it first implicitly or explicitly obtain on all the ancestor nodes of that target node?** *[nipu bhai mcq 375]*  
   (a) Shared (S) lock  
   (b) Intent Shared (IS) lock  
   (c) Intent Exclusive (IX) lock  
   (d) No lock is required on ancestor nodes

   answer: c — Intent Exclusive (IX) lock  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Intent Exclusive (IX) lock.** Before a transaction locks a lower node in X mode, every ancestor of that node must be locked in IX (or SIX) mode.

   **Multiple Granularity Locking (MGL)** lets a transaction lock data at different sizes: the whole database, an area, a file, or a single record. These levels form a tree. Locking a node implicitly locks everything below it. So, before locking a small item, the system must warn others at the higher levels. It does this with **intention locks**:
   - **IS (Intention Shared)** — "I will put S locks somewhere below."
   - **IX (Intention Exclusive)** — "I will put X (or S) locks somewhere below."
   - **SIX (Shared + Intention Exclusive)** — "I read this whole subtree, and I will write some items below."

   Locks are taken from the root downward. To lock a node in X, IX or SIX, its parent must already hold IX or SIX. That is why IX is needed on all ancestors.

   ![Multiple granularity tree: DB at the root, areas A1 and A2, files Fa and Fb, and records at the leaves](images/database-multiple-granularity-tree.png)
   *Figure: Granularity hierarchy (database, area, file, record). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) An S lock on an ancestor would lock the whole subtree for reading and block the write below.
   - (b) IS only announces reads below; it is not enough for an X lock.
   - (d) Without locks on ancestors, another transaction could lock the whole file and conflict silently.

   **Remember for the exam:**

   | To lock a node in | Parent must hold |
   |---|---|
   | S or IS | IS or IX |
   | X, IX or SIX | IX or SIX |

   - Locks are acquired **top-down** (root first) and released **bottom-up**.
   - IS is compatible with everything except X; X is compatible with nothing.

   </blockquote>
   </details>

20. **What is a serial schedule in DBMS?** *[nipu bhai mcq 377]*  
   (a) Transactions are interleaved  
   (b) Transactions are executed in parallel  
   (c) Transactions are executed one after another  
   (d) Transactions skip certain operations

   answer: c — Transactions are executed one after another  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Transactions are executed one after another.** In a serial schedule, one transaction runs from start to finish before the next one begins.

   A **schedule** is the order in which the operations of several transactions run. In a **serial schedule** there is no mixing (no *interleaving*) of operations. For two transactions T1 and T2, only two serial schedules exist: T1 then T2, or T2 then T1. With n transactions there are n! serial schedules. Serial schedules are always correct, but they are slow, because the CPU and disk sit idle while one transaction waits for I/O.

   **Why the other options are wrong:**
   - (a) Interleaved operations make a **non-serial** (concurrent) schedule.
   - (b) Parallel execution is also concurrency, the opposite of serial.
   - (d) A schedule never skips operations; it must keep every operation of every transaction in its own order.

   **Remember for the exam:**
   - Serial schedule = no concurrency, always consistent, low throughput.
   - Non-serial schedule = interleaved; it is correct only if it is **serializable**.
   - **Conflict serializable** schedules are checked with a *precedence graph* (no cycle = serializable).
   - n transactions give **n!** possible serial schedules.

   </blockquote>
   </details>

21. **Which of the following types of schedule always preserves consistency?** *[nipu bhai mcq 377]*  
   (a) Non-serial schedule  
   (b) Serial schedule  
   (c) Preemptive schedule  
   (d) Parallel schedule

   answer: b — Serial schedule  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Serial schedule.** A serial schedule always keeps the database consistent, because transactions run one by one and each one starts from a consistent state.

   **Consistency** means the database obeys all its rules (for example, the total money in a bank stays the same after a transfer). Each correct transaction, run alone, takes the database from one consistent state to another. In a serial schedule every transaction does run "alone", one after another. So the database moves from consistent state to consistent state and can never end up wrong. Concurrent schedules can be correct too, but only when they are *serializable* — they are not consistent automatically.

   **Why the other options are wrong:**
   - (a) A non-serial schedule may cause lost updates or dirty reads unless it is serializable.
   - (c) "Preemptive schedule" is a CPU-scheduling term, not a type of transaction schedule.
   - (d) A parallel (concurrent) schedule has the same risk as a non-serial one.

   **Remember for the exam:**
   - Serial → always consistent.
   - Serializable → equivalent to some serial schedule, so also consistent.
   - Every serial schedule is serializable, recoverable, cascadeless and strict.
   - Concurrency problems in non-serializable schedules: **lost update, dirty read, unrepeatable read, phantom read**.

   </blockquote>
   </details>

22. **Which schedule allows concurrent execution but still ensures correctness like a serial schedule?** *[nipu bhai mcq 377]*  
   (a) Non-serializable schedule  
   (b) Serial schedule  
   (c) Serializable schedule  
   (d) Cascading schedule

   answer: c — Serializable schedule  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Serializable schedule.** A serializable schedule lets operations of different transactions interleave, yet its final result is the same as some serial (one-after-another) order.

   Running transactions one by one is safe but slow. So a DBMS allows **concurrent** execution, where operations of different transactions are mixed. The danger is wrong results. A concurrent schedule is called **serializable** when it gives the same effect on the database as at least one serial schedule. Then we get the speed of concurrency and the correctness of a serial run. There are two kinds:
   - **Conflict serializable** — can be turned into a serial schedule by swapping non-conflicting operations.
   - **View serializable** — reads and final writes match some serial schedule.

   ![Tree of schedule types: serial and non-serial; non-serial splits into serializable (conflict, view) and non-serializable (recoverable, non-recoverable); recoverable splits into cascading, cascadeless and strict](images/database-types-of-schedules.webp)
   *Figure: Types of schedules in DBMS. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A non-serializable schedule may give results no serial order could give.
   - (b) A serial schedule is correct but allows no concurrency at all.
   - (d) A cascading schedule is about recoverability: one abort forces other aborts. It says nothing about serial equivalence.

   **Remember for the exam:**
   - Every conflict-serializable schedule is view serializable, but not the other way round.
   - Testing conflict serializability: build a **precedence graph**; acyclic = serializable.
   - Testing view serializability is NP-complete.

   </blockquote>
   </details>

23. **Which technique detects deadlocks using a cycle in a graph?** *[nipu bhai mcq 377]*  
   (a) Timeout method  
   (b) Wait-Die Scheme  
   (c) Wait-for Graph  
   (d) Lock Timeout

   answer: c — Wait-for Graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Wait-for Graph.** A wait-for graph detects a deadlock by looking for a cycle.

   A **deadlock** happens when two or more transactions wait for each other forever, each holding a lock the other needs. In a **wait-for graph (WFG)** every node is a transaction. An edge Ti → Tj means "Ti is waiting for a lock that Tj holds." The DBMS keeps this graph and checks it from time to time. If the graph has a **cycle**, the transactions in the cycle are deadlocked. The system then picks a *victim* (usually the cheapest one to undo), rolls it back, and the others continue.

   ![Wait-for graph with T1 waiting for T2 and T2 waiting for T1, forming a cycle](images/database-wait-for-graph-deadlock-cycle.png)
   *Figure: A cycle T1 → T2 → T1 in the wait-for graph means deadlock. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) and (d) Timeout methods abort a transaction that waits too long; they never build a graph, and may abort transactions that are not deadlocked.
   - (b) Wait-Die is a **prevention** scheme based on timestamps, not a detection method.

   **Remember for the exam:**

   | Approach | Technique |
   |---|---|
   | Prevention | Wait-Die, Wound-Wait, Conservative 2PL, lock ordering |
   | Detection | Wait-for graph (cycle = deadlock) |
   | Recovery | choose a victim, roll back, avoid starvation |
   | Simple fallback | Lock timeout |

   - The **resource allocation graph** is the OS version of the same idea.

   </blockquote>
   </details>

24. **What is the primary difference between Wait-Die and Wound-wait schemes?** *[nipu bhai mcq 377]*  
   (a) One uses exclusive locks, the other doesn’t  
   (b) Wait-Die uses preemption, Wound-Wait doesn’t  
   (c) Wait-Die lets older transactions wait; Wound-Wait forces younger to abort  
   (d) Wait-Die is for detection; Wound-Wait is for avoidance

   answer: c — Wait-Die lets older transactions wait; Wound-Wait forces younger to abort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Wait-Die lets older transactions wait; Wound-Wait forces younger to abort.** Both schemes use timestamps (age) to decide who waits and who is rolled back, but they act in opposite ways when the older transaction asks for a lock.

   Each transaction gets a **timestamp** when it starts; a smaller timestamp means **older**. Suppose Ti requests a lock held by Tj.
   - **Wait-Die (non-preemptive):** if Ti is older, Ti **waits**. If Ti is younger, Ti **dies** (is rolled back and restarted later with the same timestamp).
   - **Wound-Wait (preemptive):** if Ti is older, Ti **wounds** Tj — the younger holder is forced to roll back. If Ti is younger, Ti **waits**.

   So in Wait-Die the old one waits; in Wound-Wait the old one never waits and kills the younger holder instead. Both schemes are deadlock **prevention** methods, and both avoid starvation because a restarted transaction keeps its original timestamp and eventually becomes the oldest.

   **Why the other options are wrong:**
   - (a) Both schemes work with normal locks; lock type is not the difference.
   - (b) It is the reverse: **Wound-Wait** is preemptive, Wait-Die is not.
   - (d) Both are prevention schemes; neither is a detection method.

   **Remember for the exam:**

   | Ti (requester) vs Tj (holder) | Wait-Die | Wound-Wait |
   |---|---|---|
   | Ti older | Ti waits | Tj is aborted (wounded) |
   | Ti younger | Ti is aborted (dies) | Ti waits |

   - Only a **younger** transaction is ever rolled back in both schemes.
   - Wait-Die usually causes more rollbacks than Wound-Wait.

   </blockquote>
   </details>

25. **Which strategy can be used to avoid deadlocks in smaller databases?** *[nipu bhai mcq 377]*  
   (a) Restart the database frequently  
   (b) Random lock allocation  
   (c) Enforce lock ordering and use READ COMMITTED level  
   (d) Abort all long transactions

   answer: c — Enforce lock ordering and use READ COMMITTED level  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Enforce lock ordering and use READ COMMITTED level.** For a small database, the simple way to avoid deadlocks is to plan transactions so they always lock data in the same order and hold locks for a short time.

   A deadlock needs a **circular wait**: T1 waits for T2 while T2 waits for T1. If every transaction locks tables or rows in one fixed order (for example, always Account before Loan), a circle can never form. The **READ COMMITTED** isolation level releases read (shared) locks as soon as a row is read, so fewer locks are held and fewer waits happen. GeeksforGeeks describes this "avoidance" style — same access order, row-level locking, READ COMMITTED — as suitable for smaller databases, while large databases use prevention schemes such as Wait-Die and Wound-Wait.

   **Why the other options are wrong:**
   - (a) Restarting the database only kills running work; deadlocks come back.
   - (b) Random lock order makes a circular wait more likely, not less.
   - (d) Aborting every long transaction wastes work and is not a deadlock strategy.

   **Remember for the exam:**
   - Four conditions for deadlock: **mutual exclusion, hold and wait, no preemption, circular wait**. Lock ordering breaks circular wait.
   - Small databases → **avoidance** (lock ordering, short transactions, READ COMMITTED).
   - Large databases → **prevention** (Wait-Die, Wound-Wait).
   - Already deadlocked → **detection** with a wait-for graph, then roll back a victim.

   </blockquote>
   </details>

26. **Schedule: r1(x) r2(x) w1(x) w2(x). Is it conflict serializable?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) No, the precedence graph has a cycle  
   (b) Yes, equivalent to T2 then T1  
   (c) Only if x is not shared  
   (d) Yes, equivalent to T1 then T2

   answer: a — No, the precedence graph has a cycle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) No, the precedence graph has a cycle.** The conflicts give an edge T1 → T2 and an edge T2 → T1, so no serial order can match this schedule.

   Two operations **conflict** when they belong to different transactions, use the same data item, and at least one of them is a write. To test **conflict serializability**, draw a **precedence graph**: one node per transaction, and an edge Ti → Tj when an operation of Ti comes before a conflicting operation of Tj. If the graph has a cycle, the schedule is **not** conflict serializable.

   Schedule: r1(x) r2(x) w1(x) w2(x)

   | Pair (in time order) | Conflict? | Edge |
   |---|---|---|
   | r1(x) … r2(x) | No (read–read) | — |
   | r1(x) … w2(x) | Yes (read–write) | T1 → T2 |
   | r2(x) … w1(x) | Yes (read–write) | T2 → T1 |
   | w1(x) … w2(x) | Yes (write–write) | T1 → T2 |

   T1 → T2 and T2 → T1 form a cycle. This is the classic **lost update**: both read the same x, and T2's write overwrites T1's write.

   **Why the other options are wrong:**
   - (b) T2 then T1 is impossible because of the edge T1 → T2.
   - (c) x is shared by both transactions; that is what creates the conflicts.
   - (d) T1 then T2 is impossible because of the edge T2 → T1.

   **Remember for the exam:**
   - Conflicting pairs: **R–W, W–R, W–W** on the same item; **R–R never conflicts**.
   - Acyclic graph → conflict serializable; a *topological sort* gives the equivalent serial order.
   - Not conflict serializable does not always mean not view serializable (blind writes can make it view serializable).

   </blockquote>
   </details>

## Transaction Management & ACID (20)

1. **TCL stands for:** *[nipu bhai mcq 346]*  
   (a) Transaction control language  
   (b) Transaction command languages  
   (c) Transaction connect languages  
   (d) None of the Mentioned

   answer: a — Transaction control language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Transaction Control Language.** TCL is the group of SQL commands that manage transactions.

   A **transaction** is a group of SQL operations that must work as one unit. **TCL** commands decide what happens to the changes made by that unit: keep them, undo them, or mark a point to go back to. The main TCL commands are **COMMIT** (save changes permanently), **ROLLBACK** (undo changes since the last commit), and **SAVEPOINT** (mark a point inside a transaction so you can roll back to it).

   **Why the other options are wrong:**
   - (b), (c) "Transaction command languages" and "Transaction connect languages" are not real SQL sub-languages.
   - (d) A correct expansion is listed, so "None" is wrong.

   **Remember for the exam:**

   | Sub-language | Full form | Commands |
   |---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE (some books add SELECT) |
   | DQL | Data Query Language | SELECT |
   | DCL | Data Control Language | GRANT, REVOKE |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT, SET TRANSACTION |

   - In Oracle, DDL commands auto-commit, so they cannot be rolled back.

   </blockquote>
   </details>

2. **A transaction completes its execution is said to be** *[nipu bhai mcq 346]*  
   (a) Committed  
   (b) Aborted  
   (c) Rolled back  
   (d) Failed

   answer: a — Committed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Committed.** A transaction that finishes all its work successfully and makes its changes permanent is said to be *committed*.

   When a transaction runs its last statement, it first enters the **partially committed** state. When the DBMS has safely recorded its changes (in the log on disk), the transaction becomes **committed**. From then on its changes are permanent and cannot be undone by a rollback; only a new, separate *compensating transaction* can reverse them.

   **Why the other options are wrong:**
   - (b) **Aborted** means the transaction did not finish successfully and its changes were undone.
   - (c) **Rolled back** is the same idea as aborted: the changes were cancelled.
   - (d) **Failed** means an error stopped normal execution.

   **Remember for the exam:**
   - Transaction states: **Active → Partially Committed → Committed → Terminated**.
   - Failure path: **Active / Partially Committed → Failed → Aborted → Terminated**.
   - A transaction that has either committed or aborted is called **terminated**.
   - After an abort, the system can **restart** or **kill** the transaction.

   </blockquote>
   </details>

3. **A ______ consists of a sequence of query for insert and update statements.** *[nipu bhai mcq 361], [nipu bhai mcq 741]*  
   (a) Transaction  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: a — Transaction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Transaction.** A transaction is a sequence of statements (queries, inserts, updates) that the database treats as one logical unit of work.

   Think of a bank transfer: subtract money from one account, then add it to another. These are two UPDATE statements, but they must succeed or fail together. The DBMS groups them into a **transaction**. A transaction starts with the first SQL statement (or BEGIN TRANSACTION) and ends with COMMIT or ROLLBACK.

   **Why the other options are wrong:**
   - (b) **Commit** is the command that ends a transaction and saves its changes; it is not the sequence itself.
   - (c) **Rollback** is the command that undoes a transaction's changes.
   - (d) **Flashback** is an Oracle feature for viewing or restoring past data; it is not a group of statements.

   **Remember for the exam:**
   - Every transaction must satisfy **ACID**: Atomicity, Consistency, Isolation, Durability.
   - A transaction ends in one of two ways: **COMMIT** (keep) or **ROLLBACK** (undo).
   - **SAVEPOINT** marks a point inside a transaction for a partial rollback.

   </blockquote>
   </details>

4. **Which of the following makes the transaction permanent in the database?** *[nipu bhai mcq 361], [nipu bhai mcq 742]*  
   (a) View  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: b — Commit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Commit.** COMMIT ends the current transaction and makes all its changes permanent.

   While a transaction is running, its changes are temporary and other users usually cannot see them. When the program issues **COMMIT**, the DBMS writes a commit record to the log on disk. After that, the changes are permanent (*durable*) and visible to everyone, even if the system crashes a moment later.

   **Why the other options are wrong:**
   - (a) A **view** is a virtual table built from a query; it does not save anything.
   - (c) **Rollback** does the opposite: it undoes uncommitted changes.
   - (d) **Flashback** (Oracle) lets you look at or restore older data; it does not make the current changes permanent.

   **Remember for the exam:**
   - COMMIT → save permanently. ROLLBACK → undo since last commit. SAVEPOINT → mark a point for partial undo.
   - Once committed, a change **cannot be rolled back**.
   - The ACID property tied to COMMIT is **Durability**.

   </blockquote>
   </details>

5. **The “all-or-none” property is commonly referred to as ________** *[nipu bhai mcq 361]*  
   (a) Isolation  
   (b) Durability  
   (c) Atomicity  
   (d) None of the mentioned

   answer: c — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Atomicity.** Atomicity is the "all-or-none" property: either every operation of a transaction happens, or none of them do.

   The word comes from "atom", something that cannot be split. A transaction may contain many steps, but the database treats it as one unbreakable unit. If any step fails — a crash, an error, a power cut — the DBMS undoes the steps that already ran, using its log. So the database never shows half a transaction. The **transaction manager** (with the recovery system) is responsible for atomicity.

   **Why the other options are wrong:**
   - (a) **Isolation** means concurrent transactions do not see each other's half-done work.
   - (b) **Durability** means committed changes survive crashes.
   - (d) Atomicity is listed, so "None" is wrong.

   **Remember for the exam:**

   | Property | One-line meaning | Ensured by |
   |---|---|---|
   | Atomicity | all or nothing | transaction manager / recovery (log, shadow paging) |
   | Consistency | valid state to valid state | programmer + integrity constraints |
   | Isolation | no interference between concurrent transactions | concurrency control manager |
   | Durability | committed data survives failures | recovery manager |

   </blockquote>
   </details>

6. **Which of the following schemes are used for ensuring atomicity?** *[nipu bhai mcq 362]*  
   (a) Log with deferred modification  
   (b) Log with immediate modification  
   (c) Shadow paging  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Log-based recovery with deferred modification, log-based recovery with immediate modification, and shadow paging are all ways to make transactions atomic.

   To be **atomic**, a transaction that fails halfway must leave no trace. The DBMS needs a way to undo or ignore partial changes:
   - **Log with deferred modification** — every change is written to the log first, but the database itself is updated only after the transaction partially commits. If it fails earlier, nothing in the database needs undoing (**NO-UNDO / REDO**).
   - **Log with immediate modification** — changes may reach the database before commit, so the log keeps both the old and the new value. On failure, the old values are used to undo (**UNDO / REDO**).
   - **Shadow paging** — the transaction writes to new copies of pages. The old page table (the *shadow*) is kept untouched. Commit simply switches to the new page table; abort just throws the new pages away (**NO-UNDO / NO-REDO**).

   All three also give **durability**.

   **Why each single option is incomplete:** (a), (b) and (c) are each a valid scheme, so choosing only one leaves out the other two.

   **Remember for the exam:**
   - Log record format: <Ti, X, old value, new value>; <Ti start>, <Ti commit>.
   - **Write-Ahead Logging (WAL)**: the log record must reach disk before the data page.
   - **Checkpoints** shorten recovery by limiting how much of the log must be scanned.
   - Shadow paging drawbacks: data fragmentation and garbage collection.

   </blockquote>
   </details>

7. **Which of the following cannot be restarted?** *[nipu bhai mcq 362]*  
   (a) Transaction aborted due to software error.  
   (b) Transaction aborted due to hardware error  
   (c) Transaction not aborted due to hardware or software error but aborted due to internal logic.  
   (d) Observable external writes.

   answer: d — Observable external writes.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Observable external writes.** An action that has already been seen outside the database — such as text shown on a user's screen, a printed receipt or a sent email — cannot be taken back, so it cannot be redone by simply restarting.

   When a transaction fails, the recovery system rolls back its database changes. After that it has two choices: **restart** the transaction or **kill** it. Restarting works when the abort came from a hardware or software problem, because the database changes were undone and running the same work again is safe. But some writes go *outside* the database. These **observable external writes** cannot be erased by a rollback: the customer already saw the message, or the ATM already gave out cash. Repeating them would do them twice. That is why textbooks advise the system to hold such external writes until the transaction commits.

   **Why the other options are wrong:**
   - (a) and (b) A transaction aborted because of a software or hardware error can be restarted; it is treated as a new transaction.
   - (c) A transaction that failed because of its own internal logic error is normally **killed** rather than restarted (restarting would fail again). So this option is also close; standard keys still choose (d), because external writes are the thing that can never be undone or repeated safely.

   **Remember for the exam:**
   - Transaction states: Active → Partially Committed → Committed; or Active → Failed → Aborted.
   - After **Aborted**: restart (hardware/software error) or kill (internal logic error, bad input, data not found).
   - Rollback can undo database writes, never external, user-visible actions.

   </blockquote>
   </details>

8. **Identify the characteristics of transactions** *[nipu bhai mcq 371]*  
   (a) Atomicity  
   (b) Durability  
   (c) Isolation  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Atomicity, Durability and Isolation are all properties of a transaction; together with Consistency they form **ACID**.

   A **transaction** is a group of operations that act as one unit. To keep data correct even with crashes and many users at once, every transaction must have four properties:
   - **Atomicity** — all steps happen or none happen.
   - **Consistency** — the database moves from one valid state to another valid state.
   - **Isolation** — transactions running at the same time do not disturb each other; each behaves as if it ran alone.
   - **Durability** — once committed, changes stay, even after a power failure.

   The question lists three of the four, and each one is a real characteristic, so "all of the mentioned" is right.

   **Why a single option is incomplete:** (a), (b) and (c) are each true, but choosing one leaves out the others.

   **Remember for the exam:**
   - Isolation levels (weakest to strongest): **Read Uncommitted → Read Committed → Repeatable Read → Serializable**.
   - Atomicity and durability are provided by the **recovery** system (logs, shadow paging).
   - Isolation is provided by **concurrency control** (locks, timestamps).
   - Consistency is mainly the **programmer's** job, helped by integrity constraints.

   </blockquote>
   </details>

9. **Transaction processing is associated with everything below except** *[nipu bhai mcq 371]*  
   (a) Producing detail summary or exception reports  
   (b) Recording a business activity  
   (c) Confirming an action or triggering a response  
   (d) Maintaining a data

   answer: a — Producing detail summary or exception reports  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Producing detail, summary or exception reports.** Producing these reports is the job of a *management information system (MIS)*, not of transaction processing.

   A **transaction processing system (TPS)** captures and handles the routine, day-to-day events of an organisation, such as orders, payments and registrations. Textbooks (for example, Shelly Cashman's *Discovering Computers*) list three activities of transaction processing, usually done by clerical staff:
   - **Recording a business activity** — e.g. a student's registration, a customer order, a payment.
   - **Confirming an action or triggering a response** — e.g. printing a receipt, sending a confirmation, issuing a class schedule.
   - **Maintaining data** — adding new data, changing existing data, removing unwanted data.

   A **management information system** then takes the data the TPS has stored and turns it into **detail, summary and exception reports** for managers. So reporting is the odd one out.

   **Why the other options are wrong:**
   - (b) Recording a business activity is the first TPS activity.
   - (c) Confirming an action or triggering a response is the second TPS activity.
   - (d) Maintaining data is the third TPS activity.

   **Remember for the exam:**

   | System | Users | Main output |
   |---|---|---|
   | TPS | operational / clerical staff | recorded transactions, receipts, confirmations |
   | MIS | middle managers | detail, summary and exception reports |
   | DSS | senior managers / analysts | what-if analysis for decisions |
   | ESS / EIS | top executives | dashboards, trends |

   - **Batch processing** stores transactions and processes them later as a group; **online (real-time) processing** handles each transaction immediately (OLTP).

   </blockquote>
   </details>

10. **ACID properties of a transaction are** *[nipu bhai mcq 373]*  
   (a) atomicity, constant, integrity, durability.  
   (b) atomicity, consistency, isolation, durability.  
   (c) atomicity, compact, in-built, durability.  
   (d) automatically, consistency, isolation, database.

   answer: b — atomicity, consistency, isolation, durability.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) atomicity, consistency, isolation, durability.** These four properties, known as **ACID**, keep a database correct while many transactions run and while failures happen.

   - **Atomicity** — a transaction is all or nothing; a half-done transaction is undone.
   - **Consistency** — every transaction takes the database from one valid state to another; rules such as keys and constraints are never broken.
   - **Isolation** — concurrent transactions do not see each other's unfinished work; the result is as if they ran one at a time.
   - **Durability** — once a transaction commits, its changes survive crashes.

   **Why the other options are wrong:**
   - (a) "Constant" and "integrity" are not ACID terms; the C is Consistency and the I is Isolation.
   - (c) "Compact" and "in-built" are invented words.
   - (d) "Automatically" and "database" are invented; A is Atomicity and D is Durability.

   **Remember for the exam:**

   | Property | Handled by |
   |---|---|
   | Atomicity | transaction manager (undo using the log) |
   | Consistency | application programmer + integrity constraints |
   | Isolation | concurrency control manager (locking, timestamps) |
   | Durability | recovery manager (log, redo, backups) |

   - NoSQL systems often follow **BASE** (Basically Available, Soft state, Eventual consistency) instead of ACID.

   </blockquote>
   </details>

11. **Command used to restore database to last committed state** *[nipu bhai mcq clouditorg exam]*  
   (a) Save point  
   (b) Rollback  
   (c) Commit  
   (d) Both A and B

   answer: b — Rollback  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Rollback.** ROLLBACK undoes every change made since the last COMMIT, so the database returns to its last committed state.

   During a transaction, changes are held as temporary. If something goes wrong, or the user changes their mind, **ROLLBACK** cancels all these uncommitted changes, using the *undo* information in the log. The data goes back to exactly how it was at the last COMMIT. The DBMS also does an automatic rollback if the system crashes before a transaction commits.

   **Why the other options are wrong:**
   - (a) **SAVEPOINT** only marks a point inside a transaction. It restores nothing by itself; you need ROLLBACK TO savepoint_name to go back to it.
   - (c) **COMMIT** saves changes; it does not restore old data.
   - (d) Since SAVEPOINT alone does not restore anything, "both" is wrong.

   **Remember for the exam:**

   ```sql
   UPDATE account SET bal = bal - 500 WHERE id = 1;
   SAVEPOINT s1;
   UPDATE account SET bal = bal + 500 WHERE id = 2;
   ROLLBACK TO s1;   -- undoes only the second update
   ROLLBACK;         -- undoes everything since the last COMMIT
   ```

   - ROLLBACK cannot undo a change that is already committed.
   - In Oracle, a DDL statement (CREATE, DROP) commits automatically.

   </blockquote>
   </details>

12. **Command used to save transaction permanently** *[nipu bhai mcq clouditorg exam]*  
   (a) Commit  
   (b) Rollback  
   (c) Save point  
   (d) None of the above

   answer: a — Commit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Commit.** COMMIT saves all changes of the current transaction permanently in the database.

   Until a transaction commits, its changes are temporary and can still be undone. **COMMIT** ends the transaction, writes a commit record to the log on disk and makes the changes visible to other users. After this point the changes survive even a system crash — this is the **durability** property of ACID.

   **Why the other options are wrong:**
   - (b) **Rollback** undoes changes instead of saving them.
   - (c) **Save point** only marks a position inside a transaction for a partial rollback; it saves nothing permanently.
   - (d) COMMIT is correct, so "None" is wrong.

   **Remember for the exam:**
   - TCL commands: **COMMIT, ROLLBACK, SAVEPOINT, SET TRANSACTION**.
   - COMMIT → permanent; ROLLBACK → undo to last commit; SAVEPOINT → partial-rollback marker.
   - Many tools run in **autocommit** mode, where each statement is committed automatically.

   </blockquote>
   </details>

13. **Abbreviate ACID?** *[nipu bhai mcq 741]*  
   (a) Atomicity, Consistency, Isolation, Durability  
   (b) Atomicity, Concurrency, Isolation, Duplicity  
   (c) Aggregation, Consistency, Isolation, Durability  
   (d) Atomicity, Consistency, Identity, Durability

   answer: a — Atomicity, Consistency, Isolation, Durability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Atomicity, Consistency, Isolation, Durability.** ACID is the set of four properties every database transaction must follow.

   ![ACID properties: A = Atomicity (all or nothing), C = Consistency (valid state), I = Isolation (transactions do not affect each other), D = Durability (permanent after commit)](images/database-acid-properties.webp)
   *Figure: The four ACID properties. Source: GeeksforGeeks.*

   - **Atomicity** — all or nothing.
   - **Consistency** — from one valid state to another valid state.
   - **Isolation** — concurrent transactions do not interfere.
   - **Durability** — committed data survives failures.

   **Why the other options are wrong:**
   - (b) "Concurrency" and "Duplicity" are not ACID words. Concurrency is what isolation controls, not a property itself.
   - (c) "Aggregation" is an ER-model / SQL term, not part of ACID.
   - (d) "Identity" is wrong; the I stands for Isolation.

   **Remember for the exam:**
   - Problems prevented by isolation: **dirty read, non-repeatable read, phantom read, lost update**.
   - The strongest isolation level is **SERIALIZABLE**; the weakest is **READ UNCOMMITTED**.
   - **BASE** (Basically Available, Soft state, Eventually consistent) is the NoSQL alternative to ACID.

   </blockquote>
   </details>

14. **A transaction T1 updates a database and successfully executes COMMIT. Immediately afterward, the database server crashes. When the system is restarted, the updates performed by T1 are still present.** *[nipu bhai mcq 741]*  
   Which ACID property is primarily responsible for this behavior? [nipu bhai mcq 741]

   (a) Atomicity  
   (b) Consistency  
   (c) Isolation  
   (d) Durability

   answer: d — Durability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Durability.** Durability guarantees that once a transaction has committed, its changes stay in the database even if the system crashes right after.

   When T1 runs COMMIT, the DBMS first forces the transaction's log records (including the commit record) onto stable storage such as a disk. The actual data pages may still be in memory. If the server crashes now, the recovery manager reads the log on restart and **redoes** every committed change that had not yet reached the data files. That is why T1's updates are still there after the restart.

   **Why the other options are wrong:**
   - (a) **Atomicity** is about not leaving half-done transactions; T1 was complete, so this is not the main property involved.
   - (b) **Consistency** is about keeping data valid under rules and constraints, not surviving crashes.
   - (c) **Isolation** is about concurrent transactions not interfering with each other.

   **Remember for the exam:**
   - Committed + crash → **REDO** (durability).
   - Not committed + crash → **UNDO** (atomicity).
   - **Write-Ahead Logging (WAL)**: write the log to disk before the data; this makes both undo and redo possible.
   - Durability is the job of the **recovery manager**.

   </blockquote>
   </details>

15. **A bank transaction transfers 5,000 from Account A to Account B. The system performs:** *[nipu bhai mcq 741]*  
   Debit 5,000 from A
   Credit 5,000 to B
   Suppose the system crashes after debiting A but before crediting B. Which ACID property primarily ensures that the database does not remain in this incomplete state? [nipu bhai mcq 741]

   (a) Consistency  
   (b) Atomicity  
   (c) Isolation  
   (d) Durability

   answer: b — Atomicity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Atomicity.** Atomicity makes the transfer all-or-nothing, so a crash between the debit and the credit cannot leave money missing.

   The transfer has two steps: debit 5,000 from A, then credit 5,000 to B. If the system crashes after the first step, A has lost 5,000 but B has not received it. **Atomicity** treats both steps as one indivisible unit. Because the transaction never committed, the recovery system uses the log to **undo** the debit when the system restarts. A gets its 5,000 back, and the database looks as if the transfer never started.

   ![Atomicity example: before X = 500, Y = 200; T1 reads X, sets X = X - 100, writes X; T2 reads Y, sets Y = Y + 100, writes Y; after X = 400, Y = 300](images/database-atomicity-bank-transfer.webp)
   *Figure: A transfer must do both the debit and the credit, or neither. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) **Consistency** says the total money should stay the same, but atomicity is the mechanism that actually removes the half-done state here.
   - (c) **Isolation** deals with other transactions running at the same time, not crashes.
   - (d) **Durability** protects committed data; this transaction never committed.

   **Remember for the exam:**
   - Crash **before** commit → atomicity → **undo / rollback**.
   - Crash **after** commit → durability → **redo**.
   - Atomicity is implemented with the **log** or **shadow paging**.

   </blockquote>
   </details>

16. **In case of any shut down during a transaction before commit which of the following statements is done automatically?** *[nipu bhai mcq 742]*  
   (a) View  
   (b) Commit  
   (c) Rollback  
   (d) Flashback

   answer: c — Rollback  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Rollback.** If the system shuts down before a transaction commits, the DBMS automatically rolls back that transaction's changes when it recovers.

   A transaction that has not committed has not promised anything yet. If the power fails, the session ends or the server crashes in the middle, the DBMS cannot know whether the remaining steps would have succeeded. To protect **atomicity**, it undoes every uncommitted change, using the *before-images* (old values) stored in the log. The database returns to its last committed state.

   **Why the other options are wrong:**
   - (a) A **view** is a stored query, not a recovery action.
   - (b) The DBMS never commits automatically after a failure; committing half a transaction would break atomicity.
   - (d) **Flashback** (Oracle) must be run on purpose by a user to see or restore older data; it is not the automatic crash action.

   **Remember for the exam:**
   - Uncommitted work at crash time → **UNDO** (rollback).
   - Committed work at crash time → **REDO** (if not yet on disk).
   - In Oracle, a normal exit of SQL*Plus commits by default, but an abnormal end (crash, killed session) rolls back.
   - Once a transaction commits, ROLLBACK can no longer undo it.

   </blockquote>
   </details>

17. **Which of the following best defines a transaction?** *[nipu bhai mcq 742]*  
   (a) A single SQL SELECT statement only  
   (b) A sequence of database operations treated as one logical unit  
   (c) A database table  
   (d) A backup of the database

   answer: b — A sequence of database operations treated as one logical unit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A sequence of database operations treated as one logical unit.** A transaction is a group of reads and writes that must succeed together or fail together.

   A **transaction** is one logical unit of work. It may contain many SQL statements — SELECT, INSERT, UPDATE, DELETE — but the DBMS treats them as a single job. For example, moving 100 taka from one account to another:

   ```sql
   UPDATE account SET balance = balance - 100 WHERE id = 1;
   UPDATE account SET balance = balance + 100 WHERE id = 2;
   COMMIT;
   ```

   Both updates together form one transaction. If the second fails, the first must also be undone.

   **Why the other options are wrong:**
   - (a) A transaction is not limited to one SELECT; it can have many statements of any kind.
   - (c) A **table** stores data; it is not a unit of work.
   - (d) A **backup** is a copy of the database for recovery, not a transaction.

   **Remember for the exam:**
   - Every transaction follows **ACID**.
   - Basic operations in theory: **read(X)** and **write(X)**.
   - A transaction ends with **COMMIT** (success) or **ROLLBACK/ABORT** (failure).
   - States: Active, Partially Committed, Committed, Failed, Aborted, Terminated.

   </blockquote>
   </details>

18. **Which SQL command makes the changes of the current transaction permanent?** *[nipu bhai mcq 742]*  
   (a) SAVEPOINT  
   (b) ROLLBACK  
   (c) COMMIT  
   (d) DELETE

   answer: c — COMMIT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) COMMIT.** COMMIT makes every change of the current transaction permanent and visible to other users.

   While a transaction runs, its changes are provisional. **COMMIT** ends the transaction: the DBMS writes a commit record to the log on disk, releases the transaction's locks, and from then on the changes survive any crash (durability).

   **Why the other options are wrong:**
   - (a) **SAVEPOINT** only places a named marker inside a transaction, so you can later roll back part of it. Nothing becomes permanent.
   - (b) **ROLLBACK** does the reverse: it cancels the uncommitted changes.
   - (d) **DELETE** is a DML command that removes rows; the removal itself is not permanent until COMMIT.

   **Remember for the exam:**

   | Command | Category | Effect |
   |---|---|---|
   | COMMIT | TCL | make changes permanent |
   | ROLLBACK | TCL | undo changes since last commit |
   | SAVEPOINT | TCL | marker for partial rollback |
   | DELETE | DML | remove chosen rows (can be rolled back) |
   | TRUNCATE | DDL | remove all rows (auto-commit in Oracle) |
   | DROP | DDL | remove the whole table |

   </blockquote>
   </details>

19. **Suppose a transaction performs several UPDATE operations but the system crashes before COMMIT. What should happen to the uncommitted changes when the database recovers?** *[nipu bhai mcq 742]*  
   (a) They must be retained  
   (b) They must be rolled back  
   (c) They must be committed  
   (d) They are converted into a view

   answer: b — They must be rolled back  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) They must be rolled back.** Changes of a transaction that did not commit must be undone during recovery, so no partial work stays in the database.

   When the database restarts after a crash, the **recovery manager** reads the log. For each transaction it finds a <start> record but no <commit> record, it **undoes** the changes using the old values saved in the log. This keeps the **atomicity** property: a transaction is all or nothing. Since this one did not finish, the answer is "nothing".

   **Why the other options are wrong:**
   - (a) Keeping them would leave half a transaction in the database and break atomicity.
   - (c) Committing them would accept work the transaction never finished or approved.
   - (d) A **view** is a saved query; recovery never turns changes into views.

   **Remember for the exam:**
   - Recovery after a crash builds two lists from the log: the **undo list** (no commit record) and the **redo list** (commit record present).
   - Undo list → **rollback**; redo list → **reapply** (durability).
   - **Checkpoints** limit how far back in the log recovery must read.
   - **Write-Ahead Logging**: log records reach disk before data pages.

   </blockquote>
   </details>

20. **A transaction has completed all its operations successfully and is ready to commit. Which state is it in?** *[nipu bhai mcq 743]*  
   (a) Active  
   (b) Failed  
   (c) Partially committed  
   (d) Aborted

   answer: c — Partially committed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Partially committed.** After its final statement has run, a transaction is in the partially committed state; it becomes committed only when its changes are safely recorded.

   A transaction passes through a fixed set of **states**:
   - **Active** — it is running and doing reads and writes.
   - **Partially committed** — the last operation has finished, but the changes are still in main memory and not yet guaranteed to be permanent.
   - **Committed** — the changes (or their log records) are safely on disk; the transaction succeeded.
   - **Failed** — an error stopped normal execution.
   - **Aborted** — the transaction was rolled back and the database restored.
   - **Terminated** — the transaction has left the system after commit or abort.

   ![Transaction state diagram: Active goes to Partially Committed, then Committed, then Terminated; on failure Active or Partially Committed goes to Failed, then Aborted after rollback, then Terminated](images/database-transaction-states-diagram.webp)
   *Figure: Transaction states in DBMS. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) **Active** is the state while operations are still running; here they are all done.
   - (b) **Failed** means an error occurred; here everything succeeded.
   - (d) **Aborted** means the work was rolled back, which did not happen.

   **Remember for the exam:**
   - A partially committed transaction can still **fail** (e.g. a disk error while writing the log), so it can move to Failed.
   - After **Aborted**, the system can **restart** or **kill** the transaction.
   - Committed and aborted transactions are both called **terminated**.

   </blockquote>
   </details>

## SQL Joins (13)

1. **How many join types in join condition:** *[nipu bhai mcq 352]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 5.** The usual MCQ key counts five join types; the most common list is INNER, LEFT, RIGHT, FULL and CROSS (some books put EQUI JOIN in place of CROSS).

   A **join** combines rows from two tables using a related column. The common SQL join types are:
   - **INNER JOIN** — only rows that match in both tables.
   - **LEFT (OUTER) JOIN** — all rows of the left table, plus matching right rows; NULL where there is no match.
   - **RIGHT (OUTER) JOIN** — all rows of the right table, plus matching left rows.
   - **FULL (OUTER) JOIN** — all rows of both tables, with NULLs where there is no match.
   - **CROSS JOIN** — every row of one table paired with every row of the other (Cartesian product).

   Different books count differently, so this question is ambiguous. GeeksforGeeks explains INNER, LEFT, RIGHT, FULL and NATURAL joins; the quiz key that this question comes from gives 5.

   **Why the other options are wrong:**
   - (a), (b), (c) 2, 3 or 4 leave out some of the standard join types listed above.

   **Remember for the exam:**

   | Join | Keeps unmatched rows from |
   |---|---|
   | INNER | neither table |
   | LEFT OUTER | left table |
   | RIGHT OUTER | right table |
   | FULL OUTER | both tables |
   | CROSS | (no condition) m × n rows |

   - **Equi join** uses `=` in the condition; **theta join** uses any comparison (<, >, <=, ...).
   - **Natural join** matches columns with the same name automatically and shows them once.
   - **Self join** joins a table to itself.

   </blockquote>
   </details>

2. **Which join refers to join records from the write table that have no matching key in the left table are include in the result set?** *[nipu bhai mcq 352]*  
   (a) Left outer join  
   (b) Right outer join  
   (c) Full outer join  
   (d) Half outer join

   answer: b — Right outer join  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Right outer join.** A right outer join keeps every row of the right table, even when the left table has no matching key.

   A *join* combines rows of two tables using a related column (the join key). An *outer join* also keeps the rows that found no partner. The word "right" or "left" tells you **which table is protected**:

   - In `A RIGHT JOIN B`, every row of B (the right table) appears in the result.
   - If a row of B has no match in A, the columns that come from A are filled with `NULL`.

   So "records from the right table that have no matching key in the left table are included" is exactly the definition of a right outer join. (The question says "write table"; it means "right table".)

   ![Venn diagram of A RIGHT JOIN B: the whole of circle B is shaded, including the part that does not overlap A](images/database-sql-right-join-venn.svg)
   *Figure: A RIGHT JOIN B keeps all of B. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) Left outer join keeps unmatched rows of the **left** table, not the right one.
   - (c) Full outer join keeps unmatched rows of **both** tables, which is more than the question describes.
   - (d) There is no "half outer join" in SQL.

   **Remember for the exam**

   | Join | Rows kept |
   |---|---|
   | INNER JOIN | only matching rows |
   | LEFT (OUTER) JOIN | all left rows + matches; NULL for missing right side |
   | RIGHT (OUTER) JOIN | all right rows + matches; NULL for missing left side |
   | FULL (OUTER) JOIN | all rows of both tables |
   | CROSS JOIN | every row paired with every row (Cartesian product) |

   - `A RIGHT JOIN B` gives the same rows as `B LEFT JOIN A`.
   - The keyword `OUTER` is optional: `RIGHT JOIN` = `RIGHT OUTER JOIN`.

   </blockquote>
   </details>

3. **Which SQL JOIN type returns all rows from both tables, joining records where available?** *[nipu bhai mcq 352]*  
   (a) INNER JOIN  
   (b) LEFT JOIN  
   (c) RIGHT JOIN  
   (d) FULL JOIN

   answer: d — FULL JOIN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) FULL JOIN.** A FULL JOIN (FULL OUTER JOIN) returns every row from both tables and pairs them up wherever a match exists.

   A FULL JOIN works like a LEFT JOIN and a RIGHT JOIN done together:

   - Rows that match on the join column are combined into one result row.
   - A left-table row with no match still appears, with `NULL` in the right table's columns.
   - A right-table row with no match still appears, with `NULL` in the left table's columns.

   So nothing from either table is lost. That is what "all rows from both tables, joining records where available" means.

   ![Venn diagram of A FULL JOIN B: both circles A and B are fully shaded](images/database-sql-full-join-venn.svg)
   *Figure: A FULL JOIN B keeps everything in A and everything in B. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) INNER JOIN keeps only the matching rows; unmatched rows of both tables are dropped.
   - (b) LEFT JOIN keeps all rows of the left table only.
   - (c) RIGHT JOIN keeps all rows of the right table only.

   **Remember for the exam**

   - `FULL JOIN` = `FULL OUTER JOIN` (the word OUTER is optional).
   - MySQL has no FULL JOIN keyword; people simulate it with `LEFT JOIN ... UNION ... RIGHT JOIN`.
   - Rows in a FULL JOIN result = matched rows + unmatched left rows + unmatched right rows.
   - In relational algebra the full outer join symbol is ⟗; left is ⟕ and right is ⟖.

   </blockquote>
   </details>

4. **Which JOIN includes all records from both tables, filling NULLs where there are no matches?** *[nipu bhai mcq 352]*  
   (a) INNER JOIN  
   (b) CROSS JOIN  
   (c) FULL OUTER JOIN  
   (d) SELF JOIN

   answer: c — FULL OUTER JOIN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) FULL OUTER JOIN.** It keeps every record of both tables and puts `NULL` wherever a row has no partner in the other table.

   An *outer join* is a join that also keeps rows that did not match. The FULL version protects **both** sides. For example, if table `Student` has a student who takes no course, and table `Course` has a course with no student, a FULL OUTER JOIN still shows both: the student row with `NULL` course columns, and the course row with `NULL` student columns.

   **Why the other options are wrong**

   - (a) INNER JOIN shows only rows that match in both tables. Unmatched rows disappear, so no NULL padding happens.
   - (b) CROSS JOIN pairs every row of one table with every row of the other (Cartesian product). It has no matching condition, so it never fills NULLs.
   - (d) SELF JOIN joins a table to itself (for example, employee with manager in the same table). It is not about keeping unmatched rows.

   **Remember for the exam**

   | Join | Keeps unmatched rows of | NULL padding? |
   |---|---|---|
   | INNER | none | no |
   | LEFT OUTER | left table | yes |
   | RIGHT OUTER | right table | yes |
   | FULL OUTER | both tables | yes |
   | CROSS | (no matching at all) | no |
   | SELF | depends on join used | – |

   - Outer joins are the only joins that create NULL-padded rows.

   </blockquote>
   </details>

5. **What does a CROSS JOIN do?** *[nipu bhai mcq 352]*  
   (a) Matches only the common records  
   (b) Returns Cartesian product of two tables  
   (c) Returns only distinct records  
   (d) Works only on primary keys

   answer: b — Returns Cartesian product of two tables  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Returns Cartesian product of two tables.** A CROSS JOIN pairs every row of the first table with every row of the second table.

   The *Cartesian product* of two sets is the set of all possible pairs. In SQL, if table A has m rows and table B has n rows, `A CROSS JOIN B` returns **m × n** rows. There is no `ON` condition, so nothing is matched or filtered.

   ```sql
   SELECT * FROM Colors CROSS JOIN Sizes;
   -- 3 colors x 4 sizes = 12 rows (every color with every size)
   ```

   This is useful when you really want every combination, such as all color–size options of a shirt.

   **Why the other options are wrong**

   - (a) Matching only common records is what an INNER JOIN does.
   - (c) Removing duplicate rows is the job of `DISTINCT`, not of a join.
   - (d) A CROSS JOIN does not use any key at all, primary or otherwise.

   **Remember for the exam**

   - `SELECT * FROM A, B` (comma in FROM, no WHERE) = `A CROSS JOIN B`.
   - Rows = rows(A) × rows(B); columns = columns(A) + columns(B).
   - A CROSS JOIN followed by a WHERE condition gives the same result as an INNER JOIN.
   - In relational algebra the Cartesian product is written `A × B`, and it is a binary operator.

   </blockquote>
   </details>

6. **Natural join is based on** *[nipu bhai mcq 356]*  
   (a) Primary key only  
   (b) Foreign key only  
   (c) All common attributes  
   (d) No condition

   answer: c — All common attributes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) All common attributes.** A natural join automatically matches rows on **every** column that has the same name in both tables.

   You do not write an `ON` condition in a natural join. The DBMS looks at both tables, finds all columns with the same name, and keeps only the row pairs whose values are equal in **all** of those columns. Each common column appears **only once** in the result.

   ```sql
   -- Employee(emp_id, name, dept_id)   Dept(dept_id, dept_name)
   SELECT * FROM Employee NATURAL JOIN Dept;
   -- matches on dept_id, the only common column
   ```

   **Why the other options are wrong**

   - (a) It does not care whether the common column is a primary key; only the name matters.
   - (b) It also does not require a foreign key. Two columns with the same name are joined even if no key links them.
   - (d) Joining with no condition at all is a CROSS JOIN. (A natural join turns into a cross join only when the tables share no column name.)

   **Remember for the exam**

   - Natural join = equi-join on all same-named columns + remove the duplicate columns.
   - Relational algebra symbol: ⋈ (bow-tie).
   - If no column names are common, natural join behaves like a Cartesian product.
   - Risk: an extra column with the same name (e.g., `name` in both tables) silently becomes part of the join condition.

   </blockquote>
   </details>

7. **In SQL, the JOIN clause is used to:** *[nipu bhai mcq 372]*  
   (a) Combine rows from only two tables based on related columns  
   (b) Delete matching rows in two tables  
   (c) Update matching columns in two tables  
   (d) Combine rows from two or more tables based on related columns

   answer: d — Combine rows from two or more tables based on related columns  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Combine rows from two or more tables based on related columns.** A JOIN brings together rows of different tables by matching a related column, usually a primary key–foreign key pair.

   Relational databases split data into many tables to avoid repetition. A JOIN puts the pieces back together for a query. For example, `Orders` stores `customer_id`, and `Customers` stores the customer's name; a JOIN on `customer_id` shows each order with its customer's name. One query can chain several joins, so **more than two** tables can be combined:

   ```sql
   SELECT o.order_id, c.name, p.product_name
   FROM Orders o
   JOIN Customers c ON o.customer_id = c.customer_id
   JOIN Products  p ON o.product_id  = p.product_id;
   ```

   **Why the other options are wrong**

   - (a) Says "only two tables". A query can join three, four or more tables.
   - (b) Deleting rows is done by `DELETE`, not by JOIN.
   - (c) Changing values is done by `UPDATE`, not by JOIN.

   **Remember for the exam**

   - INNER JOIN – only matching rows.
   - LEFT / RIGHT (OUTER) JOIN – all rows of one side, NULL for missing matches.
   - FULL (OUTER) JOIN – all rows of both sides.
   - CROSS JOIN – every row with every row.
   - SELF JOIN – a table joined with itself.
   - JOIN is part of DML's `SELECT` (DQL); it reads data, it never changes it.
   - Joining n tables needs at least n − 1 join conditions.

   </blockquote>
   </details>

8. **Equivalent replacement of: SELECT name, course_id FROM instructor, teaches WHERE instructor_ID=teaches_ID;** *[nipu bhai mcq clouditorg exam]*  
   (a) Select name,course_id from teaches,instructor where instructor_id = course_id;  
   (b) Select name, course_id from instructor natural join teaches;  
   (c) Select name, course_id from instructor;  
   (d) Select course_id from instructor join teaches;

   answer: b — Select name, course_id from instructor natural join teaches;  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) `Select name, course_id from instructor natural join teaches;`** The original query matches the two tables on their common ID column, and a natural join does exactly that automatically.

   The given query lists two tables in `FROM` and keeps only rows where the instructor's ID equals the teaches ID. That is an *equi-join* (a join with an equality condition). In the textbook schema (Silberschatz), `instructor(ID, name, dept_name, salary)` and `teaches(ID, course_id, sec_id, semester, year)` share only the column `ID`. A NATURAL JOIN joins on all same-named columns, so here it joins on `ID` alone — giving the same rows. Selecting `name, course_id` then gives the same output.

   **Why the other options are wrong**

   - (a) Compares `instructor_id` with `course_id`, which is a wrong condition; an ID will never equal a course code.
   - (c) Reads only `instructor`; `course_id` is not in that table, so it is not equivalent (and fails).
   - (d) A `JOIN` with no `ON` condition is not the same as the filtered query, and it outputs only `course_id`.

   **Remember for the exam**

   - Comma join + `WHERE a.x = b.x` = `INNER JOIN ... ON a.x = b.x`.
   - If `x` is the only common column name, it also equals `NATURAL JOIN`.
   - `JOIN ... USING (x)` is another equivalent form; like a natural join, it shows `x` once.
   - Comma join with **no** WHERE = CROSS JOIN.

   </blockquote>
   </details>

9. **Which of the join operations do not preserve non matched tuples?** *[nipu bhai mcq 741]*  
   (a) Left outer join  
   (b) Right outer join  
   (c) Inner join  
   (d) Natural join

   answer: c — Inner join  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Inner join.** An inner join keeps only the rows that match in both tables, so non-matching (dangling) rows are thrown away.

   *Preserving* a tuple means keeping a row in the result even when it found no partner. Outer joins do that by padding the missing side with `NULL`. An inner join does not: if a row from either table has no match, it is simply not in the output.

   ![Venn diagram of A INNER JOIN B: only the overlapping part of circles A and B is shaded](images/database-sql-inner-join-venn.svg)
   *Figure: INNER JOIN keeps only the overlap of A and B. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) Left outer join preserves the unmatched rows of the left table.
   - (b) Right outer join preserves the unmatched rows of the right table.
   - (d) A plain natural join is also an inner-type join and drops unmatched rows. The textbook answer is still "inner join", because the textbook calls all such non-preserving joins *inner joins*, and natural join is just one special case of them.

   **Remember for the exam**

   | Join | Preserves unmatched rows of |
   |---|---|
   | Inner / natural / equi / theta join | none |
   | Left outer join | left relation |
   | Right outer join | right relation |
   | Full outer join | both relations |

   - Rows that do not take part in a join are called *dangling tuples*.
   - Outer joins were added to SQL so that dangling tuples are not lost.

   </blockquote>
   </details>

10. **In SQL the statement select \\* from R, S is equivalent to** *[nipu bhai mcq 741]*  
   (a) Select \\* from R natural join S  
   (b) Select \\* from R cross join S  
   (c) Select \\* from R union join S  
   (d) Select \\* from R inner join S

   answer: b — Select \\* from R cross join S  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) `Select * from R cross join S`.** Listing two tables with a comma in `FROM`, and giving no `WHERE`, produces their Cartesian product — exactly what CROSS JOIN does.

   The *Cartesian product* pairs every row of R with every row of S. If R has m rows and S has n rows, the result has m × n rows and all columns of both tables. The old comma syntax `FROM R, S` and the newer `FROM R CROSS JOIN S` are two ways of writing the same thing.

   **Why the other options are wrong**

   - (a) NATURAL JOIN keeps only rows that agree on all same-named columns, and shows those columns once. It is a cross join only when R and S share no column name.
   - (c) `UNION JOIN` is not a join in standard SQL use; `UNION` stacks rows of two compatible tables, it does not pair them.
   - (d) INNER JOIN needs a matching condition (`ON ...`); it returns only matched pairs, normally far fewer than m × n.

   **Remember for the exam**

   - `SELECT * FROM R, S;` → m × n rows.
   - `SELECT * FROM R, S WHERE R.a = S.a;` → same as `R INNER JOIN S ON R.a = S.a`.
   - Relational algebra: Cartesian product is `R × S`; join is `R ⋈ S = σ(condition)(R × S)`.
   - Degree (number of columns) of `R × S` = degree(R) + degree(S).

   </blockquote>
   </details>

11. **Consider the following SQL query:** *[nipu bhai mcq 742]*  
   SELECT \*
   FROM R, S;
   Assume R has 5 tuples and S has 4 tuples. How many tuples will the result contain? [nipu bhai mcq 742]

   (a) 5  
   (b) 4  
   (c) 9  
   (d) 20

   answer: d — 20  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 20.** `FROM R, S` with no `WHERE` makes the Cartesian product, so the row count is 5 × 4 = 20.

   The comma in the `FROM` clause pairs every row of R with every row of S. No row is filtered out, because there is no condition.

   Step 1: Rows in R = 5, rows in S = 4.
   Step 2: Each of the 5 rows of R is paired with all 4 rows of S.
   Step 3: Total = 5 × 4 = **20** tuples.

   ```sql
   SELECT * FROM R, S;          -- 20 rows
   SELECT * FROM R CROSS JOIN S; -- same 20 rows
   ```

   **Why the other options are wrong**

   - (a) 5 is only the size of R.
   - (b) 4 is only the size of S.
   - (c) 9 = 5 + 4 adds the tables; that would be the most a `UNION ALL` of two compatible tables could give, not a product.

   **Remember for the exam**

   | Operation on R (5 rows) and S (4 rows) | Result rows |
   |---|---|
   | R × S (cross join) | exactly 20 |
   | R ⋈ S (inner / natural join) | 0 to 20 |
   | R LEFT JOIN S | at least 5 |
   | R ∪ S (union, compatible) | 5 to 9 |
   | R ∩ S | 0 to 4 |

   - Columns of R × S = columns of R + columns of S.

   </blockquote>
   </details>

12. **\*\*Suppose:\*\*** *[nipu bhai mcq 743]*  
   R(A, B, C)
   S(B, C, D)
   Which operation automatically matches tuples based on their common attributes B and C? [nipu bhai mcq 743]

   (a) CROSS JOIN  
   (b) NATURAL JOIN  
   (c) UNION  
   (d) DIFFERENCE

   answer: b — NATURAL JOIN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) NATURAL JOIN.** A natural join finds the columns both relations share — here B and C — and matches tuples on all of them automatically.

   R(A, B, C) and S(B, C, D) have two attribute names in common: **B** and **C**. A natural join keeps a pair of tuples only when `R.B = S.B` **and** `R.C = S.C`. It then shows B and C only once, so the result schema is **(A, B, C, D)**. You never write the condition yourself; the DBMS works it out from the names.

   ```sql
   SELECT * FROM R NATURAL JOIN S;
   -- same as:
   SELECT R.A, R.B, R.C, S.D FROM R JOIN S ON R.B = S.B AND R.C = S.C;
   ```

   **Why the other options are wrong**

   - (a) CROSS JOIN pairs every tuple with every tuple; it matches nothing.
   - (c) UNION stacks tuples of two relations that have the same schema; R and S have different schemas.
   - (d) DIFFERENCE (R − S) returns tuples in R that are not in S; it also needs the same schema and does no matching.

   **Remember for the exam**

   - Natural join = equi-join on **all** common attributes + drop duplicate columns.
   - Result degree = degree(R) + degree(S) − number of common attributes = 3 + 3 − 2 = 4.
   - If there is no common attribute, natural join = Cartesian product.
   - Union, intersection and difference need *union-compatible* relations (same number of attributes with matching domains).

   </blockquote>
   </details>

13. **Cartesian product in relational algebra is** *[nipu bhai mcq 737]*  
   (a) a Unary operator.  
   (b) a Binary operator.  
   (c) a Ternary operator.  
   (d) not defined.

   answer: b — a Binary operator.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) a Binary operator.** The Cartesian product needs two relations as input, so it is a binary operator.

   In relational algebra, an operator is *unary* if it works on one relation and *binary* if it works on two. The Cartesian product, written `R × S`, takes two relations and pairs every tuple of R with every tuple of S. If R has m tuples and S has n tuples, `R × S` has m × n tuples.

   **Why the other options are wrong**

   - (a) Unary operators use only one relation, such as selection (σ), projection (π) and rename (ρ).
   - (c) Relational algebra has no standard ternary (three-input) operator.
   - (d) It is clearly defined; it is one of the basic operators of relational algebra.

   **Remember for the exam**

   | Operator | Symbol | Unary / Binary |
   |---|---|---|
   | Select | σ | unary |
   | Project | π | unary |
   | Rename | ρ | unary |
   | Union | ∪ | binary |
   | Set difference | − | binary |
   | Cartesian product | × | binary |
   | Intersection | ∩ | binary (derived) |
   | Join | ⋈ | binary (derived) |
   | Division | ÷ | binary (derived) |

   - The six *fundamental* operators are σ, π, ρ, ∪, −, ×. Others (∩, ⋈, ÷) can be built from them.
   - Degree of R × S = degree(R) + degree(S); cardinality = |R| × |S|.

   </blockquote>
   </details>

## PL/SQL & Triggers (7)

1. **A trigger is** *[nipu bhai mcq 361]*  
   (a) A statement that enables to start any DBMS  
   (b) A statement that is executed by the user when debugging an application program.  
   (c) A condition the system tests for the validity of the database user.  
   (d) A statement that is executed automatically, by the system as a side effect of a modification to the database.

   answer: d — A statement that is executed automatically, by the system as a side effect of a modification to the database.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A statement that is executed automatically, by the system as a side effect of a modification to the database.** A trigger runs by itself whenever a chosen event, such as an INSERT, UPDATE or DELETE, happens on a table.

   A *trigger* is a small stored program attached to a table (or to the database). You do not call it. The DBMS fires it automatically when its event happens. A trigger has three parts, often called the **ECA** model:

   - **Event** – what wakes it up (e.g., `INSERT` on `Orders`).
   - **Condition** – an optional test (e.g., stock < 10).
   - **Action** – the code that runs (e.g., insert a row into a reorder table).

   Triggers are used for audit logs, keeping summary columns up to date, and enforcing business rules that simple constraints cannot express.

   **Why the other options are wrong**

   - (a) Starting the DBMS has nothing to do with triggers.
   - (b) A trigger is not run by the user, and it is not a debugging tool.
   - (c) Checking whether a user is valid is authentication/authorization, not a trigger's purpose.

   **Remember for the exam**

   - Timing: `BEFORE`, `AFTER`, `INSTEAD OF` (INSTEAD OF is mostly used on views).
   - Level: *row-level* (`FOR EACH ROW`, fires once per affected row) vs *statement-level* (fires once per statement).
   - Events: INSERT, UPDATE, DELETE (DML triggers); CREATE/ALTER/DROP (DDL triggers); LOGON.
   - A trigger is a special kind of stored procedure, but it cannot be called directly and takes no parameters.
   - Old/new row values are read through `OLD`/`NEW` (Oracle, MySQL) or the `deleted`/`inserted` tables (SQL Server).

   </blockquote>
   </details>

2. **The CREATE TRIGGER statement is used to create the trigger. THE ______ clause specifies the table name on which the trigger is to be attached. The ______ specifies that this is an AFTER INSERT trigger.** *[nipu bhai mcq 369]*  
   (a) for insert, on  
   (b) On, for insert  
   (c) For, insert  
   (d) None of the mentioned

   answer: b — On, for insert  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) On, for insert.** In SQL Server's `CREATE TRIGGER`, the `ON` clause names the table, and `FOR INSERT` makes it an AFTER INSERT trigger.

   Here is the shape of a SQL Server (T-SQL) DML trigger:

   ```sql
   CREATE TRIGGER trg_log_new_emp
   ON Employee            -- ON: the table the trigger is attached to
   FOR INSERT             -- FOR INSERT = AFTER INSERT
   AS
   BEGIN
       INSERT INTO EmpLog(emp_id, logged_at)
       SELECT emp_id, GETDATE() FROM inserted;
   END;
   ```

   In SQL Server, `FOR` and `AFTER` mean the same thing: the trigger runs **after** the insert succeeds. So the first blank is `ON` and the second is `FOR INSERT`.

   **Why the other options are wrong**

   - (a) Puts the two clauses in the wrong order; `FOR INSERT` does not name the table.
   - (c) `FOR` alone does not name a table, and `INSERT` alone does not say the timing.
   - (d) Option (b) is correct, so "None" is wrong.

   **Remember for the exam**

   - SQL Server: `CREATE TRIGGER name ON table {FOR | AFTER | INSTEAD OF} {INSERT, UPDATE, DELETE} AS ...`
   - Oracle/MySQL: `CREATE TRIGGER name {BEFORE | AFTER} INSERT ON table FOR EACH ROW ...`
   - SQL Server has no BEFORE trigger; it has AFTER (FOR) and INSTEAD OF.
   - AFTER triggers can be defined only on tables, not on views; INSTEAD OF triggers can be defined on tables and views.

   </blockquote>
   </details>

3. **The variables in the triggers are declared using** *[nipu bhai mcq 369]*  
   (a) –  
   (b) @  
   (c) :  
   (d) /@

   answer: b — @  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) @.** In SQL Server (T-SQL), every local variable — including one inside a trigger — must start with the `@` sign.

   A *variable* is a named place that holds one value while the code runs. In Transact-SQL (Microsoft's SQL language) you create it with `DECLARE`, and its name must begin with `@`:

   ```sql
   CREATE TRIGGER trg_check_salary ON Employee AFTER INSERT AS
   BEGIN
       DECLARE @sal INT;
       SELECT @sal = salary FROM inserted;
       IF @sal < 0
           ROLLBACK TRANSACTION;
   END;
   ```

   You give it a value with `SET @sal = ...` or `SELECT @sal = ...`.

   **Why the other options are wrong**

   - (a) `--` starts a single-line comment in SQL, not a variable.
   - (c) `:` is used for bind variables like `:NEW` and `:OLD` in Oracle triggers, not for declaring variables.
   - (d) `/@` has no meaning in SQL.

   **Remember for the exam**

   - `@name` – local variable (T-SQL); exists only inside its batch, procedure or trigger.
   - `@@name` – system function/global variable, e.g. `@@ROWCOUNT`, `@@ERROR`, `@@IDENTITY`.
   - `#temp` – local temporary table; `##temp` – global temporary table.
   - In MySQL, `@var` is a user-defined session variable; inside procedures you can also `DECLARE var INT` without `@`.
   - Oracle PL/SQL declares variables in a `DECLARE` section with no prefix.

   </blockquote>
   </details>

4. **Which of the following is NOT an Oracle-supported trigger?** *[nipu bhai mcq 369]*  
   (a) BEFORE  
   (b) DURING  
   (c) AFTER  
   (d) INSTEAD OF

   answer: b — DURING  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) DURING.** Oracle triggers can fire BEFORE, AFTER or INSTEAD OF an event; there is no DURING trigger.

   A trigger's *timing* says when its code runs compared with the statement that fired it:

   - **BEFORE** – runs before the INSERT/UPDATE/DELETE. Good for checking or changing the new values (e.g., force a name to uppercase).
   - **AFTER** – runs after the statement has changed the data. Good for audit logs or updating other tables.
   - **INSTEAD OF** – the trigger's code runs *in place of* the statement. Oracle allows it on views, so that you can update a view that is built from several tables.

   Oracle also has *compound triggers* that group several timing points in one trigger, but "DURING" is not a timing keyword anywhere.

   **Why the other options are wrong**

   - (a) BEFORE is a valid Oracle trigger timing.
   - (c) AFTER is a valid Oracle trigger timing.
   - (d) INSTEAD OF is valid in Oracle, used on views.

   **Remember for the exam**

   | DBMS | Timings supported |
   |---|---|
   | Oracle | BEFORE, AFTER, INSTEAD OF (views), compound |
   | SQL Server | AFTER (= FOR), INSTEAD OF |
   | MySQL | BEFORE, AFTER |

   - Row-level trigger: `FOR EACH ROW`; statement-level: fires once per statement.
   - Oracle row triggers read old and new values with `:OLD` and `:NEW`.

   </blockquote>
   </details>

5. **Trigger is special type of ______ procedure.** *[nipu bhai mcq 369]*  
   (a) Stored  
   (b) Function  
   (c) View  
   (d) Table

   answer: a — Stored  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Stored.** A trigger is a special kind of *stored procedure* that the DBMS runs automatically when a database event happens.

   A *stored procedure* is a named block of SQL code saved inside the database so it can be reused. A trigger is also saved inside the database, but it is "special" because of how it runs:

   - A normal stored procedure runs only when someone calls it (`EXEC proc_name` or `CALL proc_name`).
   - A trigger is never called directly. The DBMS fires it when its event happens — an INSERT, UPDATE or DELETE on a table (DML trigger), a CREATE/ALTER/DROP (DDL trigger), or a user login (logon trigger).
   - A trigger takes no parameters and normally returns no value.

   **Why the other options are wrong**

   - (b) A *function* must return a value and is called inside an expression; a trigger does neither.
   - (c) A *view* is a saved query (a virtual table), not a procedure.
   - (d) A *table* stores data; a trigger is code attached to a table.

   **Remember for the exam**

   | Object | Called by | Parameters | Returns |
   |---|---|---|---|
   | Stored procedure | user (EXEC/CALL) | yes | optional (OUT params) |
   | Function | inside a query | yes | must return a value |
   | Trigger | DBMS automatically on an event | no | nothing |

   - Triggers are used for auditing, complex validation and keeping derived data in sync.
   - Too many triggers make DML slower and harder to debug, because work happens "hidden".

   </blockquote>
   </details>

6. **How many types of triggers are present in SQL Server?** *[nipu bhai mcq 369]*  
   (a) 4  
   (b) 5  
   (c) 8  
   (d) 9

   answer: a — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 4.** SQL Server triggers are usually counted as four kinds: DML, DDL, Logon and CLR triggers.

   A trigger is code that SQL Server runs automatically when an event happens. The kinds differ by the event (or the language) they use:

   - **DML triggers** – fire on `INSERT`, `UPDATE` or `DELETE` on a table or view. They come as AFTER (also written FOR) or INSTEAD OF triggers.
   - **DDL triggers** – fire on `CREATE`, `ALTER` or `DROP` and similar schema changes, at database or server level.
   - **Logon triggers** – fire when a user opens a session (the LOGON event), e.g. to limit how many sessions a login may open.
   - **CLR triggers** – a DML or DDL trigger written in a .NET language such as C# instead of T-SQL. CLR = Common Language Runtime.

   Some tutorials (GeeksforGeeks, for example) list only three kinds — DDL, DML and Logon — because a CLR trigger is a DML/DDL trigger written in another language. Since 3 is not an option, the intended answer is 4.

   **Why the other options are wrong**

   - (b), (c), (d) No standard SQL Server classification gives 5, 8 or 9 trigger types.

   **Remember for the exam**

   - DML trigger timings in SQL Server: AFTER (= FOR) and INSTEAD OF. No BEFORE trigger.
   - AFTER triggers: tables only. INSTEAD OF: tables and views.
   - Special tables inside a DML trigger: `inserted` (new rows) and `deleted` (old rows).
   - DDL triggers read event details with the `EVENTDATA()` function.

   </blockquote>
   </details>

7. **Point out the wrong statement.** *[nipu bhai mcq 369]*  
   (a) We can have an INSTEAD OF insert/update/delete trigger on a table that successfully executed.  
   (b) DML Triggers are used to evaluate data after data manipulation using DML statements  
   (c) INSTEAD OF triggers cause their source DML operation to skip  
   (d) AFTER triggers cause their source DML operation to skip

   answer: d — AFTER triggers cause their source DML operation to skip  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) AFTER triggers cause their source DML operation to skip.** This is false: an AFTER trigger runs *after* the INSERT/UPDATE/DELETE has already been done, so the operation is never skipped.

   In SQL Server a DML trigger has one of two timings:

   - **AFTER (or FOR) trigger** – the original statement runs first and changes the table. Then the trigger code runs. The trigger can still undo everything with `ROLLBACK`, but the statement itself is not skipped.
   - **INSTEAD OF trigger** – the original statement is **not** run. Only the trigger's code runs, *in place of* it. The trigger may then do the change in its own way, or not at all.

   So skipping the source operation is the feature of INSTEAD OF, not AFTER.

   **Why the other options are true (so they are not the answer)**

   - (a) True – you can create one INSTEAD OF trigger per INSERT, UPDATE and DELETE on a table, and it runs successfully.
   - (b) True – DML triggers check or react to data after DML statements change it (AFTER triggers do exactly this).
   - (c) True – INSTEAD OF triggers replace the source DML statement, so it is skipped.

   **Remember for the exam**

   | | AFTER / FOR | INSTEAD OF |
   |---|---|---|
   | Source DML runs? | yes, first | no, replaced |
   | Allowed on | tables only | tables and views |
   | How many per action | many | one per INSERT/UPDATE/DELETE |
   | Typical use | audit, cascade updates | make complex views updatable |

   - Both kinds can read the `inserted` and `deleted` pseudo-tables.

   </blockquote>
   </details>

## Indexing & Query Optimization (6)

1. **An index in a database is used to:** *[nipu bhai mcq 370]*  
   (a) Decrease storage space  
   (b) Increase data redundancy  
   (c) Speed up data retrieval  
   (d) Secure the database

   answer: c — Speed up data retrieval  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Speed up data retrieval.** An index is an extra data structure that lets the DBMS find rows quickly, without reading the whole table.

   Think of the index at the back of a book. To find "deadlock", you do not read every page; you look it up in the index and jump to the page number. A database index works the same way. It stores the values of one or more columns in sorted (or hashed) order, each with a pointer to where the full row lives. Without an index, the DBMS must do a *full table scan* — read every row. With an index on the searched column, it can go almost straight to the right rows.

   **Why the other options are wrong**

   - (a) An index uses **extra** disk space; it never saves space.
   - (b) An index is not meant to add redundancy for its own sake; it is a helper structure for faster search.
   - (d) Security comes from users, roles, privileges and encryption, not from indexes.

   **Remember for the exam**

   - Indexes speed up `SELECT`, `WHERE`, `JOIN` and `ORDER BY`, but slow down `INSERT`, `UPDATE` and `DELETE`, because the index must be updated too.
   - Most DBMSs use a **B+ tree** index by default; a **hash** index is good for exact-match (`=`) searches but not for range searches.
   - A primary key automatically gets an index in most DBMSs.
   - Clustered index: rows are stored in index order (only one per table). Non-clustered (secondary): a separate structure with pointers (many per table).
   - Command: `CREATE INDEX idx_name ON Employee(last_name);`

   </blockquote>
   </details>

2. **How many columns are there in Structure of Index?** *[nipu bhai mcq 370]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2.** Each index entry has two fields: the **search key** and the **data reference** (pointer).

   An index is like a two-column table:

   - **Search key** – a copy of the value of the indexed column (for example, a roll number). The keys are kept sorted, so they can be searched fast.
   - **Data reference (pointer)** – the address of the disk block, or the exact record, where the row with that key is stored.

   To find a row, the DBMS searches the small, sorted index for the key, reads its pointer, and jumps directly to the data.

   ![Structure of an index entry: a Search Key field next to a Data Reference field, forming a single index entry](images/database-index-structure-search-key-pointer.webp)
   *Figure: Structure of an index in a database. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (b), (c), (d) A basic index entry stores only the key and the pointer; there are no third, fourth or fifth columns in its structure.

   **Remember for the exam**

   - Index entry = `<search key, pointer>`.
   - Index files are much smaller than data files, so they need fewer disk reads.
   - **Dense index**: one entry for every search-key value. **Sparse index**: entries for only some values (usually one per block).
   - Index access types: point (exact) lookup and range lookup.
   - Index evaluation factors: access time, insertion time, deletion time, space overhead.

   </blockquote>
   </details>

3. **How many indexing methods are there?** *[nipu bhai mcq 370]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4.** The common textbook/quiz list of indexing methods is: **ordered index, primary index, clustering index and secondary index.**

   *Indexing* means building a helper structure that lets the DBMS find records fast. These four methods differ in what the index is built on:

   - **Ordered index** – index entries are kept sorted by the search key, so binary search and range search work.
   - **Primary index** – built on the primary key of a file whose records are physically sorted by that key. It can be dense or sparse.
   - **Clustering index** – built on a non-key field that the file is sorted on; records with the same value are kept together, and the index points to the first block of each group.
   - **Secondary index** – built on a field the file is *not* sorted on (a candidate key or non-key). It must be dense, because records are scattered.

   **Why the other options are wrong**

   - (a) 3 leaves out one of the four methods (some lecture notes skip "ordered" because it is the general idea behind the other three).
   - (c), (d) 5 and 6 are not the standard count.

   **Remember for the exam**

   | Index | Built on | File sorted on that field? | Dense/Sparse |
   |---|---|---|---|
   | Primary | primary key | yes | usually sparse |
   | Clustering | non-key field | yes | sparse |
   | Secondary | any other field | no | dense |

   - A file can have **at most one** primary or clustering index, but **many** secondary indexes.
   - **Multilevel index**: an index on the index, used when the index itself is too big (B/B+ trees are dynamic multilevel indexes).

   </blockquote>
   </details>

4. **Which of the following is the type of primary index?** *[nipu bhai mcq 370]*  
   (a) Dense Index  
   (b) Spare Index  
   (c) Both A and B  
   (d) None of the above

   answer: c — Both A and B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both A and B.** A primary index can be a **dense index** or a **sparse index**. ("Spare" in option (b) is a misprint of "sparse".)

   A *primary index* is built on the primary key of a file that is stored sorted by that key. Because the data is sorted, it can be built in two ways:

   - **Dense index** – one index entry for **every** search-key value in the file. Fastest lookup, but the index is larger.
   - **Sparse index** – index entries for only **some** values, usually the first key of each disk block. To find a key, you locate the largest index entry ≤ the key, go to that block, and scan forward. Smaller index, slightly slower lookup.

   ![Dense index: every record A to H in the data file has its own entry in the index](images/database-dense-index.webp)
   *Figure: Dense index — an index record for every search value. Source: GeeksforGeeks.*

   ![Sparse index: only some records of the data file have an index entry](images/database-sparse-index.webp)
   *Figure: Sparse index — an index record for only some search values. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) and (b) alone are each only half of the answer; both are types of primary index.
   - (d) Since both are valid, "None" is wrong.

   **Remember for the exam**

   - Sparse index works **only** when the data file is sorted on the search key.
   - A secondary index must always be **dense**.
   - Number of entries in a sparse primary index = number of data blocks.
   - Dense = more space, faster search; sparse = less space, a little slower, cheaper to maintain on insert/delete.

   </blockquote>
   </details>

5. **Searches are usually made ___ by sorting the indices.** *[nipu bhai mcq 371]*  
   (a) Slower  
   (b) Dimmer  
   (c) Faster  
   (d) Stopped

   answer: c — Faster  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Faster.** When index entries are kept in sorted order, the DBMS can use binary search or a tree search instead of checking every entry, so searches become faster.

   If an index is unsorted, finding a key means checking entries one by one — a *linear search*, which takes about n steps for n entries. If the index is sorted, the DBMS can use *binary search*: look at the middle, throw away the half that cannot contain the key, and repeat. That takes only about log₂ n steps. For 1,000,000 entries that is roughly 20 steps instead of up to 1,000,000. Sorted order also makes **range queries** (e.g., `salary BETWEEN 30000 AND 50000`) easy, because matching keys sit next to each other.

   **Why the other options are wrong**

   - (a) Sorting makes searches quicker, not slower.
   - (b) "Dimmer" has no meaning in database performance.
   - (d) Sorting never stops a search.

   **Remember for the exam**

   - Ordered (sorted) index → binary search, O(log n); supports range queries.
   - Hash index → about O(1) for exact match, but no range queries.
   - B+ tree index → O(log n), keeps keys sorted in leaves, leaves linked for fast range scans.
   - The cost of keeping an index sorted is paid on every INSERT/UPDATE/DELETE.

   </blockquote>
   </details>

6. **Block size 2048 B, key 12 B, block pointer 8 B. The maximum order p of a B+ tree internal node is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 204  
   (b) 103  
   (c) 102  
   (d) 170

   answer: b — 103  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 103.** An internal node of order p holds p block pointers and p − 1 keys, and all of them must fit in one 2048-byte block, which gives p = 103.

   The *order* p of a B+ tree internal node is the largest number of child (block) pointers the node can hold. A node with p pointers needs p − 1 keys to separate them. So the space rule is:

   $p \times P + (p - 1) \times K \le B$

   where P = block pointer size, K = key size, B = block size.

   Step 1: Put in the values: $8p + 12(p - 1) \le 2048$
   Step 2: Expand: $8p + 12p - 12 \le 2048$
   Step 3: Simplify: $20p \le 2060$
   Step 4: Solve: $p \le 103$, so the largest whole value is **p = 103**.

   Check: 103 × 8 + 102 × 12 = 824 + 1224 = 2048 bytes — fits exactly.

   **Why the other options are wrong**

   - (a) 204 is far too many: 204 pointers and 203 keys need 204 × 8 + 203 × 12 = 4068 bytes, about twice the block size.
   - (c) 102 is what you get if you wrongly use p keys and p pointers: 20p ≤ 2048 → p = 102.
   - (d) 170 = 2048 / 12 counts keys only and ignores pointers.

   **Remember for the exam**

   | Node | Formula | Meaning of order |
   |---|---|---|
   | B+ internal | $p \cdot P + (p-1) \cdot K \le B$ | max child pointers |
   | B+ leaf | $p_{leaf} \cdot (K + P_r) + P \le B$ | max (key, record pointer) pairs |
   | B-tree node | $p \cdot P + (p-1)(K + P_r) \le B$ | keys also carry record pointers |

   - Always take the **floor** of the result.
   - Minimum children of a non-root internal node = ⌈p/2⌉.

   </blockquote>
   </details>

## Data Warehousing & Data Mining (4)

1. **Data warehouse provides** *[nipu bhai mcq 374]*  
   (a) transaction responsiveness.  
   (b) storage, functionality responsiveness to queries.  
   (c) demand and supply responsiveness.  
   (d) storage of transactions.

   answer: b — storage, functionality responsiveness to queries.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) storage, functionality responsiveness to queries.** A data warehouse stores large amounts of integrated, historical data and is built to answer analysis queries quickly.

   A *data warehouse* is a central database that collects data from many operational systems (sales, HR, accounts, etc.), cleans it, and keeps it for years. It is designed for **OLAP** (Online Analytical Processing) — big read-only queries such as "total sales per region per year" — rather than for day-to-day transactions. So what it provides is storage plus fast responses to analytical queries.

   **Why the other options are wrong**

   - (a) Transaction responsiveness (fast small inserts/updates) is the job of an **OLTP** operational database, not a warehouse.
   - (c) Demand and supply responsiveness is a business/economics idea, not a database feature.
   - (d) Storing individual live transactions is again the operational (OLTP) system's role; the warehouse stores cleaned, summarized and historical data.

   **Remember for the exam**

   | | OLTP (operational DB) | OLAP (data warehouse) |
   |---|---|---|
   | Purpose | run daily business | analysis, decision support |
   | Data | current, detailed | historical, summarized |
   | Operations | many small INSERT/UPDATE | large read-only queries |
   | Design | normalized (3NF) | star / snowflake schema |
   | Users | clerks, apps | managers, analysts |

   - Data enters a warehouse through **ETL** (Extract, Transform, Load).
   - A small subject-specific warehouse is a **data mart**.

   </blockquote>
   </details>

2. **Huge collection of data from many sources is called** *[nipu bhai mcq clouditorg exam]*  
   (a) Data Management  
   (b) Data Mining  
   (c) Data Warehouse  
   (d) Both B and C

   answer: c — Data Warehouse  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Data Warehouse.** A data warehouse is a huge, central collection of data gathered and integrated from many different sources.

   Organizations have many separate systems — sales, inventory, payroll, websites, flat files. A *data warehouse* pulls data from all of them through an **ETL** process (Extract the data, Transform it into one clean format, Load it), and stores it in one place for analysis. Tools such as OLAP, data mining and reporting then work on top of it.

   ![Data warehouse architecture: several operational systems and flat files feed an ETL step, which loads a central data warehouse used by OLAP, data mining and reporting tools](images/database-data-warehouse-architecture.webp)
   *Figure: Data warehouse architecture. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Data management is the general activity of handling data, not the name of a collection.
   - (b) Data mining is a **process** that finds patterns in data; it is not the collection itself.
   - (d) Since data mining is not the collection, "Both B and C" is wrong.

   **Remember for the exam**

   - Data warehouse = **subject-oriented, integrated, time-variant, non-volatile** collection (Bill Inmon, "father of data warehousing").
   - Ralph Kimball is known for the dimensional (star schema) approach.
   - **Data mart** – a smaller warehouse for one department.
   - **Data lake** – stores raw data of any format (structured and unstructured).
   - ETL order: Extract → Transform → Load.

   </blockquote>
   </details>

3. **Used to extract/filter information from data warehouse** *[nipu bhai mcq clouditorg exam]*  
   (a) Data redundancy  
   (b) Data recovery tool  
   (c) Data mining  
   (d) Both B and C

   answer: c — Data mining  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Data mining.** Data mining is the process of digging through the large data stored in a data warehouse to extract useful patterns and information.

   *Data mining* uses statistics and machine-learning methods to find hidden, useful knowledge in large data sets — for example, "customers who buy bread often also buy butter". The data warehouse supplies the clean, integrated data; data mining is the tool that pulls information out of it. Data mining is one step in **KDD** (Knowledge Discovery in Databases).

   **Why the other options are wrong**

   - (a) Data redundancy means the same data stored more than once; it is a problem, not an extraction method.
   - (b) A data recovery tool restores lost or damaged data after a failure; it does not find information.
   - (d) Since (b) is wrong, "Both B and C" is wrong.

   **Remember for the exam**

   | Technique | What it finds | Example algorithm |
   |---|---|---|
   | Classification | assigns items to known classes | decision tree, Naive Bayes |
   | Clustering | groups similar items (no labels) | k-means |
   | Association rules | items that occur together | Apriori |
   | Regression | predicts a number | linear regression |
   | Outlier detection | unusual records | fraud detection |

   - KDD steps: data cleaning → integration → selection → transformation → **data mining** → pattern evaluation → knowledge presentation.
   - Data mining is also called *knowledge discovery*.

   </blockquote>
   </details>

4. **Data warehouse is** *[nipu bhai mcq 754]*  
   (a) The actual discovery phase of a knowledge discovery process  
   (b) The stage of selecting the right data for a KDD process  
   (c) A subject-oriented integrated time variant non-volatile collection of data in support of management  
   (d) None of these

   answer: c — A subject-oriented integrated time variant non-volatile collection of data in support of management  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A subject-oriented integrated time variant non-volatile collection of data in support of management.** This is Bill Inmon's classic definition of a data warehouse.

   Each word of the definition has a meaning that exams ask about:

   - **Subject-oriented** – data is organized around main business subjects (customer, product, sales), not around daily applications.
   - **Integrated** – data from many sources is cleaned and put into one consistent format (same units, codes and names).
   - **Time-variant** – it keeps history (often 5–10 years), and every record is linked to a time period.
   - **Non-volatile** – once loaded, data is not updated or deleted in normal use; it is only loaded and read.
   - **In support of management** – its purpose is decision support (DSS), not running transactions.

   **Why the other options are wrong**

   - (a) The "actual discovery phase" of the KDD process is **data mining**, not the warehouse.
   - (b) Choosing the right data for KDD is the **data selection** step of KDD.
   - (d) Option (c) is correct, so "None of these" is wrong.

   **Remember for the exam**

   - Bill Inmon – "father of the data warehouse"; top-down approach (enterprise warehouse first, then data marts).
   - Ralph Kimball – bottom-up approach (data marts first) using star schemas.
   - **Fact table** holds measures (sales amount); **dimension tables** hold descriptions (time, product, store).
   - Star schema: one fact table with denormalized dimensions; snowflake schema: dimensions normalized further.
   - OLAP operations: roll-up, drill-down, slice, dice, pivot.

   </blockquote>
   </details>
