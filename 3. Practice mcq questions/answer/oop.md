<!-- TOC START -->
**Table of Contents** — 8 subtopics · 139 questions

MCQ **practice questions** for **Object-Oriented Programming (OOP)** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [OOP Concepts & Principles (39)](#oop-concepts--principles-39)
- [Java Programming (19)](#java-programming-19)
- [Polymorphism & Overloading (19)](#polymorphism--overloading-19)
- [Constructors & Destructors (17)](#constructors--destructors-17)
- [Inheritance (17)](#inheritance-17)
- [Encapsulation & Access Modifiers (15)](#encapsulation--access-modifiers-15)
- [Exception Handling (11)](#exception-handling-11)
- [Abstract Classes (2)](#abstract-classes-2)

<!-- TOC END -->

---

## OOP Concepts & Principles (39)

1. **When is the memory allocated for an object gets free?** *[nipu bhai mcq 76], [nipu bhai mcq 320]*  
   (a) At termination of program  
   (b) When object goes out of scope  
   (c) When main function ends  
   (d) When system restarts

   answer: b — When object goes out of scope
   explanation: When an object goes out of scope its destructor is called and its memory is freed.

2. **What is the syntax for using abstract method?** *[nipu bhai mcq 76]*  
   (a) \<access-modifier>abstract\<return-type>method_name (parameter)  
   (b) abs\<return-type>method name (parameter)  
   (c) \<access-modifier>abstract return-type method name (parameter)  
   (d) \<access-modifier>abstract \<returning> method name (parameter)

   answer: a — \<access-modifier>abstract\<return-type>method_name (parameter)
   explanation: The syntax for an abstract method is access-modifier abstract return-type name(parameters); — with no body.

3. **Which of the following is not a feature of OOP?** *[nipu bhai mcq 83]*  
   (a) Inheritance  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Compilation

   answer: d — Compilation
   explanation: OOP features are encapsulation, inheritance, polymorphism and abstraction; compilation is a language-processing step, not an OOP feature.

4. **Which of the following best describes abstraction?** *[nipu bhai mcq 84]*  
   (a) Showing only essential details while hiding implementation  
   (b) Wrapping data and functions into a single unit  
   (c) Deriving a new class from an existing class  
   (d) Having multiple forms of the same function

   answer: a — Showing only essential details while hiding implementation
   explanation: Abstraction shows only the essential details and hides the implementation; (b) is encapsulation, (c) inheritance and (d) polymorphism.

5. **The static member functions can only use _______** *[nipu bhai mcq 85]*  
   (a) Static data members  
   (b) Private data members  
   (c) Protected data members  
   (d) Constant data members

   answer: a — Static data members
   explanation: A static member function has no this pointer, so it can use only static data members (and other static functions).

6. **Which type of data can a local class access from the function in which it is defined?** *[nipu bhai mcq 85]*  
   (a) Static and extern  
   (b) Abstract and static  
   (c) Void and extern  
   (d) Const and static

   answer: a — Static and extern
   explanation: A local class cannot use the automatic local variables of its enclosing function; it can use only static and extern variables.

7. **All the member functions of local classes are _______ by default.** *[nipu bhai mcq 85]*  
   (a) Static  
   (b) Inline  
   (c) Abstract  
   (d) Virtual

   answer: b — Inline
   explanation: A local class's member functions must be defined inside the class, so they are inline by default.

8. **Pass by address passes the address of object _______ and pass by reference passes the address of the object _______** *[nipu bhai mcq 85]*  
   (a) Explicitly, explicitly  
   (b) Implicitly, implicitly  
   (c) Explicitly, Implicitly  
   (d) Implicitly, explicitly

   answer: c — Explicitly, Implicitly
   explanation: Pass by address passes the address explicitly with &obj, while a reference passes the address implicitly.

9. **Which of the following function can be used for dynamic memory allocation of objects?** *[nipu bhai mcq 85]*  
   (a) malloc()  
   (b) calloc()  
   (c) create()  
   (d) malloc() and calloc()

   answer: d — malloc() and calloc()
   explanation: Both malloc() and calloc() can allocate memory dynamically (in C++, new is usually used); create() is not a standard function.

10. **How much memory will be allocated for an object of class given below?** *[nipu bhai mcq 85]*  
   ```cpp
   class Test
   {
       int mark1;
       int mark2;
       float avg;
       char name[10];
   };
   ```

   (a) 22 Bytes  
   (b) 24 Bytes  
   (c) 20 Bytes  
   (d) 18 Bytes

   answer: a — 22 Bytes
   explanation: Taking int = 4, float = 4 and char = 1: 4 + 4 + 4 + 10 = 22 bytes (the book's answer ignores padding; with padding most compilers give 24).

11. **Which of the following are essential features of an object-oriented programming languages?** *[nipu bhai mcq 86]*  
   1. Abstraction and encapsulation
   2. Strictly-typedness
   3. Type-safe property coupled with sub-type rule
   4. Polymorphism in the presence of inheritance

   (a) 1 and 2 only  
   (b) 1 and 4 only  
   (c) 1, 2 and 4 only  
   (d) 1, 3 and 4 only

   answer: b — 1 and 4 only
   explanation: The essential features of an OOP language are abstraction/encapsulation and polymorphism with inheritance; strict typing and type safety are not required (GATE 2005).

12. **If a class have all the abstract methods the class will be known as _______** *[nipu bhai mcq 86]*  
   (a) Abstract class  
   (b) Anonymous class  
   (c) Base class  
   (d) Derived class

   answer: a — Abstract class
   explanation: A class with abstract methods (all or some) must be declared abstract; with all methods abstract it is a pure abstract class.

13. **Who invented OOP?** *[nipu bhai mcq 292]*  
   (a) Andrea Ferro  
   (b) Adele Goldberg  
   (c) Alan Kay  
   (d) Dennis Ritchie

   answer: c — Alan Kay  
   explanation: Alan Kay invented OOP, Andrea Ferro was a part of SmallTalk Development. Dennis invented C++ and Adele Goldberg was in team to develop SmallTalk but Alan actually had got rewarded for OOP.

14. **Which is not a feature of OOP in general definitions?** *[nipu bhai mcq 292]*  
   (a) Efficient Code  
   (b) Code reusability  
   (c) Modularity  
   (d) Duplicate/Redundant data

   answer: d — Duplicate/Redundant data  
   explanation: Duplicate/Redundant data is dependent on programmer and hence can't be guaranteed by OOP. Code reusability is done using inheritance. Modularity is supported by using different code files and classes. Codes are more efficient because of features of OOP.

15. **A class in Java is best described as:** *[nipu bhai mcq 298]*  
   (a) A real-world object  
   (b) An instance of object  
   (c) A blueprint of an object  
   (d) A variable

   answer: c — A blueprint of an object
   explanation: A class is a blueprint or template for objects.

16. **An object is:** *[nipu bhai mcq 298]*  
   (a) A collection of methods only  
   (b) A blueprint of class  
   (c) An instance of a class  
   (d) A logical entity

   answer: c — An instance of a class
   explanation: An object is a real instance of a class.

17. **Which of the following consumes memory?** *[nipu bhai mcq 298]*  
   (a) Class  
   (b) Method  
   (c) Object  
   (d) Function

   answer: c — Object
   explanation: A class is only a definition; memory is allocated when an object is created.

18. **Which of the following is true?** *[nipu bhai mcq 299]*  
   (a) A class is a physical entity  
   (b) An object is a logical entity  
   (c) A class is created using new keyword  
   (d) Objects can be created multiple times

   answer: d — Objects can be created multiple times
   explanation: Many objects can be made from one class; a class is a logical entity and an object a physical one, and an object (not a class) is made with new.

19. **Which of the following statements is correct?** *[nipu bhai mcq 299]*  
   (a) Class occupies memory  
   (b) Object does not occupy memory  
   (c) Class is created using class keyword  
   (d) Object is a logical entity

   answer: c — Class is created using class keyword
   explanation: A class is declared with the class keyword; it does not occupy memory, an object does, and an object is a physical entity.

20. **Instance of which type of class can't be created?** *[nipu bhai mcq 304]*  
   (a) Parent class  
   (b) Abstract class  
   (c) Anonymous class  
   (d) Nested class

   answer: b — Abstract class  
   explanation: Instance of abstract class can't be created as it will not have any constructor of its own, hence while creating an instance of class, it can't initialize the object members. Actually the class inheriting the abstract class can have its instance because it will have implementation of all members.

21. **Which of the following is NOT a feature of OOP?** *[nipu bhai mcq 316]*  
   (a) Encapsulation  
   (b) Inheritance  
   (c) Compilation  
   (d) Polymorphism

   answer: c — Compilation
   explanation: OOP features are encapsulation, inheritance, polymorphism and abstraction; compilation is not an OOP feature.

22. **What is Abstraction?** *[nipu bhai mcq 317]*  
   (a) Hiding data  
   (b) Showing essential features and hiding details  
   (c) Overriding methods  
   (d) Binding data

   answer: b — Showing essential features and hiding details
   explanation: Abstraction shows only the essential features and hides the implementation details.

23. **What happens if a class does not implement all methods of an interface?** *[nipu bhai mcq 318]*  
   (a) It compiles successfully  
   (b) It becomes abstract  
   (c) Runtime error occurs  
   (d) JVM ignores missing methods

   answer: b — It becomes abstract
   explanation: If a class does not implement every method of an interface, it must be declared abstract; otherwise it gives a compile error.

24. **What is the additional feature in classes that was not in structures?** *[nipu bhai mcq 319]*  
   (a) Data members  
   (b) Member functions  
   (c) Static data allowed  
   (d) Public access specifier

   answer: b — Member functions  
   explanation: Member functions are allowed inside a class but were not present in structure concept. Data members, static data and public access specifiers were present in structures too.

25. **Which header file is required in C++ to use OOP?** *[nipu bhai mcq 319]*  
   (a) iostream.h  
   (b) stdio.h  
   (c) stdlib.h  
   (d) OOP can be used without using any header file

   answer: d — OOP can be used without using any header file  
   explanation: We need not include any specific header file to use OOP concept in C++, only specific functions used in code need their respective header files to be included or classes should be defined if needed.

26. **What is the scope of a class nested inside another class?** *[nipu bhai mcq 319]*  
   (a) Protected scope  
   (b) Private scope  
   (c) Global scope  
   (d) Depends on access specifier and inheritance used

   answer: d — Depends on access specifier and inheritance used  
   explanation: It depends on the access specifier and the type of inheritance used with the class, because if the class is inherited then the nested class can be used by subclass too, provided it's not of private type.

27. **Instance of which type of class can't be created?** *[nipu bhai mcq 319]*  
   (a) Anonymous class  
   (b) Nested class  
   (c) Parent class  
   (d) Abstract class

   answer: d — Abstract class  
   explanation: Instance of abstract class can't be created as it will not have any constructor of its own, hence while creating an instance of class, it can't initialize the object members. Actually the class inheriting the abstract class can have its instance because it will have implementation of all members.

28. **On which specifier's data, does the size of a class's object depend?** *[nipu bhai mcq 320]*  
   (a) All the data members are added  
   (b) Only private members are added  
   (c) Only public members are added  
   (d) Only default data members are added

   answer: a — All the data members are added  
   explanation: All the data members are counted to calculate the size of an object of a class. The data member access specifier doesn't play any role here. Hence all the data size will be added.

29. **Which among the following is not allowed for data member declaration?** *[nipu bhai mcq 320]*  
   (a) int a;  
   (b) static int a;  
   (c) abstract a;  
   (d) Boolean a;

   answer: c — abstract a;  
   explanation: The abstract keyword in the declaration of data members is not allowed. This is because the abstract keyword features can't be used with the data members of the class. We can have all other syntax given, but not abstract.

30. **What is correct about the static data member of a class?** *[nipu bhai mcq 747]*  
   (a) A static member function can access only static data members of a class.  
   (b) A static data member is shared among all the object of the class.  
   (c) A static data member can be accessed directly from main().  
   (d) Both A and B.

   answer: d — Both A and B.  
   explanation: A static data member belongs to the class, not to any object, so a single copy is shared by every object of the class. And a static member function can use only static members, since it has no object (no `this`) to work with — so both statements are correct.

31. **Which of the following is correct about class and structure?** *[nipu bhai mcq 746]*  
   (a) class can have member functions while structure cannot.  
   (b) class data members are public by default while that of structure are private.  
   (c) Pointer to structure or classes cannot be declared.  
   (d) class data members are private by default while that of structure are public by default.

   answer: d — class data members are private by default while that of structure are public by default.  
   explanation: The only real difference between a class and a struct in C++ is the default access: members of a class are private by default, while members of a struct are public by default. Both can have member functions and both can be pointed to.

32. **Which of the following concept of oops allows compiler to insert arguments in a function call if it is not specified?** *[nipu bhai mcq 746]*  
   (a) Call by value  
   (b) Call by reference  
   (c) Default arguments  
   (d) Call by pointer

   answer: c — Default arguments  
   explanation: Default arguments let you give a parameter a value in the declaration, and the compiler fills that value in whenever the call leaves the argument out — for example `void show(int x = 10);` called as `show()`.

33. **OOPs is invented by ______** *[nipu bhai mcq 744]*  
   (a) Andrea Ferro  
   (b) Dennis Ritchie  
   (c) Adele Goldberg  
   (d) Alan Kay

   answer: d — Alan Kay  
   explanation: Alan Kay is credited with the object-oriented idea — he coined the term “object-oriented programming” and led the Smalltalk work at Xerox PARC.

34. **Which of the following is an abstract data type?** *[nipu bhai mcq 744]*  
   (a) Double  
   (b) String  
   (c) Int  
   (d) Class

   answer: d — Class  
   explanation: A class is an abstract data type: it bundles data with the operations allowed on that data and hides how the data is stored, so the user works through its interface. int, double and String are built-in (primitive or library) types.

35. **Which of the following term is used for a function defined inside a class?** *[nipu bhai mcq 746]*  
   (a) Member Variable  
   (b) Member function  
   (c) Class function  
   (d) Classic function

   answer: b — Member function  
   explanation: A function defined inside a class is called a member function (a method in Java terminology). Data declared inside the class is a member variable.

36. **Which of the following statements is correct?** *[nipu bhai mcq 747]*  
   (a) Class is an instance of an object.  
   (b) Object is an instance of a class.  
   (c) Class is an instance of data type.  
   (d) None

   answer: b — Object is an instance of a class.  
   explanation: A class is the blueprint and an object is one instance created from it. So “object is an instance of a class” is the correct statement.

37. **Which of following is shared structure of a set of similar objects** *[nipu bhai mcq 744]*  
   (a)   
   (b) A Class  
   (c) Inheritance  
   (d) None of Above

   answer: b — A Class  
   explanation: A class is the shared structure, or blueprint, of a set of similar objects: it defines the data members and the methods that every object of that kind will have. Each object is one instance built from it.

38. **Which of the following is not related to OOPS?** *[nipu bhai mcq 744]*  
   (a) Class and Object  
   (b) Constructor and Destructor  
   (c) Structure and Union  
   (d) Inheritance and Polymorphism

   answer: c — Structure and Union  
   explanation: Structure and union come from C and are plain data groupings with no inheritance, no methods and no access control, so they are not OOP concepts. Classes and objects, constructors and destructors, inheritance and polymorphism all are.

39. **Which of the following is not the member of class?** *[nipu bhai mcq 745]*  
   (a) Static function  
   (b) Friend function  
   (c) Const function  
   (d) Virtual function

   answer: a — Static function  
   explanation: A friend function is not a member of the class; it is an outside function that the class merely grants access to its private parts. Static, const and virtual functions are all member functions.

## Java Programming (19)

1. **In java, _______ takes care of managing memory for objects dynamically.** *[nipu bhai mcq 76]*  
   (a) Free collector  
   (b) Dust collector  
   (c) Memory manager  
   (d) Garbage collector

   answer: d — Garbage collector
   explanation: In Java, the garbage collector automatically frees the memory of objects that are no longer referenced.

2. **Which keyword among the following can be used to declare an array of objects in java?** *[nipu bhai mcq 86]*  
   (a) new  
   (b) create  
   (c) allocate  
   (d) arr

   answer: a — new
   explanation: An array of objects is created with new, e.g. Student[] arr = new Student[10];.

3. **Which of the following is a feature of Java?** *[nipu bhai mcq 298]*  
   (a) Platform dependent  
   (b) Simple  
   (c) Hardware dependent  
   (d) Low security

   answer: b — Simple
   explanation: Java's features include being simple, object-oriented, platform independent, secure and robust; it is not platform or hardware dependent.

4. **Java is called platform independent because of:** *[nipu bhai mcq 298]*  
   (a) Compiler  
   (b) Interpreter  
   (c) JVM (Java Virtual Machine)  
   (d) Operating System

   answer: c — JVM (Java Virtual Machine)
   explanation: Bytecode runs on any OS's JVM, so Java is platform independent ("write once, run anywhere").

5. **Java source code is compiled into:** *[nipu bhai mcq 298]*  
   (a) Machine code  
   (b) Bytecode  
   (c) Assembly code  
   (d) Object code

   answer: b — Bytecode
   explanation: javac compiles Java source code into bytecode (.class), which the JVM runs.

6. **Which feature of Java allows multiple tasks to run simultaneously?** *[nipu bhai mcq 298]*  
   (a) Secure  
   (b) Robust  
   (c) Multithreaded  
   (d) Portable

   answer: c — Multithreaded
   explanation: With multithreading, several threads (tasks) can run at the same time.

7. **Which Java feature allows programs to run on different machines without modification?** *[nipu bhai mcq 298]*  
   (a) Simple  
   (b) Dynamic  
   (c) Platform Independent  
   (d) Distributed

   answer: c — Platform Independent
   explanation: Bytecode runs unchanged on any JVM, so Java is platform independent.

8. **Which keyword is used to create an object in Java?** *[nipu bhai mcq 298]*  
   (a) class  
   (b) object  
   (c) new  
   (d) create

   answer: c — new
   explanation: The new keyword allocates memory for an object and calls its constructor.

9. **Which keyword refers to the current object?** *[nipu bhai mcq 317]*  
   (a) super  
   (b) static  
   (c) this  
   (d) final

   answer: c — this
   explanation: this refers to the current object.

10. **Which keyword is used to create an object in Java?** *[nipu bhai mcq 317]*  
   (a) class  
   (b) new  
   (c) object  
   (d) create

   answer: b — new
   explanation: The new keyword creates an object.

11. **Which of the following cannot be declared static?** *[nipu bhai mcq 317]*  
   (a) Method  
   (b) Variable  
   (c) Constructor  
   (d) Block

   answer: c — Constructor
   explanation: A constructor belongs to an object, so it cannot be static; methods, variables and blocks can be.

12. **Which method is used to compare two objects for equality?** *[nipu bhai mcq 318]*  
   (a) compare()  
   (b) equals()  
   (c) hashCode()  
   (d) toString()

   answer: b — equals()
   explanation: equals() compares the content (logical equality) of two objects; == compares references.

13. **Which primitive type could be promoted to another type?** *[nipu bhai mcq clouditorg exam]*  
   (a) long  
   (b) double  
   (c) int  
   (d) none of the above

   answer: c — int
   explanation: int can be promoted to larger numeric types.

14. **The keyword used at method declaration to specify the method returns nothing is** *[nipu bhai mcq clouditorg exam]*  
   (a) int  
   (b) boolean  
   (c) static  
   (d) void

   answer: d — void
   explanation: void means no return value.

15. **Any field declared with keyword ___ is constant.** *[nipu bhai mcq clouditorg exam]*  
   (a) constant  
   (b) static  
   (c) const  
   (d) final

   answer: d — final
   explanation: final makes variable value constant after initialization.

16. **For int[] array={7,2,12,9,3,10,11,8,3}; expression result is** *[nipu bhai mcq clouditorg exam]*  
   (a) 18  
   (b) 3  
   (c) 5  
   (d) 12

   answer: a — 18
   explanation: The expression is missing from the source; the key given is 18.

17. **To check if two strings str1 and str2 have same value, use** *[nipu bhai mcq clouditorg exam]*  
   (a) s1=s2  
   (b) s1==s2  
   (c) str1.equals(str2)  
   (d) None of the above

   answer: c — str1.equals(str2)
   explanation: equals compares string content.

18. **Parameter list in method header and method call arguments must agree in** *[nipu bhai mcq clouditorg exam]*  
   (a) number  
   (b) type  
   (c) order  
   (d) All the above

   answer: d — All the above
   explanation: Correct call requires all three to match.

19. **Java primitive type with largest integer range is** *[nipu bhai mcq clouditorg exam]*  
   (a) byte  
   (b) int  
   (c) short  
   (d) long

   answer: d — long
   explanation: long has the largest integer capacity among listed types.

## Polymorphism & Overloading (19)

1. **Use of pointers or reference to an abstract class gives rise to which among the following feature?** *[nipu bhai mcq 76]*  
   (a) Static Polymorphism  
   (b) Runtime polymorphism  
   (c) Compile time Polymorphism  
   (d) Polymorphism within methods

   answer: b — Runtime polymorphism
   explanation: Calling a virtual function through an abstract-class pointer or reference picks the derived-class function at runtime, which is runtime polymorphism.

2. **Which OOP concept allows creating multiple functions with the same name but different parameters?** *[nipu bhai mcq 83]*  
   (a) Inheritance  
   (b) Polymorphism  
   (c) Encapsulation  
   (d) Abstraction

   answer: b — Polymorphism
   explanation: Same name with different parameters is function overloading, a form of compile-time polymorphism.

3. **Which feature of OOP is exhibited by the function overriding?** *[nipu bhai mcq 306]*  
   (a) Polymorphism  
   (b) Encapsulation  
   (c) Abstraction  
   (d) Inheritance

   answer: a — Polymorphism  
   explanation: The polymorphism feature is exhibited by function overriding. Polymorphism is the feature which basically defines that same named functions can have more than one functionalities.

4. **Which of these keywords can be used to prevent Method overriding?** *[nipu bhai mcq 310]*  
   (a) static  
   (b) constant  
   (c) protected  
   (d) final

   answer: d — final
   explanation: A final method cannot be overridden in a subclass.

5. **Which concept of OOP allows using the same function name for different purposes?** *[nipu bhai mcq 316]*  
   (a) Inheritance  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Abstraction

   answer: c — Polymorphism
   explanation: Polymorphism lets the same function name do different work in different contexts.

6. **What is method overloading?** *[nipu bhai mcq 316]*  
   (a) Same method name with same parameters  
   (b) Same method name with different parameters  
   (c) Different method name with same parameters  
   (d) Method inside another method

   answer: b — Same method name with different parameters
   explanation: Method overloading is the same method name with different parameter lists (number or type).

7. **Which of these is achieved using method overriding?** *[nipu bhai mcq 316]*  
   (a) Compile-time polymorphism  
   (b) Runtime polymorphism  
   (c) Encapsulation  
   (d) Data hiding

   answer: b — Runtime polymorphism
   explanation: In method overriding, which method runs is decided at runtime, so it gives runtime polymorphism.

8. **Which of these is an example of runtime polymorphism?** *[nipu bhai mcq 317]*  
   (a) Method overloading  
   (b) Method overriding  
   (c) Constructor overloading  
   (d) Operator overloading

   answer: b — Method overriding
   explanation: Method overriding is decided by dynamic dispatch at runtime, so it is runtime polymorphism.

9. **Which binding is used in method overriding?** *[nipu bhai mcq 317]*  
   (a) Static binding  
   (b) Dynamic binding  
   (c) Compile-time binding  
   (d) Early binding

   answer: b — Dynamic binding
   explanation: An overridden method is linked to the object type at runtime, which is dynamic (late) binding.

10. **Which concept allows object to take many forms?** *[nipu bhai mcq 318]*  
   (a) Inheritance  
   (b) Abstraction  
   (c) Polymorphism  
   (d) Encapsulation

   answer: c — Polymorphism
   explanation: Polymorphism means "many forms".

11. **Which of the following is an example of compile-time polymorphism?** *[nipu bhai mcq 318]*  
   (a) Method overriding  
   (b) Method overloading  
   (c) Interface  
   (d) Abstract class

   answer: b — Method overloading
   explanation: For method overloading the compiler decides which method to call at compile time.

12. **Which problem may arise if we use abstract class functions for polymorphism?** *[nipu bhai mcq 319]*  
   (a) All classes are converted as abstract class  
   (b) Derived class must be of abstract type  
   (c) All the derived classes must implement the undefined functions  
   (d) Derived classes can't redefine the function

   answer: c — All the derived classes must implement the undefined functions  
   explanation: The undefined functions must be defined is a problem, because one may need to implement few undefined functions from abstract class, but he will have to define each of the functions declared in abstract class. Being useless task, it is a problem sometimes.

13. **Function overloading is an example of:** *[nipu bhai mcq clouditorg exam]*  
   (a) Run-time polymorphism  
   (b) Compile-time polymorphism  
   (c) Encapsulation  
   (d) Inheritance

   answer: b — Compile-time polymorphism
   explanation: Overloaded functions are resolved at compile time based on their parameters.

14. **A class that contains at least one pure virtual function is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Abstract class  
   (b) Static class  
   (c) Friend class  
   (d) Final class

   answer: a — Abstract class
   explanation: An abstract class cannot be instantiated and exists to be extended.

15. **An overloaded method is one that** *[nipu bhai mcq clouditorg exam]*  
   (a) same name and arguments but different return type  
   (b) different name but same arguments  
   (c) same name with different number/types of parameters  
   (d) None of the above

   answer: c — same name with different number/types of parameters
   explanation: Overloading is same method name with different parameter list.

16. **Which OOP feature allows the same operation to behave differently depending on the object?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Abstraction  
   (b) Inheritance  
   (c) Encapsulation  
   (d) Polymorphism

   answer: d — Polymorphism  
   explanation: Polymorphism means many forms of one operation.

17. **Which OOP feature allows the same interface/method call to behave differently for different objects?** *[nipu bhai mcq 746]*  
   (a) Encapsulation  
   (b) Inheritance  
   (c) Polymorphism  
   (d) Constructor

   answer: c — Polymorphism  
   explanation: One interface ↓ Multiple behaviors ↓ Polymorphism For example, draw() may behave differently for Circle, Rectangle, and Triangle.

18. **Which of the following concepts means waiting until runtime to determine which function to call?** *[nipu bhai mcq 747]*  
   (a) Data hiding  
   (b) Dynamic casting  
   (c) Dynamic binding  
   (d) Dynamic loading

   answer: c — Dynamic binding  
   explanation: Dynamic binding (late binding) means the decision about which function body to run is postponed to run time and made from the actual type of the object — in C++ this is what virtual functions give you.

19. **Which of the following is a mechanism of static polymorphism?** *[nipu bhai mcq 747]*  
   (a) Operator overloading  
   (b) Function overloading  
   (c) Templates  
   (d) All of the above

   answer: d — All of the above  
   explanation: Static (compile-time) polymorphism is resolved by the compiler, and operator overloading, function overloading and templates are all resolved at compile time, so all of them are mechanisms of static polymorphism. Virtual functions, by contrast, give dynamic polymorphism.

## Constructors & Destructors (17)

1. **If in multiple inheritance, class C inherits class B, and Class B inherits class A. In which sequence are their destructors called if an object of class C was declared?** *[nipu bhai mcq 84]*  
   (a) \~C() then \~B() then \~A()  
   (b) \~B() then \~C() then \~A()  
   (c) \~A() then \~B() then \~C()  
   (d) \~C() then \~A() then \~B()

   answer: a — \~C() then \~B() then \~A()
   explanation: Constructors run A → B → C, and destructors run in reverse: ~C() → ~B() → ~A().

2. **Which among the following function can be used to call default constructor implicitly in java?** *[nipu bhai mcq 84], [nipu bhai mcq 319]*  
   (a) this()  
   (b) that()  
   (c) super()  
   (d) sub()

   answer: c — super()
   explanation: In Java, super() calls the parent's default constructor; the compiler adds it implicitly if it is not written.

3. **Which constructor will be called from the object created in the code below?** *[nipu bhai mcq 84]*  
   ```cpp
   class A
   {
       int i;
       A()
       {
           i=0; cout<<i;
       }
   ```

   (a) Default constructor  
   (b) Parameterized constructor  
   (c) Compile time error  
   (d) Run time error

   answer: c — Compile time error
   explanation: In a C++ class, members are private by default, so the constructor A() is private; creating an object from outside is a compile-time error (and the class has no closing };).

4. **Choose the correct sequence of destructors being called for the following code.** *[nipu bhai mcq 85]*  
   ```cpp
   class A{ };
   class B{ };
   class C: public A, public B{ };
   ```

   (a) \~A(), \~B(), \~C()  
   (b) \~B(), \~C(), \~A()  
   (c) \~A(), \~C(), \~B()  
   (d) \~C(), \~B(), \~A()

   answer: d — \~C(), \~B(), \~A()
   explanation: Constructors run A → B → C (in the order bases are listed), and destructors run in reverse: ~C() → ~B() → ~A().

5. **When is the destructor of a global object called?** *[nipu bhai mcq 85]*  
   (a) Just before end of program  
   (b) Just after end of program  
   (c) With the end of program  
   (d) Anytime when object is not needed

   answer: a — Just before end of program
   explanation: The destructor of a global or static object is called just before the program ends, as the program terminates.

6. **If a class has all the private members, which specifier will be used for its implicit constructor?** *[nipu bhai mcq 85], [nipu bhai mcq 320]*  
   (a) Private  
   (b) Public  
   (c) Protected  
   (d) Default

   answer: b — Public
   explanation: The compiler's implicit (default) constructor is always public.

7. **If in multiple inheritance, class C inherits class B, and Class B inherits class A. In which sequence are their destructors called if an object of class C was declared?** *[nipu bhai mcq 303]*  
   (a) \~A() then \~B() then \~C()  
   (b) \~C() then \~A() then \~B()  
   (c) \~C() then \~B() then \~A()  
   (d) \~B() then \~C() then \~A()

   answer: c — \~C() then \~B() then \~A()  
   explanation: The destructors are always called in the reverse order of how the constructors were called. Here class A constructor would have been created first if Class C object is declared. Hence class A destructor is called at last.

8. **Which method is called automatically when an object is created?** *[nipu bhai mcq 317]*  
   (a) finalize()  
   (b) main()  
   (c) constructor  
   (d) static method

   answer: c — constructor
   explanation: A constructor is called automatically when an object is created.

9. **Can a constructor be inherited?** *[nipu bhai mcq 317]*  
   (a) Yes  
   (b) No  
   (c) Sometimes  
   (d) Only private constructors

   answer: b — No
   explanation: A constructor is not inherited; a subclass can only call the parent constructor with super().

10. **Which of these is not a type of constructor?** *[nipu bhai mcq 318]*  
   (a) Default  
   (b) Parameterized  
   (c) Copy  
   (d) Static

   answer: d — Static
   explanation: In C++/Java a constructor cannot be static; the types are default, parameterized and copy.

11. **Can an abstract class have a constructor?** *[nipu bhai mcq 318]*  
   (a) No  
   (b) Yes  
   (c) Only static  
   (d) Only private

   answer: b — Yes
   explanation: An abstract class can have a constructor, which runs when a subclass object is created.

12. **Which among the following is not true for copy constructor?** *[nipu bhai mcq 319], [nipu bhai mcq 745]*  
   (a) The argument object is passed by reference  
   (b) It can be defined with zero arguments  
   (c) Used when an object is passed by value to a function  
   (d) Used when a function returns an object

   answer: b — It can be defined with zero arguments  
   explanation: It can't be defined with zero number of arguments. This is because to copy one object to another, the object must be mentioned so that compiler can take values from that object.

13. **Which class destructor will be called first, when following code go out of scope?** *[nipu bhai mcq 319]*  
   ```cpp
   class A{ };
   class B{ };
   class C: public B{ };
   A a;
   B b;
   C c;
   ```

   (a) \~A()  
   (b) \~B()  
   (c) \~C()  
   (d) \~B() and \~C()

   answer: c — \~C()  
   explanation: The constructor that would have created at last, its destructor will be called first when the code goes out of scope. This will help the program to manage the resources more efficiently.

14. **If a derived class object is created, which constructor is called first?** *[nipu bhai mcq 320]*  
   (a) Base class constructor  
   (b) Derived class constructor  
   (c) Depends on how we call the object  
   (d) Not possible

   answer: a — Base class constructor  
   explanation: First the base class constructor is invoked. When we create a derived class object, the system tries to invoke its constructor but the class is derived so first the base class must be initialized, hence in turn the base class constructor is invoked before the derived class constructor.

15. **Which statement about a constructor is TRUE?** *[nipu bhai mcq 746]*  
   (a) It is used to initialize an object  
   (b) It must always return an integer  
   (c) It is inherited exactly like normal methods  
   (d) It must be declared static

   answer: a — It is used to initialize an object  
   explanation: A constructor is invoked when an object is created and is primarily used for object initialization.

16. **Which of the following is not a type of constructor?** *[nipu bhai mcq 746]*  
   (a) Copy constructor  
   (b) Friend constructor  
   (c) Default constructor  
   (d) Parameterized constructor

   answer: b — Friend constructor  
   explanation: There is no such thing as a friend constructor. The real kinds are the default (no-argument) constructor, the parameterized constructor and the copy constructor.

17. **Which statement is TRUE about a destructor in C++?** *[nipu bhai mcq 748]*  
   (a) It initializes an object  
   (b) It is called when an object is destroyed  
   (c) It must return int  
   (d) It can have multiple parameters

   answer: b — It is called when an object is destroyed  
   explanation: A destructor is used for cleanup when an object is destroyed.

## Inheritance (17)

1. **In OOP, the mechanism of deriving a new class from an existing one is called:** *[nipu bhai mcq 84]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Inheritance  
   (d) Encapsulation

   answer: c — Inheritance
   explanation: Deriving a new class from an existing class is called inheritance.

2. **Which among the following can restrict class members to get inherited?** *[nipu bhai mcq 85]*  
   (a) Private  
   (b) Protected  
   (c) Public  
   (d) All three

   answer: a — Private
   explanation: A private member of the base class cannot be accessed in the derived class (in this sense it is not inherited).

3. **Which keyword is used to inherit a class in Java?** *[nipu bhai mcq 316]*  
   (a) implement  
   (b) inherits  
   (c) extends  
   (d) super

   answer: c — extends  
   explanation: There is no keyword named implement in Java The correct keyword is implements, and it is used for implementing an interface, not inheriting a class. Java does not have any keyword called inherits. So this option is invalid super is not used for inheritance. It is used to refer to the parent class object, method, or constructor.

4. **Which keyword is used to prevent inheritance?** *[nipu bhai mcq 316]*  
   (a) static  
   (b) final  
   (c) private  
   (d) protected

   answer: b — final
   explanation: A final class cannot be inherited.

5. **Which of the following supports multiple inheritance in Java?** *[nipu bhai mcq 317]*  
   (a) Class  
   (b) Abstract class  
   (c) Interface  
   (d) Object class

   answer: c — Interface
   explanation: A Java class can extend only one class but implement several interfaces.

6. **Which class is the superclass of all classes in Java?** *[nipu bhai mcq 317]*  
   (a) System  
   (b) Object  
   (c) Class  
   (d) Runtime

   answer: b — Object
   explanation: java.lang.Object is the superclass of all classes in Java.

7. **Which keyword is used to call parent class constructor?** *[nipu bhai mcq 317]*  
   (a) this  
   (b) parent  
   (c) super  
   (d) extends

   answer: c — super
   explanation: super() calls the parent class constructor.

8. **Which feature of OOP indicates code reusability?** *[nipu bhai mcq 317]*  
   (a) Abstraction  
   (b) Polymorphism  
   (c) Encapsulation  
   (d) Inheritance

   answer: d — Inheritance
   explanation: Inheritance lets existing code be reused.

9. **What is the use of final keyword with a method?** *[nipu bhai mcq 318]*  
   (a) Method can be overloaded  
   (b) Method can be overridden  
   (c) Method cannot be overridden  
   (d) Method becomes abstract

   answer: c — Method cannot be overridden
   explanation: A final method cannot be overridden.

10. **Which keyword is used to implement an interface?** *[nipu bhai mcq 318]*  
   (a) extends  
   (b) inherits  
   (c) implements  
   (d) interface

   answer: c — implements
   explanation: The implements keyword is used to implement an interface.

11. **Which Feature of OOP illustrated the code reusability?** *[nipu bhai mcq 319], [nipu bhai mcq 745]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Encapsulation  
   (d) Inheritance

   answer: d — Inheritance  
   explanation: Using inheritance we can reuse the code already written and also can avoid creation of many new functions or variables, as that can be done one time and be reused, using classes.

12. **Which is the correct syntax of inheritance?** *[nipu bhai mcq 320]*  
   (a) class derived_classname : base_classname{ /\*define class body\*/ };  
   (b) class base_classname : derived_classname{ /\*define class body\*/ };  
   (c) class derived_classname : access base_classname{ /\*define class body\*/ };  
   (d) class base_classname :access derived_classname{ /\*define class body\*/ };

   answer: c — class derived_classname : access base_classname{ /\*define class body\*/ };  
   explanation: Firstly, keyword class should come, followed by the derived class name. Colon is must followed by access in which base class has to be derived, followed by the base class name. And finally the body of class. Semicolon after the body is also must.

13. **Which access type data gets derived as private member in derived class?** *[nipu bhai mcq 320]*  
   (a) Private  
   (b) Public  
   (c) Protected  
   (d) Protected and Private

   answer: a — Private  
   explanation: It is a rule, that when a derived class inherits the base class in private access mode, all the members of base class gets derived as private members of the derived class.

14. **Which of the following statements is correct?** *[nipu bhai mcq 746]*  
   (a) Base class pointer cannot point to derived class.  
   (b) Derived class pointer cannot point to base class.  
   (c) Pointers to derived classes cannot be created.  
   (d) Pointer to base class cannot be created.

   answer: b — Derived class pointer cannot point to base class.  
   explanation: A base class pointer may legally point to a derived class object, since every derived object “is a” base object. The reverse is not allowed: a derived class pointer cannot point to a base class object, because the base object lacks the derived part.

15. **Which language doesn't support single level inheritance?** *[nipu bhai mcq 745]*  
   (a) C language  
   (b) Java  
   (c) Kotlin  
   (d) C++

   answer: a — C language  
   explanation: C is not an object-oriented language — it has no classes, so it supports no form of inheritance at all. Java, Kotlin and C++ all support single level inheritance.

16. **Which of the following is not a type of inheritance?** *[nipu bhai mcq 747]*  
   (a) Multiple  
   (b) Multilevel  
   (c) Distributive  
   (d) Hierarchical

   answer: c — Distributive  
   explanation: The recognised kinds of inheritance are single, multiple, multilevel, hierarchical and hybrid. “Distributive” inheritance does not exist.

17. **Which inheritance type is used in the class given below?** *[nipu bhai mcq 747]*  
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

## Encapsulation & Access Modifiers (15)

1. **Data hiding in OOP is achieved using:** *[nipu bhai mcq 83]*  
   (a) Inheritance  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Abstraction

   answer: b — Encapsulation
   explanation: Encapsulation keeps data private and allows access only through methods, which is data hiding.

2. **How many private member functions are allowed in a class?** *[nipu bhai mcq 86]*  
   (a) Only 1  
   (b) Only 7  
   (c) Only 255  
   (d) As many as required

   answer: d — As many as required
   explanation: There is no limit on the number of private member functions in a class.

3. **Which access modifier allows access only within the same class?** *[nipu bhai mcq 317]*  
   (a) public  
   (b) protected  
   (c) default  
   (d) private

   answer: d — private
   explanation: A private member can be accessed only within its own class.

4. **What is Encapsulation?** *[nipu bhai mcq 317]*  
   (a) Wrapping data and code into a single unit  
   (b) Creating multiple forms of method  
   (c) Hiding implementation details  
   (d) Inheriting properties from parent

   answer: a — Wrapping data and code into a single unit
   explanation: Encapsulation wraps data and the code that works on it into one unit (a class).

5. **Which access modifier makes members visible to subclasses only?** *[nipu bhai mcq 318]*  
   (a) public  
   (b) private  
   (c) protected  
   (d) default

   answer: c — protected
   explanation: A protected member is accessible to subclasses (in Java, also within the same package).

6. **Which OOP concept improves security by hiding data?** *[nipu bhai mcq 318]*  
   (a) Inheritance  
   (b) Polymorphism  
   (c) Abstraction  
   (d) Encapsulation

   answer: d — Encapsulation
   explanation: Encapsulation hides data by keeping it private, which improves security.

7. **Using encapsulation data security is ______** *[nipu bhai mcq 319]*  
   (a) Not ensured  
   (b) Ensured to some extent  
   (c) Purely ensured  
   (d) Very low

   answer: b — Ensured to some extent  
   explanation: The encapsulation can only ensure data security to some extent. If pointer and addresses are misused, it may violate encapsulation. Use of global variables also makes the program vulnerable, hence we can't say that encapsulation gives pure security.

8. **Which OOP concept binds data and the methods that operate on it and hides internal details?** *[nipu bhai mcq clouditorg exam]*  
   (a) Compilation  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Inheritance

   answer: b — Encapsulation
   explanation: Encapsulation wraps data and methods into a class and restricts direct access.

9. **Which OOP characteristic binds data and methods together as one unit?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Projection  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Inheritance

   answer: b — Encapsulation  
   explanation: Encapsulation wraps data and the methods that work on it into a class.

10. **In oops public, private & protected are** *[nipu bhai mcq 744]*  
   (a) Classes  
   (b) Access Modifiers  
   (c) Interfaces  
   (d) Method signature

   answer: b — Access Modifiers  
   explanation: public, private and protected are access modifiers (access specifiers). They control from where a member can be used: everywhere, only inside its own class, or inside the class and its subclasses.

11. **Which statement is TRUE regarding protected members?** *[nipu bhai mcq 745]*  
   (a) They can be accessed from anywhere  
   (b) They can be accessed directly by derived classes  
   (c) They can only be accessed inside the same class  
   (d) They cannot be inherited

   answer: b — They can be accessed directly by derived classes  
   explanation: private → class itself/friends protected → class + derived classes/friends public → accessible according to language/object interface rules

12. **A private member of a class is visible to** *[nipu bhai mcq 744]*  
   (a) every where  
   (b) in sub class  
   (c) members to same package  
   (d) only members of same class

   answer: d — only members of same class  
   explanation: A private member is visible only inside the class in which it is declared — not to subclasses, not to other classes in the same package, and not from outside. Access from elsewhere has to go through public methods.

13. **Consider:** *[nipu bhai mcq 744], [nipu bhai mcq 745], [nipu bhai mcq 747]*  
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

14. **Suppose B is derived from A. A has a private member x.** *[nipu bhai mcq 747]*  
   Can B directly access x? [nipu bhai mcq 747]

   (a) Yes, always  
   (b) No  
   (c) Yes, if B is in the same package  
   (d) Yes, if x is static

   answer: b — No  
   explanation: Private members are not directly accessible by derived classes. This is a common exam trap: private → NOT directly accessible in child protected → directly accessible in child public → accessible according to visibility rules

15. **Which statement best distinguishes abstraction from encapsulation?** *[nipu bhai mcq 747]*  
   (a) Abstraction hides implementation details; encapsulation controls access to data  
   (b) Abstraction means inheritance; encapsulation means polymorphism  
   (c) Both are exactly the same  
   (d) Encapsulation hides only methods

   answer: a — Abstraction hides implementation details; encapsulation controls access to data  
   explanation: Abstraction → WHAT to expose Encapsulation → HOW to protect/bundle data Example: You use an ATM without knowing its internal implementation (abstraction), while your account data is protected inside the system (encapsulation).

## Exception Handling (11)

1. **The catching of base class exception _______ in java.** *[nipu bhai mcq 84]*  
   (a) After derived class is not allowed by compiler  
   (b) Before derived class is not allowed by compiler  
   (c) Before derived class is allowed  
   (d) After derived class can't be done

   answer: b — Before derived class is not allowed by compiler
   explanation: If a base-class exception is caught before a derived one, the derived catch becomes unreachable, so the Java compiler gives an error.

2. **To catch more than one exception in one catch block, how are the exceptions separated in the syntax?** *[nipu bhai mcq 84]*  
   (a) Vertical bar  
   (b) Hyphen  
   (c) Plus  
   (d) Modulus

   answer: a — Vertical bar
   explanation: Java 7 multi-catch separates exceptions with a vertical bar: catch (IOException | SQLException e).

3. **Which among the following handles the undefined class in program?** *[nipu bhai mcq 84]*  
   (a) ClassNotFound  
   (b) NoClassException  
   (c) ClassFoundException  
   (d) ClassNotFoundException

   answer: d — ClassNotFoundException
   explanation: When a class is not found at runtime, Java throws ClassNotFoundException.

4. **What is an exception?** *[nipu bhai mcq 84]*  
   (a) Problem arising during compile time  
   (b) Problem arising during runtime  
   (c) Problem in syntax  
   (d) Problem in IDE

   answer: b — Problem arising during runtime
   explanation: An exception is an abnormal condition that happens while the program is running.

5. **What are two exception classes in hierarchy of java exceptions class?** *[nipu bhai mcq 84]*  
   (a) Runtime exceptions only  
   (b) Compile time exceptions only  
   (c) Runtime exceptions and other exceptions  
   (d) Other exceptions

   answer: c — Runtime exceptions and other exceptions
   explanation: Java exceptions are of two kinds: RuntimeException (unchecked) and other (checked) exceptions.

6. **Which are the two blocks that are used to check error and handle the error?** *[nipu bhai mcq 84]*  
   (a) Try and catch  
   (b) Trying and catching  
   (c) Do and while  
   (d) TryDo and Check

   answer: a — Try and catch
   explanation: The try block checks for errors and the catch block handles them.

7. **Which of these keywords is not a part of exception handling?** *[nipu bhai mcq 306]*  
   (a) try  
   (b) finally  
   (c) thrown  
   (d) catch

   answer: c — thrown  
   explanation: Exceptional handling is managed via 5 keywords – try, catch, throws, throw and finally.

8. **Which of the following is a universal class for exception handling?** *[nipu bhai mcq 745]*  
   (a) Object  
   (b) Errors  
   (c) Exceptions  
   (d) Maths

   answer: c — Exceptions  
   explanation: The Exception class is the universal base class used for exception handling — every exception you normally catch is an Exception or one of its subclasses, so `catch(Exception e)` catches them all.

9. **Which among the following handles the undefined class exception in the program?** *[nipu bhai mcq 745]*  
   (a) ClassNotFound  
   (b) NoClassException  
   (c) ClassFoundException  
   (d) ClassNotFoundException handles the undefined class exception in program

   answer: c — ClassFoundException  
   explanation: The exception raised when a class cannot be found at runtime is ClassNotFoundException. NOTE: the book keys “ClassFoundException”, which is not a real class — the correct answer is the ClassNotFoundException option.

10. **How many catch blocks can you use with a single Try block?** *[nipu bhai mcq 746]*  
   (a) Only 2  
   (b) Only 1  
   (c) Maximum 256  
   (d) As many as required

   answer: d — As many as required  
   explanation: A single try block may be followed by as many catch blocks as you need, one per exception type, and the first matching one runs. There is no fixed limit.

11. **When does the Array Index Out Of Bounds Exception occur?** *[nipu bhai mcq 728]*  
   (a) Compile-time  
   (b) Run-time  
   (c) Not an error  
   (d) Not an exception at all

   answer: b — Run-time  
   explanation: array index out of bounds exception is a run-time exception and the compilation is error-free.

## Abstract Classes (2)

1. **We cannot create instance of** *[nipu bhai mcq 744]*  
   (a) Anonymous class  
   (b) Nested class  
   (c) Parent class  
   (d) Abstract class

   answer: d — Abstract class  
   explanation: You cannot create an object of an abstract class, because it is incomplete — it may contain methods with no body. You must first derive a concrete subclass that supplies the missing implementations.

2. **Which of following does not have a body** *[nipu bhai mcq 744]*  
   (a) An Interface  
   (b) A Class  
   (c) An Abstract Method  
   (d) none of above

   answer: c — An Abstract Method  
   explanation: An abstract method is declared with a signature but no body — the body must be supplied by a subclass that overrides it. A class always has a body, and an interface is a container rather than a single method.
