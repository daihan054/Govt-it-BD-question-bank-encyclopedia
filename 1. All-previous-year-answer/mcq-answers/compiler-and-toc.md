<!-- TOC START -->
**Table of Contents** — 2 subtopics · 19 questions

- [Automata & Formal Languages (16)](#automata--formal-languages-16)
- [Compiler Design (3)](#compiler-design-3)

<!-- TOC END -->

---

## Automata & Formal Languages (16)

1. **Which one is an example of non-turing machine type of language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Python  
    খ) Java  
    গ) SQL  
    ঘ) C++

   answer: গ — SQL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) SQL.** Standard SQL is a *declarative query language*: you describe **what** data you want, and the database decides **how** to get it. Classic SQL is not *Turing-complete*, so it is the "non-Turing machine type" language here.

   A language is **Turing-complete** when it can compute anything a Turing machine can compute. In practice this needs three things: storing data in variables, making decisions (`if`), and looping without a fixed limit (`while` or recursion). Python, Java and C++ have all three, so they are Turing-complete *general-purpose* languages.

   Plain SQL only selects, filters, joins and groups rows of tables. It has no general loop, so it cannot express every algorithm. That is why it is called a *domain-specific* language — made for one job, querying databases.

   One note: the 1999 SQL standard added `WITH RECURSIVE` (recursive queries), and with it SQL can in theory be Turing-complete. Exams still follow the classic view: SQL = non-Turing-complete query language.

   Why the other options are wrong:

   - **Python** — general-purpose, has loops and recursion, so it is Turing-complete.
   - **Java** — general-purpose, object-oriented, Turing-complete.
   - **C++** — general-purpose, Turing-complete.

   **Remember for the exam**

   | Language | Type | Turing-complete? |
   |---|---|---|
   | C, C++, Java, Python | General-purpose (imperative / OOP) | Yes |
   | SQL (classic) | Declarative query language | No |
   | HTML, CSS | Markup / style sheet languages | No (not programming languages) |
   | Regular expressions | Pattern language | No — equal to finite automata only |

   - Machine power order: Finite Automata < Pushdown Automata < Turing Machine.
   - PL/SQL and T-SQL add loops to SQL, so they are Turing-complete.

   </details>

2. **Which of the following matches <variable> defined below in BNF?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 871]*
   ```
   <number> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
   <letter> ::= A | B | C | D | E | F
   <letter-and-number> ::= <letter> | <number> | _
   <variable> ::= <letter> | <variable> <letter-and-number>
   ```

   (a) _B39  
   (b) 246  
   (c) 3E5  
   (d) F5_3

   answer: d — F5_3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) F5_3.** By the BNF rules, a `<variable>` must **start with a letter (A–F)**. After that it may contain letters, digits or `_`. Only `F5_3` follows this.

   **BNF** (Backus–Naur Form) is a way to write grammar rules. `::=` means "is defined as" and `|` means "or". Read the rules one by one:

   - `<number>` is one digit, 0 to 9.
   - `<letter>` is one of A, B, C, D, E, F.
   - `<letter-and-number>` is a letter, a digit, or the underscore `_`.
   - `<variable> ::= <letter> | <variable> <letter-and-number>` — this rule is *recursive*. A variable is a single letter, or a shorter variable with one more letter/digit/`_` added at the end.

   So every variable is built by starting with one letter and then adding symbols on the right. Derivation of `F5_3`:

   - Step 1: `F` is a `<letter>`, so `F` is a `<variable>`.
   - Step 2: `F` + `5` (a number) → `F5` is a `<variable>`.
   - Step 3: `F5` + `_` → `F5_` is a `<variable>`.
   - Step 4: `F5_` + `3` → `F5_3` is a `<variable>`.

   Why the other options are wrong:

   - **(a) _B39** — the first symbol is `_`, not a letter.
   - **(b) 246** — the first symbol is a digit.
   - **(c) 3E5** — the first symbol is a digit.

   **Remember for the exam**

   - `<A> ::= <A> x` is **left recursion**: the first symbol is fixed and new symbols are added on the right.
   - In BNF, `< >` marks a *non-terminal* (a name for a rule); plain symbols like `A` or `5` are *terminals* (actual characters).
   - This is the usual rule for identifiers in C/Java too: start with a letter (or `_` in C), then letters, digits or `_`.
   - BNF describes **context-free grammars**, which are used in the syntax analysis phase of a compiler.

   </details>

3. **Number of steps required to get 'aab' from A→ aA|a|b—** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3.** The derivation is A ⇒ aA ⇒ aaA ⇒ aab, which uses three production rules, so it takes 3 steps.

   A **derivation** starts from the start symbol (here `A`) and replaces a non-terminal using one production rule at a time. Each replacement is **one step**. The grammar `A → aA | a | b` means `A` can be replaced by `aA`, by `a`, or by `b`.

   To get `aab`, we need two `a`s and then a `b`:

   - Step 1: A ⇒ aA (use A → aA)
   - Step 2: aA ⇒ aaA (use A → aA again)
   - Step 3: aaA ⇒ aab (use A → b)

   Now no non-terminal is left, so the string `aab` is derived in 3 steps.

   Why the other options are wrong:

   - **4** — there is no fourth rule to apply; after step 3 only terminals remain.
   - **2** — two steps can only finish strings of length 2, such as `aa` or `ab`.
   - **1** — one step gives only `aA`, `a` or `b`.

   **Remember for the exam**

   - Quick rule for this grammar: a string of length *n* needs exactly *n* steps, because each step adds one terminal.
   - **Leftmost derivation**: always replace the leftmost non-terminal first. **Rightmost derivation**: replace the rightmost one first.
   - A grammar is **ambiguous** if one string has two different parse trees (or two leftmost derivations).
   - `A → aA | a | b` is a **right-linear grammar** (non-terminal at the right end), so its language is **regular**: a*(a + b), i.e. some `a`s ending in `a` or `b`.

   </details>

4. **Which of the operation is eligible in Push Down Automate?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Delete  
   (b) Pushod  
   (c) Insert  
   (d) None of these

   answer: b — Pushod  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Pushod — a misprint of "Push".** A pushdown automaton stores symbols on a stack, and the only stack operations are **push** and **pop**.

   A **Pushdown Automaton (PDA)** is a finite automaton plus a **stack**. A stack is a Last-In-First-Out (LIFO) memory: you can only work at its top. So a PDA has just two stack operations:

   - **Push** — put a symbol on top of the stack.
   - **Pop** — remove the symbol on top of the stack.

   A transition is written as `input, top-of-stack | replacement`. For the language aⁿbⁿ, the PDA pushes one `A` for each `a` it reads. Then it pops one `A` for each `b`. If the stack is back to its bottom symbol `Z` at the end, the counts matched and the string is accepted.

   ![PDA state diagram for a^n b^n: q0 loops on a pushing A, moves to q1 on b popping A, and q1 loops on b popping A](images/compiler-and-toc-pda-state-diagram-anbn.png)
   *Figure: PDA for aⁿbⁿ — push on `a`, pop on `b`. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **Delete** — a stack cannot delete a symbol from any position; it can only pop the top.
   - **Insert** — a stack cannot insert in the middle; it can only push on top.
   - **None of these** — wrong, because push is a valid PDA operation.

   **Remember for the exam**

   - PDA = finite automaton + stack. Formally a 7-tuple (Q, Σ, Γ, δ, q₀, Z₀, F); Γ is the stack alphabet and Z₀ the initial stack symbol.
   - PDA accepts **context-free languages** (same power as context-free grammars).
   - A PDA can accept by **final state** or by **empty stack** — both have the same power.
   - Non-deterministic PDA is **more powerful** than deterministic PDA (unlike DFA = NFA).
   - Classic PDA languages: aⁿbⁿ, balanced parentheses, palindromes (wwᴿ). aⁿbⁿcⁿ needs more than a PDA.

   </details>

5. **Complement of a regular set is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) CFG  
   (b) regular  
   (c) CSG  
   (d) None of these

   answer: b — regular  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) regular.** Regular languages are *closed under complement*: if L is regular, then its complement (all strings over the alphabet that are **not** in L) is also regular.

   A class of languages is **closed** under an operation when applying that operation to its languages always gives a language of the same class.

   Why complement works: every regular language has a **DFA** (deterministic finite automaton) that accepts it. A DFA has exactly one move for every symbol in every state. To build the complement, keep the same DFA and simply **swap** the states: every accepting (final) state becomes non-accepting, and every non-accepting state becomes accepting. Now the machine accepts exactly the strings the old one rejected. It is still a DFA, so the complement is regular.

   (The DFA must be *complete* — a move for every symbol — before swapping. Add a "dead" state if needed.)

   Why the other options are wrong:

   - **CFG** — a context-free grammar describes a bigger class. Every regular language is also context-free, but the exact answer is "regular".
   - **CSG** — context-sensitive is an even bigger class; again not the precise answer.
   - **None of these** — wrong, since "regular" is correct.

   **Remember for the exam**

   | Operation | Regular | Context-free (CFL) |
   |---|---|---|
   | Union | Closed | Closed |
   | Concatenation | Closed | Closed |
   | Kleene star | Closed | Closed |
   | Intersection | Closed | **Not** closed |
   | Complement | Closed | **Not** closed |
   | Difference | Closed | **Not** closed |
   | Reversal | Closed | Closed |
   | Intersection with a regular language | Closed | Closed |

   - Deterministic CFLs **are** closed under complement, but general CFLs are not.

   </details>

6. **How many derivation steps are required to get 'aab' from the grammar A → aA | a | b?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 894]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3.** The derivation is A ⇒ aA ⇒ aaA ⇒ aab, which uses three production rules, so it takes 3 steps.

   A **derivation** starts from the start symbol (here `A`) and replaces a non-terminal using one production rule at a time. Each replacement is **one step**. The grammar `A → aA | a | b` means `A` can be replaced by `aA`, by `a`, or by `b`.

   To get `aab`, we need two `a`s and then a `b`:

   - Step 1: A ⇒ aA (use A → aA)
   - Step 2: aA ⇒ aaA (use A → aA again)
   - Step 3: aaA ⇒ aab (use A → b)

   Now no non-terminal is left, so the string `aab` is derived in 3 steps.

   Why the other options are wrong:

   - **4** — there is no fourth rule to apply; after step 3 only terminals remain.
   - **2** — two steps can only finish strings of length 2, such as `aa` or `ab`.
   - **1** — one step gives only `aA`, `a` or `b`.

   **Remember for the exam**

   - Quick rule for this grammar: a string of length *n* needs exactly *n* steps, because each step adds one terminal.
   - **Leftmost derivation**: always replace the leftmost non-terminal first. **Rightmost derivation**: replace the rightmost one first.
   - A grammar is **ambiguous** if one string has two different parse trees (or two leftmost derivations).
   - `A → aA | a | b` is a **right-linear grammar** (non-terminal at the right end), so its language is **regular**: a*(a + b), i.e. some `a`s ending in `a` or `b`.

   </details>

7. **Which of the following operations is eligible in a Push Down Automaton?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 908]*  
   (a) Delete  
   (b) Push  
   (c) Insert  
   (d) None of these

   answer: b — Push  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Push.** A pushdown automaton stores symbols on a stack, and the only stack operations are **push** and **pop**.

   A **Pushdown Automaton (PDA)** is a finite automaton plus a **stack**. A stack is a Last-In-First-Out (LIFO) memory: you can only work at its top. So a PDA has just two stack operations:

   - **Push** — put a symbol on top of the stack.
   - **Pop** — remove the symbol on top of the stack.

   A transition is written as `input, top-of-stack | replacement`. For the language aⁿbⁿ, the PDA pushes one `A` for each `a` it reads. Then it pops one `A` for each `b`. If the stack is back to its bottom symbol `Z` at the end, the counts matched and the string is accepted.

   ![PDA state diagram for a^n b^n: q0 loops on a pushing A, moves to q1 on b popping A, and q1 loops on b popping A](images/compiler-and-toc-pda-state-diagram-anbn.png)
   *Figure: PDA for aⁿbⁿ — push on `a`, pop on `b`. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **Delete** — a stack cannot delete a symbol from any position; it can only pop the top.
   - **Insert** — a stack cannot insert in the middle; it can only push on top.
   - **None of these** — wrong, because push is a valid PDA operation.

   **Remember for the exam**

   - PDA = finite automaton + stack. Formally a 7-tuple (Q, Σ, Γ, δ, q₀, Z₀, F); Γ is the stack alphabet and Z₀ the initial stack symbol.
   - PDA accepts **context-free languages** (same power as context-free grammars).
   - A PDA can accept by **final state** or by **empty stack** — both have the same power.
   - Non-deterministic PDA is **more powerful** than deterministic PDA (unlike DFA = NFA).
   - Classic PDA languages: aⁿbⁿ, balanced parentheses, palindromes (wwᴿ). aⁿbⁿcⁿ needs more than a PDA.

   </details>

8. **Complement of a regular set is—[ একটি Regular Set-এর Complement কী? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 500]]*  
   (a) CFG  
   (b) Regular  
   (c) CSG  
   (d) None of these

   answer: b — Regular  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Regular.** Regular languages are *closed under complement*: if L is regular, then its complement (all strings over the alphabet that are not in L) is also regular.

   A *regular set* (regular language) is any language that a *DFA* (deterministic finite automaton) can accept. To build a DFA for the complement:
   - Take the DFA of L and make sure it is complete (every state has a move on every symbol).
   - Swap the states: every accepting state becomes non-accepting, and every non-accepting state becomes accepting.

   The new machine accepts exactly the strings the old one rejected. It is still a DFA, so the complement is still regular.

   Why the others are wrong:
   - **(a) CFG:** every regular language is also context-free, but "regular" is the exact and tightest answer; besides, context-free languages themselves are *not* closed under complement.
   - **(c) CSG:** context-sensitive is an even larger class; again true but not the precise answer.
   - **(d) None of these:** wrong, because (b) is correct.

   **Remember for the exam**

   | Operation | Regular | Context-free (CFL) |
   |---|---|---|
   | Union | Closed | Closed |
   | Concatenation | Closed | Closed |
   | Kleene star | Closed | Closed |
   | Intersection | Closed | Not closed |
   | Complement | Closed | Not closed |
   | Intersection with a regular set | Closed | Closed |

   - Recursive languages are closed under complement; recursively enumerable languages are not.

   </details>

9. **Which of the operation is illegible in Push Down Automate?[ পুশ ডাউন অটোমেটা (Push Down Automata) এর ক্ষেত্রে কোন অপারেশনটি বৈধ (Legible)? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 510]]*  
   (a) Delete  
   (b) Push  
   (c) Insert  
   (d) None of these

   answer: b — Push  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Push.** A pushdown automaton (PDA) can only work on the top of its stack, and its legal stack operations are push and pop; of the options only Push is one of them.

   A *pushdown automaton* is a finite automaton plus a *stack* (last-in, first-out memory). On each move it reads an input symbol (or nothing, ε), looks at the top of the stack, changes state, and then may:
   - **push** a symbol on top of the stack,
   - **pop** the top symbol,
   - do both (replace the top), or do nothing.

   It can never reach below the top, so it cannot insert or delete an element at an arbitrary position.

   Why the others are wrong:
   - **(a) Delete** and **(c) Insert:** these mean changing an element anywhere in the memory. A PDA has no such operation; it can only remove from the top (pop) and add on the top (push).
   - **(d) None of these:** wrong, because Push is a valid operation.

   The question text says "illegible" (an exam misprint); the Bengali version and the options show it means "eligible", i.e. which operation is allowed.

   **Remember for the exam**
   - PDA = finite automaton + one stack; it accepts exactly the **context-free languages**.
   - Example: $a^n b^n$ needs a PDA (push for every a, pop for every b); a finite automaton cannot do it.
   - Non-deterministic PDA is more powerful than deterministic PDA (e.g. even-length palindromes $ww^R$ need an NPDA).
   - PDA with two stacks = Turing machine in power.
   - A PDA accepts by final state or by empty stack; both give the same class of languages.

   </details>

10. **Number of steps required to reach ‘aab’ from A \\to aA \\mid a \\mid b—[ A \\to aA \\mid a \\mid b থেকে ‘aab’ পেতে কয়টি ধাপ লাগে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 500]]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3.** The derivation is A ⇒ aA ⇒ aaA ⇒ aab, which uses the grammar's rules exactly three times.

   A **grammar** gives rules (called *productions*) for building strings. Here the rules are:

   - A → aA (write an `a` and keep the variable A)
   - A → a (write a final `a`)
   - A → b (write a final `b`)

   A **derivation step** means applying one rule once, written with ⇒. We want the string `aab`: two `a`s followed by a `b`.

   - Step 1: A ⇒ aA (use A → aA)
   - Step 2: aA ⇒ aaA (use A → aA again)
   - Step 3: aaA ⇒ aab (use A → b)

   There is no way to do it in fewer steps, because each step adds exactly one terminal symbol and `aab` has three symbols.

   Why the other options are wrong:

   - **(a) 4** – one step too many; no extra rule is needed.
   - **(c) 2** – two steps produce only two symbols (e.g. `ab` or `aa`).
   - **(d) 1** – one step gives only `aA`, `a` or `b`.

   **Remember for the exam**

   - This grammar is **right-linear (regular)**: every rule is A → xB or A → x. It generates `a*a | a*b`, i.e. strings of a's ending in a or b.
   - For such grammars, the number of derivation steps = length of the string.
   - **Terminals** are lowercase symbols that appear in the final string; **variables (non-terminals)** are uppercase and get replaced.
   - Leftmost derivation replaces the leftmost variable first; here there is only one variable, so leftmost and rightmost are the same.

   </details>

11. **Which of the following is the regular expression to represent all the binary strings with odd number of 1's?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   a. 0*(10*1)*11  
   b. 0*(10*1)*10*  
   c. (0*10*1)*0*10*  
   d. (0*10*)*1(0*10*)*

   answer: c — (0*10*1)*0*10*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) (0\*10\*1)\*0\*10\*.** Each block `0*10*1` adds exactly **two** 1s, and the final `0*10*` adds exactly **one** more 1. So every string has 2k + 1 ones (an odd number), and zeros can appear anywhere.

   How to read it:

   - `(0*10*1)*` — repeat, zero or more times, a block with two 1s. Zeros may sit before the first 1 and between the two 1s. Zeros after the second 1 are covered by the next block's leading `0*`.
   - `0*10*` — then one last 1, with any zeros before and after it.

   Total 1s = 2k + 1, which is always odd. It also produces every odd string. Example: `11010` = block `11` + `010`. A computer check of all binary strings up to length 10 confirms (c) matches the language exactly.

   Why the other options are wrong:

   - **(a) 0\*(10\*1)\*11** — ends with `11`, adding two 1s to an even count, so every string has an **even** number of 1s. It also cannot make `1`.
   - **(b) 0\*(10\*1)\*10\*** — close, but it allows **no zeros between two pairs**. After a `1` closes a pair, the next symbol must be `1`. So it rejects valid strings like `1101` and `10101`. Some answer keys print (b), but it is incomplete.
   - **(d) (0\*10\*)\*1(0\*10\*)\*** — the starred parts can add any number of 1s, so it accepts `11` (even). It also cannot make `01` or `10`.

   **Remember for the exam**

   - Odd number of 1s: `0*1(0*10*1)*0*` = `(0*10*1)*0*10*` = `0*(10*10*)*10*` — all equal.
   - Even number of 1s: `(0*10*1)*0*` or `0*(10*10*)*`.
   - Even number of 0s: `(1*01*0)*1*`.
   - The DFA for "odd 1s" needs only **2 states** (even-so-far, odd-so-far); the accepting state is "odd".
   - Quick test trick: try small strings like `1`, `01`, `10`, `11`, `1101` against each option.

   </details>

12. **Which of the following regular expressions represents the set of all the binary strings with an odd number of 1's?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. 0*+(10*1) *10*  
   b. (0*+(10*1) *)10*n  
   c. 0*+10*1*10*  
   d. (0*+10) *1*10*

   answer: a — 0*+(10*1) *10*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 0\*+(10\*1)\*10\* — the intended key.** The options here are badly typeset, and strictly none of them is exactly the language. Option (a) is the one built on the right idea: pairs of 1s, then one extra 1.

   The idea behind any correct answer: an odd number of 1s means **some pairs of 1s, then one extra 1**. A correct expression is `(0 + 10*1)* 10*`:

   - `(0 + 10*1)*` — any mix of single zeros and pairs of 1s (with zeros inside the pair). This gives an even number of 1s.
   - `10*` — one last 1, then any zeros.

   Total 1s = even + 1 = odd. Option (a) looks like a scrambled copy of this correct form, so it is the answer the keys give.

   Caution about the printed form:

   - Read literally, `0* + (10*1)*10*` is a *union*, so it also accepts `0*` — strings with **zero** 1s, which is even.
   - Read as `0*(10*1)*10*`, it allows no zeros between two pairs, so it misses `1101` and `10101`.

   Why the other options are worse:

   - **(b) (0\*+(10\*1)\*)10\*n** — the stray `n` makes it invalid, and even without it, it misses `0111` and `1101`.
   - **(c) 0\*+10\*1\*10\*** — accepts strings with no 1s and `11` (even), and cannot make `1`.
   - **(d) (0\*+10)\*1\*10\*** — `1*` can add any number of 1s, so it accepts `11` (even).

   **Remember for the exam**

   - Odd 1s: `(0 + 10*1)*10*` = `(0*10*1)*0*10*` = `0*(10*10*)*10*`.
   - Even 1s: `(0 + 10*1)*` = `0*(10*10*)*`.
   - Even 0s: `(1 + 01*0)*` = `(1*01*0)*1*`.
   - `+` in a regular expression means **union (OR)**, not "one or more".
   - The DFA for parity of 1s has just 2 states.

   </details>

13. **Which one of the following regular expressions represents the set of all binary strings with an odd number of 1's?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*  
   a) ((0+1)*1(0+1)*1)*10*  
   b) (0*10*10*)*0*1  
   c) 1*+(1*01*0)*1*  
   d) None

   answer: d — None  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) None.** Each of (a), (b) and (c) either misses some strings with an odd number of 1s or accepts strings with an even number, so none of them is the exact language.

   This is the same trap that appeared in GATE CSE 2020: there, too, none of the printed regular expressions was exactly correct. A correct answer would be `0*(10*10*)*10*` — some pairs of 1s, then one extra 1, with zeros allowed anywhere.

   Why each option fails (checked against all binary strings up to length 10):

   - **(a) ((0+1)\*1(0+1)\*1)\*10\*** — two problems. It cannot make `01`, because before the final `1` only whole blocks are allowed, and every block contains 1s. And `(0+1)*` inside a block can hold extra 1s, so a block like `111` is allowed; `111` + `10` = `11110` has four 1s (even), yet it is accepted.
   - **(b) (0\*10\*10\*)\*0\*1** — every string must **end in 1**, so it misses `10`, `100`, `010` and so on.
   - **(c) 1\*+(1\*01\*0)\*1\*** — this is actually the language of strings with an **even number of 0s**. It accepts the empty string and `11` (zero or two 1s) and misses `01`, `10`.

   **Remember for the exam**

   | Language | Regular expression |
   |---|---|
   | Odd number of 1s | `0*(10*10*)*10*` or `(0 + 10*1)*10*` |
   | Even number of 1s | `0*(10*10*)*` |
   | Even number of 0s | `(1*01*0)*1*` |
   | Strings ending in 1 | `(0+1)*1` |

   - Test trick: try the smallest odd strings `1`, `01`, `10` and a small even one like `11` on every option.
   - A DFA for "odd 1s" has 2 states; for "even 0s **and** odd 1s" it needs 4 states.

   </details>

14. **Which one of the following regular expressions represents the set of all binary strings with an even number of 0's?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   (a) ((0+1)*1(0+1)*1)*10*  
   (b) (0*10*10*)*0*1  
   (c) 1*+(1*01*0)*1*  
   (d) None

   answer: c — 1*+(1*01*0)*1*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 1\*+(1\*01\*0)\*1\*.** Each block `1*01*0` contains exactly **two** 0s, and the trailing `1*` adds only 1s. So every string has an even number of 0s, and every such string can be produced.

   How it works: take any string with an even number of 0s and cut it just after every second 0. Each piece looks like `1*01*0` (some 1s, a 0, some 1s, a 0). What is left at the end is only 1s, which `1*` covers. Example: `0110` = one block (`0`, `11`, `0`); `001` = block `00` + `1`. The extra `1* +` part only repeats strings with zero 0s, which `(1*01*0)*1*` already gives, so it changes nothing. A computer check of all strings up to length 10 confirms (c) is exact.

   Why the other options are wrong:

   - **(a) ((0+1)\*1(0+1)\*1)\*10\*** — every string must contain a 1, so it cannot make `00`; it also accepts `10`, which has one 0.
   - **(b) (0\*10\*10\*)\*0\*1** — every string ends in 1, so it cannot make `00`; it also accepts `01`, with one 0.
   - **(d) None** — wrong, because (c) is correct. (The book's key marks (d), but (c) is right.)

   **Remember for the exam**

   | Language | Regular expression |
   |---|---|
   | Even number of 0s | `(1*01*0)*1*` or `(1 + 01*0)*` |
   | Odd number of 0s | `1*0(1*01*0)*1*` |
   | Even number of 1s | `(0*10*1)*0*` |
   | Odd number of 1s | `0*(10*10*)*10*` |

   - `+` in a regular expression means **union (OR)**.
   - A parity language like this has a 2-state DFA: one state for "even so far", one for "odd so far".

   </details>

15. **Pushdown Automata (PDA) is equivalent in power to:** *[49th Special BCS nipu bhai mcq 688], [49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) Regular expressions  
   (b) Context-free grammars  
   (c) Context-sensitive grammars  
   (d) Turing machines

   answer: b — Context-free grammars  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Context-free grammars.** A pushdown automaton (PDA) accepts exactly the **context-free languages**, and these are exactly the languages that context-free grammars (CFGs) generate. So PDA and CFG have the same power.

   A **PDA** is a finite automaton with an extra **stack** (Last-In-First-Out memory). The stack lets it count and match things, such as equal numbers of `a`s and `b`s in aⁿbⁿ, or balanced brackets. A **context-free grammar** has rules of the form `A → string`, with a single non-terminal on the left. Any CFG can be turned into a PDA, and any PDA into a CFG.

   The **Chomsky hierarchy** lists the four grammar types, each matched with one machine:

   ![Chomsky hierarchy shown as nested circles: Type-3 regular inside Type-2 context-free inside Type-1 context-sensitive inside Type-0 unrestricted](images/compiler-and-toc-chomsky-hierarchy.webp)
   *Figure: Chomsky hierarchy. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) Regular expressions** — equal to finite automata, which have no stack. They are weaker than a PDA (they cannot accept aⁿbⁿ).
   - **(c) Context-sensitive grammars** — equal to linear bounded automata; stronger than a PDA (they accept aⁿbⁿcⁿ).
   - **(d) Turing machines** — the most powerful; equal to unrestricted (Type-0) grammars.

   **Remember for the exam**

   | Chomsky type | Grammar | Machine |
   |---|---|---|
   | Type 3 | Regular | Finite automaton (DFA/NFA) |
   | Type 2 | Context-free | Pushdown automaton |
   | Type 1 | Context-sensitive | Linear bounded automaton |
   | Type 0 | Unrestricted | Turing machine |

   - DFA = NFA in power, but non-deterministic PDA > deterministic PDA.
   - PDA with **two stacks** = Turing machine.

   </details>

16. **Which one is true for a DFA?** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   (a) DFA can have ε-transitions  
   (b) DFA accepts all context-free languages  
   (c) DFA accepts regular languages  
   (d) DFA can have multiple transitions for the same input from a state

   answer: c — DFA accepts regular languages  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) DFA accepts regular languages.** A deterministic finite automaton (DFA) recognises exactly the class of **regular languages** — the same class described by regular expressions.

   A **DFA** is a machine with a finite number of states and no extra memory. It reads the input one symbol at a time. "Deterministic" means that from each state, for each input symbol, there is **exactly one** next state. There are no ε-transitions (moves that read no symbol). If the machine ends in an accepting (final) state, the string is accepted.

   Because a DFA has only its states as memory, it cannot count without limit. So it can accept "strings ending in 01" or "even number of 0s", but not aⁿbⁿ.

   Why the other options are wrong:

   - **(a) DFA can have ε-transitions** — false. ε-moves are allowed only in an ε-NFA.
   - **(b) DFA accepts all context-free languages** — false. Context-free languages like aⁿbⁿ need a stack, i.e. a pushdown automaton.
   - **(d) Multiple transitions for the same input from a state** — false. That is the definition of an **NFA** (non-deterministic finite automaton).

   **Remember for the exam**

   | Feature | DFA | NFA |
   |---|---|---|
   | Moves per state per symbol | Exactly one | Zero, one or many |
   | ε-transitions | Not allowed | Allowed (ε-NFA) |
   | Power | Regular languages | Regular languages (same) |
   | States after conversion | Up to 2ⁿ for an n-state NFA | — |

   - DFA is a 5-tuple (Q, Σ, δ, q₀, F).
   - Every NFA can be converted to an equivalent DFA (subset construction).
   - Minimising a DFA gives the smallest DFA for the language.

   </details>

## Compiler Design (3)

1. **What output will be generated by the compiler after lexical and syntax analysis, respectively?** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) Tokens and a parse tree  
   (b) A parse tree and tokens  
   (c) A syntax tree and intermediate codes  
   (d) Tokens and error messages

   answer: a — Tokens and a parse tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Tokens and a parse tree.** Lexical analysis turns the source code into **tokens**, and syntax analysis uses those tokens to build a **parse tree**.

   A compiler works in phases, and the output of one phase is the input of the next:

   - **Lexical analysis** (scanner) reads characters and groups them into **tokens** — keywords, identifiers, operators, constants and punctuation. For `int x = 10;` the tokens are `int`, `x`, `=`, `10`, `;`. It also removes spaces and comments.
   - **Syntax analysis** (parser) checks that the tokens follow the grammar of the language. Its output is a **parse tree** (or a simpler syntax tree) that shows the structure of the statement.

   ![Phases of a compiler: lexical analysis, syntax analysis, semantic analysis, intermediate code generation, code optimization, code generation, with symbol table and error handling connected to all](images/compiler-and-toc-phases-of-compiler.webp)
   *Figure: Phases of a compiler. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(b) A parse tree and tokens** — the order is reversed; tokens come first.
   - **(c) A syntax tree and intermediate codes** — lexical analysis does not make a tree, and intermediate code comes later, after semantic analysis.
   - **(d) Tokens and error messages** — error messages can appear in any phase, but the main output of syntax analysis is the parse tree.

   **Remember for the exam**

   | Phase | Output |
   |---|---|
   | Lexical analysis | Tokens |
   | Syntax analysis | Parse tree / syntax tree |
   | Semantic analysis | Annotated (type-checked) tree |
   | Intermediate code generation | Three-address code |
   | Code optimization | Optimized intermediate code |
   | Code generation | Target / machine code |

   - The **symbol table** is shared by all phases.
   - Lexical analysis uses finite automata (regular expressions); syntax analysis uses context-free grammars.

   </details>

2. **Which phase in the compiler design performs data type checking?** *[49th Special BCS (Computer Science) nipu bhai mcq 836], [nipu bhai mcq 619], [nipu bhai mcq 630]*  
   (a) Lexical analysis  
   (b) Syntax analysis  
   (c) Semantic analysis  
   (d) Code generation

   answer: c — Semantic analysis  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Semantic analysis.** The semantic analysis phase checks the **meaning** of the program, and its main job is **type checking** — making sure data types are used correctly.

   After the parser confirms the grammar is right, the program can still be meaningless. For example, `int a = "hello";` has correct grammar, but a string cannot be stored in an `int`. The semantic analyser catches this. It uses the parse tree and the *symbol table* (the compiler's table of names, types and scopes) to check:

   - types match in assignments and expressions (type checking),
   - variables are declared before use,
   - functions get the right number and types of arguments.

   Why the other options are wrong:

   - **(a) Lexical analysis** — only breaks the code into tokens, e.g. `int a = 5;` → `int`, `a`, `=`, `5`, `;`. It knows nothing about types.
   - **(b) Syntax analysis** — checks grammar only, e.g. that `if (x > 5)` has its brackets in the right place.
   - **(d) Code generation** — converts the checked program into machine or assembly code; checking is already done.

   **Remember for the exam**

   | Error | Caught in |
   |---|---|
   | Invalid character, badly formed number | Lexical analysis |
   | Missing semicolon, unbalanced brackets | Syntax analysis |
   | Type mismatch, undeclared variable | Semantic analysis |
   | Division by zero, array out of bounds | Run time |

   - Static type checking = done by the compiler; dynamic type checking = done at run time.
   - Semantic analysis produces an **annotated syntax tree** (tree + type information).

   </details>

3. **Which optimization technique is not used for eliminating redundant codes?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Dead code elimination  
   (b) Partial redundancy elimination  
   (c) Common subexpression elimination  
   (d) Constant folding

   answer: d — Constant folding  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Constant folding.** Constant folding works out constant expressions at compile time (e.g. `x = 2 * 5` becomes `x = 10`). It saves run-time work, but it does not remove **redundant** (repeated or useless) code.

   **Code optimization** is the compiler phase that makes the code faster or smaller without changing what it does. Some techniques target *redundancy* — code that does the same work twice, or work whose result is never used:

   - **Common subexpression elimination (CSE)** — if `a * b` is computed twice with the same values, compute it once and reuse the result.
   - **Partial redundancy elimination (PRE)** — handles a calculation that is repeated on **some** paths of the program (e.g. after an `if`). It moves the calculation so that it becomes fully redundant and can then be removed. It is a stronger form of CSE and also covers moving loop-invariant code out of loops.
   - **Dead code elimination** — removes code whose result is never used, or that can never run.

   Constant folding is different: no code is duplicated or useless; an expression is simply computed early.

   Why the other options are wrong:

   - **(a) Dead code elimination** — removes useless code, so it does eliminate redundancy.
   - **(b) Partial redundancy elimination** — removes calculations repeated on some paths.
   - **(c) Common subexpression elimination** — removes repeated calculations.

   **Remember for the exam**

   | Technique | What it does |
   |---|---|
   | Constant folding | Computes `3 + 4` → `7` at compile time |
   | Constant propagation | Replaces a variable by its known constant value |
   | Copy propagation | Replaces `y` by `x` after `y = x` |
   | Strength reduction | Replaces costly ops by cheap ones, e.g. `x * 2` → `x << 1` |
   | Loop-invariant code motion | Moves unchanging calculations out of a loop |
   | Peephole optimization | Improves a small window of target instructions |

   </details>
