<!-- TOC START -->
**Table of Contents** — 4 subtopics · 137 questions

- [Circuits & Components (99)](#circuits--components-99)
  - [Power Systems, Transformers, Machines & Protection (25)](#power-systems-transformers-machines--protection-25)
  - [Circuit Analysis & Network Theorems (25)](#circuit-analysis--network-theorems-25)
  - [Transistors, Op-Amps & Amplifier Circuits (23)](#transistors-op-amps--amplifier-circuits-23)
  - [Semiconductor Devices & Diodes (15)](#semiconductor-devices--diodes-15)
  - [Passive Components & Materials (11)](#passive-components--materials-11)
- [Signals & Systems (17)](#signals--systems-17)
- [Power Systems & Generation (16)](#power-systems--generation-16)
- [Diodes & Rectifiers (5)](#diodes--rectifiers-5)

<!-- TOC END -->

---

## Circuits & Components (99)

### Power Systems, Transformers, Machines & Protection (25)

1. **In 3-phase system, phase difference between two consecutive phases is:** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 60^{\circ}  
    খ) 90^{\circ}  
    গ) 120^{\circ}  
    ঘ) 180^{\circ}

   answer: গ — 120^{\circ}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) 120°।** এক চক্রের 360° তিনটি phase সমান ভাগে ভাগ করে নেয়, তাই পাশাপাশি দুটি phase-এর মাঝে 120° ফাঁক থাকে।

   **আগে বেসিকটা বুঝি**

   - **AC** (alternating current) মানে এমন বিদ্যুৎ, যার voltage ঢেউয়ের মতো একবার বাড়ে, একবার কমে।
   - একটি পুরো ঢেউকে বলে এক **cycle**। বৃত্ত যেমন এক পাক ঘুরলে 360°, তেমনি এক cycle-কেও 360° ধরা হয়।
   - **Phase** মানে এখানে একটি আলাদা voltage-এর ঢেউ। 3-phase system-এ এমন তিনটি ঢেউ থাকে, নাম দেওয়া হয় R, Y, B।
   - **Phase difference** মানে একটি ঢেউয়ের তুলনায় আরেকটি ঢেউ কত ডিগ্রি পিছিয়ে আছে।

   Generator-এর ভিতরে তিনটি coil (তারের কুণ্ডলী) বৃত্তের চারদিকে সমান দূরত্বে বসানো থাকে। তাই ঘোরার সময় তিনটি coil-এ সবচেয়ে বেশি voltage একসঙ্গে আসে না, একটার পর একটা আসে।

   ![তিনটি phase-এর ঢেউ, পাশাপাশি দুটি চূড়ার মাঝে 120° ফাঁক](images/electrical-and-electronics-three-phase-waveform-120-degree.png)
   *নিচের তীরচিহ্ন দেখুন: এক চূড়া থেকে পরের চূড়া 120° দূরে। ছবি: Wikimedia Commons।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: পুরো cycle = 360°।
   - ধাপ ২: phase আছে 3টি, আর ফাঁকগুলো সমান।
   - ধাপ ৩: একটি ফাঁক = 360° ÷ 3 = **120°**।

   অর্থাৎ R চূড়ায় ওঠার 120° পরে Y, তারও 120° পরে B চূড়ায় ওঠে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 60° পেতে হলে 360 ÷ 60 = 6টি phase লাগত।
   - (খ) 90° দেখা যায় 2-phase system-এ। আবার শুধু coil বা শুধু capacitor থাকলে তার voltage ও current-এর মাঝেও 90° থাকে।
   - (ঘ) 180° মানে দুটি ঢেউ একদম উল্টো: একটি যখন সবচেয়ে উপরে, অন্যটি তখন সবচেয়ে নিচে।

   **পরীক্ষার জন্য মনে রাখুন**

   - সমান ভাগের n টি phase থাকলে ফাঁক = 360° ÷ n (n = 3 বা বেশি)।
   - তিন phase সমান হলে যেকোনো মুহূর্তে তিনটির যোগফল 0।
   - Star connection: line voltage = √3 × phase voltage, line current = phase current।
   - Delta connection: line voltage = phase voltage, line current = √3 × phase current।
   - 3-phase power: $P = \sqrt{3}\,V_L I_L \cos\phi$।

   </blockquote>
   </details>

2. **Which device is used to protect an electrical circuit from excessive current?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 802]*  
   (a) Circuit Breaker  
   (b) Fuse  
   (c) Transformer  
   (d) Resistor

   answer: a — Circuit Breaker  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Circuit Breaker।** Current নিরাপদ সীমার বেশি হলে circuit breaker নিজে থেকেই সংযোগ কেটে দেয়।

   **আগে বেসিকটা বুঝি**

   - **Current** মানে তার দিয়ে বিদ্যুতের প্রবাহ। প্রতিটি তারের একটা সহ্যসীমা আছে।
   - সীমার বেশি current গেলে তাকে বলে **overcurrent**। এতে তার গরম হয়ে আগুন পর্যন্ত লাগতে পারে।
   - Overcurrent দুইভাবে হয়। **Overload**: একসঙ্গে বেশি যন্ত্র চললে current একটু একটু করে সীমা ছাড়ায়। **Short circuit**: দুটি তার সরাসরি লেগে গেলে হঠাৎ বিশাল current ছোটে।

   **Circuit breaker** হলো একটি automatic switch। বাসার ছোট breaker-এর নাম **MCB** (miniature circuit breaker)। এর ভিতরে দুটি পাহারাদার আছে:

   | অংশ | কোন বিপদে কাজ করে | কীভাবে |
   |---|---|---|
   | Bimetal strip | Overload | গরমে বেঁকে switch খুলে দেয়, কিছুটা সময় নেয় |
   | Electromagnet | Short circuit | বড় current-এর চুম্বক-টানে প্রায় সঙ্গে সঙ্গে switch খোলে |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে বেশি current থেকে সুরক্ষা।
   - ধাপ ২: এই কাজ circuit breaker ও fuse দুটোই করে। তাই প্রশ্নটি একটু দ্ব্যর্থক, আর কোনো কোনো বইয়ে উত্তর fuse-ও পাবেন।
   - ধাপ ৩: এই প্রশ্নের দেওয়া উত্তর **circuit breaker**। পক্ষে যুক্তি হলো, দোষ সারানোর পর এটি আবার চালু করা যায়, বদলাতে হয় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Fuse পুরোপুরি ভুল নয়, এটিও overcurrent থেকে বাঁচায়। তবে এর তার গলে যায়, তাই প্রতিবার নতুন লাগাতে হয়।
   - (c) Transformer AC voltage বাড়ায় বা কমায়, সুরক্ষা দেয় না।
   - (d) Resistor current কমিয়ে রাখে, কিন্তু বিপদের সময় সংযোগ কাটে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Fuse একবার কাজ করলে বদলাতে হয়। MCB আবার ON করা যায়।
   - দুটোই load-এর সঙ্গে **series**-এ, live (phase) তারে বসে।
   - ELCB/RCCB কাজ করে earth-এ current leak করলে, অর্থাৎ shock থেকে বাঁচাতে।
   - Surge protector voltage-এর হঠাৎ লাফ থেকে, আর lightning arrester বজ্রপাতের voltage থেকে বাঁচায়।

   </blockquote>
   </details>

3. **Which instrument is used to measure the insulation resistance of an electrical circuit?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 802]*  
   (a) Fault Tester  
   (b) Megger  
   (c) Digital Multimeter  
   (d) Wattmeter

   answer: b — Megger  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Megger।** Megger উঁচু DC voltage দিয়ে insulation-এর খুব বড় resistance মাপে।

   **আগে বেসিকটা বুঝি**

   - তারের গায়ে যে plastic বা rubber-এর আবরণ থাকে, সেটাই **insulation**। এর কাজ বিদ্যুৎকে তারের ভিতরে আটকে রাখা।
   - **Resistance** মানে বিদ্যুৎ চলায় বাধা। Insulation-এর বাধা যত বেশি, তত ভালো।
   - ভালো insulation-এর resistance এত বেশি যে তা মাপা হয় **megaohm** (MΩ)-এ। 1 MΩ = 10 লাখ ohm।
   - Insulation ভিজে গেলে বা ফেটে গেলে এই মান কমে যায়। তখন current বাইরে leak করে, shock লাগতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এত বড় resistance দিয়ে সামান্য current চালাতেও উঁচু voltage লাগে।
   - ধাপ ২: সাধারণ multimeter ভিতরের ছোট battery দিয়ে মাপে। তাই insulation মাপতে গেলে সে শুধু `OL` দেখায়, মানে "আমার সীমার বাইরে"।
   - ধাপ ৩: **Megger** 500 V বা 1000 V-এর মতো উঁচু DC voltage দেয়। ফলে দুর্বল জায়গাও ধরা পড়ে, আর মান সরাসরি MΩ-এ পাওয়া যায়।

   মনে রাখার সূত্র নামেই আছে: **Meg**ger মাপে **meg**aohm।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Fault tester দোষ খোঁজার যন্ত্রের সাধারণ নাম। Insulation resistance মাপার নির্দিষ্ট যন্ত্র এটি নয়।
   - (c) Digital multimeter voltage, current ও সাধারণ resistance মাপে, কিন্তু কম voltage-এ।
   - (d) Wattmeter মাপে power, একক watt।

   **পরীক্ষার জন্য মনে রাখুন**

   | যন্ত্র | কী মাপে |
   |---|---|
   | Megger | Insulation resistance (MΩ) |
   | Ammeter | Current, series-এ লাগাতে হয় |
   | Voltmeter | Voltage, parallel-এ লাগাতে হয় |
   | Wattmeter | Power (W) |
   | Energy meter | Energy (kWh) |
   | Galvanometer | খুব ছোট current |

   - Megger ব্যবহারের আগে line-এর বিদ্যুৎ বন্ধ করতে হয়।

   </blockquote>
   </details>

4. **DC current invented by ______.** *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 29 (ET: BUET)]*  
   (a) Edison  
   (b) William Stanley Jr  
   (c) Michael Faraday  
   (d) Westinghouse

   answer: a — Edison  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Edison।** Thomas Edison-ই প্রথম DC দিয়ে শহরে ব্যবসায়িকভাবে বিদ্যুৎ দেওয়া শুরু করেন, তাই পরীক্ষায় DC-র সঙ্গে তাঁর নাম আসে।

   **আগে বেসিকটা বুঝি**

   - **DC** (direct current) সব সময় এক দিকে চলে, যেমন battery-র বিদ্যুৎ।
   - **AC** (alternating current) বারবার দিক বদলায়, যেমন বাসার line-এর বিদ্যুৎ।

   সত্যি বলতে, "DC আবিষ্কার" কথাটা ঢিলেঢালা। Battery থেকে DC পাওয়া যেত Edison-এর অনেক আগেই; 1800 সালে Alessandro Volta প্রথম battery বানান। Edison-এর কৃতিত্ব হলো DC দিয়ে পুরো বিদ্যুৎ সরবরাহ ব্যবস্থা দাঁড় করানো।

   **মনে রাখার সহজ উপায়**

   গল্পটা এভাবে মনে রাখুন:

   - 1882 সালের 4 September New York-এ Edison **Pearl Street Station** চালু করেন। সেখান থেকে 110 V DC যেত আশপাশের গ্রাহকদের কাছে।
   - সমস্যা হলো, তখন DC-র voltage সহজে বাড়ানো-কমানো যেত না। তাই দূরে পাঠাতে গেলে তার গরম হয়ে অনেক শক্তি নষ্ট হতো।
   - AC-র voltage transformer দিয়ে সহজেই বদলানো যায়। George Westinghouse AC-র পক্ষে নামেন।
   - দুই পক্ষের এই লড়াইয়ের নাম **War of the Currents**। জেতে AC।

   এক লাইনে: **Edison = DC, Westinghouse ও Tesla = AC।**

   **বাকি অপশনগুলো কেন ভুল**

   - (b) William Stanley Jr ব্যবহারযোগ্য transformer বানান এবং 1886 সালে তা দিয়ে AC বিদ্যুৎ সরবরাহ করে দেখান।
   - (c) Michael Faraday 1831 সালে electromagnetic induction আবিষ্কার করেন। Generator ও transformer এই নীতিতেই চলে।
   - (d) Westinghouse ছিলেন AC-র পক্ষে, অর্থাৎ Edison-এর প্রতিদ্বন্দ্বী।

   **পরীক্ষার জন্য মনে রাখুন**

   - Electromagnetic induction: Faraday, 1831।
   - প্রথম battery (voltaic pile): Alessandro Volta।
   - AC induction motor: Nikola Tesla।
   - বাংলাদেশের বাসাবাড়ির বিদ্যুৎ: AC, 230 V, 50 Hz।

   </blockquote>
   </details>

5. **The rating of fuse is expressed as ______** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 52 (ET: N/A)]*  
   (ক) Ampere-hours  
   (খ) Ampere-volts  
   (গ) KWH  
   (ঘ) Amperes

   answer: ঘ — Amperes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) Amperes।** Fuse কত current পর্যন্ত নিরাপদে সইতে পারে, সেটাই তার rating, আর current-এর একক ampere।

   **আগে বেসিকটা বুঝি**

   - **Fuse** হলো circuit-এর মাঝে বসানো একটি সরু তার। বেশি current গেলে সে নিজে গলে গিয়ে সংযোগ কেটে দেয়, ফলে বাকি যন্ত্র বেঁচে যায়।
   - **Rating** মানে যন্ত্রের গায়ে লেখা নিরাপদ সীমা।
   - **Ampere** (A) হলো current মাপার একক।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: তার গরম হয় কেন? কারণ তার দিয়ে current যায়।
   - ধাপ ২: তাহলে fuse কখন গলবে, তা ঠিক করে current।
   - ধাপ ৩: তাই fuse-এর গায়ে লেখা থাকে 5 A, 10 A, 15 A। একটি 10 A fuse 10 A পর্যন্ত নিশ্চিন্তে চলে; current এর যথেষ্ট বেশি হলে গলে যায়, আর current যত বেশি, গলে তত তাড়াতাড়ি।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Ampere-hours (Ah) দিয়ে battery-র ধারণক্ষমতা বোঝায়, যেমন 100 Ah battery।
   - (খ) Ampere-volts মানে VA। Transformer ও UPS-এর rating এতে লেখা হয়।
   - (গ) KWH হলো খরচ হওয়া বিদ্যুৎ শক্তির একক। বিদ্যুৎ বিলের 1 unit = 1 kWh।

   **পরীক্ষার জন্য মনে রাখুন**

   | জিনিস | Rating-এর একক |
   |---|---|
   | Fuse, circuit breaker | A |
   | Transformer, alternator, UPS | VA বা kVA |
   | Motor | kW বা HP |
   | Battery | Ah |

   - **Fusing factor** = যে সর্বনিম্ন current-এ fuse গলে ÷ rated current। এর মান সব সময় 1-এর বেশি।
   - Fuse বসে load-এর সঙ্গে series-এ, live তারে।

   </blockquote>
   </details>

6. **পাওয়ার ফ্যাক্টর কি?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 60 (ET: BUET)]*  
   a) ভোল্টেজ এবং কারেন্টের কৌণিক পার্থক্যের কোসাইন  
   b) ভোল্টেজ এবং কারেন্টের অনুপাত  
   c) ভোল্টেজ এবং কারেন্টের কৌণিক পার্থক্যের সাইন  
   d) উপরে কোনটিই না।

   answer: a — ভোল্টেজ এবং কারেন্টের কৌণিক পার্থক্যের কোসাইন  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a)।** Voltage ও current-এর মাঝে যে angle থাকে, তার cosine-ই power factor।

   **আগে বেসিকটা বুঝি**

   - AC-তে voltage ও current দুটোই ঢেউয়ের মতো ওঠানামা করে।
   - দুটি ঢেউ সব সময় একসঙ্গে চূড়ায় ওঠে না। একটির থেকে আরেকটি যতটুকু সরে থাকে, তাকে বলে **phase angle**, চিহ্ন φ।
   - এই সরে থাকার কারণে সরবরাহ করা বিদ্যুতের পুরোটা কাজে লাগে না। তাই তিন রকম power-এর কথা আসে:

   | Power | মানে | একক |
   |---|---|---|
   | Real power, P | সত্যিকারের কাজ করে (আলো, তাপ, ঘোরা) | W |
   | Reactive power, Q | কাজ না করে শুধু আসা-যাওয়া করে | VAR |
   | Apparent power, S = V × I | line দিয়ে মোট যতটা পাঠাতে হয় | VA |

   ![Power triangle: নিচে P, খাড়া Q, তির্যক বাহু S](images/electrical-and-electronics-power-triangle.jpg)
   *নিচের বাহু P আর তির্যক বাহু S: এই দুইয়ের অনুপাতই power factor। ছবি: Wikimedia Commons।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Power factor** (PF) বলে, পাঠানো power-এর কত অংশ সত্যিই কাজে লাগল। অর্থাৎ PF = P ÷ S।
   - ধাপ ২: ছবির সমকোণী ত্রিভুজে P হলো ভূমি, S অতিভুজ। ভূমি ÷ অতিভুজ মানেই cosine।
   - ধাপ ৩: তাই $\text{PF} = \dfrac{P}{S} = \cos\phi$। প্রশ্নের (a) ঠিক এটাই বলে।

   উদাহরণ: φ = 60° হলে PF = cos 60° = 0.5, অর্থাৎ পাঠানো power-এর অর্ধেক কাজে লাগছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Voltage ÷ current হলো **impedance** (AC-তে মোট বাধা), একক ohm।
   - (c) Angle-এর sine-কে বলে reactive factor। এটি reactive power-এর সঙ্গে জড়িত: Q = VI sin φ।
   - (d) ঠিক নয়, কারণ (a) সঠিক সংজ্ঞা।

   **পরীক্ষার জন্য মনে রাখুন**

   - শুধু resistor থাকলে PF = 1। শুধু coil বা শুধু capacitor থাকলে PF = 0।
   - Motor-এর মতো inductive load-এ PF **lagging** (current পিছিয়ে), capacitive load-এ **leading** (current এগিয়ে)।
   - $S^2 = P^2 + Q^2$ এবং PF = R ÷ Z।
   - কম PF ঠিক করতে load-এর সঙ্গে **parallel-এ capacitor** লাগানো হয়।

   </blockquote>
   </details>

7. **Condition of electricity transmission is-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 46 (ET: N/A)]*  
   (ক) high voltage transmission  
   (খ) using heavy wire  
   (গ) using copper conductor  
   (ঘ) using bundled conductor

   answer: ক — high voltage transmission  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) high voltage transmission।** Voltage উঁচু রাখলে current কম লাগে, আর current কম হলে পথে শক্তি নষ্টও কম হয়।

   **আগে বেসিকটা বুঝি**

   - **Transmission** মানে বিদ্যুৎকেন্দ্র থেকে দূরের শহরে বিদ্যুৎ পাঠানো।
   - কতটা power যাচ্ছে, তার হিসাব: power = voltage × current, অর্থাৎ P = VI।
   - তারেরও কিছু resistance (বাধা) আছে, নাম R। Current গেলে তার গরম হয়, আর সেই তাপটাই লোকসান। লোকসান = I²R, অর্থাৎ current-এর **বর্গের** ওপর নির্ভর করে।

   **এবার প্রশ্নটা সমাধান করি**

   একই 1000 W পাঠাই, তারের R ধরি 1 Ω:

   | Voltage | Current = P ÷ V | লোকসান = I²R |
   |---|---|---|
   | 100 V | 10 A | 10² × 1 = 100 W |
   | 200 V | 5 A | 5² × 1 = 25 W |
   | 1000 V | 1 A | 1² × 1 = 1 W |

   - ধাপ ১: voltage দ্বিগুণ করলে current অর্ধেক হলো।
   - ধাপ ২: current অর্ধেক হওয়ায় লোকসান চার ভাগের এক ভাগ হলো (100 থেকে 25)।
   - ধাপ ৩: তাই দূরে বিদ্যুৎ পাঠানোর মূল শর্ত **উঁচু voltage**। কেন্দ্রে transformer দিয়ে voltage বাড়ানো হয়, শহরে এসে আবার কমানো হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Heavy wire নিলে R কমে ঠিকই, কিন্তু খরচ ও ওজন বাড়ে, টাওয়ারও মজবুত লাগে। এটি মূল শর্ত নয়।
   - (গ) Overhead line-এ সাধারণত copper নয়, aluminium ব্যবহার হয়, কারণ তা হালকা ও সস্তা।
   - (ঘ) Bundled conductor মানে এক phase-এ পাশাপাশি কয়েকটি তার। খুব উঁচু voltage-এ corona কমাতে এটি লাগে, সব line-এ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - একই power-এর জন্য line loss ∝ 1/V²।
   - বহুল ব্যবহৃত তার: **ACSR** (Aluminium Conductor Steel Reinforced)। Aluminium বিদ্যুৎ বয়, ভিতরের steel শক্তি দেয়।
   - Bundled conductor corona loss ও line reactance দুটোই কমায়।
   - বাংলাদেশে transmission: 400, 230 ও 132 kV। Distribution: 33 kV, 11 kV ও 0.4 kV।

   </blockquote>
   </details>

8. **The emf generated in a DC generator is directly proportional to-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 47 (ET: N/A)]*  
   (ক) Flux per pole  
   (খ) No. of poles  
   (গ) speed of armature  
   (ঘ) all of the above

   answer: ঘ — all of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) all of the above।** Flux, pole সংখ্যা আর ঘোরার গতি, এই তিনটির প্রতিটিই generator-এর emf-এর সূত্রে গুণ হিসেবে আছে।

   **আগে বেসিকটা বুঝি**

   - **Generator** ঘূর্ণন থেকে বিদ্যুৎ বানায়।
   - **emf** হলো generator-এর ভিতরে তৈরি হওয়া voltage।
   - **Pole** হলো চুম্বকের মেরু (N বা S)। **Flux** হলো সেই চুম্বকের বলরেখার পরিমাণ।
   - **Armature** হলো ঘুরতে থাকা অংশ, যার গায়ে তার (conductor) জড়ানো।

   Faraday-এর নিয়ম: তার যখন চুম্বকের flux কেটে যায়, তাতে voltage তৈরি হয়। **প্রতি সেকেন্ডে যত বেশি flux কাটে, voltage তত বেশি।**

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতি pole-এর flux বাড়লে তার এক পাকে বেশি flux কাটে, emf বাড়ে।
   - ধাপ ২: pole বেশি হলে এক পাকে বেশি বার flux কাটে, emf বাড়ে।
   - ধাপ ৩: armature জোরে ঘুরলে একই সময়ে বেশি flux কাটে, emf বাড়ে।

   তিনটি কথা একসঙ্গে লিখলে সূত্রটি হয়:

   $$E = \frac{P\,\Phi\,Z\,N}{60\,A}$$

   P = pole সংখ্যা, Φ = প্রতি pole-এর flux, Z = মোট conductor, N = প্রতি মিনিটে পাক (rpm), A = armature-এর parallel path সংখ্যা। 60 এসেছে মিনিটকে সেকেন্ড বানাতে।

   P, Φ, N তিনটিই উপরে আছে, তাই E তিনটিরই সমানুপাতিক (A একই থাকলে)।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Flux per pole ঠিক, কিন্তু একা এটি পুরো উত্তর নয়।
   - (খ) No. of poles-ও ঠিক, তবে তিনটির একটি মাত্র।
   - (গ) Speed of armature-ও ঠিক, আগের দুটির মতোই অসম্পূর্ণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Lap winding**: A = P, তখন E = ΦZN/60। বেশি current-এর জন্য ভালো।
   - **Wave winding**: A = 2, তখন E = PΦZN/120। বেশি voltage-এর জন্য ভালো।
   - তৈরি হয়ে যাওয়া একটি machine-এ P, Z, A বদলায় না, তাই তখন E ∝ ΦN।
   - Generator: E = V + IₐRₐ। Motor: back emf = V − IₐRₐ।

   </blockquote>
   </details>

9. **The affected parameter by shunt capacitance are ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 48 (ET: N/A)]*  
   (ক) real power  
   (খ) reactive power  
   (গ) frequency  
   (ঘ) all of these

   answer: খ — reactive power  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) reactive power।** Capacitor কোনো আসল কাজের power খায় না, সে শুধু reactive power জোগায়।

   **আগে বেসিকটা বুঝি**

   - **Capacitor** এমন একটি উপাদান, যা বিদ্যুতের charge জমা রাখে আবার ফেরত দেয়। এই জমা রাখার ক্ষমতাই **capacitance**।
   - **Shunt** মানে parallel-এ লাগানো, অর্থাৎ line আর earth-এর মাঝখানে।
   - **Real power** (একক W) সত্যিকারের কাজ করে: আলো, তাপ, ঘোরা।
   - **Reactive power** (একক VAR) কাজ করে না, শুধু source আর যন্ত্রের মাঝে আসা-যাওয়া করে। Motor-এর চুম্বক তৈরি করতে এটি লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: capacitor এক মুহূর্তে শক্তি জমায়, পরের মুহূর্তে পুরোটা ফিরিয়ে দেয়। গড়ে সে real power খরচ করে শূন্য।
   - ধাপ ২: তাহলে সে বদলায় কোনটা? যেটা আসা-যাওয়া করে, সেই **reactive power**।
   - ধাপ ৩: motor-এর যে reactive power দরকার, কাছের capacitor তা জোগায়। তখন দূর থেকে line দিয়ে সেটা আনতে হয় না।

   ফল: line-এর current কমে, power factor ভালো হয়, load-এর দিকে voltage একটু বাড়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Real power কত লাগবে তা ঠিক করে load। আদর্শ capacitor নিজে real power নেয় না।
   - (গ) Frequency ঠিক হয় generator কত জোরে ঘুরছে তা দিয়ে, capacitor দিয়ে নয়।
   - (ঘ) সবগুলো নয়, কারণ real power ও frequency সরাসরি বদলায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Real power জড়িত **frequency**-র সঙ্গে, reactive power জড়িত **voltage**-এর সঙ্গে।
   - Shunt capacitor voltage বাড়ায়, **shunt reactor** বাড়তি reactive power শুষে voltage কমায়।
   - লম্বা line-এর নিজেরও capacitance থাকে। Load কম থাকলে শেষ মাথার voltage শুরুর চেয়ে বেশি হয়ে যায়, একে বলে **Ferranti effect**।
   - Capacitor-এর reactive power voltage-এর বর্গের সমানুপাতিক: Q = V²/X।

   </blockquote>
   </details>

10. **The applied voltage of a certain transformer is increased by 50%, while the frequency is reduced by 50%. The Maximum core flux density will.** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 49 (ET: N/A)]*  
   (ক) become three times  
   (খ) become 1.5 times  
   (গ) become half  
   (ঘ) remain the same

   answer: ক — become three times  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) become three times।** Voltage বাড়লে core-এর flux বাড়ে, আবার frequency কমলেও বাড়ে; দুটো মিলে তিন গুণ হয়।

   **আগে বেসিকটা বুঝি**

   - **Transformer**-এর মাঝখানে লোহার **core** থাকে। Coil-এ AC দিলে core-এর ভিতরে চুম্বকের **flux** (বলরেখা) তৈরি হয়।
   - **Flux density** (B) মানে core-এর প্রতি একক ক্ষেত্রফলে কতটা flux ঠাসা আছে। ঢেউয়ের চূড়ায় এর মান সবচেয়ে বেশি, সেটাই maximum flux density, Bₘ।
   - **Frequency** (f) মানে সেকেন্ডে কতবার ঢেউ ওঠানামা করে।

   Coil-এ voltage তৈরি হয় flux কত **দ্রুত** বদলায় তা থেকে। Voltage বেশি চাইলে flux বেশি লাগবে। আবার frequency কমলে flux ধীরে বদলায়, তাই একই voltage ধরে রাখতে আরও বেশি flux লাগবে। এ থেকেই:

   $$V \approx 4.44\, f\, N\, A\, B_m$$

   N (প্যাঁচের সংখ্যা) ও A (core-এর ক্ষেত্রফল) একই transformer-এ বদলায় না। তাই Bₘ ∝ V ÷ f।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: voltage 50% বাড়ল। 100 থাকলে হলো 150, অর্থাৎ 1.5V।
   - ধাপ ২: frequency 50% কমল। 100 থাকলে হলো 50, অর্থাৎ 0.5f।
   - ধাপ ৩: নতুন মান আগের কত গুণ?

   $$\frac{1.5V}{0.5f} = 3 \times \frac{V}{f}$$

   তাই Bₘ হবে আগের **3 গুণ**। হিসাবে ধরা হয়েছে core saturate হয়নি, মানে আরও flux নেওয়ার জায়গা আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) 1.5 গুণ আসে শুধু voltage ধরলে, frequency ভুলে গেলে।
   - (গ) অর্ধেক আসে Bₘ-কে frequency-র সমানুপাতিক ভাবলে। আসলে সম্পর্কটা উল্টো।
   - (ঘ) একই থাকত, যদি V ও f দুটোই সমান অনুপাতে বদলাত।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bₘ ∝ V/f। V/f ঠিক রাখলে flux-ও ঠিক থাকে।
   - বাস্তবে flux তিন গুণ হলে core saturate করে, অনেক বেশি current টানে এবং গরম হয়।
   - Transformer-এর emf: $E = 4.44 f N \Phi_m$।
   - Hysteresis loss ∝ $f B_m^{1.6}$, eddy current loss ∝ $f^2 B_m^2 t^2$ (t = পাতের পুরুত্ব)।

   </blockquote>
   </details>

11. **নিম্নের কোনটি কমানোর জন্য ট্রান্সফরমারের কোর লেমিনেটিং করা হয়?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)]*  
   **Ans:** এডি কারেন্ট লস

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: এডি কারেন্ট লস (eddy current loss)।** Core পাতলা পাতলা পাতে ভাগ করলে ভিতরের অকেজো ঘূর্ণি current ছোট হয়ে যায়, তাই তাপ কম হয়।

   **আগে বেসিকটা বুঝি**

   - **Core** হলো transformer-এর মাঝের লোহার অংশ। Primary coil-এর চুম্বক-প্রভাব এর ভিতর দিয়ে secondary coil-এ পৌঁছায়।
   - **Lamination** মানে core-কে একটা আস্ত লোহার টুকরা না বানিয়ে অনেকগুলো পাতলা পাত পাশাপাশি জোড়া দেওয়া। প্রতিটি পাতের গায়ে varnish বা oxide-এর আবরণ থাকে, যেন এক পাত থেকে আরেক পাতে বিদ্যুৎ না যায়।
   - **Eddy current** মানে লোহার ভিতরে পানির ঘূর্ণির মতো ঘুরতে থাকা current। এটি কোনো কাজ করে না, শুধু core গরম করে। এই তাপটাই eddy current loss।

   ![বাঁয়ে আস্ত core-এ বড় ঘূর্ণি, ডানে পাত করা core-এ ছোট ছোট ঘূর্ণি](images/electrical-and-electronics-laminated-core-eddy-currents.png)
   *লাল দাগগুলো eddy current: ডান পাশে প্রতিটি ঘূর্ণি একটি পাতলা পাতে আটকে গেছে। ছবি: Wikimedia Commons।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: AC-র কারণে core-এর flux সারাক্ষণ বদলায়।
   - ধাপ ২: লোহাও বিদ্যুৎ পরিবাহী। তাই বদলাতে থাকা flux লোহার ভিতরেও voltage তোলে, আর eddy current ঘুরতে থাকে।
   - ধাপ ৩: core পাত করা থাকলে বড় ঘূর্ণির রাস্তা বন্ধ। ছোট, সরু পথে resistance বেশি, তাই current ও তাপ দুটোই কমে।

   পাতের পুরুত্ব অর্ধেক করলে এই loss কমে চার ভাগের এক ভাগ হয়, কারণ loss পুরুত্বের বর্গের সমানুপাতিক।

   **পরীক্ষার জন্য মনে রাখুন**

   | Core loss | কীভাবে কমানো হয় |
   |---|---|
   | Eddy current loss | পাতলা, insulated lamination |
   | Hysteresis loss (বারবার চুম্বকের দিক বদলানোর তাপ) | Silicon steel বা CRGO steel |

   - Core loss = hysteresis loss + eddy current loss। Load কম-বেশি হলেও এটি প্রায় একই থাকে।
   - Copper loss = I²R, coil-এর তারে হয়, load বাড়লে বাড়ে।
   - Copper loss = core loss হলে transformer-এর efficiency সবচেয়ে বেশি।
   - পাতের পুরুত্ব সাধারণত আধা মিলিমিটার বা তার কম।

   </blockquote>
   </details>

12. **In a step down transformer, there is a change of 15A in the load current. This results in changing of supply current of -** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) Less than 15 A  
   (খ) Greater than 21 A  
   (গ) More than 15 A  
   (ঘ) None of the above

   answer: ক — Less than 15 A  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Less than 15 A।** Step-down transformer-এ supply-এর দিকের current সব সময় load-এর দিকের চেয়ে কম, তাই পরিবর্তনটাও কম হয়।

   **আগে বেসিকটা বুঝি**

   - **Transformer**-এর দুটি coil। **Primary** লাগে supply-এর সঙ্গে, **secondary** লাগে load-এর (যে যন্ত্র চলবে) সঙ্গে।
   - **Step-down** মানে secondary-তে voltage **কমে** যায়, যেমন 220 V থেকে 110 V।
   - Transformer নতুন power বানায় না। আদর্শ হলে যত power ঢোকে, তত বের হয়:

   $$V_1 I_1 = V_2 I_2$$

   বাঁ দিক primary, ডান দিক secondary। Voltage যে দিকে কম, একই power রাখতে সেই দিকে current বেশি হতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরি transformer-টি 220 V থেকে 110 V করে।

   - ধাপ ১: load-এর current বদলাল 15 A।
   - ধাপ ২: load-এর দিকে power বদলাল 110 × 15 = 1650 W।
   - ধাপ ৩: এই 1650 W আসবে supply থেকে, কিন্তু 220 V-এ। তাই supply current বদলাবে 1650 ÷ 220 = **7.5 A**।

   7.5 A, 15 A-এর কম। 220 আর 110-এর জায়গায় অন্য step-down সংখ্যা নিলেও V₂ সব সময় V₁-এর ছোট, তাই ফল 15 A-এর কমই আসবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Greater than 21 A হতে হলে supply-এর voltage load-এর চেয়ে কম হতে হতো, মানে step-up transformer।
   - (গ) More than 15 A-ও কেবল step-up transformer-এ সম্ভব।
   - (ঘ) None of the above ঠিক নয়, কারণ (ক) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - Step-down: secondary-তে voltage কম, current বেশি। Step-up: ঠিক উল্টো।
   - $\dfrac{I_1}{I_2} = \dfrac{V_2}{V_1} = \dfrac{N_2}{N_1}$, যেখানে N = প্যাঁচের সংখ্যা।
   - যে coil-এ current বেশি, তার তার মোটা হয়।
   - Power ও frequency দুই পাশে (আদর্শ transformer-এ) একই থাকে।

   </blockquote>
   </details>

13. **Impedance and capacitance of a transmission line depend upon-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) current in the line alone  
   (খ) voltage in the line alone  
   (গ) Both (ক) and (খ)  
   (ঘ) Physical configuration of conductors in space

   answer: ঘ — Physical configuration of conductors in space  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) Physical configuration of conductors in space।** তার কত মোটা আর তারগুলো কত দূরে দূরে ঝোলানো, এটাই impedance ও capacitance ঠিক করে।

   **আগে বেসিকটা বুঝি**

   - **Transmission line** হলো টাওয়ারে টাঙানো লম্বা তার, যা দিয়ে দূরে বিদ্যুৎ যায়।
   - **Inductance** (L): তারে current চললে চারপাশে চুম্বকক্ষেত্র হয়, যা current-এর বদলানোতে বাধা দেয়।
   - **Impedance**: AC current-এর মোট বাধা। তারের resistance আর inductance-এর বাধা মিলে এটি হয়।
   - **Capacitance** (C): দুটি তার পাশাপাশি থাকলে তারা, মাঝের বাতাসসহ, একটি capacitor-এর মতো charge জমায়।

   **এবার প্রশ্নটা সমাধান করি**

   দুটি তারের মাঝের দূরত্ব D, আর তারের ব্যাসার্ধ r ধরলে:

   - ধাপ ১: তার দূরে সরালে তাদের মাঝে চুম্বকক্ষেত্রের জায়গা বাড়ে, তাই L বাড়ে। সূত্রে L নির্ভর করে $\ln(D/r)$-এর ওপর।
   - ধাপ ২: তার দূরে সরালে একে অন্যের charge ধরে রাখার টান কমে, তাই C কমে। সূত্রে C নির্ভর করে $1/\ln(D/r)$-এর ওপর।
   - ধাপ ৩: দুটি সূত্রেই আছে শুধু D আর r, অর্থাৎ তারের মাপ ও সাজানো। Voltage বা current কোথাও নেই।

   পানির pipe-এর কথা ভাবুন: pipe কত মোটা তা ঠিক হয় বানানোর সময়, কত পানি যাচ্ছে তা দিয়ে নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Current line-এর impedance-এর ভিতর দিয়ে যায়, impedance তৈরি করে না।
   - (খ) Voltage capacitance-কে charge করে, কিন্তু তার মান বদলায় না।
   - (গ) দুটোই ভুল বলে একসঙ্গেও ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - দূরত্ব D বাড়লে: L বাড়ে, C কমে।
   - তার মোটা (r বড়) হলে: L কমে, C বাড়ে।
   - **Bundled conductor** (এক phase-এ কয়েকটি তার) L কমায়, C বাড়ায়।
   - **Transposition** মানে পথে তিন phase-এর তারের জায়গা অদল-বদল করা, যেন তিনটির L গড়ে সমান হয়।
   - Short line: 80 km পর্যন্ত (capacitance বাদ দেওয়া যায়), medium: 80 থেকে 250 km, long: 250 km-এর বেশি।

   </blockquote>
   </details>

14. **The use of a high speed circuit breaker-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 43 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) reduces the short circuit current  
   (খ) increases the short circuit current  
   (গ) improves system stability  
   (ঘ) decrease system stability

   answer: গ — improves system stability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) improves system stability।** Breaker দ্রুত দোষের অংশ কেটে দিলে generator-গুলো তাল হারানোর সময় পায় না।

   **আগে বেসিকটা বুঝি**

   - **Circuit breaker** হলো automatic switch, যা দোষ দেখা দিলে line কেটে দেয়।
   - **Fault** মানে দোষ, যেমন দুটি তার লেগে short circuit হওয়া।
   - দেশের সব বড় generator একসঙ্গে, একই তালে ঘোরে। একে বলে **synchronism**।
   - **System stability** মানে ধাক্কা খাওয়ার পরও generator-গুলোর এই তাল ধরে রাখার ক্ষমতা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: short circuit হলে generator স্বাভাবিক power বাইরে দিতে পারে না।
   - ধাপ ২: কিন্তু turbine তখনও তাকে ঠেলছে। বাড়তি শক্তি যাওয়ার জায়গা না পেয়ে rotor-এর গতি বাড়তে থাকে।
   - ধাপ ৩: একটা নির্দিষ্ট সময়ের বেশি এমন চললে generator অন্যদের সঙ্গে তাল হারায়। ওই শেষ সময়সীমার নাম **critical clearing time**।
   - ধাপ ৪: **high speed breaker** সেই সময়ের আগেই fault সরিয়ে দেয়। তাই system stability বাড়ে।

   ভাবুন, সবাই একসঙ্গে তাল মিলিয়ে হাঁটছে, একজন হোঁচট খেল। সঙ্গে সঙ্গে সামলে নিলে তাল থাকে, দেরি হলে সে পিছিয়ে পড়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Short circuit current কত হবে, তা ঠিক করে source-এর voltage আর পথের impedance। Breaker সেই current-কে তাড়াতাড়ি থামায়, তার আকার ঠিক করে না।
   - (খ) Breaker নিজে কোনো current যোগ করে না।
   - (ঘ) ঠিক উল্টো কথা; দ্রুত fault সরলে stability কমে না, বাড়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - হঠাৎ বড় ধাক্কার পর তাল ধরে রাখাকে বলে **transient stability**।
   - এটি বাড়ানোর উপায়: দ্রুত breaker ও relay, auto-reclosing breaker, উঁচু system voltage, series capacitor, দ্রুত excitation।
   - Transient stability যাচাইয়ের পরিচিত পদ্ধতি: **equal area criterion**।
   - Fault সরাতে মোট সময় = relay-র সময় + breaker-এর সময়।

   </blockquote>
   </details>

15. **For successful operation of two single phase transformers connected in parallel, the most essential condition is that them** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 48 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) Percentage independence are equal  
   (খ) Polarities are properly connected  
   (গ) Turns ration are exactly equal  
   (ঘ) KVA rating are equal

   answer: খ — Polarities are properly connected  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Polarities are properly connected।** Polarity উল্টো হলে দুটি transformer মিলে সরাসরি short circuit হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   - **Parallel operation** মানে দুটি transformer-কে একই supply ও একই load-এ লাগানো, যাতে তারা load ভাগ করে নেয়।
   - **Polarity** বলে, একই মুহূর্তে coil-এর কোন মাথা + আর কোন মাথা −।
   - Battery জোড়া দেওয়ার মতোই ভাবুন: + এর সঙ্গে + আর − এর সঙ্গে − লাগাতে হয়।

   ![বাঁয়ে সঠিক polarity-তে loop voltage 0 V, ডানে ভুল polarity-তে 460 V](images/electrical-and-electronics-parallel-polarity-0015.svg)
   *ডান পাশে T2-এর + ও − উল্টে গেছে, তাই দুটি voltage যোগ হয়ে যাচ্ছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সঠিক জোড়ায় দুই secondary-র voltage একে অন্যের বিপরীতে ঠেলে। 230 − 230 = 0 V, তাই নিজেদের মাঝে current ঘোরে না।
   - ধাপ ২: ভুল জোড়ায় voltage দুটি যোগ হয়: 230 + 230 = 460 V।
   - ধাপ ৩: এই 460 V-এর সামনে বাধা শুধু coil-এর অতি সামান্য impedance। তাই বিশাল current ছোটে, transformer পুড়ে যেতে পারে।

   অন্য শর্তগুলো সামান্য এদিক-ওদিক হলে transformer তবু চলে। Polarity ভুল হলে একদমই চলে না। তাই এটিই সবচেয়ে জরুরি।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Percentage impedance সমান হলে load ঠিক অনুপাতে ভাগ হয়, কিন্তু অল্প পার্থক্য সহ্য করা যায়। প্রশ্নে "independence" ছাপার ভুল, হবে "impedance"।
   - (গ) Turns ratio হুবহু সমান হলে ভালো। সামান্য আলাদা হলে অল্প current নিজেদের মাঝে ঘোরে, তবু চালানো যায়।
   - (ঘ) KVA rating সমান হওয়ার দরকারই নেই। ছোট-বড় transformer একসঙ্গে load নিতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   | শর্ত | কতটা জরুরি |
   |---|---|
   | একই polarity | অবশ্যই |
   | একই phase sequence ও phase shift | 3-phase হলে অবশ্যই |
   | একই voltage (turns) ratio | থাকা উচিত |
   | একই per-unit impedance | থাকা উচিত |
   | একই kVA rating | দরকার নেই |

   </blockquote>
   </details>

16. **ট্রান্সফরমারের কোন উইন্ডিং এ বেশি প্যাঁচ থাকে?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)]*  
   **Ans:** সেকেন্ডারি উইন্ডিং

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: সেকেন্ডারি উইন্ডিং (secondary winding)।** তবে কথাটা step-up transformer-এর জন্য খাটে; আসল নিয়ম হলো, যে দিকে voltage বেশি, সেই দিকে প্যাঁচ বেশি।

   **আগে বেসিকটা বুঝি**

   - **Winding** মানে লোহার core-এর গায়ে জড়ানো তারের coil। একবার ঘুরিয়ে জড়ালে হয় এক প্যাঁচ, ইংরেজিতে **turn**।
   - **Primary winding** লাগে supply-এর সঙ্গে, অর্থাৎ এখান দিয়ে বিদ্যুৎ ঢোকে।
   - **Secondary winding** লাগে load-এর সঙ্গে, অর্থাৎ এখান দিয়ে বিদ্যুৎ বের হয়।

   দুটি coil একই core-এ, তাই প্রতিটি প্যাঁচে সমান voltage তৈরি হয়। প্যাঁচ যত বেশি, মোট voltage তত বেশি:

   $$\frac{V_2}{V_1} = \frac{N_2}{N_1}$$

   ![Step-up-এ secondary-তে, step-down-এ primary-তে বেশি প্যাঁচ](images/electrical-and-electronics-transformer-turns-0016.svg)
   *সবুজ coil দুটি দেখুন: যে দিকে voltage বেশি, সেই দিকেই প্যাঁচ বেশি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে বলা নেই transformer-টি step-up নাকি step-down। তাই প্রশ্নটি অসম্পূর্ণ।
   - ধাপ ২: **Step-up** voltage বাড়ায়, যেমন 100 V থেকে 200 V। তখন secondary-র প্যাঁচ দ্বিগুণ, আর উত্তর হয় secondary।
   - ধাপ ৩: **Step-down** voltage কমায়, যেমন 11 kV থেকে 0.4 kV। তখন primary-র প্যাঁচ বেশি।

   দেওয়া উত্তর "সেকেন্ডারি" ধরে নিয়েছে transformer-টি step-up। MCQ-তে কোন ধরনের transformer, সেটা আগে দেখে নেবেন।

   **পরীক্ষার জন্য মনে রাখুন**

   - যে winding-এ প্যাঁচ বেশি: voltage বেশি, current কম, তার সরু।
   - যে winding-এ প্যাঁচ কম: voltage কম, current বেশি, তার মোটা।
   - Turns ratio a = N₁/N₂। a > 1 হলে step-down, a < 1 হলে step-up।
   - Frequency দুই পাশে একই। Power-ও প্রায় একই: V₁I₁ ≈ V₂I₂।

   </blockquote>
   </details>

17. **_______ helps prevent power surges.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 925]*  
   (a) Surge suppressor  
   (b) Surge protector  
   (c) UPS system  
   (d) High-grade multi-meter

   answer: a — Surge suppressor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Surge suppressor।** হঠাৎ লাফিয়ে ওঠা voltage-কে এটি যন্ত্রে ঢুকতে না দিয়ে মাটির দিকে সরিয়ে দেয়।

   **আগে বেসিকটা বুঝি**

   - বাসার line-এর voltage সাধারণত 230 V-এর কাছাকাছি থাকে।
   - **Power surge** মানে খুব অল্প সময়ের জন্য voltage হঠাৎ অনেক বেড়ে যাওয়া। বজ্রপাত হলে বা বড় motor চালু-বন্ধ হলে এমন হয়।
   - এই লাফ এক মুহূর্তের হলেও computer বা router-এর নাজুক circuit পুড়িয়ে দিতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   **Surge suppressor**-এর ভিতরে থাকে **MOV** (metal oxide varistor)। এটি এমন একটি অংশ, যার resistance voltage দেখে বদলায়:

   - ধাপ ১: voltage স্বাভাবিক থাকলে MOV-এর resistance খুব বেশি। তাই সে যেন নেই-ই, বিদ্যুৎ সোজা যন্ত্রে যায়।
   - ধাপ ২: voltage লাফ দিলে তার resistance হঠাৎ কমে যায়।
   - ধাপ ৩: বাড়তি বিদ্যুৎ তখন সহজ রাস্তা পেয়ে earth তারে চলে যায়। যন্ত্র পায় নিরাপদ voltage।

   বাঁধের বাড়তি পানি ছেড়ে দেওয়ার দরজার মতো: পানি বেশি হলেই দরজা খোলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Surge protector আসলে **একই যন্ত্রের আরেক নাম**। তাই এই option-কে ভুল বলা যায় না, প্রশ্নটাই ত্রুটিপূর্ণ। দেওয়া উত্তর (a), তাই সেটিই মনে রাখুন।
   - (c) UPS-এর মূল কাজ বিদ্যুৎ চলে গেলে battery থেকে চালিয়ে রাখা। কিছু UPS-এ surge protection বাড়তি সুবিধা হিসেবে থাকে।
   - (d) Multi-meter শুধু মাপে, কিছু রক্ষা করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | সমস্যা | সমাধান |
   |---|---|
   | Voltage-এর হঠাৎ লাফ (surge, spike) | Surge suppressor / surge protector |
   | বিদ্যুৎ চলে যাওয়া (blackout) | UPS |
   | অনেকক্ষণ voltage কম বা বেশি | Voltage stabilizer (AVR) |
   | Line-এ বজ্রপাত | Lightning arrester |

   - Clamping voltage: যে voltage পার হলে surge protector কাজ শুরু করে।

   </blockquote>
   </details>

18. **Y-Y Connection এ neutral করা হয় কেন?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) শূন্য বিদ্যুৎ প্রবাহিত করার জন্য  
   b) সম্পূর্ণ বিদ্যুৎ প্রবাহিত করার জন্য  
   c) বিদ্যুৎ প্রবাহের হার সমান রাখার জন্য  
   d) কোনটি নয়

   answer: c — বিদ্যুৎ প্রবাহের হার সমান রাখার জন্য  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) বিদ্যুৎ প্রবাহের হার সমান রাখার জন্য।** তিন phase-এর load অসমান হলে বাড়তি current neutral দিয়ে ফিরে যায়, ফলে প্রতিটি phase তার ঠিক voltage পায়।

   **আগে বেসিকটা বুঝি**

   - 3-phase বিদ্যুতে তিনটি আলাদা coil থেকে তিনটি line আসে: R, Y, B।
   - **Star connection** (Y) মানে তিনটি coil-এর একটি করে মাথা এক বিন্দুতে জোড়া। এই বিন্দুকে বলে **star point** বা **neutral point**।
   - **Y-Y connection** মানে source আর load দুই পাশেই star।
   - দুই পাশের star point-কে যে তার যুক্ত করে, সেটাই **neutral** তার।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: তিন phase-এ সমান load থাকলে তিনটি current পরস্পরকে কাটাকাটি করে। Neutral-এ current তখন 0।
   - ধাপ ২: বাস্তবে load সমান থাকে না। এক phase-এর বাসায় AC চলছে, আরেক phase-এ শুধু একটা বাতি।
   - ধাপ ৩: তখন যে বাড়তি current কাটাকাটি হয় না, neutral তাকে source-এ ফেরার রাস্তা দেয়।
   - ধাপ ৪: neutral না থাকলে star point-এর voltage সরে যেত। কোনো phase-এর বাসা বেশি voltage পেত, কোনোটি কম।

   অর্থাৎ neutral রাখা হয় তিন phase-এর মাঝে ভারসাম্য ধরে রাখতে। Option (c) এই কথাটাই একটু ঢিলে ভাষায় বলেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Load সমান হলে neutral-এ শূন্য current থাকে ঠিকই, কিন্তু সেটা ফল। শূন্য current বহন করতে কেউ তার লাগায় না।
   - (b) Neutral পুরো current বহন করে না, শুধু অসমান অংশটুকু বহন করে।
   - (d) ঠিক নয়, কারণ (c)-তে উদ্দেশ্যটা বলা আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Load সমান হলে: I(R) + I(Y) + I(B) = 0, neutral current 0।
   - Star: line voltage = √3 × phase voltage। যেমন 400 V line, 230 V phase।
   - Phase আর neutral-এর মাঝ থেকেই বাসার 230 V আসে।
   - 3-phase 4-wire = তিনটি phase + একটি neutral।
   - Delta connection-এ neutral point নেই।

   </blockquote>
   </details>

19. **Efficiency এবং power factor বাড়ালে induction motor Gi speed কি হবে?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Neutral  
   b) Decrease  
   c) Increase  
   d) a&b

   answer: a — Neutral  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Neutral।** এখানে "Neutral" মানে speed প্রায় একই থাকবে, কারণ speed ঠিক করে frequency আর pole সংখ্যা।

   **আগে বেসিকটা বুঝি**

   - **Induction motor** হলো পাখা, পানির pump, কারখানার সবচেয়ে চেনা AC motor।
   - এর স্থির অংশে (stator) AC দিলে একটি চুম্বকক্ষেত্র গোল হয়ে ঘোরে। এই ঘোরার গতির নাম **synchronous speed**, Nₛ।
   - ভিতরের ঘোরা অংশ (rotor) সেই ক্ষেত্রের পেছনে ছোটে, তবে সব সময় একটু পিছিয়ে থাকে। এই পিছিয়ে থাকাকে বলে **slip**, পুরো load-এও সাধারণত 5%-এর মতো বা তার কম।
   - **Efficiency** = যত power নিল, তার কত অংশ কাজে দিল।
   - **Power factor** = পাঠানো মোট power-এর কত অংশ আসলে কাজে লাগার মতো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: synchronous speed-এর সূত্র দেখি:

   $$N_s = \frac{120 f}{P}$$

   - ধাপ ২: এখানে আছে শুধু frequency f আর pole সংখ্যা P। Efficiency বা power factor কোথাও নেই।
   - ধাপ ৩: যেমন 50 Hz, 4 pole হলে Nₛ = 120 × 50 ÷ 4 = 1500 rpm। Capacitor লাগিয়ে power factor বাড়ালেও f = 50 আর P = 4 একই থাকে, তাই Nₛ ওই 1500-ই।
   - ধাপ ৪: rotor চলে 1500-এর একটু নিচে, আর কতটা নিচে তা মূলত load ঠিক করে।

   তাই speed কার্যত **বদলায় না**। বেশি efficient motor-এ slip সামান্য কম হতে পারে, তবে সেই পার্থক্য খুব ছোট।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Speed কমে load বাড়লে, power factor বা efficiency বাড়লে নয়।
   - (c) Speed চোখে পড়ার মতো বাড়াতে হলে frequency বাড়াতে বা pole কমাতে হয়।
   - (d) একসঙ্গে "একই থাকবে" আর "কমবে" হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Slip s = (Nₛ − N) ÷ Nₛ, আর rotor speed N = Nₛ(1 − s)।
   - Induction motor কখনো synchronous speed-এ চলে না, কারণ তখন rotor-এ current তৈরি হয় না।
   - Load কম থাকলে এর power factor খুব কম হয়।
   - Speed বদলানোর উপায়: frequency (VFD), pole সংখ্যা, বা slip বদলানো।

   </blockquote>
   </details>

20. **Stator winding single phase motor 97 PETIT RT?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Stator এর ভিতর  
   b) Rotor এর ভিতর  
   c) Stator এর বাহিরে  
   d) Rotor এর বাহিরে

   answer: a — Stator এর ভিতর  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Stator এর ভিতর।** Stator winding বসানো থাকে stator-এর ভিতরের গায়ে কাটা খাঁজের মধ্যে।

   (প্রশ্নের "97 PETIT RT" অংশটি ছাপার গোলমাল। ধরে নিন প্রশ্নটি হলো: single phase motor-এর stator winding কোথায় থাকে?)

   **আগে বেসিকটা বুঝি**

   একটি motor-এর দুটি প্রধান অংশ:

   - **Stator**: স্থির অংশ। এটি ফাঁপা চোঙের মতো, ভিতরের গায়ে লম্বা লম্বা খাঁজ কাটা। খাঁজকে বলে **slot**।
   - **Rotor**: ঘোরা অংশ। এটি stator-এর ভিতরের ফাঁকা জায়গায় বসে।

   দুটির মাঝে সামান্য ফাঁক থাকে, নাম **air gap**। আর **winding** মানে তামার তারের coil।

   ![Motor-এর কাটা ছবি: stator-এর slot-এ winding, মাঝে rotor](images/electrical-and-electronics-stator-rotor-0020.svg)
   *কমলা গোলগুলো stator winding: stator-এর ভিতরের গায়ে, rotor-এর দিকে মুখ করা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: stator winding-এর কাজ চুম্বকক্ষেত্র বানিয়ে rotor-কে ঘোরানো।
   - ধাপ ২: ক্ষেত্রটা জোরালোভাবে rotor-এ পৌঁছাতে winding-কে rotor-এর যত কাছে সম্ভব রাখা দরকার।
   - ধাপ ৩: তাই winding বসে stator-এর **ভিতরের** দিকের slot-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Rotor-এর ভিতরে থাকে rotor-এর নিজের পরিবাহী, সাধারণত squirrel cage (খাঁচার মতো দণ্ড)।
   - (c) Stator-এর বাইরে থাকে শুধু motor-এর খোলস (frame)।
   - (d) Rotor-এর ঠিক বাইরে আছে air gap, সেখানে কোনো winding বসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Single phase induction motor-এর stator-এ দুটি winding: **main** (running) ও **auxiliary** (starting)।
   - এটি নিজে থেকে চালু হয় না। এক phase-এর ক্ষেত্র শুধু বাড়ে-কমে, গোল হয়ে ঘোরে না।
   - চালু করার উপায়: split-phase, capacitor-start, capacitor-run, shaded-pole।
   - পূর্ণ গতির প্রায় 75%-এ পৌঁছালে **centrifugal switch** starting winding কেটে দেয়।

   </blockquote>
   </details>

21. **Synchronous motor run in What type of power factor at under excitation** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Unity  
   b) Lagging  
   c) Leading  
   d) None of these

   answer: b — Lagging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Lagging।** Excitation কম হলে motor নিজের চুম্বক পুরোটা বানাতে পারে না, তাই supply থেকে lagging current টেনে ঘাটতি মেটায়।

   **আগে বেসিকটা বুঝি**

   - **Synchronous motor** সব সময় একই গতিতে ঘোরে, load বাড়লেও গতি কমে না।
   - এর rotor-এ আলাদা করে DC দিয়ে চুম্বক বানানো হয়। এই DC দেওয়াকে বলে **excitation**।
   - **Power factor** বলে, voltage আর current কতটা একসঙ্গে চলছে।
     - **Unity**: দুটো একসঙ্গে।
     - **Lagging**: current পিছিয়ে, যেমন coil বা সাধারণ motor-এ।
     - **Leading**: current এগিয়ে, যেমন capacitor-এ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: motor চলতে নির্দিষ্ট পরিমাণ চুম্বক-প্রভাব লাগে।
   - ধাপ ২: **under excitation** মানে DC কম দেওয়া হচ্ছে, অর্থাৎ নিজের চুম্বক দুর্বল।
   - ধাপ ৩: ঘাটতিটা সে AC supply থেকে reactive power টেনে পূরণ করে। Coil-ও ঠিক এভাবেই চলে।
   - ধাপ ৪: তাই current পিছিয়ে পড়ে, power factor হয় **lagging**।

   ![V curve: বাঁ পাশে under-excitation, ডান পাশে over-excitation](images/electrical-and-electronics-synchronous-motor-v-curve.png)
   *নিচের অক্ষে DC excitation, খাড়া অক্ষে motor-এর AC current। প্রতিটি V-এর তলায় PF = 1, বাঁয়ে lagging, ডানে leading। ছবি: Wikimedia Commons।*

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Unity হয় excitation ঠিকঠাক হলে, V-এর একদম তলায়।
   - (c) Leading হয় **over** excitation-এ, যখন motor উল্টো reactive power জোগায়।
   - (d) ঠিক নয়, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   | Excitation | Power factor | Reactive power |
   |---|---|---|
   | Under (কম) | Lagging | Supply থেকে নেয় |
   | Normal | Unity | নেয় না, দেয়ও না |
   | Over (বেশি) | Leading | Supply-কে দেয় |

   - Over-excited motor-কে load ছাড়া চালালে তার নাম **synchronous condenser**। এটি capacitor-এর মতো PF ভালো করে।
   - AC current বনাম field current-এর লেখচিত্র: **V curve**। PF বনাম field current: **inverted V curve**।
   - Excitation বদলালে PF বদলায়, speed বদলায় না।

   </blockquote>
   </details>

22. **What will be speed if pole no is increased in alternator?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Increase  
   b) Decrease  
   c) Synchronous  
   d) None of these

   answer: b — Decrease  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Decrease।** একই frequency রাখতে হলে pole বাড়ার সঙ্গে সঙ্গে ঘোরার গতি কমাতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Alternator** হলো AC generator, ঘূর্ণন থেকে AC বিদ্যুৎ বানায়।
   - **Pole** মানে চুম্বকের মেরু। N আর S মিলে এক জোড়া।
   - **Frequency** (f) মানে সেকেন্ডে কতটি পুরো ঢেউ তৈরি হয়। বাংলাদেশে 50 Hz, অর্থাৎ সেকেন্ডে 50টি।
   - এক জোড়া pole একটি coil পার হলে তাতে **একটি পুরো ঢেউ** তৈরি হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 2 pole মানে 1 জোড়া। এক পাকে 1টি ঢেউ। সেকেন্ডে 50টি ঢেউ পেতে সেকেন্ডে 50 পাক, মিনিটে 50 × 60 = 3000 পাক লাগে।
   - ধাপ ২: 4 pole মানে 2 জোড়া। এক পাকেই 2টি ঢেউ। তাই মিনিটে 1500 পাকই যথেষ্ট।
   - ধাপ ৩: অর্থাৎ pole দ্বিগুণ, speed অর্ধেক।

   একই কথা সূত্রে: $N_s = \dfrac{120 f}{P}$। P নিচে আছে, তাই P বাড়লে speed কমে।

   | Pole | 50 Hz-এ speed (rpm) | কোথায় দেখা যায় |
   |---|---|---|
   | 2 | 3000 | Steam turbine |
   | 4 | 1500 | Diesel বা gas engine generator |
   | 24 | 250 | জলবিদ্যুৎকেন্দ্র |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Increase হতো যদি speed pole-এর সমানুপাতিক হতো। আসলে সম্পর্ক উল্টো।
   - (c) Alternator সব সময় synchronous speed-এই চলে, কিন্তু প্রশ্ন হলো সেই speed বাড়বে না কমবে।
   - (d) ঠিক নয়, কারণ (b) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - f = PN ÷ 120, আর N = 120f ÷ P।
   - 50 Hz-এ সর্বোচ্চ speed 3000 rpm, কারণ pole 2-এর কম হয় না।
   - দ্রুত ঘোরা turbo-alternator: **cylindrical** (non-salient) rotor, কম pole।
   - ধীরে ঘোরা hydro alternator: **salient pole** rotor, অনেক pole, বড় ব্যাস।

   </blockquote>
   </details>

23. **Which device converts mechanical energy into electrical energy?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 175 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1004]*  
   a) Solar cell  
   b) Motor  
   c) Generator  
   c) Chemical cell

   answer: c — Generator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Generator।** Generator-কে ঘোরালে সে বিদ্যুৎ দেয়, অর্থাৎ mechanical energy থেকে electrical energy বানায়।

   **আগে বেসিকটা বুঝি**

   - **Mechanical energy** মানে নড়াচড়া বা ঘোরার শক্তি, যেমন ঘুরন্ত চাকা।
   - **Electrical energy** মানে বিদ্যুৎ শক্তি।
   - শক্তি নতুন করে তৈরি হয় না, এক রূপ থেকে আরেক রূপে যায়। প্রশ্নে জানতে চাওয়া হয়েছে কোন যন্ত্র "ঘোরা" থেকে "বিদ্যুৎ" বানায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: পানি, বাষ্প বা engine একটি চাকা (turbine) ঘোরায়।
   - ধাপ ২: সেই চাকার সঙ্গে generator-এর shaft যুক্ত। ফলে চুম্বকের মাঝে coil ঘোরে, অথবা coil-এর মাঝে চুম্বক ঘোরে।
   - ধাপ ৩: coil-এর ভিতরের চুম্বকক্ষেত্র বদলাতে থাকলে তাতে voltage তৈরি হয়। এই ঘটনার নাম **electromagnetic induction**, আবিষ্কারক Michael Faraday (1831)।

   সাইকেলের dynamo-র কথা ভাবুন: চাকা ঘুরলে বাতি জ্বলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Solar cell আলো থেকে বিদ্যুৎ বানায়।
   - (b) Motor ঠিক উল্টো: বিদ্যুৎ নিয়ে ঘোরে, যেমন পাখা।
   - (c) Chemical cell রাসায়নিক শক্তি থেকে বিদ্যুৎ দেয়, যেমন battery। প্রশ্নে (c) ভুল করে দুবার ছাপা হয়েছে; এটি হওয়ার কথা (d)।

   **পরীক্ষার জন্য মনে রাখুন**

   | যন্ত্র | কোন শক্তি থেকে কোন শক্তি |
   |---|---|
   | Generator, dynamo, alternator | Mechanical → Electrical |
   | Motor | Electrical → Mechanical |
   | Solar cell | Light → Electrical |
   | Battery | Chemical → Electrical |
   | Microphone | Sound → Electrical |
   | Loudspeaker | Electrical → Sound |

   - Fleming-এর **right** hand rule generator-এর জন্য, **left** hand rule motor-এর জন্য।

   </blockquote>
   </details>

24. **The fact that the conductor carries more current on the surface of core is known as-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 191 (ET: N/A)]*  
   (a) Permeability  
   (b) Surface tension  
   (c) Corona  
   (d) skin effect

   answer: d — skin effect  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) skin effect।** AC current তারের মাঝখান ছেড়ে গায়ের (চামড়ার) দিকে বেশি চলে, তাই নাম skin effect।

   **আগে বেসিকটা বুঝি**

   - **Conductor** মানে যার ভিতর দিয়ে বিদ্যুৎ সহজে চলে, যেমন তামার তার।
   - **DC** সব সময় সমান থাকে, তাই তারের পুরো মুখ জুড়ে সমানভাবে চলে।
   - **AC** সারাক্ষণ বাড়ে-কমে। তাই তারের ভিতরের চুম্বকক্ষেত্রও সারাক্ষণ বদলায়। গোলমাল বাধে এখানেই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: বদলাতে থাকা চুম্বকক্ষেত্র তারের ভিতরেই উল্টো voltage তৈরি করে, যা current-কে বাধা দেয়।
   - ধাপ ২: তারের ঠিক মাঝখানে এই বাধা সবচেয়ে বেশি, গায়ের কাছে সবচেয়ে কম।
   - ধাপ ৩: current সহজ পথ খোঁজে, তাই গায়ের দিকে সরে আসে। এটাই **skin effect**।

   ![তারের কাটা মুখ: গায়ের কাছে গাঢ় লাল, মাঝখান সাদা](images/electrical-and-electronics-skin-effect-current-density.png)
   *গাঢ় লাল মানে বেশি current। δ হলো skin depth: গা থেকে যত গভীরে current-এর ঘনত্ব কমে প্রায় 37% হয়। ছবি: Wikimedia Commons।*

   ফল কী? তারের মাঝখানটা প্রায় বেকার থাকে। কাজের জায়গা কমে যাওয়ায় AC-তে তারের resistance DC-র চেয়ে বেশি হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Permeability বলে কোনো পদার্থ চুম্বকের বলরেখাকে কত সহজে যেতে দেয়।
   - (b) Surface tension তরলের ধর্ম, যেমন পানির ফোঁটা গোল হওয়া।
   - (c) Corona হলো খুব উঁচু voltage-এর তারের চারপাশের বাতাস আয়নিত হয়ে হালকা আলো ও হিসহিস শব্দ হওয়া।

   **পরীক্ষার জন্য মনে রাখুন**

   - Frequency, তারের ব্যাস বা permeability বাড়লে skin effect বাড়ে।
   - DC-তে skin effect নেই।
   - তামায় skin depth 60 Hz-এ প্রায় 8.5 mm, 1 MHz-এ মাত্র 0.066 mm।
   - **Proximity effect**: পাশের তারের current-এর প্রভাবে current একদিকে সরে যাওয়া।
   - **Ferranti effect**: কম load-এর লম্বা line-এ শেষ মাথার voltage শুরুর চেয়ে বেশি হওয়া।

   </blockquote>
   </details>

25. **A transformer transforms ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Frequency  
   b. Voltage  
   c. Current  
   d. Voltage and Current

   answer: d — Voltage and Current  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Voltage and Current।** Transformer voltage বদলালে current-ও উল্টো অনুপাতে বদলায়, তাই দুটোই বদলায়।

   **আগে বেসিকটা বুঝি**

   - **Transformer** একটি লোহার core-এর গায়ে জড়ানো দুটি coil। এদের মাঝে তারের সরাসরি সংযোগ নেই।
   - **Primary** coil-এ AC দিলে core-এ চুম্বকের flux ওঠানামা করে।
   - সেই flux **secondary** coil-এর ভিতর দিয়েও যায়, আর সেখানে নতুন voltage তৈরি করে। একে বলে **mutual induction**।

   **এবার প্রশ্নটা সমাধান করি**

   ধরি primary-তে 100 প্যাঁচ, secondary-তে 200 প্যাঁচ, আর দেওয়া হলো 110 V, 10 A।

   - ধাপ ১: secondary-তে প্যাঁচ দ্বিগুণ, তাই voltage-ও দ্বিগুণ: 220 V।
   - ধাপ ২: transformer নিজে power বানায় না। ঢুকল 110 × 10 = 1100 W, বেরও হবে (আদর্শ হলে) 1100 W।
   - ধাপ ৩: তাহলে secondary current = 1100 ÷ 220 = 5 A, অর্থাৎ অর্ধেক।

   | | Primary | Secondary |
   |---|---|---|
   | Voltage | 110 V | 220 V (বদলাল) |
   | Current | 10 A | 5 A (বদলাল) |
   | Frequency | 50 Hz | 50 Hz (একই) |
   | Power | 1100 W | 1100 W (একই) |

   তাই **voltage ও current দুটোই** বদলায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Frequency বদলায় না। Primary-র flux সেকেন্ডে যতবার ওঠানামা করে, secondary-র voltage-ও ততবারই করে।
   - (b) শুধু Voltage বললে অসম্পূর্ণ, কারণ current-ও বদলায়।
   - (c) শুধু Current বললেও একইভাবে অসম্পূর্ণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - V₂/V₁ = N₂/N₁ = I₁/I₂।
   - Transformer বদলায় না: frequency এবং (আদর্শ হলে) power।
   - Transformer DC-তে চলে না, কারণ DC-তে flux বদলায় না।
   - Rating লেখা হয় **kVA**-তে। Copper loss current-এর ওপর, core loss voltage-এর ওপর নির্ভর করে, power factor-এর ওপর নয়।

   </blockquote>
   </details>

### Circuit Analysis & Network Theorems (25)

1. **Power factor of a purely resistive circuit is:** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 0  
    খ) 0.5  
    গ) 1  
    ঘ) -1

   answer: গ — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) 1।** Resistor-এ voltage আর current একদম একসঙ্গে ওঠানামা করে, তাই পুরো power-ই কাজে লাগে।

   **আগে বেসিকটা বুঝি**

   - **Purely resistive circuit** মানে যেখানে শুধু resistor আছে, coil বা capacitor নেই। যেমন হিটার, ইস্ত্রি, পুরোনো filament বাতি।
   - **Phase angle** φ মানে voltage-এর ঢেউ থেকে current-এর ঢেউ কতটা সরে আছে।
   - **Power factor** (PF) বলে, পাঠানো power-এর কত অংশ সত্যিই কাজে লাগল। হিসাব: PF = cos φ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: resistor শুধু বাধা দেয়, কোনো শক্তি জমিয়ে রাখে না। তাই voltage বাড়লে সঙ্গে সঙ্গে current-ও বাড়ে।
   - ধাপ ২: দুই ঢেউয়ের মাঝে কোনো ফাঁক নেই, অর্থাৎ φ = 0°।
   - ধাপ ৩: PF = cos 0° = **1**। একে বলে **unity power factor**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 0 হয় শুধু coil বা শুধু capacitor থাকলে। তখন φ = 90° আর cos 90° = 0।
   - (খ) 0.5 হয় φ = 60° হলে, যেমন resistor-এর সঙ্গে coil মেশানো circuit-এ।
   - (ঘ) load-এর power factor সাধারণত 0 থেকে 1-এর মধ্যে বলা হয়, সঙ্গে lagging বা leading লেখা হয়। Resistor-এর জন্য -1 হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Circuit | Current কোথায় | PF |
   |---|---|---|
   | শুধু R | Voltage-এর সঙ্গে | 1 |
   | শুধু L (coil) | 90° পিছিয়ে | 0 lagging |
   | শুধু C (capacitor) | 90° এগিয়ে | 0 leading |
   | R ও L | 0° থেকে 90°-এর মাঝে পিছিয়ে | lagging |
   | R ও C | 0° থেকে 90°-এর মাঝে এগিয়ে | leading |
   | Series RLC, resonance-এ | Voltage-এর সঙ্গে | 1 |

   - মনে রাখার কৌশল **CIVIL**: C-তে I আগে V পরে, V আগে I পরে L-এ।

   </blockquote>
   </details>

2. **An electrical circuit consists of a resistor R Ohm, inductor H Henry and capacitor C Farad which are connected in series. A voltage with frequency f is applied. Which relation is true during resonance?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) f^2 = \frac{1}{4\pi LC}  
    খ) f^2 = \frac{1}{2\pi LC}  
    গ) f = \frac{1}{\sqrt{LC}}  
    ঘ) f = \frac{1}{2\pi\sqrt{LC}}

   answer: ঘ — f = \frac{1}{2\pi\sqrt{LC}}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) $f = \dfrac{1}{2\pi\sqrt{LC}}$।** Resonance-এ coil আর capacitor-এর বাধা সমান হয়ে একে অন্যকে কেটে দেয়; সেই শর্ত থেকেই এই সূত্র আসে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের circuit-এ তিনটি উপাদান এক লাইনে (series) আছে:

   - **Resistor** R: বাধা সব frequency-তে একই।
   - **Inductor** (coil): এর বাধা $X_L = 2\pi f L$। Frequency বাড়লে বাড়ে।
   - **Capacitor**: এর বাধা $X_C = \dfrac{1}{2\pi f C}$। Frequency বাড়লে কমে।

   Coil আর capacitor-এর বাধা উল্টোমুখী, তাই একটি আরেকটিকে কমিয়ে দেয়। যে frequency-তে দুটো সমান, সেখানে পুরো কাটাকাটি। এই অবস্থার নাম **resonance**।

   ![XL উপরের দিকে ওঠে, XC নিচে নামে; যেখানে মেলে সেটাই resonant frequency](images/electrical-and-electronics-xl-xc-resonance-0027.svg)
   *সবুজ বিন্দুটি দেখুন: এখানেই XL = XC।*

   প্রশ্নে inductor-এর মান H Henry লেখা, কিন্তু option-এ L। দুটো একই জিনিস।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: resonance-এর শর্ত লিখি: $2\pi f L = \dfrac{1}{2\pi f C}$
   - ধাপ ২: সব f এক পাশে আনি: $f^2 = \dfrac{1}{4\pi^2 LC}$
   - ধাপ ৩: বর্গমূল নিই: $f = \dfrac{1}{2\pi\sqrt{LC}}$

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) ধাপ ২-এর মতো দেখতে, কিন্তু π-এর ওপর বর্গ নেই। হওয়ার কথা 4π²।
   - (খ) 2π-কে বর্গ করা হয়নি। (2π)² = 4π²।
   - (গ) $\dfrac{1}{\sqrt{LC}}$ হলো **angular frequency** ω, একক rad/s। f পেতে একে 2π দিয়ে ভাগ করতে হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Series resonance: মোট বাধা সবচেয়ে কম (Z = R), current সবচেয়ে বেশি, PF = 1।
   - Parallel resonance: মোট বাধা সবচেয়ে বেশি, line current সবচেয়ে কম।
   - Resonant frequency-র নিচে series circuit capacitive, উপরে inductive।
   - Series circuit-এর quality factor $Q = \dfrac{1}{R}\sqrt{\dfrac{L}{C}}$, bandwidth = resonant frequency ÷ Q।
   - R-এর মান resonant frequency বদলায় না।

   </blockquote>
   </details>

3. **If voltage across a 10\Omega resistor is 20V, its current and power are:** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 1A, 1W  
    খ) 2A, 40W  
    গ) 0.5A, 10W  
    ঘ) 0.5A, 40W

   answer: খ — 2A, 40W  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) 2A, 40W।** 20 V-কে 10 Ω দিয়ে ভাগ করলে current, আর voltage ও current গুণ করলে power।

   **আগে বেসিকটা বুঝি**

   পানির pipe-এর সঙ্গে মিলিয়ে ভাবুন:

   - **Voltage** (V): পানির চাপ, অর্থাৎ বিদ্যুৎকে ঠেলার জোর। এখানে 20 V।
   - **Resistance** (R): pipe কত সরু, অর্থাৎ বাধা। একক ohm (Ω)। এখানে 10 Ω।
   - **Current** (I): কতটা পানি যাচ্ছে, অর্থাৎ বিদ্যুতের প্রবাহ। একক ampere (A)।
   - **Power** (P): সেকেন্ডে কতটা শক্তি খরচ হচ্ছে। একক watt (W)।

   চাপ বাড়লে প্রবাহ বাড়ে, বাধা বাড়লে প্রবাহ কমে। এটাই **Ohm's law**: I = V ÷ R।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: I = V ÷ R = 20 ÷ 10 = **2 A**
   - ধাপ ২: P = V × I = 20 × 2 = **40 W**
   - ধাপ ৩: মিলিয়ে দেখি অন্য সূত্রে: P = I²R = 2 × 2 × 10 = 40 W। মিলে গেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 1 A হতে হলে resistance লাগত 20 Ω। আর 20 V-এ 1 A হলে power হতো 20 W, 1 W নয়।
   - (গ) 0.5 A আসে উল্টো ভাগ করলে, 10 ÷ 20। সেই ভুল current দিয়ে 20 × 0.5 = 10 W।
   - (ঘ) Power 40 W ঠিক, কিন্তু current ভুল। 20 V × 0.5 A = 10 W হয়, 40 W নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - V = IR, I = V/R, R = V/I।
   - Power-এর তিন রূপ: P = VI = I²R = V²/R। যে দুটি মান দেওয়া, সেই মতো বেছে নিন।
   - একই voltage-এ resistance কম হলে power বেশি।
   - Energy = power × সময়। 1 kWh = 3.6 × 10⁶ J।

   </blockquote>
   </details>

4. **The phase difference between voltage and current in a series RLC circuit with** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 849]*  
   R = 100 Ω, XL = 300 Ω and XC = 100 Ω is: (49th Special BCS-2025 Information and Communication Technology (281) Exam: 10.10.2025) [NPU PreliAna 849]

   (a) 0°  
   (b) 90°  
   (c) 45°  
   (d) 60°

   answer: d — 60°  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 60°।** হিসাবে আসে প্রায় 63.4°, আর option-গুলোর মধ্যে তার সবচেয়ে কাছে 60°।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে তিনটি বাধা এক লাইনে আছে:

   - **R = 100 Ω**: resistor-এর বাধা। এখানে voltage ও current একসঙ্গে চলে।
   - **XL = 300 Ω**: coil-এর বাধা, নাম inductive reactance। এটি current-কে পিছিয়ে দেয়।
   - **XC = 100 Ω**: capacitor-এর বাধা, নাম capacitive reactance। এটি current-কে এগিয়ে দেয়।

   XL আর XC উল্টো দিকে টানে, তাই **বিয়োগ** হয়। যা বাকি থাকে তা R-এর সঙ্গে সমকোণে বসে, আর একটি সমকোণী ত্রিভুজ তৈরি হয়। **Phase difference** হলো এই ত্রিভুজের কোণ।

   ![ভূমি R = 100, খাড়া বাহু 200, কোণ 63.4°](images/electrical-and-electronics-impedance-triangle-0029.svg)
   *লাল কোণটিই voltage ও current-এর phase difference।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: বাকি reactance = XL − XC = 300 − 100 = 200 Ω
   - ধাপ ২: tan φ = খাড়া বাহু ÷ ভূমি = 200 ÷ 100 = 2
   - ধাপ ৩: φ = tan⁻¹(2) ≈ **63.4°**
   - ধাপ ৪: ঠিক 63.4° কোনো option-এ নেই। সবচেয়ে কাছে **60°**, তাই এটিই নিতে হয়।

   ঠিক 60° পেতে হলে tan φ = 1.73, অর্থাৎ বাকি reactance প্রায় 173 Ω হতে হতো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0° হয় XL = XC হলে, অর্থাৎ resonance-এ।
   - (b) 90° হয় R = 0 হলে, শুধু coil বা capacitor থাকলে।
   - (c) 45° হয় বাকি reactance R-এর সমান হলে, মানে 100 Ω হলে। এখানে তা 200 Ω।

   **পরীক্ষার জন্য মনে রাখুন**

   - $\tan\phi = \dfrac{X_L - X_C}{R}$
   - tan 45° = 1, tan 60° ≈ 1.73, tan 63.4° ≈ 2।
   - XL বড় হলে circuit inductive, current **পিছিয়ে** (lagging)। XC বড় হলে capacitive, current **এগিয়ে** (leading)।
   - মোট বাধা $Z = \sqrt{100^2 + 200^2} \approx 223.6\ \Omega$, আর PF = R ÷ Z ≈ 0.447 lagging।

   </blockquote>
   </details>

5. **The relationship between line voltage (VL) and phase voltage (VP) is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 860]*  
   (a) VL = VP  
   (b) VL = VP  
   (c) VL = VP /  
   (d) VL = 3VP

   answer: b — VL = VP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) VL = √3 VP।** ছাপার সময় √3 চিহ্নটি হারিয়ে গেছে, তাই (a) ও (b) দেখতে একই লাগছে। Star connection-এ line voltage phase voltage-এর √3 গুণ।

   **আগে বেসিকটা বুঝি**

   3-phase বিদ্যুতে তিনটি coil থেকে তিনটি line তার বের হয়: R, Y, B। Voltage মাপা যায় দুইভাবে:

   - **Phase voltage** (VP): একটি coil-এর দুই মাথার মাঝের voltage।
   - **Line voltage** (VL): যেকোনো দুটি line তারের মাঝের voltage।

   Coil তিনটি জোড়ার নিয়ম দুটি:

   - **Star** (Y): তিনটির এক মাথা এক বিন্দুতে (neutral) জোড়া।
   - **Delta** (Δ): তিনটি মিলে ত্রিভুজ, প্রতিটি coil সরাসরি দুই line-এর মাঝে।

   ![Star connection ও তার phasor diagram](images/electrical-and-electronics-star-connection-line-phase-voltage.png)
   *বাঁয়ে VR হলো phase voltage, VRY হলো line voltage। ডানে VRY-এর তীর VR-এর চেয়ে লম্বা। ছবি: GeeksforGeeks।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: star-এ R থেকে Y যেতে পথে **দুটি** coil পড়ে। তাই line voltage-এ দুটি phase voltage জড়িত।
   - ধাপ ২: দুটির ঢেউ একসঙ্গে ওঠে না, 120° ফাঁক আছে। তাই সরাসরি 2 গুণ হয় না।
   - ধাপ ৩: 120° ফাঁক ধরে হিসাব করলে হয় 2 × VP × cos 30° = 2 × VP × 0.866 = **1.732 VP**, অর্থাৎ √3 VP।

   বাস্তব উদাহরণ: phase voltage 230 V হলে line voltage = 1.732 × 230 ≈ 400 V।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) VL = VP হয় **delta** connection-এ, কারণ সেখানে প্রতিটি coil দুই line-এর মাঝেই থাকে। প্রশ্নে connection-এর নাম নেই; √3-যুক্ত উত্তরটি star-এর জন্য।
   - (c) √3 দিয়ে ভাগ করলে সম্পর্ক উল্টে যায়। Line voltage star-এ ছোট নয়, বড়।
   - (d) 3 গুণ নয়, √3 গুণ।

   **পরীক্ষার জন্য মনে রাখুন**

   | Connection | Voltage | Current |
   |---|---|---|
   | Star | VL = √3 VP | IL = IP |
   | Delta | VL = VP | IL = √3 IP |

   - দুই ক্ষেত্রেই power: P = √3 × VL × IL × cos φ।
   - Star-এ line voltage phase voltage-এর চেয়ে 30° এগিয়ে থাকে।
   - Neutral তার পাওয়া যায় শুধু star-এ।

   </blockquote>
   </details>

6. **Which of the following is true for the Superposition Theorem?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) Duality  
   (b) Linearity  
   (c) Reciprocity  
   (d) Non-linearity

   answer: b — Linearity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Linearity।** আলাদা আলাদা source-এর ফল যোগ করা যায় কেবল তখনই, যখন circuit linear।

   **আগে বেসিকটা বুঝি**

   - **Source** মানে যা বিদ্যুৎ দেয়, যেমন battery।
   - **Linear** circuit মানে voltage দ্বিগুণ করলে current-ও দ্বিগুণ হয়, তিন গুণ করলে তিন গুণ। Resistor এমন।
   - **Superposition Theorem** বলে: circuit-এ একাধিক source থাকলে একবারে একটি source রেখে ফল বের করুন, তারপর সব ফল যোগ করুন।

   একটি source নিয়ে হিসাব করার সময় বাকিগুলো বন্ধ রাখতে হয়:

   - Voltage source বন্ধ মানে সেখানে **short circuit** (সোজা তার)।
   - Current source বন্ধ মানে সেখানে **open circuit** (কাটা তার)।

   **এবার প্রশ্নটা সমাধান করি**

   একটি 10 Ω resistor-এ একই দিকে দুটি battery লাগানো: 10 V ও 20 V।

   - ধাপ ১: শুধু 10 V: current = 10 ÷ 10 = 1 A
   - ধাপ ২: শুধু 20 V: current = 20 ÷ 10 = 2 A
   - ধাপ ৩: যোগফল 1 + 2 = 3 A
   - ধাপ ৪: একসঙ্গে মিলিয়ে দেখি: (10 + 20) ÷ 10 = 3 A। মিলে গেল।

   মিলল কেন? কারণ resistor **linear**। Diode-এর মতো non-linear উপাদান থাকলে voltage দ্বিগুণে current দ্বিগুণ হয় না, তাই যোগ করলে ভুল উত্তর আসত।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Duality মানে একই রকম সূত্রের জোড়া খোঁজা, যেমন series-এর জোড়া parallel, voltage-এর জোড়া current।
   - (c) Reciprocity আলাদা theorem: source আর মাপার জায়গা অদল-বদল করলেও ফলের অনুপাত একই থাকে।
   - (d) Non-linearity থাকলে superposition খাটেই না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Superposition খাটে voltage ও current-এ, **power-এ নয়**। উপরের উদাহরণে আলাদা power 10 W ও 40 W, যোগফল 50 W; কিন্তু আসল power 3² × 10 = 90 W।
   - এটি কাজে লাগে একাধিক independent source থাকলে।
   - Dependent source বন্ধ করা যায় না, circuit-এ রেখে দিতে হয়।
   - Thevenin ও Norton theorem-এও linear circuit লাগে।

   </blockquote>
   </details>

7. **The impedance of a series RLC circuit:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 860]*  
   (a) $R + j(X_L + X_C)$  
   (b) $R(X_L + X_C)$  
   (c) $\sqrt{R^2 + (X_L - X_C)^2}$  
   (d) $R^{2+}(X_L + X_C)^2$

   answer: c — $\sqrt{R^2 + (X_L - X_C)^2}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) $\sqrt{R^2 + (X_L - X_C)^2}$।** Coil আর capacitor-এর বাধা বিয়োগ হয়, তারপর resistance-এর সঙ্গে সমকোণী ত্রিভুজের নিয়মে মেলে।

   **আগে বেসিকটা বুঝি**

   - **Impedance** (Z) মানে AC circuit-এ current-এর **মোট বাধা**, একক ohm।
   - Series RLC circuit-এ একই current পরপর তিনটি উপাদান দিয়ে যায়:

   | উপাদান | বাধার নাম | তার voltage, current-এর তুলনায় |
   |---|---|---|
   | Resistor R | Resistance R | একসঙ্গে (0°) |
   | Coil L | Inductive reactance $X_L = 2\pi f L$ | 90° এগিয়ে |
   | Capacitor C | Capacitive reactance $X_C = \frac{1}{2\pi f C}$ | 90° পিছিয়ে |

   একটি এগিয়ে, আরেকটি পিছিয়ে, মানে coil আর capacitor ঠিক উল্টো দিকে।

   **এবার প্রশ্নটা সমাধান করি**

   মাঠে হাঁটার মতো ভাবুন: R পূর্ব দিকে, XL উত্তর দিকে, XC দক্ষিণ দিকে।

   - ধাপ ১: উত্তর-দক্ষিণ কাটাকাটি করে বাকি থাকে XL − XC।
   - ধাপ ২: এখন আছে পূর্বে R আর উত্তরে (XL − XC)। এরা সমকোণে।
   - ধাপ ৩: শুরু থেকে শেষের সোজা দূরত্বটাই Z। Pythagoras-এর নিয়মে:

   $$Z = \sqrt{R^2 + (X_L - X_C)^2}$$

   যাচাই: R = 3 Ω, XL = 6 Ω, XC = 2 Ω হলে Z = √(3² + 4²) = √25 = 5 Ω।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) এখানে XL ও XC **যোগ** করা হয়েছে। ঠিক রূপ হতো R + j(XL − XC), j মানে 90° ঘোরানো।
   - (b) Resistance আর reactance গুণ হয় না। একক হয়ে যেত ohm-এর বর্গ।
   - (d) ছাপায় এলোমেলো। এখানেও XL ও XC যোগ করা, আর বর্গমূল নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - XL > XC হলে inductive, current পিছিয়ে। XC > XL হলে capacitive, current এগিয়ে।
   - XL = XC হলে **resonance**: Z = R (সবচেয়ে কম), current সবচেয়ে বেশি।
   - Phase angle: tan θ = (XL − XC) ÷ R।
   - Power factor = R ÷ Z।

   </blockquote>
   </details>

8. **As per maximum power transfer theorem, maximum power transfer occurs when:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) $R_L = 0$  
   (b) $R_L = R_S$  
   (c) $R_L = \alpha$  
   (d) $R_L = 0$ or α

   answer: b — $R_L = R_S$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) $R_L = R_S$।** Load-এর resistance source-এর ভিতরের resistance-এর সমান হলেই load সবচেয়ে বেশি power পায়।

   **আগে বেসিকটা বুঝি**

   - **Source** মানে battery-র মতো বিদ্যুতের উৎস। বাস্তব battery-র ভিতরেও কিছু বাধা থাকে, সেটাই **RS**।
   - **Load** মানে যে যন্ত্র চালাচ্ছি, তার resistance **RL**।
   - একই current দুটির ভিতর দিয়েই যায়। তাই কিছু power source-এর ভিতরে নষ্ট হয়, বাকিটা load পায়।

   ![VS voltage-এর source, ভিতরে RS, বাইরে RL](images/electrical-and-electronics-maximum-power-transfer-source-load.png)
   *RS আর RL একই পথে, series-এ আছে। ছবি: GeeksforGeeks।*

   **এবার প্রশ্নটা সমাধান করি**

   ধরি VS = 10 V, RS = 5 Ω। RL বদলে দেখি load কত power পায়। Current I = 10 ÷ (5 + RL), আর load power = I² × RL।

   | RL | Current | Load power |
   |---|---|---|
   | 0 Ω | 2 A | 0 W |
   | 1 Ω | 1.67 A | 2.78 W |
   | **5 Ω** | 1 A | **5 W** |
   | 20 Ω | 0.4 A | 3.2 W |
   | খুব বড় | প্রায় 0 | প্রায় 0 W |

   - ধাপ ১: RL খুব ছোট হলে current বেশি, কিন্তু load-এর voltage প্রায় নেই।
   - ধাপ ২: RL খুব বড় হলে voltage আছে, কিন্তু current প্রায় নেই।
   - ধাপ ৩: সবচেয়ে বেশি power মাঝখানে, ঠিক RL = 5 Ω = RS হলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) RL = 0 মানে short circuit। Load-এ voltage শূন্য, তাই power-ও শূন্য।
   - (c) এখানে α দিয়ে অসীম (∞) বোঝানো হয়েছে। অসীম resistance মানে open circuit, current শূন্য, power শূন্য।
   - (d) দুই ক্ষেত্রেই power শূন্য, সর্বোচ্চ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - সর্বোচ্চ power = VS² ÷ (4RS)। উপরের উদাহরণে 100 ÷ 20 = 5 W।
   - তখন **efficiency মাত্র 50%**, কারণ অর্ধেক power RS-এ নষ্ট হয়।
   - বড় circuit হলে RS-এর জায়গায় Thevenin resistance বসে: RL = Rth।
   - AC-তে শর্ত: load impedance = source impedance-এর complex conjugate।
   - রেডিও, amplifier-এ এটি কাজে লাগে। বিদ্যুৎ সরবরাহে efficiency বেশি দরকার, তাই সেখানে মেলানো হয় না।

   </blockquote>
   </details>

9. **In the given circuit, resistors of 10$\Omega$, 20$\Omega$, and 30$\Omega$ are connected in parallel, and a voltage source of 60V is applied across them. What is the equivalent current flowing from the voltage source?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) 8 A  
   (b) 9 A  
   (c) 11 A  
   (d) 12 A

   answer: c — 11 A  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 11 A।** তিনটি resistor-ই পুরো 60 V পায়; তাদের আলাদা current যোগ করলে 11 A হয়।

   **আগে বেসিকটা বুঝি**

   - **Resistor** current-কে বাধা দেয়। মান যত বড়, current তত কম।
   - **Parallel** মানে সবগুলো resistor একই দুই তারের মাঝে পাশাপাশি লাগানো। তাই প্রতিটি **একই voltage** পায়।
   - Source থেকে বের হওয়া current তিন রাস্তায় ভাগ হয়, আবার শেষে মিলে যায়। যত current ঢোকে, তত বের হয়; এই নিয়মের নাম **Kirchhoff's Current Law**।

   ![60 V source, তিন শাখায় 6 A, 3 A, 2 A](images/electrical-and-electronics-parallel-10-20-30-ohm-0034.svg)
   *নীল তীর তিনটি যোগ করলেই সবুজ তীরের মান।*

   **এবার প্রশ্নটা সমাধান করি**

   প্রতি শাখায় Ohm's law লাগাই: I = V ÷ R।

   - ধাপ ১: 10 Ω দিয়ে: 60 ÷ 10 = 6 A
   - ধাপ ২: 20 Ω দিয়ে: 60 ÷ 20 = 3 A
   - ধাপ ৩: 30 Ω দিয়ে: 60 ÷ 30 = 2 A
   - ধাপ ৪: মোট = 6 + 3 + 2 = **11 A**

   **আরেক পথে মিলিয়ে দেখি:** $\dfrac{1}{R} = \dfrac{1}{10} + \dfrac{1}{20} + \dfrac{1}{30} = \dfrac{6 + 3 + 2}{60} = \dfrac{11}{60}$। তাই R = 60 ÷ 11 ≈ 5.45 Ω, আর current = 60 ÷ 5.45 ≈ 11 A।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 8 A আসে 6 + 2 থেকে, 20 Ω-এর শাখা বাদ পড়লে।
   - (b) 9 A আসে 6 + 3 থেকে, 30 Ω-এর শাখা বাদ পড়লে।
   - (d) 12 A হতে হলে মোট resistance 60 ÷ 12 = 5 Ω লাগত, এখানে তা 5.45 Ω।

   **পরীক্ষার জন্য মনে রাখুন**

   - Parallel: voltage একই, current যোগ হয়। Series: current একই, voltage যোগ হয়।
   - Parallel-এর মোট resistance সবচেয়ে ছোট resistor-এর চেয়েও ছোট (5.45 < 10)।
   - দুটি resistor parallel-এ: $R = \dfrac{R_1 R_2}{R_1 + R_2}$।
   - সমান n টি resistor parallel-এ: R ÷ n।

   </blockquote>
   </details>

10. **Two resistors R1 and R2 are connected in parallel with R1 < R2. Choose all correct answers below. The total resistance of the combination below is: ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 23 (ET: BIBM)]*  
   (a) less than R1  
   (b) less than R2  
   (c) greater than R2  
   (d) greater than 2*R2

   answer: a — less than R1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) less than R1।** Parallel-এ মোট resistance সব সময় সবচেয়ে ছোটটির চেয়েও কম, আর এখানে ছোটটি R1।

   **আগে বেসিকটা বুঝি**

   - **Resistance** মানে current চলায় বাধা।
   - **Parallel** মানে current-এর সামনে পাশাপাশি একাধিক রাস্তা।
   - রাস্তার উদাহরণ নিন: একটি সরু গলি দিয়ে গাড়ি যাচ্ছে। পাশে আরেকটি গলি খুলে দিলে, সেটা আরও সরু হলেও, মোট গাড়ি আগের চেয়ে সহজে যাবে।

   তাই parallel-এ নতুন resistor যোগ করলে মোট বাধা **কমে**, কখনো বাড়ে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরি R1 = 4 Ω, R2 = 12 Ω। শর্ত R1 < R2 মিলেছে।
   - ধাপ ২: দুটি parallel resistor-এর সূত্র:

   $$R_T = \frac{R_1 R_2}{R_1 + R_2} = \frac{4 \times 12}{4 + 12} = \frac{48}{16} = 3\ \Omega$$

   - ধাপ ৩: 3 Ω, 4 Ω-এর চেয়ে কম। অর্থাৎ মোট < **R1**।

   সব সংখ্যাতেই কি এমন হবে? হ্যাঁ। সূত্রটি এভাবেও লেখা যায়: R1 × R2 ÷ (R1 + R2)। এখানে R2 ÷ (R1 + R2) সব সময় 1-এর কম, তাই R1-কে তা দিয়ে গুণ করলে R1-এর চেয়ে ছোটই হবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Less than R2 কথাটাও **সত্য**: মোট R1-এর কম হলে R2-এরও কম। প্রশ্নে "Choose all correct answers" লেখা, তাই একাধিক বাছার সুযোগ থাকলে (a) ও (b) দুটোই দেবেন। একটি বাছতে হলে (a), কারণ এটি বেশি নির্দিষ্ট।
   - (c) R2-এর চেয়ে বেশি হয় series-এ, যেখানে R1 + R2 যোগ হয়।
   - (d) Greater than 2*R2 series-এও সম্ভব নয়, কারণ R1 < R2 হলে R1 + R2 সব সময় 2 × R2-এর কম।

   **পরীক্ষার জন্য মনে রাখুন**

   - Parallel-এর মোট < সবচেয়ে ছোট resistor। Series-এর মোট > সবচেয়ে বড় resistor।
   - সমান দুটি R parallel-এ: R/2।
   - Parallel-এ **conductance** যোগ হয়: G = 1/R, একক siemens।

   </blockquote>
   </details>

11. **The total charge entering a terminal is given by q=5t\sin 4\mu t\text{ mC}. What is the current at t=0.5\text{ S}?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 52 (ET: N/A)]*  
   (ক) 3.142\text{ mA}  
   (খ) 31.42\text{ mA}  
   (গ) 28.37\text{ mA}  
   (ঘ) 8.34\text{ mA}

   answer: খ — 31.42\text{ mA}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) 31.42 mA।** Charge যে হারে ঢুকছে সেটাই current, আর t = 0.5 সেকেন্ডে সেই হার 31.42 mA।

   **আগে বেসিকটা বুঝি**

   - **Charge** (q) হলো বিদ্যুতের পরিমাণ, একক coulomb (C)। এখানে mC, অর্থাৎ C-এর হাজার ভাগের এক ভাগ।
   - **Current** (i) মানে সেকেন্ডে কতটা charge যাচ্ছে। যেমন সেকেন্ডে 1 C গেলে current 1 A।
   - কোনো কিছুর "প্রতি মুহূর্তের হার" বের করতে **differentiation** লাগে। তাই $i = \dfrac{dq}{dt}$।

   প্রশ্নে "4μt" ছাপার ভুল, হবে **4πt**। Option-গুলোও (31.42 = 10π) সেটাই বলে। তাহলে:

   $$q = 5t \sin 4\pi t\ \text{mC}$$

   **এবার প্রশ্নটা সমাধান করি**

   q-তে দুটি অংশ গুণ হয়ে আছে: 5t এবং sin 4πt। দুটোতেই t আছে, তাই **product rule** লাগবে: (প্রথমটির differentiation × দ্বিতীয়টি) + (প্রথমটি × দ্বিতীয়টির differentiation)।

   - ধাপ ১: 5t-এর differentiation = 5
   - ধাপ ২: sin 4πt-এর differentiation = 4π cos 4πt
   - ধাপ ৩: বসিয়ে পাই:

   $$i = 5\sin 4\pi t + 20\pi t \cos 4\pi t\ \text{mA}$$

   - ধাপ ৪: t = 0.5 হলে 4πt = 2π, মানে পুরো এক পাক। তাই sin 2π = 0 এবং cos 2π = 1।
   - ধাপ ৫: i = 5 × 0 + 20π × 0.5 × 1 = 10π ≈ **31.42 mA**

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 3.142 হলো শুধু π। আসল উত্তর এর 10 গুণ, 10π।
   - (গ) 28.37 mA সূত্রের কোনো ধাপ থেকে আসে না। ধাপ ৫-এর প্রথম অংশ ঠিক 0, তাই যোগ-বিয়োগ করার কিছু নেই।
   - (ঘ) 8.34 mA-ও এই হিসাবে আসে না, 10π-এর কাছাকাছিও নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Charge থেকে current: i = dq/dt। Current থেকে charge: q = ∫ i dt।
   - 1 A = 1 C/s। mC-কে সেকেন্ড দিয়ে ভাগ করলে mA।
   - এ ধরনের অঙ্কে sin, cos-এর কোণ সব সময় **radian**-এ, ডিগ্রিতে নয়।
   - sin 2π = 0, cos 2π = 1, sin π = 0, cos π = −1।

   </blockquote>
   </details>

12. **A certain amount of water is boiled by inserting a current carrying resistor in water. The heat energy required to boil the water is 99kJ. The current taken by the resistor is 5A at 220V. What is the time required to boil water?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 53 (ET: N/A)]*  
   (ক) 120\text{s}  
   (খ) 180\text{s}  
   (গ) 90\text{s}  
   (ঘ) 70\text{s}

   answer: গ — 90\text{s}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) 90 s।** Resistor সেকেন্ডে 1100 J তাপ দেয়, তাই 99,000 J দিতে 90 সেকেন্ড লাগে।

   **আগে বেসিকটা বুঝি**

   - এটি পানি গরম করার হিটার। Resistor দিয়ে current গেলে তা গরম হয়; একে বলে **Joule heating**।
   - **Energy** (শক্তি) মাপা হয় joule (J)-এ। প্রশ্নে লাগবে 99 kJ, আর k মানে হাজার, অর্থাৎ 99,000 J।
   - **Power** মানে সেকেন্ডে কত joule দেয়। একক watt (W)। 1 W = সেকেন্ডে 1 J।

   বালতি ভরার মতো ভাবুন: বালতিতে কত পানি লাগবে (energy) আর কল দিয়ে সেকেন্ডে কত পড়ে (power) জানলে সময় বের হয় ভাগ করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: power = voltage × current = 220 × 5 = 1100 W
   - ধাপ ২: লাগবে 99 kJ = 99,000 J
   - ধাপ ৩: সময় = 99,000 ÷ 1100 = **90 s**

   ধরা হয়েছে সবটুকু তাপ পানিতেই যাচ্ছে, বাইরে কিছু নষ্ট হচ্ছে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 120 s লাগত power 825 W হলে (99,000 ÷ 120)।
   - (খ) 180 s লাগত power 550 W হলে, অর্থাৎ current 5 A-এর অর্ধেক হলে।
   - (ঘ) 70 s লাগত power প্রায় 1414 W হলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - সময় = energy ÷ power। আগে kJ-কে J বানিয়ে নিন।
   - তাপ: H = VIt = I²Rt = V²t/R।
   - 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J।
   - 1 calorie ≈ 4.2 J।

   </blockquote>
   </details>

13. **Bulbs in street lighting are connected in ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 57 (ET: N/A)]*  
   (ক) Parallel  
   (খ) Series  
   (গ) Series-parallel  
   (ঘ) End to end

   answer: ক — Parallel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Parallel।** Parallel-এ প্রতিটি বাতির আলাদা রাস্তা থাকে, তাই একটি নষ্ট হলেও বাকিগুলো জ্বলে।

   **আগে বেসিকটা বুঝি**

   - **Series** মানে বাতিগুলো এক লাইনে একটার পর একটা। Current-এর রাস্তা মাত্র একটি।
   - **Parallel** মানে প্রতিটি বাতি আলাদাভাবে দুই মূল তারের মাঝে লাগানো। প্রতিটি বাতির নিজের রাস্তা।

   ![Series-এ একটি বাতি নষ্ট হলে সব বন্ধ, parallel-এ বাকিগুলো জ্বলে](images/electrical-and-electronics-street-lamps-series-parallel-0038.svg)
   *লাল কাটা চিহ্ন মানে নষ্ট বাতি। ডান পাশে অন্য দুটি বাতি তবু জ্বলছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: রাস্তার একটি বাতি নষ্ট হলে পুরো রাস্তা অন্ধকার হওয়া চলবে না। Series-এ তা-ই হতো, কারণ একমাত্র রাস্তাটি কেটে যেত।
   - ধাপ ২: প্রতিটি বাতির পুরো 220 V দরকার, নইলে ম্লান জ্বলবে। Series-এ voltage ভাগ হয়ে যেত। যেমন সমান 10টি বাতি হলে প্রতিটি পেত মাত্র 22 V।
   - ধাপ ৩: parallel-এ দুটো সমস্যাই নেই। তাই street light **parallel**-এ লাগানো হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Series-এ একটি নষ্ট হলে সব নিভে যায়। 1920-30-এর দশকে তার বাঁচাতে কোথাও কোথাও series ব্যবহার হতো, তখন নষ্ট বাতি পাশ কাটানোর আলাদা যন্ত্র লাগত।
   - (গ) Series-parallel মিশ্রণ সাধারণ street light-এর নিয়ম নয়। এটি দেখা যায় সাজসজ্জার বাতির মালায়।
   - (ঘ) End to end মানে মাথায় মাথায় জোড়া, অর্থাৎ series-ই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Street light, বাসার বাতি, পাখা, socket: সব **parallel**।
   - Switch, fuse, ammeter: **series**।
   - Parallel-এ voltage একই, current যোগ হয়। Series-এ current একই, voltage ভাগ হয়।

   </blockquote>
   </details>

14. **একটি ঘরে ব্যবহৃত বৈদ্যুতিক যন্ত্রপাতি কিভাবে লাগানো থাকে?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 60 (ET: BUET)]*  
   a) শ্রেণী সংযোগে  
   b) শ্রেণী এবং সমান্তরাল উভয় সংযোগেই  
   c) সমান্তরাল সংযোগে  
   d) T-সংযোগে

   answer: c — সমান্তরাল সংযোগে  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) সমান্তরাল সংযোগে (parallel)।** এতে প্রতিটি যন্ত্র পুরো voltage পায় এবং আলাদাভাবে চালু-বন্ধ করা যায়।

   **আগে বেসিকটা বুঝি**

   - বাসায় বিদ্যুৎ আসে দুটি তারে: **live** (যেটিতে voltage আছে) আর **neutral** (ফেরার তার)।
   - **সমান্তরাল** বা parallel সংযোগ: প্রতিটি যন্ত্রের এক মাথা live-এ, আরেক মাথা neutral-এ।
   - **শ্রেণী** বা series সংযোগ: যন্ত্রগুলো একটির পেছনে আরেকটি, পুরো current একই পথে।

   **এবার প্রশ্নটা সমাধান করি**

   নিজের বাসার কথা ভাবুন:

   - ধাপ ১: পাখা বন্ধ করলে কি বাতি নিভে যায়? না। Series হলে নিভে যেত।
   - ধাপ ২: বাতি, fridge, TV সব 220 V-এ চলার জন্য বানানো। Parallel-এ সবাই এই পুরো voltage পায়।
   - ধাপ ৩: যার যত current দরকার, সে ততটাই নেয়। 220 V-এ 40 W বাতি নেয় প্রায় 0.18 A, 1100 W ইস্ত্রি নেয় 5 A। Series-এ সবার current সমান হয়ে যেত, তাই এটি সম্ভব হতো না।

   তিনটি কারণেই সংযোগটি **parallel**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শ্রেণী সংযোগে voltage ভাগ হয়ে যেত, আর একটি বন্ধ করলে সব বন্ধ হতো।
   - (b) যন্ত্রগুলো নিজেদের মাঝে series-এ থাকে না। শুধু switch আর fuse থাকে যন্ত্রের সঙ্গে series-এ।
   - (d) T-সংযোগ একটি circuit-এর আকৃতির নাম (T network), বাসার wiring-এর পদ্ধতি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Switch ও fuse বসে **live** তারে। তাহলে বন্ধ করলে যন্ত্রে আর voltage থাকে না, shock-এর ভয় কমে।
   - মূল লাইনের current = সব যন্ত্রের current-এর যোগফল। একসঙ্গে বেশি যন্ত্র চালালে তাই overload হয়।
   - বাংলাদেশের বাসায় single-phase voltage 230 V (বইয়ে 220 V-ও লেখা থাকে), 50 Hz।

   </blockquote>
   </details>

15. **কোন পরিবাহীর তারের ব্যাস দ্বিগুণ এবং দৈর্ঘ্য চারগুণ করা হলে উহার রোধ কত হবে?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 34 (ET: BUET)]*  
   (ক) অর্ধেক  
   (খ) দ্বিগুণ  
   (গ) চারগুণ  
   (ঘ) একই থাকবে  
   **Ans: গ**

   answer: ঘ — একই থাকবে  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) একই থাকবে।** তার চার গুণ লম্বা হওয়ায় রোধ যত বাড়ে, চার গুণ মোটা মুখ হওয়ায় ঠিক ততটাই কমে।

   **আগে বেসিকটা বুঝি**

   - **রোধ** বা resistance (R) মানে তারের ভিতর current চলায় বাধা।
   - তার **লম্বা** হলে (L) বেশি পথ পার হতে হয়, তাই রোধ বাড়ে।
   - তারের **মুখের ক্ষেত্রফল** (A) বড় হলে চলার জায়গা বেশি, তাই রোধ কমে।
   - তার কোন পদার্থের, তা ধরা হয় **resistivity** ρ দিয়ে। একই পদার্থে এটি বদলায় না।

   $$R = \rho \frac{L}{A}$$

   খেয়াল করার জায়গা: মুখটা গোল, তাই A = πd²/4। অর্থাৎ ব্যাস d-এর **বর্গ**।

   ![আগের তার ও নতুন তার: 4 গুণ লম্বা, area-ও 4 গুণ](images/electrical-and-electronics-wire-diameter-length-0040.svg)
   *নতুন তার 4 গুণ লম্বা, কিন্তু মুখের ক্ষেত্রফলও 4 গুণ।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ব্যাস দ্বিগুণ, তাই ক্ষেত্রফল 2 × 2 = 4 গুণ। নতুন ক্ষেত্রফল 4A।
   - ধাপ ২: দৈর্ঘ্য চার গুণ। নতুন দৈর্ঘ্য 4L।
   - ধাপ ৩: নতুন রোধ:

   $$R' = \rho \frac{4L}{4A} = \rho \frac{L}{A} = R$$

   উপরে-নিচে 4 কেটে গেল। রোধ **একই থাকবে**।

   প্রশ্নের নিচে ছাপা "Ans: গ" (চারগুণ) ভুল। হিসাবে উত্তর (ঘ)।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) অর্ধেক হতো দৈর্ঘ্য দ্বিগুণ আর ব্যাস দ্বিগুণ হলে (2 ÷ 4)।
   - (খ) দ্বিগুণ আসে ব্যাস দ্বিগুণে ক্ষেত্রফলও দ্বিগুণ ভাবলে (4 ÷ 2)। আসলে ক্ষেত্রফল 4 গুণ হয়।
   - (গ) চারগুণ আসে শুধু দৈর্ঘ্য ধরলে, ব্যাসের কথা ভুলে গেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ব্যাস (বা ব্যাসার্ধ) 2 গুণ হলে রোধ 4 ভাগের 1 ভাগ।
   - একই তার টেনে n গুণ লম্বা করলে রোধ **n²** গুণ, কারণ তখন তার সরুও হয়ে যায়।
   - তার সমান n টুকরা করলে প্রতি টুকরার রোধ R/n।
   - Resistivity-র একক Ω·m। দৈর্ঘ্য বা ক্ষেত্রফল বদলালে এটি বদলায় না।

   </blockquote>
   </details>

16. **A circuit has two different voltage sources that are connected in a series-opposing form. If the sources are rated at 6V and 9V, what is the total source voltage?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 927]*  
   (a) 3 V  
   (b) 16 V  
   (c) 7.5 V  
   (d) 8 V

   answer: a — 3 V  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 3 V।** দুটি source উল্টো দিকে ঠেলছে, তাই বড়টি থেকে ছোটটি বাদ যায়: 9 − 6 = 3।

   **আগে বেসিকটা বুঝি**

   - **Voltage source** মানে যা বিদ্যুৎকে ঠেলে, যেমন battery। এর দুটি মাথা: + আর −।
   - **Series** মানে source দুটি এক লাইনে, একটার পর একটা।
   - Series-এ দুইভাবে জোড়া যায়:
     - **Series-aiding**: একটির + গিয়ে আরেকটির −-এ লাগে। দুজনে একই দিকে ঠেলে।
     - **Series-opposing**: + এর মুখোমুখি +, অথবা − এর মুখোমুখি −। দুজনে উল্টো দিকে ঠেলে।

   ![বাঁয়ে aiding 15 V, ডানে opposing 3 V](images/electrical-and-electronics-series-aiding-opposing-0041.svg)
   *ডান পাশে দুই তীর মুখোমুখি, তাই voltage বিয়োগ হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   দড়ি টানাটানির মতো: একজন 9 জোরে, আরেকজন উল্টো দিকে 6 জোরে টানছে।

   - ধাপ ১: প্রশ্নে "opposing" লেখা, তাই বিয়োগ করতে হবে।
   - ধাপ ২: 9 V − 6 V = **3 V**
   - ধাপ ৩: current চলবে যে জিতেছে তার দিকে, অর্থাৎ 9 V source-এর দিকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 16 V কোনোভাবেই আসে না। যোগ করলেও হয় 15 V।
   - (c) 7.5 V হলো 6 আর 9-এর গড়। Series-এ গড় করার কোনো নিয়ম নেই।
   - (d) 8 V যোগ বা বিয়োগ কোনোটিতেই আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Aiding: যোগ। Opposing: বিয়োগ, আর দিক হয় বড়টির।
   - একই রকম battery series-এ: voltage বাড়ে, Ah একই থাকে।
   - একই রকম battery parallel-এ: voltage একই, Ah বাড়ে।
   - যন্ত্রে একটি battery উল্টো লাগালে সেটি opposing হয়ে যায়, তাই মোট voltage কমে।

   </blockquote>
   </details>

17. **একটি বাল্বে 60W-220V লেখা থাকলে তার রোধ কত ওহম?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. 16.36  
   B. 160.67  
   C. 280.36  
   D. 806.67

   answer: D — 806.67  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 806.67।** Voltage-এর বর্গকে power দিয়ে ভাগ করলে বাল্বের রোধ পাওয়া যায়: 220² ÷ 60।

   **আগে বেসিকটা বুঝি**

   বাল্বের গায়ে **60W-220V** লেখার মানে: 220 V line-এ লাগালে বাল্বটি সেকেন্ডে 60 J শক্তি খরচ করবে।

   - **Power** P = 60 W, শক্তি খরচের হার।
   - **Voltage** V = 220 V, বিদ্যুতের ঠেলার জোর।
   - **রোধ** বা resistance R হলো filament-এর বাধা, একক ohm (Ω)। এটাই চাই।

   **এবার প্রশ্নটা সমাধান করি**

   প্রথমে সূত্র মুখস্থ না করে দুই ধাপে করি:

   - ধাপ ১: P = V × I, তাই current I = 60 ÷ 220 = 0.2727 A
   - ধাপ ২: Ohm's law থেকে R = V ÷ I = 220 ÷ 0.2727 ≈ **806.67 Ω**

   এই দুই ধাপ একসঙ্গে লিখলে শর্টকাট সূত্র পাওয়া যায়:

   $$R = \frac{V^2}{P} = \frac{220 \times 220}{60} = \frac{48400}{60} = 806.67\ \Omega$$

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 16.36 আসে উল্টো বর্গ করলে: 60² ÷ 220। বর্গ হবে voltage-এর, power-এর নয়।
   - (B) 160.67 হতে হলে power লাগত প্রায় 301 W।
   - (C) 280.36 হতে হলে power লাগত প্রায় 173 W।

   **পরীক্ষার জন্য মনে রাখুন**

   - Rating থেকে: R = V²/P, I = P/V।
   - একই voltage-এ watt বেশি মানে রোধ **কম**। 100 W, 220 V বাল্বের রোধ 484 Ω।
   - দুটি বাল্ব **series**-এ: কম watt-এরটি (রোধ বেশি) বেশি উজ্জ্বল।
   - দুটি বাল্ব **parallel**-এ: বেশি watt-এরটি বেশি উজ্জ্বল।
   - এই 806.67 Ω জ্বলন্ত অবস্থার রোধ। ঠান্ডা filament-এর রোধ অনেক কম।

   </blockquote>
   </details>

18. **33 (ohm) resistor সার্কিটে 2amp তড়িৎপ্রবাহ চালিত হলে রেজিস্টারের ভোল্টেজ কত?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. 33 V  
   B. 66V  
   C. 80V  
   D. 132V

   answer: B — 66V  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) 66V।** Current আর resistance গুণ করলেই voltage: 2 × 33 = 66।

   **আগে বেসিকটা বুঝি**

   - **Current** (I) হলো বিদ্যুতের প্রবাহ, একক ampere বা amp। এখানে 2 A।
   - **Resistance** (R) হলো প্রবাহে বাধা, একক ohm। এখানে 33 Ω।
   - **Voltage** (V) হলো সেই বাধা ঠেলে current চালাতে যত জোর লাগে, একক volt।

   1 Ω বাধার ভিতর দিয়ে 1 A চালাতে 1 V লাগে। বাধা বা প্রবাহ যত গুণ বাড়বে, voltage-ও তত গুণ লাগবে। এটাই **Ohm's law**: V = I × R।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 33 Ω দিয়ে 1 A চালাতে লাগে 33 V।
   - ধাপ ২: এখানে চলছে 2 A, অর্থাৎ দ্বিগুণ।
   - ধাপ ৩: V = 2 × 33 = **66 V**

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 33 V হতো current 1 A হলে।
   - (C) 80 V হতে হলে current লাগত 80 ÷ 33 ≈ 2.42 A।
   - (D) 132 সংখ্যাটা power-এর: P = I²R = 2² × 33 = 132 **W**। তাড়াহুড়ায় এটিকে voltage ভাবা সাধারণ ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - V = IR, I = V/R, R = V/I।
   - Power: P = VI = 66 × 2 = 132 W।
   - Ohm's law খাটে যখন তাপমাত্রা একই থাকে।
   - Diode ও transistor Ohm's law মানে না, এরা non-linear।

   </blockquote>
   </details>

19. **বর্তনীতে তড়িৎ প্রবাহে সৃষ্টি করে কোনটি?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. প্রোটনের প্রবাহ  
   B. নিউট্রনের প্রবাহ  
   C. ইলেকট্রনের প্রবাহ  
   D. তাপের প্রবাহ

   answer: C — ইলেকট্রনের প্রবাহ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) ইলেকট্রনের প্রবাহ।** ধাতব তারের ভিতরে electron-ই নড়াচড়া করতে পারে, আর তাদের চলাই বিদ্যুৎ প্রবাহ।

   **আগে বেসিকটা বুঝি**

   সব পদার্থ **atom** দিয়ে তৈরি। একটি atom-এ তিন ধরনের কণা থাকে:

   | কণা | Charge | কোথায় থাকে | তারে চলতে পারে? |
   |---|---|---|---|
   | Proton | + | মাঝখানের nucleus-এ | না |
   | Neutron | নেই | nucleus-এ | না |
   | Electron | − | nucleus-এর বাইরে | বাইরের কিছু electron পারে |

   **Electric current** মানে charge-এর প্রবাহ। তাই current হতে হলে কণাটির charge থাকতে হবে, আবার তাকে চলতেও পারতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: তামার মতো ধাতুতে বাইরের electron-গুলো আলগা থাকে। এদের বলে **free electron**।
   - ধাপ ২: battery লাগালে এরা − মাথা থেকে + মাথার দিকে সরতে থাকে।
   - ধাপ ৩: এই সরে যাওয়াই current। তাই উত্তর electron-এর প্রবাহ।

   একটা মজার কথা: আগে ধরে নেওয়া হয়েছিল current যায় + থেকে −-এর দিকে। এই নিয়মটাই রয়ে গেছে, নাম **conventional current**। Electron আসলে চলে ঠিক উল্টো দিকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Proton-এর charge আছে, কিন্তু nucleus-এ আটকানো। তাই তারের ভিতর চলে না।
   - (B) Neutron-এর charge-ই নেই, তাই তার চলায় current হয় না।
   - (D) তাপ একটি শক্তি, charge নয়। Current চললে তাপ তৈরি হয়, তাপের প্রবাহ নিজে current নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - I = Q ÷ t, আর 1 A = সেকেন্ডে 1 C।
   - একটি electron-এর charge −1.602 × 10⁻¹⁹ C।
   - Current বহন করে: ধাতুতে electron, electrolyte-এ + ও − ion, semiconductor-এ electron ও hole।
   - Conventional current: + থেকে −। Electron: − থেকে +।

   </blockquote>
   </details>

20. **১০০ ওয়াটের একটি বৈদ্যুতিক বাতি প্রতিদিন ৭ ঘণ্টা জ্বললে ২০২০ সালের ফেব্রুয়ারী মাসে কত তড়িৎ শক্তি খরচ হবে?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. 20.3k Wh  
   B. 203k Wh  
   C. 21.3k Wh  
   D. 290k Wh

   answer: A — 20.3k Wh  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 20.3k Wh।** ফেব্রুয়ারি 2020 ছিল 29 দিনের; 29 দিনে 7 ঘণ্টা করে জ্বললে 100 W বাতি এতটাই খরচ করে।

   **আগে বেসিকটা বুঝি**

   - **Power** (watt, W) মানে কত জোরে বিদ্যুৎ খরচ হচ্ছে।
   - **Energy** মানে মোট কতটা খরচ হলো। হিসাব: energy = power × সময়।
   - 1 W-এর যন্ত্র 1 ঘণ্টা চললে খরচ 1 **watt-hour** (Wh)।
   - 1000 Wh = 1 **kWh**। বিদ্যুৎ বিলের 1 unit মানে এটাই।

   প্রশ্নের ফাঁদটা লুকানো আছে "2020 সালের ফেব্রুয়ারি"-তে। 2020 কি **leap year**? সাল 4 দিয়ে ভাগ গেলে leap year (শতাব্দীর সাল হলে 400 দিয়ে ভাগ যেতে হয়)। 2020 ÷ 4 = 505, ভাগ যায়। তাই ফেব্রুয়ারি **29 দিন**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এক দিনে খরচ = 100 W × 7 ঘণ্টা = 700 Wh
   - ধাপ ২: 29 দিনে খরচ = 700 × 29 = 20,300 Wh
   - ধাপ ৩: kWh বানাতে 1000 দিয়ে ভাগ: 20,300 ÷ 1000 = **20.3 kWh**

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 203 kWh দশ গুণ বেশি। দশমিক এক ঘর সরে গেলে এমন হয়।
   - (C) 21.3 kWh কোনো দিনের হিসাবেই মেলে না। 28 দিনে হয় 19.6, 30 দিনে 21.0 kWh।
   - (D) 290 kWh অনেক বেশি। এক মাস সারাক্ষণ জ্বললেও 100 × 24 × 29 = 69.6 kWh হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - kWh = (watt × ঘণ্টা × দিন) ÷ 1000।
   - 1 unit = 1 kWh = 3.6 × 10⁶ J।
   - বিল = unit সংখ্যা × প্রতি unit-এর দাম।
   - Leap year: 2000, 2020, 2024। Leap year নয়: 1900, 2100।

   </blockquote>
   </details>

21. **১০০ ওয়াট ও ২০০ ভোল্ট বিশিষ্ট একটি বাতির রোধ কত?** *[BPSC Senior Instructor (MEW) 2021 CMPCT 145 (ET: N/A)]*  
   (ক) ১০০ ওহম  
   (খ) ২০০ ওহম  
   (গ) ৪০০ ওহম  
   (ঘ) ৫০ ওহম

   answer: গ — ৪০০ ওহম  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) ৪০০ ওহম।** 200 V-এ বাতিটি 0.5 A current নেয়, আর 200 ÷ 0.5 = 400।

   **আগে বেসিকটা বুঝি**

   বাতির গায়ের লেখা দুটি কথা বলে:

   - **200 V** (voltage): এই voltage-এ লাগালে বাতি ঠিকমতো জ্বলবে।
   - **100 W** (power): তখন সেকেন্ডে 100 J শক্তি খরচ হবে।

   জানতে চাওয়া হয়েছে **রোধ** (resistance), মানে বাতির filament current-কে কতটা বাধা দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: power = voltage × current, তাই current = 100 ÷ 200 = 0.5 A
   - ধাপ ২: রোধ = voltage ÷ current = 200 ÷ 0.5 = **400 Ω**

   এক ধাপে করতে চাইলে:

   $$R = \frac{V^2}{P} = \frac{200 \times 200}{100} = 400\ \Omega$$

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) ১০০ সংখ্যাটা আসলে power, রোধ নয়। রোধ 100 Ω হলে power হতো 40000 ÷ 100 = 400 W।
   - (খ) ২০০ সংখ্যাটা voltage। রোধ 200 Ω হলে power হতো 200 W।
   - (ঘ) ৫০ আসে উল্টো বর্গ করলে: 100² ÷ 200 = 50। বর্গ হবে voltage-এর।

   **পরীক্ষার জন্য মনে রাখুন**

   - R = V²/P। বর্গ সব সময় V-এর।
   - রোধ একই থাকলে voltage অর্ধেক হলে power চার ভাগের এক ভাগ। এই বাতি 100 V-এ লাগালে মোটামুটি 100² ÷ 400 = 25 W নেবে।
   - একই voltage-এ বেশি watt মানে কম রোধ।
   - Filament গরম হলে রোধ বাড়ে; 400 Ω হলো জ্বলন্ত অবস্থার মান।

   </blockquote>
   </details>

22. **A wire resistance is 12 ohms. If it is divided into two parts and the parts are then connected in a parallel combination what will be resistance?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 202 (ET: IBA)]*  
   A. 3 ohm  
   B. 6 ohm  
   C. 12 ohm  
   D. 24 ohm

   answer: A — 3 ohm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 3 ohm।** তারটি সমান দুই ভাগ করলে প্রতি টুকরা 6 Ω, আর দুটি 6 Ω পাশাপাশি (parallel) জুড়লে হয় 3 Ω।

   **আগে বেসিকটা বুঝি**

   - **Resistance:** তার current-কে যে বাধা দেয়, একক ohm (Ω)।
   - **লম্বা তার, বেশি বাধা:** একই মোটা তারের দৈর্ঘ্য অর্ধেক হলে resistance-ও অর্ধেক হয়।
   - **Parallel:** দুই টুকরার দুই মাথা একসঙ্গে জোড়া। Current তখন দুটি পথ পায়, তাই মোট বাধা কমে যায়।

   প্রশ্নে "two parts" লেখা আছে, কিন্তু "equal" লেখা নেই। এমন প্রশ্নে সমান দুই ভাগই ধরা হয়।

   ![বাঁয়ে 12 ohm-এর একটি তার মাঝখানে কাটা, ডানে দুটি 6 ohm টুকরা parallel-এ জোড়া, মোট 3 ohm](images/electrical-and-electronics-wire-halves-parallel-0047.svg)
   *ডান পাশে দেখুন: current-এর জন্য এখন দুটি পথ, আর প্রতিটি পথও অর্ধেক লম্বা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতি টুকরার resistance = 12 ÷ 2 = 6 Ω
   - ধাপ ২: দুটি সমান পথ থাকায় মোট বাধা এক টুকরার অর্ধেক: 6 ÷ 2 = **3 Ω**

   সূত্র দিয়ে মিলিয়ে নিই:

   $$R = \frac{6 \times 6}{6 + 6} = \frac{36}{12} = 3\ \Omega$$

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 6 ohm শুধু এক টুকরার resistance। Parallel-এ জোড়ার ধাপটি বাদ পড়লে এটি আসে।
   - (C) 12 ohm হলো না কাটা তারের মান। দুই টুকরা series-এ (একটির পরে আরেকটি) জুড়লেও এটাই ফিরে আসত।
   - (D) 24 ohm হতে হলে বাধা বাড়তে হতো, অথচ parallel-এ জুড়লে বাধা কমে।

   **পরীক্ষার জন্য মনে রাখুন**

   - R মানের তার সমান n ভাগ করে সব টুকরা parallel-এ জুড়লে মোট = R/n²। এখানে 12/2² = 3 Ω।
   - n-টি সমান resistor parallel-এ থাকলে মোট = একটির মান ÷ n।
   - Parallel-এর মোট মান সব সময় সবচেয়ে ছোট resistor-টির চেয়েও কম।
   - তার টেনে n গুণ লম্বা করলে resistance হয় n² গুণ, কারণ তার লম্বা হওয়ার সঙ্গে সরুও হয়।

   </blockquote>
   </details>

23. **The concept of which Superposition theorem is based on-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) Reciprocity  
   (b) duality  
   (c) non-linearity  
   (d) linearity

   answer: d — linearity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) linearity।** আলাদা আলাদা source-এর ফল যোগ করে মোট ফল পাওয়া যায় শুধু linear circuit-এ।

   **আগে বেসিকটা বুঝি**

   **Source** মানে যা circuit-এ বিদ্যুৎ জোগায়, যেমন battery। একটি circuit-এ একাধিক source থাকলে হিসাব জটিল হয়। **Superposition theorem** তখন সহজ পথ দেখায়: একবারে একটি source চালু রাখুন, তার ফল বের করুন, শেষে সব ফল যোগ করুন।

   এই যোগ করা কখন বৈধ? যখন circuit **linear**। Linear মানে দুটি কথা:

   - Input দ্বিগুণ করলে output-ও ঠিক দ্বিগুণ হয়।
   - দুটি input একসঙ্গে দিলে output হয় আলাদা আলাদা output-এর যোগফল।

   Resistor এমনই: V = IR, তাই voltage দ্বিগুণ হলে current-ও দ্বিগুণ।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন একটি resistor-এ current আসছে দুটি battery থেকে।

   - ধাপ ১: শুধু প্রথম battery চালু রেখে পাওয়া গেল 2 A।
   - ধাপ ২: শুধু দ্বিতীয়টি চালু রেখে একই দিকে পাওয়া গেল 3 A।
   - ধাপ ৩: দুটি একসঙ্গে চালু থাকলে current = 2 + 3 = 5 A। উল্টো দিকে হলে বিয়োগ হতো।

   ধাপ ৩-এর যোগটি linear-এর দ্বিতীয় গুণটিই। তাই theorem-টির ভিত্তি **linearity**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Reciprocity আলাদা একটি theorem: source আর মাপার জায়গা অদলবদল করলেও একই ফল পাওয়া যায়।
   - (b) Duality মানে জোড়া ধারণা, যেমন voltage আর current, series আর parallel।
   - (c) Non-linearity থাকলে যোগের নিয়মটিই ভেঙে যায়। Diode-এর মতো non-linear অংশে superposition সরাসরি খাটে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Source বন্ধ করার নিয়ম: voltage source → **short circuit** (সোজা তার), current source → **open circuit** (পথ খোলা)।
   - বন্ধ করা যায় শুধু independent source। Dependent source (যার মান circuit-এর অন্য অংশের উপর নির্ভর করে) রেখে দিতে হয়।
   - Voltage ও current যোগ করা যায়, **power** সাধারণত যায় না। কারণ P = I²R-এ বর্গ আছে: 2 A আর 3 A-এর জন্য 2² + 3² = 13, কিন্তু 5² = 25।
   - Thevenin ও Norton theorem-ও linear circuit-এর জন্য।

   </blockquote>
   </details>

24. **A load is connected to a network. At the terminal to which the load is connected, R_{\text{th}}=10 and V_{\text{th}}=40\text{V}. The maximum possible power supplied to the load is-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 191 (ET: N/A)]*  
   (a) 160\text{ W}  
   (b) 80\text{ W}  
   (c) 40\text{ W}  
   (d) 1\text{ W}

   answer: c — 40\text{ W}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 40 W।** Load-এর resistance 10 Ω হলে সে সবচেয়ে বেশি power পায়, আর তখন power হয় 40 W।

   **আগে বেসিকটা বুঝি**

   - **Load:** যে যন্ত্রটি বিদ্যুৎ খরচ করে, যেমন বাতি। এর resistance ধরি RL।
   - **Thevenin equivalent:** বড় একটি linear network-কে দুই মাথা থেকে দেখলে একটি battery আর তার সঙ্গে series-এ একটি resistor-এর মতো মনে হয়। Battery-টির voltage **Vth** (এখানে 40 V), resistor-টি **Rth** (এখানে 10 Ω)।
   - **Maximum power transfer theorem:** load সবচেয়ে বেশি power পায় যখন **RL = Rth**।

   কেন সমান হতে হয়? RL বদলে দেখি:

   | RL | Current = 40 ÷ (10 + RL) | Load-এর power = I² × RL |
   |---|---|---|
   | 5 Ω | 2.67 A | 35.6 W |
   | **10 Ω** | **2 A** | **40 W** |
   | 20 Ω | 1.33 A | 35.6 W |

   RL কম হলে load ভাগে কম voltage পায়, বেশি হলে current কমে যায়। ঠিক মাঝে, 10 Ω-এ power সবচেয়ে বেশি।

   ![40 V source, series-এ Rth 10 ohm ও RL 10 ohm; current 2 A, load পায় 40 W](images/electrical-and-electronics-thevenin-max-power-0049.svg)
   *সবুজ load-টি দেখুন: সে পায় 40 W, আর সমান 40 W নষ্ট হয় Rth-এ।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: RL = Rth = 10 Ω
   - ধাপ ২: মোট resistance = 10 + 10 = 20 Ω
   - ধাপ ৩: current = 40 ÷ 20 = 2 A
   - ধাপ ৪: load-এর power = I²RL = 2² × 10 = **40 W**

   এক লাইনের সূত্র:

   $$P_{max} = \frac{V_{th}^2}{4R_{th}} = \frac{1600}{40} = 40\ \text{W}$$

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 160 W আসে সূত্রের 4 ভুলে গেলে: 1600 ÷ 10 = 160।
   - (b) 80 W হলো source-এর মোট power (40 × 2)। এর অর্ধেক Rth-এ নষ্ট হয়।
   - (d) 1 W এই মানগুলো থেকে আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - শর্ত: RL = Rth; সূত্র: Pmax = Vth²/(4Rth)।
   - তখন efficiency মাত্র **50%**। সবচেয়ে বেশি power আর সবচেয়ে বেশি efficiency এক কথা নয়।
   - তখন load-এর voltage = Vth-এর অর্ধেক, এখানে 20 V।
   - AC circuit-এ শর্ত হলো load impedance = source impedance-এর complex conjugate।

   </blockquote>
   </details>

25. **A power system is providing 200\text{ V ac at }25\text{ A}. The phase angle between current and voltage is 25^\circ. What is the power consumed by the system?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. 2113 w  
   b. 4531 w  
   c. 5517 w  
   d. 11831 w

   answer: b — 4531 w  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 4531 w।** AC-তে voltage × current-এর পুরোটা খরচ হয় না, খরচ হয় তার cos 25° অংশ।

   **আগে বেসিকটা বুঝি**

   AC-তে voltage আর current ঢেউয়ের মতো ওঠানামা করে। দুটি ঢেউ সব সময় একসঙ্গে ওঠে না, একটি একটু আগে বা পিছে থাকে। এই ফারাকটিই **phase angle** (φ), এখানে 25°।

   ফারাক থাকলে কিছু শক্তি source আর load-এর মধ্যে শুধু আসা-যাওয়া করে, কাজে লাগে না। তাই AC-তে তিন রকম power:

   | Power | কী বোঝায় | সূত্র | একক |
   |---|---|---|---|
   | Apparent (S) | voltage × current, উপর থেকে যা দেখা যায় | VI | VA |
   | Real (P) | যেটুকু সত্যিই খরচ হয় | VI cos φ | W |
   | Reactive (Q) | যেটুকু শুধু আসা-যাওয়া করে | VI sin φ | VAR |

   প্রশ্নে "power consumed" চাওয়া হয়েছে, অর্থাৎ **real power**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: apparent power = 200 × 25 = 5000 VA
   - ধাপ ২: cos 25° ≈ 0.9063
   - ধাপ ৩: real power = 5000 × 0.9063 ≈ 4531.5, অর্থাৎ **4531 W**

   Calculator না থাকলে আন্দাজ করুন: cos 30° ≈ 0.87, তাই cos 25° তার একটু বেশি। উত্তর হবে 4330 আর 5000-এর মাঝে, আর সেখানে আছে শুধু (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2113 আসে cos-এর জায়গায় sin 25° বসালে। সেটি reactive power, একক VAR।
   - (c) 5517 আসে cos 25° দিয়ে গুণ না করে ভাগ করলে।
   - (d) 11831 তো মোট 5000 VA-এর চেয়েও বেশি, যা অসম্ভব। Real power কখনো apparent power ছাড়ায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - cos φ-এর নাম **power factor** = P/S। মান 0 থেকে 1।
   - S² = P² + Q²; এটিই power triangle।
   - শুধু resistor থাকলে φ = 0°, power factor 1। শুধু inductor বা capacitor থাকলে φ = 90°, real power 0।
   - Balanced three-phase: P = √3 × V_L × I_L × cos φ (V_L, I_L হলো line voltage ও line current)।

   </blockquote>
   </details>

### Transistors, Op-Amps & Amplifier Circuits (23)

1. **What are the correct names of the three terminal connections over a Bipolar Junction Transistor?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 804]*  
   (a) Anode, Cathode, Gate  
   (b) Source, Drain, Gate  
   (c) Emitter, Base, Collector  
   (d) Positive, Negative, Neutral

   answer: c — Emitter, Base, Collector  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Emitter, Base, Collector।** BJT-র তিনটি স্তর থেকে বের হওয়া তিনটি পায়ের নাম এগুলোই।

   **আগে বেসিকটা বুঝি**

   **Terminal** মানে যন্ত্রের পা, যেখানে তার জোড়া হয়। **BJT** (Bipolar Junction Transistor) বানানো হয় semiconductor-এর তিনটি স্তর পাশাপাশি রেখে: N-P-N অথবা P-N-P। প্রতিটি স্তর থেকে একটি করে পা বের হয়।

   নামগুলো কাজ থেকেই এসেছে:

   - **Emitter** (E): emit মানে ছাড়া। এটি electron বা hole (বিদ্যুৎ বহনকারী কণা) ছাড়ে।
   - **Base** (B): মাঝের খুব পাতলা স্তর। এর ছোট current দিয়ে বড় current নিয়ন্ত্রণ করা হয়।
   - **Collector** (C): collect মানে জড়ো করা। Emitter-এর ছাড়া কণাগুলো এখানে এসে জমা হয়।

   Bipolar বলা হয়, কারণ electron আর hole দুই ধরনের কণাই এখানে কাজ করে।

   **মনে রাখার সহজ উপায়**

   পানির কলের মতো ভাবুন। Emitter হলো পানির উৎস, collector হলো যেখানে পানি পৌঁছায়, আর base হলো কলের হাতল। হাতল সামান্য ঘোরালেই অনেক পানি বাড়ে বা কমে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Anode, Cathode, Gate হলো **SCR**-এর তিন পা।
   - (b) Source, Drain, Gate হলো **FET** বা MOSFET-এর তিন পা। এখানেই বেশি গুলিয়ে যায়, কারণ এটিও transistor।
   - (d) Positive, Negative, Neutral বিদ্যুৎ সরবরাহের লাইনের নাম, transistor-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | যন্ত্র | পা | কী দিয়ে নিয়ন্ত্রণ |
   |---|---|---|
   | BJT | Emitter, Base, Collector | base current |
   | FET / MOSFET | Source, Gate, Drain | gate voltage |
   | SCR | Anode, Cathode, Gate | gate pulse |
   | Diode | Anode, Cathode | আলাদা নিয়ন্ত্রণ-পা নেই |

   - I_E = I_B + I_C, অর্থাৎ emitter current সবচেয়ে বড়।
   - Symbol-এ তীর থাকে emitter-এ: NPN হলে বাইরের দিকে, PNP হলে ভিতরের দিকে।

   </blockquote>
   </details>

2. **The relation between a, B in the transistor is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 851]*  
   (a) $\beta = \alpha/(1 + \alpha)$  
   (b) $\beta = 1 - \alpha$  
   (c) $\alpha = \beta^2$  
   (d) $\beta = a/(1 - \alpha)$

   answer: d — $\beta = a/(1 - \alpha)$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) $\beta = a/(1 - \alpha)$।** Transistor-এর তিন current-এর সম্পর্ক থেকেই এটি আসে। ছাপার ভুলে প্রশ্নে α-র জায়গায় "a" আর β-র জায়গায় "B" বসেছে।

   **আগে বেসিকটা বুঝি**

   Transistor-এ তিনটি current: emitter-এর I_E, base-এর I_B, collector-এর I_C। Emitter দিয়ে যত current যায়, তার সামান্য অংশ base দিয়ে আর বাকি প্রায় সবটা collector দিয়ে যায়। তাই I_E = I_B + I_C।

   এদের দুটি অনুপাতের দুটি নাম:

   - **α** (alpha) = I_C ÷ I_E। Collector পুরো emitter current পায় না, তাই মান 1-এর একটু কম, যেমন 0.98।
   - **β** (beta) = I_C ÷ I_B। Base current খুব ছোট, তাই মান বড়, যেমন 49 বা 100।

   **এবার প্রশ্নটা সমাধান করি**

   আগে সংখ্যা দিয়ে দেখি। ধরুন I_E = 100 mA আর α = 0.98।

   - ধাপ ১: I_C = 0.98 × 100 = 98 mA
   - ধাপ ২: I_B = 100 − 98 = 2 mA
   - ধাপ ৩: β = 98 ÷ 2 = 49

   এখন খেয়াল করুন: 98 হলো α-র অংশ, আর 2 হলো বাকি (1 − α)-র অংশ। তাই β = 0.98 ÷ 0.02, অর্থাৎ

   $$\beta = \frac{I_C}{I_E - I_C} = \frac{\alpha}{1-\alpha}$$

   (উপর-নিচ দুটিকেই I_E দিয়ে ভাগ করা হয়েছে।)

   **বাকি অপশনগুলো কেন ভুল**

   α = 0.98 বসিয়ে পরীক্ষা করি, আসতে হবে 49:

   - (a) 0.98 ÷ 1.98 ≈ 0.49। চিহ্নটি উল্টো। যোগ বসে উল্টো সূত্রে: α = β/(1 + β)।
   - (b) 1 − 0.98 = 0.02। এটি I_B ÷ I_E, β নয়।
   - (c) α = 49² = 2401 হতো, অথচ α 1-এর কম।

   **পরীক্ষার জন্য মনে রাখুন**

   - β = α/(1 − α) আর α = β/(1 + β)।
   - γ = I_E/I_B = β + 1 = 1/(1 − α)।
   - কোনটি কোন সংযোগের current gain: common base-এ α, common emitter-এ β, common collector-এ γ।
   - α সামান্য বাড়লেই β অনেক বাড়ে: α 0.98 হলে β 49, α 0.99 হলে β 99।

   </blockquote>
   </details>

3. **What gate voltage needs to be applied to Enhancement-type N-channel MOSFET?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 853]*  
   (a) + VDD  
   (b) −VDD  
   (c) 0  
   (d) None of the above

   answer: a — + VDD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) + VDD।** Gate-এ positive voltage দিলে electron টেনে এনে current চলার পথ তৈরি হয়।

   **আগে বেসিকটা বুঝি**

   **MOSFET** এক ধরনের transistor, অনেকটা voltage দিয়ে চালানো switch। এর তিনটি মূল পা:

   - **Source:** যেখান থেকে কণা বের হয়।
   - **Drain:** যেখানে কণা পৌঁছায়।
   - **Gate:** নিয়ন্ত্রণের পা। একটি পাতলা কাচের মতো স্তর (SiO₂) একে নিচের অংশ থেকে আলাদা রাখে।

   নামটি ভেঙে দেখি:

   - **Enhancement-type:** শুরুতে source আর drain-এর মাঝে কোনো পথ থাকে না। Gate-এ voltage দিয়ে পথ **তৈরি** করতে হয়। তাই gate-এ 0 V থাকলে এটি OFF।
   - **N-channel:** যে পথ (channel) তৈরি হবে, সেটি electron-এর। Electron-এর charge negative।

   **VDD** হলো circuit-এর positive supply voltage।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: পথ বানাতে gate-এর নিচে electron জড়ো করতে হবে।
   - ধাপ ২: Electron negative, তাকে টানতে লাগে **positive** voltage।
   - ধাপ ৩: Gate-source voltage একটি ন্যূনতম মান, **threshold voltage**, পার হলে channel তৈরি হয় আর current চলে। Gate-এ +VDD দিলে এই মান সাধারণত পার হয়ে যায়, MOSFET পুরো ON হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) −VDD electron-কে দূরে ঠেলে দেয়, তাই পথ তৈরি হয় না। Negative gate-source voltage লাগে P-channel enhancement MOSFET-এ।
   - (c) 0 V-এ enhancement MOSFET বন্ধই থাকে।
   - (d) (a) সঠিক, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | MOSFET | Gate-source 0 V হলে | কী করলে বদলায় |
   |---|---|---|
   | N-channel enhancement | OFF | positive দিলে ON |
   | P-channel enhancement | OFF | negative দিলে ON |
   | N-channel depletion | ON | যথেষ্ট negative দিলে OFF |

   - Enhancement = normally OFF, depletion = normally ON।
   - Gate insulated, তাই input impedance (ঢোকার পথে বাধা) খুব বেশি, gate current প্রায় শূন্য।
   - MOSFET voltage-controlled, BJT current-controlled।

   </blockquote>
   </details>

4. **What is the value of maximum efficiency of a transformer coupled class-A power amplifier?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 853]*  
   (a) 25%  
   (b) 30%  
   (c) 50%  
   (d) 78%

   answer: c — 50%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 50%।** Transformer দিয়ে load জুড়লে load-এ DC power নষ্ট হয় না, তাই class A-র সর্বোচ্চ efficiency 25% থেকে বেড়ে 50% হয়।

   **আগে বেসিকটা বুঝি**

   - **Power amplifier:** ছোট signal-কে এত শক্তিশালী করে যে তা speaker-এর মতো যন্ত্র চালাতে পারে।
   - **Efficiency:** supply থেকে নেওয়া DC power-এর কত ভাগ কাজের AC signal হয়ে load-এ পৌঁছায়। 50% মানে 10 W নিলে সর্বোচ্চ 5 W কাজে লাগে।
   - **Class A:** transistor পুরো ঢেউজুড়ে (360°) চালু থাকে। আওয়াজ বিকৃত হয় কম, কিন্তু signal না থাকলেও current চলতে থাকে, তাই অপচয় বেশি।
   - **Transformer coupled:** load সরাসরি না বসিয়ে transformer-এর মাধ্যমে জোড়া।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Load সরাসরি বসানো থাকলে (series-fed) স্থির DC current তার ভিতর দিয়েও যায় আর তাপ হয়ে নষ্ট হয়। সর্বোচ্চ efficiency তখন **25%**।
   - ধাপ ২: Transformer-এর তারের কুণ্ডলীতে DC-র জন্য বাধা প্রায় শূন্য। তাই ওই অপচয় আর থাকে না।
   - ধাপ ৩: একই supply-তে output voltage দ্বিগুণ পর্যন্ত দুলতে পারে। ফলে সর্বোচ্চ efficiency-ও দ্বিগুণ: 2 × 25% = **50%**।

   এটি আদর্শ হিসাব। বাস্তবে সাধারণত 40%-এর নিচে থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 25% হলো transformer **ছাড়া** (series-fed) class A-র সীমা। প্রশ্নের "transformer coupled" কথাটি না দেখলে এই ভুল হয়।
   - (b) 30% কোনো class-এর তাত্ত্বিক সর্বোচ্চ সীমা নয়।
   - (d) 78% হলো **class B**-র সীমা, π/4 ≈ 78.5%।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | Transistor কতক্ষণ চালু | সর্বোচ্চ efficiency |
   |---|---|---|
   | A (series-fed) | 360° | 25% |
   | A (transformer-coupled) | 360° | 50% |
   | B | 180° | 78.5% |
   | AB | 180° থেকে 360°-এর মাঝে | A ও B-র মাঝে |
   | C | 180°-এর কম | 78.5%-এর বেশি |

   - Transistor যত কম সময় চালু, efficiency তত বেশি, কিন্তু signal-এর বিকৃতিও বেশি।
   - Class B-তে crossover distortion হয়, class AB সেটি কমায়।

   </blockquote>
   </details>

5. **আদর্শ ভোল্টেজ উৎসের অভ্যন্তরীণ রোধ কত?** *[Rural Power Company Limited (RPCL) Sub-Assistant Engineer 25.04.2025 BTBX 48 (ET: BUET)]*
   ক. অসীম
   খ. অতি ক্ষুদ্র
   গ. শূন্য
   ঘ. অনেক বড়

   answer: গ — শূন্য  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) শূন্য।** ভিতরে কোনো রোধ না থাকলে ভিতরে কোনো voltage নষ্ট হয় না, তাই source সব সময় একই voltage দেয়।

   **আগে বেসিকটা বুঝি**

   **Voltage source** মানে যা voltage জোগায়, যেমন battery। বাস্তব battery-র ভিতরেও সামান্য রোধ থাকে। এর নাম **অভ্যন্তরীণ রোধ** (internal resistance), চিহ্ন r।

   Battery থেকে current (I) নিলে তার কিছু voltage এই r-এ খরচ হয়ে যায়। বাইরে পাওয়া যায় V = E − I × r, যেখানে E হলো battery-র নিজস্ব voltage।

   **আদর্শ** (ideal) voltage source হলো কল্পিত নিখুঁত source: যত current-ই নিন, তার voltage একটুও কমে না।

   **এবার প্রশ্নটা সমাধান করি**

   12 V-এর একটি source নিয়ে দেখি:

   | r | 1 A নিলে | 10 A নিলে |
   |---|---|---|
   | 0.5 Ω (বাস্তব) | 12 − 0.5 = 11.5 V | 12 − 5 = 7 V |
   | 0 Ω (আদর্শ) | 12 V | 12 V |

   - ধাপ ১: আদর্শ source-এর voltage স্থির থাকতে হবে।
   - ধাপ ২: সেজন্য I × r সব সময় 0 হতে হবে, current যতই হোক।
   - ধাপ ৩: এটি সম্ভব শুধু **r = 0** হলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) অসীম রোধ হলো আদর্শ **current source**-এর। প্রশ্নে voltage না current, সেটি খেয়াল করুন।
   - (খ) অতি ক্ষুদ্র রোধ থাকে ভালো **বাস্তব** voltage source-এ। "আদর্শ" মানে ঠিক শূন্য।
   - (ঘ) অনেক বড় রোধ হলে current নিলেই voltage অনেক কমে যেত।

   **পরীক্ষার জন্য মনে রাখুন**

   | আদর্শ source | অভ্যন্তরীণ রোধ | কী স্থির থাকে | বন্ধ করলে |
   |---|---|---|---|
   | Voltage source | 0 (series-এ) | voltage | short circuit |
   | Current source | অসীম (parallel-এ) | current | open circuit |

   - পুরোনো battery-র অভ্যন্তরীণ রোধ বেড়ে যায়, তাই বেশি current নিলে তার voltage বেশি নামে।

   </blockquote>
   </details>

6. **Which configuration of Bipolar Junction Transistor is known as voltage follower?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 55 (ET: N/A)]*  
   (ক) Common collector  
   (খ) Common base  
   (গ) Common emitter  
   (ঘ) None of them

   answer: ক — Common collector  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Common collector।** এখানে output voltage প্রায় হুবহু input voltage-কে অনুসরণ করে, তাই নাম voltage follower।

   **আগে বেসিকটা বুঝি**

   BJT transistor-এর তিন পা: emitter, base, collector। Amplifier বানাতে লাগে input-এর দুই মাথা আর output-এর দুই মাথা, মোট চারটি। পা আছে তিনটি, তাই একটি পা দুই দিকেই ভাগাভাগি হয়। যে পা ভাগাভাগি হয়, তার নামেই **configuration**-এর নাম।

   **Common collector**-এ signal ঢোকে base দিয়ে, বের হয় emitter দিয়ে।

   **Follower** মানে যে পিছে পিছে চলে: input যত ওঠে বা নামে, output-ও প্রায় ততটাই।

   **এবার প্রশ্নটা সমাধান করি**

   Silicon transistor চালু থাকলে emitter-এর voltage base-এর চেয়ে প্রায় 0.7 V কম থাকে, আর এই ফারাক প্রায় বদলায় না।

   | Base (input) | Emitter (output) |
   |---|---|
   | 3.0 V | 2.3 V |
   | 4.0 V | 3.3 V |
   | 5.0 V | 4.3 V |

   Input 1 V বাড়লে output-ও প্রায় 1 V বাড়ে। তাই voltage gain (output-এর পরিবর্তন ÷ input-এর পরিবর্তন) প্রায় 1। Output input-কে অনুসরণ করছে, তাই এটিই voltage follower।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Common base voltage অনেক বাড়ায়, অনুসরণ করে না।
   - (গ) Common emitter-ও voltage বাড়ায়, তার উপর output উল্টে দেয় (180° phase shift): input উঠলে output নামে।
   - (ঘ) Common collector সঠিক, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Configuration | Voltage gain | Current gain | Phase shift | Input / output impedance |
   |---|---|---|---|---|
   | Common base | বেশি | α, 1-এর কম | 0° | কম / বেশি |
   | Common emitter | বেশি | β, বেশি | 180° | মাঝারি / মাঝারি |
   | Common collector | প্রায় 1 | β + 1, বেশি | 0° | বেশি / কম |

   - আরেক নাম **emitter follower**, কারণ output আসে emitter থেকে।
   - ব্যবহার: **buffer**, অর্থাৎ দুর্বল source আর ভারী load-এর মাঝখানে বসে source-কে চাপমুক্ত রাখে।
   - FET-এ এর মতো circuit হলো source follower (common drain)।

   </blockquote>
   </details>

7. **নন-ইনভারটিং অপারেশনাল অ্যাম্প্লিফায়ারের ইনপুট রেজিস্টেন্স ১০ কিলো ওহম এবং ফিডব্যাক রেজিস্টেন্স ২০ কিলো ওহম হলে ক্লোজড-লুপ গেইন কত?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 34 (ET: BUET)]*  
   (ক) ১  
   (খ) ২  
   (গ) ৩  
   (ঘ) ৪  
   **Ans: গ**

   answer: গ — ৩  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) ৩।** Non-inverting amplifier-এর gain হলো দুই resistor-এর অনুপাত, তার সঙ্গে ১ যোগ: 20/10 + 1 = 3।

   **আগে বেসিকটা বুঝি**

   - **Op-amp** (operational amplifier): একটি chip, যা দুই input-এর voltage-এর পার্থক্যকে অনেক গুণ বড় করে। Input দুটি হলো **+** (non-inverting) আর **−** (inverting)।
   - **Non-inverting amplifier:** signal দেওয়া হয় + input-এ, তাই output উল্টে যায় না।
   - **Feedback resistor (Rf):** output-এর কিছু অংশ − input-এ ফিরিয়ে আনে। এখানে 20 kΩ।
   - **Input resistor (R1):** − input থেকে ground পর্যন্ত। এখানে 10 kΩ।
   - **Closed-loop gain:** feedback জোড়া অবস্থায় output voltage ÷ input voltage।

   ![Non-inverting op-amp: Vin + input-এ, Rf 20 kΩ output থেকে − input-এ, 10 kΩ − input থেকে ground-এ](images/electrical-and-electronics-non-inverting-gain-3-0057.svg)
   *নিচের দুই resistor দেখুন: output voltage এদের মধ্যে ভাগ হয়ে − input-এ ফেরে।*

   **এবার প্রশ্নটা সমাধান করি**

   Feedback থাকলে op-amp এমন output দেয় যাতে + আর − input-এর voltage প্রায় সমান থাকে। ধরুন Vin = 1 V।

   - ধাপ ১: + input 1 V, তাই − input-ও 1 V।
   - ধাপ ২: 10 kΩ-এর উপর 1 V আছে, তাই এর current = 1 ÷ 10 = 0.1 mA।
   - ধাপ ৩: Op-amp-এর input প্রায় কোনো current নেয় না, তাই একই 0.1 mA আসে 20 kΩ দিয়ে। এর উপর voltage = 0.1 × 20 = 2 V।
   - ধাপ ৪: Output = 1 + 2 = 3 V, অর্থাৎ gain = **3**।

   এটাই সূত্র:

   $$A = 1 + \frac{R_f}{R_1} = 1 + \frac{20}{10} = 3$$

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) ১ হতো Rf = 0 হলে, অর্থাৎ voltage follower-এ।
   - (খ) ২ আসে সূত্রের "১ +" ভুলে গেলে। ২০/১০ = ২ হলো **inverting** amplifier-এর gain-এর মান।
   - (ঘ) ৪ পেতে Rf হতে হতো 30 kΩ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Non-inverting: gain = 1 + Rf/R1, output একই দিকে, gain কখনো 1-এর কম নয়।
   - Inverting: gain = −Rf/R1, বিয়োগ চিহ্ন মানে output উল্টো (180°)।
   - + আর − input-এর voltage সমান হয়ে যাওয়ার নাম **virtual short**।

   </blockquote>
   </details>

8. **বাইপোলার জংশন ট্রানজিস্টরের-** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)]*  
   (ক) মাঝের লেয়ারটি সর্বদা N টাইপ  
   (খ) ইমিটার লেয়ার সবচেয়ে বেশি প্রশস্ত  
   (গ) বেস লেয়ারের ডোপিং ঘনত্ব সবচেয়ে বেশি  
   (ঘ) কালেক্টর লেয়ার সবচেয়ে বেশি প্রশস্ত

   answer: ঘ — কালেক্টর লেয়ার সবচেয়ে বেশি প্রশস্ত  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) কালেক্টর লেয়ার সবচেয়ে বেশি প্রশস্ত।** Collector-কে প্রায় সব কণা জড়ো করতে হয় আর সবচেয়ে বেশি তাপ সামলাতে হয়, তাই একে বড় রাখা হয়।

   **আগে বেসিকটা বুঝি**

   BJT transistor-এ তিনটি স্তর: **emitter** (কণা ছাড়ে), **base** (মাঝখানে বসে নিয়ন্ত্রণ করে), **collector** (কণা জড়ো করে)।

   **Doping** মানে বিশুদ্ধ semiconductor-এ অল্প অন্য পদার্থ মেশানো। বেশি মেশালে বিদ্যুৎ বহনকারী কণা বেশি হয়।

   ![NPN transistor-এর তিন স্তর: মাঝারি emitter, খুব পাতলা base, সবচেয়ে চওড়া collector; নিচে doping-এর পরিমাণ](images/electrical-and-electronics-bjt-layer-width-doping-0058.svg)
   *সবুজ collector-টি দেখুন: তিনটির মধ্যে সবচেয়ে চওড়া।*

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি স্তরের গঠন তার কাজ থেকে বোঝা যায়:

   - ধাপ ১: Emitter-কে অনেক কণা ছাড়তে হয়, তাই এর doping সবচেয়ে বেশি।
   - ধাপ ২: Base-এ কণা আটকে গেলে ক্ষতি, তাই এটি খুব পাতলা আর এর doping কম।
   - ধাপ ৩: Collector কণা জড়ো করে। Collector-base junction-এ voltage বেশি, current-ও বেশি, তাই তাপও বেশি। সেজন্য এটি **সবচেয়ে চওড়া**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) মাঝের স্তর N হয় শুধু **PNP**-তে। **NPN**-এ মাঝে থাকে P। "সর্বদা" শব্দটিই বাক্যটিকে ভুল করেছে।
   - (খ) Emitter প্রথম হয় doping-এ, চওড়ায় নয়।
   - (গ) Base-এর doping সবচেয়ে বেশি নয়, বইয়ের হিসাবে সবচেয়ে কম। বেশি হলো emitter-এর।

   **পরীক্ষার জন্য মনে রাখুন**

   | স্তর | Doping | প্রস্থ |
   |---|---|---|
   | Emitter | সবচেয়ে বেশি | মাঝারি |
   | Base | সবচেয়ে কম | সবচেয়ে পাতলা |
   | Collector | মাঝারি | সবচেয়ে চওড়া |

   - পরীক্ষার বইয়ে এই ছকটিই চলে। বাস্তবের অনেক transistor-এ collector-এর doping base-এর চেয়েও কম রাখা হয়, যাতে বেশি voltage সইতে পারে।
   - Emitter আর collector দুটিই একই ধরনের (N বা P) হলেও অদলবদল করলে gain অনেক কমে যায়।
   - I_E = I_B + I_C।

   </blockquote>
   </details>

9. **ইমিটার ফলোয়ার ব্যবহারের প্রধান উদ্দেশ্য কি?-** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)]*  
   **Ans:** কারেন্ট গেইন

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: কারেন্ট গেইন।** Emitter follower voltage বাড়ায় না, কিন্তু current অনেক গুণ বাড়ায়। তবে বেশির ভাগ বইয়ে এর প্রধান উদ্দেশ্য লেখা থাকে **impedance matching**; নিচে দুটির সম্পর্ক দেখুন।

   **আগে বেসিকটা বুঝি**

   - **Emitter follower:** BJT transistor-এর একটি সংযোগ, যেখানে signal ঢোকে base দিয়ে আর বের হয় emitter দিয়ে। আরেক নাম common collector।
   - **Current gain:** output current input current-এর কত গুণ।
   - **Impedance:** AC current-এর পথে মোট বাধা।
   - **Load:** যে যন্ত্রকে চালাতে হবে, যেমন ছোট speaker।

   Emitter-এর voltage base-এর সঙ্গে সঙ্গে ওঠে-নামে। তাই voltage gain প্রায় 1। কিন্তু emitter current হলো base current-এর (β + 1) গুণ, যেখানে β হলো transistor-এর current বাড়ানোর ক্ষমতা।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন একটি দুর্বল sensor সর্বোচ্চ 0.1 mA দিতে পারে, অথচ load-এর লাগে 10 mA।

   - ধাপ ১: সরাসরি জুড়লে sensor পারবে না, তার voltage পড়ে যাবে।
   - ধাপ ২: মাঝখানে β = 99-এর একটি emitter follower বসাই।
   - ধাপ ৩: Sensor দেয় মাত্র 0.1 mA, load পায় 0.1 × (99 + 1) = 10 mA। Voltage প্রায় একই থাকে।

   এই কাজকে দুইভাবে বলা যায়:

   - Current-এর দিক থেকে দেখলে: **current gain**। ছাপা উত্তর এটিই।
   - বাধার দিক থেকে দেখলে: input impedance খুব বেশি, output impedance খুব কম। এটিই **impedance matching** বা **buffer**-এর কাজ।

   তাই অপশনে "impedance matching" বা "buffer" থাকলে সেটিকেই প্রধান উদ্দেশ্য ধরুন।

   **পরীক্ষার জন্য মনে রাখুন**

   - Emitter follower = common collector = voltage follower।
   - Voltage gain প্রায় 1 (একটু কম), current gain = β + 1, phase shift 0°।
   - Input impedance বেশি, output impedance কম।
   - "Voltage gain বাড়াতে ব্যবহৃত হয়" এমন অপশন থাকলে সেটি ভুল।
   - সাধারণ amplifier হিসেবে বেশি চলে common emitter; সেখানে voltage ও current দুটিই বাড়ে।

   </blockquote>
   </details>

10. **ট্রানজিস্টরের সার্কিট সঠিকভাবে বায়াসিং করা না হলে-** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)]*  
   **Ans:** আউটপুট সিগন্যাল বিকৃত হতে পারে

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: the output signal can be distorted.** Wrong biasing places the operating point near cut-off or saturation, so part of the signal gets clipped.

   *Biasing* means applying fixed DC voltages to a transistor so that it sits at a steady working point before any signal arrives. This working point is called the **Q-point** (quiescent point). It is written as $(V_{CE}, I_C)$ and lies on the **DC load line**.

   For a transistor to work as a linear amplifier, the Q-point must be in the **active region**, ideally near the middle of the load line. Then the AC input signal can swing the current up and down equally without leaving the active region.

   If the bias is wrong:

   - **Q-point too close to cut-off:** on one half of the input cycle, the transistor turns fully OFF. That part of the output wave is cut flat.
   - **Q-point too close to saturation:** on the other half, the transistor turns fully ON. That part is cut flat too.

   In both cases the output is no longer a faithful, enlarged copy of the input. This change in shape is called **distortion** (clipping).

   **Remember for the exam**

   | Region | B-E junction | B-C junction | Use |
   |---|---|---|---|
   | Active | forward | reverse | amplifier |
   | Saturation | forward | forward | switch ON |
   | Cut-off | reverse | reverse | switch OFF |

   - Best Q-point for a class A amplifier: the **middle of the DC load line**.
   - Voltage divider bias is the most stable common biasing method.
   - **Thermal runaway**: rising temperature raises collector current, which heats the transistor more; good bias design prevents it.

   </blockquote>
   </details>

11. **Which of the following amplifier is used in a digital to analog coverter circuit?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 48 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) Non-inverting amplifier  
   (খ) Summer circuit  
   (গ) Voltage follower circuit  
   (ঘ) Difference amplifier circuit

   answer: খ — Summer circuit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Summer circuit.** A DAC (Digital-to-Analog Converter) adds the weighted value of each input bit. The op-amp circuit that adds several inputs is the summing amplifier (summer).

   A digital number like 1011 means $1\times8 + 0\times4 + 1\times2 + 1\times1$. To turn it into a voltage, a DAC gives each bit a "weight" (a power of 2) and then **adds** all the weighted parts.

   In a **binary-weighted resistor DAC**, each bit drives a resistor connected to the inverting input of an op-amp. The resistors are $R$, $2R$, $4R$, $8R$… so the most significant bit sends the largest current. The op-amp with a feedback resistor $R_f$ adds these currents and gives:

   $$V_{out} = -R_f\left(\frac{V_1}{R_1} + \frac{V_2}{R_2} + \dots\right)$$

   That is exactly the formula of an **inverting summing amplifier**. The R-2R ladder DAC also feeds a summing point at the op-amp.

   Why the others are wrong:

   - **Non-inverting amplifier:** amplifies one input; it does not add several inputs.
   - **Voltage follower:** gain of 1, used only as a buffer.
   - **Difference amplifier:** gives the difference of two inputs, not a weighted sum of many.

   **Remember for the exam**

   | Op-amp circuit | Output |
   |---|---|
   | Inverting amplifier | $-\frac{R_f}{R_{in}}V_{in}$ |
   | Non-inverting amplifier | $(1+\frac{R_f}{R_1})V_{in}$ |
   | Voltage follower | $V_{in}$ (gain 1) |
   | Summing amplifier | weighted sum of inputs → used in DAC, audio mixer |
   | Difference amplifier | $V_2 - V_1$ (scaled) |
   | Integrator | ramp from step; triangle from square |
   | Differentiator | spikes from square wave |

   - Two DAC types: **binary-weighted resistor** (needs many resistor values) and **R-2R ladder** (needs only two values, more practical).

   </blockquote>
   </details>

12. **When a step signal input is applying to an-amp integrator, the output will be-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) A ramp  
   (খ) A sinusoidal wave  
   (গ) A Rectangular Wave  
   (ঘ) A triangular wave with bc bias

   answer: ক — A ramp  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) A ramp.** An op-amp integrator gives an output that is the time integral of the input. The integral of a constant (step) voltage is a straight line that grows with time — a ramp.

   An **op-amp integrator** is an inverting amplifier in which the feedback resistor is replaced by a capacitor $C_F$. Its output is:

   $$V_{out} = -\frac{1}{R_1 C_F}\int_0^t V_{in}\,dt$$

   A **step input** means the input jumps suddenly to a fixed value $V$ and stays there. A constant current $V/R_1$ then flows into the capacitor. A capacitor charged by a constant current has a voltage that rises at a constant rate. So:

   $$V_{out} = -\frac{V}{R_1 C_F}\,t$$

   This is a straight line with slope $-V/(R_1C_F)$ — a **ramp** (negative-going, because the circuit inverts). In a real circuit the ramp keeps going until the op-amp hits its supply limit (saturation).

   ![Op-amp integrator: input through resistor R1 to the inverting input, capacitor CF from output back to the inverting input, non-inverting input grounded](images/electrical-and-electronics-op-amp-integrator-circuit.png)
   *Figure: Op-amp integrator circuit. Source: Wikimedia Commons.*

   Why the others are wrong:

   - **Sinusoidal wave:** you get a sine (cosine) out only when you put a sine in.
   - **Rectangular wave:** integrating never produces sudden jumps.
   - **Triangular wave:** this comes from a **square wave** input, not a single step.

   **Remember for the exam**

   | Input | Integrator output | Differentiator output |
   |---|---|---|
   | Step (DC) | ramp | spike (impulse) |
   | Square wave | triangular wave | spikes |
   | Sine wave | cosine (90° shifted) | cosine (90° shifted) |
   | Ramp | parabola | step |

   - A practical integrator puts a large resistor in parallel with $C_F$ to stop DC drift.
   - An integrator acts like a **low-pass filter**; a differentiator acts like a **high-pass filter**.

   </blockquote>
   </details>

13. **Generally, the gain of a transistor amplifier falls at high frequency due to the** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) Internal capacitance of the device  
   (খ) coupling capacitor at the input  
   (গ) Skin effect  
   (ঘ) coupling capacitor at the output

   answer: ক — Internal capacitance of the device  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Internal capacitance of the device.** At high frequency, the tiny junction capacitances inside the transistor pass the signal away, so gain falls.

   Every BJT has small built-in capacitances across its junctions: between base and emitter ($C_{be}$) and between base and collector ($C_{bc}$). They are only a few picofarads. The reactance of a capacitor is $X_C = \frac{1}{2\pi fC}$, so at low frequency these capacitors act like open circuits and do nothing.

   As frequency rises, $X_C$ becomes small. These capacitors start to behave like short paths that send part of the signal to ground instead of into the transistor. The base-collector capacitance is made even worse by the **Miller effect**: in an inverting amplifier, it appears at the input multiplied by $(1 + A_v)$, where $A_v$ is the voltage gain. This big input capacitance and the source resistance form a low-pass RC filter, so gain rolls off.

   Why the others are wrong:

   - **Coupling capacitor at input/output:** these are large external capacitors. They cause gain to fall at **low** frequency, not high frequency.
   - **Skin effect:** current crowding to a conductor's surface; it matters for wires at very high RF, not for amplifier gain roll-off.

   **Remember for the exam**

   | Frequency range | What reduces gain |
   |---|---|
   | Low frequency | coupling and bypass (emitter) capacitors |
   | Mid band | nothing — gain is flat (capacitors ignored) |
   | High frequency | internal junction capacitances + stray wiring capacitance, Miller effect |

   - **Bandwidth** = upper cut-off frequency − lower cut-off frequency (the −3 dB points).
   - Miller capacitance: $C_M = C_{bc}(1 + A_v)$.

   </blockquote>
   </details>

14. **জংশন ফিল্ড ইফেক্ট ট্রানজিস্টর-** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)]*  
   **Ans:** কারেন্ট নিয়ন্ত্রিত

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: voltage controlled.** In a JFET (Junction Field Effect Transistor), the voltage between gate and source ($V_{GS}$) controls the drain current. The gate draws almost no current.

   A JFET has a *channel* (a narrow path of n-type or p-type semiconductor) between the **source** and the **drain**. The **gate** forms a p-n junction with this channel. In normal use, this gate junction is kept **reverse biased**. A reverse-biased junction lets almost no current through, so the gate current is nearly zero.

   When you make $V_{GS}$ more negative (for an n-channel JFET), the *depletion region* (a zone with no free charge carriers) grows into the channel. The channel becomes narrower, so less drain current flows. So a **voltage** controls the current. That is why a JFET is called a voltage-controlled device.

   The printed key "current controlled" is wrong. "Current controlled" describes the BJT, where a small base current controls a larger collector current.

   **Remember for the exam**

   | Device | Controlled by | Input impedance |
   |---|---|---|
   | BJT | base current ($I_B$) | low to medium |
   | JFET | gate-source voltage ($V_{GS}$) | very high (reverse-biased gate) |
   | MOSFET | gate-source voltage ($V_{GS}$) | extremely high (insulated gate) |

   - JFET is a **unipolar** device: only one type of carrier (electrons in n-channel) carries current. BJT is **bipolar**.
   - The $V_{GS}$ at which drain current becomes zero is called the **pinch-off voltage** ($V_P$) or cut-off voltage.
   - $I_{DSS}$ is the maximum drain current, when $V_{GS} = 0$.
   - A JFET is a **depletion-mode** device: it is ON at $V_{GS} = 0$.

   </blockquote>
   </details>

15. **n-p-n ট্রানজিস্টরে 'P' অংশটি কী?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. নিঃসরক  
   B. সংগ্রাহক  
   C. ভিত্তি  
   D. বিাবর্ধক

   answer: C — ভিত্তি  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C (base).** In an n-p-n transistor, the thin middle p-layer is the base.

   A BJT (Bipolar Junction Transistor) is made of three doped semiconductor layers. In an **n-p-n** transistor, a thin p-type layer sits between two n-type layers:

   - **Emitter** (option A) — one outer n-layer. It is heavily doped and emits charge carriers (electrons in npn).
   - **Base** (option C) — the middle p-layer. It is very thin and lightly doped, so most electrons pass through it.
   - **Collector** (option B) — the other outer n-layer. It is moderately doped and the largest region, because it must collect carriers and get rid of heat.

   So the "P" part of n-p-n is the **base**. In a p-n-p transistor it is the opposite: the middle n-layer is the base.

   ![NPN transistor structure: n-type emitter, thin p-type base in the middle, n-type collector, with its circuit symbol](images/electrical-and-electronics-npn-bjt-structure.svg)
   *Figure: NPN BJT structure and symbol. Source: Wikimedia Commons.*

   Option D (amplifier) is a use of the transistor, not one of its regions.

   **Remember for the exam**

   | Region | Doping | Width |
   |---|---|---|
   | Emitter | heaviest | medium |
   | Base | lightest | thinnest |
   | Collector | moderate | widest |

   - In the symbol, the **arrow is on the emitter**. NPN: arrow points **out** ("Not Pointing iN"). PNP: arrow points **in**.
   - In npn, the main carriers are **electrons**; in pnp, **holes**.
   - $I_E = I_B + I_C$.

   </blockquote>
   </details>

16. **Active region এ BJT এর base-emitter and base collector কোন bias এ থাকে?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Forward - Reverse  
   b) Reverse - Forward  
   c) Forward -Forward  
   d) Reverse -Reverse

   answer: a — Forward - Reverse  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Forward - Reverse.** In the active region, the base-emitter junction is forward biased and the base-collector junction is reverse biased.

   A BJT has two p-n junctions. *Forward bias* means the junction is pushed to conduct; *reverse bias* means it is pushed to block. Which way each junction is biased decides the transistor's operating region.

   In the **active region**:

   - The **base-emitter (B-E)** junction is **forward biased** (about 0.7 V for silicon). So the emitter sends many carriers into the base.
   - The **base-collector (B-C)** junction is **reverse biased**. Its strong electric field sweeps those carriers across into the collector.

   Because the base is thin, most carriers reach the collector. Then the collector current is $I_C = \beta I_B$ — a small base current controls a big collector current. That is why the active region is used for **amplification**.

   Why the others are wrong:

   - **Reverse - Forward:** this is the *reverse active* (inverse) mode; gain is very poor.
   - **Forward - Forward:** both junctions conduct — **saturation**, transistor fully ON (closed switch).
   - **Reverse - Reverse:** both junctions block — **cut-off**, transistor OFF (open switch).

   **Remember for the exam**

   | Mode | B-E | B-C | Use |
   |---|---|---|---|
   | Active | Forward | Reverse | amplifier |
   | Saturation | Forward | Forward | switch ON |
   | Cut-off | Reverse | Reverse | switch OFF |
   | Reverse active | Reverse | Forward | rarely used |

   - In a digital switch, a transistor moves between **cut-off** and **saturation**.
   - In saturation, $V_{CE(sat)} \approx 0.2$ V.

   </blockquote>
   </details>

17. **For an n-channel enhancement type MOSFET, if the source is connected at a higher potential than that of the bulk (i.e. V_{SB} > 0), the threshold voltage V_T of the MOSFET will-** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Remain unchanged  
   b) decrease  
   c) Change polarity  
   d) increase

   answer: d — increase  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) increase.** When the source is at a higher potential than the body ($V_{SB} > 0$), the threshold voltage of an n-channel MOSFET goes up. This is called the **body effect**.

   The **threshold voltage** ($V_T$) is the minimum gate-source voltage needed to form a conducting channel between source and drain. The **body** (also called the bulk or substrate) is the p-type base on which an n-channel MOSFET is built. It acts like a second, "back" gate.

   If $V_{SB} > 0$, the source-body p-n junction becomes more **reverse biased**. The *depletion region* (a layer with no free carriers, only fixed negative charge) under the channel gets wider. This extra negative charge must be balanced by the gate before a channel can form, so the gate needs a larger voltage. The threshold voltage therefore increases:

   $$V_T = V_{T0} + \gamma\left(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F}\right)$$

   Here $V_{T0}$ is the threshold at $V_{SB} = 0$, $\gamma$ is the body-effect coefficient (positive), and $\phi_F$ is the Fermi potential. With $V_{SB} > 0$, the bracket is positive, so $V_T > V_{T0}$.

   Why the others are wrong:

   - **Remain unchanged:** true only when source and body are tied together ($V_{SB} = 0$).
   - **Decrease / change polarity:** a reverse-biased body never lowers $V_T$ of an nMOS this way, and it does not flip its sign.

   **Remember for the exam**

   - Body effect = change of $V_T$ due to $V_{SB}$. It is also called the **substrate bias effect** or back-gate effect.
   - $\gamma$ grows with substrate doping ($N_A$) and oxide thickness ($t_{ox}$).
   - In stacked transistors of a CMOS gate, upper transistors suffer body effect and switch more slowly.
   - An enhancement MOSFET is OFF at $V_{GS} = 0$; a depletion MOSFET is ON at $V_{GS} = 0$.

   </blockquote>
   </details>

18. **Op-amp এর ক্ষেত্রে কোনটি সত্য?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Large input impedance  
   b) Large output impedance  
   c) Small input impedance  
   d) All of these

   answer: a — Large input impedance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Large input impedance.** An op-amp has a very large (ideally infinite) input impedance, so its inputs draw almost no current.

   An **op-amp** (operational amplifier) is a high-gain differential amplifier. It amplifies the difference between its two inputs: the non-inverting input (+) and the inverting input (−).

   *Input impedance* is how much the input opposes current. A large input impedance means the op-amp barely loads the circuit feeding it. Real op-amps have input impedance of about 1 MΩ (BJT input) to over $10^{12}$ Ω (FET input). Ideally it is infinite.

   *Output impedance* is the internal resistance seen at the output. An op-amp's output impedance is **small** (ideally zero), so the output voltage does not drop when a load is connected.

   Why the others are wrong:

   - **b) Large output impedance:** false — output impedance is small, ideally zero.
   - **c) Small input impedance:** false — input impedance is large.
   - **d) All of these:** b and c are false, and a and c contradict each other.

   **Remember for the exam — ideal op-amp**

   | Property | Ideal value |
   |---|---|
   | Open-loop voltage gain | infinite |
   | Input impedance | infinite |
   | Output impedance | zero |
   | Bandwidth | infinite |
   | CMRR | infinite |
   | Slew rate | infinite |
   | Offset voltage | zero |

   - **Virtual short**: with negative feedback, $V_+ \approx V_-$.
   - Input current is about zero because input impedance is infinite.
   - The popular IC **741** is a general-purpose op-amp.

   </blockquote>
   </details>

19. **With zero volts on both inputs, what is the ideal output of an Operational Amplifier?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1002]*  
   a) Equal to Zero  
   b) Same as positive input voltage  
   c) None of the above  
   d) Same as negative input voltage

   answer: a — Equal to Zero  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Equal to Zero.** An ideal op-amp amplifies only the difference between its two inputs. With 0 V on both, the difference is zero, so the output is zero.

   An op-amp's output follows this rule:

   $$V_{out} = A_{OL}\,(V_+ - V_-)$$

   where $A_{OL}$ is the open-loop gain, $V_+$ is the non-inverting input and $V_-$ is the inverting input. If $V_+ = V_- = 0$ V, then $V_+ - V_- = 0$, and $A_{OL} \times 0 = 0$. So the ideal output is **0 V**, no matter how big the gain is.

   In a **real** op-amp, a tiny output may still appear because the two input transistors are not perfectly matched. This is called **offset**. The *input offset voltage* is the small voltage you must apply between the inputs to bring the output back to zero. An ideal op-amp has zero offset.

   Why the others are wrong:

   - **b) and d) Same as positive / negative input voltage:** the output depends on the difference, not on one input alone.
   - **c) None of the above:** wrong because a) is correct.

   **Remember for the exam**

   - Same signal on both inputs = **common-mode signal**. An ideal op-amp rejects it fully.
   - **CMRR** (Common-Mode Rejection Ratio) = differential gain ÷ common-mode gain; ideally infinite.
   - **Input offset voltage**: ideally 0; for the 741 it is a few millivolts.
   - **Slew rate**: maximum rate of change of output voltage (V/µs); 741 ≈ 0.5 V/µs.
   - **Comparator**: open-loop op-amp; output swings to + or − saturation depending on which input is larger.

   </blockquote>
   </details>

20. **In common base circuit of a transistor, current amplification factor is 0.95. Calculate the emitter current if base current is 0.2mA.** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 202 (ET: IBA)]*  
   A. 2mA  
   B. 4mA  
   C. 6mA  
   D. 8mA

   answer: B — 4mA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B. 4mA.** Using $I_B = I_E(1 - \alpha)$ with $\alpha = 0.95$ and $I_B = 0.2$ mA gives $I_E = 4$ mA.

   In the **common base** connection, the current amplification factor is **α (alpha)**:

   $$\alpha = \frac{I_C}{I_E}$$

   It is always a little less than 1, because a small part of the emitter current leaves through the base.

   The three currents are related by Kirchhoff's current law:

   $$I_E = I_B + I_C$$

   **Step 1:** Write $I_C$ in terms of $I_E$: $I_C = \alpha I_E = 0.95\,I_E$.

   **Step 2:** Put it in the current law: $I_B = I_E - I_C = I_E - 0.95\,I_E = 0.05\,I_E$.

   **Step 3:** Solve: $I_E = \dfrac{I_B}{0.05} = \dfrac{0.2\text{ mA}}{0.05} = 4\text{ mA}$.

   **Check:** $I_C = 0.95 \times 4 = 3.8$ mA, and $3.8 + 0.2 = 4$ mA. Correct.

   Why the others are wrong: 2 mA, 6 mA and 8 mA do not satisfy $I_B = 0.05\,I_E$ (they would give $I_B$ = 0.1, 0.3 and 0.4 mA).

   **Remember for the exam**

   | Quantity | Formula | Typical value |
   |---|---|---|
   | α (common base gain) | $I_C / I_E$ | 0.95 – 0.995 |
   | β (common emitter gain) | $I_C / I_B$ | 20 – 500 |
   | γ (common collector gain) | $I_E / I_B = \beta + 1$ | 21 – 501 |
   | α from β | $\alpha = \frac{\beta}{1+\beta}$ | |
   | β from α | $\beta = \frac{\alpha}{1-\alpha}$ | |

   - Here $\beta = \frac{0.95}{0.05} = 19$, and $I_C = \beta I_B = 19 \times 0.2 = 3.8$ mA — the same answer.

   </blockquote>
   </details>

21. **The common collector amplifier is also known as ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Collector follower  
   b. Base follower  
   c. Emitter follower  
   d. Integrator

   answer: c — Emitter follower  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Emitter follower.** In a common collector amplifier, the output is taken from the emitter, and the emitter voltage "follows" the input base voltage. So it is called an emitter follower.

   In the **common collector (CC)** configuration, the collector is connected to the supply (AC ground), the input goes into the **base**, and the output is taken across a resistor at the **emitter**.

   The emitter voltage is always about 0.7 V (for silicon) below the base voltage. When the base voltage goes up by 1 V, the emitter goes up by almost 1 V too. So the output copies (follows) the input, with:

   - voltage gain ≈ 1 (slightly less),
   - no phase inversion (0° phase shift),
   - high current gain ($\beta + 1$),
   - very high input impedance and very low output impedance.

   Because of these impedances it is widely used as a **buffer** for impedance matching. The same circuit built with an op-amp is called a **voltage follower**.

   Why the others are wrong:

   - **Collector follower / Base follower:** not standard names; the output is not taken from the collector or the base.
   - **Integrator:** an op-amp circuit with a capacitor in feedback; it is not a transistor configuration.

   **Remember for the exam**

   | Configuration | Common terminal | Input | Output | Other name |
   |---|---|---|---|---|
   | Common Emitter | emitter | base | collector | — |
   | Common Base | base | emitter | collector | — |
   | Common Collector | collector | base | emitter | emitter follower |

   - FET equivalent of the emitter follower: **source follower** (common drain).
   - Op-amp equivalent: **voltage follower** (unity-gain buffer).

   </blockquote>
   </details>

22. **Negative feedback in an amplifier ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Reduces the gain  
   b. Increases the gain  
   c. Is harmful  
   d. Converts the amplifier into an oscillator

   answer: a — Reduces the gain  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Reduces the gain.** Negative feedback sends part of the output back to the input in opposite phase, so it partly cancels the input and the overall gain becomes smaller.

   *Feedback* means taking a part of the output and feeding it back to the input. In **negative feedback**, the fed-back signal is **opposite** in phase to the input, so it subtracts from it. If the amplifier's gain without feedback is $A$ and the fraction fed back is $\beta$, the gain with feedback is:

   $$A_f = \frac{A}{1 + A\beta}$$

   Since $1 + A\beta > 1$, $A_f$ is always less than $A$. So negative feedback **reduces gain**. In return, we get many benefits, which is why almost every practical amplifier uses it.

   Why the others are wrong:

   - **b. Increases the gain:** that is what *positive* feedback does.
   - **c. Is harmful:** no — it improves stability, bandwidth and distortion.
   - **d. Converts the amplifier into an oscillator:** oscillators need **positive** feedback with loop gain $A\beta = 1$ (Barkhausen criterion).

   **Remember for the exam**

   | Property | Negative feedback | Positive feedback |
   |---|---|---|
   | Gain | decreases | increases |
   | Gain stability | improves | gets worse |
   | Bandwidth | increases | decreases |
   | Distortion and noise | decrease | increase |
   | Main use | amplifiers | oscillators |

   - Gain × bandwidth stays roughly constant: gain falls by $(1 + A\beta)$ and bandwidth rises by about the same factor.
   - When $A\beta \gg 1$, $A_f \approx 1/\beta$ — gain depends only on the feedback network, not on the transistor.
   - Voltage-series feedback raises input impedance and lowers output impedance.

   </blockquote>
   </details>

23. **Which component works as both an amplifier and a switch?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Transformer  
   B. Diode  
   C. Transistor  
   D. Capacitor

   answer: C — Transistor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Transistor.** A transistor can make a small signal bigger (amplifier) when biased in its active region, and it can act as an ON/OFF switch when driven between cutoff and saturation.

   A **transistor** is a three-terminal semiconductor device. In a **BJT** (Bipolar Junction Transistor) the terminals are **emitter, base and collector**. A small current into the base controls a much larger current from collector to emitter: I_C = β × I_B, where **β (beta, current gain)** is typically 50–300. Think of it as a water tap: a small turn of the handle (base) controls a large flow of water (collector current).

   How one device does both jobs depends on its **operating region**:

   | Region | Base-emitter junction | Base-collector junction | Behaviour | Use |
   |---|---|---|---|---|
   | Cutoff | Reverse (or < ~0.7 V) | Reverse | No collector current, like an open switch | Switch OFF |
   | Active | Forward | Reverse | I_C = β·I_B, output follows input | Amplifier |
   | Saturation | Forward | Forward | Maximum current, V_CE ≈ 0.2 V, like a closed switch | Switch ON |

   In amplifiers (radio, audio, sensors) the transistor is held in the active region. In digital circuits, every logic gate, memory cell and microprocessor uses billions of transistors (mostly MOSFETs) as tiny switches representing 0 and 1. The transistor was invented at Bell Labs in 1947 by John Bardeen, Walter Brattain and William Shockley.

   ![NPN transistor structure: n-type emitter, thin p-type base in the middle, n-type collector, with its circuit symbol](images/electrical-and-electronics-npn-bjt-structure.svg)
   *An NPN BJT is a thin p-type base sandwiched between an n-type emitter and an n-type collector.*
   *Image: Wikimedia Commons*

   Why the other options are wrong:
   - **A) Transformer** – changes AC voltage up or down using electromagnetic induction (V_s/V_p = N_s/N_p). It cannot amplify power and cannot switch; it works only on AC.
   - **B) Diode** – a one-way valve for current (PN junction). Used for rectification (AC → DC), protection, and as a simple switch, but it cannot amplify because it has no control terminal.
   - **D) Capacitor** – stores energy in an electric field (Q = CV). Used for filtering, coupling, timing; it blocks DC and passes AC. It is passive and cannot amplify.

   **Remember for the exam**
   - Active vs passive: transistor, op-amp, SCR are **active** (can give gain); resistor, capacitor, inductor, transformer are **passive**.
   - BJT = current-controlled device; FET/MOSFET = voltage-controlled device with very high input impedance.
   - BJT types: NPN and PNP. In NPN, majority carriers are electrons; the arrow on the emitter points out.
   - Current relation: I_E = I_B + I_C; α = I_C/I_E (slightly less than 1); β = α/(1 − α).
   - Configurations: Common Emitter (most used amplifier, 180° phase shift, both voltage and current gain), Common Base (voltage gain, current gain < 1), Common Collector / emitter follower (current gain, voltage gain ≈ 1, buffer).
   - The base is the thinnest and most lightly doped region; the emitter is the most heavily doped; the collector is the largest.
   - CMOS logic uses a pair of complementary MOSFETs (NMOS + PMOS) as switches.

   </blockquote>
   </details>

### Semiconductor Devices & Diodes (15)

1. **Which semiconductor material is most commonly used in electronic devices?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 803]*  
   (a) Copper  
   (b) Silicon  
   (c) Aluminum  
   (d) Iron

   answer: b — Silicon  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Silicon.** Silicon is the most widely used semiconductor material in electronic devices and integrated circuits.

   A **semiconductor** is a material whose conductivity is between that of a conductor and an insulator. Its conductivity can be controlled by **doping** — adding tiny amounts of impurities to make n-type or p-type material. Silicon (Si) has 4 valence electrons, which makes it ideal for this.

   Why silicon is preferred:

   - It is very **abundant** (from sand) and fairly cheap.
   - It works well at higher temperatures than germanium, because of its larger band gap (about 1.1 eV vs 0.67 eV).
   - It forms a high-quality insulating oxide, **silicon dioxide (SiO₂)**, which is key for making MOSFETs and ICs.
   - Its leakage current is lower than germanium's.

   Why the others are wrong:

   - **Copper, Aluminum, Iron:** these are metals, which are **conductors**, not semiconductors. Copper and aluminium are used for wires and chip interconnects, not as the active semiconductor.

   **Remember for the exam**

   | Material | Type | Band gap | Note |
   |---|---|---|---|
   | Silicon (Si) | elemental | ~1.1 eV | most used |
   | Germanium (Ge) | elemental | ~0.67 eV | used in early transistors |
   | Gallium arsenide (GaAs) | compound | ~1.42 eV | second most common; LEDs, lasers, microwave ICs |

   - Trivalent dopants (boron, gallium) make **p-type**; pentavalent dopants (phosphorus, arsenic) make **n-type**.
   - Pure semiconductor = **intrinsic**; doped = **extrinsic**.

   </blockquote>
   </details>

2. **Working principle of a Tunnel Diode:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 848]*  
   (a) Quantum mechanical tunneling  
   (b) Zener breakdown  
   (c) Avalanche breakdown  
   (d) lonization tunneling

   answer: a — Quantum mechanical tunneling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Quantum mechanical tunneling.** A tunnel diode works because electrons pass straight through its extremely thin junction barrier by quantum tunneling.

   A **tunnel diode** (also called the **Esaki diode**, after Leo Esaki who invented it in 1957) is a p-n junction in which both sides are **very heavily doped**. Heavy doping makes the junction (depletion region) extremely thin — around 10 nm.

   In classical physics, an electron needs enough energy to climb over the junction's potential barrier. But in quantum mechanics, when a barrier is very thin, an electron has a real chance to pass **through** it even without enough energy. This is called **tunneling**.

   Because of tunneling, the tunnel diode has a special region in forward bias where current **falls** as voltage **rises**. This is called **negative resistance**. It lets the diode work as a very fast oscillator and amplifier at microwave frequencies.

   Why the others are wrong:

   - **(b) Zener breakdown:** the reverse-bias breakdown used in a Zener diode for voltage regulation.
   - **(c) Avalanche breakdown:** breakdown by carriers colliding and freeing more carriers, in lightly doped diodes at high reverse voltage.
   - **(d) "Ionization tunneling":** not a real diode principle.

   **Remember for the exam**

   | Diode | Working principle | Main use |
   |---|---|---|
   | Tunnel diode | quantum tunneling, negative resistance | microwave oscillator, fast switch |
   | Zener diode | Zener breakdown in reverse bias | voltage regulator |
   | LED | electroluminescence | light source |
   | Photodiode | light creates carriers | light sensor |
   | Varactor | voltage-controlled capacitance | tuning circuits |
   | Schottky diode | metal-semiconductor junction | fast switching, low drop |

   - Esaki won the **1973 Nobel Prize** in Physics.

   </blockquote>
   </details>

3. **একটি ডায়োডের সাংকেতিক চিত্রে দেখানো তীর চিহ্নটি কী নির্দেশ করে?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 60 (ET: BUET)]*  
   a) গ্রাউন্ড  
   b) ইলেকট্রন প্রবাহের দিক  
   c) অ্যানোড কারেন্ট প্রবাহের দিক  
   d) বিদ্যুৎ (current) প্রবাহের দিক

   answer: d — বিদ্যুৎ (current) প্রবাহের দিক  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) direction of current flow.** The arrow (triangle) in a diode symbol points in the direction in which conventional current flows when the diode is forward biased.

   A **diode** lets current flow easily in one direction only. Its symbol is a triangle (arrow) pointing at a bar:

   - The flat side of the triangle is the **anode** (p-side).
   - The bar is the **cathode** (n-side). On a real diode, the cathode is marked with a painted band.

   *Conventional current* is the flow of positive charge, from + to −. When the diode is forward biased (anode more positive than cathode), conventional current flows from anode to cathode — exactly the way the arrow points.

   ![Diode circuit symbol: triangle pointing toward a bar, with anode on the triangle side and cathode on the bar side](images/electrical-and-electronics-diode-symbol.svg)
   *Figure: Diode symbol showing anode and cathode. Source: Wikimedia Commons.*

   Why the others are wrong:

   - **a) Ground:** ground has its own symbol (horizontal lines getting shorter).
   - **b) Direction of electron flow:** electrons move **opposite** to the arrow, from cathode to anode.
   - **c) Anode current direction:** not the standard description; the arrow shows the direction of (conventional) current through the diode as a whole.

   **Remember for the exam**

   - Arrow direction = conventional current = **anode → cathode**.
   - Electron flow is opposite: **cathode → anode**.
   - Forward voltage drop: about **0.7 V** for silicon, **0.3 V** for germanium.
   - In a BJT symbol, the arrow on the emitter also shows conventional current: NPN arrow points out, PNP arrow points in.

   </blockquote>
   </details>

4. **একটি ডায়োডে ডিপলেশন লেয়ার কখন তৈরি হয়?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)]*  
   (ক) ফরওয়ার্ড বায়াস করলে  
   (খ) রিভার্স বায়াস করলে  
   (গ) ডায়োড তৈরির সময়  
   (ঘ) তাপমাত্রা বাড়লে  
   **Ans: গ**

   answer: গ — ডায়োড তৈরির সময়  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) ডায়োড তৈরির সময় (when the diode is made).** The depletion layer forms by itself the moment the p-region and the n-region are joined. No battery or bias is needed.

   **Why it forms.** A *p-type* region has many *holes* (missing electrons that act like positive carriers). An *n-type* region has many free electrons. When the two touch, electrons from the n-side *diffuse* (spread from high to low concentration) into the p-side and fill holes there. Holes diffuse the other way. Near the junction this leaves fixed positive donor ions on the n-side and fixed negative acceptor ions on the p-side. These ions cannot move, and the thin zone around the junction now has no free carriers. That zone is the *depletion layer*. The ions create an electric field (the *barrier potential*), which soon stops more diffusion, so the layer settles at a fixed width.

   **Why the other options are wrong:**
   - (ক) Forward bias does not create the layer; it only makes the existing layer **narrower**.
   - (খ) Reverse bias does not create it either; it makes the existing layer **wider**.
   - (ঘ) Temperature changes the barrier voltage a little, but it is not what creates the layer.

   **Remember for the exam:**

   | Condition | Depletion layer | Barrier | Current |
   |---|---|---|---|
   | No bias (just made) | forms, fixed width | about 0.7 V (Si), 0.3 V (Ge) | none |
   | Forward bias | narrows | lowered | large |
   | Reverse bias | widens | raised | tiny leakage |

   - The depletion layer is also called the *space-charge region* or *transition region*.
   - Its built-in field points from the n-side to the p-side.

   </blockquote>
   </details>

5. **ব্রেকডাউন ঘটলে জিনার ডায়োডের ক্ষেত্রে কোনটি প্রায় অপরিবর্তিত থাকে?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)]*  
   (ক) ভোল্টেজ  
   (খ) কারেন্ট  
   (গ) ইম্পিডেন্স  
   (ঘ) ক্যাপাসিটেন্স  
   **Ans: ক**

   answer: ক — ভোল্টেজ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) ভোল্টেজ (voltage).** After breakdown, the voltage across a Zener diode stays almost fixed at its Zener voltage $V_Z$, even when the current through it changes a lot.

   **Why it is right.** A *Zener diode* is a heavily doped diode built to work safely in *reverse breakdown*. Breakdown means the reverse voltage is high enough that a large reverse current suddenly starts to flow. In a normal diode this can burn the device, but a Zener diode is designed for it. Once it reaches $V_Z$, a small extra rise in voltage lets a big extra current flow, so the voltage across it barely moves. This is why a Zener diode is used as a **voltage regulator** and a **voltage reference**: put it in parallel with a load, and the load voltage stays near $V_Z$.

   **Why the other options are wrong:**
   - (খ) Current changes widely in breakdown; that is exactly what keeps the voltage fixed.
   - (গ) Impedance (the dynamic resistance) changes with current; it is not the constant quantity.
   - (ঘ) Capacitance is not the property that stays constant in breakdown.

   **Remember for the exam:**
   - Zener diode works in **reverse bias**; an ordinary diode is used in forward bias.
   - Below about 5 V, breakdown is mainly by the *Zener effect* (tunnelling); above about 5 to 6 V it is mainly *avalanche breakdown*.
   - A series resistor is always used to limit Zener current.
   - In forward bias a Zener diode acts like a normal diode (about 0.7 V drop for silicon).

   </blockquote>
   </details>

6. **ফুল-ওয়েভ রেক্টিফায়ারের কর্মদক্ষতা কত?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)]*  
   (ক) ৪০.৬%  
   (খ) ৮১.২%  
   (গ) ৯১.৬%  
   (ঘ) ১০০%  
   **Ans: খ**

   answer: খ — ৮১.২%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) ৮১.২%.** The maximum theoretical efficiency of a full-wave rectifier is 81.2%, which is exactly twice the 40.6% of a half-wave rectifier.

   **Why it is right.** A *rectifier* changes AC into DC. *Efficiency* here means how much of the AC input power becomes DC power in the load: $\eta = P_{dc}/P_{ac}$. A full-wave rectifier uses **both** halves of the AC cycle (a centre-tapped circuit uses two diodes, a bridge uses four). For a full-wave output, $V_{dc} = 2V_m/\pi$ and $V_{rms} = V_m/\sqrt{2}$, so

   $\eta = \dfrac{(2V_m/\pi)^2}{(V_m/\sqrt{2})^2} = \dfrac{8}{\pi^2} \approx 0.812 = 81.2\%$

   A half-wave rectifier uses only one half of each cycle, so its efficiency is half of this: 40.6%.

   ![Full-wave rectifier waveforms: the sine input, then output current pulses taken alternately by diode D1 and diode D2, so the load gets a pulse on every half-cycle](images/electrical-and-electronics-full-wave-rectifier-waveforms.png)
   *Figure: Input and output of a centre-tapped full-wave rectifier. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (ক) 40.6% is the half-wave rectifier's efficiency.
   - (গ) 91.6% is not a standard rectifier figure.
   - (ঘ) 100% is impossible, because the output still contains AC ripple.

   **Remember for the exam:**

   | Quantity | Half-wave | Full-wave |
   |---|---|---|
   | Max efficiency | 40.6% | 81.2% |
   | Ripple factor | 1.21 | 0.48 |
   | $V_{dc}$ | $V_m/\pi$ | $2V_m/\pi$ |
   | Output ripple frequency | $f$ (50 Hz) | $2f$ (100 Hz) |
   | PIV per diode | $V_m$ | $2V_m$ (centre-tap), $V_m$ (bridge) |

   </blockquote>
   </details>

7. **নিম্নের কোনটি চার লেয়ার বিশিষ্ট ডিভাইস?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)]*  
   **Ans:** সিলিকন কন্ট্রোল রেক্টিফায়ার

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: সিলিকন কন্ট্রোল রেক্টিফায়ার (Silicon Controlled Rectifier, SCR).** An SCR is built from four semiconductor layers, P-N-P-N, so it is a four-layer device.

   **Why it is right.** An *SCR* is the best-known member of the *thyristor* family. Its four layers form three PN junctions, called J1, J2 and J3. It has three terminals: **anode** (outer P layer), **cathode** (outer N layer) and **gate** (the inner P layer). With the anode positive, the middle junction J2 is reverse biased, so the SCR blocks current. A small pulse of current into the gate turns it ON, and it then keeps conducting (it *latches*) even after the gate pulse is removed. It turns OFF only when the anode current falls below the *holding current*. This makes the SCR a controlled switch for large AC and DC power.

   ![SCR structure: four layers P, N, P, N in a row with junctions J1, J2, J3; anode on the outer P layer, cathode on the outer N layer, gate on the inner P layer](images/electrical-and-electronics-scr-pnpn-structure.png)
   *Figure: P-N-P-N structure of an SCR. Source: GeeksforGeeks.*

   **Remember for the exam:**

   | Device | Layers | Junctions | Terminals |
   |---|---|---|---|
   | Diode | 2 (PN) | 1 | 2 |
   | BJT | 3 (NPN/PNP) | 2 | 3 |
   | SCR | 4 (PNPN) | 3 | 3 (A, K, G) |
   | DIAC | 4-layer type, bidirectional | - | 2 |
   | TRIAC | two SCRs in anti-parallel | - | 3 (MT1, MT2, G) |

   - An SCR conducts in one direction only; a TRIAC conducts in both.
   - The Shockley diode is also a four-layer PNPN device, but it has no gate.

   </blockquote>
   </details>

8. **নিচের কোন ইলেকট্রনিক্স যন্ত্র AC থেকে DC তৈরি করতে পারে?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. Diode  
   B. Transistor  
   C. JET  
   D. FET

   answer: A — Diode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A. Diode.** A diode lets current pass in one direction only, so it can turn AC into DC. This process is called *rectification*.

   **Why it is right.** *AC* (alternating current) changes direction every half-cycle. *DC* (direct current) flows in one direction only. A diode conducts when it is forward biased (anode more positive than cathode) and blocks when it is reverse biased. So when AC is applied, the diode passes one half of the wave and blocks the other. The load then sees current in one direction only, which is pulsating DC. A filter capacitor smooths it into steady DC. A circuit built for this job is called a *rectifier*.

   **Why the other options are wrong:**
   - B. A transistor is used mainly to amplify signals or to act as a switch, not to rectify AC.
   - C. "JET" is not a standard device; it is probably a misprint for JFET, which is a transistor.
   - D. A FET (field-effect transistor) is also an amplifier or switch, not a rectifier.

   **Remember for the exam:**
   - Half-wave rectifier: 1 diode. Centre-tapped full-wave: 2 diodes. Bridge rectifier: 4 diodes.
   - Device that changes AC to DC: **rectifier**. Device that changes DC to AC: **inverter**.
   - An SCR is a *controlled* rectifier: it rectifies and also lets you control the output.

   </blockquote>
   </details>

9. **ট্রানজিস্টরের সাথে ডায়াড বা রেজিস্টর এবং ক্যাপাসিটর দিয়ে তৈরি পূর্ণাঙ্গ সার্কিটকে কী বলে?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. Motherboard  
   B. RAM  
   C. Processor  
   D. IC

   answer: D — IC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D. IC (Integrated Circuit).** An IC is one small chip on which transistors, diodes, resistors and capacitors are all built and connected together to form a complete circuit.

   **Why it is right.** Before ICs, every component was a separate part wired by hand. In an *integrated circuit*, all these parts are made at the same time on one thin piece of silicon, called a *chip* or *die*. This makes the circuit smaller, cheaper, faster and more reliable. Jack Kilby (Texas Instruments, 1958) and Robert Noyce (Fairchild) built the first ICs. Computers of the **third generation** were based on ICs.

   **Why the other options are wrong:**
   - A. A motherboard is the main printed circuit board that holds the CPU, RAM and other chips; it is not one complete circuit on a chip.
   - B. RAM is a type of memory. It is made from ICs, but the term does not mean "a complete circuit built from these parts".
   - C. A processor (CPU) is one particular IC that does computing; the general name for such a chip is IC.

   **Remember for the exam:**

   | Scale | Approx. transistors per chip |
   |---|---|
   | SSI | up to about 100 |
   | MSI | 100 to 1,000 |
   | LSI | 1,000 to 100,000 |
   | VLSI | more than 100,000 (microprocessors) |

   - Main material of ICs: silicon.
   - Generations: vacuum tube (1st), transistor (2nd), IC (3rd), microprocessor/VLSI (4th).

   </blockquote>
   </details>

10. **সিলিকনের সাথে কোন পদার্থ যোগ করলে তা p-টাইপে পরিণত হয়?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. ফসফরাস  
   B. বোরন  
   C. হাইড্রোজেন  
   D. কার্বন

   answer: B — বোরন  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B. বোরন (Boron).** Boron has three valence electrons, so adding it to silicon creates holes and turns the silicon into p-type material.

   **Why it is right.** Pure silicon has four valence electrons, and each one forms a bond with a neighbouring atom. *Doping* means adding a tiny amount of another element to change how well silicon conducts. A **trivalent** atom (three valence electrons) such as boron can make only three bonds. The missing fourth bond is a *hole*, a gap that can accept an electron and behaves like a positive charge carrier. Because boron accepts electrons, it is called an *acceptor* impurity. With holes as the majority carriers, the material is **p-type** (p for positive).

   **Why the other options are wrong:**
   - A. Phosphorus has five valence electrons. It gives an extra free electron, so it makes **n-type** silicon.
   - C. Hydrogen is not used as a dopant to make p-type silicon.
   - D. Carbon has four valence electrons, like silicon, so it adds neither a hole nor a free electron.

   **Remember for the exam:**

   | Type | Impurity valence | Examples | Majority carrier | Impurity name |
   |---|---|---|---|---|
   | p-type | 3 (trivalent) | Boron, Aluminium, Gallium, Indium | holes | acceptor |
   | n-type | 5 (pentavalent) | Phosphorus, Arsenic, Antimony | electrons | donor |

   - A doped semiconductor is called *extrinsic*; pure silicon is *intrinsic*.
   - Even after doping, a p-type or n-type crystal is electrically neutral overall.

   </blockquote>
   </details>

11. **Which type of capacitance form in forward bias.** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Transition  
   b) Junction  
   c) Diffusion Capacitance  
   d) a & b

   answer: c — Diffusion Capacitance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Diffusion Capacitance.** Under forward bias, the capacitance of a PN junction is mainly *diffusion capacitance*, also called *storage capacitance*.

   **Why it is right.** A *capacitance* appears whenever stored charge changes with voltage. In **forward bias**, a large number of carriers cross the junction: electrons enter the p-side and holes enter the n-side, where they are *minority carriers*. These injected carriers pile up near the junction before they recombine. When the forward voltage rises, more charge is stored; when it falls, less is stored. This change of stored charge with voltage acts like a capacitor and is called diffusion capacitance. It grows with forward current and is usually much larger than the transition capacitance in forward bias.

   **Why the other options are wrong:**
   - (a) Transition capacitance (also called depletion or space-charge capacitance) comes from the depletion layer. It is the main capacitance in **reverse bias**, not forward bias.
   - (b) "Junction capacitance" is a general name usually used for the same depletion-layer capacitance, so it is not the forward-bias answer either.
   - (d) Since (a) and (b) are wrong, "a & b" is wrong.

   **Remember for the exam:**

   | Bias | Main capacitance | Cause | Changes with |
   |---|---|---|---|
   | Forward | Diffusion (storage) $C_D$ | stored minority carriers | proportional to forward current |
   | Reverse | Transition (depletion) $C_T$ | depletion layer acts like a dielectric between two plates | falls as reverse voltage rises (layer widens) |

   - A *varactor* (varicap) diode uses the transition capacitance in reverse bias as a voltage-controlled capacitor.

   </blockquote>
   </details>

12. **What is the name of the following symbol?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) FET  
   b) JFET  
   c) Schottky Diode  
   d) SCR

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: cannot be decided.** The question asks for "the following symbol", but the symbol figure is missing from the source, so none of the options can be confirmed.

   All four options are semiconductor devices with different circuit symbols. Here is how to tell them apart when the figure is shown:

   - **FET (Field-Effect Transistor)** — a transistor controlled by voltage on its *gate*. Its three terminals are **Gate, Drain, Source**. The generic FET/MOSFET symbol shows the gate as a separate plate (insulated by oxide in a MOSFET).
   - **JFET (Junction FET)** — a type of FET. Its symbol is a vertical channel line with the gate drawn as an **arrow touching the channel**. The arrow points **in** for an N-channel JFET and **out** for a P-channel JFET.
   - **Schottky diode** — a metal-semiconductor diode with very low forward voltage (about 0.2–0.3 V) and very fast switching. Its symbol is a normal diode (triangle + bar) whose bar has **small "S"-shaped hooks** at both ends.
   - **SCR (Silicon Controlled Rectifier, thyristor)** — a four-layer PNPN switch. Its symbol is a diode symbol (**Anode, Cathode**) with an extra **gate lead** coming out at the cathode side.

   **Remember for the exam:**

   | Device | Terminals | Symbol clue |
   |---|---|---|
   | BJT | Base, Collector, Emitter | Arrow on the emitter |
   | JFET | Gate, Drain, Source | Arrow on the gate touching the channel |
   | MOSFET | Gate, Drain, Source (+ Body) | Gate drawn separate from channel |
   | Schottky diode | Anode, Cathode | Bar with S-shaped hooks |
   | Zener diode | Anode, Cathode | Bar with bent (Z-shaped) ends |
   | SCR | Anode, Cathode, Gate | Diode + gate lead |

   - SCR conducts only after a gate pulse and stays ON until the current falls below the holding current.

   </blockquote>
   </details>

13. **When there is no forbidden region between the conductance band and valence band, the substance is called.** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 202 (ET: IBA)]*  
   A. semiconductor  
   B. super conductor  
   C. conductor  
   D. insulator

   answer: C — conductor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C. conductor.** When there is no forbidden gap between the valence band and the conduction band (the two bands touch or overlap), the material is a conductor.

   **Why it is right.** In a solid, electrons can only have energies inside certain ranges called *bands*. The *valence band* holds the bound outer electrons. The *conduction band* is the higher band where electrons can move freely and carry current. The gap between them, where no electron can stay, is the *forbidden energy gap* or *band gap* ($E_g$). In metals such as copper, the two bands **overlap**, so $E_g = 0$. Electrons need no extra energy to start moving, and the material conducts very well even at room temperature.

   ![Band diagram of a metal, a semiconductor and an insulator: in the metal the valence and conduction bands overlap, the semiconductor has a small band gap, and the insulator has a large band gap](images/electrical-and-electronics-band-diagram-metal-semiconductor-insulator.png)
   *Figure: Band structures of metal, semiconductor and insulator. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - A. A semiconductor has a **small** gap (about 1.1 eV for silicon, 0.7 eV for germanium).
   - B. A superconductor is defined by zero resistance below a critical temperature, not by the absence of a band gap.
   - D. An insulator has a **large** gap (more than about 5 eV; diamond about 5.5 eV).

   **Remember for the exam:**

   | Material | Band gap $E_g$ | Example |
   |---|---|---|
   | Conductor | 0 (bands overlap) | copper, aluminium |
   | Semiconductor | about 1 eV | Si 1.1 eV, Ge 0.7 eV |
   | Insulator | more than about 5 eV | diamond, glass |

   </blockquote>
   </details>

14. **At absolute zero temperature, a semiconductor behaves as a/an-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 191 (ET: N/A)]*  
   (a) Good conductor  
   (b) Superconductor  
   (c) Insulator  
   (d) Variable resistor

   answer: c — Insulator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Insulator.** At absolute zero (0 K), a pure semiconductor has no free electrons or holes, so it behaves like an insulator.

   **Why it is right.** A semiconductor has a small *forbidden energy gap* (band gap) between its *valence band* (bound electrons) and its *conduction band* (free electrons). For silicon this gap is about 1.1 eV. At room temperature, heat gives some electrons enough energy to jump across the gap. Each jump creates a free electron and a *hole*, and these carriers let current flow. At **0 K** there is no thermal energy at all. No electron can cross the gap, the conduction band is empty and the valence band is completely full. With no charge carriers, no current can flow, so the material acts as a perfect insulator.

   **Why the other options are wrong:**
   - (a) It would need free carriers to be a good conductor, but at 0 K it has none.
   - (b) A superconductor has zero resistance; a semiconductor at 0 K has very high (ideally infinite) resistance.
   - (d) "Variable resistor" does not describe any special behaviour at 0 K.

   **Remember for the exam:**
   - Semiconductors have a **negative temperature coefficient of resistance**: resistance falls as temperature rises.
   - Metals have a **positive** temperature coefficient: resistance rises with temperature.
   - At 0 K: semiconductor = insulator. At room temperature: semiconductor conducts a little.
   - Silicon band gap is about 1.1 eV; germanium about 0.7 eV.

   </blockquote>
   </details>

15. **Which of the following is used for manufacturing chips?** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1047]*  
   A) Control bus  
   B) Control unit  
   C) Parity unit  
   D) Semiconductor

   answer: D — Semiconductor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Semiconductor.** Computer chips (integrated circuits) are built on a thin slice, called a *wafer*, of a semiconductor material, almost always silicon.

   A *semiconductor* is a material whose ability to carry electricity lies between a conductor (like copper) and an insulator (like glass). By adding tiny amounts of other elements (this is called *doping*), engineers can control how it conducts. This lets them build millions or billions of tiny switches called *transistors* on one chip. An *integrated circuit (IC)* is a full circuit of such transistors made on one piece of semiconductor.

   Why the other options are wrong:
   - **Control bus**: a set of wires that carries control signals (like read/write) between the CPU and other parts. It is not a material.
   - **Control unit**: the part of the CPU that directs the other parts. It is something built *on* a chip, not used to make chips.
   - **Parity unit**: logic that checks for errors using a parity bit. Not a chip material.

   **Remember for the exam**
   - Most common chip material: **silicon (Si)**; others include germanium (Ge) and gallium arsenide (GaAs).
   - Chips are cut from a **silicon wafer**; one wafer holds many chips (dies).
   - IC generations: SSI, MSI, LSI, **VLSI** (microprocessors), ULSI.
   - Third-generation computers used ICs; fourth-generation computers used microprocessors (VLSI).

   </blockquote>
   </details>

### Passive Components & Materials (11)

1. **Which element stores electrical energy in an electric field?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) inductor  
    খ) capacitor  
    গ) transformer  
    ঘ) resistor

   answer: খ — capacitor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: খ) capacitor.** A capacitor stores electrical energy in the electric field between its two plates.

   A **capacitor** is made of two conductors (plates) separated by an insulator called a *dielectric*. When a voltage is applied, one plate gets positive charge and the other gets negative charge. An **electric field** forms in the dielectric between them, and the energy is stored in this field. The stored energy is:

   $$E = \frac{1}{2}CV^2$$

   where $C$ is capacitance (in farads) and $V$ is voltage.

   Why the others are wrong:

   - **Inductor:** stores energy in a **magnetic field**, created by current flowing through its coil ($E = \frac{1}{2}LI^2$).
   - **Transformer:** transfers energy from one coil to another through a changing magnetic field; it is not meant to store energy.
   - **Resistor:** does not store energy at all; it turns electrical energy into heat ($P = I^2R$).

   **Remember for the exam**

   | Component | Stores energy in | Energy formula | Unit |
   |---|---|---|---|
   | Capacitor | electric field | $\frac{1}{2}CV^2$ | farad (F) |
   | Inductor | magnetic field | $\frac{1}{2}LI^2$ | henry (H) |
   | Resistor | none (dissipates heat) | $I^2R$ (power) | ohm (Ω) |

   - A capacitor blocks DC and passes AC; an inductor passes DC and opposes changes in current.
   - Capacitor voltage cannot change suddenly; inductor current cannot change suddenly.

   </blockquote>
   </details>

2. **Which one is a passive electronic component?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Transistor  
    খ) Operational Amplifier  
    গ) Resistor  
    ঘ) SCR

   answer: গ — Resistor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: গ) Resistor.** A resistor is a passive component: it cannot amplify a signal or give power gain, and it does not need a power source to do its job.

   Electronic components fall into two groups:

   - **Passive components** cannot add energy to a signal. They can only resist, store or pass energy. Examples: **resistor, capacitor, inductor, transformer**.
   - **Active components** can control the flow of current and can give **power gain** (amplify), using energy from an external supply. Examples: **transistor, op-amp, SCR, vacuum tube**.

   A resistor only opposes current and turns some electrical energy into heat. It can never make a signal larger, so it is passive.

   Why the others are wrong:

   - **Transistor:** a small base current controls a large collector current — it can amplify, so it is active.
   - **Operational amplifier:** a high-gain amplifier IC — active.
   - **SCR (Silicon Controlled Rectifier):** a semiconductor switch where a small gate signal controls a large current — active.

   **Remember for the exam**

   | Passive | Active |
   |---|---|
   | Resistor | Transistor (BJT, FET, MOSFET) |
   | Capacitor | Op-amp and other ICs |
   | Inductor | SCR / thyristor, TRIAC |
   | Transformer | Vacuum tube |
   | — | Battery / voltage source (supplies energy) |

   - A simple quick test: "Can it amplify or supply power?" Yes → active. No → passive.
   - A plain p-n diode is classed as passive by some books and active by others; a tunnel diode (negative resistance) is active.

   </blockquote>
   </details>

3. **_____ acts as an active component in a circuit.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 860]*  
   (a) Register  
   (b) Transistor  
   (c) Inductor  
   (d) Capacitor

   answer: b — Transistor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Transistor.** A transistor is an active component because it can amplify a signal and control a large current with a small one.

   An **active component** can inject power into a circuit or give **power gain**, using energy from a DC supply. A transistor does this: in a BJT, a small base current controls a much larger collector current ($I_C = \beta I_B$). That is why transistors are used as **amplifiers** and **switches**.

   A **passive component** cannot amplify. It can only resist current, or store energy for a while and give it back.

   Why the others are wrong:

   - **(a) Register:** this is most likely a misprint of "Resistor", which is passive. A *register* in computing is a small digital storage unit inside a CPU, not a basic circuit component. Either way it is not the answer.
   - **(c) Inductor:** passive — stores energy in a magnetic field.
   - **(d) Capacitor:** passive — stores energy in an electric field.

   **Remember for the exam**

   | Active components | Passive components |
   |---|---|
   | Transistor (BJT, JFET, MOSFET) | Resistor |
   | Op-amp, ICs | Capacitor |
   | SCR, TRIAC, DIAC | Inductor |
   | Tunnel diode, vacuum tube | Transformer |

   - Transistor invented in **1947** at Bell Labs by Bardeen, Brattain and Shockley.
   - Three transistor uses: amplifier, switch, oscillator.

   </blockquote>
   </details>

4. **What does inductance depend on?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 887]*  
   (a) Number of turns in the coil  
   (b) Permeability of the core material  
   (c) Cross-sectional area of the coil  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** The inductance of a coil depends on the number of turns, the permeability of the core, and the cross-sectional area of the coil (and also its length).

   *Inductance* ($L$) is the property of a coil that opposes any change in the current through it. Its unit is the **henry (H)**. For a long coil (solenoid):

   $$L = \frac{\mu N^2 A}{l}$$

   - $N$ = **number of turns**. $L$ grows with $N^2$, so doubling the turns makes $L$ four times larger.
   - $\mu$ = **permeability of the core** ($\mu = \mu_0\mu_r$). An iron core (high $\mu_r$) gives far more inductance than air.
   - $A$ = **cross-sectional area** of the coil. A bigger area links more magnetic flux, so $L$ rises.
   - $l$ = **length** of the coil. A longer coil (same turns) gives less inductance.

   So options a, b and c are all correct factors, and the answer is "All of the above".

   **Remember for the exam**

   | Change | Effect on $L$ |
   |---|---|
   | Double the turns $N$ | ×4 |
   | Double the area $A$ | ×2 |
   | Double the length $l$ | ×½ |
   | Use iron core instead of air | much larger (×$\mu_r$) |
   | Thicker wire (same $N$, $A$, $l$) | no direct effect |

   - Energy stored: $E = \frac{1}{2}LI^2$, in the magnetic field.
   - Induced EMF: $e = -L\frac{di}{dt}$ (the minus sign is **Lenz's law**).
   - Inductive reactance: $X_L = 2\pi fL$; series inductors add like resistors.

   </blockquote>
   </details>

5. **কোন পদার্থ দিয়ে ইনসুলেটর তৈরি করা হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 60 (ET: BUET)]*  
   a) স্টিল  
   b) কপার  
   c) পোরসেলিন  
   d) এলুমিনিয়াম

   answer: c — পোরসেলিন  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) porcelain.** Porcelain is a ceramic with very high electrical resistance, so it is widely used to make insulators, especially for power lines.

   An **insulator** is a material that does not let electric current flow easily, because it has almost no free electrons. Insulators hold up and separate live wires so current does not leak to poles, towers or the ground.

   High-voltage line insulators are usually made of **porcelain**, **glass** or **polymer composites**. Porcelain is made from clay, quartz (or alumina) and feldspar, and it is covered with a smooth glaze so rain runs off. It is strong, does not age quickly in sunlight, and has high dielectric strength.

   Why the others are wrong:

   - **a) Steel:** a metal — it conducts electricity; used for the strength core of ACSR conductors and towers.
   - **b) Copper:** one of the best conductors; used for wires and cables.
   - **d) Aluminium:** a good, light conductor; used for overhead transmission lines.

   **Remember for the exam**

   | Group | Examples |
   |---|---|
   | Conductors | silver (best), copper, gold, aluminium, steel |
   | Semiconductors | silicon, germanium, gallium arsenide |
   | Insulators | porcelain, glass, mica, rubber, PVC, dry wood |

   - Types of line insulators: pin, suspension (disc), strain, shackle, post.
   - **ACSR** = Aluminium Conductor Steel Reinforced.

   </blockquote>
   </details>

6. **১ পিকো ফ্যারাডে = কত ফ্যারাডে?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 34 (ET: BUET)]*  
   (ক) 10^{-9}  
   (খ) 10^{-10}  
   (গ) 10^{-11}  
   (ঘ) 10^{-12}  
   **Ans: ঘ**

   answer: ঘ — 10^{-12}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) $10^{-12}$.** The prefix "pico" means $10^{-12}$, so 1 picofarad = $10^{-12}$ farad.

   The **farad (F)** is the SI unit of capacitance. One farad is a very large value, so real capacitors are usually given in smaller units with SI prefixes:

   - 1 µF (microfarad) = $10^{-6}$ F
   - 1 nF (nanofarad) = $10^{-9}$ F
   - 1 pF (picofarad) = $10^{-12}$ F

   So 1 pF = 0.000000000001 F.

   Why the others are wrong: $10^{-9}$ is nano; $10^{-10}$ and $10^{-11}$ have no standard SI prefix.

   **Remember for the exam**

   | Prefix | Symbol | Value |
   |---|---|---|
   | giga | G | $10^{9}$ |
   | mega | M | $10^{6}$ |
   | kilo | k | $10^{3}$ |
   | milli | m | $10^{-3}$ |
   | micro | µ | $10^{-6}$ |
   | nano | n | $10^{-9}$ |
   | pico | p | $10^{-12}$ |
   | femto | f | $10^{-15}$ |

   - 1 µF = 1000 nF = $10^{6}$ pF.

   </blockquote>
   </details>

7. **পাইজোইলেক্ট্রিক ইফেক্টও কারণ কি?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 34 (ET: BUET)]*  
   (ক) ক্রিস্টাল উপর ম্যাগনেটিক ফিল্ডের প্রভাব  
   (খ) দুটি ক্রিস্টালের সংযোগস্থলে তাপ প্রভাব  
   (গ) ক্রিস্টালের উপর চাপ প্রয়োগ  
   (ঘ) ক্রিস্টালের সাথে ভেজাল মিশ্রণ  
   **Ans: গ**

   answer: গ — ক্রিস্টালের উপর চাপ প্রয়োগ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) applying pressure on a crystal.** The piezoelectric effect is the electric charge (voltage) that appears across certain crystals when mechanical pressure or stress is applied to them.

   The word "piezo" comes from Greek and means "to press". Some crystals, like **quartz**, have no centre of symmetry in their structure. When you squeeze or bend such a crystal, its positive and negative charges shift slightly apart. This creates a voltage across the crystal's faces. This is the **direct piezoelectric effect**.

   It also works the other way. If you apply a voltage to the crystal, it changes shape slightly. This is the **inverse (converse) piezoelectric effect**. Using both effects, a quartz crystal vibrates at a very exact natural frequency, which is why it is used in clocks and computers.

   Why the others are wrong:

   - **(ক) Magnetic field on a crystal:** that relates to magnetostriction or the Hall effect, not piezoelectricity.
   - **(খ) Heat at the junction of two crystals:** that is the thermoelectric (Seebeck) effect.
   - **(ঘ) Mixing impurities into a crystal:** that is *doping*, used to make n-type and p-type semiconductors.

   **Remember for the exam**

   | Effect | Cause → Result |
   |---|---|
   | Piezoelectric | pressure → voltage |
   | Inverse piezoelectric | voltage → mechanical vibration |
   | Seebeck (thermoelectric) | temperature difference → voltage |
   | Photoelectric | light → electron emission |

   - Materials: quartz, Rochelle salt, tourmaline, PZT (lead zirconate titanate).
   - Uses: crystal oscillators (CPU clock), quartz watches, gas lighters, microphones, ultrasound transducers.

   </blockquote>
   </details>

8. **দুইটি সমান্তরাল পরিবাহী কে কোন অপরিবাহী দ্বারা পৃথক করা হলে তাকে কি বলে?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: capacitor.** Two parallel conductors separated by an insulating material form a capacitor, which stores electric charge.

   A **capacitor** is built from two conducting plates placed close to each other. Between them is an insulator called a **dielectric** — for example air, paper, mica, ceramic or plastic film. When a voltage is applied, one plate collects positive charge and the other collects equal negative charge. The dielectric does not let the charges cross, so they stay stored and create an electric field.

   For a parallel-plate capacitor:

   $$C = \frac{\varepsilon A}{d}$$

   where $\varepsilon$ is the permittivity of the dielectric, $A$ is the plate area and $d$ is the distance between the plates. So larger plates, a thinner gap, or a better dielectric give more capacitance.

   **Remember for the exam**

   | Change | Effect on $C$ |
   |---|---|
   | Increase plate area $A$ | increases |
   | Increase gap $d$ | decreases |
   | Dielectric with higher $\varepsilon_r$ | increases |

   - Unit: **farad (F)**; charge $Q = CV$; energy $= \frac{1}{2}CV^2$.
   - Capacitors in **parallel add** ($C = C_1 + C_2$); in **series** they combine like resistors in parallel.
   - A capacitor blocks DC and passes AC; capacitive reactance $X_C = \frac{1}{2\pi fC}$.

   </blockquote>
   </details>

9. **ইন্ডাক্টরের ইন্ডাক্টেন্স নিম্নের কোনটির উপর নির্ভর করেনা?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 34 (ET: BUET)]*  
   (ক) ব্যবহৃত কোরের প্রস্থচ্ছেদের ক্ষেত্রফল  
   (খ) ব্যবহৃত তারের প্যাচ সংখ্যা  
   (গ) ব্যবহৃত তারের পুরুত্ব  
   (ঘ) ব্যবহৃত কোরের দৈর্ঘ্য  
   **Ans: গ**

   answer: গ — ব্যবহৃত তারের পুরুত্ব  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) thickness of the wire used.** The inductance of a coil depends on the turns, core area, core length and core permeability — not on how thick the wire is.

   *Inductance* ($L$) measures how strongly a coil opposes a change in its current. For a coil wound on a core:

   $$L = \frac{\mu N^2 A}{l}$$

   - $N$ = number of turns → option খ is a factor.
   - $A$ = cross-sectional area of the core → option ক is a factor.
   - $l$ = length of the core → option ঘ is a factor.
   - $\mu$ = permeability of the core material.

   The wire thickness (diameter) does not appear in this formula. A thicker wire mainly lowers the coil's **resistance** and lets it carry more current. (Indirectly, a thicker wire may fit fewer turns into the same length, but that effect is counted through $N$.)

   **Remember for the exam**

   | Factor | Relation with $L$ |
   |---|---|
   | Number of turns $N$ | $L \propto N^2$ |
   | Core area $A$ | $L \propto A$ |
   | Core length $l$ | $L \propto 1/l$ |
   | Permeability $\mu$ | $L \propto \mu$ |
   | Wire thickness | no direct effect (affects resistance) |

   - Unit of inductance: **henry (H)**.
   - Energy stored: $\frac{1}{2}LI^2$ in a magnetic field.
   - Iron core → high $\mu$ → high $L$; air core → low $L$, used at high frequency.

   </blockquote>
   </details>

10. **নিচের কোন সেলটি শুষ্ক কিন্তু পুনরায় চার্জযোগ্য?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 34 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)]*  
   (ক) নিকেল-ক্যাডমিয়াম  
   (খ) মার্কারি  
   (গ) লোড এসিড  
   (ঘ) সোলার

   answer: ক — নিকেল-ক্যাডমিয়াম  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) nickel-cadmium.** The Ni-Cd cell is a sealed, dry-type cell that can be recharged many times.

   A cell is **primary** if it can be used only once, and **secondary** (rechargeable) if its chemical reaction can be reversed by charging. A **dry** cell keeps its electrolyte as a paste or sealed inside, so it does not leak.

   Ni-Cd cells use nickel oxide-hydroxide and cadmium electrodes with an alkaline electrolyte sealed inside the case. They give about **1.2 V** per cell and can be charged and discharged hundreds of times. So they are both dry (sealed) and rechargeable.

   Why the others are wrong:

   - **(খ) Mercury cell:** a dry cell, but primary — not rechargeable.
   - **(গ) Lead-acid cell (misprinted in the option):** rechargeable but **wet**, with liquid sulphuric acid.
   - **(ঘ) Solar cell:** converts light to electricity; it is not a storage battery.

   **Remember for the exam**

   | Cell | Rechargeable? | Dry or wet |
   |---|---|---|
   | Zinc-carbon | no | dry |
   | Mercury | no | dry |
   | Lead-acid | yes | wet |
   | Ni-Cd | yes | dry (sealed) |
   | Lithium-ion | yes | dry (sealed) |

   - Lead-acid: 2 V per cell; a 12 V car battery has 6 cells.
   - Ni-Cd shows the **memory effect** (loses capacity if often recharged before fully discharged); Ni-MH and Li-ion largely avoid it.

   </blockquote>
   </details>

11. **কোন ধরনের ম্যাটেরিয়ালের Permeability স্পেস এর তুলনায় কম?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Ferromagnetic  
   b) Paramagnetic  
   c) Diamagnetic  
   d) Bipolar

   answer: c — Diamagnetic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Diamagnetic.** Diamagnetic materials have relative permeability slightly less than 1, so their permeability is lower than that of free space.

   *Permeability* ($\mu$) tells how easily a material lets magnetic field lines pass through it. Free space (vacuum) has permeability $\mu_0$. We compare materials using **relative permeability** $\mu_r = \mu/\mu_0$, and *magnetic susceptibility* $\chi = \mu_r - 1$.

   **Diamagnetic** materials, when placed in a magnetic field, produce a weak magnetic field in the **opposite** direction. So they are weakly **repelled** by a magnet. Because they push field lines out a little, $\mu_r < 1$ and $\chi$ is small and **negative**. Examples: copper, silver, gold, water, bismuth (strongest common one). A superconductor is a perfect diamagnet ($\mu_r = 0$).

   Why the others are wrong:

   - **Ferromagnetic:** $\mu_r \gg 1$ (hundreds to thousands) — iron, nickel, cobalt.
   - **Paramagnetic:** $\mu_r$ slightly **more** than 1 — aluminium, platinum, oxygen.
   - **Bipolar:** not a class of magnetic material.

   **Remember for the exam**

   | Type | $\mu_r$ | Susceptibility $\chi$ | Behaviour in a field | Examples |
   |---|---|---|---|---|
   | Diamagnetic | slightly < 1 | small, negative | weakly repelled | Cu, Ag, Au, Bi, water |
   | Paramagnetic | slightly > 1 | small, positive | weakly attracted | Al, Pt, O₂ |
   | Ferromagnetic | ≫ 1 | large, positive | strongly attracted | Fe, Ni, Co |

   - Above the **Curie temperature**, a ferromagnetic material becomes paramagnetic.

   </blockquote>
   </details>

## Signals & Systems (17)

1. **Which of the following is an appropriate explanation of feedback control?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 880]*  
   (a) It performs control in a fixed order regardless of changes in the system.  
   (b) It performs control so that the output stays close to the target value.  
   (c) It performs control only when the system stops.  
   (d) It performs control without using the output information.

   answer: b — It performs control so that the output stays close to the target value.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It performs control so that the output stays close to the target value.** Feedback control measures the actual output, compares it with the target, and corrects the difference.

   **Why it is right**

   A *control system* makes a machine or process behave the way we want. In **feedback (closed-loop) control**:

   - The *reference input* (set point) is the target value, e.g. 25 °C on an air conditioner.
   - A *sensor* measures the actual output (the room temperature).
   - The *error detector* finds error = target − output.
   - The *controller* acts to make this error small.

   Because the output is fed back and checked all the time, the system corrects itself even when something disturbs it (a door opens, the load changes).

   ![Block diagram of a closed-loop control system: reference input goes to an error detector, then to the controller and the process; the output is fed back through a feedback block to the error detector](images/electrical-and-electronics-closed-loop-control-system.jpg)
   *Figure: Closed-loop (feedback) control system. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Doing steps in a fixed order whatever happens is *sequence control* (open loop), e.g. a washing-machine timer.
   - (c) Control that works only when the system stops is not feedback control.
   - (d) Not using output information is the definition of *open-loop* control.

   **Remember for the exam**

   | Point | Open loop | Closed loop (feedback) |
   |---|---|---|
   | Uses output to correct? | No | Yes |
   | Accuracy | Lower | Higher |
   | Handles disturbance | Poorly | Well |
   | Stability problem possible? | Rarely | Yes (can oscillate) |
   | Example | Toaster, traffic-light timer | AC thermostat, cruise control |

   - *Negative feedback* reduces error and is used in almost all control systems; *positive feedback* adds to the input and is used in oscillators.

   </blockquote>
   </details>

2. **Which one of the following is true for Entropy?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 857]*  
   (a) $\sum_i P_i \log_2 P_i$  
   (b) $-\sum_i \log_2 P_i$  
   (c) $-\sum_i P_i \log_2 P_i$  
   (d) None

   answer: c — $-\sum_i P_i \log_2 P_i$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) $-\sum_i P_i \log_2 P_i$.** This is Shannon's entropy: the average information carried by one symbol of a source.

   **Why it is right**

   In information theory, the *information* of a symbol with probability $P_i$ is $I_i = \log_2 \frac{1}{P_i} = -\log_2 P_i$ bits. A rare symbol carries more information than a common one.

   *Entropy* (H) is the **average** information per symbol, so each symbol's information is weighted by how often it appears:

   $$H = \sum_i P_i \cdot (-\log_2 P_i) = -\sum_i P_i \log_2 P_i \ \text{bits/symbol}$$

   The minus sign is needed because every probability is between 0 and 1, so $\log_2 P_i$ is negative. The minus sign makes H positive.

   Example: a fair coin, $P = 0.5$ each → $H = -(0.5\log_2 0.5 + 0.5\log_2 0.5) = 1$ bit.

   **Why the other options are wrong**

   - (a) Without the minus sign the result is negative, but entropy can never be negative.
   - (b) It forgets to weight each term by $P_i$, so it is not an average.
   - (d) Wrong, because (c) is the standard formula.

   **Remember for the exam**

   - Unit: **bits** when the log base is 2 (nats for base e).
   - Entropy is **maximum** when all M symbols are equally likely: $H_{max} = \log_2 M$.
   - Entropy is **zero** when one symbol is certain ($P = 1$).
   - Information rate $R = r \times H$ (r = symbols per second).
   - Shannon channel capacity: $C = B\log_2(1 + S/N)$.

   </blockquote>
   </details>

3. **The transfer function of an LTI system is given as \frac{1}{s+2}. What is the value of its impulse response at t=0?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 52 (ET: N/A)]*  
   (ক) 0.0  
   (খ) 0.689  
   (গ) 1.0  
   (ঘ) 1.5

   answer: গ — 1.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) 1.0.** The impulse response is the inverse Laplace transform of the transfer function. For $\frac{1}{s+2}$ it is $h(t) = e^{-2t}$, and $h(0) = e^0 = 1$.

   **Why it is right**

   For an *LTI system* (linear, time-invariant), the **transfer function** $H(s)$ is the Laplace transform of the **impulse response** $h(t)$ — the output when the input is a very short spike (unit impulse).

   So to get $h(t)$, take the inverse Laplace transform:

   - Standard pair: $e^{-at}u(t) \leftrightarrow \dfrac{1}{s+a}$
   - Here $a = 2$, so $h(t) = e^{-2t}$ for $t \ge 0$.
   - At $t = 0$: $h(0) = e^{0} = 1$.

   Check with the *initial value theorem*: $h(0^+) = \lim_{s\to\infty} s\,H(s) = \lim_{s\to\infty} \dfrac{s}{s+2} = 1$. Same answer.

   **Why the other options are wrong**

   - (ক) 0 — that is the final value, as $t \to \infty$, not the value at $t = 0$.
   - (খ) 0.689 and (ঘ) 1.5 — no step of the calculation gives these values.

   **Remember for the exam**

   | Time function | Laplace transform |
   |---|---|
   | $\delta(t)$ (impulse) | 1 |
   | $u(t)$ (unit step) | $1/s$ |
   | $t\,u(t)$ (ramp) | $1/s^2$ |
   | $e^{-at}u(t)$ | $1/(s+a)$ |
   | $\sin\omega t$ | $\omega/(s^2+\omega^2)$ |

   - Initial value: $f(0^+) = \lim_{s\to\infty} sF(s)$; final value: $f(\infty) = \lim_{s\to 0} sF(s)$.

   </blockquote>
   </details>

4. **A loss-less transmission line has L=8.5\text{ nH/m} and C=300\text{ pF/m}. What is the characteristic impedance of the line?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 52 (ET: N/A)]*  
   (ক) 50\Omega  
   (খ) 5.32\Omega  
   (গ) 8.92\Omega  
   (ঘ) 4.32\Omega

   answer: খ — 5.32\Omega  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) 5.32 Ω.** For a lossless line, $Z_0 = \sqrt{L/C}$, and with the given values this is about 5.32 Ω.

   **Why it is right**

   A *transmission line* has inductance L and capacitance C spread along its length (given per metre). Its **characteristic impedance** $Z_0$ is the ratio of voltage to current of a wave travelling on the line. In general:

   $$Z_0 = \sqrt{\frac{R + j\omega L}{G + j\omega C}}$$

   For a *lossless* line, R = 0 and G = 0, so it becomes simply $Z_0 = \sqrt{L/C}$.

   **Calculation**

   Step 1: $L = 8.5\ \text{nH/m} = 8.5\times10^{-9}$ H/m, $C = 300\ \text{pF/m} = 300\times10^{-12}$ F/m.

   Step 2: $\dfrac{L}{C} = \dfrac{8.5\times10^{-9}}{300\times10^{-12}} = 28.33$

   Step 3: $Z_0 = \sqrt{28.33} \approx 5.32\ \Omega$

   **Why the other options are wrong**

   - (ক) 50 Ω is the usual coaxial-cable value, but it does not come from these L and C.
   - (গ) 8.92 Ω and (ঘ) 4.32 Ω come from arithmetic slips, not from $\sqrt{L/C}$.

   **Remember for the exam**

   - Lossless line: $Z_0 = \sqrt{L/C}$; phase velocity $v = 1/\sqrt{LC}$.
   - Common values: coaxial cable 50 Ω or 75 Ω, twisted pair about 100 Ω, open-wire line 300–600 Ω.
   - A line ended in $Z_L = Z_0$ is *matched*: no reflection, VSWR = 1.
   - Reflection coefficient: $\Gamma = \dfrac{Z_L - Z_0}{Z_L + Z_0}$.

   </blockquote>
   </details>

5. **A voltage source supplies a signal of constant amplitude from 0 to 40kHz to a RC filter (low-pass). The load resistor experiences the maximum voltage at ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 53 (ET: N/A)]*  
   (ক) 10\text{kHz}  
   (খ) 40\text{kHz}  
   (গ) 18\text{kHz}  
   (ঘ) DC

   answer: ঘ — DC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) DC.** A low-pass RC filter lets low frequencies through and weakens high ones, so the output (load) voltage is largest at the lowest frequency, which is DC (0 Hz).

   **Why it is right**

   In an RC low-pass filter the resistor R is in series and the capacitor C is across the output. A capacitor's opposition to AC, its *reactance*, is

   $$X_C = \frac{1}{2\pi f C}$$

   - At **DC (f = 0)**, $X_C$ is infinite, so the capacitor acts like an open circuit and almost the full input voltage appears at the output.
   - As f rises, $X_C$ falls, the capacitor shorts more of the signal, and the output drops.

   The gain is $\dfrac{V_{out}}{V_{in}} = \dfrac{1}{\sqrt{1 + (f/f_c)^2}}$, which is largest (= 1) at $f = 0$ and keeps falling. So in the 0–40 kHz sweep the maximum is at DC.

   **Why the other options are wrong**

   - (ক) 10 kHz, (গ) 18 kHz and (খ) 40 kHz are all above 0 Hz, so the filter weakens them more. 40 kHz gives the **minimum** output, not the maximum.

   **Remember for the exam**

   | Filter | Passes | Max output at |
   |---|---|---|
   | Low-pass | below $f_c$ | DC / low frequency |
   | High-pass | above $f_c$ | high frequency |
   | Band-pass | between $f_L$ and $f_H$ | centre frequency |
   | Band-stop (notch) | all except one band | outside the stop band |

   - Cut-off frequency of an RC filter: $f_c = \dfrac{1}{2\pi RC}$; at $f_c$ the output is 0.707 of the input (−3 dB).

   </blockquote>
   </details>

6. **অ্যাম্প্লিচিউড মডুলেশনে কি ঘটে?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 34 (ET: BUET)]*  
   (ক) সিগন্যালের অ্যাম্প্লিচিউড পরিবর্তিত হয়  
   (খ) সিগন্যালের ফ্রিকুয়েন্সি পরিবর্তিত হয়  
   (গ) ক্যারিয়ার অ্যাম্প্লিচিউড পরিবর্তিত হয়  
   (ঘ) ক্যারিয়ার ফ্রিকুয়েন্সি পরিবর্তিত হয়  
   **Ans: গ**

   answer: গ — ক্যারিয়ার অ্যাম্প্লিচিউড পরিবর্তিত হয়  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) The carrier amplitude changes.** In amplitude modulation (AM), the amplitude (height) of the high-frequency carrier wave is changed in step with the message signal, while the carrier frequency stays fixed.

   **Why it is right**

   *Modulation* means putting a low-frequency message (voice, music) onto a high-frequency *carrier* wave so it can travel far through the air. In **AM**:

   - The **message signal** is the information we want to send.
   - The **carrier signal** is a steady high-frequency sine wave.
   - The modulator changes the **carrier's amplitude** so that its outline (*envelope*) follows the shape of the message.

   The carrier frequency and phase do not change. At the receiver, the envelope is detected to recover the message.

   ![Three waveforms: a low-frequency message signal, a high-frequency carrier signal, and the amplitude-modulated signal whose envelope follows the message](images/electrical-and-electronics-amplitude-modulation-waveforms.png)
   *Figure: Message, carrier and amplitude-modulated signal. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (ক) The message signal itself is not changed; it is what changes the carrier.
   - (খ) The signal's frequency is not changed by AM.
   - (ঘ) Changing the carrier frequency is *frequency modulation* (FM).

   **Remember for the exam**

   | Type | What of the carrier changes |
   |---|---|
   | AM | amplitude |
   | FM | frequency |
   | PM | phase |
   | ASK / FSK / PSK | digital versions of AM / FM / PM |

   - Modulation index $m = A_m / A_c$; $m > 1$ causes over-modulation (distortion).
   - AM bandwidth $= 2f_m$; AM radio (medium wave) is about 530–1700 kHz.
   - AM is more affected by noise than FM.

   </blockquote>
   </details>

7. **Which of the following statement holds true for the divergence of electric and magnetic flux densities?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) Both are zero  
   (খ) These are zero for static flux densities but non-zero for time-varying flux densities  
   (গ) It is zero for electric flux densities  
   (ঘ) It is zero for magnetic flux densities.

   answer: ঘ — It is zero for magnetic flux densities.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) It is zero for magnetic flux densities.** Maxwell's equations say $\nabla\cdot\mathbf{B} = 0$ always, while $\nabla\cdot\mathbf{D} = \rho_v$, which is not zero where there is charge.

   **Why it is right**

   *Divergence* ($\nabla\cdot$) measures how much a field "flows out" of a tiny point, like water coming out of a source.

   - **Electric flux density D**: Gauss's law gives $\nabla\cdot\mathbf{D} = \rho_v$ (volume charge density). Electric field lines start on positive charges and end on negative charges, so where charge exists the divergence is non-zero.
   - **Magnetic flux density B**: Gauss's law for magnetism gives $\nabla\cdot\mathbf{B} = 0$. No *magnetic monopole* (a lone north or south pole) has ever been found. Magnetic field lines always form closed loops, so the net flux out of any closed surface is zero.

   This holds for both static and time-varying fields.

   **Why the other options are wrong**

   - (ক) D's divergence is not zero when charge is present.
   - (খ) $\nabla\cdot\mathbf{B} = 0$ is true for time-varying fields too; time variation appears in the curl equations, not the divergence ones.
   - (গ) It is the magnetic one that is always zero, not the electric one.

   **Remember for the exam**

   | Maxwell's equation (point form) | Name |
   |---|---|
   | $\nabla\cdot\mathbf{D} = \rho_v$ | Gauss's law (electric) |
   | $\nabla\cdot\mathbf{B} = 0$ | Gauss's law for magnetism |
   | $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ | Faraday's law |
   | $\nabla\times\mathbf{H} = \mathbf{J} + \partial\mathbf{D}/\partial t$ | Ampère–Maxwell law |

   - A field with zero divergence is called *solenoidal*; a field with zero curl is called *irrotational*.

   </blockquote>
   </details>

8. **একটি সূষম সাইন তরঙ্গের পিক-টু-পিক ভোল্টেজ ২০ ভোল্ট হলে-** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 34 (ET: BUET)]*  
   (ক) তরঙ্গটির গড়মান ১০ ভোল্ট  
   (খ) তরঙ্গটির গড়মান ৭.০৭ ভোল্ট  
   (গ) তরঙ্গটির আর.এম.এস মান ৬.৩৭ ভোল্ট  
   (ঘ) তরঙ্গটির আর.এম.এস মান ১৪.১৪ ভোল্ট  
   **Ans: ঘ**

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the printed options is correct.** For a sine wave with peak-to-peak voltage 20 V, the peak is 10 V, so the **RMS value is 7.07 V** and the **average value (over a half-cycle) is 6.37 V**. Options (খ) and (গ) show these two numbers but with the labels swapped.

   **Step-by-step calculation.** A *sine wave* goes up to $+V_m$ and down to $-V_m$. Its *peak-to-peak* value is the full distance between them, $V_{pp} = 2V_m$.

   - Step 1: $V_m = V_{pp}/2 = 20/2 = 10$ V.
   - Step 2: RMS value (the DC value that gives the same heating) $V_{rms} = V_m/\sqrt{2} = 0.707 \times 10 = 7.07$ V.
   - Step 3: Average value over one half-cycle $V_{avg} = 2V_m/\pi = 0.637 \times 10 = 6.37$ V.
   - The average over a full cycle of a sine wave is 0.

   **Checking each option:**
   - (ক) Average 10 V is wrong; 10 V is the peak.
   - (খ) Average 7.07 V is wrong; 7.07 V is the RMS value.
   - (গ) RMS 6.37 V is wrong; 6.37 V is the average value.
   - (ঘ) RMS 14.14 V would be right only if 20 V were the **peak** ($20 \times 0.707 = 14.14$). The printed key (ঘ) assumes this, but the question clearly says peak-to-peak.

   **Remember for the exam:**

   | Quantity | Formula | Ratio |
   |---|---|---|
   | Peak-to-peak | $2V_m$ | - |
   | RMS | $V_m/\sqrt{2}$ | 0.707 $V_m$ |
   | Average (half-cycle) | $2V_m/\pi$ | 0.637 $V_m$ |
   | Form factor | $V_{rms}/V_{avg}$ | 1.11 |
   | Peak (crest) factor | $V_m/V_{rms}$ | 1.414 |

   </blockquote>
   </details>

9. **একটি তরঙ্গের পিরিয়ড ১০ মিলি সেকেন্ড হলে এটির ফ্রিকুয়েন্সি কত?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 34 (ET: BUET)]*  
   (ক) ১০ হার্টজ  
   (খ) ২০ হার্টজ  
   (গ) ৫০ হার্টজ  
   (ঘ) ১০০ হার্টজ  
   **Ans: ঘ**

   answer: ঘ — ১০০ হার্টজ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) ১০০ হার্টজ (100 Hz).** Frequency is the reciprocal of the period: $f = 1/T = 1/0.010\ \text{s} = 100$ Hz.

   **How to work it out.** The *period* $T$ is the time a wave takes to complete one full cycle. The *frequency* $f$ is the number of cycles in one second, measured in hertz (Hz). Since one cycle takes $T$ seconds, the number of cycles per second is $1/T$.

   - Step 1: Convert the period to seconds: 10 ms = 10 × 10⁻³ s = 0.01 s.
   - Step 2: $f = 1/T = 1/0.01 = 100$ Hz.

   **Why the other options are wrong:**
   - (ক) 10 Hz would need a period of 100 ms.
   - (খ) 20 Hz would need a period of 50 ms.
   - (গ) 50 Hz would need a period of 20 ms (this is the Bangladesh mains frequency).

   **Remember for the exam:**

   | Frequency | Period |
   |---|---|
   | 50 Hz (Bangladesh, UK, India mains) | 20 ms |
   | 60 Hz (USA mains) | 16.67 ms |
   | 100 Hz | 10 ms |
   | 1 kHz | 1 ms |
   | 1 MHz | 1 µs |

   - Angular frequency $\omega = 2\pi f$; for 50 Hz, $\omega \approx 314$ rad/s.
   - The output ripple of a full-wave rectifier on 50 Hz mains is 100 Hz.

   </blockquote>
   </details>

10. **ঢাকা বেতার কেন্দ্র মিডিয়াম ওয়েভে 630Hz এ অনুষ্ঠান সম্প্রচার করে। রেডিও তরঙ্গে বেগ 3 \times 10^8\text{ ms}^{-1} হলে তরঙ্গ। দৈর্ঘ্য কত হবে?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. 476190m  
   B. 476.19m  
   C. 476190cm  
   D. 476.19cm

   answer: A — 476190m  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) 476190 m (for 630 Hz exactly as printed).** Wavelength = wave speed ÷ frequency, so $\lambda = \dfrac{3\times10^8}{630} \approx 476190$ m.

   **Why it is right**

   The *wavelength* (λ) is the distance a wave covers in one full cycle. The *frequency* (f) is how many cycles pass in one second. Their product is the wave speed:

   $$v = f\lambda \quad\Rightarrow\quad \lambda = \frac{v}{f}$$

   Radio waves travel at the speed of light, $c = 3\times10^8$ m/s.

   Step 1: $f = 630$ Hz (as printed).

   Step 2: $\lambda = \dfrac{3\times10^8}{630} = 476190.48$ m ≈ **476190 m** → option A.

   **A warning about the unit:** real medium-wave radio uses frequencies in **kHz**, and Dhaka Betar's medium-wave channel was 630 **kHz**. With $f = 630\times10^3$ Hz, $\lambda = 476.19$ m, which is option B. Option B is in the list exactly for that reading. If the exam paper says kHz, choose B; with Hz as printed here, choose A.

   **Why the other options are wrong (for 630 Hz)**

   - B) 476.19 m — this is the answer for 630 kHz, 1000 times too small for 630 Hz.
   - C) 476190 cm — right number, wrong unit (that is only 4761.9 m).
   - D) 476.19 cm — wrong number and wrong unit.

   **Remember for the exam**

   | Band | Frequency | Wavelength |
   |---|---|---|
   | Medium wave (AM radio) | 300 kHz – 3 MHz | 1000 m – 100 m |
   | Short wave | 3 – 30 MHz | 100 m – 10 m |
   | VHF (FM radio) | 30 – 300 MHz | 10 m – 1 m |

   - $\lambda = c/f$, with $c = 3\times10^8$ m/s. Higher frequency means shorter wavelength.

   </blockquote>
   </details>

11. **What is the output power in watts of the following three-stage system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 186 (ET: N/A)]*  
   a) 0.431\text{ Watt}  
   b) 0.5\text{ Watt}  
   c) 18\text{ Watt}  
   d) 0.0631\text{ Watt}

   answer: d — 0.0631\text{ Watt}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 0.0631 Watt** — assuming the standard figure for this question. The figure is missing from this entry. The same question, with the same four options, appears elsewhere in this bank with this figure:

   ```text
   Pin = -12 dBm ===> [ 40 dB ] ===> [ -35 dB ] ===> [ 25 dB ] ===> Pout
   ```

   **Why it is right**

   A *decibel (dB)* expresses a power ratio on a log scale: gain in dB = $10\log_{10}(P_{out}/P_{in})$. *dBm* is power measured against 1 mW: $P(\text{dBm}) = 10\log_{10}\dfrac{P}{1\ \text{mW}}$.

   The big advantage of dB is that for stages in a chain (a *cascade*), you simply **add** the gains (a loss is a negative gain):

   Step 1: Total gain = 40 − 35 + 25 = 30 dB.

   Step 2: Output level = −12 dBm + 30 dB = **18 dBm**.

   Step 3: Convert to watts: $P = 1\ \text{mW} \times 10^{18/10} = 63.1$ mW = **0.0631 W**.

   **Why the other options are wrong**

   - (c) 18 W — 18 is the output in **dBm**, not in watts; a dB number cannot be read as watts.
   - (a) 0.431 W and (b) 0.5 W — they do not come from 18 dBm.

   **Remember for the exam**

   | dBm | Power |
   |---|---|
   | 0 dBm | 1 mW |
   | 10 dBm | 10 mW |
   | 20 dBm | 100 mW |
   | 30 dBm | 1 W |
   | −30 dBm | 1 μW |

   - +3 dB ≈ double the power, −3 dB ≈ half the power.
   - In a cascade: total gain (dB) = sum of stage gains (dB); in plain ratios you multiply.

   </blockquote>
   </details>

12. **A sine wave is offset 1/6 cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1006]*  
   (a) 60° and 1.046 rad  
   (b) 30° and 0.5236 rad  
   (c) 90° and 2.046 rad  
   (d) 360° and 6.2832 rad

   answer: a — 60° and 1.046 rad  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 60° and 1.046 rad.** One full cycle is 360° (or $2\pi$ radians), so 1/6 of a cycle is 60°, which equals $\pi/3 \approx 1.047$ rad.

   **Why it is right**

   The *phase* of a sine wave tells you how far the wave is shifted from a reference point (here, time 0). The shift is measured as a fraction of one full cycle:

   Step 1: In degrees: $\dfrac{1}{6}\times 360^\circ = 60^\circ$

   Step 2: In radians: $60^\circ \times \dfrac{\pi}{180^\circ} = \dfrac{\pi}{3} \approx 1.047$ rad

   Option (a) prints 1.046 rad, which is a tiny rounding slip of 1.047, so (a) is still the intended answer.

   **Why the other options are wrong**

   - (b) 30° and 0.5236 rad is **1/12** of a cycle.
   - (c) 90° is 1/4 cycle, and 90° is 1.571 rad, not 2.046 rad.
   - (d) 360° and 6.2832 rad is a **full** cycle.

   **Remember for the exam**

   | Fraction of a cycle | Degrees | Radians |
   |---|---|---|
   | 1/12 | 30° | $\pi/6$ = 0.5236 |
   | 1/6 | 60° | $\pi/3$ = 1.047 |
   | 1/4 | 90° | $\pi/2$ = 1.571 |
   | 1/2 | 180° | $\pi$ = 3.1416 |
   | 1 | 360° | $2\pi$ = 6.2832 |

   - Degrees → radians: multiply by $\pi/180$; 1 rad ≈ 57.3°.
   - Phase shift from a time shift: $\phi = 360^\circ \times \dfrac{\Delta t}{T}$.

   </blockquote>
   </details>

13. **What is the output power in watts of the following three-stage system?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 995]*
   ```text
   Pin = -12 dBm ===> [ 40 dB ] ===> [ -35 dB ] ===> [ 25 dB ] ===> Pout
   ```

   (a) 0.431 Watt  
   (b) 0.5 Watt  
   (c) 18 Watt  
   (d) 0.0631 Watt

   answer: d — 0.0631 Watt  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 0.0631 Watt.** In a cascade of stages, decibel gains and losses simply add: −12 + 40 − 35 + 25 = 18 dBm, and 18 dBm = 63.1 mW = 0.0631 W.

   **Why it is right**

   A *decibel (dB)* is a log-scale way to write a power ratio: gain (dB) $= 10\log_{10}(P_{out}/P_{in})$. *dBm* means power measured against 1 milliwatt: $P(\text{dBm}) = 10\log_{10}\dfrac{P}{1\ \text{mW}}$.

   Because logs turn multiplication into addition, for stages in series (a *cascade*) you just add the dB values. A loss is a negative gain.

   Step 1: Total gain = 40 + (−35) + 25 = 30 dB.

   Step 2: $P_{out}$ = −12 dBm + 30 dB = **18 dBm**.

   Step 3: Convert dBm to watts: $P = 1\ \text{mW}\times10^{18/10} = 1\ \text{mW}\times 63.1 = 63.1$ mW = **0.0631 W**.

   **Why the other options are wrong**

   - (c) 18 W — 18 is the answer in **dBm**; reading it as watts is a common trap.
   - (a) 0.431 W and (b) 0.5 W — neither equals 18 dBm.

   **Remember for the exam**

   | dBm | Power |
   |---|---|
   | 0 dBm | 1 mW |
   | 10 dBm | 10 mW |
   | 20 dBm | 100 mW |
   | 30 dBm | 1 W |
   | −30 dBm | 1 μW |

   - +3 dB ≈ double the power; −3 dB ≈ half the power; +10 dB = 10 times.
   - dBW = dBm − 30 (so 18 dBm = −12 dBW).
   - For voltage ratios use $20\log_{10}(V_2/V_1)$.

   </blockquote>
   </details>

14. **সিগন্যালের পারস্পরিক রূপান্তর করে-** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 218 (ET: N/A)]*  
   A) মডেম  
   B) হাব  
   C) রাউটার  
   D) গেটওয়ে

   answer: A — মডেম  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Modem.** A modem converts the computer's digital signal into an analog signal for the telephone/cable line, and converts the analog signal back into digital at the other end.

   **Why it is right**

   *Modem* is short for **MO**dulator–**DEM**odulator.

   - **Modulation** (sending side): digital bits (0 and 1) are turned into an analog wave that can travel over a phone line or cable.
   - **Demodulation** (receiving side): the analog wave is turned back into digital bits for the computer.

   Because it converts signals in both directions (digital ↔ analog), it is the device that does "mutual conversion of signals".

   **Why the other options are wrong**

   - B) Hub — a simple device that repeats incoming data to all ports in a LAN; it does no signal conversion.
   - C) Router — forwards data packets between different networks using IP addresses.
   - D) Gateway — connects networks that use different **protocols** (it translates protocols, not analog/digital signals).

   **Remember for the exam**

   | Device | Main job | OSI layer |
   |---|---|---|
   | Modem | digital ↔ analog conversion | Physical |
   | Hub / Repeater | repeats signals | Physical |
   | Switch / Bridge | forwards by MAC address | Data link |
   | Router | forwards by IP address | Network |
   | Gateway | protocol conversion | All layers (up to Application) |

   - Modem speed is measured in **bps** (bits per second); *baud* is symbols per second.

   </blockquote>
   </details>

15. **একটি ওয়েভ এক সাইকেল এ যে দূরত্ব অতিক্রম করে তাকে বলে-** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 219 (ET: N/A)]*  
   A) Frequency  
   B) Cycle  
   C) Wave length  
   D) None

   answer: C — Wave length  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Wave length.** Wavelength (λ) is the distance a wave travels during one complete cycle, for example from one crest to the next crest.

   **Why it is right**

   A wave repeats itself. One full repetition is called a *cycle*. The length of space covered by one cycle is the **wavelength**, written λ (lambda) and measured in metres.

   It is linked to speed and frequency by:

   $$v = f\lambda$$

   **Why the other options are wrong**

   - A) Frequency — the **number** of cycles per second (unit hertz, Hz), not a distance.
   - B) Cycle — one complete repetition of the wave itself, not the distance covered.
   - D) None — wrong, because C is correct.

   **Remember for the exam**

   | Term | Meaning | Unit |
   |---|---|---|
   | Wavelength (λ) | distance of one cycle | metre |
   | Frequency (f) | cycles per second | Hz |
   | Time period (T) | time of one cycle, $T = 1/f$ | second |
   | Amplitude | maximum height from the centre line | depends on wave |
   | Speed (v) | $v = f\lambda$ | m/s |

   </blockquote>
   </details>

16. **The unit-impulse response of a system is given by c(t) = 0.5e^{-0.5t}. Its transformer function is-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) 1/(s+2)  
   (b) 1/(1+2s)  
   (c) 2/(1+2s)  
   (d) 2/(s+2)

   answer: b — 1/(1+2s)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1/(1+2s).** The transfer function is the Laplace transform of the impulse response: $\mathcal{L}\{0.5e^{-0.5t}\} = \dfrac{0.5}{s+0.5} = \dfrac{1}{2s+1}$.

   **Why it is right**

   For an LTI system, the *transfer function* $G(s)$ equals the Laplace transform of the *unit-impulse response* $c(t)$ (the output when the input is a unit impulse, whose transform is 1).

   Step 1: Use the pair $e^{-at} \leftrightarrow \dfrac{1}{s+a}$ with $a = 0.5$:

   $$\mathcal{L}\{0.5e^{-0.5t}\} = \frac{0.5}{s + 0.5}$$

   Step 2: Multiply top and bottom by 2:

   $$G(s) = \frac{1}{2s + 1} = \frac{1}{1 + 2s}$$

   This is a first-order system with time constant $\tau = 2$ s.

   (The question says "transformer function"; it means *transfer function*.)

   **Why the other options are wrong**

   - (a) $1/(s+2)$ gives $e^{-2t}$ — wrong exponent.
   - (c) $2/(1+2s)$ gives $e^{-0.5t}$ — twice the given response.
   - (d) $2/(s+2)$ gives $2e^{-2t}$ — wrong exponent and gain.

   **Remember for the exam**

   - Transfer function = $\dfrac{C(s)}{R(s)}$ with all initial conditions zero.
   - Impulse response = inverse Laplace of the transfer function.
   - Step response = inverse Laplace of $G(s)/s$.
   - First-order form $\dfrac{K}{1 + \tau s}$: K = DC gain, τ = time constant.

   </blockquote>
   </details>

17. **A filter having a single continuous transmission band with neither the upper nor the lower cutoff frequencies is zero or infinite is called-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) Band pass filter  
   (b) Low pass filter  
   (c) High pass filter  
   (d) Band stop filter

   answer: a — Band pass filter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Band pass filter.** A band-pass filter has one continuous pass band whose lower cut-off frequency is not zero and whose upper cut-off frequency is not infinite.

   **Why it is right**

   A *filter* passes some frequencies (the *pass band*) and blocks others (the *stop band*). The edges of the pass band are the *cut-off frequencies*.

   - In a **band-pass filter**, signals pass only between a lower cut-off $f_L$ and an upper cut-off $f_H$, and both are finite, non-zero values. Example: a radio tuner that passes only one station's band.

   So "a single continuous transmission band where neither cut-off is zero or infinite" is exactly a band-pass filter.

   **Why the other options are wrong**

   - (b) Low-pass — its pass band starts at **zero** (DC) and goes up to $f_c$.
   - (c) High-pass — its pass band goes from $f_c$ up to **infinity**.
   - (d) Band-stop — it blocks one band and passes two bands (below and above), so the pass region is not one continuous band.

   **Remember for the exam**

   | Filter | Pass band | Lower cut-off | Upper cut-off |
   |---|---|---|---|
   | Low-pass | 0 to $f_c$ | 0 | $f_c$ |
   | High-pass | $f_c$ to ∞ | $f_c$ | ∞ |
   | Band-pass | $f_L$ to $f_H$ | finite, non-zero | finite |
   | Band-stop (notch) | all except $f_L$–$f_H$ | — | — |

   - Bandwidth of a band-pass filter: $BW = f_H - f_L$; centre frequency $f_0 = \sqrt{f_L f_H}$.

   </blockquote>
   </details>

## Power Systems & Generation (16)

1. **The power factor of a purely resistive load is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) 1  
   (b) 0  
   (c) -1  
   (d) ∞

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1.** In a purely resistive load the current is in phase with the voltage, so the phase angle is 0° and the power factor is $\cos 0° = 1$ (unity).

   **Why it is right.** *Power factor* (PF) is the ratio of *real power* (watts actually used) to *apparent power* (volts × amps): $\text{PF} = P/S = \cos\phi$, where $\phi$ is the angle between the voltage and current waves. A resistor does not store energy, so its current rises and falls exactly together with the voltage. That gives $\phi = 0°$ and PF = 1. All the supplied power is turned into heat; there is no *reactive power*.

   **Why the other options are wrong:**
   - (b) 0 is the power factor of a **pure inductor or pure capacitor**, where current is 90° out of phase with voltage.
   - (c) −1 would mean $\phi = 180°$, so the load would be sending power back to the source. A resistor never does that. Power factor of an ordinary load lies between 0 and 1. The book key (c) is wrong.
   - (d) Power factor can never be infinite; it is a cosine, so it can never be more than 1.

   **Remember for the exam:**

   | Load | Phase angle $\phi$ | PF | Current |
   |---|---|---|---|
   | Pure resistive | 0° | 1 (unity) | in phase |
   | Pure inductive | 90° | 0 lagging | lags voltage |
   | Pure capacitive | 90° | 0 leading | leads voltage |
   | R-L (motors) | 0°–90° | between 0 and 1, lagging | lags |

   - Low power factor is improved by adding **capacitors** (or a synchronous condenser) in parallel.

   </blockquote>
   </details>

2. **For the protection of transformer, harmonic restraint is used to guard against ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 53 (ET: N/A)]*  
   (ক) Magnetizing inrush current  
   (খ) Unbalanced operation  
   (গ) Lightning  
   (ঘ) Switching over voltage

   answer: ক — Magnetizing inrush current  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Magnetizing inrush current.** Harmonic restraint stops the transformer's differential relay from tripping falsely on the large inrush current that flows when the transformer is first switched on.

   **Why it is right.** A transformer's main protection is a *differential relay*. It compares the current entering the primary with the current leaving the secondary. If they do not match, it assumes an internal fault and trips. When an unloaded transformer is **energised**, its core can saturate for a short time and draw a big *magnetizing inrush current*, sometimes 6 to 10 times full-load current. This current flows only in the primary, so the relay sees a large difference and would trip even though there is no fault. Inrush current has a very distorted shape and is rich in the **second harmonic** (100 Hz on a 50 Hz system), while a real fault current is mostly pure 50 Hz. A *harmonic restraint* relay measures the second-harmonic content and blocks tripping when it is high.

   **Why the other options are wrong:**
   - (খ) Unbalanced operation is handled by negative-sequence protection, not harmonic restraint.
   - (গ) Lightning surges are handled by **lightning arresters** (surge arresters).
   - (ঘ) Switching over-voltages are handled by surge arresters and insulation coordination.

   **Remember for the exam:**
   - Differential protection = main protection of large transformers (and generators).
   - Second harmonic restraint → inrush current; **fifth harmonic** restraint → over-excitation (over-fluxing).
   - **Buchholz relay** protects oil-immersed transformers against internal faults (gas build-up).
   - Percentage (biased) differential relays tolerate CT mismatch and tap-changer errors.

   </blockquote>
   </details>

3. **A 4-pole 50Hz induction motor running at 1300 rpm. The speed of stator magnetic field with respect to rotor is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 53 (ET: N/A)]*  
   (ক) 1500\text{rpm}  
   (খ) 200\text{ rpm}  
   (গ) 1300\text{ rpm}  
   (ঘ) 300\text{ rpm}

   answer: খ — 200\text{ rpm}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) 200 rpm.** The stator field turns at the synchronous speed of 1500 rpm, and the rotor turns at 1300 rpm, so relative to the rotor the field moves at $1500 - 1300 = 200$ rpm.

   **Step-by-step.** In an *induction motor*, the stator winding creates a magnetic field that rotates at the *synchronous speed* $N_s$:

   - Step 1: $N_s = \dfrac{120 f}{P} = \dfrac{120 \times 50}{4} = 1500$ rpm.
   - Step 2: The rotor speed is $N = 1300$ rpm.
   - Step 3: Speed of the stator field as seen from the rotor = $N_s - N = 1500 - 1300 = 200$ rpm. This difference is called the *slip speed*.
   - Step 4 (extra): Slip $s = (N_s - N)/N_s = 200/1500 \approx 0.133$ (13.3%).

   The rotor must always be slower than the field. If it turned at $N_s$, the field would not cut the rotor bars, no current would be induced, and no torque would be produced.

   **Why the other options are wrong:**
   - (ক) 1500 rpm is the field speed relative to the **stator** (ground), not the rotor.
   - (গ) 1300 rpm is the rotor's own speed.
   - (ঘ) 300 rpm does not come from the given data.

   **Remember for the exam:**
   - Stator field w.r.t. stator = $N_s$; w.r.t. rotor = $sN_s$.
   - Rotor field w.r.t. rotor = $sN_s$; w.r.t. stator = $N_s$ (stator and rotor fields are stationary to each other).
   - Rotor current frequency $f_r = s f = 0.133 \times 50 \approx 6.7$ Hz.
   - Synchronous speeds on 50 Hz: 2-pole 3000, 4-pole 1500, 6-pole 1000, 8-pole 750 rpm.

   </blockquote>
   </details>

4. **A nuclear power plant is invariably used as a ______ plant.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 55 (ET: N/A)]*  
   (ক) Peak load  
   (খ) Base load  
   (গ) Standby  
   (ঘ) Spinning reserve

   answer: খ — Base load  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Base load.** A nuclear power plant is run as a base load plant: it supplies the steady minimum demand of the grid 24 hours a day.

   **Why it is right.** The *load curve* of a grid has a lower part that never goes away (the *base load*) and an upper part that rises and falls during the day (the *peak load*). A nuclear plant has a **very high capital cost** but a **very low fuel cost**. It is most economical when it runs at full output all the time, so the high building cost is spread over as many units of energy as possible. Its reactor and turbines are also slow to change output and to start or stop. Both reasons make it a natural base load plant. Large coal plants and run-of-river hydro plants are used in the same role.

   **Why the other options are wrong:**
   - (ক) Peak load plants must start and change output quickly; gas turbines, diesel plants and pumped-storage hydro do this job.
   - (গ) Standby plants sit idle most of the time, which wastes a nuclear plant's huge investment.
   - (ঘ) Spinning reserve is spare capacity kept running at part load to meet sudden demand; again a poor fit for a nuclear plant.

   **Remember for the exam:**

   | Plant | Usual role | Reason |
   |---|---|---|
   | Nuclear | Base load | high capital, low fuel cost, slow response |
   | Steam (coal) | Base load | low running cost, slow start |
   | Hydro (with reservoir) | Base or peak | starts in minutes |
   | Gas turbine | Peak load | quick start |
   | Diesel | Peak / standby | quick start, high fuel cost |
   | Pumped storage | Peak load | stores off-peak energy |

   </blockquote>
   </details>

5. **In a 3-phase power measurement by two-wattmeters method, both wattmeters have identical reading. The power factor of the load is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 56 (ET: N/A)]*  
   (ক) Unity  
   (খ) 0.8 lagging  
   (গ) 0.8 leading  
   (ঘ) Zero

   answer: ক — Unity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Unity.** When both wattmeters show the same reading, the phase angle is 0°, so the power factor is 1 (unity).

   **Why it is right.** The *two-wattmeter method* measures the total power of a 3-phase, 3-wire load using just two wattmeters. For a balanced load:

   - $W_1 = V_L I_L \cos(30° - \phi)$ and $W_2 = V_L I_L \cos(30° + \phi)$
   - Total power $P = W_1 + W_2 = \sqrt{3} V_L I_L \cos\phi$
   - $\tan\phi = \sqrt{3}\,\dfrac{W_1 - W_2}{W_1 + W_2}$

   If $W_1 = W_2$, the top of the fraction is zero, so $\tan\phi = 0$, $\phi = 0°$ and $\cos\phi = 1$. Both readings then equal $\frac{\sqrt{3}}{2} V_L I_L$.

   **Why the other options are wrong:**
   - (খ) and (গ) At 0.8 power factor ($\phi \approx 36.9°$) the two readings are clearly different, and their difference cannot tell lagging from leading anyway.
   - (ঘ) At zero power factor ($\phi = 90°$) the readings are equal in size but **opposite in sign**, so the total power is zero.

   **Remember for the exam:**

   | Power factor | $\phi$ | Wattmeter readings |
   |---|---|---|
   | 1 (unity) | 0° | equal, both positive |
   | 0.866 | 30° | one reads twice the other |
   | 0.5 | 60° | one reads **zero** |
   | below 0.5 | more than 60° | one reads **negative** (reverse its coil) |
   | 0 | 90° | equal and opposite, total = 0 |

   </blockquote>
   </details>

6. **কোনো সাইকেলকে কম্বাইন্ড সাইকেলে রূপান্তর করতে নিচের কোনটির প্রয়োজন হয়?** *[EGCB Sub-Assistant Engineer (ICT) 2022 CMPCT 64 (ET: BUET)]*  
   (ক) গ্যাস টারবাইন  
   (খ) স্টিম টারবাইন  
   (গ) কোল টারবাইন  
   (ঘ) হাইড্রো টারবাই

   answer: ক — গ্যাস টারবাইন  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) গ্যাস টারবাইন (gas turbine).** A combined cycle always needs a gas turbine as its first (*topping*) stage; its hot exhaust then makes steam for a steam turbine. This is the answer in the exam key, but the question is a little ambiguous (see below).

   **Why it is right.** A *combined cycle power plant* joins two heat engines. First, a **gas turbine** burns fuel (usually natural gas) and drives a generator; this follows the *Brayton cycle*. Its exhaust leaves at about 450 to 650 °C, which would be wasted in a *simple-cycle* (open-cycle) plant. In a combined cycle, that exhaust passes through a *heat recovery steam generator* (HRSG), a boiler that turns water into steam. The steam drives a **steam turbine** (*Rankine cycle*) and a second generator. Using the waste heat raises overall efficiency from about 35 to 40% to about 55 to 60%. Without a gas turbine there is no hot exhaust, so a gas turbine is the essential part of any combined cycle.

   Ambiguity: when an existing **simple-cycle gas turbine** plant is upgraded (as is common in Bangladesh), the part that is *added* is the HRSG plus a steam turbine. If the existing plant is a **steam** plant, adding a gas turbine converts it ("repowering"). The question does not say which, and the key picks the gas turbine.

   **Why the other options are wrong:**
   - (খ) A steam turbine alone (with a boiler) is just a normal steam plant; it is the bottoming stage, added only when a gas turbine already exists.
   - (গ) "Coal turbine" is not a real turbine type.
   - (ঘ) A hydro turbine uses falling water, not heat, so it cannot form a thermal combined cycle.

   **Remember for the exam:**
   - Combined cycle = gas turbine (Brayton) + HRSG + steam turbine (Rankine).
   - Typical efficiency: simple cycle 30–40%, combined cycle 55–60%+.

   </blockquote>
   </details>

7. **নিউক্লিয়ার পাওয়ার প্লান্টের পাওয়ার ট্রান্সমিশনের জন্য সর্বোচ্চ কত ট্রান্সমিশন ভোল্টেজ ব্যবহার করা হবে?** *[EGCB Sub-Assistant Engineer (ICT) 2022 CMPCT 64 (ET: BUET)]*  
   (ক) ১৩৩ কেভি  
   (খ) ৩৩ কেভি  
   (গ) ২৩০ কেভি  
   (ঘ) ৪০০ কেভি

   answer: ঘ — ৪০০ কেভি  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) ৪০০ কেভি (400 kV).** A nuclear power plant sends its output over the highest transmission voltage of the grid; in Bangladesh that is 400 kV, which is used to evacuate power from the Rooppur Nuclear Power Plant.

   **Why it is right.** A nuclear unit is very large (each Rooppur unit is 1,200 MW). The generator produces power at about 24 kV. A *step-up transformer* raises this to 400 kV before it goes on the line. Power is $P = VI$, so for the same power a higher voltage means a lower current. Line loss is $I^2R$, so a lower current means much smaller losses over long distances. That is why big plants are connected to the highest-voltage network. Bangladesh's PGCB has built 400 kV lines (for example Rooppur–Gopalganj and Rooppur–Bogura) to carry Rooppur's power, alongside 230 kV lines.

   **Why the other options are wrong:**
   - (ক) 132 kV is a sub-transmission / regional transmission level, too low for bulk nuclear output.
   - (খ) 33 kV is a distribution voltage.
   - (গ) 230 kV is used too, but it is not the **highest** level asked for.

   **Remember for the exam:**

   | Level in Bangladesh | Voltage |
   |---|---|
   | Highest transmission (EHV) | 400 kV |
   | Transmission | 230 kV, 132 kV |
   | Sub-transmission / distribution | 33 kV, 11 kV |
   | Consumer supply | 400 V (3-phase), 230 V (1-phase) |

   - Rooppur: 2 × 1,200 MW VVER-1200 reactors, built with Rosatom (Russia), in Pabna.

   </blockquote>
   </details>

8. **নিউক্লিয়ার পাওয়ার প্লান্টের পাওয়ার ইউনিটের আয়ুষ্কাল কত?** *[EGCB Sub-Assistant Engineer (ICT) 2022 CMPCT 64 (ET: BUET)]*  
   (ক) ৪০ বছর  
   (খ) ৫০ বছর  
   (গ) ৬০ বছর  
   (ঘ) ৭০ বছর।

   answer: গ — ৬০ বছর  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) ৬০ বছর (60 years).** The power units of a modern nuclear plant such as Bangladesh's Rooppur (VVER-1200 reactors) are designed for a service life of 60 years, which can be extended by about 20 more years.

   **Why it is right.** The *service life* or *design life* is the number of years a power unit is designed to run safely. Older reactor designs (Generation II, built in the 1970s–80s) were licensed for about 40 years. Newer **Generation III+** reactors such as the Russian VVER-1200, used at Rooppur, are designed for **60 years**. With inspections and part replacements, this can be extended, often by 20 years. Reports on Rooppur describe its two 1,200 MW units as having a design life of 60 years extendable by another 20 years.

   **Why the other options are wrong:**
   - (ক) 40 years is the typical licence period of older Generation II reactors, not the modern design life.
   - (খ) 50 years is the book key, but it does not match the published design life of the Rooppur units.
   - (ঘ) 70 years is not the design figure (60 + 20 extension gives 80, not 70).

   **Remember for the exam:**
   - Rooppur Nuclear Power Plant: Ishwardi, Pabna; 2 units × 1,200 MW = 2,400 MW.
   - Reactor type: VVER-1200 (pressurised water reactor), built by Rosatom.
   - Design life 60 years, extendable by 20 years.
   - Power is evacuated at 400 kV and 230 kV.

   </blockquote>
   </details>

9. **নিউক্লিয়ার পাওয়ার প্ল্যান্টের পাওয়ার ট্রান্সমিশনের জন্য সর্বোচ্চ ট্রান্সমিশন ভোল্টেজ কত? **Ans: 400KB**** *[EGCB Assistant Engineer (ICT) 2022 CMPCT 72 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: 400 kV.** The highest transmission voltage used to carry a nuclear power plant's output in Bangladesh is 400 kV. (The "400KB" in the question is a typo for 400 kV.)

   **Why it is right.** A nuclear plant produces a very large block of power (each Rooppur unit is 1,200 MW). Its generator makes power at about 24 kV, and a *step-up transformer* raises it to 400 kV for the grid. For the same power $P = VI$, a higher voltage needs a lower current, and line loss $I^2R$ falls sharply. So bulk power from large plants is sent on the highest-voltage lines. Power Grid Company of Bangladesh (PGCB) built 400 kV lines from Rooppur, such as Rooppur–Gopalganj, with 230 kV lines as well.

   **Remember for the exam:**

   | Level in Bangladesh | Voltage |
   |---|---|
   | Highest transmission | 400 kV |
   | Transmission | 230 kV, 132 kV |
   | Distribution | 33 kV, 11 kV |
   | Consumer | 400 V / 230 V |

   - Rooppur generator voltage: about 24 kV, stepped up to 400 kV.
   - Higher transmission voltage = lower current = lower $I^2R$ loss.

   </blockquote>
   </details>

10. **নিউক্লিয়ার পাওয়ার প্ল্যান্টের “পাওয়ার ইউনিট” এর আয়ুষ্কাল কত বছর? **Ans: 50 Year**** *[EGCB Assistant Engineer (ICT) 2022 CMPCT 72 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: 60 years (not 50).** A modern nuclear "power unit" such as Rooppur's VVER-1200 has a design service life of 60 years, which can be extended by about 20 more years.

   **Why it is right.** The *service life* (design life) is how long a reactor unit is designed to run safely. Old Generation II reactors were licensed for about 40 years. Generation III+ reactors like the VVER-1200, used at Bangladesh's Rooppur plant, are designed for **60 years**. Published reports on Rooppur give its two 1,200 MW units "a design life of 60 years extendable by another 20 years". The printed answer of 50 years does not match this figure.

   **Remember for the exam:**
   - Rooppur NPP: Ishwardi, Pabna; 2 × 1,200 MW = 2,400 MW; built by Rosatom (Russia).
   - Reactor type: VVER-1200, a pressurised water reactor (PWR), Generation III+.
   - Design life: 60 years, extendable by 20 years.
   - Power evacuation: 400 kV and 230 kV lines.
   - Nuclear plants run as **base load** plants.

   </blockquote>
   </details>

11. **কোনো সাইকেলকে কম্বাইন্ড সাইকেলে রূপান্তর করতে নিচের কোন টারবাইনের প্রয়োজন হয়? **Ans: গ্যাস টারবাইন**** *[EGCB Assistant Engineer (ICT) 2022 CMPCT 72 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: গ্যাস টারবাইন (gas turbine)**, as printed. Every combined cycle needs a gas turbine as its first stage, because its hot exhaust is what produces steam for the second stage.

   **Why it is right.** A *combined cycle* uses two turbines one after the other. The **gas turbine** burns fuel and drives a generator (*Brayton cycle*). Its exhaust is still very hot (about 450 to 650 °C). A *heat recovery steam generator* (HRSG) uses this waste heat to boil water. The steam drives a **steam turbine** (*Rankine cycle*) and a second generator. Because the same fuel makes electricity twice, overall efficiency rises to about 55 to 60%, compared with about 35 to 40% for one turbine alone.

   Ambiguity: in practice, when a simple-cycle **gas** plant is converted, the parts *added* are the HRSG and a **steam** turbine; when a **steam** plant is converted ("repowering"), a gas turbine is added. The question does not say which kind of plant it starts from; the printed key chooses the gas turbine.

   **Remember for the exam:**
   - Combined cycle = gas turbine + HRSG + steam turbine.
   - Gas turbine = topping cycle (Brayton); steam turbine = bottoming cycle (Rankine).
   - Simple (open) cycle gas plants start fast and are used as peaking plants.
   - Combined cycle efficiency: about 55–60%, the highest of fossil-fuel plants.

   </blockquote>
   </details>

12. **তাপ শক্তিকে যান্ত্রিক শক্তিতে রূপান্তর করা হয় কীভাবে?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 60 (ET: BUET)]*  
   a) অন্তর্দাহ ইঞ্জিনের সাহায্যে  
   b) স্টিম টারবাইনের সাহায্যে  
   c) গ্যাস টারবাইনের সাহায্যে  
   d) উপরের সবগুলোটি।

   answer: d — উপরের সবগুলোটি।  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) উপরের সবগুলোটি (all of the above).** Internal combustion engines, steam turbines and gas turbines are all *heat engines*: each one turns heat energy into mechanical energy.

   **Why it is right.** A *heat engine* takes heat from burning fuel (or another heat source), lets a working fluid (gas or steam) expand, and uses that expansion to push a piston or spin blades. Part of the heat becomes mechanical work; the rest is rejected as waste heat.

   - **Internal combustion engine** (petrol or diesel engine): fuel burns inside the cylinder, and the hot gas pushes a piston.
   - **Steam turbine**: fuel heats water in a boiler; the high-pressure steam spins the turbine blades.
   - **Gas turbine**: fuel burns with compressed air; the hot gas spins the turbine blades.

   Since all three do the same basic job, "all of the above" is correct.

   **Remember for the exam:**

   | Engine | Cycle | Combustion |
   |---|---|---|
   | Petrol engine | Otto | internal |
   | Diesel engine | Diesel | internal |
   | Steam turbine | Rankine | external (boiler) |
   | Gas turbine | Brayton | internal (combustor) |

   - Carnot efficiency (upper limit): $\eta = 1 - T_{cold}/T_{hot}$ (temperatures in kelvin).
   - A generator then turns this mechanical energy into electrical energy.

   </blockquote>
   </details>

13. **The speed of a DC shunt motor is required to be more than full load speed. This is possible by-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 46 (ET: N/A)]*  
   (ক) reducing the field current  
   (খ) decreasing the armature current  
   (গ) increasing the armature current  
   (ঘ) None of the above

   answer: ক — reducing the field current  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) reducing the field current.** Weakening the shunt field reduces the flux, and a DC motor's speed rises when flux falls, so the motor runs above its normal full-load speed.

   **Why it is right.** The speed of a DC motor is

   $N \propto \dfrac{E_b}{\phi} = \dfrac{V - I_a R_a}{\phi}$

   where $E_b$ is the *back emf*, $\phi$ is the field flux and $I_a R_a$ is the small drop in the armature. In a *shunt motor*, the field winding is in parallel with the armature, and a variable resistor (*field rheostat*) in series with it sets the field current. Adding resistance lowers the field current and so lowers $\phi$. With less flux, the motor must spin faster to make the same back emf, so speed goes **above** normal. This is called *field control* or *flux weakening*. It wastes very little power because the field current is small.

   **Why the other options are wrong:**
   - (খ) and (গ) Armature current is set mainly by the load torque, not chosen to change speed. Speed control through the armature is done by changing the armature **voltage** or adding armature resistance, and that gives speeds **below** normal.
   - (ঘ) Since (ক) works, "none of the above" is wrong.

   **Remember for the exam:**
   - Field (flux) control → speeds **above** rated speed.
   - Armature resistance or voltage control → speeds **below** rated speed.
   - Ward-Leonard system → smooth control over a wide range in both directions.
   - Never open the field of a running shunt motor: flux drops to nearly zero and the speed can rise dangerously.

   </blockquote>
   </details>

14. **The ordinary efficiency of a given transformer is maximum when-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 189 (ET: N/A)]*  
   (a) It runs at half-load  
   (b) It runs at full-load  
   (c) Its copper loss is equal to iron loss  
   (d) It runs slightly overload

   answer: c — Its copper loss is equal to iron loss  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Its copper loss is equal to iron loss.** A transformer reaches maximum efficiency at the load where the variable copper loss equals the constant iron (core) loss.

   **Why it is right.** A transformer has two kinds of loss:

   - *Iron loss* (core loss) $P_i$: hysteresis and eddy-current loss in the core. It depends on voltage and frequency, so it stays **constant** at every load.
   - *Copper loss* $P_{cu}$: $I^2R$ heating in the windings. It grows with the **square** of the load current.

   Efficiency is $\eta = \dfrac{\text{output}}{\text{output} + P_i + P_{cu}}$. At light load the fixed iron loss is large compared with the output; at heavy load the copper loss grows fast. Working out where $\eta$ is highest gives the condition $P_{cu} = P_i$.

   The load at which this happens is: load fraction $x = \sqrt{P_i / P_{cu,FL}}$, where $P_{cu,FL}$ is the full-load copper loss.

   **Why the other options are wrong:**
   - (a) Half-load gives maximum efficiency only if the full-load copper loss happens to be four times the iron loss.
   - (b) Full-load is the maximum only if full-load copper loss equals iron loss; it is not the general rule.
   - (d) At overload, copper loss is bigger than iron loss, so efficiency is past its peak.

   **Remember for the exam:**
   - Iron loss is found by the **open-circuit test**; copper loss by the **short-circuit test**.
   - Distribution transformers are designed for maximum efficiency at a lower load (they are lightly loaded much of the day); power transformers near full load.
   - *All-day efficiency* = energy output ÷ energy input over 24 hours.

   </blockquote>
   </details>

15. **If two generators are running in parallel and field of one of the generators is weakened too much then it will-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 191 (ET: N/A)]*  
   (a) Take the smaller shunt of the total load  
   (b) Run as the motor in the same direction  
   (c) Take a large share of the total load  
   (d) Run in the opposite direction as motor

   answer: b — Run as the motor in the same direction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Run as the motor in the same direction.** If one generator's field is weakened too much, its generated emf falls below the busbar voltage. Current then flows **into** it from the other machine, and it runs as a motor, still turning the same way.

   **Why it is right.** Two DC generators in parallel share the load according to their *induced emf* $E$. A machine delivers current only while $E$ is greater than the busbar voltage $V$, because $I_a = (E - V)/R_a$. Weakening the field lowers the flux and so lowers $E$. As $E$ drops, that machine gives a **smaller** share of the load, and the other machine takes more. If the field is weakened so much that $E < V$, the armature current reverses: the machine now draws power from the bus and acts as a **motor**. For a shunt machine the field current keeps its direction (it is fed from the same bus), only the armature current reverses, so the motoring torque acts in the same direction of rotation. The prime mover is then driven by the machine instead of driving it.

   **Why the other options are wrong:**
   - (a) It does take a smaller share at first, but "too much" weakening goes further and makes it motor.
   - (c) A weaker field gives a **smaller**, not larger, share of the load.
   - (d) Shunt field polarity does not change, so the rotation does not reverse.

   **Remember for the exam:**
   - Load sharing of parallel DC generators is adjusted by their **field rheostats**.
   - Shunt generators run well in parallel because of their drooping voltage characteristic.
   - Series and compound generators need an **equalizer bar** for stable parallel operation.
   - A **reverse current relay** trips a generator that starts motoring.

   </blockquote>
   </details>

16. **The sole purpose of a commutator in a DC generator is to-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 193 (ET: N/A)]*  
   (a) Increase output voltage  
   (b) Reduce sparking at brushes  
   (c) Provides smoother output  
   (d) Convert the induced AC to DC

   answer: d — Convert the induced AC to DC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Convert the induced AC to DC.** The armature of a DC generator always produces alternating emf; the commutator acts as a mechanical rectifier that turns it into direct current for the external circuit.

   **Why it is right.** When an armature coil spins in a magnetic field, each side passes a north pole and then a south pole. So the emf induced in the coil reverses every half turn: it is **AC**. The *commutator* is a ring of copper segments, insulated from each other, fixed on the shaft and connected to the coil ends. Carbon *brushes* press on it. Just when the coil emf changes direction, the commutator swaps which coil end touches which brush. As a result, the brush that was positive stays positive, and the external load always receives current in one direction: **DC**. With many coils and segments, the output is nearly smooth DC.

   **Why the other options are wrong:**
   - (a) The output voltage depends on flux, speed and number of conductors ($E = \frac{P\phi ZN}{60A}$), not on the commutator.
   - (b) Sparking is reduced by interpoles and compensating windings; it is not the commutator's purpose (bad commutation actually causes sparking).
   - (c) A smoother output is a side benefit of many segments, but the main job is AC-to-DC conversion.

   **Remember for the exam:**
   - Commutator = mechanical rectifier in a generator; in a DC motor it acts as a mechanical *inverter* that keeps torque in one direction.
   - Brushes are usually carbon or graphite.
   - AC generators (alternators) use **slip rings** instead of a commutator.
   - Interpoles improve commutation and reduce sparking.

   </blockquote>
   </details>

## Diodes & Rectifiers (5)

1. **The device used for AC to DC conversion is:** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Inverter  
    খ) Oscillator  
    গ) Rectifier  
    ঘ) Transformer

   answer: গ — Rectifier  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Rectifier.** A rectifier converts AC (alternating current) into DC (direct current) by letting current flow in only one direction.

   **Why it is right**

   *AC* changes its direction many times every second (50 times per second in Bangladesh, 50 Hz). *DC* flows in one direction only. Most electronic devices (phones, computers) need DC.

   A rectifier uses *diodes* — parts that let current pass in one direction only — to block or flip the negative half of each AC cycle, so the output always flows the same way. The result is pulsating DC, which is then smoothed by a capacitor filter.

   **Why the other options are wrong**

   - ক) Inverter — does the opposite: DC to AC (used in IPS/UPS).
   - খ) Oscillator — produces an AC signal from a DC supply; it does not convert AC to DC.
   - ঘ) Transformer — only steps AC voltage up or down; its output is still AC.

   **Remember for the exam**

   | Device | Conversion |
   |---|---|
   | Rectifier | AC → DC |
   | Inverter | DC → AC |
   | Transformer | AC → AC (changes voltage) |
   | Converter (DC–DC) / Chopper | DC → DC (changes voltage) |
   | Cycloconverter | AC → AC (changes frequency) |

   </blockquote>
   </details>

2. **What is the Work of a Rectifier?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) Converts DC to AC  
   (b) Converts AC to DC  
   (c) Stores Electrical Energy  
   (d) Increases Voltage

   answer: b — Converts AC to DC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Converts AC to DC.** A rectifier uses diodes, which pass current in one direction only, to turn alternating current into direct current.

   **Why it is right**

   *Alternating current (AC)* reverses direction every half cycle. *Direct current (DC)* flows one way only. A *diode* acts like a one-way valve for current. When AC is fed through a diode:

   - During the positive half cycle the diode conducts, so current flows through the load.
   - During the negative half cycle the diode blocks, so no current flows.

   The load therefore always gets current in the same direction — pulsating DC. A filter capacitor then smooths it into steady DC.

   ![Half-wave rectifier circuit: an AC input feeds a transformer T, a single diode D passes only the positive half cycles to the load resistor, giving a pulsating DC output](images/electrical-and-electronics-half-wave-rectifier.webp)
   *Figure: Half-wave rectifier turning AC input into pulsating DC output. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) DC to AC is the job of an **inverter**.
   - (c) Storing electrical energy is done by a **capacitor** or a **battery**.
   - (d) Raising voltage is done by a **step-up transformer**.

   **Remember for the exam**

   | Rectifier | Diodes | Ripple frequency (50 Hz input) | Max efficiency |
   |---|---|---|---|
   | Half-wave | 1 | 50 Hz | 40.6% |
   | Full-wave centre-tap | 2 | 100 Hz | 81.2% |
   | Full-wave bridge | 4 | 100 Hz | 81.2% |

   - Ripple factor: half-wave 1.21, full-wave 0.48.
   - PIV of a half-wave or bridge diode = $V_m$; centre-tap diode = $2V_m$.

   </blockquote>
   </details>

3. **What should be true for a Zener Diode?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) Reverse bias for amplifying  
   (b) Operates in forward bias only  
   (c) Works in reverse breakdown region  
   (d) Used for rectification

   answer: c — Works in reverse breakdown region  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Works in reverse breakdown region.** A Zener diode is designed to work in reverse bias at its breakdown voltage, where the voltage across it stays almost constant even when the current changes.

   **Why it is right**

   A *Zener diode* is a heavily doped PN-junction diode. Heavy doping makes its reverse *breakdown voltage* (the Zener voltage, $V_Z$) low and sharp.

   - In **reverse bias** (positive of the supply on the cathode), almost no current flows until the voltage reaches $V_Z$.
   - At $V_Z$ the junction *breaks down*: current rises sharply, but the voltage across the diode stays nearly fixed at $V_Z$.
   - This breakdown is **not harmful** as long as the current stays under its rated maximum.

   This constant-voltage behaviour is why the Zener is used as a *voltage regulator*.

   ![V-I characteristic of a Zener diode: forward bias curve like a normal diode, and in reverse bias a sharp vertical drop at the breakdown voltage marked Zener breakdown and avalanche breakdown](images/electrical-and-electronics-zener-diode-vi-characteristics.png)
   *Figure: V-I characteristic of a Zener diode showing the reverse breakdown region. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) A Zener diode is not an amplifier; transistors amplify.
   - (b) In forward bias it behaves like an ordinary diode; its special use is in reverse.
   - (d) Rectification is the job of an ordinary PN-junction (rectifier) diode.

   **Remember for the exam**

   | Point | Zener breakdown | Avalanche breakdown |
   |---|---|---|
   | Doping | heavy | light |
   | Breakdown voltage | low (below about 5–6 V) | higher |
   | Cause | tunnelling by strong electric field | collision ionisation |
   | Temperature coefficient | negative | positive |

   - Zener diode symbol: a diode with a bent "Z"-shaped bar.
   - Main use: voltage regulator / reference, overvoltage protection.

   </blockquote>
   </details>

4. **Zener diode is a _____ conducting device.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 887]*  
   (a) Unidirectional  
   (b) Bidirectional  
   (c) Multidirectional  
   (d) Tri-directional

   answer: b — Bidirectional  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Bidirectional.** A Zener diode conducts in the forward direction like a normal diode, and it also conducts in the reverse direction once the reverse voltage reaches its Zener (breakdown) voltage.

   **Why it is right**

   An ordinary PN-junction diode is *unidirectional*: it lets current flow only from anode to cathode. If the reverse voltage gets too high, it is damaged.

   A *Zener diode* is heavily doped and designed for reverse breakdown:

   - **Forward bias:** it conducts after about 0.7 V (silicon), just like a normal diode.
   - **Reverse bias:** it blocks until the voltage reaches $V_Z$, then it conducts safely and holds the voltage near $V_Z$.

   So current can flow through it in both directions (not at the same time), which is why it is called a *bidirectional* conducting device.

   **Why the other options are wrong**

   - (a) Unidirectional describes an ordinary rectifier diode, which conducts only one way.
   - (c) Multidirectional and (d) Tri-directional — a two-terminal diode has only two possible current directions, so these terms make no sense here.

   **Remember for the exam**

   | Device | Conducts |
   |---|---|
   | PN-junction (rectifier) diode | one direction only |
   | Zener diode | forward + reverse (after $V_Z$) |
   | DIAC / TRIAC | both directions (bidirectional thyristors) |
   | SCR | one direction, after a gate trigger |

   - A Zener is always connected in **reverse bias** when used as a voltage regulator.

   </blockquote>
   </details>

5. **Which device is need to converts AC to DC?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 889]*  
   (a) Transformer  
   (b) Rectifier  
   (c) Inverter  
   (d) Amplifier

   answer: b — Rectifier  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Rectifier.** A rectifier changes alternating current (AC) into direct current (DC).

   **Why it is right**

   Mains electricity is *AC*: its direction reverses many times per second. Electronic circuits need *DC*, which flows one way. A rectifier uses *diodes* (one-way current valves) so that the output current always flows in the same direction. A DC power supply (for example a mobile charger) works in this order:

   - Transformer: steps the AC voltage down.
   - Rectifier: converts AC to pulsating DC.
   - Filter (capacitor): smooths the ripples.
   - Regulator: keeps the DC voltage steady.

   **Why the other options are wrong**

   - (a) Transformer — changes the AC voltage level (step up or down); its output is still AC.
   - (c) Inverter — does the reverse job, DC to AC.
   - (d) Amplifier — makes a signal bigger; it does not change AC to DC.

   **Remember for the exam**

   | Device | Job |
   |---|---|
   | Rectifier | AC → DC |
   | Inverter | DC → AC |
   | Transformer | changes AC voltage, works only on AC |
   | Filter capacitor | removes ripple from rectified DC |
   | Voltage regulator (e.g. Zener, 7805 IC) | keeps output voltage constant |

   </blockquote>
   </details>
