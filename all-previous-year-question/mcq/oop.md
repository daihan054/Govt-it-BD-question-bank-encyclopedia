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

2. **Which Java keyword is used to allocate memory and create a new object?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313]*  
   (a) class  
   (b) new  
   (c) delete  
   (d) malloc

3. **What type of variable should be used to store data that is important throughout an object's lifespan?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*  
   (a) A reference variable  
   (b) A method variable  
   (c) An instance variable  
   (d) A parameter variable

4. **A collection of objects that use common structure and a common behavior is knownas-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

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

6. **Read the following statement in a Java program that compiles and executes-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*  
   **submarine.dive (depth); What can you say for sure?**  
   (a) depth must be an int  
   (b) dive must be the name of an instance field  
   (c) dive must be a method  
   (d) submarine must be the name of a class

7. **Which of the following statements about abstract classes and interfaces in Java is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) An abstract class can implement multiple interfaces.  
   b) An interface can have concrete methods (methods with a body).  
   c) An abstract class cannot have any method implementations.  
   d) A class can extend multiple abstract classes.

8. **Which of the following correctly describes the meaning of "Class", "&&", and "&" in Java?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Class is a keyword to define a new class; && is a bitwise AND operator; & is a logical AND operator.  
   b) Class is used to create objects; && is a bitwise OR operator; & is a logical OR operator.  
   c) Class is used to create objects; && is a logical OR operator; & is a bitwise OR operator.  
   d) Class is a keyword to define a new class; && is a logical AND operator; & is a bitwise AND operator.

9. **What is Java's machine code?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Java source code is directly executed by the CPU.  
   b) Java source code is compiled into platform-specific machine code by the Java compiler.  
   c) Java source code is compiled into assembly code, which is then executed by the CPU.  
   d) Java source code is compiled into bytecode, which is interpreted or compiled to native machine code by the Java Virtual Machine (JVM).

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

11. **Interfaces in Java are meant to be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) Extended  
   b) Implemented  
   c) Overridden  
   d) Used by creating object

12. **What are the inbuit classes?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*  
   **Ans:** Predefined Method

13. **What is syntax for call static method in class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** class name, Method name

14. **What does runFinalize() do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** The runFinalization() method is a part of the Runtime class, and its purpose is to trigger the execution of the finalization methods of any objects that are awaiting finalization. Its sentence structure is as follows: public void runFinalization()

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

16. **The number of values a function can return at a time?** *[NPCBL (Software) 2023 nipu bhai mcq 297], [nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) more than 2

17. **Find the correct output: System.out.print('D' + 'E'+ 'F');** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) 137  
   b) DEF  
   c) 207  
   d) DEF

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

19. **Java Virtual Machine is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) Acts as a full-fledged hypervisor  
   (b) Converts bytecodes to Operating System dependent code  
   (c) Is known as the Compiler of Java programming language  
   (d) Manages system memory and provides a portable execution environment for Java-bases applications

20. **Which of the following is not a method of the Thread class?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. sleep (long msec)  
   b. stop()  
   c. go()  
   d. yield()

21. **Which of the following statements is correct regarding abstract classes?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. An abstract class cannot be extended  
   b. A subclass of a non-abstract superclass cannot be abstract  
   c. A subclass can override a concreate method in a superclass to declare it abstract  
   d. An abstract class cannot be used as a data type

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

23. **Converting a primitive type data into its corresponding wrapper class object instance is called-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*  
   a. Boxing  
   b. Wrapping  
   c. Instantiation  
   d. Auto boxing

24. **Which information is not correct for any constructor of a java class?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
   a) Constructor is not inherited  
   b) Constructor has no return type  
   c) Constructor can be final  
   d) Constructor can be overloaded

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

26. **Which of the following statements is/are true about Inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   i) Private methods are final  
   ii) Protected methods are final  
   iii) Private methods cannot be overridden  
   iv) Protected members of a class are accessible by inherited classes of another package  
   a) i, iii and iv  
   b) i and iii only  
   c) ii, iii and iv  
   d) ii and iv only

27. **Which of the followings can be used in a Java Server Page (JSP) page?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) HTML  
   b) AJAX  
   c) JSTL  
   d) All of the above

28. **Which of the following statements is not true for Java Language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) The number 1 can be used instead of the keyword ‘true’  
   b) Trying to store a fraction value in an ‘int’ datatype causes compile error  
   c) Static members of a class can be accessed without creating objects of that class  
   d) If not specified otherwise, the initial value of an integer variable is 0

29. **Find the output of following Java code line: System.out.println (math.floor (-7.4)** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) -7  
   B) -7.4  
   C) -8  
   D) -7.2

30. **Which of the following is not an operator in Java?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam]*  
   A) instanceof  
   B) sizeof  
   C) new  
   D) All of this

31. **In Java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) class  
   B) scanf  
   C) print  
   D) None of these

32. **Which of the following is a valid declaration to create an object of class Box?** *[Combined Bank Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

33. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Package defines a namespace in which classes are stored  
   (b) A package can contain other packages within  
   (c) Java uses file system directories to store packages  
   (d) A package can be renamed without renaming the directory, in which the classes are stored

34. **Which of the following format is a correct format for declaration of function?** *[Combined Bank Assistant Programmer 2019 nipu bhai mcq 298], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 316]*  
   (a) return-type function-name(argument type);  
   (b) return-type function-name(argument type){}  
   (c) return-type (argument type) function-name;  
   (d) return-type {} function-name

35. **In Java, which operator is used to create an object** *[Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 311], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 314]*  
   (a) class  
   (b) scanf  
   (c) print  
   (d) None of these

36. **Find the output of following Java code line:** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313]*  
   ```java
   System.out.println(math.floor(-7.4)
   ```

   (a) -7  
   (b) -7.4  
   (c) -8  
   (d) -7.2

37. **Which of the following produce an answer that is closest in value to a double, d, while not being greater than d?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 229 (ET: N/A)]*  
   A) (int.Math.min(d))  
   B) (int.Math.max(d))  
   C) int.Math.abs(d))  
   D) (int).Math.floor(d))

38. **Which keyword must be used to inherit class in java?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) extends  
   B) super  
   C) this  
   D) extend

39. **A class that is inherited in java is called a ________.** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) sub class  
   B) super class  
   C) state class  
   D) implement class

40. **Which one of these interfaces is implemented by thread class?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Set  
   B) Connections  
   C) Runnable  
   D) None of above

41. **In java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) None of above

42. **In java, which one will be used for comprising whether the two String object str1 and str2 are same?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) str1=str2  
   B) str1.equalsIgnoreCase(str2)  
   C) str1==str2  
   D) All of above

43. **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   A) Array  
   B) Stack  
   C) Queue  
   D) Tree

44. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) Package defines a namespace in which classes are stored  
   B) A package can contain other packages within  
   C) A package can be renamed without renaming the directory, in which the classes are stored  
   D) Java uses file system directories to store packages

45. **Multiple inheritances in Java can be implemented using which of the following?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   A) Interfaces  
   B) Multithreading  
   C) Protected methods  
   D) Private methods

46. **Which component is used to compile, debug and execute in Java program?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) JVM  
   B) JDK  
   C) JIT  
   D) JRE

47. **int C=10; System.out.println(C--); gives a output of-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) 10  
   B) 11  
   C) 9  
   D) 8

48. **In java, which operator is used to create an object?** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) None

49. **Which of the keywords can be used in a subclass to call the constructor of superclass?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   A) Extent  
   B) Extends  
   C) Super  
   D) This

50. **Which of the following is a valid declaration of an object of class Box?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) Box obj = new Box();  
   B) Box obj = new Box;  
   C) obj = new Box();  
   D) new Box obj;

51. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Dynamic  
   (b) const  
   (c) a and b  
   (d) none of the mentioned

52. **Which component is used to compile, Debug and execute java program?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) JVM  
   (b) JDK  
   (c) JIT  
   (d) JRE

53. **Source code is a(an) ----------------** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) Program  
   (b) List of commands  
   (c) Source of variables  
   (d) Explanation of the algorithm

54. **Multi Threaded programs are ----------------** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Lesser prone to deadlocks  
   (b) more porn to deadlocks  
   (c) not at all prone to deadlock  
   (d) always results in deadlocks

55. **Which of the following is a valid declaration titan object of class Box?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

56. **In Java, which operator is used to create an object ---** *[ICB Assistant Programmer 2017 nipu bhai mcq 295], [ICB Assistant Programmer 2017 nipu bhai mcq 298]*  
   (a) class  
   (b) new  
   (c) print  
   (d) None of the above

57. **In Java, which operator is used to create an object-** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Class  
   B) scanf  
   C) Print  
   D) none of them

58. **A class that is inherited in java is called a ________.** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Subclass  
   B) Super class  
   C) Static class  
   D) Implement class

59. **In Java, which operator is used to create an object?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) New

60. **Java source code is compiled into ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*  
   A) Source Code  
   B) Byte Code  
   C) Object  
   D) .exe

61. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) floor ()  
   (b) ceil()  
   (c) both  
   (d) None

62. **Which one of these lists contains only Java programming language keywords?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. class, if, void, long, int, continue  
   b. goto, instanceof, native, finally, default, throws  
   c. try, virtual, throw, final, volatile, transient  
   d. strictfp, constant, super, implements, do

63. **Which method must be defined by a class implementing java.lang.Runnable interface?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. void run()  
   b. public void run()  
   c. public void start()  
   d. void run(int priority)

### Practice Questions (20)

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

13. **Find the output of the following Java code line: System.out.println(math.floor(-7.4))** *[nipu bhai mcq clouditorg exam]*  
   (a) -7  
   (b) -7.4  
   (c) -8  
   (d) -7.2

14. **Which primitive type could be promoted to another type?** *[nipu bhai mcq clouditorg exam]*  
   (a) long  
   (b) double  
   (c) int  
   (d) none of the above

15. **The keyword used at method declaration to specify the method returns nothing is** *[nipu bhai mcq clouditorg exam]*  
   (a) int  
   (b) boolean  
   (c) static  
   (d) void

16. **Any field declared with keyword ___ is constant.** *[nipu bhai mcq clouditorg exam]*  
   (a) constant  
   (b) static  
   (c) const  
   (d) final

17. **For int[] array={7,2,12,9,3,10,11,8,3}; expression result is** *[nipu bhai mcq clouditorg exam]*  
   (a) 18  
   (b) 3  
   (c) 5  
   (d) 12

18. **To check if two strings str1 and str2 have same value, use** *[nipu bhai mcq clouditorg exam]*  
   (a) s1=s2  
   (b) s1==s2  
   (c) str1.equals(str2)  
   (d) None of the above

19. **Parameter list in method header and method call arguments must agree in** *[nipu bhai mcq clouditorg exam]*  
   (a) number  
   (b) type  
   (c) order  
   (d) All the above

20. **Java primitive type with largest integer range is** *[nipu bhai mcq clouditorg exam]*  
   (a) byte  
   (b) int  
   (c) short  
   (d) long

## OOP Concepts & Principles (45)

### Previous Year Questions (16)

1. **Object-Oriented Programming (OOP) is based on:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313]*  
   (a) Functions only  
   (b) Objects and Classes  
   (c) Variables only  
   (d) Database Tables

2. **An object is an instance of a:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313]*  
   (a) Method  
   (b) Variable  
   (c) Class  
   (d) Package

3. **Which of the following is an appropriate definition of structured programming?** *[Senior Officer (IT) 2025 nipu bhai mcq 292]*  
   (a) Breaking a program into modules that perform distinct functions.  
   (b) Writing all code as a single sequence without procedures.  
   (c) Implementing recursion exclusively instead of iteration.  
   (d) Using dynamic binding between data and functions.

4. **Which of the following is not property of the Object Oriented Programming Concept?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) Encapsulation  
   b) Inheritance  
   c) Exception  
   d) Abstraction

5. **Which of the following modifiers cannot be applied to a method in C++?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Protected  
   (খ) Private  
   (গ) Public  
   (ঘ) Abstract

6. **Which is not the feature of JAVA OOP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) Multiple Inheritance  
   b) Multi-level inheritance  
   c) Compile time Polymorphism  
   d) Runtime Polymorphism

7. **Object Oriented programming এর বৈশিষ্ট্য কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   A) Polymorphism  
   B) Friend function  
   C) Structure  
   D) Loop

8. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*  
   A) Inheritance  
   B) Abstraction  
   C) Polymorphism  
   D) Overloading

9. **Which of the following provides a programmer with the facility of using object of a class inside other classes?** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 314]*  
   A) Inheritance  
   B) Abstraction  
   C) Encapsulation  
   D) Composition

10. **Which one is pure object-oriented language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) C++  
   B) C+  
   C) Java  
   D) None

11. **Which one is pure object oriented language?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 295], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 311], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 314]*  
   (a) C++  
   (b) C+  
   (c) JAVA  
   (d) None

12. **Which is not feature of object-oriented programming?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) inheritance  
   B) recursion  
   C) encapsulation  
   D) abstraction

13. **Which is not a feature of object-oriented programming?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) Inheritance  
   B) Encapsulation  
   C) Recursion  
   B) Abstraction

14. **Which is the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

15. **Which one of the following is the core property of Object-Oriented Programming?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*  
   A) Encapsulation, inheritance  
   B) Encapsulation, Object  
   C) polymorphism, overloading  
   D) Encapsulation, polymorphism and inheritance

16. **In object Oriented Programming, a property can be accessed from ________** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) Anywhere the project  
   B) Only from its own class  
   C) Parent class  
   D) Child class

### Practice Questions (29)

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

## Polymorphism & Overloading (39)

### Previous Year Questions (7)

1. **Defining multiple methods within the same class containing identical names but different parameter structures is a validation of:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 303], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313]*  
   (a) Method Overriding  
   (b) Dynamic Binding / Polymorphism  
   (c) Method Overloading  
   (d) Encapsulation Hiding

2. **A function having more than one distinct meaning is called --------- function.** *[BPSC Assistant Programmer 2022 nipu bhai mcq 309]*  
   (a) Parameter  
   (b) Prototype  
   (c) Overloaded  
   (d) Polymorphism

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

4. **The operator that cannot be overloaded is ---** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam]*  
   (a) ++  
   (b) ()  
   (c) \~  
   (d) ::

5. **Which of the following operator functions cannot be global i.e must be a member function?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam]*  
   (a) Conversion operator  
   (b) new  
   (c) delete  
   (d) all of these

6. **Which functions overload the >> operator?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 314]*  
   (a) gt()  
   (b) more()  
   (c) ge()  
   (d) None of this

7. **Which one is a compile-time polymorphism?** *[49th Special BCS nipu bhai mcq 313]*  
   (a) Virtual function  
   (b) Operator overloading  
   (c) Function overriding  
   (d) Dynamic binding

### Practice Questions (12)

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

### Polymorphism & Overloading (17)

#### Previous Year Questions (13)

1. **Which of the following operators should be preferred to overload as a global function rather than a member method?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*  
   (a) Postfix ++  
   (b) Comparison Operator  
   (c) Insertion Operator <<  
   (d) Prefix++

2. **A feature of Object oriented programming languages that allows a specific routine to use variables of different types at different times, is called OOP?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Polymorphism

3. **Which of the following operators cannot be overloaded in C/C++ ?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*  
   (a) Bitwise right shift assignment  
   (b) Address of  
   (c) Indirection  
   (d) Structure reference

4. **A function having more than one distinct meaning is called ______ function** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Parameter  
   (খ) Prototype  
   (গ) Overloaded  
   (ঘ) Polymorphism

5. **The feature in object-oriented programming that allows the same operation to be carried out differently, depending on the object, is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. Inheritance  
   b. Polymorphism  
   c. Over functioning  
   d. Overriding

6. **The most common use of ________ in OOP occurs when a parent class reference is used to refer to a child class object.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*  
   a) Polymorphism  
   b) Inheritance  
   d) Encapsulation  
   d) Method overriding

7. **The operator that cannot be overloaded is ________.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) ++  
   B) ()  
   C) ~  
   D) ::

8. **Which functions overloads the ">>" operator?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) gt()  
   B) more()  
   C) ge()  
   D) None of this

9. **Which of the following operator functions cannot be global i.e. must be a member function?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) Conversion operator  
   B) new  
   C) delete  
   D) all of these

10. **What is the process of defining two or more methods within the same class that have same name but different parameters declaration?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 306], [Combined Bank Assistant Programmer 2019 nipu bhai mcq 309], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 316]*  
   A) Method overriding  
   B) Method overloading  
   C) Method hiding  
   D) Method duplicating

11. **Which operator that can be overloaded is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) ++  
   B) ::  
   C) . (dot)  
   D) 0

12. **If same message is passed to objects of several different classes and all of those can respond in a different way, what is this feature called?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   A) Inheritance  
   B) Overloading  
   C) Polymorphism  
   D) Overriding

13. **Overloaded functions are ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. Very long functions that can hardly run  
   b. One function containing another one or more functions inside it  
   c. Two or more functions with same name but different number of parameter or type  
   d. None of above

#### Practice Questions (4)

1. **Function overloading is an example of:** *[nipu bhai mcq clouditorg exam]*  
   (a) Run-time polymorphism  
   (b) Compile-time polymorphism  
   (c) Encapsulation  
   (d) Inheritance

2. **A class that contains at least one pure virtual function is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Abstract class  
   (b) Static class  
   (c) Friend class  
   (d) Final class

3. **Which function overloads the >> operator?** *[nipu bhai mcq clouditorg exam]*  
   (a) gt()  
   (b) more()  
   (c) get()  
   (d) None of these

4. **An overloaded method is one that** *[nipu bhai mcq clouditorg exam]*  
   (a) same name and arguments but different return type  
   (b) different name but same arguments  
   (c) same name with different number/types of parameters  
   (d) None of the above

### Destructors (2)

#### Previous Year Questions (2)

1. **Which of the following is the destructor of class Vehicle?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) *Vehicle()  
   B) ~Vehicle ()  
   C) ~Vehicle (int value)  
   D) *Vehicle (int value)

2. **Which of the following is the destructor for class “vehicle”?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) *vehicle()  
   B) *vehicle (int value)  
   C) ~vehicle()  
   D) ~vehicle (int value)

### Abstract Classes (1)

#### Previous Year Questions (1)

1. **How many instances of an abstract can be created?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) 0  
   B) 1  
   C) 2  
   D) 13

## Inheritance (26)

### Previous Year Questions (13)

1. **Which type of members can't accessed in derived classes of a base class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Private members

2. **When a class serves as base class for many derived classes, the situation is called-** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Polymorphism  
   b) hierarchical inheritance  
   c) Hybrid inheritance  
   d) Multipath inheritance

3. **Which language is not support OOP four Inheritance feature?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) Smaltalk  
   (b) Java  
   (c) C  
   (d) C++

4. **When a class serves as base class for many derived classes, the situation is called:** *[NPCBL (Software) 2023 nipu bhai mcq 297]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) hybrid inheritance  
   (d) multipath inheritance

5. **When a class serves as base class for many derived classes, the situation is called.** *[NPCBL 2023 nipu bhai mcq 304]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) Hybrid inheritance  
   (d) multipath inheritance

6. **Which of the following is correct?** *[Combined 6 Bank Assistant Programmer 2021 nipu bhai mcq 304]*  
   (a) "X extends Y" is correct if and only if X is a class and Y is an interface.  
   (b) "X extends Y" is correct if and only if X is an interface and Y is a class.  
   (c) "X extends Y" is correct if X and Y are either both classes or both interface.  
   (d) "X extends Y" is correct for all combinations of X and Y being classes and/or interfaces

7. **Which is not a feature of JAVA OOP?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 304]*  
   (a) Multiple inheritance  
   (b) Multi-Level inheritance  
   (c) Compile time Polymorphism  
   (d) Runtime Polymorphism

8. **What is default level of inheritance has to be specified in C++?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Public  
   (b) Private  
   (c) Protected  
   (d) Compile time error

9. **A derived class inherits attributes from a-** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) Super Class  
   B) Sub Class  
   C) Inner Class  
   D) Upper Class

10. **How to access the overridden method of base class from the derived class?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   A) Using arrow operator  
   B) Using dot operator  
   C) Using scope resolution operator  
   D) Can't be accessed once overridden

11. **A derived class inherits attributes from a __** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Super Class  
   (b) Sub Class  
   (c) Inner Class  
   (d) Upper Class

12. **Which keyword must be used to inherit a class in Java?** *[ICB Assistant Programmer 2017 nipu bhai mcq 304]*  
   (a) extends  
   (b) super  
   (c) This  
   (d) extent

13. **A class that is inherited in java is called a** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Subclass  
   (b) Superclass  
   (c) Static class  
   (d) Implement class

### Practice Questions (13)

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

11. **Which Feature of OOP illustrated the code reusability?** *[nipu bhai mcq 319]*  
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

## Constructors & Destructors (25)

### Previous Year Questions (10)

1. **Which of the following is true regarding a constructor in Object Oriented Programming?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL (Software) 2023 nipu bhai mcq 297]*  
   a) May consist of a return type  
   b) Does not consist of any return type  
   c) has some return type  
   d) None of the above

2. **A constructor is a special type of-** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Class  
   (b) Field  
   (c) Method  
   (d) Property

3. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 295], [Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) Yes, if return types are different, signature becomes different  
   (b) Yes, because return types can differentiate two functions  
   (c) No, return type can't differentiate two functions  
   (d) No, constructors doesn't have any return type

4. **Public class Test{} what is the prototype of the default constructor?** *[BREB 2019 nipu bhai mcq 297]*  
   (a) Test()  
   (b) Test(Void)  
   (c) public Test()  
   (d) Public Test(Void)

5. **Which of the following is the destructor of class Vehicle?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313]*  
   (a) \*Vehicle0  
   (b) \~Vehicle()  
   (c) \~Vehicle(int value)  
   (d) \*Vehicle(int value)

6. **Object being passed to a copy constructor------** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) Must be passed by reference  
   (b) Must be passed by value  
   (c) Must be passed with integer type  
   (d) Must not be mentioned in parameter list

7. **Which part of a class is invoked when an object is initialized in java?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 316]*  
   A) constructor  
   B) fields  
   C) methods  
   D) class

8. **Which operator is used to declare the destructor in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   A) #  
   B) ~  
   C) @  
   D) $

9. **Object being passed to a copy constructor-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Must be passed by reference  
   B) Must not be mentioned in parameter list  
   C) Must be passed with integer type  
   D) Must be passed by value

10. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Yes, if return types are different, signature becomes different  
   B) Yes, because return types can differentiate two functions  
   C) No, return type can't differentiate two functions  
   D) No, constructors don't have any return type

### Practice Questions (15)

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

12. **Which among the following is not true for copy constructor?** *[nipu bhai mcq 319]*  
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

15. **Which of the following is the destructor for the class Vehicle?** *[nipu bhai mcq clouditorg exam]*  
   (a) \~Vehicle()  
   (b) -Vehicle()  
   (c) \~Vehicle(int value)  
   (d) \*Vehicle(int value)

## Encapsulation & Access Modifiers (17)

### Previous Year Questions (9)

1. **Which of the following does NOT achieve encapsulation?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*  
   (a) Using private access specifier  
   (b) Using classes in object-oriented programming  
   (c) Using getter and setter methods  
   (d) Using global variables

2. **Which variable violates the principle of encapsulation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Global variable

3. **Which of the following is a technique for hiding the internal implementation details of an object?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Encapsulation  
   b) Polymorphism  
   c) Inheritance  
   d) All of the above

4. **What is the characteristic of OOP programming that allows binding data and methods to work as a unit?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. Inheritance  
   b. Encapsulation  
   c. Polymorphism  
   d. Projection

5. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*

6. **Encapsulation object oriented programming এর বৈশিষ্ট্য রক্ষা করে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Inheritance  
   (b) Abstraction  
   (c) Polymorphism  
   (d) Overloading

7. **In C++, the idea to hiding the details of how something is implemented is known as** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 311], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 314]*  
   A) inheritance  
   B) encapsulation  
   C) recursion  
   D) polymorphism

8. **In C++, the idea to hiding the details of how something is implemented is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) inheritance  
   B) polymorphism  
   C) recursion  
   D) encapsulation

9. **In OOP, -------is used to restrict access to certain details of an object** *[49th Special BCS nipu bhai mcq 306]*  
   (a) inheritance  
   (b) Polymorphism  
   (c) abstraction  
   (d) Encapsulation

### Practice Questions (8)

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

## Exception Handling (15)

### Previous Year Questions (8)

1. **The statements that allows you to define a block of code to be tested for exceptions while it is being executed.** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Try-cache

2. **The ________ block used to execute a given set of the statement whether the exception is thrown or not.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) try  
   b) tryif  
   c) finally  
   d) thrown

3. **Java uses a keyword ________ to preface a block of code that is likely to cause an error condition and ‘throw’ an exception.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) throw  
   b) catch  
   c) finally  
   d) try

4. **Which of the following method(s) not included in InputStream class?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) available()  
   b) reset()  
   c) flush()  
   d) close()

5. **Which alternative can replace the throw statement in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) for  
   B) break  
   C) return  
   D) exit

6. **Why do you need to handle exceptions?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) To prevent abnormal termination of program  
   B) To encourage exception prone program  
   C) To avoid syntax errors  
   D) To save memory

7. **Which alternative can replace the throw statement in c++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) for  
   (b) break  
   (c) return  
   (d) exit

8. **Why do we need to handle exceptions?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315]*  
   (a) To prevent abnormal termination of program  
   (b) To encourage exception prone program  
   (c) To avoid syntax errors  
   (d) To save memory

### Practice Questions (7)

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
