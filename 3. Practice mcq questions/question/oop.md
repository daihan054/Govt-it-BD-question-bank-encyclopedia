<!-- TOC START -->
**Table of Contents** — 8 subtopics · 139 questions

MCQ **practice questions** for **Object-Oriented Programming (OOP)** — questions and options only. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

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

2. **What is the syntax for using abstract method?** *[nipu bhai mcq 76]*  
   (a) \<access-modifier>abstract\<return-type>method_name (parameter)  
   (b) abs\<return-type>method name (parameter)  
   (c) \<access-modifier>abstract return-type method name (parameter)  
   (d) \<access-modifier>abstract \<returning> method name (parameter)

3. **Which of the following is not a feature of OOP?** *[nipu bhai mcq 83]*  
   (a) Inheritance  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Compilation

4. **Which of the following best describes abstraction?** *[nipu bhai mcq 84]*  
   (a) Showing only essential details while hiding implementation  
   (b) Wrapping data and functions into a single unit  
   (c) Deriving a new class from an existing class  
   (d) Having multiple forms of the same function

5. **The static member functions can only use _______** *[nipu bhai mcq 85]*  
   (a) Static data members  
   (b) Private data members  
   (c) Protected data members  
   (d) Constant data members

6. **Which type of data can a local class access from the function in which it is defined?** *[nipu bhai mcq 85]*  
   (a) Static and extern  
   (b) Abstract and static  
   (c) Void and extern  
   (d) Const and static

7. **All the member functions of local classes are _______ by default.** *[nipu bhai mcq 85]*  
   (a) Static  
   (b) Inline  
   (c) Abstract  
   (d) Virtual

8. **Pass by address passes the address of object _______ and pass by reference passes the address of the object _______** *[nipu bhai mcq 85]*  
   (a) Explicitly, explicitly  
   (b) Implicitly, implicitly  
   (c) Explicitly, Implicitly  
   (d) Implicitly, explicitly

9. **Which of the following function can be used for dynamic memory allocation of objects?** *[nipu bhai mcq 85]*  
   (a) malloc()  
   (b) calloc()  
   (c) create()  
   (d) malloc() and calloc()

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

11. **Which of the following are essential features of an object-oriented programming languages?** *[nipu bhai mcq 86]*  
   1. Abstraction and encapsulation
   2. Strictly-typedness
   3. Type-safe property coupled with sub-type rule
   4. Polymorphism in the presence of inheritance

   (a) 1 and 2 only  
   (b) 1 and 4 only  
   (c) 1, 2 and 4 only  
   (d) 1, 3 and 4 only

12. **If a class have all the abstract methods the class will be known as _______** *[nipu bhai mcq 86]*  
   (a) Abstract class  
   (b) Anonymous class  
   (c) Base class  
   (d) Derived class

13. **Who invented OOP?** *[nipu bhai mcq 292]*  
   (a) Andrea Ferro  
   (b) Adele Goldberg  
   (c) Alan Kay  
   (d) Dennis Ritchie

14. **Which is not a feature of OOP in general definitions?** *[nipu bhai mcq 292]*  
   (a) Efficient Code  
   (b) Code reusability  
   (c) Modularity  
   (d) Duplicate/Redundant data

15. **A class in Java is best described as:** *[nipu bhai mcq 298]*  
   (a) A real-world object  
   (b) An instance of object  
   (c) A blueprint of an object  
   (d) A variable

16. **An object is:** *[nipu bhai mcq 298]*  
   (a) A collection of methods only  
   (b) A blueprint of class  
   (c) An instance of a class  
   (d) A logical entity

17. **Which of the following consumes memory?** *[nipu bhai mcq 298]*  
   (a) Class  
   (b) Method  
   (c) Object  
   (d) Function

18. **Which of the following is true?** *[nipu bhai mcq 299]*  
   (a) A class is a physical entity  
   (b) An object is a logical entity  
   (c) A class is created using new keyword  
   (d) Objects can be created multiple times

19. **Which of the following statements is correct?** *[nipu bhai mcq 299]*  
   (a) Class occupies memory  
   (b) Object does not occupy memory  
   (c) Class is created using class keyword  
   (d) Object is a logical entity

20. **Instance of which type of class can't be created?** *[nipu bhai mcq 304]*  
   (a) Parent class  
   (b) Abstract class  
   (c) Anonymous class  
   (d) Nested class

21. **Which of the following is NOT a feature of OOP?** *[nipu bhai mcq 316]*  
   (a) Encapsulation  
   (b) Inheritance  
   (c) Compilation  
   (d) Polymorphism

22. **What is Abstraction?** *[nipu bhai mcq 317]*  
   (a) Hiding data  
   (b) Showing essential features and hiding details  
   (c) Overriding methods  
   (d) Binding data

23. **What happens if a class does not implement all methods of an interface?** *[nipu bhai mcq 318]*  
   (a) It compiles successfully  
   (b) It becomes abstract  
   (c) Runtime error occurs  
   (d) JVM ignores missing methods

24. **What is the additional feature in classes that was not in structures?** *[nipu bhai mcq 319]*  
   (a) Data members  
   (b) Member functions  
   (c) Static data allowed  
   (d) Public access specifier

25. **Which header file is required in C++ to use OOP?** *[nipu bhai mcq 319]*  
   (a) iostream.h  
   (b) stdio.h  
   (c) stdlib.h  
   (d) OOP can be used without using any header file

26. **What is the scope of a class nested inside another class?** *[nipu bhai mcq 319]*  
   (a) Protected scope  
   (b) Private scope  
   (c) Global scope  
   (d) Depends on access specifier and inheritance used

27. **Instance of which type of class can't be created?** *[nipu bhai mcq 319]*  
   (a) Anonymous class  
   (b) Nested class  
   (c) Parent class  
   (d) Abstract class

28. **On which specifier's data, does the size of a class's object depend?** *[nipu bhai mcq 320]*  
   (a) All the data members are added  
   (b) Only private members are added  
   (c) Only public members are added  
   (d) Only default data members are added

29. **Which among the following is not allowed for data member declaration?** *[nipu bhai mcq 320]*  
   (a) int a;  
   (b) static int a;  
   (c) abstract a;  
   (d) Boolean a;

30. **What is correct about the static data member of a class?** *[nipu bhai mcq 747]*  
   (a) A static member function can access only static data members of a class.  
   (b) A static data member is shared among all the object of the class.  
   (c) A static data member can be accessed directly from main().  
   (d) Both A and B.

31. **Which of the following is correct about class and structure?** *[nipu bhai mcq 746]*  
   (a) class can have member functions while structure cannot.  
   (b) class data members are public by default while that of structure are private.  
   (c) Pointer to structure or classes cannot be declared.  
   (d) class data members are private by default while that of structure are public by default.

32. **Which of the following concept of oops allows compiler to insert arguments in a function call if it is not specified?** *[nipu bhai mcq 746]*  
   (a) Call by value  
   (b) Call by reference  
   (c) Default arguments  
   (d) Call by pointer

33. **OOPs is invented by ______** *[nipu bhai mcq 744]*  
   (a) Andrea Ferro  
   (b) Dennis Ritchie  
   (c) Adele Goldberg  
   (d) Alan Kay

34. **Which of the following is an abstract data type?** *[nipu bhai mcq 744]*  
   (a) Double  
   (b) String  
   (c) Int  
   (d) Class

35. **Which of the following term is used for a function defined inside a class?** *[nipu bhai mcq 746]*  
   (a) Member Variable  
   (b) Member function  
   (c) Class function  
   (d) Classic function

36. **Which of the following statements is correct?** *[nipu bhai mcq 747]*  
   (a) Class is an instance of an object.  
   (b) Object is an instance of a class.  
   (c) Class is an instance of data type.  
   (d) None

37. **Which of following is shared structure of a set of similar objects** *[nipu bhai mcq 744]*  
   (a)   
   (b) A Class  
   (c) Inheritance  
   (d) None of Above

38. **Which of the following is not related to OOPS?** *[nipu bhai mcq 744]*  
   (a) Class and Object  
   (b) Constructor and Destructor  
   (c) Structure and Union  
   (d) Inheritance and Polymorphism

39. **Which of the following is not the member of class?** *[nipu bhai mcq 745]*  
   (a) Static function  
   (b) Friend function  
   (c) Const function  
   (d) Virtual function

## Java Programming (19)

1. **In java, _______ takes care of managing memory for objects dynamically.** *[nipu bhai mcq 76]*  
   (a) Free collector  
   (b) Dust collector  
   (c) Memory manager  
   (d) Garbage collector

2. **Which keyword among the following can be used to declare an array of objects in java?** *[nipu bhai mcq 86]*  
   (a) new  
   (b) create  
   (c) allocate  
   (d) arr

3. **Which of the following is a feature of Java?** *[nipu bhai mcq 298]*  
   (a) Platform dependent  
   (b) Simple  
   (c) Hardware dependent  
   (d) Low security

4. **Java is called platform independent because of:** *[nipu bhai mcq 298]*  
   (a) Compiler  
   (b) Interpreter  
   (c) JVM (Java Virtual Machine)  
   (d) Operating System

5. **Java source code is compiled into:** *[nipu bhai mcq 298]*  
   (a) Machine code  
   (b) Bytecode  
   (c) Assembly code  
   (d) Object code

6. **Which feature of Java allows multiple tasks to run simultaneously?** *[nipu bhai mcq 298]*  
   (a) Secure  
   (b) Robust  
   (c) Multithreaded  
   (d) Portable

7. **Which Java feature allows programs to run on different machines without modification?** *[nipu bhai mcq 298]*  
   (a) Simple  
   (b) Dynamic  
   (c) Platform Independent  
   (d) Distributed

8. **Which keyword is used to create an object in Java?** *[nipu bhai mcq 298]*  
   (a) class  
   (b) object  
   (c) new  
   (d) create

9. **Which keyword refers to the current object?** *[nipu bhai mcq 317]*  
   (a) super  
   (b) static  
   (c) this  
   (d) final

10. **Which keyword is used to create an object in Java?** *[nipu bhai mcq 317]*  
   (a) class  
   (b) new  
   (c) object  
   (d) create

11. **Which of the following cannot be declared static?** *[nipu bhai mcq 317]*  
   (a) Method  
   (b) Variable  
   (c) Constructor  
   (d) Block

12. **Which method is used to compare two objects for equality?** *[nipu bhai mcq 318]*  
   (a) compare()  
   (b) equals()  
   (c) hashCode()  
   (d) toString()

13. **Which primitive type could be promoted to another type?** *[nipu bhai mcq clouditorg exam]*  
   (a) long  
   (b) double  
   (c) int  
   (d) none of the above

14. **The keyword used at method declaration to specify the method returns nothing is** *[nipu bhai mcq clouditorg exam]*  
   (a) int  
   (b) boolean  
   (c) static  
   (d) void

15. **Any field declared with keyword ___ is constant.** *[nipu bhai mcq clouditorg exam]*  
   (a) constant  
   (b) static  
   (c) const  
   (d) final

16. **For int[] array={7,2,12,9,3,10,11,8,3}; expression result is** *[nipu bhai mcq clouditorg exam]*  
   (a) 18  
   (b) 3  
   (c) 5  
   (d) 12

17. **To check if two strings str1 and str2 have same value, use** *[nipu bhai mcq clouditorg exam]*  
   (a) s1=s2  
   (b) s1==s2  
   (c) str1.equals(str2)  
   (d) None of the above

18. **Parameter list in method header and method call arguments must agree in** *[nipu bhai mcq clouditorg exam]*  
   (a) number  
   (b) type  
   (c) order  
   (d) All the above

19. **Java primitive type with largest integer range is** *[nipu bhai mcq clouditorg exam]*  
   (a) byte  
   (b) int  
   (c) short  
   (d) long

## Polymorphism & Overloading (19)

1. **Use of pointers or reference to an abstract class gives rise to which among the following feature?** *[nipu bhai mcq 76]*  
   (a) Static Polymorphism  
   (b) Runtime polymorphism  
   (c) Compile time Polymorphism  
   (d) Polymorphism within methods

2. **Which OOP concept allows creating multiple functions with the same name but different parameters?** *[nipu bhai mcq 83]*  
   (a) Inheritance  
   (b) Polymorphism  
   (c) Encapsulation  
   (d) Abstraction

3. **Which feature of OOP is exhibited by the function overriding?** *[nipu bhai mcq 306]*  
   (a) Polymorphism  
   (b) Encapsulation  
   (c) Abstraction  
   (d) Inheritance

4. **Which of these keywords can be used to prevent Method overriding?** *[nipu bhai mcq 310]*  
   (a) static  
   (b) constant  
   (c) protected  
   (d) final

5. **Which concept of OOP allows using the same function name for different purposes?** *[nipu bhai mcq 316]*  
   (a) Inheritance  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Abstraction

6. **What is method overloading?** *[nipu bhai mcq 316]*  
   (a) Same method name with same parameters  
   (b) Same method name with different parameters  
   (c) Different method name with same parameters  
   (d) Method inside another method

7. **Which of these is achieved using method overriding?** *[nipu bhai mcq 316]*  
   (a) Compile-time polymorphism  
   (b) Runtime polymorphism  
   (c) Encapsulation  
   (d) Data hiding

8. **Which of these is an example of runtime polymorphism?** *[nipu bhai mcq 317]*  
   (a) Method overloading  
   (b) Method overriding  
   (c) Constructor overloading  
   (d) Operator overloading

9. **Which binding is used in method overriding?** *[nipu bhai mcq 317]*  
   (a) Static binding  
   (b) Dynamic binding  
   (c) Compile-time binding  
   (d) Early binding

10. **Which concept allows object to take many forms?** *[nipu bhai mcq 318]*  
   (a) Inheritance  
   (b) Abstraction  
   (c) Polymorphism  
   (d) Encapsulation

11. **Which of the following is an example of compile-time polymorphism?** *[nipu bhai mcq 318]*  
   (a) Method overriding  
   (b) Method overloading  
   (c) Interface  
   (d) Abstract class

12. **Which problem may arise if we use abstract class functions for polymorphism?** *[nipu bhai mcq 319]*  
   (a) All classes are converted as abstract class  
   (b) Derived class must be of abstract type  
   (c) All the derived classes must implement the undefined functions  
   (d) Derived classes can't redefine the function

13. **Function overloading is an example of:** *[nipu bhai mcq clouditorg exam]*  
   (a) Run-time polymorphism  
   (b) Compile-time polymorphism  
   (c) Encapsulation  
   (d) Inheritance

14. **A class that contains at least one pure virtual function is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Abstract class  
   (b) Static class  
   (c) Friend class  
   (d) Final class

15. **An overloaded method is one that** *[nipu bhai mcq clouditorg exam]*  
   (a) same name and arguments but different return type  
   (b) different name but same arguments  
   (c) same name with different number/types of parameters  
   (d) None of the above

16. **Which OOP feature allows the same operation to behave differently depending on the object?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Abstraction  
   (b) Inheritance  
   (c) Encapsulation  
   (d) Polymorphism

17. **Which OOP feature allows the same interface/method call to behave differently for different objects?** *[nipu bhai mcq 746]*  
   (a) Encapsulation  
   (b) Inheritance  
   (c) Polymorphism  
   (d) Constructor

18. **Which of the following concepts means waiting until runtime to determine which function to call?** *[nipu bhai mcq 747]*  
   (a) Data hiding  
   (b) Dynamic casting  
   (c) Dynamic binding  
   (d) Dynamic loading

19. **Which of the following is a mechanism of static polymorphism?** *[nipu bhai mcq 747]*  
   (a) Operator overloading  
   (b) Function overloading  
   (c) Templates  
   (d) All of the above

## Constructors & Destructors (17)

1. **If in multiple inheritance, class C inherits class B, and Class B inherits class A. In which sequence are their destructors called if an object of class C was declared?** *[nipu bhai mcq 84]*  
   (a) \~C() then \~B() then \~A()  
   (b) \~B() then \~C() then \~A()  
   (c) \~A() then \~B() then \~C()  
   (d) \~C() then \~A() then \~B()

2. **Which among the following function can be used to call default constructor implicitly in java?** *[nipu bhai mcq 84], [nipu bhai mcq 319]*  
   (a) this()  
   (b) that()  
   (c) super()  
   (d) sub()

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

5. **When is the destructor of a global object called?** *[nipu bhai mcq 85]*  
   (a) Just before end of program  
   (b) Just after end of program  
   (c) With the end of program  
   (d) Anytime when object is not needed

6. **If a class has all the private members, which specifier will be used for its implicit constructor?** *[nipu bhai mcq 85], [nipu bhai mcq 320]*  
   (a) Private  
   (b) Public  
   (c) Protected  
   (d) Default

7. **If in multiple inheritance, class C inherits class B, and Class B inherits class A. In which sequence are their destructors called if an object of class C was declared?** *[nipu bhai mcq 303]*  
   (a) \~A() then \~B() then \~C()  
   (b) \~C() then \~A() then \~B()  
   (c) \~C() then \~B() then \~A()  
   (d) \~B() then \~C() then \~A()

8. **Which method is called automatically when an object is created?** *[nipu bhai mcq 317]*  
   (a) finalize()  
   (b) main()  
   (c) constructor  
   (d) static method

9. **Can a constructor be inherited?** *[nipu bhai mcq 317]*  
   (a) Yes  
   (b) No  
   (c) Sometimes  
   (d) Only private constructors

10. **Which of these is not a type of constructor?** *[nipu bhai mcq 318]*  
   (a) Default  
   (b) Parameterized  
   (c) Copy  
   (d) Static

11. **Can an abstract class have a constructor?** *[nipu bhai mcq 318]*  
   (a) No  
   (b) Yes  
   (c) Only static  
   (d) Only private

12. **Which among the following is not true for copy constructor?** *[nipu bhai mcq 319], [nipu bhai mcq 745]*  
   (a) The argument object is passed by reference  
   (b) It can be defined with zero arguments  
   (c) Used when an object is passed by value to a function  
   (d) Used when a function returns an object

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

14. **If a derived class object is created, which constructor is called first?** *[nipu bhai mcq 320]*  
   (a) Base class constructor  
   (b) Derived class constructor  
   (c) Depends on how we call the object  
   (d) Not possible

15. **Which statement about a constructor is TRUE?** *[nipu bhai mcq 746]*  
   (a) It is used to initialize an object  
   (b) It must always return an integer  
   (c) It is inherited exactly like normal methods  
   (d) It must be declared static

16. **Which of the following is not a type of constructor?** *[nipu bhai mcq 746]*  
   (a) Copy constructor  
   (b) Friend constructor  
   (c) Default constructor  
   (d) Parameterized constructor

17. **Which statement is TRUE about a destructor in C++?** *[nipu bhai mcq 748]*  
   (a) It initializes an object  
   (b) It is called when an object is destroyed  
   (c) It must return int  
   (d) It can have multiple parameters

## Inheritance (17)

1. **In OOP, the mechanism of deriving a new class from an existing one is called:** *[nipu bhai mcq 84]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Inheritance  
   (d) Encapsulation

2. **Which among the following can restrict class members to get inherited?** *[nipu bhai mcq 85]*  
   (a) Private  
   (b) Protected  
   (c) Public  
   (d) All three

3. **Which keyword is used to inherit a class in Java?** *[nipu bhai mcq 316]*  
   (a) implement  
   (b) inherits  
   (c) extends  
   (d) super

4. **Which keyword is used to prevent inheritance?** *[nipu bhai mcq 316]*  
   (a) static  
   (b) final  
   (c) private  
   (d) protected

5. **Which of the following supports multiple inheritance in Java?** *[nipu bhai mcq 317]*  
   (a) Class  
   (b) Abstract class  
   (c) Interface  
   (d) Object class

6. **Which class is the superclass of all classes in Java?** *[nipu bhai mcq 317]*  
   (a) System  
   (b) Object  
   (c) Class  
   (d) Runtime

7. **Which keyword is used to call parent class constructor?** *[nipu bhai mcq 317]*  
   (a) this  
   (b) parent  
   (c) super  
   (d) extends

8. **Which feature of OOP indicates code reusability?** *[nipu bhai mcq 317]*  
   (a) Abstraction  
   (b) Polymorphism  
   (c) Encapsulation  
   (d) Inheritance

9. **What is the use of final keyword with a method?** *[nipu bhai mcq 318]*  
   (a) Method can be overloaded  
   (b) Method can be overridden  
   (c) Method cannot be overridden  
   (d) Method becomes abstract

10. **Which keyword is used to implement an interface?** *[nipu bhai mcq 318]*  
   (a) extends  
   (b) inherits  
   (c) implements  
   (d) interface

11. **Which Feature of OOP illustrated the code reusability?** *[nipu bhai mcq 319], [nipu bhai mcq 745]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Encapsulation  
   (d) Inheritance

12. **Which is the correct syntax of inheritance?** *[nipu bhai mcq 320]*  
   (a) class derived_classname : base_classname{ /\*define class body\*/ };  
   (b) class base_classname : derived_classname{ /\*define class body\*/ };  
   (c) class derived_classname : access base_classname{ /\*define class body\*/ };  
   (d) class base_classname :access derived_classname{ /\*define class body\*/ };

13. **Which access type data gets derived as private member in derived class?** *[nipu bhai mcq 320]*  
   (a) Private  
   (b) Public  
   (c) Protected  
   (d) Protected and Private

14. **Which of the following statements is correct?** *[nipu bhai mcq 746]*  
   (a) Base class pointer cannot point to derived class.  
   (b) Derived class pointer cannot point to base class.  
   (c) Pointers to derived classes cannot be created.  
   (d) Pointer to base class cannot be created.

15. **Which language doesn't support single level inheritance?** *[nipu bhai mcq 745]*  
   (a) C language  
   (b) Java  
   (c) Kotlin  
   (d) C++

16. **Which of the following is not a type of inheritance?** *[nipu bhai mcq 747]*  
   (a) Multiple  
   (b) Multilevel  
   (c) Distributive  
   (d) Hierarchical

17. **Which inheritance type is used in the class given below?** *[nipu bhai mcq 747]*  
   ```cpp
   class A : public X, public Y
   {}
   ```

   (a) Multilevel inheritance  
   (b) Multiple inheritance  
   (c) Hybrid inheritance  
   (d) Hierarchical Inheritance

## Encapsulation & Access Modifiers (15)

1. **Data hiding in OOP is achieved using:** *[nipu bhai mcq 83]*  
   (a) Inheritance  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Abstraction

2. **How many private member functions are allowed in a class?** *[nipu bhai mcq 86]*  
   (a) Only 1  
   (b) Only 7  
   (c) Only 255  
   (d) As many as required

3. **Which access modifier allows access only within the same class?** *[nipu bhai mcq 317]*  
   (a) public  
   (b) protected  
   (c) default  
   (d) private

4. **What is Encapsulation?** *[nipu bhai mcq 317]*  
   (a) Wrapping data and code into a single unit  
   (b) Creating multiple forms of method  
   (c) Hiding implementation details  
   (d) Inheriting properties from parent

5. **Which access modifier makes members visible to subclasses only?** *[nipu bhai mcq 318]*  
   (a) public  
   (b) private  
   (c) protected  
   (d) default

6. **Which OOP concept improves security by hiding data?** *[nipu bhai mcq 318]*  
   (a) Inheritance  
   (b) Polymorphism  
   (c) Abstraction  
   (d) Encapsulation

7. **Using encapsulation data security is ______** *[nipu bhai mcq 319]*  
   (a) Not ensured  
   (b) Ensured to some extent  
   (c) Purely ensured  
   (d) Very low

8. **Which OOP concept binds data and the methods that operate on it and hides internal details?** *[nipu bhai mcq clouditorg exam]*  
   (a) Compilation  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Inheritance

9. **Which OOP characteristic binds data and methods together as one unit?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Projection  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Inheritance

10. **In oops public, private & protected are** *[nipu bhai mcq 744]*  
   (a) Classes  
   (b) Access Modifiers  
   (c) Interfaces  
   (d) Method signature

11. **Which statement is TRUE regarding protected members?** *[nipu bhai mcq 745]*  
   (a) They can be accessed from anywhere  
   (b) They can be accessed directly by derived classes  
   (c) They can only be accessed inside the same class  
   (d) They cannot be inherited

12. **A private member of a class is visible to** *[nipu bhai mcq 744]*  
   (a) every where  
   (b) in sub class  
   (c) members to same package  
   (d) only members of same class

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

14. **Suppose B is derived from A. A has a private member x.** *[nipu bhai mcq 747]*  
   Can B directly access x? [nipu bhai mcq 747]

   (a) Yes, always  
   (b) No  
   (c) Yes, if B is in the same package  
   (d) Yes, if x is static

15. **Which statement best distinguishes abstraction from encapsulation?** *[nipu bhai mcq 747]*  
   (a) Abstraction hides implementation details; encapsulation controls access to data  
   (b) Abstraction means inheritance; encapsulation means polymorphism  
   (c) Both are exactly the same  
   (d) Encapsulation hides only methods

## Exception Handling (11)

1. **The catching of base class exception _______ in java.** *[nipu bhai mcq 84]*  
   (a) After derived class is not allowed by compiler  
   (b) Before derived class is not allowed by compiler  
   (c) Before derived class is allowed  
   (d) After derived class can't be done

2. **To catch more than one exception in one catch block, how are the exceptions separated in the syntax?** *[nipu bhai mcq 84]*  
   (a) Vertical bar  
   (b) Hyphen  
   (c) Plus  
   (d) Modulus

3. **Which among the following handles the undefined class in program?** *[nipu bhai mcq 84]*  
   (a) ClassNotFound  
   (b) NoClassException  
   (c) ClassFoundException  
   (d) ClassNotFoundException

4. **What is an exception?** *[nipu bhai mcq 84]*  
   (a) Problem arising during compile time  
   (b) Problem arising during runtime  
   (c) Problem in syntax  
   (d) Problem in IDE

5. **What are two exception classes in hierarchy of java exceptions class?** *[nipu bhai mcq 84]*  
   (a) Runtime exceptions only  
   (b) Compile time exceptions only  
   (c) Runtime exceptions and other exceptions  
   (d) Other exceptions

6. **Which are the two blocks that are used to check error and handle the error?** *[nipu bhai mcq 84]*  
   (a) Try and catch  
   (b) Trying and catching  
   (c) Do and while  
   (d) TryDo and Check

7. **Which of these keywords is not a part of exception handling?** *[nipu bhai mcq 306]*  
   (a) try  
   (b) finally  
   (c) thrown  
   (d) catch

8. **Which of the following is a universal class for exception handling?** *[nipu bhai mcq 745]*  
   (a) Object  
   (b) Errors  
   (c) Exceptions  
   (d) Maths

9. **Which among the following handles the undefined class exception in the program?** *[nipu bhai mcq 745]*  
   (a) ClassNotFound  
   (b) NoClassException  
   (c) ClassFoundException  
   (d) ClassNotFoundException handles the undefined class exception in program

10. **How many catch blocks can you use with a single Try block?** *[nipu bhai mcq 746]*  
   (a) Only 2  
   (b) Only 1  
   (c) Maximum 256  
   (d) As many as required

11. **When does the Array Index Out Of Bounds Exception occur?** *[nipu bhai mcq 728]*  
   (a) Compile-time  
   (b) Run-time  
   (c) Not an error  
   (d) Not an exception at all

## Abstract Classes (2)

1. **We cannot create instance of** *[nipu bhai mcq 744]*  
   (a) Anonymous class  
   (b) Nested class  
   (c) Parent class  
   (d) Abstract class

2. **Which of following does not have a body** *[nipu bhai mcq 744]*  
   (a) An Interface  
   (b) A Class  
   (c) An Abstract Method  
   (d) none of above
