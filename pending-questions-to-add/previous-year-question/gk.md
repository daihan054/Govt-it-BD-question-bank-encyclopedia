<!-- TOC START -->
**Table of Contents** — 3 subtopics · 28 questions

MCQ **previous-year questions** for **General Knowledge**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Everyday Science (21)](#everyday-science-21)
- [Bangladesh Affairs (4)](#bangladesh-affairs-4)
- [International Affairs (3)](#international-affairs-3)

<!-- TOC END -->

---

## Everyday Science (21)


1. **____ complement method is predominantly used to represent negative numbers in computer systems.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) 1's  
   (b) 2's  
   (c) 9's  
   (d) 10'

   answer: b — 2's  
   explanation: 2’s is the most commonly used method to represent negative numbers in computers. ▪ 1’s complement → older method, but less efficient due to dual zero representation. ▪ 9’s complement and 10’s complement → used in decimal arithmetic, not binary systems.

2. **In a floating point representation, 'machine epsilon' refers to:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) The largest representable number  
   (b) The smallest representable number  
   (c) the difference between one and the next larger representable number sid  
   (d) The rounding error in subtraction

   answer: c — the difference between one and the next larger representable number sid  
   explanation: Machine epsilon shows the smallest difference from 1 to the next representable number.

3. **If |A| = m, |B| = n then the number of injective functions A → B (m \<= n) is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) P(n, m)  
   (b) C(n, m)  
   (c) nm  
   (d) m

   answer: a — P(n, m)  
   explanation: An injective (one-to-one) function must send different elements of A to different elements of B. So you choose m elements from the n available and order them — that is the number of permutations P(n, m) = n!/(n−m)!.

4. **Strict two-phase locking-** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 850]*  
   (a) All locks  
   (b) Only read locks  
   (c) only write locks  
   (d) No locks

   answer: a — All locks  
   explanation: The book keys “all locks”. In strict two-phase locking a transaction holds its exclusive (write) locks until it commits or aborts, which prevents cascading rollbacks; the stricter variant, rigorous 2PL, holds every lock — read locks included — until commit. NOTE: the option texts were printed incomplete in the book, so check them against the original paper.

5. **Which of the following could be the correct interpretation of 10110011?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 850]*  
   (a) 179  
   (b) B3  
   (c) -77  
   (d) All of the above

   answer: d — All of the above  
   explanation: The binary number: ``` 10110011 ``` can have different interpretations depending on the number system and whether it is signed or unsigned. \*\*a. As unsigned binary\*\* ``` 10110011₂ = 128 + 32 + 16 + 2 + 1 = 179 ``` So, (a) 179 is correct. \*\*b. As hexadecimal\*\* Group into 4 bits: ``` 1011 0011 B 3 ``` Therefore: ``` 10110011₂ = B3₁₆ ``` So, (b) B3 is correct. \*\*c. As signed 8-bit two's complement\*\* Since the MSB is 1, it represents a negative number. Find the magnitude: ``` 10110011 ↓ invert 01001100 ↓ add 1 01001101 ``` ``` 01001101₂ = 64 + 8 + 4 + 1 = 77 ``` Therefore: ``` 10110011 = -77 ``` So, (c) -77 is also correct.

6. **For velocity (V) frequency (f), and wavelength (λ), we have:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) v = f / λ  
   (b) v=λ/f  
   (c) v = f\\* λ  
   (d) v = f + λ

   answer: c — v = f\\* λ  
   explanation: The velocity (v) of a wave is the distance traveled per unit time. Since wavelength (λ) represents distance per cycle and frequency (f) represents cycles per second, multiplying them gives velocity: v = f\\* λ

7. **The main goal of project scheduling is to:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) minimize coding error  
   (b) allocate resources & set deadlines  
   (c) test software early  
   (d) improve documentation quality

   answer: b — allocate resources & set deadlines  
   explanation: The main goal of project scheduling is to determine: ▪ What tasks need to be done ▪ When each task should be completed ▪ Who/resources will be assigned to each task ▪ Deadlines for completing the project Project Scheduling ↓ Allocate Resources + Set Deadlines

8. **Convert $(101.101)_2$ into a decimal number.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 4.525  
   (b) 4.535  
   (c) 5.515  
   (d) 5.625

   answer: d — 5.625  
   explanation: $(101.101)_2$ \*\*Integer part:\*\* $$1 \times 2^2 + 0 \times 2^1 + 1 \times 2^0 = 4 + 0 + 1 = 5$$ \*\*Fractional part:\*\* $$1 \times 2^{-1} + 0 \times 2^{-2} + 1 \times 2^{-3} = 0.5 + 0 + 0.125 = 0.625$$ Therefore, $$(101.101)_2 = 5 + 0.625 = 5.625$$ Answer: (d) 5.625

9. **Which C operator below has a right to left associativity?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) \\*  
   (b) +  
   (c) ?  
   (d) =

   answer: d — =  
   explanation: The assignment operator = is right-associative, so a = b = c is grouped as a = (b = c). Arithmetic operators such as \* and + associate left to right (the conditional ?: is also right-associative).

10. **Von-Neumann architecture uses memory for data and instructions.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) separate  
   (b) same  
   (c) no  
   (d) None of the above

   answer: b — same  
   explanation: Von Neumann architecture keeps programs and data in the same memory, reached over one bus — which is also the cause of the von Neumann bottleneck. Harvard architecture is the one with separate memories.

11. **____ is not used as a performance metric for a regression model.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) R2  
   (b) RMSE  
   (c) Recall  
   (d) MAE

   answer: c — Recall  
   explanation: Recall is a classification metric, computed from true and false positives, so it has no meaning for a regression model. R², RMSE and MAE are the usual regression metrics.

12. **____ ensures that data cannot be altered in a block chain. 9.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Consensus mechanism  
   (b) Smart contract  
   (c) Immutability  
   (d) Distributed ledger

   answer: c — Immutability  
   explanation: Immutability is what stops data in a blockchain from being altered: each block stores the hash of the previous one, so changing an old record would break every hash after it, and the network would reject the chain.

13. **If A⊆B then A∩B:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) A  
   (b) B  
   (c) AUB  
   (d) Φ

   answer: a — A  
   explanation: \*\*Because all elements of A are already in B.\*\* \*\*Example:\*\* A = {1, 2}, B = {1, 2, 3} → A ∩ B = \*\*{1, 2}\*\* = \*\*A\*\* \*\*Subset:\*\* A ⊆ B → A can be equal to B. \*\*Proper subset:\*\* A ⊂ B → A must be smaller than B.

14. **Basic difference between combinational and sequential circuits lies in:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Feedback used  
   (b) Logic gates used  
   (c) Inputs  
   (d) None of the above

   answer: a — Feedback used  
   explanation: A sequential circuit feeds part of its output back as input, so it remembers earlier inputs; a combinational circuit has no such feedback and its output depends only on the present inputs. Both are built from the same gates.

15. **Which of the following runs the fastest?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) O(log(n))  
   (b) O(n)  
   (c) O(n \\* log(n))  
   (d) O()

   answer: a — O(log(n))  
   explanation: $$O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n)$$

16. **____ equation describes the wave nature of particles.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Schrödinger  
   (b) Maxwell's  
   (c) Newton's wave  
   (d) Gauss-Jordan

   answer: a — Schrödinger  
   explanation: The Schrödinger equation describes the wave nature of particles: its solution, the wave function, gives the probability of finding a particle at each point. Maxwell's equations describe electromagnetic waves instead.

17. **Frequency range of the VHF band is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) 3-30 MHz  
   (b) 30-300 MHz  
   (c) 300 MHz – 3 GHz  
   (d) 3 GHz – 30 GHz

   answer: b — 30-300 MHz  
   explanation: The VHF (Very High Frequency) band runs from 30 MHz to 300 MHz. 3–30 MHz is HF and 300 MHz–3 GHz is UHF.

18. **As per maximum power transfer theorem, maximum power transfer occurs when:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) $R_L = 0$  
   (b) $R_L = R_S$  
   (c) $R_L = \alpha$  
   (d) $R_L = 0$ or α

   answer: b — $R_L = R_S$  
   explanation: Maximum power is delivered to the load when the load resistance equals the source (internal) resistance, R_L = R_S. At that point the transfer efficiency is 50%.

19. **For the symbol times of QPSK (TQ) and BPSK (TB), we have:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) TQ = 0.25TB  
   (b) TQ = 4TB  
   (c) TQ = 0.5TB  
   (d) TQ = 2TB

   answer: d — TQ = 2TB  
   explanation: QPSK carries 2 bits per symbol against 1 bit for BPSK, so at the same bit rate each QPSK symbol lasts twice as long: TQ = 2TB.

20. **MOV AX, BX:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) copies content of AX to BX  
   (b) copies content of BX to AX  
   (c) erases content of both AX and BX  
   (d) is a wrong instruction

   answer: b — copies content of BX to AX  
   explanation: MOV AX, BX means: AX←BX So, the content of BX is copied into AX.

21. **____ mapping is not a useful cache mapping technique.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) Direct  
   (b) Set associative  
   (c) Fully associative  
   (d) Random

   answer: d — Random  
   explanation: The three cache mapping techniques are direct, fully associative and set associative. There is no “random mapping” — randomness appears only in the replacement policy, not in the mapping.

## Bangladesh Affairs (4)





1. **During the Liberation War in 1971, the Bangladesh Citizens' Committee (BCC) in the USA was established by-** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) Fazle Hasan Abed  
   (b) Rehman Sobhan  
   (c) Abu Sayeed Chowdhury  
   (d) Dr. Muhammad Yunus

   answer: c — Abu Sayeed Chowdhury  
   explanation: The book credits Abu Sayeed Chowdhury, who led Bangladesh's campaign abroad during the 1971 Liberation War and organised support committees in the West, with establishing the Bangladesh Citizens' Committee in the USA.

2. **Who serves as the Chairperson of Bangladesh's Executive Committee of the National Economic Council (ECNEC)?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) President  
   (b) Prime Minister  
   (c) Finance Minister  
   (d) Bangladesh Bank Governor

   answer: b — Prime Minister  
   explanation: ECNEC, the Executive Committee of the National Economic Council, approves large public investment projects, and the Prime Minister serves as its chairperson.

3. **During the Liberation War of 1971, the city of Dhaka was under which sector?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) Sector 2  
   (b) Sector 4  
   (c) Sector 7  
   (d) Sector 11

   answer: a — Sector 2  
   explanation: During the 1971 Liberation War the capital Dhaka fell under Sector 2, which covered Dhaka, Comilla and Faridpur.

4. **Which year did Bangladesh become a member of the United Nations?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) 1972  
   (b) 1973  
   (c) 1974  
   (d) 1975

   answer: c — 1974  
   explanation: Bangladesh became the 136th member of the United Nations on 17 September 1974.

## International Affairs (3)




1. **Which two country is hosting FIFA ASEAN Cup 2026?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Indonesia and Hongkong  
   (b) Philippines and Hongkong  
   (c) Malaysia and Indonesia  
   (d) Philippines and Indonesia

   answer: a — Indonesia and Hongkong  
   explanation: The book keys Indonesia and Hong Kong as the hosts of the FIFA ASEAN Cup 2026. NOTE: this is a very recent event, so confirm the hosts from the original paper or a current source before relying on the key.

2. **Where is the headquarters of SAARC (South Asian Association for Regional Cooperation) located?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) Dhaka  
   (b) New Delhi  
   (c) Kathmandu  
   (d) Colombo

   answer: c — Kathmandu  
   explanation: The SAARC Secretariat is in Kathmandu, Nepal, where it has been since the body was set up in 1985.

3. **Where is the headquarters of the World Bank located?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) New York  
   (b) Washington D.C.  
   (c) Geneva  
   (d) London

   answer: b — Washington D.C.  
   explanation: The World Bank has its headquarters in Washington, D.C., USA — as does the IMF. The UN is in New York and the WTO in Geneva.
