<!-- TOC START -->
**Table of Contents** — 8 subtopics · 149 questions

- [Number Systems & Binary Arithmetic (76)](#number-systems--binary-arithmetic-76)
- [Logic Gates & Universal Gates (25)](#logic-gates--universal-gates-25)
- [Boolean Algebra & Simplification (16)](#boolean-algebra--simplification-16)
- [Sequential Circuits (Flip-Flops) (14)](#sequential-circuits-flip-flops-14)
- [Combinational Circuits (MUX, Decoder) (9)](#combinational-circuits-mux-decoder-9)
- [Digital Logic & Number Systems (4)](#digital-logic--number-systems-4)
- [Adders & Arithmetic Circuits (3)](#adders--arithmetic-circuits-3)
- [Binary Codes (BCD, Gray, Excess-3) (2)](#binary-codes-bcd-gray-excess-3-2)

<!-- TOC END -->

---

## Number Systems & Binary Arithmetic (76)

1. **Convert binary 110101 to decimal.** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 43  
   B) 45  
   C) 47  
   D) 53

   answer: D — 53  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 53.** Add the place values of every bit that is 1: 32 + 16 + 4 + 1 = 53.

   In the binary (base-2) system, each position has a *place value* that is a power of 2. The rightmost bit is worth $2^0 = 1$, the next is $2^1 = 2$, then 4, 8, 16, 32 and so on. To convert binary to decimal, multiply each bit by its place value and add.

   | Bit | 1 | 1 | 0 | 1 | 0 | 1 |
   |---|---|---|---|---|---|---|
   | Place value | 32 | 16 | 8 | 4 | 2 | 1 |
   | Product | 32 | 16 | 0 | 4 | 0 | 1 |

   Sum = 32 + 16 + 4 + 1 = **53**.

   **Why the other options are wrong**
   - A) 43 = 101011 in binary, a different bit pattern.
   - B) 45 = 101101 — the 8 and 4 bits are swapped with ours.
   - C) 47 = 101111 — it has extra 1s in the 2 and 8 places.

   **Remember for the exam**
   - Place values to learn by heart: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024.
   - An n-bit unsigned number can hold values from 0 to $2^n - 1$ (6 bits → 0 to 63).
   - Decimal → binary: divide by 2 again and again and read the remainders from bottom to top.
   - A binary number ending in 1 is odd; ending in 0 is even.

   </details>

2. **The decimal value of binary 10110110 is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) 172  
   (b) 180  
   (c) 182  
   (d) 190

   answer: c — 182  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 182.** Add the place values where the bit is 1: 128 + 32 + 16 + 4 + 2 = 182.

   Binary is a base-2 number system. Each bit position has a *place value* (weight) that is a power of 2. For an 8-bit number the weights are:

   | Place | $2^7$ | $2^6$ | $2^5$ | $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ |
   |---|---|---|---|---|---|---|---|---|
   | Value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

   Now put the bits of 10110110 under these weights:

   | Bit | 1 | 0 | 1 | 1 | 0 | 1 | 1 | 0 |
   |---|---|---|---|---|---|---|---|---|
   | Weight | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

   Only the 1-bits count: 128 + 32 + 16 + 4 + 2 = **182**.

   **Why the other options are wrong**
   - (a) 172 = 10101100 — a different pattern.
   - (b) 180 = 10110100 — it misses the 2's place bit.
   - (d) 190 = 10111110 — it adds an extra 8 bit.

   **Remember for the exam**
   - Quick check: the last bit is 0, so the number must be even (all options are even here, so do the sum).
   - 8 bits (one byte) hold 0 to 255 when unsigned.
   - Split a byte into two 4-bit groups for hex: 1011 0110 = B6, and $B6_{16} = 11 \times 16 + 6 = 182$ — a fast cross-check.

   </details>

3. **What is the decimal equivalent of the 8-bit two's complement number 11111101?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) -5  
   (b) -3  
   (c) 3  
   (d) -2

   answer: b — -3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) -3.** The MSB is 1, so the number is negative; taking its 2's complement gives 00000011 = 3, so the value is -3.

   In *2's complement* form, the leftmost bit (the MSB, most significant bit) tells the sign: 0 means positive, 1 means negative. To find the size of a negative number, take its 2's complement again: invert every bit (that is the 1's complement) and then add 1.

   ```text
   Number      : 1111 1101
   Invert bits : 0000 0010
   Add 1       : 0000 0011  = 3
   ```

   So 11111101 stands for **-3**.

   Another quick way: give the MSB a negative weight. $-128 + 64 + 32 + 16 + 8 + 4 + 1 = -3$.

   ![Two 5-bit boxes: +6 stored as 00110 unchanged, and -6 stored as 11010, the 2's complement of the magnitude, with the MSB marked as the sign](images/dld-twos-complement-negative-number.png)
   *Figure: How +6 and -6 are stored in 2's complement form. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) -5 is 11111011 in 8-bit 2's complement.
   - (c) 3 would need MSB = 0 (00000011).
   - (d) -2 is 11111110.

   **Remember for the exam**
   - 8-bit 2's complement range: -128 to +127.
   - 11111111 = -1, 10000000 = -128, 01111111 = +127.
   - There is only one zero (00000000) in 2's complement.
   - Shortcut to negate: copy bits from the right up to and including the first 1, then invert the rest.

   </details>

4. **What is the binary equivalent for decimal 10?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 1000  
    খ) 1000  
    গ) 1010  
    ঘ) 1100

   answer: গ — 1010  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 1010.** $10 = 8 + 2 = 1\times2^3 + 0\times2^2 + 1\times2^1 + 0\times2^0$, which is $1010_2$.

   To turn a decimal number into binary, divide it by 2 again and again and write down each remainder. Then read the remainders from the bottom up.

   ```text
   10 / 2 = 5  remainder 0
    5 / 2 = 2  remainder 1
    2 / 2 = 1  remainder 0
    1 / 2 = 0  remainder 1
   Read bottom to top: 1010
   ```

   Check: 8 + 0 + 2 + 0 = 10.

   **Why the other options are wrong**
   - (ক) and (খ) 1000 = 8, not 10 (both options are printed the same).
   - (ঘ) 1100 = 8 + 4 = 12.

   **Remember for the exam**

   | Decimal | Binary | Decimal | Binary |
   |---|---|---|---|
   | 5 | 0101 | 10 | 1010 |
   | 7 | 0111 | 12 | 1100 |
   | 8 | 1000 | 15 | 1111 |
   | 9 | 1001 | 16 | 10000 |

   - In hexadecimal, decimal 10 is A (1010), 15 is F (1111).
   - In BCD (Binary Coded Decimal), 10 is written digit by digit: 0001 0000.

   </details>

5. **What is the decimal equivalent of the binary number 101101?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) 35  
   (b) 43  
   (c) 45  
   (d) 53

   answer: c — 45  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 45.** $101101_2 = 32 + 8 + 4 + 1 = 45$.

   Every bit in a binary number has a place value, a power of 2 that grows from right to left: 1, 2, 4, 8, 16, 32 ... Multiply each bit by its place value and add.

   | Bit | 1 | 0 | 1 | 1 | 0 | 1 |
   |---|---|---|---|---|---|---|
   | Place value | $2^5$=32 | $2^4$=16 | $2^3$=8 | $2^2$=4 | $2^1$=2 | $2^0$=1 |

   Sum of the 1-bits: 32 + 8 + 4 + 1 = **45**.

   **Why the other options are wrong**
   - (a) 35 = 100011.
   - (b) 43 = 101011 — the 4 bit and 2 bit are mixed up.
   - (d) 53 = 110101 — the 16 bit is set instead of the 8 bit.

   **Remember for the exam**
   - Group bits in 3s from the right to get octal: 101 101 = $55_8$, and $5\times8 + 5 = 45$ — a quick cross-check.
   - Group bits in 4s for hex: 0010 1101 = $2D_{16} = 2\times16 + 13 = 45$.
   - The largest 6-bit unsigned value is $2^6 - 1 = 63$.

   </details>

6. **Convert: (1E.53)$_{16}$ = (?)$_8$** *[Senior Officer (IT) 2026 nipu bhai mcq 194], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) (35.246)$_8$  
   (b) (46.246)$_8$  
   (c) (26.246)$_8$  
   (d) (36.246)$_8$

   answer: d — (36.246)$_8$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) (36.246)$_8$.** Turn each hex digit into 4 bits, then regroup the bits into 3s around the point and read each group as an octal digit.

   Hexadecimal (base 16) and octal (base 8) are both powers of 2, so the easiest bridge between them is binary.

   Step 1: Hex to binary (4 bits per digit).

   ```text
   1    E    .  5    3
   0001 1110 .  0101 0011
   ```

   Step 2: Regroup into 3 bits. For the integer part, group from the point to the left. For the fraction part, group from the point to the right, and add 0s at the end if needed.

   ```text
   Integer : 000 011 110      -> 0 3 6  -> 36
   Fraction: 010 100 110      -> 2 4 6  -> .246
   ```

   So $(1E.53)_{16} = (36.246)_8$.

   Check in decimal: $1E_{16} = 30 = 3\times8 + 6$, and $0.53_{16} = 83/256 = 0.32421875 = 2/8 + 4/64 + 6/512$. Both match.

   **Why the other options are wrong**
   - (a) 35.246: $35_8 = 29$, not 30.
   - (b) 46.246: $46_8 = 38$.
   - (c) 26.246: $26_8 = 22$.

   **Remember for the exam**
   - Hex digit = 4 bits; octal digit = 3 bits.
   - Integer bits are grouped right-to-left from the point; fraction bits left-to-right from the point.
   - Padding zeros go on the far left of the integer part and the far right of the fraction part only.

   </details>

7. **Convert: 15$_{10}$ = (?)$_2$** *[Senior Officer (IT) 2026 nipu bhai mcq 198], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) 1010  
   (b) 1111  
   (c) 1101  
   (d) 1001

   answer: b — 1111  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 1111.** $15 = 8 + 4 + 2 + 1$, so every one of the four bits is 1.

   To change decimal to binary, divide by 2 repeatedly and note each remainder. The remainders, read from the last to the first, form the binary number.

   ```text
   15 / 2 = 7  remainder 1
    7 / 2 = 3  remainder 1
    3 / 2 = 1  remainder 1
    1 / 2 = 0  remainder 1
   Read upward: 1111
   ```

   **Why the other options are wrong**
   - (a) 1010 = 10.
   - (c) 1101 = 13.
   - (d) 1001 = 9.

   **Remember for the exam**
   - 15 is the largest number 4 bits can hold, because $2^4 - 1 = 15$.
   - A number of the form $2^n - 1$ is always n ones in binary: 7 = 111, 31 = 11111, 255 = 11111111.
   - 1111 in binary = F in hex = 17 in octal.
   - A group of 4 bits is called a *nibble*; 8 bits make a *byte*.

   </details>

8. **Calculate: 1010$_2$ - 10$_2$ = (?)$_2$** *[Senior Officer (IT) 2026 nipu bhai mcq 198], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) 1110$_2$  
   (b) 1000$_2$  
   (c) 0110$_2$  
   (d) 1010$_2$

   answer: b — 1000$_2$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 1000$_2$.** $1010_2 = 10$ and $10_2 = 2$; $10 - 2 = 8 = 1000_2$.

   Binary subtraction works like decimal subtraction, column by column from the right. The rules are: 0 - 0 = 0, 1 - 0 = 1, 1 - 1 = 0, and 0 - 1 = 1 with a *borrow* of 1 from the next column.

   ```text
     1 0 1 0
   -     1 0
   ---------
     1 0 0 0
   ```

   - Column 1 (rightmost): 0 - 0 = 0.
   - Column 2: 1 - 1 = 0.
   - Columns 3 and 4: nothing to subtract, so 0 and 1 come down.

   Result: **1000** (= 8).

   **Why the other options are wrong**
   - (a) 1110 = 14, which is 10 + 4, not a subtraction result.
   - (c) 0110 = 6, which would be 10 - 4.
   - (d) 1010 = 10, the original number unchanged.

   **Remember for the exam**
   - Computers usually subtract by adding the 2's complement: A - B = A + (2's complement of B), and drop the final carry.
   - Here: 1010 + 1110 (2's complement of 0010) = 1 1000 → drop the carry → 1000.
   - Binary addition rules: 1 + 1 = 10 (sum 0, carry 1), 1 + 1 + 1 = 11 (sum 1, carry 1).

   </details>

9. **What is the decimal value of binary number 111?** *[Officer (IT) 2026 nipu bhai mcq 226], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) 3  
   (b) 5  
   (c) 7  
   (d) 9

   answer: c — 7  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 7.** $111_2 = 4 + 2 + 1 = 7$.

   Each bit has a place value that is a power of 2: from the right, 1, 2, 4. All three bits are 1, so we add all three place values.

   $1\times2^2 + 1\times2^1 + 1\times2^0 = 4 + 2 + 1 = 7$

   **Why the other options are wrong**
   - (a) 3 = 11 (only two bits).
   - (b) 5 = 101.
   - (d) 9 = 1001 (needs four bits).

   **Remember for the exam**
   - n bits of all 1s = $2^n - 1$: 111 = 7, 1111 = 15, 11111111 = 255.
   - 3 bits can show $2^3 = 8$ different values (0 to 7) — this is why one octal digit maps to exactly 3 bits.
   - $111_2 = 7_8 = 7_{16} = 7_{10}$.

   </details>

10. **What is the correct binary representation of the IP address 192.168.1.1** *[Officer (IT) 2026 nipu bhai mcq 226], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) 11000000.10101110.00000001.00000001  
   (b) 10100000.10101000.00000001.00000001  
   (c) 11000000.10001000.00000001.00000001  
   (d) 11000000.10101000.00000001.00000001

   answer: d — 11000000.10101000.00000001.00000001  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 11000000.10101000.00000001.00000001.** An IPv4 address has four parts (octets); each is written as its own 8-bit binary number: 192 = 11000000, 168 = 10101000, 1 = 00000001.

   An IPv4 address is 32 bits long. It is split into four 8-bit groups called *octets*, separated by dots. Each octet ranges from 0 to 255. Convert each one separately using the 8-bit place values:

   | Place | $2^7$ | $2^6$ | $2^5$ | $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ |
   |---|---|---|---|---|---|---|---|---|
   | Value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

   | Octet | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 | Binary |
   |---|---|---|---|---|---|---|---|---|---|
   | 192 = 128+64 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 11000000 |
   | 168 = 128+32+8 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 10101000 |
   | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 00000001 |

   **Why the other options are wrong**
   - (a) Second octet 10101110 = 174, not 168.
   - (b) First octet 10100000 = 160, not 192.
   - (c) Second octet 10001000 = 136, not 168.

   **Remember for the exam**
   - An IPv4 address = 32 bits = 4 octets; IPv6 = 128 bits.
   - First-octet ranges: Class A 1–126, Class B 128–191, Class C 192–223, Class D 224–239 (multicast), Class E 240–255.
   - 192.168.0.0/16 is a private address block, along with 10.0.0.0/8 and 172.16.0.0/12.
   - Every octet always has exactly 8 bits, so keep leading zeros (1 = 00000001).

   </details>

11. **When the hexadecimal value ABCD in a 32-bit register is logically shifted right by two bits, which of the following is the resulting hexadecimal value?** *[Senior Officer (IT) 2025 nipu bhai mcq 226], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 871]*  
   (a) 2AF3  
   (b) 6AF3  
   (c) AF34  
   (d) EAF3

   answer: a — 2AF3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 2AF3.** A logical right shift by 2 moves every bit two places right and fills the empty left bits with 0s. 1010 1011 1100 1101 becomes 0010 1010 1111 0011 = 2AF3.

   A *logical shift* treats the value as a plain row of bits. Shifting right drops the bits that fall off the right end and brings in 0s on the left. (An *arithmetic shift* would copy the sign bit instead.) Here the register is 32 bits, so ABCD really is 0000ABCD — the upper bits are 0, and only 0s come in anyway.

   Step 1: Hex to binary.

   ```text
   A    B    C    D
   1010 1011 1100 1101
   ```

   Step 2: Shift right by 2 (the last two bits "01" are dropped).

   ```text
   Before : 1010 1011 1100 1101
   >> 1   : 0101 0101 1110 0110
   >> 2   : 0010 1010 1111 0011
   ```

   Step 3: Read back as hex: 0010 = 2, 1010 = A, 1111 = F, 0011 = 3 → **2AF3**.

   Check: shifting right by 2 divides by 4. $ABCD_{16} = 43981$, and $43981 \div 4 = 10995$ (integer part) $= 2AF3_{16}$.

   **Why the other options are wrong**
   - (b) 6AF3 would need a 1 shifted into bit 14, which a logical shift never does.
   - (c) AF34 is a *left* shift by 2 (keeping only 16 bits).
   - (d) EAF3 is what a 16-bit *arithmetic* right shift gives, copying the sign bit 1.

   **Remember for the exam**
   - Logical right shift by n = unsigned division by $2^n$; left shift by n = multiply by $2^n$.
   - Arithmetic right shift keeps the sign bit (used for signed numbers).
   - Rotate (circular shift) puts the dropped bits back in at the other end.
   - In Java, `>>>` is logical and `>>` is arithmetic right shift.

   </details>

12. **For two 8-bit signed integers A and B in 2's complement format, which of the following will cause an overflow when A and B are added?** *[Senior Officer (IT) 2025 nipu bhai mcq 226], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 874]*  
   (a) 0111 1111 and 1111 1110  
   (b) 0111 1111 and 0111 1110  
   (c) 1000 0000 and 0111 0000  
   (d) 1111 1111 and 1111 1111

   answer: b — 0111 1111 and 0111 1110  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 0111 1111 and 0111 1110.** 127 + 126 = 253, which is larger than +127, the biggest 8-bit 2's complement value, so the result overflows.

   *Overflow* happens when the true result of an addition does not fit in the number of bits available. For 8-bit 2's complement numbers the range is -128 to +127. An MSB (leftmost bit) of 0 means positive; an MSB of 1 means negative.

   Easy rule: overflow can happen **only** when both numbers have the same sign, and the result comes out with the opposite sign.

   ```text
     0111 1111   (+127)
   + 0111 1110   (+126)
   -----------
     1111 1101   (reads as -3, but should be +253)
   ```

   Positive + positive gave a negative result, so this is overflow.

   **Why the other options are wrong**
   - (a) +127 + (-2) = +125. Different signs can never overflow.
   - (c) -128 + (+112) = -16. Again different signs, no overflow.
   - (d) -1 + (-1) = -2: 1111 1111 + 1111 1111 = 1 1111 1110. The carry out is dropped and 1111 1110 = -2 is correct. A carry-out is not the same as overflow.

   **Remember for the exam**
   - Overflow = carry into MSB XOR carry out of MSB.
   - n-bit 2's complement range: $-2^{n-1}$ to $2^{n-1} - 1$.
   - Carry-out matters for unsigned numbers; the overflow flag matters for signed numbers.
   - Adding a positive and a negative number never overflows.

   </details>

13. **Which of the following is the octal equivalent of the hexadecimal number 7B5?** *[Senior Officer (IT) 2025 nipu bhai mcq 227], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) 735  
   (b) 3665  
   (c) 7551  
   (d) 7561

   answer: b — 3665  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3665.** Write each hex digit as 4 bits, then regroup the bits into 3s from the right: 011 110 110 101 = 3 6 6 5.

   Hexadecimal is base 16 and octal is base 8. Since $16 = 2^4$ and $8 = 2^3$, binary is the bridge: one hex digit = 4 bits, one octal digit = 3 bits.

   Step 1: Hex to binary.

   | Hex digit | 7 | B | 5 |
   |---|---|---|---|
   | 4 bits | 0111 | 1011 | 0101 |

   Step 2: Join the bits (011110110101) and group in threes from the right.

   ```text
   011 110 110 101
    3   6   6   5
   ```

   So $7B5_{16} = 3665_8$.

   Check in decimal: $7B5_{16} = 7\times256 + 11\times16 + 5 = 1973$, and $3665_8 = 3\times512 + 6\times64 + 6\times8 + 5 = 1973$. They match.

   **Why the other options are wrong**
   - (a) 735 just reuses the digits; $735_8 = 477$.
   - (c) 7551 and (d) 7561 are far larger ($7551_8 = 3945$).

   **Remember for the exam**
   - Hex → octal and octal → hex always go through binary.
   - Group from the right for the integer part; pad 0s on the left.
   - B = 11 = 1011, C = 12 = 1100, D = 13 = 1101, E = 14 = 1110, F = 15 = 1111.

   </details>

14. **For a non-negative integer x, which of the following operations gives the remainder after division of x by 8?** *[Senior Officer (IT) 2025 nipu bhai mcq 227], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 877]*  
   (a) Bitwise AND with 7  
   (b) Bitwise AND with 248  
   (c) Bitwise OR with 8  
   (d) Bitwise OR with 15

   answer: a — Bitwise AND with 7  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Bitwise AND with 7.** Because $8 = 2^3$, the remainder of x ÷ 8 is just the last 3 bits of x, and AND with 7 (0000 0111) keeps exactly those 3 bits.

   A *bitwise AND* compares two numbers bit by bit. The result bit is 1 only if both bits are 1. So a *mask* with 1s keeps bits and a mask with 0s clears them.

   When you divide by a power of 2, the low bits are the remainder and the high bits are the quotient. For 8, the low 3 bits hold the remainder (0 to 7).

   ```text
   x = 29  = 0001 1101
   mask 7  = 0000 0111
   AND     = 0000 0101  = 5
   ```

   And 29 mod 8 = 5. It works.

   **Why the other options are wrong**
   - (b) AND with 248 (1111 1000) keeps the *high* bits: it gives x minus the remainder (29 → 24), not the remainder.
   - (c) OR with 8 sets bit 3 to 1; it does not remove anything.
   - (d) OR with 15 sets the lowest 4 bits to 1.

   **Remember for the exam**
   - x mod $2^n$ = x AND ($2^n - 1$): x % 4 = x & 3, x % 16 = x & 15.
   - x ÷ $2^n$ (integer) = x >> n (right shift by n).
   - x × $2^n$ = x << n.
   - x is even when (x AND 1) = 0.

   </details>

15. **What is the decimal representation of the hexadecimal number 123.4?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) 83.25  
   (b) 83.5  
   (c) 291.25  
   (d) 291.5

   answer: c — 291.25  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 291.25.** $(123)_{16} = 256 + 32 + 3 = 291$ and $(0.4)_{16} = 4/16 = 0.25$, so $(123.4)_{16} = 291.25$.

   In hexadecimal (base 16), place values to the left of the point are $16^0 = 1$, $16^1 = 16$, $16^2 = 256$ ... Place values to the right of the point are $16^{-1} = 1/16$, $16^{-2} = 1/256$ ...

   Integer part:

   $1\times16^2 + 2\times16^1 + 3\times16^0 = 256 + 32 + 3 = 291$

   Fraction part:

   $4\times16^{-1} = 4/16 = 0.25$

   Total = **291.25**. (Some book keys print (d); that is a mistake.)

   **Why the other options are wrong**
   - (a) 83.25 treats 123 as octal ($64 + 16 + 3 = 83$), which is the wrong base.
   - (b) 83.5 has both the wrong base and the wrong fraction.
   - (d) 291.5 would need $(0.8)_{16}$, because $8/16 = 0.5$.

   **Remember for the exam**
   - Hex fraction digits: 0.4 = 0.25, 0.8 = 0.5, 0.C = 0.75, 0.2 = 0.125.
   - Binary check: $123.4_{16}$ = 0001 0010 0011 . 0100 = 100100011.01₂ = 256 + 32 + 2 + 1 + 0.25 = 291.25.
   - Octal place values: 1, 8, 64, 512; fraction: 1/8 = 0.125.

   </details>

16. **For an 8-bit binary integer, which operation extracts the most significant 4 bits while making the others zero?** *[Senior Officer (IT) 2025 nipu bhai mcq 228], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) Bitwise AND with 1111 0000  
   (b) Bitwise NAND with 1111 0000  
   (c) Bitwise OR with 0000 1111  
   (d) Bitwise XOR with 0000 1111

   answer: a — Bitwise AND with 1111 0000  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Bitwise AND with 1111 0000.** AND keeps a bit where the mask is 1 and makes it 0 where the mask is 0, so the mask 1111 0000 keeps the top 4 bits and clears the bottom 4.

   This trick is called *masking*. A *mask* is a bit pattern you combine with data to pick out, clear, set or flip chosen bits. The upper 4 bits of a byte are called the *high nibble*, and they are the most significant bits.

   ```text
     1101 1010   (data)
   & 1111 0000   (mask)
   -----------
     1101 0000   (high nibble kept, low nibble cleared)
   ```

   **Why the other options are wrong**
   - (b) NAND with 1111 0000 *inverts* the upper bits and makes the lower bits all 1.
   - (c) OR with 0000 1111 *sets* the lower 4 bits to 1, and does not clear them.
   - (d) XOR with 0000 1111 *flips* the lower 4 bits.

   **Remember for the exam**

   | Operation with a mask bit of 1 | Effect on the data bit |
   |---|---|
   | AND with 1 | keep |
   | AND with 0 | clear to 0 |
   | OR with 1 | set to 1 |
   | XOR with 1 | invert (toggle) |

   - Lower 4 bits: AND with 0000 1111 (0x0F).
   - To move the high nibble down after masking, shift right by 4.

   </details>

17. **For two 8-bit signed integers A and B in 2's complement format, which of the following will cause an overflow when A and B are added? [ দুই 8-bit signed integer A এবং B (2's complement ফরম্যাটে) যোগ করার সময় নিচের কোন ক্ষেত্রে overflow ঘটবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 214]]*  
   (a) 0111 1111 and 1111 1110  
   (b) 0111 1111 and 0111 1110  
   (c) 1000 0000 and 0111 0000  
   (d) 1111 1111 and 1111 1111

   answer: b — 0111 1111 and 0111 1110  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 0111 1111 and 0111 1110.** These are +127 and +126. Their sum, +253, is larger than +127, the biggest value an 8-bit signed number can hold, so the result "wraps" into a negative number. That is *overflow*.

   **The rule:** In *2's complement*, the leftmost bit (MSB) is the sign bit: 0 = positive, 1 = negative. An 8-bit signed number can hold −128 to +127. When adding:

   - Overflow can happen **only** when both numbers have the **same sign**.
   - It has happened if the result's sign is **different** from the operands' sign (two positives give a negative, or two negatives give a positive).
   - Same test in hardware: overflow if the carry *into* the MSB ≠ the carry *out of* the MSB.

   **Checking every option:**

   | Option | Decimal | Sum | Overflow? |
   |---|---|---|---|
   | (a) 0111 1111 + 1111 1110 | +127 + (−2) | +125 | No — signs differ |
   | (b) 0111 1111 + 0111 1110 | +127 + 126 | +253 → shows as 1111 1101 (−3) | **Yes** |
   | (c) 1000 0000 + 0111 0000 | −128 + 112 | −16 | No — signs differ |
   | (d) 1111 1111 + 1111 1111 | −1 + (−1) | −2 (1111 1110) | No — result fits |

   In (d) there is a carry out of the 8th bit, but a carry out alone is **not** overflow in signed arithmetic; it is simply discarded.

   **Remember for the exam:**

   - $n$-bit signed range: $-2^{n-1}$ to $2^{n-1}-1$ (8-bit: −128 to +127).
   - $n$-bit unsigned range: 0 to $2^n - 1$ (8-bit: 0 to 255).
   - Adding a positive and a negative number can **never** overflow.
   - 2's complement of a number = invert all bits, then add 1.

   </details>

18. **For a non-negative integer X, which of the following operations gives the remainder after division of X by 8? [ একটি অঋণাত্মক পূর্ণসংখ্যা X-এর জন্য, নিচের কোন অপারেশনটি X কে 8 দিয়ে ভাগ করার পর অবশিষ্ট (remainder) দেয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*  
   (a) Bitwise AND with 7  
   (b) Bitwise AND with 8  
   (c) Bitwise OR with 8  
   (d) Right shift X by 3 bits

   answer: a — Bitwise AND with 7  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Bitwise AND with 7.** Because 8 = 2³, the remainder of X ÷ 8 is just the lowest 3 bits of X. AND with 7 (binary `0111`) keeps those 3 bits and clears all others, so `X & 7 == X % 8`.

   **Why it works:** In binary, each place is a power of 2. Dividing by 8 = 2³ moves everything 3 places right; the 3 bits that "fall off" are the remainder. A *bitwise AND* compares two numbers bit by bit and gives 1 only where both bits are 1. Using the mask `0111`, only the last 3 bits survive.

   Example: X = 29 = `11101`₂

   - 29 & 7 = `11101` & `00111` = `00101` = **5**
   - 29 % 8 = 5 ✔ (because 29 = 3 × 8 + 5)

   General rule: if $d = 2^k$, then `X % d == X & (d − 1)` for non-negative X.

   **Why the other options are wrong:**

   - **AND with 8** (`1000`): keeps only bit 3. For X = 29 it gives 8, not 5.
   - **OR with 8:** sets bit 3 to 1; for X = 29 it gives 29. It never gives a remainder.
   - **Right shift by 3:** `X >> 3` gives the **quotient** X ÷ 8 (for 29 → 3), not the remainder.

   **Remember for the exam:**

   | Operation | Result |
   |---|---|
   | `X & (2^k − 1)` | X mod 2ᵏ (remainder) |
   | `X >> k` | X ÷ 2ᵏ (quotient) |
   | `X << k` | X × 2ᵏ |
   | `X & 1` | 1 if X is odd, 0 if even |
   | `X & (X − 1) == 0` | X is a power of 2 (for X > 0) |

   </details>

19. **(123.4)_\{10\} = ()_\{16\}?** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*  
   (a) (7B.4)_\{16\}  
   (b) (7B.6)_\{16\}  
   (c) (7B.8)_\{16\}  
   (d) (7C.6)_\{16\}

   answer: b — (7B.6)_\{16\}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) (7B.6)₁₆.** The integer part 123 is 7B in hex, and the fraction 0.4 × 16 = 6.4 gives the first hex digit 6. (The fraction actually repeats: 0.4 = 0.666…₁₆, so the full value is 7B.666…, written to one digit as 7B.6.)

   **Method:** Convert the two parts separately.

   - *Integer part* — divide by 16 again and again and keep the remainders (read from bottom to top).
   - *Fraction part* — multiply by 16 again and again and keep the integer parts (read from top to bottom).

   **Step 1: integer part 123**

   | Division | Quotient | Remainder |
   |---|---|---|
   | 123 ÷ 16 | 7 | 11 = B |
   | 7 ÷ 16 | 0 | 7 |

   Read upward: **7B**. Check: 7 × 16 + 11 = 123 ✔

   **Step 2: fraction 0.4**

   - 0.4 × 16 = 6.4 → digit **6**, carry on with 0.4
   - 0.4 × 16 = 6.4 → digit 6 again … (repeats)

   So 0.4 = 0.666…₁₆, and the answer is **7B.6** (to one hex place).

   **Why the other options are wrong:**

   - **(a) 7B.4:** 0.4₁₆ = 4/16 = 0.25, not 0.4. This copies the decimal digit, which is a common mistake.
   - **(c) 7B.8:** 0.8₁₆ = 8/16 = 0.5.
   - **(d) 7C.6:** 7C₁₆ = 124, not 123.

   **Remember for the exam:**

   - Hex digits: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.
   - 1 hex digit = 4 binary bits, so 7B = `0111 1011`₂.
   - Some decimal fractions (like 0.4 or 0.1) never end in binary or hex; they repeat.

   </details>

20. **In modulo-2 operation, _____ give the same result.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) Addition & division  
   (b) Addition & multiplicationos  
   (c) Multiplication & division  
   (d) Subtraction & addition

   answer: d — Subtraction & addition  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Subtraction & addition.** In modulo-2 arithmetic, both addition and subtraction are the XOR operation, so they always give the same result.

   *Modulo-2 arithmetic* means you work only with 0 and 1, and you never carry or borrow. Each bit is handled on its own. Look at the tables:

   | a | b | a + b (mod 2) | a − b (mod 2) |
   |---|---|---|---|
   | 0 | 0 | 0 | 0 |
   | 0 | 1 | 1 | 1 |
   | 1 | 0 | 1 | 1 |
   | 1 | 1 | 0 | 0 |

   Both columns are the same, and they equal XOR (exclusive OR). This is because, in mod 2, every number is its own negative (−1 = 1 mod 2).

   **Why the other options are wrong**
   - (a) Addition & division: 1 + 1 = 0, but 1 ÷ 1 = 1.
   - (b) Addition & multiplication: 1 + 1 = 0, but 1 × 1 = 1. Multiplication mod 2 is AND, not XOR.
   - (c) Multiplication & division: division is not even defined for a divisor of 0, so they are not the same operation.

   **Remember for the exam**
   - Mod-2 addition = subtraction = XOR; mod-2 multiplication = AND.
   - CRC (Cyclic Redundancy Check) uses modulo-2 division: you XOR instead of subtracting.
   - Parity bits are also made with XOR.
   - 1 XOR 1 = 0, 1 XOR 0 = 1, A XOR A = 0, A XOR 0 = A.

   </details>

21. **____ complement method is predominantly used to represent negative numbers in computer systems.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) 1's  
   (b) 2's  
   (c) 9's  
   (d) 10'

   answer: b — 2's  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2's complement.** Almost every modern computer stores negative integers in 2's complement form, because it has only one zero and lets the same adder circuit do both addition and subtraction.

   In *2's complement*, a negative number is made by inverting all bits of the positive number (the 1's complement) and adding 1. The leftmost bit then shows the sign: 0 = positive, 1 = negative.

   Why it is preferred:
   - There is a single zero (0000 0000). 1's complement has two zeros, +0 and −0.
   - Subtraction becomes addition: A − B = A + (2's complement of B). No separate subtractor is needed.
   - No "end-around carry" step is needed, unlike 1's complement.

   ![Two 5-bit boxes: +6 stored as 00110 unchanged, and -6 stored as 11010, the 2's complement of the magnitude, with the MSB marked as the sign](images/dld-twos-complement-negative-number.png)
   *Figure: How +6 and -6 are stored in 2's complement form. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) 1's complement is an older method. It has two zeros (0000 0000 and 1111 1111) and needs an end-around carry.
   - (c) 9's complement is for decimal subtraction, not binary storage.
   - (d) 10's complement is also a decimal method (the decimal cousin of 2's complement).

   **Remember for the exam**

   | Method | Zeros | 8-bit range |
   |---|---|---|
   | Sign-magnitude | two (+0, −0) | −127 to +127 |
   | 1's complement | two | −127 to +127 |
   | 2's complement | one | −128 to +127 |

   - r's complement = (r−1)'s complement + 1 (e.g. 2's = 1's + 1, 10's = 9's + 1).

   </details>

22. **Which of the following could be the correct interpretation of 10110011?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 850]*  
   (a) 179  
   (b) B3  
   (c) -77  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) All of the above.** The same 8 bits mean different things depending on how you read them: 179 as unsigned binary, B3 as hexadecimal, and −77 as signed 2's complement.

   A bit pattern has no meaning by itself. The meaning comes from the *interpretation* (number system and signed/unsigned) the program uses.

   - **Unsigned binary:** 128 + 32 + 16 + 2 + 1 = **179**.
   - **Hexadecimal:** split into 4-bit groups, 1011 0011 = **B3**.
   - **Signed 2's complement:** the MSB is 1, so the number is negative. Invert and add 1:

   ```text
   1011 0011
   invert -> 0100 1100
   add 1  -> 0100 1101 = 64 + 8 + 4 + 1 = 77
   so the value is -77
   ```

   Quick check: 179 − 256 = −77. (For any 8-bit pattern with MSB 1, signed value = unsigned value − 256.)

   **Why each single option is not the full answer**
   - (a), (b) and (c) are each correct on their own, so picking only one would ignore the other valid readings.

   **Remember for the exam**
   - Signed (2's complement) value = unsigned value − $2^n$ when the MSB is 1.
   - In sign-magnitude, 10110011 would be −51 (sign 1, magnitude 0110011 = 51).
   - In 1's complement it would be −76.
   - Hex is just a short way to write binary; it does not change the stored bits.

   </details>

23. **Convert $(101.101)_2$ into a decimal number.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 4.525  
   (b) 4.535  
   (c) 5.515  
   (d) 5.625

   answer: d — 5.625  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 5.625.** Integer part 101 = 5; fraction part .101 = 1/2 + 1/8 = 0.625; total 5.625.

   In a binary number with a point, place values left of the point are 1, 2, 4, 8 ... and place values right of the point are $2^{-1} = 0.5$, $2^{-2} = 0.25$, $2^{-3} = 0.125$ ...

   | Bit | 1 | 0 | 1 | . | 1 | 0 | 1 |
   |---|---|---|---|---|---|---|---|
   | Place value | 4 | 2 | 1 | . | 0.5 | 0.25 | 0.125 |

   Integer part: 4 + 0 + 1 = 5.

   Fraction part: 0.5 + 0 + 0.125 = 0.625.

   Total: **5.625**.

   **Why the other options are wrong**
   - (a) 4.525 and (b) 4.535 get the integer part wrong (101 = 5, not 4), and the fractions are not sums of powers of 1/2.
   - (c) 5.515: 0.515 cannot be made from 0.5, 0.25 and 0.125.

   **Remember for the exam**
   - Decimal fraction → binary: multiply by 2 again and again and take the integer part each time (0.625 → 1.25 → 0.5 → 1.0 gives .101).
   - Some fractions, like 0.1 decimal, have no exact binary form; they repeat forever.
   - Common values: .1 = 0.5, .01 = 0.25, .11 = 0.75, .001 = 0.125.

   </details>

24. **What is the 2's complement of (65)_{16} number?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) 10011011  
   (b) 10011010  
   (c) 00011011  
   (d) 10011100

   answer: a — 10011011  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 10011011.** $65_{16}$ = 0110 0101. Invert all bits → 1001 1010, then add 1 → 1001 1011.

   The *2's complement* of a binary number is found in two steps: first invert every bit (this is the *1's complement*), then add 1. It gives the negative of the number, so 10011011 stands for $-65_{16} = -101_{10}$.

   Step 1: Hex to binary (4 bits per digit).

   ```text
   6    5
   0110 0101
   ```

   Step 2: 1's complement (flip every bit).

   ```text
   1001 1010
   ```

   Step 3: Add 1.

   ```text
     1001 1010
   +         1
   -----------
     1001 1011
   ```

   Check: $1001\,1011_2$ as unsigned = 155, and 256 − 101 = 155. Correct.

   **Why the other options are wrong**
   - (b) 10011010 is only the 1's complement (the "+1" was forgotten).
   - (c) 00011011 has the wrong MSB; it is positive 27.
   - (d) 10011100 is the 1's complement plus 2.

   **Remember for the exam**
   - 2's complement of N (n bits) = $2^n - N$.
   - Shortcut: copy bits from the right up to and including the first 1, then flip all the rest.
   - $65_{16} = 101_{10}$, not 65 decimal — watch the base subscript.

   </details>

25. **What is the result of the binary sum 10101+1011?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 10000  
   (b) 101010  
   (c) 100000  
   (d) 111100

   answer: c — 100000  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 100000.** 10101 = 21 and 1011 = 11; 21 + 11 = 32 = 100000 in binary.

   Binary addition goes column by column from the right, with these rules: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 0 carry 1, and 1 + 1 + 1 = 1 carry 1.

   ```text
     carry  1 1 1 1
            1 0 1 0 1
        +     1 0 1 1
        -------------
          1 0 0 0 0 0
   ```

   - Column 1: 1 + 1 = 0, carry 1.
   - Column 2: 0 + 1 + 1 = 0, carry 1.
   - Column 3: 1 + 0 + 1 = 0, carry 1.
   - Column 4: 0 + 1 + 1 = 0, carry 1.
   - Column 5: 1 + 0 + 1 = 0, carry 1.
   - The final carry becomes the new leftmost bit: **100000**.

   **Why the other options are wrong**
   - (a) 10000 = 16.
   - (b) 101010 = 42, which is 21 × 2 (a left shift), not 21 + 11.
   - (d) 111100 = 60.

   **Remember for the exam**
   - Always check by converting to decimal.
   - A 1 followed by n zeros in binary is $2^n$ (100000 = 32).
   - A half adder adds 2 bits (Sum = A XOR B, Carry = A AND B); a full adder adds 3 bits (two bits plus a carry-in).

   </details>

26. **The greatest negative number which can be stored in computer that has 8-bits work length and use 2's complement arithmetic is ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) -256  
   (b) -127  
   (c) -255  
   (d) -128

   answer: d — -128  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) −128.** An 8-bit 2's complement number ranges from −128 to +127, so the most negative value it can store is −128 (1000 0000).

   In *2's complement*, the leftmost bit (MSB) has a negative weight: $-2^7 = -128$. All other bits have their normal positive weights. So the smallest number is MSB = 1 with all other bits 0:

   $1000\,0000 = -128 + 0 = -128$

   And the largest is MSB = 0 with all other bits 1: $0111\,1111 = +127$.

   The general range for n bits is $-2^{n-1}$ to $+(2^{n-1} - 1)$. For n = 8: −128 to +127. There is one more negative number than positive, because zero takes one of the "non-negative" patterns.

   **Why the other options are wrong**
   - (a) −256 needs 9 bits.
   - (b) −127 is the lowest value in sign-magnitude or 1's complement, not in 2's complement.
   - (c) −255 would need 9 bits as well.

   **Remember for the exam**

   | Bits | 2's complement range | Unsigned range |
   |---|---|---|
   | 4 | −8 to +7 | 0 to 15 |
   | 8 | −128 to +127 | 0 to 255 |
   | 16 | −32768 to +32767 | 0 to 65535 |

   - 1000 0000 = −128 has no positive partner; its 2's complement is itself.
   - 1111 1111 = −1.

   </details>

27. **A computer system needs to store 100 different symbols. In this case, how many bits of data is required for each symbol?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) 4  
   b) 5  
   c) 6  
   d) 7

   answer: d — 7  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) 7.** n bits can make $2^n$ different patterns. $2^6 = 64$ is too few for 100 symbols, but $2^7 = 128$ is enough, so each symbol needs 7 bits.

   Every symbol needs its own unique bit pattern (its *code*). With n bits you get $2^n$ patterns. So find the smallest n with $2^n \ge 100$:

   | Bits (n) | Patterns ($2^n$) | Enough for 100? |
   |---|---|---|
   | 4 | 16 | No |
   | 5 | 32 | No |
   | 6 | 64 | No |
   | 7 | 128 | Yes |

   In formula form: $n = \lceil \log_2 100 \rceil = \lceil 6.64 \rceil = 7$.

   **Why the other options are wrong**
   - a) 4 bits → only 16 symbols.
   - b) 5 bits → only 32 symbols.
   - c) 6 bits → only 64 symbols.

   **Remember for the exam**
   - Bits needed for N symbols = $\lceil \log_2 N \rceil$.
   - 7-bit ASCII has 128 codes; extended ASCII (8 bits) has 256.
   - Unicode uses 8, 16 or 32-bit units (UTF-8, UTF-16, UTF-32).
   - A decoder with n inputs has $2^n$ outputs — the same counting rule.

   </details>

28. **(1111111101)_2 = (?)_{10}** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) 1511  
   (b) 1510  
   (c) 1500  
   (d) 1537

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the printed options. $(1111111101)_2 = 1021$.** The number has ten bits; every place value from 512 down to 1 is included except the 2's place.

   The bits and their place values:

   | Bit | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | Place value | 512 | 256 | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

   Sum = 512 + 256 + 128 + 64 + 32 + 16 + 8 + 4 + 1 = **1021**.

   Faster way: ten 1s would be $2^{10} - 1 = 1023$. Our number has a 0 in the 2's place, so subtract 2: 1023 − 2 = 1021.

   **Why the printed options are wrong**
   - The largest 10-bit number is 1023, so 1500, 1510, 1511 and 1537 can never be the value of a 10-bit binary number. They need 11 bits (for example, 1511 = 10111100111).
   - The question was most likely mistyped when it was recorded.

   **Remember for the exam**
   - n bits of all 1s = $2^n - 1$ (10 bits → 1023).
   - Quick trick: start from $2^n - 1$ and subtract the place values of the 0 bits.
   - $2^{10} = 1024$ — this is why 1 KB is 1024 bytes.

   </details>

29. **Find out 2's complement value of 11100101.** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) 00011011  
   (b) 00011111  
   (c) 0011001  
   (d) 00011010

   answer: a — 00011011  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 00011011.** Invert 11100101 to get 00011010, then add 1 to get 00011011.

   The *2's complement* of a number is its 1's complement (all bits flipped) plus 1. It is how a computer finds the negative of a number.

   ```text
   Number          : 1110 0101
   1's complement  : 0001 1010
   Add 1           : 0001 1011
   ```

   Check: 11100101 = 229 unsigned, and 256 − 229 = 27 = 0001 1011. Correct.

   Shortcut: copy the bits from the right up to and including the first 1, then flip every bit to its left. Here the rightmost bit is already 1, so keep it and flip the rest: 1110010**1** → 0001101**1**.

   **Why the other options are wrong**
   - (b) 00011111 = 31, not 27.
   - (c) 0011001 has only 7 bits and equals 25.
   - (d) 00011010 is just the 1's complement; the "+1" step is missing.

   **Remember for the exam**
   - 2's complement of an n-bit number N = $2^n - N$.
   - Taking the 2's complement twice gives back the original number.
   - As a signed 8-bit number, 11100101 = −27; its 2's complement 00011011 = +27.

   </details>

30. **(2023)_{10} = (?)_{16}** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) 7E0  
   (b) 7D0  
   (c) 8E0  
   (d) 7E7

   answer: d — 7E7  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 7E7.** $2023 = 7\times256 + 14\times16 + 7$, and 14 is E in hex, so $2023_{10} = 7E7_{16}$.

   To convert decimal to hexadecimal, divide by 16 again and again and write down each remainder. Remainders 10 to 15 are written as A to F. Read the remainders from bottom to top.

   ```text
   2023 / 16 = 126  remainder 7
    126 / 16 = 7    remainder 14 (E)
      7 / 16 = 0    remainder 7
   Read upward: 7E7
   ```

   Check: $7\times256 + 14\times16 + 7 = 1792 + 224 + 7 = 2023$.

   **Why the other options are wrong**
   - (a) $7E0_{16} = 2016$ (missing the last 7).
   - (b) $7D0_{16} = 2000$.
   - (c) $8E0_{16} = 2272$.

   **Remember for the exam**
   - Hex place values: 1, 16, 256, 4096.
   - A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.
   - An odd decimal number always ends in an odd hex digit (1, 3, 5, 7, 9, B, D, F) — this alone rules out (a), (b) and (c) here.
   - $7E7_{16}$ = 0111 1110 0111 in binary.

   </details>

31. **A computer has main memory of 960 Kb. What is the exact number of bytes contained in this memory?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) 960x8  
   (খ) 960x1000  
   (গ) 960x1024  
   (ঘ) 960x1024x1024

   answer: গ — 960x1024  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 960 × 1024.** In memory sizes, 1 KB (kilobyte) = $2^{10}$ = 1024 bytes, so 960 KB = 960 × 1024 bytes.

   Computer memory is addressed in powers of 2, so memory units grow by 1024, not 1000:

   | Unit | Bytes |
   |---|---|
   | 1 KB | $2^{10}$ = 1024 |
   | 1 MB | $2^{20}$ = 1024 × 1024 |
   | 1 GB | $2^{30}$ |
   | 1 TB | $2^{40}$ |

   So 960 KB = 960 × 1024 = 983,040 bytes.

   Note on the symbol: strictly, a lowercase "b" (Kb) means *kilobit*, and 960 Kb would be 960 × 1024 ÷ 8 bytes. That value is not among the options, so the question clearly means kilobyte (KB).

   **Why the other options are wrong**
   - (ক) 960 × 8 gives bits in 960 *bytes*, not bytes in 960 KB.
   - (খ) 960 × 1000 uses the decimal (SI) kilo used for disk marketing and data rates, not the binary kilo used for main memory.
   - (ঘ) 960 × 1024 × 1024 is 960 MB.

   **Remember for the exam**
   - 1 byte = 8 bits; 1 nibble = 4 bits.
   - B (capital) = byte, b (small) = bit.
   - The strict IEC names for the binary units are KiB, MiB, GiB.
   - Memory with n address lines has $2^n$ locations (10 lines → 1K, 20 lines → 1M).

   </details>

32. **If a processor has 8-bit register, what is the value of (11111111)_2 represented in 2's complement form-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) 255  
   (খ) -1  
   (গ) 256  
   (ঘ) 0

   answer: খ — -1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) −1.** In 8-bit 2's complement, 1111 1111 is −1: its MSB is 1 (negative), and its 2's complement is 0000 0001 = 1.

   In *2's complement*, the MSB carries a negative weight ($-2^7 = -128$) and the other bits are positive. So:

   $1111\,1111 = -128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = -1$

   Another way: invert the bits (0000 0000) and add 1 (0000 0001 = 1). The original was negative, so the value is −1.

   You can also see why: add 1 to 1111 1111 and you get 1 0000 0000. The 9th bit is dropped in an 8-bit register, leaving 0. A number that gives 0 when 1 is added must be −1.

   **Why the other options are wrong**
   - (ক) 255 is the value only when the byte is read as *unsigned*, not as 2's complement.
   - (গ) 256 cannot fit in 8 bits at all.
   - (ঘ) 0 is 0000 0000; 2's complement has only one zero.

   **Remember for the exam**

   | 8-bit pattern | Unsigned | 2's complement |
   |---|---|---|
   | 0000 0000 | 0 | 0 |
   | 0111 1111 | 127 | +127 |
   | 1000 0000 | 128 | −128 |
   | 1111 1111 | 255 | −1 |

   - In 1's complement, 1111 1111 is −0; in sign-magnitude it is −127.

   </details>

33. **নিম্নের কোন লজিক অপারেশনটি সঠিক?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) A+A = 1  
   (খ) AA = 0  
   (গ) A+1 = 1  
   (ঘ) A+1 = 0  
   **Ans: গ**

   answer: গ — A+1 = 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) A + 1 = 1.** In Boolean algebra, "+" means OR. OR gives 1 if any input is 1, so A OR 1 is always 1, whatever A is.

   Boolean algebra works with only two values, 0 and 1. "+" means OR and writing two variables together (AB) means AND. Check A + 1 for both values of A:

   | A | A + 1 (OR) |
   |---|---|
   | 0 | 1 |
   | 1 | 1 |

   The result is always 1, so **A + 1 = 1** is correct. This is called the *annihilator* (or *null*) law.

   **Why the other options are wrong**
   - (ক) A + A = 1 is false. By the *idempotent* law, A + A = A (0 + 0 = 0).
   - (খ) AA = 0 is false. Also by the idempotent law, A · A = A (1 · 1 = 1). The true rule is A · A' = 0.
   - (ঘ) A + 1 = 0 is false; it contradicts the OR truth table.

   **Remember for the exam**

   | Law | OR form | AND form |
   |---|---|---|
   | Identity | A + 0 = A | A · 1 = A |
   | Null (annihilator) | A + 1 = 1 | A · 0 = 0 |
   | Idempotent | A + A = A | A · A = A |
   | Complement | A + A' = 1 | A · A' = 0 |
   | Absorption | A + AB = A | A(A + B) = A |

   - De Morgan: (A + B)' = A'B' and (AB)' = A' + B'.
   - Double negation: (A')' = A.

   </details>

34. **বিসিডি কোডে বিট সংখ্যা কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) 1  
   (খ) 2  
   (গ) 8  
   (ঘ) 4  
   **Ans: ঘ**

   answer: ঘ — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 4.** BCD (Binary Coded Decimal) writes every decimal digit 0 to 9 with its own 4-bit binary code.

   In BCD we do not convert the whole number to binary. Instead, we take each decimal digit separately and replace it with a 4-bit group. Four bits are needed because 3 bits give only 2³ = 8 patterns, which is not enough for ten digits, while 4 bits give 2⁴ = 16 patterns. For example, 59 in BCD is `0101 1001`.

   | Decimal | BCD (8421) | Decimal | BCD (8421) |
   |---|---|---|---|
   | 0 | 0000 | 5 | 0101 |
   | 1 | 0001 | 6 | 0110 |
   | 2 | 0010 | 7 | 0111 |
   | 3 | 0011 | 8 | 1000 |
   | 4 | 0100 | 9 | 1001 |

   **Why the other options are wrong**

   - 1 bit or 2 bits give only 2 or 4 patterns, far fewer than the ten digits.
   - 8 bits is a byte. Packed BCD stores *two* digits in one byte, so one digit still uses 4 bits.

   **Remember for the exam**

   - BCD is also called the **8421 code** because the bit weights are 8, 4, 2, 1.
   - Only 10 of the 16 patterns are used; `1010` to `1111` are **invalid** in BCD.
   - Packed BCD: two digits per byte. Unpacked BCD: one digit per byte.
   - In BCD addition, if a digit sum is more than 9 (1001), add 6 (0110) to correct it.
   - The older 6-bit *BCD character code* (BCDIC) was a different thing: a 64-character code for letters and digits.

   </details>

35. **বাইনারি পদ্ধতির যোগে 1+1+1 = কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) 10  
   (খ) 11  
   (গ) 101  
   (ঘ) 111  
   **Ans: খ**

   answer: খ — 11  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 11.** 1 + 1 + 1 equals 3 in decimal, and 3 is written as `11` in binary.

   In binary there are only two digits, 0 and 1. When a column adds up to 2 or more, we write the remainder and carry the rest, just like carrying 10 in decimal.

   - Step 1: 1 + 1 = 10 (two in binary: write 0, carry 1).
   - Step 2: 10 + 1 = 11 (three in binary).

   Check in decimal: 1 + 1 + 1 = 3, and 3 = 2 + 1 = `11` in binary.

   **Why the other options are wrong**

   - `10` is 2, the answer for only 1 + 1.
   - `101` is 5 and `111` is 7, both too big.

   **Remember for the exam**

   | Binary sum | Result | Sum bit | Carry |
   |---|---|---|---|
   | 0 + 0 | 0 | 0 | 0 |
   | 0 + 1 | 1 | 1 | 0 |
   | 1 + 1 | 10 | 0 | 1 |
   | 1 + 1 + 1 | 11 | 1 | 1 |

   - A **half adder** adds two bits; a **full adder** adds three bits (two inputs and a carry-in), which is exactly the 1 + 1 + 1 case.
   - Full adder: Sum = A ⊕ B ⊕ Cin, Carry = AB + BCin + ACin.

   </details>

36. **bit এর সংখ্যার বিচারে নিচের কোন ক্রমটি সঠিক?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   (ক) \text{byte} > \text{GB} > \text{KB} > \text{TB}  
   (খ) \text{byte} > \text{KB} > \text{GB} > \text{TB}  
   (গ) \text{byte} > \text{KB} > \text{TB} > \text{GB}  
   (ঘ) \text{byte} > \text{TB} > \text{GB} > \text{KB}  
   **Ans: খ**

   answer: খ — \text{byte} > \text{KB} > \text{GB} > \text{TB}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) byte, KB, GB, TB.** This option lists the units in the right order of size, from smallest to largest: byte, kilobyte, gigabyte, terabyte.

   Note: every option is printed with the ">" sign, which is probably a typing mistake for "<". Read literally, no option is true, because a byte is the *smallest* unit here. But (খ) is the only option that puts the four units in their correct size order, so it is the intended answer.

   Each unit is 1024 times the one before it (in the binary system):

   - 1 byte = 8 bits
   - 1 KB = 1024 bytes
   - 1 MB = 1024 KB
   - 1 GB = 1024 MB
   - 1 TB = 1024 GB

   So in number of bits: byte < KB < GB < TB.

   **Why the other options are wrong**

   - (ক) puts GB before KB, but GB is much larger than KB.
   - (গ) puts TB before GB, but TB is larger than GB.
   - (ঘ) lists TB, GB, KB, which runs from large to small after the byte, so the order is mixed.

   **Remember for the exam**

   | Unit | Size |
   |---|---|
   | Bit | 0 or 1 |
   | Nibble | 4 bits |
   | Byte | 8 bits |
   | KB | 2¹⁰ bytes |
   | MB | 2²⁰ bytes |
   | GB | 2³⁰ bytes |
   | TB | 2⁴⁰ bytes |
   | PB | 2⁵⁰ bytes |

   Order to memorise: bit < nibble < byte < KB < MB < GB < TB < PB < EB < ZB < YB.

   </details>

37. **Binary Summation: 1 + 1 + 1 = ?** *[BDCCL 2022 nipu bhai mcq 228]*  
   (a) 10  
   (b) 11  
   (c) 101  
   (d) 111

   answer: b — 11  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 11.** 1 + 1 + 1 equals 3 in decimal, and 3 is written as `11` in binary.

   In binary there are only two digits, 0 and 1. When a column adds up to 2 or more, we write the remainder and carry the rest, just like carrying 10 in decimal.

   - Step 1: 1 + 1 = 10 (two in binary: write 0, carry 1).
   - Step 2: 10 + 1 = 11 (three in binary).

   Check in decimal: 1 + 1 + 1 = 3, and 3 = 2 + 1 = `11` in binary.

   **Why the other options are wrong**

   - (a) `10` is 2, the answer for only 1 + 1.
   - (c) `101` is 5 and (d) `111` is 7, both too big.

   **Remember for the exam**

   | Binary sum | Result | Sum bit | Carry |
   |---|---|---|---|
   | 0 + 0 | 0 | 0 | 0 |
   | 0 + 1 | 1 | 1 | 0 |
   | 1 + 1 | 10 | 0 | 1 |
   | 1 + 1 + 1 | 11 | 1 | 1 |

   - A **half adder** adds two bits; a **full adder** adds three bits (two inputs and a carry-in), which is exactly the 1 + 1 + 1 case.
   - Full adder: Sum = A ⊕ B ⊕ Cin, Carry = AB + BCin + ACin.

   </details>

38. **If a processor has 8-bit register, what is the value of (11111111)$_2$ represented in 2's complement form?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 229], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) 255  
   (b) – 1  
   (c) 256  
   (d) 0

   answer: b — – 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) -1.** In 8-bit 2's complement, `11111111` stands for -1.

   *2's complement* is the usual way computers store signed (positive and negative) integers. The leftmost bit is the **sign bit**. If it is 0, the number is positive. If it is 1, the number is negative, and its size is found by taking the 2's complement again.

   - Step 1: The sign bit of `11111111` is 1, so the number is negative.
   - Step 2: Invert all bits: `00000000`.
   - Step 3: Add 1: `00000001` = 1.
   - Step 4: So the value is **-1**.

   Quick check: -1 + 1 should be 0. `11111111 + 00000001 = 1 00000000`; the 9th carry bit is thrown away, leaving `00000000`.

   ![Two 5-bit boxes: +6 is stored as 00110 with MSB 0, and -6 is stored as 11010, the 2's complement of 00110, with MSB 1](images/dld-twos-complement-negative-number.png)
   *Figure: How a positive and a negative number are stored in 2's complement form. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) 255 is the value only if the bits are read as an *unsigned* number.
   - (c) 256 needs 9 bits; 8 bits cannot hold it.
   - (d) 0 is `00000000`, not `11111111`.

   **Remember for the exam**

   | 8-bit pattern | Unsigned value | 2's complement value |
   |---|---|---|
   | 0000 0000 | 0 | 0 |
   | 0111 1111 | 127 | +127 (largest) |
   | 1000 0000 | 128 | **-128** (smallest) |
   | 1111 1111 | 255 | **-1** |

   - Range of n-bit 2's complement: $-2^{n-1}$ to $2^{n-1}-1$. For 8 bits: -128 to +127.
   - To negate a number: invert all bits, then add 1.
   - The leftmost bit (MSB) is the sign bit: 0 = positive, 1 = negative.
   - 2's complement has only **one zero**; 1's complement and sign-magnitude have two (+0 and -0).

   </details>

39. **Which of the following numbers is the next sequence number of 77_8 in Octal number system?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) 88  
   (খ) 80  
   (গ) 100  
   (ঘ) 99

   answer: গ — 100  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 100.** Octal uses only the digits 0 to 7, so after 77₈ both digits roll over and the next number is 100₈.

   The *octal* number system is base 8. Its digits are 0, 1, 2, 3, 4, 5, 6, 7. When a digit passes 7 it goes back to 0 and carries 1 to the next place, just as decimal 99 is followed by 100.

   - 77₈ + 1: the right digit 7 + 1 = 10₈ → write 0, carry 1.
   - The left digit 7 + 1 = 10₈ → write 0, carry 1.
   - Result: 100₈.

   Check in decimal: 77₈ = 7×8 + 7 = 63, and 100₈ = 64 = 63 + 1.

   **Why the other options are wrong**

   - (ক) 88 and (ঘ) 99 contain the digits 8 and 9, which do not exist in octal.
   - (খ) 80 also contains 8, so it is not a valid octal number.

   **Remember for the exam**

   | System | Base | Digits | Number after the largest 2-digit number |
   |---|---|---|---|
   | Binary | 2 | 0, 1 | 11 → 100 |
   | Octal | 8 | 0–7 | 77 → 100 |
   | Decimal | 10 | 0–9 | 99 → 100 |
   | Hexadecimal | 16 | 0–9, A–F | FF → 100 |

   - 1 octal digit = 3 binary bits; 1 hex digit = 4 binary bits.
   - After 7₈ comes 10₈ (= 8 decimal).

   </details>

40. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) An exclusive logical sum of N with 0Fh  
   b) A negative logical product of N with 0Fh  
   c) A logical product of N with 0Fh  

   answer: c — A logical product of N with 0Fh  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) A logical product of N with 0Fh.** "Logical product" means bitwise AND, and AND with 1 leaves a bit unchanged.

   The mask 0Fh in binary is `0000 1111`. Its lower 4 bits are all 1 and its upper 4 bits are all 0. A *mask* is a pattern of bits we combine with a number to keep, set, clear or flip chosen bits. In AND, `x AND 1 = x` and `x AND 0 = 0`. So `N AND 0Fh` copies the lower 4 bits of N exactly and clears the upper 4 bits. The lower 4 bits never change.

   Example with N = `1011 0110`:

   | Operation | Result | Lower 4 bits changed? |
   |---|---|---|
   | N AND 0Fh | 0000 **0110** | No |
   | N OR 0Fh | 1011 **1111** | Yes (all become 1) |
   | N XOR 0Fh | 1011 **1001** | Yes (all flipped) |
   | N NAND 0Fh | 1111 **1001** | Yes (all flipped) |

   **Why the other options are wrong**

   - *Exclusive logical sum* (XOR) with 0Fh: XOR with 1 flips a bit, so all lower 4 bits are inverted.
   - *Logical sum* (OR) with 0Fh: OR with 1 gives 1, so all lower 4 bits become 1.
   - *Negative logical product* (NAND) with 0Fh: it is AND followed by NOT, so the lower 4 bits come out inverted.

   **Remember for the exam**

   | Operation with mask 0Fh (0000 1111) | Upper 4 bits | Lower 4 bits |
   |---|---|---|
   | AND (logical product) | cleared to 0 | **kept as they are** |
   | OR (logical sum) | kept | all forced to 1 |
   | XOR (exclusive logical sum) | kept | all flipped |
   | NAND (negative logical product) | all set to 1 | all flipped |

   - AND with 1 keeps a bit, AND with 0 clears it: use AND to **extract/keep** bits.
   - OR with 1 sets a bit: use OR to **turn bits on**.
   - XOR with 1 toggles a bit: use XOR to **flip bits**.
   - 0Fh keeps the low nibble; F0h keeps the high nibble.

   </details>

15.1. **Consider the following relational database–**
    *Order (OrderNumber, OrderDate, Promised Date)*  
    *Orderline (OrderNumber, ProductID, QuantityOrdered)*  
    *Product (Product ID Description, Price)*  
    **What types of relationship exists in the following Order line table?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 132 (ET: N/A)]*  
    a) One to One  
    b) One to Many  
    c) Many to Many  
    d) Many to One

    answer: c — Many to Many
    explanation: Orderline is the junction table between Order and Product, establishing a Many to Many relationship between them.

41. **Suppose, Y is an integer variable whose value is either 0 or 1. Which of the following is the equivalent of the statement. if(Y==0) Y=1; else Y=0;?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 948], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*  
   a. Y = 1+Y  
   b. Y = 1-Y  
   c. Y = Y-1  
   d. Y = 1%Y

   answer: b — Y = 1-Y  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Y = 1-Y.** When Y is only ever 0 or 1, the expression `1 - Y` swaps the two values, exactly like the if-else.

   The given code is a *toggle*: if Y is 0 it becomes 1, otherwise it becomes 0. Check `Y = 1 - Y` for both values:

   | Old Y | 1 - Y | Same as if-else? |
   |---|---|---|
   | 0 | 1 | Yes |
   | 1 | 0 | Yes |

   **Why the other options are wrong**

   - (a) `Y = 1+Y`: 0 becomes 1, but 1 becomes 2, not 0.
   - (c) `Y = Y-1`: 1 becomes 0, but 0 becomes -1, not 1.
   - (d) `Y = 1%Y`: when Y is 0 this is a division (modulo) by zero, which is undefined behaviour in C; when Y is 1 it gives 0. It fails for Y = 0.

   **Remember for the exam**

   Other ways to toggle a 0/1 variable in C:

   ```c
   Y = 1 - Y;   /* arithmetic */
   Y = Y ^ 1;   /* bitwise XOR with 1 flips the last bit */
   Y = !Y;      /* logical NOT: 0 -> 1, non-zero -> 0 */
   Y = (Y == 0) ? 1 : 0;  /* ternary form of the if-else */
   ```

   - XOR with 1 flips a bit; XOR with 0 keeps it.
   - `!` is logical NOT, while `~` is bitwise NOT (`~0` is -1, not 1), so `~Y` is *not* a correct toggle.

   </details>

42. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 997]*  
   a. An exclusive logical sum of N with 0Fh  
   b. A logical product of N with 0Fh  
   c. A negative logical product of N with 0Fh  
   d. A logical sum of N with 0Fh

   answer: b — A logical product of N with 0Fh  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) A logical product of N with 0Fh.** "Logical product" means bitwise AND, and AND with 1 leaves a bit unchanged.

   The mask 0Fh in binary is `0000 1111`. Its lower 4 bits are all 1 and its upper 4 bits are all 0. A *mask* is a pattern of bits we combine with a number to keep, set, clear or flip chosen bits. In AND, `x AND 1 = x` and `x AND 0 = 0`. So `N AND 0Fh` copies the lower 4 bits of N exactly and clears the upper 4 bits. The lower 4 bits never change.

   Example with N = `1011 0110`:

   | Operation | Result | Lower 4 bits changed? |
   |---|---|---|
   | N AND 0Fh | 0000 **0110** | No |
   | N OR 0Fh | 1011 **1111** | Yes (all become 1) |
   | N XOR 0Fh | 1011 **1001** | Yes (all flipped) |
   | N NAND 0Fh | 1111 **1001** | Yes (all flipped) |

   **Why the other options are wrong**

   - *Exclusive logical sum* (XOR) with 0Fh: XOR with 1 flips a bit, so all lower 4 bits are inverted.
   - *Logical sum* (OR) with 0Fh: OR with 1 gives 1, so all lower 4 bits become 1.
   - *Negative logical product* (NAND) with 0Fh: it is AND followed by NOT, so the lower 4 bits come out inverted.

   **Remember for the exam**

   | Operation with mask 0Fh (0000 1111) | Upper 4 bits | Lower 4 bits |
   |---|---|---|
   | AND (logical product) | cleared to 0 | **kept as they are** |
   | OR (logical sum) | kept | all forced to 1 |
   | XOR (exclusive logical sum) | kept | all flipped |
   | NAND (negative logical product) | all set to 1 | all flipped |

   - AND with 1 keeps a bit, AND with 0 clears it: use AND to **extract/keep** bits.
   - OR with 1 sets a bit: use OR to **turn bits on**.
   - XOR with 1 toggles a bit: use XOR to **flip bits**.
   - 0Fh keeps the low nibble; F0h keeps the high nibble.

   </details>

43. **Which of the following values is the correct value of this hexadecimal code 1F.01B?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*  
   a. 35.0065918  
   b. 32.0065918  
   c. 31.0065918  
   d. 30.0065918

   answer: c — 31.0065918  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 31.0065918.** 1F₁₆ = 31 and 0.01B₁₆ ≈ 0.0065918, so 1F.01B₁₆ ≈ 31.0065918.

   To convert a hexadecimal number to decimal, multiply each digit by a power of 16. Digits left of the point use 16⁰, 16¹, ... Digits right of the point use 16⁻¹, 16⁻², 16⁻³, ... In hex, A = 10, B = 11, ..., F = 15.

   Integer part, 1F:

   - 1 × 16¹ = 16
   - F × 16⁰ = 15 × 1 = 15
   - Total = 31

   Fraction part, .01B:

   - 0 × 16⁻¹ = 0
   - 1 × 16⁻² = 1/256 = 0.00390625
   - B × 16⁻³ = 11/4096 = 0.002685546875
   - Total = 0.006591796875 ≈ 0.0065918

   So 1F.01B₁₆ = 31.006591796875 ≈ **31.0065918**.

   **Why the other options are wrong**

   - (a) 35, (b) 32 and (d) 30 all have the wrong integer part; 1F is 16 + 15 = 31. The fraction part is the same in every option, so only the integer part decides.

   **Remember for the exam**

   | Hex | Decimal | Binary |
   |---|---|---|
   | A | 10 | 1010 |
   | B | 11 | 1011 |
   | C | 12 | 1100 |
   | D | 13 | 1101 |
   | E | 14 | 1110 |
   | F | 15 | 1111 |

   - Powers of 16: 16¹ = 16, 16² = 256, 16³ = 4096.
   - Negative powers: 16⁻¹ = 0.0625, 16⁻² = 0.00390625.
   - Shortcut: FF₁₆ = 255, 100₁₆ = 256.

   </details>

44. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*  
   a) An exclusive logical sum of N with 0Fh  
   b) A logical sum of N with 0Fh  
   c) A negative logical product of N with 0Fh  
   d) A logical product of N with 0Fh

   answer: d — A logical product of N with 0Fh  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) A logical product of N with 0Fh.** "Logical product" means bitwise AND, and AND with 1 leaves a bit unchanged.

   The mask 0Fh in binary is `0000 1111`. Its lower 4 bits are all 1 and its upper 4 bits are all 0. A *mask* is a pattern of bits we combine with a number to keep, set, clear or flip chosen bits. In AND, `x AND 1 = x` and `x AND 0 = 0`. So `N AND 0Fh` copies the lower 4 bits of N exactly and clears the upper 4 bits. The lower 4 bits never change.

   Example with N = `1011 0110`:

   | Operation | Result | Lower 4 bits changed? |
   |---|---|---|
   | N AND 0Fh | 0000 **0110** | No |
   | N OR 0Fh | 1011 **1111** | Yes (all become 1) |
   | N XOR 0Fh | 1011 **1001** | Yes (all flipped) |
   | N NAND 0Fh | 1111 **1001** | Yes (all flipped) |

   **Why the other options are wrong**

   - *Exclusive logical sum* (XOR) with 0Fh: XOR with 1 flips a bit, so all lower 4 bits are inverted.
   - *Logical sum* (OR) with 0Fh: OR with 1 gives 1, so all lower 4 bits become 1.
   - *Negative logical product* (NAND) with 0Fh: it is AND followed by NOT, so the lower 4 bits come out inverted.

   **Remember for the exam**

   | Operation with mask 0Fh (0000 1111) | Upper 4 bits | Lower 4 bits |
   |---|---|---|
   | AND (logical product) | cleared to 0 | **kept as they are** |
   | OR (logical sum) | kept | all forced to 1 |
   | XOR (exclusive logical sum) | kept | all flipped |
   | NAND (negative logical product) | all set to 1 | all flipped |

   - AND with 1 keeps a bit, AND with 0 clears it: use AND to **extract/keep** bits.
   - OR with 1 sets a bit: use OR to **turn bits on**.
   - XOR with 1 toggles a bit: use XOR to **flip bits**.
   - 0Fh keeps the low nibble; F0h keeps the high nibble.

   </details>

45. **Convert the binary number (1011010)_2 into hexadecimal?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 5B  
   b) 5F  
   c) 5A  
   d) 5C

   answer: c — 5A  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 5A.** Split 1011010 into groups of 4 bits from the right: `0101 1010`, which is 5 and A.

   One hexadecimal digit stands for exactly 4 binary bits (a *nibble*). So to convert binary to hex, group the bits in fours starting from the right side, add leading zeros to the last group if needed, and replace each group by its hex digit.

   - Step 1: 1011010 has 7 bits. Group from the right: `101` and `1010`.
   - Step 2: Pad the left group with a zero: `0101` and `1010`.
   - Step 3: `0101` = 5, `1010` = 10 = A.
   - Answer: **5A₁₆**.

   Check: 1011010₂ = 64 + 16 + 8 + 2 = 90, and 5A₁₆ = 5×16 + 10 = 90.

   **Why the other options are wrong**

   - (a) 5B = 91 (`0101 1011`).
   - (b) 5F = 95 (`0101 1111`).
   - (d) 5C = 92 (`0101 1100`).

   **Remember for the exam**

   - Binary → hex: groups of **4** bits. Binary → octal: groups of **3** bits.
   - Always group from the right for the integer part (and from the left after a binary point).
   - Octal ↔ hex: go through binary.
   - 1010 = A, 1011 = B, 1100 = C, 1101 = D, 1110 = E, 1111 = F.

   </details>

46. **‘b’ এর ASCII value কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)]*  
   A) 66  
   B) 98  
   C) 3000  
   D) 1

   answer: B — 98  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) 98.** In ASCII the small letter 'a' has code 97, so 'b' has code 98.

   *ASCII* (American Standard Code for Information Interchange) gives every English letter, digit and common symbol a number from 0 to 127. Letters are stored in alphabetical order, so each next letter is one more than the previous one.

   **Why the other options are wrong**

   - A) 66 is the ASCII value of the capital letter 'B'.
   - C) 3000 is far outside the ASCII range of 0 to 127.
   - D) 1 is a control character (SOH, start of heading), not a letter.

   **Remember for the exam**

   | Character | Decimal | Hex |
   |---|---|---|
   | space | 32 | 20 |
   | '0' | 48 | 30 |
   | 'A' | 65 | 41 |
   | 'Z' | 90 | 5A |
   | 'a' | 97 | 61 |
   | 'z' | 122 | 7A |

   - Small letter = capital letter + 32 (e.g. 'B' 66 → 'b' 98).
   - Standard ASCII is a 7-bit code with 128 characters; codes 0–31 and 127 are control characters.
   - Extended (8-bit) ASCII has 256 characters; Unicode covers all languages.

   </details>

47. **10000000 এর বাইনারী নম্বরটির 2's complement ফরম্যাটের মান কত (৮ বিট)?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) 0  
   B) 128  
   C) -128  
   D) 256

   answer: C — -128  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) -128.** In 8-bit 2's complement, `10000000` is the most negative number, -128.

   In 2's complement the leftmost bit (MSB) has a *negative* weight. For 8 bits the weights are -128, 64, 32, 16, 8, 4, 2, 1. In `10000000` only the -128 bit is set, so the value is -128.

   The usual method gives the same size:

   - Step 1: Sign bit is 1, so the number is negative.
   - Step 2: Invert: `01111111`.
   - Step 3: Add 1: `10000000` = 128.
   - Step 4: So the value is **-128**.

   This is a special case: the 2's complement of `10000000` is itself, because +128 cannot fit in 8-bit signed form.

   **Why the other options are wrong**

   - A) 0 is `00000000`.
   - B) 128 is the value only if the bits are read as unsigned.
   - D) 256 needs 9 bits.

   **Remember for the exam**

   | 8-bit pattern | Unsigned value | 2's complement value |
   |---|---|---|
   | 0000 0000 | 0 | 0 |
   | 0111 1111 | 127 | +127 (largest) |
   | 1000 0000 | 128 | **-128** (smallest) |
   | 1111 1111 | 255 | **-1** |

   - Range of n-bit 2's complement: $-2^{n-1}$ to $2^{n-1}-1$. For 8 bits: -128 to +127.
   - To negate a number: invert all bits, then add 1.
   - The leftmost bit (MSB) is the sign bit: 0 = positive, 1 = negative.
   - 2's complement has only **one zero**; 1's complement and sign-magnitude have two (+0 and -0).

   </details>

48. **Which one is the binary representation of (1234567)_{10}?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   a) 100101101011010000000  
   b) 1101011011111010001010  
   c) 1001011010110100000111  
   d) 111111111011010000110

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the options.** The exact binary form of 1234567 is `100101101011010000111`, and no option matches it.

   To convert decimal to binary, divide by 2 again and again and read the remainders from bottom to top. Doing this for 1234567 gives:

   1234567₁₀ = `1 0010 1101 0110 1000 0111`₂ = 12D687₁₆

   Check with hex: 1×16⁵ + 2×16⁴ + 13×16³ + 6×16² + 8×16 + 7 = 1048576 + 131072 + 53248 + 1536 + 128 + 7 = 1234567.

   A quick test also helps: 1234567 is **odd**, so its binary form must end in **1**.

   **Why each option fails**

   - (a) `100101101011010000000` = 1234560. It ends in 0, so it is even. It is the correct string with the last three bits `111` replaced by `000`, so it is 7 too small. It is the closest option, and most answer keys mark (a), but it is not exactly correct.
   - (b) `1101011011111010001010` = 3522186, far too large.
   - (c) `1001011010110100000111` = 2469127, about twice the number (it has one extra bit).
   - (d) `111111111011010000110` = 2094726, too large.

   **Remember for the exam**

   - An odd decimal number always ends in 1 in binary; an even one ends in 0. This alone rules out (a), (b) and (d) here.
   - Multiplying by 2 adds a 0 at the right end (a left shift).
   - Binary ↔ hex is easier than binary ↔ decimal: group bits in fours.
   - 2²⁰ = 1,048,576, so any number between about 1 million and 2 million has **21** bits.

   </details>

49. **Among the following which is not a divisor of - (1001011011110000000)_2?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*  
   a) (2)_{10}  
   b) (64)_{10}  
   c) (128)_{10}  
   d) (256)_{10}

   answer: d — (256)_{10}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 256.** The number ends in exactly seven 0s, so it is divisible by 2⁷ = 128 but not by 2⁸ = 256.

   In binary, each 0 at the right end means one factor of 2, just as each 0 at the end of a decimal number means one factor of 10. `1001011011110000000` ends in seven zeros, so

   N = `100101101111` × 2⁷ = 2415 × 128 = 309120.

   The part left after removing the zeros, `100101101111` = 2415, is odd. So N has exactly seven factors of 2. It is divisible by 2¹, 2², ... up to 2⁷, but not by 2⁸.

   **Why the other options are wrong**

   - (a) 2 = 2¹ divides N (needs at least one trailing 0).
   - (b) 64 = 2⁶ divides N (needs six trailing 0s).
   - (c) 128 = 2⁷ divides N (needs seven trailing 0s, which N has).

   **Remember for the exam**

   - A binary number is divisible by 2ᵏ if and only if it ends in at least k zeros.
   - Dividing by 2ᵏ = shifting right by k places; multiplying by 2ᵏ = shifting left by k places.
   - A binary number ending in 1 is odd.
   - Powers of 2: 2⁶ = 64, 2⁷ = 128, 2⁸ = 256, 2¹⁰ = 1024.

   </details>

50. **Number systems used in the computer is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. Octal System  
   B. Decimal System  
   C. Binary System  
   D. Real System

   answer: C — Binary System  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. Binary System.** Computers work inside with the binary (base-2) number system, which has only two digits, 0 and 1.

   A computer is built from electronic switches (transistors). Each switch has two stable states, such as ON/OFF or high voltage/low voltage. These two states map neatly to 1 and 0. That is why all data inside a computer, numbers, text, images, sound, is finally stored as bits (binary digits).

   **Why the other options are wrong**

   - A. Octal (base 8) is only a short way for humans to write binary (3 bits per digit).
   - B. Decimal (base 10) is what humans use; the computer converts it to binary.
   - D. "Real system" is not a number system used by computers.

   **Remember for the exam**

   | System | Base | Digits |
   |---|---|---|
   | Binary | 2 | 0, 1 |
   | Octal | 8 | 0–7 |
   | Decimal | 10 | 0–9 |
   | Hexadecimal | 16 | 0–9, A–F |

   - Bit = binary digit. 8 bits = 1 byte.
   - Hexadecimal is often used to show memory addresses and colours because 1 hex digit = 4 bits.

   </details>

51. **________ are the two symbols present in the binary number system.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. 1 and 2  
   B. 0 and 1  
   C. 8 and 9  
   D. 5 and 6

   answer: B — 0 and 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. 0 and 1.** Binary is base 2, so it has exactly two symbols, 0 and 1.

   The *base* (or *radix*) of a number system tells how many different digits it uses. A base-b system uses the digits 0 to b−1. For base 2, that is 0 and 1. Each binary digit is called a **bit**.

   **Why the other options are wrong**

   - A. 1 and 2: the digit 2 does not exist in binary.
   - C. 8 and 9: these are decimal digits, not binary.
   - D. 5 and 6: also not binary digits.

   **Remember for the exam**

   - Base-b system → digits 0 to b−1 (octal: 0–7, decimal: 0–9).
   - Hexadecimal has 16 symbols: 0–9 and A–F.
   - In binary, place values are powers of 2: 1, 2, 4, 8, 16, 32, 64, 128.
   - n bits can show 2ⁿ different patterns.

   </details>

52. **How many unique signs could be specified by using ASCII-8?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. 128  
   B. 256  
   C. 512  
   D. 65536

   answer: B — 256  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. 256.** ASCII-8 uses 8 bits for each character, and 8 bits can make 2⁸ = 256 different codes.

   With n bits you can form 2ⁿ different patterns. Standard ASCII is a 7-bit code, so it has 2⁷ = 128 characters. *ASCII-8* (also called extended or 8-bit ASCII) adds one more bit, which doubles the number to 2⁸ = 256. The first 128 codes are the same as standard ASCII; the extra 128 hold symbols such as accented letters and line-drawing characters.

   **Why the other options are wrong**

   - A. 128 = 2⁷ is the size of standard 7-bit ASCII.
   - C. 512 = 2⁹ would need 9 bits.
   - D. 65536 = 2¹⁶ is the size of a 16-bit code such as UCS-2 Unicode.

   **Remember for the exam**

   | Code | Bits | Characters |
   |---|---|---|
   | BCD (6-bit character code) | 6 | 64 |
   | ASCII | 7 | 128 |
   | ASCII-8 / Extended ASCII | 8 | 256 |
   | EBCDIC (IBM) | 8 | 256 |
   | Unicode (UTF-16 unit) | 16 | 65,536 |

   - "Extended ASCII" has no single official standard; examples are ISO 8859-1 and Windows-1252.

   </details>

53. **Which one of the following is equivalent hexadecimal number of (734)_8?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*  
   A. C1D  
   B. D1C  
   C. 1CD  
   D. 1DC

   answer: D — 1DC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D. 1DC.** 734₈ = 476 in decimal, and 476 = 1DC₁₆.

   The easiest path from octal to hexadecimal goes through binary. Each octal digit becomes 3 bits, then the bits are regrouped into 4-bit groups for hex.

   - Step 1: Octal to binary (3 bits each): 7 = `111`, 3 = `011`, 4 = `100` → `111 011 100`.
   - Step 2: Regroup from the right in fours: `1 1101 1100` → `0001 1101 1100`.
   - Step 3: `0001` = 1, `1101` = D, `1100` = C → **1DC₁₆**.

   Check through decimal: 7×64 + 3×8 + 4 = 448 + 24 + 4 = 476, and 1×256 + 13×16 + 12 = 256 + 208 + 12 = 476.

   **Why the other options are wrong**

   - A. C1D = 3101 and B. D1C = 3356, far too large.
   - C. 1CD = 461; it has the digits of the right answer in the wrong order.

   **Remember for the exam**

   - Octal → binary: 3 bits per digit. Hex → binary: 4 bits per digit.
   - Octal ↔ hex: always go through binary.
   - 8² = 64, 8³ = 512; 16² = 256, 16³ = 4096.

   </details>

54. **A nibble is equal to:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) 4-bits  
   B) 6-bits  
   C) 8-bits  
   D) 16-bits

   answer: A — 4-bits  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 4-bits.** A nibble is a group of 4 bits, which is half of a byte.

   A byte has 8 bits. Splitting it in half gives two nibbles: the *high nibble* (left 4 bits) and the *low nibble* (right 4 bits). The name is a joke on "byte" (bite): a nibble is a small bite.

   **Why the other options are wrong**

   - B) 6 bits is the size of old 6-bit character codes, not a nibble.
   - C) 8 bits is a byte.
   - D) 16 bits is often called a word (on 16-bit machines) or a half-word.

   **Remember for the exam**

   | Unit | Size |
   |---|---|
   | Bit | one binary digit (0 or 1) |
   | Nibble | 4 bits = half a byte |
   | Byte | 8 bits = 2 nibbles |
   | Word | depends on the CPU (16, 32 or 64 bits) |

   - One nibble = one hexadecimal digit, so a byte is written as two hex digits (e.g. 0x5A).
   - One nibble also holds one BCD digit; packed BCD stores two digits per byte.
   - A nibble has 2⁴ = 16 possible values (0 to 15).

   </details>

55. **দশমিক পদ্ধতির সংখ্যা 300_{(10)} কে Hexadecimal এ রূপান্তর করলে কত হবে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) \text{C}3_{(16)}  
   B) 12\text{C}_{(16)}  
   C) \text{C}2_{(16)}  
   D) \text{A}2\text{C}_{(16)}

   answer: B — 12\text{C}_{(16)}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) 12C₍₁₆₎.** 300 = 1×256 + 2×16 + 12, so the hex digits are 1, 2 and C.

   To convert decimal to hexadecimal, divide by 16 again and again and write down the remainders. Then read them from bottom to top. Remainders 10 to 15 are written as A to F.

   | Division | Quotient | Remainder |
   |---|---|---|
   | 300 ÷ 16 | 18 | 12 → C |
   | 18 ÷ 16 | 1 | 2 |
   | 1 ÷ 16 | 0 | 1 |

   Reading from bottom to top: **12C₁₆**.

   Check: 1×256 + 2×16 + 12 = 256 + 32 + 12 = 300.

   **Why the other options are wrong**

   - A) C3 = 12×16 + 3 = 195.
   - C) C2 = 12×16 + 2 = 194.
   - D) A2C = 10×256 + 2×16 + 12 = 2604.

   **Remember for the exam**

   - Decimal → any base b: repeated division by b, read remainders bottom to top.
   - Decimal fraction → base b: repeated multiplication by b, read integer parts top to bottom.
   - Powers of 16: 16, 256, 4096, 65536.
   - 255 = FF₁₆, 256 = 100₁₆.

   </details>

56. **10101111 ও 00110011 এর Bitwise OR এর ফলাফল কত?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) 10111111  
   B) 00100011  
   C) 01010101  
   D) 11111111

   answer: A — 10111111  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 10111111.** Bitwise OR gives 1 in each position where at least one of the two bits is 1.

   *Bitwise OR* compares two numbers bit by bit, in the same position. The result bit is 0 only when both input bits are 0; otherwise it is 1.

   | | b7 | b6 | b5 | b4 | b3 | b2 | b1 | b0 |
   |---|---|---|---|---|---|---|---|---|
   | 10101111 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
   | 00110011 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |
   | **OR** | **1** | **0** | **1** | **1** | **1** | **1** | **1** | **1** |

   Only bit 6 is 0 in both numbers, so the result is `10111111`.

   **Why the other options are wrong**

   - B) `00100011` is the bitwise **AND** of the two numbers.
   - C) `01010101` is not produced by any of the common operations here (the XOR is `10011100`).
   - D) `11111111` would need a 1 in bit 6 of at least one number, but both have 0 there.

   **Remember for the exam**

   | A | B | A AND B | A OR B | A XOR B |
   |---|---|---|---|---|
   | 0 | 0 | 0 | 0 | 0 |
   | 0 | 1 | 0 | 1 | 1 |
   | 1 | 0 | 0 | 1 | 1 |
   | 1 | 1 | 1 | 1 | 0 |

   - AND is 1 only when both bits are 1; OR is 0 only when both bits are 0; XOR is 1 when the bits differ.
   - In C: `&` AND, `|` OR, `^` XOR, `~` NOT.

   </details>

57. **(\text{B12})_{16} + (\text{5CA})_{16} = ?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) (10\text{DC})_{16}  
   (b) (\text{AFDC})_{16}  
   (c) (1\text{FDC})_{16}  
   (d) (\text{E1DC})_{16}

   answer: a — (10\text{DC})_{16}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) (10DC)₁₆.** Adding column by column in base 16 gives B12 + 5CA = 10DC.

   Hex addition works like decimal addition, but a column carries when its sum reaches 16 (not 10). Use A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.

   - Step 1 (right column): 2 + A = 2 + 10 = 12 = **C**, no carry.
   - Step 2 (middle column): 1 + C = 1 + 12 = 13 = **D**, no carry.
   - Step 3 (left column): B + 5 = 11 + 5 = 16 = 10₁₆ → write **0**, carry **1**.
   - Step 4: The carry becomes a new leftmost digit **1**.
   - Result: **10DC₁₆**.

   Check in decimal: B12₁₆ = 2834, 5CA₁₆ = 1482, sum = 4316, and 10DC₁₆ = 4096 + 0 + 208 + 12 = 4316.

   **Why the other options are wrong**

   - (b) AFDC, (c) 1FDC and (d) E1DC have the right last two digits, but the carry from B + 5 is handled wrongly (B + 5 is exactly 16, so it writes 0, not F or another digit).

   **Remember for the exam**

   - In hex, carry when a column sum is 16 or more; write (sum − 16).
   - F + 1 = 10₁₆; FF + 1 = 100₁₆.
   - For a quick check, convert both numbers to decimal, add, and convert back.

   </details>

58. **What is the largest decimal value that can be represented by 12 bits?** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) 1024  
   (b) 2048  
   (c) 2095  
   (d) 4095

   answer: d — 4095  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 4095.** With 12 bits the largest unsigned value is 2¹² − 1 = 4096 − 1 = 4095.

   n bits can make 2ⁿ different patterns. If we count from 0, these patterns stand for 0 up to 2ⁿ − 1. For 12 bits, 2¹² = 4096 patterns, so the values are 0 to 4095. The largest value is the pattern with all bits 1: `1111 1111 1111` = FFF₁₆ = 4095.

   **Why the other options are wrong**

   - (a) 1024 = 2¹⁰; the largest 10-bit value is 1023.
   - (b) 2048 = 2¹¹; the largest 11-bit value is 2047.
   - (c) 2095 is not related to any power of 2.

   **Remember for the exam**

   | Bits | Patterns (2ⁿ) | Largest unsigned | Signed range (2's complement) |
   |---|---|---|---|
   | 4 | 16 | 15 | −8 to +7 |
   | 8 | 256 | 255 | −128 to +127 |
   | 10 | 1024 | 1023 | −512 to +511 |
   | 12 | 4096 | 4095 | −2048 to +2047 |
   | 16 | 65536 | 65535 | −32768 to +32767 |

   - Largest unsigned n-bit value: 2ⁿ − 1 (all bits 1).

   </details>

59. **Number of bits in 'BCD' code used in computing are-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) seven bits  
   B) twelve bits  
   C) eighteen bits  
   D) six bits

   answer: D — six bits  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) six bits.** The BCD *character code* (BCDIC) used in early computers was a 6-bit code, so it could hold 2⁶ = 64 characters.

   The word BCD is used in two ways, and exams ask both:

   - **BCD number code (8421 code):** each decimal digit 0–9 is written in 4 bits. Example: 25 → `0010 0101`.
   - **BCD character code (BCDIC):** an old 6-bit code used by IBM and other early computers. Its 6 bits split into 2 *zone* bits and 4 *digit* bits, and it could hold 64 characters: digits, capital letters and a few symbols. It was later extended to 8-bit EBCDIC.

   Here the question speaks of the BCD code "used in computing" to represent characters, and 4 bits is not among the options, so the intended answer is the 6-bit character code.

   **Why the other options are wrong**

   - A) 7 bits is standard ASCII (128 characters).
   - B) 12 bits is the Hollerith punched-card column, not BCD.
   - C) 18 bits is not a standard character code size.

   **Remember for the exam**

   | Code | Bits | Characters |
   |---|---|---|
   | BCD (digit code) | 4 | 10 digits |
   | BCD / BCDIC (character code) | 6 | 64 |
   | ASCII | 7 | 128 |
   | Extended ASCII / EBCDIC | 8 | 256 |
   | Unicode (UTF-16) | 16 | 65,536 |

   - EBCDIC = Extended Binary Coded Decimal Interchange Code, used on IBM mainframes.

   </details>

60. **What is the binary of (68)_{10}?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*  
   A) 01000100  
   B) 10000100  
   C) 00100100  
   D) 00010100

   answer: A — 01000100  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 01000100.** 68 = 64 + 4, so the bits for 64 and 4 are 1 and all others are 0.

   For an 8-bit binary number the place values are 128, 64, 32, 16, 8, 4, 2, 1. Write the decimal number as a sum of these powers of 2 and put a 1 under each one you used.

   | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
   |---|---|---|---|---|---|---|---|
   | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 |

   So 68₁₀ = `01000100`₂.

   You can also divide by 2 and read the remainders upward: 68 → 34 r0 → 17 r0 → 8 r1 → 4 r0 → 2 r0 → 1 r0 → 0 r1, giving `1000100`.

   **Why the other options are wrong**

   - B) `10000100` = 128 + 4 = 132.
   - C) `00100100` = 32 + 4 = 36.
   - D) `00010100` = 16 + 4 = 20.

   **Remember for the exam**

   - 68 = 44₁₆ = 104₈.
   - Even numbers end in 0 in binary; odd numbers end in 1.
   - Each extra 0 at the right end doubles the value: 17 = `10001`, 34 = `100010`, 68 = `1000100`.

   </details>

61. **1(one) nibble equal to—** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) 1 but  
   B) 2-bit  
   C) 4-bit  
   D) 8-bit

   answer: C — 4-bit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 4-bit.** A nibble is 4 bits, which is half of a byte.

   A byte has 8 bits. Splitting it in half gives two nibbles: the *high nibble* (left 4 bits) and the *low nibble* (right 4 bits).

   **Why the other options are wrong**

   - A) "1 but" is a misprint for 1 bit; a single bit is the smallest unit, not a nibble.
   - B) 2 bits is a quarter of a byte, sometimes called a crumb, not a nibble.
   - D) 8 bits is a byte.

   **Remember for the exam**

   | Unit | Size |
   |---|---|
   | Bit | one binary digit (0 or 1) |
   | Nibble | 4 bits = half a byte |
   | Byte | 8 bits = 2 nibbles |
   | Word | depends on the CPU (16, 32 or 64 bits) |

   - One nibble = one hexadecimal digit, so a byte is written as two hex digits (e.g. 0x5A).
   - One nibble also holds one BCD digit; packed BCD stores two digits per byte.
   - A nibble has 2⁴ = 16 possible values (0 to 15).

   </details>

62. **(2019)_{10} in Binary is ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) 0000011111100010  
   B) 0000001111110011  
   C) 0000001111110010  
   D) 0000011111100011

   answer: D — 0000011111100011  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 0000011111100011.** 2019 = 1024 + 512 + 256 + 128 + 64 + 32 + 2 + 1, which is `11111100011` in binary, padded to 16 bits.

   Write 2019 as a sum of powers of 2, starting with the largest one that fits.

   - Step 1: 2019 − 1024 = 995 (bit 10 = 1)
   - Step 2: 995 − 512 = 483 (bit 9 = 1)
   - Step 3: 483 − 256 = 227 (bit 8 = 1)
   - Step 4: 227 − 128 = 99 (bit 7 = 1)
   - Step 5: 99 − 64 = 35 (bit 6 = 1)
   - Step 6: 35 − 32 = 3 (bit 5 = 1)
   - Step 7: 16, 8 and 4 do not fit (bits 4, 3, 2 = 0)
   - Step 8: 3 − 2 = 1, 1 − 1 = 0 (bits 1 and 0 = 1)

   Result: `111 1110 0011` → 16 bits: `0000 0111 1110 0011` = 7E3₁₆.

   **Why the other options are wrong**

   - A) `0000011111100010` = 2018 (it ends in 0, so it is even, but 2019 is odd).
   - B) `0000001111110011` = 1011.
   - C) `0000001111110010` = 1010.

   **Remember for the exam**

   - An odd number always ends in 1 in binary, so A and C are out at once.
   - 2¹⁰ = 1024 and 2¹¹ = 2048, so 2019 needs 11 bits.
   - 2047 = `11111111111` (eleven 1s); 2019 = 2047 − 28.

   </details>

63. **(11100010)_2 has a decimal value of ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) 252  
   B) 225  
   C) 226  
   D) 220

   answer: C — 226  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 226.** The 1 bits of 11100010 sit at the places 128, 64, 32 and 2, and 128 + 64 + 32 + 2 = 226.

   To change binary to decimal, multiply each bit by its place value (a power of 2) and add.

   | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
   |---|---|---|---|---|---|---|---|
   | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 |

   128 + 64 + 32 + 2 = **226**.

   **Why the other options are wrong**

   - A) 252 = `11111100`.
   - B) 225 = `11100001` (odd, so it would end in 1).
   - D) 220 = `11011100`.

   **Remember for the exam**

   - 11100010₂ = E2₁₆ (group as `1110 0010`).
   - The number ends in 0, so it is even; that alone removes 225.
   - `11100000` = 224 is a common subnet-mask byte (/27); adding the bit for 2 gives 226.

   </details>

64. **For some base r, the digits which are allowed in its representation are?** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   A) Digit from 1 to r  
   B) Digit from 0 to r-1  
   C) Digit from 1 to r-1  
   D) Digit form 0 to r

   answer: B — Digit from 0 to r-1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Digit from 0 to r-1.** A base-r number system has exactly r different digits, and counting starts at 0, so the largest digit is r-1.

   The **base** (also called the *radix*) of a number system is the number of different symbols it uses. Counting always starts from 0. So with r symbols, the digits are 0, 1, 2, ... up to r-1. When you add 1 to the biggest digit (r-1), you cannot write a new single digit; instead you write `10`, which means "one group of r". That is why the digit r itself never appears.

   - **A) 1 to r** — wrong. It leaves out 0 and includes r, which is not a valid digit.
   - **C) 1 to r-1** — wrong. It leaves out 0, but every positional system needs 0.
   - **D) 0 to r** — wrong. That is r+1 symbols, one too many.

   **Remember for the exam**

   | System | Base (r) | Allowed digits | Largest digit |
   |---|---|---|---|
   | Binary | 2 | 0, 1 | 1 |
   | Octal | 8 | 0 to 7 | 7 |
   | Decimal | 10 | 0 to 9 | 9 |
   | Hexadecimal | 16 | 0 to 9, A to F | F (= 15) |

   - In base r, the number written `10` always equals r.
   - A number like `(128)_8` is invalid, because 8 is not a digit in base 8.

   </details>

65. **How many 1's will there be in the binary representation of the following expression (assume a 16-bit number)? 12 + 64 + 128 + 256 + 1024** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   (a) 10  
   (b) 8  
   (c) 6  
   (d) 9

   answer: c — 6  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 6.** The sum is 1484, and 1484 in binary is `0000 0101 1100 1100`, which has six 1s.

   The trick is that each number in the sum uses different bit positions, so adding them never makes a carry. You can just count the 1s of each term:

   | Term | Binary place values | Number of 1s |
   |---|---|---|
   | 12 | 8 + 4 (bits 3 and 2) | 2 |
   | 64 | bit 6 | 1 |
   | 128 | bit 7 | 1 |
   | 256 | bit 8 | 1 |
   | 1024 | bit 10 | 1 |
   | **Total** | 12 + 64 + 128 + 256 + 1024 = 1484 | **6** |

   Check: 1484 = 1024 + 256 + 128 + 64 + 8 + 4, which gives `10111001100` (11 bits). Padded to 16 bits: `0000 0101 1100 1100`. Count the 1s: 2 + 2 + 2 = 6.

   - **(a) 10, (b) 8, (d) 9** — wrong. These would need more set bits than the terms provide; with no carries the count is exactly 6.

   **Remember for the exam**

   - A power of two, $2^k$, has exactly one 1 in binary (at bit k).
   - When terms use different bits, the 1s simply add up. If two terms share a bit, a carry happens and the count can drop.
   - Quick powers: $2^8 = 256$, $2^{10} = 1024$, $2^{16} = 65536$.

   </details>

66. **2019 in Binary is---------** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 229], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) 0000011111100010  
   (b) 0000001111110011  
   (c) 0000001111110010  
   (d) 0000011111100011

   answer: d — 0000011111100011  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 0000011111100011.** 2019 in binary is `11111100011`; written as 16 bits it becomes `0000011111100011`.

   To convert a decimal number to binary, take the largest power of 2 that fits, subtract it, and repeat:

   ```text
   2019 = 1024 + 512 + 256 + 128 + 64 + 32 + 2 + 1
   bit:   10    9     8     7     6    5    1   0
   ```

   Bits 10 to 5 are 1, bits 4 to 2 are 0, and bits 1 and 0 are 1. That gives `111 1110 0011` = `0000 0111 1110 0011` in 16 bits. In hex this is `7E3` (7×256 + 14×16 + 3 = 2019).

   - **(a) 0000011111100010** — wrong. This is 2018; the last bit is 0, so it is even, but 2019 is odd.
   - **(b) 0000001111110011** — wrong. This equals 1011.
   - **(c) 0000001111110010** — wrong. This equals 1010.

   **Remember for the exam**

   - An odd number always ends in 1 in binary; an even number ends in 0. This alone removes (a) and (c).
   - Grouping the bits in 4s gives hex directly: `0111 1110 0011` = `7E3`.
   - Useful anchor: 2048 = $2^{11}$, so 2019 = 2047 - 28, i.e. eleven 1s minus `11100` (28).

   </details>

67. **11100010 has a decimal value of--------** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 229], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) 252  
   (b) 225  
   (c) 226  
   (d) 220

   answer: c — 226  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 226.** Add the place values of the 1 bits: 128 + 64 + 32 + 2 = 226.

   Each bit position in a binary number has a weight that is a power of 2. The rightmost bit is $2^0 = 1$, the next is 2, then 4, 8 and so on.

   | Bit | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 |
   |---|---|---|---|---|---|---|---|---|
   | Weight | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

   Only the weights under a 1 are added: 128 + 64 + 32 + 2 = **226**.

   - **(a) 252** — wrong. That is `11111100`.
   - **(b) 225** — wrong. That is `11100001`; it is odd, but our number ends in 0, so it must be even.
   - **(d) 220** — wrong. That is `11011100`.

   **Remember for the exam**

   - Hex shortcut: `1110 0010` = `E2` = 14×16 + 2 = 226.
   - The largest 8-bit value is `11111111` = 255; the range of an unsigned byte is 0 to 255.

   </details>

68. **The Ex-OR of this string 01010101 with 11111111 is ________.** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   A) 10101010  
   B) 00110100  
   C) 01010101  
   D) 10101001

   answer: A — 10101010  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 10101010.** XOR with 1 flips a bit, so XOR with all 1s flips every bit: `01010101` becomes `10101010`.

   **XOR** (exclusive OR) gives 1 when its two input bits are different and 0 when they are the same. So:

   - $x \oplus 1 = \bar{x}$ (the bit is flipped)
   - $x \oplus 0 = x$ (the bit stays the same)

   Bit by bit:

   ```text
     01010101
   ⊕ 11111111
     --------
     10101010
   ```

   This is the same as the **1's complement** (NOT) of the first string.

   - **B) 00110100** — wrong. It does not match any bitwise result here.
   - **C) 01010101** — wrong. That would be the result of XOR with all 0s.
   - **D) 10101001** — wrong. Only the last two bits differ from the true answer, so it is a careless slip.

   **Remember for the exam**

   | Rule | Meaning |
   |---|---|
   | $A \oplus 0 = A$ | XOR with 0 keeps the bit |
   | $A \oplus 1 = \bar{A}$ | XOR with 1 flips the bit (used as a controlled inverter) |
   | $A \oplus A = 0$ | a value XORed with itself is 0 |
   | $A \oplus \bar{A} = 1$ | a value XORed with its complement is 1 |

   </details>

69. **How many numerical bits of ASCII -8 codes?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) 2  
   B) 4  
   C) 8  
   D) 16

   answer: B — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) 4.** An ASCII-8 code is 8 bits long, but it is split into **4 zone bits** and **4 numeric (digit) bits**. The question asks only for the numeric bits.

   Older textbooks describe character codes such as BCD, EBCDIC and ASCII as having two parts:

   - **Numeric bits** — the rightmost bits, weighted 8-4-2-1. They hold the digit part of the character.
   - **Zone bits** — the bits to the left. They tell what group the character belongs to (digit, letter, symbol).

   In an 8-bit code like ASCII-8 or EBCDIC, the 8 bits are 4 zone bits + 4 numeric bits. For example, the digits 0 to 9 have the zone `0011` in ASCII and `1111` in EBCDIC, while the numeric part is the digit itself in 8-4-2-1 form.

   - **A) 2** — wrong. 2 is the number of zone bits in 6-bit BCD, not the numeric bits.
   - **C) 8** — wrong. 8 is the *total* length of an ASCII-8 code, not its numeric part.
   - **D) 16** — wrong. 16 bits is the original Unicode code size.

   **Remember for the exam**

   | Code | Total bits | Zone bits | Numeric bits | Characters |
   |---|---|---|---|---|
   | BCD (6-bit) | 6 | 2 | 4 | 64 |
   | ASCII-7 | 7 | 3 | 4 | 128 |
   | ASCII-8 | 8 | 4 | 4 | 256 |
   | EBCDIC | 8 | 4 | 4 | 256 |

   </details>

70. **How many bits in Unicode?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) 4  
   B) 8  
   C) 16  
   D) 32

   answer: C — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 16.** Classic Unicode (version 1.0) was designed as a 16-bit code, and that is the answer exam books expect.

   **Unicode** is a character set that gives a unique number (a *code point*) to every character of every writing system, including Bangla. The first version, released in 1991, used 16 bits per character, which allows $2^{16} = 65{,}536$ characters. That is why it is often called "16-bit Unicode" in textbooks.

   Strictly speaking, Unicode later grew beyond 16 bits. Today the code points run from U+0000 to U+10FFFF, which needs 21 bits, and they are stored using encodings such as UTF-8, UTF-16 or UTF-32. But the standard MCQ answer for "how many bits in Unicode" is 16.

   - **A) 4** — wrong. 4 bits can hold only 16 symbols.
   - **B) 8** — wrong. 8 bits is extended ASCII (256 characters).
   - **D) 32** — not the expected answer. 32 bits is the size of one UTF-32 code unit, not the classic size of Unicode.

   **Remember for the exam**

   | Code | Bits | Characters |
   |---|---|---|
   | ASCII | 7 | 128 |
   | Extended ASCII / ASCII-8 | 8 | 256 |
   | EBCDIC | 8 | 256 (IBM mainframes) |
   | Unicode (original) | 16 | 65,536 |

   - UTF-8 uses 1 to 4 bytes per character; UTF-16 uses 2 or 4 bytes; UTF-32 always uses 4 bytes.

   </details>

71. **On which number system computer does not work?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*  
   A) Binary  
   B) Decimal  
   C) Octal  
   D) Hexadecimal

   answer: B — Decimal  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Decimal.** A computer's circuits work only in binary. It never stores or processes numbers in decimal internally; decimal is used only for human input and output.

   A digital circuit has two stable states: ON (high voltage) and OFF (low voltage). These are written as 1 and 0, so the computer's "native" number system is **binary** (base 2). Octal (base 8) and hexadecimal (base 16) are closely tied to binary because 8 = $2^3$ and 16 = $2^4$. One octal digit is exactly 3 bits and one hex digit is exactly 4 bits, so programmers use them as short ways to write binary. Decimal (base 10) has no such link, because 10 is not a power of 2, so the computer must convert decimal numbers to binary before it can use them.

   - **A) Binary** — wrong choice here. Binary is exactly what the computer works on.
   - **C) Octal** and **D) Hexadecimal** — wrong choices here. They map directly onto groups of binary bits, so they are treated as forms of binary.

   **Remember for the exam**

   | System | Base | Bits per digit | Link to binary |
   |---|---|---|---|
   | Binary | 2 | 1 | native |
   | Octal | 8 | 3 | direct grouping |
   | Hexadecimal | 16 | 4 | direct grouping |
   | Decimal | 10 | — | needs conversion (BCD uses 4 bits per digit) |

   </details>

72. **On which number system does computer work?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   (a) Binary  
   (b) Decimal  
   (c) Octal  
   (d) Hexadecimal

   answer: a — Binary  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Binary.** A computer is built from switches that have only two states, ON and OFF, written as 1 and 0. So it works in the **binary** (base 2) number system.

   Inside a computer, transistors act as tiny switches. A switch is either on (high voltage) or off (low voltage). Two states fit perfectly with binary, which uses only two digits, 0 and 1. Every number, letter, picture and instruction is finally stored as a pattern of these bits. Two-state circuits are also simple and reliable, because it is easy to tell "high" from "low" even with some electrical noise.

   - **(b) Decimal** — wrong. Decimal is used by humans; the computer converts it to binary.
   - **(c) Octal** — wrong. Octal is only a short way for people to write binary (3 bits per digit).
   - **(d) Hexadecimal** — wrong. Hex is also a short way to write binary (4 bits per digit), used for memory addresses and colour codes.

   **Remember for the exam**

   - 1 bit = one binary digit; 4 bits = 1 nibble; 8 bits = 1 byte.
   - 1 octal digit = 3 bits; 1 hex digit = 4 bits.
   - Binary was made practical for computers through Boolean algebra (George Boole) and Claude Shannon's switching-circuit work.

   </details>

73. **What is the Hexadecimal form of (2016)_{10}?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052], [nipu bhai mcq 228]*  
   A) 5A0  
   B) 7A0  
   C) 5E0  
   D) 7E0

   answer: D — 7E0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 7E0.** 2016 = 7×256 + 14×16 + 0×1, and 14 is written as E in hexadecimal, so $(2016)_{10} = (7E0)_{16}$.

   To convert decimal to hexadecimal, divide by 16 again and again and keep the remainders. Read the remainders from bottom to top.

   ```text
   2016 ÷ 16 = 126  remainder 0
    126 ÷ 16 =   7  remainder 14 (E)
      7 ÷ 16 =   0  remainder 7
   Read upward: 7 E 0
   ```

   Check: 7×256 = 1792, 14×16 = 224, and 1792 + 224 + 0 = 2016.

   - **A) 5A0** — wrong. 5A0 = 1440.
   - **B) 7A0** — wrong. 7A0 = 1952.
   - **C) 5E0** — wrong. 5E0 = 1504.

   **Remember for the exam**

   | Hex digit | A | B | C | D | E | F |
   |---|---|---|---|---|---|---|
   | Decimal | 10 | 11 | 12 | 13 | 14 | 15 |

   - Hex place values: 1, 16, 256, 4096.
   - Shortcut via binary: 2016 = `111 1110 0000`, and grouping in 4s gives `7 E 0`.

   </details>

74. **When we subtract 3 from 2, the answer is-** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1053]*  
   A) 0001  
   B) 1101  
   C) 0101  
   D) 1001

   answer: D — 1001  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 1001.** 2 - 3 = -1. In 4-bit **sign-magnitude** form, -1 is a sign bit of 1 followed by the magnitude `001`, which is `1001`.

   In **sign-magnitude** representation, the leftmost bit is the sign (0 = positive, 1 = negative) and the other bits hold the size (magnitude) of the number. So:

   - +1 = `0 001` = `0001`
   - -1 = `1 001` = `1001`

   The question does not say which signed form to use, but only option D is a valid way to write -1. In the other common forms, -1 would be `1110` (1's complement) or `1111` (2's complement), and neither is offered.

   ![Sign-magnitude representation showing +0 and -0, where the leftmost bit is the sign bit and the remaining bits hold the magnitude](images/dld-sign-magnitude-two-zeros.png)
   *Figure: Sign-magnitude form uses the leftmost bit as the sign. Source: GeeksforGeeks.*

   - **A) 0001** — wrong. That is +1, but the answer is negative.
   - **B) 1101** — wrong. That is -5 in sign-magnitude or -3 in 2's complement.
   - **C) 0101** — wrong. That is +5.

   **Remember for the exam**

   | Form | -1 in 4 bits | Range in 4 bits | Two zeros? |
   |---|---|---|---|
   | Sign-magnitude | `1001` | -7 to +7 | yes (+0, -0) |
   | 1's complement | `1110` | -7 to +7 | yes |
   | 2's complement | `1111` | -8 to +7 | no |

   - Computers actually subtract using 2's complement: 2 - 3 = `0010` + `1101` = `1111` = -1.

   </details>

75. **(111111110)$_2$ = ?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 228], [Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) 256  
   (b) 511  
   (c) 510  
   (d) 512

   answer: c — 510  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 510.** The bits are eight 1s followed by one 0, so the value is 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 = 510.

   Multiply each bit by its place value (a power of 2) and add:

   $= 1(2^8) + 1(2^7) + 1(2^6) + 1(2^5) + 1(2^4) + 1(2^3) + 1(2^2) + 1(2^1) + 0(2^0)$

   $= 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 + 0 = 510$

   A faster way: nine 1s (`111111111`) equal $2^9 - 1 = 511$. Our number has 0 in the last place instead of 1, so it is 511 - 1 = **510**. Another view: `111111110` is `11111111` (255) shifted left by one place, and a left shift doubles the value: 255 × 2 = 510.

   - **(a) 256** — wrong. 256 is `100000000` (a single 1).
   - **(b) 511** — wrong. That needs the last bit to be 1.
   - **(d) 512** — wrong. 512 is `1000000000`, a 10-bit number.

   **Remember for the exam**

   - n ones in a row = $2^n - 1$ (e.g. 8 ones = 255, 10 ones = 1023).
   - Shifting left by one place multiplies by 2; shifting right divides by 2.
   - An even number ends in 0 in binary.

   </details>

76. **What is the hexadecimal value of 1111011011$_2$** *[49th Special BCS nipu bhai mcq 228], [49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) 3BD  
   (b) 3DB  
   (c) 3CB  
   (d) 3DA

   answer: b — 3DB  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3DB.** Group the bits in 4s from the right: `0011 1101 1011` = 3, D (13), B (11).

   One hexadecimal digit stands for exactly 4 bits, because $16 = 2^4$. So converting binary to hex is just grouping:

   ```text
   Binary:   1111011011
   Pad left: 0011 1101 1011
   Value:       3   13   11
   Hex:         3    D    B
   ```

   Always group from the **right-hand side**, and add zeros on the left of the last group if needed. Check: 3×256 + 13×16 + 11 = 768 + 208 + 11 = 987, and `1111011011` is also 987.

   - **(a) 3BD** — wrong. The last two hex digits are swapped.
   - **(c) 3CB** — wrong. The middle group `1101` is 13 (D), not 12 (C).
   - **(d) 3DA** — wrong. The last group `1011` is 11 (B), not 10 (A).

   **Remember for the exam**

   | Binary | Hex | Binary | Hex |
   |---|---|---|---|
   | 1010 | A | 1101 | D |
   | 1011 | B | 1110 | E |
   | 1100 | C | 1111 | F |

   - Binary to octal: group in 3s instead. Here `001 111 011 011` = 1733 in octal.
   - Grouping from the left instead of the right is the most common mistake.

   </details>

## Logic Gates & Universal Gates (25)

1. **Which of the following pairs of logic gates are widely classified as "Universal Gates" because they can replace any other logic gate?** *[Officer (IT) 2026 nipu bhai mcq 211], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805]*  
   (a) AND and OR  
   (b) NAND and NOR  
   (c) XOR and XNOR  
   (d) NOT and NAND

   answer: b — NAND and NOR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) NAND and NOR.** Each of these gates, used alone, can build NOT, AND and OR, and therefore any digital circuit. That is why they are called **universal gates**.

   A **universal gate** is a gate that can make every other gate without help from any other gate type. Every Boolean function can be written using AND, OR and NOT. So if one gate type can make those three, it can make anything.

   - **NAND** = NOT of AND, output $\overline{A \cdot B}$. Tie its two inputs together and you get NOT.
   - **NOR** = NOT of OR, output $\overline{A + B}$. Tie its inputs together and you also get NOT.

   Factories like them because a whole chip can be built from one cheap, simple gate type.

   ![Symbols, Boolean functions and truth tables of AND, OR, NOT, buffer, NAND, NOR, XOR and XNOR gates](images/dld-logic-gates-symbols-truth-tables.webp)
   *Figure: Basic and derived logic gates with their truth tables. Source: GeeksforGeeks.*

   - **(a) AND and OR** — wrong. They cannot make NOT, so they are not universal.
   - **(c) XOR and XNOR** — wrong. They cannot make AND or OR by themselves.
   - **(d) NOT and NAND** — wrong as a pair. NAND is universal, but NOT is not; NOT alone cannot make AND or OR.

   **Remember for the exam**

   | Gate to build | NAND gates needed | NOR gates needed |
   |---|---|---|
   | NOT | 1 | 1 |
   | AND | 2 | 3 |
   | OR | 3 | 2 |
   | XOR | 4 | 5 |
   | XNOR | 5 | 4 |

   </details>

2. **What is the result of the logic operation: (1 AND O) OR (1 AND 1)?** *[Officer (IT) 2026 nipu bhai mcq 225], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) 0  
   (b) 1  
   (c) Null  
   (d) -1

   answer: b — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 1.** (1 AND 0) = 0 and (1 AND 1) = 1, so 0 OR 1 = 1.

   Work from the inside out, just as with brackets in ordinary arithmetic:

   ```text
   Step 1: 1 AND 0 = 0   (AND is 1 only when both inputs are 1)
   Step 2: 1 AND 1 = 1
   Step 3: 0 OR 1  = 1   (OR is 1 when at least one input is 1)
   ```

   In Boolean algebra this is $1\cdot0 + 1\cdot1 = 0 + 1 = 1$. Here "+" means OR and "·" means AND, not ordinary addition and multiplication.

   - **(a) 0** — wrong. OR gives 0 only when both inputs are 0, but the second bracket is 1.
   - **(c) Null** — wrong. Boolean logic has only two values, 0 and 1; there is no null.
   - **(d) -1** — wrong. Negative numbers do not exist in Boolean values.

   **Remember for the exam**

   - Order of operations: NOT first, then AND, then OR (like minus sign, multiply, add).
   - AND: $A\cdot0 = 0$, $A\cdot1 = A$.
   - OR: $A + 1 = 1$, $A + 0 = A$.
   - The question writes "O" (letter) for "0" (zero); read it as zero.

   </details>

3. **What is a "Logic Gate" that outputs 1 only if the inputs are diferent (e.g, 1 and 0)** *[Officer (IT) 2026 nipu bhai mcq 226], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) AND  
   (b) OR  
   (c) XOR  
   (d) NAND

   answer: c — XOR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) XOR.** The XOR (exclusive OR) gate outputs 1 only when its two inputs are different, and 0 when they are the same.

   XOR means "one or the other, but not both". Its Boolean expression is $X = \bar{A}B + A\bar{B}$, written in short as $A \oplus B$. It works like a "difference detector": it says 1 whenever the inputs disagree.

   ![XOR gate symbol with inputs A and B and its truth table, output A'B + AB'](images/dld-xor-gate-symbol-truth-table.webp)
   *Figure: XOR gate symbol and truth table. Source: GeeksforGeeks.*

   - **(a) AND** — wrong. AND gives 1 only when both inputs are 1 (the same), not when they differ.
   - **(b) OR** — wrong. OR gives 1 for differing inputs, but also for 1,1, so it is not "only if different".
   - **(d) NAND** — wrong. NAND gives 1 for 0,0 too, where the inputs are the same.

   **Remember for the exam**

   | Gate | Output is 1 when... | Other name |
   |---|---|---|
   | XOR | inputs are different | anti-coincidence gate, odd-parity detector |
   | XNOR | inputs are the same | coincidence gate, equality detector |

   - XOR is used in half adders (sum bit), parity generators and comparators.
   - A half adder: Sum = $A \oplus B$, Carry = $A \cdot B$.

   </details>

4. **____ gate is known as "Anticoincidence".** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) NOR  
   (b) XNOR  
   (c) XOR  
   (d) OR

   answer: c — XOR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) XOR.** The XOR gate is called the **anti-coincidence** gate because its output is 1 only when the inputs do *not* coincide (are not equal).

   "Coincide" means "match" or "happen together". For a 2-input XOR:

   | A | B | XOR | XNOR |
   |---|---|---|---|
   | 0 | 0 | 0 | 1 |
   | 0 | 1 | 1 | 0 |
   | 1 | 0 | 1 | 0 |
   | 1 | 1 | 0 | 1 |

   XOR gives 1 for the non-matching rows, so it detects "anti-coincidence". XNOR gives 1 for the matching rows, so it is the **coincidence** gate (also called the equivalence gate).

   - **(a) NOR** — wrong. NOR is 1 only when all inputs are 0; it is a universal gate, not the anti-coincidence gate.
   - **(b) XNOR** — wrong. XNOR is the opposite: the coincidence (equality) gate.
   - **(d) OR** — wrong. OR is 1 for 1,1 as well, where the inputs match.

   **Remember for the exam**

   - XOR = anti-coincidence = inequality detector = odd-parity function.
   - XNOR = coincidence = equivalence = equality detector = even-parity function.
   - XNOR = NOT of XOR: $\overline{A \oplus B} = AB + \bar{A}\bar{B}$.

   </details>

5. **Which one is a Universal logic gate?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) NAND  
   (b) AND  
   (c) OR  
   (d) NOT

   answer: a — NAND  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) NAND.** NAND is a **universal gate**: AND, OR and NOT can all be built using NAND gates only, so any digital circuit can be made from NAND alone.

   NAND means NOT-AND. Its output is $\overline{A \cdot B}$, which is 0 only when all inputs are 1. Using only NAND gates:

   - **NOT:** tie both inputs together: $\overline{A \cdot A} = \bar{A}$ (1 gate).
   - **AND:** a NAND followed by a NAND-inverter (2 gates).
   - **OR:** invert each input with a NAND, then NAND them: $\overline{\bar{A}\cdot\bar{B}} = A + B$ (3 gates, by De Morgan's law).

   ![OR gate made from three NAND gates: two NANDs invert A and B, and a third NAND gives (A'.B')' = A + B](images/dld-or-gate-using-nand.png)
   *Figure: OR gate built from NAND gates only. Source: GeeksforGeeks.*

   - **(b) AND** — wrong. AND cannot produce an inverted (NOT) output.
   - **(c) OR** — wrong. OR also cannot produce NOT.
   - **(d) NOT** — wrong. NOT has only one input, so it cannot combine signals into AND or OR.

   **Remember for the exam**

   - The only two universal gates are **NAND** and **NOR**.
   - AND, OR, NOT are the *basic* gates; XOR and XNOR are *derived* (special) gates.
   - De Morgan: $\overline{AB} = \bar{A} + \bar{B}$ and $\overline{A+B} = \bar{A}\bar{B}$ — these laws are why NAND and NOR are universal.

   </details>

6. **What is the lowest number of NAND gates required to make in inverter?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1.** Join both inputs of a single NAND gate together. The output is $\overline{A \cdot A} = \bar{A}$, which is a NOT gate (inverter).

   An **inverter** (NOT gate) flips its input: 0 becomes 1 and 1 becomes 0. A 2-input NAND gives 0 only when both inputs are 1. If both inputs carry the same signal A:

   | A | Inputs (A, A) | NAND output |
   |---|---|---|
   | 0 | 0, 0 | 1 |
   | 1 | 1, 1 | 0 |

   That is exactly the NOT truth table, using just **one** gate. (Another way: tie one input to logic 1, because $\overline{A \cdot 1} = \bar{A}$.)

   - **(b) 2** — wrong. Two NAND gates are needed for an AND gate, not for an inverter.
   - **(c) 3** — wrong. Three NAND gates are needed for an OR gate.
   - **(d) 4** — wrong. Four NAND gates are needed for an XOR gate.

   **Remember for the exam**

   | Gate | Min. NAND gates | Min. NOR gates |
   |---|---|---|
   | NOT | 1 | 1 |
   | AND | 2 | 3 |
   | OR | 3 | 2 |
   | NOR | 4 | 1 |
   | NAND | 1 | 4 |
   | XOR | 4 | 5 |
   | XNOR | 5 | 4 |

   </details>

7. **What is the lowest number of NAND gates required to make an inverter?[ একটি ইনভার্টার (NOT Gate) তৈরি করতে সর্বনিম্ন কয়টি NAND গেট প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 505]]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1.** Joining both inputs of a single NAND gate together gives $Y = (A \cdot A)' = A'$, which is an inverter (NOT gate).

   A *NAND gate* is an AND gate followed by a NOT: output is 0 only when all inputs are 1. If the same signal A is fed to both inputs:
   - A = 0 → NAND(0, 0) = 1
   - A = 1 → NAND(1, 1) = 0

   That is exactly the NOT truth table, so one NAND gate is enough. (Another way: tie one input permanently to logic 1; then $(A \cdot 1)' = A'$.)

   Why the others are wrong:
   - **(b) 2:** two NAND gates in series give back A (NOT of NOT), or form an AND gate.
   - **(c) 3:** three NAND gates are needed for an OR gate.
   - **(d) 4:** four NAND gates are needed for an XOR gate.

   **Remember for the exam**

   | Gate to build | NAND gates needed | NOR gates needed |
   |---|---|---|
   | NOT | 1 | 1 |
   | AND | 2 | 3 |
   | OR | 3 | 2 |
   | NOR | 4 | 1 |
   | NAND | 1 | 4 |
   | XOR | 4 | 5 |
   | XNOR | 5 | 4 |

   - NAND and NOR are called *universal gates* because any logic circuit can be built using only one of them.

   </details>

8. **৩ ইনপুট বিশিষ্ট NAND গেট এর একটি ইনপুট ০ হলে আউটপুট কত?** *[Bankers' Selection Committee Secretariat Post: Senior Office (ICT); Date: 17 May, 2024 Exam Taker: ANZA; Post: 156, MCQ [compact it 404]]*  
   ক. ০  
   খ. ১  
   গ. ৩  
   ঘ. কোনটিই নয়

   answer: খ — ১  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 1.** A NAND gate gives 0 only when **all** its inputs are 1. If even one input is 0, the output is 1.

   **NAND** means NOT-AND. It first does AND and then inverts the result. For three inputs, $Y = \overline{A \cdot B \cdot C}$. If one input is 0, the AND part becomes 0 (because anything × 0 = 0), and inverting 0 gives **1**. The other two inputs do not matter.

   | A | B | C | A·B·C | Y = NAND |
   |---|---|---|---|---|
   | 0 | x | x | 0 | 1 |
   | 1 | 1 | 1 | 1 | 0 |

   (x = 0 or 1, "don't care".)

   **Why the other options are wrong**

   - (ক) 0 — needs all three inputs to be 1.
   - (গ) 3 — a logic gate output can only be 0 or 1.
   - (ঘ) none of these — (খ) is correct.

   **Remember for the exam**

   | Gate | Output is 1 when… | Output is 0 when… |
   |---|---|---|
   | AND | all inputs 1 | any input 0 |
   | OR | any input 1 | all inputs 0 |
   | NAND | any input 0 | all inputs 1 |
   | NOR | all inputs 0 | any input 1 |
   | XOR | odd number of 1s | even number of 1s |

   - NAND and NOR are **universal gates**: any circuit can be built using only one of them.
   - A NAND with its inputs tied together works as a NOT gate.

   </details>

9. **3 ইনপুট বিশিষ্ট NAND গেট এর একটি ইনপুট 0 হলে আউটপুট কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. 0  
   খ. 3  
   গ. 1  
   ঘ. কোনোটিই নয়

   answer: গ — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 1.** A NAND gate gives 0 only when **all** of its inputs are 1. If even one input is 0, the output is 1, no matter how many inputs the gate has.

   A 3-input NAND computes $Y = \overline{A \cdot B \cdot C}$. If any input is 0, then $A \cdot B \cdot C = 0$ (AND with 0 is always 0). The NOT of 0 is 1, so $Y = 1$. The value of the other two inputs does not matter.

   | A | B | C | A·B·C | NAND |
   |---|---|---|---|---|
   | 0 | x | x | 0 | 1 |
   | 1 | 1 | 1 | 1 | 0 |

   (x means "either 0 or 1".)

   - **(ক) 0** — wrong. A NAND output is 0 only when all three inputs are 1.
   - **(খ) 3** — wrong. A logic gate output is only 0 or 1; 3 is not a valid logic level.
   - **(ঘ) None of these** — wrong, because 1 is correct.

   **Remember for the exam**

   | Gate | One input fixes the output... |
   |---|---|
   | AND | any input 0 → output 0 |
   | NAND | any input 0 → output 1 |
   | OR | any input 1 → output 1 |
   | NOR | any input 1 → output 0 |

   - The input value that fixes the output is called the gate's *controlling value*: 0 for AND/NAND, 1 for OR/NOR.

   </details>

10. **Universal logic gate is:** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) NAND, XOR  
   (b) NOR, XOR  
   (c) NOR, OR  
   (d) NAND, NOR

   answer: d — NAND, NOR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) NAND, NOR.** NAND and NOR are the only two universal gates. Each one alone can build NOT, AND and OR, and so any logic circuit.

   A **universal gate** is one that can make all other gates without using any other gate type. Both NAND and NOR have an inverting output, which lets them build NOT (by tying inputs together). With NOT available, De Morgan's laws let them build AND and OR too:

   - From NAND: $\overline{\bar{A}\cdot\bar{B}} = A + B$ (OR).
   - From NOR: $\overline{\bar{A}+\bar{B}} = A \cdot B$ (AND).

   - **(a) NAND, XOR** — wrong. NAND is universal, but XOR is not; XOR alone cannot make AND or OR.
   - **(b) NOR, XOR** — wrong. XOR is not universal.
   - **(c) NOR, OR** — wrong. OR is not universal because it cannot produce NOT.

   **Remember for the exam**

   - Basic gates: AND, OR, NOT. Universal gates: NAND, NOR. Exclusive (special) gates: XOR, XNOR.
   - NAND = "negative-OR" ($\overline{AB} = \bar{A}+\bar{B}$); NOR = "negative-AND" ($\overline{A+B} = \bar{A}\bar{B}$).
   - Most TTL ICs are built around NAND (e.g. 7400 is a quad 2-input NAND); 7402 is a quad 2-input NOR.

   </details>

11. **The logic gate that will have a Low output then any one of its inputs is High is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) NAND gate  
   (খ) AND gate  
   (গ) NOR gate  
   (ঘ) OR gate

   answer: গ — NOR gate  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) NOR gate.** A NOR gate's output is HIGH only when every input is LOW. So if any one input goes HIGH, the output goes LOW.

   NOR means NOT-OR: $Y = \overline{A + B}$. An OR gate becomes 1 as soon as any input is 1. NOR inverts that, so as soon as any input is 1 (HIGH), the NOR output is 0 (LOW).

   | A | B | OR | NOR |
   |---|---|---|---|
   | 0 | 0 | 0 | **1** |
   | 0 | 1 | 1 | 0 |
   | 1 | 0 | 1 | 0 |
   | 1 | 1 | 1 | 0 |

   - **(ক) NAND gate** — wrong. NAND goes LOW only when *all* inputs are HIGH; one HIGH input is not enough.
   - **(খ) AND gate** — wrong. AND gives HIGH (not LOW) when all inputs are HIGH; one HIGH input does not force a LOW.
   - **(ঘ) OR gate** — wrong. OR does the opposite: any HIGH input makes the output HIGH.

   **Remember for the exam**

   | Gate | Output HIGH when | Output LOW when |
   |---|---|---|
   | AND | all inputs HIGH | any input LOW |
   | OR | any input HIGH | all inputs LOW |
   | NAND | any input LOW | all inputs HIGH |
   | NOR | all inputs LOW | any input HIGH |

   </details>

12. **Which one of the following is correct logic operation?** *[BDCCL 2022 nipu bhai mcq 229]*  
   (a) A + A = 1  
   (b) AA = 0  
   (c) A + 1 = 1  
   (d) A + 1 = 0

   answer: c — A + 1 = 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) A + 1 = 1.** In Boolean algebra "+" means OR, and OR with 1 is always 1, whatever A is.

   Boolean variables can be only 0 or 1. Check A + 1 for both values:

   - If A = 0: 0 + 1 = 1
   - If A = 1: 1 + 1 = 1 (in OR, 1 OR 1 is 1, not 2)

   So A + 1 = 1 is always true. This is called the **null law** (or dominance law) for OR.

   - **(a) A + A = 1** — wrong. The **idempotent law** says A + A = A. (A + $\bar{A}$ = 1 is the true rule.)
   - **(b) AA = 0** — wrong. The idempotent law says A·A = A. (A·$\bar{A}$ = 0 is the true rule.)
   - **(d) A + 1 = 0** — wrong. OR with 1 can never give 0.

   **Remember for the exam**

   | Law | OR form | AND form |
   |---|---|---|
   | Identity | A + 0 = A | A · 1 = A |
   | Null (dominance) | A + 1 = 1 | A · 0 = 0 |
   | Idempotent | A + A = A | A · A = A |
   | Complement | A + $\bar{A}$ = 1 | A · $\bar{A}$ = 0 |
   | Absorption | A + AB = A | A(A + B) = A |
   | Involution | $\bar{\bar{A}}$ = A | |

   </details>

13. **In which logic gate output is 1 when all inputs are zero?** *[BREB Assistant Enforcement Coordinator 2021 compact it 141 (ET: N/A)]*  
   ক. AND  
   খ. NAND  
   গ. OR  
   ঘ. NOR

   answer: ঘ — NOR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) NOR.** A NOR gate gives 1 when all inputs are 0, and this is the *only* case in which it gives 1. That is the gate the question is pointing at.

   NOR = NOT-OR, $Y = \overline{A + B}$. With all inputs 0, OR gives 0, and NOT turns it into 1. With any input 1, OR gives 1 and NOR gives 0. So NOR is an "all-zero detector".

   Note that a **NAND** gate also outputs 1 when all inputs are 0 (because AND gives 0, and NOT gives 1). But NAND also gives 1 for 0,1 and 1,0, so it is not special to the all-zero case. The standard book answer to this question is NOR.

   - **(ক) AND** — wrong. AND gives 0 when inputs are 0.
   - **(খ) NAND** — also gives 1 here, but it gives 1 for most inputs; the expected answer is the gate whose output is 1 *only* for all-zero inputs.
   - **(গ) OR** — wrong. OR gives 0 when all inputs are 0.

   **Remember for the exam**

   | Inputs | AND | OR | NAND | NOR | XOR | XNOR |
   |---|---|---|---|---|---|---|
   | 0 0 | 0 | 0 | 1 | 1 | 0 | 1 |
   | 0 1 | 0 | 1 | 1 | 0 | 1 | 0 |
   | 1 0 | 0 | 1 | 1 | 0 | 1 | 0 |
   | 1 1 | 1 | 1 | 0 | 0 | 0 | 1 |

   </details>

14. **\overline{A}\overline{B}\overline{C}(\overline{A} + \overline{B} + \overline{C}) Which is the simplified form of this?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)]*  
   a) \bar{A} + \bar{B} + \bar{C}  
   b) \bar{A}\bar{B}\bar{C}  
   c) \overline{ABC}  
   d) \overline{A B C}

   answer: b — \bar{A}\bar{B}\bar{C}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) $\bar{A}\bar{B}\bar{C}$.** Multiply out the bracket: every term contains $\bar{A}\bar{B}\bar{C}$, so the whole expression reduces to $\bar{A}\bar{B}\bar{C}$ (absorption law).

   Let $X = \bar{A}\bar{B}\bar{C}$. The expression is $X(\bar{A} + \bar{B} + \bar{C})$.

   ```text
   Step 1: Expand
     ĀB̄C̄·Ā + ĀB̄C̄·B̄ + ĀB̄C̄·C̄
   Step 2: Idempotent law (Ā·Ā = Ā, etc.)
     ĀB̄C̄ + ĀB̄C̄ + ĀB̄C̄
   Step 3: Idempotent law for OR (X + X = X)
     ĀB̄C̄
   ```

   A quicker view: $X$ is 1 only when A = B = C = 0. In that case $(\bar{A}+\bar{B}+\bar{C}) = 1$, so it does not change anything. This is the absorption form $X \cdot (X + Y) = X$, since $X$ "implies" the bracket.

   - **a) $\bar{A}+\bar{B}+\bar{C}$** — wrong. That is the bracket alone; it is 1 in seven of the eight input rows, while the expression is 1 in only one row.
   - **c) $\overline{ABC}$** and **d) $\overline{A B C}$** — wrong. By De Morgan, $\overline{ABC} = \bar{A}+\bar{B}+\bar{C}$, which is the same as option a, not the answer.

   **Remember for the exam**

   - Absorption: $A(A + B) = A$ and $A + AB = A$.
   - De Morgan: $\overline{ABC} = \bar{A}+\bar{B}+\bar{C}$ and $\overline{A+B+C} = \bar{A}\bar{B}\bar{C}$.
   - Do not confuse $\overline{ABC}$ (one long bar = NAND) with $\bar{A}\bar{B}\bar{C}$ (separate bars = NOR).

   </details>

15. **A technician testing a logic circuit sees that the output of a particular INVERTER is stuck LOW while its input is pulsing. Which one of the following is the possible reason for this faulty operation?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   a) The output of the INVERTER is internally grounded  
   b) The output of the INVERTER is externally grounded  
   c) The input being driven by output of the INVERTER is internally grounded  
   d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) All of the above.** Any short circuit to ground on the inverter's output line will hold that line LOW, whatever the input does. Each of the three listed faults causes such a short.

   An **inverter** (NOT gate) should give a HIGH output when its input is LOW, and a LOW output when its input is HIGH. If the input is pulsing (switching between HIGH and LOW) the output should pulse too. If it stays LOW all the time, something is pulling the output node to 0 V. The output node is connected to three things, and a short in any of them gives the same symptom:

   - **a) Output internally grounded** — a fault inside the inverter chip connects its output pin to ground.
   - **b) Output externally grounded** — a solder bridge, wire or PCB track outside the chip touches ground.
   - **c) The driven input is internally grounded** — the inverter's output feeds the input of the next gate. If that input is shorted to ground inside its own chip, it drags the shared line LOW.

   Since all three are valid causes, the answer is "All of the above". A technician then uses a logic probe, a current tracer or disconnects the load to find which one it is.

   **Remember for the exam**

   | Symptom | Likely cause |
   |---|---|
   | Output stuck LOW | output or connected input shorted to ground |
   | Output stuck HIGH | output or connected input shorted to $V_{CC}$ |
   | Floating TTL input | acts as HIGH |
   | Open output | no valid level (floating) |

   </details>

16. **A jet aircraft employs a system for monitoring the rpm, pressure and temperature values of its engines using sensors that operate as described below. A logic circuit controls a cockpit warning light, and a HIGH at the output W activates the warning light. What engine condition will give a warning to the pilot?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*
   - RPM sensor (R) output = 0 only when speed < 4800 rpm
   - Pressure sensor (P) output = 0 only when pressure < 220 psi
   - Temperature sensor (T) output = 0 only when temperature < 200°F

   (a) Temperature (T) > 200°F and pressure (P) > 220 psi  
   (b) Temperature (T) > 200°F and speed (R) < 4800 rpm  
   (c) Option (a) and (b)  
   (d) None of the above

   answer: c — Option  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Option (a) and (b).** The warning logic is $W = T \cdot (P + \bar{R})$: the light comes on when the temperature is high **and** either the pressure is high **or** the speed is low. Both (a) and (b) satisfy this.

   First translate each sensor into a logic level:

   - T = 1 means temperature > 200°F (T = 0 means < 200°F).
   - P = 1 means pressure > 220 psi.
   - R = 0 means speed < 4800 rpm, so $\bar{R} = 1$ for low speed.

   The circuit (an AND-OR arrangement, shown in the book's figure) drives W HIGH for $T \cdot (P + \bar{R})$. Check the options:

   | Option | T | P | $\bar{R}$ | $W = T(P + \bar{R})$ |
   |---|---|---|---|---|
   | (a) T > 200°F and P > 220 psi | 1 | 1 | — | 1·(1 + x) = **1** |
   | (b) T > 200°F and R < 4800 rpm | 1 | — | 1 | 1·(x + 1) = **1** |

   Both conditions give W = 1, so both warn the pilot.

   - **(a)** alone and **(b)** alone are each only half the answer.
   - **(d) None of the above** — wrong, because both (a) and (b) turn the light on.

   **Remember for the exam**

   - Read a sensor statement like "output = 0 only when X < limit" as "output = 1 when X > limit".
   - A LOW-active condition (speed too *low*) appears in the expression as a complemented variable, $\bar{R}$.
   - $T(P + \bar{R}) = TP + T\bar{R}$ (distributive law), which is the AND-OR form of the same circuit.

   </details>

17. **Write the name of the Gate:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) NOR  
   B) OR  
   C) NAND  
   D) None

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **No answer can be given.** The question asks for the name of a gate shown in a figure, but the figure (gate symbol or truth table) is missing from the source, so none of the options can be checked.

   To answer this kind of question, look at the shape of the symbol:

   - **AND** — flat back and a round (D-shaped) front.
   - **OR** — curved back and a pointed front.
   - **NOT** — a triangle with a small circle (bubble) at the tip.
   - A **bubble** at the output means the output is inverted: AND + bubble = **NAND**, OR + bubble = **NOR**.
   - An extra curved line behind the OR shape means **XOR**; XOR + bubble = **XNOR**.

   **Remember for the exam**

   | Symbol shape | Bubble at output? | Gate |
   |---|---|---|
   | D-shape | no | AND |
   | D-shape | yes | NAND |
   | Curved shield | no | OR |
   | Curved shield | yes | NOR |
   | Shield with double back line | no / yes | XOR / XNOR |
   | Triangle | yes | NOT |

   - In a truth table, NAND is 0 only for all-1 inputs; NOR is 1 only for all-0 inputs.

   </details>

18. **The OR, XOR & AND functions can be performed by ____ of the computer in a CPU.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) ALU  
   B) CU  
   C) Memory  
   D) Register

   answer: A — ALU  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) ALU.** The **Arithmetic Logic Unit (ALU)** is the part of the CPU that does all arithmetic (add, subtract) and all logic operations (AND, OR, XOR, NOT, compare).

   A CPU (Central Processing Unit) has three main parts:

   - **ALU** — does the actual calculations. Its *logic* section performs bitwise AND, OR, XOR and NOT and comparisons; its *arithmetic* section performs addition, subtraction and shifts.
   - **Control Unit (CU)** — reads each instruction, decodes it and tells the other parts what to do. It does not calculate.
   - **Registers** — very small, very fast storage inside the CPU that hold the values the ALU is working on.

   So when an instruction like `XOR R1, R2` runs, the CU decodes it, the operands come from registers, and the ALU produces the result.

   - **B) CU** — wrong. The control unit directs operations but does not perform them.
   - **C) Memory** — wrong. Memory only stores data and programs; it does no processing.
   - **D) Register** — wrong. Registers hold the inputs and outputs of the ALU but do not compute.

   **Remember for the exam**

   | Part | Job |
   |---|---|
   | ALU | arithmetic + logic operations |
   | CU | fetch, decode, control signals |
   | Accumulator | register that stores the ALU's result |
   | PC (Program Counter) | address of the next instruction |
   | IR (Instruction Register) | current instruction |
   | MAR / MDR | memory address / memory data |

   </details>

19. **If A is "10110110", B is "11100000" and C is "10100000", which of the following options is suitable?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) C = A or B  
   (b) C = ~A  
   (c) C = ~B  
   (d) C = A and B

   answer: d — C = A and B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) C = A and B.** A bitwise AND of A and B gives `10100000`, which is exactly C.

   A **bitwise** operation works on each pair of bits in the same position, one column at a time. AND gives 1 only when **both** bits are 1.

   ```text
   A       = 1 0 1 1 0 1 1 0
   B       = 1 1 1 0 0 0 0 0
   A AND B = 1 0 1 0 0 0 0 0   = C  ✔
   ```

   B has 1s only in its first three places, so it acts like a **mask**: it keeps the first three bits of A (`101`) and clears the rest to 0.

   - **(a) C = A or B** — wrong. A OR B = `11110110`.
   - **(b) C = ~A** — wrong. ~A (NOT A, flip every bit) = `01001001`.
   - **(c) C = ~B** — wrong. ~B = `00011111`.

   **Remember for the exam**

   | Operation | Rule | Common use |
   |---|---|---|
   | AND (`&`) | 1 only if both bits are 1 | masking: clear selected bits |
   | OR (`\|`) | 1 if either bit is 1 | set selected bits |
   | XOR (`^`) | 1 if bits differ | toggle selected bits |
   | NOT (`~`) | flips every bit | 1's complement |

   </details>

20. **When two variables are logically compared, the logic gate that tests the equivalence is–** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) XNOR  
   B) XOR  
   C) AND  
   D) NOR

   answer: A — XNOR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) XNOR.** An XNOR gate gives output 1 only when its two inputs are equal, so it "tests equivalence". That is why it is also called the *equivalence gate*.

   XNOR means "exclusive-NOR". It is an XOR gate followed by a NOT. XOR gives 1 when the inputs are **different**, so XNOR gives 1 when the inputs are the **same** (both 0 or both 1). Its expression is $F = AB + \overline{A}\,\overline{B} = \overline{A \oplus B}$, sometimes written $A \odot B$.

   | A | B | XOR | XNOR |
   |---|---|---|---|
   | 0 | 0 | 0 | 1 |
   | 0 | 1 | 1 | 0 |
   | 1 | 0 | 1 | 0 |
   | 1 | 1 | 0 | 1 |

   ![Table of the basic logic gates AND, OR, NOT, buffer, NAND, NOR, XOR and XNOR (equivalence) with symbols, expressions and truth tables](images/dld-logic-gates-symbols-truth-tables.webp)
   *Figure: Basic logic gates with their symbols and truth tables; the last column is XNOR, the equivalence gate. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **XOR** gives 1 when the inputs are *different*. It is the "inequality" or "odd-parity" detector.
   - **AND** gives 1 only when both inputs are 1. For 0 and 0 (which are equal) it gives 0.
   - **NOR** gives 1 only when both inputs are 0. For 1 and 1 it gives 0.

   **Remember for the exam:**
   - XNOR = equivalence / coincidence gate; XOR = exclusive-OR / inequality / "anti-coincidence" gate.
   - A 1-bit **comparator** (equality checker) is just an XNOR gate.
   - XOR is used for parity generators, half-adder Sum, and binary-to-Gray conversion.
   - $A \oplus 0 = A$, $A \oplus 1 = \overline{A}$, $A \oplus A = 0$.
   - NAND and NOR are the **universal** gates; XOR and XNOR are not universal.

   </details>

21. **Which of the following options is suitable, if A is “10110110”, B is “11100000” and C is “10100000”?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [nipu bhai mcq 661]*  
   A) C=A or B  
   B) C=\bar{A}  
   C) C=\bar{B}  
   D) C=A and B

   answer: D — C=A and B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) C = A and B.** A bitwise AND of A = 10110110 and B = 11100000 gives exactly 10100000, which is C.

   In a *bitwise* operation, the two binary numbers are lined up and the gate is applied to each pair of bits in the same position. AND gives 1 only when both bits are 1.

   ```
   A        = 1 0 1 1 0 1 1 0
   B        = 1 1 1 0 0 0 0 0
   A AND B  = 1 0 1 0 0 0 0 0   = C
   ```

   Notice that B has 1s only in its first three positions. So ANDing with B keeps the first three bits of A (101) and clears the rest to 0. A pattern like B used this way is called a **mask**.

   **Why the other options are wrong:**
   - **A OR B** = 11110110. OR gives 1 if either bit is 1, so it is not C.
   - **NOT A** = 01001001, not C.
   - **NOT B** = 00011111, not C.

   **Remember for the exam:**
   - AND with a mask **clears** (resets) bits: bits ANDed with 0 become 0, bits ANDed with 1 stay the same.
   - OR with a mask **sets** bits: bits ORed with 1 become 1.
   - XOR with a mask **toggles** (flips) bits: bits XORed with 1 are inverted.
   - NOT inverts every bit (1's complement).

   </details>

22. **Which is the universal gate?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) NOR  
   B) AND  
   C) NOT  
   D) OR

   answer: A — NOR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) NOR.** NOR is a *universal gate*: any Boolean function, including AND, OR and NOT, can be built using only NOR gates.

   A gate is called **universal** (or *functionally complete*) when you can make every other logic circuit from that one gate type alone. Only two basic gates have this property: **NAND** and **NOR**.

   How NOR builds the three basic gates:
   - **NOT**: tie both inputs of one NOR gate together, $\overline{A + A} = \overline{A}$ (1 gate).
   - **OR**: a NOR gate followed by a NOR used as NOT, $\overline{\overline{A + B}} = A + B$ (2 gates).
   - **AND**: invert A and B with two NOR gates, then NOR the results, $\overline{\overline{A} + \overline{B}} = AB$ (3 gates, by De Morgan's law).

   ![AND gate made from three NOR gates: two NOR gates invert A and B, a third NOR gate combines them to give A.B](images/dld-and-gate-using-nor-gates.webp)
   *Figure: Implementation of an AND gate using only NOR gates. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **AND**, **OR** and **NOT** are *basic* gates, not universal. AND or OR alone cannot produce an inversion, and NOT alone cannot combine two inputs.

   **Remember for the exam:**

   | Gate to build | NAND gates needed | NOR gates needed |
   |---|---|---|
   | NOT | 1 | 1 |
   | AND | 2 | 3 |
   | OR | 3 | 2 |
   | XOR | 4 | 5 |
   | XNOR | 5 | 4 |

   - NAND and NOR are the only two universal gates among the standard gates.
   - NAND is preferred in practice (cheaper and faster in CMOS/TTL).

   </details>

23. **Binary circuit elements have** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047], [nipu bhai mcq 718]*  
   A) One stable state  
   B) two stable state  
   C) Three stable state  
   D) None of these

   answer: B — two stable state  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Two stable states.** A binary circuit element is *bistable*: it can rest in one of exactly two stable states, which stand for 0 and 1.

   The binary number system has only two digits, 0 and 1. So the electronic elements that store or process binary data must also have two clearly different conditions, for example a low voltage (0) and a high voltage (1), or a transistor that is OFF or ON. A circuit with two stable states is called a **bistable** circuit. The best-known example is the **flip-flop** (bistable multivibrator), which stays in its state until an input forces it to change. Because each element has two states, it stores exactly **one bit**.

   **Why the other options are wrong:**
   - **One stable state** describes a *monostable* circuit (one-shot). It returns to its single stable state after a short pulse, so it cannot hold a 0 or 1.
   - **Three stable states** would be ternary (base-3) logic, not binary. (A "tri-state" buffer is different: its third state is high-impedance, i.e. disconnected, not a third value.)
   - **None of these** is wrong because (b) is correct.

   **Remember for the exam:**

   | Multivibrator | Stable states | Use |
   |---|---|---|
   | Bistable | 2 | Flip-flop, memory (1 bit) |
   | Monostable | 1 | One-shot timer, pulse stretching |
   | Astable | 0 | Free-running oscillator, clock generator |

   - 1 flip-flop stores 1 bit; n flip-flops have $2^n$ states.

   </details>

24. **NAND gates are preferred over other because these ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Have lower function area  
   b. Can be used to make any gate  
   c. Consume least electronic power  
   d. Provide maximum density in a chip

   answer: b — Can be used to make any gate  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Can be used to make any gate.** NAND is a *universal gate*, so a whole digital system can be built from one repeated gate type, which makes design and manufacturing simpler and cheaper.

   A **universal gate** can produce AND, OR, NOT and every other Boolean function on its own. Because of this, chip makers can fabricate a single kind of gate over and over instead of many different kinds. NAND is also cheap to build: in TTL and CMOS it needs fewer or smaller transistors than NOR and is usually faster, so in practice NAND is the favourite universal gate. For example, NOT is one NAND with inputs tied, AND is two NANDs, and OR is three NANDs.

   **Why the other options are wrong:**
   - **(a) Lower function area** — area depends on the technology; it is not the textbook reason for preferring NAND.
   - **(c) Consume least power** — NAND is not the lowest-power gate in general; power depends on the logic family.
   - **(d) Maximum density** — density is a side benefit of using one gate type, but the main reason exam books give is universality.

   **Remember for the exam:**
   - Universal gates: **NAND** and **NOR** only.
   - NAND = AND followed by NOT: $Y = \overline{AB}$; output is 0 only when all inputs are 1.
   - NOR = OR followed by NOT: $Y = \overline{A + B}$; output is 1 only when all inputs are 0.
   - NAND gates needed: NOT 1, AND 2, OR 3, XOR 4, XNOR 5.
   - In CMOS, NAND is preferred over NOR because its series transistors are the faster NMOS type.

   </details>

25. **The minimum number of NAND gates required to implement an OR gate is** *[49th Special BCS nipu bhai mcq 227], [49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 3.** Two NAND gates invert A and B, and a third NAND gate combines them: $\overline{\overline{A}\cdot\overline{B}} = A + B$.

   The trick is **De Morgan's law**: $\overline{\overline{A}\cdot\overline{B}} = A + B$. A NAND gate computes "NOT of AND". So if we feed it $\overline{A}$ and $\overline{B}$ instead of A and B, it outputs A + B, which is OR.

   - Step 1: NAND gate 1 with both inputs tied to A gives $\overline{A \cdot A} = \overline{A}$.
   - Step 2: NAND gate 2 with both inputs tied to B gives $\overline{B}$.
   - Step 3: NAND gate 3 takes $\overline{A}$ and $\overline{B}$ and gives $\overline{\overline{A}\cdot\overline{B}} = A + B$.

   ![OR gate built from three NAND gates: two NAND gates act as inverters for A and B, a third NAND gives A+B](images/dld-or-gate-using-nand.png)
   *Figure: Implementation of an OR gate using three NAND gates. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **1** NAND gate gives only NAND (or NOT with inputs tied).
   - **2** NAND gates give AND (NAND followed by a NAND-inverter), not OR.
   - **4** NAND gates are enough for XOR; OR needs fewer.

   **Remember for the exam:**

   | Gate | Using NAND only | Using NOR only |
   |---|---|---|
   | NOT | 1 | 1 |
   | AND | 2 | 3 |
   | OR | 3 | 2 |
   | NOR | 4 | 1 |
   | NAND | 1 | 4 |
   | XOR | 4 | 5 |
   | XNOR | 5 | 4 |

   - Tip: NAND is "AND-like", so AND is cheap with NAND (2) and OR is costly (3). NOR is the mirror image.

   </details>

## Boolean Algebra & Simplification (16)

1. **The expression A + A' B simplifies to:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) A  
   (b) A'B  
   (c) AB  
   (d) A + B

   answer: d — A + B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) A + B.** Using the distributive law, $A + \overline{A}B = (A + \overline{A})(A + B) = 1 \cdot (A + B) = A + B$.

   This is a standard identity sometimes called the **redundancy law** or the second absorption law. The steps:

   - Step 1: OR distributes over AND: $X + YZ = (X + Y)(X + Z)$. So $A + \overline{A}B = (A + \overline{A})(A + B)$.
   - Step 2: Complement law: $A + \overline{A} = 1$.
   - Step 3: Identity law: $1 \cdot (A + B) = A + B$.

   Quick check with words: if A = 1 the whole expression is 1; if A = 0 then $\overline{A} = 1$ and the expression becomes B. That is exactly how A + B behaves.

   | A | B | $A + \overline{A}B$ | A + B |
   |---|---|---|---|
   | 0 | 0 | 0 | 0 |
   | 0 | 1 | 1 | 1 |
   | 1 | 0 | 1 | 1 |
   | 1 | 1 | 1 | 1 |

   **Why the other options are wrong:**
   - **A** misses the case A = 0, B = 1, where the expression is 1.
   - **$\overline{A}B$** is 0 when A = 1, but the expression is 1 there.
   - **AB** is 0 for A = 0, B = 1, but the expression is 1.

   **Remember for the exam:**
   - $A + AB = A$ (absorption) and $A(A + B) = A$.
   - $A + \overline{A}B = A + B$ and its dual $A(\overline{A} + B) = AB$.
   - $\overline{A} + AB = \overline{A} + B$.
   - Consensus: $AB + \overline{A}C + BC = AB + \overline{A}C$.

   </details>

2. **In digital logic, what is the simplified output expression Y for a circuit defined by Y = AB + AB’ + A’B?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 793]*  
   (a) A + B  
   (b) AB  
   (c) A’ + B  
   (d) A xor B

   answer: a — A + B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) A + B.** $Y = AB + A\overline{B} + \overline{A}B$ is 1 for every input except A = 0, B = 0, which is exactly the OR function.

   **Method 1 — algebra:**
   - Step 1: Group the first two terms: $AB + A\overline{B} = A(B + \overline{B}) = A \cdot 1 = A$.
   - Step 2: Now $Y = A + \overline{A}B$.
   - Step 3: Use the rule $A + \overline{A}B = A + B$. So $Y = A + B$.

   **Method 2 — minterms:** The three terms are the minterms $m_3 = AB$, $m_2 = A\overline{B}$ and $m_1 = \overline{A}B$. Only $m_0 = \overline{A}\,\overline{B}$ is missing, so $Y = \Sigma m(1, 2, 3)$. The OR gate is the function that is 0 only for input 00.

   | A | B | Y |
   |---|---|---|
   | 0 | 0 | 0 |
   | 0 | 1 | 1 |
   | 1 | 0 | 1 |
   | 1 | 1 | 1 |

   **Why the other options are wrong:**
   - **AB** is 1 only for input 11.
   - **$\overline{A} + B$** is 1 for input 00 and 0 for input 10, the opposite of Y on those rows.
   - **A XOR B** is 0 for input 11, but Y is 1 there (the AB term).

   **Remember for the exam:**
   - $A\overline{B} + \overline{A}B = A \oplus B$ (XOR); adding the term $AB$ turns XOR into OR.
   - $AB + \overline{A}\,\overline{B} = A \odot B$ (XNOR).
   - For two variables: $\Sigma m(1,2,3)$ = OR, $\Sigma m(3)$ = AND, $\Sigma m(1,2)$ = XOR, $\Sigma m(0,3)$ = XNOR, $\Sigma m(0)$ = NOR, $\Sigma m(0,1,2)$ = NAND.

   </details>

3. **A+AB = A; What type of theorem is this?** *[Senior Officer (IT) 2026 nipu bhai mcq 203], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   (a) Associative Theorem  
   (b) Absorption Theorem  
   (c) Distributive Theorem  
   (d) Complement Theorem

   answer: b — Absorption Theorem  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Absorption Theorem.** In $A + AB = A$, the term AB is "absorbed" by A, because whenever AB is 1, A is already 1.

   Proof: $A + AB = A(1 + B) = A \cdot 1 = A$, since $1 + B = 1$. In words: if A = 1, the result is 1 = A; if A = 0, then AB = 0 too, so the result is 0 = A. The extra term never changes the answer, so it disappears. The dual form is $A(A + B) = A$.

   **Why the other options are wrong:**
   - **Associative** is about grouping: $A + (B + C) = (A + B) + C$.
   - **Distributive** is about expanding: $A(B + C) = AB + AC$ and $A + BC = (A + B)(A + C)$.
   - **Complement** is about a variable and its inverse: $A + \overline{A} = 1$, $A\cdot\overline{A} = 0$.

   **Remember for the exam:**

   | Law | OR form | AND form |
   |---|---|---|
   | Identity | A + 0 = A | A · 1 = A |
   | Null (annulment) | A + 1 = 1 | A · 0 = 0 |
   | Idempotent | A + A = A | A · A = A |
   | Complement | $A + \overline{A} = 1$ | $A \cdot \overline{A} = 0$ |
   | Commutative | A + B = B + A | AB = BA |
   | Associative | A + (B + C) = (A + B) + C | A(BC) = (AB)C |
   | Distributive | A + BC = (A + B)(A + C) | A(B + C) = AB + AC |
   | Absorption | A + AB = A | A(A + B) = A |
   | De Morgan | $\overline{A + B} = \overline{A}\,\overline{B}$ | $\overline{AB} = \overline{A} + \overline{B}$ |
   | Involution | $\overline{\overline{A}} = A$ | |

   </details>

4. **(b) Simplify using K-map. F(A,B,C) = A'BC' + A'BC + AB'C' + AB'C + ABC' + ABC** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 231]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: F = A + B.** The six terms are minterms 2, 3, 4, 5, 6 and 7. On the K-map they form two groups of four: the whole A = 1 row (gives **A**) and the two columns where B = 1 (gives **B**). So $F = A + B$.

   **Step 1: write the minterms.** Put 1 for a plain variable and 0 for a complemented one:

   | Term | A B C | Minterm |
   |---|---|---|
   | A'BC' | 0 1 0 | m2 |
   | A'BC | 0 1 1 | m3 |
   | AB'C' | 1 0 0 | m4 |
   | AB'C | 1 0 1 | m5 |
   | ABC' | 1 1 0 | m6 |
   | ABC | 1 1 1 | m7 |

   So $F = \Sigma m(2, 3, 4, 5, 6, 7)$. Only m0 and m1 (A'B'C' and A'B'C) are 0.

   **Step 2: fill the 3-variable K-map.** A *Karnaugh map* (K-map) is a grid where neighbouring cells differ in only one variable. The columns follow Gray code order 00, 01, 11, 10.

   | A \ BC | 00 | 01 | 11 | 10 |
   |---|---|---|---|---|
   | **0** | 0 | 0 | 1 | 1 |
   | **1** | 1 | 1 | 1 | 1 |

   **Step 3: group the 1s** in the largest possible groups of 1, 2, 4 or 8 adjacent cells:

   - Group 1 — the whole bottom row (m4, m5, m7, m6): here A = 1 always, while B and C change. Term: **A**.
   - Group 2 — columns BC = 11 and BC = 10 (m3, m2, m7, m6): here B = 1 always, while A and C change. Term: **B**.

   Groups may overlap (m6, m7 are in both). Every 1 is covered, so $F = A + B$.

   **Check with algebra:** $A'B(C' + C) + AB'(C' + C) + AB(C' + C) = A'B + AB' + AB = A + B$.

   **Remember for the exam:**

   - A group of $2^k$ cells removes $k$ variables (pair → 1 variable, quad → 2, octet → 3).
   - Cells on opposite edges are adjacent (the map wraps around).
   - SOP: group 1s; POS: group 0s. Here, grouping the 0s gives $F = (A + B)$ directly.
   - Don't-care (X) cells may be used as 1 or 0, whichever makes bigger groups.

   </details>

5. **What is the simplified form of ((A' + C) · (B + D'))'?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: $AC' + B'D$.** (The question prints no options.) Apply De Morgan's law twice: $((A' + C)(B + D'))' = (A' + C)' + (B + D')' = AC' + B'D$.

   **De Morgan's laws** tell us how to remove a bar (NOT) that covers a whole expression:
   - $(XY)' = X' + Y'$ — the complement of an AND is the OR of the complements.
   - $(X + Y)' = X'Y'$ — the complement of an OR is the AND of the complements.

   Short rule: *break the bar and change the sign.*

   - Step 1: The outer expression is a product $(A' + C)\cdot(B + D')$. Break the bar over the product: $(A' + C)' + (B + D')'$.
   - Step 2: $(A' + C)' = (A')' \cdot C' = AC'$, because a double complement cancels: $(A')' = A$.
   - Step 3: $(B + D')' = B' \cdot (D')' = B'D$.
   - Step 4: Join the two parts: $AC' + B'D$.

   This answer was checked against the original expression for all 16 combinations of A, B, C, D.

   **Remember for the exam:**
   - De Morgan for n variables: $(A + B + C)' = A'B'C'$ and $(ABC)' = A' + B' + C'$.
   - The complement of a function is found by swapping AND ↔ OR and complementing every literal.
   - The **dual** of a function swaps AND ↔ OR and 0 ↔ 1 but does **not** complement the literals.
   - De Morgan's laws are why NAND = "bubbled OR" and NOR = "bubbled AND".

   </details>

6. **In a 3-input logic circuit (inputs A, B, and** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 436]]*  
   C) , the output F is 1 if at least two or all three inputs are  
   1.  
   (a) Construct the truth table.  
   (b) Use the truth table to find the POS (Product of Sums) expression using K-map simplification.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: $F = (A+B)(B+C)(A+C)$.** This is the 3-input **majority function**: the output is 1 when two or three inputs are 1, so it is 0 only at ABC = 000, 001, 010 and 100.

   **(a) Truth table**

   | A | B | C | F |
   |---|---|---|---|
   | 0 | 0 | 0 | 0 |
   | 0 | 0 | 1 | 0 |
   | 0 | 1 | 0 | 0 |
   | 0 | 1 | 1 | 1 |
   | 1 | 0 | 0 | 0 |
   | 1 | 0 | 1 | 1 |
   | 1 | 1 | 0 | 1 |
   | 1 | 1 | 1 | 1 |

   So $F = \Sigma m(3,5,6,7) = \Pi M(0,1,2,4)$. A **maxterm** ($M$) is a row where the output is 0.

   **(b) POS by K-map**

   For a **Product of Sums (POS)**, we group the **0s** of the K-map. Each group gives one sum (OR) term. In that term, a variable that is 0 in the group is written plain, and a variable that is 1 is written complemented.

   | A \ BC | 00 | 01 | 11 | 10 |
   |---|---|---|---|---|
   | **0** | 0 (M0) | 0 (M1) | 1 | 0 (M2) |
   | **1** | 0 (M4) | 1 | 1 | 1 |

   Step 1: Group M0 and M1 (A = 0, B = 0, C changes) → $(A + B)$.
   Step 2: Group M0 and M2 (A = 0, C = 0, B changes; the K-map wraps around) → $(A + C)$.
   Step 3: Group M0 and M4 (B = 0, C = 0, A changes) → $(B + C)$.

   All four 0s are covered, so

   $$F = (A+B)(A+C)(B+C)$$

   Check: at ABC = 011, every bracket is 1, so F = 1. At ABC = 100, $(B+C) = 0$, so F = 0. Correct.

   **Remember for the exam**

   - SOP groups the 1s; POS groups the 0s.
   - Majority function SOP: $F = AB + BC + AC$; POS: $(A+B)(B+C)(A+C)$.
   - In a POS term, 0 → plain variable, 1 → complemented (the opposite of SOP).
   - Groups must have 1, 2, 4 or 8 cells, and edges of the K-map wrap around.

   </details>

7. **The simplified form of the Boolean expression (A+B+AB) (A+C) is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) A + B + C  
   b) AB + BC  
   c) A+BC  
   d) ACB

   answer: c — A+BC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) A + BC.** First $A + B + AB$ reduces to $A + B$, and then $(A + B)(A + C) = A + BC$.

   - Step 1: Absorption: $A + AB = A$, so $A + B + AB = A + B$.
   - Step 2: Now the expression is $(A + B)(A + C)$.
   - Step 3: Expand: $AA + AC + AB + BC = A + AC + AB + BC$ (because $AA = A$).
   - Step 4: Absorption again: $A + AC + AB = A(1 + C + B) = A$. So the result is $A + BC$.

   Shortcut: Step 3 and Step 4 together are the distributive law of OR over AND, $(A + B)(A + C) = A + BC$. This law has no counterpart in ordinary algebra, so it is a favourite exam trap.

   **Why the other options are wrong:**
   - **A + B + C** is 1 for A = 0, B = 1, C = 0, but the expression is $(1)(0) = 0$ there.
   - **AB + BC** is 0 for A = 1, B = 0, but the expression is 1 whenever A = 1.
   - **ACB** (= ABC) is 1 only when all three are 1, but the expression is 1 whenever A = 1.

   **Remember for the exam:**
   - $A + BC = (A + B)(A + C)$ — distributive law (OR over AND).
   - $A(B + C) = AB + AC$ — distributive law (AND over OR).
   - $A + AB = A$ and $A(A + B) = A$ — absorption.
   - $A + \overline{A}B = A + B$.

   </details>

8. **Which one of the following has the truth value FALSE for the variables A=TRUE and B=TRUE and C=TRUE?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*  
   a. A\bar{B}C + \bar{A}BC  
   b. X = A.\bar{B} + \bar{A}.B  
   c. (AC + \bar{B})(\bar{A} + (B \oplus C))  
   d. (A + B) \oplus C \oplus (B + C)

   answer: a — A\bar{B}C + \bar{A}BC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) $A\overline{B}C + \overline{A}BC$.** With A = B = C = 1, every product term in (a) contains a complemented variable, so each term is 0 and the whole expression is FALSE. Note: options (b) and (c) are also FALSE for these inputs, so the question is loosely set; only (d) is TRUE.

   To evaluate a Boolean expression, put 1 for TRUE and 0 for FALSE. A complemented variable $\overline{X}$ is 0 when X = 1.

   | Option | Work with A = B = C = 1 | Value |
   |---|---|---|
   | (a) $A\overline{B}C + \overline{A}BC$ | $1\cdot0\cdot1 + 0\cdot1\cdot1 = 0 + 0$ | 0 (FALSE) |
   | (b) $A\overline{B} + \overline{A}B$ | $1\cdot0 + 0\cdot1 = 0$ (this is A XOR B, and 1 XOR 1 = 0) | 0 (FALSE) |
   | (c) $(AC + \overline{B})(\overline{A} + (B \oplus C))$ | $(1 + 0)(0 + 0) = 1\cdot0$ | 0 (FALSE) |
   | (d) $(A + B) \oplus C \oplus (B + C)$ | $1 \oplus 1 \oplus 1$ | 1 (TRUE) |

   So three options are FALSE. The printed key gives (a), which is correct, but (b) and (c) are equally correct for this question. If the exam meant "TRUE", the unique answer would be (d).

   **Remember for the exam:**
   - A product (AND) term is 1 only if every literal in it is 1; one complemented variable whose variable is 1 kills the term.
   - A sum (OR) is 0 only if every term is 0.
   - XOR of several bits is 1 when the number of 1s is **odd** (odd-parity rule): $1 \oplus 1 \oplus 1 = 1$, $1 \oplus 1 = 0$.
   - $X \oplus X = 0$, $X \oplus 0 = X$, $X \oplus 1 = \overline{X}$.

   </details>

9. **Which of the logic expressions is equivalent to the digital circuit shown in the figure?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*  
   a. X = A.B + \overline{A}.\overline{B}  
   b. X = A.B + \bar{A}.\bar{B}  
   c. X = A.\bar{B} + \bar{A}.B  
   d. X = (\bar{A} + B).(A + \bar{B})

   answer: c — X = A.\bar{B} + \bar{A}.B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) $X = A\overline{B} + \overline{A}B$ (XOR), chosen by elimination.** The circuit figure is missing, but options (a), (b) and (d) are all the same function (XNOR), so they cannot be the single correct answer; only (c) is different.

   Let us check each option:
   - (a) $AB + \overline{A}\,\overline{B}$ — this is **XNOR** (output 1 when A = B).
   - (b) is printed exactly the same as (a), only with a different bar style, so it is also XNOR.
   - (d) $(\overline{A} + B)(A + \overline{B})$. Expand: $\overline{A}A + \overline{A}\,\overline{B} + AB + B\overline{B} = 0 + \overline{A}\,\overline{B} + AB + 0$ = **XNOR** again.
   - (c) $A\overline{B} + \overline{A}B$ — this is **XOR** (output 1 when A ≠ B).

   Since an MCQ has one correct answer and three options are the same function, the intended answer must be (c). A typical XOR circuit uses two NOT gates, two AND gates (making $A\overline{B}$ and $\overline{A}B$) and one OR gate.

   | A | B | XOR (c) | XNOR (a, b, d) |
   |---|---|---|---|
   | 0 | 0 | 0 | 1 |
   | 0 | 1 | 1 | 0 |
   | 1 | 0 | 1 | 0 |
   | 1 | 1 | 0 | 1 |

   **Remember for the exam:**
   - XOR SOP form: $A\overline{B} + \overline{A}B$; XOR POS form: $(A + B)(\overline{A} + \overline{B})$.
   - XNOR SOP form: $AB + \overline{A}\,\overline{B}$; XNOR POS form: $(\overline{A} + B)(A + \overline{B})$.
   - XNOR = $\overline{A \oplus B}$; XNOR is the equality (equivalence) gate.

   </details>

10. **Which one is not correct?** *[BREB Assistant Enforcement Coordinator 2021 compact it 141 (ET: N/A)]*  
   ক. A+0=A  
   খ. A.1=A  
   গ. A+A'=1  
   ঘ. A.A'=1

   answer: ঘ — A.A'=1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) A.A' = 1.** This identity is false. A variable ANDed with its own complement is always **0**, so the correct law is A·A' = 0.

   In Boolean algebra a variable can only be 0 or 1, and A' (the *complement* or NOT of A) is always the opposite value. AND gives 1 only when both inputs are 1. Since A and A' can never both be 1 at the same time, A·A' is always 0. OR gives 1 when at least one input is 1, and one of A or A' is always 1, so A + A' = 1.

   | A | A' | A·A' | A + A' |
   |---|---|---|---|
   | 0 | 1 | 0 | 1 |
   | 1 | 0 | 0 | 1 |

   **Why the other options are correct identities:**
   - (ক) A + 0 = A: identity law for OR.
   - (খ) A·1 = A: identity law for AND.
   - (গ) A + A' = 1: complement law for OR.

   **Remember for the exam:**

   | Law | OR form | AND form |
   |---|---|---|
   | Identity | A + 0 = A | A·1 = A |
   | Null (domination) | A + 1 = 1 | A·0 = 0 |
   | Complement | A + A' = 1 | A·A' = 0 |
   | Idempotent | A + A = A | A·A = A |
   | Absorption | A + AB = A | A(A + B) = A |

   </details>

11. **Which of the following logic expressions represents the logic diagram shown?** *[Officer (IT) 2020 nipu bhai mcq 211]*  
   ![Logic diagram of two gate inputs A and B](images/dld-p211-q60-logic-diagram.jpg)

   (a) $X = A\overline{B} + \overline{A}B$  
   (b) $X = \overline{AB} + AB$  
   (c) $X = \overline{A}\,\overline{B} + AB$  
   (d) None

   answer: c — $X = \overline{A}\,\overline{B} + AB$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) $X = \overline{A}\,\overline{B} + AB$.** The upper AND gate gets $\overline{A}$ and $\overline{B}$ from the two NOT gates, the lower AND gate gets A and B directly, and the OR gate adds them: $X = \overline{A}\,\overline{B} + AB$, which is the XNOR function.

   How to read a logic diagram: start from the inputs and write the output of each gate, one gate at a time, until you reach the final output.

   - Step 1: The two NOT gates produce $\overline{A}$ and $\overline{B}$.
   - Step 2: The upper AND gate takes $\overline{A}$ and $\overline{B}$, so it outputs $\overline{A}\,\overline{B}$.
   - Step 3: The lower AND gate takes the original A and B (the lines tapped before the inverters), so it outputs $AB$.
   - Step 4: The OR gate adds both: $X = \overline{A}\,\overline{B} + AB$.

   The output is 1 when both inputs are 0 or both are 1, i.e. when A equals B. That is the **XNOR** (equivalence) gate.

   **Why the other options are wrong:**
   - **(a) $A\overline{B} + \overline{A}B$** is XOR. It would need each AND gate to get one inverted and one plain input.
   - **(b) $\overline{AB} + AB$** is always 1 (a term ORed with its own complement), which the circuit does not do.
   - **(d) None** is wrong because (c) matches.

   **Remember for the exam:**
   - XNOR: $AB + \overline{A}\,\overline{B}$ — "both same" detector.
   - XOR: $A\overline{B} + \overline{A}B$ — "different" detector.
   - $X + \overline{X} = 1$ for any expression X, so $\overline{AB} + AB = 1$.
   - An AND-OR circuit (AND gates feeding an OR) always gives a **sum-of-products (SOP)** expression.

   </details>

12. **What is the simplified form of A'B'C'(A' + B' + C')?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) A' + B' + C'  
   (b) A'B'C'  
   (c) (ABC)'  
   (d) ((ABC)')'

   answer: b — A'B'C'  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) $A'B'C'$.** Multiplying $A'B'C'$ into the bracket gives three copies of $A'B'C'$, and $X + X = X$, so the expression equals $A'B'C'$.

   - Step 1: Distribute: $A'B'C'(A' + B' + C') = A'B'C'A' + A'B'C'B' + A'B'C'C'$.
   - Step 2: Idempotent law $X\cdot X = X$: each term becomes $A'B'C'$.
   - Step 3: Idempotent law $X + X = X$: $A'B'C' + A'B'C' + A'B'C' = A'B'C'$.

   Quicker view (absorption): let $P = A'B'C'$. Whenever P = 1, all of A', B', C' are 1, so the bracket is also 1. The bracket never changes the result, so the whole thing is just P. This is the form $X(X + Y) = X$.

   **Why the other options are wrong:**
   - **(a) $A' + B' + C'$** is 1 when only one variable is 0 (e.g. A = 0, B = 1, C = 1), but $A'B'C'$ is 0 there.
   - **(c) $(ABC)'$** equals $A' + B' + C'$ by De Morgan's law, the same wrong function as (a). Some books mark (c), but a truth table shows it is not equal.
   - **(d) $((ABC)')' = ABC$**, which is 1 only for 111, the opposite corner from $A'B'C'$.

   **Remember for the exam:**
   - $A'B'C' = (A + B + C)'$ — this is **NOR**, not NAND.
   - $A' + B' + C' = (ABC)'$ — this is **NAND**.
   - Absorption: $X(X + Y) = X$ and $X + XY = X$.
   - Idempotent: $X + X = X$, $X\cdot X = X$.

   </details>

13. **According to Boolean algebra the value of (A + AB).(B + AB) is ---** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 203], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   (a) A  
   (b) B  
   (c) AB  
   (d) 1

   answer: c — AB  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) AB.** By the absorption law, $A + AB = A$ and $B + AB = B$, so $(A + AB)(B + AB) = A \cdot B = AB$.

   The **absorption law** says that a term containing a variable is "swallowed" by that variable when they are ORed: $X + XY = X$. Proof: $X + XY = X(1 + Y) = X \cdot 1 = X$, because $1 + Y = 1$.

   - Step 1: $A + AB = A(1 + B) = A$.
   - Step 2: $B + AB = B(1 + A) = B$.
   - Step 3: Multiply: $A \cdot B = AB$.

   | A | B | A + AB | B + AB | Product |
   |---|---|---|---|---|
   | 0 | 0 | 0 | 0 | 0 |
   | 0 | 1 | 0 | 1 | 0 |
   | 1 | 0 | 1 | 0 | 0 |
   | 1 | 1 | 1 | 1 | 1 |

   **Why the other options are wrong:**
   - **A** is 1 for A = 1, B = 0, but the product is 0 there.
   - **B** is 1 for A = 0, B = 1, but the product is 0 there.
   - **1** is wrong because the product is 0 for three of the four inputs.

   **Remember for the exam:**
   - $A + AB = A$, $A(A + B) = A$ — absorption.
   - $A + \overline{A}B = A + B$, $A(\overline{A} + B) = AB$.
   - $(A + B)(A + C) = A + BC$.
   - $1 + X = 1$, $0 \cdot X = 0$ — null (annulment) laws.

   </details>

14. **According to Boolean algebra the value of: (A + AB) \cdot (B + AB) is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
   A) A  
   B) B  
   C) AB  
   D) 1

   answer: C — AB  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) AB.** Absorption reduces $A + AB$ to A and $B + AB$ to B, so the product is $A \cdot B = AB$.

   The **absorption law** $X + XY = X$ works because $X + XY = X(1 + Y)$ and $1 + Y = 1$. In words: if X is 1 the result is 1, and if X is 0 the term XY is also 0, so XY never changes the answer.

   - Step 1: $A + AB = A(1 + B) = A \cdot 1 = A$.
   - Step 2: $B + AB = B(1 + A) = B \cdot 1 = B$.
   - Step 3: $(A + AB)(B + AB) = A \cdot B = AB$.

   Check: the product is 1 only when both brackets are 1, which needs A = 1 and B = 1. That is exactly AB.

   **Why the other options are wrong:**
   - **A)** A ignores B; for A = 1, B = 0 the expression is $1 \cdot 0 = 0$, not 1.
   - **B)** B ignores A; for A = 0, B = 1 the expression is $0 \cdot 1 = 0$, not 1.
   - **D)** 1 would need the expression to be true for every input, but it is 0 for three inputs.

   **Remember for the exam:**

   | Law | Form |
   |---|---|
   | Absorption | $A + AB = A$, $A(A + B) = A$ |
   | Redundancy | $A + \overline{A}B = A + B$ |
   | Distributive (OR over AND) | $A + BC = (A + B)(A + C)$ |
   | Idempotent | $A + A = A$, $AA = A$ |
   | Null | $A + 1 = 1$, $A \cdot 0 = 0$ |

   </details>

15. **Which of the following is the simplified version of Boolean function F = Y(X + XY)** *[49th Special BCS nipu bhai mcq 228]*  
   (a) X.Y  
   (b) X.Y'  
   (c) X'Y'  
   (d) X'Y

   answer: a — X.Y  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) X.Y.** Inside the bracket, $X + XY = X$ by absorption, so $F = Y \cdot X = XY$.

   - Step 1: Absorption law: $X + XY = X(1 + Y) = X \cdot 1 = X$.
   - Step 2: So $F = Y(X + XY) = Y \cdot X$.
   - Step 3: AND is commutative, so $YX = XY$.

   Another way: expand first. $F = YX + XYY = XY + XY = XY$, using $YY = Y$ and $XY + XY = XY$ (idempotent law).

   | X | Y | X + XY | F |
   |---|---|---|---|
   | 0 | 0 | 0 | 0 |
   | 0 | 1 | 0 | 0 |
   | 1 | 0 | 1 | 0 |
   | 1 | 1 | 1 | 1 |

   **Why the other options are wrong:**
   - **(b) $X.Y'$** is 1 for X = 1, Y = 0, but F = 0 there.
   - **(c) $X'Y'$** is 1 for X = 0, Y = 0, but F = 0 there.
   - **(d) $X'Y$** is 1 for X = 0, Y = 1, but F = 0 there.

   **Remember for the exam:**
   - $X + XY = X$ and $X(X + Y) = X$ — absorption.
   - $XX = X$ and $X + X = X$ — idempotent.
   - $XY = YX$ and $X + Y = Y + X$ — commutative.
   - $X + X'Y = X + Y$ — redundancy rule.

   </details>

16. **Which of the following is the simplified version of boolean function** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   F = Y (X + XY)? (49th Special BCS-2025 Computer Science (971)) [nipu bhai mcq 838]

   (a) X  
   (b) YX  
   (c) X.Y  
   (d) X.Y

   answer: b — YX  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) YX** (that is, XY). Inside the bracket, $X + XY = X$ by absorption, so $F = Y \cdot X = YX$. Note: options (c) and (d) are both printed as "X.Y", which is the same function as YX, so the option set is faulty; (b) is the key's choice.

   - Step 1: Absorption: $X + XY = X(1 + Y) = X$, since $1 + Y = 1$.
   - Step 2: $F = Y \cdot X = YX$.
   - Step 3: AND is commutative, so $YX = XY = X.Y$.

   Because $YX = X.Y$, options (b), (c) and (d) all describe the same function. Only (a) X is truly wrong: for X = 1, Y = 0, X is 1 but F = 0.

   | X | Y | F = Y(X + XY) |
   |---|---|---|
   | 0 | 0 | 0 |
   | 0 | 1 | 0 |
   | 1 | 0 | 0 |
   | 1 | 1 | 1 |

   F is 1 only when both X and Y are 1, which is the AND function XY.

   **Remember for the exam:**
   - Absorption: $X + XY = X$, $X(X + Y) = X$.
   - Commutative: $XY = YX$, so the order of letters in a product does not matter.
   - Identity: $X \cdot 1 = X$, $X + 0 = X$; null: $1 + Y = 1$.
   - When two options are the same expression written differently, both are right; pick the one the key uses.

   </details>

## Sequential Circuits (Flip-Flops) (14)

1. **In a JK flip-flop, if J = 0, K = 1 and the current state is Q = 1, what will be the next output after one clock pulse?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) Q will remain 1; Q' will remain 0  
   (b) Q will toggle to 0; Q' will toggle to 1  
   (c) Q will be reset to 0; Q' will be set to 1  
   (d) The output will be undefined

   answer: c — Q will be reset to 0; Q' will be set to 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Q will be reset to 0; Q' will be set to 1.** In a JK flip-flop, J = 0 and K = 1 is the **reset** input, so after the clock pulse Q = 0 and Q' = 1, whatever the old state was.

   A **JK flip-flop** is a clocked 1-bit memory with two inputs. J works like "set" and K works like "reset". It changes state only on the active clock edge. Its four input combinations are:

   | J | K | Q(next) | Mode |
   |---|---|---|---|
   | 0 | 0 | Q | No change (hold) |
   | 0 | 1 | 0 | Reset |
   | 1 | 0 | 1 | Set |
   | 1 | 1 | $\overline{Q}$ | Toggle |

   Here J = 0, K = 1, so the flip-flop resets: Q becomes 0 and its complement Q' becomes 1. The present state Q = 1 does not matter for reset; it is only given to make the change visible (1 → 0).

   **Why the other options are wrong:**
   - **(a) Q remains 1** — that is the hold mode, which needs J = 0, K = 0.
   - **(b) Q toggles to 0** — the result looks the same here, but toggling is the J = 1, K = 1 mode. With J = 0, K = 1 the action is called reset, and it would give Q = 0 even if Q was already 0.
   - **(d) Undefined** — the JK flip-flop has no undefined input. The forbidden S = R = 1 case belongs to the SR flip-flop; JK turns it into toggle.

   **Remember for the exam:**
   - JK characteristic equation: $Q_{next} = J\overline{Q} + \overline{K}Q$.
   - SR: S = R = 1 is invalid; D: $Q_{next} = D$; T: $Q_{next} = T \oplus Q$.
   - J = K = 1 with a long clock pulse causes the **race-around** problem; a master-slave JK or edge triggering fixes it.

   </details>

2. **Which sequential circuit stores one bit of information?** *[Officer (IT) 2026 nipu bhai mcq 221], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805]*  
   (a) Encoder  
   (b) Multiplexer  
   (c) Flip-Flop  
   (d) Decoder

   answer: c — Flip-Flop  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Flip-Flop.** A flip-flop is a sequential circuit with two stable states, so it can store exactly one bit (0 or 1).

   A **sequential circuit** is a circuit whose output depends on the present inputs **and** on what was stored before (its *state*). To keep that state it needs a memory element. The simplest memory element is the **flip-flop**: a bistable circuit that stays at 0 or 1 until a clock edge and its inputs tell it to change. One flip-flop = one bit. Registers, counters and static RAM cells are built from flip-flops or latches.

   **Why the other options are wrong:**
   - **(a) Encoder** — a combinational circuit that converts one active input line out of $2^n$ into an n-bit code (e.g. 8-to-3). It stores nothing.
   - **(b) Multiplexer** — a combinational "data selector" that sends one of many inputs to a single output using select lines. It stores nothing.
   - **(d) Decoder** — a combinational circuit that converts an n-bit code into one active line out of $2^n$ outputs. It stores nothing.

   **Remember for the exam:**

   | Circuit | Type | Job |
   |---|---|---|
   | Flip-flop / latch | Sequential | Stores 1 bit |
   | Register | Sequential | Stores n bits (n flip-flops) |
   | Counter | Sequential | Counts clock pulses |
   | Encoder | Combinational | $2^n$ lines → n-bit code |
   | Decoder | Combinational | n-bit code → $2^n$ lines |
   | Multiplexer | Combinational | Many inputs → 1 output |
   | Demultiplexer | Combinational | 1 input → many outputs |

   - A latch is level-triggered; a flip-flop is edge-triggered.

   </details>

3. **In J-K Flip Flop, when J = 1 K = 1 which mode is used?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Set Mode  
   (b) Reset Mode  
   (c) Toggle Mode  
   (d) No Change Mode

   answer: c — Toggle Mode  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Toggle Mode.** When J = 1 and K = 1, a JK flip-flop flips its output on every clock pulse: Q becomes $\overline{Q}$.

   A **JK flip-flop** is an improved SR flip-flop. In the SR flip-flop, S = R = 1 is forbidden because the output becomes unpredictable. The JK design feeds the outputs back to the input gates, so J = K = 1 does something useful instead: it **toggles** (complements) the stored bit. If Q was 0 it becomes 1; if Q was 1 it becomes 0.

   | J | K | Q(next) | Mode |
   |---|---|---|---|
   | 0 | 0 | Q | No change (hold) |
   | 0 | 1 | 0 | Reset |
   | 1 | 0 | 1 | Set |
   | 1 | 1 | $\overline{Q}$ | Toggle |

   **Why the other options are wrong:**
   - **(a) Set mode** is J = 1, K = 0 (Q becomes 1).
   - **(b) Reset mode** is J = 0, K = 1 (Q becomes 0).
   - **(d) No change mode** is J = 0, K = 0 (Q keeps its value).

   **Remember for the exam:**
   - Tie J and K together and you get a **T (toggle) flip-flop**; with T = 1 it divides the clock frequency by 2.
   - Join J to K through a NOT gate (K = J') and you get a **D flip-flop**.
   - With J = K = 1 and a clock pulse longer than the gate delay, the output may toggle many times: the **race-around condition**. Fix: master-slave JK or edge triggering.
   - JK characteristic equation: $Q_{next} = J\overline{Q} + \overline{K}Q$.

   </details>

4. **The number of states in a 4-bit BCD ripple counter is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 4  
   (b) 10  
   (c) 16  
   (d) 5

   answer: b — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 10.** A BCD (decade) counter counts 0000 to 1001 (0 to 9) and then resets to 0000, so it has 10 states, even though its four flip-flops could hold 16.

   **BCD** means Binary-Coded Decimal: each decimal digit 0–9 is written as a 4-bit binary number. A BCD counter is therefore a **MOD-10** (decade) counter. A plain 4-bit ripple counter would count 0 to 15 ($2^4 = 16$ states). To stop at 9, extra logic watches for the count 1010 (decimal 10). In a ripple counter a NAND gate detects $Q_3 = 1$ and $Q_1 = 1$ and clears all flip-flops, so the count jumps back to 0000. The six codes 1010 to 1111 are unused (invalid) states.

   **Why the other options are wrong:**
   - **(a) 4** is the number of flip-flops, not the number of states.
   - **(c) 16** is the number of states of a full 4-bit binary (MOD-16) counter, not a BCD counter.
   - **(d) 5** would be a MOD-5 counter (3 flip-flops); it has nothing to do with BCD.

   **Remember for the exam:**
   - n flip-flops → maximum $2^n$ states (MOD-$2^n$), count range 0 to $2^n - 1$.
   - Flip-flops needed for MOD-N: the smallest n with $2^n \ge N$. MOD-10 → 4 flip-flops.
   - Decade counter = MOD-10 = BCD counter; it divides the clock frequency by 10.
   - Ring counter with n flip-flops: n states. Johnson (twisted-ring) counter with n flip-flops: 2n states.

   </details>

5. **Basic difference between combinational and sequential circuits lies in:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Feedback used  
   (b) Logic gates used  
   (c) Inputs  
   (d) None of the above

   answer: a — Feedback used  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Feedback used.** A sequential circuit feeds its stored state (output) back to its input through memory elements, so its output depends on past inputs as well as present ones. A combinational circuit has no feedback and no memory.

   A **combinational circuit** (adder, multiplexer, decoder) calculates its output only from the inputs present right now. If you know the inputs, you know the output.

   A **sequential circuit** (flip-flop, counter, register) also remembers something from the past, called its **state**. This memory is made by a **feedback path**: the output of the memory elements is sent back into the combinational logic, which then decides the next state. So the basic structural difference is the feedback loop, which creates memory.

   ![Block diagram of a sequential circuit: a combinational circuit block whose next-state output goes to flip-flop memory elements, and the present state is fed back into the combinational circuit; a clock drives the memory](images/dld-sequential-circuit-block-diagram.webp)
   *Figure: Sequential circuit = combinational logic + memory elements connected by a feedback path. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Logic gates used** — both kinds are built from the same gates (AND, OR, NOT, NAND, NOR).
   - **(c) Inputs** — both kinds take the same sort of binary inputs.
   - **(d) None of the above** — wrong because (a) is the difference.

   **Remember for the exam:**

   | Feature | Combinational | Sequential |
   |---|---|---|
   | Output depends on | Present inputs only | Present inputs + past state |
   | Memory | No | Yes (flip-flops/latches) |
   | Feedback | No | Yes |
   | Clock | Not needed | Usually needed (synchronous) |
   | Examples | Adder, MUX, decoder, encoder | Flip-flop, counter, register, FSM |

   </details>

6. **In which flip flop the present input will be the next output?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) S-R  
   (b) J-K  
   (c) D  
   (d) T

   answer: c — D  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) D.** In a D (data) flip-flop the next output equals the present input: $Q_{next} = D$. On the clock edge, the value on D is simply copied to Q.

   The **D flip-flop** has just one data input. It is made from an SR or JK flip-flop by putting a NOT gate between the two inputs (S = D, R = D'). This way the inputs can never be equal, so the forbidden SR state and the hold state both disappear. Only two actions remain: D = 0 stores 0, D = 1 stores 1. Because it holds the data for one clock period, it is also called a **delay** flip-flop.

   | D | Q(next) |
   |---|---|
   | 0 | 0 |
   | 1 | 1 |

   **Why the other options are wrong:**
   - **(a) S-R** — next state depends on both S and R and on the old Q (hold when S = R = 0); S = R = 1 is invalid.
   - **(b) J-K** — has hold, set, reset and toggle modes, so the output is not just a copy of one input.
   - **(d) T** — with T = 1 the output flips ($Q_{next} = \overline{Q}$), so it depends on the old state, not just on T.

   **Remember for the exam:**

   | Flip-flop | Characteristic equation |
   |---|---|
   | SR | $Q_{next} = S + \overline{R}Q$ (with SR = 0) |
   | JK | $Q_{next} = J\overline{Q} + \overline{K}Q$ |
   | D | $Q_{next} = D$ |
   | T | $Q_{next} = T \oplus Q$ |

   - D flip-flops are used to build registers and shift registers.

   </details>

7. **In which flip-flop will be the next output?[ কোন ফ্লিপ-ফ্লপে পরবর্তী আউটপুট (Next Output) নির্ধারিত হবে? ] __D-input__

__Q = next output__

1

1

0

0** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 499-500]]*
   (a) S-R
   (b) J-K
   (c) D
   (d) T

   answer: c — D  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) D.** In a D flip-flop the next output is simply the present D input: $Q_{n+1} = D$. The table in the question (D = 1, 1, 0, 0 and Q = 1, 1, 0, 0) shows exactly this.

   A *flip-flop* is a 1-bit memory circuit that changes its stored value only on a clock edge. The *D (Data or Delay) flip-flop* has one data input D. On the clock edge, whatever is on D is copied to Q and held until the next edge. So the next state does not depend on the old state at all.

   Why the others are wrong:
   - **(a) S-R:** the next state depends on S, R and the old Q ($Q_{n+1} = S + R'Q$), and S = R = 1 is not allowed.
   - **(b) J-K:** $Q_{n+1} = JQ' + K'Q$; J = K = 1 toggles the output, so Q is not just a copy of one input.
   - **(d) T:** $Q_{n+1} = T \oplus Q$; T = 1 flips the old value, T = 0 keeps it.

   **Remember for the exam**

   | Flip-flop | Characteristic equation | Special behaviour |
   |---|---|---|
   | SR | $Q_{n+1} = S + R'Q$ | S = R = 1 invalid |
   | JK | $Q_{n+1} = JQ' + K'Q$ | J = K = 1 toggles; race-around in level-triggered JK |
   | D | $Q_{n+1} = D$ | Used in registers, delay by one clock |
   | T | $Q_{n+1} = T \oplus Q$ | Used in counters, divides frequency by 2 |

   - A JK flip-flop with J = K = 1 behaves as a T flip-flop; a JK with K = J' behaves as a D flip-flop.

   </details>

8. **A basic memory storage element in a digital system is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) Flip-flop  
   (b) Counter  
   (c) Multiplexer  
   (d) Encoder

   answer: a — Flip-flop  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Flip-flop.** A flip-flop is a bistable circuit that stores one bit, and it is the basic storage element of sequential logic: registers, counters and memories are built from it.

   A **flip-flop** has two stable states, 0 and 1. It keeps its state until a clock edge together with its inputs tells it to change, so it "remembers" one bit. Group n flip-flops together and you get an n-bit **register**. Connect them so they change in a fixed sequence and you get a **counter**. Static RAM (SRAM) cells use the same latch idea. That is why the flip-flop is called the basic memory element.

   **Why the other options are wrong:**
   - **(b) Counter** — it does store a count, but it is built *from* flip-flops, so it is not the basic element.
   - **(c) Multiplexer** — a combinational data selector with no memory.
   - **(d) Encoder** — a combinational code converter with no memory.

   **Remember for the exam:**
   - 1 flip-flop = 1 bit; a register of n flip-flops stores n bits.
   - **Latch** = level-triggered (transparent while enable is active); **flip-flop** = edge-triggered (changes only at the clock edge).
   - SRAM cell = 6 transistors forming a latch, no refresh needed; DRAM cell = 1 transistor + 1 capacitor, needs refresh.
   - Types: SR, JK, D, T; master-slave JK removes race-around.

   </details>

9. **Which one is the output of the following digital logic circuit?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
   ```
   A ---------------------+-----------------+
   |                 |
   |    +-------+    |
   +---|        |    |
   |   AND  |----+
   B -----------\             |        |    |
   >-----------|        |    |   +-------+
   C -----------/            +-------+    +---|       |
   |                              |   OR  |----
   |           +-------+    +---|       |
   +----------|        |    |   +-------+
   |   AND  |----+
   |        |
   -------------------------|        |
   +-------+
   ```
   a) AB+A(B+C) + C(B+C)  
   b) AB+A(B+C) + B(B+C)  
   c) AC+A(B+C) + B(B+C)  
   d) BC+C(B+C) + B(B+C)

   answer: b — AB+A(B+C) + B(B+C)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) AB + A(B + C) + B(B + C).** The (garbled) diagram shows B and C going into an OR gate to form (B + C), that sum feeding two AND gates, and an OR gate at the end. This is the standard textbook circuit for $AB + A(B + C) + B(B + C)$, which simplifies to $B + AC$.

   How to read such a circuit: name the output of every gate from left to right.

   - Step 1: OR gate with inputs B and C → $B + C$.
   - Step 2: AND gate with A and $(B + C)$ → $A(B + C)$.
   - Step 3: AND gate with B and $(B + C)$ → $B(B + C)$.
   - Step 4: AND gate with A and B → $AB$.
   - Step 5: The final OR gate adds the three products → $AB + A(B + C) + B(B + C)$.

   The same expression is a classic simplification exercise:
   - $B(B + C) = BB + BC = B + BC = B$ (absorption).
   - $A(B + C) = AB + AC$.
   - So the total is $AB + AB + AC + B = AB + AC + B = B + AC$ (because $AB + B = B$).

   So the whole circuit can be replaced by one AND gate (AC) and one OR gate.

   **Why the other options are wrong:**
   - **a)** uses $C(B + C)$; the second AND gate gets B, not C.
   - **c)** uses $AC$ for the first product; the first AND gate gets A and B.
   - **d)** has no A-term at all, but input A clearly enters the circuit.

   **Remember for the exam:**
   - $X(X + Y) = X$ and $X + XY = X$ — absorption.
   - $X + YZ = (X + Y)(X + Z)$ — distributive.
   - AND gates feeding a final OR gate give a sum-of-products style expression.

   </details>

10. **A binary counter is being pulsed by a 256 kHz clock signal. The output frequency from the last flip flop is 2kHz. Which one of the following is the counting range?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   a) 0 to 255  
   b) 0 to 128  
   c) 0 to 127  
   d) None of the above

   answer: c — 0 to 127  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 0 to 127.** Each flip-flop divides the frequency by 2. Since $256 \text{ kHz} \div 2 \text{ kHz} = 128 = 2^7$, the counter has 7 flip-flops, and a 7-bit counter counts from 0 to $2^7 - 1 = 127$.

   In a binary (ripple) counter, every flip-flop toggles once for every two pulses it receives, so its output frequency is half of its input frequency. After n flip-flops:

   $$f_{out} = \frac{f_{clock}}{2^n}$$

   - Step 1: Division ratio = $256 / 2 = 128$.
   - Step 2: $2^n = 128$, so $n = 7$ flip-flops.
   - Step 3: A 7-bit counter has $2^7 = 128$ states, i.e. MOD-128.
   - Step 4: Counting range = 0 to $128 - 1$ = **0 to 127** (binary 0000000 to 1111111).

   ![Three-bit ripple counter built from JK flip-flops with J and K tied high; each flip-flop's output clocks the next one](images/dld-3-bit-ripple-counter-jk.jpg)
   *Figure: A 3-bit ripple counter; each stage halves the frequency of the one before it. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a) 0 to 255** needs 8 flip-flops (256 states), giving $256/256 = 1$ kHz at the last stage.
   - **b) 0 to 128** is 129 states, which is not a power of 2, so a plain binary counter cannot give it.
   - **d) None of the above** is wrong because (c) is correct.

   **Remember for the exam:**
   - n flip-flops → MOD-$2^n$, range 0 to $2^n - 1$, last output = $f/2^n$.
   - A MOD-N counter divides the clock frequency by N.
   - Ripple counter = asynchronous (each FF clocked by the previous FF); synchronous counter = all FFs share one clock (faster, no ripple delay).
   - Ripple counter maximum clock: $f_{max} = 1 / (n \cdot t_{pd})$.

   </details>

11. **How much data a flip flop can store?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   a) 4-bit data  
   b) 1-bit data  
   c) 3-bit data  
   d) 3-bit data

   answer: b — 1-bit data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 1-bit data.** A flip-flop has two stable states (0 and 1), so it stores exactly one binary digit (bit).

   A **flip-flop** is a bistable circuit: it can sit in state 0 or state 1 and stays there until a clock edge and its inputs change it. Two possible states can represent only one bit of information. To store more bits, you use more flip-flops: a 4-bit register needs 4 flip-flops, an 8-bit register needs 8.

   **Why the other options are wrong:**
   - **a) 4-bit data** needs four flip-flops (a 4-bit register), not one.
   - **c) / d) 3-bit data** (printed twice) needs three flip-flops.

   **Remember for the exam:**
   - 1 flip-flop = 1 bit; n flip-flops = n bits and $2^n$ possible states.
   - A **register** is a group of flip-flops sharing one clock.
   - Flip-flops are the basic memory element of sequential circuits.
   - Bit → nibble (4 bits) → byte (8 bits) → word (CPU-dependent, e.g. 32 or 64 bits).

   </details>

12. **যে বর্তনী ১-বিট ডাটা সংরক্ষণ করতে পারে তা হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) রেজিস্টার  
   B) এনকোডার  
   C) ডিকোডার  
   D) ফ্লিপ-ফ্লপ

   answer: D — ফ্লিপ-ফ্লপ  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) ফ্লিপ-ফ্লপ (flip-flop).** A flip-flop is the basic circuit that stores exactly one bit (0 or 1).

   A flip-flop is a *bistable* circuit. Bistable means it has two stable states, and it stays in one of them until an input tells it to change. One state stands for 0 and the other for 1, so one flip-flop remembers one bit. Because it remembers, it is a *sequential* circuit (its output depends on the present input and on what it stored before).

   **Why the other options are wrong:**
   - **A) Register (রেজিস্টার):** a register is a *group* of flip-flops. An n-bit register uses n flip-flops and stores n bits, not just one.
   - **B) Encoder (এনকোডার):** a combinational circuit that turns one active input line into a binary code. It has no memory.
   - **C) Decoder (ডিকোডার):** a combinational circuit that turns an n-bit code into one of 2ⁿ output lines. It has no memory either.

   **Remember for the exam:**

   | Circuit | Stores | Type |
   |---|---|---|
   | Latch / flip-flop | 1 bit | Sequential |
   | n-bit register | n bits (n flip-flops) | Sequential |
   | Counter | a count (flip-flops + logic) | Sequential |
   | Encoder, decoder, MUX, adder | nothing | Combinational |

   - A latch is level-triggered; a flip-flop is edge-triggered (changes only on a clock edge).
   - Common flip-flop types: SR, JK, D and T.

   </details>

13. **A register circuit is not used in** *[ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) digital clocks  
   (b) computers  
   (c) RAM  
   (d) none of these

   answer: d — none of these  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) none of these.** Registers are used in digital clocks, in computers and in RAM, so there is no option where a register is *not* used.

   A *register* is a small group of flip-flops that holds a few bits together, for example 8 flip-flops for one 8-bit byte. A *flip-flop* is a one-bit memory cell. Registers are everywhere in digital systems because almost every system needs to hold a value for a short time.

   **Why the other options are wrong:**
   - **(a) Digital clocks:** a digital clock keeps the time in counters, and a counter is a register whose value goes up on every clock pulse. So registers are used.
   - **(b) Computers:** the CPU has many registers, such as the program counter (PC), instruction register (IR), accumulator and general-purpose registers. So registers are used.
   - **(c) RAM:** RAM chips use address and data registers (buffers) to hold the address and the word being read or written, and static RAM cells are themselves latch-based storage. So registers are used.

   **Remember for the exam:**
   - Register = group of flip-flops; an n-bit register needs n flip-flops.
   - Shift registers by data movement: SISO, SIPO, PISO, PIPO (S = serial, P = parallel).
   - Common CPU registers: PC (address of the next instruction), IR (current instruction), MAR (memory address), MDR/MBR (memory data), accumulator.
   - Registers are the fastest storage in the memory hierarchy: registers > cache > main memory (RAM) > secondary storage.

   </details>

14. **The main difference between a latch (L) and a flip flop (FF) is:** *[49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) FF is level-triggered, L is edge-triggered  
   (b) FF is edge-triggered, L is level-triggered  
   (c) FF cannot store data but L can  
   (d) L can store more data than a FF

   answer: b — FF is edge-triggered, L is level-triggered  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) FF is edge-triggered, L is level-triggered.** A latch reacts for the whole time its enable signal is at the active level, while a flip-flop reacts only at the instant the clock changes.

   Both a latch and a flip-flop store one bit. The difference is *when* they are allowed to change:
   - A **latch** is *level-triggered* (level-sensitive). While the enable input is high (or low, for an active-low latch), the output follows the input. Any change on the input during that time passes straight through. The latch is said to be *transparent*.
   - A **flip-flop** is *edge-triggered*. It samples the input only on a clock edge, either the rising edge (0 to 1) or the falling edge (1 to 0). Between edges the output does not change, even if the input changes.

   Because of this, flip-flops are preferred in synchronous circuits such as counters and registers, where everything must change at the same moment.

   **Why the other options are wrong:**
   - **(a)** It swaps the two: a latch is the level-triggered one.
   - **(c)** Both a latch and a flip-flop store data; that is their whole purpose.
   - **(d)** Both store exactly one bit, so neither stores more.

   **Remember for the exam:**

   | Point | Latch | Flip-flop |
   |---|---|---|
   | Triggering | Level | Edge (rising or falling) |
   | Clock | Enable signal, may have no clock | Needs a clock |
   | Speed | Faster | Slightly slower |
   | Problem | Glitches pass through while enabled | Race-around in JK is solved by edge or master-slave |
   | Basic gates | Built from NAND or NOR (SR latch) | Built from latches (master-slave) |

   - The SR latch has a forbidden state: S = R = 1 for the NOR version.

   </details>

## Combinational Circuits (MUX, Decoder) (9)

1. **An Encoder converts:** *[Officer (IT) 2026 nipu bhai mcq 215], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Binary to Decimal  
   (b) Multiple input lines into a coded output  
   (c) Analog to Digital  
   (d) Serial to Parallel

   answer: b — Multiple input lines into a coded output  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Multiple input lines into a coded output.** An encoder takes up to 2ⁿ input lines, finds the one that is active (1), and outputs its n-bit binary code.

   An *encoder* is a combinational circuit (its output depends only on the present inputs; it has no memory). For example, an 8-to-3 (octal-to-binary) encoder has 8 inputs D0–D7. If only D5 is 1, the output is 101, the binary code for 5. Inside, each output bit is simply an OR of the input lines whose number has a 1 in that bit position.

   ![Block diagram of an 8 x 3 encoder with eight inputs D0 to D7 and three outputs X, Y, Z](images/dld-octal-to-binary-encoder.png)
   *Figure: 8-to-3 (octal-to-binary) encoder. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Binary to Decimal:** that is closer to what a *decoder* does (n-bit code in, one of 2ⁿ lines out).
   - **(c) Analog to Digital:** that is the job of an ADC (analog-to-digital converter).
   - **(d) Serial to Parallel:** that is done by a SIPO shift register.

   **Remember for the exam:**

   | Circuit | Inputs | Outputs | Job |
   |---|---|---|---|
   | Encoder | 2ⁿ | n | Active line → binary code |
   | Decoder | n | 2ⁿ | Binary code → one active line |
   | Multiplexer | 2ⁿ data + n select | 1 | Many-to-one selector |
   | Demultiplexer | 1 data + n select | 2ⁿ | One-to-many distributor |

   - A *priority encoder* gives the code of the highest-priority active input when more than one input is 1.
   - Encoder = reverse of decoder; MUX = reverse of DEMUX.

   </details>

2. **A programmable logic array is mainly used for:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) Custom sequential circuits  
   (b) Memory  
   (c) Custom combinational circuits  
   (d) Fixed logic

   answer: c — Custom combinational circuits  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Custom combinational circuits.** A PLA has a programmable AND array followed by a programmable OR array, so it can build any set of sum-of-products (SOP) functions; it has no flip-flops, so it makes combinational logic.

   A *Programmable Logic Array (PLA)* is a chip whose connections the user can program. The inputs (and their complements) go into an array of AND gates that make the *product terms* you choose. These product terms then go into an array of OR gates that add them into the output functions. An SOP expression is exactly "OR of ANDs", so a PLA can realise several custom SOP functions at once. Since there is no storage element, the output depends only on the current inputs, which is the definition of a *combinational* circuit.

   ![PLA block diagram showing n inputs passing through fuses into k AND gates (product terms), then through fuses into m OR gates (sum terms), giving m outputs](images/dld-pla-block-diagram.webp)
   *Figure: PLA block diagram with programmable AND and OR arrays. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Custom sequential circuits:** sequential circuits need memory (flip-flops); a plain PLA has none.
   - **(b) Memory:** storing data is the job of RAM/ROM, not a PLA.
   - **(d) Fixed logic:** the whole point of a PLA is that its logic is *programmable*, not fixed.

   **Remember for the exam:**

   | Device | AND array | OR array |
   |---|---|---|
   | PROM | Fixed (full decoder) | Programmable |
   | PAL | Programmable | Fixed |
   | PLA | Programmable | Programmable |

   - PLA is the most flexible but slower and costlier than PAL.
   - CPLD and FPGA are larger programmable devices; FPGAs also contain flip-flops, so they can make sequential circuits.

   </details>

3. **How many select line would be there if the inputs of a MUX are 8?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3.** A multiplexer with 2ⁿ inputs needs n select lines, and 8 = 2³, so it needs 3 select lines.

   A *multiplexer (MUX)* is a combinational circuit that picks one of many input lines and sends it to a single output. The *select lines* carry a binary number that says which input to pick. With n select lines you can write 2ⁿ different numbers, so you can name 2ⁿ inputs. For 8 inputs (I0 to I7) you need the numbers 000 to 111, which is 3 bits.

   ![Block diagram of a 4 x 1 multiplexer with inputs I0 to I3, select lines S0 and S1 and one output Y](images/dld-4x1-multiplexer-block-diagram.png)
   *Figure: A 4×1 MUX needs 2 select lines; an 8×1 MUX needs 3 in the same way. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 2:** 2 select lines can choose among only 2² = 4 inputs.
   - **(c) 4:** 4 select lines would serve 2⁴ = 16 inputs.
   - **(d) 5:** 5 select lines would serve 2⁵ = 32 inputs.

   **Remember for the exam:**

   | MUX size | Select lines |
   |---|---|
   | 2×1 | 1 |
   | 4×1 | 2 |
   | 8×1 | 3 |
   | 16×1 | 4 |
   | 32×1 | 5 |

   - Formula: select lines = log₂(number of inputs).
   - A MUX is also called a *data selector*; a DEMUX is a *data distributor* (1 input, 2ⁿ outputs, n select lines).
   - An 8×1 MUX can implement any Boolean function of 3 variables (or of 4 variables using one variable at the data inputs).

   </details>

4. **How many select lines will there be if a MUX has 8 inputs?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3.** The select lines of a MUX must form a binary number that can name every input, so select lines = log₂(inputs) = log₂ 8 = 3.

   A *multiplexer (MUX)* sends one of its many inputs to a single output. Which input goes through is decided by the *select lines*. Each select line is one bit, and n bits can make 2ⁿ different patterns. For 8 inputs we need 8 patterns (000, 001, …, 111), which takes 3 bits, since 2³ = 8. For example, select = 101 passes input I5 to the output.

   **Why the other options are wrong:**
   - **(a) 2:** gives only 2² = 4 patterns, too few for 8 inputs.
   - **(c) 4:** gives 16 patterns, which suits a 16×1 MUX.
   - **(d) 5:** gives 32 patterns, which suits a 32×1 MUX.

   **Remember for the exam:**
   - 2ⁿ×1 MUX → n select lines; 1×2ⁿ DEMUX → n select lines.
   - n-to-2ⁿ decoder → n inputs, 2ⁿ outputs; 2ⁿ-to-n encoder → 2ⁿ inputs, n outputs.
   - Bigger MUXes can be built from smaller ones: an 8×1 MUX needs two 4×1 MUXes plus one 2×1 MUX.
   - MUX, DEMUX, encoder and decoder are all combinational circuits (no memory).

   </details>

5. **A decoder has four input lines. How many output lines will be there?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 32

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 16.** A decoder with n inputs has 2ⁿ outputs, so 4 inputs give 2⁴ = 16 output lines.

   A *decoder* is a combinational circuit that reads an n-bit binary code and turns on exactly one output line, the one whose number matches the code. Four input bits can form 16 different codes (0000 to 1111), so a full decoder needs 16 outputs, one for each code. For example, input 1010 turns on output 10 only. This is called a 4-to-16 line decoder.

   ![Block diagram of an N to 2 to the power N decoder with N input lines on the left and 2 to the power N output lines on the right](images/dld-n-to-2n-decoder-block-diagram.jpg)
   *Figure: An n-to-2ⁿ decoder. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 4:** that is just the number of inputs, not the number of codes.
   - **(b) 8:** 8 outputs belong to a 3-to-8 decoder (2³ = 8).
   - **(d) 32:** 32 outputs need 5 inputs (2⁵ = 32).

   **Remember for the exam:**

   | Decoder | Outputs |
   |---|---|
   | 2-to-4 | 4 |
   | 3-to-8 | 8 |
   | 4-to-16 | 16 |

   - BCD-to-decimal decoder: 4 inputs but only 10 outputs (codes 1010–1111 are unused).
   - A decoder with an enable input works as a DEMUX.
   - Each decoder output is one *minterm*, so a decoder plus OR gates can build any Boolean function.

   </details>

6. **How many select line would be there if the inputs of a MUX are 8?[ একটি MUX (Multiplexer)-এর ইনপুট সংখ্যা ৮ হলে সিলেক্ট লাইন কয়টি হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 505]]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3.** A multiplexer with $2^n$ inputs needs n select lines, and $2^3 = 8$, so an 8-input MUX needs 3 select lines.

   A *multiplexer (MUX)* is a data selector: it has many data inputs and one output. The *select lines* carry a binary number that says which input goes to the output. With n select lines you can form $2^n$ different binary numbers, so you can choose among $2^n$ inputs. For an 8-to-1 MUX the select code 000 picks input D0, 001 picks D1, and so on up to 111, which picks D7.

   Formula: number of select lines = $\log_2(\text{number of inputs}) = \log_2 8 = 3$.

   Why the others are wrong:
   - **(a) 2:** $2^2 = 4$, enough for a 4-to-1 MUX only.
   - **(c) 4:** $2^4 = 16$, for a 16-to-1 MUX.
   - **(d) 5:** $2^5 = 32$, for a 32-to-1 MUX.

   **Remember for the exam**

   | MUX | Select lines | Outputs |
   |---|---|---|
   | 2:1 | 1 | 1 |
   | 4:1 | 2 | 1 |
   | 8:1 | 3 | 1 |
   | 16:1 | 4 | 1 |

   - A *demultiplexer (DEMUX)* does the reverse: 1 input, $2^n$ outputs, n select lines.
   - A 2^n:1 MUX can implement any Boolean function of n variables (and of n + 1 variables with one variable on the data inputs).
   - Building a 16:1 MUX from 4:1 MUXes needs 5 of them.

   </details>

7. **A decoder has four input lines. How many output lines will be there?[ একটি ডিকোডারের চারটি ইনপুট লাইন আছে। এর আউটপুট লাইন কয়টি হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 505]]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 32

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 16.** An n-input binary decoder has $2^n$ output lines, so 4 inputs give $2^4 = 16$ outputs.

   A *decoder* is a combinational circuit that turns an n-bit binary code into exactly one active output line. Each possible input combination switches on its own output. Four input bits can form 16 different combinations (0000 to 1111), so the decoder needs 16 outputs, one for each. This is called a 4-to-16 decoder.

   ![Block diagram of an N to 2 to the power N decoder with N inputs and 2^N outputs](images/dld-n-to-2n-decoder-block-diagram.jpg)
   *Figure: An n-to-2^n decoder. Source: GeeksforGeeks.*

   Why the others are wrong:
   - **(a) 4:** same as the number of inputs; that would not cover all 16 combinations.
   - **(b) 8:** $2^3$, the output count of a 3-to-8 decoder.
   - **(d) 32:** $2^5$, the output count of a 5-to-32 decoder.

   **Remember for the exam**
   - Decoder: n inputs → $2^n$ outputs. Encoder: $2^n$ inputs → n outputs (reverse job).
   - A 4-to-16 decoder can be built from two 3-to-8 decoders, or from five 2-to-4 decoders (one in front, four behind).
   - Each decoder output is one *minterm*, so a decoder plus OR gates can implement any Boolean function.
   - A decoder with an enable input can work as a demultiplexer.
   - Memory address decoding uses decoders to select one memory chip or row.

   </details>

8. **নিম্নে অঙ্কিত 4x1 Multiplexer এর আউটপুট লিখুন।** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [bitbox it book 477]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer (general form):** A 4×1 multiplexer gives $Y = \overline{S_1}\,\overline{S_0}\,I_0 + \overline{S_1}\,S_0\,I_1 + S_1\,\overline{S_0}\,I_2 + S_1\,S_0\,I_3$. The figure with the actual inputs is missing from this entry, so the specific output cannot be worked out; put the given input values into this equation to get it.

   A **multiplexer (MUX)** is a data selector. It has many data inputs, some select (control) lines, and one output. The select lines choose which single input is passed to the output. A MUX with $2^n$ inputs needs $n$ select lines, so a 4×1 MUX has 4 inputs ($I_0$–$I_3$) and 2 select lines ($S_1, S_0$).

   ![Block diagram of a 4 to 1 multiplexer with inputs I0 to I3, select lines S0 and S1, and one output Y](images/dld-4x1-multiplexer-block-diagram.png)
   *Figure: 4×1 multiplexer block diagram. Source: GeeksforGeeks.*

   | $S_1$ | $S_0$ | Output $Y$ |
   |---|---|---|
   | 0 | 0 | $I_0$ |
   | 0 | 1 | $I_1$ |
   | 1 | 0 | $I_2$ |
   | 1 | 1 | $I_3$ |

   **How to solve such a question.** Often the inputs are tied to variables or constants (for example $I_0 = C$, $I_1 = \overline{C}$, $I_2 = 0$, $I_3 = 1$) and $A, B$ drive the select lines. Put each input into the equation above and simplify. In that example, $Y = \overline{A}\,\overline{B}C + \overline{A}B\overline{C} + AB$.

   **Remember for the exam**

   - $2^n$ inputs → $n$ select lines → 1 output (8×1 needs 3, 16×1 needs 4).
   - A $2^n$×1 MUX can implement any Boolean function of $n$ variables directly, or of $n+1$ variables if the extra variable is fed to the data inputs.
   - A **demultiplexer** does the opposite: 1 input to one of many outputs.
   - A MUX is also called a *data selector*; a DEMUX is a *data distributor*.

   </details>

9. **Which of the following is a combinational circuit?** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) Counter  
   (b) Flip flop  
   (c) Multiplexor  
   (d) Register

   answer: c — Multiplexor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Multiplexor.** A multiplexer's output depends only on its present data and select inputs, and it has no memory, so it is a combinational circuit.

   Digital circuits come in two families:
   - A **combinational circuit** has no memory. Its output is fixed by the current inputs only. Examples: adders, subtractors, multiplexers, demultiplexers, encoders, decoders, comparators.
   - A **sequential circuit** has memory (flip-flops or latches). Its output depends on the current inputs *and* on the stored past state. It usually needs a clock.

   A multiplexer (MUX) just routes one selected input to the output; change the inputs and the output changes at once, with nothing remembered.

   **Why the other options are wrong:**
   - **(a) Counter:** made of flip-flops and goes through a sequence of stored states, so it is sequential.
   - **(b) Flip flop:** the basic 1-bit memory element, the building block of sequential circuits.
   - **(d) Register:** a group of flip-flops that stores several bits, so it is sequential.

   **Remember for the exam:**

   | Combinational | Sequential |
   |---|---|
   | No memory, no feedback | Has memory and feedback |
   | Output = f(present inputs) | Output = f(present inputs, past state) |
   | No clock needed | Usually clocked |
   | Adder, MUX, DEMUX, encoder, decoder, comparator | Flip-flop, latch, register, counter, shift register, RAM |

   - Sequential circuits are *synchronous* (clocked, all flip-flops change together) or *asynchronous* (no common clock, e.g. ripple counter).

   </details>

## Digital Logic & Number Systems (4)

1. **When the hexadecimal value ABCD in a 32-bit register is logically shifted right by two bits, which of the following is the resulting value in hexadecimal? [ একটি 32-bit register-এ থাকা hexadecimal মান ABCD কে logically right shift করা হলো 2 bit। তাহলে resulting hexadecimal মান কোনটি হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 212]]*  
   (a) 2AF3  
   (b) 6AF3  
   (c) AF34  
   (d) EAF3

   answer: a — 2AF3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 2AF3.** A logical right shift by 2 moves every bit two places to the right and fills the two empty left bits with 0, which divides the unsigned value by 4.

   *Logical shift* means the new bits that come in are always 0 (unlike an *arithmetic* shift, which copies the sign bit). In a 32-bit register, ABCD is stored as 0000ABCD; the upper zeros stay zero after a right shift, so we only need the low 16 bits.

   **Step 1:** Write each hex digit as 4 bits.

   | Hex | A | B | C | D |
   |---|---|---|---|---|
   | Binary | 1010 | 1011 | 1100 | 1101 |

   So ABCD = `1010 1011 1100 1101`.

   **Step 2:** Shift right by 2. The two rightmost bits (`01`) fall off, and two 0s enter on the left:
   `0010 1010 1111 0011`

   **Step 3:** Regroup in fours and convert back: 0010 = 2, 1010 = A, 1111 = F, 0011 = 3. Result = **2AF3**.

   Check: ABCD (hex) = 43981, and 43981 ÷ 4 = 10995 (remainder dropped) = 2AF3 (hex).

   **Why the other options are wrong:**
   - **(b) 6AF3:** would need a 1 shifted in at bit 14; a logical shift brings in only 0s.
   - **(c) AF34:** this is ABCD shifted *left* by 2 (and cut to 16 bits).
   - **(d) EAF3:** this is the *arithmetic* right shift of a 16-bit ABCD, which copies the sign bit 1 into the empty places.

   **Remember for the exam:**
   - Logical right shift by n = unsigned division by 2ⁿ; logical left shift by n = multiplication by 2ⁿ.
   - Arithmetic right shift keeps the sign bit, so it works for signed (2's complement) numbers.
   - Circular shift (rotate) puts the bits that fall off back on the other end.

   </details>

2. **Which of the following is the Octal equivalent of the hexadecimal number 7B5? [ নিচের হেক্সাডেসিমাল সংখ্যা 7B5-এর সমতুল্য অক্টাল সংখ্যা কী হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*  
   (a) 735  
   (b) 7551  
   (c) 3665  
   (d) 7561

   answer: c — 3665  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 3665.** Convert hex to binary (4 bits per digit), then regroup the bits in threes from the right to get octal.

   Hexadecimal is base 16 and octal is base 8. Both are powers of 2 (16 = 2⁴, 8 = 2³), so binary is the easy bridge between them.

   **Step 1:** Hex to binary, 4 bits per digit.

   | Hex | 7 | B | 5 |
   |---|---|---|---|
   | Binary | 0111 | 1011 | 0101 |

   So 7B5 = `011110110101`.

   **Step 2:** Group into 3 bits from the right: `011 110 110 101`.

   **Step 3:** Each group to one octal digit: 011 = 3, 110 = 6, 110 = 6, 101 = 5. Result = **3665** (octal).

   Check through decimal: 7B5 = 7×256 + 11×16 + 5 = 1973, and 3×512 + 6×64 + 6×8 + 5 = 1536 + 384 + 48 + 5 = 1973. Both match.

   **Why the other options are wrong:**
   - **(a) 735, (b) 7551, (d) 7561:** none of these equals 1973 in decimal; they come from mixing up the groups or treating hex digits as octal digits.

   **Remember for the exam:**
   - 1 octal digit = 3 bits; 1 hex digit = 4 bits.
   - Group bits from the **right** for the integer part, and add leading zeros to fill the last group.
   - Hex letters: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.
   - Hex to octal and octal to hex always go through binary.

   </details>

3. **What is the result of the binary sum?[ নিচের বাইনারি যোগফলের ফলাফল কত? ] 10101 + 1011** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 505]]*  
   (a) 10000  
   (b) 101010  
   (c) 100000  
   (d) 111100

   answer: c — 100000  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 100000.** 10101 is 21 and 1011 is 11 in decimal; 21 + 11 = 32, and 32 in binary is 100000.

   Binary addition follows four simple rules: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, and 1 + 1 = 10 (write 0, carry 1). Also 1 + 1 + 1 = 11 (write 1, carry 1).

   Column by column, right to left:

   ```text
      carry: 1 1 1 1 1
               1 0 1 0 1
           +   0 1 0 1 1
           -------------
             1 0 0 0 0 0
   ```

   - Bit 0: 1 + 1 = 10, write 0, carry 1.
   - Bit 1: 0 + 1 + 1 = 10, write 0, carry 1.
   - Bit 2: 1 + 0 + 1 = 10, write 0, carry 1.
   - Bit 3: 0 + 1 + 1 = 10, write 0, carry 1.
   - Bit 4: 1 + 0 + 1 = 10, write 0, carry 1.
   - The last carry becomes the leading 1: **100000**.

   **Why the other options are wrong:**
   - **(a) 10000** = 16, **(b) 101010** = 42, **(d) 111100** = 60. None equals 32.

   **Remember for the exam:**
   - Powers of 2: 2⁵ = 32 = 100000, 2⁶ = 64 = 1000000.
   - Binary subtraction is usually done by adding the 2's complement.
   - A half adder adds 2 bits; a full adder adds 2 bits plus a carry-in.

   </details>

4. **Which number system is used internally by a computer? [ কম্পিউটার অভ্যন্তরে কোন সংখ্যা পদ্ধতি ব্যবহার করে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (a) Decimal  
   (b) Octal  
   (c) Binary  
   (d) Hexadecimal

   answer: c — Binary  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Binary.** A computer's circuits have only two stable states (on/off, high/low voltage), so everything inside is stored and processed as 0s and 1s.

   The *binary* number system is base 2: it uses only the digits 0 and 1. Each digit is called a *bit*. Electronic switches (transistors) are either on or off, which maps perfectly to 1 and 0. Numbers, text, pictures and instructions are all turned into bit patterns before the computer can work with them.

   **Why the other options are wrong:**
   - **(a) Decimal (base 10):** used by humans. The computer converts decimal input into binary.
   - **(b) Octal (base 8)** and **(d) Hexadecimal (base 16):** short ways for humans to *write* long binary numbers. They are not how the hardware stores data.

   **Remember for the exam:**

   | System | Base | Digits | Bits per digit |
   |---|---|---|---|
   | Binary | 2 | 0, 1 | 1 |
   | Octal | 8 | 0–7 | 3 |
   | Decimal | 10 | 0–9 | – |
   | Hexadecimal | 16 | 0–9, A–F | 4 |

   - 8 bits = 1 byte; 4 bits = 1 nibble.
   - Hex is used for memory addresses and colour codes; octal for Unix file permissions.

   </details>

## Adders & Arithmetic Circuits (3)

1. **A Full Adder has:** *[Officer (IT) 2026 nipu bhai mcq 210], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805]*  
   (a) One input and one output  
   (b) Two inputs only  
   (c) Three inputs and two outputs  
   (d) Four inputs

   answer: c — Three inputs and two outputs  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Three inputs and two outputs.** A full adder adds two bits A and B plus a carry-in (C-IN), and gives a Sum and a Carry-out (C-OUT).

   A *full adder* is a combinational circuit that adds three single bits. The third input, carry-in, is the carry coming from the previous (lower) bit position. This is what lets full adders be chained to add multi-bit numbers. Its outputs are:
   - Sum = A ⊕ B ⊕ C-IN (⊕ means XOR)
   - C-OUT = AB + B·C-IN + A·C-IN (1 when at least two inputs are 1)

   A full adder can be built from two half adders and one OR gate:

   ![Full adder built from two half adders and an OR gate: the first half adder adds A and B, the second adds that sum to C-IN, and the two carries are ORed to give C-OUT](images/dld-full-adder-using-two-half-adders.webp)
   *Figure: Full adder using two half adders. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) One input and one output:** you need at least two bits to add.
   - **(b) Two inputs only:** that describes a *half adder*, which has no carry-in.
   - **(d) Four inputs:** a full adder has three inputs, not four.

   **Remember for the exam:**

   | Circuit | Inputs | Outputs |
   |---|---|---|
   | Half adder | 2 (A, B) | 2 (Sum, Carry) |
   | Full adder | 3 (A, B, C-IN) | 2 (Sum, C-OUT) |
   | Half subtractor | 2 | 2 (Difference, Borrow) |
   | Full subtractor | 3 | 2 (Difference, Borrow) |

   - An n-bit ripple-carry (parallel) adder uses n full adders.
   - Full adder = 2 half adders + 1 OR gate.

   </details>

2. **If x, y, z are inputs to a Full Adder, the logic expression of carry out is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) x'y + x'z + yz  
   (b) x + y + z  
   (c) xy + xz + yz  
   (d) xy' + xz' + yz

   answer: c — xy + xz + yz  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) xy + xz + yz.** The carry-out of a full adder is 1 whenever at least two of its three inputs are 1, and that "majority" condition is written xy + xz + yz.

   A *full adder* adds three bits x, y and z (z is the carry-in). Look at the truth table rows where the carry-out is 1:

   | x | y | z | Sum | Carry |
   |---|---|---|---|---|
   | 0 | 1 | 1 | 0 | 1 |
   | 1 | 0 | 1 | 0 | 1 |
   | 1 | 1 | 0 | 0 | 1 |
   | 1 | 1 | 1 | 1 | 1 |

   In every one of these rows, at least two inputs are 1. A K-map of these four minterms (3, 5, 6, 7) groups into three pairs, giving **C = xy + xz + yz**. An equivalent form is C = xy + z(x ⊕ y).

   **Why the other options are wrong:**
   - **(a) x'y + x'z + yz:** with x = 1, y = 1, z = 0 it gives 0, but the carry must be 1.
   - **(b) x + y + z:** this is 1 when only one input is 1 (e.g. 1 + 0 + 0 has carry 0), so it is wrong.
   - **(d) xy' + xz' + yz:** with x = 1, y = 0, z = 0 it gives 1, but 1 + 0 + 0 has no carry.

   **Remember for the exam:**
   - Full adder: Sum = x ⊕ y ⊕ z; Carry = xy + xz + yz = xy + z(x ⊕ y).
   - Half adder: Sum = x ⊕ y; Carry = xy.
   - Half subtractor: Difference = x ⊕ y; Borrow = x'y.
   - Full subtractor: Difference = x ⊕ y ⊕ z; Borrow = x'y + x'z + yz.
   - In a carry-look-ahead adder: generate G = xy, propagate P = x ⊕ y, and Carry-out = G + P·C-in.

   </details>

3. **A half-adder circuit has:** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) 1 input, 2 outputs  
   (b) 2 inputs, 2 outputs  
   (c) 2 inputs, 1 output  
   (d) 3 inputs, 2 outputs

   answer: b — 2 inputs, 2 outputs  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2 inputs, 2 outputs.** A half adder adds two bits A and B and gives two outputs: Sum and Carry.

   A *half adder* is the simplest adding circuit. It is combinational (no memory). It is called "half" because it has no carry-in input, so it cannot accept a carry from a previous bit position. Its outputs are:
   - Sum = A ⊕ B (XOR gate)
   - Carry = A · B (AND gate)

   | A | B | Sum | Carry |
   |---|---|---|---|
   | 0 | 0 | 0 | 0 |
   | 0 | 1 | 1 | 0 |
   | 1 | 0 | 1 | 0 |
   | 1 | 1 | 0 | 1 |

   ![Half adder circuit: inputs A and B feed an XOR gate giving SUM and an AND gate giving Carry](images/dld-half-adder-xor-and-circuit.jpg)
   *Figure: Half adder made from one XOR gate and one AND gate. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 1 input, 2 outputs:** you cannot add with only one bit.
   - **(c) 2 inputs, 1 output:** it would lose the carry; 1 + 1 = 10 needs both a sum bit and a carry bit.
   - **(d) 3 inputs, 2 outputs:** that is a *full adder* (it also has a carry-in).

   **Remember for the exam:**
   - Half adder = 1 XOR + 1 AND; full adder = 2 half adders + 1 OR.
   - Half adder needs 5 NAND gates or 5 NOR gates; full adder needs 9 NAND or 9 NOR gates.
   - Half subtractor: Difference = A ⊕ B, Borrow = A'B.

   </details>

## Binary Codes (BCD, Gray, Excess-3) (2)

1. **The number of bit in BCD Code?** *[BDCCL 2022 nipu bhai mcq 229]*  
   (a) 2  
   (b) 7  
   (c) 8  
   (d) 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 4.** BCD (Binary Coded Decimal) writes each decimal digit 0–9 with its own 4-bit binary code.

   In BCD, we do not convert the whole number to binary. Instead each decimal digit is coded separately. Four bits are needed because three bits can show only 0–7, but we need up to 9 (1001). The usual BCD is the *8421 code*, named after the weights of its four bits.

   Example: 59 in BCD = 0101 1001 (5 = 0101, 9 = 1001). In plain binary, 59 = 111011.

   **Why the other options are wrong:**
   - **(a) 2:** two bits give only 4 values (0–3).
   - **(b) 7:** 7 bits is the size of ASCII, not BCD.
   - **(c) 8:** 8 bits (one byte) holds two BCD digits; this is called *packed BCD*.

   **Remember for the exam:**
   - 4 bits can make 16 codes, but BCD uses only 10 (0000–1001). The six codes 1010–1111 are *invalid* in BCD.
   - BCD addition: if a digit's sum is more than 9 (or a carry comes out), add 6 (0110) to correct it.
   - Excess-3 code = BCD + 3 (0011); it is self-complementing.
   - Gray code: only one bit changes between two consecutive numbers.
   - BCD is a weighted code; Excess-3 and Gray are unweighted.

   </details>

2. **The ________ format is usually used to store data.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   A) BCD  
   B) Decimal  
   C) Hexadecimal  
   D) Octal

   answer: A — BCD  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) BCD.** Of the four choices, BCD (Binary Coded Decimal) is the one that is an actual storage format; decimal, hexadecimal and octal are only number systems for writing numbers.

   In **BCD**, each decimal digit (0–9) is stored separately in its own 4-bit group. For example, decimal `59` is stored as `0101 1001`. Because every digit is kept as it is, BCD avoids rounding errors in money values and is easy to convert for display. That is why it has been used to store data in business computers, calculators, digital clocks and the COBOL packed-decimal format.

   **Why the other options are wrong:**
   - B) Decimal — the base-10 system people use; computers cannot store it directly, they need a binary code.
   - C) Hexadecimal — base-16 shorthand for writing binary; each hex digit stands for 4 bits.
   - D) Octal — base-8 shorthand for binary; each octal digit stands for 3 bits.

   **Remember for the exam:**
   - BCD uses 4 bits per decimal digit; codes 1010–1111 are invalid in BCD.
   - BCD is also called **8421 code** (the bit weights).
   - Excess-3 code = BCD + 3 (a self-complementing code).
   - Gray code: only one bit changes between consecutive numbers.
   - Example: 25 in BCD = `0010 0101`, but in pure binary = `11001`.

   </details>
