<!-- TOC START -->
**Table of Contents** — 8 subtopics · 139 questions

- [Number Systems & Binary Arithmetic (73)](#number-systems--binary-arithmetic-73)
- [Logic Gates & Universal Gates (24)](#logic-gates--universal-gates-24)
  - [Core Logic Gates & Universal Gates (23)](#core-logic-gates--universal-gates-23)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
- [Boolean Algebra & Simplification (13)](#boolean-algebra--simplification-13)
- [Sequential Circuits (Flip-Flops) (13)](#sequential-circuits-flip-flops-13)
- [Digital Logic & Number Systems (6)](#digital-logic--number-systems-6)
  - [Core Digital Logic & Number Systems (4)](#core-digital-logic--number-systems-4)
  - [Off-topic / Misplaced Content (2)](#off-topic--misplaced-content-2)
- [Combinational Circuits (MUX, Decoder) (6)](#combinational-circuits-mux-decoder-6)
- [Adders & Arithmetic Circuits (3)](#adders--arithmetic-circuits-3)
- [Binary Codes (BCD, Gray, Excess-3) (1)](#binary-codes-bcd-gray-excess-3-1)

<!-- TOC END -->

---

## Number Systems & Binary Arithmetic (73)

1. **Convert binary 110101 to decimal.** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 43  
   B) 45  
   C) 47  
   D) 53

   answer: D — 53  
   explanation: 32 + 16 + 4 + 1 = 53.

2. **The decimal value of binary 10110110 is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) 172  
   (b) 180  
   (c) 182  
   (d) 190

   answer: c — 182  
   explanation: Quick Trick: | Binary digit | 1 | 0 | 1 | 1 | 0 | 1 | 1 | 0 | |---|---|---|---|---|---|---|---|---| | Position value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 | Add only the position values where the binary digit is 1: 128 + 32 + 16 + 4 + 2 = 182.

3. **What is the decimal equivalent of the 8-bit two's complement number 11111101?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) -5  
   (b) -3  
   (c) 3  
   (d) -2

   answer: b — -3  
   explanation: Invert all bits: 11111101 → 00000010 Add 1: 00000010 + 1 = 00000011 Convert to decimal: 00000011 = 3 Since the original number is negative: -3

4. **What is the binary equivalent for decimal 10?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 1000  
    খ) 1000  
    গ) 1010  
    ঘ) 1100

    answer: গ — 1010  
    explanation: দশমিক (Decimal) $10$-এর বাইনারি রূপ হলো $1010_2$ ($1\times 2^3 + 0\times 2^2 + 1\times 2^1 + 0\times 2^0 = 8 + 2 = 10$)।

5. **What is the decimal equivalent of the binary number 101101?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) 35  
   (b) 43  
   (c) 45  
   (d) 53

   answer: c — 45  
   explanation: Step 1: Write down the binary number: 101101 Step 2: Multiply each digit of the binary number by the corresponding power of two: $1\times2^5 + 0\times2^4 + 1\times2^3 + 1\times2^2 + 0\times2^1 + 1\times2^0$ Step 3: Solve the powers: 1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 32 + 0 + 8 + 4 + 0 + 1 Step 4: Add up the numbers written above: 32 + 0 + 8 + 4 + 0 + 1 = 45. So, 45 is the decimal equivalent of the binary number 101101.

6. **Convert: (1E.53)$_{16}$ = (?)$_8$** *[Senior Officer (IT) 2026 nipu bhai mcq 194], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) (35.246)$_8$  
   (b) (46.246)$_8$  
   (c) (26.246)$_8$  
   (d) (36.246)$_8$

   answer: d — (36.246)$_8$  
   explanation: To convert $(1E.53)_{16}$ to octal: Step 1: Convert hexadecimal to binary 1=0001,E=1110,5=0101,3=0011 So, $(1E.53)_{16}$ = $(0001\ 1110.0101\ 0011)_2$ Step 2: Group binary digits in sets of 3 From the decimal point: 0001 1110.0101 0011 Pad with zeros and group: 011 110.010 100 110 Step 3: Convert each group to octal 011=3,110=6,010=2,100=4,110=6 Therefore, $(1E.53)_{16}$ = $(36.246)_8$

7. **Convert: 15$_{10}$ = (?)$_2$** *[Senior Officer (IT) 2026 nipu bhai mcq 198], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) 1010  
   (b) 1111  
   (c) 1101  
   (d) 1001

   answer: b — 1111  
   explanation: Divide 15 by 2 repeatedly and read the remainders upward: 15 = 8 + 4 + 2 + 1 = 1111 in binary. So 15₁₀ = 1111₂.

8. **Calculate: 1010$_2$ - 10$_2$ = (?)$_2$** *[Senior Officer (IT) 2026 nipu bhai mcq 198], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) 1110$_2$  
   (b) 1000$_2$  
   (c) 0110$_2$  
   (d) 1010$_2$

   answer: b — 1000$_2$  
   explanation: $1010_2 = 10_{10}$ $10_2 = 2_{10}$ $10_{10} - 2_{10} = 8_{10}$ $8_{10} = 1000_2$

9. **What is the decimal value of binary number 111?** *[Officer (IT) 2026 nipu bhai mcq 226], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) 3  
   (b) 5  
   (c) 7  
   (d) 9

   answer: c — 7  
   explanation: $111_2 = 7_{10}$

10. **What is the correct binary representation of the IP address 192.168.1.1** *[Officer (IT) 2026 nipu bhai mcq 226], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) 11000000.10101110.00000001.00000001  
   (b) 10100000.10101000.00000001.00000001  
   (c) 11000000.10001000.00000001.00000001  
   (d) 11000000.10101000.00000001.00000001

   answer: d — 11000000.10101000.00000001.00000001  
   explanation: 192=11000000, 168=10101000, 1=00000001 | Decimal | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 | |---|---|---|---|---|---|---|---|---| | 192 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | | 168 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |

11. **When the hexadecimal value ABCD in a 32-bit register is logically shifted right by two bits, which of the following is the resulting hexadecimal value?** *[Senior Officer (IT) 2025 nipu bhai mcq 226], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 871]*  
   (a) 2AF3  
   (b) 6AF3  
   (c) AF34  
   (d) EAF3

   answer: a — 2AF3  
   explanation: First convert ABCD (hex) to binary: A = 1010, B = 1011, C = 1100, D = 1101, so ABCD = 1010 1011 1100 1101.

   **Logical shift right by 2 bits**

   A logical right shift moves every bit to the right and fills the empty left positions with 0s. (The upper 16 bits of the 32-bit register are already 0, so only 0s come in.)

   ```
   Original : 1010 1011 1100 1101
   Shift >>1: 0101 0101 1110 0110
   Shift >>2: 0010 1010 1111 0011
   ```

   **Convert back to hex** (groups of 4 bits):

   ```
   0010 1010 1111 0011
     2    A    F    3
   ```

   So the result is **2AF3**. Options like EAF3 would come from an *arithmetic* shift (copying the sign bit), which is not what a logical shift does.

12. **For two 8-bit signed integers A and B in 2's complement format, which of the following will cause an overflow when A and B are added?** *[Senior Officer (IT) 2025 nipu bhai mcq 226], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 874]*  
   (a) 0111 1111 and 1111 1110  
   (b) 0111 1111 and 0111 1110  
   (c) 1000 0000 and 0111 0000  
   (d) 1111 1111 and 1111 1111

   answer: b — 0111 1111 and 0111 1110  
   explanation: For 8-bit 2's complement the range is −128 to +127. If the MSB is 1 the number is negative; if it is 0 the number is positive.

   Adding a positive and a negative number can never overflow, so (a) and (c) are out.

   - (a) 127 + (−2) = 125 → no overflow
   - (b) 127 + 126 = 253 → outside the range; the 8-bit result is 1111 1101 = −3 (positive + positive = negative) → **overflow**
   - (c) −128 + 112 = −16 → no overflow
   - (d) −1 + (−1) = −2 → no overflow

   Rule: positive + positive = negative, or negative + negative = positive, means overflow.

13. **Which of the following is the octal equivalent of the hexadecimal number 7B5?** *[Senior Officer (IT) 2025 nipu bhai mcq 227], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) 735  
   (b) 3665  
   (c) 7551  
   (d) 7561

   answer: b — 3665  
   explanation: Each hexadecimal digit = 4 binary bits:

   | 7 | B | 5 |
   |---|---|---|
   | 0111 | 1011 | 0101 |

   For octal, regroup the bits into groups of 3 from the right:

   ```
   011 110 110 101
    3   6   6   5
   ```

   So $7B5_{16} = 3665_8$.

14. **For a non-negative integer x, which of the following operations gives the remainder after division of x by 8?** *[Senior Officer (IT) 2025 nipu bhai mcq 227], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 877]*  
   (a) Bitwise AND with 7  
   (b) Bitwise AND with 248  
   (c) Bitwise OR with 8  
   (d) Bitwise OR with 15

   answer: a — Bitwise AND with 7  
   explanation: Since $8 = 2^3$, the remainder of x ÷ 8 is just the last 3 bits of x. AND-ing with 7 (0000 0111) keeps exactly those 3 bits and clears the rest.

   Example, x = 13:

   ```
   13 = 1101
    7 = 0111
   ---------
        0101  (5)
   ```

   13 % 8 = 5, the same as 13 & 7. In general, for n a power of 2, x mod n = x AND (n − 1). AND with 248 (1111 1000) would keep the *upper* bits instead.

15. **What is the decimal representation of the hexadecimal number 123.4?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) 83.25  
   (b) 83.5  
   (c) 291.25  
   (d) 291.5

   answer: c — 291.25  
   explanation: The book marks (d), but the correct answer is (c).

   $$(123)_{16} = (1 \times 16^2) + (2 \times 16^1) + (3 \times 16^0) = 256 + 32 + 3 = 291$$

   $$(0.4)_{16} = 4 \times 16^{-1} = 4/16 = 0.25$$

   So $(123.4)_{16} = (291.25)_{10}$.

   291.5 would need $(0.8)_{16}$; 83.25 and 83.5 come from wrongly reading 123 as octal ($1 \times 64 + 2 \times 8 + 3 = 83$).

16. **For an 8-bit binary integer, which operation extracts the most significant 4 bits while making the others zero?** *[Senior Officer (IT) 2025 nipu bhai mcq 228], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) Bitwise AND with 1111 0000  
   (b) Bitwise NAND with 1111 0000  
   (c) Bitwise OR with 0000 1111  
   (d) Bitwise XOR with 0000 1111

   answer: a — Bitwise AND with 1111 0000  
   explanation: AND with a mask keeps a bit where the mask has 1 and clears it where the mask has 0. The mask 11110000 keeps the upper 4 bits and makes the lower 4 bits 0.

   **Example:**

   ```
     11011010
   & 11110000
   ----------
     11010000
   ```

   OR with 00001111 would set the low bits to 1, and XOR with 00001111 would invert them, not clear them.

17. **In modulo-2 operation, _____ give the same result.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) Addition & division  
   (b) Addition & multiplicationos  
   (c) Multiplication & division  
   (d) Subtraction & addition

   answer: d — Subtraction & addition  
   explanation: In modulo-2 arithmetic, subtraction and addition give the same result because both are XOR.

18. **____ complement method is predominantly used to represent negative numbers in computer systems.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) 1's  
   (b) 2's  
   (c) 9's  
   (d) 10'

   answer: b — 2's  
   explanation: 2’s is the most commonly used method to represent negative numbers in computers. ▪ 1’s complement → older method, but less efficient due to dual zero representation. ▪ 9’s complement and 10’s complement → used in decimal arithmetic, not binary systems.

19. **Which of the following could be the correct interpretation of 10110011?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 850]*  
   (a) 179  
   (b) B3  
   (c) -77  
   (d) All of the above

   answer: d — All of the above  
   explanation: The binary number: ``` 10110011 ``` can have different interpretations depending on the number system and whether it is signed or unsigned. \*\*a. As unsigned binary\*\* ``` 10110011₂ = 128 + 32 + 16 + 2 + 1 = 179 ``` So, (a) 179 is correct. \*\*b. As hexadecimal\*\* Group into 4 bits: ``` 1011 0011 B 3 ``` Therefore: ``` 10110011₂ = B3₁₆ ``` So, (b) B3 is correct. \*\*c. As signed 8-bit two's complement\*\* Since the MSB is 1, it represents a negative number. Find the magnitude: ``` 10110011 ↓ invert 01001100 ↓ add 1 01001101 ``` ``` 01001101₂ = 64 + 8 + 4 + 1 = 77 ``` Therefore: ``` 10110011 = -77 ``` So, (c) -77 is also correct.

20. **Convert $(101.101)_2$ into a decimal number.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 4.525  
   (b) 4.535  
   (c) 5.515  
   (d) 5.625

   answer: d — 5.625  
   explanation: $(101.101)_2$ \*\*Integer part:\*\* $$1 \times 2^2 + 0 \times 2^1 + 1 \times 2^0 = 4 + 0 + 1 = 5$$ \*\*Fractional part:\*\* $$1 \times 2^{-1} + 0 \times 2^{-2} + 1 \times 2^{-3} = 0.5 + 0 + 0.125 = 0.625$$ Therefore, $$(101.101)_2 = 5 + 0.625 = 5.625$$ Answer: (d) 5.625

21. **What is the 2's complement of (65)_{16} number?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) 10011011  
   (b) 10011010  
   (c) 00011011  
   (d) 10011100

   answer: a — 10011011  
   explanation: 65h is 01100101; inverting gives 10011010 and adding 1 gives 10011011.

22. **What is the result of the binary sum 10101+1011?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 10000  
   (b) 101010  
   (c) 100000  
   (d) 111100

   answer: c — 100000  
   explanation: 10101 is 21 and 1011 is 11, and 21 + 11 = 32, which is 100000 in binary.

23. **The greatest negative number which can be stored in computer that has 8-bits work length and use 2's complement arithmetic is ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) -256  
   (b) -127  
   (c) -255  
   (d) -128

   answer: d — -128  
   explanation: An 8-bit two's complement register spans -128 to +127, so the most negative value is -128.

24. **A computer system needs to store 100 different symbols. In this case, how many bits of data is required for each symbol?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) 4  
   b) 5  
   c) 6  
   d) 7

   answer: d — 7  
   explanation: 6 bits give only 64 combinations, so 7 bits are needed to cover 100 distinct symbols (128 patterns).

25. **(1111111101)_2 = (?)_{10}** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) 1511  
   (b) 1510  
   (c) 1500  
   (d) 1537

   answer: 1021 — none of the printed options matches  
   explanation: 1111111101₂ = 512+256+128+64+32+16+8+4+1 = 1021; the four choices (1511, 1510, 1500, 1537) belong to a different number. 

26. **Find out 2's complement value of 11100101.** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) 00011011  
   (b) 00011111  
   (c) 0011001  
   (d) 00011010

   answer: a — 00011011  
   explanation: Inverting 11100101 gives 00011010, and adding 1 gives 00011011.

27. **(2023)_{10} = (?)_{16}** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) 7E0  
   (b) 7D0  
   (c) 8E0  
   (d) 7E7

   answer: d — 7E7  
   explanation: 2023 = 7×256 + 14×16 + 7, so the hex digits are 7, E and 7.

28. **A computer has main memory of 960 Kb. What is the exact number of bytes contained in this memory?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) 960x8  
   (খ) 960x1000  
   (গ) 960x1024  
   (ঘ) 960x1024x1024

   answer: গ — 960x1024  
   explanation: One kilobyte of memory is 1024 bytes, so 960 KB is 960 × 1024 bytes.

29. **If a processor has 8-bit register, what is the value of (11111111)_2 represented in 2's complement form-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) 255  
   (খ) -1  
   (গ) 256  
   (ঘ) 0

   answer: খ — -1  
   explanation: All ones in two's complement is -1, since adding 1 wraps the register to zero.

30. **নিম্নের কোন লজিক অপারেশনটি সঠিক?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) A+A = 1  
   (খ) AA = 0  
   (গ) A+1 = 1  
   (ঘ) A+1 = 0  
   **Ans: গ**

   answer: গ — A+1 = 1  
   explanation: In Boolean algebra ORing anything with 1 always gives 1.

31. **বিসিডি কোডে বিট সংখ্যা কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) 1  
   (খ) 2  
   (গ) 8  
   (ঘ) 4  
   **Ans: ঘ**

   answer: ঘ — 4  
   explanation: BCD encodes each decimal digit 0-9 in four bits.

32. **বাইনারি পদ্ধতির যোগে 1+1+1 = কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) 10  
   (খ) 11  
   (গ) 101  
   (ঘ) 111  
   **Ans: খ**

   answer: খ — 11  
   explanation: 1+1+1 = 3 in decimal, which is 11 in binary.

33. **bit এর সংখ্যার বিচারে নিচের কোন ক্রমটি সঠিক?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   (ক) \text{byte} > \text{GB} > \text{KB} > \text{TB}  
   (খ) \text{byte} > \text{KB} > \text{GB} > \text{TB}  
   (গ) \text{byte} > \text{KB} > \text{TB} > \text{GB}  
   (ঘ) \text{byte} > \text{TB} > \text{GB} > \text{KB}  
   **Ans: খ**

   answer: খ — byte, KB, GB, TB  
   explanation: In increasing size the order is byte, kilobyte, gigabyte, terabyte.

34. **Binary Summation: 1 + 1 + 1 = ?** *[BDCCL 2022 nipu bhai mcq 228]*  
   (a) 10  
   (b) 11  
   (c) 101  
   (d) 111

   answer: b — 11

35. **If a processor has 8-bit register, what is the value of (11111111)$_2$ represented in 2's complement form?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 229], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) 255  
   (b) – 1  
   (c) 256  
   (d) 0

   answer: b — – 1  
   explanation: In 8-bit 2's complement, a leading 1 means the number is negative.

   To find its size, take the 2's complement: invert 11111111 → 00000000, then add 1 → 00000001 = 1. So the value is **−1**.

   255 would be the value if the bits were read as an *unsigned* number.

36. **Which of the following numbers is the next sequence number of 77_8 in Octal number system?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) 88  
   (খ) 80  
   (গ) 100  
   (ঘ) 99

   answer: গ — 100  
   explanation: Octal has digits 0 to 7, so after 77 the count rolls over to 100.

37. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) An exclusive logical sum of N with 0Fh  
   b) A negative logical product of N with 0Fh  
   c) A logical product of N with 0Fh  
    answer: c — A logical product of N with 0Fh  
    explanation: ANDing with 0Fh keeps every lower bit as it was and clears only the upper four.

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

38. **Suppose, Y is an integer variable whose value is either 0 or 1. Which of the following is the equivalent of the statement. if(Y==0) Y=1; else Y=0;?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 948], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*  
   a. Y = 1+Y  
   b. Y = 1-Y  
   c. Y = Y-1  
   d. Y = 1%Y

   answer: b — Y = 1-Y  
   explanation: With Y limited to 0 or 1, 1-Y flips 0 to 1 and 1 to 0, exactly as the if-else does.

39. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 997]*  
   a. An exclusive logical sum of N with 0Fh  
   b. A logical product of N with 0Fh  
   c. A negative logical product of N with 0Fh  
   d. A logical sum of N with 0Fh

   answer: b — A logical product of N with 0Fh  
   explanation: The AND operation with 0Fh leaves the low nibble untouched while zeroing the high nibble.

40. **Which of the following values is the correct value of this hexadecimal code 1F.01B?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*  
   a. 35.0065918  
   b. 32.0065918  
   c. 31.0065918  
   d. 30.0065918

   answer: c — 31.0065918  
   explanation: 1F is 31, and .01B is 1/256 + 11/4096 = 0.0065918.

41. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*  
   a) An exclusive logical sum of N with 0Fh  
   b) A logical sum of N with 0Fh  
   c) A negative logical product of N with 0Fh  
   d) A logical product of N with 0Fh

   answer: d — A logical product of N with 0Fh  
   explanation: ANDing with 0Fh preserves the lower four bits and clears the upper four.

42. **Convert the binary number (1011010)_2 into hexadecimal?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 5B  
   b) 5F  
   c) 5A  
   d) 5C

   answer: c — 5A  
   explanation: Grouping 1011010 into nibbles gives 0101 1010, which is 5 and A.

43. **‘b’ এর ASCII value কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)]*  
   A) 66  
   B) 98  
   C) 3000  
   D) 1

   answer: B — 98  
   explanation: Lowercase letters start at 97 for 'a', so 'b' is 98.

44. **10000000 এর বাইনারী নম্বরটির 2's complement ফরম্যাটের মান কত (৮ বিট)?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) 0  
   B) 128  
   C) -128  
   D) 256

   answer: C — -128  
   explanation: In 8-bit two's complement the leading 1 with all zeros is the most negative value, -128.

45. **Which one is the binary representation of (1234567)_{10}?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   a) 100101101011010000000  
   b) 1101011011111010001010  
   c) 1001011010110100000111  
   d) 111111111011010000110

   answer: a — 100101101011010000000  
   explanation: 1234567 is exactly 100101101011010000111; option (a) is the same string with the final 111 dropped, so it is the intended choice. 

46. **Among the following which is not a divisor of - (1001011011110000000)_2?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*  
   a) (2)_{10}  
   b) (64)_{10}  
   c) (128)_{10}  
   d) (256)_{10}

   answer: d — (256)_10  
   explanation: The number ends in seven zeros, so it divides by 2⁷ = 128 but not by 2⁸ = 256.

47. **Number systems used in the computer is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. Octal System  
   B. Decimal System  
   C. Binary System  
   D. Real System

   answer: C — Binary System  
   explanation: Digital circuits have two stable states, so computers work internally in binary.

48. **________ are the two symbols present in the binary number system.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. 1 and 2  
   B. 0 and 1  
   C. 8 and 9  
   D. 5 and 6

   answer: B — 0 and 1  
   explanation: Binary is base 2, so its only digits are 0 and 1.

49. **How many unique signs could be specified by using ASCII-8?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. 128  
   B. 256  
   C. 512  
   D. 65536

   answer: B — 256  
   explanation: 8 bits give 2⁸ = 256 different codes.

50. **Which one of the following is equivalent hexadecimal number of (734)_8?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*  
   A. C1D  
   B. D1C  
   C. 1CD  
   D. 1DC

   answer: D — 1DC  
   explanation: 734₈ = 7×64 + 3×8 + 4 = 476, and 476 = 1×256 + 13×16 + 12 = 1DC₁₆.

51. **A nibble is equal to:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) 4-bits  
   B) 6-bits  
   C) 8-bits  
   D) 16-bits

   answer: A — 4-bits  
   explanation: A nibble is half a byte, so four bits.

52. **দশমিক পদ্ধতির সংখ্যা 300_{(10)} কে Hexadecimal এ রূপান্তর করলে কত হবে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) \text{C}3_{(16)}  
   B) 12\text{C}_{(16)}  
   C) \text{C}2_{(16)}  
   D) \text{A}2\text{C}_{(16)}

   answer: B — 12C_(16)  
   explanation: 300 = 1×256 + 2×16 + 12, so the hex digits are 1, 2 and C.

53. **10101111 ও 00110011 এর Bitwise OR এর ফলাফল কত?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) 10111111  
   B) 00100011  
   C) 01010101  
   D) 11111111

   answer: A — 10111111  
   explanation: ORing bit by bit, 10101111 and 00110011 give 10111111.

54. **(\text{B12})_{16} + (\text{5CA})_{16} = ?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) (10\text{DC})_{16}  
   (b) (\text{AFDC})_{16}  
   (c) (1\text{FDC})_{16}  
   (d) (\text{E1DC})_{16}

   answer: a — (10DC)_16  
   explanation: 2+A = C, 1+C = D, and B+5 = 10h which writes 0 and carries 1, giving 10DC.

55. **What is the largest decimal value that can be represented by 12 bits?** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) 1024  
   (b) 2048  
   (c) 2095  
   (d) 4095

   answer: d — 4095  
   explanation: 12 bits hold 2¹² = 4096 values, so the largest unsigned value is 4095.

56. **Number of bits in 'BCD' code used in computing are-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) seven bits  
   B) twelve bits  
   C) eighteen bits  
   D) six bits

   answer: D — six bits  
   explanation: The BCD character code used in early computing was 6 bits wide, giving 64 characters (the 4-bit form encodes only a single digit).

57. **What is the binary of (68)_{10}?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*  
   A) 01000100  
   B) 10000100  
   C) 00100100  
   D) 00010100

   answer: A — 01000100  
   explanation: 68 = 64 + 4, which sets bit 6 and bit 2 to give 01000100.

58. **1(one) nibble equal to—** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) 1 but  
   B) 2-bit  
   C) 4-bit  
   D) 8-bit

   answer: C — 4-bit  
   explanation: A nibble is four bits, half a byte.

59. **(2019)_{10} in Binary is ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*  
   A) 0000011111100010  
   B) 0000001111110011  
   C) 0000001111110010  
   D) 0000011111100011

   answer: D — 0000011111100011  
   explanation: 2019 = 1024+512+256+128+64+32+2+1 = 11111100011, padded to 16 bits.

60. **(11100010)_2 has a decimal value of ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) 252  
   B) 225  
   C) 226  
   D) 220

   answer: C — 226  
   explanation: 128+64+32+2 = 226.

61. **For some base r, the digits which are allowed in its representation are?** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   A) Digit from 1 to r  
   B) Digit from 0 to r-1  
   C) Digit from 1 to r-1  
   D) Digit form 0 to r

   answer: B — Digit from 0 to r-1  
   explanation: A base-r system uses r symbols, counting from 0 up to r-1.

62. **How many 1's will there be in the binary representation of the following expression (assume a 16-bit number)? 12 + 64 + 128 + 256 + 1024** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   (a) 10  
   (b) 8  
   (c) 6  
   (d) 9

   answer: c — 6  
   explanation: Each term is a separate bit pattern with no overlap, so there are no carries:

   - 12 = 8 + 4 → 2 ones (bits 3 and 2)
   - 64 → 1 one (bit 6)
   - 128 → 1 one (bit 7)
   - 256 → 1 one (bit 8)
   - 1024 → 1 one (bit 10)

   The sum is 1484 = `0000 0101 1100 1100`, which has 2 + 1 + 1 + 1 + 1 = **6** ones.

63. **2019 in Binary is---------** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 229], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) 0000011111100010  
   (b) 0000001111110011  
   (c) 0000001111110010  
   (d) 0000011111100011

   answer: d — 0000011111100011  
   explanation: 2019 = 1024 + 512 + 256 + 128 + 64 + 32 + 2 + 1, so 2019 = `11111100011`₂. Padded to 16 bits that is `0000011111100011`. Option (a) is 2018 (last bit 0), and options (b) and (c) are shifted one place right (about 1009-1011).

64. **11100010 has a decimal value of--------** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 229], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) 252  
   (b) 225  
   (c) 226  
   (d) 220

   answer: c — 226  
   explanation: `11100010`₂ = 128 + 64 + 32 + 2 = **226**.

65. **The Ex-OR of this string 01010101 with 11111111 is ________.** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   A) 10101010  
   B) 00110100  
   C) 01010101  
   D) 10101001

   answer: A — 10101010  
   explanation: XOR with all ones inverts every bit, turning 01010101 into 10101010.

66. **How many numerical bits of ASCII -8 codes?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) 2  
   B) 4  
   C) 8  
   D) 16

   answer: C — 8  
   explanation: ASCII-8 (extended ASCII) uses 8 bits per character.

67. **How many bits in Unicode?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) 4  
   B) 8  
   C) 16  
   D) 32

   answer: C — 16  
   explanation: The original Unicode used 16 bits per character.

68. **On which number system computer does not work?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*  
   A) Binary  
   B) Decimal  
   C) Octal  
   D) Hexadecimal

   answer: B — Decimal  
   explanation: Computers work in binary internally; octal and hexadecimal are just compact ways of writing binary, while decimal is only for human input and output.

69. **On which number system does computer work?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   (a) Binary  
   (b) Decimal  
   (c) Octal  
   (d) Hexadecimal

   answer: a — Binary  
   explanation: A computer's circuits have only two states, ON and OFF, which are written as 1 and 0. So computers work in the **binary** number system. Octal and hexadecimal are only short ways for humans to write binary.

70. **What is the Hexadecimal form of (2016)_{10}?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052], [nipu bhai mcq 228]*  
   A) 5A0  
   B) 7A0  
   C) 5E0  
   D) 7E0

   answer: D — 7E0  
   explanation: 2016 = 7×256 + 14×16 + 0, so the hex digits are 7, E and 0.

71. **When we subtract 3 from 2, the answer is-** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1053]*  
   A) 0001  
   B) 1101  
   C) 0101  
   D) 1001

   answer: D — 1001  
   explanation: 2 - 3 = -1, which in 4-bit sign-magnitude form is a sign bit of 1 followed by the magnitude 001.

72. **(111111110)$_2$ = ?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 228], [Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) 256  
   (b) 511  
   (c) 510  
   (d) 512

   answer: c — 510  
   explanation: Convert using place values:

   $= 1(2^8) + 1(2^7) + 1(2^6) + 1(2^5) + 1(2^4) + 1(2^3) + 1(2^2) + 1(2^1) + 0(2^0)$

   $= 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 = 510$

   So $(111111110)_2 = (510)_{10}$. (Nine 1s would be 511; the last bit is 0, so subtract 1.)

73. **What is the hexadecimal value of 1111011011$_2$** *[49th Special BCS nipu bhai mcq 228], [49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) 3BD  
   (b) 3DB  
   (c) 3CB  
   (d) 3DA

   answer: b — 3DB  
   explanation: 0011 1101 1011 3 13(D) 11(B)

## Logic Gates & Universal Gates (24)

### Core Logic Gates & Universal Gates (23)

1. **Which of the following pairs of logic gates are widely classified as "Universal Gates" because they can replace any other logic gate?** *[Officer (IT) 2026 nipu bhai mcq 211], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805]*  
   (a) AND and OR  
   (b) NAND and NOR  
   (c) XOR and XNOR  
   (d) NOT and NAND

   answer: b — NAND and NOR  
   explanation: A universal gate is a logic gate that can implement any Boolean function without needing to use any other gate type. By combining multiple NAND or NOR gates in specific arrangements, you can perfectly replicate the behaviors of all three basic logic gates: AND, OR, and NOT. ▪ NAND represents an inverted AND gate (NOT + AND). ▪ NOR represents an inverted OR gate (NOT + OR).

2. **What is the result of the logic operation: (1 AND O) OR (1 AND 1)?** *[Officer (IT) 2026 nipu bhai mcq 225], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) 0  
   (b) 1  
   (c) Null  
   (d) -1

   answer: b — 1  
   explanation: (1 AND 0)=0; (1 AND1)=1 → 0 OR 1=1

3. **What is a "Logic Gate" that outputs 1 only if the inputs are diferent (e.g, 1 and 0)** *[Officer (IT) 2026 nipu bhai mcq 226], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) AND  
   (b) OR  
   (c) XOR  
   (d) NAND

   answer: c — XOR  
   explanation: XOR outputs 1 if inputs differ. | A | B | X = A'B + AB' | |---|---|---| | 0 | 0 | 0 | | 0 | 1 | 1 | | 1 | 0 | 1 | | 1 | 1 | 0 |

4. **____ gate is known as "Anticoincidence".** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) NOR  
   (b) XNOR  
   (c) XOR  
   (d) OR

   answer: c — XOR  
   explanation: The XOR gate is called an anticoincidence gate because its output is 1 only when its inputs differ — that is, when they do not coincide. XNOR, which is 1 when the inputs match, is the coincidence gate.

5. **Which one is a Universal logic gate?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026], [ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) NAND  
   (b) AND  
   (c) OR  
   (d) NOT

   answer: a — NAND  
   explanation: NAND is universal because AND, OR and NOT can all be built from NAND gates alone.

6. **What is the lowest number of NAND gates required to make in inverter?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: a — 1  
   explanation: Tying both inputs of one NAND gate together gives NOT A, so a single gate makes an inverter.

7. **3 ইনপুট বিশিষ্ট NAND গেট এর একটি ইনপুট 0 হলে আউটপুট কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. 0  
   খ. 3  
   গ. 1  
   ঘ. কোনোটিই নয়

   answer: গ — 1  
   explanation: A NAND outputs 0 only when every input is 1, so a single 0 input forces the output to 1.

8. **Universal logic gate is:** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) NAND, XOR  
   (b) NOR, XOR  
   (c) NOR, OR  
   (d) NAND, NOR

   answer: d — NAND, NOR  
   explanation: Only NAND and NOR are universal — every other gate can be constructed from either one.

9. **The logic gate that will have a Low output then any one of its inputs is High is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) NAND gate  
   (খ) AND gate  
   (গ) NOR gate  
   (ঘ) OR gate

   answer: গ — NOR gate  
   explanation: A NOR output is high only when all inputs are low, so any high input pulls the output low.

10. **Which one of the following is correct logic operation?** *[BDCCL 2022 nipu bhai mcq 229]*  
   (a) A + A = 1  
   (b) AA = 0  
   (c) A + 1 = 1  
   (d) A + 1 = 0

   answer: c — A + 1 = 1

11. **In which logic gate output is 1 when all inputs are zero?** *[BREB Assistant Enforcement Coordinator 2021 compact it 141 (ET: N/A)]*  
   ক. AND  
   খ. NAND  
   গ. OR  
   ঘ. NOR

   answer: ঘ — NOR  
   explanation: NOR gives 1 only when every input is 0, and 0 for any other combination.

12. **\overline{A}\overline{B}\overline{C}(\overline{A} + \overline{B} + \overline{C}) Which is the simplified form of this?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)]*  
   a) \bar{A} + \bar{B} + \bar{C}  
   b) \bar{A}\bar{B}\bar{C}  
   c) \overline{ABC}  
   d) \overline{A B C}

   answer: b — ĀB̄C̄  
   explanation: ĀB̄C̄ already contains all three complemented terms, so ANDing it with (Ā+B̄+C̄) absorbs back to ĀB̄C̄.

13. **A technician testing a logic circuit sees that the output of a particular INVERTER is stuck LOW while its input is pulsing. Which one of the following is the possible reason for this faulty operation?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   a) The output of the INVERTER is internally grounded  
   b) The output of the INVERTER is externally grounded  
   c) The input being driven by output of the INVERTER is internally grounded  
   d) All of the above

   answer: d — All of the above  
   explanation: A short to ground anywhere on that node — inside the inverter, outside it, or in the load it drives — holds the output low regardless of the input.

14. **A jet aircraft employs a system for monitoring the rpm, pressure and temperature values of its engines using sensors that operate as described below. A logic circuit controls a cockpit warning light, and a HIGH at the output W activates the warning light. What engine condition will give a warning to the pilot?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*
   - RPM sensor (R) output = 0 only when speed < 4800 rpm
   - Pressure sensor (P) output = 0 only when pressure < 220 psi
   - Temperature sensor (T) output = 0 only when temperature < 200°F

   (a) Temperature (T) > 200°F and pressure (P) > 220 psi  
   (b) Temperature (T) > 200°F and speed (R) < 4800 rpm  
   (c) Option (a) and (b)  
   (d) None of the above

   answer: c — Option (a) and (b)  
   explanation: Translate each condition into logic levels:

   - T = 1 means temperature > 200°F; P = 1 means pressure > 220 psi; R = 0 means speed < 4800 rpm.

   The circuit in the book's figure drives W HIGH both for T = 1 with P = 1 and for T = 1 with R = 0, i.e. W = T·(P + R'). So the warning comes on for the condition in (a) and also for the condition in (b), which makes option (c) correct.

15. **Write the name of the Gate:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) NOR  
   B) OR  
   C) NAND  
   D) None

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

16. **The OR, XOR & AND functions can be performed by ____ of the computer in a CPU.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) ALU  
   B) CU  
   C) Memory  
   D) Register

   answer: A — ALU  
   explanation: The Arithmetic Logic Unit performs both the arithmetic and the logic operations such as AND, OR and XOR.

17. **If A is "10110110", B is "11100000" and C is "10100000", which of the following options is suitable?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) C = A or B  
   (b) C = ~A  
   (c) C = ~B  
   (d) C = A and B

   answer: d — C = A and B  
   explanation: AND gives 1 only when both input bits are 1.

   ```
   A       = 10110110
   B       = 11100000
   A AND B = 10100000  = C
   ```

   A OR B would be `11110110`, ~A would be `01001001` and ~B would be `00011111`, so only A AND B equals C.

18. **When two variables are logically compared, the logic gate that tests the equivalence is–** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) XNOR  
   B) XOR  
   C) AND  
   D) NOR

   answer: A — XNOR  
   explanation: XNOR outputs 1 only when its two inputs are equal, so it is the equivalence gate.

19. **Which of the following options is suitable, if A is “10110110”, B is “11100000” and C is “10100000”?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [nipu bhai mcq 661]*  
   A) C=A or B  
   B) C=\bar{A}  
   C) C=\bar{B}  
   D) C=A and B

   answer: D — C=A and B  
   explanation: Bitwise AND of 10110110 and 11100000 gives 10100000, which is C.

20. **Which is the universal gate?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) NOR  
   B) AND  
   C) NOT  
   D) OR

   answer: A — NOR  
   explanation: NOR is universal; AND, OR and NOT can each be built from NOR gates alone.

21. **Binary circuit elements have** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047], [nipu bhai mcq 718]*  
   A) One stable state  
   B) two stable state  
   C) Three stable state  
   D) None of these

   answer: B — two stable state  
   explanation: Binary circuits are bistable — they rest in either the 0 or the 1 state.

22. **NAND gates are preferred over other because these ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Have lower function area  
   b. Can be used to make any gate  
   c. Consume least electronic power  
   d. Provide maximum density in a chip

   answer: b — Can be used to make any gate  
   explanation: NAND is functionally complete, so a whole circuit can be fabricated from one repeated gate type, which simplifies manufacture.

23. **The minimum number of NAND gates required to implement an OR gate is** *[49th Special BCS nipu bhai mcq 227], [49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: Steps with NAND gates: First NAND gate → invert A → A NAND A = ¬A Second NAND gate → invert B → B NAND B = ¬B Third NAND gate → NAND the outputs of the first two → ¬A NAND ¬B = A + B

### Off-topic / Misplaced Content (1)

1. **What is the name of the following symbol?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) FET  
   b) JFET  
   c) Schottky Diode  
   d) SCR

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

## Boolean Algebra & Simplification (13)

1. **The expression A + A' B simplifies to:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) A  
   (b) A'B  
   (c) AB  
   (d) A + B

   answer: d — A + B  
   explanation: A + A' \\* B = (A+A') (A + B) [We know: A + A′ = 1] = 1(A + B) = A + B

2. **In digital logic, what is the simplified output expression Y for a circuit defined by Y = AB + AB’ + A’B?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 793]*  
   (a) A + B  
   (b) AB  
   (c) A’ + B  
   (d) A xor B

   answer: a — A + B  
   explanation: Group the terms: AB + AB' = A(B + B') = A. That leaves Y = A + A'B, and A + A'B = A + B (absorption). So the circuit simplifies to a plain OR gate.

3. **A+AB = A; What type of theorem is this?** *[Senior Officer (IT) 2026 nipu bhai mcq 203], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   (a) Associative Theorem  
   (b) Absorption Theorem  
   (c) Distributive Theorem  
   (d) Complement Theorem

   answer: b — Absorption Theorem  
   explanation: | Law/Theorem | Law of Addition (OR) | Law of Multiplication (AND) | |---|---|---| | Identity | A + 0 = A | A · 1 = A | | Annulment | A + 1 = 1 | A · 0 = 0 | | Idempotant | A + A = A | A · A = A | | Complement | $A + \overline{A} = 1$ | $A \cdot \overline{A} = 0$ | | Commutative | A + B = B + A | A · B = B · A | | Associative | A+(B+C) = (A+B)+C | A(B·C) = (A·B)·C | | Absorption | A + (A·B) = A | A(A + B) = A | | Distributive | A+(B·C) = (A+B)·(A+C) | A(B+C) = (A·B) + (A·C) | | DeMorgan's | $\overline{A + B} = \overline{A} \cdot \overline{B}$ | $\overline{A \cdot B} = \overline{A} + \overline{B}$ | | Double Negative | $\overline{\overline{A}} = A$ | |

4. **What is the simplified form of ((A' + C) · (B + D'))'?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  

   explanation: **Answer: AC' + B'D**

   Apply De Morgan's law, (X·Y)' = X' + Y':

   ((A' + C)·(B + D'))' = (A' + C)' + (B + D')'

   Apply De Morgan's law again, (X + Y)' = X'·Y':

   - (A' + C)' = (A')'·C' = AC'
   - (B + D')' = B'·(D')' = B'D

   Therefore the result is **AC' + B'D**.

5. **The simplified form of the Boolean expression (A+B+AB) (A+C) is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) A + B + C  
   b) AB + BC  
   c) A+BC  
   d) ACB

   answer: c — A+BC  
   explanation: A + B + AB absorbs to A + B, and (A+B)(A+C) distributes to A + BC.

6. **Which one of the following has the truth value FALSE for the variables A=TRUE and B=TRUE and C=TRUE?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*  
   a. A\bar{B}C + \bar{A}BC  
   b. X = A.\bar{B} + \bar{A}.B  
   c. (AC + \bar{B})(\bar{A} + (B \oplus C))  
   d. (A + B) \oplus C \oplus (B + C)

   answer: a — AB̄C + ĀBC  
   explanation: With A=B=C=1 both product terms contain a complemented variable, so each is 0 and the sum is 0; note options (b) and (c) also evaluate to 0, so the option set is loose.

7. **Which of the logic expressions is equivalent to the digital circuit shown in the figure?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*  
   a. X = A.B + \overline{A}.\overline{B}  
   b. X = A.B + \bar{A}.\bar{B}  
   c. X = A.\bar{B} + \bar{A}.B  
   d. X = (\bar{A} + B).(A + \bar{B})

   answer: c — X = A.B̄ + Ā.B  
   explanation: Options a, b and d all simplify to the same expression A.B+Ā.B̄ (expanding d gives AB+ĀB̄), so they cannot be the unique correct choice; c (the XOR form) is the only option that stands apart. 

8. **Which of the following logic expressions represents the logic diagram shown?** *[Officer (IT) 2020 nipu bhai mcq 211]*  
   ![Logic diagram of two gate inputs A and B](images/dld-p211-q60-logic-diagram.jpg)

   (a) $X = A\overline{B} + \overline{A}B$  
   (b) $X = \overline{AB} + AB$  
   (c) $X = \overline{A}\,\overline{B} + AB$  
   (d) None

   answer: c — $X = \overline{A}\,\overline{B} + AB$

9. **What is the simplified form of A'B'C'(A' + B' + C')?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) A' + B' + C'  
   (b) A'B'C'  
   (c) (ABC)'  
   (d) ((ABC)')'

   answer: b — A'B'C'  
   explanation: The book marks (c), but that is not equal to the given expression.

   Multiply out the bracket:

   A'B'C'(A' + B' + C') = A'B'C'A' + A'B'C'B' + A'B'C'C'

   Since X·X = X, every term becomes A'B'C', and A'B'C' + A'B'C' + A'B'C' = A'B'C'.

   Option (c), (ABC)', equals A' + B' + C' by De Morgan's law, which is a different function (for example, it is 1 when A = 0, B = 1, C = 1, but A'B'C' is 0 there). Option (d) is just ABC.

10. **According to Boolean algebra the value of (A + AB).(B + AB) is ---** *[Combined Bank Assistant Maintenance Engineer 2019 nipu bhai mcq 203], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   (a) A  
   (b) B  
   (c) AB  
   (d) 1

   answer: c — AB  
   explanation:

   - A + AB = A(1 + B) = A, because 1 + B = 1.
   - B + AB = B(1 + A) = B, because 1 + A = 1.
   - So (A + AB)·(B + AB) = A·B = **AB**.

11. **According to Boolean algebra the value of: (A + AB) \cdot (B + AB) is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
   A) A  
   B) B  
   C) AB  
   D) 1

   answer: C — AB  
   explanation: A + AB absorbs to A and B + AB absorbs to B, so the product is A·B.

12. **Which of the following is the simplified version of Boolean function F = Y(X + XY)** *[49th Special BCS nipu bhai mcq 228]*  
   (a) X.Y  
   (b) X.Y'  
   (c) X'Y'  
   (d) X'Y

   answer: a — X.Y

13. **Which of the following is the simplified version of boolean function** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   F = Y (X + XY)? (49th Special BCS-2025 Computer Science (971)) [nipu bhai mcq 838]

   (a) X  
   (b) YX  
   (c) X.Y  
   (d) X.Y

   answer: b — YX  
   explanation: Absorption Law: AND OR X(X + Y) = X X + XY = X F = Y(X + XY) = Y[X (1 + Y)] = Y[X(1)] Apply the Identity Law ((1 + Y = 1)) = YX

## Sequential Circuits (Flip-Flops) (13)

1. **In a JK flip-flop, if J = 0, K = 1 and the current state is Q = 1, what will be the next output after one clock pulse?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) Q will remain 1; Q' will remain 0  
   (b) Q will toggle to 0; Q' will toggle to 1  
   (c) Q will be reset to 0; Q' will be set to 1  
   (d) The output will be undefined

   answer: c — Q will be reset to 0; Q' will be set to 1  
   explanation: The given problem states that J = 0, K = 1, and the current state is Q = 1. Referring to the JK flip-flop’s functional table: For J = 0 and K = 1, the flip-flop performs a Reset operation. Reset operation sets the output Q to 0 and the complementary output Q’ to 1. Thus, the next output after one clock pulse will be: Q = 0; Q’ = 1 Therefore, the correct option is: Q will be reset to 0; Q’ will be set to 1.

2. **Which sequential circuit stores one bit of information?** *[Officer (IT) 2026 nipu bhai mcq 221], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805]*  
   (a) Encoder  
   (b) Multiplexer  
   (c) Flip-Flop  
   (d) Decoder

   answer: c — Flip-Flop  
   explanation: a Encoder – একাধিক input-কে binary code-এ রূপান্তর করে। (b) Multiplexer (MUX) – একাধিক input থেকে একটি input নির্বাচন করে output দেয়। (c) Flip-Flop – একটি bit (0 বা 1) information store করতে পারে। (d) Decoder – Binary input-কে একাধিক output-এর নির্দিষ্ট লাইনে decode করে।

3. **In J-K Flip Flop, when J = 1 K = 1 which mode is used?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Set Mode  
   (b) Reset Mode  
   (c) Toggle Mode  
   (d) No Change Mode

   answer: c — Toggle Mode  
   explanation: In a J-K Flip Flop: | J | K | Operation | |---|---|---| | 0 | 0 | No Change | | 0 | 1 | Reset | | 1 | 0 | Set | | 1 | 1 | Toggle |

4. **The number of states in a 4-bit BCD ripple counter is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 4  
   (b) 10  
   (c) 16  
   (d) 5

   answer: b — 10  
   explanation: A BCD counter counts 0000 to 1001 and then resets, so it has 10 states even though four flip-flops could hold 16.

5. **Basic difference between combinational and sequential circuits lies in:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Feedback used  
   (b) Logic gates used  
   (c) Inputs  
   (d) None of the above

   answer: a — Feedback used  
   explanation: A sequential circuit feeds part of its output back as input, so it remembers earlier inputs; a combinational circuit has no such feedback and its output depends only on the present inputs. Both are built from the same gates.

6. **In which flip flop the present input will be the next output?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) S-R  
   (b) J-K  
   (c) D  
   (d) T

   answer: c — D  
   explanation: A D flip-flop copies its D input to Q on the active clock edge, so the present input becomes the next output.

7. **A basic memory storage element in a digital system is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) Flip-flop  
   (b) Counter  
   (c) Multiplexer  
   (d) Encoder

   answer: a — Flip-flop  
   explanation: A flip-flop is bistable and holds one bit, which makes it the basic storage element of registers and memory.

8. **Which one is the output of the following digital logic circuit?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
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

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

9. **A binary counter is being pulsed by a 256 kHz clock signal. The output frequency from the last flip flop is 2kHz. Which one of the following is the counting range?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   a) 0 to 255  
   b) 0 to 128  
   c) 0 to 127  
   d) None of the above

   answer: c — 0 to 127  
   explanation: 256 kHz ÷ 2 kHz = 128 = 2⁷, so the counter has 7 stages and counts 0 through 127.

10. **How much data a flip flop can store?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   a) 4-bit data  
   b) 1-bit data  
   c) 3-bit data  
   d) 3-bit data

   answer: b — 1-bit data  
   explanation: A flip-flop has two stable states, so it stores exactly one bit.

11. **যে বর্তনী ১-বিট ডাটা সংরক্ষণ করতে পারে তা হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) রেজিস্টার  
   B) এনকোডার  
   C) ডিকোডার  
   D) ফ্লিপ-ফ্লপ

   answer: D — ফ্লিপ-ফ্লপ  
   explanation: A flip-flop is the bistable circuit that stores one bit; a register is built from several of them.

12. **A register circuit is not used in** *[ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) digital clocks  
   (b) computers  
   (c) RAM  
   (d) none of these

   answer: d — none of these  
   explanation: Registers (groups of flip-flops that store bits) are used in all of these: digital clocks use counters/registers to hold the time, computers use them in the CPU, and RAM cells/buffers are built from storage elements. So the answer is **none of these**.

13. **The main difference between a latch (L) and a flip flop (FF) is:** *[49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) FF is level-triggered, L is edge-triggered  
   (b) FF is edge-triggered, L is level-triggered  
   (c) FF cannot store data but L can  
   (d) L can store more data than a FF

   answer: b — FF is edge-triggered, L is level-triggered  
   explanation: A Latch is a level-triggered device, meaning its output changes as long as the control signal (like "Enable") remains high or low. A Flip-Flop is an edge-triggered device, which means it only changes its state at the exact moment a clock signal transitions (from 0 to 1 or 1 to 0).

## Digital Logic & Number Systems (6)

### Core Digital Logic & Number Systems (4)

1. **When the hexadecimal value ABCD in a 32-bit register is logically shifted right by two bits, which of the following is the resulting value in hexadecimal? [ একটি 32-bit register-এ থাকা hexadecimal মান ABCD কে logically right shift করা হলো 2 bit। তাহলে resulting hexadecimal মান কোনটি হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 212]]*  
   (a) 2AF3  
   (b) 6AF3  
   (c) AF34  
   (d) EAF3

   answer: a — 2AF3  
   explanation: ABCD is 1010101111001101; shifting right two places gives 0010101011110011, which is 2AF3.

2. **Which of the following is the Octal equivalent of the hexadecimal number 7B5? [ নিচের হেক্সাডেসিমাল সংখ্যা 7B5-এর সমতুল্য অক্টাল সংখ্যা কী হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*  
   (a) 735  
   (b) 7551  
   (c) 3665  
   (d) 7561

   answer: c — 3665  
   explanation: 7B5 hex is 011110110101 in binary, and regrouping into three-bit fields from the right gives 011 110 110 101 = 3665 octal.

3. **What is the result of the binary sum?[ নিচের বাইনারি যোগফলের ফলাফল কত? ] 10101 + 1011** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 505]]*  
   (a) 10000  
   (b) 101010  
   (c) 100000  
   (d) 111100

   answer: c — 100000  
   explanation: 10101 is 21 and 1011 is 11; their sum 32 is 100000 in binary.

4. **Which number system is used internally by a computer? [ কম্পিউটার অভ্যন্তরে কোন সংখ্যা পদ্ধতি ব্যবহার করে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (a) Decimal  
   (b) Octal  
   (c) Binary  
   (d) Hexadecimal

   answer: c — Binary  
   explanation: Digital circuits have two states, so the machine works internally in binary.

### Off-topic / Misplaced Content (2)

1. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree.The binary search tree uses the usual ordering on natural numbers.What is the in-order traversal sequence of the resultant tree?[ যদি ৭, ৫, ১, ৮, ৩, ৬, ০, ৯, ৪, ২ সংখ্যাগুলো এই ক্রম অনুযায়ী একটি খালি বাইনারি সার্চ ট্রিতে (BST) প্রবেশ করানো হয়, তবে ইন-অর্ডার ট্রাভার্সাল (In-order traversal) সিকোয়েন্স কী হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

   answer: d — 0 1 2 3 4 5 6 7 8 9  
   explanation: In-order traversal of a binary search tree always returns the keys in ascending order.

2. **A binary search tree is constructed by inserting the numbers: 60, 25, 72, 15, 30, 68, 13, 18 in order. The number of nodes in the left sub tree is [ ৬০, ২৫, ৭২, ১৫, ৩০, ৬৮, ১৩, ১৮ এই সংখ্যাগুলো দিয়ে একটি BST তৈরি করলে বাম সাব-ট্রিতে (Left sub tree) কতটি নোড থাকবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  
   explanation: With 60 as root, the smaller values 25, 15, 30, 13 and 18 all fall in the left subtree.

## Combinational Circuits (MUX, Decoder) (6)

1. **An Encoder converts:** *[Officer (IT) 2026 nipu bhai mcq 215], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Binary to Decimal  
   (b) Multiple input lines into a coded output  
   (c) Analog to Digital  
   (d) Serial to Parallel

   answer: b — Multiple input lines into a coded output  
   explanation: a Binary to Decimal – Binary সংখ্যাকে Decimal-এ রূপান্তর করে; Encoder-এর কাজ নয়। (b) Multiple input lines into a coded output – একাধিক Input-এর মধ্যে সক্রিয় Input-কে Binary/Coded Output-এ রূপান্তর করে। (c) Analog to Digital – Analog signal-কে Digital signal-এ রূপান্তর করে; এটি ADC-এর কাজ। (d) Serial to Parallel – Serial data-কে Parallel data-তে রূপান্তর করে; এটি Serial-to-Parallel converter-এর কাজ।

2. **A programmable logic array is mainly used for:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) Custom sequential circuits  
   (b) Memory  
   (c) Custom combinational circuits  
   (d) Fixed logic

   answer: c — Custom combinational circuits  
   explanation: A PLA consists of programmable AND gates followed by programmable OR gates. Because it lacks feedback paths or memory storage elements (like flip-flops), it is specifically designed to implement customized sum-of-products combinational logic functions. \*\*A PLA contains:\*\* ▪ Programmable AND array ▪ Programmable OR array

3. **How many select line would be there if the inputs of a MUX are 8?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  
   explanation: n select lines choose among 2ⁿ inputs, and 2³ = 8.

4. **How many select lines will there be if a MUX has 8 inputs?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  
   explanation: A multiplexer with n inputs needs $\log_2 n$ select lines, because the select lines must form a binary number that can name every input. For 8 inputs: $\log_2 8 = 3$ (since $2^3 = 8$).

5. **A decoder has four input lines. How many output lines will be there?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 32

   answer: c — 16  
   explanation: A decoder activates one output for each input combination, so 4 inputs give 2⁴ = 16 outputs.

6. **Which of the following is a combinational circuit?** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) Counter  
   (b) Flip flop  
   (c) Multiplexor  
   (d) Register

   answer: c — Multiplexor  
   explanation: A combinational circuit produces output only based on the current input. It does not store previous states or memory. Multiplexer is a combinational circuit because it selects one input from many inputs and sends it to the output based on the select lines. \*\*Other options:\*\* Counter → Sequential circuit Flip-Flop → Sequential circuit (memory element) Register → Sequential circuit (stores data)

## Adders & Arithmetic Circuits (3)

1. **A Full Adder has:** *[Officer (IT) 2026 nipu bhai mcq 210], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805]*  
   (a) One input and one output  
   (b) Two inputs only  
   (c) Three inputs and two outputs  
   (d) Four inputs

   answer: c — Three inputs and two outputs  
   explanation: A Full Adder takes three binary inputs: ▪ A (first bit) ▪ B (second bit) ▪ C-IN (carry input) and it produces two outputs: ▪ Sum (S) ▪ Carry Out (C-OUT)

2. **If x, y, z are inputs to a Full Adder, the logic expression of carry out is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) x'y + x'z + yz  
   (b) x + y + z  
   (c) xy + xz + yz  
   (d) xy' + xz' + yz

   answer: c — xy + xz + yz  
   explanation: In a full adder the carry out is 1 when at least two of the three inputs are 1, which is written as the majority function xy + xz + yz. The sum output is x ⊕ y ⊕ z.

3. **A half-adder circuit has:** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) 1 input, 2 outputs  
   (b) 2 inputs, 2 outputs  
   (c) 2 inputs, 1 output  
   (d) 3 inputs, 2 outputs

   answer: b — 2 inputs, 2 outputs  
   explanation: A Half Adder is a basic combinational circuit used to add two binary digits. 2 inputs: A and B 2 outputs: Sum (S) and Carry (C) The operations are: Sum (S) = A ⊕ B (XOR operation) Carry (C) = A . B (AND operation)

## Binary Codes (BCD, Gray, Excess-3) (1)

1. **The number of bit in BCD Code?** *[BDCCL 2022 nipu bhai mcq 229]*  
   (a) 2  
   (b) 7  
   (c) 8  
   (d) 4

   answer: d — 4
