<!-- TOC START -->
**Table of Contents** — 7 subtopics · 172 questions

- [Java Programming (72)](#java-programming-72)
- [Polymorphism & Overloading (28)](#polymorphism--overloading-28)
  - [Polymorphism & Overloading (16)](#polymorphism--overloading-16)
  - [Abstract Classes (3)](#abstract-classes-3)
  - [Destructors (2)](#destructors-2)
- [OOP Concepts & Principles (24)](#oop-concepts--principles-24)
- [Inheritance (18)](#inheritance-18)
- [Encapsulation & Access Modifiers (12)](#encapsulation--access-modifiers-12)
- [Constructors & Destructors (10)](#constructors--destructors-10)
- [Exception Handling (8)](#exception-handling-8)

<!-- TOC END -->

---

## Java Programming (72)

1. **Which keyword is used to include classes from another package?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) include  
   (b) import  
   (c) using  
   (d) package

2. **Which Java keyword is used to allocate memory and create a new object?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) class  
   (b) new  
   (c) delete  
   (d) malloc

3. **Which command is used for a single-line comment in Java?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) / Comment \\\*/  
   (b) // Comment  
   (c) \<!- Comment -->  
   (d) # Comment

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

5. **Read the following statement in a Java program that compiles and executes-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 909]*  
   **submarine.dive (depth); What can you say for sure?**  
   (a) depth must be an int  
   (b) dive must be the name of an instance field  
   (c) dive must be a method  
   (d) submarine must be the name of a class

6. **What type of variable should be used to store data that is important throughout an object's lifespan?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) A reference variable  
   (b) A method variable  
   (c) An instance variable  
   (d) A parameter variable

7. **A collection of objects that use common structure and a common behavior is knownas-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

8. **Read the following statement in a Java program that compiles and executes: submarine.dive(depth); What can you say for sure?[ জাভা প্রোগ্রামের submarine.dive(depth); স্টেটমেন্টটি থেকে আপনি নিশ্চিতভাবে কী বলতে পারেন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 512]]*  
   (a) depth must be an int  
   (b) dive must be the name of an instance field  
   (c) dive must be a method  
   (d) submarine must be the name of a class

9. **What type of variable should be used to store data that is important throughout an object’s life span?[ একটি অবজেক্টের জীবনকাল জুড়ে গুরুত্বপূর্ণ ডেটা সংরক্ষণ করতে কোন ধরনের ভেরিয়েবল ব্যবহার করা উচিত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 504]]*  
   (a) A reference variable  
   (b) A method variable  
   (c) An instance variable  
   (d) A parameter variable

10. **Which of the following statements about abstract classes and interfaces in Java is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) An abstract class can implement multiple interfaces.  
   b) An interface can have concrete methods (methods with a body).  
   c) An abstract class cannot have any method implementations.  
   d) A class can extend multiple abstract classes.

11. **Which of the following correctly describes the meaning of "Class", "&&", and "&" in Java?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Class is a keyword to define a new class; && is a bitwise AND operator; & is a logical AND operator.  
   b) Class is used to create objects; && is a bitwise OR operator; & is a logical OR operator.  
   c) Class is used to create objects; && is a logical OR operator; & is a bitwise OR operator.  
   d) Class is a keyword to define a new class; && is a logical AND operator; & is a bitwise AND operator.

12. **What is Java's machine code?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Java source code is directly executed by the CPU.  
   b) Java source code is compiled into platform-specific machine code by the Java compiler.  
   c) Java source code is compiled into assembly code, which is then executed by the CPU.  
   d) Java source code is compiled into bytecode, which is interpreted or compiled to native machine code by the Java Virtual Machine (JVM).

13. **What is the output of this Java program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 154 (ET: DU)]*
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

14. **Interfaces in Java are meant to be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   a) Extended  
   b) Implemented  
   c) Overridden  
   d) Used by creating object

15. **What is the output of this Java program? [ নিচের Java প্রোগ্রামটির আউটপুট কী হবে? ] class Test \{

    int i = 1;

\}

public class main\{

    public static void main(String args[]) \{

        Test t ;

        System.out.println(t.i);

    \}

\}** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 346]]*
   a) The program will cause an runtime exception because the variable “i” was not initialized.
   b) The program will cause an compile error because the object “t” was not initialized.
   c) 0
   d) A garbage value

16. **Interfaces in Java are meant to be— [ জাভাতে ইন্টারফেস (Interfaces) ব্যবহারের উদ্দেশ্য কী? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 346]]*  
   (a) Extended  
   (b) Implemented  
   (c) Overridden  
   (d) Used by creating object

17. **What are the inbuit classes?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*  
   **Ans:** Predefined Method

18. **What is syntax for call static method in class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** class name, Method name

19. **What does runFinalize() do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** The runFinalization() method is a part of the Runtime class, and its purpose is to trigger the execution of the finalization methods of any objects that are awaiting finalization. Its sentence structure is as follows: public void runFinalization()

20. **What is the result of compiling and running the following code?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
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

21. **The number of values a function can return at a time?** *[NPCBL (Software) 2023 nipu bhai mcq 297], [nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) more than 2

22. **Find the correct output: System.out.print('D' + 'E'+ 'F');** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) 137  
   b) DEF  
   c) 207  
   d) DEF

23. **Find the output of the following code:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*
   ```java
   int a=15, b=15;
   if((a-100) == (b-a)) System.out.print(b+a) ;
   else System.out.print(b-a) ;
   ```
   a) 100  
   b) 200  
   c) 0  
   d) 3

24. **Java Virtual Machine is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) Acts as a full-fledged hypervisor  
   (b) Converts bytecodes to Operating System dependent code  
   (c) Is known as the Compiler of Java programming language  
   (d) Manages system memory and provides a portable execution environment for Java-bases applications

25. **What is the output of this Java program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*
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

26. **Which of the following is not a method of the Thread class?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [nipu bhai mcq clouditorg exam], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   a. sleep (long msec)  
   b. stop()  
   c. go()  
   d. yield()

27. **What will be the output of the following Java program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*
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

28. **Converting a primitive type data into its corresponding wrapper class object instance is called-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943]*  
   a. Boxing  
   b. Wrapping  
   c. Instantiation  
   d. Auto boxing

29. **Which of the following statements is correct regarding abstract classes?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
   a. An abstract class cannot be extended  
   b. A subclass of a non-abstract superclass cannot be abstract  
   c. A subclass can override a concreate method in a superclass to declare it abstract  
   d. An abstract class cannot be used as a data type

30. **What is the output of this Java program?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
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

31. **Which of the following statements is/are true about Inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   i) Private methods are final  
   ii) Protected methods are final  
   iii) Private methods cannot be overridden  
   iv) Protected members of a class are accessible by inherited classes of another package  
   a) i, iii and iv  
   b) i and iii only  
   c) ii, iii and iv  
   d) ii and iv only

32. **Which of the following statements is not true for Java Language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   a) The number 1 can be used instead of the keyword ‘true’  
   b) Trying to store a fraction value in an ‘int’ datatype causes compile error  
   c) Static members of a class can be accessed without creating objects of that class  
   d) If not specified otherwise, the initial value of an integer variable is 0

33. **Which information is not correct for any constructor of a java class?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   a) Constructor is not inherited  
   b) Constructor has no return type  
   c) Constructor can be final  
   d) Constructor can be overloaded

34. **Which of the followings can be used in a Java Server Page (JSP) page?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   a) HTML  
   b) AJAX  
   c) JSTL  
   d) All of the above

35. **Find the output of following Java code line: System.out.println (math.floor (-7.4)** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) -7  
   B) -7.4  
   C) -8  
   D) -7.2

36. **In Java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) class  
   B) scanf  
   C) print  
   D) None of these

37. **Which of the following is a valid declaration to create an object of class Box?** *[Combined Bank Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

38. **Which of the following format is a correct format for declaration of function?** *[Combined Bank Assistant Programmer 2019 nipu bhai mcq 298], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 316]*  
   (a) return-type function-name(argument type);  
   (b) return-type function-name(argument type){}  
   (c) return-type (argument type) function-name;  
   (d) return-type {} function-name

39. **In Java, which operator is used to create an object** *[Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 311], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 314]*  
   (a) class  
   (b) scanf  
   (c) print  
   (d) None of these

40. **Which of the following is not an operator in Java?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   A) instanceof  
   B) sizeof  
   C) new  
   D) All of this

41. **Find the output of following Java code line:** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   ```java
   System.out.println(math.floor(-7.4)
   ```

   (a) -7  
   (b) -7.4  
   (c) -8  
   (d) -7.2

42. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) Package defines a namespace in which classes are stored  
   (b) A package can contain other packages within  
   (c) Java uses file system directories to store packages  
   (d) A package can be renamed without renaming the directory, in which the classes are stored

43. **Which keyword must be used to inherit class in java?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) extends  
   B) super  
   C) this  
   D) extend

44. **A class that is inherited in java is called a ________.** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) sub class  
   B) super class  
   C) state class  
   D) implement class

45. **In java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) None of above

46. **In java, which one will be used for comprising whether the two String object str1 and str2 are same?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) str1=str2  
   B) str1.equalsIgnoreCase(str2)  
   C) str1==str2  
   D) All of above

47. **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   A) Array  
   B) Stack  
   C) Queue  
   D) Tree

48. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) Package defines a namespace in which classes are stored  
   B) A package can contain other packages within  
   C) A package can be renamed without renaming the directory, in which the classes are stored  
   D) Java uses file system directories to store packages

49. **Which component is used to compile, debug and execute in Java program?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) JVM  
   B) JDK  
   C) JIT  
   D) JRE

50. **int C=10; System.out.println(C--); gives a output of-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) 10  
   B) 11  
   C) 9  
   D) 8

51. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Dynamic  
   (b) const  
   (c) a and b  
   (d) none of the mentioned

52. **Multi Threaded programs are ----------------** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Lesser prone to deadlocks  
   (b) more porn to deadlocks  
   (c) not at all prone to deadlock  
   (d) always results in deadlocks

53. **Which of the following is a valid declaration titan object of class Box?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

54. **What is the value of d after this line of code has been executed?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025], [ICB Assistant Programmer 2017 nipu bhai mcq 1032]*
   ```java
   double d = Math.round(2.5 + Math.random());
   ```

   (a) 2  
   (b) 2.5  
   (c) 3  
   (d) 4

55. **In java, which operator is used to create an object?** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   A) class  
   B) scanf  
   C) print  
   D) None

56. **Which of the following produce an answer that is closest in value to a double, d, while not being greater than d?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 229 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) (int.Math.min(d))  
   B) (int.Math.max(d))  
   C) int.Math.abs(d))  
   D) (int).Math.floor(d))

57. **Which component is used to compile, Debug and execute java program?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) JVM  
   (b) JDK  
   (c) JIT  
   (d) JRE

58. **What is the output of the following Java code?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*
   ```java
   int C = 10;
   System.out.println(C--);
   ```

   (a) 10  
   (b) 11  
   (c) 9  
   (d) 8

59. **Which one of these interfaces is implemented by thread class?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) Set  
   B) Connections  
   C) Runnable  
   D) None of above

60. **Which of the keywords can be used in a subclass to call the constructor of superclass?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 315], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   A) Extent  
   B) Extends  
   C) Super  
   D) This

61. **Multiple inheritances in Java can be implemented using which of the following?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) Interfaces  
   B) Multithreading  
   C) Protected methods  
   D) Private methods

62. **Which of the following is a valid declaration of an object of class Box?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) Box obj = new Box();  
   B) Box obj = new Box;  
   C) obj = new Box();  
   D) new Box obj;

63. **Source code is a(an) ----------------** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) Program  
   (b) List of commands  
   (c) Source of variables  
   (d) Explanation of the algorithm

64. **In Java, which operator is used to create an object ---** *[ICB Assistant Programmer 2017 nipu bhai mcq 295], [ICB Assistant Programmer 2017 nipu bhai mcq 298]*  
   (a) class  
   (b) new  
   (c) print  
   (d) None of the above

65. **In Java, which one is used to check whether the two String objects str1 and str2 are the same?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) str1 == str2  
   (b) str1.equalsIgnoreCase(str2)  
   (c) str1 == str2  
   (d) All of the above

66. **A class that is inherited in java is called a ________.** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) Subclass  
   B) Super class  
   C) Static class  
   D) Implement class

67. **In Java, which operator is used to create an object-** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Class  
   B) scanf  
   C) Print  
   D) none of them

68. **In Java, which operator is used to create an object?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) New

69. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) floor ()  
   (b) ceil()  
   (c) both  
   (d) None

70. **Java source code is compiled into ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) Source Code  
   B) Byte Code  
   C) Object  
   D) .exe

71. **Which one of these lists contains only Java programming language keywords?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. class, if, void, long, int, continue  
   b. goto, instanceof, native, finally, default, throws  
   c. try, virtual, throw, final, volatile, transient  
   d. strictfp, constant, super, implements, do

72. **Which method must be defined by a class implementing java.lang.Runnable interface?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. void run()  
   b. public void run()  
   c. public void start()  
   d. void run(int priority)

## Polymorphism & Overloading (28)

1. **Defining multiple methods within the same class containing identical names but different parameter structures is a validation of:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 303], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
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

4. **Which functions overload the >> operator?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 314], [nipu bhai mcq clouditorg exam]*  
   (a) gt()  
   (b) more()  
   (c) ge()  
   (d) None of this

5. **The operator that cannot be overloaded is ---** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) ++  
   (b) ()  
   (c) \~  
   (d) ::

6. **Which of the following operator functions cannot be global i.e must be a member function?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) Conversion operator  
   (b) new  
   (c) delete  
   (d) all of these

7. **Which one is a compile-time polymorphism?** *[49th Special BCS nipu bhai mcq 313], [49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) Virtual function  
   (b) Operator overloading  
   (c) Function overriding  
   (d) Dynamic binding

### Polymorphism & Overloading (16)

1. **Which OOP concept allows the same interface or method call to exhibit different behavior depending on the actual object?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Encapsulation only  
   (b) Serialization  
   (c) Polymorphism  
   (d) Tokenization

2. **In Java, which keyword prevents a method from being overridden?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) const  
   (b) final  
   (c) static  
   (d) synchronized

3. **Which of the following operators should be preferred to overload as a global function rather than a member method?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) Postfix ++  
   (b) Comparison Operator  
   (c) Insertion Operator <<  
   (d) Prefix++

4. **A feature of Object oriented programming languages that allows a specific routine to use variables of different types at different times, is called OOP?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  
   **Ans:** Polymorphism

5. **Which of the following operators cannot be overloaded in C/C++ ?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*  
   (a) Bitwise right shift assignment  
   (b) Address of  
   (c) Indirection  
   (d) Structure reference

6. **A function having more than one distinct meaning is called ______ function** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Parameter  
   (খ) Prototype  
   (গ) Overloaded  
   (ঘ) Polymorphism

7. **The feature in object-oriented programming that allows the same operation to be carried out differently, depending on the object, is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [nipu bhai mcq clouditorg exam], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
   a. Inheritance  
   b. Polymorphism  
   c. Over functioning  
   d. Overriding

8. **The most common use of ________ in OOP occurs when a parent class reference is used to refer to a child class object.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*  
   a) Polymorphism  
   b) Inheritance  
   d) Encapsulation  
   d) Method overriding

9. **The operator that cannot be overloaded is ________.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) ++  
   B) ()  
   C) ~  
   D) ::

10. **Which of the following operator functions cannot be global i.e. must be a member function?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) Conversion operator  
   B) new  
   C) delete  
   D) all of these

11. **What is the process of defining two or more methods within the same class that have same name but different parameters declaration?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 306], [Combined Bank Assistant Programmer 2019 nipu bhai mcq 309], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 316], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) Method overriding  
   B) Method overloading  
   C) Method hiding  
   D) Method duplicating

12. **Which functions overloads the ">>" operator?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017]*  
   A) gt()  
   B) more()  
   C) ge()  
   D) None of this

13. **Which operator that can be overloaded is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) ++  
   B) ::  
   C) . (dot)  
   D) 0

14. **If same message is passed to objects of several different classes and all of those can respond in a different way, what is this feature called?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   A) Inheritance  
   B) Overloading  
   C) Polymorphism  
   D) Overriding

15. **Which of the following operators can be overloaded?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) ++  
   (b) ::  
   (c) ~  
   (d) ()

16. **Overloaded functions are ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. Very long functions that can hardly run  
   b. One function containing another one or more functions inside it  
   c. Two or more functions with same name but different number of parameter or type  
   d. None of above

### Abstract Classes (3)

1. **Which one describes a pure virtual function in C++ ?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) virtual void f() = 0;  
   (b) virtual void f();  
   (c) void f() = 0 ;  
   (d) pure virtual f();

2. **How many instances of an abstract can be created?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) 0  
   B) 1  
   C) 2  
   D) 13

3. **How many instances of an abstract class can be created?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) 3

### Destructors (2)

1. **Which of the following is the destructor of class Vehicle?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   A) *Vehicle()  
   B) ~Vehicle ()  
   C) ~Vehicle (int value)  
   D) *Vehicle (int value)

2. **Which of the following is the destructor for class “vehicle”?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) *vehicle()  
   B) *vehicle (int value)  
   C) ~vehicle()  
   D) ~vehicle (int value)

## OOP Concepts & Principles (24)

1. **"A class should have only one reason to change" describes:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Single Responsibility Principle  
   (b) Open/Closed Principle  
   (c) Liskov Substitution Principle  
   (d) Interface Segregation Principle

2. **Each time a new discount type is added, developers edit an existing if-else chain in Pricing Service. Which principle is mainly violated?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Liskov Substitution  
   (b) Interface Segregation  
   (c) DRY  
   (d) Open/Closed

3. **Which of the following is NOT an object-oriented programming principle?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Encapsulation  
   (b) Inheritance generally  
   (c) Polymorphism  
   (d) Compilation

4. **An object is an instance of a:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Method  
   (b) Variable  
   (c) Class  
   (d) Package

5. **Object-Oriented Programming (OOP) is based on:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Functions only  
   (b) Objects and Classes  
   (c) Variables only  
   (d) Database Tables

6. **OOP stands for** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Object Oriented Programming  
   (b) Open office Protocol  
   (c) Object Operating Program  
   (d) Output Oriented Process

7. **Which of the following is an appropriate definition of structured programming?** *[Senior Officer (IT) 2025 nipu bhai mcq 292], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) Breaking a program into modules that perform distinct functions.  
   (b) Writing all code as a single sequence without procedures.  
   (c) Implementing recursion exclusively instead of iteration.  
   (d) Using dynamic binding between data and functions.

8. **The class in C + + contains:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) data only  
   (b) function only  
   (c) data and function both  
   (d) None of the above

9. **We have a library and library has number of books. Each book has a title, an ISBN number, and an author. You are asked to design a software system for managing a library. The system should be able to keep track of the total number of books in the library and the number of books that have been borrowed.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 383]]*

10. **What are inbuilt classes?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

11. **What is the syntax for calling a static method of a class?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

12. **Which of the following is not property of the Object Oriented Programming Concept?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Encapsulation  
   b) Inheritance  
   c) Exception  
   d) Abstraction

13. **Which of the following modifiers cannot be applied to a method in C++?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Protected  
   (খ) Private  
   (গ) Public  
   (ঘ) Abstract

14. **Which is not the feature of JAVA OOP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) Multiple Inheritance  
   b) Multi-level inheritance  
   c) Compile time Polymorphism  
   d) Runtime Polymorphism

15. **Object Oriented programming এর বৈশিষ্ট্য কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   A) Polymorphism  
   B) Friend function  
   C) Structure  
   D) Loop

16. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*  
   A) Inheritance  
   B) Abstraction  
   C) Polymorphism  
   D) Overloading

17. **Which one is pure object-oriented language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) C++  
   B) C+  
   C) Java  
   D) None

18. **Which one is pure object oriented language?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 295], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 311], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 314]*  
   (a) C++  
   (b) C+  
   (c) JAVA  
   (d) None

19. **Which of the following provides a programmer with the facility of using object of a class inside other classes?** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 314], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) Inheritance  
   B) Abstraction  
   C) Encapsulation  
   D) Composition

20. **Which is not feature of object-oriented programming?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) inheritance  
   B) recursion  
   C) encapsulation  
   D) abstraction

21. **Which is not a feature of object-oriented programming?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) Inheritance  
   B) Encapsulation  
   C) Recursion  
   B) Abstraction

22. **Which is the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

23. **Which one of the following is the core property of Object-Oriented Programming?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Encapsulation, inheritance  
   B) Encapsulation, Object  
   C) polymorphism, overloading  
   D) Encapsulation, polymorphism and inheritance

24. **In object Oriented Programming, a property can be accessed from ________** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Anywhere the project  
   B) Only from its own class  
   C) Parent class  
   D) Child class

## Inheritance (18)

1. **Which OOP concept allows a subclass to provide its own implementation of a method inherited from a superclass?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) Encapsulation  
   (b) Method overriding  
   (c) Method overloading  
   (d) Data abstraction

2. **(b) Class C has some features. Class D uses all features of Class C and has some extra features of its own. Identify the concept used here in Object-Oriented Programming (OOP) and explain with an example.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 230]]*

3. **Which type of members can't accessed in derived classes of a base class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Private members

4. **Which type of members of a base class cannot be accessed in its derived classes?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

5. **Which language is not support OOP four Inheritance feature?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) Smaltalk  
   (b) Java  
   (c) C  
   (d) C++

6. **When a class serves as base class for many derived classes, the situation is called:** *[NPCBL (Software) 2023 nipu bhai mcq 297]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) hybrid inheritance  
   (d) multipath inheritance

7. **When a class serves as base class for many derived classes, the situation is called.** *[NPCBL 2023 nipu bhai mcq 304]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) Hybrid inheritance  
   (d) multipath inheritance

8. **When a class serves as base class for many derived classes, the situation is called-** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Polymorphism  
   b) hierarchical inheritance  
   c) Hybrid inheritance  
   d) Multipath inheritance

9. **Which of the following is correct?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   a. “X extends Y” is correct if and only if X is a class and Y is an interface  
   b. “X extends Y” is correct if and only if X is an interface and Y is a class  
   c. “X extends Y” is correct if X and Y are either both classes or both interfaces  
   d. “X extends Y” is correct for all combinations of X and Y being classes and/or interfaces

10. **Which of the following is correct?** *[Combined 6 Bank Assistant Programmer 2021 nipu bhai mcq 304]*  
   (a) "X extends Y" is correct if and only if X is a class and Y is an interface.  
   (b) "X extends Y" is correct if and only if X is an interface and Y is a class.  
   (c) "X extends Y" is correct if X and Y are either both classes or both interface.  
   (d) "X extends Y" is correct for all combinations of X and Y being classes and/or interfaces

11. **Which of the following statements is/are true about inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*
   - (1) Private methods are final.
   - (2) Protected methods are final.
   - (3) Private methods cannot be overridden.
   - (4) Protected members of a class are accessible by inherited classes of another package.

   (a) 1, 3, 4  
   (b) 1, 3  
   (c) 2, 3, 4  
   (d) 2, 4

12. **Which is not a feature of JAVA OOP?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 304], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   (a) Multiple inheritance  
   (b) Multi-Level inheritance  
   (c) Compile time Polymorphism  
   (d) Runtime Polymorphism

13. **What is default level of inheritance has to be specified in C++?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Public  
   (b) Private  
   (c) Protected  
   (d) Compile time error

14. **A derived class inherits attributes from a __** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Super Class  
   (b) Sub Class  
   (c) Inner Class  
   (d) Upper Class

15. **A derived class inherits attributes from a-** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) Super Class  
   B) Sub Class  
   C) Inner Class  
   D) Upper Class

16. **How to access the overridden method of base class from the derived class?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) Using arrow operator  
   B) Using dot operator  
   C) Using scope resolution operator  
   D) Can't be accessed once overridden

17. **Which keyword must be used to inherit a class in Java?** *[ICB Assistant Programmer 2017 nipu bhai mcq 304], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) extends  
   (b) super  
   (c) This  
   (d) extent

18. **A class that is inherited in java is called a** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Subclass  
   (b) Superclass  
   (c) Static class  
   (d) Implement class

## Encapsulation & Access Modifiers (12)

1. **Wrapping data and its related functionality into a single entity is known as** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   (a) Abstraction  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Modularity

2. **Which one corresponds to binding data and code together?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Encapsulation  
   (d) Inheritance

3. **Which of the following does NOT achieve encapsulation?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) Using private access specifier  
   (b) Using classes in object-oriented programming  
   (c) Using getter and setter methods  
   (d) Using global variables

4. **Which variable violates the principle of encapsulation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Global variable

5. **Which variable violates the principle of encapsulation?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

6. **Which of the following is a technique for hiding the internal implementation details of an object?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Encapsulation  
   b) Polymorphism  
   c) Inheritance  
   d) All of the above

7. **What is the characteristic of OOP programming that allows binding data and methods to work as a unit?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. Inheritance  
   b. Encapsulation  
   c. Polymorphism  
   d. Projection

8. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*

9. **Encapsulation object oriented programming এর বৈশিষ্ট্য রক্ষা করে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Inheritance  
   (b) Abstraction  
   (c) Polymorphism  
   (d) Overloading

10. **In C++, the idea to hiding the details of how something is implemented is known as** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 311], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 314]*  
   A) inheritance  
   B) encapsulation  
   C) recursion  
   D) polymorphism

11. **In C++, the idea to hiding the details of how something is implemented is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) inheritance  
   B) polymorphism  
   C) recursion  
   D) encapsulation

12. **In OOP, -------is used to restrict access to certain details of an object** *[49th Special BCS nipu bhai mcq 306], [49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) inheritance  
   (b) Polymorphism  
   (c) abstraction  
   (d) Encapsulation

## Constructors & Destructors (10)

1. **Which of the following is true regarding a constructor in Object Oriented Programming?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL (Software) 2023 nipu bhai mcq 297], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) May consist of a return type  
   b) Does not consist of any return type  
   c) has some return type  
   d) None of the above

2. **A constructor is a special type of-** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Class  
   (b) Field  
   (c) Method  
   (d) Property

3. **Public class Test{} what is the prototype of the default constructor?** *[BREB 2019 nipu bhai mcq 297]*  
   (a) Test()  
   (b) Test(Void)  
   (c) public Test()  
   (d) Public Test(Void)

4. **Which of the following is the destructor of class Vehicle?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam]*  
   (a) \*Vehicle0  
   (b) \~Vehicle()  
   (c) \~Vehicle(int value)  
   (d) \*Vehicle(int value)

5. **Object being passed to a copy constructor------** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) Must be passed by reference  
   (b) Must be passed by value  
   (c) Must be passed with integer type  
   (d) Must not be mentioned in parameter list

6. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 295], [Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) Yes, if return types are different, signature becomes different  
   (b) Yes, because return types can differentiate two functions  
   (c) No, return type can't differentiate two functions  
   (d) No, constructors doesn't have any return type

7. **Which part of a class is invoked when an object is initialized in java?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 316]*  
   A) constructor  
   B) fields  
   C) methods  
   D) class

8. **Object being passed to a copy constructor-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Must be passed by reference  
   B) Must not be mentioned in parameter list  
   C) Must be passed with integer type  
   D) Must be passed by value

9. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Yes, if return types are different, signature becomes different  
   B) Yes, because return types can differentiate two functions  
   C) No, return type can't differentiate two functions  
   D) No, constructors don't have any return type

10. **Which operator is used to declare the destructor in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) #  
   B) ~  
   C) @  
   D) $

## Exception Handling (8)

1. **The statements that allows you to define a block of code to be tested for exceptions while it is being executed.** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  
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

5. **Why do you need to handle exceptions?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) To prevent abnormal termination of program  
   B) To encourage exception prone program  
   C) To avoid syntax errors  
   D) To save memory

6. **Which alternative can replace the throw statement in c++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) for  
   (b) break  
   (c) return  
   (d) exit

7. **Which alternative can replace the throw statement in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) for  
   B) break  
   C) return  
   D) exit

8. **Why do we need to handle exceptions?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) To prevent abnormal termination of program  
   (b) To encourage exception prone program  
   (c) To avoid syntax errors  
   (d) To save memory
