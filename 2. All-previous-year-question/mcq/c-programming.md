<!-- TOC START -->
**Table of Contents** — 10 subtopics · 196 questions

- [Output Tracing (60)](#output-tracing-60)
- [Control Statements & Loops (34)](#control-statements--loops-34)
- [Data Types & Variables (24)](#data-types--variables-24)
- [Arrays & Functions (19)](#arrays--functions-19)
- [Operators & Expressions (19)](#operators--expressions-19)
- [Programming Concepts (12)](#programming-concepts-12)
  - [Programming & OOP Concepts (11)](#programming--oop-concepts-11)
- [Pointers & Memory Allocation (12)](#pointers--memory-allocation-12)
- [Recursion (7)](#recursion-7)
- [Storage Classes & Scope (7)](#storage-classes--scope-7)
- [Flowcharts & Algorithms (2)](#flowcharts--algorithms-2)

<!-- TOC END -->

---

## Output Tracing (60)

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

3. **What is the value printed by the following program? (05) \#include <stdio.h>

int f(int \*a, int n)\{

    if (n <=** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 311]]*
   0) return 0;

    else if (\*a % 2 ==
   0) return \*a + f(a+1, n-1);

    else

        return \*a - f(a+1, n-1);

\}

int main ()\{

    int a[] = \{12, 7, 13, 4, 11, 6\};

    printf("%d", f(a,
   6) );

    return 0;

\}

4. **(a) Find the output of this program.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 230]]*

5. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*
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

6. **Find Output:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*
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

7. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*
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

8. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 907]*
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

9. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 906]*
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

10. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 905]*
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

11. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 905]*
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

12. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 906]*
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

13. **What will be the output of the following C code?[ নিচের C কোডটির আউটপুট কী হবে? ] int x = 20, y = 10, z = 5;

printf("%d", x > y > z);

return 0;** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*
   (a) 1
   (b) 0
   (c) 10
   (d) 20

14. **What will be the output of the following C code?[ নিচের C কোডটির আউটপুট কী হবে? ] int main() \{

    int k = 0;

    for(k =** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509-510]]*
   0. 0; k <
   3. 0; k++)

        printf("multi");

    return 0;

\}
   (a) run time error
   (b) multi is printed infinitely
   (c) multi is printed twice
   (d) multi is printed thrice

15. **What will be the output of the following C code?[ নিচের C কোডটির আউটপুট কী হবে? ] int i, j, count;

count = 0;

for(i = 0; i < 5; i++) \{

    for(j = 0; j < i; j++)

        count++;

\}

printf("%d", count);

return 0;** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 510]]*
   (a) 1
   (b) 5
   (c) 10
   (d) 25

16. **What will be the output of the following C code?[ নিচের C কোডটির আউটপুট কী হবে? ] int main() \{

    int x = 107;

    char y = 'Q';

    printf("%d %d", x, y);

    return 0;

\}** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 511]]*
   (a) 107, Q
   (b) k, 81
   (c) k, Q
   (d) Q, k

17. **What will be the output of the following C code?[ নিচের ৩ডি অ্যারে কোডটির আউটপুট কী হবে? ] int data[2][3][2] = \{0,1,2,3,4,5,6,7,8,9,10,11\};

int i=0, j=2, k=1;

printf("%d\\n", data[i][j][k]);

return 0;** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 511]]*
   (a) 0
   (b) 5
   (c) 6
   (d) 11

18. **What will be the output of the following C code?[ নিচের C কোডটির আউটপুট কী হবে? ] int main() \{

    int i = 11, j = 3;

    printf("%d\\n", i | j);

    return 0;

\}** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 511]]*
   (a) 0
   (b) 5
   (c) 6
   (d) 11

19. **Which of the following Output of this program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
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

20. **Given Output:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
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

21. **What will be the output of this C program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*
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

22. **What will be the output of this C program? [ নিচের C প্রোগ্রামটির আউটপুট কী হবে? ] \#include <stdio.h>

int main() \{

    float p=10.5;

    int a = 5\*p+5.0;

    printf("%d\\n",** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 346]]*
   a) ;

    return 0;

\}
   (a) 
   57. 500000
   (b) 57
   (c) 
   57. 000000
   (d) The program has errors and will not run.

23. **What is the output of this program? [ নিচের প্রোগ্রামের আউটপুট কী হবে? ] \#include <stdio.h>

int main() \{

    static int i = 5;

    if (--i)

        printf("%d ",** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 348]]*
   i) ;

        main();

\}
   (A) 4 3 2 1
   (B) 1 2 3 4
   (C) 4 4 4 4
   (D) 0 0 0 0

24. **Output: [ আউটপুট কী হবে ] \#include <stdio.h>

int main() \{

    int y = 0;

    int x = (y !=** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*
   0) ;

    printf("%d",
   x) ;

    return 0;

\}
   (A) 0
   (B) 1
   (C) A bog negative Number
   (D) Compiler Error

25. **What will be the output of the following C code?** *[Officer (IT) 2024 nipu bhai mcq 71]*  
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

26. **What will be the output of the following C code?** *[Officer (IT) 2024 nipu bhai mcq 71]*  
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

27. **What will be the output of the following C code?** *[Officer (IT) 2024 nipu bhai mcq 71]*  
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

28. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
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

29. **Determine Output:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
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

30. **Assume that the size of an integer is 4 bytes, predict the output of following program.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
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

31. **How many times will loop iterate?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

32. **What will be the output of the following “C” code fragment?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*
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

33. **Which is the correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*
   ```c
   int i = 4; printf("%d %d", +1,i++); printf("%d", i++);
   ```
   a) 4 5 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 1 4 5

34. **Which is correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*
   ```c
   int a = 100; int *p = &a +2; *p = 22; printf("%d", a);
   ```
   a) 100  
   b) 22  
   c) Error  
   d) Garbage value

35. **Find the correct output:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*
   ```c
   int a = 10,b = 20; a ^= b; b ^= a; a ^= b;
   printf("%d %d", a, b);
   ```
   a) 20 30  
   b) 10 30  
   c) 20 10  
   d) Garbage Value

36. **What is the output for the following C code segment?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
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

37. **Consider the function fun (x, y) below. That is the value of fun (4, 3)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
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

38. **Find Output:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
   ```c
   #include<stdio.h>
   struct Testnode(char x, y, z;);
   int main() {
   struct Trstnode node1 = {'1', '2', 'c'+3};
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

39. **What is the correct output of the following C program statements?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*
   ```c
   int array[]={6, 7, 8, 9, 0, 1, 2, 4, 5, 6}, *p=array+5;
   printf("%d\n",p[1]);
   ```
   a. 1  
   b. 2  
   c. 3  
   d. Compile Error

40. **What does the following function do?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*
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

41. **What will be the output of the following program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*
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

42. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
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

43. **If any error occurs due to violation of programming rule is ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Syntax error  
   b) Run-time Errors  
   c) Linker Errors  
   d) Logical Errors

44. **Find output:** *[DPDC Junior Assistant Manager (ICT) 2020 nipu bhai mcq 311]*  
   ```c
   int main ()
   {
   int i = -3, j = 1, k = 0, m;
   m = ++i || ++j && ++k;
   printf ("%d %d %d %d", i, j, k, m);
   return 0;
   }
   ```

45. **Write down the output of the program:** *[NACTAR AI (ICT) 2020 nipu bhai mcq 312]*  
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

46. **Find the output:** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*
   ```c
   int a= 10, c, b;
   c = (a=99)? b = 11:20;
   printf("%d, %d", a, c);
   ```
   a) 11, 99  
   b) 99, 11  
   c) 20, 11  
   d) 99, 20

47. **What will be the output of following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*
   ```c
   int x=5, y=5, z=5;
   printf("%d", ++z+y-1-y+z+x++);
   ```
   a) 15  
   b) 17  
   c) 16  
   d) 19

48. **Which is the correct output?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*
   ```c
   int i = 4;
   printf ("%d%d", ++i, i++);
   printf ("%d ", i++);
   ```
   a) 5 4 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 4 5 7

49. **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*
   ```c
   printf("%d",sizeof(int));
   ```
   a) 2  
   b) 4  
   c) 1  
   d) 8

50. **Which for loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*  
   a) for(int x=10; k<=5; x/9)  
   b) for(int x=10; x>=2; --x)  
   c) for(int x=10; x>=200; x=3*x)  
   d) for(int x=10; x>=0; x+=2)

51. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*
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

52. **What will happen if this C program is compiled and executed?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*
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

53. **Which type of following errors is generated when the program is being execute?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   A) Syntax error  
   B) Semantic error  
   C) Run-time error  
   D) Linker error

54. **Find output in C- Program:** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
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

55. **What will be a value of x?** *[JU CSE Admission 2016 nipu bhai mcq 311]*  
   ```c
   int number = 4;
   printf ("x=%d", (number < 0) ? -1 : (number == 0) ? 0 : 1);
   ```

   (a) 1  
   (b) -1  
   (c) 0  
   (d) None

56. **What will be output if you compile & and execute following C code?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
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

57. **Find output:** *[Bangladesh Bank Assistant Programmer 2011 nipu bhai mcq 311]*  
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

58. **Find output:** *[Bangladesh Bank Assistant Programmer 2007 nipu bhai mcq 311]*  
   ```c
   int x = 0, y = 5;
   x = y++;
   printf ("%d %d", x, y);
   ```

   (a) 5, 6  
   (b) 6, 6  
   (c) 6, 15  
   (d) 5, 5

59. **Find the output of the following code snippet:** *[49th Special BCS nipu bhai mcq 70], [49th Special BCS (Computer Science) nipu bhai mcq 847]*  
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

60. **What is the output of the following C code?** *[49th Special BCS nipu bhai mcq 58], [49th Special BCS (Computer Science) nipu bhai mcq 841]*  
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

## Control Statements & Loops (34)

1. **Which loop executes at least once?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) for  
   খ) while  
   গ) do while  
   ঘ) for each

2. **Which loop is guaranteed to execute at least once?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 42], [Combined Bank Officer (IT) 2026 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) for  
   (b) while  
   (c) do...while  
   (d) None of the above

3. **Which statement always executes at least one block?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) if  
   (b) switch  
   (c) if-else  
   (d) none

4. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i = 0; i = 0; i--)  
   (d) for (i=n-1; i>-1; i--)

5. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Officer (IT) 2024 nipu bhai mcq 47], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i= n; i >= 0; i --)  
   (c) for (i=n-1; i>0; i --)  
   (d) for (i=n-1; i>-1; i --)

6. **Which of the following statements about the "do while" loop is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) The condition is checked before the loop body is executed for the first time.  
   b) The loop body is guaranteed to execute at least once.  
   c) The loop condition must always be false for the loop to execute.  
   d) The "do while" loop and "while" loop have identical behavior in all cases.

7. **Write a C program to check whether a given integer is a palindrome number or not.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381-382]]*

8. **What can be used to terminate for(;;)?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** break statement

9. **What can be used to terminate a for(;;) loop?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

10. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL 2023 nipu bhai mcq 47]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<=0 ) { --i;}  
   (d) do{++i;} while( --i<= 0) ;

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

12. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<= 0 ) { --i;}  
   (d) do{ ++i; while( --i<= 0);

13. **Consider int i=0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) for(;;){}  
   b) while ( ){}  
   c) while ( ++i<0) { --i;}  
   d) do {++i; while(--i<=0);

14. **Which keyword is used to skip the rest of a loop and carry on from the top of the loop again?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL 2023 nipu bhai mcq 42], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Break  
   b) resume  
   c) continue  
   d) skip

15. **How many times will the loop iterate?** *[NPCBL 2023 nipu bhai mcq 47], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   ```c
   for (i=0; i!= 11; i+=2)
   printf(" i= %d\n", i) ;
   ```

   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

16. **The ________ loop is especially useful when you process a menu selection?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*  
   a) while  
   b) do-while  
   c) for  
   d) switch

17. **Which of the following for loop statements is invalid?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) for (int x = 0; x <= 5; x += 2)  
   (b) for (int x = 10; x >= 2; --x)  
   (c) for (int x = 10; x <= 200; x = x * 3)  
   (d) for (int x = 10; x >= 0; x / 9)

18. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লেখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) break  
   B) switch  
   C) continue  
   D) if

19. **C programming language এ নিচের কোনটিকে “if” দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 42]*  
   (a) switch  
   (b) structure  
   (c) return  
   (d) for

20. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লিখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 45], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 73]*  
   (a) break  
   (b) switch  
   (c) continue  
   (d) if

21. **Which Control statement can be executed at least once?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) While  
   B) For  
   C) do-while  
   D) None of the above

22. **Which of the following cannot be checked in a switch-case statement?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Character  
   B) Integer  
   C) Float  
   D) None of above

23. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
   A) /*+-  
   B) *-/+  
   C) +-/*  
   D) /*+-  
   25. Consider the following code
   ```c
   #include<stdio.h>
   int main (int argc, char *argv[]){
   return 0;}
   ```
   What is the maximum length of character array argv in the above code? *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
   A) 0  
   B) 1  
   C) Undefined  
   D) -1  
   26. Which is the value of “d” after this line of code has been executed?  
   double d = Math.round(2.5+math.random()); *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
   A) 2  
   B) 2.5  
   C) 3  
   D) 4

24. **What are the final values of a and c in the following C statement? (initialize value a=2, c=1) c=c? c=2:a=0;** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) a=0, c=0  
   B) a=2, c=2  
   C) a=2, c=2  
   D) a=1, c=2

25. **What is an example of iteration in C?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 74], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) for  
   B) while  
   C) do-while  
   D) all of the above

26. **Which control statement can be executed at least once?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 75], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   A) While  
   B) for  
   C) do-while  
   D) All of the above

27. **Which of the following format is a correct format for declaration of function?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) return-type function-name (argument type);  
   B) return-type function-name (argument type) {}  
   C) return-type (argument type) function-name;  
   D) return-type {} function-name

28. **Which of the following doesn’t require an ‘&’ for the input in scanf ( ) ?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
   A) char name [10];  
   B) int name [10];  
   C) float name[10];  
   D) double name [10];

29. **Which of the following cannot be checked in a switch-case statement?** *[ICB Assistant Programmer 2017 nipu bhai mcq 75], [ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Character  
   (b) Integer  
   (c) Float  
   (d) None of the above

30. **Consider the following code**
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

31. **Which is the value of “d” after this line of code has been executed?**
    `double d = Math.round(2.5+math.random());` *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) 2  
    B) 2.5  
    C) 3  
    D) 4

32. **Which are the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) Keywords  
   B) Constant  
   C) volatile  
   D) Above all

33. **What does the continue statement do inside a loop?** *[49th Special BCS nipu bhai mcq 45], [49th Special BCS nipu bhai mcq 73], [nipu bhai mcq clouditorg exam], [49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) Exits the loop entirely  
   (b) Terminates the program  
   (c) Re-execute the loop twice  
   (d) Skip the rest of the current iteration and move to the next

34. **Which loop is an exit-controlled loop?** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) for loop  
   (b) while loop  
   (c) do while loop  
   (d) None of the above

## Data Types & Variables (24)

1. **Which of the following is a valid C variable name?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) 2 value  
   (b) total_marks  
   (c) float  
   (d) total-marks

2. **Which datatype stores whole numbers in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) float  
   খ) double  
   গ) char  
   ঘ) int

3. **Which one is a valid variable name in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) 2value  
   খ) int  
   গ) total-marks  
   ঘ) First-name

4. **A computer system needs to store 100 different symbols. In this case, how many bits of data is required for each symbol?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 7

5. **C কী ধরনের programming language?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Low level language  
   B) Mid-level language  
   C) High level language  
   D) None of these

6. **নিচের কোনটি C ভাষার Keyword নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 33]*  
   A) struct  
   B) int  
   C) star  
   D) float

7. **C programming language এ নিচের কোনটিকে "if" দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) switch  
   B) structure  
   C) return  
   D) for

8. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 74]*  
   (a) 10^32  
   (b) 2^32  
   (c) 2^32  
   (d) 2^31 - 1

9. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   a) 10^{32}  
   b) 2^{32}  
   c) 2^{32}-1  
   d) 2^{31}-1

10. **What is the minimum value that can be stored accurately in a 32-bit signed integer of C programming language?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) 0  
   b) -2^{31}  
   c) -2^{31}-1  
   d) -2^{32}

11. **C programming এ নিচের কোনটি Invalid variable name?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 33], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) Average  
   B) No#of-students  
   C) Xyz  
   D) y23z

12. **Which format specifier is used for typing double data?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)], [nipu bhai mcq 75]*  
   A) %f  
   B) %lf  
   C) %d  
   D) %s

13. **‘b’ এর ASCII value কত?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 33]*  
   (a) 66  
   (b) 98  
   (c) 3000  
   (d) 1

14. **Suppose a C program has floating constant 1.414, what's the best way to convert it as a float data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
    A) (float)1.414  
    B) float (1.414)  
    C) 1.414f or 1.414F  
    D) None of these  

15. **Consider the following variable declarations and definitions in C: (i) int var_9=1 (ii) int 9_var=2 (iii) int _=3. Choose the correct statement w.r.t above variables.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
    A) Both (i) and (ii) are valid  
    B) Only (i) is valid  
    C) Both (i) and (iii) are valid  
    D) All of these

16. **Which of the declaration is correct?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) int length  
   (b) char int  
   (c) int long  
   (d) float double

17. **Variable which use same name in whole program and in its all routines thus best classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) middle variable  
   B) default variable  
   C) local variable  
   D) global variable

18. **Which one of the following is not a valid identifier?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) _compact  
   B) compact  
   C) com-pact  
   D) com_pact  
   17. Consider the following code
   ```c
   #include<stdio.h>
   int main (int argc, char *argv[]){
   return 0;
   }
   ```
   What is the maximum length of character array argv in the above code? *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) 0  
   B) 1  
   C) Undefined  
   D) -1  
   18. Which is the value of “d” after this line of code has been executed?  
   double d=Math.round(2.5+Math.random()); *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) 2  
   B) 2.5  
   C) 3  
   D) 4

19. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) /*+-  
   B) *-/+  
   C) +-/*  
   D) /*+-

20. **Which of the following doesn't require an & for the input in scanf()?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 74]*  
   (a) char name[10];  
   (b) int name[10];  
   (c) float name[10];  
   (d) double name[10];

21. **Which one of the following is not a valid identifier?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   (a) _mysum  
   (b) mysun  
   (c) my-sun  
   (d) _my_sun

22. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*  
   A) floor ()  
   B) ceil ()  
   C) both A & B  
   D) None

23. **Hungarian notation is used to ________.** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) Design system manual  
   B) Design user manual  
   C) Define name of the variable  
   D) All

24. **Which of the following is not derived data type in C?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Function  
   b. Pointer  
   c. Enumeration  
   d. Array

## Arrays & Functions (19)

1. **c) একটি Array তে সংখ্যক n পুর্নসংখ্যা রয়েছে, সেখান থেকে সর্বোচ্চবার রয়েছে এমন সংখ্যা বের করার জন্য পছন্দমত ভাষায় কোড লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450-451]]*

2. **Which of the following correctly accesses the seventh element stored in arr, an array with 100 elements?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*  
   a) arr[6]  
   b) arr[7]  
   c) arr{6}  
   d) arr{7}

3. **The number of values a function can return at a time?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) 1  
   b) 2  
   c) 0  
   d) more than 2

4. **Which of the following do not return any value?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Constructor function  
   (খ) Friend function  
   (গ) In line Function  
   (ঘ) Member Functions

5. **Assuming an int is of 4 bytes, What is the size of “int array[15]”?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) 15  
   (খ) 19  
   (গ) 11  
   (ঘ) 60

6. **In C++, The library function exit() causes an exit from-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*  
   (ক) a block of statements  
   (খ) a loop in which it occurs  
   (গ) a function in which it occurs  
   (ঘ) a program in which it occurs

7. **Which of the following is correct to initialize arrays in C?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*  
   a. int array = (1, 2, 3, 4, 5)  
   b. int array = {1, 2, 3, 4, 5}  
   c. int array() = (1, 2, 3, 4, 5)  
   d. int array[5] = {1, 2, 3, 4, 5}

8. **What is the access methodology in array?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*  
   a. Sequential  
   b. Random  
   c. Rational  
   d. Stochastic

9. **An n*n array v is defined as follows: v[i, j]=i-j for all i, j; 1<=i<=n, 1<=j<=n, the sum of the element of array v is** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943], [nipu bhai mcq 100]*  
   A) 0  
   B) n-1  
   C) n^2-3n+2  
   D) n^2(n+1)/2

10. **When you pass array as an argument to a function, which actually gets passed?** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) Base address of the array  
   (b) The first element of the array  
   (c) Address of the first element of the array  
   (d) Address of the last element of the array

11. **int number [] = {10,20,30,40,50}; number[3] =?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 74]*  
   A) 10  
   B) 20  
   C) 30  
   D) 40

12. **What is the maximum length of the array argv in the following code?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*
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

13. **An array contains the following letters, Color = {E, L,E,C,T,I,O,N} The value of the variable, E = 3. Color [E] points to which value?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 74], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) E  
   (b) C  
   (c) T  
   (d) 1

14. **Two dimensional arrays are also called?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   A) table array  
   B) matrix array  
   C) both A and B  
   D) none of the above

15. **The smallest element of array index is called it-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1031], [nipu bhai mcq 126]*  
   A) Lower Bound  
   B) Upper Bound  
   C) Range  
   D) Extraction

16. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) Dynamic  
   B) const  
   C) a and b  
   D) none of the mentioned

17. **What is the length of character pointer in below code?** *[ICB Assistant Programmer 2017 nipu bhai mcq 75], [nipu bhai mcq clouditorg exam]*  
   ```c
   char *str = "Hello"; printf("%d",strlen(str));
   ```

   (a) 3  
   (b) 5  
   (c) 2  
   (d) undefined

18. **In C, if you pass an array as an argument to a function, what actually gets passed?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)], [nipu bhai mcq 723]*  
   a. Value of elements in array  
   b. First element of the array  
   c. Base address of the array  
   d. Address of the last element of the array

19. **Which one is correct to declare and initialize an array in C?** *[49th Special BCS nipu bhai mcq 52], [49th Special BCS nipu bhai mcq 73], [49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) int arr(5) = {1,2,3,4,5};  
   (b) int arr[5] = {1,2,3,4,5};  
   (c) int arr() = 1,2,3,4,5;  
   (d) Array arr(5) = {1,2,3,4,5};

## Operators & Expressions (19)

1. **Which operator is used for assignment in C/C++ programming language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [nipu bhai mcq clouditorg exam]*  
   ক) =  
   খ) ==  
   গ) !=  
   ঘ) <=

2. **What is the value of 5%2 in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) 0  
   খ) 1  
   গ) 2  
   ঘ) 2.5

3. **Which C operator below has a right to left associativity?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) \\*  
   (b) +  
   (c) ?  
   (d) =

4. **Which of the declaration is correct?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) int length;  
   B) char int  
   C) int long;  
   D) float double;

5. **What is the precedence of arithmetic operators (from highest to lowest)?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) %, +, /, *, -  
   B) +, -, %, *, /  
   C) %, +, -, *, /  
   D) %, *, /, +, -

6. **For a given integer, which of the following operators can be used to set and reset a particular bit respectively?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
   A) | and &  
   B) && and ||  
   C) & and |  
   D) || and &&

7. **Let x be an integer which can take a value of 0 or 1. The statement if (x==0) x=1; else x=0; is equivalent to which of the following?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013], [nipu bhai mcq 63]*  
   A) x=1+x  
   B) x=1-x  
   C) x=x-1  
   D) x=1%x

8. **int C = 10; System.out.println(C--); gives a output of ----** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 74]*  
   (a) 10  
   (b) 11  
   (c) 9  
   (d) 8

9. **What is the final values of a and c in the following C statement?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 75]*  
   ```c
   (initialize value a = 2,c = 1) c = c? a = 0:2;
   ```

   (a) a = 0,c = 0  
   (b) a = 2, c = 2  
   (c) a = 2,c = 2  
   (d) a = 1,c = 2

10. **What are the final values of a and c after the following C statement? (Initial values: a = 2, c = 1)** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*
   ```c
   int a = 2, c = 1;
   c = c ? a = 0 : 2;
   ```

   (a) a = 0, c = 0  
   (b) a = 2, c = 2  
   (c) a = 2, c = 2  
   (d) a = 1, c = 2

11. **Which of the following correctly shows the hierarchy of arithmetic operations in C?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025], [ICB Assistant Programmer 2017 nipu bhai mcq 1036]*  
   (a) / + * -  
   (b) * - / +  
   (c) + - / *  
   (d) / * + -

12. **What is not the kind of data type?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Logical  
   B) Text  
   C) Number  
   D) Currency

13. **Which keyword is used in C language?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) ing  
   B) for  
   C) select  
   D) href

14. **Which of the following will not increase the value of variable c by 1?** *[BREB 2016 nipu bhai mcq 75]*  
   (a) C++  
   (b) C = C + 1  
   (c) C + 1 >= C  
   (d) C += 1

15. **Which of the following will not increase the value of variable c by 1?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) c++  
   B) c = c + 1  
   C) c + 1 >= c  
   D) c += 1

16. **Which is logical operator?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [nipu bhai mcq 75], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) +  
   B) >=  
   C) AND  
   D) <<

17. **The escape sequence “\b” in C programming is -----** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) Backspace  
   B) Next Line  
   C) Tab  
   D) None of these

18. **Find out the error in following block of code: if (x=100) cout<<"x is 100";** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. 100 should be enclosed in quotations  
   b. There is no semicolon at the end of first line  
   c. Equals to operator mistake  
   d. Variable x should not be inside quotation

19. **Which of the following is not a logical operator?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. &  
   b. &&  
   c. ||  
   d. |

## Programming Concepts (12)

1. **Which symbol is used to end a statement in C/C++?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [nipu bhai mcq clouditorg exam]*  
   ক) :  
   খ) ;  
   গ) .  
   ঘ) ,

### Programming & OOP Concepts (11)

1. **Which of the following is used to restrict access to certain details of an object in OOP? [ OOP-এ কোনটি object-এর কিছু বিস্তারিত তথ্য অ্যাক্সেস সীমিত করতে ব্যবহৃত হয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 218]]*  
   (a) Polymorphism  
   (b) Inheritance  
   (c) Abstraction  
   (d) Encapsulation

2. **Which for loop has range of similar indexes of ‘i’ used in for(i=0; i<n; i++)?[ for(i=0; i<n; i++) লুপের সমান ইনডেক্স রেঞ্জ নিচের কোন লুপটিতে ব্যবহৃত হয়েছে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) for (i=n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i=0; i=0; i--)  
   (d) for (i=n-1; i>=0; i--)

3. **A collection of objects that use common structure and a common behavior is known as—[ একই কাঠামো এবং একই আচরণ ব্যবহার করে এমন অবজেক্টের সংগ্রহকে কী বলা হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

4. **In a doubly linked list, the number of pointers affected in insertion operation will be— [ ডাবলি লিঙ্কড লিস্টে ইনসারশন অপারেশনে কতটি পয়েন্টার প্রভাবিত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 347]]*  
   (A) 5  
   (B) 0  
   (C) 1  
   (D) None of these

5. **Who is known as the first computer programmer?** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 74]*  
   (a) Alan Turing  
   (b) Ada Lovelace  
   (c) Charles Baddage  
   (d) None of this

6. **Which of the following languages does not need any translation?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 24], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   (a) Machine language  
   (b) 4GL  
   (c) 3GL  
   (d) Assembly language

7. **C কি ধরনের programming language?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 32], [BPSC Assistant Programmer 2019 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam]*  
   (a) Low level language  
   (b) Mid-level language  
   (c) High level  
   (d) None

8. **Which one is a keyword in the C language?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   (a) img  
   (b) for  
   (c) Select  
   (d) Href

9. **Which of the following are keywords of a structured programming language such as C?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

10. **Which function is used to turn the value 9.87 into 10?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   (a) floor()  
   (b) ceil()  
   (c) both  
   (d) None

11. **_______is used in C to write a single character to a file.** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) fputs()  
   (b) fprintf()  
   (c) fputc()  
   (d) fwrite()

## Pointers & Memory Allocation (12)

1. **Which C function releases dynamically allocated memory?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) malloc()  
   (b) calloc()  
   (c) realloc()  
   (d) free()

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

3. **Which one below declares a function pointer (f) pointing to a function taking an int and a float and returning a double?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) double \\*f (int, float)  
   (b) double (\\*f) (int, float)  
   (c) (\\*double) f (int, float)  
   (d) double f\\* (int, float)

4. **How will you declare an array (Arr) of four pointers to float?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) float Arr[4];  
   (b) (float) Arr[4];  
   (c) float \\*Arr[4];  
   (d) Ptr (float) Arr[4];

5. **Address stored in the pointer variable is of type-----** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73]*  
   (a) Integer  
   (b) Float  
   (c) Character  
   (d) Double

6. **Address stored in the pointer variable is of type ______** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Integer  
   b) Float  
   c) Character  
   d) Double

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

8. **Address variable রাখা যায় কোনটিতে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Break  
   B) Int  
   C) Pointer  
   D) Float

9. **C-programming এ address রাখার জন্য কোনটি সাধারণত ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 58], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 73]*  
   A) break  
   B) pointer  
   C) char  
   D) float

10. **What is the following declaration for? int (*a)[10];** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Pointer to an array of 10 integers  
   (b) Array of 10 function Pointers returning integer  
   (c) A pointer of to function returning an array to 10 integers  
   (d) Array of 10 integers pointers

11. **What is printed by the code below (the length of the string the character pointer points to)?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1035]*
   ```c
   char *str = "Hello";
   printf("%d", strlen(str));
   ```

   (a) 4  
   (b) 5  
   (c) 2  
   (d) undefined

12. **Which header file should be included to use functions like malloc() and calloc()?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. memory.h  
   b. stdlib.h  
   c. string.h  
   d. dos.h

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

2. **When a function is called more than one time that is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** This is known as function reusability or recursion or Idempotence

3. **When a function calls itself directly or indirectly, it is called?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

4. **What is the name of the technique in which a function uses multiple copies of itself?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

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

7. **An algorithm that calls itself directly or indirectly is known as?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   A) Sub Algorithm  
   B) Recursion  
   C) Polish Notation  
   D) Traversal algorithm

## Storage Classes & Scope (7)

1. **Which of the following is not a storage class specifier in C?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) auto  
   (B) register  
   (C) static  
   (D) extern  
   (E) volatile

2. **In C, static storage class cannot be used with:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Global variabl  
   (B) Function parameter  
   (C) Function name  
   (D) Local variable

3. **Which of the following storage classes have global visibility in C/C++?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Auto  
   (B) Extern  
   (C) Static  
   (D) Register

4. **Which of the following is not a storage class specifier in C? [ নিচের কোনটি C ল্যাঙ্গুয়েজে স্টোরেজ ক্লাস নয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 348]]*  
   (A) auto  
   (B) register  
   (C) static  
   (D) extern (E) volatile

5. **In C, static storage class cannot be used with: [ C-তে static কীওয়ার্ডটি নিচের কোনটির সাথে ব্যবহার করা যায় না? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Global variable  
   (B) Function parameter  
   (C) Function name  
   (D) Local variable

6. **Which of the following storage classes have global visibility in C/C++? [ কোন স্টোরেজ ক্লাসের গ্লোবাল ভিজিবিলিটি (দৃশ্যমানতা) আছে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Auto  
   (B) Extern  
   (C) Static  
   (D) Register

7. **In C, to retain the values of variables between function calls, we should use:** *[49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) auto  
   (b) extern  
   (c) static  
   (d) register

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

2. **In a flowchart, a diamond generally stands for -----------------------** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Start/End  
   (b) Decision  
   (c) Processing  
   (d) Input / output
