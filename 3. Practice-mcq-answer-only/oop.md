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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) When object goes out of scope.** The memory of an object is given back as soon as the object's lifetime ends, and for a normal (local) object that happens when it goes out of scope.

   The *scope* of a variable is the block `{ ... }` in which it is declared. In C++, a local object lives on the *stack* (a memory area that grows and shrinks with function calls). When control leaves the block, the object's *destructor* (a special function that cleans up the object) runs, and the memory is marked free so it can be reused. The bytes are not wiped; they are just flagged as available.

   ```cpp
   void f() {
       Student s;      // memory for s is allocated here
   }                   // s goes out of scope: destructor runs, memory freed
   ```

   Why the other options are wrong:
   - **(a) At termination of program** — only global and static objects live that long. Local objects are freed much earlier.
   - **(c) When main function ends** — this is true only for objects declared inside `main()`, not for every object.
   - **(d) When system restarts** — the operating system takes back all of a program's memory when the program ends; it never waits for a restart.

   **Remember for the exam**
   - Stack (local) object: freed automatically at the end of its scope.
   - Heap object made with `new`: freed only when you call `delete` (C++). Forgetting `delete` causes a *memory leak*.
   - `malloc()`/`calloc()` memory is freed with `free()`.
   - Java and C# have a *garbage collector* that frees an object some time after no reference points to it; an object can be made eligible by setting its reference to `null`.
   - Destructor name in C++: `~ClassName()`; it takes no arguments and returns nothing.

   </blockquote>
   </details>

2. **What is the syntax for using abstract method?** *[nipu bhai mcq 76]*  
   (a) \<access-modifier>abstract\<return-type>method_name (parameter)  
   (b) abs\<return-type>method name (parameter)  
   (c) \<access-modifier>abstract return-type method name (parameter)  
   (d) \<access-modifier>abstract \<returning> method name (parameter)

   answer: a — \<access-modifier>abstract\<return-type>method_name (parameter)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) `<access-modifier> abstract <return-type> method_name (parameter)`.** An abstract method is written with an access modifier first, then the keyword `abstract`, then the return type, the name and the parameter list, and it ends with a semicolon instead of a body.

   An *abstract method* is a method that is declared but not implemented. It tells every subclass, "you must write this method yourself". The keyword `abstract` must be there so the compiler knows the body is missing on purpose.

   ```java
   abstract class Shape {
       public abstract double area();   // no body, just a semicolon
   }
   class Circle extends Shape {
       double r = 2;
       public double area() { return 3.14 * r * r; }
   }
   ```

   Why the other options are wrong:
   - **(b)** uses `abs`, which is not a Java keyword, and it has no access modifier.
   - **(c)** looks almost the same, but it writes `method name` as two separate words. A method name must be one identifier, so this is not the exact syntax; the standard key gives (a).
   - **(d)** writes `<returning>`, which is not a part of any method syntax.

   **Remember for the exam**
   - An abstract method has no body: `abstract void draw();`
   - A class with even one abstract method must itself be declared `abstract`.
   - An abstract method cannot be `private`, `static` or `final`, because a subclass must be able to override it.
   - A concrete (normal) subclass must override every inherited abstract method, or it must also be declared abstract.
   - In C++ the same idea is a *pure virtual function*: `virtual void draw() = 0;`

   </blockquote>
   </details>

3. **Which of the following is not a feature of OOP?** *[nipu bhai mcq 83]*  
   (a) Inheritance  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Compilation

   answer: d — Compilation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Compilation.** Compilation is the step that turns source code into machine code. Every language that is compiled does it, so it is not a feature of object-oriented programming.

   *Object-oriented programming (OOP)* is a way of writing programs around *objects*, which bundle data and the functions that work on that data. OOP stands on four main pillars:
   - **Encapsulation** — keep data and its methods together in one unit (a class) and hide the data from direct outside access.
   - **Abstraction** — show only what the user needs and hide how it is done.
   - **Inheritance** — a new class reuses the members of an existing class.
   - **Polymorphism** — one name (a method or operator) can behave in different ways.

   ![GeeksforGeeks chart listing the core OOP ideas: class, object, encapsulation, abstraction, polymorphism and inheritance with a one-line meaning for each](images/oop-concepts-overview-class-object-pillars.webp)
   *Figure: Core OOP concepts. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Inheritance**, **(b) Encapsulation** and **(c) Polymorphism** are all core OOP features, so none of them is the odd one out.

   **Remember for the exam**

   | Feature | One-line meaning | Typical keyword/tool |
   |---|---|---|
   | Encapsulation | data + methods in one unit, data hidden | `private`, getters/setters |
   | Abstraction | hide details, show essentials | abstract class, interface |
   | Inheritance | reuse an existing class | `extends`, `:` in C++ |
   | Polymorphism | one name, many forms | overloading, overriding |

   - Things that are **not** OOP features: compilation, procedures/`goto`, pointers, top-down design.
   - Top-down approach belongs to procedural programming (C); OOP follows a bottom-up approach.

   </blockquote>
   </details>

4. **Which of the following best describes abstraction?** *[nipu bhai mcq 84]*  
   (a) Showing only essential details while hiding implementation  
   (b) Wrapping data and functions into a single unit  
   (c) Deriving a new class from an existing class  
   (d) Having multiple forms of the same function

   answer: a — Showing only essential details while hiding implementation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Showing only essential details while hiding implementation.** Abstraction means the user sees *what* an object does, not *how* it does it.

   Think of a car. You use the steering wheel, brake and accelerator, but you do not need to know how the engine burns fuel. The car shows you the essential controls and hides the inner working. In code, a class gives public methods such as `start()` and keeps the complex logic hidden inside. In Java and C++, abstraction is mainly achieved with *abstract classes* (classes that cannot be instantiated and may have unimplemented methods) and *interfaces* (pure contracts of methods).

   Why the other options are wrong:
   - **(b) Wrapping data and functions into a single unit** — this is *encapsulation*.
   - **(c) Deriving a new class from an existing class** — this is *inheritance*.
   - **(d) Having multiple forms of the same function** — this is *polymorphism*.

   **Remember for the exam**
   - Abstraction hides **complexity** (design level); encapsulation hides **data** (implementation level).
   - Abstraction is achieved by: abstract class (0 to 100% abstraction) and interface (100% abstraction in classic Java).
   - Encapsulation is achieved by: making fields `private` and giving `public` getter/setter methods.
   - *Data hiding* is the result of encapsulation using access specifiers.
   - Real-life examples often asked: ATM machine, TV remote, car — all show abstraction.

   </blockquote>
   </details>

5. **The static member functions can only use _______** *[nipu bhai mcq 85]*  
   (a) Static data members  
   (b) Private data members  
   (c) Protected data members  
   (d) Constant data members

   answer: a — Static data members  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Static data members.** A static member function belongs to the class, not to any object, so it can directly use only static data members and other static member functions.

   A *static data member* is a variable that has a single copy shared by every object of the class. A *static member function* is a function that is called with the class name (`ClassName::fun()`) and works without any object. Because no object is involved, the function has no `this` pointer (the hidden pointer to the current object). Without `this`, it has no way to reach ordinary (non-static) members, since every object has its own copy of them.

   ```cpp
   class Counter {
       static int count;   // shared by all objects
       int id;             // one per object
   public:
       static int get() {
           return count;   // OK
           // return id;   // error: no object to read id from
       }
   };
   ```

   Why the other options are wrong:
   - **(b) Private**, **(c) Protected** and **(d) Constant** members describe access level or constness, not whether a member belongs to the class. A non-static private, protected or const member still belongs to an object, so a static function cannot use it directly.

   **Remember for the exam**
   - Static member function: no `this` pointer, cannot be `virtual`, cannot be `const`.
   - It is called as `ClassName::function()`; it can also be called through an object.
   - A static data member must be defined once outside the class: `int Counter::count = 0;`
   - A static data member exists even when no object of the class exists.
   - A non-static function can use both static and non-static members.

   </blockquote>
   </details>

6. **Which type of data can a local class access from the function in which it is defined?** *[nipu bhai mcq 85]*  
   (a) Static and extern  
   (b) Abstract and static  
   (c) Void and extern  
   (d) Const and static

   answer: a — Static and extern  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Static and extern.** A local class can use the static variables and the extern (global) variables of the function it is defined in, but not the function's ordinary local variables.

   A *local class* is a class defined inside a function body. Its name is known only inside that function. The ordinary local variables of the function are *automatic* variables: they live on the stack and exist only while the function runs. A member function of the local class may run at a time when that stack frame is not the right one, so the language does not let it use automatic variables. Static and extern variables have a fixed address for the whole program, so they are safe to use.

   ```cpp
   int g = 5;                 // global (extern)
   void f() {
       static int s = 10;     // static local
       int a = 20;            // automatic local
       class Local {
       public:
           int sum() { return g + s; }   // OK
           // int bad() { return a; }    // error
       };
   }
   ```

   Why the other options are wrong:
   - **(b) Abstract and static** — "abstract" is not a kind of variable storage.
   - **(c) Void and extern** — `void` is a "no type" marker, not data you can access.
   - **(d) Const and static** — a plain `const` local is still an automatic variable, so it is not the general rule the question asks for.

   **Remember for the exam**
   - A local class can use: static locals, global/extern variables, enums and type names of the enclosing function.
   - A local class cannot have static data members (it can have static member functions).
   - All member functions of a local class must be defined inside the class, so they are inline.
   - The enclosing function cannot reach the private members of the local class (unless it is a friend).

   </blockquote>
   </details>

7. **All the member functions of local classes are _______ by default.** *[nipu bhai mcq 85]*  
   (a) Static  
   (b) Inline  
   (c) Abstract  
   (d) Virtual

   answer: b — Inline  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Inline.** Member functions of a local class must be written inside the class body, and any member function defined inside a class body is automatically inline.

   A *local class* is a class declared inside a function. C++ does not allow you to define its member functions outside the class, because the class name is not visible outside the function. So the full body of every member function is written inside the class. The C++ rule is that a function defined inside a class definition is an *inline function* (the compiler may paste its code at the call site instead of making a normal call). That is why all member functions of a local class are inline by default.

   ```cpp
   void outer() {
       class Point {
       public:
           int x;
           void show() { /* body here: inline */ }
       };
   }
   ```

   Why the other options are wrong:
   - **(a) Static** — a member function becomes static only if you write `static`. Also, a local class cannot have static data members.
   - **(c) Abstract** — a function is abstract (pure virtual) only when written as `virtual f() = 0;`.
   - **(d) Virtual** — functions are virtual only when you write `virtual`.

   **Remember for the exam**
   - Any member function defined inside the class body is implicitly inline (normal classes too).
   - `inline` is a request; the compiler may ignore it for large or recursive functions.
   - Local class: member functions defined inside, no static data members, can use only static/extern variables of the enclosing function.
   - A *nested class* (class inside another class) is different from a *local class* (class inside a function).

   </blockquote>
   </details>

8. **Pass by address passes the address of object _______ and pass by reference passes the address of the object _______** *[nipu bhai mcq 85]*  
   (a) Explicitly, explicitly  
   (b) Implicitly, implicitly  
   (c) Explicitly, Implicitly  
   (d) Implicitly, explicitly

   answer: c — Explicitly, Implicitly  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Explicitly, Implicitly.** In pass by address you write the address yourself (`&obj` and a pointer), while in pass by reference the compiler passes the address for you behind the scenes.

   Both methods let a function work on the caller's real object instead of a copy. The difference is who handles the address:
   - **Pass by address (pointer)** — the caller writes `&obj`, the parameter is a pointer, and the function uses `->` or `*` to reach the object. The address is visible in the code, so it is *explicit*.
   - **Pass by reference** — the parameter is a *reference* (an alias, or second name, for an existing object). The caller just writes `obj`; the compiler passes the address silently. So it is *implicit*.

   ```cpp
   void byAddress(Box *p)  { p->w = 5; }   // call: byAddress(&b);
   void byRef(Box &r)      { r.w = 5;  }   // call: byRef(b);
   ```

   Why the other options are wrong:
   - **(a) Explicitly, explicitly** — with a reference you never write `&` at the call site.
   - **(b) Implicitly, implicitly** — with a pointer you must write `&obj` yourself.
   - **(d) Implicitly, explicitly** — this swaps the two.

   **Remember for the exam**

   | | Pass by value | Pass by address | Pass by reference |
   |---|---|---|---|
   | What is passed | a copy | address (pointer) | alias to original |
   | Can change caller's object? | No | Yes | Yes |
   | Can be null? | — | Yes | No |
   | Call syntax | `f(b)` | `f(&b)` | `f(b)` |

   - C supports only pass by value (pointers are used to imitate pass by reference); C++ adds real references.
   - Java passes everything by value; for objects, the value copied is the reference.

   </blockquote>
   </details>

9. **Which of the following function can be used for dynamic memory allocation of objects?** *[nipu bhai mcq 85]*  
   (a) malloc()  
   (b) calloc()  
   (c) create()  
   (d) malloc() and calloc()

   answer: d — malloc() and calloc()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) malloc() and calloc().** Both `malloc()` and `calloc()` reserve memory at run time on the heap, so either one can be used to get memory for an object.

   *Dynamic memory allocation* means asking for memory while the program is running, instead of fixing the size at compile time. The memory comes from the *heap* (a large free memory area). The C library gives two allocation functions:
   - `malloc(size)` — allocates `size` bytes; the bytes are not initialised (they hold garbage).
   - `calloc(n, size)` — allocates `n` blocks of `size` bytes each and sets every byte to zero.

   Both return a pointer to the block, or `NULL` if no memory is available.

   ```cpp
   Student *p = (Student*) malloc(sizeof(Student));
   Student *q = (Student*) calloc(5, sizeof(Student));
   ```

   Note: in C++ the preferred way is `new`, because `new` also calls the constructor, while `malloc`/`calloc` only reserve raw bytes.

   Why the other options are wrong:
   - **(a)** and **(b)** are each correct alone, but the question has an option that includes both, so (d) is the full answer.
   - **(c) create()** is not a standard memory allocation function in C or C++.

   **Remember for the exam**

   | Function | Arguments | Initial value | Free with |
   |---|---|---|---|
   | `malloc()` | 1 (total bytes) | garbage | `free()` |
   | `calloc()` | 2 (count, size) | zero | `free()` |
   | `realloc()` | 2 (old ptr, new size) | keeps old data | `free()` |
   | `new` (C++) | type | runs constructor | `delete` |

   - These functions are declared in `<stdlib.h>` / `<cstdlib>`.
   - `new` is an operator, `malloc` is a function; `new` never needs a type cast.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 22 Bytes** (the textbook answer, which simply adds the sizes of the members). On a real compiler `sizeof(Test)` is usually 24 because of padding, so the question is ambiguous.

   An object holds one copy of every data member, so its size is the sum of the member sizes. Taking the usual sizes (`int` = 4 bytes, `float` = 4 bytes, `char` = 1 byte):

   | Member | Type | Size |
   |---|---|---|
   | `mark1` | `int` | 4 |
   | `mark2` | `int` | 4 |
   | `avg` | `float` | 4 |
   | `name[10]` | `char` × 10 | 10 |
   | **Total** | | **22 bytes** |

   Step 1: 4 + 4 = 8. Step 2: 8 + 4 = 12. Step 3: 12 + 10 = 22.

   **About padding:** compilers like objects to start on addresses that are a multiple of their largest member's alignment (here 4). So they add *padding* bytes at the end until the size is a multiple of 4: 22 rounds up to 24. Compiling this class with g++/clang and printing `sizeof(Test)` gives 24. Exam keys based on this question still expect 22, because they ignore padding.

   Why the other options are wrong:
   - **(b) 24 Bytes** — this is the size with padding, which the question does not intend.
   - **(c) 20 Bytes** and **(d) 18 Bytes** — these drop part of the `char` array or a member.

   **Remember for the exam**
   - Size of an object = sum of all non-static data members (+ padding).
   - Member functions and static data members do **not** add to object size.
   - Access specifiers (`private`/`public`) do not change the size.
   - An empty class has size 1 byte in C++, so two objects get different addresses.
   - A class with a virtual function also stores a hidden *vptr* (usually 8 bytes on 64-bit).

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1 and 4 only.** The essential features of an object-oriented language are abstraction with encapsulation, and polymorphism together with inheritance. Strict typing and type safety are not required (this is GATE CSE 2005).

   An *object-oriented programming language* must let you build objects that hide their data (encapsulation), expose only what matters (abstraction), reuse other classes (inheritance) and let one call behave differently for different types (polymorphism). Statements 1 and 4 together cover exactly these four pillars.

   Why the other statements are not essential:
   - **Statement 2, strictly-typedness** — a *strictly typed* language checks every type strictly. Many OOP languages, such as Python, Ruby and Smalltalk, are dynamically typed, so this is not essential.
   - **Statement 3, type-safe property with sub-type rule** — *type safety* means the language prevents type errors. It is a good property, but C++ is object-oriented and still allows unsafe casts, so it is not essential.

   Why the other options are wrong:
   - **(a) 1 and 2** and **(c) 1, 2 and 4** — include strict typing, which is not essential.
   - **(d) 1, 3 and 4** — includes type safety, which is not essential.

   **Remember for the exam**
   - Four pillars: Encapsulation, Abstraction, Inheritance, Polymorphism.
   - Pure OOP languages (everything is an object): Smalltalk, Ruby, Eiffel.
   - Java is not 100% pure OOP because it has primitive types (`int`, `char`) and static members.
   - C++ is a *multi-paradigm* language: it supports both procedural and OOP style.
   - First OOP language: Simula 67; first fully object-oriented: Smalltalk.

   </blockquote>
   </details>

12. **If a class have all the abstract methods the class will be known as _______** *[nipu bhai mcq 86]*  
   (a) Abstract class  
   (b) Anonymous class  
   (c) Base class  
   (d) Derived class

   answer: a — Abstract class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Abstract class.** A class whose methods are all abstract cannot be instantiated, and it must be declared as an abstract class.

   An *abstract method* has only a declaration and no body. A class that contains even one abstract method is incomplete, so the language forces you to mark it `abstract`, and you cannot create objects of it. When **every** method is abstract, the class is sometimes called a *pure abstract class*; it behaves almost like an interface, and it exists only to be extended.

   ```java
   abstract class Animal {
       abstract void sound();
       abstract void eat();
   }
   ```

   Why the other options are wrong:
   - **(b) Anonymous class** — a class with no name, written and instantiated in one expression (e.g. `new Runnable() { ... }`). It has nothing to do with abstract methods.
   - **(c) Base class** — any class that another class inherits from. A base class may be fully concrete.
   - **(d) Derived class** — the class that inherits from a base class.

   **Remember for the exam**
   - One abstract method is enough to make a class abstract.
   - An abstract class may have zero abstract methods too (it is then just non-instantiable).
   - An abstract class can have constructors, fields and concrete methods; an interface (before Java 8) had only abstract methods.
   - C++ has no `abstract` keyword: a class with at least one *pure virtual function* (`= 0`) is abstract.
   - A pure abstract class in C++ (all functions pure virtual) is the C++ way to write an interface.

   </blockquote>
   </details>

13. **Who invented OOP?** *[nipu bhai mcq 292]*  
   (a) Andrea Ferro  
   (b) Adele Goldberg  
   (c) Alan Kay  
   (d) Dennis Ritchie

   answer: c — Alan Kay  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Alan Kay.** Alan Kay coined the term "object-oriented programming" and led the design of Smalltalk at Xerox PARC in the 1970s.

   Alan Kay, a computer scientist at Xerox PARC (Palo Alto Research Center), described programs as many small "objects" that talk to each other by sending messages. He named this idea *object-oriented programming*. His team built **Smalltalk**, the first language designed to be fully object-oriented. For this work Kay received the **Turing Award in 2003**. The earlier language **Simula 67** (Ole-Johan Dahl and Kristen Nygaard, Norway) had already introduced classes and objects, so Simula is called the first OOP language, but the term OOP and its popular form came from Kay.

   Why the other options are wrong:
   - **(a) Andrea Ferro** — not known as an inventor of OOP.
   - **(b) Adele Goldberg** — a member of the Smalltalk team; she wrote much of the Smalltalk documentation and shared the ACM Software System Award, but she did not invent OOP.
   - **(d) Dennis Ritchie** — he created the **C language** (and co-created UNIX). C is a procedural language, not OOP.

   **Remember for the exam**

   | Person | Known for |
   |---|---|
   | Alan Kay | coined "OOP", Smalltalk, Turing Award 2003 |
   | Dahl & Nygaard | Simula 67, the first OOP language |
   | Bjarne Stroustrup | C++ (originally "C with Classes", 1979–1983) |
   | James Gosling | Java (Sun Microsystems, 1995) |
   | Dennis Ritchie | C language, UNIX |
   | Anders Hejlsberg | C# |

   </blockquote>
   </details>

14. **Which is not a feature of OOP in general definitions?** *[nipu bhai mcq 292]*  
   (a) Efficient Code  
   (b) Code reusability  
   (c) Modularity  
   (d) Duplicate/Redundant data

   answer: d — Duplicate/Redundant data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Duplicate/Redundant data.** OOP is designed to *reduce* duplication through classes and inheritance. Whether a program still has redundant data depends on the programmer, so it is not a feature OOP gives you.

   OOP is often praised for these general benefits:
   - **Code reusability** — a class written once can be used many times, and a new class can inherit the code of an old one instead of copying it.
   - **Modularity** — a program is split into separate classes (modules), each responsible for one job. A bug in one class is easy to find and fix.
   - **Efficient code** — reuse, clear structure and easier maintenance make the code more efficient to build and manage.

   Duplicate or redundant data is the opposite of what OOP aims for. OOP cannot guarantee it, and it is not something any paradigm advertises as a feature.

   Why the other options are wrong:
   - **(a) Efficient code**, **(b) Code reusability** and **(c) Modularity** are all listed as advantages of OOP.

   **Remember for the exam**
   - Advantages of OOP: reusability (inheritance), data security (encapsulation/data hiding), modularity, easier maintenance, real-world modelling, extensibility.
   - Disadvantages of OOP: larger program size, slower than procedural code in some cases, steep learning curve, not ideal for every problem.
   - Procedural programming focuses on **functions**; OOP focuses on **data/objects**.
   - Procedural uses a top-down approach; OOP uses a bottom-up approach.

   </blockquote>
   </details>

15. **A class in Java is best described as:** *[nipu bhai mcq 298]*  
   (a) A real-world object  
   (b) An instance of object  
   (c) A blueprint of an object  
   (d) A variable

   answer: c — A blueprint of an object  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A blueprint of an object.** A class is a template that describes what data (fields) and what behaviour (methods) its objects will have.

   A *class* is a user-defined type. It lists the properties an object will hold and the methods it can run, but it is not a thing by itself. Just as an architect's drawing is not a house, a class is not an object. When you write `new Dog()`, Java uses the class as a plan to build one real *object* in memory.

   ![GeeksforGeeks figure showing a Dog class outline with properties and methods on the left, and an instance named Tommy with actual property values on the right](images/oop-class-blueprint-object-instance-dog.webp)
   *Figure: A class (Dog) is the blueprint; an object (Tommy) is one instance with real values. Source: GeeksforGeeks.*

   ```java
   class Dog {              // blueprint
       String name;
       void bark() { System.out.println(name + " barks"); }
   }
   Dog d = new Dog();       // object created from the blueprint
   ```

   Why the other options are wrong:
   - **(a) A real-world object** — the *object* is what represents a real-world thing, not the class.
   - **(b) An instance of object** — an *instance* is an object; a class is not an instance.
   - **(d) A variable** — a class is a type; variables are declared *of* that type.

   **Remember for the exam**

   | Class | Object |
   |---|---|
   | blueprint / template | instance of a class |
   | logical entity | physical (real) entity |
   | declared once with `class` | created many times with `new` |
   | no memory for fields when declared | memory allocated on creation |

   </blockquote>
   </details>

16. **An object is:** *[nipu bhai mcq 298]*  
   (a) A collection of methods only  
   (b) A blueprint of class  
   (c) An instance of a class  
   (d) A logical entity

   answer: c — An instance of a class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) An instance of a class.** An object is one real copy built from a class, with its own values for the class's fields.

   A class only describes the shape of the data and the methods. An *object* is what you get when you actually create something from that description, for example `Car c1 = new Car();`. Every object has three things:
   - **State** — the values stored in its fields (e.g. colour = red).
   - **Behaviour** — the methods it can run (e.g. `drive()`).
   - **Identity** — a unique existence in memory, so two objects with the same values are still different objects.

   Why the other options are wrong:
   - **(a) A collection of methods only** — an object holds data (state) as well as methods.
   - **(b) A blueprint of class** — this is reversed; the *class* is the blueprint of objects.
   - **(d) A logical entity** — the class is the logical entity; an object is a physical entity because it occupies memory.

   **Remember for the exam**
   - Object = state + behaviour + identity.
   - Objects are created with `new` (Java/C++ heap) or by plain declaration (C++ stack: `Car c;`).
   - One class can produce any number of objects.
   - Memory for fields is allocated when an object is created, not when a class is declared.
   - Ways to create an object in Java: `new`, `clone()`, deserialization, reflection (`newInstance()`).

   </blockquote>
   </details>

17. **Which of the following consumes memory?** *[nipu bhai mcq 298]*  
   (a) Class  
   (b) Method  
   (c) Object  
   (d) Function

   answer: c — Object  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Object.** Memory for data is allocated only when an object is created; a class declaration by itself reserves no memory for its fields.

   A *class* is just a description, like a form with blank fields. When you create an *object* (an instance of the class), the system reserves space for every non-static field of that object, on the stack or the heap. That is why we say "a class is a logical entity, an object is a physical entity".

   Why the other options are wrong:
   - **(a) Class** — a class only defines the layout. Its code and static members are stored once, but declaring a class does not reserve space for fields.
   - **(b) Method** and **(d) Function** — the machine code of a method is stored once for the whole program and shared by all objects. Defining a method does not take per-object memory. (Local variables of a method get temporary stack memory only while it runs.)

   **Remember for the exam**
   - Object size = sum of its non-static data members (+ padding).
   - Member functions are not stored inside each object; all objects share one copy.
   - Static data members are stored once per class, outside the objects.
   - In Java, objects live on the heap; references to them live on the stack.
   - An empty class object in C++ still takes 1 byte.

   </blockquote>
   </details>

18. **Which of the following is true?** *[nipu bhai mcq 299]*  
   (a) A class is a physical entity  
   (b) An object is a logical entity  
   (c) A class is created using new keyword  
   (d) Objects can be created multiple times

   answer: d — Objects can be created multiple times  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Objects can be created multiple times.** From one class you can create as many objects as you need, each with its own values.

   A class is declared once, but you can call `new` on it again and again:

   ```java
   Student s1 = new Student();
   Student s2 = new Student();
   Student s3 = new Student();   // three separate objects, one class
   ```

   Each object gets its own memory and its own field values, while all of them share the same methods.

   Why the other options are wrong:
   - **(a) A class is a physical entity** — a class is a *logical* entity (a definition). It is the object that is physical, because it occupies memory.
   - **(b) An object is a logical entity** — reversed; an object is a physical entity.
   - **(c) A class is created using new keyword** — `new` creates an **object**. A class is declared with the `class` keyword.

   **Remember for the exam**

   | Point | Class | Object |
   |---|---|---|
   | Nature | logical | physical |
   | Keyword | `class` | `new` |
   | How many times | declared once | created many times |
   | Memory | none for fields at declaration | allocated at creation |
   | Example | `class Car {}` | `new Car()` |

   </blockquote>
   </details>

19. **Which of the following statements is correct?** *[nipu bhai mcq 299]*  
   (a) Class occupies memory  
   (b) Object does not occupy memory  
   (c) Class is created using class keyword  
   (d) Object is a logical entity

   answer: c — Class is created using class keyword  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Class is created using class keyword.** In Java and C++, a class is declared with the keyword `class`, for example `class Car { ... }`.

   The keyword `class` tells the compiler, "here is a new user-defined type". Inside the braces you list fields and methods. Objects are made later from this type.

   ```java
   class Car {          // declared with the class keyword
       int speed;
   }
   Car c = new Car();   // object created with new
   ```

   Why the other options are wrong:
   - **(a) Class occupies memory** — declaring a class does not reserve memory for its fields. Memory is given when an object is created.
   - **(b) Object does not occupy memory** — reversed; an object does occupy memory, which is why it is called a physical entity.
   - **(d) Object is a logical entity** — a *class* is the logical entity; an object is physical.

   **Remember for the exam**
   - Class: logical, declared once with `class`, no memory for fields.
   - Object: physical, created with `new` (or by declaration in C++), occupies memory.
   - In C++ a `struct` can also define a class; the only difference is the default access (`struct` = public, `class` = private).
   - A class definition in C++ ends with a semicolon: `class A { };`
   - An *interface* in Java is declared with `interface`, not `class`.

   </blockquote>
   </details>

20. **Instance of which type of class can't be created?** *[nipu bhai mcq 304]*  
   (a) Parent class  
   (b) Abstract class  
   (c) Anonymous class  
   (d) Nested class

   answer: b — Abstract class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Abstract class.** You cannot create an object of an abstract class, because the class is declared incomplete on purpose; only its concrete subclasses can be instantiated.

   An *abstract class* is a class marked `abstract` (Java) or a class with at least one *pure virtual function* (C++). It may contain methods without a body. If you were allowed to create its object and call such a method, there would be no code to run. So the compiler blocks `new AbstractClass()`. Note: an abstract class **can** have a constructor; that constructor runs when a subclass object is created (through `super()`), to set up the inherited fields.

   ```java
   abstract class Shape { abstract double area(); }
   class Square extends Shape { double area() { return 4; } }

   // Shape s = new Shape();   // compile error
   Shape s = new Square();     // OK: reference of abstract type
   ```

   Why the other options are wrong:
   - **(a) Parent class** — a normal parent (base) class can be instantiated.
   - **(c) Anonymous class** — it has no name, but it is instantiated at the same place it is written.
   - **(d) Nested class** — a class inside another class can be instantiated normally (subject to access rules).

   **Remember for the exam**
   - Abstract class: cannot be instantiated, can have constructors, fields, concrete and abstract methods.
   - You can still declare a **reference** of the abstract type that points to a subclass object.
   - An interface also cannot be instantiated.
   - A subclass that does not override every abstract method must itself be abstract.
   - `abstract` and `final` cannot be used together on a class.

   </blockquote>
   </details>

21. **Which of the following is NOT a feature of OOP?** *[nipu bhai mcq 316]*  
   (a) Encapsulation  
   (b) Inheritance  
   (c) Compilation  
   (d) Polymorphism

   answer: c — Compilation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Compilation.** Compilation is the translation of source code into machine code. It happens in procedural languages too, so it is not an OOP feature.

   The basic features of OOP are the four pillars:
   - **Encapsulation** — bundle data and methods into one unit (the class) and hide the data with access specifiers.
   - **Inheritance** — a child class reuses and extends a parent class.
   - **Polymorphism** — the same method name behaves differently, through *overloading* (compile time) or *overriding* (run time).
   - **Abstraction** — show only the essential features and hide the details.

   Compilation is a stage of program translation done by a *compiler*, and it has nothing to do with how a program is organised around objects. Python, for example, is object-oriented but is usually interpreted.

   Why the other options are wrong:
   - **(a) Encapsulation**, **(b) Inheritance** and **(d) Polymorphism** are all true OOP features.

   **Remember for the exam**
   - OOP features: class, object, encapsulation, abstraction, inheritance, polymorphism, plus message passing and dynamic binding.
   - Not OOP features: compilation, pointers, `goto`, top-down design, header files.
   - Compile-time polymorphism = function/operator overloading (*static binding*).
   - Run-time polymorphism = method overriding with virtual functions (*dynamic binding*).

   </blockquote>
   </details>

22. **What is Abstraction?** *[nipu bhai mcq 317]*  
   (a) Hiding data  
   (b) Showing essential features and hiding details  
   (c) Overriding methods  
   (d) Binding data

   answer: b — Showing essential features and hiding details  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Showing essential features and hiding details.** Abstraction lets the user work with *what* an object does, while the *how* stays hidden inside.

   When you press a button on a TV remote, the channel changes. You do not see the signals and circuits inside. That is abstraction: the remote shows only essential controls. In code, a method such as `sendEmail()` hides all the network steps behind one simple call. In Java and C++, abstraction is implemented with *abstract classes* and *interfaces*, which declare what must be done and leave the details to subclasses.

   Why the other options are wrong:
   - **(a) Hiding data** — this is *data hiding*, a result of encapsulation using `private` members. Abstraction hides complexity, not only data.
   - **(c) Overriding methods** — a subclass giving its own version of a parent method; this is a form of *run-time polymorphism*.
   - **(d) Binding data** — wrapping data and methods together is *encapsulation*.

   **Remember for the exam**

   | Concept | Key phrase |
   |---|---|
   | Abstraction | show essential, hide details |
   | Encapsulation | wrap data + methods, hide data |
   | Inheritance | reuse a parent class (IS-A) |
   | Polymorphism | one name, many forms |

   - Abstraction is about **design**; encapsulation is about **implementation**.
   - Interface (classic Java) gives 100% abstraction; abstract class gives partial (0–100%).

   </blockquote>
   </details>

23. **What happens if a class does not implement all methods of an interface?** *[nipu bhai mcq 318]*  
   (a) It compiles successfully  
   (b) It becomes abstract  
   (c) Runtime error occurs  
   (d) JVM ignores missing methods

   answer: b — It becomes abstract  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It becomes abstract.** In Java, a class that does not implement every method of its interface must be declared `abstract`; if it is not, the program will not compile.

   An *interface* is a contract: it lists methods that an implementing class promises to provide. When a class writes `implements MyInterface`, the compiler checks that every abstract method of the interface has a body in the class. If even one is missing, the class is incomplete, and Java only allows incomplete classes when they are marked `abstract`. The first concrete subclass must then provide the missing methods.

   Strictly, the class does not turn abstract on its own. You must write the keyword `abstract`; without it you get a compile-time error. The option says "becomes abstract" in this sense.

   ```java
   interface Shape { void draw(); void resize(); }

   abstract class Base implements Shape {   // only draw() given
       public void draw() { }
   }
   class Circle extends Base {
       public void resize() { }             // completes the contract
   }
   ```

   Why the other options are wrong:
   - **(a) It compiles successfully** — not unless the class is declared abstract.
   - **(c) Runtime error occurs** — the check happens at compile time, not run time.
   - **(d) JVM ignores missing methods** — the compiler stops the program long before the JVM runs it.

   **Remember for the exam**
   - Interface methods are `public abstract` by default; fields are `public static final`.
   - Since Java 8, interfaces can have `default` and `static` methods with bodies; since Java 9, `private` methods too.
   - A class `implements` an interface; an interface `extends` another interface.
   - A class can implement many interfaces (this is how Java gets multiple inheritance of type).
   - Implementing methods must be `public`.

   </blockquote>
   </details>

24. **What is the additional feature in classes that was not in structures?** *[nipu bhai mcq 319]*  
   (a) Data members  
   (b) Member functions  
   (c) Static data allowed  
   (d) Public access specifier

   answer: b — Member functions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Member functions.** In C, a structure can hold only data. A class adds functions as members, so data and the code that works on it live together.

   A *structure* (`struct`) in C groups related variables, for example the name and age of a student. It cannot contain functions. The class in C++ was designed to add behaviour to that data: *member functions* (methods) are written inside the class and act on its data members. This is the basis of encapsulation.

   Note: in C++, a `struct` was also upgraded and can have member functions. Then the only difference between a C++ `struct` and a `class` is the default access. The question compares classes with the original C structure concept.

   Why the other options are wrong:
   - **(a) Data members** — structures already had data members.
   - **(c) Static data allowed** — this is not the feature that separates classes from structures in this question.
   - **(d) Public access specifier** — structure members are already public by default; this is not a new feature of classes.

   **Remember for the exam**

   | | C struct | C++ struct | C++ class |
   |---|---|---|---|
   | Data members | Yes | Yes | Yes |
   | Member functions | No | Yes | Yes |
   | Default access | (all public) | public | private |
   | Default inheritance | — | public | private |

   - A C++ class supports constructors, destructors, access specifiers, inheritance and polymorphism.
   - Memory is allocated for structure and class variables only when they are created.

   </blockquote>
   </details>

25. **Which header file is required in C++ to use OOP?** *[nipu bhai mcq 319]*  
   (a) iostream.h  
   (b) stdio.h  
   (c) stdlib.h  
   (d) OOP can be used without using any header file

   answer: d — OOP can be used without using any header file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) OOP can be used without using any header file.** Classes, objects, inheritance and the other OOP features are part of the C++ language itself, so no header file is needed to use them.

   A *header file* (like `iostream` or `cstdlib`) only gives you declarations of library functions and classes. The keywords `class`, `public`, `private`, `virtual` and so on are built into the compiler. The following program uses OOP and includes nothing:

   ```cpp
   class A {
   public:
       int x;
       int get() { return x; }
   };
   int main() {
       A a;
       a.x = 5;
       return a.get();
   }
   ```

   You include a header only when you use something from a library, such as `cout` (needs `<iostream>`) or `malloc()` (needs `<cstdlib>`).

   Why the other options are wrong:
   - **(a) iostream.h** — it provides input/output streams (`cin`, `cout`), not OOP. Also, `iostream.h` is the old pre-standard name; modern C++ uses `<iostream>`.
   - **(b) stdio.h** — C-style input/output (`printf`, `scanf`).
   - **(c) stdlib.h** — general utilities such as `malloc`, `exit`, `atoi`.

   **Remember for the exam**
   - `<iostream>`: `cin`, `cout`, `cerr`, `endl`.
   - `<cstring>` / `<string.h>`: `strlen`, `strcpy`; `<string>`: the C++ `string` class.
   - `<cmath>`: `sqrt`, `pow`; `<cstdlib>`: `malloc`, `rand`, `exit`.
   - OOP keywords (`class`, `virtual`, `friend`, `this`, `new`, `delete`) need no header.

   </blockquote>
   </details>

26. **What is the scope of a class nested inside another class?** *[nipu bhai mcq 319]*  
   (a) Protected scope  
   (b) Private scope  
   (c) Global scope  
   (d) Depends on access specifier and inheritance used

   answer: d — Depends on access specifier and inheritance used  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Depends on access specifier and inheritance used.** A nested class lives inside the enclosing class's scope, and who can use it from outside depends on the access specifier it is declared under and on how the enclosing class is inherited.

   A *nested class* is a class declared inside another class. It is a member of the enclosing class, so the normal member access rules apply to it:
   - Declared under `public:` — anyone can use it as `Outer::Inner`.
   - Declared under `protected:` — the enclosing class and its derived classes can use it.
   - Declared under `private:` — only the enclosing class (and its friends) can use it.

   Inheritance also matters: a derived class can use a nested class of its base only if that nested class is not private and the type of inheritance keeps it accessible.

   ```cpp
   class Outer {
   public:
       class Inner { };     // usable as Outer::Inner
   private:
       class Secret { };    // usable only inside Outer
   };
   ```

   Why the other options are wrong:
   - **(a) Protected scope** and **(b) Private scope** — each is only one possible case, not a fixed rule.
   - **(c) Global scope** — a nested class is never in global scope; it must be named through the outer class.

   **Remember for the exam**
   - Nested class = class inside a class; local class = class inside a function.
   - Since C++11, a nested class can access the private members of its enclosing class; the enclosing class has no special access to the nested class's private members.
   - In Java, a non-static nested class is called an *inner class*; a `static` nested class needs no outer object.
   - An *anonymous class* is a class with no name, defined and instantiated in one expression.

   </blockquote>
   </details>

27. **Instance of which type of class can't be created?** *[nipu bhai mcq 319]*  
   (a) Anonymous class  
   (b) Nested class  
   (c) Parent class  
   (d) Abstract class

   answer: d — Abstract class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Abstract class.** An abstract class is incomplete by design, so the compiler does not let you create an object of it with `new`.

   An *abstract class* is a class declared with `abstract` (Java) or having at least one pure virtual function (C++). It can contain methods without a body. If an object of it existed and you called such a method, there would be no code to run, so instantiating it is a compile-time error. A *concrete* subclass that provides bodies for all abstract methods can be instantiated, and a reference of the abstract type can point to that subclass object.

   A common mistake is to say an abstract class "has no constructor". It **can** have one; the constructor runs as part of creating a subclass object, to initialise the inherited fields.

   Why the other options are wrong:
   - **(a) Anonymous class** — a class without a name, but it is instantiated right where it is written (e.g. `new Runnable() { ... }`).
   - **(b) Nested class** — a class inside another class; it can be instantiated if access rules allow.
   - **(c) Parent class** — a normal parent class is a concrete class and can be instantiated.

   **Remember for the exam**
   - Cannot be instantiated: abstract class, interface.
   - C++ abstract class: has at least one pure virtual function, `virtual void f() = 0;`
   - Java abstract class: may have constructors, `static` methods, `final` methods and fields.
   - Abstract class reference + subclass object = run-time polymorphism: `Shape s = new Circle();`
   - A class cannot be both `abstract` and `final`.

   </blockquote>
   </details>

28. **On which specifier's data, does the size of a class's object depend?** *[nipu bhai mcq 320]*  
   (a) All the data members are added  
   (b) Only private members are added  
   (c) Only public members are added  
   (d) Only default data members are added

   answer: a — All the data members are added  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) All the data members are added.** The size of an object is the total size of all its non-static data members, whatever access specifier (`private`, `protected` or `public`) they are under.

   An *access specifier* only controls who is allowed to *use* a member in code. It has no effect on whether the member is stored. Every object must physically keep every one of its data members, so they all take space.

   ```cpp
   class A {
   private:   int a;    // 4 bytes
   protected: int b;    // 4 bytes
   public:    int c;    // 4 bytes
   };
   // sizeof(A) == 12
   ```

   Why the other options are wrong:
   - **(b) Only private members**, **(c) Only public members** and **(d) Only default members** — each ignores members that are still stored in the object.

   **Remember for the exam**
   - Object size = sum of non-static data members + padding (for alignment).
   - Static data members are **not** counted in object size; they are stored once for the class.
   - Member functions are **not** counted; their code is shared.
   - A class with virtual functions adds a hidden virtual table pointer (*vptr*).
   - An empty class has size 1 in C++.
   - A derived class object contains the base class part too, so its size includes the base members.

   </blockquote>
   </details>

29. **Which among the following is not allowed for data member declaration?** *[nipu bhai mcq 320]*  
   (a) int a;  
   (b) static int a;  
   (c) abstract a;  
   (d) Boolean a;

   answer: c — abstract a;  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) `abstract a;`** The keyword `abstract` can be applied only to classes and methods, never to data members (fields). Also, `abstract a;` has no data type, so it is not a valid declaration at all.

   `abstract` means "this has no implementation yet; a subclass must provide it". That idea makes sense for a method (no body) or a class (cannot be instantiated). A variable simply stores a value, so there is nothing to leave unimplemented. Java therefore gives a compile error for an abstract field.

   Why the other options are wrong:
   - **(a) `int a;`** — a normal integer field. Valid.
   - **(b) `static int a;`** — a static (class-level) field shared by all objects. Valid.
   - **(d) `Boolean a;`** — `Boolean` is the Java wrapper class for `boolean`, so this declares a reference field. Valid.

   **Remember for the exam**

   | Modifier | Class | Method | Field |
   |---|---|---|---|
   | `abstract` | Yes | Yes | **No** |
   | `final` | Yes (no subclass) | Yes (no override) | Yes (constant) |
   | `static` | only nested classes | Yes | Yes |
   | `synchronized` | No | Yes | No |
   | `transient`, `volatile` | No | No | Yes |

   - `abstract` cannot be combined with `final`, `private` or `static` on a method.

   </blockquote>
   </details>

30. **What is correct about the static data member of a class?** *[nipu bhai mcq 747]*  
   (a) A static member function can access only static data members of a class.  
   (b) A static data member is shared among all the object of the class.  
   (c) A static data member can be accessed directly from main().  
   (d) Both A and B.

   answer: d — Both A and B.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both A and B.** A static member function can use only static members, and a static data member is shared by all objects of the class.

   A *static data member* belongs to the class, not to any single object. Only one copy exists, and every object reads and writes that same copy. That makes it useful for things like counting how many objects were created.

   A *static member function* is also tied to the class. It is called without an object, so it has no `this` pointer (the hidden pointer to the current object). Without `this` it cannot reach ordinary data members, which belong to individual objects. So it can use only static data members and other static functions.

   ```cpp
   class Box {
   public:
       static int count;        // one shared copy
       Box() { count++; }
       static int total() { return count; }
   };
   int Box::count = 0;          // definition outside the class
   ```

   Why the other options are wrong:
   - **(a)** alone and **(b)** alone are each true, so picking only one is incomplete.
   - **(c)** is true only when the static member is `public`, and even then it is accessed as `Box::count`. A private static member cannot be reached from `main()`. Because it is not always true, the key picks (d).

   **Remember for the exam**
   - Static data member: one copy per class, must be defined outside the class, default value 0.
   - It exists even before any object is created.
   - Access a public static member as `ClassName::member`.
   - Static member function: no `this`, cannot be `virtual` or `const`.
   - Static members are not counted in `sizeof` of an object.

   </blockquote>
   </details>

31. **Which of the following is correct about class and structure?** *[nipu bhai mcq 746]*  
   (a) class can have member functions while structure cannot.  
   (b) class data members are public by default while that of structure are private.  
   (c) Pointer to structure or classes cannot be declared.  
   (d) class data members are private by default while that of structure are public by default.

   answer: d — class data members are private by default while that of structure are public by default.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) class data members are private by default while that of structure are public by default.** In C++ this default access level is the main difference between a `class` and a `struct`.

   In C++, a `struct` is almost the same thing as a `class`. Both can hold data members and member functions (functions written inside them). Both can have constructors, use inheritance and be pointed to. The difference is only the *default access specifier* — the access level a member gets when you do not write `public`, `private` or `protected` yourself.

   ```cpp
   class A  { int x; };   // x is private
   struct B { int x; };   // x is public
   ```

   **Why the other options are wrong:**
   - (a) A C++ structure can have member functions too.
   - (b) This is the reverse of the truth.
   - (c) You can declare a pointer to a structure or a class, e.g. `B *p = &obj;`.

   **Remember for the exam:**

   | Point | class | struct (C++) |
   |---|---|---|
   | Default member access | private | public |
   | Default inheritance | private | public |
   | Member functions allowed? | Yes | Yes |
   | Typical use | data hiding, full objects | simple data grouping |

   - A C structure (not C++) cannot have member functions or access specifiers.

   </blockquote>
   </details>

32. **Which of the following concept of oops allows compiler to insert arguments in a function call if it is not specified?** *[nipu bhai mcq 746]*  
   (a) Call by value  
   (b) Call by reference  
   (c) Default arguments  
   (d) Call by pointer

   answer: c — Default arguments  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Default arguments.** A default argument is a value written in the function declaration that the compiler puts in by itself when the call leaves that argument out.

   When you declare a function, you can give a parameter a ready value. If the caller passes a value, that value is used. If the caller skips it, the compiler inserts the default value at the place of the call.

   ```cpp
   void show(int x, int y = 10);
   show(5);     // compiler treats it as show(5, 10)
   show(5, 20); // y = 20
   ```

   **Why the other options are wrong:**
   - (a) Call by value copies the argument the caller gives; it does not add a missing one.
   - (b) Call by reference passes an alias (another name) of the caller's variable.
   - (d) Call by pointer passes the address of a variable; it also needs the caller to give it.

   **Remember for the exam:**
   - Default arguments must be filled from **right to left**: once a parameter has a default, every parameter after it must have one too. `void f(int a = 1, int b);` is an error.
   - Write the default value in the declaration (prototype), only once.
   - Default arguments are a C++ feature; Java does not have them (Java uses method overloading instead).
   - Overloading plus default arguments can make a call ambiguous, e.g. `f(int)` and `f(int, int = 0)` called as `f(5)`.

   </blockquote>
   </details>

33. **OOPs is invented by ______** *[nipu bhai mcq 744]*  
   (a) Andrea Ferro  
   (b) Dennis Ritchie  
   (c) Adele Goldberg  
   (d) Alan Kay

   answer: d — Alan Kay  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Alan Kay.** Alan Kay coined the term "object-oriented programming" and led the design of Smalltalk, so MCQ books name him as the inventor of OOP.

   Alan Kay started using the phrase "object-oriented" in the late 1960s. At Xerox PARC in the 1970s he led the team that built **Smalltalk**, a language where everything is an object and objects talk to each other by sending messages. Note that the first ideas of *class* and *object* came earlier, from **Simula 67**, made by Ole-Johan Dahl and Kristen Nygaard in Norway. Exams that list Alan Kay usually want him.

   **Why the other options are wrong:**
   - (a) Andrea Ferro is not linked to the invention of OOP.
   - (b) Dennis Ritchie created the C language (a procedural language) and co-created UNIX.
   - (c) Adele Goldberg worked with Alan Kay on Smalltalk, but she did not invent OOP.

   **Remember for the exam:**

   | Person / language | Known for |
   |---|---|
   | Alan Kay | coined "OOP", Smalltalk |
   | Dahl and Nygaard | Simula 67, first OOP language |
   | Bjarne Stroustrup | C++ |
   | James Gosling | Java |
   | Dennis Ritchie | C |
   | Guido van Rossum | Python |

   </blockquote>
   </details>

34. **Which of the following is an abstract data type?** *[nipu bhai mcq 744]*  
   (a) Double  
   (b) String  
   (c) Int  
   (d) Class

   answer: d — Class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Class.** A class lets you define your own type: its data plus the operations allowed on that data, while hiding how it is stored inside. That is exactly what an abstract data type is.

   An **abstract data type (ADT)** is a type described only by *what it does* (its operations), not by *how it does it*. For example, a Stack ADT is defined by `push`, `pop` and `peek`; the user does not care whether an array or a linked list sits inside. In OOP, the **class** is the tool used to build an ADT. It puts the data and the functions together (*encapsulation*) and hides the details (*abstraction*), so the user only works through the public interface.

   **Why the other options are wrong:**
   - (a) `double` is a built-in primitive type for decimal numbers.
   - (c) `int` is a built-in primitive type for whole numbers.
   - (b) `String` is a ready-made library type. It is itself built as a class, but the general answer for "abstract data type" in OOP books is **class**.

   **Remember for the exam:**
   - Common ADTs: Stack, Queue, List, Set, Map, Priority Queue.
   - ADT = interface (what); data structure = implementation (how).
   - A class is a **user-defined data type**; an object is a variable of that type.
   - Hiding the details is *abstraction*; bundling data and code is *encapsulation*.

   </blockquote>
   </details>

35. **Which of the following term is used for a function defined inside a class?** *[nipu bhai mcq 746]*  
   (a) Member Variable  
   (b) Member function  
   (c) Class function  
   (d) Classic function

   answer: b — Member function  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Member function.** A function written inside a class is called a member function; in Java and many other languages it is called a *method*.

   A class has two kinds of members. **Data members** (also called member variables or fields) store the state of an object. **Member functions** describe what an object can do. They can read and change the object's data members directly, even the private ones.

   ```cpp
   class Box {
       int length;              // data member
   public:
       void setLength(int l) {  // member function
           length = l;
       }
   };
   ```

   **Why the other options are wrong:**
   - (a) A member variable is data declared inside a class, not a function.
   - (c) "Class function" is not a standard term.
   - (d) "Classic function" is not a programming term at all.

   **Remember for the exam:**
   - Member functions can be defined **inside** the class (they become inline by default) or **outside** using the scope resolution operator `::`, e.g. `void Box::setLength(int l)`.
   - Kinds of member functions: constructor, destructor, static, const, virtual, inline.
   - A **friend function** is *not* a member function, even though it can access private data.
   - Java name: method; C++ name: member function.

   </blockquote>
   </details>

36. **Which of the following statements is correct?** *[nipu bhai mcq 747]*  
   (a) Class is an instance of an object.  
   (b) Object is an instance of a class.  
   (c) Class is an instance of data type.  
   (d) None

   answer: b — Object is an instance of a class.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Object is an instance of a class.** A class is a blueprint, and each object made from that blueprint is called an instance of the class.

   A **class** describes what data and behaviour a group of things will have, but it does not hold real values by itself. An **object** is a real thing created from the class, with its own values, and it takes memory when it is created. For example, `Dog` is a class; `Tommy` with colour green and height 17 inches is an object (an instance) of `Dog`. Making an object from a class is called *instantiation*.

   ![Dog class as a blueprint with properties and methods, and the object Tommy created from it with real property values](images/oop-class-blueprint-object-instance-dog.webp)
   *Figure: A class is a blueprint; an object is an instance created from it. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) It is reversed: a class is not made from an object.
   - (c) A class is a user-defined data type, not an instance of a data type.
   - (d) Option (b) is correct, so "None" is wrong.

   **Remember for the exam:**

   | Class | Object |
   |---|---|
   | Blueprint / template | Real instance |
   | Logical entity | Physical entity |
   | No memory for data when declared | Gets memory when created |
   | Declared once | Many objects can be created |
   | `class Dog { }` | `Dog d = new Dog();` |

   </blockquote>
   </details>

37. **Which of following is shared structure of a set of similar objects** *[nipu bhai mcq 744]*  
   (a)   
   (b) A Class  
   (c) Inheritance  
   (d) None of Above

   answer: b — A Class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A Class.** A class is the common structure (the blueprint) that a set of similar objects share.

   Objects of the same kind have the same set of attributes and the same behaviour, but different values. For example, every student has a name, a roll number and a `getResult()` method, but each student's values differ. The class `Student` holds this shared structure once. Every student object created from it follows that structure.

   **Why the other options are wrong:**
   - (a) This option is blank in the source.
   - (c) Inheritance is a way for one class to reuse the members of another class; it is a relationship between classes, not the shared structure of objects.
   - (d) Option (b) is correct, so "None of Above" is wrong.

   **Remember for the exam:**
   - Class = blueprint, template, user-defined data type.
   - Object = instance of a class; it has **state** (data), **behaviour** (methods) and **identity** (it is a separate object).
   - Four pillars of OOP: encapsulation, abstraction, inheritance, polymorphism.
   - One class can create any number of objects.

   </blockquote>
   </details>

38. **Which of the following is not related to OOPS?** *[nipu bhai mcq 744]*  
   (a) Class and Object  
   (b) Constructor and Destructor  
   (c) Structure and Union  
   (d) Inheritance and Polymorphism

   answer: c — Structure and Union  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Structure and Union.** Structure and union come from C, a procedural language. They only group data together, so they are not OOP concepts.

   A C **structure** stores several values of different types together. A **union** also groups different types, but all its members share the same memory, so only one member holds a value at a time. Neither has inheritance, polymorphism, access control (`private`/`public`) or member functions in C. They are plain data groupings, which is why they belong to procedural programming.

   **Why the other options are wrong:**
   - (a) Class and object are the basic building blocks of OOP.
   - (b) A constructor sets up an object when it is created, and a destructor cleans it up when it is destroyed; both are OOP features.
   - (d) Inheritance and polymorphism are two of the four pillars of OOP.

   **Remember for the exam:**

   | Structure | Union |
   |---|---|
   | Each member has its own memory | All members share one memory block |
   | Size = sum of members (plus padding) | Size = size of largest member |
   | All members usable at once | Only one member valid at a time |

   - In C++, `struct` was extended and can behave like a class (only the default access differs).

   </blockquote>
   </details>

39. **Which of the following is not the member of class?** *[nipu bhai mcq 745]*  
   (a) Static function  
   (b) Friend function  
   (c) Const function  
   (d) Virtual function

   answer: b — Friend function  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Friend function.** A friend function is declared inside a class with the keyword `friend`, but it is not a member of that class. It is an outside function that the class allows to use its private and protected members.

   A member function belongs to the class: it is called through an object (or through the class name if it is static) and it gets the `this` pointer. A friend function gets none of this. It is called like a normal function, and the object is passed to it as an argument.

   ```cpp
   class Box {
       int w = 5;
       friend void print(Box b);   // not a member
   };
   void print(Box b) { cout << b.w; }   // can read private w
   ```

   **Why the other options are wrong:**
   - (a) A static function is a member of the class. It belongs to the class as a whole, not to one object, and has no `this` pointer.
   - (c) A const member function is a member that promises not to change the object's data.
   - (d) A virtual function is a member function that can be overridden in a derived class for runtime polymorphism.

   **Remember for the exam:**
   - Friendship is **not mutual**, **not inherited** and **not transitive**.
   - A friend can be a global function, a member function of another class, or a whole class (friend class).
   - The `friend` keyword is used only in the declaration inside the class, not at the call or definition.
   - Friend functions are often used to overload `<<` and `>>` operators.

   </blockquote>
   </details>

## Java Programming (19)

1. **In java, _______ takes care of managing memory for objects dynamically.** *[nipu bhai mcq 76]*  
   (a) Free collector  
   (b) Dust collector  
   (c) Memory manager  
   (d) Garbage collector

   answer: d — Garbage collector  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Garbage collector.** In Java, the garbage collector automatically finds objects that are no longer used and frees their memory.

   When you create an object with `new`, Java gives it memory on the **heap** (the memory area for objects). When no reference variable points to that object any more, the program cannot use it again. The **garbage collector (GC)**, which is part of the JVM, finds such unreachable objects and reclaims their memory. So the programmer does not free memory by hand like `free()` in C or `delete` in C++. This prevents many memory leaks and dangling pointer bugs.

   **Why the other options are wrong:**
   - (a) "Free collector" is not a Java term.
   - (b) "Dust collector" is not a Java term.
   - (c) "Memory manager" is a general idea, but the Java component that frees object memory is named the garbage collector.

   **Remember for the exam:**
   - `System.gc()` or `Runtime.getRuntime().gc()` only *requests* garbage collection; it is not guaranteed to run.
   - An object becomes eligible for GC when it has no references, e.g. after `obj = null;`.
   - `finalize()` was called before an object was collected (now deprecated).
   - Objects live on the heap; local variables and method calls live on the stack.

   </blockquote>
   </details>

2. **Which keyword among the following can be used to declare an array of objects in java?** *[nipu bhai mcq 86]*  
   (a) new  
   (b) create  
   (c) allocate  
   (d) arr

   answer: a — new  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) new.** In Java, an array — including an array of objects — is created with the `new` keyword.

   An array of objects is really an array of **references** (addresses that point to objects). Creating it is a two-step job:

   ```java
   Student[] arr = new Student[3];   // step 1: array of 3 references, all null
   arr[0] = new Student();           // step 2: create each object
   ```

   After the first line the array exists, but every slot holds `null`. Each object must be created separately with `new`, otherwise using `arr[0].name` throws a `NullPointerException`.

   **Why the other options are wrong:**
   - (b) `create` is not a Java keyword.
   - (c) `allocate` is not a Java keyword.
   - (d) `arr` is just a variable name, not a keyword.

   **Remember for the exam:**
   - Default values in a new array: `0` for numbers, `false` for boolean, `'\u0000'` for char, `null` for objects.
   - `arr.length` (a field, no brackets) gives the size of an array; `str.length()` (a method) gives the size of a String.
   - Arrays in Java are objects and live on the heap.
   - A short form also works: `int[] a = {1, 2, 3};` (no `new` needed in a declaration).

   </blockquote>
   </details>

3. **Which of the following is a feature of Java?** *[nipu bhai mcq 298]*  
   (a) Platform dependent  
   (b) Simple  
   (c) Hardware dependent  
   (d) Low security

   answer: b — Simple  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Simple.** Simplicity is one of Java's official features: its syntax is close to C/C++ but it removes hard parts such as explicit pointers and operator overloading.

   Java was designed to be easy to learn. It drops confusing C++ features like pointer arithmetic, multiple inheritance of classes, operator overloading and manual memory freeing. The garbage collector handles memory for you. This makes Java programs simpler to write and read.

   **Why the other options are wrong:**
   - (a) Java is platform **independent**, not dependent: compiled bytecode runs on any system with a JVM.
   - (c) Java is not tied to any hardware; the JVM hides the hardware details.
   - (d) Java is known for **high** security: no explicit pointers, bytecode verification and running inside the JVM.

   **Remember for the exam — Java's main features:**
   - Simple
   - Object-oriented
   - Platform independent and portable ("Write Once, Run Anywhere")
   - Secure and robust (strong type checking, exception handling, garbage collection)
   - Multithreaded
   - Interpreted, with high performance through the JIT (Just-In-Time) compiler
   - Distributed (built-in networking support, RMI)
   - Dynamic (classes are loaded at run time)

   </blockquote>
   </details>

4. **Java is called platform independent because of:** *[nipu bhai mcq 298]*  
   (a) Compiler  
   (b) Interpreter  
   (c) JVM (Java Virtual Machine)  
   (d) Operating System

   answer: c — JVM (Java Virtual Machine)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) JVM (Java Virtual Machine).** Java code is compiled into bytecode, and every platform has its own JVM that runs this same bytecode, so one program runs everywhere.

   The Java compiler (`javac`) does not turn source code into machine code for one processor. It turns it into **bytecode**, a middle-level code stored in `.class` files. Bytecode is the same on every system. A **JVM** is a program that understands bytecode and turns it into the machine code of the system it is on. There is a separate JVM for Windows, Linux, macOS and so on. So the bytecode is platform independent, while the JVM itself is platform dependent. This is the idea behind "Write Once, Run Anywhere" (WORA).

   ![Flow from Java source code through the Java compiler to Java bytecode, which is then run by the Java interpreter or turned into machine code by the bytecode compiler](images/oop-java-platform-independent-bytecode-flow.png)
   *Figure: How Java source code becomes bytecode that any JVM can run. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) The compiler only produces bytecode; it alone does not make the program run on many systems.
   - (b) The interpreter is one part inside the JVM, not the whole reason.
   - (d) Java is independent *of* the operating system, so the OS cannot be the reason.

   **Remember for the exam:**
   - JDK = JRE + development tools (javac, javadoc, jdb).
   - JRE = JVM + class libraries (needed to *run* Java).
   - JVM = runs bytecode; contains class loader, bytecode verifier, interpreter and JIT compiler.
   - Bytecode: platform independent; JVM: platform dependent.

   </blockquote>
   </details>

5. **Java source code is compiled into:** *[nipu bhai mcq 298]*  
   (a) Machine code  
   (b) Bytecode  
   (c) Assembly code  
   (d) Object code

   answer: b — Bytecode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Bytecode.** The Java compiler `javac` turns `.java` source code into bytecode, stored in `.class` files, which the JVM then runs.

   Bytecode is an instruction set for the Java Virtual Machine, not for any real processor. Because it is not tied to one CPU or operating system, the same `.class` file can run on any machine that has a JVM. At run time, the JVM either interprets the bytecode line by line or uses the **JIT (Just-In-Time) compiler** to turn frequently used parts into native machine code for speed.

   ```text
   Hello.java  --javac-->  Hello.class (bytecode)  --JVM-->  machine code
   ```

   **Why the other options are wrong:**
   - (a) Machine code is produced later by the JVM (JIT), not by `javac`.
   - (c) Assembly code is a low-level human-readable form for a specific CPU; Java does not compile to it.
   - (d) Object code is the machine-level output of a C/C++ compiler before linking; Java does not produce it.

   **Remember for the exam:**
   - Compile command: `javac Hello.java`; run command: `java Hello`.
   - One `.class` file is created for each class in the source file.
   - The **bytecode verifier** checks the bytecode for safety before it runs.
   - C/C++: source → object code → executable (platform dependent).
   - Java: source → bytecode → JVM (platform independent).

   </blockquote>
   </details>

6. **Which feature of Java allows multiple tasks to run simultaneously?** *[nipu bhai mcq 298]*  
   (a) Secure  
   (b) Robust  
   (c) Multithreaded  
   (d) Portable

   answer: c — Multithreaded  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Multithreaded.** Java's multithreading feature lets one program run several tasks, called threads, at the same time.

   A **thread** is the smallest unit of execution inside a program (a lightweight sub-process). Java has built-in support for threads, so one program can, for example, download a file in one thread while it keeps the user interface responsive in another. Threads of the same program share the same memory, which makes switching between them cheap and uses the CPU better.

   ```java
   class MyThread extends Thread {
       public void run() { System.out.println("Running"); }
   }
   new MyThread().start();   // start() creates a new thread and calls run()
   ```

   **Why the other options are wrong:**
   - (a) Secure means Java protects the system (no explicit pointers, bytecode verification); it is not about running tasks together.
   - (b) Robust means Java is reliable, with strong type checking, exception handling and garbage collection.
   - (d) Portable means the same program runs on different platforms.

   **Remember for the exam:**
   - Two ways to create a thread: **extend `Thread`** or **implement `Runnable`**.
   - Call `start()`, not `run()`, to begin a new thread; calling `run()` directly runs it in the current thread.
   - Thread states: New, Runnable, Blocked/Waiting, Timed Waiting, Terminated.
   - The `synchronized` keyword stops two threads from changing shared data at the same time.

   </blockquote>
   </details>

7. **Which Java feature allows programs to run on different machines without modification?** *[nipu bhai mcq 298]*  
   (a) Simple  
   (b) Dynamic  
   (c) Platform Independent  
   (d) Distributed

   answer: c — Platform Independent  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Platform Independent.** Because Java is compiled into bytecode that any JVM can run, the same program runs on Windows, Linux or macOS without changing the code.

   A **platform** is the hardware plus the operating system. A C program compiled on Windows gives a Windows-only executable. A Java program compiled once gives bytecode, and each platform's JVM translates that bytecode into its own machine code. That is why Java's slogan is "Write Once, Run Anywhere" (WORA).

   **Why the other options are wrong:**
   - (a) Simple means Java is easy to learn and use; it says nothing about running on different machines.
   - (b) Dynamic means Java loads classes and links code at run time when they are needed.
   - (d) Distributed means Java has built-in support for networking and programs spread across many computers (e.g. RMI).

   **Remember for the exam:**
   - Platform independence comes from **bytecode + JVM**.
   - Java (the bytecode) is platform independent, but the **JVM is platform dependent**.
   - *Portable* is a close cousin: Java fixes the size of data types (e.g. `int` is always 32 bits), so results are the same everywhere.
   - C and C++ are platform dependent; their compiled output runs only on the platform it was built for.

   </blockquote>
   </details>

8. **Which keyword is used to create an object in Java?** *[nipu bhai mcq 298]*  
   (a) class  
   (b) object  
   (c) new  
   (d) create

   answer: c — new  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) new.** The `new` keyword creates an object in Java: it reserves memory for the object on the heap and calls the class's constructor.

   ```java
   Car c = new Car();
   ```

   This line does three things. It declares a reference variable `c` of type `Car`. It uses `new` to give memory for a new `Car` object on the heap. Then it runs the `Car()` constructor to set up the object, and stores the object's reference in `c`.

   **Why the other options are wrong:**
   - (a) `class` is used to *define* a class, not to create an object from it.
   - (b) `object` is not a Java keyword (`Object` with a capital O is the root class of all classes).
   - (d) `create` is not a Java keyword.

   **Remember for the exam:**
   - Other ways to make an object: `clone()`, reflection (`newInstance()`), and deserialization.
   - If you write no constructor, Java gives a **default constructor** with no parameters.
   - `new` returns a reference to the object, not the object itself.
   - An object with no references left is removed by the garbage collector.

   </blockquote>
   </details>

9. **Which keyword refers to the current object?** *[nipu bhai mcq 317]*  
   (a) super  
   (b) static  
   (c) this  
   (d) final

   answer: c — this  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) this.** `this` is a reference variable that points to the current object — the object whose method or constructor is running right now.

   The most common use of `this` is to tell apart an instance variable from a parameter with the same name:

   ```java
   class Student {
       int id;
       Student(int id) {
           this.id = id;   // this.id = field, id = parameter
       }
   }
   ```

   **Why the other options are wrong:**
   - (a) `super` refers to the parent (super) class object, used to call the parent's methods or constructor.
   - (b) `static` makes a member belong to the class itself, not to any object.
   - (d) `final` makes a variable constant, a method non-overridable, or a class non-inheritable.

   **Remember for the exam:**

   | Use | `this` | `super` |
   |---|---|---|
   | Refers to | current object | parent class part of the object |
   | Call constructor | `this()` — same class | `super()` — parent class |
   | Rule | must be the first statement in a constructor | must be the first statement in a constructor |

   - `this` cannot be used inside a **static** method, because a static method has no current object.
   - `this` can be passed as an argument or returned from a method.

   </blockquote>
   </details>

10. **Which keyword is used to create an object in Java?** *[nipu bhai mcq 317]*  
   (a) class  
   (b) new  
   (c) object  
   (d) create

   answer: b — new  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) new.** In Java, an object is created with the `new` keyword, which gives memory on the heap and calls the constructor.

   ```java
   Book b = new Book("Java");
   ```

   Here `new Book("Java")` builds a new `Book` object and runs the constructor that takes a `String`. The reference to the new object is stored in the variable `b`. Without `new`, `Book b;` only declares a reference; no object exists yet, so `b` is `null` (for a field) or unusable (for a local variable).

   **Why the other options are wrong:**
   - (a) `class` defines a new class; it does not create objects.
   - (c) `object` is not a keyword in Java.
   - (d) `create` is not a keyword in Java.

   **Remember for the exam:**
   - `new` is used for both objects (`new Car()`) and arrays (`new int[5]`).
   - A **constructor** has the same name as the class and no return type, not even `void`.
   - Objects are stored on the **heap**; the reference variable is stored on the **stack** (if local).
   - In C++, `new` also exists and returns a pointer; memory must be freed with `delete`.

   </blockquote>
   </details>

11. **Which of the following cannot be declared static?** *[nipu bhai mcq 317]*  
   (a) Method  
   (b) Variable  
   (c) Constructor  
   (d) Block

   answer: c — Constructor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Constructor.** A constructor cannot be declared `static` in Java. Writing `static Car() { }` gives the compile error "modifier static not allowed here".

   The job of a constructor is to set up a *new object*. The keyword `static` means "belongs to the class, not to any object". These two ideas clash: a static member runs without any object, but a constructor exists only to build one. A constructor also needs `this` and must be able to call the parent constructor with `super()`, which a static context cannot do.

   **Why the other options are wrong:**
   - (a) A static method belongs to the class and is called with the class name, e.g. `Math.max(2, 3)`.
   - (b) A static variable is shared by all objects of the class, e.g. a counter of objects created.
   - (d) A static block runs once when the class is loaded, often to set up static variables.

   **Remember for the exam:**
   - A constructor also cannot be `final`, `abstract` or `synchronized`. It can be `public`, `protected`, default or `private`.
   - Static methods cannot use `this` or `super`, and cannot directly use non-static members.
   - Static methods cannot be overridden (they are hidden instead).
   - Order when a class is first used: static blocks (once) → instance blocks → constructor (for every object).

   </blockquote>
   </details>

12. **Which method is used to compare two objects for equality?** *[nipu bhai mcq 318]*  
   (a) compare()  
   (b) equals()  
   (c) hashCode()  
   (d) toString()

   answer: b — equals()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) equals().** `equals()` is the method used to check whether two objects are equal in content (logical equality).

   Every Java class inherits `equals()` from the `Object` class. By default it behaves like `==` (it checks if both references point to the same object). Classes such as `String` and `Integer` *override* it so that it compares the actual values. Your own classes can override it too.

   ```java
   String a = new String("hi");
   String b = new String("hi");
   a == b        // false: two different objects
   a.equals(b)   // true: same content
   ```

   **Why the other options are wrong:**
   - (a) `compare()` belongs to the `Comparator` interface and returns a number (negative, zero or positive) for sorting.
   - (c) `hashCode()` returns an integer hash value used by hash-based collections like `HashMap`; it does not test equality by itself.
   - (d) `toString()` returns a text form of the object.

   **Remember for the exam:**
   - `==` compares **references** (memory addresses) for objects; `equals()` compares **content** (when overridden).
   - If you override `equals()`, also override `hashCode()`: equal objects must have equal hash codes.
   - `equalsIgnoreCase()` compares two Strings ignoring upper/lower case.
   - `compareTo()` (from `Comparable`) gives an order: 0 means equal.

   </blockquote>
   </details>

13. **Which primitive type could be promoted to another type?** *[nipu bhai mcq clouditorg exam]*  
   (a) long  
   (b) double  
   (c) int  
   (d) none of the above

   answer: c — int  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) int.** `int` can be promoted (widened) to `long`, `float` or `double`, so it is the type the question expects.

   **Type promotion** (also called *widening* or *implicit conversion*) means Java automatically changes a smaller type into a larger type, with no cast needed, because no value is lost in range. The widening path for numbers is:

   ```text
   byte -> short -> int -> long -> float -> double
                   char -> int
   ```

   So `int` can go to `long`, `float` or `double`. Java also promotes `byte`, `short` and `char` to `int` in every arithmetic expression.

   **Why the other options are wrong:**
   - (b) `double` is the widest primitive type, so there is nothing larger to promote it to.
   - (a) `long` can also be widened to `float` or `double`, so the question is loosely worded; but the standard textbook answer is `int`.
   - (d) Option (c) is correct, so "none of the above" is wrong.

   **Remember for the exam:**
   - Widening (small → large) is automatic; narrowing (large → small, e.g. `double` → `int`) needs an explicit cast: `int x = (int) 3.7;` gives `3`.
   - In `byte b = 10; b = b + 1;` the result `b + 1` is an `int`, so it gives a compile error without a cast.
   - `int` → `float` and `long` → `float`/`double` can lose precision, even though they are widening.
   - `boolean` can never be converted to or from any number type.

   </blockquote>
   </details>

14. **The keyword used at method declaration to specify the method returns nothing is** *[nipu bhai mcq clouditorg exam]*  
   (a) int  
   (b) boolean  
   (c) static  
   (d) void

   answer: d — void  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) void.** The return type `void` tells the compiler that a method returns no value.

   Every Java method declaration names a return type before the method name. If the method only does some work (like printing) and gives nothing back, its return type is `void`.

   ```java
   void greet() {
       System.out.println("Hello");   // no return value
   }
   int add(int a, int b) {
       return a + b;                  // returns an int
   }
   ```

   A `void` method may still use a bare `return;` to stop early, but it cannot return a value.

   **Why the other options are wrong:**
   - (a) `int` means the method returns a whole number.
   - (b) `boolean` means the method returns `true` or `false`.
   - (c) `static` is not a return type; it makes the method belong to the class instead of an object.

   **Remember for the exam:**
   - `public static void main(String[] args)` — `main` is `void` because it returns nothing to the JVM.
   - Constructors have **no** return type at all, not even `void`. Adding `void` turns it into an ordinary method.
   - A non-void method must return a value on every path, or the code does not compile.

   </blockquote>
   </details>

15. **Any field declared with keyword ___ is constant.** *[nipu bhai mcq clouditorg exam]*  
   (a) constant  
   (b) static  
   (c) const  
   (d) final

   answer: d — final  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) final.** In Java, a variable declared with `final` gets its value only once and cannot be changed after that, so it acts as a constant.

   ```java
   final double PI = 3.14159;
   PI = 3.0;   // compile error: cannot assign a value to final variable
   ```

   A class-wide constant is usually written as `static final`, e.g. `static final int MAX = 100;`. By convention, constant names are in UPPER_CASE.

   **Why the other options are wrong:**
   - (a) `constant` is not a Java keyword.
   - (b) `static` makes a field shared by all objects of the class, but the value can still change.
   - (c) `const` is a *reserved* word in Java but it is not used for anything; using it gives a compile error. (In C/C++ `const` does make constants.)

   **Remember for the exam:**

   | `final` on | Meaning |
   |---|---|
   | variable | value cannot change (constant) |
   | method | cannot be overridden |
   | class | cannot be inherited (e.g. `String`) |

   - A `final` variable not set at declaration (a *blank final*) must be set in the constructor.
   - `const` and `goto` are reserved but unused keywords in Java.
   - For a `final` object reference, the reference cannot change, but the object's fields still can.

   </blockquote>
   </details>

16. **For int[] array={7,2,12,9,3,10,11,8,3}; expression result is** *[nipu bhai mcq clouditorg exam]*  
   (a) 18  
   (b) 3  
   (c) 5  
   (d) 12

   answer: a — 18  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Given answer: (a) 18.** The question is incomplete: the expression to evaluate was lost from the source, so this answer cannot be checked. The book's key is kept.

   The array is:

   ```java
   int[] array = {7, 2, 12, 9, 3, 10, 11, 8, 3};
   ```

   Java arrays start at index 0, so the elements sit like this:

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
   |---|---|---|---|---|---|---|---|---|---|
   | Value | 7 | 2 | 12 | 9 | 3 | 10 | 11 | 8 | 3 |

   Some expressions that give 18 with this array: `array[0] + array[6]` (7 + 11), `array[3] * array[1]` (9 × 2), `array[2] + array[4] + array[8]` (12 + 3 + 3). Without the original expression we cannot tell which one was asked.

   **How to solve this kind of question:**
   - Step 1: write the index under every element, starting from 0.
   - Step 2: for a nested index like `array[array[1]]`, solve the inside first: `array[1]` is 2, so it becomes `array[2]`, which is 12.
   - Step 3: apply the operators in normal precedence order (`*`, `/`, `%` before `+`, `-`).

   **Remember for the exam:**
   - `array.length` here is 9; the last index is `length - 1` = 8.
   - `array[9]` throws `ArrayIndexOutOfBoundsException` at run time.
   - `length` is a field for arrays (no brackets), but `length()` is a method for Strings.

   </blockquote>
   </details>

17. **To check if two strings str1 and str2 have same value, use** *[nipu bhai mcq clouditorg exam]*  
   (a) s1=s2  
   (b) s1==s2  
   (c) str1.equals(str2)  
   (d) None of the above

   answer: c — str1.equals(str2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) str1.equals(str2).** `equals()` compares the actual characters of two Strings, which is what "same value" means.

   In Java, a `String` is an object. The `==` operator checks whether two references point to the **same object in memory**, not whether the text is the same. Two different String objects can hold the same text, so `==` may give `false` even when the values match. `equals()` is overridden in the `String` class to compare the characters one by one.

   ```java
   String s1 = "Java";
   String s2 = new String("Java");
   s1 == s2        // false: different objects
   s1.equals(s2)   // true: same text
   ```

   **Why the other options are wrong:**
   - (a) `s1=s2` is an assignment, not a comparison. It also uses the wrong variable names (`s1`, `s2` instead of `str1`, `str2`).
   - (b) `s1==s2` compares references, not values, so it is not reliable for Strings.
   - (d) Option (c) is correct, so "None of the above" is wrong.

   **Remember for the exam:**
   - String literals like `"Java"` are stored in the **String constant pool**, so two equal literals share one object and `==` is `true` for them; `new String("Java")` always makes a new object.
   - `equalsIgnoreCase()` ignores case: `"JAVA".equalsIgnoreCase("java")` is `true`.
   - `compareTo()` returns 0 when two Strings are equal, a negative or positive number otherwise.
   - Strings are **immutable**: once created, their content cannot change.

   </blockquote>
   </details>

18. **Parameter list in method header and method call arguments must agree in** *[nipu bhai mcq clouditorg exam]*  
   (a) number  
   (b) type  
   (c) order  
   (d) All the above

   answer: d — All the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All the above.** The arguments in a method call must match the parameter list in the method header in number, in type and in order.

   When you call a method, Java pairs the first argument with the first parameter, the second with the second, and so on.

   - **Number:** if the method has 2 parameters, the call must pass 2 arguments.
   - **Type:** each argument must be the same type as its parameter, or a type that can be widened to it automatically (an `int` can go to a `double` parameter).
   - **Order:** the types must come in the same order.

   ```java
   void show(String name, int age) { }
   show("Rahim", 25);   // OK
   show(25, "Rahim");   // error: wrong order
   show("Rahim");       // error: wrong number
   ```

   **Why the other options are wrong:**
   - (a), (b), (c) Each one alone is not enough; all three must match together, so picking only one is incomplete.

   **Remember for the exam:**
   - The method name plus its parameter list (number, type, order) is called the **method signature**. The return type is *not* part of it.
   - **Method overloading** means same name, different parameter lists; it is compile-time polymorphism.
   - Java passes every argument **by value** (for objects, the reference is copied).
   - Varargs (`int... nums`) let a method accept any number of arguments of one type.

   </blockquote>
   </details>

19. **Java primitive type with largest integer range is** *[nipu bhai mcq clouditorg exam]*  
   (a) byte  
   (b) int  
   (c) short  
   (d) long

   answer: d — long  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) long.** `long` is a 64-bit integer type, the widest of Java's integer types, so it has the largest range.

   Java has four integer types. The more bits a type uses, the larger the numbers it can hold. In Java these sizes are fixed on every platform, which helps make Java portable.

   | Type | Size | Range |
   |---|---|---|
   | byte | 8 bits (1 byte) | −128 to 127 |
   | short | 16 bits (2 bytes) | −32,768 to 32,767 |
   | int | 32 bits (4 bytes) | about −2.1 billion to 2.1 billion |
   | long | 64 bits (8 bytes) | −2^63 to 2^63 − 1 |

   **Why the other options are wrong:**
   - (a) `byte` is the smallest integer type (8 bits).
   - (b) `int` uses 32 bits, half of `long`.
   - (c) `short` uses only 16 bits.

   **Remember for the exam:**
   - Order of range: `long > int > short > byte`.
   - A long literal needs an `L` suffix if it is too big for `int`: `long big = 9000000000L;`.
   - Default type of a whole-number literal is `int`; of a decimal literal is `double`.
   - `char` is 16-bit **unsigned** (0 to 65,535); `float` is 32-bit and `double` is 64-bit decimal types.
   - For numbers even bigger than `long`, use the `BigInteger` class.

   </blockquote>
   </details>

## Polymorphism & Overloading (19)

1. **Use of pointers or reference to an abstract class gives rise to which among the following feature?** *[nipu bhai mcq 76]*  
   (a) Static Polymorphism  
   (b) Runtime polymorphism  
   (c) Compile time Polymorphism  
   (d) Polymorphism within methods

   answer: b — Runtime polymorphism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Runtime polymorphism.** When a virtual function is called through a pointer or reference of an abstract base class, the actual function to run is chosen at run time, based on the real object.

   An **abstract class** in C++ is a class with at least one **pure virtual function** (`virtual void draw() = 0;`). You cannot create an object of it, but you can create a pointer or reference to it. That pointer can point to any derived-class object. When you call a virtual function through it, C++ uses *late binding* (also called dynamic binding): it looks at the real object at run time and calls that object's version.

   ```cpp
   class Shape { public: virtual void draw() = 0; };
   class Circle : public Shape { public: void draw() { cout << "Circle"; } };

   Shape *s = new Circle();
   s->draw();   // prints "Circle", decided at run time
   ```

   **Why the other options are wrong:**
   - (a) Static polymorphism is decided at compile time; base-class pointers to virtual functions are not.
   - (c) Compile-time polymorphism is the same thing as static polymorphism (overloading, templates).
   - (d) "Polymorphism within methods" is not a standard type of polymorphism.

   **Remember for the exam:**

   | Compile-time (static, early binding) | Runtime (dynamic, late binding) |
   |---|---|
   | Function overloading | Function overriding |
   | Operator overloading | Virtual functions |
   | Templates | Base pointer/reference to derived object |

   - C++ uses a **vtable** (virtual table) to find the right function at run time.

   </blockquote>
   </details>

2. **Which OOP concept allows creating multiple functions with the same name but different parameters?** *[nipu bhai mcq 83]*  
   (a) Inheritance  
   (b) Polymorphism  
   (c) Encapsulation  
   (d) Abstraction

   answer: b — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Polymorphism.** Writing several functions with the same name but different parameters is *function overloading*, which is a form of compile-time polymorphism.

   **Polymorphism** means "many forms": one name can behave in different ways. With overloading, the compiler looks at the number, types and order of the arguments in each call and picks the matching function before the program runs.

   ```java
   int add(int a, int b)          { return a + b; }
   double add(double a, double b) { return a + b; }
   int add(int a, int b, int c)   { return a + b + c; }
   ```

   Here one name, `add`, has three forms.

   **Why the other options are wrong:**
   - (a) Inheritance lets a child class reuse the fields and methods of a parent class.
   - (c) Encapsulation wraps data and methods together in a class and hides the data with access control.
   - (d) Abstraction shows only the essential features and hides the inside details.

   **Remember for the exam:**

   | Overloading | Overriding |
   |---|---|
   | Same name, different parameters | Same name and same parameters |
   | Same class (usually) | Parent and child classes |
   | Compile-time polymorphism | Runtime polymorphism |
   | Return type alone cannot differ | Return type same (or covariant) |

   - Changing **only the return type** is not overloading; it gives a compile error.

   </blockquote>
   </details>

3. **Which feature of OOP is exhibited by the function overriding?** *[nipu bhai mcq 306]*  
   (a) Polymorphism  
   (b) Encapsulation  
   (c) Abstraction  
   (d) Inheritance

   answer: a — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Polymorphism.** Function overriding lets one function name give different behaviour in different classes, and that is exactly what polymorphism means.

   *Function overriding* happens when a child class writes its own version of a function that it already got from its parent class. The name, parameters and return type stay the same; only the body changes. When you call the function on an object, the version that runs depends on the real type of the object. So one call such as `shape.draw()` can draw a circle or a square. "One name, many behaviours" is *polymorphism* (Greek: "many forms").

   Why the other options are wrong:
   - **(b) Encapsulation** wraps data and methods together and hides the data. It is not about choosing between versions of a function.
   - **(c) Abstraction** hides the inner details and shows only what is needed.
   - **(d) Inheritance** is needed *before* you can override (the child must inherit the function first), but the feature shown by overriding itself is polymorphism.

   **Remember for the exam**
   - Overriding = same signature in parent and child → **runtime** polymorphism (dynamic / late binding).
   - Overloading = same name, different parameter list in the same class → **compile-time** polymorphism (static / early binding).
   - In C++ overriding works through `virtual` functions; in Java every non-static, non-final, non-private method can be overridden.
   - Four pillars of OOP: Encapsulation, Abstraction, Inheritance, Polymorphism.

   </blockquote>
   </details>

4. **Which of these keywords can be used to prevent Method overriding?** *[nipu bhai mcq 310]*  
   (a) static  
   (b) constant  
   (c) protected  
   (d) final

   answer: d — final  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) final.** In Java, a method marked `final` cannot be overridden by any subclass.

   The keyword `final` means "this cannot be changed any more". When it is put on a method, a child class is not allowed to write its own version of that method. If it tries, the compiler stops with an error like `overridden method is final`. Programmers use this to lock a method whose behaviour must stay the same in every subclass.

   ```java
   class Parent {
       final void show() { System.out.println("Parent"); }
   }
   class Child extends Parent {
       void show() { }   // compile-time error: cannot override final method
   }
   ```

   Why the other options are wrong:
   - **(a) static** – a static method belongs to the class, not to objects. A child can declare a static method with the same signature, but that is *method hiding*, not overriding. `final` is the keyword made to block overriding.
   - **(b) constant** – there is no `constant` keyword in Java (`const` is reserved but unused).
   - **(c) protected** – it is an access modifier; a protected method can still be overridden by a subclass.

   **Remember for the exam**
   - `final` variable → value cannot change (a constant).
   - `final` method → cannot be overridden.
   - `final` class → cannot be inherited (e.g. `String`).
   - `private` and `static` methods are also not overridden (private is not inherited; static is hidden).
   - C++11 also has a `final` specifier for virtual functions and classes.

   </blockquote>
   </details>

5. **Which concept of OOP allows using the same function name for different purposes?** *[nipu bhai mcq 316]*  
   (a) Inheritance  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Abstraction

   answer: c — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Polymorphism.** Polymorphism lets the same function name do different jobs in different situations.

   *Polymorphism* means "many forms". In OOP, it lets one name stand for several actions. For example, `add(int, int)` and `add(double, double)` share the name `add` but work on different data (this is *overloading*). Or `sound()` prints "Bark" for a `Dog` and "Meow" for a `Cat` (this is *overriding*). In both cases the same name is used for different purposes.

   Why the other options are wrong:
   - **(a) Inheritance** lets a child class reuse the members of a parent class.
   - **(b) Encapsulation** bundles data with the methods that use it and hides the data.
   - **(d) Abstraction** shows only the essential features and hides the details.

   **Remember for the exam**
   - Two kinds of polymorphism:
     - Compile-time (static): function overloading, operator overloading, templates.
     - Runtime (dynamic): function overriding using virtual functions (C++) or overridden methods (Java).
   - "One interface, many methods" is the classic one-line definition of polymorphism.
   - Java does not support user-defined operator overloading; C++ does.

   </blockquote>
   </details>

6. **What is method overloading?** *[nipu bhai mcq 316]*  
   (a) Same method name with same parameters  
   (b) Same method name with different parameters  
   (c) Different method name with same parameters  
   (d) Method inside another method

   answer: b — Same method name with different parameters  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Same method name with different parameters.** Method overloading means one class has two or more methods with the same name but different parameter lists.

   The parameter list can differ in three ways: the **number** of parameters, their **types**, or their **order**. The compiler looks at the arguments you pass and picks the matching method. Because this choice is made while compiling, overloading is *compile-time polymorphism*.

   ```java
   class Calc {
       int add(int a, int b)          { return a + b; }
       int add(int a, int b, int c)   { return a + b + c; }  // different number
       double add(double a, double b) { return a + b; }      // different types
   }
   ```

   Why the other options are wrong:
   - **(a) Same name with same parameters** – inside one class this is a duplicate definition and gives a compile error. (Same name and same parameters in a *child* class is overriding, not overloading.)
   - **(c) Different name with same parameters** – these are just two separate methods; nothing is overloaded.
   - **(d) Method inside another method** – that is a nested or local function, which Java does not allow directly.

   **Remember for the exam**
   - Changing **only the return type** is NOT overloading – it is a compile error.
   - Constructors can be overloaded too (constructor overloading).
   - Overloading → same class, compile time. Overriding → parent/child classes, run time.
   - In Java, `static` and `final` methods can be overloaded, but they cannot be overridden.

   </blockquote>
   </details>

7. **Which of these is achieved using method overriding?** *[nipu bhai mcq 316]*  
   (a) Compile-time polymorphism  
   (b) Runtime polymorphism  
   (c) Encapsulation  
   (d) Data hiding

   answer: b — Runtime polymorphism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Runtime polymorphism.** With method overriding, the method that runs is chosen while the program runs, based on the actual object.

   When a parent reference points to a child object, for example `Animal a = new Dog();`, the call `a.sound()` runs `Dog`'s version, not `Animal`'s. The compiler only knows that `a` is an `Animal`. The real object type (`Dog`) is known only at run time, so the decision is made then. This is called *runtime polymorphism* (also *dynamic polymorphism* or *dynamic method dispatch*).

   Why the other options are wrong:
   - **(a) Compile-time polymorphism** comes from overloading (and operator overloading / templates), where the compiler picks the method from the argument types.
   - **(c) Encapsulation** is about bundling data and methods and hiding data; overriding does not provide it.
   - **(d) Data hiding** is done with access modifiers such as `private`; it is part of encapsulation, not overriding.

   **Remember for the exam**

   | Feature | Compile-time polymorphism | Runtime polymorphism |
   |---|---|---|
   | Other names | Static polymorphism, early binding | Dynamic polymorphism, late binding |
   | Decided by | Compiler | JVM / program at run time |
   | Achieved by | Function overloading, operator overloading, templates | Function (method) overriding, virtual functions |
   | Needs inheritance? | No | Yes |
   | Speed | Faster (no lookup at run time) | Slightly slower (lookup at run time) |

   - Rules for overriding in Java: same name, same parameters, return type same or a subtype (covariant), access must not be more restrictive.
   - `@Override` annotation asks the compiler to check that you really are overriding.

   </blockquote>
   </details>

8. **Which of these is an example of runtime polymorphism?** *[nipu bhai mcq 317]*  
   (a) Method overloading  
   (b) Method overriding  
   (c) Constructor overloading  
   (d) Operator overloading

   answer: b — Method overriding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Method overriding.** Method overriding is resolved at run time by looking at the real object, so it is runtime polymorphism.

   In *runtime polymorphism*, the program decides which method body to run only when the call actually happens. This works through *dynamic dispatch*: the call goes to the version that belongs to the object's actual class. In C++ you get this by declaring the base function `virtual`; in Java, normal instance methods behave this way automatically.

   ![Tree diagram: Polymorphism splits into Compile Time (Function Overloading, Operator Overloading) and Run Time (Function Overriding, implemented using virtual functions)](images/oop-polymorphism-compile-time-vs-runtime.webp)
   *Figure: Types of polymorphism in C++. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Method overloading** – the compiler picks the method from the argument list, so it is compile-time.
   - **(c) Constructor overloading** – just overloading applied to constructors; also decided at compile time.
   - **(d) Operator overloading** – giving `+`, `==` etc. a new meaning for a class; the compiler resolves it, so it is compile-time.

   **Remember for the exam**
   - Runtime polymorphism needs three things: inheritance, overriding, and a base-class reference/pointer pointing to a derived object.
   - Compile-time polymorphism = overloading (function, constructor, operator) + templates/generics.
   - Synonyms: runtime = dynamic = late binding; compile-time = static = early binding.

   </blockquote>
   </details>

9. **Which binding is used in method overriding?** *[nipu bhai mcq 317]*  
   (a) Static binding  
   (b) Dynamic binding  
   (c) Compile-time binding  
   (d) Early binding

   answer: b — Dynamic binding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Dynamic binding.** For an overridden method, the call is linked to the method body at run time, from the real type of the object. That is dynamic (late) binding.

   *Binding* means connecting a function call to the function body that will run. If this link is made by the compiler, it is *static* (early) binding. If it is made while the program runs, it is *dynamic* (late) binding. With overriding, a base-class pointer may point to any derived object, so the compiler cannot know which body to use. In C++ the object carries a hidden pointer (`vptr`) to a table of function addresses (`vtable`), and the right function is looked up through it at run time.

   ![Diagram: an array of base-class pointers, each pointing to an actual object (Manager, Engineer) whose vptr points to its own vtable of overridden function addresses](images/oop-virtual-function-vtable-dynamic-binding.webp)
   *Figure: Each object's vptr leads to its class's vtable, so the overridden function is found at run time. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Static binding** – done at compile time; used for overloaded, static, private and final methods.
   - **(c) Compile-time binding** – another name for static binding.
   - **(d) Early binding** – also another name for static binding.

   **Remember for the exam**
   - Static = early = compile-time binding → overloading, `static`, `private`, `final` methods (Java), non-virtual functions (C++).
   - Dynamic = late = runtime binding → overriding, `virtual` functions.
   - In C++, a function is late-bound only if it is `virtual` **and** called through a pointer or reference.
   - vtable = one per class; vptr = one per object.

   </blockquote>
   </details>

10. **Which concept allows object to take many forms?** *[nipu bhai mcq 318]*  
   (a) Inheritance  
   (b) Abstraction  
   (c) Polymorphism  
   (d) Encapsulation

   answer: c — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Polymorphism.** The word comes from Greek: *poly* = many, *morph* = form. So polymorphism literally means "many forms".

   In OOP, it lets one object or one name take different forms. A `Shape` reference can hold a `Circle`, a `Square` or a `Triangle`, and calling `draw()` on it gives the right drawing for each. A real-life example: one person is a student in class, a customer in a shop and a son at home – same person, different behaviour.

   Why the other options are wrong:
   - **(a) Inheritance** – one class gets the properties of another (an "is-a" relation).
   - **(b) Abstraction** – hiding details and showing only what is essential.
   - **(d) Encapsulation** – wrapping data and code into one unit and hiding the data.

   **Remember for the exam**
   - Polymorphism = many forms; Encapsulation = data hiding / wrapping; Abstraction = hide details; Inheritance = reuse.
   - Compile-time polymorphism → overloading; runtime polymorphism → overriding.
   - Polymorphism helps write general code like `for (Shape s : shapes) s.draw();` that works for any new subclass.

   </blockquote>
   </details>

11. **Which of the following is an example of compile-time polymorphism?** *[nipu bhai mcq 318]*  
   (a) Method overriding  
   (b) Method overloading  
   (c) Interface  
   (d) Abstract class

   answer: b — Method overloading  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Method overloading.** With overloading, the compiler picks which method to call by looking at the arguments, so it is decided at compile time.

   *Compile-time polymorphism* (static polymorphism) means the call is fixed before the program runs. When you write `print(5)` and `print("hi")`, the compiler sees an `int` and a `String` and links each call to the matching `print` method. Nothing is left to decide at run time.

   Why the other options are wrong:
   - **(a) Method overriding** – decided at run time from the actual object, so it is runtime polymorphism.
   - **(c) Interface** – an interface only declares methods; classes implement them and calls through an interface reference are resolved at run time.
   - **(d) Abstract class** – also used for runtime polymorphism; its abstract methods are overridden in subclasses.

   **Remember for the exam**

   | Feature | Compile-time polymorphism | Runtime polymorphism |
   |---|---|---|
   | Other names | Static polymorphism, early binding | Dynamic polymorphism, late binding |
   | Decided by | Compiler | JVM / program at run time |
   | Achieved by | Function overloading, operator overloading, templates | Function (method) overriding, virtual functions |
   | Needs inheritance? | No | Yes |
   | Speed | Faster (no lookup at run time) | Slightly slower (lookup at run time) |

   </blockquote>
   </details>

12. **Which problem may arise if we use abstract class functions for polymorphism?** *[nipu bhai mcq 319]*  
   (a) All classes are converted as abstract class  
   (b) Derived class must be of abstract type  
   (c) All the derived classes must implement the undefined functions  
   (d) Derived classes can't redefine the function

   answer: c — All the derived classes must implement the undefined functions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) All the derived classes must implement the undefined functions.** An abstract function has no body, so every derived class that wants to create objects is forced to write a body for every such function.

   An *abstract class* declares some functions without defining them (in C++ these are *pure virtual functions*, written `virtual void f() = 0;`). This is useful for polymorphism, because the base class fixes a common interface. The drawback is that a derived class must define **all** of these functions, even the ones it does not really need. If it leaves even one undefined, the derived class itself becomes abstract and you cannot create its objects. So a class that needs only one or two of the functions still has to write all of them, which can be extra useless work.

   Why the other options are wrong:
   - **(a) All classes are converted as abstract class** – only classes that leave a pure virtual function undefined stay abstract, not all classes.
   - **(b) Derived class must be of abstract type** – false; once a derived class defines all the functions it is a normal (concrete) class.
   - **(d) Derived classes can't redefine the function** – the opposite is true; they must redefine (override) it.

   **Remember for the exam**
   - A class with at least one pure virtual function is an abstract class (C++).
   - You cannot create an object of an abstract class, but you can make pointers/references to it.
   - An abstract class can have constructors, data members and normal (defined) functions.
   - In Java, a subclass must implement all abstract methods or be declared `abstract` itself.

   </blockquote>
   </details>

13. **Function overloading is an example of:** *[nipu bhai mcq clouditorg exam]*  
   (a) Run-time polymorphism  
   (b) Compile-time polymorphism  
   (c) Encapsulation  
   (d) Inheritance

   answer: b — Compile-time polymorphism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Compile-time polymorphism.** The compiler chooses which overloaded function to call by matching the number and types of the arguments.

   *Function overloading* means several functions share one name but have different parameter lists. For `area(int r)` and `area(int l, int w)`, the call `area(5)` goes to the first and `area(4, 6)` goes to the second. This matching is finished during compilation, so it is called *compile-time* (static) polymorphism, also *early binding*.

   Why the other options are wrong:
   - **(a) Run-time polymorphism** – achieved by overriding with virtual functions, not by overloading.
   - **(c) Encapsulation** – binding data and functions into one class and hiding the data.
   - **(d) Inheritance** – one class acquiring the members of another. Overloading does not need inheritance.

   **Remember for the exam**
   - Overloading differs by number, type or order of parameters; a different return type alone is not enough.
   - C++ compilers use *name mangling* to give each overloaded function a unique internal name.
   - Compile-time polymorphism: function overloading, operator overloading, templates.
   - Runtime polymorphism: function overriding (virtual functions).

   </blockquote>
   </details>

14. **A class that contains at least one pure virtual function is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Abstract class  
   (b) Static class  
   (c) Friend class  
   (d) Final class

   answer: a — Abstract class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Abstract class.** In C++, a class that has at least one pure virtual function is an abstract class, and you cannot create objects of it.

   A *pure virtual function* is a virtual function with no body, written with `= 0`:

   ```cpp
   class Shape {
   public:
       virtual void draw() = 0;   // pure virtual function
   };
   ```

   Because `draw()` has no body, the compiler does not allow `Shape s;`. The class exists only to be inherited. A derived class such as `Circle` must define `draw()`; then `Circle` becomes a concrete class whose objects can be created.

   Why the other options are wrong:
   - **(b) Static class** – C++ has no "static class"; in C# a static class holds only static members and cannot be instantiated for a different reason.
   - **(c) Friend class** – a class allowed to access another class's private and protected members.
   - **(d) Final class** – a class that cannot be inherited (`final` in C++11 and Java), the opposite purpose of an abstract class.

   **Remember for the exam**
   - Abstract class: cannot be instantiated, but pointers and references to it are allowed.
   - It can still have constructors, data members and normal functions.
   - If a derived class does not override every pure virtual function, it also becomes abstract.
   - In Java: `abstract` keyword on the class; an interface (before Java 8) has only abstract methods.
   - A class with only pure virtual functions acts like an *interface* in C++.

   </blockquote>
   </details>

15. **An overloaded method is one that** *[nipu bhai mcq clouditorg exam]*  
   (a) same name and arguments but different return type  
   (b) different name but same arguments  
   (c) same name with different number/types of parameters  
   (d) None of the above

   answer: c — same name with different number/types of parameters  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) same name with different number/types of parameters.** An overloaded method shares its name with another method in the same class but takes a different parameter list.

   The compiler tells overloaded methods apart only by their *signature* – the method name plus the number, types and order of parameters. When you call the method, it matches your arguments to one of the signatures.

   ```java
   void show(int x)            { }
   void show(String s)         { }   // different type
   void show(int x, int y)     { }   // different number
   ```

   Why the other options are wrong:
   - **(a) same name and arguments but different return type** – the return type is not part of the signature for overloading. Two methods that differ only in return type cause a compile error, because the compiler cannot tell which one a call means.
   - **(b) different name but same arguments** – different names simply make different methods; nothing is overloaded.
   - **(d) None of the above** – wrong, since (c) is correct.

   **Remember for the exam**
   - Overloading = same name + different parameters, usually in the same class → compile-time polymorphism.
   - Overriding = same name + same parameters in a subclass → runtime polymorphism.
   - Constructors are commonly overloaded (default, parameterized, copy).
   - Return type and access modifier may differ in overloaded methods, but they alone cannot make an overload.

   </blockquote>
   </details>

16. **Which OOP feature allows the same operation to behave differently depending on the object?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Abstraction  
   (b) Inheritance  
   (c) Encapsulation  
   (d) Polymorphism

   answer: d — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Polymorphism.** Polymorphism lets one operation, such as `area()` or `speak()`, behave differently depending on which object it is called on.

   Suppose `Circle` and `Rectangle` both have an `area()` method. The same call `s.area()` uses $\pi r^2$ for a circle and $l \times w$ for a rectangle. The caller does not need to know the exact class; the object itself decides how to respond. This "one operation, many behaviours" idea is *polymorphism*, which means "many forms".

   Why the other options are wrong:
   - **(a) Abstraction** – hides internal details and exposes only the needed features.
   - **(b) Inheritance** – lets a class reuse another class's members; it makes overriding possible but is not the "different behaviour" itself.
   - **(c) Encapsulation** – bundles data and methods into one unit and hides the data.

   **Remember for the exam**
   - Compile-time polymorphism: overloading (function/operator), templates.
   - Runtime polymorphism: overriding via virtual functions / dynamic method dispatch.
   - The behaviour of a call depending on the *object* (not the argument types) is runtime polymorphism.

   </blockquote>
   </details>

17. **Which OOP feature allows the same interface/method call to behave differently for different objects?** *[nipu bhai mcq 746]*  
   (a) Encapsulation  
   (b) Inheritance  
   (c) Polymorphism  
   (d) Constructor

   answer: c — Polymorphism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Polymorphism.** One interface (the same method call) giving different behaviour for different objects is the definition of polymorphism.

   Think of a `Shape` base class with a `draw()` method, and three subclasses `Circle`, `Rectangle` and `Triangle`, each overriding `draw()`. Code like this:

   ```java
   Shape[] shapes = { new Circle(), new Rectangle(), new Triangle() };
   for (Shape s : shapes) s.draw();
   ```

   calls the same `draw()` each time, yet draws a circle, then a rectangle, then a triangle. The caller uses one interface; each object supplies its own behaviour.

   Why the other options are wrong:
   - **(a) Encapsulation** – hides data inside a class and controls access through methods.
   - **(b) Inheritance** – lets subclasses get members from a parent; it is a requirement for overriding, but not the feature asked about.
   - **(d) Constructor** – a special method that initialises a new object; not an OOP principle.

   **Remember for the exam**
   - Polymorphism = "one interface, multiple methods".
   - Runtime polymorphism needs: inheritance + overriding + parent reference to child object.
   - Benefit: new subclasses can be added without changing the calling code (open/closed principle).

   </blockquote>
   </details>

18. **Which of the following concepts means waiting until runtime to determine which function to call?** *[nipu bhai mcq 747]*  
   (a) Data hiding  
   (b) Dynamic casting  
   (c) Dynamic binding  
   (d) Dynamic loading

   answer: c — Dynamic binding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Dynamic binding.** Dynamic binding (late binding) waits until run time to decide which function body a call should run.

   *Binding* is the link between a function call and the code that runs. With dynamic binding, the program checks the actual type of the object at the moment of the call and then picks that class's function. In C++ this happens for `virtual` functions called through a base-class pointer or reference; in Java it happens for overridden instance methods.

   Why the other options are wrong:
   - **(a) Data hiding** – keeping data private so outside code cannot touch it directly.
   - **(b) Dynamic casting** – `dynamic_cast` in C++ safely converts a base pointer to a derived pointer at run time; it converts types, it does not choose which function to call.
   - **(d) Dynamic loading** – loading a library or module into memory only when the program needs it (e.g. DLLs); it is about loading code, not choosing a function.

   **Remember for the exam**
   - Dynamic = late = runtime binding → virtual functions / overriding.
   - Static = early = compile-time binding → overloading, non-virtual functions.
   - Dynamic linking (DLL / .so) and dynamic loading are OS/linker ideas, not OOP binding.
   - Dynamic binding is what makes runtime polymorphism possible.

   </blockquote>
   </details>

19. **Which of the following is a mechanism of static polymorphism?** *[nipu bhai mcq 747]*  
   (a) Operator overloading  
   (b) Function overloading  
   (c) Templates  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Operator overloading, function overloading and templates are all resolved by the compiler, so all three are mechanisms of static (compile-time) polymorphism.

   *Static polymorphism* means the compiler decides which code to use before the program runs.
   - **Function overloading**: the compiler picks the function whose parameter list matches the arguments.
   - **Operator overloading**: an operator like `+` is given a meaning for a class (`a + b` becomes `a.operator+(b)`); the compiler picks the right operator function.
   - **Templates**: one generic function or class (`template <typename T> T max(T a, T b)`) is turned by the compiler into a separate version for each type used. This is sometimes called *parametric polymorphism*.

   Since every option is a compile-time mechanism, (d) is the answer.

   Why the single options are incomplete:
   - **(a)**, **(b)** and **(c)** are each correct on their own, but choosing one would leave out the other two.

   **Remember for the exam**

   | Feature | Compile-time polymorphism | Runtime polymorphism |
   |---|---|---|
   | Other names | Static polymorphism, early binding | Dynamic polymorphism, late binding |
   | Decided by | Compiler | JVM / program at run time |
   | Achieved by | Function overloading, operator overloading, templates | Function (method) overriding, virtual functions |
   | Needs inheritance? | No | Yes |
   | Speed | Faster (no lookup at run time) | Slightly slower (lookup at run time) |

   - Virtual functions are the C++ mechanism for dynamic (runtime) polymorphism.
   - Java generics are the Java counterpart of templates (but work by type erasure).

   </blockquote>
   </details>

## Constructors & Destructors (17)

1. **If in multiple inheritance, class C inherits class B, and Class B inherits class A. In which sequence are their destructors called if an object of class C was declared?** *[nipu bhai mcq 84]*  
   (a) \~C() then \~B() then \~A()  
   (b) \~B() then \~C() then \~A()  
   (c) \~A() then \~B() then \~C()  
   (d) \~C() then \~A() then \~B()

   answer: a — \~C() then \~B() then \~A()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ~C() then ~B() then ~A().** Destructors run in the reverse order of constructors.

   This is really *multilevel* inheritance: A → B → C. When you create an object of `C`, the base parts are built first, from the top: `A()` runs, then `B()`, then `C()`. When the object is destroyed, it is taken apart in the opposite order, like removing plates from a stack: `~C()` runs first, then `~B()`, then `~A()`. This makes sense because the derived part may still use the base part, so the base must live longer.

   ```cpp
   class A { public: ~A(){ cout << "~A "; } };
   class B : public A { public: ~B(){ cout << "~B "; } };
   class C : public B { public: ~C(){ cout << "~C "; } };
   // C obj;  at end of scope prints: ~C ~B ~A
   ```

   Why the other options are wrong:
   - **(b) ~B(), ~C(), ~A()** – the most-derived class (C) must be destroyed first, not B.
   - **(c) ~A(), ~B(), ~C()** – this is the constructor order, not the destructor order.
   - **(d) ~C(), ~A(), ~B()** – B is between C and A, so ~B() must come before ~A().

   **Remember for the exam**
   - Constructors: base → derived (top to bottom).
   - Destructors: derived → base (exact reverse).
   - In multiple inheritance (`class C : public A, public B`), base constructors run in the order the bases are **listed**, and destructors in the reverse.
   - Make the base destructor `virtual` when deleting a derived object through a base pointer.

   </blockquote>
   </details>

2. **Which among the following function can be used to call default constructor implicitly in java?** *[nipu bhai mcq 84], [nipu bhai mcq 319]*  
   (a) this()  
   (b) that()  
   (c) super()  
   (d) sub()

   answer: c — super()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) super().** In Java, `super()` calls the parent class's default (no-argument) constructor, and the compiler inserts this call by itself when you do not write it.

   Every Java constructor must first run a constructor of its parent class. If the first line of a constructor is not `this(...)` or `super(...)`, the compiler silently adds `super();` there. So the parent's default constructor is called *implicitly* through `super()`. If the parent has no no-argument constructor, you get the error "implicit super constructor is undefined".

   ```java
   class Parent { Parent() { System.out.println("Parent"); } }
   class Child extends Parent {
       Child() {              // compiler adds super(); here
           System.out.println("Child");
       }
   }
   // new Child();  prints  Parent  then  Child
   ```

   Why the other options are wrong:
   - **(a) this()** – calls another constructor of the **same** class, and only when you write it yourself (explicit constructor chaining). Note: some online quiz banks key this question as `this()`, reading it as "call the class's own default constructor from another constructor"; but the call Java adds implicitly is `super()`.
   - **(b) that()** – not a Java keyword or method.
   - **(d) sub()** – not a Java keyword either.

   **Remember for the exam**
   - `this()` → same-class constructor; `super()` → parent-class constructor.
   - Both must be the **first** statement, so you cannot use both in one constructor.
   - If a class has no constructor at all, the compiler gives a default one whose body is just `super();`.
   - Constructors are not inherited, but they are chained from parent to child.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Compile time error.** The code cannot compile, so no constructor runs.

   Look at the class as printed:
   - In a C++ `class`, members are **private by default**. There is no `public:` label, so the constructor `A()` is private. Code outside the class (for example `A obj;` in `main`) is not allowed to call a private constructor, and the compiler reports an error.
   - The class body is not even closed with `};`, which is also a compile-time syntax error.

   In the original version of this question, the class has a second constructor `A(int x = 0)` as well. Then `A obj;` matches both `A()` and `A(int x = 0)` (because `x` has a default value), so the call is *ambiguous*, which is again a compile-time error. Either way the answer is the same.

   Why the other options are wrong:
   - **(a) Default constructor** – it would be chosen only if it were accessible (public) and unambiguous.
   - **(b) Parameterized constructor** – there is no argument in the call, and the printed code has no parameterized constructor.
   - **(d) Run time error** – access and ambiguity problems are found by the compiler, before the program ever runs.

   **Remember for the exam**
   - `class` members are private by default; `struct` members are public by default.
   - A constructor whose parameters all have default values (`A(int x = 0)`) also counts as a default constructor.
   - Two default constructors in one class make `A obj;` ambiguous → compile error.
   - A private constructor is used deliberately in the Singleton pattern.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ~C(), ~B(), ~A().** Destructors run in the exact reverse of the constructor order.

   Here `C` uses *multiple inheritance*: it has two base classes, `A` and `B`. In C++, base-class constructors run in the order the bases are **listed** in the class header, left to right. `class C : public A, public B` lists A first, so constructors run:

   - `A()` → `B()` → `C()`

   Destructors always undo construction in reverse, so they run:

   - `~C()` → `~B()` → `~A()`

   The derived class is cleaned up first because it may depend on its base parts. The bases are then removed in reverse of how they were built.

   Why the other options are wrong:
   - **(a) ~A(), ~B(), ~C()** – this is the constructor order, not the destructor order.
   - **(b) ~B(), ~C(), ~A()** – the derived class C must be destroyed before any base.
   - **(c) ~A(), ~C(), ~B()** – starts with a base class, which is never right for destruction.

   **Remember for the exam**
   - Base constructor order = order in the inheritance list (not the order in the member-initializer list).
   - `class C : public B, public A` would give `B() A() C()` and `~C() ~A() ~B()`.
   - Order inside one object: base classes → member objects (in declaration order) → the class's own constructor body; destructors reverse this.
   - Virtual base classes are constructed before all non-virtual bases.

   </blockquote>
   </details>

5. **When is the destructor of a global object called?** *[nipu bhai mcq 85]*  
   (a) Just before end of program  
   (b) Just after end of program  
   (c) With the end of program  
   (d) Anytime when object is not needed

   answer: a — Just before end of program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Just before end of program.** A global object is destroyed as the program finishes, after `main()` returns and before the program fully exits.

   A *global object* is declared outside every function. Its constructor runs **before** `main()` starts, and it lives for the whole run of the program. When `main()` returns (or `exit()` is called), the C++ runtime cleans up: it calls the destructors of global and static objects, in the reverse order of their construction. Only after that does the program end. So the destructor is called just before the program's end.

   Why the other options are wrong:
   - **(b) Just after end of program** – once the program has ended, no code of it can run, so no destructor can be called.
   - **(c) With the end of program** – vague; the destructor runs as part of the shutdown steps, before the end, not at the same instant.
   - **(d) Anytime when object is not needed** – C++ has no garbage collector; a global object stays alive until termination, even if it is not used any more.

   **Remember for the exam**
   - Global/static object: constructor before `main()`, destructor after `main()` returns.
   - Local (automatic) object: destructor at the end of its block `}`.
   - Heap object (`new`): destructor only when you call `delete`.
   - Objects are destroyed in reverse order of creation.
   - If the program ends with `abort()`, destructors of global objects are not called.

   </blockquote>
   </details>

6. **If a class has all the private members, which specifier will be used for its implicit constructor?** *[nipu bhai mcq 85], [nipu bhai mcq 320]*  
   (a) Private  
   (b) Public  
   (c) Protected  
   (d) Default

   answer: b — Public  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Public.** The constructor that the C++ compiler creates by itself is always a public member, no matter how the data members are declared.

   An *implicit constructor* is the default constructor the compiler writes when you do not write any constructor. Its job is to let you create objects with `A obj;`. If it were private, nobody outside the class could create an object, which would make the class nearly useless. So the C++ standard says the implicitly declared default, copy and move constructors (and the destructor) are `public`, even if every data member is `private`.

   ```cpp
   class A {
       int x;      // private
       int y;      // private
   };              // compiler adds  public: A() {}
   A obj;          // OK
   ```

   Why the other options are wrong:
   - **(a) Private** – private members only hide data; they do not make the generated constructor private.
   - **(c) Protected** – only applies if you write a protected constructor yourself.
   - **(d) Default** – "default" is not an access specifier in C++. (In Java, the implicit constructor takes the class's access level, which is package-private for a non-public class.)

   **Remember for the exam**
   - The compiler can generate: default constructor, copy constructor, copy assignment, move constructor, move assignment, destructor – all public.
   - Once you write **any** constructor yourself, the compiler no longer generates the default constructor.
   - `class` members default to private; `struct` members default to public.

   </blockquote>
   </details>

7. **If in multiple inheritance, class C inherits class B, and Class B inherits class A. In which sequence are their destructors called if an object of class C was declared?** *[nipu bhai mcq 303]*  
   (a) \~A() then \~B() then \~C()  
   (b) \~C() then \~A() then \~B()  
   (c) \~C() then \~B() then \~A()  
   (d) \~B() then \~C() then \~A()

   answer: c — \~C() then \~B() then \~A()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ~C() then ~B() then ~A().** Destructors are called in the reverse order of the constructors.

   The chain is A → B → C (this is really *multilevel* inheritance). When an object of `C` is created, construction starts at the top base class: `A()` first, then `B()`, then `C()`. When the object goes away, destruction goes the other way: `~C()` first, then `~B()`, and `~A()` last. The derived part is destroyed first because it was built on top of the base parts and may still be using them.

   Why the other options are wrong:
   - **(a) ~A(), ~B(), ~C()** – this is the order of the constructors, not the destructors.
   - **(b) ~C(), ~A(), ~B()** – B sits between A and C, so ~B() must come before ~A().
   - **(d) ~B(), ~C(), ~A()** – the most-derived class C must be destroyed first.

   **Remember for the exam**

   | Event | Order for A → B → C |
   |---|---|
   | Constructor calls | A() → B() → C() |
   | Destructor calls | ~C() → ~B() → ~A() |

   - Rule of thumb: "first constructed, last destroyed".
   - For `class C : public A, public B` (true multiple inheritance), constructors follow the listed order A, B, then C, and destructors are ~C, ~B, ~A.
   - Destructors cannot be overloaded and take no arguments; there is only one per class.

   </blockquote>
   </details>

8. **Which method is called automatically when an object is created?** *[nipu bhai mcq 317]*  
   (a) finalize()  
   (b) main()  
   (c) constructor  
   (d) static method

   answer: c — constructor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) constructor.** A constructor runs automatically every time an object is created.

   A *constructor* is a special method that has the same name as the class and no return type (not even `void`). Its job is to give the new object its starting values. You never call it by name; writing `new Student()` in Java, or `Student s;` in C++, makes the language run it for you.

   Why the other options are wrong:
   - **(a) finalize()** – an old Java method that the garbage collector *might* call just before an object is removed; it is about destruction, not creation, and is deprecated since Java 9.
   - **(b) main()** – the entry point of the program; it runs once when the program starts, not when an object is made.
   - **(d) static method** – belongs to the class and runs only when you call it.

   **Remember for the exam**
   - Constructor: same name as class, no return type, called automatically, can be overloaded.
   - Destructor (C++): `~ClassName()`, called automatically when the object is destroyed, no arguments, cannot be overloaded.
   - Java has no destructor; memory is freed by the garbage collector.
   - Types (C++): default, parameterized, copy (and move from C++11).
   - A constructor cannot be `virtual`, `static` or `final`; a destructor can be `virtual`.

   </blockquote>
   </details>

9. **Can a constructor be inherited?** *[nipu bhai mcq 317]*  
   (a) Yes  
   (b) No  
   (c) Sometimes  
   (d) Only private constructors

   answer: b — No  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) No.** A constructor is not inherited by a subclass; the subclass can only call the parent's constructor.

   A constructor has the same name as its class, so a parent constructor would make no sense in a child class with a different name. Instead, the child's constructor *calls* the parent's constructor – with `super(...)` in Java, or with the member-initializer list in C++ (`Child() : Parent() { }`). This is called *constructor chaining*. Private fields and constructors are not inherited either.

   Why the other options are wrong:
   - **(a) Yes** – a child class does not get the parent's constructors as its own; you cannot write `new Child(5)` just because `Parent(int)` exists.
   - **(c) Sometimes** – in Java, constructors are never inherited. (C++11 lets you bring base constructors in with `using Base::Base;`, but that is a special opt-in feature; by default they are not inherited.)
   - **(d) Only private constructors** – private members are the least likely to be inherited; private constructors are not inherited at all.

   **Remember for the exam**
   - Not inherited: constructors, destructors (C++), private members (not accessible), friend functions (C++).
   - `super()` (Java) / initializer list (C++) is how a child calls the parent constructor.
   - Parent constructor always runs before the child constructor.
   - Because constructors are not inherited, they cannot be overridden either (but they can be overloaded).

   </blockquote>
   </details>

10. **Which of these is not a type of constructor?** *[nipu bhai mcq 318]*  
   (a) Default  
   (b) Parameterized  
   (c) Copy  
   (d) Static

   answer: d — Static  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Static.** Default, parameterized and copy are the standard types of constructor; a constructor cannot be declared `static` in C++ or Java.

   A constructor builds one particular object, so it always works on an object (`this`). A `static` member belongs to the class, not to any object, and has no `this`. These two ideas conflict, so C++ and Java do not allow a `static` constructor.

   ![Tree diagram: Constructor in C++ has four types - Default, Parameterized, Copy and Move](images/oop-constructor-types-cpp.webp)
   *Figure: Types of constructors in C++. Source: GeeksforGeeks.*

   - **Default** – takes no arguments: `A()`.
   - **Parameterized** – takes arguments to set starting values: `A(int x)`.
   - **Copy** – creates a new object as a copy of an existing one: `A(const A &obj)`.

   Why the other options are wrong:
   - **(a) Default**, **(b) Parameterized**, **(c) Copy** – all three are real constructor types, so none of them is the answer.

   Note: C# does have a *static constructor* that runs once to initialise static data, and Java has a `static { }` initializer block. In a C++/Java exam, "static" is the expected answer.

   **Remember for the exam**
   - C++ constructor types: default, parameterized, copy, move (C++11).
   - Java: default (no-arg) and parameterized; no built-in copy constructor (you can write one yourself).
   - A constructor cannot be `static`, `virtual`, `final` or `abstract`, and has no return type.
   - Copy constructor parameter must be a reference; passing by value would recurse forever.

   </blockquote>
   </details>

11. **Can an abstract class have a constructor?** *[nipu bhai mcq 318]*  
   (a) No  
   (b) Yes  
   (c) Only static  
   (d) Only private

   answer: b — Yes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Yes.** An abstract class can have a constructor; it runs when an object of a concrete subclass is created.

   You cannot create an object of an abstract class directly (`new Shape()` is not allowed). But an abstract class can still have data members, and those need initial values. When you write `new Circle()`, the `Circle` constructor first calls the parent constructor through `super(...)`, so the abstract `Shape` constructor runs and sets up the shared fields.

   ```java
   abstract class Shape {
       String color;
       Shape(String c) { color = c; }      // constructor of abstract class
       abstract double area();
   }
   class Circle extends Shape {
       Circle() { super("red"); }          // calls Shape's constructor
       double area() { return 3.14; }
   }
   ```

   Why the other options are wrong:
   - **(a) No** – wrong; constructors are allowed and are common in abstract classes.
   - **(c) Only static** – constructors can never be `static` in Java or C++.
   - **(d) Only private** – an abstract class can have public, protected or private constructors; usually protected or public so subclasses can call them.

   **Remember for the exam**
   - Abstract class: may have constructors, fields, concrete methods, abstract methods; cannot be instantiated.
   - Interface (Java): no constructors at all.
   - In C++, an abstract class (one with a pure virtual function) can also have constructors and should usually have a virtual destructor.
   - An abstract class may even have zero abstract methods in Java (just marked `abstract`).

   </blockquote>
   </details>

12. **Which among the following is not true for copy constructor?** *[nipu bhai mcq 319], [nipu bhai mcq 745]*  
   (a) The argument object is passed by reference  
   (b) It can be defined with zero arguments  
   (c) Used when an object is passed by value to a function  
   (d) Used when a function returns an object

   answer: b — It can be defined with zero arguments  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It can be defined with zero arguments.** This is the false statement – a copy constructor must take one argument, the object to copy from.

   A *copy constructor* creates a new object as a copy of an existing object of the same class. Its usual form is:

   ```cpp
   class A {
   public:
       int x;
       A(const A &obj) { x = obj.x; }   // copy constructor
   };
   ```

   It needs that one argument because it has to know **which** object to copy. A constructor with zero arguments is the *default* constructor, not a copy constructor.

   Why the other options are true (so they are not the answer):
   - **(a) The argument object is passed by reference** – true. If it were passed by value, making that copy would call the copy constructor again, and again, forever (infinite recursion). So C++ requires a reference.
   - **(c) Used when an object is passed by value to a function** – true; the parameter is made as a copy of the argument.
   - **(d) Used when a function returns an object** – true; returning by value creates a copy (compilers often skip this using copy elision / RVO).

   **Remember for the exam**
   - Copy constructor is called when: an object is initialised from another (`A b = a;` or `A b(a);`), passed by value, or returned by value.
   - `b = a;` on an existing object calls the **assignment operator**, not the copy constructor.
   - The compiler-generated copy constructor does a *shallow copy*; write your own for a *deep copy* when the class owns pointers.
   - Signature: `ClassName(const ClassName &obj)`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ~C().** Local objects are destroyed in the reverse order of their creation, so the last object created, `c`, is destroyed first.

   The objects are created in this order: `a`, then `b`, then `c`. When they go out of scope, C++ destroys them like items on a stack – last in, first out. So `c` goes first. Destroying `c` calls `~C()` first, and then, because `C` inherits from `B`, the base part's `~B()`. After that `b` is destroyed (`~B()`), and finally `a` (`~A()`).

   Full trace at the end of scope:

   | Step | Destructor | Reason |
   |---|---|---|
   | Step 1 | `~C()` | object `c` (created last), derived part |
   | Step 2 | `~B()` | base part of `c` |
   | Step 3 | `~B()` | object `b` |
   | Step 4 | `~A()` | object `a` (created first) |

   Why the other options are wrong:
   - **(a) ~A()** – `a` was created first, so it is destroyed last.
   - **(b) ~B()** – `~B()` runs second (as the base of `c`), not first.
   - **(d) ~B() and ~C()** – destructors run one at a time; `~C()` alone is first.

   **Remember for the exam**
   - Local objects: destroyed in reverse order of declaration.
   - Inside one derived object: derived destructor first, then base destructors.
   - Global/static objects are destroyed after `main()` returns, also in reverse order.
   - Heap objects (`new`) are destroyed only on `delete`.

   </blockquote>
   </details>

14. **If a derived class object is created, which constructor is called first?** *[nipu bhai mcq 320]*  
   (a) Base class constructor  
   (b) Derived class constructor  
   (c) Depends on how we call the object  
   (d) Not possible

   answer: a — Base class constructor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Base class constructor.** A derived object contains a base part inside it, so the base part must be built first. Only then can the derived constructor run.

   A *constructor* is a special function that runs automatically when an object is created and sets up its data. A *derived class* is a class built from another class (the *base class*). When you write `Derived d;`, the compiler first calls the base class constructor to set up the inherited members. After that, it calls the derived class constructor, which can safely use those inherited members. In a chain C → B → A, the order is C(), then B(), then A().

   ![Order of constructor and destructor calls in a three-level inheritance chain: constructors run base first, destructors run derived first](images/oop-constructor-destructor-call-order.png)
   *Figure: Constructor calls go from base to derived; destructor calls go the opposite way. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b)** The derived constructor runs last, not first, because it depends on the base part already being ready.
   - **(c)** The order is fixed by the language. It does not depend on how you create the object.
   - **(d)** It is clearly possible; creating derived objects is normal in OOP.

   **Remember for the exam**
   - Constructor order: base → derived (top of the hierarchy first).
   - Destructor order: derived → base (exact reverse of constructors).
   - Multiple inheritance `class C : public A, public B`: A() then B() (order of the list), then C().
   - A parameterized base constructor must be called from the derived constructor's initializer list: `Derived(int x) : Base(x) {}`.
   - In Java, `super(...)` calls the parent constructor and must be the first statement.

   </blockquote>
   </details>

15. **Which statement about a constructor is TRUE?** *[nipu bhai mcq 746]*  
   (a) It is used to initialize an object  
   (b) It must always return an integer  
   (c) It is inherited exactly like normal methods  
   (d) It must be declared static

   answer: a — It is used to initialize an object  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) It is used to initialize an object.** A constructor runs automatically when an object is created and gives its data members their starting values.

   A *constructor* is a special member function that has the same name as the class. You never call it by hand; the language calls it at the moment the object is created. Its main job is *initialization*, which means putting the object into a valid starting state, for example setting `age = 0` or opening a resource.

   Why the other options are wrong:
   - **(b)** A constructor has no return type at all, not even `void`, so it cannot be required to return an integer.
   - **(c)** Constructors are not inherited like normal methods. A derived class does not get the base constructor as its own; it only calls it (in Java with `super()`).
   - **(d)** A constructor cannot be `static`. It works on a new object, while a static member belongs to the class itself, not to any object.

   **Remember for the exam**
   - Name = class name; no return type.
   - Called automatically when an object is created.
   - Can be overloaded (several constructors with different parameters).
   - Cannot be `static`, `virtual` (in C++), `final` or `abstract` (in Java).
   - If you write no constructor, the compiler supplies a default (no-argument) one.
   - Kinds: default, parameterized, copy (C++); Java has no built-in copy constructor.

   </blockquote>
   </details>

16. **Which of the following is not a type of constructor?** *[nipu bhai mcq 746]*  
   (a) Copy constructor  
   (b) Friend constructor  
   (c) Default constructor  
   (d) Parameterized constructor

   answer: b — Friend constructor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Friend constructor.** There is no such thing as a "friend constructor" in C++. The real kinds are default, parameterized and copy constructors.

   A *constructor* sets up a new object. C++ offers a few standard kinds of constructor, each named after the arguments it takes. The keyword `friend` is a different feature: it lets an outside function or class see a class's private members. A constructor cannot be a friend of its own class, so "friend constructor" is not a type of constructor.

   Why the other options are wrong (they are real types):
   - **(a) Copy constructor** builds a new object as a copy of an existing one: `A(const A& other)`.
   - **(c) Default constructor** takes no arguments: `A()`. The compiler adds one if you write no constructor.
   - **(d) Parameterized constructor** takes arguments to set the starting values: `A(int x)`.

   **Remember for the exam**

   | Constructor type | Example | Called when |
   |---|---|---|
   | Default | `A()` | `A obj;` |
   | Parameterized | `A(int x)` | `A obj(5);` |
   | Copy | `A(const A& o)` | `A b = a;` or pass by value |
   | Move (C++11) | `A(A&& o)` | object built from a temporary |

   - A class can have many constructors (constructor overloading).
   - A class has only one destructor, and it cannot be overloaded.

   </blockquote>
   </details>

17. **Which statement is TRUE about a destructor in C++?** *[nipu bhai mcq 748]*  
   (a) It initializes an object  
   (b) It is called when an object is destroyed  
   (c) It must return int  
   (d) It can have multiple parameters

   answer: b — It is called when an object is destroyed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It is called when an object is destroyed.** A destructor runs automatically at the end of an object's life to clean up.

   A *destructor* is a special member function named with a tilde and the class name, for example `~Student()`. It runs automatically when an object goes out of scope or when `delete` is used on it. Its job is cleanup: freeing memory taken with `new`, closing files, releasing locks and similar work.

   Why the other options are wrong:
   - **(a)** Initializing an object is the constructor's job, not the destructor's.
   - **(c)** A destructor has no return type, not even `void`.
   - **(d)** A destructor takes no parameters at all, so it can never have multiple parameters.

   **Remember for the exam**
   - Syntax: `~ClassName()`; no return type, no arguments.
   - Only one destructor per class, so it cannot be overloaded.
   - Destructors are called in reverse order of constructors (derived first, then base).
   - A destructor can be `virtual`; make the base destructor virtual when you delete a derived object through a base pointer.
   - A constructor cannot be virtual.
   - Java has no destructors; the garbage collector frees memory.

   </blockquote>
   </details>

## Inheritance (17)

1. **In OOP, the mechanism of deriving a new class from an existing one is called:** *[nipu bhai mcq 84]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Inheritance  
   (d) Encapsulation

   answer: c — Inheritance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Inheritance.** Inheritance is the mechanism of creating a new class (derived class) from an existing class (base class), so the new class gets the old class's members.

   In *inheritance*, the existing class is called the *base*, *parent* or *super* class. The new class is the *derived*, *child* or *sub* class. The child automatically gets the parent's data and methods and can add its own or change (override) some of them. This shows an "is-a" relationship, for example a `Dog` is an `Animal`. The main benefit is code reusability.

   Why the other options are wrong:
   - **(a) Polymorphism** means one name with many forms, such as overloading and overriding.
   - **(b) Abstraction** means showing only the essential features and hiding the details.
   - **(d) Encapsulation** means wrapping data and methods into one unit (a class) and hiding the data.

   **Remember for the exam**
   - Four pillars of OOP: encapsulation, abstraction, inheritance, polymorphism.
   - Inheritance = "is-a" relationship; composition = "has-a" relationship.
   - C++ syntax: `class Derived : public Base { };`
   - Java syntax: `class Derived extends Base { }`
   - Types: single, multiple, multilevel, hierarchical, hybrid.
   - Java does not allow multiple inheritance with classes (only with interfaces).

   </blockquote>
   </details>

2. **Which among the following can restrict class members to get inherited?** *[nipu bhai mcq 85]*  
   (a) Private  
   (b) Protected  
   (c) Public  
   (d) All three

   answer: a — Private  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Private.** A private member of the base class cannot be accessed in the derived class, so in practice it is not inherited for use.

   An *access specifier* decides who can use a class member. A `private` member can be used only by the class's own member functions (and its friends). A derived class cannot touch it directly. A `public` or `protected` member, on the other hand, is available inside the derived class. So `private` is the specifier that stops members from being passed down for use.

   One small point: in C++ the private data still exists inside the derived object (it takes up memory), but the derived class cannot access it by name. Exam questions treat this as "not inherited".

   Why the other options are wrong:
   - **(b) Protected** members are designed to be inherited and used by derived classes.
   - **(c) Public** members are inherited and are usable everywhere.
   - **(d) All three** is wrong because public and protected do not restrict inheritance.

   **Remember for the exam**

   | Base member | Inside base class | Inside derived class | Outside (via object) |
   |---|---|---|---|
   | public | Yes | Yes | Yes |
   | protected | Yes | Yes | No |
   | private | Yes | No | No |

   - To share data only with child classes, use `protected`.
   - In Java, `final` on a class stops the whole class from being inherited.

   </blockquote>
   </details>

3. **Which keyword is used to inherit a class in Java?** *[nipu bhai mcq 316]*  
   (a) implement  
   (b) inherits  
   (c) extends  
   (d) super

   answer: c — extends  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) extends.** In Java, a class inherits another class with the keyword `extends`, as in `class Dog extends Animal { }`.

   *Inheritance* lets a new class reuse the fields and methods of an existing class. Java uses the keyword `extends` to set up this parent-child link between two classes. A Java class can extend only one class, because Java does not allow multiple inheritance of classes.

   Why the other options are wrong:
   - **(a) implement** is not a Java keyword. The real keyword is `implements`, and it is used to implement an interface, not to inherit a class.
   - **(b) inherits** is not a Java keyword at all (it is used in Visual Basic, not Java).
   - **(d) super** refers to the parent class. It is used to call the parent constructor (`super()`) or a parent method (`super.show()`), not to create inheritance.

   **Remember for the exam**

   | Keyword | Use |
   |---|---|
   | `extends` | class extends class; interface extends interface |
   | `implements` | class implements one or more interfaces |
   | `super` | call parent constructor or parent member |
   | `this` | refer to the current object |
   | `final` | stop inheritance (class) or overriding (method) |

   - C++ uses a colon instead: `class Dog : public Animal { };`
   - Every Java class silently extends `java.lang.Object` if no parent is written.

   </blockquote>
   </details>

4. **Which keyword is used to prevent inheritance?** *[nipu bhai mcq 316]*  
   (a) static  
   (b) final  
   (c) private  
   (d) protected

   answer: b — final  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) final.** In Java, a class declared `final` cannot be extended, so `final` prevents inheritance.

   When you write `final class Car { }`, no other class can write `extends Car`; the compiler gives an error. This is used for security and for classes that must not change, such as `String`, `Math` and the wrapper classes (`Integer` and others). The `final` keyword has three uses, all about "cannot change".

   Why the other options are wrong:
   - **(a) static** makes a member belong to the class instead of to an object. It does not stop inheritance.
   - **(c) private** limits access to inside the class. A top-level class cannot be private. A private constructor can make extending hard, but the standard keyword for preventing inheritance is `final`.
   - **(d) protected** gives access to subclasses, so it supports inheritance instead of stopping it.

   **Remember for the exam**

   | `final` used on | Effect |
   |---|---|
   | variable | value can be assigned only once (a constant) |
   | method | cannot be overridden (can still be overloaded and inherited) |
   | class | cannot be extended (inherited) |

   - `String` is a final class.
   - A class cannot be both `abstract` and `final`.
   - C++11 also has `final`: `class A final { };`
   - C# uses `sealed` for the same idea.

   </blockquote>
   </details>

5. **Which of the following supports multiple inheritance in Java?** *[nipu bhai mcq 317]*  
   (a) Class  
   (b) Abstract class  
   (c) Interface  
   (d) Object class

   answer: c — Interface  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Interface.** A Java class can extend only one class, but it can implement many interfaces, so multiple inheritance in Java is achieved through interfaces.

   *Multiple inheritance* means one class gets features from more than one parent. Java does not allow this with classes, to avoid the *diamond problem*: if two parents have the same method, the compiler would not know which one to use. An *interface* is a contract that lists methods a class must provide. A class can write `class Duck implements Flyable, Swimmable`, which gives it the types of both interfaces safely.

   Why the other options are wrong:
   - **(a) Class**: a class can `extend` only one class in Java.
   - **(b) Abstract class** is still a class, so the one-parent limit applies to it too.
   - **(d) Object class** is the root of all classes; it has nothing to do with multiple inheritance.

   **Remember for the exam**
   - Inheritance types Java supports with classes: single, multilevel, hierarchical.
   - Not supported with classes: multiple and hybrid; both are possible through interfaces.
   - One interface can `extend` several interfaces: `interface C extends A, B { }`.
   - If two interfaces have the same default method, the class must override it.
   - C++ supports multiple inheritance with classes; it uses `virtual` base classes to fix the diamond problem.

   </blockquote>
   </details>

6. **Which class is the superclass of all classes in Java?** *[nipu bhai mcq 317]*  
   (a) System  
   (b) Object  
   (c) Class  
   (d) Runtime

   answer: b — Object  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Object.** `java.lang.Object` is the root of the Java class hierarchy, so every class is directly or indirectly a subclass of `Object`.

   If you write a class without `extends`, Java automatically makes it extend `Object`. That is why every object, of any class, has methods such as `toString()`, `equals()`, `hashCode()` and `getClass()`. These methods are defined in `Object` and inherited by everything.

   Why the other options are wrong:
   - **(a) System** is a utility class (it gives `System.out`, `System.in`). It is a normal final class, not the parent of all classes.
   - **(c) Class** (`java.lang.Class`) is used to describe the type of an object at runtime (reflection). It is itself a subclass of `Object`.
   - **(d) Runtime** gives access to the running JVM (memory, garbage collection calls). It is also just a subclass of `Object`.

   **Remember for the exam**
   - Package: `java.lang` (imported automatically).
   - Common `Object` methods: `toString()`, `equals()`, `hashCode()`, `getClass()`, `clone()`, `finalize()`, `wait()`, `notify()`, `notifyAll()`.
   - `getClass()`, `wait()`, `notify()` and `notifyAll()` are final, so they cannot be overridden.
   - In C#, the root class is `System.Object`; C++ has no single root class.

   </blockquote>
   </details>

7. **Which keyword is used to call parent class constructor?** *[nipu bhai mcq 317]*  
   (a) this  
   (b) parent  
   (c) super  
   (d) extends

   answer: c — super  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) super.** In Java, `super()` calls the constructor of the parent class from inside the child class constructor.

   When a child object is created, the parent part must be set up first. Java does this with `super(...)`. If the parent has only a parameterized constructor, the child must call it explicitly, for example `super(name)`. If you do not write it, Java quietly adds `super()` with no arguments.

   ```java
   class Animal {
       Animal(String n) { System.out.println("Animal " + n); }
   }
   class Dog extends Animal {
       Dog() { super("Tom"); System.out.println("Dog"); }
   }
   ```

   Why the other options are wrong:
   - **(a) this** refers to the current object; `this()` calls another constructor of the same class.
   - **(b) parent** is not a Java keyword.
   - **(d) extends** creates the inheritance link; it does not call any constructor.

   **Remember for the exam**
   - `super()` must be the first statement in the constructor.
   - `this()` and `super()` cannot both appear in the same constructor (each must be first).
   - `super.method()` calls the parent's version of an overridden method.
   - `super.field` reaches a parent field hidden by a child field.
   - In C++, the parent constructor is called in the initializer list: `Dog() : Animal("Tom") {}`.

   </blockquote>
   </details>

8. **Which feature of OOP indicates code reusability?** *[nipu bhai mcq 317]*  
   (a) Abstraction  
   (b) Polymorphism  
   (c) Encapsulation  
   (d) Inheritance

   answer: d — Inheritance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Inheritance.** Inheritance lets a new class reuse the code of an existing class instead of writing it again, so it is the OOP feature that shows code reusability.

   With *inheritance*, a child class automatically gets the fields and methods of its parent class. For example, if `Vehicle` already has `start()` and `stop()`, a `Car` class that inherits `Vehicle` gets both methods for free. You only write the new parts, such as `openSunroof()`. Less repeated code means fewer bugs and easier maintenance.

   Why the other options are wrong:
   - **(a) Abstraction** hides complex details and shows only what is needed; its goal is simplicity, not reuse.
   - **(b) Polymorphism** lets one name do different jobs (overloading, overriding); its goal is flexibility.
   - **(c) Encapsulation** bundles data with methods and hides data; its goal is protection.

   **Remember for the exam**

   | OOP feature | Key idea / benefit |
   |---|---|
   | Encapsulation | data hiding, security |
   | Abstraction | hide details, show essentials |
   | Inheritance | code reusability, "is-a" |
   | Polymorphism | one interface, many forms |

   - Composition ("has-a") is another way to reuse code.

   </blockquote>
   </details>

9. **What is the use of final keyword with a method?** *[nipu bhai mcq 318]*  
   (a) Method can be overloaded  
   (b) Method can be overridden  
   (c) Method cannot be overridden  
   (d) Method becomes abstract

   answer: c — Method cannot be overridden  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Method cannot be overridden.** When a method is declared `final` in Java, no subclass can override it.

   *Overriding* means a child class writes its own version of a method that already exists in the parent, with the same name and parameters. Marking a method `final` locks its behaviour: the child still inherits it and can call it, but cannot replace it. This is used when a method's logic must stay the same for safety, for example a security check.

   Why the other options are wrong:
   - **(a)** "Can be overloaded" is true for almost any method, but it is not what `final` is used for. *Overloading* means another method with the same name but different parameters, and `final` neither gives nor removes this.
   - **(b)** This is the exact opposite of what `final` does.
   - **(d)** `abstract` and `final` contradict each other. An abstract method has no body and must be overridden, so a method cannot be both.

   **Remember for the exam**
   - `final` variable → constant; `final` method → no overriding; `final` class → no inheritance.
   - `private` and `static` methods also cannot be overridden (static ones are hidden instead).
   - Calls to final methods can be bound at compile time (early binding).
   - In C++11, `virtual void f() final;` stops further overriding.

   </blockquote>
   </details>

10. **Which keyword is used to implement an interface?** *[nipu bhai mcq 318]*  
   (a) extends  
   (b) inherits  
   (c) implements  
   (d) interface

   answer: c — implements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) implements.** In Java, a class uses the keyword `implements` to implement an interface, for example `class Car implements Drivable { }`.

   An *interface* is a contract: it lists methods that a class promises to provide. When a class writes `implements Drivable`, it must give a body to every abstract method in `Drivable`, or the class itself must be declared `abstract`. A class can implement many interfaces at once, separated by commas.

   Why the other options are wrong:
   - **(a) extends** is used when a class inherits a class, or when an interface inherits another interface.
   - **(b) inherits** is not a Java keyword.
   - **(d) interface** is the keyword used to declare an interface, not to implement one.

   **Remember for the exam**

   | Relationship | Keyword |
   |---|---|
   | class → class | `extends` (only one) |
   | class → interface | `implements` (many allowed) |
   | interface → interface | `extends` (many allowed) |

   - Both can be used together: `class A extends B implements C, D { }` (`extends` comes first).
   - Interface methods are `public` and `abstract` by default; fields are `public static final`.
   - Since Java 8, interfaces can have `default` and `static` methods.

   </blockquote>
   </details>

11. **Which Feature of OOP illustrated the code reusability?** *[nipu bhai mcq 319], [nipu bhai mcq 745]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Encapsulation  
   (d) Inheritance

   answer: d — Inheritance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Inheritance.** Inheritance shows code reusability: code written once in a base class is reused by every class derived from it.

   With *inheritance*, a derived class gets the members of its base class automatically. So common data and functions are written once in the base class and reused in all child classes. For example, a `Shape` class can hold `color` and `setColor()`; `Circle` and `Square` reuse them and only add their own `area()` method. This saves time and avoids writing the same functions and variables again.

   Why the other options are wrong:
   - **(a) Polymorphism** lets the same call behave differently for different objects; it is about flexibility.
   - **(b) Abstraction** shows only essential features and hides how things work.
   - **(c) Encapsulation** binds data and methods together and hides the data; it is about protection.

   **Remember for the exam**
   - Code reusability → inheritance.
   - Data hiding / security → encapsulation.
   - Hiding complexity / showing essentials → abstraction.
   - Overloading and overriding → polymorphism.
   - Inheritance models an "is-a" relationship (a Circle is a Shape).
   - Base class = parent = superclass; derived class = child = subclass.

   </blockquote>
   </details>

12. **Which is the correct syntax of inheritance?** *[nipu bhai mcq 320]*  
   (a) class derived_classname : base_classname{ /\*define class body\*/ };  
   (b) class base_classname : derived_classname{ /\*define class body\*/ };  
   (c) class derived_classname : access base_classname{ /\*define class body\*/ };  
   (d) class base_classname :access derived_classname{ /\*define class body\*/ };

   answer: c — class derived_classname : access base_classname{ /\*define class body\*/ };  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) `class derived_classname : access base_classname { };`** In C++, the derived class name comes first, then a colon, then the access mode, then the base class name.

   The general form is:

   ```cpp
   class Derived : public Base {
       // body of the derived class
   };
   ```

   Read it from left to right: keyword `class`, the new (derived) class name, a colon `:`, the *access mode* (`public`, `protected` or `private`), the existing (base) class name, and the class body. The semicolon after the closing brace is required in C++.

   Why the other options are wrong:
   - **(a)** It leaves out the access mode. This still compiles (it defaults to `private` for `class`), but it is not the full general syntax the question asks for.
   - **(b)** It puts the base class first and the derived class after the colon, which is the wrong direction.
   - **(d)** It has both the wrong order and the access mode in front of the derived class.

   **Remember for the exam**
   - Default access mode: `private` when declared with `class`, `public` when declared with `struct`.
   - Multiple inheritance: `class C : public A, public B { };`
   - Java uses a keyword instead of a colon: `class Derived extends Base { }`.
   - C# uses a colon too, but without an access mode: `class Derived : Base { }`.

   </blockquote>
   </details>

13. **Which access type data gets derived as private member in derived class?** *[nipu bhai mcq 320]*  
   (a) Private  
   (b) Public  
   (c) Protected  
   (d) Protected and Private

   answer: a — Private  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Private.** When a class is inherited in *private* mode, the base class's public and protected members become private members of the derived class.

   The question is loosely worded. It means: "with which access mode do inherited members come into the derived class as private?" In C++, the *access mode* written after the colon decides how inherited members are treated. With `class D : private B`, the public and protected members of `B` become private inside `D`. `D` itself can use them, but objects of `D` and any further child class cannot. The base class's own private members are never accessible in `D` in any mode.

   Why the other options are wrong:
   - **(b) Public** mode keeps public members public and protected members protected.
   - **(c) Protected** mode turns public and protected members into protected, not private.
   - **(d) Protected and Private** is not a single access mode, and protected mode does not make members private.

   **Remember for the exam**

   | Base member ↓ / Mode → | public | protected | private |
   |---|---|---|---|
   | public | public | protected | private |
   | protected | protected | protected | private |
   | private | not accessible | not accessible | not accessible |

   - Default mode for `class` is private; for `struct` it is public.
   - Rule of thumb: the inherited member takes the more restrictive of (its own access, the mode).

   </blockquote>
   </details>

14. **Which of the following statements is correct?** *[nipu bhai mcq 746]*  
   (a) Base class pointer cannot point to derived class.  
   (b) Derived class pointer cannot point to base class.  
   (c) Pointers to derived classes cannot be created.  
   (d) Pointer to base class cannot be created.

   answer: b — Derived class pointer cannot point to base class.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Derived class pointer cannot point to base class.** A base class pointer can safely point to a derived object, but a derived class pointer cannot point to a base object without an explicit cast.

   A derived object contains a complete base part inside it. So a base pointer that points to it sees a real, complete base object. This is called *upcasting*, and C++ does it automatically. The reverse is not safe: a plain base object does not have the extra members that the derived class added. If a derived pointer pointed to it, using those extra members would read memory that does not belong to the object. So the compiler refuses this conversion unless you force it with a cast (*downcasting*).

   ```cpp
   Base b; Derived d;
   Base* pb = &d;        // OK: upcasting
   Derived* pd = &b;     // Error: cannot convert Base* to Derived*
   ```

   Why the other options are wrong:
   - **(a)** A base class pointer can point to a derived object; this is the basis of runtime polymorphism.
   - **(c)** Pointers to derived classes can be created like any other pointer.
   - **(d)** Pointers to a base class can also be created, even when the base class is abstract.

   **Remember for the exam**
   - Upcasting (derived → base): implicit and safe.
   - Downcasting (base → derived): needs a cast; `dynamic_cast` checks it at runtime and returns `nullptr` if wrong.
   - Through a base pointer, only base members are visible; virtual functions make the derived version run.

   </blockquote>
   </details>

15. **Which language doesn't support single level inheritance?** *[nipu bhai mcq 745]*  
   (a) C language  
   (b) Java  
   (c) Kotlin  
   (d) C++

   answer: a — C language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) C language.** C is a procedural language with no classes, so it has no inheritance at all, not even single level inheritance.

   *Single level inheritance* (single inheritance) means one class derives from exactly one parent class. To have it, a language needs classes and a way to link them. C is a *procedural* language: programs are built from functions and `struct`s, and C gives no keyword or syntax to make one struct inherit another. Java, Kotlin and C++ are object-oriented and all support single inheritance.

   Why the other options are wrong:
   - **(b) Java** supports single inheritance with `class B extends A`.
   - **(c) Kotlin** supports it with `class B : A()`; the parent must be marked `open`, because Kotlin classes are final by default.
   - **(d) C++** supports it with `class B : public A`.

   **Remember for the exam**

   | Language | Inheritance support |
   |---|---|
   | C | none (procedural, no classes) |
   | C++ | single, multiple, multilevel, hierarchical, hybrid |
   | Java | single, multilevel, hierarchical with classes; multiple only through interfaces |
   | Kotlin / C# | single class inheritance + many interfaces |
   | Python | supports multiple inheritance |

   - C++ was originally called "C with Classes"; classes are what it added to C.

   </blockquote>
   </details>

16. **Which of the following is not a type of inheritance?** *[nipu bhai mcq 747]*  
   (a) Multiple  
   (b) Multilevel  
   (c) Distributive  
   (d) Hierarchical

   answer: c — Distributive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Distributive.** There is no "distributive inheritance" in OOP. The standard types are single, multiple, multilevel, hierarchical and hybrid.

   *Inheritance* is when a new class (child) gets the members of an existing class (parent). The types are named after the shape of the class relationships, as the figure shows.

   ![Five types of inheritance branching from a central Inheritance box: single, multiple, multilevel, hierarchical and hybrid](images/oop-types-of-inheritance.jpg)
   *Figure: The five standard types of inheritance. Source: GeeksforGeeks.*

   Why the other options are wrong (they are real types):
   - **(a) Multiple**: one child class has two or more parent classes.
   - **(b) Multilevel**: a chain, where a class derives from a class that is itself derived (A → B → C).
   - **(d) Hierarchical**: many child classes derive from one parent class.

   **Remember for the exam**

   | Type | Shape | Example |
   |---|---|---|
   | Single | one parent → one child | A → B |
   | Multiple | many parents → one child | A, B → C |
   | Multilevel | chain | A → B → C |
   | Hierarchical | one parent → many children | A → B, A → C |
   | Hybrid | mix of two or more types | can create the diamond problem |

   - Java supports multiple and hybrid inheritance only through interfaces.
   - C++ fixes the diamond problem with `virtual` base classes.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Multiple inheritance.** In `class A : public X, public Y`, class `A` derives from two base classes, `X` and `Y`, at the same time. One child with more than one parent is multiple inheritance.

   In C++, you list all the parent classes after the colon, separated by commas, each with its own access mode. The child then gets the members of every parent. The figure shows the same idea: `AmphibiousVehicle` inherits from both `LandVehicle` and `WaterVehicle`.

   ![Multiple inheritance: LandVehicle and WaterVehicle both point to a single AmphibiousVehicle class](images/oop-multiple-inheritance-land-water-vehicle.webp)
   *Figure: Multiple inheritance, where one class has two parent classes. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Multilevel** is a chain, such as X → Y → A, where each class has only one direct parent.
   - **(c) Hybrid** mixes two or more types (for example, hierarchical plus multiple). The code shows only one pattern.
   - **(d) Hierarchical** means many children share one parent, the opposite shape.

   **Remember for the exam**
   - Constructor order in multiple inheritance follows the declaration list: X(), then Y(), then A(). Destructors run in reverse: ~A(), ~Y(), ~X().
   - If X and Y have a member with the same name, a call is ambiguous; fix it with the scope operator, `X::show()`.
   - Diamond problem: X and Y both derive from Z; use `class X : virtual public Z` to keep only one copy of Z.
   - Java does not allow this with classes; use `implements` with several interfaces instead.

   </blockquote>
   </details>

## Encapsulation & Access Modifiers (15)

1. **Data hiding in OOP is achieved using:** *[nipu bhai mcq 83]*  
   (a) Inheritance  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Abstraction

   answer: b — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Encapsulation.** Encapsulation keeps the data private inside a class and allows access only through the class's methods. This is how data hiding is achieved.

   *Data hiding* means outside code cannot read or change an object's data directly. *Encapsulation* makes this possible: data members are declared `private`, and public methods (getters and setters) are the only way in. A setter can check a value before storing it, for example refusing a negative balance, so the object always stays valid.

   ```java
   class Account {
       private double balance;
       public void deposit(double amt) { if (amt > 0) balance += amt; }
       public double getBalance() { return balance; }
   }
   ```

   Why the other options are wrong:
   - **(a) Inheritance** is about reusing code from a parent class.
   - **(c) Polymorphism** is about one name behaving in many forms.
   - **(d) Abstraction** hides *implementation complexity* (how something works), but the direct tool for hiding *data* is encapsulation with access specifiers.

   **Remember for the exam**
   - Encapsulation = data + methods in one unit (class) + data hiding.
   - Achieved with `private` fields and public getter/setter methods.
   - A fully encapsulated Java class has all fields private.
   - Abstraction is achieved with abstract classes and interfaces; encapsulation with access modifiers.

   </blockquote>
   </details>

2. **How many private member functions are allowed in a class?** *[nipu bhai mcq 86]*  
   (a) Only 1  
   (b) Only 7  
   (c) Only 255  
   (d) As many as required

   answer: d — As many as required  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) As many as required.** C++ and Java put no fixed limit on how many private member functions a class can have.

   A *private member function* is a function that only other members of the same class can call. Programmers use them as helper functions, for example a `validate()` function used inside `setAge()`. A class can have as many of them as the design needs. The only practical limits come from the compiler and memory, not from the language rules.

   Why the other options are wrong:
   - **(a) Only 1**, **(b) Only 7** and **(c) Only 255** are made-up limits. No OOP language restricts the count of private functions to these numbers.

   **Remember for the exam**
   - There is no limit on the number of data members, member functions, constructors or objects of a class.
   - A class can have only one destructor.
   - Members of a C++ `class` are private by default; members of a `struct` are public by default.
   - Private members are reachable only inside the class and by its `friend` functions or classes.
   - Private methods are not inherited for use and cannot be overridden.

   </blockquote>
   </details>

3. **Which access modifier allows access only within the same class?** *[nipu bhai mcq 317]*  
   (a) public  
   (b) protected  
   (c) default  
   (d) private

   answer: d — private  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) private.** A `private` member can be used only inside the class where it is declared.

   *Access modifiers* control where a member can be used. `private` is the most restrictive: no other class can touch the member, not even a subclass or a class in the same package. This is the main tool for data hiding.

   Why the other options are wrong:
   - **(a) public** allows access from everywhere.
   - **(b) protected** allows access in the same package and in subclasses (even in other packages).
   - **(c) default** (no modifier written) allows access anywhere in the same package.

   **Remember for the exam**

   | Modifier | Same class | Same package | Subclass (other package) | Anywhere |
   |---|---|---|---|---|
   | private | Yes | No | No | No |
   | default | Yes | Yes | No | No |
   | protected | Yes | Yes | Yes | No |
   | public | Yes | Yes | Yes | Yes |

   - Most restrictive → least: private < default < protected < public.
   - A top-level class can be only `public` or default.
   - In C++ there is no "default" modifier; class members are private by default.

   </blockquote>
   </details>

4. **What is Encapsulation?** *[nipu bhai mcq 317]*  
   (a) Wrapping data and code into a single unit  
   (b) Creating multiple forms of method  
   (c) Hiding implementation details  
   (d) Inheriting properties from parent

   answer: a — Wrapping data and code into a single unit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Wrapping data and code into a single unit.** Encapsulation means putting data (variables) and the code that works on that data (methods) together in one unit, the class.

   Think of a medicine capsule: several ingredients are packed inside one shell. In the same way, a class packs its fields and its methods together. Usually the fields are made `private` and the methods are `public`, so the outside world uses the object only through its methods. This also gives data hiding as a result.

   Why the other options are wrong:
   - **(b) Creating multiple forms of a method** describes polymorphism (overloading and overriding).
   - **(c) Hiding implementation details** is the classic definition of abstraction. Encapsulation helps with hiding, but its definition is the wrapping into one unit.
   - **(d) Inheriting properties from a parent** is inheritance.

   **Remember for the exam**

   | Point | Encapsulation | Abstraction |
   |---|---|---|
   | Main idea | wrap data + methods in one unit | show essentials, hide complexity |
   | Focus | how data is protected | what an object does |
   | Achieved by | access modifiers, getters/setters | abstract classes, interfaces |

   - Encapsulation gives data hiding, control over data, and easier maintenance.
   - A Java Bean (all private fields + getters/setters) is a fully encapsulated class.

   </blockquote>
   </details>

5. **Which access modifier makes members visible to subclasses only?** *[nipu bhai mcq 318]*  
   (a) public  
   (b) private  
   (c) protected  
   (d) default

   answer: c — protected  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) protected.** A `protected` member is designed to be visible to subclasses, while staying hidden from unrelated outside code.

   The idea of `protected` is "share with my children". A subclass can use protected members of its parent directly, even when the subclass lives in a different package. One small detail: in Java, `protected` members are also visible to all classes in the same package, so "subclasses only" is not exactly true in Java. In C++, protected members are visible only to the class itself, its derived classes and its friends, which fits the question more closely.

   Why the other options are wrong:
   - **(a) public** makes members visible to every class, not just subclasses.
   - **(b) private** hides members even from subclasses.
   - **(d) default** (package-private) allows the same package only; a subclass in another package cannot see it.

   **Remember for the exam**

   | Modifier | Same class | Same package | Subclass (other package) | Other package |
   |---|---|---|---|---|
   | private | Yes | No | No | No |
   | default | Yes | Yes | No | No |
   | protected | Yes | Yes | Yes | No |
   | public | Yes | Yes | Yes | Yes |

   - C++ has three access specifiers (public, protected, private); Java has four (adds default).
   - A protected member under public inheritance stays protected in the derived class.

   </blockquote>
   </details>

6. **Which OOP concept improves security by hiding data?** *[nipu bhai mcq 318]*  
   (a) Inheritance  
   (b) Polymorphism  
   (c) Abstraction  
   (d) Encapsulation

   answer: d — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Encapsulation.** Encapsulation improves security by keeping data `private` and allowing changes only through controlled methods.

   With *encapsulation*, outside code cannot change a field directly. It must call a method, and that method can check the input first. For example, `setPin()` can refuse a PIN that is not four digits. This protects the object's data from wrong or harmful changes, which is why encapsulation is linked to data hiding and security.

   Why the other options are wrong:
   - **(a) Inheritance** is about reusing code from a parent class; it does not hide data.
   - **(b) Polymorphism** is about one name having many behaviours.
   - **(c) Abstraction** hides complex implementation details from the user to reduce complexity. It is about design simplicity rather than protecting data values.

   **Remember for the exam**
   - Encapsulation → data hiding → security.
   - Tools: `private` fields + public getters/setters with validation.
   - Read-only class: give only getters; write-only class: give only setters.
   - Encapsulation also makes code easier to change, because the inside can change without breaking outside code.
   - Abstraction hides *how*; encapsulation hides *data*.

   </blockquote>
   </details>

7. **Using encapsulation data security is ______** *[nipu bhai mcq 319]*  
   (a) Not ensured  
   (b) Ensured to some extent  
   (c) Purely ensured  
   (d) Very low

   answer: b — Ensured to some extent  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Ensured to some extent.** Encapsulation protects data, but not completely. It can still be bypassed, so it gives security only to some extent.

   *Encapsulation* hides data behind `private` and lets outside code reach it only through methods. This blocks accidental and casual misuse. But it is not a full security wall. In C++, a pointer can be pointed at an object's memory and change private data directly. `friend` functions can read private members, and global variables sit outside any class. In Java, the reflection API can open private fields. So encapsulation raises the level of safety, but it does not guarantee pure security.

   Why the other options are wrong:
   - **(a) Not ensured** is too weak; encapsulation clearly adds protection.
   - **(c) Purely ensured** is too strong; pointers, friend functions and reflection can get around it.
   - **(d) Very low** understates its value; data hiding is a real benefit of encapsulation.

   **Remember for the exam**
   - Encapsulation gives data hiding, not encryption.
   - Ways around it: pointers and `friend` (C++), reflection (Java), global variables.
   - Benefits: controlled access, validation in setters, easier maintenance, flexibility.
   - Data hiding is achieved by encapsulation together with access specifiers.

   </blockquote>
   </details>

8. **Which OOP concept binds data and the methods that operate on it and hides internal details?** *[nipu bhai mcq clouditorg exam]*  
   (a) Compilation  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Inheritance

   answer: b — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Encapsulation.** Encapsulation binds data and the methods that work on that data into a class, and hides the internal details from outside code.

   A class is the unit of encapsulation. Inside it, data members are usually `private` and methods are `public`. Outside code calls the methods and never touches the data directly, so the inner details can change without breaking the rest of the program.

   Why the other options are wrong:
   - **(a) Compilation** is the process of translating source code into machine code. It is not an OOP concept.
   - **(c) Polymorphism** means one name with many forms (overloading, overriding).
   - **(d) Inheritance** means a new class reuses the members of an existing class.

   **Remember for the exam**

   | Concept | Keyword to spot in the question |
   |---|---|
   | Encapsulation | binding / wrapping / data hiding / single unit |
   | Abstraction | essential features / hiding complexity |
   | Inheritance | reusability / derive / "is-a" |
   | Polymorphism | many forms / overloading / overriding |

   - Class = unit of encapsulation; object = instance of a class.
   - Encapsulation is implemented with access specifiers (private, protected, public).

   </blockquote>
   </details>

9. **Which OOP characteristic binds data and methods together as one unit?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Projection  
   (b) Encapsulation  
   (c) Polymorphism  
   (d) Inheritance

   answer: b — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Encapsulation.** Encapsulation binds data and the methods that use that data together into a single unit, the class.

   When you design a class, you place fields like `balance` and methods like `deposit()` and `withdraw()` in the same unit. This binding is encapsulation. The fields are normally kept `private`, so the only way to change them is through the methods, which gives data hiding.

   Why the other options are wrong:
   - **(a) Projection** is not an OOP characteristic; it is a term from relational algebra and SQL (choosing columns).
   - **(c) Polymorphism** is the ability of one function name or object to take many forms.
   - **(d) Inheritance** is creating a new class from an existing one to reuse code.

   **Remember for the exam**
   - Four pillars: encapsulation, abstraction, inheritance, polymorphism.
   - Encapsulation = binding data + methods + data hiding.
   - Real-life example: a capsule (medicine inside one shell).
   - Implemented with `private` fields and public getters/setters.
   - Benefits: security, control over data, easier maintenance and testing.

   </blockquote>
   </details>

10. **In oops public, private & protected are** *[nipu bhai mcq 744]*  
   (a) Classes  
   (b) Access Modifiers  
   (c) Interfaces  
   (d) Method signature

   answer: b — Access Modifiers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Access Modifiers.** `public`, `private` and `protected` are keywords that decide *who* is allowed to use a class member (a field or a method). Such keywords are called **access modifiers** (in C++ they are also called *access specifiers*).

   An access modifier is written in front of a member. It sets the member's **visibility** — the parts of the program that can see and use it. This is the tool that makes **encapsulation** (data hiding) possible: you keep the data `private` and open only safe `public` methods.

   ![Tree diagram showing the four Java access modifiers: private, default, protected and public](images/oop-java-access-modifiers-four-types.webp)
   *Figure: The four access modifiers in Java. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Classes — a class is a blueprint for objects, not a keyword that controls access.
   - (c) Interfaces — an interface is a type that lists methods a class must implement.
   - (d) Method signature — a signature is the method name plus its parameter list; it does not include access keywords.

   **Remember for the exam**

   | Modifier | Same class | Same package | Subclass (other package) | Everywhere |
   |---|---|---|---|---|
   | `private` | Yes | No | No | No |
   | default (no keyword) | Yes | Yes | No | No |
   | `protected` | Yes | Yes | Yes | No |
   | `public` | Yes | Yes | Yes | Yes |

   - Order from most to least restrictive: private → default → protected → public.
   - A top-level Java class can only be `public` or default.
   - C++ has only three: private, protected, public. A C++ `class` is private by default; a `struct` is public by default.
   - Non-access modifiers (static, final, abstract) are a different group.

   </blockquote>
   </details>

11. **Which statement is TRUE regarding protected members?** *[nipu bhai mcq 745]*  
   (a) They can be accessed from anywhere  
   (b) They can be accessed directly by derived classes  
   (c) They can only be accessed inside the same class  
   (d) They cannot be inherited

   answer: b — They can be accessed directly by derived classes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) They can be accessed directly by derived classes.** The keyword `protected` hides a member from outside code but still lets child (derived) classes use it directly.

   A **derived class** (subclass) is a class that inherits from another class, called the **base class**. When the base class marks a member `protected`, the derived class can read or change it by name, as if it were its own. Code that is neither in the class nor in a subclass cannot. So `protected` sits in the middle: more open than `private`, more closed than `public`.

   ```cpp
   class Base {
   protected:
       int speed;
   };
   class Car : public Base {
   public:
       void set() { speed = 100; }
   };
   ```

   Here `Car::set()` uses `speed` directly. But `main()` cannot write `obj.speed`.

   **Why the other options are wrong**

   - (a) Accessible from anywhere — that describes `public`.
   - (c) Only inside the same class — that describes `private`.
   - (d) Cannot be inherited — protected members are inherited; that is the whole point of the keyword.

   **Remember for the exam**

   | Access | Own class | Derived class | Outside code |
   |---|---|---|---|
   | `private` | Yes | No | No |
   | `protected` | Yes | Yes | No |
   | `public` | Yes | Yes | Yes |

   - In C++, `friend` functions/classes can also reach private and protected members.
   - In Java, `protected` also gives access to every class in the same package.

   </blockquote>
   </details>

12. **A private member of a class is visible to** *[nipu bhai mcq 744]*  
   (a) every where  
   (b) in sub class  
   (c) members to same package  
   (d) only members of same class

   answer: d — only members of same class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) only members of same class.** A `private` member can be used only by code written inside the class that declares it.

   `private` is the most restrictive access modifier. It is the main tool of **data hiding**: the field stays locked inside its class, and outside code must go through `public` methods such as getters and setters. In Java, a private field is not visible to subclasses and not visible to other classes in the same package.

   ```java
   class Account {
       private double balance;
       public double getBalance() { return balance; }
   }
   ```

   Another class cannot write `acc.balance`, but it can call `acc.getBalance()`.

   **Why the other options are wrong**

   - (a) Everywhere — that is `public`.
   - (b) In subclass — that is `protected`. A subclass does not get direct access to a private member.
   - (c) Members of the same package — that is Java's default (package-private) access.

   **Remember for the exam**

   - private → same class only.
   - default → same package.
   - protected → same package + subclasses.
   - public → everywhere.
   - Private methods cannot be overridden, because a subclass cannot see them.
   - A constructor can be private (used in the Singleton pattern).

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Member functions/friends with permitted access of class A.** In C++, a `private` member such as `x` can be used directly only by the member functions of class `A` and by functions or classes that `A` declares as its `friend`.

   A **member function** is a function defined inside the class. A **friend** is an outside function or class that the class explicitly trusts with the keyword `friend`. Both of them may read and write `x`. Nobody else may.

   ```cpp
   class A {
   private:
       int x;
   public:
       void set(int v) { x = v; }
       friend void show(A a);
   };
   void show(A a) { std::cout << a.x; }
   ```

   Writing `a.x = 5;` inside `main()` gives a compile error: `x` is private.

   **Why the other options are wrong**

   - (a) Any class — that would make `x` public.
   - (b) Derived classes — a child class inherits `x` but cannot touch it directly; it must use public or protected functions of `A`.
   - (c) Any object of class A — using an object from outside code (`obj.x`) is still outside access and is not allowed.

   **Remember for the exam**

   - In C++, members of a `class` are private by default; members of a `struct` are public by default.
   - Access in C++ is per class, not per object: a member function of `A` can read `x` of another `A` object.
   - Friendship is not inherited and not mutual.

   </blockquote>
   </details>

14. **Suppose B is derived from A. A has a private member x.** *[nipu bhai mcq 747]*  
   Can B directly access x? [nipu bhai mcq 747]

   (a) Yes, always  
   (b) No  
   (c) Yes, if B is in the same package  
   (d) Yes, if x is static

   answer: b — No  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) No.** A derived class B can never directly use a `private` member of its base class A.

   When B inherits from A, the private member `x` still exists inside every B object, because it is part of the A portion. But the compiler blocks B's own code from naming `x`. B can reach it only indirectly, through public or protected methods that A provides (for example a getter `getX()`). If A wants its children to use `x` directly, it must declare `x` as `protected`.

   ```java
   class A { private int x = 10; }
   class B extends A {
       void show() { System.out.println(x); }
   }
   ```

   This gives a compile error: `x has private access in A`.

   **Why the other options are wrong**

   - (a) Yes, always — false; private blocks subclasses.
   - (c) Yes, if B is in the same package — the same package helps only default and protected members, not private ones.
   - (d) Yes, if x is static — `static` means one copy shared by the class; it does not change access. A private static field is still private.

   **Remember for the exam**

   | Member in parent | Can child use it directly? |
   |---|---|
   | `private` | No (only through parent's methods) |
   | default | Only if the child is in the same package |
   | `protected` | Yes |
   | `public` | Yes |

   - Private members are not inherited in the usable sense, and private methods cannot be overridden.

   </blockquote>
   </details>

15. **Which statement best distinguishes abstraction from encapsulation?** *[nipu bhai mcq 747]*  
   (a) Abstraction hides implementation details; encapsulation controls access to data  
   (b) Abstraction means inheritance; encapsulation means polymorphism  
   (c) Both are exactly the same  
   (d) Encapsulation hides only methods

   answer: a — Abstraction hides implementation details; encapsulation controls access to data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Abstraction hides implementation details; encapsulation controls access to data.** Abstraction is about *showing only what the user needs*. Encapsulation is about *wrapping data and methods together and guarding the data*.

   **Abstraction** hides *how* something works and shows only *what* it does. When you use an ATM, you press "Withdraw" without knowing the internal steps. In code, abstraction is done with abstract classes and interfaces.

   **Encapsulation** puts the data (fields) and the methods that use it into one unit — the class — and keeps the data `private`. Outside code changes it only through controlled `public` methods (getters and setters). Your account balance inside the bank system is protected this way.

   **Why the other options are wrong**

   - (b) Abstraction is inheritance; encapsulation is polymorphism — no; these are four separate OOP pillars.
   - (c) Both are exactly the same — no; they solve different problems, though they often work together.
   - (d) Encapsulation hides only methods — no; it mainly hides data (fields).

   **Remember for the exam**

   | Point | Abstraction | Encapsulation |
   |---|---|---|
   | Hides | Implementation (complexity) | Data (internal state) |
   | Level | Design level | Implementation level |
   | Achieved by | Abstract class, interface | Access modifiers, getters/setters |
   | Question it answers | What does it do? | How is the data protected? |

   - The four pillars of OOP: Encapsulation, Abstraction, Inheritance, Polymorphism.
   - Data hiding is a result of encapsulation.

   </blockquote>
   </details>

## Exception Handling (11)

1. **The catching of base class exception _______ in java.** *[nipu bhai mcq 84]*  
   (a) After derived class is not allowed by compiler  
   (b) Before derived class is not allowed by compiler  
   (c) Before derived class is allowed  
   (d) After derived class can't be done

   answer: b — Before derived class is not allowed by compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Before derived class is not allowed by compiler.** In Java, if a `catch` for a base (parent) exception comes before a `catch` for its derived (child) exception, the child's catch can never run, so the compiler reports an error.

   When an exception is thrown, Java checks the catch blocks from top to bottom and runs the **first** one whose type matches. A parent type matches all its children. So if `catch (Exception e)` is first, it swallows every `IOException` too, and the later `catch (IOException e)` becomes **unreachable code**. Java does not allow unreachable code, so compilation fails with a message like "exception IOException has already been caught".

   ```java
   try { ... }
   catch (Exception e) { }
   catch (IOException e) { }
   ```

   The fix is to put the most specific (child) exception first and the general (parent) one last.

   **Why the other options are wrong**

   - (a) After derived class is not allowed — wrong; parent after child is the correct, legal order.
   - (c) Before derived class is allowed — wrong; Java rejects it.
   - (d) After derived class can't be done — wrong; it can and should be done.

   **Remember for the exam**

   - Order of catch blocks: specific (child) first, general (parent) last.
   - Java: wrong order → compile error. C++: wrong order compiles (maybe with a warning), but the derived handler never runs.
   - In a multi-catch (`catch (A | B e)`), A and B must not be parent and child.

   </blockquote>
   </details>

2. **To catch more than one exception in one catch block, how are the exceptions separated in the syntax?** *[nipu bhai mcq 84]*  
   (a) Vertical bar  
   (b) Hyphen  
   (c) Plus  
   (d) Modulus

   answer: a — Vertical bar  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Vertical bar.** From Java 7, one catch block can handle several exception types by separating them with the pipe symbol `|`, which is called the vertical bar.

   This feature is called **multi-catch**. It removes repeated code when two exceptions need the same handling.

   ```java
   try {
       int n = Integer.parseInt(s);
       int r = 10 / n;
   } catch (NumberFormatException | ArithmeticException e) {
       System.out.println("Bad input: " + e);
   }
   ```

   **Why the other options are wrong**

   - (b) Hyphen `-`, (c) Plus `+`, (d) Modulus `%` — none of these is valid syntax inside a catch parameter.

   **Remember for the exam**

   - Multi-catch came in **Java 7**.
   - The catch parameter `e` in a multi-catch is implicitly **final** — you cannot assign a new value to it.
   - The listed types must not be parent and child of each other (for example `IOException | Exception` is a compile error).
   - Java 7 also added **try-with-resources**, which closes resources automatically.
   - C# uses `when` filters instead; Python uses a tuple: `except (A, B):`.

   </blockquote>
   </details>

3. **Which among the following handles the undefined class in program?** *[nipu bhai mcq 84]*  
   (a) ClassNotFound  
   (b) NoClassException  
   (c) ClassFoundException  
   (d) ClassNotFoundException

   answer: d — ClassNotFoundException  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ClassNotFoundException.** When a program tries to load a class by its name at run time and that class does not exist on the classpath, Java throws `ClassNotFoundException`.

   The **classpath** is the list of folders and JAR files where the JVM looks for `.class` files. This exception usually comes from methods that load a class by a string name, such as `Class.forName("com.mysql.jdbc.Driver")` or `ClassLoader.loadClass()`. It is a **checked** exception, so the compiler forces you to catch it or declare it with `throws`.

   ```java
   try {
       Class.forName("Abc");
   } catch (ClassNotFoundException e) {
       System.out.println("Class not found");
   }
   ```

   **Why the other options are wrong**

   - (a) ClassNotFound, (b) NoClassException, (c) ClassFoundException — no such classes exist in Java's standard library.

   **Remember for the exam**

   | | ClassNotFoundException | NoClassDefFoundError |
   |---|---|---|
   | Type | Checked exception | Error (unchecked) |
   | When | Loading a class by name (`Class.forName`) fails | Class was present at compile time but missing at run time |
   | Thrown by | Application code / class loader call | JVM |

   - Other common ones: `NullPointerException`, `ArithmeticException` (divide by zero), `ArrayIndexOutOfBoundsException`, `NumberFormatException`.

   </blockquote>
   </details>

4. **What is an exception?** *[nipu bhai mcq 84]*  
   (a) Problem arising during compile time  
   (b) Problem arising during runtime  
   (c) Problem in syntax  
   (d) Problem in IDE

   answer: b — Problem arising during runtime  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Problem arising during runtime.** An exception is an unwanted event that happens while the program is running and breaks the normal flow of instructions.

   The code compiles fine, but during execution something goes wrong — for example dividing by zero, opening a file that does not exist, or reading past the end of an array. The program creates an exception object that describes the problem. If the program catches it with `try`/`catch`, it can recover; if not, the program stops and prints an error.

   **Why the other options are wrong**

   - (a) Problem at compile time — those are compile errors, found by the compiler before the program runs.
   - (c) Problem in syntax — a syntax error is also a compile-time error, not an exception.
   - (d) Problem in IDE — the IDE (editor) is only a tool; it has nothing to do with exceptions.

   **Remember for the exam**

   - Exception handling keywords in Java: `try`, `catch`, `finally`, `throw`, `throws`.
   - **Checked** exceptions (e.g. `IOException`) are checked by the compiler — you must handle or declare them, even though they still happen at run time.
   - **Unchecked** exceptions (subclasses of `RuntimeException`) are not checked by the compiler.
   - **Error** (e.g. `OutOfMemoryError`, `StackOverflowError`) means a serious JVM problem that a program usually should not catch.

   </blockquote>
   </details>

5. **What are two exception classes in hierarchy of java exceptions class?** *[nipu bhai mcq 84]*  
   (a) Runtime exceptions only  
   (b) Compile time exceptions only  
   (c) Runtime exceptions and other exceptions  
   (d) Other exceptions

   answer: c — Runtime exceptions and other exceptions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Runtime exceptions and other exceptions.** The `Exception` class in Java has two kinds of children: `RuntimeException` and its subclasses (unchecked), and all the *other* exceptions (checked).

   At the top of the tree is `Throwable`. It has two direct children: `Error` (serious JVM problems) and `Exception` (problems a program can handle). Inside `Exception`, the class `RuntimeException` forms one branch; every other exception class forms the second branch. Note: if a question asks for the two children of `Throwable`, the answer is **Exception and Error** — but that pair is not among these options, so (c) is the standard answer here.

   ![Java exception hierarchy: Object, then Throwable, which splits into Error and Exception; Exception splits into run-time (unchecked) and compile-time (checked) exceptions](images/oop-java-exception-hierarchy-throwable.webp)
   *Figure: Hierarchy of Java exception classes. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Runtime exceptions only — leaves out the whole checked branch.
   - (b) Compile time exceptions only — leaves out the unchecked branch.
   - (d) Other exceptions — again only one branch.

   **Remember for the exam**

   | Branch | Checked by compiler? | Examples |
   |---|---|---|
   | RuntimeException (unchecked) | No | `ArithmeticException`, `NullPointerException`, `ArrayIndexOutOfBoundsException` |
   | Other exceptions (checked) | Yes | `IOException`, `SQLException`, `ClassNotFoundException` |
   | Error (unchecked) | No | `OutOfMemoryError`, `StackOverflowError` |

   - Root of all exceptions and errors: `Throwable` (whose parent is `Object`).

   </blockquote>
   </details>

6. **Which are the two blocks that are used to check error and handle the error?** *[nipu bhai mcq 84]*  
   (a) Try and catch  
   (b) Trying and catching  
   (c) Do and while  
   (d) TryDo and Check

   answer: a — Try and catch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Try and catch.** The `try` block holds the code that might cause an error, and the `catch` block holds the code that handles that error.

   Put risky statements inside `try`. If an exception occurs there, Java jumps straight to the matching `catch` block, skipping the rest of the `try`. After the catch runs, the program continues normally instead of crashing.

   ```java
   try {
       int r = 10 / 0;
   } catch (ArithmeticException e) {
       System.out.println("Cannot divide by zero");
   }
   ```

   **Why the other options are wrong**

   - (b) Trying and catching — not keywords; the real keywords are `try` and `catch`.
   - (c) Do and while — these build a loop, not error handling.
   - (d) TryDo and Check — no such keywords exist.

   **Remember for the exam**

   | Keyword | Job |
   |---|---|
   | `try` | Wraps code that may throw an exception |
   | `catch` | Handles a specific exception type |
   | `finally` | Always runs (clean-up), whether an exception happens or not |
   | `throw` | Throws one exception object manually |
   | `throws` | Declares in a method header which exceptions it may pass up |

   - A `try` must be followed by at least one `catch` or a `finally` (or be a try-with-resources).

   </blockquote>
   </details>

7. **Which of these keywords is not a part of exception handling?** *[nipu bhai mcq 306]*  
   (a) try  
   (b) finally  
   (c) thrown  
   (d) catch

   answer: c — thrown  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) thrown.** `thrown` is not a Java keyword. Java's exception handling uses exactly five keywords: `try`, `catch`, `finally`, `throw` and `throws`.

   The trap here is the similar spelling. `throw` (no s) is used inside a method body to throw one exception object. `throws` (with s) is used in a method header to declare which exceptions the method may pass to its caller. There is no `thrown`.

   ```java
   void check(int age) throws IllegalArgumentException {
       if (age < 18) throw new IllegalArgumentException("Too young");
   }
   ```

   **Why the other options are wrong**

   - (a) try — a real keyword; it wraps risky code.
   - (b) finally — a real keyword; its block always runs for clean-up.
   - (d) catch — a real keyword; it handles the exception.

   **Remember for the exam**

   | | `throw` | `throws` |
   |---|---|---|
   | Where | Inside a method body | In the method signature |
   | Followed by | An exception **object** (`new X()`) | Exception **class names** |
   | How many | One at a time | Several, separated by commas |

   - `final`, `finally` and `finalize()` are three different things: a modifier, an exception block, and an old clean-up method of `Object`.

   </blockquote>
   </details>

8. **Which of the following is a universal class for exception handling?** *[nipu bhai mcq 745]*  
   (a) Object  
   (b) Errors  
   (c) Exceptions  
   (d) Maths

   answer: c — Exceptions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Exceptions.** The `Exception` class can catch any normal exception, because all ordinary exceptions are subclasses of it. So it acts as the universal (catch-all) handler class.

   Because a parent type matches all of its children, writing `catch (Exception e)` will handle `IOException`, `ArithmeticException`, `NullPointerException` and every other exception type. That is why it is used as a general handler, usually placed as the **last** catch block.

   ```java
   try { ... }
   catch (ArithmeticException e) { ... }
   catch (Exception e) { System.out.println("Something else went wrong"); }
   ```

   **Why the other options are wrong**

   - (a) Object — the root of every Java class, but it is not an exception class; you cannot catch or throw an `Object`.
   - (b) Errors — `Error` represents serious JVM problems (like `OutOfMemoryError`) that a program normally should not handle.
   - (d) Maths — `Math` is a utility class for math functions; it has nothing to do with exceptions.

   **Remember for the exam**

   - The true root of everything that can be thrown is `Throwable`; it has two children, `Exception` and `Error`.
   - `catch (Exception e)` catches all exceptions but not `Error`s; `catch (Throwable t)` catches both.
   - In C++, `catch (...)` is the catch-all handler.
   - A general catch must come after the specific ones, or Java gives a compile error.

   </blockquote>
   </details>

9. **Which among the following handles the undefined class exception in the program?** *[nipu bhai mcq 745]*  
   (a) ClassNotFound  
   (b) NoClassException  
   (c) ClassFoundException  
   (d) ClassNotFoundException handles the undefined class exception in program

   answer: d — ClassNotFoundException handles the undefined class exception in program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ClassNotFoundException.** When a program tries to load a class by name at run time and that class cannot be found, Java throws `ClassNotFoundException`. Option (d) is the one that names this class.

   It is thrown mainly by `Class.forName()`, `ClassLoader.loadClass()` and similar methods, when the requested `.class` file is not on the **classpath** (the list of places where the JVM looks for classes). It is a **checked** exception, so the compiler makes you catch it or declare it.

   ```java
   try {
       Class.forName("com.example.Missing");
   } catch (ClassNotFoundException e) {
       System.out.println("Class not found");
   }
   ```

   **Why the other options are wrong**

   - (a) ClassNotFound — not a real class name; the real name ends with `Exception`.
   - (b) NoClassException — does not exist in Java.
   - (c) ClassFoundException — does not exist either; finding a class is not an error. The book's key (c) is wrong.

   **Remember for the exam**

   - `ClassNotFoundException` → checked exception, thrown when loading a class by name fails.
   - `NoClassDefFoundError` → an Error, thrown by the JVM when a class that existed at compile time is missing at run time.
   - Typical cause: a missing JDBC driver JAR when calling `Class.forName(...)`.

   </blockquote>
   </details>

10. **How many catch blocks can you use with a single Try block?** *[nipu bhai mcq 746]*  
   (a) Only 2  
   (b) Only 1  
   (c) Maximum 256  
   (d) As many as required

   answer: d — As many as required  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) As many as required.** One `try` block can be followed by any number of `catch` blocks — one for each kind of exception you want to handle differently. There is no fixed limit.

   When an exception occurs, Java checks the catch blocks from top to bottom and runs only the **first** one that matches. The rest are skipped. So the order matters: put specific (child) exceptions first and general (parent) exceptions last.

   ```java
   try {
       int x = 10 / 0;
       int[] a = new int[3];
       a[5] = x;
   } catch (ArithmeticException e) {
       System.out.println("Divide by zero");
   } catch (ArrayIndexOutOfBoundsException e) {
       System.out.println("Bad index");
   } catch (Exception e) {
       System.out.println("Other problem");
   }
   ```

   Output: `Divide by zero`. The division fails first, Java jumps to the first matching catch, and the array line never runs.

   **Why the other options are wrong**

   - (a) Only 2, (b) Only 1, (c) Maximum 256 — the language sets no such limit.

   **Remember for the exam**

   - Only one catch block runs per exception.
   - Parent exception before child → compile error in Java (unreachable catch).
   - A `try` needs at least one `catch` or one `finally`.
   - Only one `finally` block is allowed per `try`.
   - Java 7 multi-catch: `catch (A | B e)`.

   </blockquote>
   </details>

11. **When does the Array Index Out Of Bounds Exception occur?** *[nipu bhai mcq 728]*  
   (a) Compile-time  
   (b) Run-time  
   (c) Not an error  
   (d) Not an exception at all

   answer: b — Run-time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Run-time.** `ArrayIndexOutOfBoundsException` happens while the program is running, when code tries to use an array index that is negative or greater than or equal to the array's length.

   The compiler does not know the actual index values that will be used, so the code compiles without any error. Only at run time does the JVM check each array access. If the index is invalid, it throws this exception.

   ```java
   int[] a = {1, 2, 3};
   System.out.println(a[3]);
   ```

   Valid indexes are 0, 1 and 2. Using `a[3]` compiles fine but throws `ArrayIndexOutOfBoundsException` when run.

   **Why the other options are wrong**

   - (a) Compile-time — the compiler does not check index values.
   - (c) Not an error — it is a real problem that stops the program if not caught.
   - (d) Not an exception at all — it is an exception class in `java.lang`.

   **Remember for the exam**

   - It is an **unchecked** exception (subclass of `RuntimeException`, through `IndexOutOfBoundsException`).
   - Sibling: `StringIndexOutOfBoundsException` for bad string indexes.
   - Valid array index range: `0` to `length - 1`.
   - In C/C++ there is no such check; an out-of-range index gives **undefined behaviour** instead of an exception.

   </blockquote>
   </details>

## Abstract Classes (2)

1. **We cannot create instance of** *[nipu bhai mcq 744]*  
   (a) Anonymous class  
   (b) Nested class  
   (c) Parent class  
   (d) Abstract class

   answer: d — Abstract class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Abstract class.** An abstract class cannot be instantiated — you cannot write `new Shape()` if `Shape` is abstract — because it is incomplete.

   An **abstract class** is a class declared with the keyword `abstract`. It may contain **abstract methods**, which have no body. Since some behaviour is missing, Java does not let you create an object of it directly. Instead, you write a **concrete** subclass that fills in every abstract method, and you create objects of that subclass. An abstract class reference can still point to a subclass object.

   ```java
   abstract class Shape { abstract double area(); }
   class Circle extends Shape {
       double r = 2;
       double area() { return 3.14 * r * r; }
   }
   Shape s = new Circle();
   ```

   **Why the other options are wrong**

   - (a) Anonymous class — the class has no name, but writing it creates an object right away.
   - (b) Nested class — a class inside another class; objects can be created from it.
   - (c) Parent class — an ordinary parent (base) class can be instantiated unless it is abstract.

   **Remember for the exam**

   - An abstract class **can** have constructors, normal methods, fields and static methods.
   - It can have zero abstract methods, but if a class has even one abstract method, the class must be abstract.
   - An interface cannot be instantiated either.
   - A class cannot be both `abstract` and `final`.
   - In C++, a class with at least one pure virtual function (`virtual void f() = 0;`) is abstract.

   </blockquote>
   </details>

2. **Which of following does not have a body** *[nipu bhai mcq 744]*  
   (a) An Interface  
   (b) A Class  
   (c) An Abstract Method  
   (d) none of above

   answer: c — An Abstract Method  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) An Abstract Method.** An abstract method is declared with only its signature (name, parameters and return type) and ends with a semicolon — it has no body `{ }`.

   The body is supplied later by the subclass that **overrides** the method. This forces every subclass to give its own version of the behaviour.

   ```java
   abstract class Animal {
       abstract void sound();
   }
   class Dog extends Animal {
       void sound() { System.out.println("Bark"); }
   }
   ```

   **Why the other options are wrong**

   - (a) An Interface — an interface is declared with a body `{ ... }` that lists its members. Its plain methods are abstract, but the interface itself has a body, and since Java 8 it can even hold `default` and `static` methods with bodies.
   - (b) A Class — every class has a body in braces.
   - (d) none of above — wrong, because (c) is correct.

   **Remember for the exam**

   - An abstract method can exist only inside an abstract class (or an interface).
   - An abstract method cannot be `private`, `static` or `final`, because it must be overridden.
   - A subclass must override all abstract methods, or it must be declared abstract itself.
   - C++ equivalent: a **pure virtual function**, `virtual void sound() = 0;`.

   </blockquote>
   </details>
