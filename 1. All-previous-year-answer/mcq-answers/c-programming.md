<!-- TOC START -->
**Table of Contents** — 10 subtopics · 185 questions

- [Output Tracing (49)](#output-tracing-49)
- [Control Statements & Loops (33)](#control-statements--loops-33)
- [Data Types & Variables (24)](#data-types--variables-24)
- [Arrays & Functions (19)](#arrays--functions-19)
  - [Arrays & Functions (18)](#arrays--functions-18)
  - [Off-topic / Misplaced Questions (1)](#off-topic--misplaced-questions-1)
- [Operators & Expressions (19)](#operators--expressions-19)
- [Programming Concepts (16)](#programming-concepts-16)
  - [Programming & OOP Concepts (11)](#programming--oop-concepts-11)
  - [Off-topic / Misplaced Questions (4)](#off-topic--misplaced-questions-4)
- [Pointers & Memory Allocation (12)](#pointers--memory-allocation-12)
- [Recursion (7)](#recursion-7)
- [Storage Classes & Scope (4)](#storage-classes--scope-4)
- [Flowcharts & Algorithms (2)](#flowcharts--algorithms-2)

<!-- TOC END -->

---

## Output Tracing (49)

1. **What is the final value of x?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   ```c
   x = 0;
   for (i=1; i<=5; i++) {
   if (i % 2 == 0) continue;
   x = x + 1;
   }
   ```

   (a) 15  
   (b) 9  
   (c) 6  
   (d) 12

   answer: 3 — none of the printed options  
   explanation: Initially, x=0 The loop runs from i= 1 to i= 5 i = 1 → Odd → x = 1 i = 2 → Even → Skip (continue) i = 3 → Odd → x = 2 i = 4 → Even → Skip (continue) i = 5 → Odd → x = 3 Therefore, the final value of x = 3

2. **What is the output for the following C code segment?** *[Combined Bank Senior Officer (IT) 2025 nipu bhai mcq 42], [Combined Bank Senior Officer (IT) 2025 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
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
   explanation: printf returns the number of characters it printed, so printf("0") prints 0 and returns 1, which counts as true — therefore i = 5. The program's output is the 0 from inside the condition followed by the 5, that is 05.

3. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*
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

4. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*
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

5. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*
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

6. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 907]*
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

7. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 906]*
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

8. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 905]*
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

9. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 905]*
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

10. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 906]*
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

13. **What will be the output of this C program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*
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

14. **What will be the output of the following C code?** *[Officer (IT) 2024 nipu bhai mcq 71]*  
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

15. **What will be the output of the following C code?** *[Officer (IT) 2024 nipu bhai mcq 71]*  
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

16. **What will be the output of the following C code?** *[Officer (IT) 2024 nipu bhai mcq 71]*  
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

17. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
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

18. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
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

19. **Assume that the size of an integer is 4 bytes, predict the output of following program.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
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

20. **How many times will loop iterate?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

21. **What will be the output of the following “C” code fragment?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*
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

22. **Which is the correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*
   ```c
   int i = 4; printf("%d %d", +1,i++); printf("%d", i++);
   ```
   a) 4 5 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 1 4 5

   answer: d — 1 4 5  
   explanation: +1 is unary plus giving 1, and i++ yields 4 while making i 5; the second printf then yields 5.

23. **Which is correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*
   ```c
   int a = 100; int *p = &a +2; *p = 22; printf("%d", a);
   ```
   a) 100  
   b) 22  
   c) Error  
   d) Garbage value

   answer: a — 100  
   explanation: &a + 2 points past the variable, so writing 22 there does not touch a, which still prints 100 (this is undefined behaviour).

24. **Find the correct output:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*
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

27. **Find Output:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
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

28. **What is the correct output of the following C program statements?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*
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

29. **What does the following function do?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*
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

30. **What will be the output of the following program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*
   ```c
   int i;
   if (printf("0"))
       i = 5;
   else
       i = 3;
   printf("%d", i);
   ```

   (a) 3  
   (b) 5  
   (c) 03  
   (d) 05

   answer: d — 05  
   explanation:

   - The `if` condition calls `printf("0")`, which prints **0**.
   - `printf` returns the number of characters it printed, which is 1. Since 1 is non-zero (true), `i = 5` runs.
   - The last `printf("%d", i)` prints **5** right after the 0.

   So the output is **05**. Option (b) forgets that the condition itself prints 0.

31. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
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

32. **If any error occurs due to violation of programming rule is ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Syntax error  
   b) Run-time Errors  
   c) Linker Errors  
   d) Logical Errors

   answer: a — Syntax error  
   explanation: Breaking the grammar rules of the language, such as a missing semicolon, is a syntax error caught by the compiler.

33. **Find output:** *[DPDC Junior Assistant Manager (ICT) 2020 nipu bhai mcq 311]*  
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

34. **Write down the output of the program:** *[NACTAR AI (ICT) 2020 nipu bhai mcq 312]*  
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

35. **Find the output:** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*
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

36. **What will be the output of following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*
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

37. **Which is the correct output?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*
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

38. **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*
   ```c
   printf("%d",sizeof(int));
   ```
   a) 2  
   b) 4  
   c) 1  
   d) 8

   answer: b — 4  
   explanation: On a normal 32-bit or 64-bit compiler an int is 4 bytes.

39. **Which for loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*  
   a) for(int x=10; k<=5; x/9)  
   b) for(int x=10; x>=2; --x)  
   c) for(int x=10; x>=200; x=3*x)  
   d) for(int x=10; x>=0; x+=2)

   answer: a — for(int x=10; k<=5; x/9)  
   explanation: k is never declared, so the condition does not compile; the other three are syntactically valid even though (d) loops forever.

40. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*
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

41. **What will happen if this C program is compiled and executed?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*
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

42. **Which type of following errors is generated when the program is being execute?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   A) Syntax error  
   B) Semantic error  
   C) Run-time error  
   D) Linker error

   answer: C — Run-time error  
   explanation: Run-time errors, such as divide by zero or an invalid memory access, appear only while the program is executing.

43. **Find output in C- Program:** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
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

44. **What will be a value of x?** *[JU CSE Admission 2016 nipu bhai mcq 311]*  
   ```c
   int number = 4;
   printf ("x=%d", (number < 0) ? -1 : (number == 0) ? 0 : 1);
   ```

   (a) 1  
   (b) -1  
   (c) 0  
   (d) None

   answer: a — 1

45. **What will be output if you compile & and execute following C code?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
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

46. **Find output:** *[Bangladesh Bank Assistant Programmer 2011 nipu bhai mcq 311]*  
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

47. **Find output:** *[Bangladesh Bank Assistant Programmer 2007 nipu bhai mcq 311]*  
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

48. **Find the output of the following code snippet:** *[49th Special BCS nipu bhai mcq 70], [49th Special BCS (Computer Science) nipu bhai mcq 847]*  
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
   explanation: Here, Macro- #define MULTIPLY(a,b) a/b Macro Call- result = MULTIPLY(y + x, y + x); = y + x/y + x = 2 + 5/2 + 5 = 2 + 2 + 5 = 9. Macro parameters work as a placeholder, they're just text substitution, not real values being computed and passed. Basic syntax of macro parameters - #define NAME(param1, param2) some_expression_using_param1_and_param2 \*\*Example:\*\* #define SQUARE(x) x\\\*x Here, MULTIPLY(a,b) = MULTIPLY(y + x, y + x); # a substituted by y + x also b substituted by y + x So, MULTIPLY(y + x, y + x) = y + x/y + x = 2 + 5/2 + 5 = 2 + 2 + 5 = 9 ## 49ᵗʰ Special BCS-2025 — Information and Communication Technology (281) — Exam: 10.10.2025

49. **What is the output of the following C code?** *[49th Special BCS nipu bhai mcq 58], [49th Special BCS (Computer Science) nipu bhai mcq 841]*  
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
   explanation: | 1 | 2 | 3 | 4 | 5 | |---|---|---|---|---| | 0 | 1 | 2 | 3 | 4 | int arr[5] = {1,2,3,4,5}; Elements are: arr[0] = 1, arr[1] = 2, arr[2] = 3, arr[3] = 4, arr[4] = 5 Now, int \\*p = (arr + 2); This means p points to arr[2], which is the value 3. Now the statement: p[-1] In C, p[i] is equivalent to \\*(p + i). So, p[-1] = \\*(p - 1) and (p - 1) points to arr[1] and arr[1] = 2 Therefore, Output: 2

## Control Statements & Loops (33)

1. **Which loop executes at least once?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) for  
    খ) while  
    গ) do while  
    ঘ) for each

    answer: গ — do while  
    explanation: `do-while` লুপে শর্ত (condition) লুপ বডির শেষে পরীক্ষা করা হয়, তাই শর্ত মিথ্যা হলেও লুপটি অন্তত একবার (at least once) অবশ্যই নির্বাহ হয়। `for` ও `while` হলো entry-controlled লুপ।

2. **Which loop is guaranteed to execute at least once?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 42], [Combined Bank Officer (IT) 2026 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) for  
   (b) while  
   (c) do...while  
   (d) None of the above

   answer: c — do...while
   explanation: do...while checks its condition after executing the body.

3. **Which statement always executes at least one block?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) if  
   (b) switch  
   (c) if-else  
   (d) none

   answer: c — if-else  
   explanation: An if-else always runs exactly one of its two blocks: the if-block when the condition is true and the else-block when it is false. A plain if or a switch without a matching case may run nothing at all.

4. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i = 0; i = 0; i--)  
   (d) for (i=n-1; i>-1; i--)

   answer: d — for (i=n-1; i>-1; i--)  
   explanation: The original loop covers i = 0 to n-1; this one runs i from n-1 down to 0, so it touches exactly the same index values.

5. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Officer (IT) 2024 nipu bhai mcq 47], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i= n; i >= 0; i --)  
   (c) for (i=n-1; i>0; i --)  
   (d) for (i=n-1; i>-1; i --)

   answer: d — for (i=n-1; i>-1; i --)  
   explanation: The loop `for (i = 0; i < n; i++)` visits the indexes 0, 1, …, n − 1.

   - (a) visits n down to 1: it includes n and misses 0.
   - (b) visits n down to 0: it includes the extra index n.
   - (c) visits n − 1 down to 1: it misses 0.
   - (d) starts at n − 1 and runs while i > −1, i.e. down to 0, so it visits exactly n − 1, …, 1, 0, the same range in reverse order.

6. **Which of the following statements about the "do while" loop is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) The condition is checked before the loop body is executed for the first time.  
   b) The loop body is guaranteed to execute at least once.  
   c) The loop condition must always be false for the loop to execute.  
   d) The "do while" loop and "while" loop have identical behavior in all cases.

   answer: b — The loop body is guaranteed to execute at least once  
   explanation: A do-while tests its condition after the body, so the body always runs once even if the condition is false.

7. **What can be used to terminate for(;;)?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** break statement

   answer: break statement  
   explanation: for(;;) has no exit condition, so a break inside the body (or a return/goto) is what ends it.

8. **What can be used to terminate a for(;;) loop?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: The `break` statement**

   `for(;;)` has no condition, so it is an infinite loop. The usual way to get out of it is a `break` statement inside the loop (normally inside an `if`). A `return` (to leave the whole function) or `exit()` would also stop it, but `break` is the standard answer.

9. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL 2023 nipu bhai mcq 47]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<=0 ) { --i;}  
   (d) do{++i;} while( --i<= 0) ;

   answer: d — do{++i;} while( --i<= 0) ;

10. **What will be the output of the following "C" code fragment?** *[NPCBL 2023 nipu bhai mcq 47], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74]*  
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

11. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<= 0 ) { --i;}  
   (d) do{ ++i; while( --i<= 0);

   answer: d — do{ ++i; while( --i<= 0);

12. **Consider int i=0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) for(;;){}  
   b) while ( ){}  
   c) while ( ++i<0) { --i;}  
   d) do {++i; while(--i<=0);

   answer: c — while ( ++i<0) { --i;}  
   explanation: With i starting at 0, ++i makes it 1 and 1<0 is false, so the loop body never runs at all.

13. **Which keyword is used to skip the rest of a loop and carry on from the top of the loop again?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL 2023 nipu bhai mcq 42], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Break  
   b) resume  
   c) continue  
   d) skip

   answer: c — continue  
   explanation: continue abandons the rest of the current iteration and jumps to the next one; break leaves the loop entirely.

14. **How many times will the loop iterate?** *[NPCBL 2023 nipu bhai mcq 47], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   ```c
   for (i=0; i!= 11; i+=2)
   printf(" i= %d\n", i) ;
   ```

   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: d — infinite  
   explanation: i takes only even values: 0, 2, 4, …, 10, 12, 14, … It jumps from 10 to 12 and **never equals 11**, so the condition `i != 11` is always true and the loop runs an **infinite** number of times.

15. **The ________ loop is especially useful when you process a menu selection?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*  
   a) while  
   b) do-while  
   c) for  
   d) switch

   answer: b — do-while  
   explanation: A menu must be displayed once before the user can choose, and do-while runs the body before testing, so it fits naturally.

16. **Which of the following for loop statements is invalid?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) for (int x = 0; x <= 5; x += 2)  
   (b) for (int x = 10; x >= 2; --x)  
   (c) for (int x = 10; x <= 200; x = x * 3)  
   (d) for (int x = 10; x >= 0; x / 9)

   answer: d — for (int x = 10; x >= 0; x / 9)  
   explanation: A for loop has three parts: initialization; condition; update. The update part should change the loop variable.

   In option (d) the update is `x / 9`. It computes a value but never stores it, so x stays 10 and the condition `x >= 0` is always true. Java rejects `x / 9` as "not a statement", and in C it is a useless expression that makes the loop infinite. Options (a), (b) and (c) all update x properly.

17. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লেখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) break  
   B) switch  
   C) continue  
   D) if

   answer: A — break  
   explanation: break immediately exits the innermost loop or switch and continues after it.

18. **C programming language এ নিচের কোনটিকে “if” দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 42]*  
   (a) switch  
   (b) structure  
   (c) return  
   (d) for

   answer: a — switch

19. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লিখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 45], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 73]*  
   (a) break  
   (b) switch  
   (c) continue  
   (d) if

   answer: a — break

20. **Which Control statement can be executed at least once?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) While  
   B) For  
   C) do-while  
   D) None of the above

   answer: C — do-while  
   explanation: Only do-while checks its condition after the body, so it always executes at least one time.

21. **Which of the following cannot be checked in a switch-case statement?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Character  
   B) Integer  
   C) Float  
   D) None of above

   answer: C — Float  
   explanation: switch needs an integral or enum expression; float and double are not allowed as case selectors.

22. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) /*+-  
    B) *-/+  
    C) +-/*  
    D) /*+-  

    answer: A — /*+-  
    explanation: In C, * and / share the highest precedence here, then + and -, so the order is / * + - (option D is the same text).

23. **What are the final values of a and c in the following C statement? (initialize value a=2, c=1) c=c? c=2:a=0;** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) a=0, c=0  
   B) a=2, c=2  
   C) a=2, c=2  
   D) a=1, c=2

   answer: B — a=2, c=2  
   explanation: c is 1, which is true, so the conditional takes the first branch and sets c = 2; a is never touched and stays 2.

24. **What is an example of iteration in C?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 74], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) for  
   B) while  
   C) do-while  
   D) all of the above

   answer: D — all of the above  
   explanation: for, while and do-while are all iteration (looping) constructs in C.

25. **Which control statement can be executed at least once?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 75], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   A) While  
   B) for  
   C) do-while  
   D) All of the above

   answer: C — do-while  
   explanation: The do-while body runs before the condition is tested, guaranteeing one execution.

26. **Which of the following format is a correct format for declaration of function?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) return-type function-name (argument type);  
   B) return-type function-name (argument type) {}  
   C) return-type (argument type) function-name;  
   D) return-type {} function-name

   answer: A — return-type function-name (argument type);  
   explanation: A function declaration (prototype) states the return type, name and parameter types and ends with a semicolon; the version with {} is a definition.

27. **Which of the following doesn’t require an ‘&’ for the input in scanf ( ) ?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
   A) char name [10];  
   B) int name [10];  
   C) float name[10];  
   D) double name [10];

   answer: A — char name [10];  
   explanation: For %s the array name already decays to the address of its first element, so scanf("%s", name) needs no &.

28. **Which of the following cannot be checked in a switch-case statement?** *[ICB Assistant Programmer 2017 nipu bhai mcq 75], [ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Character  
   (b) Integer  
   (c) Float  
   (d) None of the above

   answer: c — Float  
   explanation: A `case` label in C must be an integer constant expression; `char` works because characters are stored as integers. A `float` is not allowed, because floating-point values are not exact (2.3 may be stored as 2.2999999), so matching an exact case would be unreliable.

29. **Consider the following code**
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

30. **Which is the value of “d” after this line of code has been executed?**
    `double d = Math.round(2.5+math.random());` *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) 2  
    B) 2.5  
    C) 3  
    D) 4

    answer: C — 3  
    explanation: math.random() returns a value between 0.0 and 1.0. So 2.5 + math.random() is between 2.5 and 3.5. Math.round() rounds it to the nearest integer, which will be 3.

31. **Which are the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) Keywords  
   B) Constant  
   C) volatile  
   D) Above all

   answer: D — Above all  
   explanation: The exam key treats keywords, constants and storage qualifiers such as volatile as all belonging to structured C programming.

32. **What does the continue statement do inside a loop?** *[49th Special BCS nipu bhai mcq 45], [49th Special BCS nipu bhai mcq 73], [nipu bhai mcq clouditorg exam], [49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) Exits the loop entirely  
   (b) Terminates the program  
   (c) Re-execute the loop twice  
   (d) Skip the rest of the current iteration and move to the next

   answer: d — Skip the rest of the current iteration and move to the next
   explanation: continue skips the remaining statements of the current iteration and goes to the next one.

33. **Which loop is an exit-controlled loop?** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) for loop  
   (b) while loop  
   (c) do while loop  
   (d) None of the above

   answer: c — do while loop  
   explanation: for loop → Entry-controlled (condition checked before execution). while loop → Entry-controlled (condition checked before execution). do-while loop → Exit-controlled, because the loop body executes at least once before the condition is checked. In a do-while loop, the condition is evaluated after executing the body of the loop. This ensures the loop runs at least once regardless of the condition, making it an exit-controlled loop. Exit-controlled loop = condition checked at the end → executes at least once

## Data Types & Variables (24)

1. **Which of the following is a valid C variable name?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) 2 value  
   (b) total_marks  
   (c) float  
   (d) total-marks

   answer: b — total_marks  
   explanation: total_marks: Valid – underscores are allowed in C variable names. 2 value: Invalid – variable names cannot start with a digit or contain spaces. float: Invalid – float is a reserved keyword in C. total-marks: Invalid – hyphens (-) are not allowed in variable names.

2. **Which datatype stores whole numbers in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) float  
    খ) double  
    গ) char  
    ঘ) int

    answer: ঘ — int  
    explanation: C প্রোগ্রামিং ভাষায় পূর্ণসংখ্যা (whole numbers / integers) সংরক্ষণের জন্য `int` ডেটাটাইপ ব্যবহৃত হয়। `float` ও `double` ভগ্নাংশ সংখ্যার জন্য এবং `char` ক্যারেক্টারের জন্য ব্যবহৃত হয়।

3. **Which one is a valid variable name in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 2value  
    খ) int  
    গ) total-marks  
    ঘ) First-name

    answer: ঘ — First-name  
    explanation: C-তে ভেরিয়েবল নাম অক্ষর বা আন্ডারস্কোর (`_`) দিয়ে শুরু হতে হবে, কীওয়ার্ড হওয়া যাবে না এবং হাইফেন (`-`) থাকা যাবে না। `2value` সংখ্যা দিয়ে শুরু ও `int` কীওয়ার্ড হওয়ায় অবৈধ; প্রশ্নের `(ঘ) First-name` আসলে মুদ্রণজনিত ত্রুটিতে `First_name`-এর পরিবর্তে এসেছে।

4. **A computer system needs to store 100 different symbols. In this case, how many bits of data is required for each symbol?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 7

   answer: d — 7
   explanation: 2^6 = 64 < 100 <= 2^7 = 128, so 7 bits are needed.

5. **C কী ধরনের programming language?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Low level language  
   B) Mid-level language  
   C) High level language  
   D) None of these

   answer: B — Mid-level language  
   explanation: C is conventionally classed as a middle-level language because it has high-level structure yet also allows low-level work with pointers and bit operations.

6. **নিচের কোনটি C ভাষার Keyword নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 33]*  
   A) struct  
   B) int  
   C) star  
   D) float

   answer: C — star  
   explanation: struct, int and float are reserved C keywords; star is not, so it can be used as an identifier.

7. **C programming language এ নিচের কোনটিকে "if" দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) switch  
   B) structure  
   C) return  
   D) for

   answer: A — switch  
   explanation: Any switch can be rewritten as a chain of if-else statements testing the same expression against each case value.

8. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 74]*  
   (a) 10^32  
   (b) 2^32  
   (c) 2^32  
   (d) 2^31 - 1

   answer: d — 2^31 - 1

9. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   a) 10^{32}  
   b) 2^{32}  
   c) 2^{32}-1  
   d) 2^{31}-1

   answer: d — 2^31-1  
   explanation: One bit holds the sign, leaving 31 value bits, so the largest value is 2³¹-1 = 2147483647.

10. **What is the minimum value that can be stored accurately in a 32-bit signed integer of C programming language?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) 0  
   b) -2^{31}  
   c) -2^{31}-1  
   d) -2^{32}

   answer: b — -2^31  
   explanation: A 32-bit signed int in two's complement spans -2³¹ to 2³¹-1, so the minimum is -2147483648.

11. **C programming এ নিচের কোনটি Invalid variable name?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 33], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) Average  
   B) No#of-students  
   C) Xyz  
   D) y23z

   answer: B — No#of-students  
   explanation: Identifiers may use only letters, digits and underscore and cannot start with a digit; # and - are not allowed.

12. **Which format specifier is used for typing double data?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)], [nipu bhai mcq 75]*  
   A) %f  
   B) %lf  
   C) %d  
   D) %s

   answer: B — %lf  
   explanation: scanf needs %lf for a double; %f reads a float.

13. **‘b’ এর ASCII value কত?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 33]*  
   (a) 66  
   (b) 98  
   (c) 3000  
   (d) 1

   answer: b — 98

14. **Suppose a C program has floating constant 1.414, what's the best way to convert it as a float data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
    A) (float)1.414  
    B) float (1.414)  
    C) 1.414f or 1.414F  
    D) None of these  

    answer: C — 1.414f or 1.414F  
    explanation: An unsuffixed floating constant is a double; the f or F suffix makes it a float without a cast.

15. **Consider the following variable declarations and definitions in C: (i) int var_9=1 (ii) int 9_var=2 (iii) int _=3. Choose the correct statement w.r.t above variables.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
    A) Both (i) and (ii) are valid  
    B) Only (i) is valid  
    C) Both (i) and (iii) are valid  
    D) All of these

    answer: C — Both (i) and (iii) are valid  
    explanation: An identifier cannot begin with a digit but _ alone is legal. So (i) and (iii) are valid, but (ii) is not.

16. **Which of the declaration is correct?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) int length  
   (b) char int  
   (c) int long  
   (d) float double

   answer: a — int length
   explanation: int length declares a valid integer variable; the others combine type keywords incorrectly.

17. **Variable which use same name in whole program and in its all routines thus best classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) middle variable  
   B) default variable  
   C) local variable  
   D) global variable

   answer: D — global variable  
   explanation: A global variable is declared outside every function, so the same name is visible to the whole program and all its routines.

18. **Which one of the following is not a valid identifier?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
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

19. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) /*+-  
   B) *-/+  
   C) +-/*  
   D) /*+-

   answer: A — /*+-  
   explanation: / and * bind tightest and share a level, then + and -, so the order is / * + - (option D repeats the same text).

20. **Which of the following doesn't require an & for the input in scanf()?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 74]*  
   (a) char name[10];  
   (b) int name[10];  
   (c) float name[10];  
   (d) double name[10];

   answer: a — char name[10];

21. **Which one of the following is not a valid identifier?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   (a) _mysum  
   (b) mysun  
   (c) my-sun  
   (d) _my_sun

   answer: c — my-sun  
   explanation: Rules for C identifiers:

   - An identifier can only have letters (a-z, A-Z), digits (0-9) and underscore (`_`).
   - The first character must be a letter or an underscore.
   - Identifiers are case sensitive (`name` and `Name` are different).
   - Keywords cannot be used as identifiers.
   - Special characters such as `-`, `;`, `.`, space, `/` or `,` are not allowed.

   `my-sun` contains a hyphen, which the compiler reads as a minus sign, so it is not a valid identifier.

22. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*  
   A) floor ()  
   B) ceil ()  
   C) both A & B  
   D) None

   answer: B — ceil ()  
   explanation: ceil() rounds up to the next whole number, turning 9.87 into 10; floor() would give 9.

23. **Hungarian notation is used to ________.** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) Design system manual  
   B) Design user manual  
   C) Define name of the variable  
   D) All

   answer: C — Define name of the variable  
   explanation: Hungarian notation prefixes a variable's name with a short tag for its type or purpose, such as iCount or szName.

24. **Which of the following is not derived data type in C?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Function  
   b. Pointer  
   c. Enumeration  
   d. Array

   answer: c — Enumeration  
   explanation: Arrays, pointers and functions are derived types built from basic types, while enum is a user-defined type.

## Arrays & Functions (19)

### Arrays & Functions (18)

1. **Which of the following correctly accesses the seventh element stored in arr, an array with 100 elements?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*  
   a) arr[6]  
   b) arr[7]  
   c) arr{6}  
   d) arr{7}

   answer: a — arr[6]  
   explanation: Array indexing starts at 0, so the seventh element sits at index 6; braces are not valid subscript syntax.

2. **The number of values a function can return at a time?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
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

6. **Which of the following is correct to initialize arrays in C?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*  
   a. int array = (1, 2, 3, 4, 5)  
   b. int array = {1, 2, 3, 4, 5}  
   c. int array() = (1, 2, 3, 4, 5)  
   d. int array[5] = {1, 2, 3, 4, 5}

   answer: d — int array[5] = {1, 2, 3, 4, 5}  
   explanation: An array needs square brackets for its size and braces for the initialiser list; parentheses are not valid.

7. **What is the access methodology in array?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*  
   a. Sequential  
   b. Random  
   c. Rational  
   d. Stochastic

   answer: b — Random  
   explanation: Element i is reached by computing base + i×size, so any element takes the same constant time — random access.

8. **An n*n array v is defined as follows: v[i, j]=i-j for all i, j; 1<=i<=n, 1<=j<=n, the sum of the element of array v is** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943], [nipu bhai mcq 100]*  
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

11. **What is the maximum length of the array argv in the following code?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*
   ```c
   #include <stdio.h>
   int main(int argc, char *argv[]) {
       return 0;
   }
   ```

   (a) 0  
   (b) 1  
   (c) Undefined  
   (d) -1

   answer: c — Undefined  
   explanation: `argv` is an array of pointers to char (an array of strings) that holds the command-line arguments. Its length is given at run time by `argc`, which depends on how many arguments the user passes. The C language sets no fixed maximum (only the operating system limits it), so the maximum length is **undefined**.

12. **An array contains the following letters, Color = {E, L,E,C,T,I,O,N} The value of the variable, E = 3. Color [E] points to which value?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 74], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) E  
   (b) C  
   (c) T  
   (d) 1

   answer: b — C  
   explanation: Array indexes start at 0: Color[0] = E, Color[1] = L, Color[2] = E, Color[3] = C. Since E = 3, Color[E] = Color[3] = **C**.

13. **Two dimensional arrays are also called?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   A) table array  
   B) matrix array  
   C) both A and B  
   D) none of the above

   answer: C — both A and B  
   explanation: A 2-D array is arranged in rows and columns, so it is called both a table array and a matrix array.

14. **The smallest element of array index is called it-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1031], [nipu bhai mcq 126]*  
   A) Lower Bound  
   B) Upper Bound  
   C) Range  
   D) Extraction

   answer: A — Lower Bound  
   explanation: The smallest valid index is the lower bound and the largest is the upper bound.

15. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) Dynamic  
   B) const  
   C) a and b  
   D) none of the mentioned

   answer: B — const  
   explanation: Vector arithmetic passes operands by const reference, which avoids copying large objects while guaranteeing they are not modified.

16. **What is the length of character pointer in below code?** *[ICB Assistant Programmer 2017 nipu bhai mcq 75], [nipu bhai mcq clouditorg exam]*  
   ```c
   char *str = "Hello"; printf("%d",strlen(str));
   ```

   (a) 3  
   (b) 5  
   (c) 2  
   (d) undefined

   answer: b — 5

17. **In C, if you pass an array as an argument to a function, what actually gets passed?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)], [nipu bhai mcq 723]*  
   a. Value of elements in array  
   b. First element of the array  
   c. Base address of the array  
   d. Address of the last element of the array

   answer: c — Base address of the array  
   explanation: The array name decays to a pointer to element 0, so the function receives that base address and works on the original array.

18. **Which one is correct to declare and initialize an array in C?** *[49th Special BCS nipu bhai mcq 52], [49th Special BCS nipu bhai mcq 73], [49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) int arr(5) = {1,2,3,4,5};  
   (b) int arr[5] = {1,2,3,4,5};  
   (c) int arr() = 1,2,3,4,5;  
   (d) Array arr(5) = {1,2,3,4,5};

   answer: b — int arr[5] = {1,2,3,4,5};  
   explanation: In C an array is declared with square brackets and initialised with a brace-enclosed list: `int arr[5] = {1,2,3,4,5};`. Round brackets are for function calls, and the list must be inside braces.

### Off-topic / Misplaced Questions (1)

1. **Which of the following is correct?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   a. “X extends Y” is correct if and only if X is a class and Y is an interface  
   b. “X extends Y” is correct if and only if X is an interface and Y is a class  
   c. “X extends Y” is correct if X and Y are either both classes or both interfaces  
   d. “X extends Y” is correct for all combinations of X and Y being classes and/or interfaces

   answer: c — "X extends Y" is correct if X and Y are either both classes or both interfaces  
   explanation: A class extends a class and an interface extends an interface; a class uses implements, not extends, for an interface.

## Operators & Expressions (19)

1. **Which operator is used for assignment in C/C++ programming language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [nipu bhai mcq clouditorg exam]*  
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

3. **Which C operator below has a right to left associativity?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) \\*  
   (b) +  
   (c) ?  
   (d) =

   answer: d — =  
   explanation: The assignment operator = is right-associative, so a = b = c is grouped as a = (b = c). Arithmetic operators such as \* and + associate left to right (the conditional ?: is also right-associative).

4. **Which of the declaration is correct?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) int length;  
   B) char int  
   C) int long;  
   D) float double;

   answer: A — int length;  
   explanation: A declaration needs a type followed by an identifier; char int, int long; and float double; are not valid declarations.

5. **What is the precedence of arithmetic operators (from highest to lowest)?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) %, +, /, *, -  
   B) +, -, %, *, /  
   C) %, +, -, *, /  
   D) %, *, /, +, -

   answer: D — %, *, /, +, -  
   explanation: %, * and / share the highest precedence level, and + and - come below them.

6. **For a given integer, which of the following operators can be used to set and reset a particular bit respectively?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
   A) | and &  
   B) && and ||  
   C) & and |  
   D) || and &&

   answer: A — | and &  
   explanation: OR with a mask (x | 1<<n) turns a bit on, and AND with the inverted mask (x & ~(1<<n)) turns it off.

7. **Let x be an integer which can take a value of 0 or 1. The statement if (x==0) x=1; else x=0; is equivalent to which of the following?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013], [nipu bhai mcq 63]*  
   A) x=1+x  
   B) x=1-x  
   C) x=x-1  
   D) x=1%x

   answer: B — x=1-x  
   explanation: With x limited to 0 or 1, 1-x flips 0 to 1 and 1 to 0, exactly what the if-else does.

8. **int C = 10; System.out.println(C--); gives a output of ----** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 74]*  
   (a) 10  
   (b) 11  
   (c) 9  
   (d) 8

   answer: a — 10

9. **What is the final values of a and c in the following C statement?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 75]*  
   ```c
   (initialize value a = 2,c = 1) c = c? a = 0:2;
   ```

   (a) a = 0,c = 0  
   (b) a = 2, c = 2  
   (c) a = 2,c = 2  
   (d) a = 1,c = 2

   answer: a — a = 0,c = 0

10. **What are the final values of a and c after the following C statement? (Initial values: a = 2, c = 1)** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*
   ```c
   int a = 2, c = 1;
   c = c ? a = 0 : 2;
   ```

   (a) a = 0, c = 0  
   (b) a = 2, c = 2  
   (c) a = 2, c = 2  
   (d) a = 1, c = 2

   answer: a — a = 0, c = 0  
   explanation: The statement is `c = (c ? (a = 0) : 2);`.

   - `c` is 1, so the condition is true.
   - The middle part `a = 0` runs, so `a` becomes 0 and the expression's value is 0.
   - That value is assigned to `c`, so `c` = 0.

   Final values: a = 0, c = 0.

11. **Which of the following correctly shows the hierarchy of arithmetic operations in C?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025], [ICB Assistant Programmer 2017 nipu bhai mcq 1036]*  
   (a) / + * -  
   (b) * - / +  
   (c) + - / *  
   (d) / * + -

   answer: d — / * + -  
   explanation: In C, `*`, `/` and `%` have higher precedence than `+` and `-`. So the multiplicative operators come first and the additive ones after, which only option (d) `/ * + -` shows (`/` and `*` share one level, `+` and `-` share the next). C has no exponent operator.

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

15. **Which of the following will not increase the value of variable c by 1?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) c++  
   B) c = c + 1  
   C) c + 1 >= c  
   D) c += 1

   answer: C — c + 1 >= c  
   explanation: That line only evaluates a comparison and throws the result away — c is never assigned, so its value does not change.

16. **Which is logical operator?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [nipu bhai mcq 75], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) +  
   B) >=  
   C) AND  
   D) <<

   answer: C — AND  
   explanation: AND is a logical operator; + is arithmetic, >= is relational and << is a bitwise shift.

17. **The escape sequence “\b” in C programming is -----** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) Backspace  
   B) Next Line  
   C) Tab  
   D) None of these

   answer: A — Backspace  
   explanation: \b moves the cursor one position back; \n is newline and \t is tab.

18. **Find out the error in following block of code: if (x=100) cout<<"x is 100";** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. 100 should be enclosed in quotations  
   b. There is no semicolon at the end of first line  
   c. Equals to operator mistake  
   d. Variable x should not be inside quotation

   answer: c — Equals to operator mistake  
   explanation: x=100 is an assignment that is always true; comparison needs the == operator.

19. **Which of the following is not a logical operator?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. &  
   b. &&  
   c. ||  
   d. |

   answer: a — &  
   explanation: & is bitwise AND, not a logical operator — the logical ones are && and ||. Note | is also bitwise, so the option set is loose.

## Programming Concepts (16)

1. **Which symbol is used to end a statement in C/C++?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [nipu bhai mcq clouditorg exam]*  
    ক) :  
    খ) ;  
    গ) .  
    ঘ) ,

    answer: খ — ;  
    explanation: C/C++ ভাষায় প্রতিটি স্টেটমেন্ট শেষ করতে সেমিকোলন (`;`) চিহ্ন ব্যবহৃত হয়।

### Programming & OOP Concepts (11)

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

5. **Who is known as the first computer programmer?** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 74]*  
   (a) Alan Turing  
   (b) Ada Lovelace  
   (c) Charles Baddage  
   (d) None of this

   answer: b — Ada Lovelace

6. **Which of the following languages does not need any translation?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 24], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   (a) Machine language  
   (b) 4GL  
   (c) 3GL  
   (d) Assembly language

   answer: a — Machine language  
   explanation: **Machine language** is written in binary (0s and 1s), which the CPU understands directly, so it needs no translator. Assembly language needs an assembler, and 3GL/4GL need a compiler or interpreter.

7. **C কি ধরনের programming language?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 32], [BPSC Assistant Programmer 2019 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam]*  
   (a) Low level language  
   (b) Mid-level language  
   (c) High level  
   (d) None

   answer: b — Mid-level language

8. **Which one is a keyword in the C language?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   (a) img  
   (b) for  
   (c) Select  
   (d) Href

   answer: b — for  
   explanation: Keywords are predefined, reserved words that have a special meaning to the compiler; they cannot be used as identifiers. **`for`** is a C keyword (others include `if`, `else`, `while`, `int`). `img` and `href` belong to HTML, and `SELECT` is an SQL keyword.

9. **Which of the following are keywords of a structured programming language such as C?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

   answer: d — Above all  
   explanation: In C (a structured programming language), **`const`** and **`volatile`** are both reserved keywords; they are type qualifiers. `const` means the value cannot be changed after it is set, and `volatile` tells the compiler the value may change at any time (for example, by hardware), so it must not optimise reads away. Since more than one option is a keyword, the answer is **Above all**.

10. **Which function is used to turn the value 9.87 into 10?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   (a) floor()  
   (b) ceil()  
   (c) both  
   (d) None

   answer: b — ceil()  
   explanation: `ceil()` **rounds up** to the nearest whole number, so `ceil(9.87)` = 10. `floor()` **rounds down**, so `floor(9.87)` = 9.

   ```c
   #include <stdio.h>
   #include <math.h>

   int main() {
       printf("%f\n", floor(2.3));   /* 2.000000 */
       printf("%f\n", floor(-2.3));  /* -3.000000 */
       printf("%f\n", ceil(2.3));    /* 3.000000 */
       printf("%f\n", ceil(-2.3));   /* -2.000000 */
       return 0;
   }
   ```

11. **_______is used in C to write a single character to a file.** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) fputs()  
   (b) fprintf()  
   (c) fputc()  
   (d) fwrite()

   answer: c — fputc()  
   explanation: fputc() in C is used to \*\*write a single character\*\* to a file. fputc('A', fp); // writes character 'A' to file pointed by fp | Function | Use | |---|---| | fputs() | Used to write string to a file | | fprintf() | Used to write formatted data to a file | | fputc() | Used to write a single character to a file | | fwrite() | Used to write binary/block data to a file |

### Off-topic / Misplaced Questions (4)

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

## Pointers & Memory Allocation (12)

1. **Which C function releases dynamically allocated memory?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) malloc()  
   (b) calloc()  
   (c) realloc()  
   (d) free()

   answer: d — free()  
   explanation: free(): Releases dynamically allocated memory. malloc(): Allocates a block of memory dynamically. calloc(): Allocates memory for multiple elements and initializes it to zero. realloc(): Changes the size of a previously allocated memory block.

2. **Given,** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   ```c
   int a[ ] = { 10, 20, 30, 40 }
   int *p = a;
   p++;
   *p = *p + 5;
   ```
   **What is a[0] + a[1] ?**

   (a) 35  
   (b) 30  
   (c) 25  
   (d) 15

   answer: a — 35  
   explanation: `p = a` points at a[0]; `p++` moves it to a[1]; then `\*p = \*p + 5` changes a[1] from 20 to 25. So a[0] + a[1] = 10 + 25 = 35.

3. **Which one below declares a function pointer (f) pointing to a function taking an int and a float and returning a double?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) double \\*f (int, float)  
   (b) double (\\*f) (int, float)  
   (c) (\\*double) f (int, float)  
   (d) double f\\* (int, float)

   answer: b — double (\\*f) (int, float)  
   explanation: ```c double (\*f)(int, float); ``` Break it down: - double → function returns a double - (\\*f) → f is a pointer - (int, float) → points to a function that takes \*\*int\*\* and \*\*float\*\* as parameters So: ```c double (\*f) (int, float) ``` \*\*Important difference:\*\* ```c double \*f(int, float); ``` This means \*\*f is a function returning a pointer to double\*\*, NOT a function pointer.

4. **How will you declare an array (Arr) of four pointers to float?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) float Arr[4];  
   (b) (float) Arr[4];  
   (c) float \\*Arr[4];  
   (d) Ptr (float) Arr[4];

   answer: c — float \\*Arr[4];  
   explanation: Due to operator precedence, array subscript brackets `[]` bind tighter than the pointer dereference operator `\*`. Therefore, `float \*Arr[4];` declares `Arr` as an array of 4 elements, where each element is a pointer to a `float`. ```c float \*Arr[4]; ``` This means: - Arr → an \*\*array\*\* - [4] → contains \*\*4 elements\*\* - \\* → each element is a \*\*pointer\*\* - float → each pointer points to a \*\*float\*\* So: Arr[0] → float pointer Arr[1] → float pointer Arr[2] → float pointer Arr[3] → float pointer \*\*Remember:\*\* ```c float Arr[4]; → Array of 4 floats float \*Arr[4]; → Array of 4 pointers to float float (\*Arr)[4]; → Pointer to an array of 4 floats ```

5. **Address stored in the pointer variable is of type-----** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73]*  
   (a) Integer  
   (b) Float  
   (c) Character  
   (d) Double

   answer: a — Integer

6. **Address stored in the pointer variable is of type ______** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Integer  
   b) Float  
   c) Character  
   d) Double

   answer: a — Integer  
   explanation: A memory address is a whole number, so whatever the pointer points to, the address it stores is an unsigned integer value.

7. **What is the output of the following program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*
   ```c
   struct Testnode {
       char x, y, z;
   };

   int main() {
       struct Testnode node1 = {'1', '0', 'c' + 3};
       struct Testnode *node2 = &node1;
       printf("%c, %c", *((char*)node2 + 1), *((char*)node2 + 2));
       return 0;
   }
   ```

   (a) 0, f  
   (b) 0, c+3  
   (c) '0', 'c+3'  
   (d) '0', 'f'

   answer: a — 0, f  
   explanation: The three `char` members x, y, z are stored one after another, so `(char*)node2` points to x, `(char*)node2 + 1` points to y and `(char*)node2 + 2` points to z.

   - y = `'0'`, so the first `%c` prints **0**.
   - z = `'c' + 3` = `'f'` (c → d → e → f), so the second `%c` prints **f**.

   `%c` prints the character itself without quotes, so the output is **0, f**.

8. **Address variable রাখা যায় কোনটিতে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Break  
   B) Int  
   C) Pointer  
   D) Float

   answer: C — Pointer  
   explanation: A pointer is the variable type designed to hold the memory address of another variable.

9. **C-programming এ address রাখার জন্য কোনটি সাধারণত ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 58], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 73]*  
   A) break  
   B) pointer  
   C) char  
   D) float

   answer: B — pointer  
   explanation: In C an address is stored in a pointer variable, declared with * such as int *p.

10. **What is the following declaration for? int (*a)[10];** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Pointer to an array of 10 integers  
   (b) Array of 10 function Pointers returning integer  
   (c) A pointer of to function returning an array to 10 integers  
   (d) Array of 10 integers pointers

   answer: a — Pointer to an array of 10 integers  
   explanation: The parentheses bind * to a first, so a is a pointer, and it points to an array of 10 ints; without them int *a[10] would be an array of 10 pointers.

11. **What is printed by the code below (the length of the string the character pointer points to)?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1035]*
   ```c
   char *str = "Hello";
   printf("%d", strlen(str));
   ```

   (a) 4  
   (b) 5  
   (c) 2  
   (d) undefined

   answer: b — 5  
   explanation: `strlen()` counts the characters of the string up to, but not including, the terminating `'\0'`. "Hello" has 5 characters (H, e, l, l, o), so it prints `5`. (`sizeof(str)` would instead give the size of the pointer itself.)

12. **Which header file should be included to use functions like malloc() and calloc()?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. memory.h  
   b. stdlib.h  
   c. string.h  
   d. dos.h

   answer: b — stdlib.h  
   explanation: malloc, calloc, realloc and free are all declared in stdlib.h.

## Recursion (7)

1. **How many values does f(3) print?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 770]*  
   ```c
   void f(int n) {
   if (n>0)
   {
   f(n − 1);
   print n;
   f(n − 1);
   }
   ```

   (a) 3  
   (b) 6  
   (c) 7  
   (d) 8

   answer: c — 7  
   explanation: Using the recurrence: T(n) = 2T(n − 1) + 1 T(3) = 2(3) + 1 = 7

2. **When a function is called more than one time that is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** This is known as function reusability or recursion or Idempotence

   answer: Recursion — a function that calls itself repeatedly (the source also notes function reusability)  
   explanation: When a function invokes itself directly or indirectly the technique is called recursion, and each call needs a base case to stop it.

3. **When a function calls itself directly or indirectly, it is called?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Recursion**

   A function that calls itself is recursive. Direct recursion: `f()` calls `f()`. Indirect recursion: `f()` calls `g()` and `g()` calls `f()` again. Every recursive function needs a base case so that the calls stop.

4. **What is the name of the technique in which a function uses multiple copies of itself?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Recursion**

   In recursion a function calls itself again and again. Each call gets its own copy of parameters and local variables on the call stack, so many copies of the same function are active at the same time until the base case is reached.

5. **Consider the following recursive function fun (x,y) . What is the value of fun (4,3) ?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*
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

6. **How many function calls will be performed to execute the following recursive function?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*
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

7. **An algorithm that calls itself directly or indirectly is known as?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   A) Sub Algorithm  
   B) Recursion  
   C) Polish Notation  
   D) Traversal algorithm

   answer: B — Recursion  
   explanation: Recursion is an algorithm calling itself, directly or through another function, on a smaller version of the problem.

## Storage Classes & Scope (4)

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

4. **In C, to retain the values of variables between function calls, we should use:** *[49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) auto  
   (b) extern  
   (c) static  
   (d) register

   answer: c — static  
   explanation: A static variable inside a function keeps its value between function calls. Static variables (declared with static inside a function or variable name) are initialized only once and keep their last value after the function exits. In C, they store in the Data Segment, not the Stack or Heap. Where data segment stores data parmenently and stack or heap store data temporarily. If you do not explicitly assign a starting value, the C compiler automatically initializes a static variable to 0. \*\*Example:\*\* ```c void count() { static int x = 0; x + +; printf("%d", x); } ``` If count() is called multiple times, x does not reset to 0. Other options: auto – default local variable extern – refers to global variable defined elsewhere register – suggests storing variable in CPU register | Storage Class | Stored In | Default Value | Access Scope | How Long It Lives (Lifetime) | |---|---|---|---|---| | auto | RAM Stack | Garbage(random) | Local to function | Destroyed when function ends | | extern | Data Segment | 0 | Global (All project files) | Lives until program terminates | | register | CPU Register | Garbage(random) | Local to function | Destroyed when function ends | | static | Data Segment | 0 | Local to function or current file | Lives until program terminates |

## Flowcharts & Algorithms (2)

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

2. **In a flowchart, a diamond generally stands for -----------------------** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Start/End  
   (b) Decision  
   (c) Processing  
   (d) Input / output

   answer: b — Decision  
   explanation: In a flowchart:

   - **Oval** = Start/End
   - **Rectangle** = Processing
   - **Parallelogram** = Input/Output
   - **Diamond** = **Decision** (a yes/no or true/false question with two exits)
