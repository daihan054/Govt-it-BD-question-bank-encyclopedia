<!-- TOC START -->
**Table of Contents** — 7 subtopics · 165 questions

- [Java Programming (68)](#java-programming-68)
- [Polymorphism & Overloading (28)](#polymorphism--overloading-28)
  - [Polymorphism & Overloading (16)](#polymorphism--overloading-16)
  - [Abstract Classes (3)](#abstract-classes-3)
  - [Destructors (2)](#destructors-2)
- [OOP Concepts & Principles (23)](#oop-concepts--principles-23)
- [Inheritance (16)](#inheritance-16)
- [Encapsulation & Access Modifiers (12)](#encapsulation--access-modifiers-12)
- [Constructors & Destructors (10)](#constructors--destructors-10)
- [Exception Handling (8)](#exception-handling-8)

<!-- TOC END -->

---

## Java Programming (68)

1. **Which keyword is used to include classes from another package?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) include  
   (b) import  
   (c) using  
   (d) package

   answer: b — import  
   explanation: a include → C/C++-এ header file include করতে ব্যবহৃত হয়; Java-তে নয়। (b) import → অন্য package-এর class/interface ব্যবহার করার জন্য আনা হয়। (c) using → C#-এ namespace বা C++-এ namespace ব্যবহারে দেখা যায়; Java-তে নয়। (d) package → কোনো class কোন package-এর অন্তর্ভুক্ত তা declare করে।

2. **Which Java keyword is used to allocate memory and create a new object?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) class  
   (b) new  
   (c) delete  
   (d) malloc

   answer: b — new  
   explanation: a class → একটি class declare/define করতে ব্যবহৃত হয়। (b) new → নতুন object তৈরি করে এবং memory allocate করে। (c) delete → Java-তে object delete করার জন্য delete keyword নেই। (d) malloc → C/C++-এ dynamic memory allocation-এর জন্য ব্যবহৃত হয়; Java-তে নয়।

3. **Which command is used for a single-line comment in Java?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) / Comment \\\*/  
   (b) // Comment  
   (c) \<!- Comment -->  
   (d) # Comment

   answer: b — // Comment  
   explanation: In Java, a single-line comment starts with double slash (//). The compiler ignores all text after // on that line. ## 49ᵗʰ Special BCS-2025 — Computer Science (971) — Total Marks: 100 (Only IT)

4. **The following method, which is intended to find the maximum element of the parameter array, is incorrect.** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 907]*
   ```java
   public int max (int[] a) {
   int max = 0;
   for (int i=0; i<a.length;i++) {
   if(a[i]>max) {
   max = a[i];
   } }
   return max;
   }
   ```
   (a) It fails whenever the array a contains a 0.  
   (b) It fails whenever the array a contains a negative number.  
   (c) It fails whenever the array a contains only negative numbers.  
   (d) It fails whenever the first element of the array a is the largest.

   answer: c — It fails whenever the array a contains only negative numbers  
   explanation: max starts at 0, so if every element is below zero none beats it and the method wrongly returns 0.

5. **Read the following statement in a Java program that compiles and executes-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 909]*  
   **submarine.dive (depth); What can you say for sure?**  
   (a) depth must be an int  
   (b) dive must be the name of an instance field  
   (c) dive must be a method  
   (d) submarine must be the name of a class

   answer: c — dive must be a method  
   explanation: The parentheses after dive make it a method call; submarine could be a variable or a class, and depth could be any type the method accepts.

6. **What type of variable should be used to store data that is important throughout an object's lifespan?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) A reference variable  
   (b) A method variable  
   (c) An instance variable  
   (d) A parameter variable

   answer: c — An instance variable  
   explanation: An instance variable is created with the object and lives as long as the object does.

7. **A collection of objects that use common structure and a common behavior is knownas-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

   answer: d — Class  
   explanation: A class is the blueprint defining the attributes and behaviour shared by all its objects.

8. **Which of the following statements about abstract classes and interfaces in Java is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) An abstract class can implement multiple interfaces.  
   b) An interface can have concrete methods (methods with a body).  
   c) An abstract class cannot have any method implementations.  
   d) A class can extend multiple abstract classes.

   answer: a — An abstract class can implement multiple interfaces  
   explanation: Java allows only single class inheritance, but a class — abstract or not — may implement any number of interfaces; interfaces can also hold default methods.

9. **Which of the following correctly describes the meaning of "Class", "&&", and "&" in Java?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Class is a keyword to define a new class; && is a bitwise AND operator; & is a logical AND operator.  
   b) Class is used to create objects; && is a bitwise OR operator; & is a logical OR operator.  
   c) Class is used to create objects; && is a logical OR operator; & is a bitwise OR operator.  
   d) Class is a keyword to define a new class; && is a logical AND operator; & is a bitwise AND operator.

   answer: d — Class is a keyword to define a new class; && is a logical AND operator; & is a bitwise AND operator  
   explanation: && works on booleans and short-circuits, while & works bit by bit on integers (and as a non-short-circuit boolean AND).

10. **What is Java's machine code?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Java source code is directly executed by the CPU.  
   b) Java source code is compiled into platform-specific machine code by the Java compiler.  
   c) Java source code is compiled into assembly code, which is then executed by the CPU.  
   d) Java source code is compiled into bytecode, which is interpreted or compiled to native machine code by the Java Virtual Machine (JVM).

   answer: d — Java source code is compiled into bytecode, which is interpreted or compiled to native machine code by the Java Virtual Machine (JVM)  
   explanation: javac produces platform-independent .class bytecode, and the JVM runs it, JIT-compiling hot paths to native code.

11. **What is the output of this Java program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 154 (ET: DU)]*
   ```java
   class Test{
   int i=1;
   }
   public class main{
   public static void main(String args[]) {
   Test t;
   System.out.println(t.i);
   }
   }
   ```
   a) The program will cause an runtime exception because the variable 'i' was not initialized  
   b) The program will cause an compile error because the object 't' was not initialized  
   c) 0  
   d) A garbage value

   answer: b — The program will cause an compile error because the object 't' was not initialized  
   explanation: Java refuses to compile a read of a local variable that has not been definitely assigned.

12. **Interfaces in Java are meant to be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   a) Extended  
   b) Implemented  
   c) Overridden  
   d) Used by creating object

   answer: b — Implemented  
   explanation: A class implements an interface and supplies bodies for its abstract methods; interfaces extend other interfaces.

13. **What are the inbuit classes?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*  
   **Ans:** Predefined Method

   answer: Predefined (built-in) classes  
   explanation: Java ships with library classes such as String, Math, Scanner and ArrayList that can be used without writing them.

14. **What is syntax for call static method in class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** class name, Method name

   answer: ClassName.methodName()  
   explanation: A static method belongs to the class, so it is called through the class name without creating an object.

15. **What does runFinalize() do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** The runFinalization() method is a part of the Runtime class, and its purpose is to trigger the execution of the finalization methods of any objects that are awaiting finalization. Its sentence structure is as follows: public void runFinalization()

   answer: runFinalization() requests that the JVM run the pending finalize() methods of objects awaiting finalization  
   explanation: It is a method of the Runtime class (public void runFinalization()); finalization is deprecated in modern Java in favour of try-with-resources and Cleaner.

16. **What is the result of compiling and running the following code?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
   ```java
   public class Test{
   public static void main(String[] args) {
   int[] a = new int[0];
   System.out.print(a.length);
   }
   }
   ```
   (a) 0  
   (b) Compilation error, arrays cannot be initialized to zero size  
   (c) None of the above  
   (d) Compilation error, it is length () not length

   answer: a — 0  
   explanation: A zero-length array is legal in Java, and length is a field, so it prints 0.

17. **The number of values a function can return at a time?** *[NPCBL (Software) 2023 nipu bhai mcq 297], [nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) more than 2

   answer: a — 1
   explanation: A C function can return only one value at a time.

18. **Find the correct output: System.out.print('D' + 'E'+ 'F');** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) 137  
   b) DEF  
   c) 207  
   d) DEF

   answer: c — 207  
   explanation: The chars promote to int, so 'D'+'E'+'F' = 68+69+70 = 207 and print shows the number.

19. **Find the output of the following code:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*
   ```java
   int a=15, b=15;
   if((a-100) == (b-a)) System.out.print(b+a) ;
   else System.out.print(b-a) ;
   ```
   a) 100  
   b) 200  
   c) 0  
   d) 3

   answer: c — 0  
   explanation: a-100 is -85 and b-a is 0, so the condition is false and the else branch prints b-a = 0.

20. **Java Virtual Machine is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) Acts as a full-fledged hypervisor  
   (b) Converts bytecodes to Operating System dependent code  
   (c) Is known as the Compiler of Java programming language  
   (d) Manages system memory and provides a portable execution environment for Java-bases applications

   answer: d — Manages system memory and provides a portable execution environment for Java-bases applications  
   explanation: The JVM loads and verifies bytecode, manages the heap and garbage collection, and gives the same runtime on every platform.

21. **What is the output of this Java program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*
   ```java
   class Test {
   int i;
   }
   class Main {
   public static void main(String args[]) {
   Test t;
   System.out.println(t.i);
   }
   }
   ```
   a. 0  
   b. A garbage value  
   c. compiler error  
   d. runtime error

   answer: c — compiler error  
   explanation: The local variable t is never assigned, and Java will not compile a use of an unassigned local variable.

22. **Which of the following is not a method of the Thread class?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [nipu bhai mcq clouditorg exam], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   a. sleep (long msec)  
   b. stop()  
   c. go()  
   d. yield()

   answer: c — go()  
   explanation: Thread provides sleep(), stop(), yield(), start(), run() and join() — there is no go().

23. **What will be the output of the following Java program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*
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

24. **Converting a primitive type data into its corresponding wrapper class object instance is called-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943]*  
   a. Boxing  
   b. Wrapping  
   c. Instantiation  
   d. Auto boxing

   answer: a — Boxing  
   explanation: Boxing wraps a primitive in its wrapper object; when the compiler inserts it for you it is called autoboxing.

25. **Which of the following statements is correct regarding abstract classes?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
   a. An abstract class cannot be extended  
   b. A subclass of a non-abstract superclass cannot be abstract  
   c. A subclass can override a concreate method in a superclass to declare it abstract  
   d. An abstract class cannot be used as a data type

   answer: c — A subclass can override a concreate method in a superclass to declare it abstract  
   explanation: A subclass may redeclare an inherited concrete method as abstract, which then forces its own subclasses to implement it.

26. **What is the output of this Java program?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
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
   a) The program will cause an compile error because the object “t” was not initialized  
   b) The program will cause an runtime exception because the variable “i” was not initialized  
   c) A garbage value  
   d) 0

   answer: d — 0  
   explanation: The object is created, and instance fields get default values, so the int i is 0.

27. **Which of the following statements is/are true about Inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   i) Private methods are final  
   ii) Protected methods are final  
   iii) Private methods cannot be overridden  
   iv) Protected members of a class are accessible by inherited classes of another package  
   a) i, iii and iv  
   b) i and iii only  
   c) ii, iii and iv  
   d) ii and iv only

   answer: a — i, iii and iv  
   explanation: Private methods are implicitly final and invisible to subclasses so cannot be overridden, and protected members are reachable from a subclass even in another package; protected methods are not final.

28. **Which of the following statements is not true for Java Language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   a) The number 1 can be used instead of the keyword ‘true’  
   b) Trying to store a fraction value in an ‘int’ datatype causes compile error  
   c) Static members of a class can be accessed without creating objects of that class  
   d) If not specified otherwise, the initial value of an integer variable is 0

   answer: a — The number 1 can be used instead of the keyword 'true'  
   explanation: Java has a strict boolean type, so an int cannot stand in for true as it can in C.

29. **Which information is not correct for any constructor of a java class?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   a) Constructor is not inherited  
   b) Constructor has no return type  
   c) Constructor can be final  
   d) Constructor can be overloaded

   answer: c — Constructor can be final  
   explanation: A constructor is never inherited, so final is meaningless and not allowed on it; constructors do have no return type and can be overloaded.

30. **Which of the followings can be used in a Java Server Page (JSP) page?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   a) HTML  
   b) AJAX  
   c) JSTL  
   d) All of the above

   answer: d — All of the above  
   explanation: A JSP page mixes HTML markup with JSTL tags, and the delivered page can carry AJAX scripts.

31. **Find the output of following Java code line: System.out.println (math.floor (-7.4)** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) -7  
   B) -7.4  
   C) -8  
   D) -7.2

   answer: C — -8  
   explanation: Math.floor rounds down towards negative infinity, so -7.4 becomes -8.0.

32. **In Java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) class  
   B) scanf  
   C) print  
   D) None of these

   answer: D — None of these  
   explanation: Objects are created with the new operator, which is not among the listed options.

33. **Which of the following is a valid declaration to create an object of class Box?** *[Combined Bank Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

   answer: a — Box obj = new Box();

34. **Which of the following format is a correct format for declaration of function?** *[Combined Bank Assistant Programmer 2019 nipu bhai mcq 298], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 316]*  
   (a) return-type function-name(argument type);  
   (b) return-type function-name(argument type){}  
   (c) return-type (argument type) function-name;  
   (d) return-type {} function-name

   answer: a — return-type function-name(argument type);

35. **In Java, which operator is used to create an object** *[Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 311], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 314]*  
   (a) class  
   (b) scanf  
   (c) print  
   (d) None of these

   answer: d — None of these

36. **Which of the following is not an operator in Java?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   A) instanceof  
   B) sizeof  
   C) new  
   D) All of this

   answer: B — sizeof  
   explanation: Java has no sizeof operator; instanceof and new are both genuine Java operators.

37. **Find the output of following Java code line:** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   ```java
   System.out.println(math.floor(-7.4)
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

38. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) Package defines a namespace in which classes are stored  
   (b) A package can contain other packages within  
   (c) Java uses file system directories to store packages  
   (d) A package can be renamed without renaming the directory, in which the classes are stored

   answer: d — A package can be renamed without renaming the directory, in which the classes are stored  
   explanation: Java stores each package in a directory whose name matches the package name. So to rename a package, you must also rename its directory. Statements (a), (b) and (c) are correct, so (d) is the incorrect statement.

39. **Which keyword must be used to inherit class in java?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) extends  
   B) super  
   C) this  
   D) extend

   answer: A — extends  
   explanation: A class inherits from another with extends; implements is used for interfaces.

40. **A class that is inherited in java is called a ________.** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) sub class  
   B) super class  
   C) state class  
   D) implement class

   answer: B — super class  
   explanation: The class being inherited from is the superclass (parent); the one inheriting is the subclass.

41. **In java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) None of above

   answer: D — None of above  
   explanation: The new operator creates objects, and it is not listed.

42. **In java, which one will be used for comprising whether the two String object str1 and str2 are same?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) str1=str2  
   B) str1.equalsIgnoreCase(str2)  
   C) str1==str2  
   D) All of above

   answer: B — str1.equalsIgnoreCase(str2)  
   explanation: Content must be compared with a method, not ==, which only tests whether both refer to the same object; equals() is the case-sensitive form.

43. **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   A) Array  
   B) Stack  
   C) Queue  
   D) Tree

   answer: B — Stack  
   explanation: Each recursive call pushes an activation record with its parameters and return address onto the call stack.

44. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) Package defines a namespace in which classes are stored  
   B) A package can contain other packages within  
   C) A package can be renamed without renaming the directory, in which the classes are stored  
   D) Java uses file system directories to store packages

   answer: C — A package can be renamed without renaming the directory, in which the classes are stored  
   explanation: Java maps package names onto directory names, so renaming the package means renaming the folder too.

45. **Which component is used to compile, debug and execute in Java program?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) JVM  
   B) JDK  
   C) JIT  
   D) JRE

   answer: B — JDK  
   explanation: The JDK contains the compiler, debugger and other tools plus the JRE needed to run the program.

46. **int C=10; System.out.println(C--); gives a output of-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) 10  
   B) 11  
   C) 9  
   D) 8

   answer: A — 10  
   explanation: C-- is post-decrement, so the current value 10 is printed and C only then becomes 9.

47. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Dynamic  
   (b) const  
   (c) a and b  
   (d) none of the mentioned

   answer: b — const

48. **Multi Threaded programs are ----------------** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Lesser prone to deadlocks  
   (b) more porn to deadlocks  
   (c) not at all prone to deadlock  
   (d) always results in deadlocks

   answer: b — more porn to deadlocks

49. **Which of the following is a valid declaration titan object of class Box?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

   answer: a — Box obj = new Box();

50. **What is the value of d after this line of code has been executed?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025], [ICB Assistant Programmer 2017 nipu bhai mcq 1032]*
   ```java
   double d = Math.round(2.5 + Math.random());
   ```

   (a) 2  
   (b) 2.5  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: `Math.random()` returns a value from 0.0 up to (but not including) 1.0. So `2.5 + Math.random()` is at least 2.5 and less than 3.5. `Math.round()` rounds any value in that range to **3**, so `d` becomes 3 (stored as 3.0).

51. **In java, which operator is used to create an object?** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   A) class  
   B) scanf  
   C) print  
   D) None

   answer: D — None  
   explanation: Objects are created with new, which is not among the options.

52. **Which of the following produce an answer that is closest in value to a double, d, while not being greater than d?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 229 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) (int.Math.min(d))  
   B) (int.Math.max(d))  
   C) int.Math.abs(d))  
   D) (int).Math.floor(d))

   answer: D — (int).Math.floor(d))  
   explanation: Math.floor gives the largest whole value not greater than d, and casting to int keeps it as an integer.

53. **Which component is used to compile, Debug and execute java program?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) JVM  
   (b) JDK  
   (c) JIT  
   (d) JRE

   answer: b — JDK  
   explanation: The **JDK (Java Development Kit)** is the core Java toolset. It provides all the tools, executables and binaries needed to compile (`javac`), debug (`jdb`) and execute (`java`) a Java program. The JRE and JVM only run programs, and the JIT is just the part of the JVM that compiles bytecode to machine code at run time.

54. **What is the output of the following Java code?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*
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

55. **Which one of these interfaces is implemented by thread class?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) Set  
   B) Connections  
   C) Runnable  
   D) None of above

   answer: C — Runnable  
   explanation: Thread implements Runnable, which declares the single run() method.

56. **Which of the keywords can be used in a subclass to call the constructor of superclass?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 315], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   A) Extent  
   B) Extends  
   C) Super  
   D) This

   answer: C — Super  
   explanation: super(...) as the first statement of a constructor invokes the superclass constructor.

57. **Multiple inheritances in Java can be implemented using which of the following?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) Interfaces  
   B) Multithreading  
   C) Protected methods  
   D) Private methods

   answer: A — Interfaces  
   explanation: A class can implement several interfaces, which gives the effect of multiple inheritance without the diamond problem.

58. **Which of the following is a valid declaration of an object of class Box?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) Box obj = new Box();  
   B) Box obj = new Box;  
   C) obj = new Box();  
   D) new Box obj;

   answer: A — Box obj = new Box();  
   explanation: Declaring a reference and calling the constructor with new and parentheses is the correct form.

59. **Source code is a(an) ----------------** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) Program  
   (b) List of commands  
   (c) Source of variables  
   (d) Explanation of the algorithm

   answer: a — Program  
   explanation: Source code is the **program** written by a programmer in a programming language (like C or Java) in human-readable form. A compiler or interpreter then translates it into machine code.

60. **In Java, which operator is used to create an object ---** *[ICB Assistant Programmer 2017 nipu bhai mcq 295], [ICB Assistant Programmer 2017 nipu bhai mcq 298]*  
   (a) class  
   (b) new  
   (c) print  
   (d) None of the above

   answer: b — new  
   explanation: java creating a object like: Class_Name object_Name = new Class_Name() — class: Fruit ⇒ object: apple, banana, orange. So, a class is a template for objects, and an object is an instance of a class. A class in Java can contain: Fields, Methods, Constructors, Blocks, Nested class and interface.

61. **In Java, which one is used to check whether the two String objects str1 and str2 are the same?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) str1 == str2  
   (b) str1.equalsIgnoreCase(str2)  
   (c) str1 == str2  
   (d) All of the above

   answer: b — str1.equalsIgnoreCase(str2)  
   explanation: In Java, `==` on two objects only checks whether both variables point to the **same object in memory**; it does not compare the text inside them, so it is not a safe way to compare strings.

   `String.equalsIgnoreCase()` compares the **content** of the two strings and ignores upper/lower case. It returns `true` if every character matches and `false` otherwise. (`equals()` does the same but is case-sensitive.)

62. **A class that is inherited in java is called a ________.** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) Subclass  
   B) Super class  
   C) Static class  
   D) Implement class

   answer: B — Super class  
   explanation: The inherited (parent) class is called the superclass.

63. **In Java, which operator is used to create an object-** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Class  
   B) scanf  
   C) Print  
   D) none of them

   answer: D — none of them  
   explanation: The new operator creates objects in Java, and it is not listed.

64. **In Java, which operator is used to create an object?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) New

   answer: D — New  
   explanation: The new operator allocates the object and calls its constructor.

65. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) floor ()  
   (b) ceil()  
   (c) both  
   (d) None

   answer: b — ceil()

66. **Java source code is compiled into ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) Source Code  
   B) Byte Code  
   C) Object  
   D) .exe

   answer: B — Byte Code  
   explanation: javac produces platform-independent bytecode that the JVM executes.

67. **Which one of these lists contains only Java programming language keywords?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. class, if, void, long, int, continue  
   b. goto, instanceof, native, finally, default, throws  
   c. try, virtual, throw, final, volatile, transient  
   d. strictfp, constant, super, implements, do

   answer: a — class, if, void, long, int, continue  
   explanation: All six are Java keywords; option (c) has "virtual" and (d) has "constant", neither of which exists in Java.

68. **Which method must be defined by a class implementing java.lang.Runnable interface?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. void run()  
   b. public void run()  
   c. public void start()  
   d. void run(int priority)

   answer: b — public void run()  
   explanation: Runnable declares run() as public, and an implementing class may not reduce that visibility.

## Polymorphism & Overloading (28)

1. **Defining multiple methods within the same class containing identical names but different parameter structures is a validation of:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 303], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Method Overriding  
   (b) Dynamic Binding / Polymorphism  
   (c) Method Overloading  
   (d) Encapsulation Hiding

   answer: c — Method Overloading  
   explanation: a Method Overriding → Child class, parent class-এর একই method-কে নতুনভাবে define করে। (b) Dynamic Binding / Polymorphism → Runtime-এ কোন overridden method চলবে তা নির্ধারিত হয়। (c) Method Overloading → একই class-এ একই নামের method, কিন্তু different parameters রাখা হয়। (d) Encapsulation Hiding → Data/method-কে access restriction দিয়ে বাইরের সরাসরি access থেকে hide করে।

2. **A function having more than one distinct meaning is called --------- function.** *[BPSC Assistant Programmer 2022 nipu bhai mcq 309]*  
   (a) Parameter  
   (b) Prototype  
   (c) Overloaded  
   (d) Polymorphism

   answer: c — Overloaded

3. **What is the output of following code?** *[DESCO Assistant Engineer (CSE) 2019 nipu bhai mcq 304]*  
   ```java
   Public class Car{
   Void run()
   {
   System.out.println(“car is running”);
   }
   }
   Public class Audi extends Car{
   Void run()
   {
   System.out.println(“Audi is running”);
   }
   Public static void main(String[] args)
   {
   Car b=new Audi();
   b.run();
   }
   }
   ```

   answer: Audi is running

4. **Which functions overload the >> operator?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 314], [nipu bhai mcq clouditorg exam]*  
   (a) gt()  
   (b) more()  
   (c) ge()  
   (d) None of this

   answer: d — None of this  
   explanation: rshift() overloads the >> operator

5. **The operator that cannot be overloaded is ---** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) ++  
   (b) ()  
   (c) \~  
   (d) ::

   answer: d — ::
   explanation: The scope resolution operator (::) cannot be overloaded in C++.

6. **Which of the following operator functions cannot be global i.e must be a member function?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) Conversion operator  
   (b) new  
   (c) delete  
   (d) all of these

   answer: a — Conversion operator
   explanation: Operators like =, [], (), and ->, as well as conversion operators, must be implemented as member functions.

7. **Which one is a compile-time polymorphism?** *[49th Special BCS nipu bhai mcq 313], [49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) Virtual function  
   (b) Operator overloading  
   (c) Function overriding  
   (d) Dynamic binding

   answer: b — Operator overloading  
   explanation: Polymorphism in Object-Oriented Programming (OOP) means "one name, many forms." It allows functions or operators to behave differently depending on the context. There are two types of polymorphism: | Type | When it is resolved | Example | |---|---|---| | Compile-time polymorphism | During compilation | Function overloading, Operator overloading | | Run-time polymorphism | Duringprogram execution | Virtual functions, Function overriding, Dynamic binding | \*\*Compile-time Polymorphism\*\* It is determined by the compiler before the program runs. Examples: Function Overloading Operator Overloading \*\*Why other options are incorrect\*\* (a) Virtual function → Run-time polymorphism (b) Function overriding → Run-time polymorphism (c) Dynamic binding → Run-time polymorphism (d) These are resolved during program execution, not compilation.

### Polymorphism & Overloading (16)

1. **Which OOP concept allows the same interface or method call to exhibit different behavior depending on the actual object?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Encapsulation only  
   (b) Serialization  
   (c) Polymorphism  
   (d) Tokenization

   answer: c — Polymorphism  
   explanation: Polymorphism allows the same interface or method call to exhibit different behaviors depending on the actual object. It is a key concept in Object-Oriented Programming (OOP).

2. **In Java, which keyword prevents a method from being overridden?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) const  
   (b) final  
   (c) static  
   (d) synchronized

   answer: b — final  
   explanation: \*\*final method:\*\* cannot be overridden by a subclass.Attempting to override it causes a compile-time error. \*\*final method can be overloaded:\*\* A final method can be overloaded because overloading uses different parameters. \*\*final constructor:\*\* A constructor cannot be declared final. ▪ final variable → can't reassign ▪ final method → Can inherited but can't override ▪ final class → can't extend

3. **Which of the following operators should be preferred to overload as a global function rather than a member method?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) Postfix ++  
   (b) Comparison Operator  
   (c) Insertion Operator <<  
   (d) Prefix++

   answer: c — Insertion Operator <<  
   explanation: For cout << obj the left operand is the stream, not your class, so << must be a global (usually friend) function.

4. **A feature of Object oriented programming languages that allows a specific routine to use variables of different types at different times, is called OOP?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  
   **Ans:** Polymorphism

   answer: Polymorphism  
   explanation: Polymorphism lets the same operation behave differently depending on the type of object it acts on.

5. **Which of the following operators cannot be overloaded in C/C++ ?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*  
   (a) Bitwise right shift assignment  
   (b) Address of  
   (c) Indirection  
   (d) Structure reference

   answer: d — Structure reference  
   explanation: The dot member-access operator cannot be overloaded in C++; >>=, & and * all can.

6. **A function having more than one distinct meaning is called ______ function** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Parameter  
   (খ) Prototype  
   (গ) Overloaded  
   (ঘ) Polymorphism

   answer: গ — Overloaded  
   explanation: Function overloading gives one name several versions distinguished by their parameter lists.

7. **The feature in object-oriented programming that allows the same operation to be carried out differently, depending on the object, is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [nipu bhai mcq clouditorg exam], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
   a. Inheritance  
   b. Polymorphism  
   c. Over functioning  
   d. Overriding

   answer: b — Polymorphism  
   explanation: The same call resolves to a different implementation depending on the actual object type.

8. **The most common use of ________ in OOP occurs when a parent class reference is used to refer to a child class object.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*  
   a) Polymorphism  
   b) Inheritance  
   d) Encapsulation  
   d) Method overriding

   answer: a — Polymorphism  
   explanation: Holding a child object in a parent-type reference and having the overridden method run is runtime polymorphism.

9. **The operator that cannot be overloaded is ________.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) ++  
   B) ()  
   C) ~  
   D) ::

   answer: D — ::  
   explanation: The scope resolution operator ::, along with ., .* and ?:, cannot be overloaded.

10. **Which of the following operator functions cannot be global i.e. must be a member function?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) Conversion operator  
   B) new  
   C) delete  
   D) all of these

   answer: A — Conversion operator  
   explanation: A conversion operator converts the object it belongs to, so it must be a member; new and delete may be defined globally.

11. **What is the process of defining two or more methods within the same class that have same name but different parameters declaration?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 306], [Combined Bank Assistant Programmer 2019 nipu bhai mcq 309], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 316], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) Method overriding  
   B) Method overloading  
   C) Method hiding  
   D) Method duplicating

   answer: B — Method overloading  
   explanation: Same name with different parameter lists inside one class is overloading, resolved at compile time.

12. **Which functions overloads the ">>" operator?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017]*  
   A) gt()  
   B) more()  
   C) ge()  
   D) None of this

   answer: D — None of this  
   explanation: The extraction operator is overloaded by defining operator>>, not by any function called gt, more or ge.

13. **Which operator that can be overloaded is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) ++  
   B) ::  
   C) . (dot)  
   D) 0

   answer: A — ++  
   explanation: The increment operator can be overloaded; ::, . and .* cannot.

14. **If same message is passed to objects of several different classes and all of those can respond in a different way, what is this feature called?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   A) Inheritance  
   B) Overloading  
   C) Polymorphism  
   D) Overriding

   answer: C — Polymorphism  
   explanation: One message producing different behaviour in different classes is exactly polymorphism.

15. **Which of the following operators can be overloaded?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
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

16. **Overloaded functions are ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. Very long functions that can hardly run  
   b. One function containing another one or more functions inside it  
   c. Two or more functions with same name but different number of parameter or type  
   d. None of above

   answer: c — Two or more functions with same name but different number of parameter or type  
   explanation: The compiler picks the right version by matching the argument list.

### Abstract Classes (3)

1. **Which one describes a pure virtual function in C++ ?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) virtual void f() = 0;  
   (b) virtual void f();  
   (c) void f() = 0 ;  
   (d) pure virtual f();

   answer: a — virtual void f() = 0;  
   explanation: A pure virtual function in C + + is declared using the virtual keyword and ends with = 0 (e.g., virtual void myFunction() = 0;). a class containing at least one pure virtual function becomes an abstract class, so you cannot create its objects directly. It is used to define an interface or contract that derived classes must implement, enabling runtime polymorphism.

2. **How many instances of an abstract can be created?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) 0  
   B) 1  
   C) 2  
   D) 13

   answer: A — 0  
   explanation: An abstract class has at least one method with no implementation, so it can never be instantiated directly.

3. **How many instances of an abstract class can be created?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) 3

   answer: c — 0  
   explanation: An abstract class is incomplete (it may have abstract methods with no body), so it **cannot be instantiated** at all: zero instances. You can only create objects of its concrete subclasses, though you may use a reference of the abstract type.

### Destructors (2)

1. **Which of the following is the destructor of class Vehicle?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   A) *Vehicle()  
   B) ~Vehicle ()  
   C) ~Vehicle (int value)  
   D) *Vehicle (int value)

   answer: B — ~Vehicle ()  
   explanation: A destructor has the class name preceded by ~, takes no parameters and returns nothing.

2. **Which of the following is the destructor for class “vehicle”?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) *vehicle()  
   B) *vehicle (int value)  
   C) ~vehicle()  
   D) ~vehicle (int value)

   answer: C — ~vehicle()  
   explanation: The destructor is named ~ClassName, takes no arguments and cannot be overloaded.

## OOP Concepts & Principles (23)

1. **"A class should have only one reason to change" describes:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Single Responsibility Principle  
   (b) Open/Closed Principle  
   (c) Liskov Substitution Principle  
   (d) Interface Segregation Principle

   answer: a — Single Responsibility Principle  
   explanation: “One reason to change” is the Single Responsibility Principle: a class should do one job only, so a change in one requirement touches one class. Open/Closed is about extending without modifying, Liskov about substituting subclasses, and Interface Segregation about keeping interfaces small.

2. **Each time a new discount type is added, developers edit an existing if-else chain in Pricing Service. Which principle is mainly violated?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Liskov Substitution  
   (b) Interface Segregation  
   (c) DRY  
   (d) Open/Closed

   answer: d — Open/Closed  
   explanation: Open/Closed Principle (OCP): Software should be open for extension but closed for modification. New features should be added without changing existing code. Liskov Substitution Principle (LSP): Child classes should be replaceable by their parent classes without breaking the program. Interface Segregation Principle (ISP): A class should not be forced to implement methods it does not need. Use smaller, specific interfaces. DRY (Don't Repeat Yourself): Avoid writing the same code or logic repeatedly. Use reusable methods or components.

3. **Which of the following is NOT an object-oriented programming principle?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Encapsulation  
   (b) Inheritance generally  
   (c) Polymorphism  
   (d) Compilation

   answer: d — Compilation  
   explanation: The four main OOP principles are: Encapsulation, Inheritance, Polymorphism, and Abstraction.

4. **An object is an instance of a:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Method  
   (b) Variable  
   (c) Class  
   (d) Package

   answer: c — Class  
   explanation: a Method → Class-এর ভিতরের function/behavior; object method-এর instance নয়। (b) Variable → Data/value store করে; object variable-এর instance নয়। (c) Class → Class হলো blueprint, আর object হলো সেই class-এর instance. (d) Package → Related classes, interfaces ইত্যাদি organize/group করে।

5. **Object-Oriented Programming (OOP) is based on:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Functions only  
   (b) Objects and Classes  
   (c) Variables only  
   (d) Database Tables

   answer: b — Objects and Classes  
   explanation: Object-oriented programming is built on objects and the classes that define them, together with the four pillars — encapsulation, inheritance, polymorphism and abstraction. Functions alone describe procedural programming.

6. **OOP stands for** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Object Oriented Programming  
   (b) Open office Protocol  
   (c) Object Operating Program  
   (d) Output Oriented Process

   answer: a — Object Oriented Programming  
   explanation: OOP = Object Oriented Programming. Four common features are: Encapsulation, Inheritance, Polymorphism and Abstraction.

7. **Which of the following is an appropriate definition of structured programming?** *[Senior Officer (IT) 2025 nipu bhai mcq 292], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) Breaking a program into modules that perform distinct functions.  
   (b) Writing all code as a single sequence without procedures.  
   (c) Implementing recursion exclusively instead of iteration.  
   (d) Using dynamic binding between data and functions.

   answer: a — Breaking a program into modules that perform distinct functions.  
   explanation: **Structured programming** means writing a program in a clear, organized way by dividing it into smaller parts (modules or functions) that each do one specific job, using only sequence, selection and iteration as control structures.

   Dynamic binding (d) is an object-oriented idea, not structured programming.

8. **The class in C + + contains:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) data only  
   (b) function only  
   (c) data and function both  
   (d) None of the above

   answer: c — data and function both  
   explanation: In Object-Oriented Programming, a class serves as a blueprint for objects. It binds together data members (variables holding the state) and member functions (methods defining the behaviors) into a single unit.

9. **What are inbuilt classes?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Inbuilt (built-in) classes are predefined classes that are already provided by a programming language or its standard library**, so the programmer can use them without writing them. Examples in Java are `String`, `Math`, `Scanner` and `ArrayList`.

10. **What is the syntax for calling a static method of a class?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: `ClassName.methodName()`**

   A static method belongs to the class, not to an object, so it is called with the class name followed by a dot and the method name, for example `Math.max(3, 5)` in Java. In C++ the scope operator is used instead: `ClassName::methodName()`.

11. **Which of the following is not property of the Object Oriented Programming Concept?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Encapsulation  
   b) Inheritance  
   c) Exception  
   d) Abstraction

   answer: c — Exception  
   explanation: The four OOP pillars are encapsulation, inheritance, polymorphism and abstraction; exception handling is a separate language feature.

12. **Which of the following modifiers cannot be applied to a method in C++?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Protected  
   (খ) Private  
   (গ) Public  
   (ঘ) Abstract

   answer: ঘ — Abstract  
   explanation: C++ has no abstract keyword — a class is made abstract by declaring a pure virtual function (= 0).

13. **Which is not the feature of JAVA OOP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) Multiple Inheritance  
   b) Multi-level inheritance  
   c) Compile time Polymorphism  
   d) Runtime Polymorphism

   answer: a — Multiple Inheritance  
   explanation: Java does not allow a class to extend more than one class; the same effect is obtained by implementing several interfaces.

14. **Object Oriented programming এর বৈশিষ্ট্য কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   A) Polymorphism  
   B) Friend function  
   C) Structure  
   D) Loop

   answer: A — Polymorphism  
   explanation: Polymorphism is one of the four OOP pillars; friend functions, structures and loops are not OOP-defining features.

15. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*  
   A) Inheritance  
   B) Abstraction  
   C) Polymorphism  
   D) Overloading

   answer: B — Abstraction  
   explanation: Encapsulation hides the internal data behind methods, so the user sees only what the object does, not how — which is abstraction.

16. **Which one is pure object-oriented language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) C++  
   B) C+  
   C) Java  
   D) None

   answer: C — Java  
   explanation: The exam key treats Java as pure object oriented because all code lives inside classes; strictly it is not, since it still has primitive types.

17. **Which one is pure object oriented language?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 295], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 311], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 314]*  
   (a) C++  
   (b) C+  
   (c) JAVA  
   (d) None

   answer: d — None  
   explanation: Smalltalk is pure object oriented language. SmallTalk was the first programming language developed which was purely object oriented. It was developed by Alan Kay. OOP concept came into picture in 1970's.

18. **Which of the following provides a programmer with the facility of using object of a class inside other classes?** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 314], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) Inheritance  
   B) Abstraction  
   C) Encapsulation  
   D) Composition

   answer: D — Composition  
   explanation: Composition means one class holds objects of another class as its members, a "has-a" relationship.

19. **Which is not feature of object-oriented programming?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) inheritance  
   B) recursion  
   C) encapsulation  
   D) abstraction

   answer: B — recursion  
   explanation: Recursion is a general programming technique, not an OOP principle.

20. **Which is not a feature of object-oriented programming?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) Inheritance  
   B) Encapsulation  
   C) Recursion  
   D) Abstraction

   answer: C — Recursion  
   explanation: Inheritance, encapsulation and abstraction are OOP features; recursion is not.

21. **Which is the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

   answer: a — Keywords

22. **Which one of the following is the core property of Object-Oriented Programming?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Encapsulation, inheritance  
   B) Encapsulation, Object  
   C) polymorphism, overloading  
   D) Encapsulation, polymorphism and inheritance

   answer: D — Encapsulation, polymorphism and inheritance  
   explanation: These, together with abstraction, are the core properties of object-oriented programming.

23. **In object Oriented Programming, a property can be accessed from ________** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Anywhere the project  
   B) Only from its own class  
   C) Parent class  
   D) Child class

   answer: B — Only from its own class  
   explanation: Properties are normally declared private, so only the class's own methods can reach them directly; getters and setters expose them safely. 

## Inheritance (16)

1. **Which OOP concept allows a subclass to provide its own implementation of a method inherited from a superclass?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) Encapsulation  
   (b) Method overriding  
   (c) Method overloading  
   (d) Data abstraction

   answer: b — Method overriding  
   explanation: Method Overriding is an OOP concept in which a subclass (child class) provides its own implementation of a method that is already defined in its superclass (parent class). \*\*Example:\*\* ```java class Animal { void sound() { System.out.println("Animal makes sound"); } } class Dog extends Animal { @Override void sound() { System.out.println("Dog barks"); } } ``` Here: - Animal is the superclass. - Dog is the subclass. - Both classes have a method named sound(). - The Dog class overrides the inherited sound() method. Overloading: Same method name but different parameters.

2. **Which type of members can't accessed in derived classes of a base class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Private members

   answer: Private members  
   explanation: Private members are visible only inside their own class; protected members are the ones a derived class can reach.

3. **Which type of members of a base class cannot be accessed in its derived classes?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Private members**

   Private members are visible only inside the class that declares them. A derived class inherits them but cannot access them directly. Public and protected members, in contrast, can be accessed in the derived class.

4. **Which language is not support OOP four Inheritance feature?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) Smaltalk  
   (b) Java  
   (c) C  
   (d) C++

   answer: c — C  
   explanation: C is procedural and has no classes, so it supports none of the OOP inheritance features; Smalltalk, Java and C++ all do.

5. **When a class serves as base class for many derived classes, the situation is called:** *[NPCBL (Software) 2023 nipu bhai mcq 297]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) hybrid inheritance  
   (d) multipath inheritance

   answer: b — hierarchical inheritance

6. **When a class serves as base class for many derived classes, the situation is called.** *[NPCBL 2023 nipu bhai mcq 304]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) Hybrid inheritance  
   (d) multipath inheritance

   answer: b — hierarchical inheritance

7. **When a class serves as base class for many derived classes, the situation is called-** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Polymorphism  
   b) hierarchical inheritance  
   c) Hybrid inheritance  
   d) Multipath inheritance

   answer: b — hierarchical inheritance  
   explanation: One base class with several classes derived from it is hierarchical inheritance.

8. **Which of the following is correct?** *[Combined 6 Bank Assistant Programmer 2021 nipu bhai mcq 304]*  
   (a) "X extends Y" is correct if and only if X is a class and Y is an interface.  
   (b) "X extends Y" is correct if and only if X is an interface and Y is a class.  
   (c) "X extends Y" is correct if X and Y are either both classes or both interface.  
   (d) "X extends Y" is correct for all combinations of X and Y being classes and/or interfaces

   answer: c — "X extends Y" is correct if X and Y are either both classes or both interface.

9. **Which of the following statements is/are true about inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*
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

10. **Which is not a feature of JAVA OOP?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 304], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   (a) Multiple inheritance  
   (b) Multi-Level inheritance  
   (c) Compile time Polymorphism  
   (d) Runtime Polymorphism

   answer: a — Multiple inheritance  
   explanation: Java does not support multiple inheritance of classes (a class cannot extend two classes), to avoid the diamond problem; it allows a similar effect only through interfaces. Multi-level inheritance, compile-time polymorphism (method overloading) and runtime polymorphism (method overriding) are all supported.

11. **What is default level of inheritance has to be specified in C++?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Public  
   (b) Private  
   (c) Protected  
   (d) Compile time error

   answer: b — Private  
   explanation: If no access specifier is given, C++ inherits privately from a class (structs default to public).

12. **A derived class inherits attributes from a __** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Super Class  
   (b) Sub Class  
   (c) Inner Class  
   (d) Upper Class

   answer: a — Super Class

13. **A derived class inherits attributes from a-** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) Super Class  
   B) Sub Class  
   C) Inner Class  
   D) Upper Class

   answer: A — Super Class  
   explanation: The derived (child) class inherits the members of its base or superclass.

14. **How to access the overridden method of base class from the derived class?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) Using arrow operator  
   B) Using dot operator  
   C) Using scope resolution operator  
   D) Can't be accessed once overridden

   answer: C — Using scope resolution operator  
   explanation: Base::method() names the version in the base class explicitly, bypassing the override.

15. **Which keyword must be used to inherit a class in Java?** *[ICB Assistant Programmer 2017 nipu bhai mcq 304], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) extends  
   (b) super  
   (c) This  
   (d) extent

   answer: a — extends  
   explanation: A Java class inherits another class with the keyword `extends`, e.g. `class C extends B { ... }`. `super` is used to refer to the parent class from inside the child, and `this` refers to the current object.

16. **A class that is inherited in java is called a** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Subclass  
   (b) Superclass  
   (c) Static class  
   (d) Implement class

   answer: b — Superclass

## Encapsulation & Access Modifiers (12)

1. **Wrapping data and its related functionality into a single entity is known as** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   (a) Abstraction  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Modularity

   answer: b — Encapsulation  
   explanation: Abstraction: Hides implementation details, not wrapping data and functions. Encapsulation : Combines data and methods into a single unit (class/object). Polymorphism: Allows objects to take many forms, not wrapping. Modularity: Divides program into separate modules, not about wrapping data.

2. **Which one corresponds to binding data and code together?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Encapsulation  
   (d) Inheritance

   answer: c — Encapsulation  
   explanation: \*\*Encapsulation\*\* is the Object-Oriented Programming (OOP) mechanism of wrapping data (variables) and code (methods) together as a single unit (like within a class) and protecting them from outside interference. \*\*Encapsulation\*\* → Data + Code together \*\*Polymorphism\*\* → One interface, many forms \*\*Abstraction\*\* → Hiding unnecessary details \*\*Inheritance\*\* → Acquiring properties of another class

3. **Which of the following does NOT achieve encapsulation?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) Using private access specifier  
   (b) Using classes in object-oriented programming  
   (c) Using getter and setter methods  
   (d) Using global variables

   answer: d — Using global variables  
   explanation: A global variable is reachable from anywhere, which is the opposite of keeping data private inside its class.

4. **Which variable violates the principle of encapsulation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Global variable

   answer: Global variable  
   explanation: A global variable exposes data to the whole program, breaking the data hiding that encapsulation is meant to provide.

5. **Which variable violates the principle of encapsulation?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Global variable**

   Encapsulation means keeping data hidden inside a class and allowing access only through its methods. A global variable can be read and changed by any part of the program, so it breaks this data hiding.

6. **Which of the following is a technique for hiding the internal implementation details of an object?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Encapsulation  
   b) Polymorphism  
   c) Inheritance  
   d) All of the above

   answer: a — Encapsulation  
   explanation: Encapsulation wraps data and methods together and exposes only a controlled interface, hiding the implementation.

7. **What is the characteristic of OOP programming that allows binding data and methods to work as a unit?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. Inheritance  
   b. Encapsulation  
   c. Polymorphism  
   d. Projection

   answer: b — Encapsulation  
   explanation: Encapsulation binds an object's data and the methods that operate on it into a single unit.

8. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*

   answer: Abstraction (data hiding)  
   explanation: By keeping fields private and exposing only methods, encapsulation lets the user work with what the object does without knowing how it does it.

9. **Encapsulation object oriented programming এর বৈশিষ্ট্য রক্ষা করে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Inheritance  
   (b) Abstraction  
   (c) Polymorphism  
   (d) Overloading

   answer: b — Abstraction

10. **In C++, the idea to hiding the details of how something is implemented is known as** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 311], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 314]*  
   A) inheritance  
   B) encapsulation  
   C) recursion  
   D) polymorphism

   answer: B — encapsulation  
   explanation: Encapsulation hides implementation details behind a public interface.

11. **In C++, the idea to hiding the details of how something is implemented is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) inheritance  
   B) polymorphism  
   C) recursion  
   D) encapsulation

   answer: D — encapsulation  
   explanation: Wrapping data and its methods together and hiding the internals is encapsulation.

12. **In OOP, -------is used to restrict access to certain details of an object** *[49th Special BCS nipu bhai mcq 306], [49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) inheritance  
   (b) Polymorphism  
   (c) abstraction  
   (d) Encapsulation

   answer: d — Encapsulation  
   explanation: Encapsulation is a core Object-Oriented Programming (OOP) principle that bundles data (attributes) and the methods (functions) that operate on that data into a single unit, known as a class. It restricts direct access to an object's internal state to prevent unauthorized modification, using access modifiers (private, protected, public) and getter/setter methods to ensure data integrity \*\*Inheritance:\*\* Enables a class to derive properties from another class. Polymorphism: Allows objects to take many forms. \*\*Abstraction:\*\* Hides implementation details but shows essential features. Encapsulation (Correct): Restricts access to object’s data using access modifiers.

## Constructors & Destructors (10)

1. **Which of the following is true regarding a constructor in Object Oriented Programming?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL (Software) 2023 nipu bhai mcq 297], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) May consist of a return type  
   b) Does not consist of any return type  
   c) has some return type  
   d) None of the above

   answer: b — Does not consist of any return type  
   explanation: A constructor has no return type at all, not even void, because its job is to initialise the object.

2. **A constructor is a special type of-** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Class  
   (b) Field  
   (c) Method  
   (d) Property

   answer: c — Method  
   explanation: A constructor is a special method that shares the class name and runs automatically when an object is created.

3. **Public class Test{} what is the prototype of the default constructor?** *[BREB 2019 nipu bhai mcq 297]*  
   (a) Test()  
   (b) Test(Void)  
   (c) public Test()  
   (d) Public Test(Void)

   answer: c — public Test()

4. **Which of the following is the destructor of class Vehicle?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam]*  
   (a) \*Vehicle0  
   (b) \~Vehicle()  
   (c) \~Vehicle(int value)  
   (d) \*Vehicle(int value)

   answer: b — \~Vehicle()  
   explanation: C++ destructor is a special member function that is executed automatically when an object is destroyed that has been created by the constructor. C++ destructors are used to de-allocate the memory that has been allocated for the object by the constructor. Can there be more than one destructor in a class? No, there can only one destructor in a class with classname preceded by ~, no parameters and no return type.

5. **Object being passed to a copy constructor------** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) Must be passed by reference  
   (b) Must be passed by value  
   (c) Must be passed with integer type  
   (d) Must not be mentioned in parameter list

   answer: a — Must be passed by reference  
   explanation: The mandatory to pass the object by reference. Otherwise the object will try to create another object to copy its value, its turn a constructor will be called and this will keep on calling itself. This will cause the compiler to give out of memory error.

6. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 295], [Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) Yes, if return types are different, signature becomes different  
   (b) Yes, because return types can differentiate two functions  
   (c) No, return type can't differentiate two functions  
   (d) No, constructors doesn't have any return type

   answer: d — No, constructors doesn't have any return type  
   explanation: Constructors do not have any return type at all. Since a constructor cannot have a return type, overloading based on return type is impossible; overloaded constructors can differ only in their parameter lists.

7. **Which part of a class is invoked when an object is initialized in java?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 316]*  
   A) constructor  
   B) fields  
   C) methods  
   D) class

   answer: A — constructor  
   explanation: new allocates the object and then calls the constructor to initialise its fields.

8. **Object being passed to a copy constructor-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Must be passed by reference  
   B) Must not be mentioned in parameter list  
   C) Must be passed with integer type  
   D) Must be passed by value

   answer: A — Must be passed by reference  
   explanation: Passing by value would itself call the copy constructor, causing infinite recursion, so the parameter must be a (const) reference.

9. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Yes, if return types are different, signature becomes different  
   B) Yes, because return types can differentiate two functions  
   C) No, return type can't differentiate two functions  
   D) No, constructors don't have any return type

   answer: D — No, constructors don't have any return type  
   explanation: Constructors are overloaded by differing parameter lists only, since they have no return type to differ in.

10. **Which operator is used to declare the destructor in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) #  
   B) ~  
   C) @  
   D) $

   answer: B — ~  
   explanation: A destructor is written as ~ClassName().

## Exception Handling (8)

1. **The statements that allows you to define a block of code to be tested for exceptions while it is being executed.** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  
   **Ans:** Try-catch

   answer: try-catch  
   explanation: The try block holds the code being watched and the catch block receives any exception it throws.

2. **The ________ block used to execute a given set of the statement whether the exception is thrown or not.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) try  
   b) tryif  
   c) finally  
   d) thrown

   answer: c — finally  
   explanation: The finally block always runs, whether or not an exception occurred, so it is used for cleanup such as closing files.

3. **Java uses a keyword ________ to preface a block of code that is likely to cause an error condition and ‘throw’ an exception.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) throw  
   b) catch  
   c) finally  
   d) try

   answer: d — try  
   explanation: Code that might fail is wrapped in try, and the matching catch handles the exception thrown from it.

4. **Which of the following method(s) not included in InputStream class?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) available()  
   b) reset()  
   c) flush()  
   d) close()

   answer: c — flush()  
   explanation: flush() belongs to OutputStream since it pushes buffered data out; available(), reset() and close() are InputStream methods.

5. **Why do you need to handle exceptions?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) To prevent abnormal termination of program  
   B) To encourage exception prone program  
   C) To avoid syntax errors  
   D) To save memory

   answer: A — To prevent abnormal termination of program  
   explanation: Catching an exception lets the program recover or fail gracefully rather than crashing.

6. **Which alternative can replace the throw statement in c++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) for  
   (b) break  
   (c) return  
   (d) exit

   answer: c — return

7. **Which alternative can replace the throw statement in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) for  
   B) break  
   C) return  
   D) exit

   answer: C — return  
   explanation: Instead of throwing, a function can return an error status to the caller and let it decide what to do.

8. **Why do we need to handle exceptions?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) To prevent abnormal termination of program  
   (b) To encourage exception prone program  
   (c) To avoid syntax errors  
   (d) To save memory

   answer: a — To prevent abnormal termination of program  
   explanation: Exception handling lets a program catch a run-time error (like division by zero or a missing file) and respond to it, instead of crashing. Syntax errors are found by the compiler, not by exception handling, and it has nothing to do with saving memory.
