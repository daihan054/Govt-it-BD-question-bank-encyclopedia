<!-- TOC START -->
**Table of Contents** — 6 subtopics · 36 questions

- [Regular Expressions & Finite Automata (11)](#regular-expressions--finite-automata-11)
- [Compiler vs Interpreter (10)](#compiler-vs-interpreter-10)
- [Lexical Analysis & Compiler Phases (7)](#lexical-analysis--compiler-phases-7)
- [Grammar & Ambiguity (6)](#grammar--ambiguity-6)
- [Linker & Loader (1)](#linker--loader-1)
- [Compiler Design & Theory of Computation (1)](#compiler-design--theory-of-computation-1)

<!-- TOC END -->

---

# Regular Expressions & Finite Automata (11)

## 1. Which one of the following regular expressions represents the language: The set of all binary strings having two consecutive 0's and two consecutive 1's? Explain why? *[BITAC Assistant Programmer 27.10.2023 CMPCT 561 (ET: BUTEX)]*

Answer: The correct regular expression is

   ```
   (0 + 1)* 00 (0 + 1)* 11 (0 + 1)*  +  (0 + 1)* 11 (0 + 1)* 00 (0 + 1)*
   ```

   Explanation of each part
   - `(0 + 1)*` — "any binary string, possibly empty". It acts as a wildcard filler.
   - `00` — the required pair of consecutive zeros.
   - `11` — the required pair of consecutive ones.
   - `+` between the two whole expressions means UNION, that is "either this pattern or that one".

   Why one term is not enough
   - The language only demands that both `00` and `11` occur. It says nothing about which comes first.
   - `(0+1)* 00 (0+1)* 11 (0+1)*` forces `00` to appear before `11`, so it would reject the valid string `1100`.
   - Adding the mirrored term covers the other ordering, and together the two cover every valid string.

   Verification
   - `1100` — matches the second term with the first filler empty. Accepted.
   - `0011` — matches the first term. Accepted.
   - `010101` — has neither `00` nor `11`. Rejected by both terms. Correct.

   - Note that the two terms overlap: a string like `001100` matches both. Overlap is harmless in a union.

## 2. Which one of the following regular expressions represents the language: the set of all binary strings having two consecutive 0s and two consecutive 1s? *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 448 (ET: BUET)]*
   a. (0+1)^*0011(0+1)^* + (0+1)^*1100(0+1)^*
   b. (0+1)^*(00(0+1)^*11 + 11(0+1)^*00)(0+1)^*
   c. (0+1)^*00(0+1)^* + (0+1)^*11(0+1)^*
   d. 00(0+1)^*11 + 11(0+1)^*00

Answer: The options were not printed with the question. The standard answer to this classic problem is:

   ```
   (0 + 1)* 00 (0 + 1)* 11 (0 + 1)*  +  (0 + 1)* 11 (0 + 1)* 00 (0 + 1)*
   ```

   Why both terms are needed
   - The string must contain `00` somewhere AND `11` somewhere. The order between them is not fixed.
   - The first term covers strings where `00` appears before `11`.
   - The second term covers strings where `11` appears before `00`.
   - `(0 + 1)*` means any sequence of 0s and 1s, including the empty string, so the two blocks may sit anywhere.

   Test cases

   | String | Has 00? | Has 11? | Accepted? |
   |---|---|---|---|
   | 00110 | Yes | Yes | Yes — matches term 1 |
   | 11001 | Yes | Yes | Yes — matches term 2 |
   | 0101 | No | No | No |
   | 0011 | Yes | Yes | Yes |
   | 001 | Yes | No | No |

   - A common wrong answer is `(0+1)* 00 (0+1)* 11 (0+1)*` alone. It rejects `1100`, which does contain both patterns, so it is incomplete.

## 3. Design a DFA to accept floating-point numbers of the form +/- n or +/- n.m, where n and m are decimal integers (non-empty strings over the digits \{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}). *[EGCB Assistant Engineer (CSE) 2022 CMPCT 717 (ET: BUET)]*

Answer: The language is: an optional sign, then one or more digits, then optionally a dot followed by one or more digits.

   Regular expression: `(+ | - | ε) D⁺ ( . D⁺ | ε)` where `D = 0|1|...|9`

   ```
   State diagram

                 digit                        digit
                  ,--.                         ,--.
                  |  v                         |  v
      -->(q0) --+-- "+" or "-" -->(q1) --digit-->((q2)) --"." -->(q3) --digit-->((q4))
                |                                 ^
                +---------- digit ----------------+

   Legend:  -->(q0)   start state
            ((q2))    final (accepting) state
            ((q4))    final (accepting) state
   ```

   Transition table

| State | `+` or `-` | digit | `.` | Final? |
|---|---|---|---|---|
| **q0** (start) | q1 | q2 | — | no |
| q1 (sign read) | — | q2 | — | no |
| **q2** (integer part) | — | q2 | q3 | **yes** |
| q3 (dot read) | — | q4 | — | no |
| **q4** (fraction part) | — | q4 | — | **yes** |

   State meanings

   | State | Meaning | Final? |
   |---|---|---|
   | q0 | Start — nothing read yet | No |
   | q1 | Sign read, waiting for the first digit | No |
   | q2 | Reading the integer part `n` | Yes — accepts `+12`, `-7`, `45` |
   | q3 | Dot read, waiting for the first fraction digit | No |
   | q4 | Reading the fraction part `m` | Yes — accepts `3.14`, `-0.5` |

   Why q1 and q3 are NOT final
   - q1 is not final because a lone `+` or `-` is not a number.
   - q3 is not final because `12.` has an empty fraction part, and `m` must be non-empty.

   Traces
   - `-3.14` : q0 →(-)→ q1 →(3)→ q2 →(.)→ q3 →(1)→ q4 →(4)→ q4. Ends in q4 → accepted.
   - `12` : q0 →(1)→ q2 →(2)→ q2. Ends in q2 → accepted.
   - `12.` : ends in q3, not a final state → rejected, correctly.

## 4. Draw the state diagram of deterministic Finite Automata (DFA), which accepts set of all strings over \{0, 1\} which interpreted as binary number is divisible by 4. *[RAKUB Programmer (PO) 12.10.2021 CMPCT 851 (ET: N/A)]*

Answer: A binary number is divisible by 4 exactly when its last TWO bits are `00`. So the DFA only has to remember the last two bits it has read.

   ```
   State diagram - the machine need only remember the LAST TWO bits

          0            1
        ,---,        ,---,
        |   |        |   |
        v   |        v   |
   --> ((q0)) --1--> (q1) --0--> (q2)
         ^                         |  |
         |                         |  +---- 1 ----> back to q1
         +----------- 0 -----------+

   -->       start state
   ((q0))    final (accepting) state

   q0 : the string so far ends in "00"  (also the empty string and all-zeros)
   q1 : the string so far ends in "1"   -> odd, not divisible
   q2 : the string so far ends in "10"  -> even, but not divisible by 4
   ```

   Transition table

| State | on `0` | on `1` | Meaning | Final? |
|---|---|---|---|---|
| **q0** (start) | q0 | q1 | ends in `00` → divisible by 4 | **yes** |
| q1 | q2 | q1 | ends in `1` → odd | no |
| q2 | q0 | q1 | ends in `10` → even but not by 4 | no |

   State meanings

   | State | Meaning | Final? |
   |---|---|---|
   | q0 | Nothing read yet, or the string ends in `00` | Yes |
   | q1 | The string ends in `1` | No |
   | q2 | The string ends in `10` | No |

   Reasoning behind the transitions
   - From q0 (ends in 00), reading another `0` still ends in `00` → stay in q0.
   - From q0, reading `1` now ends in `1` → go to q1.
   - From q1 (ends in 1), reading `0` now ends in `10` → go to q2.
   - From q2 (ends in 10), reading `0` now ends in `00` → go to q0, which is accepting.

   Traces

   | String | Decimal | Path | Result |
   |---|---|---|---|
   | 100 | 4 | q0→q1→q2→q0 | Accepted |
   | 1100 | 12 | q0→q1→q1→q2→q0 | Accepted |
   | 110 | 6 | q0→q1→q1→q2 | Rejected |
   | 101 | 5 | q0→q1→q2→q1 | Rejected |

   Regular expression: `(0 + 1)* 00 + 0*`
   - Any string ending in `00`, plus the strings made only of 0s (including the empty string).

## 5. State diagram of DFA using binary strings having 0 with multiple of 3 on input \{0,1\}. Also showing regular expression. *[6 Banks & Financial Institutions Assistant Programmer 2021 CMPCT 836-837 (ET: N/A)], [Janata Bank Assistant System Administrator 2021 CMPCT 938 (ET: N/A)]*

Answer: The language is all binary strings in which the NUMBER OF 0s is a multiple of 3 (0, 3, 6, 9, ...). Three states are needed, one for each remainder when the count of 0s is divided by 3.

   ```
   State diagram - three states, one per remainder of (number of 0s) mod 3

          1            1            1
        ,---,        ,---,        ,---,
        |   |        |   |        |   |
        v   |        v   |        v   |
   --> ((q0)) --0--> (q1) --0--> (q2)
         ^                         |
         |                         |
         +----------- 0 -----------+

   -->       start state
   ((q0))    final (accepting) state

   q0 : number of 0s so far = 0 (mod 3)
   q1 : number of 0s so far = 1 (mod 3)
   q2 : number of 0s so far = 2 (mod 3)
   ```

   Transition table

| State | on `0` | on `1` | Meaning | Final? |
|---|---|---|---|---|
| **q0** (start) | q1 | q0 | zeros ≡ 0 (mod 3) | **yes** |
| q1 | q2 | q1 | zeros ≡ 1 (mod 3) | no |
| q2 | q0 | q2 | zeros ≡ 2 (mod 3) | no |

   - A `1` never changes the state, because only the count of **0s** matters.

   State meanings

   | State | Number of 0s seen so far | Final? |
   |---|---|---|
   | q0 | count mod 3 = 0 | Yes |
   | q1 | count mod 3 = 1 | No |
   | q2 | count mod 3 = 2 | No |

   - Reading a `1` never changes the count of 0s, so every state has a self-loop on `1`.
   - Reading a `0` advances the remainder by one, cycling q0 → q1 → q2 → q0.
   - q0 is both the start and the only final state, which correctly accepts the empty string (zero 0s, and 0 is a multiple of 3).

   Regular expression
   ```
   1* ( 0 1* 0 1* 0 1* )*
   ```
   - `1*` allows any number of 1s at the start.
   - The group `0 1* 0 1* 0 1*` contains exactly three 0s with 1s freely mixed in, and the outer `*` repeats it any number of times — giving 0, 3, 6, 9 ... zeros.

   Traces
   - `101101` has two 0s → ends in q2 → rejected.
   - `010010` has three 0s → ends in q0 → accepted.

## 6. Design a finite automaton for an elevator. The elevator can be at one of two floors: Ground or First. There is one button that controls the elevator, and it has two values: Up or Down. Also, there are two lights in the elevator that indicate the current floor: Red for Ground and Green for First. *[SGFL Assistant General Engineer 2021 CMPCT 937 (ET: BUET)]*

Answer: This is a Moore machine — the output (the light) depends only on the current state, not on the input.

   - States: `G` = Ground floor, `F` = First floor
   - Input alphabet: `{Up, Down}`
   - Output: `Red` when in G, `Green` when in F
   - Start state: `G` (elevator rests on the ground floor)

   ```
   State diagram - a two-state Moore machine (the OUTPUT depends on the STATE)

        Down                                     Up
       ,-----,                                ,-----,
       |     |            Up                  |     |
       v     |      ------------------>       v     |
   -->  (  G  )                            (  F  )
             |      <------------------          |
             |            Down                   |
             +-----------------------------------+

   -->   start state
   G  =  GROUND floor   ->  output RED
   F  =  FIRST  floor   ->  output GREEN

   Pressing "Up" on the first floor, or "Down" on the ground floor,
   leaves the elevator where it is - the self-loops.
   ```

   Transition and output table

   | Current state | Input | Next state | Light shown |
   |---|---|---|---|
   | G (Ground) | Up | F | Green |
   | G (Ground) | Down | G | Red — already at the bottom |
   | F (First) | Up | F | Green — already at the top |
   | F (First) | Down | G | Red |

   Formal definition
   - `M = (Q, Σ, Δ, δ, λ, q₀)` where `Q = {G, F}`, `Σ = {Up, Down}`, output alphabet `Δ = {Red, Green}`, `q₀ = G`, and `λ(G) = Red`, `λ(F) = Green`.

   - The self-loops matter: pressing Down on the ground floor or Up on the first floor is a legal input that simply leaves the elevator where it is. Without them the automaton would be incomplete.
   - As a Mealy machine the output would be written on the arrows instead of the states, but a Moore machine matches this problem better because the light shows the FLOOR, not the button press.

## 7. What are the components of finite automation model? Difference between DFA and NFA. *[Sonali & Janata Bank Officer (IT/ICT) 2019 CMPCT 1103-1104 (ET: AUST)]*

Answer:

   Components of a finite automaton
   - A finite automaton is formally a 5-tuple `M = (Q, Σ, δ, q₀, F)`:
   - Q — a non-empty finite set of states.
   - Σ — a non-empty finite set of input symbols, the alphabet.
   - δ — the transition function, which decides the next state from the current state and input symbol.
   - q₀ — the start state, a member of Q.
   - F — the set of final (accepting) states, a subset of Q.

   Physically the model has three parts
   - Input tape — holds the input string, divided into cells.
   - Read head — reads one symbol at a time and moves only to the right.
   - Finite control — holds the current state and applies the transition function.

   DFA vs NFA

   | Point | DFA | NFA |
   |---|---|---|
   | Full form | Deterministic Finite Automaton | Non-deterministic Finite Automaton |
   | Transition function | `δ: Q × Σ → Q` — exactly one next state | `δ: Q × (Σ ∪ ε) → 2^Q` — a set of next states |
   | Epsilon (ε) moves | Not allowed | Allowed |
   | Transitions per symbol | Exactly one from each state | Zero, one or many |
   | Backtracking | Not needed | May be needed to explore all paths |
   | Construction | Harder to design | Easier to design |
   | Number of states | Usually more | Usually fewer |
   | Execution speed | Faster | Slower |
   | Power | Equal — both accept exactly the regular languages | Equal |

   - Key theorem: every NFA has an equivalent DFA, built by the subset construction. An NFA with `n` states may need up to `2ⁿ` DFA states, which is the price paid for the DFA's speed.
   - Practical consequence: a designer draws an NFA because it is easy, then converts it to a DFA for implementation.

   The machine and the hierarchy
   ![The Chomsky hierarchy with regular languages recognised by finite automata, context-free by pushdown automata, context-sensitive by linear bounded automata and recursively enumerable by Turing machines](images/chomsky-hierarchy-gfg.webp)

   *A finite automaton is the 5-tuple **(Q, Σ, δ, q₀, F)** — states, input alphabet, transition function, start state and accepting states. **DFA**: exactly one transition per state per symbol, no ε-moves, so it is deterministic. **NFA**: zero, one or many transitions per symbol, ε-moves allowed. They recognise exactly the same languages — every NFA can be converted to a DFA by subset construction — but the NFA is often far smaller and easier to design. (Diagram: GeeksforGeeks, "Chomsky Hierarchy in Theory of Computation".)*

## 8. Give regular expressions that generate, The language {w|w contains at least two a's, or exactly two b's}. *[Janata Bank Assistant System Administrator 2021 (ET: N/A)]*

Answer: Over the alphabet Σ = {a, b}, the regular expression is (a+b)*a(a+b)*a(a+b)* + a*ba*ba*

Here `+` means union (OR) and `*` means zero or more repeats.

The language is a union of two parts, so we build one expression for each part and join them with `+`.

Part 1: strings with at least two a's
- We need two a's. Anything at all may come before, between and after them.
- "Anything" over {a, b} is (a+b)*.
- So: (a+b)* a (a+b)* a (a+b)*

Part 2: strings with exactly two b's
- We need two b's and no more. So the other symbols can only be a's.
- Any run of a's (even empty) is a*. It can be before, between and after the two b's.
- So: a* b a* b a*

Join with union (the word "or" in the question):
- (a+b)*a(a+b)*a(a+b)*  +  a*ba*ba*

Check with examples

| String | at least two a's? | exactly two b's? | In language? |
|---|---|---|---|
| aa | yes | no | yes |
| bab | no | yes | yes |
| abba | yes | yes | yes |
| ab | no | no | no |
| bbb | no | no (three b's) | no |
| ε (empty) | no | no | no |

Points to note
- Do not write a*ba*ba* as (a+b)*b(a+b)*b(a+b)*. That second one means "at least two b's" and would wrongly accept bbb.
- The union keeps both parts separate. A string needs to meet only one of the two conditions.
- Other correct forms exist, for example b*ab*a(a+b)* for Part 1, because the first two a's can be found by skipping b's.

## 9. Design a DFA for 4 digit decimal number first digit must be odd. *[EGCB Assistant Engineer (ICT) 2022 (ET: BUET)]*

Answer: The DFA must accept exactly four decimal digits, where the first digit is odd (1, 3, 5, 7 or 9). It needs 6 states: a start state, three counting states, one final state after the 4th digit, and a dead state for everything else.

Formal definition
- Alphabet: `Σ = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}`
- Let `O = {1, 3, 5, 7, 9}` (odd digits), `E = {0, 2, 4, 6, 8}` (even digits), `D = Σ` (any digit).
- States: `Q = {q0, q1, q2, q3, q4, qd}`; start state `q0`; final state `F = {q4}`; `qd` = dead (trap) state.

Meaning of each state
- `q0`: nothing read yet.
- `q1`: first digit read and it was odd.
- `q2`: two digits read.
- `q3`: three digits read.
- `q4`: exactly four digits read (accept).
- `qd`: wrong first digit, or more than four digits (reject forever).

State diagram

```
          O          D          D          D
  -->(q0)----->(q1)----->(q2)----->(q3)----->((q4))
       |                                       |
       | E                                     | D
       v                                       v
      (qd) <-----------------------------------+
       ^ |
       +-+  D  (dead state loops on every digit)

  O = 1,3,5,7,9    E = 0,2,4,6,8    D = any digit 0-9
  ((q4)) = final state
```

Transition table

| State | Odd digit (1,3,5,7,9) | Even digit (0,2,4,6,8) |
|---|---|---|
| → q0 | q1 | qd |
| q1 | q2 | q2 |
| q2 | q3 | q3 |
| q3 | q4 | q4 |
| *q4 | qd | qd |
| qd | qd | qd |

Checking some strings
- `3802`: q0 -3-> q1 -8-> q2 -0-> q3 -2-> q4. Ends in final state, accepted.
- `2802`: q0 -2-> qd. Rejected (first digit even).
- `351`: ends in q3. Rejected (only 3 digits).
- `91234`: reaches q4 after 4 digits, the 5th digit goes to qd. Rejected.

Points to note
- The language is finite: 5 × 10 × 10 × 10 = 5000 strings, so a DFA must exist.
- A DFA needs a move for every symbol from every state. That is why the dead state `qd` is shown.
- The final state is only q4. Do not mark q1 to q3 as final, or shorter numbers will be accepted.

## 10. Construct a DFA of the following language. (W⊂ (a, b)* | every a in W is followed by at least two b's} *[Combined Bank Senior Officer (IT) 31.01.2022]*

Answer: The language is L = { w ∈ {a, b}* | every a in w is followed by at least two b's }. Its regular expression is `(b + abb)*`. The DFA has 4 states: q0 (start and final), q1 (an a was read, need 2 b's), q2 (ab was read, need 1 more b) and qd (dead state).

(The question prints "W⊂" and mixes brackets; it means w ∈ {a, b}*.)

Idea
- Any number of b's is always fine.
- As soon as we read an a, the next two symbols must both be b.
- If another a comes before those two b's, the string can never be accepted, so we go to a dead state.
- The empty string ε has no a, so it is accepted.

State diagram
```
             b
           +---+
           |   |
           v   |
   --->  ((q0))-+
           |  ^
         a |  |  b
           v  |
          (q1)  ---b--->  (q2)
           |                |
         a |                | a
           v                v
          (qd) <------------+
          |  ^
          +--+
          a, b

   ((q0)) = start state and final state
   q2 --b--> q0  (the second b completes "abb")
```

Transition table

| State | on a | on b |
|---|---|---|
| → *q0 | q1 | q0 |
| q1 | qd | q2 |
| q2 | qd | q0 |
| qd | qd | qd |

(→ = start state, * = final state)

Formal definition
```
   M = (Q, Σ, δ, q0, F)
   Q = {q0, q1, q2, qd},  Σ = {a, b},  F = {q0}
```

Test strings
```
   abb    : q0 -a-> q1 -b-> q2 -b-> q0          accepted
   babbb  : q0 -b-> q0 -a-> q1 -b-> q2 -b-> q0 -b-> q0   accepted
   ab     : q0 -a-> q1 -b-> q2                  rejected (ends in q2)
   abab   : q0 -a-> q1 -b-> q2 -a-> qd ...      rejected
   aabb   : q0 -a-> q1 -a-> qd ...              rejected
```

Points to note
- q1 and q2 are not final, because a string ending in "a" or "ab" still has an a without two b's after it.
- The dead state is needed to make the DFA complete (every state has a move on every symbol).

## 11. 5. (b) Draw transition system for a*(ba*)*. (6 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

Answer: The transition system of `a*(ba*)*` is drawn below. It accepts every string of `a` and `b` (also the empty string), so it reduces to one state that is both initial and final, with a loop on `a` and `b`.

Key term
- A transition system (transition graph) is a directed graph. Circles are states, and each arrow has an input symbol or `ε` (empty move). A string is accepted if some path from the initial state to a final state spells it.

Step 1: Break the expression into parts
```
a*        -> a loop labelled a on a state
ba*       -> one b, then a loop labelled a
(ba*)*    -> go back by ε, so ba* can repeat 0 or more times
```

Step 2: Transition system with ε-moves
```
        a                              a
      +---+                          +---+
      |   v                          |   v
      +-(q0)-----ε---->((q1))---b---->(q2)
 start ->               ^              |
                        |              |
                        +------ε-------+
```
- `q0` is the initial state. Its loop reads `a*`.
- `q1` is the final state (double circle). Here zero or more `ba*` blocks are finished.
- From `q1`, `b` goes to `q2`. The loop on `q2` reads `a*`. Then `ε` goes back to `q1`.

| State | a | b | ε |
|---|---|---|---|
| -> q0 | q0 | - | q1 |
| * q1 (final) | - | q2 | - |
| q2 | q2 | - | q1 |

Step 3: Remove the ε-moves
```
ε-closure(q0) = {q0, q1}        contains q1, so it is final
ε-closure(q2) = {q2, q1}        contains q1, so it is final
```

| State | a | b |
|---|---|---|
| -> * q0 | q0 | q2 |
| * q2 | q2 | q2 |

Both states are final, and from both of them every symbol leads to a final state. So they are equivalent and can be joined.

Step 4: Simplified transition system
```
              a, b
             +----+
             |    v
 start --->  ((q0))
```

Check with some strings

| String | Split as a*(ba*)* | Accepted |
|---|---|---|
| ε | nothing | Yes |
| aa | aa | Yes |
| b | b | Yes |
| aabab | aa, ba, b | Yes |
| bba | b, ba | Yes |

Final answer: `a*(ba*)* = (a + b)*`, so one state `q0`, both initial and final, with a self-loop on `a` and `b`, is enough.

Points to note
- Why they are equal: cut any string just before each `b`. The part before the first `b` is `a*`, and each later part starts with one `b` followed by some `a`s, that is `ba*`.
- In the exam, draw the ε-version first to show the method, then the simplified one.

# Compiler vs Interpreter (10)

## 1. What are a compiler, an interpreter, and an assembler? Explain their functions and differences. *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: A `compiler`, an `interpreter`, and an `assembler` are language translator programs. They convert human-written source code into `machine code` (binary `0`s and `1`s) that the CPU can execute.

   ![Diagram comparing how a compiler translates a whole program at once versus how an interpreter runs it line by line](images/compiler-vs-interpreter-gfg.png)

   *How a compiler and an interpreter translate source code differently. (Diagram: GeeksforGeeks, "Compiler vs Interpreter".)*

   Functions of Each Translator
   - **Compiler:** Takes an entire program written in a high-level language (like C or C++) and translates it all at once into an executable machine-code file before the program runs. It also reports all syntax errors together after scanning the whole file.
   - **Interpreter:** Reads a high-level language program (like Python or JavaScript) and translates and runs it **line by line**. It does not produce a separate `.exe` file, and it stops immediately as soon as it hits an error on a line.
   - **Assembler:** Translates low-level `assembly language` (short mnemonics like `MOV`, `ADD`, `SUB`) into machine code. Because assembly instructions map closely to CPU instructions, the translation is direct and very fast.

   Key Differences

   | Feature | Compiler | Interpreter | Assembler |
   |---|---|---|---|
   | Input Language | High-level (C, C++, Java) | High-level (Python, JS) | Low-level (Assembly) |
   | Translation Method | Whole program at once | Line by line at runtime | Direct mnemonic-to-binary |
   | Output File | Creates executable/object file | No separate machine file | Creates object code |
   | Execution Speed | Fast after compilation | Slower (translates every run) | Very fast (close to hardware) |
   | Error Reporting | Lists all errors together | Stops at the first error line | Reports errors during pass |
   | Memory Needed | More memory | Less memory | Minimal memory |

## 2. What are Compilers and Interpreters? Briefly describe their role and differences. Write some key points on the advantages and disadvantages of Open Source Software. *[Senior Officer (IT) (Job ID: 10225) 22.05.2026 (ET: N/A)]*

Answer:

   (a) Compiler
   - A system program that translates the entire source code of a high-level language into machine code (object code) in one pass, before execution begins.
   - Role: scans the whole program, reports all errors together, optimises the code and produces a standalone executable file.

   (b) Interpreter
   - A system program that reads the source code line by line, translates each line and executes it immediately.
   - Role: no separate executable is produced; translation happens fresh on every run.

   (c) Differences

   | Point | Compiler | Interpreter |
   |---|---|---|
   | Translation | Whole program at once | Line by line |
   | Output | Executable file | None |
   | Speed of execution | Fast | Slow |
   | Error reporting | All errors after full scan | Stops at the first error |
   | Memory | Higher | Lower |
   | Examples | C, C++, Go | Python, JavaScript, PHP |

   (d) Open Source Software — advantages
   - Free of licence cost, which suits government and educational budgets.
   - Source code is visible, so it can be audited for security and back doors.
   - Freely modifiable to fit local needs.
   - Large community support and fast bug fixes.
   - No vendor lock-in; the software cannot be discontinued out from under the user.
   - Often more stable and secure, because many eyes review the code.

   (e) Open Source Software — disadvantages
   - No guaranteed commercial support or SLA unless paid separately.
   - Documentation and user interface are sometimes weaker.
   - Requires in-house technical skill to install, customise and maintain.
   - Compatibility problems with proprietary formats and hardware drivers.
   - Some projects are abandoned by their maintainers.
   - Hidden costs in training, integration and support can offset the free licence.

   Where each one sits
   ![A compiler producing an executable from the entire source program, beside an interpreter executing the source statement by statement](images/compiler-vs-interpreter-gfg.png)

   *Both translate high-level source into something the machine can run; they differ only in **when** and **how much** they translate at a time. Hybrids exist: Java compiles to bytecode and then interprets or JIT-compiles it. (Diagram: GeeksforGeeks, "Compiler vs Interpreter".)*

## 3. b) Write down the difference between Interpreter and Compiler? *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1036 (ET: BUET)], [BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 672 (ET: N/A)], [CAAB Assistant Programmer (AP) 2022 CMPCT 725 (ET: N/A)], [PGCB Sub-Assistant Engineer (CSE) 30.09.2021 CMPCT 865 (ET: BUET)], [Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)], [BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 678 (ET: N/A)]*

Answer: A compiler translates the WHOLE program into machine code before running it. An interpreter translates and executes ONE LINE at a time.

   | Point | Compiler | Interpreter |
   |---|---|---|
   | Translation unit | The entire program at once | One statement at a time |
   | Output file | Produces an object / executable file | Produces no separate file |
   | Execution speed | Fast — translation is already done | Slow — translation happens during every run |
   | Error reporting | Reports all errors together after scanning the whole program | Stops at the first error it meets |
   | Debugging | Harder, errors are listed in bulk | Easier, the failing line is pointed out directly |
   | Memory use | More, because the object code is stored | Less, no object code is kept |
   | Re-translation | Once; the executable runs many times | Every single run re-translates |
   | Portability | The executable is machine specific | The same source runs anywhere the interpreter exists |
   | Examples | C, C++, Java (to bytecode), Go, Rust | Python, JavaScript, Ruby, PHP, BASIC |

   - Java uses both: `javac` compiles source to bytecode, then the JVM interprets or JIT-compiles that bytecode — which is why Java is called "compiled and interpreted".
   - Rule of thumb: use a compiler when execution speed matters, an interpreter when quick development and portability matter.

   The two translators side by side
   ![A compiler translating the whole source program into machine code once before execution, next to an interpreter translating and executing the source one statement at a time](images/compiler-vs-interpreter-gfg.png)

   *A **compiler** reads the whole program, reports every error together, and produces a separate executable — slow to build, fast to run, and the source need not be present afterwards (C, C++). An **interpreter** translates and runs **line by line**, stops at the first error, and needs the source and the interpreter every time — slower to run, but far easier to debug and test (Python, JavaScript, PHP). (Diagram: GeeksforGeeks, "Compiler vs Interpreter".)*

## 4. (a) Difference between interpreter and compiler. Write down the phases of a compiler. *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 488 (ET: N/A)]*

Answer:

   (a) Interpreter vs compiler

   | Point | Compiler | Interpreter |
   |---|---|---|
   | Working | Translates the whole program before running | Translates and runs one line at a time |
   | Object code | Generated and stored | Not generated |
   | Execution speed | Fast | Slow |
   | Errors | All reported after a full scan | First error stops execution |
   | Memory requirement | Higher | Lower |
   | Examples | C, C++, Java (javac) | Python, JavaScript, Ruby |

   (b) Phases of a compiler — six phases, in order

   ![The phases of a compiler: lexical analysis, syntax analysis, semantic analysis, intermediate code generation, code optimization and code generation, with the symbol table and the error handler running alongside every phase](images/compiler-phases-gfg.webp)

   *Note the two vertical boxes on the side. The **symbol table** and the **error handler** are not phases — every phase reads and writes them, which is why they are drawn beside the chain rather than inside it. (Diagram: GeeksforGeeks, "Phases of a Compiler".)*

   ```
   Source code
        |
   1. LEXICAL ANALYSIS   (scanner)        -> token stream
        |
   2. SYNTAX ANALYSIS    (parser)         -> parse tree / syntax tree
        |
   3. SEMANTIC ANALYSIS                   -> annotated syntax tree
        |
   4. INTERMEDIATE CODE GENERATION        -> three-address code
        |
   5. CODE OPTIMIZATION                   -> optimised intermediate code
        |
   6. CODE GENERATION                     -> target machine / assembly code
        |
   Target machine code

   Alongside every phase:  SYMBOL TABLE  and  ERROR HANDLER
   ```

   - Lexical analysis — scans the character stream, groups characters into lexemes and outputs tokens such as `id`, `num`, `+`, `if`. Removes whitespace and comments.
   - Syntax analysis (parsing) — checks the token sequence against the language grammar and builds a parse tree. Reports syntax errors such as a missing semicolon.
   - Semantic analysis — checks meaning: type compatibility, undeclared variables, wrong number of function arguments. Produces an annotated parse tree.
   - Intermediate code generation — produces a machine-independent representation such as three-address code, which makes the compiler portable across target machines.
   - Code optimization — improves the intermediate code by removing dead code, folding constants and moving loop-invariant computations out of loops.
   - Code generation — converts the optimised intermediate code into target machine code, allocating registers and memory.

   - Two supporting components run alongside all six phases: the symbol table manager, which stores identifier names, types and scopes, and the error handler.

   The phases of a compiler
   ![The phases of compilation: lexical analysis, syntax analysis, semantic analysis, intermediate code generation, code optimisation and code generation, with the symbol table and error handler alongside every phase](images/compiler-phases-gfg.webp)

   *Six phases in two halves. The **front end** — lexical analysis (source → tokens), syntax analysis (tokens → parse tree), semantic analysis (type checking) — understands the program. The **back end** — intermediate code, optimisation, final code generation — produces the output. The **symbol table** and the **error handler** run alongside all six. (Diagram: GeeksforGeeks, "Phases of a Compiler".)*

## 5. Define an Interpreted language. *[Titas Gas Assistant Engineer (CSE) 2021 CMPCT 823 (ET: BUET)]*

Answer: An interpreted language is a programming language whose programs are executed directly by an interpreter, which reads and runs the source code one statement at a time, without producing a separate compiled executable file.

   Characteristics
   - No separate compilation step — the source file itself is run.
   - Translation happens at run time, on every execution.
   - Errors surface only when the failing line is actually reached.
   - Slower than compiled languages, because translation is repeated.
   - Highly portable — the same source runs on any machine that has the interpreter.
   - Usually dynamically typed, and supports interactive shells (REPL).

   Examples
   - Python, JavaScript, Ruby, PHP, Perl, BASIC, Lisp.

   - Modern reality: the line has blurred. Python compiles source to `.pyc` bytecode, which is then interpreted. Java compiles to bytecode which the JVM interprets and JIT-compiles. So "interpreted" describes the usual execution model, not an absolute property of the language.
   - Contrast: a compiled language such as C is translated fully to machine code before running, giving speed at the cost of a build step and platform-specific binaries.

   What "interpreted" means
   ![An interpreter reading source code and executing it one statement at a time, with no separate executable produced](images/compiler-vs-interpreter-gfg.png)

   *An interpreted language is one whose standard implementation **executes the source directly** rather than compiling it to a native binary first. The property belongs to the implementation, not the language — there are C interpreters and Python compilers. (Diagram: GeeksforGeeks, "Compiler vs Interpreter".)*

## 6. Difference between compiler and interpreter with example? *[Bangladesh Competition Commission Programmer 2019 CMPCT 1059 (ET: DU)]*

Answer:

   | Point | Compiler | Interpreter |
   |---|---|---|
   | Translation | Entire program in one go | One line at a time |
   | Output | Object / executable file | No file produced |
   | Execution | Runs the executable, so it is fast | Translates while running, so it is slow |
   | Error detection | Lists all errors after scanning everything | Halts at the first error |
   | Debugging | Comparatively harder | Easier — the exact failing line is shown |
   | Memory | More, the object code is stored | Less |
   | Examples | C, C++, Go, Rust | Python, JavaScript, PHP, Ruby |

   Example showing the practical difference
   ```c
   // C — compiled
   printf("Line 1\n");
   printf("Line 2\n"   // missing bracket and semicolon
   printf("Line 3\n");
   ```
   - The C compiler refuses to build. NOTHING runs — not even Line 1 — because compilation fails before execution starts.

   ```python
   # Python — interpreted
   print("Line 1")
   print("Line 2"        # syntax error here
   print("Line 3")
   ```
   - With a runtime error instead of a syntax error, Python would print `Line 1` first and only then fail. Partial execution before the error is the visible signature of an interpreter.

   - Java sits in between: `javac Hello.java` compiles to `Hello.class` bytecode, then `java Hello` has the JVM interpret and JIT-compile it. This gives both portability and reasonable speed.

   One pass or many
   ![A compiler and an interpreter shown processing the same source program in different ways](images/compiler-vs-interpreter-gfg.png)

   *Examples to quote: compiled — **C, C++, Go, Rust**; interpreted — **Python, JavaScript, Ruby, PHP**; hybrid — **Java, C#**. (Diagram: GeeksforGeeks, "Compiler vs Interpreter".)*

## 7. Compiler and Interpreter-এর মধ্যে পার্থক্য লিখুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1080 (ET: N/A)], [15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

Answer:

   | Point | Compiler | Interpreter |
   |---|---|---|
   | Meaning | Translates the complete source program into machine code before execution | Translates and executes the source program statement by statement |
   | Scanning | The whole program is scanned once | Each line is scanned every time it runs |
   | Object code | Produced and saved as a file | Never produced |
   | Speed | Execution is fast, compilation is a one-time cost | Execution is slow, translation repeats every run |
   | Error message | All errors are listed together after the scan | Only the first error is reported, then it stops |
   | Debugging | Harder, since errors come in bulk | Easier, since the failing line is identified immediately |
   | Memory usage | Higher — the object code occupies space | Lower — nothing extra is stored |
   | Portability | The executable runs only on the target machine type | The same source runs wherever the interpreter is installed |
   | Language examples | C, C++, Java (to bytecode), Pascal, Go | Python, JavaScript, PHP, Ruby, BASIC |

   - Both start the same way — both convert source text into tokens and both usually build a parse tree. They diverge only at the point of execution.
   - Java deliberately uses both stages, which is why it is described as "write once, run anywhere".

   দুটি অনুবাদকের পার্থক্য
   ![A compiler translating an entire program before running it, beside an interpreter translating and running it line by line](images/compiler-vs-interpreter-gfg.png)

   ***Compiler** — পুরো প্রোগ্রাম একবারে অনুবাদ করে, সব ভুল একসঙ্গে জানায়, আলাদা executable তৈরি করে; চালানো দ্রুত। **Interpreter** — এক লাইন করে অনুবাদ ও চালায়, প্রথম ভুলেই থেমে যায়, আলাদা ফাইল তৈরি করে না; চালানো ধীর কিন্তু ডিবাগ করা সহজ। (Diagram: GeeksforGeeks, "Compiler vs Interpreter".)*

## 8. Difference between Interpreter and Compiler. *[Palli Sanchay Bank Assistant Database Administrator 2018 CMPCT 1169 (ET: N/A)]*

Answer:

   | Point | Interpreter | Compiler |
   |---|---|---|
   | Translation unit | One statement at a time | The whole program at once |
   | Execution | Translates and runs immediately | Translates first, runs afterwards |
   | Output file | None | Object / executable file |
   | Speed | Slower, translation repeats on every run | Faster, translation happens once |
   | Errors | Reports the first error and halts | Reports every error after the full scan |
   | Debugging | Easier | Harder |
   | Memory | Requires less | Requires more |
   | Suitable for | Scripting, rapid development, learning | Production software where speed matters |
   | Examples | Python, JavaScript, Ruby, PHP | C, C++, Go, Rust |

   - Both perform lexical and syntax analysis; the difference lies in whether machine code is produced in advance or execution is done directly from the parsed form.
   - A modern hybrid is the JIT (Just-In-Time) compiler used by Java and JavaScript engines, which interprets first and compiles the hot code paths while the program runs — combining the fast start of an interpreter with the speed of a compiler.

   Compiler against interpreter
   ![The compiler path producing an executable and the interpreter path executing source directly](images/compiler-vs-interpreter-gfg.png)

   *Four points of difference worth memorising: **when** translation happens, **how errors are reported**, whether an **object file** is produced, and **execution speed**. (Diagram: GeeksforGeeks, "Compiler vs Interpreter".)*

## 9. 1 (d) What is Just in Time (JIT) compiler? How does it support machine independent programming? 4 *[46th BCS Computer Science (971) (ET: BPSC)]*

Answer: A Just-in-Time (JIT) compiler is a part of a runtime system (like the Java Virtual Machine or .NET CLR) that converts platform-neutral bytecode into native machine code while the program is running. It supports machine-independent programming because the program is shipped as bytecode, and each machine's own JIT turns that same bytecode into code for its own CPU.

How a JIT compiler works
- Step 1: The source code is compiled once into bytecode (Java `.class` files, .NET IL). Bytecode is not tied to any CPU.
- Step 2: The virtual machine starts running the bytecode with an interpreter, one instruction at a time.
- Step 3: The VM counts how often each method runs. When a method becomes "hot" (used many times), the JIT compiles it into native machine code.
- Step 4: The native code is kept in a code cache. Later calls run this fast native code directly, not the interpreter.
- Step 5: The JIT can optimize using run-time information (for example method inlining, removing unused code).

```
  Source code (.java)
        |
        |  javac (once, on any machine)
        v
  Bytecode (.class)  <-- same file for every platform
        |
   +----+-----------------+
   |                      |
  JVM on Windows/x86     JVM on Linux/ARM
  (interpreter + JIT)    (interpreter + JIT)
   |                      |
  x86 machine code       ARM machine code
```

How it supports machine-independent programming
- The programmer writes and compiles the program once. The output (bytecode) runs on any machine that has the virtual machine. This is the idea "Write Once, Run Anywhere".
- Only the JVM/JIT is machine-specific. The JIT on each platform knows that CPU's instruction set and produces the right native code.
- So portability comes from bytecode, and speed comes from the JIT. Without JIT, bytecode would only be interpreted, which is slow.

Comparison

| Point | Interpreter | JIT compiler | Ahead-of-time compiler (C) |
|---|---|---|---|
| When code is translated | Every time, line by line | At run time, hot code once | Before running |
| Portability of shipped file | High | High (bytecode) | Low (machine code) |
| Speed | Slow | Fast after warm-up | Fast |

Points to note
- JIT adds a small start-up delay (warm-up time), because compiling takes CPU time and memory.
- Examples: Java HotSpot JIT, .NET CLR JIT, JavaScript V8 engine.
- Do not confuse JIT with the `javac` compiler: `javac` makes bytecode; the JIT makes machine code.

## 10. ৫ (ক) অনুবাদক সফটওয়্যার কী? এর প্রকারভেদ আলোচনা করুন *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

Answer: (Answered in English, as required for IT topics.) Translator software is system software that changes a program written in one language into another language, usually into machine language, so that the computer can run it. It is of three types: assembler, compiler and interpreter.

Why it is needed
- We write programs in high-level language (C, Java, Python) or assembly language.
- The CPU understands only machine language (0 and 1). A translator does this conversion and also reports the errors.

```
Source program ---> [ Translator ] ---> Object program (machine code)
(C, assembly)            |
                         +---> error messages
```

(i) Assembler
- Translates assembly language (`MOV A, B`) into machine code.
- One assembly instruction usually becomes one machine instruction.
- Examples: MASM, NASM, TASM.

(ii) Compiler
- Reads the whole high-level program, translates it at once and makes an object or executable file.
- After that the program runs fast without translating again. All errors are listed together.
- Examples: GCC (C, C++), Go compiler.

(iii) Interpreter
- Translates and runs the program one statement at a time. It makes no separate object file.
- It stops at the first error, so finding mistakes is easy, but the program runs slower.
- Examples: Python, Ruby, BASIC interpreters.

Comparison

| Point | Assembler | Compiler | Interpreter |
|---|---|---|---|
| Input language | Assembly | High-level | High-level |
| Way of working | Whole program | Whole program at once | One statement at a time |
| Object file | Yes | Yes | No |
| Running speed | Fast | Fast | Slow |
| Error report | After translation | All errors together | Stops at the first error |

![A compiler translating an entire program before running it, beside an interpreter translating and running it line by line](images/compiler-vs-interpreter-gfg.png)

*A compiler translates the whole program first; an interpreter translates and runs it line by line.*

Points to note
- Java uses both: `javac` compiles the source to bytecode, and then the JVM interprets or compiles the bytecode while running.
- A translator is system software, not application software.
- Linker and loader are not translators. They join the object files and put the program into memory.

# Lexical Analysis & Compiler Phases (7)

## 1. (a) How does a compiler handle comments in source code? *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 483 (ET: N/A)]*

Answer: Comments are removed during lexical analysis, the very first phase of the compiler. They never reach the parser and never appear in the generated code.

   How it works
   - The lexical analyzer (scanner) reads the source character by character.
   - When it sees the start of a comment — `//` in C or `/*` — it enters a "comment" state.
   - In that state it keeps consuming characters WITHOUT producing any token, until it finds the terminator: a newline for `//`, or `*/` for a block comment.
   - It then returns to the normal state and continues tokenizing.
   - So no token is emitted for a comment. It is treated exactly like whitespace.

   Why comments are removed so early
   - Comments carry no meaning for the program's behaviour, so keeping them would only complicate the grammar and the parser.
   - Removing them, along with whitespace and blank lines, shrinks the input the parser has to handle.

   Points worth noting
   - Comments still occupy line positions, so the scanner counts newlines inside them to keep error line numbers correct.
   - Comments inside a STRING LITERAL are not comments — `printf("// not a comment");` prints the text. The scanner must be in the string state, not the comment state.
   - An unterminated `/*` is a lexical error, because the scanner reaches end of file while still inside the comment state.
   - Nested block comments are not allowed in C; `/* /* */ */` ends at the first `*/`.
   - Documentation comments such as Javadoc are an exception — a separate tool reads them, but the compiler itself still discards them.

   Where comments are removed
   ![The compiler phases from lexical analysis through syntax and semantic analysis to code generation, with the symbol table and error handler spanning them](images/compiler-phases-gfg.webp)

   *Comments never reach the compiler proper. The **lexical analyser** (or the preprocessor, in C) strips them along with whitespace while producing the token stream, so by the time the parser runs they no longer exist. That is why a comment can never cause a syntax error — unless the comment itself is unterminated. (Diagram: GeeksforGeeks, "Phases of a Compiler".)*

## 2. What is the total number of tokens that will be generated by the logical analyzer for the C statement given below? You can disigned the spaces: *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 447 (ET: BUET)]*
   Power=bpdb*(nuclear+coal+hydro)

Answer: The C statement was not printed with the question, so the counting method is shown on a representative statement.

   How a lexical analyzer counts tokens
   - A token is the smallest meaningful unit: keyword, identifier, constant, string literal, operator or punctuation symbol.
   - Whitespace, tabs, newlines and comments are NOT tokens — they only separate tokens.

   Worked example — `printf("i = %d, &i = %x", i, &i);`

   | # | Token | Type |
   |---|---|---|
   | 1 | `printf` | Identifier |
   | 2 | `(` | Punctuation |
   | 3 | `"i = %d, &i = %x"` | String literal — the WHOLE string is one token |
   | 4 | `,` | Punctuation |
   | 5 | `i` | Identifier |
   | 6 | `,` | Punctuation |
   | 7 | `&` | Operator |
   | 8 | `i` | Identifier |
   | 9 | `)` | Punctuation |
   | 10 | `;` | Punctuation |

   - Total = 10 tokens.

   The two traps in this kind of question
   - A string literal counts as ONE token no matter how long it is, and whatever is inside it (`%d`, `&`, spaces, commas) is never tokenized.
   - Every bracket, comma and semicolon is a separate token, which students often forget to count.

   Second example — `int a = b + 5;`
   - `int`, `a`, `=`, `b`, `+`, `5`, `;` → 7 tokens. Spaces are ignored, so `int a=b+5;` gives exactly the same count.

   What a token is
   ![The lexical analysis phase converting a stream of characters into tokens, feeding the syntax analyser](images/compiler-phases-gfg.webp)

   *The lexical analyser groups characters into **tokens** — keywords, identifiers, constants, operators and punctuation. `int a = b + 10;` yields nine: `int`, `a`, `=`, `b`, `+`, `10`, `;` … counting each operator and separator individually is exactly what these questions test. (Diagram: GeeksforGeeks, "Phases of a Compiler".)*

## 3. Why we optimize algorithm when it runs in compile time? *[JGTDSL Assistant Engineer (CSE) 08.10.2021 CMPCT 858 (ET: N/A)]*

Answer: Code optimization is done at COMPILE time because it is a one-time cost that pays off on every single run of the program.

   Reasons for optimizing at compile time
   - Pay once, benefit forever — the program is compiled once but executed thousands of times. Time spent optimizing during compilation is amortised across every run.
   - No run-time overhead — an optimization performed while running would itself consume CPU cycles, cancelling part of the benefit.
   - Full program visibility — at compile time the whole source is available, so the compiler can see across functions and loops. At run time only the current instruction is in view.
   - Faster execution — removing redundant work directly reduces the number of instructions executed.
   - Less memory and power — fewer instructions and better register use mean smaller code and lower energy consumption, which matters on embedded and mobile devices.

   Typical compile-time optimizations
   - Constant folding — `x = 4 * 5;` becomes `x = 20;` at compile time, so the multiplication never runs.
   - Dead code elimination — code that can never execute, or whose result is never used, is removed.
   - Loop-invariant code motion — a computation that gives the same result every iteration is moved outside the loop.
   - Common subexpression elimination — `a*b` computed twice is computed once and reused.
   - Strength reduction — `x * 2` becomes `x << 1`, which is cheaper.
   - Inline expansion — a small function body replaces the call, removing call overhead.

   - Balance to note: heavy optimization makes compilation slower and can make debugging harder, since the generated code no longer matches the source line by line. This is why compilers offer levels such as `-O0` for development and `-O2` or `-O3` for release builds.
   - JIT compilers do optimize at run time, but only because they can observe actual execution behaviour — a different trade-off, not a replacement.

## 4. Explain Semantic Error in a context of Compiler. *[SGFL Assistant General Engineer 2021 CMPCT 935 (ET: BUET)]*

Answer: A semantic error is an error of MEANING. The statement follows the grammar of the language correctly, so it passes syntax analysis, but it makes no sense according to the language's rules. It is caught in the third phase of the compiler, semantic analysis.

   Common semantic errors
   - Type mismatch — `int x = "hello";` assigning a string to an integer.
   - Undeclared variable — using `y` when `y` was never declared.
   - Multiple declaration — declaring the same identifier twice in one scope.
   - Wrong number or type of arguments — calling `add(5)` when `add` needs two parameters.
   - Return type mismatch — a function declared `int` returning a string.
   - Operator misuse — applying `%` to floating-point operands in C.
   - Array misuse — indexing a non-array variable, or using a non-integer subscript.
   - Scope violation — accessing a variable outside the block where it was declared.

   How the compiler detects them
   - The semantic analyzer walks the parse tree produced by the parser.
   - It consults the symbol table, which stores each identifier's name, type and scope, and checks every use against it.
   - Type checking is the largest part of this work; the result is an annotated parse tree carrying type information.

   Where it sits among error types

   | Error type | Detected in | Example |
   |---|---|---|
   | Lexical | Lexical analysis | Illegal character `@` in an identifier |
   | Syntax | Syntax analysis | Missing semicolon, unbalanced brace |
   | Semantic | Semantic analysis | `int x = "hello";` |
   | Run-time | While executing | Division by zero |
   | Logical | Never automatically | Using `+` instead of `-` |

   - Key distinction to state clearly: a syntax error breaks the grammar rules; a semantic error obeys the grammar but violates the meaning rules. `int x = "hello";` is perfectly well-formed as a declaration — the problem is only that the types do not match.

   Which phase catches which error
   ![The six phases of a compiler with the error handler operating alongside each of them](images/compiler-phases-gfg.webp)

   *A **semantic error** is one the **semantic analysis** phase catches: the program is grammatically perfect but meaningless — assigning a string to an int, calling an undeclared function, passing the wrong number of arguments, using an undeclared variable. Syntax analysis has already passed by then; the sentence is well formed but does not mean anything legal. (Diagram: GeeksforGeeks, "Phases of a Compiler".)*

## 5. (খ) Parsing কী? Top-down parsing and bottom-up parsing সম্পর্কে লিখুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1070 (ET: N/A)]*

Answer: Parsing, or syntax analysis, is the second phase of a compiler. It takes the token stream from the lexical analyzer and checks whether it can be produced by the grammar of the language, building a parse tree in the process. If no tree can be built, a syntax error is reported.

   Top-down parsing
   - Builds the parse tree from the ROOT (start symbol) down to the LEAVES (tokens).
   - It repeatedly expands non-terminals, trying to derive the input string, and uses leftmost derivation.
   - Methods: recursive descent parsing, and predictive LL(1) parsing driven by a parsing table.
   - Advantages: simple to write by hand, and the code closely mirrors the grammar.
   - Limitations: cannot handle left recursion (`E → E + T` loops forever), so the grammar must be rewritten. It also needs left factoring when two rules start alike.

   Bottom-up parsing
   - Builds the parse tree from the LEAVES up to the ROOT.
   - It repeatedly reduces groups of symbols back to the non-terminal that produces them, using rightmost derivation in reverse. This is called shift-reduce parsing.
   - Methods: LR(0), SLR(1), LALR(1) and CLR(1). Tools like YACC and Bison generate LALR(1) parsers.
   - Advantages: handles a much larger class of grammars, including left recursion, so the natural grammar can be used unchanged.
   - Limitations: harder to construct by hand, which is why it is almost always machine generated.

   | Point | Top-down | Bottom-up |
   |---|---|---|
   | Tree построение direction | Root to leaves | Leaves to root |
   | Derivation used | Leftmost | Rightmost, in reverse |
   | Left recursion | Not allowed | Allowed |
   | Grammar class handled | Smaller (LL) | Larger (LR) |
   | Main action | Expand a non-terminal | Reduce a handle |
   | Implementation | Often hand written | Usually tool generated |
   | Examples | Recursive descent, LL(1) | SLR, LALR, CLR, YACC |

   - In practice, hand-written compilers often use recursive descent for readability, while production compilers use LALR(1) generated by a parser generator.

   Parsing is the second phase
   ![The compiler pipeline with syntax analysis building a parse tree from the token stream produced by lexical analysis](images/compiler-phases-gfg.webp)

   *Parsing checks the token stream against the grammar and builds a **parse tree**. **Top-down** parsing starts at the start symbol and works towards the input (recursive descent, LL) — easy to write by hand but cannot handle left recursion. **Bottom-up** parsing starts from the input and reduces towards the start symbol (shift-reduce, LR) — more powerful, and what parser generators produce. (Diagram: GeeksforGeeks, "Phases of a Compiler".)*

## 6. 5 (d) Compare and Contrast among lexical analysis, syntax analysis and semantic analysis.4 *[46th BCS Computer Science (971) (ET: BPSC)]*

Answer: Lexical, syntax and semantic analysis are the first three phases of a compiler. Lexical analysis breaks the source into tokens (valid words), syntax analysis checks that the tokens follow the grammar (valid sentence), and semantic analysis checks that the program has a valid meaning (types, declarations, scope).

![The phases of a compiler: lexical analysis, syntax analysis, semantic analysis, intermediate code generation, code optimization and code generation, all using the symbol table and error handler](images/compiler-phases-gfg.webp)

*The three analysis phases come first and form the front end of the compiler.*

How they are alike
- All three are analysis (front-end) phases. They read and check the program; they do not produce machine code.
- All three use the symbol table and report errors to the error handler.
- Each one passes its output to the next: tokens, then parse tree, then annotated tree.

How they differ

| Point | Lexical analysis | Syntax analysis | Semantic analysis |
|---|---|---|---|
| Other name | Scanner / lexer | Parser | Semantic analyzer / type checker |
| Input | Stream of characters | Stream of tokens | Parse tree (syntax tree) |
| Output | Tokens | Parse tree / AST | Annotated syntax tree |
| Checks | Valid words (identifiers, numbers, keywords) | Grammar (structure) | Meaning (types, declarations, scope) |
| Formal tool | Regular expressions, finite automata | Context-free grammar, pushdown automata | Attribute grammar, symbol table |
| Typical error | Illegal character like `@` in `int a@b;` | Missing `;` or `)` | Adding `int` to a string, undeclared variable |
| Also does | Removes spaces and comments | Builds tree structure | Type conversion (coercion) |

Example with `int x = y + 5;`
- Lexical: tokens are `int`(keyword), `x`(id), `=`(op), `y`(id), `+`(op), `5`(number), `;`.
- Syntax: checks the order "type id = expression ;" matches the grammar and builds the tree.
- Semantic: checks that `y` is declared and that `y + 5` gives a value that can be stored in an `int`.

```
        =
       / \
      x   +
         / \
        y   5
```

Points to note
- Lexical analysis is "spelling", syntax analysis is "grammar", semantic analysis is "meaning".
- A program can be syntactically correct but semantically wrong, for example `int a = "hello";`.
- Type checking is the main job of semantic analysis.

## 7. 6(a) What are the steps of operation of a compiler? Describe the tasks of each of the steps. *[47th BCS Computer Science (971) (ET: BPSC)]*

Answer: A compiler works in six steps (phases): lexical analysis, syntax analysis, semantic analysis, intermediate code generation, code optimization and code generation. Two helpers, the symbol table and the error handler, work with all the phases.

![The phases of a compiler from lexical analysis to code generation, with the symbol table and error handler connected to every phase](images/compiler-phases-gfg.webp)

The first three phases analyse the source program (front end). The last phases build the target program (back end).

Tasks of each step

Lexical analysis (scanner)
- Reads the source code character by character and groups the characters into tokens: keywords, identifiers, operators, constants.
- Removes white space and comments.
- Puts identifiers in the symbol table and reports illegal characters.

Syntax analysis (parser)
- Checks whether the tokens follow the grammar of the language.
- Builds a parse tree or syntax tree.
- Reports syntax errors, such as a missing semicolon.

Semantic analysis
- Checks the meaning: type checking, and whether each variable is declared before use.
- Adds type conversion where needed, such as `int` to `float`.

Intermediate code generation
- Converts the tree into simple, machine-independent code, usually three-address code.

Code optimization
- Improves the code so that it runs faster or uses less memory, without changing the result.
- Removes unused code and repeated calculations, and works out constant values early.

Code generation
- Converts the optimized code into assembly or machine code.
- Selects instructions and assigns registers and memory locations.

The two helpers
- Symbol table: stores the name, type and scope of every identifier.
- Error handler: reports errors and helps the compiler continue checking the rest.

Example: `position = initial + rate * 60`, where all variables are `float`

| Phase | Output |
|---|---|
| Lexical analysis | `id1 = id2 + id3 * 60` |
| Syntax analysis | tree: `=( id1, +( id2, *( id3, 60 ) ) )` |
| Semantic analysis | 60 becomes `inttofloat(60)` |
| Intermediate code | `t1 = inttofloat(60)`, `t2 = id3 * t1`, `t3 = id2 + t2`, `id1 = t3` |
| Optimization | `t1 = id3 * 60.0`, `id1 = id2 + t1` |
| Code generation | see below |

```
LDF   R2, id3          ; load rate
MULF  R2, R2, #60.0    ; rate * 60.0
LDF   R1, id2          ; load initial
ADDF  R1, R1, R2       ; initial + result
STF   id1, R1          ; store in position
```

Points to note
- Order to remember: Lexical, Syntax, Semantic, Intermediate, Optimization, Code generation.
- A missing semicolon is a syntax error. Using an undeclared variable is a semantic error.
- Optimization is optional; a compiler can work without it.

# Grammar & Ambiguity (6)

## 1. Consider the grammar: E -> E + E | E * E | id. Show that the grammar is ambiguous for the string: id + id * id. [SO IT 25-07-2026]

Answer: A grammar is ambiguous if a single string has MORE THAN ONE parse tree (or more than one leftmost derivation). For `id + id * id` two different parse trees exist, so the grammar is ambiguous.

   Parse tree 1 — treats `+` as the top operator, giving `id + (id * id)`
   ```
                E
             /  |  \
            E   +   E
            |     / | \
           id    E  *  E
                 |     |
                id    id
   ```
   - Leftmost derivation: `E → E + E → id + E → id + E * E → id + id * E → id + id * id`
   - Value with id = 2, 3, 4 : `2 + (3 × 4) = 14`

   Parse tree 2 — treats `*` as the top operator, giving `(id + id) * id`
   ```
                E
             /  |  \
            E   *   E
          / | \     |
         E  +  E   id
         |     |
        id    id
   ```
   - Leftmost derivation: `E → E * E → E + E * E → id + E * E → id + id * E → id + id * id`
   - Value with id = 2, 3, 4 : `(2 + 3) × 4 = 20`

   Conclusion
   - The same string `id + id * id` produces two distinct parse trees and two distinct leftmost derivations, giving two different values. Therefore the grammar is ambiguous.

   How to remove the ambiguity
   - The grammar carries no precedence or associativity information. Rewriting it with separate levels fixes this:
   ```
   E → E + T | T
   T → T * F | F
   F → id
   ```
   - Now `*` binds tighter than `+` because `T` sits below `E`, and both are left-associative. Only one parse tree exists for `id + id * id`, matching the value 14.

   Two trees for one string
   ![A derivation tree showing how a string is produced from a grammar's start symbol by repeatedly applying production rules](images/derivation-tree-gfg.webp)

   *A grammar is **ambiguous** when a single string has **more than one** parse tree (equivalently, more than one leftmost derivation). For `id + id * id` the grammar allows both `(id+id)*id` and `id+(id*id)` — two different meanings for the same text, which is fatal in a programming language. The cure is to rewrite the grammar with precedence and associativity built in. (Diagram: GeeksforGeeks, "Derivation Tree".)*

## 2. 6.15 Consider the grammar: E \to E + E \mid E * E \mid id. Show that the grammar is ambiguous for the string: id + id * id. *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

Answer: To prove ambiguity, two different parse trees must be produced for the same string.

   Definition used
   - A context-free grammar is ambiguous if some string in its language has more than one parse tree, or equivalently more than one leftmost derivation.

   Derivation 1 (leftmost) — `+` applied last, so `*` binds tighter
   ```
   E ⇒ E + E
     ⇒ id + E
     ⇒ id + E * E
     ⇒ id + id * E
     ⇒ id + id * id
   ```
   Parse tree
   ```
             E
          /  |  \
         E   +   E
         |     / | \
        id    E  *  E
              |     |
             id    id
   ```

   Derivation 2 (leftmost) — `*` applied last, so `+` binds tighter
   ```
   E ⇒ E * E
     ⇒ E + E * E
     ⇒ id + E * E
     ⇒ id + id * E
     ⇒ id + id * id
   ```
   Parse tree
   ```
             E
          /  |  \
         E   *   E
       / | \     |
      E  +  E   id
      |     |
     id    id
   ```

   Result
   - Both derivations are leftmost and both produce exactly the string `id + id * id`, yet the parse trees differ.
   - Hence the grammar is ambiguous. Proved.

   Why this matters in practice
   - A compiler using this grammar could not decide whether `2 + 3 * 4` means 14 or 20. Ambiguous grammars are therefore unusable for parsing, and the grammar must be rewritten with precedence levels (`E → E + T | T`, `T → T * F | F`, `F → id`) before a parser can be built from it.

## 3. Draw a derivation tree for the string “bab” from the CFG given by- S \to bSb \mid a \mid b *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 CMPCT 877-878 (ET: BUET)]*

Answer:

   Derivation
   ```
   S ⇒ bSb        (using S → bSb)
     ⇒ bab        (using S → a)
   ```

   Derivation tree
   ```
              S
           /  |  \
          b   S   b
              |
              a
   ```

   Reading the tree
   - The root is the start symbol `S`.
   - The first production `S → bSb` gives three children: terminal `b`, non-terminal `S`, terminal `b`.
   - The inner `S` is replaced using `S → a`, producing the single leaf `a`.
   - Reading the leaves from left to right gives `b a b` — exactly the required string. This is called the yield of the tree.

   Verification
   - Only two steps are needed, and each step uses a rule that exists in the grammar.
   - The tree is unique for this string, because after `S → bSb` the middle `S` must expand to a single terminal, and only `a` produces `bab`. Choosing `S → b` would give `bbb` instead.

   - Note the language of this grammar is `{ bⁿ a bⁿ } ∪ { bⁿ b bⁿ }` — strings with an equal number of `b`s on both sides of a single middle symbol. Like the palindrome language, it needs a CFG rather than a regular expression, because the two counts must be matched.

   How a derivation tree is drawn
   ![A parse tree with the start symbol at the root, non-terminals at the internal nodes and the derived string read off the leaves from left to right](images/derivation-tree-gfg.webp)

   *The start symbol sits at the root, every internal node is a non-terminal expanded by one production, and reading the **leaves left to right** gives the derived string. (Diagram: GeeksforGeeks, "Derivation Tree".)*

## 4. How CFG to represent a palindrome number? *[JGTDSL Assistant Engineer (CSE) 08.10.2021 CMPCT 858 (ET: N/A)]*

Answer: A palindrome reads the same forwards and backwards. The grammar is built by adding the SAME symbol at both ends at every step, which is exactly what a context-free grammar can do and a regular expression cannot.

   CFG for binary palindromes over `{0, 1}`
   ```
   S → 0 S 0
   S → 1 S 1
   S → 0
   S → 1
   S → ε
   ```
   Written compactly: `S → 0S0 | 1S1 | 0 | 1 | ε`

   Meaning of each rule
   - `S → 0S0` and `S → 1S1` — wrap the current string with a matching pair, keeping symmetry.
   - `S → 0` and `S → 1` — base cases for odd-length palindromes, giving the middle symbol.
   - `S → ε` — base case for even-length palindromes, giving an empty middle.

   Derivation of `10101`
   ```
   S ⇒ 1S1 ⇒ 10S01 ⇒ 10101
   ```
   (using `S → 1S1`, then `S → 0S0`, then `S → 1`)

   Derivation of `1001`
   ```
   S ⇒ 1S1 ⇒ 10S01 ⇒ 1001
   ```
   (last step uses `S → ε`)

   For decimal palindrome numbers over digits 0-9
   ```
   S → 0S0 | 1S1 | 2S2 | ... | 9S9 | 0 | 1 | ... | 9 | ε
   ```

   - Why a CFG is needed: the language of palindromes is NOT regular. A finite automaton has finite memory and cannot remember an arbitrarily long first half to compare with the second. This is proved with the pumping lemma.
   - A pushdown automaton can accept it, by pushing the first half onto a stack and popping while matching the second half.

   Where this grammar sits
   ![The Chomsky hierarchy drawn as nested sets: regular languages inside context-free, inside context-sensitive, inside recursively enumerable, with the machine that recognises each](images/chomsky-hierarchy-gfg.webp)

   *A palindrome language needs a **context-free grammar** and a **pushdown automaton** — a finite automaton cannot do it, because checking that the second half mirrors the first requires unbounded memory. That is the standard proof that CFGs are strictly more powerful than regular expressions. (Diagram: GeeksforGeeks, "Chomsky Hierarchy in Theory of Computation".)*

## 5. Context free Grammar: (like as....) *[PGCB Assistant Engineer (CSE) 30.09.2021 CMPCT 864 (ET: BUET)]*

Answer: The question is incomplete — the grammar referenced ("like as....") was not captured. Below is a general treatment of context-free grammar and ambiguity.

   Context-Free Grammar (CFG)
   - A `CFG` is a 4-tuple `G = (V, T, P, S)`: `V` = non-terminals, `T` = terminals, `P` = productions (each `A -> alpha`, one non-terminal on the left), `S` = start symbol. "Context-free" means the LHS is always a single non-terminal.

   Example
   ```
      E -> E + E | E * E | ( E ) | id
      V = {E}, T = {+, *, (, ), id}, S = E
   ```

   Ambiguity
   - A grammar is `ambiguous` if some string has more than one parse tree (leftmost derivation).
   ```
      id + id * id  has TWO parse trees:

      Tree 1 (+ at root)          Tree 2 (* at root)
             E                          E
           / | \                      / | \
          E  +  E                    E  *  E
          |    /|\                 / | \   |
         id   E * E               E  +  E  id
              |   |                |     |
             id  id               id    id

      Tree 1 -> id + (id * id)    Tree 2 -> (id + id) * id
   ```
   - This is fatal for a compiler, since the parse tree fixes the generated code, and ambiguity also breaks LL(1)/LR(1) parser construction.

   Fix — enforce precedence and associativity
   ```
      E -> E + T | T      ('+' left-assoc, lowest precedence)
      T -> T * F | F      ('*' left-assoc, higher precedence)
      F -> ( E ) | id
   ```
   - Now `id + id * id` has exactly one parse tree, `id + (id*id)`.

   Dangling-else (another classic ambiguity)
   ```
      Ambiguous:   S -> if E then S | if E then S else S | other
      Unambiguous: S -> M | U
                   M -> if E then M else M | other       (matched)
                   U -> if E then S | if E then M else U  (unmatched; else binds nearest if)
   ```

   Key facts
   ```
      Ambiguity is a property of the grammar, not the language -- the
      same language may have both an ambiguous and unambiguous grammar.
      Some languages are inherently ambiguous (every grammar for them is
      ambiguous), e.g. L = {a^i b^j c^k | i=j or j=k}.
      Deciding if an arbitrary CFG is ambiguous is undecidable.
   ```

   Left recursion and left factoring (needed for LL parsers)
   ```
      A -> A alpha | beta      becomes   A -> beta A'  ;  A' -> alpha A' | eps
      A -> alpha b1 | alpha b2 becomes   A -> alpha A' ;  A' -> b1 | b2
   ```

   - CFGs generate the context-free languages (Type 2 in the Chomsky hierarchy), recognised by a pushdown automaton — more powerful than regular grammars, less than context-sensitive grammars.

## 6. 7.b. Write the language of the CFG: *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 (ET: BUET)]*

S→aSa | bSb|a|b|Ɛ

Answer: The CFG generates all palindromes over the alphabet {a, b}, of both even and odd length, including the empty string:

```
L(G) = { w ∈ {a, b}* | w = wᴿ }        (wᴿ = w written in reverse)
```

A palindrome is a string that reads the same from left to right and from right to left, such as `aba` or `abba`.

What each rule does

| Rule | Effect |
|---|---|
| S → aSa | Puts the same letter `a` at both ends |
| S → bSb | Puts the same letter `b` at both ends |
| S → a, S → b | Ends with one middle letter: odd-length palindrome |
| S → Ɛ | Ends with nothing in the middle: even-length palindrome |

Why the language is exactly the palindromes
- Every string made by the grammar is a palindrome: the rules always add equal letters on the two sides of S, and the middle is `a`, `b` or empty.
- Every palindrome can be made: if a palindrome has 2 or more letters, its first and last letters are the same. Use S → aSa or S → bSb for them, then do the same for the inner part, which is a shorter palindrome. At the end only `a`, `b` or Ɛ is left.

Example derivations
```
Odd length  : S => aSa => abSba => ababa
Even length : S => aSa => abSba => abba
```

Strings in the language and not in it

| In L(G) | Not in L(G) |
|---|---|
| Ɛ, a, b, aa, bb, aba, bab, abba, babab | ab, ba, aab, abab |

The language can also be written in two parts
```
L(G) = { xxᴿ  | x ∈ {a, b}* }                    even length
     ∪ { xcxᴿ | x ∈ {a, b}*, c ∈ {a, b} }        odd length
```

Points to note
- Without S → a and S → b, the grammar gives only even-length palindromes { xxᴿ }.
- Without S → Ɛ, it gives only odd-length palindromes.
- This language is context-free but not regular: a finite automaton has no memory to compare the first half with the second half. A pushdown automaton (PDA) can do it with its stack.

# Linker & Loader (1)

## 1. (b) What are the tasks of linker and loader? Describe briefly using examples. *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 479 (ET: N/A)]*

Answer: The linker and the loader are the last two system programs in the path from source code to a running process.

   ```
   From source code to a running program

   hello.c  ---------> [ COMPILER ] ---------> hello.o
   main.c   ---------> [ COMPILER ] ---------> main.o
                                                 |
   printf, scanf ...                             |
   (library files .lib / .a / .so) ------------->|
                                                 v
                                           [  LINKER  ]
                                                 |
                                                 v
                                            hello.exe
                                          (one executable)
                                                 |
                                                 v
                                           [  LOADER  ]
                                                 |
                                                 v
                                   running process in main memory
   ```

   *The division of labour: the **linker** works on **files, before the program runs**; the **loader** works on **memory, at the moment it runs**.*

   Tasks of the LINKER
   - Combine object files — merges several `.o` files produced from different source files into one executable.
   - Resolve external references — if `main.c` calls `add()` defined in `math.c`, the compiler leaves the address blank and the linker fills it in, or reports "undefined reference" if the symbol is never defined anywhere.
   - Link libraries — attaches library code such as `printf` from the C standard library.
   - Relocation of addresses — adjusts the addresses in each object file so they do not overlap when combined.
   - Build the symbol table — records every function and global variable name with its final address.

   Example
   ```bash
   gcc -c main.c    # produces main.o  (calls add(), address unknown)
   gcc -c math.c    # produces math.o  (defines add())
   gcc main.o math.o -o program   # the LINKER joins them and fills in the address
   ```
   - Forgetting `math.o` gives the classic error `undefined reference to 'add'` — that message comes from the linker, not the compiler.

   Tasks of the LOADER
   - Load the executable into memory — copies the code and data from disk into RAM.
   - Allocate memory — reserves space for the text, data, heap and stack segments.
   - Final relocation — adjusts addresses to the actual memory location where the program was placed.
   - Resolve dynamic libraries — loads shared libraries (`.so` on Linux, `.dll` on Windows) and binds their symbols at load time.
   - Set up the execution environment — initialises registers, the stack pointer and command-line arguments.
   - Transfer control — jumps to the entry point so execution begins.

   Example
   ```bash
   ./program        # the operating system's LOADER does all of the above
   ```
   - On Linux the dynamic loader is `ld.so`; `ldd ./program` lists the shared libraries it will load.

   | Point | Linker | Loader |
   |---|---|---|
   | When it runs | After compilation, before execution | At the moment the program is run |
   | Input | Object files and libraries | The executable file |
   | Output | An executable file on disk | A running process in memory |
   | Main job | Combine modules and resolve symbols | Place the program in RAM and start it |
   | Part of | The toolchain (`ld`) | The operating system |

   - Two kinds of linking: static linking copies library code into the executable, making it larger but self-contained; dynamic linking leaves it to the loader, giving smaller files and shared library updates.

   Where linking and loading happen
   ![The path from source code through the compiler and assembler to object files, then through the linker to an executable, and finally into memory through the loader](images/compiler-flow-gfg.png)

   *The **linker** works **before** the program runs: it joins the object files and library code into one executable and resolves every external reference — which function lives at which address. The **loader** works **when** the program runs: it copies the executable into memory, allocates the stack and heap, fixes up addresses and jumps to the entry point. Linker = build time, loader = run time. (Diagram: GeeksforGeeks, "Compiling a C Program".)*

# Compiler Design & Theory of Computation (1)

## 1. Write difference between compiler and interpreter. *[ICB Asset Management Company Ltd. Assistant Programmer 01.01.2024 BTBX 317 (ET: FBS, DU)]*

   Answer: Both compilers and interpreters translate high-level source code into machine-executable instructions, but they differ in their execution model.

   | Feature | Compiler | Interpreter |
   |---|---|---|
   | Translation Method | Translates the entire source code into machine code at once before execution | Translates and executes the source code line-by-line sequentially |
   | Target / Output File | Generates an independent executable file (e.g., `.exe`, `.out`) | Does not generate an intermediate machine code file |
   | Execution Speed | Faster execution since compilation is done beforehand | Slower execution because translation occurs at runtime |
   | Memory Requirement | Requires more memory during compilation to generate object code | Requires less memory as only one instruction is translated at a time |
   | Error Detection | Displays all syntax errors and warnings together after scanning the full code | Stops execution immediately upon encountering the first error |
   | Debugging | Comparatively harder to isolate errors | Easier to debug line-by-line |
   | Programming Languages | C, C++, C#, Rust, Go, Fortran | Python, JavaScript, PHP, Ruby, Perl |
