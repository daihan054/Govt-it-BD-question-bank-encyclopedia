<!-- TOC START -->
**Table of Contents** — 10 subtopics · 198 questions

- [Logic Gates & Universal Gates (42)](#logic-gates--universal-gates-42)
  - [Universal Gates (NAND & NOR) Proofs & Implementation (28)](#universal-gates-nand--nor-proofs--implementation-28)
  - [Basic Logic Gates, Boolean Circuits & Digital Fundamentals (14)](#basic-logic-gates-boolean-circuits--digital-fundamentals-14)
- [Combinational Circuits (Adders, Encoders, MUX) (34)](#combinational-circuits-adders-encoders-mux-34)
  - [Multiplexers, Decoders & Displays (18)](#multiplexers-decoders--displays-18)
  - [Adders & Custom Combinational Logic Design (16)](#adders--custom-combinational-logic-design-16)
- [Number Systems & Base Conversions (31)](#number-systems--base-conversions-31)
- [Karnaugh Map (K-Map) (29)](#karnaugh-map-k-map-29)
  - [Karnaugh Map Simplification (26)](#karnaugh-map-simplification-26)
  - [Miscellaneous Off-Topic Content (3)](#miscellaneous-off-topic-content-3)
- [Boolean Algebra & De Morgan’s Theorem (24)](#boolean-algebra--de-morgans-theorem-24)
- [Sequential Circuits (Latches & Flip-Flops) (21)](#sequential-circuits-latches--flip-flops-21)
  - [Counters & Clock Circuits (10)](#counters--clock-circuits-10)
  - [Latch vs Flip-Flop Fundamentals (8)](#latch-vs-flip-flop-fundamentals-8)
  - [Combinational vs Sequential Circuits Comparison (3)](#combinational-vs-sequential-circuits-comparison-3)
- [Logic Families (TTL vs CMOS) (7)](#logic-families-ttl-vs-cmos-7)
- [2's Complement & Binary Arithmetic (6)](#2s-complement--binary-arithmetic-6)
- [Number Systems & Codes (3)](#number-systems--codes-3)
- [Finite State Machines (FSM) (1)](#finite-state-machines-fsm-1)

<!-- TOC END -->

---

# Logic Gates & Universal Gates (42)

## Universal Gates (NAND & NOR) Proofs & Implementation (28)

### 1. Draw the circuit schematic diagrams to build an Exclusive-OR (XOR) logic function using only universal NAND gates. *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

Answer: XOR is 1 only when the two inputs differ.
   ```
   X = A (+) B = A'B + AB'
   ```

   Four-NAND implementation
   ```
      A ---+--------------------|\
           |                    | )o--- G2 = (A . X)'
           |    +---------------|/
           |    |
           +----|\               
                | )o--- X = (A.B)'        +---|\
           +----|/       (G1)             |   | )o--- Y = (G2 . G3)' = A(+)B
           |    |                         |   |/
      B ---+----+---------------|\    G2 -+   (G4)
                |               | )o--- G3 = (B . X)'
                +---------------|/
           B ------------------- (G3)
   ```
   - Cleaner as a level list:
   ```
   G1 : X  = (A . B)'
   G2 : Y1 = (A . X)'
   G3 : Y2 = (B . X)'
   G4 : F  = (Y1 . Y2)'
   ```

   Proof
   ```
   X  = (AB)' = A' + B'
   Y1 = (A . X)' = A' + X' = A' + AB
   Y2 = (B . X)' = B' + X' = B' + AB
   F  = (Y1 . Y2)' = Y1' + Y2'
      = A(AB)' + B(AB)'          [ since Y1' = A.X , Y2' = B.X ]
      = A(A' + B') + B(A' + B')
      = AB' + A'B                [ AA' = 0, BB' = 0 ]
      = A (+) B
   ```

   Verification
   ```
   A  B | X=(AB)' | Y1 | Y2 | F
   -----+---------+----+----+---
   0  0 |    1    |  1 |  1 | 0
   0  1 |    1    |  1 |  0 | 1
   1  0 |    1    |  0 |  1 | 1
   1  1 |    0    |  1 |  1 | 0
   ```

   - Four NAND gates is the minimum for XOR. A five-gate version exists (build NOT, AND, OR separately) but is wasteful.
   - The same four-gate structure gives XNOR if one extra NAND inverter is added at the output.

### 2. Explain how any Boolean function can be implemented using only universal gates. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: A `universal gate` is a gate that can build every other logic gate on its own. `NAND` and `NOR` are the two universal gates.

   Why this works
   - Every Boolean function can be written in `sum of products` (SOP) form, which needs only three operations: `NOT`, `AND` and `OR`.
   - So if a single gate can produce NOT, AND and OR, it can produce any Boolean function.

   Building the three basic gates from NAND
   ```
   NOT :  A' = (A . A)'                    -> 1 gate

   AND :  A.B = ((A.B)')'                   -> 2 gates
          G1 = (A.B)' ,  G2 = (G1.G1)'

   OR  :  A+B = (A' . B')'   [De Morgan]    -> 3 gates
          G1 = (A.A)' = A' ,  G2 = (B.B)' = B' ,  G3 = (G1.G2)'
   ```

   Building the three basic gates from NOR
   ```
   NOT :  A' = (A + A)'                     -> 1 gate

   OR  :  A+B = ((A+B)')'                    -> 2 gates

   AND :  A.B = (A' + B')'   [De Morgan]     -> 3 gates
   ```

   The general procedure for any function
   ```
   1. Write the function as a sum of products, e.g. F = A'B + AB'
   2. Simplify it with a K-map or Boolean algebra
   3. The SOP form is a two-level AND-OR circuit
   4. Replace every AND and every OR with a NAND
      (an AND-OR network becomes a NAND-NAND network directly)
   5. Add a NAND inverter for any input that is needed complemented
   ```

   Why an AND-OR network becomes NAND-NAND without any change
   ```
   F = AB + CD
     = ((AB + CD)')'          double complement
     = ((AB)' . (CD)')'       De Morgan
     = NAND( NAND(A,B), NAND(C,D) )
   ```
   - Each AND becomes a NAND, and the OR becomes a NAND. Nothing else is needed, which is why the conversion is mechanical.
   - By duality, an `OR-AND` network becomes a `NOR-NOR` network the same way.

   Why it matters in practice
   - Only one type of gate has to be manufactured, so the IC is cheaper and the design simpler.
   - In `CMOS` a NAND gate needs 4 transistors, while an AND gate needs 6 (a NAND plus an inverter). Building everything from NAND therefore uses fewer transistors, not more.
   - Spare gates on a NAND IC can be reused anywhere in the circuit.

### 3. Why NAND is universal gate? *[BCC Assistant Programmer 18.10.2025 CMPCT 1442 (ET: BCC)]*

Answer: A `universal gate` is one that can build every other logic gate by itself. NAND is universal because `NOT`, `AND` and `OR` can all be made from NAND gates alone — and every Boolean function can be written using only those three operations.

   NOT from NAND — 1 gate
   ```
      A ---+---|\
           |   | )o--- A'          A' = (A . A)'
           +---|/
   ```
   ```
   A | (A.A)'
   --+-------
   0 |   1
   1 |   0
   ```

   AND from NAND — 2 gates
   ```
      A ---|\                +---|\
           | )o--- (A.B)' ---+   | )o--- A.B
      B ---|/                +---|/
   ```
   ```
   A.B = ((A.B)')'          the second NAND acts as an inverter
   ```

   OR from NAND — 3 gates
   ```
      A --+--|\
          +--|/ )o-- A' --|\
                          | )o--- A+B
      B --+--|\      B' --|/
          +--|/ )o--
   ```
   ```
   A + B = (A' . B')'       by De Morgan's theorem
   ```
   ```
   A  B | A' | B' | (A'.B')'
   -----+----+----+---------
   0  0 |  1 |  1 |    0
   0  1 |  1 |  0 |    1
   1  0 |  0 |  1 |    1
   1  1 |  0 |  0 |    1     -> matches OR
   ```

   Why this proves universality
   - Every Boolean function can be written in `sum of products` form, which uses only NOT, AND and OR.
   - NAND produces all three, so NAND alone can produce any function.
   - The conversion is mechanical: a two-level `AND-OR` circuit becomes a `NAND-NAND` circuit with no change in structure, because
   ```
   F = AB + CD = ((AB)' . (CD)')'
   ```

   Practical advantages
   - Only one type of gate needs to be manufactured and stocked, so cost and design effort fall.
   - In CMOS a NAND uses 4 transistors while an AND uses 6, so a NAND-only design is actually smaller.
   - NOR is universal for the same reason, but NAND is preferred in CMOS because it is faster — the series transistors are the fast n-channel type.

   Why one gate is enough
   ![Logic gate symbols and truth tables for AND, OR, NOT, NAND and NOR, showing how NAND combines an AND operation with an inversion](images/logic-gates-gfg.webp)

   *A gate is **universal** if the three basic gates can be built out of it alone. With NAND: tie both inputs together and you have **NOT**; follow a NAND with that NOT and you have **AND**; invert both inputs before a NAND and De Morgan gives you **OR**. (Diagram: GeeksforGeeks, "Logic Gates".)*

### 4. মৌলিক গেইট কী? NAND এবং NOR গেইটকে কেন সার্বজনীন গেইট বলা হয় ব্যাখ্যা করুন। *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 CMPCT 406 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Basic gates
    - A `basic gate` is one of the three gates that correspond directly to the three fundamental operations of Boolean algebra. Every other gate is built from them.
    ```
    AND : Y = A.B     output 1 only when ALL inputs are 1
    OR  : Y = A+B     output 1 when ANY input is 1
    NOT : Y = A'      output is the opposite of the input
    ```
    ```
    A  B | AND | OR |   A | NOT
    -----+-----+----+   ---+----
    0  0 |  0  | 0  |   0 |  1
    0  1 |  0  | 1  |   1 |  0
    1  0 |  0  | 1  |
    1  1 |  1  | 1  |
    ```

    Why NAND and NOR are called universal gates
    - A gate is `universal` if it can build every other gate by itself. Since any Boolean function can be written using only NOT, AND and OR, a gate that produces those three can produce any function. NAND and NOR both can.

    NAND builds all three
    ```
    NOT :  A' = (A . A)'                        -> 1 gate
    AND :  A.B = ((A.B)')'                       -> 2 gates
    OR  :  A+B = (A' . B')'   [De Morgan]        -> 3 gates
    ```
    ```
       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A + B
       B --+--|\     B' --|/
           +--| )o--
    ```
    ```
    A  B | A' | B' | (A'.B')'
    -----+----+----+---------
    0  0 |  1 |  1 |    0
    0  1 |  1 |  0 |    1
    1  0 |  0 |  1 |    1
    1  1 |  0 |  0 |    1      -> the OR table
    ```

    NOR builds all three
    ```
    NOT :  A' = (A + A)'                        -> 1 gate
    OR  :  A+B = ((A+B)')'                       -> 2 gates
    AND :  A.B = (A' + B')'   [De Morgan]        -> 3 gates
    ```

    The underlying reason
    - De Morgan's theorem, `(A.B)' = A' + B'` and `(A+B)' = A'.B'`, lets a NAND be redrawn as an OR with inverted inputs and a NOR as an AND with inverted inputs. So each gate already contains both an AND-type and an OR-type behaviour, plus the inversion.
    - A two-level `AND-OR` circuit converts to a `NAND-NAND` circuit with no structural change:
    ```
    F = AB + CD = ((AB)' . (CD)')'
    ```

    Practical advantage
    - Only one type of gate is manufactured, lowering cost. In CMOS, NAND (4 transistors) is cheaper than AND (6 transistors), so NAND-only design saves silicon area as well.

   গেইটের প্রতীক ও আচরণ
   ![Symbols and truth tables of the basic and universal logic gates: AND, OR, NOT, NAND, NOR, XOR, XNOR](images/logic-gates-gfg.webp)

   *NAND ও NOR-কে সার্বজনীন বলা হয়, কারণ এদের যেকোনো একটি দিয়েই AND, OR ও NOT — তিনটিই বানানো যায়, ফলে যেকোনো বুলিয়ান ফাংশন বাস্তবায়ন সম্ভব। (Diagram: GeeksforGeeks, "Logic Gates".)*

### 5. X = \bar{A}BC + A\bar{B}C + AB\bar{C} + ABC সমীকরণটির সরলীকৃত মান NAND এবং NOR গেইট দ্বারা বাস্তবায়ন করুন। *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 CMPCT 407 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The expression is
    ```
    X = A'BC + AB'C + ABC' + ABC
    ```

    Step 1 — simplify with a K-map
    ```
       AB\C    0     1
        00     0     0
        01     0     1      <- A'BC
        11     1     1      <- ABC' , ABC
        10     0     1      <- AB'C

    Groups of two:
       ABC + ABC'  -> AB       (C is eliminated)
       ABC + A'BC  -> BC       (A is eliminated)
       ABC + AB'C  -> AC       (B is eliminated)

    X = AB + BC + AC
    ```
    - This is the `majority function`: the output is 1 when two or more inputs are 1.

    Verification
    ```
    A  B  C | original | AB+BC+AC
    --------+----------+---------
    0  0  0 |    0     |    0
    0  0  1 |    0     |    0
    0  1  0 |    0     |    0
    0  1  1 |    1     |    1
    1  0  0 |    0     |    0
    1  0  1 |    1     |    1
    1  1  0 |    1     |    1
    1  1  1 |    1     |    1        -> identical
    ```

    Step 2 — implementation with NAND gates only
    ```
    X = AB + BC + AC
      = ((AB + BC + AC)')'
      = ((AB)' . (BC)' . (AC)')'          De Morgan
    ```
    ```
       A ---|\
            | )o---(AB)'---+
       B ---|/             |
                           |
       B ---|\             |    +---|\
            | )o---(BC)'---+----| 3 | )o--- X
       C ---|/             |    |NAND|/
                           |
       A ---|\             |
            | )o---(AC)'---+
       C ---|/
    ```
    - 4 NAND gates: three 2-input NANDs and one 3-input NAND. The AND-OR form became NAND-NAND with no change of structure.

    Step 3 — implementation with NOR gates only
    ```
    Convert to product of sums first. From the truth table, X = 0 for
    A B C = 000, 001, 010, 100, so

    X = (A + B) . (B + C) . (A + C)

    X = ((A+B) . (B+C) . (A+C))''
      = ((A+B)' + (B+C)' + (A+C)')'         De Morgan
    ```
    ```
       A ---|\
            | )o---(A+B)'--+
       B ---|/             |
                           |
       B ---|\             |    +---|\
            | )o---(B+C)'--+----| 3 | )o--- X
       C ---|/             |    |NOR |/
                           |
       A ---|\             |
            | )o---(A+C)'--+
       C ---|/
    ```
    - 4 NOR gates: three 2-input NORs and one 3-input NOR. An OR-AND form becomes NOR-NOR the same way an AND-OR form becomes NAND-NAND.

### 6. Implement OR gate and AND gate using minimum number of NAND and NOR gate. *[PGCB Assistant Engineer (CSE) 17.05.2024 CMPCT 399 (ET: BUET)]*

Answer: The idea in both cases is De Morgan's theorem, plus the fact that a NAND or NOR with its inputs tied together acts as an inverter.

   Using NAND gates

   OR gate — 3 NAND gates
   ```
      A --+--|\
          +--| )o--- A' --|\
                          | )o--- Y = A + B
      B --+--|\      B' --|/
          +--| )o---
   ```
   ```
   Y = (A' . B')' = A'' + B'' = A + B        De Morgan
   ```
   ```
   A  B | A' | B' | (A'.B')'
   -----+----+----+---------
   0  0 |  1 |  1 |    0
   0  1 |  1 |  0 |    1
   1  0 |  0 |  1 |    1
   1  1 |  0 |  0 |    1
   ```

   AND gate — 2 NAND gates
   ```
      A ---|\                    +---|\
           | )o--- (A.B)' -------+   | )o--- Y = A . B
      B ---|/                    +---|/
   ```
   ```
   Y = ((A.B)')' = A . B         the second NAND is used as an inverter
   ```

   Using NOR gates

   AND gate — 3 NOR gates
   ```
      A --+--|\
          +--| )o--- A' --|\
                          | )o--- Y = A . B
      B --+--|\      B' --|/
          +--| )o---
   ```
   ```
   Y = (A' + B')' = A'' . B'' = A . B        De Morgan
   ```

   OR gate — 2 NOR gates
   ```
      A ---|\                    +---|\
           | )o--- (A+B)' -------+   | )o--- Y = A + B
      B ---|/                    +---|/
   ```
   ```
   Y = ((A+B)')' = A + B
   ```

   Minimum count

   | Gate to build | With NAND | With NOR |
   |---|---|---|
   | NOT | 1 | 1 |
   | AND | 2 | 3 |
   | OR | 3 | 2 |

   - The pattern is symmetric: NAND makes AND cheaply and OR expensively; NOR does the opposite. This follows directly from De Morgan's theorem.

### 7. What is Universal gate and how is constructed it? *[BRiCM Assistant Maintenance Engineer 24.02.2024 CMPCT 405 (ET: N/A)]*

Answer: A `universal gate` is a gate that can build every other logic gate on its own. `NAND` and `NOR` are the two universal gates.

    - The reason: every Boolean function can be written in `sum of products` form, which needs only `NOT`, `AND` and `OR`. A gate that can produce those three can produce anything.

    Construction from NAND
    ```
    NOT :  A' = (A . A)'                                    -> 1 gate

       A ---+---|\
            |   | )o--- A'
            +---|/

    AND :  A.B = ((A.B)')'                                  -> 2 gates

       A ---|\                 +---|\
            | )o--- (A.B)' ----+   | )o--- A.B
       B ---|/                 +---|/

    OR  :  A+B = (A' . B')'    [De Morgan]                  -> 3 gates

       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A + B
       B --+--|\     B' --|/
           +--| )o--
    ```

    Construction from NOR
    ```
    NOT :  A' = (A + A)'                                    -> 1 gate
    OR  :  A+B = ((A+B)')'                                  -> 2 gates
    AND :  A.B = (A' + B')'    [De Morgan]                  -> 3 gates
    ```

    Verification of OR from NAND
    ```
    A  B | A' | B' | (A'.B')'
    -----+----+----+---------
    0  0 |  1 |  1 |    0
    0  1 |  1 |  0 |    1
    1  0 |  0 |  1 |    1
    1  1 |  0 |  0 |    1      -> exactly the OR truth table
    ```

    How any function is built
    ```
    1. Write the function in sum of products form
    2. Simplify with a K-map
    3. The SOP form is a two-level AND-OR circuit
    4. Replace every AND and OR with a NAND -> a NAND-NAND circuit
       because  F = AB + CD = ((AB)'.(CD)')'
    5. Use NAND inverters for any complemented input
    ```

    Advantages
    - Only one gate type has to be manufactured, so ICs are cheaper and stock is simpler.
    - In CMOS a NAND uses 4 transistors while an AND uses 6, so a NAND-only design is smaller.
    - Spare gates on an IC can be reused anywhere in the circuit.
    - Design and testing are uniform, because every gate behaves the same way.

### 8. NAND gate ব্যবহার করে OR gate তৈরি করার logic diagram অঙ্কন করুন? *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 CMPCT 697 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) An OR gate needs `3 NAND gates`. The basis is De Morgan's theorem:
    ```
    A + B = (A' . B')'
    ```
    - Take the complement of each input, NAND them, and the result is the OR of the originals.

    Logic diagram
    ```
            +----------+
       A ---+---|\      |
            |   | )o----+--- A' ----|\
            +---|/  G1                | )o--- Y = A + B
                                      |
            +---|\                    |
       B ---+---| )o------- B' -------|/
            |   |/  G2                (G3)
            +---+
    ```
    - Written as a level list:
    ```
    G1 : A' = (A . A)'          NAND with both inputs tied to A
    G2 : B' = (B . B)'          NAND with both inputs tied to B
    G3 : Y  = (A' . B')' = A + B
    ```

    Proof
    ```
    Y = (A' . B')'
      = A'' + B''               De Morgan
      = A + B                   double complement
    ```

    Truth table
    ```
    A  B | A' | B' | A'.B' | Y = (A'.B')'
    -----+----+----+-------+-------------
    0  0 |  1 |  1 |   1   |      0
    0  1 |  1 |  0 |   0   |      1
    1  0 |  0 |  1 |   0   |      1
    1  1 |  0 |  0 |   0   |      1
    ```
    - The output column matches the OR gate exactly.

    Points to note
    - A NAND gate with both inputs tied together works as an inverter, because `(A.A)' = A'`.
    - Three gates is the minimum for OR from NAND. By contrast AND needs only 2 and NOT only 1 — NAND makes AND cheaply and OR expensively, while NOR does the opposite.

### 9. (a) Implement the following expression using NAND gates only: F = AB\bar{C} + ABC + \bar{A}BC *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 CMPCT 687 (ET: N/A)]*

Answer: The function is
    ```
    F = ABC' + ABC + A'BC
    ```

    Step 1 — simplify with a K-map
    ```
       AB\C    0     1
        00     0     0
        01     0     1      <- A'BC
        11     1     1      <- ABC' , ABC
        10     0     0

    Groups of two:
       ABC' + ABC  -> AB    (C eliminated)
       ABC  + A'BC -> BC    (A eliminated)

    F = AB + BC
      = B(A + C)            further factored, but AB + BC is the SOP form
    ```

    Verification
    ```
    A  B  C | original | AB + BC
    --------+----------+--------
    0  0  0 |    0     |   0
    0  0  1 |    0     |   0
    0  1  0 |    0     |   0
    0  1  1 |    1     |   1
    1  0  0 |    0     |   0
    1  0  1 |    0     |   0
    1  1  0 |    1     |   1
    1  1  1 |    1     |   1     -> identical
    ```

    Step 2 — convert to NAND only
    ```
    F = AB + BC
      = ((AB + BC)')'
      = ((AB)' . (BC)')'          De Morgan
      = NAND( NAND(A,B) , NAND(B,C) )
    ```

    Circuit — 3 NAND gates
    ```
       A ---|\
            | )o--- G1 = (A.B)' ---+
       B ---|/                     |
                                   |---|\
                                       | )o--- F = AB + BC
       B ---|\                     |---|/
            | )o--- G2 = (B.C)' ---+   (G3)
       C ---|/
    ```

    Check
    ```
    G3 = (G1 . G2)' = G1' + G2' = AB + BC        correct
    ```
    ```
    A  B  C | G1=(AB)' | G2=(BC)' | F=(G1.G2)'
    --------+----------+----------+-----------
    0  0  0 |    1     |    1     |     0
    0  1  1 |    1     |    0     |     1
    1  1  0 |    0     |    1     |     1
    1  1  1 |    0     |    0     |     1
    ```

    - Only 3 NAND gates are needed. No inverters are required, because the simplified form contains no complemented variable — this is why the K-map step must come first.
    - If the unsimplified form were implemented directly, it would need 3 inverters plus four NAND gates, so simplification saves four gates.

### 10. Explain: NOR and NAND is a Universal gate. *[NPCBL Junior Assistant Manager (ICT) 2022 CMPCT 643 (ET: BUET)]*

Answer: A `universal gate` can build every other logic gate by itself. Both NAND and NOR are universal, because both can produce `NOT`, `AND` and `OR` — and every Boolean function can be written using only those three operations.

    NAND is universal
    ```
    NOT :  A' = (A . A)'                      -> 1 gate

       A ---+---|\
            |   | )o--- A'
            +---|/

    AND :  A.B = ((A.B)')'                     -> 2 gates

       A ---|\                +---|\
            | )o--- (A.B)' ---+   | )o--- A.B
       B ---|/                +---|/

    OR  :  A+B = (A' . B')'    [De Morgan]     -> 3 gates

       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A + B
       B --+--|\     B' --|/
           +--| )o--
    ```
    ```
    A  B | A' | B' | (A'.B')'
    -----+----+----+---------
    0  0 |  1 |  1 |    0
    0  1 |  1 |  0 |    1
    1  0 |  0 |  1 |    1
    1  1 |  0 |  0 |    1      -> the OR truth table
    ```

    NOR is universal
    ```
    NOT :  A' = (A + A)'                      -> 1 gate

    OR  :  A+B = ((A+B)')'                     -> 2 gates

    AND :  A.B = (A' + B')'    [De Morgan]     -> 3 gates

       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A . B
       B --+--|\     B' --|/
           +--| )o--
    ```
    ```
    A  B | A' | B' | (A'+B')'
    -----+----+----+---------
    0  0 |  1 |  1 |    0
    0  1 |  1 |  0 |    0
    1  0 |  0 |  1 |    0
    1  1 |  0 |  0 |    1      -> the AND truth table
    ```

    Why this is enough
    - Any Boolean function has a `sum of products` form, which is a two-level AND-OR circuit using only NOT, AND and OR.
    - An AND-OR circuit converts to NAND-NAND directly:
    ```
    F = AB + CD = ((AB)' . (CD)')'
    ```
    - By duality, an OR-AND circuit converts to NOR-NOR the same way. So both gates alone are enough for any function.

    Practical note
    - NAND is preferred in CMOS design, because a CMOS NAND puts the fast n-channel transistors in series, making it quicker than a CMOS NOR of the same size.

### 11. What is Logic gate? Prove that NAND and NOR gate is Universal gate. *[CAAB Assistant Maintenance Engineer (AME) 2022 CMPCT 724 (ET: N/A)]*

Answer: A `logic gate` is an electronic circuit that takes one or more binary inputs and produces one binary output according to a rule of Boolean algebra. It is the basic building block of every digital circuit.
    ```
    Basic gates    : AND, OR, NOT
    Universal gates: NAND, NOR
    Derived gates  : XOR, XNOR
    ```

    A gate is `universal` if it alone can build every other gate. Since any Boolean function can be written in sum of products form using only NOT, AND and OR, proving that a gate produces those three proves universality.

    Proof for NAND
    ```
    NOT :  A' = (A . A)'                       -> 1 gate

       A ---+---|\
            |   | )o--- A'
            +---|/

    AND :  A.B = ((A.B)')'                      -> 2 gates

       A ---|\                +---|\
            | )o--- (A.B)' ---+   | )o--- A.B
       B ---|/                +---|/

    OR  :  A+B = (A' . B')'    [De Morgan]      -> 3 gates

       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A + B
       B --+--|\     B' --|/
           +--| )o--
    ```
    ```
    A  B | A' | B' | (A'.B')'
    -----+----+----+---------
    0  0 |  1 |  1 |    0
    0  1 |  1 |  0 |    1
    1  0 |  0 |  1 |    1
    1  1 |  0 |  0 |    1     -> the OR truth table, so NAND is universal
    ```

    Proof for NOR
    ```
    NOT :  A' = (A + A)'                       -> 1 gate
    OR  :  A+B = ((A+B)')'                      -> 2 gates
    AND :  A.B = (A' + B')'    [De Morgan]      -> 3 gates
    ```
    ```
    A  B | A' | B' | (A'+B')'
    -----+----+----+---------
    0  0 |  1 |  1 |    0
    0  1 |  1 |  0 |    0
    1  0 |  0 |  1 |    0
    1  1 |  0 |  0 |    1     -> the AND truth table, so NOR is universal
    ```

    Why the proof is enough
    ```
    Any function -> sum of products -> two-level AND-OR circuit
    F = AB + CD = ((AB)' . (CD)')'      -> pure NAND-NAND, no extra gates
    ```
    - By duality, a product of sums (OR-AND) circuit converts to NOR-NOR the same way.

    - Practical value: only one gate type has to be manufactured, and in CMOS a NAND (4 transistors) is smaller than an AND (6 transistors), so universal-gate design is cheaper as well as simpler.

   The gates to start from
   ![A reference chart of logic gate symbols, Boolean expressions and truth tables for AND, OR, NOT, NAND, NOR, XOR and XNOR](images/logic-gates-gfg.webp)

   *The proof is always the same three constructions — NOT, then AND, then OR — done once with NAND only and once with NOR only. (Diagram: GeeksforGeeks, "Logic Gates".)*

### 12. Implementation the following two Boolean functions using NAND gate only: (a) F = A + (B' + C)(D' + BE') (b) F = ((A + B) + CD)E *[NWPGCL Junior Assistant Manager (IT) 2022 CMPCT 731 (ET: N/A)]*

Answer: The rule used throughout: an `AND` becomes a NAND, an `OR` becomes a NAND with inverted inputs, and a NAND with its inputs tied together is an inverter.

    (a) F = A + (B' + C)(D' + BE')

    Step 1 — rewrite each block with De Morgan so that only NAND appears
    ```
    C'         = (C . C)'                       G1
    (B' + C)   = (B . C')'                      G2   [ since B'+C = (B.C')' ]
    E'         = (E . E)'                       G3
    (B . E')'  = (B . E')'                      G4
    (D' + BE') = (D . (BE')')'                  G5   [ D'+X = (D.X')' , X'=G4 ]
    P'         = ((B'+C) . (D'+BE'))'           G6
    A'         = (A . A)'                       G7
    F = A + P  = (A' . P')'                     G8
    ```

    Step 2 — circuit, 8 NAND gates
    ```
       C --+--|\
           +--| )o--- C' ---------|\
              G1                  | )o--- G2 = B' + C ------+
       B ---------------------- --|/                        |
                                  G2                        |
                                                            |---|\
       E --+--|\                                                | )o--- G6 = P'
           +--| )o--- E' ---|\                              |---|/
              G3            | )o--- G4 = (B.E')' ---|\      |   (G6)
       B ------------------ |/                      | )o----+
                            G4                D ----|/
                                                   G5 = D' + BE'

       A --+--|\
           +--| )o--- A' = G7 ---|\
              G7                 | )o--- F = A + (B'+C)(D'+BE')
                 G6 -------------|/
                                (G8)
    ```

    Check at A=0, B=1, C=0, D=0, E=1
    ```
    B'+C   = 0 + 0 = 0
    BE'    = 1 . 0 = 0
    D'+BE' = 1 + 0 = 1
    P      = 0 . 1 = 0
    F      = 0 + 0 = 0
    ```

    (b) F = ((A + B) + CD) . E

    Step 1 — rewrite
    ```
    (C.D)'          = (C . D)'                      G1
    A'              = (A . A)'                      G2
    B'              = (B . B)'                      G3
    A + B + CD      = (A' . B' . (CD)')'            G4   (3-input NAND)
    (Q . E)'        = (G4 . E)'                     G5
    F = Q . E       = ((Q.E)')'                     G6
    ```

    Step 2 — circuit, 6 NAND gates
    ```
       C ---|\
            | )o--- (CD)' -------------+
       D ---|/  G1                     |
                                       |
       A --+--|\                       |
           +--| )o--- A' --------------+---|\
              G2                       |   | 3 | )o--- G4 = A + B + CD
       B --+--|\                       +---|NAND|
           +--| )o--- B' --------------+
              G3

       G4 ---|\                         +---|\
             | )o--- G5 = (G4 . E)' ----+   | )o--- F = (A+B+CD).E
       E ----|/  (G5)                   +---|/  (G6)
    ```

    Check at A=0, B=0, C=1, D=1, E=1
    ```
    A+B+CD = 0 + 0 + 1 = 1
    F = 1 . 1 = 1
    ```

    - Gate count: (a) 8 NAND gates, (b) 6 NAND gates. In both cases the trick is the identity `X + Y = (X' . Y')'`, which turns every OR into a NAND whose inputs are already available in complemented form.

### 13. What is basic Logic gate? Which gate are called Universal gate and write down advantages of Universal gate? *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 873-874 (ET: N/A)]*

Answer: Basic logic gate
    - A `basic logic gate` is one of the three gates that match the three fundamental operations of Boolean algebra. Every other gate is built from them.
    ```
    AND : Y = A.B     output 1 only when ALL inputs are 1
    OR  : Y = A+B     output 1 when ANY input is 1
    NOT : Y = A'      output is the opposite of the input
    ```
    ```
    A  B | AND | OR |     A | NOT
    -----+-----+----+     --+----
    0  0 |  0  | 0  |     0 |  1
    0  1 |  0  | 1  |     1 |  0
    1  0 |  0  | 1  |
    1  1 |  1  | 1  |
    ```

    Universal gates
    - `NAND` and `NOR` are called universal gates, because each one alone can build NOT, AND and OR — and any Boolean function can be written with only those three.
    ```
    From NAND :  A' = (A.A)'          1 gate
                 A.B = ((A.B)')'       2 gates
                 A+B = (A'.B')'        3 gates

    From NOR  :  A' = (A+A)'          1 gate
                 A+B = ((A+B)')'       2 gates
                 A.B = (A'+B')'        3 gates
    ```
    ```
       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A + B      (OR from three NAND gates)
       B --+--|\     B' --|/
           +--| )o--
    ```

    Advantages of universal gates
    - `One gate type only.` A whole circuit can be built from a single kind of IC, so purchasing, stocking and replacement are simpler and cheaper.
    - `Lower transistor count in CMOS.` A CMOS NAND uses 4 transistors; an AND needs 6, because it is a NAND plus an inverter. Building everything from NAND therefore saves silicon area.
    - `Uniform propagation delay.` Every gate in the circuit has the same timing characteristics, which makes timing analysis and race-condition checking far easier.
    - `Direct conversion from a K-map.` A simplified sum-of-products expression converts to a NAND-NAND circuit with no structural change:
    ```
    F = AB + CD = ((AB)'.(CD)')'
    ```
    - `Spare gates are reusable.` A quad NAND IC leaves unused gates that can serve as inverters anywhere in the design.
    - `Simpler fabrication and testing`, since only one cell has to be characterised and verified.
    - `Faster switching` for NAND in CMOS, because the series transistors are the faster n-channel type.

    - The one cost: a function that needs many OR operations uses more NAND gates than a mixed design would. In modern VLSI this is outweighed by the manufacturing advantage.

### 14. Implement X-OR gate using NAND gate. Maximum 4 NAND gate are using. *[PGCB Assistant Engineer (CSE) 30.09.2021 CMPCT 862 (ET: BUET)]*

Answer: XOR is 1 only when the inputs differ.
    ```
    Y = A (+) B = A'B + AB'
    ```

    Circuit with exactly 4 NAND gates
    ```
       A ---+-------------------------|\
            |                         | )o--- G2 = (A . G1)'
            |          +--------------|/          |
            |          |             (G2)         |
            +---|\     |                          |---|\
                | )o---+--- G1 = (A.B)'           |   | )o--- Y = A (+) B
            +---|/     |                          |---|/
            |  (G1)    |                         (G4)
       B ---+----------+--------------|\          |
                                      | )o--- G3 = (B . G1)'
       B ------------------------------|/
                                      (G3)
    ```
    - As a level list:
    ```
    G1 : X  = (A . B)'
    G2 : Y1 = (A . X)'
    G3 : Y2 = (B . X)'
    G4 : Y  = (Y1 . Y2)'
    ```

    Proof
    ```
    X  = (AB)'
    Y1 = (A.X)'  ->  Y1' = A.X = A(AB)' = A(A'+B') = AB'
    Y2 = (B.X)'  ->  Y2' = B.X = B(AB)' = B(A'+B') = A'B

    Y  = (Y1.Y2)' = Y1' + Y2' = AB' + A'B = A (+) B
    ```

    Truth table
    ```
    A  B | X=(AB)' | Y1=(A.X)' | Y2=(B.X)' | Y=(Y1.Y2)'
    -----+---------+-----------+-----------+-----------
    0  0 |    1    |     1     |     1     |     0
    0  1 |    1    |     1     |     0     |     1
    1  0 |    1    |     0     |     1     |     1
    1  1 |    0    |     1     |     1     |     0
    ```
    - The output column is exactly the XOR truth table.

    Points to note
    - Four is the `minimum` number of NAND gates for XOR. Building it the obvious way — two inverters, two ANDs and one OR, all from NAND — takes 9 gates.
    - Adding one more NAND as an inverter at the output turns the circuit into `XNOR`, using 5 gates.
    - The same four-gate structure is used inside a half adder, where the XOR gives the sum bit and one extra NAND gives the carry.

### 15. (গ) Universal logic gate কি? 3-input এর একটি Universal logic gate এর Logic symbol এবং Truth Table দেখান। *[BPSC Assistant Programmer (ICT Ministry) 2021 CMPCT 770 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `universal logic gate` is a gate that can build every other logic gate by itself. `NAND` and `NOR` are the two universal gates, because each can produce `NOT`, `AND` and `OR` — and any Boolean function can be written using only those three.

    3-input NAND gate

    Logic symbol
    ```
       A ---|‾‾‾\
            |    \
       B ---|     )o--- Y = (A . B . C)'
            |    /
       C ---|___/
    ```
    - Boolean expression: `Y = (A . B . C)'`
    - The output is 0 only when `all three` inputs are 1; in every other case it is 1.

    Truth table
    ```
    A  B  C | A.B.C | Y = (A.B.C)'
    --------+-------+-------------
    0  0  0 |   0   |      1
    0  0  1 |   0   |      1
    0  1  0 |   0   |      1
    0  1  1 |   0   |      1
    1  0  0 |   0   |      1
    1  0  1 |   0   |      1
    1  1  0 |   0   |      1
    1  1  1 |   1   |      0
    ```

    3-input NOR gate, for comparison
    ```
       A ---|\
       B ---| )o--- Y = (A + B + C)'
       C ---|/
    ```
    ```
    A  B  C | Y = (A+B+C)'
    --------+-------------
    0  0  0 |      1
    0  0  1 |      0
    0  1  0 |      0
    0  1  1 |      0
    1  0  0 |      0
    1  0  1 |      0
    1  1  0 |      0
    1  1  1 |      0
    ```
    - The NOR output is 1 only when `all` inputs are 0.

    Building a 3-input NAND from 2-input NAND gates
    ```
       A ---|\
            | )o--- (A.B)' --+---|\
       B ---|/                +--| )o--- A.B ---|\
                                 |/              | )o--- (A.B.C)'
                                          C -----|/
    ```
    ```
    G1 = (A.B)' ,  G2 = (G1.G1)' = A.B ,  G3 = (G2.C)' = (A.B.C)'
    ```
    - Three 2-input NAND gates give one 3-input NAND.

### 16. What is Universal gate? NAND and NOR gate কে Universal gate বলা হয় কেন? *[DMLC Assistant Teacher (ICT) 2021 CMPCT 827-828 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `universal gate` is a gate that can build every other logic gate on its own. NAND and NOR are the two universal gates.

    Why they are called universal
    - Every Boolean function can be written in `sum of products` form, which uses only three operations: `NOT`, `AND` and `OR`.
    - So a gate that can produce NOT, AND and OR can produce any function at all. NAND and NOR both can, which is exactly what "universal" means.
    - The reason lies in De Morgan's theorem: `(A.B)' = A' + B'` and `(A+B)' = A'.B'`. Each of these gates therefore contains both an AND-type and an OR-type behaviour together with inversion — the three ingredients needed.

    NAND builds all three
    ```
    NOT :  A' = (A . A)'                       -> 1 gate

       A ---+---|\
            |   | )o--- A'
            +---|/

    AND :  A.B = ((A.B)')'                      -> 2 gates

       A ---|\                +---|\
            | )o--- (A.B)' ---+   | )o--- A.B
       B ---|/                +---|/

    OR  :  A+B = (A' . B')'                     -> 3 gates

       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A + B
       B --+--|\     B' --|/
           +--| )o--
    ```
    ```
    A  B | A' | B' | (A'.B')'
    -----+----+----+---------
    0  0 |  1 |  1 |    0
    0  1 |  1 |  0 |    1
    1  0 |  0 |  1 |    1
    1  1 |  0 |  0 |    1      -> the OR truth table
    ```

    NOR builds all three
    ```
    NOT :  A' = (A + A)'                       -> 1 gate
    OR  :  A+B = ((A+B)')'                      -> 2 gates
    AND :  A.B = (A' + B')'                     -> 3 gates
    ```

    A two-level circuit converts with no change
    ```
    F = AB + CD = ((AB)' . (CD)')'       AND-OR becomes NAND-NAND
    ```

    Advantages
    - Only one type of gate needs to be manufactured, so the IC is cheaper and stock control is simpler.
    - In CMOS a NAND uses 4 transistors while an AND uses 6, so a NAND-only design uses less silicon.
    - Uniform propagation delay across the circuit, which makes timing easier to analyse.
    - Spare gates on an IC package can be reused anywhere.

### 17. How can you Implement AND, OR and NOT gates using only NAND and NOR gates? What is the main difference between Latch and Flip-flop? *[BPSC Assistant Programmer (Ministry of Health) 2021 CMPCT 915 (ET: N/A)]*

Answer: Part 1 — building AND, OR and NOT

    From NAND gates
    ```
    NOT :  A' = (A . A)'                        -> 1 gate

       A ---+---|\
            |   | )o--- A'
            +---|/

    AND :  A.B = ((A.B)')'                       -> 2 gates

       A ---|\                +---|\
            | )o--- (A.B)' ---+   | )o--- A.B
       B ---|/                +---|/

    OR  :  A+B = (A' . B')'    [De Morgan]       -> 3 gates

       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A + B
       B --+--|\     B' --|/
           +--| )o--
    ```

    From NOR gates
    ```
    NOT :  A' = (A + A)'                        -> 1 gate
    OR  :  A+B = ((A+B)')'                       -> 2 gates
    AND :  A.B = (A' + B')'    [De Morgan]       -> 3 gates
    ```

    | Gate to build | With NAND | With NOR |
    |---|---|---|
    | NOT | 1 | 1 |
    | AND | 2 | 3 |
    | OR | 3 | 2 |

    Part 2 — Latch versus Flip-flop

    - Both store one bit. The difference is `when` they respond to their inputs.
    - A `latch` is `level-triggered`: it follows its inputs for as long as the enable line is high. It is transparent during that whole period.
    - A `flip-flop` is `edge-triggered`: it looks at its inputs only at the instant the clock goes from 0 to 1 (or 1 to 0), and ignores them at every other moment.

    ```
       CLK    __|‾‾‾‾‾‾|______|‾‾‾‾‾‾|____

       Latch  responds during the whole HIGH period  (level)
                    |<---->|

       Flip-flop responds only at this instant       (edge)
                 ^
    ```

    | Point | Latch | Flip-flop |
    |---|---|---|
    | Triggering | Level (enable high) | Clock edge |
    | Transparency | Transparent while enabled | Never transparent |
    | Clock needed | Not necessarily | Yes |
    | Built from | Cross-coupled gates | Two latches (master-slave) |
    | Speed and area | Faster, fewer gates | Slower, more gates |
    | Timing control | Poor — output can change any time | Precise, changes only on the edge |
    | Used in | Asynchronous circuits, simple storage | Registers, counters, shift registers |
    | Examples | SR latch, D latch | D, JK, T flip-flop |

    - The main practical difference: a flip-flop's output changes at one predictable instant, so many of them can be clocked together in a synchronous system. A latch's output can change at any time while enabled, which causes race conditions in a large design.

### 18. Make NAND gate using NOR gate. *[BMA Signal Assistant Engineer (Computer) 2021 CMPCT 933 (ET: BUET)]*

Answer: A NAND gate needs `4 NOR gates`. The route is De Morgan's theorem.
    ```
    NAND :  Y = (A . B)'
            A . B = (A' + B')'          De Morgan
       so   Y = ((A' + B')')'
    ```
    - The plan: invert both inputs with NOR, NOR them together to get `A.B`, then invert once more.

    Circuit
    ```
       A --+--|\
           +--| )o--- A' -----|\
              G1              | )o--- G3 = (A' + B')' = A . B ---+
       B --+--|\         B' --|/                                 |
           +--| )o---         G3                                 |
              G2                                                 |
                                                +----------------+
                                                |
                                                +---|\
                                                |   | )o--- Y = (A.B)'
                                                +---|/
                                                   G4
    ```
    - As a level list:
    ```
    G1 : A' = (A + A)'
    G2 : B' = (B + B)'
    G3 : X  = (A' + B')' = A . B
    G4 : Y  = (X + X)'   = (A.B)'
    ```

    Truth table
    ```
    A  B | A' | B' | G3 = (A'+B')' | Y = G3'
    -----+----+----+---------------+--------
    0  0 |  1 |  1 |       0       |    1
    0  1 |  1 |  0 |       0       |    1
    1  0 |  0 |  1 |       0       |    1
    1  1 |  0 |  0 |       1       |    0
    ```
    - The output column is exactly the NAND truth table.

    Points to note
    - A NOR gate with both inputs tied together works as an inverter, since `(A + A)' = A'`.
    - Four gates is the minimum. The dual result also holds: a NOR gate needs 4 NAND gates, by the same argument.
    - This construction is the standard proof that NOR is a `universal gate` — if NOR can build NAND, and NAND can build everything, then so can NOR.

### 19. Design 3 input NAND gate and 2 input XOR gate using 2 input NAND gate. *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1034 (ET: BUET)]*

Answer: Part 1 — 3-input NAND from 2-input NAND gates

    ```
    Required : Y = (A . B . C)'

    Step 1 : G1 = (A . B)'
    Step 2 : G2 = (G1 . G1)' = G1' = A . B        (NAND used as an inverter)
    Step 3 : Y  = (G2 . C)'  = (A . B . C)'
    ```
    ```
       A ---|\
            | )o--- G1 = (A.B)' --+---|\
       B ---|/                    +---| )o--- G2 = A.B ---|\
           (G1)                       |/                   | )o--- Y = (A.B.C)'
                                     (G2)             C ---|/
                                                          (G3)
    ```
    ```
    A  B  C | G1=(AB)' | G2=AB | Y=(G2.C)'
    --------+----------+-------+----------
    0  0  0 |    1     |   0   |    1
    0  1  1 |    1     |   0   |    1
    1  1  0 |    0     |   1   |    1
    1  1  1 |    0     |   1   |    0      -> only this row is 0, correct
    ```
    - `3 gates` are needed.

    Part 2 — 2-input XOR from 2-input NAND gates

    ```
    Y = A (+) B = A'B + AB'

    G1 : X  = (A . B)'
    G2 : Y1 = (A . X)'
    G3 : Y2 = (B . X)'
    G4 : Y  = (Y1 . Y2)'
    ```
    ```
       A ---+-------------------|\
            |                   | )o--- Y1 = (A.X)' --+
            |         +---------|/                    |
            |         |        (G2)                   |---|\
            +---|\    |                                   | )o--- Y = A(+)B
                | )o--+--- X = (A.B)'                 |---|/
            +---|/    |                               |  (G4)
            |  (G1)   |                               |
       B ---+---------+--------|\                     |
                               | )o--- Y2 = (B.X)' ---+
       B -----------------------|/
                               (G3)
    ```

    Proof
    ```
    Y1' = A.X = A(AB)' = A(A'+B') = AB'
    Y2' = B.X = B(AB)' = B(A'+B') = A'B
    Y   = (Y1.Y2)' = Y1' + Y2' = AB' + A'B = A (+) B
    ```
    ```
    A  B | X=(AB)' | Y1 | Y2 | Y
    -----+---------+----+----+---
    0  0 |    1    |  1 |  1 | 0
    0  1 |    1    |  1 |  0 | 1
    1  0 |    1    |  0 |  1 | 1
    1  1 |    0    |  1 |  1 | 0
    ```
    - `4 gates` are needed, and four is the minimum for XOR.

    - Total for the whole question: 3 NAND gates for the 3-input NAND and 4 NAND gates for the XOR.

### 20. How will realize a AND gate and OR gate using CMOS NAND and NOR gate? *[Bangladesh Bank Assistant Maintenance Engineer 2019 CMPCT 1051-1052 (ET: BUET)]*

Answer: In CMOS the natural gates are the `inverting` ones — NAND and NOR — because a CMOS gate is built as a pull-up network of PMOS transistors and a pull-down network of NMOS transistors, and that structure always inverts. AND and OR are therefore made by adding an `inverter` at the output.

    AND gate from a CMOS NAND — 2 stages
    ```
       A ---|\                   +---|\
            | )o--- (A.B)' ------+   | )o--- Y = A . B
       B ---|/                   +---|/
          CMOS NAND                CMOS inverter
          (4 transistors)          (2 transistors)
    ```
    ```
    Y = ((A . B)')' = A . B
    ```
    - The inverter can be a separate CMOS inverter, or a NAND gate with both inputs tied together, since `(X.X)' = X'`.
    - Transistor count: 4 + 2 = `6 transistors`.

    OR gate from a CMOS NOR — 2 stages
    ```
       A ---|\                   +---|\
            | )o--- (A+B)' ------+   | )o--- Y = A + B
       B ---|/                   +---|/
          CMOS NOR                 CMOS inverter
          (4 transistors)          (2 transistors)
    ```
    ```
    Y = ((A + B)')' = A + B
    ```
    - Transistor count: 4 + 2 = `6 transistors`.

    Why CMOS has no direct AND or OR gate
    ```
    CMOS NAND (2-input)                CMOS NOR (2-input)

          Vdd                                Vdd
           |                                  |
       +---+---+                              A---| PMOS
       |       |                              |
       A       B   (PMOS in PARALLEL)         B---| PMOS   (PMOS in SERIES)
       |       |                              |
       +---+---+                              +--- Y
           |                                  |
           Y                              +---+---+
           |                              |       |
           A  (NMOS in SERIES)            A       B  (NMOS in PARALLEL)
           |                              |       |
           B                              +---+---+
           |                                  |
          GND                                GND
    ```
    - The PMOS pull-up network conducts when the input is LOW, and the NMOS pull-down network conducts when the input is HIGH. This arrangement can only produce an inverted output, which is why NAND and NOR are the primitive CMOS gates.

    Truth tables
    ```
    A  B | (A.B)' | AND   |  (A+B)' | OR
    -----+--------+-----  +---------+----
    0  0 |   1    |  0    |    1    | 0
    0  1 |   1    |  0    |    0    | 1
    1  0 |   1    |  0    |    0    | 1
    1  1 |   0    |  1    |    0    | 1
    ```

    - Practical point: because AND and OR each cost an extra inverter stage, CMOS designers keep circuits in NAND/NOR form wherever possible. NAND is usually preferred over NOR, since its series transistors are the faster n-channel type, while a NOR puts the slower p-channel transistors in series.

### 21. (খ) Universal Gate কাকে বলে? Universal Gate-এর সার্বজনীনতা প্রমাণ করুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1074 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `universal gate` is a gate that can build every other logic gate by itself. `NAND` and `NOR` are the two universal gates.

    - The reason: any Boolean function can be written in `sum of products` form, which uses only `NOT`, `AND` and `OR`. A gate that produces those three can therefore produce any function.

    Proof of universality — NAND

    (a) NOT — 1 gate
    ```
       A ---+---|\
            |   | )o--- A'                  A' = (A . A)'
            +---|/
    ```
    ```
    A | (A.A)'
    --+-------
    0 |   1
    1 |   0        -> the NOT truth table
    ```

    (b) AND — 2 gates
    ```
       A ---|\                +---|\
            | )o--- (A.B)' ---+   | )o--- A.B      A.B = ((A.B)')'
       B ---|/                +---|/
    ```
    ```
    A  B | (A.B)' | ((A.B)')'
    -----+--------+----------
    0  0 |   1    |    0
    0  1 |   1    |    0
    1  0 |   1    |    0
    1  1 |   0    |    1       -> the AND truth table
    ```

    (c) OR — 3 gates
    ```
       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A + B      A+B = (A'.B')'   [De Morgan]
       B --+--|\     B' --|/
           +--| )o--
    ```
    ```
    A  B | A' | B' | (A'.B')'
    -----+----+----+---------
    0  0 |  1 |  1 |    0
    0  1 |  1 |  0 |    1
    1  0 |  0 |  1 |    1
    1  1 |  0 |  0 |    1      -> the OR truth table
    ```
    - NAND produces NOT, AND and OR, so NAND is universal.

    Proof of universality — NOR
    ```
    NOT :  A' = (A + A)'                    -> 1 gate
    OR  :  A+B = ((A+B)')'                   -> 2 gates
    AND :  A.B = (A' + B')'  [De Morgan]     -> 3 gates
    ```
    ```
    A  B | A' | B' | (A'+B')'
    -----+----+----+---------
    0  0 |  1 |  1 |    0
    0  1 |  1 |  0 |    0
    1  0 |  0 |  1 |    0
    1  1 |  0 |  0 |    1      -> the AND truth table
    ```
    - NOR produces all three as well, so NOR is universal.

    The general conversion
    ```
    Any function -> SOP -> two-level AND-OR circuit
    F = AB + CD = ((AB)' . (CD)')'      -> a pure NAND-NAND circuit
    ```
    - By duality, a product-of-sums (OR-AND) circuit becomes NOR-NOR the same way, with no extra gates.

### 22. What do you understand by universality of logic gate? Prove universality of NOR logic gate. *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 1280 (ET: N/A)]*

**Design Basic gate using NOR gate or Show that NOR is gate Universal gate.** *[BRiCM Assistant Maintenance Engineer 24.02.2025 BTBX 40 (ET: BRiCM)]*

Answer: Universality of a logic gate
    - `Universality` means that a single type of gate is enough, on its own, to build every other logic gate and therefore any Boolean function at all.
    - The reason it is possible: every Boolean function can be written in `sum of products` form, which uses only three operations — `NOT`, `AND` and `OR`. If one gate can produce those three, it can produce anything.
    - Only `NAND` and `NOR` have this property. AND, OR and XOR do not — none of them can produce inversion on its own.

    Proof of universality for NOR

    (a) NOT from NOR — 1 gate
    ```
       A ---+---|\
            |   | )o--- A'                A' = (A + A)'
            +---|/
    ```
    ```
    A | (A + A)'
    --+---------
    0 |    1
    1 |    0        -> the NOT truth table
    ```

    (b) OR from NOR — 2 gates
    ```
       A ---|\                +---|\
            | )o--- (A+B)' ---+   | )o--- A + B      A+B = ((A+B)')'
       B ---|/                +---|/
    ```
    ```
    A  B | (A+B)' | ((A+B)')'
    -----+--------+----------
    0  0 |   1    |     0
    0  1 |   0    |     1
    1  0 |   0    |     1
    1  1 |   0    |     1      -> the OR truth table
    ```

    (c) AND from NOR — 3 gates
    ```
       A --+--|\
           +--| )o-- A' --|\
                          | )o--- A . B      A.B = (A' + B')'  [De Morgan]
       B --+--|\     B' --|/
           +--| )o--
    ```
    ```
    A  B | A' | B' | A'+B' | (A'+B')'
    -----+----+----+-------+---------
    0  0 |  1 |  1 |   1   |    0
    0  1 |  1 |  0 |   1   |    0
    1  0 |  0 |  1 |   1   |    0
    1  1 |  0 |  0 |   0   |    1      -> the AND truth table
    ```

    - NOR produces NOT, OR and AND, so NOR alone is `functionally complete` — it is a universal gate.

    The general conversion
    ```
    Any function -> product of sums -> two-level OR-AND circuit
    F = (A+B)(C+D) = ((A+B)' + (C+D)')'      -> a pure NOR-NOR circuit
    ```
    - The structure does not change: every OR becomes a NOR and the final AND becomes a NOR. The same argument with De Morgan's other form turns an AND-OR circuit into NAND-NAND.

    - Practical value: a whole chip can be fabricated from one repeated cell. NOR was the gate of choice in early RTL logic; CMOS designs prefer NAND, because its series transistors are the faster n-channel type.

### 23. (b) Design a NAND gate using analog devices. *[BPSC Assistant Programmer 08-12-2026]*

Answer:

- A NAND gate gives output **0 only when all inputs are 1**: $Y = \overline{A \cdot B}$.
- "Analog devices" here means building it from **discrete components** — **diodes, resistors and transistors** — instead of using a ready-made IC (such as the 7400). The two classic designs are the **DTL (Diode-Transistor Logic) NAND** and the **CMOS NAND**.

**Design 1 — DTL NAND gate (diodes + resistor + NPN transistor)**

```
                     +5 V                       +5 V
                      |                          |
                    [R1] 5 k                   [Rc] 2.2 k
                      |                          |
   A ---|<|---+       |                          +------------- Y = (A.B)'
         DA   |       |                          |
              +-------+----|>|----|>|----+       C
   B ---|<|---+      (P)    D1     D2    |      /
         DB                              +----B      Q (NPN)
                                         |      \
                                       [Rb]      E
                                         |       |
                                        GND     GND

   DA, DB : input diodes (anodes at point P, cathodes at inputs A and B)
   D1, D2 : level-shift diodes between point P and the transistor base
```

**How it works:**
- **If any input is LOW (0 V):** that input diode conducts and pulls point P down to about 0.7 V. This is not enough to forward-bias D1, D2 and the base-emitter junction (needs about 2.1 V), so the **transistor is OFF** and the output is pulled **HIGH** through $R_C$ → **Y = 1**.
- **If both inputs are HIGH (+5 V):** both input diodes are reverse-biased, so current from $R_1$ flows through D1, D2 into the base. The **transistor saturates** and the output falls to $V_{CE(sat)} \approx 0.2$ V → **Y = 0**.
- The diode part works as an **AND** gate and the transistor works as an **inverter (NOT)** → AND + NOT = **NAND**.

**Design 2 — CMOS NAND gate (2 PMOS + 2 NMOS transistors)**

```
                 +VDD
            +------+------+
            |             |
   A --o| PMOS1   B --o| PMOS2        (PMOS in PARALLEL — pull-up network)
            |             |
            +------+------+------------ Y = (A.B)'
                   |
          A ----| NMOS1                (NMOS in SERIES — pull-down network)
                   |
          B ----| NMOS2
                   |
                  GND
```

- **Pull-down (2 NMOS in series):** the output connects to ground **only when A = 1 AND B = 1** (both NMOS ON) → Y = 0.
- **Pull-up (2 PMOS in parallel):** if **A = 0 OR B = 0**, at least one PMOS is ON and connects Y to $V_{DD}$ → Y = 1.
- CMOS draws almost no static current, which is why all modern chips use it.

**Truth table (both designs)**

| A | B | Y = (A·B)' |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

- **Why NAND matters:** NAND is a **universal gate** — any logic function (NOT, AND, OR, XOR, flip-flops) can be built using only NAND gates, so being able to build NAND from basic components means any digital circuit can be built.

### 24. 3.(b) ডিজিটাল লজিক ডিজাইনের ক্ষেত্রে ২ টি ইউনিভার্সাল গেইটের নাম লিখুন । *[EGCB Sub-Assistant Engineer (ICT) 2022 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) The two universal gates are the `NAND` gate and the `NOR` gate.

A `universal gate` is a gate that can build every other logic gate (NOT, AND, OR, XOR, XNOR) by itself. So a whole digital circuit can be made with only NAND gates, or with only NOR gates.

The two universal gates

| Gate | Meaning | Boolean expression | Output is 1 when |
|---|---|---|---|
| `NAND` | NOT + AND | `Y = (A . B)'` | at least one input is 0 |
| `NOR` | NOT + OR | `Y = (A + B)'` | all inputs are 0 |

Truth table

```
 A  B | NAND  NOR
 -----+-----------
 0  0 |  1     1
 0  1 |  1     0
 1  0 |  1     0
 1  1 |  0     0
```

Why they are called universal
- With one gate type we can make `NOT`, `AND` and `OR`. Every Boolean function can be written with these three, so every circuit can be built.
- Example: tie both inputs of a NAND together and it becomes a NOT gate: `(A . A)' = A'`. The same trick works with NOR: `(A + A)' = A'`.

Points to note
- `AND`, `OR` and `NOT` are the basic gates. They are not universal, because none of them alone can make all the others.
- Chip makers like NAND and NOR because one gate type is cheap and easy to fabricate in large numbers.

### 25. What is a Universal Gate? Prove that the NAND Gate is a Universal Gate. *[Combined Bank Assistant Programmer 17.01.2026]*

Answer: A universal gate is a logic gate that can build every other gate, so any Boolean function can be made with this one type of gate only. NAND and NOR are the two universal gates.

What we have to prove
- Every Boolean function can be written with only three operations: NOT, AND and OR.
- So if NAND alone can make NOT, AND and OR, then NAND can make any circuit. That is the whole proof.

The NAND gate
```
Y = (A . B)'          output is 0 only when both inputs are 1
```

(i) NOT gate from NAND (1 gate)

Join the two inputs together.
```
Y = (A . A)' = A'

A ---+---|‾‾\
     |   |   )o--- A'
     +---|__/
```

(ii) AND gate from NAND (2 gates)

Make NAND first, then invert it with a second NAND.
```
Y = ((A . B)')' = A . B

A ---|‾‾\   (A.B)'  +--|‾‾\
     |   )o---------|  |   )o--- A . B
B ---|__/           +--|__/
```

(iii) OR gate from NAND (3 gates)

Invert both inputs, then NAND them. De Morgan's law gives OR.
```
Y = (A' . B')' = (A')' + (B')' = A + B

A ---+--|‾‾\
     |  |   )o--- A' ---|‾‾\
     +--|__/            |   )o--- A + B
B ---+--|‾‾\            |  |
     |  |   )o--- B' ---|__/
     +--|__/
```

Check with a truth table

| A | B | A' = (A.A)' | B' = (B.B)' | ((A.B)')' = AND | (A'.B')' = OR |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 | 1 |

The last two columns are exactly the AND and OR truth tables. So NOT, AND and OR are all made from NAND only. Hence NAND is a universal gate (proved).

Points to note
- Gates needed: NOT = 1, AND = 2, OR = 3, NOR = 4, XOR = 4 NAND gates.
- Any sum-of-products circuit (AND-OR) can be changed directly to NAND-NAND. Example: `AB + CD = ((AB)' . (CD)')'`.
- Benefit: a factory or a chip needs only one type of gate, so the design is simpler and cheaper.
- AND, OR and NOT are basic gates. No single one of them is universal: AND and OR cannot invert, and NOT cannot join two inputs.

### 26. 2 (b)Explain properties of universal gates. How an XOR gate can be implemented using NAND gates? Explain with the appropriate figures. 6 *[46th BCS Computer Science (971) (ET: BPSC)]*

Answer: A universal gate is a gate that can make every other logic gate by itself. NAND and NOR are the two universal gates. An XOR gate can be made with four 2-input NAND gates.

Properties of universal gates
- Functionally complete: any Boolean function can be built with only NAND gates or only NOR gates.
- They can make the three basic gates NOT, AND and OR, so they can make everything else.
- Tying the two inputs together makes a NOT gate: `(A·A)' = A'` and `(A+A)' = A'`.
- They are commutative, `(A·B)' = (B·A)'`, but not associative, `((A·B)'·C)'` is not equal to `(A·(B·C)')'`.
- Only one type of IC is needed for a full circuit, so the design is cheaper and simpler to build.

Basic gates from NAND
```
NOT :  A --+--[NAND]-- A'              (both inputs are A)
           +
AND :  A, B --[NAND]-- (AB)' --[NAND as NOT]-- AB
OR  :  A --[NAND as NOT]-- A' --+
                                [NAND]-- (A'·B')' = A + B
       B --[NAND as NOT]-- B' --+
```

XOR using NAND gates

The XOR function is `F = A ⊕ B = AB' + A'B`.
```
 A ---+-------------------+
      |                   [NAND 2]--- P ---+
      |            +------+                |
      +--[NAND 1]--+  N                    [NAND 4]--- F = A XOR B
      +--          |                       |
      |            +------+                |
      |                   [NAND 3]--- Q ---+
 B ---+-------------------+
```
NAND 1 takes A and B. Its output N goes to both NAND 2 and NAND 3.

Working
```
N = (A·B)'
P = (A·N)'
Q = (B·N)'
F = (P·Q)' = P' + Q'
           = A·N + B·N
           = A·(A' + B') + B·(A' + B')
           = AB' + A'B  = A XOR B
```

Truth table

| A | B | N = (AB)' | P = (AN)' | Q = (BN)' | F = (PQ)' |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 |

The last column is the XOR output: it is 1 only when A and B are different.

Points to note
- XOR needs 4 NAND gates. XNOR needs one more NAND as a NOT, so 5.
- XOR itself is not a universal gate.
- Name the outputs N, P, Q in the figure and show each step, because the marks are for the proof as well as the figure.

### 27. What are universal gates? Draw AND, OR and NOT gates by using universal gates. *[BPSC Technical (Computer technology) 2025 (ET: BPSC)]*

Answer: A universal gate is a gate that can make every other logic gate without the help of any other type of gate. `NAND` and `NOR` are the two universal gates.

Why they are called universal
- Any Boolean function can be written with only AND, OR and NOT.
- NAND alone can make AND, OR and NOT. NOR alone can also make all three.
- So with only NAND gates (or only NOR gates) we can build any digital circuit.

(a) Using NAND gates only

NOT gate: join the two inputs together (1 NAND)
```
A ---+---+------+
     |   | NAND |o---- (A.A)' = A'
     +---+------+
```

AND gate: NAND followed by a NAND used as NOT (2 NANDs)
```
A -------+------+            +---+------+
         | NAND |o-- (AB)' --+   | NAND |o---- ((AB)')' = AB
B -------+------+            +---+------+
```

OR gate: invert both inputs, then NAND them (3 NANDs)
```
A ---+---+------+
     |   | NAND |o--- A' ---+------+
     +---+------+           |      |
                            | NAND |o---- (A'.B')' = A + B
B ---+---+------+           |      |
     |   | NAND |o--- B' ---+------+
     +---+------+
```

(b) Using NOR gates only

NOT gate: join the two inputs together (1 NOR)
```
A ---+---+-----+
     |   | NOR |o---- (A + A)' = A'
     +---+-----+
```

OR gate: NOR followed by a NOR used as NOT (2 NORs)
```
A -------+-----+              +---+-----+
         | NOR |o-- (A+B)' ---+   | NOR |o---- ((A+B)')' = A + B
B -------+-----+              +---+-----+
```

AND gate: invert both inputs, then NOR them (3 NORs)
```
A ---+---+-----+
     |   | NOR |o--- A' ---+-----+
     +---+-----+           |     |
                           | NOR |o---- (A' + B')' = A.B
B ---+---+-----+           |     |
     |   | NOR |o--- B' ---+-----+
     +---+-----+
```
(`o` at the output means the small inversion bubble.)

Number of gates needed

| Gate to make | NAND gates | NOR gates |
|---|---|---|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |

Proof of the OR (from NAND) and AND (from NOR): De Morgan's law
```
(A'.B')'   = A'' + B'' = A + B
(A' + B')' = A''.B''   = A.B
```

Points to note
- XOR and XNOR are not universal, because they alone cannot make AND or OR.
- Universal gates are useful in practice because a factory can make a whole circuit from one type of gate, which is cheaper and simpler.

### 28. ৪(খ) NAND gate এর সার্বজনীনতা প্রমাণ করুন ৪ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

Answer: (Answered in English, as required for IT topics.) A gate is universal if every logic circuit can be built with that gate alone. Any circuit can be made from NOT, AND and OR. So if we build these three with only NAND gates, the NAND gate is proved universal.

NAND gate: `Y = (A.B)'`

| A | B | (A.B)' |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

(i) NOT gate from NAND (1 gate)
```
        +------+
 A --+--|      |
     |  | NAND |o---- Y = (A.A)' = A'
     +--|      |
        +------+
```
- Join both inputs together. Because `A.A = A`, the output is `A'`.

(ii) AND gate from NAND (2 gates)
```
 A ----|      |  (A.B)'     |      |
       | NAND |o---------+--| NAND |o---- Y = ((A.B)')' = A.B
 B ----|      |          +--|      |
```
- The first gate gives `(A.B)'`. The second gate works as NOT and removes the bar.

(iii) OR gate from NAND (3 gates)
```
 A --+--| NAND |o---- A' ----|      |
     +--|      |             | NAND |o---- Y = (A'.B')' = A + B
 B --+--| NAND |o---- B' ----|      |
     +--|      |
```
- First invert `A` and `B`, then NAND them. By De Morgan's law, `(A'.B')' = A + B`.

Check with a truth table

| A | B | NOT: (A.A)' | AND: ((A.B)')' | OR: (A'.B')' |
|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 0 | 1 | 1 |

The columns match NOT A, `A.B` and `A + B`. So NOT, AND and OR can all be made from NAND alone, and any circuit can be made from these three. Hence NAND is a universal gate (proved).

Points to note
- Number of NAND gates: NOT = 1, AND = 2, OR = 3, XOR = 4, NOR = 4.
- NOR is the other universal gate. AND, OR and NOT are not universal alone.

## Basic Logic Gates, Boolean Circuits & Digital Fundamentals (14)

### 1. NOR গেইট এর দুটি ইনপুট a, b হলে আউটপুট x কত? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) For a two-input NOR gate with inputs a and b, the output is
   ```
   x = (a + b)'          also written  x = NOT (a OR b)
   ```
   - The NOR gate is an `OR gate followed by a NOT gate`. The output is 1 only when `both` inputs are 0; any 1 at the input makes the output 0.

   Symbol
   ```
      a ---|\
           | )o--- x = (a + b)'
      b ---|/
   ```

   Truth table
   ```
   a  b | a + b | x = (a+b)'
   -----+-------+-----------
   0  0 |   0   |     1
   0  1 |   1   |     0
   1  0 |   1   |     0
   1  1 |   1   |     0
   ```

   Points to note
   - By De Morgan's theorem, `(a + b)' = a' . b'`, so a NOR gate can equally be drawn as an AND gate with both inputs inverted. This is called the `bubbled AND` form.
   - The output is 1 only for the single input combination `a = 0, b = 0`. That is why NOR is sometimes called the "all-zero detector".
   - NOR is a `universal gate`: NOT = (a + a)', OR = ((a+b)')', and AND = (a' + b')'.

### 2. (a) Consider the following logic circuit. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 75-76 (ET: BPSC)]*
(i) Derive the Boolean expression algebraically for T1 through T4. Derive F1 and F2 as function of the three inputs A, B and C. (ii) Use K-map to simplify these expressions F_1 and F_2, and show that they are equivalent to the ones obtained in (i).

* **(i) Derive the Boolean expression algebraically for T1 through T4. Derive F1 and F2 as function of the three inputs A, B and C.**
 * **(ii) Use K-map to simplify these expressions F1 and F2, and show that they are equivalent to the ones obtained in (i).**

Answer: `F1 = AB + BC` and `F2 = BC`. The K-maps in part (ii) give the same two expressions.

The printed question line leaves the figure out. This is the circuit from the exam paper.

![Logic circuit with inputs A, B and C: T1 is an AND gate fed by A and B, T2 is an OR gate fed by A and B, T3 and T4 are AND gates fed by B and C, output F1 is the OR of T1 and T3, and output F2 is the AND of T2 and T4](images/dld-circuit-t1-t4-f1-f2.webp)

*The exam circuit: a dot marks a real connection, and two lines that cross without a dot are not joined.*

The inverters on A and B are drawn, but their outputs `A'` and `B'` go to no gate. So no complemented input appears in the answer.

(i) Boolean expressions of T1 to T4, F1 and F2

Start from the inputs. Write the output of each gate from the lines that enter it.

| Gate output | Gate type | Inputs | Expression |
|---|---|---|---|
| T1 | AND | A, B | `T1 = AB` |
| T2 | OR | A, B | `T2 = A + B` |
| T3 | AND | B, C | `T3 = BC` |
| T4 | AND | C, B | `T4 = BC` |
| F1 | OR | T3, T1 | `F1 = T1 + T3` |
| F2 | AND | T2, T4 | `F2 = T2 T4` |

Now put the T values into F1 and F2.

```
F1 = T1 + T3
   = AB + BC

F2 = T2 T4
   = (A + B) BC
   = ABC + BBC        distributive law
   = ABC + BC         because BB = B
   = BC (A + 1)       take BC common
   = BC               because A + 1 = 1
```

Truth table

| A | B | C | T1 = AB | T2 = A + B | T3 = BC | T4 = BC | F1 = T1 + T3 | F2 = T2 T4 |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

Read the rows where the output is 1. These are the minterms.

```
F1(A, B, C) = Σm(3, 6, 7)
F2(A, B, C) = Σm(3, 7)
```

(ii) K-map simplification

The columns follow the order 00, 01, 11, 10, so only one bit changes between neighbours.

K-map for F1

| A \ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 (m3) | 0 |
| 1 | 0 | 0 | 1 (m7) | 1 (m6) |

| Group | Cells | What stays the same | What changes | Term |
|---|---|---|---|---|
| Pair 1 | m6, m7 | A = 1, B = 1 | C | `AB` |
| Pair 2 | m3, m7 | B = 1, C = 1 | A | `BC` |

So `F1 = AB + BC`. The cell m7 is used in both pairs, and this is allowed.

K-map for F2

| A \ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 (m3) | 0 |
| 1 | 0 | 0 | 1 (m7) | 0 |

| Group | Cells | What stays the same | What changes | Term |
|---|---|---|---|---|
| Pair 1 | m3, m7 | B = 1, C = 1 | A | `BC` |

So `F2 = BC`.

Showing that the results are equivalent

| Output | From the circuit, part (i) | From the K-map, part (ii) | Output for rows 0 to 7 (both forms) |
|---|---|---|---|
| F1 | `AB + BC` | `AB + BC` | 0 0 0 1 0 0 1 1 |
| F2 | `(A + B) BC = BC` | `BC` | 0 0 0 1 0 0 0 1 |

- F1 is the same expression in both parts. The circuit form was already the minimum sum of products.
- F2 looks different at first, as `(A + B) BC`. But algebra reduces it to `BC`, which is the K-map result.
- Both forms give the same output in all 8 rows, so they are equivalent.

Final answer: `T1 = AB`, `T2 = A + B`, `T3 = T4 = BC`, `F1 = AB + BC`, `F2 = BC`.

Points to note
- `F1 = B(A + C)` is also correct. It is the factored form of `AB + BC`.
- T3 and T4 are the same function. So F2 needs only one AND gate, and the OR gate T2 is not needed.
- A common mistake is to write the K-map columns as 00, 01, 10, 11. Then the columns 01 and 10 sit side by side although two bits change between them, so a wrong group can be made.

### 3. (b) Draw the X-OR and X-NOR gate truth table diagram. *[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1445 (ET: N/A)]*

Answer: XOR gate (Exclusive-OR)
   - Output is 1 when the inputs are `different`, 0 when they are the same.
   ```
   Y = A (+) B = A'B + AB'
   ```
   ```
          A ---|\
               | )>--- Y      symbol: OR shape with a second curved line
          B ---|/             at the input side
   ```
   ```
   A  B | Y = A (+) B
   -----+------------
   0  0 |     0
   0  1 |     1
   1  0 |     1
   1  1 |     0
   ```

   XNOR gate (Exclusive-NOR)
   - Output is 1 when the inputs are `the same`, 0 when they differ. It is the complement of XOR, so it is also called the `equivalence` gate.
   ```
   Y = (A (+) B)' = A'B' + AB
   ```
   ```
          A ---|\
               | )>o-- Y      the same symbol with a bubble at the output
          B ---|/
   ```
   ```
   A  B | Y = (A (+) B)'
   -----+---------------
   0  0 |       1
   0  1 |       0
   1  0 |       0
   1  1 |       1
   ```

   Side by side
   ```
   A  B | AND | OR | XOR | XNOR
   -----+-----+----+-----+-----
   0  0 |  0  | 0  |  0  |  1
   0  1 |  0  | 1  |  1  |  0
   1  0 |  0  | 1  |  1  |  0
   1  1 |  1  | 1  |  0  |  1
   ```

   Uses
   - `XOR` — the sum bit of a half adder and a full adder, parity generation, comparing two bits for inequality, and the toggle in encryption and CRC.
   - `XNOR` — equality comparison, so it is the building block of a digital comparator, and parity checking of even parity.
   - For more than two inputs, XOR outputs 1 when an `odd` number of inputs are 1, which is exactly what a parity generator needs.

   XOR and XNOR
   ![Logic gate symbols and truth tables, including the XOR gate which outputs 1 when its inputs differ and the XNOR gate which outputs 1 when they are the same](images/logic-gates-gfg.webp)

   ***XOR** answers "are the inputs different?"; **XNOR** answers "are they the same?". That is why XOR is the core of an adder and XNOR of a comparator. (Diagram: GeeksforGeeks, "Logic Gates".)*

### 4. \bar{A}\bar{B}.(\overline{A+B}).C ; Write Truth Table. *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT 1320 (ET: DU)]*

Answer: The expression is
   ```
   F = A'B' . (A + B)' . C
   ```

   Step 1 — simplify first
   ```
   (A + B)' = A'B'                  De Morgan's theorem
   F = A'B' . A'B' . C
     = A'B' . C                     since X . X = X (idempotent law)
   F = A'B'C
   ```
   - So the function is 1 only when A = 0, B = 0 and C = 1 — a single minterm, m1.

   Step 2 — truth table
   ```
   A  B  C | A' | B' | A'B' | (A+B)' | F = A'B'.(A+B)'.C
   --------+----+----+------+--------+------------------
   0  0  0 | 1  | 1  |  1   |   1    |        0
   0  0  1 | 1  | 1  |  1   |   1    |        1
   0  1  0 | 1  | 0  |  0   |   0    |        0
   0  1  1 | 1  | 0  |  0   |   0    |        0
   1  0  0 | 0  | 1  |  0   |   0    |        0
   1  0  1 | 0  | 1  |  0   |   0    |        0
   1  1  0 | 0  | 0  |  0   |   0    |        0
   1  1  1 | 0  | 0  |  0   |   0    |        0
   ```

   Result
   ```
   F = A'B'C = Sigma m(1)      -> output is 1 for exactly one row, A B C = 0 0 1
   ```

   Logic circuit
   ```
      A ---|>o--- A' ---+
                        |---|\
      B ---|>o--- B' ---+    | )--- F
                        |    |/
      C -----------------+   (3-input AND)
   ```
   - Only three inverters are not needed — two inverters (for A and B) and one 3-input AND gate build the whole circuit, because the `(A+B)'` term was absorbed by simplification.

### 5. Draw the logic circuit of the Boolean Expression, Q = \bar{A}\bar{B} + BC\overline{(B+C)}; find Q as output where input (A, B, C) = (1, 0, 1). *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 CMPCT 307 (ET: BIBM)]*

Answer: The expression is
   ```
   Q = A'B' + B.C.(B + C)'
   ```

   Step 1 — simplify the second term
   ```
   (B + C)' = B'C'                       De Morgan
   B . C . (B + C)' = B . C . B' . C'
                    = (B . B') . (C . C')
                    = 0 . 0
                    = 0                  since X . X' = 0
   ```
   - The second term is `always 0`, whatever the inputs. So
   ```
   Q = A'B' + 0 = A'B'
   ```
   - Note that `A'B' = (A + B)'`, which is a NOR gate.

   Step 2 — required value at (A, B, C) = (1, 0, 1)
   ```
   Method 1 (original expression):
      A'B'          = 1' . 0' = 0 . 1 = 0
      B.C.(B+C)'    = 0 . 1 . (0+1)' = 0 . 1 . 0 = 0

      Q = 0 + 0 = 0

   Method 2 (simplified):
      Q = A'B' = 0 . 1 = 0
   ```
   ```
   Q = 0
   ```
   - C has no effect on the output at all, which is the point of the question.

   Truth table
   ```
   A  B  C | Q = A'B'
   --------+---------
   0  0  0 |    1
   0  0  1 |    1
   0  1  0 |    0
   0  1  1 |    0
   1  0  0 |    0
   1  0  1 |    0     <- the asked row
   1  1  0 |    0
   1  1  1 |    0
   ```

   Logic circuit — original form as asked
   ```
      A ---|>o--- A' ---|\
                        | )--- A'B' ---|\
      B ---|>o--- B' ---|/              |
                                        | )--- Q
      B ---+--------------|\            |
           |              | )--- BC ----|/
      C ---+--------|\    |/           (OR)
           |        | )o- (B+C)' -------+
      C ---+--------|/                (this branch is always 0)
   ```

   Simplified circuit
   ```
      A ---|\
           | )o--- Q = (A + B)'          a single NOR gate
      B ---|/
   ```

### 6. Logic Circuit of Boolean algebra: Q = \bar{C} + \bar{A}B + \overline{BC(B + C)}; Where output Q and input Q(A, B, C)=(0,0,1)? *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 315 (ET: N/A)]*

Answer: The expression is
   ```
   Q = C' + A'B + (B.C.(B + C))'
   ```

   Step 1 — simplify the third term
   ```
   B . C . (B + C)
      = (B.C.B) + (B.C.C)          distributive law
      = B.C + B.C                  since B.B = B and C.C = C
      = B.C                        (absorption : B.C is already inside B+C)

   so   (B.C.(B+C))' = (B.C)' = B' + C'
   ```

   Step 2 — simplify the whole expression
   ```
   Q = C' + A'B + B' + C'
     = C' + B' + A'B              since C' + C' = C'
     = C' + B' + A'               since B' + A'B = B' + A'  (absorption)
   Q = A' + B' + C'
     = (A . B . C)'               De Morgan
   ```
   - So Q is simply a `3-input NAND` of A, B and C. It is 0 only when A = B = C = 1.

   Step 3 — the required value at (A, B, C) = (0, 0, 1)
   ```
   Method 1 (original expression):
      C'  = 1'      = 0
      A'B = 1 . 0   = 0
      (B.C.(B+C))' = (0 . 1 . 1)' = 0' = 1

      Q = 0 + 0 + 1 = 1

   Method 2 (simplified form):
      Q = (A.B.C)' = (0 . 0 . 1)' = 0' = 1
   ```
   ```
   Q = 1
   ```

   Full truth table
   ```
   A  B  C | Q = (A.B.C)'
   --------+-------------
   0  0  0 |      1
   0  0  1 |      1     <- the asked row
   0  1  0 |      1
   0  1  1 |      1
   1  0  0 |      1
   1  0  1 |      1
   1  1  0 |      1
   1  1  1 |      0
   ```

   Logic circuit
   ```
      A ---|\
      B ---| )o--- Q            a single 3-input NAND gate
      C ---|/
   ```

### 7. $Y = A \cdot B + \overline{(A \cdot B)}$ *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 CMPCT 563 (ET: BUET)]*

Answer: The expression is
    ```
    Y = A.B + (A.B)'
    ```

    Simplification
    ```
    Let X = A.B

    Y = X + X'
    Y = 1                    complement law :  X + X' = 1  for any X
    ```
    - The output is `always 1`, no matter what A and B are. Such a function is called a `tautology`, and the circuit is a `constant 1` generator.

    Truth table
    ```
    A  B | A.B | (A.B)' | Y = A.B + (A.B)'
    -----+-----+--------+-----------------
    0  0 |  0  |   1    |        1
    0  1 |  0  |   1    |        1
    1  0 |  0  |   1    |        1
    1  1 |  1  |   0    |        1
    ```

    Logic circuit as written
    ```
       A ---+---|\
            |   | )--- A.B -------------|\
       B ---+---|/                      | )--- Y = 1
            |                           |/
            +---|\                     (OR)
            |   | )o--- (A.B)' ---------+
            +---|/
    ```

    Simplified circuit
    ```
       Y = 1        (tie the output line to logic HIGH / Vcc)
    ```

    Points to note
    - The whole circuit can be removed and replaced by a permanent connection to logic 1. This is the practical value of Boolean simplification: two gates and an inverter reduce to a wire.
    - The same law in its dual form gives `X . X' = 0`, a constant 0 circuit.
    - A common exam trap is to read the expression as `A.B + A'.B'`, which is `XNOR`, not a constant. Note carefully whether the bar covers the whole product `(A.B)'` or each variable separately.

### 8. Define basic logical operations with examples. (AND, OR, NOT) *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 667 (ET: N/A)]*

Answer: A `logic gate` is an electronic circuit that takes one or more binary inputs and gives one binary output, following a rule of Boolean algebra. `AND`, `OR` and `NOT` are the three basic operations; every other gate is built from them.

    AND — logical multiplication
    - Output is 1 only when `all` inputs are 1.
    ```
    Y = A . B      (also written AB or A AND B)

       A ---|‾‾\
            |   )--- Y
       B ---|__/
    ```
    ```
    A  B | Y = A.B
    -----+--------
    0  0 |   0
    0  1 |   0
    1  0 |   0
    1  1 |   1
    ```
    - Example: a car buzzer sounds only when the key is in `AND` the door is open. In a circuit, two switches in `series`.

    OR — logical addition
    - Output is 1 when `any` input is 1.
    ```
    Y = A + B      (also written A OR B)

       A ---|\
            | )--- Y
       B ---|/
    ```
    ```
    A  B | Y = A+B
    -----+--------
    0  0 |   0
    0  1 |   1
    1  0 |   1
    1  1 |   1
    ```
    - Example: a room light controlled from two switches — either one turns it on. In a circuit, two switches in `parallel`.

    NOT — logical complement (inverter)
    - Output is the opposite of the input. It has exactly one input.
    ```
    Y = A'        (also written Ā or NOT A)

       A ---|>o--- Y
    ```
    ```
    A | Y = A'
    --+--------
    0 |   1
    1 |   0
    ```
    - Example: an alarm that sounds when a sensor is `not` detecting.

    Laws worth quoting
    ```
    AND : A.0 = 0    A.1 = A    A.A = A    A.A' = 0
    OR  : A+0 = A    A+1 = 1    A+A = A    A+A' = 1
    NOT : (A')' = A
    ```

    - These three are `functionally complete`: any Boolean function can be written with them alone. That is why NAND and NOR are called universal — each can produce all three by itself.

   The gates and what they do
   ![The standard logic gate symbols — AND, OR, NOT, NAND, NOR, XOR and XNOR — each drawn with its Boolean expression and its truth table beside it](images/logic-gates-gfg.webp)

   *Three gates are enough to build anything: **AND** (output 1 only when every input is 1), **OR** (output 1 when any input is 1) and **NOT** (output is the opposite of the input). Everything else is a combination of these. (Diagram: GeeksforGeeks, "Logic Gates".)*

### 9. (i) Logic gate কী? মৌলিক Logic gate কয়টি ও কী কী? সত্যক সারণিসহ আলোচনা করুন। *[BPSC Assistant Network Engineer 2020 CMPCT 958-959 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `logic gate` is an electronic circuit that takes one or more binary inputs (0 or 1) and gives one binary output, following a rule of Boolean algebra. Gates are the basic building blocks of every digital circuit — adders, registers, memories and processors are all made of them.

    - 0 and 1 are represented by two voltage levels, typically 0 V and +5 V (or +3.3 V), so a gate is really a switching circuit built from transistors.

    Basic logic gates — there are `three`
    ```
    AND, OR, NOT
    ```
    - They are called basic because they match the three fundamental operations of Boolean algebra, and every other gate is built from them.

    AND gate
    ```
    Y = A . B          output 1 only when ALL inputs are 1

       A ---|‾‾\
            |   )--- Y            like two switches in SERIES
       B ---|__/
    ```
    ```
    A  B | Y
    -----+---
    0  0 | 0
    0  1 | 0
    1  0 | 0
    1  1 | 1
    ```

    OR gate
    ```
    Y = A + B          output 1 when ANY input is 1

       A ---|\
            | )--- Y              like two switches in PARALLEL
       B ---|/
    ```
    ```
    A  B | Y
    -----+---
    0  0 | 0
    0  1 | 1
    1  0 | 1
    1  1 | 1
    ```

    NOT gate (inverter)
    ```
    Y = A'             output is the opposite of the input; one input only

       A ---|>o--- Y
    ```
    ```
    A | Y
    --+---
    0 | 1
    1 | 0
    ```

    The other gates, built from these
    ```
    NAND : Y = (A.B)'      AND followed by NOT      universal gate
    NOR  : Y = (A+B)'      OR followed by NOT       universal gate
    XOR  : Y = A'B + AB'   output 1 when inputs DIFFER
    XNOR : Y = (A(+)B)'    output 1 when inputs are the SAME
    ```
    ```
    A  B | AND | OR | NAND | NOR | XOR | XNOR
    -----+-----+----+------+-----+-----+-----
    0  0 |  0  | 0  |  1   |  1  |  0  |  1
    0  1 |  0  | 1  |  1   |  0  |  1  |  0
    1  0 |  0  | 1  |  1   |  0  |  1  |  0
    1  1 |  1  | 1  |  0   |  0  |  0  |  1
    ```

    - The three basic gates are `functionally complete`: any Boolean function can be built from them alone. NAND and NOR are called `universal` because each one by itself can produce all three.

   গেইটগুলোর প্রতীক ও সত্যক সারণি
   ![Logic gate symbols for AND, OR, NOT, NAND, NOR, XOR and XNOR together with their Boolean expressions and truth tables](images/logic-gates-gfg.webp)

   *মৌলিক গেইট তিনটি — **AND, OR, NOT**। এদের সমন্বয়েই NAND, NOR, XOR ও XNOR তৈরি হয়, আর ওই দুটি সার্বজনীন গেইট দিয়ে আবার যেকোনো বর্তনী বানানো যায়। (Diagram: GeeksforGeeks, "Logic Gates".)*

### 10. Draw a circuit to relaise the following expression using AND, OR gates and inverter: $F = \bar{A}BC + A\bar{B}C + AB\bar{C}$ *[Sonali & Janata Bank Officer (IT/ICT) 2019 CMPCT 1104 (ET: AUST)]*

Answer: The function is
    ```
    F = A'BC + AB'C + ABC'
    ```
    - Three product terms, each with three variables. The output is 1 when `exactly two` of the three inputs are 1.

    Truth table
    ```
    A  B  C | F
    --------+---
    0  0  0 | 0
    0  0  1 | 0
    0  1  0 | 0
    0  1  1 | 1     <- A'BC
    1  0  0 | 0
    1  0  1 | 1     <- AB'C
    1  1  0 | 1     <- ABC'
    1  1  1 | 0
    ```
    - The K-map has no adjacent 1s that can be grouped, so the expression is `already minimal`. It must be built as it stands.

    Circuit using AND, OR and inverters
    ```
       A ---+--|>o--- A' ---|‾‾\
            |               |   )--- A'BC ---+
       B ---+---------------|   |            |
            |          C ---|__/             |
            |                                |
            |               |‾‾\             |
            +---------------|   |            |---|\
       B ---+--|>o--- B' ---|   )--- AB'C ---+   | )--- F
            |          C ---|__/             |   |/
            |                                |  (3-input OR)
            |               |‾‾\             |
            +---------------|   |            |
       B ---+---------------|   )--- ABC' ---+
                            |__/
       C ------|>o--- C' ---+
    ```

    Gate count
    ```
    3 inverters      : A' , B' , C'
    3 AND gates      : 3-input, one per product term
    1 OR gate        : 3-input, to sum the three terms
    -----------------------------------------------
    7 gates in total
    ```

    Signal path, term by term
    ```
    Term 1 : A' , B , C  ---> AND ---> A'BC
    Term 2 : A , B' , C  ---> AND ---> AB'C
    Term 3 : A , B , C'  ---> AND ---> ABC'
    All three ------------> OR -----> F
    ```

    - Points to note: this is the standard `two-level AND-OR` (SOP) realisation — inverters first, then one AND per product term, then a single OR. Because the expression cannot be simplified, seven gates is the minimum for this form. If NAND-only implementation were asked, the same structure would be used with every AND and the OR replaced by NAND.

### 11. Describe the seven basic logic gates and show their truth table. *[Combined Bank Senior Officer (IT/ICT) 2019 CMPCT 1113 (ET: DU)]*

Answer: A `logic gate` takes one or more binary inputs and gives one binary output following a Boolean rule. There are seven commonly used gates: three basic, two universal and two derived.

    1. AND gate
    ```
    Y = A.B        output 1 only when ALL inputs are 1

       A ---|‾‾\
            |   )--- Y
       B ---|__/
    ```

    2. OR gate
    ```
    Y = A+B        output 1 when ANY input is 1

       A ---|\
            | )--- Y
       B ---|/
    ```

    3. NOT gate (inverter)
    ```
    Y = A'         output is the opposite of the input; single input

       A ---|>o--- Y
    ```
    ```
    A | Y = A'
    --+--------
    0 |   1
    1 |   0
    ```

    4. NAND gate — universal
    ```
    Y = (A.B)'     AND followed by NOT; output 0 only when all inputs are 1

       A ---|‾‾\
            |   )o--- Y
       B ---|__/
    ```

    5. NOR gate — universal
    ```
    Y = (A+B)'     OR followed by NOT; output 1 only when all inputs are 0

       A ---|\
            | )o--- Y
       B ---|/
    ```

    6. XOR gate (Exclusive-OR)
    ```
    Y = A'B + AB'  output 1 when the inputs DIFFER

       A ---|\
            | ))--- Y
       B ---|/
    ```

    7. XNOR gate (Exclusive-NOR)
    ```
    Y = (A(+)B)'   output 1 when the inputs are the SAME

       A ---|\
            | ))o-- Y
       B ---|/
    ```

    Combined truth table
    ```
    A  B | AND | OR | NOT A | NAND | NOR | XOR | XNOR
    -----+-----+----+-------+------+-----+-----+-----
    0  0 |  0  | 0  |   1   |  1   |  1  |  0  |  1
    0  1 |  0  | 1  |   1   |  1   |  0  |  1  |  0
    1  0 |  0  | 1  |   0   |  1   |  0  |  1  |  0
    1  1 |  1  | 1  |   0   |  0   |  0  |  0  |  1
    ```

    Where each is used
    - `AND` — enabling a signal, masking bits. `OR` — combining alarm conditions, setting bits.
    - `NOT` — complementing a signal. `NAND` and `NOR` — universal, so whole circuits are built from one of them.
    - `XOR` — the sum bit of an adder, parity generation, bit comparison. `XNOR` — equality comparison, so it forms a digital comparator.

   All seven gates together
   ![A chart of the seven logic gates with symbol, Boolean expression and truth table for AND, OR, NOT, NAND, NOR, XOR and XNOR](images/logic-gates-gfg.webp)

   *Read the chart in pairs: NAND is AND with a bubble, NOR is OR with a bubble, XNOR is XOR with a bubble — the bubble always means "then invert". (Diagram: GeeksforGeeks, "Logic Gates".)*

### 12. Why binary logic is used for digital system? *[Bangladesh Water Development Board Assistant Programmer 2018 CMPCT 1188 (ET: N/A)]*

Answer: `Binary logic` uses only two values, 0 and 1, represented by two voltage levels (e.g. 0V=LOW, +5V=HIGH). Digital systems use it because:

    1. `Simple hardware` — a transistor has two clean natural states (fully off/on); holding ten distinct levels would need precise analog control and far more power. Switches, relays and magnetic spots are also naturally two-state.
    2. `High noise immunity` — any voltage below/above a threshold reads as 0/1, so a wide forbidden band absorbs noise, temperature drift and voltage sag; a ten-level system would need 0.5V precision and be easily corrupted.
    ```
       +5V --- logic 1     +0.8V-2.0V forbidden band     0V --- logic 0
    ```
    3. `Reliable regeneration` — with only two levels, every gate restores a clean 0/1, so a signal survives thousands of gates without degrading (impossible for analog).
    4. `Boolean algebra applies directly` — circuits can be designed, simplified and proved with truth tables/K-maps before any hardware is built.
    5. `Easy storage/transmission and error correction` — two states are trivial to store (charge, magnetisation, pit/land) and send, and parity/CRC/Hamming codes are simple to compute with XOR gates.
    6. `Universal representation` — numbers, text, images, audio and instructions all reduce to bits, so one circuit style handles every kind of data, and billions of identical two-state transistors can be mass-produced cheaply.

    - Summary: binary gives `maximum reliability for minimum hardware` — the cost (more digits needed, e.g. 255 needs 8 bits vs 3 decimal digits) is trivial next to the gain in accuracy and simplicity.

### 13. (a) What are the merits of digital system compared to Analog system? *[BPSC Assistant Programmer 08-12-2026]*

Answer:

- **Analog system:** works with **continuous signals** that can take any value in a range (e.g. a microphone voltage, an old radio, a dial thermometer).
- **Digital system:** works with **discrete signals**, usually two levels — **0 and 1 (binary)** — (e.g. computers, mobile phones, digital watches).

**Merits of digital systems over analog systems**

| Merit | Explanation |
|---|---|
| **Noise immunity** | A digital circuit only has to tell a 0 from a 1, so small noise or voltage drift does not change the information. In analog systems every bit of noise is added to the signal permanently. |
| **Accuracy and precision** | Accuracy depends on the **number of bits**, not on component tolerances; adding bits gives more precision (e.g. 16-bit or 24-bit audio). |
| **Easy storage** | Digital data can be stored for a long time without loss (RAM, flash, hard disks, CDs), and copied any number of times **without degradation**. |
| **Programmability and flexibility** | The same hardware (microprocessor, FPGA) can do different jobs just by changing software. Analog circuits must be redesigned to change their function. |
| **Easy design** | Design uses Boolean algebra and logic gates; only switching behaviour matters, not exact voltages, currents and transistor parameters. |
| **Integration (IC fabrication)** | Millions or billions of logic gates fit on a single chip (VLSI), making systems small, cheap and low-power. |
| **Error detection and correction** | Techniques such as **parity, checksums, CRC and Hamming codes** can find and fix errors; this is impossible for analog signals. |
| **Reliability and reproducibility** | Two identical digital circuits give **exactly the same output**; analog outputs vary with temperature, ageing and component tolerance. |
| **Signal processing, security and compression** | Data can be easily encrypted, compressed (MP3, JPEG, MP4) and processed by DSP algorithms. |
| **Long-distance transmission** | Regenerative repeaters restore the clean 0/1 signal at each stage, so noise does not accumulate. |

**Limitations of digital systems (for completeness)**
- The real world is analog, so **ADC and DAC** conversions are needed, which add cost and delay.
- **Quantisation error** — some information is lost when a continuous signal is sampled and rounded.
- Digital processing at high speed needs more **bandwidth** and can consume more power for simple tasks.

**One-line summary:** digital systems are **more accurate, noise-resistant, programmable, easy to store and integrate**, which is why almost all modern electronics is digital, while analog circuits remain at the input and output ends.

### 14. (৩)(ক) মৌলিক লজিক গেইট সমূহ চিত্রসহ বর্ণনা করুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

Answer: (Answered in English, as required for IT topics.) A logic gate is an electronic circuit that takes one or more binary inputs (0 or 1) and gives one binary output. There are three basic logic gates: `AND`, `OR` and `NOT`. All other gates can be made from these three.

(a) OR gate
- Work: the output is 1 if any one input is 1. The output is 0 only when all inputs are 0.
- Equation: `Y = A + B` (logical addition).
- Like two switches in parallel: the lamp is on if any one switch is on.
```
        ___                     A  B | Y
 A ----\   \                    -----+---
        \   \                   0  0 | 0
         |   >---- Y = A + B    0  1 | 1
        /   /                   1  0 | 1
 B ----/___/                    1  1 | 1

 Switch circuit:      +---[A]---+
        Battery ------+         +------ Lamp
                      +---[B]---+
```

(b) AND gate
- Work: the output is 1 only when all inputs are 1. If any input is 0, the output is 0.
- Equation: `Y = A . B` (logical multiplication).
- Like two switches in series: the lamp is on only if both switches are on.
```
       +-----.                  A  B | Y
 A ----|      \                 -----+---
       |       )---- Y = A.B    0  0 | 0
 B ----|      /                 0  1 | 0
       +-----'                  1  0 | 0
                                1  1 | 1

 Switch circuit:  Battery ---[A]---[B]--- Lamp
```

(c) NOT gate (inverter)
- Work: the output is the opposite of the input. It has only one input.
- Equation: `Y = A'` (A bar, complement).
```
       |\                       A | Y
 A ----| >o---- Y = A'          --+---
       |/                       0 | 1
                                1 | 0

 The small circle (o) means "inverted".
```

Comparison

| Point | OR | AND | NOT |
|---|---|---|---|
| Number of inputs | 2 or more | 2 or more | Only 1 |
| Equation | `A + B` | `A . B` | `A'` |
| Output is 1 when | At least one input is 1 | All inputs are 1 | The input is 0 |
| Switch circuit | Parallel | Series | Switch across the lamp |
| Common TTL chip | 7432 | 7408 | 7404 |

Example: a bank vault opens only if the manager's key AND the officer's key are both turned (AND gate). A fire alarm rings if the smoke sensor OR the heat sensor is on (OR gate).

Points to note
- `NAND` and `NOR` are called universal gates, not basic gates. `XOR` and `XNOR` are special gates.
- For n inputs the truth table has 2^n rows. A 3-input gate has 8 rows.

# Combinational Circuits (Adders, Encoders, MUX) (34)

## Multiplexers, Decoders & Displays (18)

### 1. What is the difference between a Multiplexer and a Demultiplexer? Explain one practical application of each in digital systems. *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

Answer: A `multiplexer (MUX)` selects one of many inputs and sends it to a single output. A `demultiplexer (DEMUX)` takes one input and sends it to one of many outputs. They are exact opposites, and both are controlled by `select lines`.

   Multiplexer — many to one
   ```
      I0 ---|\
      I1 ---| \
      I2 ---|  |--- Y        Y = one of I0..I3, chosen by S1 S0
      I3 ---| /
            |/
             |  |
            S1  S0

      For n select lines : 2^n data inputs, 1 output
   ```
   ```
   Y = S1'S0'.I0 + S1'S0.I1 + S1S0'.I2 + S1S0.I3
   ```
   ```
   S1  S0 | Y
   -------+----
   0   0  | I0
   0   1  | I1
   1   0  | I2
   1   1  | I3
   ```

   Demultiplexer — one to many
   ```
                 /|--- Y0
                / |--- Y1
      D -------|  |--- Y2      D goes to ONE output, chosen by S1 S0
                \ |--- Y3
                 \|
             |  |
            S1  S0

      For n select lines : 1 input, 2^n outputs
   ```
   ```
   Y0 = S1'S0'.D    Y1 = S1'S0.D    Y2 = S1S0'.D    Y3 = S1S0.D
   ```

   Difference

   | Point | Multiplexer | Demultiplexer |
   |---|---|---|
   | Function | Many inputs to one output | One input to many outputs |
   | Data lines | 2^n inputs, 1 output | 1 input, 2^n outputs |
   | Also called | Data selector | Data distributor |
   | Select lines | Choose which input passes | Choose which output receives |
   | Common types | 2:1, 4:1, 8:1, 16:1 | 1:2, 1:4, 1:8, 1:16 |
   | Converts | Parallel to serial | Serial to parallel |
   | Equivalent to | — | A decoder with an enable line |

   Practical applications
   - `Multiplexer` — in telephone/data communication, many subscriber lines share one trunk line; the MUX picks one channel at a time onto it. Inside a CPU it selects which register feeds the ALU.
   - `Demultiplexer` — at the far end of that trunk line, it sends each channel back to the correct subscriber; in a computer it (as a decoder) takes an address and enables exactly one memory chip.

   ```
   A MULTIPLEXER and a DEMULTIPLEXER are always used as a pair

     D0 --\                                                  /-- Y0
     D1 ---\                                                /--- Y1
     D2 ---/   [ MUX ]  ==== ONE shared line ====  [ DEMUX ] \--- Y2
     D3 --/      4:1                                   1:4    \-- Y3
                   ^                                      ^
                   |                                      |
              select S1 S0                           select S1 S0
                   |                                      |
                   +-------- same select value -----------+

   4 sources   ->   one line   ->   4 destinations
   ```

   - The pair is always used together: the **MUX combines** many channels onto one line, and the **DEMUX separates** them again at the other end. Both must be given the **same select value at the same time**, or the data arrives at the wrong destination.
   - The pair is always used together: the MUX combines many channels onto one line, and the DEMUX separates them again at the other end. Both must be given the same select value at the same time.

   What a multiplexer does
   ![A multiplexer with several data inputs, a set of select lines and one output, the select lines choosing which input is connected through to the output](images/multiplexer-gfg.webp)

   *A **MUX** is many-to-one: 2ⁿ data inputs, n select lines, one output. A **DEMUX** is the mirror image — one input, n select lines, 2ⁿ outputs. MUX gathers, DEMUX distributes. (Diagram: GeeksforGeeks, "Multiplexers in Digital Logic".)*

### 2. Multiplexing: *[Titas Gas Assistant Engineer (CSE) 24.05.2024 CMPCT 418 (ET: BUET)]*
```
          +-----------+
    A ---|>|---| I_3       |
          | I_2  4x1  |--- F(A, B, C)
    1 --------| I_1  MUX  |
    0 --------| I_0       |
          +-----------+
                 |  |
                 B  C
                 |  |
                S_1 S_0
```

   Answer: The circuit is a `4x1 multiplexer` with
   ```
      S1 = B  ,  S0 = C          (the two selection lines)
      I0 = 0
      I1 = 1
      I2 = A'      (A through an inverter)
      I3 = A'
   ```

   The general 4x1 MUX equation
   ```
   F = S1'S0'.I0 + S1'S0.I1 + S1S0'.I2 + S1S0.I3
   ```

   Substituting the given connections
   ```
   F = B'C'.(0) + B'C.(1) + BC'.(A') + BC.(A')

     = 0 + B'C + A'BC' + A'BC

     = B'C + A'B(C' + C)

     = B'C + A'B                    since C' + C = 1
   ```
   ```
   F(A, B, C) = B'C + A'B
   ```

   Truth table
   ```
   A  B  C | selected input | F
   --------+----------------+---
   0  0  0 | I0 = 0         | 0
   0  0  1 | I1 = 1         | 1
   0  1  0 | I2 = A' = 1    | 1
   0  1  1 | I3 = A' = 1    | 1
   1  0  0 | I0 = 0         | 0
   1  0  1 | I1 = 1         | 1
   1  1  0 | I2 = A' = 0    | 0
   1  1  1 | I3 = A' = 0    | 0
   ```
   ```
   F = Sigma m(1, 2, 3, 5)
   ```

   Check against the simplified expression
   ```
   B'C  is 1 at rows 001 and 101  -> m1, m5
   A'B  is 1 at rows 010 and 011  -> m2, m3

   F = m1 + m2 + m3 + m5           matches the table
   ```

   - How to read any MUX-based circuit: the `select lines carry the higher-order variables`, and the data inputs are the residues of the function for each select combination — 0, 1, the remaining variable, or its complement. Writing the four residues down and expanding the standard MUX equation gives the function in one step. <!-- verify -->

### 3. একটি 2:4 ডিকোডার ও একটি OR গেট ব্যবহার করে একটি হাফ এডার ডিজাইন কর। *[BTCL - Junior Assistant Manager ( Technical) 05.04.2024 CMPCT 382 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) A `half adder` adds two bits A and B, producing
   ```
   Sum   = A (+) B = A'B + AB'   = Sigma m(1, 2)
   Carry = A . B                  = Sigma m(3)
   ```

   A `2:4 decoder` takes 2 inputs and activates exactly one of its 4 outputs — each output is one minterm of the two inputs.
   ```
      A  B | D0    D1    D2    D3
      -----+-----------------------
      0  0 |  1     0     0     0        D0 = A'B'
      0  1 |  0     1     0     0        D1 = A'B
      1  0 |  0     0     1     0        D2 = AB'
      1  1 |  0     0     0     1        D3 = AB
   ```

   Design
   - Since the decoder already produces every minterm, the function is built simply by OR-ing the minterms it needs.
   ```
   Sum   = m1 + m2 = D1 + D2        -> one OR gate
   Carry = m3      = D3             -> taken directly, no gate needed
   ```

   Circuit
   ```
                +-----------------+
                |                 |--- D0 = A'B'   (not used)
      A --------|                 |
                |   2:4 Decoder   |--- D1 = A'B  ---+
      B --------|                 |                 |---|\
                |                 |--- D2 = AB'  ---+   | )--- Sum
                |                 |                     |/
                |                 |--- D3 = AB  ------------- Carry
                +-----------------+
   ```

   Verification
   ```
   A  B | D0 D1 D2 D3 | Sum = D1+D2 | Carry = D3
   -----+-------------+-------------+-----------
   0  0 |  1  0  0  0 |      0      |     0
   0  1 |  0  1  0  0 |      1      |     0
   1  0 |  0  0  1  0 |      1      |     0
   1  1 |  0  0  0  1 |      0      |     1
   ```
   - This matches the half adder truth table exactly.

   - Points to note: a decoder is a `minterm generator`, so any combinational function of n variables can be built from an n-to-2^n decoder plus one OR gate per output. Only `one OR gate` was needed here because the Carry is a single minterm.
   - If the decoder has `active-low` outputs, a NAND gate is used in place of the OR gate.

### 4. Design 6 \times 1 MUX by using 2 \times 1 MUX *[BIWTA Assistant Engineer (CSE) 24.02.2023 CMPCT 460 (ET: BUET)]*

Answer: A `6x1 MUX` selects one of six inputs. It needs `3 select lines` (since 2^2 = 4 is too few and 2^3 = 8 covers 6), of which two combinations stay unused.

   Requirement
   ```
      Inputs      : I0 I1 I2 I3 I4 I5
      Select lines: S2 S1 S0
      Output      : Y
   ```

   Design using a tree of 2x1 MUX gates
   ```
   Stage 1 : pair the inputs, both controlled by S0
   Stage 2 : pair those results, controlled by S1
   Stage 3 : pick between the two halves, controlled by S2
   ```
   ```
      I0 ---|\
            | M1 |--- P0 ---|\
      I1 ---|/              | M4 |--- Q0 ---|\
             S0             |/               |
      I2 ---|\              S1               | M6 |--- Y
            | M2 |--- P1 ---|                |/
      I3 ---|/                               |
             S0                              |
                                             |
      I4 ---|\                               |
            | M3 |--- Q1 --------------------+
      I5 ---|/                              S2
             S0
   ```
   - `M1, M2, M3` are stage-1 2x1 MUX gates, all selected by `S0`.
   - `M4` is a 2x1 MUX selected by `S1`, choosing between P0 and P1.
   - `M6` is the final 2x1 MUX selected by `S2`, choosing between Q0 (the first four inputs) and Q1 (the last two).

   Selection table
   ```
   S2 S1 S0 | selected input
   ---------+---------------
    0  0  0 |   I0
    0  0  1 |   I1
    0  1  0 |   I2
    0  1  1 |   I3
    1  x  0 |   I4
    1  x  1 |   I5
   ```
   - When `S2 = 1`, S1 is a don't-care, because only I4 and I5 remain and S0 alone distinguishes them.

   Gate count
   ```
      Stage 1 : 3 MUX  (M1, M2, M3)
      Stage 2 : 1 MUX  (M4)
      Stage 3 : 1 MUX  (M6)
      -----------------------
      Total   : 5 two-to-one multiplexers
   ```

   - General rule: an `N x 1` MUX built from 2x1 MUX gates needs `N - 1` of them, so 6 - 1 = 5, which matches.
   - The same tree, extended by one more 2x1 MUX in stage 2, gives a full 8x1 MUX using 7 two-to-one multiplexers.

### 5. একটি 4:1 Multiplexer এর Logic Diagram অঙ্কন করে দেখান? *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 CMPCT 697 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) A `4:1 multiplexer` has four data inputs `I0-I3`, two selection lines `S1 S0`, and one output `Y`. The select value decides which input reaches the output.

    Boolean expression
    ```
    Y = S1'S0'.I0 + S1'S0.I1 + S1S0'.I2 + S1S0.I3
    ```

    Function table
    ```
    S1  S0 |  Y
    -------+-----
     0   0 |  I0
     0   1 |  I1
     1   0 |  I2
     1   1 |  I3
    ```

    Logic diagram
    ```
       I0 -------------------|‾‾\
       S1' ------------------|    )----- S1'S0'I0 ---+
       S0' ------------------|___/                   |
                                                     |
       I1 -------------------|‾‾\                    |
       S1' ------------------|    )----- S1'S0 I1 ---+
       S0  ------------------|___/                   |
                                                     |---|\
       I2 -------------------|‾‾\                    |   | )--- Y
       S1  ------------------|    )----- S1 S0'I2 ---+---|/
       S0' ------------------|___/                   |  (4-input OR)
                                                     |
       I3 -------------------|‾‾\                    |
       S1  ------------------|    )----- S1 S0 I3 ---+
       S0  ------------------|___/

       S1 ---|>o--- S1'          S0 ---|>o--- S0'
    ```

    Symbol
    ```
       I0 ---|\
       I1 ---| \
       I2 ---|  |--- Y
       I3 ---| /
             |/
              |  |
             S1  S0
    ```

    Components
    ```
       2 inverters        : produce S1' and S0'
       4 three-input AND  : one per data input, enabled by its select combination
       1 four-input OR    : combines them, since only one AND can be 1 at a time
    ```

    How it works
    - The two inverters give both true and complemented select signals.
    - Each AND gate is enabled by exactly one combination of `S1 S0`. For `S1S0 = 10`, only the third AND gate has both select conditions satisfied, so it passes I2 while the other three AND gates output 0.
    - The OR gate therefore carries whichever single input was selected.

    - Uses: data selection in a CPU, sharing one transmission line among several sources, parallel-to-serial conversion, and implementing any Boolean function of 3 variables directly from its truth table.

   4:1 মাল্টিপ্লেক্সার
   ![A multiplexer with four data inputs, two select lines and a single output, the select combination deciding which input reaches the output](images/multiplexer-gfg.webp)

   *দুটি সিলেকশন লাইনের চারটি সমন্বয় (00, 01, 10, 11) চারটি ইনপুটের ঠিক একটিকে আউটপুটে পাঠায়। সূত্র: Y = S̄₁S̄₀I₀ + S̄₁S₀I₁ + S₁S̄₀I₂ + S₁S₀I₃। (Diagram: GeeksforGeeks, "Multiplexers in Digital Logic".)*

### 6. Design a 8\times 1 MUX and explain working procedure. *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 CMPCT 720 (ET: N/A)]*

Answer: An `8x1 multiplexer` selects one of eight data inputs `I0-I7` and passes it to a single output `Y`. It needs `3 selection lines` `S2 S1 S0`, since 2^3 = 8.

    Boolean expression
    ```
    Y = S2'S1'S0'.I0 + S2'S1'S0.I1 + S2'S1S0'.I2 + S2'S1S0.I3
      + S2S1'S0'.I4  + S2S1'S0.I5  + S2S1S0'.I6  + S2S1S0.I7
    ```

    Function table
    ```
    S2 S1 S0 | Y
    ---------+----
     0  0  0 | I0
     0  0  1 | I1
     0  1  0 | I2
     0  1  1 | I3
     1  0  0 | I4
     1  0  1 | I5
     1  1  0 | I6
     1  1  1 | I7
    ```

    Logic diagram
    ```
       I0 ---|‾‾\
       S2'---|    )--- T0 ---+
       S1'---|    |          |
       S0'---|___/           |
                             |
       I1 ---|‾‾\            |
       S2'---|    )--- T1 ---+
       S1'---|    |          |
       S0 ---|___/           |
                             |
            ( ... six more    |---|\
              4-input AND     |   | )--- Y
              gates, one per  +---|/
              select value )  |   (8-input OR)
                             |
       I7 ---|‾‾\            |
       S2 ---|    )--- T7 ---+
       S1 ---|    |
       S0 ---|___/

       S2 ---|>o--- S2'      S1 ---|>o--- S1'      S0 ---|>o--- S0'
    ```

    Symbol
    ```
       I0 ---|\
       I1 ---| \
       I2 ---|  \
       I3 ---|   |
       I4 ---|   |--- Y
       I5 ---|  /
       I6 ---| /
       I7 ---|/
              |  |  |
             S2 S1 S0
    ```

    Working procedure
    - The three inverters give both true and complemented forms of each select line. Each of the eight AND gates is wired to one unique combination of these signals — e.g. for `S2S1S0=101` only the gate wired to `S2,S1',S0` is satisfied, passing I5 while the rest output 0. The OR gate therefore carries exactly the selected input, with no conflict possible.
    - With an `enable` input the MUX can be switched off, and two 8x1 chips plus one extra select line cascade into a 16x1 MUX.

    Components
    ```
       3 inverters
       8 four-input AND gates
       1 eight-input OR gate
    ```

    - Uses: selecting one of eight registers in a CPU, sharing one line among eight sources in communication, parallel-to-serial conversion, and implementing any Boolean function of 4 variables (three on the select lines, the fourth fed to the data inputs).

   The 8:1 multiplexer
   ![A multiplexer routing one of several inputs to its single output under the control of its select lines](images/multiplexer-gfg.webp)

   *An 8×1 MUX needs **three** select lines, because 2³ = 8. In general n select lines handle 2ⁿ inputs. (Diagram: GeeksforGeeks, "Multiplexers in Digital Logic".)*

### 7. Circuit of the following figure uses 4:1 Multiplexer, what is output of the function f? *[RAKUB Maintenance Engineer (PO) 05.10.2021 CMPCT 857 (ET: N/A)]*

Answer: The question is `incomplete` — the figure showing which signals are wired to the MUX inputs and select lines is not present. The method for reading any such circuit is set out below with a worked example.

    The 4:1 MUX equation
    ```
       f = S1'S0'.I0 + S1'S0.I1 + S1S0'.I2 + S1S0.I3

       S1 S0 | output
       ------+--------
        0  0 |  I0
        0  1 |  I1
        1  0 |  I2
        1  1 |  I3
    ```

    How to read a MUX-based circuit
    ```
       1. Note which variables are wired to the SELECT lines. They are
          normally the HIGHER-ORDER variables of the function.

       2. Note what is wired to each DATA input. Each will be one of only
          four things :  0 , 1 , the remaining variable , or its complement.

       3. Substitute into the standard equation above.

       4. Simplify, and build the truth table to check.
    ```

    Worked example
    ```
       Given :  S1 = B , S0 = C
                I0 = 0 , I1 = 1 , I2 = A' , I3 = A'

       f = B'C'.(0) + B'C.(1) + BC'.(A') + BC.(A')

         = 0 + B'C + A'BC' + A'BC

         = B'C + A'B(C' + C)

         = B'C + A'B                    since C' + C = 1
    ```
    Truth table check
    ```
       A B C | selected input | f
       0 0 0 | I0 = 0         | 0
       0 0 1 | I1 = 1         | 1
       0 1 0 | I2 = A' = 1    | 1
       0 1 1 | I3 = A' = 1    | 1
       1 0 0 | I0 = 0         | 0
       1 0 1 | I1 = 1         | 1
       1 1 0 | I2 = A' = 0    | 0
       1 1 1 | I3 = A' = 0    | 0

       f = Sigma m(1, 2, 3, 5)
    ```
    ```
       B'C is 1 at rows 001 and 101  -> m1 , m5
       A'B is 1 at rows 010 and 011  -> m2 , m3       - the table agrees
    ```

    - A `2^n:1` MUX can realise any function of `n+1` variables directly from its truth table (n select lines + 1 remaining variable fed to data inputs), with no gates beyond inverters — which is why a MUX is called a `universal combinational circuit`.

### 8. For 7 segments display the input is abcdefg. When a decimal digit or value is display then its equivalent segment is high. (i) Draw logic circuit for 2-to-4 Line Decoder/De-Multiplexer *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 927-928 (ET: CTI)]*

Answer: A `2-to-4 line decoder` takes 2 input lines and activates exactly one of its 4 output lines. Each output corresponds to one `minterm` of the inputs. The same circuit with an added data line works as a `1-to-4 demultiplexer`.

    Truth table (with enable E)
    ```
    E  A  B | D0  D1  D2  D3
    --------+----------------
    0  x  x |  0   0   0   0        disabled, all outputs low
    1  0  0 |  1   0   0   0        D0 = E.A'B'
    1  0  1 |  0   1   0   0        D1 = E.A'B
    1  1  0 |  0   0   1   0        D2 = E.AB'
    1  1  1 |  0   0   0   1        D3 = E.AB
    ```

    Logic circuit
    ```
       A ---+---|>o--- A' ---+
            |                |
       B ---+---|>o--- B' ---+
            |                |
            |    A'  B'  E   |
            |     |   |   |
            |    |‾‾‾‾‾‾‾\
            +----|        )------- D0 = E A'B'
                 |_______/

                 A'  B   E
                 |   |   |
                |‾‾‾‾‾‾‾\
                |        )-------- D1 = E A'B
                |_______/

                 A   B'  E
                 |   |   |
                |‾‾‾‾‾‾‾\
                |        )-------- D2 = E AB'
                |_______/

                 A   B   E
                 |   |   |
                |‾‾‾‾‾‾‾\
                |        )-------- D3 = E AB
                |_______/
    ```

    Components
    ```
       2 inverters            : produce A' and B'
       4 three-input AND gates: one per output line
    ```

    Used as a 1-to-4 demultiplexer
    - Replace the enable line `E` with the `data` line `D`. The select lines A and B then decide which output the data reaches.
    ```
       D0 = D.A'B'    D1 = D.A'B    D2 = D.AB'    D3 = D.AB
    ```
    - A decoder and a demultiplexer are therefore the `same circuit`; only the role of the extra input differs. That is why chips are sold as "decoder/demultiplexer".

    Symbol
    ```
            +-----------------+
       A ---|                 |--- D0
            |   2-to-4        |--- D1
       B ---|   Decoder       |--- D2
            |                 |--- D3
       E ---|                 |
            +-----------------+
    ```

    Uses
    - `Address decoding` — selecting one memory chip or one I/O device from an address.
    - `Minterm generation` — any Boolean function can be built from a decoder plus one OR gate per output, since every minterm is already available.
    - `Seven-segment display driving` — a 4-to-16 (or BCD-to-7-segment) decoder turns a binary digit into the segment pattern.
    - Many real decoders have `active-low` outputs; then a NAND gate replaces each AND gate and the selected line goes to 0 while the rest stay at 1.

### 9. 4:1 MUX এর লজিক ডায়াগ্রাম ডিজাইন করুন এবং Selection Line দুটির কাজ লিখুন। *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1041 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) A `4:1 multiplexer` has four data inputs `I0-I3`, two selection lines `S1 S0`, and one output `Y`.

    Boolean expression
    ```
    Y = S1'S0'.I0 + S1'S0.I1 + S1S0'.I2 + S1S0.I3
    ```

    Logic diagram
    ```
       I0 -------------------|‾‾\
       S1' ------------------|    )----- S1'S0'I0 ---+
       S0' ------------------|___/                   |
                                                     |
       I1 -------------------|‾‾\                    |
       S1' ------------------|    )----- S1'S0 I1 ---+
       S0  ------------------|___/                   |
                                                     |---|\
       I2 -------------------|‾‾\                    |   | )--- Y
       S1  ------------------|    )----- S1 S0'I2 ---+---|/
       S0' ------------------|___/                   |  (4-input OR)
                                                     |
       I3 -------------------|‾‾\                    |
       S1  ------------------|    )----- S1 S0 I3 ---+
       S0  ------------------|___/

       S1 ---|>o--- S1'          S0 ---|>o--- S0'
    ```

    Components
    ```
       2 inverters         : produce S1' and S0'
       4 three-input AND   : one per data input
       1 four-input OR     : combines them
    ```

    Work of the two selection lines
    - The selection lines form a `2-bit address` that names which data input is to be connected to the output. With 2 lines there are 2^2 = 4 addresses, which is exactly the number of data inputs.
    ```
    S1  S0 | address | selected input
    -------+---------+---------------
     0   0 |    0    |  I0
     0   1 |    1    |  I1
     1   0 |    2    |  I2
     1   1 |    3    |  I3
    ```
    - `S1` is the more significant bit: it chooses between the lower pair (I0, I1) and the upper pair (I2, I3).
    - `S0` is the less significant bit: within the chosen pair, it picks the first or the second.
    - Each AND gate receives one unique combination of the true and complemented select signals, so exactly `one` AND gate is enabled at a time and the other three output 0. The OR gate therefore carries only the selected value, and no conflict can occur.
    - The general rule: `n selection lines control 2^n data inputs`, so 3 lines give an 8:1 MUX and 4 lines a 16:1 MUX.

    - Uses: choosing one register in a CPU, sharing one transmission line among several sources, parallel-to-serial conversion, and building any Boolean function of three variables straight from its truth table.

   সিলেকশন লাইনের কাজ
   ![A four-input multiplexer with two select lines determining which of the four inputs is passed to the output](images/multiplexer-gfg.webp)

   *সিলেকশন লাইনগুলোই ঠিক করে কোন ইনপুটটি আউটপুটে যাবে — এরা ঠিকানা (address) হিসেবে কাজ করে। (Diagram: GeeksforGeeks, "Multiplexers in Digital Logic".)*

### 10. (খ) Multiplexer কি? চিত্রসহ একটি Multiplexer এর গঠন ও কাজ বর্ণনা করুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1098 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `multiplexer (MUX)` is a combinational circuit that has `many data inputs and one output`. Selection lines decide which input is connected to the output at that moment. It is also called a `data selector`.

    - With `n` selection lines it can handle `2^n` data inputs, so 2 lines give a 4:1 MUX and 3 lines an 8:1 MUX.

    Structure of a 4:1 MUX
    ```
       I0 -------------------|‾‾\
       S1' ------------------|    )----- S1'S0'I0 ---+
       S0' ------------------|___/                   |
                                                     |
       I1 -------------------|‾‾\                    |
       S1' ------------------|    )----- S1'S0 I1 ---+
       S0  ------------------|___/                   |
                                                     |---|\
       I2 -------------------|‾‾\                    |   | )--- Y
       S1  ------------------|    )----- S1 S0'I2 ---+---|/
       S0' ------------------|___/                   |  (4-input OR)
                                                     |
       I3 -------------------|‾‾\                    |
       S1  ------------------|    )----- S1 S0 I3 ---+
       S0  ------------------|___/

       S1 ---|>o--- S1'          S0 ---|>o--- S0'
    ```
    ```
    Y = S1'S0'.I0 + S1'S0.I1 + S1S0'.I2 + S1S0.I3
    ```

    Components
    ```
       2 inverters         : produce the complemented select signals
       4 three-input AND   : one per data input
       1 four-input OR     : combines them
    ```

    Working
    ```
    S1  S0 |  Y
    -------+-----
     0   0 |  I0
     0   1 |  I1
     1   0 |  I2
     1   1 |  I3
    ```
    - Each AND gate is wired to one unique combination of select signals, so exactly one is enabled at a time (e.g. S1S0=10 enables only the gate passing I2); the OR gate then carries only that value with no conflict.
    - Many MUX chips also have an `enable` line that forces the output low, allowing several chips to be cascaded into a larger MUX.

    Symbol
    ```
       I0 ---|\
       I1 ---| \
       I2 ---|  |--- Y
       I3 ---| /
             |/
              |  |
             S1  S0
    ```

    Applications: selecting one of several registers to feed the ALU, sharing one transmission line among many sources, `parallel-to-serial` conversion, and implementing any Boolean function directly from its truth table (a MUX is a universal combinational circuit). Its reverse, the `demultiplexer`, takes one input to many outputs.

   মাল্টিপ্লেক্সারের গঠন
   ![A multiplexer block with multiple data inputs, select lines and one output](images/multiplexer-gfg.webp)

   *মাল্টিপ্লেক্সারকে বলা হয় **ডেটা সিলেক্টর** — অনেকগুলো লাইনের মধ্য থেকে একটিকে বেছে নিয়ে একটিমাত্র লাইনে পাঠায়, ফলে দামি ট্রান্সমিশন লাইনের সংখ্যা কমে। (Diagram: GeeksforGeeks, "Multiplexers in Digital Logic".)*

### 11. চিত্রে প্রদর্শিত 7 segment display দেওয়া আছে এখন 7 ও 2 display এর জন্য কোন LED High হবে? *[NPCBL Junior Technical Engineer 2019 CMPCT 1149 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) A `seven segment display` has seven LEDs named `a` to `g`. In a common-cathode display, a segment lights when its input is `HIGH (1)`.

    Segment layout
    ```
             a
          -------
         |       |
       f |       | b
         |   g   |
          -------
         |       |
       e |       | c
         |       |
          -------
             d
    ```

    For the digit 7
    ```
             a
          -------
                 |
                 | b
                 |
          (blank)
                 |
                 | c
                 |
          (blank)
    ```
    ```
       HIGH (1) : a , b , c
       LOW  (0) : d , e , f , g
    ```
    ```
       a b c d e f g
       1 1 1 0 0 0 0
    ```

    For the digit 2
    ```
             a
          -------
                 |
                 | b
             g   |
          -------
         |
       e |
         |
          -------
             d
    ```
    ```
       HIGH (1) : a , b , d , e , g
       LOW  (0) : c , f
    ```
    ```
       a b c d e f g
       1 1 0 1 1 0 1
    ```

    Full reference table (common cathode, active high)
    ```
    Digit | a  b  c  d  e  f  g
    ------+---------------------
      0   | 1  1  1  1  1  1  0
      1   | 0  1  1  0  0  0  0
      2   | 1  1  0  1  1  0  1
      3   | 1  1  1  1  0  0  1
      4   | 0  1  1  0  0  1  1
      5   | 1  0  1  1  0  1  1
      6   | 1  0  1  1  1  1  1
      7   | 1  1  1  0  0  0  0
      8   | 1  1  1  1  1  1  1
      9   | 1  1  1  1  0  1  1
    ```

    - Note: the two digits share segments `a` and `b`; digit 7 needs only 3 segments. In a `common anode` display the logic is reversed (LOW lights a segment). A `BCD-to-seven-segment decoder` (7447/7448) generates these signals automatically.

### 12. Design $4\times1$ MUX with two selection line & 4 input (A,B,C,D) of the following sum of product (0,3,4,5,6,7) and CD as a selection line. *[BTCL Assistant Manager (Technical) 2017 CMPCT 1253-1254 (ET: N/A)], [BTCL Assistant Engineer (CSE) 10.01.2017]*

Answer: The function is
    ```
    F(A, B, C, D) = Sigma m(0, 3, 4, 5, 6, 7)
    ```
    - The selection lines are `C` and `D` (S1 = C, S0 = D), so the data inputs of the 4x1 MUX must be functions of the remaining variables A and B.

    Step 1 — truth table
    ```
    m   A B C D | F        m    A B C D | F
    ------------+---       -------------+---
     0  0 0 0 0 | 1         8   1 0 0 0 | 0
     1  0 0 0 1 | 0         9   1 0 0 1 | 0
     2  0 0 1 0 | 0        10   1 0 1 0 | 0
     3  0 0 1 1 | 1        11   1 0 1 1 | 0
     4  0 1 0 0 | 1        12   1 1 0 0 | 0
     5  0 1 0 1 | 1        13   1 1 0 1 | 0
     6  0 1 1 0 | 1        14   1 1 1 0 | 0
     7  0 1 1 1 | 1        15   1 1 1 1 | 0
    ```
    - Every listed minterm has `A = 0`, so F is 0 whenever A = 1.

    Step 2 — implementation table, grouped by the select value CD
    ```
       CD = 00 :  rows m0(A=0,B=0)=1 , m4(A=0,B=1)=1 , m8(A=1,B=0)=0 , m12(A=1,B=1)=0
                  F = 1 exactly when A = 0            ->  I0 = A'

       CD = 01 :  m1=0 , m5=1 , m9=0 , m13=0
                  F = 1 only when A=0 and B=1          ->  I1 = A'B

       CD = 10 :  m2=0 , m6=1 , m10=0 , m14=0
                  F = 1 only when A=0 and B=1          ->  I2 = A'B

       CD = 11 :  m3=1 , m7=1 , m11=0 , m15=0
                  F = 1 exactly when A = 0            ->  I3 = A'
    ```

    Step 3 — the MUX connections
    ```
       I0 = A'       I1 = A'B       I2 = A'B       I3 = A'
       S1 = C        S0 = D
    ```

    Circuit
    ```
       A ---|>o--- A' ---+-----------------|\
                         |                 | I0
                         |                 |
       A' --|‾‾\         |                 |
            |    )--- A'B ----------------| I1   4x1
       B ---|__/         |                 |     MUX  |--- F
                         |                 |
            A'B ---------------------------| I2
                         |                 |
                         +-----------------| I3
                                           |/
                                            |  |
                                            C  D
                                           S1  S0
    ```

    Verification of the MUX equation
    ```
    F = C'D'.I0 + C'D.I1 + CD'.I2 + CD.I3 = A'(C'D'+CD) + A'B(C'D+CD')
    Check m5 (A=0,B=1,C=0,D=1): A'B=1, CD'-term -> F=1  correct
    Check m9 (A=1,...)       : A'=0 everywhere  -> F=0  correct
    ```
    - Method: put the higher-order variables on the select lines, split the truth table into one block per select value, and read off the remaining-variable pattern (`0`, `1`, a variable, or its complement) as each MUX input.

### 13. For 7 segments display the input is abcdefg. When a decimal digit or value is display then its equivalent segment is high. *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*
(i) Find out the logical expression in Sum of product for 2bit binary input.

Answer: With a 2-bit binary input AB we can show the digits 0, 1, 2 and 3. Writing a segment as 1 (high) when it is ON, the Sum of Products expressions are:
```
   a = A + B'        b = 1           c = A' + B
   d = A + B'        e = B'          f = A'B'
   g = A
```

How a 7-segment display shows a digit
```
        a
      -----
   f |     | b
     |  g  |
      -----
   e |     | c
     |     |
      -----
        d
```
- It has seven LED segments named a to g.
- The question says a segment is high (1) when it must glow, so this is a common-cathode style display.

Step 1: Truth table for a 2-bit input (A is the MSB)

| A | B | Digit | a | b | c | d | e | f | g |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 2 | 1 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 3 | 1 | 1 | 1 | 1 | 0 | 0 | 1 |

Step 2: Sum of Products (take the rows where the segment is 1, then simplify)
```
   a = A'B' + AB' + AB      = B'(A' + A) + AB   = B' + AB  = A + B'
   b = A'B' + A'B + AB' + AB                                = 1
   c = A'B' + A'B + AB      = A'(B' + B) + AB   = A' + AB  = A' + B
   d = A'B' + AB' + AB      (same rows as a)                = A + B'
   e = A'B' + AB'           = B'(A' + A)                    = B'
   f = A'B'                                                 = A'B'
   g = AB' + AB             = A(B' + B)                     = A
```

Check one digit: for digit 2 (A=1, B=0): a = 1, b = 1, c = 0 + 0 = 0, d = 1, e = 1, f = 0, g = 1. Segments a, b, d, e, g glow, which is the shape of "2".

Points to note
- Segment b is ON for all four digits, so it is simply tied to logic 1 (Vcc).
- The rule `X + X'Y = X + Y` is used to shorten a, c and d.
- For a common-anode display the segments are active low, so every expression would be complemented.

### 14. 5 (a) Design a 4×16 Decoder using 3×8 decoders and basic gates. 5 marks *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

Answer: Use two 3×8 decoders and one NOT gate. The three lower bits go to both decoders. The highest bit `A3` works as the enable signal: when `A3 = 0` the first decoder is ON, and when `A3 = 1` the second decoder is ON.

How many decoders are needed
```
Outputs needed           = 16
Outputs of one 3x8       = 8
Decoders needed          = 16 / 8 = 2
Extra gate               = 1 NOT gate (to make A3')
```

How it works
- A 4×16 decoder has 4 inputs (`A3 A2 A1 A0`) and 16 outputs (`D0` to `D15`). Only one output is 1 at a time.
- `A2`, `A1`, `A0` are connected to the inputs of both 3×8 decoders.
- `A3` passes through the NOT gate and goes to the enable pin `E` of decoder 1. This decoder gives `D0` to `D7`.
- `A3` goes directly to the enable pin `E` of decoder 2. This decoder gives `D8` to `D15`.
- A decoder that is not enabled keeps all of its outputs at 0. So the two decoders never disturb each other.

Circuit (enable is active HIGH)
```
                         +---------------+
 A0 ----+--------------->| I0            |
 A1 ----|-+------------->| I1    3x8     |---> D0
 A2 ----|-|-+----------->| I2  Decoder 1 |---> D1
        | | |            |               |      :
 A3 -+--|-|-|--[NOT]---->| E             |---> D7
     |  | | |            +---------------+
     |  | | |
     |  | | |            +---------------+
     |  +-|-|----------->| I0            |
     |    +-|----------->| I1    3x8     |---> D8
     |      +----------->| I2  Decoder 2 |---> D9
     |                   |               |      :
     +------------------>| E             |---> D15
                         +---------------+
```

Truth table (short form)

| A3 | A2 A1 A0 | Decoder 1 | Decoder 2 | Output that is 1 |
|---|---|---|---|---|
| 0 | 000 to 111 | ON | OFF | `D0` to `D7` |
| 1 | 000 to 111 | OFF | ON | `D8` to `D15` |

Example
- Input `A3 A2 A1 A0 = 1011` (decimal 11). `A3 = 1`, so decoder 2 is ON. Its input is `011` = 3, so its output number 3 is 1. That output is `D(8+3) = D11`.
- Input `0101` (decimal 5). `A3 = 0`, so decoder 1 is ON and `D5` is 1.

Points to note
- Each output is one minterm. For example `D11 = A3 A2' A1 A0`.
- If the decoder has an active LOW enable, swap the two connections: `A3` goes directly to decoder 1 and `A3'` goes to decoder 2.
- Common mistake: connecting `A3` to both enable pins without the NOT gate. Then two outputs become 1 together.

### 15. (a) What is the purpose of priority encoder in digital systems? State the operation of Decimal to BCD encoder. (2+4 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

Answer: A priority encoder gives the binary code of the highest-priority active input, even when two or more inputs are active at the same time. A decimal to BCD encoder takes one of ten decimal inputs (0 to 9) and gives its 4-bit BCD code.

Purpose of a priority encoder

A normal encoder works correctly only when exactly one input is 1. If two inputs are 1 together, it gives a wrong code. For example, if `D3` and `D5` are both 1, the outputs mix as `011 OR 101 = 111`, which means 7. A priority encoder solves this problem.

- It gives each input a priority. Usually the highest-numbered input wins.
- It ignores all the lower inputs, so the output is always the code of one real input.
- It has a valid bit `V`. `V = 0` means no input is active, so "no input" is not confused with "input 0".
- Uses: interrupt handling in a CPU (which device is served first), keyboards when two keys are pressed, and flash ADCs.

Truth table of a 4-to-2 priority encoder (`D3` has the highest priority, X = don't care)

| D3 | D2 | D1 | D0 | Y1 | Y0 | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X | X | 0 |
| 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | X | 0 | 1 | 1 |
| 0 | 1 | X | X | 1 | 0 | 1 |
| 1 | X | X | X | 1 | 1 | 1 |

```
Y1 = D3 + D2        Y0 = D3 + D2'D1        V = D3 + D2 + D1 + D0
```

Operation of the decimal to BCD encoder

It is also called a 10-line to 4-line encoder. It has 10 inputs (`D0` to `D9`) and 4 outputs (`A3 A2 A1 A0`, where `A3` is the highest bit).

| Active input | A3 | A2 | A1 | A0 |
|---|---|---|---|---|
| D0 | 0 | 0 | 0 | 0 |
| D1 | 0 | 0 | 0 | 1 |
| D2 | 0 | 0 | 1 | 0 |
| D3 | 0 | 0 | 1 | 1 |
| D4 | 0 | 1 | 0 | 0 |
| D5 | 0 | 1 | 0 | 1 |
| D6 | 0 | 1 | 1 | 0 |
| D7 | 0 | 1 | 1 | 1 |
| D8 | 1 | 0 | 0 | 0 |
| D9 | 1 | 0 | 0 | 1 |

An output is 1 when any input that has a 1 in that column is active. So each output is one OR gate.
```
 D8, D9 ------------------>[OR]---> A3 = D8 + D9
 D4, D5, D6, D7 ---------->[OR]---> A2 = D4 + D5 + D6 + D7
 D2, D3, D6, D7 ---------->[OR]---> A1 = D2 + D3 + D6 + D7
 D1, D3, D5, D7, D9 ------>[OR]---> A0 = D1 + D3 + D5 + D7 + D9
```

Example: key 6 is pressed on a keypad. `D6 = 1` and all the others are 0. `D6` is in the OR gates of `A2` and `A1` only, so the output is `0110`, which is the BCD code of 6.

Points to note
- `D0` is not connected to any OR gate, because its code is `0000`.
- The IC 74147 is a decimal to BCD priority encoder. Its inputs and outputs are active LOW.

### 16. 7. (a) Construct a 16-input MUX, using two 8-input MUX, one Inverter and one OR gate with diagram. (6 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

Answer: Give the three lower select lines `S2 S1 S0` to both 8-input MUXes. Use the highest select line `S3` to enable only one of them: through the inverter for the first MUX and directly for the second. Then join the two outputs with the OR gate.

What a 16-input MUX needs
```
Data inputs  : I0 to I15         (16)
Select lines : S3 S2 S1 S0       (2^4 = 16)
Output       : Y
```

Connections
- `I0` to `I7` go to MUX 1, and `I8` to `I15` go to MUX 2.
- `S2`, `S1`, `S0` go to the select pins of both MUXes.
- The enable pin `E` of each MUX is active HIGH here. A MUX works when `E = 1` and gives 0 when `E = 0`.
- `S3` goes through the inverter to MUX 1, so MUX 1 works when `S3 = 0`.
- `S3` goes directly to MUX 2, so MUX 2 works when `S3 = 1`.
- The outputs `Y1` and `Y2` go to the OR gate: `Y = Y1 + Y2`.

Diagram
```
                            +-----------+
  I0 to I7 ================>| data      |
  S2 S1 S0 =======+========>| select    |--- Y1 ---+
                  |         |   MUX 1   |          |
  S3 ---+--[NOT]--|-------->| E   (8:1) |          |    +------+
        |         |         +-----------+          +--->|      |
        |         |                                     |  OR  |---> Y
        |         |         +-----------+          +--->|      |
  I8 to I15 ===== | =======>| data      |          |    +------+
        |         +========>| select    |--- Y2 ---+
        |                   |   MUX 2   |
        +------------------>| E   (8:1) |
                            +-----------+
```

Function table

| S3 | S2 S1 S0 | MUX 1 | MUX 2 | Output Y |
|---|---|---|---|---|
| 0 | 000 | ON | OFF (`Y2 = 0`) | `I0` |
| 0 | 001 | ON | OFF | `I1` |
| 0 | ... | ON | OFF | ... |
| 0 | 111 | ON | OFF | `I7` |
| 1 | 000 | OFF (`Y1 = 0`) | ON | `I8` |
| 1 | 001 | OFF | ON | `I9` |
| 1 | ... | OFF | ON | ... |
| 1 | 111 | OFF | ON | `I15` |

Why the OR gate works: the MUX that is OFF gives 0, and `0 + X = X`. So the OR gate simply passes the output of the MUX that is ON.
```
Y = S3' . (data chosen by MUX 1) + S3 . (data chosen by MUX 2)
```

Example: `S3 S2 S1 S0 = 1101` (decimal 13). `S3 = 1`, so MUX 2 is ON. Its select value is `101` = 5, so it passes its input number 5, which is `I(8+5) = I13`. So `Y = I13`.

Points to note
- Many real ICs have an active LOW enable (strobe). Then swap the two connections: `S3` goes directly to MUX 1 and `S3'` goes to MUX 2.
- Do not join the two outputs directly by a wire. Two outputs must not drive one line, so the OR gate is needed.

### 17. Design a three-input XOR gate with the output function X=A⊕B⊕C using 2-input multiplexers. *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 (ET: BUET)]*

Answer: Use the fact that `A ⊕ B ⊕ C = (A ⊕ B) ⊕ C`. One 2:1 MUX makes one 2-input XOR, so two 2:1 MUXes in a chain make the three-input XOR. Two more 2:1 MUXes work as inverters to give `B'` and `C'`, so the full circuit uses only multiplexers.

Step 1 - A 2:1 MUX as an XOR gate

The output of a 2:1 MUX with select `S` and data inputs `I0`, `I1` is
```
Y = S'.I0 + S.I1
```
Put `S = A`, `I0 = B`, `I1 = B'`:
```
Y = A'.B + A.B' = A ⊕ B
```
- When `A = 0`, the MUX passes `B`.
- When `A = 1`, the MUX passes `B'`.

Step 2 - A 2:1 MUX as a NOT gate

Put `S = B`, `I0 = 1`, `I1 = 0`:
```
Y = B'.1 + B.0 = B'
```

Step 3 - Connect the stages

| MUX | Select S | I0 | I1 | Output |
|---|---|---|---|---|
| M1 (inverter) | B | 1 | 0 | `B'` |
| M2 (first XOR) | A | B | B' | `P = A ⊕ B` |
| M3 (inverter) | C | 1 | 0 | `C'` |
| M4 (second XOR) | P | C | C' | `X = P ⊕ C` |

Circuit
```
             +-------+                      +-------+
   B ------->| I0    |            C ------->| I0    |
             |  M2   |                      |  M4   |
   B' ------>| I1    |---- P      C' ------>| I1    |-----> X = A ⊕ B ⊕ C
             +---S---+     |                +---S---+
                 |         |                    |
                 A         +--------------------+

             +-------+                      +-------+
   1 ------->| I0    |            1 ------->| I0    |
             |  M1   |---- B'               |  M3   |---- C'
   0 ------->| I1    |            0 ------->| I1    |
             +---S---+                      +---S---+
                 |                              |
                 B                              C
```

Step 4 - Check with the output equation and truth table
```
X = P'.C + P.C'          where P = A ⊕ B
  = P ⊕ C
  = A ⊕ B ⊕ C
```

| A | B | C | P = A ⊕ B | M4 passes | X |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | C | 0 |
| 0 | 0 | 1 | 0 | C | 1 |
| 0 | 1 | 0 | 1 | C' | 1 |
| 0 | 1 | 1 | 1 | C' | 0 |
| 1 | 0 | 0 | 1 | C' | 1 |
| 1 | 0 | 1 | 1 | C' | 0 |
| 1 | 1 | 0 | 0 | C | 0 |
| 1 | 1 | 1 | 0 | C | 1 |

`X` is 1 only when an odd number of inputs are 1. This is exactly the three-input XOR.

Points to note
- If `B'` and `C'` are already available, only two multiplexers (M2 and M4) are needed.
- "2-input multiplexer" means a 2:1 MUX: two data inputs and one select line.
- Common mistake: giving `B` to `I1` and `B'` to `I0`. That makes XNOR, not XOR.

### 18. Draw and write the output equation for 8 × 1 multiplexer: *[Combined Bank ( Sonali, Janata, RAKUB) Senior Officer (IT) 2020]*

   | E | S2 | S1 | S0 | Output |
   |---|---|---|---|---|
   | L | L | L | L | 0 |
   | H | H | H | H | D7 |
   | H | H | H | L | D6 |
   | H | H | L | H | D5 |
   | H | H | L | L | D4 |
   | H | L | H | H | D3 |
   | H | L | H | L | D2 |
   | H | L | L | H | D1 |
   | H | L | L | L | D0 |

Answer: An 8 × 1 multiplexer has 8 data inputs (D0 to D7), 3 select lines (S2, S1, S0), an enable input E and one output Y. When E is HIGH, the select lines choose one input and send it to Y; when E is LOW, Y = 0. Its output equation is:

```
Y = E . ( S2' S1' S0' D0 + S2' S1' S0 D1 + S2' S1 S0' D2 + S2' S1 S0 D3
        + S2  S1' S0' D4 + S2  S1' S0 D5 + S2  S1 S0' D6 + S2  S1 S0 D7 )
```

(Here `'` means NOT, `.` means AND, `+` means OR. L = 0 and H = 1 in the given table.)

How the equation comes from the table
- When E = L (0), every term is multiplied by 0, so Y = 0. This is row 1 of the table.
- When E = H (1), each combination of S2 S1 S0 selects one input. For example S2 S1 S0 = H L H = 101 (decimal 5) gives Y = D5.
- So each data input Di is ANDed with the select pattern for the number i, and all 8 terms are ORed.

Logic diagram (8 AND gates of 5 inputs each, 3 NOT gates, 1 OR gate)

```
 S2 --+--[NOT]-- S2'     S1 --+--[NOT]-- S1'     S0 --+--[NOT]-- S0'

 D0 , S2', S1', S0', E --->[AND 0]--+
 D1 , S2', S1', S0 , E --->[AND 1]--+
 D2 , S2', S1 , S0', E --->[AND 2]--+
 D3 , S2', S1 , S0 , E --->[AND 3]--+---->[ 8-input OR ]----> Y
 D4 , S2 , S1', S0', E --->[AND 4]--+
 D5 , S2 , S1', S0 , E --->[AND 5]--+
 D6 , S2 , S1 , S0', E --->[AND 6]--+
 D7 , S2 , S1 , S0 , E --->[AND 7]--+
```

Block symbol

```
          +----------+
   D0 --->|          |
   D1 --->|          |
   D2 --->|          |
   D3 --->|  8 x 1   |----> Y
   D4 --->|   MUX    |
   D5 --->|          |
   D6 --->|          |
   D7 --->|          |
          +----------+
            |  |  |  |
           S2 S1 S0  E
```

Working example
- E = 1, S2 S1 S0 = 0 1 1. Only AND 3 gets all its select inputs = 1, so Y = D3. If D3 = 1 then Y = 1; if D3 = 0 then Y = 0.

Points to note
- Number of select lines n = log2(8) = 3, since 2^3 = 8 inputs.
- Each AND gate needs 5 inputs: one data line, three select terms and E.
- Some ICs (like 74151) use an active-LOW enable (E'); then the MUX works when E' = 0. In this table the enable is active-HIGH.

## Adders & Custom Combinational Logic Design (16)

### 1. A 3-bit input (ABC) is given to a combinational logic circuit. The output (D) should be 1 when the number of 1s in the input combination (ABC) is odd; otherwise, (D) should be 0. Construct the truth table and determine the Boolean expression for the output (D). *[BUET Msc 03.10.2026 CMPCT 1465 (ET: BUET)]*

Answer: This is an odd-parity circuit. Truth table:
| A | B | C | D |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |
- D = 1 for minterms 1, 2, 4, 7
- D = A'B'C + A'BC' + AB'C' + ABC
- Group: D = A'(B'C + BC') + A(B'C' + BC) = A'(B xor C) + A(B xor C)'
- So D = A xor B xor C
- The K-map is a checkerboard, so no grouping is possible; the XOR form is the simplest.
```
   A --\
        XOR --- X --\
   B --/             XOR --- D
   C ---------------/
```
- Two XOR gates are enough: X = A xor B, then D = X xor C.

### 2. What is half adder? *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 CMPCT 1450 (ET: N/A)]*

Answer: A `half adder` is a combinational circuit that adds `two` one-bit binary numbers and produces two outputs — a `Sum` and a `Carry`.

   - It is called "half" because it cannot accept a carry coming in from a previous stage. That is why it can only be used for the least significant bit of an addition.

   Truth table
   ```
   A  B | Sum | Carry
   -----+-----+------
   0  0 |  0  |  0
   0  1 |  1  |  0
   1  0 |  1  |  0
   1  1 |  0  |  1        1 + 1 = 10 in binary : sum 0, carry 1
   ```

   Boolean expressions
   ```
   Sum   = A'B + AB' = A (+) B          XOR gate
   Carry = A . B                         AND gate
   ```

   Logic circuit
   ```
      A ---+-----|\
           |     | ))--- Sum = A (+) B
      B ---+--+--|/
           |  |
           |  |
           +--+--|‾‾\
                 |    )--- Carry = A . B
                 |___/
   ```

   Block diagram
   ```
           +-------------+
      A ---|             |--- Sum
           | Half Adder  |
      B ---|             |--- Carry
           +-------------+
   ```

   Points to note
   - Only `two gates` are needed: one XOR and one AND.
   - Built from NAND gates alone it takes 5 gates.
   - Limitation: it has no `carry-in`, so half adders cannot be chained to add multi-bit numbers. Two half adders plus one OR gate make a `full adder`, which does accept a carry-in and can be chained.
   - Uses: the least significant stage of an adder, incrementers, and inside ALUs.

### 3. Design a Full Adder circuit using basic logic gates (AND, OR, NOT). Draw the truth table, derive the Boolean expressions for the Sum (S) and Carry (C_{out}), and draw the complete circuit diagram. *[Combined Bank Senior Officer (IT) 17.10.2025 CMPCT 1423 (ET: E-Zone)]*

Answer: A `full adder` adds three one-bit inputs — A, B and a carry from the previous stage, `Cin` — and produces two outputs, a `Sum` and a `carry out`, `Cout`.

   Truth table
   ```
   A  B  Cin | Sum | Cout
   ----------+-----+-----
   0  0   0  |  0  |  0
   0  0   1  |  1  |  0
   0  1   0  |  1  |  0
   0  1   1  |  0  |  1
   1  0   0  |  1  |  0
   1  0   1  |  0  |  1
   1  1   0  |  0  |  1
   1  1   1  |  1  |  1
   ```

   Boolean expressions from the truth table
   ```
   Sum  = Sigma m(1, 2, 4, 7)
        = A'B'Cin + A'BCin' + AB'Cin' + ABCin

   Cout = Sigma m(3, 5, 6, 7)
        = A'BCin + AB'Cin + ABCin' + ABCin
   ```

   Simplify Sum
   ```
   Sum = Cin'(A'B + AB') + Cin(A'B' + AB)
       = Cin'(A (+) B) + Cin(A (+) B)'
       = A (+) B (+) Cin              a three-input XOR
   ```
   - Sum cannot be reduced further — it is 1 when an `odd` number of inputs are 1.

   Simplify Cout with a K-map
   ```
      AB\Cin   0     1
       00      0     0
       01      0     1
       11      1     1
       10      0     1

   Groups of two :
      ABCin' + ABCin  -> AB
      A'BCin + ABCin  -> BCin
      AB'Cin + ABCin  -> ACin

   Cout = AB + BCin + ACin
   ```
   - Cout is the `majority function`: it is 1 when two or more inputs are 1.

   Circuit using AND, OR and NOT only
   ```
      A ---+--|>o-- A' --+
           |             |---|‾‾\
      B ---+--|>o-- B' --+---|    )--- A'B'Cin ---+
           |             |   |___/                |
      Cin -+-------------+                        |
                                                  |
           (three more 3-input AND gates, one per minterm of Sum)
                                                  |---|\
      A'BCin' --------------------------------+   |   | )--- Sum
      AB'Cin' --------------------------------+---+   |/
      ABCin   --------------------------------+      (4-input OR)

      A ---+---|‾‾\
           |   |    )--- A.B -----+
      B ---+---|___/              |
           |                      |
      B ---+---|‾‾\               |---|\
           |   |    )--- B.Cin ---+   | )--- Cout
      Cin -+---|___/              |   |/
           |                      |  (3-input OR)
      A ---+---|‾‾\               |
           |   |    )--- A.Cin ---+
      Cin -+---|___/
   ```

   - Gate count with basic gates: 3 inverters + 4 three-input AND + 3 two-input AND + 1 four-input OR + 1 three-input OR = 12 gates. (In practice a smaller 5-gate XOR-based design — `Sum = A⊕B⊕Cin`, `Cout = AB + Cin(A⊕B)` — is used instead, since it has a shorter carry path.)

   The full adder circuit
   ![A full adder built from two XOR gates, two AND gates and an OR gate, taking inputs A, B and Carry-in and producing Sum and Carry-out](images/full-adder-gfg.webp)

   *Sum = A ⊕ B ⊕ Cin, Carry = AB + Cin(A ⊕ B). Read the circuit and you can see those two expressions in the wiring. (Diagram: GeeksforGeeks, "Full Adder in Digital Logic".)*

### 4. Design a full adder using NAND gates only. *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 CMPCT 1439 (ET: BUET)]*

Answer: A full adder needs `9 NAND gates`. The design is two NAND half adders plus one extra NAND to combine the carries.

   Required functions
   ```
   Sum  = A (+) B (+) Cin
   Cout = AB + Cin(A (+) B)
   ```

   Step 1 — XOR from 4 NAND gates
   ```
      A ---+-------------------|\
           |                   | )o--- G2 = (A.X)' ---+
           |         +---------|/                     |
           +---|\    |                                |---|\
               | )o--+--- X = (A.B)'                  |   | )o--- A (+) B
           +---|/    |                                |---|/
           |  (G1)   |                                |
      B ---+---------+--------|\                      |
                              | )o--- G3 = (B.X)' ----+
      B ----------------------|/
   ```

   Step 2 — the complete 9-gate circuit
   ```
      First half adder  (gates 1-4)
         A, B  ---->  H1 = A (+) B
         the internal node X1 = (A.B)' is kept

      Second half adder (gates 5-8)
         H1, Cin ---->  Sum = H1 (+) Cin = A (+) B (+) Cin
         the internal node X2 = (H1.Cin)' is kept

      Carry combiner   (gate 9)
         Cout = (X1 . X2)'
   ```
   ```
           +---------------+                +---------------+
      A ---| NAND half     |--- H1 ---------| NAND half     |--- Sum
      B ---| adder (4 gts) |                | adder (4 gts) |
           |               |--- X1 --+      |               |--- X2 --+
           +---------------+         |      +---------------+         |
                                     |   Cin ---^                     |
                                     |                                |
                                     +-------|\                       |
                                             | )o--- Cout             |
                                     +-------|/                       |
                                     |      (gate 9)                  |
                                     +--------------------------------+
   ```

   Why gate 9 gives the correct carry
   ```
      X1 = (A.B)'         so  X1' = A.B
      X2 = (H1.Cin)'      so  X2' = (A (+) B).Cin

      Cout = (X1 . X2)' = X1' + X2'          De Morgan
           = A.B + (A (+) B).Cin             the standard carry expression
   ```

   Verification
   ```
   A  B  Cin | H1=A(+)B | X1=(AB)' | X2=(H1.Cin)' | Sum | Cout=(X1.X2)'
   ----------+----------+----------+--------------+-----+--------------
   0  0   0  |    0     |    1     |      1       |  0  |      0
   0  0   1  |    0     |    1     |      1       |  1  |      0
   0  1   0  |    1     |    1     |      1       |  1  |      0
   0  1   1  |    1     |    1     |      0       |  0  |      1
   1  0   0  |    1     |    1     |      1       |  1  |      0
   1  0   1  |    1     |    1     |      0       |  0  |      1
   1  1   0  |    0     |    0     |      1       |  0  |      1
   1  1   1  |    0     |    0     |      1       |  1  |      1
   ```
   - The Sum and Cout columns match the full adder truth table exactly. The gate-saving trick is `reusing the internal NAND node` of each half adder instead of a separate OR gate — building XOR/AND/OR separately from NAND would need far more than 9 gates.

### 5. Design a full adder using two half adders and an OR gate? *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 CMPCT 1339 (ET: N/A)], [Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

Answer: A `full adder` adds three bits — A, B and `Cin` — giving a `Sum` and a `Cout`. A `half adder` adds only two bits. Two half adders and one OR gate build a full adder.

   Half adder recap
   ```
   Sum   = A (+) B          XOR gate
   Carry = A . B            AND gate
   ```

   Construction
   ```
           +-------------+                 +-------------+
      A ---|   Half      |--- S1 ----------|   Half      |--- Sum
           |   Adder 1   |                 |   Adder 2   |
      B ---|             |--- C1 --+  Cin -|             |--- C2 --+
           +-------------+         |       +-------------+         |
                                   |                               |
                                   +----------|\                   |
                                              | )--- Cout          |
                                   +----------|/                   |
                                   |         (OR)                  |
                                   +-------------------------------+
   ```
   - Half adder 1 adds A and B, giving `S1 = A (+) B` and `C1 = A.B`.
   - Half adder 2 adds S1 and Cin, giving `Sum = S1 (+) Cin` and `C2 = S1.Cin`.
   - The OR gate combines the two carries: `Cout = C1 + C2`.

   Gate-level view
   ```
      A ---|\                    S1
           | ))-----+------------|\
      B ---|/       |            | ))--- Sum = A (+) B (+) Cin
                    |    Cin ----|/
                    |     |
                    |     |
                    +--|‾‾\
                       |    )--- C2 = S1.Cin ---|\
      Cin -------------|__/                     | )--- Cout
                                                |/
      A ---|‾‾\                                 |
           |    )--- C1 = A.B --------------- --+
      B ---|__/
   ```

   Proof of the expressions
   ```
   Sum  = S1 (+) Cin = (A (+) B) (+) Cin = A (+) B (+) Cin        correct

   Cout = C1 + C2
        = A.B + (A (+) B).Cin
        = A.B + (A'B + AB').Cin
        = AB + A'BCin + AB'Cin
        = AB + BCin + ACin                                        correct
   ```
   - The last step uses `AB + A'BCin = B(A + A'Cin) = B(A + Cin)`, giving `AB + BCin`, and the same for A.

   Verification
   ```
   A  B  Cin | S1 | C1 | Sum | C2 | Cout = C1+C2
   ----------+----+----+-----+----+-------------
   0  0   0  | 0  | 0  |  0  | 0  |      0
   0  0   1  | 0  | 0  |  1  | 0  |      0
   0  1   0  | 1  | 0  |  1  | 0  |      0
   0  1   1  | 1  | 0  |  0  | 1  |      1
   1  0   0  | 1  | 0  |  1  | 0  |      0
   1  0   1  | 1  | 0  |  0  | 1  |      1
   1  1   0  | 0  | 1  |  0  | 0  |      1
   1  1   1  | 0  | 1  |  1  | 0  |      1
   ```
   - Matches the full adder truth table exactly. Note: `C1 and C2 can never both be 1` (C1=1 needs A=B=1, which forces S1=0 hence C2=0), so the OR gate could equally be an XOR gate.

   Full adder from two half adders
   ![A full adder drawn as two half adders in series with an OR gate combining their carry outputs](images/full-adder-gfg.webp)

   *The first half adder adds A and B; the second adds that partial sum to Cin; the OR gate collects the two carries, because a carry can be produced by either stage but never by both. (Diagram: GeeksforGeeks, "Full Adder in Digital Logic".)*

### 6. Truth Table from the following circuit (2-bit input A, B full adder with carry bit C_{in}). *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 314 (ET: N/A)]*

Answer: A `full adder` adds three one-bit inputs — A, B and the carry from the previous stage, `Cin` — and produces a `Sum` and a `carry out`, `Cout`.

   Circuit
   ```
      A ---|\                    S1
           | ))-----+------------|\
      B ---|/       |            | ))--- Sum
                    |    Cin ----|/
                    |     |
                    +--|‾‾\
                       |    )--- C2 ---|\
      Cin -------------|__/            | )--- Cout
                                       |/
      A ---|‾‾\                        |
           |    )--- C1 ---------------+
      B ---|__/
   ```

   Boolean expressions
   ```
   Sum  = A (+) B (+) Cin
   Cout = A.B + B.Cin + A.Cin
   ```

   Truth table
   ```
   A  B  Cin | A+B+Cin | Sum | Cout   | meaning
   ----------+---------+-----+--------+-------------------
   0  0   0  |    0    |  0  |   0    | 0 = binary 00
   0  0   1  |    1    |  1  |   0    | 1 = binary 01
   0  1   0  |    1    |  1  |   0    | 1 = binary 01
   0  1   1  |    2    |  0  |   1    | 2 = binary 10
   1  0   0  |    1    |  1  |   0    | 1 = binary 01
   1  0   1  |    2    |  0  |   1    | 2 = binary 10
   1  1   0  |    2    |  0  |   1    | 2 = binary 10
   1  1   1  |    3    |  1  |   1    | 3 = binary 11
   ```

   How to read it
   - The right-hand column shows what the circuit is actually doing: it counts how many of the three inputs are 1 and writes that count as a two-bit number, `Cout Sum`.
   - `Sum` is 1 when an `odd` number of inputs are 1 — that is exactly the three-input XOR.
   - `Cout` is 1 when `two or more` inputs are 1 — the majority function.

   Minterm form
   ```
   Sum  = Sigma m(1, 2, 4, 7)
   Cout = Sigma m(3, 5, 6, 7)
   ```

   - Point worth noting: `n` full adders chained together, each one's Cout feeding the next one's Cin, form an `n-bit ripple carry adder`. The carry has to travel through every stage, which is why the ripple adder is slow and why carry-look-ahead adders were invented.

### 7. What is Half Adder circuit? Expalin with block diagram with logic circuit. *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 CMPCT 497 (ET: N/A)]*

Answer: A `half adder` is a combinational circuit that adds two one-bit binary numbers A and B, producing a `Sum` bit and a `Carry` bit.

    - It is called "half" because it has no input for a carry coming from the previous stage. Two half adders plus an OR gate make a `full adder`, which does have one.

    Truth table
    ```
    A  B | Sum | Carry
    -----+-----+------
    0  0 |  0  |  0
    0  1 |  1  |  0
    1  0 |  1  |  0
    1  1 |  0  |  1        1 + 1 = 10 in binary
    ```

    Boolean expressions
    ```
    Sum   = A'B + AB' = A (+) B          XOR gate
    Carry = A . B                         AND gate
    ```

    Block diagram
    ```
            +-------------------+
       A ---|                   |--- Sum   = A (+) B
            |    Half Adder     |
       B ---|                   |--- Carry = A . B
            +-------------------+
    ```

    Logic circuit
    ```
       A ---+-----|\
            |     | ))--- Sum = A (+) B
       B ---+--+--|/
            |  |
            +--+--|‾‾\
                  |    )--- Carry = A . B
                  |___/
    ```

    Implementation with basic gates only (no XOR available)
    ```
       A ---|>o--- A' ---|‾‾\
                         |    )--- A'B ---|\
       B ---------------|__/               | )--- Sum
                                           |/
       A ---------------|‾‾\               |
                        |    )--- AB' -----+
       B ---|>o--- B' --|__/

       A ---|‾‾\
            |    )--- Carry
       B ---|__/
    ```

    Points to note
    - Only `two gates` are needed with XOR available: one XOR and one AND. From NAND gates alone it takes 5.
    - Limitation: no carry-in, so half adders cannot be chained to add multi-bit numbers.
    - Uses: the least significant stage of an adder, binary incrementers, and inside the ALU of a processor.

### 8. Desugn a logic circuit that counts the number of 1s in 3 inputs (A, B, C) and outputs a two-bit binary number representing that count of 1s? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 683 (ET: N/A)]*

Answer: The circuit counts how many of A, B, C are 1 and writes that count as a 2-bit number `Y1 Y0`. The count can be 0, 1, 2 or 3, which needs exactly two output bits.

    Truth table
    ```
    A  B  C | count | Y1 | Y0
    --------+-------+----+----
    0  0  0 |   0   | 0  | 0
    0  0  1 |   1   | 0  | 1
    0  1  0 |   1   | 0  | 1
    0  1  1 |   2   | 1  | 0
    1  0  0 |   1   | 0  | 1
    1  0  1 |   2   | 1  | 0
    1  1  0 |   2   | 1  | 0
    1  1  1 |   3   | 1  | 1
    ```

    Boolean expressions
    ```
    Y0 = Sigma m(1, 2, 4, 7)
    Y1 = Sigma m(3, 5, 6, 7)
    ```

    Simplify Y0
    ```
    Y0 = A'B'C + A'BC' + AB'C' + ABC
       = C'(A'B + AB') + C(A'B' + AB)
       = C'(A (+) B) + C(A (+) B)'
       = A (+) B (+) C                  three-input XOR
    ```
    - Y0 is 1 when an `odd` number of inputs are 1 — which is exactly the parity of the count.

    Simplify Y1 with a K-map
    ```
       AB\C    0     1
        00     0     0
        01     0     1
        11     1     1
        10     0     1

    Groups of two :  AB , BC , AC

    Y1 = AB + BC + AC
    ```
    - Y1 is 1 when `two or more` inputs are 1 — the majority function.

    Circuit
    ```
       A ---|\
            | ))--- (A(+)B) ---|\
       B ---|/                 | ))--- Y0 = A (+) B (+) C
                         C ----|/

       A ---|‾‾\
            |    )--- AB ------+
       B ---|__/               |
                               |---|\
       B ---|‾‾\               |   | )--- Y1 = AB + BC + AC
            |    )--- BC ------+---|/
       C ---|__/               |  (3-input OR)
                               |
       A ---|‾‾\               |
            |    )--- AC ------+
       C ---|__/
    ```

    Gate count
    ```
       2 XOR gates, 3 AND gates, 1 three-input OR gate = 6 gates
    ```

    - Note: this circuit is exactly a `full adder` (Y0=Sum, Y1=Cout). Any circuit counting 1s in its inputs is a `population counter`, of which the 3-input case is the full adder.

### 9. How do you design a logic circuit that has three inputs A, B, C and whose output will be high only when majority of the inputs are high. (a) Find truth table and (b) Show SOP and POS equation. *[EGCB Assistant Engineer (CSE) 2022 CMPCT 715 (ET: BUET)]*

Answer: The output is high when a `majority` of the three inputs are high — that is, when two or three of them are 1.

    (a) Truth table
    ```
    A  B  C | number of 1s | F
    --------+--------------+---
    0  0  0 |      0       | 0
    0  0  1 |      1       | 0
    0  1  0 |      1       | 0
    0  1  1 |      2       | 1
    1  0  0 |      1       | 0
    1  0  1 |      2       | 1
    1  1  0 |      2       | 1
    1  1  1 |      3       | 1
    ```

    (b) SOP equation — collect the rows where F = 1
    ```
    F = Sigma m(3, 5, 6, 7)
      = A'BC + AB'C + ABC' + ABC
    ```

    Simplify with a K-map
    ```
       AB\C    0     1
        00     0     0
        01     0     1
        11     1     1
        10     0     1

    Groups of two :
       ABC' + ABC  -> AB
       A'BC + ABC  -> BC
       AB'C + ABC  -> AC
    ```
    ```
    F(SOP) = AB + BC + AC
    ```

    (b) POS equation — collect the rows where F = 0
    ```
    F = Pi M(0, 1, 2, 4)
      = (A + B + C)(A + B + C')(A + B' + C)(A' + B + C)
    ```

    Simplify — group the maxterms in pairs
    ```
    (A + B + C)(A + B + C')  = A + B          (C disappears)
    (A + B + C)(A + B' + C)  = A + C          (B disappears)
    (A + B + C)(A' + B + C)  = B + C          (A disappears)
    ```
    - The maxterm `(A+B+C)` can be reused in each pair, since `X.X = X`.
    ```
    F(POS) = (A + B)(B + C)(A + C)
    ```

    Circuit from the SOP form
    ```
       A ---|‾‾\
            |    )--- AB -----+
       B ---|__/              |
                              |---|\
       B ---|‾‾\              |   | )--- F
            |    )--- BC -----+---|/
       C ---|__/              |  (3-input OR)
                              |
       A ---|‾‾\              |
            |    )--- AC -----+
       C ---|__/
    ```

    Check that the two forms agree
    ```
    A  B  C | AB+BC+AC | (A+B)(B+C)(A+C)
    --------+----------+-----------------
    0  1  1 |    1     |  1 . 1 . 1 = 1
    1  0  1 |    1     |  1 . 1 . 1 = 1
    1  1  0 |    1     |  1 . 1 . 1 = 1
    0  0  1 |    0     |  0 . 1 . 1 = 0
    ```
    - Both forms need 3 two-input gates plus one 3-input gate, so neither is cheaper here.

    - Point worth noting: this majority function is exactly the `carry-out` of a full adder, and it is also used in triple modular redundancy, where three copies of a circuit vote so that one failure is masked.

### 10. (a) Draw the logic diagram of Half-Adder the truth table of Full-Adder and use half Adder (S) and basic gates to build a Full-Adder. *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 797 (ET: N/A)]*

Answer: Half adder — logic diagram
    - A half adder adds two bits A and B.
    ```
    Sum   = A (+) B          XOR gate
    Carry = A . B            AND gate
    ```
    ```
       A ---+-----|\
            |     | ))--- Sum = A (+) B
       B ---+--+--|/
            |  |
            +--+--|‾‾\
                  |    )--- Carry = A . B
                  |___/
    ```
    ```
    A  B | Sum | Carry
    -----+-----+------
    0  0 |  0  |  0
    0  1 |  1  |  0
    1  0 |  1  |  0
    1  1 |  0  |  1
    ```

    Full adder — truth table
    - A full adder adds three bits: A, B and the carry-in `Cin`.
    ```
    A  B  Cin | Sum | Cout
    ----------+-----+-----
    0  0   0  |  0  |  0
    0  0   1  |  1  |  0
    0  1   0  |  1  |  0
    0  1   1  |  0  |  1
    1  0   0  |  1  |  0
    1  0   1  |  0  |  1
    1  1   0  |  0  |  1
    1  1   1  |  1  |  1
    ```
    ```
    Sum  = A (+) B (+) Cin
    Cout = AB + BCin + ACin
    ```

    Full adder from two half adders and one OR gate
    ```
            +-------------+                 +-------------+
       A ---|   Half      |--- S1 ----------|   Half      |--- Sum
            |   Adder 1   |                 |   Adder 2   |
       B ---|             |--- C1 --+  Cin -|             |--- C2 --+
            +-------------+         |       +-------------+         |
                                    |                               |
                                    +----------|\                   |
                                               | )--- Cout          |
                                    +----------|/                   |
                                    |         (OR)                  |
                                    +-------------------------------+
    ```
    - Half adder 1 adds A and B, giving `S1 = A (+) B` and `C1 = A.B`.
    - Half adder 2 adds S1 and Cin, giving `Sum = S1 (+) Cin` and `C2 = S1.Cin`.
    - The basic OR gate combines the two carries: `Cout = C1 + C2`.

    Proof
    ```
    Sum  = (A (+) B) (+) Cin = A (+) B (+) Cin              correct

    Cout = A.B + (A (+) B).Cin
         = AB + (A'B + AB')Cin
         = AB + A'BCin + AB'Cin
         = AB + BCin + ACin                                 correct
    ```

    - Point worth noting: `C1 and C2 can never both be 1` — C1 = 1 requires A = B = 1, which forces S1 = 0 and hence C2 = 0. So the OR gate could equally be an XOR gate without changing the result.

   Half adder inside the full adder
   ![A full adder constructed from two half-adder blocks and an OR gate, with A, B and Carry-in as inputs and Sum and Carry-out as outputs](images/full-adder-gfg.webp)

   *A half adder has **two** inputs and cannot accept a carry from a previous stage; a full adder has **three** and can, which is why only full adders can be chained into a multi-bit adder. (Diagram: GeeksforGeeks, "Full Adder in Digital Logic".)*

### 11. Half adder এর সাহায্যে Full adder বাস্তবায়ন করুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1080 (ET: N/A)], [Gas Transmission Company Limited Sub Assistant Engineer (CSE) 26.11.2021 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) A `full adder` adds three bits — A, B and a carry-in `Cin` — while a `half adder` (Sum=A⊕B, Carry=A.B) adds only two. Two half adders and one OR gate build a full adder.

    Construction
    ```
            +-------------+                 +-------------+
       A ---|   Half      |--- S1 ----------|   Half      |--- Sum
            |   Adder 1   |                 |   Adder 2   |
       B ---|             |--- C1 --+  Cin -|             |--- C2 --+
            +-------------+         |       +-------------+         |
                                    |                               |
                                    +----------|\                   |
                                               | )--- Cout          |
                                    +----------|/                   |
                                    |         (OR)                  |
                                    +-------------------------------+
    ```

    - Half adder 1 (inputs A, B) gives `S1 = A⊕B`, `C1 = A.B`. Half adder 2 (inputs S1, Cin) gives `Sum = S1⊕Cin = A⊕B⊕Cin`, `C2 = S1.Cin`. The OR gate gives `Cout = C1 + C2`.

    Gate-level circuit
    ```
       A ---|\                    S1
            | ))-----+------------|\
       B ---|/       |            | ))--- Sum = A (+) B (+) Cin
                     |    Cin ----|/
                     |     |
                     +--|‾‾\
                        |    )--- C2 ---|\
       Cin -------------|__/            | )--- Cout
                                        |/
       A ---|‾‾\                        |
            |    )--- C1 ---------------+
       B ---|__/
    ```

    Verification
    ```
    A  B  Cin | S1 | C1 | Sum | C2 | Cout
    ----------+----+----+-----+----+------
    0  0   0  | 0  | 0  |  0  | 0  |  0
    0  0   1  | 0  | 0  |  1  | 0  |  0
    0  1   0  | 1  | 0  |  1  | 0  |  0
    0  1   1  | 1  | 0  |  0  | 1  |  1
    1  0   0  | 1  | 0  |  1  | 0  |  0
    1  0   1  | 1  | 0  |  0  | 1  |  1
    1  1   0  | 0  | 1  |  0  | 0  |  1
    1  1   1  | 0  | 1  |  1  | 0  |  1
    ```
    - The Sum and Cout columns match the full adder truth table exactly. Note: `C1 and C2 are never both 1` (C1=1 needs A=B=1, forcing S1=0 hence C2=0), so the OR gate could equally be an XOR gate.

   দুটি হাফ অ্যাডার দিয়ে ফুল অ্যাডার
   ![A full adder formed by cascading two half adders and combining their carry outputs with an OR gate](images/full-adder-gfg.webp)

   *প্রথম হাফ অ্যাডার A ও B যোগ করে; দ্বিতীয়টি সেই যোগফলের সঙ্গে Cin যোগ করে; দুটি ক্যারি OR গেইটে মিলিয়ে চূড়ান্ত Cout পাওয়া যায়। (Diagram: GeeksforGeeks, "Full Adder in Digital Logic".)*

### 12. দুটি 1-bit full adder এর মাধ্যমে 2-bit full adder তৈরি করুন। *[NPCBL Junior Technical Engineer 2019 CMPCT 1149 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) A 2-bit adder adds two 2-bit numbers `A1A0` and `B1B0`, with a carry-in `C0`, giving a 2-bit sum `S1S0` and a carry-out `C2`. Two 1-bit full adders chained together do this. The result is a `ripple carry adder`.

    Connection
    ```
            A1 B1                          A0 B0
             |  |                           |  |
          +--v--v----+                   +--v--v----+
          |   Full   |<--- C1 -----------|   Full   |<--- C0  (carry in, usually 0)
     C2 <-|  Adder 1 |                   |  Adder 0 |
          +----------+                   +----------+
                |                              |
                S1                             S0
    ```
    - `Full Adder 0` adds the least significant bits A0, B0 and C0. Its carry out `C1` becomes the carry `in` of the next stage.
    - `Full Adder 1` adds A1, B1 and C1, giving S1 and the final carry out C2.
    - The carry has to `ripple` from the right-hand stage to the left, which is why the circuit is named this way.

    Equations
    ```
    Stage 0 :  S0 = A0 (+) B0 (+) C0
               C1 = A0B0 + B0C0 + A0C0

    Stage 1 :  S1 = A1 (+) B1 (+) C1
               C2 = A1B1 + B1C1 + A1C1
    ```

    Worked example — 11 + 01 with C0 = 0
    ```
            A = 1 1   (3)
            B = 0 1   (1)
           ---------
       result = 1 0 0 (4)

    Stage 0 : A0=1, B0=1, C0=0  ->  S0 = 0 , C1 = 1
    Stage 1 : A1=1, B1=0, C1=1  ->  S1 = 0 , C2 = 1

       C2 S1 S0 = 1 0 0 = 4        correct
    ```

    - `n` full adders in a chain make an `n-bit ripple carry adder` (four form the 7483 IC), but delay grows with bit count since each stage waits for the previous carry — solved in wide adders by `carry look-ahead` logic. Setting `C0=1` with B complemented turns the same circuit into a subtractor (`A-B = A+B'+1`).

### 13. Construct a Truth Table for a system that triggers an Alarm (Output 1) if: (Motion is Detected AND it is Night Time) OR (Panic Button is Pressed). *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

Answer: Let M = Motion detected, N = Night time, P = Panic button pressed and A = Alarm. The rule gives A = (M AND N) OR P, that is A = MN + P. The alarm is 1 in 5 of the 8 input cases.

Step 1: Name the inputs and output
- `M` = 1 when motion is detected, else 0.
- `N` = 1 when it is night time, else 0.
- `P` = 1 when the panic button is pressed, else 0.
- `A` = 1 when the alarm rings.

Step 2: Write the Boolean expression
The words "(Motion AND Night) OR Panic" map straight to gates:

A = M · N + P

Step 3: Truth table (3 inputs, so 2^3 = 8 rows)

| M | N | P | M·N | A = M·N + P |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 |

How to read it
- Every row with P = 1 gives A = 1. The panic button alone always rings the alarm.
- When P = 0, the alarm rings only in the row M = 1, N = 1 (motion at night).
- Motion in the day (M = 1, N = 0, P = 0) gives A = 0.

Sum of minterms check
A = Σm(1, 3, 5, 6, 7). Simplifying gives A = MN + P again, so the expression is already minimal.

Logic circuit

```
M ----\
       AND ----\
N ----/         OR ---- A (Alarm)
P -------------/
```

Points to note
- One 2-input AND gate and one 2-input OR gate are enough.
- Keep the brackets: (M AND N) OR P is not the same as M AND (N OR P). The second would not let the panic button work alone.

### 14. 1. (b) Explain the operations of serial adder and parallel adder with examples. (5 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

Answer: A serial adder adds two binary numbers one bit pair per clock pulse, using only one full adder, two shift registers and a D flip-flop that stores the carry. A parallel adder adds all bit pairs at the same time, using n full adders connected in a chain, so the carry moves (ripples) from one stage to the next.

Serial adder: how it works
- Numbers A and B are kept in two shift registers. The least significant bits (LSB) come out first.
- On each clock pulse, the full adder adds bit Ai, bit Bi and the old carry (from the D flip-flop).
- The sum bit is shifted into the result register. The new carry is stored in the D flip-flop for the next pulse.
- n-bit numbers need n clock pulses. It is a sequential circuit.

```
  Shift reg A --Ai-->+------------+--S--> Shift reg (sum)
                     | Full adder |
  Shift reg B --Bi-->|            |--Cout--+
                     +------------+        |
                           ^ Cin           v
                           +------- D flip-flop <-- Clock
```

Example: 0101 (5) + 0011 (3), LSB first

| Clock | Ai | Bi | Carry in | Sum bit | Carry out |
|---|---|---|---|---|---|
| 1 | 1 | 1 | 0 | 0 | 1 |
| 2 | 0 | 1 | 1 | 0 | 1 |
| 3 | 1 | 0 | 1 | 0 | 1 |
| 4 | 0 | 0 | 1 | 1 | 0 |

Result read from clock 4 to 1 = 1000 = 8. Correct, since 5 + 3 = 8.

Parallel adder: how it works
- For n bits, n full adders are placed side by side. All bits of A and B enter at the same time.
- The carry out of each full adder goes to the carry in of the next one (ripple carry adder).
- It is a combinational circuit (no clock is needed).

```
   A3 B3      A2 B2      A1 B1      A0 B0
    |  |       |  |       |  |       |  |
  +------+   +------+   +------+   +------+
C4| FA3  |<C3| FA2  |<C2| FA1  |<C1| FA0  |<-- C0 = 0
  +------+   +------+   +------+   +------+
     |          |          |          |
     S3         S2         S1         S0
```

Example: 0101 + 0011. All four full adders work together; after the carry passes through the chain, S3 S2 S1 S0 = 1000 and C4 = 0.

| Point | Serial adder | Parallel adder |
|---|---|---|
| Bits added | One pair per clock | All pairs at once |
| Full adders | 1 | n |
| Circuit type | Sequential (needs clock, shift registers, flip-flop) | Combinational |
| Speed | Slow (n clock cycles) | Fast (only carry delay) |
| Hardware cost | Low | High for large n |
| Used in | Low-cost, slow devices | CPUs, ALUs |

Points to note
- In a ripple carry parallel adder, the sum is ready only after the carry has passed all stages. A carry look-ahead adder removes this delay.
- In the serial adder, the D flip-flop must be cleared to 0 before the first bit.

### 15. 2(c) For determining 2’s complement of 4-bit binary numbers, design a combinational logic circuit using necessary gates. *[47th BCS Computer Science (971) (ET: BPSC)]*

Answer: The circuit has 4 inputs (A3 A2 A1 A0) and 4 outputs (B3 B2 B1 B0). It needs three XOR gates and two OR gates: `B0 = A0`, `B1 = A1 ⊕ A0`, `B2 = A2 ⊕ (A1 + A0)`, `B3 = A3 ⊕ (A2 + A1 + A0)`.

Idea
- The 2's complement of a number is its 1's complement plus 1.
- Shortcut: start from the right. Keep every bit up to and including the first 1. Invert all the bits after it.
- So a bit is inverted only if there is at least one 1 on its right side. An OR gate finds this, and an XOR gate does the inverting (`x ⊕ 1 = x'`, `x ⊕ 0 = x`).

Truth table

| A3 A2 A1 A0 | B3 B2 B1 B0 | A3 A2 A1 A0 | B3 B2 B1 B0 |
|---|---|---|---|
| 0000 | 0000 | 1000 | 1000 |
| 0001 | 1111 | 1001 | 0111 |
| 0010 | 1110 | 1010 | 0110 |
| 0011 | 1101 | 1011 | 0101 |
| 0100 | 1100 | 1100 | 0100 |
| 0101 | 1011 | 1101 | 0011 |
| 0110 | 1010 | 1110 | 0010 |
| 0111 | 1001 | 1111 | 0001 |

Simplified equations (from the K-maps of the table)
```
B0 = A0
B1 = A1'A0 + A1A0'                              = A1 XOR A0
B2 = A2'A1 + A2'A0 + A2A1'A0'                   = A2 XOR (A1 + A0)
B3 = A3'A2 + A3'A1 + A3'A0 + A3A2'A1'A0'        = A3 XOR (A2 + A1 + A0)
```

Circuit
```
A0 ---------------------------------------------> B0

A1 ----------------------+
                         XOR -------------------> B1
A0 ----------------------+

A0 ---+
      OR1 ---- (A1+A0) --+
A1 ---+                  XOR -------------------> B2
A2 ----------------------+

(A1+A0) from OR1 ---+
                    OR2 --- (A2+A1+A0) ---+
A2 -----------------+                     XOR --> B3
A3 ---------------------------------------+
```

Check with an example: A = 0110 (6)
```
B0 = 0
B1 = 1 XOR 0           = 1
B2 = 1 XOR (1 + 0)     = 0
B3 = 0 XOR (1 + 1 + 0) = 1
Output = 1010, which is -6 in 4-bit 2's complement (6 + 10 = 16).
```

Points to note
- 0000 gives 0000, and 1000 (-8) gives 1000 again, because +8 does not fit in 4-bit signed numbers.
- Another design is four NOT gates and a 4-bit adder with 1 as the carry in. It works, but it needs more gates.

### 16. (৩)(খ) অ্যাডার কি? দুটি হাফ অ্যাডারের সাহায্যে একটি ফুল অ্যাডার বাস্তবায়ন করুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

Answer: (Answered in English, as required for IT topics.) An `adder` is a combinational logic circuit that adds binary numbers and gives a Sum and a Carry. A full adder can be built with two half adders and one OR gate.

What an adder is
- It is the basic part of the ALU of a CPU.
- Half adder: adds 2 bits (`A`, `B`). It has no input for a previous carry.
- Full adder: adds 3 bits (`A`, `B` and the carry-in `Cin`).

| Circuit | Inputs | Sum | Carry |
|---|---|---|---|
| Half adder | A, B | A ⊕ B | A.B |
| Full adder | A, B, Cin | A ⊕ B ⊕ Cin | A.B + Cin.(A ⊕ B) |

Idea of the design
- First half adder adds `A` and `B`. It gives `S1 = A ⊕ B` and `C1 = A.B`.
- Second half adder adds `S1` and `Cin`. It gives `Sum = S1 ⊕ Cin` and `C2 = S1.Cin`.
- An OR gate joins the two carries: `Cout = C1 + C2`.

Circuit
```
          +--------+  S1 = A⊕B   +--------+
 A ------>|  Half  |------------>|  Half  |------------> Sum = A⊕B⊕Cin
          | Adder  |             | Adder  |
 B ------>|   1    |--+   Cin ->|   2    |--+
          +--------+  |          +--------+  |
                      |                      | C2 = Cin.(A⊕B)
                      | C1 = A.B             |
                      |                 +----v----+
                      +---------------->| OR gate |-----> Cout = C1 + C2
                                        +---------+
```

Proof with equations
```
Sum  = S1 ⊕ Cin = A ⊕ B ⊕ Cin
Cout = C1 + C2  = A.B + Cin.(A ⊕ B)
```
Both are exactly the equations of a full adder.

Truth table

| A | B | Cin | S1 | C1 | C2 | Sum | Cout |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 | 0 | 1 | 1 |

Points to note
- `C1` and `C2` are never 1 together, so a simple OR gate is enough to join them.
- Gates needed: 2 XOR + 2 AND + 1 OR.

# Number Systems & Base Conversions (31)

## 1. ডেসিমেল ৬১ এর বাইনারি মান কত? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1450 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) **(61)₁₀ = (111101)₂**

   The method — repeated division by 2
   - Divide the decimal number by 2 again and again, writing down the **remainder** each time, until the quotient becomes 0. Then read the remainders **from bottom to top**.
   ```
      61 / 2 = 30   remainder 1    (LSB - least significant bit)
      30 / 2 = 15   remainder 0
      15 / 2 =  7   remainder 1
       7 / 2 =  3   remainder 1
       3 / 2 =  1   remainder 1
       1 / 2 =  0   remainder 1    (MSB - most significant bit)

      read UPWARD :  1 1 1 1 0 1
   ```
   - **`(61)₁₀ = (111101)₂`**

   Verification by place value
   ```
   bit      :   1     1     1     1     0     1
   weight   :  32    16     8     4     2     1
   product  :  32  + 16  +  8  +  4  +  0  +  1  =  61   correct
   ```

   A second method — subtract the largest power of 2
   ```
   61 - 32 = 29   ->  bit for 32 is 1
   29 - 16 = 13   ->  bit for 16 is 1
   13 -  8 =  5   ->  bit for  8 is 1
    5 -  4 =  1   ->  bit for  4 is 1
    1 -  2 : too big ->  bit for 2 is 0
    1 -  1 =  0   ->  bit for  1 is 1
   giving 111101 again
   ```

   The same number in other bases

| Base | Value | How |
|---|---|---|
| Decimal | **61** | — |
| **Binary** | **111101** | as above |
| Binary, 8-bit | `0011 1101` | pad with leading zeros |
| **Octal** | **75** | group the bits in **3s** from the right: `111 101` → 7, 5 |
| **Hexadecimal** | **3D** | group the bits in **4s** from the right: `0011 1101` → 3, D |

   Points to note
   - The **first** remainder is the **least** significant bit. Reading the remainders downward instead of upward is the single most common mistake, and it would give 101111 here, which is 47.
   - For a **fractional** part the rule is the opposite: multiply repeatedly by 2 and read the **integer parts from top to bottom**.
   - Quick check: 61 is odd, so its last bit must be **1** — and it is.

## 2. (b) Represent - 25 in 8 bit binary using 2's complement. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1350 (ET: N/A)]*

Answer: 2's complement is the standard way computers store negative numbers. The method is: write the positive value, invert every bit, then add 1.

   Step 1 — write +25 in 8 bits
   ```
      25 / 2 = 12  r 1
      12 / 2 =  6  r 0
       6 / 2 =  3  r 0
       3 / 2 =  1  r 1
       1 / 2 =  0  r 1

      (25)10 = (11001)2  ->  in 8 bits :  0001 1001
   ```

   Step 2 — take the 1's complement (invert every bit)
   ```
      +25       :  0 0 0 1 1 0 0 1
      invert    :  1 1 1 0 0 1 1 0        <- 1's complement
   ```

   Step 3 — add 1
   ```
        1 1 1 0 0 1 1 0
      +             0 1
      -----------------
        1 1 1 0 0 1 1 1
   ```

   Answer
   ```
      -25  =  (11100111)2  =  (E7)16
   ```

   Verification — add +25 and -25; the result must be 0
   ```
        0 0 0 1 1 0 0 1     (+25)
      + 1 1 1 0 0 1 1 1     (-25)
      -----------------
      1 0 0 0 0 0 0 0 0
      ^
      carry out is discarded in 8-bit arithmetic

      Result = 0000 0000 = 0     correct
   ```

   Verification by place value
   ```
   In 2's complement the MSB carries a NEGATIVE weight:

      1      1     1    0    0   1  1  1
    -128    64    32   16    8   4  2  1
    -128 + 64 + 32 + 0 + 0 + 4 + 2 + 1 = -25     correct
   ```

   Points to note
   - The MSB is the `sign bit`: 0 means positive, 1 means negative. Here it is 1, as expected.
   - An 8-bit 2's complement register holds the range `-128 to +127`.
   - 2's complement is used because subtraction becomes addition — the same adder circuit handles both — and because it has only one representation of zero, unlike 1's complement and sign-magnitude.

## 3. (a) Convert the following number:
   **i. Decimal number 9 to binary number.**
   **ii. Octal number 2671 to decimal number.**
   **iii. Octal number 756 to hexadecimal number.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1447 (ET: N/A)]*

   Answer: i. Decimal 9 to binary — divide by 2 and read the remainders upward
   ```
      9 / 2 = 4  remainder 1   (LSB)
      4 / 2 = 2  remainder 0
      2 / 2 = 1  remainder 0
      1 / 2 = 0  remainder 1   (MSB)

   Reading upward :  (9)10 = (1001)2
   ```
   Check: 1×8 + 0×4 + 0×2 + 1×1 = 9

   ii. Octal 2671 to decimal — multiply each digit by its place value
   ```
      (2671)8 = 2×8^3 + 6×8^2 + 7×8^1 + 1×8^0
              = 2×512 + 6×64 + 7×8 + 1×1
              = 1024  + 384  + 56  + 1
              = 1465

      (2671)8 = (1465)10
   ```

   iii. Octal 756 to hexadecimal — go through binary
   ```
   Step 1 : each octal digit -> 3 bits
      7 = 111    5 = 101    6 = 110
      (756)8 = (111 101 110)2 = (111101110)2

   Step 2 : regroup the bits in fours, from the RIGHT
      1 1110 1110
      pad the left group : 0001 1110 1110

   Step 3 : each group of 4 bits -> one hex digit
      0001 = 1     1110 = E     1110 = E

      (756)8 = (1EE)16
   ```
   Check via decimal: (756)8 = 7×64 + 5×8 + 6 = 494, and (1EE)16 = 1×256 + 14×16 + 14 = 494

   - Points to note: octal and hexadecimal both convert to binary digit by digit (3 bits for octal, 4 bits for hex), so binary is always the bridge between them. Decimal is the only base that needs the divide-and-remainder method.

## 4. কোড কী? BCD এবং Binary কোডের মধ্যে পার্থক্য লিখুন। তিনভিত্তিক সংখ্যা পদ্ধতি সম্পর্কে ব্যাখ্যা করুন। *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 CMPCT 407 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Code
   - A `code` is an agreed set of symbols used to represent information in a form a machine can store and process. In digital systems a code maps each piece of data — a decimal digit, a letter, a control action — onto a fixed pattern of bits.
   ```
   Numeric codes    : BCD, Excess-3, Gray code
   Alphanumeric     : ASCII, EBCDIC, Unicode
   Error-detecting  : parity, Hamming code, CRC
   ```

   Binary code
   - The number is converted `as a whole` into base 2 using place values 2^0, 2^1, 2^2 and so on.
   ```
      (25)10 = (11001)2        5 bits for the whole number
   ```

   BCD code (Binary Coded Decimal, or 8421 code)
   - `Each decimal digit separately` is written as a 4-bit binary group. The digits are never combined.
   ```
      (25)10 -> 2 = 0010 , 5 = 0101
             -> (0010 0101)BCD        8 bits for the same number
   ```
   - Only 0000 to 1001 are valid. The six patterns 1010 to 1111 are `invalid` in BCD.

   Difference between BCD and binary

   | Point | Binary code | BCD code |
   |---|---|---|
   | Conversion | The whole number at once | Each decimal digit separately |
   | Bits used | Fewer — the minimum needed | More — always 4 bits per digit |
   | Example (25) | 11001 (5 bits) | 0010 0101 (8 bits) |
   | Valid patterns | All 16 patterns of 4 bits | Only 0000-1001; 1010-1111 invalid |
   | Efficiency | Efficient, no waste | Wasteful — 6 of 16 patterns unused |
   | Arithmetic | Simple, direct | Needs correction (add 6 when a group exceeds 9) |
   | Decimal display | Needs a conversion step | Direct — each group drives one digit |
   | Used in | Computer internal arithmetic | Calculators, digital clocks, meters, seven-segment displays |

   Ternary (base-3) number system
   - A number system with `base 3`, using only the digits `0, 1 and 2`. Each position carries a weight that is a power of 3.
   ```
   Place values :  ... 3^3   3^2   3^1   3^0
                        27     9     3     1
   ```
   - Example — convert (201)3 to decimal:
   ```
      2×9 + 0×3 + 1×1 = 18 + 0 + 1 = 19
   ```
   - Example — convert (19)10 to ternary, by repeated division by 3:
   ```
      19 / 3 = 6  remainder 1
       6 / 3 = 2  remainder 0
       2 / 3 = 0  remainder 2

      (19)10 = (201)3
   ```
   - `Balanced ternary` uses the digits -1, 0 and +1 and can represent negative numbers without a separate sign bit. The Soviet computer `Setun` (1958) used it.
   - Ternary is not used in practice because a transistor has two natural clean states, on and off. A third distinct level would need tighter voltage margins and would lose the noise immunity that makes binary reliable.

   সংখ্যা পদ্ধতিগুলো একসঙ্গে
   ![Binary, octal, decimal and hexadecimal number systems compared, with their bases and digit sets](images/number-system-gfg.webp)

   ***BCD**-তে প্রতিটি দশমিক অঙ্ককে আলাদা করে ৪ বিটে লেখা হয় (৯ = 1001), আর বিশুদ্ধ **Binary**-তে পুরো সংখ্যাটিকে একবারে বাইনারিতে রূপান্তর করা হয় — এখানেই দুটির মূল পার্থক্য। (Diagram: GeeksforGeeks, "Number System and Base Conversions".)*

## 5. (9\text{D.AB}6)_{16} ও (306.51)_{10} যোগ করুন এবং ফলাফল বাইনারীতে প্রকাশ করুন। (110101) কোন সংখ্যা পদ্ধতির সংখ্যা হতে পারে বলে মনে করেন? *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 CMPCT 407 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Part 1 — the addition

   Step 1 — convert (9D.AB6)16 to decimal
   ```
   Integer part :  9×16 + 13×1        = 144 + 13   = 157
   Fraction     :  A/16 + B/256 + 6/4096
                = 10/16 + 11/256 + 6/4096
                = 0.625 + 0.04296875 + 0.00146484375
                = 0.66943359375

      (9D.AB6)16 = 157.66943359375
   ```

   Step 2 — add the decimal number
   ```
        157.66943359375
      + 306.51
      ------------------
        464.17943359375
   ```

   Step 3 — express the result in binary

   Integer part 464, by repeated division by 2
   ```
      464 / 2 = 232  r 0        (LSB)
      232 / 2 = 116  r 0
      116 / 2 =  58  r 0
       58 / 2 =  29  r 0
       29 / 2 =  14  r 1
       14 / 2 =   7  r 0
        7 / 2 =   3  r 1
        3 / 2 =   1  r 1
        1 / 2 =   0  r 1        (MSB)

      (464)10 = (111010000)2
   ```
   Check: 256 + 128 + 64 + 16 = 464

   Fraction 0.17943359375, by repeated multiplication by 2
   ```
      0.17943359375 × 2 = 0.3588671875  -> 0
      0.3588671875  × 2 = 0.717734375   -> 0
      0.717734375   × 2 = 1.43546875    -> 1
      0.43546875    × 2 = 0.8709375     -> 0
      0.8709375     × 2 = 1.741875      -> 1
      0.741875      × 2 = 1.48375       -> 1
      0.48375       × 2 = 0.9675        -> 0
      0.9675        × 2 = 1.935         -> 1
      0.935         × 2 = 1.87          -> 1
      0.87          × 2 = 1.74          -> 1
   ```
   - The fraction does `not` terminate, because 0.51 in decimal is not an exact binary fraction. Taking 10 bits:
   ```
      0.17943359375 ~= (0.0010110111...)2
   ```

   Result
   ```
      (9D.AB6)16 + (306.51)10 = (464.17943359375)10
                              ~= (111010000.0010110111...)2
   ```

   Part 2 — which number system can (110101) belong to?
   - The number uses only the digits `0 and 1`.
   - Every number system with a base of `2 or more` contains the digits 0 and 1. So (110101) is a valid number in `binary, ternary, octal, decimal, hexadecimal` — in fact in any base >= 2.
   - Its value, however, differs in each:
   ```
      (110101)2  = 53
      (110101)8  = 36929
      (110101)10 = 110101
      (110101)16 = 1114369
   ```
   - In practice it is read as `binary`, because a string of only 0s and 1s in a digital-logic context means base 2. The safe exam answer is: any base greater than or equal to 2, most commonly binary.

## 6. Convert Decimal to Octal (423)_{10} and Decimal to Hexadecimal (3000)_{10}. *[BPDB Assistant Engineer (CSE) 10.05.2024 CMPCT 392 (ET: BUET)]*

Answer: Part 1 — (423)10 to octal
   - Divide repeatedly by 8 and read the remainders upward.
   ```
      423 / 8 = 52   remainder 7     (LSD)
       52 / 8 =  6   remainder 4
        6 / 8 =  0   remainder 6     (MSD)

      (423)10 = (647)8
   ```
   Check: 6×64 + 4×8 + 7 = 384 + 32 + 7 = 423

   Part 2 — (3000)10 to hexadecimal
   - Divide repeatedly by 16 and read the remainders upward.
   ```
      3000 / 16 = 187   remainder  8     (LSD)
       187 / 16 =  11   remainder 11 = B
        11 / 16 =   0   remainder 11 = B  (MSD)

      (3000)10 = (BB8)16
   ```
   Check: 11×256 + 11×16 + 8 = 2816 + 176 + 8 = 3000

   Hex digit reference
   ```
      10 = A    11 = B    12 = C    13 = D    14 = E    15 = F
   ```

   Cross-check through binary
   ```
      (BB8)16 = 1011 1011 1000
              = 101110111000 (2)

      regroup in threes from the right : 101 110 111 000
                                        =  5   6   7   0
      so (3000)10 = (5670)8

      verify : 5×512 + 6×64 + 7×8 + 0 = 2560 + 384 + 56 = 3000   correct
   ```

   - Points to note: the divide-and-remainder method works for any base — divide by the target base and read the remainders from last to first. The last remainder is always the most significant digit.

## 7. $(\text{CDAB})_{16}$ কে অক্টাল এ রূপান্তর কর। *[BTCL - Junior Assistant Manager ( Technical) 05.04.2024 CMPCT 381 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) Hexadecimal and octal both map directly onto binary, so the shortest route is `hex -> binary -> octal`.

   Step 1 — each hex digit becomes 4 bits
   ```
      C = 1100      D = 1101      A = 1010      B = 1011

      (CDAB)16 = (1100 1101 1010 1011)2
               = (1100110110101011)2
   ```

   Step 2 — regroup the same bits in threes, from the RIGHT
   ```
      1100110110101011

      split from the right :  1 100 110 110 101 011
      pad the left group   :  001 100 110 110 101 011
   ```

   Step 3 — each group of 3 bits becomes one octal digit
   ```
      001 = 1
      100 = 4
      110 = 6
      110 = 6
      101 = 5
      011 = 3
   ```
   ```
      (CDAB)16 = (146653)8
   ```

   Verification through decimal
   ```
   (CDAB)16 = 12×16^3 + 13×16^2 + 10×16^1 + 11×16^0
            = 12×4096 + 13×256 + 10×16 + 11
            = 49152 + 3328 + 160 + 11
            = 52651

   (146653)8 = 1×8^5 + 4×8^4 + 6×8^3 + 6×8^2 + 5×8 + 3
             = 32768 + 16384 + 3072 + 384 + 40 + 3
             = 52651        correct
   ```

   - Points to note: never convert hex to octal through decimal in an exam — binary is far faster and there is no chance of an arithmetic slip. Remember `4 bits per hex digit` and `3 bits per octal digit`, and always group from the right, padding on the left.

## 8. Convert: (1741)_{10} = (?)_{16} *[DESCO Assistant Engineer (CSE) 10.09.2022 CMPCT 701 (ET: BUET)]*

Answer: Divide the decimal number repeatedly by 16 and read the remainders from bottom to top.
   ```
      1741 / 16 = 108   remainder 13 = D    (LSD)
       108 / 16 =   6   remainder 12 = C
         6 / 16 =   0   remainder  6 = 6    (MSD)

   Reading the remainders upward:
   ```
   ```
      (1741)10 = (6CD)16
   ```

   Hex digit reference
   ```
      10 = A    11 = B    12 = C    13 = D    14 = E    15 = F
   ```

   Verification by place value
   ```
      (6CD)16 = 6×16^2 + 12×16^1 + 13×16^0
              = 6×256  + 12×16   + 13
              = 1536   + 192     + 13
              = 1741        correct
   ```

   Cross-check through binary
   ```
      6 = 0110    C = 1100    D = 1101

      (6CD)16 = (0110 1100 1101)2 = (11011001101)2

      place values : 1024 + 512 + 0 + 128 + 64 + 0 + 0 + 8 + 4 + 0 + 1
                   = 1741        correct
   ```

   - Points to note: always read the remainders `upward` — the last remainder is the most significant digit. Any remainder from 10 to 15 must be written as a letter A to F, which is the most common mistake in this conversion.

## 9. Explain Binary digits, logical levels and digital waveforms using timing diagram. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 665 (ET: N/A)]*

Answer: Binary digits
   - A `binary digit` or `bit` is the smallest unit of digital information. It has only two possible values, `0` and `1`.
   - Two values are used because a transistor has two clean natural states — fully off and fully on — so the circuit stays simple and highly noise-immune.
   - Groups of bits carry larger meaning: 4 bits = a nibble, 8 bits = a byte, and n bits can represent 2^n different values.

   Logic levels
   - A bit is represented by a `voltage level`. Since no real circuit gives an exact voltage, each logic value is assigned a `range`, with a forbidden band between them.
   ```
      +5.0 V ---------------------------
             |   logic 1 (HIGH) range  |      VOH min = 2.4 V
      +2.0 V ---------------------------      VIH min = 2.0 V
             |     forbidden band      |      (indeterminate)
      +0.8 V ---------------------------      VIL max = 0.8 V
             |   logic 0 (LOW) range   |      VOL max = 0.4 V
       0.0 V ---------------------------
   ```
   - The gap between the output levels a gate produces and the input levels the next gate accepts is the `noise margin`. It is why a small amount of noise or voltage droop never changes the value.
   - `Positive logic` means HIGH = 1 and LOW = 0; `negative logic` is the reverse. Positive logic is the normal convention.

   Digital waveform
   - A `digital waveform` is a voltage that switches between the two levels over time. A real waveform is not a perfect square — it has a finite rise and fall time.
   ```
           <-- tr -->                <-- tf -->
      5V   .-------------------------.
           |                         |
           |                         |
           |                         |
      0V --'                         '-------------
           |<--- pulse width (tw) --->|
           |<--------- period T --------------->|
   ```
   ```
      tr = rise time    (10% to 90% of the amplitude)
      tf = fall time    (90% down to 10%)
      tw = pulse width
      T  = period,   f = 1/T = frequency
      duty cycle = (tw / T) × 100 %
   ```

   Timing diagram
   - A `timing diagram` shows several signals on the same time axis, so the relationship between them can be read directly. This is how digital circuits are analysed and debugged.
   ```
      CLK   __|‾‾|__|‾‾|__|‾‾|__|‾‾|__|‾‾|__

      A     _____|‾‾‾‾‾‾‾‾‾‾‾|_____________

      B     _________|‾‾‾‾‾‾‾‾‾‾‾|_________

      AND   _________|‾‾‾‾‾‾‾|_____________
            (A . B is HIGH only where both are HIGH)

      OR    _____|‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾|_________
   ```
   - Reading it: the AND output is high only during the overlap of A and B; the OR output is high whenever either is high. The clock at the top sets the instants at which flip-flops sample their inputs.
   - Timing diagrams also reveal `propagation delay` — the output edge appears slightly after the input edge — and `setup and hold` violations, which are the usual cause of unreliable sequential circuits.

## 10. Number Conversion: (i) (4673)_8 = (?)_{16} (ii) (7491)_{10} = (?)_{16} *[CAAB Assistant Programmer (AP) 2022 CMPCT 725 (ET: N/A)]*

Answer: (i) (4673)8 = (?)16
    - Octal and hex both map onto binary, so go through binary. Never through decimal.
    ```
    Step 1 : each octal digit -> 3 bits
       4 = 100    6 = 110    7 = 111    3 = 011

       (4673)8 = (100 110 111 011)2 = (100110111011)2

    Step 2 : regroup the same bits in fours, from the RIGHT
       1001 1011 1011

    Step 3 : each group of 4 bits -> one hex digit
       1001 = 9      1011 = B      1011 = B
    ```
    ```
       (4673)8 = (9BB)16
    ```
    Check through decimal
    ```
       (4673)8 = 4×512 + 6×64 + 7×8 + 3 = 2048 + 384 + 56 + 3 = 2491
       (9BB)16 = 9×256 + 11×16 + 11     = 2304 + 176 + 11     = 2491    correct
    ```

    (ii) (7491)10 = (?)16
    - Divide repeatedly by 16 and read the remainders upward.
    ```
       7491 / 16 = 468   remainder  3        (LSD)
        468 / 16 =  29   remainder  4
         29 / 16 =   1   remainder 13 = D
          1 / 16 =   0   remainder  1        (MSD)
    ```
    ```
       (7491)10 = (1D43)16
    ```
    Check
    ```
       (1D43)16 = 1×4096 + 13×256 + 4×16 + 3
                = 4096 + 3328 + 64 + 3
                = 7491        correct
    ```

    Hex digit reference
    ```
       10 = A    11 = B    12 = C    13 = D    14 = E    15 = F
    ```

    - Points to note: octal-to-hex and hex-to-octal always go through binary — 3 bits per octal digit, 4 bits per hex digit — and the grouping is always done from the right, padding zeros on the left.

## 11. (b) Convert the following Octal number into Decimal and Hexadecimal: (651)_8 *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 891 (ET: N/A)]*

Answer: Octal to decimal — multiply each digit by its place value
    ```
       (651)8 = 6×8^2 + 5×8^1 + 1×8^0
              = 6×64  + 5×8   + 1×1
              = 384   + 40    + 1
              = 425
    ```
    ```
       (651)8 = (425)10
    ```

    Octal to hexadecimal — go through binary, never through decimal
    ```
    Step 1 : each octal digit -> 3 bits
       6 = 110    5 = 101    1 = 001

       (651)8 = (110 101 001)2 = (110101001)2

    Step 2 : regroup the same bits in fours, from the RIGHT
       1 1010 1001
       pad the left group :  0001 1010 1001

    Step 3 : each group of 4 bits -> one hex digit
       0001 = 1     1010 = A     1001 = 9
    ```
    ```
       (651)8 = (1A9)16
    ```

    Verification
    ```
       (1A9)16 = 1×256 + 10×16 + 9
               = 256 + 160 + 9
               = 425        matches the decimal answer
    ```

    Alternative check — decimal to hex by division
    ```
       425 / 16 = 26   remainder  9        (LSD)
        26 / 16 =  1   remainder 10 = A
         1 / 16 =  0   remainder  1        (MSD)

       -> (1A9)16     correct
    ```

    - Points to note: `3 bits per octal digit`, `4 bits per hex digit`, and grouping is always done from the right with zero padding on the left.

## 12. Computer এর Binary পদ্ধতি কোন সংখ্যার উপর প্রতিষ্ঠিত? *[BPSC Computer Operator 2021 CMPCT 781 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The binary system of a computer is based on the number `2`.

    - `Base (radix) = 2`, so only two digits exist: `0 and 1`. Each digit is called a `bit`.
    - The place value of each position is a power of 2:
    ```
       Place :  2^5  2^4  2^3  2^2  2^1  2^0
       Value :   32   16    8    4    2    1

       (110101)2 = 32 + 16 + 0 + 4 + 0 + 1 = 53
    ```

    Why 2 and not some other base
    - A transistor has two clean natural states — fully `off` (0 V) and fully `on` (+5 V or +3.3 V). Representing exactly two values therefore needs no extra circuitry.
    - The wide gap between the two voltage ranges gives strong `noise immunity`; a small disturbance cannot change a 0 into a 1.
    - `Boolean algebra`, which works on exactly two values, applies directly, so circuits can be designed and simplified mathematically with truth tables and K-maps.
    - Storage devices are naturally two-state: charge present or absent, magnetised north or south, pit or land.

    - Related bases: `octal` is base 8 and `hexadecimal` is base 16. Both are used as a short way of writing binary, since 8 = 2^3 and 16 = 2^4, so each octal digit is 3 bits and each hex digit is 4 bits.

## 13. BCD code – এ কতগুলি বিট থাকে? *[DMLC Assistant Teacher (ICT) 2021 CMPCT 826 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A BCD code uses `4 bits` for each decimal digit.

    - `BCD` stands for Binary Coded Decimal. Each decimal digit from 0 to 9 is written separately as a 4-bit group. Four bits are needed because 3 bits give only 8 combinations, while 10 digits must be represented.
    ```
       0 = 0000     5 = 0101
       1 = 0001     6 = 0110
       2 = 0010     7 = 0111
       3 = 0011     8 = 1000
       4 = 0100     9 = 1001
    ```
    - The place values inside each group are 8, 4, 2, 1, which is why BCD is also called the `8421 code`.

    Example
    ```
       (25)10  ->  2 = 0010 ,  5 = 0101
                     ->  (0010 0101)BCD
    ```

    Points to note
    - Only `0000 to 1001` are valid. The six patterns `1010 to 1111` are `invalid` in BCD, so 6 of the 16 combinations are wasted — BCD is less efficient than pure binary.
    - Pure binary would write 25 as `11001`, using 5 bits, while BCD needs 8.
    - BCD is used where the number has to be `displayed` as decimal — calculators, digital clocks, electricity meters and seven-segment displays — because each 4-bit group drives one digit directly with no conversion.
    - BCD addition needs a correction: if a group's sum exceeds 9, `0110` (decimal 6) is added to it.

## 14. Binary Number system এর Base কত? *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 CMPCT 943 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The base (radix) of the binary number system is `2`.

    - Because the base is 2, only two digits exist: `0 and 1`. Each digit is called a `bit`.
    - Each position carries a place value that is a power of 2:
    ```
       Place :  2^5  2^4  2^3  2^2  2^1  2^0
       Value :   32   16    8    4    2    1

       (110101)2 = 32 + 16 + 0 + 4 + 0 + 1 = (53)10
    ```

    Bases of the four common number systems
    ```
       Binary       : base 2      digits 0-1
       Octal        : base 8      digits 0-7
       Decimal      : base 10     digits 0-9
       Hexadecimal  : base 16     digits 0-9, A-F
    ```

    - Binary is used in computers because a transistor has two clean natural states, off and on, which gives simple circuits and strong noise immunity.
    - Octal and hexadecimal are shorthand for binary, since 8 = 2^3 and 16 = 2^4 — one octal digit is exactly 3 bits and one hex digit exactly 4 bits.

## 15. (i) (1\text{AC})_{16} = (?)_{2}\text{ and }(?)_{10} *[DPDC ( Technical part) Junior Assistant Manager (ICT) 2020 CMPCT 974 (ET: BUET)]*

Answer: Part 1 — (1AC)16 to binary
    - Each hexadecimal digit becomes exactly 4 bits.
    ```
       1 = 0001      A = 1010      C = 1100

       (1AC)16 = (0001 1010 1100)2
    ```
    ```
       (1AC)16 = (110101100)2        (leading zeros dropped)
    ```

    Part 2 — (1AC)16 to decimal
    ```
       (1AC)16 = 1×16^2 + 10×16^1 + 12×16^0
               = 1×256  + 10×16   + 12×1
               = 256    + 160     + 12
               = 428
    ```
    ```
       (1AC)16 = (428)10
    ```

    Hex digit reference
    ```
       10 = A    11 = B    12 = C    13 = D    14 = E    15 = F
    ```

    Verification of the binary answer
    ```
       1 1 0 1 0 1 1 0 0
       256 + 128 + 0 + 32 + 0 + 8 + 4 + 0 + 0 = 428      correct
    ```

    Bonus — the same value in octal
    ```
       Regroup the bits in threes from the right :  110 101 100
                                                  =  6   5   4

       (1AC)16 = (654)8
       check : 6×64 + 5×8 + 4 = 384 + 40 + 4 = 428      correct
    ```

    - Points to note: hex to binary is a direct digit-by-digit substitution of 4 bits, which is why hexadecimal is used as a compact way of writing long binary strings — one hex digit replaces four bits with no arithmetic at all.

## 16. (ii) What is the Excess-3 code of 1010? *[DPDC ( Technical part) Junior Assistant Manager (ICT) 2020 CMPCT 974 (ET: BUET)]*

Answer: `Excess-3` code, also written XS-3, is a code in which the value `3` is added before the number is written in binary. It is a self-complementing code, which is why it was used in early decimal arithmetic circuits.
    ```
       Excess-3 = Binary value + 3
    ```

    Applying it to 1010
    ```
    Step 1 : find the value of 1010
       (1010)2 = 8 + 0 + 2 + 0 = (10)10

    Step 2 : add 3
       10 + 3 = 13

    Step 3 : write 13 in binary
       (13)10 = (1101)2
    ```
    ```
       Excess-3 of 1010 = (1101)2
    ```

    Direct binary addition — the same result
    ```
         1 0 1 0        (the given number)
       + 0 0 1 1        (add 3)
       -----------
         1 1 0 1
    ```

    If 1010 is read as two decimal digits 1 and 0
    - Excess-3 is normally defined per decimal digit, so this reading is also worth showing:
    ```
       digit 1 :  1 + 3 = 4  = 0100
       digit 0 :  0 + 3 = 3  = 0011

       -> (0100 0011)XS-3
    ```
    - Note that `1010` is not a valid `BCD` group, because BCD allows only 0000 to 1001. So the first reading — treat 1010 as the binary value 10 and add 3 — is the one the question expects.

    Excess-3 table for the decimal digits
    ```
       Decimal  BCD     Excess-3
          0     0000     0011
          1     0001     0100
          2     0010     0101
          3     0011     0110
          4     0100     0111
          5     0101     1000
          6     0110     1001
          7     0111     1010
          8     1000     1011
          9     1001     1100
    ```

    - Why it is called self-complementing: the 1's complement of the Excess-3 code of a digit is the Excess-3 code of its 9's complement. For example 4 is 0111; inverting gives 1000, which is Excess-3 for 5, and 9 - 4 = 5. This makes subtraction by complement very easy in hardware.

## 17. There are different number systems. i. Convert (10010.101)_2 = (?)_{10} ii. (543)_{10} = (?)_{16} *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 989 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

Answer: i. (10010.101)2 = (?)10
    - Multiply each bit by its place value. Places to the left of the point are 2^0, 2^1, 2^2 …; to the right they are 2^-1, 2^-2, 2^-3 …
    ```
       Bit    :   1     0     0     1     0  .   1      0      1
       Place  :  2^4   2^3   2^2   2^1   2^0 .  2^-1   2^-2   2^-3
       Value  :  16     8     4     2     1  .  0.5    0.25   0.125

    Integer part  : 16 + 0 + 0 + 2 + 0        = 18
    Fraction part : 0.5 + 0 + 0.125           = 0.625
    ```
    ```
       (10010.101)2 = (18.625)10
    ```

    ii. (543)10 = (?)16
    - Divide repeatedly by 16 and read the remainders upward.
    ```
       543 / 16 = 33   remainder 15 = F     (LSD)
        33 / 16 =  2   remainder  1
         2 / 16 =  0   remainder  2         (MSD)
    ```
    ```
       (543)10 = (21F)16
    ```
    Check
    ```
       (21F)16 = 2×256 + 1×16 + 15
               = 512 + 16 + 15
               = 543        correct
    ```

    Hex digit reference
    ```
       10 = A    11 = B    12 = C    13 = D    14 = E    15 = F
    ```

    Cross-check of (543)10 through binary
    ```
       (543)10 = (10 0001 1111)2

       regroup in fours from the right : 0010 0001 1111
                                       =   2    1    F        correct
    ```

    - Points to note: for the `integer` part of a decimal number, divide by the base and read the remainders `upward`. For the `fraction` part, multiply by the base and read the carries `downward` — the two halves use opposite methods, which is the most common source of error.

## 18. Convert (343)_{10} to binary and Hexadecimal. *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1034 (ET: BUET)]*

Answer: Part 1 — (343)10 to binary
    - Divide repeatedly by 2 and read the remainders from bottom to top.
    ```
       343 / 2 = 171   remainder 1     (LSB)
       171 / 2 =  85   remainder 1
        85 / 2 =  42   remainder 1
        42 / 2 =  21   remainder 0
        21 / 2 =  10   remainder 1
        10 / 2 =   5   remainder 0
         5 / 2 =   2   remainder 1
         2 / 2 =   1   remainder 0
         1 / 2 =   0   remainder 1     (MSB)
    ```
    ```
       (343)10 = (101010111)2
    ```
    Check: 256 + 0 + 64 + 0 + 16 + 0 + 4 + 2 + 1 = 343

    Part 2 — (343)10 to hexadecimal
    - Method A: divide repeatedly by 16.
    ```
       343 / 16 = 21   remainder  7        (LSD)
        21 / 16 =  1   remainder  5
         1 / 16 =  0   remainder  1        (MSD)
    ```
    ```
       (343)10 = (157)16
    ```
    - Method B (faster, from the binary answer): group the bits in fours from the right.
    ```
       101010111  ->  1 0101 0111  ->  0001 0101 0111
                                         1    5    7

       -> (157)16        same answer
    ```
    Check
    ```
       (157)16 = 1×256 + 5×16 + 7 = 256 + 80 + 7 = 343      correct
    ```

    - Points to note: once the binary form is known, the hexadecimal form needs no further arithmetic — just regroup the bits in fours from the right, padding zeros on the left. The same bits regrouped in threes give the octal form, `(527)8`.

## 19. (1111001101011)_2 কে অক্টাল ও হেক্সাডেসিম্যালে রূপান্তর করুন। *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1038 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) Binary converts to octal and hexadecimal by simple grouping — no arithmetic is needed.

    Part 1 — binary to octal (group the bits in `threes` from the right)
    ```
       1111001101011

       split from the right :  1 111 001 101 011
       pad the left group   :  001 111 001 101 011

       001 = 1
       111 = 7
       001 = 1
       101 = 5
       011 = 3
    ```
    ```
       (1111001101011)2 = (17153)8
    ```

    Part 2 — binary to hexadecimal (group the same bits in `fours` from the right)
    ```
       1111001101011

       split from the right :  1 1110 0110 1011
       pad the left group   :  0001 1110 0110 1011

       0001 = 1
       1110 = E
       0110 = 6
       1011 = B
    ```
    ```
       (1111001101011)2 = (1E6B)16
    ```

    Verification through decimal
    ```
    Binary  : 4096 + 2048 + 1024 + 512 + 0 + 0 + 32 + 16 + 0 + 8 + 0 + 2 + 1 = 7787

    Octal   : (17153)8 = 1×4096 + 7×512 + 1×64 + 5×8 + 3
                       = 4096 + 3584 + 64 + 40 + 3 = 7787        correct

    Hex     : (1E6B)16 = 1×4096 + 14×256 + 6×16 + 11
                       = 4096 + 3584 + 96 + 11 = 7787            correct
    ```

    - Points to note: grouping is always done `from the right`, and any short group on the left is padded with zeros. Padding on the wrong side is the commonest mistake in this conversion.

## 20. (ক) Parity bit কী? $(17.625)_{10}$ কে বাইনারি এবং $(\text{AB.C})_{16}$ কে দশমিক সংখ্যায় প্রকাশ করুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1071 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Parity bit
    - A `parity bit` is one extra bit added to a group of data bits so that the total number of 1s becomes even or odd. It is the simplest form of error detection.
    ```
    Even parity : the parity bit makes the total number of 1s EVEN
    Odd  parity : the parity bit makes the total number of 1s ODD
    ```
    ```
    Data 1011001  has four 1s

       Even parity ->  parity bit 0  ->  transmitted as 1011001 0
       Odd  parity ->  parity bit 1  ->  transmitted as 1011001 1
    ```
    - The receiver counts the 1s. If the count does not match the agreed scheme, an error has occurred.
    - It is generated by XOR-ing all the data bits, so the hardware is only a chain of XOR gates.
    - Limitation: it detects any `odd` number of bit errors but misses an `even` number, and it cannot correct anything. For stronger protection, CRC or Hamming code is used.

    Part 2 — (17.625)10 to binary

    Integer part 17, by repeated division by 2
    ```
       17 / 2 = 8   remainder 1     (LSB)
        8 / 2 = 4   remainder 0
        4 / 2 = 2   remainder 0
        2 / 2 = 1   remainder 0
        1 / 2 = 0   remainder 1     (MSB)

       (17)10 = (10001)2
    ```

    Fraction part 0.625, by repeated multiplication by 2
    ```
       0.625 × 2 = 1.25   -> 1   (keep 0.25)
       0.25  × 2 = 0.5    -> 0   (keep 0.5)
       0.5   × 2 = 1.0    -> 1   (remainder 0, stop)

       0.625 = (0.101)2
    ```
    ```
       (17.625)10 = (10001.101)2
    ```

    Part 3 — (AB.C)16 to decimal
    ```
    Integer part :  A×16 + B×1
                 = 10×16 + 11×1
                 = 160 + 11 = 171

    Fraction part:  C/16 = 12/16 = 0.75
    ```
    ```
       (AB.C)16 = (171.75)10
    ```

    - Points to note: the `integer` part is converted by dividing and reading the remainders `upward`; the `fraction` part by multiplying and reading the carries `downward`. Mixing the two directions is the usual mistake.

## 21. (খ) $(3\text{D}.4\text{C})_{16}$ এবং $(514.6)_8$ কে বাইনারি সংখ্যায় পরিবর্তন করে যোগ এবং যোগফল হেক্সাডেসিমালে প্রকাশ করুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1071-1072 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Step 1 — (3D.4C)16 to binary
    - Each hex digit becomes 4 bits, on both sides of the point.
    ```
       3 = 0011    D = 1101    .    4 = 0100    C = 1100

       (3D.4C)16 = (00111101 . 01001100)2
                 = (111101.010011)2        (drop leading and trailing zeros)
    ```

    Step 2 — (514.6)8 to binary
    - Each octal digit becomes 3 bits.
    ```
       5 = 101    1 = 001    4 = 100    .    6 = 110

       (514.6)8 = (101001100 . 110)2
    ```

    Step 3 — add the two binary numbers
    - Align the binary points first.
    ```
           101001100.110000
       +      111101.010011
       ----------------------
           110001010.000011
    ```
    - Column by column, using 1+1 = 0 carry 1:
    ```
       fraction : .110000 + .010011 = .000011  with a carry of 1 into the integer part
       integer  : 101001100 + 111101 + 1 = 110001010
    ```

    Step 4 — express the sum in hexadecimal
    ```
    Integer part, group in fours from the point going LEFT:
       1 1000 1010  ->  0001 1000 1010  ->  1  8  A

    Fraction part, group in fours from the point going RIGHT:
       0000 11      ->  0000 1100        ->  0  C
    ```
    ```
       Sum = (110001010.000011)2 = (18A.0C)16
    ```

    Verification through decimal
    ```
       (3D.4C)16  = 61 + 4/16 + 12/256 = 61 + 0.25 + 0.046875 = 61.296875
       (514.6)8   = 332 + 6/8          = 332.75
       ---------------------------------------------------------------
       Sum        = 394.046875

       (18A.0C)16 = 1×256 + 8×16 + 10 + 0/16 + 12/256
                  = 256 + 128 + 10 + 0.046875
                  = 394.046875        correct
    ```

    - Points to note: on the `fraction` side, grouping starts at the binary point and moves `right`, padding zeros on the right. On the integer side it moves `left`, padding on the left. Getting the padding direction wrong is the usual error in fractional conversions.

## 22. (b) Solve the problem: $3.5_{10} + 2.4_8 + 1A.7_{16} = (?)_{16}$ *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1132-1134 (ET: N/A)]*

Answer: Convert every term to decimal, add, then convert the total to hexadecimal.

    Step 1 — convert each term to decimal
    ```
    (a) 3.5 is already decimal
           3.5(10) = 3.5

    (b) (2.4)8 = 2×8^0 + 4×8^-1
               = 2 + 4/8
               = 2 + 0.5
               = 2.5

    (c) (1A.7)16 = 1×16^1 + 10×16^0 + 7×16^-1
                 = 16 + 10 + 7/16
                 = 26 + 0.4375
                 = 26.4375
    ```

    Step 2 — add
    ```
          3.5000
          2.5000
       + 26.4375
       ----------
         32.4375
    ```

    Step 3 — convert 32.4375 to hexadecimal

    Integer part 32, by repeated division by 16
    ```
       32 / 16 = 2   remainder 0     (LSD)
        2 / 16 = 0   remainder 2     (MSD)

       (32)10 = (20)16
    ```

    Fraction part 0.4375, by repeated multiplication by 16
    ```
       0.4375 × 16 = 7.0   ->  digit 7 , remainder 0 , stop

       0.4375 = (0.7)16
    ```

    Answer
    ```
       3.5(10) + 2.4(8) + 1A.7(16) = (20.7)16
    ```

    Verification
    ```
       (20.7)16 = 2×16 + 0 + 7/16
                = 32 + 0.4375
                = 32.4375        correct
    ```

    - Points to note: when bases are mixed, always convert everything to a `common base` first — decimal is the easiest for hand calculation. For the fraction, multiply by the target base and read the `integer carries downward`; for the integer part, divide and read the `remainders upward`.

## 23. $(12345)_{10} = (?)_8$ *[Bangladesh Bank Assistant Programmer 2019 CMPCT 1156 (ET: DU)]*

Answer: Divide the decimal number repeatedly by 8 and read the remainders from bottom to top.
    ```
       12345 / 8 = 1543   remainder 1     (LSD)
        1543 / 8 =  192   remainder 7
         192 / 8 =   24   remainder 0
          24 / 8 =    3   remainder 0
           3 / 8 =    0   remainder 3     (MSD)

    Reading the remainders upward:
    ```
    ```
       (12345)10 = (30071)8
    ```

    Verification by place value
    ```
       (30071)8 = 3×8^4 + 0×8^3 + 0×8^2 + 7×8^1 + 1×8^0
                = 3×4096 + 0 + 0 + 7×8 + 1
                = 12288 + 56 + 1
                = 12345        correct
    ```

    Cross-check through binary
    ```
       3 = 011    0 = 000    0 = 000    7 = 111    1 = 001

       (30071)8 = (011 000 000 111 001)2 = (11000000111001)2

       regroup in fours from the right : 0011 0000 0011 1001
                                       =   3    0    3    9

       so (12345)10 = (3039)16
       check : 3×4096 + 0 + 3×16 + 9 = 12288 + 48 + 9 = 12345      correct
    ```

    - Points to note: the last remainder is always the most significant digit, so the remainders must be read `upward`. The same divide-and-remainder method works for any target base — divide by 2 for binary, 8 for octal, 16 for hexadecimal.

## 24. Convert $(2345)_{10}$ to Hexadecimal and $(\text{ABCD})_{16}$ to octal number. *[ICT Ministry Assistant Programmer 2017 CMPCT 1240 (ET: N/A)]*

Answer: Part 1 — (2345)10 to hexadecimal
    - Divide repeatedly by 16 and read the remainders upward.
    ```
       2345 / 16 = 146   remainder  9        (LSD)
        146 / 16 =   9   remainder  2
          9 / 16 =   0   remainder  9        (MSD)
    ```
    ```
       (2345)10 = (929)16
    ```
    Check
    ```
       (929)16 = 9×256 + 2×16 + 9
               = 2304 + 32 + 9
               = 2345        correct
    ```

    Part 2 — (ABCD)16 to octal
    - Go through binary: 4 bits per hex digit, then regroup in threes.
    ```
    Step 1 : each hex digit -> 4 bits
       A = 1010    B = 1011    C = 1100    D = 1101

       (ABCD)16 = (1010 1011 1100 1101)2 = (1010101111001101)2

    Step 2 : regroup the same bits in THREES, from the RIGHT
       1 010 101 111 001 101
       pad the left group :  001 010 101 111 001 101

    Step 3 : each group of 3 bits -> one octal digit
       001 = 1
       010 = 2
       101 = 5
       111 = 7
       001 = 1
       101 = 5
    ```
    ```
       (ABCD)16 = (125715)8
    ```

    Verification through decimal
    ```
       (ABCD)16  = 10×4096 + 11×256 + 12×16 + 13
                 = 40960 + 2816 + 192 + 13 = 43981

       (125715)8 = 1×32768 + 2×4096 + 5×512 + 7×64 + 1×8 + 5
                 = 32768 + 8192 + 2560 + 448 + 8 + 5 = 43981      correct
    ```

    Hex digit reference
    ```
       10 = A    11 = B    12 = C    13 = D    14 = E    15 = F
    ```

    - Points to note: decimal conversions need division; hex-octal conversions need only regrouping of bits. Always group from the right and pad zeros on the left.

## 25. a) Describe the binary and hexadecimal numbering methods with numerical examples. *[Ministry of Finance Programmer 2013 CMPCT 1269 (ET: N/A)]*

Answer: Binary number system
    - `Base 2`, using only the digits `0 and 1`. Each digit is called a `bit`.
    - Each position carries a place value that is a power of 2.
    ```
       Place :  2^7  2^6  2^5  2^4  2^3  2^2  2^1  2^0
       Value :  128   64   32   16    8    4    2    1
    ```
    - Example — binary to decimal:
    ```
       (110101)2 = 32 + 16 + 0 + 4 + 0 + 1 = (53)10
    ```
    - Example — decimal to binary, by repeated division by 2:
    ```
       53 / 2 = 26  r 1   (LSB)
       26 / 2 = 13  r 0
       13 / 2 =  6  r 1
        6 / 2 =  3  r 0
        3 / 2 =  1  r 1
        1 / 2 =  0  r 1   (MSB)

       (53)10 = (110101)2
    ```
    - Fractions use negative powers: `(0.101)2 = 0.5 + 0.125 = 0.625`.
    - Why it is used: a transistor has two clean states, off and on, so binary circuits are simple and highly noise-immune, and Boolean algebra applies directly.

    Hexadecimal number system
    - `Base 16`, using sixteen digits: `0-9` and then `A-F` for the values 10 to 15.
    ```
       A = 10    B = 11    C = 12    D = 13    E = 14    F = 15

       Place :  16^3   16^2   16^1   16^0
       Value :  4096    256     16      1
    ```
    - Example — hex to decimal:
    ```
       (2A9)16 = 2×256 + 10×16 + 9 = 512 + 160 + 9 = (681)10
    ```
    - Example — decimal to hex, by repeated division by 16:
    ```
       681 / 16 = 42  r  9        (LSD)
        42 / 16 =  2  r 10 = A
         2 / 16 =  0  r  2        (MSD)

       (681)10 = (2A9)16
    ```
    - The important property: `16 = 2^4`, so `one hex digit is exactly four bits`. Conversion to and from binary is pure substitution, with no arithmetic.
    ```
       2 = 0010    A = 1010    9 = 1001

       (2A9)16 = (0010 1010 1001)2
    ```

    Why hexadecimal is used
    - It is a `compact shorthand for binary`. A 32-bit address takes 32 binary digits but only 8 hex digits, so it is far easier to read, write and check by eye.
    - Memory addresses, colour codes (`#FF8000`), MAC addresses, error codes and machine-code dumps are all written in hex for this reason.
    - Unlike decimal, no calculation is needed to move between hex and binary — which is exactly why base 16 was chosen rather than base 10.

   The four number systems
   ![A comparison of the binary, octal, decimal and hexadecimal number systems, showing the base, the digits each one uses and the equivalent values side by side](images/number-system-gfg.webp)

   *Base 2 uses 0–1, base 8 uses 0–7, base 10 uses 0–9, base 16 uses 0–9 and A–F. Because 8 = 2³ and 16 = 2⁴, octal and hex are just binary read in groups of three and four bits — which is why conversion between them needs no division at all. (Diagram: GeeksforGeeks, "Number System and Base Conversions".)*

## 26. b) Why does the computer require number conversion? *[Ministry of Finance Programmer 2013 CMPCT 1270 (ET: N/A)]*
   i. $(11101)_2$ to Decimal number
   ii. $(\text{AB8C})_{16}$ to Decimal number
   iii. $(1101111010)_2$ to Hexadecimal

    Answer: A computer stores and processes everything in `binary`, because a transistor has only two clean states, while people, programs and peripherals work in other bases — conversion bridges them.

    1. `Human I/O is decimal` — a user types/reads decimal, but the CPU only computes in binary, so every input/output is converted.
    2. `Machines cannot work in decimal` — the only reliable electrical representation is two voltage levels, so the internal base must be 2.
    3. `Binary is too long to read` — a 32-bit address is 32 digits long; `hexadecimal` shortens it 4x (and octal 3x), e.g. `1010101111001101...` = `ABCD1234` in hex — used for addresses, MAC addresses, colour codes.
    4. `Hex/octal convert with no arithmetic` — since 16=2^4 and 8=2^3, one hex digit is exactly 4 bits (one octal digit 3 bits), so a programmer can read the bit pattern at a glance — essential for debugging and flag bits.
    5. `Different formats need different codes` — text uses ASCII/Unicode, displays use BCD, encoders use Gray code, negative numbers use 2's complement, reals use IEEE 754 — all conversions from the plain decimal value supplied.
    - Summary: `the machine needs binary, the user needs decimal, the programmer needs hexadecimal` — number conversion lets all three work on the same data.

   Why conversion is needed at all
   ![The binary, octal, decimal and hexadecimal systems shown side by side with their bases and digits](images/number-system-gfg.webp)

   *A computer can only store two voltage levels, so internally everything is binary. Humans count in decimal, and programmers read long binary strings as hex because one hex digit is exactly four bits. Conversion is simply the translation between those three habits. (Diagram: GeeksforGeeks, "Number System and Base Conversions".)*

## 27. 2(a) Convert the numbers (16A.6)<sub>16</sub> and (72.3)<sub>8</sub> in binary format and show their summation in Hexadecimal format. 4 *[46th BCS Computer Science (971) (ET: BPSC)]*

Answer: (16A.6)<sub>16</sub> = (0001 0110 1010.0110)<sub>2</sub>, (72.3)<sub>8</sub> = (111 010.011)<sub>2</sub>, and their sum is (1A4.C)<sub>16</sub>.

Step 1: (16A.6)<sub>16</sub> to binary. Write 4 bits for each hexadecimal digit.
```
   1     6     A    .   6
 0001  0110  1010   .  0110

(16A.6)16 = (101101010.011)2
```

Step 2: (72.3)<sub>8</sub> to binary. Write 3 bits for each octal digit.
```
   7    2   .   3
  111  010  .  011

(72.3)8 = (111010.011)2
```

Step 3: add the two binary numbers. Keep the binary points in one line.
```
    1 0110 1010 . 0110
  + 0 0011 1010 . 0110
  ---------------------
    1 1010 0100 . 1100
```

Step 4: change the sum to hexadecimal. Make groups of 4 bits from the binary point.
```
  0001  1010  0100  .  1100
    1     A     4   .    C
```

Final answer: (16A.6)<sub>16</sub> + (72.3)<sub>8</sub> = (1A4.C)<sub>16</sub>

Check in decimal
```
(16A.6)16 = 1x256 + 6x16 + 10 + 6/16 = 362.375
(72.3)8   = 7x8 + 2 + 3/8            =  58.375
Sum                                  = 420.75
(1A4.C)16 = 1x256 + 10x16 + 4 + 12/16 = 420.75   (matches)
```

Points to note
- In the whole part, add extra zeros on the left. In the fraction part, add them on the right: `.011` becomes `.0110`, which is 6 in hexadecimal, not 3.
- One hexadecimal digit is 4 bits and one octal digit is 3 bits. Do not add the digits before both numbers are in the same base.

## 28. 5(b) Convert the following number numbers into decimal: (i) (101101.11)<sub>2</sub> (ii) (234.5)<sub>8</sub> (iii) (ABCD)<sub>16</sub> 5 marks *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

Answer: (i) `(101101.11)₂ = (45.75)₁₀`, (ii) `(234.5)₈ = (156.625)₁₀`, (iii) `(ABCD)₁₆ = (43981)₁₀`.

Rule: multiply each digit by its place value and add all the results. The place value is a power of the base. The powers are 0, 1, 2, ... to the left of the point and -1, -2, ... to the right of the point.
```
Decimal value = sum of ( digit x base^position )
```

(i) `(101101.11)₂`, base = 2
```
= 1x2^5 + 0x2^4 + 1x2^3 + 1x2^2 + 0x2^1 + 1x2^0 + 1x2^-1 + 1x2^-2
= 32    + 0     + 8     + 4     + 0     + 1     + 0.5    + 0.25
= 45.75
```
Final answer: `(101101.11)₂ = (45.75)₁₀`

(ii) `(234.5)₈`, base = 8
```
= 2x8^2 + 3x8^1 + 4x8^0 + 5x8^-1
= 128   + 24    + 4     + 0.625
= 156.625
```
Final answer: `(234.5)₈ = (156.625)₁₀`

(iii) `(ABCD)₁₆`, base = 16

In hexadecimal, `A = 10`, `B = 11`, `C = 12`, `D = 13`.
```
= 10x16^3   + 11x16^2  + 12x16^1 + 13x16^0
= 10x4096   + 11x256   + 12x16   + 13x1
= 40960     + 2816     + 192     + 13
= 43981
```
Final answer: `(ABCD)₁₆ = (43981)₁₀`

Quick check of (i)
```
Integer part : 45 = 32 + 8 + 4 + 1  -> 101101
Fraction     : 0.75 x 2 = 1.5 -> 1
               0.50 x 2 = 1.0 -> 1  -> .11
```
The number comes back as `101101.11`, so the answer is right.

Points to note
- The first digit to the left of the point has power 0, not 1. This is the most common mistake.
- Digits after the point use negative powers: `2^-1 = 0.5`, `2^-2 = 0.25`, `8^-1 = 0.125`.
- An octal digit can only be 0 to 7, and a binary digit only 0 or 1.

## 29. Convert binary 101011 into decimal. *[BKKB Assistant Programmer 21.08.2026]*

Answer: (101011)₂ = (43)₁₀.

Method: in a binary number each position has a weight that is a power of 2. The rightmost bit has weight 2⁰ = 1, and the weight doubles at each step to the left. Multiply each bit by its weight and add the results.

| Bit | 1 | 0 | 1 | 0 | 1 | 1 |
|---|---|---|---|---|---|---|
| Power of 2 | 2⁵ | 2⁴ | 2³ | 2² | 2¹ | 2⁰ |
| Weight | 32 | 16 | 8 | 4 | 2 | 1 |
| Bit × weight | 32 | 0 | 8 | 0 | 2 | 1 |

```
(101011)2 = 1x32 + 0x16 + 1x8 + 0x4 + 1x2 + 1x1
          = 32 + 0 + 8 + 0 + 2 + 1
          = 43
```

Check by going back (divide 43 by 2 and keep the remainders)
```
43 / 2 = 21  remainder 1   (last bit)
21 / 2 = 10  remainder 1
10 / 2 =  5  remainder 0
 5 / 2 =  2  remainder 1
 2 / 2 =  1  remainder 0
 1 / 2 =  0  remainder 1   (first bit)

Read from bottom to top: 101011   -> correct
```

Points to note
- Only the positions that hold a 1 add to the sum: 32 + 8 + 2 + 1.
- Quick check: if the last bit is 1, the decimal number must be odd. 43 is odd.
- Start the powers from 0 at the right side, not from 1. Starting from 1 doubles the answer (86), which is a common mistake.

## 30. (৭) ( 73.75)10 কে বাইনারী ও হেক্সাডেসিম্যাল প্রকাশ করুন।৫ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

Answer: (Answered in English, as required for IT topics.) `(73.75)10 = (1001001.11)2 = (49.C)16`.

Rule
- Whole part: divide by the new base again and again, and read the remainders from bottom to top.
- Fraction part: multiply by the new base again and again, and read the whole digits from top to bottom.

(i) Decimal to binary

Whole part, 73
```
73 / 2 = 36   remainder 1   ^
36 / 2 = 18   remainder 0   |
18 / 2 =  9   remainder 0   |
 9 / 2 =  4   remainder 1   |  read upwards
 4 / 2 =  2   remainder 0   |
 2 / 2 =  1   remainder 0   |
 1 / 2 =  0   remainder 1   |

73 = (1001001)2
```

Fraction part, 0.75
```
0.75 x 2 = 1.50   ->  1   |
0.50 x 2 = 1.00   ->  1   v  read downwards

0.75 = (.11)2
```
So `(73.75)10 = (1001001.11)2`.

(ii) Decimal to hexadecimal
```
73 / 16 = 4   remainder 9
 4 / 16 = 0   remainder 4        ->  73 = (49)16

0.75 x 16 = 12.00  ->  12 = C    ->  0.75 = (.C)16
```
So `(73.75)10 = (49.C)16`.

Check by grouping the binary number in 4 bits
```
0100 1001 . 1100
  4    9  .   C      ->  (49.C)16   matches
```

Final answer: `(1001001.11)2` and `(49.C)16`

Points to note
- When grouping, add zeros on the left of the whole part and on the right of the fraction part. So `.11` becomes `.1100 = C`, not `.0011 = 3`.
- Hex digits after 9: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.

## 31. (৩)(গ) কোড কী? BCD কোড, ASCII কোড এবং EBCDIC কোড এর বর্ণনা করুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

Answer: (Answered in English, as required for IT topics.) A code is a fixed group of bits (0 and 1) used to stand for a digit, a letter or a symbol. A computer understands only 0 and 1, so every character must be changed into a code first. BCD is a code for decimal digits, while ASCII and EBCDIC are codes for all characters (letters, digits and symbols).

BCD code (Binary Coded Decimal)
- Each decimal digit (0 to 9) is written separately with 4 bits. The place values are 8, 4, 2, 1, so it is also called the 8421 code.
- Only `0000` to `1001` are used. The six patterns `1010` to `1111` are not valid.
- Uses: digital clocks, calculators, 7-segment displays, digital meters.
```
Example: (259) in BCD

   2      5      9
 0010   0101   1001      ->  0010 0101 1001
```
- An older 6-bit form of BCD could also show capital letters and some symbols (2^6 = 64 characters). EBCDIC was made by extending it.

ASCII code (American Standard Code for Information Interchange)
- It is a 7-bit code, so it can show 2^7 = 128 characters. It was first published in 1963.
- It has capital letters, small letters, digits, symbols and control characters (such as Enter and Tab).
- It is usually stored in 8 bits (1 byte). The extra bit was used for parity or to make extended sets of 256 characters.
- Uses: personal computers, keyboards, the internet. Unicode keeps the same first 128 codes.
```
'A' = 65 = 100 0001       'a' = 97 = 110 0001       '1' = 49 = 011 0001
```

EBCDIC code (Extended Binary Coded Decimal Interchange Code)
- It is an 8-bit code, so it has 2^8 = 256 code places. IBM made it in 1963-64 for its System/360 computers.
- The 8 bits are divided into two parts: 4 zone bits and 4 digit bits.
- Its letters are not in one continuous line: there are gaps after I and after R.
- Uses: IBM mainframe computers.
```
'A' = 1100 0001 (C1 hex)       '1' = 1111 0001 (F1 hex)
       zone digit                     zone digit
```

Comparison

| Point | BCD | ASCII | EBCDIC |
|---|---|---|---|
| Full form | Binary Coded Decimal | American Standard Code for Information Interchange | Extended Binary Coded Decimal Interchange Code |
| Bits | 4 (per digit) | 7 (stored in 8) | 8 |
| Number of codes | 10 digits | 128 | 256 |
| What it shows | Only digits 0-9 | Letters, digits, symbols, controls | Letters, digits, symbols, controls |
| Code of `A` | None in 4-bit BCD | 65 (41 hex) | 193 (C1 hex) |
| Mainly used in | Displays, calculators | PCs and the internet | IBM mainframes |

Points to note
- In ASCII, digits come before capital letters, and capital letters come before small letters. In EBCDIC the order is the opposite: small letters, capital letters, then digits.
- ASCII and EBCDIC give different codes for the same letter, so a file must be converted when it moves between a PC and an IBM mainframe.
- None of these codes can show Bangla. For Bangla we use Unicode.

# Karnaugh Map (K-Map) (29)

## Karnaugh Map Simplification (26)

### 1. Simplify the following boolean expression using 4 variable K-map: F(A,B,C,D) = ∑ m(0,3,5,7,8,10,11,12,13,14,15). Draw the K-map grid, clearly show your groupings (loops), and write the final simplified Sum-of-Products (SOP) expression. [SO IT 25-07-2026]

Answer: F(A,B,C,D) = Sigma m(0, 3, 5, 7, 8, 10, 11, 12, 13, 14, 15)

   K-map grid — rows AB and columns CD are in Gray code order (00, 01, 11, 10)
   ```
      AB\CD   00    01    11    10
       00     1     0     1     0        m0  m1  m3  m2
       01     0     1     1     0        m4  m5  m7  m6
       11     1     1     1     1        m12 m13 m15 m14
       10     1     0     1     1        m8  m9  m11 m10
   ```

   Groupings (loops)
   ```
   Loop 1 : AD'      -> m8, m10, m12, m14
            rows AB = 11 and 10 , columns CD = 00 and 10
            A stays 1, D stays 0, B and C both change  -> AD'

      AB\CD   00    01    11    10
       00     .     .     .     .
       01     .     .     .     .
       11    [1]    .     .    [1]
       10    [1]    .     .    [1]

   Loop 2 : BD       -> m5, m7, m13, m15
            rows AB = 01 and 11 , columns CD = 01 and 11
            B stays 1, D stays 1  -> BD

   Loop 3 : CD       -> m3, m7, m11, m15
            the whole column CD = 11
            C stays 1, D stays 1  -> CD

   Loop 4 : B'C'D'   -> m0, m8
            column CD = 00 , rows AB = 00 and 10 (they wrap around)
            B = 0, C = 0, D = 0, only A changes  -> B'C'D'
   ```

   Final simplified SOP
   ```
   F = AD' + BD + CD + B'C'D'
   ```
   - Four terms, nine literals — this is the minimum for this function.

   Check that every minterm is covered
   ```
      m0  -> B'C'D'        m11 -> CD
      m3  -> CD            m12 -> AD'
      m5  -> BD            m13 -> BD
      m7  -> BD and CD     m14 -> AD'
      m8  -> AD' , B'C'D'  m15 -> BD and CD
      m10 -> AD'
   ```
   - And no group covers a 0 cell, so the expression is correct as well as minimal.

   Circuit
   ```
      A ---|‾‾\
      D' --|    )--- AD' ------+
           |___/               |
      B ---|‾‾\                |
      D ---|    )--- BD -------+---|\
           |___/               |   | )--- F
      C ---|‾‾\                |   |/
      D ---|    )--- CD -------+  (4-input OR)
           |___/               |
      B' --|‾‾\                |
      C' --|    )--- B'C'D' ---+
      D' --|___/
   ```

   - Points to remember: loops must be `powers of two` in size (1, 2, 4, 8), as large as possible, and they may `overlap` and `wrap around` the edges. A cell already covered may be used again, which is what makes m7 and m8 appear in two loops.

   The map layout
   ![A four-variable Karnaugh map with its cells labelled in Gray code order and minterm positions marked](images/kmap-gfg.webp)

   *Rules for grouping: groups must be rectangles of size 1, 2, 4, 8 or 16; they may wrap around the edges and corners; they may overlap; and every 1 must be covered by at least one group. (Diagram: GeeksforGeeks, "Introduction of K-Map (Karnaugh Map)".)*

### 2. Simplification using K-map? *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1453 (ET: N/A)]*

Answer: The question is `incomplete` — the Boolean function to be simplified was printed as part of the paper and is not present here. The complete K-map method is set out below with a worked example, so it can be applied to any function.

   What a K-map is
   - A `Karnaugh map` is a grid form of the truth table, arranged so that `physically adjacent cells differ in exactly one variable`. Grouping adjacent 1s therefore eliminates that variable automatically, which is what makes simplification visual instead of algebraic.

   The rules
   ```
      1. Rows and columns are labelled in GRAY CODE : 00 , 01 , 11 , 10
         (not 00, 01, 10, 11) - this is what makes neighbours differ in one bit.

      2. Group only 1s, in blocks whose size is a POWER OF TWO :
         1 , 2 , 4 , 8 , 16.

      3. Make every group AS LARGE AS POSSIBLE. A larger group removes
         more variables :
              group of 2  -> 1 variable removed
              group of 4  -> 2 variables removed
              group of 8  -> 3 variables removed

      4. Groups MAY OVERLAP. A cell already covered may be used again.

      5. The map WRAPS AROUND at every edge - left joins right, top joins
         bottom, and the four corners are mutually adjacent.

      6. Use as FEW groups as possible, and every 1 must be in some group.

      7. Don't-care conditions (X) may be used as 1 if that makes a group
         larger, or ignored if it does not.
   ```

   Worked example
   ```
      F(A,B,C,D) = Sigma m(0, 1, 2, 5, 8, 9, 10)

      AB\CD   00   01   11   10
       00      1    1    0    1
       01      0    1    0    0
       11      0    0    0    0
       10      1    1    0    1
   ```
   Groups
   ```
      Group 1 : B'D'  -> m0, m2, m8, m10
                the FOUR CORNERS, using the wrap-around in both directions

      Group 2 : B'C'  -> m0, m1, m8, m9
                rows AB = 00 and 10 , columns CD = 00 and 01

      Group 3 : A'C'D -> m1, m5
                a vertical pair in column CD = 01
   ```
   ```
      F = B'D' + B'C' + A'C'D
   ```

   Map sizes
   ```
      2 variables : 2 x 2 = 4 cells
      3 variables : 2 x 4 = 8 cells      A\BC  with columns 00 01 11 10
      4 variables : 4 x 4 = 16 cells     AB\CD
      5 variables : two 4x4 maps side by side
   ```
   - Beyond five variables the map becomes unusable, and the `Quine-McCluskey` tabular method or a computer minimiser is used instead.

   Reading a term from a group
   ```
      Keep the variables that stay CONSTANT across the whole group.
      Drop the variables that CHANGE.

      A variable that is constantly 1 appears as itself ; constantly 0
      appears complemented.
   ```

   Getting the POS form instead
   ```
      Group the ZEROS instead of the ones. Each group then gives a SUM
      term, with the sense of each variable reversed - a variable that is
      constantly 0 appears as itself.
   ```

   - The check that should always be made at the end: `substitute a few input combinations into both the original and the simplified expression` and confirm they agree, especially one combination that should give 0.

   How the grid is read
   ![A Karnaugh map grid with Gray-code row and column labels, showing how adjacent cells differ by a single variable](images/kmap-gfg.webp)

   *Always write the column order as 00, 01, **11, 10** — not 00, 01, 10, 11. Getting that order wrong is the single commonest K-map mistake. (Diagram: GeeksforGeeks, "Introduction of K-Map (Karnaugh Map)".)*

### 3. (a) Consider the following logic circuit- *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1350 (ET: N/A)]*
 * **(i) Derive the Boolean expression algebraically for T1 through T4. Derive F1 and F2 as function of the three inputs A, B and C.**
 * **(ii) Use K-map to simplify these expressions F1 and F2, and show that they are equivalent to the ones obtained in (i).**

   Answer: The question is `incomplete` — the logic circuit that defines T1 to T4 was printed as a figure and is not present here, so the specific expressions cannot be derived. The method, and the standard circuit this question is taken from, are given below.

   The standard circuit (Mano, Digital Design)
   ```
      A ---+----------------|>o--- T1 = A'
           |
      B ---+----|‾‾\
           |    |    )--- T2 = B + C
      C ---+----|__/
           |
           +----|‾‾\
                |    )--- T3 = A'B'C  (from A' , B' and C)
      B --|>o---|    |
                |__/
      C --------+

           |‾‾\
      A ---|    )--- T4 = AB'  (or similar, from the figure)
      B'--|__/

      F1 = T1 + T3  ,  F2 = T2 . T4
   ```
   - Without the figure the exact gate connections cannot be reproduced, so the answer below shows the `procedure` on a representative pair of functions.

   (i) Deriving the expressions algebraically
   ```
      Step 1 : label the OUTPUT of every gate T1, T2, T3, T4.
      Step 2 : write each label in terms of its own inputs.
      Step 3 : substitute the earlier labels into the later ones until
               F1 and F2 are expressed in A, B and C alone.
   ```
   Representative example
   ```
      T1 = A'
      T2 = B + C
      T3 = T1 . T2   = A'(B + C)   = A'B + A'C
      T4 = A . B'

      F1 = T3 + T4   = A'B + A'C + AB'
      F2 = T3 . T4   = (A'B + A'C)(AB') = 0     since A'.A = 0
   ```

   (ii) Simplifying with a K-map and checking the equivalence
   ```
      F1 = A'B + A'C + AB'

      Expand to minterms :
         A'B  = 010 , 011      -> m2 , m3
         A'C  = 001 , 011      -> m1 , m3
         AB'  = 100 , 101      -> m4 , m5

      F1 = Sigma m(1, 2, 3, 4, 5)
   ```
   ```
      A\BC   00   01   11   10
       0      0    1    1    1
       1      1    1    0    0
   ```
   Groups
   ```
      Group 1 : A'B  -> m2, m3      row A = 0 , columns BC = 11 and 10
      Group 2 : A'C  -> m1, m3      row A = 0 , columns BC = 01 and 11
      Group 3 : AB'  -> m4, m5      row A = 1 , columns BC = 00 and 01

      F1 = A'B + A'C + AB'
   ```
   - The K-map returns the same expression, which is the `equivalence the question asks to be shown`. When the algebraic form is already minimal, the map confirms it; when it is not, the map produces the shorter form and the two are then verified against the truth table.

   The verification step
   ```
      Build the truth table of BOTH expressions and compare them
      row by row. If every row agrees, the two are equivalent.

      A B C | algebraic F1 | K-map F1
      0 0 0 |      0       |    0
      0 0 1 |      1       |    1
      0 1 0 |      1       |    1
      0 1 1 |      1       |    1
      1 0 0 |      1       |    1
      1 0 1 |      1       |    1
      1 1 0 |      0       |    0
      1 1 1 |      0       |    0
   ```

   - The general procedure for any such question: `label every gate output, write each label from its inputs, substitute upward to get F, expand F to minterms, plot them on the K-map, group, and compare the two results`.

### 4. b) Use the Karnaugh Map to simplify the following function. f(A,B,C) = A'B'C' + A'B'C + A'BC + A'BC' + ABC' + ABC *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 CMPCT 1343 (ET: N/A)]*

Answer: f(A,B,C) = A'B'C' + A'B'C + A'BC + A'BC' + ABC' + ABC

   Step 1 — list the minterms
   ```
      A'B'C' = 000 = m0
      A'B'C  = 001 = m1
      A'BC   = 011 = m3
      A'BC'  = 010 = m2
      ABC'   = 110 = m6
      ABC    = 111 = m7

      f(A,B,C) = Sigma m(0, 1, 2, 3, 6, 7)
   ```

   Step 2 — K-map (rows A, columns BC in Gray code)
   ```
      A\BC   00    01    11    10
       0     1     1     1     1        m0  m1  m3  m2
       1     0     0     1     1        m4  m5  m7  m6
   ```

   Step 3 — groupings
   ```
   Loop 1 : the whole row A = 0  (4 cells : m0, m1, m3, m2)
            A stays 0, B and C both change  ->  A'

      A\BC   00    01    11    10
       0    [1]   [1]   [1]   [1]
       1     0     0     1     1

   Loop 2 : columns BC = 11 and 10, both rows  (4 cells : m3, m2, m7, m6)
            B stays 1, A and C both change  ->  B

      A\BC   00    01    11    10
       0     1     1    [1]   [1]
       1     0     0    [1]   [1]
   ```

   Step 4 — final answer
   ```
   f(A, B, C) = A' + B
   ```

   Verification
   ```
   A  B  C | original | A' + B
   --------+----------+-------
   0  0  0 |    1     |   1
   0  0  1 |    1     |   1
   0  1  0 |    1     |   1
   0  1  1 |    1     |   1
   1  0  0 |    0     |   0
   1  0  1 |    0     |   0
   1  1  0 |    1     |   1
   1  1  1 |    1     |   1        identical
   ```

   Circuit
   ```
      A ---|>o--- A' ---|\
                        | )--- f = A' + B
      B ----------------|/
   ```
   - Six product terms of three literals each have reduced to two literals and one OR gate. That saving is exactly what a K-map is for.
   - Note that `C` disappears completely: the output does not depend on it at all.

### 5. Simplify using K-Map/SOP F = \Sigma(1,3,5,9,11,12,13,14) *[Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024 CMPCT 398 (ET: JOCL)], [BPDB Assistant Engineer (CSE) 10.05.2024 (ET: BUET)]*

    Answer: $F(A,B,C,D) = \Sigma m(1, 3, 5, 9, 11, 12, 13, 14)$

    Step 1 — fill the 4-variable K-map
    - Rows `AB`, columns `CD`, both in **Gray-code order 00, 01, 11, 10**.
    ```
          CD   00    01    11    10
      AB      +-----+-----+-----+-----+
      00      |  0  |  1  |  1  |  0  |     m0  m1  m3  m2
              +-----+-----+-----+-----+
      01      |  0  |  1  |  0  |  0  |     m4  m5  m7  m6
              +-----+-----+-----+-----+
      11      |  1  |  1  |  0  |  1  |     m12 m13 m15 m14
              +-----+-----+-----+-----+
      10      |  0  |  1  |  1  |  0  |     m8  m9  m11 m10
              +-----+-----+-----+-----+
    ```

    Step 2 — find the groups

| Group | Minterms | Constant variables | Product term |
|---|---|---|---|
| **1** (quad) | 1, 3, 9, 11 | **B = 0, D = 1** | **`B'D`** |
| **2** (quad) | 1, 5, 9, 13 | **C = 0, D = 1** | **`C'D`** |
| **3** (pair) | 12, 14 | **A = 1, B = 1, D = 0** | **`ABD'`** |

    - **Group 1** uses the wrap-around between rows `AB = 00` and `AB = 10` — they differ only in `A`, so `A` drops out.
    - **Group 2** is the whole `CD = 01` column, which spans all four rows, so both `A` and `B` drop out.
    - **Group 3:** minterms 12 (`1100`) and 14 (`1110`) are the only way to cover 12 and 14. They differ only in `C`, so `C` drops out.

    Step 3 — check the cover
    ```
    B'D   -> {1, 3, 9, 11}
    C'D   -> {1, 5, 9, 13}
    ABD'  -> {12, 14}
    union -> {1, 3, 5, 9, 11, 12, 13, 14}   = exactly the 8 given minterms
    ```

    **Minimal SOP:**
    $$F(A,B,C,D) = \bar{B}D + \bar{C}D + AB\bar{D}$$

    Points to note
    - **m13 does not need its own term.** It is already inside Group 2 (`C'D`). A common error here is to add the pair `(12, 13) = ABC'`, which makes a **fourth, redundant** term — a correct cover, but not a minimal one. Always check whether a cell is already covered before adding a group for it.
    - **m12 and m14 cannot be grouped any larger.** Their other neighbours — m8, m4, m15, m10 — are all 0, so a pair is the biggest group possible there.
    - Minterms 1 and 9 are covered **twice**, by both quads. Overlap is allowed and is usually what makes the groups as large as they can be.

### 6. Show minimal function using K-Map: F(A, B, C, D) = \sum(2, 8, 9, 11, 13, 15). *[BPDB Assistant Engineer (CSE) 10.05.2024 CMPCT 391 (ET: BUET)], [BICIC Assistant Programmer 2022 CMPCT 632 (ET: BUET)]*

Answer: F(A,B,C,D) = Sigma(2, 8, 9, 11, 13, 15)

   K-map (rows AB, columns CD, both in Gray code order)
   ```
      AB\CD   00    01    11    10
       00     0     0     0     1        m0  m1  m3  m2
       01     0     0     0     0        m4  m5  m7  m6
       11     0     1     1     0        m12 m13 m15 m14
       10     1     1     1     0        m8  m9  m11 m10
   ```

   Groupings
   ```
   Loop 1 : AD       -> m9, m11, m13, m15
            rows AB = 11 and 10 , columns CD = 01 and 11
            A stays 1, D stays 1, B and C change  ->  AD

      AB\CD   00    01    11    10
       11     .    [1]   [1]    .
       10     .    [1]   [1]    .

   Loop 2 : AB'C'    -> m8, m9
            row AB = 10 , columns CD = 00 and 01
            A = 1, B = 0, C = 0, only D changes  ->  AB'C'

      AB\CD   00    01    11    10
       10    [1]   [1]    .     .

   Loop 3 : A'B'CD'  -> m2 alone
            no adjacent 1, so it stays a single cell with all four literals
   ```

   Final minimal SOP
   ```
   F = AD + AB'C' + A'B'CD'
   ```

   Verification
   ```
   m2  = 0010 : A'B'CD' = 1                     covered
   m8  = 1000 : AB'C'   = 1                     covered
   m9  = 1001 : AB'C' = 1 and AD = 1            covered
   m11 = 1011 : AD = 1                          covered
   m13 = 1101 : AD = 1                          covered
   m15 = 1111 : AD = 1                          covered
   ```
   - No group touches a 0 cell, and every 1 is covered, so the answer is correct and minimal.

   Circuit
   ```
      A ---|‾‾\
      D ---|    )--- AD --------+
           |___/                |
      A ---|‾‾\                 |
      B' --|    )--- AB'C' -----+---|\
      C' --|___/                |   | )--- F
                                |   |/
      A' --|‾‾\                 |  (3-input OR)
      B' --|    )--- A'B'CD' ---+
      C ---|    |
      D' --|___/
   ```

   - Point to note: `m2 could not be grouped` with anything, because none of its neighbours (m0, m3, m6, m10) is a 1. A single isolated cell always costs all n literals, which is why an isolated 1 makes an expression expensive.

### 7. Using a Karnaugh map, simplify the function (A,B,C,D) = \Sigma 0,1,2,5,7,8,9,10,13,15 into Sum of Products form. *[BR-Powergen Assistant Engineer 29.03.2024 BTBX 385 (ET: BUET)]*

    Answer: $F(A,B,C,D) = \Sigma m(0, 1, 2, 5, 7, 8, 9, 10, 13, 15)$

    Step 1 — fill the 4-variable K-map
    - Rows are `AB`, columns are `CD`, both in **Gray-code order 00, 01, 11, 10** so that neighbouring cells differ in exactly one bit. That adjacency is what makes grouping legal, and it is also why the map **wraps around** at the edges and corners.
    ```
          CD   00    01    11    10
      AB      +-----+-----+-----+-----+
      00      |  1  |  1  |  0  |  1  |     m0  m1  m3  m2
              +-----+-----+-----+-----+
      01      |  0  |  1  |  1  |  0  |     m4  m5  m7  m6
              +-----+-----+-----+-----+
      11      |  0  |  1  |  1  |  0  |     m12 m13 m15 m14
              +-----+-----+-----+-----+
      10      |  1  |  1  |  0  |  1  |     m8  m9  m11 m10
              +-----+-----+-----+-----+
    ```

    Step 2 — find the largest groups (each a power of 2, overlapping allowed)

| Group | Cells | Minterms | Constant variables | Product term |
|---|---|---|---|---|
| **1** | the whole `CD = 01` and `CD = 11` block for rows `AB = 01, 11` | 5, 7, 13, 15 | **B = 1, D = 1** | **`BD`** |
| **2** | column `CD = 00, 01` in rows `AB = 00, 10` (wraps top to bottom) | 0, 1, 8, 9 | **B = 0, C = 0** | **`B'C'`** |
| **3** | the **four corners** | 0, 2, 8, 10 | **B = 0, D = 0** | **`B'D'`** |

    - Group 2 and Group 3 both use the **wrap-around** property: rows `AB = 00` and `AB = 10` are adjacent (they differ only in `A`), and columns `CD = 00` and `CD = 10` are adjacent (they differ only in `C`). The four-corner group is the classic example.
    - How a term is read: look at which variables stay **constant** across the group. In Group 1, `B` is 1 everywhere and `D` is 1 everywhere, while `A` and `C` take both values — so `A` and `C` drop out and the term is `BD`.

    Step 3 — check the cover
    ```
    BD    -> {5, 7, 13, 15}
    B'C'  -> {0, 1, 8, 9}
    B'D'  -> {0, 2, 8, 10}
    union -> {0, 1, 2, 5, 7, 8, 9, 10, 13, 15}   = exactly the 10 given minterms
    ```

    **Minimal SOP:**
    $$F(A,B,C,D) = BD + \bar{B}\bar{C} + \bar{B}\bar{D}$$

    Points to note
    - **Three 2-literal terms, 6 literals in all.** If the quad `B'C'` were missed, minterms 1 and 9 would need the 3-literal term `B'C'D`, giving 7 literals — worse. Always take the **largest** group available.
    - `A` disappears from the answer entirely. That is a real result, not an oversight: the map's top and bottom halves are identical, so the output does not depend on `A` at all.
    - Groups **may overlap** — minterms 0 and 8 appear in two groups here, which is perfectly allowed and often necessary.

### 8. 6.8 Simplify the following boolean expression using 4 variable K-map: F(A,B,C,D)= \sum m(0,3,5,7,8,10,11,12,13,14,15). Draw the K-map grid, clearly show your groupings (loops), and write the final simplified Sum-of-Products (SOP) expression. *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)], [Combined Bank Assistant Engineer (IT) / AME 08.05.2026], [Combined Bank Assistant Engineer (IT) / AME 24.01.2026]*

Answer: F(A,B,C,D) = Sigma m(0, 3, 5, 7, 8, 10, 11, 12, 13, 14, 15)

   K-map grid — rows AB and columns CD in Gray code order
   ```
      AB\CD   00    01    11    10
       00     1     0     1     0        m0  m1  m3  m2
       01     0     1     1     0        m4  m5  m7  m6
       11     1     1     1     1        m12 m13 m15 m14
       10     1     0     1     1        m8  m9  m11 m10
   ```

   Groupings (loops)
   ```
   Loop 1 : AD'     -> m8, m10, m12, m14
            rows AB = 11 and 10 , columns CD = 00 and 10
            A = 1 and D = 0 in all four cells

   Loop 2 : BD      -> m5, m7, m13, m15
            rows AB = 01 and 11 , columns CD = 01 and 11
            B = 1 and D = 1 in all four cells

   Loop 3 : CD      -> m3, m7, m11, m15
            the entire column CD = 11
            C = 1 and D = 1 in all four cells

   Loop 4 : B'C'D'  -> m0, m8
            column CD = 00 , rows AB = 00 and 10 (top and bottom wrap around)
            B = 0, C = 0, D = 0 ; only A differs
   ```

   Marked map — each loop shown separately
   ```
      Loop 1 (AD')            Loop 2 (BD)             Loop 3 (CD)
      AB\CD 00 01 11 10       AB\CD 00 01 11 10       AB\CD 00 01 11 10
       00    .  .  .  .        00    .  .  .  .        00    .  . [1] .
       01    .  .  .  .        01    . [1][1] .        01    .  . [1] .
       11   [1] .  . [1]       11    . [1][1] .        11    .  . [1] .
       10   [1] .  . [1]       10    .  .  .  .        10    .  . [1] .
   ```

   Final simplified SOP
   ```
   F = AD' + BD + CD + B'C'D'
   ```
   - Four product terms, nine literals — the minimum for this function.

   Coverage check
   ```
      m0  -> B'C'D'          m11 -> CD
      m3  -> CD              m12 -> AD'
      m5  -> BD              m13 -> BD
      m7  -> BD , CD         m14 -> AD'
      m8  -> AD' , B'C'D'    m15 -> BD , CD
      m10 -> AD'
   ```
   - Every 1 is inside at least one loop, and no loop contains a 0.

   Circuit
   ```
      A ---|‾‾\
      D' --|    )--- AD' ------+
           |___/               |
      B ---|‾‾\                |
      D ---|    )--- BD -------+---|\
           |___/               |   | )--- F
      C ---|‾‾\                |   |/
      D ---|    )--- CD -------+  (4-input OR)
           |___/               |
      B' --|‾‾\                |
      C' --|    )--- B'C'D' ---+
      D' --|___/
   ```

   - Rules used: loops are always of size 1, 2, 4, 8 or 16; make them as large as possible; overlapping is allowed; and the map wraps around at the edges, which is what lets m0 pair with m8.

### 9. (b) Simplify the following Boolean function using K-map. *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 489 (ET: N/A)]*

Answer: The simplified function is `Y = B'D' + BC`. The printed question line leaves the function out; the one from the exam paper is this:

```
Y = A'B'C'D' + A'B'CD' + A'BCD' + A'BCD
  + AB'C'D' + AB'CD' + ABCD' + ABCD
```

Step 1: Write the minterm numbers

A minterm is a product term that has all the variables. Write 0 for a variable with a bar (`A'`) and 1 for a variable without a bar (`A`). Then read the 4 bits as a decimal number.

| Term | A B C D | Minterm |
|---|---|---|
| A'B'C'D' | 0 0 0 0 | m0 |
| A'B'CD' | 0 0 1 0 | m2 |
| A'BCD' | 0 1 1 0 | m6 |
| A'BCD | 0 1 1 1 | m7 |
| AB'C'D' | 1 0 0 0 | m8 |
| AB'CD' | 1 0 1 0 | m10 |
| ABCD' | 1 1 1 0 | m14 |
| ABCD | 1 1 1 1 | m15 |

So `Y(A,B,C,D) = Σm(0, 2, 6, 7, 8, 10, 14, 15)`.

Step 2: Draw the K-map

The rows and columns are in Gray code order (00, 01, 11, 10), so only one bit changes between two neighbour cells. Each cell shows its value and its minterm number.

```
            CD
             00        01        11        10
        +---------+---------+---------+---------+
AB  00  | 1  (m0) | 0  (m1) | 0  (m3) | 1  (m2) |
        +---------+---------+---------+---------+
    01  | 0  (m4) | 0  (m5) | 1  (m7) | 1  (m6) |
        +---------+---------+---------+---------+
    11  | 0 (m12) | 0 (m13) | 1 (m15) | 1 (m14) |
        +---------+---------+---------+---------+
    10  | 1  (m8) | 0  (m9) | 0 (m11) | 1 (m10) |
        +---------+---------+---------+---------+
```

Step 3: Make the groups

```
Group 1: the four corners          Group 2: the 2x2 block

      00  01  11  10                     00  01  11  10
 00  [1]  0   0  [1]                00    1   0   0   1
 01   0   0   1   1                 01    0   0  [1   1]
 11   0   0   1   1                 11    0   0  [1   1]
 10  [1]  0   0  [1]                10    1   0   0   1
```

| Group | Cells | Same in all cells | Changes | Term |
|---|---|---|---|---|
| 1 | m0, m2, m8, m10 | B = 0, D = 0 | A, C | B'D' |
| 2 | m6, m7, m14, m15 | B = 1, C = 1 | A, D | BC |

The four corners are neighbours because the map wraps around: the top row touches the bottom row, and the left column touches the right column.

Step 4: Add the terms

All eight 1s are covered, and no group contains a 0.

Final answer: `Y = B'D' + BC`

Check with the truth table

| Minterms | B C D | B'D' | BC | B'D' + BC | Y in the question |
|---|---|---|---|---|---|
| m0, m8 | 0 0 0 | 1 | 0 | 1 | 1 |
| m1, m9 | 0 0 1 | 0 | 0 | 0 | 0 |
| m2, m10 | 0 1 0 | 1 | 0 | 1 | 1 |
| m3, m11 | 0 1 1 | 0 | 0 | 0 | 0 |
| m4, m12 | 1 0 0 | 0 | 0 | 0 | 0 |
| m5, m13 | 1 0 1 | 0 | 0 | 0 | 0 |
| m6, m14 | 1 1 0 | 0 | 1 | 1 | 1 |
| m7, m15 | 1 1 1 | 0 | 1 | 1 | 1 |

All 16 rows match. Each line holds two rows (A = 0 and A = 1), because A does not change the result.

Is another equally short answer possible?

No. A prime implicant is a group that cannot be made larger. This map has three:

- `B'D'` is essential, because only this group covers m0 and m8.
- `BC` is essential, because only this group covers m7 and m15.
- `CD'` (m2, m6, m10, m14, the whole last column) is not needed. The first two groups already cover all its cells.

So `B'D' + BC` is the only minimal sum of products.

General K-map steps

- Write the function as minterms and put a 1 in each of those cells.
- Keep the rows and columns in Gray code order.
- Group the 1s in blocks of 1, 2, 4, 8 or 16. Make each block as large as possible. Overlap and wrap-around are allowed.
- For each group, keep the variables that stay the same and drop the ones that change.
- Take the essential groups first, add others only if a 1 is still uncovered, then OR the terms.

Points to note

- In a 4-variable map, a group of 2 cells gives 3 literals, a group of 4 gives 2, and a group of 8 gives 1.
- Common mistake: writing the columns as 00, 01, 10, 11. Then the neighbour cells are wrong.
- Common mistake: missing the four-corner group, or adding the extra term `CD'`. With `CD'` the answer is still correct, but it is not minimal.

### 10. Minimize the following function in SOP minimal form using K-map: *[Teletalk Assistant Manager (IT) 2023 CMPCT 465 (ET: N/A)]*

Answer: The question is `incomplete` — the function to be minimised is not present. The complete method for reaching a minimal SOP form is set out below, with a worked example.

   What "SOP minimal form" means
   ```
      SOP = Sum Of Products , for example  AB + A'C + BCD

      MINIMAL means :
         first  - the FEWEST product terms  (fewest OR gate inputs)
         then   - the FEWEST literals in those terms (fewest AND inputs)
   ```

   The K-map method
   ```
      1. Write the function as a sum of minterms.
      2. Plot the minterms on a Gray-coded map.
      3. Identify every PRIME IMPLICANT - a group that cannot be made larger.
      4. Identify the ESSENTIAL prime implicants - those that are the ONLY
         cover for some minterm. These MUST be in the answer.
      5. Cover any remaining 1s with the fewest additional prime implicants.
      6. Sum the chosen terms.
   ```

   Worked example
   ```
      F(A,B,C,D) = Sigma m(0, 1, 2, 5, 6, 7, 8, 9, 10, 14)
   ```
   ```
      AB\CD   00   01   11   10
       00      1    1    0    1
       01      0    1    1    1
       11      0    0    0    1
       10      1    1    0    1
   ```
   Finding the prime implicants
   ```
      B'D'   -> m0, m2, m8, m10     the four corners (wrap-around)
      B'C'   -> m0, m1, m8, m9      columns CD = 00 and 01, rows 00 and 10
      CD'    -> m2, m6, m10, m14    column CD = 10, all four rows
      A'BD   -> m5, m7              a pair
      A'BC   -> m6, m7              a pair
      A'C'D  -> m1, m5              a pair
   ```
   Essential prime implicants
   ```
      m9  is covered ONLY by B'C'     -> B'C' is ESSENTIAL
      m14 is covered ONLY by CD'      -> CD'  is ESSENTIAL
      m7  is covered by A'BD or A'BC  -> neither is essential alone
   ```
   Completing the cover
   ```
      After B'C' and CD' , the uncovered minterms are m5 and m7.
      A'BD covers m5 and m7 together - one term instead of two.

      F = B'C' + CD' + A'BD
   ```

   Verification
   ```
      Covered : B'C' -> 0,1,8,9        CD' -> 2,6,10,14      A'BD -> 5,7
      Union   : {0,1,2,5,6,7,8,9,10,14}   - exactly the given set

      Check a zero : m3 = 0011
           B'C' = 0 (C is 1) , CD' = 0 (D is 1) , A'BD = 0 (B is 0)
           -> F = 0    correct
   ```

   The alternative when the map is too large
   ```
      For more than five variables, use the QUINE-McCLUSKEY tabular method:

      1. Group the minterms by the number of 1s in their binary form.
      2. Combine pairs differing in ONE bit, marking both as used.
      3. Repeat until no more combinations are possible.
      4. The unmarked terms are the PRIME IMPLICANTS.
      5. Build a prime-implicant CHART and choose a minimum cover.

      It is slower by hand but systematic, and it is what a computer
      minimiser implements.
   ```

### 11. Simplify using K-map with logic circuit. *[Petrobangla Assistant Manager (IT) 16.09.2022 CMPCT 713 (ET: BUET)]*

Answer: The question is `incomplete` — the function to be simplified is not present. The method, from expression to K-map to circuit, is set out below with a worked example.

    Worked example
    ```
       F(A,B,C) = A'B'C + A'BC' + A'BC + ABC' + ABC
                = Sigma m(1, 2, 3, 6, 7)
    ```

    Step 1 — plot the K-map
    ```
       A\BC   00   01   11   10
        0      0    1    1    1
        1      0    0    1    1
    ```

    Step 2 — group
    ```
       Group 1 : B    -> m2, m3, m6, m7
                 columns BC = 11 and 10 , both rows
                 B = 1 throughout , A and C change   ->  B

       Group 2 : A'C  -> m1, m3
                 row A = 0 , columns BC = 01 and 11
                 A = 0 and C = 1                     ->  A'C
    ```

    Step 3 — the simplified expression
    ```
       F = B + A'C
    ```
    - Ten literals have become three.

    Step 4 — verification
    ```
       A B C | original | B + A'C
       0 0 0 |    0     |    0
       0 0 1 |    1     |    1
       0 1 0 |    1     |    1
       0 1 1 |    1     |    1
       1 0 0 |    0     |    0
       1 0 1 |    0     |    0
       1 1 0 |    1     |    1
       1 1 1 |    1     |    1        identical
    ```

    Step 5 — the logic circuit
    ```
       A ---|>o--- A' ---|‾‾\
                         |    )--- A'C ---|\
       C ----------------|__/             | )--- F = B + A'C
                                          |/
       B ---------------------------------+
    ```
    ```
       Components : 1 inverter , 1 two-input AND gate , 1 two-input OR gate
    ```
    - Implementing the original expression directly would need 3 inverters, five 3-input AND gates and one 5-input OR gate — nine gates instead of three. That saving is the whole purpose of simplification.

    The NAND-only version, which examiners often ask for next
    ```
       F = B + A'C
         = ((B + A'C)')'
         = (B' . (A'C)')'          De Morgan

       A ---+--|\
            +--| )o--- A' ---|\
                              | )o--- (A'C)' ---+
       C ---------------------|/                |---|\
                                                |   | )o--- F
       B ---+--|\                               |---|/
            +--| )o--- B' ----------------------+
    ```
    ```
       4 NAND gates : two used as inverters, one for A'C, one for the OR
    ```

    The general procedure to state
    ```
       1. Expand the function into minterms.
       2. Plot them on a Gray-coded K-map.
       3. Group adjacent 1s into the largest possible blocks of 2^n,
          overlapping and wrapping round the edges as needed.
       4. Read each group : keep the constant variables, drop the changing ones.
       5. Sum the terms - that is the minimal SOP.
       6. Verify against the truth table.
       7. Draw the circuit : one AND gate per product term, feeding one OR gate,
          with inverters for the complemented inputs.
    ```

### 12. Simplify F(A, B, C, D) = ACD + AB + \overline{D} + AC\overline{D} using K-map and draw the logic circuits. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 667 (ET: N/A)]*

Answer: F(A, B, C, D) = ACD + AB + D' + ACD'

   Step 1 — simplify algebraically first, to see the shape
   ```
      ACD + ACD' = AC(D + D') = AC
      F = AC + AB + D'
   ```
   - The K-map below confirms this.

   Step 2 — expand each term into minterms
   ```
      ACD  = A=1, C=1, D=1        -> m11 , m15
      AB   = A=1, B=1             -> m12 , m13 , m14 , m15
      D'   = D=0                  -> m0, m2, m4, m6, m8, m10, m12, m14
      ACD' = A=1, C=1, D=0        -> m10 , m14

      F = Sigma m(0, 2, 4, 6, 8, 10, 11, 12, 13, 14, 15)
   ```

   Step 3 — K-map
   ```
      AB\CD   00    01    11    10
       00     1     0     0     1        m0  m1  m3  m2
       01     1     0     0     1        m4  m5  m7  m6
       11     1     1     1     1        m12 m13 m15 m14
       10     1     0     1     1        m8  m9  m11 m10
   ```

   Step 4 — groupings
   ```
   Loop 1 : D'   -> m0, m2, m4, m6, m8, m10, m12, m14
            the two whole columns CD = 00 and CD = 10 (8 cells)
            D = 0 everywhere in them  ->  D'

      AB\CD   00    01    11    10
       00    [1]    .     .    [1]
       01    [1]    .     .    [1]
       11    [1]    .     .    [1]
       10    [1]    .     .    [1]

   Loop 2 : AB   -> m12, m13, m15, m14
            the whole row AB = 11 (4 cells)

   Loop 3 : AC   -> m10, m11, m14, m15
            rows AB = 11 and 10 , columns CD = 11 and 10
            A = 1 and C = 1 in all four
   ```

   Final answer
   ```
   F = D' + AB + AC
     = D' + A(B + C)
   ```

   Verification of a 0 cell
   ```
      m9 = 1001 : A=1, B=0, C=0, D=1
           D'  = 0 ,  AB = 0 ,  AC = 0   ->  F = 0     correct
   ```

   Logic circuit
   ```
      D ---|>o--- D' -----------------+
                                      |
      A ---|‾‾\                       |---|\
      B ---|    )--- AB --------------+   | )--- F
           |___/                      |   |/
                                      |  (3-input OR)
      A ---|‾‾\                       |
      C ---|    )--- AC --------------+
           |___/
   ```
   - The factored form `F = D' + A(B + C)` uses one OR, one AND, one inverter and one more OR — four gates instead of five, and is often preferred when gate count matters more than depth.

### 13. Simplify the following K-map: (i) K-map for function F (ii) K-map for function F *[NWPGCL Assistant Engineer (IT) 03.12.2021 CMPCT 879 (ET: BUET)]*

Answer: The question is `incomplete` — the two K-maps, which were printed as filled grids, are not present. The method for reading a completed K-map is set out below with worked examples.

    How to read a K-map that is already filled in
    ```
       1. Confirm the labelling is in GRAY CODE : 00 , 01 , 11 , 10.
          If it is not, the adjacency property does not hold and no
          grouping is valid.

       2. Group the 1s into blocks of 1, 2, 4, 8 or 16 - as LARGE as
          possible, overlapping freely, and wrapping round every edge.

       3. Read each group : keep the variables that stay CONSTANT across
          it, and drop those that change. A constant 1 gives the variable
          itself ; a constant 0 gives its complement.

       4. Sum the group terms to get the minimal SOP.
    ```

    Example (i) — a 4-variable map
    ```
       AB\CD   00   01   11   10
        00      1    1    0    0
        01      1    1    0    0
        11      1    1    1    1
        10      1    1    1    1
    ```
    Groups
    ```
       Group 1 : C'   -> the two whole columns CD = 00 and 01 (8 cells)
                         C = 0 throughout  ->  C'

       Group 2 : A    -> the two whole rows AB = 11 and 10 (8 cells)
                         A = 1 throughout  ->  A

       F = A + C'
    ```

    Example (ii) — a map with a wrap-around group
    ```
       AB\CD   00   01   11   10
        00      1    0    0    1
        01      0    0    0    0
        11      0    0    0    0
        10      1    0    0    1
    ```
    Group
    ```
       The FOUR CORNERS are all adjacent, because the map wraps in both
       directions. They form one group of four.

       B = 0 and D = 0 throughout ; A and C change.

       F = B'D'
    ```
    - The four-corner group is the single most commonly missed pattern in K-map questions.

    - Common errors to avoid: binary instead of Gray-code labelling, missing wrap-around groups (especially the four corners), a group smaller than it could be, grouping a non-power-of-two number of cells, or leaving a 1 uncovered.

### 14. Simplify \bar{A}\,\bar{B}\,\bar{C} + ABC + A\bar{B}\,\bar{C} using K-map. *[JGTDSL Assistant Engineer (CSE) 08.10.2021 CMPCT 859 (ET: N/A)]*

Answer: F = A'B'C' + ABC + AB'C'

    Step 1 — list the minterms
    ```
       A'B'C' = 000 = m0
       ABC    = 111 = m7
       AB'C'  = 100 = m4

       F(A,B,C) = Sigma m(0, 4, 7)
    ```

    Step 2 — K-map (rows A, columns BC in Gray code)
    ```
       A\BC   00    01    11    10
        0     1     0     0     0        m0  m1  m3  m2
        1     1     0     1     0        m4  m5  m7  m6
    ```

    Step 3 — groupings
    ```
    Loop 1 : B'C'   -> m0, m4
             column BC = 00 , both rows
             B = 0 and C = 0 ; only A changes  ->  B'C'

       A\BC   00    01    11    10
        0    [1]    .     .     .
        1    [1]    .     .     .

    Loop 2 : ABC    -> m7 alone
             no adjacent 1 (its neighbours m3, m5, m6 are all 0),
             so it stays a single cell with all three literals
    ```

    Final simplified expression
    ```
    F = B'C' + ABC
    ```

    Verification
    ```
    A  B  C | original | B'C' + ABC
    --------+----------+-----------
    0  0  0 |    1     |     1
    0  0  1 |    0     |     0
    0  1  0 |    0     |     0
    0  1  1 |    0     |     0
    1  0  0 |    1     |     1
    1  0  1 |    0     |     0
    1  1  0 |    0     |     0
    1  1  1 |    1     |     1        identical
    ```

    Circuit
    ```
       B ---|>o--- B' ---|‾‾\
                         |    )--- B'C' ---+
       C ---|>o--- C' ---|___/             |---|\
                                           |   | )--- F
       A ---|‾‾\                           |   |/
       B ---|    )--- ABC ------------ ----+  (OR)
       C ---|___/
    ```

    - Nine literals have reduced to five. `m7 could not be grouped`, because none of its three neighbours on the map is a 1 — an isolated cell always costs the full n literals, which is a useful thing to state in the exam.

### 15. (a) A comparator has two inputs A = A_1 A_0 and B = B_1 B_0 and one output F. Output becomes one whenever the value of A > B (i) Show the truth table for F. (ii) Simplify the function using K-Map. *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 798 (ET: N/A)]*

Answer: (i) Truth table

    - A = A1A0 and B = B1B0 are 2-bit numbers, so each takes the values 0, 1, 2, 3. Output F = 1 whenever A > B.
    ```
    A1 A0 | A | B1 B0 | B | F        A1 A0 | A | B1 B0 | B | F
    ------+---+-------+---+---       ------+---+-------+---+---
     0  0 | 0 |  0  0 | 0 | 0         1  0 | 2 |  0  0 | 0 | 1
     0  0 | 0 |  0  1 | 1 | 0         1  0 | 2 |  0  1 | 1 | 1
     0  0 | 0 |  1  1 | 3 | 0         1  0 | 2 |  1  1 | 3 | 0
     0  0 | 0 |  1  0 | 2 | 0         1  0 | 2 |  1  0 | 2 | 0
     0  1 | 1 |  0  0 | 0 | 1         1  1 | 3 |  0  0 | 0 | 1
     0  1 | 1 |  0  1 | 1 | 0         1  1 | 3 |  0  1 | 1 | 1
     0  1 | 1 |  1  1 | 3 | 0         1  1 | 3 |  1  1 | 3 | 0
     0  1 | 1 |  1  0 | 2 | 0         1  1 | 3 |  1  0 | 2 | 1
    ```
    ```
    F = 1 for the input combinations  0100, 1000, 1001, 1100, 1101, 1110
      = Sigma m(4, 8, 9, 12, 13, 14)      with the order A1 A0 B1 B0
    ```

    (ii) K-map (rows A1A0, columns B1B0, both in Gray code order)
    ```
       A1A0\B1B0   00    01    11    10
          00        0     0     0     0
          01        1     0     0     0
          11        1     1     0     1
          10        1     1     0     0
    ```

    Groupings
    ```
    Loop 1 : A1 B1'          -> the four cells in rows 11, 10 and columns 00, 01
             A1 = 1 and B1 = 0 in all four
             meaning : A's high bit is 1 and B's high bit is 0, so A > B

       A1A0\B1B0  00    01    11    10
          11     [1]   [1]    .     .
          10     [1]   [1]    .     .

    Loop 2 : A0 B1' B0'      -> rows 01 and 11 , column 00
             A0 = 1, B1 = 0, B0 = 0
             meaning : B is 0 and A is odd, so A >= 1 > 0

    Loop 3 : A1 A0 B0'       -> row 11 , columns 00 and 10
             A1 = 1, A0 = 1, B0 = 0
             meaning : A is 3 and B is even (0 or 2), so A > B
    ```

    Simplified expression
    ```
    F = A1 B1' + A0 B1' B0' + A1 A0 B0'
    ```

    Circuit
    ```
       A1 --|‾‾\
       B1'--|    )--- A1B1' --------+
            |___/                   |
       A0 --|‾‾\                    |---|\
       B1'--|    )--- A0B1'B0' -----+   | )--- F  (A > B)
       B0'--|___/                   |   |/
                                    |  (3-input OR)
       A1 --|‾‾\                    |
       A0 --|    )--- A1A0B0' ------+
       B0'--|___/
    ```

    - This is the standard 2-bit magnitude comparator "greater than" output. The `A < B` output is the mirror image, `A1'B1 + A0'B1B0 + A1'A0'B0`, and `A = B` is `(A1 XNOR B1)(A0 XNOR B0)`.

### 16. Draw the k-map for the equation: *[BOF Assistant Engineer (EEE/ME/CSE) 2021 CMPCT 922 (ET: N/A)]*
   F = A'B'C'D' + A'B'CD' + A'BCD' + A'BCD + AB'C'D' + AB'CD' + ABCD' + ABCD

    Answer: The function is
    ```
       F = A'B'C'D' + A'B'CD' + A'BCD' + A'BCD
         + AB'C'D'  + AB'CD'  + ABCD'  + ABCD
    ```

    Step 1 — convert each term to its minterm number
    ```
       A'B'C'D' = 0000 = m0          AB'C'D' = 1000 = m8
       A'B'CD'  = 0010 = m2          AB'CD'  = 1010 = m10
       A'BCD'   = 0110 = m6          ABCD'   = 1110 = m14
       A'BCD    = 0111 = m7          ABCD    = 1111 = m15

       F(A,B,C,D) = Sigma m(0, 2, 6, 7, 8, 10, 14, 15)
    ```

    Step 2 — draw the K-map
    ```
       AB\CD   00   01   11   10
        00      1    0    0    1        m0  m1  m3  m2
        01      0    0    1    1        m4  m5  m7  m6
        11      0    0    1    1        m12 m13 m15 m14
        10      1    0    0    1        m8  m9  m11 m10
    ```

    Step 3 — group the 1s
    ```
       Group 1 : B'D'  ->  m0 , m2 , m8 , m10

          AB\CD   00   01   11   10
           00     [1]   .    .   [1]
           01      .    .    .    .
           11      .    .    .    .
           10     [1]   .    .   [1]

          Rows AB = 00 and 10 , columns CD = 00 and 10.
          The map wraps in BOTH directions, so these four corner-like
          cells are adjacent. B = 0 and D = 0 throughout  ->  B'D'

       Group 2 : BC    ->  m6 , m7 , m14 , m15

          AB\CD   00   01   11   10
           00      .    .    .    .
           01      .    .   [1]  [1]
           11      .    .   [1]  [1]
           10      .    .    .    .

          Rows AB = 01 and 11 , columns CD = 11 and 10.
          B = 1 and C = 1 throughout  ->  BC
    ```

    Step 4 — the simplified expression
    ```
       F = B'D' + BC
    ```
    - Thirty-two literals have become four.

    Step 5 — verification
    ```
       Covered by B'D' : m0 , m2 , m8 , m10
       Covered by BC   : m6 , m7 , m14 , m15
       Union            : {0, 2, 6, 7, 8, 10, 14, 15}   - exactly the given set

       Check a zero cell :
          m5 = 0101 : B'D' = 0 (B is 1 and D is 1) , BC = 0 (C is 0)
                      -> F = 0     correct, m5 is not in the list
          m3 = 0011 : B'D' = 0 (D is 1) , BC = 0 (B is 0)
                      -> F = 0     correct
    ```

    Step 6 — the logic circuit
    ```
       B ---|>o--- B' ---|‾‾\
                         |    )--- B'D' ---+
       D ---|>o--- D' ---|__/              |---|\
                                           |   | )--- F = B'D' + BC
       B ---------------|‾‾\               |---|/
                        |    )--- BC ------+  (OR)
       C ---------------|__/
    ```
    ```
       Components : 2 inverters , 2 two-input AND gates , 1 two-input OR gate
    ```

    - Note: the `wrap-around` grouping is what makes `B'D'` a four-cell block (the four corners of a 4-variable map are always mutually adjacent) rather than the longer `B'C'D' + B'CD'`.

### 17. F = \bar{A}\bar{B}\bar{C} + A\bar{B}\bar{C} + \bar{A}\bar{B}C + \bar{A}BC + ABC, Simplify using K-map with logic circuit. *[Janata Bank Ltd Senior Officer ( Assistant Network Engineer) 2020 CMPCT 1010-1011 (ET: N/A)]*

Answer: F = A'B'C' + AB'C' + A'B'C + A'BC + ABC

    Step 1 — list the minterms
    ```
       A'B'C' = 000 = m0
       AB'C'  = 100 = m4
       A'B'C  = 001 = m1
       A'BC   = 011 = m3
       ABC    = 111 = m7

       F(A,B,C) = Sigma m(0, 1, 3, 4, 7)
    ```

    Step 2 — K-map (rows A, columns BC in Gray code order)
    ```
       A\BC   00    01    11    10
        0     1     1     1     0        m0  m1  m3  m2
        1     1     0     1     0        m4  m5  m7  m6
    ```

    Step 3 — groupings
    ```
    Loop 1 : A'B'   -> m0, m1
             row A = 0 , columns BC = 00 and 01
             A = 0, B = 0 ; only C changes

    Loop 2 : B'C'   -> m0, m4
             column BC = 00 , both rows
             B = 0, C = 0 ; only A changes

    Loop 3 : BC     -> m3, m7
             column BC = 11 , both rows
             B = 1, C = 1 ; only A changes

       A\BC   00    01    11    10
        0    [1]   [1]   [1]    0
        1    [1]    0    [1]    0
    ```

    Final simplified expression
    ```
    F = A'B' + B'C' + BC
    ```

    Verification
    ```
    A  B  C | original | A'B' + B'C' + BC
    --------+----------+-----------------
    0  0  0 |    1     |   1 + 1 + 0 = 1
    0  0  1 |    1     |   1 + 0 + 0 = 1
    0  1  0 |    0     |   0 + 0 + 0 = 0
    0  1  1 |    1     |   0 + 0 + 1 = 1
    1  0  0 |    1     |   0 + 1 + 0 = 1
    1  0  1 |    0     |   0 + 0 + 0 = 0
    1  1  0 |    0     |   0 + 0 + 0 = 0
    1  1  1 |    1     |   0 + 0 + 1 = 1        identical
    ```

    Logic circuit
    ```
       A ---|>o--- A' ---|‾‾\
                         |    )--- A'B' ---+
       B ---|>o--- B' ---|___/             |
                  |                        |
                  +------|‾‾\              |---|\
                         |    )--- B'C' ---+   | )--- F
       C ---|>o--- C' ---|___/             |   |/
                                           |  (3-input OR)
       B ---|‾‾\                           |
            |    )--- BC --------- --------+
       C ---|__/
    ```

    - Fifteen literals have reduced to six. Note that `m0 is used twice`, in Loop 1 and Loop 2 — overlapping loops are allowed and often give a smaller result.

### 18. f(a, b, c, d) = \bar{a}b\bar{c}\bar{d} + \bar{a}\bar{b}\bar{c}d + \bar{a}b\bar{c}d + ab\bar{c}\bar{d} কে K-map এর সাহায্যে Simplify করুন। *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1038-1039 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) f(a,b,c,d) = a'bc'd' + a'b'c'd + a'bc'd + abc'd'

    Step 1 — list the minterms
    ```
       a'bc'd' = 0100 = m4
       a'b'c'd = 0001 = m1
       a'bc'd  = 0101 = m5
       abc'd'  = 1100 = m12

       f(a,b,c,d) = Sigma m(1, 4, 5, 12)
    ```

    Step 2 — K-map (rows ab, columns cd, both in Gray code order)
    ```
       ab\cd   00    01    11    10
        00     0     1     0     0        m0  m1  m3  m2
        01     1     1     0     0        m4  m5  m7  m6
        11     1     0     0     0        m12 m13 m15 m14
        10     0     0     0     0        m8  m9  m11 m10
    ```

    Step 3 — groupings
    ```
    Loop 1 : a'c'd   -> m1, m5
             rows ab = 00 and 01 , column cd = 01
             a = 0, c = 0, d = 1 ; only b changes

       ab\cd   00    01    11    10
        00     .    [1]    .     .
        01     .    [1]    .     .

    Loop 2 : bc'd'   -> m4, m12
             rows ab = 01 and 11 , column cd = 00
             b = 1, c = 0, d = 0 ; only a changes

       ab\cd   00    01    11    10
        01    [1]    .     .     .
        11    [1]    .     .     .
    ```

    Final simplified expression
    ```
    f(a, b, c, d) = a'c'd + bc'd'
                  = c'(a'd + bd')
    ```

    Verification
    ```
    m1  = 0001 : a'c'd  = 1.1.1 = 1                covered
    m4  = 0100 : bc'd'  = 1.1.1 = 1                covered
    m5  = 0101 : a'c'd  = 1.1.1 = 1                covered
    m12 = 1100 : bc'd'  = 1.1.1 = 1                covered

    m0  = 0000 : a'c'd = 0 (d=0) , bc'd' = 0 (b=0)  ->  f = 0   correct
    m13 = 1101 : a'c'd = 0 (a=1) , bc'd' = 0 (d=1)  ->  f = 0   correct
    ```

    Circuit
    ```
       a' --|‾‾\
       c' --|    )--- a'c'd ---+
       d ---|___/              |---|\
                               |   | )--- f
       b ---|‾‾\               |   |/
       c' --|    )--- bc'd' ---+  (OR)
       d' --|___/
    ```

    - Sixteen literals have reduced to six. Note that `c' appears in both terms`, so the factored form `c'(a'd + bd')` saves one more gate input, though it adds a level of delay.

### 19. (গ) Min term কী? K-map-এর সাহায্যে সরল করুন: $\bar{A}\bar{B}\bar{C} + \bar{A}B + AB\bar{C} + AC$ *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1074 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Minterm
    - A `minterm` is a product (AND) term that contains `every variable of the function exactly once`, either in true or in complemented form.
    - For n variables there are 2^n minterms, and each one is `1 for exactly one row` of the truth table and 0 for all the others.
    ```
    For three variables A, B, C :

       Row  A B C | minterm  | symbol
       -----------+----------+-------
        0   0 0 0 | A'B'C'   | m0
        1   0 0 1 | A'B'C    | m1
        2   0 1 0 | A'BC'    | m2
        3   0 1 1 | A'BC     | m3
        4   1 0 0 | AB'C'    | m4
        5   1 0 1 | AB'C     | m5
        6   1 1 0 | ABC'     | m6
        7   1 1 1 | ABC      | m7
    ```
    - Rule: a variable appears `complemented` where its bit is 0 and `uncomplemented` where its bit is 1.
    - Any function can be written as the `sum of the minterms` of the rows where it is 1 — this is the canonical SOP form. The opposite is the `maxterm`, a sum term used for the canonical POS form.

    Simplification of F = A'B'C' + A'B + ABC' + AC

    Step 1 — expand every term to minterms
    ```
       A'B'C' = 000                  -> m0
       A'B    = 010 , 011            -> m2 , m3
       ABC'   = 110                  -> m6
       AC     = 101 , 111            -> m5 , m7

       F = Sigma m(0, 2, 3, 5, 6, 7)
    ```

    Step 2 — K-map (rows A, columns BC in Gray code order)
    ```
       A\BC   00    01    11    10
        0     1     0     1     1        m0  m1  m3  m2
        1     0     1     1     1        m4  m5  m7  m6
    ```

    Step 3 — groupings
    ```
    Loop 1 : B      -> m2, m3, m6, m7
             columns BC = 11 and 10 , both rows ; B = 1 in all four

       A\BC   00    01    11    10
        0     .     .    [1]   [1]
        1     .     .    [1]   [1]

    Loop 2 : A'C'   -> m0, m2
             row A = 0 , columns BC = 00 and 10 (they wrap around)
             A = 0 and C = 0

    Loop 3 : AC     -> m5, m7
             row A = 1 , columns BC = 01 and 11 ; A = 1 and C = 1
    ```

    Final simplified expression
    ```
    F = B + A'C' + AC
      = B + (A XNOR C)
    ```

    Verification
    ```
    A  B  C | original | B + A'C' + AC
    --------+----------+--------------
    0  0  0 |    1     |  0 + 1 + 0 = 1
    0  0  1 |    0     |  0 + 0 + 0 = 0
    0  1  0 |    1     |  1 + 1 + 0 = 1
    0  1  1 |    1     |  1 + 0 + 0 = 1
    1  0  0 |    0     |  0 + 0 + 0 = 0
    1  0  1 |    1     |  0 + 0 + 1 = 1
    1  1  0 |    1     |  1 + 0 + 0 = 1
    1  1  1 |    1     |  1 + 0 + 1 = 1        identical
    ```

    - The map `wraps around` horizontally, which is what allows m0 and m2 to be grouped even though they sit at opposite ends of the row. Forgetting this wrap-around is the commonest K-map mistake.

   What a K-map is
   ![A Karnaugh map drawn as a grid of cells labelled in Gray code, with adjacent cells differing in only one variable and groups of ones circled to form simplified product terms](images/kmap-gfg.webp)

   *The whole power of a K-map comes from the **Gray-code** labelling: neighbouring cells differ in exactly one variable, so circling two adjacent 1s cancels that variable. A group of 2 removes one variable, 4 removes two, 8 removes three. (Diagram: GeeksforGeeks, "Introduction of K-Map (Karnaugh Map)".)*

### 20. Simplify the expression: $F(A,B,C) = \bar{A}\bar{B}\bar{C} + \bar{A}B + AB\bar{C} + AC$, using k-map. *[DESCO Sub-Assistant Engineer (CSE) 2019 CMPCT 1119 (ET: BUET)]*

Answer: F(A,B,C) = A'B'C' + A'B + ABC' + AC

    Step 1 — expand every term to minterms
    ```
       A'B'C' = 000                  -> m0
       A'B    = 010 , 011            -> m2 , m3
       ABC'   = 110                  -> m6
       AC     = 101 , 111            -> m5 , m7

       F = Sigma m(0, 2, 3, 5, 6, 7)
    ```

    Step 2 — K-map (rows A, columns BC in Gray code order)
    ```
       A\BC   00    01    11    10
        0     1     0     1     1        m0  m1  m3  m2
        1     0     1     1     1        m4  m5  m7  m6
    ```

    Step 3 — groupings
    ```
    Loop 1 : B      -> m2, m3, m6, m7
             the two columns BC = 11 and 10 , both rows

       A\BC   00    01    11    10
        0     .     .    [1]   [1]
        1     .     .    [1]   [1]

    Loop 2 : A'C'   -> m0, m2
             row A = 0 , columns BC = 00 and 10 , wrapping round the edge

       A\BC   00    01    11    10
        0    [1]    .     .    [1]
        1     .     .     .     .

    Loop 3 : AC     -> m5, m7
             row A = 1 , columns BC = 01 and 11

       A\BC   00    01    11    10
        0     .     .     .     .
        1     .    [1]   [1]    .
    ```

    Final simplified expression
    ```
    F = B + A'C' + AC
    ```
    - The last two terms are the XNOR of A and C, so the answer can also be written `F = B + (A XNOR C)`.

    Verification
    ```
    A  B  C | original | B + A'C' + AC
    --------+----------+--------------
    0  0  0 |    1     |       1
    0  0  1 |    0     |       0
    0  1  0 |    1     |       1
    0  1  1 |    1     |       1
    1  0  0 |    0     |       0
    1  0  1 |    1     |       1
    1  1  0 |    1     |       1
    1  1  1 |    1     |       1        identical
    ```

    Circuit
    ```
       A ---|>o--- A' ---|‾‾\
                         |    )--- A'C' ---+
       C ---|>o--- C' ---|___/             |
                                           |---|\
       B ---------------------------------+   | )--- F
                                           |   |/
       A ---|‾‾\                           |  (3-input OR)
            |    )--- AC ------------------+
       C ---|__/
    ```

    - Nine literals have reduced to five. Remember that the K-map `wraps around` at the left and right edges, which is what makes the m0-m2 pair legal.

### 21. (a) Simplify $F(A,B,C,D) = ACD+AB+\bar{D}+A\bar{C}D$ using K-map and draw the simplified circuit diagram. *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1132-1134 (ET: N/A)]*

Answer: F(A, B, C, D) = ACD + AB + D' + AC'D

    Step 1 — expand each term into minterms
    ```
       ACD  = A=1, C=1, D=1     -> m11 , m15
       AB   = A=1, B=1          -> m12 , m13 , m14 , m15
       D'   = D=0               -> m0, m2, m4, m6, m8, m10, m12, m14
       AC'D = A=1, C=0, D=1     -> m9 , m13

       F = Sigma m(0, 2, 4, 6, 8, 9, 10, 11, 12, 13, 14, 15)
    ```

    Step 2 — K-map (rows AB, columns CD in Gray code order)
    ```
       AB\CD   00    01    11    10
        00     1     0     0     1        m0  m1  m3  m2
        01     1     0     0     1        m4  m5  m7  m6
        11     1     1     1     1        m12 m13 m15 m14
        10     1     1     1     1        m8  m9  m11 m10
    ```

    Step 3 — groupings
    ```
    Loop 1 : A    -> m8 to m15 , the two whole rows AB = 11 and 10 (8 cells)
             A = 1 everywhere in them

       AB\CD   00    01    11    10
        00     .     .     .     .
        01     .     .     .     .
        11    [1]   [1]   [1]   [1]
        10    [1]   [1]   [1]   [1]

    Loop 2 : D'   -> the two whole columns CD = 00 and CD = 10 (8 cells)
             D = 0 everywhere in them

       AB\CD   00    01    11    10
        00    [1]    .     .    [1]
        01    [1]    .     .    [1]
        11    [1]    .     .    [1]
        10    [1]    .     .    [1]
    ```

    Final answer
    ```
    F = A + D'
    ```

    Verification of the 0 cells
    ```
       m1 = 0001 : A = 0 , D' = 0   ->  F = 0    correct
       m3 = 0011 : A = 0 , D' = 0   ->  F = 0    correct
       m5 = 0101 : A = 0 , D' = 0   ->  F = 0    correct
       m7 = 0111 : A = 0 , D' = 0   ->  F = 0    correct
    ```
    - The only 0s are the four cells with A = 0 and D = 1, which is exactly `(A + D')' = A'D`.

    Simplified circuit
    ```
       A --------------|\
                       | )--- F = A + D'
       D ---|>o--- D' -|/
    ```
    - The whole expression reduces to `one inverter and one OR gate`. B and C disappear completely — the output does not depend on them at all.

### 22. 7 segment display, a segment consists of BCD code that represent by ABCD, a segment is on by 2,3,5,6,7,8,9. Write the Boolean expression in SOP form and simplify with Kmap. *[Combined Bank ( Sonali, Janata, RAKUB) Senior Officer (IT) 2020]*

Answer: Here the segment is ON for the digits 2, 3, 5, 6, 7, 8 and 9, and the BCD codes 10 to 15 never occur (don't care). So `a = Σm(2,3,5,6,7,8,9) + d(10,11,12,13,14,15)`, and the K-map gives `a = A + C + BD`.

Step 1: Truth table (A is the most significant bit, D is the least)

| Digit | A B C D | a |
|---|---|---|
| 0 | 0 0 0 0 | 0 |
| 1 | 0 0 0 1 | 0 |
| 2 | 0 0 1 0 | 1 |
| 3 | 0 0 1 1 | 1 |
| 4 | 0 1 0 0 | 0 |
| 5 | 0 1 0 1 | 1 |
| 6 | 0 1 1 0 | 1 |
| 7 | 0 1 1 1 | 1 |
| 8 | 1 0 0 0 | 1 |
| 9 | 1 0 0 1 | 1 |
| 10 to 15 | not valid in BCD | X |

Step 2: Boolean expression in SOP form

Write one product term for each row where `a = 1`.
```
a = A'B'CD' + A'B'CD + A'BC'D + A'BCD' + A'BCD + AB'C'D' + AB'C'D
      (2)      (3)      (5)      (6)      (7)      (8)       (9)
```

Step 3: K-map (rows AB, columns CD, both in Gray code order)
```
 AB\CD   00   01   11   10
  00      0    0    1    1        m0   m1   m3   m2
  01      0    1    1    1        m4   m5   m7   m6
  11      X    X    X    X        m12  m13  m15  m14
  10      1    1    X    X        m8   m9   m11  m10
```

Step 4: Grouping (use X as 1 when it makes a bigger group)

| Group | Cells | Term |
|---|---|---|
| 8 cells: two lower rows (AB = 11, 10) | 8, 9, 10, 11, 12, 13, 14, 15 | A |
| 8 cells: two right columns (CD = 11, 10) | 2, 3, 6, 7, 10, 11, 14, 15 | C |
| 4 cells: middle square | 5, 7, 13, 15 | BD |

Final answer:
```
a = A + C + BD
```

Circuit
```
B ---|‾‾\
     |   )--- BD ---\‾‾\
D ---|__/            \   \
A --------------------)   )--- a
C -------------------/___/
      (one 2-input AND, one 3-input OR)
```

Check: digit 1 (0001) gives 0 + 0 + 0 = 0, digit 4 (0100) gives 0, digit 5 (0101) gives BD = 1, digit 8 gives A = 1. All rows match.

Points to note
- On a real 7-segment display the top segment `a` is also ON for the digit 0. The question does not list 0, so we followed the question. If 0 is included, the four corner cells (0, 2, 8, 10) make one more group and `a = A + C + BD + B'D'`.
- Without the don't-care cells the answer would be longer: `a = A'C + A'BD + AB'C'`.
- Always put 10 to 15 as X for a BCD input. This is what makes the expression short.

### 23. Solve the following function using K-map. F (w, x, y, z)= ∑(0,4,5,6,12,14,15) *[Combined Bank Senior Officer (IT) 31.01.2022]*

Answer: F(w, x, y, z) = xz' + w'xy' + w'y'z' + wxy

We place a 1 in the K-map for every given minterm, group the 1s in blocks of 2, 4 or 8, and write one term for each group.

K-map (rows `wx`, columns `yz`, both in Gray code order)
```
   wx\yz   00    01    11    10
    00      1     0     0     0       m0   m1   m3   m2
    01      1     1     0     1       m4   m5   m7   m6
    11      1     0     1     1       m12  m13  m15  m14
    10      0     0     0     0       m8   m9   m11  m10
```

Groups

| Group | Cells | What stays the same | Term |
|---|---|---|---|
| 1 | m4, m6, m12, m14 | x = 1, z = 0 | `xz'` |
| 2 | m4, m5 | w = 0, x = 1, y = 0 | `w'xy'` |
| 3 | m0, m4 | w = 0, y = 0, z = 0 | `w'y'z'` |
| 4 | m14, m15 | w = 1, x = 1, y = 1 | `wxy` |

- Group 1 has four cells. The columns `00` and `10` are neighbours because the map wraps around from left to right.
- m4 is used in three groups and m14 in two groups. This is allowed, because a 1 may be used again to make a group bigger.

Why all four groups are needed

| Cell | Only group that can cover it |
|---|---|
| m0 | `w'y'z'` |
| m5 | `w'xy'` |
| m15 | `wxy` |
| m6 and m12 | `xz'` |

Each term is an essential prime implicant, so no term can be removed.

Final answer: `F = xz' + w'xy' + w'y'z' + wxy`

Points to note
- Write the rows and columns as 00, 01, 11, 10 (not 00, 01, 10, 11). Otherwise neighbouring cells will not differ by only one bit.
- Check: the four terms cover exactly 0, 4, 5, 6, 12, 14 and 15, and no 0 cell is covered.

### 24. Make a boolean expression using Karnaugh map: ∑m = (3,5,7,9,11,13,14,15) *[Combined 3 Bank AE (IT)/ AHME/ SO 24.12.2021 (ET: ANZA)]*

Answer: F(A, B, C, D) = AD + BD + CD + ABC

The largest minterm is 15, so the function has 4 variables. The question does not name them, so we use A, B, C, D (A is the most significant bit).

K-map (rows `AB`, columns `CD`, both in Gray code order)
```
   AB\CD   00    01    11    10
    00      0     0     1     0       m0   m1   m3   m2
    01      0     1     1     0       m4   m5   m7   m6
    11      0     1     1     1       m12  m13  m15  m14
    10      0     1     1     0       m8   m9   m11  m10
```

Groups

| Group | Cells | What stays the same | Term |
|---|---|---|---|
| 1 | m3, m7, m11, m15 | C = 1, D = 1 | `CD` |
| 2 | m5, m7, m13, m15 | B = 1, D = 1 | `BD` |
| 3 | m9, m11, m13, m15 | A = 1, D = 1 | `AD` |
| 4 | m14, m15 | A = 1, B = 1, C = 1 | `ABC` |

Why all four groups are needed
- m3 can be covered only by `CD`.
- m5 can be covered only by `BD`.
- m9 can be covered only by `AD`.
- m14 can be covered only by `ABC`.

So every term is an essential prime implicant and the answer is minimal.

Final answer: `F = AD + BD + CD + ABC`

It can also be written as `F = D(A + B + C) + ABC`.

Points to note
- m15 is used in all four groups. A 1 may be used more than once to make bigger groups.
- m14 has only one neighbour with a 1 (m15), so its group has two cells and its term has three letters.
- A bigger group gives a shorter term: 2 cells give 3 letters, 4 cells give 2 letters, 8 cells give 1 letter (for 4 variables).

### 25. 3. (a) নিচের ফাংশনটিকে কে-ম্যাপে উল্লেখ করুন ও ফাংশনটি সিমপ্লিফাই করুন। *[EGCB Sub-Assistant Engineer (ICT) 2022 (ET: BUET)]*

f(A, B, C) = $\overline{A}\,\overline{B}\,\overline{C} + \overline{A}C + \overline{A}B + BC$

Answer: (Answered in English, as required for IT topics.) The simplified function is `f(A, B, C) = A' + BC`. We first write the function as minterms, then put the 1s in a 3-variable K-map, and then make the largest groups.

Step 1: Find the minterms

A missing variable can be 0 or 1, so a two-variable term covers two cells.

| Term | Values of ABC | Minterms |
|---|---|---|
| `A'B'C'` | 000 | m0 |
| `A'C` | 001, 011 | m1, m3 |
| `A'B` | 010, 011 | m2, m3 |
| `BC` | 011, 111 | m3, m7 |

So `f(A, B, C) = Σm(0, 1, 2, 3, 7)`.

Step 2: Draw the K-map

The columns are in Gray code order (00, 01, 11, 10), so two neighbour cells differ in only one variable.

| A \ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 1 (m0) | 1 (m1) | 1 (m3) | 1 (m2) |
| 1 | 0 (m4) | 0 (m5) | 1 (m7) | 0 (m6) |

Step 3: Make the groups

```
 A\BC    00    01    11    10
       +-----------------------+
  0    |  1     1     1     1  |   Group 1 (quad): m0, m1, m3, m2
       +-----------------------+
  1       0     0     1     0

  Group 2 (pair): m3 and m7, the column BC = 11
```

| Group | Cells | What stays the same | What changes | Term |
|---|---|---|---|---|
| 1 | m0, m1, m2, m3 | A = 0 | B and C | `A'` |
| 2 | m3, m7 | B = 1, C = 1 | A | `BC` |

- The cell m3 is used in both groups. This is allowed, because a bigger group gives a shorter term.

Step 4: Write the result
```
f(A, B, C) = A' + BC
```

Check by Boolean algebra
```
f = A'B'C' + A'C + A'B + BC
  = A'(B'C' + C + B) + BC
  = A'(B'C' + (B + C)) + BC
  = A'((B + C)' + (B + C)) + BC      De Morgan: B'C' = (B + C)'
  = A'(1) + BC
  = A' + BC
```

Check by truth table

| A | B | C | Given f | A' + BC |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

Final answer: `f(A, B, C) = A' + BC`

Points to note
- A group must have 1, 2, 4 or 8 cells. A group of 4 removes two variables, and a group of 2 removes one variable.
- Do not write the column order as 00, 01, 10, 11. Then the neighbour cells are wrong and the groups are wrong.
- Do not take m7 alone. Pairing it with m3 gives `BC` instead of `ABC`.

### 26. 1. (c) Simplify the following expression using K-Map for 5 Variables Σm (0, 2, 4, 7, 8, 10, 12, 16, 18, 20, 23, 24, 25, 26, 27, 28). (5 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

Answer: With variables A, B, C, D, E (A is the most significant bit), the minimal result is `F = C'E' + D'E' + B'CDE + ABC'`.

Step 1 - Draw the map

Five variables need `2^5 = 32` cells. We draw two 4-variable maps, one for `A = 0` (minterms 0 to 15) and one for `A = 1` (minterms 16 to 31). Each cell shows its value and its minterm number.

Map for A = 0
```
  BC\DE  00     01     11     10
   00    1 m0   0 m1   0 m3   1 m2
   01    1 m4   0 m5   1 m7   0 m6
   11    1 m12  0 m13  0 m15  0 m14
   10    1 m8   0 m9   0 m11  1 m10
```

Map for A = 1
```
  BC\DE  00     01     11     10
   00    1 m16  0 m17  0 m19  1 m18
   01    1 m20  0 m21  1 m23  0 m22
   11    1 m28  0 m29  0 m31  0 m30
   10    1 m24  1 m25  1 m27  1 m26
```

Think of the two maps as lying one on top of the other. A cell is also adjacent to the cell in the same position on the other map (the numbers differ by 16). If a group covers the same cells in both maps, `A` disappears from the term.

Step 2 - Make the groups

| Group | Minterms covered | Cells | Common values | Term |
|---|---|---|---|---|
| 1 | 0, 2, 8, 10, 16, 18, 24, 26 | 8 (both maps) | C = 0, E = 0 | `C'E'` |
| 2 | 0, 4, 8, 12, 16, 20, 24, 28 | 8 (both maps) | D = 0, E = 0 | `D'E'` |
| 3 | 7, 23 | 2 (both maps) | B = 0, C = 1, D = 1, E = 1 | `B'CDE` |
| 4 | 24, 25, 26, 27 | 4 (only A = 1 map) | A = 1, B = 1, C = 0 | `ABC'` |

- Group 1 is the four corners of both maps. The top and bottom rows are adjacent, and so are the left and right columns.
- Group 2 is the full first column (`DE = 00`) of both maps.
- Group 3 is one cell in each map in the same position, so only `A` is removed.
- Group 4 is the full last row (`BC = 10`) of the `A = 1` map.

Step 3 - Check that every group is needed

| Minterm | Covered only by |
|---|---|
| 2 | `C'E'` |
| 4 | `D'E'` |
| 7 | `B'CDE` |
| 25 | `ABC'` |

Each group covers at least one minterm that no other group covers. So all four are essential prime implicants, and together they cover all 16 minterms.

Final answer:
```
F(A,B,C,D,E) = C'E' + D'E' + B'CDE + ABC'
```

Points to note
- A group of 8 cells removes 3 variables, 4 cells remove 2, and 2 cells remove 1.
- The column order is Gray code: 00, 01, 11, 10. Writing 00, 01, 10, 11 is the usual mistake.
- `C'E' + D'E'` can also be written as `E'(C' + D')`, but the sum-of-products form above is the standard K-map answer.

## Miscellaneous Off-Topic Content (3)

### 1. Sentence correction -5 *[Bangladesh Bridge Authority Assistant Programmer 12.07.2025 BTBX 92 (ET: IBA)]*
ক) (a+b)^4 - (a-b)^4 = 8ab(a^2+b^2) __(BARC Post: Programmer Exam Taker: BARC Time: 1 Hour; Date: 4 Oct, 2025 Full Marks: 40) [BTBX 161]__

খ) একজন দোকানদার ৭ ১/২% ক্ষতিতে একটি দ্রব্য বিক্রয় করল যদি দ্রব্যটির ক্রয়মূল্য ১০% কম হতো এবংবিক্রয়মূল্য ৩১ টাকা বেশি হতো তাহলে ২০% লাভ হতো। দ্রব্যটির ক্রয়মূল্য কত? __(BARC Post: Programmer Exam Taker: BARC Time: 1 Hour; Date: 4 Oct, 2025 Full Marks: 40) [BTBX 161]__

Answer:
    Sentence Correction (5 sentences):
    - 1. Incorrect: One of the boy is absent. -> Correct: One of the boys is absent.
    - 2. Incorrect: He is senior than me. -> Correct: He is senior to me.
    - 3. Incorrect: I prefer tea than coffee. -> Correct: I prefer tea to coffee.
    - 4. Incorrect: Neither of them were present. -> Correct: Neither of them was present.
    - 5. Incorrect: He died from malaria. -> Correct: He died of malaria.

    ক) প্রমাণ:
    - বামপক্ষ (LHS) $= (a+b)^4 - (a-b)^4 = [(a+b)^2]^2 - [(a-b)^2]^2$
    - $A^2 - B^2 = (A + B)(A - B)$ সূত্র প্রয়োগ করে:
      $$= [(a+b)^2 + (a-b)^2] \times [(a+b)^2 - (a-b)^2]$$
    - আমরা জানি: $(a+b)^2 + (a-b)^2 = 2(a^2+b^2)$ এবং $(a+b)^2 - (a-b)^2 = 4ab$
      $$= [2(a^2 + b^2)] \times [4ab] = 8ab(a^2 + b^2) = \text{RHS (প্রমাণিত)}$$

    খ) সমাধান:
    - ধরি, দ্রব্যটির মূল ক্রয়মূল্য $= 100$ টাকা।
    - $7\frac{1}{2}\% = 7.5\%$ ক্ষতিতে প্রথম বিক্রয়মূল্য $= 100 - 7.5 = 92.5$ টাকা।
    - ক্রয়মূল্য $10\%$ কম হলে নতুন ক্রয়মূল্য $= 100 - 10 = 90$ টাকা।
    - এই মূল্যের ওপর $20\%$ লাভে নতুন বিক্রয়মূল্য $= 90 + (90 \times 0.20) = 90 + 18 = 108$ টাকা।
    - বিক্রয়মূল্যের পার্থক্য $= 108 - 92.5 = 15.5$ টাকা।
    - বিক্রয়মূল্য $15.5$ টাকা বেশি হলে ক্রয়মূল্য $= 100$ টাকা।
    - বিক্রয়মূল্য $31$ টাকা বেশি হলে ক্রয়মূল্য $= \frac{100 \times 31}{15.5} = \frac{100 \times 310}{155} = 200$ টাকা।
    - উত্তর: দ্রব্যটির ক্রয়মূল্য ২০০ টাকা।

### 2. Traversing the tree and calculate Pre-order and post-order from below Tree. *[Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024 CMPCT 397 (ET: JOCL)], [BPDB Assistant Engineer (CSE) 10.05.2024 (ET: BUET)]*

Answer:
- Pre-order: `a, b, e, j, k, n, o, p, f, c, d, g, l, m, h, i`
- Post-order: `j, n, o, p, k, e, f, b, c, l, m, g, h, i, d, a`

The printed question line leaves the figure out; this is the tree from the exam paper.

![Tree with root a. The children of a are b, c and d. The children of b are e and f. The children of e are j and k. The children of k are n, o and p. The children of d are g, h and i. The children of g are l and m. The nodes c, f, h, i, j, l, m, n, o and p are leaves.](images/dld-tree-traversal-bpdb-2024.webp)

*The tree has 16 nodes. Some nodes have three children, so it is a general tree, not a binary tree.*

Read the tree first

| Parent | Children (left to right) |
|---|---|
| `a` (root) | `b`, `c`, `d` |
| `b` | `e`, `f` |
| `e` | `j`, `k` |
| `k` | `n`, `o`, `p` |
| `d` | `g`, `h`, `i` |
| `g` | `l`, `m` |

All other nodes (`c`, `f`, `h`, `i`, `j`, `l`, `m`, `n`, `o`, `p`) are leaves. A leaf is a node with no children.

The two rules

To traverse a tree means to visit every node exactly once. A subtree is a node together with everything below it.

| Traversal | Rule for every node | Easy way to remember |
|---|---|---|
| Pre-order | visit the node, then its subtrees from left to right | parent first |
| Post-order | finish all its subtrees from left to right, then visit the node | parent last |

(a) Pre-order: write the parent first

Write a node as soon as you reach it. Then go down to its leftmost child. When a branch ends, go back up and take the next child.

| Step | What we do | Output so far |
|---|---|---|
| 1 | Visit the root `a` | `a` |
| 2 | Go to `b`, the first child of `a` | `a b` |
| 3 | Go to `e`, the first child of `b` | `a b e` |
| 4 | Visit `j`. It is a leaf, so go back to `e` | `a b e j` |
| 5 | Visit `k`, then its children `n`, `o`, `p` | `a b e j k n o p` |
| 6 | `e` is finished. Visit `f`, the next child of `b` | `a b e j k n o p f` |
| 7 | `b` is finished. Visit `c`, the next child of `a` | `a b e j k n o p f c` |
| 8 | Visit `d`, the last child of `a` | `a b e j k n o p f c d` |
| 9 | Visit `g`, then its children `l`, `m` | `a b e j k n o p f c d g l m` |
| 10 | Visit `h` and `i`, the other children of `d` | `a b e j k n o p f c d g l m h i` |

(b) Post-order: write the parent last

Go down to the leftmost leaf first. Write a node only when all its children are already written.

| Step | What we do | Output so far |
|---|---|---|
| 1 | Go down `a`, `b`, `e` without writing them. Visit the leaf `j` | `j` |
| 2 | `k` has children, so visit `n`, `o`, `p` first | `j n o p` |
| 3 | The children of `k` are done. Visit `k` | `j n o p k` |
| 4 | `j` and `k` are done. Visit their parent `e` | `j n o p k e` |
| 5 | Visit the leaf `f` | `j n o p k e f` |
| 6 | `e` and `f` are done. Visit their parent `b` | `j n o p k e f b` |
| 7 | Visit the leaf `c` | `j n o p k e f b c` |
| 8 | Go down `d`, `g` without writing them. Visit `l`, `m` | `j n o p k e f b c l m` |
| 9 | `l` and `m` are done. Visit their parent `g` | `j n o p k e f b c l m g` |
| 10 | Visit the leaves `h` and `i` | `j n o p k e f b c l m g h i` |
| 11 | `g`, `h`, `i` are done. Visit their parent `d` | `j n o p k e f b c l m g h i d` |
| 12 | `b`, `c`, `d` are done. Visit the root `a` | `j n o p k e f b c l m g h i d a` |

The algorithms
```
PreOrder(node):                         PostOrder(node):
  visit(node)                             for each child, left to right:
  for each child, left to right:              PostOrder(child)
      PreOrder(child)                     visit(node)
```

Only the place of `visit(node)` changes. Each traversal visits every node once, so the time is `O(n)` for `n` nodes.

Points to note
- Quick check: both lists must have all 16 nodes. The root `a` is first in pre-order and last in post-order.
- The leaves come in the same order in both lists: `j, n, o, p, f, c, l, m, h, i`.
- Common mistake: writing `k` before `n`, `o`, `p` in post-order. A parent always comes after all its children.
- In-order (left, root, right) is not defined in the usual way for a general tree, because a node with three children has no single "middle" place for the root.
- Use: pre-order helps to copy a tree (parent is made first). Post-order helps to delete a tree (children are removed first).

### 3. If you are CEO of a software company. You need a software from following three options: *[North-West Power Generation Company Limited Assistant Manager (ICT) 24.02.2024 BTBX 372 (ET: BUET)]*
(a) Buy: Buy a software with cost 50 Lakh. (b) Building: Developed by developer cost 30 lakhs, possibility is 30% to develop complete software. (c) Modification: Buy and small modifications cost 30 lakh, for large modifications cost 80% increase.

    Answer: (This is a software-engineering decision question that appears inside the digital-logic file.)

    The three options and their expected cost

| Option | Description | Cost | Risk |
|---|---|---|---|
| **(a) Buy** | buy a ready commercial product (COTS) | **50 lakh**, fixed | **none** — certain cost, certain delivery |
| **(b) Build** | develop in house | **30 lakh**, but only a **30%** chance of completing successfully | **70% chance of failure** |
| **(c) Buy and modify** | buy, then customise | **30 lakh** for small modifications; **+80%** for large ones → **30 × 1.80 = 54 lakh** | moderate — the size of the modification is not known in advance |

    Expected-cost analysis of option (b)
    ```
    With probability 0.30 : the project succeeds           -> 30 lakh
    With probability 0.70 : the project fails, and the
                            software must still be bought  -> 30 + 50 = 80 lakh

    Expected cost = (0.30 x 30) + (0.70 x 80)
                  = 9 + 56
                  = 65 lakh
    ```
    - **This is the key figure.** The 30 lakh price tag on option (b) is misleading: a failed project does not make the requirement disappear, so the money is spent **and** the product still has to be bought. On expected cost, building is the **most** expensive of the three, not the cheapest.

    Comparing all three on expected cost

| Option | Expected cost | Certainty |
|---|---|---|
| **(c) Buy and modify, small changes** | **30 lakh** | moderate |
| (c) Buy and modify, large changes | 54 lakh | moderate |
| **(a) Buy** | **50 lakh** | **total** |
| **(b) Build** | **65 lakh** | poor — 70% failure risk |

    Recommendation
    - **Choose (c), buy and modify**, provided the required customisation can be fixed as **"small"** in the contract. At 30 lakh it is cheaper than buying outright, and even its worst case (54 lakh) is only slightly above option (a).
    - If the modification cannot be bounded — if "large" is likely — **choose (a), buy**. At a certain 50 lakh it beats (c)'s worst case of 54 lakh and avoids all project risk.
    - **Reject (b), build.** A 70% failure probability makes its expected cost the highest of the three, and the schedule risk is on top of that.

    What a CEO would weigh beyond the arithmetic
    - **Time to delivery** — buy is immediate, build is slowest.
    - **Fit to requirements** — build gives an exact fit, buy gives the vendor's design.
    - **Source code and intellectual property** — who owns it, and can it be maintained in ten years?
    - **Vendor lock-in** and the vendor's own survival.
    - **In-house capability** — the 30% success rate is itself a statement about the team, and it should be improved before the next such decision.
    - **Total cost of ownership** — licences, support, training and future changes, not just the purchase price.

    Points to note
    - The decisive technique is **expected monetary value**: `Σ (probability × cost)` for each branch, then choose the smallest. Quoting the headline 30 lakh for option (b) without weighting it by the 70% failure risk is the trap this question sets.
    - Expected value is the right criterion only when the amounts are **survivable**. For a one-off decision that could bankrupt the company, the **worst case** matters more than the average.

# Boolean Algebra & De Morgan’s Theorem (24)

## 1. (a) State De-Morgan’s law with an appropriate example. *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 488 (ET: N/A)]*

Answer: `De Morgan's laws` say how a complement is distributed over an AND or an OR. They are the most used rules in digital design, because they let AND be turned into OR and back.

   The two laws
   ```
   Law 1 :  (A . B)' = A' + B'        the complement of a product is the sum of the complements
   Law 2 :  (A + B)' = A' . B'        the complement of a sum is the product of the complements
   ```
   - In words: `break the bar and change the sign`. Break the long bar over the expression and swap AND with OR.

   Proof by truth table (both laws)
   ```
   A  B | A.B | (A.B)' | A+B | (A+B)' | A' | B' | A'+B' | A'.B'
   -----+-----+--------+-----+--------+----+----+-------+------
   0  0 |  0  |   1    |  0  |   1    | 1  | 1  |   1   |   1
   0  1 |  0  |   1    |  1  |   0    | 1  | 0  |   1   |   0
   1  0 |  0  |   1    |  1  |   0    | 0  | 1  |   1   |   0
   1  1 |  1  |   0    |  1  |   0    | 0  | 0  |   0   |   0
   ```
   - `(A.B)'` matches `A'+B'` in every row (Law 1); `(A+B)'` matches `A'.B'` in every row (Law 2).

   Example — simplify an expression
   ```
      F = (A + B'C)'
        = A' . (B'C)'            Law 2
        = A' . (B + C')          Law 1
        = A'B + A'C'
   ```

   Gate equivalence
   ```
      NAND = bubbled OR                 NOR = bubbled AND

      A ---|‾‾\               A ---|>o---|\
           |    )o--- (AB)'  ==          | )--- A' + B'
      B ---|__/               B ---|>o---|/

      A ---|\                 A ---|>o---|‾‾\
           | )o--- (A+B)'    ==          |    )--- A'.B'
      B ---|/                 B ---|>o---|__/
   ```

   - Why it matters: these laws are what make `NAND and NOR universal gates` (e.g. `A+B = (A'.B')'` builds an OR from NAND alone), and they extend to any number of variables: `(A.B.C)' = A'+B'+C'`.

   The gates behind the law
   ![Logic gate symbols and truth tables for AND, OR, NOT, NAND and NOR](images/logic-gates-gfg.webp)

   *De Morgan in words: **the complement of a product is the sum of the complements**, and vice versa. In symbols, (A·B)′ = A′ + B′ and (A + B)′ = A′·B′. In gates, a NAND equals an OR with inverted inputs, and a NOR equals an AND with inverted inputs. (Diagram: GeeksforGeeks, "Logic Gates".)*

## 2. AB + (A(\overline{BC}))(AC + \overline{B}C) *[NPCBL Junior Assistant Manager (ICT) 2022 CMPCT 643 (ET: BUET)]*

Answer: The expression is
   ```
   F = AB + (A . (BC)') . (AC + B'C)
   ```

   Step 1 — simplify the second bracket
   ```
      AC + B'C = C(A + B')                distributive law
   ```

   Step 2 — expand (BC)'
   ```
      (BC)' = B' + C'                     De Morgan's law
   ```

   Step 3 — build the product term
   ```
      A . (BC)' . C(A + B')
    = A . (B' + C') . C . (A + B')
    = A . C . (B' + C') . (A + B')

      A.C.C' = 0 , so the C' part vanishes :
      (B' + C') . C = B'C + C'C = B'C + 0 = B'C

    = A . B'C . (A + B')
    = AB'C . (A + B')
    = A.A.B'C + A.B'.B'C            distributive
    = AB'C + AB'C                   since A.A = A and B'.B' = B'
    = AB'C
   ```

   Step 4 — combine with the first term
   ```
      F = AB + AB'C
        = A(B + B'C)
        = A(B + C)                   since X + X'Y = X + Y
      F = AB + AC
   ```

   Verification by truth table
   ```
   A  B  C | original | AB + AC
   --------+----------+--------
   0  0  0 |    0     |    0
   0  0  1 |    0     |    0
   0  1  0 |    0     |    0
   0  1  1 |    0     |    0
   1  0  0 |    0     |    0
   1  0  1 |    1     |    1
   1  1  0 |    1     |    1
   1  1  1 |    1     |    1        identical
   ```
   ```
   F = Sigma m(5, 6, 7)
   ```

   Simplified circuit
   ```
      B ---|\
           | )--- B + C ---|‾‾\
      C ---|/               |    )--- F = A(B + C)
                       A ---|__/
   ```
   - Or, as a two-level SOP, `F = AB + AC` needs two AND gates and one OR gate.
   - Laws used: De Morgan, distributive, `X.X' = 0`, `X.X = X`, and the absorption form `X + X'Y = X + Y`.

## 3. Simplify Y = A\bar{B} + \overline{(\bar{A} + B)}C in digital logic design. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 671 (ET: N/A)]*

Answer: The expression is
   ```
   Y = AB' + (A' + B)' C
   ```

   Step 1 — apply De Morgan to the complemented bracket
   ```
      (A' + B)' = (A')' . B'          De Morgan : (X + Y)' = X'Y'
                = A . B'              double complement
   ```

   Step 2 — substitute
   ```
      Y = AB' + (AB')C
        = AB' + AB'C
   ```

   Step 3 — factor and absorb
   ```
      Y = AB'(1 + C)
        = AB' . 1                     since 1 + C = 1
      Y = AB'
   ```

   Verification
   ```
   A  B  C | (A'+B)' | AB' | Y = AB' + (A'+B)'C
   --------+---------+-----+-------------------
   0  0  0 |    0    |  0  |         0
   0  0  1 |    0    |  0  |         0
   0  1  0 |    0    |  0  |         0
   0  1  1 |    0    |  0  |         0
   1  0  0 |    1    |  1  |         1
   1  0  1 |    1    |  1  |         1
   1  1  0 |    0    |  0  |         0
   1  1  1 |    0    |  0  |         0
   ```
   ```
   Y = Sigma m(4, 5) = AB'
   ```
   - The output does not depend on C at all, so the whole C input can be removed from the circuit.

   Simplified circuit
   ```
      A ---------------|‾‾\
                       |    )--- Y = AB'
      B ---|>o--- B' --|__/
   ```

   - Laws used: De Morgan `(X + Y)' = X'Y'`, double complement `(X')' = X`, distributive, and `1 + X = 1`. The absorption law `X + XY = X` gives the same result in one step, since `AB' + AB'C = AB'`.

## 4. X+\bar{X}Y = ? *[CAAB Assistant Programmer (AP) 2022 CMPCT 726 (ET: N/A)]*

Answer: The identity is
   ```
   X + X'Y = X + Y
   ```
   - This is the `absorption law` in its second form, sometimes called the redundancy law.

   Algebraic proof
   ```
      X + X'Y
    = (X + X')(X + Y)            distributive law : A + BC = (A+B)(A+C)
    = 1 . (X + Y)                since X + X' = 1
    = X + Y
   ```

   Alternative proof
   ```
      X + X'Y
    = X.1 + X'Y
    = X(1 + Y) + X'Y             since 1 + Y = 1
    = X + XY + X'Y
    = X + Y(X + X')
    = X + Y.1
    = X + Y
   ```

   Verification by truth table
   ```
   X  Y | X' | X'Y | X + X'Y | X + Y
   -----+----+-----+---------+------
   0  0 | 1  |  0  |    0    |   0
   0  1 | 1  |  1  |    1    |   1
   1  0 | 0  |  0  |    1    |   1
   1  1 | 0  |  0  |    1    |   1
   ```
   - The last two columns are identical, so the identity holds.

   Why it works in plain words
   - If `X = 1`, the whole expression is already 1, and the second term adds nothing.
   - If `X = 0`, then `X' = 1`, so `X'Y` becomes `Y`.
   - Either way the result is `X + Y`.

   The dual form
   ```
      X . (X' + Y) = X . Y
   ```
   - Every Boolean identity has a dual, obtained by swapping AND with OR and 0 with 1.

   Related absorption laws worth remembering
   ```
      X + XY  = X
      X(X + Y) = X
      X + X'Y = X + Y
      X(X' + Y) = XY
   ```
   - These four remove redundant terms quickly and are the fastest route through most simplification questions.

## 5. (a) Simplify the following Boolean expression: (x+y+xy)(x+z) *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 890-891 (ET: N/A)]*

    Answer: Simplify `(x + y + xy)(x + z)`.

    Step 1 — simplify the first bracket
    ```
       x + y + xy
     = x + y(1 + x)       factor y out of  y + xy
     = x + y . 1          because 1 + x = 1   (annulment law for OR)
     = x + y
    ```
    - A shorter route to the same place is the **absorption law**: `y + xy = y`, so `x + y + xy = x + y` directly.

    Step 2 — multiply out the two brackets
    ```
       (x + y)(x + z)
     = xx + xz + xy + yz        distributive law
     = x  + xz + xy + yz        because xx = x   (idempotent law)
     = x(1 + z + y) + yz        factor x out of the first three terms
     = x . 1 + yz               because 1 + z + y = 1
     = x + yz
    ```

    **Final answer:** `(x + y + xy)(x + z) = x + yz`

    Verification by truth table

| x | y | z | `x+y+xy` | `x+z` | product | `x + yz` |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | **0** | **0** |
| 0 | 0 | 1 | 0 | 1 | **0** | **0** |
| 0 | 1 | 0 | 1 | 0 | **0** | **0** |
| 0 | 1 | 1 | 1 | 1 | **1** | **1** |
| 1 | 0 | 0 | 1 | 1 | **1** | **1** |
| 1 | 0 | 1 | 1 | 1 | **1** | **1** |
| 1 | 1 | 0 | 1 | 1 | **1** | **1** |
| 1 | 1 | 1 | 1 | 1 | **1** | **1** |

    - The last two columns match in all 8 rows, so the simplification is correct.

    The laws used

| Law | Statement |
|---|---|
| Absorption | `y + xy = y` and `y(y + x) = y` |
| Annulment (OR) | `1 + x = 1` |
| Idempotent | `xx = x` and `x + x = x` |
| Distributive | `x(y + z) = xy + xz` |
| **Distribution (the useful identity)** | **`(x + y)(x + z) = x + yz`** |

    Points to note
    - The identity **`(x + y)(x + z) = x + yz`** is worth memorising — it is the OR-form of the distributive law and has no equivalent in ordinary algebra, where `(x+y)(x+z) ≠ x + yz`.
    - Simplification matters practically: `x + yz` needs **one AND and one OR gate**, while the original expression needs five gates. Fewer gates means lower cost, less power and less propagation delay.

## 6. (b) Simplify the following expression using Boolean Algebra: \bar{x}\bar{y}z + \bar{x}yz + x\bar{y} *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 890 (ET: N/A)]*

Answer: The expression is
   ```
      x'y'z + x'yz + xy'
   ```

   Step 1 — combine the first two terms
   ```
      x'y'z + x'yz
    = x'z(y' + y)
    = x'z . 1
    = x'z                              since y' + y = 1
   ```

   Step 2 — the expression becomes
   ```
      F = x'z + xy'
   ```
   - No further reduction is possible: the two terms share no variable in the same form, and neither absorbs the other.

   Final answer
   ```
      F = x'z + xy'
   ```

   Verification
   ```
   x  y  z | x'y'z | x'yz | xy' | original | x'z + xy'
   --------+-------+------+-----+----------+----------
   0  0  0 |   0   |  0   |  0  |    0     |     0
   0  0  1 |   1   |  0   |  0  |    1     |     1
   0  1  0 |   0   |  0   |  0  |    0     |     0
   0  1  1 |   0   |  1   |  0  |    1     |     1
   1  0  0 |   0   |  0   |  1  |    1     |     1
   1  0  1 |   0   |  0   |  1  |    1     |     1
   1  1  0 |   0   |  0   |  0  |    0     |     0
   1  1  1 |   0   |  0   |  0  |    0     |     0
   ```
   ```
      F = Sigma m(1, 3, 4, 5)
   ```

   K-map check
   ```
      x\yz   00    01    11    10
       0     0     1     1     0        m0  m1  m3  m2
       1     1     1     0     0        m4  m5  m7  m6

      Loop x'z : row x = 0 , columns yz = 01 and 11   ->  x'z
      Loop xy' : row x = 1 , columns yz = 00 and 01   ->  xy'
   ```
   - Both loops are 2-cell groups, and the two-term answer is confirmed as minimal.

   Circuit
   ```
      x ---|>o--- x' ---|‾‾\
                        |    )--- x'z ---+
      z ----------------|___/            |---|\
                                         |   | )--- F
      x ----------------|‾‾\             |   |/
                        |    )--- xy' ---+  (OR)
      y ---|>o--- y' ---|___/
   ```
   - Laws used: distributive to factor `x'z`, and `y + y' = 1`. Seven literals have reduced to four.

## 7. Simplify the Boolean expression: AB\bar{C}D + \bar{A}\bar{B}\bar{C}D + ABCD + \bar{A}\bar{B}CD + ABC\bar{D} + \bar{A}\bar{B}C\bar{D} *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 CMPCT 876 (ET: BUET)]*

Answer: The expression is
   ```
      ABC'D + A'B'C'D + ABCD + A'B'CD + ABCD' + A'B'CD'
   ```

   Step 1 — group the terms with the same AB pattern
   ```
      AB terms  :  ABC'D + ABCD + ABCD'
      A'B' terms:  A'B'C'D + A'B'CD + A'B'CD'
   ```

   Step 2 — simplify the AB group
   ```
      ABC'D + ABCD = ABD(C' + C) = ABD
      ABCD  + ABCD' = ABC(D + D') = ABC

      AB group = ABD + ABC = AB(C + D)
   ```
   - `ABCD` is used twice, which is allowed since `X + X = X`.

   Step 3 — simplify the A'B' group, the same way
   ```
      A'B'C'D + A'B'CD = A'B'D(C' + C) = A'B'D
      A'B'CD  + A'B'CD' = A'B'C(D + D') = A'B'C

      A'B' group = A'B'D + A'B'C = A'B'(C + D)
   ```

   Step 4 — combine
   ```
      F = AB(C + D) + A'B'(C + D)
        = (C + D)(AB + A'B')
        = (C + D) . (A XNOR B)
   ```

   Final answer
   ```
      F = AB(C + D) + A'B'(C + D)  =  (AB + A'B')(C + D)  =  (A XNOR B)(C + D)
   ```
   - In pure SOP form: `F = ABC + ABD + A'B'C + A'B'D`.
   - Twenty-four literals have reduced to eight, or to a factored form with six.

   Verification
   ```
      F = Sigma m(1, 2, 3, 13, 14, 15)

      m1  = 0001 : A'B'D = 1
      m2  = 0010 : A'B'C = 1
      m3  = 0011 : both
      m13 = 1101 : ABD = 1
      m14 = 1110 : ABC = 1
      m15 = 1111 : both

      m0 = 0000 : A'B' = 1 but C + D = 0  ->  F = 0        correct
      m5 = 0101 : C + D = 1 but A XNOR B = 0  ->  F = 0    correct
   ```

   Circuit
   ```
      A ---|\
           | ))o--- (A XNOR B) ---|‾‾\
      B ---|/                      |    )--- F
                                   |___/
      C ---|\                      |
           | )--- C + D -----------+
      D ---|/
   ```
   - Laws used: `X + X' = 1`, `X + X = X`, and the distributive law to factor `(C + D)` out of both groups.

## 8. Simplify the Boolean expression as possible: AB\bar{C}D + ABCD + \bar{A}BD *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 CMPCT 867 (ET: BUET)]*

Answer: The expression is
   ```
      ABC'D + ABCD + A'BD
   ```

   Step 1 — combine the first two terms
   ```
      ABC'D + ABCD
    = ABD(C' + C)
    = ABD . 1
    = ABD                              since C' + C = 1
   ```

   Step 2 — combine what remains
   ```
      ABD + A'BD
    = BD(A + A')
    = BD . 1
    = BD                               since A + A' = 1
   ```

   Final answer
   ```
      F = BD
   ```
   - Eleven literals have reduced to two.

   Verification
   ```
      ABC'D + ABCD + A'BD  =  Sigma m(5, 7, 13, 15)

      ABC'D = 1101 = m13
      ABCD  = 1111 = m15
      A'BD  = 0101 , 0111 = m5 , m7

      BD    = B=1 , D=1  ->  m5 (0101), m7 (0111), m13 (1101), m15 (1111)
   ```
   - The same four minterms, so the simplification is correct.

   K-map check
   ```
      AB\CD   00    01    11    10
       00     0     0     0     0
       01     0     1     1     0        m5  m7
       11     0     1     1     0        m13 m15
       10     0     0     0     0

      One 4-cell loop covering rows AB = 01 and 11, columns CD = 01 and 11
      B stays 1 and D stays 1  ->  BD
   ```

   Circuit
   ```
      B ---|‾‾\
           |    )--- F = BD
      D ---|__/
   ```
   - A single AND gate replaces three 4-input AND gates and one OR gate. A and C disappear completely — the output does not depend on them.

## 9. (ক) নিম্নলিখিত Boolean Function টি সংক্ষিপ্ত আকারে লিখুন: F(A, B, C, D) = \bar{A}\,\bar{B}\bar{C} + \bar{B}C\bar{D} + \bar{A}\bar{B}C\bar{D} + A\bar{B}\bar{C} *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 773 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The function is
   ```
   F(A,B,C,D) = A'B'C' + B'CD' + A'B'CD' + AB'C'
   ```

   Step 1 — remove the redundant term
   ```
      B'CD' + A'B'CD'
    = B'CD'(1 + A')
    = B'CD'                            since 1 + A' = 1

      F = A'B'C' + B'CD' + AB'C'
   ```

   Step 2 — combine the two C' terms
   ```
      A'B'C' + AB'C'
    = B'C'(A' + A)
    = B'C'                             since A' + A = 1

      F = B'C' + B'CD'
   ```

   Step 3 — factor B' and absorb
   ```
      F = B'(C' + CD')
        = B'(C' + D')                  since X' + XY = X' + Y
      F = B'C' + B'D'
        = B'(C' + D')
        = B'(CD)'                      De Morgan
   ```

   Final answer
   ```
   F = B'C' + B'D'  =  B'(C' + D')  =  B'(CD)'
   ```

   Verification
   ```
      F = Sigma m(0, 1, 2, 8, 9, 10)

      m0  = 0000 : B'C' = 1        m8  = 1000 : B'C' = 1
      m1  = 0001 : B'C' = 1        m9  = 1001 : B'C' = 1
      m2  = 0010 : B'D' = 1        m10 = 1010 : B'D' = 1

      m3  = 0011 : B' = 1 but C = 1 and D = 1  ->  F = 0   correct
      m4  = 0100 : B = 1  ->  F = 0                        correct
   ```

   K-map check
   ```
      AB\CD   00    01    11    10
       00     1     1     0     1
       01     0     0     0     0
       11     0     0     0     0
       10     1     1     0     1

      Loop B'C' : rows AB = 00 and 10 , columns CD = 00 and 01
      Loop B'D' : rows AB = 00 and 10 , columns CD = 00 and 10
   ```
   - Both loops are 4-cell groups, confirming the two-term answer.

   Circuit
   ```
      C ---|‾‾\
           |    )o--- (CD)' ---|‾‾\
      D ---|___/                |    )--- F
                                |___/
      B ---|>o--- B' -----------+
   ```
   - Twelve literals have reduced to four, and the circuit is one NAND plus one inverter and one AND gate.

## 10. (b) Use Algebraic manipulation to convert the following equation to sum-of-product form: y(z + \bar{w}) + x(\bar{z} + \bar{y})\bar{w} + (zw)(\overline{xy}) *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 797 (ET: N/A)]*

   Answer: The expression is
   $$F = y(z + \bar{w}) + x(\bar{z} + \bar{y})\bar{w} + (zw)(\overline{xy})$$

   The laws used
   - **Distributive law:** `a(b + c) = ab + ac`
   - **De Morgan's theorem:** `(xy)' = x' + y'` and `(x + y)' = x'y'`

   Step 1 — expand the first term
   ```
   y(z + w')  =  yz + yw'            distributive law
   ```

   Step 2 — expand the second term
   ```
   x(z' + y')w'  =  (xz' + xy')w'    distributive law
                 =  xz'w' + xy'w'    distributive again
   ```

   Step 3 — expand the third term, using De Morgan's theorem first
   ```
   (xy)'      =  x' + y'             De Morgan
   zw(xy)'    =  zw(x' + y')
              =  x'zw + y'zw         distributive law
   ```

   Step 4 — collect every product term and OR them together
   $$F = yz + y\bar{w} + x\bar{z}\bar{w} + x\bar{y}\bar{w} + \bar{x}zw + \bar{y}zw$$

   - This is the required **Sum-of-Products (SOP)** form: each term is a **product (AND)** of literals, and all the terms are **summed (ORed)** together.

   Checking the form
   ```
   term 1 : y z         - a product of 2 literals
   term 2 : y w'        - a product of 2 literals
   term 3 : x z' w'     - a product of 3 literals
   term 4 : x y' w'     - a product of 3 literals
   term 5 : x' z w      - a product of 3 literals
   term 6 : y' z w      - a product of 3 literals
   all six ORed together  ->  valid SOP
   ```

   Points to note
   - The question asks only to **convert to SOP**, not to minimise. SOP form and **minimal** SOP form are different things: minimising would require expanding every term to canonical minterms over `w, x, y, z` and then using a 4-variable K-map.
   - **SOP vs POS:** a Sum of Products is an OR of ANDs (`AB + CD`); a Product of Sums is an AND of ORs (`(A+B)(C+D)`). Read which one the question wants.
   - **De Morgan's theorem is the step most often skipped.** `(xy)'` is **not** `x'y'` — it is `x' + y'`. The bar over a product becomes a **sum** of bars, and vice versa.

## 11. AB\bar{C}D + \bar{A}BD + ABCD convert it into minimum lateral. *[SGFL Assistant General Engineer 2021 CMPCT 935 (ET: BUET)]*

Answer: The expression is
    ```
       ABC'D + A'BD + ABCD
    ```
    - "Minimum literal" form means the expression with the smallest total count of variable appearances.

    Step 1 — combine the two terms that differ only in C
    ```
       ABC'D + ABCD
     = ABD(C' + C)
     = ABD . 1
     = ABD                              since C' + C = 1
    ```

    Step 2 — combine what remains, which differ only in A
    ```
       ABD + A'BD
     = BD(A + A')
     = BD . 1
     = BD                               since A + A' = 1
    ```

    Final answer
    ```
       F = BD
    ```
    ```
       literals before : 4 + 3 + 4 = 11
       literals after  : 2
    ```

    Verification
    ```
       ABC'D = 1101 = m13
       ABCD  = 1111 = m15
       A'BD  = 0101 , 0111 = m5 , m7

       F = Sigma m(5, 7, 13, 15)

       BD = B=1 and D=1  ->  0101, 0111, 1101, 1111 = m5, m7, m13, m15
    ```
    - Exactly the same set of minterms, so the reduction is correct.

    K-map check
    ```
       AB\CD   00    01    11    10
        00     0     0     0     0
        01     0    [1]   [1]    0        m5  m7
        11     0    [1]   [1]    0        m13 m15
        10     0     0     0     0

       One 4-cell loop : rows AB = 01 and 11 , columns CD = 01 and 11
       B stays 1, D stays 1  ->  BD
    ```

    Circuit
    ```
       B ---|‾‾\
            |    )--- F = BD
       D ---|__/
    ```
    - One AND gate replaces three multi-input AND gates and a 3-input OR gate. `A and C disappear` — the output does not depend on them at all.

## 12. Simply the following function: ABCD + \bar{A}BD + AB\bar{C}D *[DPDC ( Technical part) Junior Assistant Manager (ICT) 2020 CMPCT 972 (ET: BUET)]*

Answer: The expression is
    ```
       ABCD + A'BD + ABC'D
    ```

    Step 1 — combine the two terms that differ only in C
    ```
       ABCD + ABC'D
     = ABD(C + C')
     = ABD . 1
     = ABD                              since C + C' = 1
    ```

    Step 2 — combine what remains, which differ only in A
    ```
       ABD + A'BD
     = BD(A + A')
     = BD . 1
     = BD                               since A + A' = 1
    ```

    Final answer
    ```
       F = BD
    ```

    Verification
    ```
       ABCD  = 1111 = m15
       A'BD  = 0101 , 0111 = m5 , m7
       ABC'D = 1101 = m13

       F = Sigma m(5, 7, 13, 15)

       BD covers B=1, D=1  ->  0101, 0111, 1101, 1111       same set
    ```

    K-map check
    ```
       AB\CD   00    01    11    10
        00     0     0     0     0
        01     0    [1]   [1]    0
        11     0    [1]   [1]    0
        10     0     0     0     0

       A single 4-cell loop gives BD
    ```

    Truth check of one 0 cell
    ```
       m4 = 0100 : A=0, B=1, C=0, D=0
       ABCD = 0 , A'BD = 0 (D=0) , ABC'D = 0   ->  F = 0
       BD   = 1 . 0 = 0                        ->  F = 0     correct
    ```

    Circuit
    ```
       B ---|‾‾\
            |    )--- F = BD
       D ---|__/
    ```
    - Eleven literals reduce to two, and the whole circuit becomes a single AND gate. Both `A and C are redundant`.

## 13. De-Morgans Law গুলো বর্ণনা করুন। *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1022 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) `De Morgan's laws` state how a complement bar is removed from over an AND or an OR term. They are the most used rules in digital logic design.

    The two laws
    ```
    Law 1 :  (A . B)' = A' + B'
             The complement of a product equals the sum of the complements.

    Law 2 :  (A + B)' = A' . B'
             The complement of a sum equals the product of the complements.
    ```
    - The working rule: `break the bar and change the operation`. AND becomes OR, OR becomes AND.

    Proof of Law 1
    ```
    A  B | A.B | (A.B)' | A' | B' | A'+B'
    -----+-----+--------+----+----+------
    0  0 |  0  |   1    | 1  | 1  |   1
    0  1 |  0  |   1    | 1  | 0  |   1
    1  0 |  0  |   1    | 0  | 1  |   1
    1  1 |  1  |   0    | 0  | 0  |   0
    ```

    Proof of Law 2
    ```
    A  B | A+B | (A+B)' | A' | B' | A'.B'
    -----+-----+--------+----+----+------
    0  0 |  0  |   1    | 1  | 1  |   1
    0  1 |  1  |   0    | 1  | 0  |   0
    1  0 |  1  |   0    | 0  | 1  |   0
    1  1 |  1  |   0    | 0  | 0  |   0
    ```
    - In both cases the two right-hand columns match exactly.

    Extension to n variables
    ```
       (A . B . C)' = A' + B' + C'
       (A + B + C)' = A' . B' . C'
    ```

    Gate interpretation
    ```
       NAND is a bubbled OR              NOR is a bubbled AND

       A ---|‾‾\                A ---|>o---|\
            |    )o--- (AB)' ==            | )--- A' + B'
       B ---|__/                B ---|>o---|/

       A ---|\                  A ---|>o---|‾‾\
            | )o--- (A+B)'   ==            |    )--- A' . B'
       B ---|/                  B ---|>o---|__/
    ```

    Example
    ```
       F = (A + B'C)'
         = A' . (B'C)'          Law 2
         = A' . (B + C')        Law 1
         = A'B + A'C'
    ```

    Importance
    - The laws are what make `NAND and NOR universal gates`: `A + B = (A'.B')'` builds an OR from NAND alone.
    - They convert a two-level AND-OR circuit into an all-NAND circuit with no change of structure.
    - They also let a designer move bubbles across a circuit diagram, which is how real schematics are simplified.

   গেইটে ডি মরগান
   ![Truth tables and symbols for the AND, OR, NOT, NAND and NOR gates](images/logic-gates-gfg.webp)

   *ডি মরগানের সূত্র দুটি গেইটের ভাষায়: **NAND = inverted-input OR**, আর **NOR = inverted-input AND**। ছবিটির সত্যক সারণি মিলিয়ে দেখলেই প্রমাণ হয়ে যায়। (Diagram: GeeksforGeeks, "Logic Gates".)*

## 14. (ক) বুলিয়ান অ্যালজেবরার সাহায্যে সরল করুন: $\overline{x+y(x+z)}$ *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1073 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The expression is
    ```
       ( x + y(x + z) )'
    ```

    Step 1 — simplify what is inside the bar first
    ```
       x + y(x + z)
     = x + xy + yz                      distributive law
     = x(1 + y) + yz
     = x . 1 + yz                       since 1 + y = 1
     = x + yz
    ```
    - The `absorption law` `x + xy = x` gives the same result in one step.

    Step 2 — take the complement using De Morgan
    ```
       (x + yz)'
     = x' . (yz)'                       Law 2 : (A + B)' = A'B'
     = x' . (y' + z')                   Law 1 : (AB)' = A' + B'
     = x'y' + x'z'                      distributive
    ```

    Final answer
    ```
       F = x'(y' + z')  =  x'y' + x'z'  =  x'(yz)'
    ```

    Verification
    ```
    x  y  z | x+y(x+z) | complement | x'y' + x'z'
    --------+----------+------------+------------
    0  0  0 |    0     |     1      |  1 + 1 = 1
    0  0  1 |    0     |     1      |  1 + 1 = 1
    0  1  0 |    0     |     1      |  0 + 1 = 1
    0  1  1 |    1     |     0      |  0 + 0 = 0
    1  0  0 |    1     |     0      |  0 + 0 = 0
    1  0  1 |    1     |     0      |  0 + 0 = 0
    1  1  0 |    1     |     0      |  0 + 0 = 0
    1  1  1 |    1     |     0      |  0 + 0 = 0
    ```
    ```
       F = Sigma m(0, 1, 2)
    ```
    - The last two columns agree in every row.

    Circuit
    ```
       y ---|‾‾\
            |    )o--- (yz)' ---|‾‾\
       z ---|___/                |    )--- F
                                 |___/
       x ---|>o--- x' -----------+
    ```
    - One NAND, one inverter and one AND gate.
    - Laws used: distributive, absorption `x + xy = x`, `1 + y = 1`, and both forms of De Morgan.

## 15. (খ) প্রমাণ করুন: $A \oplus B = AB + \bar{A}\bar{B}$ *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1073-1074 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The statement to prove is
    ```
       A (+) B  =  AB + A'B'
    ```
    - This is `false as written`. The right-hand side is `XNOR`, not XOR. The correct identities are
    ```
       XOR  :  A (+) B      = A'B + AB'
       XNOR : (A (+) B)'    = AB + A'B'
    ```

    Proof by truth table
    ```
    A  B | A (+) B | A'B + AB' | AB + A'B'
    -----+---------+-----------+----------
    0  0 |    0    |     0     |     1
    0  1 |    1    |     1     |     0
    1  0 |    1    |     1     |     0
    1  1 |    0    |     0     |     1
    ```
    - Column 2 matches column 3, so `A (+) B = A'B + AB'`.
    - Column 4 is the exact opposite of column 2, so `AB + A'B' = (A (+) B)'`, the XNOR.

    Algebraic proof that AB + A'B' is the complement of XOR
    ```
       (A (+) B)'
     = (A'B + AB')'
     = (A'B)' . (AB')'                  De Morgan
     = (A + B') . (A' + B)              De Morgan again
     = AA' + AB + B'A' + B'B            distributive
     = 0 + AB + A'B' + 0                since AA' = 0 and BB' = 0
     = AB + A'B'                        proved
    ```

    Algebraic proof of the correct XOR identity
    ```
       A (+) B = A'B + AB'

       Meaning : the output is 1 when the inputs differ.
       A'B  is 1 when A = 0 and B = 1
       AB'  is 1 when A = 1 and B = 0
       Their sum covers exactly the two rows where A and B differ.
    ```

    Symbols
    ```
       A ---|\                       A ---|\
            | ))--- A (+) B               | ))o-- (A (+) B)'
       B ---|/                       B ---|/
            XOR                           XNOR
    ```

    - If the question intends the statement as printed, the correct exam answer is to say that `AB + A'B'` is the `XNOR` (equivalence) function, and that XOR is `A'B + AB'`. XNOR is used in comparators, because it outputs 1 when the two bits are equal.

## 16. (ক) তিন চলকের De Morgan's উপপাদ্য দুইটি লিখুন এবং Truth table-এর সাহায্যে প্রমাণ করুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1074 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) De Morgan's theorems for three variables are
    ```
    Theorem 1 :  (A . B . C)' = A' + B' + C'
    Theorem 2 :  (A + B + C)' = A' . B' . C'
    ```
    - The rule in words: `break the bar and change the operation` — AND becomes OR and OR becomes AND, and every variable is complemented.

    Proof of Theorem 1 by truth table
    ```
    A  B  C | A.B.C | (A.B.C)' | A' | B' | C' | A'+B'+C'
    --------+-------+----------+----+----+----+---------
    0  0  0 |   0   |    1     | 1  | 1  | 1  |    1
    0  0  1 |   0   |    1     | 1  | 1  | 0  |    1
    0  1  0 |   0   |    1     | 1  | 0  | 1  |    1
    0  1  1 |   0   |    1     | 1  | 0  | 0  |    1
    1  0  0 |   0   |    1     | 0  | 1  | 1  |    1
    1  0  1 |   0   |    1     | 0  | 1  | 0  |    1
    1  1  0 |   0   |    1     | 0  | 0  | 1  |    1
    1  1  1 |   1   |    0     | 0  | 0  | 0  |    0
    ```
    - The column `(A.B.C)'` and the column `A'+B'+C'` are identical in all eight rows, so Theorem 1 is proved.

    Proof of Theorem 2 by truth table
    ```
    A  B  C | A+B+C | (A+B+C)' | A' | B' | C' | A'.B'.C'
    --------+-------+----------+----+----+----+---------
    0  0  0 |   0   |    1     | 1  | 1  | 1  |    1
    0  0  1 |   1   |    0     | 1  | 1  | 0  |    0
    0  1  0 |   1   |    0     | 1  | 0  | 1  |    0
    0  1  1 |   1   |    0     | 1  | 0  | 0  |    0
    1  0  0 |   1   |    0     | 0  | 1  | 1  |    0
    1  0  1 |   1   |    0     | 0  | 1  | 0  |    0
    1  1  0 |   1   |    0     | 0  | 0  | 1  |    0
    1  1  1 |   1   |    0     | 0  | 0  | 0  |    0
    ```
    - Identical in all eight rows, so Theorem 2 is proved.

    Gate interpretation
    ```
       3-input NAND  =  3-input OR with all inputs inverted

       A ---|‾‾\               A ---|>o---|\
       B ---|    )o--- (ABC)'      B ---|>o---| )--- A'+B'+C'
       C ---|___/               C ---|>o---|/

       3-input NOR   =  3-input AND with all inputs inverted

       A ---|\                 A ---|>o---|‾‾\
       B ---| )o--- (A+B+C)'   B ---|>o---|    )--- A'.B'.C'
       C ---|/                 C ---|>o---|___/
    ```
    - Importance: these theorems are why `NAND and NOR are universal gates`, letting an AND-OR circuit be converted into an all-NAND circuit without changing its structure.

## 17. Simplify the following Boolean expression: $F = \bar{A}C + A\bar{B} + B\bar{C} + ABC$ *[DESCO Assistant Engineer (CSE) 2019 CMPCT 1118 (ET: BUET)]*

Answer: The expression is
    ```
       F = A'C + AB' + BC' + ABC
    ```

    Step 1 — expand every term into minterms
    ```
       A'C  = 001 , 011                  -> m1 , m3
       AB'  = 100 , 101                  -> m4 , m5
       BC'  = 010 , 110                  -> m2 , m6
       ABC  = 111                        -> m7

       F = Sigma m(1, 2, 3, 4, 5, 6, 7)
    ```
    - Every minterm except `m0 (000)` is present.

    Step 2 — recognise the result
    ```
       F = 1 for every input except A = B = C = 0
       F' = A'B'C'
       F  = (A'B'C')' = A + B + C           De Morgan
    ```

    Step 3 — the same result algebraically
    ```
       F = A'C + AB' + BC' + ABC

       AB' + ABC = A(B' + BC) = A(B' + C)   since X' + XY = X' + Y
                 = AB' + AC

       F = A'C + AC + AB' + BC'
         = C(A' + A) + AB' + BC'
         = C + AB' + BC'
         = C + AB' + B                      since C + BC' = C + B
         = C + B + A                        since B + AB' = B + A
       F = A + B + C
    ```

    K-map check
    ```
       A\BC   00    01    11    10
        0     0     1     1     1        m0  m1  m3  m2
        1     1     1     1     1        m4  m5  m7  m6

       Loop A : the whole row A = 1
       Loop B : columns BC = 11 and 10 , both rows
       Loop C : columns BC = 01 and 11 , both rows

       F = A + B + C
    ```

    Final answer
    ```
       F = A + B + C
    ```
    - Nine literals have reduced to three, and four AND gates plus an OR gate become a single 3-input OR gate.

    Circuit
    ```
       A ---|\
       B ---| )--- F = A + B + C
       C ---|/
    ```

## 18. Construct a truth table for the following function: $(r \lor (q \land \neg p)) \land \neg(r \land (q \land \neg p))$ is the same as $r \oplus (q \land \neg p)$ where $\lor = \text{OR}, \land = \text{AND}, \neg = \text{NOT}, \oplus = \text{XOR}$ *[Combined 3 Banks Assistant Programmer 2018 CMPCT 1198 (ET: N/A)]*

Answer: The expression is
    ```
       ( r OR (q AND NOT p) )  AND  NOT( r AND (q AND NOT p) )
    ```
    - Let `t = q AND NOT p`, so the expression is `(r OR t) AND NOT(r AND t)`.
    - That pattern — "at least one is true, but not both" — is the definition of `exclusive OR`. So the claim is that the expression equals `r XOR t`.

    Truth table
    ```
    p  q  r | ¬p | t = q ^ ¬p | r v t | r ^ t | ¬(r ^ t) | (r v t) ^ ¬(r ^ t) | r (+) t
    --------+----+------------+-------+-------+----------+--------------------+--------
    0  0  0 | 1  |     0      |   0   |   0   |    1     |         0          |    0
    0  0  1 | 1  |     0      |   1   |   0   |    1     |         1          |    1
    0  1  0 | 1  |     1      |   1   |   0   |    1     |         1          |    1
    0  1  1 | 1  |     1      |   1   |   1   |    0     |         0          |    0
    1  0  0 | 0  |     0      |   0   |   0   |    1     |         0          |    0
    1  0  1 | 0  |     0      |   1   |   0   |    1     |         1          |    1
    1  1  0 | 0  |     0      |   0   |   0   |    1     |         0          |    0
    1  1  1 | 0  |     0      |   1   |   0   |    1     |         1          |    1
    ```
    - The last two columns are identical in all eight rows, so the two expressions are equivalent.

    Algebraic proof
    ```
       (r + t)(rt)'
     = (r + t)(r' + t')                 De Morgan
     = rr' + rt' + tr' + tt'            distributive
     = 0 + rt' + r't + 0                since rr' = 0 and tt' = 0
     = rt' + r't
     = r (+) t                          the definition of XOR
    ```

    Substituting back
    ```
       t = q . p'

       F = r (+) (q . p')
         = r'(qp') + r(qp')'
         = qp'r' + r(q' + p)
         = p'qr' + q'r + pr
    ```

    Result as minterms in p, q, r
    ```
       F = Sigma m(1, 2, 5, 7)

       m1 = 001 , m2 = 010 , m5 = 101 , m7 = 111
    ```
    - Matches the rows where the truth table gives 1.

    - Point worth noting: `(X + Y)(XY)'` is one of the standard alternative forms of XOR, along with `X'Y + XY'` and `(X (+) Y) = (X' + Y')(X + Y)`. Recognising it saves the whole truth table in an exam.

## 19. Trouth table construction for $f(A,B,C,D) = (A+B) \oplus (CD)$ *[DESCO Assistant Engineer (CSE) 2016 CMPCT 1268 (ET: N/A)]*

Answer: The function is
    ```
       f(A, B, C, D) = (A + B) (+) (C . D)
    ```
    - Let `X = A + B` (an OR gate) and `Y = C . D` (an AND gate). Then `f = X (+) Y`, which is 1 when X and Y `differ`.

    Truth table
    ```
    A  B  C  D | X = A+B | Y = CD | f = X (+) Y
    -----------+---------+--------+------------
    0  0  0  0 |    0    |   0    |     0
    0  0  0  1 |    0    |   0    |     0
    0  0  1  0 |    0    |   0    |     0
    0  0  1  1 |    0    |   1    |     1
    0  1  0  0 |    1    |   0    |     1
    0  1  0  1 |    1    |   0    |     1
    0  1  1  0 |    1    |   0    |     1
    0  1  1  1 |    1    |   1    |     0
    1  0  0  0 |    1    |   0    |     1
    1  0  0  1 |    1    |   0    |     1
    1  0  1  0 |    1    |   0    |     1
    1  0  1  1 |    1    |   1    |     0
    1  1  0  0 |    1    |   0    |     1
    1  1  0  1 |    1    |   0    |     1
    1  1  1  0 |    1    |   0    |     1
    1  1  1  1 |    1    |   1    |     0
    ```
    ```
       f = Sigma m(3, 4, 5, 6, 8, 9, 10, 12, 13, 14)
    ```

    Boolean expression
    ```
       f = X'Y + XY'
         = (A + B)'(CD) + (A + B)(CD)'
         = A'B'CD + (A + B)(C' + D')          De Morgan
         = A'B'CD + AC' + AD' + BC' + BD'
    ```

    K-map check
    ```
       AB\CD   00    01    11    10
        00     0     0     1     0        m0  m1  m3  m2
        01     1     1     0     1        m4  m5  m7  m6
        11     1     1     0     1        m12 m13 m15 m14
        10     1     1     0     1        m8  m9  m11 m10

       Loop AC'  : rows AB = 11, 10 , columns CD = 00, 01   -> AC'  (m8,m9,m12,m13)
       Loop AD'  : rows AB = 11, 10 , columns CD = 00, 10   -> AD'  (m8,m10,m12,m14)
       Loop BC'  : rows AB = 01, 11 , columns CD = 00, 01   -> BC'  (m4,m5,m12,m13)
       Loop BD'  : rows AB = 01, 11 , columns CD = 00, 10   -> BD'  (m4,m6,m12,m14)
       Cell m3   : A'B'CD , isolated
    ```

    Circuit
    ```
       A ---|\
            | )--- X = A + B ---|\
       B ---|/                  | ))--- f
                                |
       C ---|‾‾\                |
            |    )--- Y = CD ---|/
       D ---|__/
    ```
    - Three gates only: one OR, one AND and one XOR.

    - Point worth noting: writing the function as `X (+) Y` first, then filling in X and Y column by column, is far faster and safer than expanding all sixteen minterms by hand. The output is 1 in ten of the sixteen rows, so the SOP form is long while the gate-level form stays tiny.

## 20. 4: (iii) DeMorgan's Duality Formula লিখ এবং উদাহরণ দাও। *[Dhaka Electric Supply Company PLC Sub- Assistant Engineer (Computer) 15.05.2026]*

Answer: (Answered in English, as required for IT topics.) De Morgan's theorem has two laws: `(A + B)' = A' . B'` and `(A . B)' = A' + B'`. The two laws are duals of each other: if we swap AND with OR in one law, we get the other law.

De Morgan's two laws
```
Law 1 :  (A + B)' = A' . B'
         The complement of a sum (OR) = the product (AND) of the complements.

Law 2 :  (A . B)' = A' + B'
         The complement of a product (AND) = the sum (OR) of the complements.
```
- Easy rule to remember: `break the bar, change the sign`. The bar over the whole term breaks into a bar over each variable, and `+` becomes `.` (or `.` becomes `+`).
- In gate language: a NOR gate = an AND gate with inverted inputs, and a NAND gate = an OR gate with inverted inputs.

What is the duality principle?
- The `dual` of a Boolean expression is made by swapping `+` (OR) with `.` (AND), and swapping `0` with `1`.
- The variables and their complements (the bars) stay exactly as they are.
- `Duality principle`: if a Boolean equation is true, its dual is also true. So we prove one form and get the other form free.

| Change | In the expression | In its dual |
|---|---|---|
| OR / AND | `+` | `.` |
| AND / OR | `.` | `+` |
| Constants | `0` / `1` | `1` / `0` |
| Variables and bars | `A`, `A'` | unchanged |

Why De Morgan's laws are a dual pair
```
Law 1 :  (A + B)' = A' . B'
          swap + and .   (bars stay)
Law 2 :  (A . B)' = A' + B'
```
- So once Law 1 is proved, Law 2 is true by duality. This is why the two laws together are often called De Morgan's duality.

Proof of Law 1 by truth table
```
A  B | A+B | (A+B)' | A' | B' | A'.B'
-----+-----+--------+----+----+------
0  0 |  0  |   1    | 1  | 1  |   1
0  1 |  1  |   0    | 1  | 0  |   0
1  0 |  1  |   0    | 0  | 1  |   0
1  1 |  1  |   0    | 0  | 0  |   0
```
- The columns `(A+B)'` and `A'.B'` match in every row, so Law 1 is true. Law 2 follows by duality (its own table also matches).

Extension to more variables
```
(A + B + C + ...)' = A' . B' . C' ...
(A . B . C . ...)' = A' + B' + C' ...
```

Example 1: simplify using De Morgan's laws
```
F  = (A + B'C)'
   = A' . (B'C)'        Law 1  (complement of a sum)
   = A' . (B + C')      Law 2  (complement of a product), and B'' = B
   = A'B + A'C'
```

Example 2: dual of an equation
```
Equation :  A + A'B = A + B
Dual     :  A . (A' + B) = A . B
```
- Check the dual: `A(A' + B) = AA' + AB = 0 + AB = AB`. It is true, as the duality principle says.

Example 3: complement of a function using duality
- De Morgan and duality together give a quick rule: the complement `F'` = the dual of `F` with every literal complemented.
```
F            = A + B'C
Dual of F    = A . (B' + C)
Complement   = A' . (B + C')        (complement each literal)
```
- This matches Example 1, where `(A + B'C)'` also came out as `A'(B + C')`.

Points to note
- In a dual, only the operators and the constants change. Never complement the variables while taking a dual; that is the most common mistake.
- Dual and complement are different: the complement also flips every variable.
- De Morgan's laws are why NAND and NOR are universal gates.
- Keep the original brackets when taking a dual: `A + BC` becomes `A . (B + C)`, not `A . B + C`.

## 21. (৭) নিচের সমীকরনটির সরল করুন ও বর্তণী অংকন করুন।৫ S= ABCi+ABCi+ABCi+ABCi *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

Answer: This is the SUM output of a full adder. With its complement bars restored, `S = A'B'Ci + A'BCi' + AB'Ci' + ABCi`, and it simplifies to `S = A ⊕ B ⊕ Ci` (A XOR B XOR Ci). The circuit is two 2-input XOR gates.

A note on the printed expression
- On the source the bars (complements) over the letters are lost, so all four terms read `ABCi`. Taken literally, `ABCi + ABCi + ABCi + ABCi = ABCi` by the idempotent law (`X + X = X`), and the circuit would be one 3-input AND gate.
- Four product terms with `A`, `B` and the carry-in `Ci`, named `S`, is the standard full-adder sum. So the question means the four minterms where an ODD number of inputs is 1:
```
S = A'B'Ci + A'BCi' + AB'Ci' + ABCi        ( ' means NOT, the bar )
```

Step-by-step simplification
```
S = A'B'Ci + A'BCi' + AB'Ci' + ABCi

  = Ci (A'B' + AB)  +  Ci' (A'B + AB')        group by Ci and Ci'

  A'B + AB'  = A ⊕ B                          definition of XOR
  A'B' + AB  = (A ⊕ B)'                       definition of XNOR

  = Ci (A ⊕ B)'  +  Ci' (A ⊕ B)

  Let X = A ⊕ B:
  = X'Ci + XCi'  = X ⊕ Ci                     XOR again

S = A ⊕ B ⊕ Ci
```

Check with the truth table
```
A  B  Ci | number of 1s | S
---------+--------------+---
0  0  0  |      0       | 0
0  0  1  |      1       | 1   A'B'Ci
0  1  0  |      1       | 1   A'BCi'
0  1  1  |      2       | 0
1  0  0  |      1       | 1   AB'Ci'
1  0  1  |      2       | 0
1  1  0  |      2       | 0
1  1  1  |      3       | 1   ABCi
```
- S is 1 exactly when an odd number of inputs is 1. That is the rule of a 3-input XOR, so `S = A ⊕ B ⊕ Ci` matches every row.

Circuit (বর্তনী)
```
         +-------+
A ------>|       |
         | XOR 1 |---- A ⊕ B ----+
B ------>|       |               |    +-------+
         +-------+               +--->|       |
                                      | XOR 2 |----> S = A ⊕ B ⊕ Ci
Ci ---------------------------------->|       |
                                      +-------+
```
- Gate 1: XOR of `A` and `B` gives `A ⊕ B`.
- Gate 2: XOR of that result and `Ci` gives `S`.
- Without simplification the same function needs 3 NOT gates, four 3-input AND gates and one 4-input OR gate. The simplified form needs only 2 XOR gates.

Points to note
- `Ci` = carry in; `S` = sum bit of a full adder. The carry out is `Co = AB + Ci(A ⊕ B)`.
- `A'B + AB' = A ⊕ B` (XOR) and `A'B' + AB = (A ⊕ B)'` (XNOR) are the two identities used.
- If the expression is read exactly as printed (no bars), the answer is simply `S = ABCi`, a single 3-input AND gate.

## 22. 2 (c) Simplify the following circuit: 4 *[46th BCS Computer Science (971) (ET: BPSC)]*

F = A'B'C + AB'C + ABC' + ABC

Answer: The simplified function is `F = AB + B'C`. The original needs four 3-input AND gates and one 4-input OR gate. The simplified one needs only two 2-input AND gates, one OR gate and one NOT gate.

A note on the question: it says "circuit", but what is printed is the output equation of the circuit. So we simplify the equation and then draw the smaller circuit.

Step-by-step simplification
```
F = A'B'C + AB'C + ABC' + ABC

  = B'C(A' + A) + AB(C' + C)      take out the common parts
  = B'C . 1     + AB . 1          because X + X' = 1
  = AB + B'C
```

Check with a K-map
```
          BC
        00   01   11   10
A = 0    0    1    0    0
A = 1    0    1    1    1

Group 1: column 01 (A'B'C and AB'C)      -> B'C
Group 2: row A = 1, columns 11 and 10    -> AB
```
- The two 1s in cells `101` and `111` could also make a pair, `AC`. But both cells are already covered, so `AC` is redundant (this is the consensus theorem) and we leave it out.

Check with a truth table

| A | B | C | Original F | AB | B'C | AB + B'C |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 | 0 | 1 |

The two columns match in all 8 rows, so the answer is correct.

Simplified circuit
```
A ----------------+-----+
                  | AND |---- AB ----+
B ---+------------+-----+            |   +----+
     |                               +---| OR |---- F = AB + B'C
     +--[NOT]-- B'--+-----+          +---|    |
                    | AND |-- B'C ---+   +----+
C ------------------+-----+
```

Points to note
- `F = AB + B'C` works like a 2-to-1 multiplexer with B as the select line: when `B = 1` the output is `A`, and when `B = 0` the output is `C`.
- Always check that every 1 of the K-map is covered, then remove any group that covers nothing new.

## 23. Simplify: (A + AB)(B + AB) *[BKKB Assistant Programmer 21.08.2026]*

Answer: (A + AB)(B + AB) = AB.

The rule used is the absorption law: X + XY = X. It holds because X + XY = X(1 + Y) = X · 1 = X.

Step by step
```
F = (A + AB)(B + AB)

First bracket :  A + AB = A(1 + B) = A . 1 = A
Second bracket:  B + AB = B(1 + A) = B . 1 = B

F = A . B = AB
```

Check by multiplying out
```
(A + AB)(B + AB) = AB + A.AB + AB.B + AB.AB
                 = AB + AB + AB + AB        (since X.X = X)
                 = AB                       (since X + X = X)
```

Truth table

| A | B | AB | A + AB | B + AB | (A + AB)(B + AB) |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 | 1 |

The last column is the same as the AB column, so the answer is right.

Points to note
- The whole circuit needs only one 2-input AND gate. The original form needs two OR gates and more than one AND gate.
- Laws used: distributive (X + XY = X(1 + Y)), null (1 + Y = 1) and identity (X · 1 = X).

## 24. (h) h. X+X'Y=? *[CAAB Assistant Programmer (AP) 2022 (ET: N/A)]*

Answer: `X + X'Y = X + Y`

Proof by Boolean algebra
```
X + X'Y
= (X + X')(X + Y)        distributive law:  A + BC = (A + B)(A + C)
= 1 . (X + Y)            complement law:    X + X' = 1
= X + Y                  identity law:      1 . A = A
```

Another way
```
X + X'Y
= X(1 + Y) + X'Y         because 1 + Y = 1
= X + XY + X'Y
= X + Y(X + X')
= X + Y . 1
= X + Y
```

Check with the truth table

| X | Y | X' | X'Y | X + X'Y | X + Y |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 | 1 | 1 |

The last two columns are the same in every row, so the answer is correct.

In simple words: if `X` is 1, the result is 1 already. If `X` is 0, then `X' = 1`, so the result is simply `Y`. Both cases together are `X OR Y`.

Final answer: `X + Y`

Points to note
- The result needs only one OR gate. The first form needs a NOT, an AND and an OR gate.
- The dual rule is `X(X' + Y) = XY`.
- Do not mix it with the absorption law `X + XY = X`. The bar on the second `X` makes the difference.

# Sequential Circuits (Latches & Flip-Flops) (21)

## Counters & Clock Circuits (10)

### 1. (b) Design a 4-bit ring counter using flip-flops. Write down its working principle using. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 CMPCT 687 (ET: N/A)]*

Answer: A `ring counter` is a shift register whose output is fed back to its input, so a single 1 circulates round the ring. A 4-bit ring counter has `4 states`, one per flip-flop.

   Circuit — 4 D flip-flops in a loop
   ```
           +-------+     +-------+     +-------+     +-------+
      +--->|  D  Q |---->|  D  Q |---->|  D  Q |---->|  D  Q |---+
      |    |       |     |       |     |       |     |       |   |
      |    | FF0   |     | FF1   |     | FF2   |     | FF3   |   |
      |    +---^---+     +---^---+     +---^---+     +---^---+   |
      |        |             |             |             |       |
      |       CLK           CLK           CLK           CLK      |
      |                                                          |
      +----------------------------------------------------------+
                       Q3 fed back to D0
   ```
   ```
      D0 = Q3      D1 = Q0      D2 = Q1      D3 = Q2
   ```
   - A `PRESET` on FF0 and `CLEAR` on the other three load the starting pattern `1000`. Without this the counter can start in an all-zero state and stay there forever.

   Working principle
   - On every clock edge, each flip-flop copies its left neighbour's value. The single 1 therefore moves one place to the right, and the last output wraps round to the first.
   ```
   Clock | Q0 Q1 Q2 Q3
   ------+-------------
   init  |  1  0  0  0        loaded by PRESET / CLEAR
     1   |  0  1  0  0
     2   |  0  0  1  0
     3   |  0  0  0  1
     4   |  1  0  0  0        back to the start
   ```
   - `Modulus = 4` for 4 flip-flops. In general an n-bit ring counter has n states, whereas an n-bit binary counter has 2^n.

   Timing diagram
   ```
      CLK   __|‾|__|‾|__|‾|__|‾|__|‾|__

      Q0    ‾‾‾‾|___________________|‾‾‾

      Q1    ____|‾‾‾‾|________________

      Q2    _________|‾‾‾‾|___________

      Q3    ______________|‾‾‾‾|______
   ```
   - Only one output is HIGH at a time, and each stays HIGH for exactly one clock period.

   Points to note
   - `Self-decoding`: each state is already a single active line, so no decoder is needed. This is why ring counters drive stepper motors and time-slot sequencers directly.
   - `Wasteful of flip-flops`: 4 flip-flops give only 4 states instead of 16.
   - Not `self-starting` — a wrong pattern circulates forever, so the reset circuit is essential.
   - A `Johnson counter` (twisted ring) feeds back `Q3'` instead of Q3 and doubles the count to 2n = 8 states with the same four flip-flops.

   The ring counter idea
   ![A shift register made of flip-flops in series, each one passing its stored bit to the next on every clock pulse](images/shift-register-gfg.png)

   *A ring counter is a shift register with its output fed back to its input. Load a single 1 into it and that 1 walks round the ring, so an n-bit ring counter has exactly n states — no decoding gates needed. (Diagram: GeeksforGeeks, "Shift Registers in Digital Logic".)*

### 2. Given a 100MHz clock signal derive a circuit using T-flip flops of generate 50MHz and 25MHz clock signals. Draw a timing diagram for all the three clock signal. *[Titas Gas Assistant Engineer (CSE) 2021 CMPCT 823-824 (ET: BUET)]*

Answer: A `T flip-flop` with T tied to logic 1 toggles on every active clock edge. Its output therefore completes one full cycle for every `two` input cycles, so it divides the frequency by 2.

   Circuit — two T flip-flops in cascade
   ```
         T=1              T=1
          |                |
      +---v-----+      +---v-----+
      | T    Q  |--+-->| T    Q  |--+--> 25 MHz
      |         |  |   |         |  |
      |  FF1    |  |   |  FF2    |  |
      +----^----+  |   +----^----+  |
           |       |        |       |
      100 MHz      +-- 50 MHz       +-- output of FF2
       CLK              (also feeds FF2's clock)
   ```
   ```
      FF1 : clocked by 100 MHz  ->  Q1 = 50 MHz
      FF2 : clocked by Q1 (50 MHz) -> Q2 = 25 MHz
   ```

   Frequency calculation
   ```
      Input clock          f0 = 100 MHz     period T0 = 10 ns

      After FF1  f1 = f0 / 2 = 100 / 2 = 50 MHz     period T1 = 20 ns
      After FF2  f2 = f1 / 2 =  50 / 2 = 25 MHz     period T2 = 40 ns
   ```
   - General rule: `n` toggle flip-flops in cascade divide the frequency by `2^n`.

   Timing diagram
   ```
                 10 ns
                |<-->|
      100 MHz   _|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_
                 ^   ^   ^   ^   ^   ^   ^   ^        rising edges

      50 MHz    __|‾‾‾|___|‾‾‾|___|‾‾‾|___|‾‾‾|__
                 |<-- 20 ns -->|
                 toggles on every rising edge of the 100 MHz clock

      25 MHz    __|‾‾‾‾‾‾‾|_______|‾‾‾‾‾‾‾|______
                 |<------ 40 ns ------>|
                 toggles on every rising edge of the 50 MHz signal
   ```
   - Each waveform is a `square wave with a 50 % duty cycle`, which is one reason toggle-based division is preferred over gating.

   Building a T flip-flop if only JK or D is available
   ```
      JK flip-flop : tie J = K = 1                 -> toggles every edge
      D flip-flop  : connect D to Q'                -> toggles every edge

           +--------+
      +--->| D    Q |---+---> output
      |    |        |   |
      |    |     Q' |---+
      |    +---^----+   |
      |        |        |
      |       CLK       |
      +-----------------+
   ```

   Points to note
   - This two-stage circuit is exactly a `2-bit asynchronous (ripple) counter` (Q1 = LSB, Q2 = MSB). Since FF2 is clocked by FF1's output, delays `add up`; for two stages at 100 MHz this is not a concern, but a long chain would use a `synchronous` counter instead. A third stage would give 12.5 MHz, a fourth 6.25 MHz, and so on.

### 3. There are different types of clocks available in the market. What type of clock will you use to reduce the cost of SGFL Company? *[SGFL Assistant General Engineer 2021 CMPCT 937 (ET: BUET)]*

Answer: The question asks which clock scheme is `cheapest` to build for a company's digital system. The answer depends on what the clock has to do.

   For a digital counter or divider — use an `asynchronous (ripple) clock`
   - In a ripple counter only the first flip-flop receives the external clock; each later stage is clocked by the previous stage's output.
   ```
      CLK ---> FF0 ---> FF1 ---> FF2 ---> FF3
                Q0       Q1       Q2       Q3
   ```
   - Why it is cheaper:
   ```
   No clock distribution network is needed        -> less wiring, smaller PCB
   No combinational next-state logic per stage    -> fewer gates
   Lower dynamic power, since only one flip-flop
      switches at the fastest rate                -> smaller supply, less cooling
   Simple, standard low-cost ICs (7493, 4020)
   ```
   - The cost: the delays `add up` down the chain, so the counter is slow and produces short-lived wrong values (`glitches`) while the ripple settles. That is acceptable for a slow application such as an electricity meter, a display multiplexer or an event counter.

   For the system clock source — use a `crystal oscillator`
   - A quartz crystal oscillator costs very little (a few taka) and gives an accuracy of about 20-50 ppm, which is enough for almost every industrial system.
   ```
      RC oscillator      : cheapest, but drifts badly with temperature
      Crystal oscillator : very cheap, accurate, the normal choice
      TCXO / OCXO        : temperature-compensated / oven-controlled,
                           far more accurate but much more expensive
      GPS / atomic clock : only for time-critical or metering-grade systems
   ```

   Where the cheap option must not be used
   - Anything that has to be `read while it is counting` — a display driven directly from a ripple counter can show a wrong value during the ripple.
   - Anything `high speed`, where the accumulated delay exceeds the clock period.
   - Anything requiring `traceable timekeeping`, such as billing or regulatory logs, where a TCXO or a network-synchronised clock is required.

   - Practical recommendation: use a `crystal-based clock source` feeding an `asynchronous ripple counter` for the low-speed counting and dividing work, and reserve the more expensive synchronous design and temperature-compensated oscillator for the parts of the system where accuracy or speed actually matters. This gives the lowest total cost without compromising the critical functions. <!-- verify -->

### 4. MOD-6 বাইনারি কাউন্টার এর Block Diagram অংকন করুন। *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1039 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) A `MOD-6` counter has 6 states, counting 000 to 101 and then resetting to 000. It needs `3 flip-flops`, because 2^2 = 4 is too few and 2^3 = 8 is enough.
   ```
      Number of flip-flops : 2^n >= 6  ->  n = 3
      Count sequence       : 000, 001, 010, 011, 100, 101, back to 000
      State 110 must trigger the reset
   ```

   Block diagram
   ```
                    +--------+     +--------+     +--------+
      CLK --------->| T   Q0 |---->| T   Q1 |---->| T   Q2 |
                    |        |     |        |     |        |
                    |  FF0   |     |  FF1   |     |  FF2   |
                    |  CLR   |     |  CLR   |     |  CLR   |
                    +---^----+     +---^----+     +---^----+
                        |              |              |
                        +--------------+--------------+
                                       |
                               +-------+-------+
                               |    NAND       |
                               +---^-------^---+
                                   |       |
                                  Q1      Q2
   ```
   - All three T inputs are tied to logic 1, so each flip-flop toggles on its clock edge; FF0 is clocked externally, FF1 by Q0, FF2 by Q1 — a `ripple` (asynchronous) connection. The NAND gate watches for the first unwanted state.

   Reset logic
   ```
      The counter must clear as soon as the count reaches 6 = 110

      Q2 Q1 Q0 = 1 1 0

      CLEAR = (Q2 . Q1)'          active-LOW clear from a NAND gate
   ```
   - Only Q2 and Q1 are needed; Q0 is a don't-care, because 110 is the first state in which both Q2 and Q1 are 1.

   Count sequence
   ```
   Clock | Q2 Q1 Q0 | decimal
   ------+----------+--------
   init  |  0  0  0 |   0
     1   |  0  0  1 |   1
     2   |  0  1  0 |   2
     3   |  0  1  1 |   3
     4   |  1  0  0 |   4
     5   |  1  0  1 |   5
     6   |  1  1  0 |   6  -> NAND fires, CLEAR goes LOW, count returns to 000
   ```

   Timing diagram
   ```
      CLK  _|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_

      Q0   __|‾‾‾|___|‾‾‾|___|‾‾‾|__

      Q1   ______|‾‾‾‾‾‾‾|_______|‾‾   (spike, cleared immediately)

      Q2   ______________|‾‾‾‾‾‾‾|__
   ```

   Points to note
   - State 110 exists only a few nanoseconds before clear — this short pulse, a `glitch`/`spike`, is the main drawback of the reset method. A `synchronous` version (same clock to all flip-flops, T derived from logic) avoids it, at the cost of more gates. The same technique gives any modulus, e.g. MOD-10 clears on 1010 with `CLEAR=(Q3.Q1)'`.

   MOD-6 কাউন্টার
   ![A decade counter made of flip-flops with a reset gate that detects the terminal count and clears the chain](images/decade-counter-gfg.png)

   *MOD-6 কাউন্টারের জন্য ৩টি ফ্লিপ-ফ্লপ লাগে (২³ = ৮ ≥ ৬), আর একটি গেইট **110** (= ৬) প্যাটার্ন শনাক্ত করে কাউন্টারটিকে শূন্যে ফিরিয়ে দেয়। (Diagram: GeeksforGeeks, "Counters in Digital Logic".)*

### 5. Ripple counter কী? একটি তিন বিটের Asynchronous up ripple counter এর গঠন লিখুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1077-1078 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `ripple counter` is an `asynchronous` counter in which only the first flip-flop receives the external clock; each later flip-flop is clocked by the output of the one before it, so the count `ripples` from LSB to MSB. It is built from `toggle` flip-flops (JK with J=K=1, or D with D tied to Q'). An `n-bit` ripple counter has `2^n` states and divides the input frequency by 2^n.

    3-bit asynchronous up ripple counter
    ```
          J=K=1            J=K=1            J=K=1
           | |              | |              | |
       +---v-v---+      +---v-v---+      +---v-v---+
       | J  K  Q0|--+-->| J  K  Q1|--+-->| J  K  Q2|---> Q2 (MSB)
       |         |  |   |         |  |   |         |
       |   FF0   |  |   |   FF1   |  |   |   FF2   |
       +----^----+  |   +----^----+  |   +----^----+
            |       |        |       |        |
           CLK      +--------+       +--------+
         (external)   Q0 clocks FF1    Q1 clocks FF2
    ```
    - Every flip-flop toggles on the `falling edge` of its own clock input, giving an `up` counter; Q0 is LSB and Q2 is MSB.

    Count sequence
    ```
    Clock | Q2 Q1 Q0 | decimal
    ------+----------+--------
    init  |  0  0  0 |   0
      1   |  0  0  1 |   1
      2   |  0  1  0 |   2
      3   |  0  1  1 |   3
      4   |  1  0  0 |   4
      5   |  1  0  1 |   5
      6   |  1  1  0 |   6
      7   |  1  1  1 |   7
      8   |  0  0  0 |   0     back to the start
    ```

    Timing diagram
    ```
       CLK  _|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_

       Q0   ___|‾‾‾|___|‾‾‾|___|‾‾‾|___|‾‾‾|_      f/2

       Q1   _______|‾‾‾‾‾‾‾|_______|‾‾‾‾‾‾‾|_      f/4

       Q2   _______________|‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾|_      f/8
    ```
    - Each stage halves the frequency, so a ripple counter is also a `frequency divider`.

    Advantages: simple, no combinational next-state logic, no clock distribution network, fewer gates, lower cost/power.

    Disadvantages: delays `add up` (MSB settles after `n × t_pd`, limiting speed), and outputs show short-lived `glitches` while the ripple travels, so the count must not be read during that time. A `synchronous` counter (all flip-flops share one clock) removes both problems at the cost of extra logic.

   রিপল কাউন্টারের গঠন
   ![A ripple counter in which the output of each flip-flop provides the clock for the next, so the count propagates through the chain](images/decade-counter-gfg.png)

   *Ripple (asynchronous) কাউন্টারে প্রথম ফ্লিপ-ফ্লপই কেবল মূল clock পায়; বাকিগুলো আগেরটির আউটপুট থেকে clock নেয়। তাই গণনা ধাপে ধাপে "গড়িয়ে" যায় এবং propagation delay জমতে থাকে — এটিই এর প্রধান সীমাবদ্ধতা। (Diagram: GeeksforGeeks, "Counters in Digital Logic".)*

### 6. (c) Draw the circuit diagram of a mod-10 asynchronous ripple up counter and explain its operation. *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1132-1134 (ET: N/A)]*

Answer: A `mod-10` (decade) counter counts 0000 to 1001 and then returns to 0000, giving ten states. It needs `4 flip-flops`, since 2^3 = 8 is too few and 2^4 = 16 is enough.
    ```
       Count sequence : 0000 ... 1001 (0 to 9), then reset
       State 1010 (decimal 10) must fire the reset
    ```

    Circuit diagram
    ```
          J=K=1        J=K=1        J=K=1        J=K=1
           | |          | |          | |          | |
       +---v-v---+  +---v-v---+  +---v-v---+  +---v-v---+
       | J K  Q0 |->| J K  Q1 |->| J K  Q2 |->| J K  Q3 |--> Q3 (MSB)
       |         |  |         |  |         |  |         |
       |   FF0   |  |   FF1   |  |   FF2   |  |   FF3   |
       |   CLR   |  |   CLR   |  |   CLR   |  |   CLR   |
       +--^---^--+  +--^---^--+  +--^---^--+  +--^---^--+
          |   |        |   |        |   |        |   |
         CLK  |       Q0   |       Q1   |       Q2   |
              |            |            |            |
              +------------+------------+------------+
                                  |
                          +-------+-------+
                          |     NAND      |
                          +--^---------^--+
                             |         |
                            Q1        Q3
    ```
    - All J,K tied to 1, so every flip-flop toggles on its clock edge; FF0 takes the external clock and each later stage is clocked by the previous output (the `ripple` connection). The NAND gate drives the active-LOW `CLEAR` of all four flip-flops together.

    Reset logic
    ```
       The counter must clear the moment the count reaches 10 = 1010

       Q3 Q2 Q1 Q0 = 1 0 1 0

       CLEAR = (Q3 . Q1)'
    ```
    - Only `Q3 and Q1` are needed, because 1010 is the first count in which both are 1. Q0 and Q2 are don't-cares.

    Operation
    ```
    Clock | Q3 Q2 Q1 Q0 | decimal
    ------+-------------+--------
    init  |  0  0  0  0 |   0
      1   |  0  0  0  1 |   1
      2   |  0  0  1  0 |   2
      3   |  0  0  1  1 |   3
      4   |  0  1  0  0 |   4
      5   |  0  1  0  1 |   5
      6   |  0  1  1  0 |   6
      7   |  0  1  1  1 |   7
      8   |  1  0  0  0 |   8
      9   |  1  0  0  1 |   9
     10   |  1  0  1  0 |  10 -> NAND output goes LOW, CLEAR fires,
          |  0  0  0  0 |       count jumps back to 0
    ```

    Timing diagram
    ```
       CLK  _|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_

       Q0   __|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_|‾|

       Q1   ____|‾‾‾|___|‾‾‾|___|‾‾‾|___|‾‾‾|___|‾ (spike)

       Q3   ________________________________|‾‾‾|__
    ```

    Points to note
    - State 1010 exists only a few nanoseconds before clear takes effect — this `glitch` is the main drawback, so outputs must not be decoded during that instant.
    - The counter also acts as a `decade frequency divider` (7490 IC is the classic implementation). A `synchronous` version, deriving J/K from logic on a shared clock, removes the glitch and ripple delay.

   A mod-10 ripple counter
   ![A decade counter built from four flip-flops in ripple configuration, with a NAND gate detecting the count of ten and resetting the counter back to zero](images/decade-counter-gfg.png)

   *Four flip-flops would naturally count to 16. A NAND gate watches for the binary pattern **1010** (decimal 10) and immediately clears every flip-flop, so the counter cycles 0–9 and starts again. (Diagram: GeeksforGeeks, "Counters in Digital Logic".)*

### 7. What is synchronous? Why sequential circuit use synchronization. *[Bangladesh Water Development Board Assistant Programmer 2018 CMPCT 1189 (ET: N/A)]*

Answer: Synchronous
    - `Synchronous` means that all the parts of a circuit change state `at the same instant`, controlled by a common `clock` signal. Every flip-flop receives the same clock and acts on the same edge.
    - The opposite is `asynchronous`, where one element's output triggers the next, so the changes happen one after another and at unpredictable moments.
    ```
       Synchronous                     Asynchronous (ripple)

       CLK ---+---+---+                CLK --> FF0 --> FF1 --> FF2
              |   |   |                          Q0      Q1
              v   v   v
            FF0  FF1  FF2              each flip-flop clocks the next
       all flip-flops share one clock
    ```

    Why sequential circuits use synchronization
    - `Predictable timing` — every state change happens at one known clock instant, so outputs are known to be valid and safe to read.
    - `No accumulated delay / no glitches` — a ripple counter's delays add up down the chain and shows short-lived wrong values while settling; with one shared clock all outputs settle within one gate delay of the same edge, with no invalid state.
    - `Race conditions avoided` — the clock edge forces every element to sample at the same moment, so signals arriving at slightly different times cannot leave the circuit in a wrong state.
    - `Higher maximum speed` — the clock period only has to cover the longest single path, not the sum of all stages: `f_max = 1/(t_pd + t_setup + t_clk-to-Q)`.
    - `Simple, tool-friendly design` — setup/hold checks, static timing analysis and EDA tools are all built around a clock, and blocks can exchange data reliably with no handshake needed.

    - Cost: the clock must reach every flip-flop at nearly the same time (difference = `clock skew`), needing a balanced clock tree, and the clock itself is often the largest consumer of dynamic power (mitigated by `clock gating`). This trade of power/wiring for `predictability` is worthwhile — in a system of thousands of flip-flops it is the only way the design works at all.

### 8. (c) Design a 3-bit synchronous counter using J-K Flip-flops that counts in the following sequences → *[BPSC Assistant Programmer 08-12-2026]*
000 → 001 → 011 → 111 → 110 → 100 → 000

Draw the state diagram, excitation table and logic circuit.

Answer:

- The sequence 000 → 001 → 011 → 111 → 110 → 100 → 000 has **6 states**, so this is a **mod-6 counter**. It is exactly the pattern of a **3-bit Johnson (twisted-ring) counter**. Three flip-flops are needed: $Q_2$ (MSB), $Q_1$, $Q_0$ (LSB). The unused states are **010** and **101**.

**Step 1 — State diagram**

```
        +-------+       +-------+       +-------+
   +--> |  000  | ----> |  001  | ----> |  011  | ---+
   |    +-------+       +-------+       +-------+    |
   |                                                 v
   |    +-------+       +-------+       +-------+    |
   +--- |  100  | <---- |  110  | <---- |  111  | <--+
        +-------+       +-------+       +-------+

   Unused states:   010 ----> 101 ----> 010   (see Step 5)
```

**Step 2 — J-K flip-flop excitation table** (what J and K must be to get each transition; X = don't care)

| $Q \to Q^{+}$ | J | K |
|---|---|---|
| 0 → 0 | 0 | X |
| 0 → 1 | 1 | X |
| 1 → 0 | X | 1 |
| 1 → 1 | X | 0 |

**Step 3 — Counter excitation (state) table**

| Present $Q_2Q_1Q_0$ | Next $Q_2^{+}Q_1^{+}Q_0^{+}$ | $J_2$ | $K_2$ | $J_1$ | $K_1$ | $J_0$ | $K_0$ |
|---|---|---|---|---|---|---|---|
| 000 | 001 | 0 | X | 0 | X | 1 | X |
| 001 | 011 | 0 | X | 1 | X | X | 0 |
| 011 | 111 | 1 | X | X | 0 | X | 0 |
| 111 | 110 | X | 0 | X | 0 | X | 1 |
| 110 | 100 | X | 0 | X | 1 | 0 | X |
| 100 | 000 | X | 1 | 0 | X | 0 | X |
| 010 (unused) | X | X | X | X | X | X | X |
| 101 (unused) | X | X | X | X | X | X | X |

**Step 4 — K-map simplification** (using the unused states as don't cares)

| Input | Rows where it is 1 | Simplified |
|---|---|---|
| $J_2$ | 011 (with 010 as X) | $J_2 = Q_1$ |
| $K_2$ | 100 (with 101 as X) | $K_2 = \overline{Q_1}$ |
| $J_1$ | 001 (with 101 as X) | $J_1 = Q_0$ |
| $K_1$ | 110 (with 010 as X) | $K_1 = \overline{Q_0}$ |
| $J_0$ | 000 (with 010 as X) | $J_0 = \overline{Q_2}$ |
| $K_0$ | 111 (with 101 as X) | $K_0 = Q_2$ |

- Check with one transition: from 011, $J_2 = Q_1 = 1$ sets $Q_2$; $J_1 = Q_0 = 1$, $K_1 = 0$ keeps $Q_1 = 1$; $K_0 = Q_2 = 0$ keeps $Q_0 = 1$ → next state 111. Correct.

**Step 5 — Logic circuit**

```
              +--------+          +--------+          +--------+
   Q2' ------>| J0  Q0 |---+----->| J1  Q1 |---+----->| J2  Q2 |---+-----> Q2
              |        |   |      |        |   |      |        |   |
   Q2  ------>| K0 Q0' |---|----->| K1 Q1' |---|----->| K2 Q2' |---|--+--> Q2'
              |  FF0   |   |      |  FF1   |   |      |  FF2   |   |  |
              +---^----+   |      +---^----+   |      +---^----+   |  |
                  |        v          |        v          |        |  |
   CLK -----------+-------Q0 ---------+-------Q1 ---------+        |  |
                                                                   |  |
   Feedback ("twist"):  Q2 ---> K0      and      Q2' ---> J0  <----+--+

   Connections:  J0 = Q2'   K0 = Q2   |   J1 = Q0   K1 = Q0'   |   J2 = Q1   K2 = Q1'
   All three flip-flops share the same CLK, so the counter is synchronous.
```

- In words: **each flip-flop copies the one before it** ($Q_1^{+} = Q_0$, $Q_2^{+} = Q_1$), and the first flip-flop takes the **complement of the last** ($Q_0^{+} = \overline{Q_2}$) — that "twist" is what makes it a Johnson counter.

**Step 6 — Lock-out check (unused states)**
- From **010**: $Q_2^{+} = Q_1 = 1$, $Q_1^{+} = Q_0 = 0$, $Q_0^{+} = \overline{Q_2} = 1$ → **101**.
- From **101**: $Q_2^{+} = 0$, $Q_1^{+} = 1$, $Q_0^{+} = 0$ → **010**.
- So if noise or power-up puts the counter in 010 or 101, it **gets stuck in the 010 ↔ 101 loop** (lock-out); this design is **not self-correcting**.
- **Fix:** use $J_1 = Q_0\,\overline{Q_2}$ instead of $J_1 = Q_0$. The main sequence is unchanged (in every valid state with $Q_1 = 0$ and $Q_0 = 1$, $Q_2$ is 0), but now 101 → **000** and 010 → 101 → **000**, so the counter always returns to the main sequence.

### 9. 2 (d) Draw the circuit diagram of a mod-12 ripple counter and explain its operation. 6 *[46th BCS Computer Science (971) (ET: BPSC)]*

Answer: A `mod-12 ripple counter` is an asynchronous counter that counts from 0 (`0000`) to 11 (`1011`) and then goes back to 0, so it has 12 states. It is built from `4 JK flip-flops` in toggle mode and one `NAND gate` that clears all flip-flops the moment the count reaches 12 (`1100`).

In simple words: four flip-flops can count 0 to 15. We cut the count short, so the counter restarts after 11.

Number of flip-flops
```
Rule : 2^n >= N  (N = modulus = 12)

2^3 = 8   -> too few
2^4 = 16  -> enough, so n = 4 flip-flops

Unwanted states: 12, 13, 14, 15  (removed by the reset logic)
```

Circuit diagram
```
      J=K=1        J=K=1        J=K=1        J=K=1
       | |          | |          | |          | |
   +---v-v---+  +---v-v---+  +---v-v---+  +---v-v---+
   | J K  Q0 |->| J K  Q1 |->| J K  Q2 |->| J K  Q3 |--> Q3 (MSB)
   |         |  |         |  |         |  |         |
   |   FF0   |  |   FF1   |  |   FF2   |  |   FF3   |
   |  CLR'   |  |  CLR'   |  |  CLR'   |  |  CLR'   |
   +--^---^--+  +--^---^--+  +--^---^--+  +--^---^--+
      |   |        |   |        |   |        |   |
     CLK  |       Q0   |       Q1   |       Q2   |
          |            |            |            |
          +------------+------------+------------+
                              |
                      +-------+-------+
                      |     NAND      |
                      +--^---------^--+
                         |         |
                        Q3        Q2
```
- `J = K = 1` on every flip-flop, so each one `toggles` (changes 0 to 1 or 1 to 0) on its clock edge.
- The flip-flops are `negative-edge triggered`: they act when their clock input falls from 1 to 0.
- Only `FF0` gets the external clock. `Q0` clocks FF1, `Q1` clocks FF2 and `Q2` clocks FF3. This chain is the `ripple` connection, so the circuit is `asynchronous`.
- The NAND output goes to the active-LOW `CLEAR` (`CLR'`) input of all four flip-flops.

Reset logic
```
The counter must clear as soon as the count becomes 12

12 = 1100  ->  Q3 Q2 Q1 Q0 = 1 1 0 0

CLR' = (Q3 . Q2)'
```
- Only `Q3` and `Q2` go to the NAND gate. In the counts 0 to 11, Q3 and Q2 are never 1 together (8 = `1000`, 9 = `1001`, 10 = `1010`, 11 = `1011`). So `1100` is the first state where both are 1.
- Q1 and Q0 are `don't care` inputs here, so a 2-input NAND is enough.

Operation
- At the start all flip-flops are cleared, so `Q3 Q2 Q1 Q0 = 0000`.
- Each falling clock edge toggles FF0. When Q0 falls from 1 to 0, FF1 toggles. When Q1 falls, FF2 toggles, and so on. The change "ripples" from FF0 to FF3, and the outputs count up in binary.
- From the 1st to the 11th clock pulse the count goes `0001, 0010, ... , 1011` (1 to 11). The NAND output stays HIGH, so CLEAR is not active.
- On the 12th clock pulse the count changes from `1011` to `1100`. Now Q3 = Q2 = 1, so the NAND output goes LOW.
- The LOW signal clears all four flip-flops at once. The counter goes back to `0000` within a few nanoseconds, and the NAND output goes HIGH again.
- So the outputs show 0 to 11 and then repeat. That is 12 states, which is why it is called mod-12.

```
Clock | Q3 Q2 Q1 Q0 | decimal
------+-------------+--------
init  |  0  0  0  0 |   0
  1   |  0  0  0  1 |   1
  2   |  0  0  1  0 |   2
  3   |  0  0  1  1 |   3
  4   |  0  1  0  0 |   4
  5   |  0  1  0  1 |   5
  6   |  0  1  1  0 |   6
  7   |  0  1  1  1 |   7
  8   |  1  0  0  0 |   8
  9   |  1  0  0  1 |   9
 10   |  1  0  1  0 |  10
 11   |  1  0  1  1 |  11
 12   |  1  1  0  0 |  12 -> NAND output LOW, CLEAR fires
      |  0  0  0  0 |   0   (back to zero)
```

Output pattern (one column per clock pulse)
```
Count : 0  1  2  3  4  5  6  7  8  9 10 11  0
Q0    : 0  1  0  1  0  1  0  1  0  1  0  1  0
Q1    : 0  0  1  1  0  0  1  1  0  0  1  1  0
Q2    : 0  0  0  0  1  1  1  1  0  0  0  0  0
Q3    : 0  0  0  0  0  0  0  0  1  1  1  1  0
```

Points to note
- The state `1100` exists only for a very short time before the clear acts. This short wrong state is a `glitch`, so the outputs must not be decoded at that instant.
- The counter is also a `divide-by-12` frequency divider: Q3 gives one pulse for every 12 clock pulses, so `f(Q3) = f(CLK) / 12`. Q3 is HIGH for 4 of the 12 counts, so its duty cycle is not 50%.
- The delays of the flip-flops add up. The clock period must be at least `4 x t_pd(FF) + t_pd(NAND)`. Example: with 60 ns flip-flops and a 25 ns NAND, the period must be at least 265 ns, so the clock must be at most about 3.77 MHz.
- General rule for any mod-N ripple counter: use n flip-flops with `2^n >= N`, and feed the NAND gate with the outputs that are 1 in the binary value of N.

### 10. 5(c) Design a mod-6 Counter using T flip-flops. *[BPSC (Ministry) Assistant Maintenance Engineer 2022 (ET: BPSC)]*

Answer: A mod-6 counter has 6 states and counts `0, 1, 2, 3, 4, 5` and then goes back to `0`. It needs 3 T flip-flops, with inputs `T0 = 1`, `T1 = Q2'Q0` and `T2 = Q0(Q1 + Q2)`. All three flip-flops get the same clock, so it is a synchronous counter.

Step 1: number of flip-flops
```
2^n >= 6   ->   n = 3   (2^2 = 4 is too small, 2^3 = 8 is enough)
States used : 000, 001, 010, 011, 100, 101
Not used    : 110, 111   -> don't care (X)
```

Step 2: excitation rule of a T flip-flop
```
T = 0 : output does not change
T = 1 : output toggles          so  T = Q(now) XOR Q(next)
```

Step 3: state and excitation table

| Q2 Q1 Q0 (now) | Q2 Q1 Q0 (next) | T2 | T1 | T0 |
|---|---|---|---|---|
| 0 0 0 | 0 0 1 | 0 | 0 | 1 |
| 0 0 1 | 0 1 0 | 0 | 1 | 1 |
| 0 1 0 | 0 1 1 | 0 | 0 | 1 |
| 0 1 1 | 1 0 0 | 1 | 1 | 1 |
| 1 0 0 | 1 0 1 | 0 | 0 | 1 |
| 1 0 1 | 0 0 0 | 1 | 0 | 1 |
| 1 1 0 | X X X | X | X | X |
| 1 1 1 | X X X | X | X | X |

Step 4: K-maps
```
T2        Q1Q0                      T1        Q1Q0
       00  01  11  10                      00  01  11  10
Q2=0    0   0   1   0               Q2=0    0   1   1   0
Q2=1    0   1   X   X               Q2=1    0   0   X   X

T2 = Q1Q0 + Q2Q0 = Q0(Q1 + Q2)      T1 = Q2'Q0

T0 : every used cell is 1, so T0 = 1
```

Step 5: circuit
```
          Logic 1        Q2' --+-----+          Q1 --+----+
             |                 | AND |          Q2 --| OR |--+-----+
             |           Q0 ---+-----+               +----+  | AND |
             |                    |             Q0 ----------+-----+
             |                    |                             |
          +--+---+             +--+---+                      +--+---+
          |  T0  |             |  T1  |                      |  T2  |
          |      |--- Q0       |      |--- Q1                |      |--- Q2
          | FF0  |             | FF1  |                      | FF2  |
          |      |             |      |--- Q1'               |      |--- Q2'
          |  >   |             |  >   |                      |  >   |
          +--+---+             +--+---+                      +--+---+
             |                    |                             |
CLK ---------+--------------------+-----------------------------+
```

Step 6: check the count
```
Clock pulse :  0    1    2    3    4    5    6
Q2 Q1 Q0    : 000  001  010  011  100  101  000   (repeats)
```

What happens in an unused state
```
110 : T2 = 0, T1 = 0, T0 = 1  ->  111
111 : T2 = 1, T1 = 0, T0 = 1  ->  010   (a used state)
```
So even if noise puts the counter in 110 or 111, it comes back to the right sequence by itself. This is called a self-starting counter.

Points to note
- Q2 is the most significant bit (MSB) and Q0 is the least significant bit (LSB).
- There is also an asynchronous (ripple) way: use a 3-bit ripple counter with all `T = 1` and clear it with `(Q2.Q1)'` when it reaches 110. It is simpler, but it has a short glitch and more delay.
- The output Q2 completes one cycle for every 6 clock pulses, so a mod-6 counter also works as a divide-by-6 circuit.

## Latch vs Flip-Flop Fundamentals (8)

### 1. What is Multiplexer? Difference between D latch and D flip-flop? *[BCIC Assistant Programmer 14.02.2025 CMPCT 1328 (ET: BUET)]*

Answer: Multiplexer
   - A `multiplexer (MUX)` is a combinational circuit with many data inputs and one output. Selection lines decide which input reaches the output, so it is also called a `data selector`.
   - With `n` select lines it handles `2^n` inputs.
   ```
      I0 ---|\
      I1 ---| \
      I2 ---|  |--- Y        Y = S1'S0'I0 + S1'S0 I1 + S1S0'I2 + S1S0 I3
      I3 ---| /
            |/
             |  |
            S1  S0
   ```
   - Uses: choosing one register to feed the ALU, sharing one transmission line among many sources, parallel-to-serial conversion, and implementing any Boolean function from its truth table.

   D latch versus D flip-flop
   - Both store one bit and both copy D to Q. The difference is `when` they look at D.
   - A `D latch` is `level-triggered`. While the enable line is HIGH it is `transparent` — Q follows every change of D. When enable goes LOW, the last value is held.
   - A `D flip-flop` is `edge-triggered`. It samples D only at the instant the clock goes from 0 to 1 (or 1 to 0), and ignores D at all other times.

   ```
      CLK / EN   __|‾‾‾‾‾‾‾‾|______|‾‾‾‾‾‾‾‾|____

      D          ___|‾‾‾|___|‾‾‾‾‾‾‾‾‾|__________

      D latch Q  ___|‾‾‾|___|‾‾‾‾‾|____________     follows D while EN is HIGH

      D flip-flop Q ______|‾‾‾‾‾‾‾‾‾‾‾‾‾‾|______     changes only at the rising edge
                    ^                 ^
                    edge              edge
   ```

   | Point | D latch | D flip-flop |
   |---|---|---|
   | Triggering | Level (enable HIGH) | Clock edge |
   | Transparency | Transparent while enabled | Never transparent |
   | Output changes | Any time during the enable period | Only at the active edge |
   | Built from | Cross-coupled gates + enable | Two latches, master-slave |
   | Gate count and area | Fewer, smaller, faster | More gates, more area |
   | Power | Lower | Higher (the clock switches every cycle) |
   | Timing analysis | Difficult, output can glitch through | Simple and predictable |
   | Used in | Asynchronous logic, small buffers | Registers, counters, shift registers |

   - In a synchronous design the flip-flop is used almost everywhere, because every stage changes at one predictable instant. A latch's transparency lets a change race through several stages in one clock period, which is the classic cause of unreliable circuits.

### 2. What is the difference between latch and flip-flop? *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 874 (ET: N/A)]*

Answer: Both store one bit of data. The difference is `when` each responds to its input.

    Latch
    - `Level-triggered` — it responds throughout the time its enable line is active.
    - It is `transparent` during that period: the output follows every change of the input.
    - Built directly from cross-coupled NAND or NOR gates, so it is small, fast and cheap.
    - Types: SR latch, D latch, gated SR latch.

    Flip-flop
    - `Edge-triggered` — it samples the input only at the instant the clock changes from 0 to 1 (or 1 to 0), and ignores it at every other moment.
    - It is never transparent; the output can change at only one predictable instant per clock cycle.
    - Built from `two latches` in a master-slave arrangement, so it costs roughly twice the area.
    - Types: D, JK, T, master-slave.

    ```
       CLK / EN   __|‾‾‾‾‾‾‾‾|______|‾‾‾‾‾‾‾‾|____

       D          ___|‾‾‾|___|‾‾‾‾‾‾‾‾‾|__________

       Latch  Q   ___|‾‾‾|___|‾‾‾‾‾|______________

       FF     Q   ______|‾‾‾‾‾‾‾‾‾‾‾‾‾‾|__________
                     ^                ^
                     rising edge      rising edge
    ```

    Difference

    | Point | Latch | Flip-flop |
    |---|---|---|
    | Triggering | Level | Clock edge |
    | Transparency | Transparent while enabled | Never transparent |
    | Clock required | No | Yes |
    | Built from | Cross-coupled gates | Two latches (master-slave) |
    | Area and gate count | Fewer | About double |
    | Speed | Faster | Slower |
    | Power | Lower | Higher |
    | Timing analysis | Difficult, data can race through | Simple and predictable |
    | Glitch behaviour | A glitch on the input can pass | Blocked between edges |
    | Used in | Asynchronous circuits, buffering | Registers, counters, shift registers, FSMs |

    - Why flip-flops dominate practical design: a latch stays open for a whole half-cycle, so a new value can race forward through several stages in one clock period, giving unpredictable results. The flip-flop's edge trigger allows exactly one stage of movement per cycle, which is what makes a synchronous system analysable.
    - Latches are still used where area and power matter more than timing safety, for example in low-power pipelines — and every flip-flop is itself made of two of them.

   The master-slave construction
   ![Two latches connected in series with complementary clock inputs, forming an edge-triggered flip-flop](images/master-slave-jk-gfg.jpg)

   *Latch = transparent while enabled, flip-flop = opaque except at the clock edge. That single difference is what makes synchronous design possible. (Diagram: GeeksforGeeks, "Master-Slave JK Flip Flop".)*

### 3. (ii) R-S Flip-flop এর সত্যস্য সারণি ও বৈশিষ্ট আলোচনা করুন। *[BPSC Assistant Network Engineer 2020 CMPCT 959-960 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) An `SR flip-flop` (Set-Reset) is the most basic memory element. `S` sets the output to 1 and `R` resets it to 0.

   Circuit — cross-coupled NOR gates
   ```
      S ---|\
           | )o----+---- Q
      +----|/      |
      |            |
      |    +-------+
      |    |
      +----|-------+
           |       |
      R ---|\      |
           | )o----+---- Q'
      +----|/
      |
      +--- (from Q)
   ```
   - The clocked version adds two AND gates so that S and R take effect only while the clock is HIGH.

   Truth table
   ```
   S  R | Q(next)   | remark
   -----+-----------+---------------------------
   0  0 | Q (no change) | memory state, holds the last value
   0  1 |    0      | RESET
   1  0 |    1      | SET
   1  1 |    ?      | INVALID / forbidden
   ```

   Characteristic table and equation
   ```
   S  R  Q | Q(next)
   --------+--------
   0  0  0 |   0
   0  0  1 |   1
   0  1  0 |   0
   0  1  1 |   0
   1  0  0 |   1
   1  0  1 |   1
   1  1  0 |   x        forbidden
   1  1  1 |   x        forbidden

      Q(next) = S + R'Q          with the condition  S . R = 0
   ```

   Excitation table (used when designing counters)
   ```
   Q -> Q(next) |  S  R
   -------------+-------
     0  ->  0   |  0  x
     0  ->  1   |  1  0
     1  ->  0   |  0  1
     1  ->  1   |  x  0
   ```

   Characteristics
   - `Bistable` — two stable states (1, 0), stays in one until told to change — the basis of 1-bit memory. `Q and Q'` are always complementary except in the forbidden state.
   - `Hold state` (S=R=0): previous output retained. `Forbidden state` (S=R=1): both outputs go to the same value; when inputs return to 0 0 the final state depends on which gate is fractionally faster — an unpredictable `race condition`.
   - `Level-triggered` in its basic form; adding a clock and edge detection gives an edge-triggered flip-flop. Common use: debouncing a mechanical switch.
   - The forbidden state is why the `JK flip-flop` exists — feeding Q, Q' back so J=K=1 `toggles` instead of being invalid. Tying J,K together gives `T`; tying `R=S'` gives `D`.

   ফ্লিপ-ফ্লপের গঠন
   ![A master-slave flip-flop made of two gated latches driven by opposite clock phases](images/master-slave-jk-gfg.jpg)

   *R-S ফ্লিপ-ফ্লপে R=1, S=1 অবস্থাটি **নিষিদ্ধ (invalid)**, কারণ তখন Q ও Q̄ দুটোই একই মান নিয়ে ফেলে। JK ফ্লিপ-ফ্লপ সেই অবস্থাকে **toggle**-এ রূপান্তরিত করে সমস্যাটি দূর করে। (Diagram: GeeksforGeeks, "Master-Slave JK Flip Flop".)*

### 4. (গ) Flip-Flop কী? একটি Multiplexer এর কার্যপদ্ধতি ব্যাখ্যা করুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1075 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Flip-flop
    - A `flip-flop` is a `bistable` sequential circuit that stores `one bit`, with two stable states (1, 0), staying in one until a clock edge tells it to change.
    - It is `edge-triggered` — sampling inputs only when the clock transitions (0→1 or 1→0) — which is what makes a synchronous system predictable. Outputs `Q` and `Q'` are always complementary.

    Types
    ```
    SR flip-flop : S sets, R resets ; S = R = 1 is forbidden
    D flip-flop  : Q(next) = D           , used in registers
    JK flip-flop : like SR, but J = K = 1 toggles instead of being forbidden
    T flip-flop  : T = 1 toggles, T = 0 holds ; used in counters
    ```
    ```
       D flip-flop truth table          T flip-flop truth table
       D | Q(next)                      T | Q(next)
       --+--------                      --+--------
       0 |   0                          0 |   Q     (hold)
       1 |   1                          1 |   Q'    (toggle)
    ```
    ```
            +----------+
       D ---| D      Q |--- Q
            |          |
       CLK->|>      Q' |--- Q'
            +----------+
    ```
    - Uses: registers, shift registers, counters, memory cells and finite state machines.

    Multiplexer — working procedure
    - A `multiplexer (MUX)` is a combinational circuit with `2^n data inputs`, `n selection lines` and `one output`. The select value decides which input reaches the output.
    ```
    Y = S1'S0'.I0 + S1'S0.I1 + S1S0'.I2 + S1S0.I3
    ```
    ```
       I0 -------------------|‾‾\
       S1' ------------------|    )----- S1'S0'I0 ---+
       S0' ------------------|___/                   |
       I1 -------------------|‾‾\                    |
       S1' ------------------|    )----- S1'S0 I1 ---+
       S0  ------------------|___/                   |---|\
       I2 -------------------|‾‾\                    |   | )--- Y
       S1  ------------------|    )----- S1 S0'I2 ---+---|/
       S0' ------------------|___/                   |
       I3 -------------------|‾‾\                    |
       S1  ------------------|    )----- S1 S0 I3 ---+
       S0  ------------------|___/
    ```
    ```
    S1  S0 | Y
    -------+----
     0   0 | I0
     0   1 | I1
     1   0 | I2
     1   1 | I3
    ```
    - Two inverters produce the complemented selects; each AND gate matches one unique combination, so `exactly one AND gate is enabled` at a time and the OR gate carries only that selected input.
    - Uses: selecting one register to feed the ALU, sharing one line among several sources, parallel-to-serial conversion.

### 5. Difference between Register and Latch. *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1151 (ET: KUET)]*

Answer: A `latch` stores `one bit`. A `register` stores a `group of bits` — usually 8, 16, 32 or 64 — and is built from several flip-flops sharing one clock.

    Latch
    - A level-triggered 1-bit memory element made from cross-coupled gates.
    - It is `transparent` while its enable line is active: the output follows the input.
    - Types: SR latch, D latch, gated latch.
    ```
            +-----------+
       D ---|           |--- Q
            |  D latch  |
       EN --|           |--- Q'
            +-----------+
    ```

    Register
    - A set of `n` flip-flops wired to the same clock, so all n bits are stored or read at the same instant.
    - It is a complete storage unit inside a CPU: the accumulator, program counter, instruction register and general-purpose registers are all registers.
    - Types: parallel-in parallel-out (PIPO), shift register (SISO, SIPO, PISO), and universal shift register.
    ```
            +-------+ +-------+ +-------+ +-------+
       D0 ->| D   Q |->Q0     |         |         |
       D1 ->| D   Q |-> Q1    |         |         |
       D2 ->| D   Q |-> Q2    |         |         |
       D3 ->| D   Q |-> Q3    |         |         |
            +---^---+ +---^---+ +---^---+ +---^---+
                |         |         |         |
                +---------+----+----+---------+
                               |
                              CLK        4-bit register
    ```

    Difference

    | Point | Latch | Register |
    |---|---|---|
    | Stores | 1 bit | n bits (8, 16, 32, 64) |
    | Built from | Cross-coupled gates | n flip-flops |
    | Triggering | Level (enable) | Clock edge |
    | Transparency | Transparent while enabled | Never transparent |
    | Size and cost | Very small | n times larger |
    | Timing | Hard to analyse | Predictable |
    | Purpose | Hold one signal, buffering | Hold data or an address inside a CPU |
    | Extra ability | None | Can shift, load in parallel, count |
    | Examples | SR latch, D latch | Accumulator, PC, IR, shift register |

    - A flip-flop is built from two latches, and a register from n flip-flops — the latch is the smallest brick, the register is the finished wall.

### 6. What is the difference between flip-flop and latch with figure? *[Bangladesh Water Development Board Assistant Programmer 2018 CMPCT 1190-1191 (ET: N/A)]*

Answer: Both a `latch` and a `flip-flop` are 1-bit memory elements. The difference is `when` they accept new data — a latch responds to the `level` of its control signal, a flip-flop to its `edge`.

    D latch — level-triggered
    ```
                    +---------+
       D -----------| D     Q |----- Q
                    |         |
       EN ----------| EN   Q' |----- Q'
                    +---------+

       While EN = 1  ->  Q follows D  (transparent)
       While EN = 0  ->  Q holds the last value
    ```

    D flip-flop — edge-triggered (master-slave)
    ```
            master latch          slave latch
          +-----------+         +-----------+
       D--| D       Q |----+----| D       Q |---- Q
          |           |    |    |           |
       +--| EN        |    | +--| EN     Q' |---- Q'
       |  +-----------+    | |  +-----------+
       |                   | |
       |     +------+      | |
       CLK --| NOT  |------+ |
             +------+        |
       CLK ------------------+

       The master is transparent while CLK = 0, the slave while CLK = 1.
       Since they are never open together, data moves forward by exactly
       one stage per clock cycle  ->  the edge trigger.
    ```

    Timing comparison
    ```
       CLK / EN   __|‾‾‾‾‾‾‾‾|______|‾‾‾‾‾‾‾‾|____

       D          ___|‾‾‾|___|‾‾‾‾‾‾‾‾‾|__________

       Latch  Q   ___|‾‾‾|___|‾‾‾‾‾|______________   follows D whenever EN is HIGH

       FF     Q   ______|‾‾‾‾‾‾‾‾‾‾‾‾‾‾|__________   changes only at the rising edge
                     ^                ^
    ```

    Difference

    | Point | Latch | Flip-flop |
    |---|---|---|
    | Triggering | Level (enable HIGH or LOW) | Clock edge |
    | Transparency | Transparent while enabled | Never transparent |
    | Clock | Not strictly needed | Required |
    | Structure | Cross-coupled gates | Two latches, master-slave |
    | Area and gate count | Small | About double |
    | Speed | Faster | Slower |
    | Power | Lower | Higher, the clock toggles every cycle |
    | Timing analysis | Hard; data can race through | Simple and predictable |
    | Used in | Asynchronous logic, buffering | Registers, counters, shift registers |
    | Examples | SR latch, D latch | D, JK, T flip-flop |

    - Why the flip-flop is used in real designs: in a synchronous system, all stages must update together. A latch stays open for a whole half-cycle, so a new value can `race` through two or three stages in one clock period and corrupt the state. The edge trigger closes that window.

   Why the clock is the difference
   ![A master-slave JK flip-flop built from two gated latches in series, the first enabled on one clock level and the second on the opposite level, so the output changes only on the clock edge](images/master-slave-jk-gfg.jpg)

   *A **latch** is level-triggered — it follows its inputs for as long as the enable line is active. A **flip-flop** is edge-triggered — it samples its inputs only at the instant the clock changes. The master-slave arrangement above is the classic way of turning two latches into one edge-triggered flip-flop. (Diagram: GeeksforGeeks, "Master-Slave JK Flip Flop".)*

### 7. What is the difference between latch and flip-flop? *[Bangladesh Bank Assistant Maintenance Engineer 2017 CMPCT 1227 (ET: N/A)]*

Answer: Both store one bit of data. The difference is `when` each responds to its input.

    Latch
    - `Level-triggered` — it responds throughout the time its enable line is active.
    - It is `transparent` during that period: the output follows every change of the input.
    - Built directly from cross-coupled NAND or NOR gates, so it is small, fast and cheap.
    - Types: SR latch, D latch, gated SR latch.

    Flip-flop
    - `Edge-triggered` — it samples the input only at the instant the clock changes from 0 to 1 (or 1 to 0), and ignores it at every other moment.
    - It is never transparent; the output can change at only one predictable instant per clock cycle.
    - Built from `two latches` in a master-slave arrangement, so it costs roughly twice the area.
    - Types: D, JK, T, master-slave.

    ```
       CLK / EN   __|‾‾‾‾‾‾‾‾|______|‾‾‾‾‾‾‾‾|____

       D          ___|‾‾‾|___|‾‾‾‾‾‾‾‾‾|__________

       Latch  Q   ___|‾‾‾|___|‾‾‾‾‾|______________

       FF     Q   ______|‾‾‾‾‾‾‾‾‾‾‾‾‾‾|__________
                     ^                ^
                     rising edge      rising edge
    ```

    Difference

    | Point | Latch | Flip-flop |
    |---|---|---|
    | Triggering | Level | Clock edge |
    | Transparency | Transparent while enabled | Never transparent |
    | Clock required | No | Yes |
    | Built from | Cross-coupled gates | Two latches (master-slave) |
    | Area and gate count | Fewer | About double |
    | Speed | Faster | Slower |
    | Power | Lower | Higher |
    | Timing analysis | Difficult, data can race through | Simple and predictable |
    | Glitch behaviour | A glitch on the input can pass | Blocked between edges |
    | Used in | Asynchronous circuits, buffering | Registers, counters, shift registers, FSMs |

    - Why flip-flops dominate practical design: a latch stays open for a whole half-cycle, so a new value can race forward through several stages in one clock period, giving unpredictable results. The flip-flop's edge trigger allows exactly one stage of movement per cycle, which is what makes a synchronous system analysable.
    - Latches are still used where area and power matter more than timing safety, for example in low-power pipelines — and every flip-flop is itself made of two of them.

### 8. 2(c) What is flip-fllop? What are the various kinds of register? 2 *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

Answer: A flip-flop is a clocked circuit that stores one bit (0 or 1). A register is a group of flip-flops that stores one binary word; registers are grouped by how data moves in and out (SISO, SIPO, PISO, PIPO) and, inside a CPU, by the job they do (PC, IR, AC, MAR, MDR and so on).

(The question prints "flip-fllop"; it means flip-flop.)

(a) Flip-flop

- A `flip-flop` is a `bistable` circuit: it has two stable states, `Q = 1` and `Q = 0`.
- It keeps its state until a `clock` edge tells it to change. So it works as a 1-bit memory cell.
- It has two outputs, `Q` and `Q'`, which are always opposite.
- Common types: `SR`, `D`, `JK` and `T` flip-flops. The `D` flip-flop is the one used to build registers.

```
        +----------+
   D ---| D      Q |--- Q
        |          |
  CLK --|>      Q' |--- Q'
        +----------+
   On each clock edge: Q(next) = D
```

(b) Kinds of register

A `register` is a set of n flip-flops that share one clock. It stores an n-bit word. For example, 8 flip-flops make an 8-bit register.

By how data enters and leaves (shift registers):

| Type | Data in | Data out | Main use |
|---|---|---|---|
| `SISO` (Serial In Serial Out) | 1 bit per clock | 1 bit per clock | delay line |
| `SIPO` (Serial In Parallel Out) | 1 bit per clock | all bits at once | serial to parallel conversion |
| `PISO` (Parallel In Serial Out) | all bits at once | 1 bit per clock | parallel to serial conversion |
| `PIPO` (Parallel In Parallel Out) | all bits at once | all bits at once | fast temporary storage (buffer) |

Two more kinds are the `bidirectional` shift register (shifts left or right) and the `universal` shift register (shifts both ways and also loads in parallel).

![A 4-bit serial-in serial-out shift register made of four D flip-flops sharing one clock, where each flip-flop's Q output feeds the D input of the next one](images/shift-register-gfg.png)

*A 4-bit SISO shift register: four D flip-flops in a chain, so on every clock pulse each bit moves one place to the right.*

By job inside the CPU:

| Register | What it holds |
|---|---|
| `PC` (Program Counter) | address of the next instruction |
| `IR` (Instruction Register) | the instruction being decoded and run |
| `AC` (Accumulator) | data and results of ALU work |
| `MAR` (Memory Address Register) | address of the memory location being read or written |
| `MDR` (Memory Data Register) | data just read from, or about to be written to, memory |
| General-purpose registers | any temporary data the program needs |
| Flag / status register | result conditions such as zero, carry, sign |

Points to note
- One flip-flop stores 1 bit; an n-bit register needs n flip-flops.
- A latch is level-triggered; a flip-flop is edge-triggered. Do not mix the two words.
- PIPO does no shifting; some books call it a plain "buffer register" rather than a shift register.

## Combinational vs Sequential Circuits Comparison (3)

### 1. Difference between combinational and sequential circuits. *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 CMPCT 498 (ET: N/A)]*

Answer: Combinational circuit
   - The output depends `only on the present inputs`. There is no memory and no clock.
   - Change an input and the output changes after the gate delay only.
   ```
           +----------------+
      -----|                |-----
      -----|  Logic gates   |-----   outputs = f(present inputs)
      -----|                |-----
           +----------------+
   ```
   - Examples: adder, subtractor, multiplexer, demultiplexer, encoder, decoder, comparator, code converter.

   Sequential circuit
   - The output depends on `the present inputs and the past history`, which is held in `memory elements` (flip-flops). Almost always driven by a `clock`.
   - A feedback path carries the stored state back into the logic.
   ```
           +----------------+
      -----|                |-----> outputs
      -----|  Logic gates   |
           |                |----+
           +----------------+    |
                 ^               v
                 |        +--------------+
                 +--------|  Flip-flops  |<--- CLK
                  present |  (memory)    |
                   state  +--------------+
   ```
   - Examples: flip-flop, register, counter, shift register, RAM, finite state machine.

   Difference

   | Point | Combinational | Sequential |
   |---|---|---|
   | Output depends on | Present inputs only | Present inputs + past state |
   | Memory element | None | Flip-flops or latches |
   | Clock | Not needed | Usually required |
   | Feedback path | None | Present |
   | Design tool | Truth table, K-map | State table, state diagram |
   | Speed | Faster | Slower, limited by the clock |
   | Complexity | Simpler | More complex |
   | Examples | Adder, MUX, decoder, comparator | Counter, register, shift register, FSM |

   Types of sequential circuit
   ```
   Synchronous  : all flip-flops share one clock, state changes together
   Asynchronous : the output of one flip-flop clocks the next (ripple)
   ```

   - The two are used together: a real digital system is combinational logic that computes the next state, wrapped around flip-flops that remember it. That is exactly what a `finite state machine` is.

   The two circuit families
   ![A combinational circuit block whose output depends only on its present inputs, with no feedback path](images/combinational-circuit-gfg.webp)

   ***Combinational:* output is a pure function of the present input. No memory, no clock, no feedback — adders, multiplexers, decoders and encoders. (Diagram: GeeksforGeeks, "Difference between Combinational and Sequential Circuit".)*

   ![A sequential circuit block in which the output is fed back into a memory element, so the next output depends on both the present input and the stored state](images/sequential-circuit-gfg.webp)

   ***Sequential:* output depends on the present input **and** the stored state, so the circuit needs memory and usually a clock — flip-flops, registers, counters. The feedback loop is the visible difference. (Diagram: GeeksforGeeks, "Difference between Combinational and Sequential Circuit".)*

### 2. (খ) Combinational এবং Sequential circuit এর মধ্যে পার্থক্য ডায়াগ্রাম সহকারে লিখুন। *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 773 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Combinational circuit
   - The output depends `only on the present input`. There is no memory element and no clock, so the same input always gives the same output.
   ```
           +--------------------+
      A ---|                    |--- Y1
      B ---|   Logic gates      |--- Y2
      C ---|   (no memory)      |
           +--------------------+

      Y = f(A, B, C)          present inputs only
   ```
   - Examples: half adder, full adder, multiplexer, demultiplexer, encoder, decoder, comparator.

   Sequential circuit
   - The output depends on `the present input and the stored past state`. Memory elements (flip-flops) hold that state, and a `feedback` path carries it back into the logic. A clock normally decides when the state may change.
   ```
           +--------------------+
      A ---|                    |------------> outputs
      B ---|   Combinational    |
           |   logic            |----+
           +--------------------+    |
                 ^                   v
                 |            +---------------+
                 |            |  Flip-flops   |
                 +------------|  (memory)     |<--- CLK
                  present     +---------------+
                   state
   ```
   - Examples: flip-flop, register, shift register, counter, RAM, finite state machine.

   Difference

   | Point | Combinational | Sequential |
   |---|---|---|
   | Output depends on | Present input only | Present input + previous state |
   | Memory | None | Flip-flops or latches |
   | Feedback path | Absent | Present |
   | Clock | Not needed | Normally required |
   | Design method | Truth table and K-map | State diagram and state table |
   | Speed | Faster | Slower, limited by the clock period |
   | Complexity | Simple | More complex |
   | Examples | Adder, MUX, decoder | Counter, register, FSM |

   - The two are always used together. A practical digital system is combinational logic that computes the `next state` from the `present state` and the inputs, wrapped around flip-flops that remember the state — which is exactly the definition of a finite state machine.

   ডায়াগ্রামসহ পার্থক্য
   ![A combinational circuit with inputs feeding directly to outputs and no feedback](images/combinational-circuit-gfg.webp)

   ***Combinational* — আউটপুট কেবল বর্তমান ইনপুটের উপর নির্ভর করে; কোনো মেমরি বা ফিডব্যাক নেই। (Diagram: GeeksforGeeks, "Difference between Combinational and Sequential Circuit".)*

   ![A sequential circuit with a memory element and a feedback path from output back to input](images/sequential-circuit-gfg.webp)

   ***Sequential* — আউটপুট বর্তমান ইনপুট **ও** পূর্বের অবস্থার (state) উপর নির্ভর করে; তাই মেমরি উপাদান ও ফিডব্যাক লুপ থাকে। (Diagram: GeeksforGeeks, "Difference between Combinational and Sequential Circuit".)*

### 3. Main difference between Combinational and Sequential circuits. *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1151 (ET: KUET)]*

Answer: The main difference is `memory`. A combinational circuit has none; a sequential circuit has memory and therefore remembers what happened before.

    Combinational circuit
    - Output = f(present inputs) only. Feed the same inputs and you always get the same output.
    - No memory element, no feedback path, and normally no clock.
    ```
            +----------------+
       -----|                |-----
       -----|  Logic gates   |-----   Y = f(A, B, C)
       -----|                |-----
            +----------------+
    ```
    - Examples: half adder, full adder, multiplexer, demultiplexer, encoder, decoder, comparator, code converter.

    Sequential circuit
    - Output = f(present inputs, present state). The state is held in flip-flops and fed back into the logic.
    - A clock decides when the state is allowed to change.
    ```
            +----------------+
       -----|                |------> outputs
       -----|  Logic gates   |
            |                |----+
            +----------------+    |
                  ^               v
                  |        +--------------+
                  +--------|  Flip-flops  |<--- CLK
                   present |   (memory)   |
                    state  +--------------+
    ```
    - Examples: flip-flop, register, shift register, counter, RAM, finite state machine.

    Difference

    | Point | Combinational | Sequential |
    |---|---|---|
    | Output depends on | Present inputs only | Present inputs + past state |
    | Memory element | None | Flip-flops or latches |
    | Feedback | Absent | Present |
    | Clock | Not needed | Normally required |
    | Design method | Truth table, K-map | State diagram, state table |
    | Speed | Faster | Slower, bounded by the clock |
    | Complexity | Simpler | More complex |
    | Examples | Adder, MUX, decoder | Counter, register, FSM |

    - Types of sequential circuit: `synchronous`, where every flip-flop shares one clock, and `asynchronous` (ripple), where one flip-flop clocks the next.
    - The two are always used together: a real system is combinational logic computing the next state, wrapped around flip-flops that remember it — the definition of a finite state machine.

   Feedback is the whole difference
   ![A combinational circuit without feedback, its output a direct function of its inputs](images/combinational-circuit-gfg.webp)

   *No feedback → combinational. (Diagram: GeeksforGeeks, "Difference between Combinational and Sequential Circuit".)*

   ![A sequential circuit whose output is routed back through a memory element to influence the next output](images/sequential-circuit-gfg.webp)

   *Feedback through memory → sequential. (Diagram: GeeksforGeeks, "Difference between Combinational and Sequential Circuit".)*

# Logic Families (TTL vs CMOS) (7)

## 1. (c) Compare TTL and CMOS logic family in terms of- *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1351 (ET: N/A)]*
 * **(i) Speed**
 * **(ii) Noise**
 * **(iii) Power consumption.**

   Answer: `TTL` (Transistor-Transistor Logic) is built from bipolar junction transistors; `CMOS` (Complementary Metal-Oxide-Semiconductor) is built from complementary pairs of PMOS and NMOS transistors.

   (i) Speed
   - `Classic TTL is faster than early CMOS.` Standard 74 TTL has a propagation delay of about 10 ns, 74LS about 9 ns and 74F about 3 ns. The original 4000-series CMOS was slow, around 50 ns, because its MOSFETs had to charge relatively large gate capacitances at low current.
   - `Modern CMOS is faster than any TTL.` 74HC is roughly equal to 74LS, while 74AC and 74LVC are well under 3 ns. Today every high-speed processor is CMOS.
   ```
      74 (TTL)      ~10 ns          4000 (old CMOS)   ~50 ns
      74LS (TTL)    ~9  ns          74HC  (CMOS)      ~8  ns
      74F  (TTL)    ~3  ns          74AC  (CMOS)      ~3  ns
   ```

   (ii) Noise immunity
   - `CMOS is far better` — its noise margin is roughly `2 to 3 times` that of TTL.
   ```
      TTL  (5 V)   :  VIL = 0.8 V , VIH = 2.0 V
                      noise margin about 0.4 V

      CMOS (5 V)   :  VIL = 1.5 V , VIH = 3.5 V
                      noise margin about 1.5 V
   ```
   - The reason: a CMOS gate switches near `Vdd/2`, so the 0 and 1 ranges are wide and symmetrical. A TTL gate's thresholds sit close together near 1.4 V, leaving a narrow band.
   - This is why CMOS is preferred in industrial and noisy environments, and why TTL needs careful decoupling.

   (iii) Power consumption
   - `CMOS uses far less power`, which is the single biggest reason it replaced TTL.
   - A TTL gate draws current `continuously`, because a transistor is always conducting in one state or the other. About 10 mW per gate for standard TTL, 2 mW for 74LS.
   - A CMOS gate draws almost `no static current` at all — in either state, one of the two complementary transistors is off, so there is no path from Vdd to ground. Static power is in nanowatts.
   - CMOS consumes power only `while switching`, to charge and discharge the load capacitance:
   ```
      P(dynamic) = C . Vdd^2 . f
   ```
   - So CMOS power rises with the clock frequency. At very high frequency it can approach TTL levels, but at low or moderate speed it is thousands of times lower.

   Summary

   | Point | TTL | CMOS |
   |---|---|---|
   | Built from | Bipolar transistors | PMOS + NMOS pairs |
   | Speed | Fast in classic families | Slow in old families, fastest today |
   | Noise margin | About 0.4 V — poor | About 1.5 V — 2-3 times better |
   | Static power | High, about 10 mW per gate | Almost zero |
   | Dynamic power | Roughly constant | Rises with frequency |
   | Supply voltage | 5 V only | 3 to 18 V (4000), 1.8-5 V modern |
   | Fan-out | About 10 | Very high (over 50), limited by capacitance |
   | Packing density | Low | Very high — the reason for VLSI |
   | Cost per gate | Higher | Lower |
   | Used in | Legacy and some interface circuits | Everything modern: CPU, memory, ASIC |

## 2. Describe the important characteristics of digital IC's. *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 CMPCT 556 (ET: BIBM)]*

Answer: A `digital IC` (integrated circuit) contains many logic gates fabricated on one silicon chip. Important characteristics considered when choosing one:

   | # | Characteristic | Key point |
   |---|---|---|
   | 1 | Propagation delay (t_pd) | Time between input change and output change; sets max speed. 74LS TTL ~9ns, 74AC CMOS ~3ns, ECL ~1ns |
   | 2 | Power dissipation | Power per gate; TTL draws current continuously (~10mW), CMOS near-zero static, only `P=C·Vdd²·f` while switching |
   | 3 | Speed-power product | `t_pd × power` (pJ) — lower is better; fairest way to compare families since speed can be bought with power |
   | 4 | Fan-in | Number of inputs a gate accepts; large fan-in slows the gate down |
   | 5 | Fan-out | Number of similar gates one output can drive at valid levels; TTL ~10, CMOS much higher (capacitance-limited) |
   | 6 | Noise margin | Largest unwanted voltage tolerated without misreading; `NM = VOH(min)-VIH(min)` / `VIL(max)-VOL(max)`; TTL ~0.4V, CMOS ~1.5V |
   | 7 | Logic levels & supply voltage | Voltage ranges for 0/1 and supply needed; TTL is 5V only, CMOS 1.8–18V (mixing needs a level translator) |
   | 8 | Operating temperature | Commercial 0–70°C, Industrial -40–85°C, Military -55–125°C |
   | 9 | Packing density | SSI (≤12 gates) to ULSI (>1M); CMOS has the highest density, hence used in VLSI |
   | 10 | Current parameters | IOH/IOL (output drive capability), IIH/IIL (input demand) — together set fan-out |
   | 11 | Other | Cost, package type, ESD sensitivity (CMOS inputs need protection), voltage/current compatibility with the rest of the board |

   - These trade off against each other — speed, power, noise immunity and cost cannot all be maximised at once. CMOS wins on power, density and noise margin, which is why it dominates modern design.

## 3. (c) What is fan-in and fan out? *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 891 (ET: N/A)]*

Answer: Fan-in
   - `Fan-in` is the `number of inputs` a logic gate can accept, fixed by the gate's design.
   ```
      A ---|‾‾\
      B ---|    )--- Y          fan-in = 3
      C ---|__/
   ```
   - A large fan-in makes the gate `slower` and `weaker` (series transistors in CMOS add resistance), so it is usually kept to 4 or fewer; a wider function is built as a tree of small gates instead.

   Fan-out
   - `Fan-out` is the `number of similar gate inputs` one output can drive while still giving valid logic levels.
   ```
                           +--> gate 1
                           +--> gate 2
      Y (one output) ------+--> gate 3          fan-out = 4
                           +--> gate 4
   ```
   - Calculated from current ratings: `Fan-out = min( IOH(max)/IIH(max), IOL(max)/IIL(max) )`.
   - TTL example: IOL=16mA, IIL=1.6mA -> 10; IOH=400uA, IIH=40uA -> 10, so fan-out = 10.
   - Typical values: TTL ≈ 10, ECL ≈ 25, CMOS ≈ 50+ (in principle, since CMOS inputs draw almost no DC current — its real limit is capacitive loading/propagation delay, not current).
   - Exceeding fan-out makes `VOH fall` and `VOL rise` (shrinking noise margin) and slows edges; the fix is a `buffer`/line driver between source and loads.

   | Point | Fan-in | Fan-out |
   |---|---|---|
   | Meaning | Number of inputs a gate accepts | Number of gate inputs one output can drive |
   | Side of the gate | Input | Output |
   | Set by | The gate's internal design | Output and input current ratings |
   | Effect of a large value | Slower, weaker gate | Degraded logic levels, slower edges |
   | Typical value | 2 to 4 | 10 (TTL), 50+ (CMOS) |

## 4. Difference between Analog and Digital Circuit. *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 873 (ET: N/A)]*

Answer: An `analog circuit` works with signals that vary `continuously` over a range of values (built from R, L, C, diodes, transistors, op-amps). A `digital circuit` works with signals that take only `two discrete` values, 0 and 1 (built from logic gates, flip-flops, counters), analysed with Boolean algebra/truth tables/K-maps.

   ```
      Analog signal                     Digital signal
           /‾‾\      /‾‾\                    __|‾‾‾|___|‾‾‾|___
      ----/    \____/    \----          any value        only two levels
   ```

   | Point | Analog circuit | Digital circuit |
   |---|---|---|
   | Signal | Continuous, any value | Discrete, only 0 and 1 |
   | Components | R, L, C, diode, op-amp | Logic gates, flip-flops |
   | Design method | Circuit equations, calculus | Boolean algebra, truth table, K-map |
   | Noise immunity | Poor — noise adds to the signal permanently | Excellent — level restored at every gate |
   | Accuracy | Limited by component tolerance/drift | Set by the number of bits |
   | Storage | Degrades over time | Easy and exact |
   | Power | Often continuous | Mostly only while switching (CMOS) |
   | Integration density | Low | Very high (VLSI) |
   | Examples | Amplifier, radio, filter, power supply | Computer, calculator, digital watch |

   - Digital is preferred mainly for `noise immunity` (every gate regenerates a clean 0/1) and `exact storage/copying` with error detection (parity, CRC). Real-world systems are usually `mixed-signal`: an ADC converts an analog sensor signal to bits for digital processing, and a DAC converts the result back for output.

## 5. Sources of transient fault and permanent fault in a digital system consists of hardware and software? Example based on Hardware and software. *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1036 (ET: BUET)]*

Answer: A `fault` is a defect that can make a digital system behave incorrectly. Faults are classified by `how long they last`.
   ```
   Transient fault : appears for a short time and then disappears by itself.
                     The hardware is not damaged. Also called a soft error.

   Permanent fault : stays until the faulty part is repaired or replaced.
                     Also called a hard fault or a solid fault.
   ```

   Sources of transient faults

   Hardware
   - `Cosmic rays and alpha particles` hitting a memory cell and flipping a bit — the classic `single event upset (SEU)`, the reason servers use ECC RAM.
   - `Power supply fluctuation`, brownouts, voltage droop and ground bounce.
   - `Electromagnetic interference` from a motor, a relay or a nearby radio transmitter.
   - `Metastability` — a flip-flop sampled too close to the clock edge settles unpredictably.
   - Example: a lightning surge flips a bit in RAM, the program misreads it, and a reboot clears it.

   Software
   - `Race condition` — two threads reach the same data in an unexpected order, so the bug appears only occasionally.
   - `Deadlock` or `livelock` that clears when one process times out.
   - `Memory leak` or temporary exhaustion of a buffer or a connection pool under peak load.
   - `Timing and synchronisation` errors that show up only under a particular load.
   - Example: a web app fails once during a traffic spike because two threads updated the same counter at the same instant.

   Sources of permanent faults

   Hardware
   - `Manufacturing defects` — a broken track, a short between layers, a bad solder joint.
   - `Wear-out mechanisms` — electromigration thinning a metal line, gate-oxide breakdown, hot-carrier degradation.
   - `Physical damage` — a burnt IC, a cracked board, a connector broken off.
   - Modelled in testing as `stuck-at-0` and `stuck-at-1` faults, where a line is permanently held at one value.
   - Example: a data line on a memory bus is shorted to ground, so that bit reads 0 everywhere, every time.

   Software
   - `Logic error` in the code — a wrong formula, an off-by-one loop bound, a missing case.
   - `Design error` in the algorithm or the specification itself.
   - `Corrupted firmware` or a bad update that leaves the system permanently broken.
   - Example: a leap-year calculation that omits the century rule fails identically every time the date is 29 February 2100.

   Detection and handling

   | Fault type | Detection | Handling |
   |---|---|---|
   | Transient | Parity, ECC, checksum, CRC, watchdog timer | Retry, correct with ECC, reset, re-transmit |
   | Permanent | Built-in self-test, stuck-at test vectors, diagnostics | Replace the part, use a redundant spare, patch the code |

   - A transient fault `goes away on retry`, so the cure is redundancy in time — retry, ECC, re-transmission. A permanent fault does not, so the cure is redundancy in space — a spare unit or repair.

## 6. What is IC? Advantages of IC over discrete component circuit. Why do IC's need small power for their operation? *[BTRC Assistant Director (Technical) 2019 CMPCT 1147 (ET: N/A)]*

Answer: What an IC is
   - An `integrated circuit (IC)` is a complete electronic circuit — transistors, diodes, resistors and their interconnections — fabricated together on a single small piece of semiconductor, usually silicon.
   - Invented by `Jack Kilby` (1958) / `Robert Noyce` (1959). Modern chips hold billions of transistors in a few square centimetres.
   ```
   Scale of integration
      SSI  : up to 12 gates            MSI  : 12 to 100 gates
      LSI  : 100 to 10,000             VLSI : over 10,000
      ULSI : over 1 million
   ```

   Advantages of an IC over a discrete-component circuit
   - `Very small size` — thousands of components in the space one discrete transistor took.
   - `Low cost` — many identical chips are made on one wafer in the same steps, so cost per circuit falls with volume.
   - `High reliability` — discrete circuits mostly fail at soldered joints; an IC has almost none, since interconnections are formed on-chip.
   - `Low power consumption` — components are tiny, so currents and voltages are small.
   - `Higher speed` — micron-scale interconnections mean lower stray capacitance/inductance than centimetre-long wires.
   - `Light weight, easy replacement, simpler assembly` — fewer discrete parts to buy, place and solder.

   Why an IC needs small power for its operation
   - `Very small components` — nanometre channel lengths need microampere switching currents, not milliampere.
   - `Very short interconnections` give tiny capacitance `C`, and dynamic power `P = C·Vdd²·f`, so small C means small power.
   - `Low supply voltage` (1.0–3.3 V vs 5–12 V discrete) — power depends on `Vdd²`, so halving Vdd cuts power to a quarter.
   - `CMOS technology` — one of the complementary transistor pair is always off, so static current is almost zero; power is drawn mainly during switching.
   - Result: a discrete gate may dissipate tens of milliwatts, while an equivalent CMOS gate on-chip dissipates nanowatts idle — this is what makes battery-powered devices possible.

## 7. 2(d) Describe advantages of using CMOS over TTL in modern VLSI design. *[47th BCS Computer Science (971) (ET: BPSC)]*

Answer: CMOS is preferred over TTL in modern VLSI design because it uses almost no power when idle, takes very little chip area, resists noise well, works at low voltage and becomes better as transistors are made smaller. So millions or billions of gates can fit on one chip without too much heat.

- CMOS (Complementary Metal Oxide Semiconductor) uses PMOS and NMOS transistors in pairs.
- TTL (Transistor-Transistor Logic) uses bipolar transistors (BJT) and resistors.

Why CMOS saves power
```
        VDD
         |
      [ PMOS ]   <- ON when input = 0
         |
 IN -----+----- OUT
         |
      [ NMOS ]   <- ON when input = 1
         |
        GND

In a steady state one of the two is always OFF,
so there is no direct path from VDD to GND.
```

Advantages of CMOS over TTL

| Advantage | CMOS | TTL |
|---|---|---|
| Static power | Almost zero | About 10 mW per standard gate |
| Packing density | Very high: small transistors, no resistors | Low: BJTs and resistors take more area |
| Noise margin | High, about 30% of the supply (about 1.5 V at 5 V) | Low, about 0.4 V |
| Supply voltage | Wide range; modern chips use about 1 V or less | Fixed at 5 V |
| Output swing | Full, 0 V to VDD | About 0.2 V to 3.4 V |
| Input current | Almost zero, so high fan-out | Needs input current; fan-out about 10 |
| Scaling | Smaller transistors are faster and use less power | Hard to scale down |

Why these matter in VLSI
- Less heat: with TTL, 1 million gates x 10 mW = 10,000 W, which no chip can handle. CMOS makes large chips possible.
- More functions fit on one chip, so the cost per gate is low.
- Low power gives long battery life in phones and laptops.
- Analog, digital and memory circuits can be made on the same chip.

Points to note
- CMOS uses power mainly when it switches: `P = C x V^2 x f`. So its power rises with frequency, and lowering the voltage saves a lot of power.
- Very small modern transistors also have some leakage current, so static power is small but not exactly zero.
- Weak point: CMOS inputs are easily damaged by static electricity (ESD).

# 2's Complement & Binary Arithmetic (6)

## 1. 2-এর পরিপূরক পদ্ধতি কী? 2-এর পরিপূরক পদ্ধতি ব্যবহার করে (-15)_{10} থেকে (+11)_{10} বিয়োগ করুন। *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 CMPCT 406 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) 2's complement method
   - `2's complement` is the standard way a computer stores negative numbers and performs subtraction.
   - To find the 2's complement of a number: `invert every bit (1's complement), then add 1`.
   ```
      2's complement of N = (1's complement of N) + 1
   ```
   - Why it is used:
   ```
   Subtraction becomes addition : A - B = A + (2's complement of B)
                                  so one adder circuit does both jobs
   Only ONE representation of zero (unlike 1's complement, which has +0 and -0)
   The MSB is automatically the sign bit : 0 = positive , 1 = negative
   An 8-bit register holds the range -128 to +127
   ```

   The problem: subtract (+11) from (-15), that is `-15 - 11`

   Step 1 — write both numbers in 8-bit 2's complement
   ```
      +15 =  0000 1111
      invert : 1111 0000
      add 1  : 1111 0001
      -15    = 1111 0001

      +11 =  0000 1011
      invert : 1111 0100
      add 1  : 1111 0101
      -11    = 1111 0101
   ```

   Step 2 — turn the subtraction into an addition
   ```
      (-15) - (+11) = (-15) + (-11)
   ```

   Step 3 — add
   ```
         1111 0001        (-15)
      +  1111 0101        (-11)
      ------------------
       1 1110 0110
       ^
       carry out of the 8th bit is DISCARDED in 8-bit arithmetic

      Result = 1110 0110
   ```

   Step 4 — read the result back
   ```
      The MSB is 1, so the result is negative.
      Take the 2's complement to find its magnitude :

         1110 0110
      invert : 0001 1001
      add 1  : 0001 1010  =  16 + 8 + 2 = 26

      Result = -26
   ```

   Check
   ```
      -15 - 11 = -26        correct
   ```

   Overflow check
   ```
      Both operands are negative and the result is negative  ->  no overflow.
      Overflow in 2's complement occurs only when two numbers of the SAME sign
      give a result of the OPPOSITE sign.
   ```

   - Point worth noting: the `carry out is simply thrown away`; it is not an error. Overflow is detected by the sign rule above, or equivalently when the carry `into` the sign bit differs from the carry `out` of it.

## 2. BCD Addition: 00010011 + 00100110 *[NPCBL Junior Assistant Manager (ICT) 2022 CMPCT 644 (ET: BUET)]*

Answer: `BCD` (Binary Coded Decimal) writes each decimal digit separately as a 4-bit group. Only `0000 to 1001` are valid; the six patterns `1010 to 1111` are illegal.

   The problem
   ```
      0001 0011  +  0010 0110
   ```

   Step 1 — read the two BCD numbers
   ```
      0001 0011  ->  0001 = 1 , 0011 = 3  ->  decimal 13
      0010 0110  ->  0010 = 2 , 0110 = 6  ->  decimal 26

      Expected answer : 13 + 26 = 39
   ```

   Step 2 — add the groups as ordinary binary, right group first
   ```
      Units group :      0011      (3)
                       + 0110      (6)
                       --------
                         1001      (9)     valid, 9 <= 9, no correction

      Tens group  :      0001      (1)
                       + 0010      (2)
                       --------
                         0011      (3)     valid, no correction
   ```

   Step 3 — result
   ```
         0001 0011        (13)
      +  0010 0110        (26)
      -----------------
         0011 1001        (39)

      0011 = 3 ,  1001 = 9   ->   39        correct
   ```

   The BCD correction rule (needed when a group is invalid)
   ```
      If a 4-bit group exceeds 9, or produces a carry out,
      ADD 0110 (decimal 6) to that group and carry 1 to the next group.
   ```
   - Reason: 4 bits hold 16 combinations but a decimal digit uses only 10, so the six unused patterns must be skipped.

   Example where the correction is needed — 18 + 15
   ```
      Units :   1000  (8)
              + 0101  (5)
              -------
                1101  (13)  ->  INVALID, greater than 9
              + 0110  (add 6)
              -------
              1 0011  ->  digit 3, carry 1 to the tens group

      Tens  :   0001  (1)
              + 0001  (1)
              + 0001  (carry)
              -------
                0011  (3)  valid

      Result : 0011 0011 = 33        and 18 + 15 = 33     correct
   ```

   - In this question `no correction was needed`, because both groups stayed within 0 to 9. Stating the correction rule anyway shows the examiner that the method is understood.

## 3. (a) For two 8bit binary numbers. What will be output values in 2’s complement format: (i) (10000000+10000000) (ii) (11111111-01111111) *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1138 (ET: N/A)]*

   Answer:

   (i) `10000000 + 10000000`
   ```
       1000 0000
     + 1000 0000
     -----------
      1 0000 0000    ->  carry out of the 8th bit is discarded

     8-bit result = 0000 0000
   ```
   - Overflow check: adding two negative numbers (`10000000` = -128 each) produced a non-negative result (0), which is the classic sign of overflow — the true sum, -256, cannot fit in 8 bits.
   - Formally, the carry into the sign bit (0) differs from the carry out of the sign bit (1), confirming `overflow`.
   - Output: `00000000`, with the overflow flag set (the result is not mathematically valid).

   (ii) `11111111 - 01111111`
   - Subtraction is done by adding the 2's complement of the second number.
   ```
     2's complement of 01111111:
        invert : 1000 0000
        add 1  : 1000 0001

     1111 1111
   + 1000 0001
   -----------
    1 0000 0000   ->  carry out of the 8th bit is discarded

     8-bit result = 1000 0000
   ```
   - Carry into the sign bit (1) equals carry out of the sign bit (1), so there is `no overflow` here.
   - As signed numbers: `11111111 = -1` and `01111111 = +127`, so `-1 - 127 = -128`, and `10000000` is indeed `-128` in 8-bit 2's complement — the result checks out.
   - Output: `10000000` (decimal -128), no overflow.

## 4. How many bits have to change to convert int A to int B. Sample A=31 and B=14. *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 CMPCT 1164 (ET: N/A)]*

Answer: The number of bit positions in which two numbers differ is called their `Hamming distance`. It is found by taking the `XOR` of the two numbers and counting the 1s in the result.

   Step 1 — write both numbers in binary
   ```
      A = 31 = 0001 1111
      B = 14 = 0000 1110
   ```

   Step 2 — take the XOR
   ```
         0001 1111        (A = 31)
      XOR
         0000 1110        (B = 14)
      ------------------
         0001 0001

      XOR gives 1 wherever the two bits DIFFER and 0 where they are the same.
   ```

   Step 3 — count the 1s in the result
   ```
      0001 0001  ->  two 1s
   ```
   ```
      Answer : 2 bits have to change
   ```

   Verification, position by position
   ```
      bit position :  7  6  5  4  3  2  1  0
      A = 31       :  0  0  0  1  1  1  1  1
      B = 14       :  0  0  0  0  1  1  1  0
      differ?      :  .  .  .  X  .  .  .  X
                                ^           ^
                             bit 4       bit 0
   ```
   - Bit 4 must change from 1 to 0, and bit 0 from 1 to 0. All the other bits already match.

   General method
   ```
      count = popcount(A XOR B)
   ```
   ```c
   int bitsToChange(int a, int b) {
       int x = a ^ b, count = 0;
       while (x) {
           count += x & 1;
           x >>= 1;
       }
       return count;
   }
   ```
   - A faster version uses `x = x & (x - 1)` in the loop, which clears the lowest set bit each time, so the loop runs once per set bit rather than once per bit position. In C++ the built-in `__builtin_popcount(a ^ b)` does the same in one instruction.

   - Point worth noting: this is exactly how `Hamming distance` is defined in coding theory. An error-correcting code keeps a minimum distance `d` between valid codewords so that up to `d-1` errors can be detected and up to `(d-1)/2` corrected.

## 5. ৬ (খ) BCD পদ্ধতিতে যোগ করুনঃ 010001010000+010000010111 *[Nuclear Powerplant Company Bangladesh Limited (NPCBL) Junior Executive Trainee 2022 (ET: IBA)]*

Answer: `010001010000 + 010000010111 = 100001100111` in BCD, which is `450 + 417 = 867` in decimal. (Answered in English, as required for IT topics.)

In BCD (Binary Coded Decimal) each decimal digit is written with its own 4 bits. So first split the numbers into groups of 4 bits.
```
0100 0101 0000   =  4 5 0
0100 0001 0111   =  4 1 7
```

Rule of BCD addition
- Add each 4-bit group like normal binary, starting from the right.
- If the sum of a group is 9 (`1001`) or less and there is no carry out, the group is correct.
- If the sum is more than 9, or there is a carry out of the group, add 6 (`0110`) to that group and send the carry to the next group on the left.

Working
```
              Hundreds   Tens    Units
  450    =      0100     0101     0000
  417    =    + 0100     0001     0111
              -------------------------
  Sum    =      1000     0110     0111
  Digit  =        8        6        7
```

| Group | Binary sum | Decimal | More than 9, or carry? | Add 0110? |
|---|---|---|---|---|
| Units | 0000 + 0111 = 0111 | 7 | No | No |
| Tens | 0101 + 0001 = 0110 | 6 | No | No |
| Hundreds | 0100 + 0100 = 1000 | 8 | No | No |

No group needs the correction, so the sum is already a valid BCD number.

Check: `450 + 417 = 867`, and `867` in BCD is `1000 0110 0111`. It matches.

Final answer: `1000 0110 0111` (BCD) = `867`

When the correction is needed (short example)
```
  8 + 5 :   1000 + 0101 = 1101     (13 is more than 9, not valid BCD)
            1101 + 0110 = 1 0011   -> 0001 0011 = 13
```

Points to note
- The codes `1010` to `1111` are not valid in BCD. If one of them appears in a sum, add `0110`.
- 6 is added because 4 bits can hold 16 values, but BCD uses only 10 of them. So 6 codes must be skipped.
- Write in the answer that you checked every group and no correction was needed.

## 6. (৬) ২ এর পরিপূরক পদ্ধতি ব্যবহার করে ( 32 )<sub>10</sub> থেকে (18)<sub>10</sub> বিয়োগ করুন।৫ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

Answer: (Answered in English, as required for IT topics.) `(32)10 - (18)10 = (14)10 = (00001110)2`. We add the 2's complement of 18 to 32 and drop the final carry.

Rule
```
A - B = A + (2's complement of B)
2's complement of B = (invert every bit of B) + 1
```

Step 1: Write both numbers in 8-bit binary
```
32 = 0010 0000
18 = 0001 0010
```

Step 2: Find the 2's complement of 18
```
18              = 0001 0010
1's complement  = 1110 1101
add 1           =         1
                  ---------
2's complement  = 1110 1110      (this is -18)
```

Step 3: Add it to 32
```
     0010 0000     ( 32)
  +  1110 1110     (-18)
  -------------
   1 0000 1110
   ^
   end carry, discard it
```

Step 4: Read the result
```
0000 1110 = 8 + 4 + 2 = 14
```
- The sign bit (leftmost bit) is 0, so the result is positive.
- Check: `32 - 18 = 14`, correct.

Final answer: `(14)10 = (00001110)2`

Points to note
- End carry present: the result is positive, and we discard the carry.
- No end carry: the result is negative. Then take the 2's complement of the result and put a minus sign before it.
- Use the same number of bits for both numbers before inverting. Here 32 needs 6 bits plus a sign bit, so 7 bits are the minimum and 8 bits is the usual choice.

# Number Systems & Codes (3)

## 1. X = 00110, Y = 11100 are represented in 5-bit signed 2's complement system. Then their sum X + Y in 6-bit signed 2's complemented representation is? (05) *[BREB Assistant Programmer 21.12.2025 BTBX 310]*

Answer: **The answer is `000010`.**

What 2's complement representation means
- The **leftmost bit is the sign bit**: `0` = positive, `1` = negative.
- For a **negative** number, the magnitude is found by taking the **2's complement** — invert every bit, then add 1.

Step 1 — find the decimal value of X
```
X = 00110   sign bit = 0  ->  POSITIVE
magnitude   = 0110  =  4 + 2  =  6
X = +6
```

Step 2 — find the decimal value of Y
```
Y = 11100   sign bit = 1  ->  NEGATIVE
take the 2's complement to get the magnitude:
    invert 11100  ->  00011
    add 1         ->  00100  =  4
Y = -4
```

Step 3 — add them
$$X + Y = (+6) + (-4) = +2$$

Step 4 — write +2 in **6-bit** signed 2's complement
```
+2  =  000010
```

Verification — do the addition directly in binary
```
Sign-extend both to 6 bits (copy the sign bit leftward):
    X = 00110  ->  000110
    Y = 11100  ->  111100

      000110
    + 111100
    ---------
    1000010        7 bits
     ^
     discard this carry out of the sign position

    =  000010   =  +2        correct
```
- **Sign extension** is what makes this work: a positive number is padded with `0`s and a negative number with `1`s. Padding `Y` with a `0` instead would turn −4 into +28 and give the wrong answer.

**Final answer: `000010`**

Points to note
- In 2's complement, **addition and subtraction use the same circuit** — there is no separate "subtract" hardware, and no separate `+0` and `−0`. That is exactly why computers use it instead of sign-magnitude or 1's complement.
- The carry out of the sign bit is **discarded**, and on its own it does **not** mean overflow. Real overflow is detected when the carry **into** the sign bit differs from the carry **out** of it — which does not happen here.
- Range check: an `n`-bit 2's complement number spans `−2ⁿ⁻¹ … +2ⁿ⁻¹ − 1`. For 6 bits that is **−32 to +31**, and +2 fits comfortably.

## 2. (b) Represent - 25 in 8 bit binary using 2's complement. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 76 (ET: BPSC)]*

Answer: 2's complement is the standard way computers store negative numbers. The method is: write the positive value, invert every bit, then add 1.

   Step 1 — write +25 in 8 bits
   ```
      25 / 2 = 12  r 1
      12 / 2 =  6  r 0
       6 / 2 =  3  r 0
       3 / 2 =  1  r 1
       1 / 2 =  0  r 1

      (25)10 = (11001)2  ->  in 8 bits :  0001 1001
   ```

   Step 2 — take the 1's complement (invert every bit)
   ```
      +25       :  0 0 0 1 1 0 0 1
      invert    :  1 1 1 0 0 1 1 0        <- 1's complement
   ```

   Step 3 — add 1
   ```
        1 1 1 0 0 1 1 0
      +             0 1
      -----------------
        1 1 1 0 0 1 1 1
   ```

   Answer
   ```
      -25  =  (11100111)2  =  (E7)16
   ```

   Verification — add +25 and -25; the result must be 0
   ```
        0 0 0 1 1 0 0 1     (+25)
      + 1 1 1 0 0 1 1 1     (-25)
      -----------------
      1 0 0 0 0 0 0 0 0
      ^
      carry out is discarded in 8-bit arithmetic

      Result = 0000 0000 = 0     correct
   ```

   Verification by place value
   ```
   In 2's complement the MSB carries a NEGATIVE weight:

      1      1     1    0    0   1  1  1
    -128    64    32   16    8   4  2  1
    -128 + 64 + 32 + 0 + 0 + 4 + 2 + 1 = -25     correct
   ```

   Points to note
   - The MSB is the `sign bit`: 0 means positive, 1 means negative. Here it is 1, as expected.
   - An 8-bit 2's complement register holds the range `-128 to +127`.
   - 2's complement is used because subtraction becomes addition — the same adder circuit handles both — and because it has only one representation of zero, unlike 1's complement and sign-magnitude.

## 3. Convert the following octal number into decimal and hexadecimal: (651.124)_8. *[Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024 CMPCT 397 (ET: JOCL)], [BPDB Assistant Engineer (CSE) 10.05.2024 (ET: BUET)]*

    Answer: Convert **(651.124)₈** to decimal and to hexadecimal.

    **1. Octal → Decimal** — use positional weights, powers of 8
    ```
    Integer part:
      6 x 8^2  +  5 x 8^1  +  1 x 8^0
    = 6 x 64   +  5 x 8    +  1 x 1
    = 384      +  40       +  1
    = 425

    Fractional part:
      1 x 8^-1  +  2 x 8^-2  +  4 x 8^-3
    = 1/8       +  2/64      +  4/512
    = 0.125     +  0.03125   +  0.0078125
    = 0.1640625
    ```
    - **Decimal value = `(425.1640625)₁₀`**

    **2. Octal → Hexadecimal** — go through binary, because 8 = 2³ and 16 = 2⁴

    Step A — replace each octal digit with **3 bits**
    ```
      6    5    1   .   1    2    4
     110  101  001  .  001  010  100

    (651.124)8 = (110101001.001010100)2
    ```

    Step B — regroup into **4-bit** nibbles, **outward from the binary point**
    - Integer part: group **right to left**, pad the **left** with zeros.
    - Fractional part: group **left to right**, pad the **right** with zeros.
    ```
    integer   110101001  ->  0001 1010 1001  ->  1   A   9
                              ^^^^ padded left

    fraction  .001010100 ->  .0010 1010 0000 ->  .2  A   0
                                        ^^^^ padded RIGHT
    ```
    - **Hexadecimal value = `(1A9.2A0)₁₆ = (1A9.2A)₁₆`** — the trailing zero may be dropped, exactly as a trailing zero is dropped in decimal.

    Verification of the fraction, directly from decimal
    ```
    0.1640625 x 16 = 2.625   -> digit 2, carry 0.625
    0.625     x 16 = 10.0    -> digit A, remainder 0  -> stop

    0.1640625 = 0.2A (hex)     confirms the regrouping above
    ```

    Summary

| Base | Value |
|---|---|
| Octal | `(651.124)₈` |
| Binary | `(110101001.001010100)₂` |
| **Decimal** | **`(425.1640625)₁₀`** |
| **Hexadecimal** | **`(1A9.2A)₁₆`** |

    Points to note
    - **The padding direction is where marks are lost.** The integer part pads on the **left** and the fractional part pads on the **right**, because in both cases the padding must be the side **away** from the binary point — adding zeros there does not change the value.
    - Going through **binary** is always faster than octal → decimal → hexadecimal, because 3 and 4 both divide evenly into powers of 2. Never convert through decimal unless the question asks for the decimal value anyway.
    - Quick check: 425 ÷ 16 = 26 remainder 9; 26 ÷ 16 = 1 remainder 10 (A); 1 ÷ 16 = 0 remainder 1 → **1A9** ✓

# Finite State Machines (FSM) (1)

## 1. A traffic signal cycles from RED to YELLOW, YELLOW to GREEN and GREEN to RED. In each cycle RED is turned for 100 seconds, YELLOW is turned for 40 seconds and GREEN is turned for 80 seconds. The traffic has to be implemented using FSM. The only input to this FSM is a clock of 10 second period. The minimum number of flip-flops require to implement this FSM is? *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 CMPCT 1455 (ET: BUET)]*

Answer: The number of flip-flops needed depends on the number of **distinct states**, not the number of colours — the FSM must count elapsed clock ticks to know when to switch.

   Step 1 — ticks per colour (clock period = 10 s)
   ```
      RED    : 100 / 10 = 10 ticks
      YELLOW :  40 / 10 =  4 ticks
      GREEN  :  80 / 10 =  8 ticks
   ```

   Step 2 — total states in one full cycle
   ```
      Total time   = 100 + 40 + 80 = 220 s
      Total states = 220 / 10 = 22
   ```

   Step 3 — minimum flip-flops (n flip-flops give 2^n states)
   ```
      2^4 = 16  <  22   not enough
      2^5 = 32  >= 22   enough
      n = ceil(log2(22)) = 5
   ```

   **Minimum number of flip-flops = 5**

   State allocation (22 of 32 possible states used; the rest are don't-cares)
   ```
      State 0  to 9   ->  RED    (10 states, 100 s)
      State 10 to 13  ->  YELLOW ( 4 states,  40 s)
      State 14 to 21  ->  GREEN  ( 8 states,  80 s)
   ```

   State diagram (compressed)
   ```
   State diagram (compressed - 22 states in one cycle, one state per 10 seconds)

        [start]
           |
           v
      +--> RED_1 -> RED_2 -> ... -> RED_10        10 states, 100 s
      |                                 |
      |                                 v
      |    YELLOW_1 -> ... -> YELLOW_4             4 states,  40 s
      |                           |
      |                           v
      |    GREEN_1 -> ... -> GREEN_8               8 states,  80 s
      |                          |
      +--------------------------+
                 (back to RED_1)

   Every transition is driven by ONE input: the clock tick.
   Total = 10 + 4 + 8 = 22 states, so ceil(log2 22) = 5 flip-flops.
   ```
   - Common mistake: answering `3` flip-flops (one per colour) — the only input is the clock, so the FSM must count ticks within a colour, giving 22 states, not 3.
