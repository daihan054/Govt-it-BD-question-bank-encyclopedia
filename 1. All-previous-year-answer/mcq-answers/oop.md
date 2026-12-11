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

   answer: b — import  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) import.** In Java, the `import` keyword brings a class or a whole package from another package into your file, so you can use the short class name.

   A *package* is a folder-like group of related classes, for example `java.util`. When your class needs a class from another package, you write an `import` statement at the top of the file, after the `package` line and before the class:

   ```java
   import java.util.Scanner;   // one class
   import java.util.*;         // every class of java.util
   ```

   Without the import you must write the full name every time, such as `java.util.Scanner sc = new java.util.Scanner(System.in);`.

   **Why the other options are wrong:**
   - (a) `include` is not a Java keyword. C and C++ use `#include` to paste a header file.
   - (c) `using` is the C# (and C++) keyword for namespaces, not Java.
   - (d) `package` declares which package the *current* file belongs to. It does not bring in other classes.

   **Remember for the exam:**
   - `java.lang` (String, Math, System, Object) is imported automatically.
   - `import static java.lang.Math.*;` imports static members, so you can write `sqrt(4)`.
   - Order in a file: `package` → `import` → class.
   - `import pkg.*;` does not import sub-packages.

   </details>

2. **Which Java keyword is used to allocate memory and create a new object?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) class  
   (b) new  
   (c) delete  
   (d) malloc

   answer: b — new  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) new.** The `new` keyword asks the JVM for memory on the heap, creates the object, runs its constructor and returns a reference to it.

   ```java
   Student s = new Student();   // memory allocated + constructor called
   ```

   The *heap* is the memory area where Java keeps all objects. The variable `s` only holds a *reference* (an address) to that object. Java has no keyword to free memory; the *garbage collector* removes an object automatically when no reference points to it any more.

   **Why the other options are wrong:**
   - (a) `class` defines a new type (a blueprint). It does not create an object.
   - (c) `delete` is a C++ operator to free memory. Java has no `delete` keyword.
   - (d) `malloc()` is a C library function for dynamic memory. Java does not use it.

   **Remember for the exam:**

   | Language | Allocate | Free |
   |---|---|---|
   | C | `malloc()`, `calloc()` | `free()` |
   | C++ | `new` | `delete` |
   | Java | `new` | garbage collector (automatic) |

   - Objects live on the heap; local variables and references live on the stack.
   - `System.gc()` only *requests* garbage collection; it does not force it.

   </details>

3. **Which command is used for a single-line comment in Java?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) / Comment \\\*/  
   (b) // Comment  
   (c) \<!- Comment -->  
   (d) # Comment

   answer: b — // Comment  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) // Comment.** In Java, `//` starts a single-line comment. The compiler ignores everything from `//` to the end of that line.

   A *comment* is a note for human readers. It is not compiled into the program. Java has three kinds of comment:

   ```java
   // single-line comment

   /* multi-line comment
      can span many lines */

   /** documentation comment, read by the javadoc tool */
   ```

   **Why the other options are wrong:**
   - (a) `/* ... */` is the multi-line comment, not the single-line one (the option is also printed in a broken form).
   - (c) `<!-- ... -->` is an HTML/XML comment.
   - (d) `#` starts a comment in Python, shell scripts and similar languages, not in Java.

   **Remember for the exam:**

   | Language | Single-line | Multi-line |
   |---|---|---|
   | Java, C, C++, C#, JavaScript | `//` | `/* */` |
   | Python | `#` | `''' '''` or `""" """` (string used as comment) |
   | HTML | none | `<!-- -->` |
   | SQL | `--` | `/* */` |

   - `/** */` comments are used by `javadoc` to build API documentation.

   </details>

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

   answer: c — It fails whenever the array a contains only negative numbers.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) It fails whenever the array a contains only negative numbers.** The variable `max` starts at `0`. If every element is negative, no element is bigger than 0, so `max` never changes and the method wrongly returns 0.

   Let us trace it. I compiled and ran the method with four test arrays:

   | Input array | Real maximum | Method returns | Correct? |
   |---|---|---|---|
   | `{3, 0, 2}` (contains 0) | 3 | 3 | yes |
   | `{-3, 5, 2}` (contains a negative) | 5 | 5 | yes |
   | `{-3, -5, -2}` (only negatives) | -2 | 0 | **no** |
   | `{9, 5, 2}` (first is largest) | 9 | 9 | yes |

   The bug is the starting value. A correct version starts from the first element:

   ```java
   int max = a[0];
   for (int i = 1; i < a.length; i++)
       if (a[i] > max) max = a[i];
   ```

   **Why the other options are wrong:**
   - (a) A 0 in the array does no harm; any positive element still beats 0.
   - (b) One negative number does no harm if some element is positive (or zero).
   - (d) If the first element is largest, `a[0] > 0` (when positive) sets `max` correctly.

   **Remember for the exam:**
   - To find a maximum, start with `a[0]` or `Integer.MIN_VALUE`, never 0.
   - To find a minimum, start with `a[0]` or `Integer.MAX_VALUE`.
   - Edge cases to test any loop: all negatives, empty array, one element, duplicates.

   </details>

5. **Read the following statement in a Java program that compiles and executes-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 909]*  
   **submarine.dive (depth); What can you say for sure?**  
   (a) depth must be an int  
   (b) dive must be the name of an instance field  
   (c) dive must be a method  
   (d) submarine must be the name of a class

   answer: c — dive must be a method  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) dive must be a method.** In Java, a name followed by parentheses with arguments, like `dive(depth)`, is always a method call. Fields never take arguments.

   In the statement `submarine.dive(depth);` we only know the shape *something.method(argument)*. Look at what each part could be:

   - `submarine` could be an object reference (a variable) calling an instance method, **or** a class name calling a static method. Both compile.
   - `depth` can be any type that the method's parameter accepts: `int`, `double`, `long`, an object, and so on.
   - `dive` is followed by `( )`, so it **must** be a method.

   **Why the other options are wrong:**
   - (a) `depth` could also be a `double`, `short`, `Integer` or any type the method accepts.
   - (b) An instance field is read without parentheses, e.g. `submarine.speed`. You cannot pass an argument to a field.
   - (d) `submarine` may be a variable holding an object, not necessarily a class name. By Java naming convention a class name would start with a capital letter (`Submarine`).

   **Remember for the exam:**
   - `obj.name` → field access; `obj.name(...)` → method call.
   - Static method: `ClassName.method()`; instance method: `objectRef.method()`.
   - Java naming convention: classes `PascalCase`, methods and variables `camelCase`, constants `UPPER_CASE`.

   </details>

6. **What type of variable should be used to store data that is important throughout an object's lifespan?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) A reference variable  
   (b) A method variable  
   (c) An instance variable  
   (d) A parameter variable

   answer: c — An instance variable  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) An instance variable.** An instance variable is declared inside the class but outside any method. It is created when the object is created and lives as long as the object lives.

   Every object gets its own copy of each instance variable, and the values stay there between method calls. So data that the object needs for its whole life, such as a bank account's `balance`, should be an instance variable.

   ```java
   class Account {
       double balance;            // instance variable: lives with the object
       void deposit(double amt) { // amt: parameter, dies when method ends
           double fee = 0;        // local (method) variable, dies when method ends
           balance += amt - fee;
       }
   }
   ```

   **Why the other options are wrong:**
   - (a) A reference variable is any variable that holds an object address; it can be local or a field, so the term says nothing about lifetime.
   - (b) A method (local) variable is created when the method starts and destroyed when it returns.
   - (d) A parameter variable also exists only while its method is running.

   **Remember for the exam:**

   | Variable | Declared | Lifetime | Default value? |
   |---|---|---|---|
   | Local | inside a method/block | until the method/block ends | no, must be initialized |
   | Instance | in class, no `static` | as long as the object | yes (0, false, null) |
   | Class (static) | in class, with `static` | as long as the class is loaded | yes; one copy shared by all objects |

   </details>

7. **A collection of objects that use common structure and a common behavior is knownas-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

   answer: d — Class  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Class.** A class is a group of objects that share the same structure (attributes) and the same behaviour (methods). It is the blueprint; each object is one thing built from it.

   This is Grady Booch's classic definition: "A class is a set of objects that share a common structure and a common behavior." For example, the class `Dog` defines that every dog has a `breed` and `age` and can `bark()`. Each real dog, such as `tommy` or `bruno`, is an object of that class with its own values.

   ![A Dog class shown as a blueprint with attributes and behaviours, and several dog objects created from it](images/oop-class-blueprint-object-instance-dog.webp)
   *Figure: One class (blueprint) and the objects (instances) created from it. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) An object is a single member of the class, not the whole collection.
   - (b) An entity is a database (ER-model) term for a real-world thing; it is not the OOP name for this group.
   - (c) An instance is just another word for one object of a class.

   **Remember for the exam:**
   - Class = logical template, uses no memory for data until objects are made.
   - Object = instance of a class; has *state* (field values), *behaviour* (methods) and *identity*.
   - Creating an object from a class is called *instantiation*.
   - Four pillars of OOP: encapsulation, abstraction, inheritance, polymorphism.

   </details>

8. **Read the following statement in a Java program that compiles and executes: submarine.dive(depth); What can you say for sure?[ জাভা প্রোগ্রামের submarine.dive(depth); স্টেটমেন্টটি থেকে আপনি নিশ্চিতভাবে কী বলতে পারেন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 512]]*  
   (a) depth must be an int  
   (b) dive must be the name of an instance field  
   (c) dive must be a method  
   (d) submarine must be the name of a class

   answer: c — dive must be a method  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) dive must be a method.** In Java, a name followed by parentheses with arguments, like `dive(depth)`, is always a method call.

   A **method** is a block of code inside a class that does a job and can take inputs called *arguments*. The statement `submarine.dive(depth);` has three parts:

   - `submarine` — something on which a method can be called,
   - `.` — the member-access operator,
   - `dive(depth)` — a call to the method `dive` with one argument, `depth`.

   Fields (variables inside a class) are never followed by `( )`, so the parentheses prove that `dive` is a method. Nothing else is certain:

   ```java
   class Submarine {
       void dive(double depth) { }        // depth could be double
       static void dive2(int d) { }
   }
   Submarine submarine = new Submarine(); // submarine is a variable here
   submarine.dive(50);                    // an int argument also works
   ```

   **Why the other options are wrong**

   - (a) depth must be an int — the parameter could be `double`, `long`, `Integer`, a `String`, or any type the method accepts.
   - (b) dive must be the name of an instance field — a field cannot be called with `( )`.
   - (d) submarine must be the name of a class — it could be a class (calling a static method) **or** a reference variable holding an object. By Java naming convention a lowercase name is usually a variable.

   **Remember for the exam**

   - `name(...)` → method call; `name` without `( )` → field or variable.
   - `ClassName.method()` → usually a static method; `object.method()` → instance method.
   - Naming convention: classes start with an uppercase letter (`Submarine`), methods and variables with lowercase (`dive`, `depth`), constants are ALL_CAPS.

   </details>

9. **What type of variable should be used to store data that is important throughout an object’s life span?[ একটি অবজেক্টের জীবনকাল জুড়ে গুরুত্বপূর্ণ ডেটা সংরক্ষণ করতে কোন ধরনের ভেরিয়েবল ব্যবহার করা উচিত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 504]]*  
   (a) A reference variable  
   (b) A method variable  
   (c) An instance variable  
   (d) A parameter variable

   answer: c — An instance variable  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) An instance variable.** An instance variable is created when the object is created and lives as long as the object lives, so it is the right place for data the object needs throughout its life.

   In OOP, a **class** is a blueprint and an **object** is one thing built from it. Variables declared inside a class but outside any method are **instance variables** (also called *fields* or *attributes*). Every object gets its own copy, and the values stay there between method calls. For example, a `BankAccount` object keeps its `balance` for its whole life, so `balance` should be an instance variable.

   ```java
   class BankAccount {
       private double balance;          // instance variable: lives with the object

       void deposit(double amount) {    // amount: parameter variable
           double fee = 0.5;            // fee: local (method) variable
           balance = balance + amount - fee;
       }
   }
   ```

   `amount` and `fee` disappear when `deposit()` ends, but `balance` keeps its value.

   Why the other options are wrong:

   - **(a) A reference variable** – any variable that holds an object's address; it describes the *type*, not how long the data lives. A local reference dies when its method ends.
   - **(b) A method variable** – a local variable that exists only while the method runs.
   - **(d) A parameter variable** – receives a value when the method is called and disappears when the method returns.

   **Remember for the exam**

   | Variable | Declared | Lifetime | Default value (Java) |
   |---|---|---|---|
   | Local | Inside a method/block | Until the method/block ends | None (must initialise) |
   | Parameter | In method header | Until the method returns | Value passed by caller |
   | Instance | In class, no `static` | As long as the object | 0, false or null |
   | Class (static) | In class, with `static` | Whole program; shared by all objects | 0, false or null |

   </details>

10. **Which of the following statements about abstract classes and interfaces in Java is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) An abstract class can implement multiple interfaces.  
   b) An interface can have concrete methods (methods with a body).  
   c) An abstract class cannot have any method implementations.  
   d) A class can extend multiple abstract classes.

   answer: a — An abstract class can implement multiple interfaces.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) An abstract class can implement multiple interfaces.** Java lets any class, abstract or not, implement as many interfaces as it likes, while it may extend only one class.

   An *abstract class* is a class marked `abstract` that cannot be instantiated; it may contain both abstract methods (no body) and normal methods (with body). An *interface* is a contract listing methods a class promises to provide. Because interfaces carry no instance state, Java allows a class to implement many of them:

   ```java
   abstract class Shape implements Drawable, Comparable<Shape> { ... }
   ```

   I compiled an abstract class that implements two interfaces and has a concrete method; it compiles and runs.

   **Note on option (b):** since Java 8, an interface *can* have methods with a body (`default` and `static` methods, and `private` methods since Java 9). So (b) is also true in modern Java. The question was set with the classic rule in mind, and (a) is true in every version, so (a) is the safest answer.

   **Why the other options are wrong:**
   - (c) An abstract class can have fully implemented methods; it can even have no abstract method at all.
   - (d) A class can extend only one class (abstract or not). Java has no multiple class inheritance.

   **Remember for the exam:**

   | Feature | Abstract class | Interface |
   |---|---|---|
   | Keyword to use it | `extends` (only one) | `implements` (many) |
   | Constructors | yes | no |
   | Instance fields | yes | no (only `public static final` constants) |
   | Methods with body | yes | `default`/`static` since Java 8, `private` since Java 9 |
   | Can be instantiated | no | no |

   </details>

11. **Which of the following correctly describes the meaning of "Class", "&&", and "&" in Java?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Class is a keyword to define a new class; && is a bitwise AND operator; & is a logical AND operator.  
   b) Class is used to create objects; && is a bitwise OR operator; & is a logical OR operator.  
   c) Class is used to create objects; && is a logical OR operator; & is a bitwise OR operator.  
   d) Class is a keyword to define a new class; && is a logical AND operator; & is a bitwise AND operator.

   answer: d — Class is a keyword to define a new class; && is a logical AND operator; & is a bitwise AND operator.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d)** `class` is the keyword that defines a new class, `&&` is the *logical AND* operator and `&` is the *bitwise AND* operator.

   - `class` begins a class definition: `class Car { ... }`. Objects are created with `new`, not with `class`.
   - `&&` works on two `boolean` values and gives `true` only if both are true. It is *short-circuit*: if the left side is `false`, the right side is never evaluated.
   - `&` works bit by bit on integers: `5 & 3` → `0101 & 0011` = `0001` = 1. On booleans, `&` also gives logical AND but always evaluates both sides.

   I ran `System.out.println(5 & 3);` and `System.out.println(true && false);` in Java; they print `1` and `false`.

   **Why the other options are wrong:**
   - (a) swaps the two operators: `&&` is not bitwise and `&` is not the usual logical AND.
   - (b) and (c) say `class` creates objects (that is `new`) and call `&&`/`&` OR operators (OR is `||` and `|`).

   **Remember for the exam:**

   | Operator | Meaning | Short-circuit? |
   |---|---|---|
   | `&&` | logical AND | yes |
   | `\|\|` | logical OR | yes |
   | `&` | bitwise AND (or non-short-circuit boolean AND) | no |
   | `\|` | bitwise OR | no |
   | `^` | bitwise XOR | no |
   | `~` | bitwise NOT | — |
   | `!` | logical NOT | — |

   </details>

12. **What is Java's machine code?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) Java source code is directly executed by the CPU.  
   b) Java source code is compiled into platform-specific machine code by the Java compiler.  
   c) Java source code is compiled into assembly code, which is then executed by the CPU.  
   d) Java source code is compiled into bytecode, which is interpreted or compiled to native machine code by the Java Virtual Machine (JVM).

   answer: d — Java source code is compiled into bytecode, which is interpreted or compiled to native machine code by the Java Virtual Machine (JVM).  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d)** Java source code is compiled into *bytecode*, and the Java Virtual Machine (JVM) then interprets it or compiles it to native machine code. Bytecode is often called Java's "machine code" because it is the instruction set of the JVM.

   Step 1: The `javac` compiler turns `Hello.java` into `Hello.class`. This file holds *bytecode*: compact instructions for the JVM, not for any real CPU.

   Step 2: The JVM on the target computer runs the bytecode. Its *interpreter* executes it instruction by instruction, and its *JIT (Just-In-Time) compiler* turns frequently used parts into native machine code for speed.

   Because every platform has its own JVM, the same `.class` file runs on Windows, Linux or macOS. This is the meaning of "Write Once, Run Anywhere".

   ![Flow from Java source code through the Java compiler to bytecode, then to the interpreter or bytecode compiler that produces machine code](images/oop-java-platform-independent-bytecode-flow.png)
   *Figure: Java source → bytecode → interpreter / JIT → machine code. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A CPU cannot run Java source text directly; it must be compiled first.
   - (b) `javac` does not produce platform-specific code; that would break portability.
   - (c) Java is not compiled to assembly language as an intermediate step.

   **Remember for the exam:**
   - JDK = JRE + development tools (`javac`, `jar`, `javadoc`).
   - JRE = JVM + core libraries; enough to *run* programs.
   - JVM is platform-dependent; bytecode is platform-independent.
   - Bytecode file extension: `.class`.

   </details>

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

   answer: b — The program will cause an compile error because the object 't' was not initialized  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b)** The program causes a **compile error** because the reference `t` was never initialized.

   `Test t;` declares a *local variable* inside `main` but never assigns it. Java has a rule called *definite assignment*: a local variable must surely have a value before it is read. The compiler checks this, so the code never runs. When I compiled it, `javac` reported:

   ```text
   error: variable t might not have been initialized
   System.out.println(t.i);
                      ^
   ```

   Note that `int i = 1;` inside class `Test` is fine. The problem is only `t`. To fix it, write `Test t = new Test();` and the program prints `1`.

   **Why the other options are wrong:**
   - (a) The field `i` *is* initialized to 1, and the error is found at compile time, not at runtime.
   - (c) The code never runs, so it cannot print 0 (and `i` would be 1 anyway).
   - (d) Java never prints garbage values; it either gives default values (fields) or refuses to compile (locals).

   **Remember for the exam:**
   - Local variables get **no** default value → reading them before assignment is a compile error.
   - Fields (instance and static) get default values: `0`, `0.0`, `false`, `'\u0000'`, `null`.
   - `Test t = null; t.i` compiles but throws `NullPointerException` at runtime.

   </details>

14. **Interfaces in Java are meant to be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   a) Extended  
   b) Implemented  
   c) Overridden  
   d) Used by creating object

   answer: b — Implemented  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Implemented.** An interface is a contract, and a class *implements* it using the `implements` keyword, giving a body to each of its abstract methods.

   ```java
   interface Drawable { void draw(); }
   class Circle implements Drawable {
       public void draw() { System.out.println("circle"); }
   }
   ```

   The interface only says *what* must be done; the implementing class says *how*. This lets different classes be used through the same interface type, which is a form of polymorphism.

   **Why the other options are wrong:**
   - (a) Interfaces can be extended, but only by other interfaces (`interface B extends A`). Their main purpose is to be implemented by classes.
   - (c) The methods of an interface are overridden by the class, but the interface itself is not "overridden".
   - (d) You cannot create an object of an interface with `new Drawable()` (except through an anonymous class or lambda that implements it).

   **Remember for the exam:**
   - class `extends` class (one only); class `implements` interface (many); interface `extends` interface (many).
   - Interface fields are implicitly `public static final`.
   - Interface abstract methods are implicitly `public abstract`.
   - An interface with exactly one abstract method is a *functional interface* and can be used with a lambda.

   </details>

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

   answer: b — The program will cause an compile error because the object “t” was not initialized.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) compile error because the object "t" was not initialized.** `t` is a local variable that was declared but never given a value, and Java does not allow reading such a variable. The compiler stops with *"variable t might not have been initialized"*.

   Java has a rule called **definite assignment**: a local variable (one declared inside a method) must surely have a value before it is used. Local variables get **no default value**. Here:

   ```java
   Test t;                    // declared, but no object created
   System.out.println(t.i);   // error: variable t might not have been initialized
   ```

   `Test t;` only creates a reference variable. It does not point to any object, not even `null`. Because the compiler can see that `t` is read before it is assigned, it rejects the program — it never runs.

   The fix is to create an object:

   ```java
   Test t = new Test();
   System.out.println(t.i);   // prints 1
   ```

   **Why the other options are wrong**

   - (a) runtime exception because `i` was not initialized — `i` is a field and is initialised to 1; besides, the program never compiles, so it cannot reach run time.
   - (c) 0 — would need the code to run; fields default to 0, but here the problem is the local variable `t`.
   - (d) a garbage value — Java never gives garbage values; that is C/C++ behaviour.

   **Remember for the exam**

   | Variable kind | Default value? | Using it unassigned |
   |---|---|---|
   | Local variable | none | compile-time error |
   | Instance / static field (int) | 0 | allowed |
   | Field (boolean) | false | allowed |
   | Field (object reference) | null | allowed, but calling a method on it gives `NullPointerException` at run time |

   - `Test t = null; t.i` compiles but throws `NullPointerException`; `Test t; t.i` does not compile.

   </details>

16. **Interfaces in Java are meant to be— [ জাভাতে ইন্টারফেস (Interfaces) ব্যবহারের উদ্দেশ্য কী? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 346]]*  
   (a) Extended  
   (b) Implemented  
   (c) Overridden  
   (d) Used by creating object

   answer: b — Implemented  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Implemented.** In Java an interface is meant to be implemented: a class uses the `implements` keyword and gives bodies to the interface's abstract methods.

   An *interface* is like a contract. It lists method names (mostly abstract, i.e. without bodies) that a class promises to provide. It is used to achieve *abstraction* (showing what to do, hiding how) and *multiple inheritance* of type, because a class can extend only one class but can implement many interfaces.

   ```java
   interface Shape {
       double area();
   }

   class Circle implements Shape {
       double r = 2;
       public double area() {
           return 3.14 * r * r;
       }
   }
   ```

   Here `Circle` implements `Shape` and must write the body of `area()`; otherwise `Circle` must be declared abstract.

   **Why the other options are wrong**
   - **(a) Extended** – a *class* cannot extend an interface. (Only another interface can extend an interface.)
   - **(c) Overridden** – methods are overridden, not interfaces themselves.
   - **(d) Used by creating object** – you cannot create an object of an interface with `new`.

   **Remember for the exam**
   - Class → interface: `implements`; interface → interface: `extends`; class → class: `extends`.
   - A class can implement **many** interfaces but extend only **one** class.
   - Interface variables are `public static final` by default; methods are `public abstract` (Java 8+ also allows `default` and `static` methods).

   </details>

17. **What are the inbuit classes?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*  
   **Ans:** Predefined Method

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Inbuilt classes are predefined classes** that already come with Java in its standard library (the Java API), so you can use them without writing them yourself.

   The Java Development Kit ships thousands of ready-made classes grouped into packages. You only import (or directly use) them. The note under the question says "Predefined Method"; the more exact phrase is *predefined (built-in) classes*, and these classes contain predefined methods such as `Math.sqrt()` or `String.length()`.

   Common examples:

   | Package | Built-in classes |
   |---|---|
   | `java.lang` (auto-imported) | `String`, `Math`, `System`, `Object`, `Integer`, `Thread` |
   | `java.util` | `Scanner`, `ArrayList`, `HashMap`, `Arrays`, `Random` |
   | `java.io` | `File`, `BufferedReader`, `PrintWriter` |
   | `java.sql` | `Connection`, `DriverManager`, `ResultSet` |

   **Remember for the exam:**
   - *User-defined class*: a class you write yourself.
   - *Built-in / predefined class*: part of the Java library.
   - `java.lang` is the only package imported automatically.
   - `Object` is the root class of every Java class.

   </details>

18. **What is syntax for call static method in class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** class name, Method name

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: `ClassName.methodName(arguments);`** A static method belongs to the class itself, so you call it with the class name and a dot, without creating an object.

   The keyword `static` means the member belongs to the class, not to any single object. So no object is needed:

   ```java
   class MathUtil {
       static int square(int x) { return x * x; }
   }

   int r = MathUtil.square(5);   // 25, no object created
   ```

   Familiar library examples are `Math.max(3, 7)`, `Integer.parseInt("12")` and `Arrays.sort(arr)`. Inside the same class, you may call it with just the method name: `square(5)`. Calling it through an object (`obj.square(5)`) also compiles, but it is misleading and gives a warning.

   **Remember for the exam:**
   - A static method can directly use only static fields and static methods.
   - A static method cannot use `this` or `super`.
   - `main` is static so the JVM can call it without creating an object.
   - Static methods are *hidden*, not overridden, in a subclass.

   </details>

19. **What does runFinalize() do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** The runFinalization() method is a part of the Runtime class, and its purpose is to trigger the execution of the finalization methods of any objects that are awaiting finalization. Its sentence structure is as follows: public void runFinalization()

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** `runFinalization()` asks the JVM to run the `finalize()` methods of all objects that are waiting for finalization. (The question writes `runFinalize()`, but the real method is `runFinalization()`.)

   *Finalization* is an old Java feature. Before the garbage collector removes an object, it may call that object's `finalize()` method so the object can release resources. Objects found to be garbage but whose `finalize()` has not run yet are "pending finalization". Calling

   ```java
   public void runFinalization()        // in java.lang.Runtime
   Runtime.getRuntime().runFinalization();
   System.runFinalization();            // same effect, convenience method
   ```

   only *suggests* that the JVM make an effort to run those pending `finalize()` methods now. It does not guarantee it.

   Finalization is unreliable, so it was deprecated, and since Java 18 `runFinalization()` is marked *deprecated for removal*. Modern code releases resources with `try-with-resources` or the `Cleaner` class instead.

   **Remember for the exam:**
   - `finalize()` is a method of class `Object`; it is called by the garbage collector, at most once per object.
   - `System.gc()` / `Runtime.getRuntime().gc()` → request garbage collection.
   - `runFinalization()` → request running pending finalizers.
   - None of these force the JVM; they are only requests.

   </details>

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

   answer: a — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 0.** A zero-length array is legal in Java, and `length` is a field of every array, so the program prints `0`.

   `new int[0]` creates a real array object that simply holds no elements. Java allows this; it is useful, for example, to return "no results" instead of `null`. Every array has a built-in `final` field called `length` that stores its size, so `a.length` is `0`. I compiled and ran the code and it printed `0`.

   Only a *negative* size is a problem: `new int[-1]` compiles but throws `NegativeArraySizeException` at runtime.

   **Why the other options are wrong:**
   - (b) Zero size is allowed; there is no compile error.
   - (c) There is a correct option, (a).
   - (d) For arrays it is the field `length` (no parentheses). `length()` is the method of `String`.

   **Remember for the exam:**

   | Type | How to get the size |
   |---|---|
   | array | `arr.length` (field) |
   | `String` | `str.length()` (method) |
   | `ArrayList`, other collections | `list.size()` (method) |

   - Accessing `a[0]` on a zero-length array throws `ArrayIndexOutOfBoundsException`.
   - Array elements get default values: `0` for `int`, `null` for objects.

   </details>

21. **The number of values a function can return at a time?** *[NPCBL (Software) 2023 nipu bhai mcq 297], [nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) more than 2

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1.** A function in C, C++ and Java can return only one value at a time through its `return` statement.

   When `return` runs, the function ends immediately and sends back a single value of its declared return type. A second `return` after it is never reached.

   If you need several results, you wrap them into one value:

   - return an array or a structure/object holding many fields,
   - in C/C++, pass pointers or references and let the function fill them,
   - in Python, `return a, b` actually returns **one** tuple object.

   ```c
   int f(int x) {
       return x + 1;   /* only this one value goes back */
       return x + 2;   /* never runs */
   }
   ```

   **Why the other options are wrong:**
   - (b) and (d) A single `return` cannot send back two or more separate values.
   - (c) A `void` function returns nothing, but the question asks the maximum a function can return, which is one.

   **Remember for the exam:**
   - `void` return type → the function returns no value.
   - In C, if no return type is written (old C89), the default return type is `int`.
   - A function can have many `return` statements, but only one of them executes per call.

   </details>

22. **Find the correct output: System.out.print('D' + 'E'+ 'F');** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) 137  
   b) DEF  
   c) 207  
   d) DEF

   answer: c — 207  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 207.** In Java, `char` values used with `+` are promoted to `int`, so `'D' + 'E' + 'F'` adds their Unicode codes and prints a number.

   A `char` in single quotes is a 16-bit number (its Unicode/ASCII code). The `+` operator does string joining only if at least one operand is a `String`. Here all three are `char`, so Java does *numeric promotion* to `int`:

   ```text
   'D' = 68, 'E' = 69, 'F' = 70
   68 + 69 + 70 = 207
   ```

   I ran `System.out.print('D' + 'E' + 'F');` and it printed `207`.

   **Why the other options are wrong:**
   - (a) 137 does not match the sum of these codes.
   - (b) and (d) `DEF` would print only if the operands were strings, e.g. `"D" + "E" + "F"` or `"" + 'D' + 'E' + 'F'`.

   **Remember for the exam:**
   - `"" + 'A' + 'B'` → `"AB"` (string first, so joining from left to right).
   - `'A' + 'B' + ""` → `"131"` (65+66 added first, then joined).
   - `'A' + 1` → `66`; `(char)('A' + 1)` → `B`.
   - ASCII codes: `'A'` = 65, `'a'` = 97, `'0'` = 48.

   </details>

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

   answer: c — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 0.** The condition is false, so the `else` branch runs and prints `b - a = 0`.

   Trace it step by step with `a = 15` and `b = 15`:

   ```text
   Step 1: a - 100 = 15 - 100 = -85
   Step 2: b - a   = 15 - 15  = 0
   Step 3: (-85 == 0) is false
   Step 4: else branch → print(b - a) → 0
   ```

   I compiled and ran this code and it printed `0`.

   **Why the other options are wrong:**
   - (a) 100 does not come from any expression in the code.
   - (b) 200 is not produced; the `if` branch would print `b + a = 30`, and it does not run anyway.
   - (d) 3 has no source in the code.

   **Remember for the exam:**
   - `==` compares values for primitives; it returns a `boolean`.
   - Without braces, `if` and `else` each control only the next single statement.
   - In output questions, always evaluate the condition first, then follow exactly one branch.

   </details>

24. **Java Virtual Machine is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) Acts as a full-fledged hypervisor  
   (b) Converts bytecodes to Operating System dependent code  
   (c) Is known as the Compiler of Java programming language  
   (d) Manages system memory and provides a portable execution environment for Java-bases applications

   answer: d — Manages system memory and provides a portable execution environment for Java-bases applications  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d)** The JVM manages system memory and provides a portable execution environment for Java-based applications.

   The *Java Virtual Machine (JVM)* is a program that runs Java bytecode. It has three main parts:

   - **Class loader**: finds `.class` files, verifies them and loads them into memory.
   - **Runtime memory areas**: method area, heap (objects), stack (method calls), PC register and native method stack.
   - **Execution engine**: an interpreter, a JIT compiler that turns hot bytecode into native code, and the *garbage collector* that frees unused objects.

   Because every operating system has its own JVM, the same bytecode runs everywhere. That is exactly "manages memory + portable execution environment".

   ![JVM architecture showing the class loader, JVM memory areas (method area, heap, stack, PC register, native method stack), execution engine and native method interface](images/oop-java-jvm-architecture.webp)
   *Figure: Main parts of the JVM. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A hypervisor (VMware, Hyper-V) virtualizes whole hardware to run guest operating systems. The JVM only runs bytecode inside one process.
   - (b) The JIT does produce native code, but that is only one small job of the JVM, not its full description.
   - (c) The Java compiler is `javac`, which is part of the JDK, not the JVM.

   **Remember for the exam:**
   - `javac` → compiles `.java` to `.class` (bytecode).
   - JVM → loads, verifies and runs bytecode; does garbage collection.
   - JVM is platform-dependent; bytecode is platform-independent.
   - JIT = Just-In-Time compiler, part of the JVM's execution engine.

   </details>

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

   answer: c — compiler error  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) compiler error.** The local variable `t` is declared but never assigned, and Java refuses to compile code that reads an unassigned local variable.

   `Test t;` creates only a reference variable inside `main`. No object is created and no value (not even `null`) is assigned. Java's *definite assignment* rule says a local variable must surely have a value before it is used. I compiled this code and `javac` stopped with:

   ```text
   error: variable t might not have been initialized
   ```

   The field `int i` would get the default value 0, but we never reach that point because there is no object.

   **Why the other options are wrong:**
   - (a) 0 would print only if `t = new Test();` were written.
   - (b) Java never shows garbage values.
   - (d) A runtime error (`NullPointerException`) would happen only if `t` were set to `null`; here the code does not even compile.

   **Remember for the exam:**

   | Code inside `main` | Result |
   |---|---|
   | `Test t; t.i` | compile error (not initialized) |
   | `Test t = null; t.i` | runtime `NullPointerException` |
   | `Test t = new Test(); t.i` | prints `0` (default field value) |

   </details>

26. **Which of the following is not a method of the Thread class?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [nipu bhai mcq clouditorg exam], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   a. sleep (long msec)  
   b. stop()  
   c. go()  
   d. yield()

   answer: c — go()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) go().** The `Thread` class has no method named `go()`.

   A *thread* is a small unit of execution inside a program. Java's `java.lang.Thread` class provides methods to control it:

   - `sleep(long msec)` pauses the current thread for the given milliseconds (static method).
   - `stop()` forcibly ends a thread. It still exists but is deprecated because it is unsafe.
   - `yield()` hints that the current thread is willing to give the CPU to other threads (static method).

   There is no `go()`; to begin a thread you call `start()`.

   **Why the other options are wrong:**
   - (a) `sleep(long)` is a real static method of `Thread`.
   - (b) `stop()` is a real (deprecated) method of `Thread`.
   - (d) `yield()` is a real static method of `Thread`.

   **Remember for the exam:**

   | Method | Belongs to | Purpose |
   |---|---|---|
   | `start()` | Thread | creates a new thread, which calls `run()` |
   | `run()` | Thread / Runnable | the code the thread executes |
   | `sleep()` | Thread (static) | pause, keeps locks |
   | `join()` | Thread | wait for another thread to finish |
   | `yield()` | Thread (static) | give CPU to others |
   | `wait()`, `notify()`, `notifyAll()` | **Object** | communication between threads; `wait()` releases the lock |

   - Two ways to create a thread: extend `Thread` or implement `Runnable`.

   </details>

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

   answer: a — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 0.** `i` is an instance variable, and Java gives every field a default value when the object is created. For `int` that value is `0`.

   `Test t = new Test();` creates a real object, so `t` is initialized. Inside that object, the field `int i` was never given a value by the programmer, so Java fills it with its default value, `0`. I compiled and ran the program and it printed `0`.

   **Why the other options are wrong:**
   - (b) Java never gives garbage values. Fields always get a defined default.
   - (c) No exception happens; fields need no explicit initialization.
   - (d) `t` *is* initialized by `new Test()`, so there is no compile error.

   **Remember for the exam:**

   | Field type | Default value |
   |---|---|
   | `byte`, `short`, `int`, `long` | `0` |
   | `float`, `double` | `0.0` |
   | `char` | `'\u0000'` |
   | `boolean` | `false` |
   | any object reference (e.g. `String`) | `null` |

   - These defaults apply to instance and static fields and to array elements.
   - Local variables have **no** default; reading one before assignment is a compile error.

   </details>

28. **Converting a primitive type data into its corresponding wrapper class object instance is called-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943]*  
   a. Boxing  
   b. Wrapping  
   c. Instantiation  
   d. Auto boxing

   answer: a — Boxing  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Boxing.** Converting a primitive value (like `int`) into an object of its wrapper class (like `Integer`) is called *boxing*. The reverse is *unboxing*.

   Java has eight primitive types, and each has a *wrapper class* in `java.lang` that stores the value inside an object. Objects are needed, for example, to put numbers into collections such as `ArrayList<Integer>`.

   ```java
   int n = 10;
   Integer a = Integer.valueOf(n);  // boxing (written by you)
   Integer b = n;                   // autoboxing (compiler inserts valueOf)
   int m = b;                       // auto-unboxing (compiler inserts intValue)
   ```

   The question asks for the general name of the conversion, so *boxing* is the best answer. *Autoboxing* is the special case where the compiler does the boxing automatically (since Java 5). Oracle's tutorial uses "autoboxing" for that automatic case, so (d) is not totally wrong, but (a) is the general term.

   **Why the other options are wrong:**
   - (b) "Wrapping" is informal wording, not the Java term.
   - (c) Instantiation means creating any object from a class with `new`.
   - (d) Autoboxing is only the automatic form of boxing.

   **Remember for the exam:**

   | Primitive | Wrapper |
   |---|---|
   | `byte` / `short` / `long` | `Byte` / `Short` / `Long` |
   | `int` | `Integer` |
   | `char` | `Character` |
   | `float` / `double` | `Float` / `Double` |
   | `boolean` | `Boolean` |

   - Autoboxing and unboxing were added in Java 5 (JDK 1.5).
   - Unboxing a `null` wrapper throws `NullPointerException`.

   </details>

29. **Which of the following statements is correct regarding abstract classes?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
   a. An abstract class cannot be extended  
   b. A subclass of a non-abstract superclass cannot be abstract  
   c. A subclass can override a concreate method in a superclass to declare it abstract  
   d. An abstract class cannot be used as a data type

   answer: c — A subclass can override a concreate method in a superclass to declare it abstract  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c)** A subclass can override a concrete method of its superclass and declare it `abstract`.

   A *concrete method* has a body; an *abstract method* has none and must be implemented by a lower subclass. Java allows a subclass to "re-abstract" an inherited concrete method. The subclass must then itself be `abstract`, and its own subclasses must supply a body:

   ```java
   class P { void m() { } }                    // concrete
   abstract class Q extends P { abstract void m(); }  // legal
   ```

   I compiled this code and it compiles without error. This is a textbook statement (Liang, *Introduction to Java Programming*, chapter on abstract classes).

   **Why the other options are wrong:**
   - (a) An abstract class is *meant* to be extended; that is its whole purpose.
   - (b) A subclass may be abstract even when its superclass is concrete. For example, every class extends the concrete class `Object`, and abstract classes exist.
   - (d) An abstract class can be used as a data type: `Shape s = new Circle();` is normal. You just cannot write `new Shape()`.

   **Remember for the exam:**
   - An abstract class cannot be instantiated, but it can have constructors (called by subclasses).
   - An abstract class may have zero abstract methods.
   - If a class has even one abstract method, the class must be declared abstract.
   - `abstract` cannot be combined with `final`, `private` or `static` on a method.

   </details>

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

   answer: d — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 0.** The object is created with `new Test()`, and its instance field `int i` gets the default value `0`, so the program prints `0`.

   There are two variables to think about:

   - `t` is a local variable, and it **is** initialized (`= new Test()`), so the code compiles.
   - `i` is an instance field. Java automatically sets every field to a default value when the object is created. For `int`, the default is `0`.

   I compiled and ran this program and it printed `0`.

   **Why the other options are wrong:**
   - (a) `t` was initialized with `new Test()`, so there is no compile error.
   - (b) Fields do not need explicit initialization, so there is no runtime exception.
   - (c) Java never shows garbage values; that happens in C/C++ for uninitialized local variables.

   **Remember for the exam:**
   - Fields: default values (`0`, `0.0`, `false`, `'\u0000'`, `null`).
   - Local variables: no default → compile error if read before assignment.
   - `Test t;` then `t.i` → compile error; `Test t = null;` then `t.i` → `NullPointerException`.

   </details>

31. **Which of the following statements is/are true about Inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   i) Private methods are final  
   ii) Protected methods are final  
   iii) Private methods cannot be overridden  
   iv) Protected members of a class are accessible by inherited classes of another package  
   a) i, iii and iv  
   b) i and iii only  
   c) ii, iii and iv  
   d) ii and iv only

   answer: a — i, iii and iv  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) i, iii and iv.** Private methods behave as final and cannot be overridden, and protected members are reachable by subclasses in other packages. Protected methods are not final.

   Check each statement:

   - **i) Private methods are final — true.** A private method is not visible to any subclass, so no subclass can override it. In effect it is final. (A subclass may declare a method with the same name, but that is a new method, not an override.)
   - **ii) Protected methods are final — false.** Protected methods are inherited and can be overridden freely.
   - **iii) Private methods cannot be overridden — true.** Overriding needs the method to be inherited, and private members are not inherited.
   - **iv) Protected members are accessible by inherited classes of another package — true.** That is the extra power `protected` has over default (package-private) access.

   This is a GeeksforGeeks Java inheritance quiz question, whose key is statements 1, 2 and 4 of its own list, i.e. the same three facts.

   **Why the other options are wrong:**
   - (b) leaves out the true statement iv.
   - (c) and (d) include ii, which is false.

   **Remember for the exam:**

   | Modifier | Same class | Same package | Subclass in other package | Everywhere |
   |---|---|---|---|---|
   | `private` | yes | no | no | no |
   | default (none) | yes | yes | no | no |
   | `protected` | yes | yes | yes | no |
   | `public` | yes | yes | yes | yes |

   - `final`, `static` and `private` methods cannot be overridden.
   - An overriding method cannot make access more restrictive (protected → private is illegal).

   </details>

32. **Which of the following statements is not true for Java Language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   a) The number 1 can be used instead of the keyword ‘true’  
   b) Trying to store a fraction value in an ‘int’ datatype causes compile error  
   c) Static members of a class can be accessed without creating objects of that class  
   d) If not specified otherwise, the initial value of an integer variable is 0

   answer: a — The number 1 can be used instead of the keyword ‘true’  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a)** "The number 1 can be used instead of the keyword `true`" is **not** true for Java.

   Java has a strict `boolean` type with only two values, `true` and `false`. Integers are never converted to booleans. So `if (1)` or `boolean b = 1;` is a compile error. I compiled such code and `javac` reported `incompatible types: int cannot be converted to boolean`. (In C and C++, any non-zero number counts as true, which is why this option looks tempting.)

   **Why the other options are true (so not the answer):**
   - (b) `int x = 2.5;` is a compile error (`possible lossy conversion from double to int`). You need a cast: `int x = (int) 2.5;`.
   - (c) Static members belong to the class, so you use them as `ClassName.member` without making an object.
   - (d) An integer *field* (instance or static variable) gets the default value 0. Note: this is only true for fields; a local `int` has no default and must be assigned first. The statement is loosely worded, but the clearly false statement is (a).

   **Remember for the exam:**
   - Java `boolean` cannot be cast to or from any number type.
   - Widening (int → long → float → double) is automatic; narrowing (double → int) needs an explicit cast.
   - Size of `boolean` is not precisely defined by the Java specification; `char` is 2 bytes (Unicode).

   </details>

33. **Which information is not correct for any constructor of a java class?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   a) Constructor is not inherited  
   b) Constructor has no return type  
   c) Constructor can be final  
   d) Constructor can be overloaded

   answer: c — Constructor can be final  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Constructor can be final.** This is the incorrect statement. A constructor cannot be declared `final`; the compiler rejects it.

   The keyword `final` on a method means "no subclass may override this method". A constructor is never inherited, so it can never be overridden, and `final` has no meaning for it. Java therefore forbids it. When I compiled `final A() {}`, `javac` said:

   ```text
   error: modifier final not allowed here
   ```

   **Why the other options are correct statements (so not the answer):**
   - (a) Constructors are not inherited. A subclass can only call the parent constructor with `super(...)`.
   - (b) A constructor has no return type, not even `void`. If you add one, it becomes an ordinary method.
   - (d) A class can have many constructors with different parameter lists (constructor overloading).

   **Remember for the exam:**
   - Allowed modifiers on a constructor: only `public`, `protected`, `private` or default access.
   - Not allowed: `final`, `static`, `abstract`, `synchronized`.
   - If you write no constructor, the compiler adds a default no-argument constructor.
   - `this(...)` calls another constructor of the same class; `super(...)` calls the parent's. Either must be the first statement.
   - A `private` constructor prevents object creation from outside (used in the Singleton pattern).

   </details>

34. **Which of the followings can be used in a Java Server Page (JSP) page?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   a) HTML  
   b) AJAX  
   c) JSTL  
   d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) All of the above.** A JSP page can contain HTML, JSTL tags and AJAX (JavaScript) code together.

   *JSP (JavaServer Pages)* is a Java server-side technology for building dynamic web pages. A JSP file is mostly a normal HTML page with special Java parts mixed in. The server turns each JSP into a *servlet*, runs it, and sends the resulting HTML to the browser.

   - **HTML**: the static part of every JSP page.
   - **JSTL (JSP Standard Tag Library)**: ready-made tags such as `<c:if>` and `<c:forEach>` that replace Java code in the page.
   - **AJAX (Asynchronous JavaScript and XML)**: JavaScript written in the page that calls the server in the background without reloading the page. The JSP simply outputs this script to the browser.

   ```jsp
   <%@ taglib prefix="c" uri="jakarta.tags.core" %>
   <html><body>
     <c:forEach var="n" items="${names}"> <p>${n}</p> </c:forEach>
     <script> fetch("data.jsp").then(r => r.text()); </script>
   </body></html>
   ```

   **Why the other single options are incomplete:** each of (a), (b) and (c) can be used, so choosing only one is wrong.

   **Remember for the exam:**

   | JSP element | Syntax |
   |---|---|
   | Directive | `<%@ page ... %>`, `<%@ include ... %>`, `<%@ taglib ... %>` |
   | Declaration | `<%! int x; %>` |
   | Scriptlet | `<% Java code %>` |
   | Expression | `<%= value %>` |
   | Comment | `<%-- ... --%>` |

   - A JSP is compiled into a servlet; JSP life cycle: `jspInit()` → `_jspService()` → `jspDestroy()`.
   - EL (Expression Language) syntax: `${...}`.

   </details>

35. **Find the output of following Java code line: System.out.println (math.floor (-7.4)** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) -7  
   B) -7.4  
   C) -8  
   D) -7.2

   answer: C — -8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) -8.** `Math.floor()` always rounds a number **down**, toward negative infinity, so `Math.floor(-7.4)` gives `-8.0`.

   **Why it is right**

   `Math.floor(x)` returns the **largest whole number that is less than or equal to x**. The result is a `double`. On a number line, the whole numbers around -7.4 are -8 and -7. Since -7 is *bigger* than -7.4, it cannot be the floor. The biggest whole number that is still not above -7.4 is **-8**. So Java prints `-8.0`, and the closest printed option is -8.

   Note: the question writes `math.floor` with a small `m`. Java is case-sensitive, so that exact line would not compile (the class is `Math`). The examiner clearly meant `Math.floor`, and we answer for that.

   ```java
   System.out.println(Math.floor(-7.4)); // -8.0
   System.out.println(Math.ceil(-7.4));  // -7.0
   ```

   **Why the other options are wrong**

   - -7 is the **ceiling** (`Math.ceil`), which rounds up toward positive infinity.
   - -7.4 is the input itself; floor never keeps a fractional part.
   - -7.2 has no link to the input at all.

   **Remember for the exam**

   | Method | Rule | 7.4 | -7.4 | 2.5 | -2.5 |
   |---|---|---|---|---|---|
   | `Math.floor()` | round down (toward -infinity), returns `double` | 7.0 | -8.0 | 2.0 | -3.0 |
   | `Math.ceil()` | round up (toward +infinity), returns `double` | 8.0 | -7.0 | 3.0 | -2.0 |
   | `Math.round()` | nearest whole number, ties go up; returns `long` (or `int` for float) | 7 | -7 | 3 | -2 |
   | `(int)` cast | drops the fraction (toward zero) | 7 | -7 | 2 | -2 |

   - For positive numbers floor and the `(int)` cast agree; for negative numbers they do not.

   </details>

36. **In Java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) class  
   B) scanf  
   C) print  
   D) None of these

   answer: D — None of these  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) None of these.** In Java an object is created with the **`new`** operator, and `new` is not one of the other options.

   **Why it is right**

   A **class** is a blueprint, and an **object** is a real instance built from that blueprint. The `new` operator does three things: it allocates memory for the object on the **heap** (the memory area for objects), it calls the class's **constructor** (a special method that sets the starting values), and it returns a **reference** (an address-like handle) to the new object.

   ```java
   Box b = new Box();   // declare a reference, then create the object with new
   ```

   **Why the other options are wrong**

   - `class` is the keyword that **defines** a class; it does not create an object.
   - `scanf` is a **C** input function; Java has no such operator.
   - `print` is a method that **displays** output (`System.out.print`); it creates nothing.

   **Remember for the exam**

   - `new` also creates arrays: `int[] a = new int[5];`
   - Other ways to get an object: `clone()`, deserialization, reflection (`Constructor.newInstance()`), and string literals such as `"abc"`.
   - Objects live on the **heap**; reference variables inside methods live on the **stack**.
   - An object with no references left is removed by the **garbage collector**; Java has no `delete` operator.
   - In C++, `new` also creates objects on the heap, but you must free them with `delete`.

   </details>

37. **Which of the following is a valid declaration to create an object of class Box?** *[Combined Bank Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

   answer: a — Box obj = new Box();  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) `Box obj = new Box();`** This one line declares a reference variable of type `Box` and creates a new `Box` object with `new` and the constructor call `Box()`.

   **Why it is right**

   Creating an object in Java has two parts. First you **declare** a reference variable: `Box obj;` This only makes a name that can point to a `Box`. Then you **instantiate** the object with `new Box()`. The empty brackets `()` are the call to the class's **constructor**. Joined together you get `Box obj = new Box();`.

   **Why the other options are wrong**

   - `Box obj = new Box;` is missing the brackets of the constructor call. The compiler reports `'(' or '[' expected`.
   - `obj = new Box();` has no type, so it is only valid if `obj` was already declared earlier. On its own it is not a declaration.
   - `new Box obj;` puts the words in the wrong order and has no constructor call.

   **Remember for the exam**

   - Syntax: `ClassName ref = new ClassName(arguments);`
   - `Box obj;` alone creates **no object**; `obj` is just a reference (a field like this starts as `null`).
   - If a class has no constructor, Java adds a **default no-argument constructor** for it.
   - Several references can point to the same object: `Box b2 = obj;` makes no copy.
   - In C++ you can write `Box obj;` to make an object directly, but Java always needs `new`.

   </details>

38. **Which of the following format is a correct format for declaration of function?** *[Combined Bank Assistant Programmer 2019 nipu bhai mcq 298], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 316]*  
   (a) return-type function-name(argument type);  
   (b) return-type function-name(argument type){}  
   (c) return-type (argument type) function-name;  
   (d) return-type {} function-name

   answer: a — return-type function-name(argument type);  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) `return-type function-name(argument type);`** A function **declaration** (also called a *prototype*) gives the return type, the name and the parameter types, and it ends with a semicolon.

   **Why it is right**

   In C and C++ a **declaration** tells the compiler that a function exists and how to call it, before its body is written. It has no body, so it ends with `;`. For example:

   ```cpp
   int add(int, int);          // declaration (prototype)
   int add(int a, int b) {     // definition (has a body)
       return a + b;
   }
   ```

   Parameter **names** are optional in a declaration but the **types** are required, so `int add(int, int);` and `int add(int a, int b);` are both valid.

   **Why the other options are wrong**

   - (b) `return-type function-name(argument type){}` has a body `{}`, so it is a **definition**, not a declaration.
   - (c) puts the argument list before the function name, which is not valid syntax.
   - (d) puts braces between the return type and the name and has no argument list; it is not valid syntax.

   **Remember for the exam**

   - Declaration = what the function looks like; definition = declaration + body.
   - A function may be **declared many times** but **defined only once** (one-definition rule).
   - In C, `int f(void);` means "takes no arguments", while `int f();` (before C23) means "arguments not specified".
   - In C++, `int f();` and `int f(void);` mean the same thing.
   - Default argument values (C++) are usually written in the declaration.

   </details>

39. **In Java, which operator is used to create an object** *[Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 311], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 314]*  
   (a) class  
   (b) scanf  
   (c) print  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) None of these.** In Java an object is created with the **`new`** operator, and `new` is not one of the other options.

   **Why it is right**

   A **class** is a blueprint, and an **object** is a real instance built from that blueprint. The `new` operator does three things: it allocates memory for the object on the **heap** (the memory area for objects), it calls the class's **constructor** (a special method that sets the starting values), and it returns a **reference** (an address-like handle) to the new object.

   ```java
   Box b = new Box();   // declare a reference, then create the object with new
   ```

   **Why the other options are wrong**

   - `class` is the keyword that **defines** a class; it does not create an object.
   - `scanf` is a **C** input function; Java has no such operator.
   - `print` is a method that **displays** output (`System.out.print`); it creates nothing.

   **Remember for the exam**

   - `new` also creates arrays: `int[] a = new int[5];`
   - Other ways to get an object: `clone()`, deserialization, reflection (`Constructor.newInstance()`), and string literals such as `"abc"`.
   - Objects live on the **heap**; reference variables inside methods live on the **stack**.
   - An object with no references left is removed by the **garbage collector**; Java has no `delete` operator.
   - In C++, `new` also creates objects on the heap, but you must free them with `delete`.

   </details>

40. **Which of the following is not an operator in Java?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   A) instanceof  
   B) sizeof  
   C) new  
   D) All of this

   answer: B — sizeof  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) sizeof.** Java has **no** `sizeof` operator. `instanceof` and `new` are real Java operators.

   **Why it is right**

   In C and C++, `sizeof` tells you how many bytes a type or variable uses, because those sizes can change from one machine to another. Java fixes the size of every primitive type on every platform (for example `int` is always 4 bytes) and the JVM manages memory by itself. So Java never needed a `sizeof` operator, and the word is not even a keyword in Java.

   **Why the other options are wrong**

   - **A) `instanceof`** is a Java operator. It checks whether an object is of a given type: `obj instanceof String` gives `true` or `false`.
   - **C) `new`** is a Java operator that creates objects and arrays.
   - **D) All of these** is wrong because two of the three are real operators.

   **Remember for the exam**

   | Type | Size (bytes) | Default value |
   |---|---|---|
   | `byte` | 1 | 0 |
   | `short` | 2 | 0 |
   | `int` | 4 | 0 |
   | `long` | 8 | 0L |
   | `float` | 4 | 0.0f |
   | `double` | 8 | 0.0d |
   | `char` | 2 (Unicode) | `'\u0000'` |
   | `boolean` | JVM-dependent | false |

   - C/C++ operators **not** in Java: `sizeof`, `->`, `::` (scope resolution as in C++), unary `*`/`&` for pointers, `delete`.
   - Java-only operator: `>>>` (unsigned right shift).
   - `goto` and `const` are reserved words in Java but are not used.

   </details>

41. **Find the output of following Java code line:** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   ```java
   System.out.println(math.floor(-7.4)
   ```

   (a) -7  
   (b) -7.4  
   (c) -8  
   (d) -7.2

   answer: c — -8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) -8.** `Math.floor()` always rounds a number **down**, toward negative infinity, so `Math.floor(-7.4)` gives `-8.0`.

   **Why it is right**

   `Math.floor(x)` returns the **largest whole number that is less than or equal to x**. The result is a `double`. On a number line, the whole numbers around -7.4 are -8 and -7. Since -7 is *bigger* than -7.4, it cannot be the floor. The biggest whole number that is still not above -7.4 is **-8**. So Java prints `-8.0`, and the closest printed option is -8.

   Note: the code line in the question writes `math.floor` with a small `m` and misses a closing bracket. As written it would not compile, because Java is case-sensitive and the class is `Math`. The intended code is `System.out.println(Math.floor(-7.4));`, which I compiled and ran: it prints `-8.0`.

   ```java
   System.out.println(Math.floor(-7.4)); // -8.0
   System.out.println(Math.ceil(-7.4));  // -7.0
   ```

   **Why the other options are wrong**

   - -7 is the **ceiling** (`Math.ceil`), which rounds up toward positive infinity.
   - -7.4 is the input itself; floor never keeps a fractional part.
   - -7.2 has no link to the input at all.

   **Remember for the exam**

   | Method | Rule | 7.4 | -7.4 | 2.5 | -2.5 |
   |---|---|---|---|---|---|
   | `Math.floor()` | round down (toward -infinity), returns `double` | 7.0 | -8.0 | 2.0 | -3.0 |
   | `Math.ceil()` | round up (toward +infinity), returns `double` | 8.0 | -7.0 | 3.0 | -2.0 |
   | `Math.round()` | nearest whole number, ties go up; returns `long` (or `int` for float) | 7 | -7 | 3 | -2 |
   | `(int)` cast | drops the fraction (toward zero) | 7 | -7 | 2 | -2 |

   - For positive numbers floor and the `(int)` cast agree; for negative numbers they do not.

   </details>

42. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) Package defines a namespace in which classes are stored  
   (b) A package can contain other packages within  
   (c) Java uses file system directories to store packages  
   (d) A package can be renamed without renaming the directory, in which the classes are stored

   answer: d — A package can be renamed without renaming the directory, in which the classes are stored  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d)** "A package can be renamed without renaming the directory" is the incorrect statement. Java stores a package in a folder with the same name, so renaming a package means renaming its folder too.

   **Why it is right**

   A **package** is a group of related classes and interfaces. Each package works as a **namespace**: a separate naming area, so two classes with the same name can live in two different packages. Java maps each part of a package name to a folder on disk. For example `package com.bank.loan;` means the `.class` files must sit in the folder `com/bank/loan/`. The JVM finds classes by following this folder path, so the package name and the folder name must match. You cannot rename one and leave the other.

   **Why the other options are wrong (they are true statements)**

   - A package defines a namespace in which classes are stored: true.
   - A package can contain other packages (sub-packages), e.g. `java.util.concurrent` inside `java.util`: true.
   - Java uses file system directories to store packages: true.

   **Remember for the exam**

   - `package` must be the **first statement** in a source file (only comments may come before it).
   - `import java.util.*;` imports the classes of `java.util`, **not** its sub-packages.
   - `java.lang` is imported automatically.
   - Classes with no `package` statement go into the **default (unnamed) package**.
   - Package names are written in lowercase by convention, often the reversed domain name: `com.example.app`.
   - Default (no modifier) access means "visible only inside the same package".

   </details>

43. **Which keyword must be used to inherit class in java?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) extends  
   B) super  
   C) this  
   D) extend

   answer: A — extends  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) extends.** A Java class inherits from another class with the keyword `extends`.

   **Why it is right**

   **Inheritance** lets one class reuse the fields and methods of another class. The class that gives its members is the **superclass** (parent); the class that receives them is the **subclass** (child). In Java you write:

   ```java
   class Animal { void eat() { } }
   class Dog extends Animal { void bark() { } }  // Dog inherits eat()
   ```

   Now a `Dog` object can call both `bark()` and `eat()`.

   **Why the other options are wrong**

   - **B) super** refers to the parent class from inside the child, e.g. `super()` to call the parent constructor or `super.eat()` to call a parent method. It does not set up inheritance.
   - **C) this** refers to the current object.
   - **D) extend** (without the s) is not a Java keyword, so it causes a compile error.

   **Remember for the exam**

   - `class B extends A` → class inherits a class.
   - `class B implements I1, I2` → class implements interfaces (many allowed).
   - `interface J extends I1, I2` → an interface can extend several interfaces.
   - A class can `extend` only **one** class (no multiple inheritance of classes in Java).
   - Every class silently extends `java.lang.Object` if it extends nothing else.
   - A `final` class (e.g. `String`) cannot be extended.
   - In C++ inheritance uses a colon: `class Dog : public Animal`.

   </details>

44. **A class that is inherited in java is called a ________.** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) sub class  
   B) super class  
   C) state class  
   D) implement class

   answer: B — super class  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) super class.** The class that is inherited *from* (the one that gives its members) is called the **superclass**, also known as the parent or base class.

   **Why it is right**

   In `class Dog extends Animal`, `Dog` takes the fields and methods of `Animal`. `Animal` is the class being inherited, so it is the **superclass**. `Dog` is the class doing the inheriting, so it is the **subclass** (child or derived class). An easy memory trick: the superclass sits "above" in the family tree, the subclass sits "below".

   ```java
   class Animal { }              // superclass (parent, base)
   class Dog extends Animal { }  // subclass (child, derived)
   ```

   ![Diagram of the five types of inheritance: single, multiple, multilevel, hierarchical and hybrid](images/oop-types-of-inheritance.jpg)
   *Figure: Types of inheritance. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **A) sub class** is the class that *inherits*, not the class that is inherited.
   - **C) state class** is not an inheritance term.
   - **D) implement class** is not a standard term; `implements` is the keyword a class uses for interfaces.

   **Remember for the exam**

   | Name of the giver | Name of the receiver |
   |---|---|
   | superclass | subclass |
   | parent class | child class |
   | base class (C++) | derived class (C++) |

   - Java supports single, multilevel and hierarchical inheritance with classes.
   - Multiple and hybrid inheritance are achieved in Java only through **interfaces**.
   - Inheritance shows an **IS-A** relationship (a Dog IS-A Animal); composition shows **HAS-A**.
   - Private members of the superclass are not directly accessible in the subclass, and constructors are not inherited.

   </details>

45. **In java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) None of above

   answer: D — None of above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) None of above.** In Java an object is created with the **`new`** operator, and `new` is not one of the other options.

   **Why it is right**

   A **class** is a blueprint, and an **object** is a real instance built from that blueprint. The `new` operator does three things: it allocates memory for the object on the **heap** (the memory area for objects), it calls the class's **constructor** (a special method that sets the starting values), and it returns a **reference** (an address-like handle) to the new object.

   ```java
   Box b = new Box();   // declare a reference, then create the object with new
   ```

   **Why the other options are wrong**

   - `class` is the keyword that **defines** a class; it does not create an object.
   - `scanf` is a **C** input function; Java has no such operator.
   - `print` is a method that **displays** output (`System.out.print`); it creates nothing.

   **Remember for the exam**

   - `new` also creates arrays: `int[] a = new int[5];`
   - Other ways to get an object: `clone()`, deserialization, reflection (`Constructor.newInstance()`), and string literals such as `"abc"`.
   - Objects live on the **heap**; reference variables inside methods live on the **stack**.
   - An object with no references left is removed by the **garbage collector**; Java has no `delete` operator.
   - In C++, `new` also creates objects on the heap, but you must free them with `delete`.

   </details>

46. **In java, which one will be used for comprising whether the two String object str1 and str2 are same?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) str1=str2  
   B) str1.equalsIgnoreCase(str2)  
   C) str1==str2  
   D) All of above

   answer: B — str1.equalsIgnoreCase(str2)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) `str1.equalsIgnoreCase(str2)`.** Of the printed options, it is the only one that compares the **contents** of the two strings. The usual best answer, `str1.equals(str2)`, is not listed.

   **Why it is right**

   A `String` variable holds a **reference** (a handle) to a string object. To check whether two strings hold the same text you must call a method that compares their characters:

   - `equals()` compares content and is **case-sensitive**.
   - `equalsIgnoreCase()` compares content and **ignores case**, so `"abc"` and `"ABC"` count as equal.

   ```java
   String s1 = new String("abc"), s2 = new String("abc");
   System.out.println(s1 == s2);                  // false (two different objects)
   System.out.println(s1.equals(s2));             // true  (same text)
   System.out.println(s1.equalsIgnoreCase("ABC")); // true
   ```

   Ambiguity: if the question means "are both variables the *same object*", then `==` (option C) would be the answer. The keys used for this exam take "same" to mean "same text", so B is kept.

   **Why the other options are wrong**

   - **A) `str1=str2`** is assignment, not comparison; it copies the reference.
   - **C) `str1==str2`** compares references (memory addresses), not text, so two equal strings made with `new` give `false`.
   - **D) All of above** is wrong because A is not a comparison at all.

   **Remember for the exam**

   | Way | Compares | Case-sensitive? | Returns |
   |---|---|---|---|
   | `==` | references (same object?) | - | boolean |
   | `equals()` | content | yes | boolean |
   | `equalsIgnoreCase()` | content | no | boolean |
   | `compareTo()` | content, in dictionary order | yes | int (0, negative, positive) |
   | `compareToIgnoreCase()` | content, dictionary order | no | int |

   - String literals with the same text share one object in the **string pool**, so `"abc" == "abc"` is `true`, but do not rely on it.

   </details>

47. **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   A) Array  
   B) Stack  
   C) Queue  
   D) Tree

   answer: B — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Stack.** Every recursive call is stored as a frame on the **call stack**, a last-in, first-out (LIFO) structure.

   **Why it is right**

   **Recursion** means a method calls itself. Each call needs its own copy of its parameters, local variables and the **return address** (where to continue when it finishes). This bundle is called a **stack frame** or activation record. When a method is called, its frame is **pushed** onto the call stack; when it returns, the frame is **popped**. The last call made is the first to finish, which is exactly how a stack works.

   Call stack for `fact(3)` at its deepest point:

   | Stack (top first) | Waiting to compute |
   |---|---|
   | `fact(1)` | returns 1 |
   | `fact(2)` | 2 * fact(1) |
   | `fact(3)` | 3 * fact(2) |
   | `main()` | prints the result |

   Then the frames pop in reverse order: 1, then 2, then 6.

   **Why the other options are wrong**

   - **A) Array** has no built-in push/pop order for method calls.
   - **C) Queue** is first-in, first-out, so the first call would finish first; that does not match how calls return.
   - **D) Tree** can *draw* the calls of a recursion (a recursion tree), but the run-time memory is managed as a stack.

   **Remember for the exam**

   - Too deep or endless recursion fills the stack → Java throws `StackOverflowError`.
   - Every recursion needs a **base case** that stops the calls.
   - Any recursive algorithm can be rewritten with a loop and an explicit stack.
   - Stack is also used for: function calls, undo, expression evaluation, infix-to-postfix conversion, DFS, backtracking.
   - Queue is used for: BFS, CPU scheduling, printer spooling.

   </details>

48. **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) Package defines a namespace in which classes are stored  
   B) A package can contain other packages within  
   C) A package can be renamed without renaming the directory, in which the classes are stored  
   D) Java uses file system directories to store packages

   answer: C — A package can be renamed without renaming the directory, in which the classes are stored  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C)** "A package can be renamed without renaming the directory" is the incorrect statement. Java stores a package in a folder with the same name, so renaming a package means renaming its folder too.

   **Why it is right**

   A **package** is a group of related classes and interfaces. Each package works as a **namespace**: a separate naming area, so two classes with the same name can live in two different packages. Java maps each part of a package name to a folder on disk. For example `package com.bank.loan;` means the `.class` files must sit in the folder `com/bank/loan/`. The JVM finds classes by following this folder path, so the package name and the folder name must match. You cannot rename one and leave the other.

   **Why the other options are wrong (they are true statements)**

   - A package defines a namespace in which classes are stored: true.
   - A package can contain other packages (sub-packages), e.g. `java.util.concurrent` inside `java.util`: true.
   - Java uses file system directories to store packages: true.

   **Remember for the exam**

   - `package` must be the **first statement** in a source file (only comments may come before it).
   - `import java.util.*;` imports the classes of `java.util`, **not** its sub-packages.
   - `java.lang` is imported automatically.
   - Classes with no `package` statement go into the **default (unnamed) package**.
   - Package names are written in lowercase by convention, often the reversed domain name: `com.example.app`.
   - Default (no modifier) access means "visible only inside the same package".

   </details>

49. **Which component is used to compile, debug and execute in Java program?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) JVM  
   B) JDK  
   C) JIT  
   D) JRE

   answer: B — JDK  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) JDK.** The **Java Development Kit (JDK)** has everything needed to compile, debug and run a Java program: the compiler `javac`, the debugger `jdb`, the launcher `java`, and a full JRE.

   **Why it is right**

   Think of the three parts as boxes inside boxes. The **JVM** (Java Virtual Machine) runs bytecode. The **JRE** (Java Runtime Environment) is the JVM plus the standard class libraries, so it can *run* programs. The **JDK** is the JRE plus development tools, so it can also *build* and *debug* programs. Only the JDK contains `javac` and `jdb`.

   ![Diagram showing the JDK as an outer box that contains the JRE (made of the JVM plus the library set) and the development tools such as the Java compiler and Java debugger](images/oop-jdk-jre-jvm-components.webp)
   *Figure: JDK = JRE + development tools; JRE = JVM + libraries. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **JVM** only executes bytecode; it has no compiler or debugger.
   - **JIT** (Just-In-Time compiler) is a part *inside* the JVM that turns often-used bytecode into machine code while the program runs. It does not compile `.java` source files.
   - **JRE** can run a program but cannot compile or debug it, because it has no `javac` or `jdb`.

   **Remember for the exam**

   | Part | Contains | Job |
   |---|---|---|
   | JDK | JRE + `javac`, `jdb`, `jar`, `javadoc` | develop: compile, debug, run |
   | JRE | JVM + class libraries | run only |
   | JVM | class loader, bytecode verifier, interpreter, JIT, garbage collector | execute bytecode |

   - `javac` turns `.java` source into `.class` **bytecode**; the JVM runs the bytecode.
   - Bytecode is the same on every system, which is why Java is "write once, run anywhere".
   - The JVM is platform **dependent**; the bytecode is platform **independent**.

   </details>

50. **int C=10; System.out.println(C--); gives a output of-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) 10  
   B) 11  
   C) 9  
   D) 8

   answer: A — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 10.** `C--` is a **post-decrement**: the old value of `C` (10) is used in `println` first, and only after that does `C` become 9.

   **Why it is right**

   A decrement operator subtracts 1 from a variable. Where you put the `--` decides *when* the change is seen:

   - **Post-decrement** `C--`: use the current value, then subtract 1.
   - **Pre-decrement** `--C`: subtract 1 first, then use the new value.

   Step by step:

   ```java
   int C = 10;
   System.out.println(C--); // prints 10, then C becomes 9
   System.out.println(C);   // would print 9
   ```

   I compiled and ran this code; the first line prints `10`.

   **Why the other options are wrong**

   - 11 would need an increment (`C++` or `++C`), not a decrement.
   - 9 is what `--C` (pre-decrement) would print, or what `C` holds after the line.
   - 8 would need two decrements.

   **Remember for the exam**

   | Expression (start x = 10) | Value used | x afterwards |
   |---|---|---|
   | `x++` | 10 | 11 |
   | `++x` | 11 | 11 |
   | `x--` | 10 | 9 |
   | `--x` | 9 | 9 |

   - These operators work only on variables, not on constants: `5++` is a compile error.
   - `x = x++;` leaves `x` unchanged in Java (the old value is assigned back).

   </details>

51. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Dynamic  
   (b) const  
   (c) a and b  
   (d) none of the mentioned

   answer: b — const  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) const.** In vector arithmetic the operands should be passed as **`const` references** (`const Vector&`), so the function reads them quickly without copying and cannot change them by mistake.

   **Why it is right**

   "Vector arithmetic" means adding, subtracting or scaling vectors, usually by **overloading** operators such as `+` and `-` (giving them a meaning for your own class). Such an operator only needs to *read* its inputs and produce a new result. A **reference** (`&`) avoids copying the whole vector, which saves time and memory. Adding **`const`** promises that the inputs will not be changed, and it lets the operator accept temporary values such as the result of `a + b`. This keeps the result accurate and safe.

   ```cpp
   Vec operator+(const Vec& a, const Vec& b) {
       return Vec(a.x + b.x, a.y + b.y);   // inputs read-only, new object returned
   }
   ```

   **Why the other options are wrong**

   - **(a) Dynamic** is not a kind of reference in C++.
   - **(c) a and b** is wrong because "dynamic reference" is not a valid choice.
   - **(d) none of the mentioned** is wrong because `const` reference is correct.

   **Remember for the exam**

   | Operator | Parameters | Returns |
   |---|---|---|
   | `a + b`, `a - b`, `a * k` | `const T&` | new `T` by value |
   | `a += b` | left as `T&`, right as `const T&` | `T&` (reference to left) |
   | `v[i]` | index | `T&` (so it can be assigned) |

   - A plain (non-const) reference cannot bind to a temporary; a `const` reference can.
   - Operators that cannot be overloaded in C++: `::`, `.`, `.*`, `?:`, `sizeof`.

   </details>

52. **Multi Threaded programs are ----------------** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Lesser prone to deadlocks  
   (b) more porn to deadlocks  
   (c) not at all prone to deadlock  
   (d) always results in deadlocks

   answer: b — more porn to deadlocks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) more prone to deadlocks.** Many threads share resources and locks, so a multithreaded program has a higher chance of a **deadlock** than a single-threaded one.

   **Why it is right**

   A **thread** is a small unit of a program that runs at the same time as other threads in the same process. Threads often share data, so they use **locks** (in Java, `synchronized`) to take turns. A **deadlock** happens when two or more threads each hold a lock and wait forever for a lock the other one holds. Example: thread T1 holds lock A and waits for lock B, while thread T2 holds lock B and waits for lock A. Neither can go on. A single-threaded program has nobody to wait for, so this cannot happen there. That is why multithreaded programs are *more prone* (more likely) to deadlocks, though not guaranteed to have them.

   **Why the other options are wrong**

   - **(a) Lesser prone** is the opposite of the truth.
   - **(c) Not at all prone** is wrong; deadlock is a well-known risk of multithreading.
   - **(d) Always result in deadlocks** is wrong; a well-designed program (for example, one that always takes locks in the same order) never deadlocks.

   **Remember for the exam**

   - Four **Coffman conditions** must all hold for deadlock: mutual exclusion, hold and wait, no preemption, circular wait.
   - Break any one condition to prevent deadlock (e.g. fixed lock order breaks circular wait).
   - **Livelock**: threads keep reacting to each other but make no progress.
   - **Starvation**: a thread never gets the resource because others keep taking it.
   - **Race condition**: result depends on the timing of threads; fixed with `synchronized` or locks.

   </details>

53. **Which of the following is a valid declaration titan object of class Box?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   (a) Box obj = new Box();  
   (b) Box obj =new Box;  
   (c) obj = new Box();  
   (d) new Box obi;

   answer: a — Box obj = new Box();  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) `Box obj = new Box();`** This one line declares a reference variable of type `Box` and creates a new `Box` object with `new` and the constructor call `Box()`.

   **Why it is right**

   Creating an object in Java has two parts. First you **declare** a reference variable: `Box obj;` This only makes a name that can point to a `Box`. Then you **instantiate** the object with `new Box()`. The empty brackets `()` are the call to the class's **constructor**. Joined together you get `Box obj = new Box();`.

   **Why the other options are wrong**

   - `Box obj = new Box;` is missing the brackets of the constructor call. The compiler reports `'(' or '[' expected`.
   - `obj = new Box();` has no type, so it is only valid if `obj` was already declared earlier. On its own it is not a declaration.
   - `new Box obj;` puts the words in the wrong order and has no constructor call.

   **Remember for the exam**

   - Syntax: `ClassName ref = new ClassName(arguments);`
   - `Box obj;` alone creates **no object**; `obj` is just a reference (a field like this starts as `null`).
   - If a class has no constructor, Java adds a **default no-argument constructor** for it.
   - Several references can point to the same object: `Box b2 = obj;` makes no copy.
   - In C++ you can write `Box obj;` to make an object directly, but Java always needs `new`.

   </details>

54. **What is the value of d after this line of code has been executed?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025], [ICB Assistant Programmer 2017 nipu bhai mcq 1032]*
   ```java
   double d = Math.round(2.5 + Math.random());
   ```

   (a) 2  
   (b) 2.5  
   (c) 3  
   (d) 4

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 3.** `2.5 + Math.random()` is always at least 2.5 and below 3.5, and `Math.round()` turns every value in that range into 3.

   **Why it is right**

   Step 1: `Math.random()` returns a `double` from 0.0 (included) up to 1.0 (not included).

   Step 2: so `2.5 + Math.random()` lies in the range 2.5 ≤ value < 3.5.

   Step 3: `Math.round()` rounds to the **nearest** whole number, and a value exactly halfway goes **up**. So 2.5 becomes 3, and anything up to 3.4999... also becomes 3.

   Step 4: `Math.round(double)` returns a `long` (3), which is widened to `double` when stored in `d`, so `d` holds `3.0`.

   ```java
   double d = Math.round(2.5 + Math.random());
   System.out.println(d);   // always 3.0
   ```

   I ran this line one million times; the smallest and largest result were both `3.0`.

   **Why the other options are wrong**

   - **(a) 2** would need a value below 2.5, which can never happen.
   - **(b) 2.5** is impossible because `Math.round()` always gives a whole number.
   - **(d) 4** would need a value of 3.5 or more, but `Math.random()` never reaches 1.0.

   **Remember for the exam**

   - `Math.round(x)` = `Math.floor(x + 0.5)`: 2.5 → 3, -2.5 → -2, 3.49 → 3.
   - `Math.round(double)` returns `long`; `Math.round(float)` returns `int`.
   - `Math.rint(x)` rounds a tie to the nearest **even** number: `rint(2.5)` = 2.0.
   - Random integer from 1 to 6: `(int)(Math.random() * 6) + 1`.

   </details>

55. **In java, which operator is used to create an object?** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   A) class  
   B) scanf  
   C) print  
   D) None

   answer: D — None  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) None.** In Java an object is created with the **`new`** operator, and `new` is not one of the other options.

   **Why it is right**

   A **class** is a blueprint, and an **object** is a real instance built from that blueprint. The `new` operator does three things: it allocates memory for the object on the **heap** (the memory area for objects), it calls the class's **constructor** (a special method that sets the starting values), and it returns a **reference** (an address-like handle) to the new object.

   ```java
   Box b = new Box();   // declare a reference, then create the object with new
   ```

   **Why the other options are wrong**

   - `class` is the keyword that **defines** a class; it does not create an object.
   - `scanf` is a **C** input function; Java has no such operator.
   - `print` is a method that **displays** output (`System.out.print`); it creates nothing.

   **Remember for the exam**

   - `new` also creates arrays: `int[] a = new int[5];`
   - Other ways to get an object: `clone()`, deserialization, reflection (`Constructor.newInstance()`), and string literals such as `"abc"`.
   - Objects live on the **heap**; reference variables inside methods live on the **stack**.
   - An object with no references left is removed by the **garbage collector**; Java has no `delete` operator.
   - In C++, `new` also creates objects on the heap, but you must free them with `delete`.

   </details>

56. **Which of the following produce an answer that is closest in value to a double, d, while not being greater than d?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 229 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) (int.Math.min(d))  
   B) (int.Math.max(d))  
   C) int.Math.abs(d))  
   D) (int).Math.floor(d))

   answer: D — (int).Math.floor(d))  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) `(int)Math.floor(d)`.** `Math.floor(d)` gives the largest whole number that is **not greater than** `d`, which is the closest value to `d` from below; the `(int)` cast then makes it an `int`.

   **Why it is right**

   The question wants a value that is as close to `d` as possible but never above it. That is exactly the definition of the **floor**: the biggest whole number ≤ d. For example, if `d = 7.9`, `Math.floor(d)` is `7.0`, and `(int)Math.floor(d)` is `7`. If `d = -7.4`, the floor is `-8`, which is still not greater than `d`.

   ```java
   double d = 7.9;
   System.out.println((int) Math.floor(d));     // 7
   System.out.println((int) Math.floor(-7.4));  // -8
   ```

   The options are printed with typing mistakes (extra dots and brackets); the intended code for D is `(int) Math.floor(d)`.

   **Why the other options are wrong**

   - **A) `Math.min(d)`** and **B) `Math.max(d)`** need **two** arguments (`Math.min(a, b)`); with one value they do not compile, and they do not round anything.
   - **C) `Math.abs(d)`** gives the distance from zero; for a negative `d` it is bigger than `d`.

   **Remember for the exam**

   - `Math.floor()` → round down; `Math.ceil()` → round up; both return `double`.
   - `Math.round()` → nearest whole number, returns `long` (for `double`) or `int` (for `float`).
   - `(int)` cast alone drops the fraction toward zero: `(int)-7.4` is `-7`, which is **greater** than -7.4, so a plain cast is not the floor for negatives.
   - `Math.abs(-5)` = 5; `Math.max(3, 8)` = 8; `Math.min(3, 8)` = 3.

   </details>

57. **Which component is used to compile, Debug and execute java program?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) JVM  
   (b) JDK  
   (c) JIT  
   (d) JRE

   answer: b — JDK  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) JDK.** The **Java Development Kit (JDK)** has everything needed to compile, debug and run a Java program: the compiler `javac`, the debugger `jdb`, the launcher `java`, and a full JRE.

   **Why it is right**

   Think of the three parts as boxes inside boxes. The **JVM** (Java Virtual Machine) runs bytecode. The **JRE** (Java Runtime Environment) is the JVM plus the standard class libraries, so it can *run* programs. The **JDK** is the JRE plus development tools, so it can also *build* and *debug* programs. Only the JDK contains `javac` and `jdb`.

   **Why the other options are wrong**

   - **JVM** only executes bytecode; it has no compiler or debugger.
   - **JIT** (Just-In-Time compiler) is a part *inside* the JVM that turns often-used bytecode into machine code while the program runs. It does not compile `.java` source files.
   - **JRE** can run a program but cannot compile or debug it, because it has no `javac` or `jdb`.

   **Remember for the exam**

   | Part | Contains | Job |
   |---|---|---|
   | JDK | JRE + `javac`, `jdb`, `jar`, `javadoc` | develop: compile, debug, run |
   | JRE | JVM + class libraries | run only |
   | JVM | class loader, bytecode verifier, interpreter, JIT, garbage collector | execute bytecode |

   - `javac` turns `.java` source into `.class` **bytecode**; the JVM runs the bytecode.
   - Bytecode is the same on every system, which is why Java is "write once, run anywhere".
   - The JVM is platform **dependent**; the bytecode is platform **independent**.

   </details>

58. **What is the output of the following Java code?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*
   ```java
   int C = 10;
   System.out.println(C--);
   ```

   (a) 10  
   (b) 11  
   (c) 9  
   (d) 8

   answer: a — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 10.** `C--` is a **post-decrement**: the old value of `C` (10) is used in `println` first, and only after that does `C` become 9.

   **Why it is right**

   A decrement operator subtracts 1 from a variable. Where you put the `--` decides *when* the change is seen:

   - **Post-decrement** `C--`: use the current value, then subtract 1.
   - **Pre-decrement** `--C`: subtract 1 first, then use the new value.

   Step by step:

   ```java
   int C = 10;
   System.out.println(C--); // prints 10, then C becomes 9
   System.out.println(C);   // would print 9
   ```

   I compiled and ran this code; the first line prints `10`.

   **Why the other options are wrong**

   - 11 would need an increment (`C++` or `++C`), not a decrement.
   - 9 is what `--C` (pre-decrement) would print, or what `C` holds after the line.
   - 8 would need two decrements.

   **Remember for the exam**

   | Expression (start x = 10) | Value used | x afterwards |
   |---|---|---|
   | `x++` | 10 | 11 |
   | `++x` | 11 | 11 |
   | `x--` | 10 | 9 |
   | `--x` | 9 | 9 |

   - These operators work only on variables, not on constants: `5++` is a compile error.
   - `x = x++;` leaves `x` unchanged in Java (the old value is assigned back).

   </details>

59. **Which one of these interfaces is implemented by thread class?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) Set  
   B) Connections  
   C) Runnable  
   D) None of above

   answer: C — Runnable  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Runnable.** The `Thread` class implements the **`Runnable`** interface, which declares a single method, `public void run()`.

   **Why it is right**

   An **interface** is a list of methods that a class promises to provide. `Runnable` has just one method, `run()`, which holds the code a thread should execute. The official Java documentation lists `Runnable` as the only interface that `Thread` implements. This gives two ways to create a thread:

   ```java
   class MyThread extends Thread {          // way 1: extend Thread
       public void run() { System.out.println("running"); }
   }
   class MyTask implements Runnable {       // way 2: implement Runnable
       public void run() { System.out.println("running"); }
   }
   new MyThread().start();
   new Thread(new MyTask()).start();
   ```

   **Why the other options are wrong**

   - **A) Set** is a collection interface (no duplicate elements); it has nothing to do with threads.
   - **B) Connections** is not a Java interface (`Connection` belongs to JDBC for databases).
   - **D) None of above** is wrong because `Runnable` is listed.

   **Remember for the exam**

   - Call `start()`, not `run()`: `start()` creates a new thread that then calls `run()`; calling `run()` directly just runs it in the current thread.
   - Implementing `Runnable` is preferred because the class can still extend another class.
   - `Callable` (in `java.util.concurrent`) is like `Runnable` but returns a value and can throw checked exceptions.
   - Thread states: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.
   - Thread priority ranges from 1 (MIN) to 10 (MAX); default is 5 (NORM).

   </details>

60. **Which of the keywords can be used in a subclass to call the constructor of superclass?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 315], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   A) Extent  
   B) Extends  
   C) Super  
   D) This

   answer: C — Super  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Super.** The keyword `super` (written in lowercase in code) calls the superclass constructor: `super(...)` as the first statement of a subclass constructor.

   **Why it is right**

   When you create a subclass object, the parent part of the object must be set up first. The subclass constructor does this by calling `super(...)` with the arguments the parent constructor needs:

   ```java
   class Person {
       String name;
       Person(String name) { this.name = name; }
   }
   class Student extends Person {
       int roll;
       Student(String name, int roll) {
           super(name);      // calls Person(String)
           this.roll = roll;
       }
   }
   ```

   If you write no `super(...)` yourself, Java silently inserts `super();`, which calls the parent's no-argument constructor.

   **Why the other options are wrong**

   - **A) Extent** is not a Java keyword.
   - **B) Extends** sets up inheritance in the class header; it does not call a constructor.
   - **D) This** refers to the current object; `this(...)` calls **another constructor of the same class**, not the parent's.

   **Remember for the exam**

   | Use | Meaning |
   |---|---|
   | `super(...)` | call parent constructor (must be the first statement) |
   | `super.method()` | call the parent's version of an overridden method |
   | `super.field` | use a parent field hidden by a child field |
   | `this(...)` | call another constructor of the same class (first statement) |
   | `this.field` | use the current object's field |

   - A constructor cannot contain both `super(...)` and `this(...)`, since each must be first.
   - Constructors run from parent to child (top of the hierarchy first).

   </details>

61. **Multiple inheritances in Java can be implemented using which of the following?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) Interfaces  
   B) Multithreading  
   C) Protected methods  
   D) Private methods

   answer: A — Interfaces  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Interfaces.** A Java class can extend only one class, but it can **implement many interfaces**, so multiple inheritance in Java is achieved with interfaces.

   **Why it is right**

   **Multiple inheritance** means one class gets features from two or more parents. Java does not allow a class to extend two classes, because of the **diamond problem**: if both parents had a method with the same name, the child would not know which one to use. An **interface** is a contract that lists methods a class must provide. Since a class may implement several interfaces, it can take the "type" and behaviour of many parents:

   ```java
   interface Land  { void drive(); }
   interface Water { void sail(); }
   class Amphibious implements Land, Water {
       public void drive() { }
       public void sail()  { }
   }
   ```

   ![Diagram of multiple inheritance: an AmphibiousVehicle class inherits from both a LandVehicle and a WaterVehicle](images/oop-multiple-inheritance-land-water-vehicle.webp)
   *Figure: The idea of multiple inheritance (one child, two parents); in Java the parents would be interfaces. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **B) Multithreading** is running several threads at once; it is not about inheritance.
   - **C) Protected methods** and **D) Private methods** are access levels. They control who can see a member, not how many parents a class has.

   **Remember for the exam**

   - `class C extends A implements I1, I2` is legal; `class C extends A, B` is not.
   - An interface can `extend` several interfaces.
   - Since Java 8 interfaces may have `default` and `static` methods; if two interfaces give the same default method, the class must override it.
   - C++ supports multiple inheritance with classes and solves the diamond problem with **virtual inheritance**.
   - Interface fields are automatically `public static final`; methods are `public abstract` unless `default`/`static`/`private`.

   </details>

62. **Which of the following is a valid declaration of an object of class Box?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) Box obj = new Box();  
   B) Box obj = new Box;  
   C) obj = new Box();  
   D) new Box obj;

   answer: A — Box obj = new Box();  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) `Box obj = new Box();`** This one line declares a reference variable of type `Box` and creates a new `Box` object with `new` and the constructor call `Box()`.

   **Why it is right**

   Creating an object in Java has two parts. First you **declare** a reference variable: `Box obj;` This only makes a name that can point to a `Box`. Then you **instantiate** the object with `new Box()`. The empty brackets `()` are the call to the class's **constructor**. Joined together you get `Box obj = new Box();`.

   **Why the other options are wrong**

   - `Box obj = new Box;` is missing the brackets of the constructor call. The compiler reports `'(' or '[' expected`.
   - `obj = new Box();` has no type, so it is only valid if `obj` was already declared earlier. On its own it is not a declaration.
   - `new Box obj;` puts the words in the wrong order and has no constructor call.

   **Remember for the exam**

   - Syntax: `ClassName ref = new ClassName(arguments);`
   - `Box obj;` alone creates **no object**; `obj` is just a reference (a field like this starts as `null`).
   - If a class has no constructor, Java adds a **default no-argument constructor** for it.
   - Several references can point to the same object: `Box b2 = obj;` makes no copy.
   - In C++ you can write `Box obj;` to make an object directly, but Java always needs `new`.

   </details>

63. **Source code is a(an) ----------------** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) Program  
   (b) List of commands  
   (c) Source of variables  
   (d) Explanation of the algorithm

   answer: a — Program  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Program.** Source code is the **program** written by a programmer in a human-readable programming language such as C, Java or Python.

   **Why it is right**

   **Source code** is the plain text a programmer types, following the rules of a programming language. A computer's processor cannot run this text directly. A **compiler** (translates the whole program at once) or an **interpreter** (translates and runs it line by line) turns it into **machine code** (also called object code), the 0s and 1s the processor understands. So source code is the program in its original, human-readable form.

   **Why the other options are wrong**

   - **(b) List of commands** is too vague; a program contains much more than commands (variables, functions, classes, comments).
   - **(c) Source of variables** is not a meaning of source code.
   - **(d) Explanation of the algorithm** describes pseudocode or documentation, not source code.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Source code | program text written by humans (`.c`, `.java`, `.py`) |
   | Object code | output of the compiler, machine-level (`.o`, `.obj`) |
   | Bytecode | Java's intermediate code (`.class`) run by the JVM |
   | Executable | final runnable file after linking (`.exe`) |
   | Pseudocode | informal, language-free description of an algorithm |

   - Compiler: whole program at once, faster execution (C, C++).
   - Interpreter: line by line, stops at the first error (Python, JavaScript).
   - Assembler: turns assembly language into machine code.

   </details>

64. **In Java, which operator is used to create an object ---** *[ICB Assistant Programmer 2017 nipu bhai mcq 295], [ICB Assistant Programmer 2017 nipu bhai mcq 298]*  
   (a) class  
   (b) new  
   (c) print  
   (d) None of the above

   answer: b — new  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) new.** In Java an object is created with the **`new`** operator, and `new` is not one of the other options.

   **Why it is right**

   A **class** is a blueprint, and an **object** is a real instance built from that blueprint. The `new` operator does three things: it allocates memory for the object on the **heap** (the memory area for objects), it calls the class's **constructor** (a special method that sets the starting values), and it returns a **reference** (an address-like handle) to the new object.

   ```java
   Box b = new Box();   // declare a reference, then create the object with new
   ```


   **Why the other options are wrong**

   - `class` is the keyword that **defines** a class; it does not create an object.
   - `scanf` is a **C** input function; Java has no such operator.
   - `print` is a method that **displays** output (`System.out.print`); it creates nothing.

   **Remember for the exam**

   - `new` also creates arrays: `int[] a = new int[5];`
   - Other ways to get an object: `clone()`, deserialization, reflection (`Constructor.newInstance()`), and string literals such as `"abc"`.
   - Objects live on the **heap**; reference variables inside methods live on the **stack**.
   - An object with no references left is removed by the **garbage collector**; Java has no `delete` operator.
   - In C++, `new` also creates objects on the heap, but you must free them with `delete`.

   </details>

65. **In Java, which one is used to check whether the two String objects str1 and str2 are the same?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) str1 == str2  
   (b) str1.equalsIgnoreCase(str2)  
   (c) str1 == str2  
   (d) All of the above

   answer: b — str1.equalsIgnoreCase(str2)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) str1.equalsIgnoreCase(str2).** It is the only printed option that compares the *text* inside the two strings, which is what "the same strings" normally means. It ignores upper and lower case.

   **How Java compares strings**

   A `String` variable holds a *reference*, which is the address of a String object in memory. So there are two different questions you can ask:

   - Do both variables point to the **same object**? Use `==`.
   - Do both strings hold the **same characters**? Use `equals()` (case matters) or `equalsIgnoreCase()` (case ignored).

   ```java
   String s1 = "Java";
   String s2 = new String("Java");
   String s3 = "JAVA";
   System.out.println(s1 == s2);                // false: two different objects
   System.out.println(s1.equals(s2));           // true: same text
   System.out.println(s1.equalsIgnoreCase(s3)); // true: same text, case ignored
   ```

   **Why the other options are wrong**

   - (a) and (c) `str1 == str2`: these are printed twice. `==` only checks if both references point to one object. Two strings with the same text can still be different objects, so `==` can say `false`.
   - (d) All of the above: `==` does not compare content, so not all options are right.

   Note: the question is loosely printed. If it meant "the same object", `==` would be the answer, but it appears twice. The source's original option was most likely `equals()`.

   **Remember for the exam**

   | Expression | What it checks | Case-sensitive? |
   |---|---|---|
   | `s1 == s2` | same object (reference) | n/a |
   | `s1.equals(s2)` | same characters | yes |
   | `s1.equalsIgnoreCase(s2)` | same characters | no |
   | `s1.compareTo(s2)` | dictionary order: 0 if equal, negative if s1 comes first, positive if after | yes |

   - String literals with the same text share one object in the *string pool*, so `"a" == "a"` is `true`. `new String("a")` always makes a new object.

   </details>

66. **A class that is inherited in java is called a ________.** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) Subclass  
   B) Super class  
   C) Static class  
   D) Implement class

   answer: B — Super class  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Super class.** The class whose members are inherited is called the **superclass** (also called *parent class* or *base class*).

   **What inheritance means**

   *Inheritance* lets one class reuse the fields and methods of another class. In Java we write it with the keyword `extends`.

   ```java
   class Animal { void eat() { System.out.println("eating"); } }
   class Dog extends Animal { void bark() { System.out.println("barking"); } }
   ```

   Here `Animal` is **inherited**, so it is the superclass. `Dog` **inherits**, so it is the subclass. A `Dog` object can call both `eat()` and `bark()`.

   ![Inheritance diagram: an Animal class at the top as the superclass, with Dog, Cat and Cow classes below it as subclasses, arrows pointing up to Animal](images/oop-java-inheritance-superclass-animal-subclasses.webp)
   *Figure: Animal is the superclass; Dog, Cat and Cow are subclasses. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - A) Subclass: this is the class that *does* the inheriting (the child), not the one being inherited.
   - C) Static class: a class marked `static` (only allowed for nested classes in Java); it has nothing to do with inheritance.
   - D) Implement class: not a Java term. A class *implements* an interface with the `implements` keyword.

   **Remember for the exam**

   | Inherited class | Inheriting class |
   |---|---|
   | Superclass | Subclass |
   | Parent class | Child class |
   | Base class | Derived class |

   - Keyword: `extends` for class-to-class, `implements` for class-to-interface.
   - Java does not allow multiple inheritance of classes (one class cannot extend two classes); it uses interfaces for that.
   - Every class in Java finally inherits from `java.lang.Object`.
   - A `final` class cannot be inherited.

   </details>

67. **In Java, which operator is used to create an object-** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Class  
   B) scanf  
   C) Print  
   D) none of them

   answer: D — none of them  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) none of them.** In Java an object is created with the `new` operator, and `new` is not among the printed options.

   **How `new` works**

   ```java
   Student s = new Student();
   ```

   The `new` operator does three jobs:

   - It **allocates memory** for the object on the *heap* (the memory area for objects).
   - It **calls the constructor**, a special method that sets the starting values of the object.
   - It **returns a reference** (the address of the object), which is stored in the variable `s`.

   **Why the other options are wrong**

   - A) Class: `class` is the keyword used to *define* a class (the blueprint). It does not create an object.
   - B) scanf: this is a C library function that reads input. It does not exist in Java.
   - C) Print: printing is done with `System.out.print()`. It only shows output.

   **Remember for the exam**

   - `new` creates objects and also arrays: `int[] a = new int[5];`
   - Class = blueprint; object = an instance (a real copy) of that class.
   - Objects live on the heap; the reference variable lives on the stack.
   - Java has no `delete` operator. Unused objects are removed by the *garbage collector*.
   - In C++, `new` creates an object and `delete` frees it.

   </details>

68. **In Java, which operator is used to create an object?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) class  
   B) scanf  
   C) print  
   D) New

   answer: D — New  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) New.** The `new` operator creates an object in Java. (In real code it is written in lowercase: `new`.)

   **How `new` works**

   ```java
   Car c = new Car();
   ```

   - `new` reserves memory for a `Car` object on the *heap*, the memory area where objects live.
   - It then calls the *constructor* `Car()`, which gives the object its starting values.
   - Finally it returns a *reference* (the object's address), which is stored in `c`.

   **Why the other options are wrong**

   - A) class: the `class` keyword *defines* a class, the blueprint. It does not make an object.
   - B) scanf: a C input function. Java has no `scanf`; it reads input with classes like `Scanner`.
   - C) print: `System.out.print()` only displays output.

   **Remember for the exam**

   - Java keywords are all lowercase: `new`, not `New`.
   - `new` also creates arrays: `int[] marks = new int[10];`
   - Other ways to get an object exist (`clone()`, reflection, deserialization), but `new` is the standard operator.
   - Java has no `delete`; the *garbage collector* frees objects no longer used.
   - C uses `malloc()`/`free()`; C++ uses `new`/`delete`.

   </details>

69. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) floor ()  
   (b) ceil()  
   (c) both  
   (d) None

   answer: b — ceil()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ceil().** `ceil()` rounds a number **up** to the nearest whole number, so `ceil(9.87)` gives `10`.

   **ceil vs floor**

   - `ceil(x)` (short for *ceiling*) returns the **smallest** whole number that is **greater than or equal to** `x`. It always moves up.
   - `floor(x)` returns the **largest** whole number that is **less than or equal to** `x`. It always moves down.

   ```java
   System.out.println(Math.ceil(9.87));  // 10.0
   System.out.println(Math.floor(9.87)); // 9.0
   System.out.println(Math.round(9.87)); // 10
   ```

   In Java, `Math.ceil()` and `Math.floor()` return a `double`, so the output shows `10.0`.

   **Why the other options are wrong**

   - (a) floor(): `floor(9.87)` gives `9`, not `10`.
   - (c) both: only `ceil()` gives 10.
   - (d) None: `ceil()` does give 10.

   **Remember for the exam**

   | x | ceil(x) | floor(x) | round(x) |
   |---|---|---|---|
   | 9.87 | 10 | 9 | 10 |
   | 9.2 | 10 | 9 | 9 |
   | -9.2 | -9 | -10 | -9 |
   | 5.0 | 5 | 5 | 5 |

   - For negative numbers, ceil moves toward zero and floor moves away from zero.
   - In C, `ceil()` and `floor()` are in `<math.h>`; in Java they are in the `Math` class.

   </details>

70. **Java source code is compiled into ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) Source Code  
   B) Byte Code  
   C) Object  
   D) .exe

   answer: B — Byte Code  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Byte Code.** The Java compiler `javac` turns a `.java` source file into a `.class` file that holds **bytecode**.

   **What bytecode is**

   *Bytecode* is an in-between code. It is not the machine code of any real CPU. It is written for the **JVM** (Java Virtual Machine), a program that runs Java code. Every operating system has its own JVM, but all JVMs understand the same bytecode. So one `.class` file runs on Windows, Linux or Mac. This is Java's "Write Once, Run Anywhere" idea, called *platform independence*.

   The JVM runs bytecode in two ways: an *interpreter* reads it line by line, and the *JIT (Just-In-Time) compiler* turns often-used parts into real machine code for speed.

   ![Flow diagram: Java source code goes into the Java compiler, which produces Java bytecode; the bytecode is then run by the Java interpreter or turned into machine code by a bytecode (JIT) compiler](images/oop-java-platform-independent-bytecode-flow.png)
   *Figure: How Java source code becomes bytecode and then machine code. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - A) Source Code: source code is the input to the compiler (`.java`), not its output.
   - C) Object: "object code" is what C/C++ compilers make for one CPU. Java does not produce it at compile time.
   - D) .exe: an `.exe` is a Windows executable. Java does not make one; it makes `.class` files.

   **Remember for the exam**

   - `Hello.java` → `javac` → `Hello.class` (bytecode) → `java` (JVM) runs it.
   - JDK = JRE + development tools (javac, debugger). JRE = JVM + libraries. JVM runs bytecode.
   - Bytecode is platform independent; the JVM itself is platform dependent.

   </details>

71. **Which one of these lists contains only Java programming language keywords?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. class, if, void, long, int, continue  
   b. goto, instanceof, native, finally, default, throws  
   c. try, virtual, throw, final, volatile, transient  
   d. strictfp, constant, super, implements, do

   answer: a — class, if, void, long, int, continue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer (as printed): (a) class, if, void, long, int, continue.** Every word in this list is a Java keyword. But note: option (b) is *also* fully made of keywords, so the question is ambiguous as printed.

   **What a Java keyword is**

   A *keyword* (reserved word) is a word with a fixed meaning in Java. You cannot use it as a variable, method or class name. All Java keywords are written in **lowercase**.

   - (a) `class`, `if`, `void`, `long`, `int`, `continue` are all keywords.
   - (b) `goto`, `instanceof`, `native`, `finally`, `default`, `throws` are also all keywords. `goto` is *reserved but not used*: Java does not let you write `int goto = 1;`, even though there is no goto statement.

   The original version of this question (IndiaBix) prints option A as `class, if, void, long, Int, continue`. `Int` with a capital I is **not** a keyword, so the original answer is **B**. This bank prints `int` in lowercase, which makes (a) correct too. If your exam paper shows `Int`, choose (b).

   **Why the other options are wrong**

   - (c) has `virtual`. That is a C++ keyword, not a Java one.
   - (d) has `constant`. Java has no such keyword; constants are made with `final`. (`const` is reserved but unused.)

   **Remember for the exam**

   - Reserved but unused: `goto`, `const`.
   - `true`, `false` and `null` are **literals**, not keywords, but you still cannot use them as names.
   - Not Java keywords: `virtual`, `friend`, `delete`, `sizeof`, `include`, `constant`, `then`.
   - Less common Java keywords: `strictfp`, `transient`, `volatile`, `native`, `assert`, `synchronized`, `instanceof`.
   - Newer *contextual* keywords: `var`, `record`, `sealed`, `yield`.

   </details>

72. **Which method must be defined by a class implementing java.lang.Runnable interface?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. void run()  
   b. public void run()  
   c. public void start()  
   d. void run(int priority)

   answer: b — public void run()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) public void run().** The `Runnable` interface has one method, `run()`, and a class that implements it must write that method as `public void run()`.

   **Why `public` is needed**

   An *interface* is a list of methods that a class promises to provide. Every method in an interface is automatically `public`, even if the word is not written. `Runnable` is declared like this:

   ```java
   public interface Runnable {
       void run();   // automatically public and abstract
   }
   ```

   When a class overrides a method, it **cannot make the access weaker**. So if you write `void run()` without `public` (that is *default* or package access), the compiler gives an error: `run() in R cannot implement run() in Runnable`.

   ```java
   class Task implements Runnable {
       public void run() { System.out.println("running"); }
   }
   // use: new Thread(new Task()).start();
   ```

   **Why the other options are wrong**

   - (a) void run(): this has default access, weaker than `public`, so it does not compile.
   - (c) public void start(): `start()` belongs to the `Thread` class. It starts a new thread, which then calls `run()`. It is not in `Runnable`.
   - (d) void run(int priority): `run()` takes no parameters. A version with a parameter is a different (overloaded) method, so `run()` is still missing.

   **Remember for the exam**

   - Two ways to make a thread: extend `Thread`, or implement `Runnable` (preferred, because the class can still extend another class).
   - Call `start()`, not `run()`. Calling `run()` directly just runs it in the current thread.
   - `Runnable` is a *functional interface* (one abstract method), so you can use a lambda: `new Thread(() -> System.out.println("hi")).start();`
   - `Callable` is similar but its `call()` returns a value and can throw checked exceptions.

   </details>

## Polymorphism & Overloading (28)

1. **Defining multiple methods within the same class containing identical names but different parameter structures is a validation of:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 303], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Method Overriding  
   (b) Dynamic Binding / Polymorphism  
   (c) Method Overloading  
   (d) Encapsulation Hiding

   answer: c — Method Overloading  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Method Overloading.** Writing several methods with the **same name but different parameters** in the same class is called *method overloading*.

   **How overloading works**

   The parameters can differ in **number**, **type** or **order**. The compiler looks at the arguments in the call and picks the matching method. Because this choice is made at compile time, overloading is *compile-time (static) polymorphism*.

   ```java
   class Calc {
       int add(int a, int b)          { return a + b; }
       int add(int a, int b, int c)   { return a + b + c; }
       double add(double a, double b) { return a + b; }
   }
   ```

   Changing only the **return type** is not overloading; the compiler rejects it.

   ![Tree diagram: Polymorphism splits into compile-time polymorphism, achieved by method overloading, and runtime polymorphism, achieved by method overriding](images/oop-java-polymorphism-overloading-vs-overriding.webp)
   *Figure: Overloading is compile-time polymorphism; overriding is runtime polymorphism. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Method Overriding: a child class rewrites a parent method with the *same* name *and* the same parameters. It needs two classes.
   - (b) Dynamic Binding / Polymorphism: dynamic binding means choosing the method at run time, which is how overriding works, not overloading.
   - (d) Encapsulation Hiding: encapsulation means keeping data `private` and giving access through methods. It is about data hiding, not method names.

   **Remember for the exam**

   | | Overloading | Overriding |
   |---|---|---|
   | Where | same class | parent and child class |
   | Parameters | must differ | must be the same |
   | Decided at | compile time | run time |
   | Polymorphism type | static | dynamic |

   - Constructors can be overloaded but not overridden.
   - `static`, `final` and `private` methods cannot be overridden, but they can be overloaded.

   </details>

2. **A function having more than one distinct meaning is called --------- function.** *[BPSC Assistant Programmer 2022 nipu bhai mcq 309]*  
   (a) Parameter  
   (b) Prototype  
   (c) Overloaded  
   (d) Polymorphism

   answer: c — Overloaded  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Overloaded.** When one function name has more than one meaning (more than one version), it is called an **overloaded function**.

   **What function overloading means**

   In C++ and Java, you can write several functions with the **same name**, as long as their **parameter lists differ** (different number, type or order of parameters). Each version does a slightly different job. The compiler picks the right one from the arguments you pass.

   ```cpp
   int    area(int side)             { return side * side; }        // square
   int    area(int l, int w)         { return l * w; }              // rectangle
   double area(double r)             { return 3.14 * r * r; }       // circle
   ```

   So the one name `area` has several distinct meanings.

   **Why the other options are wrong**

   - (a) Parameter: a parameter is a variable in a function's header that receives a value. It is not a kind of function.
   - (b) Prototype: a prototype is a function *declaration* (name, return type, parameters) written before the function is used, e.g. `int area(int);`.
   - (d) Polymorphism: this is the general OOP *idea* of "one name, many forms". The specific term for the *function* itself is "overloaded function". Overloading is one way of achieving polymorphism.

   **Remember for the exam**

   - Function overloading and operator overloading are *compile-time polymorphism*.
   - Function overriding (with virtual functions in C++) is *run-time polymorphism*.
   - Functions that differ only in return type cannot be overloaded.
   - C does not support function overloading; C++ and Java do.

   </details>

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

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: `Audi is running`.** The reference `b` has type `Car`, but it points to an `Audi` object. Java calls the overridden method of the **actual object**, so `Audi`'s `run()` executes.

   Note: as printed, the code has typing errors and would not compile (`Public` and `Void` must be lowercase `public` and `void`, the quotes must be straight `"`, and only one class in a file may be `public`). The exam clearly intends the corrected code below, which was compiled and run:

   ```java
   class Car {
       void run() { System.out.println("car is running"); }
   }
   public class Audi extends Car {
       void run() { System.out.println("Audi is running"); }
       public static void main(String[] args) {
           Car b = new Audi();
           b.run();
       }
   }
   ```

   Output:

   ```text
   Audi is running
   ```

   **Step-by-step trace**

   - Step 1: `new Audi()` creates an `Audi` object.
   - Step 2: `Car b = ...` stores it in a `Car` reference. A parent reference holding a child object is called *upcasting*. It is allowed because an Audi "is a" Car.
   - Step 3: `b.run()`: at compile time the compiler only checks that `Car` has a `run()` method. At run time the JVM looks at the real object (`Audi`) and calls `Audi.run()`.

   This run-time choice is called *dynamic method dispatch*, and it is **runtime polymorphism** through **method overriding**.

   **Remember for the exam**

   - Overridden methods: chosen by the **object type** (run time).
   - Fields (variables) and `static` methods: chosen by the **reference type** (compile time); they are not overridden.
   - `b` can only call methods that exist in `Car`. If `Audi` had an extra method `honk()`, `b.honk()` would not compile.
   - A `private` or `final` method in `Car` cannot be overridden.
   - If `Audi` did not define `run()`, the output would be `car is running`.

   </details>

4. **Which functions overload the >> operator?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 314], [nipu bhai mcq clouditorg exam]*  
   (a) gt()  
   (b) more()  
   (c) ge()  
   (d) None of this

   answer: d — None of this  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) None of this.** In Python the `>>` operator is overloaded by the special method `__rshift__()` (the `operator` module function is `rshift()`), which is not among the options.

   **How Python operator overloading works**

   Python lets a class decide what an operator does by defining a *magic method* (a method whose name starts and ends with two underscores). When you write `a >> b`, Python actually calls `a.__rshift__(b)`.

   ```python
   class Bits:
       def __init__(self, v): self.v = v
       def __rshift__(self, n): return Bits(self.v >> n)

   print((Bits(16) >> 2).v)   # 4
   ```

   **Why the other options are wrong**

   - (a) gt(): `__gt__()` / `operator.gt()` is for `>` (greater than), not `>>`.
   - (b) more(): there is no such method in Python.
   - (c) ge(): `__ge__()` / `operator.ge()` is for `>=` (greater than or equal).

   **Remember for the exam**

   | Operator | Magic method | Operator | Magic method |
   |---|---|---|---|
   | `+` | `__add__` | `>>` | `__rshift__` |
   | `-` | `__sub__` | `<<` | `__lshift__` |
   | `*` | `__mul__` | `>` | `__gt__` |
   | `/` | `__truediv__` | `>=` | `__ge__` |
   | `//` | `__floordiv__` | `<` | `__lt__` |
   | `%` | `__mod__` | `==` | `__eq__` |

   - In C++, `>>` is overloaded by writing a function named `operator>>`.

   </details>

5. **The operator that cannot be overloaded is ---** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) ++  
   (b) ()  
   (c) \~  
   (d) ::

   answer: d — ::  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) ::.** The *scope resolution operator* `::` cannot be overloaded in C++.

   **Why `::` cannot be overloaded**

   *Operator overloading* means giving an operator a new meaning for your own class, by writing a function such as `operator+`. But `::` does not work on objects at all. It works on *names*: it tells the compiler which class or namespace a name belongs to, like `std::cout` or `Car::run`. This is fixed at compile time, so there is nothing for a user function to change. If you try to write `operator::`, the compiler gives an error.

   **Why the other options are wrong**

   - (a) `++`: the increment operator can be overloaded, both prefix (`operator++()`) and postfix (`operator++(int)`).
   - (b) `()`: the function-call operator can be overloaded. A class that does this is called a *functor* (function object).
   - (c) `~`: the bitwise NOT (complement) operator can be overloaded as `operator~()`. Do not confuse it with the destructor name `~ClassName`.

   **Remember for the exam**

   Operators that **cannot** be overloaded in C++:

   | Operator | Name |
   |---|---|
   | `::` | scope resolution |
   | `.` | member access (dot) |
   | `.*` | pointer-to-member access |
   | `?:` | ternary (conditional) |
   | `sizeof` | size of |
   | `typeid` | type information |

   - Must be **member** functions: `=`, `()`, `[]`, `->` and conversion operators.
   - Overloading cannot create new operators or change precedence, associativity or the number of operands.

   </details>

6. **Which of the following operator functions cannot be global i.e must be a member function?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) Conversion operator  
   (b) new  
   (c) delete  
   (d) all of these

   answer: a — Conversion operator  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Conversion operator.** A *conversion operator* (like `operator int()`) must be a **non-static member function** of the class; it can never be a global function.

   **What a conversion operator is**

   A conversion operator tells C++ how to turn an object of your class into another type.

   ```cpp
   class Meter {
       int value;
   public:
       Meter(int v) : value(v) {}
       operator int() const { return value; }  // Meter -> int
   };
   Meter m(5);
   int x = m;   // calls operator int(), x = 5
   ```

   It has no parameters and no written return type. The object being converted is the hidden `this` object, so the function must live inside the class. If you write `operator int(Meter m)` outside the class, the compiler says: *conversion function must be a non-static member function*.

   **Why the other options are wrong**

   - (b) new: `operator new` can be overloaded globally (replacing the default for the whole program) or inside a class.
   - (c) delete: same as `new`; a global `operator delete` is allowed.
   - (d) all of these: `new` and `delete` can be global, so not all of them must be members.

   **Remember for the exam**

   | Must be member | Can be member or global | Usually global (friend) |
   |---|---|---|
   | `=` `()` `[]` `->` conversion operator | `+` `-` `==` `++` `new` `delete` | `<<` `>>` for streams |

   - `<<` and `>>` with `cout`/`cin` are written as global (often friend) functions because the left operand is the stream, not your class.
   - Operators that cannot be overloaded: `::` `.` `.*` `?:` `sizeof` `typeid`.

   </details>

7. **Which one is a compile-time polymorphism?** *[49th Special BCS nipu bhai mcq 313], [49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) Virtual function  
   (b) Operator overloading  
   (c) Function overriding  
   (d) Dynamic binding

   answer: b — Operator overloading  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Operator overloading.** Operator overloading is resolved by the compiler before the program runs, so it is *compile-time polymorphism*.

   **Two kinds of polymorphism**

   *Polymorphism* means "one name, many forms": the same function name or operator behaves differently in different situations.

   - **Compile-time (static) polymorphism**: the compiler decides which version to call by looking at the number and types of arguments. Examples: *function overloading* and *operator overloading*. This is also called *early binding*.
   - **Run-time (dynamic) polymorphism**: the decision is made while the program runs, based on the actual object. Example: *function overriding* using *virtual functions*. This is also called *late* or *dynamic binding*.

   ![Tree diagram: Polymorphism splits into compile time (function overloading and operator overloading) and run time (function overriding, implemented using virtual functions)](images/oop-polymorphism-compile-time-vs-runtime.webp)
   *Figure: Types of polymorphism in C++. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Virtual function: a virtual call is resolved at run time through the *vtable* (a table of function addresses), so it is run-time polymorphism.
   - (c) Function overriding: a child class replaces a parent method; which one runs is decided at run time.
   - (d) Dynamic binding: the word "dynamic" itself means run time.

   **Remember for the exam**

   | Compile time | Run time |
   |---|---|
   | function overloading | function overriding |
   | operator overloading | virtual functions |
   | templates (C++) | dynamic method dispatch (Java) |
   | early / static binding | late / dynamic binding |
   | faster | more flexible |

   </details>

### Polymorphism & Overloading (16)

1. **Which OOP concept allows the same interface or method call to exhibit different behavior depending on the actual object?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Encapsulation only  
   (b) Serialization  
   (c) Polymorphism  
   (d) Tokenization

   answer: c — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Polymorphism.** Polymorphism lets one method call behave differently depending on the real object behind the reference.

   **How it works**

   *Polymorphism* means "many forms". In Java, a parent-class reference can point to any child-class object. When you call an overridden method through that reference, Java runs the version of the **actual object**.

   ```java
   class Shape  { void draw() { System.out.println("shape"); } }
   class Circle extends Shape { void draw() { System.out.println("circle"); } }
   class Square extends Shape { void draw() { System.out.println("square"); } }

   Shape s = new Circle(); s.draw();  // circle
   s = new Square();       s.draw();  // square
   ```

   The same call `s.draw()` gives different behaviour. This run-time choice is called *dynamic method dispatch*.

   **Why the other options are wrong**

   - (a) Encapsulation only: encapsulation means bundling data with methods and hiding the data (using `private`). It does not change which method runs.
   - (b) Serialization: converting an object into a stream of bytes so it can be saved or sent over a network.
   - (d) Tokenization: splitting text into small pieces (tokens), e.g. in a compiler or in NLP. Not an OOP concept.

   **Remember for the exam**

   | OOP pillar | One-line meaning |
   |---|---|
   | Encapsulation | wrap data + methods together, hide data |
   | Abstraction | show only essential features, hide details |
   | Inheritance | child class reuses parent class |
   | Polymorphism | one interface, many behaviours |

   - Compile-time polymorphism: overloading. Run-time polymorphism: overriding.

   </details>

2. **In Java, which keyword prevents a method from being overridden?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) const  
   (b) final  
   (c) static  
   (d) synchronized

   answer: b — final  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) final.** A method marked `final` cannot be overridden by any subclass; trying to do so is a compile-time error.

   **How `final` works on methods**

   ```java
   class Parent {
       final void show() { System.out.println("Parent"); }
   }
   class Child extends Parent {
       void show() { }   // error: show() in Child cannot override show() in Parent
   }
   ```

   The child class still **inherits** `show()` and can call it. It just cannot replace it. A `final` method **can** be overloaded (same name, different parameters), because overloading creates a new method.

   **Why the other options are wrong**

   - (a) const: `const` is a reserved word in Java but it is not used; it has no meaning.
   - (c) static: a `static` method belongs to the class. A child can declare a static method with the same signature; this is called *method hiding*, not overriding. So `static` does not *prevent* a same-named method in the child the way `final` does.
   - (d) synchronized: lets only one thread at a time run the method. It has nothing to do with overriding.

   **Remember for the exam**

   | `final` on | Effect |
   |---|---|
   | variable | value cannot be changed after it is set (a constant) |
   | method | cannot be overridden |
   | class | cannot be extended (e.g. `String`) |

   - Methods that cannot be overridden: `final`, `static` (hidden instead), `private` (not inherited).
   - Constructors cannot be `final`, and they are never inherited.
   - A `final` reference cannot point to another object, but the object's contents can still change.

   </details>

3. **Which of the following operators should be preferred to overload as a global function rather than a member method?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) Postfix ++  
   (b) Comparison Operator  
   (c) Insertion Operator <<  
   (d) Prefix++

   answer: c — Insertion Operator <<  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Insertion Operator <<.** For `cout << obj`, the left operand is the stream `cout`, not your object, so `<<` must be written as a global (usually *friend*) function.

   **Why `<<` cannot be a member of your class**

   When an operator is written as a **member function**, the object on its **left** side is the one that owns the function. In `cout << obj`, the left object is `cout`, which is of type `ostream`. To make it a member, you would have to edit the `ostream` class of the standard library, which you cannot do. So we write a global function that takes the stream and the object as two parameters:

   ```cpp
   class Point {
       int x, y;
   public:
       Point(int a, int b) : x(a), y(b) {}
       friend std::ostream& operator<<(std::ostream& out, const Point& p);
   };
   std::ostream& operator<<(std::ostream& out, const Point& p) {
       return out << "(" << p.x << ", " << p.y << ")";
   }
   ```

   It is made a `friend` so it can read the private members `x` and `y`. It returns the stream so calls can be chained: `cout << p1 << p2;`

   **Why the other options are wrong**

   - (a) Postfix `++`: changes the object itself, so it is naturally a member function, `operator++(int)`.
   - (b) Comparison operator: can be a member or a global; there is no strong reason to prefer global.
   - (d) Prefix `++`: also changes the object itself, so it is normally a member, `operator++()`.

   **Remember for the exam**

   - `<<` (insertion) and `>>` (extraction) with streams: global / friend functions.
   - Must be members: `=`, `()`, `[]`, `->`, conversion operators.
   - Postfix `++` has a dummy `int` parameter to tell it apart from prefix `++`.
   - Cannot be overloaded at all: `::` `.` `.*` `?:` `sizeof` `typeid`.

   </details>

4. **A feature of Object oriented programming languages that allows a specific routine to use variables of different types at different times, is called OOP?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  
   **Ans:** Polymorphism

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Polymorphism.** Polymorphism lets the same routine (function or operator) work with data of different types at different times.

   **What polymorphism means**

   The word comes from Greek: *poly* = many, *morph* = form. So polymorphism means "one name, many forms". The same function name can accept an `int` at one time and a `double` or a `String` at another, and do the right thing each time.

   ```java
   class Printer {
       void print(int x)    { System.out.println("int: " + x); }
       void print(double x) { System.out.println("double: " + x); }
       void print(String x) { System.out.println("text: " + x); }
   }
   ```

   One routine name, `print`, handles three types. The compiler picks the version from the argument type.

   **Two types of polymorphism**

   - *Compile-time* (static): function overloading, operator overloading, and templates/generics. The choice is made by the compiler.
   - *Run-time* (dynamic): method overriding with virtual functions. The choice is made while the program runs, by the actual object.

   **Remember for the exam**

   - Inheritance = a child class reuses a parent class. Encapsulation = data hiding. Abstraction = showing only essential details. Polymorphism = one interface, many forms.
   - Generic programming (C++ templates, Java generics) is called *parametric polymorphism*: one routine written once works for many types.
   - Overloading is also called *ad-hoc polymorphism*; overriding through inheritance is *subtype polymorphism*.

   </details>

5. **Which of the following operators cannot be overloaded in C/C++ ?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*  
   (a) Bitwise right shift assignment  
   (b) Address of  
   (c) Indirection  
   (d) Structure reference

   answer: d — Structure reference  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Structure reference.** The *structure reference* (member access, or dot) operator `.` cannot be overloaded in C++. The other three can.

   **Why `.` cannot be overloaded**

   The dot operator picks a member from an object, as in `obj.x` or `obj.show()`. Its right side is a *member name*, not a value, and the language must always be able to reach the real members of an object. If `.` could be overloaded, there would be no reliable way to access a class's own members. So C++ forbids it; writing `operator.` is a compile error.

   **Why the other options are wrong**

   These three **can** be overloaded (tested with a C++ compiler):

   - (a) Bitwise right shift assignment `>>=`: overloaded as `operator>>=`, like all compound assignment operators.
   - (b) Address of `&` (unary): overloaded as `operator&()`. It is rarely done, but it is allowed.
   - (c) Indirection `*` (unary, dereference): overloaded as `operator*()`. Smart pointers such as `std::unique_ptr` do exactly this.

   ```cpp
   struct Ptr {
       int* p;
       int& operator*() { return *p; }   // indirection overloaded: legal
   };
   ```

   **Remember for the exam**

   | Cannot be overloaded | Meaning |
   |---|---|
   | `.` | member access (structure reference) |
   | `.*` | pointer-to-member |
   | `::` | scope resolution |
   | `?:` | ternary conditional |
   | `sizeof` | size of a type/object |
   | `typeid` | run-time type info |

   - The arrow `->` (structure pointer reference) **can** be overloaded, and must be a member function.
   - C does not support operator overloading at all; the question means C++.

   </details>

6. **A function having more than one distinct meaning is called ______ function** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Parameter  
   (খ) Prototype  
   (গ) Overloaded  
   (ঘ) Polymorphism

   answer: গ — Overloaded  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Overloaded.** A function name that has more than one distinct meaning (several versions) is called an **overloaded function**.

   **What function overloading is**

   *Function overloading* means writing two or more functions with the **same name** but **different parameter lists** (different number, type or order of parameters). Each version has its own meaning. The compiler chooses the correct one by matching the arguments in the call.

   ```cpp
   void show(int n)         { cout << "number " << n; }
   void show(char c)        { cout << "letter " << c; }
   void show(int a, int b)  { cout << a << "," << b; }
   ```

   `show(5)`, `show('x')` and `show(1, 2)` call three different functions.

   **Why the other options are wrong**

   - (ক) Parameter: a variable in the function header that receives a value; it is not a type of function.
   - (খ) Prototype: a function declaration written before use, e.g. `void show(int);`. It tells the compiler the function's shape.
   - (ঘ) Polymorphism: this is the broad OOP *concept* ("many forms"). Overloading is one way to achieve it, but the function itself is called "overloaded", not "polymorphism function".

   **Remember for the exam**

   - Overloading = compile-time polymorphism (early binding).
   - Overriding = run-time polymorphism (late binding), with virtual functions in C++.
   - Return type alone cannot distinguish overloaded functions.
   - Constructors are commonly overloaded (default, parameterized, copy constructor).

   </details>

7. **The feature in object-oriented programming that allows the same operation to be carried out differently, depending on the object, is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [nipu bhai mcq clouditorg exam], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
   a. Inheritance  
   b. Polymorphism  
   c. Over functioning  
   d. Overriding

   answer: b — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Polymorphism.** Polymorphism lets the same operation (method call) be carried out differently depending on which object receives it.

   **How it works**

   *Polymorphism* means "many forms". Different classes can each give their own version of the same method. When you call that method, the version that runs depends on the object.

   ```java
   class Animal { void sound() { System.out.println("..."); } }
   class Dog extends Animal { void sound() { System.out.println("Bark"); } }
   class Cat extends Animal { void sound() { System.out.println("Meow"); } }

   Animal a = new Dog(); a.sound();   // Bark
   a = new Cat();        a.sound();   // Meow
   ```

   One operation, `sound()`, is done differently by each object.

   **Why the other options are wrong**

   - a. Inheritance: lets a child class reuse the parent's code. It makes polymorphism possible, but the feature of "same operation, different behaviour" is polymorphism.
   - c. Over functioning: not an OOP term.
   - d. Overriding: overriding is the *technique* (a child rewrites a parent method) used to get run-time polymorphism. The name of the *feature* asked about is polymorphism.

   **Remember for the exam**

   - Polymorphism = one interface, many implementations.
   - Compile-time polymorphism: method/function overloading, operator overloading.
   - Run-time polymorphism: method overriding, virtual functions, dynamic method dispatch.
   - Four OOP pillars: Encapsulation, Abstraction, Inheritance, Polymorphism.

   </details>

8. **The most common use of ________ in OOP occurs when a parent class reference is used to refer to a child class object.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*  
   a) Polymorphism  
   b) Inheritance  
   d) Encapsulation  
   d) Method overriding

   answer: a — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Polymorphism.** Using a parent-class reference to refer to a child-class object is the most common use of polymorphism.

   **Why this is polymorphism**

   A parent reference can hold any child object. This is called *upcasting*. When you call an overridden method through that reference, the child's version runs. So one reference type can show many different behaviours.

   ```java
   class Payment { void pay() { System.out.println("generic payment"); } }
   class Card extends Payment { void pay() { System.out.println("card payment"); } }
   class Bkash extends Payment { void pay() { System.out.println("mobile payment"); } }

   Payment p = new Card();  p.pay();   // card payment
   p = new Bkash();         p.pay();   // mobile payment
   ```

   This lets you write code that works with *any* kind of `Payment`, even new kinds added later.

   **Why the other options are wrong**

   - b) Inheritance: inheritance creates the parent-child relationship, but using a parent reference for a child object is the classic example of polymorphism, not of inheritance itself.
   - d) Encapsulation: hiding data inside a class behind `private` fields and public methods; unrelated to references.
   - d) Method overriding: overriding is the tool that makes this useful, but the concept the sentence describes is polymorphism (this wording appears in Oracle-style tutorials).

   **Remember for the exam**

   - `Parent p = new Child();` is allowed (upcasting, automatic).
   - `Child c = (Child) p;` needs an explicit cast (downcasting) and can throw `ClassCastException`.
   - Through `p` you can only call methods declared in `Parent`.
   - Overridden methods: decided by object type at run time. Fields and static methods: decided by reference type.

   </details>

9. **The operator that cannot be overloaded is ________.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) ++  
   B) ()  
   C) ~  
   D) ::

   answer: D — ::  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) ::.** The *scope resolution operator* `::` cannot be overloaded in C++.

   **Why**

   `::` tells the compiler where a *name* belongs, for example `std::cout` (cout from namespace `std`) or `Box::area` (area from class `Box`). It works on names at compile time, not on objects or values, so there is nothing a user-defined function could do with it. The language therefore does not allow `operator::`.

   **Why the other options are wrong**

   - A) `++`: can be overloaded. Prefix form is `operator++()`, postfix form is `operator++(int)` (the dummy `int` marks postfix).
   - B) `()`: the function-call operator can be overloaded. Objects that do this are called *functors* and can be "called" like functions: `obj(5)`.
   - C) `~`: the bitwise complement operator can be overloaded as `operator~()`. It is different from the destructor, which is just named `~ClassName()`.

   **Remember for the exam**

   | Cannot be overloaded | Can be overloaded (examples) |
   |---|---|
   | `::` scope resolution | `+ - * / %` |
   | `.` member access | `++ --` |
   | `.*` pointer-to-member | `() [] ->` |
   | `?:` ternary | `<< >>` |
   | `sizeof` | `= == != < >` |
   | `typeid` | `new delete` |

   - Overloading cannot change an operator's precedence, associativity or number of operands, and cannot create new operator symbols.

   </details>

10. **Which of the following operator functions cannot be global i.e. must be a member function?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) Conversion operator  
   B) new  
   C) delete  
   D) all of these

   answer: A — Conversion operator  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Conversion operator.** A conversion operator (such as `operator double()`) must be a non-static **member** function; C++ does not allow it to be global.

   **What a conversion operator does**

   It lets an object of your class be turned into another type automatically.

   ```cpp
   class Fraction {
       int num, den;
   public:
       Fraction(int n, int d) : num(n), den(d) {}
       operator double() const { return (double)num / den; }
   };
   Fraction f(1, 4);
   double d = f;     // 0.25, uses operator double()
   ```

   The object being converted is the hidden `this` object, and the function takes no parameters and has no written return type. Because of this design it must be inside the class. A global `operator double(Fraction)` gives the compiler error *conversion function must be a non-static member function*.

   **Why the other options are wrong**

   - B) new: `operator new` may be overloaded globally (for the whole program) or for one class.
   - C) delete: `operator delete` may also be global or class-specific.
   - D) all of these: wrong, because `new` and `delete` can be global.

   **Remember for the exam**

   - Must be member functions: `=` (assignment), `()` (function call), `[]` (subscript), `->` (member access through pointer), and conversion operators.
   - Usually global/friend: `<<` and `>>` for `cout`/`cin`.
   - Can never be overloaded: `::` `.` `.*` `?:` `sizeof` `typeid`.
   - Mark a conversion operator `explicit` to stop unwanted automatic conversions.

   </details>

11. **What is the process of defining two or more methods within the same class that have same name but different parameters declaration?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 306], [Combined Bank Assistant Programmer 2019 nipu bhai mcq 309], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 316], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) Method overriding  
   B) Method overloading  
   C) Method hiding  
   D) Method duplicating

   answer: B — Method overloading  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Method overloading.** Defining two or more methods in the same class with the same name but different parameter declarations is **method overloading**.

   **How it works**

   The methods must differ in the **number**, **type** or **order** of their parameters. When you call the method, the compiler checks the arguments and picks the matching version. Since the choice is made during compilation, overloading is *compile-time polymorphism*.

   ```java
   class Sum {
       int sum(int a, int b)            { return a + b; }
       int sum(int a, int b, int c)     { return a + b + c; }
       double sum(double a, double b)   { return a + b; }
   }
   ```

   Only changing the **return type** is not enough; `int f()` and `double f()` in one class is a compile error.

   **Why the other options are wrong**

   - A) Method overriding: a subclass writes a method with the **same name and same parameters** as its superclass method. It needs inheritance and is decided at run time.
   - C) Method hiding: happens when a subclass declares a `static` method with the same signature as a `static` method in the superclass. The child's method hides the parent's.
   - D) Method duplicating: not a real OOP term.

   **Remember for the exam**

   | Point | Overloading | Overriding |
   |---|---|---|
   | Classes involved | one class | superclass + subclass |
   | Method signature | different parameters | same parameters |
   | Binding | static (compile time) | dynamic (run time) |
   | Return type | can differ | same or a subtype (covariant) |

   - `main()` can be overloaded; constructors can be overloaded but never overridden.

   </details>

12. **Which functions overloads the ">>" operator?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017]*  
   A) gt()  
   B) more()  
   C) ge()  
   D) None of this

   answer: D — None of this  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) None of this.** In Python, `>>` is overloaded by the magic method `__rshift__()` (operator-module function `rshift()`); `gt()`, `more()` and `ge()` do not handle `>>`.

   **How it works**

   When Python sees `a >> b`, it calls `a.__rshift__(b)`. A class can define this method to give `>>` its own meaning.

   ```python
   class Num:
       def __init__(self, v): self.v = v
       def __rshift__(self, n): return Num(self.v >> n)

   print((Num(32) >> 3).v)   # 4
   ```

   **Why the other options are wrong**

   - A) gt(): `__gt__()` (or `operator.gt`) handles `>`, greater than.
   - B) more(): no such special method exists.
   - C) ge(): `__ge__()` (or `operator.ge`) handles `>=`, greater than or equal.

   **Remember for the exam**

   | Operator | Python magic method |
   |---|---|
   | `>>` | `__rshift__` |
   | `<<` | `__lshift__` |
   | `&` | `__and__` |
   | `\|` | `__or__` |
   | `^` | `__xor__` |
   | `~` | `__invert__` |
   | `>` / `>=` | `__gt__` / `__ge__` |
   | `<` / `<=` | `__lt__` / `__le__` |

   - In C++ the same operator is overloaded with a function named `operator>>`; for `cin >> obj` it is written as a global (friend) function.

   </details>

13. **Which operator that can be overloaded is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) ++  
   B) ::  
   C) . (dot)  
   D) 0

   answer: A — ++  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) ++.** The increment operator `++` can be overloaded in C++, both in prefix and postfix form. `::` and `.` cannot.

   **How `++` is overloaded**

   ```cpp
   class Counter {
       int n = 0;
   public:
       Counter& operator++()    { ++n; return *this; }                  // prefix  ++c
       Counter  operator++(int) { Counter t = *this; ++n; return t; }   // postfix c++
   };
   ```

   The extra unused `int` parameter is only a marker that tells the compiler "this is the postfix version".

   **Why the other options are wrong**

   - B) `::`: scope resolution works on names (like `std::cout`) at compile time; it cannot be overloaded.
   - C) `.` (dot): member access must always reach the real members of an object, so it cannot be overloaded.
   - D) `0`: zero is not an operator. (It is likely a misprint of `()`, the function-call operator, which can also be overloaded; but `++` is the clear intended answer.)

   **Remember for the exam**

   - Cannot be overloaded: `::` `.` `.*` `?:` `sizeof` `typeid`.
   - Can be overloaded: almost every other operator, including `++ --`, `()`, `[]`, `->`, `<< >>`, `new`, `delete`, `~`, `!`, `,`.
   - Prefix `++` usually returns a reference; postfix `++` returns a copy of the old value.
   - Overloading cannot change precedence or the number of operands.

   </details>

14. **If same message is passed to objects of several different classes and all of those can respond in a different way, what is this feature called?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   A) Inheritance  
   B) Overloading  
   C) Polymorphism  
   D) Overriding

   answer: C — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Polymorphism.** When the same message (method call) is sent to objects of different classes and each responds in its own way, that is polymorphism.

   **What "sending a message" means**

   In OOP, calling a method on an object is called *sending a message* to it. With polymorphism, the sender does not need to know the exact class of the receiver. Each class answers the same message with its own code.

   ```java
   Shape[] shapes = { new Circle(), new Square(), new Triangle() };
   for (Shape s : shapes) {
       s.draw();     // same message, three different responses
   }
   ```

   Each class overrides `draw()`, and Java picks the right one at run time for each object.

   **Why the other options are wrong**

   - A) Inheritance: lets a class reuse another class's members. It sets up the family of classes but does not itself describe "same message, different response".
   - B) Overloading: several methods with the same name but different parameters, usually in **one** class, chosen by argument types. It is not about different classes responding.
   - D) Overriding: the mechanism a subclass uses to give its own version of a method. It is *how* run-time polymorphism is built, but the feature described is polymorphism.

   **Remember for the exam**

   | Concept | Key idea |
   |---|---|
   | Polymorphism | one message/interface, many responses |
   | Overloading | same name, different parameters, compile time |
   | Overriding | same signature in child class, run time |
   | Dynamic binding | linking the call to code at run time |
   | Inheritance | "is-a" relationship, code reuse |

   </details>

15. **Which of the following operators can be overloaded?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) ++  
   (b) ::  
   (c) ~  
   (d) ()

   answer: a — ++  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) ++** (as keyed). The increment operator `++` can be overloaded in C++. But note that this question is flawed: `~` and `()` **can also be overloaded**. Only `::` cannot.

   **Checking each option**

   All three overloadable ones compile in a C++ compiler:

   ```cpp
   class V {
       int x;
   public:
       V(int a) : x(a) {}
       V& operator++()        { ++x; return *this; }   // ++  : allowed
       V  operator~()  const  { return V(-x); }        // ~   : allowed
       int operator()(int k)  { return x * k; }        // ()  : allowed
   };
   ```

   - (a) `++`: can be overloaded (prefix `operator++()` and postfix `operator++(int)`).
   - (b) `::`: **cannot** be overloaded. It resolves names like `std::cout` at compile time.
   - (c) `~`: can be overloaded as the bitwise complement operator. (The destructor `~V()` is a different thing.)
   - (d) `()`: can be overloaded; such objects are called *functors*.

   So the question most likely meant "Which **cannot** be overloaded?" (answer `::`), or it had an "all except ::" style option. As printed, the bank's key `++` is a correct choice but not the only one.

   **Remember for the exam**

   Operators that **cannot** be overloaded:

   ```text
   ::   .   .*   ?:   sizeof   typeid
   ```

   Operators that can be overloaded include:

   ```text
   +   -   *   /   %   ^   &   |   ~   !   =   <   >
   +=  -=  *=  /=  %=  ^=  &=  |=  <<  >>  <<= >>=
   ==  !=  <=  >=  &&  ||  ++  --  ,   ->* ->  ()  []
   new  new[]  delete  delete[]
   ```

   - Must be member functions: `=`, `()`, `[]`, `->`, conversion operators.

   </details>

16. **Overloaded functions are ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. Very long functions that can hardly run  
   b. One function containing another one or more functions inside it  
   c. Two or more functions with same name but different number of parameter or type  
   d. None of above

   answer: c — Two or more functions with same name but different number of parameter or type  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Two or more functions with same name but different number of parameter or type.** Function overloading lets several functions share one name, as long as their parameter lists are different.

   **Why it is right**

   A *parameter list* is the set of inputs a function takes. When you call an overloaded function, the compiler looks at the arguments you pass (how many there are, and their types) and picks the matching version. This choice is made while the program is compiled, so overloading is a kind of *compile-time polymorphism* (one name, many forms).

   ```cpp
   int add(int a, int b)        { return a + b; }
   int add(int a, int b, int c) { return a + b + c; }
   double add(double a, double b) { return a + b; }
   ```

   ![Function overloading: one add() name with a two-parameter version and a three-parameter version](images/oop-function-overloading-add-example.webp)
   *Figure: Same function name, different parameter lists. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - a. Long functions have nothing to do with overloading.
   - b. A function inside another function is called a *nested* function (C++ does not even allow it, except lambdas).
   - d. Option c is correct, so "None" is wrong.

   **Remember for the exam**

   - Overloading can differ by **number**, **type** or **order** of parameters.
   - A different **return type alone is not enough**; it gives a compile error.
   - Function overloading and operator overloading = compile-time (static) polymorphism.
   - Function **overriding** (same signature in a child class) = run-time (dynamic) polymorphism.
   - Destructors cannot be overloaded; constructors can.

   </details>

### Abstract Classes (3)

1. **Which one describes a pure virtual function in C++ ?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) virtual void f() = 0;  
   (b) virtual void f();  
   (c) void f() = 0 ;  
   (d) pure virtual f();

   answer: a — virtual void f() = 0;  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) `virtual void f() = 0;`** A pure virtual function is a virtual function with no body, written by putting `= 0` at the end of its declaration.

   **Why it is right**

   A *virtual function* is a member function that a derived (child) class can override, and the right version is chosen at run time. If the base class cannot give any sensible body, it declares the function *pure* with `= 0`. This says: "every child class must write its own version". A class that has at least one pure virtual function becomes an *abstract class*, so you cannot create objects of it.

   ```cpp
   class Shape {
   public:
       virtual void draw() = 0;   // pure virtual
   };
   class Circle : public Shape {
   public:
       void draw() override { /* draw a circle */ }
   };
   ```

   **Why the other options are wrong**

   - (b) `virtual void f();` is a normal virtual function. It still needs a body somewhere.
   - (c) `void f() = 0;` is a compile error: only a virtual function can be pure ("f is not virtual and cannot be declared pure").
   - (d) `pure` is not a C++ keyword, so this is invalid syntax.

   **Remember for the exam**

   - Pure virtual function -> `virtual return_type name(params) = 0;`
   - Abstract class = class with at least one pure virtual function. C++ has **no** `abstract` keyword.
   - Objects of an abstract class cannot be made, but **pointers and references** to it are allowed (`Shape* s = new Circle();`).
   - A child class that does not override every pure virtual function also stays abstract.
   - In Java the same idea is written with the `abstract` keyword.

   </details>

2. **How many instances of an abstract can be created?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) 0  
   B) 1  
   C) 2  
   D) 13

   answer: A — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 0.** You cannot create any object (instance) of an abstract class.

   **Why it is right**

   An *abstract class* is an incomplete class. It has at least one method with no body (a pure virtual function in C++ or an abstract method in Java). Because some behaviour is missing, the language does not let you build an object from it. Writing `Shape s;` in C++ or `new Shape()` in Java gives a compile error. The class exists only to be a parent: child classes fill in the missing methods, and you create objects of those child classes.

   **Why the other options are wrong**

   - B) 1, C) 2 and D) 13: any positive number would mean the class can be instantiated, which it cannot.

   **Remember for the exam**

   | Point | Abstract class |
   |---|---|
   | Objects (instances) | 0; it cannot be instantiated |
   | Reference / pointer of its type | Allowed |
   | Constructor | Can have one (runs when a child object is made) |
   | C++ way | at least one pure virtual function `= 0` |
   | Java way | `abstract` keyword |
   | Concrete methods | Allowed |

   - A reference of the abstract type can still point to a child object: `Shape s = new Circle();` (Java).

   </details>

3. **How many instances of an abstract class can be created?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) 3

   answer: c — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 0.** An abstract class cannot be instantiated, so the number of objects you can create from it is zero.

   **Why it is right**

   An *abstract class* has at least one method without a body. It is like an unfinished plan. The compiler refuses to make an object from an unfinished plan: in C++, `Shape s;` gives "variable type 'Shape' is an abstract class", and in Java `new Shape()` gives "Shape is abstract; cannot be instantiated". You must first write a *concrete* child class (one that implements every missing method) and create objects of that child.

   **Why the other options are wrong**

   - (a) 1, (b) 2 and (d) 3: every one of these assumes objects can be made, which is not allowed.

   **Remember for the exam**

   | Point | Abstract class |
   |---|---|
   | Objects (instances) | 0; it cannot be instantiated |
   | Reference / pointer of its type | Allowed |
   | Constructor | Can have one (runs when a child object is made) |
   | C++ way | at least one pure virtual function `= 0` |
   | Java way | `abstract` keyword |
   | Concrete methods | Allowed |

   - An interface in Java also cannot be instantiated.

   </details>

### Destructors (2)

1. **Which of the following is the destructor of class Vehicle?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   A) *Vehicle()  
   B) ~Vehicle ()  
   C) ~Vehicle (int value)  
   D) *Vehicle (int value)

   answer: B — ~Vehicle ()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) `~Vehicle ()`.** A destructor has the same name as the class with a tilde (`~`) in front, and it takes no parameters.

   **Why it is right**

   A *destructor* is a special member function that runs automatically when an object is destroyed, for example when it goes out of scope or when `delete` is called. Its job is clean-up, such as freeing memory. Its syntax is fixed: `~ClassName()`, no return type and an empty parameter list. The space before `()` in `~Vehicle ()` does not matter to the compiler.

   **Why the other options are wrong**

   - A) `*Vehicle()` uses `*`, which is the pointer symbol, not the destructor symbol.
   - C) `~Vehicle (int value)` has a parameter. The compiler rejects it: "destructor cannot have any parameters".
   - D) `*Vehicle (int value)` is wrong for both reasons.

   **Remember for the exam**

   | Point | Constructor | Destructor |
   |---|---|---|
   | Name | `ClassName()` | `~ClassName()` |
   | Parameters | Allowed | **None** |
   | Return type | None | None |
   | Overloading | Yes | **No**, only one per class |
   | Called | When object is created | When object goes out of scope or `delete` is used |
   | Order | Base first, then derived | Derived first, then base (reverse) |

   - A destructor can be `virtual`; a constructor cannot.
   - If you do not write a destructor, the compiler supplies a default one.

   </details>

2. **Which of the following is the destructor for class “vehicle”?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) *vehicle()  
   B) *vehicle (int value)  
   C) ~vehicle()  
   D) ~vehicle (int value)

   answer: C — ~vehicle()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) `~vehicle()`.** The destructor is named `~` + class name and has an empty parameter list.

   **Why it is right**

   A *destructor* is called automatically when an object's life ends. It frees resources the object was holding. Because the system calls it by itself, there is no way to pass arguments, so a destructor never has parameters. That also means a class can have only one destructor; it cannot be overloaded.

   **Why the other options are wrong**

   - A) `*vehicle()` and B) `*vehicle (int value)`: `*` marks a pointer, not a destructor.
   - D) `~vehicle (int value)`: a destructor cannot take a parameter, so this is a compile error.

   **Remember for the exam**

   | Point | Constructor | Destructor |
   |---|---|---|
   | Name | `ClassName()` | `~ClassName()` |
   | Parameters | Allowed | **None** |
   | Return type | None | None |
   | Overloading | Yes | **No**, only one per class |
   | Called | When object is created | When object goes out of scope or `delete` is used |
   | Order | Base first, then derived | Derived first, then base (reverse) |

   - A destructor can be `virtual`; a constructor cannot.
   - If you do not write a destructor, the compiler supplies a default one.

   </details>

## OOP Concepts & Principles (24)

1. **"A class should have only one reason to change" describes:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Single Responsibility Principle  
   (b) Open/Closed Principle  
   (c) Liskov Substitution Principle  
   (d) Interface Segregation Principle

   answer: a — Single Responsibility Principle  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Single Responsibility Principle.** "A class should have only one reason to change" is the exact definition of the Single Responsibility Principle (SRP).

   **Why it is right**

   SRP is the "S" of *SOLID*, a set of five design rules for clean object-oriented code. It says a class should do one job only. For example, an `Invoice` class should calculate the bill, but printing the bill and saving it to a database should live in other classes. Then a change in printing rules touches only the printer class, and the invoice logic stays safe.

   ![SOLID acronym: Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, Dependency Inversion](images/oop-solid-principles-overview.webp)
   *Figure: The five SOLID principles. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (b) Open/Closed is about adding new behaviour without editing existing code.
   - (c) Liskov Substitution is about child classes being safe replacements for their parents.
   - (d) Interface Segregation is about splitting large interfaces into small ones.

   **Remember for the exam**

   | Letter | Principle | One-line meaning |
   |---|---|---|
   | S | Single Responsibility | A class has one job, one reason to change |
   | O | Open/Closed | Open for extension, closed for modification |
   | L | Liskov Substitution | A child object can replace a parent object without breaking the program |
   | I | Interface Segregation | Do not force a class to implement methods it does not use; keep interfaces small |
   | D | Dependency Inversion | Depend on abstractions (interfaces), not on concrete classes |

   - SOLID was popularised by Robert C. Martin ("Uncle Bob").

   </details>

2. **Each time a new discount type is added, developers edit an existing if-else chain in Pricing Service. Which principle is mainly violated?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Liskov Substitution  
   (b) Interface Segregation  
   (c) DRY  
   (d) Open/Closed

   answer: d — Open/Closed  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Open/Closed.** Editing an existing if-else chain every time a new discount type appears breaks the Open/Closed Principle (OCP).

   **Why it is right**

   OCP says software should be *open for extension* (you can add new behaviour) but *closed for modification* (you should not need to change code that already works). In the question, the `PricingService` has to be opened and edited for every new discount, which risks breaking the old discounts. The OCP fix is to define a `Discount` interface and write one class per discount type (`FestivalDiscount`, `StudentDiscount`, ...). A new discount is then a new class, and `PricingService` is not touched.

   ![Without OCP a processPayment method uses an if-else chain for Card, UPI and PayPal; with OCP a PaymentProcessor talks to a PaymentMethod interface](images/oop-open-closed-principle-if-else-vs-interface.webp)
   *Figure: An if-else chain (left) versus extension through an interface (right). Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Liskov Substitution is broken when a child class cannot safely replace its parent; the question has no such problem.
   - (b) Interface Segregation is broken when a class is forced to implement methods it does not need.
   - (c) DRY ("Don't Repeat Yourself") is about duplicated code, not about editing one chain.

   **Remember for the exam**

   | Letter | Principle | One-line meaning |
   |---|---|---|
   | S | Single Responsibility | A class has one job, one reason to change |
   | O | Open/Closed | Open for extension, closed for modification |
   | L | Liskov Substitution | A child object can replace a parent object without breaking the program |
   | I | Interface Segregation | Do not force a class to implement methods it does not use; keep interfaces small |
   | D | Dependency Inversion | Depend on abstractions (interfaces), not on concrete classes |

   - Long if-else / switch on a "type" field is the classic sign of an OCP violation; polymorphism (one class per type) is the usual cure.

   </details>

3. **Which of the following is NOT an object-oriented programming principle?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Encapsulation  
   (b) Inheritance generally  
   (c) Polymorphism  
   (d) Compilation

   answer: d — Compilation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Compilation.** Compilation is a step that turns source code into machine code; it is not an OOP principle.

   **Why it is right**

   *Object-oriented programming (OOP)* is a way of writing programs around *objects*, which are bundles of data and the functions that work on that data. Its four main principles (often called pillars) are encapsulation, inheritance, polymorphism and abstraction. *Compilation* is something every compiled language does, whether it is object-oriented (C++, Java) or not (C, Fortran), so it is not a feature of OOP.

   ![OOP concepts: class, object, encapsulation, abstraction, polymorphism and inheritance with one-line meanings](images/oop-concepts-overview-class-object-pillars.webp)
   *Figure: Core OOP concepts. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Encapsulation, (b) Inheritance and (c) Polymorphism are all OOP pillars. The odd wording "Inheritance generally" still means inheritance.

   **Remember for the exam**

   | Pillar | Simple meaning |
   |---|---|
   | Encapsulation | Wrap data and methods in one unit (class) and hide the data |
   | Abstraction | Show only what an object does, hide how it does it |
   | Inheritance | A child class reuses the code of a parent class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - Things often given as "not an OOP feature": compilation, recursion, exception handling, loops, structures, goto.

   </details>

4. **An object is an instance of a:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Method  
   (b) Variable  
   (c) Class  
   (d) Package

   answer: c — Class  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Class.** An object is an instance of a class: the class is the blueprint and the object is the real thing built from it.

   **Why it is right**

   A *class* is a template that says what data (fields) and what behaviour (methods) its objects will have. It takes no memory for data by itself. When you write `Dog d = new Dog();`, you create an *object*, also called an *instance*, of the class `Dog`. You can create many objects from one class, each with its own values (one dog named "Tommy", another named "Max").

   ![A Dog class acting as a blueprint, with several dog objects created from it](images/oop-class-blueprint-object-instance-dog.webp)
   *Figure: Class as blueprint, objects as instances. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) A method is a function inside a class; it describes behaviour, it is not something you make objects from.
   - (b) A variable stores a value or a reference; an object is not "an instance of a variable".
   - (d) A package (Java) groups related classes and interfaces; it is a folder-like container, not a blueprint.

   **Remember for the exam**

   - Class = logical entity, blueprint, no memory for its fields until an object exists.
   - Object = physical entity, instance of a class, has **state** (data), **behaviour** (methods) and **identity**.
   - In Java, `new` creates an object; in C++, an object can be made on the stack (`Dog d;`) or with `new`.
   - Creating an object is called *instantiation*.

   </details>

5. **Object-Oriented Programming (OOP) is based on:** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 295], [Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Functions only  
   (b) Objects and Classes  
   (c) Variables only  
   (d) Database Tables

   answer: b — Objects and Classes  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Objects and Classes.** OOP organises a program around objects and the classes that describe them.

   **Why it is right**

   In *object-oriented programming*, the program is built from *objects*. Each object holds its own data and the methods that act on that data. A *class* is the blueprint for creating objects. So classes and objects are the base of OOP, and the four pillars (encapsulation, abstraction, inheritance, polymorphism) are built on top of them.

   **Why the other options are wrong**

   - (a) "Functions only" describes *procedural programming* (for example C), where the program is a list of functions working on separate data.
   - (c) Variables exist in every style of programming; they are not what OOP is based on.
   - (d) Database tables belong to relational databases, not to a programming paradigm.

   **Remember for the exam**

   | Point | Procedural (C) | Object-oriented (C++, Java) |
   |---|---|---|
   | Built around | Functions | Objects and classes |
   | Data and functions | Kept separate | Bundled together in a class |
   | Approach | Top-down | Bottom-up |
   | Data hiding | Weak | Strong, through access modifiers |
   | Reuse | Functions | Inheritance and composition |

   </details>

6. **OOP stands for** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Object Oriented Programming  
   (b) Open office Protocol  
   (c) Object Operating Program  
   (d) Output Oriented Process

   answer: a — Object Oriented Programming  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Object Oriented Programming.** OOP is short for Object Oriented Programming.

   **Why it is right**

   Object Oriented Programming is a style of programming in which a program is made of *objects*. An object combines data (fields) and the functions that use that data (methods). Objects are created from *classes*, which act like blueprints.

   **Why the other options are wrong**

   - (b) Open office Protocol, (c) Object Operating Program and (d) Output Oriented Process are made-up expansions.

   **Remember for the exam**

   - Four pillars: Encapsulation, Abstraction, Inheritance, Polymorphism.
   - Related acronyms: OOA = Object Oriented Analysis, OOD = Object Oriented Design, OOPS = Object Oriented Programming System.
   - Popular OOP languages: C++, Java, C#, Python; Smalltalk is the classic *pure* OOP language.
   - Simula 67 is called the first object-oriented language.

   </details>

7. **Which of the following is an appropriate definition of structured programming?** *[Senior Officer (IT) 2025 nipu bhai mcq 292], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) Breaking a program into modules that perform distinct functions.  
   (b) Writing all code as a single sequence without procedures.  
   (c) Implementing recursion exclusively instead of iteration.  
   (d) Using dynamic binding between data and functions.

   answer: a — Breaking a program into modules that perform distinct functions.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Breaking a program into modules that perform distinct functions.** Structured programming builds a program from well-separated modules and simple, clear control flow.

   **Why it is right**

   *Structured programming* is a style that keeps code orderly and easy to follow. It has two main ideas. First, the program is split into small *modules* (functions or procedures), each doing one clear job. Second, the flow inside each module uses only three control structures: *sequence* (one statement after another), *selection* (if/else, switch) and *iteration* (loops). Jumps like `goto` are avoided, and each block has one entry and one exit. C is the classic structured language.

   **Why the other options are wrong**

   - (b) Writing everything as one long sequence with no procedures is the opposite of structured programming; it gives "spaghetti" code.
   - (c) Structured programming uses loops freely; it does not force recursion only.
   - (d) Dynamic binding (choosing a method at run time) is an object-oriented idea.

   **Remember for the exam**

   - Three basic structures: **sequence, selection, iteration** (Böhm–Jacopini theorem says these are enough for any program).
   - Avoids `goto`; Edsger Dijkstra's "Go To Statement Considered Harmful" (1968) is the famous paper.
   - Design style: **top-down** (break the big problem into smaller sub-problems).
   - Examples: C, Pascal, ALGOL.
   - Benefits: easier to read, test, debug and maintain.

   </details>

8. **The class in C + + contains:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) data only  
   (b) function only  
   (c) data and function both  
   (d) None of the above

   answer: c — data and function both  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) data and function both.** A C++ class holds data members and member functions together in one unit.

   **Why it is right**

   A *class* is a user-defined type. Inside it you declare *data members* (variables that store the object's state) and *member functions* (methods that describe what the object can do). Putting data and the functions that use it into one unit is called *encapsulation*.

   ```cpp
   class Student {
   private:
       int roll;                 // data member
   public:
       void setRoll(int r) { roll = r; }   // member function
       int  getRoll()      { return roll; }
   };
   ```

   **Why the other options are wrong**

   - (a) "data only" describes a C `struct`, which cannot have member functions in C.
   - (b) A class is not limited to functions.
   - (d) Option c is correct.

   **Remember for the exam**

   - C++ class members are **private by default**; C++ struct members are **public by default**. In C++, a struct can also have functions.
   - Defining a class uses no memory for data; memory is given when an object is created.
   - A class ends with a semicolon: `class A { ... };`

   </details>

9. **We have a library and library has number of books. Each book has a title, an ISBN number, and an author. You are asked to design a software system for managing a library. The system should be able to keep track of the total number of books in the library and the number of books that have been borrowed.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 383]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** Use two classes. A `Book` class holds `title`, `isbn`, `author` and a flag `isBorrowed`. A `Library` class holds a collection of `Book` objects and provides methods to add, borrow and return books, and to report the total number of books and the number borrowed.

   This is an **object-oriented design** question. In OOP (object-oriented programming), a *class* is a blueprint and an *object* is one thing made from it. We look for the nouns in the problem: "library" and "book" become classes, and "title, ISBN, author" become fields (attributes). The verbs — "keep track", "borrow" — become methods. The relation is **aggregation**: one library *has many* books.

   | Class | Fields | Methods |
   |---|---|---|
   | `Book` | `title`, `isbn`, `author`, `isBorrowed` | getters, `borrow()`, `giveBack()` |
   | `Library` | `List<Book> books`, `borrowedCount` | `addBook()`, `borrowBook(isbn)`, `returnBook(isbn)`, `getTotalBooks()`, `getBorrowedCount()` |

   ```java
   import java.util.*;

   class Book {
       private String title, isbn, author;
       private boolean isBorrowed = false;

       Book(String title, String isbn, String author) {
           this.title = title; this.isbn = isbn; this.author = author;
       }
       String getIsbn()      { return isbn; }
       boolean isBorrowed()  { return isBorrowed; }
       void setBorrowed(boolean b) { isBorrowed = b; }
   }

   class Library {
       private List<Book> books = new ArrayList<>();
       private int borrowedCount = 0;

       void addBook(Book b) { books.add(b); }

       boolean borrowBook(String isbn) {
           for (Book b : books)
               if (b.getIsbn().equals(isbn) && !b.isBorrowed()) {
                   b.setBorrowed(true); borrowedCount++; return true;
               }
           return false;              // not found or already borrowed
       }

       boolean returnBook(String isbn) {
           for (Book b : books)
               if (b.getIsbn().equals(isbn) && b.isBorrowed()) {
                   b.setBorrowed(false); borrowedCount--; return true;
               }
           return false;
       }

       int getTotalBooks()    { return books.size(); }
       int getBorrowedCount() { return borrowedCount; }
       int getAvailable()     { return books.size() - borrowedCount; }
   }
   ```

   The fields are `private`, so they can change only through methods. This is **encapsulation**, and it keeps the counters correct.

   **Remember for the exam**

   - Nouns → classes/fields; verbs → methods.
   - Four pillars of OOP: encapsulation, abstraction, inheritance, polymorphism.
   - "Has-a" = association/aggregation/composition; "is-a" = inheritance.
   - A good extension: a `Member` class and a `Loan` record (member, book, due date) to know *who* borrowed each book.

   </details>

10. **What are inbuilt classes?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Inbuilt (built-in) classes are predefined classes that the language or its standard library already provides, so a programmer can use them without writing them.**

   **Explanation**

   When you write `class Student { ... }`, you create a *user-defined class*. But every modern language also ships with many ready-made classes. These are called *inbuilt*, *built-in* or *predefined* classes. You just import (or directly use) them and create objects or call their methods.

   In Java, the `java.lang` package is imported automatically, so its classes can be used in any program without an `import` line:

   - `Object`: the root parent of every Java class.
   - `String`, `StringBuilder`, `StringBuffer`: text handling.
   - `Math`: maths functions such as `Math.sqrt()` and `Math.max()`.
   - `System`: input/output streams and system utilities (`System.out.println`).
   - Wrapper classes: `Integer`, `Double`, `Character`, `Boolean` and others.
   - `Thread`, `Exception`, `Error`.

   Other built-in classes live in packages you import, such as `java.util.Scanner` and `java.util.ArrayList`.

   **Remember for the exam**

   | Point | Built-in class | User-defined class |
   |---|---|---|
   | Written by | Language / library authors | The programmer |
   | Example (Java) | `String`, `Math`, `Scanner` | `Student`, `BankAccount` |
   | Example (C++) | `std::string`, `std::vector` | your own classes |
   | Needs import? | Sometimes (`java.lang` never) | No, if in the same package |

   </details>

11. **What is the syntax for calling a static method of a class?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: `ClassName.methodName()`** (in C++: `ClassName::methodName()`).

   **Explanation**

   A *static method* belongs to the class itself, not to any one object. So you do not need to create an object to call it; you call it through the class name followed by a dot and the method name.

   ```java
   class Geeks {
       static void greet() { System.out.println("Hello"); }
   }
   // call it without any object:
   Geeks.greet();
   Math.max(3, 5);      // Math.max is a static method of the built-in Math class
   ```

   Inside the same class you may also call it by its plain name, `greet();`. In C++ the scope-resolution operator `::` is used: `Geeks::greet();`.

   **Remember for the exam**

   | Point | Static method | Instance method |
   |---|---|---|
   | Belongs to | The class | An object |
   | Call | `ClassName.method()` | `object.method()` |
   | Needs an object? | No | Yes |
   | Can use `this`? | No | Yes |
   | Can use instance variables directly? | No, only static members | Yes, both |
   | Run-time polymorphism? | No (a child static method only *hides* it) | Yes, can be overridden |

   - `main` in Java is `static` so the JVM can call it without creating an object.

   </details>

12. **Which of the following is not property of the Object Oriented Programming Concept?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Encapsulation  
   b) Inheritance  
   c) Exception  
   d) Abstraction

   answer: c — Exception  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Exception.** Exception handling is a language feature for dealing with errors; it is not one of the OOP pillars.

   **Why it is right**

   The four properties that define object-oriented programming are encapsulation, inheritance, polymorphism and abstraction. An *exception* is an unusual event during run time, such as dividing by zero or opening a missing file. Languages handle it with `try`, `catch` and `throw`. Many non-OOP languages and OOP languages both have error handling, so it is not what makes a language object-oriented. (In Java, exceptions happen to be objects, but exception handling itself is still not an OOP principle.)

   **Why the other options are wrong**

   - a) Encapsulation, b) Inheritance and d) Abstraction are all core OOP properties.

   **Remember for the exam**

   | Pillar | Simple meaning |
   |---|---|
   | Encapsulation | Wrap data and methods in one unit (class) and hide the data |
   | Abstraction | Show only what an object does, hide how it does it |
   | Inheritance | A child class reuses the code of a parent class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - Common "not an OOP feature" answers: exception, recursion, compilation, loop, structure, goto, pointer.

   </details>

13. **Which of the following modifiers cannot be applied to a method in C++?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Protected  
   (খ) Private  
   (গ) Public  
   (ঘ) Abstract

   answer: ঘ — Abstract  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: the fourth option, Abstract.** C++ has no `abstract` keyword, so it cannot be written on a method. `public`, `private` and `protected` are the C++ access specifiers.

   **Why it is right**

   In C++, the only words you can use to control who may access a member are the three *access specifiers*: `public`, `private` and `protected`. To make a method "abstract" in C++, you do not use a keyword; you declare it as a *pure virtual function* by adding `= 0`:

   ```cpp
   class Shape {
   public:
       virtual double area() = 0;   // C++ way of an "abstract" method
   };
   ```

   A class with such a function becomes an abstract class. Java and C# do have an `abstract` keyword, which is why the word looks familiar.

   **Why the other options are wrong**

   - Protected: allowed; the member is visible in the class and in derived classes.
   - Private: allowed; visible only inside the class (and to friends).
   - Public: allowed; visible everywhere.

   **Remember for the exam**

   | Specifier | Same class | Derived class | Outside |
   |---|---|---|---|
   | public | Yes | Yes | Yes |
   | protected | Yes | Yes | No |
   | private | Yes | No | No |

   - C++ class default = `private`; struct default = `public`.
   - Java has a fourth level, *default* (package-private), and does have the `abstract` keyword.

   </details>

14. **Which is not the feature of JAVA OOP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) Multiple Inheritance  
   b) Multi-level inheritance  
   c) Compile time Polymorphism  
   d) Runtime Polymorphism

   answer: a — Multiple Inheritance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Multiple Inheritance.** A Java class cannot extend more than one class, so multiple inheritance of classes is not a Java feature.

   **Why it is right**

   *Multiple inheritance* means one child class has two or more parent classes. Java does not allow this with classes, to avoid ambiguity: if both parents have a method with the same name, the compiler would not know which one to use. This is known as the *diamond problem*. Writing `class C extends A, B` gives a compile error. Java gets the same effect by letting a class **implement several interfaces**: `class C implements A, B`.

   ![Multiple inheritance: Base Class 1 and Base Class 2 both point to one Derived Class](images/oop-multiple-inheritance-two-base-classes.webp)
   *Figure: Multiple inheritance, which Java does not allow for classes. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - b) Multi-level inheritance (A -> B -> C) is allowed in Java.
   - c) Compile-time polymorphism is supported through method overloading.
   - d) Run-time polymorphism is supported through method overriding.

   **Remember for the exam**

   | Inheritance type | Java classes | Java interfaces | C++ |
   |---|---|---|---|
   | Single | Yes | Yes | Yes |
   | Multilevel | Yes | Yes | Yes |
   | Hierarchical | Yes | Yes | Yes |
   | Multiple | **No** | Yes | Yes |
   | Hybrid | Only through interfaces | Yes | Yes |

   - C++ solves the diamond problem with *virtual base classes*.
   - Java also has no operator overloading (except `+` for strings) and no pointers.

   </details>

15. **Object Oriented programming এর বৈশিষ্ট্য কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   A) Polymorphism  
   B) Friend function  
   C) Structure  
   D) Loop

   answer: A — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Polymorphism.** Polymorphism is one of the four core features of object-oriented programming.

   **Why it is right**

   *Polymorphism* means "many forms": the same name behaves differently in different situations. For example, a `speak()` method prints "Woof" for a `Dog` object and "Meow" for a `Cat` object. It comes in two kinds: *compile-time* (method/operator overloading) and *run-time* (method overriding with virtual functions).

   ![Polymorphism split into compile time (function and operator overloading) and run time (function overriding using virtual functions)](images/oop-polymorphism-compile-time-vs-runtime.webp)
   *Figure: Types of polymorphism. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - B) A friend function is a C++-only tool that lets an outside function read private members. It actually weakens encapsulation and is not an OOP-defining feature.
   - C) A structure (`struct`) comes from C, a procedural language.
   - D) Loops exist in every programming style.

   **Remember for the exam**

   | Pillar | Simple meaning |
   |---|---|
   | Encapsulation | Wrap data and methods in one unit (class) and hide the data |
   | Abstraction | Show only what an object does, hide how it does it |
   | Inheritance | A child class reuses the code of a parent class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   </details>

16. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*  
   A) Inheritance  
   B) Abstraction  
   C) Polymorphism  
   D) Overloading

   answer: B — Abstraction  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Abstraction.** Encapsulation hides an object's internal data behind its methods, and this hiding is what lets the user see only *what* the object does, not *how* — that is abstraction.

   **Why it is right**

   *Encapsulation* means wrapping data and the methods that use it into one class, and marking the data `private` so outside code cannot touch it directly. Outside code must go through public methods (getters and setters). *Abstraction* means showing only the essential features and hiding the inner details. Because encapsulation hides the inner data and implementation, it supports abstraction: a user of a `BankAccount` class calls `deposit()` without knowing how the balance is stored. Strictly, GeeksforGeeks treats the two as separate pillars that "work together"; encapsulation's direct result is *data hiding*, which is part of abstraction. Among the options, abstraction is the only one it supports.

   **Why the other options are wrong**

   - A) Inheritance is about reusing a parent class's code; encapsulation does not create it.
   - C) Polymorphism (one name, many forms) comes from overloading and overriding.
   - D) Overloading is a form of polymorphism, unrelated to hiding data.

   **Remember for the exam**

   | Point | Encapsulation | Abstraction |
   |---|---|---|
   | Idea | Bind data + methods, restrict direct access | Show what, hide how |
   | Level | Implementation level | Design level |
   | Tools | `private` fields, getters/setters, access modifiers | Abstract classes, interfaces |
   | Result | Data hiding, security | Less complexity |

   </details>

17. **Which one is pure object-oriented language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) C++  
   B) C+  
   C) Java  
   D) None

   answer: D — None  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) None.** Neither C++ nor Java is a *pure* object-oriented language; the classic pure OOP language is Smalltalk, which is not in the options.

   **Why it is right**

   A language is *purely* object-oriented only if every value is an object and every operation is done by calling a method on an object. GeeksforGeeks lists seven conditions for this. Java meets most of them (encapsulation, inheritance, polymorphism, abstraction, user-defined types as objects) but fails two:

   - Its *primitive types* (`int`, `float`, `char`, `boolean`...) are not objects.
   - `static` methods and variables can be used without any object.

   So Java is object-oriented, but not *purely* object-oriented. Some old exam keys mark Java because "all code must be inside a class", but that alone does not make a language pure.

   **Why the other options are wrong**

   - A) C++ allows global functions and variables and keeps C's primitive types, so it is a hybrid (multi-paradigm) language.
   - B) "C+" is not a real language.
   - C) Java is not pure, for the reasons above.

   **Remember for the exam**

   - A *pure* OOP language treats **everything** as an object: primitive types, user-defined types, and all operations happen through object methods.
   - Pure OOP examples: **Smalltalk** (classic answer), also Ruby, Eiffel, Scala are often listed.
   - **Java is not pure**: it has primitive types (`int`, `char`, `boolean`...), `static` members usable without objects, and wrapper classes still unbox to primitives.
   - **C++ is not pure**: it allows global functions and variables, and `main()` sits outside any class.
   - Simula 67 = first object-oriented language; Smalltalk = first purely object-oriented language (Alan Kay, Xerox PARC, 1970s).

   </details>

18. **Which one is pure object oriented language?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 295], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 311], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 314]*  
   (a) C++  
   (b) C+  
   (c) JAVA  
   (d) None

   answer: d — None  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) None.** None of the listed languages is purely object-oriented; Smalltalk is the standard example of a pure OOP language.

   **Why it is right**

   In a *pure* object-oriented language, everything is an object, even numbers and characters, and you can work with data only by calling methods on objects. Smalltalk, designed by Alan Kay's team at Xerox PARC in the 1970s, works like this. Java comes close, but it still has *primitive types* such as `int` and `char` that are not objects, and `static` members that can be used without creating any object. C++ goes further from purity because it allows functions and variables outside any class.

   **Why the other options are wrong**

   - (a) C++ is a hybrid language: it supports both procedural and object-oriented code.
   - (b) "C+" does not exist.
   - (c) Java is object-oriented but not pure, because of primitives and static members (GeeksforGeeks lists exactly these reasons).

   **Remember for the exam**

   - A *pure* OOP language treats **everything** as an object: primitive types, user-defined types, and all operations happen through object methods.
   - Pure OOP examples: **Smalltalk** (classic answer), also Ruby, Eiffel, Scala are often listed.
   - **Java is not pure**: it has primitive types (`int`, `char`, `boolean`...), `static` members usable without objects, and wrapper classes still unbox to primitives.
   - **C++ is not pure**: it allows global functions and variables, and `main()` sits outside any class.
   - Simula 67 = first object-oriented language; Smalltalk = first purely object-oriented language (Alan Kay, Xerox PARC, 1970s).

   </details>

19. **Which of the following provides a programmer with the facility of using object of a class inside other classes?** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 314], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) Inheritance  
   B) Abstraction  
   C) Encapsulation  
   D) Composition

   answer: D — Composition  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Composition.** Composition means a class holds objects of other classes as its members, so one class can use another class's objects inside it.

   **Why it is right**

   *Composition* builds a "**has-a**" relationship. A `Car` *has an* `Engine`, so the `Car` class keeps an `Engine` object as a field and calls its methods. In strict composition the part cannot live without the whole: when the `House` object is destroyed, its `Room` objects go with it. Composition is often preferred over inheritance because the inner object can be swapped or changed without touching a class hierarchy.

   ```java
   class Engine { void start() { } }
   class Car {
       private Engine engine = new Engine();   // Car HAS-A Engine
       void drive() { engine.start(); }
   }
   ```

   ![Nested circles: Composition inside Aggregation inside Association](images/oop-association-aggregation-composition.png)
   *Figure: Composition is a special, strong form of aggregation, which is a form of association. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - A) Inheritance is an "is-a" relationship (`Dog` *is an* `Animal`); the child reuses the parent's code, it does not hold the parent as an object.
   - B) Abstraction hides details and shows only essential features.
   - C) Encapsulation bundles data with methods and hides the data.

   **Remember for the exam**

   | Relationship | Meaning | Lifetime of the part | Example |
   |---|---|---|---|
   | Association | Any link between two classes | Independent | Teacher – Student |
   | Aggregation | Weak has-a | Part can live alone | Department has Teachers |
   | Composition | Strong has-a | Part dies with the whole | House has Rooms |
   | Inheritance | Is-a | Not applicable | Dog is an Animal |

   </details>

20. **Which is not feature of object-oriented programming?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) inheritance  
   B) recursion  
   C) encapsulation  
   D) abstraction

   answer: B — recursion  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) recursion.** Recursion is a general programming technique, not a feature of object-oriented programming.

   **Why it is right**

   *Recursion* means a function calls itself to solve a smaller copy of the same problem, such as `factorial(n) = n * factorial(n-1)`. It works in any language, including purely procedural ones like C, so it does not belong to OOP. The features that define OOP are encapsulation, inheritance, polymorphism and abstraction.

   **Why the other options are wrong**

   - A) Inheritance: a child class reuses a parent class's code. It is an OOP feature.
   - C) Encapsulation: data and methods are bundled and data is hidden. It is an OOP feature.
   - D) Abstraction: only the essential details are shown. It is an OOP feature.

   **Remember for the exam**

   | Pillar | Simple meaning |
   |---|---|
   | Encapsulation | Wrap data and methods in one unit (class) and hide the data |
   | Abstraction | Show only what an object does, hide how it does it |
   | Inheritance | A child class reuses the code of a parent class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - Recursion needs a **base case** to stop; without it you get a stack overflow.

   </details>

21. **Which is not a feature of object-oriented programming?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) Inheritance  
   B) Encapsulation  
   C) Recursion  
   D) Abstraction

   answer: C — Recursion  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Recursion.** Inheritance, encapsulation and abstraction are OOP features; recursion is a general technique found in every programming style.

   **Why it is right**

   *Recursion* is when a function solves a problem by calling itself on a smaller input until it reaches a *base case*. C, which is not object-oriented, uses recursion all the time. So recursion cannot be a defining property of object-oriented programming. The defining properties are the four pillars below.

   **Why the other options are wrong**

   - A) Inheritance lets a class reuse another class's members ("is-a").
   - B) Encapsulation wraps data and methods together and hides the data.
   - D) Abstraction shows what an object does and hides how.

   **Remember for the exam**

   | Pillar | Simple meaning |
   |---|---|
   | Encapsulation | Wrap data and methods in one unit (class) and hide the data |
   | Abstraction | Show only what an object does, hide how it does it |
   | Inheritance | A child class reuses the code of a parent class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - Other common distractors that are *not* OOP features: exception, compilation, loop, structure, goto.

   </details>

22. **Which is the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

   answer: d — Above all  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Above all** (that is, "all of the above"). The question is garbled, but `const` and `volatile` are both real keywords of C, the classic structured programming language, so the "all" option is the standard pick.

   **Why it is right**

   *Structured programming* is the style of C, Pascal and similar languages: programs are split into functions and use only sequence, selection and loops. C (ANSI C89) has 32 *keywords*, which are reserved words with a fixed meaning that cannot be used as variable names. Two of them are *type qualifiers*:

   - `const` makes a variable read-only after it is set.
   - `volatile` tells the compiler the value may change at any time outside the program's control (for example, a hardware register), so it must not optimise reads away.

   ```c
   const int MAX = 100;        /* cannot be changed later */
   volatile int status_reg;    /* may change unexpectedly */
   ```

   So options (b) and (c) are both keywords. Option (a), the word "Keywords", is not itself a keyword; it seems to be the category the question is asking about. Because the question asks for "the keywords" (plural) and two correct ones are listed, the intended answer is (d).

   **Why the other options are wrong**

   - (a) "Keywords" only repeats the question; there is no C keyword called `keywords`.
   - (b) and (c) are each correct but incomplete on their own.

   **Remember for the exam**

   - C89 has **32** keywords; C99 added 5 (`inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary`).
   - Type qualifiers: `const`, `volatile` (and `restrict` from C99).
   - Storage classes: `auto`, `register`, `static`, `extern`.
   - Keywords are always lowercase in C and cannot be used as identifiers.

   </details>

23. **Which one of the following is the core property of Object-Oriented Programming?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Encapsulation, inheritance  
   B) Encapsulation, Object  
   C) polymorphism, overloading  
   D) Encapsulation, polymorphism and inheritance

   answer: D — Encapsulation, polymorphism and inheritance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Encapsulation, polymorphism and inheritance.** These three, together with abstraction, are the core properties of object-oriented programming.

   **Why it is right**

   Object-oriented programming is usually described by its four *pillars*: encapsulation, inheritance, polymorphism and abstraction. Option D names three of them and nothing else, so it is the most complete and correct choice. Older textbooks even list exactly these three as "the three main features of OOP", with abstraction counted as part of encapsulation.

   **Why the other options are wrong**

   - A) Encapsulation and inheritance are correct but incomplete; polymorphism is missing.
   - B) An *object* is the basic unit of OOP, not a property or principle like the others.
   - C) *Overloading* is only one form of polymorphism, so pairing it with polymorphism repeats the same idea and leaves out the other pillars.

   **Remember for the exam**

   | Pillar | Simple meaning |
   |---|---|
   | Encapsulation | Wrap data and methods in one unit (class) and hide the data |
   | Abstraction | Show only what an object does, hide how it does it |
   | Inheritance | A child class reuses the code of a parent class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - Class and object are the **building blocks**; the four pillars are the **principles**.

   </details>

24. **In object Oriented Programming, a property can be accessed from ________** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Anywhere the project  
   B) Only from its own class  
   C) Parent class  
   D) Child class

   answer: B — Only from its own class  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Only from its own class.** In OOP a property (data field) is normally declared `private`, so it can be accessed directly only inside its own class.

   **Why it is right**

   A *property* (also called a field or data member) stores an object's data. Good OOP practice, called *encapsulation*, keeps properties `private`. A private member can be used only by the methods of the same class. Outside code, and even child classes, must use public *getter* and *setter* methods. This protects the data from wrong values; for example, `setAge()` can refuse a negative age. The question is loosely worded, since real access depends on the access modifier, but it is describing this standard encapsulated (private) property.

   **Why the other options are wrong**

   - A) "Anywhere in the project" is true only for a `public` property, which breaks encapsulation.
   - C) The parent class cannot see its child's private property.
   - D) A child class cannot directly read its parent's `private` property; it would need it to be `protected`.

   **Remember for the exam**

   | Modifier (Java) | Same class | Same package | Subclass | Everywhere |
   |---|---|---|---|---|
   | private | Yes | No | No | No |
   | default (none) | Yes | Yes | No (outside package) | No |
   | protected | Yes | Yes | Yes | No |
   | public | Yes | Yes | Yes | Yes |

   - C++ has only `public`, `protected`, `private`; class members are private by default.

   </details>

## Inheritance (18)

1. **Which OOP concept allows a subclass to provide its own implementation of a method inherited from a superclass?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) Encapsulation  
   (b) Method overriding  
   (c) Method overloading  
   (d) Data abstraction

   answer: b — Method overriding  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Method overriding.** Method overriding lets a subclass give its own version of a method it inherited from its superclass.

   **Why it is right**

   When a child class writes a method with the **same name, same parameters and same return type** as a method in its parent, the child's version *overrides* the parent's. At run time Java looks at the actual object type, not the reference type, and calls the matching version. This is *run-time polymorphism*.

   ```java
   class Animal {
       void sound() { System.out.println("Animal makes a sound"); }
   }
   class Dog extends Animal {
       @Override
       void sound() { System.out.println("Dog barks"); }
   }
   Animal a = new Dog();
   a.sound();   // prints "Dog barks"
   ```

   ![Animal parent class with move() and eat(); Dog subclass overrides move() and adds bark()](images/oop-java-method-overriding-animal-dog.webp)
   *Figure: Dog overrides Animal's move() method and inherits eat(). Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Encapsulation is about bundling and hiding data, not replacing inherited methods.
   - (c) Method overloading means same name, **different** parameters, usually in the same class; it is compile-time polymorphism.
   - (d) Data abstraction hides details and shows only essential features.

   **Remember for the exam**

   | Point | Overloading | Overriding |
   |---|---|---|
   | Where | Same class (usually) | Parent and child class |
   | Parameters | Must differ | Must be the same |
   | Binding | Compile time (static) | Run time (dynamic) |
   | Polymorphism type | Compile-time | Run-time |

   - `static`, `final` and `private` methods **cannot** be overridden (a static one is only *hidden*).
   - The overriding method cannot have a **more restrictive** access modifier.
   - `@Override` asks the compiler to check that you really are overriding.

   </details>

2. **(b) Class C has some features. Class D uses all features of Class C and has some extra features of its own. Identify the concept used here in Object-Oriented Programming (OOP) and explain with an example.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 230]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Inheritance.** When Class D gets all the features of Class C and then adds its own extra features, the OOP concept is *inheritance*: D is the *derived* (child) class and C is the *base* (parent) class.

   **Inheritance** lets a new class reuse the data members and methods of an existing class without writing them again. The child class can also add new members or change (override) inherited ones. This gives **code reuse** and an *"is-a"* relationship: a Dog *is an* Animal.

   Example in C++:

   ```cpp
   #include <iostream>
   using namespace std;

   class Animal {                 // Class C (base)
   public:
       void eat()   { cout << "Eating\n"; }
       void sleep() { cout << "Sleeping\n"; }
   };

   class Dog : public Animal {    // Class D (derived)
   public:
       void bark()  { cout << "Barking\n"; }
   };

   int main() {
       Dog d;
       d.eat();    // inherited from Animal
       d.sleep();  // inherited from Animal
       d.bark();   // Dog's own extra feature
       return 0;
   }
   ```

   `Dog` never defines `eat()` or `sleep()`, yet it can use them, because it inherits them from `Animal`. It also adds `bark()`, which `Animal` does not have.

   ![Five types of inheritance: single, multiple, multilevel, hierarchical and hybrid](images/oop-types-of-inheritance.jpg)
   *Figure: Types of inheritance. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Type | Shape |
   |---|---|
   | Single | A → B |
   | Multilevel | A → B → C |
   | Hierarchical | A → B, A → C |
   | Multiple | A, B → C (C++ yes; Java only through interfaces) |
   | Hybrid | A mix of the above |

   - Java keyword: `extends`; C++ syntax: `class D : public C`.
   - Private members of the base class are not directly accessible in the child.
   - The four OOP pillars: encapsulation, inheritance, polymorphism, abstraction.

   </details>

3. **Which type of members can't accessed in derived classes of a base class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Private members

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Private members.** Private members of a base class can be used only inside the base class itself, so a derived class cannot access them directly.

   A derived class (child class) is a class made from another class, called the base class (parent class). It gets the members of the base class, but the access specifier of each member decides whether the child can *use* it.

   A **private** member can be used only by the code inside the class that declares it. The derived class still carries that data inside its objects, but it cannot name it directly. If it tries, the compiler gives an error such as `'secret' is a private member of 'Base'`. The child can reach private data only indirectly, through public or protected methods of the base class.

   ```cpp
   class Base {
   private:   int secret = 1;
   protected: int prot   = 2;
   };
   class Derived : public Base {
   public:
       int f() { return prot;   }   // OK: protected is visible
    // int g() { return secret; }   // error: private member of Base
   };
   ```

   **Why the others are not the answer:**

   - **Protected members** are made exactly for derived classes; the child can use them.
   - **Public members** can be used by everyone, including the child.

   **Remember for the exam:**

   | Base member | Same class | Derived class | Outside code |
   |---|---|---|---|
   | `private` | Yes | **No** | No |
   | `protected` | Yes | Yes | No |
   | `public` | Yes | Yes | Yes |

   - If you write no specifier, members of a C++ `class` are `private` and members of a `struct` are `public`.
   - Java adds a fourth level, *default* (package-private): visible only inside the same package.
   - In Java, a subclass in another package can still use `protected` members.
   - Friend functions/classes in C++ can see private members; derived classes cannot.

   </details>

4. **Which type of members of a base class cannot be accessed in its derived classes?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Private members.** A derived class inherits the private members of its base class, but it can never access them directly.

   A derived class (child class) is a class made from another class, called the base class (parent class). It gets the members of the base class, but the access specifier of each member decides whether the child can *use* it.

   A **private** member can be used only by the code inside the class that declares it. The derived class still carries that data inside its objects, but it cannot name it directly. If it tries, the compiler gives an error such as `'secret' is a private member of 'Base'`. The child can reach private data only indirectly, through public or protected methods of the base class.

   ```cpp
   class Base {
   private:   int secret = 1;
   protected: int prot   = 2;
   };
   class Derived : public Base {
   public:
       int f() { return prot;   }   // OK: protected is visible
    // int g() { return secret; }   // error: private member of Base
   };
   ```

   **Why the others are not the answer:**

   - **Protected members** are made exactly for derived classes; the child can use them.
   - **Public members** can be used by everyone, including the child.

   **Remember for the exam:**

   | Base member | Same class | Derived class | Outside code |
   |---|---|---|---|
   | `private` | Yes | **No** | No |
   | `protected` | Yes | Yes | No |
   | `public` | Yes | Yes | Yes |

   - If you write no specifier, members of a C++ `class` are `private` and members of a `struct` are `public`.
   - Java adds a fourth level, *default* (package-private): visible only inside the same package.
   - In Java, a subclass in another package can still use `protected` members.
   - Friend functions/classes in C++ can see private members; derived classes cannot.

   </details>

5. **Which language is not support OOP four Inheritance feature?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) Smaltalk  
   (b) Java  
   (c) C  
   (d) C++

   answer: c — C  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) C.** C is a *procedural* language: it has functions and structures but no classes, so it has no inheritance at all.

   *Inheritance* means one class (the child) gets the data and methods of another class (the parent) and can add its own. To have inheritance, a language first needs classes and objects. C does not have them. A C `struct` can only hold data; one struct cannot "extend" another, and there are no member functions to inherit. You can imitate a few OOP ideas in C by hand (for example, putting one struct inside another), but the language itself gives no inheritance feature.

   **Why the other options are wrong:**

   - **(a) Smalltalk** is one of the first pure object-oriented languages; every class inherits from a superclass.
   - **(b) Java** supports inheritance with `extends` (classes) and `implements` (interfaces).
   - **(d) C++** was made as "C with classes" and supports single, multiple, multilevel, hierarchical and hybrid inheritance.

   **Remember for the exam:**

   | Language | Paradigm | Inheritance? |
   |---|---|---|
   | C | Procedural | No |
   | C++ | Multi-paradigm (procedural + OOP) | Yes, including multiple |
   | Java | Object-oriented | Yes, single class + many interfaces |
   | Smalltalk | Pure OOP | Yes |
   | Python | Multi-paradigm | Yes, including multiple |

   - The four pillars of OOP are encapsulation, abstraction, inheritance and polymorphism.
   - C++ is not a *pure* OOP language because it allows code outside classes (for example, `main()` and global functions).

   </details>

6. **When a class serves as base class for many derived classes, the situation is called:** *[NPCBL (Software) 2023 nipu bhai mcq 297]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) hybrid inheritance  
   (d) multipath inheritance

   answer: b — hierarchical inheritance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) hierarchical inheritance.** One base class with many derived classes forms a hierarchy (a tree), so it is called hierarchical inheritance.

   *Inheritance* lets a new class (the derived class or child) reuse the members of an existing class (the base class or parent). When **one** base class is the parent of **several** derived classes, the classes form a tree, like a family tree with one parent and many children. This is called *hierarchical inheritance*.

   Example: `Vehicle` is the base class, and both `Car` and `Bus` are derived from it. Each child gets the common features of `Vehicle` and adds its own.

   ```cpp
   class Vehicle { };
   class Car : public Vehicle { };   // child 1
   class Bus : public Vehicle { };   // child 2
   ```

   **Why the other options are wrong:**

   - **Polymorphism** means one name with many forms (overloading, overriding). It is not a kind of inheritance.
   - **Hybrid inheritance** mixes two or more inheritance types in one design.
   - **Multipath inheritance** is when a class gets the same grandparent through two different parents (the diamond shape).

   **Remember for the exam:**

   | Type | Shape | Example |
   |---|---|---|
   | Single | one parent, one child | A → B |
   | Multilevel | a chain | A → B → C |
   | Hierarchical | one parent, many children | A → B, A → C, A → D |
   | Multiple | many parents, one child | A, B → C |
   | Hybrid | a mix of two or more types | e.g. hierarchical + multiple |
   | Multipath | a child reaches the same grandparent by two paths (diamond) | A → B, A → C, (B, C) → D |

   - Java supports single, multilevel and hierarchical inheritance with classes; multiple inheritance only through interfaces.
   - Multipath inheritance causes the *diamond problem*; C++ solves it with `virtual` base classes.

   </details>

7. **When a class serves as base class for many derived classes, the situation is called.** *[NPCBL 2023 nipu bhai mcq 304]*  
   (a) Polymorphism  
   (b) hierarchical inheritance  
   (c) Hybrid inheritance  
   (d) multipath inheritance

   answer: b — hierarchical inheritance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) hierarchical inheritance.** When many derived classes share one base class, the classes form a hierarchy, so this is hierarchical inheritance.

   *Inheritance* lets a new class (the derived class or child) reuse the members of an existing class (the base class or parent). When **one** base class is the parent of **several** derived classes, the classes form a tree, like a family tree with one parent and many children. This is called *hierarchical inheritance*.

   Example: `Vehicle` is the base class, and both `Car` and `Bus` are derived from it. Each child gets the common features of `Vehicle` and adds its own.

   ```java
   class Shape { }
   class Circle    extends Shape { }
   class Rectangle extends Shape { }
   class Triangle  extends Shape { }
   ```

   **Why the other options are wrong:**

   - **Polymorphism** means one name with many forms (overloading, overriding). It is not a kind of inheritance.
   - **Hybrid inheritance** mixes two or more inheritance types in one design.
   - **Multipath inheritance** is when a class gets the same grandparent through two different parents (the diamond shape).

   **Remember for the exam:**

   | Type | Shape | Example |
   |---|---|---|
   | Single | one parent, one child | A → B |
   | Multilevel | a chain | A → B → C |
   | Hierarchical | one parent, many children | A → B, A → C, A → D |
   | Multiple | many parents, one child | A, B → C |
   | Hybrid | a mix of two or more types | e.g. hierarchical + multiple |
   | Multipath | a child reaches the same grandparent by two paths (diamond) | A → B, A → C, (B, C) → D |

   - Java supports single, multilevel and hierarchical inheritance with classes; multiple inheritance only through interfaces.
   - Multipath inheritance causes the *diamond problem*; C++ solves it with `virtual` base classes.

   </details>

8. **When a class serves as base class for many derived classes, the situation is called-** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Polymorphism  
   b) hierarchical inheritance  
   c) Hybrid inheritance  
   d) Multipath inheritance

   answer: b — hierarchical inheritance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) hierarchical inheritance.** One base class serving as the parent of many derived classes is called hierarchical inheritance.

   *Inheritance* lets a new class (the derived class or child) reuse the members of an existing class (the base class or parent). When **one** base class is the parent of **several** derived classes, the classes form a tree, like a family tree with one parent and many children. This is called *hierarchical inheritance*.

   Example: `Vehicle` is the base class, and both `Car` and `Bus` are derived from it. Each child gets the common features of `Vehicle` and adds its own.

   ![Hierarchical inheritance: one base class Vehicle with two derived classes Car and Bus](images/oop-hierarchical-inheritance-vehicle-car-bus.webp)
   *Figure: Hierarchical inheritance, one parent (Vehicle) and two children (Car, Bus). Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **Polymorphism** means one name with many forms (overloading, overriding). It is not a kind of inheritance.
   - **Hybrid inheritance** mixes two or more inheritance types in one design.
   - **Multipath inheritance** is when a class gets the same grandparent through two different parents (the diamond shape).

   **Remember for the exam:**

   | Type | Shape | Example |
   |---|---|---|
   | Single | one parent, one child | A → B |
   | Multilevel | a chain | A → B → C |
   | Hierarchical | one parent, many children | A → B, A → C, A → D |
   | Multiple | many parents, one child | A, B → C |
   | Hybrid | a mix of two or more types | e.g. hierarchical + multiple |
   | Multipath | a child reaches the same grandparent by two paths (diamond) | A → B, A → C, (B, C) → D |

   - Java supports single, multilevel and hierarchical inheritance with classes; multiple inheritance only through interfaces.
   - Multipath inheritance causes the *diamond problem*; C++ solves it with `virtual` base classes.

   </details>

9. **Which of the following is correct?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   a. “X extends Y” is correct if and only if X is a class and Y is an interface  
   b. “X extends Y” is correct if and only if X is an interface and Y is a class  
   c. “X extends Y” is correct if X and Y are either both classes or both interfaces  
   d. “X extends Y” is correct for all combinations of X and Y being classes and/or interfaces

   answer: c — “X extends Y” is correct if X and Y are either both classes or both interfaces  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c.** In Java, `X extends Y` is legal when X and Y are **both classes** or **both interfaces**. A class extends a class, and an interface extends an interface.

   Java uses two different keywords for inheritance:
   - `extends` - used between two things of the **same kind** (class to class, or interface to interface).
   - `implements` - used when a **class** takes on an **interface**.

   ```java
   class Animal {}
   class Dog extends Animal {}          // class extends class
   interface A {}
   interface B extends A {}             // interface extends interface
   class Cat implements B {}            // class implements interface
   ```

   **Why the other options are wrong**
   - **a.** A class never "extends" an interface; it uses `implements`.
   - **b.** An interface cannot extend a class.
   - **d.** Mixed combinations (class with interface) are not allowed with `extends`.

   **Remember for the exam**

   | Relationship | Keyword | How many allowed |
   |---|---|---|
   | class to class | `extends` | only one parent class |
   | class to interface | `implements` | many interfaces |
   | interface to interface | `extends` | many interfaces |
   | interface to class | not allowed | - |

   - Java has no multiple inheritance of classes, but a class can implement many interfaces.
   - Every class implicitly extends `Object`.

   </details>

10. **Which of the following is correct?** *[Combined 6 Bank Assistant Programmer 2021 nipu bhai mcq 304]*  
   (a) "X extends Y" is correct if and only if X is a class and Y is an interface.  
   (b) "X extends Y" is correct if and only if X is an interface and Y is a class.  
   (c) "X extends Y" is correct if X and Y are either both classes or both interface.  
   (d) "X extends Y" is correct for all combinations of X and Y being classes and/or interfaces

   answer: c — "X extends Y" is correct if X and Y are either both classes or both interface.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) "X extends Y" is correct if X and Y are either both classes or both interfaces.** In Java, `extends` joins two things of the same kind: a class extends a class, and an interface extends an interface.

   Java uses two keywords for inheritance:

   - `extends`: class → class (`class Dog extends Animal`), or interface → interface (`interface B extends A`).
   - `implements`: class → interface (`class Dog implements Pet`).

   So when X and Y are of *different* kinds, `extends` is wrong. Compiling these two lines shows it:

   ```java
   interface I1 {}  class C1 {}
   class Bad1 extends I1 {}       // error: no interface expected here
   interface Bad2 extends C1 {}   // error: interface expected here
   ```

   **Why the other options are wrong:**

   - **(a)** A class cannot `extends` an interface; it must `implements` it.
   - **(b)** An interface can never extend a class.
   - **(d)** Not all combinations work; the two mixed combinations above fail to compile.

   **Remember for the exam:**

   | X | Y | Keyword |
   |---|---|---|
   | class | class | `extends` (only one class) |
   | interface | interface | `extends` (can list many) |
   | class | interface | `implements` (can list many) |
   | interface | class | not allowed |

   - A Java class can extend only **one** class but implement **many** interfaces.
   - An interface can extend many interfaces: `interface C extends A, B { }`.

   </details>

11. **Which of the following statements is/are true about inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*
   - (1) Private methods are final.
   - (2) Protected methods are final.
   - (3) Private methods cannot be overridden.
   - (4) Protected members of a class are accessible by inherited classes of another package.

   (a) 1, 3, 4  
   (b) 1, 3  
   (c) 2, 3, 4  
   (d) 2, 4

   answer: a — 1, 3, 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1, 3, 4.** Private methods act as final and cannot be overridden, and protected members are reachable from subclasses in other packages; only statement 2 is false.

   Check each statement:

   - **(1) Private methods are final: true.** The Java Language Specification (section 8.4.3.3) says a private method behaves as if it is `final`, because a subclass can never see it, so it can never override it.
   - **(2) Protected methods are final: false.** A protected method is visible to subclasses, so a subclass can override it freely.
   - **(3) Private methods cannot be overridden: true.** If a subclass writes a method with the same name, it is a brand-new method, not an override.
   - **(4) Protected members are accessible by subclasses in another package: true.** That is exactly what `protected` adds over default (package) access.

   A small test with class `A` in package `p1` and subclass `B` in package `p2` confirms it:

   ```java
   // p1/A.java
   protected int x = 5;
   protected void show() { ... }
   private void secret() { System.out.println("A.secret"); }

   // p2/B.java  (class B extends A)
   @Override protected void show() { System.out.println("B.show sees protected x=" + x); }
   private void secret() { System.out.println("B.secret"); }   // new method, not override
   ```

   Output: `B.show sees protected x=5`. `B` reads the protected `x` from another package and overrides the protected `show()`, while `A`'s own code still calls `A.secret`.

   **Why the other options are wrong:** options (c) and (d) contain statement 2, which is false, and option (b) leaves out the true statement 4.

   **Remember for the exam:**

   | Modifier | Same class | Same package | Subclass (other package) | Everywhere |
   |---|---|---|---|---|
   | `private` | Yes | No | No | No |
   | default | Yes | Yes | No | No |
   | `protected` | Yes | Yes | Yes | No |
   | `public` | Yes | Yes | Yes | Yes |

   - `final`, `static` and `private` methods cannot be overridden.
   - An overriding method cannot make access weaker (protected → private is an error).

   </details>

12. **Which is not a feature of JAVA OOP?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 304], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   (a) Multiple inheritance  
   (b) Multi-Level inheritance  
   (c) Compile time Polymorphism  
   (d) Runtime Polymorphism

   answer: a — Multiple inheritance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Multiple inheritance.** A Java class can extend only one class, so multiple inheritance of classes is not supported.

   *Multiple inheritance* means one child class has two or more parent classes. Java does not allow `class C extends A, B`. The main reason is the *diamond problem*: if both `A` and `B` have a method with the same name, the compiler cannot decide which one `C` should get. To keep the language simple and safe, Java allows only one parent class. You get a similar effect by implementing many interfaces, because an interface describes behaviour without carrying object state.

   **Why the other options are wrong (they are all supported):**

   - **(b) Multilevel inheritance:** a chain like `A → B → C` is allowed.
   - **(c) Compile-time polymorphism:** done with *method overloading* (same name, different parameters), decided by the compiler.
   - **(d) Runtime polymorphism:** done with *method overriding*, decided by the JVM while the program runs (dynamic method dispatch).

   **Remember for the exam:**

   | Inheritance type | Java with classes? | How Java does it |
   |---|---|---|
   | Single | Yes | `class B extends A` |
   | Multilevel | Yes | `A → B → C` |
   | Hierarchical | Yes | `A → B`, `A → C` |
   | Multiple | No | only through interfaces |
   | Hybrid | No (with classes) | only through interfaces |

   - C++ and Python support multiple inheritance of classes; Java and C# do not.
   - Since Java 8, interfaces can have `default` methods; if two interfaces give the same default method, the class must override it.

   </details>

13. **What is default level of inheritance has to be specified in C++?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Public  
   (b) Private  
   (c) Protected  
   (d) Compile time error

   answer: b — Private  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Private.** In C++, if you derive from a `class` without writing an access specifier, the inheritance is private by default.

   The *mode of inheritance* (public, protected or private) decides how the base class's members appear inside the derived class. When you leave it out, C++ uses a default that depends on the keyword used for the **derived** type:

   - `class D : Base { };` → private inheritance.
   - `struct D : Base { };` → public inheritance.

   With private inheritance, the base's public and protected members become **private** members of the derived class, so outside code cannot call them through a derived object. A quick test shows this:

   ```cpp
   class Base { public: void hello() { } };
   class D : Base { };      // no specifier -> private
   int main() { D d; d.hello(); }
   // error: 'hello' is a private member of 'Base'
   ```

   **Why the other options are wrong:**

   - **(a) Public** is the default only for `struct`, not for `class`.
   - **(c) Protected** is never the default; you must write it.
   - **(d) Compile time error:** leaving out the specifier is legal C++; the compiler just uses private.

   **Remember for the exam:**

   | Base member | public inheritance | protected inheritance | private inheritance |
   |---|---|---|---|
   | public | public | protected | private |
   | protected | protected | protected | private |
   | private | not accessible | not accessible | not accessible |

   - Default member access: `class` → private, `struct` → public.
   - Public inheritance models an "is-a" relationship and is the one used most often.

   </details>

14. **A derived class inherits attributes from a __** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) Super Class  
   (b) Sub Class  
   (c) Inner Class  
   (d) Upper Class

   answer: a — Super Class  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Super Class.** A derived class inherits its attributes from its superclass, which is another name for the base or parent class.

   A *derived class* (also called a *subclass* or *child class*) is made from an existing class. The class it is made from is called the *base class*, *superclass* or *parent class*. The derived class receives the attributes (data) and methods of the superclass and can add new ones of its own. For example, in Java `class Car extends Vehicle`, `Vehicle` is the superclass and `Car` is the derived class.

   **Why the other options are wrong:**

   - **Sub Class** is the derived class itself, the one that receives the attributes.
   - **Inner Class** is a class written inside another class; it is about nesting, not inheritance.
   - **Upper Class** is not a standard OOP term.

   **Remember for the exam:**

   | Gives the members | Receives the members |
   |---|---|
   | Base class | Derived class |
   | Superclass | Subclass |
   | Parent class | Child class |

   - Java uses `extends` to inherit and `super` to call the parent's constructor or methods.
   - In C++ the syntax is `class Derived : public Base { };`.

   </details>

15. **A derived class inherits attributes from a-** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) Super Class  
   B) Sub Class  
   C) Inner Class  
   D) Upper Class

   answer: A — Super Class  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Super Class.** The derived (child) class gets its attributes from the superclass, also called the base or parent class.

   A *derived class* (also called a *subclass* or *child class*) is made from an existing class. The class it is made from is called the *base class*, *superclass* or *parent class*. The derived class receives the attributes (data) and methods of the superclass and can add new ones of its own. For example, in Java `class Car extends Vehicle`, `Vehicle` is the superclass and `Car` is the derived class.

   **Why the other options are wrong:**

   - **Sub Class** is the derived class itself, the one that receives the attributes.
   - **Inner Class** is a class written inside another class; it is about nesting, not inheritance.
   - **Upper Class** is not a standard OOP term.

   **Remember for the exam:**

   | Gives the members | Receives the members |
   |---|---|
   | Base class | Derived class |
   | Superclass | Subclass |
   | Parent class | Child class |

   - Java uses `extends` to inherit and `super` to call the parent's constructor or methods.
   - In C++ the syntax is `class Derived : public Base { };`.

   </details>

16. **How to access the overridden method of base class from the derived class?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) Using arrow operator  
   B) Using dot operator  
   C) Using scope resolution operator  
   D) Can't be accessed once overridden

   answer: C — Using scope resolution operator  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Using scope resolution operator.** Writing `Base::method()` tells C++ to call the base class version, even when the derived class has overridden it.

   *Overriding* means a derived class gives its own body to a function that already exists in the base class. After that, a normal call on a derived object runs the derived version. The base version is still there, though. The *scope resolution operator* `::` lets you name the exact class whose version you want, so `Base::show()` skips the override and runs the base code. This works from inside the derived class and also on an object.

   ```cpp
   class Base { public: virtual void show() { cout << "Base::show\n"; } };
   class E : public Base {
   public:
       void show() override {
           cout << "E::show\n";
           Base::show();          // call the overridden base version
       }
   };
   int main() { E e; e.show(); e.Base::show(); }
   ```

   Output:

   ```
   E::show
   Base::show
   Base::show
   ```

   **Why the other options are wrong:**

   - **A) Arrow operator** `->` only accesses a member through a pointer; it still calls the overriding version.
   - **B) Dot operator** `.` accesses a member through an object; on its own it also calls the overriding version.
   - **D) Can't be accessed:** wrong; `Base::` reaches it, even for virtual functions.

   **Remember for the exam:**

   - Uses of `::`: define a member function outside the class (`void A::f() { }`), reach a global variable hidden by a local one (`::x`), access static members (`A::count`), call an overridden base function (`Base::f()`).
   - In Java the same job is done with `super.method()`.
   - `::` cannot be overloaded in C++.

   </details>

17. **Which keyword must be used to inherit a class in Java?** *[ICB Assistant Programmer 2017 nipu bhai mcq 304], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) extends  
   (b) super  
   (c) This  
   (d) extent

   answer: a — extends  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) extends.** In Java a class inherits another class with the keyword `extends`, for example `class Dog extends Animal { }`.

   When a class *extends* another class, it receives the parent's fields and methods and can add or override its own. Java allows only one class after `extends`, because a Java class can have only one direct parent class.

   ```java
   class Animal { void eat() { System.out.println("eating"); } }
   class Dog extends Animal { void bark() { System.out.println("barking"); } }
   ```

   **Why the other options are wrong:**

   - **(b) super** refers to the parent class from inside the child, e.g. `super()` or `super.eat()`. It does not create inheritance.
   - **(c) this** refers to the current object.
   - **(d) extent** is not a Java keyword at all.

   **Remember for the exam:**

   | Keyword | Use |
   |---|---|
   | `extends` | class → class, interface → interface |
   | `implements` | class → interface |
   | `super` | call parent constructor or parent method |
   | `this` | refer to the current object |
   | `final` | a final class cannot be extended |

   - C++ uses a colon instead of a keyword: `class Dog : public Animal { };`.
   - C# also uses a colon; Python puts the parent in brackets: `class Dog(Animal):`.

   </details>

18. **A class that is inherited in java is called a** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 316]*  
   (a) Subclass  
   (b) Superclass  
   (c) Static class  
   (d) Implement class

   answer: b — Superclass  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Superclass.** The class that is inherited from (the parent) is called the superclass; the class that inherits is the subclass.

   In `class Dog extends Animal`, the class `Animal` is the one being inherited, so `Animal` is the **superclass** (also called the base or parent class). `Dog` does the inheriting, so `Dog` is the **subclass** (derived or child class). Every Java class that does not write `extends` silently has `java.lang.Object` as its superclass.

   **Why the other options are wrong:**

   - **(a) Subclass** is the class that *does* the inheriting, not the one that is inherited.
   - **(c) Static class** is a nested class marked `static`; it has nothing to do with being a parent.
   - **(d) Implement class** is not a standard term; a class that `implements` an interface is just called an implementing class.

   **Remember for the exam:**

   - Superclass = base class = parent class; subclass = derived class = child class.
   - `java.lang.Object` is the root superclass of every Java class.
   - A `final` class (for example `String`) can never be a superclass.
   - The `super` keyword lets a subclass call its superclass's constructor or methods.

   </details>

## Encapsulation & Access Modifiers (12)

1. **Wrapping data and its related functionality into a single entity is known as** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   (a) Abstraction  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Modularity

   answer: b — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Encapsulation.** Encapsulation wraps data (variables) and the functions that work on that data into one unit, the class.

   Think of a medicine capsule: the powder is kept inside one shell. In the same way, a class keeps its data and its methods together in one place. Usually the data is made `private`, and outside code can reach it only through public methods (getters and setters). This keeps the data safe and lets the class check every change.

   ![Encapsulation: methods and data wrapped together inside one class, like a capsule](images/oop-encapsulation-class-data-methods.webp)
   *Figure: Encapsulation wraps methods and data into one unit, the class. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **(a) Abstraction** shows only the essential features and hides how they work; it is about hiding complexity, not wrapping things together.
   - **(c) Polymorphism** lets one name take many forms (overloading, overriding).
   - **(d) Modularity** splits a program into separate modules; it is not about binding data with its methods.

   **Remember for the exam:**

   | Pillar | One-line meaning |
   |---|---|
   | Encapsulation | Wrap data + methods in one unit (class) and hide the data |
   | Abstraction | Show only essential features, hide how they work |
   | Inheritance | A new class gets the properties of an existing class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - Encapsulation is achieved with `private` data plus public getter/setter methods.
   - Data hiding is a part of encapsulation; encapsulation also helps to achieve abstraction.

   </details>

2. **Which one corresponds to binding data and code together?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Encapsulation  
   (d) Inheritance

   answer: c — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Encapsulation.** Binding data and the code (methods) that use it into a single unit is called encapsulation.

   In a class, the variables hold the object's data and the methods are the code that reads or changes that data. Encapsulation keeps the two together and protects the data from outside interference, usually by making the data `private` and allowing access only through public methods.

   ```java
   class Account {
       private double balance;                       // data
       public void deposit(double x) {               // code bound to that data
           if (x > 0) balance += x;
       }
       public double getBalance() { return balance; }
   }
   ```

   **Why the other options are wrong:**

   - **(a) Polymorphism** means one interface, many forms.
   - **(b) Abstraction** means hiding unneeded details and showing only what matters.
   - **(d) Inheritance** means one class acquiring the properties of another class.

   **Remember for the exam:**

   | Pillar | One-line meaning |
   |---|---|
   | Encapsulation | Wrap data + methods in one unit (class) and hide the data |
   | Abstraction | Show only essential features, hide how they work |
   | Inheritance | A new class gets the properties of an existing class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - Keyword hints in questions: "binding / wrapping / bundling data and code" → encapsulation; "hiding complexity, showing essentials" → abstraction; "reusability" → inheritance; "many forms" → polymorphism.

   </details>

3. **Which of the following does NOT achieve encapsulation?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) Using private access specifier  
   (b) Using classes in object-oriented programming  
   (c) Using getter and setter methods  
   (d) Using global variables

   answer: d — Using global variables  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Using global variables.** A global variable can be read and changed from anywhere in the program, so it removes the data hiding that encapsulation needs.

   *Encapsulation* means putting data and the methods that work on it inside one class, and hiding the data so that outside code can change it only through those methods. This hiding is often called *data hiding*.

   A *global variable* is declared outside every class and function. Any part of the program can read it or change it directly. Nothing checks the new value, and no class "owns" it. That is the exact opposite of encapsulation, so a global variable breaks the principle.

   ```cpp
   int balance = 0;              // global: anyone can write balance = -500;

   class Account {
   private:
       int balance = 0;          // hidden inside the class
   public:
       void deposit(int x) { if (x > 0) balance += x; }   // controlled access
   };
   ```

   **Why the other options do achieve encapsulation:**

   - **(a) Private access specifier** hides data inside the class; this is the main tool of encapsulation.
   - **(b) Classes** are the unit that bundles data and methods together.
   - **(c) Getter and setter methods** give controlled access to private data and can validate new values.

   **Remember for the exam:**

   - Encapsulation is achieved with `private` data members plus public *getter* and *setter* methods.
   - Things that support encapsulation: classes, `private`/`protected` access specifiers, getters/setters, local variables.
   - Things that break it: global variables, public data members.
   - Encapsulation helps to achieve *abstraction* (showing what an object does, hiding how).
   - A class that hides all its data this way is called a *fully encapsulated* class.

   </details>

4. **Which variable violates the principle of encapsulation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Global variable

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Global variable.** A global variable is open to the whole program, so it breaks the data hiding that encapsulation promises.

   *Encapsulation* means putting data and the methods that work on it inside one class, and hiding the data so that outside code can change it only through those methods. This hiding is often called *data hiding*.

   A *global variable* is declared outside every class and function. Any part of the program can read it or change it directly. Nothing checks the new value, and no class "owns" it. That is the exact opposite of encapsulation, so a global variable breaks the principle.

   ```cpp
   int balance = 0;              // global: anyone can write balance = -500;

   class Account {
   private:
       int balance = 0;          // hidden inside the class
   public:
       void deposit(int x) { if (x > 0) balance += x; }   // controlled access
   };
   ```

   **Remember for the exam:**

   - Encapsulation is achieved with `private` data members plus public *getter* and *setter* methods.
   - Things that support encapsulation: classes, `private`/`protected` access specifiers, getters/setters, local variables.
   - Things that break it: global variables, public data members.
   - Encapsulation helps to achieve *abstraction* (showing what an object does, hiding how).
   - A class that hides all its data this way is called a *fully encapsulated* class.

   </details>

5. **Which variable violates the principle of encapsulation?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Global variable.** Any function can read or overwrite a global variable, so it violates the principle of encapsulation.

   *Encapsulation* means putting data and the methods that work on it inside one class, and hiding the data so that outside code can change it only through those methods. This hiding is often called *data hiding*.

   A *global variable* is declared outside every class and function. Any part of the program can read it or change it directly. Nothing checks the new value, and no class "owns" it. That is the exact opposite of encapsulation, so a global variable breaks the principle.

   ```cpp
   int balance = 0;              // global: anyone can write balance = -500;

   class Account {
   private:
       int balance = 0;          // hidden inside the class
   public:
       void deposit(int x) { if (x > 0) balance += x; }   // controlled access
   };
   ```

   **Remember for the exam:**

   - Encapsulation is achieved with `private` data members plus public *getter* and *setter* methods.
   - Things that support encapsulation: classes, `private`/`protected` access specifiers, getters/setters, local variables.
   - Things that break it: global variables, public data members.
   - Encapsulation helps to achieve *abstraction* (showing what an object does, hiding how).
   - A class that hides all its data this way is called a *fully encapsulated* class.

   </details>

6. **Which of the following is a technique for hiding the internal implementation details of an object?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Encapsulation  
   b) Polymorphism  
   c) Inheritance  
   d) All of the above

   answer: a — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Encapsulation.** Encapsulation keeps an object's data and inner workings inside the class and exposes only a small, controlled public interface, so the internal details stay hidden.

   When a class is encapsulated, outside code talks to the object only through its public methods. How the data is stored and how the methods do their work is hidden. Because of this, the class's internal code can be changed later without breaking the code that uses it. (Abstraction is the closely related idea of showing only the essentials; it is not among the options, and encapsulation is the technique that implements this hiding.)

   **Why the other options are wrong:**

   - **b) Polymorphism** lets one method name behave differently for different objects; it does not hide implementation.
   - **c) Inheritance** lets a class reuse another class's members; it shares details rather than hiding them.
   - **d) All of the above** is wrong because polymorphism and inheritance are not hiding techniques.

   **Remember for the exam:**

   | Concept | Hides what? | Tool |
   |---|---|---|
   | Encapsulation / data hiding | the data and internal code | `private` members, getters/setters |
   | Abstraction | the complexity (how it works) | abstract classes, interfaces |

   - Encapsulation = "how to hide" (implementation level); abstraction = "what to show" (design level).
   - Advantages of encapsulation: data security, easy maintenance, flexibility to change internals.

   </details>

7. **What is the characteristic of OOP programming that allows binding data and methods to work as a unit?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. Inheritance  
   b. Encapsulation  
   c. Polymorphism  
   d. Projection

   answer: b — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Encapsulation.** The OOP feature that binds data and the methods that work on it into one unit is encapsulation.

   A class is the unit. Its fields store the data, and its methods act on that data. By keeping both together and making the fields `private`, the class controls every read and write, so the object always stays in a valid state.

   **Why the other options are wrong:**

   - **a. Inheritance** lets a class get members from a parent class; it is about reuse.
   - **c. Polymorphism** lets one name have many forms (overloading, overriding).
   - **d. Projection** is not an OOP feature; it is a relational-database operation that picks columns from a table.

   **Remember for the exam:**

   | Pillar | One-line meaning |
   |---|---|
   | Encapsulation | Wrap data + methods in one unit (class) and hide the data |
   | Abstraction | Show only essential features, hide how they work |
   | Inheritance | A new class gets the properties of an existing class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - A class with all fields `private` and public getters/setters is called fully encapsulated (a Java Bean is a typical example).

   </details>

8. **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Abstraction (data hiding).** By hiding an object's data and inner code, encapsulation lets users work with the object only through its methods, which gives abstraction.

   *Encapsulation* bundles data and methods into a class and hides the data behind public methods. *Abstraction* means the user sees only **what** an object does, not **how** it does it. These two ideas work together: because encapsulation hides the inner data and code, the user of the class sees only its public methods. In other words, encapsulation is the tool that makes abstraction (and data hiding) possible.

   Example: you call `account.deposit(500)`. You do not know how the balance is stored or checked; you only see the action. Encapsulation hid the details, so you get an abstract view of the account.

   **Remember for the exam:**

   | Pillar | One-line meaning |
   |---|---|
   | Encapsulation | Wrap data + methods in one unit (class) and hide the data |
   | Abstraction | Show only essential features, hide how they work |
   | Inheritance | A new class gets the properties of an existing class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - Common MCQ: "Which feature can be implemented using encapsulation?" → **Abstraction**.
   - Encapsulation is about *hiding data*; abstraction is about *hiding complexity*.
   - Encapsulation is achieved with access specifiers (`private`, `protected`, `public`).

   </details>

9. **Encapsulation object oriented programming এর বৈশিষ্ট্য রক্ষা করে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123], [BPSC Assistant Programmer 2019 nipu bhai mcq 295]*  
   (a) Inheritance  
   (b) Abstraction  
   (c) Polymorphism  
   (d) Overloading

   answer: b — Abstraction  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Abstraction.** Encapsulation hides an object's data and internal code, and this hiding is what gives (and protects) abstraction in OOP.

   *Encapsulation* bundles data and methods into a class and hides the data behind public methods. *Abstraction* means the user sees only **what** an object does, not **how** it does it. These two ideas work together: because encapsulation hides the inner data and code, the user of the class sees only its public methods. In other words, encapsulation is the tool that makes abstraction (and data hiding) possible.

   Example: you call `account.deposit(500)`. You do not know how the balance is stored or checked; you only see the action. Encapsulation hid the details, so you get an abstract view of the account.

   **Why the other options are wrong:**

   - **(a) Inheritance** comes from deriving one class from another, not from hiding data.
   - **(c) Polymorphism** comes from overloading and overriding.
   - **(d) Overloading** is one form of compile-time polymorphism; it does not depend on encapsulation.

   **Remember for the exam:**

   | Pillar | One-line meaning |
   |---|---|
   | Encapsulation | Wrap data + methods in one unit (class) and hide the data |
   | Abstraction | Show only essential features, hide how they work |
   | Inheritance | A new class gets the properties of an existing class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - Standard MCQ: "Which feature can be implemented using encapsulation?" → Abstraction.
   - Encapsulation hides *data*; abstraction hides *complexity*.

   </details>

10. **In C++, the idea to hiding the details of how something is implemented is known as** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 311], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 314]*  
   A) inheritance  
   B) encapsulation  
   C) recursion  
   D) polymorphism

   answer: B — encapsulation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) encapsulation.** Hiding how a class is implemented and exposing only a public interface is encapsulation.

   In C++, a class can keep its data members and helper functions `private` and offer only a few `public` member functions. Code that uses the class calls those public functions but never sees how they are written or how the data is stored. Hiding the implementation behind a public interface in this way is encapsulation. (The textbook name for the idea itself is often *abstraction*, but abstraction is not offered as an option; encapsulation is the mechanism that does the hiding.)

   ```cpp
   class Stack {
   private:
       int data[100]; int top = -1;           // hidden implementation
   public:
       void push(int x) { data[++top] = x; }  // visible interface
       int  pop()       { return data[top--]; }
   };
   ```

   **Why the other options are wrong:**

   - **A) inheritance** reuses members of a parent class; it does not hide them.
   - **C) recursion** is a function calling itself.
   - **D) polymorphism** lets one name have many forms.

   **Remember for the exam:**

   | Pillar | One-line meaning |
   |---|---|
   | Encapsulation | Wrap data + methods in one unit (class) and hide the data |
   | Abstraction | Show only essential features, hide how they work |
   | Inheritance | A new class gets the properties of an existing class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - In a C++ `class`, members are `private` by default; in a `struct`, they are `public` by default.
   - Recursion is a function calling itself; it is a programming technique, not an OOP pillar.

   </details>

11. **In C++, the idea to hiding the details of how something is implemented is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) inheritance  
   B) polymorphism  
   C) recursion  
   D) encapsulation

   answer: D — encapsulation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) encapsulation.** The idea of hiding how something is implemented, and showing only a public interface, is encapsulation.

   In C++, a class can keep its data members and helper functions `private` and offer only a few `public` member functions. Code that uses the class calls those public functions but never sees how they are written or how the data is stored. Hiding the implementation behind a public interface in this way is encapsulation. (The textbook name for the idea itself is often *abstraction*, but abstraction is not offered as an option; encapsulation is the mechanism that does the hiding.)

   ```cpp
   class Stack {
   private:
       int data[100]; int top = -1;           // hidden implementation
   public:
       void push(int x) { data[++top] = x; }  // visible interface
       int  pop()       { return data[top--]; }
   };
   ```

   **Why the other options are wrong:**

   - **A) inheritance** reuses members of a parent class.
   - **B) polymorphism** lets one name have many forms.
   - **C) recursion** is a function calling itself.

   **Remember for the exam:**

   | Pillar | One-line meaning |
   |---|---|
   | Encapsulation | Wrap data + methods in one unit (class) and hide the data |
   | Abstraction | Show only essential features, hide how they work |
   | Inheritance | A new class gets the properties of an existing class |
   | Polymorphism | One name, many forms (overloading, overriding) |

   - In a C++ `class`, members are `private` by default; in a `struct`, they are `public` by default.
   - Recursion is a function calling itself; it is a programming technique, not an OOP pillar.

   </details>

12. **In OOP, -------is used to restrict access to certain details of an object** *[49th Special BCS nipu bhai mcq 306], [49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) inheritance  
   (b) Polymorphism  
   (c) abstraction  
   (d) Encapsulation

   answer: d — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Encapsulation.** Encapsulation restricts direct access to an object's data by using access modifiers such as `private`, so outside code can reach it only through the class's methods.

   Encapsulation puts data and methods into a class and then **limits who can touch the data**. The tools are access modifiers: `private` (only this class), `protected` (this class and subclasses), `public` (everyone). Getter and setter methods then give controlled access. "Restricting access to certain details of an object" is therefore the definition of encapsulation (data hiding).

   Abstraction (option c) is the nearest rival: it also hides details, but it is about showing only the essential features at the design level (abstract classes, interfaces), not about access control. Most references, including GeeksforGeeks, link "restrict access" to encapsulation.

   **Why the other options are wrong:**

   - **(a) Inheritance** lets a class get properties from another class.
   - **(b) Polymorphism** lets one name take many forms.
   - **(c) Abstraction** hides complexity and shows only essentials; it is achieved with abstract classes and interfaces rather than by restricting access.

   **Remember for the exam:**

   | Access modifier | Who can access |
   |---|---|
   | `private` | only the same class |
   | `protected` | same class + subclasses (Java: + same package) |
   | `public` | everyone |
   | default (Java only) | same package |

   - Encapsulation = data hiding + bundling; abstraction = hiding complexity.

   </details>

## Constructors & Destructors (10)

1. **Which of the following is true regarding a constructor in Object Oriented Programming?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL (Software) 2023 nipu bhai mcq 297], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) May consist of a return type  
   b) Does not consist of any return type  
   c) has some return type  
   d) None of the above

   answer: b — Does not consist of any return type  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Does not consist of any return type.** A constructor has no return type at all, not even `void`.

   A *constructor* is a special block of code that runs automatically when an object is created with `new` (Java) or when an object is defined (C++). Its only job is to set up the new object, so it never returns a value. That is why its declaration has just the class name and parameters. If you write a return type, for example `void Test() { }`, it is no longer a constructor; Java treats it as an ordinary method that happens to share the class name.

   **Why the other options are wrong:**

   - **a) May consist of a return type:** adding one turns it into a normal method.
   - **c) has some return type:** it has none, not even `void`.
   - **d) None of the above:** option b is correct.

   **Remember for the exam:**

   - Constructor name = class name.
   - No return type; a bare `return;` with no value is allowed inside it.
   - Called automatically, once per object.
   - Can be overloaded (many constructors with different parameters).
   - Java: cannot be `abstract`, `static`, `final` or `synchronized`; is not inherited.
   - C++: cannot be `virtual`, but a destructor can (and should be, in a base class).
   - If you write no constructor, the compiler adds a no-argument *default constructor*.

   </details>

2. **A constructor is a special type of-** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Class  
   (b) Field  
   (c) Method  
   (d) Property

   answer: c — Method  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Method.** A constructor is described as a special kind of method (in C++, a special member function) that has the class's name and runs automatically when an object is created.

   A constructor looks like a method: it has a name, a parameter list and a body. But it is special in three ways: its name must be the same as the class name, it has no return type, and you do not call it yourself; it runs automatically when the object is made. Its job is to give the new object its starting values.

   (Strictly, the Java Language Specification treats constructors as separate from methods and says they are not inherited, but textbooks and exam keys describe a constructor as "a special type of method".)

   **Why the other options are wrong:**

   - **(a) Class:** a constructor is written *inside* a class; it is not a class.
   - **(b) Field:** a field is a variable that stores data, not code.
   - **(d) Property:** a property (in C#, for example) is a getter/setter pair for data, not an initializer.

   **Remember for the exam:**

   | | Constructor | Method |
   |---|---|---|
   | Name | same as class | any name |
   | Return type | none | must have one (or `void`) |
   | Called | automatically on object creation | explicitly |
   | Inherited (Java) | no | yes |
   | Default supplied by compiler | yes, if none written | no |

   </details>

3. **Public class Test{} what is the prototype of the default constructor?** *[BREB 2019 nipu bhai mcq 297]*  
   (a) Test()  
   (b) Test(Void)  
   (c) public Test()  
   (d) Public Test(Void)

   answer: c — public Test()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) public Test().** When a class has no constructor, Java adds a no-argument default constructor that has the same access modifier as the class, so for `public class Test{}` it is `public Test()`.

   The Java Language Specification (section 8.8.9) says the default constructor gets the same access modifier as its class. If the class has no access modifier, the constructor gets package (default) access. It takes no parameters and its body just calls the parent's no-argument constructor with `super()`.

   Compiling the class and looking at it with `javap` shows exactly this:

   ```java
   public class Test{}
   ```

   ```
   $ javap Test
   public class Test {
     public Test();
   }
   ```

   **Why the other options are wrong:**

   - **(a) Test():** this would be package-private, which happens only when the class itself has no access modifier.
   - **(b) Test(Void):** Java constructors do not use `void`/`Void` for "no parameters"; that is a C-style habit.
   - **(d) Public Test(Void):** `Public` with a capital P is not a keyword, and the `Void` parameter is wrong.

   **Remember for the exam:**

   | Class declared as | Default constructor |
   |---|---|
   | `public class A {}` | `public A() { super(); }` |
   | `class A {}` | `A() { super(); }` (package access) |

   - The default constructor is added **only** when you write no constructor at all.
   - Once you write any constructor (even one with parameters), the compiler stops adding the default one.
   - Default values it leaves in fields: `0` for numbers, `false` for boolean, `null` for objects.

   </details>

4. **Which of the following is the destructor of class Vehicle?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 297], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 313], [nipu bhai mcq clouditorg exam]*  
   (a) \*Vehicle0  
   (b) \~Vehicle()  
   (c) \~Vehicle(int value)  
   (d) \*Vehicle(int value)

   answer: b — \~Vehicle()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ~Vehicle().** In C++, a destructor has the same name as the class with a tilde (`~`) in front, and it takes no parameters.

   A *destructor* is a special member function that runs automatically when an object is destroyed — for example when it goes out of scope or when you call `delete` on it. Its job is cleanup: freeing memory, closing files and so on. Because the compiler calls it for you, there is no way to pass it any argument, so its parameter list is always empty. It also has no return type, not even `void`.

   ```cpp
   class Vehicle {
   public:
       Vehicle()  { }   // constructor
       ~Vehicle() { }   // destructor: ~ + class name, no parameters
   };
   ```

   Why the other options are wrong:
   - **(a) \*Vehicle0** — `*` is the pointer symbol, not the destructor symbol.
   - **(c) ~Vehicle(int value)** — a destructor cannot take parameters; the compiler reports "destructor cannot have any parameters".
   - **(d) \*Vehicle(int value)** — wrong symbol and it has a parameter.

   ![Diagram of a three-level inheritance chain C to B to A, showing constructors called as C(), B(), A() and destructors called in reverse as ~A(), ~B(), ~C()](images/oop-constructor-destructor-call-order.png)
   *Figure: Constructors run from base to derived; destructors run in the reverse order. Source: GeeksforGeeks.*

   **Remember for the exam:**
   - Only **one** destructor per class; it **cannot be overloaded** (no parameters means no different signatures).
   - No return type, no arguments, cannot be `static`.
   - A destructor **can be `virtual`** (needed when deleting a derived object through a base pointer); a constructor cannot.
   - Destructors are called in the **reverse order** of constructors.
   - Constructors can be overloaded; destructors cannot.
   - Java has no destructor; garbage collection frees memory.

   </details>

5. **Object being passed to a copy constructor------** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) Must be passed by reference  
   (b) Must be passed by value  
   (c) Must be passed with integer type  
   (d) Must not be mentioned in parameter list

   answer: a — Must be passed by reference  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Must be passed by reference.** If the object were passed by value, the copy constructor would have to call itself to make that copy, which never ends.

   A *copy constructor* builds a new object as a copy of an existing object of the same class. Its standard form is `ClassName(const ClassName &obj)`.

   Suppose the parameter were taken **by value**. To pass an object by value, C++ must first make a copy of it — and making a copy means calling the copy constructor. That call again needs a copy of its argument, which calls the copy constructor again, and so on forever. This endless chain is *infinite recursion*. A **reference** (`&`) is just another name for the original object, so no copy is made and the chain never starts. The compiler enforces this: writing `A(A a)` gives the error "copy constructor must pass its first argument by reference". The `const` is added so the constructor cannot change the source object by mistake.

   ![Copy constructor syntax ClassName(const ClassName &old_obj), labelling the class name, the const reference parameter and the source object](images/oop-copy-constructor-syntax-const-reference.png)
   *Figure: Copy constructor syntax with a const reference parameter. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b) Must be passed by value** — this is exactly what causes the infinite recursion; compilers reject it.
   - **(c) Must be passed with integer type** — the parameter is an object of the same class, not an `int`.
   - **(d) Must not be mentioned in parameter list** — the source object must be in the parameter list; otherwise there is nothing to copy from.

   **Remember for the exam:**
   - Syntax: `ClassName(const ClassName &obj);`
   - The copy constructor is called when: an object is initialised from another (`A b = a;`), an object is passed **by value** to a function, an object is **returned by value**, or the compiler makes a temporary copy.
   - The compiler-made (default) copy constructor does a **shallow copy** (member-by-member; pointers share the same memory). Write your own for a **deep copy**.
   - Copy constructor vs assignment operator: the copy constructor makes a **new** object; `operator=` copies into an object that **already exists**.

   </details>

6. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 295], [Combined Bank Senior Officer (IT/ICT) 2019 nipu bhai mcq 298], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) Yes, if return types are different, signature becomes different  
   (b) Yes, because return types can differentiate two functions  
   (c) No, return type can't differentiate two functions  
   (d) No, constructors doesn't have any return type

   answer: d — No, constructors doesn't have any return type  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) No, constructors don't have any return type.** Constructors are overloaded only by changing their parameter lists, because a constructor has no return type to change.

   A *constructor* is a special member function that runs automatically when an object is created. It has the same name as the class and **no return type at all — not even `void`**.

   *Constructor overloading* means writing several constructors in one class. The compiler tells them apart only by their **parameter lists** — the number, types or order of parameters:

   ```cpp
   class Box {
   public:
       Box() { }                 // default constructor
       Box(int s) { }            // one int parameter
       Box(int l, int w) { }     // two int parameters
   };
   ```

   Since a constructor has no return type, there is nothing to vary there, so the idea of "different return types" does not even apply.

   Why the other options are wrong:
   - **(a) and (b)** — wrong twice: constructors have no return type, and even for normal functions a different return type alone does **not** make a different signature in C++.
   - **(c) No, return type can't differentiate two functions** — the statement is true for ordinary functions, but it is not the reason here. The basic reason is that constructors have no return type at all, which is what (d) says.

   **Remember for the exam:**
   - Constructor: same name as the class, no return type, called automatically on object creation.
   - Overloaded functions/constructors must differ in **parameters**, never in return type alone.
   - A constructor **cannot be virtual** or `static`; a destructor **can be virtual**.
   - Types of constructors in C++: default, parameterized, copy, move (C++11).
   - If you write no constructor, the compiler provides a default one.

   </details>

7. **Which part of a class is invoked when an object is initialized in java?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 316]*  
   A) constructor  
   B) fields  
   C) methods  
   D) class

   answer: A — constructor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) constructor.** In Java, the constructor is the part of a class that runs automatically when a new object is created and initialised.

   When you write `Student s = new Student("Rahim");`, the `new` keyword first reserves memory for the object, and then the **constructor** runs to give the object's fields their starting values. A constructor has the same name as the class and no return type, not even `void`.

   ```java
   class Student {
       String name;
       Student(String n) {   // constructor
           name = n;
       }
   }
   ```

   Why the other options are wrong:
   - **B) fields** — fields are the variables that store the object's data; they are what gets initialised, they are not "invoked".
   - **C) methods** — ordinary methods run only when you call them by name, e.g. `s.print()`.
   - **D) class** — the class is the blueprint; it is not a piece of code that runs.

   **Remember for the exam:**
   - If you write no constructor, Java adds a **default (no-argument) constructor**; fields get default values (`0`, `false`, `null`).
   - Constructors can be **overloaded** but are **not inherited**.
   - A constructor cannot be `abstract`, `static` or `final`.
   - `this()` calls another constructor of the same class; `super()` calls the parent's constructor and must be the first statement.
   - A `private` constructor stops outside code from creating objects (used in the Singleton pattern).

   </details>

8. **Object being passed to a copy constructor-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Must be passed by reference  
   B) Must not be mentioned in parameter list  
   C) Must be passed with integer type  
   D) Must be passed by value

   answer: A — Must be passed by reference  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Must be passed by reference.** Passing by value would make the copy constructor call itself again and again (infinite recursion).

   A *copy constructor* builds a new object as a copy of an existing object of the same class. Its standard form is `ClassName(const ClassName &obj)`.

   Suppose the parameter were taken **by value**. To pass an object by value, C++ must first make a copy of it — and making a copy means calling the copy constructor. That call again needs a copy of its argument, which calls the copy constructor again, and so on forever. This endless chain is *infinite recursion*. A **reference** (`&`) is just another name for the original object, so no copy is made and the chain never starts. The compiler enforces this: writing `A(A a)` gives the error "copy constructor must pass its first argument by reference". The `const` is added so the constructor cannot change the source object by mistake.

   Why the other options are wrong:
   - **B) Must not be mentioned in parameter list** — the object to copy from must be a parameter.
   - **C) Must be passed with integer type** — the parameter is an object of the same class.
   - **D) Must be passed by value** — this causes the endless self-calls, and the compiler rejects it.

   **Remember for the exam:**
   - Syntax: `ClassName(const ClassName &obj);`
   - The copy constructor is called when: an object is initialised from another (`A b = a;`), an object is passed **by value** to a function, an object is **returned by value**, or the compiler makes a temporary copy.
   - The compiler-made (default) copy constructor does a **shallow copy** (member-by-member; pointers share the same memory). Write your own for a **deep copy**.
   - Copy constructor vs assignment operator: the copy constructor makes a **new** object; `operator=` copies into an object that **already exists**.

   </details>

9. **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) Yes, if return types are different, signature becomes different  
   B) Yes, because return types can differentiate two functions  
   C) No, return type can't differentiate two functions  
   D) No, constructors don't have any return type

   answer: D — No, constructors don't have any return type  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) No, constructors don't have any return type.** Constructors can only be overloaded by changing their parameters, because they have no return type.

   A *constructor* is a special member function that runs automatically when an object is created. It has the same name as the class and **no return type at all — not even `void`**.

   *Constructor overloading* means writing several constructors in one class. The compiler tells them apart only by their **parameter lists** — the number, types or order of parameters:

   ```cpp
   class Box {
   public:
       Box() { }                 // default constructor
       Box(int s) { }            // one int parameter
       Box(int l, int w) { }     // two int parameters
   };
   ```

   Since a constructor has no return type, there is nothing to vary there, so the idea of "different return types" does not even apply.

   Why the other options are wrong:
   - **A) and B)** — constructors have no return type; also, in C++ return type alone never makes two functions different.
   - **C) No, return type can't differentiate two functions** — true for ordinary functions, but it misses the real point: constructors have no return type at all.

   **Remember for the exam:**
   - Constructor: same name as the class, no return type, called automatically on object creation.
   - Overloaded functions/constructors must differ in **parameters**, never in return type alone.
   - A constructor **cannot be virtual** or `static`; a destructor **can be virtual**.
   - Types of constructors in C++: default, parameterized, copy, move (C++11).
   - If you write no constructor, the compiler provides a default one.

   </details>

10. **Which operator is used to declare the destructor in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) #  
   B) ~  
   C) @  
   D) $

   answer: B — ~  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) ~.** A C++ destructor is declared with the tilde symbol `~` followed by the class name, e.g. `~Car()`.

   The tilde tells the compiler, and the reader, that this function is the *destructor* — the special member function that runs automatically when an object is destroyed, to clean up (free memory, close files). It takes no parameters and has no return type.

   ```cpp
   class Car {
   public:
       Car()  { }   // constructor
       ~Car() { }   // destructor
   };
   ```

   Why the other options are wrong:
   - **A) #** — used for preprocessor directives like `#include`.
   - **C) @** — not a C++ operator at all.
   - **D) $** — not part of standard C++ syntax.

   **Remember for the exam:**
   - One destructor per class; it cannot be overloaded and takes no arguments.
   - A destructor can be `virtual`; a constructor cannot.
   - Destructors run in the reverse order of constructors.
   - `::` is the scope resolution operator (used to define `Car::~Car()` outside the class).

   </details>

## Exception Handling (8)

1. **The statements that allows you to define a block of code to be tested for exceptions while it is being executed.** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  
   **Ans:** Try-catch

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: try-catch.** The `try` statement marks a block of code to be tested for exceptions while it runs, and the `catch` statement defines what to do if an exception happens there.

   An *exception* is an unexpected event at run time, such as dividing by zero or opening a missing file. You put the risky code inside `try`. If an exception occurs, the rest of the `try` block is skipped and control jumps to the matching `catch` block. If no exception occurs, the `catch` block is skipped.

   ```java
   try {
       int x = 10 / 0;           // throws ArithmeticException
   } catch (ArithmeticException e) {
       System.out.println("Cannot divide by zero");
   }
   ```

   ![Flowchart: execute try block; if an exception occurs, run the matching catch block; either way, continue program execution](images/oop-exception-handling-try-catch-flow.webp)
   *Figure: Simplified flow of a try-catch block. Source: GeeksforGeeks.*

   **Remember for the exam:**

   | Keyword | Job |
   |---|---|
   | `try` | wraps the code that might cause an exception |
   | `catch` | handles the exception thrown in the `try` block |
   | `finally` (Java) | always runs, exception or not — used for cleanup |
   | `throw` | throws an exception object yourself |
   | `throws` (Java) | declares in a method header which exceptions it may pass to the caller |

   - One `try` can have many `catch` blocks; the more specific exception must come first.
   - A `try` must be followed by at least one `catch` or a `finally` (Java).

   </details>

2. **The ________ block used to execute a given set of the statement whether the exception is thrown or not.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) try  
   b) tryif  
   c) finally  
   d) thrown

   answer: c — finally  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) finally.** The `finally` block runs whether an exception is thrown or not, so it is used for cleanup work.

   In Java, a `try` block holds risky code and `catch` handles an exception. The `finally` block comes after them and **always executes** — when no exception happens, when an exception is caught, and even when the exception is not caught. That makes it the right place to close files, database connections or network sockets.

   ```java
   try {
       // risky code
   } catch (Exception e) {
       // handle error
   } finally {
       // always runs: close resources here
   }
   ```

   Why the other options are wrong:
   - **a) try** — holds the risky code; it does not run "whether or not" an exception occurs, it is the code being tested.
   - **b) tryif** — no such keyword.
   - **d) thrown** — not a keyword; `throw` and `throws` are.

   **Remember for the exam:**

   | Keyword | Job |
   |---|---|
   | `try` | wraps the code that might cause an exception |
   | `catch` | handles the exception thrown in the `try` block |
   | `finally` (Java) | always runs, exception or not — used for cleanup |
   | `throw` | throws an exception object yourself |
   | `throws` (Java) | declares in a method header which exceptions it may pass to the caller |

   - `finally` is skipped only if the JVM stops, e.g. `System.exit()`.
   - C++ has **no** `finally`; it uses destructors (the RAII idea) for cleanup.
   - `final` (constant / no override / no inheritance), `finally` (block) and `finalize()` (old GC method) are three different things.

   </details>

3. **Java uses a keyword ________ to preface a block of code that is likely to cause an error condition and ‘throw’ an exception.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) throw  
   b) catch  
   c) finally  
   d) try

   answer: d — try  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) try.** Java puts code that may cause an error condition inside a `try` block.

   When code inside `try` hits a problem, an *exception object* is thrown. Java then stops running the rest of the `try` block and looks for a matching `catch` block to handle it. So `try` is the keyword that "prefaces" (comes in front of) the risky code.

   ```java
   try {
       int[] a = new int[3];
       a[5] = 1;                       // ArrayIndexOutOfBoundsException
   } catch (ArrayIndexOutOfBoundsException e) {
       System.out.println("Bad index");
   }
   ```

   Why the other options are wrong:
   - **a) throw** — used to throw an exception yourself, e.g. `throw new IllegalArgumentException();`; it does not mark a block.
   - **b) catch** — comes **after** `try` and handles the exception.
   - **c) finally** — runs cleanup code after `try`/`catch`, whether or not an exception occurred.

   **Remember for the exam:**

   | Keyword | Job |
   |---|---|
   | `try` | wraps the code that might cause an exception |
   | `catch` | handles the exception thrown in the `try` block |
   | `finally` (Java) | always runs, exception or not — used for cleanup |
   | `throw` | throws an exception object yourself |
   | `throws` (Java) | declares in a method header which exceptions it may pass to the caller |

   - All exceptions come from the class `Throwable`, which has two branches: `Exception` (can be handled) and `Error` (serious, e.g. `OutOfMemoryError`).
   - **Checked** exceptions (e.g. `IOException`) are checked at compile time; **unchecked** ones (e.g. `ArithmeticException`, `NullPointerException`) are not.

   </details>

4. **Which of the following method(s) not included in InputStream class?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) available()  
   b) reset()  
   c) flush()  
   d) close()

   answer: c — flush()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) flush().** `flush()` is not a method of `InputStream`; it belongs to output classes such as `OutputStream`.

   `java.io.InputStream` is the abstract parent class for reading bytes. To *flush* means to push data that is waiting in a buffer out to its destination (a file, the screen, a network). An input stream only **reads** data in, so there is nothing to push out, and it has no `flush()`. `OutputStream` (and `Writer`) implement the `Flushable` interface, which declares `flush()`.

   Why the other options are wrong (they **are** InputStream methods):
   - **a) available()** — returns an estimate of how many bytes can be read without blocking.
   - **b) reset()** — moves the stream back to the position saved by `mark()`.
   - **d) close()** — closes the stream and frees its resources.

   **Remember for the exam:**

   | Class | Main methods |
   |---|---|
   | `InputStream` | `read()` (abstract), `read(byte[])`, `available()`, `skip()`, `mark()`, `markSupported()`, `reset()`, `close()` |
   | `OutputStream` | `write(int)` (abstract), `write(byte[])`, `flush()`, `close()` |

   - `InputStream`/`OutputStream` work with **bytes**; `Reader`/`Writer` work with **characters**.
   - `read()` returns `-1` at the end of the stream.

   </details>

5. **Why do you need to handle exceptions?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) To prevent abnormal termination of program  
   B) To encourage exception prone program  
   C) To avoid syntax errors  
   D) To save memory

   answer: A — To prevent abnormal termination of program  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) To prevent abnormal termination of program.** Handling an exception lets the program deal with a run-time error instead of crashing.

   An *exception* is an error that happens while the program is running — for example dividing by zero, reading past the end of an array, or opening a file that does not exist. If nobody handles it, the runtime stops the program suddenly and prints an error message. This sudden stop is called *abnormal termination*. With exception handling (`try`/`catch`), the program catches the error, reacts to it (shows a message, uses a default value, retries) and keeps running normally.

   Why the other options are wrong:
   - **B) To encourage exception prone program** — the aim is the opposite: to make programs safer.
   - **C) To avoid syntax errors** — syntax errors are caught by the compiler before the program runs; exception handling cannot fix them.
   - **D) To save memory** — exception handling is about errors, not memory saving.

   **Remember for the exam:**
   - Exceptions are **run-time** errors; **syntax errors** are compile-time errors and are found by the compiler.
   - Benefits of exception handling: prevents abnormal termination, keeps error-handling code separate from normal code, and lets errors travel up the call stack to a caller that can handle them.
   - Unhandled exception in Java → the default handler prints a stack trace and ends the thread; in C++ → `terminate()` is called.
   - `Error` (e.g. `StackOverflowError`) is usually not handled; `Exception` is.

   </details>

6. **Which alternative can replace the throw statement in c++?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 314]*  
   (a) for  
   (b) break  
   (c) return  
   (d) exit

   answer: c — return  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) return.** Instead of throwing an exception, a function can `return` an error value to its caller and let the caller decide what to do.

   In C++, `throw` reports an error by sending an exception object up to a `catch` block. Before exceptions existed — and still in C code — the usual way to report an error was to **return** a special value (an *error code*) from the function, such as `-1`, `false` or `nullptr`. The caller then checks that value with an `if`.

   ```cpp
   int divide(int a, int b, int &result) {
       if (b == 0) return -1;   // error code instead of: throw "divide by zero";
       result = a / b;
       return 0;                // success
   }
   ```

   So `return` (with an error value) is the alternative that can do the job of `throw`. The difference: a thrown exception cannot be ignored silently and jumps straight to a handler, while a return code must be checked by the caller every time.

   Why the other options are wrong:
   - **(a) for** — a loop; it does not report errors.
   - **(b) break** — only leaves a loop or `switch`; it cannot send an error to the caller.
   - **(d) exit** — `exit()` ends the whole program; it does not hand the error back to the caller.

   **Remember for the exam:**
   - C++ exception keywords: `try`, `throw`, `catch` (no `finally` in C++).
   - `catch(...)` catches **any** type of exception.
   - An exception that no `catch` matches makes the program call `terminate()`.
   - While searching for a handler, C++ destroys local objects automatically — this is called *stack unwinding*.
   - Any type can be thrown in C++: `int`, string, or a class object (usually derived from `std::exception`).

   </details>

7. **Which alternative can replace the throw statement in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) for  
   B) break  
   C) return  
   D) exit

   answer: C — return  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) return.** Instead of throwing an exception, a function can `return` an error value to its caller and let the caller decide what to do.

   In C++, `throw` reports an error by sending an exception object up to a `catch` block. Before exceptions existed — and still in C code — the usual way to report an error was to **return** a special value (an *error code*) from the function, such as `-1`, `false` or `nullptr`. The caller then checks that value with an `if`.

   ```cpp
   int divide(int a, int b, int &result) {
       if (b == 0) return -1;   // error code instead of: throw "divide by zero";
       result = a / b;
       return 0;                // success
   }
   ```

   So `return` (with an error value) is the alternative that can do the job of `throw`. The difference: a thrown exception cannot be ignored silently and jumps straight to a handler, while a return code must be checked by the caller every time.

   Why the other options are wrong:
   - **A) for** — a loop; it does not report errors.
   - **B) break** — only leaves a loop or `switch`.
   - **D) exit** — `exit()` ends the whole program instead of handing the error back to the caller.

   **Remember for the exam:**
   - C++ exception keywords: `try`, `throw`, `catch` (no `finally` in C++).
   - `catch(...)` catches **any** type of exception.
   - An exception that no `catch` matches makes the program call `terminate()`.
   - While searching for a handler, C++ destroys local objects automatically — this is called *stack unwinding*.
   - Any type can be thrown in C++: `int`, string, or a class object (usually derived from `std::exception`).

   </details>

8. **Why do we need to handle exceptions?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 315], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) To prevent abnormal termination of program  
   (b) To encourage exception prone program  
   (c) To avoid syntax errors  
   (d) To save memory

   answer: a — To prevent abnormal termination of program  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) To prevent abnormal termination of program.** Handling an exception lets the program deal with a run-time error instead of crashing.

   An *exception* is an error that happens while the program is running — for example dividing by zero, reading past the end of an array, or opening a file that does not exist. If nobody handles it, the runtime stops the program suddenly and prints an error message. This sudden stop is called *abnormal termination*. With exception handling (`try`/`catch`), the program catches the error, reacts to it (shows a message, uses a default value, retries) and keeps running normally.

   Why the other options are wrong:
   - **(b) To encourage exception prone program** — the aim is to make programs safer, not more error-prone.
   - **(c) To avoid syntax errors** — syntax errors are compile-time errors found by the compiler; exception handling cannot fix them.
   - **(d) To save memory** — exception handling is about errors, not memory.

   **Remember for the exam:**
   - Exceptions are **run-time** errors; **syntax errors** are compile-time errors and are found by the compiler.
   - Benefits of exception handling: prevents abnormal termination, keeps error-handling code separate from normal code, and lets errors travel up the call stack to a caller that can handle them.
   - Unhandled exception in Java → the default handler prints a stack trace and ends the thread; in C++ → `terminate()` is called.
   - `Error` (e.g. `StackOverflowError`) is usually not handled; `Exception` is.

   </details>
