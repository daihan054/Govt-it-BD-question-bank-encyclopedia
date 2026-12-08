<!-- TOC START -->
**Table of Contents** — 7 subtopics · 250 questions

- [Java Programming (83)](#java-programming-83)
  - [Previous Year Questions (63)](#previous-year-questions-63)
  - [Practice Questions (20)](#practice-questions-20)
- [OOP Concepts & Principles (45)](#oop-concepts--principles-45)
  - [Previous Year Questions (16)](#previous-year-questions-16)
  - [Practice Questions (29)](#practice-questions-29)
- [Polymorphism & Overloading (39)](#polymorphism--overloading-39)
  - [Previous Year Questions (7)](#previous-year-questions-7)
  - [Practice Questions (12)](#practice-questions-12)
  - [Polymorphism & Overloading (17)](#polymorphism--overloading-17)
    - [Previous Year Questions (13)](#previous-year-questions-13)
    - [Practice Questions (4)](#practice-questions-4)
  - [Destructors (2)](#destructors-2)
    - [Previous Year Questions (2)](#previous-year-questions-2)
  - [Abstract Classes (1)](#abstract-classes-1)
    - [Previous Year Questions (1)](#previous-year-questions-1)
- [Inheritance (26)](#inheritance-26)
  - [Previous Year Questions (13)](#previous-year-questions-13-1)
  - [Practice Questions (13)](#practice-questions-13)
- [Constructors & Destructors (25)](#constructors--destructors-25)
  - [Previous Year Questions (10)](#previous-year-questions-10)
  - [Practice Questions (15)](#practice-questions-15)
- [Encapsulation & Access Modifiers (17)](#encapsulation--access-modifiers-17)
  - [Previous Year Questions (9)](#previous-year-questions-9)
  - [Practice Questions (8)](#practice-questions-8)
- [Exception Handling (15)](#exception-handling-15)
  - [Previous Year Questions (8)](#previous-year-questions-8)
  - [Practice Questions (7)](#practice-questions-7)

<!-- TOC END -->

---

## Java Programming (83)

### Previous Year Questions (63)

1. **Which keyword is used to include classes from another package?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313]*  
   (a) include  
   (b) import  
   (c) using  
   (d) package

   answer: b — import

2. **Which Java keyword is used to allocate memory and create a new object?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313]*  
   (a) class  
   (b) new  
   (c) delete  
   (d) malloc

   answer: b — new

3. **What type of variable should be used to store data that is important throughout an object's lifespan?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*  
   (a) A reference variable  
   (b) A method variable  
   (c) An instance variable  
   (d) A parameter variable

   answer: c — An instance variable  
   explanation: An instance variable is created with the object and lives as long as the object does.

4. **A collection of objects that use common structure and a common behavior is knownas-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

   answer: d — Class  
   explanation: A class is the blueprint defining the attributes and behaviour shared by all its objects.

5. **The following method, which is intended to find the maximum element of the parameter array, is incorrect.** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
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

6. **Read the following statement in a Java program that compiles and executes-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*  
   **submarine.dive (depth); What can you say for sure?**  
   (a) depth must be an int  
   (b) dive must be the name of an instance field  
   (c) dive must be a method  
   (d) submarine must be the name of a class

   answer: c — dive must be a method  
   explanation: The parentheses after dive make it a method call; submarine could be a variable or a class, and depth could be any type the method accepts.

7. **Which of the following statements about abstract classes and interfaces in Java is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) An abstract class can implement multiple interfaces.  
   b) An interface can have concrete methods (methods with a body).  
   c) An abstract class cannot have any method implementations.  
   d) A class can extend multiple abstract classes.

   answer: a — An abstract class can implement multiple interfaces  
   explanation: Java allows only single class inheritance, but a class — abstract or not — may implement any number of interfaces; interfaces can also hold default methods.

8. **Which of the following correctly describes the meaning of "Class", "&&", and "&" in Java?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Class is a keyword to define a new class; && is a bitwise AND operator; & is a logical AND operator.  
   b) Class is used to create objects; && is a bitwise OR operator; & is a logical OR operator.  
   c) Class is used to create objects; && is a logical OR operator; & is a bitwise OR operator.  
   d) Class is a keyword to define a new class; && is a logical AND operator; & is a bitwise AND operator.

   answer: d — Class is a keyword to define a new class; && is a logical AND operator; & is a bitwise AND operator  
   explanation: && works on booleans and short-circuits, while & works bit by bit on integers (and as a non-short-circuit boolean AND).

9. **What is Java's machine code?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Java source code is directly executed by the CPU.  
   b) Java source code is compiled into platform-specific machine code by the Java compiler.  
   c) Java source code is compiled into assembly code, which is then executed by the CPU.  
   d) Java source code is compiled into bytecode, which is interpreted or compiled to native machine code by the Java Virtual Machine (JVM).

   answer: d — Java source code is compiled into bytecode, which is interpreted or compiled to native machine code by the Java Virtual Machine (JVM)  
   explanation: javac produces platform-independent .class bytecode, and the JVM runs it, JIT-compiling hot paths to native code.

10. **What is the output of this Java program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 154 (ET: DU)]*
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

11. **Interfaces in Java are meant to be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) Extended  
   b) Implemented  
   c) Overridden  
   d) Used by creating object

   answer: b — Implemented  
   explanation: A class implements an interface and supplies bodies for its abstract methods; interfaces extend other interfaces.

12. **What are the inbuit classes?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*  
   **Ans:** Predefined Method

   answer: Predefined (built-in) classes  
   explanation: Java ships with library classes such as String, Math, Scanner and ArrayList that can be used without writing them.

13. **What is syntax for call static method in class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** class name, Method name

   answer: ClassName.methodName()  
   explanation: A static method belongs to the class, so it is called through the class name without creating an object.

14. **What does runFinalize() do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** The runFinalization() method is a part of the Runtime class, and its purpose is to trigger the execution of the finalization methods of any objects that are awaiting finalization. Its sentence structure is as follows: public void runFinalization()

   answer: runFinalization() requests that the JVM run the pending finalize() methods of objects awaiting finalization  
   explanation: It is a method of the Runtime class (public void runFinalization()); finalization is deprecated in modern Java in favour of try-with-resources and Cleaner.

15. **What is the result of compiling and running the following code?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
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

16. **The number of values a function can return at a time?** *[NPCBL (Software) 2023 nipu bhai mcq 297], [nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) more than 2

   answer: a — 1
   explanation: A C function can return only one value at a time.

17. **Find the correct output: System.out.print('D' + 'E'+ 'F');** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) 137  
   b) DEF  
   c) 207  
   d) DEF

   answer: c — 207  
   explanation: The chars promote to int, so 'D'+'E'+'F' = 68+69+70 = 207 and print shows the number.

18. **Find the output of the following code:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*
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

19. **Java Virtual Machine is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) Acts as a full-fledged hypervisor  
   (b) Converts bytecodes to Operating System dependent code  
   (c) Is known as the Compiler of Java programming language  
   (d) Manages system memory and provides a portable execution environment for Java-bases applications

   answer: d — Manages system memory and provides a portable execution environment for Java-bases applications  
   explanation: The JVM loads and verifies bytecode, manages the heap and garbage collection, and gives the same runtime on every platform.

20. **Which of the following is not a method of the Thread class?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. sleep (long msec)  
   b. stop()  
   c. go()  
   d. yield()

   answer: c — go()  
   explanation: Thread provides sleep(), stop(), yield(), start(), run() and join() — there is no go().

21. **Which of the following statements is correct regarding abstract classes?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. An abstract class cannot be extended  
   b. A subclass of a non-abstract superclass cannot be abstract  
   c. A subclass can override a concreate method in a superclass to declare it abstract  
   d. An abstract class cannot be used as a data type

   answer: c — A subclass can override a concreate method in a superclass to declare it abstract  
   explanation: A subclass may redeclare an inherited concrete method as abstract, which then forces its own subclasses to implement it.

22. **What is the output of this Java program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*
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

23. **Converting a primitive type data into its corresponding wrapper class object instance is called-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*  
   a. Boxing  
   b. Wrapping  
   c. Instantiation  
   d. Auto boxing

   answer: a — Boxing  
   explanation: Boxing wraps a primitive in its wrapper object; when the compiler inserts it for you it is called autoboxing.

24. **Which information is not correct for any constructor of a java class?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
   a) Constructor is not inherited  
   b) Constructor has no return type  
   c) Constructor can be final  
   d) Constructor can be overloaded

   answer: c — Constructor can be final  
   explanation: A constructor is never inherited, so final is meaningless and not allowed on it; constructors do have no return type and can be overloaded.

25. **What is the output of this Java program?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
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

26. **Which of the following statements is/are true about Inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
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

27. **Which of the followings can be used in a Java Server Page (JSP) page?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) HTML  
   b) AJAX  
   c) JSTL  
   d) All of the above

   answer: d — All of the above  
   explanation: A JSP page mixes HTML markup with JSTL tags, and the delivered page can carry AJAX scripts.

28. **Which of the following statements is not true for Java Language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) The number 1 can be used instead of the keyword ‘true’  
   b) Trying to store a fraction value in an ‘int’ datatype causes compile error  
   c) Static members of a class can be accessed without creating objects of that class  
   d) If not specified otherwise, the initial value of an integer variable is 0

   answer: a — The number 1 can be used instead of the keyword 'true'  
   explanation: Java has a strict boolean type, so an int cannot stand in for true as it can in C.

29. **Find the output of following Java code line: System.out.println (math.floor (-7.4)** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) -7  
   B) -7.4  
   C) -8  
   D) -7.2

   answer: C — -8  
   explanation: Math.floor rounds down towards negative infinity, so -7.4 becomes -8.0.

30. **Which of the following is not an operator in Java?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam]*  
   A) instanceof  
   B) sizeof  
   C) new  
   D) All of this

   answer: B — sizeof  
   explanation: Java has no sizeof operator; instanceof and new are both genuine Java operators.

31. **In Java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) class  
   B) scanf  
   C) print  
   D) None of these

   answer: D — None of these  
   explanation: Objects are created with the new operator, which is not among the listed options.

32. **Which of the following is a valid declaration to create an object of class Box?** *[Combined Bank Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

   answer: a — Box obj = new Box();

33. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Package defines a namespace in which classes are stored  
   (b) A package can contain other packages within  
   (c) Java uses file system directories to store packages  
   (d) A package can be renamed without renaming the directory, in which the classes are stored

   answer: d — A package can be renamed without renaming the directory, in which the classes are stored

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

36. **Find the output of following Java code line:** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313]*  
   ```java
   System.out.println(math.floor(-7.4)
   ```

   (a) -7  
   (b) -7.4  
   (c) -8  
   (d) -7.2

   answer: c — -8

37. **Which of the following produce an answer that is closest in value to a double, d, while not being greater than d?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 229 (ET: N/A)]*  
   A) (int.Math.min(d))  
   B) (int.Math.max(d))  
   C) int.Math.abs(d))  
   D) (int).Math.floor(d))

   answer: D — (int).Math.floor(d))  
   explanation: Math.floor gives the largest whole value not greater than d, and casting to int keeps it as an integer.

38. **Which keyword must be used to inherit class in java?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) extends  
   B) super  
   C) this  
   D) extend

   answer: A — extends  
   explanation: A class inherits from another with extends; implements is used for interfaces.

39. **A class that is inherited in java is called a ________.** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) sub class  
   B) super class  
   C) state class  
   D) implement class

   answer: B — super class  
   explanation: The class being inherited from is the superclass (parent); the one inheriting is the subclass.

40. **Which one of these interfaces is implemented by thread class?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Set  
   B) Connections  
   C) Runnable  
   D) None of above

   answer: C — Runnable  
   explanation: Thread implements Runnable, which declares the single run() method.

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

45. **Multiple inheritances in Java can be implemented using which of the following?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   A) Interfaces  
   B) Multithreading  
   C) Protected methods  
   D) Private methods

   answer: A — Interfaces  
   explanation: A class can implement several interfaces, which gives the effect of multiple inheritance without the diamond problem.

46. **Which component is used to compile, debug and execute in Java program?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) JVM  
   B) JDK  
   C) JIT  
   D) JRE

   answer: B — JDK  
   explanation: The JDK contains the compiler, debugger and other tools plus the JRE needed to run the program.

47. **int C=10; System.out.println(C--); gives a output of-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) 10  
   B) 11  
   C) 9  
   D) 8

   answer: A — 10  
   explanation: C-- is post-decrement, so the current value 10 is printed and C only then becomes 9.

48. **In java, which operator is used to create an object?** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) None

   answer: D — None  
   explanation: Objects are created with new, which is not among the options.

49. **Which of the keywords can be used in a subclass to call the constructor of superclass?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   A) Extent  
   B) Extends  
   C) Super  
   D) This

   answer: C — Super  
   explanation: super(...) as the first statement of a constructor invokes the superclass constructor.

50. **Which of the following is a valid declaration of an object of class Box?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) Box obj = new Box();  
   B) Box obj = new Box;  
   C) obj = new Box();  
   D) new Box obj;

   answer: A — Box obj = new Box();  
   explanation: Declaring a reference and calling the constructor with new and parentheses is the correct form.

51. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Dynamic  
   (b) const  
   (c) a and b  
   (d) none of the mentioned

   answer: b — const

52. **Which component is used to compile, Debug and execute java program?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) JVM  
   (b) JDK  
   (c) JIT  
   (d) JRE

   answer: b — JDK

53. **Source code is a(an) ----------------** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) Program  
   (b) List of commands  
   (c) Source of variables  
   (d) Explanation of the algorithm

   answer: a — Program

54. **Multi Threaded programs are ----------------** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Lesser prone to deadlocks  
   (b) more porn to deadlocks  
   (c) not at all prone to deadlock  
   (d) always results in deadlocks

   answer: b — more porn to deadlocks

55. **Which of the following is a valid declaration titan object of class Box?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

   answer: a — Box obj = new Box();

56. **In Java, which operator is used to create an object ---** *[ICB Assistant Programmer 2017 nipu bhai mcq 295], [ICB Assistant Programmer 2017 nipu bhai mcq 298]*  
   (a) class  
   (b) new  
   (c) print  
   (d) None of the above

   answer: b — new  
   explanation: java creating a object like: Class_Name object_Name = new Class_Name() — class: Fruit ⇒ object: apple, banana, orange. So, a class is a template for objects, and an object is an instance of a class. A class in Java can contain: Fields, Methods, Constructors, Blocks, Nested class and interface.

57. **In Java, which operator is used to create an object-** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Class  
   B) scanf  
   C) Print  
   D) none of them

   answer: D — none of them  
   explanation: The new operator creates objects in Java, and it is not listed.

58. **A class that is inherited in java is called a ________.** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Subclass  
   B) Super class  
   C) Static class  
   D) Implement class

   answer: B — Super class  
   explanation: The inherited (parent) class is called the superclass.

59. **In Java, which operator is used to create an object?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) New

   answer: D — New  
   explanation: The new operator allocates the object and calls its constructor.

60. **Java source code is compiled into ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*  
   A) Source Code  
   B) Byte Code  
   C) Object  
   D) .exe

   answer: B — Byte Code  
   explanation: javac produces platform-independent bytecode that the JVM executes.

61. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) floor ()  
   (b) ceil()  
   (c) both  
   (d) None

   answer: b — ceil()

62. **Which one of these lists contains only Java programming language keywords?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. class, if, void, long, int, continue  
   b. goto, instanceof, native, finally, default, throws  
   c. try, virtual, throw, final, volatile, transient  
   d. strictfp, constant, super, implements, do

   answer: a — class, if, void, long, int, continue  
   explanation: All six are Java keywords; option (c) has "virtual" and (d) has "constant", neither of which exists in Java.

63. **Which method must be defined by a class implementing java.lang.Runnable interface?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. void run()  
   b. public void run()  
   c. public void start()  
   d. void run(int priority)

   answer: b — public void run()  
   explanation: Runnable declares run() as public, and an implementing class may not reduce that visibility.

### Practice Questions (20)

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

13. **Find the output of the following Java code line: System.out.println(math.floor(-7.4))** *[nipu bhai mcq clouditorg exam]*  
   (a) -7  
   (b) -7.4  
   (c) -8  
   (d) -7.2

   answer: c — -8
   explanation: The floor function returns the largest integer less than or equal to the argument. For -7.4, that is -8.

14. **Which primitive type could be promoted to another type?** *[nipu bhai mcq clouditorg exam]*  
   (a) long  
   (b) double  
   (c) int  
   (d) none of the above

   answer: c — int
   explanation: int can be promoted to larger numeric types.

15. **The keyword used at method declaration to specify the method returns nothing is** *[nipu bhai mcq clouditorg exam]*  
   (a) int  
   (b) boolean  
   (c) static  
   (d) void

   answer: d — void
   explanation: void means no return value.

16. **Any field declared with keyword ___ is constant.** *[nipu bhai mcq clouditorg exam]*  
   (a) constant  
   (b) static  
   (c) const  
   (d) final

   answer: d — final
   explanation: final makes variable value constant after initialization.

17. **For int[] array={7,2,12,9,3,10,11,8,3}; expression result is** *[nipu bhai mcq clouditorg exam]*  
   (a) 18  
   (b) 3  
   (c) 5  
   (d) 12

   answer: a — 18
   explanation: The expression is missing from the source; the key given is 18.

18. **To check if two strings str1 and str2 have same value, use** *[nipu bhai mcq clouditorg exam]*  
   (a) s1=s2  
   (b) s1==s2  
   (c) str1.equals(str2)  
   (d) None of the above

   answer: c — str1.equals(str2)
   explanation: equals compares string content.

19. **Parameter list in method header and method call arguments must agree in** *[nipu bhai mcq clouditorg exam]*  
   (a) number  
   (b) type  
   (c) order  
   (d) All the above

   answer: d — All the above
   explanation: Correct call requires all three to match.

20. **Java primitive type with largest integer range is** *[nipu bhai mcq clouditorg exam]*  
   (a) byte  
   (b) int  
   (c) short  
   (d) long

   answer: d — long
   explanation: long has the largest integer capacity among listed types.

## OOP Concepts & Principles (45)

### Previous Year Questions (16)

1. **Object-Oriented Programming (OOP) is based on:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313]*  
   (a) Functions only  
   (b) Objects and Classes  
   (c) Variables only  
   (d) Database Tables

   answer: b — Objects and Classes

2. **An object is an instance of a:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313]*  
   (a) Method  
   (b) Variable  
   (c) Class  
   (d) Package

   answer: c — Class

3. **Which of the following is an appropriate definition of structured programming?** *[Senior Officer (IT) 2025 nipu bhai mcq 292]*  
   (a) Breaking a program into modules that perform distinct functions.  
   (b) Writing all code as a single sequence without procedures.  
   (c) Implementing recursion exclusively instead of iteration.  
   (d) Using dynamic binding between data and functions.

   answer: a — Breaking a program into modules that perform distinct functions.

4. **Which of the following is not property of the Object Oriented Programming Concept?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) Encapsulation  
   b) Inheritance  
   c) Exception  
   d) Abstraction

   answer: c — Exception  
   explanation: The four OOP pillars are encapsulation, inheritance, polymorphism and abstraction; exception handling is a separate language feature.

5. **Which of the following modifiers cannot be applied to a method in C++?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Protected  
   (খ) Private  
   (গ) Public  
   (ঘ) Abstract

   answer: ঘ — Abstract  
   explanation: C++ has no abstract keyword — a class is made abstract by declaring a pure virtual function (= 0).

6. **Which is not the feature of JAVA OOP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) Multiple Inheritance  
   b) Multi-level inheritance  
   c) Compile time Polymorphism  
   d) Runtime Polymorphism

   answer: a — Multiple Inheritance  
   explanation: Java does not allow a class to extend more than one class; the same effect is obtained by implementing several interfaces.

7. **Object Oriented programming এর বৈশিষ্ট্য কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   A) Polymorphism  
   B) Friend function  
   C) Structure  
   D) Loop

   answer: A — Polymorphism  
   explanation: Polymorphism is one of the four OOP pillars; friend functions, structures and loops are not OOP-defining features.

8. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*  
   A) Inheritance  
   B) Abstraction  
   C) Polymorphism  
   D) Overloading

   answer: B — Abstraction  
   explanation: Encapsulation hides the internal data behind methods, so the user sees only what the object does, not how — which is abstraction.

9. **Which of the following provides a programmer with the facility of using object of a class inside other classes?** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 314]*  
   A) Inheritance  
   B) Abstraction  
   C) Encapsulation  
   D) Composition

   answer: D — Composition  
   explanation: Composition means one class holds objects of another class as its members, a "has-a" relationship.

10. **Which one is pure object-oriented language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) C++  
   B) C+  
   C) Java  
   D) None

   answer: C — Java  
   explanation: The exam key treats Java as pure object oriented because all code lives inside classes; strictly it is not, since it still has primitive types.

11. **Which one is pure object oriented language?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 295], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 311], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 314]*  
   (a) C++  
   (b) C+  
   (c) JAVA  
   (d) None

   answer: d — None  
   explanation: Smalltalk is pure object oriented language. SmallTalk was the first programming language developed which was purely object oriented. It was developed by Alan Kay. OOP concept came into picture in 1970's.

12. **Which is not feature of object-oriented programming?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) inheritance  
   B) recursion  
   C) encapsulation  
   D) abstraction

   answer: B — recursion  
   explanation: Recursion is a general programming technique, not an OOP principle.

13. **Which is not a feature of object-oriented programming?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) Inheritance  
   B) Encapsulation  
   C) Recursion  
   D) Abstraction

   answer: C — Recursion  
   explanation: Inheritance, encapsulation and abstraction are OOP features; recursion is not.

14. **Which is the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

   answer: a — Keywords

15. **Which one of the following is the core property of Object-Oriented Programming?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*  
   A) Encapsulation, inheritance  
   B) Encapsulation, Object  
   C) polymorphism, overloading  
   D) Encapsulation, polymorphism and inheritance

   answer: D — Encapsulation, polymorphism and inheritance  
   explanation: These, together with abstraction, are the core properties of object-oriented programming.

16. **In object Oriented Programming, a property can be accessed from ________** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) Anywhere the project  
   B) Only from its own class  
   C) Parent class  
   D) Child class

   answer: B — Only from its own class  
   explanation: Properties are normally declared private, so only the class's own methods can reach them directly; getters and setters expose them safely. 

### Practice Questions (29)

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

## Polymorphism & Overloading (39)

### Previous Year Questions (7)

1. **Defining multiple methods within the same class containing identical names but different parameter structures is a validation of:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 303], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313]*  
   (a) Method Overriding  
   (b) Dynamic Binding / Polymorphism  
   (c) Method Overloading  
   (d) Encapsulation Hiding

   answer: c — Method Overloading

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

4. **The operator that cannot be overloaded is ---** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam]*  
   (a) ++  
   (b) ()  
   (c) \~  
   (d) ::

   answer: d — ::
   explanation: The scope resolution operator (::) cannot be overloaded in C++.

5. **Which of the following operator functions cannot be global i.e must be a member function?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam]*  
   (a) Conversion operator  
   (b) new  
   (c) delete  
   (d) all of these

   answer: a — Conversion operator
   explanation: Operators like =, [], (), and ->, as well as conversion operators, must be implemented as member functions.

6. **Which functions overload the >> operator?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 314]*  
   (a) gt()  
   (b) more()  
   (c) ge()  
   (d) None of this

   answer: d — None of this  
   explanation: rshift() overloads the >> operator

7. **Which one is a compile-time polymorphism?** *[49th Special BCS nipu bhai mcq 313]*  
   (a) Virtual function  
   (b) Operator overloading  
   (c) Function overriding  
   (d) Dynamic binding

   answer: b — Operator overloading

### Practice Questions (12)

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

### Polymorphism & Overloading (17)

#### Previous Year Questions (13)

1. **Which of the following operators should be preferred to overload as a global function rather than a member method?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*  
   (a) Postfix ++  
   (b) Comparison Operator  
   (c) Insertion Operator <<  
   (d) Prefix++

   answer: c — Insertion Operator <<  
   explanation: For cout << obj the left operand is the stream, not your class, so << must be a global (usually friend) function.

2. **A feature of Object oriented programming languages that allows a specific routine to use variables of different types at different times, is called OOP?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Polymorphism

   answer: Polymorphism  
   explanation: Polymorphism lets the same operation behave differently depending on the type of object it acts on.

3. **Which of the following operators cannot be overloaded in C/C++ ?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*  
   (a) Bitwise right shift assignment  
   (b) Address of  
   (c) Indirection  
   (d) Structure reference

   answer: d — Structure reference  
   explanation: The dot member-access operator cannot be overloaded in C++; >>=, & and * all can.

4. **A function having more than one distinct meaning is called ______ function** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Parameter  
   (খ) Prototype  
   (গ) Overloaded  
   (ঘ) Polymorphism

   answer: গ — Overloaded  
   explanation: Function overloading gives one name several versions distinguished by their parameter lists.

5. **The feature in object-oriented programming that allows the same operation to be carried out differently, depending on the object, is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. Inheritance  
   b. Polymorphism  
   c. Over functioning  
   d. Overriding

   answer: b — Polymorphism  
   explanation: The same call resolves to a different implementation depending on the actual object type.

6. **The most common use of ________ in OOP occurs when a parent class reference is used to refer to a child class object.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*  
   a) Polymorphism  
   b) Inheritance  
   d) Encapsulation  
   d) Method overriding

   answer: a — Polymorphism  
   explanation: Holding a child object in a parent-type reference and having the overridden method run is runtime polymorphism.

7. **The operator that cannot be overloaded is ________.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) ++  
   B) ()  
   C) ~  
   D) ::

   answer: D — ::  
   explanation: The scope resolution operator ::, along with ., .* and ?:, cannot be overloaded.

8. **Which functions overloads the ">>" operator?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) gt()  
   B) more()  
   C) ge()  
   D) None of this

   answer: D — None of this  
   explanation: The extraction operator is overloaded by defining operator>>, not by any function called gt, more or ge.

9. **Which of the following operator functions cannot be global i.e. must be a member function?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) Conversion operator  
   B) new  
   C) delete  
   D) all of these

   answer: A — Conversion operator  
   explanation: A conversion operator converts the object it belongs to, so it must be a member; new and delete may be defined globally.

10. **What is the process of defining two or more methods within the same class that have same name but different parameters declaration?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 306], [Combined Bank Assistant Programmer 2019 nipu bhai mcq 309], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 316]*  
   A) Method overriding  
   B) Method overloading  
   C) Method hiding  
   D) Method duplicating

   answer: B — Method overloading  
   explanation: Same name with different parameter lists inside one class is overloading, resolved at compile time.

11. **Which operator that can be overloaded is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) ++  
   B) ::  
   C) . (dot)  
   D) 0

   answer: A — ++  
   explanation: The increment operator can be overloaded; ::, . and .* cannot.

12. **If same message is passed to objects of several different classes and all of those can respond in a different way, what is this feature called?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   A) Inheritance  
   B) Overloading  
   C) Polymorphism  
   D) Overriding

   answer: C — Polymorphism  
   explanation: One message producing different behaviour in different classes is exactly polymorphism.

13. **Overloaded functions are ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. Very long functions that can hardly run  
   b. One function containing another one or more functions inside it  
   c. Two or more functions with same name but different number of parameter or type  
   d. None of above

   answer: c — Two or more functions with same name but different number of parameter or type  
   explanation: The compiler picks the right version by matching the argument list.

#### Practice Questions (4)

1. **Function overloading is an example of:** *[nipu bhai mcq clouditorg exam]*  
   (a) Run-time polymorphism  
   (b) Compile-time polymorphism  
   (c) Encapsulation  
   (d) Inheritance

   answer: b — Compile-time polymorphism
   explanation: Overloaded functions are resolved at compile time based on their parameters.

2. **A class that contains at least one pure virtual function is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Abstract class  
   (b) Static class  
   (c) Friend class  
   (d) Final class

   answer: a — Abstract class
   explanation: An abstract class cannot be instantiated and exists to be extended.

3. **Which function overloads the >> operator?** *[nipu bhai mcq clouditorg exam]*  
   (a) gt()  
   (b) more()  
   (c) get()  
   (d) None of these

   answer: d — None of these
   explanation: In C++, the >> operator (extraction) is typically overloaded by an 'operator>>' function.

4. **An overloaded method is one that** *[nipu bhai mcq clouditorg exam]*  
   (a) same name and arguments but different return type  
   (b) different name but same arguments  
   (c) same name with different number/types of parameters  
   (d) None of the above

   answer: c — same name with different number/types of parameters
   explanation: Overloading is same method name with different parameter list.

### Destructors (2)

#### Previous Year Questions (2)

1. **Which of the following is the destructor of class Vehicle?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) *Vehicle()  
   B) ~Vehicle ()  
   C) ~Vehicle (int value)  
   D) *Vehicle (int value)

   answer: B — ~Vehicle ()  
   explanation: A destructor has the class name preceded by ~, takes no parameters and returns nothing.

2. **Which of the following is the destructor for class “vehicle”?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) *vehicle()  
   B) *vehicle (int value)  
   C) ~vehicle()  
   D) ~vehicle (int value)

   answer: C — ~vehicle()  
   explanation: The destructor is named ~ClassName, takes no arguments and cannot be overloaded.

### Abstract Classes (1)

#### Previous Year Questions (1)

1. **How many instances of an abstract can be created?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) 0  
   B) 1  
   C) 2  
   D) 13

   answer: A — 0  
   explanation: An abstract class has at least one method with no implementation, so it can never be instantiated directly.

## Inheritance (26)

### Previous Year Questions (13)

1. **Which type of members can't accessed in derived classes of a base class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Private members

   answer: Private members  
   explanation: Private members are visible only inside their own class; protected members are the ones a derived class can reach.

2. **When a class serves as base class for many derived classes, the situation is called-** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Polymorphism  
   b) hierarchical inheritance  
   c) Hybrid inheritance  
   d) Multipath inheritance

   answer: b — hierarchical inheritance  
   explanation: One base class with several classes derived from it is hierarchical inheritance.

3. **Which language is not support OOP four Inheritance feature?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) Smaltalk  
   (b) Java  
   (c) C  
   (d) C++

   answer: c — C  
   explanation: C is procedural and has no classes, so it supports none of the OOP inheritance features; Smalltalk, Java and C++ all do.

4. **When a class serves as base class for many derived classes, the situation is called:** *[NPCBL (Software) 2023 nipu bhai mcq 297]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) hybrid inheritance  
   (d) multipath inheritance

   answer: b — hierarchical inheritance

5. **When a class serves as base class for many derived classes, the situation is called.** *[NPCBL 2023 nipu bhai mcq 304]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) Hybrid inheritance  
   (d) multipath inheritance

   answer: b — hierarchical inheritance

6. **Which of the following is correct?** *[Combined 6 Bank Assistant Programmer 2021 nipu bhai mcq 304]*  
   (a) "X extends Y" is correct if and only if X is a class and Y is an interface.  
   (b) "X extends Y" is correct if and only if X is an interface and Y is a class.  
   (c) "X extends Y" is correct if X and Y are either both classes or both interface.  
   (d) "X extends Y" is correct for all combinations of X and Y being classes and/or interfaces

   answer: c — "X extends Y" is correct if X and Y are either both classes or both interface.

7. **Which is not a feature of JAVA OOP?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 304]*  
   (a) Multiple inheritance  
   (b) Multi-Level inheritance  
   (c) Compile time Polymorphism  
   (d) Runtime Polymorphism

   answer: a — Multiple inheritance

8. **What is default level of inheritance has to be specified in C++?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Public  
   (b) Private  
   (c) Protected  
   (d) Compile time error

   answer: b — Private  
   explanation: If no access specifier is given, C++ inherits privately from a class (structs default to public).

9. **A derived class inherits attributes from a-** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) Super Class  
   B) Sub Class  
   C) Inner Class  
   D) Upper Class

   answer: A — Super Class  
   explanation: The derived (child) class inherits the members of its base or superclass.

10. **How to access the overridden method of base class from the derived class?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   A) Using arrow operator  
   B) Using dot operator  
   C) Using scope resolution operator  
   D) Can't be accessed once overridden

   answer: C — Using scope resolution operator  
   explanation: Base::method() names the version in the base class explicitly, bypassing the override.

11. **A derived class inherits attributes from a __** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Super Class  
   (b) Sub Class  
   (c) Inner Class  
   (d) Upper Class

   answer: a — Super Class

12. **Which keyword must be used to inherit a class in Java?** *[ICB Assistant Programmer 2017 nipu bhai mcq 304]*  
   (a) extends  
   (b) super  
   (c) This  
   (d) extent

   answer: a — extends

13. **A class that is inherited in java is called a** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Subclass  
   (b) Superclass  
   (c) Static class  
   (d) Implement class

   answer: b — Superclass

### Practice Questions (13)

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

11. **Which Feature of OOP illustrated the code reusability?** *[nipu bhai mcq 319]*  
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

## Constructors & Destructors (25)

### Previous Year Questions (10)

1. **Which of the following is true regarding a constructor in Object Oriented Programming?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL (Software) 2023 nipu bhai mcq 297]*  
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

3. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 295], [Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) Yes, if return types are different, signature becomes different  
   (b) Yes, because return types can differentiate two functions  
   (c) No, return type can't differentiate two functions  
   (d) No, constructors doesn't have any return type

   answer: d — No, constructors doesn't have any return type

4. **Public class Test{} what is the prototype of the default constructor?** *[BREB 2019 nipu bhai mcq 297]*  
   (a) Test()  
   (b) Test(Void)  
   (c) public Test()  
   (d) Public Test(Void)

   answer: c — public Test()

5. **Which of the following is the destructor of class Vehicle?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313]*  
   (a) \*Vehicle0  
   (b) \~Vehicle()  
   (c) \~Vehicle(int value)  
   (d) \*Vehicle(int value)

   answer: b — \~Vehicle()  
   explanation: C++ destructor is a special member function that is executed automatically when an object is destroyed that has been created by the constructor. C++ destructors are used to de-allocate the memory that has been allocated for the object by the constructor. Can there be more than one destructor in a class? No, there can only one destructor in a class with classname preceded by ~, no parameters and no return type.

6. **Object being passed to a copy constructor------** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) Must be passed by reference  
   (b) Must be passed by value  
   (c) Must be passed with integer type  
   (d) Must not be mentioned in parameter list

   answer: a — Must be passed by reference  
   explanation: The mandatory to pass the object by reference. Otherwise the object will try to create another object to copy its value, its turn a constructor will be called and this will keep on calling itself. This will cause the compiler to give out of memory error.

7. **Which part of a class is invoked when an object is initialized in java?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 316]*  
   A) constructor  
   B) fields  
   C) methods  
   D) class

   answer: A — constructor  
   explanation: new allocates the object and then calls the constructor to initialise its fields.

8. **Which operator is used to declare the destructor in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   A) #  
   B) ~  
   C) @  
   D) $

   answer: B — ~  
   explanation: A destructor is written as ~ClassName().

9. **Object being passed to a copy constructor-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Must be passed by reference  
   B) Must not be mentioned in parameter list  
   C) Must be passed with integer type  
   D) Must be passed by value

   answer: A — Must be passed by reference  
   explanation: Passing by value would itself call the copy constructor, causing infinite recursion, so the parameter must be a (const) reference.

10. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Yes, if return types are different, signature becomes different  
   B) Yes, because return types can differentiate two functions  
   C) No, return type can't differentiate two functions  
   D) No, constructors don't have any return type

   answer: D — No, constructors don't have any return type  
   explanation: Constructors are overloaded by differing parameter lists only, since they have no return type to differ in.

### Practice Questions (15)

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

12. **Which among the following is not true for copy constructor?** *[nipu bhai mcq 319]*  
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

15. **Which of the following is the destructor for the class Vehicle?** *[nipu bhai mcq clouditorg exam]*  
   (a) \~Vehicle()  
   (b) -Vehicle()  
   (c) \~Vehicle(int value)  
   (d) \*Vehicle(int value)

   answer: a — \~Vehicle()
   explanation: A destructor has the same name as the class, preceded by a tilde (\~), and takes no arguments.

## Encapsulation & Access Modifiers (17)

### Previous Year Questions (9)

1. **Which of the following does NOT achieve encapsulation?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*  
   (a) Using private access specifier  
   (b) Using classes in object-oriented programming  
   (c) Using getter and setter methods  
   (d) Using global variables

   answer: d — Using global variables  
   explanation: A global variable is reachable from anywhere, which is the opposite of keeping data private inside its class.

2. **Which variable violates the principle of encapsulation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Global variable

   answer: Global variable  
   explanation: A global variable exposes data to the whole program, breaking the data hiding that encapsulation is meant to provide.

3. **Which of the following is a technique for hiding the internal implementation details of an object?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Encapsulation  
   b) Polymorphism  
   c) Inheritance  
   d) All of the above

   answer: a — Encapsulation  
   explanation: Encapsulation wraps data and methods together and exposes only a controlled interface, hiding the implementation.

4. **What is the characteristic of OOP programming that allows binding data and methods to work as a unit?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. Inheritance  
   b. Encapsulation  
   c. Polymorphism  
   d. Projection

   answer: b — Encapsulation  
   explanation: Encapsulation binds an object's data and the methods that operate on it into a single unit.

5. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*

   answer: Abstraction (data hiding)  
   explanation: By keeping fields private and exposing only methods, encapsulation lets the user work with what the object does without knowing how it does it.

6. **Encapsulation object oriented programming এর বৈশিষ্ট্য রক্ষা করে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Inheritance  
   (b) Abstraction  
   (c) Polymorphism  
   (d) Overloading

   answer: b — Abstraction

7. **In C++, the idea to hiding the details of how something is implemented is known as** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 311], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 314]*  
   A) inheritance  
   B) encapsulation  
   C) recursion  
   D) polymorphism

   answer: B — encapsulation  
   explanation: Encapsulation hides implementation details behind a public interface.

8. **In C++, the idea to hiding the details of how something is implemented is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) inheritance  
   B) polymorphism  
   C) recursion  
   D) encapsulation

   answer: D — encapsulation  
   explanation: Wrapping data and its methods together and hiding the internals is encapsulation.

9. **In OOP, -------is used to restrict access to certain details of an object** *[49th Special BCS nipu bhai mcq 306]*  
   (a) inheritance  
   (b) Polymorphism  
   (c) abstraction  
   (d) Encapsulation

   answer: d — Encapsulation

### Practice Questions (8)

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

## Exception Handling (15)

### Previous Year Questions (8)

1. **The statements that allows you to define a block of code to be tested for exceptions while it is being executed.** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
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

5. **Which alternative can replace the throw statement in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) for  
   B) break  
   C) return  
   D) exit

   answer: C — return  
   explanation: Instead of throwing, a function can return an error status to the caller and let it decide what to do.

6. **Why do you need to handle exceptions?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) To prevent abnormal termination of program  
   B) To encourage exception prone program  
   C) To avoid syntax errors  
   D) To save memory

   answer: A — To prevent abnormal termination of program  
   explanation: Catching an exception lets the program recover or fail gracefully rather than crashing.

7. **Which alternative can replace the throw statement in c++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) for  
   (b) break  
   (c) return  
   (d) exit

   answer: c — return

8. **Why do we need to handle exceptions?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) To prevent abnormal termination of program  
   (b) To encourage exception prone program  
   (c) To avoid syntax errors  
   (d) To save memory

   answer: a — To prevent abnormal termination of program

### Practice Questions (7)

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
