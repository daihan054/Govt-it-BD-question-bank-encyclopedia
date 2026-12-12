<!-- TOC START -->
**Table of Contents** — 9 subtopics · 296 questions

MCQ **practice questions** for **C Programming** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Output Tracing (54)](#output-tracing-54)
- [Arrays & Functions (50)](#arrays--functions-50)
- [Operators & Expressions (42)](#operators--expressions-42)
- [Data Types & Variables (42)](#data-types--variables-42)
- [Programming Concepts (36)](#programming-concepts-36)
- [Pointers & Memory Allocation (33)](#pointers--memory-allocation-33)
- [Control Statements & Loops (22)](#control-statements--loops-22)
- [Storage Classes & Scope (12)](#storage-classes--scope-12)
- [Recursion (5)](#recursion-5)

<!-- TOC END -->

---

## Output Tracing (54)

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Printing of starting address of the function main.** In C, a function name written without `()` is not a call. It turns into a pointer to the function, that is, the memory address where the function's code starts.

   **Why it is right**

   A *function pointer* is a value that holds the address of a function. When you write `main` alone (no brackets), the compiler gives you the address of `main`. So `printf("%u", main)` prints that address as an unsigned number. The exact number changes from machine to machine and from run to run, but it is the start address of `main`, not random data.

   Strictly speaking, `%u` expects an `unsigned int`, so modern compilers give a warning. The clean way is `printf("%p", (void *)main);`. Exam books still expect answer (c).

   **Why the other options are wrong**

   - (a) The number is not garbage. It is a real, meaningful address.
   - (b) Nothing illegal is done at run time, so there is no execution error.
   - (d) `main` is never called again, because there are no `()`. So no loop happens.

   **Remember for the exam**

   | Expression | Meaning |
   |---|---|
   | `main` | address of function `main` |
   | `main()` | calls `main` (recursion if written inside `main`) |
   | `&main` | also the address of `main` (same value) |
   | `int (*fp)(void) = main;` | function pointer storing that address |
   | `%p` | correct format specifier for printing an address |

   </blockquote>
   </details>

2. **The statement printf("%d", 10? 0? 5: 11: 12); prints** *[nipu bhai mcq 42], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 719]*  
   (a) 10  
   (b) 0  
   (c) 12  
   (d) 11

   answer: d — 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 11.** The conditional operator `?:` groups from right to left, so `10 ? 0 ? 5 : 11 : 12` means `10 ? (0 ? 5 : 11) : 12`, which gives 11.

   **Why it is right**

   The *conditional (ternary) operator* has the form `cond ? x : y`. If `cond` is non-zero (true), the result is `x`; otherwise it is `y`. When two `?:` are written together without brackets, C groups them from the right. So the inner part `0 ? 5 : 11` is the "true" branch of the outer one.

   Step by step:

   - Step 1: Outer condition is `10`. It is non-zero, so it is true. We take the middle part: `0 ? 5 : 11`.
   - Step 2: Inner condition is `0`, which is false. We take the last part: `11`.
   - Step 3: `12` is never used.

   So `printf` prints `11`.

   **Why the other options are wrong**

   - (a) 10 is only the condition. It is never the result.
   - (b) 0 is also only a condition (of the inner `?:`).
   - (c) 12 is chosen only if the outer condition were 0, but 10 is true.

   **Remember for the exam**

   - `?:` is the only *ternary* operator in C (it takes three operands).
   - Associativity: right to left. `a ? b : c ? d : e` means `a ? b : (c ? d : e)`.
   - Only one branch is evaluated; the other is skipped.
   - In C, any non-zero value is true; only 0 is false.
   - Its precedence is very low: just above assignment (`=`) and the comma operator.

   </blockquote>
   </details>

3. **The statement printf("%d", (a++)); prints** *[nipu bhai mcq 42]*  
   (a) The current value of a  
   (b) The value of a + 1  
   (c) An error message  
   (d) Garbage

   answer: a — The current value of a  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The current value of a.** `a++` is *post-increment*: the expression gives the old value of `a`, and only after that is `a` increased by 1.

   **Why it is right**

   C has two forms of the increment operator `++`:

   - *Pre-increment* `++a`: first add 1 to `a`, then use the new value.
   - *Post-increment* `a++`: first use the current value, then add 1.

   The brackets in `(a++)` do not change this. Brackets only control grouping, not the moment of the increment. So if `a` is 5, the statement prints `5`, and after the statement `a` becomes 6.

   ```c
   int a = 5;
   printf("%d", (a++));  /* prints 5 */
   printf("%d", a);      /* prints 6 */
   ```

   **Why the other options are wrong**

   - (b) `a + 1` would be printed by `++a`, not by `a++`.
   - (c) `a++` is a legal expression when `a` is a variable, so there is no error.
   - (d) The value is well defined, not garbage (assuming `a` was given a value).

   **Remember for the exam**

   | Expression | Value used | Value of `a` after |
   |---|---|---|
   | `a++` | old `a` | `a + 1` |
   | `++a` | `a + 1` | `a + 1` |
   | `a--` | old `a` | `a - 1` |
   | `--a` | `a - 1` | `a - 1` |

   - `++` and `--` need a variable (an *lvalue*); `5++` or `++5` is an error.
   - Changing the same variable twice in one statement, like `a = a++ + ++a;`, is undefined behaviour.

   </blockquote>
   </details>

4. **The statement printf("%d", ++5); prints** *[nipu bhai mcq 42]*  
   (a) 5  
   (b) 6  
   (c) An error message  
   (d) Garbage

   answer: c — An error message  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) An error message.** The `++` operator must change its operand, so the operand must be a variable. `5` is a constant, so `++5` is a compile-time error ("lvalue required as increment operand").

   **Why it is right**

   An *lvalue* is an expression that names a memory location you can store into, like a variable `x` or an array element `arr[2]`. An *rvalue* is just a value, like the number `5` or the result of `a + b`. It has no place where a new value can be stored.

   `++x` means `x = x + 1`. To do this, C needs a place to put the new value. With `++5`, there is no such place: you cannot write `5 = 5 + 1`. So the compiler stops with an error, and the program never runs.

   **Why the other options are wrong**

   - (a) 5 would need the expression to be legal, but it is not.
   - (b) 6 is what people guess when they think `++5` is "5 plus one", but C does not allow it.
   - (d) Nothing runs, so no garbage value can be printed.

   **Remember for the exam**

   - `++` and `--` need a *modifiable lvalue*.
   - Errors of the same kind: `5++`, `++(a + b)`, `(a + 1)++`, `arr++` when `arr` is an array name (an array name is not modifiable).
   - A `const int c = 3;` is an lvalue, but not modifiable, so `c++` is also an error.
   - Legal: `x++`, `++arr[i]`, `(*p)++`, `p++` for a pointer variable `p`.

   </blockquote>
   </details>

5. **The statement printf("%d", size of ("")); prints** *[nipu bhai mcq 43]*  
   (a) An error message  
   (b) 0  
   (c) Garbage  
   (d) 1

   answer: d — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1.** A string literal always ends with a hidden null character `'\0'`. The empty string `""` has no visible characters but still has that one `'\0'`, so `sizeof("")` is 1 byte.

   **Why it is right**

   A *string literal* such as `"abc"` is stored by the compiler as a `char` array with one extra slot for the *null terminator* `'\0'`. This terminator marks where the string ends. So:

   - `"abc"` is stored as `'a' 'b' 'c' '\0'`, so its size is 4.
   - `""` is stored as just `'\0'`, so its size is 1.

   The `sizeof` operator gives the size in bytes of its operand, and a `char` is always 1 byte. So `sizeof("")` is 1.

   Note: the book prints `size of` with a space. Written that way it would not compile. The question clearly means the `sizeof` operator.

   **Why the other options are wrong**

   - (a) With the correct keyword `sizeof`, the code is legal.
   - (b) 0 is the *length* of `""` (what `strlen("")` returns), not its *size*.
   - (c) `sizeof` is computed by the compiler, so the result is exact, not garbage.

   **Remember for the exam**

   | Expression | Result | Why |
   |---|---|---|
   | `sizeof("")` | 1 | only `'\0'` |
   | `strlen("")` | 0 | `strlen` does not count `'\0'` |
   | `sizeof("abc")` | 4 | 3 chars + `'\0'` |
   | `strlen("abc")` | 3 | |
   | `sizeof('a')` in C | 4 (usually) | a character constant has type `int` in C |
   | `char s[10] = "hi"; sizeof(s)` | 10 | size of the whole array |

   </blockquote>
   </details>

6. **printf("%c", 50);** *[nipu bhai mcq 44]*  
   (a) Prints 50  
   (b) Prints the ASCII equivalent of 50  
   (c) Prints garbage  
   (d) None of the above

   answer: b — Prints the ASCII equivalent of 50  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Prints the ASCII equivalent of 50.** The `%c` format prints the character whose code is the given number. ASCII code 50 is the digit character `'2'`, so the output is `2`.

   **Why it is right**

   Inside a computer, every character is stored as a number. *ASCII* (American Standard Code for Information Interchange) is the table that links numbers 0 to 127 to characters. The format specifier `%c` tells `printf` to take the integer and print the character with that code, not the number itself.

   In ASCII, the digits `'0'` to `'9'` have codes 48 to 57. So 50 is `'2'`.

   ```c
   printf("%c", 50);  /* prints 2 */
   printf("%d", 50);  /* prints 50 */
   printf("%d", '2'); /* prints 50 */
   ```

   ![ASCII table listing decimal codes 0 to 127 with their hex values and characters, e.g. 50 is '2', 65 is 'A', 97 is 'a', 107 is 'k'](images/c-programming-ascii-table.png)
   *Figure: The ASCII table (codes 0 to 127). Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) The text `50` would be printed with `%d`, not `%c`.
   - (c) The value is well defined, so it is not garbage.
   - (d) Option (b) is correct, so "None of the above" is wrong.

   **Remember for the exam**

   | Range / character | ASCII code |
   |---|---|
   | `'\0'` (null) | 0 |
   | bell `'\a'` | 7 |
   | newline `'\n'` | 10 |
   | space | 32 |
   | `'0'` to `'9'` | 48 to 57 |
   | `'A'` to `'Z'` | 65 to 90 |
   | `'a'` to `'z'` | 97 to 122 |

   - Lowercase = uppercase + 32 (e.g. `'a'` 97 = `'A'` 65 + 32).
   - Digit value from its character: `'7' - '0'` = 7.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Prints 0.** `a == b` compares 4 with 6. They are not equal, so the comparison is false, and in C a false comparison has the value 0.

   **Why it is right**

   C has no separate "true/false" output from comparisons. Every *relational operator* (`<`, `>`, `<=`, `>=`) and *equality operator* (`==`, `!=`) gives an `int`:

   - 1 if the comparison is true,
   - 0 if it is false.

   Here `a` is 4 and `b` is 6. `4 == 6` is false, so the expression's value is the integer 0, and `printf("%d", ...)` prints `0`.

   **Why the other options are wrong**

   - (a) The code is legal; comparing two `int`s with `==` is fine.
   - (c) 1 would be printed only if `a` and `b` were equal.
   - (d) Option (b) is correct.

   **Remember for the exam**

   | Expression (a = 4, b = 6) | Value |
   |---|---|
   | `a == b` | 0 |
   | `a != b` | 1 |
   | `a < b` | 1 |
   | `a > b` | 0 |
   | `!a` | 0 (a is non-zero) |
   | `a && b` | 1 |

   - Do not confuse `==` (compare) with `=` (assign). `if (a = b)` assigns and then tests the new value of `a`.
   - Results of comparisons are always exactly 0 or 1, but *any* non-zero value counts as true in a condition.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Prints 1.** `a != b` asks "is 4 not equal to 6?". The answer is yes, so the expression is true, and in C a true comparison has the value 1.

   **Why it is right**

   The `!=` operator is the *not-equal* operator. Like every comparison in C, it gives an `int` result: 1 when the comparison holds and 0 when it does not. Since 4 is not equal to 6, `a != b` evaluates to 1, and `printf("%d", ...)` prints `1`.

   **Why the other options are wrong**

   - (a) The code is valid C, so there is no error.
   - (b) 0 would be printed only if `a` and `b` were equal (then `a != b` is false).
   - (d) Option (c) is correct.

   **Remember for the exam**

   - Comparison operators: `==`, `!=`, `<`, `>`, `<=`, `>=`. Each returns exactly 1 (true) or 0 (false).
   - Precedence: `<`, `>`, `<=`, `>=` are higher than `==` and `!=`. So `a < b == 1` means `(a < b) == 1`.
   - Logical operators `&&`, `||`, `!` also return exactly 1 or 0.
   - In an `if` or a loop condition, any non-zero value is treated as true.
   - Classic trap: `printf("%d", 5 > 3 > 1);` prints 0, because `(5 > 3)` is 1 and `1 > 1` is 0.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) PSU.** `b` is a `float` holding about 0.69999999, which is a little less than the `double` constant `0.7`, so `b <= 0.7` is true. Then `a < 0.5` is false (0.5 is stored exactly), so the `else` that belongs to the inner `if` runs and prints `PSU`.

   **Why it is right**

   Two ideas decide this output.

   *Float vs double.* `0.7` cannot be stored exactly in binary. A `float` keeps about 7 digits, so `b` becomes 0.699999988... The literal `0.7` in the condition is a `double` (about 16 digits): 0.69999999999999995... When they are compared, `b` is widened to `double`, and 0.699999988 is smaller. So `b <= 0.7` is true. The value 0.5 is a power of two, so it is exact in both types, and `a < 0.5` is false.

   *Dangling else.* An `else` always attaches to the nearest earlier `if` that does not already have an `else`. Indentation does not matter. So the code really means:

   ```c
   if (b <= 0.7) {
       if (a < 0.5) printf("IES");
       else         printf("PSU");
   } else {
       printf("IT");
   }
   ```

   Outer condition true, inner condition false, so `PSU` is printed.

   **Why the other options are wrong**

   - (b) `IES` needs `a < 0.5`, but `a` is exactly 0.5.
   - (c) `IT` needs the outer condition to be false, but `b <= 0.7` is true.
   - (d) Option (a) is the actual output.

   **Remember for the exam**

   - `float x = 0.7; if (x == 0.7)` is false; `if (x == 0.7f)` is true.
   - `float x = 0.5; if (x == 0.5)` is true (0.5, 0.25, 0.75 are exact).
   - A literal like `0.7` is `double`; `0.7f` is `float`.
   - An `else` matches the closest unmatched `if`. Use braces to avoid the *dangling else* problem.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) efg.** `change(&x[4])` passes the address of the fifth character. Inside `change`, the array parameter `a` starts at that character, so `puts(a)` prints from `'e'` to the end: `efg`.

   **Why it is right**

   The book's code has broken braces. The intended program is:

   ```c
   main() {
       char x[10], *ptr = x;
       scanf("%s", x);      /* x = "abcdefg" */
       change(&x[4]);
   }
   change(char a[]) {
       puts(a);
   }
   ```

   When an array is passed to a function, C passes only the *address* of an element. A parameter written as `char a[]` is really a pointer `char *a`. Here we pass `&x[4]`, the address of index 4.

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
   |---|---|---|---|---|---|---|---|---|
   | x | a | b | c | d | e | f | g | `\0` |

   `puts` prints characters from the given address until it meets `'\0'`, then adds a newline. Starting at index 4, it prints `efg`.

   **Why the other options are wrong**

   - (a) `abcd` is the part *before* index 4; `puts` prints forward, not backward.
   - (b) `abc` would need printing to stop at index 3, which nothing does.
   - (d) The string is properly ended by `'\0'` (added by `scanf`), so there is no garbage.

   **Remember for the exam**

   - `&x[i]` is the same as `x + i`.
   - `char a[]` as a parameter is exactly `char *a`; `sizeof(a)` inside the function gives the pointer size, not the array size.
   - `scanf("%s", x)` reads up to the first space and adds `'\0'` itself.
   - `puts(s)` prints `s` plus a newline; `printf("%s", s)` prints no newline.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 0.** C passes arguments *by value*. `max()` gets a copy of `k` in its parameter `m`, so `m = x` changes only the copy. `k` in `main` stays 0.

   **Why it is right**

   *Call by value* means the function receives copies of the argument values in new local variables (the *formal parameters*). Changing a parameter changes only that local copy. The variable in the caller (the *actual parameter*) is never touched.

   Trace:

   - Step 1: In `main`, `i = 20`, `j = 5`, `k = 0`.
   - Step 2: `max(i, j, k)` copies them: `x = 20`, `y = 5`, `m = 0`.
   - Step 3: `x > 5` is true, so `m = 20`. Only the copy `m` changes.
   - Step 4: `max` returns. Its copies are destroyed.
   - Step 5: `printf("%d", k)` prints `0`.

   To really change `k`, pass its address: `void max(int x, int y, int *m) { if (x > 5) *m = x; }` and call `max(i, j, &k);`.

   **Why the other options are wrong**

   - (a) 5 is the value of `j`; nothing copies it into `k`.
   - (b) 20 is the value stored in the local `m`, not in `k`.
   - (d) Option (c) is the real output.

   **Remember for the exam**

   | Method | What is passed | Can the function change the caller's variable? |
   |---|---|---|
   | Call by value | a copy of the value | No |
   | Call by address (pointer) | the address, e.g. `&k` | Yes, through `*m` |

   - C itself supports only call by value; "call by reference" in C is simulated with pointers.
   - Arrays look like they are passed by reference, because their address is what gets copied.
   - `swap(a, b)` with `int` parameters does not swap anything in the caller.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) putchar('a'); second(); printf("%c", 'a');** With this body the program prints `M`, `a`, `d`, `a`, `m` in order, which spells `Madam`, the output the original question asks for.

   **Why it is right**

   The book's line "If M is the required output" has lost a word. The classic version of this question says the required output is **Madam**. `main` already prints the first `M` and the last `m`, so `first()` must print the middle part `ada`.

   Trace with option (c):

   - Step 1: `main` runs `putchar('M')` and prints `M`.
   - Step 2: `first()` runs `putchar('a')` and prints `a`.
   - Step 3: `first()` calls `second()`, which runs `putchar('d')` and prints `d`.
   - Step 4: back in `first()`, `printf("%c", 'a')` prints `a`.
   - Step 5: back in `main`, `putchar('m')` prints `m`.

   Output: `Madam`. (The book prints `%C` with a capital C; it should be `%c`, the character format.)

   **Why the other options are wrong**

   - (a) An empty `first()` gives only `Mm`.
   - (b) `second(); putchar('a');` gives `M` `d` `a` `m`, i.e. `Mdam`.
   - (d) Option (c) works, so "None of the above" is wrong.

   **Remember for the exam**

   - `putchar(c)` prints one character and returns it (as an `int`), or `EOF` on error.
   - `printf("%c", c)` prints the same character as `putchar(c)`.
   - Function calls run in order, and after a function ends, control returns to the line just after the call.
   - `getchar()` reads one character; `puts(s)` prints a string and a newline.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 0 2.** Inside `f`, `p = q` makes the local pointer `p` point to `j` instead of `i`. Then `*p = 2` stores 2 into `j`. `i` is never changed, so the output is `0 2`.

   **Why it is right**

   This is a GATE CS 2010 question. The book has two typos; the real code is:

   ```c
   void f(int *p, int *q) {
       p = q;     /* p now points to j */
       *p = 2;    /* j = 2 */
   }
   int i = 0, j = 1;
   int main() {
       f(&i, &j);
       printf("%d %d\n", i, j);
       return 0;
   }
   ```

   A *pointer* is a variable that stores an address. The pointers `p` and `q` are themselves passed *by value*: `f` gets copies of the addresses `&i` and `&j`.

   - Step 1: On entry, `p` holds `&i` and `q` holds `&j`.
   - Step 2: `p = q;` copies the address of `j` into `p`. Now both point to `j`. Nothing is written to `i` or `j` yet.
   - Step 3: `*p = 2;` writes 2 into the variable `p` points to, which is `j`.
   - Step 4: Back in `main`, `i` is still 0 and `j` is 2.

   **Why the other options are wrong**

   - (a) `2 2` would need `i` to be changed too, but `p` no longer points to `i` when the write happens.
   - (b) `2 1` would happen only without the line `p = q`.
   - (c) `0 1` would mean nothing changed, but `j` was changed through `*p`.

   **Remember for the exam**

   - `p = q` changes *where* `p` points. `*p = *q` copies the *value*.
   - Changing a pointer parameter (`p = ...`) inside a function does not affect the caller's pointer; changing `*p` does affect the caller's variable.
   - To change the caller's pointer itself, pass a pointer to pointer (`int **pp`).

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 15.** The function adds the next result for even numbers and subtracts it for odd numbers. Expanding gives 12 + (7 − (13 − (4 + (11 − (6 + 0))))) = 15.

   **Why it is right**

   This is a GATE CS 2010 question on *recursion* (a function calling itself). `f(a, n)` looks at the first element `*a`:

   - if `n <= 0`, it returns 0 (the *base case* that stops the recursion);
   - if `*a` is even, it returns `*a + f(a + 1, n - 1)`;
   - if `*a` is odd, it returns `*a - f(a + 1, n - 1)`.

   `a + 1` moves the pointer to the next element. We solve from the last call back to the first:

   | Call | `*a` | even/odd | Result |
   |---|---|---|---|
   | f(…, 0) | – | base case | 0 |
   | f(…, 1) | 6 | even | 6 + 0 = 6 |
   | f(…, 2) | 11 | odd | 11 − 6 = 5 |
   | f(…, 3) | 4 | even | 4 + 5 = 9 |
   | f(…, 4) | 13 | odd | 13 − 9 = 4 |
   | f(…, 5) | 7 | odd | 7 − 4 = 3 |
   | f(a, 6) | 12 | even | 12 + 3 = 15 |

   So `printf` prints 15.

   **Why the other options are wrong**

   - (a) −9 is what you get by simply adding even numbers and subtracting odd ones (12 − 7 − 13 + 4 − 11 + 6). That ignores that each odd number subtracts the *whole* rest of the result.
   - (b) 5 is only the value of the inner call `f(…, 2)`.
   - (d) 19 does not come out of a correct trace; it is a distractor.

   **Remember for the exam**

   - Every recursive function needs a base case, or it runs until the stack overflows.
   - Solve such questions from the innermost call outward, writing a small table like the one above.
   - `*a` is the element the pointer points to; `a + 1` points to the next element (moves by `sizeof(int)` bytes).
   - `x % 2 == 0` tests for even numbers.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2011** (for the original GATE CS 2011 question). `p[3]` is `'E'` (69) and `p[1]` is `'A'` (65). Their difference is 4, so `p + 4` points to the part after `"GATE"`, and printing that string gives `2011`.

   **Why it is right**

   The book copied this question wrongly. The real GATE CS 2011 code is:

   ```c
   char c[] = "GATE2011";
   char *p = c;
   printf("%s", p + p[3] - p[1]);
   ```

   - Step 1: `p` points to `c[0]`.
   - Step 2: `p[3]` is `'E'`, ASCII 69. `p[1]` is `'A'`, ASCII 65.
   - Step 3: `p + 69 - 65` is `p + 4`, the address of `c[4]`, which is `'2'`.
   - Step 4: `%s` prints from there until `'\0'`: `2011`.

   As printed in this bank, two things are off. The string is `"GATE2026"`, which would print `2026`; and the format is `%d`, which would print an address as a number (undefined behaviour). Neither matches any option, so the question only makes sense as the original GATE version, whose answer is (c).

   **Why the other options are wrong**

   - (a) Printing the whole string needs `p + 0`, but the offset is 4.
   - (b) `E2011` would need `p + 3`.
   - (d) `011` would need `p + 5`.

   **Remember for the exam**

   - *Pointer arithmetic*: `p + n` moves `n` elements forward. For `char`, that is `n` bytes.
   - Characters are small integers in C, so `'E' - 'A'` is 4.
   - `p[i]` is the same as `*(p + i)`.
   - `%s` prints from the given address up to the first `'\0'`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) The function will exhaust the runtime stack or run into an infinite loop when j = 50.** When `j` is 50, the test `i == j` is true, and `f(i)` calls `f(50)` again. Every new call sees the same values, so the calls never stop.

   **Why it is right**

   This is GATE CS 2014 (Set 2). The book's copy is broken; the real function is:

   ```c
   int f(int j) {
       static int i = 50;
       int k;
       if (i == j) {
           printf("something");
           k = f(i);
           return 0;
       }
       else return 0;
   }
   ```

   A *static local variable* is created once and keeps its value between calls. Here `i` is always 50, because nothing changes it.

   - If `j != 50`: the `else` part runs and the function returns 0 at once.
   - If `j == 50`: it prints "something" and calls `f(50)`. That call again finds `i == j`, prints, and calls `f(50)`, and so on.

   Each call pushes a new *stack frame* (memory for its local variables and return address) onto the *runtime stack*. Since no call ever returns, the stack eventually fills up and the program crashes with a *stack overflow*.

   **Why the other options are wrong**

   - (a) For `j = 50` the function never returns at all, so it does not return 0 for all `j`.
   - (b) "something" is printed only when `j` is 50, not for every value.
   - (c) When `j` (the parameter) is 50, the function never returns. (The book wrote `i` here by mistake.)

   **Remember for the exam**

   - `static` local: initialised once, keeps its value across calls, lives for the whole program.
   - `auto` local (the default): created fresh on every call.
   - Recursion with no changing argument and no reachable base case leads to stack overflow.
   - Each recursive call uses a new stack frame; deep recursion costs memory.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1204.** `p = s1 + 2` points to `s1[2]`, which holds `'3'`. `*p = '0'` replaces it with `'0'`, so the string becomes `"1204"`, and `printf("%s", s1)` prints `1204`.

   **Why it is right**

   This is a GATE CS 2015 (Set 3) question. The book has typos; the real code is:

   ```c
   char s1[7] = "1234", *p;
   p = s1 + 2;
   *p = '0';
   printf("%s", s1);
   ```

   The array `s1` has 7 slots. The string fills the first 5 (four digits plus `'\0'`), and the rest are also set to `'\0'`.

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|---|
   | before | '1' | '2' | '3' | '4' | '\0' | '\0' | '\0' |
   | after | '1' | '2' | **'0'** | '4' | '\0' | '\0' | '\0' |

   Note that `'0'` is the *character* zero (ASCII 48), not the null character `'\0'` (ASCII 0). So it does not end the string. `%s` prints until the first `'\0'`, at index 4: `1204`.

   **Why the other options are wrong**

   - (a) `12` would be printed if `*p = '\0'` (the null character) had been written, cutting the string short.
   - (b) `120400` wrongly prints the zero-filled tail; those slots hold `'\0'`, not `'0'`.
   - (d) `1034` changes index 1, but `s1 + 2` is index 2.

   **Remember for the exam**

   - `'0'` = ASCII 48 (a digit); `'\0'` = ASCII 0 (end of string).
   - When an array is bigger than its initialiser, the extra elements become 0.
   - `s1 + 2` is the same as `&s1[2]`.
   - Changing a `char` array is legal; changing a string literal through `char *p = "1234";` is undefined behaviour.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Minimum of a, b.** `find(x, y)` returns `x - y` when `x >= y` and 0 otherwise. Working out `find(a, find(a, b))` in both cases (a ≥ b and a < b) always gives the smaller of `a` and `b`.

   **Why it is right**

   The book's definition lost a character. The real function (a GATE question) is:

   ```c
   int find(int x, int y) {
       return ((x < y) ? 0 : (x - y));
   }
   ```

   So `find(x, y)` is "subtract, but never go below 0". Let `d = find(a, b)`.

   **Case 1: a ≥ b.** Then `d = a - b`. Now `find(a, a - b)`: since `b ≥ 0`, `a ≥ a - b`, so the result is `a - (a - b) = b`. Here `b` is the minimum.

   **Case 2: a < b.** Then `d = 0`. Now `find(a, 0)`: since `a ≥ 0`, the result is `a - 0 = a`. Here `a` is the minimum.

   Quick check: `a = 7, b = 3`: `find(7, 3) = 4`, `find(7, 4) = 3` = min. `a = 2, b = 9`: `find(2, 9) = 0`, `find(2, 0) = 2` = min.

   **Why the other options are wrong**

   - (a) The result is the smaller value, never the larger one (7, 3 gives 3, not 7).
   - (b) The positive difference of 7 and 3 is 4, but the call gives 3. That needs `find(a, b) + find(b, a)`.
   - (c) The sum (10) is never produced; the function only subtracts.

   **Remember for the exam**

   | Expression (a, b ≥ 0) | Result |
   |---|---|
   | `find(a, b)` | `a - b` if `a ≥ b`, else 0 |
   | `find(a, find(a, b))` | min(a, b) |
   | `find(a, b) + find(b, a)` | \|a − b\| (positive difference) |
   | `a - find(a, b)` | min(a, b) |
   | `b + find(a, b)` | max(a, b) |

   </blockquote>
   </details>

19. **Let a, b be two non-negative integers. Which of the following calls, finds the positive difference of a and b?** *[nipu bhai mcq 81]*  
   (a) find (a, b) + find (b, a)  
   (b) find (a, find (a, b))  
   (c) a + find (a, b)  
   (d) b + find (a, b)

   answer: a — find (a, b) + find (b, a)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) find(a, b) + find(b, a).** One of the two calls is always 0 and the other is the larger number minus the smaller one, so their sum is |a − b|, the positive difference.

   **Why it is right**

   Here `find(x, y)` is the function from the previous question:

   ```c
   int find(int x, int y) { return (x < y) ? 0 : (x - y); }
   ```

   It returns `x - y` when `x >= y`, and 0 when `x < y`.

   - If `a ≥ b`: `find(a, b) = a - b` and `find(b, a) = 0` (or also 0 when equal). Sum = `a - b`.
   - If `a < b`: `find(a, b) = 0` and `find(b, a) = b - a`. Sum = `b - a`.

   In both cases the sum is the larger minus the smaller, which is the *positive difference* |a − b|.

   Example: `a = 3, b = 8`: `find(3, 8) = 0`, `find(8, 3) = 5`, sum = 5 = |3 − 8|.

   **Why the other options are wrong**

   - (b) `find(a, find(a, b))` gives min(a, b), not the difference (3, 8 gives 3).
   - (c) `a + find(a, b)`: for 3, 8 gives 3 + 0 = 3, not 5.
   - (d) `b + find(a, b)` gives max(a, b) (for 3, 8: 8 + 0 = 8; for 8, 3: 3 + 5 = 8).

   **Remember for the exam**

   | Expression | Gives |
   |---|---|
   | `find(a, b) + find(b, a)` | \|a − b\| |
   | `find(a, find(a, b))` | min(a, b) |
   | `a - find(a, b)` | min(a, b) |
   | `b + find(a, b)` | max(a, b) |

   - Tip: test such options with two quick examples, one with `a > b` and one with `a < b`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Rings the bell.** `putchar` converts its `int` argument to `unsigned char` before printing. 263 does not fit in one byte, so it wraps around to 263 − 256 = 7, and ASCII 7 is the *bell* (BEL) character, which makes the terminal beep.

   **Why it is right**

   `putchar(int c)` writes one character. The C standard says the value is first converted to `unsigned char`. An `unsigned char` has 8 bits and can hold only 0 to 255. Converting a larger value keeps only the lowest 8 bits, which is the same as taking the value modulo 256:

   - 263 = 256 + 7
   - 263 mod 256 = 7

   ASCII code 7 is a *control character* called BEL (written `'\a'` in C). It is not shown as a symbol; instead, the terminal sounds a beep (or flashes). So the program "rings the bell".

   **Why the other options are wrong**

   - (a) `putchar` prints one character, never the digits of a number. Printing `263` needs `printf("%d", i)`.
   - (b) There is no ASCII character 263; ASCII stops at 127, and the value is cut to one byte first.
   - (d) The conversion is well defined (modulo 256), so the output is not garbage.

   **Remember for the exam**

   | Code | Character | C escape |
   |---|---|---|
   | 0 | null | `'\0'` |
   | 7 | bell (BEL) | `'\a'` |
   | 8 | backspace | `'\b'` |
   | 9 | horizontal tab | `'\t'` |
   | 10 | newline (line feed) | `'\n'` |
   | 13 | carriage return | `'\r'` |

   - `putchar(c)` is equivalent to `putc(c, stdout)` and returns the character written (as `unsigned char` converted to `int`) or `EOF`.
   - Similar trick: `putchar(321)` prints `'A'` because 321 − 256 = 65.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** `9/5` uses two integers, so it is *integer division* and gives the `int` 1, not 1.8. Passing an `int` where `%f` expects a `double` is *undefined behaviour*, so the output is unpredictable (often `0.000000`), and none of 1.8, 1.0 or 2.0 is guaranteed.

   **Why it is right**

   Two rules decide this.

   *Integer division.* When both operands of `/` are integers, C throws away the fractional part. So `9/5` is 1 (not 1.8, and not rounded to 2).

   *Format must match the type.* `%f` tells `printf` to read a `double` from its argument list. But the argument is an `int`. `printf` cannot convert it, because it does not know the argument types. It simply reads the wrong bits (on many systems even from a different register). The C standard calls this *undefined behaviour*: anything may be printed. GCC prints a warning: "format '%f' expects argument of type 'double', but argument 2 has type 'int'". In practice you usually see `0.000000` or some random value.

   **Why the other options are wrong**

   - (a) 1.8 needs floating-point division, e.g. `9.0/5` or `(float)9/5`.
   - (b) 1.0 would appear only if the `int` 1 were converted to `double`, which `printf` does not do.
   - (c) 2.0 assumes rounding, but C truncates and, in any case, the format is wrong.

   **Remember for the exam**

   | Expression | Type | Value |
   |---|---|---|
   | `9/5` | int | 1 |
   | `9 % 5` | int | 4 |
   | `9.0/5` | double | 1.8 |
   | `(float)9/5` | float, then double in printf | 1.8 |
   | `(float)(9/5)` | float | 1.0 |
   | `-9/5` | int | −1 (truncates toward zero) |

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1.8.** The *cast* `(float)` applies to `9` first, making it 9.0. Now the division is floating-point: 9.0 / 5 = 1.8, and `%f` prints `1.800000`.

   **Why it is right**

   A *type cast* like `(float)x` converts a value to another type. A cast has higher precedence than `/`, so `(float) 9/5` means `((float)9) / 5`, not `(float)(9/5)`.

   - Step 1: `(float)9` gives 9.0.
   - Step 2: `9.0 / 5`: one operand is floating-point, so the other (5) is converted too. This is called the *usual arithmetic conversion*.
   - Step 3: The result is 1.8.
   - Step 4: When a `float` is passed to `printf`, it is promoted to `double` automatically. `%f` expects a `double`, so the types match.
   - Step 5: `%f` prints six digits after the point: `1.800000`, which is option (a).

   **Why the other options are wrong**

   - (b) 1.0 is the result of `(float)(9/5)`, where the integer division happens first.
   - (c) 2.0 would need rounding; C never rounds in division.
   - (d) Option (a) is the correct value.

   **Remember for the exam**

   | Code | Prints |
   |---|---|
   | `printf("%f", (float)9/5);` | 1.800000 |
   | `printf("%f", (float)(9/5));` | 1.000000 |
   | `printf("%f", 9.0/5);` | 1.800000 |
   | `printf("%.1f", 9.0/5);` | 1.8 |
   | `printf("%d", 9/5);` | 1 |
   | `printf("%f", 9/5);` | undefined (wrong type) |

   - In an arithmetic expression, if either side is floating-point, the whole operation is floating-point.
   - `float` and `char`/`short` arguments to `printf` are promoted to `double` and `int`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 8 × y.** `x += x` doubles `x`. The loop body runs 3 times (for i = 1, 2, 3), so `x` becomes 4 × 2 × 2 × 2 = 32. Since `y` is 4, the result 32 equals 8 × y.

   **Why it is right**

   `x += x` is short for `x = x + x`, which is `2 * x`. The loop `for (i = 1; i < 4; ++i)` runs while `i < 4`, i.e. for i = 1, 2, 3, which is 3 times. Note that the loop has no braces, so only the single statement `x += x;` is its body.

   | i | x before | x after `x += x` |
   |---|---|---|
   | 1 | 4 | 8 |
   | 2 | 8 | 16 |
   | 3 | 16 | 32 |
   | 4 | loop stops (4 < 4 is false) | |

   `y` was set to the starting `x`, so `y = 4`. Final `x = 32 = 8 × 4 = 8 × y`. In general, doubling 3 times multiplies by $2^3 = 8$.

   **Why the other options are wrong**

   - (b) $y \times (1+2+3+4) = 4 \times 10 = 40$, not 32.
   - (c) $y \times 4 = 16$; that would need only 2 doublings.
   - (d) $y \times y = 16$, also not 32.

   **Remember for the exam**

   - Number of loop runs for `for (i = a; i < b; i++)` is `b - a`; for `i <= b` it is `b - a + 1`.
   - Doubling `n` times multiplies by $2^n$; the same as `x << n` for non-negative integers.
   - Compound operators: `x += y` is `x = x + y`; similarly `-=`, `*=`, `/=`, `%=`.
   - Without braces, only the first statement after `for`, `while` or `if` belongs to it.

   </blockquote>
   </details>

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

   answer: b — a is not zero  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) a is not zero.** `a = 0` is an *assignment*, not a comparison. It stores 0 in `a`, and the value of the whole expression is 0. Zero means false in C, so the `else` part runs and prints `a is not zero`.

   **Why it is right**

   In C, `=` assigns and `==` compares. An assignment is also an expression, and its value is the value that was assigned. So:

   - `if (a = 0)` → stores 0 in `a` → condition value is 0 → false → `else` runs.
   - `if (a = 5)` → stores 5 → condition value is 5 → non-zero → true.

   So no matter what `a` held before, `if (a = 0)` is always false here. The program prints `a is not zero`, even though `a` is now actually zero. This is a famous bug, and compilers warn: "suggest parentheses around assignment used as truth value".

   **Why the other options are wrong**

   - (a) `a is zero` would be printed by `if (a == 0)` when `a` is 0, but this is assignment, which gives false.
   - (c) An `if`-`else` always runs one of its two branches, so something is printed.
   - (d) Both strings are fixed text; there is nothing random to print.

   **Remember for the exam**

   | Condition | What happens | Branch |
   |---|---|---|
   | `if (a = 0)` | a becomes 0, value 0 | else |
   | `if (a = 1)` / `if (a = -3)` | a becomes non-zero | if |
   | `if (a == 0)` | compares only | depends on a |
   | `if (0 == a)` | "Yoda style"; writing `0 = a` by mistake gives a compile error | depends on a |

   - Only 0 is false in C; every non-zero value (even negative) is true.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1 10 2 9 3 8 4 7 5 6.** The *comma operator* lets the `for` loop start two variables and update both each time: `i` goes up 1, 2, 3, 4, 5 while `j` goes down 10, 9, 8, 7, 6. Each pass prints one `i j` pair.

   **Why it is right**

   In `for (i = 1, j = 10; i < 6; ++i, --j)`, the commas join two expressions into one. The *comma operator* evaluates its left part, then its right part, from left to right. So the start sets both variables, and the update changes both.

   | Pass | i | j | printed |
   |---|---|---|---|
   | 1 | 1 | 10 | `1 10` |
   | 2 | 2 | 9 | `2 9` |
   | 3 | 3 | 8 | `3 8` |
   | 4 | 4 | 7 | `4 7` |
   | 5 | 5 | 6 | `5 6` |
   | – | 6 | 5 | stop, since 6 < 6 is false |

   The condition checks only `i`, so the loop runs 5 times.

   Small detail: the format `"%d %d"` has no space at its end, so the exact screen output is `1 102 93 84 75 6`. The numbers and their order are the same as option (a), which is the intended answer.

   **Why the other options are wrong**

   - (b) Prints all `i` values first, then all `j` values; but each `printf` prints one `i` and one `j` together.
   - (c) Values do change on every pass, so they are not stuck at 1 and 9.
   - (d) Option (a) has the correct sequence.

   **Remember for the exam**

   - The comma operator evaluates left to right, and its value is the value of the *rightmost* part: `x = (1, 2, 3);` makes `x` 3.
   - It has the lowest precedence of all operators: `x = 1, 2;` makes `x` 1.
   - Commas in a declaration (`int a, b;`) or in a function call are separators, not the comma operator.
   - `for (a, b; cond; c, d)` is the standard way to run two loop variables together.

   </blockquote>
   </details>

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

   answer: d — Catratratrat....  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Catratratrat....** `putchar` returns the character it prints. The condition `putchar('a')` returns 97, which is non-zero (true), every time. So the loop never stops, and it keeps printing `c` once followed by `atr` again and again.

   **Why it is right**

   A `for (init; condition; update) body` loop runs in this order: init once; then condition, body, update, condition, body, update, and so on, until the condition is 0. Here every part is a `putchar` call:

   | Part | Code | Prints |
   |---|---|---|
   | init (once) | `putchar('c')` | c |
   | condition | `putchar('a')` | a, returns 97 (true) |
   | body | `putchar('t')` | t |
   | update | `putchar('r')` | r |

   Trace:

   - `c` (init)
   - `a` (condition, true) `t` (body) `r` (update)
   - `a` (condition, true) `t` (body) `r` (update)
   - … forever

   Output: `catratratrat…`, an *infinite loop*. The condition is never 0, because `putchar` returns the character code written (97 for `'a'`), and returns `EOF` (−1, also non-zero) only on error.

   **Why the other options are wrong**

   - (a) The code is valid C. Any expression can be used in each part of a `for`.
   - (b) `Cartrt` gets the order wrong (condition comes before body) and wrongly stops.
   - (c) `Catrat` is the right start, but the loop does not stop after two rounds.

   **Remember for the exam**

   - `for` order: init → condition → body → update → condition → …
   - `putchar(c)` returns `c`; `printf` returns the number of characters printed.
   - `for (;;)` and `while (1)` are standard infinite loops.
   - A `for` condition is checked before every pass, including the first one.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Execution termination, without printing anything.** `i` is 5, so `if (i == 5)` is true and `return;` ends `main` at once. The `else` part is skipped, and the line `printf("over");` is never reached.

   **Why it is right**

   The book has a missing `(` in `printf "i is not five");`. The intended code is:

   ```c
   main() {
       int i = 5;
       if (i == 5) return;
       else printf("i is not five");
       printf("over");
   }
   ```

   The `return` statement ends the current function immediately and gives control back to its caller. When the function is `main`, its caller is the start-up code, so the program ends.

   - Step 1: `i = 5`.
   - Step 2: `i == 5` is true, so `return;` runs.
   - Step 3: `main` ends. The `else` branch and `printf("over")` are not executed.

   So nothing is printed. (Note: `printf("over")` is outside the `if`-`else`, so it would run if `i` were not 5, giving `i is not fiveover`.)

   **Why the other options are wrong**

   - (a) With the intended `printf("i is not five")`, the code compiles. (Old-style `main()` with no return type is accepted as `int main()` in C89.)
   - (b) Nothing illegal happens at run time.
   - (c) `over` is never printed, because `return` exits before that line.

   **Remember for the exam**

   - `return` ends the function; in `main`, it ends the program.
   - `exit(0)` ends the program from any function; `return` only from `main` does that.
   - `break` leaves a loop or `switch`; `continue` jumps to the next loop pass.
   - Without braces, `else` controls only the single statement after it.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) i 5 h 4 g 3 f 2 e 1.** Each pass prints the character with code `i + 100` and then the number `i`, after which `i` drops by 1. With `i` going 5, 4, 3, 2, 1, the codes are 105 to 101, i.e. `i`, `h`, `g`, `f`, `e`.

   **Why it is right**

   A *do-while* loop runs its body first and checks the condition after, so the body always runs at least once.

   - `putchar(i + 100)` prints the character whose ASCII code is `i + 100`.
   - `printf("%d", i--)` uses *post-decrement*: it prints the current `i`, then subtracts 1.
   - `while (i)` repeats while `i` is non-zero.

   | Pass | i at start | `putchar(i+100)` | `printf` prints | i after |
   |---|---|---|---|---|
   | 1 | 5 | 105 = `i` | 5 | 4 |
   | 2 | 4 | 104 = `h` | 4 | 3 |
   | 3 | 3 | 103 = `g` | 3 | 2 |
   | 4 | 2 | 102 = `f` | 2 | 1 |
   | 5 | 1 | 101 = `e` | 1 | 0 → stop |

   Exact screen output: `i5h4g3f2e1` (option (a) just shows it with spaces).

   **Why the other options are wrong**

   - (b) It prints `i` *after* decrementing (4, 3, …, 0). But `i--` is post-decrement, so the old value is printed.
   - (c) Every statement is valid C, so there is no error.
   - (d) Option (a) is the real output.

   **Remember for the exam**

   | Loop | Condition checked | Minimum runs |
   |---|---|---|
   | `while` | before the body | 0 |
   | `for` | before the body | 0 |
   | `do-while` | after the body | 1 |

   - `do { … } while (cond);` needs a semicolon after the `while`.
   - Lowercase letters `a`–`z` have ASCII codes 97–122, so 100 is `d` and 105 is `i`.

   </blockquote>
   </details>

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

   answer: c — Printing of k  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Printing of k.** `x` is 5, so `x > 7` is false and the conditional operator picks the format string `"%c"`. `printf("%c", 107)` prints the character with ASCII code 107, which is `k`.

   **Why it is right**

   The first argument of `printf` does not have to be a fixed string. It can be any expression that gives a `char *`. Here the *conditional operator* `?:` chooses between two string literals:

   ```c
   int i = 107, x = 5;
   printf((x > 7) ? "%d" : "%c", i);
   ```

   - Step 1: `x > 7` means `5 > 7`, which is false (0).
   - Step 2: So the expression gives `"%c"`.
   - Step 3: The call becomes `printf("%c", 107)`.
   - Step 4: ASCII 107 is the lowercase letter `k`. Output: `k`.

   ![ASCII table listing decimal codes 0 to 127 with their hex values and characters, e.g. 50 is '2', 65 is 'A', 97 is 'a', 107 is 'k'](images/c-programming-ascii-table.png)
   *Figure: The ASCII table (codes 0 to 127). Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) Nothing illegal happens at run time; the chosen format matches the `int` argument.
   - (b) Using `?:` to pick the format string is valid C syntax.
   - (d) Option (c) is the actual output.

   **Remember for the exam**

   - `printf`'s format can be any `char *` expression: a variable, a `?:`, or a pointer.
   - `%c` with an integer prints the character with that code; `%d` prints the number.
   - Useful codes: `'A'` = 65, `'Z'` = 90, `'a'` = 97, `'k'` = 107, `'z'` = 122, `'0'` = 48.
   - If the test were true (`x > 7`), the output would be `107`.

   </blockquote>
   </details>

30. **Replacing > by < in the previous question results in** *[nipu bhai mcq 83]*  
   (a) Printing of 107  
   (b) A syntax error  
   (c) Printing of k  
   (d) None of these

   answer: a — Printing of 107  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Printing of 107.** After the change, the condition is `x < 7`, i.e. `5 < 7`, which is true. So the conditional operator picks `"%d"`, and `printf("%d", 107)` prints the number `107`.

   **Why it is right**

   The previous question's code is:

   ```c
   int i = 107, x = 5;
   printf((x > 7) ? "%d" : "%c", i);
   ```

   Replacing `>` by `<` gives:

   ```c
   printf((x < 7) ? "%d" : "%c", i);
   ```

   - Step 1: `x < 7` means `5 < 7`, which is true (1).
   - Step 2: The *conditional operator* `cond ? A : B` gives `A` when `cond` is true, so the format string is `"%d"`.
   - Step 3: The call becomes `printf("%d", 107)`.
   - Step 4: `%d` prints an `int` as a decimal number: `107`.

   **Why the other options are wrong**

   - (b) The change only flips a comparison; the code is still valid syntax.
   - (c) `k` was the output of the original code (with `>`), where `"%c"` was chosen.
   - (d) Option (a) is the actual output.

   **Remember for the exam**

   | Condition | Format chosen | Output for i = 107 |
   |---|---|---|
   | `x > 7` (x = 5) false | `"%c"` | `k` |
   | `x < 7` (x = 5) true | `"%d"` | `107` |

   - `%d` decimal integer, `%c` character, `%o` octal (107 → `153`), `%x` hex (107 → `6b`).
   - `cond ? A : B` evaluates only the chosen branch.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** The loop prints `az2by` again and again forever, and none of the given outputs matches that.

   `printf()` does two jobs. It prints text, and it **returns** a value: the number of characters it printed. That return value can be used inside a condition, just like any other number.

   Trace one pass of the loop:

   - Step 1: The inner call `printf("az")` runs first. It prints `az` and returns **2** (two characters).
   - Step 2: The outer call becomes `printf("%d", 2)`. It prints `2` and returns **1** (one character).
   - Step 3: The `while` condition is 1. Any non-zero value is *true* in C, so the body `printf("by")` runs and prints `by`.
   - Step 4: Go back to Step 1. The condition is always 1, so the loop never stops.

   Output: `az2byaz2byaz2by...` (infinite).

   **Why the other options are wrong:**

   - (a) `azbybyby...` forgets the `2` printed by the outer `printf`, and `az` is printed on every pass, not only once.
   - (b) `axbyazby...` has a typo (`ax`) and also misses the `2`.
   - (c) The code is valid C. A function call is allowed as a loop condition, so there is no syntax error.

   **Remember for the exam:**

   | Call | Prints | Returns |
   |---|---|---|
   | `printf("az")` | `az` | 2 |
   | `printf("%d", 25)` | `25` | 2 |
   | `printf("")` | nothing | 0 (false) |
   | `printf("\n")` | a newline | 1 |
   | `scanf("%d %d", &a, &b)` | nothing | number of items read (2) |

   - Inner `printf` runs before outer `printf`, because the argument must be known first.
   - In C, 0 is false and every non-zero value is true.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3 7 11** — for the intended loop `for (i = 3; i < 15; i += 3)`. The condition was misprinted as `i = 5`; read literally, the code prints `5` forever and matches no option.

   A `for` loop has three parts: *initialisation* (runs once), *condition* (checked before every pass), and *update* (runs after every pass). Here the body also changes `i` with `++i`, so `i` grows by 1 (body) + 3 (update) = 4 each pass.

   Trace of the intended loop `for (i = 3; i < 15; i += 3)`:

   | Pass | i at start | Prints | after `++i` | after `i += 3` |
   |---|---|---|---|---|
   | 1 | 3 | 3 | 4 | 7 |
   | 2 | 7 | 7 | 8 | 11 |
   | 3 | 11 | 11 | 12 | 15 |
   | – | 15 | 15 < 15 is false, loop ends | | |

   Output: `3 7 11`.

   What the printed code `i = 5` really does: `=` is *assignment*, not comparison. The condition sets `i` to 5, and its value 5 is non-zero, so it is always true. Every pass prints `5`, so the output is `5555...` without end.

   **Why the other options are wrong (for the intended loop):**

   - (a) `3 6 9 12` ignores the `++i` inside the body.
   - (b) `3 6 9 12 15` ignores `++i` and also prints 15, which fails `i < 15`.
   - (d) `3 7 11 15` prints 15, but the loop stops before 15 is printed.

   **Remember for the exam:**

   - `=` assigns; `==` compares. `if (x = 5)` or `for (...; i = 5; ...)` is always true (an infinite loop in a `for`).
   - `if (x = 0)` is always false, because the assigned value is 0.
   - Order of a `for` loop: init, then (condition, body, update) repeated.
   - A change to the loop variable inside the body adds to the update step.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) CloudIT.com.** Writing `const` before a function's return type is legal C, so the program compiles and prints `CloudIT.com` once.

   `int const print()` means "a function that returns a `const int`". C allows a type qualifier such as `const` on a return type. For a plain value like `int`, it has no real effect, because the caller gets a *copy* of the returned value. GCC only gives an optional warning: "type qualifiers ignored on function return type".

   So `main()` calls `print()` once. `print()` prints `CloudIT.com` and returns 0. Nothing loops, so the text appears exactly once.

   Note: `void main()` is not standard C (the standard form is `int main(void)`), but most compilers still accept it, so it does not change the output.

   **Why the other options are wrong:**

   - (a) `const` may come before or after the return type (`const int f()` and `int const f()` are the same). It is not an error.
   - (c) `print()` is called only once and has no loop or recursion, so the text is not repeated.
   - (d) `printf` inside `print()` runs, so the screen is not blank.

   **Remember for the exam:**

   - `const int x` and `int const x` mean the same thing.
   - `const int *p` — the pointed-to value cannot change; `int * const p` — the pointer itself cannot change.
   - `const` on a returned pointer (`const char *f()`) does matter: the caller cannot modify data through it.
   - `const` on a plain returned `int` is allowed but ignored.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2, 1, 4** — for the intended call `printf("%d, %d, %d\n", sizeof(i), sizeof(c), sizeof(c + i));`. The parentheses in the printed code are misplaced (see the last paragraph).

   `sizeof` gives the size, in bytes, of a type or of an expression's type. It does not run the expression; it only looks at its type.

   - `sizeof(i)`: `i` is a `short int`, so the answer is **2**.
   - `sizeof(c)`: `c` is a `char`, so the answer is **1**.
   - `sizeof(c + i)`: before arithmetic, C applies *integer promotion*: any `char` or `short` used in an expression is first converted to `int`. So `c + i` has type `int`, and the answer is **4**.

   Output: `2, 1, 4`.

   About the misprint: as printed, `sizeof((c), sizeof(c + i))` takes the size of a *comma expression*, whose type is the type of its last part, `size_t` (8 bytes on a 64-bit system). The call then passes only two values for three `%d`, which is undefined behaviour. The question clearly intends three separate `sizeof`s.

   **Why the other options are wrong:**

   - (a) `2, 1, 2` assumes `c + i` stays `short`. It does not; it is promoted to `int`.
   - (b) `2, 1, 1` assumes the result is a `char`. Wrong for the same reason.
   - (d) `2, 2, 8` gives the wrong size for `char` (always 1) and for `int` (4 here).

   **Remember for the exam:**

   - `sizeof(char)` is always 1, on every system.
   - `char`, `short` (signed or unsigned) become `int` in arithmetic: `sizeof('a' + 'b')` is 4 (with a 4-byte int).
   - `sizeof('a')` is 4 in C (a character constant is an `int`), but 1 in C++.
   - `sizeof` does not evaluate its operand: `sizeof(i++)` leaves `i` unchanged.
   - The correct format for a `sizeof` result is `%zu`.

   </blockquote>
   </details>

35. **What is the output for the following C code segment?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i; if (printf("12")) i = 7; else i = 2; printf("%d", i);
   ```
   (a) 122  
   (b) 127  
   (c) 7  
   (d) 2

   answer: b — 127  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 127.** `printf("12")` prints `12` and returns 2, which is true, so `i` becomes 7 and the next `printf` prints `7`.

   `printf()` returns the number of characters it printed. That number can be used as an `if` condition. In C, any non-zero value means *true*.

   - Step 1: `printf("12")` prints `12` and returns 2.
   - Step 2: `if (2)` is true, so `i = 7` runs (the `else` part is skipped).
   - Step 3: `printf("%d", i)` prints `7` right after `12`, with no space.

   Output on screen: `127`.

   **Why the other options are wrong:**

   - (a) `122` would need the `else` branch, which runs only if `printf` returned 0.
   - (c) `7` forgets that the condition itself printed `12`.
   - (d) `2` forgets the printed `12` and picks the wrong branch.

   **Remember for the exam:**

   - `printf("12")` returns 2, `printf("4")` returns 1, `printf("")` returns 0.
   - Text printed inside a condition still appears on the screen, before anything printed later.
   - `if (printf(""))` is false, because 0 characters were printed.
   - A `printf` that returns a negative value means an output error.

   </blockquote>
   </details>

36. **#define DIVIDE(a,b) a/b** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 13.** A macro is pure text replacement, so `DIVIDE(y+x, y+x)` becomes `y+x/y+x`, and `/` is done before `+`.

   A *macro* made with `#define` is handled by the *preprocessor* before compiling. It copies the arguments into the body exactly as text. It does not add brackets and does not compute anything first.

   - Step 1: `a` is replaced by `y+x` and `b` by `y+x`, giving `y+x/y+x`.
   - Step 2: Division has higher precedence than addition, so it is `y + (x / y) + x`.
   - Step 3: `x / y` = `8 / 3` = 2 (integer division drops the fraction).
   - Step 4: `3 + 2 + 8` = **13**.

   **Why the other options are wrong:**

   - (a) 11 is the value of `y + x`, not of the whole expression.
   - (b) 10 does not come from any correct reading.
   - (c) 1 is what you get if the macro were a real function, `(y+x)/(y+x)` = 11/11. Macros do not work like that.

   **Remember for the exam:**

   - Safe macro style: put brackets around every parameter and around the whole body: `#define DIVIDE(a,b) ((a)/(b))`. Then the answer would be 1.
   - Classic trap: `#define SQUARE(x) x*x`, so `SQUARE(2+3)` is `2+3*2+3` = 11, not 25.
   - `int / int` in C gives an `int`; the fraction is cut off (8/3 = 2).
   - Macro arguments with side effects can run twice: `SQUARE(i++)` is risky.

   </blockquote>
   </details>

37. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = 2;
   printf("%d %d", ++i, ++i);
   ```
   (a) 3 4  
   (b) 4 3  
   (c) Output may vary from compiler to compiler  
   (d) 4 4

   answer: c — Output may vary from compiler to compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Output may vary from compiler to compiler.** The variable `i` is changed twice in one call with nothing to fix the order, so the behaviour is *undefined*.

   A *sequence point* (in newer standards, "sequencing") is a place in the code where all earlier side effects must be finished. The commas that separate function arguments are **not** sequence points. C also does not say in which order the arguments are evaluated; that order is *unspecified*.

   Here `++i` and `++i` both modify `i` with no sequence point between them. The C standard calls this *undefined behaviour*: the compiler may produce anything. In practice:

   - one compiler may print `3 4` (left to right),
   - another may print `4 3` (right to left),
   - another may print `4 4`.

   Clang even warns: "multiple unsequenced modifications to 'i'".

   **Why the other options are wrong:**

   - (a) `3 4`, (b) `4 3` and (d) `4 4` are each one possible result on some compiler, but none is guaranteed by the language.

   **Remember for the exam:**

   - Undefined: `i = i++;`, `a[i] = i++;`, `printf("%d %d", i++, i++);`, `f(++i, ++i);`.
   - Well defined: `i++; i++;` (two separate statements), and `&&`, `||`, `?:` and the comma *operator* are sequence points.
   - Order of evaluating function arguments is unspecified, not left-to-right.
   - In exam MCQs, the answer for such code is "compiler dependent" or "undefined".

   </blockquote>
   </details>

38. **What does this print?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = 1234;
   printf("%d %2d %4d", i, i, i);
   ```
   (a) 1234 1234 1234  
   (b) 1 2 1234  
   (c) 12 12 12  
   (d) 1234

   answer: a — 1234 1234 1234  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1234 1234 1234.** A width like `%2d` is a *minimum* width; a wider number is printed in full and never cut.

   In a format such as `%4d`, the number between `%` and `d` is the *field width*. It tells `printf` the least number of characters to use:

   - If the number is shorter, `printf` adds spaces on the left (padding). For example, `printf("%4d", 7)` prints `   7`.
   - If the number is longer, the field simply grows. Nothing is ever chopped off.

   Here `i = 1234` has 4 digits:

   - `%d` prints `1234`.
   - `%2d` asks for at least 2 characters; 1234 needs 4, so it prints `1234`.
   - `%4d` asks for at least 4 characters; exactly 4 are needed, so it prints `1234` with no padding.

   Output: `1234 1234 1234`.

   **Why the other options are wrong:**

   - (b) `1 2 1234` and (c) `12 12 12` assume the width cuts the number. It never does.
   - (d) `1234` ignores the second and third format specifiers.

   **Remember for the exam:**

   | Format | Value | Output |
   |---|---|---|
   | `%5d` | 42 | `   42` (right aligned) |
   | `%-5d` | 42 | `42   ` (left aligned) |
   | `%05d` | 42 | `00042` (zero padded) |
   | `%2d` | 1234 | `1234` (no truncation) |
   | `%.2f` | 3.14159 | `3.14` (precision = digits after point) |
   | `%.3s` | "Hello" | `Hel` (precision does cut strings) |

   </blockquote>
   </details>

39. **What is printed?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1.** The preprocessor turns `int i = 97;` into `char i = 97;`, and `sizeof(char)` is always 1.

   `#define` creates a *macro*. Before the compiler sees the code, the *preprocessor* replaces every later token `int` with `char`. A macro name can even be a keyword, because the preprocessor works on plain text, before keywords have any meaning.

   - Step 1: `int i = 97;` becomes `char i = 97;`.
   - Step 2: 97 fits in a `char` (it is the code of `'a'`).
   - Step 3: `sizeof(i)` is `sizeof(char)`, which the C standard fixes at **1**.

   So `1` is printed.

   **Why the other options are wrong:**

   - (b) 2 would be the size of a `short`, which is not involved.
   - (c) Redefining a keyword with `#define` is allowed by compilers (it is bad style, but not an error), so there is no compile error.
   - (d) Nothing happens at run time that could fail.

   **Remember for the exam:**

   - Macros are replaced **before** compilation; the compiler never sees the macro name.
   - `#define` vs `typedef`: `typedef` is handled by the compiler and follows scope rules; `#define` is blind text replacement.
   - `#define PTR int*` then `PTR a, b;` makes only `a` a pointer; `typedef int* PTR;` makes both pointers.
   - `sizeof(char)` = 1 always; `sizeof(int)` is usually 4 but depends on the system.

   </blockquote>
   </details>

40. **What is the result?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Compiler error.** `##` glues `var` and `10` into one new name, `var10`, and no variable called `var10` exists.

   `##` is the *token-pasting* (concatenation) operator. Inside a macro body, it joins the two tokens on its sides into a single token. The result is then treated as ordinary code.

   - Step 1: `F(var, 10)` expands to `var##10`.
   - Step 2: The paste makes one identifier: `var10`.
   - Step 3: The line becomes `printf("%d", var10);`.
   - Step 4: Only `var` is declared, not `var10`, so the compiler reports "use of undeclared identifier 'var10'".

   If the program had declared `int var10 = 100;`, the output would be 100.

   **Why the other options are wrong:**

   - (a) 100 is the value of `var`, but the code does not use `var` any more after pasting.
   - (b) `10010` treats `##` like joining digits of values; it joins *names*, not values.
   - (c) `100##10` — the `##` operator disappears during preprocessing; it never reaches the output.

   **Remember for the exam:**

   | Operator | Name | Example | Result |
   |---|---|---|---|
   | `#` | stringizing | `#define S(x) #x` then `S(hello)` | `"hello"` |
   | `##` | token pasting | `#define J(a,b) a##b` then `J(x,y)` | `xy` |

   - `##` cannot be the first or last thing in a macro body.
   - The pasted result must be one valid token, otherwise it is an error.

   </blockquote>
   </details>

41. **What is the output of: int a=5; printf('%d', a++);** *[nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 6  
   (c) 0  
   (d) Garbage value

   answer: a — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 5.** `a++` is a *post-increment*: the expression gives the old value 5, and only then does `a` become 6.

   There are two forms of the increment operator:

   - **Post-increment** `a++`: use the current value first, then add 1.
   - **Pre-increment** `++a`: add 1 first, then use the new value.

   Here `printf` receives the value of `a++`, which is 5. After the call, `a` is 6, but nothing prints it.

   Note: the question writes the format string in single quotes, `'%d'`. In real C, a format must be a string in double quotes: `"%d"`. Single quotes make a (multi-character) `int` constant, and a modern compiler rejects it. The question clearly means `printf("%d", a++);`.

   **Why the other options are wrong:**

   - (b) 6 is the value of `a` *after* the statement, or the output of `++a`.
   - (c) 0 has no link to the code.
   - (d) `a` was initialised to 5, so no garbage value is involved.

   **Remember for the exam:**

   | Code (a = 5) | Value printed | a afterwards |
   |---|---|---|
   | `printf("%d", a++)` | 5 | 6 |
   | `printf("%d", ++a)` | 6 | 6 |
   | `printf("%d", a--)` | 5 | 4 |
   | `printf("%d", --a)` | 4 | 4 |

   - `'A'` is a character constant (an `int` in C); `"A"` is a string.

   </blockquote>
   </details>

42. **Output of code with i=5; a=i++; printf("%d", a);** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 5  
   (c) 0  
   (d) error

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 5.** In `a = i++;` the old value of `i` (5) is stored in `a` first, and only then `i` becomes 6.

   `i++` is a *post-increment*. As an expression, it gives the value `i` had **before** the increase. The increase happens as a side effect.

   - Step 1: `i` is 5.
   - Step 2: `a = i++` stores 5 in `a`.
   - Step 3: `i` becomes 6.
   - Step 4: `printf("%d", a)` prints **5**.

   **Why the other options are wrong:**

   - (a) 6 is the new value of `i`, not of `a`. You would get 6 with `a = ++i;`.
   - (c) 0 has no link to the code.
   - (d) The code is valid C, so there is no error.

   **Remember for the exam:**

   | Statement (i = 5) | a | i |
   |---|---|---|
   | `a = i++;` | 5 | 6 |
   | `a = ++i;` | 6 | 6 |
   | `a = i--;` | 5 | 4 |
   | `a = --i;` | 4 | 4 |

   - Postfix `++` has higher precedence than prefix `++`.
   - `i = i++;` is undefined behaviour — do not rely on its result.

   </blockquote>
   </details>

43. **What is the output of the following C code?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   ```c
   int i; if (printf("4")) i = 6; else i = 1; printf("%d", i);
   ```
   (a) 41  
   (b) 1  
   (c) 46  
   (d) 6

   answer: c — 46  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 46.** `printf("4")` prints `4` and returns 1, which is true, so `i = 6` and the next `printf` prints `6`.

   `printf()` returns how many characters it printed. Inside an `if`, any non-zero number counts as true.

   - Step 1: `printf("4")` prints `4` and returns 1.
   - Step 2: `if (1)` is true, so `i = 6`.
   - Step 3: `printf("%d", i)` prints `6` right after `4`.

   Output: `46`.

   **Why the other options are wrong:**

   - (a) `41` would need the `else` branch (`i = 1`), which runs only when `printf` returns 0.
   - (b) `1` forgets the printed `4` and picks the wrong branch.
   - (d) `6` forgets that the condition itself prints `4`.

   **Remember for the exam:**

   - `printf` returns the count of characters printed: `printf("4")` gives 1, `printf("ab")` gives 2, `printf("")` gives 0.
   - The text printed by a condition is part of the output.
   - `scanf` returns how many values it read successfully (or `EOF` on end of input).

   </blockquote>
   </details>

44. **What is the output of: char \*s = "Computer"; printf("%d", strlen(s));** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 9  
   (b) 7  
   (c) Undefined  
   (d) 8

   answer: d — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 8.** `strlen` counts the characters before the terminating null character, and "Computer" has 8 letters.

   A C string is an array of characters that ends with a special *null character* `'\0'` (value 0). It marks where the string stops. `strlen()`, declared in `<string.h>`, walks through the characters and stops at `'\0'`, **without** counting it.

   "Computer" = C-o-m-p-u-t-e-r = **8** characters. In memory it takes 9 bytes (8 letters + `'\0'`), but `strlen` returns 8.

   **Why the other options are wrong:**

   - (a) 9 counts the `'\0'`. That is what `sizeof("Computer")` would give, not `strlen`.
   - (b) 7 miscounts the letters.
   - (c) The string is properly terminated, so the result is well defined.

   **Remember for the exam:**

   | Expression | Result | Why |
   |---|---|---|
   | `strlen("Computer")` | 8 | `'\0'` not counted |
   | `sizeof("Computer")` | 9 | includes `'\0'` |
   | `char s[20] = "Computer"; sizeof(s)` | 20 | size of the whole array |
   | `char *s = "Computer"; sizeof(s)` | 8 (64-bit) | size of a pointer |
   | `strlen("")` | 0 | empty string |

   - `strlen` returns `size_t`; the exact format is `%zu`.

   </blockquote>
   </details>

45. **What is the output of the following C code?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   ```c
   int i; if (printf("ab") > 1) i = 7; else i = 2; printf("%d", i);
   ```
   (a) 2  
   (b) ab2  
   (c) ab7  
   (d) 7

   answer: c — ab7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ab7.** `printf("ab")` prints `ab` and returns 2; since `2 > 1` is true, `i = 7`, which is printed next.

   `printf()` returns the number of characters it printed. That value can be compared like any other number.

   - Step 1: `printf("ab")` prints `ab` and returns 2.
   - Step 2: `2 > 1` is true, so `i = 7`.
   - Step 3: `printf("%d", i)` prints `7` right after `ab`.

   Output: `ab7`.

   **Why the other options are wrong:**

   - (a) `2` picks the `else` branch and forgets the printed `ab`.
   - (b) `ab2` picks the `else` branch; it would need `printf` to return 1 or less.
   - (d) `7` forgets that `printf("ab")` already printed `ab`.

   **Remember for the exam:**

   - `printf("ab")` returns 2; `printf("abc")` returns 3; `printf("%d", 100)` returns 3.
   - Relational operators (`>`, `<`, `==` …) give 1 for true and 0 for false.
   - The output of a call made inside a condition appears before anything printed in the branch.

   </blockquote>
   </details>

46. **The statement printf(“%c”, 100); will print?** *[nipu bhai mcq 719]*  
   (a) prints 100  
   (b) print garbage  
   (c) prints ASCII equivalent of 100  
   (d) None of the above

   answer: c — prints ASCII equivalent of 100  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) prints ASCII equivalent of 100.** `%c` prints the character whose code is 100, which is the lowercase letter `d`.

   *ASCII* is a table that gives every character a number from 0 to 127. A `char` in C is stored as such a number. The format `%c` tells `printf` to take the integer it receives and print the character with that code, instead of the digits.

   In the ASCII table, code 100 is `d`, so `printf("%c", 100);` prints `d`.

   ![ASCII table listing decimal codes 0 to 127 with hex values and characters; decimal 100 is the letter d](images/c-programming-ascii-table.png)
   *Figure: ASCII table — decimal 100 is 'd'. Source: Wikimedia Commons.*

   **Why the other options are wrong:**

   - (a) The digits `100` would be printed by `%d`, not `%c`.
   - (b) 100 is a valid ASCII code, so the output is a fixed character, not garbage.
   - (d) Option (c) is correct, so "none of the above" is wrong.

   **Remember for the exam:**

   | Code | Character |
   |---|---|
   | 48 | `'0'` |
   | 65 | `'A'` |
   | 97 | `'a'` |
   | 100 | `'d'` |
   | 32 | space |
   | 0 | `'\0'` (null) |

   - Lowercase = uppercase + 32 (`'a'` − `'A'` = 32).
   - `printf("%d", 'A')` prints 65; `printf("%c", 65)` prints `A`.

   </blockquote>
   </details>

47. **What will be the output of the following statements ?** *[nipu bhai mcq 720]*  
   ```c
   int a = 5, b = 2, c = 10, i = a>b
   void main()
   { printf(“hello”); main(); }
   ```

   (a) 1  
   (b) 2  
   (c) infinite number of times  
   (d) none of these

   answer: c — infinite number of times  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) infinite number of times.** `main()` calls itself with no stopping condition, so "hello" is printed again and again until the program runs out of stack space.

   *Recursion* means a function calls itself. Every useful recursive function needs a *base case*, a condition that stops the calls. `main()` is an ordinary function in C, so it may call itself too.

   Here the body is: print "hello", then call `main()` again. There is no `if` to stop it. Each call puts a new *stack frame* (memory for that call) on the call stack. In theory this never ends, so the answer is "infinite". In practice the stack fills up and the program crashes with a *stack overflow* after printing "hello" many thousands of times.

   Note: the first line `int a = 5, b = 2, c = 10, i = a>b` is a stray line from another question (it has no semicolon). Ignore it; the question is about the recursive `main()`.

   **Why the other options are wrong:**

   - (a) 1 time would need `main()` to stop after one print.
   - (b) 2 times has no basis; nothing counts the calls.
   - (d) (c) describes the behaviour, so "none of these" is wrong.

   **Remember for the exam:**

   - In C, `main()` may call itself (it is legal); in C++, calling `main` is not allowed.
   - Recursion without a base case leads to stack overflow (a run-time crash), not a compile error.
   - With a static counter, recursion of `main` can be stopped: `static int n = 3; if (n--) main();`.

   </blockquote>
   </details>

48. **What will be the output of the following program ?** *[nipu bhai mcq 721]*  
   ```c
   #include
   void main()
   {
   int a = 36, b = 9;
   printf(“%d”, a >> a / b-2);
   }
   ```

   (a) 9  
   (b) 7  
   (c) 5  
   (d) none of these

   answer: a — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 9.** The shift operator `>>` has lower precedence than `/` and `-`, so the expression is `36 >> ((36 / 9) - 2)` = `36 >> 2` = 9.

   *Operator precedence* decides which operator is applied first when there are no brackets. In C the order (high to low) for the operators here is: `*` `/` `%`, then `+` `-`, then the shifts `<<` `>>`.

   - Step 1: `a / b` = `36 / 9` = 4.
   - Step 2: `4 - 2` = 2.
   - Step 3: `a >> 2` = `36 >> 2`.

   A *right shift* by n moves all bits n places to the right. For a positive number, that is the same as dividing by 2ⁿ (dropping the remainder). 36 in binary is `100100`; shifting right by 2 gives `1001` = **9** (36 / 4 = 9).

   Note: the code shows `#include` with no header name (it should be `#include <stdio.h>`); this is a transcription slip and does not change the intended answer.

   **Why the other options are wrong:**

   - (b) 7 and (c) 5 do not come from any correct grouping of the expression.
   - (d) (a) is correct, so "none of these" is wrong.

   **Remember for the exam:**

   | Level (high to low) | Operators |
   |---|---|
   | Multiplicative | `*` `/` `%` |
   | Additive | `+` `-` |
   | Shift | `<<` `>>` |
   | Relational | `<` `<=` `>` `>=` |
   | Equality | `==` `!=` |
   | Bitwise | `&` then `^` then `|` |

   - `x << n` = x × 2ⁿ; `x >> n` = x ÷ 2ⁿ (for non-negative x).
   - `1 << 3 + 1` is `1 << 4` = 16, because `+` binds tighter than `<<`.

   </blockquote>
   </details>

49. **Find the output of the following program. void main() { int i=01289; printf("%d", i); }** *[nipu bhai mcq 720]*  
   (a) 0289  
   (b) Syntax error  
   (c) 713  
   (d) 0713

   answer: b — Syntax error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Syntax error.** A number starting with `0` is an *octal* (base-8) constant, and octal digits are only 0–7, so `01289` is invalid and the program does not compile.

   C reads integer constants by their prefix:

   - no prefix (e.g. `1289`) is *decimal* (base 10),
   - a leading `0` (e.g. `0127`) is *octal* (base 8), digits 0–7 only,
   - `0x` or `0X` (e.g. `0x1F`) is *hexadecimal* (base 16), digits 0–9 and A–F.

   `01289` starts with 0, so it is octal. But 8 and 9 are not octal digits. The compiler stops with an error such as "invalid digit '8' in octal constant". This is a compile-time error (the exam calls it a syntax error), so nothing is printed.

   **Why the other options are wrong:**

   - (a) `0289` — `%d` never prints a leading zero, and the code does not compile anyway.
   - (c) `713` and (d) `0713` would need a valid octal number. For example, `01311` is octal for 713.

   **Remember for the exam:**

   | Constant | Base | Decimal value |
   |---|---|---|
   | `010` | octal | 8 |
   | `0x10` | hex | 16 |
   | `0b10` | binary (C23 / GCC extension) | 2 |
   | `08` | invalid octal | compile error |

   - `printf("%o", 8)` prints `10`; `printf("%x", 255)` prints `ff`.

   </blockquote>
   </details>

50. **What is the output?** *[nipu bhai mcq 724]*  
   ```c
   void main()
   {
   int a=10,b=20;
   char x=1,y=0;
   if(a,b,x,y)
   {
   printf(“EXAM”);
   }
   }
   ```

   (a) XAM is printed  
   (b) exam is printed  
   (c) Compiler Error  
   (d) Nothing is printed

   answer: d — Nothing is printed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Nothing is printed.** The comma operator returns its **last** operand, so `if (a, b, x, y)` tests only `y`, which is 0 (false).

   The *comma operator* evaluates its operands from left to right, throws away every value except the last one, and gives the value of the last one as its result.

   - Step 1: `a, b, x, y` evaluates `a` (10), `b` (20), `x` (1), `y` (0), in that order.
   - Step 2: The value of the whole expression is the last one: `y` = 0.
   - Step 3: `if (0)` is false, so the body is skipped and `printf("EXAM")` never runs.

   The program prints nothing.

   **Why the other options are wrong:**

   - (a) `XAM is printed` — the body does not run, and even if it did, it would print `EXAM`.
   - (b) `exam is printed` — wrong case, and the body does not run.
   - (c) A comma expression inside an `if` condition is valid C, so there is no compiler error.

   **Remember for the exam:**

   - `int a = (4, 3);` gives `a = 3` (comma operator inside brackets).
   - `int a = 4, 3;` is an error, because there the comma is a separator, not an operator.
   - The comma operator has the **lowest** precedence of all C operators.
   - It is a sequence point: the left part is fully finished before the right part starts.
   - Commas between function arguments and in declarations are separators, not the comma operator.

   </blockquote>
   </details>

51. **What is the output of this program?** *[nipu bhai mcq 725]*  
   (a) program will not compile  
   (b) 10  
   (c) god only knows  
   (d) address of I

   answer: a — program will not compile  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) program will not compile.** The book's program (its listing was misplaced into the previous question's old explanation) applies `*` and `->` to a structure that is not a pointer, which is a compile-time error.

   The program the options refer to is:

   ```c
   main()
   {
       struct { int i; } xyz;
       (*xyz)->i = 10;
       printf("%d", xyz.i);
   }
   ```

   `xyz` is a structure *variable*, not a pointer to a structure. Two rules are broken:

   - The unary `*` (*dereference* — "go to the thing this pointer points to") needs a pointer operand. `*xyz` is invalid because `xyz` is a struct. Clang reports: "indirection requires pointer operand".
   - The `->` operator also needs a pointer to a structure on its left.

   The correct ways to set the member are `xyz.i = 10;` or, with a pointer, `struct ... *p = &xyz; p->i = 10;` (which is the same as `(*p).i = 10;`). With either fix the program would print 10, which is why the book's key says (b) — but the code as written does not compile.

   **Why the other options are wrong:**

   - (b) 10 would be printed only after fixing the code to `xyz.i = 10;`.
   - (c) "god only knows" suggests undefined behaviour, but the code never gets to run.
   - (d) "address of i" — nothing prints an address here.

   **Remember for the exam:**

   | You have | Access a member with |
   |---|---|
   | a struct variable `s` | `s.member` |
   | a pointer `p` to a struct | `p->member` or `(*p).member` |

   - `p->m` is shorthand for `(*p).m`.
   - `*p.m` means `*(p.m)`, because `.` binds tighter than `*`.

   </blockquote>
   </details>

52. **What will be the output of the following program ?** *[nipu bhai mcq 721]*  
   ```c
   #include
   void main()
   { int a = 2;
   switch(a)
   { case 1:
   printf(“goodbye”); break;
   case 2:
   continue;
   case 3:
   printf(“bye”);
   }
   }
   ```

   (a) error  
   (b) goodbye  
   (c) bye  
   (d) byegoodbye

   answer: a — error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) error.** `continue` can be used only inside a loop; here it is inside a `switch` with no loop around it, so the program does not compile.

   `break` and `continue` are *jump statements*:

   - `break` leaves the nearest enclosing loop **or** `switch`.
   - `continue` skips to the next iteration of the nearest enclosing **loop** (`for`, `while`, `do-while`). It has no meaning for a `switch` alone.

   In this program, `switch(a)` is not inside any loop. When the compiler reaches `continue;` in `case 2`, it reports an error such as "continue statement not within a loop". So nothing is printed; the program never runs.

   If the `switch` were inside a loop, `continue` would be legal and would jump to the next loop iteration.

   **Why the other options are wrong:**

   - (b) `goodbye` is the output of `case 1`, but `a` is 2, and the code does not compile anyway.
   - (c) `bye` would need fall-through from `case 2` to `case 3`, which cannot happen in a program that fails to compile.
   - (d) `byegoodbye` has no basis.

   **Remember for the exam:**

   | Statement | Allowed in loop? | Allowed in switch? |
   |---|---|---|
   | `break` | yes | yes |
   | `continue` | yes | only if the switch is inside a loop |

   - Without `break`, a `case` *falls through* to the next case.
   - `case` labels must be constant integer expressions; duplicates are an error.
   - `default` may appear anywhere inside a `switch`.

   </blockquote>
   </details>

53. **What is the output of the following code?** *[nipu bhai mcq 724]*  
   ```c
   #include <stdio.h>
   int main() {
   int a[2][3] = {
   {1, 2, 3},
   {4, 5, 6}
   };
   int (*p)[3] = a;
   printf("%d %d %d", **p, *(*(p + 1) + 2), *(*p + 1));
   return 0;
   }
   ```

   (a) 1 5 21 5 2  
   (b) 1 6 21 6 2  
   (c) 4 6 24 6 2  
   (d) 1 6 31 6 3

   answer: b — 1 6 21 6 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) — the output is `1 6 2`.** The printed options are garbled (each value list appears twice, e.g. "1 6 2" + "1 6 2" became "1 6 21 6 2"); option (b) is the one that stands for `1 6 2`.

   `int (*p)[3] = a;` declares `p` as a *pointer to an array of 3 ints*. The brackets around `*p` matter: without them, `int *p[3]` would be an array of 3 pointers. A 2D array `a[2][3]` is really an array of 2 rows, each row an array of 3 ints, so `p` points to row 0.

   The key rule: adding 1 to `p` moves it by **one whole row** (3 ints = 12 bytes), not by one int.

   The figure shows the same idea for a 1D array: `p` points to one element, while `ptr` (a pointer to the whole array) points to the full block.

   ![Pointer p pointing to the first int element and pointer ptr pointing to the whole 5-element array starting at address 3000](images/c-programming-pointer-to-array-vs-pointer-to-element.png)
   *Figure: Pointer to an element (p) vs pointer to a whole array (ptr). Source: GeeksforGeeks.*

   Trace:

   - `**p`: `*p` is row 0; `**p` is its first element, `a[0][0]` = **1**.
   - `*(*(p + 1) + 2)`: `p + 1` is row 1; `*(p + 1) + 2` points to `a[1][2]`; the value is **6**.
   - `*(*p + 1)`: `*p + 1` points to `a[0][1]`; the value is **2**.

   Output: `1 6 2`.

   **Why the other options are wrong:**

   - (a) `1 5 2` reads `a[1][1]` (5) instead of `a[1][2]`.
   - (c) `4 6 2` starts at row 1, but `**p` is in row 0.
   - (d) `1 6 3` reads `a[0][2]` instead of `a[0][1]`.

   **Remember for the exam:**

   - `a[i][j]` = `*(*(a + i) + j)`.
   - `int (*p)[3]` — pointer to an array of 3 ints; `int *p[3]` — array of 3 pointers.
   - For `int a[2][3]`, `a + 1` jumps 3 × 4 = 12 bytes; `*a + 1` jumps 4 bytes.

   </blockquote>
   </details>

54. **What is the output of the following code?** *[nipu bhai mcq 722]*  
   ```c
   #include <stdio.h>
   int main() {
   int a[10] = {10, 11, 12, 13, 14, 15, 16, 17, 18, 19};
   int *b = a + 4;
   int *c = &(a[4]);
   printf("%d %d %d", *b, *c, b == c);
   return 0;
   }
   ```

   (a) 14 14 1  
   (b) 14 14 0  
   (c) 4 4 1  
   (d) Compilation error

   answer: a — 14 14 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 14 14 1.** `a + 4` and `&a[4]` are the same address, so both pointers point to `a[4]` (value 14), and comparing them gives 1 (true).

   An array name used in an expression turns into a pointer to its first element. *Pointer arithmetic* then moves in whole elements, not bytes: `a + 4` means "4 ints after the start", which is the address of `a[4]`.

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | Value | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 |

   - `int *b = a + 4;` makes `b` point to `a[4]`.
   - `int *c = &(a[4]);` makes `c` point to `a[4]` too.
   - `*b` = 14 and `*c` = 14.
   - `b == c` compares the two addresses. They are equal, so the result is 1 (C prints true as 1).

   Output: `14 14 1`.

   **Why the other options are wrong:**

   - (b) `14 14 0` says the addresses differ, but `a + i` and `&a[i]` are always equal.
   - (c) `4 4 1` confuses the index 4 with the stored value 14.
   - (d) All the pointer operations are valid C, so there is no compilation error.

   **Remember for the exam:**

   - `a + i` = `&a[i]`, and `*(a + i)` = `a[i]` = `i[a]`.
   - With 4-byte ints, `a + 4` is 16 bytes after `a`.
   - Subtracting two pointers into the same array gives the number of elements between them: `&a[7] - &a[2]` = 5.
   - Relational and equality operators give 1 (true) or 0 (false).

   </blockquote>
   </details>

## Arrays & Functions (50)

1. **Choose the false statements** *[nipu bhai mcq 52]*  
   (a) Array stores data of the same type  
   (b) Array can be a part of a structure  
   (c) Array of structure is allowed  
   (d) Structure stores data of the same type

   answer: d — Structure stores data of the same type  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Structure stores data of the same type.** This is false: a structure can hold members of **different** types; holding only one type is a feature of arrays.

   An *array* is a group of elements of the **same** data type, stored next to each other in memory and accessed by an index (`a[0]`, `a[1]` …). A *structure* (`struct`) is a user-defined type that groups related members, which may have **different** types, under one name.

   ```c
   struct student {
       int roll;          /* int    */
       char name[20];     /* array  */
       float marks;       /* float  */
   };
   ```

   This one structure mixes `int`, `char` array and `float`, so (d) is false.

   **Why the other options are true (so they are not the answer):**

   - (a) An array stores elements of one type only — true.
   - (b) An array can be a member of a structure (`char name[20]` above) — true.
   - (c) An array of structures is allowed (`struct student s[60];`) — true.

   **Remember for the exam:**

   | Feature | Array | Structure |
   |---|---|---|
   | Element types | same | can differ |
   | Access | index `a[i]` | name `s.roll` |
   | Keyword | none (`[]`) | `struct` |
   | Memory | contiguous elements | members in order, may have padding |
   | Assign whole with `=` | no | yes (`s1 = s2;`) |

   - A *union* also groups different types, but all members share the same memory.

   </blockquote>
   </details>

2. **Pick the correct answers.** *[nipu bhai mcq 52]*  
   If x is an one dimensional array, then

   (a) &x[i] is same as x + i - 1  
   (b) \*(x + i) is same as \*(&x[i])  
   (c) (x + i) is same as x[i]  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (b) and (c)** — with option (c) read as `*(x + i)` is same as `x[i]`, as in the original book. The `*` of option (c) was lost in transcription; read literally, `(x + i)` is an address, not the value `x[i]`, and only (b) would hold.

   In C, the subscript operator is defined through pointer arithmetic: `x[i]` means exactly `*(x + i)`. The array name `x` turns into a pointer to the first element, `x + i` is the address of element `i`, and `*` reads the value at that address. From this:

   - `&x[i]` is the same as `x + i` (the address of element `i`).
   - `*(&x[i])` is the same as `x[i]`, because `*` and `&` cancel each other.

   So:

   - (b) `*(x + i)` and `*(&x[i])` are both `x[i]` — true.
   - (c) `*(x + i)` is the same as `x[i]` — true (this is the definition).

   **Why the other options are wrong:**

   - (a) `&x[i]` is `x + i`, not `x + i - 1`. C arrays start at index 0, so there is no `-1`.
   - (c) as literally printed, `(x + i)` is an *address* (`int *`), while `x[i]` is a *value* (`int`). They are not the same — this is why the missing `*` matters.

   **Remember for the exam:**

   | Expression | Meaning |
   |---|---|
   | `x` | address of `x[0]` |
   | `x + i` / `&x[i]` | address of element `i` |
   | `*(x + i)` / `x[i]` / `i[x]` | value of element `i` |
   | `*x + i` | `x[0] + i` (not element `i`) |

   - `i[x]` is legal and equal to `x[i]`, because `*(x + i)` = `*(i + x)`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1, 3 and 4.** An array name is not a variable you can change, so `++x` and `x++` are illegal; multiplying an address (`x * 2`) is also illegal. Only `x + 1` is allowed.

   When an array name like `x` is used in an expression, it gives the address of its first element. But the array name itself is **not a modifiable lvalue**: an *lvalue* is something that can appear on the left of `=`, and the C standard says an array cannot be assigned or incremented. Think of `x` as a fixed (constant) address.

   - `++x` — tries to change `x`. Illegal ("lvalue required as increment operand").
   - `x + 1` — only *reads* `x` and computes the address of `x[1]`. Legal pointer arithmetic.
   - `x++` — tries to change `x`. Illegal.
   - `x * 2` — multiplying a pointer by a number has no meaning. C allows only adding/subtracting an integer to a pointer and subtracting two pointers. Illegal.

   **Why the other options are wrong:**

   - (a) "1 only" misses `x++` and `x * 2`.
   - (b) "3 and 4" misses `++x`, which is just as illegal as `x++`.
   - (c) "2, 3 and 4" wrongly marks `x + 1` as illegal and misses `++x`.

   **Remember for the exam:**

   | Pointer operation | Allowed? |
   |---|---|
   | `p + n`, `p - n` | yes |
   | `p - q` (same array) | yes, gives element count |
   | `p == q`, `p < q` | yes |
   | `p + q`, `p * n`, `p / n` | no |

   - Fix: copy into a pointer variable — `int *p = x; p++;` is legal.
   - `x = another_array;` is also illegal; arrays cannot be assigned.

   </blockquote>
   </details>

4. **If func is a function needing three arguments a1, a2, a3, then func can be invoked by** *[nipu bhai mcq 53]*  
   (a) func(a1, a2, a3);  
   (b) (\*func) (a1, a2, a3);  
   (c) \*func(a1, a2, a3);  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b).** A function name automatically turns into a pointer to the function, so `func(a1, a2, a3)` and `(*func)(a1, a2, a3)` call the same function.

   In C, when a function name is used in an expression, it *decays* into a pointer to that function. A *function pointer* is a variable that stores the address of a function. The call operator `()` works on a function pointer, so both forms are valid calls:

   - `func(a1, a2, a3);` — the normal call.
   - `(*func)(a1, a2, a3);` — `*func` gives back the function, which then decays again to a pointer, and `()` calls it. The brackets make `*` apply to `func` first.

   Both run the same code with the same three arguments.

   **Why the other options are wrong:**

   - (c) `*func(a1, a2, a3);` — the call `()` binds tighter than `*`, so this calls `func` and then tries to dereference its **return value**. It is not a different way of calling; it only compiles if `func` returns a pointer.
   - (a) and (b) alone are each correct, but each misses the other valid form.

   **Remember for the exam:**

   ```c
   int add(int a, int b) { return a + b; }
   int (*fp)(int, int) = add;     /* or = &add; */
   fp(2, 3);      /* 5 */
   (*fp)(2, 3);   /* 5 */
   ```

   - `int (*fp)(int, int)` — pointer to a function returning `int`.
   - `int *fp(int, int)` — a function returning `int *` (no brackets means no function pointer).
   - Function pointers are used for callbacks, e.g. the comparator passed to `qsort`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Makes the given matrix x, symmetric.** The loop overwrites the upper half with the lower half and leaves the lower half as it was, so every `x[i][j]` ends up equal to `x[j][i]`.

   A matrix is *symmetric* when `x[i][j] == x[j][i]` for every `i`, `j` (it mirrors across the main diagonal). A *transpose* swaps rows and columns, which needs a temporary variable and must touch each pair only once.

   The loop runs row by row (`i` outer, `j` inner), always doing `x[i][j] = x[j][i]`:

   - When `i < j` (upper half): `x[j][i]` is in a later row that has not been changed yet, so the upper cell gets the original lower value.
   - When `i > j` (lower half): `x[j][i]` is in an earlier row that was already overwritten with the original `x[i][j]`. So the cell gets its own old value back — no change.
   - When `i == j` (diagonal): the cell is copied onto itself.

   Example (3 × 3):

   | Before | After |
   |---|---|
   | `1 2 3` | `1 4 7` |
   | `4 5 6` | `4 5 8` |
   | `7 8 9` | `7 8 9` |

   The result is symmetric, but it is not the transpose (the transpose would put `2 3 6` in the lower half).

   **Why the other options are wrong:**

   - (a) A transpose needs a swap with a temp variable over only `j > i`; this code loses the old upper values.
   - (c) The upper half does change (unless the matrix was already symmetric).
   - (d) (b) correctly describes the result.

   **Remember for the exam:**

   ```c
   for (i = 0; i < n; i++)
       for (j = i + 1; j < n; j++) {
           int t = x[i][j]; x[i][j] = x[j][i]; x[j][i] = t;
       }
   ```

   - This in-place swap over the upper half is the correct transpose.
   - A matrix equal to its own transpose is symmetric.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The value of num[3] is 0.** When an array is given fewer initial values than its size, every remaining element is set to 0, so `num[3]` is 0.

   `int num[10] = {3, 3, 3};` sets only the first three elements:

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | Value | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

   The C rule: if an initializer list is shorter than the array, the elements not listed are initialised to zero, exactly as if the array were static.

   Ambiguity: statement (a) — "num[9] is the last element" — is also true in meaning, because indexes run 0 to 9. The original book marks both (a) and (c); with one answer allowed, the key is (c). Note also that the option writes `Num` with a capital N, and C names are case sensitive (`Num` is not `num`).

   **Why the other options are wrong:**

   - (b) `num[8]` was not listed in the initializer, so it is 0, not 3.
   - (d) (c) is correct, so "none of the above" is wrong.

   **Remember for the exam:**

   - `int a[5] = {0};` sets all five elements to 0.
   - `int a[5];` inside a function (no initializer) holds garbage values; a global or `static` array is zero-filled.
   - `int a[] = {1, 2, 3};` — the size is taken from the list (3).
   - Valid indexes of `int a[n]` are 0 to n − 1; `a[n]` is out of bounds.
   - `int a[3] = {1, 2, 3, 4};` — more values than the size is not allowed (the compiler reports "excess elements in array initializer").

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 50 bytes.** `x` is a new name for "an array of 10 chars", so `myArray` is 5 such arrays, which is 5 × 10 = 50 bytes.

   `typedef` does not create memory. It only gives a new name (an *alias*) to an existing type. Here `typedef char x[10];` says: "from now on, `x` means `char[10]`". So the line `x myArray[5];` is exactly the same as writing:

   ```c
   char myArray[5][10];   /* 5 rows, each row holds 10 chars */
   ```

   That is a 2-D array with 5 × 10 = 50 elements. Each `char` takes 1 byte, so `sizeof(myArray)` is 50 bytes. (The question's spelling `myArrray` is just a typo for `myArray`.)

   **Why the other options are wrong:**

   - (a) 15 bytes adds 10 + 5 instead of multiplying.
   - (b) 10 bytes is the size of only one `x`, not of five of them.
   - (d) 30 bytes has no basis in the declaration.

   **Remember for the exam:**

   - `sizeof(array)` = number of elements × size of one element.
   - `typedef int arr[3]; arr a[4];` gives `int a[4][3]`, size 12 × `sizeof(int)`.
   - `typedef` makes an alias; `#define` does plain text replacement by the preprocessor.
   - `sizeof(char)` is always 1 byte by definition.

   </blockquote>
   </details>

8. **While passing an array as an actual argument, the function call must have the array name** *[nipu bhai mcq 54]*  
   (a) With empty brackets or void within the brackets  
   (b) With its size  
   (c) Alone  
   (d) None of the above

   answer: c — Alone  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Alone.** To pass an array to a function, you write only its name, such as `sum(marks)`.

   In C, an array name used in an expression turns into (we say it *decays* to) the address of its first element. So when you call `sum(marks)`, the function receives a pointer to `marks[0]`. No brackets and no size are written in the call.

   ```c
   int sum(int a[], int n);   /* definition side: brackets allowed */
   int marks[5] = {1, 2, 3, 4, 5};
   int total = sum(marks, 5); /* call side: the name alone */
   ```

   Because only the address travels, the function does not know the array's length. That is why the size is usually passed as a second argument.

   **Why the other options are wrong:**

   - (a) `sum(marks[])` or `sum(marks[void])` is a syntax error in a call. Empty brackets belong in the parameter list of the definition, not in the call.
   - (b) `sum(marks[5])` passes one element (and here an out-of-range one), not the whole array.
   - (d) Wrong, because (c) is correct.

   **Remember for the exam:**

   - Array argument = address of the first element, so the function can change the original array.
   - `void f(int a[])`, `void f(int a[10])` and `void f(int *a)` all mean the same thing.
   - For a 2-D array parameter, every size except the first must be given: `void f(int a[][4])`.
   - Inside the function, `sizeof(a)` gives the size of a pointer, not of the whole array.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** In row-major order the value 4 is stored at `val[0][3]`, and that position is not among the options.

   **Row-major order** means C fills a 2-D array one full row at a time, left to right, before moving to the next row. `int val[2][4]` has 2 rows and 4 columns (indexes 0 to 3). The 8 values fill it like this:

   | | col 0 | col 1 | col 2 | col 3 |
   |---|---|---|---|---|
   | row 0 | 1 | 2 | 3 | **4** |
   | row 1 | 5 | 6 | 7 | 8 |

   So 4 is at `val[0][3]`.

   ![A 2-D array drawn as a grid of rows and columns, filled row by row with the values 1 to 20](images/c-programming-2d-array-rows-and-columns.webp)
   *Figure: A 2-D array is filled row by row (row-major order). Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) `val[1][4]`: column index 4 does not exist (valid columns are 0 to 3). It points past the end of the array, which is undefined behaviour.
   - (b) `val[0][4]`: also an invalid column. In memory it lands on element number 0 × 4 + 4 = 4, which holds 5, not 4.
   - (c) `val[1][1]` holds 6.

   **Remember for the exam:**

   - Position of `a[i][j]` in row-major order (counting from 0) = `i × columns + j`.
   - C and C++ use row-major order; Fortran and MATLAB use column-major order.
   - Missing values in an initializer are set to 0: `int a[2][3] = {1, 2};` gives `1 2 0 / 0 0 0`.
   - Only the first size can be left empty: `int a[][4] = {1,2,3,4,5};` makes 2 rows.

   </blockquote>
   </details>

10. **The maximum number of dimension an array can have in C is** *[nipu bhai mcq 54]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** The C language does not fix a maximum number of array dimensions. The real limit depends on the compiler and the memory available.

   A **dimension** is one level of indexing. `int a[3]` has one dimension, `int b[3][4]` has two, and `int c[2][3][4]` has three. The C standard only sets a *minimum* that every compiler must support (at least 12 levels of array, pointer and function declarators in C99 and later). Compilers such as GCC allow far more than that, limited mainly by memory. So 3, 4 or 5 are not "the maximum". Some older books write the answer as "compiler dependent" or "no limit", which is the same idea as "None of these" here.

   **Why the other options are wrong:**

   - (a) 3: a 4-D array such as `int a[2][2][2][2];` compiles fine.
   - (b) 4: a 5-D array also compiles fine.
   - (c) 5: compilers accept many more dimensions than 5.

   **Remember for the exam:**

   | Array | Dimensions | Number of elements |
   |---|---|---|
   | `int a[5]` | 1 | 5 |
   | `int a[3][4]` | 2 | 12 |
   | `int a[2][3][4]` | 3 | 24 |

   - Total elements = product of all sizes.
   - In a multi-dimensional parameter, only the first size may be left empty: `void f(int a[][3][4])`.
   - Elements are stored row-major, so the last index changes fastest.

   </blockquote>
   </details>

11. **Under which of the following conditions, the size of an one-dimensional array needs to be specified?** *[nipu bhai mcq 54]*  
   (a) When initialization is a part of definition  
   (b) When it is a declaration  
   (c) When it is a formal parameter or actual parameter  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** In all three listed cases C lets you leave the size of a 1-D array out, so none of them is a case where the size *must* be given.

   The size of an array can be omitted (written as `[]`) when the compiler can work it out, or when no memory is being created:

   - **With an initializer:** `int a[] = {10, 20, 30};` the compiler counts 3 values and makes the size 3.
   - **In a declaration that is not a definition:** `extern int a[];` only says "an array called `a` exists somewhere else". No memory is made here, so no size is needed.
   - **As a formal parameter:** `void f(int a[])` the parameter is really a pointer (`int *a`), so any size written there is ignored. An actual argument in a call is just the name, `f(a)`, with no size at all.

   The question is usually printed as "need **not** be specified", where the answer is "all of the above". This version asks "needs to be specified", so the matching answer is "None of the above".

   **Why the other options are wrong:**

   - (a) With an initializer the size can be counted from the values.
   - (b) A pure declaration (`extern`) reserves no memory, so no size is needed.
   - (c) A parameter is adjusted to a pointer, and an actual argument is written without brackets.

   **Remember for the exam:**

   - `int a[];` alone inside a function is an error: a plain definition with no initializer needs a size.
   - `char s[] = "abc";` gives size 4 (3 letters + `'\0'`).
   - If the size is larger than the initializer list, the extra elements become 0.

   </blockquote>
   </details>

12. **If n has the value 3, then the statement** *[nipu bhai mcq 54]*  
   ```c
   a[++n] = n++;
   ```

   (a) Assigns 3 to a[5]  
   (b) Assigns 4 to a[5]  
   (c) Assigns 4 to a[4]  
   (d) What is assigned is complier-dependent

   answer: d — What is assigned is complier-dependent  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) What is assigned is compiler-dependent.** The statement changes `n` twice with no sequence point between the changes, which is *undefined behaviour*, so different compilers give different results.

   A **sequence point** is a place in the code (such as the `;` at the end of a statement, or `&&`, `||`, `,`) where all earlier side effects must be finished. Between two sequence points, a variable may be modified at most once. In

   ```c
   a[++n] = n++;
   ```

   `n` is modified by `++n` **and** by `n++` inside one statement. The C standard does not say which side of `=` is evaluated first, so the result is **undefined behaviour**: the compiler may do anything. Possible results with `n = 3`:

   - Left side first: `++n` makes n = 4, index 4; then `n++` gives 4, so `a[4] = 4`.
   - Right side first: `n++` gives 3 and makes n = 4; then `++n` makes n = 5, so `a[5] = 3`.

   Modern GCC and Clang even warn: "operation on 'n' may be undefined".

   **Why the other options are wrong:**

   - (a), (b), (c) each claim one fixed result. Each is only one possible outcome on some compiler; none is guaranteed by C.

   **Remember for the exam:**

   - Undefined: `i = i++;`, `a[i] = i++;`, `printf("%d %d", i++, i++);`.
   - Well defined: `i++; i++;` (separate statements) and `x = i++ && i++;` (`&&` is a sequence point).
   - The order in which function arguments are evaluated is unspecified in C.

   </blockquote>
   </details>

13. **Lengths of the string "correct" and "correct string" are** *[nipu bhai mcq 55]*  
   (a) 7, 14  
   (b) 8, 14  
   (c) 6, 13  
   (d) Implementation dependant

   answer: a — 7, 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 7, 14.** `strlen()` counts the characters before the null character `'\0'`, and a space is a character too.

   A C string is a row of characters that ends with a hidden **null character** `'\0'`. The function `strlen()` counts characters until it reaches `'\0'`, but it does not count the `'\0'` itself.

   - `"correct"` has c-o-r-r-e-c-t = **7** characters.
   - `"correct string"` = 7 ("correct") + 1 (space) + 6 ("string") = **14** characters.

   ```c
   printf("%zu %zu", strlen("correct"), strlen("correct string")); /* 7 14 */
   ```

   **Why the other options are wrong:**

   - (b) 8, 14 counts the `'\0'` for the first string but not for the second. Counting `'\0'` would give `sizeof` values 8 and 15.
   - (c) 6, 13 is one too few for both strings.
   - (d) The length of a string literal is fixed by its characters; it does not depend on the compiler.

   **Remember for the exam:**

   | Expression | Value | Why |
   |---|---|---|
   | `strlen("abc")` | 3 | `'\0'` not counted |
   | `sizeof("abc")` | 4 | `'\0'` counted |
   | `char s[10] = "abc"; sizeof(s)` | 10 | size of the whole array |
   | `strlen("")` | 0 | empty string |

   - `strlen` is in `<string.h>` and returns `size_t`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The output of puts(x) and puts(y) will be the same.** Both `x` and `y` lead to the same characters `SUCCESS` ending in `'\0'`, so `puts` prints `SUCCESS` (and a newline) for both.

   The two declarations store the string in different ways:

   - `char x[] = "SUCCESS";` makes an **array** of 8 bytes (7 letters + `'\0'`) and copies the letters into it. You may change it, e.g. `x[0] = 's';`.
   - `char *y = "SUCCESS";` makes a **pointer** that points to a *string literal* kept in read-only memory. Changing it (`y[0] = 's';`) is undefined behaviour.

   `puts()` takes the address of the first character and prints characters until `'\0'`, then adds a newline. Both `x` (array name, which decays to `&x[0]`) and `y` give such an address, so the output is identical.

   **Why the other options are wrong:**

   - (b) The stored text is the same, so the output cannot differ.
   - (c) Printing a valid string is fully defined by the C standard; it is not implementation dependent.
   - (d) Wrong, because (a) is true.

   **Remember for the exam:**

   | | `char x[] = "SUCCESS";` | `char *y = "SUCCESS";` |
   |---|---|---|
   | `sizeof` | 8 (whole array) | size of a pointer (4 or 8) |
   | Can change characters? | Yes | No (read-only literal) |
   | Can point elsewhere (`x = ...`, `y = ...`)? | No | Yes |

   - `puts(s)` adds a newline; `printf("%s", s)` does not.

   </blockquote>
   </details>

15. **In which of the following case(s) is it possible to obtain different results for call-by-reference and call-by-name parameter passing?** *[nipu bhai mcq 61]*  
   (a) Passing an expression as a parameter  
   (b) Passing an array as a parameter  
   (c) Passing a pointer as a parameter  
   (d) Passing an array element as a parameter

   answer: d — Passing an array element as a parameter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Passing an array element as a parameter.** With call-by-name, `a[i]` is re-calculated every time it is used, so if `i` changes inside the function, a different element is used. Call-by-reference fixes the element once, at the time of the call.

   Two parameter passing methods:

   - **Call-by-reference:** the function gets the *address* of the argument when the call is made. That address never changes during the call.
   - **Call-by-name** (used by Algol 60): the argument text is effectively substituted into the function body and is re-evaluated *each time* the parameter is used, in the caller's environment.

   For a simple variable both give the same result. They differ when the meaning of the argument can change during the call:

   ```c
   /* caller: i = 1; f(a[i]); */
   void f(int x) {   /* x is by-name or by-reference */
       i = 2;        /* changes the global i */
       x = 10;       /* by-reference: a[1] = 10 */
   }                 /* by-name: a[2] = 10      */
   ```

   Note: the original GATE 1989 question allowed more than one answer, and its key is **(a) and (d)**. Passing an expression such as `i + 1` can also differ, because call-by-name re-evaluates it after `i` changes. If only one option may be picked, (d) is the classic answer (it is also the answer of GATE 1994).

   **Why the other options are wrong:**

   - (b) An array name always means the same block of memory, so both methods access the same storage.
   - (c) A pointer variable passed as a parameter refers to the same location in both methods.

   **Remember for the exam:**

   | Method | What is passed | Changes seen by caller? |
   |---|---|---|
   | Call-by-value | a copy of the value | No |
   | Call-by-reference | the address | Yes, immediately |
   | Call-by-value-result | copy in, copy back at return | Yes, at return |
   | Call-by-name | the expression, re-evaluated on each use | Yes |

   - C uses only call-by-value; "reference" in C is simulated with pointers.

   </blockquote>
   </details>

16. **In which one of the following cases is it possible to obtain different results for call-by reference and call-by-name parameter passing methods?** *[nipu bhai mcq 62]*  
   (a) Passing a constant value as a parameter  
   (b) Passing the address of an array as a parameter  
   (c) Passing an array element as a parameter  
   (d) Passing an array

   answer: c — Passing an array element as a parameter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Passing an array element as a parameter.** Under call-by-name the index of `a[i]` is evaluated again on every use, so if `i` changes inside the procedure a different element is touched. Call-by-reference binds to one fixed element at the call.

   - **Call-by-reference** passes the address of the argument, computed once when the call starts.
   - **Call-by-name** passes the argument expression itself. Every time the parameter is used, the expression is evaluated again in the caller's environment.

   Example (GATE 1994 style): with `i = 0`, call `p(a[i])`; inside `p`, `i` becomes 1 and then the parameter is set to 8.

   - By reference: the address of `a[0]` was fixed at the call, so `a[0] = 8`.
   - By name: `a[i]` is now `a[1]`, so `a[1] = 8` and `a[0]` keeps its old value.

   So the two methods give different results.

   **Why the other options are wrong:**

   - (a) A constant cannot change, so re-evaluating it always gives the same value.
   - (b) The address of an array is a fixed value; re-evaluating it gives the same address.
   - (d) A whole array name always refers to the same storage in both methods.

   **Remember for the exam:**

   - Call-by-name and call-by-reference give the same result for a **simple variable**.
   - They can differ for an **array element with a changing index** and for an **expression** whose variables change.
   - Call-by-name was introduced by **Algol 60**; it is a form of lazy (non-strict) evaluation.
   - Call-by-value-result (copy-in/copy-out) is used by Ada for `in out` parameters of scalar type.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) swap (x, y) cannot be used as the parameters are passed by value.** The function only swaps its own copies `a` and `b`; the real `x` and `y` in the caller do not change.

   C passes every argument **by value**. That means the function gets a *copy* of each argument in a new local variable. In `swap(x, y)`, `a` gets a copy of `x` and `b` gets a copy of `y`. The three lines swap `a` and `b`, and then the function ends and those copies are destroyed. `x` and `y` are untouched.

   To really swap, the function must receive the *addresses* and work through pointers:

   ```c
   void swap(int *a, int *b) {
       int temp = *a;
       *a = *b;
       *b = temp;
   }
   /* call: swap(&x, &y); */
   ```

   **Why the other options are wrong:**

   - (a) `swap(x, y)` compiles and runs, but it swaps only copies, so x and y stay the same.
   - (b) `swap(&x, &y)` passes addresses (`int *`) to `int` parameters. This is a type mismatch, and the function still would not dereference them.
   - (c) A `void` function can change the caller's data through pointers, so "does not return a value" is not the reason it fails.

   **Remember for the exam:**

   | | Call by value | Call by reference (pointers in C) |
   |---|---|---|
   | What the function gets | a copy of the value | the address |
   | Can change caller's variable? | No | Yes |
   | Call written as | `f(x)` | `f(&x)` |
   | Parameter written as | `int a` | `int *a` |

   - C has only call by value; passing an address *by value* simulates call by reference.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1, 2, 3 and 4.** All four statements are real advantages of writing functions.

   A **function** is a named block of code that does one job and can be called whenever that job is needed. Using functions gives these benefits:

   - Statement 1 (avoid repetition): write the code once and call it many times instead of copying the same lines.
   - Statement 2 (logical clarity): a big program is broken into small named parts, such as `readInput()`, `calculate()`, `printResult()`, so it is easier to read.
   - Statement 3 (reuse across programs): a well-written function can be put in a library and used by other programs too, like `printf()` or `strlen()`.
   - Statement 4 (easier debugging): each function can be tested on its own, so a bug can be found in one small place.

   ![Six boxes listing why functions are used: avoid repetition, readable code, easy debugging, modular design, simpler testing, team-friendly](images/c-programming-why-use-functions.webp)
   *Figure: Benefits of using functions. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a), (b), (c) each leave out one statement that is also a true benefit.

   **Remember for the exam:**

   - Every C program must have exactly one `main()` function; execution starts there.
   - Two kinds: **library functions** (`printf`, `sqrt`) and **user-defined functions**.
   - Three parts: **declaration/prototype**, **definition**, and **call**.
   - A function can return at most one value; `void` means it returns nothing.

   </blockquote>
   </details>

19. **Pick the correct statements:** *[nipu bhai mcq 63]*  
   (a) The body of a function should have only on return statements.  
   (b) The body of function may have many return statements.  
   (c) A function can return only one value to the calling environment.  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (b) and (c).** A function may contain many `return` statements, but any single call ends at the first `return` it reaches, so it sends back only one value.

   The `return` statement does two things: it stops the function immediately, and it sends a value back to the caller. A function can have several `return` statements on different paths, such as inside an `if` and an `else`:

   ```c
   int max(int a, int b) {
       if (a > b)
           return a;   /* one return */
       return b;       /* another return */
   }
   ```

   Only one of them runs per call, so only one value comes back. To get more than one result out of a function, you pass pointers, or return a `struct` or an array address.

   **Why the other options are wrong:**

   - (a) There is no rule that a function body must have only one `return`. That is at most a style preference.
   - (b) and (c) alone are each true but incomplete, because both are true together.

   **Remember for the exam:**

   - A `void` function may use `return;` with no value to exit early.
   - A non-`void` function that ends without returning a value gives an undefined result if the caller uses it.
   - `return` can return only one value; to send back several, use pointers or a `struct`.
   - `main()` returns `int`; `return 0;` means success.

   </blockquote>
   </details>

20. **Max is a function that returns the larger of the two integers, given as arguments. Which of the following statements does not finds the large of three given numbers?** *[nipu bhai mcq 63]*  
   (a) max (max (a, b), max (a, c))  
   (b) max (a, max (a, c))  
   (c) max (max (a, b), max (b, c))  
   (d) max (b, max (a, c))

   answer: b — max (a, max (a, c))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) max (a, max (a, c)).** This expression compares only `a` and `c`. It never looks at `b`, so if `b` is the largest number the answer is wrong.

   To find the largest of three numbers, the expression must compare **all three**. Check each option:

   - (a) `max(max(a, b), max(a, c))` uses a, b and c, so it works.
   - (b) `max(a, max(a, c))` uses only a and c. Example: a = 1, b = 9, c = 2 gives max(1, max(1, 2)) = max(1, 2) = **2**, but the largest is 9.
   - (c) `max(max(a, b), max(b, c))` uses a, b and c, so it works.
   - (d) `max(b, max(a, c))` uses a, b and c, so it works. This is the shortest correct form.

   **Why the other options are wrong** (they all *do* find the largest, so they are not the answer to "does not"):

   - (a) The larger of (a, b) and (a, c) is the largest of all three.
   - (c) The larger of (a, b) and (b, c) also covers all three.
   - (d) Compares b with the larger of a and c, which covers all three.

   **Remember for the exam:**

   - Largest of three needs **two** comparisons: `max(a, max(b, c))`.
   - With the ternary operator: `big = (a > b) ? (a > c ? a : c) : (b > c ? b : c);`
   - A macro `#define MAX(x, y) ((x) > (y) ? (x) : (y))` can evaluate an argument twice, so avoid passing `i++` to it.

   </blockquote>
   </details>

21. **Forward declaration is absolutely necessary** *[nipu bhai mcq 63]*  
   (a) If a function returns a non-integer quantity.  
   (b) If the function call precedes its definition.  
   (c) If the function call precedes its definition and the function returns a non integer quantity.  
   (d) None of the above

   answer: c — If the function call precedes its definition and the function returns a non integer quantity.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) If the function call precedes its definition and the function returns a non integer quantity.** In classic C (C89), a function used before it is declared is assumed to return `int`. That guess is wrong only when the function really returns something else, so a declaration is then a must.

   A **forward declaration** (also called a *prototype*) tells the compiler a function's name, return type and parameters before the function is used:

   ```c
   float area(float r);          /* forward declaration */
   int main() {
       printf("%f", area(2.0));  /* call comes first */
   }
   float area(float r) { return 3.14f * r * r; }   /* definition later */
   ```

   In C89, if the compiler meets a call with no declaration, it makes an *implicit declaration* that the function returns `int`. Two conditions must both hold for this to break the program:

   - the call comes **before** the definition (otherwise the definition itself acts as the declaration), and
   - the function returns a **non-int** type (otherwise the `int` guess happens to be right).

   Note: C99 and later removed implicit declarations, so today every function should be declared before any call. Exam books, however, follow the older rule, which gives (c).

   **Why the other options are wrong:**

   - (a) If the definition appears before the call, no separate declaration is needed even for a `float` function.
   - (b) In C89, a function returning `int` could be called before its definition without a declaration.
   - (d) Wrong, because (c) describes the required case.

   **Remember for the exam:**

   - Prototype form: `return_type name(type1, type2);`. Parameter names are optional.
   - Header files like `<stdio.h>` and `<math.h>` contain prototypes of library functions.
   - Missing prototype for `sqrt()` in C89 made it "return int", giving garbage output.

   </blockquote>
   </details>

22. **The results returned by function under value-result and reference parameter passing conventions** *[nipu bhai mcq 67]*  
   (a) Do not differ  
   (b) Differ in the presence of loops  
   (c) Differ in all cases  
   (d) May differ in the presence of exception

   answer: d — May differ in the presence of exception  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) May differ in the presence of exception.** Value-result copies the final value back only when the function returns normally. If an exception stops the function early, the copy-back never happens, while changes made by reference have already reached the caller.

   Two ways of passing a parameter:

   - **Call-by-reference:** the function works directly on the caller's variable (through its address). Every change is seen at once.
   - **Call-by-value-result** (also called *copy-in/copy-out* or *copy-restore*): the value is copied into a local variable at the start, the function works on the copy, and the final value is copied back to the caller *at return*.

   In a normal run both end with the same values. But suppose the function changes the parameter and then an **exception** (a run-time error that jumps out of the function) occurs. With reference, the caller's variable is already changed. With value-result, the copy-back is skipped, so the caller's variable keeps its old value. The results differ. (They can also differ when two parameters are *aliases* of the same variable, but aliasing is not an option here.)

   **Why the other options are wrong:**

   - (a) They do not always agree, as the exception case shows.
   - (b) Loops alone do not create a difference; both methods see the same sequence of changes.
   - (c) In most normal cases the results are the same, so "all cases" is false.

   **Remember for the exam:**

   | Method | Copy in? | Copy out? | Differs from reference when |
   |---|---|---|---|
   | Value | Yes | No | the parameter is changed |
   | Result | No | Yes | caller needs the old value |
   | Value-result | Yes | Yes (at return) | aliasing or exceptions |
   | Name | Re-evaluated on each use | – | array element / expression |

   - Value-result is used by Ada (`in out` scalars) and in remote procedure calls.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4050.** In row-major order, `a[40][50]` comes after 40 full rows of 100 bytes plus 50 more bytes: 40 × 100 + 50 = 4050.

   C stores a 2-D array in **row-major order**: all of row 0 first, then all of row 1, and so on. To find an element's address, count how many elements come before it.

   The formula is:

   $$\text{Address}(a[i][j]) = \text{Base} + (i \times \text{columns} + j) \times \text{element size}$$

   Step 1: Base address = 0, columns = 100, element size = 1 byte (`char`).

   Step 2: Rows before row 40 = 40 rows × 100 = 4000 elements.

   Step 3: Inside row 40, elements before column 50 = 50.

   Step 4: Address = 0 + (4000 + 50) × 1 = **4050**.

   **Why the other options are wrong:**

   - (a) 4040 uses j = 40 by mistake.
   - (c) 5040 is the column-major address (50 × 100 + 40), but C uses row-major order.
   - (d) 5050 is 50 × 100 + 50, the address of `a[50][50]`.

   **Remember for the exam:**

   - Row-major: `Base + (i × N + j) × size` (N = number of columns). Used by C, C++, Java, Python (NumPy default).
   - Column-major: `Base + (j × M + i) × size` (M = number of rows). Used by Fortran, MATLAB.
   - If indexes start at a lower bound L, use `(i − L1)` and `(j − L2)` in place of i and j.
   - For `int` (4 bytes) the same element would be at 4050 × 4 = 16200.

   </blockquote>
   </details>

24. **C does no automatic array bound checking. This is** *[nipu bhai mcq 78]*  
   (a) Not true always  
   (b) False  
   (c) C's asset  
   (d) C's shortcoming and always true

   answer: d — C's shortcoming and always true  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) C's shortcoming and always true.** It is always true that C does not check array bounds, and the standard answer key treats this as a weakness (shortcoming) of C.

   **Array bound checking** means checking, every time you use `a[i]`, that `i` is between 0 and size − 1. Languages like Java do this and throw an error (`ArrayIndexOutOfBoundsException`). C does **not** do it. If you write past the end, C silently reads or writes whatever memory is there:

   ```c
   int a[5];
   a[7] = 100;   /* compiles, no error, but corrupts other memory */
   ```

   This is undefined behaviour. It can give wrong output, crash the program, or create a **buffer overflow**, a famous security hole. C skipped the check to keep programs fast, but because it causes so many bugs, it is counted as a shortcoming, and the programmer must check the index manually.

   **Why the other options are wrong:**

   - (a) It is not "sometimes" true; the C language never adds automatic bound checks.
   - (b) The statement is true, not false.
   - (c) The speed gain is real, but the standard answer calls it a shortcoming, because the missing check causes many errors and security problems.

   **Remember for the exam:**

   - Out-of-bounds access in C = **undefined behaviour**, not a compile error.
   - A classic unsafe function is `gets()`, which does not check the buffer size (removed in C11).
   - Safer choices: `fgets()` instead of `gets()`, `strncpy()` instead of `strcpy()`.
   - Java, C# and Python check bounds at run time; C and C++ (plain arrays) do not.

   </blockquote>
   </details>

25. **If arr is a two dimensional array of 10 rows and 12 columns, then arr [5] logically points to the** *[nipu bhai mcq 80]*  
   (a) Sixth row  
   (b) Fifth row  
   (c) Fifth column  
   (d) Sixth columns

   answer: a — Sixth row  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Sixth row.** Array indexes in C start at 0, so `arr[5]` is row number 6 when you count from 1.

   A 2-D array `int arr[10][12]` is an array of 10 rows, where each row is itself an array of 12 elements. Writing only one index, `arr[5]`, picks a whole **row**, and that row is a 1-D array of 12 elements. Rows are numbered 0, 1, 2, 3, 4, **5**, so index 5 is the sixth row.

   ![A 3x3 grid labelled rows and columns, with each cell named a[row][column], starting from a[0][0]](images/c-programming-2d-array-index-layout.jpg)
   *Figure: Each element of a 2-D array is named a[row][column], and both indexes start at 0. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (b) Fifth row would be `arr[4]`, because counting starts at 0.
   - (c) and (d) The first index of a 2-D array selects a row, not a column. A column cannot be picked with one index in C.

   **Remember for the exam:**

   - `arr[5]` has type `int[12]` and decays to `&arr[5][0]`.
   - `sizeof(arr[5])` = 12 × `sizeof(int)`; `sizeof(arr)` = 120 × `sizeof(int)`.
   - `arr[i][j]` is the same as `*(*(arr + i) + j)`.
   - Last valid element of `arr[10][12]` is `arr[9][11]`.

   </blockquote>
   </details>

26. **A string that is a formal parameter can be declared** *[nipu bhai mcq 80]*  
   (a) An array with empty bracket  
   (b) A pointer to character  
   (c) None of the above  
   (d) Both (a) and (b) above

   answer: d — Both (a) and (b) above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b) above.** A string parameter can be written as `char s[]` or as `char *s`; in a parameter list both mean "pointer to char".

   In C a string is an array of characters ending with `'\0'`. When you pass it to a function, only the address of its first character is passed. So the compiler treats an array parameter as a pointer. These two definitions are exactly the same:

   ```c
   int length(char s[]) { int n = 0; while (s[n]) n++; return n; }
   int length(char *s)  { int n = 0; while (*s++) n++; return n; }
   ```

   Inside the function you can use either array style (`s[i]`) or pointer style (`*(s + i)`).

   **Why the other options are wrong:**

   - (a) is correct but incomplete; the pointer form is also allowed.
   - (b) is correct but incomplete; the empty-bracket form is also allowed.
   - (c) "None of the above" is false, because both forms work.

   **Remember for the exam:**

   - In a **parameter list**, `char s[]`, `char s[50]` and `char *s` are the same type.
   - Outside a parameter list they differ: `char s[] = "hi";` is an array (size 3), `char *s = "hi";` is a pointer to a read-only literal.
   - `sizeof(s)` inside the function gives the pointer size, not the string length; use `strlen(s)`.
   - Add `const` (`const char *s`) when the function should not change the string.

   </blockquote>
   </details>

27. **Choose the correct statements:** *[nipu bhai mcq 80]*  
   (a) An entire array can be passed as argument to a function.  
   (b) A part of an array can be passed as argument to a function.  
   (c) Any change done to an array that is passed as an argument to a function will be local to the function.  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b).** You can pass a whole array (by its name) or a part of it (by the address of a middle element). Changes are **not** local, because the function works on the original memory.

   When an array is passed, C sends the address of an element, not a copy of the elements:

   - **Whole array:** `f(a)` passes `&a[0]`, so the function can reach every element.
   - **Part of an array:** `f(&a[3])` or `f(a + 3)` passes the address of element 3, so the function sees the array starting from there.

   ```c
   void clear(int *p, int n) { for (int i = 0; i < n; i++) p[i] = 0; }
   int a[6] = {1, 2, 3, 4, 5, 6};
   clear(a + 3, 3);   /* only a[3], a[4], a[5] become 0 */
   ```

   Because the function receives an address, any change it makes goes straight into the caller's array.

   **Why the other options are wrong:**

   - (a) True but incomplete; a part of an array can also be passed.
   - (b) True but incomplete; the whole array can also be passed.
   - (c) False: arrays are passed as addresses, so changes made inside the function are visible to the caller.

   **Remember for the exam:**

   - `a` and `&a[0]` give the same address; `a + i` equals `&a[i]`.
   - To stop a function from changing the array, declare the parameter `const int *p`.
   - To pass a real copy of an array by value, wrap it inside a `struct`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1200 10.** `arr` as a value is the address of its first element (1200), and `sizeof(arr)` is the size of the whole array, 5 × 2 = 10 bytes.

   Step 1: `int arr[] = {2, 3, 4, 1, 6};` has 5 elements, so its size is fixed at 5.

   Step 2: In `printf`, `arr` decays to the address of `arr[0]`. The question says the array begins at 1200, and `%u` prints it as an unsigned number: **1200**.

   Step 3: `sizeof` is the one place where an array does **not** decay into a pointer. It gives the size of the whole array: 5 elements × 2 bytes (the question's `int` size) = **10**.

   Output: `1200 10`. (The spaces inside `"% u % d"` are a typo; with real compilers you would write `"%u %d"`. On a modern 64-bit machine `int` is 4 bytes and an address should be printed with `%p`.)

   **Why the other options are wrong:**

   - (b) 5 is the number of elements, but `sizeof` gives bytes, not the count.
   - (c) 1210 would be the address just past the end (`arr + 5`), not the start.
   - (d) Wrong, because (a) matches.

   **Remember for the exam:**

   | Expression | Meaning | Value here |
   |---|---|---|
   | `arr` | address of `arr[0]` | 1200 |
   | `arr + 1` | address of `arr[1]` | 1202 |
   | `&arr + 1` | address after the whole array | 1210 |
   | `sizeof(arr)` | whole array size | 10 |
   | `sizeof(arr) / sizeof(arr[0])` | number of elements | 5 |

   - An array does not decay with `sizeof`, `&` and a string literal used to initialise a char array.

   </blockquote>
   </details>

29. **What is the default parameter passing method in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) Call by result  
   (b) Call by name  
   (c) Call by reference  
   (d) Call by value

   answer: d — Call by value  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Call by value.** C always passes a *copy* of each argument to the function, so changing the parameter does not change the caller's variable.

   In **call by value**, the value of the argument is copied into the function's parameter, which is a new local variable. The function works only on that copy.

   ```c
   void inc(int n) { n = n + 1; }
   int x = 5;
   inc(x);          /* x is still 5 */
   ```

   C has no built-in call by reference. To let a function change a caller's variable, you pass its address (`inc(&x)` with `void inc(int *n)`). Even then, the *address* itself is passed by value; the function just uses it to reach the original variable. This is called *simulating* call by reference.

   **Why the other options are wrong:**

   - (a) Call by result copies a value back at the end of the call; C does not use it.
   - (b) Call by name re-evaluates the argument on each use; it belongs to Algol 60, not C.
   - (c) Call by reference is built into C++ (`int &x`), but not into C. C needs explicit pointers.

   **Remember for the exam:**

   | Language | Default passing |
   |---|---|
   | C | call by value only |
   | C++ | value by default; reference with `&` |
   | Java | always by value (object references are copied) |
   | Algol 60 | call by name |
   | Fortran (classic) | call by reference |

   - Arrays seem to be passed "by reference" in C only because the array name becomes an address, which is then passed by value.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) f.** After `++argv`, `argv` points to `argv[1]` = `"friday"`; the first `*` gives that string, and the second `*` gives its first character, `'f'`.

   When a program is run from the command line, `main` receives:

   - `argc` = number of words on the command line (here 4).
   - `argv` = an array of pointers to those words:

   | Index | `argv[i]` |
   |---|---|
   | 0 | "myprog" |
   | 1 | "friday" |
   | 2 | "tuesday" |
   | 3 | "sunday" |

   Now trace `**++argv`:

   Step 1: `++argv` moves the pointer one step forward, from `argv[0]` to `argv[1]`. Prefix `++` happens first.

   Step 2: `*argv` is now `"friday"` (a `char *`).

   Step 3: `**argv` is the first character of `"friday"`, which is `'f'`.

   Step 4: `printf("%c", ...)` prints **f**.

   **Why the other options are wrong:**

   - (a) `m` would be `**argv` without the `++` (first letter of "myprog").
   - (c) `myprog` would need `printf("%s", *argv)` without moving the pointer.
   - (d) `friday` would need `%s` with `*++argv`; `%c` prints just one character.

   **Remember for the exam:**

   - `argv[0]` is the program name; `argv[argc]` is `NULL`.
   - `argc` is always at least 1.
   - `*++argv[1]` (different!) moves inside the string "friday" and gives `'r'`.
   - The full form is `int main(int argc, char *argv[])` or `char **argv`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) swap(x, y) cannot be used as the parameters are passed by value.** `a` and `b` are only copies of `x` and `y`, so swapping them inside the function leaves `x` and `y` unchanged.

   C uses **call by value**: each argument's value is copied into a new local parameter. When `swap(x, y)` runs, `a` and `b` are swapped correctly, but they are destroyed when the function returns. Nothing was written back to `x` or `y`.

   The working version passes the addresses and swaps through pointers:

   ```c
   void swap(int *a, int *b) {
       int temp = *a;   /* value at address a */
       *a = *b;
       *b = temp;
   }
   int x = 1, y = 2;
   swap(&x, &y);        /* now x = 2, y = 1 */
   ```

   **Why the other options are wrong:**

   - (a) The call is legal, but it only swaps the copies.
   - (b) The given function has `int` parameters. Passing `&x`, `&y` (type `int *`) is a type mismatch, and the body would swap the copied addresses, not the values.
   - (c) Having no return value is not the problem; a `void` function can change caller data when it is given pointers.

   **Remember for the exam:**

   - To change a caller's variable in C: pass its address (`&x`) and use `*` inside the function.
   - `scanf("%d", &x)` needs `&` for the same reason: it must write into `x`.
   - In C++ you can write `void swap(int &a, int &b)` and call `swap(x, y)`; C has no `&` references.
   - A swap without a temp: `a ^= b; b ^= a; a ^= b;` (fails if both point to the same variable).

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 0 0 0.** If an array is given fewer initial values than its size, C sets all the remaining elements to 0.

   `int a[5] = {2, 3};` gives values only for the first two elements. The C standard says the rest of the elements are initialized as if they were static objects, which means they become **0**. So the array is:

   | `a[0]` | `a[1]` | `a[2]` | `a[3]` | `a[4]` |
   |---|---|---|---|---|
   | 2 | 3 | 0 | 0 | 0 |

   `printf("%d %d %d", a[2], a[3], a[4]);` prints `0 0 0`.

   **Why the other options are wrong:**

   - (a) Garbage values appear only when a local array has **no** initializer at all, e.g. `int a[5];` inside a function.
   - (b) and (c) The missing elements are not copied from the given values; they are set to 0.

   **Remember for the exam:**

   - `int a[5] = {0};` is a quick way to set the whole array to zero.
   - `int a[5];` inside a function = garbage; `static int a[5];` or a global array = all zeros.
   - `int a[] = {2, 3};` makes an array of size 2 only.
   - Too many initializers (`int a[2] = {1, 2, 3};`) is a compile-time error/warning.
   - `char s[10] = "hi";` fills the remaining 7 characters with `'\0'`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Compiler error.** `a` is an array name, and an array name cannot be changed, so `a++` is rejected by the compiler.

   An array name stands for a fixed block of memory. In expressions it gives the address of its first element, but it is not a variable you can move. In C terms it is not a **modifiable lvalue** (an *lvalue* is something that can appear on the left of `=` and be changed). So `a++` (which means `a = a + 1`) is illegal. GCC reports: `lvalue required as increment operand`.

   A pointer is different. `p` is a normal variable holding an address, so `p++` is fine:

   ```c
   int a[] = {1, 2, 3, 4, 5}, j, *p = a;
   for (j = 0; j < 5; j++) {
       printf("%d", *p);   /* or a[j], or *(a + j) */
       p++;                /* allowed: p is a variable */
   }                       /* prints 12345 */
   ```

   Because the first loop contains `a++`, the whole program fails to compile and nothing is printed.

   **Why the other options are wrong:**

   - (a) 1234512345 would need both loops to run, but the code never compiles.
   - (b) 12345 would be the output if only the pointer loop existed.
   - (d) There is no dynamic memory allocation here, so no memory allocation error.

   **Remember for the exam:**

   - Not allowed: `a++`, `a = a + 1`, `a = b` (for arrays `a`, `b`).
   - Allowed: `*(a + 1)`, `a[1]`, `p = a`, `p++`.
   - `a[i]` is the same as `*(a + i)`, and even `i[a]`.
   - An array parameter (`void f(int a[])`) is really a pointer, so `a++` **is** allowed inside such a function.

   </blockquote>
   </details>

34. **What does scanf('%d%d', &a, &b) return?** *[nipu bhai mcq clouditorg exam]*  
   (a) Sum of a and b  
   (b) Number of inputs successfully read  
   (c) 0 on success  
   (d) Address of a

   answer: b — Number of inputs successfully read  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Number of inputs successfully read.** `scanf` returns how many input items it matched and stored; here it returns 2 when both numbers are read.

   `scanf("%d%d", &a, &b)` tries to read two integers. Its return value tells you how well it went:

   - **2** if both `a` and `b` were read and stored.
   - **1** if only `a` was read (for example, the user typed `5 x`).
   - **0** if the first input did not match (user typed letters).
   - **EOF** (usually −1) if input ended before anything was read.

   This is why loops are often written as:

   ```c
   while (scanf("%d", &n) == 1) {
       /* process n */
   }
   ```

   (Note: in C, single quotes are for one character, so the format string should be written `"%d%d"` with double quotes.)

   **Why the other options are wrong:**

   - (a) `scanf` never adds the numbers; it only reads them.
   - (c) It does not return 0 on success. 0 means *nothing* was matched.
   - (d) It returns an `int` count, not an address.

   **Remember for the exam:**

   | Function | Returns |
   |---|---|
   | `printf()` | number of characters printed |
   | `scanf()` | number of items read, or EOF |
   | `getchar()` | the character read (as `int`), or EOF |
   | `putchar(c)` | the character written, or EOF on error |
   | `gets()` / `fgets()` | pointer to the buffer, or NULL |

   - Example: `printf("%d", printf("Hello"));` prints `Hello5`.

   </blockquote>
   </details>

35. **What does putchar('A') return?** *[nipu bhai mcq clouditorg exam]*  
   (a) ASCII of 'A'  
   (b) 65 on success  
   (c) EOF on failure  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** On success `putchar('A')` returns the character it wrote, which is 65, the ASCII code of `'A'`; on failure it returns `EOF`.

   `putchar(c)` writes one character to the screen (standard output). Its return type is `int`:

   - **On success** it returns the same character it wrote, converted to `int`. For `'A'` that is **65**, the ASCII value of `'A'`. So (a) and (b) describe the same success value.
   - **On failure** (for example, the output cannot be written) it returns **EOF**, a negative constant (usually −1) defined in `<stdio.h>`.

   ```c
   int r = putchar('A');   /* prints A */
   printf(" %d", r);       /* prints 65 */
   ```

   Since all three options describe true parts of `putchar`'s behaviour, the best choice is "All of the above".

   **Why the other options are wrong** (each is only part of the full answer):

   - (a) Correct for success but leaves out the failure case.
   - (b) The same as (a), said with the number.
   - (c) Correct for failure but leaves out the success case.

   **Remember for the exam:**

   | Function | Purpose | Returns on success | On error |
   |---|---|---|---|
   | `putchar(c)` | write one char | the char (as int) | EOF |
   | `getchar()` | read one char | the char (as int) | EOF |
   | `puts(s)` | write string + newline | non-negative value | EOF |

   - ASCII: `'A'` = 65, `'a'` = 97, `'0'` = 48, space = 32.
   - Store `getchar()` in an `int`, not a `char`, so that EOF can be detected.

   </blockquote>
   </details>

36. **What does 'gets()' do?** *[nipu bhai mcq clouditorg exam]*  
   (a) Reads string with spaces until newline  
   (b) Reads string without spaces  
   (c) Reads character  
   (d) Reads from file

   answer: a — Reads string with spaces until newline  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Reads string with spaces until newline.** `gets()` reads a whole line from the keyboard, spaces included, stops at the newline, and replaces the newline with `'\0'`.

   `gets(buf)` reads characters from standard input (the keyboard) into the array `buf` until it meets a newline (Enter key) or end of file. The newline is not stored; a null character `'\0'` is put in its place so `buf` becomes a proper string. Unlike `scanf("%s", ...)`, it does **not** stop at a space, so "Hello World" is read in full.

   The big problem: `gets()` has no way to know the size of `buf`. If the user types more characters than the array can hold, it writes past the end (a **buffer overflow**). For this reason it was deprecated in C99 and **removed in C11**. Use `fgets()` instead:

   ```c
   char name[50];
   fgets(name, sizeof(name), stdin);   /* safe: reads at most 49 chars */
   ```

   **Why the other options are wrong:**

   - (b) Reading a word that stops at a space is what `scanf("%s", s)` does.
   - (c) Reading one character is the job of `getchar()` or `getc()`.
   - (d) Reading from a file uses `fgets()`, `fscanf()` or `fgetc()` with a `FILE *`; `gets()` reads only from standard input.

   **Remember for the exam:**

   | Function | Reads | Stops at | Keeps `'\n'`? |
   |---|---|---|---|
   | `scanf("%s", s)` | one word | space/tab/newline | No |
   | `gets(s)` | whole line | newline | No (removed in C11) |
   | `fgets(s, n, stdin)` | whole line | newline or n−1 chars | Yes |
   | `getchar()` | one character | – | – |

   - `puts()` is the output partner of `gets()`; it adds a newline after the string.

   </blockquote>
   </details>

37. **Which of the following is not an I/O function?** *[nipu bhai mcq clouditorg exam]*  
   (a) scanf  
   (b) printf  
   (c) strcpy  
   (d) getchar

   answer: c — strcpy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) strcpy.** `strcpy()` copies one string into another inside memory. It does not read from the keyboard or write to the screen, so it is not an I/O function.

   An *I/O (input/output) function* moves data between the program and the outside world, such as the keyboard, the screen or a file. In C these functions are declared in the header `<stdio.h>` ("standard input output").

   `strcpy()` belongs to a different family. It is declared in `<string.h>` and only works on strings already in memory:

   ```c
   char src[] = "Dhaka";
   char dst[10];
   strcpy(dst, src);   /* dst now holds "Dhaka" - nothing is printed or read */
   ```

   **Why the other options are wrong:**
   - (a) `scanf()`: reads formatted input from the keyboard, so it is an input function.
   - (b) `printf()`: writes formatted output to the screen, so it is an output function.
   - (d) `getchar()`: reads one character from the keyboard, so it is an input function.

   **Remember for the exam:**

   | Header | Typical functions |
   |---|---|
   | `<stdio.h>` | `printf`, `scanf`, `getchar`, `putchar`, `gets`, `puts`, `fgets`, `fopen` |
   | `<string.h>` | `strcpy`, `strcat`, `strcmp`, `strlen` |
   | `<math.h>` | `sqrt`, `pow`, `sin` |
   | `<stdlib.h>` | `malloc`, `free`, `atoi`, `exit` |

   - Formatted I/O: `printf`, `scanf`. Unformatted I/O: `getchar`, `putchar`, `gets`, `puts`.

   </blockquote>
   </details>

38. **Which function is used to print output in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) scanf()  
   (b) input()  
   (c) printf()  
   (d) display()

   answer: c — printf()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) printf().** `printf()` is the standard C library function that prints formatted output to the screen (the *standard output*, `stdout`).

   `printf` means "print formatted". Its first argument is a *format string*. Inside it, *format specifiers* such as `%d` or `%f` mark where the values of the other arguments are placed:

   ```c
   int age = 20;
   printf("Age = %d\n", age);   /* prints: Age = 20 */
   ```

   `printf()` returns the number of characters it printed.

   **Why the other options are wrong:**
   - (a) `scanf()`: takes input from the keyboard; it does not print.
   - (b) `input()`: this is a Python function, not a C library function.
   - (d) `display()`: there is no such standard C function.

   **Remember for the exam:**
   - `printf()` and `scanf()` are declared in `<stdio.h>`.
   - Common format specifiers: `%d` int, `%f` float, `%lf` double (in `scanf`), `%c` char, `%s` string, `%x` hexadecimal, `%o` octal, `%u` unsigned, `%p` pointer.
   - `puts()` prints a string and adds a newline; `putchar()` prints one character.
   - `printf()` returns the count of characters printed; `scanf()` returns the count of items read successfully.

   </blockquote>
   </details>

39. **Which header file is required for printf() function?** *[nipu bhai mcq clouditorg exam]*  
   (a) stdlib.h  
   (b) conio.h  
   (c) math.h  
   (d) stdio.h

   answer: d — stdio.h  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) stdio.h.** The declaration (prototype) of `printf()` is in the standard header `<stdio.h>`, so a program that uses `printf()` must write `#include <stdio.h>`.

   A *header file* is a file that holds declarations of library functions, macros and types. `#include` is a *preprocessor directive*: before compiling, it pastes the header's text into your file. This tells the compiler the name, return type and parameter types of `printf()`, so it can check every call.

   `stdio.h` stands for **st**andar**d** **i**nput **o**utput. It declares all the standard I/O functions: `printf`, `scanf`, `getchar`, `putchar`, `gets`, `puts`, `fgets`, `fopen`, `fclose`, and the type `FILE`.

   **Why the other options are wrong:**
   - (a) `stdlib.h`: general utilities such as `malloc`, `free`, `atoi`, `exit`, `rand`.
   - (b) `conio.h`: a non-standard Turbo C header for console functions like `clrscr()` and `getch()`.
   - (c) `math.h`: maths functions such as `sqrt`, `pow`, `sin`.

   **Remember for the exam:**
   - `<string.h>`: `strlen`, `strcpy`, `strcat`, `strcmp`.
   - `<ctype.h>`: `isdigit`, `isalpha`, `toupper`, `tolower`.
   - `#include <file.h>` searches the system folders; `#include "file.h"` searches the current folder first.
   - `conio.h` is not part of standard C.

   </blockquote>
   </details>

40. **Which function is used to take input from user in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) input()  
   (b) get()  
   (c) scanf()  
   (d) read()

   answer: c — scanf()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) scanf().** `scanf()` is the standard C function that reads formatted input from the keyboard (the *standard input*, `stdin`).

   `scanf` means "scan formatted". Like `printf()`, it uses a format string with specifiers such as `%d`. But it needs the **address** of each variable, given with the `&` (address-of) operator, so that it can store the value it reads there:

   ```c
   int n;
   scanf("%d", &n);   /* reads an integer into n */
   ```

   For a string (a `char` array) no `&` is needed, because an array name already acts as an address. `scanf("%s", ...)` stops reading at the first space.

   **Why the other options are wrong:**
   - (a) `input()`: a Python function, not C.
   - (b) `get()`: not a standard C function (C has `getchar()`, `gets()`, `fgets()`).
   - (d) `read()`: a low-level POSIX system call for files, not the standard way to read user input in C.

   **Remember for the exam:**
   - `scanf()` returns the number of items it read successfully (or `EOF` on end of input).
   - `getchar()` reads one character; `fgets()` reads a whole line safely.
   - Forgetting `&` in `scanf("%d", n)` is a classic bug.
   - `scanf()` is declared in `<stdio.h>`.

   </blockquote>
   </details>

41. **What is the return type of main() function in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) void  
   (b) float  
   (c) int  
   (d) char

   answer: c — int  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) int.** The C standard says `main()` returns an `int`. That value goes back to the operating system as the program's *exit status*.

   When a program ends, the operating system wants to know whether it finished well. By convention:
   - `return 0;` (or `EXIT_SUCCESS`) means success.
   - A non-zero value (or `EXIT_FAILURE`) means some error happened.

   The two standard forms are:

   ```c
   int main(void) { /* ... */ return 0; }
   int main(int argc, char *argv[]) { /* ... */ return 0; }
   ```

   Since C99, if control reaches the closing `}` of `main` without a `return`, the program behaves as if it returned 0.

   **Why the other options are wrong:**
   - (a) `void`: `void main()` is accepted by some old compilers such as Turbo C, but it is not standard C.
   - (b) `float` and (d) `char`: the exit status is an integer; these types are never the standard return type of `main`.

   **Remember for the exam:**
   - Every C program starts running from `main()`.
   - `argc` = number of command-line arguments; `argv` = array of argument strings; `argv[0]` is the program name.
   - In old C (C89), a function with no return type was assumed to return `int` ("implicit int").
   - `EXIT_SUCCESS` and `EXIT_FAILURE` are defined in `<stdlib.h>`.

   </blockquote>
   </details>

42. **Which of the following function is more appropriate for reading in a multi-word string?** *[nipu bhai mcq 725]*  
   (a) printf()  
   (b) scanf()  
   (c) gets()  
   (d) puts()

   answer: c — gets()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) gets().** Of the given functions, `gets()` is the one meant for reading a whole line, including spaces, so it can read a multi-word string such as `Hello World`.

   `gets()` reads characters from the keyboard until it meets a newline (Enter). It stores them in a `char` array and replaces the newline with the null character `'\0'`, which marks the end of a C string. Because it does not stop at spaces, the full sentence is stored.

   `scanf("%s", str)` is different: it stops at the first *whitespace* (space, tab or newline). So if you type `Hello World`, it stores only `Hello`.

   ```c
   char s[50];
   gets(s);            /* input: Hello World -> s = "Hello World" */
   scanf("%s", s);     /* input: Hello World -> s = "Hello" */
   ```

   **Why the other options are wrong:**
   - (a) `printf()` and (d) `puts()`: these are output functions; they print, they do not read.
   - (b) `scanf()`: with `%s` it reads only one word.

   **Remember for the exam:**
   - `gets()` has no way to know the size of the array, so long input overflows it (*buffer overflow*). It was deprecated in C99 and removed in C11.
   - The safe replacement is `fgets(str, size, stdin)`; it keeps the newline in the string.
   - `puts(str)` prints a string and adds a newline at the end.
   - `scanf("%[^\n]", str)` is another way to read a line with spaces.

   </blockquote>
   </details>

43. **Out of fgets() and gets() which function is safe to use?** *[nipu bhai mcq 726]*  
   (a) gets()  
   (b) fgets()  
   (c) ==  
   (d) None of the above

   answer: b — fgets()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) fgets().** `fgets()` is safe because you tell it the size of the buffer, so it never writes more characters than the array can hold. `gets()` has no size limit and can overflow the array.

   A *buffer* is the character array where the input is stored. A *buffer overflow* happens when a function writes past the end of that array. This can crash the program or let an attacker change other data in memory.

   ```c
   char s[10];
   gets(s);                    /* unsafe: typing 50 characters overflows s */
   fgets(s, sizeof(s), stdin); /* safe: reads at most 9 characters + '\0' */
   ```

   `fgets(str, n, stream)` reads at most `n - 1` characters, stops at a newline or end of file, and always adds the null character `'\0'` at the end. Because `gets()` was so dangerous, it was deprecated in C99 and removed completely in C11.

   **Why the other options are wrong:**
   - (a) `gets()`: no bounds checking, so it is the unsafe one.
   - (c) `==`: this is the equality operator, not a function; the option makes no sense here.
   - (d) None of the above: wrong, because `fgets()` is safe.

   **Remember for the exam:**

   | Point | `gets()` | `fgets()` |
   |---|---|---|
   | Size limit | none | yes (`n - 1` chars) |
   | Keeps the newline `\n` | no | yes, if it fits |
   | Input source | only `stdin` | any stream (`stdin` or a file) |
   | Status in standard C | removed in C11 | standard |

   </blockquote>
   </details>

44. **If the two strings are identical, then strcmp() function returns** *[nipu bhai mcq 725]*  
   (a) -1  
   (b) 1  
   (c) 0  
   (d) Yes

   answer: c — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 0.** `strcmp(s1, s2)` returns 0 when the two strings are exactly the same, character by character.

   `strcmp()` is declared in `<string.h>`. It compares two strings one character at a time, using the characters' ASCII codes, and stops at the first difference or at the end of the strings:

   | Situation | Return value |
   |---|---|
   | `s1` and `s2` are identical | `0` |
   | `s1` comes before `s2` (first different char of `s1` is smaller) | a negative number |
   | `s1` comes after `s2` | a positive number |

   ```c
   strcmp("cat", "cat");   /* 0 */
   strcmp("cat", "cow");   /* negative, because 'a' < 'o' */
   strcmp("b", "a");       /* positive */
   ```

   The standard only promises "negative", "zero" or "positive", not exactly -1 or 1.

   **Why the other options are wrong:**
   - (a) -1: a negative value means the first string is smaller, not equal (and the exact value is not always -1).
   - (b) 1: a positive value means the first string is greater.
   - (d) Yes: `strcmp()` returns an `int`, never a word like "Yes".

   **Remember for the exam:**
   - So the test for equal strings is `if (strcmp(a, b) == 0)`. Writing `a == b` compares addresses, not contents.
   - `strcmp()` is case-sensitive: `strcmp("A", "a")` is negative because 'A' = 65 and 'a' = 97.
   - `strncmp(s1, s2, n)` compares only the first `n` characters.
   - Other `<string.h>` functions: `strlen` (length without `'\0'`), `strcpy` (copy), `strcat` (join).

   </blockquote>
   </details>

45. **What will happen if in a C program you assign a value to an array element whose subscript exceeds the size of array?** *[nipu bhai mcq 722]*  
   (a) The element will be set to 0.  
   (b) The compiler would report an error.  
   (c) The program may crash if some important data gets overwritten.  
   (d) The array size would appropriately grow.

   answer: c — The program may crash if some important data gets overwritten.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The program may crash if some important data gets overwritten.** C does no bounds checking on arrays, so writing past the end silently overwrites whatever memory lies there. The result is *undefined behaviour*.

   *Bounds checking* means testing, at run time, that an index is between 0 and size − 1. Languages such as Java do this and throw an exception. C does not. For `int a[5];`, the statement `a[10] = 7;` still compiles. At run time the value 7 is simply written to the address where `a[10]` would be.

   That memory may belong to another variable, to the function's return address, or to the operating system. So the program may:
   - seem to work normally,
   - give wrong values in other variables,
   - crash with a *segmentation fault* (an illegal memory access).

   The C standard calls this *undefined behaviour*: the language promises nothing about what happens.

   **Why the other options are wrong:**
   - (a) The element is not set to 0; the value you assign is written to the wrong memory.
   - (b) The compiler normally does not report an error, because it does not check indexes (some compilers may only give a warning for a constant index).
   - (d) A C array has a fixed size; it never grows by itself.

   **Remember for the exam:**
   - Valid indexes of `int a[n]` are `0` to `n - 1`.
   - Writing past an array's end is called a *buffer overflow*; it is a common security hole.
   - `sizeof(a) / sizeof(a[0])` gives the number of elements of an array.
   - Java throws `ArrayIndexOutOfBoundsException`; C gives undefined behaviour.

   </blockquote>
   </details>

46. **What is function?** *[nipu bhai mcq 721]*  
   (a) Function is a block of statements that perform some specific task.  
   (b) Function is the fundamental modular unit. A function is usually designed to perform a specific task.  
   (c) Function is a block of code that performs a specific task. It has a name and it is reusable  
   (d) All the above

   answer: d — All the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All the above.** Each of the three statements describes a function correctly: it is a named, reusable block of code that does one specific task, and it is the basic modular unit of a C program.

   A *function* is a group of statements with a name. You write it once and *call* it (run it) by name as many times as you need. This gives three benefits:
   - **Modularity:** a big program is split into small parts, each doing one job.
   - **Reusability:** the same code is used again without rewriting it.
   - **Easier debugging:** a fault can be found inside one small function.

   ```c
   int add(int a, int b) {   /* function definition */
       return a + b;
   }
   int main(void) {
       int s = add(2, 3);     /* function call: s = 5 */
       return 0;
   }
   ```

   **Why the single options are not enough:**
   - (a), (b) and (c) are each true, but each gives only part of the picture. Since all three are correct, "All the above" is the best answer.

   **Remember for the exam:**
   - Parts of a function: return type, name, parameter list, body.
   - Three steps: *declaration* (prototype), *definition* (body), *call*.
   - *Library functions* come with C (`printf`, `sqrt`); *user-defined functions* are written by the programmer.
   - Every C program must have exactly one `main()` function; execution starts there.
   - A function that returns nothing has return type `void`.

   </blockquote>
   </details>

47. **The Default Parameter Passing Mechanism is called as** *[nipu bhai mcq 721]*  
   (a) Call by Value  
   (b) Call by Reference  
   (c) Call by Address  
   (d) Call by Name

   answer: a — Call by Value  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Call by Value.** In C, arguments are passed by value by default: the function gets a *copy* of each argument, so changing the parameter inside the function does not change the caller's variable.

   *Actual parameters* are the values written in the call; *formal parameters* are the variables in the function's definition. In call by value, the value of each actual parameter is copied into the formal parameter. The two live in different memory locations.

   ```c
   void change(int x) { x = 100; }    /* changes only the copy */

   int main(void) {
       int a = 5;
       change(a);
       printf("%d", a);               /* prints 5 */
       return 0;
   }
   ```

   To let a function change the caller's variable, C passes its **address** with a pointer: `change(&a)` with `void change(int *x) { *x = 100; }`. This is often called *call by reference* (or call by address), but technically the pointer itself is still passed by value.

   **Why the other options are wrong:**
   - (b) Call by Reference: C has no true reference parameters; it is only simulated with pointers (C++ has real references, `int &x`).
   - (c) Call by Address: possible with pointers, but you must ask for it; it is not the default.
   - (d) Call by Name: used in old languages such as ALGOL 60, not in C.

   **Remember for the exam:**

   | Method | What is passed | Can change the original? |
   |---|---|---|
   | Call by value | a copy of the value | no |
   | Call by reference / address | the address (pointer) | yes |

   - Arrays look like they are passed "by reference", because the array name turns into a pointer to its first element.
   - The classic test: a `swap(int a, int b)` function written with call by value does not swap the caller's variables.

   </blockquote>
   </details>

48. **int testarray[3][2][2] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12};** *[nipu bhai mcq 722]*  
   What value does testarray[2][1][0] in the sample code above contain? [nipu bhai mcq 722]

   (a) 11  
   (b) 7  
   (c) 5  
   (d) 9

   answer: a — 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 11.** C stores the array in *row-major order* and fills it from the flat list in that order, so `testarray[2][1][0]` is the 11th value, which is 11.

   `int testarray[3][2][2]` is a *3D array*: 3 blocks, each block has 2 rows, each row has 2 columns. That is 3 × 2 × 2 = 12 integers. *Row-major order* means the last index changes fastest: first `[0][0][0]`, `[0][0][1]`, then `[0][1][0]`, and so on.

   For `a[X][Y][Z]`, the position (counting from 0) of `a[i][j][k]` is:

   $$\text{position} = i \times (Y \times Z) + j \times Z + k$$

   **Step 1:** Here Y = 2 and Z = 2, so one block holds 2 × 2 = 4 values.

   **Step 2:** For `[2][1][0]`: position = 2 × 4 + 1 × 2 + 0 = 10.

   **Step 3:** Position 10 is the 11th value of the list {1, 2, ..., 12}, which is **11**.

   The same list written as blocks:

   | Block i | Row j = 0 | Row j = 1 |
   |---|---|---|
   | 0 | 1, 2 | 3, 4 |
   | 1 | 5, 6 | 7, 8 |
   | 2 | 9, 10 | **11**, 12 |

   ![A 3D array shown as a stack of 2D arrays, each cell labelled with its block, row and column index](images/c-programming-3d-array-breakdown.webp)
   *Figure: A 3D array is a stack of 2D arrays. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) 7 is `testarray[1][1][0]`.
   - (c) 5 is `testarray[1][0][0]`.
   - (d) 9 is `testarray[2][0][0]`.

   **Remember for the exam:**
   - C uses row-major order; Fortran uses column-major order.
   - 2D address: `base + (i × cols + j) × size`.
   - Only the first dimension may be left empty: `int a[][2][2] = {...};`.
   - Missing values in an initializer list become 0.

   </blockquote>
   </details>

49. **Prototype of a function means ______** *[nipu bhai mcq 725]*  
   (a) Name of Function  
   (b) Output of Function  
   (c) Declaration of Function  
   (d) Input of a Function

   answer: c — Declaration of Function  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Declaration of Function.** A function prototype is a declaration that tells the compiler the function's name, its return type, and the number and types of its parameters, before the function is used.

   The compiler reads a file from top to bottom. If `main()` calls a function whose body comes later, the compiler needs to know about it in advance. The prototype gives that information, so the compiler can check every call: the right number of arguments, the right types, and the right use of the return value.

   ```c
   int add(int, int);          /* prototype (declaration) - ends with ; */

   int main(void) {
       printf("%d", add(2, 3));
       return 0;
   }

   int add(int a, int b) {     /* definition - has a body */
       return a + b;
   }
   ```

   Parameter names are optional in a prototype: `int add(int, int);` is valid.

   **Why the other options are wrong:**
   - (a) Name of Function: the name is only one part of a prototype.
   - (b) Output of Function: the return type is only one part; the output itself comes only when the function runs.
   - (d) Input of a Function: the parameter types are only one part.

   **Remember for the exam:**
   - Declaration (prototype) = no body, ends with `;`. Definition = has a body `{ }`.
   - A function may be declared many times but defined only once.
   - Prototypes of library functions are in header files, such as `printf` in `<stdio.h>`.
   - A function *signature* = name + parameter types.

   </blockquote>
   </details>

50. **What is right way to Initialization array?** *[nipu bhai mcq 720]*  
   (a) int num[6] = { 2, 4, 12, 5, 45, 5 } ;  
   (b) int n{} = { 2, 4, 12, 5, 45, 5 } ;  
   (c) int n{6} = { 2, 4, 12 } ;  
   (d) int n(6) = { 2, 4, 12, 5, 45, 5 } ;

   answer: a — int num[6] = { 2, 4, 12, 5, 45, 5 } ;  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) `int num[6] = { 2, 4, 12, 5, 45, 5 } ;`** In C an array is declared with square brackets `[ ]` for its size, and it is initialized with a list of values inside curly braces `{ }`.

   The general form is:

   ```c
   type name[size] = { value0, value1, ... };
   ```

   So `int num[6] = {2, 4, 12, 5, 45, 5};` makes an array of 6 integers with `num[0] = 2` and `num[5] = 5`.

   Other valid forms:

   ```c
   int a[]  = {1, 2, 3};   /* size is counted: 3 */
   int b[5] = {1, 2};      /* b = {1, 2, 0, 0, 0} - the rest become 0 */
   int c[5] = {0};         /* all five elements are 0 */
   ```

   **Why the other options are wrong:**
   - (b) `int n{} = {...};`: braces cannot hold the array size in C.
   - (c) `int n{6} = {...};`: same mistake; the size must be in `[ ]`.
   - (d) `int n(6) = {...};`: round brackets declare a function, not an array.

   **Remember for the exam:**
   - Array index starts at 0; the last index is size − 1.
   - Giving more values than the size (`int a[2] = {1, 2, 3};`) is a compile error.
   - Elements of an array are stored in contiguous (side-by-side) memory.
   - A string can be initialized as `char s[] = "Hi";` which has size 3 because of the hidden `'\0'`.

   </blockquote>
   </details>

## Operators & Expressions (42)

1. **a << 1 is equivalent to** *[nipu bhai mcq 34]*  
   (a) Multiplying a by 2  
   (b) Dividing a by 2  
   (c) Adding 2 to a  
   (d) None of these

   answer: a — Multiplying a by 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Multiplying a by 2.** `a << 1` shifts every bit of `a` one place to the left and puts a 0 at the right end. In binary that is the same as multiplying by 2, as long as no 1-bit falls off the left end (no overflow).

   The *left shift operator* `<<` moves the bits of its left operand to the left by the number of places given on the right. Each place to the left doubles the value, just as adding a 0 at the end of a decimal number multiplies it by 10.

   Example with `a = 5`:

   | Expression | Binary | Decimal |
   |---|---|---|
   | `a` | `0000 0101` | 5 |
   | `a << 1` | `0000 1010` | 10 |
   | `a << 2` | `0001 0100` | 20 |

   So in general `a << n` equals `a × 2^n` for a non-negative `a` whose result still fits in the type.

   **Why the other options are wrong:**
   - (b) Dividing by 2 is done by the right shift: `a >> 1`.
   - (c) Adding 2 has nothing to do with shifting bits.
   - (d) None of these: wrong, because (a) is correct.

   **Remember for the exam:**
   - `a >> n` equals `a / 2^n` for a non-negative `a` (the fraction is dropped).
   - In a left shift the leftmost bit (MSB) is lost; in a right shift the rightmost bit (LSB) is lost.
   - Shifting by a negative amount, or by at least the width of the type (e.g. `1 << 32` for a 32-bit int), is undefined behaviour.
   - Left-shifting a negative signed number is undefined behaviour in C.

   </blockquote>
   </details>

2. **The most significant bit will be lost in which of the following operations?** *[nipu bhai mcq 34]*  
   (a) >>  
   (b) Complementation  
   (c) <<  
   (d) None of these

   answer: c — <<  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) <<.** A left shift moves every bit one place to the left. The leftmost bit, the *most significant bit* (MSB), has no place to go, so it is discarded, and a 0 enters at the right.

   The *most significant bit* (MSB) is the leftmost bit, the one with the highest place value. The *least significant bit* (LSB) is the rightmost bit.

   In the figure, the 5-bit value `10101` is shifted left by one. Each bit moves one step to the left. The old MSB (1) falls off the left end and is lost, and a new 0 is inserted at the LSB end, giving `01010`.

   ![Left shift operator: each bit moves one place left, the MSB is discarded and a 0 is inserted at the LSB end](images/c-programming-left-shift-operator.webp)
   *Figure: Left shift by one place. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) `>>` (right shift): bits move to the right, so it is the **LSB** that is lost, not the MSB.
   - (b) Complementation (`~`): every bit is flipped (0 to 1, 1 to 0); no bit is lost.
   - (d) None of these: wrong, because `<<` loses the MSB.

   **Remember for the exam:**

   | Operation | Bit lost | New bit enters | Effect (non-negative value) |
   |---|---|---|---|
   | `x << 1` | MSB | 0 at the right | × 2 |
   | `x >> 1` | LSB | 0 at the left (for unsigned) | ÷ 2 |
   | `~x` | none | none | flips all bits |

   - For a negative signed number, `>>` usually copies the sign bit in from the left (*arithmetic shift*), but this is implementation-defined in C.
   - In two's complement, `~x` equals `-x - 1`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2 and 4.** The `||` (logical OR) operator is evaluated from left to right, and it stops as soon as one operand is true, because the whole result is then already known to be true.

   The *logical OR* operator gives 1 (true) if at least one of its operands is non-zero, and 0 (false) only if both are zero. C uses *short-circuit evaluation*: it checks the left operand first, and if that is true it does not evaluate the right operand at all. There is a *sequence point* after the left operand, so its side effects finish before the right side starts.

   ```c
   int i = 0;
   if (1 || i++) { }      /* i++ never runs, so i stays 0 */
   ```

   Matching the statements in the question:
   - Statement 1 (stops when one part is false): wrong. A false part does not settle an OR; that rule belongs to `&&`.
   - Statement 2 (stops when one part is true and gives the result): correct.
   - Statement 3 (right to left): wrong.
   - Statement 4 (left to right): correct.

   So statements 2 and 4 are true.

   **Why the other options are wrong:**
   - (a) "1 and 3": both statements are false.
   - (c) "3 and 4": statement 3 is false.
   - (d) "All of these": statements 1 and 3 are false.

   **Remember for the exam:**

   | Operator | Evaluates | Stops early when | Result then |
   |---|---|---|---|
   | `&&` | left to right | left side is false (0) | 0 |
   | `\|\|` | left to right | left side is true (non-zero) | 1 |

   - Precedence: `!` > `&&` > `||`.
   - The result of `&&`, `||` and `!` is always 0 or 1.
   - The bitwise operators `&` and `|` do not short-circuit.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Exchanges (a) and (b).** The three statements use addition and subtraction to swap the two values without any third (temporary) variable.

   The code is written in Pascal style (`:=` means assignment), but the idea is the same in C. Let the starting values be a = A and b = B.

   **Step 1:** `a := a + b;` gives a = A + B, b = B.

   **Step 2:** `b := a - b;` gives b = (A + B) − B = **A**. Now b holds the old a.

   **Step 3:** `a := a - b;` gives a = (A + B) − A = **B**. Now a holds the old b.

   Example with a = 3, b = 7:

   | After | a | b |
   |---|---|---|
   | start | 3 | 7 |
   | `a := a + b` | 10 | 7 |
   | `b := a - b` | 10 | 3 |
   | `a := a - b` | 7 | 3 |

   The values are exchanged.

   **Why the other options are wrong:**
   - (b) and (c): nothing is doubled; the final values are just the two original values in swapped places.
   - (d): the values do change places, so they are not unchanged.

   **Remember for the exam:**
   - Swap without a temporary using XOR: `a = a ^ b; b = a ^ b; a = a ^ b;`
   - Swap using multiplication/division: `a = a * b; b = a / b; a = a / b;` (fails if one value is 0).
   - The add/subtract method can overflow if `a + b` is too large for the type.
   - The XOR and arithmetic tricks give 0 if both names refer to the same memory location (e.g. swapping `x[i]` with `x[i]`).
   - The usual safe swap uses one temporary variable: `t = a; a = b; b = t;`

   </blockquote>
   </details>

5. **The order in which actual arguments are evaluated in a function call** *[nipu bhai mcq 66]*  
   (a) Is from the left  
   (b) Is from the right.  
   (c) Is compiler-dependent  
   (d) None of the above

   answer: c — Is compiler-dependent  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Is compiler-dependent.** The C standard does not fix the order in which the arguments of a function call are evaluated. Each compiler may choose its own order, so the order is *unspecified*.

   When you call `f(x(), y())`, C promises only that both `x()` and `y()` are fully evaluated before `f` starts (there is a *sequence point* just before the call). It does not say whether `x()` or `y()` runs first. Many compilers on x86 happen to evaluate from right to left, but this is not a rule of the language, and it can change with the compiler or optimization level.

   This matters when arguments have *side effects* (they change a variable):

   ```c
   int i = 1;
   printf("%d %d", i, i++);   /* may print "2 1" or "1 1" - undefined behaviour */
   ```

   Here `i` is modified and also read with no sequence point between them, so the behaviour is actually *undefined*: the standard puts no limit on the result.

   **Why the other options are wrong:**
   - (a) and (b): C requires neither left-to-right nor right-to-left order.
   - (d) None of the above: wrong, because (c) is the correct description.

   **Remember for the exam:**
   - *Unspecified behaviour*: the standard allows several choices (e.g. argument order).
   - *Undefined behaviour*: no rules at all (e.g. `i = i++;`, or `f(i, i++)`).
   - Operators that do fix order of evaluation: `&&`, `||`, `?:` and the comma operator `,`.
   - The commas that separate function arguments are not the comma operator.

   </blockquote>
   </details>

6. **What will be the value of the following assignment expression?** *[nipu bhai mcq 76]*  
   ```c
   (x = foo())!= 1 considering foo() returns 2
   ```

   (a) 2  
   (b) True  
   (c) 1  
   (d) 0

   answer: c — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1.** First `x = foo()` stores 2 in `x`, and this assignment has the value 2. Then `2 != 1` is true, and in C a true comparison has the value 1.

   Two rules of C explain this:
   - An *assignment expression* such as `x = foo()` has a value: the value stored in the left operand after the assignment, here 2.
   - A *relational* or *equality* operator (`<`, `>`, `==`, `!=`, ...) always gives an `int`: 1 for true, 0 for false.

   **Step 1:** The parentheses make the assignment happen first: `x = 2`, and `(x = foo())` has the value 2.

   **Step 2:** The comparison is `2 != 1`, which is true.

   **Step 3:** True is represented as `1`, so the whole expression is **1**, while `x` keeps the value 2.

   Without the parentheses the meaning changes, because `!=` has higher precedence than `=`:

   ```c
   x = foo() != 1;     /* means x = (foo() != 1); so x becomes 1 */
   (x = foo()) != 1;   /* x becomes 2; the expression's value is 1 */
   ```

   **Why the other options are wrong:**
   - (a) 2: this is the value of `x` (and of the inner assignment), not of the whole expression.
   - (b) True: C has no `True` value printed by an expression; true is the integer 1.
   - (d) 0: that would be the result if the comparison were false.

   **Remember for the exam:**
   - Precedence (high to low): arithmetic > relational (`< > <= >=`) > equality (`== !=`) > `&&` > `||` > `?:` > assignment.
   - The common pattern `if ((c = getchar()) != EOF)` needs these parentheses for the same reason.
   - `if (x = 5)` assigns 5 and is always true; `if (x == 5)` compares.

   </blockquote>
   </details>

7. **Which combination of the integer variables x, y and z makes the variable a get the value 4 in the following expression?** *[nipu bhai mcq 76]*  
   ```c
   a = (x > y)? ((x > z)? x : z): ((y > z)? y : z)
   ```

   (a) x = 3, y = 4, z = 2  
   (b) x = 6, y = 5, z = 3  
   (c) x = 6, y = 3,z = 5  
   (d) x = 5, y = 4, z = 5

   answer: a — x = 3, y = 4, z = 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) x = 3, y = 4, z = 2.** The nested conditional expression returns the largest of x, y and z. Only in option (a) is the largest value 4.

   The *conditional (ternary) operator* `cond ? A : B` gives `A` when `cond` is true (non-zero) and `B` when it is false. Here it is nested:
   - If `x > y`, the answer is the bigger of x and z: `(x > z) ? x : z`.
   - Otherwise, the answer is the bigger of y and z: `(y > z) ? y : z`.

   So `a` gets the maximum of the three numbers.

   Tracing each option:

   | Option | x > y? | Next test | a |
   |---|---|---|---|
   | (a) 3, 4, 2 | 3 > 4 false | 4 > 2 true, so y | **4** |
   | (b) 6, 5, 3 | 6 > 5 true | 6 > 3 true, so x | 6 |
   | (c) 6, 3, 5 | 6 > 3 true | 6 > 5 true, so x | 6 |
   | (d) 5, 4, 5 | 5 > 4 true | 5 > 5 false, so z | 5 |

   Only option (a) gives `a = 4`.

   **Why the other options are wrong:**
   - (b) and (c) give 6.
   - (d) gives 5.

   **Remember for the exam:**
   - The ternary operator is the only operator in C with three operands.
   - It is right-associative: `a ? b : c ? d : e` means `a ? b : (c ? d : e)`.
   - Only one of the two branches is evaluated.
   - Largest of two: `max = (a > b) ? a : b;`

   </blockquote>
   </details>

8. **The minimum number of temporary variables needed to swap the contents of two variables is** *[nipu bhai mcq 79]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 0

   answer: d — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 0.** Two variables can be swapped with no temporary variable at all, by using arithmetic (+ and −) or the bitwise XOR operator.

   A *temporary variable* is an extra variable used only to hold one value for a moment. The usual swap needs one:

   ```c
   t = a; a = b; b = t;
   ```

   But the same result can be reached with zero extra variables:

   ```c
   /* method 1: addition and subtraction */
   a = a + b;   /* a holds the sum      */
   b = a - b;   /* b = old a            */
   a = a - b;   /* a = old b            */

   /* method 2: XOR (^) */
   a = a ^ b;
   b = a ^ b;   /* b = old a */
   a = a ^ b;   /* a = old b */
   ```

   XOR works because `x ^ x = 0` and `x ^ 0 = x`, so XOR-ing the same value twice cancels it out.

   **Why the other options are wrong:**
   - (a) 1: one temporary is the common way, but it is not the minimum.
   - (b) 2 and (c) 3: more temporaries are never needed.

   **Remember for the exam:**
   - Method 3: `a = a * b; b = a / b; a = a / b;` (fails when a value is 0).
   - The add/subtract method can overflow for large values.
   - If both names point to the same memory location, the XOR trick sets the value to 0, so check `if (&a != &b)` first.
   - In practice the temporary-variable swap is clearer and often just as fast.

   </blockquote>
   </details>

9. **The purpose of the following program fragment** *[nipu bhai mcq 79]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Exchange (swap) the contents of s and b.** The three statements swap the two integers using addition and subtraction, without a temporary variable.

   Let the starting values be s = S and b = B.

   **Step 1:** `b = s + b;` gives b = S + B (s is still S).

   **Step 2:** `s = b - s;` gives s = (S + B) − S = **B**. Now s holds the old b.

   **Step 3:** `b = b - s;` gives b = (S + B) − B = **S**. Now b holds the old s.

   Example with s = 2 and b = 9:

   | After | s | b |
   |---|---|---|
   | start | 2 | 9 |
   | `b = s + b` | 2 | 11 |
   | `s = b - s` | 9 | 11 |
   | `b = b - s` | 9 | 2 |

   The two values have changed places. (The printed fragment is missing the semicolons after the second and third lines; in real C code they are needed.)

   **Why the other options are wrong:**
   - (a) Only transferring s to b would lose the old b; here s also gets the old b.
   - (b) Same problem in the other direction: both variables change.
   - (d) No minus sign is applied; the values stay positive and are only exchanged.

   **Remember for the exam:**
   - Minimum temporary variables needed to swap: 0.
   - XOR swap: `s ^= b; b ^= s; s ^= b;`
   - The sum `s + b` may overflow if both values are very large.
   - Swapping inside a function needs pointers: `void swap(int *p, int *q)`.

   </blockquote>
   </details>

10. **Let a, b be two positive integers. Which of the following options correctly relates / and %?** *[nipu bhai mcq 81]*  
   (a) b= (a/b) b + a%b  
   (b) a = (a/b) b + a%b  
   (c) b= (8%) b + a/b  
   (d) a (a% b)+ a/b

   answer: b — a = (a/b) b + a%b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) a = (a/b) b + a%b**, that is, `a = (a / b) * b + a % b`. The quotient times the divisor plus the remainder always gives back the original number (the dividend).

   For integers, `/` gives the *quotient* with the fraction dropped, and `%` gives the *remainder*. This is the same rule as long division in school:

   $$\text{dividend} = \text{quotient} \times \text{divisor} + \text{remainder}$$

   Here `a` is the dividend and `b` is the divisor, so `a = (a / b) * b + a % b`.

   Example with a = 17, b = 5:
   - `a / b` = 3 (3.4 with the fraction dropped)
   - `a % b` = 2
   - `(a / b) * b + a % b` = 3 × 5 + 2 = 17 = a. Correct.

   **Why the other options are wrong:**
   - (a) The right side gives back `a`, not `b` (17 ≠ 5 in the example).
   - (c) and (d) are garbled and do not follow the division rule.

   **Remember for the exam:**
   - `%` works only on integer types in C; for `float`/`double` use `fmod()` from `<math.h>`.
   - Since C99, integer division truncates toward zero, so `-7 / 2 = -3` and `-7 % 2 = -1`: the remainder takes the sign of the dividend.
   - The identity `a == (a/b)*b + a%b` holds for negative numbers too.
   - Dividing by zero with `/` or `%` is undefined behaviour.

   </blockquote>
   </details>

11. **If y is of integer type then the expressions:** *[nipu bhai mcq 81]*  
   $3 \times (y - 8)/9$ and $(y - 8)/9 \times 3$.

   (a) Must yield the same value  
   (b) Must yield different values  
   (c) May or may not yield the same value  
   (d) None of the above

   answer: c — May or may not yield the same value  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) May or may not yield the same value.** Integer division drops the fraction, so the result depends on whether you multiply by 3 before or after dividing by 9.

   In C, when both operands of `/` are integers, the result is also an integer and the fractional part is thrown away (*truncation*). So the order of operations matters.

   - Expression 1: `3 * (y - 8) / 9`. Operators `*` and `/` have the same precedence and group left to right, so this is `(3 * (y - 8)) / 9`: multiply first, then divide.
   - Expression 2: `(y - 8) / 9 * 3`. This is `((y - 8) / 9) * 3`: divide first (losing the fraction), then multiply.

   **Case 1, they differ:** y = 11, so y − 8 = 3.
   - Expression 1: (3 × 3) / 9 = 9 / 9 = **1**.
   - Expression 2: (3 / 9) × 3 = 0 × 3 = **0**.

   **Case 2, they agree:** y = 17, so y − 8 = 9.
   - Expression 1: 27 / 9 = **3**.
   - Expression 2: (9 / 9) × 3 = **3**.

   They are equal whenever y − 8 is a multiple of 9, and can differ otherwise.

   **Why the other options are wrong:**
   - (a) Case 1 shows they need not be equal.
   - (b) Case 2 shows they need not be different.
   - (d) Option (c) is correct.

   **Remember for the exam:**
   - `5 / 2` is 2, but `5.0 / 2` is 2.5: if either operand is floating point, real division is used.
   - `*`, `/` and `%` have equal precedence and are left-associative.
   - To keep accuracy in integer code, multiply before dividing (watch for overflow).

   </blockquote>
   </details>

12. **The following code fragment:** *[nipu bhai mcq 81]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Prints 6 or 8 depending on the compiler implementation.** The code changes `y` in one operand of `+` and reads `y` in the other operand, and C does not say which operand is evaluated first.

   The intended code is `x = (y *= 2) + (z = a = y);` (the space in `y* =` is a printing error; `*=` must be written as one token).

   `*=` is a *compound assignment*: `y *= 2` means `y = y * 2`. C does not fix the order in which the two operands of `+` are evaluated. There are two possible orders:

   **Order 1, left operand first:**
   - `y *= 2` makes y = 4, value 4.
   - `z = a = y` reads the new y: z = a = 4, value 4.
   - x = 4 + 4 = **8**.

   **Order 2, right operand first:**
   - `z = a = y` reads the old y: z = a = 2, value 2.
   - `y *= 2` makes y = 4, value 4.
   - x = 4 + 2 = **6**.

   Most compilers (for example GCC) evaluate left first here and print 8, but another compiler may print 6. Strictly by the C standard, modifying `y` and reading it without a *sequence point* (a point where all earlier side effects are complete) is *undefined behaviour*, so no result is guaranteed. Among the given options, (c) is the accepted answer.

   **Why the other options are wrong:**
   - (a) and (b): each is only one possible result; neither is guaranteed.
   - (d) With `*=` written correctly the code is syntactically valid.

   **Remember for the exam:**
   - The order of evaluating operands of `+`, `*`, `==` and of function arguments is not fixed in C.
   - Only `&&`, `||`, `?:` and the comma operator guarantee left-to-right order.
   - Classic undefined examples: `i = i++;`, `a[i] = i++;`, `printf("%d %d", i, i++);`.
   - Safe rewrite: `y *= 2; z = a = y; x = y + z;` always gives 8.

   </blockquote>
   </details>

13. **The expression 5-2-3 5-2 will evaluate to 18, if** *[nipu bhai mcq 81]*  
   (a) - is left associative and \* has precedence over -  
   (b) - is right associative and \* has precedence over -  
   (c) - is right associative and - has precedence over\*  
   (d) - is left associative and - has precedence over \*

   answer: c — - is right associative and - has precedence over\*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) - is right associative and - has precedence over \*.** The expression is `5 - 2 - 3 * 5 - 2` (the `*` was lost in printing). Under these two rules it groups as `(5 - (2 - 3)) * (5 - 2)`, which is 6 × 3 = 18.

   Two terms decide how an expression is grouped:
   - *Precedence*: which operator binds tighter. The tighter one is applied first.
   - *Associativity*: how operators of the same precedence are grouped. *Left associative* means `a - b - c = (a - b) - c`; *right associative* means `a - b - c = a - (b - c)`.

   **Option (c): − before ×, and − right associative.**
   - Because − binds tighter, `*` splits the expression into two parts: `(5 - 2 - 3) * (5 - 2)`.
   - Right associativity: `5 - 2 - 3 = 5 - (2 - 3) = 5 - (-1) = 6`.
   - Right part: `5 - 2 = 3`.
   - Result: 6 × 3 = **18**.

   Checking the other options:

   | Option | Grouping | Value |
   |---|---|---|
   | (a) − left, × first (normal C rules) | ((5 − 2) − 15) − 2 | −14 |
   | (b) − right, × first | 5 − (2 − (15 − 2)) | 16 |
   | (d) − left, − first | ((5 − 2) − 3) × (5 − 2) | 0 |

   **Why the other options are wrong:**
   - (a) gives −14.
   - (b) gives 16.
   - (d) gives 0.

   **Remember for the exam:**
   - In real C, `*`, `/`, `%` have higher precedence than `+`, `-`, and all of them are left associative.
   - Right-associative operators in C: assignment (`=`, `+=`, ...), the ternary `?:`, and unary operators (`!`, `~`, `++`, `--`, unary `-`, `*`, `&`, `sizeof`).
   - Parentheses always override precedence and associativity.

   </blockquote>
   </details>

14. **Choose the correct statements:** *[nipu bhai mcq 81]*  
   (a) O represents a false condition.  
   (b) Non-zero value represents a false condition.  
   (c) 1 represents a false condition.  
   (d) Anything that is not 1, represents a false condition.

   answer: a — O represents a false condition.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0 represents a false condition.** In C, the value 0 means false, and every non-zero value (1, −5, 100 and so on) means true. (The option prints the letter O for the digit 0.)

   Classic C (C89) has no separate Boolean type. Conditions in `if`, `while`, `for` and the ternary operator simply test a number:
   - if the value is **0**, the condition is false;
   - if the value is **anything else**, the condition is true.

   ```c
   if (0)   printf("A");   /* not printed */
   if (-3)  printf("B");   /* printed: -3 is non-zero, so true */
   if (100) printf("C");   /* printed */
   ```

   When C itself produces a truth value, such as from `==`, `<`, `&&`, `||` or `!`, it always gives exactly **1** for true and **0** for false.

   **Why the other options are wrong:**
   - (b) A non-zero value represents **true**, not false.
   - (c) 1 is the standard **true** value.
   - (d) Values such as 2 or −1 are not 1, but they are still **true**.

   **Remember for the exam:**
   - `!0` is 1, and `!5` is 0.
   - C99 added the type `_Bool`; the header `<stdbool.h>` gives `bool`, `true` (1) and `false` (0).
   - A null pointer acts as false in a condition, so `if (ptr)` tests that a pointer is not NULL.
   - `while (1)` is an infinite loop because 1 is always true.

   </blockquote>
   </details>

15. **In C, the operator used to get the address of a variable is** *[nipu bhai mcq clouditorg exam]*  
   (a) \*  
   (b) %  
   (c) &  
   (d) #

   answer: c — &  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) &.** The unary `&` operator, called the *address-of operator*, gives the memory address of a variable.

   Every variable is stored at some location in memory, and that location has a number called its *address*. Writing `&x` gives that address. A *pointer* is a variable that stores an address:

   ```c
   int x = 10;
   int *p = &x;          /* p holds the address of x */
   printf("%d", *p);     /* prints 10: *p is the value at that address */
   printf("%p", (void *)&x);  /* prints the address itself */
   ```

   The `*` operator does the opposite job: given an address, it gets the value stored there. This is called *dereferencing* (or *indirection*).

   **Why the other options are wrong:**
   - (a) `*`: in a declaration it makes a pointer; in an expression it dereferences a pointer (gets the value) or multiplies. It does not give an address.
   - (b) `%`: the modulus (remainder) operator, and the start of a format specifier in `printf`.
   - (d) `#`: starts preprocessor directives such as `#include`; in macros it is the stringizing operator.

   **Remember for the exam:**
   - `&` and `*` are inverses: `*(&x)` is `x`.
   - `scanf("%d", &x)` needs `&` so that `scanf` knows where to store the value.
   - Binary `&` (two operands, `a & b`) is bitwise AND; `&&` is logical AND.
   - `%p` is the `printf` format specifier for printing an address.
   - `&` cannot be applied to a constant or to a `register` variable.

   </blockquote>
   </details>

16. **The statement printf("%d", 7 ? 0 ? 4 : 9 : 6); prints** *[nipu bhai mcq clouditorg exam]*  
   (a) 9  
   (b) 7  
   (c) 0  
   (d) 6

   answer: a — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 9.** The nested conditional groups as `7 ? (0 ? 4 : 9) : 6`. Since 7 is true, the inner part is chosen, and since 0 is false, the inner part gives 9.

   The *conditional (ternary) operator* `cond ? A : B` gives `A` if `cond` is non-zero (true) and `B` if it is zero (false). When two `?:` operators are nested without parentheses, each `?` is matched with the nearest following `:` that is not already used, much like matching brackets.

   **Step 1:** Find the grouping. The first `?` follows 7. Between it and the last `:` lies the complete inner expression `0 ? 4 : 9`. So the expression is `7 ? (0 ? 4 : 9) : 6`.

   **Step 2:** The outer condition is 7, which is non-zero, so it is true. The result is the middle part, `(0 ? 4 : 9)`. The 6 is never used.

   **Step 3:** The inner condition is 0, which is false. The result is 9.

   So `printf` prints **9**.

   **Why the other options are wrong:**
   - (b) 7: the condition itself is never the result; it only chooses a branch.
   - (c) 0: also a condition, not a result.
   - (d) 6: chosen only if the outer condition 7 were false.

   **Remember for the exam:**
   - The ternary operator is right-associative: `a ? b : c ? d : e` means `a ? b : (c ? d : e)`.
   - Only the chosen branch is evaluated.
   - Its precedence is just above assignment and the comma operator.
   - `x = (a > b) ? a : b;` is the classic one-line maximum.

   </blockquote>
   </details>

17. **What will be the output of the following C code?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int x = 30, y = 20, z = 0; printf("%d", x>y>z);
   ```
   (a) 20  
   (b) 1  
   (c) 30  
   (d) 0

   answer: b — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1.** `x > y > z` is read as `(x > y) > z`. `30 > 20` gives 1, and then `1 > 0` also gives 1.

   In C, a *relational operator* (`<`, `>`, `<=`, `>=`) compares two values and gives an `int`: **1** for true and **0** for false. All four relational operators have the same precedence and *left-to-right associativity*, so a chain like `x > y > z` does **not** mean "x is greater than y and y is greater than z" as in maths. It is evaluated in two steps:

   ```c
   x > y > z
   = (30 > 20) > 0
   = 1 > 0
   = 1
   ```

   So `printf` prints `1`.

   **Why the other options are wrong:**
   - (a) 20: the result of a comparison is only 0 or 1, never a variable's value.
   - (c) 30: same reason; `x` itself is never printed.
   - (d) 0: this would need the second step to be false, but `1 > 0` is true.

   **Remember for the exam:**
   - Relational and equality operators always return `int` 0 or 1.
   - `a > b > c` means `(a > b) > c`. To test a range, write `a > b && b > c`.
   - Classic trap: `x = 5, y = 3, z = 1` gives `(5 > 3) > 1` = `1 > 1` = **0**.
   - Precedence order: relational (`< > <= >=`) is higher than equality (`== !=`).

   </blockquote>
   </details>

18. **What does this fragment print?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int k = -7;
   printf("%d", 0 < !k);
   ```
   (a) An unpredictable value  
   (b) It is illegal  
   (c) A non-zero value  
   (d) 0

   answer: d — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 0.** `k` is -7, which is non-zero (true), so `!k` is 0. Then `0 < 0` is false, and C prints false as 0.

   The *logical NOT* operator `!` flips truth. In C, any non-zero value counts as true and 0 counts as false. `!` always returns an `int`: 1 if its operand was 0, and 0 otherwise. Unary `!` has higher precedence than `<`, so it runs first.

   ```c
   int k = -7;
   0 < !k     /* !k runs first */
   = 0 < 0    /* -7 is non-zero, so !(-7) = 0 */
   = 0        /* 0 < 0 is false */
   ```

   **Why the other options are wrong:**
   - (a) An unpredictable value: every step is well defined; there is nothing random here.
   - (b) It is illegal: `!` and `<` are both valid on `int`, so the code compiles.
   - (c) A non-zero value: the comparison `0 < 0` is false, so the result is exactly 0.

   **Remember for the exam:**
   - Negative numbers are **true** in C; only 0 is false.
   - `!0` is 1, and `!` of any non-zero value is 0.
   - `!!x` turns any value into 0 or 1.
   - Unary operators (`!`, `~`, `++`, `--`, unary `-`, `sizeof`) bind tighter than all binary operators.

   </blockquote>
   </details>

19. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0 0 1 3 1.** All three `&&` parts run, the `&&` chain ends false, so `||` also runs `l++`, which makes `m` = 1.

   *Short-circuit evaluation* means C stops evaluating a logical expression as soon as the result is known. For `&&`, if the left side is false (0) the right side is skipped. For `||`, if the left side is true the right side is skipped. A *post-increment* `x++` gives the **old** value and then adds 1 to `x`.

   Step-by-step trace (`i = -1, j = -1, k = 0, l = 2`):
   - Step 1: `i++` gives -1 (non-zero, true); `i` becomes 0.
   - Step 2: `j++` gives -1 (true); `j` becomes 0. The `&&` must continue.
   - Step 3: `k++` gives 0 (false); `k` becomes 1. The whole `&&` part is now false (0).
   - Step 4: the left side of `||` is false, so `l++` must run. It gives 2 (true); `l` becomes 3.
   - Step 5: `false || true` is 1, so `m = 1`.

   Output: `0 0 1 3 1`.

   **Why the other options are wrong:**
   - (b) 0 0 1 2 1: forgets that `l++` really runs and changes `l` to 3.
   - (c) Compiler error: the code is valid C.
   - (d) Unexpected result: `&&` and `||` have sequence points, so the order is fully defined.

   **Remember for the exam:**
   - `&&` and `||` always evaluate left to right and have a *sequence point* after the left operand.
   - `&&` has higher precedence than `||`.
   - The result of `&&` / `||` is always 0 or 1, not the operand's value.
   - Side effects (`++`, function calls) on the skipped side never happen.

   </blockquote>
   </details>

20. **In what order are the functions called?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   a = (f1(23, 14) * f2(12/4)) + f3();
   ```
   (a) f1, f2, f3  
   (b) f3, f2, f1  
   (c) The order may vary from compiler to compiler  
   (d) None of the above

   answer: c — The order may vary from compiler to compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The order may vary from compiler to compiler.** C does not say which operand of `*` or `+` is evaluated first, so `f1`, `f2` and `f3` may be called in any order.

   Two different ideas are often mixed up:
   - *Precedence and associativity* decide how the expression is **grouped**: here `(f1(...) * f2(...)) + f3()`. They decide which results are multiplied and added.
   - *Order of evaluation* decides which operand is **computed first**. For most C operators (`+`, `-`, `*`, `/`, `=`, function arguments and so on) the C standard leaves this order *unspecified*. A compiler may call `f3()` before `f1()`, or any other order, and may even choose differently at different optimisation levels.

   So the grouping is fixed, but the call order is not. If the functions print something or change shared variables, the output can differ between compilers.

   **Why the other options are wrong:**
   - (a) f1, f2, f3: this is a common order, but the language does not guarantee it.
   - (b) f3, f2, f1: also possible, but not guaranteed either.
   - (d) None of the above: (c) correctly describes the rule.

   **Remember for the exam:**
   - Only four operators fix the operand order: `&&`, `||`, `?:` and the comma operator `,` (left operand first).
   - The order of evaluating function arguments, as in `printf("%d %d", i++, i++)`, is also unspecified; modifying `i` twice there is undefined behaviour.
   - To force an order, call the functions in separate statements and store the results in variables.

   </blockquote>
   </details>

21. **If a = 9, b = 5 and c = 3, the expression (a - a / b \* b % c) > a % b % c evaluates to** *[nipu bhai mcq clouditorg exam]*  
   (a) true  
   (b) false  
   (c) invalid  
   (d) 0

   answer: a — true  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) true.** The left side works out to 7 and the right side to 1, and `7 > 1` is true (C gives the value 1).

   `*`, `/` and `%` have the same precedence and *left-to-right associativity*, so they run in the order they appear. Integer division drops the fraction, and `%` gives the remainder.

   ![Operator associativity: in 100 / 10 * 10 the leftmost operator / is evaluated first, then *, because both have the same precedence and left-to-right associativity](images/c-programming-operator-associativity.png)
   *Figure: Same-precedence operators are evaluated left to right. Source: GeeksforGeeks.*

   With `a = 9, b = 5, c = 3`:

   ```c
   a / b * b % c   =  ((9 / 5) * 5) % 3
                   =  (1 * 5) % 3      /* 9/5 = 1, integer division */
                   =  5 % 3 = 2
   left  = a - 2   =  9 - 2 = 7
   right = a % b % c = (9 % 5) % 3 = 4 % 3 = 1
   7 > 1           =  1 (true)
   ```

   **Why the other options are wrong:**
   - (b) false: that would need the left side to be at most 1.
   - (c) invalid: every operator here is legal for `int`.
   - (d) 0: 0 is how C writes false; the comparison is true, so the value is 1.

   **Remember for the exam:**
   - `9 / 5` is 1 in integer arithmetic, not 1.8.
   - `%` works only on integers; `a % b` has the sign of `a` in C99.
   - `* / %` are evaluated before `+ -`; relational operators come after both.
   - A true comparison prints as 1 with `%d`.

   </blockquote>
   </details>

22. **What is printed?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int a = 4, b = 2;
   printf("%d", a+++b);
   ```
   (a) Syntax error  
   (b) 6  
   (c) 7  
   (d) 8

   answer: b — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 6.** The compiler reads `a+++b` as `(a++) + b`, which is `4 + 2 = 6`. After the statement, `a` becomes 5.

   When the compiler splits source code into *tokens* (the smallest meaningful pieces, like `a`, `++`, `+`), it follows the **maximal munch** rule: at each point it takes the *longest* token it can. Reading `a+++b` from left to right:
   - `a` is an identifier.
   - Next it sees `+++`. The longest valid token is `++`, so it takes `++`.
   - The remaining `+` is a single plus.
   - `b` is an identifier.

   So the tokens are `a ++ + b`, which means `(a++) + b`. Post-increment gives the **old** value of `a` (4) and then increases `a` to 5.

   ```c
   int a = 4, b = 2;
   printf("%d", a+++b);   /* (a++) + b = 4 + 2 = 6; then a = 5 */
   ```

   **Why the other options are wrong:**
   - (a) Syntax error: `a ++ + b` is a valid expression.
   - (c) 7: that would be `a + (++b)` = 4 + 3, but the tokenizer never forms that split.
   - (d) 8: no reading of the expression gives 8.

   **Remember for the exam:**
   - Maximal munch: `a+++b` is `(a++) + b`; `x---y` is `(x--) - y`.
   - `a+++++b` becomes `a ++ ++ + b`, which is a compile error (lvalue required).
   - Add spaces to make your meaning clear: `a + ++b`.
   - `x++` returns the old value; `++x` returns the new value.

   </blockquote>
   </details>

23. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) -2 2 0 1.** `&&` binds tighter than `||`, so this is `(++i && j) || ++k`. The left side is true, so `||` skips `++k`, and `m` = 1.

   *Short-circuit evaluation*: for `||`, if the left operand is already true (non-zero), the result must be 1, so the right operand is **not** evaluated at all. Any side effect inside it, such as `++k`, never happens. A *pre-increment* `++i` adds 1 first and then gives the new value.

   Trace with `i = -3, j = 2, k = 0`:
   - Step 1: `++i` makes `i` = -2 and gives -2, which is non-zero, so true.
   - Step 2: `j` is 2, also true, so `++i && j` = 1.
   - Step 3: the left side of `||` is 1, so `++k` is skipped; `k` stays 0.
   - Step 4: `m = 1`.

   Output: `-2 2 0 1`. Note that `j` is only read, never changed.

   **Why the other options are wrong:**
   - (b) -3 3 0 1: `i` is incremented to -2, and nothing changes `j`.
   - (c) -2 3 1 1: `j` does not change and `++k` is never run.
   - (d) -3 3 1 1: wrong for `i`, `j` and `k`.

   **Remember for the exam:**
   - `A || B`: B runs only when A is false. `A && B`: B runs only when A is true.
   - `&&` has higher precedence than `||`, so `a && b || c` is `(a && b) || c`.
   - Any non-zero value, including negative numbers, is true.
   - The result of a logical operator is always exactly 0 or 1.

   </blockquote>
   </details>

24. **What is the result?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int i = 5;
   printf("%d", i+++++i);
   ```
   (a) 10  
   (b) 11  
   (c) Unexpected result  
   (d) Compiler error

   answer: d — Compiler error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Compiler error.** The tokenizer splits `i+++++i` into `i ++ ++ + i`, which means `(i++)++ + i`. The second `++` is applied to `i++`, which is not an lvalue, so compilation fails.

   An *lvalue* is an expression that names a storage location, such as a variable. Only an lvalue can be incremented, because `++` must store a new value somewhere. The result of `i++` is just a value (an *rvalue*), not a variable, so `(i++)++` is illegal. GCC reports: `lvalue required as increment operand`.

   Why the compiler reads it this way: it uses the **maximal munch** rule, taking the longest possible token at each step.
   - `i`
   - `++` (longest token from `+++++`)
   - `++` (longest token from the remaining `+++`)
   - `+`
   - `i`

   The tokenizer does not look ahead to find a split that would compile, such as `i++ + ++i`.

   **Why the other options are wrong:**
   - (a) 10 and (b) 11: these assume the code is read as `i++ + ++i`, which needs spaces. Even written that way, it changes `i` twice without a sequence point, so the result would be undefined.
   - (c) Unexpected result: the program never compiles, so it never runs.

   **Remember for the exam:**
   - `a+++b` compiles: `(a++) + b`.
   - `a+++++b` does not: `(a++)++ + b`, lvalue required.
   - `++` and `--` need an lvalue: `5++`, `(a+b)++` and `(i++)++` are all errors.
   - Modifying the same variable twice between sequence points (`i++ + ++i`) is undefined behaviour.

   </blockquote>
   </details>

25. **What does the 'sizeof' operator return?** *[nipu bhai mcq clouditorg exam]*  
   (a) Size of variable in bits  
   (b) Size of variable in bytes  
   (c) Size of variable in words  
   (d) Address of variable

   answer: b — Size of variable in bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Size of variable in bytes.** `sizeof` tells how many **bytes** of memory a variable, expression or data type takes.

   `sizeof` is a *compile-time unary operator*: the compiler usually works out the answer while compiling, not while the program runs. It looks like a function but is really an operator. You can use it with a type, as in `sizeof(int)`, or with a variable or expression, as in `sizeof x`. The result has the type `size_t`, an unsigned integer type defined in `<stddef.h>`, and you print it with `%zu`.

   ```c
   int a;
   printf("%zu", sizeof(a));      /* usually 4 */
   printf("%zu", sizeof(char));   /* always 1 */
   ```

   **Why the other options are wrong:**
   - (a) bits: the unit is bytes. Multiply by `CHAR_BIT` (usually 8) to get bits.
   - (c) words: a *word* is the CPU's natural data size and changes between machines; `sizeof` does not use it.
   - (d) Address of variable: the address is given by the `&` operator.

   **Remember for the exam:**
   - `sizeof(char)` is always 1 by definition.
   - Typical 64-bit sizes: `int` 4, `float` 4, `double` 8, pointer 8, `long` 8 (Linux) or 4 (Windows).
   - The expression inside `sizeof` is not evaluated: `sizeof(i++)` does not change `i`.
   - For an array declared in the same scope, `sizeof(arr)/sizeof(arr[0])` gives the number of elements.

   </blockquote>
   </details>

26. **What is the result of 5 & 3 in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8  
   (b) 1  
   (c) 7  
   (d) 6

   answer: b — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1.** In binary, 5 is `101` and 3 is `011`. Bitwise AND keeps a 1 only where both numbers have a 1, which gives `001` = 1.

   The *bitwise AND* operator `&` compares two integers bit by bit. Each result bit is 1 only if the matching bits in **both** operands are 1; otherwise it is 0.

   ```
     5 = 1 0 1
     3 = 0 1 1
     ---------  &
         0 0 1  = 1
   ```

   **Why the other options are wrong:**
   - (a) 8: this is `5 + 3`, plain addition.
   - (c) 7: this is `5 | 3` (bitwise OR: `101 | 011 = 111`).
   - (d) 6: this is `5 ^ 3` (bitwise XOR: `101 ^ 011 = 110`).

   **Remember for the exam:**

   | Operator | Name | 5 op 3 | Rule for each bit |
   |---|---|---|---|
   | `&` | AND | 1 | 1 if both are 1 |
   | `\|` | OR | 7 | 1 if at least one is 1 |
   | `^` | XOR | 6 | 1 if the bits differ |
   | `~` | NOT | `~5` = -6 | flips every bit |
   | `<<` | left shift | `5 << 1` = 10 | multiply by 2 |
   | `>>` | right shift | `5 >> 1` = 2 | divide by 2 |

   - `x & 1` is 1 when `x` is odd: a quick odd/even test.

   </blockquote>
   </details>

27. **Which operator has the highest precedence?** *[nipu bhai mcq clouditorg exam]*  
   (a) ||  
   (b) &&  
   (c) ==  
   (d) ()

   answer: d — ()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ().** Parentheses, used for function calls and for grouping, sit at the very top of the C precedence table, above `==`, `&&` and `||`.

   *Operator precedence* decides which operator in an expression is applied first when there are no brackets to say otherwise. Postfix operators such as the function call `()`, array subscript `[]`, member access `.` and `->`, and postfix `++`/`--` form the highest level. Grouping parentheses also override every other rule: whatever is inside them is grouped first. That is why `(a + b) * c` adds before it multiplies.

   Among the given options, from highest to lowest: `()` then `==` then `&&` then `||`.

   **Why the other options are wrong:**
   - (a) `||`: logical OR is near the bottom, just above `?:` and the assignment operators.
   - (b) `&&`: logical AND is only one level above `||`.
   - (c) `==`: equality is below the arithmetic, shift and relational operators.

   **Remember for the exam** (highest to lowest):

   | Level | Operators | Associativity |
   |---|---|---|
   | Postfix | `() [] -> .` `x++ x--` | left to right |
   | Unary | `! ~ ++x --x` unary `+ -` `* &` cast `sizeof` | right to left |
   | Multiplicative | `* / %` | left to right |
   | Additive | `+ -` | left to right |
   | Shift | `<< >>` | left to right |
   | Relational | `< <= > >=` | left to right |
   | Equality | `== !=` | left to right |
   | Bitwise | `&` then `^` then `\|` | left to right |
   | Logical | `&&` then `\|\|` | left to right |
   | Conditional | `?:` | right to left |
   | Assignment | `= += -=` ... | right to left |
   | Comma | `,` | left to right |

   </blockquote>
   </details>

28. **What is the result of printf('%d', 5 > 3 ? 1 : 0);** *[nipu bhai mcq clouditorg exam]*  
   (a) 0  
   (b) 1  
   (c) 5  
   (d) 3

   answer: b — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1.** The condition `5 > 3` is true, so the conditional operator picks its second operand, 1.

   The *conditional* (or *ternary*) operator `?:` takes three operands: `condition ? value_if_true : value_if_false`. It first evaluates the condition. If the condition is non-zero (true), the whole expression becomes the middle value; otherwise it becomes the last value. Only one of the two values is evaluated.

   ```c
   printf("%d", 5 > 3 ? 1 : 0);
   /* 5 > 3 is true, so the expression is 1 */
   ```

   `>` has higher precedence than `?:`, so the comparison is done first; no extra brackets are needed. Note: the question writes `'%d'` in single quotes. In real C a format string needs double quotes (`"%d"`); single quotes make a character constant and the call would not work. The intended meaning is clearly `"%d"`.

   **Why the other options are wrong:**
   - (a) 0: this is chosen only when the condition is false.
   - (c) 5 and (d) 3: these are the numbers being compared, not the values the operator returns.

   **Remember for the exam:**
   - `?:` is the only ternary operator in C.
   - It is right-associative: `a ? b : c ? d : e` means `a ? b : (c ? d : e)`.
   - Its precedence is just above assignment, and it has a sequence point after the condition.
   - Classic use: `max = (a > b) ? a : b;`

   </blockquote>
   </details>

29. **What is the output: int x=5; int y= x---2; printf('%d', y);** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) Compiler error

   answer: a — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3.** `x---2` is read as `(x--) - 2`. Post-decrement gives the old value 5, so `y = 5 - 2 = 3`, and then `x` becomes 4.

   The compiler splits code into *tokens* using the **maximal munch** rule: it always takes the longest token it can. From `---` it first takes `--`, and the leftover `-` becomes the minus sign. So the tokens are `x -- - 2`.

   *Post-decrement* `x--` gives the current value of `x` and then decreases `x` by 1.

   ```c
   int x = 5;
   int y = x---2;      /* y = (x--) - 2 = 5 - 2 = 3, then x = 4 */
   printf("%d", y);    /* prints 3 */
   ```

   The question writes `'%d'` in single quotes; real C needs `"%d"`, but the intended meaning is clear.

   **Why the other options are wrong:**
   - (b) 4: this is the new value of `x` after the decrement, not the value of `y`.
   - (c) 5: this is the old value of `x` before subtracting 2.
   - (d) Compiler error: `(x--) - 2` is a valid expression, because `x` is an lvalue.

   **Remember for the exam:**
   - `x---2` means `(x--) - 2`, never `x - (--2)`; `--2` would be an error anyway.
   - `a+++b` means `(a++) + b`.
   - `a+++++b` is a compile error, because it becomes `(a++)++ + b`.
   - `x--` uses then decreases; `--x` decreases then uses.

   </blockquote>
   </details>

30. **Which of these is a logical operator?** *[nipu bhai mcq clouditorg exam]*  
   (a) &  
   (b) &&  
   (c) |  
   (d) ^

   answer: b — &&  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) &&.** `&&` is the *logical AND* operator. It treats each operand as simply true or false and gives 1 or 0.

   *Logical operators* work on truth values. In C, 0 means false and any non-zero value means true. There are three logical operators:
   - `&&` (AND): 1 only if both sides are true.
   - `||` (OR): 1 if at least one side is true.
   - `!` (NOT): flips true and false.

   They also *short-circuit*: `&&` skips its right side when the left side is false, and `||` skips it when the left side is true.

   *Bitwise operators* look like them but work on each individual bit of an integer and can return any integer value.

   **Why the other options are wrong:**
   - (a) `&`: bitwise AND, e.g. `6 & 3` = 2.
   - (c) `|`: bitwise OR, e.g. `6 | 3` = 7.
   - (d) `^`: bitwise XOR; C has no logical XOR operator.

   **Remember for the exam:**

   | Logical | Bitwise | Example difference |
   |---|---|---|
   | `&&` | `&` | `2 && 1` = 1, but `2 & 1` = 0 |
   | `\|\|` | `\|` | `2 \|\| 1` = 1, but `2 \| 1` = 3 |
   | `!` | `~` | `!5` = 0, but `~5` = -6 |

   - Only the logical ones short-circuit.
   - Logical results are always 0 or 1.

   </blockquote>
   </details>

31. **Output of code with a=b=c=10; then a=b=c=50; printf("%d", a);** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 0  
   (c) 50  
   (d) None

   answer: c — 50  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 50.** The second chained assignment `a = b = c = 50` gives all three variables the value 50, so `printf` prints 50.

   The *assignment operator* `=` has **right-to-left associativity**. So `a = b = c = 50` is grouped as `a = (b = (c = 50))`. An assignment expression also has a value: the value that was just stored. The steps are:
   - Step 1: `c = 50` stores 50 in `c`, and the expression's value is 50.
   - Step 2: `b = 50` stores 50 in `b`.
   - Step 3: `a = 50` stores 50 in `a`.

   ```c
   int a, b, c;
   a = b = c = 10;   /* all three are 10 */
   a = b = c = 50;   /* now all three are 50 */
   printf("%d", a);  /* 50 */
   ```

   The second line simply overwrites the old value 10.

   **Why the other options are wrong:**
   - (a) 10: that value is replaced by the later assignment.
   - (b) 0: the variables are given values, so nothing is left at 0.
   - (d) None: (c) is correct.

   **Remember for the exam:**
   - `=` and all compound assignments (`+=`, `-=`, `*=` ...) are right-to-left.
   - Assignment has very low precedence: only the comma operator is lower.
   - `int a = b = c = 10;` is an error if `b` and `c` are not declared before; chain assignment does not declare variables.
   - `if (x = 5)` assigns, and the condition is then always true. Use `==` to compare.

   </blockquote>
   </details>

32. **Which operator is used to perform a bitwise AND operation in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) &  
   (b) &&  
   (c) |  
   (d) ^

   answer: a — &  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) &.** A single ampersand `&` between two integers performs bitwise AND, bit by bit.

   *Bitwise AND* compares the two operands one bit at a time. A result bit is 1 only when both input bits are 1. For example, `12 & 10`: `1100 & 1010 = 1000`, which is 8.

   The same symbol `&` has a second meaning when it has only one operand: the *address-of* operator, as in `&x`, which gives the memory address of `x`. The compiler tells them apart by the number of operands.

   **Why the other options are wrong:**
   - (b) `&&`: logical AND; it treats operands as true/false and returns only 0 or 1.
   - (c) `|`: bitwise OR; a bit is 1 if either input bit is 1.
   - (d) `^`: bitwise XOR; a bit is 1 if the input bits differ.

   **Remember for the exam:**
   - C has six bitwise operators: `&`, `|`, `^`, `~`, `<<`, `>>`.
   - They work only on integer types (`char`, `short`, `int`, `long`), never on `float` or `double`.
   - Precedence among them: `~` (unary) is highest, then `<< >>`, then `&`, then `^`, then `|`.
   - `x & (x - 1)` clears the lowest set bit; it is 0 when `x` is a power of 2.
   - Masking: `x & 0xFF` keeps only the lowest 8 bits.

   </blockquote>
   </details>

33. **What does the sizeof operator do in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) Returns the size of an array  
   (b) Returns the size of a variable type in bytes  
   (c) Returns the total size of all variables  
   (d) None of the above

   answer: b — Returns the size of a variable type in bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Returns the size of a variable type in bytes.** `sizeof` gives the number of bytes a type, variable or expression occupies in memory.

   `sizeof` is a *unary operator* that is normally evaluated at compile time. It can take a type name in brackets, like `sizeof(double)`, or a variable or expression, like `sizeof x`. The answer has the type `size_t`, an unsigned integer type, and is printed with `%zu`.

   ```c
   int arr[10];
   printf("%zu\n", sizeof(int));      /* usually 4 */
   printf("%zu\n", sizeof(arr));      /* 10 * 4 = 40 */
   printf("%zu\n", sizeof arr / sizeof arr[0]);   /* 10 elements */
   ```

   **Why the other options are wrong:**
   - (a) Returns the size of an array: it can do that, but this is only one use. It works for any type or variable, so (b) is the general and correct description.
   - (c) Returns the total size of all variables: `sizeof` measures only its own operand.
   - (d) None of the above: (b) is correct.

   **Remember for the exam:**
   - `sizeof(char)` is always 1 byte.
   - `sizeof` is an operator, not a function, so `sizeof x` without brackets is legal for a variable.
   - The operand is not evaluated: `sizeof(x++)` leaves `x` unchanged.
   - An array passed to a function becomes a pointer, so `sizeof` inside the function gives the pointer size (4 or 8), not the array size.

   </blockquote>
   </details>

34. **The statement printf("%d", 4 ? 0 ? 3 : 8 : 5); prints** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 8  
   (b) 3  
   (c) 5  
   (d) 0

   answer: a — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 8.** The expression groups as `4 ? (0 ? 3 : 8) : 5`. Since 4 is true, the inner part is chosen, and because 0 is false, the inner part gives 8.

   The *conditional operator* `?:` has the form `condition ? if_true : if_false`. When one `?:` is written inside another, each `?` is matched with the nearest following `:` that is not already taken, just like nested if-else. So `4 ? 0 ? 3 : 8 : 5` reads as:

   ```c
   4 ? (0 ? 3 : 8) : 5
   /* 4 is non-zero (true)  -> evaluate (0 ? 3 : 8) */
   /* 0 is false            -> result is 8 */
   ```

   The `5` is never used, because the outer condition is true.

   **Why the other options are wrong:**
   - (b) 3: chosen only if the inner condition were true, but it is 0.
   - (c) 5: chosen only if the outer condition were false, but 4 is true.
   - (d) 0: 0 is a condition here, not one of the possible results.

   **Remember for the exam:**
   - `?:` is right-associative: `a ? b : c ? d : e` is `a ? b : (c ? d : e)`.
   - Any non-zero value, including negative numbers, counts as true.
   - Only the selected branch is evaluated, so side effects in the other branch do not happen.
   - Nested ternary is like `if (4) { if (0) 3; else 8; } else 5;`.

   </blockquote>
   </details>

35. **#define SQ(x) x\*x What is printed by printf("%d", SQ(4+1));** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 9  
   (b) 16  
   (c) 10  
   (d) 25

   answer: a — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 9.** The preprocessor pastes the text `4+1` in place of `x`, giving `4+1*4+1`. Multiplication runs first: `4 + 4 + 1 = 9`.

   A *macro* defined with `#define` is handled by the *preprocessor*, which runs before the compiler. It does plain **text replacement**: it does not calculate the argument first and does not add brackets. So:

   ```c
   #define SQ(x) x*x
   SQ(4+1)   /* becomes  4+1*4+1 */
             /* = 4 + (1*4) + 1 = 9, not 25 */
   ```

   Because `*` has higher precedence than `+`, only the middle `1*4` is multiplied.

   **Why the other options are wrong:**
   - (b) 16: this would be `4*4`, ignoring the `+1` parts.
   - (c) 10: no grouping of `4+1*4+1` gives 10.
   - (d) 25: this is what a *function* `sq(5)` would return, or the safe macro `((x)*(x))`, but not this macro.

   **Remember for the exam:**
   - Always bracket each parameter and the whole body: `#define SQ(x) ((x)*(x))`.
   - `#define SQ(x) (x*x)` still fails for `SQ(4+1)`: it gives `(4+1*4+1)` = 9.
   - `100 / SQ(5)` with `#define SQ(x) x*x` gives `100/5*5` = 100, not 4.
   - Macro arguments with side effects are evaluated more than once: `SQ(i++)` changes `i` twice (undefined behaviour).
   - Prefer an inline function when you need type checking and single evaluation.

   </blockquote>
   </details>

36. **The statement printf("%d", 0 ? 5 : 3 ? 9 : 1); prints** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 1  
   (b) 3  
   (c) 9  
   (d) 5

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 9.** The conditional operator is right-associative, so the expression is `0 ? 5 : (3 ? 9 : 1)`. 0 is false, so we go to `3 ? 9 : 1`; 3 is true, so the result is 9.

   *Associativity* decides how operators of the same precedence are grouped. For `?:` it is **right to left**, so a chain of conditionals nests to the right, exactly like an `if ... else if ... else` ladder:

   ```c
   0 ? 5 : 3 ? 9 : 1
   = 0 ? 5 : (3 ? 9 : 1)
   /* 0 is false  -> take the part after the first ':' */
   /* 3 is true   -> result is 9 */
   ```

   The same idea written with `if`:

   ```c
   if (0)       r = 5;
   else if (3)  r = 9;
   else         r = 1;
   ```

   **Why the other options are wrong:**
   - (a) 1: chosen only if both 0 and 3 were false.
   - (b) 3: 3 is a condition here, not a result.
   - (d) 5: chosen only if the first condition were true, but it is 0.

   **Remember for the exam:**
   - Right-to-left operators in C: unary operators, `?:` and all assignment operators.
   - `a ? b : c ? d : e` is `a ? b : (c ? d : e)`; a chain of `?:` works like an else-if ladder.
   - `4 ? 0 ? 3 : 8 : 5` is `4 ? (0 ? 3 : 8) : 5` = 8.
   - Only the chosen branch is evaluated.

   </blockquote>
   </details>

37. **#define MUL(a,b) a\*b int x = 4; printf("%d", MUL(x+2, x+3)); What is printed?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 42  
   (b) 35  
   (c) 30  
   (d) 15

   answer: d — 15  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 15.** The macro is pure text replacement, so `MUL(x+2, x+3)` becomes `x+2*x+3`. With `x = 4` that is `4 + 8 + 3 = 15`.

   The *preprocessor* replaces each macro parameter with the exact text of the argument. It does not add brackets and does not calculate anything first. Then the compiler applies normal precedence, where `*` comes before `+`:

   ```c
   #define MUL(a,b) a*b
   int x = 4;
   MUL(x+2, x+3)      /* becomes  x+2*x+3 */
   = 4 + (2*4) + 3
   = 4 + 8 + 3
   = 15
   ```

   The programmer probably wanted `(x+2) * (x+3)` = 6 × 7 = 42, but the macro does not give that.

   **Why the other options are wrong:**
   - (a) 42: this is the result only with a safe macro `((a)*(b))`, or with a real function.
   - (b) 35: this would be `5 * 7`, which does not match any reading.
   - (c) 30: also does not come from the expanded text.

   **Remember for the exam:**
   - Safe form: `#define MUL(a,b) ((a)*(b))`. Bracket every parameter **and** the whole body.
   - `#define SQ(x) x*x` with `SQ(4+1)` gives 9, not 25.
   - The preprocessor runs before compilation and does no type checking.
   - Macros can be faster than functions (no call overhead), but they are harder to debug.

   </blockquote>
   </details>

38. **What does printf("%d", x > y > z); print for x = 5, y = 3, z = 1?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 0  
   (b) 5  
   (c) 3  
   (d) 1

   answer: a — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0.** `x > y > z` means `(x > y) > z`. `5 > 3` is 1, and then `1 > 1` is false, so the result is 0.

   In C, a relational operator returns an `int`: 1 for true, 0 for false. The relational operators have *left-to-right associativity*, so a chain is evaluated one pair at a time, from the left. The second comparison does not compare `y` with `z`; it compares the **result** of the first comparison (1) with `z`.

   ```c
   x > y > z
   = (5 > 3) > 1
   = 1 > 1
   = 0
   ```

   **Why the other options are wrong:**
   - (b) 5, (c) 3: a comparison never returns a variable's value; it returns only 0 or 1.
   - (d) 1: this is what you would get in mathematics, where 5 > 3 > 1 is true. In C the chained form gives 0.

   **Remember for the exam:**
   - To test "x greater than y greater than z", write `x > y && y > z`.
   - With `x = 30, y = 20, z = 0`: `(30 > 20) > 0` = `1 > 0` = 1.
   - `a == b == c` works the same way: `(a == b) == c`. For `a = b = c = 5` it gives `1 == 5` = 0.
   - Relational operators (`< > <= >=`) have higher precedence than equality (`== !=`).

   </blockquote>
   </details>

39. **What is the output of printf("%d", 12 & 10 | 3);** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 11  
   (b) 15  
   (c) 8  
   (d) 3

   answer: a — 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 11.** `&` has higher precedence than `|`, so the expression is `(12 & 10) | 3` = `8 | 3` = 11.

   *Bitwise AND* (`&`) gives a 1 bit only where both numbers have 1. *Bitwise OR* (`|`) gives a 1 bit where at least one number has 1. In C, `&` is evaluated before `^`, and `^` before `|`.

   ```
   12      = 1 1 0 0
   10      = 1 0 1 0
   12 & 10 = 1 0 0 0   = 8

   8       = 1 0 0 0
   3       = 0 0 1 1
   8 | 3   = 1 0 1 1   = 11
   ```

   **Why the other options are wrong:**
   - (b) 15: this is `12 | 10 | 3` (`1111`), which treats the `&` as if it were `|`.
   - (c) 8: this is only `12 & 10`; it forgets the `| 3`.
   - (d) 3: this is only the last operand.

   **Remember for the exam:**
   - Bitwise precedence, high to low: `~` then `<< >>` then `&` then `^` then `|`.
   - All three binary bitwise operators (`& ^ |`) are lower than `==` and `!=`. So `x & 1 == 0` means `x & (1 == 0)`, a classic bug; write `(x & 1) == 0`.
   - `a | b` is never smaller than `a` or `b`; `a & b` is never larger than either (for non-negative values).

   </blockquote>
   </details>

40. **Which of the following is allowed in a C Arithmetic instruction** *[nipu bhai mcq 719]*  
   (a) []  
   (b) {}  
   (c) ()  
   (d) None of the above

   answer: c — ()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ().** In a C arithmetic statement, only ordinary round brackets `( )` may be used to group parts of the expression.

   An *arithmetic instruction* is a statement that calculates a value with operators like `+`, `-`, `*`, `/` and `%`, for example `z = (a + b) * c;`. To change the normal order of operations you put part of the expression inside `( )`, and that part is evaluated first. You may nest them: `((a + b) * (c - d)) / e`.

   In mathematics we sometimes write `[ ]` and `{ }` for outer brackets, but C does not allow that, because those symbols already have other meanings:
   - `[ ]` is the *array subscript* operator: `arr[3]`.
   - `{ }` marks a *block* of statements, a function body or an initializer list: `int a[] = {1, 2};`.

   **Why the other options are wrong:**
   - (a) `[]`: used for array indexing, not for grouping.
   - (b) `{}`: used for blocks and initializers, not for grouping.
   - (d) None of the above: `()` is allowed.

   **Remember for the exam:**
   - Maths `{[a + b] × c}` must be written in C as `((a + b) * c)`.
   - C has no exponent operator: `a^2` is bitwise XOR. Use `a * a` or `pow(a, 2)` from `<math.h>`.
   - The `*` must be written: `2a` is an error; write `2 * a`.
   - Integer division drops the fraction: `5 / 2` is 2, while `5.0 / 2` is 2.5.

   </blockquote>
   </details>

41. **Which of the following shows the correct hierarchy of arithmetic operations in C** *[nipu bhai mcq 720]*  
   (a) / + \\* –  
   (b) \\* – / +  
   (c) + – / \\*  
   (d) \\* / + –

   answer: d — \\* / + –  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) \* / + –.** Multiplication and division are done first, and addition and subtraction after them.

   *Precedence* is the priority of an operator. In C, `*`, `/` and `%` share one higher level, and `+` and `-` share a lower level. When operators have the **same** level, *associativity* decides: these are all left to right. So in `a + b * c - d / e`, the `*` and `/` run first, then `+` and `-` from left to right.

   ![Operator precedence: in 10 + 20 * 30 the multiplication is done first to give 600, then 10 + 600 gives 610](images/c-programming-operator-precedence-table.webp)
   *Figure: `*` has higher precedence than `+`, so it runs first. Source: GeeksforGeeks.*

   Option (d) lists `*` and `/` before `+` and `–`, which matches C. The order written between `*` and `/` (or between `+` and `–`) does not matter, because they share a level.

   **Why the other options are wrong:**
   - (a) `/ + * –`: places `+` above `*`, which is wrong.
   - (b) `* – / +`: places `–` above `/`, which is wrong.
   - (c) `+ – / *`: puts the lower level first, the exact reverse.

   **Remember for the exam:**
   - `* / %` are one level; `+ -` are the next level down.
   - Same level: left to right, so `100 / 10 * 10` = `(100 / 10) * 10` = 100.
   - `2 + 3 * 4` = 14; `(2 + 3) * 4` = 20.
   - Unary minus (as in `-a`) is higher than all binary arithmetic operators.

   </blockquote>
   </details>

42. **Bitwise operators can operate upon?** *[nipu bhai mcq 721]*  
   (a) double and chars  
   (b) floats and doubles  
   (c) int and floats  
   (d) ints and chars

   answer: d — ints and chars  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ints and chars.** Bitwise operators work on the individual bits of *integer types*, and `char` is a small integer type, so `int` and `char` are allowed.

   The bitwise operators are `&`, `|`, `^`, `~`, `<<` and `>>`. They treat a value as a plain row of bits. That only makes sense for *integral types*: `char`, `short`, `int`, `long`, `long long` and their `unsigned` forms, which store a number directly in binary.

   A `float` or `double` is stored in IEEE 754 format, split into a sign bit, an exponent and a fraction. Shifting or AND-ing those bits has no simple numeric meaning, so the C standard forbids it. `5.0 & 3` gives a compile error such as `invalid operands to binary &`.

   ```c
   char c = 'A';          /* 65 = 0100 0001 */
   int  r = c | 0x20;     /* 0110 0001 = 97 = 'a' */
   ```

   **Why the other options are wrong:**
   - (a) double and chars: `double` is not allowed.
   - (b) floats and doubles: neither is allowed.
   - (c) int and floats: `float` is not allowed.

   **Remember for the exam:**
   - `%` (modulus) is also integer-only; use `fmod()` for floating point.
   - Prefer `unsigned` types for bit work: right-shifting a negative signed value is implementation-defined.
   - `x << n` is `x * 2^n`, and `x >> n` is `x / 2^n` for non-negative `x`.
   - `ch | 32` makes an ASCII letter lowercase; `ch & ~32` makes it uppercase.

   </blockquote>
   </details>

## Data Types & Variables (42)

1. **Which of the following is true for variable names in C?** *[nipu bhai mcq 32]*  
   (a) They can contain alphanumeric characters as well as special characters  
   (b) It is not an error to declare a variable to be one of the keywords(like goto, static)  
   (c) Variable names cannot start with a digit  
   (d) Variable can be of any length

   answer: c — Variable names cannot start with a digit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Variable names cannot start with a digit.** A C identifier must begin with a letter or an underscore `_`; a digit can only appear after the first character.

   An *identifier* is the name you give to a variable, function or other item. C's rules for identifiers are:
   - It may contain letters (`a-z`, `A-Z`), digits (`0-9`) and the underscore `_` only.
   - The first character must be a letter or `_`, never a digit. So `count1` is valid, but `1count` is not.
   - It cannot be a *keyword* (a reserved word like `int`, `goto`, `static`, `while`).
   - No spaces or special characters such as `@`, `#`, `$`, `-`.
   - C is case-sensitive: `Total` and `total` are different names.

   A name like `1count` is rejected because the compiler would read the leading digit as the start of a number.

   **Why the other options are wrong:**
   - (a): special characters (`@`, `#`, `%`, space) are not allowed; only `_` is.
   - (b): using a keyword such as `goto` or `static` as a variable name is a compile error.
   - (d): the standard only guarantees a limited number of *significant* characters (31 for internal names in C89/C90, 63 in C99). Characters beyond that limit may be ignored, so "any length" is not a safe rule.

   **Remember for the exam:**
   - Valid: `_temp`, `sum_2`, `Total`. Invalid: `2sum`, `my-var`, `int`, `first name`.
   - C has 32 keywords in C89 (C99 added 5 more, C11 added 7).
   - Names starting with `_` followed by a capital letter, or with `__`, are reserved for the implementation.

   </blockquote>
   </details>

2. **How many bits are absolutely necessary to store an ASCII character?** *[nipu bhai mcq 33]*  
   (a) 7  
   (b) 8  
   (c) 16  
   (d) 15

   answer: a — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 7.** Standard ASCII defines exactly 128 characters (codes 0 to 127), and $2^7 = 128$, so 7 bits are enough.

   *ASCII* (American Standard Code for Information Interchange) is a character code that gives each character a number. The original standard has 128 codes: 33 non-printing control characters (such as newline and tab) and 95 printable characters (letters, digits, punctuation and space). To give n bits enough patterns for 128 codes we need $2^n \ge 128$, and the smallest such n is 7.

   ![ASCII table showing the decimal, hexadecimal and character values of the 128 standard ASCII codes](images/c-programming-ascii-table.png)
   *Figure: The ASCII table, codes 0 to 127. Source: Wikimedia Commons.*

   In practice computers store a character in one 8-bit byte, and the extra bit was used for parity or for *extended ASCII* (codes 128 to 255). But 8 bits are a convenience, not a necessity.

   **Why the other options are wrong:**
   - (b) 8: one byte is the usual storage size, but only 7 bits are needed.
   - (c) 16: this is the size of a UTF-16 code unit, used for Unicode, not ASCII.
   - (d) 15: no character code uses 15 bits.

   **Remember for the exam:**
   - `'0'` = 48, `'A'` = 65, `'a'` = 97, space = 32, newline = 10.
   - Lowercase = uppercase + 32.
   - Saving 1 bit of 8 means a 12.5% storage reduction.
   - In C, `char` is 1 byte (usually 8 bits); `CHAR_BIT` in `<limits.h>` gives the exact number.

   </blockquote>
   </details>

3. **If 7 bits are used to store a character, the percentage reduction of needed storage will be** *[nipu bhai mcq 33]*  
   (a) 22.5  
   (b) 2.5  
   (c) 8  
   (d) 12.5

   answer: d — 12.5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 12.5.** Storing a character in 7 bits instead of the usual 8 bits saves 1 bit out of 8, and $1/8 = 0.125 = 12.5\%$.

   Normally each character is stored in one byte, which is 8 bits. But standard ASCII has only 128 characters, and $2^7 = 128$, so 7 bits can hold every code. If we drop the unused bit, each character needs 7 bits.

   The *percentage reduction* compares the saving with the original size:

   $$\text{reduction} = \frac{8 - 7}{8} \times 100 = \frac{1}{8} \times 100 = 12.5\%$$

   Example: 1000 characters need 8000 bits with 8-bit storage but only 7000 bits with 7-bit storage, saving 1000 bits, which is 12.5% of 8000.

   **Why the other options are wrong:**
   - (a) 22.5: no step of the calculation gives this.
   - (b) 2.5: much too small; it is not 1/40.
   - (c) 8: this is the original number of bits, not a percentage.

   **Remember for the exam:**
   - Percentage reduction = (old − new) / old × 100. Always divide by the **old** value.
   - 7-bit vs 8-bit: 12.5% saving. 8 bits is 14.29% **more** than 7 bits (1/7), a common trap.
   - n bits give $2^n$ codes: 7 bits = 128 (ASCII), 8 bits = 256 (extended ASCII), 16 bits = 65,536.

   </blockquote>
   </details>

4. **Choose the correct comments: In a bit-field** *[nipu bhai mcq 33]*  
   (a) A field can be un-named  
   (b) A field can be of width 0  
   (c) If a field is un-named, its width must not be zero  
   (d) A field must have a name

   answer: a — A field can be un-named  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A field can be un-named.** Option (b) is also true, but only for an unnamed field; the book key lists both (a) and (b).

   A *bit-field* is a structure member that uses a chosen number of bits instead of a whole `int`, to save memory. You write the width after a colon:

   ```c
   struct flags {
       unsigned int ready : 1;   /* named, 1 bit */
       unsigned int       : 3;   /* unnamed, 3 bits of padding */
       unsigned int       : 0;   /* unnamed, width 0: start a new unit */
       unsigned int mode  : 2;
   };
   ```

   The C standard says:
   - A bit-field **may have no name**. An unnamed field is used as padding, to skip bits. It cannot be accessed. So (a) is true.
   - A width of **0 is allowed only for an unnamed field**. It means "pack no more bits into this storage unit"; the next bit-field starts at the next unit boundary. So (b) "a field can be of width 0" is also true, with that condition.

   **Why the other options are wrong:**
   - (c) "If a field is un-named, its width must not be zero": it is the reverse. An unnamed field **can** have width 0; it is a **named** field that cannot.
   - (d) "A field must have a name": unnamed fields are allowed.

   **Remember for the exam:**
   - Width cannot be negative or larger than the bits in its type (for example, more than 32 for a 32-bit `int`).
   - You cannot take the address of a bit-field (`&s.ready` is an error), so `scanf` cannot read into one directly.
   - Arrays of bit-fields and pointers to bit-fields are not allowed.
   - Allowed types: `int`, `signed int`, `unsigned int` and `_Bool` (others are implementation-defined).

   </blockquote>
   </details>

5. **The declaration : int x: 4; means** *[nipu bhai mcq 33]*  
   (a) x is a four digit integer  
   (b) x cannot be greater than a four digit integer  
   (c) x is four-bit integer  
   (d) None of the above

   answer: c — x is four-bit integer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) x is a four-bit integer.** The `: 4` after a structure member makes it a *bit-field* that uses only 4 bits of storage.

   A **bit-field** is a member of a `struct` (or `union`) whose size is given in **bits**, not bytes. The syntax is `type name : width;`. So `int x : 4;` tells the compiler: "store `x` in just 4 bits". With 4 bits, a signed field can hold -8 to 7 and an `unsigned` field can hold 0 to 15. Bit-fields save memory when a value only needs a few bits, for example flags or small codes.

   ```c
   struct Date {
       unsigned int day   : 5;   /* 0..31 */
       unsigned int month : 4;   /* 0..15 */
   };
   ```

   Why the other options are wrong:

   - **(a)** The 4 counts bits, not decimal digits.
   - **(b)** It has nothing to do with "four digit" limits; a 4-bit field is far smaller than 9999.
   - **(d)** (c) is correct.

   **Remember for the exam:**

   - Bit-fields are allowed only inside a `struct` or `union`.
   - Allowed types: `int`, `signed int`, `unsigned int` (and `_Bool` in C99).
   - The width cannot be larger than the size of the type.
   - You cannot take the address (`&`) of a bit-field, and you cannot make an array of bit-fields.
   - Whether a plain `int` bit-field is signed or unsigned is implementation-defined, so use `unsigned int` for safety.

   </blockquote>
   </details>

6. **Bit-fields will be accommodated in a word** *[nipu bhai mcq 33]*  
   (a) From left to right  
   (b) From right to left  
   (c) In a way that depends on the implementation  
   (d) None of the above

   answer: c — In a way that depends on the implementation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) In a way that depends on the implementation.** The C standard does not fix the order of bit-fields inside a storage word; each compiler decides it.

   A **bit-field** is a structure member whose size is given in bits. The compiler packs several bit-fields into one *storage unit* (often an `int`-sized word). The standard says the order in which they are placed (from the low-order bit up, or from the high-order bit down) is **implementation-defined**. That means the compiler must choose one way and document it, but different compilers may choose differently. For example, GCC on x86 fills from the least significant bit, while some big-endian compilers fill from the most significant bit.

   Why the other options are wrong:

   - **(a) Left to right** and **(b) Right to left** are only what particular compilers do. Neither is guaranteed by C.
   - **(d)** (c) is correct.

   **Remember for the exam:**

   - Bit-field layout is not portable. Do not use bit-fields to match a fixed file format or hardware register across compilers.
   - Whether a bit-field can cross a word boundary is also implementation-defined.
   - An unnamed field of width 0 (`int : 0;`) forces the next bit-field to start in a new storage unit.
   - `sizeof` cannot be applied to a bit-field, and `&` cannot be applied to it.

   </blockquote>
   </details>

7. **Choose the correct statements:** *[nipu bhai mcq 43]*  
   (a) Casting refers to implicit type conversion  
   (b) Coercion refers to implicit type conversion  
   (c) Casting refers to explicit type conversion  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (b) and (c).** *Coercion* is the automatic (implicit) type conversion done by the compiler, and *casting* is the explicit conversion written by the programmer.

   **Type conversion** means changing a value from one data type to another. C has two kinds:

   - **Implicit conversion (coercion):** the compiler does it by itself, without being asked. For example, in `int a = 5; double d = a + 2.5;` the `int` value of `a` is automatically promoted to `double` before the addition.
   - **Explicit conversion (casting):** the programmer asks for it with the cast operator `(type)`.

   ```c
   int a = 7, b = 2;
   float r1 = a / b;          /* integer division first: 3.0 */
   float r2 = (float)a / b;   /* cast: 3.5 */
   ```

   Why the other options are not the best answer:

   - **(a)** Casting is explicit, not implicit, so (a) is false.
   - **(b)** and **(c)** are each true on their own, but (d) includes both, so (d) is the complete answer.

   **Remember for the exam:**

   | Term | Who does it | Example |
   |---|---|---|
   | Coercion / implicit conversion / type promotion | Compiler | `int + double` → `double` |
   | Casting / explicit conversion | Programmer | `(float)a` |

   - In mixed arithmetic the smaller type is promoted toward the larger: `char`/`short` → `int` → `long` → `float` → `double`.
   - A cast to a smaller type can lose data, e.g. `(int)3.9` gives `3` (the fraction is cut off, not rounded).

   </blockquote>
   </details>

8. **Choose the correct statements:** *[nipu bhai mcq 66]*  
   (a) Enum variables can be assigned new values.  
   (b) Enum variables can be compared.  
   (c) Use of enumeration enhances the logical clarity of a program, Although it does not increase the power of C.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Enum values are just named integer constants, so enum variables can be assigned and compared, and enums make code clearer without adding new power to C.

   An **enumeration** (`enum`) is a user-defined type made of named integer constants. For example:

   ```c
   enum color { RED, GREEN, BLUE };   /* RED=0, GREEN=1, BLUE=2 */
   enum color c = RED;
   c = BLUE;                /* (a) assign a new value */
   if (c == BLUE) { }       /* (b) compare */
   ```

   Each statement in the question:

   - **(a) True.** An enum variable is not a constant. You can store a new enum value in it at any time (C even lets you store a plain integer, since enums behave like `int`).
   - **(b) True.** Because the values are integers, `==`, `<`, `>` and so on all work.
   - **(c) True.** Writing `GREEN` instead of `1` makes the program easier to read, but anything done with an enum can also be done with plain integers or `#define`, so it adds clarity, not power.

   So every statement is correct, and (d) is the answer.

   **Remember for the exam:**

   - The first enum constant is 0 by default; each next one is the previous value + 1.
   - You can set values yourself: `enum { A = 5, B, C };` gives `B = 6`, `C = 7`.
   - Two names may have the same value.
   - Enum constants have type `int` in C.
   - Two enums in the same scope cannot reuse the same constant name.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) jessore and natore.** `jessore` gets 1 automatically (it follows `barisal = 0`), and `natore` is set to 1 by hand.

   In an `enum`, the first name gets 0 unless you give it a value. Every name without an explicit value gets *the previous name's value + 1*. A name with `= value` takes that value, and counting continues from there. Two names are allowed to have the same value.

   Tracing the declaration (the `)` at the end is a typo for `}`):

   ```c
   enum cities { barisal, jessore, natore = 1, jeru };
   ```

   | Name | Rule used | Value |
   |---|---|---|
   | barisal | first name, default | 0 |
   | jessore | previous + 1 | 1 |
   | natore | set explicitly | 1 |
   | jeru | previous + 1 | 2 |

   So the names with value 1 are `jessore` and `natore`.

   Why the other options are wrong:

   - **(a)** `barisal` is 0, not 1.
   - **(b)** `natore` is 1, but it is not the only one; `jessore` is also 1.
   - **(c)** `barisal` is 0.

   **Remember for the exam:**

   - Default start is 0, then +1 for each next name.
   - After an explicit value, counting restarts from that value: `enum { a = 3, b = 2, c };` gives a = 3, b = 2, c = 3.
   - Duplicate values are legal; duplicate names are not.

   </blockquote>
   </details>

10. **Bit field** *[nipu bhai mcq 69]*  
   (a) Is a field having many sub-fields  
   (b) Is a structure declaring the sizes of the members in terms of bits  
   (c) Is a member of a structure whose size is specified in terms of bits  
   (d) None of the above

   answer: c — Is a member of a structure whose size is specified in terms of bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Is a member of a structure whose size is specified in terms of bits.** A bit-field is one member of a `struct` (or `union`) with a width given in bits.

   A **bit-field** lets you say exactly how many bits a member needs. This saves memory when values are small, such as on/off flags. The syntax is `type name : width;`.

   ```c
   struct Status {
       unsigned int ready : 1;   /* 1 bit: 0 or 1  */
       unsigned int error : 1;   /* 1 bit          */
       unsigned int code  : 4;   /* 4 bits: 0..15  */
   };
   ```

   Here three members fit inside one `unsigned int` instead of using three separate `int`s.

   Why the other options are wrong:

   - **(a)** A bit-field has no sub-fields. It is a single member.
   - **(b)** It is not a whole structure; it is one member of a structure. A structure may mix bit-fields and normal members.
   - **(d)** (c) is correct.

   **Remember for the exam:**

   - Allowed types: `int`, `signed int`, `unsigned int` (plus `_Bool` in C99).
   - No `&` on a bit-field, no arrays of bit-fields, no `sizeof` on a bit-field.
   - Width 0 (`unsigned : 0;`) forces the next field to start in a new storage unit.
   - The order of fields in memory is implementation-defined.

   </blockquote>
   </details>

11. **Which of the following are not keywords in C?** *[nipu bhai mcq 78]*  
   (a) printf  
   (b) main  
   (c) IF  
   (d) None of these

   answer: a — printf  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a), (b) and (c) are all non-keywords; the printed key keeps (a).** None of `printf`, `main` or `IF` is a keyword in C.

   A **keyword** is a word reserved by the C language, like `int`, `if` or `return`. It has a fixed meaning and cannot be used as a name. ANSI C (C89) has exactly 32 keywords.

   - **(a) `printf`** is the name of a *library function* declared in `<stdio.h>`. It is an ordinary identifier, not a keyword.
   - **(b) `main`** is the name of the function where a program starts. It is special to the program's start-up, but it is still an identifier, not a keyword.
   - **(c) `IF`** is not a keyword because C is **case-sensitive**. The keyword is lowercase `if`; `IF` is just another identifier.
   - **(d) "None of these"** is wrong because (a), (b) and (c) are all non-keywords.

   The original question is a "choose all that apply" item, so the full answer is (a), (b) and (c).

   **Remember for the exam:**

   - All C keywords are lowercase.
   - Common non-keywords asked in MCQs: `printf`, `scanf`, `main`, `include`, `define`, `NULL`, `string`.
   - `include` and `define` are preprocessor directive names, not keywords.
   - `sizeof` **is** a keyword (it is an operator, not a function).

   </blockquote>
   </details>

12. **If integer needs two bytes of storage, then maximum value of an unsigned integer is** *[nipu bhai mcq 79]*  
   (a) $2^{16} - 1$  
   (b) $2^{15} - 1$  
   (c) $2^{16}$  
   (d) $2^{15}$

   answer: a — $2^{16} - 1$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) $2^{16} - 1$.** A 2-byte unsigned integer has 16 bits, and all of them store the value, so the largest value is $2^{16} - 1 = 65535$.

   An **unsigned** integer has no sign bit; it stores only zero and positive numbers. With *n* bits you can make $2^n$ different patterns. The smallest pattern (all 0s) means 0, so the largest pattern (all 1s) means $2^n - 1$.

   Step 1: 2 bytes = 2 × 8 = 16 bits.
   Step 2: number of patterns = $2^{16}$ = 65536.
   Step 3: range = 0 to 65536 − 1 = **65535**.

   Why the other options are wrong:

   - **(b) $2^{15} - 1$** = 32767 is the maximum of a **signed** 16-bit int.
   - **(c) $2^{16}$** = 65536 needs 17 bits; it does not fit.
   - **(d) $2^{15}$** = 32768 is neither limit.

   **Remember for the exam:**

   | Type (n bits) | Minimum | Maximum |
   |---|---|---|
   | unsigned | 0 | $2^n - 1$ |
   | signed (two's complement) | $-2^{n-1}$ | $2^{n-1} - 1$ |
   | 8-bit | 0 / -128 | 255 / 127 |
   | 16-bit | 0 / -32768 | 65535 / 32767 |
   | 32-bit | 0 / -2147483648 | 4294967295 / 2147483647 |

   - The values are in `<limits.h>`: `UINT_MAX`, `INT_MAX`, `INT_MIN`.

   </blockquote>
   </details>

13. **If integer needs two bytes of storage, then maximum value of a signed integer is** *[nipu bhai mcq 79]*  
   (a) $2^{16} - 1$  
   (b) $2^{15} - 1$  
   (c) $2^{16}$  
   (d) $2^{15}$

   answer: b — $2^{15} - 1$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) $2^{15} - 1$.** In a 16-bit signed integer one bit holds the sign, so only 15 bits are left for the size of the number, giving a maximum of $2^{15} - 1 = 32767$.

   A **signed** integer can store negative and positive values. Almost all computers use **two's complement**, where the top (most significant) bit is the sign bit: 0 for positive, 1 for negative.

   Step 1: 2 bytes = 16 bits.
   Step 2: 1 bit for the sign leaves 15 bits for the value.
   Step 3: largest positive value = $2^{15} - 1$ = **32767** (bit pattern `0111 1111 1111 1111`).
   Step 4: smallest value = $-2^{15}$ = **-32768** (bit pattern `1000 0000 0000 0000`).

   Why the other options are wrong:

   - **(a) $2^{16} - 1$** = 65535 is the maximum of an **unsigned** 16-bit int.
   - **(c) $2^{16}$** and **(d) $2^{15}$** = 32768 are one too big; 32768 overflows a signed 16-bit int.

   **Remember for the exam:**

   - The negative side has one more value than the positive side: -32768 to +32767.
   - General signed range with n bits: $-2^{n-1}$ to $2^{n-1} - 1$.
   - 32767 + 1 in a 16-bit signed int is overflow (undefined behaviour in C); on most machines it wraps to -32768.
   - 16-bit int was common on old Turbo C (DOS) compilers; modern compilers use a 32-bit int.

   </blockquote>
   </details>

14. **Choose the false statements:** *[nipu bhai mcq 80]*  
   (a) An identifier may start with an underscore  
   (b) An identifier any end with an underscore  
   (c) If is a valid identifier  
   (d) The number of significant characters in an identifier is implementation dependent

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the four statements is false.** All four statements about C identifiers are true, so there is nothing to choose.

   An **identifier** is a name you give to a variable, function, array and so on. The rules are:

   - It may contain letters, digits and the underscore `_`.
   - It must start with a letter or `_`, never with a digit.
   - It must not be a keyword.
   - C is case-sensitive, so `count` and `Count` are different names.

   Checking each statement:

   - **(a) True.** `_total` is a valid name, because an identifier may start with an underscore.
   - **(b) True** ("any" is a typo for "may"). `total_` is valid; an underscore is allowed anywhere.
   - **(c) True.** `If` is not the keyword `if`, because of case sensitivity, so it is a valid identifier.
   - **(d) True.** The standard only gives a minimum number of significant characters (31 for internal names in C99, 63 in C11); anything beyond that is up to the compiler.

   So the question has no false statement among the options.

   **Remember for the exam:**

   - Valid: `_x`, `x_1`, `If`, `MAX_SIZE`. Invalid: `2x` (starts with digit), `my-var` (hyphen), `int` (keyword), `a b` (space).
   - Names that start with `_` + capital letter, or with two underscores, are reserved for the compiler and library, so avoid them in your own code.
   - Old C89 guaranteed only 6 significant characters for external names; C99 raised it to 31.

   </blockquote>
   </details>

15. **int i = 5; is a statement in a C program. Which of the following are true?** *[nipu bhai mcq 80]*  
   (a) During execution, value of i may change but not its address  
   (b) During execution both the address and value may change  
   (c) Repeated execution may result in different addresses for i  
   (d) i may not have an associated address

   answer: a — During execution, value of i may change but not its address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) and (c) are both true; the printed key keeps (a).** During one run `i` keeps one address while its value can change, and a new run (or a new call of the function) may put `i` at a different address.

   When `int i = 5;` executes, the compiler gives `i` a place in memory. That place is its **address** (you can see it with `&i`). The **value** stored there can be changed by assignments like `i = 10;`.

   - **(a) True.** Once `i` exists, its address is fixed for its whole lifetime. Only the content changes.
   - **(c) True.** If the program is run again, or if `i` is a local variable in a function that is called again, `i` may be placed at a different address (stack position, address-space randomisation and so on).
   - **(b) False.** A variable cannot move to a new address while it is alive.
   - **(d) False.** Every normal variable is an object in memory and has an address. (Only a `register` variable forbids taking its address with `&`, and the question does not use `register`.)

   The original question is "choose all that apply", so the full answer is (a) and (c).

   **Remember for the exam:**

   - *lvalue* = something with an address (like `i`); *rvalue* = a plain value (like `5`).
   - `&i` gives the address; `*(&i)` gives the value back.
   - Local (auto) variables live on the stack and are created fresh on each call.
   - Global and `static` variables keep one address for the whole run.

   </blockquote>
   </details>

16. **What is the sizeof(char) in a 32-bit C compiler?** *[nipu bhai mcq 87]*  
   (a) 1 bit  
   (b) 2 bits  
   (c) 1 Byte  
   (d) 2 Bytes

   answer: c — 1 Byte  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 Byte.** The C standard defines `sizeof(char)` to be exactly 1 on every compiler, 16-bit, 32-bit or 64-bit.

   `sizeof` is an operator that tells how many **bytes** a type or variable uses. In C, the size of every type is measured in units of `char`, so `sizeof(char)` is always 1 by definition. On almost all machines a byte is 8 bits, so a `char` holds 8 bits (range -128..127 when signed, 0..255 when unsigned).

   Why the other options are wrong:

   - **(a) 1 bit** and **(b) 2 bits:** a bit is far too small; even one ASCII letter needs 7 bits.
   - **(d) 2 Bytes:** that is the size of `wchar_t` on Windows or of `char` in Java, not of C's `char`.

   **Remember for the exam:**

   | Type | Typical size (32-bit/64-bit compiler) |
   |---|---|
   | char | 1 byte (always) |
   | short | 2 bytes |
   | int | 4 bytes (2 on old 16-bit Turbo C) |
   | long | 4 bytes (Windows) / 8 bytes (64-bit Linux) |
   | float | 4 bytes |
   | double | 8 bytes |
   | pointer | 4 bytes on 32-bit, 8 bytes on 64-bit |

   - `sizeof` returns a value of type `size_t` and is a keyword, not a function.
   - `sizeof('A')` in C is `sizeof(int)` (usually 4), because a character constant has type `int` in C.

   </blockquote>
   </details>

17. **What will be the output of the following C code?** *[nipu bhai mcq 87]*  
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

   answer: b — -128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) -128.** 128 does not fit in a signed char (range -128 to 127), so on normal two's-complement compilers it wraps around to -128.

   A **signed char** is 8 bits. In two's complement its range is -128 to +127. The value 128 is the bit pattern `1000 0000`. When this pattern is read as a signed 8-bit number, the top bit is the sign bit, so it means $-128$.

   Step 1: `chr = 128;` → the int 128 must be converted to `signed char`.
   Step 2: 128 is out of range, so the 8 low bits `1000 0000` are kept.
   Step 3: read as signed: $-2^7 = -128$.
   Step 4: `printf("%d", chr)` promotes `chr` to `int` and prints `-128`.

   ```c
   signed char chr = 128;   /* stored as 1000 0000 */
   printf("%d\n", chr);     /* -128 */
   ```

   Why the other options are wrong:

   - **(a) 128** would need 9 bits for a signed value; it does not fit.
   - **(c)** Strictly, the C standard calls this conversion *implementation-defined*, but GCC, Clang and MSVC all give -128, and the standard quiz key (Sanfoundry-style question) is -128.
   - **(d)** (b) is correct.

   **Remember for the exam:**

   - `signed char`: -128..127; `unsigned char`: 0..255.
   - Wrap-around rule for 8 bits: value - 256 when value > 127. So 128 → -128, 200 → -56, 255 → -1.
   - For `unsigned char`, out-of-range values are reduced modulo 256 by rule: `unsigned char u = 256;` gives 0.
   - Whether plain `char` is signed or unsigned is implementation-defined (signed on x86 GCC).

   </blockquote>
   </details>

18. **On a typical 64-bit platform (char=1, int=4, double=8 bytes with natural alignment), what is the size of struct S { char a; double b; int c; }?** *[nipu bhai mcq clouditorg exam]*  
   (a) 13 bytes  
   (b) 20 bytes  
   (c) 16 bytes  
   (d) 24 bytes

   answer: d — 24 bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 24 bytes.** The compiler adds 7 padding bytes before `b` and 4 padding bytes at the end, so 1 + 7 + 8 + 4 + 4 = 24.

   **Alignment** means a value of size *k* should start at an address that is a multiple of *k* (on this platform: `char` 1, `int` 4, `double` 8). The CPU reads memory in fixed-size blocks, and a misaligned value may need two reads. To keep every member aligned, the compiler inserts unused bytes called **padding**.

   ![Diagram showing a 4-byte integer split across two memory rows, so the CPU needs two reads to fetch misaligned data](images/c-programming-misaligned-data-in-memory.png)
   *Figure: Misaligned data spans two memory words and needs two reads, which is why compilers add padding. Source: GeeksforGeeks.*

   Laying out `struct S { char a; double b; int c; }`:

   | Offset | Content | Bytes |
   |---|---|---|
   | 0 | `a` (char) | 1 |
   | 1–7 | padding, so `b` starts at a multiple of 8 | 7 |
   | 8–15 | `b` (double) | 8 |
   | 16–19 | `c` (int) | 4 |
   | 20–23 | tail padding, so size is a multiple of 8 | 4 |
   | | **Total** | **24** |

   The tail padding is needed so that in an array `S arr[2]`, `arr[1].b` is also on an 8-byte boundary.

   Why the other options are wrong:

   - **(a) 13** is the plain sum 1 + 8 + 4, with no padding (the "packed" size).
   - **(b) 20** forgets the tail padding.
   - **(c) 16** is the size if members are reordered as `double b; int c; char a;` (8 + 4 + 1 + 3 padding).

   **Remember for the exam:**

   - Size of a struct is a multiple of its largest member's alignment.
   - Order members from largest to smallest to reduce padding.
   - `#pragma pack(1)` or `__attribute__((packed))` removes padding (size becomes 13 here).
   - A `union`'s size is the size of its largest member (plus any tail padding).

   </blockquote>
   </details>

19. **How many keywords are there in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 64  
   (c) 28  
   (d) 40

   answer: a — 32  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 32.** The original ANSI C standard (C89/C90), which exam questions follow, has 32 keywords.

   A **keyword** is a reserved word with a fixed meaning that cannot be used as a variable or function name. The 32 ANSI C keywords, grouped by use:

   | Group | Keywords |
   |---|---|
   | Data types (9) | `char int float double void short long signed unsigned` |
   | Control flow (12) | `if else switch case default for while do break continue goto return` |
   | Storage class (4) | `auto register static extern` |
   | User-defined types (4) | `struct union enum typedef` |
   | Qualifiers (2) | `const volatile` |
   | Operator (1) | `sizeof` |

   Why the other options are wrong:

   - **(b) 64**, **(c) 28** and **(d) 40** do not match any C standard. (Later standards added more: C99 brought the total to 37, and C11 to 44, but for exams the answer is 32.)

   **Remember for the exam:**

   - C99 added 5: `inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary`.
   - C11 added 7: `_Alignas`, `_Alignof`, `_Atomic`, `_Generic`, `_Noreturn`, `_Static_assert`, `_Thread_local`.
   - All keywords are lowercase; `If`, `INT` are not keywords.
   - `printf`, `main`, `include`, `define` are **not** keywords.
   - For comparison: C++ has many more keywords (over 60 in C++98); Java has around 50.

   </blockquote>
   </details>

20. **What does the following declaration define?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   typedef float ht[100];
   ht men, women;
   ```
   (a) men and women as floating-point variables  
   (b) ht, men and women as floating-point variables  
   (c) men and women as 100-element floating-point arrays  
   (d) None of the above

   answer: c — men and women as 100-element floating-point arrays  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) men and women as 100-element floating-point arrays.** `typedef float ht[100];` makes `ht` a new name for the type "array of 100 floats", so every variable declared with `ht` is such an array.

   `typedef` does not create a variable. It creates an **alias** (another name) for a type. A simple trick to read it: remove the word `typedef`, and the line `float ht[100];` would declare `ht` as an array of 100 floats. With `typedef` in front, `ht` instead becomes the *name of that type*.

   ```c
   typedef float ht[100];
   ht men, women;
   /* same as: float men[100], women[100]; */
   ```

   So `men` and `women` are each arrays of 100 `float` values, and `sizeof(men)` is 100 × 4 = 400 bytes.

   Why the other options are wrong:

   - **(a)** They are not single floats; they are arrays.
   - **(b)** `ht` is a type name, not a variable, so it holds no value.
   - **(d)** (c) is correct.

   **Remember for the exam:**

   - `typedef int INT;` → `INT a;` means `int a;`.
   - `typedef int *IP;` → `IP p, q;` makes **both** `p` and `q` pointers. Compare `#define IP int*` → `IP p, q;` becomes `int* p, q;`, so only `p` is a pointer.
   - `typedef` is handled by the compiler; `#define` is plain text replacement by the preprocessor.
   - `typedef` is a storage-class specifier keyword in C.

   </blockquote>
   </details>

21. **Which of the following is an invalid character constant?** *[nipu bhai mcq clouditorg exam]*  
   (a) 'a'  
   (b) '\\'  
   (c) '\n'  
   (d) '/n'

   answer: d — '/n'  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) '/n'.** It uses a forward slash, so it is not an escape sequence; it is two separate characters inside single quotes, which is not a valid single character constant.

   A **character constant** is one character inside single quotes, such as `'a'`. Some characters cannot be typed directly, so C uses **escape sequences**: a backslash `\` followed by a letter or symbol. The pair counts as one character.

   - **(a) `'a'`** is valid: one ordinary character.
   - **(b) `'\\'`** is valid: the escape sequence for a backslash itself.
   - **(c) `'\n'`** is valid: the escape sequence for newline.
   - **(d) `'/n'`** is wrong: `/` is a forward slash, not a backslash, so this holds two characters, `/` and `n`.

   Strictly, C calls something like `'/n'` a *multi-character constant*. Compilers accept it with a warning, and its value is implementation-defined, so it is never a proper character constant. That is why exams mark it invalid.

   **Remember for the exam:**

   | Escape | Meaning |
   |---|---|
   | `\n` | newline |
   | `\t` | horizontal tab |
   | `\b` | backspace |
   | `\r` | carriage return |
   | `\a` | alert (beep) |
   | `\0` | null character |
   | `\\` | backslash |
   | `\'` / `\"` | single / double quote |

   - A character constant has type `int` in C, so `sizeof('a')` is usually 4.
   - A string literal uses double quotes and ends with a hidden `'\0'`.

   </blockquote>
   </details>

22. **What is the output? (Assume a 4-byte int and an 8-byte double)** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 8 4 2.** `2.5` is a `double` (8 bytes), `2` is an `int` (4 bytes), and `"A"` is a char array holding `'A'` and the terminating `'\0'` (2 bytes).

   `sizeof` gives the number of bytes of the *type* of its operand. It does not evaluate the value.

   Step 1: `sizeof(2.5)` → a floating constant without a suffix has type `double` → **8**.
   Step 2: `sizeof(2)` → an integer constant without a suffix has type `int` → **4**.
   Step 3: `sizeof("A")` → a string literal is an array of `char`. `"A"` stores `'A'` and the null terminator `'\0'`, so it is `char[2]` → **2**.

   Output: `8 4 2`

   Why the other options are wrong:

   - **(a) 8 4 1** forgets the `'\0'` at the end of the string.
   - **(b) 4 4 1** treats `2.5` as `float` and forgets `'\0'`.
   - **(d) 4 4 2** treats `2.5` as `float`; it would need the suffix `f` (`2.5f`) to be a float.

   **Remember for the exam:**

   | Expression | Type | sizeof |
   |---|---|---|
   | `2.5` | double | 8 |
   | `2.5f` | float | 4 |
   | `2` | int | 4 |
   | `'A'` | int (in C) | 4 |
   | `"A"` | char[2] | 2 |
   | `""` | char[1] | 1 |

   - `strlen("A")` is 1 (it does not count `'\0'`), but `sizeof("A")` is 2.
   - `sizeof` returns `size_t`; the correct format specifier is `%zu`. Using `%d` works on most compilers but is technically wrong.

   </blockquote>
   </details>

23. **By default, a real (floating-point) constant such as 3.14 in C is treated as** *[nipu bhai mcq clouditorg exam]*  
   (a) float  
   (b) double  
   (c) long double  
   (d) Depends on the memory model

   answer: b — double  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) double.** In C, a floating-point constant written without a suffix, like `3.14`, has type `double`.

   A **floating constant** (real constant) is a number with a decimal point or an exponent, such as `3.14`, `2.0` or `1e-5`. Its type is decided by the **suffix** at the end:

   ```c
   3.14     /* double       (no suffix) */
   3.14f    /* float        (f or F)    */
   3.14L    /* long double  (l or L)    */
   ```

   That is why `float x = 3.14;` quietly converts a `double` into a `float`, and why `sizeof(3.14)` is 8, not 4.

   Why the other options are wrong:

   - **(a) float** needs the `f` suffix.
   - **(c) long double** needs the `L` suffix.
   - **(d)** "Memory model" (small/large in old DOS compilers) affects pointer sizes, not the type of a constant.

   **Remember for the exam:**

   | Type | Typical size | Precision |
   |---|---|---|
   | float | 4 bytes | about 6–7 decimal digits |
   | double | 8 bytes | about 15–16 decimal digits |
   | long double | 10, 12 or 16 bytes | more than double |

   - Classic trap: `float f = 0.1; if (f == 0.1)` is **false**, because `0.1` (double) is more precise than `f` (float).
   - `printf` uses `%f` for both float and double (floats are promoted to double); `scanf` needs `%f` for float and `%lf` for double.

   </blockquote>
   </details>

24. **What is the result?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Compiler error.** C does not allow a structure member to be given a value inside the structure declaration, so `int x = 5;` inside `struct a { ... }` is a syntax error.

   A `struct` declaration only describes a **type**: it lists the member names and their types. No memory is set aside when the type is declared, so there is nowhere to store a starting value. Memory exists only when you create a variable of that type, and that is where initial values go. (`char name[] = "GATE";` is also wrong here: a member array needs a fixed size.)

   Correct ways to give values:

   ```c
   struct a {
       int x;
       char name[10];
   };
   struct a S = {5, "GATE"};                     /* initializer list */
   struct a T = {.x = 5, .name = "GATE"};        /* C99 designated initializers */
   ```

   GCC reports something like `error: expected ':', ',', ';', '}' or '__attribute__' before '=' token`.

   Why the other options are wrong:

   - **(a) 5 GATE** would only be printed if the code compiled; it does not.
   - **(b)** and **(d)** need the program to compile and run, which never happens.

   **Remember for the exam:**

   - C++11 and later **do** allow default member initializers (`int x = 5;` inside a struct), but C does not. This is a common C-vs-C++ trap.
   - A struct variable can be copied with `=`, but cannot be compared with `==`.
   - Members are accessed with `.` for a variable and `->` for a pointer.
   - An array or string member cannot be assigned with `=` after declaration; use `strcpy`.

   </blockquote>
   </details>

25. **Which of the following is a valid token in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) printf  
   (b) main()  
   (c) int  
   (d) +=

   answer: d — +=  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) `+=`.** `+=` is one operator token, even though it is written with two characters. Note that `printf` and `int` are also single tokens; only `main()` is not, because it is three tokens.

   A **token** is the smallest unit of a C program that the compiler understands. The compiler breaks source code into tokens before checking grammar. C has six kinds of token:

   | Token type | Examples |
   |---|---|
   | Keywords | `int`, `if`, `return` |
   | Identifiers | `main`, `printf`, `sum` |
   | Constants | `10`, `3.14`, `'a'` |
   | String literals | `"Hello"` |
   | Operators | `+`, `+=`, `==`, `++` |
   | Special symbols (punctuators) | `( ) { } [ ] ; ,` |

   Checking the options:

   - **(a) `printf`** is an identifier, so it is one token.
   - **(b) `main()`** is **three** tokens: `main`, `(` and `)`. As a whole it is not a single token.
   - **(c) `int`** is a keyword, so it is one token.
   - **(d) `+=`** is one compound-assignment operator token; the compiler reads the longest valid operator, so `+=` is not split into `+` and `=`.

   The question is loosely worded because (a), (c) and (d) are all single tokens; the intended answer is (d), the operator that looks like two symbols but is one token.

   **Remember for the exam:**

   - `printf("%d", x);` has 7 tokens: `printf ( "%d" , x ) ;`
   - Multi-character operators (`++`, `--`, `==`, `!=`, `<=`, `&&`, `->`, `<<=`) each count as one token.
   - Comments and white space are removed before tokenizing; they are not tokens.

   </blockquote>
   </details>

26. **What is the size of 'int' on a typical 32-bit compiler?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2 bytes  
   (b) 4 bytes  
   (c) 8 bytes  
   (d) Compiler dependent

   answer: b — 4 bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4 bytes.** On a typical 32-bit compiler (GCC, Clang, MSVC) an `int` is 32 bits, which is 4 bytes.

   The C standard does not fix the size of `int`. It only says that `int` must be at least 16 bits and that `short` ≤ `int` ≤ `long`. Each compiler picks a size that fits the machine. Modern 32-bit and 64-bit compilers both use a 4-byte `int`. The old 16-bit Turbo C compiler for DOS used a 2-byte `int`, which is why some old books say 2.

   Why the other options are wrong:

   - **(a) 2 bytes** was the size on 16-bit compilers like Turbo C, not on 32-bit compilers.
   - **(c) 8 bytes** is the size of `long` on 64-bit Linux, or of `double` and `long long`, not of `int`.
   - **(d) Compiler dependent** is true in theory, but the question asks for the *typical* 32-bit compiler, which has a definite answer.

   **Remember for the exam:**

   | Data model | int | long | pointer | Used by |
   |---|---|---|---|---|
   | LP32 / 16-bit | 2 | 4 | 4 | Turbo C (DOS) |
   | ILP32 | 4 | 4 | 4 | 32-bit Windows/Linux |
   | LLP64 | 4 | 4 | 8 | 64-bit Windows |
   | LP64 | 4 | 8 | 8 | 64-bit Linux/macOS |

   - Use `sizeof(int)` to check the real size on your system.
   - `<stdint.h>` gives fixed-size types such as `int32_t` when the size must be exact.

   </blockquote>
   </details>

27. **Which is a valid string literal?** *[nipu bhai mcq clouditorg exam]*  
   (a) 'Hello'  
   (b) "Hello"  
   (c) Hello  
   (d) "H"

   answer: b — "Hello"  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) "Hello".** A string literal in C is a sequence of characters inside **double quotes**. Note that `"H"` in (d) is also a valid (one-character) string literal; (b) is the intended answer.

   A **string literal** is text in double quotes, like `"Hello"`. The compiler stores it as an array of `char` and adds a hidden null character `'\0'` at the end. So `"Hello"` takes 6 bytes: `H e l l o \0`.

   Checking the options:

   - **(a) `'Hello'`** uses single quotes. Single quotes are for **one** character, like `'H'`. Putting five characters inside makes a multi-character constant, which compilers warn about; it is not a string.
   - **(b) `"Hello"`** is a correct string literal.
   - **(c) `Hello`** has no quotes, so the compiler treats it as an identifier (a name), not text.
   - **(d) `"H"`** is also a legal string literal (a `char[2]`: `'H'` and `'\0'`), so the question is loosely worded; the intended answer is (b).

   **Remember for the exam:**

   | Written as | What it is | Size |
   |---|---|---|
   | `'H'` | character constant (type `int` in C) | `sizeof` = 4 |
   | `"H"` | string literal (`char[2]`) | `sizeof` = 2 |
   | `""` | empty string (`char[1]`) | `sizeof` = 1 |

   - Adjacent string literals are joined at compile time: `"Hel" "lo"` becomes `"Hello"`.
   - Modifying a string literal (e.g. `char *p = "Hi"; p[0] = 'h';`) is undefined behaviour.

   </blockquote>
   </details>

28. **Which of the following is a valid identifier?** *[nipu bhai mcq clouditorg exam]*  
   (a) auto  
   (b) register  
   (c) _Auto  
   (d) 2auto

   answer: c — _Auto  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) _Auto.** It starts with an underscore, contains only letters after that, and is not a keyword, so it is a valid identifier.

   An **identifier** is a name for a variable, function or other item. The rules are:

   - Only letters, digits and underscore `_` are allowed.
   - The first character must be a letter or `_`.
   - It must not be a keyword.
   - C is case-sensitive.

   Checking the options:

   - **(a) `auto`** is a keyword (a storage class), so it cannot be used as a name.
   - **(b) `register`** is also a storage-class keyword.
   - **(c) `_Auto`** is valid: it starts with `_` and is not a keyword (the keyword is lowercase `auto`).
   - **(d) `2auto`** starts with a digit, which is not allowed.

   A small note: names beginning with an underscore followed by a capital letter are *reserved* for the compiler and the standard library, so you should avoid them in real code. They still follow the identifier syntax, which is what the question asks.

   **Remember for the exam:**

   - The four storage-class keywords: `auto`, `register`, `static`, `extern`.
   - Valid: `_x`, `total_1`, `Auto`, `AUTO`. Invalid: `1st`, `my-name`, `float`, `a b`, `$x` (the `$` is not standard C).
   - `main` and `printf` are identifiers, not keywords.

   </blockquote>
   </details>

29. **What is the type of 5.0?** *[nipu bhai mcq clouditorg exam]*  
   (a) int  
   (b) float  
   (c) double  
   (d) long double

   answer: c — double  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) double.** A floating-point constant without a suffix, such as `5.0`, has type `double` in C.

   `5.0` has a decimal point, so it is a **floating constant**, not an integer. Its exact type is set by the suffix: none means `double`, `f`/`F` means `float`, and `l`/`L` means `long double`.

   ```c
   printf("%zu\n", sizeof(5.0));   /* 8 : double */
   printf("%zu\n", sizeof(5.0f));  /* 4 : float  */
   printf("%zu\n", sizeof(5));     /* 4 : int    */
   ```

   Why the other options are wrong:

   - **(a) int** would be `5` without the decimal point.
   - **(b) float** would need to be written `5.0f`.
   - **(d) long double** would need to be written `5.0L`.

   **Remember for the exam:**

   | Literal | Type |
   |---|---|
   | `5` | int |
   | `5L` | long |
   | `5U` | unsigned int |
   | `5.0` | double |
   | `5.0f` | float |
   | `5.0L` | long double |
   | `'5'` | int (character constant, value 53 in ASCII) |
   | `"5"` | char[2] (string) |

   - `5.` and `.5` are also valid double constants; `5e2` (= 500.0) is a double too.

   </blockquote>
   </details>

30. **Which of the following is not a valid escape sequence?** *[nipu bhai mcq clouditorg exam]*  
   (a) \n  
   (b) \t  
   (c) \b  
   (d) \s

   answer: d — \s  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) \s.** C has no escape sequence `\s`; `\n`, `\t` and `\b` are all standard.

   An **escape sequence** is a backslash followed by a character, used inside character or string constants to stand for something you cannot type directly (a new line, a tab and so on). The pair counts as a single character. Only a fixed list is defined by the C standard. `\s` is not in that list; GCC prints a warning "unknown escape sequence" and usually treats it as a plain `s`. (`\s` means "white space" in *regular expressions*, which is why people confuse it.)

   Why the other options are wrong:

   - **(a) `\n`** is newline: moves to the start of the next line.
   - **(b) `\t`** is horizontal tab.
   - **(c) `\b`** is backspace: moves the cursor one place back.

   **Remember for the exam:**

   | Escape | Meaning |
   |---|---|
   | `\a` | alert / beep |
   | `\b` | backspace |
   | `\f` | form feed (new page) |
   | `\n` | newline |
   | `\r` | carriage return (start of the same line) |
   | `\t` | horizontal tab |
   | `\v` | vertical tab |
   | `\\` `\'` `\"` `\?` | backslash, single quote, double quote, question mark |
   | `\0` | null character |
   | `\ooo` / `\xhh` | character by octal / hex code |

   - Other made-up escapes that exams use as wrong options: `\s`, `\c`, `\e` (non-standard), `\d`.

   </blockquote>
   </details>

31. **Which of the following is a valid integer constant?** *[nipu bhai mcq clouditorg exam]*  
   (a) 078  
   (b) 0xFG  
   (c) 123  
   (d) 12.3

   answer: c — 123  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 123.** It is a plain decimal integer; every other option breaks a rule for integer constants.

   An **integer constant** is a whole number with no decimal point. C reads its base from the prefix:

   | Prefix | Base | Allowed digits | Example |
   |---|---|---|---|
   | none (first digit 1–9) | decimal | 0–9 | `123` |
   | `0` | octal | 0–7 | `017` (= 15) |
   | `0x` or `0X` | hexadecimal | 0–9, A–F | `0x1F` (= 31) |

   Checking the options:

   - **(a) `078`** starts with `0`, so it is octal; but `8` is not an octal digit, so it is invalid.
   - **(b) `0xFG`** is hexadecimal, but `G` is not a hex digit (only A–F), so it is invalid.
   - **(c) `123`** is a valid decimal integer.
   - **(d) `12.3`** has a decimal point, so it is a floating constant (type `double`), not an integer constant.

   **Remember for the exam:**

   - Suffixes: `U` = unsigned, `L` = long, `LL` = long long, e.g. `100UL`.
   - Leading-zero trap: `int x = 010;` stores 8, not 10.
   - Commas and spaces are not allowed: `1,000` and `1 000` are invalid.
   - `0` by itself is technically an octal constant, with value 0.

   </blockquote>
   </details>

32. **Which of the following is a valid C data type?** *[nipu bhai mcq clouditorg exam]*  
   (a) integer  
   (b) float  
   (c) real  
   (d) doublefloat

   answer: b — float  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) float.** `float` is a built-in C data type for single-precision decimal numbers; the other three are not C type names.

   A **data type** tells the compiler what kind of value a variable holds and how much memory it needs. C's basic types are `char`, `int`, `float`, `double` and `void` (plus `_Bool` from C99), with modifiers `short`, `long`, `signed`, `unsigned`.

   ![Tree diagram of data types in C: basic types int, float, double, char, bool, void; derived types array, pointer, function; user-defined types union, structure, enum](images/c-programming-data-types-classification.webp)
   *Figure: Classification of data types in C. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) integer** is not a keyword; the type is spelled `int`. (Pascal uses `integer`.)
   - **(c) real** is a Pascal/Fortran type name, not C.
   - **(d) doublefloat** does not exist. C has `double` and `float`, written separately.

   **Remember for the exam:**

   | Group | Types |
   |---|---|
   | Basic (primary) | `char`, `int`, `float`, `double`, `void` |
   | Derived | array, pointer, function |
   | User-defined | `struct`, `union`, `enum`, `typedef` names |

   - `void` means "no value"; you cannot declare a `void` variable, but `void *` is a generic pointer.
   - There is no built-in `string` or `bool` keyword in C89; strings are `char` arrays and `bool` comes from `<stdbool.h>` (C99).
   - Format specifiers: `%d` int, `%c` char, `%f` float, `%lf` double (in `scanf`).

   </blockquote>
   </details>

33. **Which keyword is used to define a constant in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) final  
   (b) const  
   (c) define  
   (d) constant

   answer: b — const  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) const.** The `const` keyword makes a variable read-only, so its value cannot be changed after it is initialized.

   ```c
   const int MAX = 100;
   MAX = 200;   /* error: assignment of read-only variable 'MAX' */
   ```

   A `const` variable must be given its value when it is declared, because you cannot assign to it later. It still has a type and a memory address, and the compiler checks its type.

   Why the other options are wrong:

   - **(a) final** is the Java keyword for constants, not C.
   - **(c) define** is not a keyword. `#define` is a *preprocessor directive* that does text replacement, e.g. `#define PI 3.14`. It is another way to make a constant, but it is not a keyword.
   - **(d) constant** is not a C word at all.

   **Remember for the exam:**

   | | `const` | `#define` |
   |---|---|---|
   | Handled by | compiler | preprocessor |
   | Has a type? | yes | no (plain text) |
   | Takes memory / has address? | yes | no |
   | Ends with `;` | yes | no |

   - `const int *p` → the value pointed to is constant; `int * const p` → the pointer itself is constant.
   - `enum` constants are a third way to name integer constants.
   - `volatile` is the other type qualifier in C89; it tells the compiler the value may change unexpectedly.

   </blockquote>
   </details>

34. **Correct syntax?** *[nipu bhai mcq clouditorg exam]*  
   (a) int variable_name;  
   (b) int variable-name;  
   (c) variable_name int;  
   (d) int 2variablename;

   answer: a — int variable_name;  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) `int variable_name;`.** The type comes first, then a valid identifier, then a semicolon, and `variable_name` follows all identifier rules.

   A variable declaration in C has the form `type name;`. The **name** must be a valid identifier:

   - Use only letters, digits and underscore `_`.
   - Start with a letter or `_`, never a digit.
   - Do not use a keyword.

   Checking the options:

   - **(a) `int variable_name;`** is correct. The underscore is allowed.
   - **(b) `int variable-name;`** is wrong. The hyphen `-` is the minus operator, so the compiler reads it as `variable minus name`.
   - **(c) `variable_name int;`** is wrong. The type must come before the name.
   - **(d) `int 2variablename;`** is wrong. An identifier cannot start with a digit.

   **Remember for the exam:**

   - Several variables can be declared together: `int a, b = 5, c;`
   - Naming styles: `snake_case` (`total_marks`) and `camelCase` (`totalMarks`) are both legal.
   - Spaces, hyphens, `@`, `#`, `$` and `%` are not allowed in names.
   - Names are case-sensitive: `Sum`, `sum` and `SUM` are three different variables.

   </blockquote>
   </details>

35. **Suppose a C program has the floating constant 2.5. What is the best way to treat it as a float data type?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 2.5d  
   (b) float(2.5)  
   (c) 2.5f  
   (d) (double)2.5

   answer: c — 2.5f  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.5f.** In C, a floating constant such as `2.5` has type `double` by default. Adding the suffix `f` (or `F`) makes it a `float` constant.

   A *literal* (or constant) is a fixed value written directly in the code. The compiler gives every literal a type. For floating literals the rule is simple: no suffix means `double`, `f`/`F` means `float`, and `l`/`L` means `long double`. Writing `2.5f` tells the compiler "store this as a 4-byte float", so no conversion from double is needed when you assign it to a float variable.

   ```c
   float x = 2.5f;   /* float literal, no conversion */
   float y = 2.5;    /* double literal, converted to float */
   ```

   **Why the other options are wrong:**
   - (a) `2.5d`: C has no `d` suffix for floating constants. It is a compile error in standard C.
   - (b) `float(2.5)`: this is C++ function-style cast syntax. Standard C does not allow it.
   - (d) `(double)2.5`: this casts to double, not float, and 2.5 is already a double.

   **Remember for the exam:**

   | Literal | Type |
   |---|---|
   | `2.5` | double |
   | `2.5f` / `2.5F` | float |
   | `2.5L` | long double |
   | `10u` | unsigned int |
   | `10L` | long int |
   | `10UL` | unsigned long |

   - A cast like `(float)2.5` also gives a float, but the suffix is the clean, standard way.
   - Mixing a double literal in a float expression promotes the whole expression to double.

   </blockquote>
   </details>

36. **On a typical 64-bit platform (char=1, int=4, double=8, natural alignment), the size of struct S { int a; char b; double c; char d; } is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 16 bytes  
   (b) 14 bytes  
   (c) 20 bytes  
   (d) 24 bytes

   answer: d — 24 bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 24 bytes.** The compiler adds *padding* bytes so that every member starts at an address that is a multiple of its own size, and it rounds the whole struct up to a multiple of its largest member (8 for `double`).

   *Alignment* means a variable of size n should sit at an address divisible by n, because the CPU reads aligned data in one memory access. To keep this rule, the compiler inserts unused *padding* bytes between members and at the end of the struct.

   Step-by-step layout of `struct S { int a; char b; double c; char d; }`:

   | Member | Size | Starts at offset | Padding after it |
   |---|---|---|---|
   | `int a` | 4 | 0 | none |
   | `char b` | 1 | 4 | 3 bytes (so `c` starts at 8) |
   | `double c` | 8 | 8 | none |
   | `char d` | 1 | 16 | 7 bytes (round 17 up to 24) |

   Total = 4 + 1 + 3 + 8 + 1 + 7 = **24 bytes**. The 7 bytes at the end are needed so that in an array of `S`, the next element's `double` is also 8-byte aligned.

   **Why the other options are wrong:**
   - (a) 16: this ignores the padding after `d`; it would only fit if members were reordered.
   - (b) 14: this is just the raw sum 4 + 1 + 8 + 1, with no padding at all (only true with `#pragma pack(1)`).
   - (c) 20: 20 is not a multiple of 8, so it breaks the end-padding rule.

   **Remember for the exam:**
   - Struct size is always a multiple of its largest member's alignment.
   - Reordering members from largest to smallest reduces padding: `{double c; int a; char b; char d;}` is 8 + 4 + 1 + 1 + 2 = 16 bytes.
   - `#pragma pack(1)` or `__attribute__((packed))` removes padding (size = sum of members).
   - A `union`'s size is the size of its largest member (plus any end padding).

   </blockquote>
   </details>

37. **Which one is not a reserve keyword in C Language?** *[nipu bhai mcq 725]*  
   (a) auto  
   (b) main  
   (c) case  
   (d) register

   answer: b — main  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) main.** `main` is not a keyword in C. It is only the name of the function where program execution starts.

   A *keyword* (reserved word) is a word that has a fixed meaning for the compiler, so you cannot use it as a variable or function name. C89/C99 has 32 such keywords. `main` is not in that list. It is a normal *identifier* (a user-given name) that the startup code calls first. You could even declare a local variable named `main` inside another function, and it would compile.

   **Why the other options are wrong:**
   - (a) `auto`: a keyword; it is the default storage class of local variables.
   - (c) `case`: a keyword; it labels a branch inside a `switch`.
   - (d) `register`: a keyword; it asks the compiler to keep a variable in a CPU register.

   **Remember for the exam:**
   - The 32 C keywords: `auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while`.
   - Not keywords (common traps): `main`, `printf`, `scanf`, `include`, `define`, `NULL`, `string`, `real`, `boolean`.
   - `sizeof` IS a keyword (an operator), even though it looks like a function.
   - C99 added `inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary`.
   - All C keywords are written in lowercase.

   </blockquote>
   </details>

38. **A C variable cannot start with** *[nipu bhai mcq 719], [nipu bhai mcq 720]*  
   (a) An alphabet  
   (b) A number  
   (c) A special symbol other than underscore  
   (d) both (b) and (c)

   answer: d — both (b) and (c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) both (b) and (c).** A C variable name must start with a letter or an underscore, so it can start neither with a digit nor with any special symbol other than `_`.

   A variable name is an *identifier*, a name the programmer gives to a variable, function or array. C has strict rules for identifiers:
   - The first character must be a letter (`a`–`z`, `A`–`Z`) or an underscore (`_`).
   - After the first character, letters, digits and underscores are allowed.
   - No spaces and no other symbols such as `$`, `#`, `@`, `-`.
   - It must not be a keyword, and C is *case-sensitive* (`Sum` and `sum` are different names).

   So `total1`, `_count` and `x` are valid, while `1total` (starts with a digit) and `#total` (starts with a symbol) are invalid.

   **Why the other options are wrong:**
   - (a) An alphabet: starting with a letter is exactly what is allowed.
   - (b) A number: this alone is correct but incomplete, because (c) is also forbidden.
   - (c) A special symbol other than underscore: also correct but incomplete, because (b) is also forbidden.

   **Remember for the exam:**

   | Identifier | Valid? | Reason |
   |---|---|---|
   | `_value` | Yes | starts with underscore |
   | `value2` | Yes | digit allowed after first char |
   | `2value` | No | starts with a digit |
   | `my-value` | No | hyphen not allowed |
   | `my value` | No | space not allowed |
   | `int` | No | keyword |

   - C89 guarantees only the first 31 characters of an internal identifier are significant (63 in C99).

   </blockquote>
   </details>

39. **Which is the right way to declare constant in C?** *[nipu bhai mcq 719]*  
   (a) int constant var =10;  
   (b) int const var = 10;  
   (c) const int var = 10;  
   (d) B & C Both

   answer: d — B & C Both  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) B & C Both.** The `const` qualifier can be written before or after the base type, so `const int var = 10;` and `int const var = 10;` declare exactly the same read-only integer.

   A *type qualifier* is a word that adds a property to a type. `const` says "this object cannot be changed after it is initialised". For a plain (non-pointer) variable, C lets you put `const` on either side of the type name, and both orders mean the same thing. Any later line like `var = 20;` gives a compile error.

   ```c
   const int a = 10;   /* valid */
   int const b = 10;   /* valid, same meaning */
   ```

   **Why the other options are wrong:**
   - (a) `int constant var = 10;`: `constant` is not a C keyword, so this is a syntax error.
   - (b) alone and (c) alone: each is correct, but the question has both as valid, so the complete answer is (d).

   **Remember for the exam:**
   - A `const` variable should be initialised when declared, because you cannot assign to it later.
   - With pointers, the position of `const` matters:

   | Declaration | Meaning |
   |---|---|
   | `const int *p` | pointer to a constant int (cannot change `*p`) |
   | `int const *p` | same as above |
   | `int * const p` | constant pointer (cannot change `p`) |
   | `const int * const p` | both are constant |

   - Another way to make a constant is `#define PI 3.14`, which is a preprocessor text replacement with no type.
   - `enum` constants are a third way to name integer constants.

   </blockquote>
   </details>

40. **Which one of the following is not a valid identifier?** *[nipu bhai mcq 720]*  
   (a) \_examveda  
   (b) 1examveda  
   (c) exam\_veda  
   (d) examveda1

   answer: b — 1examveda  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1examveda.** An identifier cannot begin with a digit, and `1examveda` begins with `1`.

   An *identifier* is the name you give to a variable, function or other item. C allows only letters, digits and the underscore in a name, and the first character must be a letter or an underscore. The compiler needs this rule so it can tell names apart from numbers: if `1examveda` were allowed, the scanner could not easily know whether `1...` starts a number or a name.

   **Why the other options are wrong (they are all valid):**
   - (a) `_examveda`: starting with an underscore is allowed.
   - (c) `exam_veda`: an underscore in the middle is allowed.
   - (d) `examveda1`: a digit is allowed anywhere except the first position.

   **Remember for the exam:**
   - Allowed characters: `A–Z`, `a–z`, `0–9`, `_`.
   - First character: a letter or `_` only.
   - No spaces, no special symbols (`$ # @ - .`), and no keywords (`int`, `while`, ...).
   - C is case-sensitive: `Exam`, `exam` and `EXAM` are three different names.
   - Names starting with `_` followed by a capital letter or another `_` (like `_Exam`, `__x`) are reserved for the compiler and library, so avoid them in real programs even though they compile.

   </blockquote>
   </details>

41. **Which of the following is not a correct variable type?** *[nipu bhai mcq 720]*  
   (a) float  
   (b) real  
   (c) int  
   (d) double

   answer: b — real  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) real.** C has no data type called `real`. Real (fractional) numbers in C are stored using `float`, `double` or `long double`.

   A *data type* tells the compiler how much memory a variable needs and what kind of values it holds. C's basic (primary) data types are `char`, `int`, `float`, `double` and `void`, and the modifiers `short`, `long`, `signed`, `unsigned` change their size or range. The word `real` is a type in Pascal and Fortran, which is why it appears as a trap here. Writing `real x;` in C gives a compile error because the compiler does not recognise `real`.

   **Why the other options are wrong (they are all valid C types):**
   - (a) `float`: single-precision floating point, usually 4 bytes.
   - (c) `int`: integer, usually 4 bytes on modern systems.
   - (d) `double`: double-precision floating point, usually 8 bytes.

   **Remember for the exam:**

   | Type | Typical size | Format specifier |
   |---|---|---|
   | `char` | 1 byte | `%c` |
   | `int` | 4 bytes (2 on old 16-bit) | `%d` |
   | `float` | 4 bytes (about 6–7 digits) | `%f` |
   | `double` | 8 bytes (about 15–16 digits) | `%lf` (scanf) |
   | `long double` | 10/12/16 bytes | `%Lf` |

   - `sizeof(char)` is always 1.
   - Not C types: `real`, `string`, `boolean` (C99 has `_Bool`, and `bool` via `<stdbool.h>`).

   </blockquote>
   </details>

42. **What is the difference between a declaration and a definition of a variable?** *[nipu bhai mcq 720]*  
   (a) Both can occur multiple times, but a declaration must occur first.  
   (b) A definition occurs once, but a declaration may occur many times.  
   (c) Both can occur multiple times, but a definition must occur first.  
   (d) A declaration occurs once, but a definition may occur many times.

   answer: b — A definition occurs once, but a declaration may occur many times.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A definition occurs once, but a declaration may occur many times.** A declaration only announces a name and its type, so it can be repeated; a definition actually creates the variable in memory, so there must be exactly one.

   A *declaration* tells the compiler "a variable with this name and this type exists somewhere". It does not reserve memory. The usual example is `extern int count;`. A *definition* is the place where memory is really allocated (and optionally an initial value is given), for example `int count = 0;`. A normal line like `int x;` inside a function is both a declaration and a definition at the same time.

   In a multi-file program you may write `extern int count;` in many `.c` files (or in a header included many times), but `int count = 0;` must appear in only one file. If you define it twice, the linker reports a "multiple definition" error.

   ```c
   extern int count;   /* declaration: no memory, can repeat */
   extern int count;   /* fine */
   int count = 0;      /* definition: memory allocated, only once */
   ```

   **Why the other options are wrong:**
   - (a) and (c): a definition cannot occur multiple times, so "both can occur multiple times" is false.
   - (d): this states the rule backwards. The book's key gave (d), but it is wrong.

   **Remember for the exam:**

   | | Declaration | Definition |
   |---|---|---|
   | Memory allocated? | No | Yes |
   | How many times? | Many | Exactly once |
   | Example (variable) | `extern int a;` | `int a = 5;` |
   | Example (function) | `int add(int, int);` (prototype) | `int add(int x, int y) { return x + y; }` |

   - Every definition is also a declaration, but not every declaration is a definition.
   - `extern` with an initialiser (`extern int a = 5;`) becomes a definition.

   </blockquote>
   </details>

## Programming Concepts (36)

1. **Who developed the C programming language?** *[nipu bhai mcq 24], [nipu bhai mcq clouditorg exam]*  
   (a) Bjarne Stroustrup  
   (b) James Gosling  
   (c) Dennis Ritchie  
   (d) Ray Boyce

   answer: c — Dennis Ritchie  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Dennis Ritchie.** Dennis Ritchie created the C language at AT&T Bell Laboratories around 1972, mainly to rewrite the UNIX operating system.

   C grew out of two older languages. Martin Richards made BCPL (1967). Ken Thompson simplified it into the language B (1969–70). Ritchie then added data types and other features to B, and the result was C. UNIX was rewritten in C in 1973, which made C famous as a *system programming language*, a language used to write operating systems and compilers. In 1978 Brian Kernighan and Dennis Ritchie published *The C Programming Language*, so early C is often called "K&R C".

   **Why the other options are wrong:**
   - (a) Bjarne Stroustrup: created C++ (first called "C with Classes") at Bell Labs in 1979–83.
   - (b) James Gosling: created Java at Sun Microsystems (released 1995).
   - (d) Ray Boyce: co-designed SQL (with Donald Chamberlin) and Boyce-Codd Normal Form (BCNF).

   **Remember for the exam:**

   | Language | Creator | Year |
   |---|---|---|
   | C | Dennis Ritchie | 1972 |
   | B | Ken Thompson | 1969–70 |
   | BCPL | Martin Richards | 1967 |
   | C++ | Bjarne Stroustrup | 1983 |
   | Java | James Gosling | 1995 |
   | Python | Guido van Rossum | 1991 |
   | UNIX | Ken Thompson & Dennis Ritchie | 1969 |

   - Standards: ANSI C / C89 (1989), C90, C99, C11, C17, C23.
   - C is called a *middle-level* language because it mixes high-level syntax with low-level features like pointers.

   </blockquote>
   </details>

2. **Which is not true? The scope of a macro definition** *[nipu bhai mcq 34]*  
   (a) Cannot be beyond the file in which it is defined  
   (b) May be part of a file  
   (c) Is the entire program  
   (d) Excludes string of characters within double quotes

   answer: c — Is the entire program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Is the entire program.** A macro is visible only from the line where it is `#define`d to the end of that same source file (or until an `#undef`). It does not cover the entire program.

   A *macro* is a name defined with `#define` that the *preprocessor* (the tool that runs before the compiler) replaces with its text. The preprocessor reads one file from top to bottom. So a macro:
   - has no effect on lines above its `#define`,
   - stops working after `#undef NAME`,
   - is unknown in other `.c` files unless they include the same header.

   Also, the preprocessor never replaces a macro name that appears inside a string literal. With `#define MAX 10`, the statement `printf("MAX");` still prints `MAX`.

   **Why the other options are true (so they are not the answer):**
   - (a) Cannot be beyond the file in which it is defined: true; another file must define or `#include` it again.
   - (b) May be part of a file: true; `#undef` can end the scope midway, so the macro covers only a part of the file.
   - (d) Excludes string of characters within double quotes: true; text inside `"..."` is never expanded.

   **Remember for the exam:**
   - Macro scope = from `#define` to `#undef` or end of the file (translation unit). Block braces `{ }` do not limit it.
   - Macros are not expanded inside string literals, character constants or comments.
   - `#undef NAME` removes a macro; you can then `#define` it again with a new value.
   - Sharing a macro across files is done by putting it in a header file and including it.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** The C preprocessor runs before the actual compilation and handles all `#` directives: macros, file inclusion and conditional compilation.

   The *preprocessor* is the first step in building a C program. It reads the source file and changes the text before the compiler ever sees it. Every line that starts with `#` is a *preprocessor directive*, an instruction for this step. Its output is a pure C file (often saved as a `.i` file) with no `#` lines left.

   Checking each statement:
   - Statement 1, conditional compilation: true. `#if`, `#ifdef`, `#ifndef`, `#elif`, `#else`, `#endif` keep or drop blocks of code.
   - Statement 2, macros: true. `#define` creates a macro and `#undef` removes it; every use is replaced by its text.
   - Statement 3, include files: true. `#include <stdio.h>` pastes the whole header file in place of that line.
   - Statement 4, acts before compilation: true. That is why it is called the *pre*-processor.

   **Why the other options are wrong:**
   - (a) 1 and 2, (b) 3 only, (c) 1, 2 and 3: each leaves out at least one true statement.

   **Remember for the exam:**

   | Directive | Job |
   |---|---|
   | `#include` | file inclusion |
   | `#define`, `#undef` | macro definition / removal |
   | `#if`, `#ifdef`, `#ifndef`, `#else`, `#elif`, `#endif` | conditional compilation |
   | `#error` | stop with an error message |
   | `#pragma` | compiler-specific instruction |
   | `#line` | change line number / file name in messages |

   - The preprocessor also removes comments.
   - Predefined macros: `__FILE__`, `__LINE__`, `__DATE__`, `__TIME__`, `__STDC__`.
   - `#include <file>` searches the system folders; `#include "file"` searches the current folder first.

   </blockquote>
   </details>

4. **Choose the correct statements:** *[nipu bhai mcq 43]*  
   (a) Constant expressions are evaluated at compile time  
   (b) String constants can be concatenated at compile time  
   (c) Size of array must be known at compile time  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** All three facts are done by the compiler before the program runs: constant expressions are calculated, adjacent strings are joined, and the size of an ordinary array is fixed.

   *Compile time* means while the compiler is translating the code; *run time* means while the program is executing. C does several jobs at compile time:
   - **Constant expressions:** an expression made only of constants, like `60 * 60 * 24`, is calculated by the compiler (called *constant folding*). The program just stores `86400`.
   - **String concatenation:** two string literals written next to each other, like `"Hello, " "World"`, are joined into one string `"Hello, World"` during translation. No function call happens at run time.
   - **Array size:** for a normal array such as `int a[10];`, the size must be a constant the compiler knows, because it reserves the memory in advance.

   ```c
   #define N 5
   int a[N * 2];                  /* size 10, known at compile time */
   char *s = "Bangla" "desh";     /* becomes "Bangladesh" */
   ```

   **Why the other options are wrong:**
   - (a), (b) and (c) alone: each is true, but choosing only one ignores the other two true statements.

   Note: C99 added *variable-length arrays* (VLAs), whose size can be a run-time value inside a function, so (c) is strictly true for classic (C89) fixed-size arrays. Exams follow the classic rule.

   **Remember for the exam:**
   - `sizeof` is evaluated at compile time (except for VLAs).
   - Macro expansion happens even earlier, at preprocessing time.
   - Memory from `malloc()`/`calloc()` is allocated at run time; normal arrays get their size at compile time.
   - A `case` label in `switch` must also be a compile-time integer constant.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A-3, B-4, C-2, D-1.** An activation record is created on a subroutine call, the location counter is kept by the assembler, reference counts are a garbage-collection method, and address relocation is done by the linking loader.

   Each term belongs to one stage of running a program:
   - **A. Activation record → 3. Subroutine call.** An *activation record* (stack frame) is a block of memory pushed on the stack every time a function (subroutine) is called. It holds parameters, local variables and the return address.
   - **B. Location counter → 4. Assembler.** The *location counter* is a variable inside the assembler that keeps the address of the next instruction or data item while it translates assembly code. It is used to build the symbol table.
   - **C. Reference counts → 2. Garbage collection.** In *reference counting*, each heap object stores how many pointers refer to it. When the count becomes 0, the object is garbage and its memory is freed.
   - **D. Address relocation → 1. Linking loader.** *Relocation* means adjusting addresses in object code so the program can run from wherever it is placed in memory. The linking loader does this while combining modules.

   **Why the other options are wrong:**
   - (a) and (b) pair reference counts with the linking loader and relocation with garbage collection, which is reversed.
   - (b) and (c) also pair the location counter with subroutine calls and activation records with the assembler, which is wrong.

   **Remember for the exam:**

   | Tool / idea | Key job |
   |---|---|
   | Assembler | location counter, symbol table, two-pass translation |
   | Linker | resolves external references between object files |
   | Loader | puts program in memory, does relocation |
   | Run-time stack | activation records for calls |
   | Garbage collector | reference counting, mark-and-sweep |

   - Reference counting cannot free cyclic structures; mark-and-sweep can.

   </blockquote>
   </details>

6. **It is not advisable to use macros instead of functions because** *[nipu bhai mcq 62]*  
   (a) No type checking will be done and it increases the code size.  
   (b) Recursion is not possible.  
   (c) Pointers cannot be used with macro identifiers.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A macro is only text replacement done by the preprocessor, so it has no type checking, it makes the code bigger, it cannot call itself recursively, and it has no address that a pointer can hold.

   A *function-like macro* such as `#define SQUARE(x) ((x)*(x))` is copied into the code at every place it is used. Nothing is "called" at run time. This causes the problems listed:
   - **(a) No type checking and larger code:** the compiler never sees the macro's parameters as typed values, so `SQUARE("hi")` is not caught as a type error at the macro. And if the macro is used 100 times, its body is pasted 100 times, increasing the program size.
   - **(b) Recursion is not possible:** the preprocessor does not expand a macro inside its own expansion, so a macro cannot call itself the way a recursive function can.
   - **(c) Pointers cannot be used with macro identifiers:** a macro has no address in memory, so you cannot make a function pointer to it or pass it to another function as a callback.

   **Why each single option is incomplete:**
   - (a), (b) and (c) are all true disadvantages, so picking only one of them misses the others.

   **Remember for the exam:**

   | Point | Macro | Function |
   |---|---|---|
   | Processed by | preprocessor | compiler |
   | Type checking | no | yes |
   | Code size | grows with each use | one copy |
   | Speed | faster (no call overhead) | slower (call overhead) |
   | Recursion | not possible | possible |
   | Address / pointer | none | function pointer allowed |
   | Debugging | hard | easy |

   - Arguments with side effects (`SQUARE(i++)`) may be evaluated twice in a macro.
   - C99 `inline` functions give macro-like speed with full type checking.

   </blockquote>
   </details>

7. **Use of macro instead of function is recommended** *[nipu bhai mcq 62]*  
   (a) When one wants to reduce the execution time.  
   (b) When there is a loop with a function call inside.  
   (c) When a function is called in many places in a program.  
   (d) In (a) and (b) above

   answer: d — In (a) and (b) above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) In (a) and (b) above.** A macro is pasted directly into the code, so it removes the cost of a function call. That saves time, and the saving matters most inside a loop where the call would happen again and again.

   Every function call has *call overhead*: the program must push arguments and the return address on the stack, jump to the function, create its stack frame, and jump back. For a tiny job (like finding the larger of two numbers) this overhead can cost more than the job itself. A macro such as `#define MAX(a,b) ((a)>(b)?(a):(b))` has no call at all, because the preprocessor replaces it with the expression.

   - **(a) To reduce execution time:** correct; no call overhead means faster code.
   - **(b) A loop with a function call inside:** correct; if a loop runs a million times, a million calls are saved.

   **Why the other options are wrong:**
   - (c) When a function is called in many places: wrong. Every use of a macro pastes a new copy of its body, so using a macro in many places makes the program much larger. A function keeps one copy, which is better here.
   - (a) or (b) alone: each is true, but (d) includes both.

   **Remember for the exam:**
   - Macro = faster but bigger code (*time vs space trade-off*).
   - Function = slower (call overhead) but smaller code and type-safe.
   - Use macros for small, frequently used code; use functions for large or reused logic.
   - Modern compilers often *inline* small functions automatically, giving the same speed benefit safely.

   </blockquote>
   </details>

8. **A file is preferable to an array of structures because** *[nipu bhai mcq 66]*  
   (a) File lives even after the program that created it terminates  
   (b) Memory space will not be wasted.  
   (c) There are many system tools to manipulate files.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A file stays after the program ends, it is kept on disk instead of using main memory, and the operating system provides many tools to work with files.

   An *array of structures* lives in RAM (main memory). It exists only while the program runs, and its size uses up memory even for empty slots. A *file* lives on secondary storage such as a hard disk or SSD.
   - **(a) A file lives after the program ends:** this is called *persistence*. When the program terminates, the array is gone, but the file and its records remain for next time.
   - **(b) Memory space is not wasted:** a big fixed-size array reserves RAM even if only a few records are used. A file grows only as records are written, and its data does not occupy main memory.
   - **(c) Many system tools manipulate files:** commands and programs for copying, sorting, searching, printing, backing up and editing (`cp`, `sort`, `grep`, text editors) all work on files, not on an array inside a running program.

   **Why each single option is incomplete:**
   - (a), (b) and (c) are all valid advantages, so only (d) covers them all.

   **Remember for the exam:**
   - C file handling uses `FILE *fp = fopen("data.txt", "r");` and `fclose(fp);`.
   - Text I/O: `fprintf`, `fscanf`, `fgets`, `fputs`, `fgetc`, `fputc`.
   - Binary I/O for structures: `fwrite(&rec, sizeof(rec), 1, fp)` and `fread(...)`.
   - RAM is *volatile* (data lost when power goes); disk is *non-volatile*.

   </blockquote>
   </details>

9. **In the C language** *[nipu bhai mcq 67]*  
   (a) At most one activation record exists between the current activation record and the activation record for the main.  
   (b) The number of activation records between the current activation record and the activation record for the main depends on the actual function calling sequence.  
   (c) The visibility of global variables depends on the actual function calling sequence.  
   (d) Recursion requires the activation record for the recursive function to be saved on a different stack before the recursive function can be called.

   answer: b — The number of activation records between the current activation record and the activation record for the main depends on the actual function calling sequence.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The number of activation records between the current activation record and the activation record for main depends on the actual function calling sequence.** This is GATE CS 2002. Each call pushes one new record, so the depth of the stack depends on which functions were called at run time.

   An *activation record* (also called a *stack frame*) is the block of memory created on the run-time stack each time a function is called. It holds the return value, parameters, a control link to the caller, saved registers, local variables and temporaries. When the function returns, its record is popped.

   If `main` calls `f`, `f` calls `g`, and `g` calls `h`, then while `h` runs there are two records (`f`, `g`) between `main` and the current one. If `main` called `h` directly, there would be none. With recursion, there can be hundreds. So the number is decided by the calling sequence at run time.

   ![Activation record layout showing return values, parameter list, control links, access links, saved machine status, local data and temporaries](images/c-programming-activation-record-fields.png)
   *Figure: Fields of an activation record. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) "At most one record in between": false; any chain of calls (or recursion) can put many records between them.
   - (c) Visibility of globals depends on the calling sequence: false; C uses *static (lexical) scope*, so global visibility depends on where the variable is declared in the source, not on who called whom.
   - (d) Recursion needs a different stack: false; a recursive call simply pushes another record on the same stack.

   **Remember for the exam:**
   - Control link (dynamic link) points to the caller's record; access link (static link) points to the enclosing scope's record.
   - C has no nested functions, so it needs no access links or displays.
   - Too deep recursion causes *stack overflow*.

   </blockquote>
   </details>

10. **The goal of structured programming is to** *[nipu bhai mcq 68]*  
   (a) Have well indented programs  
   (b) Be able to infer the flow of control from the compiled code  
   (c) Be able to infer the flow of control from the program text  
   (d) Avoid the use of GOTO statements

   answer: c — Be able to infer the flow of control from the program text  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Be able to infer the flow of control from the program text.** This is GATE CS 2004. Structured programming wants the order in which statements run to be clear just by reading the source code.

   *Flow of control* means the order in which statements are executed. *Structured programming* is a style, promoted by Edsger Dijkstra and based on the Böhm–Jacopini theorem, that builds every program from only three control structures:
   - **Sequence:** statements run one after another.
   - **Selection:** choose a path with `if`/`else` or `switch`.
   - **Iteration:** repeat with `while`, `for` or `do-while`.

   Each structure has one entry and one exit. Because of this, a reader can follow the program text from top to bottom and know exactly how control moves. Unrestricted `goto` jumps produce "spaghetti code", where control can leap anywhere, so structured programming avoids them. But avoiding `goto` is a *means* to the goal, not the goal itself.

   **Why the other options are wrong:**
   - (a) Well indented programs: indentation helps reading but is only formatting; it does not change the control flow.
   - (b) Infer flow from the compiled code: the goal is about the human-readable source, not machine code.
   - (d) Avoid GOTO: this is a technique used to reach the goal, not the goal itself.

   **Remember for the exam:**
   - Three basic constructs: sequence, selection, iteration (Böhm–Jacopini, 1966).
   - Dijkstra's letter "Go To Statement Considered Harmful" (1968).
   - Structured languages: C, Pascal, ALGOL; unstructured style: early BASIC, assembly.
   - Benefits: easier to read, test, debug and maintain; supports top-down design.

   </blockquote>
   </details>

11. **If a file is opened in w+ mode then which is not possible?** *[nipu bhai mcq 68]*  
   (a) Appending is possible  
   (b) Reading is possible  
   (c) Writing is possible  
   (d) After write operation reading is possible without closing and re-opening.

   answer: a — Appending is possible  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Appending is possible.** Mode `"w+"` erases (truncates) the file to zero length when it opens, so the old contents are gone and there is nothing to append to. Reading and writing are both allowed.

   `fopen()` takes a *mode string* that decides what you can do with the file. `"w+"` means "write plus read":
   - If the file exists, its contents are deleted and you start with an empty file.
   - If it does not exist, a new empty file is created.
   - You can write data and then read it back.

   To read what you just wrote without closing the file, move the file position first with `fseek()` or `rewind()`, because the position is at the end after writing. So (d) is possible.

   ```c
   FILE *fp = fopen("data.txt", "w+");  /* old data erased */
   fputs("Hello", fp);
   rewind(fp);                          /* go back to start */
   fgets(buf, 10, fp);                  /* reads "Hello" */
   ```

   **Why the other options are wrong (they are all possible):**
   - (b) Reading is possible: yes, the `+` adds reading.
   - (c) Writing is possible: yes, `w` is a write mode.
   - (d) Reading after writing without reopening: yes, after `fseek`/`rewind`.

   **Remember for the exam:**

   | Mode | Read | Write | File missing | Old data |
   |---|---|---|---|---|
   | `r` | yes | no | error (NULL) | kept |
   | `w` | no | yes | created | erased |
   | `a` | no | at end only | created | kept |
   | `r+` | yes | yes | error (NULL) | kept |
   | `w+` | yes | yes | created | erased |
   | `a+` | yes | at end only | created | kept |

   - Add `b` for binary files: `"rb"`, `"wb+"`, `"ab"`.

   </blockquote>
   </details>

12. **If a file is opened in r+ mode then** *[nipu bhai mcq 68]*  
   1. Reading is possible.
   2. Writing is possible.
   3. It will be created if it does not exist.

   (a) 1 is true  
   (b) 1 and 3 are true  
   (c) 1 and 2 are true  
   (d) 1, 2 and 3 are true

   answer: c — 1 and 2 are true  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 and 2 are true.** Mode `"r+"` opens an existing file for both reading and writing, but it does not create a new file. If the file is missing, `fopen()` fails and returns `NULL`.

   The letter `r` means the file must already exist. The `+` adds the other operation, so `"r+"` allows reading and writing (updating) of the same file. The file is not erased, and the position starts at the beginning, so a write overwrites the bytes that are there.

   - Statement 1, reading is possible: true.
   - Statement 2, writing is possible: true.
   - Statement 3, created if it does not exist: false. Only the `w`, `w+`, `a` and `a+` modes create missing files.

   ```c
   FILE *fp = fopen("marks.txt", "r+");
   if (fp == NULL) {
       printf("File not found\n");   /* r+ does not create it */
   }
   ```

   **Why the other options are wrong:**
   - (a) 1 is true: incomplete, because writing is also possible.
   - (b) 1 and 3: statement 3 is false.
   - (d) 1, 2 and 3: statement 3 is false.

   **Remember for the exam:**
   - `r` / `r+`: file must exist; contents kept; start at beginning.
   - `w` / `w+`: create or erase; start at beginning.
   - `a` / `a+`: create if missing; every write goes to the end.
   - Always check `fopen()` for `NULL` before using the file.
   - When switching between reading and writing in `+` modes, call `fseek()`, `fflush()` or `rewind()` in between.

   </blockquote>
   </details>

13. **The contents of a file will be lost if it is opened in** *[nipu bhai mcq 68]*  
   (a) a mode  
   (b) w mode and w+ mode  
   (c) r+ mode  
   (d) a+ mode

   answer: b — w mode and w+ mode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) w mode and w+ mode.** Opening an existing file in `"w"` or `"w+"` *truncates* it, which means its length is cut to zero and all old contents are lost.

   The `w` family of modes is meant for writing a file from scratch. When `fopen("data.txt", "w")` finds that `data.txt` already exists, it empties the file before you write anything. `"w+"` behaves the same way but also lets you read. So any data that was in the file before is destroyed the moment the file is opened, even if you write nothing.

   The other modes keep the old data:
   - `"a"` and `"a+"` (append) put the position at the end, so new data is added after the old data.
   - `"r+"` opens for update and leaves the contents in place; it only overwrites the exact bytes you write.

   **Why the other options are wrong:**
   - (a) a mode: appends at the end; old contents stay.
   - (c) r+ mode: reads and updates; old contents stay (and the file must already exist).
   - (d) a+ mode: reads and appends; old contents stay.

   **Remember for the exam:**

   | Mode | Old contents | If file missing |
   |---|---|---|
   | `r`, `r+` | kept | `fopen` returns NULL |
   | `w`, `w+` | **lost (truncated)** | new file created |
   | `a`, `a+` | kept, writes go to end | new file created |

   - To protect data, open in `"a"` instead of `"w"` when you only want to add records.
   - C11 added `"x"` (e.g. `"wx"`), which fails if the file already exists instead of erasing it.

   </blockquote>
   </details>

14. **Which is false about ftell?** *[nipu bhai mcq 69]*  
   (a) Is a function  
   (b) Gives the current file position indicator  
   (c) Can be used to find the size of a file  
   (d) Is meant for checking whether a given file exists or not

   answer: d — Is meant for checking whether a given file exists or not  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Is meant for checking whether a given file exists or not.** `ftell()` only returns the current position in an open file. It has nothing to do with checking whether a file exists.

   `long ftell(FILE *fp);` is a standard library function in `<stdio.h>`. The *file position indicator* is a counter that says how many bytes from the start of the file the next read or write will happen. `ftell()` returns that value (or `-1L` on error).

   A common trick uses it to find a file's size: move to the end with `fseek()`, then ask for the position.

   ```c
   fseek(fp, 0, SEEK_END);    /* go to end of file */
   long size = ftell(fp);     /* position = size in bytes */
   rewind(fp);                /* back to start */
   ```

   To check whether a file exists, you normally try `fopen(name, "r")` and see if it returns `NULL` (or use `access()` on POSIX systems).

   **Why the other options are wrong (they are all true about ftell):**
   - (a) Is a function: yes, a library function returning `long`.
   - (b) Gives the current file position indicator: yes, that is its main job.
   - (c) Can be used to find the size of a file: yes, together with `fseek(fp, 0, SEEK_END)`.

   **Remember for the exam:**

   | Function | Purpose |
   |---|---|
   | `ftell(fp)` | returns current position (long) |
   | `fseek(fp, offset, origin)` | moves position; 3 arguments |
   | `rewind(fp)` | moves to beginning |
   | `feof(fp)` | true when end of file is reached |
   | `fgetpos` / `fsetpos` | save / restore position |

   - Origins for `fseek`: `SEEK_SET` (0, start), `SEEK_CUR` (1, current), `SEEK_END` (2, end).

   </blockquote>
   </details>

15. **Which of the following is true about fseek function** *[nipu bhai mcq 69]*  
   (a) It needs 2 arguments  
   (b) It makes the rewind function unnecessary  
   (c) It is meant for checking whether a given file exists or not  
   (d) It needs 1 argument

   answer: b — It makes the rewind function unnecessary  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It makes the rewind function unnecessary.** `fseek(fp, 0, SEEK_SET)` moves the file position to the beginning, which is exactly what `rewind(fp)` does, so `fseek` can replace `rewind`.

   `int fseek(FILE *fp, long offset, int origin);` moves the *file position indicator* (the place where the next read or write happens). It takes **three** arguments:
   - `fp`: the file pointer,
   - `offset`: how many bytes to move (can be negative),
   - `origin`: where to count from: `SEEK_SET` (start), `SEEK_CUR` (current position) or `SEEK_END` (end).

   It returns 0 on success and a non-zero value on failure.

   ```c
   fseek(fp, 0, SEEK_SET);    /* same effect as rewind(fp) */
   fseek(fp, 10, SEEK_CUR);   /* skip 10 bytes forward */
   fseek(fp, -5, SEEK_END);   /* 5 bytes before the end */
   ```

   A small difference: `rewind()` also clears the file's error indicator and returns nothing, while `fseek()` reports success through its return value. For moving to the start, though, `fseek` does the job.

   **Why the other options are wrong:**
   - (a) It needs 2 arguments: false; it needs 3.
   - (c) Checks whether a file exists: false; that is done by testing `fopen()` for `NULL`.
   - (d) It needs 1 argument: false; that describes `rewind(fp)` or `ftell(fp)`.

   **Remember for the exam:**
   - `SEEK_SET` = 0, `SEEK_CUR` = 1, `SEEK_END` = 2.
   - `ftell(fp)` gives the current position; `fseek` + `ftell` gives the file size.
   - `fseek` is used for *random access* in files (jumping straight to record n with `fseek(fp, n * sizeof(rec), SEEK_SET)`).

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Finds the square root of 3\*a + 4\*b + 5.** The macro does not put brackets around its parameters, so after text replacement the multiplication binds to the wrong terms.

   A *function-like macro* is replaced by its body, and each parameter is replaced by the exact text of the argument, not by its value. Here the macro body is `sqrt(a*a + b*b);`. For the call `hypotenuse(a + 2, b + 3)`, every `a` becomes `a + 2` and every `b` becomes `b + 3`:

   ```c
   sqrt(a + 2*a + 2 + b + 3*b + 3);
   ```

   Step 1: `*` has higher precedence than `+`, so `2*a` and `3*b` are done first.
   Step 2: collect like terms: `a + 2a = 3a`, `b + 3b = 4b`, and `2 + 3 = 5`.
   Step 3: the result is `sqrt(3*a + 4*b + 5)`, not `sqrt((a+2)² + (b+3)²)`.

   Note: the question prints a space between `hypotenuse` and `(a, b)`. In real C that space would make it an object-like macro and the call would not compile. The original question (ISRO 2015) has no space, and the expected answer is (d).

   **Why the other options are wrong:**
   - (a) and (b): these would be true only if the macro were written `sqrt((a)*(a) + (b)*(b))`.
   - (c) Is invalid: the call expands to legal C (the extra `;` just makes an empty statement), so it is valid.

   **Remember for the exam:**
   - Always bracket every parameter and the whole body: `#define SQ(x) ((x)*(x))`.
   - `#define SQ(x) x*x` gives `SQ(2+3)` = `2+3*2+3` = 11, not 25.
   - Macros substitute text before compilation; they never evaluate arguments first.
   - No space is allowed between a function-like macro's name and its `(`.

   </blockquote>
   </details>

17. **For the previous question, which of the following macro-calls, will find the hypotenuse of a right angled triangle with sides a + 1 and b + 1?** *[nipu bhai mcq 69]*  
   (a) Hypotenuse (a + 1, b + 1)  
   (b) Hypotenuse (++a, ++b)  
   (c) Hypotenuse (a++, b++)  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** With the macro `#define hypotenuse(a, b) sqrt(a*a + b*b);`, none of the given calls computes `sqrt((a+1)² + (b+1)²)`, because the parameters are not bracketed and each argument is pasted in twice.

   A macro copies argument *text* into its body. Each parameter appears two times in `a*a + b*b`, so the argument text appears twice too:
   - **(a) `hypotenuse(a + 1, b + 1)`** expands to `sqrt(a + 1*a + 1 + b + 1*b + 1)` = `sqrt(2a + 2b + 2)`. Wrong, because of missing brackets.
   - **(b) `hypotenuse(++a, ++b)`** expands to `sqrt(++a*++a + ++b*++b)`. The variable `a` is incremented twice in one expression with no sequence point, which is *undefined behaviour* in C. Even on compilers that give a number, `a` ends up increased by 2, not 1.
   - **(c) `hypotenuse(a++, b++)`** expands to `sqrt(a++*a++ + b++*b++)`. Same problem: undefined behaviour, and it uses the old values, not `a + 1`.

   Also, `Hypotenuse` with a capital `H` is a different name from `hypotenuse`, since C is case-sensitive, so the printed calls would not even match the macro.

   **Why (d) is right:** no option gives the true hypotenuse, so "None of the above" is the only correct choice.

   **Remember for the exam:**
   - Safe version: `#define hypotenuse(a, b) sqrt((a)*(a) + (b)*(b))`, then call `hypotenuse(a + 1, b + 1)`.
   - Never pass `++`/`--` or function calls to a macro that uses its parameter more than once (side effects repeat).
   - Modifying one variable twice between sequence points (e.g. `i = i++ + ++i`) is undefined behaviour.
   - An `inline` function avoids all these macro traps.

   </blockquote>
   </details>

18. **Faster access to non-local variables is achieved using an array of pointers to activation records called a** *[nipu bhai mcq 70]*  
   (a) Stack  
   (b) Display  
   (c) Heap  
   (d) Activation tree

   answer: b — Display  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Display.** A *display* is an array of pointers in which entry `i` points to the most recent activation record at nesting depth `i`, so a non-local variable can be reached in one step.

   In languages that allow nested procedures (Pascal, Ada, ALGOL), an inner procedure may use variables of an outer procedure. These are called *non-local variables*. They live in the outer procedure's *activation record* (its stack frame). There are two ways to find them:
   - **Access links (static links):** each activation record keeps a pointer to the record of its lexically enclosing procedure. To reach a variable 3 levels out, you follow 3 links, so the cost grows with nesting depth.
   - **Display:** a separate array `d[]` keeps one pointer per nesting level. To reach a variable at depth `i`, the code reads `d[i]` and then the offset in that record. This takes a fixed, small number of memory accesses, so it is faster.

   When a procedure at depth `i` is called, the old `d[i]` is saved in its new record and `d[i]` is set to the new record; it is restored on return.

   **Why the other options are wrong:**
   - (a) Stack: the area where activation records are stored, not an array of pointers to them.
   - (c) Heap: used for dynamic memory (`malloc`, `new`), not for finding non-local variables.
   - (d) Activation tree: a diagram showing how procedures call each other during a run; it is not a run-time data structure for access.

   **Remember for the exam:**

   | Method | Access cost | Extra storage |
   |---|---|---|
   | Access link chain | grows with nesting depth | one pointer per record |
   | Display | constant | one array of size = max depth |

   - Control link (dynamic link) = pointer to the caller's record.
   - C has no nested functions, so C compilers need neither displays nor access links.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) I-C, II-D, III-B, IV-A.** Fortran 77 and Pascal are imperative, C++/Smalltalk/Java are object-oriented, Lisp is functional, and Prolog is a logic language.

   A *programming paradigm* is a basic style of writing programs:
   - **I. Imperative → C (Fortran 77, Pascal).** The program is a sequence of commands that change variables (state) step by step: "do this, then do that". C, Fortran, Pascal, COBOL and BASIC follow this style.
   - **II. Object oriented → D (C++, Smalltalk, Java).** The program is built from *objects*, which bundle data with the functions that work on it. Key ideas are class, inheritance, encapsulation and polymorphism. Smalltalk is considered the first pure object-oriented language.
   - **III. Functional → B (Lisp).** The program is a set of mathematical functions; it avoids changing state and uses recursion instead of loops. Lisp (1958) is the classic example, along with Haskell, ML and Scheme.
   - **IV. Logic → A (Prolog).** You state facts and rules, and the system finds answers by logical inference. Prolog is the standard logic language, used in AI.

   **Why the other options are wrong:**
   - (b) I-A: Prolog is not imperative, and III-C wrongly calls Fortran functional.
   - (c) I-D, II-C: swaps the imperative and object-oriented languages.
   - (d) III-A, IV-B: swaps Prolog and Lisp.

   **Remember for the exam:**

   | Paradigm | Languages |
   |---|---|
   | Imperative / procedural | C, Fortran, Pascal, COBOL, BASIC |
   | Object-oriented | Smalltalk, C++, Java, C#, Python |
   | Functional | Lisp, Haskell, ML, Scheme, Erlang |
   | Logic | Prolog |
   | Declarative (query) | SQL |

   - *Declarative* paradigms (functional, logic, SQL) say *what* to compute; imperative says *how*.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** All four statements are true about the C language itself, so none of them is "not true".

   These lines come from how Kernighan and Ritchie describe C in *The C Programming Language*. The key idea is that the core language is very small, and many features come from the *standard library* (ready-made functions such as `printf`) instead of from the language grammar.
   - Statement 1, C provides no input-output features: true. C has no built-in `READ` or `WRITE` statement. `printf`, `scanf`, `getchar` are library functions declared in `<stdio.h>`.
   - Statement 2, C provides no file access features: true. There is no built-in file statement; `fopen`, `fread`, `fclose` are also library functions.
   - Statement 3, C borrowed most of its ideas from BCPL: true. C came from BCPL through the language B, and kept many of its ideas, such as reaching memory through pointers and a small, close-to-the-hardware core.
   - Statement 4, C provides no features to manipulate composite objects: true in the K&R sense. C has no operators that work on a whole string, array, set or list at once. You cannot write `a = b` for two arrays or `s1 + s2` for strings; you must call `strcpy`, `strcat` or loop over elements. (Whole-struct assignment was added later in ANSI C, which is why some books argue about this point.)

   **Why the other options are wrong:**
   - (a), (b) and (c) all claim that some statements are false, but every statement is true.

   **Remember for the exam:**
   - Language family: BCPL (Martin Richards) → B (Ken Thompson) → C (Dennis Ritchie, 1972).
   - I/O, strings, maths and memory functions all come from library headers: `<stdio.h>`, `<string.h>`, `<math.h>`, `<stdlib.h>`.
   - C has 32 keywords in C89; none of them is for input/output.

   </blockquote>
   </details>

21. **Any C program** *[nipu bhai mcq 78]*  
   (a) Must contain at least one function  
   (b) Need not contain any function  
   (c) Needs input data  
   (d) None of the above

   answer: a — Must contain at least one function  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Must contain at least one function.** Every complete C program must have the function `main()`, because that is where execution starts. So a C program always has at least one function.

   When you run a C program, the operating system's startup code calls `main()`. If there is no `main`, the linker reports an error such as "undefined reference to `main`", and no executable is produced. A C program is really a collection of functions, and `main` is the one function that must always be present. The smallest valid program is:

   ```c
   int main(void)
   {
       return 0;
   }
   ```

   This program has one function, takes no input and produces no output, yet it is a complete C program.

   **Why the other options are wrong:**
   - (b) Need not contain any function: false; without `main` the program cannot be linked or run.
   - (c) Needs input data: false; the program above needs no input. Many programs only print output.
   - (d) None of the above: false, because (a) is correct.

   **Remember for the exam:**
   - A program has exactly one `main()`; two `main` functions give a linker error.
   - Standard forms: `int main(void)` and `int main(int argc, char *argv[])`.
   - `return 0;` from `main` means success to the operating system.
   - `main` is not a keyword; it is a user-defined function with a special role.
   - Execution always starts at `main`, no matter where it appears in the file.

   </blockquote>
   </details>

22. **Preprocessing is typically done** *[nipu bhai mcq 79]*  
   (a) Either before or at the beginning of the compilation process  
   (b) After compilation but before execution  
   (c) After loading  
   (d) None of the above

   answer: a — Either before or at the beginning of the compilation process  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Either before or at the beginning of the compilation process.** Preprocessing is the very first stage of building a C program. It handles every `#` directive before the compiler proper starts translating code.

   Building an executable from a `.c` file takes four stages:
   - **Preprocessing:** the preprocessor expands macros, pastes in `#include` files, keeps or removes code for `#if`/`#ifdef`, and deletes comments. Output: a `.i` file.
   - **Compilation:** the compiler checks syntax and types and turns the code into assembly language. Output: a `.s` file.
   - **Assembly:** the assembler turns assembly into machine code. Output: an object file `.o` (or `.obj`).
   - **Linking:** the linker joins object files and library code (like `printf`) into one executable.

   The preprocessor may be a separate program (like `cpp`) that runs before the compiler, or it may be built into the compiler as its first phase. That is why the answer says "either before or at the beginning".

   ![Flowchart of C compilation: source file goes to preprocessor (.i file), compiler (.s assembly), assembler (.o object code) and linker (executable)](images/c-programming-compilation-process-stages.png)
   *Figure: Stages of the C compilation process. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) After compilation but before execution: by then the `#` lines must already be gone, or the compiler could not understand them. Linking and loading happen in this gap.
   - (c) After loading: loading puts the finished program in memory to run; no source text is left to preprocess.
   - (d) None of the above: (a) is correct.

   **Remember for the exam:**
   - `gcc -E file.c` stops after preprocessing; `-S` after compilation; `-c` after assembly.
   - Order: preprocessor → compiler → assembler → linker → loader.
   - Macro errors often show up as compiler errors, because the compiler sees only the expanded text.

   </blockquote>
   </details>

23. **Which of the following comments about the preprocessor directive # are correct?** *[nipu bhai mcq 79]*  
   (a) It converts the formal argument in the macro definition into a string.  
   (b) It strips out redundant blanks.  
   (c) It concatenates adjacent strings, if any.  
   (d) All of the above

   answer: a — It converts the formal argument in the macro definition into a string.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) It converts the formal argument in the macro definition into a string.** The `#` operator inside a macro body is called the *stringizing operator*. It turns a macro argument into a string literal.

   **Why it is right**

   A *macro* is a name that the preprocessor replaces with some text before compilation. Inside a function-like macro, writing `#` before a parameter name tells the preprocessor: "put this argument in double quotes".

   ```c
   #define SHOW(x) printf(#x " = %d\n", x)

   SHOW(a + b);   /* becomes printf("a + b" " = %d\n", a + b); */
   ```

   While doing this, the preprocessor also cleans the spaces: spaces at the start and end of the argument are removed, and a run of many spaces in the middle becomes one space. So statement (b) is also partly true, but it is only a side effect. The main job of `#`, and the answer exam keys give, is (a).

   **Why the other options are wrong**

   - (b) Removing extra blanks is only a by-product of stringizing, not the purpose of `#`.
   - (c) Joining adjacent strings such as `"a" "b"` into `"ab"` is done in a later translation phase, not by `#`.
   - (d) Since (c) is false, "All of the above" cannot be right.

   **Remember for the exam**

   | Operator | Name | Job |
   |---|---|---|
   | `#` (in macro body) | stringizing | argument → `"string"` |
   | `##` | token pasting | joins two tokens: `a ## b` → `ab` |
   | `#` (line start) | directive marker | starts `#include`, `#define`, `#if` ... |

   - Adjacent string literals are joined automatically: `"Hello " "World"` → `"Hello World"`.
   - `#` does not macro-expand its argument first; use a two-level macro if you need that.

   </blockquote>
   </details>

24. **In a program constant is defined** *[nipu bhai mcq 79]*  
   (a) Before main  
   (b) After main  
   (c) Anywhere, but starting on a new line  
   (d) None of the above

   answer: c — Anywhere, but starting on a new line  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Anywhere, but starting on a new line.** A symbolic constant made with `#define` is a preprocessor directive, and a directive may appear anywhere in the file as long as it starts on its own line.

   **Why it is right**

   The *preprocessor* reads the source file before the compiler. It looks for lines that begin with `#`. Such a line can be placed before `main`, after `main`, or even inside a function body. The only rule is that `#` must be the first non-blank character of the line. From that line onward, every use of the name is replaced by its value.

   ```c
   #include <stdio.h>
   int main(void) {
   #define MAX 10          /* legal: own line, inside main */
       printf("%d\n", MAX);
       return 0;
   }
   ```

   **Why the other options are wrong**

   - (a) Before `main` is the usual style, but it is not required.
   - (b) After `main` is also allowed, so it is not the only place either.
   - (d) (c) is correct, so "None" is wrong.

   **Remember for the exam**

   - A `#define` constant is valid only from the line where it is defined to the end of the file (or until `#undef`).
   - No semicolon and no `=` in `#define MAX 10`.
   - `const int MAX = 10;` is a real typed variable; `#define` is plain text replacement with no type.
   - A directive ends at the end of the line; use `\` at the end of a line to continue it.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 and 2.** Conditional compilation is done by the *preprocessor*, not by the compiler (so 1 is false), and it is about choosing which code to compile, not about setting compiler options (so 2 is false).

   **Why it is right**

   *Conditional compilation* means compiling some lines only when a condition is true. The directives are `#if`, `#ifdef`, `#ifndef`, `#elif`, `#else` and `#endif`. The preprocessor checks the condition and simply removes the lines that should not be compiled. The compiler never even sees them.

   ```c
   #define DEBUG 1
   #if DEBUG
       printf("x = %d\n", x);   /* kept only when DEBUG is non-zero */
   #endif
   ```

   Checking each statement:

   - Statement 1, "taken care of by the compiler": false. The preprocessor does it.
   - Statement 2, "setting the compiler option conditionally": false. It selects source code, not options.
   - Statement 3, "compiling a program based on a condition": true.
   - Statement 4, "taken care of by the preprocessor": true.

   So the false ones are 1 and 2.

   **Why the other options are wrong**

   - (a) 2 only misses statement 1, which is also false.
   - (b) 3 and 4 are the true statements.
   - (d) Not all are false; 3 and 4 are true.

   **Remember for the exam**

   - `#ifdef X` = "is X defined?"; `#ifndef X` = "is X not defined?".
   - Header guards use `#ifndef FILE_H` / `#define FILE_H` / `#endif` to stop double inclusion.
   - `#if` can only test constant integer expressions known to the preprocessor.
   - Every `#if...` must be closed with `#endif`.

   </blockquote>
   </details>

26. **A common property of logic programming languages and functional languages is** *[nipu bhai mcq 86]*  
   (a) Both are procedural language  
   (b) Both are based on $\lambda$-calculus  
   (c) Both are declarative  
   (d) All of the above

   answer: c — Both are declarative  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both are declarative.** Logic languages (like Prolog) and functional languages (like Haskell, Lisp) both describe *what* result is wanted, not the step-by-step *how*, so both are declarative.

   **Why it is right**

   There are two big families of programming style:

   - *Imperative (procedural)*: you give the computer a sequence of commands that change variables, like C or Pascal.
   - *Declarative*: you describe the problem or the result, and the language system works out how to get it.

   Functional languages build programs from mathematical functions and avoid changing state. Logic languages build programs from facts and rules, and the system finds answers by logical search. Neither tells the machine the exact order of steps, so both belong to the declarative family.

   **Why the other options are wrong**

   - (a) Procedural languages are the opposite of declarative ones.
   - (b) Only functional languages are based on lambda calculus. Logic languages are based on first-order predicate logic.
   - (d) Since (a) and (b) are false, "All of the above" is wrong.

   **Remember for the exam**

   | Paradigm | Based on | Examples |
   |---|---|---|
   | Procedural / imperative | commands, state change | C, Pascal, FORTRAN |
   | Object-oriented | objects and classes | C++, Java, Smalltalk |
   | Functional (declarative) | lambda calculus, functions | Lisp, Haskell, ML |
   | Logic (declarative) | predicate logic, facts + rules | Prolog |

   - SQL is also a declarative language.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Early, late, increase, decrease.** Static scope lets the compiler bind names early; dynamic scope needs late (run-time) binding. Early binding makes programs faster, late binding makes them slower.

   **Why it is right**

   *Binding* means linking a name to something, such as a variable name to its storage or a function call to its code.

   - *Static (lexical) scope*: which declaration a name refers to depends only on where it is written in the source text. The compiler can find it, so binding happens at compile time (early). Fill w1 = **early**.
   - *Dynamic scope*: which declaration a name refers to depends on the order of calls at run time. It can only be found while the program runs, so binding is late. Fill w2 = **late**.
   - Work done at compile time is not repeated at run time, so early binding **increases** execution efficiency (w3).
   - Late binding must search or look up at run time, so it **decreases** execution efficiency (w4). In return it gives more flexibility.

   **Why the other options are wrong**

   - (a) Gets the efficiency part backwards.
   - (b) and (c) Swap early and late: static scope does not need late binding.

   **Remember for the exam**

   | Early binding | Late binding |
   |---|---|
   | compile time | run time |
   | faster execution | slower execution |
   | less flexible | more flexible |
   | static scope, normal function calls | dynamic scope, virtual functions |

   - C, C++, Java, Pascal use static scope; old Lisp and some shell languages use dynamic scope.

   </blockquote>
   </details>

28. **What is meant by ‘a’ in the following C operation?** *[nipu bhai mcq 87]*  
   ```c
   fp = fopen("Random.txt", "a");
   ```

   (a) Attach  
   (b) Append  
   (c) Apprehend  
   (d) Add

   answer: b — Append  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Append.** The mode `"a"` in `fopen()` opens a file in *append* mode: whatever you write is added at the end of the file.

   **Why it is right**

   `fopen(name, mode)` opens a file and returns a `FILE *` pointer. The *mode* string tells C what you want to do with the file. In `"a"` mode:

   - if the file exists, its old content is kept and new data goes after it;
   - if the file does not exist, a new empty file is created;
   - you can only write, not read.

   So `fopen("Random.txt", "a")` lets you add new lines to `Random.txt` without erasing it.

   **Why the other options are wrong**

   - (a) "Attach", (c) "Apprehend" and (d) "Add" are not C file-mode names. The letter stands for append.

   **Remember for the exam**

   | Mode | Meaning | File missing? | Old content |
   |---|---|---|---|
   | `"r"` | read | returns NULL | kept |
   | `"w"` | write | created | erased |
   | `"a"` | append | created | kept, write at end |
   | `"r+"` | read + write | returns NULL | kept |
   | `"w+"` | read + write | created | erased |
   | `"a+"` | read + append | created | kept |

   - Add `b` for binary files: `"rb"`, `"wb"`, `"ab"`.
   - Always check `if (fp == NULL)` after `fopen()`, and close the file with `fclose(fp)`.

   </blockquote>
   </details>

29. **The (C) preprocessors are specified with _______ symbol.** *[nipu bhai mcq 87]*  
   (a) #  
   (b) $  
   (c) " "  
   (d) &

   answer: a — #  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) #.** Every C preprocessor directive starts with the `#` (hash) symbol, for example `#include` and `#define`.

   **Why it is right**

   The *preprocessor* is a program that runs before the compiler. It reads only lines that begin with `#` and acts on them: it pastes header files, replaces macros and removes code that should not be compiled. After that, the cleaned code goes to the compiler.

   **Why the other options are wrong**

   - (b) `$` has no special meaning in standard C.
   - (c) Double quotes mark string literals, or a local header in `#include "file.h"`.
   - (d) `&` is the address-of or bitwise AND operator.

   **Remember for the exam**

   | Directive | Job |
   |---|---|
   | `#include` | insert a header file |
   | `#define` / `#undef` | create / remove a macro |
   | `#if`, `#ifdef`, `#ifndef`, `#else`, `#elif`, `#endif` | conditional compilation |
   | `#pragma` | compiler-specific instruction |
   | `#error` | stop with an error message |
   | `#line` | change line number / file name |

   - Directives do not end with a semicolon.
   - `<stdio.h>` searches system folders; `"myfile.h"` searches the current folder first.

   </blockquote>
   </details>

30. **Which of the following is a correct comment in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) // comment  
   (b) # comment  
   (c) \<!-- comment -->  
   (d) \*\* comment \*\*

   answer: a — // comment  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) // comment.** In C, `//` starts a single-line comment: everything after it to the end of the line is ignored.

   **Why it is right**

   A *comment* is a note for humans that the compiler skips. C has two styles:

   ```c
   // single-line comment (C99 and later)
   /* multi-line
      comment (all C versions) */
   ```

   The `//` style came from C++ and was added to C in the C99 standard. All modern C compilers accept it.

   **Why the other options are wrong**

   - (b) `#` starts a preprocessor directive in C. It is a comment marker in Python and shell scripts, not in C.
   - (c) `<!-- ... -->` is an HTML/XML comment.
   - (d) `** ... **` means bold text in Markdown; it is not a comment in any C standard.

   **Remember for the exam**

   | Language | Single-line | Multi-line |
   |---|---|---|
   | C / C++ / Java | `//` | `/* ... */` |
   | Python | `#` | `''' ... '''` (string trick) |
   | HTML | none | `<!-- ... -->` |
   | SQL | `--` | `/* ... */` |

   - `/* */` comments cannot be nested in C.
   - Comments are removed before compilation, so they never slow a program down.

   </blockquote>
   </details>

31. **Which of the following is a high-level computer programming language?** *[nipu bhai mcq clouditorg exam]*  
   (a) Machine language  
   (b) Assembly language  
   (c) Japan language  
   (d) none of the above

   answer: d — none of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) none of the above.** Machine language and assembly language are low-level languages, and "Japan language" is not a programming language, so none of the options is a high-level language.

   **Why it is right**

   A *high-level language* uses English-like words and math symbols, and it hides hardware details such as registers and memory addresses. Examples are C, Java and Python. A *low-level language* is close to the hardware:

   - *Machine language* is pure binary (0s and 1s) that the CPU runs directly.
   - *Assembly language* uses short codes (mnemonics) like `MOV` and `ADD`, one per machine instruction.

   **Why the other options are wrong**

   - (a) Machine language is the lowest level of all (first generation).
   - (b) Assembly language is low-level (second generation).
   - (c) Japanese is a human language, not a computer language.

   **Remember for the exam**

   | Generation | Language | Translator |
   |---|---|---|
   | 1GL | machine language | none needed |
   | 2GL | assembly language | assembler |
   | 3GL | high-level (C, Java, FORTRAN) | compiler / interpreter |
   | 4GL | SQL, report generators | — |
   | 5GL | Prolog, AI languages | — |

   - C is often called a "middle-level" language because it is high-level but can also work with memory and bits directly.

   </blockquote>
   </details>

32. **The number of tokens in the following C statement** *[nipu bhai mcq 618], [nipu bhai mcq 619], [nipu bhai mcq 629], [nipu bhai mcq 630]*  
   printf("%d, &i = %x", i,&i);

   (a) 3  
   (b) 26  
   (c) 10  
   (d) 21

   answer: c — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 10.** The statement `printf("%d, &i = %x", i,&i);` breaks into 10 tokens. The whole string in double quotes counts as just one token.

   **Why it is right**

   A *token* is the smallest meaningful unit the compiler's lexical analyser (scanner) reads. Spaces are not tokens; they only separate tokens. Count them one by one:

   | # | Token | Kind |
   |---|---|---|
   | 1 | `printf` | identifier |
   | 2 | `(` | punctuator |
   | 3 | `"%d, &i = %x"` | string literal (one token) |
   | 4 | `,` | punctuator |
   | 5 | `i` | identifier |
   | 6 | `,` | punctuator |
   | 7 | `&` | operator |
   | 8 | `i` | identifier |
   | 9 | `)` | punctuator |
   | 10 | `;` | punctuator |

   Total = 10. This is the GATE 2000 (and ISRO 2015) question, and its official answer is 10.

   **Why the other options are wrong**

   - (a) 3 counts only big pieces and ignores punctuation.
   - (b) 26 and (d) 21 come from wrongly splitting the string literal into its characters.

   **Remember for the exam**

   - Anything inside `" "` is one token, however long.
   - `++`, `+=`, `->`, `==`, `<=` are each one token (the scanner takes the longest match).
   - Comments and whitespace are removed; they are not tokens.
   - `printf("i = %d, &i = %x", i, &i);` also has 10 tokens.

   </blockquote>
   </details>

33. **Which of the following operations can be performed on the file "NOTES.TXT" using the below code?** *[nipu bhai mcq 726]*  
   ```c
   FILE *fp;
   fp = fopen("NOTES.TXT", "r+");
   ```

   (a) Reading  
   (b) Writing  
   (c) Appending  
   (d) Read and Write

   answer: d — Read and Write  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Read and Write.** Mode `"r+"` opens an *existing* file for update, which means you can both read from it and write to it.

   **Why it is right**

   The `+` sign in a file mode always adds the "other" operation. `"r"` alone is read-only; `"r+"` keeps the read behaviour and adds writing:

   - the file must already exist, otherwise `fopen()` returns `NULL`;
   - the old content is not erased;
   - the file position starts at the beginning, so writing overwrites bytes from that point.

   So with `fp = fopen("NOTES.TXT", "r+");` the program can read and write `NOTES.TXT`.

   **Why the other options are wrong**

   - (a) Reading alone is mode `"r"`; `r+` allows more.
   - (b) Writing alone is mode `"w"`, which also erases the file.
   - (c) Appending (always writing at the end) is mode `"a"` or `"a+"`.

   **Remember for the exam**

   | Mode | Read | Write | File must exist? | Erases content? |
   |---|---|---|---|---|
   | `r+` | yes | yes | yes | no |
   | `w+` | yes | yes | no (creates) | yes |
   | `a+` | yes | only at end | no (creates) | no |

   - Between a read and a write on an update stream, call `fseek()`, `rewind()` or `fflush()`.
   - `"rb+"` / `"r+b"` is the same mode for binary files.

   </blockquote>
   </details>

34. **What is C Tokens?** *[nipu bhai mcq 721]*  
   (a) The smallest individual units of c program  
   (b) The basic element recognized by the compiler  
   (c) The largest individual units of program  
   (d) a & b Both

   answer: d — a & b Both  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) a & b Both.** C tokens are the smallest individual units of a C program, and they are also the basic elements the compiler recognises. Both statements describe the same idea.

   **Why it is right**

   Before compiling, the compiler's *lexical analyser* (scanner) reads the source code character by character and groups the characters into tokens. A token cannot be split further without losing its meaning. For example, `int x = 10;` has five tokens: `int`, `x`, `=`, `10`, `;`. Because tokens are both "the smallest units" and "what the compiler recognises", (a) and (b) are both true.

   ![Diagram showing the six types of tokens in C: keywords, identifiers, constants, strings, special symbols (punctuators) and operators](images/c-programming-tokens-types.webp)
   *Figure: Types of tokens in C. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) and (b) alone are each only half of the full answer.
   - (c) Tokens are the smallest units, not the largest.

   **Remember for the exam**

   | Token type | Examples |
   |---|---|
   | Keywords | `int`, `while`, `return` |
   | Identifiers | `sum`, `main`, `_count` |
   | Constants | `10`, `3.14`, `'A'` |
   | Strings | `"Hello"` |
   | Operators | `+`, `==`, `&&`, `->` |
   | Special symbols (punctuators) | `;`, `{ }`, `( )`, `[ ]`, `,` |

   - Whitespace and comments are not tokens.
   - ANSI C has 32 keywords.

   </blockquote>
   </details>

35. **Standard ANSI C recognizes ______ number of keywords?** *[nipu bhai mcq 720]*  
   (a) 30  
   (b) 32  
   (c) 24  
   (d) 36

   answer: b — 32  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 32.** Standard ANSI C (C89/C90) has exactly 32 keywords.

   **Why it is right**

   A *keyword* is a reserved word with a fixed meaning in C. You cannot use it as a variable or function name. ANSI C defines these 32:

   | Group | Keywords |
   |---|---|
   | Data types | `int`, `char`, `float`, `double`, `void`, `short`, `long`, `signed`, `unsigned` |
   | User types | `struct`, `union`, `enum`, `typedef` |
   | Storage classes | `auto`, `register`, `static`, `extern` |
   | Qualifiers | `const`, `volatile` |
   | Control flow | `if`, `else`, `switch`, `case`, `default`, `for`, `while`, `do`, `break`, `continue`, `goto`, `return` |
   | Operator | `sizeof` |

   That is 9 + 4 + 4 + 2 + 12 + 1 = 32.

   **Why the other options are wrong**

   - (a) 30, (c) 24 and (d) 36 do not match the ANSI list.

   **Remember for the exam**

   - C99 added 5 (`inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary`) → 37.
   - C11 added 7 more (`_Alignas`, `_Atomic`, `_Noreturn`, `_Static_assert`, `_Thread_local` ...) → 44.
   - All C keywords are lowercase; `printf`, `main` and `NULL` are not keywords.
   - `sizeof` is the only keyword that is also an operator.

   </blockquote>
   </details>

36. **C was primarily developed as** *[nipu bhai mcq 719]*  
   (a) System programming language  
   (b) General purpose language  
   (c) Data processing language  
   (d) None of the above.

   answer: a — System programming language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) System programming language.** Dennis Ritchie created C at Bell Labs (1972) to write the UNIX operating system, so it was first built as a system programming language.

   **Why it is right**

   *System programming* means writing software that runs or controls the computer itself, such as operating systems, compilers and device drivers. Such software needs speed and direct access to memory and hardware. C gives both: pointers, bitwise operators and very little run-time overhead. UNIX was rewritten in C in 1973, and that was C's original purpose. Today C is also used as a general-purpose language, but that came later.

   **Why the other options are wrong**

   - (b) General purpose use came later; it was not the main design goal.
   - (c) Data (business) processing was the aim of COBOL, not C.
   - (d) (a) is correct.

   **Remember for the exam**

   | Fact | Answer |
   |---|---|
   | Developer | Dennis Ritchie |
   | Place / year | AT&T Bell Labs, 1972 |
   | Predecessors | BCPL → B (Ken Thompson) → C |
   | First big use | UNIX operating system |
   | Standard | ANSI C 1989 (C89), ISO C90 |
   | Classic book | "The C Programming Language" by Kernighan and Ritchie (K&R) |

   - C is called a "middle-level" language and is the base of C++, Java and C#.

   </blockquote>
   </details>

## Pointers & Memory Allocation (33)

1. **Which of the following is false?** *[nipu bhai mcq 34]*  
   (a) Address is the numeric value associated with a memory location.  
   (b) Two variables can have the same address.  
   (c) Address is bound to a variable by the compiler.  
   (d) Value of a variable can be an address.

   answer: c — Address is bound to a variable by the compiler.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Address is bound to a variable by the compiler.** This is the false statement, because most variables get their real memory address only when the program is loaded or run, not at compile time.

   **Why it is right**

   *Binding* an address means fixing the exact memory location of a variable. The compiler only decides the *layout*, such as "x is 8 bytes from the start of the stack frame". The real address is fixed later:

   - local (automatic) variables get an address on the stack each time the function is called, so the address can change from call to call;
   - global and static variables get their address when the loader places the program in memory;
   - `malloc()` memory gets its address at run time.

   So the binding is done at load time or run time, not by the compiler.

   **Why the other options are wrong** (they are true statements)

   - (a) An address is just a number that identifies a memory location. True.
   - (b) Two variables can share an address, for example two members of a `union`, or locals of two different functions that reuse the same stack space. True.
   - (d) A pointer variable stores an address as its value. True.

   **Remember for the exam**

   | Binding time | Example |
   |---|---|
   | Compile time | absolute code (fixed addresses, old systems) |
   | Load time | static/global variables, relocatable code |
   | Run time | local variables on the stack, heap memory |

   - `&x` gives the address of `x`; `%p` prints it.

   </blockquote>
   </details>

2. **If p is pointer to an integer and t is a pointer to a character then size of (p) will be** *[nipu bhai mcq 58]*  
   (a) Same as that of sizeof (t)  
   (b) Greater than that of size of (t)  
   (c) Less than that of sizeof (t)  
   (d) None of the above.

   answer: a — Same as that of sizeof (t)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Same as that of sizeof (t).** A pointer stores only an address, and on one machine every data address has the same size, whatever type it points to.

   **Why it is right**

   `p` is an `int *` and `t` is a `char *`. The pointed-to types are different sizes (`int` is often 4 bytes, `char` is 1 byte), but the pointers themselves just hold a memory address. The size of an address depends on the machine, not on the data:

   ```c
   int  *p;
   char *t;
   printf("%zu %zu\n", sizeof(p), sizeof(t));  /* 8 8 on 64-bit, 4 4 on 32-bit */
   ```

   **Why the other options are wrong**

   - (b) and (c) A pointer is not bigger or smaller because its target type is bigger or smaller. The type only controls how many bytes `*p` reads and how far `p + 1` moves.
   - (d) (a) is correct.

   **Remember for the exam**

   | System | Pointer size |
   |---|---|
   | 16-bit (Turbo C, near pointer) | 2 bytes |
   | 32-bit | 4 bytes |
   | 64-bit | 8 bytes |

   - `sizeof(*p)` = size of `int`; `sizeof(p)` = size of the pointer.
   - `p + 1` moves by `sizeof(int)` bytes; `t + 1` moves by 1 byte.
   - Function pointers may differ in size from data pointers on unusual machines, but data pointers are the same size on normal systems.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2, 3 and 4.** Arrays and pointers are closely related but not exactly the same, so statement 1 is false. The other three describe how they are used in practice, and (c) is the only option without statement 1.

   **Why it is right**

   - Statement 1, "both are exactly the same": false. An array is a block of memory; a pointer is one variable that holds an address. `sizeof(arr)` gives the size of the whole array, but `sizeof(ptr)` gives only the pointer size. You can write `ptr = ptr + 1`, but `arr = arr + 1` is an error.
   - Statement 2, "array is a constant pointer": in an expression, the array name turns into the address of its first element, and you cannot change it. So it behaves like a constant pointer.
   - Statement 3, "pointer is a one-dimensional array": a pointer can be indexed like an array, because `p[i]` means `*(p + i)`.
   - Statement 4, "pointer is a dynamic array": with `malloc()`, a pointer can point to memory whose size is chosen at run time, so it works as a dynamic array.

   ```c
   int a[5];
   int *p = malloc(n * sizeof(int));  /* p used as an array of n ints */
   p[2] = 7;                          /* same as *(p + 2) = 7 */
   ```

   **Why the other options are wrong**

   - (a), (b) and (d) all include statement 1, which is false.

   **Remember for the exam**

   | Array | Pointer |
   |---|---|
   | fixed size at compile time | size can be chosen at run time (`malloc`) |
   | name cannot be reassigned | can be reassigned |
   | `sizeof` = whole array | `sizeof` = 4 or 8 bytes |
   | `&arr` = pointer to whole array | `&p` = pointer to pointer |

   - `a[i]`, `*(a + i)`, `*(i + a)` and `i[a]` are all the same.

   </blockquote>
   </details>

4. **While sorting a set of names, representing the names as an array of pointers is preferable to representing the name as a two dimensional. array of characters, because** *[nipu bhai mcq 58]*  
   (a) Storage needed will be proportional to the size of the data  
   (b) Execution will be faster  
   (c) Swapping process becomes easier and faster  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** An array of pointers saves memory, and sorting only swaps pointers instead of whole strings, so it is faster and easier.

   **Why it is right**

   Suppose we store names in two ways:

   ```c
   char names2d[5][20];   /* every row is 20 bytes, even for "Ali" */
   char *names[5];        /* each pointer points to a string of its own size */
   ```

   - **Storage**: in the 2-D array, every name takes the full row width, so short names waste space. With an array of pointers, each string uses only the bytes it needs (plus one pointer). So storage grows with the real size of the data (a).
   - **Swapping**: to swap two names in the 2-D array, you must copy every character with `strcpy()` through a temporary buffer. With pointers, you swap only two addresses (c).
   - **Speed**: swapping a pointer is a few bytes, while copying strings is many bytes, so sorting runs faster (b).

   ```c
   char *tmp = names[i];  names[i] = names[j];  names[j] = tmp;  /* pointer swap */
   ```

   **Why the other options are wrong**

   - (a), (b) and (c) are each true, so choosing only one of them is incomplete.

   **Remember for the exam**

   - `char *p[5]` = array of 5 pointers to char (a "ragged" array).
   - `char a[5][20]` = 5 rows × 20 characters = 100 bytes always.
   - The same "sort pointers, not records" idea is used for sorting large structures.
   - `argv` in `main(int argc, char *argv[])` is an array of pointers to strings.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) and (b).** In C, a `void *` can be assigned to any object pointer and any object pointer can be assigned to a `void *` without a cast. So `voidPtr = charPtr` and `charPtr = voidPtr` are both legal.

   **Why it is right**

   A *void pointer* (`void *`) is a generic pointer. It can hold the address of any data type. The C standard allows automatic conversion in both directions between `void *` and other object pointers:

   ```c
   void *voidPtr;
   char *charPtr;
   voidPtr = charPtr;   /* OK: any pointer -> void*            */
   charPtr = voidPtr;   /* OK in C: void* -> any pointer       */
   ```

   This is why `char *s = malloc(10);` works in C without a cast: `malloc()` returns `void *`.

   **Why the other options are wrong**

   - (c) `*voidPtr` is illegal. A `void *` cannot be dereferenced, because the compiler does not know how many bytes to read. You must cast first, e.g. `*(char *)voidPtr`.
   - (d) `*charPtr` is a `char`, and you cannot store a pointer value into a `char` without a cast; it is a type mismatch.

   **Remember for the exam**

   - `void *` cannot be dereferenced and cannot be used in pointer arithmetic (in standard C).
   - In C++, `charPtr = voidPtr` needs an explicit cast: `charPtr = (char *)voidPtr;`. Only (a) is valid in C++.
   - `malloc()`, `calloc()` and `realloc()` return `void *`.
   - A `NULL` pointer points nowhere; a `void *` points to an unknown type. They are different ideas.

   </blockquote>
   </details>

6. **The declaration int (\*p) [5]; means** *[nipu bhai mcq 59]*  
   (a) p is a one dimensional array of size 5, of pointers to integers  
   (b) p is a pointer to a 5 element integer array  
   (c) the same as int \*p[5]:  
   (d) None of the above

   answer: b — p is a pointer to a 5 element integer array  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) p is a pointer to a 5 element integer array.** The parentheses make `*p` bind first, so `p` is a pointer, and what it points to is an array of 5 ints.

   **Why it is right**

   Read a C declaration from the name outward, and give parentheses first priority. In `int (*p)[5];`:

   - Step 1: `(*p)` → p is a pointer.
   - Step 2: `[5]` → to an array of 5 elements.
   - Step 3: `int` → each element is an int.

   So `p` points to a whole array. When you do `p + 1`, it jumps over the whole array: 5 × 4 = 20 bytes (with 4-byte ints).

   ![Diagram of an int array of 5 elements; p (an int pointer) and ptr (a pointer to the whole array) both hold address 3000, the start of the array](images/c-programming-pointer-to-array-vs-pointer-to-element.png)
   *Figure: A pointer to the first element and a pointer to the whole array start at the same address, but `+1` moves them by different amounts. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) "An array of 5 pointers to integers" is `int *p[5];` — without parentheses, `[]` binds before `*`.
   - (c) For the same reason, `int (*p)[5]` is not the same as `int *p[5]`.
   - (d) (b) is correct.

   **Remember for the exam**

   | Declaration | Meaning |
   |---|---|
   | `int *p[5]` | array of 5 pointers to int |
   | `int (*p)[5]` | pointer to an array of 5 ints |
   | `int *f()` | function returning pointer to int |
   | `int (*f)()` | pointer to function returning int |
   | `int (*p[5])()` | array of 5 pointers to functions returning int |

   - Precedence: `()` and `[]` bind tighter than `*`.

   </blockquote>
   </details>

7. **The possible output of printf("%d %d", ptr, ptr + 1); is** *[nipu bhai mcq 59]*  
   (a) 262 262  
   (b) 262 266  
   (c) 262 263  
   (d) 262 265

   answer: b — 262 266  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 262 266.** Adding 1 to a pointer moves it forward by the size of the type it points to. With a 4-byte `int`, `ptr + 1` is 4 bytes after `ptr`, so 262 becomes 266.

   **Why it is right**

   This is called *pointer arithmetic* (or *scaling*). The compiler multiplies the number you add by the size of the pointed-to type:

   ```c
   int *ptr;           /* suppose ptr holds address 262 */
   ptr + 1;            /* 262 + 1 * sizeof(int) = 262 + 4 = 266 */
   ```

   So `printf("%d %d", ptr, ptr + 1);` can print `262 266`. (Printing addresses with `%d` is not strictly correct; `%p` is the right format, but exam books use `%d` to keep numbers simple.)

   **Why the other options are wrong**

   - (a) 262 262: `ptr + 1` is never equal to `ptr`.
   - (c) 262 263: a step of 1 byte happens only for a `char *`.
   - (d) 262 265: a 3-byte step matches no standard type.

   **Remember for the exam**

   | Pointer type | Step for `p + 1` (typical) |
   |---|---|
   | `char *` | 1 byte |
   | `short *` | 2 bytes |
   | `int *` | 4 bytes (2 on old 16-bit Turbo C) |
   | `float *` | 4 bytes |
   | `double *` | 8 bytes |
   | `int (*)[5]` | 20 bytes (whole array) |

   - `p2 - p1` gives the number of elements between them, not bytes.
   - You can add/subtract an integer to a pointer, and subtract two pointers, but you cannot add or multiply two pointers.

   </blockquote>
   </details>

8. **For the previous problem the function calls change (x); and change (ptr);** *[nipu bhai mcq 60]*  
   (a) Serves the same purpose  
   (b) The second call is illegal  
   (c) Both the calls are illegal  
   (d) None of the above

   answer: b — The second call is illegal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The second call is illegal.** In the book's earlier problem, `change()` is written to take a plain value like `x`, while `ptr` is a pointer. Passing a pointer where a non-pointer is expected is a type mismatch, so `change(ptr)` is the illegal call.

   **Why it is right**

   In C, every argument must match (or be convertible to) the type of the function's parameter. This is checked using the function's *prototype* (its declaration with parameter types).

   ```c
   void change(int n);   /* expects an int value */
   int x = 5, *ptr = &x;

   change(x);    /* OK: int passed to int        */
   change(ptr);  /* error: int * passed to int   */
   ```

   A pointer to `int` and an `int` are different types. Standard C does not convert a pointer to an integer automatically, so the compiler rejects (or at least strongly warns about) the second call. So the two calls do not serve the same purpose, and only the second one is illegal.

   **Why the other options are wrong**

   - (a) They cannot do the same job, because one passes a value and the other passes an address.
   - (c) The first call matches the parameter type, so it is legal.
   - (d) (b) is correct.

   **Remember for the exam**

   - If `change` were declared `void change(int *p)`, the situation would flip: `change(&x)` and `change(ptr)` would be legal and `change(x)` illegal.
   - If `x` were an array (`int x[5]`) and `ptr = x`, then `change(x)` and `change(ptr)` would pass the same address, because an array name passed to a function becomes a pointer to its first element.
   - C always uses *call by value*; passing a pointer is how C simulates *call by reference*.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) first(second);** `first` expects a pointer to a function that takes `(char, float)` and returns `int`. The name `second` alone is such a function, and a function name automatically turns into a pointer to that function.

   **Why it is right**

   `char first(int (*)(char, float));` means: `first` takes one argument, a *function pointer* (a variable holding the address of a function) to a function of type `int (char, float)`. The function `second` has exactly that type. In C, when you write a function's name without `()`, it decays to a pointer to the function, just as an array name decays to a pointer to its first element.

   ```c
   first(second);    /* name decays to &second            */
   first(&second);   /* explicit address: same pointer     */
   first(*second);   /* *second is again a function, which decays back */
   ```

   The clean, natural way is (c). Strictly by the C standard, (a) and (b) also compile and pass the same pointer, because `&second` gives the address directly and `*second` produces a function designator that decays again. Exam keys pick (c). Also, the options spell `First` with a capital F; C is case-sensitive, so read it as `first`.

   **Why the other options are wrong**

   - (a) and (b) are not wrong in standard C, but they are the unusual forms; the expected answer is the plain name.
   - (d) Valid calls exist, so "None of these" is wrong.

   **Remember for the exam**

   - `int (*fp)(char, float) = second;` declares and sets a function pointer.
   - `fp('a', 2.5f)` and `(*fp)('a', 2.5f)` both call the function.
   - Function pointers are used for callbacks, e.g. the comparator in `qsort()`.

   </blockquote>
   </details>

10. **A function q that accepts a pointer to a character as argument and returns a pointer to an array c integer can be declared as** *[nipu bhai mcq 61]*  
   (a) int(\*q(char\*))[ ]  
   (b) int \*q(char \*)[ ]  
   (c) int(\*q) (char \*)[ ]  
   (d) None of these

   answer: a — int(\*q(char\*))[ ]  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) `int (*q(char *))[]`.** Read it from `q` outward: `q(char *)` is a function taking `char *`, the `*` before it means it returns a pointer, and `[]` with `int` means that pointer points to an array of `int`.

   **Why it is right**

   Use the *right-left rule*: start at the name, go right while you can, then go left, and jump out of each pair of parentheses.

   - Step 1: `q(char *)` → q is a function taking a pointer to char.
   - Step 2: `*q(...)`, inside the parentheses → returning a pointer.
   - Step 3: `(...)[]` → to an array.
   - Step 4: `int` → of int.

   Result: "q is a function that takes `char *` and returns a pointer to an array of int". That is exactly what the question asks.

   **Why the other options are wrong**

   - (b) `int *q(char *)[]` reads as "function returning an array of `int *`". A C function cannot return an array, so this is illegal.
   - (c) `int (*q)(char *)[]` makes `q` a pointer to a function that returns an array — again illegal, and `q` would be a pointer, not a function.
   - (d) (a) is correct.

   **Remember for the exam**

   | Declaration | Meaning |
   |---|---|
   | `int *f(char *)` | function returning pointer to int |
   | `int (*f)(char *)` | pointer to function returning int |
   | `int (*f(char *))[]` | function returning pointer to array of int |
   | `int (*a[3])(void)` | array of 3 pointers to functions returning int |

   - Functions cannot return arrays or functions, only pointers to them.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) An error message.** Here `b` is meant to be a pointer (`int a = 5, *b = &a;`). `a*b` tries to multiply an `int` by a pointer, which C does not allow, so the compiler reports an error.

   **Why it is right**

   The `*` in `a*b` (with a space or not) is read as the binary *multiplication* operator, because there is an operand on its left. Multiplication needs two arithmetic operands (integers or floating-point numbers). `b` is an `int *`, an address. The C standard forbids multiplying or dividing pointers, so the code does not compile:

   ```c
   int a = 5, *b = &a;
   printf("%d", a*b);   /* error: invalid operands to binary * */
   ```

   **Why the other options are wrong**

   - (a) 25 would need `a * *b` (multiply by the value `b` points to), which is the next question.
   - (b) Nothing is printed at all, because the program does not compile, so no garbage.
   - (c) C never computes "5 × an address".

   **Remember for the exam**

   | Pointer operation | Allowed? |
   |---|---|
   | `p + n`, `p - n` | yes |
   | `p1 - p2` (same array) | yes, gives element count |
   | `p1 < p2`, `p1 == p2` | yes |
   | `p1 + p2` | no |
   | `p * n`, `p / n` | no |

   - The same symbol `*` means "pointer" in a declaration, "dereference" when used before one operand, and "multiply" between two operands.

   </blockquote>
   </details>

12. **In the previous question, printf("%d", a\*\*b); prints** *[nipu bhai mcq 61]*  
   (a) 25  
   (b) Garbage  
   (c) 0  
   (d) An error

   answer: a — 25  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 25.** `a**b` is read as `a * (*b)`. Since `b` points to `a`, `*b` is 5, so the result is 5 × 5 = 25.

   **Why it is right**

   With `int a = 5, *b = &a;`, the scanner reads `a**b` as tokens `a`, `*`, `*`, `b`. There is no `**` operator in C. So:

   - Step 1: the second `*` has only `b` after it and an operator before it, so it is the unary *dereference* operator: `*b`.
   - Step 2: `*b` means "the value stored at the address in `b`" = value of `a` = 5.
   - Step 3: the first `*` has operands on both sides, so it is multiplication: `a * 5`.
   - Step 4: `5 * 5 = 25`, and `printf("%d", ...)` prints `25`.

   Unary operators (like dereference) have higher precedence than binary `*`, so `*b` is done first.

   **Why the other options are wrong**

   - (b) The value is fully defined, so no garbage.
   - (c) Nothing makes the result 0.
   - (d) It compiles fine, because the second `*` is a dereference, not a second multiplication.

   **Remember for the exam**

   - C has no power operator; use `pow(x, y)` from `<math.h>`. `a**b` is never "a to the power b".
   - `*&a` is `a`; `&*b` is `b`.
   - `**pp` with a double pointer means "value at the address stored at the address in pp".

   </blockquote>
   </details>

13. **a -> b is syntactically correct if** *[nipu bhai mcq 64]*  
   (a) a and b are structures  
   (b) a is a structure and b is a pointer to a structure  
   (c) a is a pointer to a structure and b is a structure  
   (d) a is a pointer to a structure in which b is a field

   answer: d — a is a pointer to a structure in which b is a field  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) a is a pointer to a structure in which b is a field.** The arrow operator `->` needs a pointer to a structure (or union) on its left and the name of a member of that structure on its right.

   **Why it is right**

   There are two ways to reach a member of a structure:

   ```c
   struct point { int x, y; };
   struct point s = {1, 2};
   struct point *p = &s;

   s.x     /* dot: s is a structure variable          */
   p->x    /* arrow: p is a pointer to a structure    */
   (*p).x  /* same as p->x                             */
   ```

   So `a -> b` is valid only when `a` is a pointer to a structure and `b` is one of the fields (members) declared inside that structure. `b` is a member name, not a separate variable.

   **Why the other options are wrong**

   - (a) If `a` is a structure (not a pointer), you must use the dot: `a.b`.
   - (b) A structure on the left still needs `.`, not `->`.
   - (c) `b` on the right must be a member name, not any structure variable.

   **Remember for the exam**

   - `p->m` is shorthand for `(*p).m`. The brackets are needed because `.` has higher precedence than `*`; `*p.m` means `*(p.m)`.
   - `->` and `.` have the highest precedence group, along with `()` and `[]`, and are left-to-right.
   - In a linked list, `node->next->data` follows two pointers.
   - `->` also works with pointers to unions.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) An array, each element of which is a pointer to a structure of type node.** `struct node *s[10];` declares `s` as an array of 10 elements, and each element is a `struct node *`.

   **Why it is right**

   Read the declaration from the name: `s[10]` comes first, because `[]` binds more tightly than `*`. So `s` is an array of 10. Then `*` says each element is a pointer, and `struct node` says what they point to.

   ```c
   struct node { int i; float j; };
   struct node *s[10];          /* 10 pointers, no structures yet */

   s[0] = malloc(sizeof(struct node));
   s[0]->i = 5;                 /* use -> through the pointer */
   ```

   Only 10 pointers are created; the actual structures must be allocated or assigned later. The structure `node` itself has just 2 fields, `i` and `j`.

   **Why the other options are wrong**

   - (b) `s` is not a structure; `node` has two fields `int i` and `float j`, not pointers to arrays.
   - (c) The structure has 2 fields, not 3, and `s` is not part of it.
   - (d) An array of structures would be `struct node s[10];` without the `*`.

   **Remember for the exam**

   | Declaration | Meaning |
   |---|---|
   | `struct node s[10]` | array of 10 structures |
   | `struct node *s[10]` | array of 10 pointers to structures |
   | `struct node (*s)[10]` | one pointer to an array of 10 structures |

   - This is GATE CS 2000 style; the official answer is (a).

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) X - 3, Y - 1, Z - 2.** X loses the only pointer to allocated memory (lost memory / leak), Y uses a pointer after `free()` (dangling pointer), and Z writes through a pointer that was never given an address (uninitialized pointer).

   **Why it is right**

   - **X: `m = malloc(5); m = NULL;`** — `malloc()` gives 5 bytes and `m` holds their address. Setting `m = NULL` throws that address away before calling `free()`. The block can never be used or freed again. This is a *memory leak* (lost memory). → 3
   - **Y: `free(n); n->value = 5;`** — after `free(n)`, the memory belongs to the system again, but `n` still holds the old address. A pointer that points to freed memory is a *dangling pointer*. Writing through it is undefined behaviour. → 1
   - **Z: `char *p; *p = 'a';`** — `p` was never set, so it holds a garbage address. Writing `'a'` there uses an *uninitialized (wild) pointer*. → 2

   So the matching is X-3, Y-1, Z-2.

   **Why the other options are wrong**

   - (a) Calls X a dangling pointer, but in X nothing was freed; the memory is lost, not freed.
   - (b) Calls X an uninitialized pointer, but `m` was initialized by `malloc()`.
   - (c) Swaps Y and Z: using memory after `free()` is the dangling case, not the uninitialized one.

   **Remember for the exam**

   | Problem | Cause | Fix |
   |---|---|---|
   | Memory leak | address lost before `free()` | always `free()` before reassigning |
   | Dangling pointer | use after `free()` or after a local variable dies | set pointer to `NULL` after `free()` |
   | Wild pointer | pointer never initialized | initialize to `NULL` or a valid address |
   | NULL pointer | points to nothing | check `if (p != NULL)` before use |

   - This is GATE CS 2000 Q; the official answer is X-3, Y-1, Z-2.

   </blockquote>
   </details>

16. **Heap allocation is required for languages** *[nipu bhai mcq 69]*  
   (a) That support recursion  
   (b) That support dynamic data structures  
   (c) That use dynamic scope rules  
   (d) None of the above

   answer: b — That support dynamic data structures  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) That support dynamic data structures.** Structures such as linked lists and trees grow and shrink at any time and must outlive the function that created them, so their memory must come from a *heap*.

   **Why it is right**

   A program's run-time memory has three main parts:

   - *Static area*: global and static variables, fixed at compile/load time.
   - *Stack*: local variables and function call records (activation records). Memory is freed in last-in, first-out order, when a function returns.
   - *Heap*: memory requested and released at any moment, in any order (`malloc()`/`free()` in C, `new` in C++/Java).

   A dynamic data structure, like a linked list node created inside a function and still used after that function returns, cannot live on the stack. It needs memory whose lifetime is not tied to function calls. That is exactly what heap allocation gives.

   **Why the other options are wrong**

   - (a) Recursion needs a *stack* (a new activation record per call), not a heap.
   - (c) Dynamic scope can also be handled with the stack by searching the call chain.
   - (d) (b) is correct.

   **Remember for the exam**

   | Need | Storage |
   |---|---|
   | Recursion | stack |
   | Dynamic data structures (lists, trees) | heap |
   | Global / static variables | static area |
   | Local variables | stack |

   - FORTRAN 77 needed neither recursion nor heap: all storage was static.
   - Garbage collection (Java, Lisp) reclaims unreachable heap memory automatically.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) On execution, the value printed is 5 more than the integer value entered.** `pi` holds the address of `i`, so `scanf` stores the typed number straight into `i`.

   **Why it is right**

   `scanf` needs the *address* of the variable where it should store the input. That is why we normally write `scanf("%d", &i);`. Here `pi` is a pointer (a variable that holds an address) and it was set to `&i`. So passing `pi` is exactly the same as passing `&i`.

   Trace it:

   ```c
   int i;          /* i is created, value unknown        */
   int *pi = &i;   /* pi now holds the address of i       */
   scanf("%d", pi);/* user types 10 -> stored in i        */
   printf("%d\n", i + 5); /* prints 15                    */
   ```

   The program prints the entered number plus 5. This question is from GATE CS 2014 (Set 1).

   **Why the other options are wrong**

   - (a) The code is valid. Old-style `main( )` without `int` is accepted (implicit `int` in C89), and `pi` is the right type for `%d`.
   - (b) `pi` points to a real, valid variable, so there is no run-time error.
   - (c) `printf` prints `i + 5`, not `pi + 5`. The address is never printed.

   **Remember for the exam**

   | Expression | Meaning |
   |---|---|
   | `&i` | address of `i` |
   | `pi = &i` | pointer `pi` stores that address |
   | `*pi` | value stored in `i` (dereference) |
   | `scanf("%d", pi)` | same as `scanf("%d", &i)` |
   | `scanf("%d", i)` | wrong: passes a value, not an address (undefined behaviour) |

   - `scanf` arguments must be addresses; `printf` arguments are values.
   - For a string, `scanf("%s", str)` needs no `&`, because an array name already gives an address.

   </blockquote>
   </details>

18. **The statements** *[nipu bhai mcq 80]*  
   ```c
   int **a;
   ```

   (a) is illegal  
   (b) is legal but meaningless  
   (c) is syntactically and semantically correct  
   (d) None of the above

   answer: c — is syntactically and semantically correct  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) is syntactically and semantically correct.** `int **a;` declares `a` as a *pointer to a pointer to int*, also called a double pointer.

   **Why it is right**

   A pointer is a variable that stores a memory address. A normal pointer `int *p` stores the address of an `int`. A pointer is also a variable with its own address, so another pointer can store *that* address. Such a pointer is declared with two stars:

   ```c
   int  x  = 10;
   int *p  = &x;   /* p holds address of x  */
   int **a = &p;   /* a holds address of p  */
   printf("%d", **a);  /* 10 */
   ```

   Each `*` removes one level: `*a` gives `p`, and `**a` gives `x`. The syntax is valid (it compiles) and the meaning is clear and useful, so it is correct both *syntactically* (grammar) and *semantically* (meaning).

   ![Double pointer diagram: ptr2 stores the address of ptr1, ptr1 stores the address of var, and dereferencing twice reaches the value 10](images/c-programming-double-pointer.webp)
   *Figure: A double pointer reaches the value through two dereferences. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) It is not illegal; any C compiler accepts it.
   - (b) It is not meaningless; double pointers are used every day.
   - (d) Since (c) is true, "None of the above" is false.

   **Remember for the exam**

   - Common uses of `int **`: 2D dynamic arrays, changing a caller's pointer inside a function, and `char **argv` in `main`.
   - A double pointer has the same size as any other data pointer (4 bytes on 32-bit, 8 bytes on 64-bit).
   - `*a` = the pointer it points to; `**a` = the final value.
   - Triple pointers (`int ***`) and deeper levels are also legal.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Assigns 5 to a.** `c` points to `b`, and `b` points to `a`, so `**c` is just another name for `a`.

   **Why it is right**

   The declaration is a misprint of the classic form `int a, *b = &a, **c = &b;`. Read it that way:

   - `a` is an `int`.
   - `b` is a pointer to `int` and holds the address of `a`.
   - `c` is a pointer to a pointer and holds the address of `b`.

   Now trace the fragment:

   ```c
   a = 4;      /* a is 4                                   */
   **c = 5;    /* *c is b, and *b is a, so this means a = 5 */
   ```

   Step 1: `*c` follows `c` once and reaches `b`.

   Step 2: `**c` follows `b` once more and reaches `a`.

   Step 3: Writing 5 there changes `a` from 4 to 5.

   ![Double pointer diagram: a pointer-to-pointer stores the address of a pointer, which stores the address of the variable](images/c-programming-double-pointer.webp)
   *Figure: Two dereferences of a double pointer reach the original variable. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) The value of `a` does change, from 4 to 5.
   - (b) Nothing stores the address of `c` anywhere.
   - (c) `b` holds an address; the statement stores the constant 5, not `b`'s value.

   **Remember for the exam**

   | Expression | With `int a=4, *b=&a, **c=&b;` |
   |---|---|
   | `c` | address of `b` |
   | `*c` | value of `b` = address of `a` |
   | `**c` | value of `a` = 4 |
   | `*b` | value of `a` = 4 |

   - Writing through `*b` or `**c` changes the original variable `a`.
   - The number of `*` used when reading must match the levels of the pointer to reach the final value.

   </blockquote>
   </details>

20. **Pointers are of** *[nipu bhai mcq 80]*  
   (a) Integer data type  
   (b) Character data type  
   (c) Unsigned integer data type  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** A pointer is its own kind of type, a *derived* type that holds a memory address. It is not an integer, character or unsigned integer type.

   **Why it is right**

   In C, data types are grouped like this:

   - **Basic (primary) types:** `int`, `char`, `float`, `double`.
   - **Derived types:** built from other types — arrays, functions and **pointers**.
   - **User-defined types:** `struct`, `union`, `enum`, `typedef`.

   A pointer stores an address. Its type tells the compiler what kind of data lives at that address (`int *`, `char *`, ...), so that `*p` and `p + 1` work correctly. An address may look like a number when printed, but C does not treat a pointer as an integer. For example, you cannot multiply two pointers, and you print a pointer with `%p`, not `%d` or `%u`.

   **Why the other options are wrong**

   - (a) A pointer is not an `int`; on 64-bit systems a pointer is usually 8 bytes while `int` is 4 bytes.
   - (b) A pointer is not a `char`; `char *` points *to* characters but is itself a pointer.
   - (c) Many books say "an address is an unsigned number", but the C language still treats the pointer as a separate pointer type, not `unsigned int`.

   **Remember for the exam**

   - Pointer = derived data type; array and function are the other derived types.
   - Size of every data pointer is the same on one machine (4 bytes on 32-bit, 8 bytes on 64-bit), whatever it points to.
   - Format specifier for a pointer: `%p`.
   - Allowed pointer arithmetic: pointer + int, pointer − int, pointer − pointer (same array), and comparison. Not allowed: pointer + pointer, pointer × anything.
   - To store an address in an integer type, C provides `intptr_t` / `uintptr_t` in `<stdint.h>`.

   </blockquote>
   </details>

21. **A pointer variable cannot be** *[nipu bhai mcq 80]*  
   (a) Passed to a function as argument  
   (b) Changed within a function  
   (c) Returned by a function  
   (d) Assigned an integer value

   answer: d — Assigned an integer value  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Assigned an integer value.** A pointer must hold an address, so C does not let you assign an ordinary integer (like `p = 100;`) to it. The only integer allowed directly is the constant `0`, which means the null pointer.

   **Why it is right**

   A pointer variable is a variable whose value is a memory address. The compiler checks that what you store in it is also an address of the right type:

   ```c
   int x = 5;
   int *p;
   p = &x;      /* OK: an address              */
   p = 0;       /* OK: null pointer constant   */
   p = NULL;    /* OK: same as above           */
   p = 100;     /* error/warning: int to pointer without a cast */
   ```

   `p = 100;` breaks C's type rules. A compiler reports it (GCC: "assignment makes pointer from integer without a cast"). You can force it with a cast, `p = (int *)100;`, but that is not portable and is used only in special low-level code. So the expected exam answer is (d).

   **Why the other options are wrong**

   - (a) Pointers are passed to functions all the time — this is how *call by reference* works, e.g. `swap(&a, &b)`.
   - (b) A pointer parameter can be changed inside the function (it is a local copy), e.g. `p++`.
   - (c) A function can return a pointer, e.g. `malloc()` returns `void *`.

   **Remember for the exam**

   | Can a pointer be... | Answer |
   |---|---|
   | passed to a function | Yes |
   | changed inside a function | Yes |
   | returned from a function | Yes (but never return the address of a local variable) |
   | assigned `0` / `NULL` | Yes |
   | assigned another integer | No (only with an explicit cast) |

   - Returning the address of a local variable gives a *dangling pointer*, because the local dies when the function ends.

   </blockquote>
   </details>

22. **What does the following C-statement declare?** *[nipu bhai mcq 86]*  
   ```c
   int (*f) (int *);
   ```

   (a) A function that takes an integer pointer as argument and returns an integer  
   (b) A function that takes an integer pointer as argument and returns an integer pointer  
   (c) A pointer to a function that takes an integer pointer as argument and returns an integer  
   (d) A function that takes an integer pointer as argument returns a function pointer

   answer: c — A pointer to a function that takes an integer pointer as argument and returns an integer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A pointer to a function that takes an integer pointer as argument and returns an integer.** The brackets around `*f` make `f` a pointer first; the rest describes the function it points to.

   **Why it is right**

   A *function pointer* is a pointer that stores the address of a function, so the function can be called through it. Read the declaration from the name outward:

   - `(*f)` — `f` is a pointer...
   - `(int *)` — ...to a function that takes one `int *` argument...
   - `int` at the front — ...and returns an `int`.

   Example:

   ```c
   int square(int *p) { return (*p) * (*p); }

   int (*f)(int *) = square;   /* f points to square */
   int n = 4;
   printf("%d", f(&n));        /* 16 */
   ```

   The brackets are essential. Without them, `int *f(int *);` means something different: a *function* named `f` that returns `int *`.

   **Why the other options are wrong**

   - (a) That would be written `int f(int *);` — a function, not a pointer.
   - (b) That would be `int *f(int *);` — a function returning `int *`.
   - (d) A function returning a function pointer needs a longer form such as `int (*f(int *))(int);`.

   **Remember for the exam**

   | Declaration | Meaning |
   |---|---|
   | `int *f(int);` | function returning pointer to int |
   | `int (*f)(int);` | pointer to function returning int |
   | `int (*a)[10];` | pointer to an array of 10 ints |
   | `int *a[10];` | array of 10 pointers to int |
   | `int (*f[5])(int);` | array of 5 function pointers |

   - Function pointers are used for callbacks, e.g. the comparator passed to `qsort()`.
   - A function name alone (without `()`) gives its address, so `f = square;` and `f = &square;` both work.

   </blockquote>
   </details>

23. **How many number of pointer (\*) does C have against a pointer variable declaration?** *[nipu bhai mcq 87]*  
   (a) 7  
   (b) 127  
   (c) 255  
   (d) No limits

   answer: d — No limits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) No limits.** The C language sets no fixed maximum on how many `*` (levels of indirection) a pointer declaration can have; the practical limit is set by the compiler and memory.

   **Why it is right**

   Each `*` in a declaration adds one *level of indirection*, meaning one more "pointer to" step:

   ```c
   int x = 7;
   int *p1 = &x;       /* 1 level  */
   int **p2 = &p1;     /* 2 levels */
   int ***p3 = &p2;    /* 3 levels */
   printf("%d", ***p3);   /* 7 */
   ```

   The C standard does not give an upper limit. It only gives a *minimum* that every compiler must support: at least 12 pointer, array and function declarators on one declaration. Real compilers usually allow many more (Microsoft's documentation says the number is limited only by memory). So among the printed options, "No limits" is the answer.

   **Why the other options are wrong**

   - (a) 7, (b) 127 and (c) 255 are not limits stated anywhere in the C standard. They look like typical "maximum" numbers but are made up for the options.

   **Remember for the exam**

   - Pointer levels: theoretically unlimited; standard guarantees at least **12**.
   - Each extra `*` at the use site removes one level: `p3` → `*p3` (= p2) → `**p3` (= p1) → `***p3` (= x).
   - All levels of data pointers have the same size on one machine.
   - In practice code rarely goes beyond 2 levels (`int **`), e.g. `char **argv`.

   </blockquote>
   </details>

24. **A pointer variable stores** *[nipu bhai mcq clouditorg exam]*  
   (a) a constant only  
   (b) the size of memory  
   (c) the file name  
   (d) the address of another variable

   answer: d — the address of another variable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) the address of another variable.** A pointer is a variable whose value is a memory address.

   **Why it is right**

   Every variable lives somewhere in memory, and that place has an address. The `&` operator gives that address, and a pointer can store it:

   ```c
   int age = 20;
   int *p = &age;     /* p stores the address of age */
   printf("%d", *p);  /* 20 — read age through p     */
   ```

   The `*` operator (dereference) follows the stored address and gives the value there.

   **Why the other options are wrong**

   - (a) A pointer's value can change (`p = &other;`), so it is not "a constant only".
   - (b) The size of memory comes from `sizeof`, not from a pointer.
   - (c) A file is handled through a `FILE *` pointer, but a pointer does not store a file name.

   **Remember for the exam**

   - `&` = address-of operator; `*` = dereference (value-at) operator.
   - Null pointer: holds no valid address (`NULL`).
   - Void pointer (`void *`): can hold the address of any type, but must be cast before dereferencing.
   - Wild pointer: declared but never initialised.
   - Dangling pointer: points to memory that was freed or went out of scope.

   </blockquote>
   </details>

25. **What is the output of the following C code?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   int arr[5] = {5, 10, 15, 20, 25}; int *p = (arr + 3); printf("%d", p[-1]);
   ```
   (a) 15  
   (b) 10  
   (c) Undefined behaviour  
   (d) 20

   answer: a — 15  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 15.** `p` points to `arr[3]`, so `p[-1]` means one element before it, which is `arr[2]` = 15.

   **Why it is right**

   In C, `p[k]` is defined as `*(p + k)`. The index can be negative, as long as the result still lies inside the same array. Moving a pointer by 1 moves it by one *element*, not one byte.

   Trace:

   ```c
   int arr[5] = {5, 10, 15, 20, 25};
   int *p = (arr + 3);    /* p -> arr[3] = 20      */
   printf("%d", p[-1]);   /* *(p - 1) -> arr[2]    */
   ```

   | Index | 0 | 1 | 2 | 3 | 4 |
   |---|---|---|---|---|---|
   | Value | 5 | 10 | **15** | 20 | 25 |
   | Via p | p[-3] | p[-2] | **p[-1]** | p[0] | p[1] |

   So the output is 15.

   **Why the other options are wrong**

   - (b) 10 is `p[-2]`, i.e. `arr[1]`.
   - (c) There is no undefined behaviour, because `p - 1` still points inside `arr`. It would be undefined only if it went before `arr[0]`.
   - (d) 20 is `p[0]`, the element `p` itself points to.

   **Remember for the exam**

   - `a[i]` ≡ `*(a + i)` ≡ `*(i + a)` ≡ `i[a]` — all the same.
   - `p + n` moves by `n * sizeof(element)` bytes.
   - Pointer − pointer (same array) gives the number of elements between them, e.g. `(arr + 3) - arr` = 3.
   - Going outside the array (before index 0 or after the last element + 1) is undefined behaviour.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Compiler error.** `p` is a pointer to a `const int`, so `++(*p)` tries to change a read-only value, and the compiler rejects it.

   **Why it is right**

   The `const` keyword makes something read-only. In `const int *p`, the `const` sits on the `int`, which means "the value that `p` points to must not be changed through `p`".

   `++(*p)` means "increase the value at `p` by 1 and give the new value". That is a write. Since the target is `const`, the compiler stops with an error such as:

   ```text
   error: increment of read-only location '*p'
   ```

   The program never runs, so nothing is printed. Note that `x` itself is also `const`, so it could not be changed directly either.

   **Why the other options are wrong**

   - (a) 5 would print only for `printf("%d", *p);` (a read, no change).
   - (b) 6 would need the increment to be allowed, which `const` forbids.
   - (d) The error is caught at compile time, so there is no "unexpected result" at run time.

   **Remember for the exam**

   | Declaration | Change value `*p`? | Change pointer `p`? |
   |---|---|---|
   | `const int *p` (= `int const *p`) | No | Yes |
   | `int *const p` | Yes | No |
   | `const int *const p` | No | No |

   - Trick: read right to left — `int *const p` is "p is a const pointer to int".
   - `++*p` and `++(*p)` both increment the pointed value; `*p++` increments the pointer.

   </blockquote>
   </details>

27. **What is true after free(P) is called?** *[nipu bhai mcq clouditorg exam]*  
   (a) The pointer variable P is deleted and can no longer be used  
   (b) The address P holds is unchanged, but the data at that address is now undefined  
   (c) P is automatically set to NULL  
   (d) None of the above

   answer: b — The address P holds is unchanged, but the data at that address is now undefined  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The address P holds is unchanged, but the data at that address is now undefined.** `free(P)` gives the memory back but does not touch the variable `P`.

   **Why it is right**

   `free()` returns a block of heap memory (memory taken with `malloc`, `calloc` or `realloc`) to the system so it can be reused. It receives only a copy of the address, so it cannot change `P` itself. After the call:

   - `P` still holds the same old address.
   - That memory no longer belongs to you. Its content may be changed or reused at any time.
   - Reading or writing through `P` now is *undefined behaviour*. Such a pointer is called a **dangling pointer**.

   The safe habit is to set it to NULL yourself:

   ```c
   int *P = malloc(5 * sizeof(int));
   free(P);     /* memory released, P still has the old address */
   P = NULL;    /* now P is safe                                 */
   ```

   ![Diagram of calloc allocating five 4-byte blocks to ptr, then free(ptr) releasing that memory](images/c-programming-free-function.webp)
   *Figure: free() releases a dynamically allocated block. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) The variable `P` is not deleted; it still exists and can be assigned a new address.
   - (c) C never sets `P` to NULL automatically; the programmer must do it.
   - (d) Since (b) is true, "None of the above" is false.

   **Remember for the exam**

   - `free(NULL)` is safe and does nothing.
   - Calling `free` twice on the same address (double free) is undefined behaviour.
   - Forgetting to `free` causes a **memory leak**.
   - Only free memory that came from `malloc`/`calloc`/`realloc` — never a normal local variable.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1, 2 and 4.** `A[2]`, `A[2][3]` and `B[2][3]` are modifiable lvalues; `B[1]` is a whole array, and an array cannot be assigned to.

   **Why it is right**

   An expression can be on the left side of `=` only if it is a *modifiable lvalue* — a named storage place that may be changed. An array name (or a row of a 2D array) is not modifiable.

   - `int *A[10]` is an array of 10 pointers to `int`.
   - `int B[10][10]` is a 2D array: 10 rows, each row an array of 10 `int`.

   Check each item:

   | Item | Type | Assignable? |
   |---|---|---|
   | `A[2]` | `int *` (one pointer) | Yes — e.g. `A[2] = &x;` |
   | `A[2][3]` | `int` reached through pointer `A[2]` | Yes — `*(A[2] + 3) = 5;` |
   | `B[1]` | `int[10]` (a full row) | **No** — arrays can't be assigned |
   | `B[2][3]` | `int` | Yes |

   This is GATE CS 2003. Note that `A[2][3]` compiles fine; it only needs `A[2]` to point to valid memory at run time.

   **Why the other options are wrong**

   - (b) and (c) include item 3 or leave out item 1; `B[1]` is not assignable while `A[2]` is.
   - (c) also misses `A[2]`, which is a normal pointer variable.
   - (d) "Only 4" ignores that `A[2]` and `A[2][3]` are also valid.

   **Remember for the exam**

   - `int *A[10]` → array of 10 pointers; `int (*A)[10]` → one pointer to an array of 10 ints.
   - `B[1]` decays to `&B[1][0]` (type `int *`) in expressions, but is still not assignable.
   - To copy arrays use a loop or `memcpy`, not `=`. Structs, however, can be assigned with `=`.

   </blockquote>
   </details>

29. **Which operator is used for member selection via pointer?** *[nipu bhai mcq clouditorg exam]*  
   (a) .  
   (b) &  
   (c) \*  
   (d) ->

   answer: d — ->  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ->.** The arrow operator `->` reaches a structure (or union) member through a pointer to that structure.

   **Why it is right**

   There are two member-access operators:

   - `.` (dot) — used with a structure *variable*.
   - `->` (arrow) — used with a *pointer* to a structure.

   `p->member` is a short form of `(*p).member`: it first follows the pointer, then picks the member.

   ```c
   struct Student { int roll; };
   struct Student s = {7};
   struct Student *p = &s;

   printf("%d", s.roll);     /* 7 — dot with variable   */
   printf("%d", p->roll);    /* 7 — arrow with pointer  */
   printf("%d", (*p).roll);  /* 7 — same as p->roll     */
   ```

   The brackets in `(*p).roll` are needed because `.` has higher precedence than `*`; `*p.roll` would be wrong.

   **Why the other options are wrong**

   - (a) `.` selects a member from a structure variable, not through a pointer.
   - (b) `&` gives the address of something.
   - (c) `*` dereferences a pointer, but alone it does not select a member.

   **Remember for the exam**

   - `->`, `.`, `[]` and `()` are in the highest precedence group, associativity left to right.
   - `p->x` ≡ `(*p).x`.
   - `->` is mostly used with dynamic structures such as linked lists: `node->next`.
   - Both operators also work for `union`.

   </blockquote>
   </details>

30. **int a[] = {3, 6, 9, 12, 15}; int \*p = a + 1; printf("%d", \*(p+2) - p[-1]); prints** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 3  
   (b) 6  
   (c) 9  
   (d) 12

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 9.** `p` points to `a[1]`; `*(p+2)` is `a[3]` = 12 and `p[-1]` is `a[0]` = 3, so the result is 12 − 3 = 9.

   **Why it is right**

   Adding an integer to a pointer moves it by that many *elements*. `p[k]` means `*(p + k)`, and `k` may be negative if the result stays inside the array.

   Step 1: `int *p = a + 1;` → `p` points to `a[1]` (value 6).

   Step 2: `*(p+2)` → two elements ahead of `a[1]` → `a[3]` = 12.

   Step 3: `p[-1]` → `*(p - 1)` → one element back → `a[0]` = 3.

   Step 4: `12 - 3` = **9**.

   | Index | 0 | 1 | 2 | 3 | 4 |
   |---|---|---|---|---|---|
   | `a[i]` | **3** | 6 | 9 | **12** | 15 |
   | via p | p[-1] | p[0] | p[1] | p[2] | p[3] |

   **Why the other options are wrong**

   - (a) 3 is just `p[-1]`, not the difference.
   - (b) 6 is `*p` (the value at `a[1]`), or `*(p+1) - p[-1]` = 9 − 3 — a different offset.
   - (d) 12 is only `*(p+2)` without subtracting.

   **Remember for the exam**

   - `*(p + k)` ≡ `p[k]`; negative `k` is fine inside the array.
   - `*p + 2` ≠ `*(p + 2)`: the first adds 2 to the *value*, the second moves the *pointer*.
   - `*p++` reads the current element then moves `p`; `(*p)++` increments the value.

   </blockquote>
   </details>

31. **The ________ memory allocation function modifies the previous allocated space.** *[nipu bhai mcq 721]*  
   (a) calloc  
   (b) free  
   (c) malloc  
   (d) realloc

   answer: d — realloc  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) realloc.** `realloc()` changes the size of a memory block that was already allocated, keeping the old data.

   **Why it is right**

   C has four functions for *dynamic memory* (memory taken from the heap while the program runs), all declared in `<stdlib.h>`. Only `realloc()` works on space that was allocated *before*. It can grow or shrink the block:

   ```c
   int *ptr = malloc(5 * sizeof(int));   /* 20 bytes */
   ptr = realloc(ptr, 10 * sizeof(int)); /* now 40 bytes, first 5 values kept */
   ```

   If there is no room to grow in place, `realloc` finds a new block, copies the old contents into it, frees the old one and returns the new address. If it fails, it returns NULL and the old block is left untouched — so it is safer to store the result in a temporary pointer first.

   ![Diagram showing malloc giving ptr a 20-byte block, then realloc resizing it to 40 bytes](images/c-programming-realloc-function.webp)
   *Figure: realloc() resizes a block allocated earlier by malloc(). Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) `calloc` allocates a *new* zero-filled block.
   - (b) `free` releases a block; it does not modify its size.
   - (c) `malloc` allocates a *new* uninitialised block.

   **Remember for the exam**

   | Function | Arguments | Initialises? | Job |
   |---|---|---|---|
   | `malloc(size)` | 1 | No (garbage) | new block |
   | `calloc(n, size)` | 2 | Yes (all zero) | new block for n items |
   | `realloc(ptr, size)` | 2 | Old data kept; new part not initialised | resize old block |
   | `free(ptr)` | 1 | — | release block |

   - `realloc(NULL, size)` acts like `malloc(size)`.

   </blockquote>
   </details>

32. **A pointer is** *[nipu bhai mcq 725]*  
   (a) A keyword used to create variables  
   (b) A variable that stores address of an instruction  
   (c) A variable that stores address of other variable  
   (d) All of the above

   answer: c — A variable that stores address of other variable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A variable that stores address of other variable.** That is the standard definition of a pointer in C.

   **Why it is right**

   Every variable is stored at some address in memory. A pointer is a special variable that keeps such an address. Through that address the program can read or change the original variable without using its name:

   ```c
   int n = 10;
   int *p = &n;   /* p stores the address of n */
   *p = 25;       /* n is now 25               */
   ```

   Pointers are how C handles arrays, strings, dynamic memory (`malloc`) and call by reference.

   **Why the other options are wrong**

   - (a) A pointer is not a keyword. C has no `pointer` keyword; you declare one with `*`.
   - (b) A *function pointer* does hold the address of code, but the general definition is the address of a variable (data). "Address of an instruction" describes the program counter, not a pointer.
   - (d) Since (a) and (b) are wrong, "All of the above" is wrong.

   **Remember for the exam**

   - Declaration: `type *name;` e.g. `int *p;`, `char *s;`.
   - `&` gives an address; `*` gives the value at an address.
   - Uninitialised pointer = *wild* pointer; pointer to freed memory = *dangling* pointer; pointer with value `NULL` = *null* pointer.
   - `void *` = generic pointer; it must be cast before dereferencing.

   </blockquote>
   </details>

33. **Specify the 2 library functions to dynamically allocate memory?** *[nipu bhai mcq 726]*  
   (a) malloc() and memalloc()  
   (b) malloc() and memalloc()  
   (c) malloc() and calloc()  
   (d) memalloc() and faralloc()

   answer: c — malloc() and calloc()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) malloc() and calloc().** These are the two standard C library functions that allocate memory at run time.

   **Why it is right**

   *Dynamic memory allocation* means asking for memory while the program runs, from an area called the **heap**. The standard library (`<stdlib.h>`) gives:

   - `malloc(size)` — allocates one block of `size` bytes. The contents are garbage (not initialised).
   - `calloc(n, size)` — allocates space for `n` items of `size` bytes each and fills every byte with zero.

   ```c
   int *a = (int *) malloc(5 * sizeof(int));  /* 5 ints, garbage values */
   int *b = (int *) calloc(5, sizeof(int));   /* 5 ints, all 0          */
   ```

   Both return a `void *` to the block, or NULL if there is not enough memory.

   **Why the other options are wrong**

   - (a) and (b) `memalloc()` is not a standard C function.
   - (d) Neither `memalloc()` nor `faralloc()` is standard C. (`farmalloc()` existed only in old Turbo C for DOS.)

   **Remember for the exam**

   | | `malloc` | `calloc` |
   |---|---|---|
   | Full form | memory allocation | contiguous (cleared) allocation |
   | Arguments | 1 (total bytes) | 2 (count, size of each) |
   | Initial value | garbage | zero |
   | Speed | slightly faster | slightly slower (zero-fills) |

   - `realloc()` resizes, `free()` releases.
   - Memory from these functions stays until `free()` is called; forgetting it causes a memory leak.

   </blockquote>
   </details>

## Control Statements & Loops (22)

1. **Unrestricted use of goto is harmful, because it** *[nipu bhai mcq 173]*  
   (a) Makes debugging difficult  
   (b) Increases the running time of programs  
   (c) Increases memory requirement of programs  
   (d) Results in the compiler generating longer machine code

   answer: a — Makes debugging difficult  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Makes debugging difficult.** Free jumps with `goto` make the flow of control hard to follow, so finding and fixing bugs becomes hard.

   **Why it is right**

   `goto label;` jumps straight to a labelled statement anywhere in the same function. When a program uses many such jumps, control moves back and forth with no clear structure. This tangled code is nicknamed **spaghetti code**. To debug it, you must trace every possible path by hand, which is slow and error-prone. Edsger Dijkstra's famous 1968 letter *"Go To Statement Considered Harmful"* made this point and led to **structured programming**, which uses only sequence, selection (`if`, `switch`) and loops (`for`, `while`).

   **Why the other options are wrong**

   - (b) A `goto` compiles to a single jump instruction, which is very fast. It does not slow the program.
   - (c) It needs no extra memory.
   - (d) It does not make the compiler produce longer machine code; a loop also becomes jumps at machine level.

   **Remember for the exam**

   | Statement | What it does |
   |---|---|
   | `break` | leaves the nearest loop or `switch` |
   | `continue` | skips the rest of this pass, goes to the next pass |
   | `goto label;` | jumps to any label in the same function |
   | `return` | leaves the whole function |

   - The problem with `goto` is **readability, debugging and verification**, not speed or memory.
   - An accepted use of `goto`: leaving several nested loops at once, or jumping to one clean-up/error block.
   - `goto` cannot jump into another function.

   </blockquote>
   </details>

2. **An unrestricted use of the "goto" statement is harmful because** *[nipu bhai mcq 45]*  
   (a) It makes it more difficult to verify programs  
   (b) It increases the running time of the programs  
   (c) It increases the memory required for the programs  
   (d) It results in the compiler generating longer machine code

   answer: a — It makes it more difficult to verify programs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) It makes it more difficult to verify programs.** Unrestricted jumps destroy the clear structure of the program, so proving that it is correct becomes very hard. (GATE CS 1994.)

   **Why it is right**

   To *verify* a program means to show that it always gives the right result. In a structured program each block has one entry and one exit, so you can reason about it piece by piece. A `goto` can enter or leave a block from anywhere, so you must consider many more paths. Dijkstra's argument against `goto` was exactly this: it makes programs hard to analyse and verify. The same reason also makes them hard to read and debug.

   **Why the other options are wrong**

   - (b) A `goto` is one jump instruction; it does not increase running time.
   - (c) It uses no extra memory.
   - (d) The machine code is not longer; loops and `if` statements are also turned into jumps by the compiler.

   **Remember for the exam**

   - Structured programming needs only three control structures: **sequence, selection, iteration** (Böhm–Jacopini theorem).
   - "Go To Statement Considered Harmful" — Edsger W. Dijkstra, 1968.
   - Harm of `goto` = poor readability, hard debugging, hard verification ("spaghetti code").
   - `goto` is still accepted for jumping out of deeply nested loops or to a common error-handling label.

   </blockquote>
   </details>

3. **Which of the following is/are syntactically correct?** *[nipu bhai mcq 45]*  
   (a) for ();  
   (b) for (;);  
   (c) for (,);  
   (d) for (;;);

   answer: d — for (;;);  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) `for (;;);`** A `for` header must always contain exactly two semicolons; every part between them is optional.

   **Why it is right**

   The general form is:

   ```c
   for (initialisation; condition; update)
       statement;
   ```

   All three parts can be left empty, but the two semicolons that separate them must stay. In `for (;;);`:

   - the empty condition is taken as *true*, so the loop never stops (an **infinite loop**);
   - the last `;` is an empty statement used as the loop body.

   So it compiles, and it runs forever.

   **Why the other options are wrong**

   - (a) `for ();` — no semicolons inside the brackets; syntax error.
   - (b) `for (;);` — only one semicolon; the header needs two.
   - (c) `for (,);` — a comma cannot replace the semicolons.

   **Remember for the exam**

   | Header | Valid? | Meaning |
   |---|---|---|
   | `for (;;)` | Yes | infinite loop |
   | `for (i = 0; ; i++)` | Yes | infinite unless `break` |
   | `for (i = 0, j = 10; i < j; i++, j--)` | Yes | comma operator inside a part |
   | `for (;)` | No | needs two `;` |

   - Other infinite loops: `while (1)` and `do { } while (1);`.
   - A stray `;` after the header, `for (i = 0; i < 5; i++);`, makes the body empty — a common trap.

   </blockquote>
   </details>

4. **In a for loop, if the condition is missing, then, which of the following is true** *[nipu bhai mcq 45]*  
   (a) It is assumed to be present and taken to be false by a goto state.  
   (b) It is assumed to be present and taken to be true and infinite loop can not be avoided by a continue statement.  
   (c) It results in a syntax error, infinite loop cannot be avoided by a return statement.  
   (d) Execution will be terminated abruptly; an infinite loop cannot be avoided by a break statement.

   answer: b — It is assumed to be present and taken to be true and infinite loop can not be avoided by a continue statement.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It is assumed to be present and taken to be true and infinite loop can not be avoided by a continue statement.** A missing condition counts as always true, and `continue` only starts the next pass, so it can never end the loop.

   **Why it is right**

   In a `for` loop, the condition is checked before every pass. If you leave it empty, the C standard treats it as a non-zero (true) constant. So `for (i = 0; ; i++)` keeps running forever unless something inside makes it stop.

   What can stop it?

   - `break` — leaves the loop.
   - `return` — leaves the whole function.
   - `goto` — jumps to a label outside the loop.
   - `exit()` — ends the program.

   `continue` does **not** stop it. It only skips the rest of the current pass and goes to the update part and then back to the (always true) condition.

   ![Flowchart of a C for loop: initialisation, then condition check; if true, run the body, then update and check again; if false, stop](images/c-programming-for-loop-flowchart.png)
   *Figure: Flow of a for loop. With the condition missing, the "False" exit is never taken. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) The missing condition is taken as true, not false.
   - (c) It is not a syntax error, and a `return` *can* end the loop.
   - (d) Execution is not terminated abruptly, and a `break` *can* end the loop.

   **Remember for the exam**

   - Order of a `for` loop: initialisation (once) → condition → body → update → condition → ...
   - An empty condition in `for` is allowed; an empty condition in `while ()` is a syntax error.
   - `continue` in a `for` loop jumps to the **update** part; in `while`/`do-while` it jumps to the **condition**.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) All are correct.** Each of the four statements is a true property of the C `for` loop (when the index is declared before the loop, as in classic C).

   **Why it is right**

   Take a loop like:

   ```c
   int i;
   for (i = 0; i < 10; i++) {
       if (i == 2) i = 5;          /* index changed inside loop */
       if (i == 8) goto done;      /* jump out with goto         */
   }
   done:
   printf("%d", i);                /* i still usable: prints 8   */
   ```

   - **Statement 1 — index retained outside:** `i` is an ordinary variable declared before the loop, so after the loop it keeps its last value.
   - **Statement 2 — index can be changed inside:** C does not lock the loop variable; you may assign to it in the body.
   - **Statement 3 — goto can jump out:** `goto` may jump to a label outside the loop (but never into another function).
   - **Statement 4 — body can be empty:** `for (i = 0; i < 10; i++);` is legal; the `;` is an empty statement.

   **Why the other options are wrong**

   - (a) leaves out statements 3 and 4, which are also true.
   - (b) leaves out statement 1, which is true.
   - (d) is wrong because all four are true.

   **Remember for the exam**

   - Since C99 you can write `for (int i = 0; ...)`; then `i` exists **only inside** the loop and is not visible after it.
   - All three header parts are optional; the two `;` are not.
   - A common bug: `for (i = 0; i < n; i++);` with a semicolon makes the loop body empty.
   - `break` leaves only the innermost loop; `goto` can leave several at once.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) All are correct.** `break` acts like a `goto` to the statement just after the loop, `continue` skips the rest of the current pass, the comma operator gives its right operand's value, and any `for` loop can be rewritten as a `while` loop.

   **Why it is right**

   - **Statement 1 — break as goto:** The C reference describes `break` as passing control to the statement right after the enclosing loop or `switch`, "as if by goto". It leaves only the innermost loop.
   - **Statement 2 — continue:** `continue` skips the remaining statements of the current pass. In a `for` loop it jumps to the update part, then the condition.
   - **Statement 3 — comma operator:** In `x = (a, b);` the expressions are evaluated left to right and the result is the value of the **right** operand, `b`. That is why `for (i = 0, j = 9; i < j; i++, j--)` works.
   - **Statement 4 — replace by while:**

   ```c
   for (init; cond; update) body;
   /* is the same as */
   init;
   while (cond) { body; update; }
   ```

   (With one care point: if the body uses `continue`, the `update` must still run before the next pass.)

   **Why the other options are wrong**

   - (a) misses statements 3 and 4, which are true.
   - (b) misses statement 1, which is true.
   - (d) is wrong because all four are true.

   **Remember for the exam**

   | Keyword | Effect in a loop |
   |---|---|
   | `break` | exits the innermost loop (or `switch`) |
   | `continue` | skips to the next pass (`for`: goes to update) |
   | `goto` | jumps anywhere in the same function |

   - Comma operator: lowest precedence of all C operators; evaluates left to right; value = last operand.
   - `x = 1, 2;` sets `x` to 1 (because `=` binds tighter), but `x = (1, 2);` sets `x` to 2.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) a > b and b <= c.** In C an `else` belongs to the **nearest** unmatched `if`, so `S2` is the else-part of `if (b > c)`, which is reached only when `a > b`.

   **Why it is right**

   This is the **dangling-else** problem: with two `if`s and one `else`, which `if` owns the `else`? C's rule is simple — the `else` pairs with the closest previous `if` that has no `else` yet. Indentation does not matter. So the code really means:

   ```c
   if (a > b) {
       if (b > c)
           S1;
       else
           S2;
   }
   ```

   Step 1: To reach the inner `if` at all, `a > b` must be true.

   Step 2: `S2` runs when the inner test `b > c` is false, i.e. `b <= c`.

   So `S2` runs when **a > b and b <= c**.

   **Why the other options are wrong**

   - (a) If `a <= b`, the outer `if` is false and nothing inside runs — neither `S1` nor `S2`.
   - (b) If `b > c` (and `a > b`), `S1` runs, not `S2`.
   - (c) `a <= b` again skips the whole inner part.

   **Remember for the exam**

   | a > b | b > c | What runs |
   |---|---|---|
   | true | true | S1 |
   | true | false | S2 |
   | false | any | nothing |

   - Rule: `else` matches the **innermost / nearest** `if` (C, C++, Java).
   - To attach `else` to the outer `if`, use braces: `if (a > b) { if (b > c) S1; } else S2;`
   - GCC warns with `-Wdangling-else` when braces are missing.

   </blockquote>
   </details>

8. **If switch feature is used, then** *[nipu bhai mcq 46]*  
   (a) Default case must be present  
   (b) Default case, if used, should be the last case  
   (c) Default case, if used, can be placed anywhere.  
   (d) None of the above.

   answer: c — Default case, if used, can be placed anywhere.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Default case, if used, can be placed anywhere.** `default` is optional, and C allows it before, between or after the `case` labels.

   **Why it is right**

   A `switch` compares one integer expression with each `case` constant. If none matches, control goes to `default`. The position of `default` in the code does not change *when* it runs: it is chosen only when no `case` matches, wherever it is written.

   ```c
   switch (x) {
       default: printf("other ");   /* written first, still runs only if no match */
       case 1:  printf("one ");  break;
       case 2:  printf("two ");  break;
   }
   ```

   Careful: placement *does* matter for **fall-through**. In the example, if `x` is 5, the program prints `other one `, because there is no `break` after `default`.

   **Why the other options are wrong**

   - (a) `default` is optional; if it is missing and nothing matches, the `switch` simply does nothing.
   - (b) Putting it last is common style, but not a rule.
   - (d) Since (c) is true, "None of the above" is false.

   **Remember for the exam**

   - Only **one** `default` is allowed per `switch`.
   - `case` labels must be **integer constant expressions** (`int`, `char`, `enum`) — no `float`, no strings, no variables.
   - Two `case` labels cannot have the same value.
   - Without `break`, execution **falls through** to the next label.
   - `break` inside a `switch` leaves the `switch`; `continue` is not allowed in a `switch` unless it is inside a loop.

   </blockquote>
   </details>

9. **Choose the correct statement:** *[nipu bhai mcq 79]*  
   (a) Use of goto enhances the logical clarity of a code  
   (b) Use of goto makes the debugging task easier  
   (c) Use goto when you want to jump out of a nested loop  
   (d) Never use goto

   answer: c — Use goto when you want to jump out of a nested loop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Use goto when you want to jump out of a nested loop.** `break` leaves only one loop; a single `goto` can leave several nested loops at once.

   **Why it is right**

   Inside nested loops, `break` exits only the **innermost** loop. To leave all loops with `break` you would need extra flag variables and a `break` at each level. A `goto` to a label after the outer loop does it in one step and is easy to read:

   ```c
   for (i = 0; i < n; i++)
       for (j = 0; j < m; j++)
           if (a[i][j] == key)
               goto found;      /* leaves both loops */
   printf("not found");
   found:
       ;
   ```

   This, and jumping to one shared error-cleanup block, are the cases where even style guides accept `goto`.

   **Why the other options are wrong**

   - (a) `goto` usually *reduces* logical clarity, because control can jump anywhere.
   - (b) It makes debugging *harder* (spaghetti code), not easier.
   - (d) "Never use goto" is too strong; C keeps `goto` exactly because of cases like nested-loop exit.

   **Remember for the exam**

   | Statement | What it does |
   |---|---|
   | `break` | leaves the nearest loop or `switch` |
   | `continue` | skips the rest of this pass, goes to the next pass |
   | `goto label;` | jumps to any label in the same function |
   | `return` | leaves the whole function |

   - `goto` can jump only within the **same function**.
   - Label syntax: `name:` followed by a statement.
   - Main drawbacks: poor readability, hard debugging and verification.

   </blockquote>
   </details>

10. **What will be the output of the following C code?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (i = 0; i < 6; i++) for (j = 0; j < i; j++) count++;  (count starts at 0)
   ```
   (a) 36  
   (b) 15  
   (c) 6  
   (d) 10

   answer: b — 15  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 15.** The inner loop runs `i` times for each `i` from 0 to 5, so `count` = 0 + 1 + 2 + 3 + 4 + 5 = 15.

   **Why it is right**

   For each value of the outer index `i`, the inner loop `for (j = 0; j < i; j++)` runs exactly `i` times, and each run adds 1 to `count`.

   | i | inner runs (j = 0 .. i−1) | count after |
   |---|---|---|
   | 0 | 0 | 0 |
   | 1 | 1 | 1 |
   | 2 | 2 | 3 |
   | 3 | 3 | 6 |
   | 4 | 4 | 10 |
   | 5 | 5 | 15 |

   When `i` becomes 6, `i < 6` is false and the outer loop stops. Final `count` = **15**.

   Shortcut: sum of 0 to (n−1) = $\frac{n(n-1)}{2}$ = $\frac{6 \times 5}{2}$ = 15.

   **Why the other options are wrong**

   - (a) 36 = 6 × 6, which would be right only if the inner loop ran 6 times every time (`j < 6`).
   - (c) 6 is just the number of outer passes.
   - (d) 10 is the count after `i = 4`; it forgets the 5 runs for `i = 5`.

   **Remember for the exam**

   | Inner loop | Total runs for outer `i = 0..n−1` |
   |---|---|
   | `j < n` | $n^2$ |
   | `j < i` | $n(n-1)/2$ |
   | `j <= i` | $n(n+1)/2$ |
   | `j = i; j < n` | $n(n+1)/2$ |

   - This is why such nested loops are $O(n^2)$ (e.g. bubble sort, selection sort).

   </blockquote>
   </details>

11. **What will be the output of the following C code?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   x = 0; while (x < 50) x += 3; printf("%d", x);
   ```
   (a) 48  
   (b) 53  
   (c) 51  
   (d) 50

   answer: c — 51  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 51.** `x` grows by 3 until it is no longer less than 50; the first such value is 51.

   **Why it is right**

   The `while` loop checks the condition *before* each pass:

   ```c
   x = 0;
   while (x < 50)
       x += 3;
   printf("%d", x);
   ```

   `x` takes the values 0, 3, 6, ..., 45, 48. These are multiples of 3.

   Step 1: `x` = 48 → `48 < 50` is true → `x` becomes 51.

   Step 2: `x` = 51 → `51 < 50` is false → loop ends.

   Step 3: `printf` prints **51**.

   The loop ran 17 times (48 / 3 + 1 = 17).

   **Why the other options are wrong**

   - (a) 48 is the last value that *passes* the test; the body still adds 3 after it.
   - (b) 53 is not a multiple of 3, so `x` can never be 53.
   - (d) 50 is not a multiple of 3, so `x` never equals 50.

   **Remember for the exam**

   - After a `while (x < N)` loop, `x` is the **first** value that is not less than N.
   - `while`: checks first, body may run 0 times. `do-while`: body runs at least once.
   - `x += 3` is short for `x = x + 3`.

   </blockquote>
   </details>

12. **How many times will the loop iterate?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (i = 0; i != 15; i += 3) printf("i=%d\n", i);
   ```
   (a) 5  
   (b) 6  
   (c) Infinite  
   (d) 15

   answer: a — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 5.** `i` takes the values 0, 3, 6, 9 and 12; when it becomes 15 the test `i != 15` fails, so the body runs 5 times.

   **Why it is right**

   Follow the loop `for (i = 0; i != 15; i += 3)`:

   | Pass | i | `i != 15`? | Prints |
   |---|---|---|---|
   | 1 | 0 | true | `i=0` |
   | 2 | 3 | true | `i=3` |
   | 3 | 6 | true | `i=6` |
   | 4 | 9 | true | `i=9` |
   | 5 | 12 | true | `i=12` |
   | — | 15 | **false** | loop ends |

   Because 15 is a multiple of 3, `i` lands exactly on 15 and the `!=` test stops the loop.

   **Why the other options are wrong**

   - (b) 6 would include `i = 15`, but the test fails there.
   - (c) It would be infinite only if `i` jumped *over* 15, e.g. with `i += 4` (0, 4, 8, 12, 16, ...).
   - (d) 15 is the stopping value, not the number of passes.

   **Remember for the exam**

   - Number of passes for `for (i = a; i < b; i += s)` = ⌈(b − a) / s⌉.
   - Using `!=` as a loop test is risky: if the step skips the target value, the loop never ends. `<` is safer.
   - `for (i = 0; i != 15; i += 2)` is an infinite loop (i is always even).

   </blockquote>
   </details>

13. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1 2 4 5 6.** `continue` skips the print when `i` is 3, and `break` ends the loop when `i` is 7.

   **Why it is right**

   Trace the loop:

   ```c
   for (i = 1; i <= 10; ++i) {
       if (i == 3) continue;
       if (i == 7) break;
       printf("%d ", i);
   }
   ```

   | i | What happens | Output so far |
   |---|---|---|
   | 1 | printed | `1` |
   | 2 | printed | `1 2` |
   | 3 | `continue` → skip print, go to `++i` | `1 2` |
   | 4 | printed | `1 2 4` |
   | 5 | printed | `1 2 4 5` |
   | 6 | printed | `1 2 4 5 6` |
   | 7 | `break` → leave loop | `1 2 4 5 6` |

   Values 8, 9 and 10 are never reached.

   **Why the other options are wrong**

   - (b) The loop prints from the very first pass, so output is not empty.
   - (c) It includes 3, but `continue` skips printing 3.
   - (d) The behaviour is fully defined; there is nothing unexpected.

   **Remember for the exam**

   | Keyword | Effect |
   |---|---|
   | `continue` | skip the rest of this pass; in `for` go to the update (`++i`) |
   | `break` | leave the innermost loop immediately |

   - `continue` cannot be used in a `switch` by itself (only inside a loop); `break` works in both.
   - Trap: in a `while` loop, a `continue` placed before the `i++` line skips the increment and can cause an infinite loop.

   </blockquote>
   </details>

14. **What is the value of j when the loop terminates?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 9.** The loop keeps dividing `i` by `j` and adding 1 to `j` as long as `j` divides `i` exactly. It stops when `i = 1` and `j = 9`.

   The condition `(i % j) == 0` is true only when `i` is divisible by `j` (the remainder `%` is 0). Trace it step by step:

   | Check | `i % j` | True? | New `i` | New `j` |
   |---|---|---|---|---|
   | 6720 % 4 | 0 | yes | 1680 | 5 |
   | 1680 % 5 | 0 | yes | 336 | 6 |
   | 336 % 6 | 0 | yes | 56 | 7 |
   | 56 % 7 | 0 | yes | 8 | 8 |
   | 8 % 8 | 0 | yes | 1 | 9 |
   | 1 % 9 | 1 | no | stop | — |

   So the loop ends with `j = 9` (and `i = 1`). A quick check: 4 × 5 × 6 × 7 × 8 = 6720, so `i` is divided down to exactly 1.

   **Why the other options are wrong:**
   - **(a) 4** — that is only the starting value; the body runs five times.
   - **(b) 8** — `j` becomes 9 after the last successful division (8 / 8).
   - **(d) 6720** — that is the starting value of `i`, not `j`.

   **Remember for the exam:**
   - `while` is an *entry-controlled* loop: the condition is tested before every pass.
   - `a % b` gives the remainder; `a % b == 0` means "b divides a exactly".
   - Integer division `/` in C drops the fractional part (`7 / 2` is `3`).
   - For "value after the loop" questions, make a table of every variable for each pass, and include the final failing check.
   - This exact fragment came in ISRO CSE 2015, with answer 9.

   </blockquote>
   </details>

15. **What does this loop output?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (putchar('c'); putchar('a'); putchar('r'))
     putchar('t');
   ```
   (a) A syntax error  
   (b) cartrt  
   (c) catrat  
   (d) catratratrat... (forever)

   answer: d — catratratrat... (forever)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) catratratrat... (forever).** `putchar()` returns the character it prints, and `'a'` is non-zero, so the loop condition is always true.

   A `for` loop has three parts: `for (init; condition; update) body`. Any expression can go in each part, even a function call. Here:
   - *init* `putchar('c')` runs **once** and prints `c`.
   - *condition* `putchar('a')` prints `a` and returns `'a'` (ASCII 97). Any non-zero value means *true* in C.
   - *body* `putchar('t')` prints `t`.
   - *update* `putchar('r')` prints `r`, then the condition runs again.

   The order of execution is init → condition → body → update → condition → body → update … So the output grows as:

   ```c
   c a t r a t r a t r ...   /* printed as: catratratr... */
   ```

   The condition never becomes 0, so the loop never ends.

   **Why the other options are wrong:**
   - **(a) A syntax error** — every part is a valid expression, so the code compiles.
   - **(b) cartrt** — this gets the order wrong; the body (`t`) runs before the update (`r`).
   - **(c) catrat** — the loop does not stop after two passes; nothing makes the condition 0.

   **Remember for the exam:**
   - `putchar(ch)` returns the character written (as an `int`), or `EOF` on error.
   - In C, 0 is false and every non-zero value is true.
   - The init part runs once; the update part runs after each body, before the next condition check.
   - `for(;;)` with an empty condition is also an infinite loop.

   </blockquote>
   </details>

16. **What is the output?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1.** The condition `i++` uses the old value 0 (false) and then makes `i` equal to 1, so the loop ends at once and only the last `printf` prints `1`.

   `i++` is the *post-increment* operator: the expression gives the **old** value of `i`, and then `i` goes up by 1.

   Step by step:
   - `i = 0`. The init part of the `for` is empty.
   - Condition `i++`: its value is `0` (false), and `i` becomes `1`.
   - Because the condition is false, the body (empty `;`) and the update part `printf("%d", i)` never run.
   - After the loop, `printf("%d", i);` prints `1`.

   ```c
   int i = 0;
   for (; i++; printf("%d", i));   /* condition is 0 -> loop exits, i is now 1 */
   printf("%d", i);                /* prints 1 */
   ```

   **Why the other options are wrong:**
   - **(a) 0** — `i` was already increased to 1 by the condition before the loop ended.
   - **(b) 01** — nothing prints 0; the update part never runs.
   - **(d) 11** — the update `printf` would run only if the condition were true at least once.

   **Remember for the exam:**

   | Expression | Value used | `i` afterwards |
   |---|---|---|
   | `i++` | old `i` | `i + 1` |
   | `++i` | new `i` | `i + 1` |
   | `i--` | old `i` | `i - 1` |
   | `--i` | new `i` | `i - 1` |

   - The side effect of the condition happens even when the condition is false.
   - With `++i` as the condition here, the value would be 1 (true), and the loop would run forever.

   </blockquote>
   </details>

17. **What is the result?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Compiler error.** A `case` label must be an *integer constant expression* — a value the compiler can work out at compile time. `i` and `j` are variables, so `case i:` and `case j:` do not compile.

   A `switch` compares one value against a list of fixed labels. The compiler builds this list (often a jump table) while compiling, so each label must be known before the program runs. A variable's value is known only at run time. GCC reports an error like `case label does not reduce to an integer constant`.

   Fixed versions:

   ```c
   switch (i) {
     case 1: printf("GOOD"); break;   /* literal: OK */
     case 2: printf("BAD");  break;
   }
   ```

   **Why the other options are wrong:**
   - **(a) GOOD** — the program never gets to run, because compilation fails.
   - **(b) GOODBAD** — same reason; also, the `break` would stop fall-through anyway.
   - **(d) Runtime error** — the mistake is caught by the compiler, not at run time.

   **Remember for the exam:**
   - The `switch` expression must be an integer type: `int`, `char`, `enum` (not `float`, `double` or string in C).
   - Allowed case labels: literals (`3`, `'A'`), `enum` constants, `#define` macros, constant expressions like `1+1`.
   - Two cases with the same value (`case 2:` and `case 1+1:`) give a *duplicate case value* error.
   - Without `break`, control *falls through* to the next case.
   - `default` can appear anywhere and is optional.
   - Statements written before the first `case` never run.

   </blockquote>
   </details>

18. **Which of the following is a loop structure in C?** *[nipu bhai mcq clouditorg exam]*  
   (a) for  
   (b) repeat  
   (c) loop  
   (d) iterate

   answer: a — for  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) for.** `for` is a C keyword that builds a loop; `repeat`, `loop` and `iterate` are not C keywords.

   A *loop* runs a block of code again and again while a condition is true. C has exactly three loop statements:
   - `for (init; condition; update)` — best when you know how many times to repeat.
   - `while (condition)` — tests the condition first.
   - `do { ... } while (condition);` — tests the condition after the body.

   **Why the other options are wrong:**
   - **(b) repeat** — `repeat ... until` is a loop in Pascal, not in C.
   - **(c) loop** — `LOOP` exists in languages like Ada or Fortran-style pseudo-code, not C.
   - **(d) iterate** — not a keyword in any standard C version.

   **Remember for the exam:**

   | Loop | Type | Minimum runs |
   |---|---|---|
   | `for` | entry-controlled | 0 |
   | `while` | entry-controlled | 0 |
   | `do-while` | exit-controlled | 1 |

   - `break` leaves a loop; `continue` jumps to the next pass.
   - `goto` can also make a loop, but it is a jump statement, not a loop statement.

   </blockquote>
   </details>

19. **How many times will the loop iterate?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   ```c
   for (i = 1; i != 9; i += 2) printf("%d", i);
   ```
   (a) Infinite  
   (b) 9  
   (c) 4  
   (d) 5

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4.** `i` takes the values 1, 3, 5, 7; when it becomes 9 the condition `i != 9` is false, so the body runs 4 times.

   The loop starts at 1 and adds 2 each time, so `i` moves through odd numbers only:

   | Pass | `i` | `i != 9`? | Prints |
   |---|---|---|---|
   | 1 | 1 | true | 1 |
   | 2 | 3 | true | 3 |
   | 3 | 5 | true | 5 |
   | 4 | 7 | true | 7 |
   | — | 9 | false | stop |

   Output: `1357`. Because 9 is odd, `i` lands exactly on 9 and the loop stops.

   **Why the other options are wrong:**
   - **(a) Infinite** — it would be infinite only if `i` skipped over 9, for example `i = 2; i != 9; i += 2` (2, 4, 6, 8, 10, ...).
   - **(b) 9** — that is the stopping value, not the number of passes.
   - **(d) 5** — the value 9 itself fails the test, so it is not counted.

   **Remember for the exam:**
   - Number of passes for `for (i = a; i < b; i += s)` is `ceil((b - a) / s)` when `b > a`.
   - A `!=` test is risky: if the step jumps over the end value, the loop never ends. `<` or `<=` is safer.
   - Always count the failing check separately — it does not run the body.

   </blockquote>
   </details>

20. **Which statement terminates a loop immediately in C?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) continue  
   (b) exit loop  
   (c) return only  
   (d) break

   answer: d — break  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) break.** `break` ends the nearest enclosing loop (or `switch`) at once, and control moves to the first statement after it.

   C gives two keywords for changing a loop's flow:
   - `break` — stops the loop completely. Nothing after it in the loop runs, and no more passes happen.
   - `continue` — skips only the rest of the **current** pass and goes to the next check (or the update part in a `for`).

   ```c
   for (int i = 1; i <= 5; i++) {
       if (i == 3) break;      /* output: 1 2 */
       printf("%d ", i);
   }
   ```

   With `continue` instead of `break`, the output would be `1 2 4 5`.

   **Why the other options are wrong:**
   - **(a) continue** — it does not leave the loop; it only starts the next pass.
   - **(b) exit loop** — this is not a C keyword at all.
   - **(c) return only** — `return` does leave the loop, but only because it leaves the whole function. It is not the statement meant for ending a loop, and "only" makes the option false.

   **Remember for the exam:**

   | Statement | Effect |
   |---|---|
   | `break` | leaves the innermost loop or `switch` |
   | `continue` | skips to the next pass (loops only, not `switch`) |
   | `return` | leaves the whole function |
   | `exit(n)` | ends the whole program (`<stdlib.h>`) |
   | `goto label` | jumps to a label in the same function |

   - In nested loops, `break` exits only the inner loop.

   </blockquote>
   </details>

21. **How many times does the following loop execute?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   ```c
   for (i = 1; i <= 100; i *= 3) printf("%d", i);
   ```
   (a) 5  
   (b) 33  
   (c) 100  
   (d) 4

   answer: a — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 5.** `i` is multiplied by 3 each time: 1, 3, 9, 27, 81. The next value, 243, is greater than 100, so the body runs 5 times.

   Trace:

   | Pass | `i` | `i <= 100`? |
   |---|---|---|
   | 1 | 1 | true |
   | 2 | 3 | true |
   | 3 | 9 | true |
   | 4 | 27 | true |
   | 5 | 81 | true |
   | — | 243 | false → stop |

   Output: `1392781`. Because `i` grows by multiplying, the count is logarithmic: it is the number of powers of 3 from $3^0$ up to 100, which is $\lfloor \log_3 100 \rfloor + 1 = 4 + 1 = 5$.

   **Why the other options are wrong:**
   - **(b) 33** — that would be about 100 / 3, which fits an *adding* step (`i += 3`), not multiplying.
   - **(c) 100** — that would fit `i++` from 1 to 100.
   - **(d) 4** — it forgets the first pass with `i = 1` ($3^0$).

   **Remember for the exam:**
   - `i *= k` or `i /= k` loops run about $\log_k n$ times — this is why such loops are O(log n).
   - `i += k` loops run about $n / k$ times — O(n).
   - If `i` started at 0, `i *= 3` would keep it 0 forever: an infinite loop.

   </blockquote>
   </details>

22. **Which one of the following sentences is true ?** *[nipu bhai mcq 719]*  
   (a) The body of a while loop is executed at least once.  
   (b) The body of a do … while loop is executed at least once.  
   (c) The body of a do … while loop is executed zero or more times.  
   (d) A for loop can never be used in place of a while loop.

   answer: b — The body of a do … while loop is executed at least once.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The body of a do … while loop is executed at least once.** A `do-while` loop runs its body first and checks the condition only after that, so the body always runs one time even when the condition is false from the start.

   A loop that tests the condition **before** the body is called *entry-controlled* (`while`, `for`). A loop that tests **after** the body is called *exit-controlled* (`do-while`).

   ```c
   int x = 10;
   do {
       printf("Hi");      /* prints once, even though x < 5 is false */
   } while (x < 5);
   ```

   ![Flowchart of the do-while loop in C: the loop body is executed first, then the condition is tested; true goes back to the body, false ends the loop](images/c-programming-do-while-loop-flowchart.png)
   *Figure: do-while loop flowchart — the body runs before the test. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a)** — a `while` loop tests first, so its body may run zero times.
   - **(c)** — "zero or more" describes `while`/`for`; `do-while` is "one or more".
   - **(d)** — `for` and `while` can always replace each other: `for (; cond; )` is the same as `while (cond)`.

   **Remember for the exam:**

   | | `while` | `for` | `do-while` |
   |---|---|---|---|
   | Condition tested | before body | before body | after body |
   | Control type | entry | entry | exit |
   | Minimum runs | 0 | 0 | 1 |
   | Semicolon after `while(...)` | no | — | **yes** |

   - Typical use of `do-while`: menu programs and input checks, where the user must see the prompt at least once.

   </blockquote>
   </details>

## Storage Classes & Scope (12)

1. **The value of an automatic variable that is declared but not initialized will be** *[nipu bhai mcq 43]*  
   (a) 0  
   (b) -1  
   (c) Unpredictable  
   (d) None of these

   answer: c — Unpredictable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Unpredictable.** An automatic (local) variable that is not initialised holds a *garbage value* — whatever bits were left in that memory before — so its value cannot be predicted.

   An *automatic variable* is a variable declared inside a function or block without `static` or `extern`. It is created on the *stack* (the memory area used for function calls) when the block starts, and destroyed when the block ends. C does not clear this memory for speed, so an uninitialised `auto` variable just shows old leftover data. Reading it is *undefined behaviour*.

   ```c
   void f(void) {
       int a;          /* auto: garbage value */
       static int b;   /* static: 0 */
   }
   ```

   ![Table of the four storage classes in C showing storage location, initial value, scope and life of auto, extern, static and register](images/c-programming-storage-classes-overview.webp)
   *Figure: Storage classes in C — storage, default value, scope and lifetime. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 0** — only `static` and global (`extern`) variables get 0 by default.
   - **(b) -1** — C never sets -1 automatically.
   - **(d) None of these** — "unpredictable" (garbage) is exactly correct.

   **Remember for the exam:**

   | Storage class | Default value | Scope | Lifetime |
   |---|---|---|---|
   | `auto` | garbage | block | till block ends |
   | `register` | garbage | block | till block ends |
   | `static` | 0 | block (local) or file (global) | whole program |
   | `extern` | 0 | global, many files | whole program |

   - `auto` is the default storage class for local variables.
   - You cannot take the address (`&`) of a `register` variable.

   </blockquote>
   </details>

2. **If storage class is missing in the array definition, by default it will be taken to be** *[nipu bhai mcq 47]*  
   (a) Automatic  
   (b) External  
   (c) Static  
   (d) Either automatic or external depending on the place of occurrence

   answer: d — Either automatic or external depending on the place of occurrence  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Either automatic or external depending on the place of occurrence.** In C the default storage class depends on *where* the definition is written: inside a function it is `auto`, outside all functions it is external (global).

   When you write a declaration with no storage-class keyword (`auto`, `static`, `extern`, `register`), the compiler picks one for you:
   - **Inside a function or block** — the array is *automatic*: it lives on the stack, exists only while the block runs, and holds garbage until you fill it.
   - **Outside every function** (file level) — the array is *external*: it is a global, lives for the whole program, is set to 0 by default, and other files can reach it with an `extern` declaration.

   ```c
   int g[5];            /* outside: external (global), all zeros */
   void f(void) {
       int a[5];        /* inside: automatic, garbage values */
   }
   ```

   **Why the other options are wrong:**
   - **(a) Automatic** — true only for arrays inside a function.
   - **(b) External** — true only for arrays outside all functions.
   - **(c) Static** — `static` is never the default; you must write the keyword.

   **Remember for the exam:**
   - Default for local variables: `auto`. Default for global variables: external linkage.
   - Default for functions: `extern` (functions are visible to other files unless marked `static`).
   - Global and `static` arrays are filled with 0; `auto` arrays hold garbage.
   - A partly initialised array (`int a[5] = {1};`) has the remaining elements set to 0, even if it is `auto`.

   </blockquote>
   </details>

3. **Choose the false statements:** *[nipu bhai mcq 63]*  
   (a) During external variable definition, storage is set aside by the compiler.  
   (b) During external variable declaration, no storage is set aside by the compiler.  
   (c) The use of external variables may make debugging difficult.  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** The question asks for the *false* statement, but (a), (b) and (c) are all true, so none of them is false.

   To understand it, separate two words:
   - A **definition** creates the variable, so the compiler **sets aside storage** (memory) for it. Example: `int count = 0;` written outside all functions.
   - A **declaration** only tells the compiler the name and type, saying "this exists somewhere". **No storage** is reserved. Example: `extern int count;`.

   A variable can be declared many times (in many files) but defined only once.

   Checking each statement:
   - **(a)** External variable *definition* sets aside storage — **true**.
   - **(b)** External variable *declaration* sets aside no storage — **true**.
   - **(c)** Using many external (global) variables can make debugging hard — **true**, because any function in any file can change them, so it is hard to find who changed a value.

   Since none of (a)–(c) is false, the answer is (d).

   **Remember for the exam:**

   | | Declaration | Definition |
   |---|---|---|
   | Memory allocated? | no | yes |
   | How many times? | many | exactly once |
   | Example | `extern int x;` | `int x;` or `int x = 5;` |

   - `extern int x = 5;` (with an initializer) counts as a definition.
   - Global variables reduce *modularity* and make code harder to test; prefer passing parameters.

   </blockquote>
   </details>

4. **If a global variable is of storage class static then** *[nipu bhai mcq 66]*  
   (a) The static declaration is unnecessary if the entire source code is in a single file  
   (b) The variable is recognized only in the file in which it is defined  
   (c) It results in a syntax error  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b).** A `static` global variable is visible only inside the file where it is defined, and if the whole program is in one file, that restriction changes nothing, so the keyword is unnecessary there.

   A normal global variable has *external linkage*: other source files can use it through an `extern` declaration. Adding `static` gives it *internal linkage*: the name is private to its own file (its *translation unit*, meaning one `.c` file after preprocessing).

   ```c
   /* file1.c */
   static int counter = 0;   /* only file1.c can see this */

   /* file2.c */
   extern int counter;       /* linker error: counter is not visible here */
   ```

   - **(b) is true** — this is exactly what `static` does to a global.
   - **(a) is true** — when the entire source is in one file, no other file exists to hide it from, so the program behaves the same with or without `static`.

   **Why the other options are wrong:**
   - **(a) alone / (b) alone** — each is true, but the full answer needs both.
   - **(c) syntax error** — `static int x;` at file level is perfectly valid C.

   **Remember for the exam:**
   - `static` global variable → internal linkage, file scope, lives for the whole program, default 0.
   - `static` local variable → block scope, but keeps its value between calls.
   - `static` function → can be called only from its own file.
   - Plain global variable / function → external linkage (usable from other files with `extern`).

   </blockquote>
   </details>

5. **Which of the following statements are correct?** *[nipu bhai mcq 67]*  
   (a) It is possible for a function to access variable that is local to another function.  
   (b) Two local variables may have the same name and scope of a local variable may be a single statement.  
   (c) The scope of a local variable should be a function.  
   (d) None of the above

   answer: b — Two local variables may have the same name and scope of a local variable may be a single statement.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Two local variables may have the same name and scope of a local variable may be a single statement.** Local variables in different functions or blocks can share a name, and a variable declared inside a block (or a `for` header) is visible only in that block or statement.

   *Scope* means the part of the program where a name can be used. A *local variable* is declared inside a function or block, and its scope runs from its declaration to the end of that block.

   ```c
   void f(void) { int x = 1; }   /* this x ... */
   void g(void) { int x = 2; }   /* ... and this x are different variables */

   for (int i = 0; i < 3; i++)   /* i exists only for this one for statement */
       printf("%d", i);
   ```

   - Both functions use the name `x` with no clash, because their scopes do not overlap.
   - In C99 and later, `i` declared in the `for` header has the scope of that single statement only.

   **Why the other options are wrong:**
   - **(a)** — one function cannot use another function's local variable by name; that name is not in scope there. (It can reach the object only if it is given a pointer to it.)
   - **(c)** — a local variable's scope can be smaller than a whole function: any `{ }` block, or a `for` statement.
   - **(d)** — (b) is correct, so "None" is wrong.

   **Remember for the exam:**
   - Four kinds of scope in C: *block*, *function* (only for `goto` labels), *file*, and *function prototype*.
   - An inner variable with the same name *hides* (shadows) the outer one inside the inner block.
   - Scope is about **where** a name is visible; lifetime (storage duration) is about **how long** it exists.

   </blockquote>
   </details>

6. **The storage class static can be used to** *[nipu bhai mcq 70]*  
   (a) Restrict the scope of an external identifier  
   (b) Preserve the exit value of variables  
   (c) Provide privacy to a set of functions  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** The `static` keyword does three jobs in C: it hides a global name inside its file, it keeps a local variable's value between calls, and it makes functions private to a file.

   How each option is true:
   - **(a) Restrict the scope of an external identifier** — a global variable or function marked `static` gets *internal linkage*, so other files cannot see it.
   - **(b) Preserve the exit value of variables** — a `static` local variable is created once and is not destroyed when the function returns. The next call starts with the value left by the previous call.
   - **(c) Provide privacy to a set of functions** — put a group of helper functions in one file and mark them `static`; only that file can call them. This is how C programmers hide implementation details.

   ```c
   void counter(void) {
       static int n = 0;   /* initialised only once */
       n++;
       printf("%d ", n);   /* calls print 1 2 3 ... */
   }
   ```

   **Why "all" is right:** each of (a), (b), (c) is a real, standard use of `static`, so no single option is complete on its own.

   **Remember for the exam:**

   | Where `static` is used | Effect |
   |---|---|
   | Local variable | keeps value between calls; default 0; stored in data segment |
   | Global variable | visible only in its own file |
   | Function | callable only from its own file |

   - A `static` variable must be initialised with a constant expression.
   - `static` initialisation happens only once, before the program starts.

   </blockquote>
   </details>

7. **To use extern variable ______** *[nipu bhai mcq 320]*  
   (a) The source file must not be included in the new file code  
   (b) The source file itself must be used for a new program  
   (c) The source file must be included in the new file  
   (d) The source file doesn't matter for extern variables

   answer: c — The source file must be included in the new file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The source file must be included in the new file.** To use an `extern` variable from another file, the declarations from that source must be made available to (included in or compiled together with) the new file, so the compiler knows the variable exists.

   An `extern` variable is a global variable defined in one file and used in other files. Using it needs two things:
   - The new file must have a **declaration** of the variable — usually by `#include`-ing a header that contains `extern int count;`.
   - The file with the **definition** (`int count = 0;`) must be compiled and linked together with the new file, so the linker can find the real memory.

   ```c
   /* data.h */   extern int count;     /* declaration */
   /* data.c */   int count = 0;        /* definition */
   /* main.c */   #include "data.h"     /* now main.c can use count */
   ```

   **Why the other options are wrong:**
   - **(a)** — if the declaration is not brought in, the compiler reports `count` as undeclared.
   - **(b)** — you do not reuse the whole source file as a new program; you only share its declaration.
   - **(d)** — the source does matter: without the definition, linking fails with *undefined reference*.

   **Remember for the exam:**
   - Declaration (`extern int x;`) → no memory; definition (`int x;`) → memory.
   - Put `extern` declarations in a header (`.h`), put the one definition in exactly one `.c` file.
   - Compile together: `gcc main.c data.c -o app`.
   - Note: this is the book's (Sanfoundry-style) wording; strictly, you include the *header* with the declaration, not the `.c` file with the definition.

   </blockquote>
   </details>

8. **What does a header file contain for an extern variable?** *[nipu bhai mcq 320]*  
   (a) Only declaration of variables  
   (b) Only definition of variables  
   (c) Both declaration and definition of variables  
   (d) Neither declaration nor definition

   answer: a — Only declaration of variables  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Only declaration of variables.** A header file should hold only `extern` declarations of shared variables; the definition (which reserves memory) goes in exactly one `.c` file.

   A *header file* (`.h`) is pasted into every `.c` file that `#include`s it. If the header **defined** a variable (`int count = 0;`), every file that included it would create its own copy, and the linker would complain about *multiple definitions*. So the header only says "this variable exists somewhere":

   ```c
   /* config.h */
   extern int count;        /* declaration only: no memory */

   /* config.c */
   #include "config.h"
   int count = 0;           /* the single definition */
   ```

   **Why the other options are wrong:**
   - **(b) Only definition** — a definition in a header gets repeated in every file and breaks linking.
   - **(c) Both** — same problem as (b); the definition part must not be in the header.
   - **(d) Neither** — then the header would be useless for sharing the variable.

   **Remember for the exam:**
   - Headers normally contain: `extern` variable declarations, function prototypes, macros (`#define`), type definitions (`struct`, `typedef`), and include guards.
   - *Include guard*: `#ifndef CONFIG_H` / `#define CONFIG_H` / `#endif` stops a header from being pasted twice.
   - One Definition Rule idea: many declarations allowed, only one definition.

   </blockquote>
   </details>

9. **Which of the following results in the allocation of memory for the extern variables?** *[nipu bhai mcq 320]*  
   (a) Declaration  
   (b) Definition  
   (c) Including file  
   (d) Memory is not allocated for extern variables

   answer: b — Definition  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Definition.** Memory for an `extern` (global) variable is allocated by its **definition**; a declaration only tells the compiler the variable exists elsewhere.

   The two words mean different things:
   - **Declaration** — `extern int total;` gives the name and type. The compiler reserves **no** memory; it trusts that the variable is defined somewhere and leaves the address for the linker.
   - **Definition** — `int total;` or `int total = 10;` at file level actually creates the variable, so memory is reserved (in the data or BSS segment) for the whole run of the program.

   ```c
   extern int total;    /* declaration: no memory */
   int total = 10;      /* definition: memory allocated here */
   ```

   **Why the other options are wrong:**
   - **(a) Declaration** — an `extern` declaration never allocates memory.
   - **(c) Including file** — `#include` only copies text (the declarations) into the file; it allocates nothing by itself.
   - **(d) Memory is not allocated** — the variable must have memory somewhere; it is given by the one definition.

   **Remember for the exam:**
   - `extern int x;` → declaration only.
   - `extern int x = 5;` → treated as a definition (the initializer forces it).
   - Declared but never defined, then used → **linker error** (*undefined reference*).
   - Uninitialised globals go to the *BSS* segment and start at 0; initialised ones go to the *data* segment.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4321.** `var` is `static`, so it is created and set to 4 only once and keeps its value across every recursive call of `main()`. Each call prints the value and then decreases it, until it reaches 0.

   A `static` local variable lives for the whole program, not just for one call. The line `static int var = 4;` is not re-run on each call — the initialisation happens only once.

   Trace (`var--` prints the old value, then subtracts 1):

   | Call | Prints | `var` after | `if (var)` |
   |---|---|---|---|
   | main #1 | 4 | 3 | true → call main |
   | main #2 | 3 | 2 | true → call main |
   | main #3 | 2 | 1 | true → call main |
   | main #4 | 1 | 0 | false → stop |

   Output: `4321`. Then the calls return one by one.

   **Why the other options are wrong:**
   - **(a) 4444... forever** — this would happen if `var` were a normal (`auto`) variable, reset to 4 in every call. Then it would print 4 until the stack overflows.
   - **(c) Compiler error** — calling `main()` from inside itself is legal in C (but not in C++).
   - **(d) Linker error** — every name used is defined, so linking succeeds.

   **Remember for the exam:**
   - `static` local: initialised once, default 0, value kept between calls.
   - `auto` local: new copy every call, garbage if not initialised.
   - Recursion with a `static` counter shares one copy across all calls.
   - `main()` can be called recursively in C; in C++ it is not allowed.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Linker error.** `extern int i;` only *declares* `i`, so the compiler accepts the code. But no file *defines* `i`, so when the linker tries to find its memory, it fails with *undefined reference to `i`*.

   Building a C program has two main stages:
   - **Compiling** — each `.c` file is checked and turned into an object file. `extern int i;` promises "`i` exists somewhere", so `i = 10;` is accepted, and the address of `i` is left blank for later.
   - **Linking** — the linker joins all object files and fills in every blank address. It searches for a definition such as `int i;`. Nothing defines `i`, so it reports an error like `undefined reference to 'i'`.

   ```c
   int main() {
       extern int i;   /* declaration: no memory */
       i = 10;         /* needs real memory -> linker error */
       printf("%d", i);
   }
   ```

   If we add `int i;` outside `main` (a definition), the program prints `10`.

   **Why the other options are wrong:**
   - **(a) 10** — the program never gets built, so nothing is printed.
   - **(b) 0** — 0 is the default only for a global that is actually defined.
   - **(c) Compiler error** — the compiler is satisfied by the declaration; the problem appears only at link time.

   **Remember for the exam:**
   - Undeclared name → **compiler** error. Declared but not defined (and used) → **linker** error.
   - An `extern` declaration that is never used causes no error at all.
   - Missing function body (prototype only, then called) also gives a linker error.

   </blockquote>
   </details>

12. **What does the 'extern' keyword mean?** *[nipu bhai mcq clouditorg exam]*  
   (a) Variable is external storage class  
   (b) Variable defined elsewhere  
   (c) Variable is global  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** `extern` is a storage class specifier that tells the compiler the variable is defined somewhere else (often in another file), and such a variable is a global with external linkage — so all three statements describe it.

   `extern` is used to share one global variable between many files. Writing `extern int count;` does three things at once:
   - **(a)** it uses the *extern (external) storage class* — one of C's four: `auto`, `register`, `static`, `extern`;
   - **(b)** it says the variable is **defined elsewhere**, so no memory is reserved by this line;
   - **(c)** the variable it refers to is a **global** one (defined outside all functions), which lives for the whole program and is shared across files.

   ```c
   /* a.c */  int count = 5;          /* definition (global) */
   /* b.c */  extern int count;       /* declaration: defined elsewhere */
   ```

   Ambiguity: the core meaning that most references stress is (b), "defined elsewhere"; the book keys (d) because (a) and (c) are also true of an `extern` variable.

   **Why a single option is incomplete:**
   - **(a)**, **(b)** and **(c)** are each true, but each describes only one side of `extern`.

   **Remember for the exam:**
   - `extern` declaration → no memory; the one definition → memory.
   - Default value of an `extern`/global variable: 0. Lifetime: whole program.
   - `extern` with an initializer (`extern int x = 1;`) becomes a definition.
   - Functions are `extern` by default.
   - A `static` global cannot be reached from another file with `extern`.

   </blockquote>
   </details>

## Recursion (5)

1. **FORTRAN implementation do not permit recursion because** *[nipu bhai mcq 44]*  
   (a) They use static allocation for variables.  
   (b) They use dynamic allocation for variables.  
   (c) Stacks are not available on all machines  
   (d) It is not possible to implement recursion on all machines.

   answer: a — They use static allocation for variables.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) They use static allocation for variables.** Old FORTRAN (FORTRAN 77 and earlier) gave every variable of a subprogram one fixed memory location at compile time, so a second, recursive call would overwrite the first call's values.

   *Static allocation* means the compiler fixes the address of every variable before the program runs, and that address never changes. It is simple and fast, but each subprogram has only **one copy** of its local variables.

   Recursion needs a **separate copy** of the local variables and the return address for every active call. Languages like C get this from a *stack*: each call pushes a new *activation record* (stack frame), and each return pops it. With static allocation there is no per-call frame, so if `f` called itself, the inner call would destroy the outer call's data and return address. That is why FORTRAN 77 did not allow recursion. (Fortran 90 later added the `RECURSIVE` keyword, and Fortran 2018 makes procedures recursive by default.)

   **Why the other options are wrong:**
   - **(b) dynamic allocation** — dynamic (stack/heap) allocation is exactly what *makes* recursion possible.
   - **(c) Stacks are not available on all machines** — a stack can be simulated in software on any machine; this was not the reason.
   - **(d) not possible on all machines** — recursion can be implemented on any general computer.

   **Remember for the exam:**

   | Allocation | Decided at | Supports recursion? | Example |
   |---|---|---|---|
   | Static | compile time | no | old FORTRAN, `static` vars in C |
   | Stack | run time (call/return) | yes | C/Java local variables |
   | Heap | run time (explicit) | yes | `malloc`, `new` |

   - An *activation record* holds parameters, local variables, return address and saved registers.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** For some inputs, such as `a = b = c`, the function calls itself with the same arguments forever and never returns, so it does not reliably find the maximum, minimum or middle value.

   This is the GATE CSE 1999 question (the printed code has typos: `> =` should be `>=` and a `)` is missing). Read as intended:

   ```c
   int Trial(int a, int b, int c) {
       if ((a >= b) && (c < b)) return b;
       else if (a > b) return Trial(a, c, b);
       else return Trial(b, a, c);
   }
   ```

   **For distinct values it returns the middle one.** Example `Trial(1, 2, 3)`:
   - `1 >= 2` false, `1 > 2` false → `Trial(2, 1, 3)`
   - `2 >= 1` true but `3 < 1` false; `2 > 1` true → `Trial(2, 3, 1)`
   - `2 >= 3` false; `2 > 3` false → `Trial(3, 2, 1)`
   - `3 >= 2` and `1 < 2` → returns **2** (the middle).

   **But with equal values it never stops.** `Trial(1, 1, 1)`:
   - first test: `1 < 1` false; `1 > 1` false → `Trial(1, 1, 1)` again → infinite recursion (stack overflow).

   The same happens for `Trial(2, 2, 3)`. Because the function fails for such inputs, the safe answer is "None of the above". (The original GATE version, with `a >= b` in the second test, also loops forever on `Trial(1, 1, 1)`, and its official key is (d) as well.)

   **Why the other options are wrong:**
   - **(a) maximum / (b) minimum** — for 1, 2, 3 it returns 2, which is neither.
   - **(c) middle** — true only for distinct values; it does not terminate when two or all values are equal.

   **Remember for the exam:**
   - To check a "what does this function do" question, test distinct, equal and sorted/reverse-sorted inputs.
   - A recursive call with unchanged arguments means infinite recursion.
   - Middle of three without sorting: `a + b + c - max - min`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Keeps on printing tim.** `main()` calls itself with no stopping condition, so it prints `tim` again and again until the call stack runs out of memory.

   A function that calls itself is *recursive*. In C, even `main()` may call itself. Every call pushes a new *stack frame* (memory for that call's data and return address) onto the *call stack*. Here each call does two things: print `tim`, then call `main()` again. Since there is no *base case* (a condition that stops the calls), the output is

   ```c
   timtimtimtimtim...
   ```

   In theory it never stops. In practice the stack is finite, so after many thousands of calls the program crashes with a *stack overflow* (often shown as "Segmentation fault"). Exam books take the answer as "keeps on printing tim".

   **Why the other options are wrong:**
   - **(a) is illegal** — calling `main()` recursively is legal in C (old-style `main()` with no return type is also accepted by C89 as implicit `int`). It is illegal only in C++.
   - **(c) Prints tim once** — the call to `main()` happens after every print, so it prints many times.
   - **(d) None of these** — (b) describes the behaviour.

   **Remember for the exam:**
   - Recursion without a base case → infinite recursion → stack overflow.
   - A loop without a stopping condition, by contrast, can run forever without crashing, because it uses no new stack memory per pass.
   - Every recursive function needs: a base case and a recursive case that moves toward it.

   </blockquote>
   </details>

4. **Every recursive function must have a** *[nipu bhai mcq clouditorg exam]*  
   (a) global array  
   (b) base case  
   (c) pointer variable  
   (d) loop only

   answer: b — base case  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) base case.** A *base case* is the condition where the function returns a result directly, without calling itself again. It is what stops the recursion.

   A recursive function has two parts:
   - **Base case** — the smallest problem, solved directly. For factorial, `if (n <= 1) return 1;`.
   - **Recursive case** — the function calls itself on a smaller problem that moves toward the base case, e.g. `return n * fact(n - 1);`.

   ```c
   int fact(int n) {
       if (n <= 1) return 1;        /* base case */
       return n * fact(n - 1);      /* recursive case */
   }
   ```

   Each call waits on the call stack until the base case is reached; then the answers return back up one by one.

   ![Recursive calls of fact(4): main calls fact(4), which calls fact(3), fact(2) and fact(1); fact(1) returns 1 and the results 2, 6 and 24 return back up the chain](images/c-programming-factorial-recursion-calls.webp)
   *Figure: Calls go down until the base case `fact(1)`, then results return back up. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) global array** — recursion does not need any global data.
   - **(c) pointer variable** — pointers are optional; many recursive functions use only integers.
   - **(d) loop only** — recursion replaces a loop; it does not require one.

   **Remember for the exam:**
   - No base case, or a base case that is never reached → infinite recursion → *stack overflow*.
   - Recursion uses the stack: space O(depth of recursion).
   - *Tail recursion*: the recursive call is the last action; compilers can turn it into a loop.
   - *Direct* recursion: `f` calls `f`. *Indirect* recursion: `f` calls `g`, `g` calls `f`.
   - Any recursive solution can be written with a loop plus an explicit stack.

   </blockquote>
   </details>

5. **If fact(n) = n x fact(n-1) and fact(0) = 1, then fact(5) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 120  
   (b) 24  
   (c) 60  
   (d) 720

   answer: a — 120  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 120.** Expanding the rule until the base case `fact(0) = 1` gives fact(5) = 5 × 4 × 3 × 2 × 1 × 1 = 120.

   The definition has a *recursive case* `fact(n) = n × fact(n − 1)` and a *base case* `fact(0) = 1`. Work it out step by step:

   ```c
   fact(5) = 5 * fact(4)
   fact(4) = 4 * fact(3)
   fact(3) = 3 * fact(2)
   fact(2) = 2 * fact(1)
   fact(1) = 1 * fact(0)
   fact(0) = 1                 /* base case */
   ```

   Now return back up: fact(1) = 1, fact(2) = 2, fact(3) = 6, fact(4) = 24, fact(5) = 5 × 24 = **120**.

   **Why the other options are wrong:**
   - **(b) 24** — that is fact(4).
   - **(c) 60** — that is 5 × 4 × 3, which stops too early.
   - **(d) 720** — that is fact(6).

   **Remember for the exam:**

   | n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
   |---|---|---|---|---|---|---|---|---|
   | n! | 1 | 1 | 2 | 6 | 24 | 120 | 720 | 5040 |

   - Recursive factorial makes n + 1 calls for `fact(n)` with base case `fact(0)`; time O(n), stack space O(n).
   - 13! does not fit in a 32-bit `int` (overflow); use `long long` for larger values.
   - 0! = 1 by definition.

   </blockquote>
   </details>
