# BB AD(ICT) FINAL EXAM ONE

**70 questions** — staged here to be folded into the question bank.

| | |
|---|---|
| Category | All |
| Questions | 70 |
| Time limit | 40 min |
| Passing score | 50% |
| Max attempts | 3 |
| Status | RUNNING |
| Live window | 2026-12-08T14:22:00.000Z → 2026-12-09T17:59:00.000Z |
| Source | https://clouditbd.org/free-exam/aa06ce12-8148-4f73-a96d-cfa2999be33d |

> These questions, answer keys and explanations are **clouditbd.org's own content**, not transcribed from an original question paper. Before any of this moves into `all-previous-year-question/mcq/`, it needs a real source tag per RULE 1c/1d — these are practice questions, so they are not previous-year questions.

---

**1. What is the output of the following C code?
int i; if (printf("4")) i = 6; else i = 1; printf("%d", i);** **[Nipu bhai clouditorg exam]**

- **A)** 41
- **B)** 1
- **C)** 46
- **D)** 6

**Answer:** C) 46  
**Explanation:** printf("4") prints 4 and returns 1 (true), so i = 6 and the output is 46.

**2. How many times will the loop iterate?
for (i = 1; i != 9; i += 2) printf("%d", i);** **[Nipu bhai clouditorg exam]**

- **A)** Infinite
- **B)** 9
- **C)** 4
- **D)** 5

**Answer:** C) 4  
**Explanation:** i takes the values 1, 3, 5, 7; when i becomes 9 the condition i != 9 is false, so the body runs 4 times.

**3. Which statement terminates a loop immediately in C?** **[Nipu bhai clouditorg exam]**

- **A)** continue
- **B)** exit loop
- **C)** return only
- **D)** break

**Answer:** D) break  
**Explanation:** break leaves the loop at once; continue only skips to the next iteration.

**4. Suppose a C program has the floating constant 2.5. What is the best way to treat it as a float data type?** **[Nipu bhai clouditorg exam]**

- **A)** 2.5d
- **B)** float(2.5)
- **C)** 2.5f
- **D)** (double)2.5

**Answer:** C) 2.5f  
**Explanation:** The suffix f or F makes the constant a float literal.

**5. What is the output of: char *s = "Computer"; printf("%d", strlen(s));** **[Nipu bhai clouditorg exam]**

- **A)** 9
- **B)** 7
- **C)** Undefined
- **D)** 8

**Answer:** D) 8  
**Explanation:** strlen counts the characters of "Computer" (8), without the null terminator.

**6. The statement printf("%d", 4 ? 0 ? 3 : 8 : 5); prints** **[Nipu bhai clouditorg exam]**

- **A)** 8
- **B)** 3
- **C)** 5
- **D)** 0

**Answer:** A) 8  
**Explanation:** It is evaluated as 4 ? (0 ? 3 : 8) : 5. Since 4 is true we take (0 ? 3 : 8) which is 8.

**7. #define SQ(x) x*x
What is printed by printf("%d", SQ(4+1));** **[Nipu bhai clouditorg exam]**

- **A)** 9
- **B)** 16
- **C)** 10
- **D)** 25

**Answer:** A) 9  
**Explanation:** The macro expands to 4+1*4+1 = 4+4+1 = 9.

**8. Which keyword is used to define a function in Python?** **[Nipu bhai clouditorg exam]**

- **A)** def
- **B)** function
- **C)** define
- **D)** func

**Answer:** A) def  
**Explanation:** def starts a function definition in Python.

**9. What is the time complexity of inserting a new node at the beginning of a singly linked list?** **[Nipu bhai clouditorg exam]**

- **A)** O(n)
- **B)** O(n²)
- **C)** O(log n)
- **D)** O(1)

**Answer:** D) O(1)  
**Explanation:** Only the new node's pointer and the head pointer change.

**10. Keys 8, 3, 10, 1, 6 are inserted into an empty BST. Its inorder traversal is** **[Nipu bhai clouditorg exam]**

- **A)** 10, 8, 6, 3, 1
- **B)** 8, 3, 1, 6, 10
- **C)** 1, 3, 6, 8, 10
- **D)** 1, 6, 3, 10, 8

**Answer:** C) 1, 3, 6, 8, 10  
**Explanation:** Inorder traversal of a BST gives the keys in ascending order.

**11. Which data structure is required to check whether an expression has balanced parentheses?** **[Nipu bhai clouditorg exam]**

- **A)** Queue
- **B)** Tree
- **C)** Stack
- **D)** Array only

**Answer:** C) Stack  
**Explanation:** Each closing bracket is matched with the most recent unmatched opening bracket.

**12. Keys 12, 5, 18, 2, 9, 15, 20, 1 are inserted into an empty BST. How many nodes are in the left subtree of the root?** **[Nipu bhai clouditorg exam]**

- **A)** 3
- **B)** 7
- **C)** 4
- **D)** 5

**Answer:** C) 4  
**Explanation:** Keys smaller than 12 are 5, 2, 9 and 1, so the left subtree has 4 nodes.

**13. A binary tree has root 20, left child 10 and right child 30. Its post-order traversal is** **[Nipu bhai clouditorg exam]**

- **A)** 30, 10, 20
- **B)** 10, 30, 20
- **C)** 20, 10, 30
- **D)** 10, 20, 30

**Answer:** B) 10, 30, 20  
**Explanation:** Post-order is left, right, root.

**14. What is the maximum number of edges in a simple graph with 6 vertices?** **[Nipu bhai clouditorg exam]**

- **A)** 15
- **B)** 6
- **C)** 12
- **D)** 30

**Answer:** A) 15  
**Explanation:** n(n-1)/2 = 6 x 5 / 2 = 15.

**15. Keys 25, 10, 12, 15, 30, 28, 35 are inserted into an empty BST. What is its height (maximum distance of a leaf from the root)?** **[Nipu bhai clouditorg exam]**

- **A)** 2
- **B)** 6
- **C)** 3
- **D)** 4

**Answer:** C) 3  
**Explanation:** The longest path is 25 → 10 → 12 → 15, which has 3 edges.

**16. The value of the postfix expression 4 5 + 3 * is** **[Nipu bhai clouditorg exam]**

- **A)** 19
- **B)** 23
- **C)** 27
- **D)** 17

**Answer:** C) 27  
**Explanation:** (4 + 5) x 3 = 27.

**17. Which sorting algorithm is best suited to sort a random linked list with minimum time complexity?** **[Nipu bhai clouditorg exam]**

- **A)** Heap sort
- **B)** Merge sort
- **C)** Quick sort
- **D)** Insertion sort

**Answer:** B) Merge sort  
**Explanation:** Merge sort needs no random access and runs in O(n log n) on linked lists.

**18. Which data structure is used for Breadth First Traversal of a graph?** **[Nipu bhai clouditorg exam]**

- **A)** Queue
- **B)** Stack
- **C)** Array
- **D)** Tree

**Answer:** A) Queue  
**Explanation:** BFS visits vertices level by level using a queue.

**19. Which of the following correctly describes bubble sort?** **[Nipu bhai clouditorg exam]**

- **A)** It repeatedly selects the smallest element
- **B)** It divides the list in halves and merges them
- **C)** It inserts each element into the sorted part
- **D)** It repeatedly compares adjacent elements and swaps them if they are out of order

**Answer:** D) It repeatedly compares adjacent elements and swaps them if they are out of order  
**Explanation:** Bubble sort bubbles the largest elements to the end by swapping adjacent pairs.

**20. What is the time complexity of binary search?** **[Nipu bhai clouditorg exam]**

- **A)** O(n log n)
- **B)** O(log n)
- **C)** O(1)
- **D)** O(n)

**Answer:** B) O(log n)  
**Explanation:** The search range is halved at every step.

**21. For randomized quicksort (random pivot), the average-case and worst-case time complexities are** **[Nipu bhai clouditorg exam]**

- **A)** O(n log n) and O(n²)
- **B)** O(n log n) and O(n)
- **C)** O(n²) and O(n³)
- **D)** O(n) and O(n²)

**Answer:** A) O(n log n) and O(n²)  
**Explanation:** Random pivots make bad splits unlikely, but the worst case is still quadratic.

**22. Which of the following algorithms uses divide and conquer?** **[Nipu bhai clouditorg exam]**

- **A)** Bubble sort
- **B)** Selection sort
- **C)** Merge sort
- **D)** Linear search

**Answer:** C) Merge sort  
**Explanation:** Merge sort splits the list, sorts the parts and merges them.

**23. Solve T(n) = 2T(n/2) + n.** **[Nipu bhai clouditorg exam]**

- **A)** Θ(n log n)
- **B)** Θ(n²)
- **C)** Θ(log n)
- **D)** Θ(n)

**Answer:** A) Θ(n log n)  
**Explanation:** n^(log₂2) = n matches f(n) = n, so the Master theorem gives Θ(n log n).

**24. How many swaps does bubble sort need to sort 3, 1, 2 in ascending order?** **[Nipu bhai clouditorg exam]**

- **A)** 1
- **B)** 6
- **C)** 2
- **D)** 3

**Answer:** C) 2  
**Explanation:** Swaps equal the number of inversions: (3,1) and (3,2) = 2.

**25. Which sorting algorithm is the best choice for an almost sorted array?** **[Nipu bhai clouditorg exam]**

- **A)** Merge sort
- **B)** Selection sort
- **C)** Heap sort
- **D)** Insertion sort

**Answer:** D) Insertion sort  
**Explanation:** Insertion sort runs in O(n + number of inversions), which is nearly linear for almost sorted data.

**26. Which of the following is a greedy algorithm?** **[Nipu bhai clouditorg exam]**

- **A)** Floyd-Warshall algorithm
- **B)** Merge sort
- **C)** Bellman-Ford algorithm
- **D)** Kruskal's algorithm

**Answer:** D) Kruskal's algorithm  
**Explanation:** Kruskal's algorithm repeatedly picks the smallest-weight edge that does not form a cycle.

**27. Which SQL command is used to retrieve data from a database?** **[Nipu bhai clouditorg exam]**

- **A)** UPDATE
- **B)** INSERT
- **C)** DELETE
- **D)** SELECT

**Answer:** D) SELECT  
**Explanation:** SELECT reads data from one or more tables.

**28. Which SQL clause is used to filter rows in a query?** **[Nipu bhai clouditorg exam]**

- **A)** ORDER BY
- **B)** WHERE
- **C)** SELECT
- **D)** GROUP BY

**Answer:** B) WHERE  
**Explanation:** WHERE filters rows before grouping.

**29. Which normal form is used to remove partial dependency?** **[Nipu bhai clouditorg exam]**

- **A)** Second Normal Form (2NF)
- **B)** None of the above
- **C)** Third Normal Form (3NF)
- **D)** First Normal Form (1NF)

**Answer:** A) Second Normal Form (2NF)  
**Explanation:** 2NF removes partial dependency of non-key attributes on part of a composite key.

**30. Which symbol is used as a wildcard in the SQL LIKE operator?** **[Nipu bhai clouditorg exam]**

- **A)** %
- **B)** @
- **C)** #
- **D)** &

**Answer:** A) %  
**Explanation:** % matches any sequence of characters.

**31. Which SQL command gives a user permission to access a table?** **[Nipu bhai clouditorg exam]**

- **A)** GRANT
- **B)** COMMIT
- **C)** CREATE
- **D)** REVOKE

**Answer:** A) GRANT  
**Explanation:** GRANT gives privileges; REVOKE takes them back.

**32. Which key uniquely identifies each row of a table and cannot be NULL?** **[Nipu bhai clouditorg exam]**

- **A)** Composite attribute
- **B)** Index only
- **C)** Primary key
- **D)** Foreign key

**Answer:** C) Primary key  
**Explanation:** A primary key must be unique and non-NULL.

**33. In an ER diagram, a relationship is represented by a** **[Nipu bhai clouditorg exam]**

- **A)** Circle
- **B)** Diamond
- **C)** Rectangle
- **D)** Ellipse

**Answer:** B) Diamond  
**Explanation:** Rectangle = entity, ellipse = attribute, diamond = relationship.

**34. Which SQL command removes all rows of a table but keeps the table structure?** **[Nipu bhai clouditorg exam]**

- **A)** DELETE DATABASE
- **B)** DROP
- **C)** TRUNCATE
- **D)** ALTER

**Answer:** C) TRUNCATE  
**Explanation:** TRUNCATE empties the table; DROP removes the table itself.

**35. How many layers are there in the OSI model?** **[Nipu bhai clouditorg exam]**

- **A)** 7
- **B)** 4
- **C)** 5
- **D)** 6

**Answer:** A) 7  
**Explanation:** The OSI model has seven layers.

**36. Routing is performed at which layer of the OSI model?** **[Nipu bhai clouditorg exam]**

- **A)** Physical layer
- **B)** Network layer
- **C)** Transport layer
- **D)** Data Link layer

**Answer:** B) Network layer  
**Explanation:** Routing uses IP addresses at Layer 3.

**37. What is the default port number of HTTPS?** **[Nipu bhai clouditorg exam]**

- **A)** 21
- **B)** 80
- **C)** 25
- **D)** 443

**Answer:** D) 443  
**Explanation:** HTTPS uses port 443 (HTTP uses 80).

**38. DNS is used to** **[Nipu bhai clouditorg exam]**

- **A)** Assign IP addresses automatically
- **B)** Convert a domain name into an IP address
- **C)** Filter packets
- **D)** Encrypt traffic

**Answer:** B) Convert a domain name into an IP address  
**Explanation:** DNS is the phonebook of the Internet.

**39. What is the broadcast address of 192.168.5.70/26?** **[Nipu bhai clouditorg exam]**

- **A)** 192.168.5.126
- **B)** 192.168.5.127
- **C)** 192.168.5.63
- **D)** 192.168.5.255

**Answer:** B) 192.168.5.127  
**Explanation:** /26 gives blocks of 64; 70 lies in 64-127, so the broadcast address is 192.168.5.127.

**40. How many usable host addresses are there in a /28 network?** **[Nipu bhai clouditorg exam]**

- **A)** 15
- **B)** 30
- **C)** 16
- **D)** 14

**Answer:** D) 14  
**Explanation:** 2^4 - 2 = 14.

**41. Which of the following is a private IP address?** **[Nipu bhai clouditorg exam]**

- **A)** 8.8.4.4
- **B)** 100.1.1.1
- **C)** 11.0.0.1
- **D)** 172.20.1.5

**Answer:** D) 172.20.1.5  
**Explanation:** The private range 172.16.0.0 - 172.31.255.255 includes 172.20.1.5.

**42. What is the first message sent by a DHCP client?** **[Nipu bhai clouditorg exam]**

- **A)** Acknowledge
- **B)** Offer
- **C)** Discover
- **D)** Request

**Answer:** C) Discover  
**Explanation:** DORA = Discover, Offer, Request, Acknowledge.

**43. A switch forwards frames using the** **[Nipu bhai clouditorg exam]**

- **A)** DNS cache
- **B)** IP routing table only
- **C)** MAC address table
- **D)** Port number list

**Answer:** C) MAC address table  
**Explanation:** A switch is a Layer 2 device that learns MAC addresses.

**44. What is the primary function of Network Address Translation (NAT)?** **[Nipu bhai clouditorg exam]**

- **A)** Convert private IP addresses into public IP addresses
- **B)** Block viruses
- **C)** Assign MAC addresses
- **D)** Encrypt network traffic

**Answer:** A) Convert private IP addresses into public IP addresses  
**Explanation:** NAT lets many private hosts share a public IP address.

**45. The CIA triad stands for** **[Nipu bhai clouditorg exam]**

- **A)** Confidentiality, Identity, Authorization
- **B)** Control, Identity, Access
- **C)** Cipher, Integrity, Authentication
- **D)** Confidentiality, Integrity, Availability

**Answer:** D) Confidentiality, Integrity, Availability  
**Explanation:** These are the three basic goals of information security.

**46. A DoS attack mainly affects which goal of the CIA triad?** **[Nipu bhai clouditorg exam]**

- **A)** Authentication
- **B)** Integrity
- **C)** Availability
- **D)** Confidentiality

**Answer:** C) Availability  
**Explanation:** DoS makes the service unavailable to legitimate users.

**47. Which of the following is mainly used to check the integrity of a file?** **[Nipu bhai clouditorg exam]**

- **A)** A proxy
- **B)** A hash function
- **C)** A VPN
- **D)** A firewall

**Answer:** B) A hash function  
**Explanation:** A changed file gives a different hash value.

**48. What is a firewall?** **[Nipu bhai clouditorg exam]**

- **A)** A network security system that filters traffic using rules
- **B)** A device for printing documents
- **C)** A device for storing data
- **D)** A software for creating presentations

**Answer:** A) A network security system that filters traffic using rules  
**Explanation:** A firewall allows or blocks traffic according to security rules.

**49. Which statement about IDS and IPS is correct?** **[Nipu bhai clouditorg exam]**

- **A)** Both only block
- **B)** IDS detects and alerts; IPS detects and blocks
- **C)** Both only alert
- **D)** IDS blocks, IPS only alerts

**Answer:** B) IDS detects and alerts; IPS detects and blocks  
**Explanation:** An IPS sits inline and can block attacks automatically.

**50. Which of the following is a passive attack?** **[Nipu bhai clouditorg exam]**

- **A)** Replay attack
- **B)** Packet sniffing
- **C)** DoS
- **D)** IP spoofing

**Answer:** B) Packet sniffing  
**Explanation:** A passive attack only listens and does not change data.

**51. Which malware spreads by itself across a network without needing a host file?** **[Nipu bhai clouditorg exam]**

- **A)** Virus
- **B)** Worm
- **C)** Trojan
- **D)** Adware

**Answer:** B) Worm  
**Explanation:** A worm is self-replicating; a virus needs a host file and user action.

**52. Which cryptographic algorithm is asymmetric?** **[Nipu bhai clouditorg exam]**

- **A)** Triple DES
- **B)** AES
- **C)** DES
- **D)** RSA

**Answer:** D) RSA  
**Explanation:** RSA uses a public/private key pair.

**53. If the time quantum of round-robin scheduling becomes very large, the algorithm degenerates into** **[Nipu bhai clouditorg exam]**

- **A)** First-Come-First-Served (FCFS)
- **B)** Priority scheduling
- **C)** Shortest Job First
- **D)** Shortest Time Remaining

**Answer:** A) First-Come-First-Served (FCFS)  
**Explanation:** With a huge quantum every process finishes in a single turn, in arrival order.

**54. Which of the following is NOT a necessary condition for deadlock?** **[Nipu bhai clouditorg exam]**

- **A)** Preemption
- **B)** Circular wait
- **C)** Hold and wait
- **D)** Mutual exclusion

**Answer:** A) Preemption  
**Explanation:** The necessary conditions are mutual exclusion, hold and wait, no preemption and circular wait.

**55. Thrashing in an operating system means** **[Nipu bhai clouditorg exam]**

- **A)** Excessive paging that slows the system
- **B)** CPU overheating
- **C)** A virus attack
- **D)** A deadlock between processes

**Answer:** A) Excessive paging that slows the system  
**Explanation:** The system spends more time swapping pages than doing useful work.

**56. Paging divides memory into** **[Nipu bhai clouditorg exam]**

- **A)** Variable-size blocks
- **B)** Fixed-size blocks
- **C)** Files
- **D)** Only two parts

**Answer:** B) Fixed-size blocks  
**Explanation:** Logical memory is divided into pages and physical memory into frames of equal size.

**57. Which of the following memories needs refreshing?** **[Nipu bhai clouditorg exam]**

- **A)** SRAM
- **B)** DRAM
- **C)** ROM
- **D)** All of them

**Answer:** B) DRAM  
**Explanation:** DRAM stores bits in capacitors that leak charge.

**58. Which of the following is at the top (fastest) of the memory hierarchy?** **[Nipu bhai clouditorg exam]**

- **A)** Secondary storage
- **B)** Registers
- **C)** Magnetic tape
- **D)** Main memory

**Answer:** B) Registers  
**Explanation:** Registers are the fastest and smallest memory.

**59. Which RAID level gives the highest speed at the cost of reliability?** **[Nipu bhai clouditorg exam]**

- **A)** RAID 5
- **B)** RAID 0
- **C)** RAID 6
- **D)** RAID 1

**Answer:** B) RAID 0  
**Explanation:** RAID 0 stripes data without redundancy.

**60. Which gate is called a universal gate?** **[Nipu bhai clouditorg exam]**

- **A)** OR
- **B)** NAND
- **C)** XOR
- **D)** AND

**Answer:** B) NAND  
**Explanation:** Any logic function can be built using only NAND gates.

**61. The word length of a computer is measured in** **[Nipu bhai clouditorg exam]**

- **A)** Millimeters
- **B)** Metres
- **C)** Bits
- **D)** Pixels

**Answer:** C) Bits  
**Explanation:** Word length is the number of bits processed at once.

**62. Which OOP feature allows the same operation to behave differently depending on the object?** **[Nipu bhai clouditorg exam]**

- **A)** Abstraction
- **B)** Inheritance
- **C)** Encapsulation
- **D)** Polymorphism

**Answer:** D) Polymorphism  
**Explanation:** Polymorphism means many forms of one operation.

**63. Which OOP characteristic binds data and methods together as one unit?** **[Nipu bhai clouditorg exam]**

- **A)** Projection
- **B)** Encapsulation
- **C)** Polymorphism
- **D)** Inheritance

**Answer:** B) Encapsulation  
**Explanation:** Encapsulation wraps data and the methods that work on it into a class.

**64. Testing done by real users in the real environment with actual data is** **[Nipu bhai clouditorg exam]**

- **A)** Alpha testing
- **B)** Smoke testing
- **C)** Unit testing
- **D)** Beta testing

**Answer:** D) Beta testing  
**Explanation:** Alpha testing is internal; beta testing is done by real users.

**65. Which SDLC model is built around risk analysis in every cycle?** **[Nipu bhai clouditorg exam]**

- **A)** Big bang model
- **B)** Waterfall model
- **C)** Code-and-fix model
- **D)** Spiral model

**Answer:** D) Spiral model  
**Explanation:** The Spiral model repeats cycles with risk analysis in each one.

**66. Which programming languages are traditionally associated with Artificial Intelligence?** **[Nipu bhai clouditorg exam]**

- **A)** HTML and CSS
- **B)** SQL and XML
- **C)** COBOL and FORTRAN
- **D)** LISP and PROLOG

**Answer:** D) LISP and PROLOG  
**Explanation:** LISP and PROLOG were designed for symbolic AI programming.

**67. In the A* search algorithm, the evaluation function is** **[Nipu bhai clouditorg exam]**

- **A)** f(n) = g(n) + h(n)
- **B)** f(n) = h(n) only
- **C)** f(n) = g(n) - h(n)
- **D)** f(n) = g(n) x h(n)

**Answer:** A) f(n) = g(n) + h(n)  
**Explanation:** g(n) is the cost so far and h(n) is the heuristic estimate to the goal.

**68. Book : Cover :: Painting : ?** **[Nipu bhai clouditorg exam]**

- **A)** Wall
- **B)** Example
- **C)** Frame
- **D)** Colour

**Answer:** C) Frame  
**Explanation:** A cover surrounds a book just as a frame surrounds a painting.

**69. 13 : 169 :: 17 : ?** **[Nipu bhai clouditorg exam]**

- **A)** 259
- **B)** 279
- **C)** 299
- **D)** 289

**Answer:** D) 289  
**Explanation:** The second number is the square of the first: 17² = 289.

**70. What comes next in the series 2, 6, 12, 20, 30, ?** **[Nipu bhai clouditorg exam]**

- **A)** 44
- **B)** 36
- **C)** 42
- **D)** 40

**Answer:** C) 42  
**Explanation:** The differences are 4, 6, 8, 10, so the next difference is 12: 30 + 12 = 42.

---

## Answer key

```
1-C     2-C     3-D     4-C     5-D     6-A     7-A     8-A     9-D     10-C
11-C    12-C    13-B    14-A    15-C    16-C    17-B    18-A    19-D    20-B
21-A    22-C    23-A    24-C    25-D    26-D    27-D    28-B    29-A    30-A
31-A    32-C    33-B    34-C    35-A    36-B    37-D    38-B    39-B    40-D
41-D    42-C    43-C    44-A    45-D    46-C    47-B    48-A    49-B    50-B
51-B    52-D    53-A    54-A    55-A    56-B    57-B    58-B    59-B    60-B
61-C    62-D    63-B    64-D    65-D    66-D    67-A    68-C    69-D    70-C
```
