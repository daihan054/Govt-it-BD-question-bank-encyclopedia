<!-- TOC START -->
**Table of Contents** — 4 subtopics · 31 questions

- [Python (15)](#python-15)
- [Mobile & Android Development (8)](#mobile--android-development-8)
- [Visual Basic & .NET (7)](#visual-basic--net-7)
- [Language Classification & Translators (1)](#language-classification--translators-1)

<!-- TOC END -->

---

## Python (15)

1. **Which keyword is used to define a function in Python programming language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) function  
    খ) define  
    গ) def  
    ঘ) func

    answer: গ — def  
    explanation: Python প্রোগ্রামিং ভাষায় ফাংশন ডিফাইন করতে `def` কীওয়ার্ড ব্যবহার করা হয় (যেমন: `def my_func():`)।

2. **Which function is used by the for loop in Python?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) couple  
    খ) range  
    গ) excuse  
    ঘ) control

    answer: খ — range  
    explanation: Python-এ `for` লুপ নির্দিষ্ট সংখ্যক বার চালানোর জন্য সাধারণত `range()` ফাংশন ব্যবহৃত হয় (যেমন: `for i in range(5):`)।

3. **Which keyword is used to define a function in Python?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 52], [Combined Bank Officer (IT) 2026 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) function  
   (b) define  
   (c) def  
   (d) func

   answer: c — def
   explanation: def is the keyword that starts a function definition in Python.

4. **To start Python from the command prompt, use the command _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) execute python  
   b) go python  
   c) python  
   d) run python

   answer: c — python  
   explanation: Typing python (or python3) at the shell prompt starts the interactive interpreter.

5. **What is the output of the following code?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)], [nipu bhai mcq clouditorg exam]*
   ```python
   print 9//2
   ```
   (a) 4.5  
   (b) 4.0  
   (c) 4  
   (d) Error

   answer: c — 4  
   explanation: // is floor division, so 9//2 gives the integer 4 (the print without parentheses is Python 2 syntax).

6. **If List= [1,2,3,4,5] and write List[3] = List[1] then what will be List[3]?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 1  
   b) 3  
   c) 2  
   d) 4

   answer: c — 2  
   explanation: List[1] is 2, so assigning it to List[3] makes that element 2.

7. **In programming language DRY principle makes the code.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) reusable  
   b) loop forever  
   c) repetitive  
   d) complex

   answer: a — reusable  
   explanation: Don't Repeat Yourself means each piece of knowledge lives in one place, so code is factored into reusable pieces.

8. **Which following code syntax shows a valid use of curly braces ‘{}’ in python?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   a) A={'one':1, 'two':2}  
   b) if(A>5) {print("Hello")}  
   c) A= {range(6)}  
   d) B={A=5}

   answer: a — A={'one':1, 'two':2}  
   explanation: Braces build a dict of key:value pairs (or a set); Python uses indentation, not braces, for blocks.

9. **Which of the following languages causes ‘Indentation Errors’ for not using tabs properly?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 180 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*  
   a) JavaScript  
   b) Python  
   c) Java  
   d) Ruby

   answer: b — Python  
   explanation: Python uses indentation to delimit blocks, so mixing tabs and spaces raises an IndentationError.

10. **What is the output of following code? print 9//2** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) 4  
   B) 4.0  
   C) 4.5  
   D) Error

   answer: A — 4  
   explanation: Floor division of two integers gives an integer, so 9//2 is 4.

11. **What are the values of the following expressions? 2** (3**2), (2**3) **2, 2**3**2** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) 64, 512, 64  
   B) 64, 64, 64  
   C) 512, 512, 512  
   D) 512, 64, 512

   answer: D — 512, 64, 512  
   explanation: The `**` operator is right-associative, so `2**(3**2)` and `2**3**2` both give 2⁹ = 512, while `(2**3)**2` is 8² = 64.

12. **What is the output of the code shown?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*
   ```python
   '%(qty)d more %(food)s' % {'qty': 1, 'food': 'spam'}
   ```

   (a) Error  
   (b) 1 more spam  
   (c) No output  
   (d) 1 more foods

   answer: b — 1 more spam  
   explanation: This is Python's old `%` string formatting with a **dictionary**. `%(qty)d` takes the value of key `qty` (1) as an integer, and `%(food)s` takes the value of key `food` (`spam`) as a string. So the result is **1 more spam**.

13. **What is the output of the following Python code?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017]*
   ```python
   print(9 // 2)
   ```

   (a) 4  
   (b) 4.0  
   (c) 4.5  
   (d) Error

   answer: a — 4  
   explanation: The book marks (b), but `//` is floor division. When both operands are integers, the result is also an integer: 9 // 2 = **4**. The result is a float (like 4.0) only when at least one operand is a float, e.g. `9.0 // 2` gives `4.0`. Plain `/` would give 4.5.

14. **Which of these is not a core data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 314], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017]*  
   A) Lists  
   B) Dictionary  
   C) Class  
   D) Tuples+95

   answer: C — Class  
   explanation: Lists, dictionaries and tuples are built-in core data types; a class is a user-defined construct.

15. **Which of the following function converts a string into float in Python?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017], [nipu bhai mcq clouditorg exam]*  
   A) int (x [, base])  
   B) float(x)  
   C) long (x [, base])  
   D) str(x)

   answer: B — float(x)  
   explanation: float("3.14") converts the string to the floating-point number 3.14.

## Mobile & Android Development (8)

1. **আইওএস (IOS) মোবাইল অপারেটিং সিস্টেমটি কোন প্রতিষ্ঠান বাজারজাত করে?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*  
   (a) অ্যাপেল  
   (b) গুগল  
   (c) মাইক্রোসফট  
   (d) আইবিএম

   answer: a — অ্যাপেল  
   explanation: iOS is developed and sold by Apple for the iPhone and iPad.

2. **What is the API level of Android version 11?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 926]*  
   (a) 24  
   (b) 25  
   (c) 31  
   (d) None of the above

   answer: d — None of the above  
   explanation: Android 11 is API level 30; 24 and 25 are Nougat and 31 is Android 12.

3. **What is the Internal Codename of Android version 8.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 926]*  
   (a) Red Velvet Cake  
   (b) Oatmeal Cookie  
   (c) Snow Cone  
   (d) Jelly Bean

   answer: b — Oatmeal Cookie  
   explanation: Android 8.0 shipped publicly as Oreo, and its internal dessert codename was Oatmeal Cookie.

4. **Which language was used to build Android Operating System?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*  
   a) Java  
   b) Python  
   c) Kotlin  
   d) Android is not an operating system

   answer: a — Java  
   explanation: The Android application framework and most of its system services are written in Java, on top of a Linux kernel written in C.

5. **Which of the following program helps you to learn Android programming?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) C  
   B) SQL  
   C) Java  
   D) HTML

   answer: C — Java  
   explanation: Java is the classic language of Android app development.

6. **Which of the following programming language helps you to learn Android programming?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   A) C  
   B) SQL  
   C) Java  
   D) Python

   answer: C — Java  
   explanation: Android apps were traditionally written in Java, with Kotlin now the preferred alternative.

7. **What smart phones are compatible of .apk file?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Microsoft  
   B) IOS  
   C) Symbian  
   D) Android

   answer: D — Android  
   explanation: An .apk is an Android Package, the installer format for Android apps.

8. **Which smartphone operating system is compatible with .apk files?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   (a) Microsoft  
   (b) Symbian  
   (c) iOS  
   (d) Android

   answer: d — Android  
   explanation: **Android** is the only system in the list that uses **.apk** (Android Package) files, which are used to distribute and install Android apps. iOS uses .ipa files, and Windows phones and Symbian used their own formats.

## Visual Basic & .NET (7)

1. **.NET can be used in the following-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) Development of Desktop Applications  
   (b) Development of Micro services and containers  
   (c) Development of Cloud Applications  
   (d) All of the above statements are true

   answer: d — All of the above statements are true  
   explanation: .NET is a general-purpose platform used for desktop apps, web and cloud services, and containerised microservices.

2. **Microsoft .NET is ________** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) Open Source  
   B) Closed Source  
   C) Browser  
   D) None of these

   answer: A — Open Source  
   explanation: Microsoft released .NET Core under the MIT licence in 2014, and modern .NET is developed openly on GitHub.

3. **The reference library of Visual Basic books is called ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. MSDN library  
   b. Help library  
   c. Contents  
   d. Topic pane

   answer: a — MSDN library  
   explanation: MSDN (Microsoft Developer Network) is the reference documentation set shipped with Visual Studio.

4. **A variable declared inside a method is called ________.** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Static variable  
   b. Local variable  
   c. Private variable  
   d. Serial variable

   answer: b — Local variable  
   explanation: A variable declared inside a method exists only while that method runs and is visible only within it.

5. **Which of the method is used to display the form as model in VB.NET platform?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. showdialog()  
   b. activate()  
   c. loaddialog()  
   d. show()

   answer: a — showdialog()  
   explanation: ShowDialog() opens the form modally, blocking the rest of the application until it is closed; Show() opens it modelessly.

6. **The tool provided with .NET framework register assemblies for use by COM is ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Regasm  
   b. Regsvr32  
   c. ILDASM  
   d. Regedit

   answer: a — Regasm  
   explanation: The Assembly Registration Tool (regasm.exe) writes the metadata of a .NET assembly into the registry so COM clients can use it.

7. **Find any errors in the following BankAccount constructor in C#.NET public int BankAccount(){ balance=0; }** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Name  
   b. Formal parameters  
   c. Return type  
   d. None

   answer: c — Return type  
   explanation: A constructor must have no return type, so "public int BankAccount()" is invalid — the int makes it an ordinary method.

## Language Classification & Translators (1)

1. **What is the full form of IDE in programming?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Integrated Development Environment  
   (b) Internet Development Environment  
   (c) Internal Design Engine  
   (d) Integrated Data Execution

   answer: a — Integrated Development Environment  
   explanation: IDE (Integrated Development Environment) is a software application that provides tools for programmers to write, edit, debug, and test code in a single environment. \*\*Examples of IDEs:\*\* Visual Studio Code, Eclipse, PyCharm, IntelliJ IDEA.
