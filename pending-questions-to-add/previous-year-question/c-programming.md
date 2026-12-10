<!-- TOC START -->
**Table of Contents** — 10 subtopics · 111 questions

MCQ **previous-year questions** for **C Programming**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Operators & Expressions (21)](#operators--expressions-21)
- [Data Types & Variables (17)](#data-types--variables-17)
- [Control Statements & Loops (17)](#control-statements--loops-17)
- [Storage Classes & Scope (15)](#storage-classes--scope-15)
- [Pointers & Memory Allocation (13)](#pointers--memory-allocation-13)
- [Programming Concepts (13)](#programming-concepts-13)
- [Arrays & Functions (6)](#arrays--functions-6)
- [Recursion (6)](#recursion-6)
- [Flowcharts & Algorithms (2)](#flowcharts--algorithms-2)
- [Output Tracing (1)](#output-tracing-1)

<!-- TOC END -->

---

## Operators & Expressions (21)

1. **Find the output of the following code snippet:** *[49th Special BCS (Computer Science) nipu bhai mcq 847]*  
   ```c
   #include<stdio.h>
   #define MULTIPLY(a,b) a/b int main()
   {
   int x = 5, y = 2, result;
   result = MULTIPLY(y + x, y + x); printf("%d", result);
   return 0;
   }
   ```

   (a) 1  
   (b) 7  
   (c) 9  
   (d) Runtime error

   answer: c — 9  
   explanation: Here, Macro- #define MULTIPLY(a,b) a/b Macro Call- result = MULTIPLY(y + x, y + x); = y + x/y + x = 2 + 5/2 + 5 = 2 + 2 + 5 = 9. Macro parameters work as a placeholder, they're just text substitution, not real values being computed and passed. Basic syntax of macro parameters - #define NAME(param1, param2) some_expression_using_param1_and_param2 \*\*Example:\*\* #define SQUARE(x) x\\\*x Here, MULTIPLY(a,b) = MULTIPLY(y + x, y + x); # a substituted by y + x also b substituted by y + x So, MULTIPLY(y + x, y + x) = y + x/y + x = 2 + 5/2 + 5 = 2 + 2 + 5 = 9 ## 49ᵗʰ Special BCS-2025 — Information and Communication Technology (281) — Exam: 10.10.2025

2. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 904]*
   ```c
   int main() {
       int x = 20, y = 10, z = 5;
       printf("%d", x > y > z);
       return 0;
   }
   ```

   (a) 20  
   (b) 10  
   (c) 0  
   (d) 1

   answer: c — 0  
   explanation: The relational operator `>` is evaluated left to right, so `x > y > z` means `(x > y) > z`.

   - `x > y` → `20 > 10` is true → **1**.
   - `1 > z` → `1 > 5` is false → **0**.

   So `printf` prints **0**.

3. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 907]*
   ```c
   int main() {
       int i = 11, j = 3;
       printf("%d\n", i | j);
       return 0;
   }
   ```

   (a) 11  
   (b) 12  
   (c) 13  
   (d) 14

   answer: a — 11  
   explanation: `i | j` is a bitwise OR: a result bit is 1 if either bit is 1.

   - i = 11 = `1011`
   - j = 3 = `0011`
   - `1011 | 0011` = `1011` = **11**

4. **Suppose Y is an integer variable whose value is either 0 or 1. Which of the following is equivalent to the statement `if (Y == 0) Y = 1; else Y = 0;`?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 948]*  
   (a) Y = 1 + Y  
   (b) Y = 1 - Y  
   (c) Y = Y - 1  
   (d) Y = 1 % Y

   answer: b — Y = 1 - Y  
   explanation: `Y = 1 - Y` swaps 0 and 1:

   - If Y = 0, then Y = 1 − 0 = 1.
   - If Y = 1, then Y = 1 − 1 = 0.

   1 + Y gives 1 or 2, Y − 1 gives −1 or 0, and 1 % Y divides by zero when Y = 0.

5. **Find the output:** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*
   ```c
   int a = 10, c, b;
   c = (a = 99) ? b = 11 : 20;
   printf("%d %d", a, c);
   ```

   (a) 11 99  
   (b) 99 11  
   (c) 20 11  
   (d) 99 20

   answer: b — 99 11  
   explanation: The line parses as `c = ((a = 99) ? (b = 11) : 20);`.

   - `a = 99` sets `a` to 99; its value 99 is non-zero, so the condition is true.
   - The true branch `b = 11` runs; its value is 11, so `c = 11`.
   - `printf` prints `a` and `c`: **99 11**.

6. **What will be the output of the following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*
   ```c
   int x = 5, y = 5, z = 5;
   printf("%d", ++z + y - 1 - y + z + x++);
   ```

   (a) 15  
   (b) 17  
   (c) 16  
   (d) 19

   answer: c — 16  
   explanation: Evaluate left to right with x = y = z = 5:

   - `++z` → z becomes 6, value 6
   - `+ y` → 6 + 5 = 11
   - `- 1` → 10
   - `- y` → 10 − 5 = 5
   - `+ z` → z is now 6, so 5 + 6 = 11
   - `+ x++` → uses 5 (x becomes 6 afterwards), so 11 + 5 = **16**

   Strictly, modifying `z` and reading it again in the same expression is undefined behaviour in C, but common compilers (and the exam) give 16.

7. **Find the correct output.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957]*
   ```c
   int a = 10, b = 20;
   a ^= b; b ^= a; a ^= b;
   printf("%d %d", a, b);
   ```

   (a) 20 30  
   (b) 10 30  
   (c) 20 10  
   (d) Garbage value

   answer: c — 20 10  
   explanation: This is the XOR swap trick. `^` is bitwise XOR, and x ^ x = 0, x ^ 0 = x.

   - `a ^= b;` → a = 10 ^ 20
   - `b ^= a;` → b = 20 ^ (10 ^ 20) = 10
   - `a ^= b;` → a = (10 ^ 20) ^ 10 = 20

   So a and b are swapped and the output is **20 10**.

8. **Suppose Y is an integer variable whose value is either 0 or 1. Which of the following is equivalent to the statement `if (Y == 0) Y = 1; else Y = 0;`?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) Y = 1+Y  
   (b) Y = 1-Y  
   (c) Y = Y-1  
   (d) Y = 1%Y

   answer: b — Y = 1-Y  
   explanation: The statement simply flips Y between 0 and 1. Check `Y = 1 - Y`:

   - If Y = 0 → Y = 1 − 0 = **1**
   - If Y = 1 → Y = 1 − 1 = **0**

   That is exactly the same result. `1 + Y` gives 1 or 2, `Y - 1` gives −1 or 0, and `1 % Y` divides by zero when Y = 0.

9. **Find the correct output-** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*
   ```c
   int a = 10, b = 20;
   a ^= b; b ^= a; a ^= b;
   printf("%d%d", a, b);
   ```

   (a) 10 20  
   (b) 10 30  
   (c) 20 10  
   (d) Garbage Value

   answer: c — 20 10  
   explanation: This is the XOR swap trick. With a = 10 (01010) and b = 20 (10100):

   - `a ^= b;` gives a = 10 ^ 20 = 30
   - `b ^= a;` gives b = 20 ^ 30 = 10
   - `a ^= b;` gives a = 30 ^ 10 = 20

   The values are swapped, so a = 20 and b = 10, printed as 20 followed by 10 (option c).

10. **Suppose Y is an integer variable whose value is either 0 or 1. Which of the following is equivalent to: if (Y == 0) Y = 1; else Y = 0;?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*  
   (a) Y = 1 + Y  
   (b) Y = 1 - Y  
   (c) Y = Y - 1  
   (d) Y = 1 % Y

   answer: b — Y = 1 - Y  
   explanation: The statement just flips Y between 0 and 1. With Y = 1 − Y: if Y = 0 then Y becomes 1, and if Y = 1 then Y becomes 0. Option (a) gives 1 or 2, (c) gives −1 or 0, and (d) divides by zero when Y = 0.

11. **Find the output-** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*
   ```c
   int a = 10, c, b;
   c = (a = 99) ? b = 11 : 20;
   printf("%d %d", a, c);
   ```

   (a) 11, 99  
   (b) 99, 11  
   (c) 20, 11  
   (d) 99, 20

   answer: b — 99, 11  
   explanation: `(a = 99)` is an assignment, not a comparison. It stores 99 in a and its value is 99, which is non-zero, so the condition is true. The conditional operator then evaluates `b = 11`, whose value 11 is assigned to c.

   So a = 99 and c = 11, and the output is 99 11.

12. **What will be the output of the following code?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*
   ```c
   int x = 5, y = 5, z = 5;
   printf("%d", ++z + y - 1 - y + z + x++);
   ```

   (a) 15  
   (b) 17  
   (c) 16  
   (d) 19

   answer: c — 16  
   explanation: Start with x = 5, y = 5, z = 5 and evaluate left to right:

   - `++z` makes z = 6 and gives 6
   - `+ y - 1 - y` adds 5 − 1 − 5 = −1, so the total is 5
   - `+ z` adds 6, so the total is 11
   - `+ x++` adds 5 (post-increment uses the old value), so the total is 16

   Output: 16. (Strictly, modifying z with `++z` and reading z again in the same expression is undefined behaviour in C, but common compilers such as GCC print 16, which is the expected answer.)

13. **Which is the correct output?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*
   ```c
   int i = 4;
   printf("%d%d", ++i, i++);
   printf("%d", i++);
   ```

   (a) 4 5 6  
   (b) 5 7 8  
   (c) 6 4 6  
   (d) 4 5 7

   answer: c — 6 4 6  
   explanation: Modifying i twice in the same `printf` call is undefined behaviour in C, but the expected answer follows what GCC does: it evaluates function arguments from right to left.

   - `i++` (right argument) passes 4, then i becomes 5
   - `++i` (left argument) makes i = 6 and passes 6
   - the first `printf` prints 6 and 4
   - the second `printf("%d", i++)` prints 6, then i becomes 7

   So the output is 6 4 6.

14. **What is the precedence of arithmetic operators (from highest to lowest)?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) %, +, /, *, -  
   (b) +, -, %, *, /  
   (c) %, +, -, *, /  
   (d) %, *, /, +, -

   answer: d — %, *, /, +, -  
   explanation: In C, the multiplicative operators `*`, `/` and `%` share the same higher precedence level (evaluated left to right), and the additive operators `+` and `-` share a lower level. So the order from highest to lowest is **%, *, / then +, -**.

15. **For a given integer, which of the following operators can be used to set and reset a particular bit respectively?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
   (a) | and &  
   (b) && and ||  
   (c) & and |  
   (d) || and &&

   answer: a — | and &  
   explanation: The bitwise OR operator `|` is used to **set** a bit: `x = x | (1 << k)` makes bit k equal to 1. The bitwise AND operator `&` with an inverted mask is used to **reset** (clear) a bit: `x = x & ~(1 << k)` makes bit k equal to 0. `&&` and `||` are logical operators; they only give TRUE or FALSE and cannot change individual bits. (`&` can also be used to check whether a bit is set.)

16. **Let x be an integer which can take a value of 0 or 1. The statement `if (x == 0) x = 1; else x = 0;` is equivalent to which of the following?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
   (a) x = 1 + x  
   (b) x = 1 - x  
   (c) x = x - 1  
   (d) x = 1 % x

   answer: b — x = 1 - x  
   explanation: The statement simply flips x between 0 and 1. Check `x = 1 - x`: if x = 0, then x becomes 1 - 0 = 1; if x = 1, then x becomes 1 - 1 = 0. That matches. `1 + x` gives 2 when x = 1, `x - 1` gives -1 when x = 0, and `1 % x` divides by zero when x = 0.

17. **What are the final values of a and c after the following C statement? (Initial values: a = 2, c = 1)** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*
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

18. **Which of the following correctly shows the hierarchy of arithmetic operations in C?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   (a) / + * -  
   (b) * - / +  
   (c) + - / *  
   (d) / * + -

   answer: d — / * + -  
   explanation: In C, `*`, `/` and `%` have higher precedence than `+` and `-`. So the multiplicative operators come first and the additive ones after, which only option (d) `/ * + -` shows (`/` and `*` share one level, `+` and `-` share the next). C has no exponent operator.

19. **Which of the following correctly shows the hierarchy of arithmetic operations in C?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1036]*  
   (a) / + * -  
   (b) * - / +  
   (c) + - / *  
   (d) / * + -

   answer: d — / * + -  
   explanation: In C, `*`, `/` and `%` have **higher** precedence than `+` and `-`; operators of the same level are evaluated left to right. Only option (d) puts both `/` and `*` before `+` and `-`.

   **Example:** `a = 3*2/2+2/2+6-1+5/8`

   ```
   a = 3*2/2 + 2/2 + 6 - 1 + 5/8
   a = 6/2 + 2/2 + 6 - 1 + 5/8     operation: *
   a = 3 + 2/2 + 6 - 1 + 5/8       operation: /
   a = 3 + 1 + 6 - 1 + 5/8         operation: /
   a = 3 + 1 + 6 - 1 + 0           operation: /  (integer division)
   a = 4 + 6 - 1 + 0               operation: +
   a = 10 - 1 + 0                  operation: +
   a = 9 + 0                       operation: -
   a = 9                           operation: +
   ```

20. **Which of the following will not increase the value of variable c by 1?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   (a) c++  
   (b) c = c + 1  
   (c) c + 1 >= c  
   (d) c += 1

   answer: c — c + 1 >= c  
   explanation: `c++`, `c = c + 1` and `c += 1` all add 1 to `c` and store it back (with `c++` the old value is used first, then `c` is incremented). But `c + 1 >= c` is only a **comparison**: it computes a true/false result and never assigns anything to `c`, so the value of `c` does not change.

21. **Which is a logical operator?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   (a) +  
   (b) >=  
   (c) AND  
   (d) <<

   answer: c — AND  
   explanation: There are three logical operators in programming: **AND, OR and NOT** (in C written `&&`, `||`, `!`). `+` is an arithmetic operator, `>=` is a relational (comparison) operator, and `<<` is the bitwise left-shift operator.

## Data Types & Variables (17)

1. **Which one of the following policies was formulated by the European Union?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) The New Deal  
   (b) The Belt and Road Initia  
   (c) The Marshall Plan  
   (d) The Green Deal

   answer: d — The Green Deal  
   explanation: The European Green Deal is the EU's policy package for cutting net greenhouse gas emissions to zero by 2050. The New Deal was American, the Marshall Plan was American aid to Europe, and the Belt and Road Initiative is China's.

2. **Which keyword is used to include classes from another package?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) include  
   (b) import  
   (c) using  
   (d) package

   answer: b — import  
   explanation: a include → C/C++-এ header file include করতে ব্যবহৃত হয়; Java-তে নয়। (b) import → অন্য package-এর class/interface ব্যবহার করার জন্য আনা হয়। (c) using → C#-এ namespace বা C++-এ namespace ব্যবহারে দেখা যায়; Java-তে নয়। (d) package → কোনো class কোন package-এর অন্তর্ভুক্ত তা declare করে।

3. **What is the output for the following C code segment?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   ```c
   int i;
   if ( printf ("0") ) i = 5;
   else  i = 3;
   printf("%d", i);
   ```

   (a) 3  
   (b) 5  
   (c) 03  
   (d) 05

   answer: d — 05  
   explanation: printf returns the number of characters it printed, so printf("0") prints 0 and returns 1, which counts as true — therefore i = 5. The program's output is the 0 from inside the condition followed by the 5, that is 05.

4. **What is the output of the following C code?** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   ```c
   int main(){
   int arr[5] = {1,2,3,4,5};
   int *p = (arr + 2); printf("%d", p[-1]); return 0;
   }
   ```

   (a) 2  
   (b) 3  
   (c) undefined behaviour  
   (d) Compilation error

   answer: a — 2  
   explanation: | 1 | 2 | 3 | 4 | 5 | |---|---|---|---|---| | 0 | 1 | 2 | 3 | 4 | int arr[5] = {1,2,3,4,5}; Elements are: arr[0] = 1, arr[1] = 2, arr[2] = 3, arr[3] = 4, arr[4] = 5 Now, int \\*p = (arr + 2); This means p points to arr[2], which is the value 3. Now the statement: p[-1] In C, p[i] is equivalent to \\*(p + i). So, p[-1] = \\*(p - 1) and (p - 1) points to arr[1] and arr[1] = 2 Therefore, Output: 2

5. **Which one below declares a function pointer (f) pointing to a function taking an int and a float and returning a double?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) double \\*f (int, float)  
   (b) double (\\*f) (int, float)  
   (c) (\\*double) f (int, float)  
   (d) double f\\* (int, float)

   answer: b — double (\\*f) (int, float)  
   explanation: ```c double (\*f)(int, float); ``` Break it down: - double → function returns a double - (\\*f) → f is a pointer - (int, float) → points to a function that takes \*\*int\*\* and \*\*float\*\* as parameters So: ```c double (\*f) (int, float) ``` \*\*Important difference:\*\* ```c double \*f(int, float); ``` This means \*\*f is a function returning a pointer to double\*\*, NOT a function pointer.

6. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 906]*
   ```c
   int main() {
       int x = 107;
       char y = 'Q';
       printf("%c %d", x, y);
       return 0;
   }
   ```

   (a) 107, Q  
   (b) k, 81  
   (c) k, Q  
   (d) Q, K

   answer: b — k, 81  
   explanation:

   - `%c` prints its argument as a character: x = 107, and ASCII 107 is **'k'**.
   - `%d` prints its argument as an integer: y = 'Q', whose ASCII value is **81**.

   So the output is `k 81`, which matches option (b).

7. **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955]*
   ```c
   printf("%d", sizeof(int));
   ```

   (a) 2  
   (b) 4  
   (c) 1  
   (d) 8

   answer: b — 4  
   explanation: `sizeof(int)` gives the number of bytes an `int` takes. On today's common 32-bit and 64-bit compilers (GCC, Clang, MSVC) an `int` is **4 bytes**, so the line prints `4`.

   ```c
   #include <stdio.h>

   int main() {
       int intType;
       float floatType;
       double doubleType;
       char charType;
       printf("Size of int: %zu bytes\n", sizeof(intType));
       printf("Size of float: %zu bytes\n", sizeof(floatType));
       printf("Size of double: %zu bytes\n", sizeof(doubleType));
       printf("Size of char: %zu byte\n", sizeof(charType));
       return 0;
   }
   ```

   | Type | Size |
   |---|---|
   | int | **4 bytes** |
   | float | 4 bytes |
   | double | 8 bytes |
   | char | 1 byte |

   The answer 2 is only true for old 16-bit compilers such as Turbo C.

8. **What is the maximum value that can be stored in a 32-bit signed integer in C?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   (a) $10^{32}$  
   (b) $2^{32}$  
   (c) $2^{31}$  
   (d) $2^{31}-1$

   answer: d — $2^{31}-1$  
   explanation: In a 32-bit signed integer one bit is used for the sign, leaving 31 bits for the value. In two's complement the range is $-2^{31}$ to $2^{31}-1$, so the maximum is **$2^{31}-1$ = 2,147,483,647**. $2^{31}$ itself does not fit, and $2^{32}$ is the count of all possible bit patterns.

9. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*
   ```c
   #include <stdio.h>
   int main() {
       float p = 10.5;
       int a = 5*p + 5.0;
       printf("%d\n", a);
       return 0;
   }
   ```

   (a) 57.500000  
   (b) 57  
   (c) 57.000000  
   (d) The program has errors and will not run

   answer: b — 57  
   explanation:

   - `5*p + 5.0` = 5 × 10.5 + 5.0 = **57.5** (a floating-point value).
   - It is stored in `int a`, so the fractional part is dropped: `a = 57`.
   - `printf("%d\n", a)` prints an integer, so the output is **57**.

   The outputs with decimals would need a `float` variable and `%f`.

10. **What is the minimum value that can be stored accurately in a 32-bit signed integer of the C programming language?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977]*  
   (a) 0  
   (b) $-2^{31}$  
   (c) $-2^{31}-1$  
   (d) $-2^{32}$

   answer: b — $-2^{31}$  
   explanation: The book marks (c), but $-2^{31}-1$ is one less than the smallest value that fits.

   An n-bit signed (two's complement) integer holds values from $-2^{n-1}$ to $2^{n-1}-1$. For n = 32 the range is $-2^{31}$ (= -2,147,483,648) to $2^{31}-1$ (= 2,147,483,647). So the minimum is $-2^{31}$; the "-1" belongs to the maximum, not the minimum.

11. **What will be the output of the given line?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*
   ```c
   printf("%d", sizeof(int));
   ```

   (a) 2  
   (b) 4  
   (c) 1  
   (d) 8

   answer: b — 4  
   explanation: On today's 32-bit and 64-bit compilers (GCC, Clang, MSVC), `int` is 4 bytes, so the line prints 4. (Old 16-bit compilers such as Turbo C used a 2-byte int, but the expected answer is 4.)

   Typical sizes on a 64-bit Linux system:

   - `sizeof(char)` = 1
   - `sizeof(short int)` = 2
   - `sizeof(int)`, `sizeof(unsigned int)`, `sizeof(float)` = 4
   - `sizeof(double)`, `sizeof(long long int)` = 8
   - `sizeof(long)` = 8 (it is 4 on Windows)

12. **What is the minimum value that can be stored accurately in a 32-bit signed integer in the C programming language?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   (a) 0  
   (b) $-2^{31}$  
   (c) $-2^{31}-1$  
   (d) $-2^{32}$

   answer: b — $-2^{31}$  
   explanation: The book marks (c), but the answer is (b). A **32-bit signed integer** uses two's complement, so its range is $-2^{31}$ to $2^{31} - 1$, that is -2,147,483,648 to 2,147,483,647. The minimum is $-2^{31}$. The value $-2^{31}-1$ is one less than that, so it does not fit.

13. **Suppose a C program has the floating constant 1.414. What is the best way to convert it to the float data type?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
   (a) (float) 1.414  
   (b) float(1.414)  
   (c) 1.414f or 1.414F  
   (d) None of these

   answer: c — 1.414f or 1.414F  
   explanation: In C, a floating constant such as `1.414` is of type `double` by default. Adding the suffix `f` or `F` (`1.414f`) makes it a `float` constant directly at compile time. A cast `(float)1.414` also works but first creates a `double` and then converts it, and `float(1.414)` is C++ function-style syntax, not valid C.

14. **Consider the following variable declarations and definitions in C. Choose the correct statement with respect to the above variables.** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*
   ```c
   i.   int var_9 = 1;
   ii.  int 9_var = 2;
   iii. int _ = 3;
   ```

   (a) Both i) and ii) are valid  
   (b) Only i) is valid  
   (c) Both i) and iii) are valid  
   (d) All of these

   answer: c — Both i) and iii) are valid  
   explanation: **Rules for naming an identifier in C:**

   - It may contain only letters, digits and the underscore `_`.
   - It must start with a letter or an underscore, never with a digit.
   - A keyword cannot be used as an identifier.
   - It can be long, but only the first 31 characters are guaranteed to be significant.

   So `var_9` is valid, `_` (a single underscore) is valid, but `9_var` is invalid because it starts with a digit.

15. **Which of the following declarations is correct?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) int length;  
   (b) char int;  
   (c) int long;  
   (d) float double;

   answer: a — int length;  
   explanation: `int length;` declares a variable named `length` of type `int`, and `length` is not a keyword, so it is valid. In the other options the "variable name" is a keyword (`int`, `long`, `double`), and keywords cannot be used as identifiers.

16. **Which one of the following is not a valid identifier?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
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

17. **Which of the following declarations is correct?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) int length;  
   (b) char int;  
   (c) int long;  
   (d) float double;

   answer: a — int length;  
   explanation: `int length;` declares a variable named `length` of type `int`, which is valid. In the others the second word is a keyword/data type (`int`, `long`, `double`), and a keyword cannot be used as a variable name.

## Control Statements & Loops (17)

1. **What does the 'continue' statement do inside a loop?** *[49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) exits the loop entirely  
   (b) terminates the program  
   (c) re-execute the loop twice  
   (d) skip the rest of the current iteration and move to the next

   answer: d — skip the rest of the current iteration and move to the next  
   explanation: Continue keyword is used to skip the rest of a loop and carry on from the top of the loop again. \*\*Example:\*\* ```c for(int i = 1; i <= 5; i + + ) { if(i == 3) continue; printf("%d ", i); } ``` Output: 1 2 4 5

2. **Find the output of the following program:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*
   ```cpp
   int main() {
       int x = 3, y = 2;
       if (x == 3)
           y = 2;
       else
           y = 3;
       cout << x << " " << y << endl;
       return 0;
   }
   ```

   (a) 3 3  
   (b) 3 2  
   (c) 2 3  
   (d) 3 1

   answer: b — 3 2  
   explanation: x = 3 and y = 2. The condition `x == 3` is true, so the `if` branch runs and sets y = 2; the `else` branch is skipped. x is never changed.

   The program prints **3 2**.

3. **Which for loop covers the same range of indexes of 'i' as for (i = 0; i < n; i++)?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) for (i = n; i > 0; i--)  
   (b) for (i = n; i >= 0; i--)  
   (c) for (i = n - 1; i > 0; i--)  
   (d) for (i = n - 1; i > -1; i--)

   answer: d — for (i = n - 1; i > -1; i--)  
   explanation: The loop `for (i = 0; i < n; i++)` visits the indexes 0, 1, …, n − 1.

   - (a) visits n down to 1: it includes n and misses 0.
   - (b) visits n down to 0: it includes the extra index n.
   - (c) visits n − 1 down to 1: it misses 0.
   - (d) starts at n − 1 and runs while i > −1, i.e. down to 0, so it visits exactly n − 1, …, 1, 0, the same range in reverse order.

4. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 905]*
   ```c
   int main() {
       double k = 0;
       for (k = 0.0; k < 3.0; k++)
           printf("muli");
       return 0;
   }
   ```

   (a) run time error  
   (b) muli is printed infinitely  
   (c) muli is printed twice  
   (d) muli is printed thrice

   answer: d — muli is printed thrice  
   explanation: A `double` can be used as a loop counter. The values 0.0, 1.0, 2.0 and 3.0 are stored exactly, so the comparison works normally:

   - k = 0.0 → print "muli"
   - k = 1.0 → print "muli"
   - k = 2.0 → print "muli"
   - k = 3.0 → `3.0 < 3.0` is false, the loop stops.

   So "muli" is printed **three times**.

5. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 905]*
   ```c
   int main() {
       int i, j, count;
       count = 0;
       for (i = 0; i < 5; i++) {
           for (j = 0; j < i; j++) {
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
   explanation: The inner loop runs i times for each value of i:

   - i = 0: inner loop runs 0 times → count = 0
   - i = 1: runs 1 time → count = 1
   - i = 2: runs 2 times → count = 3
   - i = 3: runs 3 times → count = 6
   - i = 4: runs 4 times → count = 10

   Total = 0 + 1 + 2 + 3 + 4 = **10**, so the program prints 10.

6. **What can be used to terminate a for(;;) loop?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: The `break` statement**

   `for(;;)` has no condition, so it is an infinite loop. The usual way to get out of it is a `break` statement inside the loop (normally inside an `if`). A `return` (to leave the whole function) or `exit()` would also stop it, but `break` is the standard answer.

7. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) for(;;) { }  
   (b) while( ) { }  
   (c) while(++i <= 0) { --i; }  
   (d) do { ++i; } while(--i <= 0);

   answer: c — while(++i <= 0) { --i; }  
   explanation: The book marks (d), but the correct answer is (c).

   Trace each one with i = 0:

   - **(a)** `for(;;)` has no condition, so it runs forever.
   - **(b)** `while( )` with an empty condition is not even valid C (compile error), so it is not a working finite loop.
   - **(c)** `++i` makes i = 1, and `1 <= 0` is false, so the loop body never runs and the loop **ends at once**. This is the loop that is not infinite.
   - **(d)** `++i` makes i = 1, then `--i` makes i = 0 and `0 <= 0` is true, so it repeats; every pass returns i to 0, so it **never stops**.

8. **What will be the output of the following C code fragment?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*
   ```c
   x = 0;
   while (x < 100)
       x += 2;
   printf("%d", x);
   ```

   (a) 99  
   (b) 100  
   (c) 101  
   (d) 98

   answer: b — 100  
   explanation: x starts at 0 and increases by 2: 0, 2, 4, …, 96, 98. When x = 98, `98 < 100` is true, so x becomes 100. Now `100 < 100` is false and the loop stops. The print statement then shows **100**.

9. **Which keyword is used to skip the rest of a loop and carry on from the top of the loop again?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) Break  
   (b) resume  
   (c) continue  
   (d) skip

   answer: c — continue  
   explanation: `continue` skips the remaining statements of the current iteration and jumps to the next iteration (the condition check). `break` leaves the loop completely, and `resume` / `skip` are not C keywords.

10. **How many times will the loop iterate?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*
   ```c
   for (i = 0; i != 11; i += 2)
       printf(" i= %d\n", i);
   ```

   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: d — infinite  
   explanation: i takes only even values: 0, 2, 4, …, 10, 12, 14, … It jumps from 10 to 12 and **never equals 11**, so the condition `i != 11` is always true and the loop runs an **infinite** number of times.

11. **Which loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*  
   (a) for (int x = 10; x <= 5; x += 2)  
   (b) for (int x = 10; x >= 2; --x)  
   (c) for (int x = 10; x < 200; x = 3*x)  
   (d) for (int x = 10; x >= 0; x/9)

   answer: d — for (int x = 10; x >= 0; x/9)  
   explanation: In (d) the update part `x/9` only calculates a value; it never changes `x`. So `x` stays 10, the condition `x >= 0` is always true, and the loop never ends. The others change `x` correctly: (a) runs zero times, (b) counts down to 2, and (c) multiplies 10 → 30 → 90 → 270 and stops.

12. **What will be the output of this C program?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*
   ```c
   #include <stdio.h>
   int main() {
       int i = 1;
       do {
           printf("%d-", i++);
       } while (i <= 0);
       return 0;
   }
   ```

   (a) 1-2-  
   (b) 1-  
   (c) No Output  
   (d) The program will cause an infinite loop and has to be stopped manually

   answer: b — 1-  
   explanation: A `do-while` loop always runs its body at least once, because the condition is checked at the end.

   - First pass: `printf` prints `1-`, then `i++` makes `i = 2`.
   - Condition check: `2 <= 0` is false, so the loop stops.

   So the output is **1-**. There is no infinite loop because the condition is false on the very first check.

13. **Which of the following for loop statements is invalid?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) for (int x = 0; x <= 5; x += 2)  
   (b) for (int x = 10; x >= 2; --x)  
   (c) for (int x = 10; x <= 200; x = x * 3)  
   (d) for (int x = 10; x >= 0; x / 9)

   answer: d — for (int x = 10; x >= 0; x / 9)  
   explanation: A for loop has three parts: initialization; condition; update. The update part should change the loop variable.

   In option (d) the update is `x / 9`. It computes a value but never stores it, so x stays 10 and the condition `x >= 0` is always true. Java rejects `x / 9` as "not a statement", and in C it is a useless expression that makes the loop infinite. Options (a), (b) and (c) all update x properly.

14. **What is an example of iteration in C?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   (a) for  
   (b) while  
   (c) do-while  
   (d) All of the above

   answer: d — All of the above  
   explanation: Iteration means repeating a block of code. C has three loop (iteration) statements: `for`, `while` and `do-while`. So all of the given options are examples of iteration.

15. **Which control statement is executed at least once?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) while  
   (b) for  
   (c) do-while  
   (d) All of the above

   answer: c — do-while  
   explanation: `for` and `while` check the condition before running the body, so if the condition is false at the start, the body never runs. **do-while** runs the body first and checks the condition after, so it always runs at least once.

16. **Which control statement is executed at least once?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   (a) while  
   (b) for  
   (c) do-while  
   (d) All of the above

   answer: c — do-while  
   explanation: `for` and `while` loops check the condition **before** the body, so if the condition is false at the start the body never runs. A `do-while` loop checks the condition **after** the body, so the body always runs at least once.

17. **Which of the following cannot be checked in a switch-case statement?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Character  
   (b) Integer  
   (c) Float  
   (d) None of the above

   answer: c — Float  
   explanation: A `case` label in C must be an integer constant expression; `char` works because characters are stored as integers. A `float` is not allowed, because floating-point values are not exact (2.3 may be stored as 2.2999999), so matching an exact case would be unreliable.

## Storage Classes & Scope (15)

1. **Virtually memory হিসেবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 570]*  
   (a) Cache  
   (b) CPU Register  
   (c) CD-ROM  
   (d) Hard Disk

   answer: d — Hard Disk  
   explanation: Virtual memory extends RAM with space on the hard disk, where pages are swapped out and back in as needed. Cache and CPU registers are smaller and faster than RAM, not extensions of it.

2. **What is correct about the static data member of a class?** *[nipu bhai mcq 747]*  
   (a) A static member function can access only static data members of a class.  
   (b) A static data member is shared among all the object of the class.  
   (c) A static data member can be accessed directly from main().  
   (d) Both A and B.

   answer: d — Both A and B.  
   explanation: A static data member belongs to the class, not to any object, so a single copy is shared by every object of the class. And a static member function can use only static members, since it has no object (no `this`) to work with — so both statements are correct.

3. **Which memory is difficult to interface with processor ?** *[nipu bhai mcq 750]*  
   (a) Static memory  
   (b) Dynamic memory  
   (c) ROM  
   (d) None of these

   answer: b — Dynamic memory  
   explanation: Dynamic memory refreshes periodically so due to refreshment it is difficult to interface it. So answer is 'B'.

4. **In comparison with static RAM memory, the dynamic RAM memory has** *[nipu bhai mcq 750]*  
   (a) Lower bit density and higher power consumption  
   (b) Higher bit density and low power consumption  
   (c) Lower bit density and lower power consumption  
   (d) None of these

   answer: b — Higher bit density and low power consumption  
   explanation: A DRAM cell is one transistor and one capacitor, while an SRAM cell needs about six transistors, so DRAM packs far more bits in the same area (higher bit density) and uses less power per bit. The price is that DRAM must be refreshed constantly.

5. **Disadvantage of dynamic RAM over static RAM is** *[nipu bhai mcq 751]*  
   (a) Higher power consumption  
   (b) Variable speed  
   (c) Need to refresh the capacitor charge every once in two milliseconds  
   (d) Lower Packing density

   answer: c — Need to refresh the capacitor charge every once in two milliseconds  
   explanation: Each DRAM cell keeps its bit as a charge on a tiny capacitor, and that charge leaks away, so every cell has to be refreshed hundreds of times a second by extra circuitry. Static RAM uses flip-flops, which hold their state as long as the power is on and need no refresh.

6. **Which of the following is the internal memory of the system (computer) ?** *[nipu bhai mcq 751]*  
   (a) CPU register  
   (b) Cache  
   (c) Main memory  
   (d) All of these

   answer: d — All of these  
   explanation: Internal memory means the storage inside the machine that the CPU can reach directly: the CPU registers, the cache and the main memory. Disks and other external media are secondary storage, not internal memory.

7. **An advantage of memory interfacing is that** *[nipu bhai mcq 751]*  
   (a) A large memory is obtained  
   (b) Effective speed of the memory is increased  
   (c) The cost of the memory is reduced  
   (d) A volatile memory is obtained

   answer: b — Effective speed of the memory is increased  
   explanation: Memory interfacing arranges several memory chips (and levels such as cache) so that the processor is served without waiting, which raises the effective speed of the memory system as the CPU sees it.

8. **Data warehouse is** *[nipu bhai mcq 754]*  
   (a) The actual discovery phase of a knowledge discovery process  
   (b) The stage of selecting the right data for a KDD process  
   (c) A subject-oriented integrated time variant non-volatile collection of data in support of management  
   (d) None of these

   answer: c — A subject-oriented integrated time variant non-volatile collection of data in support of management  
   explanation: A data warehouse is a subject-oriented, integrated, time-variant and non-volatile collection of data built to support management decisions — that is Inmon's classic definition.

9. **Testing which performed first is ---** *[nipu bhai mcq 756]*  
   (a) Dynamic testing  
   (b) Black box testing  
   (c) White box testing  
   (d) Static testing

   answer: d — Static testing  
   explanation: Static testing — reviews, walkthroughs and inspections of the documents and the code — can be done before the program is even runnable, so it comes first. Dynamic testing needs working code to execute.

10. **Which of the following is the fastest storage location?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) L2 cache  
   (b) CPU register  
   (c) RAM  
   (d) Hard disk

   answer: b — CPU register  
   explanation: CPU registers are the fastest because they are built directly inside the CPU core, allowing the processor to access data almost instantaneously. The complete speed hierarchy from fastest to slowest is exactly as follows: Registers > L1 Cache > L2 Cache > L3 Cache > RAM (Main Memory) > Secondary Storage (Hard disk/SSD).

11. **Which type of memory is commonly used to store firmware such as the BIOS?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

   answer: c — ROM  
   explanation: (a) RAM → Temporary data/program running অবস্থায় store করে; power off হলে data হারায়। (b) Cache → CPU-এর frequently used data/instructions দ্রুত access করার জন্য রাখে। (c) ROM → Firmware যেমন BIOS traditionally store করার জন্য ব্যবহৃত হয়। (d) Register → CPU-এর ভিতরে খুব অল্প পরিমাণে temporary data/instruction store করে।

12. **Which of the following memories is the fastest?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Hard Disk  
   (b) RAM  
   (c) Register  
   (d) Cache

   answer: c — Register  
   explanation: a Hard Disk – স্থায়ীভাবে Data/Files সংরক্ষণ করে; সবচেয়ে ধীর। (b) RAM – বর্তমানে চলমান Program ও Data সাময়িকভাবে রাখে। (c) Register – CPU-এর ভিতরে থাকে এবং সবচেয়ে দ্রুতগতির Memory। (d) Cache – CPU-এর কাছাকাছি থাকা দ্রুতগতির Memory; Register-এর চেয়ে ধীর।

13. **_____ acts as an active component in a circuit.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) Register  
   (b) Transistor  
   (c) Inductor  
   (d) Capacitor

   answer: b — Transistor  
   explanation: A transistor acts as an active component in a circuit because it can amplify signals and control current. ▪ Transistor → Active component ▪ Inductor → Passive component ▪ Capacitor → Passive component ▪ Register → Digital storage component ## Officer IT-2026 Preliminary Exam Marks:100

14. **The memory that is allocated for any object is** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) Cache  
   (b) HDD  
   (c) ROM  
   (d) RAM

   answer: d — RAM  
   explanation: Cache: Fast memory used by CPU, not for object storage. HDD: Permanent storage, not directly used for object allocation. ROM: Read-only memory, cannot be used for object storage. RAM: Volatile memory where objects are allocated during program execution.

15. **A variable which uses the same name in the whole program and in all its routines is best classified as** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   (a) middle variable  
   (b) default variable  
   (c) local variable  
   (d) global variable

   answer: d — global variable  
   explanation: In programming, a **global variable** has global scope: it is visible (and can be used) everywhere in the program, in every function, unless a local variable with the same name hides it. The set of all global variables is called the global state. A **local variable**, in contrast, exists only inside the function or block where it is declared.

   **Example:**

   ```c
   int a = 4;
   int b = 5;

   int add() {
       return a + b;
   }
   ```

   Here `a` and `b` are global, so `add()` can use them without receiving them as parameters.

## Pointers & Memory Allocation (13)

1. **Which of the following statements is correct?** *[nipu bhai mcq 746]*  
   (a) Base class pointer cannot point to derived class.  
   (b) Derived class pointer cannot point to base class.  
   (c) Pointers to derived classes cannot be created.  
   (d) Pointer to base class cannot be created.

   answer: b — Derived class pointer cannot point to base class.  
   explanation: A base class pointer may legally point to a derived class object, since every derived object “is a” base object. The reverse is not allowed: a derived class pointer cannot point to a base class object, because the base object lacks the derived part.

2. **Which of the following is correct about class and structure?** *[nipu bhai mcq 746]*  
   (a) class can have member functions while structure cannot.  
   (b) class data members are public by default while that of structure are private.  
   (c) Pointer to structure or classes cannot be declared.  
   (d) class data members are private by default while that of structure are public by default.

   answer: d — class data members are private by default while that of structure are public by default.  
   explanation: The only real difference between a class and a struct in C++ is the default access: members of a class are private by default, while members of a struct are public by default. Both can have member functions and both can be pointed to.

3. **Which C function releases dynamically allocated memory?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) malloc()  
   (b) calloc()  
   (c) realloc()  
   (d) free()

   answer: d — free()  
   explanation: free(): Releases dynamically allocated memory. malloc(): Allocates a block of memory dynamically. calloc(): Allocates memory for multiple elements and initializes it to zero. realloc(): Changes the size of a previously allocated memory block.

4. **Which Java keyword is used to allocate memory and create a new object?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) class  
   (b) new  
   (c) delete  
   (d) malloc

   answer: b — new  
   explanation: a class → একটি class declare/define করতে ব্যবহৃত হয়। (b) new → নতুন object তৈরি করে এবং memory allocate করে। (c) delete → Java-তে object delete করার জন্য delete keyword নেই। (d) malloc → C/C++-এ dynamic memory allocation-এর জন্য ব্যবহৃত হয়; Java-তে নয়।

5. **Find the output of the following program:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*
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
   explanation:

   - x = 5.
   - `&x` passes the **address of** x to `fun()`, so `p` points to x.
   - `*p` is the **value stored at that address**, so `*p` = 5.
   - `*p = *p + 10` → 5 + 10 = 15 (this also changes x to 15).
   - `fun()` returns 15.

   So the output is **15**.

6. **The address stored in a pointer variable is of type -----** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) Integer  
   (b) Float  
   (c) Character  
   (d) Double

   answer: a — Integer  
   explanation: A memory address is just a whole number that identifies a memory location, so the address held by a pointer is an (unsigned) **integer** value, whatever type the pointer points to. That is why `int *`, `float *` and `char *` pointers all have the same size on a given system.

7. **Which of the following pairs of statements are not treated as identical by the compiler?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) int foo(int *i); int foo(int i[]);  
   (b) a[i] = 5; i[a] = 5;  
   (c) char c[10]; char *c;  
   (d) void bar(int x);

   answer: c — char c[10]; char *c;  
   explanation: The book marks (b), but the correct answer is (c).

   - **(a)** In a function parameter, `int i[]` is adjusted to `int *i`, so the two declarations are identical.
   - **(b)** `a[i]` means `*(a + i)` and `i[a]` means `*(i + a)`; addition is commutative, so both store 5 in the same element — identical.
   - **(c)** `char c[10];` creates an array of 10 chars (10 bytes of storage), while `char *c;` creates only a pointer with no storage for characters. They are **different**.

8. **What is the correct output of the following C program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*
   ```c
   int array[] = {6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6};
   int *p = array + 5;
   printf("%d\n", p[1]);
   ```

   (a) 1  
   (b) 2  
   (c) 3  
   (d) Compile Error

   answer: b — 2  
   explanation: `array + 5` is the address of `array[5]`, whose value is **1** (the elements are 6, 7, 8, 9, 0, **1**, 2, 3, …). So `p` points to `array[5]`.

   `p[1]` means `*(p + 1)`, which is `array[6]` = **2**.

   Trace: p[0] = 1, p[1] = 2, p[2] = 3.

9. **What is the output of the following program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947]*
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

10. **What is the output of the following program?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974]*
   ```c
   #include <stdio.h>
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
   explanation:

   - `node1` stores three chars one after another: `x = '1'`, `y = '0'`, `z = 'c' + 3`.
   - `'c' + 3` is the character three places after `'c'`, i.e. `'f'`.
   - `(char*)node2` points to the first byte of the struct (x), so `+1` is the address of `y` and `+2` is the address of `z`.
   - `%c` prints the characters themselves, without quotes: `0` and `f`.

   Output: **0, f**. Options with quotes are wrong because `%c` does not print quotes, and `c+3` is never printed as text because it is evaluated to `'f'`.

11. **What is the output of the following C program statements?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*
   ```c
   int array[] = {6, 7, 8, 9, 0, 1, 2, 4, 5, 6}, *p = array + 5;
   printf("%d\n", p[1]);
   ```

   (a) 1  
   (b) 2  
   (c) 3  
   (d) compile error

   answer: b — 2  
   explanation: `p = array + 5` points to `array[5]`, which is 1. Then `p[1]` means `*(p + 1)` = `array[6]` = **2**.

12. **What is the output of the following program?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*
   ```c
   #include <stdio.h>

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
   explanation: `node2` points to `node1`. Casting it to `char*` lets us step through the struct one byte (one `char`) at a time:

   - `(char*)node2 + 0` is `x` = `'1'`
   - `(char*)node2 + 1` is `y` = `'0'`
   - `(char*)node2 + 2` is `z` = `'c' + 3` = `'f'` (c, d, e, f)

   `%c` prints the characters without quotes, so the output is **0, f**. The text "c+3" is never printed because `'c' + 3` is worked out to the character `'f'`.

13. **What is printed by the code below (the length of the string the character pointer points to)?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1035]*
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

## Programming Concepts (13)

1. **_______is used in C to write a single character to a file.** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) fputs()  
   (b) fprintf()  
   (c) fputc()  
   (d) fwrite()

   answer: c — fputc()  
   explanation: fputc() in C is used to \*\*write a single character\*\* to a file. fputc('A', fp); // writes character 'A' to file pointed by fp | Function | Use | |---|---| | fputs() | Used to write string to a file | | fprintf() | Used to write formatted data to a file | | fputc() | Used to write a single character to a file | | fwrite() | Used to write binary/block data to a file |

2. **Which of the following is not a standard compiler of the C programming language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   (a) Microsoft Visual C/C++ compiler  
   (b) GNU GCC compiler  
   (c) Code::Blocks C compiler  
   (d) Borland C compiler

   answer: c — Code::Blocks C compiler  
   explanation: **Code::Blocks** is an IDE (editor + build tool), not a compiler; it uses a separate compiler such as GCC (MinGW) underneath. Microsoft Visual C/C++ (MSVC), GNU GCC and Borland C are real C compilers.

3. **What will happen if this C program is compiled and executed?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*
   ```c
   int main() {
       return 0;
   }
   ```

   (a) The program will show some garbage output  
   (b) There will be a compile error and the program will not execute  
   (c) No output (output screen will be empty)  
   (d) There will be a run-time error

   answer: c — No output (output screen will be empty)  
   explanation: The program is valid C: `main` simply returns 0 to the operating system. It has no `printf` or any other output statement, so it compiles, runs and ends normally with an **empty output screen**.

4. **Which type of error is generated while the program is being executed?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   (a) Syntax error  
   (b) Semantic error  
   (c) Run-time error  
   (d) Linker error

   answer: c — Run-time error  
   explanation: A **run-time error** happens while the program is running, e.g. division by zero or accessing invalid memory. Syntax and semantic errors are found at compile time, and linker errors appear while linking.

5. **All programming requires users to follow certain rules of ______.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   (a) style  
   (b) syntax  
   (c) grammar  
   (d) procedures

   answer: b — syntax  
   explanation: Every programming language has rules of **syntax** — the exact way statements must be written. If the syntax is wrong, the program will not compile or run.

6. **The process of making object code from one system work on another type of system is called:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   (a) Porting  
   (b) Designing  
   (c) Developing  
   (d) Coding

   answer: a — Porting  
   explanation: **Porting** is adapting software so it can run in an environment (hardware or OS) for which it was not originally written.

7. **Program background, program functions and computing requirements are part of** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   (a) decision box  
   (b) statement box  
   (c) operations detail  
   (d) none of these

   answer: a — decision box  
   explanation: The book marks **decision box**. Program background, program functions and computing requirements describe what the program must do and what it needs before any processing steps are drawn, and the source quiz groups them under the decision box part of program documentation. Statement box and operations detail describe individual processing steps, not this overall information.

8. **A set of numbers used to check that all records of a group are within the limits of the data is classified as** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   (a) variable check  
   (b) decimal check  
   (c) type check  
   (d) range check

   answer: d — range check  
   explanation: A **range check** is a data-validation check that makes sure each value falls between a lower and an upper limit (for example, age between 18 and 60). A **type check** only checks the kind of data (number, text, date), not whether it lies within limits.

9. **The escape sequence '\b' in C programming is:** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   (a) Backspace  
   (b) Next Line  
   (c) Tab  
   (d) None of these

   answer: a — Backspace  
   explanation: In C, an escape sequence starts with a backslash `\` (the escape character), and the next character decides its meaning. `\b` means **backspace**: it moves the cursor one position back. For comparison, `\n` is a new line and `\t` is a horizontal tab.

10. **Hungarian notation is used to:** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   (a) Design system manual  
   (b) Design user manual  
   (c) Define the name of a variable  
   (d) All

   answer: c — Define the name of a variable  
   explanation: Hungarian notation is a **variable-naming convention**: a short prefix in the name shows the variable's type or purpose, for example `iCount` (integer), `szName` (zero-terminated string) or `bFlag` (boolean). It has two variants, **Systems Hungarian** and **Apps Hungarian**. It has nothing to do with writing manuals.

11. **Which one is a keyword in the C language?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   (a) img  
   (b) for  
   (c) Select  
   (d) Href

   answer: b — for  
   explanation: Keywords are predefined, reserved words that have a special meaning to the compiler; they cannot be used as identifiers. **`for`** is a C keyword (others include `if`, `else`, `while`, `int`). `img` and `href` belong to HTML, and `SELECT` is an SQL keyword.

12. **Which of the following are keywords of a structured programming language such as C?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

   answer: d — Above all  
   explanation: In C (a structured programming language), **`const`** and **`volatile`** are both reserved keywords; they are type qualifiers. `const` means the value cannot be changed after it is set, and `volatile` tells the compiler the value may change at any time (for example, by hardware), so it must not optimise reads away. Since more than one option is a keyword, the answer is **Above all**.

13. **Which function is used to turn the value 9.87 into 10?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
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

## Arrays & Functions (6)

1. **What will be the output of the following C code?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 906]*
   ```c
   int main() {
       int data[2][3][2] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11};
       int i = 0, j = 2, k = 1;
       printf("%d\n", data[i][j][k]);
       return 0;
   }
   ```

   (a) 0  
   (b) 5  
   (c) 6  
   (d) 11

   answer: b — 5  
   explanation: The 3D array `data[2][3][2]` is filled in row-major order:

   | Element | Value | Element | Value |
   |---|---|---|---|
   | data[0][0][0] | 0 | data[1][0][0] | 6 |
   | data[0][0][1] | 1 | data[1][0][1] | 7 |
   | data[0][1][0] | 2 | data[1][1][0] | 8 |
   | data[0][1][1] | 3 | data[1][1][1] | 9 |
   | data[0][2][0] | 4 | data[1][2][0] | 10 |
   | data[0][2][1] | 5 | data[1][2][1] | 11 |

   With i = 0, j = 2, k = 1, `data[i][j][k]` is `data[0][2][1]` = **5**. (Its position is 0×6 + 2×2 + 1 = 5.)

2. **What is the number of values a function can return at a time?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) 1  
   (b) 2  
   (c) 0  
   (d) more than 2

   answer: a — 1  
   explanation: A `return` statement sends back only **one** value, and the function ends as soon as it runs. To give back several values a function must use pointers, an array or a structure, but that is still returned as a single value/object.

3. **Which of the following is the correct way to initialize an array in C?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*  
   (a) int array = (1,2,3,4,5)  
   (b) int array() = {1,2,3,4,5}  
   (c) int array() = (1,2,3,4,5)  
   (d) int array[5] = {1,2,3,4,5}

   answer: d — int array[5] = {1,2,3,4,5}  
   explanation: In C an array is declared with **square brackets** holding its size, and it is initialized with a list of values inside **curly braces**: `int array[5] = {1,2,3,4,5};`. Parentheses `()` mean a function, not an array, so options (a), (b) and (c) are wrong.

   **Key points about arrays in C**

   - An array is a collection of data items of the same type, accessed using one common name and an index.
   - A one-dimensional array is like a list; a two-dimensional array is like a table.
   - The C language sets no limit on the number of dimensions, though a particular compiler may.
   - The array name is followed by one pair of square brackets `[ ]` for each dimension.
   - An uninitialized array must state its size in the brackets, and the size must be a positive integer constant expression.
   - The size of an array cannot be changed once it is created.

   **Syntax:** `dataType arrayName[arraySize];`

   ```c
   int intArray[10];
   float floatArray[1000];
   int tableArray[3][5]; /* 3 rows by 5 columns */
   ```

4. **Which of the following is the correct format for the declaration of a function?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) return-type function-name(argument type);  
   (b) return-type function-name(argument type){}  
   (c) return-type (argument type) function-name;  
   (d) return-type {} function-name

   answer: a — return-type function-name(argument type);  
   explanation: A function **declaration** (prototype) is `return-type function-name(argument-type);` and ends with a semicolon, for example `int add(int, int);`. Option (b) has a body `{}`, so it is a definition, not a declaration. Options (c) and (d) have the parts in the wrong order.

5. **Which of the following does not require an & for the input in scanf()?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
   (a) char name[10];  
   (b) int name[10];  
   (c) float name[10];  
   (d) double name[10];

   answer: a — char name[10];  
   explanation: To read a string, we write `scanf("%s", name);` without `&`, because the name of a char array already gives the address of its first element. For `int`, `float` and `double` values we read single elements, such as `scanf("%d", &name[0]);`, which need `&`.

6. **What is the maximum length of the array argv in the following code?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*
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

## Recursion (6)

1. **When a function calls itself directly or indirectly, it is called?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Recursion**

   A function that calls itself is recursive. Direct recursion: `f()` calls `f()`. Indirect recursion: `f()` calls `g()` and `g()` calls `f()` again. Every recursive function needs a base case so that the calls stop.

2. **What is the name of the technique in which a function uses multiple copies of itself?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Recursion**

   In recursion a function calls itself again and again. Each call gets its own copy of parameters and local variables on the call stack, so many copies of the same function are active at the same time until the base case is reached.

3. **What does the following function do?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*
   ```c
   int fun(int x, int y) {
       if (y == 0) return 0;
       return (x + fun(x, y - 1));
   }
   ```

   (a) x + y  
   (b) x + x*y  
   (c) x*y  
   (d) xy

   answer: c — x*y  
   explanation: The function adds x to itself y times:

   - fun(x, 0) = 0
   - fun(x, y) = x + fun(x, y − 1)

   Example: fun(3, 2) = 3 + fun(3, 1) = 3 + 3 + fun(3, 0) = 3 + 3 + 0 = 6 = 3 × 2. So it computes **x * y** (for y ≥ 0).

4. **Consider the following function fun(x, y). What is the value of fun(4, 3)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*
   ```c
   int fun(int x, int y) {
       if (x == 0) return y;
       return fun(x - 1, x + y);
   }
   ```

   (a) 13  
   (b) 12  
   (c) 9  
   (d) 10

   answer: a — 13  
   explanation: Each call reduces x by 1 and adds the current x to y, until x becomes 0:

   - fun(4, 3) → fun(3, 4 + 3) = fun(3, 7)
   - fun(3, 7) → fun(2, 3 + 7) = fun(2, 10)
   - fun(2, 10) → fun(1, 2 + 10) = fun(1, 12)
   - fun(1, 12) → fun(0, 1 + 12) = fun(0, 13)
   - fun(0, 13) returns y = **13**

   In general, fun(x, y) = y + (x + (x−1) + … + 1) = 3 + 10 = 13.

5. **How many function calls will be performed to execute the following recursive function?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*
   ```c
   void function(int N) {
       if (N == 0)
           return;
       function(N + 1);
   }
   ```

   (a) N  
   (b) 2*N  
   (c) Infinite  
   (d) The answer can vary depending on the initial value of N

   answer: d — The answer can vary depending on the initial value of N  
   explanation: The call count depends on the starting value of `N`:

   - `N == 0`: returns at once, so only **1** call.
   - `N < 0`: `N` goes up by 1 each call until it reaches 0, so **|N| + 1** calls.
   - `N > 0`: `N` keeps growing and never reaches 0, so the recursion does not stop by itself (practically it ends with a stack overflow).

   Since the answer changes with `N`, option (d) is right.

6. **Consider the following recursive function fun(x, y). What is the value of fun(4, 3)?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*
   ```c
   int fun(int x, int y)
   {
       if (x == 0)
           return y;
       return fun(x - 1, x + y);
   }
   ```

   (a) 9  
   (b) 10  
   (c) 12  
   (d) 13

   answer: d — 13  
   explanation: Trace the calls step by step:

   - fun(4, 3) → fun(3, 4+3) = fun(3, 7)
   - fun(3, 7) → fun(2, 3+7) = fun(2, 10)
   - fun(2, 10) → fun(1, 2+10) = fun(1, 12)
   - fun(1, 12) → fun(0, 1+12) = fun(0, 13)
   - fun(0, 13) → x is 0, so return **13**

   The function adds 4 + 3 + 2 + 1 = 10 to y = 3, giving 13.

## Flowcharts & Algorithms (2)

1. **______ is natural-language statements that look like programming code.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   (a) Source code  
   (b) Object code  
   (c) Pseudo code  
   (d) IPO chart

   answer: c — Pseudo code  
   explanation: **Pseudo code** describes an algorithm in plain-language statements that look like program code but follow no strict syntax. Source code is real program text, and object code is the compiled machine code.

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

## Output Tracing (1)

1. **What will be the output of the following program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*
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
