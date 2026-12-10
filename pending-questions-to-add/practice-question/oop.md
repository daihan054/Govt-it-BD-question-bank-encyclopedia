<!-- TOC START -->
**Table of Contents** — 6 subtopics · 26 questions

MCQ **practice questions** for **Object Oriented Programming**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Inheritance (8)](#inheritance-8)
- [Constructors & Destructors (6)](#constructors--destructors-6)
- [Abstract Classes (4)](#abstract-classes-4)
- [Polymorphism & Overloading (4)](#polymorphism--overloading-4)
- [Encapsulation & Access Modifiers (3)](#encapsulation--access-modifiers-3)
- [OOP Concepts & Principles (1)](#oop-concepts--principles-1)

<!-- TOC END -->

---

## Inheritance (8)

1. **Which of following is shared structure of a set of similar objects** *[nipu bhai mcq 744]*  
   (a)   
   (b) A Class  
   (c) Inheritance  
   (d) None of Above

   answer: b — A Class  
   explanation: A class is the shared structure, or blueprint, of a set of similar objects: it defines the data members and the methods that every object of that kind will have. Each object is one instance built from it.

2. **A private member of a class is visible to** *[nipu bhai mcq 744]*  
   (a) every where  
   (b) in sub class  
   (c) members to same package  
   (d) only members of same class

   answer: d — only members of same class  
   explanation: A private member is visible only inside the class in which it is declared — not to subclasses, not to other classes in the same package, and not from outside. Access from elsewhere has to go through public methods.

3. **We cannot create instance of** *[nipu bhai mcq 744]*  
   (a) Anonymous class  
   (b) Nested class  
   (c) Parent class  
   (d) Abstract class

   answer: d — Abstract class  
   explanation: You cannot create an object of an abstract class, because it is incomplete — it may contain methods with no body. You must first derive a concrete subclass that supplies the missing implementations.

4. **Consider:** *[nipu bhai mcq 744], [nipu bhai mcq 745], [nipu bhai mcq 747]*  
   ```cpp
   class A {
   private:
   int x;
   };
   ```
   Who can directly access x?

   (a) Any class  
   (b) Derived classes  
   (c) Any object of class A  
   (d) Member functions/friends with permitted access of class A

   answer: d — Member functions/friends with permitted access of class A  
   explanation: A private member is accessible directly from within its class (and permitted friends). It is not directly accessible from derived classes or outside code.

5. **Which Feature of OOP encourages the code reusability?** *[nipu bhai mcq 745]*  
   (a) Polymorphism  
   (b) Inheritance  
   (c) Abstraction  
   (d) Encapsulation

   answer: b — Inheritance  
   explanation: Inheritance is the feature that encourages reuse: a derived class automatically gets the data and the methods of its base class, so the same code serves many classes instead of being written again.

6. **Which language doesn't support single level inheritance?** *[nipu bhai mcq 745]*  
   (a) C language  
   (b) Java  
   (c) Kotlin  
   (d) C++

   answer: a — C language  
   explanation: C is not an object-oriented language — it has no classes, so it supports no form of inheritance at all. Java, Kotlin and C++ all support single level inheritance.

7. **Which of the following is not a type of inheritance?** *[nipu bhai mcq 747]*  
   (a) Multiple  
   (b) Multilevel  
   (c) Distributive  
   (d) Hierarchical

   answer: c — Distributive  
   explanation: The recognised kinds of inheritance are single, multiple, multilevel, hierarchical and hybrid. “Distributive” inheritance does not exist.

8. **Which inheritance type is used in the class given below?** *[nipu bhai mcq 747]*  
   ```cpp
   class A : public X, public Y
   {}
   ```

   (a) Multilevel inheritance  
   (b) Multiple inheritance  
   (c) Hybrid inheritance  
   (d) Hierarchical Inheritance

   answer: b — Multiple inheritance  
   explanation: The class in the listing derives from more than one base class at the same time, which is multiple inheritance. Multilevel would be a chain (A → B → C), and hierarchical would be several classes deriving from one base.

## Constructors & Destructors (6)

1. **The client in socket programming must know which information?** *[nipu bhai mcq 493]*  
   (a) IP address of Server  
   (b) Port number  
   (c) Both IP address of Server & Port number  
   (d) Only its own IP address

   answer: c — Both IP address of Server & Port number  
   explanation: The client in socket programming must know IP address of Server as it has to use that IP address in order to initialize the socket class constructor. That is how the client requests a connection to the server.

2. **Which of the following is not related to OOPS?** *[nipu bhai mcq 744]*  
   (a) Class and Object  
   (b) Constructor and Destructor  
   (c) Structure and Union  
   (d) Inheritance and Polymorphism

   answer: c — Structure and Union  
   explanation: Structure and union come from C and are plain data groupings with no inheritance, no methods and no access control, so they are not OOP concepts. Classes and objects, constructors and destructors, inheritance and polymorphism all are.

3. **Which of the following is correct for copy constructor?** *[nipu bhai mcq 745]*  
   (a) The argument object is passed by reference  
   (b) It can be defined with zero arguments  
   (c) Used when an object is passed by value to a function  
   (d) Used when a function returns an object

   answer: b — It can be defined with zero arguments  
   explanation: A copy constructor builds a new object as a copy of an existing one, so it takes the other object as a reference parameter: `Point(const Point &p)`. It is called when an object is passed or returned by value as well. NOTE: the book keys “it can be defined with zero arguments”, which is wrong — a zero-argument constructor is the default constructor, not a copy constructor.

4. **Which statement about a constructor is TRUE?** *[nipu bhai mcq 746]*  
   (a) It is used to initialize an object  
   (b) It must always return an integer  
   (c) It is inherited exactly like normal methods  
   (d) It must be declared static

   answer: a — It is used to initialize an object  
   explanation: A constructor is invoked when an object is created and is primarily used for object initialization.

5. **Which of the following is not a type of constructor?** *[nipu bhai mcq 746]*  
   (a) Copy constructor  
   (b) Friend constructor  
   (c) Default constructor  
   (d) Parameterized constructor

   answer: b — Friend constructor  
   explanation: There is no such thing as a friend constructor. The real kinds are the default (no-argument) constructor, the parameterized constructor and the copy constructor.

6. **Which statement is TRUE about a destructor in C++?** *[nipu bhai mcq 748]*  
   (a) It initializes an object  
   (b) It is called when an object is destroyed  
   (c) It must return int  
   (d) It can have multiple parameters

   answer: b — It is called when an object is destroyed  
   explanation: A destructor is used for cleanup when an object is destroyed.

## Abstract Classes (4)

1. **Consider three CPU-intensive processes which required 10, 20 and 30 time units and arrives at times 0, 2 and 6 respectively. How many context switches are needed if the operating system implements a shortest remaining time first scheduling algorithm? Do not count the context switch at time 0 and at the end.** *[nipu bhai mcq 558]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: Process will be executed as: P1 = 0 – 10 P2 = 10 - 30 P3 = 30 - 60 Context Switching is switching CPU from one process to another. So, 1 context switch is required to switch from P1 to P2. 2nd context switch is required to switch from P2 to P3. So, total number of context switch required are = 2

2. **An operating system implements a policy that requires a process to release all resources before making a request for another resource.** *[nipu bhai mcq 566]*  
   (a) Both starvation and deadlock can occur  
   (b) Starvation can occur but deadlock cannot occur  
   (c) Starvation cannot occur but deadlock can occur  
   (d) Neither starvation nor deadlock can occur

   answer: d — Neither starvation nor deadlock can occur  
   explanation: The given operating system follows deadlock prevention policy which also ensures neither starvation nor deadlock can occur.

3. **An operating system's primary function includes which of the following?** *[nipu bhai mcq 584]*  
   (a) Providing user interface  
   (b) Managing hardware resources  
   (c) Keeps track of each byte in main memory (RAM)  
   (d) All of the above

   answer: d — All of the above  
   explanation: Function of Operating System 1. Process Management Creates, schedules, and terminates processes. Handles multitasking and ensures CPU is shared efficiently. Manages process synchronization and communication (IPC – Interprocess Communication). 2. Memory Management Keeps track of each byte in main memory (RAM). 3. File System Management Organizes data in files and directories. Controls access permissions and storage allocation. Provides file operations: create, read, write, delete, copy, move. 4. Device/Hardware Management Manages I/O devices using device drivers. 5. Security and Access Control 6. User Interface Provides CLI (Command Line Interface) or GUI (Graphical User Interface). 7. Networking Manages network connections and protocols. 8. Job and Resource Scheduling Optimizes CPU, memory, and I/O usage. Implements scheduling algorithms like FCFS, SJF, Round Robin, Priority. 9. Error Detection and Handling Monitors the system for errors (hardware/software). Provides recovery mechanisms to maintain stability. 10. Performance Monitoring Tracks system performance. Provides logs and statistics for optimization and troubleshooting

4. **Which of following does not have a body** *[nipu bhai mcq 744]*  
   (a) An Interface  
   (b) A Class  
   (c) An Abstract Method  
   (d) none of above

   answer: c — An Abstract Method  
   explanation: An abstract method is declared with a signature but no body — the body must be supplied by a subclass that overrides it. A class always has a body, and an interface is a container rather than a single method.

## Polymorphism & Overloading (4)

1. **Which of the following is not the member of class?** *[nipu bhai mcq 745]*  
   (a) Static function  
   (b) Friend function  
   (c) Const function  
   (d) Virtual function

   answer: a — Static function  
   explanation: A friend function is not a member of the class; it is an outside function that the class merely grants access to its private parts. Static, const and virtual functions are all member functions.

2. **Which OOP feature allows the same interface/method call to behave differently for different objects?** *[nipu bhai mcq 746]*  
   (a) Encapsulation  
   (b) Inheritance  
   (c) Polymorphism  
   (d) Constructor

   answer: c — Polymorphism  
   explanation: One interface ↓ Multiple behaviors ↓ Polymorphism For example, draw() may behave differently for Circle, Rectangle, and Triangle.

3. **Which of the following concepts means waiting until runtime to determine which function to call?** *[nipu bhai mcq 747]*  
   (a) Data hiding  
   (b) Dynamic casting  
   (c) Dynamic binding  
   (d) Dynamic loading

   answer: c — Dynamic binding  
   explanation: Dynamic binding (late binding) means the decision about which function body to run is postponed to run time and made from the actual type of the object — in C++ this is what virtual functions give you.

4. **Which of the following is a mechanism of static polymorphism?** *[nipu bhai mcq 747]*  
   (a) Operator overloading  
   (b) Function overloading  
   (c) Templates  
   (d) All of the above

   answer: d — All of the above  
   explanation: Static (compile-time) polymorphism is resolved by the compiler, and operator overloading, function overloading and templates are all resolved at compile time, so all of them are mechanisms of static polymorphism. Virtual functions, by contrast, give dynamic polymorphism.

## Encapsulation & Access Modifiers (3)

1. **Which of the following networks extends a private network across public networks?** *[nipu bhai mcq 488]*  
   (a) virtual private network  
   (b) local area network  
   (c) storage area network  
   (d) enterprise private network

   answer: a — virtual private network  
   explanation: A virtual private network extends a private network across a public network, and enables users to send and receive data across shared or public networks as if their computing devices were directly connected to the private network. VPN provides enhanced security and online anonymity to users on the internet. It is also used to unblock websites which are unavailable in certain regions.

2. **Suppose B is derived from A. A has a private member x.** *[nipu bhai mcq 747]*  
   Can B directly access x? [nipu bhai mcq 747]

   (a) Yes, always  
   (b) No  
   (c) Yes, if B is in the same package  
   (d) Yes, if x is static

   answer: b — No  
   explanation: Private members are not directly accessible by derived classes. This is a common exam trap: private → NOT directly accessible in child protected → directly accessible in child public → accessible according to visibility rules

3. **Which statement best distinguishes abstraction from encapsulation?** *[nipu bhai mcq 747]*  
   (a) Abstraction hides implementation details; encapsulation controls access to data  
   (b) Abstraction means inheritance; encapsulation means polymorphism  
   (c) Both are exactly the same  
   (d) Encapsulation hides only methods

   answer: a — Abstraction hides implementation details; encapsulation controls access to data  
   explanation: Abstraction → WHAT to expose Encapsulation → HOW to protect/bundle data Example: You use an ATM without knowing its internal implementation (abstraction), while your account data is protected inside the system (encapsulation).

## OOP Concepts & Principles (1)

1. **Which of the following is not a database model** *[nipu bhai mcq 737]*  
   (a) Network Database Model  
   (b) Relational Database Model  
   (c) Object Oriented Database Model  
   (d) None

   answer: d — None  
   explanation: 35. A relational database contains a relation EMPLOYEE(Emp_ID, Name, Dept, Salary) having 500 tuples and 4 attributes. Consider the following statements: 1. The cardinality of the relation is 500.
