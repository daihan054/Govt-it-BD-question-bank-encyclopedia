<!-- TOC START -->
**Table of Contents** — 8 subtopics · 105 questions

MCQ **previous-year questions** for **Object Oriented Programming**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Inheritance (22)](#inheritance-22)
- [Java Programming (22)](#java-programming-22)
- [Polymorphism & Overloading (20)](#polymorphism--overloading-20)
- [Constructors & Destructors (14)](#constructors--destructors-14)
- [OOP Concepts & Principles (12)](#oop-concepts--principles-12)
- [Encapsulation & Access Modifiers (7)](#encapsulation--access-modifiers-7)
- [Abstract Classes (5)](#abstract-classes-5)
- [Exception Handling (3)](#exception-handling-3)

<!-- TOC END -->

---

## Inheritance (22)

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

12. **Which type of members of a base class cannot be accessed in its derived classes?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Private members**

   Private members are visible only inside the class that declares them. A derived class inherits them but cannot access them directly. Public and protected members, in contrast, can be accessed in the derived class.

13. **When a class serves as the base class for many derived classes, the situation is called:** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) hybrid inheritance  
   (d) multipath inheritance

   answer: b — hierarchical inheritance  
   explanation: In **hierarchical inheritance** one base class is inherited by several derived classes (e.g. `Shape` → `Circle`, `Square`, `Triangle`). Hybrid inheritance mixes two or more types of inheritance, and multipath inheritance is when a class gets the same base class through two different paths.

14. **Which of the following is correct?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   (a) "X extends Y" is correct if and only if X is a class and Y is an interface.  
   (b) "X extends Y" is correct if and only if X is an interface and Y is a class.  
   (c) "X extends Y" is correct if X and Y are either both classes or both interfaces.  
   (d) "X extends Y" is correct for all combinations of X and Y being classes and/or interfaces.

   answer: c — "X extends Y" is correct if X and Y are either both classes or both interfaces.  
   explanation: In Java, a class can **extend** another class, and an interface can **extend** another interface. So "X extends Y" is correct when X and Y are both classes or both interfaces.

   - (a) is wrong: a class **implements** an interface; it does not extend it.
   - (b) is wrong: an interface can only inherit from other interfaces, never from a class.
   - (d) is wrong because of the two rules above.

15. **Which of the following statements is/are true about inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*
   - (1) Private methods are final.
   - (2) Protected methods are final.
   - (3) Private methods cannot be overridden.
   - (4) Protected members of a class are accessible by inherited classes of another package.

   (a) 1, 3, 4  
   (b) 1, 3  
   (c) 2, 3, 4  
   (d) 2, 4

   answer: a — 1, 3, 4  
   explanation:

   - **1 is true:** a private method is not visible to subclasses, so it can never be overridden; it behaves as if it were final.
   - **2 is false:** protected methods are not final; a subclass can override them.
   - **3 is true:** private methods cannot be overridden (a subclass method with the same name is a new method, not an override).
   - **4 is true:** protected members are accessible to subclasses even when the subclass is in another package.

   So the true statements are **1, 3 and 4**.

16. **Which is not a feature of Java OOP?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   (a) Multiple inheritance  
   (b) Multi-Level inheritance  
   (c) Compile time Polymorphism  
   (d) Runtime Polymorphism

   answer: a — Multiple inheritance  
   explanation: Java does not support multiple inheritance of classes (a class cannot extend two classes), to avoid the diamond problem; it allows a similar effect only through interfaces. Multi-level inheritance, compile-time polymorphism (method overloading) and runtime polymorphism (method overriding) are all supported.

17. **Which of the following keywords can be used in a subclass to call the constructor of the superclass?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   (a) Extent  
   (b) Extends  
   (c) Super  
   (d) This

   answer: c — Super  
   explanation: In Java, `super` refers to the immediate parent class. `super()` calls the parent class constructor (it must be the first statement in the child constructor); `super.method()` and `super.field` reach the parent's members. `extends` only declares inheritance, and `this` refers to the current object (and `this()` calls another constructor of the same class).

18. **A derived class inherits attributes from a ______.** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) Super class  
   (b) Sub class  
   (c) Inner class  
   (d) Upper class

   answer: a — Super class  
   explanation: A derived class (subclass) inherits attributes and methods from its base class, called the **super class** (parent class). The derived class itself is the sub class.

19. **Multiple inheritance in Java can be implemented using which of the following?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) Interfaces  
   (b) Multithreading  
   (c) Protected methods  
   (d) Private methods

   answer: a — Interfaces  
   explanation: Java does not allow a class to extend more than one class, but a class can implement **multiple interfaces**. So multiple inheritance (of type) in Java is achieved with interfaces, e.g. `class C implements A, B`.

20. **How can the overridden method of the base class be accessed from the derived class?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) Using arrow operator  
   (b) Using dot operator  
   (c) Using scope resolution operator  
   (d) Can't be accessed once overridden

   answer: c — Using scope resolution operator  
   explanation: The book marks (b), but calling a method with the dot operator on a derived object runs the **derived** (overriding) version. To reach the base-class version in C++ you write the base class name followed by the scope resolution operator, e.g. `Base::show();`. (In Java the same job is done with `super.show()`.)

21. **Which keyword must be used to inherit a class in Java?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) extends  
   (b) super  
   (c) this  
   (d) extent

   answer: a — extends  
   explanation: A Java class inherits another class with the keyword `extends`, e.g. `class C extends B { ... }`. `super` is used to refer to the parent class from inside the child, and `this` refers to the current object.

22. **A class that is inherited in Java is called a** *[ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) Subclass  
   (b) super class  
   (c) static class  
   (d) implement class

   answer: b — super class  
   explanation: Inheriting in Java is also called extending a class. The class being inherited from (extended) is the **super class**, and the class that extends it is the subclass. In `class Car extends Vehicle`, `Vehicle` is the super class.

## Java Programming (22)

1. **The following method, which is intended to find the maximum element of the parameter array, is incorrect. Which statement best describes when it fails?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 907]*
   ```java
   public int max(int[] a) {
       int max = 0;
       for (int i = 0; i < a.length; i++) {
           if (a[i] > max) {
               max = a[i];
           }
       }
       return max;
   }
   ```

   (a) It fails whenever the array a contains a 0.  
   (b) It fails whenever the array a contains a negative number.  
   (c) It fails whenever the array a contains only negative numbers.  
   (d) It fails whenever the first element of the array a is the largest.

   answer: c — It fails whenever the array a contains only negative numbers.  
   explanation: The method starts with `max = 0`. If **every** element is negative, no `a[i]` is greater than 0, so `max` is never updated and the method returns 0, which is not even in the array. If at least one element is 0 or positive, the answer is still correct, so (a), (b) and (d) are wrong.

   The fix is to start from the first element:

   ```java
   public int max(int[] a) {
       if (a.length == 0) {
           throw new IllegalArgumentException("Array is empty");
       }
       int max = a[0];
       for (int i = 1; i < a.length; i++) {
           if (a[i] > max) {
               max = a[i];
           }
       }
       return max;
   }
   ```

2. **Read the following statement in a Java program that compiles and executes. What can you say for sure?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 909]*
   ```java
   submarine.dive(depth);
   ```

   (a) depth must be an int  
   (b) dive must be the name of an instance field  
   (c) dive must be a method  
   (d) submarine must be the name of a class

   answer: c — dive must be a method  
   explanation: `dive` is followed by parentheses with an argument, and only methods are called that way, so **dive must be a method**.

   - (a) depth can be any type that matches dive's parameter (int, double, an object, …).
   - (b) a field cannot take arguments in parentheses.
   - (d) submarine may be an object reference (calling an instance method) or a class name (calling a static method); the statement alone cannot tell which.

3. **Which of the following is not a method of the Thread class?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   (a) sleep(long msec)  
   (b) stop()  
   (c) go()  
   (d) yield()

   answer: c — go()  
   explanation: Java's `Thread` class has no method called `go()`. A thread is started with `start()`, which then calls `run()`.

   **Some built-in methods of the Thread class**

   - `run()`: the entry point for a thread
   - `start()`: starts the thread, which then calls `run()`
   - `setName()`: gives the thread a name
   - `yield()`: a hint to the scheduler that the current thread is willing to give up its current use of the processor
   - `sleep()`: suspends the thread for a given time
   - `stop()`: stops the thread (it exists but is deprecated because it is unsafe)

4. **What will be the output of the following Java program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*
   ```java
   class Test {
       int i;
   }

   public class Main {
       public static void main(String args[]) {
           Test t = new Test();
           System.out.println(t.i);
       }
   }
   ```

   (a) 0  
   (b) A garbage value  
   (c) The program will cause a runtime exception because the variable 'i' was not initialized  
   (d) The program will cause a compile error because the object 't' was not initialized

   answer: a — 0  
   explanation: `i` is an **instance variable** (a field) of class `Test`. Java automatically gives fields a default value when the object is created: `0` for `int`, `false` for `boolean`, `null` for object references. So `t.i` is **0** and the program prints 0.

   Java never gives garbage values. Only **local** variables must be initialized before use, and `t` is initialized with `new Test()`.

5. **Converting a primitive type data into its corresponding wrapper class object instance is called:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943]*  
   (a) Boxing  
   (b) Wrapping  
   (c) Instantiation  
   (d) Auto boxing

   answer: d — Auto boxing  
   explanation: **Autoboxing** is the automatic conversion that the Java compiler makes from a primitive type to its corresponding wrapper class, for example `int` → `Integer` or `double` → `Double`. The conversion the other way is called **unboxing**.

   ```java
   List<Integer> li = new ArrayList<>();
   for (int i = 1; i < 50; i += 2)
       li.add(i);   // int i is autoboxed to Integer
   ```

   The Java compiler applies autoboxing when a primitive value is:

   - passed as a parameter to a method that expects an object of the corresponding wrapper class, or
   - assigned to a variable of the corresponding wrapper class.

6. **What is the output of the Java program?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958]*
   ```java
   class Test {
       int i;
   }

   public class Main {
       public static void main(String args[]) {
           Test t = new Test();
           System.out.println(t.i);
       }
   }
   ```

   (a) 0  
   (b) a garbage value  
   (c) The program will cause a runtime exception because the variable 'i' was not initialized.  
   (d) The program will cause a compile error because the variable 'i' was not initialized.

   answer: a — 0  
   explanation: `i` is an **instance variable** (a field), not a local variable. Java automatically gives every field a default value when the object is created: `0` for `int`, `0.0` for `double`, `false` for `boolean`, `null` for object references.

   So `t.i` is `0` and the program prints **0**. Java never shows garbage values. The "not initialized" compile error applies only to **local** variables used before assignment.

7. **Which of the following statements is not true for the Java language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   (a) The number 1 can be used instead of the keyword true  
   (b) Trying to store a fraction value in an int data type causes compiler error  
   (c) Static members of a class can be accessed without creating objects of that class  
   (d) If not specified otherwise, the initial value of an integer variable is 0

   answer: a — The number 1 can be used instead of the keyword true  
   explanation: The book marks (b), but statement (b) is true: `int x = 2.5;` gives the compile error "incompatible types: possible lossy conversion from double to int". Statement **(a)** is the false one: Java's `boolean` is a separate type, so `if (1)` or `boolean b = 1;` does not compile; you must write `true`. (c) is true (`ClassName.member`), and (d) is true for fields (instance/static `int` fields default to 0).

8. **What is the output of this Java program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*
   ```java
   class Test {
       int i;
   }

   public class Main {
       public static void main(String args[]) {
           Test t;
           System.out.println(t.i);
       }
   }
   ```

   (a) 0  
   (b) A garbage value  
   (c) The program will cause a runtime exception because the variable i was not initialized  
   (d) The program will cause a compile error because the object t was not initialized

   answer: d — The program will cause a compile error because the object t was not initialized  
   explanation: `t` is a **local** reference variable, and Java never gives local variables a default value. Using it before assigning gives the compile error "variable t might not have been initialized". (The field `i` would default to 0, but the code never gets that far, and Java has no garbage values.)

9. **What is the output of this Java program?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*
   ```java
   class Test {
       int i;
   }
   public class Main {
       public static void main(String[] args) {
           Test t = new Test();
           System.out.println(t.i);
       }
   }
   ```

   (a) 0  
   (b) A Garbage Value  
   (c) The program will cause a runtime exception because the variable 'i' was not initialized  
   (d) The program will cause a compile error because the object 't' was not initialized

   answer: a — 0  
   explanation: `i` is an instance (field) variable, and Java automatically gives fields a default value. For `int` the default is 0, so `t.i` prints 0. Java never leaves garbage values in fields, and `t` is properly created with `new Test()`. (Only local variables must be initialized before use.)

10. **Which of the following is not an operator in Java?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) instanceof  
   (b) sizeof  
   (c) new  
   (d) All of this

   answer: b — sizeof  
   explanation: There is no `sizeof` operator in Java, because the sizes of primitive types are fixed by the language and memory is managed by the JVM. `instanceof` and `new` are Java operators.

11. **Find the output of the following Java code line:** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*
   ```java
   System.out.println(Math.floor(-7.4));
   ```

   (a) -7  
   (b) -7.4  
   (c) -8  
   (d) -7.2

   answer: c — -8  
   explanation: `Math.floor()` returns the largest whole number that is **less than or equal to** the argument. For -7.4, the next smaller whole number is -8, so it prints **-8.0** (a `double`). Note that -7 is greater than -7.4, so it would be the ceiling, not the floor.

   ```java
   public class FloorCeilTest {
       public static void main(String args[]) {
           double d1 = 84.6;
           double d2 = -7.4;
           System.out.println("Ceiling of '" + d1 + "' = " + Math.ceil(d1));
           System.out.println("Floor of '" + d1 + "' = " + Math.floor(d1));
           System.out.println("Ceiling of '" + d2 + "' = " + Math.ceil(d2));
           System.out.println("Floor of '" + d2 + "' = " + Math.floor(d2));
       }
   }
   ```

   **Output:**

   ```
   Ceiling of '84.6' = 85.0
   Floor of '84.6' = 84.0
   Ceiling of '-7.4' = -7.0
   Floor of '-7.4' = -8.0
   ```

12. **What is the value of d after this line of code has been executed?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*
   ```java
   double d = Math.round(2.5 + Math.random());
   ```

   (a) 2  
   (b) 2.5  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: `Math.random()` returns a value from 0.0 up to (but not including) 1.0. So `2.5 + Math.random()` is at least 2.5 and less than 3.5. `Math.round()` rounds any value in that range to **3**, so `d` becomes 3 (stored as 3.0).

13. **In Java, which operator is used to create an object?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   (a) Class  
   (b) scanf  
   (c) print  
   (d) None

   answer: d — None  
   explanation: Java creates objects with the **`new`** operator: `ClassName objectName = new ClassName();`. `new` is not among the options, so the answer is None. `class` is a keyword for defining a class, and `scanf`/`print` are not operators.

14. **Which of the following produces an answer that is closest in value to a double, d, while not being greater than d?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   (a) (int)Math.min(d)  
   (b) (int)Math.max(d)  
   (c) (int)Math.abs(d)  
   (d) (int)Math.floor(d)

   answer: d — (int)Math.floor(d)  
   explanation:

   - (a) and (b) are wrong because `Math.min()` and `Math.max()` need two arguments, but only one is passed.
   - (c) is wrong because `Math.abs(d)` can be greater than `d` when `d` is negative.
   - (d) is correct: `Math.floor(d)` returns the largest whole number that is less than or equal to `d`, so it is the closest value that is not greater than `d`.

15. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) A package defines a namespace in which classes are stored  
   (b) A package can contain other packages within it  
   (c) Java uses file system directories to store packages  
   (d) A package can be renamed without renaming the directory in which the classes are stored

   answer: d — A package can be renamed without renaming the directory in which the classes are stored  
   explanation: Java stores each package in a directory whose name matches the package name. So to rename a package, you must also rename its directory. Statements (a), (b) and (c) are correct, so (d) is the incorrect statement.

16. **Which component is used to compile, debug and execute a Java program?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) JVM  
   (b) JDK  
   (c) JIT  
   (d) JRE

   answer: b — JDK  
   explanation: The **JDK (Java Development Kit)** is the core Java toolset. It provides all the tools, executables and binaries needed to compile (`javac`), debug (`jdb`) and execute (`java`) a Java program. The JRE and JVM only run programs, and the JIT is just the part of the JVM that compiles bytecode to machine code at run time.

17. **What is the output of the following Java code?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*
   ```java
   int C = 10;
   System.out.println(C--);
   ```

   (a) 10  
   (b) 11  
   (c) 9  
   (d) 8

   answer: a — 10  
   explanation: `C--` is a **post-decrement**: the current value of C (10) is used first in `println`, and only after that is C decreased to 9. So the output is `10`. A pre-decrement `--C` would have printed 9.

18. **What is the value of `d` after this line of code has been executed?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1032]*
   ```java
   double d = Math.round(2.5 + Math.random());
   ```

   (a) 2  
   (b) 2.5  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: `Math.random()` returns a double that is ≥ 0.0 and < 1.0, so `2.5 + Math.random()` always lies in the range [2.5, 3.5). `Math.round()` rounds a fraction of .5 or more up and less than .5 down, so every value in [2.5, 3.5) rounds to **3**. The result is stored in the double `d` as 3.0.

19. **Which of the following will produce an answer that is closest in value to a double, d, while not being greater than d?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) (int) Math.min(d)  
   (b) (int) Math.max(d)  
   (c) (int) Math.abs(d)  
   (d) (int) Math.floor(d)

   answer: d — (int) Math.floor(d)  
   explanation: The cast to `int` is a smokescreen; use elimination. `Math.floor(d)` is syntactically correct and always returns the largest whole number that is **not greater than** d. Options (a) and (b) are wrong because `Math.min()` and `Math.max()` need two arguments, but only one is passed. Option (c) is wrong because `Math.abs(d)` can be greater than d when d is negative.

20. **Which one of these interfaces is implemented by the Thread class?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) Set  
   (b) Connections  
   (c) Runnable  
   (d) None of the above

   answer: c — Runnable  
   explanation: The `Thread` class implements the **`Runnable`** interface, which has one method, `run()`.

   - A thread can be made by extending `Thread`, but Java allows only one superclass, so implementing `Runnable` is usually better (a class can implement many interfaces).
   - To use it, pass the `Runnable` object to a `Thread` constructor and call `start()`, which runs `run()` in the new thread.

21. **In Java, which operator is used to create an object?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) class  
   (b) scanf  
   (c) print  
   (d) None of the above

   answer: d — None of the above  
   explanation: The book marks (a), but `class` is the keyword that **defines** a class, not the operator that creates an object. Objects are created with the `new` operator, e.g. `ClassName objectName = new ClassName();`. Since `new` is not listed, the answer is None of the above. (`scanf` and `print` are input/output functions.)

22. **In Java, which one is used to check whether the two String objects str1 and str2 are the same?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) str1 == str2  
   (b) str1.equalsIgnoreCase(str2)  
   (c) str1 == str2  
   (d) All of the above

   answer: b — str1.equalsIgnoreCase(str2)  
   explanation: In Java, `==` on two objects only checks whether both variables point to the **same object in memory**; it does not compare the text inside them, so it is not a safe way to compare strings.

   `String.equalsIgnoreCase()` compares the **content** of the two strings and ignores upper/lower case. It returns `true` if every character matches and `false` otherwise. (`equals()` does the same but is case-sensitive.)

## Polymorphism & Overloading (20)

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

12. **Which of the following operators should preferably be overloaded as a global (non-member) function rather than as a member method?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) Postfix ++  
   (b) Comparison Operator  
   (c) Insertion Operator <<  
   (d) Prefix ++

   answer: c — Insertion Operator <<  
   explanation: In `cout << obj`, the left operand is an `ostream`, not our class. A member operator function always takes its own class object as the left operand, so `<<` cannot be a member of our class. It is written as a global (often `friend`) function: `ostream& operator<<(ostream&, const MyClass&)`. Prefix and postfix `++` work on the object itself, so they are naturally member functions, and comparison operators can be either.

13. **A feature of object-oriented programming languages that allows a specific routine to use variables of different types at different times is called ____ in OOP.** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Polymorphism**

   Polymorphism means "many forms". It lets the same routine (function or method name) work with different data types at different times, for example through function overloading, templates/generics, or method overriding.

14. **The feature in object-oriented programming that allows the same operation to be carried out differently, depending on the object, is:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
   (a) Inheritance  
   (b) Polymorphism  
   (c) Over functioning  
   (d) Overriding

   answer: b — Polymorphism  
   explanation: **Polymorphism** ("many forms") lets the same operation behave differently depending on the object it is called on. For example, `shape.draw()` draws a circle for a Circle object and a square for a Square object.

   Inheritance is about reusing a parent class's members. Overriding is one *technique* used to achieve runtime polymorphism, but the general feature is called polymorphism.

15. **The operator that cannot be overloaded in C++ is** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) ++  
   (b) ()  
   (c) ~  
   (d) ::

   answer: d — ::  
   explanation: In C++, the scope resolution operator **`::`** cannot be overloaded (nor can `.`, `.*`, `?:` and `sizeof`). The operators `++`, `()` (function call) and `~` (bitwise NOT) can all be overloaded.

16. **Which of the following operator functions cannot be global, i.e., must be a member function?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) Conversion operator  
   (b) new  
   (c) delete  
   (d) all of these

   answer: a — Conversion operator  
   explanation: In C++, a **conversion operator** (such as `operator int()`) must be a non-static member function of the class. `new` and `delete` can be overloaded either as class members or as global functions, so they do not have to be members.

17. **What is the process of defining two or more methods within the same class that have the same name but different parameter declarations?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) Method overriding  
   (b) Method overloading  
   (c) Method hiding  
   (d) Method duplicating

   answer: b — Method overloading  
   explanation: Same method name with a different parameter list in the same class is **method overloading** (compile-time polymorphism). Example:

   ```java
   int add(int a, int b)
   int add(int a, int b, int c)
   ```

   Overriding is different: a subclass redefines a parent method with the same signature.

18. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) Dynamic  
   (b) const  
   (c) Both a and b  
   (d) None of the mentioned

   answer: b — const  
   explanation: When overloading arithmetic operators for a vector class, operands should be passed by **const reference** (for example `Vector operator+(const Vector& v) const`). The reference avoids copying the whole vector, and `const` guarantees the operands are not changed, which gives correct results.

19. **If the same message is passed to objects of several different classes and all of those can respond in a different way, what is this feature called?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) Inheritance  
   (b) Overloading  
   (c) Polymorphism  
   (d) Overriding

   answer: c — Polymorphism  
   explanation: This is **polymorphism** ("many forms"): different objects respond to the same message in their own way. Overriding is one technique used to achieve it, and inheritance only lets a class reuse another class's members.

20. **Which of the following operators can be overloaded?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) ++  
   (b) ::  
   (c) ~  
   (d) ()

   answer: a — ++  
   explanation: In C++ the increment operator `++` can be overloaded (both prefix and postfix forms). The scope resolution operator `::` can **never** be overloaded.

   **Operators that can be overloaded include:**

   ```
   +   -   *   /   %   ^   &   |   ~   !   =   <   >
   +=  -=  *=  /=  %=  ^=  &=  |=  <<  >>  <<= >>=
   ==  !=  <=  >=  &&  ||  ++  --  ,   ->* ->  ()  []
   new  new[]  delete  delete[]
   ```

   **Operators that cannot be overloaded:** `::`, `.`, `.*`, `?:`, `sizeof`, `typeid`.

## Constructors & Destructors (14)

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

7. **Which of the following is true regarding a constructor in Object Oriented Programming?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) May consist of a return type  
   (b) Does not consist of any return type  
   (c) has some return type  
   (d) None of the above

   answer: b — Does not consist of any return type  
   explanation: A constructor has the same name as the class and **no return type**, not even `void`. Its only job is to initialise a new object, and it is called automatically when the object is created.

8. **Which information is not correct for any constructor of a Java class?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954]*  
   (a) Constructor is not inherited  
   (b) Constructor has no return type  
   (c) Constructor can be final  
   (d) Constructor can be overloaded

   answer: c — Constructor can be final  
   explanation: **Points to remember about Java constructors:**

   - A constructor has no return type (not even `void`).
   - The name of the constructor is the same as the name of the class.
   - A constructor is not inherited, but it can be overloaded.
   - A constructor **cannot** be `abstract`, `final`, `static` or `synchronized`.
   - You can use the access specifiers `public`, `protected` and `private` with constructors.

   So "Constructor can be final" is the wrong statement. Writing `final` before a constructor gives a compile error, because a constructor is never inherited and so can never be overridden anyway.

9. **Which statement is not correct for any constructor of a Java class?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   (a) Constructor is not inherited  
   (b) Constructor has no return type  
   (c) Constructor can be final  
   (d) Constructor can be overloaded

   answer: c — Constructor can be final  
   explanation: A constructor cannot be declared `final` in Java (nor `static` or `abstract`). `final` stops a method from being overridden, but constructors are never inherited or overridden, so the keyword has no meaning and the compiler rejects it.

   The other statements are true: constructors are not inherited, have no return type, and can be overloaded.

10. **Which of the following is the destructor of class Vehicle?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) *Vehicle()  
   (b) ~Vehicle()  
   (c) ~Vehicle(int value)  
   (d) *Vehicle(int value)

   answer: b — ~Vehicle()  
   explanation: A destructor has the same name as the class, starts with a tilde `~`, takes **no parameters** and has no return type. So `~Vehicle()` is correct. `~Vehicle(int value)` is wrong because a destructor cannot take arguments, and `*` is not used to name a destructor.

11. **Which operator is used to declare the destructor in C++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) #  
   (b) ~  
   (c) @  
   (d) $

   answer: b — ~  
   explanation: A C++ destructor has the same name as the class with a **tilde (`~`)** in front, for example `~Box();`. It runs automatically when the object is destroyed.

12. **An object being passed to a copy constructor** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) Must be passed by reference  
   (b) Must be passed by value  
   (c) Must be passed with integer type  
   (d) Must not be mentioned in parameter list

   answer: a — Must be passed by reference  
   explanation: A copy constructor takes its argument by reference, e.g. `ClassName(const ClassName &obj)`. If it were passed by value, making that copy would call the copy constructor again, which would call it again, and so on forever (infinite recursion).

13. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) Yes, if return types are different, signature becomes different  
   (b) Yes, because return types can differentiate two functions  
   (c) No, return type can't differentiate two functions  
   (d) No, constructors doesn't have any return type

   answer: d — No, constructors doesn't have any return type  
   explanation: Constructors do not have any return type at all. Since a constructor cannot have a return type, overloading based on return type is impossible; overloaded constructors can differ only in their parameter lists.

14. **Which of the following is the destructor for the class `Vehicle`?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) *Vehicle()  
   (b) *Vehicle(int value)  
   (c) ~Vehicle()  
   (d) ~Vehicle(int value)

   answer: c — ~Vehicle()  
   explanation: In C++ a destructor has the same name as the class with a tilde in front, `~ClassName()`. It is called automatically when the object is destroyed, and it cannot take any parameters, so `~Vehicle(int value)` is invalid.

## OOP Concepts & Principles (12)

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

4. **What type of variable should be used to store data that is important throughout an object's lifespan?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) A reference variable  
   (b) A method variable  
   (c) An instance variable  
   (d) A parameter variable

   answer: c — An instance variable  
   explanation: An **instance variable** belongs to an object and lives as long as the object lives, so it holds the object's state. Method (local) variables and parameter variables exist only while their method runs, and a reference variable is just a variable that points to an object.

5. **A collection of objects that share a common structure and a common behavior is known as —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

   answer: d — Class  
   explanation: A **class** defines the structure (variables/attributes) and behavior (methods) shared by a group of objects. Each object is an instance of the class. For example, a `Car` class can define attributes like seats and brakes, and every car object created from it has them.

6. **What are inbuilt classes?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Inbuilt (built-in) classes are predefined classes that are already provided by a programming language or its standard library**, so the programmer can use them without writing them. Examples in Java are `String`, `Math`, `Scanner` and `ArrayList`.

7. **What is the syntax for calling a static method of a class?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: `ClassName.methodName()`**

   A static method belongs to the class, not to an object, so it is called with the class name followed by a dot and the method name, for example `Math.max(3, 5)` in Java. In C++ the scope operator is used instead: `ClassName::methodName()`.

8. **Which of the following is not a property of the Object Oriented Programming concept?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Encapsulation  
   (b) Inheritance  
   (c) Exception  
   (d) Abstraction

   answer: c — Exception  
   explanation: The main OOP properties are encapsulation, inheritance, polymorphism and abstraction. An **exception** is a run-time error-handling mechanism; it is used in OOP languages but is not one of the OOP principles.

9. **Which of the following provides a programmer with the facility of using an object of a class inside other classes?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) Inheritance  
   (b) Abstraction  
   (c) Encapsulation  
   (d) Composition

   answer: d — Composition  
   explanation: **Composition** means a class holds objects of other classes as its member (instance) variables, modelling a **has-a** relationship, e.g. a `Car` has an `Engine`. Inheritance models an **is-a** relationship, and abstraction and encapsulation are about hiding details.

10. **Which of the following is a valid declaration of an object of class Box?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) Box obj = new Box();  
   (b) Box obj = newBox;  
   (c) obj = new Box();  
   (d) new Box obj;

   answer: a — Box obj = new Box();  
   explanation: In Java an object is created as `ClassName objectName = new ClassName();`, so `Box obj = new Box();` is valid. Option (b) misses the space and the brackets, (c) does not declare the type of `obj`, and (d) has the wrong order.

11. **Which is not a feature of object-oriented programming?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   (a) Inheritance  
   (b) Recursion  
   (c) Encapsulation  
   (d) Abstraction

   answer: b — Recursion  
   explanation: The main OOP features are encapsulation, abstraction, inheritance and polymorphism. **Recursion** (a function calling itself) is a general programming technique found in procedural languages too, so it is not an OOP feature.

12. **Which one of the following is the core property of Object Oriented Programming?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   (a) Encapsulation, Object  
   (b) Encapsulation, inheritance  
   (c) Polymorphism, overloading  
   (d) Encapsulation, polymorphism, and inheritance

   answer: d — Encapsulation, polymorphism, and inheritance  
   explanation: The core pillars of OOP are **encapsulation, inheritance and polymorphism** (often with abstraction as a fourth). Options a, b and c list only part of these, and overloading is just one form of polymorphism.

## Encapsulation & Access Modifiers (7)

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

5. **Which of the following does NOT achieve encapsulation?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) Using private access specifier  
   (b) Using classes in object-oriented programming  
   (c) Using getter and setter methods  
   (d) Using global variables

   answer: d — Using global variables  
   explanation: Options (a), (b) and (c) are the usual ways to achieve encapsulation:

   - Classes bundle data and methods into one unit.
   - Private access specifiers stop outside code from touching the data fields directly.
   - Getter and setter methods give controlled public access to that hidden data.

   **Global variables** can be read and changed from anywhere in the program. They bypass data hiding and let any function change the value without checks, which directly **violates encapsulation**.

6. **Which variable violates the principle of encapsulation?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Global variable**

   Encapsulation means keeping data hidden inside a class and allowing access only through its methods. A global variable can be read and changed by any part of the program, so it breaks this data hiding.

7. **In Object Oriented Programming a property can be accessed from---** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   (a) anywhere in the project  
   (b) only from its own class  
   (c) parent class  
   (d) child class

   answer: c — parent class  
   explanation: A property can always be used inside its own class, and through inheritance a class can also use the public/protected properties that come from its **parent class**. "Anywhere in the project" is true only for public properties, and "only from its own class" is true only for private ones, so neither is true in general.

## Abstract Classes (5)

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

3. **Which of the following statements is correct regarding abstract classes?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
   (a) An abstract class cannot be extended  
   (b) A subclass of a non-abstract superclass cannot be abstract  
   (c) A subclass can override a concrete method in the superclass to declare it abstract.  
   (d) An abstract class cannot be used as a data type

   answer: c — A subclass can override a concrete method in the superclass to declare it abstract.  
   explanation: In Java, a subclass may override a concrete (implemented) method of its superclass and declare it `abstract`; the subclass must then itself be abstract. So (c) is correct.

   - (a) is wrong: abstract classes exist to be extended.
   - (b) is wrong: every abstract class ultimately extends the concrete class `Object`, so a subclass of a non-abstract class can be abstract.
   - (d) is wrong: you cannot create an object of an abstract class, but you can use it as a reference (data) type, e.g. `Shape s = new Circle();`.

   **Some points about abstract classes**

   - An abstract class cannot be **instantiated**, which means you cannot create an **object** of it.
   - A class derived from an abstract class must implement all the abstract methods of its parent; otherwise it must also be marked `abstract`.
   - Abstract classes can have constructors.
   - A class can be made abstract even without any abstract method.

4. **Interfaces in Java are meant to be** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   (a) Extended  
   (b) Implemented  
   (c) Overridden  
   (d) Used by creating object

   answer: b — Implemented  
   explanation: An interface is a contract, and a class uses it with the `implements` keyword. A class can extend only one class but can implement several interfaces. An interface can also extend another interface, and you cannot create an object of an interface directly.

   ```
   +-------+     +-----------+     +-----------+

   | class |     | interface |     | interface |
   +-------+     +-----------+     +-----------+
       ^               ^                 ^

       | extends       : implements      | extends
   +-------+     +-----------+     +-----------+

   | class |     |   class   |     | interface |
   +-------+     +-----------+     +-----------+
   ```

5. **How many instances of an abstract class can be created?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) 3

   answer: c — 0  
   explanation: An abstract class is incomplete (it may have abstract methods with no body), so it **cannot be instantiated** at all: zero instances. You can only create objects of its concrete subclasses, though you may use a reference of the abstract type.

## Exception Handling (3)

1. **The statement that allows you to define a block of code to be tested for errors (exceptions) while it is being executed is called ____** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **try** (the `try` block of a `try-catch` statement). Code that may throw an exception is placed inside `try`; if an exception occurs, control jumps to the matching `catch` block, which handles it.

2. **Which alternative can replace the throw statement in C++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) for  
   (b) break  
   (c) return  
   (d) exit

   answer: c — return  
   explanation: Both `throw` and `return` leave the current function and pass a value back to the caller (`throw` sends it to a handler, `return` sends it to the caller). So **return** can be used instead of `throw`, for example by returning an error code. `for` and `break` do not leave a function, and `exit` ends the whole program.

3. **Why do we need to handle exceptions?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) To prevent abnormal termination of program  
   (b) To encourage exception prone program  
   (c) To avoid syntax errors  
   (d) To save memory

   answer: a — To prevent abnormal termination of program  
   explanation: Exception handling lets a program catch a run-time error (like division by zero or a missing file) and respond to it, instead of crashing. Syntax errors are found by the compiler, not by exception handling, and it has nothing to do with saving memory.
