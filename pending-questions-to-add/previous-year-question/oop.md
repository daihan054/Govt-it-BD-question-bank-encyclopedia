<!-- TOC START -->
**Table of Contents** — 6 subtopics · 37 questions

MCQ **previous-year questions** for **Object Oriented Programming**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Inheritance (11)](#inheritance-11)
- [Polymorphism & Overloading (11)](#polymorphism--overloading-11)
- [Constructors & Destructors (6)](#constructors--destructors-6)
- [Encapsulation & Access Modifiers (4)](#encapsulation--access-modifiers-4)
- [OOP Concepts & Principles (3)](#oop-concepts--principles-3)
- [Abstract Classes (2)](#abstract-classes-2)

<!-- TOC END -->

---

## Inheritance (11)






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

9. **Which of the following is NOT an object-oriented programming principle?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Encapsulation  
   (b) Inheritance generally  
   (c) Polymorphism  
   (d) Compilation

   answer: d — Compilation  
   explanation: The four main OOP principles are: Encapsulation, Inheritance, Polymorphism, and Abstraction.

10. **Which OOP concept allows a subclass to provide its own implementation of a method inherited from a superclass?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) Encapsulation  
   (b) Method overriding  
   (c) Method overloading  
   (d) Data abstraction

   answer: b — Method overriding  
   explanation: Method Overriding is an OOP concept in which a subclass (child class) provides its own implementation of a method that is already defined in its superclass (parent class). \*\*Example:\*\* ```java class Animal { void sound() { System.out.println("Animal makes sound"); } } class Dog extends Animal { @Override void sound() { System.out.println("Dog barks"); } } ``` Here: - Animal is the superclass. - Dog is the subclass. - Both classes have a method named sound(). - The Dog class overrides the inherited sound() method. Overloading: Same method name but different parameters.

11. **OOP stands for** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Object Oriented Programming  
   (b) Open office Protocol  
   (c) Object Operating Program  
   (d) Output Oriented Process

   answer: a — Object Oriented Programming  
   explanation: OOP = Object Oriented Programming. Four common features are: Encapsulation, Inheritance, Polymorphism and Abstraction.

## Polymorphism & Overloading (11)







1. **Which protocol can cause overload on a managed device?** *[ICB Assistant Programmer 2017 nipu bhai mcq 486]*  
   (a) Netflow  
   (b) WCCP  
   (c) IP SLA  
   (d) SNMP

   answer: d — SNMP  
   explanation: SNMP can overload a managed device: every poll makes the agent gather and send statistics, so a short polling interval across many objects eats the device's CPU. NetFlow, WCCP and IP SLA are lighter in this respect.

2. **Which of the following is not the member of class?** *[nipu bhai mcq 745]*  
   (a) Static function  
   (b) Friend function  
   (c) Const function  
   (d) Virtual function

   answer: a — Static function  
   explanation: A friend function is not a member of the class; it is an outside function that the class merely grants access to its private parts. Static, const and virtual functions are all member functions.

3. **Which OOP feature allows the same interface/method call to behave differently for different objects?** *[nipu bhai mcq 746]*  
   (a) Encapsulation  
   (b) Inheritance  
   (c) Polymorphism  
   (d) Constructor

   answer: c — Polymorphism  
   explanation: One interface ↓ Multiple behaviors ↓ Polymorphism For example, draw() may behave differently for Circle, Rectangle, and Triangle.

4. **Which of the following concepts means waiting until runtime to determine which function to call?** *[nipu bhai mcq 747]*  
   (a) Data hiding  
   (b) Dynamic casting  
   (c) Dynamic binding  
   (d) Dynamic loading

   answer: c — Dynamic binding  
   explanation: Dynamic binding (late binding) means the decision about which function body to run is postponed to run time and made from the actual type of the object — in C++ this is what virtual functions give you.

5. **Which of the following is a mechanism of static polymorphism?** *[nipu bhai mcq 747]*  
   (a) Operator overloading  
   (b) Function overloading  
   (c) Templates  
   (d) All of the above

   answer: d — All of the above  
   explanation: Static (compile-time) polymorphism is resolved by the compiler, and operator overloading, function overloading and templates are all resolved at compile time, so all of them are mechanisms of static polymorphism. Virtual functions, by contrast, give dynamic polymorphism.

6. **Which OOP concept allows the same interface or method call to exhibit different behavior depending on the actual object?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Encapsulation only  
   (b) Serialization  
   (c) Polymorphism  
   (d) Tokenization

   answer: c — Polymorphism  
   explanation: Polymorphism allows the same interface or method call to exhibit different behaviors depending on the actual object. It is a key concept in Object-Oriented Programming (OOP).

7. **Defining multiple methods within the same class containing identical names but different parameter structures is a validation of:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Method Overriding  
   (b) Dynamic Binding / Polymorphism  
   (c) Method Overloading  
   (d) Encapsulation Hiding

   answer: c — Method Overloading  
   explanation: a Method Overriding → Child class, parent class-এর একই method-কে নতুনভাবে define করে। (b) Dynamic Binding / Polymorphism → Runtime-এ কোন overridden method চলবে তা নির্ধারিত হয়। (c) Method Overloading → একই class-এ একই নামের method, কিন্তু different parameters রাখা হয়। (d) Encapsulation Hiding → Data/method-কে access restriction দিয়ে বাইরের সরাসরি access থেকে hide করে।

8. **Which one is a compile-time polymorphism?** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) Virtual function  
   (b) Operator overloading  
   (c) Function overriding  
   (d) Dynamic binding

   answer: b — Operator overloading  
   explanation: Polymorphism in Object-Oriented Programming (OOP) means "one name, many forms." It allows functions or operators to behave differently depending on the context. There are two types of polymorphism: | Type | When it is resolved | Example | |---|---|---| | Compile-time polymorphism | During compilation | Function overloading, Operator overloading | | Run-time polymorphism | Duringprogram execution | Virtual functions, Function overriding, Dynamic binding | \*\*Compile-time Polymorphism\*\* It is determined by the compiler before the program runs. Examples: Function Overloading Operator Overloading \*\*Why other options are incorrect\*\* (a) Virtual function → Run-time polymorphism (b) Function overriding → Run-time polymorphism (c) Dynamic binding → Run-time polymorphism (d) These are resolved during program execution, not compilation.

9. **In Java, which keyword prevents a method from being overridden?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) const  
   (b) final  
   (c) static  
   (d) synchronized

   answer: b — final  
   explanation: \*\*final method:\*\* cannot be overridden by a subclass.Attempting to override it causes a compile-time error. \*\*final method can be overloaded:\*\* A final method can be overloaded because overloading uses different parameters. \*\*final constructor:\*\* A constructor cannot be declared final. ▪ final variable → can't reassign ▪ final method → Can inherited but can't override ▪ final class → can't extend

10. **Which of the following offers a higher slope-overload and granular noise?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) DPCM  
   (b) DM  
   (c) APM  
   (d) PCM

   answer: b — DM  
   explanation: Delta modulation sends only one bit per sample, so a fast-changing signal outruns the step size (slope overload) and a slowly changing one makes the output hunt around the true value (granular noise). PCM and DPCM, with more bits per sample, suffer far less.

11. **Wrapping data and its related functionality into a single entity is known as** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   (a) Abstraction  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Modularity

   answer: b — Encapsulation  
   explanation: Abstraction: Hides implementation details, not wrapping data and functions. Encapsulation : Combines data and methods into a single unit (class/object). Polymorphism: Allows objects to take many forms, not wrapping. Modularity: Divides program into separate modules, not about wrapping data.

## Constructors & Destructors (6)






1. **Which of the following is not related to OOPS?** *[nipu bhai mcq 744]*  
   (a) Class and Object  
   (b) Constructor and Destructor  
   (c) Structure and Union  
   (d) Inheritance and Polymorphism

   answer: c — Structure and Union  
   explanation: Structure and union come from C and are plain data groupings with no inheritance, no methods and no access control, so they are not OOP concepts. Classes and objects, constructors and destructors, inheritance and polymorphism all are.

2. **Which of the following is correct for copy constructor?** *[nipu bhai mcq 745]*  
   (a) The argument object is passed by reference  
   (b) It can be defined with zero arguments  
   (c) Used when an object is passed by value to a function  
   (d) Used when a function returns an object

   answer: b — It can be defined with zero arguments  
   explanation: A copy constructor builds a new object as a copy of an existing one, so it takes the other object as a reference parameter: `Point(const Point &p)`. It is called when an object is passed or returned by value as well. NOTE: the book keys “it can be defined with zero arguments”, which is wrong — a zero-argument constructor is the default constructor, not a copy constructor.

3. **Which statement about a constructor is TRUE?** *[nipu bhai mcq 746]*  
   (a) It is used to initialize an object  
   (b) It must always return an integer  
   (c) It is inherited exactly like normal methods  
   (d) It must be declared static

   answer: a — It is used to initialize an object  
   explanation: A constructor is invoked when an object is created and is primarily used for object initialization.

4. **Which of the following is not a type of constructor?** *[nipu bhai mcq 746]*  
   (a) Copy constructor  
   (b) Friend constructor  
   (c) Default constructor  
   (d) Parameterized constructor

   answer: b — Friend constructor  
   explanation: There is no such thing as a friend constructor. The real kinds are the default (no-argument) constructor, the parameterized constructor and the copy constructor.

5. **Which statement is TRUE about a destructor in C++?** *[nipu bhai mcq 748]*  
   (a) It initializes an object  
   (b) It is called when an object is destroyed  
   (c) It must return int  
   (d) It can have multiple parameters

   answer: b — It is called when an object is destroyed  
   explanation: A destructor is used for cleanup when an object is destroyed.

6. **The client in socket programming must know which information?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) IP address of Server  
   (b) Port number  
   (c) Both IP address of Server & Port number  
   (d) Only its own IP address

   answer: c — Both IP address of Server & Port number  
   explanation: The client in socket programming must know IP address of Server as it has to use that IP address in order to initialize the socket class constructor. That is how the client requests a connection to the server.

## Encapsulation & Access Modifiers (4)






1. **Suppose B is derived from A. A has a private member x.** *[nipu bhai mcq 747]*  
   Can B directly access x? [nipu bhai mcq 747]

   (a) Yes, always  
   (b) No  
   (c) Yes, if B is in the same package  
   (d) Yes, if x is static

   answer: b — No  
   explanation: Private members are not directly accessible by derived classes. This is a common exam trap: private → NOT directly accessible in child protected → directly accessible in child public → accessible according to visibility rules

2. **Which statement best distinguishes abstraction from encapsulation?** *[nipu bhai mcq 747]*  
   (a) Abstraction hides implementation details; encapsulation controls access to data  
   (b) Abstraction means inheritance; encapsulation means polymorphism  
   (c) Both are exactly the same  
   (d) Encapsulation hides only methods

   answer: a — Abstraction hides implementation details; encapsulation controls access to data  
   explanation: Abstraction → WHAT to expose Encapsulation → HOW to protect/bundle data Example: You use an ATM without knowing its internal implementation (abstraction), while your account data is protected inside the system (encapsulation).

3. **In OOP, _____ is used to restrict access to certain details of an object.** *[49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) Inheritance  
   (b) Polymorphism  
   (c) Abstraction  
   (d) Encapsulation

   answer: d — Encapsulation  
   explanation: Encapsulation is a core Object-Oriented Programming (OOP) principle that bundles data (attributes) and the methods (functions) that operate on that data into a single unit, known as a class. It restricts direct access to an object's internal state to prevent unauthorized modification, using access modifiers (private, protected, public) and getter/setter methods to ensure data integrity \*\*Inheritance:\*\* Enables a class to derive properties from another class. Polymorphism: Allows objects to take many forms. \*\*Abstraction:\*\* Hides implementation details but shows essential features. Encapsulation (Correct): Restricts access to object’s data using access modifiers.

4. **Which one corresponds to binding data and code together?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Encapsulation  
   (d) Inheritance

   answer: c — Encapsulation  
   explanation: \*\*Encapsulation\*\* is the Object-Oriented Programming (OOP) mechanism of wrapping data (variables) and code (methods) together as a single unit (like within a class) and protecting them from outside interference. \*\*Encapsulation\*\* → Data + Code together \*\*Polymorphism\*\* → One interface, many forms \*\*Abstraction\*\* → Hiding unnecessary details \*\*Inheritance\*\* → Acquiring properties of another class

## OOP Concepts & Principles (3)






1. **Which of the following is not a database model** *[nipu bhai mcq 737]*  
   (a) Network Database Model  
   (b) Relational Database Model  
   (c) Object Oriented Database Model  
   (d) None

   answer: d — None  
   explanation: 35. A relational database contains a relation EMPLOYEE(Emp_ID, Name, Dept, Salary) having 500 tuples and 4 attributes. Consider the following statements: 1. The cardinality of the relation is 500.

2. **Object-Oriented Programming (OOP) is based on:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Functions only  
   (b) Objects and Classes  
   (c) Variables only  
   (d) Database Tables

   answer: b — Objects and Classes  
   explanation: Object-oriented programming is built on objects and the classes that define them, together with the four pillars — encapsulation, inheritance, polymorphism and abstraction. Functions alone describe procedural programming.

3. **The class in C + + contains:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) data only  
   (b) function only  
   (c) data and function both  
   (d) None of the above

   answer: c — data and function both  
   explanation: In Object-Oriented Programming, a class serves as a blueprint for objects. It binds together data members (variables holding the state) and member functions (methods defining the behaviors) into a single unit.

## Abstract Classes (2)






1. **Which of following does not have a body** *[nipu bhai mcq 744]*  
   (a) An Interface  
   (b) A Class  
   (c) An Abstract Method  
   (d) none of above

   answer: c — An Abstract Method  
   explanation: An abstract method is declared with a signature but no body — the body must be supplied by a subclass that overrides it. A class always has a body, and an interface is a container rather than a single method.

2. **Which one describes a pure virtual function in C++ ?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) virtual void f() = 0;  
   (b) virtual void f();  
   (c) void f() = 0 ;  
   (d) pure virtual f();

   answer: a — virtual void f() = 0;  
   explanation: A pure virtual function in C + + is declared using the virtual keyword and ends with = 0 (e.g., virtual void myFunction() = 0;). a class containing at least one pure virtual function becomes an abstract class, so you cannot create its objects directly. It is used to define an interface or contract that derived classes must implement, enabling runtime polymorphism.
