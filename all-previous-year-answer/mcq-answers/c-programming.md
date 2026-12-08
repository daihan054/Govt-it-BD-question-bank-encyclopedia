<!-- TOC START -->
**Table of Contents** — 10 subtopics · 413 questions

- [Output Tracing (92)](#output-tracing-92)
  - [Previous Year Questions (47)](#previous-year-questions-47)
  - [Practice Questions (45)](#practice-questions-45)
- [Arrays & Functions (59)](#arrays--functions-59)
  - [Arrays & Functions (58)](#arrays--functions-58)
    - [Previous Year Questions (17)](#previous-year-questions-17)
    - [Practice Questions (41)](#practice-questions-41)
  - [Off-topic / Misplaced Questions (1)](#off-topic--misplaced-questions-1)
    - [Previous Year Questions (1)](#previous-year-questions-1)
- [Data Types & Variables (57)](#data-types--variables-57)
  - [Previous Year Questions (22)](#previous-year-questions-22)
  - [Practice Questions (35)](#practice-questions-35)
- [Operators & Expressions (52)](#operators--expressions-52)
  - [Previous Year Questions (16)](#previous-year-questions-16)
  - [Practice Questions (36)](#practice-questions-36)
- [Control Statements & Loops (48)](#control-statements--loops-48)
  - [Previous Year Questions (29)](#previous-year-questions-29)
  - [Practice Questions (19)](#practice-questions-19)
- [Programming Concepts (45)](#programming-concepts-45)
  - [Previous Year Questions (1)](#previous-year-questions-1-1)
  - [Programming & OOP Concepts (40)](#programming--oop-concepts-40)
    - [Previous Year Questions (7)](#previous-year-questions-7)
    - [Practice Questions (33)](#practice-questions-33)
  - [Off-topic / Misplaced Questions (4)](#off-topic--misplaced-questions-4)
    - [Previous Year Questions (4)](#previous-year-questions-4)
- [Pointers & Memory Allocation (35)](#pointers--memory-allocation-35)
  - [Previous Year Questions (6)](#previous-year-questions-6)
  - [Practice Questions (29)](#practice-questions-29)
- [Storage Classes & Scope (15)](#storage-classes--scope-15)
  - [Previous Year Questions (3)](#previous-year-questions-3)
  - [Practice Questions (12)](#practice-questions-12)
- [Recursion (9)](#recursion-9)
  - [Previous Year Questions (4)](#previous-year-questions-4-1)
  - [Practice Questions (5)](#practice-questions-5)
- [Flowcharts & Algorithms (1)](#flowcharts--algorithms-1)
  - [Previous Year Questions (1)](#previous-year-questions-1-2)

<!-- TOC END -->

---

## Output Tracing (92)

### Previous Year Questions (47)

1. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
   ```cpp
   int fun(int *p) {
   *p = *p + 10;
   return *p;
   }
   int main() {
   int x = 5;
   cout << fun(&x);
   return 0;
   }
   ```
   (a) 15  
   (b) 10  
   (c) 25  
   (d) 5

   answer: a — 15  
   explanation: fun receives the address of x, so *p = *p + 10 changes x to 15 and returns 15.

2. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
   ```cpp
   int main() {
   int x=3, y=2;
   if (x==3)
   y=2;
   else
   y=3;
   cout<<x<<" "<<y<<endl;
   return 0;
   }
   ```
   (a) 3 3  
   (b) 3 2  
   (c) 2 3  
   (d) 3 1

   answer: b — 3 2  
   explanation: x is 3 so the if branch runs and keeps y = 2; the program prints "3 2".

3. **What is the output for the following C code segment?** *[Combined Bank Senior Officer (IT) 2025 nipu bhai mcq 42], [Combined Bank Senior Officer (IT) 2025 nipu bhai mcq 73]*  
   ```c
   int i;
   if ( printf ("0") ) i = 5;
   else i = 3;
   printf("%d", i);
   ```

   (a) 3  
   (b) 5  
   (c) 03  
   (d) 05

   answer: d — 05

4. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
   ```c
   int main() {
   int x=20, y=10, z=5;
   printf("%d", x>y>z);
   return 0;
   }
   ```
   (a) 20  
   (b) 10  
   (c) 0  
   (d) 1

   answer: c — 0  
   explanation: > is left-associative, so x>y>z becomes (20>10)>5 = 1>5 = 0.

5. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
   ```c
   int main() {
   double k=0;
   for(k=0.0;k<3.0; k++)
   printf("muli");
   return 0;
   }
   ```
   (a) run time error  
   (b) muli is printed infinitely  
   (c) muli is printed twice  
   (d) muli is printed thrice

   answer: d — muli is printed thrice  
   explanation: k takes the values 0.0, 1.0 and 2.0 before 3.0 fails the test, so the loop body runs three times.

6. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
   ```c
   int main() {
   int i,j, count;
   count=0;for (i=0; i<5; i++) {
   for(j=0;j<i;j++) {
   count++;
   }
   }
   printf("%d", count);
   return 0;
   }
   ```
   (a) 1  
   (b) 5  
   (c) 10  
   (d) 25

   answer: c — 10  
   explanation: The inner loop runs i times for each i, giving 0+1+2+3+4 = 10.

7. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
   ```c
   int main() {
   int x = 107;
   char y = 'Q';
   printf("%c%d",x, y);
   return 0;
   }
   ```
   (a) 107, Q  
   (b) k, 81  
   (c) k, Q  
   (d) Q, K

   answer: b — k, 81  
   explanation: %c prints int 107 as the character 'k', and %d prints char 'Q' as its ASCII code 81.

8. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
   ```c
   int main() {
   int data [2][3][2]={0,1,2,3,4,5,6,7,8,9,10,11};
   int i=0,j=2, k = 1;
   printf("%d\n", data [i][j][k]);
   return 0;
   }
   ```
   (a) 0  
   (b) 5  
   (c) 6  
   (d) 11

   answer: b — 5  
   explanation: The flat index is i*3*2 + j*2 + k = 0 + 4 + 1 = 5, and the initialiser puts 5 at that position.

9. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
   ```c
   int main() {
   int i= 11, j = 3;
   printf("%d\n", i|j);
   return 0;
   }
   ```
   (a) 11  
   (b) 12  
   (c) 13  
   (d) 14

   answer: a — 11  
   explanation: 11 is 1011 and 3 is 0011, so bitwise OR gives 1011 = 11.

10. **What will be the output of this C program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*
   ```c
   #include<stdio.h>
   int main() {
   float p=10.5;
   int a=5*p+5.0;
   printf("%d\n",a);
   return 0;
   }
   ```
   a) 57.500000  
   b) 57  
   c) 57.000000  
   d) The program has errors and will not run.

   answer: b — 57  
   explanation: 5*10.5 + 5.0 = 57.5, and assigning to int truncates the fraction to 57.

11. **Which of the following Output of this program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
   ```c
   #include <stdio.h>
   int main() {
   static int i=5;
   if (--i) {
   printf("%d ",i);
   main() ;
   }
   }
   ```
   (A) 4 3 2 1  
   (B) 1 2 3 4  
   (C) 4 4 4 4  
   (D) 0 0 0 0

   answer: A — 4 3 2 1  
   explanation: i is static so it keeps its value across the recursive main() calls, printing 4, 3, 2, 1 before --i makes it 0 and the if fails.

12. **Given Output:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
   ```c
   #include <stdio.h>
   int main() {
   int y = 0;
   int x = (y != 0);
   printf("%d", x);
   return 0;
   }
   ```
   (A) 0  
   (B) 1  
   (C) A bog negative Number  
   (D) Compiler Error

   answer: A — 0  
   explanation: y is 0, so the comparison y != 0 is false and x gets the value 0.

13. **What will be the output of the following C code?** *[Officer (IT) 2024 nipu bhai mcq 71]*  
   ```c
   int main() {
       int x=20, y=10, z=5;
       printf("%d", x>y>z);
       return 0;
   }
   ```

   (a) 20  
   (b) 10  
   (c) 0  
   (d) 1

   answer: c — 0

14. **What will be the output of the following C code?** *[Officer (IT) 2024 nipu bhai mcq 71]*  
   ```c
   int main() {
       double k=0;
       for (k=0.0;k<3.0; k++)
       printf("muli");
       return 0;
   }
   ```

   (a) run time error  
   (b) muli is printed infinitely  
   (c) muli is printed twice  
   (d) muli is printed thrice

   answer: d — muli is printed thrice

15. **What will be the output of the following C code?** *[Officer (IT) 2024 nipu bhai mcq 71]*  
   ```c
   int main() {
       int i,j, count;
       count=0;
       for (i=0; i<5; i++) {
           for(j=0; j<i; j++) {
               count++;
           }
       }
       printf("%d", count);
       return 0;
   }
   ```

   (a) 1  
   (b) 5  
   (c) 10  
   (d) 25

   answer: c — 10

16. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
   ```c
   void main() {
   int i=i++, j=j++, k=k++;
   printf("%d %d %d", i, j, k);
   }
   ```
   (a) 1 1 1  
   (b) 0 0 0  
   (c) garbage values  
   (d) Error

   answer: c — garbage values  
   explanation: i, j and k are used in their own initialisers before they hold any value, so the variables are uninitialised and print garbage.

17. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
   ```c
   void main() {
   struct xx {
   int x=3;
   char name[] = "hello";
   };
   struct xx *s = malloc(sizeof(struct xx));
   printf("%d", s->x);
   printf("%s", s->name);
   }
   ```
   (a) 3 hello  
   (b) Compiler Error  
   (c) Linking error  
   (d) None of these

   answer: b — Compiler Error  
   explanation: C does not allow a member to be initialised inside a struct declaration, so int x=3 and char name[]="hello" are rejected.

18. **Assume that the size of an integer is 4 bytes, predict the output of following program.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
   ```c
   #include <stdio.h>
   int main() {
   int i = 12;
   int j = sizeof(i++);
   printf("%d %d", i, j);
   return 0;
   }
   ```
   (a) 12 4  
   (b) 13 4  
   (c) Compiler Error  
   (d) 0 4

   answer: a — 12 4  
   explanation: sizeof is a compile-time operator and does not evaluate its operand, so i++ never runs; i stays 12 and j is 4.

19. **How many times will loop iterate?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

20. **What will be the output of the following “C” code fragment?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
   ```c
   x=0;
   while (x<100)
   x+=2;
   print(x);
   ```
   a) 99  
   b) 100  
   c) 101  
   d) 98

   answer: b — 100  
   explanation: x increases by 2 from 0 and the loop stops as soon as x reaches 100, which fails x<100.

21. **Which is the correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*
   ```c
   int i = 4; printf("%d %d", +1,i++); printf("%d", i++);
   ```
   a) 4 5 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 1 4 5

   answer: d — 1 4 5  
   explanation: +1 is unary plus giving 1, and i++ yields 4 while making i 5; the second printf then yields 5.

22. **Which is correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*
   ```c
   int a = 100; int *p = &a +2; *p = 22; printf("%d", a);
   ```
   a) 100  
   b) 22  
   c) Error  
   d) Garbage value

   answer: a — 100  
   explanation: &a + 2 points past the variable, so writing 22 there does not touch a, which still prints 100 (this is undefined behaviour).

23. **Find the correct output:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
   ```c
   int a = 10,b = 20; a ^= b; b ^= a; a ^= b;
   printf("%d %d", a, b);
   ```
   a) 20 30  
   b) 10 30  
   c) 20 10  
   d) Garbage Value

   answer: c — 20 10  
   explanation: The three XOR steps are the classic swap without a temporary, so a becomes 20 and b becomes 10.

24. **What is the correct output of the following C program statements?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*
   ```c
   int array[]={6, 7, 8, 9, 0, 1, 2, 4, 5, 6}, *p=array+5;
   printf("%d\n",p[1]);
   ```
   a. 1  
   b. 2  
   c. 3  
   d. Compile Error

   answer: b — 2  
   explanation: p points at array[5], so p[1] is array[6], which is 2.

25. **What is the output for the following C code segment?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
   ```c
   int i;
   if(printf("0")) i = 5;
   else i = 3;
   printf("%d",i);
   ```
   a. 3  
   b. 5  
   c. 03  
   d. 05

   answer: d — 05  
   explanation: printf("0") prints 0 and returns 1 (characters written), which is true, so i becomes 5 and is printed after the 0.

26. **Consider the function fun (x, y) below. That is the value of fun (4, 3)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
   ```c
   int fun(int x, int y) {
   if (x == 0)
   return y;
   return fun(x - 1, x + y);
   }
   ```
   a. 13  
   b. 12  
   c. 9  
   d. 10

   answer: a — 13  
   explanation: The calls run fun(4,3) → fun(3,7) → fun(2,10) → fun(1,12) → fun(0,13), and the last one returns y = 13.

27. **What does the following function do?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
   ```c
   int fun(int x, int y) {
   if (y == 0) return 0;
   return (x + fun(x, y-1));
   }
   ```
   a. x+y  
   b. x+x*y  
   c. x*y  
   d. xy

   answer: c — x*y  
   explanation: The function adds x to itself y times before hitting the base case, which is repeated addition, i.e. x*y.

28. **Find Output:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
   ```c
   #include<stdio.h>
   struct Testnode { char x, y, z; };
   int main() {
   struct Testnode node1 = {'1', '0', 'c'+3};
   struct Testnode *node2 = &node1;
   printf("%c, %c", *((char*)node2+1),*((char*)node2+2));
   return 0;
   }
   ```
   Which one is the output of the above program?  
   a. 0, f  
   b. 0, c+3  
   c. '0', 'c+3'  
   d. '0', 'f'

   answer: a — 0, f  
   explanation: The bytes are read through a char pointer, and the third member 'c'+3 is 99+3 = 102, which %c prints as f without quotes.

29. **Find the output:** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)]*
   ```c
   int a= 10, c, b;
   c = (a=99)? b = 11:20;
   printf("%d, %d", a, c);
   ```
   a) 11, 99  
   b) 99, 11  
   c) 20, 11  
   d) 99, 20

   answer: b — 99, 11  
   explanation: (a=99) is an assignment whose value 99 is non-zero, so the true branch runs and c gets b = 11, while a is now 99.

30. **What will be the output of following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
   ```c
   int x=5, y=5, z=5;
   printf("%d", ++z+y-1-y+z+x++);
   ```
   a) 15  
   b) 17  
   c) 16  
   d) 19

   answer: c — 16  
   explanation: ++z makes z 6, then 6+5-1-5+6 = 11, and x++ adds its old value 5, giving 16.

31. **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
   ```c
   printf("%d",sizeof(int));
   ```
   a) 2  
   b) 4  
   c) 1  
   d) 8

   answer: b — 4  
   explanation: On a normal 32-bit or 64-bit compiler an int is 4 bytes.

32. **Which for loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) for(int x=10; k<=5; x/9)  
   b) for(int x=10; x>=2; --x)  
   c) for(int x=10; x>=200; x=3*x)  
   d) for(int x=10; x>=0; x+=2)

   answer: a — for(int x=10; k<=5; x/9)  
   explanation: k is never declared, so the condition does not compile; the other three are syntactically valid even though (d) loops forever.

33. **Which type of following errors is generated when the program is being execute?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) Syntax error  
   B) Semantic error  
   C) Run-time error  
   D) Linker error

   answer: C — Run-time error  
   explanation: Run-time errors, such as divide by zero or an invalid memory access, appear only while the program is executing.

34. **Which is the correct output?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*
   ```c
   int i = 4;
   printf ("%d%d", ++i, i++);
   printf ("%d ", i++);
   ```
   a) 5 4 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 4 5 7

   answer: c — 6 4 6  
   explanation: GCC evaluates printf arguments right to left, so i++ gives 4 (i becomes 5) and ++i then gives 6; the next printf yields 6.

35. **What will happen if this C program is compiled and executed?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*
   ```c
   #include<stdio.h>
   int main() {
   return 0;
   }
   ```
   a) The program will show some garbage output  
   b) There will be a compile error and the program will not execute  
   c) No output (Output screen will be empty)  
   d) There will be a run-time error

   answer: c — No output (Output screen will be empty)  
   explanation: main only returns 0 — there is no printf — so the program compiles, runs and prints nothing.

36. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
   ```c
   #include<stdio.h>
   int main() {
   float p=10.5;
   int a=5*p+5.0;
   printf("%d\n",a);
   return 0;
   }
   ```
   a) 57.500000  
   b) 57  
   c) 57.000000  
   d) The program has errors and will not run.

   answer: b — 57  
   explanation: 5*10.5 + 5.0 = 57.5, and storing it in an int drops the fractional part.

37. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
   ```c
   #include<stdio.h>
   int main() {
   int i=1;
   do{
   printf("%d-",i++);
   }while(i<=0);
   return 0;
   }
   ```
   a) 1-2-  
   b) 1-  
   c) No output (Output screen will be empty  
   d) The program will cause an infinite loop and has to be stopped manually

   answer: b — 1-  
   explanation: A do-while always runs the body once, printing "1-" and making i 2; the test i<=0 then fails immediately.

38. **If any error occurs due to violation of programming rule is ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Syntax error  
   b) Run-time Errors  
   c) Linker Errors  
   d) Logical Errors

   answer: a — Syntax error  
   explanation: Breaking the grammar rules of the language, such as a missing semicolon, is a syntax error caught by the compiler.

39. **Find output:** *[DPDC Junior Assistant Manager (ICT) 2020 nipu bhai mcq 311]*  
   ```c
   int main ()
   {
   int i = -3, j = 1, k = 0, m;
   m = ++i || ++j && ++k;
   printf ("%d %d %d %d", i, j, k, m);
   return 0;
   }
   ```

   answer: -2, 1, 0, 1

40. **Write down the output of the program:** *[NACTAR AI (ICT) 2020 nipu bhai mcq 312]*  
   ```c
   int main ()
   {
   int i = 0;
   for (i = 0; i < 20; i++)
   {
   switch (i)
   {
   case 0:
   i += 5;
   case 1:
   i += 2;
   case 5:
   i += 5;
   default:
   i += 4;
   break;
   }
   }
   printf ("%d", i);
   return 0;
   }
   ```

   answer: 22

41. **Find output in C- Program:** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
   ```c
   #include<stdio.h>
   int main() {
   printf("%c", 100);
   return 0;
   }
   ```
   A) 100  
   B) one hundred  
   C) d  
   D) 0

   answer: C — d  
   explanation: %c prints the character whose ASCII code is 100, which is 'd'.

42. **What will be a value of x?** *[JU CSE Admission 2016 nipu bhai mcq 311]*  
   ```c
   int number = 4;
   printf ("x=%d", (number < 0) ? -1 : (number == 0) ? 0 : 1);
   ```

   (a) 1  
   (b) -1  
   (c) 0  
   (d) None

   answer: a — 1

43. **What will be output if you compile & and execute following C code?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
   ```c
   void main() {
   const int i=5;
   i++;
   printf("%d", i);
   }
   ```
   a. 5  
   b. 6  
   c. 0  
   d. Compiler Error

   answer: d — Compiler Error  
   explanation: i is declared const, so the assignment in i++ is rejected at compile time.

44. **Find output:** *[Bangladesh Bank Assistant Programmer 2011 nipu bhai mcq 311]*  
   ```c
   void main()
   {
   const int i= 5;
   i++;
   printf ("%d", i);
   return 0;
   }
   ```

   (a) 5  
   (b) 6  
   (c) 0  
   (d) Compile error

   answer: d — Compile error

45. **Find output:** *[Bangladesh Bank Assistant Programmer 2007 nipu bhai mcq 311]*  
   ```c
   int x = 0, y = 5;
   x = y++;
   printf ("%d %d", x, y);
   ```

   (a) 5, 6  
   (b) 6, 6  
   (c) 6, 15  
   (d) 5, 5

   answer: a — 5, 6

46. **What is the output of the following C code?** *[49th Special BCS nipu bhai mcq 58]*  
   ```c
   int main() {
       int arr[5] = {1, 2, 3, 4, 5};
       int *p = (arr + 2);
       printf("%d", p[-1]);
       return 0;
   }
   ```

   (a) 2  
   (b) 3  
   (c) Undefined behaviour  
   (d) Compilation error

   answer: a — 2

47. **Find the output of the following code snippet:** *[49th Special BCS nipu bhai mcq 70]*  
   ```c
   #include <stdio.h>
   #define MULTIPLY(a,b) a/b
   int main() {
       int x = 5, y = 2, result;
       result = MULTIPLY(y+x, y+x);
       printf("%d", result);
       return 0;
   }
   ```

   (a) 1  
   (b) 7  
   (c) 9  
   (d) Runtime error

   answer: c — 9

### Practice Questions (45)

1. **The following program:** *[nipu bhai mcq 34]*  
   ```c
   main( )
   {
       printf("%u", main);
   }
   ```
   results in

   (a) Printing of a garbage number  
   (b) An execution error  
   (c) Printing of starting address of the function main  
   (d) An infinite loop

   answer: c — Printing of starting address of the function main
   explanation: A function name used without () gives the function's address, so %u prints the starting address of main.

2. **The statement printf("%d", 10? 0? 5: 11: 12); prints** *[nipu bhai mcq 42]*  
   (a) 10  
   (b) 0  
   (c) 12  
   (d) 11

   answer: d — 11
   explanation: 10 is true, so the inner 0 ? 5 : 11 is evaluated; 0 is false, so the result is 11.

3. **The statement printf("%d", (a++)); prints** *[nipu bhai mcq 42]*  
   (a) The current value of a  
   (b) The value of a + 1  
   (c) An error message  
   (d) Garbage

   answer: a — The current value of a
   explanation: a++ is post-increment: the old value is used in the expression and a is increased afterwards.

4. **The statement printf("%d", ++5); prints** *[nipu bhai mcq 42]*  
   (a) 5  
   (b) 6  
   (c) An error message  
   (d) Garbage

   answer: c — An error message
   explanation: ++ needs a variable (lvalue); 5 is a constant, so ++5 is a compile error.

5. **The statement printf("%d", size of ("")); prints** *[nipu bhai mcq 43]*  
   (a) An error message  
   (b) 0  
   (c) Garbage  
   (d) 1

   answer: d — 1
   explanation: The empty string "" still holds the terminating '\0', so sizeof("") is 1.

6. **printf("%c", 50);** *[nipu bhai mcq 44]*  
   (a) Prints 50  
   (b) Prints the ASCII equivalent of 50  
   (c) Prints garbage  
   (d) None of the above

   answer: b — Prints the ASCII equivalent of 50
   explanation: %c prints the character whose ASCII code is 50, which is '2'.

7. **The following program fragment:** *[nipu bhai mcq 44]*  
   ```c
   int a = 4, b= 6;
   printf("%d", a==b);
   ```

   (a) Outputs an error message  
   (b) Prints 0  
   (c) Prints 1  
   (d) None of the above

   answer: b — Prints 0
   explanation: a == b is false, and a false relational expression has the value 0.

8. **The following program fragment** *[nipu bhai mcq 45]*  
   ```c
   int a=4, b=6;
   printf("%d", a != b);
   ```

   (a) Outputs an error message  
   (b) Prints 0  
   (c) Prints 1  
   (d) None of the above

   answer: c — Prints 1
   explanation: a != b is true, and a true relational expression has the value 1.

9. **The following program:** *[nipu bhai mcq 59]*  
   ```c
   main( ){
       float a = 0.5, b = 0.7;
       if(b <= 0.7)
           if(a <0.5)
               printf("IES");
       else
           printf("PSU");
       else
           printf("IT");
   }
   ```
   outputs

   (a) PSU  
   (b) IES  
   (c) IT  
   (d) None of these

   answer: a — PSU
   explanation: 0.7 stored in a float is slightly less than the double 0.7, so b <= 0.7 is true; a < 0.5 is false, so the inner else prints PSU.

10. **Consider the following program:** *[nipu bhai mcq 60]*  
   ```c
   main ( )
   {
       char x[10], *ptr = x;
       scanf("%s", x);
       change (& x[4]); }
       change (char a[])}
       puts(a);
   }
   ```
   If abcdefg is the input, the output will be

   (a) abcd  
   (b) abc  
   (c) efg  
   (d) Garbage

   answer: c — efg
   explanation: change() gets the address of x[4], so puts(a) prints the string from the 5th character: "efg".

11. **What is the output of the following program segment?** *[nipu bhai mcq 61]*  
   ```c
   void max (int x, int y, int m)
   {
       if (x >5) m = x;
       else y = 1;
   }
   int main(){
       int i= 20, j= 5, k = 0;
       max(i, j, k); printf("%d", k);
   }
   ```

   (a) 5  
   (b) 20  
   (c) 0  
   (d) None of these

   answer: c — 0
   explanation: C passes arguments by value; changing m inside max() does not change k in main, so 0 is printed.

12. **Consider the following program:** *[nipu bhai mcq 70]*  
   ```c
   main ()
   {putchar ('M');
       first ();
       putchar ('m'); }
   first ()
   {-------}
   second ()
   {putchar ('d'); }
   ```
   If M is the required output, then the body of first ( ) must be

   (a) Empty  
   (b) Second (); putchar ('a');  
   (c) Putchar ('a'); second (); printf ("%C", 'a');  
   (d) None of the above

   answer: c — Putchar ('a'); second (); printf ("%C", 'a');
   explanation: To print "Madam", first() must print 'a', call second() to print 'd', and print 'a' again; main then prints the final 'm'.

13. **What does the following program print?** *[nipu bhai mcq 76]*  
   ```c
   #include <stdio.h>
   void f(int *p, int *q)
   {
       p = q
       *p = 2;
   }
   int i = 0, j = 1;
   int main( )
   {
       f(&i, &j); printf("%d %d\n", i, ));
   return 0;
   }
   ```

   (a) 2 2  
   (b) 2 1  
   (c) 0 1  
   (d) 0 2

   answer: d — 0 2
   explanation: p = q only changes the local pointer p to point to j, so *p = 2 sets j to 2 while i stays 0. Output: 0 2.

14. **What is the value printed by the following C program?** *[nipu bhai mcq 77]*  
   ```c
   #include <stdio.h>
   int f(int *a, int n)
   {
       if (n <= 0) return 0;
       else if (*a % 2 == 0)
           return *a + f(a + 1, n - 1);
       else return *a - f(a + 1, n - 1);
   }
   int main( )
   {
       int a[ ] = {12, 7, 13, 4, 11, 6};
       printf("%d", f(a, 6));
       return 0;
   }
   ```

   (a) - 9  
   (b) 5  
   (c) 15  
   (d) 19

   answer: c — 15
   explanation: Even numbers are added and odd numbers subtract the rest: 12 + (7 − (13 − (4 + (11 − (6 + 0))))) = 12 + 3 = 15.

15. **What does the following fragment of C program print?** *[nipu bhai mcq 77]*  
   ```c
   char c[] = "GATE2026";
   char *p = c;
   printf("%d", p + p[3] - p[1]);
   ```

   (a) GATE 2026  
   (b) E2011  
   (c) 2011  
   (d) 011

   answer: c — 2011
   explanation: p[3] is 'E' (69) and p[1] is 'A' (65), so p + 4 points to the part after "GATE"; printed with %s it gives "2011" (the original GATE 2011 string was "GATE2011").

16. **Consider the C function given below:** *[nipu bhai mcq 78]*  
   ```c
   int main()
       static int i = 50,
       int k
       if (i == 1) 1 {
           printf("something"):
           k = f(i):
           return 0:
       }
       else return 0;
   }
   ```
   Which one of the following is TRUE?

   (a) The function returns 0 for all values of j  
   (b) The function prints the string something for all values of j  
   (c) The function returns 0 when i = 50  
   (d) The function will exhaust the runtime stack or run into an infinite loop when j = 50

   answer: d — The function will exhaust the runtime stack or run into an infinite loop when j = 50
   explanation: For j = 50 the condition i == j is true and f(i) calls f(50) again with the same value, forever, until the stack overflows.

17. **Consider the following C program segment:** *[nipu bhai mcq 78]*  
   ```c
   #include <stdio.h>
   int main() {
       char s1[7]="1234", *p
       p = s1 + 2;
       'p = '0';
       printf("%s", 1);
   }
   ```
   What will be printed by the program?

   (a) 12  
   (b) 120400  
   (c) 1204  
   (d) 1034

   answer: c — 1204
   explanation: p points to s1[2]; *p = '0' changes "1234" to "1204", and printf("%s", s1) prints 1204.

18. **Consider the function:** *[nipu bhai mcq 81]*  
   ```c
   find (int x, int y)
   (return ((xy)?0: (x-y));)
   ```
   Let a, b be two non-negative integers. The call find (a, find (a, b)) can be used to find the

   (a) Maximum of a, b  
   (b) Positive difference of a, b  
   (c) Sum of a, b  
   (d) Minimum of a, b

   answer: d — Minimum of a, b
   explanation: find(x, y) returns x − y when x ≥ y, else 0. If a ≥ b, find(a, a − b) = b; if a < b, find(a, 0) = a. So the result is min(a, b).

19. **Let a, b be two non-negative integers. Which of the following calls, finds the positive difference of a and b?** *[nipu bhai mcq 81]*  
   (a) find (a, b) + find (b, a)  
   (b) find (a, find (a, b))  
   (c) a + find (a, b)  
   (d) b + find (a, b)

   answer: a — find (a, b) + find (b, a)
   explanation: One of find(a, b) and find(b, a) is 0 and the other is |a − b|, so their sum is the positive difference.

20. **The program fragment:** *[nipu bhai mcq 81]*  
   ```c
   int i = 263;
   putchar (i);
   ```

   (a) Prints 263  
   (b) Prints the ASCII equivalent of 263  
   (c) Rings the bell  
   (d) Prints garbage

   answer: c — Rings the bell
   explanation: putchar takes the value as an unsigned char: 263 mod 256 = 7, which is the bell (BEL) character.

21. **The following statement:** *[nipu bhai mcq 82]*  
   ```c
   printf("%f", 9/5);
   ```
   prints

   (a) 1.8  
   (b) 1.0  
   (c) 2.0  
   (d) None of these

   answer: d — None of these
   explanation: 9/5 is integer division giving the int 1, and passing an int to %f is undefined behaviour, so it prints garbage (often 0.000000), none of the given values.

22. **The statements:** *[nipu bhai mcq 82]*  
   ```c
   printf("%f", (float) 9/5);
   ```
   prints

   (a) 1.8  
   (b) 1.0  
   (c) 2.0  
   (d) None of these

   answer: a — 1.8
   explanation: (float)9 makes the division floating-point: 9.0/5 = 1.8, printed by %f as 1.800000.

23. **The following program fragment:** *[nipu bhai mcq 82]*  
   ```c
   int x = 4, y = x, i
   for (i = 1; i < 4; ++i)
   x += x;
   ```
   Outputs an integer that is same as

   (a) $8 \times y$  
   (b) $y \times (1 + 2 + 3 + 4)$  
   (c) $y \times 4$  
   (d) $y \times y$

   answer: a — $8 \times y$
   explanation: x doubles three times (i = 1, 2, 3): 4 → 8 → 16 → 32, which is 8 × y.

24. **The following program fragment:** *[nipu bhai mcq 82]*  
   ```c
   if (a = 0)
   printf("a is zero");
   else
   printf("a is not zero");
   ```
   results in the printing of

   (a) a is zero  
   (b) a is not zero  
   (c) Nothing  
   (d) Garbage

   answer: a — $8 \times y$
   explanation: x doubles three times (i = 1, 2, 3): 4 → 8 → 16 → 32, which is 8 × y.

25. **The following loop:** *[nipu bhai mcq 82]*  
   ```c
   for (i = 1,j= 10; i < 6; ++i, --j)
   printf("%d %d", i, j);
   ```
   prints

   (a) 1 10 2 9 3 8 4 7 5 6  
   (b) 1 2 3 4 5 10 9 8 7 9  
   (c) 1 1 1 1 1 9 9 9 9 9  
   (d) None of the above

   answer: a — 1 10 2 9 3 8 4 7 5 6
   explanation: i goes 1 to 5 while j goes 10 down to 6, and each pair is printed together.

26. **The following loop:** *[nipu bhai mcq 82]*  
   ```c
   for (putchar ('c'); putchar ('a'); putchar ('r'))
   putchar ('t');
   ```
   outputs

   (a) A syntax error  
   (b) Cartrt  
   (c) Catrat  
   (d) Catratratrat....

   answer: a — 1 10 2 9 3 8 4 7 5 6
   explanation: i goes 1 to 5 while j goes 10 down to 6, and each pair is printed together.

27. **The following program:** *[nipu bhai mcq 82]*  
   ```c
   main( )
   {
       int i = 5;
       if (i == 5)return;
       else printf "i is not five"); printf("over");
   }
   ```
   results in

   (a) A syntax error  
   (b) An execution error  
   (c) Printing of over  
   (d) Execution termination, without printing anything

   answer: d — Execution termination, without printing anything
   explanation: i is 5, so the return statement ends main before anything is printed (the missing "(" is a printing error in the book).

28. **The following program fragment:** *[nipu bhai mcq 83]*  
   ```c
   int i = 5;
   do{
   putchar (i + 100);
   printf("%d", i--);}
   while (i);
   ```
   results in the printing of

   (a) i 5 h 4 g 3 f 2 e 1  
   (b) i 4 h 3 g 2 f 1 e 0  
   (c) An error message  
   (d) None of these

   answer: a — i 5 h 4 g 3 f 2 e 1
   explanation: putchar(i + 100) prints the character with code 105, 104, … ('i', 'h', …) and then i-- prints the current i: i5h4g3f2e1.

29. **The following program fragment:** *[nipu bhai mcq 83]*  
   ```c
   int i= 107, x = 5;
   printf((x >7)? "%d": "%c", i);
   ```
   results in

   (a) An execution error  
   (b) A syntax error  
   (c) Printing of k  
   (d) None of these

   answer: a — i 5 h 4 g 3 f 2 e 1
   explanation: putchar(i + 100) prints the character with code 105, 104, … ('i', 'h', …) and then i-- prints the current i: i5h4g3f2e1.

30. **Replacing > by < in the previous question results in** *[nipu bhai mcq 83]*  
   (a) Printing of 107  
   (b) A syntax error  
   (c) Printing of k  
   (d) None of these

   answer: d — None of these
   explanation: The earlier question this refers to is not printed in the book, so none of the given outputs can be confirmed; (d) is taken as the answer.

31. **The following loop:** *[nipu bhai mcq 83]*  
   ```c
   while (printf("%d", printf("az")))
   printf("by");
   ```

   (a) Prints azbybyby...  
   (b) Prints axbyazbyazby....  
   (c) Results in a syntax error  
   (d) None of the above

   answer: d — None of the above
   explanation: printf("az") prints az and returns 2; printf("%d", 2) prints 2 and returns 1 (true), so it prints az2by forever — none of the given outputs.

32. **The following statements:** *[nipu bhai mcq 83]*  
   ```c
   for (i= 3; i = 5; i += 3)
   {
       printf("%d", i);
       ++ i;
   }
   ```
   will result in the printing of

   (a) 3 6 9 12  
   (b) 3 6 9 12 15  
   (c) 3 7 11  
   (d) 3 7 11 15

   answer: c — 3 7 11
   explanation: The condition is i < 15 in the original (misprinted here). i = 3 is printed, ++i and i += 3 make it 7, then 11; the next value 15 stops the loop.

33. **What will be the output of the following C code?** *[nipu bhai mcq 87]*  
   ```c
   #include <stdio.h>
   int const print()
   {
       printf("CloudIT.com");
       return 0;
   }
   void main()
   {
       print();
   }
   ```

   (a) Error because function name cannot be preceded by const  
   (b) CloudIT.com  
   (c) CloudIT.com is printed infinite times  
   (d) Blank screen, no output

   answer: b — CloudIT.com
   explanation: const on the return type is allowed (it is just ignored for an int value), so the call prints CloudIT.com once.

34. **What will be the output of the following C code considering the size of a short int is 2, char is 1 and int is 4 bytes?** *[nipu bhai mcq 87]*  
   ```c
   #include <stdio.h>
   int main()
   {
       short int i = 20;
       char c = 97;
       printf("%d, %d, %d\n", sizeof(i), sizeof((c), sizeof(c + i)));
       return 0;
   }
   ```

   (a) 2, 1, 2  
   (b) 2, 1, 1  
   (c) 2, 1, 4  
   (d) 2, 2, 8

   answer: c — 2, 1, 4
   explanation: sizeof(short) = 2 and sizeof(char) = 1; in c + i both are promoted to int, so sizeof(c + i) = 4.

35. **What is the output for the following C code segment?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i;
   if ( printf ("0") ) i = 5;
   else i = 3;
   printf("%d", i);
   ```
   (a) 3  
   (b) 5  
   (c) 03  
   (d) 05

   answer: d — 05
   explanation: printf("0") prints 0 and returns 1 (true), so i = 5 and the output is 05.

36. **What is the length of character pointer in below code?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   char *str = "Hello"; printf("%d",strlen(str));
   ```
   (a) 3  
   (b) 5  
   (c) 2  
   (d) undefined

   answer: b — 5
   explanation: strlen("Hello") counts 5 characters (excluding the null terminator).

37. **What is the output for the following C code segment?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i; if (printf("12")) i = 7; else i = 2; printf("%d", i);
   ```
   (a) 122  
   (b) 127  
   (c) 7  
   (d) 2

   answer: b — 127
   explanation: printf("12") prints 12 and returns 2 (non-zero, true), so i = 7 and the program prints 12 then 7.

38. **#define DIVIDE(a,b) a/b** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int x = 8, y = 3, result;
   result = DIVIDE(y+x, y+x);
   What is the value of result?
   ```
   (a) 11  
   (b) 10  
   (c) 1  
   (d) 13

   answer: d — 13
   explanation: The macro expands to y + x / y + x = 3 + (8/3) + 8 = 3 + 2 + 8 = 13 (integer division).

39. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i; if (printf("0")) i = 5; else i = 3; printf("%d", i);
   ```
   (a) 5  
   (b) 05  
   (c) 3  
   (d) 03

   answer: b — 05
   explanation: printf("0") prints 0 and returns 1 (true), so i = 5 and the output is 05.

40. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = 2;
   printf("%d %d", ++i, ++i);
   ```
   (a) 3 4  
   (b) 4 3  
   (c) Output may vary from compiler to compiler  
   (d) 4 4

   answer: c — Output may vary from compiler to compiler
   explanation: i is modified twice with no sequence point between the function arguments. This is undefined behavior, and the order in which arguments are evaluated is unspecified, so different compilers print different results.

41. **What does this print?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = 1234;
   printf("%d %2d %4d", i, i, i);
   ```
   (a) 1234 1234 1234  
   (b) 1 2 1234  
   (c) 12 12 12  
   (d) 1234

   answer: a — 1234 1234 1234
   explanation: A field width in printf is a minimum. A number wider than the width is printed in full and never truncated, so all three print 1234.

42. **What is printed?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   #define int char
   ...
   int i = 97;
   printf("%d", sizeof(i));
   ```
   (a) 1  
   (b) 2  
   (c) Compiler error  
   (d) Runtime error

   answer: a — 1
   explanation: The preprocessor replaces int with char before compilation, so i is a char, and sizeof(char) is always 1.

43. **What is the result?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   #define F(g, h) g##h
   int main() {
     int var = 100;
     printf("%d", F(var, 10));
   }
   ```
   (a) 100  
   (b) 10010  
   (c) 100##10  
   (d) Compiler error

   answer: d — Compiler error
   explanation: ## pastes tokens together, so F(var, 10) becomes the identifier var10. var10 is not declared, so compilation fails.

44. **What is the output of: int a=5; printf('%d', a++);** *[nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 6  
   (c) 0  
   (d) Garbage value

   answer: a — 5
   explanation: Post-increment uses current value (5) then increments.

45. **Output of code with i=5; a=i++; printf("%d", a);** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 5  
   (c) 0  
   (d) error

   answer: b — 5
   explanation: Post-increment assigns old value first, so a becomes

## Arrays & Functions (59)

### Arrays & Functions (58)

#### Previous Year Questions (17)

1. **Which of the following correctly accesses the seventh element stored in arr, an array with 100 elements?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*  
   a) arr[6]  
   b) arr[7]  
   c) arr{6}  
   d) arr{7}

   answer: a — arr[6]  
   explanation: Array indexing starts at 0, so the seventh element sits at index 6; braces are not valid subscript syntax.

2. **The number of values a function can return at a time?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73]*  
   a) 1  
   b) 2  
   c) 0  
   d) more than 2

   answer: a — 1  
   explanation: A C function returns a single value; multiple results need pointers, a struct or global variables.

3. **Which of the following do not return any value?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Constructor function  
   (খ) Friend function  
   (গ) In line Function  
   (ঘ) Member Functions

   answer: ক — Constructor function  
   explanation: A constructor has no return type at all — not even void — because its job is to initialise the object.

4. **Assuming an int is of 4 bytes, What is the size of “int array[15]”?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) 15  
   (খ) 19  
   (গ) 11  
   (ঘ) 60

   answer: ঘ — 60  
   explanation: 15 elements × 4 bytes each = 60 bytes.

5. **In C++, The library function exit() causes an exit from-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*  
   (ক) a block of statements  
   (খ) a loop in which it occurs  
   (গ) a function in which it occurs  
   (ঘ) a program in which it occurs

   answer: ঘ — a program in which it occurs  
   explanation: exit() terminates the whole program immediately and returns the status code to the operating system.

6. **Which of the following is correct to initialize arrays in C?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)]*  
   a. int array = (1, 2, 3, 4, 5)  
   b. int array = {1, 2, 3, 4, 5}  
   c. int array() = (1, 2, 3, 4, 5)  
   d. int array[5] = {1, 2, 3, 4, 5}

   answer: d — int array[5] = {1, 2, 3, 4, 5}  
   explanation: An array needs square brackets for its size and braces for the initialiser list; parentheses are not valid.

7. **What is the access methodology in array?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)]*  
   a. Sequential  
   b. Random  
   c. Rational  
   d. Stochastic

   answer: b — Random  
   explanation: Element i is reached by computing base + i×size, so any element takes the same constant time — random access.

8. **An n*n array v is defined as follows: v[i, j]=i-j for all i, j; 1<=i<=n, 1<=j<=n, the sum of the element of array v is** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74]*  
   A) 0  
   B) n-1  
   C) n^2-3n+2  
   D) n^2(n+1)/2

   answer: A — 0  
   explanation: The terms pair up as (i-j) and (j-i), which cancel, and the diagonal terms are 0, so the whole sum is 0.

9. **When you pass array as an argument to a function, which actually gets passed?** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) Base address of the array  
   (b) The first element of the array  
   (c) Address of the first element of the array  
   (d) Address of the last element of the array

   answer: a — Base address of the array  
   explanation: An array name decays to a pointer to its first element, so only that address is passed, not a copy of the data (option c says the same thing).

10. **int number [] = {10,20,30,40,50}; number[3] =?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 74]*  
   A) 10  
   B) 20  
   C) 30  
   D) 40

   answer: D — 40  
   explanation: Indexing is zero-based, so number[3] is the fourth element, 40.

11. **Two dimensional arrays are also called?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) table array  
   B) matrix array  
   C) both A and B  
   D) none of the above

   answer: C — both A and B  
   explanation: A 2-D array is arranged in rows and columns, so it is called both a table array and a matrix array.

12. **The smallest element of array index is called it-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) Lower Bound  
   B) Upper Bound  
   C) Range  
   D) Extraction

   answer: A — Lower Bound  
   explanation: The smallest valid index is the lower bound and the largest is the upper bound.

13. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*  
   A) Dynamic  
   B) const  
   C) a and b  
   D) none of the mentioned

   answer: B — const  
   explanation: Vector arithmetic passes operands by const reference, which avoids copying large objects while guaranteeing they are not modified.

14. **An array contains the following letters, Color = {E, L,E,C,T,I,O,N} The value of the variable, E = 3. Color [E] points to which value?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 74]*  
   (a) E  
   (b) C  
   (c) T  
   (d) 1

   answer: b — C

15. **What is the length of character pointer in below code?** *[ICB Assistant Programmer 2017 nipu bhai mcq 75]*  
   ```c
   char *str = "Hello"; printf("%d",strlen(str));
   ```

   (a) 3  
   (b) 5  
   (c) 2  
   (d) undefined

   answer: b — 5

16. **In C, if you pass an array as an argument to a function, what actually gets passed?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. Value of elements in array  
   b. First element of the array  
   c. Base address of the array  
   d. Address of the last element of the array

   answer: c — Base address of the array  
   explanation: The array name decays to a pointer to element 0, so the function receives that base address and works on the original array.

17. **Which one is correct to declare and initialize an array in C?** *[49th Special BCS nipu bhai mcq 52], [49th Special BCS nipu bhai mcq 73]*  
   (a) int arr(5) = {1,2,3,4,5};  
   (b) int arr[5] = {1,2,3,4,5};  
   (c) int arr() = 1,2,3,4,5;  
   (d) Array arr(5) = {1,2,3,4,5};

   answer: b — int arr[5] = {1,2,3,4,5};

#### Practice Questions (41)

1. **Choose the false statements** *[nipu bhai mcq 52]*  
   (a) Array stores data of the same type  
   (b) Array can be a part of a structure  
   (c) Array of structure is allowed  
   (d) Structure stores data of the same type

   answer: d — Structure stores data of the same type
   explanation: A structure can hold members of different types; storing only the same type is an array's property.

2. **Pick the correct answers.** *[nipu bhai mcq 52]*  
   If x is an one dimensional array, then

   (a) &x[i] is same as x + i - 1  
   (b) \*(x + i) is same as \*(&x[i])  
   (c) (x + i) is same as x[i]  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)
   explanation: x[i] is defined as *(x + i), and &x[i] equals x + i, so *(&x[i]) is x[i]; (b) and (c) are the intended correct statements.
   explanation: x[i] is defined as *(x + i), and &x[i] equals x + i, so *(&x[i]) is x[i]; (b) and (c) are the intended correct statements.

3. **Let x be an array. Which of the following operations are illegal?** *[nipu bhai mcq 53]*  
   1. ++ x
   2. x + 1
   3. x++
   4. x \*2

   (a) 1 only  
   (b) 3 and 4  
   (c) 2, 3 and 4  
   (d) 1, 3 and 4

   answer: d — 1, 3 and 4
   explanation: An array name is a constant address, so it cannot be changed (++x, x++) and cannot be multiplied (x*2); x + 1 is fine.

4. **If func is a function needing three arguments a1, a2, a3, then func can be invoked by** *[nipu bhai mcq 53]*  
   (a) func(a1, a2, a3);  
   (b) (\*func) (a1, a2, a3);  
   (c) \*func(a1, a2, a3);  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)
   explanation: A function name decays to a pointer, so func(a1, a2, a3) and (*func)(a1, a2, a3) both call the function.

5. **The following program fragment:** *[nipu bhai mcq 53]*  
   ```c
   int x[5][5], i, j;
   for (i=0; i < 5 ; ++i)
   for (j=0; j < 5; j++)
   x[i][j] = x[j][i];
   ```

   (a) Transposes the given matrix x  
   (b) Makes the given matrix x, symmetric  
   (c) Doesn't alter the matrix x  
   (d) None of the above

   answer: b — Makes the given matrix x, symmetric
   explanation: Going row by row, each x[i][j] gets x[j][i]; the lower values are copied into the upper half, so the result is symmetric, not a transpose.

6. **Consider the array definition:** *[nipu bhai mcq 53]*  
   ```c
   int num [10] = {3, 3, 3};
   ```
   Pick the correct answers.

   (a) Num[9] is the last element of the array num  
   (b) The value of num [8] is 3  
   (c) The value of num [3] is 0  
   (d) None of the above

   answer: c — The value of num [3] is 0
   explanation: Missing initial values become 0, so num[3] is 0 (num[9] is also the last element, but the book's key is (c)).

7. **Consider the following type definition.** *[nipu bhai mcq 54]*  
   ```c
   typedef char x[10];
   x myArray [5];
   ```
   What will the size of (myArrray) be? (Assume one character occupies 1 byte)

   (a) 15 bytes  
   (b) 10 bytes  
   (c) 50 bytes  
   (d) 30 bytes

   answer: c — 50 bytes
   explanation: x is a type of 10 chars, so an array of 5 such x takes 5 × 10 = 50 bytes.

8. **While passing an array as an actual argument, the function call must have the array name** *[nipu bhai mcq 54]*  
   (a) With empty brackets or void within the brackets  
   (b) With its size  
   (c) Alone  
   (d) None of the above

   answer: c — Alone
   explanation: An array is passed by writing just its name, which passes the address of its first element.

9. **Consider the statement:** *[nipu bhai mcq 54]*  
   ```c
   int val[2][4] = {1, 2, 3, 4, 5, 6, 7, 8};
   ```
   4 will be the value of when array declaration in the row-major order.

   (a) val [1] [4]  
   (b) val [0] [4]  
   (c) val [1] [1]  
   (d) None of these

   answer: d — None of these
   explanation: Row-major storage puts 4 in val[0][3]; none of the listed positions hold 4.

10. **The maximum number of dimension an array can have in C is** *[nipu bhai mcq 54]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) None of these

   answer: d — None of these
   explanation: The C standard sets no fixed limit on array dimensions (compilers allow many), so none of these.

11. **Under which of the following conditions, the size of an one-dimensional array needs to be specified?** *[nipu bhai mcq 54]*  
   (a) When initialization is a part of definition  
   (b) When it is a declaration  
   (c) When it is a formal parameter or actual parameter  
   (d) None of the above

   answer: d — None of the above
   explanation: The size may be left out when the array is initialised, in an extern declaration, or as a parameter, so it never strictly needs to be given in these cases.

12. **If n has the value 3, then the statement** *[nipu bhai mcq 54]*  
   ```c
   a[++n] = n++;
   ```

   (a) Assigns 3 to a[5]  
   (b) Assigns 4 to a[5]  
   (c) Assigns 4 to a[4]  
   (d) What is assigned is complier-dependent

   answer: d — What is assigned is complier-dependent
   explanation: n is changed twice without a sequence point, which is undefined behaviour, so the result depends on the compiler.

13. **Lengths of the string "correct" and "correct string" are** *[nipu bhai mcq 55]*  
   (a) 7, 14  
   (b) 8, 14  
   (c) 6, 13  
   (d) Implementation dependant

   answer: a — 7, 14
   explanation: strlen counts characters without '\0': "correct" has 7 and "correct string" has 14 (including the space).

14. **Consider the declaration:** *[nipu bhai mcq 60]*  
   ```c
   char x[ ] = "SUCCESS";
   char *y = "SUCCESS";
   ```
   Pick the correct answers.

   (a) The output of puts(x) and puts(y) will be the same.  
   (b) The output of puts(x) and puts(y) will be different.  
   (c) The output of and puts(y) is implementation dependent.  
   (d) None of the above comments are true.

   answer: a — The output of puts(x) and puts(y) will be the same.
   explanation: Both x and y hold the characters "SUCCESS", so puts prints the same text for both.

15. **In which of the following case(s) is it possible to obtain different results for call-by-reference and call-by-name parameter passing?** *[nipu bhai mcq 61]*  
   (a) Passing an expression as a parameter  
   (b) Passing an array as a parameter  
   (c) Passing a pointer as a parameter  
   (d) Passing an array element as a parameter

   answer: d — Passing an array element as a parameter
   explanation: With call-by-name an array element like a[i] is re-evaluated each time it is used, so if i changes inside the function the result can differ from call-by-reference.

16. **In which one of the following cases is it possible to obtain different results for call-by reference and call-by-name parameter passing methods?** *[nipu bhai mcq 62]*  
   (a) Passing a constant value as a parameter  
   (b) Passing the address of an array as a parameter  
   (c) Passing an array element as a parameter  
   (d) Passing an array

   answer: c — Passing an array element as a parameter
   explanation: With call-by-name a[i] is re-evaluated on each use, so if i changes inside the function the result can differ from call-by-reference.

17. **Consider the following C function** *[nipu bhai mcq 62]*  
   ```c
   void swap (int a, int b)
   {
       int temp;
       temp = a;
       a = b;
       b = temp;
   }
   ```
   In order to exchange the values of two variables x and y

   (a) call swap (x, y)  
   (b) call swap (&x, &y)  
   (c) swap (x, y) cannot be used as it does not return any value  
   (d) swap (x, y) cannot be used as the parameters are passed by value

   answer: d — swap (x, y) cannot be used as the parameters are passed by value
   explanation: swap gets copies of x and y; exchanging the copies does not change the original variables.

18. **Use of functions:** *[nipu bhai mcq 63]*  
   1. Helps to avoid repeating a set of statement many times.
   2. Enhances the logical clarity of the program
   3. Helps to avoid repeated programming across programs.
   4. Makes the debugging task easier.

   (a) 1, 2 and 3  
   (b) 1, 3 and 4  
   (c) 1, 2 and 4  
   (d) 1, 2, 3 and 4

   answer: d — 1, 2, 3 and 4
   explanation: Functions avoid repeated code, make the program clearer, can be reused in other programs and make debugging easier.

19. **Pick the correct statements:** *[nipu bhai mcq 63]*  
   (a) The body of a function should have only on return statements.  
   (b) The body of function may have many return statements.  
   (c) A function can return only one value to the calling environment.  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)
   explanation: A function may have several return statements, but each call returns only one value.

20. **Max is a function that returns the larger of the two integers, given as arguments. Which of the following statements does not finds the large of three given numbers?** *[nipu bhai mcq 63]*  
   (a) max (max (a, b), max (a, c))  
   (b) max (a, max (a, c))  
   (c) max (max (a, b), max (b, c))  
   (d) max (b, max (a, c))

   answer: b — max (a, max (a, c))
   explanation: max(a, max(a, c)) never looks at b, so it can miss the largest number.

21. **Forward declaration is absolutely necessary** *[nipu bhai mcq 63]*  
   (a) If a function returns a non-integer quantity.  
   (b) If the function call precedes its definition.  
   (c) If the function call precedes its definition and the function returns a non integer quantity.  
   (d) None of the above

   answer: c — If the function call precedes its definition and the function returns a non integer quantity.
   explanation: In old C an undeclared function is assumed to return int, so a forward declaration is required when it is called before its definition and returns a non-int.

22. **The results returned by function under value-result and reference parameter passing conventions** *[nipu bhai mcq 67]*  
   (a) Do not differ  
   (b) Differ in the presence of loops  
   (c) Differ in all cases  
   (d) May differ in the presence of exception

   answer: d — May differ in the presence of exception
   explanation: Value-result copies the values back only when the function returns normally; if an exception ends it early the copies are lost, while reference changes already took effect.

23. **Consider the following declaration of a two-dimensional array in C** *[nipu bhai mcq 67]*  
   ```c
   char a[100][100];
   ```
   Assuming that the main memory is byte-addressable and that the array is stored starting from memory address 0, the address of a[40] [50] is

   (a) 4040  
   (b) 4050  
   (c) 5040  
   (d) 5050

   answer: b — 4050
   explanation: Row-major address = 40 × 100 + 50 = 4050 bytes from 0.

24. **C does no automatic array bound checking. This is** *[nipu bhai mcq 78]*  
   (a) Not true always  
   (b) False  
   (c) C's asset  
   (d) C's shortcoming and always true

   answer: c — C's asset
   explanation: It is true that C does not check array bounds; this keeps C programs fast (an asset), though it is also a source of bugs.

25. **If arr is a two dimensional array of 10 rows and 12 columns, then arr [5] logically points to the** *[nipu bhai mcq 80]*  
   (a) Sixth row  
   (b) Fifth row  
   (c) Fifth column  
   (d) Sixth columns

   answer: a — Sixth row
   explanation: Indexing starts at 0, so arr[5] is the sixth row.

26. **A string that is a formal parameter can be declared** *[nipu bhai mcq 80]*  
   (a) An array with empty bracket  
   (b) A pointer to character  
   (c) None of the above  
   (d) Both (a) and (b) above

   answer: d — Both (a) and (b) above
   explanation: A string parameter can be written as char s[] or char *s; both mean a pointer to char.

27. **Choose the correct statements:** *[nipu bhai mcq 80]*  
   (a) An entire array can be passed as argument to a function.  
   (b) A part of an array can be passed as argument to a function.  
   (c) Any change done to an array that is passed as an argument to a function will be local to the function.  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)
   explanation: Passing the array name passes the whole array, and passing &a[i] passes a part of it; changes are not local because the function works on the original memory.

28. **What is the output of the above program?** *[nipu bhai mcq 99]*  
   ```c
   void main (/* Assume array begins at 1200 and int size = 2 byte */)
   {
   int arr [] = {2, 3, 4, 1, 6};
   printf ("% u % d", arr, sizeof (arr));
   }
   ```

   (a) 1200 10  
   (b) 1200 5  
   (c) 1210 10  
   (d) None of these

   answer: a — 1200 10
   explanation: arr gives the starting address 1200, and sizeof(arr) is 5 × 2 = 10 bytes.

29. **What is the default parameter passing method in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) Call by result  
   (b) Call by name  
   (c) Call by reference  
   (d) Call by value

   answer: d — Call by value
   explanation: C passes copies of arguments, so the original variables are not changed.

30. **The program myprog is run as: myprog friday tuesday sunday. What is printed?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int main(int argc, char *argv[]) {
     printf("%c", **++argv);
   }
   ```
   (a) m  
   (b) f  
   (c) myprog  
   (d) friday

   answer: b — f
   explanation: argv[0] is "myprog". ++argv moves to argv[1], which is "friday", and \*\* gives its first character, 'f'.

31. **You want to exchange the values of x and y using this function:** *[nipu bhai mcq clouditorg exam]*  
   ```c
   void swap(int a, int b) {
     int temp;
     temp = a; a = b; b = temp;
   }
   ```
   (a) Call swap(x, y)  
   (b) Call swap(&x, &y)  
   (c) swap(x, y) cannot be used as it does not return any value  
   (d) swap(x, y) cannot be used as the parameters are passed by value

   answer: d — swap(x, y) cannot be used as the parameters are passed by value
   explanation: a and b are copies of x and y, so swapping them inside the function does not change x and y. A swap needs pointer parameters, e.g. void swap(int \*a, int \*b), called as swap(&x, &y).

32. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int a[5] = {2, 3};
   printf("%d %d %d", a[2], a[3], a[4]);
   ```
   (a) Garbage values  
   (b) 2 3 3  
   (c) 3 2 2  
   (d) 0 0 0

   answer: d — 0 0 0
   explanation: When an array is partially initialized, the remaining elements are automatically set to 0.

33. **What is the result?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int a[] = {1, 2, 3, 4, 5}, j, *p;
   for (j = 0; j < 5; j++) {
     printf("%d", *a);
     a++;
   }
   p = a;
   for (j = 0; j < 5; j++) {
     printf("%d", *p);
     p++;
   }
   ```
   (a) 1234512345  
   (b) 12345  
   (c) Compiler error  
   (d) Memory allocation error

   answer: c — Compiler error
   explanation: An array name is not a modifiable lvalue, so a++ is rejected (lvalue required). A pointer such as p can be incremented.

34. **What does scanf('%d%d', &a, &b) return?** *[nipu bhai mcq clouditorg exam]*  
   (a) Sum of a and b  
   (b) Number of inputs successfully read  
   (c) 0 on success  
   (d) Address of a

   answer: b — Number of inputs successfully read
   explanation: scanf returns number of successfully matched and assigned input items.

35. **What does putchar('A') return?** *[nipu bhai mcq clouditorg exam]*  
   (a) ASCII of 'A'  
   (b) 65 on success  
   (c) EOF on failure  
   (d) All of the above

   answer: d — All of the above
   explanation: putchar returns the character written (as unsigned char cast to int) or EOF on error.

36. **What does 'gets()' do?** *[nipu bhai mcq clouditorg exam]*  
   (a) Reads string with spaces until newline  
   (b) Reads string without spaces  
   (c) Reads character  
   (d) Reads from file

   answer: a — Reads string with spaces until newline
   explanation: gets() reads entire line including spaces until newline (dangerous, deprecated).

37. **Which of the following is not an I/O function?** *[nipu bhai mcq clouditorg exam]*  
   (a) scanf  
   (b) printf  
   (c) strcpy  
   (d) getchar

   answer: c — strcpy
   explanation: strcpy is string copy, not an I/O function.

38. **Which function is used to print output in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) scanf()  
   (b) input()  
   (c) printf()  
   (d) display()

   answer: c — printf()
   explanation: printf() is used to display output

39. **Which header file is required for printf() function?** *[nipu bhai mcq clouditorg exam]*  
   (a) stdlib.h  
   (b) conio.h  
   (c) math.h  
   (d) stdio.h

   answer: d — stdio.h
   explanation: stdio.h contains the declaration of printf()

40. **Which function is used to take input from user in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) input()  
   (b) get()  
   (c) scanf()  
   (d) read()

   answer: c — scanf()
   explanation: scanf() is used to take input

41. **What is the return type of main() function in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) void  
   (b) float  
   (c) int  
   (d) char

   answer: c — int
   explanation: main() typically returns int in standard C

### Off-topic / Misplaced Questions (1)

#### Previous Year Questions (1)

1. **Which of the following is correct?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. “X extends Y” is correct if and only if X is a class and Y is an interface  
   b. “X extends Y” is correct if and only if X is an interface and Y is a class  
   c. “X extends Y” is correct if X and Y are either both classes or both interfaces  
   d. “X extends Y” is correct for all combinations of X and Y being classes and/or interfaces

   answer: c — "X extends Y" is correct if X and Y are either both classes or both interfaces  
   explanation: A class extends a class and an interface extends an interface; a class uses implements, not extends, for an interface.

## Data Types & Variables (57)

### Previous Year Questions (22)

1. **Which datatype stores whole numbers in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) float  
    খ) double  
    গ) char  
    ঘ) int

    answer: ঘ — int  
    explanation: C প্রোগ্রামিং ভাষায় পূর্ণসংখ্যা (whole numbers / integers) সংরক্ষণের জন্য `int` ডেটাটাইপ ব্যবহৃত হয়। `float` ও `double` ভগ্নাংশ সংখ্যার জন্য এবং `char` ক্যারেক্টারের জন্য ব্যবহৃত হয়।

2. **Which one is a valid variable name in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 2value  
    খ) int  
    গ) total-marks  
    ঘ) First-name

    answer: ঘ — First-name  
    explanation: C-তে ভেরিয়েবল নাম অক্ষর বা আন্ডারস্কোর (`_`) দিয়ে শুরু হতে হবে, কীওয়ার্ড হওয়া যাবে না এবং হাইফেন (`-`) থাকা যাবে না। `2value` সংখ্যা দিয়ে শুরু ও `int` কীওয়ার্ড হওয়ায় অবৈধ; প্রশ্নের `(ঘ) First-name` আসলে মুদ্রণজনিত ত্রুটিতে `First_name`-এর পরিবর্তে এসেছে।

3. **A computer system needs to store 100 different symbols. In this case, how many bits of data is required for each symbol?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 7

   answer: d — 7
   explanation: 2^6 = 64 < 100 <= 2^7 = 128, so 7 bits are needed.

4. **What is the minimum value that can be stored accurately in a 32-bit signed integer of C programming language?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)]*  
   a) 0  
   b) -2^{31}  
   c) -2^{31}-1  
   d) -2^{32}

   answer: b — -2^31  
   explanation: A 32-bit signed int in two's complement spans -2³¹ to 2³¹-1, so the minimum is -2147483648.

5. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) 10^{32}  
   b) 2^{32}  
   c) 2^{32}-1  
   d) 2^{31}-1

   answer: d — 2^31-1  
   explanation: One bit holds the sign, leaving 31 value bits, so the largest value is 2³¹-1 = 2147483647.

6. **C programming এ নিচের কোনটি Invalid variable name?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 33]*  
   A) Average  
   B) No#of-students  
   C) Xyz  
   D) y23z

   answer: B — No#of-students  
   explanation: Identifiers may use only letters, digits and underscore and cannot start with a digit; # and - are not allowed.

7. **C কী ধরনের programming language?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Low level language  
   B) Mid-level language  
   C) High level language  
   D) None of these

   answer: B — Mid-level language  
   explanation: C is conventionally classed as a middle-level language because it has high-level structure yet also allows low-level work with pointers and bit operations.

8. **নিচের কোনটি C ভাষার Keyword নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 33]*  
   A) struct  
   B) int  
   C) star  
   D) float

   answer: C — star  
   explanation: struct, int and float are reserved C keywords; star is not, so it can be used as an identifier.

9. **C programming language এ নিচের কোনটিকে "if" দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) switch  
   B) structure  
   C) return  
   D) for

   answer: A — switch  
   explanation: Any switch can be rewritten as a chain of if-else statements testing the same expression against each case value.

10. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 74]*  
   (a) 10^32  
   (b) 2^32  
   (c) 2^32  
   (d) 2^31 - 1

   answer: d — 2^31 - 1

11. **Suppose a C program has floating constant 1.414, what's the best way to convert it as a float data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam]*  
    A) (float)1.414  
    B) float (1.414)  
    C) 1.414f or 1.414F  
    D) None of these  

    answer: C — 1.414f or 1.414F  
    explanation: An unsuffixed floating constant is a double; the f or F suffix makes it a float without a cast.

12. **Consider the following variable declarations and definitions in C: (i) int var_9=1 (ii) int 9_var=2 (iii) int _=3. Choose the correct statement w.r.t above variables.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)]*  
    A) Both (i) and (ii) are valid  
    B) Only (i) is valid  
    C) Both (i) and (iii) are valid  
    D) All of these

    answer: C — Both (i) and (iii) are valid  
    explanation: An identifier cannot begin with a digit but _ alone is legal. So (i) and (iii) are valid, but (ii) is not.

13. **Variable which use same name in whole program and in its all routines thus best classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*  
   A) middle variable  
   B) default variable  
   C) local variable  
   D) global variable

   answer: D — global variable  
   explanation: A global variable is declared outside every function, so the same name is visible to the whole program and all its routines.

14. **Which format specifier is used for typing double data?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) %f  
   B) %lf  
   C) %d  
   D) %s

   answer: B — %lf  
   explanation: scanf needs %lf for a double; %f reads a float.

15. **‘b’ এর ASCII value কত?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 33]*  
   (a) 66  
   (b) 98  
   (c) 3000  
   (d) 1

   answer: b — 98

16. **Which of the declaration is correct?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam]*  
   (a) int length  
   (b) char int  
   (c) int long  
   (d) float double

   answer: a — int length
   explanation: int length declares a valid integer variable; the others combine type keywords incorrectly.

17. **Which one of the following is not a valid identifier?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
    A) _compact  
    B) compact  
    C) com-pact  
    D) com_pact  

    answer: C — com-pact  
    explanation: A hyphen is not allowed in an identifier — only letters, digits and underscore, and it may not start with a digit.

10.1. **Consider the following code**
    ```c
    #include<stdio.h>
    int main (int argc, char *argv[]){
    return 0;
    }
    ```
    **What is the maximum length of character array argv in the above code?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
    A) 0  
    B) 1  
    C) Undefined  
    D) -1  

    answer: C — Undefined  
    explanation: The length of the array depends on the command line arguments passed to the program, so it is undefined at compile time.

10.2. **Which is the value of “d” after this line of code has been executed?**
    `double d=Math.round(2.5+Math.random());` *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
    A) 2  
    B) 2.5  
    C) 3  
    D) 4

    answer: C — 3  
    explanation: Math.random() returns a value between 0.0 and 1.0. So 2.5 + Math.random() is between 2.5 and 3.5. Math.round() rounds it to the nearest integer, which will be 3.

18. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) /*+-  
   B) *-/+  
   C) +-/*  
   D) /*+-

   answer: A — /*+-  
   explanation: / and * bind tightest and share a level, then + and -, so the order is / * + - (option D repeats the same text).

19. **Which of the following doesn't require an & for the input in scanf()?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 74]*  
   (a) char name[10];  
   (b) int name[10];  
   (c) float name[10];  
   (d) double name[10];

   answer: a — char name[10];

20. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*  
   A) floor ()  
   B) ceil ()  
   C) both A & B  
   D) None

   answer: B — ceil ()  
   explanation: ceil() rounds up to the next whole number, turning 9.87 into 10; floor() would give 9.

21. **Hungarian notation is used to ________.** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Design system manual  
   B) Design user manual  
   C) Define name of the variable  
   D) All

   answer: C — Define name of the variable  
   explanation: Hungarian notation prefixes a variable's name with a short tag for its type or purpose, such as iCount or szName.

22. **Which of the following is not derived data type in C?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Function  
   b. Pointer  
   c. Enumeration  
   d. Array

   answer: c — Enumeration  
   explanation: Arrays, pointers and functions are derived types built from basic types, while enum is a user-defined type.

### Practice Questions (35)

1. **Which of the following is true for variable names in C?** *[nipu bhai mcq 32]*  
   (a) They can contain alphanumeric characters as well as special characters  
   (b) It is not an error to declare a variable to be one of the keywords(like goto, static)  
   (c) Variable names cannot start with a digit  
   (d) Variable can be of any length

   answer: c — Variable names cannot start with a digit
   explanation: A variable name must start with a letter or underscore, never a digit; keywords and special characters are not allowed.

2. **How many bits are absolutely necessary to store an ASCII character?** *[nipu bhai mcq 33]*  
   (a) 7  
   (b) 8  
   (c) 16  
   (d) 15

   answer: a — 7
   explanation: Standard ASCII has 128 codes, so 7 bits are enough.

3. **If 7 bits are used to store a character, the percentage reduction of needed storage will be** *[nipu bhai mcq 33]*  
   (a) 22.5  
   (b) 2.5  
   (c) 8  
   (d) 12.5

   answer: d — 12.5
   explanation: Using 7 bits instead of 8 saves 1/8 = 12.5% of the storage.

4. **Choose the correct comments: In a bit-field** *[nipu bhai mcq 33]*  
   (a) A field can be un-named  
   (b) A field can be of width 0  
   (c) If a field is un-named, its width must not be zero  
   (d) A field must have a name

   answer: a, b — A field can be un-named; A field can be of width 0
   explanation: A bit-field may be unnamed (used for padding), and an unnamed field of width 0 forces alignment to the next unit.

5. **The declaration : int x: 4; means** *[nipu bhai mcq 33]*  
   (a) x is a four digit integer  
   (b) x cannot be greater than a four digit integer  
   (c) x is four-bit integer  
   (d) None of the above

   answer: c — x is four-bit integer
   explanation: In a structure, int x : 4; declares a bit-field x that is 4 bits wide.

6. **Bit-fields will be accommodated in a word** *[nipu bhai mcq 33]*  
   (a) From left to right  
   (b) From right to left  
   (c) In a way that depends on the implementation  
   (d) None of the above

   answer: c — In a way that depends on the implementation
   explanation: The order in which bit-fields are placed in a word (left to right or right to left) is implementation-defined.

7. **Choose the correct statements:** *[nipu bhai mcq 43]*  
   (a) Casting refers to implicit type conversion  
   (b) Coercion refers to implicit type conversion  
   (c) Casting refers to explicit type conversion  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)
   explanation: Constant expressions are folded at compile time, adjacent string literals are joined at compile time, and a normal array's size must be known when compiling.

8. **Choose the correct statements:** *[nipu bhai mcq 66]*  
   (a) Enum variables can be assigned new values.  
   (b) Enum variables can be compared.  
   (c) Use of enumeration enhances the logical clarity of a program, Although it does not increase the power of C.  
   (d) All of the above

   answer: d — All of the above
   explanation: Enum variables behave like integers, so they can be assigned and compared; enums mainly make code clearer.

9. **The declaration** *[nipu bhai mcq 66]*  
   ```c
   enum cities
       { barisal, jessore, natore = 1, jeru)
   ```
   assign the value 1 to

   (a) barisal  
   (b) natore  
   (c) barisal and natore  
   (d) jessore and natore

   answer: d — jessore and natore
   explanation: barisal = 0, jessore = 1, natore is set to 1 and jeru = 2, so jessore and natore both have value 1.

10. **Bit field** *[nipu bhai mcq 69]*  
   (a) Is a field having many sub-fields  
   (b) Is a structure declaring the sizes of the members in terms of bits  
   (c) Is a member of a structure whose size is specified in terms of bits  
   (d) None of the above

   answer: c — Is a member of a structure whose size is specified in terms of bits
   explanation: A bit-field is a structure member whose width is given in bits.

11. **Which Format Specifier is used for typing double data type?** *[nipu bhai mcq 75]*  
   (a) %f  
   (b) %1f  
   (c) %d  
   (d) %s

   answer: b — %1f
   explanation: %lf (written %1f in the book) reads a double with scanf; printf accepts %f or %lf for double.

12. **Which of the following are not keywords in C?** *[nipu bhai mcq 78]*  
   (a) printf  
   (b) main  
   (c) IF  
   (d) None of these

   answer: a, b, c — printf; main; IF
   explanation: printf and main are ordinary identifiers (a library function and the entry function), and IF is not a keyword because C is case-sensitive (the keyword is if).

13. **If integer needs two bytes of storage, then maximum value of an unsigned integer is** *[nipu bhai mcq 79]*  
   (a) $2^{16} - 1$  
   (b) $2^{15} - 1$  
   (c) $2^{16}$  
   (d) $2^{15}$

   answer: a — $2^{16} - 1$
   explanation: 16 unsigned bits hold 0 to 2¹⁶ − 1 = 65535.

14. **If integer needs two bytes of storage, then maximum value of a signed integer is** *[nipu bhai mcq 79]*  
   (a) $2^{16} - 1$  
   (b) $2^{15} - 1$  
   (c) $2^{16}$  
   (d) $2^{15}$

   answer: b — $2^{15} - 1$
   explanation: One bit is used for the sign, so a 16-bit signed int goes up to 2¹⁵ − 1 = 32767.

15. **Choose the false statements:** *[nipu bhai mcq 80]*  
   (a) An identifier may start with an underscore  
   (b) An identifier any end with an underscore  
   (c) If is a valid identifier  
   (d) The number of significant characters in an identifier is implementation dependent

   answer: None — all four statements are true
   explanation: An identifier may start or end with _, "If" is valid because C is case-sensitive (only "if" is a keyword), and the number of significant characters is implementation-defined, so no statement is false.

16. **int i = 5; is a statement in a C program. Which of the following are true?** *[nipu bhai mcq 80]*  
   (a) During execution, value of i may change but not its address  
   (b) During execution both the address and value may change  
   (c) Repeated execution may result in different addresses for i  
   (d) i may not have an associated address

   answer: a, c — During execution, value of i may change but not its address; Repeated execution may result in different addresses for i
   explanation: Within one run i keeps the same address while its value can change; running the program again may place i at a different address.

17. **What is the sizeof(char) in a 32-bit C compiler?** *[nipu bhai mcq 87]*  
   (a) 1 bit  
   (b) 2 bits  
   (c) 1 Byte  
   (d) 2 Bytes

   answer: c — 1 Byte
   explanation: sizeof(char) is always 1 byte in C, whatever the compiler.

18. **What will be the output of the following C code?** *[nipu bhai mcq 87]*  
   ```c
   #include <stdio.h>
   int main()
   {
       signed char chr;
       chr = 128;
       printf("%d\n", chr);
       return 0;
   }
   ```

   (a) 128  
   (b) -128  
   (c) Depends on the compiler  
   (d) None of the mentioned

   answer: b — CloudIT.com
   explanation: const on the return type is allowed (it is ignored for an int value), so the call prints CloudIT.com once.

19. **On a typical 64-bit platform (char=1, int=4, double=8 bytes with natural alignment), what is the size of struct S { char a; double b; int c; }?** *[nipu bhai mcq clouditorg exam]*  
   (a) 13 bytes  
   (b) 20 bytes  
   (c) 16 bytes  
   (d) 24 bytes

   answer: d — 24 bytes
   explanation: a(1)+7 padding, b(8), c(4)+4 tail padding to a multiple of 8 = 24 bytes.

20. **How many keywords are there in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 64  
   (c) 28  
   (d) 40

   answer: a — 32
   explanation: C has 32 reserved keywords.

21. **What does the following declaration define?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   typedef float ht[100];
   ht men, women;
   ```
   (a) men and women as floating-point variables  
   (b) ht, men and women as floating-point variables  
   (c) men and women as 100-element floating-point arrays  
   (d) None of the above

   answer: c — men and women as 100-element floating-point arrays
   explanation: typedef makes ht an alias for the type float[100], so men and women are each arrays of 100 floats.

22. **Which of the following is an invalid character constant?** *[nipu bhai mcq clouditorg exam]*  
   (a) 'a'  
   (b) '\\'  
   (c) '\n'  
   (d) '/n'

   answer: d — '/n'
   explanation: Escape sequences start with a backslash, so '\n' and '\\' are valid. '/n' uses a forward slash, so it is two separate characters ('/' and 'n'), not a valid single character constant.

23. **What is the output? (Assume a 4-byte int and an 8-byte double)** *[nipu bhai mcq clouditorg exam]*  
   ```c
   printf("%d ", sizeof(2.5));
   printf("%d ", sizeof(2));
   printf("%d", sizeof("A"));
   ```
   (a) 8 4 1  
   (b) 4 4 1  
   (c) 8 4 2  
   (d) 4 4 2

   answer: c — 8 4 2
   explanation: 2.5 is a double (8 bytes), 2 is an int (4 bytes), and "A" is a char array holding 'A' plus the terminating '\0' (2 bytes).

24. **By default, a real (floating-point) constant such as 3.14 in C is treated as** *[nipu bhai mcq clouditorg exam]*  
   (a) float  
   (b) double  
   (c) long double  
   (d) Depends on the memory model

   answer: b — double
   explanation: A floating constant without a suffix has type double. Use the f suffix for float and L for long double.

25. **What is the result?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   struct a {
     int x = 5;
     char name[] = "GATE";
   };
   struct a S;
   printf("%d %s", S.x, S.name);
   ```
   (a) 5 GATE  
   (b) 5 garbage value  
   (c) Compiler error  
   (d) Runtime error

   answer: c — Compiler error
   explanation: C does not allow initializers inside a structure declaration. Members get values only when a structure variable is initialized or assigned.

26. **Which of the following is a valid token in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) printf  
   (b) main()  
   (c) int  
   (d) +=

   answer: d — +=
   explanation: All options except possibly one are tokens; but += is a single token (operator). printf and int are keywords/identifiers, main() contains parentheses which are separate tokens. The safest and trickiest answer is += as a single multi-character operator token.

27. **What is the size of 'int' on a typical 32-bit compiler?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2 bytes  
   (b) 4 bytes  
   (c) 8 bytes  
   (d) Compiler dependent

   answer: b — 4 bytes
   explanation: On a typical 32-bit compiler (ILP32), int is 4 bytes. The standard does leave it compiler-dependent, but the question says typical (the source key said D).

28. **Which is a valid string literal?** *[nipu bhai mcq clouditorg exam]*  
   (a) 'Hello'  
   (b) "Hello"  
   (c) Hello  
   (d) "H"

   answer: b — "Hello"
   explanation: String literals are enclosed in double quotes. '"Hello"' is just an example. Answer is B: "Hello".

29. **Which of the following is a valid identifier?** *[nipu bhai mcq clouditorg exam]*  
   (a) auto  
   (b) register  
   (c) _Auto  
   (d) 2auto

   answer: c — _Auto
   explanation: _Auto is valid (underscore + letters). auto and register are keywords, cannot start with digit.

30. **What is the type of 5.0?** *[nipu bhai mcq clouditorg exam]*  
   (a) int  
   (b) float  
   (c) double  
   (d) long double

   answer: c — double
   explanation: Floating-point literals without suffix are of type double in C.

31. **Which of the following is not a valid escape sequence?** *[nipu bhai mcq clouditorg exam]*  
   (a) \n  
   (b) \t  
   (c) \b  
   (d) \s

   answer: d — \s
   explanation: \s is not a standard escape sequence in C.

32. **Which of the following is a valid integer constant?** *[nipu bhai mcq clouditorg exam]*  
   (a) 078  
   (b) 0xFG  
   (c) 123  
   (d) 12.3

   answer: c — 123
   explanation: 078 invalid (octal digits 0-7 only), 0xFG invalid hex, 12.3 is float constant.

33. **Which of the following is a valid C data type?** *[nipu bhai mcq clouditorg exam]*  
   (a) integer  
   (b) float  
   (c) real  
   (d) doublefloat

   answer: b — float
   explanation: float is a valid C data type

34. **Which keyword is used to define a constant in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) final  
   (b) const  
   (c) define  
   (d) constant

   answer: b — const
   explanation: const keyword is used to declare constants

35. **Correct syntax?** *[nipu bhai mcq clouditorg exam]*  
   (a) int variable_name;  
   (b) int variable-name;  
   (c) variable_name int;  
   (d) int 2variablename;

   answer: a — int variable_name;
   explanation: Valid C identifier cannot contain hyphen and cannot start with digit.

## Operators & Expressions (52)

### Previous Year Questions (16)

1. **Which operator is used for assignment in C/C++ programming language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) =  
    খ) ==  
    গ) !=  
    ঘ) <=

    answer: ক — =  
    explanation: C/C++ প্রোগ্রামিং ভাষায় কোনো ভেরিয়েবলে মান নির্ধারণ (assignment) করতে `=` অপারেটর ব্যবহৃত হয়। `==` হলো equality comparison অপারেটর, `!=` হলো not-equal এবং `<=` হলো less-than-or-equal অপারেটর।

2. **What is the value of 5%2 in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 0  
    খ) 1  
    গ) 2  
    ঘ) 2.5

    answer: খ — 1  
    explanation: C-তে `%` হলো modulus অপারেটর যা ভাগশেষ প্রদান করে। $5 \div 2$ করলে ভাগফল $2$ এবং ভাগশেষ $1$ হয়, তাই `5 % 2` এর মান `1`।

3. **Let x be an integer which can take a value of 0 or 1. The statement if (x==0) x=1; else x=0; is equivalent to which of the following?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)]*  
   A) x=1+x  
   B) x=1-x  
   C) x=x-1  
   D) x=1%x

   answer: B — x=1-x  
   explanation: With x limited to 0 or 1, 1-x flips 0 to 1 and 1 to 0, exactly what the if-else does.

4. **For a given integer, which of the following operators can be used to set and reset a particular bit respectively?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)]*  
   A) | and &  
   B) && and ||  
   C) & and |  
   D) || and &&

   answer: A — | and &  
   explanation: OR with a mask (x | 1<<n) turns a bit on, and AND with the inverted mask (x & ~(1<<n)) turns it off.

5. **Which of the declaration is correct?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) int length;  
   B) char int  
   C) int long;  
   D) float double;

   answer: A — int length;  
   explanation: A declaration needs a type followed by an identifier; char int, int long; and float double; are not valid declarations.

6. **What is the precedence of arithmetic operators (from highest to lowest)?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*  
   A) %, +, /, *, -  
   B) +, -, %, *, /  
   C) %, +, -, *, /  
   D) %, *, /, +, -

   answer: D — %, *, /, +, -  
   explanation: %, * and / share the highest precedence level, and + and - come below them.

7. **int C = 10; System.out.println(C--); gives a output of ----** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 74]*  
   (a) 10  
   (b) 11  
   (c) 9  
   (d) 8

   answer: a — 10

8. **What is the final values of a and c in the following C statement?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 75]*  
   ```c
   (initialize value a = 2,c = 1) c = c? a = 0:2;
   ```

   (a) a = 0,c = 0  
   (b) a = 2, c = 2  
   (c) a = 2,c = 2  
   (d) a = 1,c = 2

   answer: a — a = 0,c = 0

9. **Which is logical operator?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [nipu bhai mcq 75]*  
   A) +  
   B) >=  
   C) AND  
   D) <<

   answer: C — AND  
   explanation: AND is a logical operator; + is arithmetic, >= is relational and << is a bitwise shift.

10. **Which of the following will not increase the value of variable c by 1?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*  
   A) c++  
   B) c = c + 1  
   C) c + 1 >= c  
   D) c += 1

   answer: C — c + 1 >= c  
   explanation: That line only evaluates a comparison and throws the result away — c is never assigned, so its value does not change.

11. **The escape sequence “\b” in C programming is -----** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Backspace  
   B) Next Line  
   C) Tab  
   D) None of these

   answer: A — Backspace  
   explanation: \b moves the cursor one position back; \n is newline and \t is tab.

12. **What is not the kind of data type?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Logical  
   B) Text  
   C) Number  
   D) Currency

   answer: D — Currency  
   explanation: Logical, text and number are the basic categories of data, while currency is a formatted number rather than a distinct kind of data type. 

13. **Which keyword is used in C language?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) ing  
   B) for  
   C) select  
   D) href

   answer: B — for  
   explanation: for is a C keyword; ing, select and href are not part of the C language.

14. **Which of the following will not increase the value of variable c by 1?** *[BREB 2016 nipu bhai mcq 75]*  
   (a) C++  
   (b) C = C + 1  
   (c) C + 1 >= C  
   (d) C += 1

   answer: c — C + 1 >= C

15. **Find out the error in following block of code: if (x=100) cout<<"x is 100";** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. 100 should be enclosed in quotations  
   b. There is no semicolon at the end of first line  
   c. Equals to operator mistake  
   d. Variable x should not be inside quotation

   answer: c — Equals to operator mistake  
   explanation: x=100 is an assignment that is always true; comparison needs the == operator.

16. **Which of the following is not a logical operator?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. &  
   b. &&  
   c. ||  
   d. |

   answer: a — &  
   explanation: & is bitwise AND, not a logical operator — the logical ones are && and ||. Note | is also bitwise, so the option set is loose.

### Practice Questions (36)

1. **a << 1 is equivalent to** *[nipu bhai mcq 34]*  
   (a) Multiplying a by 2  
   (b) Dividing a by 2  
   (c) Adding 2 to a  
   (d) None of these

   answer: a — Multiplying a by 2
   explanation: Shifting left by one bit doubles the value (if no overflow).

2. **The most significant bit will be lost in which of the following operations?** *[nipu bhai mcq 34]*  
   (a) >>  
   (b) Complementation  
   (c) <<  
   (d) None of these

   answer: c — <<
   explanation: A left shift moves every bit one place left, so the most significant bit falls off.

3. **In an expression involving || operator, evaluation** *[nipu bhai mcq 43]*  
   1. Will be stopped if one of its components evaluates to false.
   2. If one of its components evaluates to true then run or result.
   3. Takes place from right to left.
   4. Takes place from left to right.

   (a) 1 and 3  
   (b) 2 and 4  
   (c) 3 and 4  
   (d) All of these

   answer: b — 2 and 4
   explanation: || evaluates left to right and stops as soon as one operand is true (short-circuit).

4. **What does the following code do?** *[nipu bhai mcq 62]*  
   ```
   var a, b: integer;
   begin
   a := a + b;
   b := a - b;
   a := a - b;
   end;
   ```

   (a) Exchanges (a) and (b)  
   (b) Doubles (a) and stores in (b)  
   (c) Doubles (b) and stores in (a)  
   (d) Leaves (a) and (b) unchanged

   answer: a — Exchanges (a) and (b)
   explanation: a = a + b; b = (a + b) − b = old a; a = (a + b) − old a = old b, so the values are swapped.

5. **Let x be an integer which can take a value of 0 or 1.** *[nipu bhai mcq 63]*  
   The statement
   ```c
   if (x == 0) x = 1;
   else x = 0;
   ```
   is equivalent to which one of the following?

   (a) x = 1 + x;  
   (b) x = 1-x;  
   (c) x = x -1;  
   (d) x = 1% x;

   answer: b — x = 1-x;
   explanation: 1 − x gives 1 when x = 0 and 0 when x = 1.

6. **The order in which actual arguments are evaluated in a function call** *[nipu bhai mcq 66]*  
   (a) Is from the left  
   (b) Is from the right.  
   (c) Is compiler-dependent  
   (d) None of the above

   answer: c — Is compiler-dependent
   explanation: C does not fix the order in which function arguments are evaluated; it depends on the compiler.

7. **What will be the value of the following assignment expression?** *[nipu bhai mcq 76]*  
   ```c
   (x = foo())!= 1 considering foo() returns 2
   ```

   (a) 2  
   (b) True  
   (c) 1  
   (d) 0

   answer: c — 1
   explanation: x becomes 2, but the whole expression is 2 != 1, which is true and has the value 1.

8. **Which combination of the integer variables x, y and z makes the variable a get the value 4 in the following expression?** *[nipu bhai mcq 76]*  
   ```c
   a = (x > y)? ((x > z)? x : z): ((y > z)? y : z)
   ```

   (a) x = 3, y = 4, z = 2  
   (b) x = 6, y = 5, z = 3  
   (c) x = 6, y = 3,z = 5  
   (d) x = 5, y = 4, z = 5

   answer: a — x = 3, y = 4, z = 2
   explanation: The expression gives the largest of x, y and z; only (a) has 4 as the largest.

9. **The minimum number of temporary variables needed to swap the contents of two variables is** *[nipu bhai mcq 79]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 0

   answer: d — 0
   explanation: Two variables can be swapped without a temporary using arithmetic (a = a + b; b = a − b; a = a − b) or XOR.

10. **The purpose of the following program fragment** *[nipu bhai mcq 79]*  
   ```c
   b = s + b;
   s = b - s
   b = b - s
   ```
   Where s, be are two integers is to

   (a) Transfer the contents of s to b  
   (b) Transfer the contents of b to s  
   (c) Exchange (swap) the contents of s and b  
   (d) Negate the contents of s and b

   answer: c — Exchange (swap) the contents of s and b
   explanation: b = s + b; s = b − s gives old b; b = b − s gives old s, so the values are swapped.

11. **Let a, b be two positive integers. Which of the following options correctly relates / and %?** *[nipu bhai mcq 81]*  
   (a) b= (a/b) b + a%b  
   (b) a = (a/b) b + a%b  
   (c) b= (8%) b + a/b  
   (d) a (a% b)+ a/b

   answer: b — a = (a/b) b + a%b
   explanation: Integer division and remainder satisfy a = (a / b) × b + a % b.

12. **If y is of integer type then the expressions:** *[nipu bhai mcq 81]*  
   $3 \times (y - 8)/9$ and $(y - 8)/9 \times 3$.

   (a) Must yield the same value  
   (b) Must yield different values  
   (c) May or may not yield the same value  
   (d) None of the above

   answer: c — May or may not yield the same value
   explanation: Integer division truncates, so 3(y − 8)/9 and ((y − 8)/9) × 3 can differ (for y = 11: 1 vs 0) but are equal when y − 8 is a multiple of 9.

13. **The following code fragment:** *[nipu bhai mcq 81]*  
   ```c
   int x, y = 2, z, a;
   x = (y* = 2) + (z = a = y);
   printf("%d", x);
   ```

   (a) Prints 8  
   (b) Prints 6  
   (c) Prints 6 or 8 depending on the compiler implementation  
   (d) Is syntactically wrong

   answer: c — Prints 6 or 8 depending on the compiler implementation
   explanation: y is changed by y *= 2 and also read in z = a = y without a sequence point, so the result depends on evaluation order (undefined behaviour).

14. **The expression 5-2-3 5-2 will evaluate to 18, if** *[nipu bhai mcq 81]*  
   (a) - is left associative and \* has precedence over -  
   (b) - is right associative and \* has precedence over -  
   (c) - is right associative and - has precedence over\*  
   (d) - is left associative and - has precedence over \*

   answer: c — - is right associative and - has precedence over*
   explanation: If − binds tighter and groups from the right: (5 − (2 − 3)) × (5 − 2) = 6 × 3 = 18.

15. **Choose the correct statements:** *[nipu bhai mcq 81]*  
   (a) O represents a false condition.  
   (b) Non-zero value represents a false condition.  
   (c) 1 represents a false condition.  
   (d) Anything that is not 1, represents a false condition.

   answer: a — O represents a false condition.
   explanation: In C, 0 means false and any non-zero value means true.

16. **In C, the operator used to get the address of a variable is** *[nipu bhai mcq clouditorg exam]*  
   (a) \*  
   (b) %  
   (c) &  
   (d) #

   answer: c — &
   explanation: &x gives the address of x. \*p gives the value at the address.

17. **The statement printf("%d", 7 ? 0 ? 4 : 9 : 6); prints** *[nipu bhai mcq clouditorg exam]*  
   (a) 9  
   (b) 7  
   (c) 0  
   (d) 6

   answer: a — 9
   explanation: It is evaluated as 7 ? (0 ? 4 : 9) : 6. 7 is non-zero, so (0 ? 4 : 9) is chosen, and since 0 is false the result is 9.

18. **What will be the output of the following C code?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int x = 30, y = 20, z = 0; printf("%d", x>y>z);
   ```
   (a) 20  
   (b) 1  
   (c) 30  
   (d) 0

   answer: b — 1
   explanation: x > y is true (1); then 1 > 0 is true again, so the output is 1.

19. **What does this fragment print?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int k = -7;
   printf("%d", 0 < !k);
   ```
   (a) An unpredictable value  
   (b) It is illegal  
   (c) A non-zero value  
   (d) 0

   answer: d — 0
   explanation: k is non-zero, so !k is 0. Then 0 \< 0 is false, which C represents as 0.

20. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = -1, j = -1, k = 0, l = 2, m;
   m = (i++ && j++ && k++) || l++;
   printf("%d %d %d %d %d", i, j, k, l, m);
   ```
   (a) 0 0 1 3 1  
   (b) 0 0 1 2 1  
   (c) Compiler error  
   (d) Unexpected result

   answer: a — 0 0 1 3 1
   explanation: i++ yields -1 (true) and j++ yields -1 (true), so k++ is evaluated. It yields 0 (false), so the && chain is false; i, j and k become 0, 0 and 1. Because the left side of || is false, l++ is evaluated: it yields 2 (true), l becomes 3 and m = 1.

21. **What does printf("%d", 10 ? (0 ? 5 : 11) : 12); print?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 0  
   (c) 12  
   (d) 11

   answer: d — 11
   explanation: The inner expression 0 ? 5 : 11 gives 11. The outer condition 10 is true, so the result is the inner value, 11.

22. **In what order are the functions called?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   a = (f1(23, 14) * f2(12/4)) + f3();
   ```
   (a) f1, f2, f3  
   (b) f3, f2, f1  
   (c) The order may vary from compiler to compiler  
   (d) None of the above

   answer: c — The order may vary from compiler to compiler
   explanation: Precedence and associativity decide how the results are combined, not the order in which operands are evaluated. C leaves that order unspecified, so it depends on the compiler.

23. **If a = 9, b = 5 and c = 3, the expression (a - a / b \* b % c) > a % b % c evaluates to** *[nipu bhai mcq clouditorg exam]*  
   (a) true  
   (b) false  
   (c) invalid  
   (d) 0

   answer: a — true
   explanation: a / b \* b % c = ((9/5)\*5) % 3 = 5 % 3 = 2, so the left side is 9 - 2 = 7. The right side is (9 % 5) % 3 = 4 % 3 = 1. 7 > 1 is true.

24. **What is printed?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int a = 4, b = 2;
   printf("%d", a+++b);
   ```
   (a) Syntax error  
   (b) 6  
   (c) 7  
   (d) 8

   answer: b — 6
   explanation: The compiler reads the longest possible token first, so a+++b is parsed as (a++) + b = 4 + 2 = 6. a becomes 5 afterwards.

25. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = -3, j = 2, k = 0, m;
   m = ++i && j || ++k;
   printf("%d %d %d %d", i, j, k, m);
   ```
   (a) -2 2 0 1  
   (b) -3 3 0 1  
   (c) -2 3 1 1  
   (d) -3 3 1 1

   answer: a — -2 2 0 1
   explanation: && binds tighter than ||, so this is (++i && j) || ++k. ++i is -2 (true) and j is 2 (true), so the left side is true and || short-circuits: ++k never runs. m = 1.

26. **What is the result?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = 5;
   printf("%d", i+++++i);
   ```
   (a) 10  
   (b) 11  
   (c) Unexpected result  
   (d) Compiler error

   answer: d — Compiler error
   explanation: The compiler reads the longest tokens first, giving i ++ ++ + i. The second ++ is applied to the result of i++, which is not an lvalue, so compilation fails (lvalue required).

27. **What does the 'sizeof' operator return?** *[nipu bhai mcq clouditorg exam]*  
   (a) Size of variable in bits  
   (b) Size of variable in bytes  
   (c) Size of variable in words  
   (d) Address of variable

   answer: b — Size of variable in bytes
   explanation: sizeof returns size in bytes (of the object or type).

28. **What is the result of 5 & 3 in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8  
   (b) 1  
   (c) 7  
   (d) 6

   answer: b — 1
   explanation: Bitwise AND: 101 & 011 = 001 (1).

29. **Which operator has the highest precedence?** *[nipu bhai mcq clouditorg exam]*  
   (a) ||  
   (b) &&  
   (c) ==  
   (d) ()

   answer: d — ()
   explanation: Parentheses (function call or grouping) have highest precedence.

30. **What is the result of printf('%d', 5 > 3 ? 1 : 0);** *[nipu bhai mcq clouditorg exam]*  
   (a) 0  
   (b) 1  
   (c) 5  
   (d) 3

   answer: b — 1
   explanation: 5>3 is true, so ternary returns 1.

31. **What is the output: int x=5; int y= x---2; printf('%d', y);** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) Compiler error

   answer: a — 3
   explanation: x---2 is parsed as (x--) - 2 → (5) - 2 = 3, then x becomes 4.

32. **Which of these is a logical operator?** *[nipu bhai mcq clouditorg exam]*  
   (a) &  
   (b) &&  
   (c) |  
   (d) ^

   answer: b — &&
   explanation: && is logical AND; & is bitwise AND.

33. **Which operator is used for assignment in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) ==  
   (b) =  
   (c) !=  
   (d) :=

   answer: b — =
   explanation: = is the assignment operator

34. **Output of code with a=b=c=10; then a=b=c=50; printf("%d", a);** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 0  
   (c) 50  
   (d) None

   answer: c — 50
   explanation: Chained assignment sets all three variables to

35. **Which operator is used to perform a bitwise AND operation in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) &  
   (b) &&  
   (c) |  
   (d) ^

   answer: a — &
   explanation: Single ampersand performs bitwise AND.

36. **What does the sizeof operator do in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) Returns the size of an array  
   (b) Returns the size of a variable type in bytes  
   (c) Returns the total size of all variables  
   (d) None of the above

   answer: b — Returns the size of a variable type in bytes
   explanation: sizeof returns memory size in bytes of the operand/type.

## Control Statements & Loops (48)

### Previous Year Questions (29)

1. **Which loop executes at least once?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) for  
    খ) while  
    গ) do while  
    ঘ) for each

    answer: গ — do while  
    explanation: `do-while` লুপে শর্ত (condition) লুপ বডির শেষে পরীক্ষা করা হয়, তাই শর্ত মিথ্যা হলেও লুপটি অন্তত একবার (at least once) অবশ্যই নির্বাহ হয়। `for` ও `while` হলো entry-controlled লুপ।

2. **Which loop is guaranteed to execute at least once?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 42], [Combined Bank Officer (IT) 2026 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam]*  
   (a) for  
   (b) while  
   (c) do...while  
   (d) None of the above

   answer: c — do...while
   explanation: do...while checks its condition after executing the body.

3. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i = 0; i = 0; i--)  
   (d) for (i=n-1; i>-1; i--)

   answer: d — for (i=n-1; i>-1; i--)  
   explanation: The original loop covers i = 0 to n-1; this one runs i from n-1 down to 0, so it touches exactly the same index values.

4. **Which of the following statements about the "do while" loop is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) The condition is checked before the loop body is executed for the first time.  
   b) The loop body is guaranteed to execute at least once.  
   c) The loop condition must always be false for the loop to execute.  
   d) The "do while" loop and "while" loop have identical behavior in all cases.

   answer: b — The loop body is guaranteed to execute at least once  
   explanation: A do-while tests its condition after the body, so the body always runs once even if the condition is false.

5. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Officer (IT) 2024 nipu bhai mcq 47]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i= n; i >= 0; i --)  
   (c) for (i=n-1; i>0; i --)  
   (d) for (i=n-1; i>-1; i --)

   answer: d — for (i=n-1; i>-1; i --)

6. **What can be used to terminate for(;;)?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** break statement

   answer: break statement  
   explanation: for(;;) has no exit condition, so a break inside the body (or a return/goto) is what ends it.

7. **Consider int i=0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) for(;;){}  
   b) while ( ){}  
   c) while ( ++i<0) { --i;}  
   d) do {++i; while(--i<=0);

   answer: c — while ( ++i<0) { --i;}  
   explanation: With i starting at 0, ++i makes it 1 and 1<0 is false, so the loop body never runs at all.

8. **Which keyword is used to skip the rest of a loop and carry on from the top of the loop again?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL 2023 nipu bhai mcq 42], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74]*  
   a) Break  
   b) resume  
   c) continue  
   d) skip

   answer: c — continue  
   explanation: continue abandons the rest of the current iteration and jumps to the next one; break leaves the loop entirely.

9. **How many times will the loop iterate?** *[NPCBL 2023 nipu bhai mcq 47], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74]*  
   ```c
   for (i=0; i!= 11; i+=2)
   printf(" i= %d\n", i) ;
   ```

   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: d — infinite

10. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL 2023 nipu bhai mcq 47]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<=0 ) { --i;}  
   (d) do{++i;} while( --i<= 0) ;

   answer: d — do{++i;} while( --i<= 0) ;

11. **What will be the output of the following "C" code fragment?** *[NPCBL 2023 nipu bhai mcq 47], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74]*  
   ```c
   x = 0;
   while (x <100)
   x += 2;
   print(x) ;
   ```

   (a) 99  
   (b) 100  
   (c) 101  
   (d) 98

   answer: b — 100

12. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<= 0 ) { --i;}  
   (d) do{ ++i; while( --i<= 0);

   answer: d — do{ ++i; while( --i<= 0);

13. **The ________ loop is especially useful when you process a menu selection?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*  
   a) while  
   b) do-while  
   c) for  
   d) switch

   answer: b — do-while  
   explanation: A menu must be displayed once before the user can choose, and do-while runs the body before testing, so it fits naturally.

14. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লেখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) break  
   B) switch  
   C) continue  
   D) if

   answer: A — break  
   explanation: break immediately exits the innermost loop or switch and continues after it.

15. **C programming language এ নিচের কোনটিকে “if” দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 42]*  
   (a) switch  
   (b) structure  
   (c) return  
   (d) for

   answer: a — switch

16. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লিখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 45], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 73]*  
   (a) break  
   (b) switch  
   (c) continue  
   (d) if

   answer: a — break

17. **Which Control statement can be executed at least once?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) While  
   B) For  
   C) do-while  
   D) None of the above

   answer: C — do-while  
   explanation: Only do-while checks its condition after the body, so it always executes at least one time.

18. **Which of the following cannot be checked in a switch-case statement?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Character  
   B) Integer  
   C) Float  
   D) None of above

   answer: C — Float  
   explanation: switch needs an integral or enum expression; float and double are not allowed as case selectors.

19. **Which control statement can be executed at least once?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 75]*  
   A) While  
   B) for  
   C) do-while  
   D) All of the above

   answer: C — do-while  
   explanation: The do-while body runs before the condition is tested, guaranteeing one execution.

20. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) /*+-  
    B) *-/+  
    C) +-/*  
    D) /*+-  

    answer: A — /*+-  
    explanation: In C, * and / share the highest precedence here, then + and -, so the order is / * + - (option D is the same text).

21. **What is an example of iteration in C?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 74]*  
   A) for  
   B) while  
   C) do-while  
   D) all of the above

   answer: D — all of the above  
   explanation: for, while and do-while are all iteration (looping) constructs in C.

22. **Which of the following format is a correct format for declaration of function?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) return-type function-name (argument type);  
   B) return-type function-name (argument type) {}  
   C) return-type (argument type) function-name;  
   D) return-type {} function-name

   answer: A — return-type function-name (argument type);  
   explanation: A function declaration (prototype) states the return type, name and parameter types and ends with a semicolon; the version with {} is a definition.

23. **What are the final values of a and c in the following C statement? (initialize value a=2, c=1) c=c? c=2:a=0;** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) a=0, c=0  
   B) a=2, c=2  
   C) a=2, c=2  
   D) a=1, c=2

   answer: B — a=2, c=2  
   explanation: c is 1, which is true, so the conditional takes the first branch and sets c = 2; a is never touched and stays 2.

24. **Which of the following doesn’t require an ‘&’ for the input in scanf ( ) ?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) char name [10];  
   B) int name [10];  
   C) float name[10];  
   D) double name [10];

   answer: A — char name [10];  
   explanation: For %s the array name already decays to the address of its first element, so scanf("%s", name) needs no &.

25. **Consider the following code**
    ```c
    #include<stdio.h>
    int main (int argc, char *argv[]){
    return 0;}
    ```
    **What is the maximum length of character array argv in the above code?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) 0  
    B) 1  
    C) Undefined  
    D) -1  

    answer: C — Undefined  
    explanation: The length of the array depends on the command line arguments passed to the program, so it is undefined at compile time.

26. **Which is the value of “d” after this line of code has been executed?**
    `double d = Math.round(2.5+math.random());` *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) 2  
    B) 2.5  
    C) 3  
    D) 4

    answer: C — 3  
    explanation: math.random() returns a value between 0.0 and 1.0. So 2.5 + math.random() is between 2.5 and 3.5. Math.round() rounds it to the nearest integer, which will be 3.

27. **Which of the following cannot be checked in a switch-case statement?** *[ICB Assistant Programmer 2017 nipu bhai mcq 75]*  
   (a) Character  
   (b) Integer  
   (c) Float  
   (d) None of the above

   answer: c — Float

28. **Which are the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) Keywords  
   B) Constant  
   C) volatile  
   D) Above all

   answer: D — Above all  
   explanation: The exam key treats keywords, constants and storage qualifiers such as volatile as all belonging to structured C programming.

29. **What does the continue statement do inside a loop?** *[49th Special BCS nipu bhai mcq 45], [49th Special BCS nipu bhai mcq 73], [nipu bhai mcq clouditorg exam]*  
   (a) Exits the loop entirely  
   (b) Terminates the program  
   (c) Re-execute the loop twice  
   (d) Skip the rest of the current iteration and move to the next

   answer: d — Skip the rest of the current iteration and move to the next
   explanation: continue skips the remaining statements of the current iteration and goes to the next one.

### Practice Questions (19)

1. **Unrestricted use of goto is harmful, because it** *[nipu bhai mcq 173]*  
   (a) Makes debugging difficult  
   (b) Increases the running time of programs  
   (c) Increases memory requirement of programs  
   (d) Results in the compiler generating longer machine code

   answer: a — Makes debugging difficult
   explanation: Free jumps make the flow of control hard to follow, so programs become hard to debug and verify.

2. **An unrestricted use of the "goto" statement is harmful because** *[nipu bhai mcq 45]*  
   (a) It makes it more difficult to verify programs  
   (b) It increases the running time of the programs  
   (c) It increases the memory required for the programs  
   (d) It results in the compiler generating longer machine code

   answer: a — It makes it more difficult to verify programs
   explanation: Free jumps make the flow of control hard to follow, so correctness is harder to verify.

3. **Which of the following is/are syntactically correct?** *[nipu bhai mcq 45]*  
   (a) for ();  
   (b) for (;);  
   (c) for (,);  
   (d) for (;;);

   answer: d — for (;;);
   explanation: A for header needs exactly two semicolons; for(;;); is a valid (infinite) loop.

4. **In a for loop, if the condition is missing, then, which of the following is true** *[nipu bhai mcq 45]*  
   (a) It is assumed to be present and taken to be false by a goto state.  
   (b) It is assumed to be present and taken to be true and infinite loop can not be avoided by a continue statement.  
   (c) It results in a syntax error, infinite loop cannot be avoided by a return statement.  
   (d) Execution will be terminated abruptly; an infinite loop cannot be avoided by a break statement.

   answer: b — It is assumed to be present and taken to be true and infinite loop can not be avoided by a continue statement.
   explanation: A missing condition is treated as true, so the loop is infinite; continue only skips to the next iteration and cannot end it.

5. **Which of the following comments about for loop are correct?** *[nipu bhai mcq 46]*  
   1. Index value is retained outside the loop.
   2. Index value can be changed from within the loop.
   3. goto can be used to jump, out of loop.
   4. Body of the loop can be empty.

   (a) 1 and 2  
   (b) 2, 3 and 4  
   (c) All are correct  
   (d) None are correct

   answer: c — All are correct
   explanation: The index keeps its last value after the loop, can be changed inside it, goto can jump out, and the body may be empty.

6. **Which of the following comments about for loop are correct?** *[nipu bhai mcq 46]*  
   1. Using break is equivalent to using a goto that jumps to the statement immediately following the loop.
   2. Continue is used to by-pass the remainder of the current pass of the loop.
   3. If comma operator is used, then the value returned is the value of the right operand.
   4. It can always be replaced by a while loop.

   (a) 1 and 2  
   (b) 2, 3 and 4  
   (c) All are correct  
   (d) None are correct

   answer: c — All are correct
   explanation: The index keeps its last value after the loop, can be changed inside it, goto can jump out, and the body may be empty.

7. **Consider the following program fragment:** *[nipu bhai mcq 46]*  
   ```c
   if (a > b)
   if (b > c)
       S1;
   else S2;
   ```
   $S_2$ will be executed if

   (a) a <= b  
   (b) b > c  
   (c) b <= c and a <= b  
   (d) a > b and b <= c

   answer: d — a > b and b <= c
   explanation: The else belongs to the nearest if, so S2 runs when a > b is true and b > c is false.

8. **If switch feature is used, then** *[nipu bhai mcq 46]*  
   (a) Default case must be present  
   (b) Default case, if used, should be the last case  
   (c) Default case, if used, can be placed anywhere.  
   (d) None of the above.

   answer: c — Default case, if used, can be placed anywhere.
   explanation: default is optional and may be written anywhere among the cases.

9. **Choose the correct statement:** *[nipu bhai mcq 79]*  
   (a) Use of goto enhances the logical clarity of a code  
   (b) Use of goto makes the debugging task easier  
   (c) Use goto when you want to jump out of a nested loop  
   (d) Never use goto

   answer: c — Use goto when you want to jump out of a nested loop
   explanation: break leaves only one loop; goto is the accepted way to leave several nested loops at once.

10. **How many times will the loop iterate?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (i = 0; i != 11; i += 2)
   printf("i = %d\n", i);
   ```
   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: d — infinite
   explanation: i takes only even values and never equals 11, so the loop never ends.

11. **What will be the output of the following C code?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (i = 0; i < 6; i++) for (j = 0; j < i; j++) count++;  (count starts at 0)
   ```
   (a) 36  
   (b) 15  
   (c) 6  
   (d) 10

   answer: b — 15
   explanation: The inner loop runs 0 + 1 + 2 + 3 + 4 + 5 = 15 times.

12. **What will be the output of the following C code?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   x = 0; while (x < 50) x += 3; printf("%d", x);
   ```
   (a) 48  
   (b) 53  
   (c) 51  
   (d) 50

   answer: c — 51
   explanation: x goes 0, 3, 6, ... 48, 51. The loop stops when x = 51, which is the first multiple of 3 that is not less than 50.

13. **How many times will the loop iterate?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (i = 0; i != 15; i += 3) printf("i=%d\n", i);
   ```
   (a) 5  
   (b) 6  
   (c) Infinite  
   (d) 15

   answer: a — 5
   explanation: i takes the values 0, 3, 6, 9, 12; when i becomes 15 the condition i != 15 fails, so the body runs 5 times.

14. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (i = 1; i <= 10; ++i) {
     if (i == 3) continue;
     if (i == 7) break;
     printf("%d ", i);
   }
   ```
   (a) 1 2 4 5 6  
   (b) Nothing is printed  
   (c) 1 2 3 4 5 6  
   (d) Unexpected result

   answer: a — 1 2 4 5 6
   explanation: continue skips printing when i is 3, and break ends the loop when i is 7, so only 1, 2, 4, 5 and 6 are printed.

15. **What is the value of j when the loop terminates?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   i = 6720; j = 4;
   while ((i % j) == 0) {
     i = i / j;
     j = j + 1;
   }
   ```
   (a) 4  
   (b) 8  
   (c) 9  
   (d) 6720

   answer: c — 9
   explanation: 6720/4 = 1680 (j=5), 1680/5 = 336 (j=6), 336/6 = 56 (j=7), 56/7 = 8 (j=8), 8/8 = 1 (j=9). Then 1 % 9 is not 0, so the loop stops with j = 9.

16. **What does this loop output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (putchar('c'); putchar('a'); putchar('r'))
     putchar('t');
   ```
   (a) A syntax error  
   (b) cartrt  
   (c) catrat  
   (d) catratratrat... (forever)

   answer: d — catratratrat... (forever)
   explanation: The initialization prints 'c' once. The condition putchar('a') prints 'a' and returns 'a', which is non-zero and therefore always true. The body prints 't' and the increment prints 'r', so it loops forever.

17. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = 0;
   for (; i++; printf("%d", i));
   printf("%d", i);
   ```
   (a) 0  
   (b) 01  
   (c) 1  
   (d) 11

   answer: c — 1
   explanation: The condition i++ yields 0 (false) and sets i to 1. The loop exits immediately, so the printf in the increment part never runs, and the final printf prints 1.

18. **What is the result?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = 1, j = 2;
   switch (i) {
     case i: printf("GOOD"); break;
     case j: printf("BAD"); break;
   }
   ```
   (a) GOOD  
   (b) GOODBAD  
   (c) Compiler error  
   (d) Runtime error

   answer: c — Compiler error
   explanation: A case label must be an integer constant expression. Variables such as i and j are not allowed.

19. **Which of the following is a loop structure in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) for  
   (b) repeat  
   (c) loop  
   (d) iterate

   answer: a — for
   explanation: for is a valid loop in C

## Programming Concepts (45)

### Previous Year Questions (1)

1. **Which symbol is used to end a statement in C/C++?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) :  
    খ) ;  
    গ) .  
    ঘ) ,

    answer: খ — ;  
    explanation: C/C++ ভাষায় প্রতিটি স্টেটমেন্ট শেষ করতে সেমিকোলন (`;`) চিহ্ন ব্যবহৃত হয়।

### Programming & OOP Concepts (40)

#### Previous Year Questions (7)

1. **Which of the following is used to restrict access to certain details of an object in OOP? [ OOP-এ কোনটি object-এর কিছু বিস্তারিত তথ্য অ্যাক্সেস সীমিত করতে ব্যবহৃত হয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 218]]*  
   (a) Polymorphism  
   (b) Inheritance  
   (c) Abstraction  
   (d) Encapsulation

   answer: d — Encapsulation  
   explanation: Encapsulation bundles data with its methods and hides internal fields behind private access, so outside code cannot reach those details directly.

2. **Which for loop has range of similar indexes of ‘i’ used in for(i=0; i<n; i++)?[ for(i=0; i<n; i++) লুপের সমান ইনডেক্স রেঞ্জ নিচের কোন লুপটিতে ব্যবহৃত হয়েছে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) for (i=n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i=0; i=0; i--)  
   (d) for (i=n-1; i>=0; i--)

   answer: d — for (i=n-1; i>=0; i--)  
   explanation: The original loop covers indexes 0 to n-1; this one counts down from n-1 to 0, so it visits the same set of values.

3. **A collection of objects that use common structure and a common behavior is known as—[ একই কাঠামো এবং একই আচরণ ব্যবহার করে এমন অবজেক্টের সংগ্রহকে কী বলা হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

   answer: d — Class  
   explanation: A class is the blueprint that defines the common attributes and behaviour shared by all its objects.

4. **In a doubly linked list, the number of pointers affected in insertion operation will be— [ ডাবলি লিঙ্কড লিস্টে ইনসারশন অপারেশনে কতটি পয়েন্টার প্রভাবিত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 347]]*  
   (A) 5  
   (B) 0  
   (C) 1  
   (D) None of these

   answer: D — None of these  
   explanation: Inserting a node in the middle of a doubly linked list changes 4 pointers (the new node's prev and next, plus the neighbours' links), and 4 is not offered.

5. **Which of the following languages does not need any translation?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 24]*  
   (a) Machine language  
   (b) 4GL  
   (c) 3GL  
   (d) Assembly language

   answer: a — Machine language

6. **Who is known as the first computer programmer?** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 74]*  
   (a) Alan Turing  
   (b) Ada Lovelace  
   (c) Charles Baddage  
   (d) None of this

   answer: b — Ada Lovelace

7. **C কি ধরনের programming language?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 32], [BPSC Assistant Programmer 2019 nipu bhai mcq 73]*  
   (a) Low level language  
   (b) Mid-level language  
   (c) High level  
   (d) None

   answer: b — Mid-level language

#### Practice Questions (33)

1. **Who developed the C programming language?** *[nipu bhai mcq 24], [nipu bhai mcq clouditorg exam]*  
   (a) Bjarne Stroustrup  
   (b) James Gosling  
   (c) Dennis Ritchie  
   (d) Ray Boyce

   answer: c — Dennis Ritchie
   explanation: Dennis Ritchie developed C at Bell Labs in the early 1970s.

2. **Which is not true? The scope of a macro definition** *[nipu bhai mcq 34]*  
   (a) Cannot be beyond the file in which it is defined  
   (b) May be part of a file  
   (c) Is the entire program  
   (d) Excludes string of characters within double quotes

   answer: c — Is the entire program
   explanation: A macro is visible only from its #define to the end of that file (or an #undef), not in the whole program.

3. **For C preprocessor, which of the following is/are true?** *[nipu bhai mcq 43]*  
   1. Takes care of conditional compilation.
   2. Takes care of macros.
   3. Takes care of includes files.
   4. Acts before compilation.

   (a) 1 and 2  
   (b) 3 only  
   (c) 1, 2 and 3  
   (d) All of these

   answer: d — All of these
   explanation: The preprocessor runs before compilation and handles #include, #define macros and #if-style conditional compilation.

4. **Choose the correct statements:** *[nipu bhai mcq 43]*  
   (a) Constant expressions are evaluated at compile time  
   (b) String constants can be concatenated at compile time  
   (c) Size of array must be known at compile time  
   (d) All of the above

   answer: d — All of the above
   explanation: Constant expressions are folded at compile time, adjacent string literals are joined at compile time, and a normal array's size must be known when compiling.

5. **The correct matching for the following pairs is** *[nipu bhai mcq 44]*  
   | List-I | List-II |
   | :--- | :--- |
   | A. Activation record | 1. Linking loader |
   | B. Location counter | 2. Garbage collection |
   | C. Reference counts | 3. Subroutine call |
   | D. Address relocation | 4. Assembler |

   Codes:

   (a) A-3, B-4, C-1,D-2  
   (b) A-4, B-3, C-1, D-2  
   (c) A-4, B-3, C-2, D-1  
   (d) A-3, B-4, C-2, D-1

   answer: d — A-3, B-4, C-2, D-1
   explanation: Activation records are made on a subroutine call, the location counter belongs to the assembler, reference counts are used in garbage collection, and relocation is done by the linking loader.

6. **It is not advisable to use macros instead of functions because** *[nipu bhai mcq 62]*  
   (a) No type checking will be done and it increases the code size.  
   (b) Recursion is not possible.  
   (c) Pointers cannot be used with macro identifiers.  
   (d) All of the above

   answer: d — All of the above
   explanation: Macros are plain text substitution: no type checking, code grows at each use, and they cannot call themselves recursively.

7. **Use of macro instead of function is recommended** *[nipu bhai mcq 62]*  
   (a) When one wants to reduce the execution time.  
   (b) When there is a loop with a function call inside.  
   (c) When a function is called in many places in a program.  
   (d) In (a) and (b) above

   answer: d — In (a) and (b) above
   explanation: A macro avoids the call overhead, which saves time when the code is small and called often, for example inside a loop.

8. **A file is preferable to an array of structures because** *[nipu bhai mcq 66]*  
   (a) File lives even after the program that created it terminates  
   (b) Memory space will not be wasted.  
   (c) There are many system tools to manipulate files.  
   (d) All of the above

   answer: d — All of the above
   explanation: A file stays after the program ends, does not occupy main memory, and many system tools can work with it.

9. **In the C language** *[nipu bhai mcq 67]*  
   (a) At most one activation record exists between the current activation record and the activation record for the main.  
   (b) The number of activation records between the current activation record and the activation record for the main depends on the actual function calling sequence.  
   (c) The visibility of global variables depends on the actual function calling sequence.  
   (d) Recursion requires the activation record for the recursive function to be saved on a different stack before the recursive function can be called.

   answer: b — The number of activation records between the current activation record and the activation record for the main depends on the actual function calling sequence.
   explanation: How many activation records lie between main and the current function depends on the chain of calls made at run time.

10. **The goal of structured programming is to** *[nipu bhai mcq 68]*  
   (a) Have well indented programs  
   (b) Be able to infer the flow of control from the compiled code  
   (c) Be able to infer the flow of control from the program text  
   (d) Avoid the use of GOTO statements

   answer: c — Be able to infer the flow of control from the program text
   explanation: Structured programming aims for code whose flow of control can be understood by reading the program text.

11. **If a file is opened in w+ mode then which is not possible?** *[nipu bhai mcq 68]*  
   (a) Appending is possible  
   (b) Reading is possible  
   (c) Writing is possible  
   (d) After write operation reading is possible without closing and re-opening.

   answer: a — Appending is possible
   explanation: w+ truncates the file to zero length when it opens, so the old contents cannot be appended to; reading and writing are both allowed.

12. **If a file is opened in r+ mode then** *[nipu bhai mcq 68]*  
   1. Reading is possible.
   2. Writing is possible.
   3. It will be created if it does not exist.

   (a) 1 is true  
   (b) 1 and 3 are true  
   (c) 1 and 2 are true  
   (d) 1, 2 and 3 are true

   answer: c — 1 and 2 are true
   explanation: r+ opens an existing file for reading and writing; it fails if the file does not exist.

13. **The contents of a file will be lost if it is opened in** *[nipu bhai mcq 68]*  
   (a) a mode  
   (b) w mode and w+ mode  
   (c) r+ mode  
   (d) a+ mode

   answer: b — w mode and w+ mode
   explanation: w and w+ truncate an existing file to zero length, so its old contents are lost; a and a+ keep them and add at the end.

14. **Which is false about ftell?** *[nipu bhai mcq 69]*  
   (a) Is a function  
   (b) Gives the current file position indicator  
   (c) Can be used to find the size of a file  
   (d) Is meant for checking whether a given file exists or not

   answer: d — Is meant for checking whether a given file exists or not
   explanation: ftell returns the current position in a file (and with fseek to the end can give the file size); it does not check whether a file exists.

15. **Which of the following is true about fseek function** *[nipu bhai mcq 69]*  
   (a) It needs 2 arguments  
   (b) It makes the rewind function unnecessary  
   (c) It is meant for checking whether a given file exists or not  
   (d) It needs 1 argument

   answer: b — It makes the rewind function unnecessary
   explanation: fseek(fp, 0, SEEK_SET) does the same job as rewind(fp), so rewind is not strictly needed. fseek takes 3 arguments.

16. **Consider the following statements:** *[nipu bhai mcq 69]*  
   ```c
   #define hypotenuse (a, b) sqrt (a*a + b*b);
   ```
   The macro-call hypotenuse (a + 2, b + 3);

   (a) Finds the hypotenuse of a triangle with sides a + 2 and b+3  
   (b) Finds the square root of $(a + 2)^2 + (b + 3)^2$  
   (c) is invalid  
   (d) Finds the square root of 3\*a + 4\*b + 5

   answer: d — Finds the square root of 3\*a + 4\*b + 5
   explanation: Without brackets the macro expands to sqrt(a + 2*a + 2 + b + 3*b + 3) = sqrt(3a + 4b + 5).

17. **For the previous question, which of the following macro-calls, will find the hypotenuse of a right angled triangle with sides a + 1 and b + 1?** *[nipu bhai mcq 69]*  
   (a) Hypotenuse (a + 1, b + 1)  
   (b) Hypotenuse (++a, ++b)  
   (c) Hypotenuse (a++, b++)  
   (d) None of the above

   answer: d — None of the above
   explanation: The macro does not bracket its arguments, so a + 1 breaks the expression, and ++a or a++ would change the variables twice.

18. **Faster access to non-local variables is achieved using an array of pointers to activation records called a** *[nipu bhai mcq 70]*  
   (a) Stack  
   (b) Display  
   (c) Heap  
   (d) Activation tree

   answer: b — Display
   explanation: A display is an array of pointers to the activation records of enclosing scopes, giving direct access to non-local variables.

19. **Match the programming paradigms and languages given in the following table:** *[nipu bhai mcq 76]*  
   | List-I (Paradigms) | List-II (Languages) |
   | :--- | :--- |
   | I. Imperative | A. Prolog |
   | II. Object oriented | B. Lisp |
   | III. Functional | C. C. Fortran 77, Pascal |
   | IV. Logic | D. C++, Smalltalk, Java |

   Codes:

   (a) I-C, II-D, III-B, IV-A  
   (b) I-A, II-D, III-C, IV-B  
   (c) I-D, II-C, III-B, IV-A  
   (d) I-C, II-D, III-A, IV-B

   answer: a — I-C, II-D, III-B, IV-A
   explanation: Fortran 77 and Pascal are imperative, C++/Smalltalk/Java are object-oriented, Lisp is functional and Prolog is a logic language.

20. **Which of the following comments are not true?** *[nipu bhai mcq 78]*  
   1. C provides no input-output features
   2. C provides no file access features
   3. C borrowed most of its ideas from BCPL
   4. C provides no features to manipulate composite objects

   (a) 1 only  
   (b) 1, 2 and 3  
   (c) 1, 2, 3 and 4  
   (d) None of these

   answer: d — None of these
   explanation: All four are true of the C language itself: I/O and file access come from the standard library, C grew from BCPL (via B), and it has no built-in operators for whole composite objects.

21. **Any C program** *[nipu bhai mcq 78]*  
   (a) Must contain at least one function  
   (b) Need not contain any function  
   (c) Needs input data  
   (d) None of the above

   answer: a — Must contain at least one function
   explanation: Every C program needs at least the main() function, where execution starts.

22. **Preprocessing is typically done** *[nipu bhai mcq 79]*  
   (a) Either before or at the beginning of the compilation process  
   (b) After compilation but before execution  
   (c) After loading  
   (d) None of the above

   answer: a — Either before or at the beginning of the compilation process
   explanation: The preprocessor runs before (or as the first phase of) compilation, handling # directives.

23. **Which of the following comments about the preprocessor directive # are correct?** *[nipu bhai mcq 79]*  
   (a) It converts the formal argument in the macro definition into a string.  
   (b) It strips out redundant blanks.  
   (c) It concatenates adjacent strings, if any.  
   (d) All of the above

   answer: a — It converts the formal argument in the macro definition into a string.
   explanation: The # operator turns a macro argument into a string literal (it also squeezes the spaces in it); joining adjacent strings is done later by the compiler.

24. **In a program constant is defined** *[nipu bhai mcq 79]*  
   (a) Before main  
   (b) After main  
   (c) Anywhere, but starting on a new line  
   (d) None of the above

   answer: c — Anywhere, but starting on a new line
   explanation: A #define constant can appear anywhere in the file, but a preprocessor directive must start on its own line.

25. **Which of the following about conditional compilation is not true?** *[nipu bhai mcq 79]*  
   1. It is taken care of by the compiler.
   2. It is setting the complier option conditionally.
   3. It is compiling a program based on a condition.
   4. It is taken care of by the pre-processor.

   (a) 2 only  
   (b) 3 and 4 only  
   (c) 1 and 2  
   (d) All of these

   answer: c — 1 and 2
   explanation: Conditional compilation (#if, #ifdef) is handled by the preprocessor and compiles code based on a condition; it is not done by the compiler and is not about compiler options.

26. **A common property of logic programming languages and functional languages is** *[nipu bhai mcq 86]*  
   (a) Both are procedural language  
   (b) Both are based on $\lambda$-calculus  
   (c) Both are declarative  
   (d) All of the above

   answer: c — Both are declarative
   explanation: Logic and functional languages both describe what to compute rather than step-by-step how, so both are declarative.

27. **Early binding refers to a binding performed at compile time and late binding refers to a binding performed at execution time. Consider the following statements** *[nipu bhai mcq 86]*  
   (i) Static scope facilitates w1 bindings.
   (ii) Dynamic scope requires w2 bindings.
   (iii) Early bindings w3 execution efficiency.
   (iv) Late bindings w4 execution efficiency.
   The right choices of w1, w2, w3 and w4 (in that order) are

   (a) Early, late, decrease, increase  
   (b) Late, early, increase, decrease  
   (c) Late, early decrease, increase  
   (d) Early, late, increase, decrease

   answer: d — Early, late, increase, decrease
   explanation: Static scope lets names be bound at compile time (early), dynamic scope needs run-time (late) binding; early binding makes execution faster and late binding slower.

28. **What is meant by ‘a’ in the following C operation?** *[nipu bhai mcq 87]*  
   ```c
   fp = fopen("Random.txt", "a");
   ```

   (a) Attach  
   (b) Append  
   (c) Apprehend  
   (d) Add

   answer: b — Append
   explanation: Mode "a" opens the file for appending: new data is written at the end.

29. **The (C) preprocessors are specified with _______ symbol.** *[nipu bhai mcq 87]*  
   (a) #  
   (b) $  
   (c) " "  
   (d) &

   answer: a — #
   explanation: Preprocessor directives begin with # (for example #include and #define).

30. **C is which kind of programming language?** *[nipu bhai mcq clouditorg exam]*  
   (a) Low level language  
   (b) Mid-level language  
   (c) High level  
   (d) None

   answer: b — Mid-level language
   explanation: C combines low-level features (pointers, memory access) with high-level features (functions, structures), so it is called a mid-level language.

31. **Which symbol is used to end a statement in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) :  
   (b) ;  
   (c) .  
   (d) ,

   answer: b — ;
   explanation: Semicolon (;) is used to terminate statements in C

32. **Which of the following is a correct comment in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) // comment  
   (b) # comment  
   (c) \<!-- comment -->  
   (d) \*\* comment \*\*

   answer: a — // comment
   explanation: // is used for single-line comments in C

33. **Which of the following is a high-level computer programming language?** *[nipu bhai mcq clouditorg exam]*  
   (a) Machine language  
   (b) Assembly language  
   (c) Japan language  
   (d) none of the above

   answer: d — none of the above
   explanation: Machine and assembly language are low-level; 'Japan language' is not a programming language, so none of the options is a high-level language.

### Off-topic / Misplaced Questions (4)

#### Previous Year Questions (4)

1. **(a) Write a JavaScript function to validate an email.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 236]]*

   answer: Use a regular expression test inside a function, e.g. function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); }  
   explanation: The pattern requires a non-empty local part, one @, a domain, and a dot followed by a top-level domain of at least two characters; it returns true or false.

2. **Martin Cooper is known for his invention of— [ Martin Cooper কোন উদ্ভাবনের জন্য পরিচিত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 499]]*  
   (a) Digital Camera  
   (b) X-ray  
   (c) Mobile Phone  
   (d) Telephone

   answer: c — Mobile Phone  
   explanation: Martin Cooper of Motorola made the first handheld mobile phone call in 1973.

3. **What is the main goal of reinforcement learning?[ রিইনফোর্সমেন্ট লার্নিং (Reinforcement learning) এর প্রধান লক্ষ্য কী? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*  
   (a) To classify data into categories  
   (b) To optimize a system for maximum efficiency  
   (c) To make prediction based on historical data  
   (d) To learn optimal actions through trial and error

   answer: d — To learn optimal actions through trial and error  
   explanation: A reinforcement learning agent explores an environment and uses reward and penalty signals to discover the actions that maximise long-term reward.

4. **What is the class and subnet mask if the subnet mask is 255.224.0.0? [ সাবনেট মাস্ক 255.224.0.0 হলে এর ক্লাস এবং মাস্ক বিট কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 348]]*  
   (A) Class A, 8  
   (B) Class A, 3  
   (C) Class B, 3  
   (D) Class B, 32

   answer: B — Class A, 3  
   explanation: The first octet 255 makes it Class A whose default mask is /8, and 224 = 11100000 adds 3 subnet bits, giving 255.224.0.0 = /11.

## Pointers & Memory Allocation (35)

### Previous Year Questions (6)

1. **Address stored in the pointer variable is of type ______** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) Integer  
   b) Float  
   c) Character  
   d) Double

   answer: a — Integer  
   explanation: A memory address is a whole number, so whatever the pointer points to, the address it stores is an unsigned integer value.

2. **Address stored in the pointer variable is of type-----** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73]*  
   (a) Integer  
   (b) Float  
   (c) Character  
   (d) Double

   answer: a — Integer

3. **Address variable রাখা যায় কোনটিতে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Break  
   B) Int  
   C) Pointer  
   D) Float

   answer: C — Pointer  
   explanation: A pointer is the variable type designed to hold the memory address of another variable.

4. **C-programming এ address রাখার জন্য কোনটি সাধারণত ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 58], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 73]*  
   A) break  
   B) pointer  
   C) char  
   D) float

   answer: B — pointer  
   explanation: In C an address is stored in a pointer variable, declared with * such as int *p.

5. **What is the following declaration for? int (*a)[10];** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Pointer to an array of 10 integers  
   (b) Array of 10 function Pointers returning integer  
   (c) A pointer of to function returning an array to 10 integers  
   (d) Array of 10 integers pointers

   answer: a — Pointer to an array of 10 integers  
   explanation: The parentheses bind * to a first, so a is a pointer, and it points to an array of 10 ints; without them int *a[10] would be an array of 10 pointers.

6. **Which header file should be included to use functions like malloc() and calloc()?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. memory.h  
   b. stdlib.h  
   c. string.h  
   d. dos.h

   answer: b — stdlib.h  
   explanation: malloc, calloc, realloc and free are all declared in stdlib.h.

### Practice Questions (29)

1. **Which of the following is false?** *[nipu bhai mcq 34]*  
   (a) Address is the numeric value associated with a memory location.  
   (b) Two variables can have the same address.  
   (c) Address is bound to a variable by the compiler.  
   (d) Value of a variable can be an address.

   answer: c — Address is bound to a variable by the compiler.
   explanation: Book's key: addresses are given at load/run time (by the loader or on the stack), not fixed by the compiler; the other statements are true (e.g. union members share one address).

2. **If p is pointer to an integer and t is a pointer to a character then size of (p) will be** *[nipu bhai mcq 58]*  
   (a) Same as that of sizeof (t)  
   (b) Greater than that of size of (t)  
   (c) Less than that of sizeof (t)  
   (d) None of the above.

   answer: a — Same as that of sizeof (t)
   explanation: All data pointers on the same machine usually have the same size (an address), whatever they point to.

3. **Which of the following comments about arrays and pointers is/are true?** *[nipu bhai mcq 58]*  
   1. Both are exactly the same.
   2. Array is a constant pointer.
   3. Pointer is a one-dimensional array.
   4. Pointer is a dynamic array.

   (a) 1, 3 and 4  
   (b) 1, 2, and 3  
   (c) 2, 3 and 4  
   (d) 1, 2, 3 and 4

   answer: c — 2, 3 and 4
   explanation: Arrays and pointers are not exactly the same (sizeof and assignment differ), but an array name acts like a constant pointer, and a pointer can be used as a 1-D or dynamic array.

4. **While sorting a set of names, representing the names as an array of pointers is preferable to representing the name as a two dimensional. array of characters, because** *[nipu bhai mcq 58]*  
   (a) Storage needed will be proportional to the size of the data  
   (b) Execution will be faster  
   (c) Swapping process becomes easier and faster  
   (d) All of the above

   answer: d — All of the above
   explanation: Pointers let each name use only the space it needs, and sorting swaps pointers instead of copying whole strings, which is faster.

5. **Consider the two declarations:** *[nipu bhai mcq 59]*  
   ```c
   void* voidptr;
   char* charPtr;
   ```
   Which of the following assignments are syntactically correct?

   (a) voidPtr = charPtr  
   (b) charPtr = voidPtr  
   (c) \*voidPtr = \*charPtr  
   (d) \*charPtr = voidPtr

   answer: a, b — voidPtr = charPtr; charPtr = voidPtr
   explanation: In C, a void* can be assigned to and from any object pointer, so both voidPtr = charPtr and charPtr = voidPtr are legal; a void* cannot be dereferenced.

6. **The declaration int (\*p) [5]; means** *[nipu bhai mcq 59]*  
   (a) p is a one dimensional array of size 5, of pointers to integers  
   (b) p is a pointer to a 5 element integer array  
   (c) the same as int \*p[5]:  
   (d) None of the above

   answer: b — p is a pointer to a 5 element integer array
   explanation: The brackets make p a pointer first: p is a pointer to an array of 5 ints. int *p[5] would be an array of 5 pointers.

7. **The possible output of printf("%d %d", ptr, ptr + 1); is** *[nipu bhai mcq 59]*  
   (a) 262 262  
   (b) 262 266  
   (c) 262 263  
   (d) 262 265

   answer: b — 262 266
   explanation: Adding 1 to an int pointer moves it by sizeof(int); with 4-byte ints, 262 becomes 266.

8. **For the previous problem the function calls change (x); and change (ptr);** *[nipu bhai mcq 60]*  
   (a) Serves the same purpose  
   (b) The second call is illegal  
   (c) Both the calls are illegal  
   (d) None of the above

   answer: b — The second call is illegal
   explanation: In the earlier question, change() expects an array/char pointer type that ptr does not match, so the second call is the illegal one (book's key).

9. **Consider the declaration:** *[nipu bhai mcq 60]*  
   ```c
   char first (int (*) (char, float));
   int second (char, float);
   ```
   Which of the following function invocations is valid?

   (a) First (\*second);  
   (b) First (& second);  
   (c) First (second);  
   (d) None of these

   answer: c — First (second);
   explanation: Both x and y hold the characters "SUCCESS", so puts prints the same text for both.

10. **A function q that accepts a pointer to a character as argument and returns a pointer to an array c integer can be declared as** *[nipu bhai mcq 61]*  
   (a) int(\*q(char\*))[ ]  
   (b) int \*q(char \*)[ ]  
   (c) int(\*q) (char \*)[ ]  
   (d) None of these

   answer: a — int(\*q(char\*))[ ]
   explanation: q(char *) is a function, *q(...) means it returns a pointer, and (*q(...))[] means a pointer to an array of int.

11. **Consider the declaration:** *[nipu bhai mcq 61]*  
   ```c
   int a = 5, b= &a;
   ```
   The statement
   ```c
   printf("%d", a*b);
   ```
   prints

   (a) 25  
   (b) Garbage  
   (c) 5 \* address of b  
   (d) An error message

   answer: d — An error message
   explanation: b is a pointer (int *b = &a), and multiplying an int by a pointer is not allowed, so the compiler gives an error.

12. **In the previous question, printf("%d", a\*\*b); prints** *[nipu bhai mcq 61]*  
   (a) 25  
   (b) Garbage  
   (c) 0  
   (d) An error

   answer: a — 25
   explanation: a**b is parsed as a * (*b) = 5 × 5 = 25.

13. **a -> b is syntactically correct if** *[nipu bhai mcq 64]*  
   (a) a and b are structures  
   (b) a is a structure and b is a pointer to a structure  
   (c) a is a pointer to a structure and b is a structure  
   (d) a is a pointer to a structure in which b is a field

   answer: d — a is a pointer to a structure in which b is a field
   explanation: The -> operator needs a pointer to a structure on the left and a member name on the right.

14. **The following C declarations** *[nipu bhai mcq 67]*  
   ```c
   struct node {
       int i;
       float j;
   };
   struct node *s[10]; define s to be
   ```

   (a) An array, each element of which is a pointer to a structure of type node.  
   (b) A structure of 2 fields, each field being a pointer to an array of 10 elements.  
   (c) A structure of 3 fields: an integer, a float, and an array of 10 elements.  
   (d) An array, each element of which is a structure of type node.

   answer: a — An array, each element of which is a pointer to a structure of type node.
   explanation: struct node *s[10] declares an array of 10 elements, each a pointer to struct node.

15. **The most appropriate matching for the following pairs:** *[nipu bhai mcq 67]*  
   | List-I | List-II |
   | :--- | :--- |
   | X. m = malloc(5); m = NULL; | 1. Using dangling pointers |
   | Y. free(n); n->value = 5; | 2. Using uninitialized pointers |
   | Z. char \*p, "p='a'; | 3. Lost memory |

   Codes:

   (a) X - 1 Y - 3 Z - 2  
   (b) X - 2 Y - 1 Z - 3  
   (c) X - 3 Y - 2 Z - 1  
   (d) X - 3 Y - 1 Z - 2

   answer: d — X - 3 Y - 1 Z - 2
   explanation: Losing the only pointer to malloc'd memory leaks it (lost memory), using n after free is a dangling pointer, and *p = 'a' with p unset uses an uninitialised pointer.

16. **Heap allocation is required for languages** *[nipu bhai mcq 69]*  
   (a) That support recursion  
   (b) That support dynamic data structures  
   (c) That use dynamic scope rules  
   (d) None of the above

   answer: b — That support dynamic data structures
   explanation: Dynamic data structures (like linked lists) need memory allocated and freed at any time, which requires a heap.

17. **Consider the following program in C language:** *[nipu bhai mcq 77]*  
   ```c
   #include <stdio.h>
   main( )
   {
       int i;
       int *pi = &i;
       scanf("%d", pi);
       printf("%d\n", i + 5);
   }
   ```
   Which one of the following statements is TRUE?

   (a) Compilation fails  
   (b) Execution results in a run-time error.  
   (c) On execution, the value printed is 5 more than the address of variable i  
   (d) On execution, the value printed is 5 more than the integer value entered.

   answer: d — On execution, the value printed is 5 more than the integer value entered.
   explanation: pi points to i, so scanf stores the number into i, and i + 5 is printed.

18. **The statements** *[nipu bhai mcq 80]*  
   ```c
   int **a;
   ```

   (a) is illegal  
   (b) is legal but meaningless  
   (c) is syntactically and semantically correct  
   (d) None of the above

   answer: c — is syntactically and semantically correct
   explanation: int **a declares a pointer to a pointer to int, which is a normal and useful declaration.

19. **Consider the following declaration** *[nipu bhai mcq 80]*  
   ```c
   int a,b = & a,**c = &b,
   ```
   The following program fragment
   ```c
   a = 4;
   **c = 5;
   ```

   (a) Does not change the value of a  
   (b) Assigns address of c to a  
   (c) Assigns the value of b to at  
   (d) Assigns 5 to a

   answer: d — Assigns 5 to a
   explanation: c points to b and b points to a, so **c refers to a; **c = 5 sets a to 5.

20. **Pointers are of** *[nipu bhai mcq 80]*  
   (a) Integer data type  
   (b) Character data type  
   (c) Unsigned integer data type  
   (d) None of these

   answer: d — None of these
   explanation: A pointer is its own derived type that stores an address; it is not an integer or character type.

21. **A pointer variable cannot be** *[nipu bhai mcq 80]*  
   (a) Passed to a function as argument  
   (b) Changed within a function  
   (c) Returned by a function  
   (d) Assigned an integer value

   answer: d — Assigned an integer value
   explanation: A pointer can be passed, changed and returned, but assigning a plain integer to it is not allowed (except the constant 0 / NULL).

22. **What does the following C-statement declare?** *[nipu bhai mcq 86]*  
   ```c
   int (*f) (int *);
   ```

   (a) A function that takes an integer pointer as argument and returns an integer  
   (b) A function that takes an integer pointer as argument and returns an integer pointer  
   (c) A pointer to a function that takes an integer pointer as argument and returns an integer  
   (d) A function that takes an integer pointer as argument returns a function pointer

   answer: c — A pointer to a function that takes an integer pointer as argument and returns an integer
   explanation: The brackets make f a pointer first; it points to a function taking int * and returning int.

23. **How many number of pointer (\*) does C have against a pointer variable declaration?** *[nipu bhai mcq 87]*  
   (a) 7  
   (b) 127  
   (c) 255  
   (d) No limits

   answer: d — No limits
   explanation: The C standard sets no fixed maximum for pointer levels (it only requires compilers to support at least 12), so there is no fixed limit.

24. **A pointer variable stores** *[nipu bhai mcq clouditorg exam]*  
   (a) a constant only  
   (b) the size of memory  
   (c) the file name  
   (d) the address of another variable

   answer: d — the address of another variable
   explanation: A pointer holds a memory address.

25. **What is the output of the following C code?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int arr[5] = {5, 10, 15, 20, 25}; int *p = (arr + 3); printf("%d", p[-1]);
   ```
   (a) 15  
   (b) 10  
   (c) Undefined behaviour  
   (d) 20

   answer: a — 15
   explanation: p points to arr[3]; p[-1] = \*(p-1) = arr[2] = 15.

26. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   const int x = 5;
   const int *p = &x;
   printf("%d", ++(*p));
   ```
   (a) 5  
   (b) 6  
   (c) Compiler error  
   (d) Unexpected result

   answer: c — Compiler error
   explanation: p points to a const int, so ++(\*p) tries to modify a read-only value. The compiler rejects it.

27. **What is true after free(P) is called?** *[nipu bhai mcq clouditorg exam]*  
   (a) The pointer variable P is deleted and can no longer be used  
   (b) The address P holds is unchanged, but the data at that address is now undefined  
   (c) P is automatically set to NULL  
   (d) None of the above

   answer: b — The address P holds is unchanged, but the data at that address is now undefined
   explanation: free returns the memory block to the allocator but does not change P. P still holds the old address (a dangling pointer), and the data there must not be used. Setting P = NULL afterwards is the programmer's job.

28. **Given int \*A[10], B[10][10]; which of these can be used on the left-hand side of an assignment without a compile-time error?** *[nipu bhai mcq clouditorg exam]*  
   ```text
   1. A[2]
   2. A[2][3]
   3. B[1]
   4. B[2][3]
   ```
   (a) 1, 2 and 4  
   (b) 2, 3 and 4  
   (c) 2 and 4  
   (d) Only 4

   answer: a — 1, 2 and 4
   explanation: A[2] is a pointer, A[2][3] is an int reached through that pointer, and B[2][3] is an int; all three are assignable. B[1] is an array (int[10]), and arrays cannot be assigned to.

29. **Which operator is used for member selection via pointer?** *[nipu bhai mcq clouditorg exam]*  
   (a) .  
   (b) &  
   (c) \*  
   (d) ->

   answer: d — ->
   explanation: Arrow operator -> dereferences pointer and accesses member.

## Storage Classes & Scope (15)

### Previous Year Questions (3)

1. **Which of the following is not a storage class specifier in C?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) auto  
   (B) register  
   (C) static  
   (D) extern  
   (E) volatile

   answer: E — volatile  
   explanation: The storage classes are auto, register, static and extern; volatile is a type qualifier that tells the compiler the value may change unexpectedly.

2. **In C, static storage class cannot be used with:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Global variable  
   (B) Function parameter  
   (C) Function name  
   (D) Local variable

   answer: B — Function parameter  
   explanation: A parameter's lifetime is tied to the call, so it may only be auto or register; static is allowed on globals, locals and function names.

3. **Which of the following storage classes have global visibility in C/C++?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Auto  
   (B) Extern  
   (C) Static  
   (D) Register

   answer: B — Extern  
   explanation: extern declares a name defined in another file, giving it external linkage and program-wide visibility; static restricts a global to its own file.

### Practice Questions (12)

1. **The value of an automatic variable that is declared but not initialized will be** *[nipu bhai mcq 43]*  
   (a) 0  
   (b) -1  
   (c) Unpredictable  
   (d) None of these

   answer: c — Unpredictable
   explanation: Automatic (local) variables are not initialised, so they hold whatever value was already in that memory.

2. **If storage class is missing in the array definition, by default it will be taken to be** *[nipu bhai mcq 47]*  
   (a) Automatic  
   (b) External  
   (c) Static  
   (d) Either automatic or external depending on the place of occurrence

   answer: d — Either automatic or external depending on the place of occurrence
   explanation: An array defined inside a function is automatic, and one defined outside all functions is external.

3. **Choose the false statements:** *[nipu bhai mcq 63]*  
   (a) During external variable definition, storage is set aside by the compiler.  
   (b) During external variable declaration, no storage is set aside by the compiler.  
   (c) The use of external variables may make debugging difficult.  
   (d) None of the above

   answer: d — None of the above
   explanation: All three statements are true: a definition reserves storage, a declaration does not, and many external variables make debugging harder.

4. **If a global variable is of storage class static then** *[nipu bhai mcq 66]*  
   (a) The static declaration is unnecessary if the entire source code is in a single file  
   (b) The variable is recognized only in the file in which it is defined  
   (c) It results in a syntax error  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)
   explanation: A static global is visible only in its own file; if the whole program is in one file the static adds nothing.

5. **Which of the following statements are correct?** *[nipu bhai mcq 67]*  
   (a) It is possible for a function to access variable that is local to another function.  
   (b) Two local variables may have the same name and scope of a local variable may be a single statement.  
   (c) The scope of a local variable should be a function.  
   (d) None of the above

   answer: b — Two local variables may have the same name and scope of a local variable may be a single statement.
   explanation: Local variables in different blocks can share a name, and a variable declared in a block (even a one-statement block) is visible only there.

6. **The storage class static can be used to** *[nipu bhai mcq 70]*  
   (a) Restrict the scope of an external identifier  
   (b) Preserve the exit value of variables  
   (c) Provide privacy to a set of functions  
   (d) All of the above

   answer: d — All of the above
   explanation: static limits an external name to its file, keeps a local variable's value between calls, and can keep functions private to a file.

7. **To use extern variable ______** *[nipu bhai mcq 320]*  
   (a) The source file must not be included in the new file code  
   (b) The source file itself must be used for a new program  
   (c) The source file must be included in the new file  
   (d) The source file doesn't matter for extern variables

   answer: c — The source file must be included in the new file  
   explanation: The source file must be included in the file which needs to use the extern variable. This is done to ensure that the variables that are already declared can be used again. Only the declarations are used from one file to another.

8. **What does a header file contain for an extern variable?** *[nipu bhai mcq 320]*  
   (a) Only declaration of variables  
   (b) Only definition of variables  
   (c) Both declaration and definition of variables  
   (d) Neither declaration nor definition

   answer: a — Only declaration of variables  
   explanation: The header file only contains the declaration of variables that are extern. It doesn't contain any static variable definitions.

9. **Which of the following results in the allocation of memory for the extern variables?** *[nipu bhai mcq 320]*  
   (a) Declaration  
   (b) Definition  
   (c) Including file  
   (d) Memory is not allocated for extern variables

   answer: b — Definition  
   explanation: The memory for the extern variables are allocated due to their definition. When the variables are declared, it only indicates the compiler that the variable is going to be used somewhere. But definition makes the compiler to allocate the memory for the variables.

10. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int main() {
     static int var = 4;
     printf("%d", var--);
     if (var)
       main();
   }
   ```
   (a) 4444... forever  
   (b) 4321  
   (c) Compiler error  
   (d) Linker error

   answer: b — 4321
   explanation: A static variable is initialized only once and keeps its value across calls. Each recursive call of main prints var and then decrements it: 4, 3, 2, 1. Recursion stops when var becomes 0.

11. **What is the result? (i is not defined anywhere in the program)** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int main() {
     extern int i;
     i = 10;
     printf("%d", i);
   }
   ```
   (a) 10  
   (b) 0  
   (c) Compiler error  
   (d) Linker error

   answer: d — Linker error
   explanation: extern only declares i, so the code compiles. At link time no definition of i exists, so the linker reports an undefined reference.

12. **What does the 'extern' keyword mean?** *[nipu bhai mcq clouditorg exam]*  
   (a) Variable is external storage class  
   (b) Variable defined elsewhere  
   (c) Variable is global  
   (d) All of the above

   answer: d — All of the above
   explanation: extern tells compiler variable is defined in another file, implies global scope and external linkage.

## Recursion (9)

### Previous Year Questions (4)

1. **When a function is called more than one time that is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** This is known as function reusability or recursion or Idempotence

   answer: Recursion — a function that calls itself repeatedly (the source also notes function reusability)  
   explanation: When a function invokes itself directly or indirectly the technique is called recursion, and each call needs a base case to stop it.

2. **How many function calls will be performed to execute the following recursive function?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*
   ```c
   void function(int N) {
   if (N==0)
   return;
   function(N+1);
   }
   ```
   a) N  
   b) 2*N  
   c) Infinite  
   d) The answer can vary depending on the initial value of N

   answer: d — The answer can vary depending on the initial value of N  
   explanation: N=0 makes exactly one call, a negative N counts up to 0 and stops, but any positive N grows forever and overflows the stack.

3. **Consider the following recursive function fun (x,y) . What is the value of fun (4,3) ?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*
   ```c
   int fun (int x, int y) {
   if(x==0)
   return y;
   return fun (x-1, x+y)
   }
   ```
   A) 9  
   B) 10  
   C) 12  
   D) 13

   answer: D — 13  
   explanation: The chain is fun(4,3) → fun(3,7) → fun(2,10) → fun(1,12) → fun(0,13), and the base case returns y = 13.

4. **An algorithm that calls itself directly or indirectly is known as?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Sub Algorithm  
   B) Recursion  
   C) Polish Notation  
   D) Traversal algorithm

   answer: B — Recursion  
   explanation: Recursion is an algorithm calling itself, directly or through another function, on a smaller version of the problem.

### Practice Questions (5)

1. **FORTRAN implementation do not permit recursion because** *[nipu bhai mcq 44]*  
   (a) They use static allocation for variables.  
   (b) They use dynamic allocation for variables.  
   (c) Stacks are not available on all machines  
   (d) It is not possible to implement recursion on all machines.

   answer: a — They use static allocation for variables.
   explanation: Old FORTRAN allocated all variables statically, with no stack frame per call, so a recursive call would overwrite the previous call's values.

2. **Consider the following C function definition:** *[nipu bhai mcq 44]*  
   ```c
   int Trial (int a, int b, int c)
   {
       if ((a > = b) && (c< b) return b;
       else if (a > b) return Trial (a, c, b);
       else return Trial (b, a, c);
   }
   ```
   The function Trial:

   (a) Finds the maximum of a, b and c  
   (b) Finds the minimum of a, b and c  
   (c) Finds the middle number of a, b and c  
   (d) None of the above

   answer: d — None of the above
   explanation: The code has a syntax error (`> =` and a missing parenthesis), and even read as intended, for inputs like a = b it does not reliably give the max, min or middle value, so the answer is None of the above.

3. **The following program:** *[nipu bhai mcq 70]*  
   ```c
   main()
       {printf("tim");
       main(); }
   ```

   (a) is illegal  
   (b) Keeps on printing tim  
   (c) Prints tim once  
   (d) None of these

   answer: b — Keeps on printing tim
   explanation: main() calls itself with no stop condition, so it prints tim again and again (until the stack overflows).

4. **Every recursive function must have a** *[nipu bhai mcq clouditorg exam]*  
   (a) global array  
   (b) base case  
   (c) pointer variable  
   (d) loop only

   answer: b — base case
   explanation: The base case stops the recursion.

5. **If fact(n) = n x fact(n-1) and fact(0) = 1, then fact(5) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 120  
   (b) 24  
   (c) 60  
   (d) 720

   answer: a — 120
   explanation: 5 x 4 x 3 x 2 x 1 = 120.

## Flowcharts & Algorithms (1)

### Previous Year Questions (1)

1. **In flowchart what does below represent?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
   ```
   +-------+
   |       |
   (       )
   |       |
   +-------+
   ```
   a. Document  
   b. Database  
   c. Terminal  
   d. Process

   answer: c — Terminal  
   explanation: The parentheses mark rounded left and right ends on a flat-topped box, which is the stadium shape used for the Terminal (start/stop) symbol; a process is a plain rectangle and a database is a cylinder. 
