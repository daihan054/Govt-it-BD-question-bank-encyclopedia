# BUET Assistant Programmer (Exam Controller Office) — Important Question Set (Topic-Wise)

**Prepared by:** Question Setting Board — BUET Assistant Programmer (Controller of Examinations Office)  
**Exam Format:** Direct Written (1 Hour | Core CSE: Coding, SQL, Networking, OS, Architecture, DS & Algo, OOP, Web/Security, DLD, SE)

---

## 1. C Programming & Output Tracing

1. Write a C program to check whether a given string is a Palindrome or not (without using `strrev()`).
2. Write a C function that takes an integer array and its size, and determines whether the array is sorted in ascending order, descending order, or unordered.
3. Write a C program to find the second largest element in an unsorted integer array in a single pass ($O(n)$ time) without sorting the array.
4. Write a C program to print all prime numbers between $1$ and $N$, and calculate their sum.
5. Write a C program to compute the sum of the series: $1 + 2 + 4 + 7 + 11 + \dots$ up to $N$ terms.
6. Write a C program using recursion to reverse a string or compute the $N$-th Fibonacci number. Explain the base case and recursive step.
7. Write a C program to multiply two $3 \times 3$ matrices.
8. **Output Tracing (Pointers & Arrays):** What will be the output of the following C code?
   ```c
   #include <stdio.h>
   int main() {
       int arr[] = {10, 20, 30, 40, 50};
       int *p = arr;
       printf("%d ", *p++);
       printf("%d ", *++p);
       printf("%d\n", ++*p);
       return 0;
   }
   ```
9. **Output Tracing (Recursion):** Find the exact output of the following C function when called as `fun(4)`:
   ```c
   void fun(int n) {
       if (n <= 0) return;
       fun(n - 1);
       printf("%d ", n);
       fun(n - 2);
   }
   ```
10. **Output Tracing (Loop & Static Variable):** What will the following program print?
    ```c
    #include <stdio.h>
    int counter() {
        static int count = 1;
        return count++;
    }
    int main() {
        for (int i = 0; i < 4; i++)
            printf("%d ", counter());
        return 0;
    }
    ```

---

## 2. Database Management Systems (DBMS & SQL)

1. Consider the following Exam Controller Office schema:
   - `Students (student_id, name, dept, batch)`
   - `Courses (course_id, course_title, credit)`
   - `Results (student_id, course_id, semester, grade, gpa)`
   
   Write SQL queries for the following:
   - (a) Retrieve all student names, their course titles, and obtained grades for semester `'2025-1'`.
   - (b) Retrieve the names of students who obtained grade `'A+'` in more than 2 courses.
   - (c) Find the department-wise average GPA, sorted in descending order of average GPA, showing only departments with average GPA $\ge 3.20$.
   - (d) Find the name of the student(s) with the highest GPA in `'CSE'` department.
2. Given a table `Employee (emp_id, emp_name, dept_id, manager_id, salary, join_date)`:
   - (a) Write an SQL query to find duplicate `emp_name` values in the table.
   - (b) Write an SQL query to find employees who earn more than their manager.
   - (c) Write an SQL query to find the second highest salary without using `LIMIT`/`TOP`.
3. What is Normalization? Given an unnormalized table `ExamSheet(student_id, student_name, dept_name, dept_head, course_id, course_title, marks, grade)`, normalize it step-by-step up to 3NF/BCNF.
4. Explain Primary Key, Candidate Key, Super Key, and Foreign Key with a concrete example from a University Result Management System.
5. Design an ER Diagram for an **Online Certificate & Transcript Verification System** under the BUET Controller of Examinations Office. Clearly show entities, attributes, primary keys, and cardinality ratios (`1:1`, `1:M`, `M:N`).
6. What are the ACID properties of a database transaction? Briefly explain how `COMMIT` and `ROLLBACK` ensure Atomicity and Durability.
7. Differentiate between `DELETE`, `TRUNCATE`, and `DROP` in SQL.
8. What is Indexing in DBMS? Compare B-Tree vs. B+ Tree indexing and explain when indexing can degrade write performance.

---

## 3. Computer Networks & Subnetting

1. Differentiate between Circuit Switching and Packet Switching. Identify which of the two is predominantly used in Internet communication and justify why.
2. Given the IP address `192.168.111.169/28`, determine:
   - (i) Subnet Mask in dotted-decimal
   - (ii) Network Address
   - (iii) Broadcast Address
   - (iv) First and Last Usable Host IP
   - (v) Total number of valid hosts
3. Given the network `10.10.0.0/16`, divide it into **8 equal subnets**. Find the new subnet mask (in dotted-decimal and CIDR notation) and determine the first and last usable IP addresses of the **3rd subnet**.
4. Compare the OSI 7-layer model with the TCP/IP 4-layer model. List the exact protocol data units (PDUs) and two key protocols at the Transport and Application layers.
5. Differentiate between TCP and UDP. Why does DNS primarily use UDP, whereas HTTP/HTTPS uses TCP?
6. Explain the roles of DNS, DHCP, and NAT in a campus network like BUET.
7. A noiseless channel has a bandwidth of $3000\text{ Hz}$ transmitting a signal with $8$ discrete levels. Calculate the maximum bit rate using Nyquist's theorem. If the Signal-to-Noise Ratio (SNR) is $30\text{ dB}$, find the channel capacity using Shannon's theorem.
8. Given the dataword `101101` and generator polynomial $G(x) = x^3 + x + 1$, compute the CRC codeword to be transmitted.

---

## 4. Operating Systems & Linux

1. What is Deadlock? State the four necessary conditions for Deadlock (Coffman conditions) and explain Deadlock prevention vs. Deadlock avoidance (Banker's Algorithm).
2. Consider the following processes with Arrival Time and Burst Time:
   - $P_1$: Arrival = 0, Burst = 6
   - $P_2$: Arrival = 1, Burst = 4
   - $P_3$: Arrival = 2, Burst = 2
   - $P_4$: Arrival = 3, Burst = 3
   
   Draw the Gantt chart and calculate Average Waiting Time and Average Turnaround Time for:
   - (a) Preemptive SJF (SRTF)
   - (b) Round Robin with Time Quantum $q = 2$
3. Given the page reference string `1, 3, 0, 3, 5, 6, 3, 0, 5, 1` with **3 page frames**, calculate the total number of page faults using:
   - (a) FIFO
   - (b) LRU
4. What is Thrashing in virtual memory? How does the Working Set model help prevent it?
5. Differentiate between Process and Thread. Why is Multithreading preferred over multi-process architecture in a web/exam-portal server?
6. Write single-line Linux/Unix shell commands for the following tasks:
   - (a) Give read, write, execute permission to owner, read-execute to group, and no permission to others on `result.sh`.
   - (b) Count the number of lines containing the word `"FAILED"` in `exam_log.txt` (case-insensitive).
   - (c) Display real-time CPU and memory usage of running processes, and free RAM/swap memory.
   - (d) Find all `.sql` files inside `/var/backups` modified in the last 7 days.
   - (e) Kill a stuck process with PID `4521` forcefully.

---

## 5. Data Structures & Algorithms

1. Differentiate between Stack and Queue. Give two real-world computer science applications of each.
2. Convert the infix expression `(A + B * C) - D / (E ^ F)` into Postfix notation showing the stack state at each step.
3. Given the Post-order traversal of a binary tree: `D E B F G C A` and In-order traversal: `D B E A F C G`, reconstruct the binary tree and write its Pre-order traversal.
4. Insert the keys `15, 25, 10, 30, 20, 35, 5` sequentially into an initially empty Max-Heap (or BST) and show the final tree and its array representation.
5. Write an algorithm/function for **Binary Search** and derive its worst-case time complexity using Big-O notation.
6. Compare Merge Sort and Quick Sort in terms of Time Complexity (Best, Average, Worst), Space Complexity, and Stability.
7. Compare Adjacency Matrix and Adjacency List representations of a graph. For a sparse graph (e.g., $V = 10{,}000$, $E = 20{,}000$), which one is more memory- and time-efficient for BFS/DFS, and why?
8. Trace Dijkstra's shortest path algorithm on a small weighted directed graph (5 vertices) or explain why Dijkstra fails on graphs with negative-weight edges.

---

## 6. Computer Architecture & Digital Logic Design (DLD)

1. Differentiate between **SRAM** and **DRAM**. Also write the differences between **Cache Memory** and **Flash Memory**.
2. Explain the Memory Hierarchy (Registers → Cache → Main Memory → Secondary Storage) in terms of speed, cost per bit, and capacity. What is Cache Hit Ratio and Effective Access Time?
3. Differentiate between RISC and CISC architectures with examples.
4. What is Instruction Pipelining? Briefly explain the three types of pipeline hazards (Structural, Data, Control).
5. Differentiate between a Microprocessor and a Microcontroller. What are the roles of Program Counter (PC), Memory Address Register (MAR), and Instruction Register (IR)?
6. Simplify the Boolean function $F(A, B, C, D) = \Sigma m(0, 1, 2, 5, 8, 9, 10)$ using a Karnaugh Map (K-Map) and draw the simplified logic circuit.
7. Why are NAND and NOR gates called Universal Gates? Implement a 2-input XOR gate using only 2-input NAND gates (minimum 4 gates).
8. Differentiate between a Latch and a Flip-Flop. Also distinguish between Combinational and Sequential circuits with examples.
9. Convert `(110101.101)_2` to Octal and Hexadecimal, and perform `25 - 39` using 8-bit 2's complement binary arithmetic.

---

## 7. Object-Oriented Programming (OOP)

1. What is Polymorphism in OOP? Explain Compile-time Polymorphism (Method Overloading) and Runtime Polymorphism (Method Overriding) with C++ or Java code examples.
2. Differentiate between `public`, `private`, and `protected` access specifiers in C++/Java.
3. Compare Abstract Class vs. Interface in Java/OOP. When should you use an interface instead of an abstract class?
4. What is Encapsulation and Abstraction? How do getters/setters and access modifiers enforce encapsulation?
5. **Output Tracing (OOP):** Predict the output of a given C++/Java inheritance snippet involving constructor chaining and virtual/overridden methods.

---

## 8. Web Technology & Network Security

1. Write HTML and JavaScript code to create a student registration form with a **Student ID** field (must be exact format: 2 digits, 2 uppercase letters, 3 digits, e.g., `21CS045`) and validate it on submit without reloading the page.
2. Differentiate between HTTP and HTTPS. Explain how TLS/SSL ensures both Confidentiality and Integrity.
3. Differentiate between HTTP Session and HTTP Cookies, and between `GET` and `POST` requests.
4. What is the **Same-Origin Policy (SOP)** in web browsers? Why is it dangerous if two frames from different origins share DOM access?
5. Explain **SQL Injection (SQLi)** with a vulnerable login/result-lookup query example, and show how **Prepared Statements (Parameterized Queries)** prevent it.
6. Differentiate between **XSS (Cross-Site Scripting)** and **CSRF (Cross-Site Request Forgery)**, and state one mitigation for each.
7. Compare Symmetric Key Encryption (e.g., AES) vs. Asymmetric Key Encryption (e.g., RSA). Why does TLS use asymmetric encryption only during handshake and symmetric encryption for bulk data?
8. What is a Firewall? Differentiate between Packet-Filtering Firewall, Stateful Inspection Firewall, and Web Application Firewall (WAF).

---

## 9. Software Engineering

1. Compare the Waterfall model and Agile (Scrum) methodology. Which one is better suited for a university Exam Result Processing System with evolving academic rules, and why?
2. Differentiate between Verification and Validation, and between Black-Box Testing and White-Box Testing.
3. Distinguish between Unit Testing, Integration Testing, System Testing, Regression Testing, and User Acceptance Testing (UAT).
4. Draw a **Use Case Diagram** and a **Class Diagram** for a **University Course Registration & Grade Submission System**.
5. What are Coupling and Cohesion in software design? Why is "High Cohesion and Low Coupling" desirable?
