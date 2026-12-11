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

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the printed options. The final value of x is 3.** The `continue` statement skips the even values of i, so x is increased only for the odd values 1, 3 and 5.

   The `continue` statement tells the loop: "stop this round here and jump to the next round". In a `for` loop, control goes straight to the update part (`i++`) and then to the test (`i <= 5`). Any statement written after `continue` in the body is skipped for that round.

   Trace of the loop:

   | i | `i % 2 == 0`? | Action | x after |
   |---|---|---|---|
   | 1 | no (odd) | `x = x + 1` | 1 |
   | 2 | yes (even) | `continue`, skip | 1 |
   | 3 | no | `x = x + 1` | 2 |
   | 4 | yes | `continue`, skip | 2 |
   | 5 | no | `x = x + 1` | 3 |

   So x ends at **3**.

   **Why the printed options are wrong**

   - (a) 15 is the sum 1+2+3+4+5; it would need `x = x + i` and no `continue`.
   - (b) 9 is 1+3+5, the sum of odd i; it would need `x = x + i`.
   - (c) 6 is 2+4, the sum of even i.
   - (d) 12 has no matching rule.

   **Remember for the exam**

   - `continue` skips the **rest of the current iteration** only; the loop keeps going.
   - `break` leaves the **whole loop** at once.
   - In a `while` / `do-while` loop, `continue` jumps to the condition check; in a `for` loop it jumps to the update step first.
   - `i % 2 == 0` tests "i is even"; `i % 2 != 0` tests "i is odd".

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 05.** `printf("0")` prints 0 and returns 1, and 1 is true, so `i = 5` runs; then `printf("%d", i)` prints 5 right after the 0.

   `printf()` is a function, so it gives back a value. That value is the **number of characters it printed**. Here it prints one character, `0`, so it returns 1. In C, any non-zero value counts as true inside an `if`.

   Step 1: The condition runs `printf("0")`. The screen shows `0`. The call returns 1.

   Step 2: 1 is true, so `i = 5`. The `else` part is skipped.

   Step 3: `printf("%d", i)` prints `5`.

   There is no space or newline between the two prints, so the output is **05**.

   **Why the other options are wrong**

   - (a) 3 assumes the condition is false and forgets the 0 that the condition itself prints.
   - (b) 5 has the right value of i but forgets the 0 printed inside the `if`.
   - (c) 03 assumes `printf` returns 0 (false); it actually returns the character count, 1.

   **Remember for the exam**

   | Function | What it returns |
   |---|---|
   | `printf()` | number of characters printed (negative on error) |
   | `scanf()` | number of input items successfully read (`EOF` on input failure) |
   | `puts()` | a non-negative value on success |

   - In C, any non-zero value is **true** and `0` is **false**.
   - `printf("%d", printf("Hello"))` prints `Hello5`.
   - `if (printf(""))` is false, because an empty string prints 0 characters.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 15.** The function adds the current element when it is even and subtracts the rest of the result when it is odd. Working through the recursion gives 15. (The entry has no options, so the answer is the printed value.)

   The program:

   ```c
   int f(int *a, int n) {
       if (n <= 0) return 0;
       else if (*a % 2 == 0) return *a + f(a+1, n-1);
       else return *a - f(a+1, n-1);
   }
   int main() {
       int a[] = {12, 7, 13, 4, 11, 6};
       printf("%d", f(a, 6));
       return 0;
   }
   ```

   Here `*a` is the element the pointer `a` currently points to, and `a+1` moves to the next element. `n` counts how many elements are left. **Recursion** means the function calls itself on a smaller part of the array until the **base case** (`n <= 0`) returns 0.

   Trace it from the last call back to the first:

   - Step 1: `f(6, n=1)` → 6 is even → 6 + f(n=0) = 6 + 0 = **6**
   - Step 2: `f(11, n=2)` → 11 is odd → 11 − 6 = **5**
   - Step 3: `f(4, n=3)` → 4 is even → 4 + 5 = **9**
   - Step 4: `f(13, n=4)` → 13 is odd → 13 − 9 = **4**
   - Step 5: `f(7, n=5)` → 7 is odd → 7 − 4 = **3**
   - Step 6: `f(12, n=6)` → 12 is even → 12 + 3 = **15**

   So `printf` prints **15**.

   **Remember for the exam**

   - Always trace recursion **from the base case upward** (bottom-up); it avoids sign mistakes.
   - `x % 2 == 0` tests even; `%` is the remainder operator.
   - `*(a+1)` is the same as `a[1]`; pointer + 1 moves by one element, not one byte.
   - A subtraction inside recursion flips the sign of everything after it, so never just add or subtract all elements directly.
   - Every recursive function needs a base case, or it causes a stack overflow.

   </details>

4. **(a) Find the output of this program.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 230]]*

   <details>
   <summary><b>Explanation</b></summary>

   **No answer can be given: the program is missing.** The entry asks to "find the output of this program", but the program code was not copied into the question, and there are no options.

   This was part (a) of a written question in the source paper. To answer a "find the output" question, you would trace the code line by line, keeping a small table of every variable's value after each statement, and write down exactly what each `printf` (or `cout`) prints, including spaces and new lines.

   **Remember for the exam**

   - Trace loops one iteration at a time and note the loop variable after each pass.
   - Watch for `i++` (use, then increase) versus `++i` (increase, then use).
   - Integer division in C drops the fraction: `7 / 2` is `3`.
   - `printf("%d", 'A')` prints `65`, the ASCII code.

   </details>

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

   answer: b — 3 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3 2.** x is 3, so the test `x==3` is true, the `if` branch sets `y = 2`, and `cout` prints x, a space, then y.

   An `if-else` statement checks its condition once. If the condition is true, only the `if` part runs. If it is false, only the `else` part runs. Here `x == 3` compares x with 3 (it does not change x), and the answer is true.

   Step 1: `x = 3`, `y = 2`.

   Step 2: `x == 3` is true, so `y = 2` runs. The `else` (`y = 3`) is skipped.

   Step 3: `cout << x << " " << y << endl;` prints `3 2` and moves to a new line.

   **Why the other options are wrong**

   - (a) 3 3 would need the `else` branch to run, but the condition is true.
   - (c) 2 3 swaps the two values and assumes the `else` ran.
   - (d) 3 1 has no matching statement; y is never set to 1.

   **Remember for the exam**

   - `==` compares two values; `=` assigns a value. `if (x = 3)` assigns 3 and is always true.
   - `cout <<` (C++) prints values in the order they are chained; `endl` ends the line and flushes the output.
   - Without braces `{ }`, an `if` or `else` controls only the **next one statement**.

   </details>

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

   answer: a — 15  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 15.** `fun` gets the **address** of x, so `*p = *p + 10` changes x itself from 5 to 15, and the function returns that new value.

   A pointer is a variable that stores the memory address of another variable. `&x` means "address of x". `*p` means "the value stored at the address in p". When a function receives a pointer, it can read and change the caller's original variable. This is called **pass by pointer** (also called call by address).

   Step 1: In `main`, `x = 5`. The call `fun(&x)` sends the address of x.

   Step 2: Inside `fun`, `p` points to x. `*p` is 5.

   Step 3: `*p = *p + 10` stores 15 back into x.

   Step 4: `return *p;` returns 15, and `cout` prints **15**.

   **Why the other options are wrong**

   - (b) 10 is just the amount added, not the result.
   - (c) 25 would need the 10 added twice, or 5 times 5.
   - (d) 5 would be the answer only if x were passed **by value** and the old value printed.

   **Remember for the exam**

   | Method | Syntax | Can change caller's variable? |
   |---|---|---|
   | Pass by value | `void f(int a)` | No, works on a copy |
   | Pass by pointer | `void f(int *a)`, call `f(&x)` | Yes, through `*a` |
   | Pass by reference (C++ only) | `void f(int &a)`, call `f(x)` | Yes, `a` is another name for x |

   - The classic use of pass by pointer is a `swap(&a, &b)` function.

   </details>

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

   answer: c — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 0.** `>` is left-to-right associative, so `x>y>z` is read as `(x>y)>z` = `(20>10)>5` = `1>5`, which is false, so it prints 0.

   **Associativity** decides the order in which operators of the **same precedence** are applied. Both `>` operators here have the same precedence, and relational operators group from left to right. A relational operator always gives an `int`: 1 for true and 0 for false.

   Step 1: `20 > 10` is true, so it becomes **1**.

   Step 2: Now the expression is `1 > 5`, which is false, so it becomes **0**.

   Step 3: `printf("%d", 0)` prints **0**.

   ![Operator associativity example: 100 / 10 * 10 is solved left to right, first 100/10 = 10, then 10*10 = 100](images/c-programming-operator-associativity.png)
   *Figure: Operators of equal precedence are solved by associativity (here left to right). Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) 20 and (b) 10 treat `>` like a "max" operator. It never returns an operand; it returns 1 or 0.
   - (d) 1 is what you get if you read it like maths ("20 > 10 and 10 > 5"). C does not chain comparisons that way.

   **Remember for the exam**

   - Relational operators (`<`, `>`, `<=`, `>=`) and equality operators (`==`, `!=`) are **left-to-right** associative.
   - They always give an `int`: **1** for true, **0** for false.
   - `a < b < c` does **not** test "b is between a and c". Write `a < b && b < c` instead.
   - Example: `10 < 20 < 5` becomes `1 < 5`, which is 1 (true) even though 20 < 5 is false.
   - Relational operators have higher precedence than `==` and `!=`, which are higher than `&&` and `||`.

   </details>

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

   answer: a — 11  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 11.** In binary 11 is `1011` and 3 is `0011`; bitwise OR keeps a 1 wherever either number has a 1, giving `1011`, which is 11.

   The `|` operator is **bitwise OR**. It works on each pair of bits separately. A result bit is 1 if at least one of the two bits is 1, and 0 only when both are 0. Do not confuse it with `||` (logical OR), which only gives 1 or 0.

   ```text
     11 = 1 0 1 1
      3 = 0 0 1 1
     ------------- OR
          1 0 1 1  = 8 + 2 + 1 = 11
   ```

   All the 1 bits of 3 are already 1 in 11, so OR does not add anything new. The program prints **11**.

   **Why the other options are wrong**

   - (b) 12, (c) 13 and (d) 14 would need new 1 bits that neither operand has. For example 14 is the sum 11 + 3, which is addition, not OR.

   **Remember for the exam**

   | Operator | Name | 11 op 3 |
   |---|---|---|
   | `&` | bitwise AND | 3 (`0011`) |
   | `\|` | bitwise OR | 11 (`1011`) |
   | `^` | bitwise XOR | 8 (`1000`) |
   | `~` | bitwise NOT | `~11` = -12 (for int) |
   | `<<` | left shift | `11 << 1` = 22 |
   | `>>` | right shift | `11 >> 1` = 5 |

   - `x | y` is never smaller than the larger of x and y (for non-negative values).
   - `||` would give `11 || 3` = 1.

   </details>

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

   answer: b — k, 81  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) k, 81.** `%c` prints the int 107 as the character with ASCII code 107, which is `k`, and `%d` prints the char `'Q'` as its ASCII code, 81. The real output is `k81` (no comma or space), and option (b) is the only one with these two values.

   A **format specifier** tells `printf` how to show a value. `%c` shows a value as a character. `%d` shows it as a signed decimal integer. In C a `char` is just a small integer, so the same value can be printed either way. **ASCII** is the code table that maps characters to numbers.

   Step 1: `x = 107`. `%c` looks up code 107 in the ASCII table and prints `k`.

   Step 2: `y = 'Q'`. Its ASCII code is 81. `%d` prints `81`.

   Step 3: The format string is `"%c%d"` with nothing in between, so the exact output is `k81`.

   ![ASCII table listing decimal codes 0 to 127 with their hex values and characters, e.g. 81 is Q and 107 is k](images/c-programming-ascii-table.png)
   *Figure: ASCII table. 81 is 'Q' and 107 is 'k'. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) 107, Q swaps the specifiers: it prints x with `%d` and y with `%c`.
   - (c) k, Q prints both as characters; y is printed with `%d`, not `%c`.
   - (d) Q, K has the wrong order and the wrong case; 107 is lowercase `k`.

   **Remember for the exam**

   - Key ASCII codes: `'0'` = 48, `'A'` = 65, `'Z'` = 90, `'a'` = 97, `'z'` = 122, space = 32.
   - Lowercase = uppercase + 32, so `'Q'` (81) + 32 = 113 = `'q'`.
   - Common specifiers: `%d`/`%i` int, `%c` char, `%f` float/double, `%s` string, `%u` unsigned, `%x` hex, `%o` octal, `%p` pointer.

   (The options are printed with a comma and space, but the program does not print them; the values in (b) are still the correct ones.)

   </details>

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

   answer: d — muli is printed thrice  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) muli is printed thrice.** k takes the values 0.0, 1.0 and 2.0; when k becomes 3.0 the test `k < 3.0` is false and the loop stops.

   A `for` loop has three parts: initialisation (`k = 0.0`), test (`k < 3.0`) and update (`k++`). The `++` operator works on a `double` too; it simply adds 1.0. Because the loop body is the single `printf` statement, it runs once for each value of k that passes the test.

   | k | `k < 3.0`? | Prints? |
   |---|---|---|
   | 0.0 | true | muli |
   | 1.0 | true | muli |
   | 2.0 | true | muli |
   | 3.0 | false | loop ends |

   So "muli" is printed **3 times** (as `mulimulimuli`, since there is no newline).

   ![Flowchart of a for loop: initialisation, then test condition, if true run the body, then the update step, then test again; if false, stop](images/c-programming-for-loop-flowchart.png)
   *Figure: How a for loop runs: initialise, test, body, update, test again. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) run time error: using a `double` as a loop counter is legal C.
   - (b) infinitely: k grows by 1.0 each time and reaches 3.0, so the test does become false.
   - (c) twice: this forgets the first round, when k is 0.0.

   **Remember for the exam**

   - A `for` loop runs: initialise once, then test, body, update, test, body, update ... until the test is false.
   - `k++` works on `float` and `double` too; it adds 1.0.
   - Small whole numbers such as 0.0, 1.0, 2.0, 3.0 are stored **exactly** in a double, so the comparison is safe here.
   - Fractions such as 0.1 are **not** exact. A loop like `for (x = 0.0; x != 1.0; x += 0.1)` may never stop.
   - If the test were `k <= 3.0`, the body would run **four** times (0, 1, 2, 3).

   </details>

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

   answer: c — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 10.** For each i, the inner loop runs i times, so the total is 0 + 1 + 2 + 3 + 4 = 10.

   In a **nested loop**, the inner loop runs completely for every single round of the outer loop. Here the inner loop's limit depends on the outer variable: `j < i`. So the inner loop runs 0 times when i = 0, once when i = 1, and so on. `count++` adds 1 each time the inner body runs.

   | i | inner runs (`j < i`) | count after |
   |---|---|---|
   | 0 | 0 | 0 |
   | 1 | 1 | 1 |
   | 2 | 2 | 3 |
   | 3 | 3 | 6 |
   | 4 | 4 | 10 |

   The program prints **10**. Using the formula: $n(n-1)/2 = 5 \times 4 / 2 = 10$.

   **Why the other options are wrong**

   - (a) 1 counts only one inner run.
   - (b) 5 counts the outer loop rounds, not the inner runs.
   - (d) 25 would be correct only if the inner test were `j < 5` (5 x 5).

   **Remember for the exam**

   | Inner loop | Total runs for outer `i = 0..n-1` |
   |---|---|
   | `j < n` | $n \times n$ |
   | `j < i` | $0+1+\dots+(n-1) = n(n-1)/2$ |
   | `j <= i` | $1+2+\dots+n = n(n+1)/2$ |

   - With n = 5: `j < i` gives 10, `j <= i` gives 15, `j < n` gives 25.
   - This is why such nested loops take $O(n^2)$ time.

   </details>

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

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5.** C stores arrays in **row-major order**, so `data[0][2][1]` is at flat position $0 \times 6 + 2 \times 2 + 1 = 5$, and the flat list puts the value 5 there.

   A 3D array `data[2][3][2]` is 2 blocks, each block is a 2D array of 3 rows, and each row has 2 elements. **Row-major order** means memory is filled with the last index changing fastest. A flat initialiser such as `{0,1,2,...,11}` fills the cells in exactly that order. Here each value equals its own position, which makes it easy.

   For `data[X][Y][Z]` the flat position of `data[i][j][k]` is:

   $$\text{position} = i \times (Y \times Z) + j \times Z + k$$

   Step 1: Y = 3, Z = 2, so one block has 6 elements.

   Step 2: i = 0, j = 2, k = 1, so position = 0 x 6 + 2 x 2 + 1 = **5**.

   Step 3: The element at position 5 is 5. Grouped by braces it is `{ {{0,1},{2,3},{4,5}}, {{6,7},{8,9},{10,11}} }`, and row 2 of block 0 is `{4,5}`; index 1 of that row is **5**.

   ![A 3D array drawn as three 2D arrays stacked one behind another, each cell labelled with its index](images/c-programming-3d-array-breakdown.webp)
   *Figure: A 3D array is a stack of 2D arrays. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) 0 is `data[0][0][0]`, the first element.
   - (c) 6 is `data[1][0][0]`, the first element of the second block.
   - (d) 11 is `data[1][2][1]`, the last element.

   **Remember for the exam**

   - Total elements = 2 x 3 x 2 = 12.
   - 2D `a[R][C]`: position of `a[i][j]` = $i \times C + j$.
   - Address of `a[i][j]` = base + (i x C + j) x size of one element.
   - Only the **first** dimension may be left empty in a declaration: `int a[][3][2] = {...};` is valid.
   - C and C++ use row-major order; Fortran and MATLAB use column-major order.

   </details>

13. **What will be the output of the following C code?[ নিচের C কোডটির আউটপুট কী হবে? ] int x = 20, y = 10, z = 5;

printf("%d", x > y > z);

return 0;** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*
   (a) 1
   (b) 0
   (c) 10
   (d) 20

   answer: b — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 0.** In C, `>` is evaluated left to right, so `x > y > z` means `(x > y) > z` = `(20 > 10) > 5` = `1 > 5` = 0.

   In C, a relational operator such as `>` returns an `int`: **1** if the comparison is true and **0** if it is false. C does **not** read `x > y > z` as the maths statement "x is greater than y and y is greater than z". Relational operators have *left-to-right associativity*, so the left pair is done first and its 0/1 result is then compared with the next value.

   Step 1: `x > y` → `20 > 10` → true → **1**.
   Step 2: `1 > z` → `1 > 5` → false → **0**.
   Step 3: `printf("%d", 0)` prints **0**.

   ```c
   int x = 20, y = 10, z = 5;
   printf("%d", x > y > z);   /* (20 > 10) > 5  ->  1 > 5  ->  0 */
   ```

   Why the others are wrong:
   - **(a) 1:** what you would get if C checked "x > y AND y > z" mathematically, but C does not do that.
   - **(c) 10** and **(d) 20:** a relational expression can only give 0 or 1, never a value of a variable.

   **Remember for the exam**
   - To test a range in C write `x > y && y > z`.
   - Relational (`< <= > >=`) bind tighter than equality (`== !=`); both are left-to-right.
   - Similar trick: `10 > 5 > 2` → `1 > 2` → 0; `1 < 2 < 3` → `1 < 3` → 1; `3 > 2 > 1` → `1 > 1` → 0.
   - GCC warns about such chained comparisons with `-Wparentheses`.

   </details>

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

   answer: d — multi is printed thrice  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) multi is printed thrice.** `k` is an `int`, so `k = 0.0` stores 0, and the test `k < 3.0` is true for k = 0, 1 and 2, then false at 3.

   The question's code, cleaned up, is:

   ```c
   int main() {
       int k = 0;
       for (k = 0.0; k < 3.0; k++)
           printf("multi");
       return 0;
   }
   ```

   Using floating-point constants with an `int` variable is legal C. Two automatic conversions happen:
   - `k = 0.0` → the `double` 0.0 is converted to the `int` 0.
   - `k < 3.0` → `k` is converted to `double` for the comparison, so it compares 0.0 < 3.0, 1.0 < 3.0, and so on.

   Trace:
   - k = 0 → 0 < 3.0 true → prints "multi"
   - k = 1 → 1 < 3.0 true → prints "multi"
   - k = 2 → 2 < 3.0 true → prints "multi"
   - k = 3 → 3 < 3.0 false → loop ends

   Output: `multimultimulti`, i.e. three times.

   Why the others are wrong:
   - **(a) run time error:** mixing int and double is allowed and only causes implicit conversion; nothing fails at run time.
   - **(b) infinitely:** `k++` increases k each time, so it reaches 3 and the loop stops.
   - **(c) twice:** the loop body runs for k = 0, 1 and 2, which is three times.

   **Remember for the exam**
   - Assigning a `double` to an `int` *truncates* (drops the fraction): `int a = 3.9;` gives 3.
   - In mixed expressions the smaller type is promoted: int → float → double.
   - A loop `for (i = a; i < b; i++)` runs `b - a` times.
   - Danger case: a `float` loop counter like `for (float f = 0; f != 1.0; f += 0.1)` may never stop because 0.1 is not exact in binary.

   </details>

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

   answer: c — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 10.** The inner loop runs i times for each value of i, so `count` = 0 + 1 + 2 + 3 + 4 = 10.

   ```c
   int i, j, count;
   count = 0;
   for (i = 0; i < 5; i++) {
       for (j = 0; j < i; j++)
           count++;
   }
   printf("%d", count);
   ```

   The outer loop takes i = 0, 1, 2, 3, 4. For each i, the inner loop starts at j = 0 and runs while `j < i`, which is exactly i times.

   | i | inner loop runs | count after |
   |---|---|---|
   | 0 | 0 times | 0 |
   | 1 | 1 time | 1 |
   | 2 | 2 times | 3 |
   | 3 | 3 times | 6 |
   | 4 | 4 times | 10 |

   Output: **10**.

   Why the others are wrong:
   - **(a) 1:** counts only the i = 1 pass.
   - **(b) 5:** the number of outer-loop passes, not inner increments.
   - **(d) 25:** would be right if the inner loop were `j < 5` (5 × 5), but it is `j < i`.

   **Remember for the exam**
   - `for (i = 0; i < n; i++) for (j = 0; j < i; j++)` runs $0 + 1 + \dots + (n-1) = n(n-1)/2$ times. For n = 5: 5 × 4 / 2 = 10.
   - If the inner test is `j <= i`, it runs $n(n+1)/2$ times (15 for n = 5).
   - If the inner test is `j < n`, it runs $n^2$ times (25 for n = 5).
   - Such nested loops are O(n²) in time complexity.

   </details>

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

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the printed options.** The code prints `107 81`. Both values are printed with `%d`, so the `char` `'Q'` is shown as its ASCII code, 81.

   A `char` in C is really a small integer. It stores the *ASCII code* of the character (ASCII is the table that gives every character a number). `'Q'` is stored as 81. The format specifier in `printf` decides how a value is shown:

   - `%d` prints the value as a decimal integer.
   - `%c` prints the value as a character.

   When a `char` is passed to `printf`, it is promoted to `int`. So `printf("%d %d", x, y)` prints `107` and then `81`, with one space between them (no comma).

   ```c
   int x = 107;      /* 107 is also the ASCII code of 'k' */
   char y = 'Q';     /* stored as 81 */
   printf("%d %d", x, y);   /* output: 107 81 */
   ```

   **Why the printed options fail**

   - (a) `107, Q` — `Q` would need `%c`; with `%d` it prints 81. There is also no comma in the format string.
   - (b) `k, 81` — this is what `printf("%c %d", x, y)` would print (107 as a character is `k`). The question was probably copied with the wrong format, so (b) is the most likely intended key, but it does not match the code as printed.
   - (c) `k, Q` — needs `%c %c`.
   - (d) `Q, k` — the order is wrong as well.

   **Remember for the exam**

   | Character | ASCII | Character | ASCII |
   |---|---|---|---|
   | `'0'` | 48 | `'a'` | 97 |
   | `'A'` | 65 | `'k'` | 107 |
   | `'Q'` | 81 | `'z'` | 122 |
   | `'Z'` | 90 | space | 32 |

   - Lowercase = uppercase + 32 (`'a' - 'A' == 32`).
   - `%d` on a char gives its code; `%c` on an int gives the character with that code.

   </details>

17. **What will be the output of the following C code?[ নিচের ৩ডি অ্যারে কোডটির আউটপুট কী হবে? ] int data[2][3][2] = \{0,1,2,3,4,5,6,7,8,9,10,11\};

int i=0, j=2, k=1;

printf("%d\\n", data[i][j][k]);

return 0;** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 511]]*
   (a) 0
   (b) 5
   (c) 6
   (d) 11

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5.** `data[0][2][1]` is element number 5 in memory, and the initialiser stores the value 5 there.

   C stores a multi-dimensional array in **row-major order**. That means the last index changes fastest, and all elements sit one after another in one flat block of memory. For `int data[2][3][2]`:

   - one "row" (last dimension) has 2 elements,
   - one "plane" (`data[i]`) has 3 × 2 = 6 elements,
   - the whole array has 2 × 6 = 12 elements.

   The flat position of `data[i][j][k]` is:

   $$\text{index} = i \times (3 \times 2) + j \times 2 + k$$

   Step 1: `i = 0` gives 0 × 6 = 0.
   Step 2: `j = 2` gives 2 × 2 = 4.
   Step 3: `k = 1` adds 1.
   Step 4: index = 0 + 4 + 1 = 5.

   The list `{0,1,2,...,11}` fills the 12 slots in order, so slot 5 holds the value **5**, and `printf` prints `5`.

   | j \ k | k = 0 | k = 1 |
   |---|---|---|
   | `data[0][0]` | 0 | 1 |
   | `data[0][1]` | 2 | 3 |
   | `data[0][2]` | 4 | **5** |

   **Why the other options are wrong**

   - (a) 0 — that is `data[0][0][0]`.
   - (c) 6 — that is `data[1][0][0]`, the first element of the second plane.
   - (d) 11 — that is the last element, `data[1][2][1]`.

   **Remember for the exam**

   - 2-D `a[R][C]`: index of `a[i][j]` = `i*C + j`.
   - 3-D `a[X][Y][Z]`: index of `a[i][j][k]` = `i*Y*Z + j*Z + k`.
   - Byte address = base address + index × `sizeof(element)`.
   - C and C++ use row-major order; Fortran and MATLAB use column-major order.
   - Only the first dimension may be left empty in a declaration with an initialiser, e.g. `int a[][3][2] = {...};`.

   </details>

18. **What will be the output of the following C code?[ নিচের C কোডটির আউটপুট কী হবে? ] int main() \{

    int i = 11, j = 3;

    printf("%d\\n", i | j);

    return 0;

\}** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 511]]*
   (a) 0
   (b) 5
   (c) 6
   (d) 11

   answer: d — 11  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 11.** `11 | 3` is a bitwise OR: `1011 | 0011 = 1011`, which is 11 in decimal.

   The `|` operator is the **bitwise OR**. It compares the two numbers bit by bit. A result bit is 1 if *either* input bit is 1; it is 0 only when both bits are 0.

   ```
     11 = 1 0 1 1
      3 = 0 0 1 1
     ------------- OR
          1 0 1 1  = 8 + 2 + 1 = 11
   ```

   Every 1-bit of 3 (the two lowest bits) is already 1 in 11, so OR adds nothing new and the answer stays 11.

   **Why the other options are wrong**

   - (a) 0 — OR gives 0 only when both numbers are 0.
   - (b) 5 — not produced by any common operator here.
   - (c) 6 — that is `11 + 3 - 8`; no bitwise operator gives it. (For reference, `11 & 3 = 3` and `11 ^ 3 = 8`.)

   **Remember for the exam**

   | Operator | Name | Rule per bit | `11 op 3` |
   |---|---|---|---|
   | `&` | AND | 1 only if both are 1 | 3 |
   | `\|` | OR | 1 if any is 1 | 11 |
   | `^` | XOR | 1 if bits differ | 8 |
   | `~` | NOT | flips every bit | `~11 = -12` |
   | `<<` | left shift | `x << n` = x × 2ⁿ | `11 << 1 = 22` |
   | `>>` | right shift | `x >> n` = x ÷ 2ⁿ | `11 >> 1 = 5` |

   - Do not mix up `|` (bitwise OR, gives a number) with `||` (logical OR, gives 0 or 1). `11 || 3` would print 1.

   </details>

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

   answer: A — 4 3 2 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (A) 4 3 2 1.** `i` is `static`, so only one copy exists for all the recursive calls of `main()`; each call decreases it by 1 and prints it, until `--i` makes it 0 and the `if` fails.

   A **static** local variable is created once, before the program starts using it, and it keeps its value between function calls. Its initialiser `= 5` runs only one time, not on every call. Calling `main()` from inside `main()` is allowed in C; it is ordinary **recursion** (a function calling itself).

   `--i` is **pre-decrement**: it first subtracts 1, then gives the new value to the `if`.

   | Call | `--i` gives | Prints | Then |
   |---|---|---|---|
   | 1st main | 4 (true) | `4 ` | calls main |
   | 2nd main | 3 (true) | `3 ` | calls main |
   | 3rd main | 2 (true) | `2 ` | calls main |
   | 4th main | 1 (true) | `1 ` | calls main |
   | 5th main | 0 (false) | nothing | returns |

   The printf runs **before** the recursive call, so the output is **4 3 2 1**.

   ![Table of C storage classes auto, extern, static and register with their storage place, initial value, scope and lifetime](images/c-programming-storage-classes-overview.webp)
   *Figure: Storage classes in C. A static variable lives till the program ends. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (B) 1 2 3 4 would need the printf **after** the recursive call (printing while returning).
   - (C) 4 4 4 4 would happen if `i` were a normal (auto) variable reset to 5 on each call; that would print 4 forever until the stack overflows.
   - (D) 0 0 0 0 is what you get if the printf is placed after the recursive call: by then the shared static i is already 0.

   **Remember for the exam**

   - A static variable's default value is 0; an auto variable's default is garbage.
   - Static lives till the program ends but is visible only inside its block.
   - `--i` changes first then uses; `i--` uses the old value then changes.

   </details>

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

   answer: A — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (A) 0.** y is 0, so `y != 0` is false, and a false comparison in C gives the int value 0, which is stored in x and printed.

   `!=` is the **not-equal** operator. Like every relational and equality operator in C, it does not give `true`/`false` words; it gives an `int`: **1** if the relation holds and **0** if it does not. That number can be stored in an int variable directly, as done here.

   Step 1: `y = 0`.

   Step 2: `y != 0` asks "is 0 not equal to 0?" The answer is no, so the expression is **0**.

   Step 3: `x = 0`, and `printf("%d", x)` prints **0**.

   **Why the other options are wrong**

   - (B) 1 would need y to be non-zero.
   - (C) a big negative number: the result of a comparison is always exactly 0 or 1, never garbage.
   - (D) Compiler Error: storing a comparison result in an `int` is perfectly legal C.

   **Remember for the exam**

   - `==`, `!=`, `<`, `>`, `<=`, `>=` all give 1 (true) or 0 (false), of type `int`.
   - `!x` gives 1 if x is 0, else 0. So `!!x` turns any non-zero value into 1.
   - In conditions, any non-zero value counts as true, including negative numbers.

   </details>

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

   answer: b — 57  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 57.** `5*p+5.0` is computed in floating point as 57.5, and storing it in an `int` drops the fraction, so `a` is 57 and `%d` prints 57.

   When an expression mixes `int` and `float`/`double`, C first converts the int to floating point (**implicit type conversion** or "type promotion"), so the arithmetic is done without losing the .5. But when the result is **assigned** to an `int` variable, C converts it again, this time from floating point to integer. That conversion **truncates**: it simply throws away the fractional part (toward zero). It does not round.

   Step 1: `5 * p` = 5 x 10.5 = 52.5.

   Step 2: `52.5 + 5.0` = 57.5.

   Step 3: `int a = 57.5;` keeps only **57**.

   Step 4: `printf("%d\n", a)` prints `57`.

   **Why the other options are wrong**

   - (a) 57.500000 is how `%f` would print the floating value, but `a` is an int printed with `%d`.
   - (c) 57.000000 would need `%f` and a float variable.
   - (d) There is no error; assigning a double to an int is legal (some compilers only warn about possible data loss).

   **Remember for the exam**

   - Float to int conversion truncates toward zero: `(int)7.9` = 7, `(int)-7.9` = -7.
   - To round, use `(int)(x + 0.5)` for positive x, or the `round()` function from `math.h`.
   - Type promotion order in an expression: `char`/`short` -> `int` -> `long` -> `float` -> `double` -> `long double`.
   - A cast like `(int)` is **explicit** conversion; the assignment here is **implicit**.

   </details>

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

   answer: b — 57  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 57.** `5*p + 5.0` is 57.5, and storing a floating value into an `int` drops the fractional part, so `a` becomes 57.

   Step 1: `p` is a `float` holding 10.5.
   Step 2: `5 * p` — the `int` 5 is converted to floating point, so 5 × 10.5 = 52.5.
   Step 3: `52.5 + 5.0` — `5.0` is a `double`, so the sum is the double 57.5.
   Step 4: `int a = 57.5;` — converting a floating value to an integer type **truncates** toward zero (it cuts off the fraction, it does not round). So `a = 57`.
   Step 5: `printf("%d\n", a);` prints `57`.

   ```c
   float p = 10.5;
   int a = 5*p + 5.0;   /* 57.5 -> 57 */
   printf("%d\n", a);   /* 57 */
   ```

   **Why the other options are wrong**

   - (a) 57.500000 — that is what `%f` on the floating expression would show; `a` is an `int`.
   - (c) 57.000000 — `%d` prints an integer, so no decimal places appear.
   - (d) program has errors — the implicit conversion from double to int is legal in C (some compilers may only warn).

   **Remember for the exam**

   - In mixed arithmetic, the smaller type is promoted: `int` → `float` → `double`.
   - A floating constant like `5.0` is a `double`; `5.0f` is a `float`.
   - Floating → integer conversion truncates: `(int)7.9 = 7`, `(int)-7.9 = -7`.
   - `%d` for int, `%f` for float/double (6 decimal places by default), `%c` for char, `%lf` for double in `scanf`.

   </details>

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

   answer: A — 4 3 2 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (A) 4 3 2 1.** `i` is `static`, so the same copy is shared by every recursive call of `main()`. Each call decreases it by 1 and prints it, until `--i` becomes 0 and the recursion stops.

   This is the standard version of the question, with braces around the `if` body (the braces seem to have been lost when the paper was copied):

   ```c
   #include <stdio.h>
   int main() {
       static int i = 5;
       if (--i) {
           printf("%d ", i);
           main();
       }
       return 0;
   }
   ```

   A **static local variable** is created and initialised only once, when the program starts. It keeps its value between function calls. So the line `static int i = 5;` does **not** reset `i` on each call.

   Step 1: call 1 — `--i` makes i = 4 (true), prints `4`, calls `main()`.
   Step 2: call 2 — i = 3, prints `3`, calls `main()`.
   Step 3: call 3 — i = 2, prints `2`.
   Step 4: call 4 — i = 1, prints `1`.
   Step 5: call 5 — `--i` makes i = 0 (false), so nothing is printed and the calls return one by one.

   Output: `4 3 2 1`.

   Note: without braces, `main();` would run on every call even after `i` reaches 0, so it would continue printing -1, -2, … until the stack overflows. That is not among the options, so the intended code is the one with braces.

   **Why the other options are wrong**

   - (B) 1 2 3 4 — the print happens *before* the recursive call, so values come out in decreasing order.
   - (C) 4 4 4 4 — would happen only if `i` were a normal (auto) local, reset to 5 on every call — and then it would never stop.
   - (D) 0 0 0 0 — this is the output when `printf` is placed *after* the recursive `main()` call.

   **Remember for the exam**

   - `static` local: initialised once, lives for the whole program, default value 0.
   - `auto` local: new copy on each call, garbage if not initialised.
   - Calling `main()` recursively is legal in C (not in C++).

   </details>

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

   answer: A — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (A) 0.** `y` is 0, so the condition `y != 0` is false. In C a false comparison gives the integer 0, so `x = 0` and `printf` prints `0`.

   In C, a **relational operator** (`==`, `!=`, `<`, `>`, `<=`, `>=`) does not produce a separate Boolean type. It produces an `int`: **1 for true and 0 for false**. So it can be stored directly in an `int` variable.

   ```c
   int y = 0;
   int x = (y != 0);   /* 0 != 0 is false -> 0 */
   printf("%d", x);    /* prints 0 */
   ```

   If `y` had been any non-zero value, `x` would be exactly 1 (not the value of `y`).

   **Why the other options are wrong**

   - (B) 1 — that would be the result if `y` were non-zero (or if the operator were `==`).
   - (C) a big negative number — relational operators only give 0 or 1.
   - (D) compiler error — the code is valid C; storing a comparison result in an `int` is allowed.

   **Remember for the exam**

   - Relational and logical operators (`&&`, `||`, `!`) always give 0 or 1.
   - Any non-zero value counts as true in a condition; only 0 is false.
   - `!5` is 0, `!0` is 1, `!!7` is 1.
   - `x = (y = 0)` is assignment (gives 0), not comparison — a classic trap.

   </details>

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

   answer: c — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 0.** `x>y>z` is grouped left to right as `(x>y)>z`; `20>10` gives 1, and `1>5` gives 0.

   Both `>` operators have the same precedence, so **associativity** decides the order. Relational operators are left-to-right associative. Each comparison returns an `int`, 1 for true and 0 for false, and that 1 or 0 is what gets compared in the next step.

   Step 1: `20 > 10` is true, so it becomes **1**.

   Step 2: `1 > 5` is false, so it becomes **0**.

   Step 3: `printf("%d", 0)` prints **0**.

   **Why the other options are wrong**

   - (a) 20 and (b) 10: a comparison never returns one of its operands, only 1 or 0.
   - (d) 1: C does not read `x>y>z` as the maths chain "x > y and y > z".

   **Remember for the exam**

   - Relational operators (`<`, `>`, `<=`, `>=`) and equality operators (`==`, `!=`) are **left-to-right** associative.
   - They always give an `int`: **1** for true, **0** for false.
   - `a < b < c` does **not** test "b is between a and c". Write `a < b && b < c` instead.
   - Example: `10 < 20 < 5` becomes `1 < 5`, which is 1 (true) even though 20 < 5 is false.
   - Relational operators have higher precedence than `==` and `!=`, which are higher than `&&` and `||`.

   </details>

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

   answer: d — muli is printed thrice  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) muli is printed thrice.** The loop runs for k = 0.0, 1.0 and 2.0; at k = 3.0 the test `k < 3.0` fails.

   A `double` can be a loop counter. `k++` adds 1.0 to it. The body is just the one `printf`, so it runs once for every value of k that passes the test.

   | Round | k | `k < 3.0` | Output |
   |---|---|---|---|
   | 1 | 0.0 | true | muli |
   | 2 | 1.0 | true | muli |
   | 3 | 2.0 | true | muli |
   | - | 3.0 | false | stop |

   So "muli" is printed **3 times** (shown as `mulimulimuli`).

   **Why the other options are wrong**

   - (a) There is no run time error; a floating-point counter is legal C.
   - (b) The loop is not infinite, because k reaches exactly 3.0.
   - (c) Twice forgets the first round with k = 0.0.

   **Remember for the exam**

   - A `for` loop runs: initialise once, then test, body, update, test, body, update ... until the test is false.
   - `k++` works on `float` and `double` too; it adds 1.0.
   - Small whole numbers such as 0.0, 1.0, 2.0, 3.0 are stored **exactly** in a double, so the comparison is safe here.
   - Fractions such as 0.1 are **not** exact. A loop like `for (x = 0.0; x != 1.0; x += 0.1)` may never stop.
   - If the test were `k <= 3.0`, the body would run **four** times (0, 1, 2, 3).

   </details>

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

   answer: c — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 10.** The inner loop runs i times for each i from 0 to 4, so `count` = 0 + 1 + 2 + 3 + 4 = 10.

   In a nested loop the inner loop runs fully for every round of the outer loop. Here the inner limit is `j < i`, so the number of inner runs grows by one each time.

   | i | inner runs | count |
   |---|---|---|
   | 0 | 0 | 0 |
   | 1 | 1 | 1 |
   | 2 | 2 | 3 |
   | 3 | 3 | 6 |
   | 4 | 4 | 10 |

   The program prints **10**, which matches $n(n-1)/2 = 5 \times 4 / 2$.

   **Why the other options are wrong**

   - (a) 1 counts only one inner run.
   - (b) 5 is the number of outer rounds.
   - (d) 25 assumes the inner loop also runs 5 times every round.

   **Remember for the exam**

   | Inner loop | Total runs for outer `i = 0..n-1` |
   |---|---|
   | `j < n` | $n \times n$ |
   | `j < i` | $0+1+\dots+(n-1) = n(n-1)/2$ |
   | `j <= i` | $1+2+\dots+n = n(n+1)/2$ |

   - With n = 5: `j < i` gives 10, `j <= i` gives 15, `j < n` gives 25.
   - This is why such nested loops take $O(n^2)$ time.

   </details>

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

   answer: c — garbage values  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) garbage values.** Each variable is used in its own initialiser (`int i = i++`) before it has any value, so it starts as an uninitialised local variable and the program prints unpredictable (garbage) numbers.

   In C, a variable's **scope starts right after its own name** in the declaration. So in `int i = i++;` the `i` on the right side is the new `i` itself, which has not been given a value yet. A local (auto) variable that has not been initialised holds a **garbage value**, meaning whatever bits happened to be in that memory. Reading it, and also modifying it with `++` inside its own initialisation, is **undefined behaviour**: the C standard does not say what must happen, so the output can differ between compilers and runs.

   The commas here are not the comma operator; they just separate three declarations: `int i = i++;`, `int j = j++;`, `int k = k++;`. The code compiles (a compiler may only warn "variable is uninitialized when used within its own initialization"), and the printed numbers are unpredictable.

   **Why the other options are wrong**

   - (a) 1 1 1 would need each variable to start at 0 and then be incremented, but locals do not start at 0.
   - (b) 0 0 0 assumes local variables are zero-initialised; only `static` and global variables are.
   - (d) Error: this is legal syntax, so there is no compile error, only undefined behaviour.

   **Remember for the exam**

   - Auto (local) variables: default value is garbage. Static and global variables: default value is 0.
   - `i = i++;` and `printf("%d %d", i++, i++);` are also undefined behaviour.
   - Turn on warnings (`gcc -Wall`) to catch uses of uninitialised variables.
   - `void main()` is non-standard; the standard form is `int main(void)`.

   </details>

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

   answer: b — Compiler Error  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Compiler Error.** In C you cannot give a structure member a value inside the structure declaration, so `int x=3;` and `char name[] = "hello";` inside `struct xx` are rejected by the compiler.

   A **structure declaration** only describes a new type: what members it has and their types. It does not create any memory, so there is nothing to store the value 3 in yet. Values are given when you create a **variable** of that type, for example `struct xx v = {3, "hello"};`.

   There is a second problem: `char name[]` with no size is not allowed as an ordinary member (except as a "flexible array member" at the end of a struct, which cannot have an initialiser). So the compiler stops with errors such as "expected ';' at end of declaration list".

   A correct version:

   ```c
   struct xx {
       int x;
       char name[6];
   };
   struct xx v = {3, "hello"};
   ```

   **Why the other options are wrong**

   - (a) 3 hello: the program never gets to run, because compilation fails.
   - (c) Linking error: the problem is in the syntax of one file, which is found at compile time, before linking.
   - (d) None of these: (b) is correct.

   **Remember for the exam**

   - C: members cannot be initialised in the struct definition. C++11 and later allow default member initialisers like `int x = 3;`.
   - C99 designated initialisers: `struct xx v = {.x = 3, .name = "hello"};`.
   - If a struct variable has an initialiser list, members not listed become 0.
   - `malloc` returns uninitialised memory; `calloc` returns zero-filled memory.

   </details>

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

   answer: a — 12 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 12 4.** `sizeof` is a compile-time operator that only looks at the **type** of its operand and does not run it, so `i++` never happens; i stays 12 and j becomes `sizeof(int)` = 4.

   `sizeof` is an **operator**, not a function. For a normal (non variable-length-array) operand, the compiler works out the size from the type alone and puts that number into the code. The expression inside is never evaluated, so any side effect in it, such as `++`, an assignment or a function call, does not take place.

   Step 1: `i = 12`.

   Step 2: `i++` has type `int`, so `sizeof(i++)` is replaced by 4 at compile time. i is not changed.

   Step 3: `j = 4`.

   Step 4: `printf("%d %d", i, j)` prints **12 4**.

   **Why the other options are wrong**

   - (b) 13 4 assumes `i++` runs, but sizeof does not evaluate its operand.
   - (c) Compiler Error: `sizeof` may take any expression, so this is legal.
   - (d) 0 4 has no basis; i is never changed.

   **Remember for the exam**

   - `sizeof(a = 6)` also leaves `a` unchanged; `sizeof(f())` does not call `f`.
   - Exception: for a variable-length array (VLA) operand, sizeof is evaluated at run time.
   - `sizeof` returns a value of type `size_t` (unsigned).
   - Typical sizes: `char` 1 (always), `int` 4, `float` 4, `double` 8, pointer 8 on 64-bit / 4 on 32-bit systems.
   - For an array `int a[10]`, `sizeof(a)` = 40 and `sizeof(a)/sizeof(a[0])` = 10 elements.

   </details>

31. **How many times will loop iterate?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: cannot be decided.** The question asks how many times "the loop" runs, but the loop code was not printed with it in the source, so none of 9, 10, 8 or infinite can be checked.

   To count loop iterations you need three things from the code: the starting value of the counter, the test that ends the loop, and how the counter changes each round. Without the code none of these is known.

   **How to count iterations when the code is given**

   - `for (i = 0; i < n; i++)` runs **n** times.
   - `for (i = 1; i <= n; i++)` runs **n** times.
   - `for (i = 0; i <= n; i++)` runs **n + 1** times.
   - `for (i = a; i < b; i += s)` runs $\lceil (b - a) / s \rceil$ times when $b > a$.
   - `for (i = 1; i < n; i *= 2)` runs about $\log_2 n$ times.
   - A loop whose counter never reaches the end condition (for example `i--` with `i < 10`, or `x != 1.0` with steps of 0.1) can be **infinite**.

   **Remember for the exam**

   - Off-by-one mistakes come from `<` versus `<=`; check the first and last values by hand.
   - `for (;;)` and `while (1)` are deliberately infinite loops; they end only with `break` or `return`.
   - A `;` right after `for (...)` makes the body empty: the loop runs, but the next statement executes only once.

   </details>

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

   answer: b — 100  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 100.** x goes 0, 2, 4, ... 98, 100; when x becomes 100 the test `x < 100` is false, the loop stops, and 100 is printed.

   A `while` loop checks its condition **before** every round. The body here is the single statement `x += 2` (no braces), so only that line repeats. `x += 2` is short for `x = x + 2`.

   Step 1: x starts at 0. While x is 0, 2, 4, ..., 98, the test `x < 100` is true, so 2 is added each time.

   Step 2: When x is 98, the body runs once more and x becomes **100**.

   Step 3: Now `100 < 100` is false, so the loop ends.

   Step 4: The print statement runs once after the loop and shows **100**.

   The body ran 50 times (0 to 98 in steps of 2).

   **Why the other options are wrong**

   - a) 99 and c) 101 are odd; starting at 0 and adding 2 only ever gives even numbers.
   - d) 98 is the last value that **passed** the test, but the body still added 2 after that check.

   **Remember for the exam**

   - After a counting loop ends, the counter holds the **first value that failed** the test, not the last one that passed.
   - If the start were 1, x would go 1, 3, ..., 99, 101 and the answer would be 101.
   - `while` checks first (may run 0 times); `do-while` runs the body at least once.

   (The fragment writes `print(x)`; in real C it would be `printf("%d", x)`. The question clearly means "print x".)

   </details>

33. **Which is the correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*
   ```c
   int i = 4; printf("%d %d", +1,i++); printf("%d", i++);
   ```
   a) 4 5 6  
   b) 5 7 8  
   c) 6 4 6  
   d) 1 4 5

   answer: d — 1 4 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) 1 4 5.** `+1` is unary plus and is just 1; `i++` gives the old value 4 and then makes i 5; the second `printf` prints that 5. The exact output is `1 45`, and option d is the one with these numbers.

   **Unary plus** (`+x`) returns the value unchanged, so `+1` is simply 1. It is not "i + 1". **Post-increment** (`i++`) first hands over the current value of i to the expression, and only then adds 1 to i.

   Step 1: `i = 4`.

   Step 2: `printf("%d %d", +1, i++);` prints `1 4`. After this call i is 5.

   Step 3: `printf("%d", i++);` prints `5`, then i becomes 6.

   Step 4: The first format has no space or newline at the end, so the screen shows `1 45`. Read as numbers: 1, 4, 5.

   **Why the other options are wrong**

   - a) 4 5 6 misreads `+1` as the value of i and uses i one time too many.
   - b) 5 7 8 treats `+1` as `i + 1` and uses pre-increment values.
   - c) 6 4 6 has no valid evaluation order.

   **Remember for the exam**

   | Expression (i = 4) | Value used | i afterwards |
   |---|---|---|
   | `i++` | 4 | 5 |
   | `++i` | 5 | 5 |
   | `i--` | 4 | 3 |
   | `--i` | 3 | 3 |
   | `+i` | 4 | 4 |
   | `-i` | -4 | 4 |

   - Using `i++` twice in the **same** `printf` call (e.g. `printf("%d %d", i++, i++)`) is undefined behaviour. Here each call has only one, so the result is well defined.

   </details>

34. **Which is correct output?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*
   ```c
   int a = 100; int *p = &a +2; *p = 22; printf("%d", a);
   ```
   a) 100  
   b) 22  
   c) Error  
   d) Garbage value

   answer: a — 100  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) 100 (in practice).** `&a + 2` points to memory beyond the variable a, so writing 22 there does not change a, and `printf` prints 100. Strictly, this write is **undefined behaviour**, so the C standard guarantees nothing; exam keys take 100.

   `&a` is the address of a. **Pointer arithmetic** moves in steps of the pointed type: `&a + 2` means "2 ints after a", i.e. 8 bytes further if an int is 4 bytes. The C standard only allows a pointer to point inside an object or just one past its end, and it only allows **dereferencing** (`*p`) inside the object. `&a + 2` breaks both rules.

   Step 1: `a = 100` is stored at some address, say 1000.

   Step 2: `p = &a + 2` holds address 1008. That is not a.

   Step 3: `*p = 22` writes 22 into whatever is at 1008 (perhaps another variable, perhaps nothing useful). a is not touched.

   Step 4: `printf("%d", a)` prints **100**.

   On a real machine the stray write might corrupt another variable or even crash the program, which is why it is undefined behaviour.

   **Why the other options are wrong**

   - b) 22 would require p to point at a itself, i.e. `int *p = &a;`.
   - c) Error: the code compiles; pointer arithmetic on `&a` is not a syntax error.
   - d) Garbage value: a was set to 100 and nothing wrote to a, so it is not garbage.

   **Remember for the exam**

   - `p + n` moves `n * sizeof(*p)` bytes.
   - Valid range for a pointer into an object or array: from its start up to **one past the end**; dereference only inside it.
   - Writing outside an array (`a[10]` for `int a[10]`) is undefined behaviour, not a guaranteed error.
   - Subtracting two pointers into the same array gives the number of elements between them.

   </details>

35. **Find the correct output:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*
   ```c
   int a = 10,b = 20; a ^= b; b ^= a; a ^= b;
   printf("%d %d", a, b);
   ```
   a) 20 30  
   b) 10 30  
   c) 20 10  
   d) Garbage Value

   answer: c — 20 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 20 10.** The three statements `a ^= b; b ^= a; a ^= b;` are the classic **XOR swap**, which exchanges two values without a temporary variable.

   `^` is **bitwise XOR**: a result bit is 1 when the two bits are different, and 0 when they are the same. XOR has two useful properties: `x ^ x = 0` and `x ^ 0 = x`. So if you XOR a value twice with the same number, you get it back.

   In binary, 10 = `01010` and 20 = `10100`.

   Step 1: `a ^= b` gives a = 10 ^ 20 = `11110` = 30. (b = 20)

   Step 2: `b ^= a` gives b = 20 ^ 30 = `01010` = **10**. (this is the old a)

   Step 3: `a ^= b` gives a = 30 ^ 10 = `10100` = **20**. (this is the old b)

   `printf("%d %d", a, b)` prints **20 10**.

   **Why the other options are wrong**

   - a) 20 30 has the right new a, but gives b the in-between value 30 from step 1.
   - b) 10 30 keeps the old a and the in-between value 30, as if the swap stopped after step 1.
   - d) Garbage Value: every step works on initialised values, so the result is fully defined.

   **Remember for the exam**

   | a op b (10, 20) | Result |
   |---|---|
   | `a & b` | 0 |
   | `a \| b` | 30 |
   | `a ^ b` | 30 |

   - Other swaps without a temp: `a = a + b; b = a - b; a = a - b;` (may overflow) and `a = a * b; b = a / b; a = a / b;` (fails if one is 0).
   - XOR swap of a variable with itself (`x ^= x`) makes it 0, so it must not be used when both names refer to the same memory.

   </details>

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

   answer: d — 05  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. 05.** `printf("0")` prints 0 and returns 1 (one character printed); 1 is true, so `i = 5`; then `printf("%d", i)` prints 5 next to the 0.

   The key fact is that `printf` returns the **number of characters it printed**. This return value can be used like any other int, for example as an `if` condition. In C, any non-zero value is true.

   Step 1: The `if` condition calls `printf("0")`. Screen: `0`. Return value: 1.

   Step 2: 1 is true, so `i = 5`. The `else` branch is skipped.

   Step 3: `printf("%d", i)` prints `5`.

   Final output: **05**.

   **Why the other options are wrong**

   - a. 3 assumes the condition is false and ignores the printed 0.
   - b. 5 is right about i but forgets that the condition itself printed 0.
   - c. 03 would be correct only if `printf` returned 0, but it returns 1 here.

   **Remember for the exam**

   | Function | What it returns |
   |---|---|
   | `printf()` | number of characters printed (negative on error) |
   | `scanf()` | number of input items successfully read (`EOF` on input failure) |
   | `puts()` | a non-negative value on success |

   - In C, any non-zero value is **true** and `0` is **false**.
   - `printf("%d", printf("Hello"))` prints `Hello5`.
   - `if (printf(""))` is false, because an empty string prints 0 characters.

   </details>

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

   answer: a — 13  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. 13.** Each call adds x to y and lowers x by 1 until x is 0: fun(4,3) -> fun(3,7) -> fun(2,10) -> fun(1,12) -> fun(0,13), which returns 13.

   This is a **recursive** function: it calls itself with smaller input until it reaches a **base case** that returns a value directly. The base case here is `x == 0`, which returns y. Every other call passes `x - 1` and `x + y` onward. It is **tail recursion**, because the recursive call is the last thing the function does.

   | Call | x == 0? | Next call |
   |---|---|---|
   | fun(4, 3) | no | fun(3, 4+3) = fun(3, 7) |
   | fun(3, 7) | no | fun(2, 3+7) = fun(2, 10) |
   | fun(2, 10) | no | fun(1, 2+10) = fun(1, 12) |
   | fun(1, 12) | no | fun(0, 1+12) = fun(0, 13) |
   | fun(0, 13) | yes | returns **13** |

   In general fun(x, y) = y + x + (x-1) + ... + 1 = $y + x(x+1)/2$. For (4, 3): 3 + 10 = 13.

   **Why the other options are wrong**

   - b. 12 is the value of y one step too early (at fun(1,12)).
   - c. 9 and d. 10 come from adding only some of the terms; 10 is 4+3+2+1 without the starting y.

   **Remember for the exam**

   - Every recursive function needs a base case; without one it recurses until a **stack overflow**.
   - Each call gets its own stack frame (activation record) holding its parameters and locals.
   - Recursion depth here is x + 1 calls.
   - Tail-recursive functions can be turned into loops easily by a compiler.

   </details>

38. **Find Output:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. 0, f.** The struct holds three chars in a row; casting its address to `char*` and adding 1 and 2 reaches the 2nd and 3rd members, `'0'` and `'c'+3`. Since `'c'` is 99, 99 + 3 = 102 is `'f'`, and `%c` prints the characters without quotes: `0, f`.

   A `struct` stores its members one after another in memory. Members of type `char` are 1 byte each and need no padding between them, so `x`, `y`, `z` sit at byte offsets 0, 1 and 2. Casting `node2` to `char*` lets us step through the struct one byte at a time, because adding 1 to a `char*` moves exactly 1 byte.

   Step 1: `node1 = {'1', '0', 'c'+3}` gives x = '1', y = '0', z = 102 = 'f'.

   Step 2: `*((char*)node2 + 1)` is the byte at offset 1, which is y = `'0'`.

   Step 3: `*((char*)node2 + 2)` is the byte at offset 2, which is z = `'f'`.

   Step 4: `printf("%c, %c", ...)` prints **0, f**.

   **Why the other options are wrong**

   - b. 0, c+3: `'c'+3` is an arithmetic expression evaluated to 102, not text.
   - c. '0', 'c+3' and d. '0', 'f': `%c` prints only the character itself; the single quotes are never printed.

   **Remember for the exam**

   - This is a variation of GATE CS 2018, where the third member is `'a'+2` and the answer is `0, c`.
   - `'a'` = 97, `'c'` = 99, `'f'` = 102, `'0'` = 48, `'1'` = 49.
   - Adding n to a `T*` pointer moves `n * sizeof(T)` bytes; for `char*` that is n bytes.
   - Members of other types (int, double) may have **padding** bytes between them for alignment, so byte offsets are not always the sum of sizes.

   </details>

39. **What is the correct output of the following C program statements?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*
   ```c
   int array[]={6, 7, 8, 9, 0, 1, 2, 4, 5, 6}, *p=array+5;
   printf("%d\n",p[1]);
   ```
   a. 1  
   b. 2  
   c. 3  
   d. Compile Error

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. 2.** `p = array + 5` points to `array[5]`, and `p[1]` means `*(p + 1)`, which is `array[6]` = 2.

   An array name used in an expression turns into a pointer to its first element. So `array + 5` is the address of `array[5]`. The subscript operator works on any pointer: `p[i]` is defined as `*(p + i)`. So `p[1]` is "one element after where p points".

   The declaration `int array[] = {...}, *p = array + 5;` declares two things: the array and an `int*` named p.

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | Value | 6 | 7 | 8 | 9 | 0 | 1 | **2** | 4 | 5 | 6 |
   | Pointer | | | | | | p | p+1 | | | |

   Step 1: p points to `array[5]` = 1.

   Step 2: `p[1]` = `*(p + 1)` = `array[6]` = **2**.

   **Why the other options are wrong**

   - a. 1 is `p[0]` (`*p`), not `p[1]`.
   - c. 3 is not in the array at all.
   - d. Compile Error: declaring a pointer in the same statement as the array and indexing a pointer are both legal.

   **Remember for the exam**

   - `a[i]` = `*(a + i)` = `*(i + a)` = `i[a]`; all four are the same.
   - `p[-1]` is allowed if it stays inside the array: here `p[-1]` = `array[4]` = 0.
   - `sizeof(array)` gives the whole array size (40 bytes here), but `sizeof(p)` gives only the pointer size.

   </details>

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

   answer: c — x*y  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. x*y.** The function adds x once for every step that y counts down to 0, so it adds x to itself y times, which is multiplication by repeated addition.

   The function is **recursive**. Its base case is `y == 0`, which returns 0 (anything times 0 is 0). Otherwise it returns `x + fun(x, y-1)`, which is the rule $x \cdot y = x + x \cdot (y-1)$.

   Example with fun(3, 4):

   ```text
   fun(3,4) = 3 + fun(3,3)
            = 3 + 3 + fun(3,2)
            = 3 + 3 + 3 + fun(3,1)
            = 3 + 3 + 3 + 3 + fun(3,0)
            = 3 + 3 + 3 + 3 + 0 = 12 = 3 * 4
   ```

   So fun(x, y) = **x * y** (for y >= 0).

   **Why the other options are wrong**

   - a. x+y: x is added y times, not just once to y. fun(3,4) gives 12, not 7.
   - b. x+x*y: the base case returns 0, not x, so there is no extra x. That would give 15.
   - d. xy (x to the power y) would need repeated **multiplication**; fun(3,4) would then be 81.

   **Remember for the exam**

   - Recursive power: `pow(a, b) = a * pow(a, b-1)`, base case `b == 0` returns 1.
   - Recursive sum 1..n: `sum(n) = n + sum(n-1)`, base case `n == 0` returns 0.
   - Recursive factorial: `fact(n) = n * fact(n-1)`, base case `fact(0) = 1`.
   - This multiplication function makes y + 1 calls, so it runs in $O(y)$ time and uses $O(y)$ stack space.
   - If y is negative, it never reaches 0 and recurses until stack overflow.

   </details>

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

   answer: d — 05  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 05.** The `if` condition itself prints 0, and since `printf` returns 1 (the number of characters printed), the condition is true, `i = 5`, and 5 is printed right after the 0.

   `printf()` returns an `int`: the count of characters it wrote to the screen. You can use that return value anywhere an int is allowed, including inside an `if`. In C, any non-zero value is treated as true.

   Step 1: `printf("0")` prints **0** and returns 1.

   Step 2: `if (1)` is true, so `i = 5` runs and the `else` is skipped.

   Step 3: `printf("%d", i)` prints **5** directly after the 0.

   Output: **05**.

   **Why the other options are wrong**

   - (a) 3: the condition is not false, and this ignores the printed 0.
   - (b) 5: correct value of i, but it forgets that the condition already printed 0.
   - (c) 03: this assumes `printf` returns 0; it returns 1 here.

   **Remember for the exam**

   | Function | What it returns |
   |---|---|
   | `printf()` | number of characters printed (negative on error) |
   | `scanf()` | number of input items successfully read (`EOF` on input failure) |
   | `puts()` | a non-negative value on success |

   - In C, any non-zero value is **true** and `0` is **false**.
   - `printf("%d", printf("Hello"))` prints `Hello5`.
   - `if (printf(""))` is false, because an empty string prints 0 characters.

   </details>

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

   answer: b — 57  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 57.** The value of `5*p+5.0` is `57.5`, and storing a floating value in an `int` throws away the fractional part.

   **Step-by-step trace**

   ```c
   float p = 10.5;
   int a = 5*p + 5.0;   /* 5*10.5 = 52.5, 52.5 + 5.0 = 57.5 */
   printf("%d\n", a);   /* prints 57 */
   ```

   - Step 1: `5*p` mixes an `int` and a `float`. C first converts the `int` 5 to floating type (this is called *implicit type conversion* or *type promotion*), so the result is `52.5`.
   - Step 2: `52.5 + 5.0` gives `57.5` (`5.0` is a `double` constant).
   - Step 3: The result is assigned to `int a`. Converting a floating value to an integer type **truncates** it, which means it simply cuts off the part after the decimal point. It does not round. So `a = 57`.
   - Step 4: `%d` prints an integer, so the output is `57`.

   **Why the other options are wrong**

   - a) `57.500000` is what `%f` would print for a `float`/`double`, but `a` is an `int`.
   - c) `57.000000` would need `%f` and a floating variable; `a` holds no decimal part at all.
   - d) The code is perfectly legal C. Assigning a `double` to an `int` is allowed; at most the compiler gives a warning.

   **Remember for the exam**

   | Expression | Result |
   |---|---|
   | `int x = 7.9;` | `7` (truncation, not rounding) |
   | `int x = -7.9;` | `-7` (truncates toward zero) |
   | `5/2` | `2` (integer division) |
   | `5/2.0` | `2.5` (one floating operand makes it floating) |
   | `(int)3.99` | `3` (explicit cast) |

   - `%d` is for `int`, `%f` for `float`/`double` (6 digits after the point by default), `%c` for `char`.

   </details>

43. **If any error occurs due to violation of programming rule is ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Syntax error  
   b) Run-time Errors  
   c) Linker Errors  
   d) Logical Errors

   answer: a — Syntax error  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Syntax error.** An error caused by breaking the grammar rules of the programming language is a *syntax error*, and the compiler reports it before the program can run.

   Every programming language has fixed grammar rules, called its *syntax*: where a semicolon goes, how brackets are paired, how a keyword is spelled, and so on. When the code breaks one of these rules, the compiler cannot understand it and stops with a syntax error. Common examples in C are a missing `;`, an unclosed `{`, or an invalid variable name such as `int 2x;`.

   ```c
   int a = 10      /* missing semicolon -> syntax error */
   printf("%d", a);
   ```

   ![Flowchart of C compilation: source file goes to preprocessor (.i file), compiler (.s assembly), assembler (.o object code) and linker (executable)](images/c-programming-compilation-process-stages.png)
   *Figure: Stages of the C compilation process. Source: GeeksforGeeks.*

   Syntax errors are found at the **compiler** stage of the figure, and linker errors at the **linker** stage. Run-time errors appear only after the executable starts running.

   **Why the other options are wrong**

   - b) A *run-time error* happens while the program is running (for example dividing by zero), not because a grammar rule was broken.
   - c) A *linker error* happens when the linker cannot find a function or variable, e.g. writing `Main()` instead of `main()`.
   - d) A *logical error* is code that compiles and runs but gives the wrong result, e.g. using `+` where `-` was needed.

   **Remember for the exam**

   | Error type | When it is found | Example |
   |---|---|---|
   | Syntax error | Compile time | missing `;` |
   | Semantic error | Compile time | `a + b = c;` (lvalue required) |
   | Linker error | Link time | `undefined reference to main` |
   | Run-time error | During execution | `x / 0`, invalid pointer access |
   | Logical error | Never reported; output is wrong | `for(i=0;i<3;i++);` stray semicolon |

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: the program prints `-2 1 0 1`.** `++i` makes `i` equal to `-2`, which is non-zero (true), so `||` skips its right side completely and `j` and `k` are never incremented.

   **Step 1: find how the expression is grouped.** `&&` has higher precedence than `||`, so the line is read as:

   ```c
   m = (++i) || ((++j) && (++k));
   ```

   **Step 2: evaluate the left side of `||`.** `++i` is a *pre-increment*: it adds 1 first and then gives the new value. `i` goes from `-3` to `-2`. In C any non-zero value counts as *true*, so `-2` is true.

   **Step 3: short-circuit.** *Short-circuit evaluation* means `||` stops as soon as its left operand is true, because the whole result is already known to be true. So `(++j) && (++k)` is never executed. `j` stays `1` and `k` stays `0`.

   **Step 4: value of `m`.** A logical operator in C always gives `1` (true) or `0` (false), never `-2`. So `m = 1`.

   ```c
   printf("%d %d %d %d", i, j, k, m);   /* -2 1 0 1 */
   ```

   **Remember for the exam**

   - `A || B`: if `A` is true, `B` is skipped. `A && B`: if `A` is false, `B` is skipped.
   - Precedence: `!` > relational (`<`, `==`) > `&&` > `||` > `?:` > `=`.
   - `&&`, `||`, `?:` and the comma operator are *sequence points*: the left side is fully finished before the right side starts.
   - The result of `&&`, `||`, `!` and relational operators is always `0` or `1`.
   - Classic variant: `i = -1; m = ++i && ++j;` makes `i = 0`, so `++j` is skipped and `m = 0`.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: the program prints `22`.** The `switch` has no `break` until `default`, so control *falls through* several cases and `i` jumps quickly past 20.

   *Fall-through* means: once a `case` label matches, C runs that case **and every case below it** until it meets a `break` (or the end of the `switch`).

   **Trace**

   | Loop pass | `i` at switch | Cases that run | `i` after switch | after `i++` |
   |---|---|---|---|---|
   | 1st | 0 | case 0 (+5), case 1 (+2), case 5 (+5), default (+4), break | 16 | 17 |
   | 2nd | 17 | only default (+4), break | 21 | 22 |

   - Pass 1: `i = 0` matches `case 0`. `i` becomes 5, then falls into `case 1` (7), `case 5` (12), and `default` (16). `break` leaves the switch. The loop's `i++` makes it 17.
   - Pass 2: 17 is less than 20, so the loop body runs again. 17 matches no case, so only `default` runs: `i = 21`. Then `i++` makes it 22.
   - Check: 22 < 20 is false, the loop ends and `printf` prints `22`.

   Note that changing the loop variable inside the body is legal in C; the loop just uses the new value.

   **Remember for the exam**

   - Without `break`, every case after the matching one also runs (fall-through).
   - `default` is optional and can be written anywhere; it runs when no case matches (and is also reached by fall-through).
   - If no case matches and there is no `default`, the switch body runs nothing.
   - `case` labels must be integer constant expressions (`int`, `char`, enum); `float` and strings are not allowed.
   - Duplicate case values are a compile error.

   </details>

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

   answer: b — 99, 11  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 99, 11.** `(a=99)` is an assignment, not a comparison; its value is 99, which is non-zero (true), so the conditional operator picks `b = 11` and `c` becomes 11.

   **How the line is read**

   ```c
   c = (a=99) ? b = 11 : 20;
   /* grouped as: c = ( (a=99) ? (b=11) : 20 ); */
   ```

   - Step 1: `a = 99` stores 99 in `a`. An assignment expression has the value that was stored, so the condition is `99`.
   - Step 2: In C, any non-zero value is *true*. So the *conditional operator* `?:` (also called the *ternary operator*, because it has three parts) chooses the middle part.
   - Step 3: The middle part `b = 11` stores 11 in `b` and has the value 11.
   - Step 4: `c = 11`.
   - `printf("%d, %d", a, c);` prints `99, 11`.

   The middle operand of `?:` may be any expression, including an assignment, so this code compiles (tested: it prints `99, 11`).

   **Why the other options are wrong**

   - a) `11, 99` swaps the two values.
   - c) `20, 11` would need `a` to stay 10 or become 20; `a` is set to 99.
   - d) `99, 20` would need the condition to be false, but 99 is true.

   **Remember for the exam**

   - `=` assigns, `==` compares. `if (a = 0)` is always false; `if (a = 5)` is always true.
   - Syntax: `condition ? value_if_true : value_if_false`.
   - `?:` is right-associative: `x ? 1 : y ? 2 : 3` means `x ? 1 : (y ? 2 : 3)`.
   - `?:` has lower precedence than `||` but higher than `=`.
   - Only one of the last two operands is evaluated.

   </details>

47. **What will be the output of following code?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*
   ```c
   int x=5, y=5, z=5;
   printf("%d", ++z+y-1-y+z+x++);
   ```
   a) 15  
   b) 17  
   c) 16  
   d) 19

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 16** (the result GCC and Clang print). Note that the expression both changes `z` (`++z`) and reads `z` again without a sequence point, so strictly by the C standard it is *undefined behaviour*; exams expect the usual compiler result, 16.

   **Step-by-step (as compilers actually do it)**

   ```c
   int x = 5, y = 5, z = 5;
   printf("%d", ++z + y - 1 - y + z + x++);
   ```

   - `++z` is a *pre-increment*: `z` becomes 6 and the value used is 6.
   - The later `z` then reads 6.
   - `x++` is a *post-increment*: it gives the **old** value 5 and only afterwards makes `x` equal to 6.
   - So the sum is `6 + 5 - 1 - 5 + 6 + 5 = 16`. Tested with Clang: it prints `16`.

   **Why the other options are wrong**

   - a) 15 comes from forgetting that `++z` already made `z` 6 for the second `z` (6+5-1-5+5+5).
   - b) 17 comes from using the new value of `x` (6) instead of the old value 5.
   - d) 19 does not come from any sensible ordering.

   **Remember for the exam**

   | Form | Value used | Variable after |
   |---|---|---|
   | `++x` (pre) | new value (x+1) | x+1 |
   | `x++` (post) | old value (x) | x+1 |
   | `--x` / `x--` | same idea, minus 1 | x-1 |

   - A *sequence point* is a place where all earlier side effects are finished: end of a statement `;`, `&&`, `||`, `?:`, comma operator.
   - Changing a variable and reading it (or changing it twice) between two sequence points, as in `i = i++` or `++z + z`, is undefined behaviour. Compilers usually warn: "unsequenced modification and access".

   </details>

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

   answer: c — 6 4 6  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 6 4 6** — the output of GCC, which is what this exam expects. Strictly, `printf("%d%d", ++i, i++)` changes `i` twice without a sequence point, so it is *undefined behaviour* and other compilers can print something else (Clang prints `5 5 6`).

   **How GCC produces 6 4 6**

   GCC usually evaluates function arguments from **right to left**:

   - Step 1: The right argument `i++` is evaluated first. *Post-increment* gives the old value **4**, then `i` becomes 5.
   - Step 2: The left argument `++i` makes `i` 6. GCC passes the final value of `i`, which is **6**.
   - Step 3: The first `printf` prints `64`.
   - Step 4: `printf("%d ", i++);` prints the current value **6** (then `i` becomes 7).

   So the screen shows `646`, written in the option as `6 4 6`.

   **Why the other options are wrong**

   - a) `5 4 6` assumes `++i` passes 5, but GCC uses the final value of `i` (6).
   - b) `5 7 8` does not follow from any evaluation order.
   - d) `4 5 7` treats `++i` like a post-increment.

   **Remember for the exam**

   - The C standard does **not** fix the order in which function arguments are evaluated. It is *unspecified*.
   - The comma between function arguments is **not** the comma operator and is **not** a sequence point.
   - Modifying the same variable twice inside one call, like `printf("%d %d", i++, i++)`, is undefined behaviour; output depends on the compiler.
   - In exam MCQs of this type, the expected answer is the GCC (right-to-left) result.
   - Safe way: do the increments in separate statements before printing.

   </details>

49. **What will be the output of the given line?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 955], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*
   ```c
   printf("%d",sizeof(int));
   ```
   a) 2  
   b) 4  
   c) 1  
   d) 8

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 4.** On today's normal 32-bit and 64-bit compilers (GCC, Clang, MSVC) an `int` takes 4 bytes, so `sizeof(int)` is 4.

   `sizeof` is a compile-time *operator* (not a function) that gives the number of bytes a type or variable uses in memory. Its result type is `size_t`, an unsigned integer type. The C standard only says an `int` must be **at least 16 bits** (2 bytes); the exact size depends on the compiler and machine. Old 16-bit compilers like Turbo C gave 2, but the standard exam answer for a modern system is 4. (Tested on a 64-bit machine: it prints 4.)

   **Why the other options are wrong**

   - a) 2 is the size on old 16-bit compilers such as Turbo C, not on modern systems.
   - c) 1 is the size of `char`, which is always exactly 1 byte by definition.
   - d) 8 is the usual size of `double`, `long long`, or a pointer on a 64-bit system.

   **Remember for the exam** (typical 64-bit Linux, GCC)

   | Type | Size (bytes) | Format |
   |---|---|---|
   | `char` | 1 | `%c` |
   | `short` | 2 | `%hd` |
   | `int` | 4 | `%d` |
   | `long` | 8 (4 on Windows) | `%ld` |
   | `long long` | 8 | `%lld` |
   | `float` | 4 | `%f` |
   | `double` | 8 | `%lf` / `%f` |
   | pointer | 8 (4 on 32-bit) | `%p` |

   - `sizeof(char)` is always 1.
   - The proper format for printing `sizeof` is `%zu`, because it returns `size_t`.

   </details>

50. **Which for loop statement is invalid?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*  
   a) for(int x=10; k<=5; x/9)  
   b) for(int x=10; x>=2; --x)  
   c) for(int x=10; x>=200; x=3*x)  
   d) for(int x=10; x>=0; x+=2)

   answer: a — for(int x=10; k<=5; x/9)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) `for(int x=10; k<=5; x/9)`.** The condition uses a variable `k` that was never declared, so the compiler stops with an error ("use of undeclared identifier `k`").

   A `for` loop has three parts separated by semicolons: `for (initialization; condition; update)`. Each part must be a valid expression made of declared variables. In option (a), `k` does not exist, so the line cannot compile. (Its update `x/9` is also useless, because it computes a value and throws it away, but that alone is legal.)

   **Why the other options are valid**

   - b) `for(int x=10; x>=2; --x)` counts down 10, 9, …, 2 and stops. Normal loop.
   - c) `for(int x=10; x>=200; x=3*x)` is valid. The condition `10 >= 200` is false at the start, so the body runs **zero** times, but a loop that never runs is still a correct statement.
   - d) `for(int x=10; x>=0; x+=2)` is valid syntax. `x` keeps growing (10, 12, 14, …), so the condition stays true and the loop is (practically) infinite, but it compiles.

   **Remember for the exam**

   - All three parts of `for` are optional: `for(;;)` is a legal infinite loop.
   - The two semicolons inside `for( ; ; )` are compulsory.
   - Declaring a variable inside `for(int x = ...)` is allowed from C99 onward; such `x` is visible only inside the loop.
   - "Invalid" in such MCQs means a compile error (undeclared variable, missing semicolon), not a loop that runs zero times or forever.

   </details>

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

   answer: b — 1-  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) `1-`.** A `do-while` loop runs its body once **before** it checks the condition, so `1-` is printed once; then `i <= 0` is false and the loop ends.

   **Trace**

   - `i = 1`.
   - The body runs: `printf("%d-", i++)` prints `1-`. Because `i++` is a *post-increment*, it prints the old value 1, then `i` becomes 2.
   - Condition check: `2 <= 0` is false, so the loop stops.
   - Output: `1-` (tested: it prints `1-`).

   ![Flowchart of a do-while loop: the loop body executes first, then the condition is tested; if true it goes back to the body, if false the loop ends](images/c-programming-do-while-loop-flowchart.png)
   *Figure: do-while loop flowchart — the body runs before the test. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - a) `1-2-` would need the condition to be true after the first pass, but `2 <= 0` is false.
   - c) "No output" is what a plain `while (i <= 0)` loop would give, because it tests first. `do-while` always runs at least once.
   - d) There is no infinite loop: `i` only grows, and the condition is already false after the first pass.

   **Remember for the exam**

   | Loop | Type | Minimum runs |
   |---|---|---|
   | `for` | entry-controlled (test first) | 0 |
   | `while` | entry-controlled (test first) | 0 |
   | `do-while` | exit-controlled (test last) | 1 |

   - `do { ... } while (cond);` needs a semicolon after the `while( )`.

   </details>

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

   answer: c — No output (Output screen will be empty)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) No output (output screen will be empty).** The program is valid C, but `main` only returns 0 and never prints anything.

   **What happens**

   - `#include<stdio.h>` is fine even though nothing from it is used.
   - `int main() { return 0; }` is the smallest complete C program. It compiles without errors.
   - When it runs, `main` immediately returns `0` to the operating system. A return value of 0 means "the program finished successfully". Returning a value is **not** printing it, so nothing appears on the screen.

   **Why the other options are wrong**

   - a) Garbage output appears only when you print something uninitialised (for example `printf("%d", x);` with `x` not set). Here nothing is printed.
   - b) There is no compile error: the syntax is complete and correct.
   - d) There is no run-time error: no division by zero, no invalid memory access, nothing that can fail.

   **Remember for the exam**

   - Every C program starts executing at `main()`.
   - `return 0;` (or `exit(0)`, `EXIT_SUCCESS`) means success; a non-zero value usually means failure.
   - From C99, if `main` reaches its closing `}` without `return`, it returns 0 automatically.
   - Standard forms: `int main(void)` and `int main(int argc, char *argv[])`. `void main()` is not standard C.
   - Output only happens through functions like `printf`, `puts`, `putchar`.

   </details>

53. **Which type of following errors is generated when the program is being execute?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   A) Syntax error  
   B) Semantic error  
   C) Run-time error  
   D) Linker error

   answer: C — Run-time error  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Run-time error.** An error that appears only while the program is executing (after it has compiled successfully) is a *run-time error*.

   A program goes through two big phases: first it is **compiled and linked** into an executable, then the executable is **run**. Some mistakes cannot be seen by the compiler, because they depend on values that exist only while the program runs. For example:

   ```c
   int n = 0;
   int x = 10 / n;   /* compiles fine, but crashes when executed: division by zero */
   ```

   Other common run-time errors are accessing an array out of bounds, dereferencing a `NULL` pointer (segmentation fault), and running out of memory.

   **Why the other options are wrong**

   - A) A *syntax error* (missing `;`, unbalanced braces) is caught by the compiler **before** execution.
   - B) A *semantic error* (for example `a + b = c;`, or using a variable of the wrong type) is also reported at compile time; the grammar is fine but the meaning is invalid.
   - D) A *linker error* (for example `undefined reference to 'main'`) happens while building the executable, before it can run.

   **Remember for the exam**

   | Error | Detected by / when | Typical example |
   |---|---|---|
   | Syntax | compiler, compile time | missing semicolon |
   | Semantic | compiler, compile time | `a + b = c;` |
   | Linker | linker, link time | `Main()` instead of `main()` |
   | Run-time | during execution | divide by zero, segmentation fault |
   | Logical | not detected; wrong output | wrong formula, `=` vs `==` |

   </details>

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

   answer: C — d  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) d.** The `%c` format prints the character whose ASCII code equals the given number, and ASCII code 100 is the small letter `d`.

   In C a character is stored as a small integer, its *ASCII code* (ASCII is the American Standard Code for Information Interchange, a table that gives each character a number from 0 to 127). So `printf("%c", 100)` does not print the digits 1, 0, 0; it looks up code 100 and prints that character.

   Quick way to find it: `'a'` is 97, so 98 is `b`, 99 is `c`, and **100 is `d`**. (Tested: the program prints `d`.)

   ![ASCII table showing decimal, hexadecimal and character columns for codes 0 to 127; decimal 100 is the letter d](images/c-programming-ascii-table.png)
   *Figure: ASCII table — decimal 100 is 'd'. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - A) `100` would be printed by `%d`, not `%c`.
   - B) C never converts numbers into English words.
   - D) `0` has no connection; the character for code 0 is the invisible null character, and the digit `'0'` has code 48.

   **Remember for the exam**

   | Character | ASCII code |
   |---|---|
   | `'0'` … `'9'` | 48 … 57 |
   | `'A'` … `'Z'` | 65 … 90 |
   | `'a'` … `'z'` | 97 … 122 |
   | space | 32 |
   | `'\0'` (null) | 0 |
   | newline `'\n'` | 10 |

   - Small letter = capital letter + 32 (`'a' - 'A' == 32`).
   - `printf("%d", 'A')` prints `65`; `printf("%c", 65)` prints `A`.
   - Standard ASCII is 7-bit (128 characters); extended ASCII is 8-bit (256).

   </details>

55. **What will be a value of x?** *[JU CSE Admission 2016 nipu bhai mcq 311]*  
   ```c
   int number = 4;
   printf ("x=%d", (number < 0) ? -1 : (number == 0) ? 0 : 1);
   ```

   (a) 1  
   (b) -1  
   (c) 0  
   (d) None

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1.** `number` is 4, which is not less than 0 and not equal to 0, so the nested conditional operator gives `1`, and the program prints `x=1`.

   The *conditional operator* `?:` (ternary operator) works like a small if-else: `condition ? value_if_true : value_if_false`. It is *right-associative*, so a chain is grouped from the right:

   ```c
   (number < 0) ? -1 : ((number == 0) ? 0 : 1)
   ```

   **Trace with `number = 4`**

   - `number < 0` → `4 < 0` is false, so go to the part after the first `:`.
   - `number == 0` → `4 == 0` is false, so take the last value, `1`.
   - `printf("x=%d", 1)` prints `x=1` (tested).

   This expression is a classic "sign" function: it gives -1 for negative numbers, 0 for zero, and 1 for positive numbers.

   **Why the other options are wrong**

   - (b) -1 is returned only when `number` is negative.
   - (c) 0 is returned only when `number` is exactly 0.
   - (d) "None" is wrong because the expression clearly gives 1.

   **Remember for the exam**

   - `?:` is the only *ternary* operator in C (it takes three operands).
   - Only one of the two result expressions is evaluated.
   - Precedence: `?:` is lower than relational and logical operators, but higher than assignment `=` and the comma operator.
   - `max = (a > b) ? a : b;` is the usual way to find the bigger of two numbers.

   </details>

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

   answer: d — Compiler Error  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. Compiler Error.** `i` is declared `const`, which makes it read-only, so `i++` (which tries to change it) is rejected by the compiler.

   The *`const` qualifier* tells the compiler that a variable's value must never change after it is initialised. Any statement that tries to modify it, such as `i = 6;`, `i++`, `++i` or `i += 1`, is a compile-time error. GCC reports "increment of read-only variable 'i'"; Clang reports "cannot assign to variable 'i' with const-qualified type 'const int'" (tested). Because the program does not compile, it produces no output at all.

   **Why the other options are wrong**

   - a. 5 would be printed only if the `i++` line were removed.
   - b. 6 would be printed only if `i` were an ordinary (non-const) `int`.
   - c. 0 has no basis; nothing sets `i` to 0.

   (`void main()` is not standard C, but many compilers accept it with a warning; the real error here is `i++`.)

   **Remember for the exam**

   - A `const` variable must be given its value when declared: `const int i = 5;`.
   - `const int *p` → the value pointed to cannot change through `p`; `p` itself can move.
   - `int *const p` → the pointer cannot change; the value it points to can.
   - `const int *const p` → neither can change.
   - `#define PI 3.14` is replaced by the preprocessor and has no type; `const float PI = 3.14;` has a type and obeys scope rules.

   </details>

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

   answer: d — Compile error  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Compile error.** `i` is a `const int`, so the statement `i++` tries to change a read-only variable and the compiler refuses to build the program.

   `const` means "this value may not be modified after initialisation". The increment operator `++` both reads and **writes** its operand, so using it on a `const` variable is an error caught at compile time (GCC: "increment of read-only variable 'i'"). Since nothing is compiled, nothing is printed.

   This version also has `return 0;` inside `void main()`. A `void` function must not return a value, so that line is a second problem (a warning or error depending on the compiler). Either way, the answer stays "compile error".

   **Why the other options are wrong**

   - (a) 5 assumes the `i++` line is silently ignored; C does not ignore it.
   - (b) 6 would be correct only if `const` were removed.
   - (c) 0 has no source in the code.

   **Remember for the exam**

   - Modifying a `const` variable directly (`i++`, `i = 10`, `i += 2`) is a compile-time error.
   - A `const` variable must be initialised at declaration.
   - `void main()` is non-standard; the standard form is `int main(void)` returning an `int`.
   - A `void` function may use `return;` but not `return value;`.

   </details>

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

   answer: a — 5, 6  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 5, 6.** `x = y++` uses *post-increment*: `x` receives the old value of `y` (5), and only then is `y` increased to 6. The program prints `5 6`.

   **Step-by-step**

   ```c
   int x = 0, y = 5;
   x = y++;               /* x = 5, then y = 6 */
   printf("%d %d", x, y); /* 5 6 */
   ```

   - *Post-increment* `y++`: "use first, then increase".
   - *Pre-increment* `++y`: "increase first, then use".
   - So `x` gets 5, `y` becomes 6. (The printed output is `5 6`, which option (a) writes as `5, 6`. Tested.)

   **Why the other options are wrong**

   - (b) 6, 6 would be the result of `x = ++y;` (pre-increment).
   - (c) 6, 15 has no connection to the code.
   - (d) 5, 5 forgets that `y++` still increases `y` after giving its value.

   **Remember for the exam**

   | Code (start `y = 5`) | `x` | `y` |
   |---|---|---|
   | `x = y++;` | 5 | 6 |
   | `x = ++y;` | 6 | 6 |
   | `x = y--;` | 5 | 4 |
   | `x = --y;` | 4 | 4 |

   - `++` and `--` work only on variables (lvalues): `5++` or `(a+b)++` is a compile error.
   - Using `y++` and `y` again in the same expression (e.g. `y++ + y`) is undefined behaviour.

   </details>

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

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 9.** A macro is plain text replacement, so `MULTIPLY(y+x, y+x)` becomes `y+x/y+x`, and with normal precedence that is `2 + (5/2) + 5 = 2 + 2 + 5 = 9`.

   A *macro* made with `#define` is handled by the *preprocessor*, a step that runs before the real compiler. A *function-like macro* such as `MULTIPLY(a,b)` does **not** calculate its arguments first. It simply copies the argument text in place of `a` and `b`.

   **Step-by-step**

   ```c
   #define MULTIPLY(a,b) a/b
   result = MULTIPLY(y+x, y+x);
   /* after preprocessing: */
   result = y+x/y+x;
   ```

   - `/` has higher precedence than `+`, so it is `y + (x/y) + x`.
   - `x/y = 5/2 = 2` (integer division drops the .5).
   - `2 + 2 + 5 = 9`. (Tested: prints `9`.)

   **Why the other options are wrong**

   - (a) 1 is what you get if you think of it as `(y+x)/(y+x) = 7/7`. That would need brackets in the macro.
   - (b) 7 has no matching expansion.
   - (d) There is no runtime error: there is no division by zero (`y` is 2).

   **Remember for the exam**

   - Safe macro: put brackets around every parameter and the whole body: `#define MULTIPLY(a,b) ((a)/(b))` → gives 1 here.
   - `#define SQUARE(x) x*x` → `SQUARE(2+3)` = `2+3*2+3` = 11, not 25.
   - Macros have no type checking and are expanded before compilation.
   - `SQUARE(i++)` with a macro increments `i` twice; a function would not.

   </details>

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

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 2.** `p` points to `arr[2]`, and `p[-1]` means `*(p - 1)`, which is `arr[1]`, whose value is 2.

   **The rule behind it.** In C, the subscript `p[i]` is defined as `*(p + i)`. It works with pointers too, and the index may be negative, as long as the resulting address is still inside the same array. *Pointer arithmetic* moves by whole elements, not bytes: `p - 1` moves back one `int`.

   **Trace**

   | Index | 0 | 1 | 2 | 3 | 4 |
   |---|---|---|---|---|---|
   | Value | 1 | 2 | 3 | 4 | 5 |
   | Pointer | | `p - 1` | `p` | `p + 1` | |

   - `int *p = arr + 2;` → `p` points to `arr[2]` (value 3).
   - `p[-1]` → `*(p - 1)` → `arr[1]` → **2**. (Tested: prints `2`.)

   **Why the other options are wrong**

   - (b) 3 is `p[0]`, the element `p` points to, not `p[-1]`.
   - (c) It is **not** undefined behaviour, because `p - 1` is still inside the array (`arr[1]`). It would be undefined only if it went before `arr[0]`, e.g. `arr[-1]`.
   - (d) Negative subscripts on a pointer are legal syntax, so there is no compilation error.

   **Remember for the exam**

   - `arr[i] == *(arr + i) == *(i + arr) == i[arr]` — all four are the same.
   - The array name `arr` gives the address of `arr[0]`.
   - `p + 1` adds `sizeof(*p)` bytes (4 for `int`).
   - Subtracting two pointers into the same array gives the number of elements between them.

   </details>

## Control Statements & Loops (34)

1. **Which loop executes at least once?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) for  
    খ) while  
    গ) do while  
    ঘ) for each

   answer: গ — do while  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: গ) do while.** A `do-while` loop checks its condition **after** running the body, so the body always executes at least once, even when the condition is false from the start.

   Loops in C are of two kinds:

   - *Entry-controlled* loops test the condition **before** the body. If the condition is false at the start, the body runs zero times. `for` and `while` are entry-controlled.
   - *Exit-controlled* loops test the condition **after** the body. `do-while` is the exit-controlled loop in C, so its body runs at least once.

   ```c
   int i = 10;
   do {
       printf("Hello");   /* printed once */
   } while (i < 5);       /* false, loop ends */
   ```

   **Why the other options are wrong**

   - ক) `for` tests the condition first, so it may run 0 times.
   - খ) `while` also tests first and may run 0 times.
   - ঘ) "for each" is not a C loop at all; it exists in languages like Java/C# and runs once per element, which means 0 times for an empty collection.

   **Remember for the exam**

   | Loop | Tested | Minimum runs | Semicolon after condition? |
   |---|---|---|---|
   | `for` | before body | 0 | no |
   | `while` | before body | 0 | no |
   | `do-while` | after body | 1 | yes: `while(cond);` |

   - `for(;;)` and `while(1)` are infinite loops; `break` ends them.

   </details>

2. **Which loop is guaranteed to execute at least once?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 42], [Combined Bank Officer (IT) 2026 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) for  
   (b) while  
   (c) do...while  
   (d) None of the above

   answer: c — do...while  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) do...while.** In a `do...while` loop the body is written before the condition and runs first; the condition is checked only at the end, so the body is guaranteed to execute at least once.

   **Why it works this way.** A loop can test its condition at the start (*entry-controlled*, or *pre-tested*) or at the end (*exit-controlled*, or *post-tested*). `do...while` is the only exit-controlled loop in C, C++ and Java:

   ```c
   do {
       /* body: runs first */
   } while (condition);   /* tested after the body */
   ```

   If the condition is false at the start, a `while` or `for` loop is simply skipped, but a `do...while` has already run its body once.

   **Why the other options are wrong**

   - (a) `for` checks its condition before each pass, including the first, so it can run zero times.
   - (b) `while` also checks first and can run zero times.
   - (d) "None of the above" is wrong because `do...while` does guarantee one run.

   **Remember for the exam**

   - Entry-controlled: `for`, `while`. Exit-controlled: `do-while`.
   - `do-while` needs a semicolon after `while(condition)`.
   - `do-while` is a natural choice for menu programs, where the menu must be shown at least once.
   - Example: `int i = 5; do { i++; } while (i < 3);` runs once and leaves `i = 6`.

   </details>

3. **Which statement always executes at least one block?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) if  
   (b) switch  
   (c) if-else  
   (d) none

   answer: c — if-else  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) if-else.** An `if-else` statement always runs exactly one of its two blocks: the `if` block when the condition is true, the `else` block when it is false.

   A *selection statement* chooses which code to run based on a condition. The key idea is whether there is a block that runs in the "otherwise" case:

   ```c
   if (x > 0)
       printf("positive");   /* runs when true */
   else
       printf("not positive"); /* runs when false */
   /* one of the two always runs */
   ```

   **Why the other options are wrong**

   - (a) A plain `if` has no `else`, so when the condition is false nothing inside it runs.
   - (b) A `switch` runs nothing when no `case` matches and there is no `default` label. (`default` is optional.)
   - (d) "none" is wrong because `if-else` does guarantee one block.

   **Remember for the exam**

   | Statement | Blocks that can run |
   |---|---|
   | `if` | 0 or 1 |
   | `if-else` | exactly 1 |
   | `if-else if` ladder without a final `else` | 0 or 1 |
   | `switch` without `default` | 0 or more (fall-through) |
   | `switch` with `default` | at least 1 |

   - In C a condition is true when it is non-zero and false when it is 0.
   - An `else` pairs with the nearest unmatched `if` (the *dangling else* rule).
   - Loop counterpart: `do-while` is the loop whose body always runs at least once.

   </details>

4. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i = 0; i = 0; i--)  
   (d) for (i=n-1; i>-1; i--)

   answer: d — for (i=n-1; i>-1; i--)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) `for (i=n-1; i>-1; i--)`.** The original loop visits the indexes 0, 1, …, n−1. Option (d) starts at n−1 and keeps going while `i > -1`, that is down to 0, so it visits exactly the same indexes in reverse order.

   **How to check a loop's range.** Look at the first value, the last value that still passes the condition, and the step.

   - Original `for (i = 0; i < n; i++)`: first 0, last n−1, step +1 → **0 … n−1** (n values).
   - (d) `for (i = n-1; i > -1; i--)`: first n−1, last 0 (because 0 > −1 but −1 is not), step −1 → **n−1 … 0** (n values). Same set. (Tested with n = 5: prints `4 3 2 1 0`.)

   **Why the other options are wrong**

   - (a) `for (i = n; i > 0; i--)` visits n … 1: it includes n (out of range for an array of size n) and misses 0.
   - (b) `for (i = n-1; i > 0; i--)` visits n−1 … 1: it misses index 0.
   - (c) `for (i = 0; i = 0; i--)` uses `=` (assignment), not `==`. The condition `i = 0` sets `i` to 0 and its value is 0 (false), so the loop body never runs.

   **Remember for the exam**

   - An array of size n has valid indexes 0 to n−1.
   - Forward: `for (i = 0; i < n; i++)`. Backward: `for (i = n-1; i >= 0; i--)` (same as `i > -1`).
   - With an `unsigned` index, `i >= 0` is always true, so a backward loop never ends — use `int`.
   - Writing `i <= n` instead of `i < n` is the classic *off-by-one* error.

   </details>

5. **Which for loop has range of similar indexes of 'i' used in for (i = 0; i < n; i++)?** *[Officer (IT) 2024 nipu bhai mcq 47], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 903]*  
   (a) for (i= n; i>0; i--)  
   (b) for (i= n; i >= 0; i --)  
   (c) for (i=n-1; i>0; i --)  
   (d) for (i=n-1; i>-1; i --)

   answer: d — for (i=n-1; i>-1; i --)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) `for (i=n-1; i>-1; i --)`.** The loop `for (i = 0; i < n; i++)` visits the indexes 0, 1, …, n−1. Option (d) visits n−1, n−2, …, 0 — exactly the same set of indexes, only in reverse order.

   **How to compare two loops.** Write down the first value, the last value that still satisfies the condition, and the step.

   | Loop | First | Last | Indexes visited |
   |---|---|---|---|
   | `for (i = 0; i < n; i++)` | 0 | n−1 | 0 … n−1 |
   | (a) `for (i = n; i > 0; i--)` | n | 1 | n … 1 |
   | (b) `for (i = n; i >= 0; i--)` | n | 0 | n … 0 |
   | (c) `for (i = n-1; i > 0; i--)` | n−1 | 1 | n−1 … 1 |
   | (d) `for (i = n-1; i > -1; i--)` | n−1 | 0 | n−1 … 0 |

   In (d), when `i` becomes −1 the test `-1 > -1` is false, so the last index used is 0.

   **Why the other options are wrong**

   - (a) includes the extra index n and misses 0.
   - (b) includes the extra index n (it visits n+1 values).
   - (c) misses index 0.

   **Remember for the exam**

   - Valid array indexes for size n are 0 to n−1; touching `a[n]` is out of bounds (undefined behaviour).
   - `i > -1` and `i >= 0` mean the same thing for an `int`.
   - Count of iterations of `for (i = a; i < b; i++)` is `b − a`; of `for (i = a; i <= b; i++)` is `b − a + 1`.
   - An *off-by-one error* is starting or stopping one step too early or too late.

   </details>

6. **Which of the following statements about the "do while" loop is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) The condition is checked before the loop body is executed for the first time.  
   b) The loop body is guaranteed to execute at least once.  
   c) The loop condition must always be false for the loop to execute.  
   d) The "do while" loop and "while" loop have identical behavior in all cases.

   answer: b — The loop body is guaranteed to execute at least once.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) The loop body is guaranteed to execute at least once.** A `do while` loop runs its body first and tests the condition afterwards, so the body always executes one time even if the condition is false from the beginning.

   `do-while` is an *exit-controlled* loop (also called *post-tested*): the test sits at the exit, after the body. Compare it with `while`, which is *entry-controlled*: the test sits at the entrance, so a false condition skips the body completely.

   ![Flowchart of a do-while loop: the loop body executes first, then the condition is tested; if true it goes back to the body, if false the loop ends](images/c-programming-do-while-loop-flowchart.png)
   *Figure: do-while loop flowchart — the body runs before the test. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - a) Checking the condition before the first run describes `while` and `for`, not `do while`.
   - c) It is the opposite: the loop **repeats** while the condition is **true**. A false condition ends it (after the first run).
   - d) `do while` and `while` behave differently when the condition is false at the start: `do while` runs once, `while` runs zero times. They act the same only when the condition is true at the start.

   **Remember for the exam**

   | | `while` | `do-while` |
   |---|---|---|
   | Condition checked | before body | after body |
   | Minimum runs | 0 | 1 |
   | Type | entry-controlled | exit-controlled |
   | Semicolon after `while(...)` | no | yes |

   - Syntax: `do { statements; } while (condition);`
   - `break` leaves the loop; `continue` in a `do-while` jumps to the condition check.

   </details>

7. **Write a C program to check whether a given integer is a palindrome number or not.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381-382]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** Reverse the digits of the number and compare the reversed number with the original. If both are equal, the number is a palindrome.

   A **palindrome number** reads the same forwards and backwards, for example 121, 1331 or 7. To reverse an integer we use two operators: `% 10` gives the last digit, and `/ 10` removes the last digit (integer division).

   ```c
   #include <stdio.h>

   int main() {
       int n, temp, digit, reversed = 0;

       printf("Enter an integer: ");
       scanf("%d", &n);

       temp = n;                         /* keep the original n safe */
       if (temp < 0) temp = -temp;       /* work with the absolute value */

       while (temp > 0) {
           digit = temp % 10;            /* take the last digit */
           reversed = reversed * 10 + digit;  /* append it */
           temp = temp / 10;             /* drop the last digit */
       }

       if (n >= 0 && n == reversed)
           printf("%d is a palindrome number.\n", n);
       else
           printf("%d is not a palindrome number.\n", n);

       return 0;
   }
   ```

   Trace for n = 121:

   - Step 1: digit = 1, reversed = 0 × 10 + 1 = 1, temp = 12
   - Step 2: digit = 2, reversed = 1 × 10 + 2 = 12, temp = 1
   - Step 3: digit = 1, reversed = 12 × 10 + 1 = 121, temp = 0 → loop stops
   - 121 == 121, so the output is "121 is a palindrome number."

   For n = 123 the reversed value is 321, which is not equal, so it is not a palindrome. A negative number such as −121 is not treated as a palindrome, because of the minus sign.

   **Remember for the exam**

   - `n % 10` → last digit; `n / 10` → number without its last digit.
   - Same loop also gives **sum of digits** (`sum += digit`) and **count of digits** (`count++`).
   - **Armstrong number**: sum of each digit raised to the number of digits equals the number (153 = 1³ + 5³ + 3³).
   - Time complexity: O(d), where d is the number of digits.

   </details>

8. **What can be used to terminate for(;;)?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** break statement

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: the `break` statement.** `for(;;)` has an empty condition, which C treats as always true, so the loop is infinite; a `break` inside the body is the normal way to leave it.

   All three parts of a `for` loop are optional. When the middle part (the condition) is left empty, C treats it as true forever. So `for(;;)` is an *infinite loop*, just like `while(1)`. To stop it, the body must contain a jump statement, usually placed inside an `if`:

   ```c
   int i = 0;
   for (;;) {
       if (i == 5)
           break;      /* leaves the loop */
       printf("%d ", i);
       i++;
   }
   /* prints 0 1 2 3 4 */
   ```

   `break` immediately ends the nearest enclosing loop (or `switch`), and control goes to the first statement after the loop.

   **Other ways that also stop it** (less common as the exam answer):

   - `return` — leaves the whole function, so the loop ends too.
   - `exit(0)` — ends the whole program.
   - `goto label;` — jumps to a label outside the loop.

   **Remember for the exam**

   | Statement | Effect |
   |---|---|
   | `break` | ends the nearest loop or `switch` |
   | `continue` | skips the rest of this pass, goes to the next pass |
   | `return` | ends the function |
   | `exit()` | ends the program |
   | `goto` | jumps to a label |

   - Infinite loop forms: `for(;;)`, `while(1)`, `do { } while(1);`.
   - `break` exits only one level of nested loops.

   </details>

9. **What can be used to terminate a for(;;) loop?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: the `break` statement.** `for(;;)` has no condition, so it never stops on its own; a `break` inside the loop body (normally inside an `if`) is the standard way to terminate it.

   In a `for` loop, `for (initialization; condition; update)`, every part is optional. If the condition is left empty, C treats it as **always true**. That makes `for(;;)` an *infinite loop* (a loop that would run forever), the same as `while(1)`.

   ```c
   for (;;) {
       scanf("%d", &n);
       if (n == 0)
           break;          /* stop when the user types 0 */
       printf("%d\n", n * n);
   }
   ```

   When `break` runs, control jumps to the first statement after the loop.

   **Other ways to stop it**

   - `return` leaves the current function, which also ends the loop.
   - `exit()` (from `<stdlib.h>`) ends the whole program.
   - `goto` can jump to a label outside the loop.

   But the textbook and exam answer is `break`.

   **Remember for the exam**

   - `break` → exits the innermost loop or `switch` only (not all nested loops).
   - `continue` → does **not** exit; it skips to the next iteration (in a `for` loop, the update part runs next).
   - `for(;;)`, `while(1)` and `do {...} while(1);` are the three common infinite loops.
   - `while()` with an empty condition is a compile error; only `for` allows the condition to be empty.

   </details>

10. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL 2023 nipu bhai mcq 47]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<=0 ) { --i;}  
   (d) do{++i;} while( --i<= 0) ;

   answer: c — while( ++i<=0 ) { --i;}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) `while( ++i<=0 ) { --i;}`.** With `i = 0`, the first test does `++i`, making `i` equal to 1, and `1 <= 0` is false, so the loop ends immediately. The loop in (d), which was the given answer, actually never stops.

   **Trace each option**

   | Option | What happens with `i = 0` | Infinite? |
   |---|---|---|
   | (a) `for(;;) { }` | empty condition = always true | yes |
   | (b) `while() { }` | empty condition is not allowed in `while` | compile error |
   | (c) `while(++i<=0) { --i; }` | `++i` makes `i` 1; `1 <= 0` is false; body never runs | **no — ends at once** |
   | (d) `do{++i;} while(--i<=0);` | body: `i` 0→1; test: `--i` makes it 0, `0 <= 0` true; repeats forever | yes |

   **Why (d) is infinite.** In a `do-while` the body runs first. Each pass does `++i` (0 → 1) in the body and then `--i` (1 → 0) in the condition. So when the condition is tested, `i` is always 0, and `0 <= 0` is always true. The `++` and `--` cancel each other out. (Tested: the loop never ended.)

   **Why (c) is not infinite.** In a `while` loop the condition runs first. `++i` is a *pre-increment*, so it increases `i` to 1 before the comparison. `1 <= 0` is false, so the body (`--i`) never even runs. (Tested: zero iterations.)

   **Why the others are wrong**

   - (a) `for(;;)` is the classic infinite loop.
   - (b) `while()` with no condition does not compile ("expected expression"); it is not a valid loop at all, so it is not the intended answer.
   - (d) is infinite, as shown above.

   **Remember for the exam**

   - Pre-increment `++i` changes the value **before** it is used in the comparison.
   - `while` tests first (may run 0 times); `do-while` tests last (runs at least once).
   - Only `for` allows an empty condition; `while()` is a syntax error.
   - Infinite loop forms: `for(;;)`, `while(1)`, `do{}while(1);`.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 100.** `x` grows by 2 each time (0, 2, 4, …, 98, 100). When `x` reaches 100 the condition `x < 100` becomes false, the loop stops, and 100 is printed.

   **Trace**

   ```c
   x = 0;
   while (x < 100)
       x += 2;     /* only this line is inside the loop */
   print(x);       /* (printf in real C) */
   ```

   - The loop has no braces, so only the single statement `x += 2;` is its body.
   - `x` takes the values 0, 2, 4, …, 96, 98.
   - When `x = 98`: `98 < 100` is true, so `x` becomes 100.
   - When `x = 100`: `100 < 100` is false, so the loop stops.
   - The print line runs once, after the loop, and shows **100**. (Tested: prints 100.)

   `print` is not a standard C function (the real one is `printf("%d", x);`); this is a typo in the question and does not change the answer.

   **Why the other options are wrong**

   - (a) 99 is odd; starting from 0 and adding 2 only produces even numbers.
   - (c) 101 is also odd, so `x` can never hold it.
   - (d) 98 is the last value **inside** the loop, but the loop adds 2 once more before the condition fails.

   **Remember for the exam**

   - After `while (x < N) x += s;` (starting at 0), `x` is the first multiple of `s` that is ≥ N.
   - Number of iterations here: 100 / 2 = 50.
   - Without braces, a loop controls only the next single statement.
   - A `;` right after `while (x < 100);` would make an empty body and an infinite loop.

   </details>

12. **Consider int i = 0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73]*  
   (a) for(;;) { }  
   (b) while() { }  
   (c) while( ++i<= 0 ) { --i;}  
   (d) do{ ++i; while( --i<= 0);

   answer: c — while( ++i<= 0 ) { --i;}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) `while( ++i<= 0 ) { --i;}`.** Starting from `i = 0`, `++i` makes `i` 1 before the comparison, `1 <= 0` is false, and the loop ends at once. Option (d), the given answer, is an infinite loop when written correctly (and as printed here it is missing a `}` and would not even compile).

   **Trace each option**

   | Option | What happens with `i = 0` | Infinite? |
   |---|---|---|
   | (a) `for(;;) { }` | empty condition = always true | yes |
   | (b) `while() { }` | empty condition is not allowed in `while` | compile error |
   | (c) `while(++i<=0) { --i; }` | `++i` makes `i` 1; `1 <= 0` is false; body never runs | **no — ends at once** |
   | (d) `do{++i;} while(--i<=0);` | body: `i` 0→1; test: `--i` makes it 0, `0 <= 0` true; repeats forever | yes |

   **Why (d) never ends.** The body does `++i` (0 → 1), then the condition does `--i` (1 → 0) and tests `0 <= 0`, which is true. The two operations cancel, so `i` is 0 at every test and the loop repeats forever. (Tested: it never ended.)

   **Why (c) ends immediately.** A `while` loop tests before running the body. The pre-increment `++i` gives 1, and `1 <= 0` is false, so `--i` never runs. (Tested: zero iterations.)

   **Why the others are wrong**

   - (a) `for(;;)` has an always-true empty condition: infinite.
   - (b) `while()` is a syntax error, not a working loop.
   - (d) Infinite (and, as printed, `do{ ++i; while(...)` lacks the closing `}`).

   **Remember for the exam**

   - `++i` / `--i` inside a condition change `i` **before** the comparison.
   - A `do-while` body always runs once; a `while` body may run zero times.
   - An empty condition is legal only in `for`.
   - Watch for increments and decrements that cancel each other: that is a classic hidden infinite loop.

   </details>

13. **Consider int i=0; Then which of the following is not an infinite loop?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) for(;;){}  
   b) while ( ){}  
   c) while ( ++i<0) { --i;}  
   d) do {++i; while(--i<=0);

   answer: c — while ( ++i<0) { --i;}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) `while ( ++i<0) { --i;}`.** With `i = 0`, the test `++i < 0` first makes `i` equal to 1, and `1 < 0` is false, so the loop stops at once. It is not infinite.

   An **infinite loop** is a loop whose condition never becomes false, so it never ends by itself. To find it, trace each option with the starting value `i = 0`.

   ```c
   int i = 0;
   while (++i < 0) { --i; }   /* ++i -> i = 1, test 1 < 0 is false, body never runs */
   ```

   The body runs **zero** times. The loop finishes after one check.

   **Why the other options are wrong:**
   - **(a) `for(;;){}`** — a `for` loop with an empty condition is treated as "always true". This is the classic infinite loop.
   - **(b) `while ( ){}`** — the condition of `while` cannot be empty in C. This is a compile error, so it is not a valid finite loop either. (The exam setter meant it as another "forever" loop.)
   - **(d) `do {++i;} while(--i<=0);`** — the closing `}` is missing in print, but read as intended: `++i` makes i = 1, then `--i` makes i = 0, and `0 <= 0` is true. This repeats forever, so it is infinite.

   **Remember for the exam:**

   | Form | Infinite? |
   |---|---|
   | `for(;;)` | Yes — empty condition means true |
   | `while(1)` | Yes |
   | `do { } while(1);` | Yes |
   | `while()` | Compile error in C — condition is required |
   | `for(i=0; i!=11; i+=2)` | Yes — i is never 11 |

   - Pre-increment `++i` changes the value **before** it is used in the test.
   - `break` (or `return`) is the usual way to leave a `while(1)` loop.

   </details>

14. **Which keyword is used to skip the rest of a loop and carry on from the top of the loop again?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL 2023 nipu bhai mcq 42], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Break  
   b) resume  
   c) continue  
   d) skip

   answer: c — continue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) continue.** `continue` skips the rest of the current pass of the loop and jumps back to the loop's next test (and, in a `for` loop, to the update part first).

   A loop repeats a block of code. Sometimes you want to ignore one value but keep looping. That is the job of `continue`.

   ```c
   for (int i = 0; i < 5; i++) {
       if (i == 3) continue;   /* skip printing 3 */
       printf("%d ", i);       /* prints 0 1 2 4 */
   }
   ```

   When `i` is 3, `continue` jumps straight to `i++`, so `printf` is skipped only for that pass.

   **Why the other options are wrong:**
   - **(a) Break** — `break` leaves the loop completely; it does not go back to the top. (Also, C is case-sensitive, so the keyword is `break`, not `Break`.)
   - **(b) resume** — not a C keyword.
   - **(d) skip** — not a C keyword.

   **Remember for the exam:**

   | Keyword | What it does |
   |---|---|
   | `break` | Exits the nearest loop or `switch` immediately |
   | `continue` | Skips the rest of this iteration, goes to the next one |
   | `goto` | Jumps to a labelled statement |
   | `return` | Leaves the whole function |

   - `continue` works only inside loops (`for`, `while`, `do-while`), not in a plain `switch`.
   - In a `while`/`do-while`, `continue` jumps to the condition check.

   </details>

15. **How many times will the loop iterate?** *[NPCBL 2023 nipu bhai mcq 47], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   ```c
   for (i=0; i!= 11; i+=2)
   printf(" i= %d\n", i) ;
   ```

   (a) 9  
   (b) 10  
   (c) 8  
   (d) infinite

   answer: d — infinite  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) infinite.** `i` starts at 0 and grows by 2, so it only takes even values. It jumps from 10 to 12 and is **never equal to 11**, so the condition `i != 11` stays true forever.

   A `for` loop runs while its condition is true. Here the condition is `i != 11` ("i is not equal to 11"). Trace the values:

   | Pass | i | `i != 11`? |
   |---|---|---|
   | 1 | 0 | true |
   | 2 | 2 | true |
   | ... | ... | ... |
   | 6 | 10 | true |
   | 7 | 12 | true (11 was skipped) |
   | 8 | 14 | true |

   The loop never stops by itself. (A local run printed 0, 2, ..., 10, 12, 14 and kept going until it was stopped by force.) In real hardware `i` would finally overflow, which is undefined behaviour in C, but the exam answer is "infinite".

   ![Flowchart of a C for loop: initialization, condition check, body, update, then back to the condition](images/c-programming-for-loop-flowchart.png)
   *Figure: How a for loop runs. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 9, (b) 10, (c) 8** — these assume the loop stops near 11, but no even number equals 11.

   **Remember for the exam:**
   - Use `<` or `<=` instead of `!=` when the step is bigger than 1. `for (i=0; i<11; i+=2)` runs **6** times (0, 2, 4, 6, 8, 10).
   - Count formula for `for(i=a; i<b; i+=s)`: number of passes = ceil((b − a) / s).
   - `for(;;)` and `while(1)` are the standard deliberate infinite loops.

   </details>

16. **The ________ loop is especially useful when you process a menu selection?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*  
   a) while  
   b) do-while  
   c) for  
   d) switch

   answer: b — do-while  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) do-while.** A menu must be shown at least once before the user can choose anything, and a `do-while` loop always runs its body once before it checks the condition.

   A **do-while** loop is an *exit-controlled* loop: the body runs first, then the condition is tested at the bottom. That matches a menu exactly: show the menu, read the choice, and repeat only if the user did not pick "Exit".

   ```c
   int choice;
   do {
       printf("1. Add  2. Delete  0. Exit\n");
       scanf("%d", &choice);
       /* handle the choice here, usually with a switch */
   } while (choice != 0);
   ```

   With a plain `while`, you would need to set `choice` to a dummy value before the loop just to get in the first time.

   **Why the other options are wrong:**
   - **(a) while** — checks the condition first, so it needs extra setup to show the menu the first time.
   - **(c) for** — best when the number of passes is known in advance (counting loops), not for "repeat until the user quits".
   - **(d) switch** — not a loop at all. It picks one case; it is usually used *inside* the do-while to handle the chosen menu item.

   **Remember for the exam:**
   - `do-while` = runs **at least once**; ends with a semicolon: `while (cond);`
   - `while` and `for` = entry-controlled; may run **zero** times.
   - Menu-driven program = `do-while` loop + `switch` inside it.

   </details>

17. **Which of the following for loop statements is invalid?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) for (int x = 0; x <= 5; x += 2)  
   (b) for (int x = 10; x >= 2; --x)  
   (c) for (int x = 10; x <= 200; x = x * 3)  
   (d) for (int x = 10; x >= 0; x / 9)

   answer: d — for (int x = 10; x >= 0; x / 9)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) `for (int x = 10; x >= 0; x / 9)`.** The update part `x / 9` calculates a value but never stores it, so `x` stays 10 forever and the loop never ends.

   A `for` loop has three parts: `for (initialization; condition; update)`. The **update** part must change the loop variable, otherwise the condition never changes.

   - In Java, `x / 9` in the update part is rejected with the error "not a statement", so the loop is **invalid**.
   - In C, it compiles (the compiler only warns "expression result unused"), but `x` never changes, so `x >= 0` is always true and the loop is **infinite**. A local test confirmed `x` stayed 10. The correct update would be `x = x / 9` or `x /= 9`.

   **Why the other options are wrong:**
   - **(a)** `x += 2` gives 0, 2, 4 and stops — a normal loop.
   - **(b)** `--x` counts 10 down to 2 and stops — a normal loop.
   - **(c)** `x = x * 3` gives 10, 30, 90 and stops when x passes 200 — a normal loop.

   **Remember for the exam:**

   | Update written | Changes x? |
   |---|---|
   | `x++`, `++x`, `x--` | Yes |
   | `x += 2`, `x = x * 3`, `x /= 9` | Yes |
   | `x / 9`, `x + 1`, `x * 3` | **No** — value is thrown away |

   - Declaring the variable inside the `for` header (`for (int x = ...)`) needs C99 or later in C; it is always allowed in Java and C++.
   - All three parts of a `for` header are optional; `for(;;)` is legal and infinite.

   </details>

18. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লেখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) break  
   B) switch  
   C) continue  
   D) if

   answer: A — break  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) break.** The question asks which keyword is used to leave a loop *immediately* in C. `break` stops the nearest loop (or `switch`) at once, and the program continues with the first statement after it.

   ```c
   for (int i = 0; i < 10; i++) {
       if (i == 3) break;     /* leave the loop now */
       printf("%d ", i);      /* prints 0 1 2 */
   }
   ```

   **Why the other options are wrong:**
   - **B) switch** — a selection statement that chooses one case; it does not exit a loop.
   - **C) continue** — skips only the rest of the current iteration; the loop keeps running.
   - **D) if** — a decision statement; it can decide *when* to break, but it cannot exit the loop by itself.

   **Remember for the exam:**
   - `break` exits only the **innermost** loop. To leave nested loops at once, use a flag, `goto`, or `return`.
   - `break` is also used in `switch` to stop fall-through into the next case.
   - `exit()` ends the whole program, not just the loop.

   </details>

19. **C programming language এ নিচের কোনটিকে “if” দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 42]*  
   (a) switch  
   (b) structure  
   (c) return  
   (d) for

   answer: a — switch  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) switch.** Any `switch` statement can be rewritten as an `if ... else if ... else` chain that compares the same expression with each case value.

   Both `if` and `switch` are **selection (decision-making) statements**: they choose which block of code runs. `switch` is just a neater way to test one expression against many fixed values.

   ```c
   switch (n) {                 /* same logic with if-else:   */
       case 1:  puts("One"); break;    /* if (n == 1) puts("One");     */
       case 2:  puts("Two"); break;    /* else if (n == 2) puts("Two");*/
       default: puts("Other");         /* else puts("Other");          */
   }
   ```

   The reverse is not always true: `if` can test ranges (`x > 10`) and float values, which `switch` cannot.

   **Why the other options are wrong:**
   - **(b) structure** — `struct` groups related data of different types; it makes no decisions.
   - **(c) return** — sends a value back from a function and ends it.
   - **(d) for** — a loop (iteration statement), not a selection statement.

   **Remember for the exam:**

   | Group | Statements |
   |---|---|
   | Selection / decision | `if`, `if-else`, `else if` ladder, `switch` |
   | Iteration / loop | `for`, `while`, `do-while` |
   | Jump | `break`, `continue`, `goto`, `return` |

   - `switch` works only with integer-type values (int, char, enum).
   - `default` in a `switch` is like the final `else`.

   </details>

20. **C programming Language এ কোনো loop থেকে তৎক্ষণাৎ বের করার জন্য উল্লিখিত কোনটি ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 45], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 73]*  
   (a) break  
   (b) switch  
   (c) continue  
   (d) if

   answer: a — break  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) break.** In C, `break` ends the nearest loop at once, and control moves to the statement right after the loop.

   A loop normally stops only when its condition becomes false. `break` lets you stop it early, for example when you have found what you were searching for.

   ```c
   int a[] = {4, 7, 9, 2};
   for (int i = 0; i < 4; i++) {
       if (a[i] == 9) { printf("found at %d", i); break; }
   }
   ```

   **Why the other options are wrong:**
   - **(b) switch** — chooses one case among many; it is not a way to exit a loop.
   - **(c) continue** — skips only the current pass; the loop goes on.
   - **(d) if** — only tests a condition; it needs `break` to actually leave.

   **Remember for the exam:**
   - `break` — leaves the loop or `switch`.
   - `continue` — goes to the next iteration.
   - `return` — leaves the whole function.
   - `exit(0)` — ends the whole program.
   - In nested loops, `break` leaves only the inner loop.

   </details>

21. **Which Control statement can be executed at least once?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) While  
   B) For  
   C) do-while  
   D) None of the above

   answer: C — do-while  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) do-while.** A `do-while` loop runs its body first and tests the condition afterwards, so the body always executes at least once, even if the condition is false from the start.

   ```c
   int x = 10;
   do {
       printf("Hello");     /* printed once */
   } while (x < 5);         /* false, loop ends */
   ```

   The same condition in a `while (x < 5)` loop would print nothing.

   **Why the other options are wrong:**
   - **A) While** — tests the condition before the body; if it is false at the start, the body runs zero times.
   - **B) For** — also tests first, so it can run zero times.
   - **D) None of the above** — wrong, because do-while fits.

   **Remember for the exam:**

   | Loop | Condition checked | Minimum runs | Type |
   |---|---|---|---|
   | `for` | Before body | 0 | Entry-controlled |
   | `while` | Before body | 0 | Entry-controlled |
   | `do-while` | After body | 1 | Exit-controlled |

   - `do-while` must end with a semicolon: `} while (cond);`
   - It is the natural choice for menus and input validation ("ask again until valid").

   </details>

22. **Which of the following cannot be checked in a switch-case statement?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Character  
   B) Integer  
   C) Float  
   D) None of above

   answer: C — Float  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Float.** The expression in a C `switch` and every `case` label must be of an **integer type** (int, char, short, long, enum). A `float` value is not allowed.

   `switch` compares one value against a list of exact constants. Floating-point numbers are stored approximately (for example, 0.1 cannot be stored exactly in binary), so exact matching would be unreliable. The C standard therefore allows only integer constant expressions in `case` labels. A local compile of `switch (f)` with a `float f` gave the error "statement requires expression of integer type".

   **Why the other options are wrong:**
   - **A) Character** — allowed. A `char` is stored as a small integer (its ASCII code), so `case 'A':` works.
   - **B) Integer** — allowed; this is the normal use of `switch`.
   - **D) None of above** — wrong, because Float really cannot be used.

   **Remember for the exam:**

   | Can be used in switch/case | Cannot be used |
   |---|---|
   | `int`, `char`, `short`, `long` | `float`, `double` |
   | `enum` constants | strings (`"abc"`) in C |
   | constant expressions like `2+3` | variables as case labels |

   - Duplicate case values are a compile error.
   - `default` is optional and can appear anywhere.
   - Without `break`, control **falls through** into the next case.

   </details>

23. **Which of the following correctly shows the hierarchy of algorithm operation in C?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) /*+-  
    B) *-/+  
    C) +-/*  
    D) /*+-  

   answer: A — /*+-  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) `/ * + -`.** In C, `*` and `/` (and `%`) have the **same, higher** precedence, and `+` and `-` share a **lower** precedence. So the order is "/ and * first, then + and -", which is what A shows.

   **Operator precedence** decides which operator is applied first when an expression has several operators. **Associativity** decides the order when two operators have the same precedence; for all four arithmetic operators it is **left to right**.

   ```c
   int r = 10 + 20 * 30;   /* * first: 10 + 600 = 610 */
   int s = 20 / 5 * 2;     /* same level, left to right: (20/5)*2 = 8 */
   ```

   ![Diagram showing 10 + 20 * 30 evaluated as 10 + 600 = 610 because multiplication has higher precedence](images/c-programming-operator-precedence-table.webp)
   *Figure: Multiplication is done before addition. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **B) `* - / +`** — puts `-` above `/`, which is wrong.
   - **C) `+ - / *`** — puts `+` and `-` first, the reverse of the real order.
   - **D)** — printed exactly the same as A. In the original question (IndiaBix style) the options were `/ + * -`, `* - / +`, `+ - / *` and `/ * + -`, and the answer is `/ * + -`.

   **Remember for the exam:**

   | Level (high to low) | Operators | Associativity |
   |---|---|---|
   | Unary | `++ -- ! ~ (type) sizeof` | Right to left |
   | Multiplicative | `* / %` | Left to right |
   | Additive | `+ -` | Left to right |
   | Relational | `< <= > >=` | Left to right |
   | Equality | `== !=` | Left to right |
   | Logical | `&&` then `\|\|` | Left to right |
   | Conditional | `?:` | Right to left |
   | Assignment | `= += -=` ... | Right to left |

   </details>

24. **What are the final values of a and c in the following C statement? (initialize value a=2, c=1) c=c? c=2:a=0;** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) a=0, c=0  
   B) a=2, c=2  
   C) a=2, c=2  
   D) a=1, c=2

   answer: B — a=2, c=2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) a=2, c=2.** `c` is 1, which counts as *true*, so the conditional operator takes its first branch `c = 2`; the second branch `a = 0` is never run, so `a` stays 2.

   The **conditional (ternary) operator** has the form `condition ? expr1 : expr2`. If the condition is non-zero (true), only `expr1` is evaluated; otherwise only `expr2` is evaluated. Read the intended statement like this:

   ```c
   int a = 2, c = 1;
   c = c ? (c = 2) : (a = 0);
   /* c is 1 -> true -> (c = 2) gives 2 -> c = 2; a is untouched */
   ```

   Step 1: test `c` → 1 → true.
   Step 2: evaluate `c = 2` → value 2.
   Step 3: assign that 2 to `c`. Final: **a = 2, c = 2**. (Options B and C are printed the same.)

   A local check confirmed this result in C++. Note one compiler detail: written *without* brackets, strict C does not accept `c=c? c=2:a=0;` — C parses it as `(c = c ? c=2 : a) = 0` and reports "expression is not assignable" (cppreference describes this rule). C++ accepts it and gives the answer above. The exam clearly expects B.

   **Why the other options are wrong:**
   - **A) a=0, c=0** — would need the false branch, but `c` was 1 (true).
   - **C) a=2, c=2** — same as B (duplicate printing).
   - **D) a=1, c=2** — nothing ever sets `a` to 1.

   **Remember for the exam:**
   - Only **one** of the two branches is evaluated.
   - `?:` is the only **ternary** operator in C; it is right-to-left associative.
   - Any non-zero value is true in C; 0 is false.
   - In C, put brackets around an assignment used inside `?:`.

   </details>

25. **What is an example of iteration in C?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 74], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) for  
   B) while  
   C) do-while  
   D) all of the above

   answer: D — all of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) all of the above.** `for`, `while` and `do-while` are all **iteration statements** (loops) in C: each one repeats a block of code while a condition is true.

   **Iteration** means repeating the same steps again and again. C gives three loop forms:

   ```c
   for (i = 0; i < 3; i++) { ... }      /* count-controlled */
   while (i < 3) { ...; i++; }          /* condition checked first */
   do { ...; i++; } while (i < 3);      /* body runs first */
   ```

   All three do the same basic job; they differ only in where the condition is checked and how convenient they are.

   **Why the other options are not the full answer:**
   - **A) for, B) while, C) do-while** — each is correct alone, but the question asks for "an example", and since all three are iteration statements, "all of the above" is the best choice.

   **Remember for the exam:**

   | Statement group | Members in C |
   |---|---|
   | Iteration (loops) | `for`, `while`, `do-while` |
   | Selection | `if`, `if-else`, `switch` |
   | Jump | `break`, `continue`, `goto`, `return` |

   - `for` and `while` are entry-controlled; `do-while` is exit-controlled.
   - Recursion can also repeat work, but it is not an iteration statement.

   </details>

26. **Which control statement can be executed at least once?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 75], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   A) While  
   B) for  
   C) do-while  
   D) All of the above

   answer: C — do-while  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) do-while.** A `do-while` loop executes its body first and only then checks the condition, so the body always runs at least once.

   A loop that checks the condition at the **end** is called an *exit-controlled* loop. Because the check comes after the body, even a condition that is false at the very start cannot stop the first pass.

   ```c
   int n = 0;
   do {
       printf("runs once\n");
   } while (n > 5);   /* false, but the body already ran once */
   ```

   **Why the other options are wrong:**
   - **A) While** — checks first; can run zero times.
   - **B) for** — also checks first; can run zero times.
   - **D) All of the above** — wrong, because `while` and `for` are not guaranteed to run.

   **Remember for the exam:**
   - Entry-controlled (check first): `for`, `while` → minimum 0 runs.
   - Exit-controlled (check last): `do-while` → minimum 1 run.
   - Syntax: `do { body } while (condition);` — note the final semicolon.
   - Typical uses of `do-while`: menu programs, "enter again until valid" input checks.

   </details>

27. **Which of the following format is a correct format for declaration of function?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) return-type function-name (argument type);  
   B) return-type function-name (argument type) {}  
   C) return-type (argument type) function-name;  
   D) return-type {} function-name

   answer: A — return-type function-name (argument type);  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) `return-type function-name (argument type);`.** A function **declaration** (also called a *prototype*) tells the compiler the return type, the name and the parameter types, and it ends with a semicolon.

   A declaration only announces the function so the compiler can check calls to it. The actual code (the body inside `{ }`) is given in the **definition**.

   ```c
   int add(int, int);            /* declaration / prototype */

   int add(int a, int b) {       /* definition */
       return a + b;
   }
   ```

   Parameter names are optional in a declaration; only their types are needed.

   **Why the other options are wrong:**
   - **B) `return-type function-name (argument type) {}`** — has a body, so it is a *definition*, not a declaration.
   - **C) `return-type (argument type) function-name;`** — wrong order; the name must come before the parameter list.
   - **D) `return-type {} function-name`** — not valid C syntax.

   **Remember for the exam:**

   | Term | Has body? | Ends with `;`? |
   |---|---|---|
   | Declaration (prototype) | No | Yes |
   | Definition | Yes | No |
   | Call | — | Yes, e.g. `add(2, 3);` |

   - A function can be declared many times but defined only once.
   - If no return type is written, old C assumed `int`; modern C requires it.
   - `void` as return type means the function returns nothing.

   </details>

28. **Which of the following doesn’t require an ‘&’ for the input in scanf ( ) ?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
   A) char name [10];  
   B) int name [10];  
   C) float name[10];  
   D) double name [10];

   answer: A — char name [10];  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) `char name [10];`.** When you read a string with `scanf("%s", name)`, the array name `name` already gives the address of its first element, so no `&` is needed.

   `scanf` needs the **address** of the place where it should store the input. For a normal variable you write `&x`. But in C, when an array name is used in an expression, it automatically turns into a pointer to its first element (this is called *array decay*). So `name` already means `&name[0]`.

   ```c
   char name[10];
   int age;
   scanf("%s", name);   /* no & : name is already an address */
   scanf("%d", &age);   /* & needed for a single int */
   ```

   **Why the other options are wrong:**
   - **B) `int name[10]`, C) `float name[10]`, D) `double name[10]`** — `scanf` has no format that reads a whole int/float/double array in one go. You read one element at a time, such as `scanf("%d", &name[i]);`, and each element needs `&`. Only a `char` array can be filled at once with `%s`.

   **Remember for the exam:**
   - `%s` stops reading at the first space; use `fgets(name, 10, stdin)` to read a full line.
   - Pointer variables also need no `&`: `int *p = &x; scanf("%d", p);`
   - Format codes: `%d` int, `%f` float, `%lf` double (in scanf), `%c` char, `%s` string.
   - Forgetting `&` for an int is a common bug that causes a crash.

   </details>

29. **Which of the following cannot be checked in a switch-case statement?** *[ICB Assistant Programmer 2017 nipu bhai mcq 75], [ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Character  
   (b) Integer  
   (c) Float  
   (d) None of the above

   answer: c — Float  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Float.** In C, the `switch` expression and each `case` label must be an **integer type**. A `float` is not allowed, so it cannot be checked with `switch`.

   `switch` jumps to the `case` whose constant exactly equals the value. Floating-point numbers are stored only approximately (2.3 may really be 2.2999999...), so exact matching is unreliable. That is why C allows only integer constant expressions as case labels. Compiling `switch` on a `float` gives an error such as "statement requires expression of integer type".

   **Why the other options are wrong:**
   - **(a) Character** — allowed, because a `char` is stored as an integer code, e.g. `case 'A':` (65).
   - **(b) Integer** — allowed; the normal case.
   - **(d) None of the above** — wrong, because Float cannot be used.

   **Remember for the exam:**

   | Allowed in switch | Not allowed |
   |---|---|
   | `int`, `char`, `long`, `short`, `enum` | `float`, `double` |
   | constant expressions (`3+4`) | variables or ranges as labels (in standard C) |
   | | strings in C (Java allows String since Java 7) |

   - Duplicate case values → compile error.
   - Missing `break` → fall-through to the next case.
   - Use an `if-else` ladder when you need float or range checks.

   </details>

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

   answer: C — Undefined  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Undefined.** `argv` holds one entry for each command-line argument, so its length depends on how many arguments the user types when running the program. The C language sets no fixed maximum, so it is "undefined" at compile time.

   `main` can receive **command-line arguments** — words typed after the program name, like `./prog hello 42`.
   - `argc` (*argument count*) = number of arguments, including the program name.
   - `argv` (*argument vector*) = an array of pointers to strings, one per argument.

   ```c
   /* run as: ./prog hello 42 */
   /* argc = 3, argv[0] = "./prog", argv[1] = "hello", argv[2] = "42", argv[3] = NULL */
   ```

   Since the user decides how many words to type, the size of `argv` is not known when the code is compiled. The only real limit comes from the operating system (for example `ARG_MAX` on Linux, about 32 K characters on Windows), and it differs from system to system.

   **Why the other options are wrong:**
   - **A) 0** — `argv` always has at least `argv[0]` (normally the program name) plus a final NULL.
   - **B) 1** — that is only the case when no extra argument is given.
   - **D) -1** — a length can never be negative.

   **Remember for the exam:**
   - `argv[0]` is the program name; `argv[argc]` is always `NULL`.
   - `argc` is at least 1 in normal use.
   - All arguments arrive as **strings**; use `atoi()` to turn "42" into a number.
   - `argv` is `char *argv[]`, which is the same as `char **argv`.

   </details>

31. **Which is the value of “d” after this line of code has been executed?**
    `double d = Math.round(2.5+math.random());` *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
    A) 2  
    B) 2.5  
    C) 3  
    D) 4

   answer: C — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 3.** `Math.random()` gives a number from 0.0 up to (but not including) 1.0, so `2.5 + Math.random()` lies in [2.5, 3.5). `Math.round()` rounds every value in that range to 3, so `d` becomes 3.0.

   This is **Java** code (the question writes `math.random()`, but Java is case-sensitive; it must be `Math.random()`, otherwise it will not compile).

   - **`Math.random()`** returns a `double` r with 0.0 ≤ r < 1.0.
   - **`Math.round(x)`** returns the closest whole number. For halfway values it rounds **up**: it works like `floor(x + 0.5)`.

   Step 1: smallest sum = 2.5 + 0.0 = 2.5 → `Math.round(2.5)` = 3.
   Step 2: largest sum is just below 3.5 (e.g. 3.4999) → rounds to 3.
   Step 3: every value in [2.5, 3.5) rounds to 3. The `long` result 3 is stored in a `double`, so `d = 3.0`.

   A local test with one million random runs always gave 3.0.

   **Why the other options are wrong:**
   - **A) 2** — would need a sum below 2.5, which is impossible.
   - **B) 2.5** — `Math.round` never returns a fraction.
   - **D) 4** — would need a sum of 3.5 or more, but `Math.random()` never reaches 1.0.

   **Remember for the exam:**

   | Method | 2.5 | -2.5 | 3.7 |
   |---|---|---|---|
   | `Math.round()` | 3 | -2 | 4 |
   | `Math.floor()` | 2.0 | -3.0 | 3.0 |
   | `Math.ceil()` | 3.0 | -2.0 | 4.0 |

   - `Math.round(double)` returns `long`; `Math.round(float)` returns `int`.
   - Random int from 1 to 6: `(int)(Math.random() * 6) + 1`.

   </details>

32. **Which are the keywords of structured programming?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) Keywords  
   B) Constant  
   C) volatile  
   D) Above all

   answer: D — Above all  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Above all (as per the exam key).** The question is badly worded, but the idea behind it is that keywords, constants and `volatile` are all parts (tokens/keywords) used when writing a structured C program, so "all of the above" is the intended answer.

   C is a **structured programming language**: programs are built from blocks, functions and control statements (sequence, selection, iteration). The smallest pieces of a C program are called **tokens**. The main kinds of tokens are keywords, identifiers, constants, strings, operators and punctuators.

   ![Six kinds of tokens in C: punctuators, keywords, strings, operators, constants and identifiers](images/c-programming-tokens-types.webp)
   *Figure: Tokens in C. Source: GeeksforGeeks.*

   - **Keywords** — reserved words with a fixed meaning, e.g. `int`, `if`, `while`, `return`.
   - **Constants** — fixed values such as `10`, `3.14`, `'A'`; also variables marked `const`.
   - **`volatile`** — itself a C keyword (a *type qualifier*). It tells the compiler that a variable can change outside the program's control (for example by hardware), so it must not optimise reads of it away.

   Because each of A, B and C is a genuine part of C, the exam key picks D.

   **Remember for the exam:**
   - C89 has **32 keywords**; C99 added 5 (`inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary`).
   - Type qualifiers: `const`, `volatile` (and `restrict` in C99).
   - Storage classes: `auto`, `register`, `static`, `extern`.
   - Structured programming uses three control structures: sequence, selection, iteration (no `goto` needed).

   </details>

33. **What does the continue statement do inside a loop?** *[49th Special BCS nipu bhai mcq 45], [49th Special BCS nipu bhai mcq 73], [nipu bhai mcq clouditorg exam], [49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) Exits the loop entirely  
   (b) Terminates the program  
   (c) Re-execute the loop twice  
   (d) Skip the rest of the current iteration and move to the next

   answer: d — Skip the rest of the current iteration and move to the next  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Skip the rest of the current iteration and move to the next.** When `continue` runs, the remaining statements in that pass of the loop are skipped and the loop goes on with its next iteration.

   In a `for` loop, `continue` jumps to the **update** part (`i++`) and then to the condition. In `while` and `do-while`, it jumps straight to the **condition** check.

   ```c
   for (int i = 1; i <= 5; i++) {
       if (i % 2 == 0) continue;   /* skip even numbers */
       printf("%d ", i);           /* prints 1 3 5 */
   }
   ```

   **Why the other options are wrong:**
   - **(a) Exits the loop entirely** — that is what `break` does.
   - **(b) Terminates the program** — that is `exit()` (or `return` from `main`).
   - **(c) Re-execute the loop twice** — no C statement does this.

   **Remember for the exam:**

   | Statement | Effect |
   |---|---|
   | `continue` | Next iteration |
   | `break` | Leave the loop / switch |
   | `return` | Leave the function |
   | `exit(0)` | End the program |
   | `goto label` | Jump to a label |

   - In a `while` loop, put the update (`i++`) **before** `continue`, or the loop may become infinite.
   - `continue` cannot be used in a `switch` that is not inside a loop.

   </details>

34. **Which loop is an exit-controlled loop?** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) for loop  
   (b) while loop  
   (c) do while loop  
   (d) None of the above

   answer: c — do while loop  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) do while loop.** A `do-while` loop checks its condition at the **end** (the exit) of each pass, so it is called an *exit-controlled* loop, and its body always runs at least once.

   Loops are grouped by where the condition is tested:
   - **Entry-controlled loop** — the condition is tested *before* the body. If it is false at the start, the body never runs. `for` and `while` are entry-controlled.
   - **Exit-controlled loop** — the body runs first, then the condition is tested. `do-while` is the only one in C.

   ![Flowchart of a do-while loop: the loop body executes first, then the condition is tested; true goes back to the body, false ends the loop](images/c-programming-do-while-loop-flowchart.png)
   *Figure: Do-while loop — body first, test afterwards. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) for loop** — entry-controlled; the test comes first.
   - **(b) while loop** — entry-controlled; the test comes first.
   - **(d) None of the above** — wrong, because do-while is exit-controlled.

   **Remember for the exam:**

   | Loop | Type | Minimum runs | Ends with `;`? |
   |---|---|---|---|
   | `for` | Entry-controlled | 0 | No |
   | `while` | Entry-controlled | 0 | No |
   | `do-while` | Exit-controlled | 1 | Yes — `while(cond);` |

   - Another name for entry-controlled is *pre-test loop*; for exit-controlled, *post-test loop*.
   - Best uses of `do-while`: menus and repeated input checks.

   </details>

## Data Types & Variables (24)

1. **Which of the following is a valid C variable name?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) 2 value  
   (b) total_marks  
   (c) float  
   (d) total-marks

   answer: b — total_marks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) total_marks.** It uses only letters and an underscore, starts with a letter, and is not a keyword, so it follows every C naming rule.

   A **variable name** (an *identifier*) is the name you give to a memory location. C has strict rules for it:

   - It may contain only letters (A–Z, a–z), digits (0–9) and the underscore `_`.
   - It must start with a letter or an underscore, never a digit.
   - It cannot contain spaces or special characters such as `-`, `@`, `#`, `$`.
   - It cannot be a keyword such as `int`, `float`, `while`.
   - It is case-sensitive: `Total` and `total` are different names.

   **Why the other options are wrong:**
   - **(a) 2 value** — starts with a digit and contains a space.
   - **(c) float** — a reserved keyword (a data type).
   - **(d) total-marks** — the hyphen is the minus operator, so C reads it as `total - marks`.

   **Remember for the exam:**

   | Name | Valid? | Reason |
   |---|---|---|
   | `_count` | Yes | may start with `_` |
   | `num1` | Yes | digit allowed after first char |
   | `1num` | No | starts with a digit |
   | `my var` | No | space |
   | `my-var` | No | hyphen |
   | `int` | No | keyword |
   | `Int` | Yes | C is case-sensitive, so not a keyword |

   </details>

2. **Which datatype stores whole numbers in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) float  
    খ) double  
    গ) char  
    ঘ) int

   answer: ঘ — int  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) int.** In C, the `int` data type stores **whole numbers** (integers) — numbers with no fractional part, such as -5, 0 and 42.

   A **data type** tells the compiler what kind of value a variable holds and how much memory it needs. C's basic (primary) data types are:

   - `int` — whole numbers, usually 4 bytes (range about −2.1 billion to +2.1 billion).
   - `float` — numbers with a decimal point, single precision, 4 bytes.
   - `double` — numbers with a decimal point, double precision, 8 bytes.
   - `char` — a single character such as `'A'`, 1 byte (stored as its ASCII code).

   ![Tree of C data types: basic types int, float, double, char, bool, void; derived types array, pointer, function; user-defined types union, structure, enum](images/c-programming-data-types-classification.webp)
   *Figure: Classification of data types in C. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(ক) float** — stores real numbers with a fraction, e.g. 3.14.
   - **(খ) double** — also stores fractional numbers, with more precision than float.
   - **(গ) char** — meant for single characters. (It is technically a small integer type, but it is not the type used for whole numbers in general.)

   **Remember for the exam:**

   | Type | Typical size | Format specifier |
   |---|---|---|
   | `char` | 1 byte | `%c` |
   | `int` | 4 bytes | `%d` |
   | `float` | 4 bytes | `%f` |
   | `double` | 8 bytes | `%lf` |

   - Modifiers `short`, `long`, `signed`, `unsigned` change the size or range of `int`.
   - `void` means "no value".

   </details>

3. **Which one is a valid variable name in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 2value  
    খ) int  
    গ) total-marks  
    ঘ) First-name

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the printed options is a valid C variable name.** `2value` starts with a digit, `int` is a keyword, and both `total-marks` and `First-name` contain a hyphen, which is not allowed. The intended answer was almost certainly `First_name` (with an underscore), which is valid.

   A **variable name** (identifier) in C must follow these rules:

   - Only letters, digits and the underscore `_` are allowed.
   - The first character must be a letter or `_`, not a digit.
   - No spaces and no special characters (`-`, `@`, `#`, `$`, `.`).
   - It must not be a keyword such as `int`, `float`, `return`.
   - Upper and lower case are different (`First_name` ≠ `first_name`).

   A hyphen is a problem because `-` is the **minus operator**. C reads `First-name` as "`First` minus `name`", not as one name.

   **Why each printed option is wrong:**
   - **(ক) 2value** — begins with a digit.
   - **(খ) int** — a reserved keyword.
   - **(গ) total-marks** — contains a hyphen.
   - **(ঘ) First-name** — contains a hyphen too. Only the underscore form `First_name` would be valid; the hyphen is most likely a printing error in the question.

   **Remember for the exam:**

   | Name | Valid? |
   |---|---|
   | `First_name`, `_temp`, `value2` | Yes |
   | `2value` | No — digit first |
   | `First-name`, `total-marks` | No — hyphen |
   | `my name` | No — space |
   | `int`, `float`, `while` | No — keywords |
   | `Int`, `FLOAT` | Yes — case differs from the keyword |

   </details>

4. **A computer system needs to store 100 different symbols. In this case, how many bits of data is required for each symbol?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 7

   answer: d — 7  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 7.** With n bits you can make 2ⁿ different codes. 6 bits give only 64 codes (too few for 100), while 7 bits give 128 codes (enough), so each symbol needs 7 bits.

   To give every symbol its own unique binary code, you need the smallest n such that 2ⁿ ≥ number of symbols. In formula form: n = ⌈log₂ N⌉ (round up).

   Step 1: N = 100 symbols.
   Step 2: 2⁶ = 64 → 64 < 100, not enough.
   Step 3: 2⁷ = 128 → 128 ≥ 100, enough.
   Step 4: so n = ⌈log₂ 100⌉ = ⌈6.64⌉ = **7 bits**.

   **Why the other options are wrong:**
   - **(a) 4** — 2⁴ = 16 codes only.
   - **(b) 5** — 2⁵ = 32 codes only.
   - **(c) 6** — 2⁶ = 64 codes, still fewer than 100.

   **Remember for the exam:**

   | Bits n | Codes 2ⁿ |
   |---|---|
   | 4 | 16 |
   | 5 | 32 |
   | 6 | 64 |
   | 7 | 128 |
   | 8 | 256 |

   - Standard ASCII uses **7 bits** (128 characters); extended ASCII uses 8 bits (256).
   - For 26 letters you need 5 bits; for 10 decimal digits you need 4 bits (as in BCD).

   </details>

5. **C কী ধরনের programming language?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Low level language  
   B) Mid-level language  
   C) High level language  
   D) None of these

   answer: B — Mid-level language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Mid-level language.** C is usually called a **middle-level language** because it has the features of a high-level language (functions, loops, readable syntax) and also lets you work close to the hardware (pointers, direct memory access, bit operations).

   Programming languages are often placed on three levels:
   - **Low-level** — machine code and assembly; very close to the hardware and hard for humans to read.
   - **High-level** — Python, Java and similar; easy to read, and the hardware details are hidden.
   - **Middle-level** — C (and C++); readable like a high-level language but able to handle memory addresses, registers and bits like a low-level one.

   That mix is why C is used both for **system programming** (operating systems such as UNIX, device drivers, embedded systems) and for normal applications. GeeksforGeeks describes C as sitting between low-level assembly and high-level user-friendly languages. (Some authors simply call C a high-level language, but exam keys use "middle-level".)

   **Why the other options are wrong:**
   - **A) Low level language** — C is not machine code or assembly; it needs a compiler and is portable.
   - **C) High level language** — partly true, but it ignores C's low-level abilities, so it is not the standard exam answer.
   - **D) None of these** — wrong, because B fits.

   **Remember for the exam:**
   - C was developed by **Dennis Ritchie** at **Bell Labs** in **1972**, mainly to write UNIX.
   - C is a **procedural**, **structured**, **compiled** language.
   - Its predecessor was **B** (by Ken Thompson), which came from BCPL.

   </details>

6. **নিচের কোনটি C ভাষার Keyword নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 33]*  
   A) struct  
   B) int  
   C) star  
   D) float

   answer: C — star  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) star.** `struct`, `int` and `float` are reserved C keywords, but `star` is just an ordinary word, so it is not a keyword and can even be used as a variable name.

   A **keyword** is a reserved word that already has a fixed meaning for the compiler. You cannot use a keyword as a variable or function name. All C keywords are written in lowercase.

   - `struct` — defines a structure (a group of related variables).
   - `int` — the integer data type.
   - `float` — the single-precision floating-point data type.
   - `star` — not in the keyword list. (Do not confuse it with the `*` symbol, which is an operator, not a keyword.)

   **Why the other options are wrong:**
   - **A) struct, B) int, D) float** — all three are real keywords, so they cannot be the answer to "which is NOT a keyword".

   **Remember for the exam:**
   - C89/ANSI C has **32 keywords**.
   - Data-type keywords: `char`, `int`, `float`, `double`, `void`, `short`, `long`, `signed`, `unsigned`.
   - Control keywords: `if`, `else`, `switch`, `case`, `default`, `for`, `while`, `do`, `break`, `continue`, `goto`, `return`.
   - Others: `struct`, `union`, `enum`, `typedef`, `sizeof`, `const`, `volatile`, `auto`, `register`, `static`, `extern`.
   - Common traps that are **not** C keywords: `string`, `main`, `printf`, `include`, `define`, `boolean`, `star`.

   </details>

7. **C programming language এ নিচের কোনটিকে "if" দিয়ে Replace করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) switch  
   B) structure  
   C) return  
   D) for

   answer: A — switch  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) switch.** A `switch` statement can always be rewritten with `if ... else if ... else`, testing the same expression against each case value, because both are **selection statements**.

   `switch` compares one integer value with several fixed constants. The same decision can be written as an `if-else` ladder:

   ```c
   /* switch version */
   switch (day) {
       case 1:  puts("Sat"); break;
       case 2:  puts("Sun"); break;
       default: puts("Other");
   }
   /* if-else version */
   if (day == 1)      puts("Sat");
   else if (day == 2) puts("Sun");
   else               puts("Other");
   ```

   The `default` part plays the role of the final `else`. The opposite is not always possible: `if` can test ranges (`x > 50`), floats and complex conditions that `switch` cannot.

   **Why the other options are wrong:**
   - **B) structure** — `struct` groups data; it does not make decisions.
   - **C) return** — ends a function and sends back a value.
   - **D) for** — a loop that repeats code, not a one-time choice.

   **Remember for the exam:**
   - Selection statements: `if`, `if-else`, `else-if` ladder, `switch`.
   - `switch` allows only integer-type values (`int`, `char`, `enum`), not `float` or strings.
   - Without `break`, a `switch` case falls through to the next case.
   - The conditional operator `?:` can replace a simple `if-else`.

   </details>

8. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 74]*  
   (a) 10^32  
   (b) 2^32  
   (c) 2^32  
   (d) 2^31 - 1

   answer: d — 2^31 - 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 2^31 − 1.** A 32-bit signed integer uses one bit for the sign, leaving 31 bits for the size of the number, so the largest value is 2³¹ − 1 = **2,147,483,647**.

   Signed integers in C are stored in **two's complement** form. In this form, with n bits:
   - smallest value = −2ⁿ⁻¹
   - largest value = 2ⁿ⁻¹ − 1

   For n = 32:
   Step 1: largest = 2³¹ − 1 = 2,147,483,648 − 1 = 2,147,483,647 (this is `INT_MAX` in `<limits.h>`).
   Step 2: smallest = −2³¹ = −2,147,483,648 (`INT_MIN`).

   The "−1" appears because zero takes one of the non-negative patterns.

   **Why the other options are wrong:**
   - **(a) 10^32** — far too large; bits work in powers of 2, not 10.
   - **(b) and (c) 2^32** — 2³² is the number of different patterns in 32 bits; the largest **unsigned** value is 2³² − 1 = 4,294,967,295. A signed int cannot reach 2³².

   **Remember for the exam:**

   | Type (bits) | Signed range | Unsigned max |
   |---|---|---|
   | 8 | −128 to 127 | 255 |
   | 16 | −32,768 to 32,767 | 65,535 |
   | 32 | −2,147,483,648 to 2,147,483,647 | 4,294,967,295 |
   | 64 | −2⁶³ to 2⁶³ − 1 | 2⁶⁴ − 1 |

   - Adding 1 to `INT_MAX` causes signed overflow, which is undefined behaviour in C.

   </details>

9. **What is the maximum value that can be stored in a 32-bit signed integer of C language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   a) 10^{32}  
   b) 2^{32}  
   c) 2^{32}-1  
   d) 2^{31}-1

   answer: d — 2^{31}-1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 2^31 - 1.** A 32-bit signed integer keeps 1 bit for the sign, so only 31 bits are left for the size of the number. The largest value is $2^{31} - 1 = 2{,}147{,}483{,}647$.

   **Why it is right**

   A *signed* integer can hold both negative and positive numbers. C stores it in *two's complement* form, the usual way computers write negative numbers in binary. In two's complement the top bit (most significant bit) acts as the sign: 0 means positive, 1 means negative.

   With 31 bits left, the biggest positive pattern is `0111...1` (a 0 followed by 31 ones). Its value is $2^{31} - 1$. We subtract 1 because zero also uses one of the non-negative patterns. In C this value is the macro `INT_MAX` from `<limits.h>`.

   **Why the other options are wrong**

   - (a) $10^{32}$ is a decimal number with 33 digits; 32 bits cannot come close to it.
   - (b) $2^{32}$ is the count of all patterns of 32 bits, not a value that fits in them.
   - (c) $2^{32} - 1$ is the maximum of a 32-bit **unsigned** int, which has no sign bit.

   **Remember for the exam**

   | Type (n bits) | Minimum | Maximum |
   |---|---|---|
   | signed n-bit | $-2^{n-1}$ | $2^{n-1} - 1$ |
   | unsigned n-bit | 0 | $2^{n} - 1$ |
   | 8-bit signed `char` | -128 | 127 |
   | 16-bit signed `short` | -32,768 | 32,767 |
   | 32-bit signed `int` | -2,147,483,648 | 2,147,483,647 |
   | 32-bit `unsigned int` | 0 | 4,294,967,295 |

   - `INT_MAX` and `INT_MIN` live in `<limits.h>`.
   - Adding 1 to `INT_MAX` causes *signed overflow*, which is undefined behaviour in C.

   </details>

10. **What is the minimum value that can be stored accurately in a 32-bit signed integer of C programming language?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) 0  
   b) -2^{31}  
   c) -2^{31}-1  
   d) -2^{32}

   answer: b — -2^{31}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) -2^31.** In two's complement, a 32-bit signed integer goes from $-2^{31}$ to $2^{31} - 1$, so the smallest value is $-2^{31} = -2{,}147{,}483{,}648$.

   **Why it is right**

   C stores signed integers in *two's complement* form. In this form the top bit has a negative weight of $-2^{31}$, and the other 31 bits add positive values. The smallest number is the pattern `1000...0` (a 1 followed by 31 zeros). Its value is exactly $-2^{31}$.

   The range is not balanced. There is one more negative number than positive numbers, because zero takes one of the "non-negative" patterns. That is why the minimum is $-2^{31}$ but the maximum is only $2^{31} - 1$. In C this minimum is the macro `INT_MIN` from `<limits.h>`.

   **Why the other options are wrong**

   - (a) 0 is the minimum of an **unsigned** int, not a signed one.
   - (c) $-2^{31} - 1$ is one step below the real minimum; it needs 33 bits.
   - (d) $-2^{32}$ is far too small; 32 bits cannot store it as a signed value.

   **Remember for the exam**

   - Signed n-bit range: $-2^{n-1}$ to $2^{n-1} - 1$.
   - Unsigned n-bit range: $0$ to $2^{n} - 1$.
   - 8-bit: -128 to 127; 16-bit: -32,768 to 32,767; 32-bit: -2,147,483,648 to 2,147,483,647.
   - *One's complement* and *sign-magnitude* forms have two zeros (+0 and -0) and range $-(2^{n-1}-1)$ to $2^{n-1}-1$; two's complement has only one zero.
   - Two's complement of a number = invert all bits, then add 1.

   </details>

11. **C programming এ নিচের কোনটি Invalid variable name?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2019 nipu bhai mcq 33], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) Average  
   B) No#of-students  
   C) Xyz  
   D) y23z

   answer: B — No#of-students  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) No#of-students.** A C variable name may use only letters, digits and the underscore `_`. The name `No#of-students` contains `#` and `-`, so it is invalid.

   **Why it is right**

   A variable name in C is an *identifier*, which is the name you give to a variable, function or array. The compiler reads `#` as the start of a preprocessor directive (like `#include`) and reads `-` as the minus operator. So in `No#of-students` the compiler cannot see one single name, and it reports an error.

   **Why the other options are wrong**

   - A) `Average` uses only letters, so it is valid.
   - C) `Xyz` uses only letters, so it is valid.
   - D) `y23z` starts with a letter and then has digits and a letter, so it is valid. Digits are fine anywhere **except** the first position.

   **Remember for the exam**

   - Allowed characters: `a-z`, `A-Z`, `0-9` and `_`.
   - The first character must be a letter or `_`; it can never be a digit (`2nd` is invalid).
   - No spaces and no special symbols (`#`, `-`, `$`, `@`, `.`, `%`).
   - A keyword such as `int`, `float`, `while` or `return` cannot be a name.
   - Names are *case sensitive*: `Sum`, `sum` and `SUM` are three different variables.
   - Valid examples: `_total`, `rate2`, `max_value`. Invalid: `2rate`, `max-value`, `my name`, `float`.

   </details>

12. **Which format specifier is used for typing double data?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)], [nipu bhai mcq 75]*  
   A) %f  
   B) %lf  
   C) %d  
   D) %s

   answer: B — %lf  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) %lf.** To read (take input of) a `double` value with `scanf()`, you must use the format specifier `%lf`.

   **Why it is right**

   A *format specifier* is the `%` code inside `printf()` or `scanf()` that tells the function what type of data to print or read. `scanf()` receives the *address* of your variable and writes the value into it. It must know the exact size of that variable. A `float` is usually 4 bytes and a `double` is usually 8 bytes. `%f` tells `scanf()` to write a 4-byte float, while `%lf` (the `l` means "long") tells it to write an 8-byte double.

   ```c
   double d;
   scanf("%lf", &d);   /* correct for double */
   printf("%lf", d);   /* %f also works in printf */
   ```

   In `printf()`, both `%f` and `%lf` print a double, because a float argument is promoted to double anyway. In `scanf()` the difference matters.

   **Why the other options are wrong**

   - A) `%f` is for `float`; using it with a double in `scanf()` stores a wrong value.
   - C) `%d` is for a signed `int`.
   - D) `%s` is for a string (a `char` array).

   **Remember for the exam**

   | Specifier | Type |
   |---|---|
   | `%d` / `%i` | int |
   | `%u` | unsigned int |
   | `%ld` | long int |
   | `%f` | float |
   | `%lf` | double |
   | `%Lf` | long double |
   | `%c` | char |
   | `%s` | string |
   | `%x` / `%o` | hexadecimal / octal |
   | `%p` | pointer (address) |
   | `%e` | scientific notation |

   </details>

13. **‘b’ এর ASCII value কত?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 33]*  
   (a) 66  
   (b) 98  
   (c) 3000  
   (d) 1

   answer: b — 98  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 98.** In the ASCII table the small letter `'a'` has code 97, so `'b'`, the next letter, has code 98.

   **Why it is right**

   *ASCII* (American Standard Code for Information Interchange) is a 7-bit code that gives every common character a number from 0 to 127. In C, a `char` is stored as this number, so `printf("%d", 'b');` prints `98`. Letters are numbered in order, so once you know the first code you can count forward.

   ![ASCII table showing decimal codes 0 to 127: A is 65, a is 97, b is 98, digit 0 is 48](images/c-programming-ascii-table.png)
   *Figure: The ASCII table (decimal, hex and character). Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) 66 is the code of capital `'B'`, not small `'b'`.
   - (c) 3000 is outside the ASCII range (0–127).
   - (d) 1 is a control character (Start of Heading), not a letter.

   **Remember for the exam**

   | Character | Decimal code |
   |---|---|
   | `'0'` (digit zero) | 48 |
   | `'A'` | 65 |
   | `'Z'` | 90 |
   | `'a'` | 97 |
   | `'z'` | 122 |
   | space | 32 |
   | `'\0'` (null) | 0 |
   | `'\n'` (newline) | 10 |

   - Small letter code = capital letter code + 32 (so `'b'` = 66 + 32 = 98).
   - `'5' - '0'` gives the integer 5; this trick turns a digit character into its number.
   - ASCII uses 7 bits (128 characters); Extended ASCII uses 8 bits (256).

   </details>

14. **Suppose a C program has floating constant 1.414, what's the best way to convert it as a float data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
    A) (float)1.414  
    B) float (1.414)  
    C) 1.414f or 1.414F  
    D) None of these  

   answer: C — 1.414f or 1.414F  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 1.414f or 1.414F.** In C, a floating constant like `1.414` is a `double` by default. Adding the suffix `f` or `F` makes the constant a `float` directly, so it is the best way.

   **Why it is right**

   A *floating constant* (also called a floating literal) is a number with a decimal point written in the code. C decides its type from its *suffix*, the letter written at its end:

   ```c
   1.414     /* double      (no suffix)  */
   1.414f    /* float       (f or F)     */
   1.414L    /* long double (l or L)     */
   ```

   You can check this with `sizeof`: `sizeof(1.414)` is 8 and `sizeof(1.414f)` is 4 on common systems. With the suffix, the compiler makes a float from the start. No conversion happens at run time and nothing extra is written.

   **Why the other options are wrong**

   - A) `(float)1.414` is a *cast*. It works, but it first makes a double and then converts it, so it is not the best or cleanest way.
   - B) `float(1.414)` is function-style cast syntax from C++; it is not valid C.
   - D) "None of these" is wrong because option C is the standard way.

   **Remember for the exam**

   - Integer constant suffixes: `u`/`U` = unsigned, `l`/`L` = long, `ll`/`LL` = long long (e.g. `10UL`).
   - Floating constant suffixes: none = double, `f`/`F` = float, `l`/`L` = long double.
   - `3.0e2` is scientific notation and means 300.0 (still a double).
   - Typical sizes: float 4 bytes (about 6–7 significant digits), double 8 bytes (about 15–16 digits).

   </details>

15. **Consider the following variable declarations and definitions in C: (i) int var_9=1 (ii) int 9_var=2 (iii) int _=3. Choose the correct statement w.r.t above variables.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
    A) Both (i) and (ii) are valid  
    B) Only (i) is valid  
    C) Both (i) and (iii) are valid  
    D) All of these

   answer: C — Both (i) and (iii) are valid  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Both (i) and (iii) are valid.** `var_9` and `_` follow the identifier rules, but `9_var` starts with a digit, which C does not allow.

   **Why it is right**

   An *identifier* is the name of a variable, function or array. C allows only letters, digits and the underscore `_` in it, and the first character must be a letter or `_`.

   - (i) `int var_9 = 1;` starts with a letter and has only letters, `_` and a digit, so it is **valid**.
   - (ii) `int 9_var = 2;` starts with the digit 9. The compiler tries to read `9` as a number and fails, so it is **invalid**.
   - (iii) `int _ = 3;` is a single underscore. `_` is allowed as the first character, and a name of one character is fine, so it is **valid** (though it is a poor, unclear name).

   Compiling `int 9_var = 2;` gives the error "expected identifier", while the other two compile.

   **Why the other options are wrong**

   - A) Both (i) and (ii): (ii) is invalid because it starts with a digit.
   - B) Only (i): (iii) is also valid.
   - D) All of these: again, (ii) is invalid.

   **Remember for the exam**

   - First character: letter or `_` only. Later characters: letters, digits, `_`.
   - No `-`, `#`, `$`, space or other symbols.
   - Keywords (`int`, `char`, `return` ...) cannot be identifiers.
   - Identifiers are case sensitive.
   - Names starting with `_` followed by a capital letter, or with `__`, are reserved for the compiler/library, so avoid them in real programs.

   </details>

16. **Which of the declaration is correct?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) int length  
   (b) char int  
   (c) int long  
   (d) float double

   answer: a — int length  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) int length.** It gives the data type `int` followed by a valid variable name `length`, which is exactly what a declaration needs.

   **Why it is right**

   A *declaration* tells the compiler the name of a variable and its type, so the compiler can reserve memory for it. Its form is:

   ```c
   data_type variable_name;
   int length;      /* valid: type int, name length */
   ```

   `length` is not a C keyword, it starts with a letter and has only letters, so it is a legal name.

   **Why the other options are wrong**

   - (b) `char int` uses the keyword `int` as a variable name. Keywords are reserved and cannot be names.
   - (c) `int long` is two type keywords with no variable name. (`long int x;` or `long x;` would be fine, but here no name is given.)
   - (d) `float double` joins two different type keywords and has no name; a variable cannot be both float and double.

   **Remember for the exam**

   - Declaration = type + name: `float rate;`, `char grade;`, `double total;`.
   - You can declare several variables at once: `int a, b, c;`.
   - Declaration with initialization: `int count = 0;`.
   - Allowed type modifier combinations: `short int`, `long int`, `long long int`, `unsigned int`, `long double`.
   - C has 32 keywords in C89 (e.g. `auto`, `break`, `case`, `char`, `const`, `int`, `long`, `float`, `double`, `return`), and none of them can be used as a variable name.

   </details>

17. **Variable which use same name in whole program and in its all routines thus best classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) middle variable  
   B) default variable  
   C) local variable  
   D) global variable

   answer: D — global variable  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) global variable.** A global variable is declared outside every function, so the same name can be used in the whole program and in all its routines (functions).

   **Why it is right**

   The *scope* of a variable is the part of the program where its name can be used. A *global variable* is declared at the top of the file, outside `main()` and outside all other functions. Every function written after it can read and change it.

   ```c
   int total = 0;        /* global: visible to all functions */

   void add(int x) { total += x; }

   int main(void) {
       add(5);
       printf("%d", total);   /* prints 5 */
       return 0;
   }
   ```

   A global variable lives for the whole run of the program and is set to 0 automatically if you do not give it a value.

   **Why the other options are wrong**

   - A) "middle variable" is not a C term.
   - B) "default variable" is not a C term either.
   - C) A local variable is declared inside a function or block and can be used only there, not in the whole program.

   **Remember for the exam**

   | | Local variable | Global variable |
   |---|---|---|
   | Declared | inside a function/block | outside all functions |
   | Scope | only that block | whole file (all functions) |
   | Lifetime | while the block runs | whole program run |
   | Default value | garbage (uninitialized) | 0 |
   | Stored in | stack | data segment |

   - If a local and a global variable have the same name, the local one hides the global one inside that block.
   - `extern` lets another file use a global variable; `static` on a global limits it to its own file.

   </details>

18. **Which one of the following is not a valid identifier?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
    A) _compact  
    B) compact  
    C) com-pact  
    D) com_pact  

   answer: C — com-pact  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) com-pact.** An identifier cannot contain a hyphen `-`. The compiler reads `com-pact` as the expression `com` minus `pact`, not as one name.

   **Why it is right**

   An *identifier* is the name you give to a variable, function or array. C allows only letters, digits and the underscore `_` in it, and it must start with a letter or `_`. The hyphen is the subtraction operator, so it can never be part of a name.

   **Why the other options are wrong**

   - A) `_compact` starts with an underscore, which is allowed, so it is valid.
   - B) `compact` has only letters, so it is valid.
   - D) `com_pact` uses an underscore to join two words, which is the normal and valid way.

   **Remember for the exam**

   - Use `_` (underscore), never `-` (hyphen), to join words: `total_marks`, not `total-marks`.
   - First character: letter or `_`; never a digit.
   - No spaces or special symbols such as `#`, `$`, `@`, `%`, `.`.
   - Keywords like `int`, `if`, `while` cannot be identifiers.
   - C is case sensitive: `Compact` and `compact` are different names.
   - Common naming styles: `snake_case` (`max_value`), `camelCase` (`maxValue`), `PascalCase` (`MaxValue`).

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) / * + -.** In C, division `/` and multiplication `*` have higher precedence than addition `+` and subtraction `-`, so the hierarchy is `/ *` first, then `+ -`.

   **Why it is right**

   *Operator precedence* decides which operator is applied first when an expression has several operators. C puts the arithmetic operators in two levels:

   - Higher level: `*`, `/`, `%` (multiply, divide, remainder).
   - Lower level: `+`, `-` (add, subtract).

   Operators on the **same** level are evaluated by *associativity*. For arithmetic operators it is **left to right**. So `/` and `*` are really equal; whichever comes first from the left is done first. The textbook answer writes them as `/ * + -`.

   Example: `20 / 4 * 2 + 3 - 1` → `5 * 2 + 3 - 1` → `10 + 3 - 1` → `12`.

   ![Diagram showing 10 + 20 * 30: multiplication is done first giving 10 + 600, then addition gives 610](images/c-programming-operator-precedence-table.webp)
   *Figure: Higher-precedence `*` is evaluated before `+`. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - B) `* - / +` puts `-` above `/`, but `-` has lower precedence than `/`.
   - C) `+ - / *` puts the low-level operators first, which is the reverse of C's rule.
   - D) The printed option D is the same text as A; it repeats the correct order (a printing error in the source), so A is taken as the key.

   **Remember for the exam**

   | Level (high → low) | Operators | Associativity |
   |---|---|---|
   | Postfix | `()` `[]` `->` `.` `++` `--` | left to right |
   | Unary | `!` `~` `++` `--` `-` `*` `&` `sizeof` (type) | right to left |
   | Multiplicative | `*` `/` `%` | left to right |
   | Additive | `+` `-` | left to right |
   | Shift | `<<` `>>` | left to right |
   | Relational | `<` `<=` `>` `>=` | left to right |
   | Equality | `==` `!=` | left to right |
   | Logical | `&&` then `||` | left to right |
   | Conditional | `?:` | right to left |
   | Assignment | `=` `+=` `-=` ... | right to left |
   | Comma | `,` | left to right |

   </details>

20. **Which of the following doesn't require an & for the input in scanf()?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 74]*  
   (a) char name[10];  
   (b) int name[10];  
   (c) float name[10];  
   (d) double name[10];

   answer: a — char name[10];  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) char name[10];.** A `char` array is read as a whole string with `scanf("%s", name);`. The array name already gives the address of its first element, so no `&` is needed.

   **Why it is right**

   `scanf()` must receive the *address* of the place where it stores the input. For a normal variable like `int x;` you write `&x` (the *address-of* operator). But when an array name is used in an expression, it *decays* (turns) into a pointer to its first element. So `name` already means `&name[0]`.

   ```c
   char name[10];
   scanf("%s", name);      /* no & needed: name is already an address */

   int age;
   scanf("%d", &age);      /* & needed for a normal variable */
   ```

   Only a `char` array can be filled in one go, using `%s`. The other arrays must be read element by element, and each element needs `&`.

   **Why the other options are wrong**

   - (b) `int name[10];` must be read one element at a time: `scanf("%d", &name[i]);` needs `&`.
   - (c) `float name[10];` likewise needs `scanf("%f", &name[i]);`.
   - (d) `double name[10];` likewise needs `scanf("%lf", &name[i]);`.

   **Remember for the exam**

   - `%s` stops reading at the first space, tab or newline; use `fgets(name, 10, stdin)` to read a full line with spaces.
   - Leave one byte for the null character `'\0'`: `char name[10]` holds at most 9 visible characters.
   - `scanf("%9s", name);` limits input and prevents buffer overflow.
   - `gets()` is unsafe and was removed in C11.
   - `&name[0]` and `name` give the same address.

   </details>

21. **Which one of the following is not a valid identifier?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   (a) _mysum  
   (b) mysun  
   (c) my-sun  
   (d) _my_sun

   answer: c — my-sun  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) my-sun.** It contains a hyphen `-`. The compiler reads `-` as the minus operator, so `my-sun` means "my minus sun", not one name.

   **Why it is right**

   An *identifier* is the name of a variable, function, array or other item in a program. C has fixed rules for it:

   - It may use only letters (`a-z`, `A-Z`), digits (`0-9`) and the underscore `_`.
   - The first character must be a letter or an underscore.
   - It is case sensitive (`name` and `Name` are different).
   - A keyword (such as `int`, `while`) cannot be used.
   - Special characters such as `-`, `;`, `.`, space, `/` or `,` are not allowed.

   `my-sun` breaks the first rule because of the hyphen.

   **Why the other options are wrong**

   - (a) `_mysum` starts with `_`, which is allowed, so it is valid.
   - (b) `mysun` has only letters, so it is valid.
   - (d) `_my_sun` uses only underscores and letters, so it is valid.

   **Remember for the exam**

   | Name | Valid? | Reason |
   |---|---|---|
   | `total_1` | yes | letters, `_`, digit |
   | `_count` | yes | may start with `_` |
   | `1total` | no | starts with a digit |
   | `total-1` | no | hyphen |
   | `my name` | no | space |
   | `int` | no | keyword |
   | `$sum` | no | `$` not standard C |

   </details>

22. **The value 9.87 to 10 when use?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*  
   A) floor ()  
   B) ceil ()  
   C) both A & B  
   D) None

   answer: B — ceil ()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) ceil().** `ceil()` rounds a number **up** to the smallest whole number that is greater than or equal to it, so `ceil(9.87)` gives `10`.

   **Why it is right**

   `ceil()` (short for *ceiling*) is a math function from `<math.h>`. It takes a `double` and returns a `double` that has no fractional part. It always moves **up** toward positive infinity, unless the number is already whole.

   ```c
   #include <math.h>
   ceil(9.87);    /* 10.0 */
   floor(9.87);   /* 9.0  */
   ceil(-1.5);    /* -1.0 (up means toward +infinity) */
   ```

   **Why the other options are wrong**

   - A) `floor()` rounds **down**, so `floor(9.87)` gives 9, not 10.
   - C) "both A & B" is wrong because `floor()` does not give 10.
   - D) "None" is wrong because `ceil()` does the job.

   **Remember for the exam**

   | Function | What it does | 9.87 | -9.87 |
   |---|---|---|---|
   | `ceil(x)` | round up | 10 | -9 |
   | `floor(x)` | round down | 9 | -10 |
   | `round(x)` | nearest whole number (half away from zero) | 10 | -10 |
   | `trunc(x)` | cut off the decimal part | 9 | -9 |

   - All of these are in `<math.h>`; on Linux link with `-lm`.
   - `(int)9.87` also gives 9, because casting to `int` truncates toward zero.
   - `fabs(x)` gives the absolute value of a double; `abs()` is for int.

   </details>

23. **Hungarian notation is used to ________.** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) Design system manual  
   B) Design user manual  
   C) Define name of the variable  
   D) All

   answer: C — Define name of the variable  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Define name of the variable.** Hungarian notation is a naming convention: you add a short prefix to a variable's name that tells its type or purpose, such as `iCount` (integer) or `szName` (zero-terminated string).

   **Why it is right**

   A *naming convention* is a set of rules for choosing names in code. Hungarian notation was created by Charles Simonyi, a Hungarian-born programmer who worked at Xerox PARC and later at Microsoft. It became well known through the Windows programming style. The idea is that the reader can guess what a variable holds just from its name.

   Common prefixes:

   | Prefix | Meaning | Example |
   |---|---|---|
   | `i` / `n` | integer | `iCount`, `nItems` |
   | `b` / `f` | boolean / flag | `bFound`, `fDone` |
   | `sz` | zero-terminated string | `szName` |
   | `p` | pointer | `pNode` |
   | `ch` | character | `chInitial` |
   | `fl` | float | `flRate` |

   **Why the other options are wrong**

   - A) A system manual is a document for the system; Hungarian notation has nothing to do with writing manuals.
   - B) A user manual is a guide for users, also unrelated.
   - D) "All" is wrong because only option C is correct.

   **Remember for the exam**

   - *Systems Hungarian*: the prefix shows the data type (`lAccountNum` = long).
   - *Apps Hungarian*: the prefix shows the purpose (`usName` = unsafe string, `rwPosition` = row).
   - Other naming styles: *camelCase* (`totalMarks`), *PascalCase* (`TotalMarks`), *snake_case* (`total_marks`), *UPPER_CASE* for constants (`MAX_SIZE`).

   </details>

24. **Which of the following is not derived data type in C?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Function  
   b. Pointer  
   c. Enumeration  
   d. Array

   answer: c — Enumeration  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Enumeration.** An enumeration (`enum`) is a **user-defined** data type, while function, pointer and array are **derived** data types.

   **Why it is right**

   C groups its data types into three families:

   - *Primitive (basic) types*: the built-in types `int`, `char`, `float`, `double`, `void`.
   - *Derived types*: types built from basic types by the language itself — **array**, **pointer** and **function**. An array is a group of values of one type; a pointer stores the address of a value of some type; a function returns a value of some type.
   - *User-defined types*: types the programmer creates with a keyword — `struct`, `union`, `enum` (and names given with `typedef`).

   An `enum` lets you create your own type with named integer constants:

   ```c
   enum Color { RED, GREEN, BLUE };   /* RED = 0, GREEN = 1, BLUE = 2 */
   ```

   ![Tree of C data types: basic (int, float, double, char, bool, void), derived (array, pointer, function), user defined (union, structure, enum)](images/c-programming-data-types-classification.webp)
   *Figure: Classification of data types in C. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - a. Function is a derived type (it is derived from its return type).
   - b. Pointer is a derived type (pointer to int, pointer to char ...).
   - d. Array is a derived type (array of int, array of char ...).

   **Remember for the exam**

   - `enum` constants start from 0 and increase by 1 unless you give a value (`enum {A = 5, B}` makes B = 6).
   - `struct` gives each member its own memory; `union` makes all members share one memory area (size = largest member).
   - `typedef` only gives a new name to an existing type; it does not create a new type.
   - Some books list `struct` and `union` under derived types too, but `enum` is always counted as user-defined.

   </details>

## Arrays & Functions (19)

1. **c) একটি Array তে সংখ্যক n পুর্নসংখ্যা রয়েছে, সেখান থেকে সর্বোচ্চবার রয়েছে এমন সংখ্যা বের করার জন্য পছন্দমত ভাষায় কোড লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450-451]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: count how many times each number appears with a hash map (or a frequency array), then return the number with the largest count.** This number is called the *mode* of the array. The method runs in $O(n)$ time.

   **Idea:** A *hash map* (`unordered_map` in C++) stores key → value pairs and finds a key in about constant time. Use the array value as the key and its count as the value. One pass over the array fills the counts. A second pass over the map finds the key with the largest count.

   ```cpp
   #include <bits/stdc++.h>
   using namespace std;

   int main() {
       int n;
       cin >> n;
       vector<int> a(n);
       for (int i = 0; i < n; i++) cin >> a[i];

       unordered_map<int, int> cnt;
       for (int x : a) cnt[x]++;

       int best = a[0], bestCount = 0;
       for (auto &p : cnt) {
           if (p.second > bestCount) {
               bestCount = p.second;
               best = p.first;
           }
       }
       cout << "Most frequent: " << best << " (" << bestCount << " times)" << endl;
       return 0;
   }
   ```

   **Trace** for `a = {3, 1, 3, 2, 1, 3}`:
   - After counting: `3 → 3`, `1 → 2`, `2 → 1`.
   - The largest count is 3, so the output is `Most frequent: 3 (3 times)`.

   **Remember for the exam:**

   | Method | Time | Extra space | Note |
   |---|---|---|---|
   | Two nested loops | $O(n^2)$ | $O(1)$ | count each element by scanning the whole array |
   | Sort, then count runs | $O(n \log n)$ | $O(1)$ | equal values sit next to each other after sorting |
   | Hash map | $O(n)$ average | $O(n)$ | best general method |
   | Count array | $O(n + k)$ | $O(k)$ | only when values are small, in range 0..k |

   - If two numbers tie, this code keeps whichever the map visits first; to return the smallest, also compare `p.first < best` when counts are equal.

   </details>

2. **Which of the following correctly accesses the seventh element stored in arr, an array with 100 elements?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*  
   a) arr[6]  
   b) arr[7]  
   c) arr{6}  
   d) arr{7}

   answer: a — arr[6]  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) arr[6].** C arrays start at index 0, so the 1st element is `arr[0]` and the 7th element is `arr[6]`.

   **Why it is right**

   An *index* (or subscript) is the position number written inside square brackets `[ ]` to pick one element of an array. In C, counting starts from **0**, because the index is really an *offset* — how many elements away from the start of the array.

   So the k-th element is at index **k − 1**:

   | Element | 1st | 2nd | 3rd | ... | 7th | ... | 100th |
   |---|---|---|---|---|---|---|---|
   | Index | 0 | 1 | 2 | ... | **6** | ... | 99 |

   ![Array arr with values 2, 4, 8, 12, 16 at indices 0 to 4; arr[0] picks the first element](images/c-programming-array-access-by-index.webp)
   *Figure: Accessing an array element by its index; the first index is 0. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - b) `arr[7]` is the **8th** element, one place too far.
   - c) `arr{6}` uses curly braces; C uses only square brackets for subscripts, so it does not compile.
   - d) `arr{7}` has both problems: wrong brackets and wrong index.

   **Remember for the exam**

   - For `int arr[n]`, valid indices are `0` to `n-1`; for 100 elements, `arr[0]` to `arr[99]`.
   - `arr[i]` is the same as `*(arr + i)`.
   - C does **not** check bounds; `arr[100]` here compiles but is undefined behaviour.
   - Address of `arr[i]` = base address + i × size of one element.
   - Curly braces `{ }` are used only for the initializer list: `int a[3] = {1, 2, 3};`.

   </details>

3. **The number of values a function can return at a time?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) 1  
   b) 2  
   c) 0  
   d) more than 2

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) 1.** A C function can return only **one** value at a time with the `return` statement.

   **Why it is right**

   A function's *return type* (written before its name, like `int` in `int sum(...)`) says what kind of single value it sends back to the caller. When `return` runs, the function ends at once, so a second `return` after it is never reached.

   ```c
   int square(int x) {
       return x * x;      /* exactly one value goes back */
   }
   ```

   If you need several results, you still return one thing but pack the results into it, or write them through pointers:

   ```c
   struct Pair { int q, r; };
   struct Pair divide(int a, int b) {        /* one struct holding two values */
       struct Pair p = { a / b, a % b };
       return p;
   }

   void divide2(int a, int b, int *q, int *r) {   /* results through pointers */
       *q = a / b;
       *r = a % b;
   }
   ```

   **Why the other options are wrong**

   - b) 2 and d) more than 2: a single `return` cannot send back two separate values.
   - c) 0: a `void` function returns nothing, but the question asks how many values a function **can** return, and the maximum is one.

   **Remember for the exam**

   - `void` return type = the function returns no value.
   - If no return type is written in old C (C89), it defaults to `int`; C99 and later require the type.
   - Ways to "return" many values: pointers (call by reference), a `struct`, an array through a pointer, or global variables.
   - `return;` with no value is allowed only in a `void` function.
   - A function may have many `return` statements (for example in an if/else), but only one of them runs per call.

   </details>

4. **Which of the following do not return any value?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Constructor function  
   (খ) Friend function  
   (গ) In line Function  
   (ঘ) Member Functions

   answer: ক — Constructor function  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Constructor function.** A constructor has **no return type**, not even `void`, so it never returns a value.

   **Why it is right**

   A *constructor* is a special member function of a class (in C++ and Java) that runs automatically when an object is created. Its only job is to set up (initialise) the new object. It has the same name as the class and you never write a return type for it:

   ```cpp
   class Box {
       int w;
   public:
       Box() { w = 0; }     // constructor: no return type at all
   };
   ```

   Because the language itself calls it while creating the object, there is nobody to receive a returned value. Writing `return 5;` inside a constructor is an error.

   **Why the other options are wrong**

   - (খ) A friend function is a normal function given access to a class's private members; it can return any type.
   - (গ) An inline function only asks the compiler to paste its body at the call site; it can return a value like any function.
   - (ঘ) Member functions (methods) normally have a return type and can return values.

   **Remember for the exam**

   - Constructor: same name as the class, no return type, called automatically, can be overloaded, cannot be `virtual`.
   - Destructor: name `~ClassName()`, no return type, no parameters, cannot be overloaded, can be `virtual`.
   - Types of constructor: default, parameterized, copy constructor (and move constructor in C++11).
   - If you write no constructor, the compiler supplies a default one.
   - `return;` (with no value) is allowed inside a constructor to leave early, but returning a value is not.

   </details>

5. **Assuming an int is of 4 bytes, What is the size of “int array[15]”?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) 15  
   (খ) 19  
   (গ) 11  
   (ঘ) 60

   answer: ঘ — 60  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 60.** The array has 15 `int` elements and each `int` takes 4 bytes, so `sizeof(array)` = 15 × 4 = **60 bytes**.

   **Why it is right**

   An *array* stores all its elements one after another in one continuous block of memory. So its total size is simply:

   $$\text{size of array} = \text{number of elements} \times \text{size of one element}$$

   ```c
   int array[15];
   printf("%zu", sizeof(array));      /* 60 when int is 4 bytes */
   printf("%zu", sizeof(array[0]));   /* 4  */
   ```

   Running this on a normal 32-bit or 64-bit system prints 60.

   **Why the other options are wrong**

   - (ক) 15 is the number of **elements**, not the number of bytes.
   - (খ) 19 looks like 15 + 4, but sizes multiply, they do not add.
   - (গ) 11 looks like 15 − 4, which has no meaning here.

   **Remember for the exam**

   - Number of elements = `sizeof(arr) / sizeof(arr[0])`.
   - This trick fails inside a function that receives the array as a parameter, because there the array is only a pointer (`sizeof` gives 4 or 8).
   - Typical sizes: `char` 1, `short` 2, `int` 4, `float` 4, `double` 8, `long long` 8 bytes.
   - 2-D array: `int a[3][4]` has 12 elements = 48 bytes.
   - `sizeof` is an operator, not a function, and it is evaluated at compile time for normal arrays.

   </details>

6. **In C++, The library function exit() causes an exit from-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*  
   (ক) a block of statements  
   (খ) a loop in which it occurs  
   (গ) a function in which it occurs  
   (ঘ) a program in which it occurs

   answer: ঘ — a program in which it occurs  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) a program in which it occurs.** `exit()` ends the **whole program** at once, no matter which function or loop it is called from.

   **Why it is right**

   `exit()` is a library function declared in `<stdlib.h>` (`<cstdlib>` in C++). It takes a *status code* (an integer) and hands it to the operating system. `exit(0)` or `exit(EXIT_SUCCESS)` means success; a non-zero value such as `exit(1)` means failure.

   Before ending, `exit()` does some cleanup: it calls the functions registered with `atexit()`, flushes (writes out) the output buffers and closes open files. Any code after the `exit()` call never runs.

   ```cpp
   #include <cstdlib>
   void check(int x) {
       if (x < 0) exit(1);        // program stops here
   }
   ```

   **Why the other options are wrong**

   - (ক) Leaving a block of statements is done naturally by reaching its closing brace `}`, not by `exit()`.
   - (খ) Leaving a loop is the job of `break`.
   - (গ) Leaving a function is the job of `return`.

   **Remember for the exam**

   | Statement | What it leaves |
   |---|---|
   | `continue` | the current iteration of a loop (jumps to the next one) |
   | `break` | the nearest loop or `switch` |
   | `return` | the current function |
   | `exit()` | the whole program (with cleanup) |
   | `_Exit()` / `_exit()` | the whole program, without running `atexit()` functions |
   | `abort()` | the whole program abnormally (no cleanup) |

   - `return 0;` inside `main()` has the same effect as `exit(0);`.

   </details>

7. **Which of the following is correct to initialize arrays in C?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*  
   a. int array = (1, 2, 3, 4, 5)  
   b. int array = {1, 2, 3, 4, 5}  
   c. int array() = (1, 2, 3, 4, 5)  
   d. int array[5] = {1, 2, 3, 4, 5}

   answer: d — int array[5] = {1, 2, 3, 4, 5}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. int array[5] = {1, 2, 3, 4, 5}.** A C array is declared with square brackets `[ ]` for its size and initialised with a list of values inside curly braces `{ }`.

   **Why it is right**

   To *initialise* an array means to give its elements values at the moment it is created. The syntax is:

   ```c
   data_type name[size] = {value1, value2, ...};
   int array[5] = {1, 2, 3, 4, 5};
   ```

   The values fill the array from index 0, so `array[0]` = 1 and `array[4]` = 5.

   **Why the other options are wrong**

   - a. `int array = (1, 2, 3, 4, 5)` has no `[ ]`, so `array` is a plain `int`. The parentheses with commas form a *comma expression*, which just gives the last value, 5.
   - b. `int array = {1, 2, 3, 4, 5}` again has no `[ ]`; a single `int` cannot hold five values, so it is wrong.
   - c. `int array() = (...)` uses `()`, which declares a function, not an array; a function cannot be initialised like this.

   **Remember for the exam**

   - Size may be left out when you give the list: `int a[] = {1, 2, 3};` makes a 3-element array.
   - Fewer values than the size: the rest become 0. `int a[5] = {1, 2};` gives `{1, 2, 0, 0, 0}`, and `int a[5] = {0};` sets all to 0.
   - More values than the size is a compile error.
   - C99 *designated initializers*: `int a[5] = {[2] = 7};` sets only `a[2]`.
   - A char array can be set from a string: `char s[] = "hi";` has 3 elements (`'h'`, `'i'`, `'\0'`).
   - An uninitialised local array holds garbage values; a global or `static` one is filled with 0.

   </details>

8. **What is the access methodology in array?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 83 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*  
   a. Sequential  
   b. Random  
   c. Rational  
   d. Stochastic

   answer: b — Random  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Random.** An array supports *random access*: any element can be reached directly in the same, constant time by using its index.

   **Why it is right**

   *Random access* (also called direct access) means you can jump straight to any position without passing through the earlier ones. An array stores its elements next to each other in memory, and all elements have the same size. So the computer can find the address of element `i` with one simple calculation:

   $$\text{address of } a[i] = \text{base address} + i \times \text{size of one element}$$

   For example, if `int a[10]` starts at address 2000 and `int` is 4 bytes, then `a[6]` is at 2000 + 6 × 4 = 2024. This takes the same time for `a[0]` or `a[9]`, which is O(1) time.

   **Why the other options are wrong**

   - a. Sequential access means visiting elements one by one from the start, like a linked list or a tape. Arrays can be read this way, but their special access method is random.
   - c. "Rational" is not an access method.
   - d. "Stochastic" means "involving chance"; it is not a data-structure access method.

   **Remember for the exam**

   | Structure | Access type | Time to reach i-th item |
   |---|---|---|
   | Array | random (direct) | O(1) |
   | Linked list | sequential | O(n) |
   | Stack | only the top (LIFO) | O(1) for top |
   | Queue | only front/rear (FIFO) | O(1) for front |

   - Arrays: fast access, but insert/delete in the middle costs O(n) because elements must shift.
   - RAM is called "random access memory" for the same reason: every location takes equal time to reach.

   </details>

9. **An n*n array v is defined as follows: v[i, j]=i-j for all i, j; 1<=i<=n, 1<=j<=n, the sum of the element of array v is** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 74], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943], [nipu bhai mcq 100]*  
   A) 0  
   B) n-1  
   C) n^2-3n+2  
   D) n^2(n+1)/2

   answer: A — 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 0.** For every element $v[i,j] = i - j$ there is a mirror element $v[j,i] = j - i$, and the two cancel. The diagonal elements are $i - i = 0$. So the total sum is 0.

   **Why it is right**

   Let us add all the elements directly.

   Step 1: The sum is $\sum_{i=1}^{n}\sum_{j=1}^{n}(i - j)$.

   Step 2: Split it into two parts: $\sum_{i}\sum_{j} i \;-\; \sum_{i}\sum_{j} j$.

   Step 3: In the first part, $i$ does not depend on $j$, so each $i$ is added $n$ times: $n \cdot \frac{n(n+1)}{2}$.

   Step 4: In the second part, each $j$ is added $n$ times (once for each $i$): $n \cdot \frac{n(n+1)}{2}$.

   Step 5: Both parts are equal, so the sum is $0$.

   Check with $n = 3$:

   | | j=1 | j=2 | j=3 |
   |---|---|---|---|
   | i=1 | 0 | -1 | -2 |
   | i=2 | 1 | 0 | -1 |
   | i=3 | 2 | 1 | 0 |

   Sum = (0 − 1 − 2) + (1 + 0 − 1) + (2 + 1 + 0) = −3 + 0 + 3 = **0**.

   Such a matrix, where $v[j,i] = -v[i,j]$, is called *skew-symmetric* (or anti-symmetric), and its elements always add up to 0.

   **Why the other options are wrong**

   - B) $n - 1$: for $n = 3$ this gives 2, but the real sum is 0.
   - C) $n^2 - 3n + 2$: for $n = 3$ this gives 2, not 0.
   - D) $n^2(n+1)/2$: this is the sum of $i$ alone over all cells, ignoring the $-j$ part.

   **Remember for the exam**

   - $1 + 2 + \dots + n = \frac{n(n+1)}{2}$.
   - Skew-symmetric matrix: $A^T = -A$; all diagonal elements are 0.
   - Symmetric matrix: $A^T = A$ (for example $v[i,j] = i + j$).
   - An $n \times n$ matrix has $n^2$ elements, $n$ of them on the main diagonal.

   </details>

10. **When you pass array as an argument to a function, which actually gets passed?** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) Base address of the array  
   (b) The first element of the array  
   (c) Address of the first element of the array  
   (d) Address of the last element of the array

   answer: a — Base address of the array  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Base address of the array.** C never copies a whole array into a function. When you pass an array, only its *base address* (the address where the array starts) is passed.

   **Why it is right**

   When an array name is used as a function argument, it *decays* (turns) into a pointer to its first element. So the function receives an address, not the elements. That is why these two parameter forms mean exactly the same thing:

   ```c
   void show(int arr[], int n);   /* looks like an array ... */
   void show(int *arr, int n);    /* ... but is really a pointer */

   int a[5] = {1, 2, 3, 4, 5};
   show(a, 5);                    /* passes &a[0], the base address */
   ```

   Because the function works on the original memory, any change it makes to `arr[i]` changes the caller's array too. This behaves like *call by reference*.

   Note: the base address of an array **is** the address of its first element, so option (c) describes the same address. Standard keys give "base address of the array" as the answer.

   **Why the other options are wrong**

   - (b) The value of the first element is not passed; only its address is.
   - (c) Same address as (a), but the standard term used in the answer key is "base address".
   - (d) The address of the last element is never what the array name gives.

   **Remember for the exam**

   - Inside the function, `sizeof(arr)` gives the size of a pointer (4 or 8 bytes), not the array size, so pass the length as a separate parameter.
   - `arr[i]` is the same as `*(arr + i)`.
   - To stop a function from changing the array, declare the parameter `const int arr[]`.
   - For a 2-D array, every size except the first must be given: `void f(int m[][4], int rows);`.
   - To pass an array by value, wrap it inside a `struct`.

   </details>

11. **int number [] = {10,20,30,40,50}; number[3] =?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 74]*  
   A) 10  
   B) 20  
   C) 30  
   D) 40

   answer: D — 40  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 40.** Array indexes in C start at 0, so `number[3]` is the **fourth** element, which is 40.

   **Why it is right**

   The index is the position inside the square brackets. Counting starts at 0, so lay the values out with their indexes:

   | Index | 0 | 1 | 2 | 3 | 4 |
   |---|---|---|---|---|---|
   | Value | 10 | 20 | 30 | **40** | 50 |

   `int number[] = {10,20,30,40,50};` leaves the size empty, so the compiler counts the values and makes the array of size 5. Then `number[3]` = 40.

   **Why the other options are wrong**

   - A) 10 is `number[0]`, the first element.
   - B) 20 is `number[1]`.
   - C) 30 is `number[2]`; this is the answer only if you wrongly start counting from 1.

   **Remember for the exam**

   - For an array of size n, indexes run from 0 to n − 1; here `number[4]` = 50 is the last one.
   - `number[5]` is out of bounds; C does not check this, and reading it is undefined behaviour.
   - `number[i]` = `*(number + i)` = `i[number]` (all three are legal C).
   - Leaving the size empty is allowed only when an initializer list is given.

   </details>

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

   answer: c — Undefined  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Undefined.** `argv` holds the command-line arguments, and their number is known only when the program runs. The C language sets no fixed maximum, so the maximum length is undefined.

   **Why it is right**

   `main()` can take two parameters:

   - `argc` (*argument count*): how many command-line arguments were given, including the program's own name.
   - `argv` (*argument vector*): an array of pointers to strings (`char *argv[]`), one string per argument.

   If you run `./prog hello 42`, then `argc` is 3 and:

   ```c
   argv[0] = "./prog"
   argv[1] = "hello"
   argv[2] = "42"
   argv[3] = NULL      /* the C standard guarantees argv[argc] is a null pointer */
   ```

   The length of `argv` depends on how many arguments the user types, which can change on every run. The C standard does not fix a maximum; only the operating system limits the total size of the command line. So the "maximum length" cannot be stated from the code, and it is undefined.

   **Why the other options are wrong**

   - (a) 0: `argv` normally has at least one entry, the program name.
   - (b) 1: that is only the case when no extra arguments are passed; it is not a maximum.
   - (d) -1: an array length can never be negative.

   **Remember for the exam**

   - `argc` is always at least 1 on normal systems (the program name).
   - `argv[argc]` is always `NULL`.
   - Other valid forms: `int main(int argc, char **argv)`.
   - Arguments arrive as strings; use `atoi(argv[1])` or `strtol()` to turn them into numbers.
   - `envp` (a third parameter on many systems) holds the environment variables.

   </details>

13. **An array contains the following letters, Color = {E, L,E,C,T,I,O,N} The value of the variable, E = 3. Color [E] points to which value?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 74], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) E  
   (b) C  
   (c) T  
   (d) 1

   answer: b — C  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) C.** Indexes start at 0, so `Color[3]` is the fourth letter. Since `E = 3`, `Color[E]` is `Color[3]`, which is **C**.

   **Why it is right**

   Here `E` is used as a variable holding the number 3. The letters `E` inside the array are just stored characters; they have nothing to do with the variable `E`. So we simply compute `Color[3]`.

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
   |---|---|---|---|---|---|---|---|---|
   | Value | E | L | E | **C** | T | I | O | N |

   ```c
   char Color[] = {'E','L','E','C','T','I','O','N'};
   int E = 3;
   printf("%c", Color[E]);   /* prints C */
   ```

   Running this code prints `C`.

   **Why the other options are wrong**

   - (a) E is at index 0 or 2, not 3. Picking E mixes up the variable name with the stored letter.
   - (c) T is at index 4; you get T only if you count from 1.
   - (d) 1 is not even an element of the array.

   **Remember for the exam**

   - Any integer expression can be an index: `Color[E]`, `Color[i + 1]`, `Color[2 * k]`.
   - For n elements, valid indexes are 0 to n − 1 (here 0 to 7).
   - A `char` array made with `{...}` has no `'\0'` at the end unless you add one; `"ELECTION"` as a string literal would add it (size 9).

   </details>

14. **Two dimensional arrays are also called?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   A) table array  
   B) matrix array  
   C) both A and B  
   D) none of the above

   answer: C — both A and B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) both A and B.** A two-dimensional array stores data in rows and columns, like a table or a matrix, so it is called both a **table array** and a **matrix array**.

   **Why it is right**

   A *two-dimensional (2-D) array* is an array of arrays. You give it two sizes: the number of rows and the number of columns. Each element is reached with two indexes, `a[row][col]`.

   ```c
   int marks[3][4];     /* 3 rows, 4 columns = 12 integers */
   marks[1][2] = 75;    /* row 1, column 2 */
   ```

   Because the data looks like a grid, programmers call it a *table* (like a spreadsheet) or a *matrix* (as in mathematics).

   ![2-D array drawn as a grid with 4 rows (index 0-3) and 5 columns (index 0-4), each row being one array](images/c-programming-2d-array-rows-and-columns.webp)
   *Figure: A 2-D array arranged in rows and columns. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - A) "table array" alone is incomplete, since "matrix array" is also correct.
   - B) "matrix array" alone is incomplete for the same reason.
   - D) "none of the above" is wrong because both names are used.

   **Remember for the exam**

   - Total elements of `a[m][n]` = m × n; total bytes = m × n × size of one element.
   - C stores 2-D arrays in *row-major order*: row 0 first, then row 1, and so on.
   - Row-major address: $\text{addr}(a[i][j]) = B + (i \times n + j) \times w$, where B is the base address and w is element size.
   - Column-major order (used by Fortran, MATLAB) stores column by column.
   - Initialization: `int a[2][3] = {{1,2,3},{4,5,6}};` — the first size may be left out, the second may not.

   </details>

15. **The smallest element of array index is called it-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1031], [nipu bhai mcq 126]*  
   A) Lower Bound  
   B) Upper Bound  
   C) Range  
   D) Extraction

   answer: A — Lower Bound  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Lower Bound.** The smallest index of an array is called its **lower bound (LB)**, and the largest index is its **upper bound (UB)**.

   **Why it is right**

   In data-structure books, an array's index range is written as LB..UB. In C and Java the lower bound is always 0, so for `int a[10]` the lower bound is 0 and the upper bound is 9. Some languages, such as Pascal, let you choose the lower bound (for example `array[5..15]`).

   These bounds are used in the standard formulas:

   - Number of elements (*length* or *range size*) = UB − LB + 1.
   - Address of element k = Base + w × (k − LB), where w is the size of one element.

   Example: `A[5..15]` has 15 − 5 + 1 = 11 elements.

   **Why the other options are wrong**

   - B) Upper Bound is the **largest** index, not the smallest.
   - C) Range refers to the whole span of indexes from LB to UB, not the smallest one.
   - D) Extraction is not an array term; it means taking data out of something.

   **Remember for the exam**

   - Length = UB − LB + 1.
   - Address of A[k] = Base(A) + w × (k − LB).
   - In C: LB = 0, UB = n − 1 for an array of size n.
   - Accessing an index below LB or above UB is an *out-of-bounds* access; C does not check it, while Java throws `ArrayIndexOutOfBoundsException`.

   </details>

16. **What type of reference should be used in vector arithmetic in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) Dynamic  
   B) const  
   C) a and b  
   D) none of the mentioned

   answer: B — const  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) const.** In C++ vector arithmetic, the vectors you add or subtract are passed by *const reference*, so they are not copied and they cannot be changed by mistake.

   A *reference* (`&`) is another name for an existing object. Passing a big vector by reference avoids making a full copy. Adding `const` promises that the function will only **read** the operands. That is exactly what arithmetic needs: in `c = a + b`, both `a` and `b` must stay as they are.

   ```cpp
   std::vector<int> add(const std::vector<int>& a, const std::vector<int>& b) {
       std::vector<int> c(a.size());
       for (size_t i = 0; i < a.size(); i++) c[i] = a[i] + b[i];
       return c;
   }
   ```

   **Why the other options are wrong**
   - **A) Dynamic:** C++ has no "dynamic reference". Dynamic memory (`new`) is a different idea.
   - **C) a and b:** wrong, because "dynamic" is not a reference type.
   - **D) none of the mentioned:** wrong, because const is correct.

   **Remember for the exam**

   | Way to pass | Copy made? | Can the function change it? |
   |---|---|---|
   | by value `T x` | yes | only its own copy |
   | by reference `T& x` | no | yes, the original |
   | by const reference `const T& x` | no | no |
   | by pointer `T* x` | no (only the address) | yes, through `*x` |

   - `std::vector` also has a member type `const_reference` for read-only access to an element.
   - Use const reference for large read-only inputs; use plain reference when the function must change the caller's object.

   </details>

17. **What is the length of character pointer in below code?** *[ICB Assistant Programmer 2017 nipu bhai mcq 75], [nipu bhai mcq clouditorg exam]*  
   ```c
   char *str = "Hello"; printf("%d",strlen(str));
   ```

   (a) 3  
   (b) 5  
   (c) 2  
   (d) undefined

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5.** `strlen()` counts the characters of a string up to, but not including, the terminating null character `'\0'`. `"Hello"` has 5 characters, so the code prints 5.

   A string literal like `"Hello"` is stored in memory as 6 bytes: `H e l l o \0`. The pointer `str` holds the address of `H`. `strlen(str)` starts there and counts characters until it meets `'\0'`:

   | Index | 0 | 1 | 2 | 3 | 4 | 5 |
   |---|---|---|---|---|---|---|
   | Char | H | e | l | l | o | \0 |

   It counts indexes 0 to 4, which gives **5**. (Strictly, `strlen` returns `size_t`, so `%zu` is the right format; `%d` still prints 5 on common compilers.)

   **Why the other options are wrong**
   - **(a) 3** and **(c) 2:** do not match the 5 letters of "Hello".
   - **(d) undefined:** the string is properly null-terminated, so the length is well defined.

   **Remember for the exam**
   - `strlen("Hello")` = 5 (no `'\0'`), but `sizeof("Hello")` = 6 (includes `'\0'`).
   - `char s[] = "Hello"; sizeof(s)` = 6, but `char *p = "Hello"; sizeof(p)` = size of a pointer (8 on a 64-bit system, 4 on 32-bit).
   - `strlen` is declared in `<string.h>`.
   - The question says "length of character pointer", but the code measures the *string*; the pointer variable itself has the size of an address.

   </details>

18. **In C, if you pass an array as an argument to a function, what actually gets passed?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)], [nipu bhai mcq 723]*  
   a. Value of elements in array  
   b. First element of the array  
   c. Base address of the array  
   d. Address of the last element of the array

   answer: c — Base address of the array  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Base address of the array.** When you pass an array to a function in C, the array name *decays* into a pointer to its first element, so only that address is passed.

   C never copies a whole array into a function. The name `arr` used as an argument becomes `&arr[0]`, the *base address* (the address where the array starts in memory). The function parameter is really a pointer, even if you write it as `int a[]`:

   ```c
   void f(int a[], int n) { a[0] = 99; }   /* same as int *a */
   int main(void) { int arr[3] = {1, 2, 3}; f(arr, 3); /* arr[0] is now 99 */ }
   ```

   Because the function works through that address, any change it makes is seen by the caller.

   **Why the other options are wrong**
   - **a. Value of elements:** the elements are not copied one by one.
   - **b. First element of the array:** the *address* of the first element is passed, not its value.
   - **d. Address of the last element:** C always uses the starting address.

   **Remember for the exam**
   - Arrays are effectively passed "by reference" (through a pointer) in C.
   - Inside the function, `sizeof(a)` gives the size of a pointer, not the array, so pass the length as a separate argument.
   - `arr` and `&arr[0]` give the same address; `arr[i]` is the same as `*(arr + i)`.
   - To stop the function from changing the array, declare the parameter `const int a[]`.

   </details>

19. **Which one is correct to declare and initialize an array in C?** *[49th Special BCS nipu bhai mcq 52], [49th Special BCS nipu bhai mcq 73], [49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) int arr(5) = {1,2,3,4,5};  
   (b) int arr[5] = {1,2,3,4,5};  
   (c) int arr() = 1,2,3,4,5;  
   (d) Array arr(5) = {1,2,3,4,5};

   answer: b — int arr[5] = {1,2,3,4,5};  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) `int arr[5] = {1,2,3,4,5};`** A C array is declared with its size in square brackets `[ ]`, and its starting values are given as a comma-separated list inside braces `{ }`.

   The general form is:

   ```c
   type name[size] = {value1, value2, ...};
   int arr[5] = {1, 2, 3, 4, 5};   /* arr[0] = 1 ... arr[4] = 5 */
   ```

   Here `int` is the element type, `arr` is the name, `5` is the number of elements, and the brace list fills them from index 0.

   **Why the other options are wrong**
   - **(a) `int arr(5) = {...};`** round brackets after a name mean a function, not an array.
   - **(c) `int arr() = 1,2,3,4,5;`** declares a function and has no braces, so it is a syntax error.
   - **(d) `Array arr(5) = {...};`** C has no built-in type called `Array`.

   **Remember for the exam**
   - `int a[] = {1, 2, 3};` is valid: the compiler counts the size (3).
   - `int a[5] = {1, 2};` fills the rest with 0, giving `{1, 2, 0, 0, 0}`.
   - `int a[5] = {0};` sets all elements to 0.
   - Indexing starts at 0, so the last element of `a[5]` is `a[4]`.
   - Giving more values than the size (e.g. `int a[2] = {1,2,3};`) is a compile error.

   </details>

## Operators & Expressions (19)

1. **Which operator is used for assignment in C/C++ programming language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [nipu bhai mcq clouditorg exam]*  
    ক) =  
    খ) ==  
    গ) !=  
    ঘ) <=

   answer: ক — =  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: ক) `=`.** In C and C++, the single equals sign `=` is the *assignment operator*. It stores the value on its right into the variable on its left.

   ```c
   int x;
   x = 10;      /* x now holds 10 */
   x = x + 5;   /* x now holds 15 */
   ```

   The left side must be something that can hold a value (a variable), called an *lvalue*. So `10 = x;` is an error.

   **Why the other options are wrong**
   - **খ) `==`:** equality test; it compares two values and gives 1 (true) or 0 (false). It does not change anything.
   - **গ) `!=`:** "not equal to" comparison.
   - **ঘ) `<=`:** "less than or equal to" comparison.

   **Remember for the exam**
   - Compound assignment operators: `+=`, `-=`, `*=`, `/=`, `%=`, `&=`, `|=`, `^=`, `<<=`, `>>=`. For example, `x += 3` means `x = x + 3`.
   - Assignment is right-to-left associative: `a = b = 5` sets both to 5.
   - A common bug is writing `if (x = 5)` instead of `if (x == 5)`.

   </details>

2. **What is the value of 5%2 in C?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 0  
    খ) 1  
    গ) 2  
    ঘ) 2.5

   answer: খ — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: খ) 1.** `%` is the *modulus* (remainder) operator in C. 5 divided by 2 gives quotient 2 and remainder 1, so `5 % 2` is 1.

   Check: $5 = 2 \times 2 + 1$. The part left over, 1, is what `%` returns.

   **Why the other options are wrong**
   - **ক) 0:** that would mean 5 is divisible by 2, which it is not.
   - **গ) 2:** that is the quotient `5 / 2`, not the remainder.
   - **ঘ) 2.5:** that is real division `5.0 / 2`; `%` works only on integers and never gives a fraction.

   **Remember for the exam**
   - `5 / 2` = 2 (integer division drops the fraction); `5.0 / 2` = 2.5.
   - `%` works only with integer operands; `5.5 % 2` is a compile error (use `fmod()` from `<math.h>` for floating point).
   - Sign rule (C99 onward): the result takes the sign of the left operand, so `-5 % 2` = -1 and `5 % -2` = 1.
   - `n % 2 == 0` is the usual test for an even number.

   </details>

3. **Which C operator below has a right to left associativity?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) \\*  
   (b) +  
   (c) ?  
   (d) =

   answer: d — =  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) `=`.** The assignment operator groups from **right to left**, so `a = b = c` is read as `a = (b = c)`.

   *Associativity* decides the order when two operators of the **same precedence** sit next to each other. Most binary operators in C (like `*`, `+`) are left-to-right. Assignment is right-to-left, which is why chained assignment works: first `b` gets `c`, then `a` gets that result.

   ![Operator associativity: in 100 / 10 * 10 the division is done first because / and * share a level and group left to right](images/c-programming-operator-associativity.png)
   *Figure: Left-to-right associativity of `/` and `*`. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) `*`** and **(b) `+`:** both are left-to-right, e.g. `a - b + c` is `(a - b) + c`.
   - **(c) `?`:** the full conditional operator `?:` is also right-to-left, so this option is partly correct too. The question gives only `?`, which is half of the operator, and the standard answer key picks `=`.

   **Remember for the exam**

   | Right-to-left operators in C | Example |
   |---|---|
   | Unary: `!` `~` `++` `--` `+` `-` `*` `&` `sizeof` (type cast) | `- -x`, `*p++` |
   | Conditional `?:` | `a ? b : c ? d : e` is `a ? b : (c ? d : e)` |
   | Assignment `=` `+=` `-=` `*=` `/=` `%=` etc. | `a = b = c` |

   - Everything else (arithmetic, shift, relational, bitwise, `&&`, `||`, comma) is left-to-right.

   </details>

4. **Which of the declaration is correct?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) int length;  
   B) char int  
   C) int long;  
   D) float double;

   answer: A — int length;  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) `int length;`** A C declaration is a data type followed by a valid identifier (name) and a semicolon. `int` is the type and `length` is a legal name.

   An *identifier* is a name you give to a variable or function. It may contain letters, digits and `_`, must not start with a digit, and must **not be a keyword** (a word reserved by the language, such as `int`, `long`, `char`, `float`, `double`).

   **Why the other options are wrong**
   - **B) `char int`:** `int` is a keyword, so it cannot be a variable name; there is also no semicolon.
   - **C) `int long;`:** `long` is a keyword (a type modifier), so it cannot be a name. `int long;` names no variable at all.
   - **D) `float double;`:** `double` is a keyword, so it cannot be a variable name.

   **Remember for the exam**
   - Valid names: `length`, `_count`, `total2`. Invalid: `2total` (starts with digit), `my-var` (hyphen), `float` (keyword), `my var` (space).
   - C is case-sensitive: `Length` and `length` are different, and `Int` is a legal name while `int` is not.
   - Several variables can be declared together: `int a, b, c;`.
   - `long int x;` and `long x;` are valid because there `long` is a type modifier, followed by a name.

   </details>

5. **What is the precedence of arithmetic operators (from highest to lowest)?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) %, +, /, *, -  
   B) +, -, %, *, /  
   C) %, +, -, *, /  
   D) %, *, /, +, -

   answer: D — %, *, /, +, -  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) `%, *, /, +, -`.** In C, `*`, `/` and `%` share the **higher** precedence level, and `+` and `-` share the **lower** one. Only option D lists all of the first group before the second.

   *Precedence* decides which operator is applied first when different operators appear in one expression. Because `%`, `*` and `/` are on the same level, their order inside that group does not matter; when they meet, associativity (left to right) decides. So `10 + 6 % 4 * 2` is `10 + ((6 % 4) * 2)` = `10 + 4` = 14.

   **Why the other options are wrong**
   - **A) `%, +, /, *, -`:** puts `+` above `/` and `*`.
   - **B) `+, -, %, *, /`:** puts the additive operators first, which is reversed.
   - **C) `%, +, -, *, /`:** puts `+` and `-` above `*` and `/`.

   **Remember for the exam**

   | Level | Operators | Associativity |
   |---|---|---|
   | higher | `*` `/` `%` | left to right |
   | lower | `+` `-` | left to right |

   - Unary minus and `++`/`--` are higher than both groups.
   - Relational (`<`, `>`), then equality (`==`), then `&&`, `||`, `?:`, and assignment come lower.
   - C has no exponent operator; `^` is bitwise XOR. Use `pow()` for powers.

   </details>

6. **For a given integer, which of the following operators can be used to set and reset a particular bit respectively?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
   A) | and &  
   B) && and ||  
   C) & and |  
   D) || and &&

   answer: A — | and &  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) `|` and `&`.** Bitwise OR (`|`) is used to **set** a bit (make it 1), and bitwise AND (`&`) with an inverted mask is used to **reset** (clear) a bit (make it 0).

   A *mask* is a number with a 1 only in the bit position you care about, made with a shift: `1 << n`.
   - **Set bit n:** `x = x | (1 << n);` - OR with 1 always gives 1, and OR with 0 leaves the other bits unchanged.
   - **Reset bit n:** `x = x & ~(1 << n);` - `~` flips the mask, so bit n is 0 and all others are 1. AND with 0 gives 0; AND with 1 keeps the bit.

   Example with `x = 5` (`0101`) and `n = 1`: set gives `0111` = 7. Then reset bit 0 of 7: `0111 & 1110` = `0110` = 6.

   **Why the other options are wrong**
   - **B) `&&` and `||`** and **D) `||` and `&&`:** these are *logical* operators; they give only 0 or 1 for the whole value and do not work bit by bit.
   - **C) `&` and `|`:** the order is reversed; `&` resets and `|` sets.

   **Remember for the exam**

   | Task | Expression |
   |---|---|
   | Set bit n | `x \| (1 << n)` |
   | Clear (reset) bit n | `x & ~(1 << n)` |
   | Toggle bit n | `x ^ (1 << n)` |
   | Check bit n | `(x >> n) & 1` or `x & (1 << n)` |

   - `x & (x - 1)` clears the lowest set bit; it is 0 exactly when x is a power of 2.

   </details>

7. **Let x be an integer which can take a value of 0 or 1. The statement if (x==0) x=1; else x=0; is equivalent to which of the following?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 203 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013], [nipu bhai mcq 63]*  
   A) x=1+x  
   B) x=1-x  
   C) x=x-1  
   D) x=1%x

   answer: B — x=1-x  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) `x = 1 - x`.** When x can only be 0 or 1, `1 - x` turns 0 into 1 and 1 into 0. That is exactly what the if-else does.

   The statement `if (x == 0) x = 1; else x = 0;` just *flips* (toggles) x. Test each option with both values:

   | x before | if-else gives | A) 1+x | B) 1-x | C) x-1 | D) 1%x |
   |---|---|---|---|---|---|
   | 0 | 1 | 1 | **1** | -1 | division by zero |
   | 1 | 0 | 2 | **0** | 0 | 0 |

   Only B matches in both rows.

   **Why the other options are wrong**
   - **A) `x = 1 + x`:** gives 2 when x is 1.
   - **C) `x = x - 1`:** gives -1 when x is 0.
   - **D) `x = 1 % x`:** when x is 0 this is modulus by zero, which is undefined behaviour in C.

   **Remember for the exam**
   Other ways to flip a 0/1 variable:
   - `x = !x;` (logical NOT)
   - `x = x ^ 1;` (XOR with 1)
   - `x = (x == 0) ? 1 : 0;` (conditional operator)

   </details>

8. **int C = 10; System.out.println(C--); gives a output of ----** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 74]*  
   (a) 10  
   (b) 11  
   (c) 9  
   (d) 8

   answer: a — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 10.** `C--` is the **post-decrement** operator. It gives the current value (10) to `println` first, and only then lowers C to 9.

   The position of `--` matters:
   - **Postfix `C--`:** "use, then change". The expression's value is the old value.
   - **Prefix `--C`:** "change, then use". The expression's value is the new value.

   ```java
   int C = 10;
   System.out.println(C--);  // prints 10, C becomes 9
   System.out.println(C);    // prints 9
   ```

   **Why the other options are wrong**
   - **(b) 11:** that would need an increment, not a decrement.
   - **(c) 9:** that is what `--C` (pre-decrement) would print, or what C holds after the line.
   - **(d) 8:** the value is decreased only once.

   **Remember for the exam**

   | Code (x = 10) | Printed | x afterwards |
   |---|---|---|
   | `x++` | 10 | 11 |
   | `++x` | 11 | 11 |
   | `x--` | 10 | 9 |
   | `--x` | 9 | 9 |

   - The same rule applies in C, C++ and Java.
   - `y = x++ + ++x;` with x = 5 gives `5 + 7` = 12 in Java; in C changing x twice in one expression is undefined behaviour.

   </details>

9. **What is the final values of a and c in the following C statement?** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 75]*  
   ```c
   (initialize value a = 2,c = 1) c = c? a = 0:2;
   ```

   (a) a = 0,c = 0  
   (b) a = 2, c = 2  
   (c) a = 2,c = 2  
   (d) a = 1,c = 2

   answer: a — a = 0,c = 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) a = 0, c = 0.** Since c is 1 (true), the middle part `a = 0` runs, so a becomes 0, and that value 0 is then assigned to c.

   The statement is read as:

   ```c
   c = (c ? (a = 0) : 2);
   ```

   The conditional operator `?:` has higher precedence than the outer `=`, and C allows an assignment as the **middle** operand of `?:`.

   - Step 1: The condition is `c`, which is 1. Any non-zero value is true.
   - Step 2: Because it is true, the middle part `a = 0` runs. `a` becomes 0, and the value of this assignment expression is 0.
   - Step 3: The third part `2` is skipped.
   - Step 4: The result 0 is stored in `c`. So `c` = 0.

   Final values: **a = 0, c = 0** (compiled and run to confirm).

   **Why the other options are wrong**
   - **(b)** and **(c)** (both print `a = 2, c = 2`): these would happen only if the condition were false, but c = 1 is true. Options (b) and (c) are identical in the paper.
   - **(d) `a = 1, c = 2`:** a is never set to 1.

   **Remember for the exam**
   - Syntax: `condition ? value_if_true : value_if_false`. Only one of the two branches is evaluated.
   - In C, 0 is false and any non-zero value is true.
   - `?:` is right-to-left associative: `a ? b : c ? d : e` means `a ? b : (c ? d : e)`.
   - An assignment expression has a value: the value assigned. That is why `x = y = 0` works.
   - `?:` is the only *ternary* operator (it takes three operands) in C.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) a = 0, c = 0.** Since c is 1 (true), the middle part `a = 0` runs, so a becomes 0, and that value 0 is then assigned to c.

   The statement is read as:

   ```c
   c = (c ? (a = 0) : 2);
   ```

   The conditional operator `?:` has higher precedence than the outer `=`, and C allows an assignment as the **middle** operand of `?:`.

   - Step 1: The condition is `c`, which is 1. Any non-zero value is true.
   - Step 2: Because it is true, the middle part `a = 0` runs. `a` becomes 0, and the value of this assignment expression is 0.
   - Step 3: The third part `2` is skipped.
   - Step 4: The result 0 is stored in `c`. So `c` = 0.

   Final values: **a = 0, c = 0** (compiled and run to confirm).

   **Why the other options are wrong**
   - **(b)** and **(c)** (both print `a = 2, c = 2`): these would happen only if the condition were false, but c = 1 is true. Options (b) and (c) are identical in the paper.
   - **(d) `a = 1, c = 2`:** a is never set to 1.

   **Remember for the exam**
   - Syntax: `condition ? value_if_true : value_if_false`. Only one of the two branches is evaluated.
   - In C, 0 is false and any non-zero value is true.
   - `?:` is right-to-left associative: `a ? b : c ? d : e` means `a ? b : (c ? d : e)`.
   - An assignment expression has a value: the value assigned. That is why `x = y = 0` works.
   - `?:` is the only *ternary* operator (it takes three operands) in C.

   </details>

11. **Which of the following correctly shows the hierarchy of arithmetic operations in C?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025], [ICB Assistant Programmer 2017 nipu bhai mcq 1036]*  
   (a) / + * -  
   (b) * - / +  
   (c) + - / *  
   (d) / * + -

   answer: d — / * + -  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) `/ * + -`.** In C, `*` and `/` have **higher** precedence than `+` and `-`. Option (d) is the only one that lists both multiplicative operators before both additive ones.

   *Precedence* (also called hierarchy) decides which operation is done first in an expression without brackets. `/` and `*` are on the same level, and `+` and `-` are on the same level. Inside a level, *associativity* (left to right) decides.

   ![Operator precedence: in 10 + 20 * 30 the multiplication is done first because * has higher precedence, giving 610](images/c-programming-operator-precedence-table.webp)
   *Figure: `*` is applied before `+`. Source: GeeksforGeeks.*

   Example: `8 - 6 / 2 * 3 + 1` → `6 / 2` = 3 → `3 * 3` = 9 → `8 - 9` = -1 → `-1 + 1` = **0**.

   **Why the other options are wrong**
   - **(a) `/ + * -`:** puts `+` above `*`.
   - **(b) `* - / +`:** puts `-` above `/`.
   - **(c) `+ - / *`:** reverses the whole order.

   **Remember for the exam**
   - Arithmetic hierarchy in C: `*` `/` `%` first, then `+` `-`.
   - Brackets `( )` override precedence: `(2 + 3) * 4` = 20, but `2 + 3 * 4` = 14.
   - C has no exponent operator; `^` is bitwise XOR. Use `pow(a, b)` from `<math.h>`.
   - Integer division drops the fraction: `7 / 2` = 3.

   </details>

12. **What is not the kind of data type?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Logical  
   B) Text  
   C) Number  
   D) Currency

   answer: D — Currency  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Currency.** Logical, Text and Number are basic *kinds* of data, while currency is just a number shown in a money format.

   A *data type* tells the computer what kind of value is stored and what can be done with it. Most systems (for example a spreadsheet like Excel) group values into a few basic kinds:
   - **Number** - values used in calculations (25, 3.14).
   - **Text** - characters such as names ("Dhaka").
   - **Logical (Boolean)** - only TRUE or FALSE.

   A currency value such as 1,500.00 Tk is a **number** that is displayed with a symbol and two decimal places. That is a *format* applied to number data, not a separate kind of data.

   **Why the other options are wrong**
   - **A) Logical, B) Text, C) Number:** each is a basic kind of data type, so none of them is the "not a data type" answer.

   **Remember for the exam**
   - Excel's basic value types: Number, Text, Logical (TRUE/FALSE) and Error (#DIV/0!, #N/A). Currency, Percentage, Date and Time are *number formats*.
   - MS Access is different: it has a field type called **Currency**, and its logical type is named **Yes/No**.
   - In C, the basic types are `int`, `float`, `double`, `char` and `void`; C has no currency type.

   </details>

13. **Which keyword is used in C language?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) ing  
   B) for  
   C) select  
   D) href

   answer: B — for  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) `for`.** `for` is one of C's reserved *keywords*; it starts a loop. The other three words are not part of C.

   A *keyword* is a word that the C language reserves for its own grammar, so you cannot use it as a variable name. ANSI C (C89) has **32** keywords. `for` creates a loop:

   ```c
   for (int i = 0; i < 3; i++) printf("%d ", i);   /* 0 1 2 */
   ```

   **Why the other options are wrong**
   - **A) `ing`:** not a word in C at all.
   - **C) `select`:** an SQL keyword (and a POSIX library function name), not a C keyword.
   - **D) `href`:** an HTML attribute used in links (`<a href="...">`).

   **Remember for the exam**
   - C89 keywords (32): `auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while`.
   - C99 added `inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary`.
   - Keywords are written in lowercase; `For` is not a keyword.
   - `printf`, `main`, `scanf` and `include` are **not** keywords (they are function names or a preprocessor directive).

   </details>

14. **Which of the following will not increase the value of variable c by 1?** *[BREB 2016 nipu bhai mcq 75]*  
   (a) C++  
   (b) C = C + 1  
   (c) C + 1 >= C  
   (d) C += 1

   answer: c — C + 1 >= C  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) `C + 1 >= C`.** It only compares two values and throws the result away; no value is assigned to C, so C does not change.

   `C + 1 >= C` is only a *comparison*. It calculates `C + 1`, checks whether that is greater than or equal to `C`, and produces 1 (true) or 0 (false). Nothing is stored back into the variable, so its value stays the same.

   The other three all **assign** a new value:

   | Expression | Meaning | Changes the variable? |
   |---|---|---|
   | `c++` | post-increment, adds 1 | yes, +1 |
   | `c = c + 1` | adds 1 and stores it | yes, +1 |
   | `c += 1` | short form of `c = c + 1` | yes, +1 |
   | `c + 1 >= c` | relational test only | **no** |

   **Why the other options are wrong**
   - `c++`, `c = c + 1` and `c += 1` each increase the variable by exactly 1, so they are not the answer.

   **Remember for the exam**
   - Only assignment (`=`, `+=`, ...) and increment/decrement (`++`, `--`) change a variable's value.
   - `c++` gives the old value then adds 1; `++c` adds 1 then gives the new value.
   - Relational operators (`<`, `>`, `<=`, `>=`, `==`, `!=`) return 1 or 0 in C.
   - `c + 1;` alone is a legal statement in C but does nothing useful (the result is thrown away).

   </details>

15. **Which of the following will not increase the value of variable c by 1?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) c++  
   B) c = c + 1  
   C) c + 1 >= c  
   D) c += 1

   answer: C — c + 1 >= c  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) `c + 1 >= c`.** It only compares two values and throws the result away; no value is assigned to c, so c does not change.

   `c + 1 >= c` is only a *comparison*. It calculates `C + 1`, checks whether that is greater than or equal to `C`, and produces 1 (true) or 0 (false). Nothing is stored back into the variable, so its value stays the same.

   The other three all **assign** a new value:

   | Expression | Meaning | Changes the variable? |
   |---|---|---|
   | `c++` | post-increment, adds 1 | yes, +1 |
   | `c = c + 1` | adds 1 and stores it | yes, +1 |
   | `c += 1` | short form of `c = c + 1` | yes, +1 |
   | `c + 1 >= c` | relational test only | **no** |

   **Why the other options are wrong**
   - `c++`, `c = c + 1` and `c += 1` each increase the variable by exactly 1, so they are not the answer.

   **Remember for the exam**
   - Only assignment (`=`, `+=`, ...) and increment/decrement (`++`, `--`) change a variable's value.
   - `c++` gives the old value then adds 1; `++c` adds 1 then gives the new value.
   - Relational operators (`<`, `>`, `<=`, `>=`, `==`, `!=`) return 1 or 0 in C.
   - `c + 1;` alone is a legal statement in C but does nothing useful (the result is thrown away).

   </details>

16. **Which is logical operator?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [nipu bhai mcq 75], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) +  
   B) >=  
   C) AND  
   D) <<

   answer: C — AND  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) AND.** AND is a *logical operator*: it combines two true/false conditions and is true only when both are true.

   A logical operator works on truth values (true/false). The three basic ones are **AND**, **OR** and **NOT**. In C they are written as symbols: `&&` (AND), `||` (OR) and `!` (NOT). Languages such as SQL, Pascal and Visual Basic write them as the words `AND`, `OR`, `NOT`.

   ```c
   if (age >= 18 && hasID) { /* both must be true */ }
   ```

   **Why the other options are wrong**
   - **A) `+`:** an arithmetic operator (addition).
   - **B) `>=`:** a relational (comparison) operator.
   - **D) `<<`:** a bitwise left-shift operator; `x << 1` doubles x.

   **Remember for the exam**

   | Group | C operators |
   |---|---|
   | Arithmetic | `+ - * / %` |
   | Relational | `< > <= >= == !=` |
   | Logical | `&& \|\| !` |
   | Bitwise | `& \| ^ ~ << >>` |
   | Assignment | `= += -= *= /= %=` |

   - `&&` and `||` use *short-circuit* evaluation: the right side is skipped if the left side already decides the result.

   </details>

17. **The escape sequence “\b” in C programming is -----** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) Backspace  
   B) Next Line  
   C) Tab  
   D) None of these

   answer: A — Backspace  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Backspace.** The escape sequence `\b` moves the cursor one position back, like pressing the Backspace key.

   An *escape sequence* is a backslash `\` followed by a character. Together they stand for a special character that you cannot type directly inside a string, such as a new line or a tab.

   ```c
   printf("abc\bd");   /* on most terminals shows "abd": \b moves back over c, then d overwrites it */
   ```

   **Why the other options are wrong**
   - **B) Next Line:** that is `\n` (newline).
   - **C) Tab:** that is `\t` (horizontal tab).
   - **D) None of these:** wrong, because Backspace is correct.

   **Remember for the exam**

   | Escape | Meaning |
   |---|---|
   | `\n` | new line |
   | `\t` | horizontal tab |
   | `\b` | backspace |
   | `\r` | carriage return (start of the same line) |
   | `\a` | alert / beep |
   | `\f` | form feed (new page) |
   | `\v` | vertical tab |
   | `\0` | null character (ends a string) |
   | `\\` `\'` `\"` | backslash, single quote, double quote |

   </details>

18. **Find out the error in following block of code: if (x=100) cout<<"x is 100";** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. 100 should be enclosed in quotations  
   b. There is no semicolon at the end of first line  
   c. Equals to operator mistake  
   d. Variable x should not be inside quotation

   answer: c — Equals to operator mistake  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Equals to operator mistake.** `x=100` uses the *assignment* operator `=`. To compare, the code needs the *equality* operator `==`: `if (x == 100)`.

   What actually happens with `if (x=100)`:
   - `100` is stored into `x`.
   - The value of the assignment expression is 100, which is non-zero, so the condition is **always true**.
   - "x is 100" is printed every time, whatever x was before.

   The code compiles (many compilers only give a warning), so this is a *logical error*, not a syntax error.

   ```cpp
   if (x == 100) cout << "x is 100";   // correct
   ```

   **Why the other options are wrong**
   - **a.** `100` is a number; putting it in quotes would make it a string and break the comparison.
   - **b.** The line already ends with a semicolon after the `cout` statement.
   - **d.** `x` is not inside quotation marks in the code.

   **Remember for the exam**
   - `=` assigns; `==` compares.
   - `if (x = 0)` is always false, because the assigned value 0 means false.
   - Some programmers write `if (100 == x)` ("Yoda condition"), so a missing `=` causes a compile error instead of a hidden bug.

   </details>

19. **Which of the following is not a logical operator?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. &  
   b. &&  
   c. ||  
   d. |

   answer: a — &  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. `&`.** A single `&` is the *bitwise* AND operator. The logical AND operator is the double `&&`.

   *Logical* operators work on whole true/false conditions and return 1 or 0. *Bitwise* operators work on each bit of an integer separately.

   ```c
   5 && 3   /* 1, because both are non-zero (true) */
   5 & 3    /* 1, because 0101 & 0011 = 0001 */
   6 & 3    /* 2, because 0110 & 0011 = 0010 */
   6 && 3   /* 1 */
   ```

   **Why the other options are wrong**
   - **b. `&&`:** logical AND.
   - **c. `||`:** logical OR.
   - **d. `|`:** this is actually bitwise OR too, so it is also "not a logical operator". The standard version of this question has `!` (logical NOT) as the fourth option; with the printed options, `&` is the expected answer.

   **Remember for the exam**

   | Logical (C/C++) | Bitwise (C/C++) |
   |---|---|
   | `&&` AND | `&` AND |
   | `\|\|` OR | `\|` OR |
   | `!` NOT | `~` NOT (one's complement) |
   | - | `^` XOR, `<<` `>>` shifts |

   - Logical `&&` and `||` short-circuit; bitwise `&` and `|` always evaluate both sides.
   - In Java, `&` and `|` on `boolean` values act as non-short-circuit logical operators.

   </details>

## Programming Concepts (12)

1. **Which symbol is used to end a statement in C/C++?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [nipu bhai mcq clouditorg exam]*  
    ক) :  
    খ) ;  
    গ) .  
    ঘ) ,

   answer: খ — ;  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: খ) `;`.** In C and C++, every statement ends with a semicolon `;`. It is called the *statement terminator*.

   The compiler does not use line breaks to know where a statement ends; it looks for the semicolon. So several statements may sit on one line, and one statement may span several lines.

   ```c
   int a = 5; a = a + 1; printf("%d", a);
   ```

   Forgetting a `;` is one of the most common compile errors ("expected ';'").

   **Why the other options are wrong**
   - **ক) `:`** colon - used after `case` labels, `default:`, goto labels and in `?:`.
   - **গ) `.`** dot - used to reach a structure member, e.g. `s.age`.
   - **ঘ) `,`** comma - separates items, e.g. `int a, b;`; also the comma operator.

   **Remember for the exam**
   - No semicolon after `#include` or `#define` lines (they are preprocessor directives).
   - No semicolon after a function's closing `}`, but a `struct` definition must end with `};`.
   - A lone `;` is an *empty statement*. `for (i = 0; i < 5; i++);` with a stray `;` runs an empty loop body.

   </details>

### Programming & OOP Concepts (11)

1. **Which of the following is used to restrict access to certain details of an object in OOP? [ OOP-এ কোনটি object-এর কিছু বিস্তারিত তথ্য অ্যাক্সেস সীমিত করতে ব্যবহৃত হয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 218]]*  
   (a) Polymorphism  
   (b) Inheritance  
   (c) Abstraction  
   (d) Encapsulation

   answer: d — Encapsulation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Encapsulation.** Encapsulation wraps an object's data and its methods into one unit (a class) and **restricts direct access** to the data, usually by making fields `private`.

   Outside code cannot touch a private field directly. It must go through public methods (getters and setters), which can check the values. This protection is also called *data hiding*.

   ```java
   class Account {
       private double balance;                  // hidden
       public double getBalance() { return balance; }
       public void deposit(double amt) { if (amt > 0) balance += amt; }
   }
   ```

   **Why the other options are wrong**
   - **(a) Polymorphism:** lets one name (method) behave differently in different situations, e.g. overloading and overriding.
   - **(b) Inheritance:** lets a class reuse the members of a parent class ("is-a" relationship).
   - **(c) Abstraction:** hides *how* something works and shows only *what* it does (abstract classes, interfaces). It is about hiding complexity, not about blocking access to data.

   **Remember for the exam**

   | Pillar | One-line idea | Achieved by |
   |---|---|---|
   | Encapsulation | bundle data + methods, restrict access | `private` fields, getters/setters |
   | Abstraction | show essential features only | abstract class, interface |
   | Inheritance | reuse a parent's members | `extends`, `:` in C++ |
   | Polymorphism | one interface, many forms | overloading, overriding |

   - Access modifiers: `private` < default (package) < `protected` < `public`.

   </details>

2. **Which for loop has range of similar indexes of ‘i’ used in for(i=0; i<n; i++)?[ for(i=0; i<n; i++) লুপের সমান ইনডেক্স রেঞ্জ নিচের কোন লুপটিতে ব্যবহৃত হয়েছে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*  
   (a) for (i=n; i>0; i--)  
   (b) for (i=n-1; i>0; i--)  
   (c) for (i=0; i=0; i--)  
   (d) for (i=n-1; i>=0; i--)

   answer: d — for (i=n-1; i>=0; i--)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) `for (i=n-1; i>=0; i--)`.** The loop `for(i=0; i<n; i++)` visits i = 0, 1, ..., n-1. Option (d) visits n-1, n-2, ..., 0, which is the **same set** of indexes, only in reverse order.

   Trace with n = 4:

   | Loop | Values of i |
   |---|---|
   | `for(i=0; i<n; i++)` | 0 1 2 3 |
   | (a) `for(i=n; i>0; i--)` | 4 3 2 1 |
   | (b) `for(i=n-1; i>0; i--)` | 3 2 1 |
   | (c) `for(i=0; i=0; i--)` | runs zero times |
   | (d) `for(i=n-1; i>=0; i--)` | 3 2 1 0 |

   **Why the other options are wrong**
   - **(a):** includes n (out of range for an array of size n) and misses 0.
   - **(b):** stops before 0, so index 0 is missed.
   - **(c):** the condition `i=0` is an assignment whose value is 0 (false), so the body never runs.

   **Remember for the exam**
   - An array of size n has valid indexes 0 to n-1.
   - A loop `for(i=a; i<b; i++)` runs `b - a` times.
   - When counting down to 0, use a signed `int`: with `unsigned i`, the test `i >= 0` is always true and the loop never ends.
   - `for(;;)` is an infinite loop.

   </details>

3. **A collection of objects that use common structure and a common behavior is known as—[ একই কাঠামো এবং একই আচরণ ব্যবহার করে এমন অবজেক্টের সংগ্রহকে কী বলা হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Object  
   (b) Entity  
   (c) Instance  
   (d) Class

   answer: d — Class  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Class.** A class is the blueprint that defines the common structure (attributes, i.e. data) and the common behaviour (methods) shared by a group of objects.

   Think of a class as a design and objects as things built from that design. The class `Dog` says every dog has a name, colour and height, and can respond to `getName()`. Each actual dog (Tommy, Rex) is an *object*, also called an *instance* of the class, with its own values.

   ![A Dog class listing properties and methods, and a Tommy object created from it with its own property values](images/oop-class-blueprint-object-instance-dog.webp)
   *Figure: A class is the blueprint; an object is an instance made from it. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) Object:** a single concrete thing, not the collection that shares a structure.
   - **(b) Entity:** a database (ER model) term for a real-world thing; it is not the OOP word for the shared template.
   - **(c) Instance:** another word for one object created from a class.

   **Remember for the exam**
   - Class = logical template, takes no memory for data by itself; object = physical, gets memory when created (`new`).
   - Object = state (data) + behaviour (methods) + identity.
   - In an ER diagram, the matching words are *entity set* (like a class) and *entity* (like an object).
   - A class's members are its *attributes* (data members) and *methods* (member functions).

   </details>

4. **In a doubly linked list, the number of pointers affected in insertion operation will be— [ ডাবলি লিঙ্কড লিস্টে ইনসারশন অপারেশনে কতটি পয়েন্টার প্রভাবিত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 347]]*  
   (A) 5  
   (B) 0  
   (C) 1  
   (D) None of these

   answer: D — None of these  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (D) None of these.** Inserting a node in the middle of a doubly linked list changes **4 pointers**, and 4 is not among the options.

   In a *doubly linked list*, every node has two pointers: `prev` (to the node before) and `next` (to the node after). To insert a new node `N` between nodes `A` and `B`:

   ```c
   N->prev = A;      /* pointer 1 */
   N->next = B;      /* pointer 2 */
   A->next = N;      /* pointer 3 */
   B->prev = N;      /* pointer 4 */
   ```

   ![Doubly linked list 1-2-4 where new node 3 is inserted after node 2; the old links between 2 and 4 are removed and four new links connect 2, 3 and 4](images/c-programming-doubly-linked-list-insert-after-node.webp)
   *Figure: Inserting node 3 after node 2 rewires four pointers. Source: GeeksforGeeks.*

   At the very beginning or the end of the list, one neighbour is missing, so fewer links change (plus the `head` pointer at the front). Since the count is 4 in the general case, and depends on position otherwise, the answer is "None of these".

   **Why the other options are wrong**
   - **(A) 5:** no insertion needs five node pointers changed.
   - **(B) 0:** inserting a node always needs at least the new node's links set.
   - **(C) 1:** one pointer is enough only in some singly linked list cases, not here.

   **Remember for the exam**

   | Operation | Singly linked list | Doubly linked list |
   |---|---|---|
   | Insert in middle | 2 pointers | 4 pointers |
   | Delete from middle | 1 pointer | 2 pointers |
   | Extra memory per node | 1 pointer | 2 pointers |
   | Traverse backwards | no | yes |

   </details>

5. **Who is known as the first computer programmer?** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 74]*  
   (a) Alan Turing  
   (b) Ada Lovelace  
   (c) Charles Baddage  
   (d) None of this

   answer: b — Ada Lovelace  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Ada Lovelace.** Ada Lovelace (1815-1852) is widely called the first computer programmer. In 1843 she published notes on Charles Babbage's *Analytical Engine*, and her **Note G** gave a step-by-step method to compute Bernoulli numbers on that machine.

   Note G is often called the first published computer program. The Analytical Engine was never fully built, so the program never actually ran. Lovelace also saw that such a machine could work with symbols like music, not only numbers. (Some historians point out that Babbage wrote unpublished programs earlier, but exams follow the standard answer: Ada Lovelace.)

   **Why the other options are wrong**
   - **(a) Alan Turing:** father of theoretical computer science and AI; proposed the Turing machine (1936) and the Turing test.
   - **(c) Charles Babbage** (printed as "Baddage"): father of the computer; he designed the Difference Engine and the Analytical Engine, the machine Ada programmed.
   - **(d) None of this:** wrong, because Ada Lovelace is listed.

   **Remember for the exam**
   - Programming language **Ada** (US Department of Defense) is named after her.
   - **Ada Lovelace Day** is the second Tuesday of October.
   - She was the daughter of the poet Lord Byron.
   - First compiler: Grace Hopper (A-0, 1952). First high-level language widely used: FORTRAN (John Backus, 1957).

   </details>

6. **Which of the following languages does not need any translation?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 24], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   (a) Machine language  
   (b) 4GL  
   (c) 3GL  
   (d) Assembly language

   answer: a — Machine language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Machine language.** Machine language is written in binary (0s and 1s), and the CPU can run it directly, so no translator is needed.

   A *translator* is a program that changes code from one language into machine code. The CPU only understands binary instructions. Machine language is already in that form, so it runs as it is. Every other language must first be turned into machine language.

   **Why the other options are wrong:**
   - **(b) 4GL** (fourth-generation language, e.g. SQL) is very close to English, so it needs a compiler or interpreter.
   - **(c) 3GL** (third-generation language, e.g. C, Java) needs a compiler or interpreter.
   - **(d) Assembly language** uses short words called *mnemonics* (ADD, MOV), so it needs an *assembler*.

   **Remember for the exam:**

   | Generation | Language | Translator needed |
   |---|---|---|
   | 1GL | Machine language (binary) | None |
   | 2GL | Assembly language (mnemonics) | Assembler |
   | 3GL | High-level (C, Java, Python) | Compiler / Interpreter |
   | 4GL | Very high-level (SQL) | Compiler / Interpreter |
   | 5GL | AI / logic languages (Prolog) | Compiler / Interpreter |

   - Machine language is fastest but *machine dependent* (not portable).
   - Assembly language is also machine dependent.

   </details>

7. **C কি ধরনের programming language?** *[BPSC Assistant Programmer 2019 nipu bhai mcq 32], [BPSC Assistant Programmer 2019 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam]*  
   (a) Low level language  
   (b) Mid-level language  
   (c) High level  
   (d) None

   answer: b — Mid-level language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Mid-level language.** C is called a middle-level language because it has the features of both high-level and low-level languages.

   A *high-level language* is close to human language and easy to read. A *low-level language* (machine or assembly) works close to the hardware. C sits between them. It has high-level features such as functions, loops and structures. It also has low-level features such as pointers, direct memory access and bit-wise operators. Because of this mix, C is used both for application programs and for system programs like operating systems and device drivers.

   **Why the other options are wrong:**
   - **(a) Low level language** is only machine or assembly language. C is more readable and portable than that.
   - **(c) High level** is partly true, but exam keys and textbooks use the special term *middle-level* for C.
   - **(d) None** is wrong because (b) is the accepted answer.

   **Remember for the exam:**
   - C was developed by **Dennis Ritchie** at **Bell Labs** in **1972**.
   - C is a *procedural* and *structured* language.
   - UNIX was rewritten in C.
   - C came from the languages BCPL and B.
   - Low-level features of C: pointers, bit-wise operators, `register` variables.

   </details>

8. **Which one is a keyword in the C language?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   (a) img  
   (b) for  
   (c) Select  
   (d) Href

   answer: b — for  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) for.** `for` is a reserved keyword in C, used to write a loop.

   A *keyword* is a reserved word with a fixed meaning for the compiler. You cannot use a keyword as an *identifier* (the name of a variable, function or structure). For example, `int for = 5;` gives a compile error. ANSI C (C89) has 32 keywords, and later standards added a few more.

   **Why the other options are wrong:**
   - **(a) img** is an HTML tag, not a C keyword. In C it could be a normal variable name.
   - **(c) Select** is an SQL keyword (`SELECT`), not a C keyword.
   - **(d) Href** is an HTML attribute, not a C keyword.

   **Remember for the exam:**

   | Group | C keywords |
   |---|---|
   | Data types | `int`, `char`, `float`, `double`, `void`, `short`, `long`, `signed`, `unsigned` |
   | Control flow | `if`, `else`, `switch`, `case`, `default`, `for`, `while`, `do`, `break`, `continue`, `goto`, `return` |
   | Storage classes | `auto`, `register`, `static`, `extern` |
   | User-defined types | `struct`, `union`, `enum`, `typedef` |
   | Qualifiers | `const`, `volatile` |
   | Other | `sizeof` |

   - All C keywords are written in lowercase.
   - `main`, `printf` and `include` are **not** keywords.

   </details>

9. **Which of the following are keywords of a structured programming language such as C?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   (a) Keywords  
   (b) const  
   (c) volatile  
   (d) Above all

   answer: d — Above all  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Above all.** Both `const` and `volatile` are reserved keywords in C, so the intended answer is "all of the above".

   `const` and `volatile` are called *type qualifiers*. A type qualifier adds an extra property to a variable.
   - `const` makes a variable read-only. After you give it a value, you cannot change it. Example: `const int MAX = 10;`
   - `volatile` tells the compiler that the value can change at any time from outside the program, for example by hardware or another thread. So the compiler must read it from memory every time and must not optimise the read away.

   Both words are reserved. You cannot use them as variable names.

   **Why the other options are not the answer alone:**
   - **(a) Keywords** is just the name of the category, not a real C keyword. It looks like a printing mistake in the question.
   - **(b) const** and **(c) volatile** are each correct, but each is only one part of the answer, so the combined option (d) is the expected choice.

   **Remember for the exam:**
   - C type qualifiers: `const`, `volatile`, and `restrict` (added in C99).
   - `volatile` is **not** a storage class. The storage classes are `auto`, `register`, `static`, `extern`.
   - A variable can be both: `const volatile int status;` (a hardware register your program must not write but which can change by itself).
   - ANSI C has 32 keywords, all in lowercase.

   </details>

10. **Which function is used to turn the value 9.87 into 10?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   (a) floor()  
   (b) ceil()  
   (c) both  
   (d) None

   answer: b — ceil()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ceil().** `ceil()` rounds a number **up** to the nearest whole number, so `ceil(9.87)` gives `10.0`.

   `ceil()` and `floor()` are math functions declared in the header `<math.h>`. Both take a `double` and return a `double`.
   - `ceil(x)` returns the smallest whole number that is **greater than or equal to** x (round up).
   - `floor(x)` returns the largest whole number that is **less than or equal to** x (round down).

   ```c
   #include <stdio.h>
   #include <math.h>

   int main() {
       printf("%.1f\n", ceil(9.87));   /* 10.0 */
       printf("%.1f\n", floor(9.87));  /* 9.0  */
       return 0;
   }
   ```

   **Why the other options are wrong:**
   - **(a) floor()** rounds down, so `floor(9.87)` = 9, not 10.
   - **(c) both** is wrong because `floor()` gives 9.
   - **(d) None** is wrong because `ceil()` works.

   **Remember for the exam:**

   | x | `ceil(x)` | `floor(x)` | `round(x)` |
   |---|---|---|---|
   | 9.87 | 10 | 9 | 10 |
   | 2.3 | 3 | 2 | 2 |
   | -2.3 | -2 | -3 | -2 |
   | -2.7 | -2 | -3 | -3 |

   - For negative numbers, `ceil` moves toward zero and `floor` moves away from zero.
   - `round()` (C99) goes to the nearest whole number; it would also give 10 here, but it is not an option.
   - Link with `-lm` on Linux when using `<math.h>` functions.

   </details>

11. **_______is used in C to write a single character to a file.** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) fputs()  
   (b) fprintf()  
   (c) fputc()  
   (d) fwrite()

   answer: c — fputc()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) fputc().** `fputc()` writes exactly one character to a file.

   Its syntax is `int fputc(int ch, FILE *fp);`. It writes the character `ch` at the current position of the file `fp`, and then moves the file position forward by one. On success it returns the character it wrote; on error it returns `EOF`. It is declared in `<stdio.h>`.

   ```c
   FILE *fp = fopen("out.txt", "w");
   fputc('A', fp);   /* writes the single character A */
   fclose(fp);
   ```

   **Why the other options are wrong:**
   - **(a) fputs()** writes a whole string, not one character.
   - **(b) fprintf()** writes formatted text (like `printf`, but to a file).
   - **(d) fwrite()** writes a block of binary data (many bytes at once).

   **Remember for the exam:**

   | Write function | Read function | Unit |
   |---|---|---|
   | `fputc()` / `putc()` | `fgetc()` / `getc()` | One character |
   | `fputs()` | `fgets()` | One string / line |
   | `fprintf()` | `fscanf()` | Formatted data |
   | `fwrite()` | `fread()` | Binary block |

   - `fopen()` opens a file and `fclose()` closes it.
   - `putchar(c)` is the same as `putc(c, stdout)`.
   - `fgetc()` returns `EOF` at the end of a file.

   </details>

## Pointers & Memory Allocation (12)

1. **Which C function releases dynamically allocated memory?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) malloc()  
   (b) calloc()  
   (c) realloc()  
   (d) free()

   answer: d — free()  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) free().** `free()` gives dynamically allocated memory back to the system so it can be used again.

   *Dynamic memory allocation* means asking for memory while the program is running. This memory comes from the *heap* (a memory area for run-time allocation). C gives four functions for this, all declared in `<stdlib.h>`. Memory taken with `malloc()`, `calloc()` or `realloc()` stays reserved until you call `free()` on it. If you forget, the program has a **memory leak** (memory that is reserved but never used again).

   ```c
   int *ptr = (int *) calloc(5, sizeof(int));  /* 5 ints, all 0 */
   /* ... use ptr ... */
   free(ptr);      /* release the memory */
   ptr = NULL;     /* avoid a dangling pointer */
   ```

   ![Diagram showing calloc allocating 5 blocks of 4 bytes (20 bytes) to ptr, and then free(ptr) releasing that memory](images/c-programming-free-function.webp)
   *Figure: free() releases a block that calloc() allocated. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) malloc()** allocates one block; the contents are garbage (not initialised).
   - **(b) calloc()** allocates memory for several elements and sets every byte to 0.
   - **(c) realloc()** changes the size of a block that was already allocated.

   **Remember for the exam:**

   | Function | Job | Initial value |
   |---|---|---|
   | `malloc(size)` | Allocate one block | Garbage |
   | `calloc(n, size)` | Allocate n elements | Zero |
   | `realloc(ptr, size)` | Resize old block | Old data kept |
   | `free(ptr)` | Release block | — |

   - All four return or take a `void *` and live in `<stdlib.h>`.
   - On failure, `malloc`/`calloc`/`realloc` return `NULL`.
   - A pointer that still points to freed memory is a **dangling pointer**.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 35.** The pointer moves to `a[1]` and adds 5 to it, so `a[1]` becomes 25 and `a[0] + a[1] = 10 + 25 = 35`.

   When you increase a pointer by 1, it moves to the **next element**, not the next byte. This is called *pointer arithmetic*. `*p` means "the value at the address stored in p" (this is called *dereferencing*).

   **Step-by-step trace:**

   | Statement | What happens | Array after it |
   |---|---|---|
   | `int *p = a;` | `p` points to `a[0]` (the array name gives the address of the first element) | {10, 20, 30, 40} |
   | `p++;` | `p` now points to `a[1]` | {10, 20, 30, 40} |
   | `*p = *p + 5;` | `a[1] = 20 + 5 = 25` | {10, 25, 30, 40} |

   So `a[0] + a[1] = 10 + 25 = 35`.

   (The first line of the code is missing a semicolon; that is only a typing mistake in the question.)

   **Why the other options are wrong:**
   - **(b) 30** is the old sum 10 + 20, which ignores the change.
   - **(c) 25** is only the new value of `a[1]`.
   - **(d) 15** would be `a[0] + 5`, as if the pointer never moved.

   **Remember for the exam:**
   - `a` is the same as `&a[0]`.
   - `*(a + i)` is the same as `a[i]`, and also `i[a]`.
   - `p++` on an `int *` moves by `sizeof(int)` bytes (usually 4).
   - `*p++` reads the value, then moves the pointer; `(*p)++` increases the value.

   </details>

3. **Which one below declares a function pointer (f) pointing to a function taking an int and a float and returning a double?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) double \\*f (int, float)  
   (b) double (\\*f) (int, float)  
   (c) (\\*double) f (int, float)  
   (d) double f\\* (int, float)

   answer: b — double (\\*f) (int, float)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) `double (*f) (int, float)`.** The brackets around `*f` make `f` a pointer, and the rest says it points to a function that takes `(int, float)` and returns `double`.

   A *function pointer* is a variable that stores the address of a function. Its general form is:

   ```c
   return_type (*pointer_name)(parameter_types);

   double (*f)(int, float);   /* f = pointer to function(int, float) returning double */
   ```

   Read it from the name outward:
   - `(*f)` → f is a pointer
   - `(int, float)` → to a function that takes an int and a float
   - `double` → and that function returns a double

   The brackets are needed because the function-call brackets `()` have **higher precedence** than `*`. Without them, `double *f(int, float);` means "f is a **function** that returns a pointer to double", which is a normal function declaration, not a pointer.

   **Why the other options are wrong:**
   - **(a) `double *f (int, float)`** declares a function returning `double *`.
   - **(c) `(*double) f (int, float)`** is not valid C syntax.
   - **(d) `double f* (int, float)`** is not valid C syntax.

   **Remember for the exam:**

   | Declaration | Meaning |
   |---|---|
   | `int *f(int);` | Function returning `int *` |
   | `int (*f)(int);` | Pointer to function returning `int` |
   | `int (*f[5])(int);` | Array of 5 function pointers |
   | `int *a[5];` | Array of 5 pointers to int |
   | `int (*a)[5];` | Pointer to an array of 5 ints |

   - Assign and call: `f = &myFunc;` (or `f = myFunc;`) then `f(2, 3.5f)` or `(*f)(2, 3.5f)`.
   - Function pointers are used for callbacks, e.g. the compare function of `qsort()`.

   </details>

4. **How will you declare an array (Arr) of four pointers to float?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) float Arr[4];  
   (b) (float) Arr[4];  
   (c) float \\*Arr[4];  
   (d) Ptr (float) Arr[4];

   answer: c — float \\*Arr[4];  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) `float *Arr[4];`.** Because `[]` binds tighter than `*`, `Arr` is first an array of 4, and each element is a `float *` (pointer to float).

   To read a C declaration, start at the name and apply the operator with higher precedence first. The array brackets `[]` have higher precedence than the pointer star `*`.
   - `Arr[4]` → Arr is an array of 4 elements
   - `*` → each element is a pointer
   - `float` → each pointer points to a float

   ```c
   float x = 1.5, y = 2.5;
   float *Arr[4];      /* 4 pointers to float */
   Arr[0] = &x;
   Arr[1] = &y;
   printf("%.1f", *Arr[1]);   /* 2.5 */
   ```

   **Why the other options are wrong:**
   - **(a) `float Arr[4];`** is an array of 4 floats, not pointers.
   - **(b) `(float) Arr[4];`** looks like a type cast; it is not a valid declaration.
   - **(d) `Ptr (float) Arr[4];`** is not valid C syntax.

   **Remember for the exam:**

   | Declaration | Meaning |
   |---|---|
   | `float Arr[4];` | Array of 4 floats |
   | `float *Arr[4];` | Array of 4 pointers to float |
   | `float (*Arr)[4];` | Pointer to an array of 4 floats |
   | `float **p;` | Pointer to a pointer to float |

   - On a 64-bit system `sizeof(float *Arr[4])` is 4 × 8 = 32 bytes, because every pointer is 8 bytes.
   - An array of `char *` is often used to store many strings: `char *names[3] = {"A", "B", "C"};`

   </details>

5. **Address stored in the pointer variable is of type-----** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 73]*  
   (a) Integer  
   (b) Float  
   (c) Character  
   (d) Double

   answer: a — Integer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Integer.** A memory address is a whole number, so the value held in any pointer is an integer address, whatever type it points to.

   A *pointer* is a variable that stores the **memory address** of another variable. Memory is a long row of numbered bytes, and an address is simply the number of one byte (for example `0x7ffd1234`). An address is always a whole, non-negative number, never a fraction or a character. That is why textbooks and exam keys say the value stored in a pointer is an **integer** (more exactly, an unsigned integer).

   ```c
   int x = 10;
   int *p = &x;          /* p stores the address of x */
   printf("%p", (void *) p);   /* prints that address, e.g. 0x7ffd5e8c */
   ```

   The type in the declaration (`int *`, `float *`, `char *`) tells what kind of data is **at** that address. It does not change the kind of value stored **in** the pointer, which is always an address.

   **Why the other options are wrong:**
   - **Float** and **Double**: an address has no fractional part.
   - **Character**: an address is not a single character.

   **Remember for the exam:**
   - `&` (address-of) gives the address; `*` (dereference) gives the value at the address.
   - All pointer types have the same size on one machine: 4 bytes on 32-bit, 8 bytes on 64-bit systems.
   - Print an address with `%p`.
   - The C standard treats pointers as their own type; to keep an address in a real integer variable, use `uintptr_t` from `<stdint.h>`.
   - A pointer that points nowhere should be set to `NULL`.

   </details>

6. **Address stored in the pointer variable is of type ______** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Integer  
   b) Float  
   c) Character  
   d) Double

   answer: a — Integer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Integer.** A memory address is a whole number, so the value held in any pointer is an integer address, whatever type it points to.

   A *pointer* is a variable that stores the **memory address** of another variable. Memory is a long row of numbered bytes, and an address is simply the number of one byte (for example `0x7ffd1234`). An address is always a whole, non-negative number, never a fraction or a character. That is why textbooks and exam keys say the value stored in a pointer is an **integer** (more exactly, an unsigned integer).

   ```c
   int x = 10;
   int *p = &x;          /* p stores the address of x */
   printf("%p", (void *) p);   /* prints that address, e.g. 0x7ffd5e8c */
   ```

   The type in the declaration (`int *`, `float *`, `char *`) tells what kind of data is **at** that address. It does not change the kind of value stored **in** the pointer, which is always an address.

   **Why the other options are wrong:**
   - **Float** and **Double**: an address has no fractional part.
   - **Character**: an address is not a single character.

   **Remember for the exam:**
   - `&` (address-of) gives the address; `*` (dereference) gives the value at the address.
   - All pointer types have the same size on one machine: 4 bytes on 32-bit, 8 bytes on 64-bit systems.
   - Print an address with `%p`.
   - The C standard treats pointers as their own type; to keep an address in a real integer variable, use `uintptr_t` from `<stdint.h>`.
   - A pointer that points nowhere should be set to `NULL`.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 0, f.** Casting the structure pointer to `char *` lets you step through the three `char` members one byte at a time; `+1` reaches `y` (`'0'`) and `+2` reaches `z` (`'f'`).

   **Step-by-step trace:**
   - The structure has three `char` members `x`, `y`, `z`. A `char` is 1 byte and needs no padding, so they sit in 3 bytes next to each other.
   - `node1 = {'1', '0', 'c' + 3}` gives `x = '1'`, `y = '0'`, and `z = 'c' + 3`. Characters are stored as numbers (ASCII codes): `'c'` is 99, so 99 + 3 = 102, which is `'f'` (c → d → e → f).
   - `(char *)node2` is a *type cast*: it treats the structure's address as the address of a single char, i.e. of `x`.
   - `(char *)node2 + 1` moves 1 byte forward → address of `y`. Dereferencing with `*` gives `'0'`.
   - `(char *)node2 + 2` moves 2 bytes forward → address of `z` → `'f'`.
   - `%c` prints only the character, without quotes, so the output is `0, f`.

   ```c
   printf("%c, %c", *((char*)node2 + 1), *((char*)node2 + 2));
   /* Output: 0, f */
   ```

   **Why the other options are wrong:**
   - **(b) 0, c+3**: `'c' + 3` is calculated as a number before it is stored; it is not text.
   - **(c) '0', 'c+3'** and **(d) '0', 'f'**: `%c` never prints the quote marks.

   **Remember for the exam:**
   - Pointer arithmetic moves by the size of the pointed type: `char *` by 1 byte, `int *` by 4 bytes (usually).
   - Character arithmetic: `'A' + 1` = `'B'`, `'a'` = 97, `'A'` = 65, `'0'` = 48.
   - Structure members are stored in the order they are declared; mixed types may add *padding* bytes for alignment.
   - `node2->y` is the normal way to reach a member through a structure pointer.

   </details>

8. **Address variable রাখা যায় কোনটিতে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Break  
   B) Int  
   C) Pointer  
   D) Float

   answer: C — Pointer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Pointer.** A pointer is a variable made to hold the memory address of another variable.

   Every variable lives at some *address* in memory. You get that address with the `&` operator. To store it, you need a pointer, declared with `*`:

   ```c
   int n = 5;
   int *p = &n;     /* p holds the address of n */
   printf("%d", *p);   /* 5, the value at that address */
   ```

   **Why the other options are wrong:**
   - **A) Break** is a keyword that exits a loop or `switch`; it is not a data type.
   - **B) Int** stores whole numbers, not addresses.
   - **D) Float** stores decimal numbers.

   **Remember for the exam:**
   - `&` = address-of operator; `*` = dereference (value-at) operator.
   - `int **pp` is a pointer to a pointer (double pointer).
   - `void *` is a *generic pointer*; it can hold the address of any type.
   - `NULL` pointer = a pointer that points to nothing.
   - Pointer size depends on the machine (4 bytes on 32-bit, 8 on 64-bit), not on the type it points to.

   </details>

9. **C-programming এ address রাখার জন্য কোনটি সাধারণত ব্যবহৃত হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 58], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 73]*  
   A) break  
   B) pointer  
   C) char  
   D) float

   answer: B — pointer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) pointer.** In C, an address is stored in a pointer variable, declared with `*`, such as `int *p;`.

   A *pointer* is a variable whose value is the memory address of another variable. You take an address with `&` and read the value at that address with `*`:

   ```c
   char c = 'Z';
   char *p = &c;    /* p stores the address of c */
   printf("%c", *p);   /* Z */
   ```

   **Why the other options are wrong:**
   - **A) break** is a keyword used to leave a loop or `switch`.
   - **C) char** stores one character.
   - **D) float** stores a decimal number.

   **Remember for the exam:**
   - Declaration: `type *name;` e.g. `int *ip; float *fp; char *cp;`
   - `p++` moves the pointer to the next element of its type.
   - Uses of pointers: dynamic memory (`malloc`), call by reference, arrays and strings, linked lists.
   - A *dangling pointer* points to memory that has already been freed.
   - A *wild pointer* is a pointer that was never initialised.

   </details>

10. **What is the following declaration for? int (*a)[10];** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Pointer to an array of 10 integers  
   (b) Array of 10 function Pointers returning integer  
   (c) A pointer of to function returning an array to 10 integers  
   (d) Array of 10 integers pointers

   answer: a — Pointer to an array of 10 integers  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Pointer to an array of 10 integers.** The brackets put `*` with `a` first, so `a` is a pointer, and what it points to is a whole array of 10 `int`s.

   Normally the array brackets `[]` have higher precedence than `*`. The extra brackets in `(*a)` change this order:
   - `(*a)` → a is a pointer
   - `[10]` → to an array of 10 elements
   - `int` → each element is an int

   ```c
   int arr[10];
   int (*a)[10] = &arr;   /* a points to the whole array */
   (*a)[2] = 7;           /* same as arr[2] = 7 */
   ```

   Because `a` points to the whole array, `a + 1` jumps over all 10 ints (40 bytes when `int` is 4 bytes), not just one int.

   ![Diagram: p points to the first element of an array while ptr points to the whole array; both hold the same address 3000](images/c-programming-pointer-to-array-vs-pointer-to-element.png)
   *Figure: pointer to an element (p) versus pointer to the whole array (ptr, darker arrow). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b)** An array of 10 function pointers returning int is `int (*a[10])(void);`.
   - **(c)** A C function cannot return an array, so this is not a valid type.
   - **(d)** An array of 10 int pointers is `int *a[10];` (no brackets around `*a`).

   **Remember for the exam:**

   | Declaration | Meaning |
   |---|---|
   | `int *a[10];` | Array of 10 pointers to int |
   | `int (*a)[10];` | Pointer to an array of 10 ints |
   | `int (*a)(int);` | Pointer to a function returning int |
   | `int *a(int);` | Function returning `int *` |

   - Pointer to an array is used to pass a 2D array to a function: `void f(int (*m)[10])`.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5.** `strlen()` counts the characters before the ending null character `'\0'`, and "Hello" has 5 of them.

   A C string is an array of characters that ends with a special character `'\0'` (the *null terminator*). The literal `"Hello"` is stored as 6 bytes: `H e l l o \0`. `strlen()` (declared in `<string.h>`) starts at the given address and counts until it finds `'\0'`, but does not count the `'\0'` itself.

   ```c
   char *str = "Hello";
   printf("%zu", strlen(str));   /* 5 */
   ```

   (The question uses `%d`; `strlen` returns `size_t`, so `%zu` is the correct format, but the printed value is still 5 on normal systems.)

   **Why the other options are wrong:**
   - **(a) 4** misses one letter.
   - **(c) 2** has no basis in the string.
   - **(d) undefined** is wrong because `str` points to a valid, null-terminated string.

   **Remember for the exam:**

   | Expression | Value | Why |
   |---|---|---|
   | `strlen("Hello")` | 5 | Characters before `'\0'` |
   | `sizeof("Hello")` | 6 | Includes `'\0'` |
   | `char s[] = "Hello"; sizeof(s)` | 6 | Array size |
   | `char *p = "Hello"; sizeof(p)` | 8 (64-bit) | Size of the pointer itself |

   - A string literal like `"Hello"` is read-only; changing it through `str` is undefined behaviour.
   - Other `<string.h>` functions: `strcpy`, `strcat`, `strcmp`, `strrev` (non-standard).

   </details>

12. **Which header file should be included to use functions like malloc() and calloc()?** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*  
   a. memory.h  
   b. stdlib.h  
   c. string.h  
   d. dos.h

   answer: b — stdlib.h  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. stdlib.h.** `malloc()`, `calloc()`, `realloc()` and `free()` are all declared in the standard header `<stdlib.h>`.

   A *header file* holds the declarations of library functions. You include it with `#include` so the compiler knows each function's name, parameters and return type. The C standard places the dynamic memory functions in `<stdlib.h>` ("standard library").

   ```c
   #include <stdlib.h>

   int *p = (int *) malloc(5 * sizeof(int));
   free(p);
   ```

   **Why the other options are wrong:**
   - **a. memory.h** is an old, non-standard header for byte functions like `memcpy`; today these are in `<string.h>`.
   - **c. string.h** has string and memory-copy functions (`strlen`, `strcpy`, `memset`), not `malloc`.
   - **d. dos.h** is an old Turbo C header for DOS-specific functions.

   **Remember for the exam:**

   | Header | Common functions |
   |---|---|
   | `<stdio.h>` | `printf`, `scanf`, `fopen`, `fputc` |
   | `<stdlib.h>` | `malloc`, `calloc`, `free`, `exit`, `atoi`, `rand` |
   | `<string.h>` | `strlen`, `strcpy`, `strcmp`, `memset` |
   | `<math.h>` | `sqrt`, `pow`, `ceil`, `floor` |
   | `<ctype.h>` | `isdigit`, `toupper`, `isalpha` |
   | `<conio.h>` | `getch`, `clrscr` (Turbo C only) |

   - Old Turbo C also had `<alloc.h>` / `<malloc.h>`, but `<stdlib.h>` is the standard answer.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 7.** Each call with n > 0 prints once and makes two calls with n − 1, so the number of prints is $P(n) = 2P(n-1) + 1$ with $P(0) = 0$, giving $P(3) = 7$.

   The code is written in pseudocode (`print n`), and a closing brace is missing, but the idea is clear. `f(n)` does three things when `n > 0`: call `f(n-1)`, print `n`, call `f(n-1)` again. When `n` is 0 it prints nothing. This is *tree recursion* (one call makes two recursive calls).

   **Step-by-step count:**
   - `f(0)` prints nothing → $P(0) = 0$
   - `f(1)` = `f(0)`, print 1, `f(0)` → $P(1) = 0 + 1 + 0 = 1$
   - `f(2)` = `f(1)`, print 2, `f(1)` → $P(2) = 1 + 1 + 1 = 3$
   - `f(3)` = `f(2)`, print 3, `f(2)` → $P(3) = 3 + 1 + 3 = 7$

   Running it in C prints: `1 2 1 3 1 2 1` → 7 values.

   In general $P(n) = 2^n - 1$, so $P(3) = 8 - 1 = 7$.

   **Why the other options are wrong:**
   - **(a) 3** counts only one print per level (3, 2, 1).
   - **(b) 6** forgets the middle print of `f(3)`.
   - **(d) 8** is $2^3$; it forgets the −1.

   **Remember for the exam:**
   - Number of **calls** (including the `f(0)` calls) is $2^{n+1} - 1$, so `f(3)` makes 15 calls in total.
   - The printed order `1 2 1 3 1 2 1` is the same pattern as the moves in Tower of Hanoi; Hanoi with n disks needs $2^n - 1$ moves.
   - Time complexity of this function is $O(2^n)$.

   </details>

2. **When a function is called more than one time that is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** This is known as function reusability or recursion or Idempotence

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Recursion.** When a function calls itself again and again (directly or through another function), the technique is called *recursion*, and the function is a *recursive function*.

   Every recursive function has two parts:
   - **Base case**: the condition that stops the calls (e.g. `if (n == 0) return 1;`).
   - **Recursive case**: the part where the function calls itself with a smaller problem (e.g. `return n * fact(n - 1);`).

   ```c
   int fact(int n) {
       if (n == 0) return 1;        /* base case */
       return n * fact(n - 1);      /* recursive call */
   }
   ```

   Each call gets its own *stack frame* (a block of memory on the call stack for its parameters and local variables). If there is no base case, the calls never stop and the program crashes with a **stack overflow**.

   The source's other words do not fit as well: *reusability* means calling the same function from many places, which is a normal function call, and *idempotence* means calling something many times gives the same result as calling it once. The standard exam answer is recursion.

   **Remember for the exam:**
   - *Direct recursion*: `f()` calls `f()`.
   - *Indirect recursion*: `f()` calls `g()`, and `g()` calls `f()`.
   - *Tail recursion*: the recursive call is the last thing the function does.
   - Recursion uses a **stack** data structure.
   - Classic examples: factorial, Fibonacci, Tower of Hanoi, tree traversals.

   </details>

3. **When a function calls itself directly or indirectly, it is called?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Recursion.** A function that calls itself, either directly or through another function, is a recursive function, and the technique is called recursion.

   There are two forms:
   - **Direct recursion**: the function calls itself inside its own body.
   - **Indirect recursion**: function A calls function B, and B calls A again.

   ```c
   void A(int n);
   void B(int n) { if (n > 0) A(n - 1); }   /* B calls A */
   void A(int n) { if (n > 0) B(n - 1); }   /* A calls B: indirect recursion */

   int sum(int n) {                          /* direct recursion */
       if (n == 0) return 0;                 /* base case */
       return n + sum(n - 1);
   }
   ```

   Every recursive function needs a **base case** (a stop condition). Without it the calls go on until the call stack is full, and the program stops with a *stack overflow*.

   **Remember for the exam:**
   - Recursion uses the **stack** (LIFO) to remember each pending call.
   - *Tail recursion*: the recursive call is the last statement, so compilers can turn it into a loop.
   - *Head recursion*: the recursive call comes first, before any other work.
   - *Tree recursion*: one call makes two or more recursive calls (e.g. Fibonacci).
   - Any recursive program can be rewritten with a loop (iteration); recursion is usually shorter but uses more memory.

   </details>

4. **What is the name of the technique in which a function uses multiple copies of itself?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Recursion.** In recursion a function calls itself, and every active call works like a separate copy of the function with its own parameters and local variables.

   Each time the function is called, the system creates a new *stack frame* (also called an *activation record*). A stack frame is a block of memory on the call stack that holds that call's parameters, local variables and return address. So while `fact(3)` is running, `fact(2)`, `fact(1)` and `fact(0)` can all be waiting at the same time, each with its own `n`:

   ```c
   int fact(int n) {
       if (n == 0) return 1;      /* base case stops the copies */
       return n * fact(n - 1);
   }
   /* fact(3) -> 3 * fact(2) -> 2 * fact(1) -> 1 * fact(0) = 1 */
   /* result: 3 * 2 * 1 * 1 = 6 */
   ```

   When the base case returns, the frames are removed one by one in reverse order (last in, first out).

   **Remember for the exam:**
   - The data structure used by recursion is the **stack**.
   - Too many copies (deep or endless recursion) cause **stack overflow**.
   - Recursion vs iteration: recursion is shorter and natural for trees and divide-and-conquer; iteration (loops) uses less memory and is usually faster.
   - `static` local variables are **shared** by all copies; normal (`auto`) locals are separate in each copy.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 13.** Each call lowers `x` by 1 and adds `x` to `y`, so the result is $3 + 4 + 3 + 2 + 1 = 13$.

   The function stops (base case) when `x == 0` and returns `y`. Otherwise it calls itself with `x - 1` and `x + y`. Note that `x + y` uses the **current** value of `x` before it is reduced.

   **Step-by-step trace:**

   | Call | x | y | Next call |
   |---|---|---|---|
   | `fun(4, 3)` | 4 | 3 | `fun(3, 4 + 3)` = `fun(3, 7)` |
   | `fun(3, 7)` | 3 | 7 | `fun(2, 3 + 7)` = `fun(2, 10)` |
   | `fun(2, 10)` | 2 | 10 | `fun(1, 2 + 10)` = `fun(1, 12)` |
   | `fun(1, 12)` | 1 | 12 | `fun(0, 1 + 12)` = `fun(0, 13)` |
   | `fun(0, 13)` | 0 | 13 | base case → return **13** |

   The value 13 is passed straight back up through every call.

   **Why the other options are wrong:**
   - **A) 9**, **B) 10**, **C) 12** are values you get if you stop one step early (12) or add the numbers wrongly; 10 is only the value of `y` in the third call.

   **Remember for the exam:**
   - In general `fun(x, y)` = $y + x(x+1)/2$ (it adds 1 + 2 + … + x to y). Check: $3 + 4 \times 5 / 2 = 3 + 10 = 13$.
   - This is *tail recursion*: the recursive call is the last thing done, and its result is returned unchanged.
   - Number of calls for `fun(x, y)` = x + 1 (here 5).

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) The answer can vary depending on the initial value of N.** The function stops only when N reaches 0, and since every call adds 1 to N, whether it ever reaches 0 depends on where N starts.

   The base case is `N == 0`. Each recursive call uses `N + 1`, so N always moves **up**.
   - **N = 0**: the first call returns at once → **1 call**.
   - **N negative**, e.g. N = −3: calls with −3, −2, −1, 0 → **4 calls** (in general |N| + 1), then it stops.
   - **N positive**, e.g. N = 5: calls with 5, 6, 7, … N moves away from 0 and never meets the base case. The recursion keeps going until the call stack is full and the program crashes with a *stack overflow*.

   Since the count is 1 for one value, |N| + 1 for negative values and endless for positive values, no single fixed answer fits all cases.

   **Why the other options are wrong:**
   - **a) N** is never right: for N = 0 there is 1 call, not 0; for negative N it is |N| + 1.
   - **b) 2\*N** has no basis in the code.
   - **c) Infinite** is true only for positive N, not for N ≤ 0.

   **Remember for the exam:**
   - A recursive call must move **toward** the base case; otherwise it is *infinite recursion*.
   - Infinite recursion ends in **stack overflow** (in practice, not a truly endless run), because each call uses a stack frame.
   - Infinite loop vs infinite recursion: a loop can run forever; recursion crashes when the stack runs out.

   </details>

7. **An algorithm that calls itself directly or indirectly is known as?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   A) Sub Algorithm  
   B) Recursion  
   C) Polish Notation  
   D) Traversal algorithm

   answer: B — Recursion  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Recursion.** An algorithm that calls itself, directly or through another procedure, on a smaller version of the same problem is called recursion.

   A recursive algorithm breaks a big problem into a smaller problem of the same kind, solves that by calling itself, and stops at a simple *base case*. For example, to find $n!$ it uses $n! = n \times (n-1)!$ and stops at $0! = 1$.

   **Why the other options are wrong:**
   - **A) Sub Algorithm** is a separate, smaller algorithm (like a subroutine) called from a main algorithm. It does not have to call itself.
   - **C) Polish Notation** is a way of writing expressions with the operator first (prefix), e.g. `+ A B`. It is not about self-calls.
   - **D) Traversal algorithm** visits every node of a structure such as a tree or graph. Traversals are often written with recursion, but the term itself means visiting nodes.

   **Remember for the exam:**
   - Two rules of recursion: a **base case** that stops it, and each call must move **closer** to the base case.
   - *Direct* recursion: A calls A. *Indirect* recursion: A calls B, B calls A.
   - Recursion uses a **stack**; missing base case → stack overflow.
   - Classic recursive algorithms: factorial, Fibonacci, Tower of Hanoi, binary search, merge sort, quick sort, tree traversal (inorder, preorder, postorder).
   - Polish notation = prefix; reverse Polish notation = postfix (evaluated with a stack).

   </details>

## Storage Classes & Scope (7)

1. **Which of the following is not a storage class specifier in C?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) auto  
   (B) register  
   (C) static  
   (D) extern  
   (E) volatile

   answer: E — volatile  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (E) volatile.** `volatile` is a *type qualifier*, not a storage class; C's storage class specifiers are `auto`, `register`, `static` and `extern`.

   A *storage class* decides four things about a variable: where it is stored, its default value, its *scope* (where in the code it can be used) and its *lifetime* (how long it lives). `volatile` decides none of these. It only tells the compiler that the variable's value can change at any moment from outside the program (for example, by hardware or another thread), so the compiler must read it from memory every time.

   ![Table of C storage classes auto, extern, static and register with their storage place, initial value, scope and lifetime](images/c-programming-storage-classes-overview.webp)
   *Figure: The four storage classes in C. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(A) auto** is the default storage class of local variables.
   - **(B) register** asks the compiler to keep the variable in a CPU register for fast access.
   - **(C) static** keeps a variable alive for the whole program, but limits its scope.
   - **(D) extern** declares a global variable that is defined in another file.

   **Remember for the exam:**

   | Storage class | Stored in | Default value | Scope | Lifetime |
   |---|---|---|---|---|
   | `auto` | Stack (RAM) | Garbage | Local block | End of block |
   | `register` | CPU register | Garbage | Local block | End of block |
   | `static` | Data segment | 0 | Local block (or file) | Whole program |
   | `extern` | Data segment | 0 | Global (many files) | Whole program |

   - You cannot take the address (`&`) of a `register` variable.
   - Type qualifiers: `const`, `volatile`, `restrict`.
   - Grammar note: the C standard also lists `typedef` (and `_Thread_local` in C11) as storage-class specifiers, but the four above are the ones textbooks teach.

   </details>

2. **In C, static storage class cannot be used with:** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Global variable  
   (B) Function parameter  
   (C) Function name  
   (D) Local variable

   answer: B — Function parameter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) Function parameter.** The C standard says the only storage class you may write in a parameter declaration is `register`. So `static int p` inside a parameter list is an error.

   A *storage class* tells the compiler where a variable lives, how long it lives (its *lifetime*), and who can see it (its *scope*). A function parameter is created fresh each time the function is called and destroyed when the call returns. `static` means "create once and keep it for the whole program", which does not fit a parameter. So the compiler rejects it. We tested this with clang, and it gives the error `invalid storage class specifier in function declarator`.

   ```c
   static int g;              /* OK: global, visible only in this file */
   static void helper(void);  /* OK: function visible only in this file */
   void f(static int p);      /* ERROR: static on a parameter */
   void h(register int p);    /* OK: register is the only allowed one */
   ```

   **Why the other options are wrong:**
   - **(A) Global variable** – allowed. `static` on a global gives it *internal linkage*, so only this source file can see it.
   - **(C) Function name** – allowed. A `static` function can be called only from its own file.
   - **(D) Local variable** – allowed. A `static` local keeps its value between calls.

   **Remember for the exam:**

   | Where `static` is used | Effect |
   |---|---|
   | Local variable | Keeps its value between calls; initialised once; default 0 |
   | Global variable | Hidden from other files (internal linkage) |
   | Function | Callable only inside its own file |
   | Function parameter | Not allowed (only `register` is allowed) |

   - `auto` is also not allowed on a parameter or on a global variable.
   - `static` and `extern` cannot be used together on the same declaration.

   </details>

3. **Which of the following storage classes have global visibility in C/C++?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Auto  
   (B) Extern  
   (C) Static  
   (D) Register

   answer: B — Extern  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) Extern.** An `extern` variable is defined once and can be used in every file of the program, so it has global (program-wide) visibility.

   *Visibility* (also called *scope*) means which parts of the program can use a name. When you write `extern int count;` you are only *declaring* the variable. You are telling the compiler "this variable exists, but it is defined somewhere else, maybe in another file". The real definition (for example `int count = 5;`) is written once. This gives the name *external linkage*: the linker joins every use of `count` in every file to that one variable. An `extern` variable lives until the program ends, and its default value is 0.

   ```c
   /* file1.c */
   int count = 5;        /* definition */

   /* file2.c */
   extern int count;     /* declaration: uses the same count */
   ```

   **Why the other options are wrong:**
   - **(A) Auto** – the default for local variables. It is visible only inside its own block and dies when the block ends.
   - **(C) Static** – a static local is visible only in its block. A static global is visible only in its own file, so it is *not* program-wide.
   - **(D) Register** – a local variable kept (if possible) in a CPU register. It is visible only in its block.

   **Remember for the exam:**

   | Storage class | Scope | Lifetime | Default value | Stored in |
   |---|---|---|---|---|
   | auto | Block (local) | End of block | Garbage | Stack |
   | register | Block (local) | End of block | Garbage | CPU register |
   | static | Block or file | Whole program | 0 | Data segment |
   | extern | All files (global) | Whole program | 0 | Data segment |

   - `extern` declares but does not allocate memory; the definition allocates it.
   - You cannot take the address (`&`) of a `register` variable.

   </details>

4. **Which of the following is not a storage class specifier in C? [ নিচের কোনটি C ল্যাঙ্গুয়েজে স্টোরেজ ক্লাস নয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 348]]*  
   (A) auto  
   (B) register  
   (C) static  
   (D) extern (E) volatile

   answer: E — volatile  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (E) volatile.** C has four storage class specifiers: `auto`, `register`, `static` and `extern`. `volatile` is a *type qualifier*, not a storage class.

   A **storage class** tells the compiler *where* a variable is stored, its *scope* (where it can be used), its *lifetime* (how long it exists) and its *default value*. A **type qualifier** instead adds a special property to the type. `volatile` tells the compiler that the variable's value may change at any time from outside the program (for example, by hardware or an interrupt routine), so the compiler must read it from memory every time and must not optimise those reads away.

   ```c
   volatile int status_flag;   /* type qualifier: always re-read from memory */
   static int counter = 0;     /* storage class: keeps value between calls */
   ```

   ![Table of C storage classes auto, extern, static and register with their storage location, initial value, scope and lifetime](images/c-programming-storage-classes-overview.webp)
   *Figure: Storage classes in C. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(A) auto** – default storage class for local variables; stored on the stack.
   - **(B) register** – asks the compiler to keep the variable in a CPU register for speed; you cannot take its address with `&`.
   - **(C) static** – keeps its value for the whole program run; a static local is initialised only once.
   - **(D) extern** – declares a global variable defined in another file.

   **Remember for the exam**

   - Type qualifiers in C: `const`, `volatile`, `restrict` (C99), `_Atomic` (C11).
   - `typedef` is grouped with storage class specifiers in the C grammar only for syntax convenience; C11 also adds `_Thread_local`.
   - Default value: auto/register → garbage; static/extern → 0.
   - Only one storage class specifier is allowed per declaration (except `_Thread_local` with static/extern).

   </details>

5. **In C, static storage class cannot be used with: [ C-তে static কীওয়ার্ডটি নিচের কোনটির সাথে ব্যবহার করা যায় না? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Global variable  
   (B) Function parameter  
   (C) Function name  
   (D) Local variable

   answer: B — Function parameter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) Function parameter.** In C, the only storage class you may write on a function parameter is `register`. Writing `static` on a parameter is not allowed.

   A *storage class* tells the compiler where a variable lives, how long it lives (its *lifetime*) and who can see it (its *scope*). C has four: `auto`, `register`, `static` and `extern`.

   A function parameter is created fresh every time the function is called and is destroyed when the call ends. A `static` variable does the opposite: it is created once and keeps its value for the whole run of the program. These two ideas clash, so the C standard forbids `static` (and `extern`) in a parameter list. Only `register` is accepted there.

   ```c
   void f(static int x);    /* error: static not allowed on a parameter */
   void g(register int x);  /* OK */
   ```

   Why the other options are wrong:

   - **(A) Global variable** — `static int count;` at file level is legal. It hides the variable from other files.
   - **(C) Function name** — `static void helper(void)` is legal. It makes the function visible only inside its own file.
   - **(D) Local variable** — `static int calls = 0;` inside a function is legal. It keeps its value between calls.

   **Remember for the exam**

   | Storage class | Default value | Scope | Lifetime |
   |---|---|---|---|
   | `auto` | garbage | inside the block | until the block ends |
   | `register` | garbage | inside the block | until the block ends |
   | `static` | 0 | inside the block (or file) | whole program |
   | `extern` | 0 | global, across files | whole program |

   - Default storage class of a local variable: `auto`.
   - You cannot take the address (`&`) of a `register` variable.
   - `static` on a global variable or function = *internal linkage* (visible in one file only).

   </details>

6. **Which of the following storage classes have global visibility in C/C++? [ কোন স্টোরেজ ক্লাসের গ্লোবাল ভিজিবিলিটি (দৃশ্যমানতা) আছে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Auto  
   (B) Extern  
   (C) Static  
   (D) Register

   answer: B — Extern  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) Extern.** An `extern` variable is global: it can be seen in every function and even in other source files of the same program.

   The keyword `extern` means "this variable is defined somewhere else; just use it here". The real variable is defined once, outside all functions, in one file. Any other file can then write `extern int total;` and use that same variable. This is called *external linkage* — the name is shared across the whole program. An `extern` variable lives from the start to the end of the program and starts at 0 by default.

   ![Table of the four C storage classes auto, extern, static and register with their storage place, initial value, scope and lifetime](images/c-programming-storage-classes-overview.webp)
   *Figure: Storage classes in C. Source: GeeksforGeeks.*

   ```c
   /* file1.c */  int total = 10;
   /* file2.c */  extern int total;   /* same variable as in file1.c */
   ```

   Why the other options are wrong:

   - **(A) Auto** — the default for local variables. Visible only inside its block.
   - **(C) Static** — a static local is visible only in its block; a static global is visible only in its own file. It is never visible across files.
   - **(D) Register** — a local variable kept (if possible) in a CPU register. Visible only inside its block.

   **Remember for the exam**

   - Global visibility across files → `extern`.
   - Keeps its value between function calls → `static`.
   - Fastest access, no `&` allowed → `register`.
   - Default for local variables → `auto`.
   - `static` and `extern` variables start at 0; `auto` and `register` start with a garbage value.
   - `extern int x;` only *declares* (no memory). `int x;` at file level *defines* (memory is given).

   </details>

7. **In C, to retain the values of variables between function calls, we should use:** *[49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) auto  
   (b) extern  
   (c) static  
   (d) register

   answer: c — static  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) static.** A `static` local variable is created only once and keeps its last value after the function returns, so the value is still there on the next call.

   A normal local variable (`auto`) is made on the *stack* (a temporary memory area) when the function starts and is thrown away when the function ends. A `static` local variable is different. It is stored in the *data segment*, a memory area that lasts for the whole run of the program. It is initialised only one time, before the program starts. If you do not give it a starting value, C sets it to 0. Its *scope* is still local, so only that function can use it, but its *lifetime* is the whole program.

   ```c
   #include <stdio.h>
   void count(void) {
       static int x = 0;   /* runs only once */
       x++;
       printf("%d ", x);
   }
   int main(void) {
       count(); count(); count();   /* prints: 1 2 3 */
       return 0;
   }
   ```

   Without `static`, `x` would be reset to 0 on every call and the output would be `1 1 1`.

   **Why the other options are wrong:**
   - **(a) auto** – the variable is destroyed when the function ends, so its value is lost.
   - **(b) extern** – it only declares a global variable defined elsewhere; it is not the tool for keeping a local value between calls.
   - **(d) register** – asks the compiler to keep the variable in a CPU register; it still dies when the function ends.

   ![Table of the four C storage classes auto, extern, static and register with their storage place, initial value, scope and lifetime](images/c-programming-storage-classes-overview.webp)
   *Figure: Storage classes in C. Source: GeeksforGeeks.*

   **Remember for the exam:**
   - `static` local: local scope, whole-program lifetime, default 0, initialised once.
   - `auto` and `register`: default value is garbage (random).
   - `static` and `extern` variables live in the data segment; `auto` lives on the stack.
   - The default storage class of a local variable is `auto`.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Terminal.** The drawing is a box with rounded (curved) left and right ends. That rounded shape, an oval or "stadium", is the *terminal* symbol, which marks the start or the end of a flowchart.

   A *flowchart* is a picture of an algorithm. Each step is drawn with a standard shape, and arrows show the order of the steps. Every flowchart begins with a terminal symbol labelled "Start" and finishes with one labelled "Stop" or "End". The terminal is the only shape with fully rounded ends, and that is what the brackets `( )` in the question's text drawing are trying to show.

   ![Oval terminal symbol used to mark start and end in a flowchart](images/c-programming-flowchart-terminal-symbol.png)
   *Figure: Terminal (start/stop) symbol. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Document** – a rectangle with a wavy bottom edge.
   - **(b) Database** – a cylinder (a box with curved top and bottom, like a drum).
   - **(d) Process** – a plain rectangle with sharp square corners.

   **Remember for the exam:**

   | Shape | Meaning |
   |---|---|
   | Oval / rounded box | Terminal (Start / End) |
   | Rectangle | Process (calculation, assignment) |
   | Parallelogram | Input / Output |
   | Diamond | Decision (yes/no) |
   | Small circle | On-page connector |
   | Pentagon (home-plate shape) | Off-page connector |
   | Arrow | Flow line (direction of control) |
   | Wavy-bottom rectangle | Document |
   | Cylinder | Database / stored data |

   </details>

2. **In a flowchart, a diamond generally stands for -----------------------** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Start/End  
   (b) Decision  
   (c) Processing  
   (d) Input / output

   answer: b — Decision  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Decision.** A diamond shows a point where a question is asked and the flow splits into two paths, usually "Yes" and "No" (or "True" and "False").

   In a flowchart, each kind of step has its own shape. The diamond holds a condition, for example `x > 0?`. One arrow leaves the diamond for the "Yes" answer and another for the "No" answer. This is how a flowchart shows `if-else` statements and loops: a loop is just a decision whose one path goes back to an earlier step.

   ![Diamond-shaped decision symbol in a flowchart](images/c-programming-flowchart-decision-symbol.png)
   *Figure: Decision symbol. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Start/End** – drawn as an oval (the terminal symbol).
   - **(c) Processing** – drawn as a rectangle.
   - **(d) Input/Output** – drawn as a parallelogram.

   **Remember for the exam:**

   | Shape | Meaning |
   |---|---|
   | Oval | Start / End (terminal) |
   | Rectangle | Process |
   | Parallelogram | Input / Output |
   | Diamond | Decision |
   | Circle | On-page connector |
   | Pentagon | Off-page connector |
   | Arrow | Flow of control |

   - A decision diamond has one entry and (normally) two exits.
   - Loops (`for`, `while`) in a flowchart are drawn with a decision diamond and an arrow going back.

   </details>
