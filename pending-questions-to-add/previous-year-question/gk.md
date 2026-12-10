<!-- TOC START -->
**Table of Contents** — 5 subtopics · 86 questions

MCQ **previous-year questions** for **General Knowledge**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Everyday Science (28)](#everyday-science-28)
- [Bangladesh Affairs (28)](#bangladesh-affairs-28)
- [International Affairs (24)](#international-affairs-24)
- [Sports (3)](#sports-3)
- [Geography & Environment (3)](#geography--environment-3)

<!-- TOC END -->

---

## Everyday Science (28)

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

22. **Which of the following ecosystems covers the largest area of the earth's surface?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) Desert Ecosystem  
   (b) Grassland Ecosystem  
   (c) Mountain Ecosystem  
   (d) Marine Ecosystem

   answer: d — Marine Ecosystem  
   explanation: Oceans and seas cover about **71%** of the earth's surface, so the **marine ecosystem** is by far the largest. Deserts, grasslands and mountains are land ecosystems, and all land together is only about 29% of the surface.

23. **'Thalassemia' is a hereditary disease affecting —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) Lungs  
   (b) Blood  
   (c) Heart  
   (d) Kidney

   answer: b — Blood  
   explanation: Thalassemia is an inherited **blood** disorder. The body makes too little or faulty haemoglobin, the protein in red blood cells that carries oxygen, so the patient suffers from anaemia.

24. **Martin Cooper is known for his invention of —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) Digital Camera  
   (b) X-ray  
   (c) Solar Energy  
   (d) Mobile Phone

   answer: d — Mobile Phone  
   explanation: Martin Cooper, an engineer at Motorola, made the first handheld **mobile phone** call in 1973, so he is called the father of the mobile phone. The X-ray was discovered by Wilhelm Röntgen and the digital camera was built by Steven Sasson.

25. **Which word does NOT match with the other words?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 960]*  
   (a) Pharynx  
   (b) Bronchiole  
   (c) Auricle  
   (d) Alveoli

   answer: c — Auricle  
   explanation: Pharynx, bronchiole and alveoli are all parts of the **respiratory system** (the air path to the lungs and the tiny air sacs where gas exchange happens).

   **Auricle** is a chamber of the **heart** (atrium) - or the outer ear - so it does not belong to the group.

26. **How many feet are equal to 1 nautical mile?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 5220  
   (b) 7080  
   (c) 6250  
   (d) 6076

   answer: d — 6076  
   explanation: 1 nautical mile = 1852 metres. Since 1 foot = 0.3048 m, 1852 ÷ 0.3048 ≈ **6076 feet** (about 1.15 ordinary miles; an ordinary mile is 5280 feet).

27. **Contact lenses are made from-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) Teflon  
   (b) Polyvinyl chloride  
   (c) Perspex  
   (d) None of them

   answer: c — Perspex  
   explanation: Hard contact lenses were traditionally made of **Perspex** (polymethyl methacrylate, PMMA), a clear, light and strong plastic. Teflon is used for non-stick coatings and PVC for pipes and cable insulation.

28. **Which virus causes swine flu?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) H1N5  
   (b) H5N1  
   (c) H5N5  
   (d) H1N1

   answer: d — H1N1  
   explanation: Swine flu is caused by the **H1N1** influenza A virus (it caused the 2009 pandemic). H5N1 is the bird flu (avian influenza) virus.

## Bangladesh Affairs (28)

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

5. **The highest peak in Bangladesh is—** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) Saka Haphong  
   (b) Bijoy Tajingdong  
   (c) Dumlong  
   (d) Keokradong

   answer: a — Saka Haphong  
   explanation: The book marks (c) Dumlong, but **Saka Haphong** (also called Mowdok Mual) in Thanchi, Bandarban, about 1,050 m, is the highest peak in Bangladesh according to modern GPS/SRTM surveys. Dumlong (about 1,021 m) is lower and is usually listed after it. Older textbooks name Tajingdong (Bijoy) and earlier Keokradong, but both are actually lower than Saka Haphong.

6. **When will Bangladesh exit from the LDC category?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) 2024  
   (b) 2025  
   (c) 2026  
   (d) 2027

   answer: c — 2026  
   explanation: The UN General Assembly decided in November 2021 that Bangladesh would graduate from the Least Developed Country (LDC) category on **24 November 2026**, after a five-year preparation period instead of the usual three because of COVID-19.

7. **The film based on the Liberation War, 'Rupali Saikate', was directed by—** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) Alamgir Kabir  
   (b) Tanvir Mokammel  
   (c) Tanvir Kabir  
   (d) Tarek Masood

   answer: a — Alamgir Kabir  
   explanation: "Rupali Saikate" (রূপালী সৈকতে, 1979) was directed by **Alamgir Kabir**, who also made "Dhire Bohe Meghna" and the Liberation War documentary "Liberation Fighters". Tanvir Mokammel and Tareque Masud are other well-known Bangladeshi filmmakers.

8. **In 1997, UNESCO declared the 'Sundarbans' as the —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) 798th World Heritage Site  
   (b) 997th World Heritage Site  
   (c) 879th World Heritage Site  
   (d) 789th World Heritage Site

   answer: a — 798th World Heritage Site  
   explanation: UNESCO listed the Bangladesh part of the Sundarbans as a World Heritage Site on 6 December 1997. It is counted as the **798th** site (its UNESCO reference number is 798).

9. **Which article of the constitution of Bangladesh establishes the fundamental right of education for all?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) 13  
   (b) 17  
   (c) 21  
   (d) 27

   answer: b — 17  
   explanation: Article 17 of the Constitution of Bangladesh is about ‘free and compulsory education’ for all children. Strictly, it is a Fundamental Principle of State Policy (Part II), not a fundamental right (Part III), but it is the article that deals with education for all. Article 13 is about ownership, 21 about duties of citizens and 27 about equality before law.

10. **The mosque of Binot Bibi is located at -** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) Rajshahi  
   (b) Cumilla  
   (c) Dhaka  
   (d) Bandarban

   answer: c — Dhaka  
   explanation: Binot Bibi Mosque stands at Narinda in Old Dhaka. It was built in 1457 (Sultanate period) and is considered the oldest surviving brick mosque in Dhaka city.

11. **The total number of border districts of Bangladesh is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) 29  
   (b) 32  
   (c) 45  
   (d) 53

   answer: b — 32  
   explanation: Bangladesh has 32 border districts: 30 districts touch India and 3 touch Myanmar (Cox's Bazar, Bandarban and Rangamati). Rangamati touches both, so the total is 30 + 3 − 1 = 32.

12. **Who has designed the logo of Mujib Year?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) Qamrul Hasan  
   (b) Hashem Khan  
   (c) Sabyasachi Hazra  
   (d) Nithun Kundu

   answer: c — Sabyasachi Hazra  
   explanation: The logo of Mujib Borsho (the birth centenary of Bangabandhu Sheikh Mujibur Rahman, 2020–21) was designed by artist Sabyasachi Hazra.

13. **Name of the bank established under Bangladesh Police Welfare Trust -** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) Mutual Trust Bank  
   (b) Community Bank Bangladesh Limited  
   (c) IFIC Bank  
   (d) Trust Bank Bangladesh Limited

   answer: b — Community Bank Bangladesh Limited  
   explanation: Community Bank Bangladesh Limited was set up in 2019 by the Bangladesh Police Welfare Trust. Trust Bank, by contrast, is sponsored by the Army Welfare Trust.

14. **The total number of border districts of Bangladesh is-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 951]*  
   (a) 29  
   (b) 32  
   (c) 45  
   (d) 53

   answer: b — 32  
   explanation: Bangladesh has 32 border districts: 30 districts touch India and 3 touch Myanmar (Cox's Bazar, Bandarban and Rangamati). Rangamati touches both, so the total is 30 + 3 − 1 = 32.

15. **The river Padma enters into Bangladesh through -** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 951]*  
   (a) Sylhet  
   (b) Rajshahi  
   (c) Mymensingh  
   (d) Pabna

   answer: b — Rajshahi  
   explanation: The Ganges enters Bangladesh from India in the Rajshahi region (at Shibganj, Chapai Nawabganj, in Rajshahi division) and from there is called the Padma. Sylhet is where the Surma–Kushiyara enter, and Mymensingh is on the Brahmaputra.

16. **The Constitution Drafting Committee of Bangladesh formed in 1972 had-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 951]*  
   (a) 21 members  
   (b) 24 members  
   (c) 31 members  
   (d) 34 members

   answer: d — 34 members  
   explanation: The Constitution Drafting Committee, formed on 11 April 1972, had 34 members with Dr. Kamal Hossain as chairman. Razia Banu was its only woman member and Suranjit Sengupta its only opposition member.

17. **Which bank was the first to introduce dual-currency debit card system in Bangladesh?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 951]*  
   (a) Mutual Trust Bank  
   (b) City Bank  
   (c) Dutch Bangla Bank  
   (d) AB Bank

   answer: d — AB Bank  
   explanation: A dual-currency debit card lets one card spend both taka (at home) and US dollars (abroad) from two linked accounts. The book's answer is AB Bank, which was given credit for launching it.

18. **The number of tribes living in the Chattogram Hill Tracts is -** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*  
   (a) 7  
   (b) 9  
   (c) 11  
   (d) 15

   answer: c — 11  
   explanation: The Chattogram Hill Tracts are home to 11 ethnic groups, such as Chakma, Marma, Tripura, Mro, Tanchangya, Bawm, Pankhua, Lushai, Khyang, Khumi and Chak.

19. **প্রধানমন্ত্রী শেখ হাসিনা কোন সনে জাতিসংঘের পরিবেশ বিষয়ে সর্বোচ্চ সম্মাননা 'চ্যাম্পিয়ন অব দ্য আর্থ' খেতাবে ভূষিত হন?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) 2017  
   (b) 2015  
   (c) 2018  
   (d) 2019

   answer: b — 2015  
   explanation: In **2015** the UN Environment Programme (UNEP) gave Sheikh Hasina the **'Champions of the Earth'** award in the *Policy Leadership* category, for Bangladesh's work on adapting to climate change. It is the UN's highest environmental honour.

20. **২০২০-২০২১ অর্থবছরের বাজেট বাংলাদেশের কততম বাজেট?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) ৪৭তম  
   (b) ৪৬তম  
   (c) ৪৯তম  
   (d) ৪৮তম

   answer: c — ৪৯তম  
   explanation: The 2020-21 budget, placed by Finance Minister A H M Mustafa Kamal on 11 June 2020 (size about 5,68,000 crore taka), was Bangladesh's **49th budget (৪৯তম)**. The first budget (1972-73) was placed by Tajuddin Ahmad.

21. **বঙ্গবন্ধুর গ্রামটি কোন নদীর তীরে অবস্থিত?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 962]*  
   (a) মধুমতি  
   (b) কুমার  
   (c) ভৈরব  
   (d) বাইগার

   answer: d — বাইগার  
   explanation: Bangabandhu Sheikh Mujibur Rahman's village, **Tungipara** (Gopalganj), lies on the bank of the **Baigar (বাইগার)** river, a small river that flows into the Madhumati.

22. **বাংলাদেশে প্রথম করোনা রোগী সনাক্ত হয় কবে?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 962]*  
   (a) ৬ মার্চ, ২০২০  
   (b) ৭ মার্চ, ২০২০  
   (c) ৮ মার্চ, ২০২০  
   (d) ১৭ মার্চ, ২০২০

   answer: c — ৮ মার্চ, ২০২০  
   explanation: IEDCR announced the first three confirmed COVID-19 (coronavirus) patients in Bangladesh on **8 March 2020** ("৮ মার্চ, ২০২০"). The first death was reported later, on 18 March 2020.

23. **বাংলাদেশের মুক্তিযুদ্ধে অংশগ্রহণকারী নারী মুক্তিযোদ্ধা কতজন?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 962]*  
   (a) ৫৭০ জন  
   (b) ৪৫০ জন  
   (c) ৩০৭ জন  
   (d) ২০৩ জন

   answer: d — ২০৩ জন  
   explanation: According to the gazetted list of the Ministry of Liberation War Affairs (as reported in 2020), **203** women ("২০৩ জন") are officially listed as freedom fighters of the 1971 Liberation War. War-affected women honoured as "বীরাঙ্গনা" are listed separately.

24. **SLR stands for-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) Self Leading Restriction  
   (b) Statutory Liquidity Ratio  
   (c) Strict Liquid Ratio  
   (d) Statutory Level of Reserve

   answer: b — Statutory Liquidity Ratio  
   explanation: **SLR = Statutory Liquidity Ratio**: the share of its deposits that a commercial bank must keep in liquid assets such as cash, gold or approved government securities. In Bangladesh it is set by Bangladesh Bank. It is different from CRR (Cash Reserve Ratio), which must be kept as cash with the central bank.

25. **When did Bangladesh become a member of the OIC?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 1970  
   (b) 1975  
   (c) 1973  
   (d) 1974

   answer: d — 1974  
   explanation: Bangladesh joined the **OIC** (Organisation of Islamic Cooperation) in **February 1974**, at the second OIC summit in Lahore, Pakistan, attended by Bangabandhu Sheikh Mujibur Rahman.

26. **Bangladesh Bank introduced its e-library on-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 13 May 2012  
   (b) 14 May 2012  
   (c) 14 May 2013  
   (d) 14 June 2014

   answer: a — 13 May 2012  
   explanation: The book marks (d), but news reports (e.g. Daily Sun, 14 May 2012) say Governor Atiur Rahman inaugurated Bangladesh Bank's online library and e-news clipping software at the head office in Dhaka on **Sunday, 13 May 2012**. No e-library launch on 14 June 2014 is reported.

27. **Free market economy started in Bangladesh in-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 1989  
   (b) 1990  
   (c) 1991  
   (d) 1992

   answer: c — 1991  
   explanation: Bangladesh formally adopted the **free market economy in 1991**, when the new government carried out wide reforms: trade liberalisation, privatisation and lower tariffs, under structural adjustment programmes.

28. **Pundranagar is the previous name of:** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   (a) Comilla  
   (b) Barishal  
   (c) Bogura  
   (d) Dhaka

   answer: c — Bogura  
   explanation: Pundranagar was the ancient city that is now **Mahasthangarh**, the oldest known city site in Bangladesh. Mahasthangarh is located in **Bogura** district.

## International Affairs (24)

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

4. **Which two seas does the Suez Canal connect?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) Arabian Sea and Mediterranean Sea  
   (b) Mediterranean Sea and Red Sea  
   (c) Persian Gulf and Black Sea  
   (d) Black Sea and Arabian Sea

   answer: b — Mediterranean Sea and Red Sea  
   explanation: The Suez Canal in Egypt runs from Port Said to Suez. It joins the **Mediterranean Sea** in the north with the **Red Sea** in the south, giving ships a short route between Europe and Asia without going around Africa.

5. **Who won the Nobel Peace Prize in 2024?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) David Baker  
   (b) John Jumper  
   (c) Nihon Hidankyo  
   (d) Gary Ruvkun

   answer: c — Nihon Hidankyo  
   explanation: The 2024 Nobel Peace Prize went to **Nihon Hidankyo**, a Japanese organisation of atomic bomb survivors (Hibakusha) from Hiroshima and Nagasaki who campaign for a world free of nuclear weapons. David Baker and John Jumper shared the 2024 Chemistry prize, and Gary Ruvkun shared the 2024 Physiology or Medicine prize.

6. **Strasbourg belongs to which country?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) France  
   (b) Germany  
   (c) Canada  
   (d) Russia

   answer: a — France  
   explanation: Strasbourg is a city in north-eastern **France**, on the border with Germany. It hosts the European Parliament and the Council of Europe.

7. **The most densely populated country in the world is —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) Bangladesh  
   (b) China  
   (c) Monaco  
   (d) Indonesia

   answer: c — Monaco  
   explanation: **Monaco**, a tiny city-state on the French Riviera, has the highest population density of any country, with about 19,000 or more people per sq km. Bangladesh is the most densely populated among large countries (excluding city-states), but not overall.

8. **The 2024 Summer Olympics were hosted in —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) China  
   (b) France  
   (c) United Kingdom  
   (d) United States

   answer: b — France  
   explanation: The 2024 Summer Olympics (the XXXIII Olympiad) were held in **Paris, France**, from 26 July to 11 August 2024. China hosted in 2008, the UK (London) in 2012, and the next Summer Games (2028) go to Los Angeles, USA.

9. **Who is the founder of 'SpaceX'?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) Elon Musk  
   (b) Eric Yuan  
   (c) Ray Tomlinson  
   (d) Larry Page

   answer: a — Elon Musk  
   explanation: **Elon Musk** founded SpaceX (Space Exploration Technologies Corp.) in 2002. Eric Yuan founded Zoom, Ray Tomlinson invented network e-mail, and Larry Page co-founded Google.

10. **What is the name of the data center that the EU unveiled to probe crimes in Ukraine?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) Tulip  
   (b) Metro  
   (c) Game Changer  
   (d) None of these

   answer: c — Game Changer  
   explanation: In February 2023 the EU's agency Eurojust launched a central database in The Hague to store evidence of war crimes committed in Ukraine. Eurojust and the media described it as a **"game changer"** for prosecuting these crimes, and this is the expected answer. Its formal name is the Core International Crimes Evidence Database (CICED).

11. **Black Monday is related to -** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) Stock market  
   (b) Bank  
   (c) Income tax  
   (d) Finance

   answer: a — Stock market  
   explanation: ‘Black Monday’ is the name of 19 October 1987, when stock markets around the world crashed and the US Dow Jones index fell about 22% in a single day. So it is linked with the stock market.

12. **Which of the following countries is the latest member of the United Nations?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) Ethiopia  
   (b) Sierra Leone  
   (c) Andorra  
   (d) South Sudan

   answer: d — South Sudan  
   explanation: South Sudan became independent and joined the UN on 14 July 2011 as the 193rd member — the newest one. Ethiopia was a founding member (1945), Sierra Leone joined in 1961 and Andorra in 1993.

13. **Which country is called "Thunderbolt of Asia"?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) Nepal  
   (b) Sri Lanka  
   (c) Bhutan  
   (d) Maldives

   answer: c — Bhutan  
   explanation: Bhutan is known as ‘Druk Yul’, the ‘Land of the Thunder Dragon’, and in Bangladeshi exam books it is called the ‘Thunderbolt of Asia’. Nepal is the ‘Land of the Himalayas’ and Sri Lanka the ‘Pearl of the Indian Ocean’.

14. **How many countries are members of Commonwealth?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 951]*  
   (a) 47  
   (b) 51  
   (c) 57  
   (d) 61

   answer: none of the printed options is correct — see the explanation  
   explanation: None of the printed options is correct. At the time of this exam (November 2020) the Commonwealth of Nations had **54** member countries. Gabon and Togo joined in June 2022, so it now has **56** members.

15. **What is the position of Bangladesh in the Financial Privacy Index 2020?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 951]*  
   (a) $29^{th}$  
   (b) $37^{th}$  
   (c) $43^{rd}$  
   (d) $54^{th}$

   answer: d — $54^{th}$  
   explanation: The index meant here is the Tax Justice Network's **Financial Secrecy Index (FSI) 2020**, which ranks countries by how much they help hide money. Bangladesh was ranked 54th in it.

16. **The headquarter of World Economic Forum is situated in-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 951]*  
   (a) Cologny  
   (b) Geneva  
   (c) Davos  
   (d) San Francisco

   answer: a — Cologny  
   explanation: The World Economic Forum's headquarters is in Cologny, a suburb of Geneva, Switzerland. Davos is only where its famous annual meeting is held.

17. **The term of a non-permanent member of the UN Security Council is-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 951]*  
   (a) 2 years  
   (b) 3 years  
   (c) 5 years  
   (d) 7 years

   answer: a — 2 years  
   explanation: The UN Security Council has 5 permanent members and 10 non-permanent members. The General Assembly elects the non-permanent members for a 2-year term, 5 of them each year.

18. **Which one of the following is not an official language of the United Nations?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*  
   (a) Arabic  
   (b) Chinese  
   (c) Portuguese  
   (d) Spanish

   answer: c — Portuguese  
   explanation: The UN has six official languages: Arabic, Chinese, English, French, Russian and Spanish. Portuguese is not one of them.

19. **প্রতিবছর বিশ্ব তামাকমুক্ত দিবস পালিত হয় কোন তারিখে?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) ৩০ এপ্রিল  
   (b) ৩০ জুন  
   (c) ৩১ মে  
   (d) ৩১ জুলাই

   answer: c — ৩১ মে  
   explanation: **World No Tobacco Day** ('বিশ্ব তামাকমুক্ত দিবস') is observed every year on **31 May (৩১ মে)**. It was started by the World Health Organization (WHO) in 1987 to make people aware of the harm caused by tobacco.

20. **'জোংখা' কোন দেশের ভাষা?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) ভুটান  
   (b) সুদান  
   (c) কেনিয়া  
   (d) গিনিবিসাউ

   answer: a — ভুটান  
   explanation: **Dzongkha** ('জোংখা') is the national and official language of **Bhutan (ভুটান)**. It is a Tibetan-family language written in the Tibetan script.

   Sudan's official languages are Arabic and English, Kenya uses Swahili and English, and Guinea-Bissau uses Portuguese.

21. **করোনা ভাইরাস নিয়ে তথ্য গোপন করার অভিযোগ এনে যুক্তরাষ্ট্রের কোন অঙ্গরাজ্য চীনের বিরুদ্ধে মামলা করেছে?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 962]*  
   (a) মিসৌরি  
   (b) নিউইয়র্ক  
   (c) ক্যালিফোর্নিয়া  
   (d) আলাস্কা

   answer: a — মিসৌরি  
   explanation: In April 2020 the US state of **Missouri** ("মিসৌরি") filed a lawsuit against the Chinese government, accusing it of hiding information about the coronavirus outbreak. It was the first US state to sue China over COVID-19.

22. **'লিটল বাংলাদেশ' এর অবস্থান কোথায়?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 962]*  
   (a) লস এঞ্জেলস  
   (b) পূর্ব লন্ডন  
   (c) জাঞ্জিবার  
   (d) ইয়োকোহামা

   answer: a — লস এঞ্জেলস  
   explanation: "Little Bangladesh" ("লিটল বাংলাদেশ") is an officially named neighbourhood in **Los Angeles**, California, USA, recognised by the city in 2010. East London's Bangladeshi area is called "Banglatown" (Brick Lane), not Little Bangladesh.

23. **Which one is not a part of the World Bank Group?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   (a) IFC  
   (b) IDA  
   (c) IMF  
   (d) IBRD

   answer: c — IMF  
   explanation: The World Bank Group has five members: **IBRD**, **IDA**, **IFC**, **MIGA** and **ICSID**.

   The **IMF** (International Monetary Fund) is a separate Bretton Woods institution, so it is not part of the World Bank Group.

24. **World Literacy Day is observed on-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) September 18  
   (b) September 8  
   (c) October 8  
   (d) August 8

   answer: b — September 8  
   explanation: **International (World) Literacy Day** is observed every year on **8 September**. UNESCO declared it in 1966 and it was first observed in 1967.

## Sports (3)

1. **Who was the captain of the team that won the first ICC Men's ODI Cricket World Cup?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) Clive Lloyd  
   (b) Kapil Dev  
   (c) Alan Border  
   (d) Steve Waugh

   answer: a — Clive Lloyd  
   explanation: The first Cricket World Cup was held in England in 1975, and the West Indies won it under captain **Clive Lloyd**. Kapil Dev led India to the 1983 title, Allan Border led Australia in 1987 and Steve Waugh in 1999.

2. **‘Playing It My Way’ is written by -** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) Sohaib Akhter  
   (b) Sachin Tendulkar  
   (c) Sir Don Bradman  
   (d) Tiger Woods

   answer: b — Sachin Tendulkar  
   explanation: ‘Playing It My Way’ (2014) is the autobiography of Indian cricketer Sachin Tendulkar. Shoaib Akhtar's autobiography is ‘Controversially Yours’.

3. **In which of the following countries did the game of chess originate?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) India  
   (b) China  
   (c) Japan  
   (d) Russia

   answer: a — India  
   explanation: Chess began in **India** around the 6th century as **chaturanga**. It then spread to Persia (as shatranj) and from there to Europe.

## Geography & Environment (3)

1. **In which sea would you find the Great Barrier Reef?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) Coral Sea  
   (b) Black Sea  
   (c) Aral Sea  
   (d) Dead Sea

   answer: a — Coral Sea  
   explanation: The Great Barrier Reef, the world's largest coral reef system, lies in the Coral Sea off the north-east coast of Queensland, Australia.

2. **পৃথিবীতে কোন তারিখে সর্বত্র দিনরাতের দৈর্ঘ্য সমান হয়?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 962]*  
   (a) ২১ ডিসেম্বর  
   (b) ২২ মার্চ  
   (c) ২৩ জুন  
   (d) ২৩ সেপ্টেম্বর

   answer: d — ২৩ সেপ্টেম্বর  
   explanation: Day and night are equal everywhere on Earth on the two **equinoxes**, when the Sun is straight above the equator: **21 March** and **23 September** ("২৩ সেপ্টেম্বর"). 21 December and 21/23 June are solstices (shortest/longest days), so they are wrong.

3. **Which city is called the city of the Golden Gate?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) San Francisco  
   (b) London  
   (c) Paris  
   (d) New York

   answer: a — San Francisco  
   explanation: **San Francisco** (USA) is called the City of the Golden Gate after the Golden Gate strait and the famous Golden Gate Bridge that spans it.
