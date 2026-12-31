<!-- TOC START -->
**Table of Contents** — 20 subtopics · 371 questions

- [SQL Queries (116)](#sql-queries-116)
  - [SQL Query Writing Practice (101)](#sql-query-writing-practice-101)
  - [SQL Output Analysis & Query Tracing (9)](#sql-output-analysis--query-tracing-9)
  - [Views, DDL & Relational Algebra Concepts (6)](#views-ddl--relational-algebra-concepts-6)
- [Keys in DBMS (38)](#keys-in-dbms-38)
- [DBMS Architecture & Features (30)](#dbms-architecture--features-30)
  - [DBMS Fundamentals & Advantages (17)](#dbms-fundamentals--advantages-17)
  - [Database Administrator Roles & Responsibilities (6)](#database-administrator-roles--responsibilities-6)
  - [DBMS Architecture (3-Tier, Client-Server, Data Independence, Schema) (4)](#dbms-architecture-3-tier-client-server-data-independence-schema-4)
  - [Table vs View & Materialized View (3)](#table-vs-view--materialized-view-3)
- [ER Diagram & Database Design (30)](#er-diagram--database-design-30)
- [Normalization & Database Design (25)](#normalization--database-design-25)
  - [Normalization Concepts (1NF/2NF/3NF/BCNF, Functional Dependency) (24)](#normalization-concepts-1nf2nf3nfbcnf-functional-dependency-24)
  - [Off-topic / Misplaced (duplicate ER-diagram question) (1)](#off-topic--misplaced-duplicate-er-diagram-question-1)
- [SQL Commands (DDL, DML, DCL, TCL) (25)](#sql-commands-ddl-dml-dcl-tcl-25)
- [Transaction Management & ACID Properties (23)](#transaction-management--acid-properties-23)
- [Relational Data Model & ER Relationships (17)](#relational-data-model--er-relationships-17)
- [Data Warehousing, Data Mining & Business Intelligence (13)](#data-warehousing-data-mining--business-intelligence-13)
- [Indexing & Query Optimization (B-Tree, B+ Tree) (11)](#indexing--query-optimization-b-tree-b-tree-11)
- [Database Backup & Disaster Recovery (9)](#database-backup--disaster-recovery-9)
- [PL/SQL & Database Triggers (9)](#plsql--database-triggers-9)
- [SQL Joins & Operations (8)](#sql-joins--operations-8)
- [Distributed & Parallel Databases (5)](#distributed--parallel-databases-5)
- [Database Design & Data Types (3)](#database-design--data-types-3)
- [NoSQL, NewSQL & Modern Databases (3)](#nosql-newsql--modern-databases-3)
- [Database Connectivity (JDBC) (2)](#database-connectivity-jdbc-2)
- [Relational Keys (Candidate, Super, Primary, Foreign Key) (2)](#relational-keys-candidate-super-primary-foreign-key-2)
- [Indexing in DBMS (1)](#indexing-in-dbms-1)
- [Keys, Constraints & Database Objects (1)](#keys-constraints--database-objects-1)

<!-- TOC END -->

---

# SQL Queries (116)

## SQL Query Writing Practice (101)

### 1. Write an SQL query to retrieve employees whose salary is greater than the average salary of their respective department from an employees table (Columns: employee_id, name, salary, department). *[Combined Bank Assistant Network Engineer 16-10-2026]*

### 2. Consider a database table named Student with the following attributes: student_name (name of the student), gender (gender, M or F), class_code (class identifier) and test_score (marks obtained in the test). *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*
(i) Retrieve all details of male students who were absent from the test. (ii) Retrieve the names and marks of all students who passed the examination, considering that a student passes if test_score > 40. (iii) Display the minimum, average and maximum test scores for each class.

    ```
       Student (student_name, gender, class_code, test_score)
    ```

### 3. Consider the following relation: **Employee(EmpID, Name, Department, Salary)**. Write an SQL query to retrieve the **Department**, the **total number of employees**, and the **average salary** for each department. The output should display one record for each department. [SO IT 25-07-2026]

### 4. Given the Student and Course tables: *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*
a. Find student information. b. Find the courses and the number of students where enrollment is less than or equal to 30.

### 5. Consider a STUDENTS table with the following attributes: StudentID, Name, Department, Marks (10 Marks)
   * **I.** Write an SQL query to display only StudentID, Name, and Marks for students scoring more than 80 marks.
   * **II.** Write an SQL query to count how many students scored more than 80 marks in each Department. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

### 6. SUM, Avg, Max these function are subnet of __________ function. *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1452 (ET: N/A)]*

### 7. Write SQL code to get duplicate names from employee table. *[BCC Assistant Programmer 18.10.2025 CMPCT 1442 (ET: BCC)]*

### 8. Write an SQL query to get duplicate names from the employee table. *[BCC Assistant Programmer/Technical Writer 18.10.2025 BTBX 242]*

### 9. Database Query related problem. *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1453 (ET: N/A)]*

### 10. Consider the following relation:

**Write an SQL query to display the region, average sale amount, and total number of sales for each region where: The average sale amount exceeds BDT 50,000 and the total number of sales in that region is at least 5.** *[Combined Bank Senior Officer (IT) 17.10.2025 CMPCT 1425 (ET: E-Zone)]*

### 11. Write an SQL query to find duplicate names in the employee table. *[BBA Assistant Programmer 12.07.2025 CMPCT 1433 (ET: BUET)]*

### 12. SQL to find duplicate names from employee Table. *[Bangladesh Bridge Authority Assistant Programmer 12.07.2025 BTBX 91 (ET: IBA)]*

### 13. From an Employee table. Write SQL statement according to the following question:
   **(a) Find out the employees who join the same date:** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 CMPCT 1438 (ET: BUET)]*
   **(b) Find those employees whose salary greater than 8,000 and Less than 25,000** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 CMPCT 1439 (ET: BUET)]*

### 14. Consider the following database schema, find out the employees whose manager's region is same as the employee working under him. *[DPDC Assistant Manager (ICT) 27.06.2025 CMPCT 1363 (ET: BUET)]*
```sql
REGIONS (REGION_ID, REGION_NAME)
COUNTRIES (COUNTRY_ID, COUNTRY_NAME, REGION_ID)
LOCATIONS (LOCATION_ID, STREET_ADDRESS, POSTAL_CODE, CITY, STATE_PROVINCE, COUNTRY_ID)
DEPARTMENTS (DEPARTMENT_ID, DEPARTMENT_NAME, MANAGER_ID, LOCATION_ID)
EMPLOYEES (EMPLOYEE_ID, FIRST_NAME, LAST_NAME, EMAIL, PHONE_NUMBER, HIRE_DATE, JOB_ID, SALARY, COMMISSION_PCT, MANAGER_ID, DEPARTMENT_ID)
JOB_HISTORY (EMPLOYEE_ID, START_DATE, END_DATE, JOB_ID, DEPARTMENT_ID)
JOBS (JOB_ID, JOB_TITLE, MIN_SALARY, MAX_SALARY)
```

### 15. Given two tables:

**a) Write an SQL query to retrieve all student names, their courses, and grades.**
**b) Write an SQL query to retrieve names of students who obtained grade 'A'.** *[BUET Assistant Programmer 21.06.2025 CMPCT 1434 (ET: BUET)]*

### 16. Write down the Query for the following table? *[DESCO Sub-Assistant Engineer 20.06.2025 CMPCT 1361 (ET: BUET)]*

| StudentID | StudentName | Age | Department |
|---|---|---|---|
| 1 | Alice | 20 | CSE |
| 2 | Bob | 22 | EEE |
| 3 | Charlie | 21 | CSE |
| 4 | David | 23 | BBA |

* **(i) Shows only students in the CSE department.**
* **(ii) Shows all students sorted by age (highest first).**
* **(iii) Shows how many students are in each department.**

### 17. (b) Consider the following database schema *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 74 (ET: BPSC)]*
employee (employee_name, street, city) works (employee_name, company_name, salary) company (employee_name, city) Write the SQL commands to perform the following operations: (i) Find the names of all employees who live in the city 'Dhaka'. (ii) Find the names of all employees whose salary in greater than BDT 1,00,000. (iii) Find the names of all employees who live in 'Dhaka' and whose salary in less than 1,00,000.

### 18. Consider the following database schema- *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1350 (ET: N/A)]*
```sql
employee (employee_name, street, city)
works (employee_name, company_name, salary)
company (employee_name, city)
```
**Write the SQL commands to perform the following operations:**
 * **(i) Find the names of all employees who live in the city 'Dhaka'.**
 * **(ii) Find the names of all employees whose salary in greater than BDT 1,00,000.**

### 19. Given a Patient table in a hospital database below. *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 CMPCT 1340 (ET: N/A)]*

| Patient_ID | Disease_Name |
|---|---|
| 1 | Covid-19 |
| 2 | Dialysis |
| 3 | Covid-19 |
| 4 | Dengue |

Write down an SQL query to display the total number of patients under each disease category.

### 20. SQL Query: Find department name and Average salary form 2 table Department and Employee....... *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 CMPCT 1334 (ET: BUET)]*
   Department table
   Department (dept_id, dept_name)
   Employee table
   Employee (emp_id, emp_name, salary, dept_id)

### 21. SQL Query..... *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 CMPCT 592 (ET: BUET)], [RAKUB Assistant Network System Engineer 03.11.2023 CMPCT 553 (ET: BIBM)], [BREB Assistant Programmer (AP) 21.02.2025 CMPCT 1335 (ET: N/A)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 CMPCT 763 (ET: N/A)]*

### 22. SQL OUTPUT Problem: Find Employee salary from a table where salary more than 5000. *[BCIC Assistant Programmer 14.02.2025 CMPCT 1328 (ET: BUET)]*

### 23. EMPLOYEES (Emp_ID, Emp_Name, Manager_ID, Dept_ID);
   **DEPARTMENTS (Dept ID, Salary, Dept Name, Emp_ID);**
   * **(a) Find out the names of the manager for each employee:**
   * **(b) Sort the employees total salary of each department based on salary in descending order.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 CMPCT 431 (ET: BUET)]*

### 24. Consider that you are given a database of a 'Pet Society' with the following relations.
   * **Animals(*ID*: integer, *Name*: string, *PrevOwner*: string, *DateAdmitted*: date, *Type*: string)**
   * **Adopter(*PSIN*: integer, *Name*: string, *Address*: string, *OtherAnimals*: integer)**
   * **Adoption(*AnimalID*: integer, *PSIN*: integer, *AdoptDate*: date, *chipNo*: integer)**
   **Give a sql query that list total number of adoptions on June 30, 2024 for each animal type.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 CMPCT 429 (ET: BIBM)]*

### 25. Given Four table:
   * **Employee (empno(PK), empname, monthlysalary, deptno, mqrnd(FK))**
   * **Department(deptno, deptname, deptlocation)**
   * **Course(erscode(pk) erd dese, ers category, ers duration)**
   * **Offering (of begingate, erscode fk, offeringlocation, empno fk)**
   **Write query for:**
   * **(a) Find Departments with Average Monthly Salary Greater than 1000.**
   * **(b) Find Courses with More Than 2 Offerings.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 CMPCT 1456 (ET: BUET)]*

### 26. Find sname who supplies pname=“wheel” with minimum price: *[Titas Gas Assistant Engineer (CSE) 24.05.2024 CMPCT 418 (ET: BUET)]*
* **Catalog** (sid, pid, price)
* **Supplier** (sid, sname, address)
* **Product** (pid, pname, etc)

### 27. Let a database has two tables, Customers and Orders. The following figure shows the partial data of these two tables. Based on this partial data, explain Inner, Left, Right and Full join. Show the result set of each join operation. *[Combined Bank Senior Officer (IT) 17.05.2024 (ET: BIBM)]*

**Table: Customers**
| ID | First name |
|---|---|
| 1 | Rahim |
| 2 | Karim |
| 3 | Belal |
| 4 | Rony |
| 5 | Helal |

**Table: Orders**
| Order id | Amount | Customer id |
|---|---|---|
| 1 | 200 | 10 |
| 2 | 500 | 3 |
| 3 | 300 | 6 |
| 4 | 800 | 5 |
| 5 | 150 | 8 |

*[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 335 (ET: BIBM)]*

### 28. There are Given 4 tables, Customer, Products, Order, Order Details of Ecommerce company. From the relation find out the following queries. *[BR-Powergen Assistant Engineer 29.03.2024 BTBX 387 (ET: BUET)]*
__Customer Table:__

__Column Name__

__Data Type__

customer_id

INT

first_name

VARCHAR

last_name

VARCHAR

email

VARCHAR

__Products Table:__

__Column Name__

__Data Type__

product_id

INT

product_name

VARCHAR

price

DECIMAL

__OrderDetails Table:__

__Column Name__

__Data Type__

order_id

INT

product_id

INT

quantity

INT

__Order Table:__

__Column Name__

__Data Type__

order_id

INT

customer_id

INT

order_date

DATE

order_type

CHAR

monetary_value

DECIMAL

i) Find first name of all customer whose order type is as ‘B’ on March 15, 2024. ii) Find total sum of monetary money of order between March 01, 2024 and march 15, 2024.

### 29. Query's: Employee & department table given-
   * **(i) Write the employee name who got same salary named Rahim but not same job of Rahim.**
   * **(ii) Write the employee's name who's average salary is more than company's average salary** *[BGDCL Assistant Manager (CSE) 15.03.2024 CMPCT 380 (ET: BUET)]*

### 30. Answer the following Questions *[NSDA Programmer 10.03.2024 BTBX 376 (ET: NSDA)]*
a) Write a SQL Query to find the duplicate phone number of employee table. b) Write a SQL query to find the Second largest salary from Employee table.

### 31. Consider the following schema: *[North-West Power Generation Company Limited Assistant Manager (ICT) 24.02.2024 BTBX 371-372 (ET: BUET)]*
Product(pid, name, price, category, maker_cid) Purchase(buyer-ssn, seller-ssn, store, pid) Company(cid, name, stock_price, country) Person(ssn, name, phone_number, city) In purchase: buyer-ssn, seller-ssn are foreign keys in person, pid is foreign key in Product; In Product maker-cid is a foreign key in Company. Write the following queries in SQL: (a) Find names of people who bought American Products. (b) Find total numbers and sum of products that are sold in the city where they are manufactured.

### 32. Database query: *[Dutch Bangla Bank MTO Card Operation 16.02.2024 (ET: BUET)]*
   * **(i) Group by**
   * **(ii) Average Salary** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 299 (ET: BIBM)]*

### 33. 6.4 Consider the following relation: Employee(EmpID, Name, Department, Salary). Write an SQL query to retrieve the Department, the total number of employees, and the average salary for each department. The output should display one record for each department. *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

### 34. Suppose we have a relational database with five tables. table key Attributes S(sid, A) Sid T(tid, B) Tid U(uid, C) Uid R(sid, tid, D) sid, tid Q(tid, uid, E) tid, uid Here R implements a many-to-many relationship between the entities implemented with tables S and T, and Q implements a many-to-many relationship between the entities implemented with tables T and U.
   **(A) Write an SQL query that returns all records of the form sid, uid where sid is the key of an S- record and uid is the key of a U-record and these two records are related through the relations R and Q. Use SELECT and not SELECT DISTINCT in your query.**
   **(B) Write an SQL query that returns records of the form A, C where the A-value is from an S- record and the C-value is from a U-record and these two records are related through the relations R and Q. Use SELECT and not SELECT DISTINCT in your query.** *[Combined Bank Assistant Programmer 09.06.2023 CMPCT 496 (ET: N/A)]*

### 35. Employee Salary sql query a. Sum b. Avg. C. Employee_Name all 2nd letter 'a'...... *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 CMPCT 508 (ET: N/A)]*

### 36. Write following EMPLOYEE database table write an SQL query to find employee who work is a department where the average salary is lower then the average salary all the department...... *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 452 (ET: BUET)]*

### 37. Consider the two schema employees (id, first_name, last_name, designation, oining_date, salary, dept_id) and department (dept_id, dept_name). Where detp_id is forgeign key. Find the first_name and department name whose salary is maximum. *[BIWTA Assistant Engineer (CSE) 24.02.2023 CMPCT 459 (ET: BUET)]*

### 38. Suppose that we have a relational database with the following table. Underlined one represent primary key
   **Movies (\underline{\text{mid}}, title, year)**
   **People (\underline{\text{pid}}, name)**
   **Genres (\underline{\text{gid}}, genre)**
   **HasRole (\underline{\text{pid}, \text{mid}}, role)**
   **Has Genre (\underline{\text{gid}, \text{mid}})**
   **Write a SQL query to return the number of movies that are romantic comedies.** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 436 (ET: BIBM)]*

### 39. SQL query for employee table. (Approximate) *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 CMPCT 476 (ET: N/A)]*

### 40. অথবা, নিম্নোক্ত টেবিলগুলো হতে (ক), (খ) এবং (গ) এর উত্তর দিন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 627 (ET: N/A)]*
   Restaurant (rid, rname, rcity, phone, seat-capacity)
   Dishes (did, dname, dtype)
   Customer (cid, cname, ccity)
   Serves (rid, did)

   **(ক) যে যে রেস্টুরেন্টগুলো ‘Burger’ পরিবেশন করে সেগুলোর নাম খুঁজে বের করার জন্য SQL Query লিখুন। (খ) ‘Ziman’ নামক একজন Customer যে যে খাবারগুলো অ্যালার্জি সংক্রান্ত সমস্যা এড়িয়ে খেতে পারেন তার তালিকা তৈরি করুন। (গ) যে যে খাবারগুলো ঢাকার সকল রেস্টুরেন্টে পাওয়া যায় তার তালিকা তৈরি করুন।**

### 41. Write a SQL query to find same salary but job not same? *[BIWTA; Assistant Programmer 25.11.2022 CMPCT 763 (ET: N/A)]*

### 42. Employee Table টেবিল হতে যে সকল কর্মচারীদের বেতন 30000 টাকার বেশি তাদের নাম পদবী আলাদা করার SQLCommand লিখুন। *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 CMPCT 699 (ET: DPI)]*

### 43. SQL query from a given table. *[BICIC Assistant Programmer 2022 CMPCT 634 (ET: BUET)]*

### 44. Employee table হতে Employee_id, Employee কে খোঁজে বের করার SQL Command লিখ যাদের গড় salary 2000 উপরে। *[BTCL Junior Assistant Manager 2022 CMPCT 641 (ET: BUET)]*

### 45. There are two tables like Employees (Employee_ID, First_name, Last_name, Email, Phone_number, Hire_date, Job_Id) and Departments (Department_Id, Department_name, Manager_Id, Location_Id). Now, write a query to find the name (first_name, last_name), Department Id and name of all the employees. *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 CMPCT 718 (ET: N/A)]*

### 46. For employee table: (a) Write a SQL query to find those employees who earn more than the average salary. Return employee ID, first name, last name. (b) Write a SQL query to find those employees who earn the highest salary in a department. Return department ID, employee name, and salary. *[CAAB Programmer 2022 CMPCT 722 (ET: N/A)]*

### 47. Write down the SQL command into the following two: (a) Find out the all information of employees from emp_info table. Where employee's salary is more than 20,000 and city is Dhaka. (b) Update employee name ‘Mr.X’ in emp_info, whose epm_id is 2. *[NWPGCL Junior Assistant Manager (IT) 2022 CMPCT 730 (ET: N/A)]*

### 48. Write down the equivalent SQL from following relational algebra. [full question not collected] *[Pubali Bank Limited; Assistant Engineer (SD) 2022 CMPCT 760 (ET: N/A)]*

### 49. Given Table: Project (Project_id, Project_name, Manager_name) Location (location_id, Location_name, project_id) Employee (Employee_id, Employee_Name, Location_id, Joning date, Salary) Write a query to show project_name, Location_name, Total_salary of each projects employee who joined before ‘January 2021’. *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 CMPCT 868 (ET: BUET)]*

### 50. DB schema: book (book_id, book_title, book_type, publication_name) author (book_name, author_name) publicher (publication_name, publication_address, est_year) copies (book_id, branch_name, no_of-copies) [database query লিখতে আসছিল] *[RAKUB Maintenance Engineer (PO) 05.10.2021 CMPCT 857 (ET: N/A)]*

### 51. (c) In a SQL query, while performing string matching when do we use operator and when we use LIKE operator? Give examples. *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 803 (ET: N/A)]*

### 52. Write SQL command from the following tables. Employee (ename, street, city) Works (ename, cname, salary, joindate) Company (cname, city) Manages (ename, mname) (a) Find name, street, city who work for First Corporation Bank and earn more than 30000 (b) Find name of all employees, who live in the same city and company for which they work. (c) Give all employees of First Century Bank 10 percent salary raise (d) Find the company with payroll less than 100000. *[6 Banks & Financial Institutions Assistant Programmer 2021 CMPCT 835-836 (ET: N/A)]*

### 53. (i) SQL Query for finding Dept names for departments Find out the employees whose salaries are greater than the salaries of their managers. *[NESCO Assistant Manager (ICT) 2021 CMPCT 907 (ET: BUET)]*

### 54. Two SQL query from given table (date and join related). *[Sonali Bank Ltd. Officer IT 2021 CMPCT 910 (ET: N/A)]*

### 55. emp [e_id, e_name, dept_id, salary, DOB], dept [dept_id, city, dept_name]; প্রত্যেকটি Department এর নাম এবং ঐ Department এর employee দের গড় Salary দেখার SQL Query লিখ। *[NESCO Junior Assistant Manager (ICT) 2021 CMPCT 911 (ET: BUET)]*

### 56. Below tables are given, Employee (employee_id, name, salary, department) Leave (employee_id, date, reason, no_leaves) Holiday (Date, description) (i) Write mapping cardinality between 'Employee' and 'Holiday' table. (ii) Write query to show all employee's leave count. (iii) Write query to show employees who are in 'HR' department and have taken at least 5 leaves. *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 928 (ET: CTI)]*

### 57. Find the Query for the Instructor table a. Find the average salary of instructors in each department. b. Find the names and average salaries of all departments whose average salary is greater than 42000. c. Find names of instructors with salary greater than that of some (at least one) instructor in the CSE department. *[NRCC Assistant Programmer 2021 CMPCT 930 (ET: N/A)]*

### 58. Consider the following relational database schema consisting of the four relation schemas: passenger (pid, ppname, pgender, pcity) agency (aid, aname, acity) flight (fid, fdate, time, src, dest) booking (pid, aid, fid, fdate) a) Get the complete details of all flights to New Delhi b) Get the details about all flights from Chennai to New Delhi. *[SGFL Assistant General Engineer 2021 CMPCT 936 (ET: BUET)]*

### 59. ৫. সম্পূর্ণ টেবিলের ডেটা প্রদর্শন এর জন্য কোনটি ব্যবহার করা হয়? *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 CMPCT 941 (ET: N/A)]*

### 60. Write a SQL query to find those employees who report that manager whose first name is ‘abc’. Return first name, last name, employee ID and salary. *[PGCL Sub Assistant Engineer (CSE) 2021 CMPCT 947 (ET: BUET)]*

### 61. Given a database schema and worker table with fully code: Now writes SQL Query from the following questions. *[DPDC ( Technical part) Junior Assistant Manager (ICT) 2020 CMPCT 975 (ET: BUET)]*

### 62. (b) SQL Query: commission greater than 10% *[National University Assistant Programmer 2020 CMPCT 976 (ET: DU)]*

### 63. (c) Remove duplicate data from table *[National University Assistant Programmer 2020 CMPCT 976 (ET: DU)]*

### 64. What is the full meaning of SQL? List of the aggregate function. Write SQL Query of a table and its output. *[Combined 4 Banks Assistant Programmer 2020 CMPCT 1002-1003 (ET: DU)]*

### 65. Query to find out even number from given table. *[RAKUB Assistant Database Administrator 2020 CMPCT 1014 (ET: E-Zone)]*

### 66. How to copy from Parent table to Child Table with 1 column dividing into 3 different columns? *[RAKUB Assistant Database Administrator 2020 CMPCT 1014-1015 (ET: E-Zone)]*

### 67. Design and Queries from HR schema. (i) Display details of jobs where the minimum salary is greater than 10000. (ii) Display the first name and join date of the employees who joined between 2002 and 2005. (iii) Display first name and join date of the employees who is either IT Programmer or Sales Man. (iv) Display first name, salary, commission pct, and hire date for employees with salary less than 10000. (v) Display job Title, the difference between minimum and maximum salaries for jobs with max salary in the range 10000 to 20000. (vi) Display first name, salary, and round the salary to thousands. (vii) Display employees where the first name or last name starts with S. (viii) Display details of the employees where commission percentage is null and salary in the range 5000 to 10000 and department is 30. (ix) Display first name and date of first salary of the employees. (x) Display first name and last name after converting the first letter of each name to upper case and the rest to lower case. *[RAKUB Assistant Database Administrator 2020 CMPCT 1016-1017 (ET: E-Zone)]*

### 68. Query for retrieving UNCOMMON Name from Name column of two given tables. *[RAKUB Assistant Database Administrator 2020 CMPCT 1017 (ET: E-Zone)]*

### 69. Employee টেবিল থেকে যেসকল Employee এর Salary 25000 থেকে 50000 এর মধ্যে এবং Designation হচ্ছে officer এবং City হচ্ছে Dhaka তাদের দেখার জন্য SQL টেবিল দেখান। *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1042 (ET: DPI)]*

### 70. Design a database of student with the gpa of a university. Find the top 10% gpa holder from the different department of the university. *[Combined 5 Banks Assistant Maintenance Engineer 2019 CMPCT 1055 (ET: AUST)]*

### 71. (খ) SQL ব্যবহার করে Student নামে একটি টেবিল তৈরি করুন। টেবিলে Std-id, Std-name, Std-address এবং GPA নামে চারটি field থাকবে। Student টেবিল হতে যে সকল ছাত্রের ফলাফল GPA-5 তাদের সকল রেকর্ড দেখানোর জন্য SQL Query লিখুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1097 (ET: N/A)]*

### 72. There is a student table: Student (s_id, name, gender, age, phone, department, cgpa) find a query to get each department maximum CGPA of student. Which student gets highest cgpa in maximum of each department? *[DESCO Assistant Engineer (CSE) 2019 CMPCT 1118 (ET: BUET)]*

### 73. Given two tables are employee (id, name, salary, dept_id) and department (dept_id, dept_name), write SQL to find MAX salary and average salay of specific department. *[DESCO Sub-Assistant Engineer (CSE) 2019 CMPCT 1121 (ET: BUET)]*

### 74. একটি Branch Employee Table; Employee (ID, name, salary); এখন নতুন sub branch তৈরি করার যুক্তিক command লিখুন যার branch name একই হবে এবং Employee এর min ও avg salary বের করুন। *[NPCBL Junior Technical Engineer 2019 CMPCT 1148 (ET: BUET)]*

### 75. Write an SQL Query for 2nd highest score for the table T. *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1152 (ET: KUET)]*

### 76. Write the SQL from employee table where average salary of all employee is greater than the salary of each department. Employee (emp_Id, emp_name, salary, city, dept_name). *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 CMPCT 1161 (ET: BUET)]*

### 77. Write a query to select top 10% row from grade table. *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 CMPCT 1162 (ET: N/A)]*

### 78. Three table are given: Customer (cust_id, Name, Address, Sales_id), Order (Order_id, cust_id, Date, sales_id), Salesman (Sales_id, commission) *[Palli Sanchay Bank Assistant Database Administrator 2018 CMPCT 1170 (ET: N/A)]*
   (i) Find the customer details for those salesman get commission greater than 12% commission.
   (ii) Count the salesman by their order_id and date.

### 79. Suppose you've two table (Employee, Department) in a Database and Employee table three cell (emp_name, dept_id, salary) also Department table two cell (dept_id, dept_name), now update the salary 10% increase value from Department table. Give the appropriate example. *[Pubali Bank Ltd. Senior Officer (SD) 2018 CMPCT 1175 (ET: N/A)]*

### 80. What is the SQL query for showing only the duplicate lists in student (id, name, gpa) table? *[Agrani Bank Ltd. Officer (ICT) 2017 CMPCT 1223 (ET: N/A)]*

### 81. Given a database table with some column *[BTCL Assistant Manager (Technical) 2017 CMPCT 1256 (ET: N/A)], [BTCL Assistant Engineer (CSE) 10.01.2017]*
   a. find out the min salary from table
   b. find out a matched string

### 82. Probably a SQL query *[BTCL Assistant Manager (Technical) 2017 CMPCT 1256 (ET: N/A)], [BTCL Assistant Engineer (CSE) 10.01.2017]*
   (a) Show the branch name with the minimum balance
   (b) Select all dept_name, roll from Student

### 83. Salesperson (ID, Name, Age, Salary), Customer (ID, Name, City, Industry, Type), Orders (Number, order_date, cust_id, salesperson_id, Amount). Given table above find the following: *[BTCL Assistant Engineer (CSE) 10.01.2017]*
   a) The names of all salespeople that have an order with Samsonic.
   b) The names of all salespeople that do not have any order with Samsonic.
   c) The name of all salespeople that have 2 or more orders.

### 84. What is query to display even rows from the employees table? *[BTCL Assistant Engineer (CSE) 10.01.2017]*

### 85. How to get distinct records from the employees table without using distinct keyword. *[BTCL Assistant Engineer (CSE) 10.01.2017]*

### 86. Write an SQL query to print the name of employees having the highest salary in each department. *[BTCL Assistant Engineer (CSE) 10.01.2017]*

### 87. Write a SQL query to get second highest salary from Employee table. *[BCC Assistant Programmer 2017 CMPCT 1257 (ET: N/A)]*

### 88. Which modifier should be used to remove duplicate rows in SQL query? *[DESCO Assistant Engineer (CSE) 2016 CMPCT 1266 (ET: N/A)]*

### 89. Given a table Sales (sales_id, salesman, region, sales_amount, sales_date), Write an SQL query to: Display sales_id, region, and MAX(sales_amount), Where the average sales_amount > 50000 and each region has at least 5 sales. *[Senior Officer (IT) 17.10.2015 BTBX 226]*

### 90. Write those sql commands. Employees (ename, street, city), Works (ename, cname, salary, joindate), Company (cname, city), Manages (ename, mname). *[Combined Bank ( Sonali, Janata, RAKUB) Senior Officer (IT) 2020]*
(i) Find name, street, city, who work for first Corporation bank and earn more than 3000.
(ii) Find name of all employees, who live in the same city and company for which they works.
(iii) Give all employees of first Corporation bank 10 percent salary raise.
(iv) Find the company with payroll less then 100000.

### 91. We have two relation Depositor and Borrower. Now write a SQL command to Find customers with an account but not a loan. *[Jalalabad Gas Transmission and Distribution System Ltd Sub Assistant Engineer (Computer) 17.09.2021 (ET: BUET)]*

### 92. A developer writes the SQL statement SELECT EmployeeName, Salary FROM Employees WHERE Salary > AVG(Salary);, but the query generates an error. Identify the problem and write a corrected SQL query. *[Combined Bank Assistant Database Administrator 08.05.2026]*

### 93. You have tables EMPLOYEES (ID, Name, DeptID) and DEPARTMENTS (DeptID, DeptName). Write pseudo-SQL logic to get employee names who work in 'IT'. *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

### 94. Answer the following question based on the following table in DBMS: *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 (ET: N/A)]*

Employee (emp_id, emp_name, street, emp_city, join_date)
Works (emp_id, comp_name, leaves, salary, dept, man_id)
Company (comp_id, comp_name, comp_city)
Manager (man_id, emp_id, man_name)

(i) Write a SQL query to find employee details from the employee table who's Salary is between 5000 and 8000.
(ii) Find all employees who earn more than the average salary of all employees of that department.
(iii) Calculate the number of leaves taken by an employee.
(iv) List the managers and the number of employees working for those managers.

### 95. 7(a) Consider the following Bank database, where the Primary keys are underlined: *[47th BCS Computer Science (971) (ET: BPSC)]*

- branch (branch_name, branch_city, assets);
- customer (customer_name, customer_street, customer_city);
- loan (loan_number, branch_name, amount);
- borrower (customer_name, loan_number);
- account (account_number, branch_name, balance);
- depositor (customer_name, account_number).

For the above database, write the following SQL queries:
(i) A query to prepare a list of all customers who have an account at all the branches located in Dhaka.
(ii) A query to find out the total loan amount of a branch.
(iii) A query to prepare a list of all branches that have assets greater than the asset of at least one branch located in Dhaka.
(iv) A query to find out the total loan amount of a customer.

### 96. Write SQL query for the following: *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

Consider the table: Employee (empno, deptno, ename, salary, designation, joining_date. DoB, city)
(i) Display name of employess whose experience is more than 10 years,
(ii) Display age of employees,
(iii) Display average salary of all employees,
(iv) Display name of employee who earned highest salary. 5

### 97. SQL Query: *[EGCB Assistant Engineer (ICT) 2022 (ET: BUET)]*

```
Product (product_id, unit_cost, -----)
Manufacture (product_id, -----)
Order (product_id, order_id, -----)
```
Two primary tables Product & Manufacture and Order is a Foreign table.
10(i). এমন কোম্পানির নাম দেখাও যাদের unit cost কমপক্ষে ২০০০০ ।
10(ii). এমন কত গুলো কোম্পানির নাম দেখাও যাদের order কমপক্ষে ২০০০০০।

### 98. 3. (a) Write a SQL query to locate those salespeople who do not live in the same city where their customers live and have received a commission of more than 12% from the company. Return Customer Name, customer city, Salesman, salesman city, commission. *[BCIC Assistant Programmer 2022 (ET: BUET)]*

### 99. A database contains a table named Hospital(HospitalID, HospitalName, Specialization, PatientCount). Write an SQL query to display the names of the five hospitals that specialize in accident treatment and have treated the highest number of patients. *[Combined Bank Assistant Database Administrator 08.05.2026]*

### 100. Write a query to change the type of Book name 'Science' to 'Computer Science' which branch name is 'Dhaka' city *[Sonali Bank Ltd. Officer IT 2021 (ET: N/A)]*

### 101. 8. Consider the following Schemas *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 (ET: N/A)]*

Movies (title, year, length, genre, studio, ProducerName, total Income)
Stars In (title, year, starName)
MovieExec (name, address, cert, netWorth)
Movie Star (StarName, address, gender, date of Birth)
Producer (producerName, address, net worth)
Write SQL queries for the following:
a) Find all the animation movies released in 2017 by Marvel.
b) List the number of movies produced by Stan Lee with the total number of different movie stars in those movies.
c) List the movie which contributes more than 25% of the net income of its producer.

## SQL Output Analysis & Query Tracing (9)

### 1. Given the following two tables (Students and Marks) in a database, write down the output of the given SQL queries and write down the SQL queries for the outputs: *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 CMPCT 1344 (ET: N/A)]*

| Students |  |
|---|---|
| StudentId | StudentName |
| 1 | Mr. A |
| 2 | Mr. B |
| 3 | Mr. C |
| 4 | Mr. D |

| Marks |  |  |
|---|---|---|
| StudentId | Subject | Mark |
| 1 | Math | 70 |
| 2 | Math | 90 |
| 3 | Math | 30 |
| 1 | Bangali | 50 |
| 2 | Bangali | 60 |
| 3 | Bangali | 70 |
| 1 | Physics | 80 |
| 2 | Physics | 70 |
| 3 | Physics | 60 |

 * **(i) SELECT Count (*) FROM Students S LEFT JOIN Marks M;**
 * **(ii) SELECT StudentName From Students S JOIN Marks M**
**ON S.StudentId=M.StudentId GROUP BY S.StudentId, S.StudentName HAVING SUM (Mark)>=200;**
 * **(iii) List all the students name and number of subjects they have completed.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 CMPCT 1345 (ET: N/A)]*
 * **(iv) List all the students who have not completed any subject.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 CMPCT 1345 (ET: N/A)]*
 * **(v) List all the subject names.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 CMPCT 1345 (ET: N/A)]*

### 2. How many row will return when we do i) Inner Join ii) Left Outer Join iii) Right Outer join and v) Full Outer join. *[BPDB Assistant Engineer (CSE) 10.05.2024 CMPCT 392 (ET: BUET)]*

### 3. Analyze the output of the following SQL : *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 543 (ET: MIST)]*
```sql
SELECT department_name, AVG(salary) AS average_salary
FROM employees e
JOIN departments d ON e.department_id=d.department_id
WHERE salary> (SELECT AVG(salary) FROM employees WHERE department_id=d.department_id)
GROUP BY department_name
HAVING COUNT(*)>2
ORDER BY average_salary DESC;
```

### 4. Analize the following code:
```sql
SELECT department_name, AVG(salary) as average_salary
FROM employees
JOIN department d ON e.department_id = d.department_id
WHERE salary > (SELECT AVG(salary) FROM employees )
GROUP BY department_name
HAVING COUNT(*) > 2
ORDER BY average_salary desc
```
*[Sonali & Janata Bank Officer (IT) 14.10.2023 CMPCT 521 (ET: MIST)]*

### 5. This returns the names of the staff where timestampdiff is greater than 25 so it returns total 3 rows. *[Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 CMPCT 763 (ET: N/A)]*

### 6. What will be the output after running all the following queries? *[BCC Assistant Programmer 12.02.2021 CMPCT 813 (ET: BUET)]*
```sql
CREATE Table t(
val INT
);
INSERT INTO t(val)
values (1), (2), (3), (null), (null), (4), (5);
SELECT count (*) val_count
From t;
SELECT count(Distinct val) val_count
From t;
```

### 7. Database table by name Loan Records is given below: What is the output of the following SQL query? *[BAUST Assistant Programmer 2021 CMPCT 919-920 (ET: N/A)]*
```sql
SELECT count (*) FROM (
(SELECT Borrower, Bank_Manager, FROM Loan_Records) AS S NATURAL JOIN
(SELECT Bank_Manager, Loan_Amount FROM Loan_Records) AS T);
```

### 8. What dose following query do? *[DESCO Assistant Engineer (CSE) 2016 CMPCT 1267 (ET: N/A)]*
```sql
SELECT *FROM students ORDER BY ID, NAME DESC
```

### 9. What happened after executing the following SQL Statement: *[Combined Bank Senior Officer (IT) 31.01.2022]*
```
CREATE TABLE t (Val INT);
INSERT INTO t(val) VALUES (1,2,2,3,
"null", "null",4,5);
SELECT COUNT (val)
FROM t;
SELECT COUNT DISTICT (val)
FROM t;
```

## Views, DDL & Relational Algebra Concepts (6)

### 1. $\Pi_{\text{s.name, s.id}}(\sigma_{\text{d.name='ECE'}}(\text{Student } s \bowtie_{\text{s.dept\_id=d.dept\_id}} \text{Department } d))$ Write the equivalent SQL query for the given relational algebra expression. *[BUET Msc 03.10.2026 CMPCT 1465 (ET: BUET)]*

### 2. Write SQL Query For create, insert of a table Emp (id, name, designation, Dept_name, Salary). Write SQL Query that show department wise salary of Employee. *[BKSP Assistant Programmer 13.07.2024 CMPCT 1459 (ET: N/A)]*

### 3. What do you understand by database view? Write a simple example to create, update and drop a view. *[Financial Reporting Council Bangladesh Assistant Programmer 10.05.2024 CMPCT 401 (ET: FRCB)]*

### 4. Consider the employee tables: Create a SQL view that shows the details of Employee information who have the salary equivalent to the maximum, minimum and average salary of employee. *[Milk Vita Assistant Manager (CSE/MIS) 2023 CMPCT 473 (ET: N/A)]*

### 5. (গ) ডাটাবেস সিস্টেমে view কী? এটি কী কী কাজে লাগে? *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 627 (ET: N/A)]*

### 6. Consider the Electrical Powr company database which has the following tables: Powerplant(Powerplant_ID, location, type, capacity.unit_price) Customer(Customer_ID, name, address, DoB, monthly_demand) Customer_usage_profile(ID, month_name, Customer_ID, Powrplant_ID) The powerplant relation has attributes powerplan_ID, loation, Type{Thrmal power, hydro power, nuclear power, nuclear power, capacity, and unit_price of power generated by the powerplant. The customer relation has attributes Customer_ID, name, address, date of birth(DoB) and monthly_demand of electrical power. The customer_usesge_profile relation stores the user profile of a customer. A customer more usage hydropower during the rainy season and thermal or nuclear power during the dry season. Write the relational algebra expressions for the following queries: (i) List the customers with a yearly bill of more than taka 5,000. (ii) List the customers who uses nuclear power during December and has a monthly bill less then 500 in December. *[BPDB Assistant Engineer (CSE) 2021 CMPCT 818 (ET: BUET)]*

# Keys in DBMS (38)

## 1. Difference Between Primary Key, Foreign Key, Candidate Key. *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

## 2. (a) Define RDBMS. Explain the different key and primary key, candidate key, super key, and foreign key DBMS. *[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1445 (ET: N/A)]*

## 3. Difference between primary key, foreign key? What is trigger? *[WZPGCL Assistant Engineer (CSE) 27.05.2023 CMPCT 502 (ET: N/A)]*

## 4. Define primary key, super key, and Candidate key. *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 CMPCT 507 (ET: N/A)]*

## 5. What is primary key and foreign key with example? *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 CMPCT 499 (ET: N/A)]*

## 6. Explain Primary key, Candidate key, and Foreign key. *[Teletalk Assistant Manager (IT) 2023 CMPCT 468 (ET: N/A)]*

## 7. (খ) Primary key এবং Super key এর মধ্যে পার্থক্য লিখুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 625 (ET: N/A)]*

## 8. Explain the primary key and composite key with respect to database. *[BDCCL Assistant Manager (Cloud) 14.10.2022 CMPCT 745 (ET: N/A)]*

## 9. (a) Differentiate among foreign key, candidate key, and primary key. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 694 (ET: N/A)]*

## 10. Super key and Candidate key finding from table. *[MGMCL Assistant Manager (ICT) 20.05.2022 CMPCT 648 (ET: BUET)]*

## 11. From Functional Dependency for determine candidate key. *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 CMPCT 661 (ET: N/A)]*

## 12. Relation to find primary key, candidate key, super key. *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 CMPCT 663 (ET: N/A)]*

## 13. (b) Explain the different type of database keys with examples. *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 887 (ET: N/A)]*

## 14. What is Primary key, Unique key and Forgein key. *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 874 (ET: N/A)]*

## 15. (খ) Relational Database Design এ Primary Key ও Foreign Key বলতে কি বুঝায়? উদাহরণসহ লিখুন। *[BPSC Assistant Programmer (ICT Ministry) 2021 CMPCT 769 (ET: N/A)]*

## 16. (b) What are purpose of using foreign key in a database? Give suitable example. *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 802 (ET: N/A)]*

## 17. What is primary key? *[BCC CA Monitoring System Project 2021 CMPCT 829 (ET: N/A)]*

## 18. Database Management System (DBMS) বলতে কী বোঝেন? Relational database -এ Primary key এবং Foreign key -এর ভূমিকা উদাহরণসহ সংক্ষেপে বর্ণনা করুন? *[41th BCS 2021 CMPCT 882 (ET: N/A)]*

## 19. What is the Primary key, Candidate key and Super key? *[BOF Assistant Engineer (EEE/ME/CSE) 2021 CMPCT 921 (ET: N/A)]*

## 20. Difference between Primary key and Unique Key, Drop and Purge, Delete and Truncate. *[RAKUB Assistant Database Administrator 2020 CMPCT 1013-1014 (ET: E-Zone)]*

## 21. Example Foreign key in RDBMS. *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1035 (ET: BUET)]*

## 22. What is the difference between primary key and candidate key? Explain the foreign key with an example. *[Bangladesh Competition Commission Programmer 2019 CMPCT 1061-1062 (ET: DU)]*

## 23. (খ) Candidate key and Composite key কাকে বলে? *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1069 (ET: N/A)]*

## 24. (b) What happens when someone tries to delete an entry of a table that has referential integrity constraint? Explain with example. *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1136-1138 (ET: N/A)]*

## 25. What is foreign key? When foreign key used? *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1152 (ET: KUET)]*

## 26. Difference between primary key, foreign key and candidate key. *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 CMPCT 1162 (ET: N/A)]*

## 27. Define weak Entity? What are the difference between primary key and super key? *[Palli Sanchay Bank Programmer 2018 CMPCT 1171 (ET: N/A)]*

## 28. Difference between Super Key and UNIQUE key? *[Pubali Bank Ltd. Senior Officer (SD) 2018 CMPCT 1174 (ET: N/A)]*

## 29. Define Super key and Primary key. *[Jiban Bima Corporation Assistant Programmer 2018 CMPCT 1211 (ET: N/A)]*

## 30. What are the difference among Candidate key, Primary key and Foreign key? *[Investment Corporation Bangladesh Assistant Programmer 2017 CMPCT 1216 (ET: N/A)]*

## 31. Explain with examples: Candidate key, foreign key and horizontal scaling. *[Agrani Bank Ltd. Senior Officer (IT) 2017 CMPCT 1223 (ET: N/A)]*

## 32. Write down the differences between super key and candidate key with example. *[Agrani Bank Ltd. Officer (ICT) 2017 CMPCT 1225 (ET: N/A)]*

## 33. What do you mean by primary key and foreign key? *[Multiple Ministry Assistant Programmer 2017 CMPCT 1230 (ET: N/A)]*

**Table Name: STUDENT**

| Stu_Id | Stu_Name | Stu_Age |
|---|---|---|
| 101 | Steve | 23 |
| 102 | John | 24 |
| 103 | Robert | 28 |
| 104 | Steve | 29 |

**Course_enrollment table:**

| Course_Id | Stu_Id |
|---|---|
| C01 | 101 |
| C02 | 102 |
| C03 | 101 |
| C05 | 102 |
| C06 | 103 |
| C07 | 102 |

## 34. Define ‘integrity rules’ of database systems. Write a SQL query to get the second highest salary from Employee table. *[Bangladesh Bank Assistant Programmer 2016 CMPCT 1265 (ET: N/A)]*

## 35. A database has a Managers table and an Employees table. The Employees table references the Managers table using a Foreign Key. The database is set to ON DELETE CASCADE. (a) Explain what ON DELETE CASCADE means in simple English. (b) If you delete one Manager from the database, what will automatically happen to all Employees under that manager? (c) Explain why this is very dangerous in a real banking system. What is the best practice and how does it fix this danger? *[Combined Bank Senior Officer (IT) 22.05.2026]*

## 36. 8 (b) Consider the following relational schema and the set of functional dependencies. List all super key(s) for this relation. Which of these super keys form a key (i.e., a minimal super key) for the relation? Justify your answer in the terms of functional dependencies and closures. R(A,B,C,D,E) with functional dependencies AB → E and D → C. 6 marks *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## 37. 4(b) What do you mean by super key, candidate key, primary key and foreign key in a database? 4 *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

## 38. Which uniquely identifies a tuple in a relation? *[BKKB Assistant Programmer 21.08.2026]*

# DBMS Architecture & Features (30)

## DBMS Fundamentals & Advantages (17)

### 1. (a) DBMS এর মূল বৈশিষ্ট্য লিখুন।
   (b) HTTP ও HTTPS প্রোটোকলের মধ্যে সুরক্ষার দিক থেকে পার্থক্য ব্যাখ্যা করুন। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

### 2. ODBC এর পূর্ণ রূপ কি? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 3. Data about data is Called __________. *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 4. Difference between MSAccess and MS FoxPro in SQL. *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 317 (ET: N/A)]*

### 5. (খ) DBMS কী? দুটি সুবিধা লিখুন। *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

### 6. What is data about data? *[BCC Assistant Programmer 11.11.2023 CMPCT 547 (ET: N/A)]*

### 7. What is Database? *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 CMPCT 563 (ET: BUET)]*

### 8. (ক) সাধারণ ফাইলভিত্তিক সিস্টেমের চেয়ে DBMS এর সুবিধা কী কী? *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 627 (ET: N/A)]*

### 9. Describe the advantages and disadvantages of DBMS-provided and application provided security. *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 684 (ET: N/A)]*

### 10. Database এর সর্বনিম্ন Unit কোনটি? *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 CMPCT 944 (ET: N/A)]*

### 11. DBMS বলতে কী বোঝানো হয়? DBMS শ্রেণিভিন্যাস বর্ণনা করুন। *[40th BCS 2020 CMPCT 971-972 (ET: BPSC)]*

### 12. What is RDBMS? Why data are stored in database system instead of file? *[ICT Ministry Assistant Programmer 2017 CMPCT 1236 (ET: N/A)]*

### 13. a) What is a database? Discuss the importance of database. *[Ministry of Finance Programmer 2013 CMPCT 1272 (ET: N/A)]*

### 14. What is Database? What are the Uses of Database in Office Administration? *[Bangladesh Bank Data Entry Operator (IT) 2020 (ET: N/A)]*

### 15. 8(a) What is a DBMS? Explain the advantages and disadvantages of DBMS. 4 *[46th BCS Computer Science (971) (ET: BPSC)]*

### 16. Name and define the major tasks that a DBMS enables users to do. *[BPSC Technical (Computer technology) 2025 (ET: BPSC)]*

### 17. (২) (ক) ডেটাবেজ ম্যানেজমেন্ট সিস্টেমের প্রাথমিক কাজগুলো বর্ণনা করুন। ৫ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## Database Administrator Roles & Responsibilities (6)

### 1. (ক) একজন ডাটাবেস এডমিন এর কাজ কী? কিছু ডাটাবেস সিস্টেম অ্যাপ্লিকেশনের নাম লিখুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 625 (ET: N/A)]*

### 2. Explain difference between Data Administrator and Database Administrator. *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 681 (ET: N/A)]*

### 3. What is Database administrator role? *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 CMPCT 662 (ET: N/A)]*

### 4. What are the roles of Database Engineer? *[RAKUB Assistant Database Administrator 2020 CMPCT 1014 (ET: E-Zone)]*

### 5. A company needs key person for DBMS. What is his/her duty as key person? *[Bangladesh Bank Assistant Programmer 2019 CMPCT 1155 (ET: DU)]*

### 6. b) Specify the functions of the database administration. *[Ministry of Finance Programmer 2013 CMPCT 1272 (ET: N/A)]*

## DBMS Architecture (3-Tier, Client-Server, Data Independence, Schema) (4)

### 1. (খ) Centralized System ও Client Server System সম্পর্কে সচিত্র বর্ণনা করুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 612 (ET: N/A)]*

### 2. (খ) ডাটাবেস ব্যবস্থাপনা সিস্টেমের তিন স্তরবিশিষ্ট আর্কিটেকচার ব্যাখ্যা করুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 626 (ET: N/A)]*

### 3. (a) What is database schema? What are dangling tuple and descriptive attribute? *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 693 (ET: N/A)]*

### 4. What is data Independence? How many types of data independence? *[BDCCL Assistant Engineer (Network) 2022 CMPCT 742 (ET: N/A)]*

## Table vs View & Materialized View (3)

### 1. (ii) Database এর Table and View এর মধ্যে পার্থক্য লিখুন। E-R diagram এর প্রয়োজনীয়তা লিখুন। *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 785 (ET: N/A)]*

### 2. (a) Distinguish between table and view in database management system. *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 802 (ET: N/A)]*

### 3. Define View, Materialized View. Difference between View and Materialized View and Usage of two. *[RAKUB Assistant Database Administrator 2020 CMPCT 1012-1013 (ET: E-Zone)]*

# ER Diagram & Database Design (30)

## 1. Given the entities: Course (c_id, c_name, total_credit) and Program (prog_no, prog_name). Assuming a relationship where a Course can be part of multiple Programs, but a Program contains only one Course: *[BUET Msc 03.10.2026 CMPCT 1465 (ET: BUET)]*
(a) Draw an ER Diagram (ERD).
(b) Write the relational Database Schema including primary and foreign keys.

## 2. BSCPL regularly publishes multiple job vacancies, where each Job is identified by a unique Job ID and contains information such as Job Title, Starting Salary, Job Description, and other relevant attributes. An Applicant is identified by a unique Applicant ID and has attributes such as Name, Date of Birth, Starting/Joining Date, Contact Information, and other details. An applicant can apply for only one job, while a particular job can receive applications from many applicants. Design the ER diagram for this system, showing the entities, attributes, primary keys, relationship, cardinalities, and participation constraints. [BSCCPL AME 21-08-2026 (BUET)]

## 3. (a) Design an ER diagram for a library management systems where- *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1349 (ET: N/A)]*
   * **(i) A library has multiple books.**
   * **(ii) Each book can have multiple copies.**

## 4. (খ) নিচের ডেটাবেস অনুযায়ী ER ডায়াগ্রাম তৈরি করুন : *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 415 (ET: N/A)]*
   * **Worker** (Worker ID, Worker Name, Hour Rate, Skill Type)
   * **Assignment** (Worker ID, Building ID, Start Date, Num Days)
   * **Building** (Building ID, Address, Building Type)

## 5. Consider the Schema employee(id, name, salary), equipment(id, name, price), hire(employee_id, equipment_id) *[46th BCS Computer Science (971) (ET: BPSC)]*
   **(i) Draw the ERD digram for the relation**
   **(ii) Write the SQL query to show the name of employee who borrow the maximum equipment?** *[BAPEX Assistant General Manager (ICT) 20.01.2023 CMPCT 462 (ET: BUET)]*

## 6. Develop an entity relationship diagram that describes data objects, relationships and attributes of the following system: -A web based order processing system for a computer store. *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 639 (ET: N/A)]*

## 7. How can you define the ER model in DBMS? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 676 (ET: N/A)]*

## 8. Draw a ER diagram for BPL. *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 CMPCT 662 (ET: N/A)]*

## 9. Draw an entity diagram Student database management systemfrom following statement: Student (data); Course (data); Report (data); Registration; Staff (data) *[Pubali Bank Limited; Assistant Engineer (SD) 2022 CMPCT 759 (ET: N/A)]*

## 10. Draw the ER diagram where their relation named TEAM, PLAYER, MATCH *[NWPGCL Assistant Engineer (IT) 03.12.2021 CMPCT 880 (ET: BUET)]*

## 11. Draw ER diagram for details of gas company data described. Bakharbad gas distribution Compeny has two types of customers i.e General and Industrial. General customer has customer ID, name, DOB, age (calculated from DOB). Industrial customer has all attributes of general customer with TAX number additionally. Meter has model and producer name. Every customer has one meter. *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 CMPCT 877 (ET: BUET)]*

## 12. Draw E-R diagram of hospital management system. Hospital name “SKY Hospital Ltd.”. *[RAKUB Programmer (PO) 12.10.2021 CMPCT 853 (ET: N/A)]*

## 13. Draw E-R diagram of Banking Management system. Bank name “SKY Bank Ltd.”. *[RAKUB Maintenance Engineer (PO) 05.10.2021 CMPCT 857 (ET: N/A)]*

## 14. (ক) Entity-Relationship (ER) Diagram কেন ব্যবহার করা হয়? একটি উদাহরণের মাধ্যমে ব্যাখ্যা করুন। *[BPSC Assistant Programmer (ICT Ministry) 2021 CMPCT 768 (ET: N/A)]*

## 15. (a) While converting E-R diagram into Tables, how is a Many-to-many relationship set between entities A and B is converted into database tables? *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 804 (ET: N/A)]*

## 16. Draw ER diagram for Titas Gas Transmission and Distribution Company limited. Relation between customer and meter. (full question টা পাওয়া যায়নি।) *[Titas Gas Assistant Engineer (CSE) 2021 CMPCT 824 (ET: BUET)]*

## 17. Draw ER diagram from a story. *[6 Banks & Financial Institutions Assistant Programmer 2021 CMPCT 837 (ET: N/A)]*

## 18. Railway Service system ER diagram. *[Sonali Bank Ltd. Officer IT 2021 CMPCT 910 (ET: N/A)]*

## 19. (i) Draw ER diagram: Given a scenario about football Game (Game_no, game_time, game_name), Team (team-id, coach_id, team-name), Referee (Referee-id, Referee-name) Player (player-id, palyername, player-position), Stadium information (stadium-id, stadium-name, stadium-loc) Match (match_id, match_date, match_result). *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 928-929 (ET: CTI)], [Janata Bank Assistant System Administrator 2021 CMPCT 939 (ET: N/A)]*
   **(ii) Convert the ER diagram to relations (Table)** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 929-930 (ET: CTI)]*

## 20. Draw ER diagram (Self test) *[Combined 4 Banks Assistant Programmer 2020 CMPCT 1009 (ET: DU)]*

## 21. E-R Diagram কী? উদাহরণসহ লিখুন? *[BPSC Assistant Maintenance Engineer (CSE) 2020 CMPCT 1019-1020 (ET: N/A)]*

## 22. Draw an ER diagram of a Library Management System. *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1036-1037 (ET: BUET)]*

## 23. (ক) Database এর ক্ষেত্রে E-R Diagram বলতে কী বোঝায়? একটি উদাহরণের মাধ্যমে ব্যাখ্যা করুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1094 (ET: N/A)]*

## 24. Explain E-R diagram with example? *[BINA Assistant Programmer 2019 CMPCT 1155 (ET: IBA)]*

## 25. Daraz is proud of having up-to-date information on the processing and current location of each shipped item. Daraz relies on a company-wide information system. Shipped items are the heart of the Daraz product tracking information system. Shipped items can be characterized by item number, weight, dimensions, insurance amount, destination and final delivery date. Shipped items are received into the Daraz system at a single retail center. Retail center are characterized by their type, ID and address. Shipped items make their way to their destination via one or more standard Daraz transportation events (flights, truck deliveries). These transportation events are characterized by a schedule number, a type (e.g. flight, truck), and a delivery route. Please create an entity relationship diagram that captures this information about the Daraz system. Be certain to indicate identifiers and cardinality constraints. *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 CMPCT 1166 (ET: N/A)]*

## 26. Design ER diagram for Online MCQ examination portal. Your design must contain separate entities for student, examination, question, solution and submission. Ensure that normalization is ful-fill in your design and identify the primary and foreign key. *[Combined 3 Banks Assistant Programmer 2018 CMPCT 1196-1197 (ET: N/A)]*

## 27. Draw an ER diagram for Hospital management system. Use Doctor, Patient, Hospital and Medical records as entities. Identify primary and foreign key. 5 *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

## 28. Question: 3 (15 Marks) A bank introduces a Digital Gold Banking System that allows customers to maintain both conventional bank accounts and digital gold investments. A customer may open one or more accounts, but each account belongs to only one customer and is maintained by a specific branch. Customers may deposit, withdraw, or transfer money between accounts. Every transaction is processed by an employee and is assigned a unique reference number with its date and time. *[ICB Securities Trading Company Limited Assistant Programmer (Ap. Test) 11.07.2026 (ET: DU CSE)]*

Customers can also buy or sell digital gold using money from one of their accounts. Since the market price of gold changes throughout the day, the bank records every price update with its effective timestamp. When a gold transaction occurs, the transaction must permanently store the price that was applicable at that moment, even if the market price changes later. A customer cannot sell more gold than the amount currently owned.

Now, design and implement the database with necessary tables with relevant constraints.

## 29. 5: DESCO System এ Customer Information, Prepaid Meter Information, Payment Information ও Complaint Records আছে। এদের জন্য একটি Database Schema অঙ্কন কর। *[Dhaka Electric Supply Company PLC Sub- Assistant Engineer (Computer) 15.05.2026]*

## 30. Assume we have the following application that models soccer teams, the games they play, and the players in each team. In the design, we want to capture the following: *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 (ET: N/A)]*

- We have a set of teams, each team has an ID (unique identifier), name, main stadium, and to which city this team belongs.
- Each team has many players, and each player belongs to one team. Each player has a number (unique identifier), name, DOB, start year, and shirt number that he uses.
- Teams play matches, in each match there is a host team and a guest team. The match takes place in the stadium of the host team.
- For each match we need to keep track of the following: the date on which the game is played, the final result of the match and the players participated in the match. For each player, how many goals he scored, whether or not he took yellow card, and whether or not he took red card.

Design an ER diagram to capture the above requirements. Make sure cardinalities and primary keys are clear.

# Normalization & Database Design (25)

## Normalization Concepts (1NF/2NF/3NF/BCNF, Functional Dependency) (24)

### 1. What is Normalization? How do 1NF and 2NF work in a database? Give examples. *[Senior Officer (IT) (Job ID: 10225) 22.05.2026 (ET: N/A)]*

### 2. What is Logical design database is called? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 3. (c) Why normalization is required in Database? Write shortly about 3NF. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 75 (ET: BPSC)]*

### 4. Why normalization is required in Database? Write shortly about 3NF? *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1350 (ET: N/A)]*

### 5. Explain the differences between Second Normal Form (2NF) and Third Normal Form (3NF) with examples. *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 CMPCT 1340 (ET: N/A)]*

| 2NF(Second Normal Form) | 3NF(Third Normal Form) |
|---|---|
| It is already in 1NF. | It is already in 1NF as well as in 2NF also. |
| In 2NF, non-prime attributes (attributes that are not part of any candidate key) must depend on the entire candidate key. | In 3NF non-prime attributes are only allowed to be functionally dependent on Super key of relation. |
| No partial functional dependency of non-prime attributes on any proper subset of a candidate key is allowed. | No transitive functional dependency of non-prime attributes on any super key is allowed. |
| Stronger normal form than 1NF but lesser than 3NF. | Stronger normal form than 1NF and 2NF. |
| It eliminates repeating groups in relation. | It virtually eliminates all the redundancies. |
| The goal of the second normal form is to eliminate redundant data. | The goal of the third normal form is to ensure referential integrity. |

### 6. A Bank schema is given below: *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT 1322 (ET: DU)]*
   $$\text{Bank}(\text{Br\_Name}, \text{Br\_City}, \text{Assets}, \text{Acc\_name}, \text{Acc\_Num}, \text{Balance})$$
   * (a) Provided and Normalize and point out Primary and Foreign Key?
   * (b) Show that is the schema and state that why your schema is in good form.

### 7. (ক) Normalization কী? কত প্রকার ও কী কী? ব্যাখ্যা করুন। *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 415 (ET: N/A)]*

### 8. What is Normalize a database? Used containers if needed, draw an ER Diagram. **[See WZPGCL, Assistant Engineer (CSE), Exam: 27.05.2023]** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 315 (ET: N/A)]*

### 9. Which normalization is related to functional dependency? *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

### 10. Functional dependency use in which normalizations? *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

### 11. What is database Normalization? Write down the types of database Normalization. *[WZPGCL Assistant Engineer (CSE) 27.05.2023 CMPCT 504 (ET: N/A)]*

### 12. What in First and Second Normal form is DBMS? *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 CMPCT 498 (ET: N/A)]*

### 13. অথবা, (ক) “BCNF is stricter than 3NF” এই উক্তিটি উদাহরণসহ ব্যাখ্যা করুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 626 (ET: N/A)]*

### 14. Why do you need database Normalization? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 676 (ET: N/A)]*

### 15. Why Normalization is used in database? Explain 1^{\text{st}} Normal form using an example. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 665 (ET: N/A)]*

### 16. (b) What is normalization? Why is it needed? *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 895 (ET: N/A)], [Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

### 17. What is DBMS? Write down the purpose of normalization in DBMS. *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 874 (ET: N/A)]*

### 18. Let a relational function is R(A, B, C, D, E), Write Yes or No based on those are the follow n functional dependency. *[BITAC Assistant Maintenance Engineer (ICT) 2021 CMPCT 822 (ET: BUET)]*
   AB \to C
   B \to B
   DE \to A

### 19. (i) DBMS কী? একটি Database কে normalize করার পদ্ধতিগুলো বর্ণনা করুন। *[BPSC Assistant Network Engineer 2020 CMPCT 953-954 (ET: N/A)]*

### 20. What is normalization? Explain composite key with example. *[Bangladesh Television Assistant Programmer 2019 CMPCT 1063 (ET: N/A)]*

### 21. (a) What do you mean by Normalization in RDBMS? Explain with an example. *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1143 (ET: N/A)]*

### 22. What do you mean by Database properties using Normalization? *[Pubali Bank Ltd. Senior Officer (SD) 2018 CMPCT 1174 (ET: N/A)]*

### 23. A relation R(A, B, C) is decomposed into R1(A, B) and R2(B, C). Explain whether the decomposition is lossless and describe the conditions required for a lossless join decomposition. *[Combined Bank Assistant Database Administrator 08.05.2026]*

### 24. 8 (d) Compare and contrast among the following normalization: 8 *[46th BCS Computer Science (971) (ET: BPSC)]*

**2NF, 3NF and BCNF.**

## Off-topic / Misplaced (duplicate ER-diagram question) (1)

### 1. (a) Draw an E-R diagram of a Library Management System. Where *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 74 (ET: BPSC)]*
(i) A library has multiple books. (ii) Each book can have multiple copies.

# SQL Commands (DDL, DML, DCL, TCL) (25)

## 1. Example Query of DDL, DML, DCL. *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

## 2. Explain the distinct filtering behaviors of a WHERE clause versus a HAVING clause within a SQL statement containing an aggregate execution layout. *[RAKUB Assistant Network Engineer 05-06-2026]*

## 3. ডাটাবেজ এ টেবিলের শুধু গঠন ডিলিট করার SQL কমান্ড কি? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

## 4. What is SQL? *[BBA Assistant Programmer 12.07.2025 CMPCT 1433 (ET: BUET)]*

## 5. (খ) SQL এ DDL এবং DML এর মধ্যে পার্থক্য লিখুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 627 (ET: N/A)], [17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 611 (ET: N/A)]*

## 6. SQL query to insert data into table. (A table was given with 3 row) *[NSDA Assistant Programmer 04.03.2022 CMPCT 657 (ET: N/A)]*

## 7. How can you Revoke permissions from a database table? Give SQL command for it. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 666 (ET: N/A)]*

## 8. What is DDL and DML? *[CAAB Assistant Programmer (AP) 2022 CMPCT 726 (ET: N/A)]*

## 9. (i) নিচের Table টি তৈরি করার SQL কমান্ড লিখুন। student_info (std_id, name, department, phone_number) (a) Table তে ২টি record (insert) প্রবেশ করার SQL কমান্ড লিখুন। (b) Table টি থেকে CSE বিভাগের ছাত্র/ছাত্রীদের নামের তালিকা বের করার SQL command লিখুন। *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 785 (ET: N/A)]*

## 10. Write the create table command for the ‘Employee’ table with the following column: Emp_ID, Emp_Name, Date_of_Birth. *[BCC CA Monitoring System Project 2021 CMPCT 829 (ET: N/A)]*

## 11. ৪. ডাটাবেইজে টেবিল ডিলেট করার কমান্ড লিখ? *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 CMPCT 941 (ET: N/A)]*

## 12. ডাটাবেইজ ম্যানেজমেন্ট সিস্টেমের মধ্যে CRUD এর কাজ কি? *[PGCL Sub Assistant Engineer (CSE) 2021 CMPCT 947 (ET: BUET)]*

## 13. Main components of SQL are DDL (Data definition Language), DML (Data Manipulation Language) and DCL (Data Control Language). Give some examples of DDL, DML and DCL commands. *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 988-989 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

## 14. How to find duplicate data in database? Explain DDL and DML. *[RAKUB Assistant Database Administrator 2020 CMPCT 1017-1018 (ET: E-Zone)]*

## 15. (a) How can you revoke permissions from a database table? Give SQL command for it. *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1136-1138 (ET: N/A)]*

## 16. (c) Differentiate between “delete from” and “drop table” SQL statement. *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1136-1138 (ET: N/A)]*

## 17. Write an SQL query to insert a tuple in the table: Employee (ID, Name, Designation, and Salary). *[NESCO Assistant Manager (MIS & ICT) 2018 CMPCT 1177 (ET: N/A)]*

## 18. Construct a database table “Customer”, Where CustomerID is primary key of the table. *[Jiban Bima Corporation Assistant Programmer 2018 CMPCT 1211 (ET: N/A)]*

| CustomerID | CustomerName | Address | PostCode |
|---|---|---|---|
| 1 | Sakib | Khulna | 1212 |
| 2 | Tamim | Barisal | 2100 |
| 3 | Musfiq | Dhaka | 1205 |

## 19. What are the difference among DDL, DML and DCL? *[NWPGCL Assistant Engineer (CSE) 2018 CMPCT 1213 (ET: N/A)]*

## 20. What is the purpose of the SELECT command in SQL? *[BKKB Assistant Programmer 21.08.2026]*

## 21. What is the input/output of an aggregate function? *[BKKB Assistant Programmer 21.08.2026]*

## 22. 2 (b) SQL commands are mainly classified into some categories such as DDL; DML; DCL. Your task is to group the following commands into above mentioned categories. *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

GRANT, CREATE, UPDATE, DROP, ALTER, DELETE, TRUNCATE, REVOKE, COMMENT, RENAME, INSERT5 marks

## 23. 1. (b) SQL এর ক্ষেত্রে DDL বলতে কি বুঝায়? DDL এর ৩ টি SQL কমান্ডের নাম লিখুন। *[EGCB Sub-Assistant Engineer (ICT) 2022 (ET: BUET)]*

## 24. Which one is a DCL command? (INSERT, GRANT, SELECT) *[BKKB Assistant Programmer 21.08.2026]*

## 25. ২ (খ) কুয়েরি ল্যাংগুয়েজ বলতে কী বুঝেন? SQL এর Clause কয়টি ও কী কী বর্ণনা করুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

# Transaction Management & ACID Properties (23)

## 1. A banking transaction debits money from one account but fails to credit it to the recipient's account. Which ACID property is violated, and how can the database system handle this situation to ensure transaction consistency? *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

## 2. Explain the ACID properties of database transactions. *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

## 3. ACID এর প্রোপার্টি কি? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1450 (ET: N/A)]*

## 4. Explain the concept of ACID properties in a database transaction. Describe how each property—Atomicity, Consistency, Isolation, and Durability—ensures the reliability and integrity of a database system. *[Combined Bank Senior Officer (IT) 17.10.2025 CMPCT 1425 (ET: E-Zone)]*

## 5. How many process of Transaction complete? *[BREB Assistant Programmer (AP) 21.02.2025 CMPCT 1336 (ET: N/A)]*

## 6. (খ) Transaction কী? Transaction Management এর ACID properties সমূহ বর্ণনা করুন। *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 415 (ET: N/A)]*

## 7. Case Study type Database-related problem (Solve: ACID) *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 321 (ET: N/A)]*

## 8. (a) What is ACID mean in database system? *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 492 (ET: N/A)]*

## 9. What are the ACID properties of transaction to ensure data reliability and integrity? *[Milk Vita Assistant Manager (CSE/MIS) 2023 CMPCT 472 (ET: N/A)]*

## 10. (গ) ডাটাবেস ট্রানজেকশনের ACID Properties সম্পর্কে লিখুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 626 (ET: N/A)]*

## 11. What do you mean by Rollback and Roll forward? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 682 (ET: N/A)]*

## 12. Describe ACID properties of DBMS. *[JGTDSL Assistant Engineer (CSE) 08.10.2021 CMPCT 860 (ET: N/A)]*

## 13. A transaction consists of a sequence of query and/or update statements. SQL statement must be required to end the transaction. List the SQL statements, required to end the transaction and also write their functions. *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 984-985 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

## 14. Describe Database ACID properties. *[RAKUB Assistant Database Administrator 2020 CMPCT 1012 (ET: E-Zone)], [Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 (ET: CTI)]*

## 15. Describe the ACID properties in a database. When does a deadlock occur and how do you prevent it, in a database? *[Combined Bank Senior Officer (IT/ICT) 2019 CMPCT 1116 (ET: DU)]*

## 16. Describe the ACID properties of database. *[Bangladesh Development Bank Senior Officer (IT) 2017 CMPCT 1219 (ET: N/A)], [Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

## 17. Explain ACID properties in the context of database transactions. *[Senior Officer (IT) 17.10.2015 BTBX 221-222]*

## 18. When does a Deadlock occur and how do you prevent it in a database? *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

## 19. Why is "Atomicity" specifically critical for an Inter-Bank Fund Transfer? *[Combined Bank Assistant Engineer (IT) / AME 24.01.2026]*

## 20. What does the Consistency property in ACID guarantee during a bank fund transfer transaction? You are designing the schema for a Savings_Accounts table. Write the specific SQL constraint clause to ensure that the current_balance column can never drop below zero. *[Combined Bank Assistant Engineer (IT) / AME 08.05.2026]*

## 21. Consider a concurrent transaction schedule involving two data items, X and Y: *[Combined Bank Assistant Programmer 22.05.2026]*

Transaction 1 (T1): Read(X), Write(X), Read(Y), Write(Y)
Transaction 2 (T2): Read(Y), Write(Y), Read(X), Write(X)

Describe how the standard Two-Phase Locking (2PL) protocol treats these transactions if they execute concurrently, identifying the exact operational state (hazard) the system will enter.
Contrast this outcome with how the Strict 2PL protocol alters the lock release timeline.

## 22. Classify the failure of Database Management. *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

## 23. Or 7. In how many propertise of a transaction? *[BREB Assistant Programmer (AP) 21.02.2025 (ET: N/A)]*

# Relational Data Model & ER Relationships (17)

## 1. What are the different types of relationships in a relational database? Explain each with examples. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

## 2. Discuss about different types of relations in DBMS. *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 297 (ET: BIBM)]*

## 3. What is the degree of relation in dbms? *[BCC Assistant Programmer 11.11.2023 CMPCT 547 (ET: N/A)]*

## 4. (খ) One-to-one এবং One-to-many রিলেশন উদাহরণসহ ব্যাখ্যা করুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 614 (ET: N/A)]*

## 5. (b) Give example of week and strong entity sets. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 694 (ET: N/A)]*

## 6. Weak Entity and strong entity difference with relation. *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 CMPCT 660 (ET: N/A)]*

## 7. (c) What is a weak entity set? How the primary key is generated for weak entity set? *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 896 (ET: N/A)]*

## 8. What is a weak entity for data modeling using the entity relationship model find out any weak entity and its identify relationship for the school database? Which of the following table? Student(student_id, student_name, admission_year) Teacher(teacher_id, teacher_name, teacher_joindate) Course(course_id, subject_name, credit) *[BCC Assistant Programmer 12.02.2021 CMPCT 814 (ET: BUET)]*

## 9. (a) What is referential integrity? How do you impose in your database design? *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 795 (ET: N/A)]*

## 10. (a) Write down Integrity rules in database. *[National University Assistant Programmer 2020 CMPCT 976 (ET: DU)]*

## 11. What is constraints? Why use constraint? Difference between table level Cosntraint and column level Cosntraint. *[RAKUB Assistant Database Administrator 2020 CMPCT 1015 (ET: E-Zone)]*

## 12. (ক) Relationship degree কাকে বলে? উহা কত প্রকার ও কি কি? সংক্ষেপে লিখুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1068 (ET: N/A)]*

## 13. (খ) Relational Database Model কী? অন্যান্য মডেলের তুলনায় এর সুবিধা ও অসুবিধা গুলো লিখুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1094-1095 (ET: N/A)]*

## 14. What is cardinality and modality? *[Bangladesh Bank Assistant Programmer 2016 CMPCT 1265-1266 (ET: N/A)]*

## 15. 4(a) What do you mean by relational database ? Why does the term "relation" used? *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

## 16. You are designing a database for a Library. Explain the relationship between a "Book" table and a "Borrower" table. Is it 1-to-1, 1-to-Many, or Many-to-Many? Justify your answer. *[Combined Bank Assistant Programmer 17.01.2026]*

## 17. (২) (খ)রিলেশনশীপ কী? উদাহরণসহ One to One এবং Many to Many রিলেশন বর্ণনা করুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

# Data Warehousing, Data Mining & Business Intelligence (13)

## 1. Differentiate among Database, Data Warehouse and Data Mining with real world example. *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 517 (ET: MIST)]*

## 2. Discuss different tools and techniques to develop a Business Intelligence Dashboard for a bank. How can data be captured and aggregated from various sources within the bank to monitor the business performance? *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 519 (ET: MIST)]*

## 3. Software scenario question- Business Intelligence Model *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 521 (ET: MIST)]*

## 4. (খ) Big data বলতে কি বুঝায়? Big data এর বৈশিষ্ট্যগুলো লিখুন। *[BPSC Assistant Programmer (ICT Ministry) 2021 CMPCT 766 (ET: N/A)]*

## 5. Write down different stage of data mining? *[Combined 5 Banks Assistant Maintenance Engineer 2019 CMPCT 1055 (ET: AUST)]*
   a) Data Purification
   b) Data Integration
   c) Data Selection
   d) Data Transformation
   e) Data Mining (The Final Stage)
   f) Pattern Evaluation
   g) Knowledge Representation

## 6. Database tuning and database mining বলতে কী বোঝেন? *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1077 (ET: N/A)]*

## 7. (ক) Data Mining and Data Warehousing বলতে কী বোঝায়? এদের মধ্যে সম্পর্ক কী? এদের উপকারিতা কী? *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1095-1096 (ET: N/A)]*

## 8. What is Data warehouse? Why We Need Data Warehouse? Advantages of Data warehousing. *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 CMPCT 1162 (ET: N/A)]*

## 9. Explain data warehouse with figure. Describe fact table and dimension table with example. *[ICT Ministry Assistant Programmer 2017 CMPCT 1243-1244 (ET: N/A)]*

## 10. You have been hired as a Cloud Data Engineer to design a big data analytes pipeline for an e-commerce company. The company needs to: Ingest millions of real-time web server logs, Store and manage petabytes of raw and structured data, Process data for batch and stream analytics, Provide near real-time product recommendations, Run machine learning models at scale, *[Combined Bank Assistant Engineer (IT) / AME 24.01.2026]*

## 11. A financial services provider needs to handle massive streaming and historical log data to perform fraud analytics and ML-driven maintenance prediction. Identify five Hadoop ecosystem technologies appropriate for this use case and describe their roles. *[Combined Bank Assistant Engineer (IT) / AME 08.05.2026]*

## 12. Design a scalable big data analytics pipeline for an e-commerce platform that ingests real-time logs, stores petabyte-scale data, supports batch and stream processing, delivers near real-time recommendations, and runs large-scale machine learning models; from the following Hadoop ecosystem components - MapReduce, HDFS, YARN, HBase, ZooKeeper, Pig, Hive, Mahout, Chukwa, Cassandra, Avro, Oozie, Flume, Sqoop - select any five and explain the role of each component in this system. *[Combined Bank Assistant Engineer (IT) / AME 08.05.2026]*

## 13. From the following Hadoop ecosystem components: MapReduce, HDFS, YARN, HBase, ZooKeeper, Pig, Hive, Mahout, Chukwa, Cassandra, Avro, Oozie, Flume, Sqoop Identify five components from the list that you would use to design this pipeline. Justify the role of each chosen component in this scenario, focusing on its functionality. *[Combined Bank Assistant Engineer (IT) / AME 24.01.2026]*

# Indexing & Query Optimization (B-Tree, B+ Tree) (11)

## 1. How indexing improve query performance? *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 CMPCT 1431 (ET: BUET)]*

## 2. Briefly describe primary key, foreign key and indexing in relational database and their relationship. Do you think database indexing always makes applications faster? Explain your answer. *[Combined Bank Senior Officer (IT) 17.05.2024 (ET: BIBM)]*

**Table Name: STUDENT**
| Stu_Id | Stu_Name | Stu_Age |
|---|---|---|
| 101 | Steve | 23 |
| 102 | John | 24 |
| 103 | Robert | 28 |
| 104 | Steve | 29 |

**Course_enrollment table:**
| Course_Id | Stu_Id |
|---|---|
| C01 | 101 |
| C02 | 102 |
| C03 | 101 |
| C05 | 102 |
| C06 | 103 |
| C07 | 102 |

*[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 337 (ET: BIBM)]*

## 3. অথবা, (ক) Indexing এবং Hashing এর পদ্ধতিগুলো বর্ণনা করুন *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 612 (ET: N/A)]*

## 4. How does index tuning help in improving query performance? *[BDCCL Assistant Manager (Cloud) 14.10.2022 CMPCT 747 (ET: N/A)]*

## 5. Construct a B+ tree index structure on emp_id for the given relation employee as shown below with n=4. *[Titas Gas Assistant Engineer (CSE) 2021 CMPCT 824 (ET: BUET)]*

## 6. What is Indexing? Write down the usages of Indexing. *[RAKUB Assistant Database Administrator 2020 CMPCT 1015 (ET: E-Zone)]*

## 7. (খ) Database এর ক্ষেত্রে Indexing এর কার্যকারিতা বর্ণনা করুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1096 (ET: N/A)]*

## 8. (ক) Sorting and Indexing-এর মধ্যে পার্থক্য লিখুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1096 (ET: N/A)]*

## 9. What is the purpose of index in database? *[DESCO Assistant Engineer (CSE) 2016 CMPCT 1267 (ET: N/A)]*

## 10. How hashtable is used in database? *[DESCO Assistant Engineer (CSE) 2016 CMPCT 1267 (ET: N/A)]*

## 11. (২) (গ) ডেটাবেজ ইনডেক্সিং কী? ইনডেক্সিং এর সুবিধা অসুবিধা বর্ণনা করুন। ১+৪ = ৫ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

# Database Backup & Disaster Recovery (9)

## 1. Differentiate between full, incremental, and differential backups, and recommend a backup strategy for a bank that needs to minimize data loss and recovery time. *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

## 2. What do you understand about the IT disaster recovery plan? Describe your approach to disaster recovery and business continuity planning for the data centre of your office. *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 333 (ET: BIBM)]*

## 3. একটি MySQL database এর ডাটা ব্যাক আপ ও ব্যাক আপ করা ডাটা রিস্টোর করার কমান্ড লিখ। *[BTCL - Junior Assistant Manager ( Technical) 05.04.2024 CMPCT 382 (ET: BUET)]*

## 4. Difference between incremental backup and differential backup. Which is more suitable for the banking system? *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 319 (ET: N/A)]*

## 5. Database Data Loss based case study type question...... *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 321 (ET: N/A)]*

## 6. In the context of data management, what are the primary differences between data recovery and data backup? Provide real-world examples of when each is employed effectively. *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 539 (ET: MIST)]*

## 7. To achieve a '0-bit data loss' for its 24 x 7 x 365 banking operation, what steps or technology should an online bank employ to safeguard its data against any potential threats of data loss? *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 518 (ET: MIST)]*

## 8. MySQL database এর ক্ষেত্রে Backup and Restore করার কমান্ড লিখ? *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 CMPCT 865 (ET: BUET)]*

## 9. Describe what are the ways for no data loss? *[RAKUB Assistant Database Administrator 2020 CMPCT 1015-1016 (ET: E-Zone)]*

# PL/SQL & Database Triggers (9)

## 1. Explain Database Trigger with example. *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1453 (ET: N/A)]*

## 2. Database program with base and high- level language (SQL) to find out the interest rate from the given database table. *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 321 (ET: N/A)]*

## 3. (c) Define dynamic SQL and trigger with examples. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 693 (ET: N/A)]*

## 4. (a) What is the purpose of database trigger? Explain with an example. *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 887 (ET: N/A)]*

## 5. Suppose, ‘Employee’ table (emp_id, emp_name, dept_id, salary) and ‘Department’ table (dept_id, dept_name, increment_dept). Create a tigger to increment the salary of the employee by 10% whose salary is above 30000. *[PGCB Assistant Engineer (CSE) 30.09.2021 CMPCT 862 (ET: BUET)]*

## 6. (b) Describe the application of trigger in database. *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 795 (ET: N/A)]*

## 7. Write a program in pl/SQL to find the heighest paid employees from employee table and store the data in HighestPaidEmp table. *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 CMPCT 1199 (ET: N/A)]*

## 8. 8 (b) Why do we use a trigger? Write a trigger that inserts the timestamp in another table as soon as an insert or update is done in a table. 4 *[46th BCS Computer Science (971) (ET: BPSC)]*

## 9. What is trigger? When it is used? Write down some advantages of trigger. *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 (ET: CTI)]*

# SQL Joins & Operations (8)

## 1. Which join is used for including not matching all records with output? *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

## 2. What are the different types of join in SQL? *[DESCO Assistant Engineer 20.05.2023 CMPCT 580 (ET: DESCO)]*

## 3. Left joning and inner joining of a table. *[BTCL Assistant Manager (Technical) 2023 CMPCT 594 (ET: BUET)]*

## 4. What is inner join? Explain with syntax and example. *[Bangladesh Television Assistant Programmer 2019 CMPCT 1065 (ET: N/A)]*

## 5. (b) Explain JOIN and INNER-JOIN procedure. *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1143 (ET: N/A)]*

## 6. Define: (i) Left outer join (ii) Right outer join (iii) Full outer join (iv) One to many and (v) Many to many *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 CMPCT 1199 (ET: N/A)]*

## 7. What join should use when there is no match between two tables? *[DESCO Assistant Engineer (CSE) 2016 CMPCT 1266 (ET: N/A)]*

## 8. What is the difference among Inner join, Left outer join and right outer join? 5 *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

# Distributed & Parallel Databases (5)

## 1. (খ) Speedup এবং Scaleup চিত্রসহ ব্যাখ্যা করুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 613 (ET: N/A)]*

## 2. (ক) Data Fragmentation কী? ব্যাখ্যা করুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 613 (ET: N/A)]*

## 3. What is distributed database? *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 CMPCT 660 (ET: N/A)]*

## 4. Which of the following distributed database system over centralized database system? (a) Software cost (b) Software complexity (c) Slow response (d) Modular growth *[BCC Assistant Programmer 12.02.2021 CMPCT 812 (ET: BUET)]*

## 5. Explain the concept distributed DBMS. What are the features of DBMS? *[Bangladesh Bank Assistant Maintenance Engineer 2019 CMPCT 1054 (ET: BUET)]*

# Database Design & Data Types (3)

## 1. An institute wants to create a database table named STUDENT to store student information. The table should include the columns Roll Number, Name, Department, Email, and Admission Date. Specify the most appropriate SQL data type for each column and identify which column should be defined as the Primary Key, giving a brief justification for your choice. *[Officer (IT) 31 Jul 2026 bscs 03 (ET: N/A)]*

## 2. (c) Describe the difference between CHAR and VARCHAR data type. *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 795 (ET: N/A)]*

## 3. What is the domain in a relational database? Explain with an example. Show how you would use Alter table SQL command to add a domain on a database table. *[BPSC Assistant Programmer (Ministry of Health) 2021 CMPCT 916 (ET: N/A)]*

# NoSQL, NewSQL & Modern Databases (3)

## 1. What are the limitations of DBMS and how to related newsql with SQL and No-SQL. *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 CMPCT 1332 (ET: BUET)]*

## 2. Write difference between relational database and NoSQL database. *[Sonali Bank Ltd. Officer IT 2021 CMPCT 909 (ET: N/A)]*

## 3. A bank is considering replacing its relational database system with MongoDB for its core banking application. Discuss whether this is an appropriate decision and justify why an RDBMS or NoSQL database would be more suitable. *[Combined Bank Assistant Database Administrator 08.05.2026]*

# Database Connectivity (JDBC) (2)

## 1. What is JDBC? Explain the steps required to connect a Java application to a MySQL database. *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

## 2. (b) Explain embedded SQL with an appropriate example. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 693 (ET: N/A)]*

# Relational Keys (Candidate, Super, Primary, Foreign Key) (2)

## 1. Employee table( NID, Company_ID, Name, Mobile Number). Assume every record has a unique Mobile number. Find the number of super key, candidate key. And give example of two candidate key. *[PGCB Assistant Engineer (CSE) 17.05.2024 CMPCT 399 (ET: BUET)]*

## 2. Given the relation Employee(EmployeeID, NationalID, Email, Name, Department), where EmployeeID, NationalID, and Email are unique, identify the super keys, candidate keys, and the most appropriate primary key with justification. *[Combined Bank Assistant Database Administrator 08.05.2026]*

# Indexing in DBMS (1)

## 1. সূচকের ধরন কি? এখানে প্রশ্নের উত্তর বিষয়ভিত্তিক প্রকার লেখ। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

# Keys, Constraints & Database Objects (1)

## 1. (d) What are the purpose of Primary Key and Foreign Key in context with ‘Relational Database’? Write in short with examples. [5 marks] *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 334-335 (ET: BPSC)]*
