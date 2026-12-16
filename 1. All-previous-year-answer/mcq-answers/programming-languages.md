<!-- TOC START -->
**Table of Contents** — 4 subtopics · 32 questions

- [Python (15)](#python-15)
- [Mobile & Android Development (8)](#mobile--android-development-8)
- [Visual Basic & .NET (7)](#visual-basic--net-7)
- [Language Classification & Translators (2)](#language-classification--translators-2)

<!-- TOC END -->

---

## Python (15)

1. **Which keyword is used to define a function in Python programming language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) function  
    খ) define  
    গ) def  
    ঘ) func

   answer: গ — def  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) def.** Python uses the keyword `def` to define (create) a function.

   In Python, every function definition starts with the keyword `def` (short for *define*). A **keyword** is a reserved word that has a fixed meaning in the language, so you cannot use it as a variable name. After `def` you write the function name, the parameters in brackets, and a colon. The body of the function is the indented block below it.

   ```python
   def greet(name):
       return "Hello " + name

   print(greet("Rina"))   # Hello Rina
   ```

   Why the other options are wrong:

   - **function** is the keyword JavaScript and PHP use, not Python.
   - **define** is not a keyword in Python (`#define` is a C preprocessor directive).
   - **func** is the keyword in Go and Swift, not Python.

   **Remember for the exam**

   | Language | Keyword to define a function |
   |---|---|
   | Python | `def` |
   | JavaScript / PHP | `function` |
   | Go / Swift | `func` |
   | Kotlin | `fun` |
   | C / C++ / Java | no keyword, just `returnType name(...)` |

   - `lambda` makes a small anonymous (nameless) function in Python: `square = lambda x: x * x`.
   - `return` sends a value back; a function with no `return` gives `None`.
   - `pass` is used for an empty function body.

   </blockquote>
   </details>

2. **Which function is used by the for loop in Python?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) couple  
    খ) range  
    গ) excuse  
    ঘ) control

   answer: খ — range  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) range.** A Python `for` loop very often uses the built-in `range()` function to produce a sequence of numbers to loop over.

   A Python `for` loop walks over the items of any *iterable* (something that can give its items one by one, such as a list or a string). When you just want to repeat something a fixed number of times, you need a sequence of numbers. `range()` gives exactly that. It does not build the whole list in memory; it produces the numbers one at a time.

   ```python
   for i in range(5):
       print(i, end=" ")   # 0 1 2 3 4
   ```

   Why the other options are wrong:

   - **couple**, **excuse** and **control** are not built-in Python functions at all. They are distractors.

   **Remember for the exam**

   - Syntax: `range(start, stop, step)`. `start` defaults to 0 and `step` defaults to 1.
   - `stop` is **not included**: `range(5)` gives 0 to 4, `range(2, 10, 3)` gives 2, 5, 8.
   - A negative step counts down: `range(5, 0, -1)` gives 5, 4, 3, 2, 1.
   - `range()` accepts only integers; `range(1.5)` raises a `TypeError`.
   - `len(range(10))` is 10.
   - `enumerate(list)` gives index and value together in a `for` loop.
   - In Python 2, `range()` returned a list and `xrange()` returned a lazy object; Python 3's `range()` is lazy.

   </blockquote>
   </details>

3. **Which keyword is used to define a function in Python?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 52], [Combined Bank Officer (IT) 2026 nipu bhai mcq 73], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) function  
   (b) define  
   (c) def  
   (d) func

   answer: c — def  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) def.** Python uses the keyword `def` to define (create) a function.

   In Python, every function definition starts with the keyword `def` (short for *define*). A **keyword** is a reserved word that has a fixed meaning in the language, so you cannot use it as a variable name. After `def` you write the function name, the parameters in brackets, and a colon. The body of the function is the indented block below it.

   ```python
   def greet(name):
       return "Hello " + name

   print(greet("Rina"))   # Hello Rina
   ```

   Why the other options are wrong:

   - **function** is the keyword JavaScript and PHP use, not Python.
   - **define** is not a keyword in Python (`#define` is a C preprocessor directive).
   - **func** is the keyword in Go and Swift, not Python.

   **Remember for the exam**

   | Language | Keyword to define a function |
   |---|---|
   | Python | `def` |
   | JavaScript / PHP | `function` |
   | Go / Swift | `func` |
   | Kotlin | `fun` |
   | C / C++ / Java | no keyword, just `returnType name(...)` |

   - `lambda` makes a small anonymous (nameless) function in Python: `square = lambda x: x * x`.
   - `return` sends a value back; a function with no `return` gives `None`.
   - `pass` is used for an empty function body.

   </blockquote>
   </details>

4. **To start Python from the command prompt, use the command _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a) execute python  
   b) go python  
   c) python  
   d) run python

   answer: c — python  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) python.** You start the Python interpreter by typing the command `python` at the command prompt (on many systems `python3`, and on Windows also `py`).

   The **interpreter** is the program that reads Python code and runs it line by line. When you type `python` in a terminal or the Windows Command Prompt and press Enter, the interpreter starts in **interactive mode**. It shows the prompt `>>>`, where you can type a statement and see its result at once.

   ```text
   C:\> python
   >>> 2 + 3
   5
   >>> exit()
   ```

   To run a saved program file instead, give the file name: `python myfile.py`.

   Why the other options are wrong:

   - **execute python**, **go python** and **run python** are not real commands. The shell would look for programs named `execute`, `go` or `run`, which do not start Python.

   **Remember for the exam**

   - `>>>` is the primary prompt; `...` is the secondary (continuation) prompt.
   - `exit()` or `quit()` (or Ctrl+D on Linux/macOS, Ctrl+Z then Enter on Windows) leaves the interpreter.
   - `python --version` shows the installed version.
   - Python source files use the `.py` extension; compiled bytecode files use `.pyc`.
   - IDLE is the simple IDE that comes with Python.

   </blockquote>
   </details>

5. **What is the output of the following code?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)], [nipu bhai mcq clouditorg exam]*
   ```python
   print 9//2
   ```
   (a) 4.5  
   (b) 4.0  
   (c) 4  
   (d) Error

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4.** `//` is floor division, so `9 // 2` gives the whole number 4.

   `//` is the **floor division** operator. It divides and then rounds the result *down* to the nearest whole number. When both operands are integers, the result is also an integer, so `9 // 2` = 4.5 rounded down = **4**.

   Note on the code: `print 9//2` (without brackets) is **Python 2** syntax, where `print` is a statement. In Python 2 it prints `4`. In Python 3, `print` is a function, so this exact line gives a `SyntaxError`; the Python 3 form `print(9//2)` prints `4`. The question clearly expects the value of `9//2`, so the standard answer is 4.

   ```python
   print(9 // 2)     # 4    (int // int -> int)
   print(9.0 // 2)   # 4.0  (one float -> float result)
   print(9 / 2)      # 4.5  (true division always gives float in Python 3)
   print(-9 // 2)    # -5   (rounds down, toward minus infinity)
   ```

   Why the other options are wrong:

   - **4.5** is the result of true division `/`, not `//`.
   - **4.0** would appear only if one operand were a float, e.g. `9.0 // 2`.
   - **Error** happens only if you run the Python 2 `print` statement under Python 3; the operator itself is valid.

   **Remember for the exam**

   | Operator | Name | `9 ? 2` gives |
   |---|---|---|
   | `/` | true division | 4.5 |
   | `//` | floor division | 4 |
   | `%` | modulus (remainder) | 1 |
   | `**` | power | 81 |

   - `//` rounds toward minus infinity, so `-9 // 2` is `-5`, not `-4`.

   </blockquote>
   </details>

6. **If List= [1,2,3,4,5] and write List[3] = List[1] then what will be List[3]?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 1  
   b) 3  
   c) 2  
   d) 4

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** `List[1]` is 2, and the statement copies that value into position 3, so `List[3]` becomes 2.

   Python list **indexing** starts at 0. The first item is at index 0, the second at index 1, and so on. So for `List = [1, 2, 3, 4, 5]`:

   | Index | 0 | 1 | 2 | 3 | 4 |
   |---|---|---|---|---|---|
   | Value | 1 | 2 | 3 | 4 | 5 |

   The statement `List[3] = List[1]` works right side first: it reads `List[1]`, which is 2, and stores it at index 3. Lists are **mutable** (they can be changed after creation), so this assignment is allowed.

   ```python
   List = [1, 2, 3, 4, 5]
   List[3] = List[1]
   print(List)      # [1, 2, 3, 2, 5]
   print(List[3])   # 2
   ```

   Why the other options are wrong:

   - **1** is `List[0]`, the first item; you would get it only if indexing started at 1.
   - **3** is `List[2]`.
   - **4** is the old value of `List[3]` before the assignment.

   **Remember for the exam**

   - Negative indexes count from the end: `List[-1]` is 5.
   - Slicing `List[1:3]` gives `[2, 3]` (end index not included).
   - An index past the end, like `List[5]`, raises `IndexError`.
   - Lists are mutable; tuples and strings are immutable, so `t[0] = 9` on a tuple raises `TypeError`.

   </blockquote>
   </details>

7. **In programming language DRY principle makes the code.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) reusable  
   b) loop forever  
   c) repetitive  
   d) complex

   answer: a — reusable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) reusable.** DRY means *Don't Repeat Yourself*. Following it, you write a piece of logic once and reuse it, so the code becomes reusable and easy to maintain.

   The DRY principle was named by Andy Hunt and Dave Thomas in the book *The Pragmatic Programmer*. Its idea is that every piece of knowledge or logic should live in **one** place in a program. If the same calculation is copied in five places, a bug fix must be made five times, and one copy is easily forgotten. Instead, you put that logic into a function, class, module or constant and call it wherever it is needed.

   ```python
   def area(r):            # written once
       return 3.1416 * r * r

   print(area(2))          # reused
   print(area(5))          # reused again
   ```

   Why the other options are wrong:

   - **loop forever** describes an infinite loop, which has nothing to do with DRY.
   - **repetitive** is the exact opposite of what DRY aims for.
   - **complex** is wrong too; DRY usually makes code simpler and shorter.

   **Remember for the exam**

   - The opposite of DRY is jokingly called **WET**: "Write Everything Twice" or "We Enjoy Typing".
   - Tools that support DRY: functions, loops, classes, inheritance, modules and libraries.
   - Related principles: **KISS** (Keep It Simple, Stupid), **YAGNI** (You Aren't Gonna Need It), and the **SOLID** principles of object-oriented design.
   - Benefits of DRY: less code, fewer bugs, easier maintenance, one place to change.

   </blockquote>
   </details>

8. **Which following code syntax shows a valid use of curly braces ‘{}’ in python?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   a) A={'one':1, 'two':2}  
   b) if(A>5) {print("Hello")}  
   c) A= {range(6)}  
   d) B={A=5}

   answer: a — A={'one':1, 'two':2}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) `A={'one':1, 'two':2}`.** In Python, curly braces create a **dictionary** (key:value pairs) or a **set**; this line builds a valid dictionary.

   A **dictionary** stores data as `key: value` pairs inside `{}`, with commas between pairs. Here the key `'one'` maps to 1 and `'two'` maps to 2, so `A['two']` gives 2. Python does **not** use braces to mark a block of code like C or Java does. It uses indentation (spaces at the start of a line) for that.

   ```python
   A = {'one': 1, 'two': 2}
   print(type(A))   # <class 'dict'>
   print(A['two'])  # 2
   ```

   Why the other options are wrong:

   - **(b)** `if(A>5) {print("Hello")}` is C/Java style. Python gives a `SyntaxError`; it needs `if A > 5:` followed by an indented line.
   - **(c)** `A= {range(6)}` actually runs, but it is not a useful brace use: it makes a **set** holding one `range` object, not the numbers 0 to 5. The intended valid example is (a).
   - **(d)** `B={A=5}` is a `SyntaxError`; an assignment `=` cannot sit inside braces. A dict needs `:` between key and value.

   **Remember for the exam**

   | Literal | Type |
   |---|---|
   | `{}` | empty **dict** (not a set) |
   | `set()` | empty set |
   | `{1, 2, 3}` | set |
   | `{'a': 1}` | dict |
   | `[1, 2]` | list |
   | `(1, 2)` | tuple |

   - Dictionary keys must be immutable (string, number, tuple) and unique.
   - Braces also appear in f-strings: `f"{name}"`.

   </blockquote>
   </details>

9. **Which of the following languages causes ‘Indentation Errors’ for not using tabs properly?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 180 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*  
   a) JavaScript  
   b) Python  
   c) Java  
   d) Ruby

   answer: b — Python  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Python.** Python uses indentation to mark code blocks, so wrong or mixed tabs and spaces cause an `IndentationError`.

   **Indentation** means the spaces or tabs at the start of a line. Most languages use braces `{}` or keywords like `end` to show where a block (the body of an `if`, a loop or a function) starts and stops; their indentation is only for human readability. Python is different: the indentation **is** the block. All lines in the same block must be indented by the same amount. If one line is indented wrongly, or tabs and spaces are mixed, Python cannot tell which block the line belongs to and stops with an error.

   ```python
   def f():
   	x = 1          # indented with a tab
           return x   # indented with spaces
   # TabError: inconsistent use of tabs and spaces in indentation
   ```

   `TabError` is a special kind of `IndentationError`.

   Why the other options are wrong:

   - **JavaScript** and **Java** use curly braces `{}` for blocks, so indentation never causes an error.
   - **Ruby** ends blocks with the keyword `end`; its indentation is only style.

   **Remember for the exam**

   - PEP 8 (Python's style guide) recommends **4 spaces** per indentation level.
   - Common errors: `IndentationError: expected an indented block`, `IndentationError: unexpected indent`, `TabError`.
   - Other languages where indentation matters: Haskell, F#, YAML, and Makefiles (recipe lines must start with a tab).

   </blockquote>
   </details>

10. **What is the output of following code? print 9//2** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) 4  
   B) 4.0  
   C) 4.5  
   D) Error

   answer: A — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) 4.** `//` is floor division, so `9 // 2` gives the whole number 4.

   `//` is the **floor division** operator. It divides and then rounds the result *down* to the nearest whole number. When both operands are integers, the result is also an integer, so `9 // 2` = 4.5 rounded down = **4**.

   Note on the code: `print 9//2` (without brackets) is **Python 2** syntax, where `print` is a statement. In Python 2 it prints `4`. In Python 3, `print` is a function, so this exact line gives a `SyntaxError`; the Python 3 form `print(9//2)` prints `4`. The question clearly expects the value of `9//2`, so the standard answer is 4.

   ```python
   print(9 // 2)     # 4    (int // int -> int)
   print(9.0 // 2)   # 4.0  (one float -> float result)
   print(9 / 2)      # 4.5  (true division always gives float in Python 3)
   print(-9 // 2)    # -5   (rounds down, toward minus infinity)
   ```

   Why the other options are wrong:

   - **4.5** is the result of true division `/`, not `//`.
   - **4.0** would appear only if one operand were a float, e.g. `9.0 // 2`.
   - **Error** happens only if you run the Python 2 `print` statement under Python 3; the operator itself is valid.

   **Remember for the exam**

   | Operator | Name | `9 ? 2` gives |
   |---|---|---|
   | `/` | true division | 4.5 |
   | `//` | floor division | 4 |
   | `%` | modulus (remainder) | 1 |
   | `**` | power | 81 |

   - `//` rounds toward minus infinity, so `-9 // 2` is `-5`, not `-4`.

   </blockquote>
   </details>

11. **What are the values of the following expressions? 2** (3**2), (2**3) **2, 2**3**2** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) 64, 512, 64  
   B) 64, 64, 64  
   C) 512, 512, 512  
   D) 512, 64, 512

   answer: D — 512, 64, 512  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) 512, 64, 512.** The power operator `**` groups from **right to left**, so `2**3**2` means `2**(3**2)`.

   `**` raises a number to a power: `2**3` is 2 x 2 x 2 = 8. Most operators, like `-` and `/`, are **left-associative**: when two of them appear in a row, the left one is done first. `**` is the exception. It is **right-associative**, which matches the math rule that $2^{3^2} = 2^{(3^2)}$.

   Step by step:

   - `2 ** (3 ** 2)` = `2 ** 9` = **512**
   - `(2 ** 3) ** 2` = `8 ** 2` = **64** (the brackets force the left part first)
   - `2 ** 3 ** 2` = right to left = `2 ** (3 ** 2)` = `2 ** 9` = **512**

   ```python
   print(2 ** (3 ** 2), (2 ** 3) ** 2, 2 ** 3 ** 2)   # 512 64 512
   ```

   Why the other options are wrong:

   - **A) 64, 512, 64** swaps the values; it would be true only if `**` were left-associative and the first two were swapped.
   - **B) 64, 64, 64** treats all three as `(2**3)**2`.
   - **C) 512, 512, 512** forgets that the brackets in `(2**3)**2` force 8 squared = 64.

   **Remember for the exam**

   - `**` has higher precedence than unary minus on its left: `-2 ** 2` is `-(2**2)` = **-4**.
   - `2 ** -1` is `0.5` (a float).
   - `pow(2, 3)` is the same as `2 ** 3`; `pow(2, 3, 5)` gives `(2**3) % 5` = 3.
   - Precedence order (high to low): `()`, `**`, unary `+ - ~`, `* / // %`, `+ -`, comparisons, `not`, `and`, `or`.

   </blockquote>
   </details>

12. **What is the output of the code shown?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*
   ```python
   '%(qty)d more %(food)s' % {'qty': 1, 'food': 'spam'}
   ```

   (a) Error  
   (b) 1 more spam  
   (c) No output  
   (d) 1 more foods

   answer: b — 1 more spam  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1 more spam.** The `%` operator with a dictionary fills each `%(key)` placeholder with the value stored under that key.

   This is Python's old **printf-style** string formatting. Normally `%` takes a tuple of values in order, as in `'%d apples' % (3,)`. But if the right side is a **dictionary** (a set of `key: value` pairs), each placeholder can name its key inside brackets: `%(key)` followed by a type letter.

   - `%(qty)d` looks up key `qty` and formats its value 1 as an integer (`d` = decimal integer).
   - `%(food)s` looks up key `food` and formats `'spam'` as a string (`s` = string).

   ```python
   s = '%(qty)d more %(food)s' % {'qty': 1, 'food': 'spam'}
   print(s)   # 1 more spam
   ```

   (In the interactive shell the expression is shown as `'1 more spam'` with quotes; the text is the same.)

   Why the other options are wrong:

   - **(a) Error** would happen only if a key were missing (`KeyError`) or a type did not match; here both keys exist.
   - **(c) No output** is wrong because the expression produces a string.
   - **(d) 1 more foods** confuses the key name `food` with its value `'spam'`.

   **Remember for the exam**

   | Specifier | Meaning |
   |---|---|
   | `%s` | string |
   | `%d` / `%i` | integer |
   | `%f` | float (`%.2f` gives 2 decimals) |
   | `%x` | hexadecimal |
   | `%%` | a literal `%` sign |

   - Newer ways to do the same: `'{} more {}'.format(1, 'spam')` and the f-string `f"{qty} more {food}"`.

   </blockquote>
   </details>

13. **What is the output of the following Python code?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017]*
   ```python
   print(9 // 2)
   ```

   (a) 4  
   (b) 4.0  
   (c) 4.5  
   (d) Error

   answer: a — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 4.** `//` is floor division; with two integers it returns the integer 4.

   `//` divides and then rounds the result *down* to the nearest whole number. When both operands are integers, the result is an `int`, so `9 // 2` = 4.5 rounded down = **4**. Some books mark 4.0, but that is wrong: a float result appears only when at least one operand is a float.

   ```python
   print(9 // 2)     # 4
   print(9.0 // 2)   # 4.0
   print(9 / 2)      # 4.5
   print(-9 // 2)    # -5  (rounds down toward minus infinity)
   ```

   Why the other options are wrong:

   - **(b) 4.0** needs a float operand, such as `9.0 // 2` or `9 // 2.0`.
   - **(c) 4.5** is the result of true division `/`.
   - **(d) Error** is wrong; `print(9 // 2)` is valid Python 3 code.

   **Remember for the exam**

   | Expression | Result |
   |---|---|
   | `9 / 2` | 4.5 |
   | `9 // 2` | 4 |
   | `9 % 2` | 1 |
   | `9 ** 2` | 81 |
   | `divmod(9, 2)` | (4, 1) |

   - In Python 3, `/` always gives a float, even `4 / 2` = `2.0`.
   - In Python 2, `/` between two integers already did floor division (`9 / 2` = 4).

   </blockquote>
   </details>

14. **Which of these is not a core data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 314], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017]*  
   A) Lists  
   B) Dictionary  
   C) Class  
   D) Tuples+95

   answer: C — Class  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Class.** Lists, dictionaries and tuples are built-in (core) data types of Python; a class is a user-defined blueprint, not a core data type.

   A **core data type** (built-in type) is one that the Python language gives you ready-made, with its own literal syntax. You can write a list as `[1, 2]`, a tuple as `(1, 2)` and a dictionary as `{'a': 1}` without defining anything. A **class**, on the other hand, is something *you* write with the `class` keyword to create your **own** new type. So a class is a tool for making types, not one of the core types.

   ```python
   print(type([1, 2]))     # <class 'list'>
   print(type((1, 2)))     # <class 'tuple'>
   print(type({'a': 1}))   # <class 'dict'>

   class Student:          # a user-defined type
       pass
   ```

   Why the other options are wrong:

   - **A) Lists** are a built-in, mutable, ordered sequence type.
   - **B) Dictionary** is the built-in mapping type (key-value pairs).
   - **D) Tuples** are a built-in, immutable, ordered sequence type. (The "+95" after the option is a printing error.)

   **Remember for the exam**

   | Category | Built-in types |
   |---|---|
   | Numeric | `int`, `float`, `complex` |
   | Sequence | `str`, `list`, `tuple`, `range` |
   | Mapping | `dict` |
   | Set | `set`, `frozenset` |
   | Boolean | `bool` |
   | None | `NoneType` |

   - Mutable: list, dict, set. Immutable: int, float, str, tuple, frozenset.

   </blockquote>
   </details>

15. **Which of the following function converts a string into float in Python?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017], [nipu bhai mcq clouditorg exam]*  
   A) int (x [, base])  
   B) float(x)  
   C) long (x [, base])  
   D) str(x)

   answer: B — float(x)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) float(x).** The built-in `float()` function converts a string (or a number) into a floating-point number.

   A **floating-point number** (float) is a number with a decimal part, such as 3.14. Data read from `input()` or from a file is always a **string**, so you must convert it before doing arithmetic. This conversion is called **type casting**. `float("3.14")` returns the number `3.14`. If the string is not a valid number, Python raises a `ValueError`.

   ```python
   x = float("3.14")
   print(x + 1)          # 4.14
   print(float("10"))    # 10.0
   print(float("abc"))   # ValueError
   ```

   Why the other options are wrong:

   - **A) int(x [, base])** converts to an **integer**, e.g. `int("101", 2)` = 5. `int("3.14")` even raises a `ValueError`.
   - **C) long(x [, base])** made a long integer in **Python 2** only; Python 3 has no `long`.
   - **D) str(x)** goes the other way: it converts a value **into** a string.

   **Remember for the exam**

   | Function | Converts to |
   |---|---|
   | `int(x, base)` | integer |
   | `float(x)` | float |
   | `complex(r, i)` | complex number |
   | `str(x)` | string |
   | `list(x)`, `tuple(x)`, `set(x)` | list, tuple, set |
   | `chr(n)` / `ord(c)` | character from code / code from character |
   | `hex(n)`, `oct(n)`, `bin(n)` | hex, octal, binary string |

   </blockquote>
   </details>

## Mobile & Android Development (8)

1. **আইওএস (IOS) মোবাইল অপারেটিং সিস্টেমটি কোন প্রতিষ্ঠান বাজারজাত করে?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*  
   (a) অ্যাপেল  
   (b) গুগল  
   (c) মাইক্রোসফট  
   (d) আইবিএম

   answer: a — অ্যাপেল  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Apple.** iOS is the mobile operating system made and sold by Apple for its iPhone.

   An **operating system** (OS) is the main software that runs a device and lets apps use its hardware. Apple first released this OS in 2007 with the first iPhone, under the name *iPhone OS*. It was renamed **iOS** in 2010. iOS is closed source and runs only on Apple's own hardware. It is based on Darwin, the same Unix-like core used by macOS.

   Why the other options are wrong:

   - **(b) Google** makes **Android**, the main rival of iOS.
   - **(c) Microsoft** made **Windows Phone / Windows Mobile**, now discontinued.
   - **(d) IBM** does not make a smartphone OS.

   **Remember for the exam**

   | Mobile OS | Company |
   |---|---|
   | iOS | Apple |
   | Android | Google (Open Handset Alliance) |
   | Windows Phone | Microsoft |
   | Symbian | Nokia / Symbian Ltd. |
   | BlackBerry OS | BlackBerry (RIM) |
   | Tizen | Samsung / Linux Foundation |
   | HarmonyOS | Huawei |

   - iOS apps are written in **Swift** or **Objective-C**, built in **Xcode**, sold on the **App Store**, and packed as `.ipa` files.
   - Since 2019 iPads run **iPadOS**, a branch of iOS.

   </blockquote>
   </details>

2. **What is the API level of Android version 11?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 926]*  
   (a) 24  
   (b) 25  
   (c) 31  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** Android 11 has API level **30**, which is not among the printed numbers.

   An **API level** is a whole number that identifies the set of programming interfaces (the framework API) a given Android version offers to apps. Developers use it in settings like `minSdkVersion` and `targetSdkVersion` to say which Android versions their app supports. Every new Android release raises the API level by one or more.

   Why the other options are wrong:

   - **(a) 24** is Android 7.0 Nougat.
   - **(b) 25** is Android 7.1 Nougat.
   - **(c) 31** is Android 12.

   **Remember for the exam**

   | Version | Public name | API level |
   |---|---|---|
   | 7.0 / 7.1 | Nougat | 24 / 25 |
   | 8.0 / 8.1 | Oreo | 26 / 27 |
   | 9 | Pie | 28 |
   | 10 | (Q) | 29 |
   | 11 | (R) | **30** |
   | 12 / 12L | (S) | 31 / 32 |
   | 13 | (T) | 33 |
   | 14 | (U) | 34 |

   - Android 10 was the first version released without a public dessert name.
   - API level 1 was Android 1.0 (2008).

   </blockquote>
   </details>

3. **What is the Internal Codename of Android version 8.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 926]*  
   (a) Red Velvet Cake  
   (b) Oatmeal Cookie  
   (c) Snow Cone  
   (d) Jelly Bean

   answer: b — Oatmeal Cookie  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Oatmeal Cookie.** Android 8.0 was sold as **Oreo**, but Google's internal codename for it was **Oatmeal Cookie**.

   Google gives every Android version an **internal codename** used by its engineers while the version is built. Up to Android 9 the public name was a dessert too, but it was often different from the internal one. For Android 8.0 the public name was *Oreo* and the internal codename was *Oatmeal Cookie* (Android 8.1 shared the same codename).

   Why the other options are wrong:

   - **(a) Red Velvet Cake** is the internal codename of **Android 11**.
   - **(c) Snow Cone** is the internal codename of **Android 12**.
   - **(d) Jelly Bean** is the public name of **Android 4.1 to 4.3**.

   **Remember for the exam**

   | Version | Public name | Internal codename |
   |---|---|---|
   | 7.x | Nougat | New York Cheesecake |
   | 8.x | Oreo | Oatmeal Cookie |
   | 9 | Pie | Pistachio Ice Cream |
   | 10 | (none) | Quince Tart |
   | 11 | (none) | Red Velvet Cake |
   | 12 | (none) | Snow Cone |
   | 13 | (none) | Tiramisu |
   | 14 | (none) | Upside Down Cake |

   - Older public names in order: Cupcake (1.5), Donut, Eclair, Froyo, Gingerbread, Honeycomb, Ice Cream Sandwich, Jelly Bean, KitKat, Lollipop, Marshmallow.

   </blockquote>
   </details>

4. **Which language was used to build Android Operating System?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*  
   a) Java  
   b) Python  
   c) Kotlin  
   d) Android is not an operating system

   answer: a — Java  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Java.** The upper layers of Android (the application framework and system apps) are written mainly in Java, so Java is the standard answer. The lower layers are in C and C++.

   Android is an **operating system** built as a stack of layers. Each layer uses the services of the layer below it:

   ![Android architecture as five layers: Applications, Application Framework, Android Runtime, Platform Libraries and Linux Kernel](images/programming-languages-android-architecture-layers.webp)
   *Figure: Layers of the Android architecture. Source: GeeksforGeeks.*

   - **Linux Kernel** (bottom): drivers, memory and process management. Written in C.
   - **Platform Libraries**: SQLite, OpenGL, media and graphics libraries. Mostly C/C++.
   - **Android Runtime (ART)**: runs app code compiled to bytecode.
   - **Application Framework**: Activity Manager, Notification Manager and so on. Written in Java.
   - **Applications** (top): apps, written in Java or Kotlin.

   So the parts a developer sees are Java-based, which is why exam keys give Java. A stricter answer would be "Java, C and C++".

   Why the other options are wrong:

   - **(b) Python** is not used to build Android itself.
   - **(c) Kotlin** became Google's preferred language for **app** development in 2019, but the OS was built long before that.
   - **(d)** is false: Android **is** an operating system.

   **Remember for the exam**

   - Android is based on a modified **Linux kernel** and is developed by Google with the Open Handset Alliance.
   - Apps are packaged as `.apk` (or `.aab` for Play Store upload).
   - Official IDE: **Android Studio**. Old runtime: **Dalvik VM**; since Android 5.0: **ART**.

   </blockquote>
   </details>

5. **Which of the following program helps you to learn Android programming?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) C  
   B) SQL  
   C) Java  
   D) HTML

   answer: C — Java  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Java.** Java is the classic language for writing Android apps.

   Android **apps** were traditionally written in **Java**. Google's official tools (Android Studio and the Android SDK, the *Software Development Kit*) are built around Java, and the Android framework itself is written in Java. So learning Java is the classic first step for Android programming. Since 2019 Google prefers **Kotlin**, a modern language that runs on the same platform and works together with Java code.

   ```java
   public class MainActivity extends AppCompatActivity {
       @Override
       protected void onCreate(Bundle savedInstanceState) {
           super.onCreate(savedInstanceState);
           setContentView(R.layout.activity_main);
       }
   }
   ```

   Why the other options are wrong:

   - **A) C** can be used only for low-level native parts through the NDK, not for normal app development.
   - **B) SQL** is a query language for databases (Android uses SQLite inside apps), not an app language.
   - **D) HTML** is a markup language for web pages, not a programming language for Android apps.

   **Remember for the exam**

   - Official Android languages: **Java**, **Kotlin** (preferred since 2019), and C/C++ through the NDK (Native Development Kit).
   - Official IDE: **Android Studio** (it replaced Eclipse with the ADT plugin).
   - Screen layouts are written in **XML** files.
   - Android's local database is **SQLite**.
   - Apps are packaged as **.apk** files; iOS apps use **Swift** / Objective-C and **.ipa** files.

   </blockquote>
   </details>

6. **Which of the following programming language helps you to learn Android programming?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   A) C  
   B) SQL  
   C) Java  
   D) Python

   answer: C — Java  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Java.** Java is the classic language for writing Android apps.

   Android **apps** were traditionally written in **Java**. Google's official tools (Android Studio and the Android SDK, the *Software Development Kit*) are built around Java, and the Android framework itself is written in Java. So learning Java is the classic first step for Android programming. Since 2019 Google prefers **Kotlin**, a modern language that runs on the same platform and works together with Java code.

   ```java
   public class MainActivity extends AppCompatActivity {
       @Override
       protected void onCreate(Bundle savedInstanceState) {
           super.onCreate(savedInstanceState);
           setContentView(R.layout.activity_main);
       }
   }
   ```

   Why the other options are wrong:

   - **A) C** is used only for native parts through the NDK, not for normal app development.
   - **B) SQL** is a database query language, not an app language.
   - **D) Python** is not an official Android language; it needs third-party tools such as Kivy, so it is not the standard way to learn Android programming.

   **Remember for the exam**

   - Official Android languages: **Java**, **Kotlin** (preferred since 2019), and C/C++ through the NDK (Native Development Kit).
   - Official IDE: **Android Studio** (it replaced Eclipse with the ADT plugin).
   - Screen layouts are written in **XML** files.
   - Android's local database is **SQLite**.
   - Apps are packaged as **.apk** files; iOS apps use **Swift** / Objective-C and **.ipa** files.

   </blockquote>
   </details>

7. **What smart phones are compatible of .apk file?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Microsoft  
   B) IOS  
   C) Symbian  
   D) Android

   answer: D — Android  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Android.** `.apk` files are Android app packages, so only Android phones can install them.

   **APK** stands for **Android Package** (Android application package). It is the file format Android uses to distribute and install apps. An `.apk` file is really a ZIP archive. It holds the app's compiled code (`.dex` files that run on the Android Runtime), resources such as images and layouts, and the `AndroidManifest.xml` file that describes the app. Only Android can open and install it.

   Why the other options are wrong:

   - **A) Microsoft** (Windows Phone) used `.xap` and `.appx` packages.
   - **B) iOS** uses `.ipa` packages.
   - **C) Symbian** used `.sis` / `.sisx` packages.

   **Remember for the exam**

   | Platform | App package format |
   |---|---|
   | Android | `.apk` (and `.aab` for Play Store upload) |
   | iOS | `.ipa` |
   | Symbian | `.sis` / `.sisx` |
   | Windows Phone | `.xap` / `.appx` |
   | BlackBerry | `.cod` |
   | Windows desktop | `.exe` / `.msi` |

   - Installing an APK from outside the Play Store is called **sideloading**.

   </blockquote>
   </details>

8. **Which smartphone operating system is compatible with .apk files?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   (a) Microsoft  
   (b) Symbian  
   (c) iOS  
   (d) Android

   answer: d — Android  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Android.** `.apk` files are Android app packages, so only Android can install them.

   **APK** stands for **Android Package** (Android application package). It is the file format Android uses to distribute and install apps. An `.apk` file is really a ZIP archive. It holds the app's compiled code (`.dex` files that run on the Android Runtime), resources such as images and layouts, and the `AndroidManifest.xml` file that describes the app. Only Android can open and install it.

   Why the other options are wrong:

   - **(a) Microsoft** (Windows Phone) used `.xap` and `.appx` packages.
   - **(b) Symbian** used `.sis` / `.sisx` packages.
   - **(c) iOS** uses `.ipa` packages.

   **Remember for the exam**

   | Platform | App package format |
   |---|---|
   | Android | `.apk` (and `.aab` for Play Store upload) |
   | iOS | `.ipa` |
   | Symbian | `.sis` / `.sisx` |
   | Windows Phone | `.xap` / `.appx` |
   | BlackBerry | `.cod` |
   | Windows desktop | `.exe` / `.msi` |

   - Installing an APK from outside the Play Store is called **sideloading**.

   </blockquote>
   </details>

## Visual Basic & .NET (7)

1. **.NET can be used in the following-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) Development of Desktop Applications  
   (b) Development of Micro services and containers  
   (c) Development of Cloud Applications  
   (d) All of the above statements are true

   answer: d — All of the above statements are true  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above statements are true.** .NET is a general-purpose development platform, so it is used for desktop apps, microservices and containers, and cloud apps alike.

   **.NET** is Microsoft's software development platform. It gives you a runtime (the **CLR**, *Common Language Runtime*, which runs and manages your program), a very large class library, and languages such as C#, F# and VB.NET. Because one platform covers many kinds of apps, the same C# skills work everywhere:

   - **Desktop apps**: Windows Forms, WPF, and cross-platform .NET MAUI.
   - **Web and cloud apps**: ASP.NET Core, often hosted on Microsoft Azure.
   - **Microservices and containers**: small ASP.NET Core services packed in Docker images.
   - Also mobile apps (MAUI, formerly Xamarin), games (Unity uses C#), and IoT.

   Why the other options alone are not enough:

   - **(a)**, **(b)** and **(c)** are each true, but each one gives only part of the picture. Since all three are correct, "All of the above" is the best answer.

   **Remember for the exam**

   - .NET Framework (2002) ran on Windows only. **.NET Core** (2016) is cross-platform and open source; from version 5 (2020) it is simply called **.NET**.
   - **CLR** runs code; **CTS** (Common Type System) and **CLS** (Common Language Specification) let languages work together.
   - Source code compiles to **MSIL/CIL** (intermediate language); the **JIT** compiler turns it into machine code at run time.
   - Compiled units are called **assemblies** (`.dll` or `.exe`); shared ones live in the **GAC** (Global Assembly Cache).

   </blockquote>
   </details>

2. **Microsoft .NET is ________** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) Open Source  
   B) Closed Source  
   C) Browser  
   D) None of these

   answer: A — Open Source  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Open Source.** Modern Microsoft .NET is open source: Microsoft released .NET Core under the MIT license in 2014, and it is developed in public on GitHub.

   **Open source** software has source code that anyone can read, change and share under a free license. **Closed source** (proprietary) software keeps its code private. The original **.NET Framework** (2002) for Windows was proprietary. In November 2014 Microsoft announced **.NET Core**, a cross-platform, open-source rewrite under the MIT license, and gave it to the **.NET Foundation**. Today's .NET (version 5 and later) continues that open project, so the standard answer is open source.

   Why the other options are wrong:

   - **B) Closed Source** describes only the old .NET Framework; the current platform is open.
   - **C) Browser** is wrong because .NET is a development platform, not a web browser.
   - **D) None of these** is wrong because A is correct.

   **Remember for the exam**

   | Version | Year | Platforms | Source |
   |---|---|---|---|
   | .NET Framework | 2002 | Windows only | proprietary (reference source viewable) |
   | .NET Core | 2016 | Windows, Linux, macOS | open source (MIT) |
   | .NET 5 and later | 2020 onward | cross-platform | open source (MIT) |
   | Mono | 2004 | cross-platform | open source |

   - The **.NET Foundation** (2014) is the independent body that hosts the open-source .NET projects.

   </blockquote>
   </details>

3. **The reference library of Visual Basic books is called ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. MSDN library  
   b. Help library  
   c. Contents  
   d. Topic pane

   answer: a — MSDN library  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. MSDN library.** The Visual Basic reference books and documentation are provided inside the **MSDN Library**.

   **MSDN** stands for **Microsoft Developer Network**. The MSDN Library is Microsoft's big collection of technical documentation for developers. In Visual Basic 6 and Visual Studio, the complete VB documentation set (the Programmer's Guide, the Language Reference, the controls reference and the "Books" section with full Visual Basic books) was installed as part of the MSDN Library and opened through its Help viewer. Today the same documentation lives online at **Microsoft Learn** (learn.microsoft.com), which replaced MSDN.

   Why the other options are wrong:

   - **b. Help library** is a general phrase, not the name of the VB reference collection. (The Visual Studio 2010 help viewer was called "Help Library Manager", but it still showed MSDN content.)
   - **c. Contents** is only one tab of the Help window, listing topics.
   - **d. Topic pane** is the part of the Help window that shows the selected topic's text.

   **Remember for the exam**

   - **MSDN** = Microsoft Developer Network; **TechNet** was the matching site for IT professionals.
   - The Help window has the **Contents**, **Index** and **Search** tabs, plus the **topic pane**.
   - Pressing **F1** in the Visual Basic IDE opens context-sensitive help for the selected item.

   </blockquote>
   </details>

4. **A variable declared inside a method is called ________.** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Static variable  
   b. Local variable  
   c. Private variable  
   d. Serial variable

   answer: b — Local variable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. Local variable.** A variable declared inside a method (function) is called a local variable, because it can be used only locally, inside that method.

   The **scope** of a variable is the part of the program where its name can be used. A **local variable** is created when the method starts running and is destroyed when the method ends, so it cannot be seen from outside.

   ```vb
   Sub ShowTotal()
       Dim total As Integer = 10   ' local variable
       Console.WriteLine(total)
   End Sub
   ' total cannot be used here
   ```

   Why the other options are wrong:

   - **a. Static variable**: a variable declared with `Static` (VB) or `static` (C#/Java). In VB a `Static` local keeps its value between calls, but plain "declared inside a method" does not make a variable static.
   - **c. Private variable**: `Private` is an access modifier used for members declared at **class or module level**, not inside a method.
   - **d. Serial variable** is not a real term.

   **Remember for the exam**

   | Variable kind | Declared | Lifetime |
   |---|---|---|
   | Local | inside a method or block | while the method runs |
   | Instance (field) | in a class, outside methods | as long as the object lives |
   | Static / Shared | in a class with `static` / `Shared` | the whole program run |
   | Global / Public module | module level with `Public` | the whole program run |

   - Method **parameters** are also local to that method.
   - In VB, `Dim` inside a procedure makes a local variable.

   </blockquote>
   </details>

5. **Which of the method is used to display the form as model in VB.NET platform?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. showdialog()  
   b. activate()  
   c. loaddialog()  
   d. show()

   answer: a — showdialog()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. ShowDialog().** `ShowDialog()` shows a form as a **modal** dialog box. (The question's "model" means *modal*.)

   A **modal** form is one that blocks the rest of the application until the user closes it. The code after `ShowDialog()` does not run until the form is closed. A typical example is an "Open File" or "Are you sure?" box. `ShowDialog()` also returns a **DialogResult** value (such as `OK` or `Cancel`) that tells you which button the user pressed.

   ```vb
   Dim f As New Form2()
   If f.ShowDialog() = DialogResult.OK Then
       MessageBox.Show("User pressed OK")
   End If
   ```

   A **modeless** form, shown with `Show()`, lets the user keep working in other windows while it stays open.

   Why the other options are wrong:

   - **b. activate()** only brings an already-open form to the front and gives it focus.
   - **c. loaddialog()** is not a method of a Windows Forms form.
   - **d. show()** opens the form **modeless**, not modal.

   **Remember for the exam**

   | Method | Effect |
   |---|---|
   | `Show()` | modeless; code continues at once |
   | `ShowDialog()` | modal; waits and returns a `DialogResult` |
   | `Hide()` | hides the form but keeps it in memory |
   | `Close()` | closes the form |
   | `Activate()` | brings the form to the front |

   - `MessageBox.Show()` is always modal.
   - In VB6 the same thing was written `Form1.Show vbModal`.

   </blockquote>
   </details>

6. **The tool provided with .NET framework register assemblies for use by COM is ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Regasm  
   b. Regsvr32  
   c. ILDASM  
   d. Regedit

   answer: a — Regasm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Regasm.** `Regasm.exe` (the Assembly Registration Tool) registers a .NET assembly so that COM clients can use its classes.

   **COM** (Component Object Model) is Microsoft's older technology that lets software parts written in different languages talk to each other, for example a VB6 program or a VBScript using a component. COM finds components through entries in the Windows **registry** (the central settings database of Windows). A .NET **assembly** (a compiled `.dll` or `.exe`) has no such entries by default. `Regasm.exe` reads the assembly's metadata and writes the needed registry entries, so any COM client can create the .NET class as if it were a normal COM class.

   ```console
   regasm MyLibrary.dll /tlb:MyLibrary.tlb
   ```

   The `/tlb` option also creates a type library, and `/u` unregisters.

   Why the other options are wrong:

   - **b. Regsvr32** registers **native** COM DLLs and ActiveX controls, not .NET assemblies.
   - **c. ILDASM** is the IL Disassembler; it shows the MSIL code and metadata inside an assembly.
   - **d. Regedit** is the Registry Editor for viewing and editing the registry by hand.

   **Remember for the exam**

   | Tool | Job |
   |---|---|
   | `regasm.exe` | register a .NET assembly for COM |
   | `tlbexp.exe` | export a type library from an assembly |
   | `tlbimp.exe` | import a COM type library into a .NET assembly |
   | `gacutil.exe` | install an assembly into the Global Assembly Cache |
   | `sn.exe` | create a strong-name key |
   | `ildasm.exe` / `ilasm.exe` | disassemble / assemble MSIL |
   | `ngen.exe` | precompile to native code |

   </blockquote>
   </details>

7. **Find any errors in the following BankAccount constructor in C#.NET public int BankAccount(){ balance=0; }** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*  
   a. Name  
   b. Formal parameters  
   c. Return type  
   d. None

   answer: c — Return type  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Return type.** A C# constructor must have **no return type**, not even `void`, so `public int BankAccount()` is wrong because of the `int`.

   A **constructor** is a special method that runs automatically when an object is created with `new`. Its job is to set the starting values of the object's fields. C# recognises a constructor by two rules: its name is **the same as the class name**, and it has **no return type**. Here the name `BankAccount` is fine and the empty parameter list is fine. But because `int` is written before the name, the compiler treats it as an ordinary method named `BankAccount` that must return an `int`. A method may not have the same name as its enclosing class, so the compiler reports an error, and the method also never returns a value.

   Corrected version:

   ```csharp
   public class BankAccount
   {
       private int balance;

       public BankAccount()   // no return type
       {
           balance = 0;
       }
   }
   ```

   Why the other options are wrong:

   - **a. Name** is correct, since it matches the class name `BankAccount`.
   - **b. Formal parameters**: an empty list `()` is allowed; it makes a parameterless (default) constructor.
   - **d. None** is wrong because there is an error.

   **Remember for the exam**

   - Constructors can be overloaded (several constructors with different parameters).
   - A **static constructor** has no access modifier and no parameters, and runs once per class.
   - If you write no constructor, C# adds a default parameterless one.
   - `this(...)` calls another constructor of the same class; `base(...)` calls the parent class constructor.
   - C# also has a finalizer (destructor) written `~BankAccount()`.

   </blockquote>
   </details>

## Language Classification & Translators (2)

1. **What is the full form of IDE in programming?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Integrated Development Environment  
   (b) Internet Development Environment  
   (c) Internal Design Engine  
   (d) Integrated Data Execution

   answer: a — Integrated Development Environment  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Integrated Development Environment.** An IDE is one program that puts all the main tools a programmer needs into a single window.

   **Why it is right:** Without an IDE, a programmer writes code in a text editor, then runs a separate compiler, then a separate debugger. An IDE *integrates* (joins) these tools into one *development environment* (workspace). A typical IDE has:

   - **Source code editor** - where you type code, with syntax highlighting (colours for keywords) and auto-completion.
   - **Compiler or interpreter** - turns your code into something the computer can run. A *compiler* translates the whole program at once; an *interpreter* runs it line by line.
   - **Debugger** - lets you stop the program at a line (a *breakpoint*) and inspect variables to find bugs.
   - **Build and run tools** - one click to build and run the project.

   **Why the other options are wrong:**

   - (b) Internet Development Environment - an IDE has nothing to do with the Internet; many IDEs work fully offline.
   - (c) Internal Design Engine - not a real expansion of IDE.
   - (d) Integrated Data Execution - not a real term; an IDE is for developing code, not "executing data".

   **Remember for the exam:**

   | IDE | Main language(s) |
   |---|---|
   | Eclipse, IntelliJ IDEA, NetBeans | Java |
   | PyCharm, IDLE (comes with Python) | Python |
   | Visual Studio | C#, C++, .NET |
   | Code::Blocks, Dev-C++, Turbo C | C / C++ |
   | Android Studio | Android apps (Java, Kotlin) |
   | Xcode | iOS / macOS apps (Swift) |

   - Visual Studio Code is a code *editor* that acts like a light IDE through extensions.
   - Online IDEs (for example, the GeeksforGeeks IDE, Replit) run in a web browser.
   - Other expansions often asked: **SDK** = Software Development Kit, **API** = Application Programming Interface, **JDK** = Java Development Kit.

   </blockquote>
   </details>

2. **When is the data type checked in a dynamically typed language?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Compile time  
   B. Load time  
   C. Run time  
   D. Link time

   answer: C — Run time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Run time.** In a dynamically typed language the type belongs to the value, not to the variable, so types are checked while the program is running.

   A **data type** tells the computer what kind of value something is (integer, string, list) and which operations are allowed on it. **Type checking** is the step that catches mistakes like adding a number to a list. The question is *when* this check happens:
   - **Statically typed** languages (C, C++, Java, C#, Go, Rust, Kotlin): each variable has a fixed type known before running. The **compiler** checks types at **compile time**, so many errors are found before the program ever runs.
   - **Dynamically typed** languages (Python, JavaScript, Ruby, PHP, Perl, Lisp): a variable is just a name that can hold any value, and the type is checked only when the line actually **runs**.

   ```python
   x = 10          # x holds an int
   x = "hello"     # now x holds a str – allowed
   print(x + 5)    # TypeError raised only when this line runs
   ```

   The same idea in Java fails at compile time: `int x = 10; x = "hello";` will not compile. Analogy: static typing is like a teacher checking your exam form before the exam starts; dynamic typing is like discovering a mistake only when that question is being marked.

   Why the other options are wrong:
   - **A) Compile time** – this is when *static* typing checks types (C, Java). Many dynamic languages have no separate compile step for type checking at all.
   - **B) Load time** – when the loader places a program into memory. It handles relocation and loading, not type checking of variables.
   - **D) Link time** – when the linker joins object files and libraries and resolves function/variable addresses. Not type checking.

   **Remember for the exam**

   | | Static typing | Dynamic typing |
   |---|---|---|
   | Type check | Compile time | Run time |
   | Variable type | Fixed, declared or inferred | Can change; type is on the value |
   | Errors found | Early, before running | Late, when the line executes |
   | Speed | Usually faster (compiler can optimize) | Usually slower (checks at run time) |
   | Examples | C, C++, Java, C#, Go, Rust, Swift, Kotlin, TypeScript | Python, JavaScript, Ruby, PHP, Perl, Lisp |

   - **Static vs dynamic** (when checked) is a different axis from **strong vs weak** (how strictly types are enforced). Python is dynamic + strong (`"3" + 5` is an error); JavaScript is dynamic + weak (`"3" + 5` gives `"35"`); C is static + weakish (implicit casts); Java is static + strong.
   - **Type inference**: the compiler works out the type for you, but it is still static (C++ `auto`, Java `var`, Kotlin `val`).
   - **Duck typing** ("if it walks like a duck...") is common in dynamic languages: an object is accepted if it has the needed methods.
   - TypeScript adds static types on top of JavaScript; Python type hints are checked by external tools like mypy, not by the interpreter.
   - Dynamic binding / late binding (choosing which method runs at run time) is related but separate from dynamic typing.

   </blockquote>
   </details>
