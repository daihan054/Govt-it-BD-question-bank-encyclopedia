<!-- TOC START -->
**Table of Contents** — 7 subtopics · 219 questions

- [Hardware Components & Peripherals (75)](#hardware-components--peripherals-75)
  - [Hardware Components & Peripherals (74)](#hardware-components--peripherals-74)
  - [Off-topic / Misplaced Questions (1)](#off-topic--misplaced-questions-1)
- [Software Types & Classification (48)](#software-types--classification-48)
- [Computer Fundamentals & Generations (34)](#computer-fundamentals--generations-34)
- [ICT & Emerging Technology (30)](#ict--emerging-technology-30)
- [Acronyms & Abbreviations (23)](#acronyms--abbreviations-23)
- [Keyboard Shortcuts (7)](#keyboard-shortcuts-7)
- [Number Systems & Data Representation (2)](#number-systems--data-representation-2)

<!-- TOC END -->

---

## Hardware Components & Peripherals (75)

### Hardware Components & Peripherals (74)

1. **Which component regulates the voltage supplied to computer components?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAM  
   B) SMPS  
   C) CMOS battery  
   D) Heat sink

   answer: B — SMPS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) SMPS।** দেয়ালের বিদ্যুৎকে computer-এর উপযোগী স্থির voltage-এ বদলে দেয় SMPS।

   **আগে বেসিকটা বুঝি**

   - **Voltage:** বিদ্যুতের "চাপ"। চাপ বেশি হলে যন্ত্র পুড়তে পারে, কম হলে ঠিকমতো চলে না।
   - **AC (Alternating Current):** দেয়ালের socket-এর বিদ্যুৎ, আমাদের দেশে প্রায় 220 V। এর দিক বারবার বদলায়।
   - **DC (Direct Current):** যে বিদ্যুৎ এক দিকেই চলে, যেমন battery-র বিদ্যুৎ। Computer-এর ভেতরের chip-গুলোর লাগে কম voltage-এর DC।
   - **Regulate করা:** voltage-কে একটি নির্দিষ্ট মানে ধরে রাখা, computer-এর কাজের চাপ বাড়ুক বা কমুক।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এমন একটি অংশ লাগবে, যা 220 V AC নিয়ে অল্প ও স্থির DC দেবে।
   - ধাপ ২: Computer-এর power supply box-টি ঠিক এই কাজ করে। এর ভেতরের switch সেকেন্ডে হাজার হাজার বার on-off হয়ে voltage ঠিক রাখে। তাই নাম **SMPS**, অর্থাৎ Switched-Mode Power Supply।
   - ধাপ ৩: এর প্রধান output তিনটি: +3.3 V, +5 V আর +12 V।

   **বাকি অপশনগুলো কেন ভুল**

   - A) RAM চলমান program আর data সাময়িকভাবে রাখে। এটি বিদ্যুৎ খরচ করে, নিয়ন্ত্রণ করে না।
   - C) CMOS battery একটি ছোট coin আকারের battery। PC বন্ধ থাকলে এটি শুধু ঘড়ি আর BIOS setting বাঁচিয়ে রাখে।
   - D) Heat sink ধাতুর তৈরি, CPU-র তাপ সরায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | যন্ত্র | কাজ |
   |---|---|
   | SMPS / PSU | AC থেকে regulated DC |
   | VRM (motherboard-এ) | 12 V কমিয়ে CPU-র উপযোগী voltage দেয় |
   | UPS | কারেন্ট গেলে battery থেকে backup |
   | Voltage stabilizer / AVR | AC input-এর voltage স্থির রাখে, backup দেয় না |

   - SMPS পুরোনো linear power supply-এর চেয়ে কম বিদ্যুৎ নষ্ট করে।
   - ATX main connector-এ 24টি pin (পুরোনো board-এ 20টি)।

   </blockquote>
   </details>

2. **Which component maintains the system clock and BIOS/UEFI settings when a computer is powered off?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAM  
   B) CMOS battery  
   C) CPU cache  
   D) GPU

   answer: B — CMOS battery  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) CMOS battery।** PC বন্ধ থাকলেও motherboard-এর এই ছোট battery ঘড়ি চালু রাখে আর setting মনে রাখে।

   **আগে বেসিকটা বুঝি**

   - **BIOS/UEFI:** motherboard-এর একটি chip-এ রাখা ছোট program। Computer চালু করলে সবার আগে এটিই চলে।
   - **BIOS setting:** তারিখ, সময়, কোন disk থেকে চালু হবে (boot order), password ইত্যাদি।
   - **CMOS RAM:** এই setting রাখার খুব ছোট একটি memory। এটি **volatile**, মানে বিদ্যুৎ না পেলে সব ভুলে যায়।
   - **System clock (RTC, Real-Time Clock):** যে ঘড়ি তারিখ ও সময় গোনে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: PC বন্ধ করে plug খুলে রাখলেও পরদিন সময় ঠিক দেখায়। তার মানে কোথাও থেকে বিদ্যুৎ আসছে।
   - ধাপ ২: সেই উৎস motherboard-এর coin আকারের battery, সাধারণত **CR2032** (3 V)।
   - ধাপ ৩: এটি RTC আর CMOS RAM দুটিকেই বিদ্যুৎ দেয়। তাই উত্তর CMOS battery।

   দেয়ালঘড়ির কথা ভাবুন: battery শেষ হলে সময় ভুল দেখায়। এখানেও তা-ই, battery দুর্বল হলে PC চালু করলেই ভুল তারিখ আসে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) RAM বিদ্যুৎ গেলেই খালি হয়ে যায়, BIOS setting-ও রাখে না।
   - C) CPU cache হলো CPU-র ভেতরের খুব দ্রুত memory। এটিও volatile।
   - D) GPU ছবি আঁকার processor, ঘড়ির সঙ্গে এর সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - CMOS = Complementary Metal-Oxide-Semiconductor।
   - Battery নষ্ট হওয়ার লক্ষণ: বারবার ভুল সময়, setting আগের অবস্থায় ফিরে যাওয়া, "CMOS checksum error"।
   - Battery খুলে রাখলে বা CLR_CMOS jumper বদলালে BIOS setting মুছে যায়।
   - **BIOS program** থাকে flash ROM-এ, তাই battery শেষ হলেও সেটি মোছে না। মোছে শুধু **setting**।

   </blockquote>
   </details>

3. **A computer frequently restarts under heavy processing loads. Which hardware issue should be investigated first?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Faulty mouse  
   B) Overheating or insufficient power supply  
   C) Incorrect screen resolution  
   D) Corrupted browser cache

   answer: B — Overheating or insufficient power supply  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Overheating or insufficient power supply।** কাজের চাপ বাড়লে computer-এ দুটি জিনিস বাড়ে, তাপ আর বিদ্যুতের চাহিদা। তাই সন্দেহও আগে এই দুটির উপর।

   **আগে বেসিকটা বুঝি**

   - **Heavy processing load:** ভারী কাজ, যেমন বড় game, video editing বা লম্বা হিসাব। তখন CPU আর graphics card পুরো শক্তিতে চলে।
   - **Overheating:** যন্ত্রাংশ অতিরিক্ত গরম হয়ে যাওয়া।
   - **Insufficient power supply:** power supply unit (PSU) যতটা watt দিতে পারে, computer-এর তার চেয়ে বেশি লাগছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সূত্রটা প্রশ্নেই আছে, "under heavy loads"। হালকা কাজে সমস্যা নেই, ভারী কাজে restart হয়।
   - ধাপ ২: ভারী কাজে তাপ বাড়ে। Fan-এ ধুলা জমলে বা thermal paste শুকিয়ে গেলে তাপ বের হতে পারে না। তখন CPU নিজেকে বাঁচাতে system বন্ধ করে দেয়।
   - ধাপ ৩: ভারী কাজে বিদ্যুৎও বেশি লাগে। PSU দুর্বল হলে voltage পড়ে যায়, আর PC হঠাৎ restart হয়।
   - ধাপ ৪: তাই আগে দেখবেন temperature, fan ও heat sink-এর ধুলা, আর PSU-র watt।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Mouse নষ্ট হলে pointer নড়বে না, কিন্তু PC restart হবে না।
   - C) Screen resolution ভুল হলে শুধু ছবি বেমানান দেখায়।
   - D) Browser cache নষ্ট হলে web page দেখাতে ঝামেলা হয়। এটি software-এর সমস্যা, আর প্রশ্ন hardware নিয়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   | লক্ষণ | আগে সন্দেহ করুন |
   |---|---|
   | ভারী কাজে restart | Overheating বা দুর্বল PSU |
   | একদম চালু হয় না, fan-ও ঘোরে না | Power cable, PSU |
   | চালু হয় কিন্তু display নেই, beep দেয় | RAM বা graphics card |
   | প্রতিবার ভুল তারিখ ও সময় | CMOS battery |
   | খটখট শব্দ, খুব ধীর | Hard disk |

   </blockquote>
   </details>

4. **Which motherboard component manages communication between the CPU, RAM, storage, and other hardware?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Chipset  
   B) CMOS battery  
   C) Heat sink  
   D) Power connector

   answer: A — Chipset  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Chipset।** Motherboard-এ কোন data কোন যন্ত্রাংশের কাছে যাবে, সেই যোগাযোগ সামলায় chipset।

   **আগে বেসিকটা বুঝি**

   **Motherboard** হলো computer-এর প্রধান circuit board। CPU, RAM, disk, USB সব এর সঙ্গে লাগানো থাকে। কিন্তু এদের গতি আর ভাষা আলাদা, তাই মাঝখানে একজন "traffic police" দরকার। সেই কাজের chip বা chip-এর দলকেই বলে **chipset**।

   ![CPU-র সঙ্গে RAM ও chipset যুক্ত; chipset-এর সঙ্গে storage, USB, network ও audio যুক্ত](images/computer-fundamental-chipset-hub-0004.svg)
   *সবুজ ঘরটি দেখুন: এখনকার PC-তে storage, USB, network আর audio chipset হয়ে CPU-র কাছে পৌঁছায়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: পুরোনো PC-তে chipset-এ দুটি chip থাকত। **Northbridge** সামলাত দ্রুত অংশ (RAM, graphics), আর **Southbridge** সামলাত ধীর অংশ (USB, SATA disk, audio)।
   - ধাপ ২: অর্থাৎ CPU, RAM, storage আর অন্য hardware-এর যোগাযোগ, প্রশ্নের পুরো তালিকাটাই chipset-এর হাতে ছিল।
   - ধাপ ৩: এখন Northbridge-এর কাজ (যেমন RAM নিয়ন্ত্রণ) CPU-র ভেতরে চলে গেছে। বাকিটুকু করে একটি chip। Intel এর নাম দিয়েছে **PCH** (Platform Controller Hub)।

   **বাকি অপশনগুলো কেন ভুল**

   - B) CMOS battery শুধু ঘড়ি আর BIOS setting বাঁচিয়ে রাখে।
   - C) Heat sink শুধু chip-এর তাপ সরায়।
   - D) Power connector দিয়ে শুধু বিদ্যুৎ আসে, data নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Northbridge = দ্রুত (RAM, graphics), CPU-র কাছে। Southbridge = ধীর I/O (USB, SATA, audio, BIOS)।
   - মনে রাখার কৌশল: মানচিত্রে North উপরে, CPU-ও উপরে।
   - Board-এ কোন CPU চলবে আর কয়টি USB/SATA port থাকবে, তা অনেকটাই chipset ঠিক করে।

   </blockquote>
   </details>

5. **How many pins does a standard desktop DDR4 DIMM module have?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 184 pins  
   B) 240 pins  
   C) 260 pins  
   D) 288 pins

   answer: D — 288 pins  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 288 pins।** Desktop-এর DDR4 RAM stick-এর নিচের ধারে মোট 288টি pin থাকে।

   **আগে বেসিকটা বুঝি**

   - **DIMM (Dual In-line Memory Module):** desktop computer-এর লম্বা RAM stick।
   - **SO-DIMM (Small Outline DIMM):** laptop-এর ছোট RAM stick।
   - **Pin:** stick-এর নিচের ধারের সোনালি দাগগুলো। এগুলো দিয়েই motherboard-এর সঙ্গে data আর বিদ্যুৎ আদান-প্রদান হয়।
   - **DDR4:** RAM-এর চতুর্থ DDR প্রজন্ম (DDR = Double Data Rate)।

   প্রতিটি প্রজন্মের stick-এ একটি খাঁজ (notch) থাকে, আর তার জায়গা আলাদা। তাই DDR3-এর slot-এ DDR4 ঢোকে না। ভুল RAM লাগানো ঠেকাতেই এই ব্যবস্থা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "desktop" আর "DIMM" আছে, তাই laptop-এর SO-DIMM-এর সংখ্যা বাদ।
   - ধাপ ২: "DDR4" আছে, তাই নিচের table-এর DDR4 row দেখুন।
   - ধাপ ৩: DDR4-এর DIMM = **288 pin**।

   | প্রজন্ম | Desktop DIMM | Laptop SO-DIMM | Voltage |
   |---|---|---|---|
   | DDR | 184 | 200 | 2.5 V |
   | DDR2 | 240 | 200 | 1.8 V |
   | DDR3 | 240 | 204 | 1.5 V |
   | **DDR4** | **288** | 260 | 1.2 V |
   | DDR5 | 288 | 262 | 1.1 V |

   **বাকি অপশনগুলো কেন ভুল**

   - A) 184 pin প্রথম প্রজন্মের DDR DIMM-এর।
   - B) 240 pin DDR2 আর DDR3 DIMM-এর।
   - C) 260 pin DDR4-এরই, তবে **laptop**-এর SO-DIMM-এর। ফাঁদ এটাই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Desktop-এর ক্রম: 184, 240, 240, 288, 288।
   - DDR4 ও DDR5 দুটিতেই 288 pin, তবু একটির জায়গায় অন্যটি লাগে না। খাঁজের জায়গা আর voltage আলাদা।
   - প্রজন্ম যত নতুন, voltage তত কম।

   </blockquote>
   </details>

6. **When testing an ATX power supply, what is the standard DC voltage on the yellow wire?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) +3.3 V  
   B) +5 V  
   C) +12 V  
   D) −12 V

   answer: C — +12 V  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) +12 V।** ATX power supply-এর হলুদ (yellow) তারে +12 V থাকে।

   **আগে বেসিকটা বুঝি**

   - **ATX:** desktop computer-এর motherboard আর power supply-এর মাপ ও সংযোগের প্রচলিত standard।
   - **Power supply** দেয়ালের AC বিদ্যুৎকে কয়েক রকম DC voltage-এ বদলায়। কোন তারে কত voltage, তা চেনার জন্য তারের রং আলাদা রাখা হয়।
   - **Ground (কালো তার):** 0 V, অর্থাৎ মাপার শুরুর বিন্দু।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Multimeter (voltage মাপার যন্ত্র) DC voltage mode-এ রাখুন।
   - ধাপ ২: কালো probe কালো তারে (ground), লাল probe হলুদ তারে ধরুন।
   - ধাপ ৩: ঠিক থাকলে প্রায় **+12 V** দেখাবে। 5% কম-বেশি চলে, অর্থাৎ 11.4 V থেকে 12.6 V।

   এই 12 V দিয়েই চলে CPU-র voltage regulator, graphics card, fan আর disk-এর motor। এগুলোর বেশি শক্তি লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) +3.3 V থাকে **কমলা** (orange) তারে।
   - B) +5 V থাকে **লাল** (red) তারে।
   - D) −12 V থাকে **নীল** (blue) তারে।

   **পরীক্ষার জন্য মনে রাখুন**

   | তারের রং | কী থাকে |
   |---|---|
   | হলুদ (yellow) | +12 V |
   | লাল (red) | +5 V |
   | কমলা (orange) | +3.3 V |
   | কালো (black) | Ground, 0 V |
   | নীল (blue) | −12 V |
   | বেগুনি (purple) | +5 V standby |
   | সবুজ (green) | PS_ON, PSU চালু করার সংকেত |
   | ধূসর (grey) | Power Good সংকেত |

   - এই রং প্রচলিত নিয়ম, বাধ্যতামূলক নয়। নতুন অনেক PSU-তে সব তারই কালো, তখন pin-এর অবস্থান দেখে মাপতে হয়।

   </blockquote>
   </details>

7. **A laser printer produces pages where toner smears when touched. Which component has likely failed?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Drum unit  
   B) Fuser assembly  
   C) Pickup roller  
   D) Toner cartridge wiper blade

   answer: B — Fuser assembly  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Fuser assembly।** Fuser তাপ আর চাপ দিয়ে toner-কে কাগজে বসিয়ে দেয়। এটি নষ্ট হলে toner আলগা থাকে, আর হাত লাগলেই ছড়িয়ে যায়।

   **আগে বেসিকটা বুঝি**

   - **Toner:** laser printer-এর কালি। এটি তরল নয়, খুব মিহি শুকনো গুঁড়া।
   - **Drum:** গোল নলের মতো অংশ। এর উপর laser দিয়ে লেখার ছাপ তৈরি হয়, আর toner সেই ছাপে লাগে।
   - **Fuser:** দুটি roller, একটি গরম আর একটি চাপ দেয়। কাগজ এদের মাঝখান দিয়ে বের হয়।

   ![আলগা toner নিয়ে কাগজ গরম roller ও চাপ roller-এর মাঝ দিয়ে গেলে toner গলে কাগজে বসে যায়](images/computer-fundamental-fuser-heat-pressure-0007.svg)
   *মাঝের দুটি roller-ই fuser: বামে toner আলগা, ডানে পাকা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: লেখা কাগজে ঠিকই এসেছে। তার মানে drum আর toner-এর কাজ হয়েছে।
   - ধাপ ২: কিন্তু ছুঁলেই মুছে যাচ্ছে। তার মানে toner গলে কাগজের আঁশে বসেনি।
   - ধাপ ৩: গলানোর কাজ fuser-এর। তাই নষ্ট অংশ **fuser assembly**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Drum নষ্ট হলে একই দাগ বারবার আসে বা লেখা ঝাপসা হয়।
   - C) Pickup roller tray থেকে কাগজ টানে। নষ্ট হলে কাগজ ওঠে না বা আটকে যায়।
   - D) Wiper blade drum-এর বাড়তি toner চেঁছে পরিষ্কার করে। নষ্ট হলে লম্বা দাগ বা আগের পাতার হালকা ছাপ দেখা যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   Laser printing-এর ৭টি ধাপ, ক্রম অনুযায়ী:

   | ধাপ | কী হয় |
   |---|---|
   | 1. Processing | পাতাটি ছবির মতো করে memory-তে সাজানো |
   | 2. Charging | Drum-এ সমান negative charge দেওয়া |
   | 3. Exposing | Laser দিয়ে drum-এ লেখার ছাপ |
   | 4. Developing | ছাপে toner লাগা |
   | 5. Transferring | Drum থেকে কাগজে toner যাওয়া |
   | 6. **Fusing** | তাপ ও চাপে toner পাকা হওয়া |
   | 7. Cleaning | Drum পরিষ্কার করা |

   </blockquote>
   </details>

8. **What is the primary purpose of preventive maintenance?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Increase user accounts  
   B) Reduce hardware failures  
   C) Increase storage usage  
   D) Replace operating systems

   answer: B — Reduce hardware failures  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Reduce hardware failures।** যন্ত্র নষ্ট হওয়ার আগেই যত্ন নেওয়ার উদ্দেশ্য হলো নষ্ট হওয়া কমানো।

   **আগে বেসিকটা বুঝি**

   - **Maintenance:** যন্ত্র ভালো রাখার জন্য দেখাশোনা আর মেরামত।
   - **Preventive:** "prevent" মানে আগেভাগে ঠেকানো। তাই **preventive maintenance** হলো নষ্ট হওয়ার আগেই নিয়ম করে করা যত্ন।

   মোটরসাইকেলের engine oil-এর কথা ভাবুন। Engine বসে যাওয়ার অপেক্ষা না করে নির্দিষ্ট সময় পরপর oil বদলানো হয়। এটাই preventive maintenance।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Computer-এ এর উদাহরণ: fan ও heat sink-এর ধুলা পরিষ্কার, cable ঠিকমতো লাগানো কি না দেখা, disk-এর স্বাস্থ্য পরীক্ষা, পুরোনো battery বা fan বদলানো।
   - ধাপ ২: ধুলা পরিষ্কার থাকলে যন্ত্র কম গরম হয়, আর disk-এর সমস্যা আগেই ধরা পড়ে। ফলে হঠাৎ নষ্ট হওয়া কমে।
   - ধাপ ৩: অপশনের মধ্যে এই ফলটিই লেখা আছে B-তে, hardware failure কমানো।

   **বাকি অপশনগুলো কেন ভুল**

   - A) User account বাড়ানো system administrator-এর কাজ, যন্ত্রের যত্ন নয়।
   - C) Storage-এর ব্যবহার বাড়ানো কোনো maintenance-এর লক্ষ্যই নয়।
   - D) Operating system বদলানো হলো upgrade বা নতুন install, নিয়মিত যত্ন নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | কখন করা হয় |
   |---|---|
   | Preventive | নষ্ট হওয়ার **আগে**, নির্দিষ্ট সময় পরপর |
   | Corrective (reactive) | নষ্ট হওয়ার **পরে** |
   | Predictive | Sensor বা data দেখে যখন বোঝা যায় যে শিগগির নষ্ট হবে |

   - Preventive maintenance-এর লাভ: কম downtime (যন্ত্র বন্ধ থাকার সময়) আর যন্ত্রের লম্বা আয়ু।
   - শুধু corrective-এর উপর ভরসা করলে হঠাৎ কাজ বন্ধ হয়, খরচও বেশি পড়তে পারে।

   </blockquote>
   </details>

9. **A computer powers on, but there is no display and POST fails. Which listed component is a likely cause?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Printer  
   B) Mouse  
   C) RAM  
   D) Speaker

   answer: C — RAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) RAM।** অপশনগুলোর মধ্যে শুধু RAM-এর সমস্যাতেই computer চালু হওয়ার পরীক্ষায় আটকে যায় আর screen কালো থাকে।

   **আগে বেসিকটা বুঝি**

   - **POST (Power-On Self-Test):** computer চালু হওয়ার সঙ্গে সঙ্গে নিজের hardware নিজে পরীক্ষা করা। কাজটি করে BIOS, operating system আসার আগেই।
   - POST দেখে CPU, RAM, graphics card-এর মতো জরুরি অংশ ঠিক আছে কি না।
   - জরুরি কিছু না পেলে POST থেমে যায়। তখন screen-এ কিছু দেখানো যায় না, তাই PC **beep** শব্দ দিয়ে জানায়। এর নাম **beep code**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Powers on" মানে বিদ্যুৎ আসছে, fan ঘুরছে।
   - ধাপ ২: "No display and POST fails" মানে জরুরি কোনো অংশে সমস্যা।
   - ধাপ ৩: Printer, mouse, speaker না থাকলেও computer চালু হয়। কিন্তু RAM ছাড়া CPU কাজের data রাখবে কোথায়? তাই সম্ভাব্য কারণ **RAM**।

   সহজ সমাধান: PC বন্ধ করে plug খুলুন, RAM stick খুলে তার pin পরিষ্কার করে আবার শক্ত করে বসান। না হলে অন্য stick দিয়ে দেখুন।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Printer বাইরের যন্ত্র, শুধু ছাপায় লাগে।
   - B) Mouse না থাকলেও PC চালু হয় আর ছবি আসে।
   - D) Speaker নষ্ট হলে শুধু শব্দ শোনা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - POST চালায় BIOS/UEFI, operating system নয়।
   - একটি ছোট beep = সাধারণত সব ঠিক।
   - লম্বা বা বারবার beep = অনেক board-এ RAM-এর সমস্যা।
   - একটি লম্বা ও দুটি ছোট beep = সাধারণত video-র সমস্যা।
   - Beep-এর অর্থ BIOS নির্মাতাভেদে (AMI, Award, Phoenix) বদলায়, তাই manual দেখতে হয়।
   - Graphics card, CPU বা motherboard-এর দোষেও display না আসতে পারে, তবে সেগুলো এখানে অপশনে নেই।

   </blockquote>
   </details>

10. **What is the primary advantage of hot-swappable server drives?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Increased CPU speed  
   B) Drive replacement without shutting down  
   C) Automatic encryption  
   D) Reduced RAM usage

   answer: B — Drive replacement without shutting down  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Drive replacement without shutting down।** Hot-swappable drive server চালু রেখেই খুলে বদলানো যায়।

   **আগে বেসিকটা বুঝি**

   - **Server:** যে computer অন্য অনেক computer-কে সেবা দেয়, যেমন bank-এর server। এটি দিনরাত চালু রাখতে হয়।
   - **Drive:** data রাখার disk, অর্থাৎ HDD বা SSD।
   - **Swap** মানে অদলবদল। **Hot** মানে এখানে গরম নয়, "চালু অবস্থায়"। তাই **hot swap** = চালু অবস্থায় বদলানো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন bank-এর server-এ একটি disk নষ্ট হলো। Server বন্ধ করলে ATM, online banking সব থেমে যাবে।
   - ধাপ ২: Hot-swappable disk হলে technician সামনে থেকে নষ্ট disk টেনে বের করে নতুনটি ঢুকিয়ে দেন। Server চলতেই থাকে।
   - ধাপ ৩: তাহলে এর প্রধান সুবিধা, বন্ধ না করেই drive বদলানো। একে বলে "no downtime"।

   Data হারায় না কেন? এর সঙ্গে সাধারণত **RAID** থাকে, অর্থাৎ কয়েকটি disk মিলে এমনভাবে data রাখা যে একটি নষ্ট হলেও বাকিগুলো থেকে data পাওয়া যায়। নতুন disk ঢোকালে RAID তাতে data আবার গড়ে নেয় (rebuild)।

   **বাকি অপশনগুলো কেন ভুল**

   - A) CPU-র গতি disk বদলানোর সুবিধার সঙ্গে বাড়ে না।
   - C) Encryption (data গোপন করে রাখা) আলাদা সুবিধা, hot swap থাকলেই আসে না।
   - D) RAM-এর ব্যবহার drive খোলা-লাগানোর উপর নির্ভর করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | শব্দ | মানে |
   |---|---|
   | Hot swap | চালু অবস্থায় বদলানো |
   | Cold swap | আগে বন্ধ করে তারপর বদলানো |
   | Hot spare | আগে থেকে লাগানো বাড়তি disk, একটি নষ্ট হলে নিজে থেকেই কাজে নামে |

   - Hot swap-এর জন্য hardware-এর support লাগে, সাধারণ PC-র ভেতরের disk চালু অবস্থায় টানা যাবে না।
   - USB device-ও চালু অবস্থায় লাগানো-খোলা যায়।

   </blockquote>
   </details>

11. **What does SMART primarily monitor in storage devices?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Network speed  
   B) CPU utilization  
   C) Storage health indicators  
   D) RAM capacity

   answer: C — Storage health indicators  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Storage health indicators।** SMART হলো disk-এর নিজের স্বাস্থ্য নিজে পরীক্ষা করার ব্যবস্থা।

   **আগে বেসিকটা বুঝি**

   **SMART** = **S**elf-**M**onitoring, **A**nalysis and **R**eporting **T**echnology। নামটি ভাঙলেই কাজ বোঝা যায়: নিজে নজর রাখা, বিশ্লেষণ করা, আর জানানো। এটি HDD ও SSD-র ভেতরেই থাকে।

   - **Storage device:** যেখানে data স্থায়ীভাবে থাকে, যেমন HDD, SSD।
   - **Health indicator:** এমন সংখ্যা যা দেখে বোঝা যায় disk ভালো আছে কি না। মানুষের যেমন জ্বর বা রক্তচাপ।
   - **Sector:** disk-এর ছোট ছোট ঘর, যেখানে data লেখা হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: SMART disk-এর ভেতরের কিছু হিসাব রাখে: temperature, মোট কত ঘণ্টা চলেছে, কয়টি sector নষ্ট হয়েছে।
   - ধাপ ২: কোনো হিসাব নির্মাতার দেওয়া সীমা পার হলে সতর্ক করে যে disk নষ্ট হতে পারে।
   - ধাপ ৩: তখন আপনি আগেই backup নিয়ে disk বদলাতে পারেন। অর্থাৎ SMART দেখে storage-এর স্বাস্থ্য।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Network speed মাপে network tool, disk নয়।
   - B) CPU utilization (CPU কতটা ব্যস্ত) দেখায় Task Manager।
   - D) RAM কত GB, তা জানায় BIOS বা operating system।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Reallocated sector count:** নষ্ট sector-এর data যতবার বাড়তি sector-এ সরানো হয়েছে। এটি বাড়তে থাকলে hard disk নষ্ট হওয়ার বড় লক্ষণ।
   - SMART সব আগে থেকে ধরতে পারে না। Google-এর এক গবেষণায় 36% নষ্ট drive-এ আগে কোনো SMART error-ই ছিল না (temperature বাদে)। তাই backup লাগবেই।
   - SMART দেখার tool: CrystalDiskInfo, `smartctl`।

   </blockquote>
   </details>

12. **Which one is an example of primary memory?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) HDD  
    খ) SSD  
    গ) RAM  
    ঘ) DVD

   answer: গ — RAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) RAM।** CPU কাজ করার সময় যে memory সরাসরি ব্যবহার করে, সেটিই primary memory। RAM তা-ই।

   **আগে বেসিকটা বুঝি**

   পড়ার টেবিল আর আলমারির কথা ভাবুন:

   - **Primary memory** যেন **টেবিল**। যে বই এখন পড়ছেন সেটি টেবিলে থাকে, হাত বাড়ালেই পাওয়া যায়। জায়গা কম, কিন্তু দ্রুত।
   - **Secondary memory** যেন **আলমারি**। অনেক বই স্থায়ীভাবে থাকে, কিন্তু পড়তে হলে আগে টেবিলে আনতে হয়।

   Computer-এও তা-ই। Program থাকে HDD বা SSD-তে (আলমারি)। চালালে আগে RAM-এ (টেবিল) আসে, তারপর CPU সেখান থেকে পড়ে।

   ![Memory-র স্তর: উপরে CPU register, তারপর cache, main memory, magnetic disk, optical disk, নিচে magnetic tape](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *যত উপরে, তত দ্রুত আর দামি; যত নিচে, তত বড় আর ধীর। Main memory মানে RAM।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি অপশনে জিজ্ঞাসা করুন, CPU কি এটি থেকে সরাসরি পড়তে পারে?
   - ধাপ ২: HDD, SSD, DVD-র data আগে RAM-এ আনতে হয়। তাই এগুলো secondary।
   - ধাপ ৩: RAM থেকে CPU সরাসরি পড়ে ও লেখে। তাই উত্তর RAM।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) HDD: magnetic hard disk, secondary memory।
   - (খ) SSD: দ্রুত হলেও data স্থায়ীভাবে রাখার জায়গা, তাই secondary।
   - (ঘ) DVD: laser দিয়ে পড়া optical disc, secondary।

   **পরীক্ষার জন্য মনে রাখুন**

   - Primary memory: RAM, ROM (cache ও register-ও CPU-র সরাসরি নাগালে)।
   - Secondary memory: HDD, SSD, pen drive, CD/DVD, magnetic tape।
   - RAM **volatile** (বিদ্যুৎ গেলে data মোছে); ROM আর সব secondary memory **non-volatile**।
   - গতির ক্রম: register > cache > RAM > SSD > HDD > magnetic tape।

   </blockquote>
   </details>

13. **What type of memory is RAM?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Permanent  
    খ) External  
    গ) Volatile  
    ঘ) Optical

   answer: গ — Volatile  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) Volatile।** বিদ্যুৎ চলে গেলেই RAM-এর সব data মুছে যায়, আর এই স্বভাবের নামই volatile।

   **আগে বেসিকটা বুঝি**

   - **RAM (Random Access Memory):** এখন যে program চলছে আর যে file খোলা আছে, সেগুলো সাময়িকভাবে রাখার জায়গা।
   - **Volatile** শব্দের সাধারণ মানে "উবে যায় এমন", যেমন খোলা রাখলে spirit উবে যায়। Memory-র বেলায় মানে, বিদ্যুৎ না থাকলে data উবে যায়।
   - **Non-volatile:** উল্টোটা, বিদ্যুৎ না থাকলেও data থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Word-এ কিছু লিখে save না করেই কারেন্ট গেলে লেখাটি হারিয়ে যায়। কারণ লেখা তখনো RAM-এ ছিল।
   - ধাপ ২: RAM প্রতিটি bit (0 বা 1) রাখে বৈদ্যুতিক charge বা ছোট circuit-এর অবস্থা হিসেবে। বিদ্যুৎ ছাড়া এর কোনোটিই টেকে না।
   - ধাপ ৩: Save করলে লেখা disk-এ যায়, সেটি non-volatile। তাই save করা লেখা থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Permanent (স্থায়ী): RAM অস্থায়ী। স্থায়ী হলো ROM, HDD, SSD।
   - (খ) External (বাইরের): RAM motherboard-এর উপর বসানো ভেতরের memory।
   - (ঘ) Optical: CD, DVD, Blu-ray optical, এগুলো laser দিয়ে পড়া হয়। RAM হলো semiconductor chip।

   **পরীক্ষার জন্য মনে রাখুন**

   | Memory | Volatile? | কোথায় লাগে |
   |---|---|---|
   | DRAM | হ্যাঁ | Main memory; বারবার refresh করতে হয় |
   | SRAM | হ্যাঁ | Cache; দ্রুত ও দামি, refresh লাগে না |
   | ROM | না | BIOS-এর মতো firmware |
   | Flash (SSD, pen drive) | না | স্থায়ী storage |

   - এক লাইনে: RAM = অস্থায়ী, পড়া ও লেখা দুটিই হয়; ROM = স্থায়ী, প্রধানত পড়ার জন্য।

   </blockquote>
   </details>

14. **Which type of printer is most commonly used at bank cash counters to print multi-part deposit slips or carbon-copy receipts?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 801]*  
   (a) Laser Printer  
   (b) Inkjet Printer  
   (c) Dot Matrix Printer  
   (d) Thermal Printer

   answer: c — Dot Matrix Printer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Dot Matrix Printer।** এটি pin দিয়ে কাগজে সত্যি সত্যি আঘাত করে, তাই নিচের carbon copy-তেও লেখা উঠে যায়।

   **আগে বেসিকটা বুঝি**

   - **Multi-part slip:** একসঙ্গে জোড়া কয়েক পাতার form। উপরের পাতায় লিখলে নিচের পাতায়ও ছাপ পড়ে, যেমন bank-এর deposit slip-এর গ্রাহক কপি।
   - Carbon copy-তে ছাপ ফেলতে **চাপ** লাগে। কলম দিয়ে জোরে লিখলে যেমন নিচের পাতায় ওঠে।
   - **Impact printer:** যে printer কাগজে আঘাত করে ছাপে। **Non-impact printer:** যেটি আঘাত না করে কালি, toner বা তাপ দিয়ে ছাপে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একবারে কয়েক পাতায় ছাপতে চাপ চাই, অর্থাৎ impact printer চাই।
   - ধাপ ২: Dot matrix printer-এর মাথায় এক সারি ছোট pin থাকে (সাধারণত 9 বা 24টি)। Pin কালিমাখা ribbon-এ আঘাত করে, আর ছোট ছোট dot মিলে অক্ষর হয়।
   - ধাপ ৩: সেই আঘাতের চাপ নিচের পাতাতেও পৌঁছায়। চারটি অপশনের মধ্যে শুধু এটিই impact printer।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Laser printer toner গলিয়ে এক পাতায় বসায়, আঘাত করে না।
   - (b) Inkjet printer তরল কালির ফোঁটা ছিটায়, নিচের পাতায় কিছুই যায় না।
   - (d) Thermal printer তাপে বিশেষ কাগজ কালো করে। ATM বা দোকানের রসিদে লাগে, তবে carbon copy হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Printer | Impact? | কী দিয়ে ছাপে |
   |---|---|---|
   | Dot matrix, daisy wheel, line printer | হ্যাঁ | আঘাত + ribbon |
   | Laser | না | Toner (গুঁড়া) |
   | Inkjet | না | তরল কালি |
   | Thermal | না | তাপ |

   - Dot matrix শব্দ করে ও ছাপার মান কম, তবে চালানোর খরচ কম।
   - গতির একক: dot matrix-এ CPS (character per second), laser-এ PPM (page per minute)।

   </blockquote>
   </details>

15. **Which printer technology produces high-quality prints using toner?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 807]*  
   (a) Inkjet Printer  
   (b) Dot Matrix Printer  
   (c) Laser Printer  
   (d) Thermal Printer

   answer: c — Laser Printer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Laser Printer।** Toner নামের শুকনো গুঁড়া কালি ব্যবহার করে laser printer, আর এর ছাপাও খুব স্পষ্ট।

   **আগে বেসিকটা বুঝি**

   Printer চেনার সহজ উপায় হলো দেখা, সেটি কী দিয়ে ছাপে:

   | Printer | কী দিয়ে ছাপে |
   |---|---|
   | Laser | **Toner**: খুব মিহি শুকনো গুঁড়া |
   | Inkjet | তরল কালির ছোট ফোঁটা |
   | Dot matrix | কালিমাখা ribbon-এ pin-এর আঘাত |
   | Thermal | তাপ আর বিশেষ কাগজ, কালি লাগে না |

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে "toner" শব্দটি দেখলেই laser printer ধরা যায়। এটি কীভাবে ছাপে, সহজ করে দেখুন:

   - ধাপ ১: ভেতরে একটি গোল **drum** থাকে, তাতে বৈদ্যুতিক charge দেওয়া হয়।
   - ধাপ ২: Laser আলো drum-এর উপর লেখার অদৃশ্য ছাপ আঁকে।
   - ধাপ ৩: Toner শুধু সেই ছাপের জায়গায় লেগে যায়, তারপর কাগজে চলে আসে।
   - ধাপ ৪: **Fuser** নামের গরম roller toner গলিয়ে কাগজে পাকা করে।

   Laser-এর আলোকবিন্দু খুব ছোট, তাই অক্ষরের কিনারা ধারালো হয়। প্রশ্নের "high-quality" কথাটা এখান থেকেই আসে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Inkjet-ও ভালো ছাপে, বিশেষ করে রঙিন ছবি, কিন্তু তরল কালি দিয়ে।
   - (b) Dot matrix-এর লেখা dot দিয়ে তৈরি, তাই মান কম।
   - (d) Thermal printer-এ কালি বা toner কিছুই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Laser ও inkjet = **non-impact**; dot matrix ও daisy wheel = **impact** printer।
   - Photocopier-ও একই পদ্ধতিতে toner দিয়ে কাজ করে।
   - ছাপার সূক্ষ্মতার একক **DPI** (dot per inch), গতির একক **PPM** (page per minute)।
   - ছোঁয়া লাগলে toner মুছে গেলে সমস্যা fuser-এ।

   </blockquote>
   </details>

16. **Which camera is most commonly installed inside banks and offices?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 811]*  
   (a) Bullet Camera  
   (b) Action Camera  
   (c) Thermal Camera  
   (d) Dome Camera

   answer: d — Dome Camera  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Dome Camera।** ঘরের ছাদে লাগানোর জন্য গোল গম্বুজের মতো এই camera-ই bank আর office-এ বেশি দেখা যায়।

   **আগে বেসিকটা বুঝি**

   - **CCTV (Closed-Circuit Television):** নিরাপত্তার জন্য লাগানো camera-র ব্যবস্থা। এর ছবি সবাই দেখে না, শুধু নির্দিষ্ট screen আর recorder-এ যায়।
   - **Dome** মানে গম্বুজ। Camera-টি আধা গোল ঢাকনার ভেতরে থাকে, সাধারণত ছাদে লাগানো।
   - **Bullet camera** লম্বা নলের মতো, দেয়াল থেকে বেরিয়ে থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "inside" আছে, অর্থাৎ ঘরের ভেতরের camera চাই।
   - ধাপ ২: ভেতরে দরকার এমন camera যা কম জায়গা নেয়, চোখে লাগে না, আর অনেকটা জায়গা দেখে।
   - ধাপ ৩: Dome camera-র ঢাকনার কারণে lens কোন দিকে তাক করা, বাইরে থেকে বোঝা কঠিন। কেউ হাত দিয়ে সহজে ঘুরিয়েও দিতে পারে না। তাই bank-এর lobby আর counter-এর জন্য এটি মানানসই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Bullet camera সাধারণত বাইরে লাগে: gate, parking, সীমানা। এটি দূরের জিনিস ভালো দেখে আর সহজেই চোখে পড়ে।
   - (b) Action camera ছোট ব্যক্তিগত camera (যেমন GoPro), খেলা বা ভ্রমণে লাগে।
   - (c) Thermal camera আলো নয়, তাপ দেখে। এতে মানুষের মুখ চেনা কঠিন, তাই counter-এ কাজে আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Camera | কোথায় ভালো |
   |---|---|
   | Dome | ঘরের ভেতর, ছাদে |
   | Bullet | বাইরে, দূরের দৃশ্য |
   | PTZ (Pan-Tilt-Zoom) | বড় জায়গা; ঘোরানো আর zoom করা যায় |

   - **DVR** = analog camera-র recorder, coaxial cable লাগে।
   - **NVR** = IP camera-র recorder, network cable লাগে।

   </blockquote>
   </details>

17. **Raspberry Pi is best described as a:** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 812]*  
   (a) Microprocessor only  
   (b) Network Switch  
   (c) Sensor Module  
   (d) Single-Board Computer

   answer: d — Single-Board Computer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Single-Board Computer।** Raspberry Pi একটি মাত্র circuit board-এর উপর বানানো পুরো একটি ছোট computer।

   **আগে বেসিকটা বুঝি**

   সাধারণ desktop-এ CPU, RAM-এর মতো অংশগুলো আলাদা আলাদা কিনে একসঙ্গে জোড়া লাগাতে হয়। একটি অংশ নষ্ট হলে সেটি খুলে বদলানোও যায়। **Single-board computer (SBC)**-তে এগুলো আগে থেকেই এক board-এ বসানো থাকে। নামের মানেও তা-ই: একটি মাত্র board-এর computer। আকারে এটি প্রায় একটি ATM card-এর সমান, দামও সাধারণ computer-এর চেয়ে অনেক কম। তাই শেখার কাজে আর ছোটখাটো যন্ত্র বানাতে এটি জনপ্রিয়।

   Raspberry Pi-তে থাকে:

   - **SoC (System-on-Chip):** এক chip-এর ভেতরে CPU, GPU ইত্যাদি। Pi-তে Broadcom-এর ARM ধরনের chip থাকে।
   - RAM, আর keyboard, mouse ও monitor লাগানোর জায়গা (USB ও HDMI port)।
   - microSD card-এর জায়গা, যা এর disk-এর কাজ করে।
   - 40টি **GPIO pin** (General-Purpose Input/Output): LED, sensor, motor লাগানোর pin।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Monitor, keyboard আর microSD card লাগালেই Raspberry Pi-তে operating system চলে। এর নিজের OS-এর নাম Raspberry Pi OS, Debian Linux থেকে তৈরি।
   - ধাপ ২: তখন এতে লেখালেখি করা, internet দেখা বা program বানানো যায়, ঠিক সাধারণ computer-এর মতোই। অর্থাৎ এটি শুধু একটি chip বা sensor নয়, পুরো computer।
   - ধাপ ৩: সব আছে এক board-এ, তাই নাম single-board computer।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Microprocessor শুধু CPU chip। Pi-তে CPU ছাড়াও RAM, port, storage-এর জায়গা আছে।
   - (b) Network switch এক network-এর যন্ত্রগুলোর মধ্যে data পৌঁছে দেয়।
   - (c) Sensor module তাপ, আলো ইত্যাদি মাপে। Pi sensor-এর মান পড়তে পারে, কিন্তু নিজে sensor নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Board | ধরন | OS চলে? |
   |---|---|---|
   | Raspberry Pi | Single-board computer | হ্যাঁ (Linux) |
   | Arduino Uno | Microcontroller board (ATmega328P) | না, একটি program চলে |
   | Raspberry Pi Pico | Microcontroller board (RP2040) | না |

   - প্রথম Raspberry Pi আসে 2012 সালে।
   - Microcontroller = এক chip-এ CPU, memory ও I/O, সাধারণত একটি নির্দিষ্ট কাজের জন্য।

   </blockquote>
   </details>

18. **Which of the following devices is NOT a computer peripheral?** *[Officer (IT) 2026 NPU PreliAna 245], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 807], [Officer (IT) 2026 NPU PreliAna 264]*  
   (a) Keyboard  
   (b) Mouse  
   (c) CPU  
   (d) Printer

   answer: c — CPU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) CPU।** CPU computer-এর মূল অংশ, বাইরে থেকে যোগ করা সহায়ক যন্ত্র নয়।

   **আগে বেসিকটা বুঝি**

   - **Peripheral** শব্দটি এসেছে periphery থেকে, যার মানে "চারপাশ" বা "কিনারা"। তাই **peripheral device** = মূল computer-এর চারপাশে লাগানো সহায়ক যন্ত্র। এগুলো দিয়ে data ঢোকানো, ফল দেখা বা data জমা রাখা হয়।
   - **CPU (Central Processing Unit):** এখানে central মানে "কেন্দ্রীয়"। সব হিসাব আর নির্দেশ পালন এখানেই হয়।

   নামেই উত্তর লুকানো: একটি **কেন্দ্রে**, অন্যগুলো **চারপাশে**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে **NOT** আছে, তাই যেটি peripheral নয় সেটি খুঁজতে হবে।
   - ধাপ ২: প্রতিটির বেলায় ভাবুন, এটি খুলে নিলে কি computer আর computer থাকে? Keyboard, mouse বা printer খুললেও থাকে।
   - ধাপ ৩: CPU খুলে নিলে কোনো নির্দেশই চলবে না। তাই CPU মূল অংশ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Keyboard: লেখা ঢোকানোর যন্ত্র, input peripheral।
   - (b) Mouse: pointer নাড়ানো ও click করার যন্ত্র, input peripheral।
   - (d) Printer: কাগজে ফল দেয়, output peripheral।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | উদাহরণ |
   |---|---|
   | Input peripheral | Keyboard, mouse, scanner, microphone, webcam |
   | Output peripheral | Monitor, printer, speaker, projector |
   | Input ও output দুটিই | Touchscreen, modem |
   | Storage peripheral | External HDD, pen drive |
   | Peripheral **নয়** | CPU, RAM, motherboard |

   - CPU = ALU (হিসাব ও তুলনা করে) + Control Unit (সবাইকে নির্দেশ দেয়) + register (খুব ছোট দ্রুত memory)।

   </blockquote>
   </details>

19. **In a CPU, which of the following is a special register that contains the address of the next instruction to be fetched? [ CPU-তে কোনটি এমন একটি বিশেষ রেজিস্টার যা পরবর্তী যে instructionটি fetch করা হবে তার ঠিকানা (address) সংরক্ষণ করে?]** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 213]*  
   (a) Instruction Register  
   (b) Program Counter  
   (c) Index Register  
   (d) General Purpose Register

   answer: b — Program Counter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Program Counter।** এরপর কোন instruction আনতে হবে, তার address লেখা থাকে Program Counter-এ।

   **আগে বেসিকটা বুঝি**

   - **Instruction:** CPU-কে দেওয়া একটি ছোট নির্দেশ, যেমন "যোগ করো"।
   - **Address:** memory-র প্রতিটি ঘরের নম্বর। Program চলার সময় instruction-গুলো memory-তে পরপর থাকে।
   - **Register:** CPU-র ভেতরের খুব ছোট আর খুব দ্রুত memory।
   - **Fetch:** memory থেকে instruction তুলে আনা।

   বই পড়ার সময় bookmark যেমন বলে দেয় এরপর কোন পাতা, Program Counter (PC) তেমনি বলে দেয় এরপর কোন address।

   ![PC-তে 101, যা memory-র পরের instruction SUB-কে দেখায়; IR-এ আছে এখনকার instruction ADD](images/computer-fundamental-program-counter-next-0019.svg)
   *সবুজ তীরটি দেখুন: PC পরের ঘরের ঠিকানা রাখে, আর IR রাখে এখনকার instruction।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন PC-তে আছে 100। CPU সেই address থেকে `ADD` তুলে এনে Instruction Register (IR)-এ রাখে।
   - ধাপ ২: সঙ্গে সঙ্গে PC বেড়ে 101 হয় (ছবিতে সহজ করতে প্রতি instruction এক ঘরের ধরা হয়েছে)।
   - ধাপ ৩: CPU যখন `ADD` চালাচ্ছে, PC তখন পরেরটির address নিয়ে তৈরি। প্রশ্নে "next instruction"-এর "address" চাওয়া হয়েছে, তাই উত্তর Program Counter।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Instruction Register রাখে **এখনকার** instruction-টি নিজেই, পরেরটির address নয়। সবচেয়ে বেশি ভুল হয় এখানে।
   - (c) Index Register array-র মতো পরপর data-র address হিসাব করতে সাহায্য করে।
   - (d) General Purpose Register হিসাবের সময় সাময়িক data রাখে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Register | কী রাখে |
   |---|---|
   | PC | **পরের** instruction-এর address |
   | IR | **এখনকার** instruction |
   | MAR | যে memory ঘরে পড়া বা লেখা হবে তার address |
   | MDR / MBR | Memory থেকে আসা বা যাওয়া data |
   | Accumulator | ALU-র হিসাবের ফল |
   | Stack Pointer | Stack-এর উপরের ঘরের address |

   - Intel 8086-এ একই কাজের register-এর নাম **IP** (Instruction Pointer)।
   - Jump বা function call হলে PC-তে নতুন address বসে।

   </blockquote>
   </details>

20. **Out of all the following, which one isn’t a form of memory?[ নিচের কোনটি মেমোরির একটি রূপ নয়? ]** *[Combined Bank Senior Officer (IT) 04.10.2024 BTBX 501 (ET: ANZA)]*  
   (a) Translation lookaside buffer  
   (b) instruction opcode  
   (c) Instruction cache  
   (d) Instruction Register

   answer: b — instruction opcode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) instruction opcode।** Opcode কোনো রাখার জায়গা নয়, এটি instruction-এর ভেতরের একটি অংশ।

   **আগে বেসিকটা বুঝি**

   - **Memory:** যেখানে data বা instruction **রাখা** যায়। বড় হোক বা ছোট, জায়গা হতে হবে।
   - **Instruction:** CPU-কে দেওয়া নির্দেশ। এর দুটি ভাগ:

   | ভাগ | কী বলে | উদাহরণ: `ADD A, B` |
   |---|---|---|
   | **Opcode** (operation code) | কী কাজ করতে হবে | `ADD` |
   | **Operand** | কার উপর করতে হবে | `A, B` |

   তাহলে opcode হলো তথ্য, আর memory হলো সেই তথ্য রাখার জায়গা। চিঠির লেখা আর আলমারি যেমন এক জিনিস নয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি অপশনে জিজ্ঞাসা করুন, "এর ভেতরে কি কিছু রাখা যায়?"
   - ধাপ ২: TLB, instruction cache আর instruction register, তিনটিতেই রাখা যায়।
   - ধাপ ৩: Opcode-এ কিছু রাখা যায় না। বরং opcode নিজেই অন্য memory-তে থাকে। তাই এটিই memory নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Translation Lookaside Buffer (TLB) একটি ছোট দ্রুত cache। Program-এর ব্যবহার করা virtual address আসলে RAM-এর কোন physical address, তার সাম্প্রতিক তালিকা রাখে।
   - (c) Instruction cache সম্প্রতি ব্যবহার করা instruction CPU-র কাছে রাখে।
   - (d) Instruction Register এখন যে instruction চলছে সেটি রাখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Opcode = **কী** করবে; operand = **কার উপর** করবে।
   - CPU-র ভেতরের memory: register, cache, TLB। বাইরের: RAM, ROM, disk।
   - TLB-তে address পেলে **TLB hit**, না পেলে **TLB miss**; miss হলে page table দেখতে হয়।
   - প্রশ্নটি ভারতের GATE CS 2002 পরীক্ষায়ও এসেছিল।

   </blockquote>
   </details>

21. **c) তিনটি Optical Storage এর নাম লিখুন** *[Titas Gas Sub-Assistant Engineer 24.05.2024 CMPCT 450 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: CD, DVD আর Blu-ray Disc।** তিনটিতেই data পড়া হয় laser আলো দিয়ে, তাই এগুলো optical storage।

   - **CD:** Compact Disc
   - **DVD:** Digital Versatile Disc
   - **Blu-ray Disc (BD)**

   **আগে বেসিকটা বুঝি**

   - **Optical** মানে আলো-সম্পর্কিত। যে storage-এ আলো (laser) দিয়ে data পড়া ও লেখা হয়, সেটিই **optical storage**।
   - Disc-এর গায়ে খুব ছোট গর্ত থাকে, নাম **pit**। গর্তের মাঝের সমান জায়গার নাম **land**।

   ![Disc-এর track-এ pit ও land; laser land-এ পড়লে আলো ভালো ফেরে, pit-এ পড়লে কম ফেরে](images/computer-fundamental-optical-pits-lands-0021.svg)
   *দুটি laser তুলনা করুন: land থেকে আলো বেশি ফেরে, pit থেকে কম।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Disc ঘোরে, আর laser তার track-এর উপর পড়ে।
   - ধাপ ২: Pit আর land থেকে আলো আলাদাভাবে ফেরে। Sensor সেই বদল ধরে।
   - ধাপ ৩: Pit থেকে land বা land থেকে pit-এ **বদল** হলে 1, বদল না হলে 0 ধরা হয়।
   - ধাপ ৪: এভাবে পড়া হয় এমন প্রচলিত তিনটি disc হলো CD, DVD ও Blu-ray।

   Laser-এর wavelength (তরঙ্গদৈর্ঘ্য) যত ছোট, আলোর বিন্দু তত সরু হয়। তখন pit ছোট করা যায়, আর একই মাপের disc-এ বেশি data ধরে।

   | Disc | Laser | Wavelength | এক layer-এ ধারণক্ষমতা |
   |---|---|---|---|
   | CD | Infrared | 780 nm | প্রায় 700 MB |
   | DVD | লাল | 650 nm | 4.7 GB |
   | Blu-ray | নীল-বেগুনি | 405 nm | 25 GB |

   **পরীক্ষার জন্য মনে রাখুন**

   - CD-ROM = শুধু পড়া যায়; CD-R = একবার লেখা যায়; CD-RW = বারবার লেখা যায়।
   - Optical disc হলো secondary ও non-volatile storage (বিদ্যুৎ ছাড়াও data থাকে)।
   - Optical **নয়**: HDD, floppy disk, magnetic tape (magnetic); SSD, pen drive (flash)।

   </blockquote>
   </details>

22. **মাদার বোর্ডে কোনটি 'বিদ্যুৎ নিয়ন্ত্রণ' করে?** *[Combined Bank Senior Officer (ICT) 17.05.2024 CMPCT 404 (ET: ANZA)]*  
   ক. BIOS  
   খ. UPS  
   গ. CPU  
   ঘ. MPSU

   answer: ঘ — MPSU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) MPSU।** Motherboard-এ ঠিক মাপের বিদ্যুৎ দেয় power supply unit, আর অপশনগুলোর মধ্যে এটিই সেই অর্থ বোঝায়।

   **আগে বেসিকটা বুঝি**

   - **PSU (Power Supply Unit):** computer-এর ভেতরের power box। দেয়ালের AC বিদ্যুৎ নিয়ে স্থির DC বিদ্যুৎ দেয়।
   - **SMPS (Switched-Mode Power Supply):** PC-র PSU যে পদ্ধতিতে বানানো, তার নাম। তাই দুটি নাম একই box বোঝাতে চলে।
   - **MPSU** প্রচলিত কোনো শব্দ নয়, খুঁজে এর স্বীকৃত অর্থ পাওয়া যায়নি। সম্ভবত SMPS বা PSU লিখতে গিয়ে ছাপার ভুল।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: PSU 220 V AC থেকে +3.3 V, +5 V আর +12 V DC বানায়।
   - ধাপ ২: 24-pin connector দিয়ে তা motherboard-এ যায়।
   - ধাপ ৩: Board-এর **VRM** (Voltage Regulator Module) 12 V কমিয়ে CPU-র দরকারি অল্প voltage (1 V-এর কাছাকাছি) বানায়।
   - ধাপ ৪: অপশনের মধ্যে "power supply unit" কথাটি আছে শুধু MPSU-র নামে। তাই উত্তর ঘ।

   **বাকি অপশনগুলো কেন ভুল**

   - ক. BIOS একটি firmware (chip-এ রাখা program), computer চালু করে। বিদ্যুৎ দেয় না।
   - খ. UPS (Uninterruptible Power Supply) বাইরের যন্ত্র, কারেন্ট গেলে battery থেকে কিছুক্ষণ চালায়। এটি motherboard-এর অংশ নয়। ফাঁদ এটাই।
   - গ. CPU হিসাব করে, আর নিজেই বিদ্যুৎ খরচ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | কাজ |
   |---|---|
   | SMPS / PSU | AC থেকে স্থির DC |
   | VRM | Motherboard-এ CPU-র voltage ঠিক করা |
   | UPS | কারেন্ট গেলে backup |
   | AVR / stabilizer | AC input-এর voltage স্থির রাখা |
   | CMOS battery | PC বন্ধ থাকলে ঘড়ি ও BIOS setting রাখা |

   </blockquote>
   </details>

23. **Write the name of the 8086 block diagram in following table.** *[BGDCL (Bakhrabad Gas) Assistant Engineer 15.03.2024 BTBX 382 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Bus Interface Unit (BIU) আর Execution Unit (EU)।** 8086-এর block diagram এই দুটি বড় ভাগে ভাগ করা। (প্রশ্নের মূল table-টি এখানে নেই, তাই প্রধান অংশগুলোর নাম দেওয়া হলো।)

   **আগে বেসিকটা বুঝি**

   - **8086:** Intel-এর একটি 16-bit microprocessor, অর্থাৎ একবারে 16 bit নিয়ে কাজ করে।
   - **Block diagram:** যন্ত্রের ভেতরে কোন অংশ কার সঙ্গে যুক্ত, তার নকশা।
   - **Bus:** তারের গুচ্ছ, যা দিয়ে data আর address চলাচল করে।

   রেস্তোরাঁর কথা ভাবুন। একজন বাজার থেকে জিনিস এনে সাজিয়ে রাখেন (**BIU**), আরেকজন রান্না করেন (**EU**)। দুজন একসঙ্গে কাজ করলে সময় বাঁচে।

   ![8086-এর block diagram: BIU-তে segment register, IP, address adder ও 6-byte queue; EU-তে general purpose register, ALU, control unit ও flag](images/microprocessor-and-computer-architecture-8086-block-diagram-biu-eu.jpg)
   *দেখুন, memory-র সঙ্গে যোগাযোগ শুধু BIU-র; EU কাজ পায় queue থেকে।*

   **এবার প্রশ্নটা সমাধান করি**

   | | BIU | EU |
   |---|---|---|
   | কাজ | Memory ও I/O থেকে instruction ও data আনা-নেওয়া | Instruction বুঝে চালানো |
   | Register | Segment register: CS, DS, SS, ES; সঙ্গে IP | AX, BX, CX, DX; SP, BP, SI, DI; flag register |
   | অন্য অংশ | Address adder, 6-byte instruction queue | 16-bit ALU, control unit, instruction decoder |

   - ধাপ ১: BIU memory থেকে instruction এনে **queue**-তে (লাইনে) সাজায়।
   - ধাপ ২: EU লাইনের সামনে থেকে একটি নিয়ে চালায়।
   - ধাপ ৩: EU চালানোর সময়েই BIU পরেরগুলো আনতে থাকে। একসঙ্গে চলার এই কৌশলের নাম **pipelining**।

   **Address কীভাবে হয়:** 8086-এর address 20 bit, কিন্তু register 16 bit। তাই adder দুটি register মেলায়: physical address = segment × 10H + offset। যেমন CS = 1000H, IP = 0020H হলে 10000H + 0020H = **10020H**।

   **পরীক্ষার জন্য মনে রাখুন**

   - Data bus ও ALU 16-bit; address bus 20-bit, তাই $2^{20}$ byte = 1 MB memory।
   - Queue: 8086-এ 6 byte, 8088-এ 4 byte।
   - Flag মোট 9টি: 6টি status (CF, PF, AF, ZF, SF, OF) ও 3টি control (TF, IF, DF)।
   - IP আর segment register থাকে **BIU**-তে, EU-তে নয়।

   </blockquote>
   </details>

24. **Which of the following is a non-volatile memory? [ নিচের কোনটি নন-ভোলাটাইল (Non-volatile) মেমোরি? ]** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 350 (ET: ANZA)]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

   answer: c — ROM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) ROM।** বিদ্যুৎ বন্ধ হলেও ROM-এর লেখা মোছে না।

   **আগে বেসিকটা বুঝি**

   - **Volatile memory:** বিদ্যুৎ গেলেই সব ভুলে যায়। যেন হোয়াইটবোর্ডের লেখা, যা দিনশেষে মুছে যায়।
   - **Non-volatile memory:** বিদ্যুৎ ছাড়াও মনে রাখে। যেন ছাপানো বই।
   - **ROM (Read-Only Memory):** এমন memory যা প্রধানত পড়ার জন্য, লেখা হয় আগেই।

   ![বামে RAM, লেখা আছে temporary ও volatile; ডানে ROM chip, লেখা আছে permanent ও non-volatile](images/computer-fundamental-ram-vs-rom.webp)
   *বামের RAM অস্থায়ী, ডানের ROM স্থায়ী।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Computer চালু করার মুহূর্তে RAM খালি থাকে। তাহলে প্রথম program-টি কোথা থেকে আসবে?
   - ধাপ ২: সেটি এমন জায়গায় থাকতে হবে, যেখানে বিদ্যুৎ ছাড়াও data থাকে। তাই BIOS রাখা হয় ROM-এ।
   - ধাপ ৩: RAM, cache, register তিনটিই বিদ্যুৎ ছাড়া খালি হয়ে যায়। তাই non-volatile শুধু ROM।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) RAM: চলমান program-এর অস্থায়ী জায়গা, volatile।
   - (b) Cache: CPU-র কাছের দ্রুত memory (SRAM), volatile।
   - (d) Register: CPU-র ভেতরের সবচেয়ে ছোট ও দ্রুত memory, volatile।

   **পরীক্ষার জন্য মনে রাখুন**

   | ROM-এর ধরন | কীভাবে মোছা যায় |
   |---|---|
   | Mask ROM | মোছা যায় না, কারখানাতেই লেখা |
   | PROM | মোছা যায় না, ব্যবহারকারী একবার লিখতে পারেন |
   | EPROM | Ultraviolet (UV) আলো দিয়ে |
   | EEPROM | বিদ্যুৎ দিয়ে, সাধারণত এক এক byte করে |
   | Flash | বিদ্যুৎ দিয়ে, block ধরে |

   - অন্য non-volatile storage: HDD, SSD, pen drive, CD/DVD, magnetic tape।
   - এখনকার BIOS থাকে flash memory-তে, তাই update করা যায়।

   </blockquote>
   </details>

25. **The Expansion cards are inserted into ______ in a computer.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 CMPCT 41 (ET: N/A)]*  
   (a) Slots of CPU  
   (b) Hard Disk of CPU  
   (c) Peripheral Devices  
   (d) None of above

   answer: a — Slots of CPU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Slots of CPU।** Expansion card বসে motherboard-এর expansion slot-এ। এখানে "CPU" বলতে processor chip নয়, computer-এর পুরো বাক্সটা বোঝানো হয়েছে।

   **আগে বেসিকটা বুঝি**

   - **Expansion** মানে বাড়ানো। **Expansion card** হলো ছোট circuit board, যা computer-এ নতুন ক্ষমতা যোগ করে। যেমন ভালো ছবির জন্য graphics card, network-এর জন্য network card।
   - **Slot:** motherboard-এর লম্বা সরু খাঁজ, যেখানে card চেপে বসানো হয়।
   - **"CPU":** আসল অর্থ processor। তবে অনেকে computer-এর বাক্সটাকেই (system unit) CPU বলেন। এই অপশনে সেই কথ্য অর্থটাই ধরা হয়েছে।

   ![Expansion card-এর নিচের সোনালি ধারটি motherboard-এর expansion slot-এ চেপে বসানো হচ্ছে](images/computer-fundamental-expansion-card-slot-0025.svg)
   *সবুজ ঘরটিই slot: card-এর সোনালি ধার এর ভেতরে ঢোকে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Card-কে CPU আর RAM-এর সঙ্গে data আদান-প্রদান করতে হয়। তাই সেটি motherboard-এর সঙ্গে যুক্ত হতে হবে।
   - ধাপ ২: সেই সংযোগের জায়গা expansion slot, যা system unit-এর ভেতরে।
   - ধাপ ৩: অপশনে "slot" আছে শুধু (a)-তে। তাই উত্তর (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Hard disk data জমা রাখে, এর ভেতরে card বসানো যায় না।
   - (c) Peripheral device হলো keyboard, printer-এর মতো বাইরের সহায়ক যন্ত্র।
   - (d) (a) ঠিক আছে, তাই "None of above" হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Slot | কবে আসে | মূল কথা |
   |---|---|---|
   | ISA | 1981 | IBM PC-র প্রথম দিকের slot |
   | PCI | 1990-এর দশকের শুরু (1992-93) | ISA-র জায়গা নেয় |
   | AGP | 1997 | শুধু graphics card-এর জন্য |
   | PCI Express (PCIe) | 2003 | PCI ও AGP দুটির জায়গা নেয়; এখনকার standard |

   - PCIe-র মাপ: x1, x4, x8, x16। Graphics card সাধারণত x16-এ বসে।
   - প্রচলিত card: graphics card, NIC (network interface card), sound card।

   </blockquote>
   </details>

26. **কোনটি আউটপুট ডিভাইস?** *[BPSC Instructor 31.10.2022 CMPCT 69 (ET: N/A)]*  
   (ক) মাউস  
   (খ) প্রিন্টার  
   (গ) কি বোর্ড  
   (ঘ) স্ক্যানার  
   **উত্তর: খ**

   answer: খ — প্রিন্টার  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) প্রিন্টার।** Printer computer-এর ফল কাগজে বের করে দেয়, তাই এটি output device।

   **আগে বেসিকটা বুঝি**

   - **Input device:** যা দিয়ে computer-এর **ভেতরে** data বা নির্দেশ যায়। *In* = ভেতরে।
   - **Output device:** যা দিয়ে computer-এর ফল **বাইরে** আমাদের কাছে আসে। *Out* = বাইরে।

   চেনার উপায় একটাই: data কোন দিকে যাচ্ছে? আপনার কাছ থেকে computer-এ গেলে input, computer থেকে আপনার কাছে এলে output।

   **এবার প্রশ্নটা সমাধান করি**

   | যন্ত্র | Data-র দিক | ধরন |
   |---|---|---|
   | মাউস | আপনি → computer (নড়াচড়া, click) | Input |
   | **প্রিন্টার** | computer → আপনি (ছাপা কাগজ) | **Output** |
   | কি বোর্ড | আপনি → computer (লেখা) | Input |
   | স্ক্যানার | কাগজ → computer (ছবি) | Input |

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) মাউস: pointer-এর নড়াচড়া আর click পাঠায়, input।
   - (গ) কি বোর্ড: কোন key চাপলেন তা পাঠায়, input।
   - (ঘ) স্ক্যানার: printer-এর ঠিক উল্টো। কাগজের লেখা বা ছবি computer-এ **ঢোকায়**। কাগজের কাজ দেখে দুটিকে গুলিয়ে ফেলবেন না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Hard copy** = কাগজে ছাপা output (printer, plotter)। **Soft copy** = screen-এ দেখা output (monitor)।
   - **Plotter** = বড় নকশা বা map আঁকার output device।
   - Input: keyboard, mouse, scanner, microphone, webcam, joystick, OMR, OCR, MICR, barcode reader।
   - Output: monitor, printer, speaker, projector, plotter।
   - দুটিই: touchscreen, modem।

   </blockquote>
   </details>

27. **Which technology is used in Compact Disk (CD)?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 55 (ET: N/A)]*  
   (ক) Mechanical  
   (খ) Laser  
   (গ) Electrical  
   (ঘ) Electro magnetic

   answer: খ — Laser  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Laser।** CD-র data পড়া হয় laser আলো ফেলে, তাই CD একটি optical storage।

   **আগে বেসিকটা বুঝি**

   - **Laser:** খুব সরু আর সোজা একটি আলোর রেখা।
   - **CD (Compact Disc):** চকচকে গোল চাকতি। এর গায়ে একটি লম্বা পেঁচানো পথ (track) থাকে।
   - Track-এ খুব ছোট গর্ত থাকে, নাম **pit**। গর্তের মাঝের সমান অংশের নাম **land**। এগুলো দিয়েই data লেখা।

   আয়নায় আলো ফেললে যেমন ফিরে আসে, CD-তেও তা-ই হয়। তবে pit আর land থেকে আলো সমানভাবে ফেরে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: CD ঘোরার সময় drive-এর laser (780 nm, চোখে প্রায় দেখা যায় না এমন infrared) track-এ পড়ে।
   - ধাপ ২: Pit আর land-এর সীমানায় ফিরে আসা আলো বদলায়।
   - ধাপ ৩: Sensor সেই বদল ধরে 0 ও 1 বানায়। পুরো কাজটাই আলোর, তাই উত্তর Laser।

   CD-R-এ লেখার সময়ও laser লাগে: তাপে dye-এর (রঙের) স্তর বদলে দাগ তৈরি হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Mechanical: disc ঘোরাতে motor লাগে ঠিকই, কিন্তু data পড়ার সময় কিছু disc-কে ছোঁয় না।
   - (গ) Electrical: বৈদ্যুতিক charge দিয়ে data রাখে SSD, pen drive, RAM।
   - (ঘ) Electro magnetic: চুম্বক দিয়ে data রাখে hard disk, floppy disk, magnetic tape।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রযুক্তি | উদাহরণ |
   |---|---|
   | Optical (laser) | CD, DVD, Blu-ray |
   | Magnetic | HDD, floppy disk, magnetic tape |
   | Semiconductor / flash | SSD, pen drive, memory card |

   - ধারণক্ষমতা: CD প্রায় 700 MB, DVD 4.7 GB, Blu-ray 25 GB (এক layer)।
   - CD-ROM শুধু পড়া, CD-R একবার লেখা, CD-RW বারবার লেখা।

   </blockquote>
   </details>

28. **BIOS দিয়ে কি বোঝানো হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 60 (ET: BUET)]*  
   a) Basic Input / Output System  
   b) Basic Interrupt / Output System  
   c) Basic Interrupt / Outcome System  
   d) ওপরের কোনটিই নয়।

   answer: a — Basic Input / Output System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Basic Input / Output System।** Computer চালু হলে সবার আগে যে ছোট program চলে, তার পুরো নাম এটি।

   **আগে বেসিকটা বুঝি**

   নামটি ভেঙে দেখুন:

   - **Basic:** প্রাথমিক, একেবারে শুরুর
   - **Input / Output:** keyboard, disk, screen-এর মতো যন্ত্রের সঙ্গে data আদান-প্রদান
   - **System:** ব্যবস্থা

   অর্থাৎ যন্ত্রাংশের সঙ্গে কথা বলার প্রাথমিক ব্যবস্থা। BIOS থাকে motherboard-এর flash ROM chip-এ। Hardware-এর ভেতরে স্থায়ীভাবে রাখা এমন software-কে বলে **firmware**।

   ![Power on করার পর BIOS চালু, POST, boot device খোঁজা, তারপর OS RAM-এ আসা](images/computer-fundamental-bios-boot-steps-0028.svg)
   *বাম থেকে ডানে দেখুন: সবুজ তিনটি ধাপ BIOS-এর।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Power চাপলে BIOS চালু হয়।
   - ধাপ ২: **POST** (Power-On Self-Test) চালিয়ে CPU, RAM ইত্যাদি পরীক্ষা করে।
   - ধাপ ৩: কোন disk-এ operating system আছে খোঁজে। এই খোঁজার ক্রমের নাম boot order।
   - ধাপ ৪: সেখান থেকে boot loader চালু করে, আর সেটি operating system-কে RAM-এ আনে।

   এখানে Input/Output যন্ত্র চালু করাই মূল কাজ, তাই নামেও "Input / Output"।

   **বাকি অপশনগুলো কেন ভুল**

   - b) "Input"-এর জায়গায় "Interrupt" বসানো, এমন কোনো পুরো নাম নেই।
   - c) "Interrupt" আর "Outcome", দুটি শব্দই বানানো।
   - d) (a) ঠিক, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - BIOS **program** থাকে flash ROM-এ; BIOS **setting** থাকে CMOS RAM-এ, যা CMOS battery-তে চলে।
   - BIOS-এর আধুনিক রূপ **UEFI** (Unified Extensible Firmware Interface)। এতে Secure Boot আছে।
   - পুরোনো BIOS-এর MBR পদ্ধতিতে disk প্রায় 2 TB পর্যন্ত; UEFI-র GPT-তে তার চেয়ে বড় disk চলে।
   - **Cold boot** = বন্ধ অবস্থা থেকে চালু; **warm boot** = restart।

   </blockquote>
   </details>

29. **নিচের কোনটি ইনপুট ডিভাইস নয়?** *[BCIC Assistant Programmer 2022 CMPCT 61 (ET: BUET)]*  
   (ক) মাউস  
   (খ) কীবোর্ড  
   (গ) মনিটর  
   (ঘ) জয়স্টিক

   answer: গ — মনিটর  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) মনিটর।** Monitor computer-এর ফল আমাদের দেখায়, কিছু ভেতরে পাঠায় না। তাই এটি input নয়, output device।

   **আগে বেসিকটা বুঝি**

   - **Input device** আপনার কথা computer-কে জানায়। যেমন মানুষের চোখ-কান, যা দিয়ে খবর ভেতরে যায়।
   - **Output device** computer-এর উত্তর আপনাকে জানায়। যেমন মানুষের মুখ, যা দিয়ে কথা বাইরে আসে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "ইনপুট ডিভাইস **নয়**"। তাই চারটির মধ্যে যেটি আলাদা, সেটি খুঁজুন।
   - ধাপ ২: মাউস, কীবোর্ড, জয়স্টিক তিনটিই হাত দিয়ে চালান, আর এদের সংকেত computer-এ যায়। তাই input।
   - ধাপ ৩: Monitor-এ আপনি শুধু **দেখেন**। Data computer থেকে আপনার দিকে আসে। তাই output।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) মাউস: হাতের নড়াচড়া আর click পাঠায়, input।
   - (খ) কীবোর্ড: চাপা key-র সংকেত পাঠায়, input।
   - (ঘ) জয়স্টিক: game বা simulator-এ দিক বোঝানোর হাতল, input।

   **পরীক্ষার জন্য মনে রাখুন**

   | Input | Output |
   |---|---|
   | Keyboard, mouse, joystick, trackball | Monitor |
   | Scanner, light pen, webcam | Printer, plotter |
   | Microphone | Speaker, projector |
   | OMR, OCR, MICR, barcode reader | |

   - **Touchscreen** input ও output দুটিই: ছুঁলে সংকেত যায়, আবার ছবিও দেখায়।
   - Screen-এ দেখা ফল **soft copy**, কাগজে ছাপা ফল **hard copy**।
   - Monitor-এর আরেক নাম **VDU** (Visual Display Unit)।
   - Screen-এর মাপ নেওয়া হয় কোনাকুনি, inch-এ; সূক্ষ্মতা মাপা হয় pixel-এ, যেমন 1920 × 1080।

   </blockquote>
   </details>

30. **How can you clear CMOS password?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 127 (ET: N/A)]*  
   a) Changing motherboard's jumper setting  
   b) Formatting the system  
   c) Removing BIOS battery  
   d) None of the above

   answer: c — Removing BIOS battery  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Removing BIOS battery।** Battery খুলে ফেললে CMOS memory বিদ্যুৎ পায় না, তাই জমানো password মুছে যায়। তবে অপশন (a)-ও বাস্তবে কাজ করে, সে কথা নিচে আছে।

   **আগে বেসিকটা বুঝি**

   - **BIOS password:** computer চালু করার বা BIOS setting-এ ঢোকার password। এটি Windows-এর password নয়।
   - **CMOS RAM:** motherboard-এর খুব ছোট memory, যেখানে এই password আর অন্য BIOS setting থাকে।
   - এই memory **volatile**, মানে বিদ্যুৎ না পেলে সব ভুলে যায়। PC বন্ধ থাকলে একে বিদ্যুৎ দেয় coin আকারের battery (সাধারণত CR2032)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Password মুছতে হলে CMOS RAM-এর বিদ্যুৎ বন্ধ করতে হবে।
   - ধাপ ২: PC বন্ধ করে plug খুলুন, power button কিছুক্ষণ চেপে বাকি charge শেষ করুন।
   - ধাপ ৩: Battery খুলে কয়েক মিনিট (Intel বলে 1 থেকে 5 মিনিট) অপেক্ষা করুন, তারপর আবার লাগান।
   - ধাপ ৪: এখন password-সহ সব BIOS setting আগের default অবস্থায়।

   **অপশন (a) নিয়ে কথা:** অনেক motherboard-এ **clear-CMOS jumper** থাকে (ছোট pin আর ঢাকনা, নাম CLR_CMOS বা JBAT1)। এর অবস্থান বদলালেও password মোছে, Intel-এর নির্দেশনায় দুটি উপায়ই আছে। তাই প্রশ্নটি দ্ব্যর্থক। পরীক্ষার দেওয়া উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - a) কাজ করে, তবে দেওয়া উত্তরে এটি ধরা হয়নি। সব board-এ jumper না-ও থাকতে পারে।
   - b) Format করলে hard disk মোছে। Password তো disk-এ নেই, আছে motherboard-এ।
   - d) (c) কাজ করে, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - CMOS clear করলে তারিখ-সময়, boot order আর BIOS password মোছে; disk-এর file মোছে **না**।
   - নতুন অনেক laptop-এ password আলাদা নিরাপদ chip-এ থাকে, তাই battery খুললেও যায় না।
   - Battery দুর্বল হওয়ার লক্ষণ: প্রতিবার ভুল সময়, "CMOS checksum error"।

   </blockquote>
   </details>

31. **What is the best way to protect your hard drive data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 127 (ET: N/A)]*  
   a) Regular Backup  
   b) Run a regular diagnosis  
   c) Periodically defrag it  
   d) Run scandisk at least once a week

   answer: a — Regular Backup  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Regular Backup।** Disk নষ্ট হলেও অন্য জায়গায় copy থাকলে data ফেরত পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **Hard drive:** যে disk-এ আপনার file স্থায়ীভাবে থাকে। এর ভেতরে চাকতি ঘোরে, তাই একদিন না একদিন নষ্ট হবেই।
   - **Backup:** file-এর আরেকটি copy অন্য disk বা cloud-এ রাখা। যেমন দরকারি দলিলের photocopy অন্য বাসায় রাখা।

   প্রশ্নটি ভালো করে পড়ুন: drive বাঁচানোর কথা নয়, **drive-এর data** বাঁচানোর কথা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সবচেয়ে খারাপ ঘটনা ভাবুন: disk পুড়ে গেল, চুরি হলো বা ransomware-এ আটকে গেল।
   - ধাপ ২: প্রতিটি অপশনে জিজ্ঞাসা করুন, তখন data ফেরত পাব?
   - ধাপ ৩: Diagnosis, defrag, scandisk কোনোটিতেই দ্বিতীয় copy নেই। শুধু backup-এ আছে। তাই উত্তর (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - b) Diagnosis বলে দিতে পারে disk দুর্বল হচ্ছে, কিন্তু হারানো data ফেরত দেয় না।
   - c) Defrag এক file-এর ছড়ানো টুকরোগুলো পাশাপাশি সাজায়। এতে HDD **দ্রুত** হয়, data নিরাপদ হয় না।
   - d) ScanDisk disk-এর ভুল খুঁজে ঠিক করে আর নষ্ট sector (data রাখার ছোট ঘর) চিহ্নিত করে। এটিও copy রাখে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Backup-এর ধরন | কী copy করে |
   |---|---|
   | Full | সবকিছু |
   | Incremental | **শেষ যেকোনো backup**-এর পর যা বদলেছে |
   | Differential | **শেষ full backup**-এর পর যা বদলেছে |

   - **3-2-1 নিয়ম:** 3টি copy, 2 রকম media-তে, 1টি অন্য জায়গায় (off-site)।
   - RAID backup **নয়**। RAID 1 দুই disk-এ একই data রাখে, কিন্তু ভুলে file মুছলে দুটি থেকেই মোছে।
   - Windows-এ ScanDisk-এর জায়গায় এখন `chkdsk` চলে।

   </blockquote>
   </details>

32. **Which would you do first when troubleshooting a faulty monitor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)]*  
   a) Check its connections to the computer and power source  
   b) Use a meter to check the CRT and internal circuitry for continuity  
   c) Power down the monitor, then turn it on again to see if that corrects the problem  
   d) Power down the computer, then turn it on a pain to see if that corrects the problem

   answer: a — Check its connections to the computer and power source  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Check its connections to the computer and power source।** সবচেয়ে সহজ, নিরাপদ আর খরচ ছাড়া পরীক্ষাটি আগে করতে হয়: তার ঠিকমতো লাগানো আছে কি না।

   **আগে বেসিকটা বুঝি**

   - **Troubleshooting:** সমস্যার কারণ ধাপে ধাপে খুঁজে বের করা।
   - Monitor-এর ছবি দেখাতে দুটি জিনিস লাগে:
     - **বিদ্যুৎ**, power cable দিয়ে আসে।
     - **ছবির সংকেত**, computer থেকে video cable (VGA, HDMI বা DisplayPort) দিয়ে আসে।

   যেকোনো একটি না এলেই screen কালো, অথচ monitor হয়তো একদম ভালো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে জানতে চাওয়া হয়েছে "first", অর্থাৎ সবার আগে কী করবেন।
   - ধাপ ২: নিয়ম হলো সহজ থেকে কঠিন। ঘরের বাতি না জ্বললে আগে switch দেখেন, দেয়াল ভাঙেন না।
   - ধাপ ৩: Cable দেখতে কয়েক সেকেন্ড লাগে, কোনো যন্ত্রও লাগে না। তাই এটিই প্রথম কাজ।

   **বাকি অপশনগুলো কেন ভুল**

   - b) Meter দিয়ে CRT-র ভেতর পরীক্ষা করা শেষের কাজ, তা-ও শুধু প্রশিক্ষিত লোকের। CRT monitor-এর ভেতরে বিপজ্জনক high voltage থাকে, plug খোলার পরেও কয়েক দিন থাকতে পারে।
   - c) Monitor বন্ধ করে চালু করা যায়, তবে তার আগে জানতে হবে বিদ্যুৎ আর সংকেত আদৌ পৌঁছাচ্ছে কি না।
   - d) Computer restart করলে ঢিলা cable ঠিক হয় না। (অপশনের "a pain" আসলে "again", ছাপার ভুল।)

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: cable ও switch দেখা, setting দেখা (brightness, input source), অন্য monitor দিয়ে পরীক্ষা, শেষে মেরামত।
   - Monitor-এর power light জ্বলে কিন্তু "No Signal" লেখা: video cable বা graphics card দেখুন।
   - Power light-ই জ্বলে না: power cable বা socket দেখুন।
   - CRT = Cathode Ray Tube, পুরোনো ভারী monitor।

   </blockquote>
   </details>

33. **Most PCs give a single beep on boot up to indicate that the hardware is ok. If you do not get any beep, then what will be the first thing to check?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)]*  
   a) System board  
   b) RAM  
   c) Power supply  
   d) Speaker

   answer: c — Power supply  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Power supply।** বিদ্যুৎ না পেলে computer পরীক্ষাও চালাতে পারে না, beep-ও দিতে পারে না। তাই আগে দেখতে হয় বিদ্যুৎ আসছে কি না।

   **আগে বেসিকটা বুঝি**

   - **Boot up:** computer চালু হওয়া।
   - **POST (Power-On Self-Test):** চালু হয়েই BIOS নামের ছোট program hardware পরীক্ষা করে নেয়।
   - সব ঠিক থাকলে অনেক PC **একটি ছোট beep** দেয়। সমস্যা থাকলে কয়েকটি beep দেয়, যার নাম **beep code**।

   তাহলে তিনটি অবস্থা হতে পারে:

   | কী শুনলেন | মানে |
   |---|---|
   | একটি ছোট beep | সব ঠিক |
   | কয়েকটি বা লম্বা beep | POST চলেছে, কোনো অংশে দোষ পেয়েছে |
   | **কোনো শব্দ নেই** | POST হয়তো শুরুই হয়নি |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "do not get any beep", অর্থাৎ তৃতীয় অবস্থা।
   - ধাপ ২: POST চলতে ও speaker বাজতে বিদ্যুৎ লাগে। তাই সবচেয়ে গোড়ার সন্দেহ বিদ্যুৎ।
   - ধাপ ৩: আগে দেখুন power cord, দেয়ালের socket, power supply-র switch আর motherboard-এ তার লাগানো আছে কি না। তাই উত্তর power supply।

   **বাকি অপশনগুলো কেন ভুল**

   - a) System board (motherboard) নষ্ট হতে পারে, তবে বিদ্যুৎ ঠিক আছে জানার পরেই সেটি দেখবেন।
   - b) RAM খারাপ হলে সাধারণত চুপ থাকে না, বারবার বা লম্বা beep দেয়।
   - d) Speaker নষ্ট বলে সন্দেহ করবেন তখন, যখন PC ঠিকই চালু হচ্ছে, শুধু শব্দ নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - নিয়ম: আগে বিদ্যুৎ, তারপর অন্য অংশ।
   - একটি লম্বা ও দুটি ছোট beep = সাধারণত video-র সমস্যা।
   - Beep code BIOS নির্মাতাভেদে আলাদা (AMI, Award, Phoenix)।
   - নতুন অনেক motherboard-এ speaker-ই থাকে না, তাই beep না হওয়া মানেই দোষ নয়।

   </blockquote>
   </details>

34. **Which one is wrong statement for BIOS of a computer?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991]*  
   a) Connect microprocessor and I/O  
   b) Manages data flow  
   c) Loads the operating system  
   d) Provide storage

   answer: d — Provide storage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Provide storage।** BIOS computer চালু করে আর যন্ত্রাংশের সঙ্গে যোগাযোগ করায়; file রাখার জায়গা দেয় না।

   **আগে বেসিকটা বুঝি**

   - **BIOS (Basic Input/Output System):** motherboard-এর chip-এ রাখা ছোট program। Computer চালু হলে সবার আগে চলে।
   - **I/O (Input/Output) device:** keyboard, screen, disk, mouse ইত্যাদি।
   - **Storage:** যেখানে আপনার file স্থায়ীভাবে থাকে, যেমন hard disk, SSD।

   BIOS-কে দোভাষী ভাবুন। একদিকে microprocessor আর operating system, অন্যদিকে নানা যন্ত্র। মাঝখানে BIOS কথা পৌঁছে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "**wrong** statement", তাই ভুল বাক্যটি খুঁজতে হবে।
   - ধাপ ২: BIOS-এর কাজের সঙ্গে একে একে মেলান:

   | বাক্য | ঠিক? | কেন |
   |---|---|---|
   | a) Microprocessor ও I/O যুক্ত করে | হ্যাঁ | নামেই আছে Input/Output |
   | b) Data flow সামলায় | হ্যাঁ | OS আর disk, keyboard, video-র মধ্যে data আদান-প্রদান করায় |
   | c) Operating system load করে | হ্যাঁ | Disk খুঁজে boot loader চালু করে |
   | d) Storage দেয় | **না** | এটি hard disk বা SSD-র কাজ |

   - ধাপ ৩: ভুল বাক্য শুধু (d)।

   BIOS নিজে একটি ছোট chip-এ থাকে ঠিকই, কিন্তু সেখানে আপনি file রাখতে পারেন না। **নিজে রাখা থাকা** আর **রাখার জায়গা দেওয়া** এক কথা নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - a), b), c) তিনটিই BIOS-এর সত্যিকারের কাজ। প্রশ্নে ভুল বাক্য চাওয়া হয়েছে বলে এগুলো উত্তর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - চালু হওয়ার ক্রম: power on → BIOS → POST (hardware পরীক্ষা) → boot loader → OS।
   - BIOS হলো **firmware**, থাকে ROM বা flash chip-এ।
   - BIOS setting (তারিখ, boot order) থাকে CMOS memory-তে, চলে CMOS battery-তে।
   - BIOS-এর আধুনিক রূপ UEFI।

   </blockquote>
   </details>

35. **কি-বোর্ড একটি-** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) ট্রান্সডিউসার  
   b) ট্রান্সমিটার  
   c) চ্যানেল  
   d) সব কযটি

   answer: a — ট্রান্সডিউসার  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) ট্রান্সডিউসার।** Keyboard আঙুলের চাপকে বৈদ্যুতিক সংকেতে বদলায়, আর এমন বদলের যন্ত্রকেই transducer বলে।

   **আগে বেসিকটা বুঝি**

   - **Transducer:** যে যন্ত্র এক ধরনের শক্তিকে আরেক ধরনের শক্তিতে বদলায়।
   - চেনা উদাহরণ: **microphone** শব্দকে বৈদ্যুতিক সংকেত বানায়, **speaker** বৈদ্যুতিক সংকেতকে আবার শব্দ বানায়।
   - **Transmitter:** যে যন্ত্র সংকেত দূরে পাঠায়, যেমন radio station-এর যন্ত্র।
   - **Channel:** যে পথ দিয়ে সংকেত যায়, যেমন তার বা বাতাস।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি key চাপলেন। এটি যান্ত্রিক (mechanical) শক্তি, অর্থাৎ নড়াচড়ার শক্তি।
   - ধাপ ২: Key-র নিচের switch লেগে বৈদ্যুতিক (electrical) সংকেত তৈরি হলো।
   - ধাপ ৩: Keyboard-এর ভেতরের chip সেই সংকেত থেকে key-র নম্বর (**scan code**) বানিয়ে computer-এ পাঠাল।
   - ধাপ ৪: Mechanical থেকে electrical, শক্তির রূপ বদলেছে। তাই keyboard একটি **transducer**।

   **বাকি অপশনগুলো কেন ভুল**

   - b) ট্রান্সমিটার: এর মূল কাজ সংকেত দূরে পাঠানো। Keyboard-এর মূল কাজ চাপকে সংকেতে বদলানো।
   - c) চ্যানেল: এটি পথ, যন্ত্র নয়। Keyboard-এর তারটিকে channel বলা যেত, keyboard-কে নয়।
   - d) সব কয়টি: b আর c মেলে না, তাই এটিও হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Transducer-এর উদাহরণ: microphone, speaker, keyboard, তাপ বা চাপ মাপার sensor।
   - Communication system-এর তিন অংশ: **transmitter → channel → receiver**।
   - Keyboard একটি **input device**।

   </blockquote>
   </details>

36. **What is the word length of a personal computer?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 137 (ET: N/A)]*  
   a) 32 bits  
   b) 8 bits  
   c) 64 bits  
   d) 16 bits

   answer: c — 64 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 64 bits।** এখনকার personal computer-এর CPU একবারে 64 bit নিয়ে কাজ করে।

   **আগে বেসিকটা বুঝি**

   - **Bit:** computer-এর সবচেয়ে ছোট তথ্য, একটি 0 বা 1।
   - **Word:** CPU একবারে যতগুলো bit নিয়ে স্বাভাবিকভাবে কাজ করে।
   - **Word length:** সেই bit-এর সংখ্যা।

   রাস্তার lane-এর কথা ভাবুন। 8 lane-এর রাস্তায় একসঙ্গে 8টি গাড়ি যায়, 64 lane-এ যায় 64টি। Word length যত বড়, CPU একবারে তত বেশি data সামলায়।

   **এবার প্রশ্নটা সমাধান করি**

   সময়ের সঙ্গে word length বেড়েছে:

   | সময়ের CPU | Word length |
   |---|---|
   | Intel 8080 (1970-এর দশক) | 8 bit |
   | Intel 8086, 80286 | 16 bit |
   | Intel 80386 ও পরের অনেক বছর | 32 bit |
   | **এখনকার PC (x86-64, ARM64)** | **64 bit** |

   - ধাপ ১: প্রশ্নে কোনো পুরোনো CPU-র নাম নেই, শুধু "personal computer"।
   - ধাপ ২: তাই এখনকার সাধারণ PC ধরতে হবে, আর সেটি 64-bit।

   একটু সাবধানতা: প্রশ্নটি দ্ব্যর্থক, কারণ সব যুগের PC-তে মান এক ছিল না। আবার Intel-এর নিজের কাগজপত্রে এখনো "word" মানে 16 bit লেখা থাকে। সেটি 8086-এর সময়ের পুরোনো নাম, CPU-র ক্ষমতা নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - a) 32 bits: 80386 থেকে 2000-এর দশকের শুরুর PC।
   - b) 8 bits: 1970-এর দশকের microcomputer।
   - d) 16 bits: 8086 ও 80286-এর যুগ।

   **পরীক্ষার জন্য মনে রাখুন**

   - 8 bit = 1 byte, তাই 64 bit = 64 ÷ 8 = 8 byte।
   - 32-bit address দিয়ে সর্বোচ্চ $2^{32}$ byte = 4 GB memory ধরা যায়। এর বেশি RAM-এর জন্য 64-bit লাগে।
   - Word length মাপা হয় **bit**-এ।

   </blockquote>
   </details>

37. **Which one is output device?** *[BREB Assistant Enforcement Coordinator 2021 CMPCT 140 (ET: N/A)]*  
   ক. Microphone  
   খ. CD-Drive  
   গ. Monitor  
   ঘ. None of them

   answer: গ — Monitor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) Monitor।** Monitor-এর পর্দায় আমরা computer-এর ফল দেখি, তাই এটি output device।

   **আগে বেসিকটা বুঝি**

   Computer-এর কাজ তিন ধাপে হয়: data নেয়, হিসাব করে, ফল দেয়।

   - **Input device** data **নেয়**।
   - **CPU** হিসাব করে।
   - **Output device** ফল **দেয়**।
   - **Storage device** data জমা রাখে, পরে কাজে লাগানোর জন্য।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Microphone-এ আপনি কথা বলেন, সেটি computer-এ যায়। দিক ভেতরের, তাই input।
   - ধাপ ২: CD-Drive disc থেকে data পড়ে। এর পরিচয় storage device হিসেবে।
   - ধাপ ৩: Monitor-এ লেখা, ছবি, video আমাদের কাছে আসে। দিক বাইরের, তাই **output**।

   **বাকি অপশনগুলো কেন ভুল**

   - ক. Microphone: শব্দ ভেতরে পাঠায়, input। Speaker হলে output হতো, এই জোড়াটি গুলিয়ে ফেলবেন না।
   - খ. CD-Drive: CD-তে data পড়ার (writer হলে লেখারও) যন্ত্র, অর্থাৎ storage device।
   - ঘ. None of them: Monitor ঠিক, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Input | Output | দুটিই |
   |---|---|---|
   | Microphone | Speaker | Mic-সহ headset |
   | Keyboard, mouse | Monitor | Touchscreen |
   | Scanner, webcam | Printer, plotter, projector | Modem |

   - Monitor-এর আরেক নাম **VDU** (Visual Display Unit)।
   - Monitor দেয় **soft copy** (পর্দার ফল), printer দেয় **hard copy** (কাগজের ফল)।

   </blockquote>
   </details>

38. **Data are entered into a computer through;** *[BREB Assistant Enforcement Coordinator 2021 CMPCT 140 (ET: N/A)]*  
   ক. Software  
   খ. Output device  
   গ. Input device  
   ঘ. Memory

   answer: গ — Input device  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) Input device।** Computer-এ data ঢোকানোর দরজা হলো keyboard, mouse, scanner-এর মতো input device।

   **আগে বেসিকটা বুঝি**

   - **Data:** কাঁচা তথ্য, যেমন আপনার নাম, একটি সংখ্যা বা একটি ছবি।
   - Computer শুধু 0 আর 1 বোঝে। **Input device** আমাদের লেখা, শব্দ বা ছবিকে সেই 0-1 সংকেতে বদলে ভেতরে পাঠায়।

   ![Computer-এর block diagram: input unit, CPU (control unit, ALU, memory), secondary storage ও output unit](images/computer-fundamental-functional-units-block-diagram.webp)
   *Input unit থেকে data ভেতরে ঢোকে, আর output unit দিয়ে ফল বের হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন আপনি calculator program-এ 2 + 3 করবেন:

   - ধাপ ১: Keyboard-এ 2, + আর 3 চাপলেন। এটাই data ঢোকা, **input**।
   - ধাপ ২: সংখ্যাগুলো memory-তে গেল, সেখান থেকে CPU নিয়ে যোগ করল।
   - ধাপ ৩: Monitor-এ 5 দেখা গেল, এটি output।

   প্রশ্নে জানতে চেয়েছে data ঢোকে কী দিয়ে, অর্থাৎ ধাপ ১। তাই উত্তর input device।

   **বাকি অপশনগুলো কেন ভুল**

   - ক. Software হলো program, যা hardware-কে কাজের নির্দেশ দেয়। Data ঢোকানোর যন্ত্র নয়।
   - খ. Output device উল্টো দিকে কাজ করে, ফল বাইরে দেয়।
   - ঘ. Memory ঢোকার **পরে** data রাখে। ব্যবহারকারীর কাছ থেকে সরাসরি নেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: **Input → Process → Output**, আর দরকার হলে Storage।
   - CPU = Control Unit + ALU + register।
   - Input device: keyboard, mouse, scanner, microphone, joystick, light pen, webcam।
   - OMR গোল ভরাট পড়ে, OCR ছাপা লেখা পড়ে, MICR bank cheque-এর চৌম্বক কালির লেখা পড়ে। তিনটিই input device।

   </blockquote>
   </details>

39. **কম্পিউটার মনিটরকে আরও বলা হয়-** *[BPSC Senior Instructor (MEW) 2021 CMPCT 144 (ET: N/A)]*  
   (ক) DVU  
   (খ) UVD  
   (গ) VDU  
   (ঘ) CCTV

   answer: গ — VDU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) VDU।** Monitor-এর পুরোনো নাম Visual Display Unit, সংক্ষেপে VDU।

   **আগে বেসিকটা বুঝি**

   নামটি ভেঙে দেখুন, monitor-এর কাজই লেখা আছে:

   - **V = Visual:** চোখে দেখার
   - **D = Display:** দেখানো
   - **U = Unit:** যন্ত্র বা অংশ

   অর্থাৎ চোখে দেখার মতো করে দেখায় যে অংশ।

   **মনে রাখার সহজ উপায়**

   - আগে দেখার জিনিস (**V**isual), তারপর দেখানো (**D**isplay), শেষে যন্ত্র (**U**nit)। এই ক্রম মনে রাখলে V-D-U উল্টোপাল্টা হবে না।
   - নামটি মূলত ব্রিটিশ ইংরেজিতে চলত, CRT (Cathode Ray Tube) নামের ভারী কাচের monitor-এর যুগে। 1990-এর দশকে এর ব্যবহার কমে আসে, এখন সবাই "monitor" বা "display" বলে। তবে পরীক্ষায় পুরোনো নামটি এখনো আসে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) DVU আর (খ) UVD: একই তিনটি অক্ষর এলোমেলো করে বানানো। Monitor-এর এমন কোনো নাম নেই।
   - (ঘ) CCTV = Closed-Circuit Television, নিরাপত্তা camera-র ব্যবস্থা। এর ছবি monitor-এ দেখা যায় ঠিকই, কিন্তু এটি monitor-এর নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Monitor একটি **output device**, এর ফলকে **soft copy** বলে।
   - Monitor-এর ধরন: CRT (পুরোনো, ভারী), LCD, LED, OLED।
   - **Resolution** = পর্দার মোট pixel (ছবির ক্ষুদ্রতম বিন্দু), যেমন 1920 × 1080।
   - পর্দার মাপ নেওয়া হয় কোনাকুনি, inch-এ।
   - উত্তর আমেরিকায় একই জিনিসের নাম VDT (Video Display Terminal)।

   </blockquote>
   </details>

40. **Which technology has made possible to pinpoint precision to the optical storage?** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. Optical fibers  
   b. Electronics guns  
   c. Magnetic heads  
   d. Laser beams

   answer: d — Laser beams  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Laser beams।** Laser আলোকে খুব ছোট একটি বিন্দুতে ফেলা যায়, তাই disc-এর একদম নির্দিষ্ট জায়গায় পড়া ও লেখা সম্ভব হয়।

   **আগে বেসিকটা বুঝি**

   - **Pinpoint precision:** সুইয়ের আগার মতো ছোট জায়গায় নিখুঁতভাবে কাজ করা।
   - **Optical storage:** আলো দিয়ে পড়া ও লেখার storage, যেমন CD, DVD, Blu-ray।
   - **Laser beam:** এক রঙের সরু আলোর রেখা। টর্চের আলো ছড়িয়ে যায়, laser প্রায় ছড়ায় না।

   Disc-এর data থাকে **pit** নামের অতি ক্ষুদ্র গর্তে। একটি pit একটি চুলের চেয়েও অনেক সরু।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এত ছোট pit আলাদা করে পড়তে হলে আলোর বিন্দুও তত ছোট হতে হবে।
   - ধাপ ২: Lens দিয়ে laser-কে সেই মাপের বিন্দুতে জড়ো করা যায়, সাধারণ আলোকে যায় না।
   - ধাপ ৩: Pit আর তার পাশের সমান জায়গা (**land**) থেকে আলো আলাদাভাবে ফেরে, আর সেখান থেকে 0 ও 1 পাওয়া যায়। তাই উত্তর laser beam।

   **বাকি অপশনগুলো কেন ভুল**

   - a. Optical fiber কাচের সরু তার, আলো দিয়ে network-এর data দূরে নেয়। নামে "optical" থাকায় এটিই ফাঁদ।
   - b. Electron gun (প্রশ্নে "Electronics guns" ছাপা) পুরোনো CRT monitor-এ ছবি আঁকত।
   - c. Magnetic head hard disk আর magnetic tape-এ চুম্বক দিয়ে পড়ে ও লেখে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Disc | Laser | এক layer-এ কত ধরে |
   |---|---|---|
   | CD | Infrared, 780 nm | প্রায় 700 MB |
   | DVD | লাল, 650 nm | 4.7 GB |
   | Blu-ray | নীল-বেগুনি, 405 nm | 25 GB |

   - সূত্রটা এক লাইনে: wavelength ছোট → আলোর বিন্দু ছোট → pit ছোট → বেশি data।

   </blockquote>
   </details>

41. **How many generations are an available of USB specifications?** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. One  
   b. Two  
   c. Three  
   d. Four

   answer: c — Three  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Three।** প্রশ্নের উত্তরে USB-র তিনটি প্রজন্ম ধরা হয়েছে: USB 1.x, USB 2.0 আর USB 3.x। তবে এখন USB4-ও আছে, সে কথা নিচে।

   **আগে বেসিকটা বুঝি**

   - **USB (Universal Serial Bus):** mouse, pen drive, phone ইত্যাদি computer-এ লাগানোর একই রকম সংযোগের নিয়ম। *Universal* মানে সবার জন্য এক।
   - **Specification:** নিয়মের বই, যাতে লেখা থাকে গতি কত, তার কেমন হবে।
   - **Generation:** নিয়মের বড় বড় সংস্করণ। প্রতিবার মূলত গতি বেড়েছে।
   - **Mbps / Gbps:** সেকেন্ডে কত megabit বা gigabit data যায়। 1 Gbps = 1000 Mbps।

   **এবার প্রশ্নটা সমাধান করি**

   | প্রজন্ম | সাল | সর্বোচ্চ গতি |
   |---|---|---|
   | 1) USB 1.0 / 1.1 | 1996 / 1998 | 12 Mbps |
   | 2) USB 2.0 | 2000 | 480 Mbps |
   | 3) USB 3.0 / 3.1 / 3.2 | 2008 / 2013 / 2017 | 5 / 10 / 20 Gbps |
   | USB4 | 2019 | 40 Gbps (2022-এর Version 2.0-তে 80 Gbps) |

   - ধাপ ১: প্রধান সংখ্যাটি দেখে গুনুন: 1, 2, 3। তাই বহু বছর ধরে বইয়ে তিনটি প্রজন্ম লেখা হতো।
   - ধাপ ২: USB4 বের হয় 2019-এ, আর পরীক্ষাটি 2020-এর। উত্তরে পুরোনো গণনাই ধরা হয়েছে।

   এখনকার হিসাবে USB4 ধরলে চারটি হয়। তাই একই প্রশ্ন নতুন করে এলে অপশন দেখে ভেবে উত্তর দিন।

   **বাকি অপশনগুলো কেন ভুল**

   - a. One আর b. Two: USB 3.0 এসেছে 2008-এ, তাই পরীক্ষার সময় তিনটির কম হওয়ার সুযোগ নেই।
   - d. Four: USB4 ধরলে ঠিক হতো, কিন্তু দেওয়া উত্তরে ধরা হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - নাম: USB 2.0 = High Speed, USB 3.0 = SuperSpeed।
   - এক USB host controller-এ সর্বোচ্চ **127টি** device: address 7 bit, তাই $2^7 - 1 = 127$ (0 নম্বরটি আলাদা রাখা)।
   - USB **serial** (এক এক bit করে data যায়) এবং **hot-pluggable** (চালু অবস্থায় লাগানো যায়)।
   - Type-C connector দুই দিক থেকেই ঢোকানো যায়।

   </blockquote>
   </details>

42. **Small computer system interface (SCSI) is pronounced as ________?** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. Asei  
   b. Scuzzy  
   c. SCSI  
   d. None

   answer: b — Scuzzy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Scuzzy।** SCSI লেখা হলেও মুখে বলা হয় "স্কাজি"।

   **আগে বেসিকটা বুঝি**

   **SCSI** = **S**mall **C**omputer **S**ystem **I**nterface। এটি computer-এর সঙ্গে hard disk, tape drive, scanner-এর মতো যন্ত্র লাগানোর একটি পুরোনো নিয়ম বা standard।

   - **Interface:** দুটি যন্ত্রের সংযোগের জায়গা ও নিয়ম।
   - **Bus:** একটি common তার, যাতে কয়েকটি যন্ত্র একসঙ্গে যুক্ত থাকে।

   **মনে রাখার সহজ উপায়**

   - S-C-S-I চারটি অক্ষর আলাদা করে বলা ঝামেলার। তাই অক্ষরগুলো জুড়ে একটি শব্দ বানানো হয়েছে: **SCuzzy**। শুরুর "SC" দুটিতেই এক।
   - গল্প আছে, নির্মাতাদের একজন নামটি "sexy"-র মতো উচ্চারণ করাতে চেয়েছিলেন, কিন্তু চালু হয়ে যায় "scuzzy"।

   **বাকি অপশনগুলো কেন ভুল**

   - a. Asei: এমন কোনো উচ্চারণ নেই।
   - c. SCSI: এটি তো লেখার রূপ। প্রশ্নে জানতে চেয়েছে উচ্চারণ।
   - d. None: (b) ঠিক, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - SCSI বেশি চলত server আর workstation-এ। সাধারণ PC-তে চলত IDE (PATA), পরে SATA।
   - পুরোনো parallel SCSI-র এক bus-এ 8-bit হলে 8টি, 16-bit হলে 16টি device (controller-সহ) থাকতে পারে।
   - Parallel SCSI bus-এর দুই মাথায় **terminator** লাগাতে হয়, যাতে সংকেত ধাক্কা খেয়ে ফিরে না আসে।
   - এর আধুনিক রূপ **SAS** (Serial Attached SCSI), এখনকার server-এর disk-এ চলে।
   - আরও কিছু উচ্চারণ: GUI = "gooey", SQL = "sequel" বা S-Q-L।

   </blockquote>
   </details>

43. **BIOS কী** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)]*  
   A) Hardware  
   B) Firmware  
   C) Software  
   D) Combination of hardware and software

   answer: B — Firmware  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Firmware।** BIOS এমন একটি program, যা motherboard-এর chip-এ স্থায়ীভাবে রাখা থাকে। Hardware-এর ভেতরে রাখা এমন program-এর নামই firmware।

   **আগে বেসিকটা বুঝি**

   | শব্দ | মানে | উদাহরণ |
   |---|---|---|
   | **Hardware** | হাতে ধরা যায় এমন যন্ত্রাংশ | RAM, keyboard |
   | **Software** | নির্দেশের সমষ্টি, অর্থাৎ program | MS Word, Windows |
   | **Firmware** | Hardware-এর chip-এ রাখা software, যা সেই যন্ত্রকে চালায় | BIOS, router-এর ভেতরের program |

   *Firm* মানে শক্ত বা স্থির। Firmware তাই software-এর মতো নরম (সহজে বদলানো যায়) নয়, আবার hardware-এর মতো কঠিনও নয়, মাঝামাঝি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: BIOS (Basic Input/Output System) কি হাতে ধরা যায়? না, এটি program। তাই শুধু hardware নয়।
   - ধাপ ২: এটি কি Word-এর মতো disk-এ install করা? না, এটি ROM বা flash chip-এ থাকে। বিদ্যুৎ না থাকলেও মোছে না।
   - ধাপ ৩: Chip-এ স্থায়ীভাবে রাখা, আর যন্ত্র চালু করে। এটাই **firmware**-এর সংজ্ঞা।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Hardware: chip-টি hardware, কিন্তু BIOS হলো তার ভেতরের program।
   - C) Software: বড় অর্থে ভুল নয়, কারণ firmware-ও এক ধরনের software। তবে সঠিক ও নির্দিষ্ট নাম firmware, আর সেটি অপশনে আছে।
   - D) Combination of hardware and software: firmware-এর ঢিলেঢালা বর্ণনা হিসেবে কোথাও কোথাও লেখা হয়। নির্দিষ্ট শব্দ থাকতে বর্ণনা বাছবেন না।

   **পরীক্ষার জন্য মনে রাখুন**

   - BIOS-এর কাজ: POST (hardware পরীক্ষা), setting ঠিক করা, operating system চালু করানো।
   - আগে BIOS থাকত ROM-এ, পরে EPROM ও EEPROM-এ, এখন **flash memory**-তে। তাই update করা যায়।
   - BIOS setting আলাদা জায়গায়, CMOS RAM-এ থাকে।
   - আধুনিক রূপ UEFI, সেটিও firmware।

   </blockquote>
   </details>

44. **Which one is not contained in MICR code?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 158 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 998]*  
   A) Account number  
   B) Bank number  
   C) Cheque number  
   D) Country code

   answer: D — Country code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Country code।** Cheque-এর নিচের MICR লাইনে cheque, bank আর account-এর নম্বর থাকে, দেশের কোনো code থাকে না।

   **আগে বেসিকটা বুঝি**

   **MICR** = **M**agnetic **I**nk **C**haracter **R**ecognition, অর্থাৎ চৌম্বক কালিতে লেখা অক্ষর চেনা।

   - Cheque-এর একদম নিচে একটু অদ্ভুত চেহারার সংখ্যার সারি দেখবেন। সেটিই MICR লাইন।
   - এর কালিতে iron oxide থাকে, যা চুম্বকে সাড়া দেয়। Machine চুম্বক দিয়ে পড়ে, তাই উপরে সিল বা কলমের দাগ পড়লেও সাধারণত পড়তে পারে।

   ![Cheque-এর নিচে MICR লাইনের চার ভাগ: cheque number, routing number, account number ও transaction code](images/computer-fundamental-micr-line-fields-0044.svg)
   *নিচের চারটি ঘর বাম থেকে ডানে দেখুন (সংখ্যাগুলো বানানো নমুনা)।*

   **এবার প্রশ্নটা সমাধান করি**

   বাংলাদেশের cheque-এ MICR লাইনের অংশগুলো মেলাই:

   - ধাপ ১: **Cheque number:** কোন পাতা। অপশন C আছে।
   - ধাপ ২: **Routing number** (9 digit): কোন bank, কোন জেলা, কোন branch। অপশন B আছে।
   - ধাপ ৩: **Account number:** কার account। অপশন A আছে।
   - ধাপ ৪: **Transaction code:** কী ধরনের লেনদেন।

   Country code কোথাও নেই। Cheque দেশের ভেতরের bank-গুলোর মধ্যেই নিষ্পত্তি হয়, তাই দেশের নাম জানানোর দরকার পড়ে না।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Account number, B) Bank number, C) Cheque number তিনটিই MICR লাইনে **থাকে**। প্রশ্নে চেয়েছে যেটি থাকে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | কী পড়ে | কোথায় লাগে |
   |---|---|---|
   | MICR | চৌম্বক কালির লেখা | Bank cheque |
   | OCR | ছাপা লেখা, আলো দিয়ে | Scan করা কাগজকে text বানানো |
   | OMR | ভরাট করা গোল দাগ | MCQ-র উত্তরপত্র |

   - MICR font দুটি: **E-13B** (14টি চিহ্ন: 10টি সংখ্যা + 4টি symbol) আর **CMC-7**।
   - বাংলাদেশে MICR cheque চালু হয় 2010 সালে, Bangladesh Bank-এর উদ্যোগে।
   - Country code থাকে SWIFT code-এ, যা বিদেশি লেনদেনে লাগে।

   </blockquote>
   </details>

45. **Which one is the modifier key of the keyboard?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 159 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999]*  
   A) Shift  
   B) Backspace  
   C) Esc  
   D) F4

   answer: A — Shift  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Shift।** Shift একা প্রায় কিছুই করে না, কিন্তু চেপে ধরে রাখলে অন্য key-র কাজ বদলে দেয়।

   **আগে বেসিকটা বুঝি**

   Modify মানে বদলানো। যে key চেপে ধরে রেখে অন্য একটি key চাপলে সেই দ্বিতীয় key-র কাজ সাময়িকভাবে বদলে যায়, তাকে **modifier key** বলে।

   | যা চাপলেন | যা হলো |
   |---|---|
   | `a` | a |
   | `Shift` + `a` | A |
   | `1` | 1 |
   | `Shift` + `1` | ! |

   দেখুন, `Shift` নিজে কোনো অক্ষর লেখেনি। সে শুধু `a` আর `1`-এর ফল বদলে দিয়েছে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনকে একটি প্রশ্ন করুন: "এটি চেপে ধরে রাখলে কি অন্য key-র কাজ বদলায়?"

   - ধাপ ১: Backspace, Esc আর F4 একা চাপলেই নিজের কাজ করে ফেলে, অন্য key-র দরকার হয় না।
   - ধাপ ২: `Shift` একা চাপলে সাধারণত কিছু হয় না, অন্য key-র সঙ্গেই এর কাজ। তাই উত্তর **Shift**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Backspace cursor-এর বাম পাশের অক্ষর মোছে।
   - (C) Esc চলতি কাজ বাতিল করে বা কোনো window থেকে বের হতে সাহায্য করে।
   - (D) F4 একটি function key। `Alt` + `F4` চাপলে window বন্ধ হয়, তবে সেখানে modifier হলো `Alt`, F4 নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Modifier key: Shift, Ctrl, Alt, AltGr, Fn, Windows key। Mac-এ Command, Option, Control, Shift।
   - Toggle key: একবার চাপলে চালু, আবার চাপলে বন্ধ। যেমন Caps Lock, Num Lock, Scroll Lock।
   - Function key: F1 থেকে F12। অনেক program-এ F1 = Help, browser-এ F5 = Refresh।
   - Navigation key: arrow key, Home, End, Page Up, Page Down।
   - Shortcut-এ modifier আগে চেপে ধরতে হয়: `Ctrl` + `C` (copy), `Ctrl` + `V` (paste)।

   </blockquote>
   </details>

46. **The job of ________ is to translate the array of dots into text.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 162 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001]*  
   A) MICR  
   B) VGA  
   C) OMR  
   D) OCR

   answer: D — OCR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) OCR।** ছবির ভেতরের dot-এর নকশা দেখে কোনটা কোন অক্ষর, তা চিনে text বানায় OCR।

   **আগে বেসিকটা বুঝি**

   একটি ছাপা কাগজ scan করলে computer কী পায়? সে পায় একটি ছবি। আর ছবি মানে হাজার হাজার ছোট dot (pixel) পাশাপাশি সাজানো। প্রশ্নের "array of dots" বলতে এটাই বোঝানো হয়েছে: সারি ধরে সাজানো অনেক dot।

   আপনি ছবিতে "T" দেখছেন, কিন্তু computer দেখছে শুধু কিছু কালো আর কিছু সাদা dot। তাই ওই ছবি থেকে একটি শব্দ copy বা search করা যায় না।

   **OCR** (Optical Character Recognition) মানে আলো দিয়ে নেওয়া ছবি থেকে character চেনা। এটি dot-এর আকৃতি দেখে সত্যিকারের অক্ষর বের করে।

   ![ছোট ঘরের কালো dot দিয়ে আঁকা T, মাঝে OCR, ডানে লেখা অক্ষর T](images/computer-fundamental-ocr-dots-to-text-0046.svg)
   *বাম দিকে শুধু dot, OCR-এর পরে ডান দিকে সত্যিকারের অক্ষর।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Input হলো array of dots, অর্থাৎ scan করা ছবি।
   - ধাপ ২: Output হলো text, অর্থাৎ অক্ষর।
   - ধাপ ৩: ছবি থেকে অক্ষর চেনার কাজটিই **OCR**-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) MICR (Magnetic Ink Character Recognition) bank cheque-এর magnetic ink-এ ছাপা character পড়ে।
   - (B) VGA (Video Graphics Array) monitor-এ ছবি দেখানোর একটি standard। এটি কিছু চিনতে পারে না।
   - (C) OMR (Optical Mark Recognition) শুধু দেখে নির্দিষ্ট ঘরে দাগ আছে কি না, যেমন MCQ-র উত্তরপত্রে। অক্ষর পড়ে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রযুক্তি | কী পড়ে | কোথায় লাগে |
   |---|---|---|
   | OCR | ছাপা অক্ষর | scan করা পাতা থেকে text |
   | OMR | ভরাট করা দাগ | MCQ উত্তরপত্র |
   | MICR | magnetic ink-এর character | bank cheque |
   | Barcode reader | কালো-সাদা দাগ | দোকানের পণ্য |

   - OMR দেখে দাগটি **কোথায়** আছে, OCR দেখে আকৃতিটি **কেমন**।

   </blockquote>
   </details>

47. **A barcode reader emits ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 162 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001]*  
   A) sound  
   B) light  
   C) beeps  
   D) smell

   answer: B — light  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) light।** Barcode reader দাগগুলোর উপর আলো ফেলে, আর ফিরে আসা আলো মেপে code পড়ে।

   **আগে বেসিকটা বুঝি**

   **Barcode** হলো কালো দাগ আর সাদা ফাঁকের একটি নকশা। দাগ ও ফাঁকগুলো কোনোটা চওড়া, কোনোটা সরু। এই চওড়া-সরুর হিসাবেই একটি সংখ্যা লুকানো থাকে, যেমন পণ্যের নম্বর।

   **Emit** মানে নিজের ভেতর থেকে বের করা। প্রশ্নটি জানতে চায়, দাগ পড়ার জন্য reader কী বের করে।

   আলোর একটি সহজ ধর্ম কাজে লাগে:

   - কালো জিনিস আলো শুষে নেয়, তাই আলো কম ফেরে।
   - সাদা জিনিস আলো ফিরিয়ে দেয়, তাই আলো বেশি ফেরে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Reader-এর LED বা laser barcode-এর উপর **আলো** ফেলে।
   - ধাপ ২: ভেতরের একটি sensor (photodiode, যা আলোকে বিদ্যুতের signal-এ বদলায়) ফিরে আসা আলো মাপে। সাদায় signal বেশি, কালোয় কম।
   - ধাপ ৩: Decoder এই বেশি-কমের ধরন থেকে সংখ্যা বের করে computer-এ পাঠায়।

   পড়ার আসল কাজটি আলো দিয়ে হয়, তাই উত্তর **light**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) sound ও (C) beeps: scan সফল হলে reader "beep" শব্দ করে ঠিকই। কিন্তু ওটা শুধু আপনাকে জানানোর জন্য, code পড়ার কাজে লাগে না। এই ফাঁদেই বেশি ভুল হয়।
   - (D) smell: গন্ধের সঙ্গে এর কোনো সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Barcode reader একটি **input device**।
   - ধরন: pen (wand), laser scanner, CCD/LED scanner, camera imager।
   - সাধারণ barcode 1D, মানে তথ্য থাকে এক দিকে। QR code 2D, তাই অনেক বেশি তথ্য ধরে। QR code পড়তে camera imager লাগে।
   - দোকানের পণ্যের code: UPC (Universal Product Code) ও EAN।

   </blockquote>
   </details>

48. **In a plasma display, gas is electrified by grid of ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 162 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001]*  
   A) electronics  
   B) phosphors  
   C) electron  
   D) electrodes

   answer: D — electrodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) electrodes।** খাড়া আর আড়াআড়ি electrode মিলে একটি জাল বানায়, আর সেই জাল দিয়েই gas-এ বিদ্যুৎ দেওয়া হয়।

   **আগে বেসিকটা বুঝি**

   Plasma display মানে এমন একটি পাতলা পর্দা, যার ভেতরে লাখ লাখ ছোট বন্ধ খোপ থাকে। প্রতিটি খোপকে বলে **cell**। Cell-এর ভেতরে থাকে neon ও xenon gas।

   প্রশ্নের শব্দগুলো ভাঙি:

   - **Electrode:** যে পরিবাহী তার বা পাত দিয়ে কোথাও voltage দেওয়া হয়।
   - **Grid:** জাল। খাড়া আর আড়াআড়ি দাগ একে অন্যকে কাটলে যেমন হয়।
   - **Plasma:** যথেষ্ট voltage পেলে gas-এর atom থেকে electron আলাদা হয়ে যায়। এই charge-যুক্ত gas-কেই plasma বলে।
   - **Phosphor:** এক ধরনের প্রলেপ, যাতে শক্তি পড়লে সে আলো দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![খাড়া ও আড়াআড়ি electrode-এর জাল; যেখানে দুটি কাটে সেখানে একটি সবুজ cell জ্বলছে](images/computer-fundamental-plasma-electrode-grid-0048.svg)
   *সবুজ বিন্দুটি দেখুন: যে দুই electrode-এ voltage দেওয়া হলো, শুধু তাদের মিলনের cell-টি জ্বলে।*

   - ধাপ ১: একটি খাড়া ও একটি আড়াআড়ি electrode-এ voltage দেওয়া হয়।
   - ধাপ ২: যেখানে তারা একে অন্যকে পার হয়, ঠিক সেই cell-এর gas plasma হয়ে যায় এবং ultraviolet (UV) আলো ছাড়ে। এই আলো চোখে দেখা যায় না।
   - ধাপ ৩: UV আলো phosphor-এ পড়ে লাল, সবুজ বা নীল আলো বের করে।

   Gas-এ বিদ্যুৎ দিল কে? **Electrode-এর grid**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) electronics একটি বিষয়ের নাম, পর্দার কোনো অংশ নয়।
   - (B) phosphors শেষ ধাপে আলো দেয়, gas-এ বিদ্যুৎ দেয় না।
   - (C) electron একটি অতি ছোট কণা, এটি দিয়ে জাল হয় না। Electron beam লাগে CRT monitor-এ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Plasma display-তে gas: neon ও xenon।
   - একটি রঙিন pixel = 3টি cell (লাল, সবুজ, নীল)।
   - Plasma ও OLED নিজে আলো দেয়, LCD-র জন্য পেছনে backlight লাগে।
   - CRT = electron beam, LCD = liquid crystal, plasma = gas।

   </blockquote>
   </details>

49. **Active matrix displays use ________ Technology.** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. TGT  
   B. TFT  
   C. FTF  
   D. TCT

   answer: B — TFT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) TFT।** Active matrix display-র প্রতিটি pixel-এ একটি করে অতি ছোট transistor থাকে, যার নাম Thin Film Transistor বা TFT।

   **আগে বেসিকটা বুঝি**

   LCD পর্দা হলো অনেক ছোট বিন্দুর সমষ্টি। প্রতিটি বিন্দু একটি **pixel**। ছবি দেখাতে হলে কোন pixel কতটা আলো ছাড়বে, তা একটি একটি করে বলে দিতে হয়।

   Pixel-গুলো ঘরের মতো সাজানো, তাই একে **matrix** বলে। বলে দেওয়ার উপায় দুটি:

   - **Passive matrix:** শুধু আড়াআড়ি ও খাড়া তার। Pixel-এর নিজের কোনো switch নেই, তাই তার পালা চলে গেলে সে ধীরে ধীরে অবস্থা হারায়।
   - **Active matrix:** প্রতিটি pixel-এ নিজের একটি **transistor** (ছোট বৈদ্যুতিক switch) আর একটি capacitor (অল্প charge জমা রাখে) থাকে। তাই পরের বার আসা পর্যন্ত pixel নিজের অবস্থা ধরে রাখে।

   ![বামে passive matrix-এ শুধু তার, ডানে active matrix-এ প্রতিটি pixel-এ একটি কমলা transistor](images/computer-fundamental-active-passive-matrix-0049.svg)
   *ডান দিকে কমলা বিন্দুগুলো দেখুন: প্রতিটি pixel-এর নিজের switch।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Active" মানে প্রতিটি pixel-এ একটি সক্রিয় switch আছে, অর্থাৎ transistor।
   - ধাপ ২: এই transistor কাচের উপর খুব পাতলা স্তর (thin film) দিয়ে বানানো হয়।
   - ধাপ ৩: নাম হলো **T**hin **F**ilm **T**ransistor, সংক্ষেপে **TFT**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) TGT, (C) FTF ও (D) TCT: এগুলো TFT-র মতো দেখতে বানানো অক্ষর। এই নামে কোনো display technology নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Active matrix (TFT) | Passive matrix |
   |---|---|---|
   | প্রতি pixel-এ transistor | আছে | নেই |
   | সাড়া দেওয়ার গতি | দ্রুত | ধীর |
   | Contrast ও পাশ থেকে দেখা | ভালো | দুর্বল |
   | ব্যবহার | laptop, monitor, phone, TV | ছোট সাধারণ display |

   - TFT-LCD-ও এক ধরনের LCD, তাই এর backlight লাগে।
   - অনেক "LED monitor" আসলে LCD, যার backlight-এ LED থাকে।

   </blockquote>
   </details>

50. **Which device converts the computer's digital data into analog signals?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. ATM  
   B. Router  
   C. Modem  
   D. Packet.

   answer: C — Modem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Modem।** Computer-এর 0 আর 1-কে telephone line-এ চলার মতো ঢেউয়ে বদলে দেয় modem।

   **আগে বেসিকটা বুঝি**

   দুই ধরনের signal চিনতে হবে:

   - **Digital signal:** শুধু দুটি অবস্থা, 0 আর 1। Computer এটাই বোঝে।
   - **Analog signal:** একটানা ওঠানামা করা ঢেউ, যেমন মানুষের গলার স্বর। পুরোনো telephone line এই ঢেউ বহন করার জন্য বানানো।

   তাই computer-এর 0/1 সরাসরি telephone line-এ পাঠানো যায় না। মাঝখানে একজন "অনুবাদক" লাগে। সেটিই **modem**। নামটি এসেছে দুটি শব্দ জুড়ে: **MO**dulator + **DEM**odulator।

   **এবার প্রশ্নটা সমাধান করি**

   ![বামে digital 0101, modem সেটিকে analog ঢেউ করে, অন্য প্রান্তের modem আবার digital করে](images/computer-fundamental-modem-modulation-0050.svg)
   *মাঝের কমলা ঢেউ হলো analog অংশ, দুই পাশের নীল অংশ digital।*

   - ধাপ ১: পাঠানোর দিকের modem digital data থেকে analog signal বানায়। এর নাম **modulation**।
   - ধাপ ২: ঢেউটি line দিয়ে অন্য প্রান্তে যায়।
   - ধাপ ৩: সেখানকার modem ঢেউ থেকে আবার 0/1 বের করে। এর নাম **demodulation**।

   প্রশ্নে চাওয়া হয়েছে digital থেকে analog, অর্থাৎ ধাপ ১। Device-টি **modem**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) ATM network-এ একটি data পাঠানোর পদ্ধতি (Asynchronous Transfer Mode), আর bank-এ টাকা তোলার machine। কোনোটিই এই রূপান্তরের device নয়।
   - (B) Router এক network থেকে অন্য network-এ packet পাঠানোর পথ ঠিক করে।
   - (D) Packet কোনো device নয়, data-র একটি ছোট টুকরা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Modulation = digital থেকে analog, demodulation = analog থেকে digital।
   - Modem পাঠায়ও, গ্রহণও করে, তাই এটি input ও output দুই ধরনের device।
   - Modem-এর গতি মাপা হয় **bps** (bits per second)-এ। Dial-up modem-এর সর্বোচ্চ download গতি 56 kbps।
   - Modulation-এর ধরন: ASK (amplitude), FSK (frequency), PSK (phase), QAM (amplitude + phase)।

   </blockquote>
   </details>

51. **You can connect an electronic instrument to your computer via the ________ port.** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. PS2  
   B. USB  
   C. HDX  
   D. MIDI

   answer: D — MIDI  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) MIDI।** Electronic বাদ্যযন্ত্রকে computer-এর সঙ্গে জোড়ার জন্যই MIDI port বানানো হয়েছে।

   **আগে বেসিকটা বুঝি**

   **Port** হলো computer-এর গায়ের সেই সংযোগের জায়গা, যেখানে বাইরের device-এর তার লাগে। একেক কাজের জন্য একেক port।

   প্রশ্নে "electronic instrument" মানে electronic বাদ্যযন্ত্র, যেমন digital keyboard বা synthesizer (যে যন্ত্র নিজে সুর তৈরি করে)।

   **MIDI**-র পুরো নাম Musical Instrument Digital Interface। নামেই আছে Musical Instrument, অর্থাৎ বাদ্যযন্ত্র।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: বাদ্যযন্ত্রের জন্য বিশেষভাবে বানানো port খুঁজতে হবে।
   - ধাপ ২: অপশনে সেটি **MIDI**।

   MIDI কিন্তু শব্দ পাঠায় না, পাঠায় নির্দেশ। আপনি একটি key চাপলে বার্তা যায়: "কোন সুর বাজল, কত জোরে চাপা হলো, কখন ছাড়া হলো"। Computer সেই নির্দেশ থেকে সুর তৈরি করে। অনেকটা গানের recording না পাঠিয়ে স্বরলিপি পাঠানোর মতো।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) PS2 (PS/2) পুরোনো keyboard ও mouse লাগানোর port।
   - (B) USB দিয়ে প্রায় সব কিছু লাগানো যায়, এখনকার অনেক বাদ্যযন্ত্রও। কিন্তু এটি সাধারণ কাজের port, বাদ্যযন্ত্রের নিজস্ব port নয়। তাই পরীক্ষায় MIDI-ই বেশি ঠিক।
   - (C) HDX নামে computer-এর কোনো পরিচিত port নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - MIDI = **M**usical **I**nstrument **D**igital **I**nterface, প্রকাশ 1983 সালে।
   - Connector: গোল 5-pin DIN। এখন USB দিয়েও MIDI data যায়।
   - File extension `.mid`। শব্দ নয়, শুধু নির্দেশ থাকে বলে file খুব ছোট।
   - আসল শব্দ রাখে WAV, MP3, AAC।
   - অন্য port: HDMI (ছবি + শব্দ), VGA (শুধু ছবি), RJ-45 (network cable)।

   </blockquote>
   </details>

52. **Portable computer এ কোন ধরনের Monitor সচরাচর ব্যবহৃত হয়?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. CRT  
   B. Monochrome  
   C. Flat panel display  
   D. Data projector

   answer: C — Flat panel display  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Flat panel display।** এটি পাতলা, হালকা আর কম বিদ্যুৎ খায়, তাই laptop-এর মতো বহনযোগ্য computer-এ এটিই মানায়।

   **আগে বেসিকটা বুঝি**

   **Portable computer** মানে যে computer সঙ্গে নিয়ে ঘোরা যায়, যেমন laptop। **Flat panel display** মানে পাতলা চ্যাপ্টা পর্দা। এটি কোনো একটি প্রযুক্তির নাম নয়, একটি দলের নাম। LCD, OLED, plasma সবাই এই দলে পড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   বহনযোগ্য computer-এর পর্দার কী কী গুণ লাগবে, ভাবুন:

   - ধাপ ১: ব্যাগে ঢুকতে হবে, তাই **পাতলা ও হালকা**।
   - ধাপ ২: battery-তে চলতে হবে, তাই **কম বিদ্যুৎ** খরচ।
   - ধাপ ৩: Flat panel display-তে দুটি গুণই আছে। LCD হালকা ও কম বিদ্যুতে চলে বলেই 1980-র দশকে laptop বানানো সম্ভব হয়েছিল।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) CRT-র ভেতরে লম্বা কাচের tube থাকে। তাই এটি মোটা, ভারী আর বিদ্যুৎও বেশি নেয়।
   - (B) Monochrome মানে এক রঙের পর্দা। এটি রঙের কথা বলে, পর্দার গঠনের কথা নয়। প্রথম দিকের কিছু laptop-এ এমন পর্দা ছিল, এখন সচরাচর থাকে না।
   - (D) Data projector আলাদা device, যা দেয়াল বা বড় পর্দায় ছবি ফেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | পর্দা | নিজে আলো দেয়? | কথা |
   |---|---|---|
   | CRT | হ্যাঁ | মোটা, ভারী, electron beam |
   | LCD / TFT | না, backlight লাগে | laptop-এ সবচেয়ে প্রচলিত |
   | OLED | হ্যাঁ | খুব পাতলা, phone ও দামি laptop-এ |
   | Plasma | হ্যাঁ | বিদ্যুৎ বেশি নেয়, তাই laptop-এ টেকেনি |

   - "Laptop-এর monitor কী ধরনের?" এলে উত্তর হবে flat panel, LCD বা TFT, অপশনে যেটি আছে।

   </blockquote>
   </details>

53. **Which is the easiest component to environmentally recycle?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 218 (ET: N/A)]*  
   A) Motherboards  
   B) CMOS batteries  
   C) Toner cartridges  
   D) Cathode ray tubes

   answer: C — Toner cartridges  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Toner cartridges।** খালি cartridge নির্মাতাই ফেরত নেয়, তাই এটিকে পরিবেশের ক্ষতি না করে recycle করা সবচেয়ে সহজ।

   **আগে বেসিকটা বুঝি**

   **Recycle** মানে পুরোনো জিনিস ফেলে না দিয়ে তার উপাদান আবার কাজে লাগানো। Computer-এর সব অংশ সমান সহজে recycle হয় না। যে অংশে বিষাক্ত ধাতু বা রাসায়নিক থাকে, তাকে বিশেষ কারখানায় সাবধানে খুলতে হয়।

   **Toner** হলো laser printer-এর কালির মতো গুঁড়া। যে প্লাস্টিকের বাক্সে এই গুঁড়া থাকে, সেটি **toner cartridge**।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অংশ ফেলতে গেলে ঝামেলা কতটা, দেখুন:

   | অংশ | ঝামেলা কোথায় |
   |---|---|
   | Motherboard | নানা ধাতু মেশানো circuit, আলাদা করতে বিশেষ কারখানা লাগে |
   | CMOS battery | রাসায়নিক থাকে, battery-র আলাদা সংগ্রহ কেন্দ্রে দিতে হয় |
   | CRT | কাচে সীসা (lead) থাকে |
   | Toner cartridge | বেশির ভাগ প্লাস্টিক, নির্মাতার ফেরত program-এ দিলেই হয় |

   অনেক printer নির্মাতা বিনা খরচে খালি cartridge ফেরত নেয়। তাই উত্তর **toner cartridges**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Motherboards থেকে সোনা, রুপা, তামা উদ্ধার করা যায়, কিন্তু কাজটি জটিল।
   - (B) CMOS batteries ভুলভাবে ফেললে ক্ষতিকর, আগুনও ধরতে পারে।
   - (D) Cathode ray tubes-এর কাচে সীসা থাকায় ফেলে দেওয়া CRT-কে বিপজ্জনক বর্জ্য ধরা হয়। চারটির মধ্যে এটি কঠিনগুলোর একটি।

   **পরীক্ষার জন্য মনে রাখুন**

   - CRT = lead (সীসা)। Computer-এর বর্জ্য নিয়ে সবচেয়ে বেশি আসা তথ্য এটিই।
   - Battery ও CRT সাধারণ ময়লায় ফেলা যাবে না।
   - কোনো রাসায়নিক পণ্য কীভাবে ধরতে ও ফেলতে হবে, তা লেখা থাকে **MSDS** (Material Safety Data Sheet)-এ। এখনকার নাম SDS।
   - Electronic বর্জ্যকে বলে **e-waste**।

   </blockquote>
   </details>

54. **Issuance of cash through terminal outside bank is an example of-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) terminals  
   B) interfaces  
   C) hardware devices  
   D) telecommunication

   answer: A — terminals  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) terminals।** Bank-এর বাইরে বসানো যে machine টাকা দেয়, সেটি আসলে bank-এর মূল computer-এর একটি দূরের প্রান্ত, অর্থাৎ terminal।

   **আগে বেসিকটা বুঝি**

   **Terminal** মানে এমন device, যা দিয়ে মানুষ দূরের একটি মূল computer-এর সঙ্গে কাজ করে। এখানে data দেওয়া যায়, ফলও পাওয়া যায়, কিন্তু মূল হিসাব থাকে অন্য জায়গায়।

   সবচেয়ে চেনা উদাহরণ **ATM** (Automated Teller Machine)। Teller মানে bank-এর যে কর্মী টাকা দেন ও নেন। ATM সেই কাজটি নিজে নিজে করে।

   **এবার প্রশ্নটা সমাধান করি**

   "Issuance of cash" মানে নগদ টাকা দেওয়া। Bank-এর বাইরে কীভাবে এটা হয়?

   - ধাপ ১: আপনি ATM-এ card ঢুকিয়ে PIN দেন।
   - ধাপ ২: ATM অনুরোধটি network দিয়ে bank-এর মূল computer-এ পাঠায়।
   - ধাপ ৩: মূল computer PIN ও balance মিলিয়ে অনুমতি দেয়।
   - ধাপ ৪: ATM টাকা বের করে দেয়।

   টাকা দেওয়ার কাজটি করছে দূরে বসানো **terminal**। প্রশ্নেও "through terminal" লেখা আছে।

   **একটু সতর্কতা:** প্রশ্নটির ভাষা পরিষ্কার নয়। অনেক বইয়ে ATM-কে "electronic telecommunications device" বলা হয়, কারণ এটি যোগাযোগ line ছাড়া চলে না। তাই (D)-র পক্ষেও যুক্তি দেওয়া যায়। তবে দেওয়া উত্তর terminals।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) interface হলো দুটি জিনিসের মিলনের জায়গা, যেমন ATM-এর পর্দার menu। টাকা দেওয়ার machine-এর নাম নয়।
   - (C) hardware devices খুব সাধারণ কথা, যেকোনো যন্ত্রই hardware।
   - (D) telecommunication এখানে শুধু খবর আনা-নেওয়ার মাধ্যম, টাকা দেয় প্রান্তের terminal।

   **পরীক্ষার জন্য মনে রাখুন**

   - ATM = Automated Teller Machine। PIN = Personal Identification Number।
   - POS = Point of Sale terminal, দোকানে card দিয়ে দাম নেওয়ার machine।
   - Card (যা আপনার কাছে আছে) + PIN (যা আপনি জানেন) = two-factor authentication।
   - Bank নয় এমন প্রতিষ্ঠানের চালানো ATM-কে বলে white-label ATM।

   </blockquote>
   </details>

55. **Which of the following produces the best quality graphics reproduction?** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1048]*  
   A) Laser printer  
   B) Inkjet printer  
   C) Plotter  
   D) Dot matrix printer

   answer: C — Plotter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Plotter।** Plotter কলম দিয়ে একটানা রেখা টানে, তাই নকশা ও চিত্রের রেখা সবচেয়ে নিখুঁত হয়।

   **আগে বেসিকটা বুঝি**

   কাগজে ছবি তোলার দুটি পথ আছে:

   - **Dot বসিয়ে:** ছোট ছোট বিন্দু পাশাপাশি বসিয়ে ছবি বানানো। সাধারণ printer এভাবে কাজ করে। কাছ থেকে দেখলে বাঁকা রেখার ধার একটু খাঁজকাটা লাগতে পারে।
   - **রেখা টেনে:** কলম কাগজে রেখে এক টানে রেখা আঁকা। **Plotter** এভাবে কাজ করে।

   Plotter-কে বলা হয় "এই বিন্দু থেকে ওই বিন্দু পর্যন্ত রেখা টানো"। এমন রেখার হিসাবে রাখা ছবিকে বলে **vector graphics**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "graphics reproduction", মানে text নয়, চিত্র বা নকশা কাগজে তোলা।
   - ধাপ ২: নকশায় সবচেয়ে জরুরি হলো মসৃণ ও মাপে ঠিক রেখা।
   - ধাপ ৩: একটানা রেখা টানে শুধু **plotter**, তাই এটিই উত্তর। Engineer ও architect বড় কাগজে map, বাড়ির plan আর CAD নকশা এভাবেই ছাপান।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Laser printer দ্রুত আর text ছাপায় খুব পরিষ্কার, কিন্তু dot বসিয়ে ছবি বানায় এবং সাধারণত ছোট কাগজে ছাপে।
   - (B) Inkjet printer রঙিন photo-র জন্য ভালো, তবে এটিও কালির dot ব্যবহার করে।
   - (D) Dot matrix printer-এর dot মোটা, তাই চারটির মধ্যে এর মান সবচেয়ে কম।

   **পরীক্ষার জন্য মনে রাখুন**

   | যন্ত্র | কীভাবে ছাপে | কোথায় ভালো |
   |---|---|---|
   | Plotter | একটানা রেখা | বড় নকশা, map, CAD |
   | Laser | toner গুঁড়া | অফিসের কাগজ |
   | Inkjet | কালির ফোঁটা | রঙিন photo |
   | Dot matrix | pin-এর আঘাত | carbon copy |

   - Plotter একটি **output device**। ধরন দুটি: drum ও flatbed।
   - এখনকার অনেক বড় plotter কলমের বদলে inkjet পদ্ধতি ব্যবহার করে।
   - প্রশ্নে "photo" বা "text"-এর মান চাইলে উত্তর plotter না-ও হতে পারে। "Drawing" বা "graphics" দেখলে plotter ভাবুন।

   </blockquote>
   </details>

56. **What type of device is computer keyboard?** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1048]*  
   A) Memory  
   B) Output  
   C) Storage  
   D) Input

   answer: D — Input  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Input।** Keyboard দিয়ে আমরা computer-এর ভেতরে লেখা ও নির্দেশ পাঠাই।

   **আগে বেসিকটা বুঝি**

   Computer-এর সঙ্গে কাজ করার সময় data কোন দিকে যাচ্ছে, সেটা দেখলেই device-এর ধরন বোঝা যায়:

   - **Input:** data বাইরে থেকে computer-এর **ভেতরে** ঢোকে।
   - **Output:** ফল computer থেকে **বাইরে** আসে, আমরা দেখি বা শুনি।
   - **Memory:** কাজ চলার সময় data যেখানে থাকে, যেমন RAM।
   - **Storage:** বিদ্যুৎ চলে গেলেও data যেখানে জমা থাকে, যেমন hard disk।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি একটি key চাপলেন।
   - ধাপ ২: Keyboard কোন key চাপা হয়েছে তার একটি নম্বর পাঠায়। একে বলে **scan code**।
   - ধাপ ৩: Computer সেই নম্বর পড়ে বোঝে কী লেখা হলো।

   Data গেল আপনার হাত থেকে computer-এর ভেতরে। তাই keyboard **input device**। পর্দায় যে অক্ষরটি দেখা যায়, সেটা দেখায় monitor, keyboard নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Memory-র কাজ চলতি data রাখা। Keyboard কিছু জমা রাখার যন্ত্র নয়।
   - (B) Output device হলো monitor, printer, speaker।
   - (C) Storage device হলো hard disk, SSD, pen drive।

   **পরীক্ষার জন্য মনে রাখুন**

   - Input: keyboard, mouse, scanner, microphone, joystick, barcode reader, OMR, OCR, MICR।
   - Output: monitor, printer, plotter, speaker, projector।
   - দুটোই: touch screen, modem।
   - PC-র সাধারণ keyboard-এ 101 বা 104টি key থাকে। 104-এ বাড়তি 3টি হলো দুটি Windows key ও একটি Menu key।
   - সবচেয়ে প্রচলিত layout: QWERTY।

   </blockquote>
   </details>

57. **To convert paper into an editable document, a scanner would employ ________ technology.** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1052]*  
   A) UPC  
   B) scanning  
   C) conversion  
   D) OCR

   answer: D — OCR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) OCR।** Scanner শুধু পাতার ছবি তোলে। সেই ছবির অক্ষর চিনে লেখা বানায় OCR।

   **আগে বেসিকটা বুঝি**

   একটি ছাপা চিঠি scan করলেন। Computer-এ যা এলো, তা একটি **ছবি** (image)। Mobile দিয়ে চিঠির photo তুললে যা হয়, ঠিক তাই। Word-এ খুলে এর একটি শব্দ মুছতে বা বদলাতে পারবেন না।

   **Editable document** মানে যে file-এর লেখা বদলানো যায়, যেমন Word file।

   তাহলে ছবি আর editable document-এর মাঝে একটি ধাপ দরকার: ছবি দেখে অক্ষরগুলো চেনা। এই ধাপের নাম **OCR**, Optical Character Recognition।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কাগজ → scanner → ছবি।
   - ধাপ ২: ছবি → **OCR** → অক্ষর।
   - ধাপ ৩: অক্ষর → Word file, এবার লেখা বদলানো ও search করা যায়।

   প্রশ্নের শূন্যস্থানে ধাপ ২-এর প্রযুক্তিটি বসবে, অর্থাৎ **OCR**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) UPC (Universal Product Code) দোকানের পণ্যের barcode।
   - (B) scanning শুনতে ঠিক লাগে, কিন্তু এটি শুধু ধাপ ১। Scan করলে ছবি পাওয়া যায়, editable লেখা নয়।
   - (C) conversion মানে রূপান্তর। এটি একটি সাধারণ শব্দ, কোনো প্রযুক্তির নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ছাপা কাগজ থেকে editable text = **OCR**।
   - MCQ-র উত্তরপত্রের দাগ পড়া = **OMR**। Bank cheque পড়া = **MICR**।
   - হাতের লেখা চেনার উন্নত রূপ = ICR (Intelligent Character Recognition)।
   - OCR সব সময় নির্ভুল হয় না। ঝাপসা কাগজে `0` আর `O`, বা `1` আর `l` গুলিয়ে যেতে পারে, তাই পরে মিলিয়ে নিতে হয়।

   </blockquote>
   </details>

58. **The resolution of a printer is measured in ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Megabits  
   b. Dots per inch (DPI)  
   c. Inches  
   d. GHz

   answer: b — Dots per inch (DPI)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Dots per inch (DPI)।** এক inch জায়গায় printer কতগুলো বিন্দু বসাতে পারে, সেটাই তার resolution।

   **আগে বেসিকটা বুঝি**

   Printer লেখা বা ছবি বানায় অতি ছোট **dot** (বিন্দু) বসিয়ে। **Resolution** মানে ছবি কতটা সূক্ষ্ম। একই জায়গায় যত বেশি dot, প্রতিটি dot তত ছোট, আর ছবি তত পরিষ্কার।

   তাই মাপতে হবে "একটি নির্দিষ্ট জায়গায় কতটি dot"। সেই জায়গা ধরা হয় 1 inch লম্বা একটি রেখা। (1 inch প্রায় 2.54 cm।)

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি printer 600 DPI হলে 1 inch রেখায় 600টি dot বসে।
   - ধাপ ২: 1200 DPI হলে বসে 1200টি, অর্থাৎ দ্বিগুণ। তাই ছোট লেখা ও বাঁকা রেখা আরও মসৃণ দেখায়।
   - ধাপ ৩: এই মাপের একক হলো **dots per inch**, সংক্ষেপে **DPI**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Megabits data-র পরিমাণের একক। Network-এর গতি বলতে লাগে, যেমন 20 Mbps।
   - (c) Inches শুধু দৈর্ঘ্যের একক। কাগজ বা পর্দার মাপ বলে, সূক্ষ্মতা বলে না।
   - (d) GHz processor-এর clock speed-এর একক।

   **পরীক্ষার জন্য মনে রাখুন**

   | কী মাপি | একক |
   |---|---|
   | Printer ও scanner-এর resolution | DPI |
   | পর্দায় pixel কত ঘন | PPI (pixels per inch) |
   | Laser printer-এর গতি | PPM (pages per minute) |
   | Dot matrix-এর গতি | CPS (characters per second) |
   | Line printer-এর গতি | LPM (lines per minute) |

   - হিসাব: 300 DPI-তে 1 inch × 1 inch জায়গায় মোট dot = 300 × 300 = 90,000টি।

   </blockquote>
   </details>

59. **Common keyboard arrangement is called?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1054]*  
   (a) QWERTY  
   (b) QWERTY  
   (c) QWERTY  
   (d) QWERTY

   answer: d — QWERTY  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) QWERTY।** Keyboard-এর উপরের অক্ষর-সারির প্রথম ছয়টি অক্ষর Q, W, E, R, T, Y থেকে এই নাম।

   **আগে বেসিকটা বুঝি**

   কোন key কোথায় বসবে, সেই সাজানোকে বলে **keyboard layout** বা arrangement। নিজের keyboard-এর উপরের অক্ষরগুলো বাম দিক থেকে পড়ুন: Q W E R T Y।

   ![QWERTY keyboard; উপরের অক্ষর-সারির বাম দিকে Q W E R T Y](images/computer-fundamental-qwerty-keyboard-layout.png)
   *সংখ্যার key-গুলোর ঠিক নিচে বাম দিকে প্রথম ছয়টি অক্ষর দেখুন।*

   **মনে রাখার সহজ উপায়**

   1870-এর দশকে Christopher Latham Sholes typewriter-এর জন্য এই layout বানান। পরে computer এলেও মানুষ যেটিতে অভ্যস্ত ছিল, সেটিই রয়ে গেল।

   এমন এলোমেলো কেন? দুটি মত আছে:

   - প্রচলিত গল্প: পাশাপাশি থাকা হাতল আটকে যেত, তাই একসঙ্গে বেশি লাগে এমন অক্ষর দূরে সরানো হয়।
   - অন্য মত: শুরুর দিকের ব্যবহারকারী telegraph operator-দের সুবিধা দেখে সাজানো হয়। গবেষকেরা এ নিয়ে একমত নন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a), (b) ও (c): এই প্রশ্নে চারটি অপশনেই QWERTY ছাপা আছে, সম্ভবত ছাপার ভুল। তাই কোনোটিই আসলে ভুল নয়। দেওয়া উত্তর (d)।

   **পরীক্ষার জন্য মনে রাখুন**

   - QWERTY: সবচেয়ে প্রচলিত layout।
   - AZERTY: France ও Belgium-এ চলে। QWERTY-র Q ও A, আর W ও Z জায়গা বদলেছে।
   - QWERTZ: Germany-তে চলে। Y ও Z জায়গা বদলেছে।
   - Dvorak: 1930-এর দশকে August Dvorak বানান, দ্রুত ও আরামে লেখার লক্ষ্যে।
   - বাংলা লেখার পরিচিত layout: বিজয় (Bijoy) ও জাতীয় (Jatiyo)।

   </blockquote>
   </details>

60. **Which type of interface allows connecting and controlling musical instruments with a computer?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1054]*  
   (a) MIDI  
   (b) DIMI  
   (c) DIM  
   (d) MDII

   answer: a — MIDI  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) MIDI।** বাদ্যযন্ত্র আর computer যাতে একে অন্যের কথা বোঝে, তার নিয়ম ও সংযোগের নাম MIDI।

   **আগে বেসিকটা বুঝি**

   **Interface** মানে দুটি আলাদা জিনিসের মধ্যে যোগাযোগের ব্যবস্থা। এতে দুটি বিষয় ঠিক করা থাকে: তার কীভাবে লাগবে, আর কোন ভাষায় কথা হবে।

   আগে একেক কোম্পানির electronic বাদ্যযন্ত্র একেক নিয়মে চলত, তাই একটির সঙ্গে অন্যটি জোড়া যেত না। 1983 সালে সবার জন্য এক নিয়ম আসে: **MIDI**, অর্থাৎ Musical Instrument Digital Interface।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে দুটি কাজ চাওয়া হয়েছে, connecting আর controlling:

   - ধাপ ১ (connecting): MIDI cable দিয়ে keyboard বা synthesizer computer-এ লাগে।
   - ধাপ ২ (controlling): Computer বার্তা পাঠায়, "এই সুর বাজাও, এত জোরে, এবার থামো"। যন্ত্রটি সেভাবেই বাজে।

   দুটি কাজই করে **MIDI**। পুরো নামের প্রথম অক্ষরগুলো পরপর লিখলে বানানও মনে থাকে: **M**usical, **I**nstrument, **D**igital, **I**nterface।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) DIMI, (c) DIM ও (d) MDII: MIDI-র অক্ষর উল্টোপাল্টা করে বানানো। এই নামে বাদ্যযন্ত্রের কোনো interface নেই। পুরো নাম জানা থাকলে এই ফাঁদে পড়বেন না।

   **পরীক্ষার জন্য মনে রাখুন**

   - MIDI শব্দ পাঠায় না, পাঠায় **event message**: কোন note, কত জোরে (velocity), কখন শুরু ও শেষ।
   - তাই একই গানের `.mid` file, `.wav` file-এর চেয়ে অনেক ছোট।
   - পুরোনো connector: 5-pin DIN, গতি 31.25 kbps। এখন USB দিয়েও চলে।
   - WAV-তে আসল শব্দ compress ছাড়াই থাকে, MP3-তে compress করা শব্দ থাকে।

   </blockquote>
   </details>

61. **Which one is both input and output device?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) Plotter  
   (b) Touch screen  
   (c) Printer  
   (d) OMR

   answer: b — Touch screen  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Touch screen।** এটি ছবি দেখায়, আবার আঙুলের ছোঁয়াও বুঝে নেয়, তাই একসঙ্গে output ও input।

   **আগে বেসিকটা বুঝি**

   - **Input device** data computer-এর ভেতরে পাঠায়, যেমন keyboard।
   - **Output device** ফল বাইরে দেখায়, যেমন monitor।

   কোনো device দুই দিকেই কাজ করলে সেটি input/output বা **I/O device**।

   **এবার প্রশ্নটা সমাধান করি**

   নিজের smartphone-এর কথা ভাবুন:

   - ধাপ ১: পর্দায় app-এর ছবি দেখা যাচ্ছে। Computer থেকে তথ্য আপনার কাছে আসছে, এটি **output**।
   - ধাপ ২: আপনি একটি ছবিতে আঙুল ছোঁয়ালেন। পর্দার উপরের একটি স্বচ্ছ স্তর বুঝে নিল কোথায় ছোঁয়া লেগেছে, আর সেই জায়গার খবর ভেতরে পাঠাল। এটি **input**।
   - ধাপ ৩: একই পর্দায় দুটি কাজ, তাই উত্তর **touch screen**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Plotter শুধু output। Computer-এর পাঠানো নকশা বড় কাগজে আঁকে।
   - (c) Printer শুধু output। কাগজে ছাপে।
   - (d) OMR শুধু input। উত্তরপত্রের ভরাট দাগ পড়ে computer-এ পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুই কাজই করে: touch screen, modem, network card, microphone-সহ headset, scan করতে পারে এমন multifunction printer।
   - Resistive touch screen চাপে কাজ করে, তাই যেকোনো stylus চলে।
   - Capacitive touch screen আঙুলের বৈদ্যুতিক প্রভাবে কাজ করে। Smartphone-এ এটিই থাকে।
   - সাধারণ monitor শুধু output। "Touch" শব্দটি থাকলেই input যোগ হয়।

   </blockquote>
   </details>

62. **Which of the following devices doesn't use scanning as a first step in its working principle?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) Plotter  
   (b) Barcode Reader  
   (c) MICR  
   (d) OCR

   answer: a — Plotter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Plotter।** Plotter কাগজে আঁকে, কাগজ থেকে কিছু পড়ে না। তাই এর scan করার দরকারই নেই।

   **আগে বেসিকটা বুঝি**

   **Scanning** মানে কাগজের উপর যা আছে, তা একটু একটু করে পড়ে নেওয়া। অর্থাৎ তথ্য কাগজ থেকে computer-এ আসে। এটি input-এর কাজ।

   উল্টো কাজটি হলো computer থেকে তথ্য নিয়ে কাগজে বসানো। এটি output-এর কাজ।

   তাই প্রশ্নটি আসলে ঘুরিয়ে জানতে চেয়েছে: কোনটি কাগজ **পড়ে না**?

   **এবার প্রশ্নটা সমাধান করি**

   | অপশন | প্রথমে কী করে | কাজ |
   |---|---|---|
   | Plotter | computer থেকে নকশা নেয় | output |
   | Barcode reader | আলো দিয়ে দাগ পড়ে | input |
   | MICR | magnetic ink-এর অক্ষর পড়ে | input |
   | OCR | পাতা scan করে ছবি নেয় | input |

   তিনটির শুরু পড়া দিয়ে। শুধু **plotter**-এর শুরু computer-এর নির্দেশ দিয়ে, তারপর কলম বা কালি দিয়ে আঁকা।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Barcode Reader আলো ফেলে, ফিরে আসা আলো মেপে দাগ পড়ে। শুরুতেই scan।
   - (c) MICR (Magnetic Ink Character Recognition) cheque-এর নিচের বিশেষ কালিকে magnetic করে character পড়ে।
   - (d) OCR (Optical Character Recognition) আগে পাতার ছবি নেয়, পরে অক্ষর চেনে।

   **পরীক্ষার জন্য মনে রাখুন**

   - নামের শেষে **Reader** বা **Recognition** থাকলে সেটি সাধারণত input device।
   - Plotter = output, বড় ও নিখুঁত নকশার জন্য (map, CAD, বাড়ির plan)।
   - Plotter-এর ধরন: drum ও flatbed।
   - MICR bank-এ, OMR উত্তরপত্রে, barcode reader দোকানে বেশি লাগে।

   </blockquote>
   </details>

63. **The term dot per inch refers to -------------** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) Speed  
   (b) Resolution  
   (c) Output  
   (d) Colors

   answer: b — Resolution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Resolution।** এক inch-এ কতটি dot আছে, তা জানলে বোঝা যায় ছবি কত সূক্ষ্ম। এই সূক্ষ্মতার নামই resolution।

   **আগে বেসিকটা বুঝি**

   শব্দগুলো আলাদা করে পড়ুন: **dot** (বিন্দু), **per** (প্রতি), **inch** (ইঞ্চি)। অর্থাৎ প্রতি ইঞ্চিতে কতটি বিন্দু। সংক্ষেপে **DPI**।

   ছাপা ছবি কাছ থেকে magnifying glass দিয়ে দেখলে দেখবেন, সেটি অসংখ্য ছোট বিন্দু দিয়ে তৈরি।

   **এবার প্রশ্নটা সমাধান করি**

   ![একই এক inch-এ বামে অল্প কয়েকটি বড় dot, ডানে অনেকগুলো ছোট dot](images/computer-fundamental-dpi-low-high-0063.svg)
   *দুই দিকেই মাপ 1 inch, কিন্তু ডান দিকে dot বেশি।*

   - ধাপ ১: 300 DPI মানে 1 inch-এ পাশাপাশি 300টি dot।
   - ধাপ ২: 1200 DPI মানে 1200টি, অর্থাৎ 4 গুণ। জায়গা একই, তাই প্রতিটি dot ছোট।
   - ধাপ ৩: Dot ছোট হলে সরু রেখা ও ছোট লেখা স্পষ্ট হয়। ছবির এই সূক্ষ্মতাকে বলে **resolution**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Speed মাপা হয় PPM (pages per minute) বা CPS (characters per second)-এ।
   - (c) Output মানে যা বেরিয়ে আসে, যেমন ছাপা পাতা। DPI সেই পাতার একটি গুণ মাত্র।
   - (d) Colors কত রকম হবে, তা বলে color depth, যার একক bits per pixel।

   **পরীক্ষার জন্য মনে রাখুন**

   - DPI: printer ও scanner। PPI (pixels per inch): পর্দা ও digital ছবি।
   - পর্দার resolution লেখা হয় pixel-এ, যেমন 1920 × 1080। প্রথমটি আড়াআড়ি, দ্বিতীয়টি খাড়া।
   - Monitor প্রতি second-এ কতবার ছবি নতুন করে আঁকে, তার একক Hz।
   - DPI বাড়লে মান বাড়ে, তবে ছাপতে সময়ও সাধারণত বেশি লাগে।

   </blockquote>
   </details>

64. **Which is the best choice for specification for a video card?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 269 (ET: N/A)]*  
   a. AGP  
   b. SCSI  
   c. PGA  
   d. SCASI

   answer: a — AGP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) AGP।** AGP হলো motherboard-এর এমন একটি slot, যা শুধু video card বসানোর জন্যই বানানো হয়েছিল।

   **আগে বেসিকটা বুঝি**

   **Video card** (graphics card) computer-এর data থেকে ছবি বানিয়ে monitor-এ পাঠায়। ছবির data অনেক বড়, তাই card-টির দরকার CPU ও memory পর্যন্ত একটি দ্রুত রাস্তা।

   Card-টি motherboard-এর যে লম্বা খাঁজে বসে, তার নাম **slot**। Slot একেক রকমের হয়, আর card কেনার সময় দেখতে হয় কোন slot-এর জন্য সেটি বানানো। প্রশ্নের "specification" বলতে এটাই বোঝানো হয়েছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আগে video card সাধারণ PCI slot-এ বসত। সেই রাস্তা sound card, network card সবাই ভাগ করে নিত, তাই ভিড় হতো।
   - ধাপ ২: 1997 সালে Intel শুধু graphics-এর জন্য আলাদা রাস্তা আনে: **AGP**, Accelerated Graphics Port।
   - ধাপ ৩: নামের মাঝের শব্দটিই Graphics। তাই video card-এর জন্য উত্তর **AGP**।

   প্রশ্নটি 2011 সালের। এখনকার video card AGP নয়, **PCI Express (PCIe) x16** slot-এ বসে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) SCSI (Small Computer System Interface) hard disk, tape drive, scanner-এর মতো device জোড়ার ব্যবস্থা।
   - (c) PGA (Pin Grid Array) chip-এর গঠন, যেখানে নিচে pin সাজানো থাকে। CPU-তে দেখা যায়, slot নয়।
   - (d) SCASI নামে কিছু নেই, SCSI-র ভুল বানান।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: ISA → PCI → AGP (1997) → PCIe (2004 থেকে AGP-কে সরায়)।
   - AGP-তে শুধু video card বসে, PCI-তে নানা রকম card বসে।
   - PGA: pin থাকে CPU-তে। LGA: pin থাকে socket-এ।
   - Hard disk-এর interface: IDE, SATA, SCSI। এগুলো video card-এর জন্য নয়।

   </blockquote>
   </details>

65. **IRQ1 is commonly assigned to ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 269 (ET: N/A)]*  
   a. It's usually open  
   b. System timer  
   c. Real time clock  
   d. Keyboard

   answer: d — Keyboard  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Keyboard।** PC-তে 1 নম্বর interrupt line সব সময় keyboard-এর জন্য রাখা থাকে।

   **আগে বেসিকটা বুঝি**

   CPU নিজের কাজে ব্যস্ত। এমন সময় আপনি একটি key চাপলেন। CPU জানবে কীভাবে? Keyboard তাকে একটি সংকেত পাঠায়, অনেকটা দরজায় বেল বাজানোর মতো। এই সংকেতকে বলে **interrupt**।

   অনেক device আছে, তাই কে বেল বাজাল তা বুঝতে প্রত্যেকের আলাদা নম্বর লাগে। এই নম্বরযুক্ত line-ই **IRQ** (Interrupt Request)। পুরোনো PC-তে IRQ 0 থেকে 15 পর্যন্ত মোট 16টি line।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Key চাপলে keyboard controller **IRQ 1** line-এ সংকেত দেয়।
   - ধাপ ২: CPU হাতের কাজ একটু থামায়, কোন key চাপা হয়েছে পড়ে নেয়।
   - ধাপ ৩: তারপর আগের কাজে ফিরে যায়।

   মনে রাখার উপায়: computer-এর নিজের ঘড়ি সবার আগে, তাই timer = 0। এরপর মানুষের প্রথম যন্ত্র keyboard = **1**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) It's usually open: মানে খালি। IRQ 1 খালি থাকে না, keyboard-এর জন্য নির্দিষ্ট।
   - (b) System timer-এর নম্বর IRQ 0।
   - (c) Real time clock (তারিখ ও সময়ের ঘড়ি)-এর নম্বর IRQ 8।

   **পরীক্ষার জন্য মনে রাখুন**

   | IRQ | Device |
   |---|---|
   | 0 | System timer |
   | 1 | Keyboard |
   | 2 | দ্বিতীয় controller-এর সংযোগ (cascade) |
   | 3 / 4 | COM2 / COM1 |
   | 6 | Floppy disk |
   | 7 | LPT1 (printer) |
   | 8 | Real time clock |
   | 12 | PS/2 mouse |
   | 13 | Math coprocessor (FPU) |
   | 14 / 15 | প্রথম / দ্বিতীয় IDE channel |

   - সাধারণ নিয়মে নম্বর ছোট হলে priority বেশি, তাই IRQ 0 সবার আগে।
   - এই line-গুলো সামলাত দুটি 8259 chip (Programmable Interrupt Controller), প্রতিটিতে 8টি line।

   </blockquote>
   </details>

66. **From what location are the 1st computer instructions available on boot up?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 269 (ET: N/A)]*  
   a. ROM BIOS  
   b. CPU  
   c. boot.ini  
   d. CONFIG.SYS

   answer: a — ROM BIOS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) ROM BIOS।** বিদ্যুৎ না থাকলেও ROM-এর লেখা মুছে যায় না, তাই চালু হওয়ার প্রথম নির্দেশ সেখান থেকেই আসে।

   **আগে বেসিকটা বুঝি**

   **Boot up** মানে computer চালু হয়ে কাজের উপযোগী হওয়া। চালু হতে CPU-র নির্দেশ লাগে। প্রশ্ন হলো, একদম প্রথম নির্দেশটি থাকে কোথায়?

   - **RAM**-এ থাকতে পারে না। বিদ্যুৎ গেলে RAM ফাঁকা হয়ে যায়।
   - **Hard disk**-এ থাকলেও শুরুতে CPU জানে না disk কীভাবে পড়তে হয়।
   - **ROM** (Read-Only Memory) চিপের লেখা বিদ্যুৎ ছাড়াও থাকে, CPU সরাসরি পড়তে পারে।

   ROM-এ রাখা এই শুরুর program-এর নাম **BIOS** (Basic Input/Output System)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Power দিলেন। CPU একটি নির্দিষ্ট ঠিকানা থেকে পড়া শুরু করে, সেই ঠিকানা **ROM BIOS**-এর। এখানেই প্রথম নির্দেশ।
   - ধাপ ২: BIOS যন্ত্রাংশ ঠিক আছে কি না দেখে। একে বলে **POST** (Power-On Self-Test)।
   - ধাপ ৩: BIOS boot disk-এর প্রথম 512 byte পড়ে। এর নাম **MBR** (Master Boot Record)।
   - ধাপ ৪: সেখানকার bootloader operating system চালু করে।

   বাকি সব কিছু ধাপ ১-এর পরে আসে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) CPU নির্দেশ **পালন** করে, চালু হওয়ার program জমা রাখে না।
   - (c) boot.ini Windows NT/2000/XP-র disk-এর একটি text file। ধাপ ৪-এ bootloader এটি পড়ে।
   - (d) CONFIG.SYS DOS-এর setting file। DOS চালু হওয়ার সময় disk থেকে পড়া হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: Power → BIOS → POST → MBR → bootloader → OS।
   - MBR = 512 byte, শেষ দুই byte `0x55 0xAA`।
   - BIOS-এর setting (তারিখ, boot order) থাকে CMOS-এ, ছোট battery দিয়ে টিকে থাকে।
   - Cold boot = বন্ধ অবস্থা থেকে চালু। Warm boot = restart।
   - নতুন PC-তে BIOS-এর জায়গায় UEFI, আর chip-টি flash memory।

   </blockquote>
   </details>

67. **What is different between AT & ATX power supplies?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. They are identical except their shape  
   b. AT supplies use a single P1 power connector while ATX use P8 & P9  
   c. AT supplies use P8 & P9 while ATX use a single P1 power connector  
   d. AT power supplies run 120V AC current while ATX use 220V AC

   answer: c — AT supplies use P8 & P9 while ATX use a single P1 power connector  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) AT supplies use P8 & P9 while ATX use a single P1 power connector।** পুরোনো AT-তে motherboard-এ দুটি plug লাগত, ATX-এ লাগে একটি।

   **আগে বেসিকটা বুঝি**

   **Power supply** দেয়ালের AC বিদ্যুৎ নিয়ে computer-এর উপযোগী কম voltage-এর DC বিদ্যুৎ বানায়, যেমন +5 V ও +12 V। সেই বিদ্যুৎ motherboard-এ যায় একটি তারের plug দিয়ে। Plug-কে বলে **connector**।

   **AT** আর **ATX** হলো এই power supply ও motherboard-এর মাপ ও সংযোগের দুটি নিয়ম। AT পুরোনো, ATX পরে এসেছে এবং এখনো চলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: AT-তে motherboard-এর জন্য দুটি 6-pin plug, নাম **P8** ও **P9**। দেখতে প্রায় একই।
   - ধাপ ২: তাই উল্টো লাগানোর ভয় ছিল, আর উল্টো লাগলে board নষ্ট হতে পারে। নিয়ম ছিল: দুই plug-এর কালো তার মাঝখানে পাশাপাশি থাকবে।
   - ধাপ ৩: ATX-এ এর বদলে একটিই 20-pin plug (পরে 24-pin), নাম **P1**। এটি শুধু একভাবেই ঢোকে।

   এই পার্থক্যটিই লেখা আছে অপশন (c)-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শুধু আকৃতিতে নয়, connector, voltage আর চালু করার পদ্ধতিতেও পার্থক্য আছে।
   - (b) নাম দুটি উল্টে দেওয়া। P8 ও P9 আসলে AT-এর।
   - (d) পার্থক্যটি দেয়ালের voltage-এ নয়। দুই ধরনের supply-ই 120 V বা 220 V এলাকায় চলার মতো করে পাওয়া যেত।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | AT | ATX |
   |---|---|---|
   | Motherboard connector | P8 + P9 (6 pin করে) | P1 (20 বা 24 pin) |
   | +3.3 V | নেই | আছে |
   | Standby বিদ্যুৎ | নেই | আছে (+5 V) |
   | Switch | সরাসরি বিদ্যুৎ কাটে | motherboard-কে সংকেত দেয় |

   - ATX-এর standby বিদ্যুতের জন্যই Windows থেকে "Shut down" দিলে PC নিজে বন্ধ হয়।
   - সূত্র: **"কালোর পাশে কালো"** = P8/P9 লাগানোর নিয়ম।

   </blockquote>
   </details>

68. **CRT monitor produce image by ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. Laser beam  
   b. Electron beam  
   c. Light beam  
   d. ink jet

   answer: b — Electron beam  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Electron beam।** CRT পর্দার পেছন থেকে electron ছোড়ে, আর electron যেখানে লাগে সেই বিন্দু জ্বলে ওঠে।

   **আগে বেসিকটা বুঝি**

   **CRT** মানে Cathode Ray Tube। পুরোনো মোটা TV ও monitor-এর ভেতরের বড় কাচের নলটিই এটি। এর অংশগুলো:

   - **Electron gun:** cathode গরম করে electron (ঋণাত্মক charge-এর অতি ছোট কণা) বের করে।
   - **Electron beam:** সরু ধারায় ছুটে চলা electron।
   - **Deflection অংশ:** beam-কে ডানে-বামে ও উপরে-নিচে বাঁকায়।
   - **Phosphor:** পর্দার ভেতরের দিকের প্রলেপ, electron লাগলে আলো দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![Electron gun থেকে কমলা beam বের হয়ে বেঁকে phosphor লাগানো পর্দার একটি বিন্দুতে লেগেছে](images/computer-fundamental-crt-electron-beam-0068.svg)
   *কমলা রেখাটি বাম থেকে ডানে অনুসরণ করুন।*

   - ধাপ ১: Gun থেকে electron beam ছোটে।
   - ধাপ ২: Beam বেঁকে পর্দার নির্দিষ্ট বিন্দুতে পড়ে, phosphor জ্বলে।
   - ধাপ ৩: Beam খুব দ্রুত বাম থেকে ডানে, এক লাইনের পর আরেক লাইন, পুরো পর্দা ঘুরে আসে। সব বিন্দু মিলে ছবি হয়।

   ছবি তৈরি করছে **electron beam**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Laser beam লাগে laser printer আর CD/DVD drive-এ।
   - (c) Light beam: এখানে ফাঁদ আছে। পর্দায় আলো দেখি ঠিকই, কিন্তু সেই আলো তৈরি হয় electron লাগার **পরে**। পেছন থেকে আলো ছোড়া হয় না।
   - (d) ink jet একটি printer-এর পদ্ধতি, কাগজে কালি ছিটায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Phosphor-এর আলো দ্রুত নিভে যায়, তাই ছবি বারবার আঁকতে হয়। একে বলে **refresh**।
   - Beam সরে গেলেও আলো যতক্ষণ থাকে, তা হলো **persistence**।
   - রঙিন CRT-তে 3টি gun: লাল, সবুজ, নীল।
   - **Raster scan:** পুরো পর্দা লাইন ধরে আঁকা। **Random (vector) scan:** শুধু ছবির রেখাগুলো আঁকা।
   - এক লাইন শেষে beam-এর ফিরে আসা = horizontal retrace, পুরো পর্দা শেষে = vertical retrace।

   </blockquote>
   </details>

69. **Monitor image is refreshed at least ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. 1 times/sec  
   b. 50 times/sec  
   c. 60 time/sec  
   d. 100 times/sec

   answer: c — 60 time/sec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 60 time/sec।** প্রতি second-এ কমপক্ষে 60 বার ছবি নতুন করে আঁকলে সাধারণত চোখে কাঁপুনি ধরা পড়ে না।

   **আগে বেসিকটা বুঝি**

   পুরোনো CRT monitor-এ পর্দার বিন্দু একবার জ্বললে একটু পরেই নিভে যায়। তাই একই ছবি বারবার আঁকতে হয়। এই বারবার আঁকাকে বলে **refresh**।

   প্রতি second-এ যতবার আঁকা হয়, তাকে বলে **refresh rate**। একক **Hz** (hertz)। 60 Hz মানে second-এ 60 বার।

   **Flicker** মানে পর্দা কাঁপা বা মিটমিট করা। আঁকতে দেরি হলে বিন্দু নিভে আবার জ্বলে, আর চোখ সেটা ধরে ফেলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Second-এ 60 বার মানে একবার আঁকার পর পরেরবার আঁকতে সময় 1 ÷ 60 = প্রায় 0.0167 second, অর্থাৎ 16.7 millisecond।
   - ধাপ ২: এত অল্প সময়ের ওঠানামা বেশির ভাগ মানুষের চোখ ধরতে পারে না। তাই computer graphics-এর পাঠে raster display-র refresh rate লেখা হয় 60 থেকে 80 বার।
   - ধাপ ৩: প্রশ্নে "at least" আছে, অর্থাৎ সবচেয়ে কম সীমা। সেটি **60**।

   এটি চলতি নিয়ম, প্রকৃতির কঠিন সীমা নয়। উজ্জ্বল CRT-তে 60 Hz-এও কেউ কেউ কাঁপুনি দেখেন, তাই 70 থেকে 90 Hz আরও আরামের।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1 বার হলে ছবি জ্বলবে আর নিভে যাবে।
   - (b) 50 বার ইউরোপের পুরোনো TV-র হার। Computer monitor-এ কাঁপুনি চোখে পড়ে।
   - (d) 100 বার ভালো, কিন্তু "কমপক্ষে" এত লাগে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Refresh rate-এর একক Hz।
   - Refresh rate = monitor কতবার আঁকে। Frame rate (fps) = computer কতটি নতুন ছবি বানায়।
   - **Interlacing:** একবারে বিজোড় লাইন, পরেরবারে জোড় লাইন আঁকা। কম হারেও কাঁপুনি কম লাগে।
   - এখনকার সাধারণ LCD monitor 60 Hz, gaming monitor 144 Hz বা বেশি।

   </blockquote>
   </details>

70. **What type of interface has the fastest data transfer?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. Parallel  
   b. Serial  
   c. SCSI  
   d. IDE

   answer: c — SCSI  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SCSI।** অপশনের চারটি পুরোনো interface-এর মধ্যে SCSI-র data পাঠানোর গতি সবচেয়ে বেশি।

   **আগে বেসিকটা বুঝি**

   **Interface** মানে একটি device computer-এর সঙ্গে কোন পথে ও কোন নিয়মে data আদান-প্রদান করবে। প্রশ্নের চারটি পথ:

   - **Serial port:** এক সারিতে একটি একটি করে bit পাঠায়। পুরোনো modem ও mouse লাগত।
   - **Parallel port:** একসঙ্গে 8 bit পাঠায়। পুরোনো printer লাগত।
   - **IDE (ATA):** সাধারণ PC-র hard disk লাগানোর পথ।
   - **SCSI** (Small Computer System Interface, উচ্চারণ "স্কাজি"): server-এর hard disk, tape drive ইত্যাদি লাগানোর দ্রুত পথ।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটির সর্বোচ্চ গতি পাশাপাশি রাখি:

   | Interface | সর্বোচ্চ গতি (প্রায়) | কয়টি device |
   |---|---|---|
   | Serial | 115 kbit/s (প্রায় 0.0115 MB/s) | 1 |
   | Parallel | 2 থেকে 3 MB/s | 1 |
   | IDE (ATA-133) | 133 MB/s | এক cable-এ 2 |
   | SCSI (Ultra-320) | **320 MB/s** | এক bus-এ 15 |

   320 সবচেয়ে বড়, তাই উত্তর **SCSI**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Parallel একসঙ্গে 8 bit পাঠালেও গতি মাত্র কয়েক MB/s।
   - (b) Serial এখানে সবচেয়ে ধীর।
   - (d) IDE দ্রুত, তবে Ultra-320 SCSI-র অর্ধেকেরও কম।

   **পরীক্ষার জন্য মনে রাখুন**

   - এই প্রশ্নে "serial" মানে পুরোনো COM port। নতুন serial interface যেমন SATA III (6 Gbit/s), USB 3.0 (5 Gbit/s) এসব পুরোনো interface-এর চেয়ে অনেক দ্রুত।
   - ছোট b = bit, বড় B = byte। 8 bit = 1 byte, তাই 6 Gbit/s মানে সরাসরি 6 GB/s নয়।
   - SCSI server-এ, IDE ও SATA সাধারণ PC-তে বেশি লাগত।
   - IDE-র আরেক নাম PATA (Parallel ATA)।

   </blockquote>
   </details>

71. **Simplifying the PC configuration means ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Disabling the keyboard  
   b. Disabling the power supply unit  
   c. Disabling the power system  
   d. Disabling some of driver software

   answer: d — Disabling some of driver software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Disabling some of driver software।** সমস্যা খোঁজার সময় বাড়তি driver বন্ধ রেখে PC-কে সবচেয়ে সরল অবস্থায় চালানোই configuration simplify করা।

   **আগে বেসিকটা বুঝি**

   - **PC configuration:** computer-এ কোন কোন যন্ত্র লাগানো আছে, আর কোন software ও setting দিয়ে সেগুলো চলছে।
   - **Driver:** ছোট software, যা operating system-কে কোনো device চালাতে শেখায়। যেমন printer driver, graphics driver।
   - **Simplify:** সরল করা, মানে বাড়তি জিনিস বাদ দেওয়া।

   PC-তে সমস্যা হলে দোষী কে, বোঝা কঠিন, কারণ একসঙ্গে অনেক driver ও program চলে। ঘরের বিদ্যুৎ বারবার চলে গেলে আমরা যেমন সব যন্ত্র বন্ধ করে একটি একটি করে চালাই, এখানেও তাই করা হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: চালু হতে যা না হলেই নয়, শুধু তা রেখে বাকি driver ও program বন্ধ করুন।
   - ধাপ ২: সমস্যা চলে গেলে বুঝবেন, দোষী বন্ধ করাগুলোর মধ্যেই আছে।
   - ধাপ ৩: একটি একটি করে চালু করুন। যেটি চালু করলে সমস্যা ফেরে, দোষ তারই।

   অপশনগুলোর মধ্যে এই কাজের সঙ্গে মেলে **কিছু driver software বন্ধ করা**। Microsoft-এর "clean boot" পদ্ধতিও একই রকম: দরকারি driver ও program ছাড়া বাকিগুলো বন্ধ রেখে Windows চালানো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Keyboard বন্ধ করলে নির্দেশ দেওয়াই কঠিন, সমস্যা খোঁজা হবে না।
   - (b) Power supply unit বন্ধ করলে PC চলবেই না।
   - (c) Power system বন্ধ করাও একই কথা।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Safe Mode:** খুব অল্প driver দিয়ে Windows চালু।
   - **Clean boot:** Microsoft-এর service রেখে বাকি service ও startup program বন্ধ। করা হয় `msconfig` ও Task Manager দিয়ে।
   - **Device Manager:** একটি device বা তার driver বন্ধ করার জায়গা।
   - একবারে **একটিই** পরিবর্তন করুন, নইলে কোনটিতে কাজ হলো বোঝা যাবে না।

   </blockquote>
   </details>

**নিচের কোনটি output device নয়?** *[Rural Power Company Limited (RPCL) Sub-Assistant Engineer 25.04.2025 BTBX 48 (ET: BUET)]*
   ক. monitor
   খ. microphone
   গ. printer
   ঘ. Speaker

   answer: খ — microphone

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) microphone।** Microphone আমাদের কথা computer-এর ভেতরে পাঠায়, তাই এটি input device, output নয়।

   **আগে বেসিকটা বুঝি**

   - **Output device:** computer-এর ফল আমাদের কাছে আনে। আমরা দেখি, শুনি বা কাগজে পাই।
   - **Input device:** আমাদের দেওয়া তথ্য computer-এর ভেতরে নেয়।

   প্রশ্নে "নয়" শব্দটি খেয়াল করুন। চারটির মধ্যে যেটি output **না**, সেটি খুঁজতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   | Device | তথ্য কোন দিকে যায় | ধরন |
   |---|---|---|
   | Monitor | computer → চোখ | output |
   | Microphone | গলার শব্দ → computer | **input** |
   | Printer | computer → কাগজ | output |
   | Speaker | computer → কান | output |

   শুধু microphone-এর দিক উল্টো। তাই উত্তর **microphone**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) monitor ছবি দেখায়। এই ফল ছোঁয়া যায় না, তাই একে soft copy বলে।
   - (গ) printer কাগজে ছাপে। একে বলে hard copy।
   - (ঘ) Speaker শব্দ শোনায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Microphone আর speaker দুটিই শব্দের যন্ত্র, কিন্তু কাজ উল্টো। Microphone = শব্দ **ঢোকে**, speaker = শব্দ **বের হয়**।
   - Input: keyboard, mouse, scanner, microphone, webcam, joystick।
   - Output: monitor, printer, plotter, speaker, projector।
   - Headset-এ microphone ও speaker দুটিই থাকে, তাই এটি input ও output দুই-ই।

   </blockquote>
   </details>

72. **What type of memory is ROM?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   A) Non-volatile  
   B) Volatile  
   C) Virtual  
   D) Cache

   answer: A — Non-volatile  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Non-volatile।** বিদ্যুৎ চলে গেলেও ROM-এর data থেকে যায়, আর এমন memory-কেই non-volatile বলে।

   **আগে বেসিকটা বুঝি**

   **Volatile** শব্দের মানে যা সহজে উবে যায়। Memory-র বেলায় প্রশ্ন একটিই: computer বন্ধ করলে ভেতরের data কি থাকে?

   - **Volatile memory:** বন্ধ করলে data মুছে যায়। যেমন RAM। Save না করা লেখা বিদ্যুৎ গেলে হারিয়ে যায় এ কারণেই।
   - **Non-volatile memory:** বন্ধ করলেও data থাকে। যেমন pen drive, hard disk।

   **ROM** মানে Read-Only Memory। "Read only" অর্থ সাধারণ কাজে শুধু পড়া হয়, লেখা হয় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ROM-এ রাখা থাকে computer চালু হওয়ার শুরুর program (BIOS)।
   - ধাপ ২: এই program প্রতিবার চালু করার সময় লাগে। তাই computer বন্ধ থাকলেও সেটি মুছে গেলে চলবে না।
   - ধাপ ৩: অর্থাৎ ROM data ধরে রাখে। এটি **non-volatile**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Volatile হলো RAM, cache ও register। ROM ঠিক উল্টো।
   - (C) Virtual memory কোনো chip নয়। RAM কম পড়লে operating system disk-এর কিছু অংশকে RAM-এর মতো ব্যবহার করে, সেটিই virtual memory।
   - (D) Cache হলো CPU ও RAM-এর মাঝের ছোট, খুব দ্রুত memory। এটি volatile।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | কীভাবে লেখা বা মোছা হয় |
   |---|---|
   | Mask ROM | কারখানায় লেখা, আর বদলানো যায় না |
   | PROM | ব্যবহারকারী **একবার** লিখতে পারেন |
   | EPROM | **ultraviolet (UV)** আলোয় মোছা যায় |
   | EEPROM | **বিদ্যুৎ** দিয়ে মোছা যায়, এক এক byte করেও |
   | Flash | EEPROM-এর একটি রূপ, block ধরে মোছে |

   - Pen drive ও SSD-তে flash memory থাকে। এখনকার BIOS/UEFI-ও flash-এ রাখা হয়।
   - RAM ও ROM দুটিই primary memory, CPU সরাসরি পড়তে পারে।

   </blockquote>
   </details>

73. **Which type of printer is commonly used for printing carbon-copy receipts?** *[Officer (IT) 31 Jul 2026 (ET: BIBM)]*  
   A) Inkjet Printer  
   B) Laser Printer  
   C) Dot Matrix Printer  
   D) Thermal Printer

   answer: C — Dot Matrix Printer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Dot Matrix Printer।** এর pin কাগজে জোরে আঘাত করে, আর সেই চাপে নিচের কাগজেও একই লেখা পড়ে।

   **আগে বেসিকটা বুঝি**

   **Carbon copy** কী? দুটি কাগজের মাঝে কালি মাখানো একটি পাতলা carbon কাগজ রাখুন। উপরের কাগজে জোরে লিখলে নিচের কাগজেও লেখা ফুটে ওঠে। অর্থাৎ carbon copy-র জন্য লাগে **চাপ**।

   চাপের হিসাবে printer দুই দলের:

   - **Impact printer:** কাগজে আঘাত করে ছাপে।
   - **Non-impact printer:** আঘাত ছাড়া ছাপে। কালি ছিটায় বা তাপ দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![বামে dot matrix-এর pin চাপ দেওয়ায় দুই কাগজেই দাগ, ডানে inkjet-এ শুধু উপরের কাগজে দাগ](images/computer-fundamental-impact-carbon-copy-0074.svg)
   *লাল বিন্দু দেখুন: বামে দুটি কাগজে, ডানে একটিতে।*

   - ধাপ ১: Carbon copy চাইলে impact printer লাগবে।
   - ধাপ ২: অপশনগুলোর মধ্যে impact printer শুধু **dot matrix**। এর মাথায় এক সারি ছোট pin (সাধারণত 9 বা 24টি) থাকে। Pin কালির ফিতায় আঘাত করে dot বসায়।
   - ধাপ ৩: একবার ছাপলেই কয়েক পাতার রসিদ তৈরি, তাই bank ও দোকানে এটি এখনো চলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Inkjet কালির ফোঁটা ছিটায়, চাপ নেই।
   - (B) Laser toner গুঁড়া তাপে কাগজে বসায়, নিচের কাগজে দাগ হয় না।
   - (D) Thermal বিশেষ কাগজে তাপ দিয়ে লেখে। ATM বা দোকানের ছোট রসিদে দেখা যায়, তাই এটি দেখে ভুল হতে পারে। কিন্তু carbon copy হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Impact: dot matrix, daisy wheel, line printer (drum, chain)।
   - Non-impact: inkjet, laser, thermal।
   - "Carbon copy" বা "multipart form" দেখলে উত্তর impact printer।
   - Dot matrix-এর গতি CPS-এ, laser-এর গতি PPM-এ।
   - Dot matrix শব্দ করে আর ছাপার মান কম, তবে খরচও কম।

   </blockquote>
   </details>

### Off-topic / Misplaced Questions (1)

1. **Read the passage and answer the following questions.** *[Bangladesh Institute of Development Studies (BIDS) Programmer 06.07.2024 BTBX 482 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: দেওয়া সম্ভব নয়।** এখানে শুধু নির্দেশটুকু আছে। যে passage পড়ে উত্তর দিতে হবে, সেটি আর তার প্রশ্নগুলো নেই।

   **আগে বেসিকটা বুঝি**

   **Passage** মানে ইংরেজি লেখার একটি অংশ। "Read the passage and answer the following questions" কথাটির মানে: লেখাটি পড়ুন এবং নিচের প্রশ্নগুলোর উত্তর দিন। এ ধরনের প্রশ্নকে বলে **reading comprehension**, অর্থাৎ পড়ে বোঝার পরীক্ষা।

   এটি আসলে English অংশের প্রশ্ন, computer fundamental-এর নয়। Passage ও অপশন ছাড়া এর উত্তর আন্দাজ করা ঠিক হবে না।

   **এবার প্রশ্নটা সমাধান করি**

   এই প্রশ্নটি সমাধান করা যাচ্ছে না। তবে পরীক্ষায় passage এলে এভাবে এগোন:

   - ধাপ ১: আগে প্রশ্নগুলো পড়ুন। কী খুঁজতে হবে, জানা থাকবে।
   - ধাপ ২: পুরো passage একবার পড়ে মূল কথাটি ধরুন।
   - ধাপ ৩: প্রতিটি প্রশ্নের মূল শব্দ passage-এ খুঁজে সেই লাইন ও তার আগে-পরের লাইন আবার পড়ুন।
   - ধাপ ৪: Passage-এ যা লেখা আছে, তা থেকেই উত্তর দিন। নিজের জানা তথ্য মেশাবেন না।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Main idea" বা "suitable title" চাইলে এমন অপশন নিন, যা পুরো passage-কে ধরে, শুধু একটি অংশকে নয়।
   - শব্দের অর্থ চাইলে ওই বাক্যে বসিয়ে দেখুন। একই শব্দের অর্থ বাক্য ভেদে বদলায়।
   - "Infer" মানে সরাসরি লেখা নেই, কিন্তু লেখা থেকে বোঝা যায়।
   - "Always", "never", "only" থাকা অপশন সতর্ক হয়ে দেখুন। Passage এত জোর দিয়ে না বললে সেটি সাধারণত ভুল।

   </blockquote>
   </details>

## Software Types & Classification (48)

1. **Which one is not a web browser?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 819]*  
   (a) Google Chrome  
   (b) Mozilla Firefox  
   (c) Microsoft Edge  
   (d) Microsoft Excel

   answer: d — Microsoft Excel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Microsoft Excel।** Excel হিসাব ও table-এর কাজ করে, website দেখানোর জন্য বানানো নয়।

   **আগে বেসিকটা বুঝি**

   **Web browser** হলো এমন software, যা internet থেকে web page এনে পর্দায় দেখায়। আপনি ঠিকানা লেখেন, যেমন `google.com`। Browser সেই page চেয়ে পাঠায়, তারপর লেখা, ছবি আর video সাজিয়ে দেখায়।

   **Spreadsheet** হলো row ও column দিয়ে সাজানো বড় হিসাবের খাতা। এতে সংখ্যা লিখে যোগ, গড়, chart ইত্যাদি করা যায়।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি software-কে একটি প্রশ্ন করুন: "এতে ঠিকানা লিখে website খোলা কি মূল কাজ?"

   - ধাপ ১: Chrome, Firefox, Edge: হ্যাঁ। তিনটিই এই কাজের জন্য বানানো।
   - ধাপ ২: Excel: না। এর মূল কাজ row, column আর formula দিয়ে হিসাব।

   তাই browser নয় **Microsoft Excel**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Google Chrome: Google-এর browser।
   - (b) Mozilla Firefox: Mozilla-র open-source browser।
   - (c) Microsoft Edge: Microsoft-এর browser। এখানে ফাঁদ হলো নামে "Microsoft"। Edge আর Excel দুটিই Microsoft-এর, কিন্তু কাজ আলাদা।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | উদাহরণ |
   |---|---|
   | Web browser (page দেখায়) | Chrome, Firefox, Edge, Safari, Opera |
   | Search engine (তথ্য খুঁজে দেয়) | Google, Bing, Yahoo, DuckDuckGo |
   | Spreadsheet (হিসাব করে) | MS Excel, Google Sheets, LibreOffice Calc |
   | Word processor (লেখালেখির জন্য) | MS Word, Google Docs, LibreOffice Writer |

   - Google Chrome browser, কিন্তু Google Search একটি search engine।
   - প্রথম browser: WorldWideWeb (1990, Tim Berners-Lee)। ছবিসহ web-কে জনপ্রিয় করে Mosaic (1993)।

   </blockquote>
   </details>

2. **Which of the following is an example of an Operating System (OS)?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 820]*  
   (a) Microsoft Word  
   (b) Windows  
   (c) Google Chrome  
   (d) MySQL

   answer: b — Windows  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Windows।** Windows পুরো computer চালায়, আর অন্য সব program তার উপর চলে।

   **আগে বেসিকটা বুঝি**

   Computer-এ যন্ত্রাংশ আছে: CPU, memory, disk, keyboard। আবার অনেক program আছে: Word, Chrome, গান শোনার app। সবাই একসঙ্গে একই CPU ও memory চায়। কে কখন পাবে, তা ঠিক করার জন্য একজন পরিচালক দরকার।

   সেই পরিচালক software-ই **operating system (OS)**। এর কাজ:

   - কোন program কখন CPU পাবে, ঠিক করা
   - memory ভাগ করে দেওয়া
   - file রাখা ও খোঁজা
   - keyboard, mouse, printer চালানো
   - user ও password সামলানো

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশনগুলোর মধ্যে কোনটি ছাড়া বাকি তিনটি চলতে পারবে না? Word, Chrome আর MySQL চালাতে আগে একটি OS লাগে।
   - ধাপ ২: সেই OS হলো **Windows**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Microsoft Word লেখালেখির application। Windows বা macOS-এর উপর চলে।
   - (c) Google Chrome একটি web browser, সেটিও application।
   - (d) MySQL একটি DBMS, মানে database তৈরি ও চালানোর software। এটিও OS-এর উপর চলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | কাজ | উদাহরণ |
   |---|---|---|
   | Operating system | যন্ত্র ও program চালানো | Windows, Linux, macOS, Unix, Android, iOS |
   | Utility | দেখাশোনা | antivirus, disk cleanup |
   | Translator | code অনুবাদ | compiler, interpreter, assembler |
   | Application | ব্যবহারকারীর কাজ | Word, Excel, Chrome |

   - OS, utility আর translator-কে একসঙ্গে বলে **system software**।
   - OS-এর যে মূল অংশ সব সময় চলতে থাকে, তার নাম **kernel**।
   - Android-এর ভিত্তি Linux kernel।

   </blockquote>
   </details>

3. **Which of the following is the most appropriate description of open-source software?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 878]*  
   (a) Software that is free of charge and without license restrictions.  
   (b) Software whose source code is available for modification and redistribution.  
   (c) Software developed by a single vendor for profit.  
   (d) Software that runs on only one specific platform.

   answer: b — Software whose source code is available for modification and redistribution.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Software whose source code is available for modification and redistribution.** যে software-এর ভেতরের code সবাই দেখতে, বদলাতে ও আবার বিলি করতে পারে, সেটিই open source।

   **আগে বেসিকটা বুঝি**

   Programmer মানুষের পড়ার মতো যে লেখা দিয়ে software বানান, তাকে বলে **source code**। একে রান্নার রেসিপির মতো ভাবুন।

   - দোকান থেকে কেনা খাবারে রেসিপি পান না, শুধু খাবার পান। এটি **closed source** (proprietary) software-এর মতো।
   - রেসিপি-সহ খাবার পেলে নিজের মতো বদলে নিতে পারেন, অন্যকেও দিতে পারেন। এটি **open source**।

   কী কী করা যাবে, তা লেখা থাকে একটি অনুমতিপত্রে। তার নাম **licence**।

   **এবার প্রশ্নটা সমাধান করি**

   Open Source Initiative-এর সংজ্ঞার মূল কথাগুলো অপশনের সঙ্গে মেলাই:

   - ধাপ ১: Source code পাওয়া যেতে হবে।
   - ধাপ ২: Code বদলানোর অনুমতি থাকতে হবে (modification)।
   - ধাপ ৩: অন্যকে দেওয়ার, এমনকি বিক্রি করারও অনুমতি থাকতে হবে (redistribution)।

   তিনটি কথাই আছে শুধু **(b)**-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) দুই জায়গায় ভুল। Open source বিক্রি করা যায়, আর এর licence-ও সব সময় থাকে। এটিই সবচেয়ে বড় ফাঁদ।
   - (c) এক কোম্পানির লাভের জন্য বানানো software-কে সাধারণত proprietary বলে।
   - (d) কয়টি platform-এ চলে, তার সঙ্গে open source হওয়ার সম্পর্ক নেই। Firefox Windows, Linux, macOS সবখানে চলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | Source code | দাম |
   |---|---|---|
   | Open source | খোলা | বিনা মূল্যে বা টাকায় |
   | Proprietary | বন্ধ | সাধারণত টাকায় |
   | Freeware | সাধারণত বন্ধ | বিনা মূল্যে |
   | Shareware | সাধারণত বন্ধ | কিছুদিন বিনা মূল্যে, পরে টাকা |

   - Open source: Linux, Firefox, LibreOffice, MySQL, Apache, Python।
   - Licence: GPL, MIT, Apache, BSD।

   </blockquote>
   </details>

4. **Which of the following is an appropriate explanation of middleware?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 879]*  
   (a) Software that directly manages computer hardware resources  
   (b) Software that connects different applications or systems to enable communication and data exchange  
   (c) Application software that provides specific end-user functions  
   (d) Software that translates high-level programs into machine code

   answer: b — Software that connects different applications or systems to enable communication and data exchange  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Software that connects different applications or systems to enable communication and data exchange.** আলাদা আলাদা software-এর মাঝখানে বসে তাদের কথা বলিয়ে দেয় middleware।

   **আগে বেসিকটা বুঝি**

   নামটি ভাঙুন: **middle** (মাঝখান) + **ware** (software-এর ware)। অর্থাৎ মাঝখানের software।

   ধরুন একটি bank-এর mobile app, website আর ATM আছে। সবাইকে একই database থেকে তথ্য নিতে হয়। তিনটি হয়তো তিন ভাষায় লেখা, তিন রকম machine-এ চলে। প্রতিটিকে আলাদা করে সবার সঙ্গে জোড়া খুব ঝামেলার। তাই মাঝখানে একজন দোভাষী রাখা হয়।

   ![বামে mobile app, website, ATM; মাঝে middleware; ডানে database ও SMS system](images/computer-fundamental-middleware-bridge-0079.svg)
   *সব রেখা সবুজ বাক্স দিয়ে যাচ্ছে: middleware-ই সবাইকে জোড়ে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: App একটি অনুরোধ পাঠাল, "balance কত?"
   - ধাপ ২: Middleware অনুরোধটি বুঝে database-এর উপযোগী করে পাঠাল।
   - ধাপ ৩: উত্তর ফিরিয়ে এনে app-কে দিল।

   কাজটি হলো **জোড়া দেওয়া, যোগাযোগ করানো, data আদান-প্রদান**। ঠিক এই কথাই অপশন (b)-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Hardware সরাসরি চালায় operating system।
   - (c) ব্যবহারকারীর নির্দিষ্ট কাজ করে application software, যেমন MS Word।
   - (d) High-level program-কে machine code বানায় compiler।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | কী করে | উদাহরণ |
   |---|---|---|
   | Message-oriented (MOM) | বার্তা পৌঁছে দেয় | IBM MQ, RabbitMQ, Kafka |
   | RPC | অন্য machine-এর function চালায় | gRPC, Java RMI |
   | Database middleware | app ও database জোড়ে | ODBC, JDBC |
   | API middleware | API সামলায় | API gateway |

   - IBM একে বলে "software glue", অর্থাৎ software জোড়া লাগানোর আঠা।
   - Distributed system-এ (কাজ যেখানে অনেক machine-এ ভাগ করা) middleware খুব দরকারি।

   </blockquote>
   </details>

5. **Which of the following statements about open-source software is correct?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 881]*  
   (a) It must be free of charge.  
   (b) Its source code is publicly available for use and modification.  
   (c) It cannot be distributed commercially.  
   (d) It is restricted to non-profit organizations.

   answer: b — Its source code is publicly available for use and modification.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Its source code is publicly available for use and modification.** Code সবার জন্য খোলা থাকা আর বদলানোর অনুমতি, এ দুটিই open-source software-এর আসল পরিচয়।

   **আগে বেসিকটা বুঝি**

   **Source code** হলো programmer-এর লেখা মূল লেখা, যা মানুষ পড়তে পারে। **Open source** মানে সেই লেখা সবার জন্য খোলা।

   এখানে একটি শব্দ নিয়ে সবচেয়ে বেশি ভুল হয়: **free**। ইংরেজিতে free-র দুটি মানে:

   - বিনা মূল্যে (দাম নেই)
   - স্বাধীন (বাধা নেই)

   Open source-এর "free" দ্বিতীয়টি, অর্থাৎ code ব্যবহার ও বদলানোর **স্বাধীনতা**। দাম থাকতেও পারে, না-ও থাকতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   চারটি বাক্যকে Open Source Definition-এর নিয়ম দিয়ে যাচাই করি:

   | অপশন | নিয়ম কী বলে | সত্য? |
   |---|---|---|
   | (a) বিনা মূল্যে হতেই হবে | বিক্রি করায় বাধা নেই | না |
   | (b) Code খোলা, বদলানো যায় | ঠিক এটাই শর্ত | **হ্যাঁ** |
   | (c) ব্যবসায় দেওয়া যাবে না | licence বিক্রিতে বাধা দিতে পারবে না | না |
   | (d) শুধু অলাভজনক প্রতিষ্ঠানের জন্য | কোনো দল বা কাজের ক্ষেত্রকে বাদ দেওয়া যাবে না | না |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "must be" কথাটিই ভুল। কোম্পানি open-source software বা তার সেবার জন্য টাকা নিতে পারে, যেমন Red Hat নেয়।
   - (c) ব্যবসায়িক বিলি পুরোপুরি চলে।
   - (d) যে কেউ ব্যবহার করতে পারে, লাভজনক কোম্পানিও।

   **পরীক্ষার জন্য মনে রাখুন**

   - অপশনে "must be free", "cannot be sold", "only non-profit" দেখলে সতর্ক হোন, সাধারণত এগুলো ভুল।
   - **Copyleft** licence (GPL): বদলানো version বিলি করলে সেটির code-ও একই শর্তে খোলা রাখতে হয়।
   - **Permissive** licence (MIT, BSD, Apache): বন্ধ software-এর ভেতরেও এই code ব্যবহার করা যায়।
   - Open Source Definition রাখে **Open Source Initiative (OSI)**। GPL-এর পেছনে আছে Free Software Foundation (FSF)।

   </blockquote>
   </details>

6. **Which of the following file format is not a Video file format?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 52 (ET: N/A)]*  
   (ক) AVI  
   (খ) MOV  
   (গ) MPEG  
   (ঘ) JPG

   answer: ঘ — JPG  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) JPG।** JPG file-এ থাকে একটি স্থির ছবি, চলমান video নয়।

   **আগে বেসিকটা বুঝি**

   **Video** আসলে কী? অনেকগুলো স্থির ছবি খুব দ্রুত পরপর দেখালে আমাদের চোখে তা চলমান মনে হয়। প্রতিটি ছবিকে বলে **frame**। সঙ্গে সাধারণত শব্দও থাকে।

   **File format** হলো file-এর ভেতরে data সাজিয়ে রাখার নিয়ম। Video format-এ থাকে অনেক frame + শব্দ। Image format-এ থাকে একটি ছবি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: AVI, MOV, MPEG খুললে কী হয়? ছবি নড়ে, শব্দ শোনা যায়। তাই video।
   - ধাপ ২: JPG খুললে একটি photo দেখা যায়, নড়ে না।
   - ধাপ ৩: প্রশ্নে চাওয়া হয়েছে কোনটি video **নয়**, তাই উত্তর **JPG**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) AVI (Audio Video Interleave) 1992 সালে Microsoft-এর আনা video format।
   - (খ) MOV Apple-এর QuickTime video format।
   - (গ) MPEG (Moving Picture Experts Group) একটি দলের নাম, আর তাদের বানানো video format-এরও নাম। নামেই "Moving Picture"।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | Extension |
   |---|---|
   | Video | .avi, .mov, .mp4, .mpeg, .mkv, .wmv, .flv |
   | Image | .jpg, .png, .gif, .bmp, .tiff, .svg |
   | Audio | .mp3, .wav, .aac, .wma, .flac |

   - সাবধান: **.mp3 = audio**, **.mp4 = video**।
   - JPG ও JPEG একই জিনিস। পুরো নাম Joint Photographic Experts Group।
   - JPG **lossy**: জায়গা বাঁচাতে কিছু সূক্ষ্ম তথ্য ফেলে দেয়। PNG **lossless**: কিছু ফেলে না।
   - GIF-এ ছোট animation থাকতে পারে, তবু একে image format ধরা হয়।

   </blockquote>
   </details>

7. **Which one of the following is not a web browser?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 54 (ET: N/A)]*  
   (ক) Firefox  
   (খ) Facebook  
   (গ) Chrome  
   (ঘ) Safari

   answer: খ — Facebook  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Facebook।** Facebook একটি website, যা দেখতে browser লাগে। এটি নিজে browser নয়।

   **আগে বেসিকটা বুঝি**

   দুটি জিনিস আলাদা করুন:

   - **Web browser:** আপনার phone বা PC-তে install করা software, যা দিয়ে website খোলা হয়।
   - **Website:** internet-এ থাকা page-এর সমষ্টি, যা আপনি দেখতে যান।

   TV আর TV-র অনুষ্ঠানের মতো ভাবুন। Browser হলো TV, আর website হলো অনুষ্ঠান।

   **এবার প্রশ্নটা সমাধান করি**

   একটি সহজ পরীক্ষা করুন: "এটি খুলে কি অন্য যেকোনো website-এর ঠিকানা লিখে সেখানে যাওয়া যায়?"

   - ধাপ ১: Firefox, Chrome, Safari: যায়। এগুলো browser।
   - ধাপ ২: Facebook: আপনি নিজেই Chrome-এ `facebook.com` লিখে Facebook-এ ঢোকেন। তাই এটি দেখার জিনিস, দেখার যন্ত্র নয়।

   উত্তর **Facebook**। এটি একটি social networking website।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Firefox বানায় Mozilla।
   - (গ) Chrome বানায় Google।
   - (ঘ) Safari বানায় Apple। iPhone ও Mac-এ এটি আগে থেকেই থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Browser: Chrome, Firefox, Safari, Edge, Opera, Internet Explorer।
   - Social networking site: Facebook, X (আগের Twitter), LinkedIn, Instagram।
   - Search engine: Google, Bing, Yahoo, DuckDuckGo। এগুলোও website, browser দিয়ে খুলতে হয়।
   - Facebook-এর নিজের mobile app আছে, কিন্তু app থাকলেই browser হয় না।
   - Facebook শুরু হয় 2004 সালে, Harvard University-র ছাত্রদের হাতে।

   </blockquote>
   </details>

8. **Which language is directly understood by the Computer without translating?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 57 (ET: N/A)]*  
   (ক) Machine language  
   (খ) Assemble  
   (গ) High level language  
   (ঘ) None

   answer: ক — Machine language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Machine language।** এটি 0 আর 1 দিয়ে লেখা, আর CPU সরাসরি শুধু এটাই বোঝে।

   **আগে বেসিকটা বুঝি**

   CPU একটি electronic circuit। এর ভেতরের কোটি কোটি ছোট switch হয় বন্ধ, নয় চালু। বন্ধ = 0, চালু = 1। তাই CPU বাংলা, ইংরেজি বা C কিছুই বোঝে না, বোঝে শুধু 0 আর 1-এর সাজানো নির্দেশ। এই নির্দেশের ভাষাই **machine language**।

   মানুষের পক্ষে 0/1 লেখা কষ্টকর। তাই ধাপে ধাপে সহজ ভাষা এসেছে:

   | ভাষা | দেখতে কেমন | কে অনুবাদ করে |
   |---|---|---|
   | Machine language | `10110000 01100001` | কেউ না, দরকার নেই |
   | Assembly language | `MOV AL, 61h` | assembler |
   | High-level language | `x = 97` | compiler বা interpreter |

   প্রথম দুটি লাইন একই নির্দেশ: x86 CPU-র AL নামের জায়গায় 61h (অর্থাৎ 97) রাখা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "without translating", মানে অনুবাদ ছাড়া।
   - ধাপ ২: Table-এর শেষ column দেখুন। অনুবাদক লাগে না শুধু **machine language**-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Assemble: এখানে সম্ভবত Assembly language বোঝানো হয়েছে, ছাপায় ভুল আছে। Assembly-তে `MOV`, `ADD`-এর মতো ছোট শব্দ থাকে, তাই assembler লাগে।
   - (গ) High level language যেমন C, Java, Python মানুষের ভাষার কাছাকাছি, CPU সরাসরি বোঝে না।
   - (ঘ) None ঠিক নয়, কারণ (ক) সঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - Machine ও assembly language = **low-level language**।
   - Machine language **machine-dependent**: এক ধরনের CPU-র জন্য লেখা code অন্য ধরনের CPU-তে চলে না।
   - Generation: 1GL = machine, 2GL = assembly, 3GL = C, Java ইত্যাদি, 4GL = SQL, 5GL = Prolog।
   - `MOV`, `ADD`-এর মতো ছোট শব্দকে বলে **mnemonic**।

   </blockquote>
   </details>

9. **A computer program that converts an entire program into machine language is called a/an:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 58 (ET: N/A)]*  
   (ক) Interpreter  
   (খ) Converter  
   (গ) Simulator  
   (ঘ) Compiler

   answer: ঘ — Compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) Compiler।** পুরো program একবারে machine language-এ অনুবাদ করে compiler।

   **আগে বেসিকটা বুঝি**

   আমরা C বা Python-এর মতো ভাষায় program লিখি। CPU বোঝে শুধু **machine language** (0 ও 1)। তাই অনুবাদক লাগে। অনুবাদ দুইভাবে হতে পারে:

   - পুরো বই অনুবাদ করে ছাপিয়ে দেওয়া। পরে যতবার ইচ্ছা পড়া যায়। এটি **compiler**।
   - বক্তার পাশে দাঁড়িয়ে একটি একটি বাক্য সঙ্গে সঙ্গে অনুবাদ করা। এটি **interpreter**।

   ![উপরে compiler পুরো program থেকে exe file বানায়; নিচে interpreter এক লাইন করে চালায়](images/computer-fundamental-compiler-vs-interpreter-0084.svg)
   *উপরের সারিতে আলাদা একটি `.exe` file তৈরি হচ্ছে, নিচে হচ্ছে না।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল শব্দ "**entire** program", মানে পুরো program।
   - ধাপ ২: "converts ... into machine language", মানে অনুবাদ করে।
   - ধাপ ৩: পুরোটা একসঙ্গে অনুবাদ করে **compiler**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Interpreter এক লাইন করে অনুবাদ করে ও চালায়। প্রশ্নে "line by line" থাকলে এটি উত্তর হতো।
   - (খ) Converter সাধারণ শব্দ, program-এর অনুবাদকের নাম নয়।
   - (গ) Simulator কোনো যন্ত্র বা পরিস্থিতির নকল তৈরি করে, যেমন বিমান চালানো শেখার simulator।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Compiler | Interpreter |
   |---|---|---|
   | অনুবাদ | পুরোটা একবারে | এক লাইন করে |
   | আলাদা machine code file | হয় | হয় না |
   | চালানোর গতি | বেশি | কম |
   | ভুল দেখায় | পুরোটা পড়ে একসঙ্গে | যে লাইনে ভুল, সেখানে থামে |
   | উদাহরণ | C, C++ | Python, Ruby |

   - **Assembler** অনুবাদ করে assembly language।
   - Java দুটোই ব্যবহার করে: `javac` compile করে bytecode বানায়, পরে JVM সেটি চালায়।

   </blockquote>
   </details>

10. **নিচের কোনটি Browser নয়?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 60 (ET: BUET)]*  
   a) Chrome  
   b) Firefox  
   c) Facebook  
   d) Safari

   answer: c — Facebook  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Facebook।** Browser দিয়ে আমরা Facebook দেখি। Facebook দিয়ে internet-এর অন্য website ঘোরা তার মূল কাজ নয়।

   **আগে বেসিকটা বুঝি**

   **Browse** মানে ঘুরে ঘুরে দেখা। যে software দিয়ে internet-এর page ঘুরে দেখা যায়, সেটি **browser**। এর তিনটি কাজ:

   - আপনার লেখা ঠিকানা (URL) নেওয়া
   - সেই website-এর server (যে computer page জমা রাখে) থেকে page আনা
   - page-টি পর্দায় সাজিয়ে দেখানো

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Chrome, Firefox ও Safari এই তিনটি কাজ যেকোনো website-এর জন্য করে।
   - ধাপ ২: Facebook নিজেই একটি website। তার page-ও browser-ই আনে ও দেখায়।
   - ধাপ ৩: প্রশ্নে "নয়" আছে, তাই উত্তর **Facebook**।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Chrome: Google-এর browser।
   - b) Firefox: Mozilla-র browser, open source।
   - d) Safari: Apple-এর browser।

   **পরীক্ষার জন্য মনে রাখুন**

   Browser-এর যে অংশ page-কে ছবির মতো সাজায়, তাকে বলে **browser engine**।

   | Browser | নির্মাতা | Engine |
   |---|---|---|
   | Chrome | Google | Blink |
   | Edge | Microsoft | Blink |
   | Opera | Opera | Blink |
   | Firefox | Mozilla | Gecko |
   | Safari | Apple | WebKit |

   - Blink এসেছে WebKit থেকে, 2013 সালে আলাদা হয়।
   - Facebook = social networking site, Google ও Bing = search engine, Chrome ও Edge = browser। এই তিন দল গুলিয়ে ফেলবেন না।

   </blockquote>
   </details>

11. **নিচের কোনটি image ফাইলের extension হিসাবে ব্যবহৃত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 61 (ET: BUET)]*  
   a) .docx  
   b) .xls  
   c) .jpg  
   d) উপরের কোনটিই নয়।

   answer: c — .jpg  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) .jpg।** Camera বা phone-এ তোলা photo সাধারণত `.jpg` নামেই জমা হয়, তাই এটি image file-এর extension।

   **আগে বেসিকটা বুঝি**

   একটি file-এর নাম ধরুন `picnic.jpg`। এর দুটি অংশ:

   - `picnic` = আপনার দেওয়া নাম
   - `.jpg` = **extension**, অর্থাৎ শেষ dot-এর পরের অংশ

   Extension দেখে operating system বোঝে ভেতরে কী ধরনের data আছে আর কোন program দিয়ে খুলতে হবে। তাই `.jpg`-তে double click করলে ছবি দেখার app খোলে, Word নয়।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি extension কোন program খোলে, দেখুন:

   - ধাপ ১: `.docx` খোলে Word-এ, তাই লেখার file।
   - ধাপ ২: `.xls` খোলে Excel-এ, তাই হিসাবের file।
   - ধাপ ৩: `.jpg` খোলে photo দেখার app-এ, তাই **image** file।

   **বাকি অপশনগুলো কেন ভুল**

   - a) .docx হলো Microsoft Word-এর document।
   - b) .xls হলো Microsoft Excel-এর পুরোনো workbook। Excel 2007 থেকে নতুনটি `.xlsx`।
   - d) "উপরের কোনটিই নয়" ঠিক নয়, কারণ `.jpg` image file।

   **পরীক্ষার জন্য মনে রাখুন**

   | File | Extension |
   |---|---|
   | Image | .jpg, .jpeg, .png, .gif, .bmp, .tiff, .svg |
   | Word | .doc, .docx |
   | Excel | .xls, .xlsx |
   | PowerPoint | .ppt, .pptx |
   | Video | .mp4, .avi, .mov |
   | Audio | .mp3, .wav |

   - শেষে `x` থাকলে (`.docx`, `.xlsx`, `.pptx`) সেটি Office 2007 বা তার পরের format।
   - `.jpg` ও `.jpeg` একই format, শুধু নামের বানান দুই রকম।
   - JPEG-তে background স্বচ্ছ রাখা যায় না, PNG-তে যায়।

   </blockquote>
   </details>

12. **কোনটি ইমেজ ফাইল এক্সটেনশন নয়?** *[BCIC Assistant Programmer 2022 CMPCT 61 (ET: BUET)]*  
   (ক) Png  
   (খ) Jpeg  
   (গ) avi  
   (ঘ) gif

   answer: গ — avi  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) avi।** AVI file-এ video আর শব্দ থাকে, স্থির ছবি নয়।

   **আগে বেসিকটা বুঝি**

   File-এর নামের শেষে dot-এর পরের অংশকে বলে **extension**। এটি বলে দেয় ভেতরে কী আছে। **Image** মানে স্থির ছবি।

   **AVI**-র পুরো নামেই উত্তর লুকানো আছে: **A**udio **V**ideo **I**nterleave।

   - Audio = শব্দ
   - Video = চলমান ছবি
   - Interleave = একটির ফাঁকে আরেকটি বসানো

   অর্থাৎ একই file-এ অল্প video, অল্প শব্দ, আবার অল্প video, এভাবে রাখা হয়। এতে ছবি আর শব্দ একসঙ্গে তাল মিলিয়ে চলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Png, Jpeg, gif খুললে ছবি দেখা যায়।
   - ধাপ ২: avi খুললে video চলে, শব্দও হয়।
   - ধাপ ৩: Image নয়, তাই উত্তর **avi**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Png (Portable Network Graphics) ছবির format। মান নষ্ট না করে জমা রাখে (lossless), background স্বচ্ছ রাখা যায়।
   - (খ) Jpeg photo-র সবচেয়ে চেনা format। জায়গা বাঁচাতে কিছু সূক্ষ্ম তথ্য ফেলে দেয় (lossy)।
   - (ঘ) gif (Graphics Interchange Format) সর্বোচ্চ 256 রঙের ছবি। ছোট animation রাখা যায় বলে একে video মনে হতে পারে, তবে এটি image format।

   **পরীক্ষার জন্য মনে রাখুন**

   - AVI এনেছে Microsoft, 1992 সালে। MOV হলো Apple-এর।
   - AVI একটি **container**: বাক্সের মতো, যার ভেতরে video ও audio একসঙ্গে থাকে। MP4 ও MKV-ও তাই।
   - Image: png, jpeg, gif, bmp, tiff, svg।
   - SVG ছবি রেখা ও আকৃতির হিসাবে থাকে (**vector**), তাই বড় করলেও ঝাপসা হয় না। png, jpeg, gif থাকে pixel-এ (**raster**)।

   </blockquote>
   </details>

13. **Which of the following pairs of statements are not treated as identical by the compiler?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) int foo(int *i); int foo(int i[])  
   (খ) a[i]=5; i[a]=5;  
   (গ) char c[10]; char *c;  
   (ঘ) void bar (int) ; void bar (int x);

   answer: গ — char c[10]; char *c;  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) char c[10]; char *c;।** প্রথমটি 10টি অক্ষর রাখার জায়গা বানায়, দ্বিতীয়টি শুধু একটি ঠিকানা রাখার জায়গা। তাই compiler-এর কাছে এরা এক নয়।

   **আগে বেসিকটা বুঝি**

   - **Compiler** C program-কে machine code-এ বদলায়। প্রশ্নটি জানতে চায়, কোন জোড়ার দুটি লেখা তার কাছে **আলাদা**।
   - **Array:** পাশাপাশি কয়েকটি ঘর। `char c[10];` মানে `char` রাখার 10টি ঘর, প্রতিটি 1 byte।
   - **Pointer:** এমন variable, যা কোনো জিনিস নয়, জিনিসটির memory address রাখে। `char *c;` মানে `c`-তে কোনো `char`-এর address থাকবে।

   ![উপরে char c[10] এর দশটি ঘর; নিচে char *c এর একটি মাত্র ঘর, যাতে address থাকে](images/computer-fundamental-char-array-vs-pointer-0088.svg)
   *উপরে 10টি ঘর তৈরি হয়েছে, নিচে শুধু ঠিকানা লেখার একটি জায়গা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১, জোড়া (ক): `int foo(int *i);` আর `int foo(int i[]);`। Function-এর parameter-এ array লিখলেও C সেটিকে pointer ধরে নেয়। তাই **এক**।
   - ধাপ ২, জোড়া (খ): C-তে `a[i]` মানে `*(a + i)`, অর্থাৎ `a` থেকে `i` ঘর এগিয়ে যা আছে। যোগে আগে-পরে সমান, `a + i` = `i + a`। তাই `a[i]` আর `i[a]` **এক**।
   - ধাপ ৩, জোড়া (ঘ): `void bar(int);` আর `void bar(int x);`। এখানে শুধু function-এর পরিচয় দেওয়া হচ্ছে, parameter-এর নাম না লিখলেও চলে। তাই **এক**।
   - ধাপ ৪, জোড়া (গ): এগুলো parameter নয়, সাধারণ variable। এখানে array আর pointer **আলাদা**।

   ```c
   char c[10];   /* sizeof(c) = 10 */
   char *p;      /* sizeof(p) = 4 or 8 */
   p = c;        /* OK */
   c = p;        /* error */
   ```

   `p = c` চলে, কারণ এখানে array-র নাম প্রথম ঘরের address হয়ে যায়। `c = p` চলে না, কারণ array-কে অন্য জায়গায় সরানো যায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) parameter হিসেবে `int *i` ও `int i[]` একই।
   - (খ) `a[i]=5;` ও `i[a]=5;` একই ঘরে 5 রাখে।
   - (ঘ) parameter-এর নাম থাকা বা না থাকায় function বদলায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `a[i]` = `*(a+i)` = `*(i+a)` = `i[a]`।
   - Function-এর parameter-এ `int a[]`, `int a[10]`, `int *a` তিনটিই pointer। তাই ভেতরে `sizeof(a)` দিলে pointer-এর size আসে।
   - `arr++` ভুল, `ptr++` ঠিক। Array-র নাম বদলানো যায় না।
   - Array আর pointer ঘনিষ্ঠ, কিন্তু এক জিনিস নয়।

   </blockquote>
   </details>

14. **Which one of the following is not a search engine?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 76 (ET: N/A)]*  
   a. Windows  
   b. Google  
   c. Yahoo  
   d. Bing

   answer: a — Windows  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Windows।** Windows একটি operating system; Internet-এ তথ্য খোঁজার website নয়।

   **আগে বেসিকটা বুঝি**

   **Search engine** হলো এমন একটি website, যেখানে আপনি কিছু শব্দ লিখলে সে Internet থেকে মিল থাকা page-এর তালিকা দেখায়। কাজটা সে তিন ধাপে করে:

   ![Search engine-এর তিন ধাপ: Crawling, Indexing, Ranking](images/computer-fundamental-search-engine-steps-0089.svg)
   *বাম থেকে ডানে দেখুন: আগে page জোগাড়, তারপর সাজানো, শেষে আপনাকে দেখানো।*

   - **Crawling:** crawler (বা spider) নামের program নিজে নিজে এক page থেকে আরেক page-এ ঘুরে তথ্য আনে।
   - **Indexing:** সেই তথ্য একটি বিশাল তালিকায় (index) জমা থাকে, অনেকটা বইয়ের শেষের নির্ঘণ্টের মতো।
   - **Ranking:** আপনার লেখা শব্দের সঙ্গে সবচেয়ে মানানসই page আগে দেখায়।

   **Operating system** একদম আলাদা জিনিস। এটি computer-এর hardware চালায় আর অন্য program চলার জায়গা করে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**not** a search engine" আছে, তাই দলছুটটিকে খুঁজছি।
   - ধাপ ২: Google, Yahoo, Bing তিনটিতেই শব্দ লিখে web page খোঁজা যায়।
   - ধাপ ৩: Windows হলো Microsoft-এর operating system। Windows-এ browser খুলে আপনি Google-এ যান, কিন্তু Windows নিজে web-এর page crawl করে না। তাই উত্তর Windows।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Google পৃথিবীর সবচেয়ে বেশি ব্যবহৃত search engine।
   - (c) Yahoo একটি web portal (এক জায়গায় news, mail, search), যার নিজের search সেবা আছে।
   - (d) Bing হলো Microsoft-এর search engine, চালু হয় 2009 সালে। Windows আর Bing একই কোম্পানির, কিন্তু কাজ আলাদা।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | উদাহরণ |
   |---|---|
   | Search engine | Google, Bing, Yahoo, DuckDuckGo, Baidu (চীন), Yandex (রাশিয়া) |
   | Web browser | Chrome, Firefox, Edge, Safari, Opera |
   | Operating system | Windows, Linux, macOS, Android, iOS |

   - প্রথম search engine: Archie (1990)।
   - Google Search একটি search engine, কিন্তু Google Chrome একটি browser।

   </blockquote>
   </details>

15. **Which is not a programming language below?** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. Perl  
   b. Cobra  
   c. Joule  
   d. Tesla

   answer: d — Tesla  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Tesla।** Perl, Cobra আর Joule তিনটিই programming language, কিন্তু Tesla নামে পরিচিত কোনো programming language নেই।

   **আগে বেসিকটা বুঝি**

   **Programming language** হলো এমন ভাষা, যা দিয়ে মানুষ computer-কে কী করতে হবে তা লিখে জানায়। এসব ভাষার নাম অনেক সময় অদ্ভুত হয়: সাপের নামে (Cobra), বিজ্ঞানের একক-এর নামে (Joule), এমনকি মানুষের নামেও (Ada, Pascal)। প্রশ্নটি এই নামের ধোঁকা দিয়েই বানানো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Joule আর Tesla দুটোই পদার্থবিজ্ঞানের একক। Joule শক্তির একক, Tesla চৌম্বক ক্ষেত্রের (magnetic flux density) একক। তাই শুধু "এটা তো একক" ভেবে উত্তর দিলে আটকে যাবেন।
   - ধাপ ২: Joule নামে সত্যিই একটি programming language আছে।
   - ধাপ ৩: Tesla নামটি আমরা চিনি একক হিসেবে, বিজ্ঞানী Nikola Tesla-র নামে, আর বৈদ্যুতিক গাড়ির কোম্পানি হিসেবে। তাই উত্তর Tesla।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Perl বানিয়েছেন Larry Wall, 1987 সালে। Text থেকে তথ্য খোঁজা ও বদলানোর কাজে এটি বিখ্যাত।
   - (b) Cobra একটি object-oriented language, বানিয়েছেন Charles (Chuck) Esterbrook। এটি Microsoft-এর .NET-এ চলে। এখন আর উন্নয়ন হয় না।
   - (c) Joule একটি dataflow language, মানে data এলে কাজ শুরু হয়। অনেক computer মিলে চালানো (distributed) program বানানোর জন্য এটি তৈরি।

   **পরীক্ষার জন্য মনে রাখুন**

   | Language | কীসের জন্য পরিচিত |
   |---|---|
   | FORTRAN | বিজ্ঞান ও গাণিতিক হিসাব |
   | COBOL | ব্যবসার data processing |
   | LISP | AI, list নিয়ে কাজ |
   | Prolog | logic programming, AI |
   | Perl | text processing |
   | Ada | US Department of Defense-এর জন্য তৈরি |

   - অপশনে অচেনা নাম দেখলেই বাদ দেবেন না; আগে দেখুন কোন নামটি নিশ্চিতভাবে অন্য কিছুর নাম।

   </blockquote>
   </details>

16. **Which of the following is not standard compiler of C programming language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 965]*  
   a) Microsoft Visual C/C++ Compiler  
   b) GNU GCC Compiler  
   c) CodeBlocks C Compiler  
   d) Borland C Compiler

   answer: c — CodeBlocks C Compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) CodeBlocks C Compiler।** Code::Blocks আসলে একটি IDE; code অনুবাদের কাজটা সে অন্য compiler দিয়ে করায়।

   **আগে বেসিকটা বুঝি**

   দুটি জিনিস আলাদা করে চিনুন:

   - **Compiler:** যে program আপনার লেখা C code-কে machine code-এ (CPU যে ভাষা বোঝে) অনুবাদ করে।
   - **IDE** (Integrated Development Environment): যে software-এ code লেখার জায়গা, "Build" button, ভুল খোঁজার debugger সব এক জানালায় সাজানো থাকে।

   ধরুন, IDE হলো রান্নাঘর আর compiler হলো চুলা। রান্নাঘর সুন্দর হতে পারে, কিন্তু রান্না হয় চুলাতেই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: চারটি নামের কোনটি নিজে অনুবাদ করে, সেটা দেখি। Microsoft Visual C/C++, GCC আর Borland C, এই তিনটি নিজেই compiler।
   - ধাপ ২: Code::Blocks একটি free, open-source IDE। এটি GCC (MinGW), Clang, Microsoft Visual C++, Borland C++ সহ অনেক compiler-এর সঙ্গে কাজ করতে পারে।
   - ধাপ ৩: Code::Blocks-এ Build চাপলে সে ওই বাইরের compiler-কে ডাকে। Windows-এ MinGW (GCC) সহ এর একটি installer পাওয়া যায় বলে অনেকে Code::Blocks-কেই compiler ভাবেন। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Microsoft Visual C/C++ Compiler (MSVC) Microsoft-এর নিজের compiler; Visual Studio IDE এটি ব্যবহার করে।
   - (b) GCC মানে GNU Compiler Collection; Linux-এ সবচেয়ে পরিচিত compiler।
   - (d) Borland C Compiler Borland কোম্পানির compiler; Turbo C-ও তাদেরই।

   **পরীক্ষার জন্য মনে রাখুন**

   | IDE বা editor | Compiler |
   |---|---|
   | Code::Blocks | GCC |
   | Dev-C++ | Clang |
   | Visual Studio | MSVC |
   | Eclipse | Borland C++ |

   - MinGW = Minimalist GNU for Windows, অর্থাৎ Windows-এ চালানোর মতো GCC।
   - Turbo C-তে IDE আর compiler একসঙ্গে ছিল, তাই এটি দুই দলেই আসতে পারে।

   </blockquote>
   </details>

17. **All programming languages require users to follow certain rules of ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 162 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001], [Combined Bank Officer (IT) 2020 NPU PreliAna 964]*  
   A) style  
   B) syntax  
   C) grammar  
   D) procedures

   answer: B — syntax  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) syntax।** Programming language-এ code লেখার বাঁধাধরা নিয়মের নামই syntax, আর এই নিয়ম সবাইকে মানতে হয়।

   **আগে বেসিকটা বুঝি**

   বাংলায় "আমি ভাত খাই" ঠিক, কিন্তু "খাই আমি ভাত।আমি" এলোমেলো। Programming language-এও কোন চিহ্ন কোথায় বসবে, কোন শব্দ কীভাবে লেখা হবে তার নিয়ম আছে। এই লেখার নিয়মগুলোকে বলে **syntax**।

   মানুষ ভাঙা বাক্যও বুঝে নেয়, computer নেয় না। নিয়ম ভাঙলে **compiler** (যে program code অনুবাদ করে) থেমে গিয়ে **syntax error** দেখায়।

   **এবার প্রশ্নটা সমাধান করি**

   C-এর একটি নিয়ম: প্রতিটি statement-এর শেষে `;` দিতে হবে।

   ```c
   int x = 5     /* ভুল: ; নেই, syntax error */
   int y = 5;    /* ঠিক */
   ```

   - ধাপ ১: প্রশ্নে বলা হয়েছে "certain **rules** of ____", যা সব programming language-এ মানতেই হয়।
   - ধাপ ২: যে নিয়ম না মানলে program অনুবাদই হয় না, সেটি syntax। তাই উত্তর (B)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) style মানে সুন্দর করে লেখার অভ্যাস, যেমন indentation বা ভালো নাম দেওয়া। না মানলেও C program চলে।
   - (C) grammar মানুষের ভাষার নিয়ম বোঝাতে বলা হয়। Syntax-কে "programming language-এর grammar" বলে বোঝানো হয় ঠিকই, কিন্তু নিয়মগুলোর প্রচলিত নাম syntax। এই অপশনেই সবচেয়ে বেশি ভুল হয়।
   - (D) procedures মানে কোনো কাজ করার ধাপ, ভাষা লেখার নিয়ম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ভুলের ধরন | কখন ধরা পড়ে | উদাহরণ |
   |---|---|---|
   | Syntax error | compile করার সময় | `;` বাদ পড়া |
   | Run-time error | program চলার সময় | 0 দিয়ে ভাগ |
   | Logical error | compiler ধরে না, ফল ভুল আসে | `+`-এর জায়গায় `-` |

   - **Syntax** = কীভাবে লিখতে হবে। **Semantics** = লেখাটার মানে কী।
   - Compiler-এর যে ধাপ syntax পরীক্ষা করে, তার নাম syntax analysis বা parsing।

   </blockquote>
   </details>

18. **A ________ translate file of program source code into machine language.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001]*  
   A) Cluster  
   B) Datagram  
   C) Decoding  
   D) Compiler

   answer: D — Compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Compiler।** Source code-কে machine language-এ অনুবাদ করাই compiler-এর কাজ।

   **আগে বেসিকটা বুঝি**

   - **Source code:** মানুষ C বা C++-এর মতো ভাষায় যে program লেখে, যেমন `hello.c`।
   - **Machine language:** শুধু 0 আর 1 দিয়ে লেখা নির্দেশ। CPU কেবল এটাই বোঝে।

   দুজন ভিন্ন ভাষার মানুষের মাঝে যেমন অনুবাদক লাগে, এখানেও তেমন একজন লাগে। এই অনুবাদক program-গুলোকে বলে **translator**। Translator তিন রকম: compiler, interpreter আর assembler।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে তিনটি সূত্র আছে: "translate", "source code" আর "machine language"। অর্থাৎ একটি translator-এর নাম চাই।
   - ধাপ ২: Compiler পুরো source file পড়ে, ভুল আছে কি না দেখে, তারপর machine language-এর একটি file (object file) বানায়।
   - ধাপ ৩: অপশনে translator একটিই, Compiler।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Cluster মানে একসঙ্গে কাজ করা অনেকগুলো computer-এর দল। Disk-এ পাশাপাশি কয়েকটি sector-এর দলকেও cluster বলে।
   - (B) Datagram হলো network দিয়ে পাঠানো data-র একটি স্বাধীন প্যাকেট, যেমন UDP-তে।
   - (C) Decoding মানে সংকেত ভেঙে তার আসল অর্থ বের করা। এটি একটি কাজের নাম, source file অনুবাদ করা কোনো program-এর নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Translator | কী অনুবাদ করে | কীভাবে |
   |---|---|---|
   | Compiler | high-level language | পুরো program একবারে, আলাদা output file বানায় |
   | Interpreter | high-level language | এক এক করে statement পড়ে সঙ্গে সঙ্গে চালায় |
   | Assembler | assembly language | machine code বানায় |

   - C program-এর পথ: preprocessor, compiler, assembler, linker, loader।
   - **Linker** কয়েকটি object file ও library জুড়ে একটি চালানোর মতো file বানায়। **Loader** সেটি memory-তে তোলে।

   </blockquote>
   </details>

19. **Object code is the ________ language file that tells the CPU what to do.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 163 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001]*  
   A) programming  
   B) binary  
   C) machine  
   D) natural

   answer: C — machine  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) machine।** Compiler অনুবাদ করার পর CPU-র ভাষায় লেখা যে file বানায়, সেটিই object code, আর CPU-র ভাষার নাম machine language।

   **আগে বেসিকটা বুঝি**

   আপনি C-তে program লিখলেন। সেটি **source code**, মানুষ পড়তে পারে, কিন্তু CPU পারে না। তাই **compiler** এটিকে অনুবাদ করে। অনুবাদের ফলটাই **object code**।

   ![hello.c থেকে compiler দিয়ে hello.o, তারপর linker দিয়ে hello.exe](images/computer-fundamental-source-to-executable-0094.svg)
   *মাঝের সবুজ ঘরটি দেখুন: object code লেখা থাকে machine language-এ।*

   Object file সাধারণত একা চলে না। আপনার program হয়তো `printf` ব্যবহার করেছে, যার code অন্য library-তে আছে। **Linker** সব অংশ জুড়ে শেষ **executable** file বানায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের সূত্র "tells the CPU what to do"। CPU শুধু machine language বোঝে।
   - ধাপ ২: তাই CPU-কে নির্দেশ দেওয়া file-টি "**machine** language file"। উত্তর (C)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) programming language-এ লেখা হয় source code, object code নয়।
   - (B) binary: object code 0 আর 1 দিয়েই লেখা, তাই অপশনটি কাছাকাছি। কিন্তু "binary" বলে কীভাবে লেখা হয়েছে; ভাষাটির বইয়ের নাম machine language।
   - (D) natural language মানে মানুষের ভাষা, যেমন বাংলা বা English।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | মানে | File |
   |---|---|---|
   | Source code | মানুষের লেখা program | `.c` |
   | Object code | compiler-এর output, machine language | `.o`, `.obj` |
   | Executable | link করা, চালানোর জন্য তৈরি | `.exe`, `a.out` |
   | Bytecode | virtual machine-এর জন্য মাঝামাঝি code | Java-র `.class` |

   - একই source code ভিন্ন CPU-র জন্য আবার compile করা যায়, কিন্তু object code নির্দিষ্ট CPU-র জন্যই হয়।

   </blockquote>
   </details>

20. **Which one is the text based web browser?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1005]*  
   a) Chrome  
   b) Lynx  
   c) Safari  
   d) Microsoft Edge

   answer: b — Lynx  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Lynx।** Lynx web page-এর শুধু লেখাগুলো দেখায়, ছবি দেখায় না; তাই এটি text based browser।

   **আগে বেসিকটা বুঝি**

   **Web browser** হলো web page এনে দেখানোর software। দেখানোর ধরন অনুযায়ী browser দুই রকম:

   - **Graphical browser:** ছবি, রং, video সব দেখায়, mouse দিয়ে click করা যায়।
   - **Text based browser:** কালো পর্দার terminal-এ শুধু লেখা দেখায়। চলাফেরা করতে হয় keyboard দিয়ে।

   **মনে রাখার সহজ উপায়**

   - Chrome, Safari আর Edge আমরা রোজ ছবি-video সহ দেখি। তাই বাদ দিলেই থাকে Lynx।
   - Lynx-এর শুরু 1992 সালে, University of Kansas-এ। তখন ছবিওয়ালা web প্রায় ছিলই না। আজও এর উন্নয়ন চলছে; এখনো চালু থাকা browser-এর মধ্যে এটি সবচেয়ে পুরোনো।
   - Lynx JavaScript চালায় না, নিজে ছবি বা video-ও দেখায় না। তবু এটি কাজে লাগে: দৃষ্টিপ্রতিবন্ধীরা screen reader দিয়ে লেখা শুনতে পারেন, আর web designer দেখতে পারেন search engine তাঁর page কেমন দেখে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Chrome হলো Google-এর graphical browser।
   - (c) Safari হলো Apple-এর graphical browser।
   - (d) Microsoft Edge হলো Microsoft-এর graphical browser; Internet Explorer-এর জায়গা নিয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Text based | Graphical |
   |---|---|
   | Lynx, Links, ELinks, w3m | Chrome, Firefox, Safari, Edge, Opera |

   - প্রথম web browser: WorldWideWeb, Tim Berners-Lee, 1990।
   - প্রথম জনপ্রিয় graphical browser: Mosaic (1993), বানায় NCSA।

   </blockquote>
   </details>

21. **Which of the following language does not need any translation?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 159 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 24], [Combined Bank Officer (IT) 2020 NPU PreliAna 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999]*  
   A) Machine language  
   B) 4GL  
   C) 3GL  
   D) Assembly language

   answer: A — Machine language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Machine language।** এটি CPU-র নিজের ভাষা, তাই CPU সরাসরি চালাতে পারে; অনুবাদ লাগে না।

   **আগে বেসিকটা বুঝি**

   CPU কেবল 0 আর 1 দিয়ে লেখা নির্দেশ বোঝে। এই নির্দেশের ভাষাই **machine language**। মানুষের জন্য 0 আর 1 লেখা খুব কষ্টের, তাই ধীরে ধীরে সহজ ভাষা এসেছে। এগুলোকে "generation" (GL) দিয়ে গোনা হয়:

   | Generation | ভাষা | দেখতে কেমন | অনুবাদ করে |
   |---|---|---|---|
   | 1GL | Machine | `10110000 01100001` | কেউ না, লাগে না |
   | 2GL | Assembly | `MOV AL, 61h` | assembler |
   | 3GL | C, Java, FORTRAN | `total = a + b;` | compiler বা interpreter |
   | 4GL | SQL | `SELECT name FROM student;` | নিজস্ব translator |

   প্রথম দুই সারির উদাহরণ দুটি একই নির্দেশ, শুধু দুই ভাষায় লেখা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নটি আসলে জিজ্ঞেস করছে, কোন ভাষা CPU নিজেই বোঝে।
   - ধাপ ২: CPU বোঝে শুধু machine language। বাকি সব ভাষাকে শেষ পর্যন্ত এই ভাষায় আসতে হয়। তাই উত্তর (A)।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 4GL (যেমন SQL) মানুষের ভাষার খুব কাছাকাছি, তাই CPU থেকে অনেক দূরে। অনুবাদ লাগেই।
   - (C) 3GL (যেমন C, Java) চালাতে compiler বা interpreter লাগে।
   - (D) Assembly language machine language-এর খুব কাছে, তবু `MOV`, `ADD`-এর মতো শব্দ CPU চেনে না। Assembler লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Low-level language = machine + assembly। High-level = 3GL ও তার উপরে।
   - Machine language **machine dependent**: এক ধরনের CPU-র code অন্য ধরনের CPU-তে চলে না।
   - Prolog-কে 5GL-এর উদাহরণ ধরা হয়।
   - তিনটি translator: assembler, compiler, interpreter।

   </blockquote>
   </details>

22. **The only language understood by a digital computer is called ________** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 215 (ET: AUST)]*  
   A) Assembly Language  
   B) High level language  
   C) Machine language  
   D) None of these

   answer: C — Machine language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Machine language।** Digital computer শুধু 0 আর 1 দিয়ে লেখা নির্দেশ বোঝে, আর সেই ভাষার নাম machine language।

   **আগে বেসিকটা বুঝি**

   Digital computer-এর ভেতরে আছে অসংখ্য ছোট ছোট electronic switch। একটি switch-এর দুটি অবস্থা: ON বা OFF। ON-কে লিখি 1, OFF-কে 0। তাই computer-এর কাছে পাঠানো সবকিছু, লেখা, ছবি বা নির্দেশ, শেষ পর্যন্ত 0 আর 1 হতে হয়।

   CPU-র মধ্যে আগে থেকেই ঠিক করা থাকে, 0-1-এর কোন সাজের মানে "যোগ করো", কোনটির মানে "মান সরাও"। এই নির্দেশগুলোর পুরো তালিকাকে বলে **instruction set**। এই সাজগুলো দিয়ে লেখা program-ই machine language program।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**only** language understood" আছে, মানে অনুবাদ ছাড়াই যা বোঝে।
   - ধাপ ২: Assembly বা high-level language-এর program আগে machine language-এ অনুবাদ হয়, তারপর চলে। অর্থাৎ computer ওগুলো নিজে বোঝে না।
   - ধাপ ৩: একমাত্র বাকি থাকে machine language।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Assembly Language-এ `ADD`, `SUB`-এর মতো ছোট শব্দ (mnemonic) থাকে। Assembler এগুলোকে 0-1 বানায়।
   - (B) High level language মানুষের জন্য সহজ (C, Java, Python), কিন্তু compiler বা interpreter লাগে।
   - (D) None of these হবে না, কারণ সঠিক উত্তর (C)-তেই আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Machine language = first generation language (1GL)।
   - সুবিধা: সরাসরি চলে, অনুবাদের সময় লাগে না। অসুবিধা: লেখা, পড়া ও ভুল খোঁজা খুব কঠিন।
   - Intel CPU-র machine code ARM CPU-তে চলে না, তাই একে machine dependent বলে।
   - 1 bit = একটি 0 বা 1; 4 bit = 1 nibble; 8 bit = 1 byte।

   </blockquote>
   </details>

23. **Consist of Instructions that control the computers ________.** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. Programs  
   B. List  
   C. Keyboard  
   D. File

   answer: A — Programs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Programs।** Computer-কে কী করতে হবে, তার নির্দেশগুলো দিয়েই program তৈরি হয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের বাক্যটি ভাঙাভাবে ছাপা হয়েছে। আসলে বলতে চেয়েছে: "____ consist of instructions that control the computer", মানে কোন জিনিসটি computer নিয়ন্ত্রণ করা নির্দেশ দিয়ে গঠিত?

   - **Instruction:** computer-কে দেওয়া একটি ছোট নির্দেশ, যেমন "এই দুটি সংখ্যা যোগ করো"।
   - **Program:** কোনো কাজ শেষ করার জন্য পরপর সাজানো অনেকগুলো instruction।

   রান্নার রেসিপির কথা ভাবুন। "পেঁয়াজ কাটুন" একটি instruction, আর পুরো রেসিপি হলো program।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Computer নিজে থেকে কিছু করে না। Program চালালে CPU তার instruction একটার পর একটা পালন করে।
   - ধাপ ২: তাই instruction দিয়ে গঠিত আর computer-কে নিয়ন্ত্রণ করে, দুটি শর্তই মেলে Programs-এর সঙ্গে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) List শুধু কিছু জিনিসের তালিকা। বাজারের list computer চালায় না।
   - (C) Keyboard একটি input device, অর্থাৎ hardware; হাতে ধরা যায় এমন যন্ত্র।
   - (D) File হলো disk-এ নাম দিয়ে জমা রাখা data। File-এর ভেতরে program থাকতে পারে, আবার শুধু ছবি বা গানও থাকতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   | শব্দ | মানে |
   |---|---|
   | Instruction | একটি নির্দেশ |
   | Program | একটি কাজের জন্য সাজানো instruction-এর দল |
   | Software | program, সঙ্গে তার data ও documentation |
   | Algorithm | code লেখার আগে সমাধানের ধাপগুলো |
   | Hardware | computer-এর যে অংশ ছোঁয়া যায় |

   - CPU প্রতিটি instruction চালায় এই চক্রে: **fetch** (আনা), **decode** (বোঝা), **execute** (করা)।

   </blockquote>
   </details>

24. **Which type of Software can translate scanned text into text that one can edit?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. OCS  
   B. ORC  
   C. OCR  
   D. ORS

   answer: C — OCR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) OCR।** OCR software ছবির ভেতরের অক্ষর চিনে সেগুলোকে এমন text বানায়, যা আপনি edit করতে পারেন।

   **আগে বেসিকটা বুঝি**

   কাগজ scan করলে computer পায় একটি **ছবি**, মানে রঙের ছোট ছোট বিন্দু (pixel)। আপনি চোখে "Hello" পড়তে পারেন, কিন্তু computer-এর কাছে ওটা শুধু কালো-সাদা দাগ। তাই scan করা page-এ কোনো শব্দ মুছতে বা খুঁজতে পারবেন না।

   **OCR**-এর পুরো নাম **Optical Character Recognition**: optical = আলো দিয়ে দেখা, character = অক্ষর, recognition = চেনা।

   ![Scan করা ছবি থেকে OCR software দিয়ে edit করা যায় এমন text](images/computer-fundamental-ocr-picture-to-text-0099.svg)
   *বামে শুধু ছবি, ডানে cursor সহ সত্যিকারের text।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: OCR প্রথমে ছবিটিকে সাদা-কালো করে। কালো অংশ অক্ষর, সাদা অংশ পেছনের কাগজ।
   - ধাপ ২: প্রতিটি কালো আকৃতি চেনা অক্ষরের আকৃতির সঙ্গে মিলিয়ে দেখে।
   - ধাপ ৩: মিল পাওয়া অক্ষরগুলো পরপর বসিয়ে text বানায়। প্রশ্নে ঠিক এই কাজটাই চাওয়া হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) OCS, (B) ORC আর (D) ORS আসলে OCR-এর অক্ষর এদিক-ওদিক করে বানানো ফাঁদ। এগুলো লেখা চেনার কোনো প্রযুক্তির নাম নয়। পুরো নাম মনে থাকলে অক্ষরের ক্রম ভুল হবে না: **O**ptical, **C**haracter, **R**ecognition।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রযুক্তি | কী পড়ে | কোথায় লাগে |
   |---|---|---|
   | OCR | ছাপা অক্ষর | scan করা কাগজ থেকে text |
   | ICR | হাতের লেখা | হাতে পূরণ করা form |
   | OMR | ভরাট করা গোল দাগ | MCQ-এর উত্তরপত্র |
   | MICR | চৌম্বক কালির অক্ষর | bank-এর cheque |

   - OMR-এ M = Mark, MICR-এ M = Magnetic। এই দুটি পরীক্ষায় সবচেয়ে বেশি গুলিয়ে যায়।

   </blockquote>
   </details>

25. **To remove a program from your computer you can it,** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. remove  
   B. delete  
   C. store  
   D. uninstall

   answer: D — uninstall  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) uninstall।** Computer থেকে কোনো program ঠিকভাবে সরানোর কাজটির নাম uninstall।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি ছাপায় এলোমেলো হয়েছে। আসল কথা: "To remove a program from your computer you can ____ it"।

   একটি program **install** করলে শুধু একটি file আসে না। কয়েক রকম জিনিস বসে:

   - `Program Files`-এর মতো folder-এ program-এর file
   - desktop ও Start menu-তে shortcut
   - Windows-এর **registry**-তে কিছু তথ্য (registry হলো Windows-এর settings জমা রাখার জায়গা)

   **Uninstall** মানে এই install-এর উল্টো কাজ: এক জায়গা থেকে নির্দেশ দিয়ে এসব নিয়মমতো সরানো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সরাতে চাই একটি **program**, সাধারণ file নয়।
   - ধাপ ২: শুধু folder মুছলে shortcut, registry-র তথ্য ইত্যাদি থেকে যায়।
   - ধাপ ৩: তাই Windows-এ Settings, তারপর Apps, তারপর Installed apps-এ গিয়ে **Uninstall** চাপতে হয়। উত্তর (D)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) remove শব্দটির মানে "সরানো" ঠিকই, কিন্তু প্রশ্নেই এটি বলা আছে; computer-এর ভাষায় কাজটির নির্দিষ্ট নাম uninstall।
   - (B) delete ব্যবহার হয় file বা folder মুছতে। Program-এর folder delete করলে বাকি অংশগুলো থেকে যায়।
   - (C) store মানে জমা রাখা, একেবারে উল্টো।

   **পরীক্ষার জন্য মনে রাখুন**

   | শব্দ | মানে |
   |---|---|
   | Install | program বসিয়ে চালানোর উপযোগী করা |
   | Uninstall | বসানো program সরানো |
   | Update | program-এর ভুল ঠিক করা বা ছোট উন্নতি |
   | Upgrade | নতুন বড় version-এ যাওয়া |

   - Windows-এ `Delete` চাপলে file Recycle Bin-এ যায়, `Shift + Delete` চাপলে Recycle Bin-এ না গিয়ে সরাসরি মুছে যায়।

   </blockquote>
   </details>

26. **সর্বাধিক ব্যবহৃত Operating system কোনটি?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. Linux  
   B. Windows  
   C. MAC OS  
   D. Unix

   answer: B — Windows  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Windows।** Desktop ও laptop computer-এ Microsoft Windows-ই সবচেয়ে বেশি চলে, আর অপশনগুলোর মধ্যেও এটিই সবার উপরে।

   **আগে বেসিকটা বুঝি**

   **Operating system (OS)** হলো computer-এর প্রধান software। এটি CPU, memory, disk সামলায় আর অন্য সব program-কে চলার সুযোগ দেয়। Computer চালু করলেই যে পর্দাটি আসে, সেটি OS-এরই দেওয়া।

   কোন OS কত ব্যবহার হয়, তার হিসাব রাখে StatCounter-এর মতো প্রতিষ্ঠান। November 2026-এ desktop computer-এর হিসাব:

   | OS | Desktop-এ ভাগ (প্রায়) |
   |---|---|
   | Windows | 76% |
   | Apple-এর Mac OS (সব version) | 16% |
   | Linux | 6% |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশনের চারটিই desktop বা server-এর OS, তাই desktop-এর হিসাবই প্রাসঙ্গিক।
   - ধাপ ২: প্রতি 4টি desktop-এর প্রায় 3টিতেই Windows। তাই উত্তর (B)।
   - ধাপ ৩: একটি কথা জেনে রাখুন। Mobile phone-সহ সব যন্ত্র ধরলে এক নম্বরে **Android** (প্রায় 45%), Windows দ্বিতীয় (প্রায় 28%)। এখানে Android অপশনে নেই, তাই উত্তর বদলায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Linux server আর supercomputer-এ খুব জনপ্রিয়, কিন্তু সাধারণ desktop-এ কম।
   - (C) MAC OS শুধু Apple-এর Mac computer-এর জন্য, তাই ব্যবহারকারী কম।
   - (D) Unix পুরোনো multi-user OS, মূলত বড় server-এ চলত।

   **পরীক্ষার জন্য মনে রাখুন**

   - Desktop-এ সবচেয়ে বেশি: Windows। Mobile-এ এবং সব মিলিয়ে সবচেয়ে বেশি: Android।
   - Windows বানায় Microsoft, macOS ও iOS বানায় Apple, Android বানায় Google।
   - Linux-এর kernel (OS-এর মূল অংশ) বানান Linus Torvalds, 1991 সালে; এটি open source।
   - Android-ও Linux kernel-এর উপর তৈরি।

   </blockquote>
   </details>

27. **Which one is a Web Browser?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 217 (ET: N/A)]*  
   A) Google Chorme  
   B) Mozila Firefox  
   C) Internet Explorer  
   D) All

   answer: D — All  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) All।** Google Chrome, Mozilla Firefox আর Internet Explorer তিনটিই web browser।

   **আগে বেসিকটা বুঝি**

   **Web browser** হলো সেই software, যেটি খুলে আপনি website দেখেন। আপনি ঠিকানা লিখলে browser ওই website-এর server থেকে page চেয়ে আনে (HTTP বা HTTPS নিয়মে), তারপর লেখা-ছবি সাজিয়ে পর্দায় দেখায়।

   (অপশনে "Chorme" আর "Mozila" ছাপার ভুল; আসল বানান Chrome আর Mozilla।)

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: (A) Chrome কি browser? হ্যাঁ, Google-এর।
   - ধাপ ২: (B) Firefox কি browser? হ্যাঁ, Mozilla-র।
   - ধাপ ৩: (C) Internet Explorer কি browser? হ্যাঁ, Microsoft-এর পুরোনো browser। এখন অবসরে গেলেও এটি browser-ই ছিল।
   - ধাপ ৪: তিনটিই ঠিক, তাই উত্তর "All"।

   **বাকি অপশনগুলো কেন ভুল**

   - (A), (B) আর (C) প্রতিটি আলাদাভাবে সত্যি, কিন্তু একটি বাছলে বাকি দুটি বাদ পড়ে। "All" থাকলে তাই প্রথম ঠিক অপশনেই থেমে যাবেন না, সবগুলো দেখুন।

   **পরীক্ষার জন্য মনে রাখুন**

   | Browser | কে বানিয়েছে | কবে |
   |---|---|---|
   | WorldWideWeb (প্রথম browser) | Tim Berners-Lee | 1990 |
   | Mosaic | NCSA | 1993 |
   | Netscape Navigator | Netscape | 1994 |
   | Internet Explorer | Microsoft | 1995 |
   | Safari | Apple | 2003 |
   | Firefox 1.0 | Mozilla | 2004 |
   | Chrome | Google | 2008 |
   | Edge | Microsoft | 2015 |

   - Internet Explorer অবসরে যায় 15 June 2022-এ; তার জায়গায় এখন Microsoft Edge।
   - Google **Search** হলো search engine, Google **Chrome** হলো browser।

   </blockquote>
   </details>

28. **Which one is used to close running document?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 218 (ET: N/A)]*  
   A) ctrl+W  
   B) ctrl+S  
   C) ctrl+A  
   D) None

   answer: A — ctrl+W  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) ctrl+W।** MS Word-এ `Ctrl+W` চাপলে খোলা document-টি বন্ধ হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   **Keyboard shortcut** মানে mouse দিয়ে menu না খুঁজে কয়েকটি key একসঙ্গে চেপে কাজ করা। `Ctrl+W` মানে `Ctrl` চেপে ধরে `W` চাপা।

   প্রশ্নের "close running document" মানে যে document-এ এখন কাজ করছেন, শুধু সেটি বন্ধ করা; computer বা পুরো Word বন্ধ করা নয়।

   **মনে রাখার সহজ উপায়**

   - `W`-কে ভাবুন **W**indow: সামনের window-টি বন্ধ।
   - একই shortcut Chrome, Firefox, Edge-এ চাপলে সামনের tab বন্ধ হয়। একবার শিখলে সব জায়গায় কাজে লাগে।
   - লেখা save করা না থাকলে Word বন্ধ করার আগে জিজ্ঞেস করে, save করবেন কি না।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) ctrl+S document save করে (S = Save), খোলাই থাকে।
   - (C) ctrl+A সবকিছু একসঙ্গে select করে (A = All)।
   - (D) None হবে না, কারণ `Ctrl+W` ঠিক এই কাজটাই করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Shortcut | কাজ |
   |---|---|
   | `Ctrl+N` / `Ctrl+O` | নতুন document / পুরোনো document খোলা |
   | `Ctrl+S` / `F12` | save / Save As |
   | `Ctrl+P` | print |
   | `Ctrl+W` বা `Ctrl+F4` | শুধু document বন্ধ |
   | `Alt+F4` | পুরো program বন্ধ |
   | `Ctrl+Z` / `Ctrl+Y` | undo / redo |
   | `Ctrl+X` / `Ctrl+C` / `Ctrl+V` | cut / copy / paste |
   | `Ctrl+F` / `Ctrl+H` | খোঁজা / খুঁজে বদলানো |

   - `Ctrl+F4` আর `Alt+F4` গুলিয়ে ফেলবেন না: প্রথমটি document, দ্বিতীয়টি পুরো program বন্ধ করে।

   </blockquote>
   </details>

29. **Some program exists for computers use to help it manage it task and devices, which are called-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 191 (ET: N/A)]*  
   (a) Software  
   (b) Application software  
   (c) System software  
   (d) Firmware

   answer: c — System software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) System software।** যে program-গুলো computer-কে তার নিজের কাজ আর যন্ত্রপাতি সামলাতে সাহায্য করে, তাদের নাম system software।

   **আগে বেসিকটা বুঝি**

   **Software** মানে program। Software কার জন্য কাজ করে, তা দেখে দুই ভাগ করা হয়:

   - **System software:** computer-এর জন্য কাজ করে। Memory ভাগ করা, disk থেকে পড়া, printer চালানো এর দায়িত্ব।
   - **Application software:** আপনার জন্য কাজ করে, যেমন চিঠি লেখা বা গান শোনা।

   ![চারটি স্তর: User, Application software, System software, Hardware](images/computer-fundamental-software-layers-0104.svg)
   *সবুজ স্তরটি দেখুন: system software বসে hardware আর application-এর মাঝখানে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের সূত্র "manage its task and devices", মানে computer-এর নিজের কাজ ও device সামলানো।
   - ধাপ ২: ধরুন Word থেকে print দিলেন। Word সরাসরি printer চালায় না, **operating system**-কে বলে। সে আবার printer-এর **driver** দিয়ে কাজটা করায়। (Driver হলো একটি device-এর সঙ্গে কথা বলার ছোট program।)
   - ধাপ ৩: operating system আর driver দুটোই system software। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Software সব program-এর সাধারণ নাম। প্রশ্নে একটি বিশেষ ভাগের নাম চাওয়া হয়েছে।
   - (b) Application software user-এর কাজ করে, device সামলায় না।
   - (d) Firmware একটি যন্ত্রের chip-এর ভেতরে স্থায়ীভাবে রাখা program। এটি পুরো দলের নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | উদাহরণ |
   |---|---|
   | System software | Windows, Linux, device driver, compiler, utility (যেমন disk cleanup) |
   | Application software | MS Word, Excel, Photoshop, Chrome |
   | Firmware | BIOS / UEFI, router-এর ভেতরের program |

   - সবচেয়ে গুরুত্বপূর্ণ system software হলো operating system।

   </blockquote>
   </details>

30. **Baidu is one kind of -** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 191 (ET: N/A)]*  
   (a) Search Engine  
   (b) Book store  
   (c) Payment  
   (d) Operating

   answer: a — Search Engine  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Search Engine।** Baidu চীনের সবচেয়ে বেশি ব্যবহৃত search engine।

   **আগে বেসিকটা বুঝি**

   **Search engine** হলো এমন website, যেখানে কিছু শব্দ লিখলে সে web থেকে মিল থাকা page খুঁজে সাজিয়ে দেখায়। আমরা যেমন কিছু জানতে Google-এ লিখি, চীনের মানুষ তেমন লেখেন Baidu-তে।

   **মনে রাখার সহজ উপায়**

   - Baidu-কে ভাবুন "চীনের Google"।
   - Robin Li 1996 সালে **RankDex** নামে একটি search engine বানান। কোন page-এ কতগুলো website থেকে link এসেছে, তা গুনে এটি page সাজাত। এই অভিজ্ঞতা নিয়ে তিনি Eric Xu-কে সঙ্গে নিয়ে 2000 সালে Baidu শুরু করেন।
   - কয়েক বছরের মধ্যেই এটি চীনের এক নম্বর search engine হয়ে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Book store নয়। Online বইয়ের দোকান হিসেবে শুরু করেছিল Amazon।
   - (c) Payment সেবা নয়। চীনের পরিচিত payment app হলো Alipay আর WeChat Pay।
   - (d) "Operating" বলতে এখানে operating system বোঝানো হয়েছে, যেমন Windows বা Linux। Baidu তা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Search engine | পরিচয় |
   |---|---|
   | Google | USA, পৃথিবীতে সবচেয়ে বেশি ব্যবহৃত, 1998 |
   | Bing | Microsoft, 2009 |
   | Baidu | চীন, 2000 |
   | Yandex | রাশিয়া |
   | Naver | দক্ষিণ কোরিয়া |
   | Archie | প্রথম search engine, 1990 |

   </blockquote>
   </details>

31. **The process of laying out a document with text, graphics, headlines and photographs is involved in:** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 194 (ET: N/A)]*  
   (a) Deck Top Printing  
   (b) Desk Top Printing  
   (c) Desk Top Publishing  
   (d) Deck Top Publishing

   answer: c — Desk Top Publishing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Desk Top Publishing।** লেখা, ছবি ও শিরোনাম সাজিয়ে একটি পুরো page তৈরি করার কাজকে Desktop Publishing বা DTP বলে।

   **আগে বেসিকটা বুঝি**

   একটি খবরের কাগজ হাতে নিন। বড় শিরোনাম, কয়েকটি column-এ লেখা, পাশে ছবি। কোনটি কোথায় বসবে, সেটা ঠিক করাকে বলে **layout**।

   - **Desk top:** টেবিলে বসে সাধারণ computer দিয়েই।
   - **Publishing:** ছাপা বা প্রকাশের উপযোগী করে তৈরি করা।

   আগে এ কাজে দামি typesetting যন্ত্র আর অনেক লোক লাগত। DTP আসার পর একজন মানুষ এক computer-এই page সাজাতে পারেন।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল শব্দ "**laying out** a document", মানে page সাজানো।
   - ধাপ ২: "Deck Top" বলে কিছু নেই, তাই (a) ও (d) বাদ।
   - ধাপ ৩: বাকি থাকে Printing আর Publishing। সাজানোর কাজ publishing-এর অংশ; printing হলো শেষে কাগজে ছাপা। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Deck Top Printing: "Desk"-কে "Deck" লিখে বানানো ফাঁদ।
   - (b) Desk Top Printing: শুধু ছাপা বোঝায়, সাজানো নয়।
   - (d) Deck Top Publishing: এখানেও "Deck" ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Desktop publishing" কথাটি চালু করেন Aldus কোম্পানির Paul Brainerd।
   - Aldus PageMaker (1985) DTP-কে জনপ্রিয় করে, সঙ্গে ছিল Apple Macintosh আর LaserWriter printer।
   - DTP software: Adobe InDesign, QuarkXPress, PageMaker, Microsoft Publisher, Scribus (free)।
   - MS Word একটি word processor: মূল কাজ লেখা। DTP software-এর মূল কাজ page সাজানো।

   </blockquote>
   </details>

32. **Language compilers and interpreters does not translate statements correctly when they have____** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) transcription error  
   B) base errors  
   C) syntax error  
   D) logical error

   answer: C — syntax error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) syntax error।** লেখার নিয়ম ভাঙা statement compiler বা interpreter বুঝতেই পারে না, তাই অনুবাদও করতে পারে না।

   **আগে বেসিকটা বুঝি**

   - **Compiler** ও **interpreter:** যে program আপনার লেখা code-কে computer-এর বোঝার মতো করে অনুবাদ করে। Compiler পুরোটা একসঙ্গে, interpreter এক এক করে।
   - **Statement:** code-এর একটি পূর্ণ নির্দেশ, যেমন `x = 5;`।
   - **Syntax:** ভাষাটি লেখার নিয়ম, যেমন কোথায় `;` বসবে, bracket কীভাবে জোড়া হবে।

   **এবার প্রশ্নটা সমাধান করি**

   দুটি ভুল পাশাপাশি দেখুন। ধরুন আমরা দুটি সংখ্যার যোগফল চাই:

   ```c
   sum = a + b      /* ; নেই: syntax error, অনুবাদ থেমে যায় */
   sum = a - b;     /* নিয়ম ঠিক, হিসাব ভুল: logical error */
   ```

   - ধাপ ১: প্রথম লাইনে নিয়ম ভাঙা। Compiler থেমে error দেখায়, machine code তৈরি হয় না।
   - ধাপ ২: দ্বিতীয় লাইন অনুবাদ হয়, চলেও। শুধু ফল ভুল আসে, কারণ compiler জানে না আপনি যোগ চেয়েছিলেন।
   - ধাপ ৩: প্রশ্নে অনুবাদ ঠিকমতো না হওয়ার কথা আছে, তাই উত্তর syntax error।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) transcription error হলো দেখে লিখতে গিয়ে ভুল, যেমন ফোন নম্বরের একটি অঙ্ক ভুল তোলা।
   - (B) base errors নামে programming-এ কোনো পরিচিত ভুলের ধরন নেই।
   - (D) logical error-এ অনুবাদ ঠিকই হয়, শুধু ফল ভুল আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   | ভুল | কখন বোঝা যায় | উদাহরণ |
   |---|---|---|
   | Syntax error | অনুবাদের সময় | `;` বা bracket বাদ |
   | Linker error | file জোড়ার সময় | `main()`-এর জায়গায় `Main()` |
   | Run-time error | চলার সময় | 0 দিয়ে ভাগ |
   | Logical error | ফল মিলিয়ে দেখলে | ভুল সূত্র |

   - Program-এর ভুলকে বলে **bug**, ভুল খুঁজে ঠিক করাকে বলে **debugging**।
   - সবচেয়ে কঠিন ধরা logical error, কারণ কোনো error message আসে না।

   </blockquote>
   </details>

33. **Type of software which is designed for users to customize programs is-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 419]*  
   A) freeware  
   B) shareware  
   C) macros  
   D) none of these

   answer: D — none of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) none of these।** নিজের মতো করে program বদলানোর সুযোগ দেয় open source software, আর সেটি অপশনে নেই।

   **আগে বেসিকটা বুঝি**

   **Customize** মানে নিজের প্রয়োজনমতো বদলে নেওয়া। একটি program-কে সত্যিই বদলাতে হলে তার **source code** লাগে, মানে programmer-এর লেখা আসল code।

   কেক কিনলে খেতে পারেন, কিন্তু রেসিপি না পেলে স্বাদ বদলাতে পারেন না। Source code হলো সেই রেসিপি। যে software-এর সঙ্গে source code দেওয়া থাকে এবং সেটি বদলানোর অনুমতিও থাকে, তাকে বলে **open source software**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এটি বইয়ের একটি পরিচিত MCQ। মূল প্রশ্নে অপশন ছিল freeware, open source software, shareware ও macros, আর উত্তর open source software।
   - ধাপ ২: এই পরীক্ষায় "open source" অপশনটি রাখা হয়নি। বাকি তিনটির কোনোটি মেলে না।
   - ধাপ ৩: তাই উত্তর "none of these"।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) freeware বিনা পয়সায় ব্যবহার করা যায়, কিন্তু সাধারণত source code দেওয়া হয় না। Free মানেই বদলানো যায়, তা নয়।
   - (B) shareware কিছুদিন বা কিছু সুবিধা free, পরে কিনতে হয়। Source code থাকে না।
   - (C) macros হলো একটি program-এর ভেতরে জমা রাখা কিছু নির্দেশ, যেমন Excel-এ একই কাজ বারবার এক click-এ করা। এটি software-এর কোনো ধরন নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | দাম | Source code পাওয়া ও বদলানো যায়? |
   |---|---|---|
   | Open source | সাধারণত free | হ্যাঁ |
   | Freeware | free | না |
   | Shareware | আগে try, পরে কেনা | না |
   | Proprietary | সাধারণত কিনতে হয় | না |

   - Open source-এর উদাহরণ: Linux, Firefox, LibreOffice।

   </blockquote>
   </details>

34. **Which one of the following is not required in a game engine?** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 239 (ET: N/A)]*  
   A) rendering  
   B) audio  
   C) physics  
   D) closure

   answer: D — closure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) closure।** Closure programming language-এর একটি ধারণা; game engine-এর কোনো অংশ নয়।

   **আগে বেসিকটা বুঝি**

   প্রতিটি game-এ কিছু কাজ একই রকম: ছবি আঁকা, শব্দ বাজানো, বস্তু পড়ে যাওয়া বা ধাক্কা খাওয়া। এগুলো প্রতিবার নতুন করে না লিখে তৈরি অবস্থায় যে software-এ পাওয়া যায়, তাকে বলে **game engine**। Developer শুধু গল্প, চরিত্র আর নিয়ম যোগ করেন।

   ধরুন football game-এ আপনি বলে লাথি মারলেন:

   | যা ঘটল | Engine-এর কোন অংশ করল |
   |---|---|
   | বল আর মাঠ পর্দায় দেখা গেল | **rendering** |
   | বল বাঁকা পথে উড়ে মাটিতে পড়ে লাফাল | **physics** |
   | লাথির শব্দ শোনা গেল | **audio** |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: উপরের তিনটিই game engine-এর মূল অংশ।
   - ধাপ ২: **Closure** হলো এমন একটি function, যে তার জন্মের জায়গার variable-গুলো মনে রাখে। JavaScript-এ এটি খুব দেখা যায়। Code লেখার একটি কৌশল মাত্র।
   - ধাপ ৩: Closure ছাড়াও game engine বানানো যায়, তাই এটিই "not required"।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) rendering ছাড়া পর্দায় কিছুই দেখা যাবে না।
   - (B) audio game-এর শব্দ ও music চালায়।
   - (C) physics মাধ্যাকর্ষণ, ধাক্কা আর নড়াচড়ার হিসাব করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Game engine-এর অংশ: rendering, physics, audio, scripting, animation, AI, networking, memory management।
   - পরিচিত engine: Unity, Unreal Engine (Epic Games), Godot (open source), CryEngine।
   - Havok একটি পরিচিত physics engine।
   - Unity-তে code লেখা হয় C# দিয়ে, Unreal-এ C++ দিয়ে।

   </blockquote>
   </details>

35. **Source code is a(an) ________.** *[Combined Bank Senior Officer (IT) 2018 CMPCT 222 (ET: DU)]*  
   A) Program  
   B) List of commands  
   C) Source of variables  
   D) Algorithm

   answer: B — List of commands  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) List of commands।** Source code হলো programmer-এর হাতে লেখা নির্দেশের তালিকা, যেটি পরে অনুবাদ হয়ে চালানোর মতো program হয়।

   **আগে বেসিকটা বুঝি**

   এই ছোট C code-টি দেখুন:

   ```c
   int main() {
       int a = 5;
       printf("%d", a);
       return 0;
   }
   ```

   এটি সাধারণ লেখা (text), মানুষ পড়তে ও বদলাতে পারে। ভেতরে আছে পরপর কয়েকটি নির্দেশ: একটি মান রাখো, সেটি দেখাও, শেষ করো। এই লেখাটাই **source code**। CPU এটি সরাসরি বোঝে না; **compiler** অনুবাদ করলে তবেই চলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: বইয়ের MCQ-তে source code-এর সংজ্ঞা মোটামুটি এ রকম: commands-এর একটি লিখিত তালিকা, যা compile বা assemble করে চালানোর মতো program বানানো হয়।
   - ধাপ ২: অপশনের "List of commands" এই সংজ্ঞার সঙ্গে সরাসরি মেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Program: এটি কাছাকাছি, কারণ কথায় কথায় source code-কেও আমরা program বলি। কিন্তু সংজ্ঞা অনুযায়ী program হলো শেষের চালানোর মতো জিনিসটি, আর source code তার কাঁচা লেখা রূপ। এই প্রশ্নে দ্বিধা হলে সংজ্ঞার শব্দটি ধরুন।
   - (C) Source of variables: উপরের code-এ `a` একটি variable, কিন্তু সেটি code-এর ছোট একটি অংশ মাত্র। "Source" শব্দটি দিয়ে ফাঁদ বানানো।
   - (D) Algorithm হলো সমাধানের ধাপ, যা বাংলাতেও লেখা যায়। Programming language-এ লিখলে তবে তা source code।

   **পরীক্ষার জন্য মনে রাখুন**

   - পথটি: source code, compiler, **object code** (machine language), linker, executable file।
   - Source code মানুষ পড়ে, object code CPU-র জন্য।
   - Open source software-এ source code সবার জন্য খোলা থাকে।
   - C-এর source file `.c`, Java-র `.java`, Python-এর `.py`।

   </blockquote>
   </details>

36. **All of the following are considered gaming engine except-** *[Combined Bank Senior Officer (IT) 2018 CMPCT 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1030]*  
   A) Hex Editor  
   B) Unity  
   C) HTML 5  
   D) Adobe Flash

   answer: A — Hex Editor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Hex Editor।** Hex editor দিয়ে file-এর ভেতরের কাঁচা byte দেখা ও বদলানো হয়, game বানানো হয় না।

   **আগে বেসিকটা বুঝি**

   **Gaming engine** বা game engine হলো game বানানোর তৈরি ভিত্তি। ছবি আঁকা, শব্দ, নড়াচড়া এসব এতে আগে থেকেই থাকে।

   **Hex editor** বুঝতে মনে রাখুন, computer-এর সব file আসলে byte-এর সারি। Hex editor প্রতিটি byte-কে দুই অঙ্কের hexadecimal সংখ্যায় দেখায়। যেমন একটি file-এ "Hi" লেখা থাকলে দেখাবে:

   | অক্ষর | H | i |
   |---|---|---|
   | Hex মান | `48` | `69` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "All ... **except**" মানে দলছুটটি খুঁজতে হবে।
   - ধাপ ২: Unity, HTML 5 আর Adobe Flash দিয়ে game তৈরি হয়েছে এবং চলেছে।
   - ধাপ ৩: Hex editor-এ ছবি, শব্দ বা নড়াচড়ার কোনো ব্যবস্থাই নেই। এর কাজ নষ্ট file ঠিক করা বা program-এর কয়েকটি byte বদলানো। তাই উত্তর (A)।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Unity খুব জনপ্রিয় game engine।
   - (C) HTML 5 দিয়ে browser-এ চলা game বানানো যায়। কড়া হিসাবে এটি নিজে engine নয়, web-এর একটি প্রযুক্তি। তবে প্রশ্নকর্তা game বানানোর platform হিসেবে ধরেছেন।
   - (D) Adobe Flash দিয়ে একসময় web-এর অসংখ্য ছোট game বানানো হতো। এটিও মূলত platform। 2020 সালের শেষে Adobe এর support বন্ধ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Game engine: Unity, Unreal Engine, Godot, CryEngine।
   - Phaser একটি JavaScript framework, HTML5 game বানাতে লাগে।
   - Hexadecimal-এ 16টি চিহ্ন: 0 থেকে 9, আর A থেকে F।
   - 1 hex অঙ্ক = 4 bit, তাই 1 byte = 2 hex অঙ্ক।

   </blockquote>
   </details>

37. **Which one of the following is not a type of Web search engine?** *[Combined Bank Maintenance Engineer 2018 CMPCT 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 249 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1025]*  
   A) Computer-created  
   B) Human-organized  
   C) Hybrid  
   D) Portal

   answer: D — Portal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Portal।** Portal এক ধরনের website, যেখানে অনেক সেবা একসঙ্গে থাকে; এটি search engine-এর কোনো ধরন নয়।

   **আগে বেসিকটা বুঝি**

   Search engine-এর কাছে web page-এর একটি বিশাল তালিকা থাকে। আপনি কিছু খুঁজলে সে ওই তালিকা থেকে উত্তর দেয়। প্রশ্ন হলো, **তালিকাটি কে বানায়?** এটা দিয়েই search engine-এর ধরন ঠিক হয়:

   | ধরন | তালিকা কে বানায় | উদাহরণ |
   |---|---|---|
   | Computer-created (crawler-based) | crawler নামের program, নিজে নিজে | Google |
   | Human-organized (directory) | মানুষ, হাতে বিভাগ করে | শুরুর দিকের Yahoo Directory |
   | Hybrid | দুজনেই, মিলিয়ে | crawler-এর ফল ও মানুষের বাছাই একসঙ্গে |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: A, B, C তিনটিই উত্তর দেয় "তালিকা কে বানায়" প্রশ্নের। এরা এক দলের।
   - ধাপ ২: **Web portal** হলো একটি প্রবেশদ্বার: এক website-এই news, email, আবহাওয়া ইত্যাদি। যেমন Yahoo, বা কোনো দেশের সরকারি সেবার portal।
   - ধাপ ৩: Portal-এর ভেতরে search box থাকতে পারে, কিন্তু তাতে portal শব্দটি search engine-এর ধরন হয়ে যায় না। তাই উত্তর (D)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Computer-created একটি আসল ধরন; এখনকার বড় search engine-গুলো মূলত এভাবেই চলে।
   - (B) Human-organized-ও আসল ধরন, তবে এখন প্রায় ইতিহাস।
   - (C) Hybrid এই দুটির মিশ্রণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Crawler-এর অন্য নাম **spider** বা bot।
   - Search engine-এর ধাপ: crawling, indexing, তারপর ফল সাজিয়ে দেখানো (ranking)।
   - Hybrid = crawler + মানুষ।
   - যে search engine অন্য কয়েকটি search engine-এর ফল এনে একসঙ্গে দেখায়, তাকে বলে **metasearch engine**।

   </blockquote>
   </details>

38. **The only language understood by a digital computer is called-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 249 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1032]*  
   A) Assembly language  
   B) High level language  
   C) Machine language  
   D) None of the above

   answer: C — Machine language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Machine language।** 0 আর 1 দিয়ে লেখা machine language ছাড়া অন্য কোনো ভাষা digital computer সরাসরি বোঝে না।

   **আগে বেসিকটা বুঝি**

   Digital computer কাজ করে বিদ্যুতের দুটি অবস্থা দিয়ে: আছে (1) আর নেই (0)। তাই CPU-র কাছে প্রতিটি নির্দেশ হতে হয় 0 আর 1-এর একটি সাজ।

   "AL নামের register-এ 61h রাখো", এই একটি নির্দেশ দুই ভাষায় দেখুন। (**Register** হলো CPU-র ভেতরের ছোট্ট রাখার জায়গা।)

   | ভাষা | লেখা | কে পড়তে পারে |
   |---|---|---|
   | Assembly language | `MOV AL, 61h` | মানুষ |
   | Machine language | `10110000 01100001` | CPU |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `MOV` শব্দটি CPU চেনে না। **Assembler** নামের program এটিকে নিচের সারির 0-1 বানায়।
   - ধাপ ২: C বা Java-র মতো high-level language-কেও compiler বা interpreter আগে অনুবাদ করে।
   - ধাপ ৩: সব পথ শেষ হয় machine language-এ, তাই computer-এর বোঝা একমাত্র ভাষা এটিই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Assembly language machine language-এর সবচেয়ে কাছের, তবু assembler লাগে।
   - (B) High level language মানুষের সুবিধার জন্য; compiler বা interpreter ছাড়া চলে না।
   - (D) None of the above হবে না, কারণ সঠিক উত্তর তালিকাতেই আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | ভাষা | Generation | অনুবাদ লাগে? | অন্য ধরনের CPU-তে চলে? |
   |---|---|---|---|
   | Machine | 1GL | না | না |
   | Assembly | 2GL | হ্যাঁ, assembler | না |
   | High-level | 3GL | হ্যাঁ, compiler / interpreter | হ্যাঁ, আবার অনুবাদ করলে |

   - Machine ও assembly language-কে একসঙ্গে **low-level language** বলে।
   - Assembly-র `MOV`, `ADD`-এর মতো ছোট শব্দকে বলে **mnemonic**।

   </blockquote>
   </details>

39. **Which video File format is used for HDTV?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 251 (ET: N/A)]*  
   A) AVI  
   B) BJMPEGI  
   C) MPEG2  
   D) MPEG4

   answer: C — MPEG2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) MPEG2।** HDTV সম্প্রচারের জন্য video ছোট করতে যে standard বেছে নেওয়া হয়েছিল, সেটি MPEG-2।

   **আগে বেসিকটা বুঝি**

   - **HDTV** = High Definition Television, মানে বেশি স্পষ্ট ছবির TV, যেমন 1280 × 720 বা 1920 × 1080 pixel।
   - **Compression:** HD video-তে প্রতি সেকেন্ডে অনেকগুলো বড় ছবি থাকে। সরাসরি পাঠালে বিশাল data হয়। তাই একই রকম অংশ বারবার না পাঠিয়ে video ছোট করা হয়।
   - **MPEG** = Moving Picture Experts Group। এই দলটি video ও audio ছোট করার নিয়ম (standard) বানায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: MPEG-1 বানানো হয়েছিল CD-র কম গতির জন্য, তাই TV-র ভালো মানের ছবিতে চলে না।
   - ধাপ ২: MPEG-2 (1996) বানানো হলো TV সম্প্রচারের মানের জন্য, এতে HD ছবিও চলে।
   - ধাপ ৩: USA-র digital TV standard ATSC, ইউরোপের DVB আর জাপানের ISDB সবাই MPEG-2 নেয়। তাই বইয়ের উত্তর MPEG-2।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) AVI হলো Microsoft-এর একটি container (1992), মানে audio আর video একসঙ্গে রাখার বাক্স। TV সম্প্রচারের standard নয়।
   - (B) BJMPEGI নামে কোনো format নেই।
   - (D) MPEG4 আরও নতুন, আরও ছোট করতে পারে। এর H.264 অংশ Blu-ray, internet video আর কিছু নতুন HD সম্প্রচারেও চলে। তবু HDTV-র প্রথম ও প্রচলিত উত্তর MPEG-2।

   **পরীক্ষার জন্য মনে রাখুন**

   | Standard | মূল ব্যবহার |
   |---|---|
   | MPEG-1 | Video CD, MP3 audio |
   | MPEG-2 | DVD, digital TV, HDTV |
   | MPEG-4 | internet video, Blu-ray (H.264) |
   | MPEG-7 | multimedia-র বর্ণনা লেখা |
   | MPEG-21 | multimedia framework |

   - MPEG-3 বানানো হচ্ছিল HDTV-র জন্যই, কিন্তু MPEG-2 দিয়েই কাজ হওয়ায় বাদ যায়।
   - MP3 মানে MPEG-3 **নয়**; এটি MPEG-1 Audio Layer III।

   </blockquote>
   </details>

40. **Which is not Application software?** *[DESCO Assistant Engineer (CSE) 2016 CMPCT 257 (ET: N/A)]*  
   a. Adobe Illustrator  
   b. MS Office  
   c. Redhat Linux  
   d. Open Office

   answer: c — Redhat Linux  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Redhat Linux।** Red Hat Linux একটি operating system, আর operating system হলো system software, application software নয়।

   **আগে বেসিকটা বুঝি**

   Software চেনার সহজ প্রশ্ন: **এটি কার কাজ করে?**

   - আপনার কোনো নির্দিষ্ট কাজ (লেখা, আঁকা, হিসাব) করলে **application software**।
   - Computer-কেই চালালে ও অন্য program চলার জায়গা দিলে **system software**।

   **Linux** একটি operating system। এর মূল অংশ (kernel) নিয়ে বিভিন্ন প্রতিষ্ঠান দরকারি program যোগ করে নিজেদের সাজানো সংস্করণ ছাড়ে। এগুলোকে বলে **Linux distribution**। Red Hat Linux এমনই একটি।

   **এবার প্রশ্নটা সমাধান করি**

   | নাম | কী কাজে লাগে | ধরন |
   |---|---|---|
   | Adobe Illustrator | আঁকা, logo বানানো | application |
   | MS Office | লেখা, হিসাব, slide | application |
   | Redhat Linux | পুরো computer চালানো | **system** |
   | Open Office | লেখা, হিসাব, slide | application |

   তিনটির কাজ আপনার লেখা, আঁকা বা হিসাবের সঙ্গে জড়িত। শুধু একটি আলাদা: সেটি না থাকলে বাকিগুলো চলার জায়গাই পেত না। প্রশ্নে "**not** Application software" চাওয়া হয়েছে, তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Adobe Illustrator ছবি আঁকার (vector graphics) software।
   - (b) MS Office হলো Word, Excel, PowerPoint ইত্যাদির package।
   - (d) Open Office হলো MS Office-এর মতোই একটি free package। নামে "Open" দেখে operating system ভাববেন না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Linux distribution: Red Hat, Fedora, Ubuntu, Debian, CentOS, Linux Mint, Kali।
   - Red Hat Linux প্রথম আসে 1995 সালে। 2003 সালে এটি বন্ধ করে কোম্পানির জন্য Red Hat Enterprise Linux (RHEL) আর সাধারণের জন্য Fedora রাখা হয়।
   - Office package: MS Office, OpenOffice, LibreOffice। সব application software।
   - Linux kernel বানান Linus Torvalds, 1991 সালে।

   </blockquote>
   </details>

41. **Which is not application software?** *[BREB Assistant General Manager (IT) 2016 CMPCT 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1038]*  
   A) Bing  
   B) Red hat Linux  
   C) MS office  
   D) Adobe

   answer: B — Red hat Linux  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Red hat Linux।** এটি একটি operating system, মানে system software; বাকিগুলো user-এর কাজে লাগে।

   **আগে বেসিকটা বুঝি**

   - **System software** computer-কে চালায়। সবচেয়ে বড় উদাহরণ operating system: Windows, Linux, macOS।
   - **Application software** দিয়ে আপনি নিজের কাজ করেন: লেখা, আঁকা, খোঁজা, গান শোনা।

   একটি সহজ পরীক্ষা: জিনিসটি ছাড়া কি computer চালু হয়ে কাজ করতে পারবে? MS Office না থাকলেও computer চলে। Operating system না থাকলে চলে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: MS office আর Adobe-র software না থাকলেও computer ঠিক চলবে। দুটোই application।
   - ধাপ ২: Bing হলো Microsoft-এর search engine, browser দিয়ে খুলে ব্যবহার করেন। এটি install করা software নয়, একটি web সেবা। তবু এটি user-এর কাজ করে, computer চালায় না।
   - ধাপ ৩: Red hat Linux পুরো computer চালায়। নিশ্চিতভাবে system software এটিই, তাই উত্তর (B)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Bing নিয়ে দ্বিধা হতে পারে, কারণ এটি আসলে website। কিন্তু system software-এর পরিষ্কার উদাহরণ সামনে থাকলে সেটিই বাছবেন।
   - (C) MS office লেখা, হিসাব আর slide বানানোর package।
   - (D) Adobe একটি কোম্পানির নাম; এখানে তাদের Photoshop, Illustrator, Acrobat Reader-এর মতো software বোঝানো হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - System software: operating system, device driver, compiler, utility, firmware।
   - Application software: word processor, spreadsheet, browser, media player, game।
   - Red Hat, Ubuntu, Fedora, Debian নাম দেখলেই ভাববেন Linux, অর্থাৎ operating system।
   - Bing, Google, Yahoo, Baidu নাম দেখলে ভাববেন search engine।

   </blockquote>
   </details>

42. **Which one is not operating system software?** *[BREB Assistant General Manager (IT) 2016 CMPCT 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1039]*  
   A) DOS  
   B) LINUX  
   C) Windows  
   D) Oracle

   answer: D — Oracle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Oracle।** Oracle হলো data জমা রাখা ও খোঁজার software (DBMS), operating system নয়।

   **আগে বেসিকটা বুঝি**

   - **Operating system (OS)** computer-এর CPU, memory ও disk সামলায়, আর অন্য program চালায়।
   - **DBMS** (Database Management System) অনেক data table আকারে সাজিয়ে রাখে, দরকারমতো খুঁজে দেয়। যেমন bank-এর সব গ্রাহকের হিসাব।

   DBMS নিজে একা চলতে পারে না। একটি OS-এর উপরে বসে চলে, যেমন Linux বা Windows-এর উপরে Oracle।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: DOS, LINUX আর Windows তিনটিই computer চালু করার পর পুরো যন্ত্র সামলায়। তিনটিই OS।
   - ধাপ ২: Oracle Database install করতে আগে একটি OS লাগে। অর্থাৎ এটি নিজে OS নয়।
   - ধাপ ৩: প্রশ্নে "**not** operating system" চাওয়া হয়েছে, তাই উত্তর Oracle।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) DOS = Disk Operating System। নামেই operating system আছে। এতে mouse নয়, command লিখে কাজ করতে হতো।
   - (B) LINUX open source operating system।
   - (C) Windows হলো Microsoft-এর operating system, যেখানে জানালা আর ছবি (GUI) দিয়ে কাজ হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | উদাহরণ |
   |---|---|
   | Operating system | DOS, Windows, Linux, UNIX, macOS, Android, iOS |
   | DBMS | Oracle, MySQL, SQL Server, PostgreSQL, DB2, MS Access |

   - Oracle-এর প্রথম বিক্রি হওয়া version আসে 1979 সালে। এটি SQL ব্যবহার করা প্রথম বাণিজ্যিক relational database।
   - সেই version-এর নাম দেওয়া হয়েছিল Version 2; Version 1 বাজারে ছাড়া হয়নি।
   - Oracle একই সঙ্গে কোম্পানির নামও।

   </blockquote>
   </details>

43. **Which language is used to build website?** *[BREB Assistant General Manager (IT) 2016 CMPCT 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1040]*  
   A) HTML  
   B) COBOL  
   C) Python  
   D) FORTRAN

   answer: A — HTML  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) HTML।** Website-এর প্রতিটি page যে ভাষায় সাজানো থাকে, সেটিই HTML।

   **আগে বেসিকটা বুঝি**

   **HTML** = HyperText Markup Language।

   - **HyperText:** এমন লেখা, যাতে link থাকে; click করলে অন্য page-এ যায়।
   - **Markup:** লেখার গায়ে চিহ্ন দিয়ে বলে দেওয়া কোনটি কী। এই চিহ্নকে বলে **tag**।

   ```html
   <h1>আমার website</h1>
   <p>এটি একটি paragraph।</p>
   <a href="about.html">আমার সম্পর্কে</a>
   ```

   এখানে `h1` মানে বড় শিরোনাম, `p` মানে paragraph, `a` মানে link। Browser এই tag পড়ে page সাজিয়ে দেখায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সব website-এর page শেষ পর্যন্ত HTML হয়েই browser-এ আসে।
   - ধাপ ২: অপশনের মধ্যে শুধু HTML-ই বিশেষভাবে web page বানানোর জন্য তৈরি। তাই উত্তর (A)।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) COBOL ব্যবসা ও অফিসের data processing-এর পুরোনো ভাষা।
   - (C) Python দিয়ে website-এর পেছনের কাজ (server side) করা যায়, যেমন Django দিয়ে। তবু browser-এ যা পাঠায় তা HTML-ই। তাই সবচেয়ে ঠিক উত্তর HTML।
   - (D) FORTRAN বিজ্ঞান ও গণিতের হিসাবের ভাষা।

   **পরীক্ষার জন্য মনে রাখুন**

   | ভাষা | Website-এ কাজ | বাড়ির সঙ্গে তুলনা |
   |---|---|---|
   | HTML | গঠন | দেয়াল, দরজা |
   | CSS | সাজসজ্জা | রং |
   | JavaScript | নড়াচড়া, সাড়া দেওয়া | বিদ্যুতের switch |

   - HTML **markup language**, programming language নয়।
   - বানিয়েছেন Tim Berners-Lee, CERN-এ।
   - File-এর নাম শেষ হয় `.html` বা `.htm` দিয়ে।
   - HTML5 চূড়ান্ত হয় 2014 সালে। এখন WHATWG-এর "HTML Living Standard" নিয়মিত হালনাগাদ হয়।

   </blockquote>
   </details>

44. **What are the three main types of computer languages?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1051]*  
   A) Machine Language, assemble language and high-level language  
   B) Structural language, functional language and object-oriented language  
   C) Imperative Language, functional language and declarative language  
   D) all of this

   answer: A — Machine Language, assemble language and high-level language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Machine Language, assemble language and high-level language।** ভাষা CPU-র কত কাছে আর মানুষের কত কাছে, তা দেখে computer language-কে এই তিন ভাগ করা হয়।

   **আগে বেসিকটা বুঝি**

   (অপশনে "assemble language" ছাপা হয়েছে; ঠিক নাম **assembly language**।)

   CPU বোঝে শুধু 0 আর 1। মানুষ বোঝে শব্দ। এই দুজনের মাঝের দূরত্বটাই তিনটি ভাষায় দেখা যায়:

   ![উপর থেকে নিচে high-level, assembly ও machine language, পাশে কোনটির কী translator লাগে](images/computer-fundamental-language-levels-0119.svg)
   *নিচ থেকে উপরে যান: লেখা তত সহজ, কিন্তু CPU থেকে তত দূরে।*

   - **Machine language:** 0 আর 1, CPU সরাসরি চালায়।
   - **Assembly language:** 0-1-এর বদলে `ADD`, `MOV`-এর মতো ছোট শব্দ।
   - **High-level language:** English শব্দ ও গণিতের মতো, যেমন C, Java, Python।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "three main **types of computer languages**" চাওয়া হয়েছে, মানে ভাষার স্তর।
   - ধাপ ২: স্তর অনুযায়ী ভাগ শুধু (A)-তে আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) structural, functional, object-oriented হলো program লেখার **ধরন** (programming paradigm)। একই C++ দিয়ে একাধিক ধরনে লেখা যায়।
   - (C) Imperative, functional, declarative-ও paradigm। Imperative-এ বলেন "কীভাবে করবে", declarative-এ বলেন "কী চাই"।
   - (D) all of this হবে না, কারণ B আর C অন্য জিনিসের ভাগ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Low-level: machine (1GL) ও assembly (2GL)। High-level: 3GL থেকে উপরে।
   - 4GL-এর উদাহরণ SQL, 5GL-এর উদাহরণ Prolog।
   - Low-level language নির্দিষ্ট CPU-র জন্য (machine dependent), high-level language **portable** (অন্য computer-এও নেওয়া যায়)।
   - Translator: assembly-র জন্য assembler, high-level-এর জন্য compiler বা interpreter।

   </blockquote>
   </details>

45. **Which one is an application package?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1054]*  
   (a) DOS  
   (b) LOTUS  
   (c) LINUX  
   (d) UBUNTU

   answer: b — LOTUS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) LOTUS।** Lotus 1-2-3 হিসাব করার একটি spreadsheet software, তাই এটি application package; বাকি তিনটি operating system।

   **আগে বেসিকটা বুঝি**

   - **Application package:** user-এর নির্দিষ্ট কাজের জন্য তৈরি অবস্থায় পাওয়া software, যেমন MS Word বা Excel।
   - **Spreadsheet:** row আর column-এর ঘরওয়ালা খাতা, যেখানে সূত্র লিখলে হিসাব নিজে নিজে হয়। আজকের Excel যেমন।

   Lotus 1-2-3 ছিল Excel-এর আগের যুগের রাজা। নামের 1-2-3 মানে এক software-এ তিন কাজ:

   - (১) spreadsheet-এর হিসাব
   - (২) chart বা গ্রাফ
   - (৩) ছোটখাটো database-এর কাজ

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: DOS, LINUX আর UBUNTU পুরো computer চালায়। এরা operating system, মানে system software।
   - ধাপ ২: LOTUS দিয়ে user হিসাব করেন। এটি চলত DOS-এর উপরে। তাই application package এটিই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DOS = Disk Operating System।
   - (c) LINUX open source operating system।
   - (d) UBUNTU হলো Linux-এরই একটি সাজানো সংস্করণ (distribution), তাই এটিও operating system।

   **পরীক্ষার জন্য মনে রাখুন**

   | Spreadsheet | সময় | কথা |
   |---|---|---|
   | VisiCalc | 1979 | microcomputer-এর প্রথম spreadsheet |
   | Lotus 1-2-3 | 1983 | IBM PC-র জনপ্রিয়তা বাড়ায় |
   | MS Excel | 1985 (Mac), 1987 (Windows) | এখন সবচেয়ে বেশি ব্যবহৃত |

   - Lotus বানায় Lotus Development Corporation। IBM 1995 সালে কোম্পানিটি কিনে নেয়, 2013 সালে Lotus 1-2-3 বিক্রি বন্ধ করে।
   - যে software-এর জন্য মানুষ computer-ই কিনে ফেলে, তাকে বলে **killer application**। Lotus 1-2-3 ছিল IBM PC-র killer application।

   </blockquote>
   </details>

46. **The file extension .EXE generally refers to what kind of file?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) Excel File  
   (b) MS Access file  
   (c) Executable file  
   (d) Audio file

   answer: c — Executable file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Executable file।** `.EXE` হলো "executable" শব্দের ছোট রূপ, মানে যে file চালালে একটি program চলে।

   **আগে বেসিকটা বুঝি**

   **File extension** হলো file-এর নামে শেষ dot-এর পরের অংশ। যেমন `photo.jpg`-তে `.jpg`। এটি দেখে computer বোঝে file-টি কী ধরনের, আর কোন software দিয়ে খুলতে হবে।

   **Executable** মানে "চালানো যায় এমন"। সাধারণ file-এ থাকে data (লেখা, ছবি, গান), যা দেখতে অন্য software লাগে। Executable file-এ থাকে machine code, মানে CPU-র জন্য তৈরি নির্দেশ। Double click করলে operating system সেটি memory-তে তুলে চালু করে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: EXE-র অক্ষরগুলো দেখুন: **EXE**cutable।
   - ধাপ ২: DOS, OS/2 ও Windows-এ চালানোর মতো program-এর file এই extension নেয়, যেমন `chrome.exe`। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Excel File-এর extension `.xls` বা `.xlsx`। EXE আর Excel দেখতে কাছাকাছি বলে এই ফাঁদ।
   - (b) MS Access file-এর extension `.mdb` বা `.accdb`।
   - (d) Audio file-এর extension `.mp3`, `.wav` ইত্যাদি।

   **পরীক্ষার জন্য মনে রাখুন**

   | Extension | কী |
   |---|---|
   | `.exe`, `.com` | চালানোর মতো program |
   | `.bat` | DOS command-এর তালিকা (batch file) |
   | `.dll` | অনেক program মিলে ব্যবহার করা code |
   | `.apk` | Android app |
   | `.docx`, `.xlsx`, `.pptx` | Word, Excel, PowerPoint |
   | `.zip`, `.rar` | ছোট করা file |

   - Windows-এর এখনকার `.exe` file-এর ভেতরের গঠনের নাম **PE** (Portable Executable), DOS-এরটির নাম **MZ**।
   - অচেনা `.exe` খুলবেন না: এটি সঙ্গে সঙ্গে চলে, তাই ভেতরে virus থাকলে সেটিও চলবে।

   </blockquote>
   </details>

47. **What must be done to return compressed files to their original state?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) Extract  
   (b) Archive  
   (c) Zip  
   (d) Delete

   answer: a — Extract  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Extract।** ছোট করা (compressed) file-কে আবার আগের অবস্থায় বের করে আনার নাম extract।

   **আগে বেসিকটা বুঝি**

   **Compression** মানে file-এর আকার ছোট করা, যাতে জায়গা কম লাগে আর তাড়াতাড়ি পাঠানো যায়। একটি সহজ উদাহরণ:

   - আসল লেখা: `AAAAAABBBB` (10টি অক্ষর)
   - ছোট করে: `6A4B` (4টি অক্ষর), মানে "6টা A, 4টা B"

   `6A4B` দেখে আসল লেখাটি হুবহু ফেরত আনা যায়, কিছুই হারায়নি। এমন compression-কে বলে **lossless**। ZIP file এই দলেরই, যদিও তার ভেতরের কৌশল আরও উন্নত।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে "return ... to their **original state**", মানে `6A4B` থেকে আবার `AAAAAABBBB`।
   - ধাপ ২: এই ফেরত আনার কাজকে বলে **extract** (বা unzip, decompress)। Windows-এ ZIP file-এ right click করে "Extract All" বাছলেই হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Archive মানে অনেক file এক file-এ গুছিয়ে রাখা। এটি ভেতরে ঢোকানো, বের করা নয়।
   - (c) Zip মানে file ছোট করে `.zip` বানানো; একেবারে উল্টো কাজ।
   - (d) Delete করলে file মুছে যায়, ফেরত আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Lossless | Lossy |
   |---|---|---|
   | আসল data হুবহু ফেরে? | হ্যাঁ | না, কিছু হারায় |
   | উদাহরণ | ZIP, PNG, FLAC | JPEG, MP3, MPEG video |

   - Compress = zip; extract = unzip = decompress।
   - ZIP format বানান Phil Katz (PKWARE কোম্পানি), 1989 সালে।
   - Archive file-এর extension: `.zip`, `.rar`, `.7z`, `.tar`, `.gz`।

   </blockquote>
   </details>

48. **The software used to drive microprocessor based systems is called ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. Assembly language programs  
   b. Firmware  
   c. BASIC interpreter instructions  
   d. Flowchart instructions

   answer: b — Firmware  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Firmware।** Microprocessor দিয়ে চলা যন্ত্রের ভেতরে স্থায়ীভাবে বসানো যে software যন্ত্রটিকে চালায়, তার নাম firmware।

   **আগে বেসিকটা বুঝি**

   **Microprocessor** হলো একটি chip-এর মধ্যে থাকা CPU। শুধু computer নয়, washing machine, router, printer বা TV-তেও ছোট processor থাকে।

   Washing machine-এ আপনি কোনো software install করেন না, তবু button চাপলে সে জানে কখন পানি নেবে, কখন ঘুরবে। সেই জানাটা কারখানাতেই একটি memory chip-এ লিখে দেওয়া থাকে। এটিই **firmware**।

   এই chip হয় **non-volatile**, মানে বিদ্যুৎ চলে গেলেও লেখা মোছে না, যেমন ROM বা flash memory।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের সূত্র "software used to **drive** microprocessor based systems", মানে যে software যন্ত্রটিকে চালায়।
   - ধাপ ২: নামটিও সাহায্য করে। *Firm* মানে শক্ত বা স্থির। **Hard**ware বদলানো যায় না, **soft**ware সহজে বদলায়, আর **firm**ware এ দুইয়ের মাঝামাঝি। তাই উত্তর (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Assembly language programs: firmware অনেক সময় assembly-তে লেখা হয়, কিন্তু assembly লেখার **ভাষা**। যন্ত্রে বসানো software-এর নাম firmware।
   - (c) BASIC interpreter instructions শুধু BASIC ভাষার program অনুবাদ করে চালায়।
   - (d) Flowchart instructions কোনো software নয়; flowchart হলো কাজের ধাপের ছবি।

   **পরীক্ষার জন্য মনে রাখুন**

   - Firmware থাকে ROM, EPROM, EEPROM বা flash memory-তে।
   - PC-র সবচেয়ে পরিচিত firmware: **BIOS / UEFI**।
   - Firmware নতুন করে লেখাকে বলে **flashing**; এতে ভুল ঠিক করা বা নতুন সুবিধা যোগ করা যায়।
   - Firmware চলে যন্ত্রের **ভেতরে**; device driver চলে operating system-এ, ওই যন্ত্রের সঙ্গে কথা বলতে।

   </blockquote>
   </details>

## Computer Fundamentals & Generations (34)

1. **What is the primary function of POST (Power-On Self-Test)?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Load the operating system  
   B) Check hardware components during startup  
   C) Format the hard disk  
   D) Update BIOS

   answer: B — Check hardware components during startup  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Check hardware components during startup।** Computer চালু হওয়ার সময় যন্ত্রাংশগুলো ঠিক আছে কি না, তা পরীক্ষা করাই POST-এর কাজ।

   **আগে বেসিকটা বুঝি**

   **POST** = Power-On Self-Test। ভেঙে পড়ুন: power on হলে, নিজে নিজে, পরীক্ষা। Pilot যেমন বিমান ওড়ানোর আগে সব যন্ত্র দেখে নেন, computer-ও তেমন করে।

   পরীক্ষাটি চালায় **BIOS** বা **UEFI**। এটি motherboard-এর chip-এ রাখা ছোট program (firmware), যা switch চাপার পর সবার আগে চলে।

   ![Power ON, BIOS/UEFI, POST, Boot loader, তারপর OS](images/computer-fundamental-boot-order-post-0124.svg)
   *সবুজ ঘরটি দেখুন: POST হয় operating system আসার আগে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: POST দেখে CPU-র register, BIOS-এর code, RAM, timer-এর মতো জরুরি অংশ ঠিক আছে কি না। কোন disk থেকে চালু হওয়া যাবে, সেটিও খোঁজে।
   - ধাপ ২: সব ঠিক থাকলে দায়িত্ব যায় **boot loader**-এর কাছে, যে operating system তোলে।
   - ধাপ ৩: সমস্যা পেলে পর্দায় error দেখায়, বা beep শব্দ করে জানায়। পর্দা নষ্ট থাকলে শব্দই ভরসা।
   - তাই মূল কাজ hardware পরীক্ষা, উত্তর (B)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Operating system তোলে boot loader, POST শেষ হওয়ার **পরে**।
   - (C) Hard disk format করা user নিজে শুরু করেন। POST কোনো data মোছে না।
   - (D) BIOS update (flashing) আলাদা কাজ, প্রতিবার চালু হওয়ার সময় হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: power on, BIOS/UEFI, POST, boot loader, OS kernel।
   - **Cold boot** = বন্ধ অবস্থা থেকে চালু। **Warm boot** = বিদ্যুৎ না কেটে restart।
   - Beep-এর মানে কোম্পানিভেদে আলাদা। মূল IBM PC-তে একটি ছোট beep মানে সব ঠিক।
   - BIOS-এর settings থাকে **CMOS** memory-তে। Motherboard-এর ছোট battery (সাধারণত CR2032) তা ধরে রাখে।

   </blockquote>
   </details>

2. **Which design principle helps you make an important object standout on the screen by making it much darker or a completely different color than the background?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 809]*  
   (a) Balance  
   (b) Alignment  
   (c) Rhythm  
   (d) Contrast

   answer: d — Contrast  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Contrast।** কোনো জিনিসকে পেছনের রং থেকে স্পষ্ট আলাদা করে চোখে পড়ানোর নামই contrast।

   **আগে বেসিকটা বুঝি**

   **Design principle** হলো page, poster বা app-এর পর্দা সুন্দর ও সহজবোধ্য করার নিয়ম। **Contrast** মানে পার্থক্য: গাঢ়-হালকা, বড়-ছোট, মোটা-চিকন, লাল-সাদা।

   ![বাঁয়ে পাঁচটি একই রঙের ঘর, ডানে মাঝের একটি ঘর গাঢ় লাল](images/computer-fundamental-contrast-vs-no-contrast-0125.svg)
   *ডান দিকে আপনার চোখ আগে কোথায় গেল? লাল ঘরটিতে। এটাই contrast।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের সূত্র দুটি: "much **darker**" আর "completely **different color** than the background"।
   - ধাপ ২: দুটোই পার্থক্য তৈরি করার কথা। আমাদের চোখ সবার আগে পার্থক্য খেয়াল করে, তাই জিনিসটি আলাদা হয়ে ওঠে।
   - ধাপ ৩: পার্থক্য দিয়ে চোখ টানার নিয়মটি contrast, উত্তর (d)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Balance: page-এর দুই দিকের ভার সমান লাগা, যাতে একদিকে হেলে আছে মনে না হয়।
   - (b) Alignment: লেখা ও ছবি এক সোজা রেখায় মিলিয়ে বসানো।
   - (c) Rhythm: একই জিনিস নির্দিষ্ট ফাঁকে বারবার এনে একটি ছন্দ তৈরি করা।

   **পরীক্ষার জন্য মনে রাখুন**

   | Principle | এক কথায় |
   |---|---|
   | Contrast | পার্থক্য দিয়ে আলাদা করা |
   | Emphasis | সবচেয়ে জরুরি জিনিসে নজর আনা |
   | Balance | দুই দিকে সমান ভার |
   | Alignment | এক রেখায় সাজানো |
   | Repetition / Rhythm | বারবার ব্যবহার, ছন্দ |
   | Proximity | সম্পর্কিত জিনিস কাছাকাছি রাখা |

   - Contrast হলো উপায়, emphasis তার ফল। প্রশ্নে রং বা গাঢ়ত্বের কথা থাকলে contrast বাছুন।
   - লেখা আর পেছনের রঙে যথেষ্ট contrast থাকলে কম দেখেন এমন মানুষও পড়তে পারেন।

   </blockquote>
   </details>

3. **b) ১ গিগাবাইট .................... কিলোবাইট** *[Titas Gas Sub-Assistant Engineer 24.05.2024 CMPCT 450 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: ১ গিগাবাইট = ১,০৪৮,৫৭৬ কিলোবাইট।** GB থেকে KB-তে যেতে দুই ধাপ নামতে হয়, আর প্রতি ধাপে 1024 দিয়ে গুণ হয়।

   **আগে বেসিকটা বুঝি**

   Computer-এ data মাপার একক ছোট থেকে বড়:

   - **bit:** একটি 0 বা 1
   - **byte:** 8 bit, মোটামুটি একটি English অক্ষরের জায়গা
   - তারপর KB, MB, GB, TB

   আমরা 10 করে গুনি, তাই কিলো মানে 1000। Computer গোনে 2 দিয়ে। 2-কে 10 বার গুণ করলে হয় 1024, যা 1000-এর খুব কাছে। তাই computer-এর memory-র হিসাবে প্রতি ধাপে 1000 নয়, **1024** ধরা হয়।

   $$2^{10} = 1024$$

   **এবার প্রশ্নটা সমাধান করি**

   ![1 GB থেকে 1024 MB, সেখান থেকে 1,048,576 KB; প্রতি ধাপে 1024 গুণ](images/computer-fundamental-unit-ladder-0126.svg)
   *বড় একক থেকে ছোট এককে গেলে সংখ্যা বাড়ে, তাই গুণ।*

   - ধাপ ১: 1 GB = 1024 MB
   - ধাপ ২: 1 MB = 1024 KB
   - ধাপ ৩: 1 GB = 1024 × 1024 KB = **1,048,576 KB**

   ঘাত দিয়েও মেলানো যায়:

   $$2^{10} \times 2^{10} = 2^{20} = 1048576$$

   **পরীক্ষার জন্য মনে রাখুন**

   | একক | সমান | Byte-এ |
   |---|---|---|
   | 1 KB | 1024 byte | $2^{10}$ |
   | 1 MB | 1024 KB | $2^{20}$ |
   | 1 GB | 1024 MB | $2^{30}$ |
   | 1 TB | 1024 GB | $2^{40}$ |
   | 1 PB | 1024 TB | $2^{50}$ |

   - 1 GB = 1,073,741,824 byte।
   - 4 bit = 1 nibble, 8 bit = 1 byte।
   - Disk বানানো কোম্পানি দশমিক হিসাব ধরে: 1 GB = 1,000,000 KB। তাই 1 TB disk Windows-এ প্রায় 931 GB দেখায়।
   - 1024-এর হিসাবের কড়া নাম KiB, MiB, GiB। পরীক্ষায় আলাদা কিছু না বললে 1024 ধরুন।

   </blockquote>
   </details>

4. **একটি কম্পিউটারের আইকিউ কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 CMPCT 2 (ET: BUET)]*  
   ক. ০  
   খ. ১০০  
   গ. ১৫০  
   ঘ. ২০০

   answer: ক — ০  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) ০।** Computer-এর নিজের কোনো বুদ্ধি নেই, তাই পরীক্ষার বইয়ে এর IQ শূন্য ধরা হয়।

   **আগে বেসিকটা বুঝি**

   **IQ** = Intelligence Quotient। এটি মানুষের ভাবার, যুক্তি খোঁজার আর নতুন সমস্যা সমাধানের ক্ষমতা মাপার একটি সংখ্যা। মানুষের গড় IQ ধরা হয় 100।

   Computer কিন্তু ভাবে না। মানুষ যে **program** (নির্দেশের তালিকা) লিখে দেয়, সে শুধু সেটাই পালন করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি calculator মুহূর্তে বড় গুণ করতে পারে। তাই বলে কি সে বুদ্ধিমান? না, সে গুণের নিয়মটি পালন করছে মাত্র। দ্রুত হওয়া আর বুদ্ধি থাকা এক জিনিস নয়।
   - ধাপ ২: ভুল নির্দেশ দিলে computer ভুলটাই করবে, নিজে থেকে বলবে না "এটা তো ঠিক হচ্ছে না"।
   - ধাপ ৩: নিজের বুদ্ধি না থাকায় উত্তর ০।

   একটি কথা সততার সঙ্গে জেনে রাখুন: কেউ মেপে ০ পায়নি, এটি বোঝানোর প্রচলিত ভাষা। IQ আসলে মানুষের জন্য বানানো মাপ। এখনকার AI-কে IQ test দিয়ে মাপার গবেষণাও আছে, তবে পরীক্ষায় উত্তর ০-ই।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) ১০০ মানুষের গড় IQ।
   - (গ) ১৫০ খুব মেধাবী মানুষের IQ।
   - (ঘ) ২০০ মানুষের মধ্যেও প্রায় অসম্ভব বেশি। "Computer অনেক স্মার্ট" ভেবে এটি বাছাই ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Computer-এর গুণ: দ্রুত, নির্ভুল, ক্লান্ত হয় না, অনেক data রাখতে পারে, নানা কাজ পারে।
   - Computer-এর সীমা: নিজের বুদ্ধি, অনুভূতি বা বিচারবোধ নেই।
   - **GIGO** = Garbage In, Garbage Out: ভুল input দিলে ভুল output আসবে।

   </blockquote>
   </details>

5. **Which one is the first high level programming language?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 20 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999], [Combined Bank Assistant Programmer 15.02.2024 BTBX 347 (ET: ANZA)]*  
   A) C  
   B) COBOL  
   C) FORTRAN  
   D) C++

   answer: C — FORTRAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) FORTRAN।** 1957 সালে আসা FORTRAN-ই প্রথম high-level language, যা মানুষ ব্যাপকভাবে ব্যবহার করতে শুরু করে।

   **আগে বেসিকটা বুঝি**

   **High-level language** হলো এমন ভাষা, যেখানে English শব্দ আর গণিতের সূত্রের মতো করে code লেখা যায়। পরে **compiler** তা CPU-র ভাষায় অনুবাদ করে।

   এর আগে programmer-দের assembly language-এ লিখতে হতো, যেখানে ছোট একটি যোগের জন্যও কয়েকটি নির্দেশ লাগে।

   **মনে রাখার সহজ উপায়**

   - নামটি ভাঙুন: **FOR**mula **TRAN**slation, মানে সূত্রের অনুবাদ। বিজ্ঞানীরা সূত্র প্রায় যেমন আছে তেমনই লিখতেন, FORTRAN সেটি machine code বানাত।
   - IBM-এর John Backus ও তাঁর দল IBM 704 computer-এর জন্য এটি বানান। Backus মজা করে বলেছিলেন, program লিখতে তাঁর ভালো লাগত না, তাই কাজটা সহজ করেছেন।
   - প্রথম compiler হাতে আসে April 1957-এ। অপশনের বাকি তিনটিই এর পরের।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) C বানান Dennis Ritchie, Bell Labs-এ, 1972 সালের দিকে।
   - (B) COBOL আসে 1959 সালে, ব্যবসার কাজের জন্য। FORTRAN-এর মাত্র দুই বছর পরে, তাই এখানেই বেশি ভুল হয়।
   - (D) C++ বানান Bjarne Stroustrup; C++ নামটি আসে 1983 সালে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Language | সাল | পরিচয় |
   |---|---|---|
   | FORTRAN | 1957 | বিজ্ঞান ও গণিত |
   | LISP | 1958 | AI |
   | COBOL | 1959 | ব্যবসা |
   | BASIC | 1964 | নতুনদের জন্য |
   | C | 1972 | UNIX, system software |
   | C++ | 1983 | C-র সঙ্গে class |
   | Java | 1995 | এক code, সব যন্ত্রে |

   - Konrad Zuse 1940-এর দশকে **Plankalkül** নামে একটি ভাষার নকশা করেন, যা FORTRAN-এর আগের। কিন্তু তখন এটি computer-এ চালু হয়নি। অপশনে না থাকলে উত্তর FORTRAN।

   </blockquote>
   </details>

6. **Which one is the first search engine?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 20 (ET: BIBM)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000], [Combined Bank Assistant Programmer 15.02.2024 BTBX 347 (ET: ANZA)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 160 (ET: N/A)]*  
   A) Google  
   B) Archie  
   C) Alta vista  
   D) WAIS

   answer: B — Archie  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Archie।** 1990 সালে তৈরি Archie-কেই Internet-এর প্রথম search engine ধরা হয়।

   **আগে বেসিকটা বুঝি**

   **Search engine** আপনার লেখা শব্দের সঙ্গে মিলিয়ে Internet থেকে জিনিস খুঁজে দেয়।

   1990 সালে আজকের মতো website ছিল না। মানুষ file রাখত **FTP** server-এ (FTP = File Transfer Protocol, file আদান-প্রদানের নিয়ম)। কোন server-এ কোন file আছে, জানার সহজ উপায় ছিল না।

   **মনে রাখার সহজ উপায়**

   - কানাডার McGill University-র ছাত্র **Alan Emtage** একটি program বানালেন, যেটি FTP server-গুলোর file-এর **নাম** জোগাড় করে এক তালিকায় রাখত। আপনি নাম লিখলে সে বলত file-টি কোথায়।
   - তালিকা বা সংগ্রহকে English-এ বলে **archive**। এর থেকে "v" বাদ দিলেই **archie**।
   - Archie শুধু নাম খুঁজত, file-এর ভেতরের লেখা খুঁজত না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Google আসে 1998 সালে। সবচেয়ে বিখ্যাত, কিন্তু সবচেয়ে পুরোনো নয়।
   - (C) Alta vista আসে 1995 সালে, web page-এর ভেতরের লেখা খোঁজার প্রথম দিকের একটি জনপ্রিয় engine।
   - (D) WAIS (Wide Area Information Server) document-এর ভেতরের লেখা খোঁজার ব্যবস্থা। কাজ শুরু 1990-এর আশপাশে, চালু হয় 1991 সালে। সময়ে কাছাকাছি, তবে Archie আগে।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | সাল | পরিচয় |
   |---|---|---|
   | Archie | 1990 | প্রথম; FTP file-এর নাম |
   | Veronica, Jughead | 1993 | Gopher-এর menu খুঁজত |
   | W3Catalog, Aliweb | 1993 | web-এর একেবারে প্রথম দিকের |
   | WebCrawler | 1994 | page-এর সব শব্দ খোঁজা যেত |
   | AltaVista | 1995 | একসময়ের জনপ্রিয় |
   | Google | 1998 | PageRank দিয়ে page সাজায় |
   | Baidu | 2000 | চীন |
   | Bing | 2009 | Microsoft |

   - Gopher ছিল web জনপ্রিয় হওয়ার আগের, menu ধরে তথ্য খোঁজার ব্যবস্থা।

   </blockquote>
   </details>

7. **Which of the following is the most commonly used encoding standard of Unicode?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 46 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) UTF-6  
   (খ) UTF-7  
   (গ) UTF-8  
   (ঘ) UTF-9

   answer: গ — UTF-8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) UTF-8।** Unicode-এর লেখা জমা রাখার নিয়মগুলোর মধ্যে UTF-8 সবচেয়ে বেশি ব্যবহৃত; প্রায় 99% website এটি ব্যবহার করে।

   **আগে বেসিকটা বুঝি**

   Computer অক্ষর চেনে না, চেনে সংখ্যা। তাই দুটি কাজ লাগে:

   - **Unicode:** পৃথিবীর সব ভাষার প্রতিটি অক্ষরকে একটি আলাদা নম্বর দেয়। যেমন "ক"-এর নম্বর `U+0995`। এই নম্বরকে বলে **code point**।
   - **Encoding:** সেই নম্বরটি কয়টি byte-এ, কীভাবে জমা থাকবে, তার নিয়ম। UTF-8, UTF-16 এগুলোই encoding।

   **এবার প্রশ্নটা সমাধান করি**

   UTF-8-এর বিশেষত্ব: সব অক্ষরে সমান জায়গা নেয় না।

   ![A নেয় 1 byte, é নেয় 2 byte, ক নেয় 3 byte, emoji নেয় 4 byte](images/computer-fundamental-utf8-byte-count-0130.svg)
   *প্রতিটি ঘর একটি byte, hex-এ লেখা।*

   - ধাপ ১: English অক্ষর 1 byte-এই হয়ে যায়, তাই জায়গা বাঁচে।
   - ধাপ ২: ওই 1 byte পুরোনো **ASCII**-র মানের হুবহু সমান। তাই আগের English file-ও UTF-8 হিসেবে চলে।
   - ধাপ ৩: সব ভাষা লেখা যায়, আবার পুরোনোর সঙ্গে মেলে। এই দুই সুবিধায় 2008 থেকে web-এ এটিই এক নম্বরে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) UTF-6 ছিল domain name-এর জন্য একটি প্রস্তাব, standard হয়নি।
   - (খ) UTF-7 সত্যিই আছে, পুরোনো 7-bit email ব্যবস্থার জন্য তৈরি। এখন প্রায় ব্যবহার হয় না।
   - (ঘ) UTF-9 এসেছিল April Fools' Day-র মজার একটি প্রস্তাব হিসেবে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Encoding | প্রতি অক্ষরে |
   |---|---|
   | ASCII | 7 bit, মোট 128টি অক্ষর |
   | UTF-8 | 1 থেকে 4 byte |
   | UTF-16 | 2 বা 4 byte |
   | UTF-32 | সব সময় 4 byte |

   - বাংলা অক্ষর UTF-8-এ 3 byte নেয়।
   - UTF-8-এর নকশা করেন Ken Thompson ও Rob Pike, 1992 সালে।
   - UTF-16 ও UTF-32 ASCII-র সঙ্গে মেলে না, UTF-8 মেলে।

   </blockquote>
   </details>

8. **নিচের কোনটি সর্বোচ্চ?** *[BCIC Assistant Programmer 2022 CMPCT 62 (ET: BUET)]*  
   (ক) ১ গিগাবাইট  
   (খ) ১০০ মেগাবাইট  
   (গ) ১০০০ মেগাবাইট  
   (ঘ) ১০০০০ মেগাবাইট

   answer: ঘ — ১০০০০ মেগাবাইট  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) ১০০০০ মেগাবাইট।** ১০০০০ MB মানে প্রায় ৯.৭৭ GB, যা ১ GB-র চেয়ে অনেক বেশি।

   **আগে বেসিকটা বুঝি**

   MB (মেগাবাইট) আর GB (গিগাবাইট) দুটোই data-র পরিমাণ মাপার একক। GB বড়, MB ছোট:

   - ১ GB = ১০২৪ MB

   এখানে ১০০০ নয়, ১০২৪; কারণ computer 2-এর ঘাতে গোনে, আর $2^{10} = 1024$।

   "৫ কেজি বড়, না ৭০০০ গ্রাম বড়?" জিজ্ঞেস করলে আপনি আগে দুটোকে এক এককে আনবেন। এখানেও তাই করতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   ধাপ ১: সবগুলো MB-তে আনি।

   | অপশন | MB-তে |
   |---|---|
   | (ক) ১ গিগাবাইট | ১০২৪ |
   | (খ) ১০০ মেগাবাইট | ১০০ |
   | (গ) ১০০০ মেগাবাইট | ১০০০ |
   | (ঘ) ১০০০০ মেগাবাইট | **১০০০০** |

   ![চারটি পরিমাণের bar; 10000 MB-র bar সবচেয়ে লম্বা](images/computer-fundamental-size-comparison-bars-0131.svg)
   *সবুজ bar-টি বাকি সবগুলোর চেয়ে অনেক লম্বা।*

   ধাপ ২: সাজালে হয় ১০০ < ১০০০ < ১০২৪ < ১০০০০। সবচেয়ে বড় (ঘ)।

   ধাপ ৩: GB-তে দেখতে চাইলে ভাগ করুন: ১০০০০ ÷ ১০২৪ ≈ ৯.৭৭ GB।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) ১ গিগাবাইট: "গিগা" শব্দটি বড় শোনায়, কিন্তু সংখ্যাটি মাত্র ১। এটিই মূল ফাঁদ।
   - (খ) ১০০ মেগাবাইট: চারটির মধ্যে সবচেয়ে ছোট।
   - (গ) ১০০০ মেগাবাইট: ১ GB-র চেয়েও ২৪ MB কম।

   **পরীক্ষার জন্য মনে রাখুন**

   - তুলনার আগে সব মান **এক এককে** আনুন।
   - বড় একক থেকে ছোট: ১০২৪ দিয়ে গুণ। ছোট থেকে বড়: ১০২৪ দিয়ে ভাগ।
   - ক্রম: bit < byte < KB < MB < GB < TB < PB < EB < ZB < YB।
   - দশমিক হিসাবে (১ GB = ১০০০ MB) ধরলে (ক) আর (গ) সমান হয়, তবু সবচেয়ে বড় (ঘ)-ই থাকে।

   </blockquote>
   </details>

9. **Which was the world's first electronic computer?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 CMPCT 124 (ET: N/A)]*  
   a. ENIAC  
   b. EDVAC  
   c. UNIVAC  
   d. IBM

   answer: a — ENIAC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) ENIAC।** সব ধরনের হিসাব করতে পারে, এমন প্রথম electronic computer হিসেবে ENIAC-কেই ধরা হয়।

   **আগে বেসিকটা বুঝি**

   **Electronic computer** মানে এমন যন্ত্র, যার হিসাবের কাজ চলে electric signal দিয়ে, চাকা বা gear ঘুরিয়ে নয়। প্রথম যুগে এই signal চালু-বন্ধ করত **vacuum tube**, মানে bulb-এর মতো দেখতে একটি কাচের নল।

   ENIAC-এর পুরো নাম **Electronic Numerical Integrator and Computer**। আমেরিকার University of Pennsylvania-তে এটি বানান John Mauchly ও J. Presper Eckert। কাজ শেষ হয় 1945 সালে, আর সবার সামনে উদ্বোধন হয় 15 February 1946-এ। এতে প্রায় 18,000 vacuum tube ছিল, ওজন ছিল প্রায় 30 টন।

   **মনে রাখার সহজ উপায়**

   ENIAC-এর আগেও দুটি electronic যন্ত্র ছিল, তাই "প্রথম" কথাটা একটু ভেঙে বুঝতে হবে:

   - **ABC** (1942) শুধু এক ধরনের গণিত, linear equation, সমাধান করত। একে নতুন কাজের জন্য program করা যেত না।
   - **Colossus** (1943) program করা যেত, কিন্তু তার কাজ ছিল শুধু যুদ্ধের গোপন বার্তা ভাঙা।
   - **ENIAC** একসাথে তিনটিই ছিল: electronic, programmable এবং general-purpose (নানা রকম কাজের উপযোগী)।

   তিনটি গুণ একসাথে প্রথম পাওয়া যায় ENIAC-এ। তাই পরীক্ষায় "first electronic computer" বললে উত্তর ENIAC।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) EDVAC একই দুজনের পরের computer। Program-কে memory-তে রাখার ধারণা দিয়ে এটি পরিচিত।
   - (c) UNIVAC I আসে 1951 সালে। এটি আমেরিকায় ব্যবসার কাজের জন্য তৈরি প্রথম electronic computer।
   - (d) IBM একটি কোম্পানির নাম, কোনো computer-এর নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | যন্ত্র | সাল | কেন বিখ্যাত |
   |---|---|---|
   | ABC | 1942 | প্রথম electronic digital যন্ত্র, programmable নয় |
   | Colossus | 1943 | যুদ্ধে code ভাঙা, Britain |
   | ENIAC | 1945-46 | প্রথম general-purpose electronic computer |
   | EDSAC | 1949 | program memory-তে রেখে চালানো, Cambridge |
   | UNIVAC I | 1951 | আমেরিকার প্রথম commercial computer |

   - 1973 সালে আমেরিকার একটি আদালত ENIAC-এর patent বাতিল করে, কারণ এর কিছু মূল ধারণা ABC থেকে এসেছিল।

   </blockquote>
   </details>

10. **EDSAC কম্পিউটার এ ডাটা সংরক্ষণের জন্য কি ধরণের মেমরি ব্যবহার হত?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 120 (ET: N/A)]*  
   a) RAM  
   b) ROM  
   c) Mercury Delay  
   d) Registers Lines

   answer: c — Mercury Delay  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Mercury Delay।** EDSAC তথ্য ধরে রাখত পারদ (mercury) ভরা নলের ভেতরে শব্দের ঢেউ ঘুরিয়ে ঘুরিয়ে।

   **আগে বেসিকটা বুঝি**

   **EDSAC**-এর পুরো নাম **Electronic Delay Storage Automatic Calculator**। England-এর University of Cambridge-এ Maurice Wilkes-এর দল এটি বানায়। এটি প্রথম program চালায় 6 May 1949-এ। তখন আজকের মতো RAM chip ছিল না, তাই data ধরে রাখার জন্য অন্য কৌশল লাগত।

   **Mercury delay line** হলো পারদ ভরা একটি লম্বা নল। শব্দ পারদের ভেতর দিয়ে যায় বিদ্যুতের চেয়ে অনেক ধীরে। এক মাথা থেকে অন্য মাথায় পৌঁছাতে যে সামান্য দেরি (delay) হয়, সেই সময়টুকু data নলের ভেতরেই থাকে।

   ![Mercury delay line-এর চক্র: electric signal শব্দ হয়ে পারদের নলে যায়, অন্য মাথায় আবার signal হয়, জোরালো হয়ে শুরুতে ফেরে](images/computer-fundamental-mercury-delay-loop-0133.svg)
   *তীর ধরে ঘুরে দেখুন: signal থামে না, ঘুরতেই থাকে। এই ঘোরাটাই "মনে রাখা"।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 0 আর 1-এর electric signal নলের এক মাথায় শব্দের ঢেউ হয়ে ঢোকে।
   - ধাপ ২: ঢেউটি পারদ পার হয়ে অন্য মাথায় পৌঁছায়। সেখানে আবার electric signal হয় এবং জোরালো করা হয়।
   - ধাপ ৩: Signal-টি আবার শুরুতে পাঠানো হয়। এভাবে যতক্ষণ ঘোরে, data ততক্ষণ থাকে।
   - ধাপ ৪: EDSAC নামের মধ্যেই আছে "**Delay Storage**", মানে delay দিয়ে storage। তাই উত্তর Mercury Delay।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) আজকের RAM হলো semiconductor chip। এ রকম chip memory 1949 সালের অনেক পরের জিনিস।
   - (b) ROM মানে শুধু পড়া যায় এমন memory chip। এটিও পরের যুগের।
   - (d) "Registers Lines" নামে কোনো memory নেই। Register হলো CPU-র ভেতরের খুব ছোট জায়গা। সম্ভবত ছাপার সময় "Mercury Delay Lines"-এর "Lines" শব্দটি (d)-তে চলে এসেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Mercury delay line ব্যবহার করেছে: EDSAC, UNIVAC I।
   - Magnetic drum (ঘুরন্ত চৌম্বক ঢোল) ব্যবহার করেছে: IBM 650।
   - Magnetic core memory দেখা যায় second generation computer-এ।
   - EDSAC-এর memory-তে শুরুতে 512টি word রাখা যেত, পরে সেটি 1024 করা হয়।
   - EDSAC-এর logic চলত vacuum tube দিয়ে, তাই এটি first generation computer।

   </blockquote>
   </details>

11. **In which year were chips used inside the computer for the first time?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 928]*  
   (a) 1964  
   (b) 1974  
   (c) 1975  
   (d) 1981

   answer: a — 1964  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 1964।** Chip দিয়ে বানানো computer-এর যুগ, মানে third generation, বইয়ের হিসাবে শুরু হয় 1964 সালে।

   **আগে বেসিকটা বুঝি**

   **Chip**-এর আসল নাম **integrated circuit (IC)**। আগে প্রতিটি transistor (ছোট electronic switch) আলাদা আলাদা বসিয়ে তার দিয়ে জোড়া হতো। IC-তে অনেক transistor ও অন্য অংশ একটি ছোট silicon টুকরার উপর একসাথে বানানো হয়।

   - Jack Kilby 1958 সালে প্রথম কাজ করা IC দেখান।
   - Robert Noyce 1959 সালে silicon দিয়ে ব্যবহারযোগ্য IC বানান।

   Computer-কে "generation"-এ ভাগ করা হয় ভেতরের মূল যন্ত্রাংশ দেখে:

   ![চার generation-এর সময়রেখা: vacuum tube, transistor, IC বা chip, microprocessor; 1964 থেকে IC](images/computer-fundamental-generation-timeline-0134.svg)
   *সবুজ ঘরটি দেখুন: 1964 থেকে chip-এর যুগ।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Chip" মানে IC।
   - ধাপ ২: IC দিয়ে চেনা যায় third generation-কে।
   - ধাপ ৩: এই generation-এর প্রচলিত সময় 1964-1971। শুরুর সাল **1964**, যে বছর IBM System/360 ঘোষণা করা হয়।

   একটু সূক্ষ্ম কথা: System/360-এর ভেতরে পুরোপুরি এক টুকরার IC ছিল না, ছিল SLT নামের মিশ্র circuit। আবার 1961 সালেই আমেরিকার Air Force-এর জন্য IC দিয়ে পরীক্ষামূলক একটি যন্ত্র তৈরি হয়েছিল। তবু পরীক্ষায় third generation-এর শুরুর সাল 1964-ই ধরা হয়, আর অপশনে এর আগের কোনো সাল নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 1974-এ chip আর নতুন নয়, 1971 থেকেই microprocessor চলছে।
   - (c) 1975 সালে বাজারে আসে Altair 8800 personal computer।
   - (d) 1981 হলো IBM PC বাজারে আসার বছর।

   **পরীক্ষার জন্য মনে রাখুন**

   | Generation | সময় | মূল যন্ত্রাংশ |
   |---|---|---|
   | First | 1940-1956 | vacuum tube |
   | Second | 1956-1963 | transistor |
   | Third | 1964-1971 | IC (chip) |
   | Fourth | 1971 থেকে | microprocessor |

   - সালগুলো বইভেদে দু-এক বছর এদিক-ওদিক হয়, কিন্তু যন্ত্রাংশের ক্রম একই থাকে।

   </blockquote>
   </details>

12. **WWW (World Wide Web) এর জনক কে?** *[BPSC Senior Instructor (MEW) 2021 CMPCT 142 (ET: N/A)]*  
   (ক) বিল গেটস  
   (খ) স্টিভ জবস  
   (গ) টিম বার্নস লি.  
   (ঘ) জেফ বেজোফ

   answer: গ — টিম বার্নস লি.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) টিম বার্নস লি.।** তিনি 1989 সালে CERN-এ কাজ করার সময় World Wide Web-এর ধারণা দেন।

   **আগে বেসিকটা বুঝি**

   **WWW** বা **Web** হলো একে অপরের সাথে link করা অসংখ্য page-এর জাল। Browser দিয়ে আমরা এই page-গুলো দেখি। একটি page-এর link-এ click করলে আরেক page-এ যাওয়া যায়, এই ধরনের লেখাকে বলে **hypertext**।

   অনেকে Internet আর Web-কে এক ভাবেন, কিন্তু দুটি আলাদা:

   - **Internet** হলো পৃথিবীর computer-গুলোকে জোড়া দেওয়া network, অনেকটা রাস্তার মতো।
   - **Web** হলো সেই রাস্তায় চলা একটি সেবা। Email-ও এমন আরেকটি সেবা।

   **মনে রাখার সহজ উপায়**

   Tim Berners-Lee একজন ব্রিটিশ বিজ্ঞানী। CERN হলো Switzerland-এর Geneva-র কাছে পদার্থবিজ্ঞানের বড় গবেষণাকেন্দ্র। সেখানে নানা দেশের বিজ্ঞানীদের তথ্য ভাগ করে নেওয়ার সহজ উপায় দরকার ছিল। তাই তিনি March 1989-এ একটি প্রস্তাব লেখেন। 1990 সালের শেষ নাগাদ তাঁর হাতে তৈরি হয়ে যায় Web-এর সব মূল অংশ:

   - **HTML**: page লেখার ভাষা
   - **HTTP**: page আনা-নেওয়ার নিয়ম
   - **URL**: page-এর ঠিকানা
   - প্রথম browser ও প্রথম web server

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) বিল গেটস Microsoft-এর সহপ্রতিষ্ঠাতা।
   - (খ) স্টিভ জবস Apple-এর সহপ্রতিষ্ঠাতা।
   - (ঘ) জেফ বেজোস Amazon-এর প্রতিষ্ঠাতা। প্রশ্নে নামটি "বেজোফ" ছাপা হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Web-এর জনক: Tim Berners-Lee, প্রস্তাব 1989, স্থান CERN।
   - Internet-এর জনক: Vint Cerf ও Robert Kahn (TCP/IP-এর জন্য)।
   - Web সাধারণ মানুষের কাছে পৌঁছায় 1991 সালে।
   - **W3C** (World Wide Web Consortium) Web-এর standard ঠিক করে। Berners-Lee এটি গড়েন October 1994-এ।

   </blockquote>
   </details>

13. **________ was a chess-playing computer developed by IBM?** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. Bright Red  
   b. Deep Blue  
   c. Light Green  
   d. Dark Pink

   answer: b — Deep Blue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Deep Blue।** IBM-এর এই computer 1997 সালে দাবার বিশ্বচ্যাম্পিয়ন Garry Kasparov-কে হারায়।

   **আগে বেসিকটা বুঝি**

   দাবায় প্রতিটি চালের পর অনেক রকম পাল্টা চাল হতে পারে। তাই ভালো চাল বের করতে হলে সামনে কী কী ঘটতে পারে, তা যাচাই করতে হয়। Deep Blue ছিল ঠিক এই কাজের জন্য বানানো computer। এতে দাবার জন্য বিশেষ chip ছিল, আর 1997 সালের version প্রতি second-এ প্রায় 200 million (20 কোটি) অবস্থান যাচাই করতে পারত। তারপর সবচেয়ে লাভজনক চালটি বেছে নিত।

   **মনে রাখার সহজ উপায়**

   Kasparov আর Deep Blue দুবার মুখোমুখি হন:

   | সাল | স্থান | ফল |
   |---|---|---|
   | 1996 | Philadelphia | Kasparov জেতেন 4-2 |
   | 1997 | New York | Deep Blue জেতে 3.5-2.5 |

   সাধারণ tournament-এর সময়ের নিয়মে কোনো বর্তমান বিশ্বচ্যাম্পিয়নকে match-এ হারানো প্রথম computer এটিই। তাই **AI** (artificial intelligence, মানে যন্ত্রকে দিয়ে বুদ্ধির কাজ করানো)-এর ইতিহাসে ঘটনাটি বিখ্যাত।

   নামটা মনে রাখতে ভাবুন, IBM-এর ডাকনাম **"Big Blue"**। সেখান থেকেই নামে "Blue" এসেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Bright Red, (c) Light Green ও (d) Dark Pink শুধু রঙের নাম সাজিয়ে বানানো অপশন। এই নামে IBM-এর কোনো দাবা খেলার computer নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Deep Blue: IBM, দাবা, Kasparov, 1997।
   - **Watson**: এটিও IBM-এর, তবে দাবা নয়, প্রশ্নোত্তরের TV অনুষ্ঠান *Jeopardy!* জিতেছিল।
   - **AlphaGo**: Google DeepMind-এর, খেলত Go নামের board game।
   - Deep Blue প্রথম match হেরেছিল, দ্বিতীয়টি জিতেছিল। প্রশ্নে সাল চাইলে 1997।

   </blockquote>
   </details>

14. **How many bits are there in Unicode?** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. 8  
   b. 12  
   c. 16  
   d. 20

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 16।** Unicode শুরুতে 16 bit-এর code হিসেবেই তৈরি হয়েছিল, পরীক্ষায় সেটিই চাওয়া হয়।

   **আগে বেসিকটা বুঝি**

   Computer অক্ষর চেনে না, চেনে শুধু 0 আর 1। তাই প্রতিটি অক্ষরকে একটি নম্বর দিতে হয়। এই নম্বরের তালিকাকে বলে **character code**। যেমন ASCII-তে `A`-এর নম্বর 65।

   একটি **bit** মানে একটি 0 বা 1-এর ঘর। যত বেশি bit, তত বেশি আলাদা নম্বর বানানো যায়। 1 bit দিয়ে 2টি, 2 bit দিয়ে 4টি, আর n bit দিয়ে $2^n$টি।

   ASCII 7 bit-এর, তাই মাত্র $2^7 = 128$টি অক্ষর ধরে। ইংরেজির জন্য তা যথেষ্ট, কিন্তু বাংলা, আরবি, চীনা সব ধরাতে গেলে কুলায় না। **Unicode** বানানো হয় সব ভাষার প্রতিটি অক্ষরকে নিজস্ব একটি নম্বর দিতে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Unicode-এর প্রথম version (1991-1995) ছিল 16 bit-এর।
   - ধাপ ২: 16 bit-এ জায়গা হয় $2^{16} = 65{,}536$টি অক্ষরের।
   - ধাপ ৩: প্রশ্নের অপশনে তাই উত্তর **16**।

   আজকের অবস্থা একটু আলাদা। 1996 সালের Unicode 2.0 থেকে নম্বরের সীমা বাড়িয়ে `U+10FFFF` করা হয়েছে, যার জন্য 21 bit লাগে। অপশনে 21 নেই, তাই এখানে 16-ই ঠিক।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 8 bit হলো extended ASCII বা EBCDIC-এর মাপ, মোট 256টি অক্ষর।
   - (b) 12 bit-এর কোনো প্রচলিত character code নেই।
   - (d) 20 bit-ও Unicode-এর মাপ নয়। আজকের পুরো সীমার জন্য লাগে 21 bit।

   **পরীক্ষার জন্য মনে রাখুন**

   | Code | Bit | কতটি অক্ষর |
   |---|---|---|
   | ASCII | 7 | 128 |
   | Extended ASCII | 8 | 256 |
   | EBCDIC | 8 | 256 |
   | Unicode (মূল) | 16 | 65,536 |

   - এখন Unicode-এর মোট নম্বর বা code point 1,114,112টি।
   - **UTF-8** অক্ষরপ্রতি 1 থেকে 4 byte নেয়, web-এ এটিই সবচেয়ে বেশি চলে।
   - **UTF-16** নেয় 2 বা 4 byte, আর **UTF-32** সব সময় 4 byte।

   </blockquote>
   </details>

15. **When was first artificial satellite established?** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. 1940  
   b. 1960  
   c. 1950  
   d. 1957

   answer: d — 1957  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 1957।** প্রথম কৃত্রিম উপগ্রহ Sputnik 1 মহাকাশে যায় 4 October 1957-এ।

   **আগে বেসিকটা বুঝি**

   **Satellite** বা উপগ্রহ হলো এমন বস্তু, যা একটি গ্রহের চারদিকে ঘোরে। চাঁদ পৃথিবীর প্রাকৃতিক উপগ্রহ। আর মানুষ বানিয়ে rocket দিয়ে যেটি পাঠায়, সেটি **artificial satellite** বা কৃত্রিম উপগ্রহ। TV সম্প্রচার, আবহাওয়ার ছবি, GPS, সবই এমন satellite দিয়ে চলে।

   **মনে রাখার সহজ উপায়**

   Sputnik 1 পাঠায় Soviet Union (আজকের Russia ও আশপাশের দেশ)। এটি ছিল 58 cm চওড়া একটি চকচকে ধাতব বল, ওজন 83.6 kg, সাথে চারটি antenna। প্রতি 96 minute-এ একবার পৃথিবী ঘুরত আর radio-তে "বিপ বিপ" signal পাঠাত। প্রায় তিন মাস পর, January 1958-এ, বায়ুমণ্ডলে ঢুকে পুড়ে যায়।

   Soviet-রা এগিয়ে যাওয়ায় আমেরিকা চিন্তায় পড়ে। দুটি জিনিস তখন দ্রুত ঘটে:

   - January 1958-এ আমেরিকা পাঠায় নিজের প্রথম satellite **Explorer 1**।
   - February 1958-এ গড়ে **ARPA** নামের গবেষণা সংস্থা। এই সংস্থার ARPANET থেকেই পরে Internet-এর জন্ম।

   তাই মনে রাখুন: **57-তে Sputnik, 58-তে আমেরিকার জবাব**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1940-এ দ্বিতীয় বিশ্বযুদ্ধ চলছে, কোনো satellite ছিল না।
   - (c) 1950-এও কেউ কক্ষপথে কিছু পাঠাতে পারেনি।
   - (b) 1960-এর আগেই Sputnik 1 ও Explorer 1 চলে গেছে, তাই এটি "প্রথম" নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রথম কৃত্রিম উপগ্রহ: Sputnik 1, Soviet Union, 4 October 1957।
   - আমেরিকার প্রথম: Explorer 1, 31 January 1958।
   - বাংলাদেশের প্রথম: Bangabandhu Satellite-1, May 2018। এটি যোগাযোগ satellite, পাঠানো হয় SpaceX-এর Falcon 9 rocket-এ।

   </blockquote>
   </details>

16. **1 Terabyte ________ gigabyte in the decimal system?** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. 1000  
   b. 720  
   c. 1950  
   d. 1970

   answer: a — 1000  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 1000।** Decimal হিসাবে storage-এর প্রতি ধাপ উপরে উঠলে 1000 গুণ হয়, তাই 1 terabyte = 1000 gigabyte।

   **আগে বেসিকটা বুঝি**

   **Byte** হলো data মাপার একক, 1 byte = 8 bit। বড় মাপের জন্য byte-এর আগে শব্দ যোগ হয়, যেমন kilo, mega, giga, tera। এগুলো গোনার দুটি নিয়ম আছে:

   - **Decimal (SI) নিয়ম:** 10-এর ঘাত ধরে গোনা হয়। প্রতি ধাপে $10^3 = 1000$ গুণ। Hard disk কোম্পানিগুলো এভাবে মাপ লেখে।
   - **Binary নিয়ম:** 2-এর ঘাত ধরে গোনা হয়। প্রতি ধাপে $2^{10} = 1024$ গুণ। Windows-এ disk-এর মাপ দেখাতে এই হিসাব চলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে লেখা আছে "in the **decimal** system", তাই প্রতি ধাপে 1000 গুণ।
   - ধাপ ২: ক্রমটি হলো KB, MB, GB, TB। GB-এর ঠিক পরের ধাপ TB।
   - ধাপ ৩: মাঝে মাত্র এক ধাপ, তাই 1 TB = 1000 GB।

   মিলিয়ে দেখি: 1 TB = $10^{12}$ byte, 1 GB = $10^9$ byte।

   $$\frac{10^{12}}{10^{9}} = 10^{3} = 1000$$

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 720, (c) 1950 ও (d) 1970 এলোমেলো সংখ্যা। কোনোটিই 1000 বা 1024 নয়, তাই কোনো নিয়মেই মেলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | একক | Decimal | Binary |
   |---|---|---|
   | 1 KB | 1000 byte | 1024 byte |
   | 1 MB | 1000 KB | 1024 KB |
   | 1 GB | 1000 MB | 1024 MB |
   | 1 TB | 1000 GB | 1024 GB |

   - প্রশ্নে "decimal" থাকলে 1000, "binary" থাকলে 1024। কিছু না বললে অপশন দেখে ঠিক করুন, অনেক পরীক্ষায় 1024 ধরা হয়।
   - Binary মাপের আলাদা নামও আছে: KiB, MiB, GiB, TiB।
   - এই কারণেই 1 TB-এর নতুন disk Windows-এ প্রায় 931 GB দেখায়: $10^{12} \div 2^{30} \approx 931$।

   </blockquote>
   </details>

17. **English scientist ________ invented the World Wide Web in 1989.** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 150 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 969]*  
   a) Vint Cerf  
   b) Robert Elliot Kahn  
   c) Alan Turing  
   d) Tim Berners-Lee

   answer: d — Tim Berners-Lee  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Tim Berners-Lee।** এই ইংরেজ বিজ্ঞানী March 1989-এ CERN-এ বসে World Wide Web-এর প্রস্তাব লেখেন।

   **আগে বেসিকটা বুঝি**

   **World Wide Web** হলো browser দিয়ে দেখা যায়, এমন link করা page-এর বিশাল ভাণ্ডার। এটি চলে **Internet**-এর উপর, আর Internet হলো computer-এ computer-এ সংযোগের network। এই প্রশ্নের অপশনগুলো ঠিক এই পার্থক্যটাই পরীক্ষা করছে: কে Internet বানিয়েছেন আর কে Web।

   Web চলতে তিনটি জিনিস লাগে, তিনটিই Berners-Lee ঠিক করে দেন। ধরুন আপনি `http://example.com/news.html` লিখলেন:

   - পুরো লেখাটি **URL**, মানে page-এর ঠিকানা।
   - `http` হলো **HTTP**, মানে page আনার নিয়ম।
   - `news.html` ফাইলটি **HTML**-এ লেখা, মানে page সাজানোর ভাষায়।

   **মনে রাখার সহজ উপায়**

   প্রশ্নে তিনটি সূত্র আছে: "English scientist", "World Wide Web" এবং "1989"। CERN-এর বিজ্ঞানীদের মধ্যে তথ্য ভাগ করার জন্য Berners-Lee 1989 সালে প্রস্তাব দেন, 1990 সালের শেষে প্রথম browser আর server চালু করেন, 1991 সালে software-টি সবার জন্য ছাড়েন। তিনটি সাল পরপর: **89 প্রস্তাব, 90 তৈরি, 91 প্রকাশ**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Vint Cerf আমেরিকান। তিনি Internet-এর মূল নিয়ম TCP/IP-এর সহনির্মাতা, Web-এর নন।
   - (b) Robert Elliot Kahn-ও TCP/IP-এর সহনির্মাতা। Cerf ও Kahn-কে "Internet-এর জনক" বলা হয়।
   - (c) Alan Turing ইংরেজ বিজ্ঞানী ঠিকই, কিন্তু মারা যান 1954 সালে। তিনি computer science ও AI-এর পথিকৃৎ।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Father of the Web" = Tim Berners-Lee, "Father of the Internet" = Vint Cerf (ও Robert Kahn)।
   - Web-এর জন্মস্থান: CERN, Geneva।
   - Internet-এর পূর্বসূরি: ARPANET (1969)।
   - Berners-Lee 1994 সালে W3C গড়েন, যারা Web-এর standard বানায়।

   </blockquote>
   </details>

18. **Who is known as the first computer programmer?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 969], [Combined Bank Assistant Programmer 2020 NPU PreliAna 74]*  
   a) Alan Turing  
   b) Ada Lovelace  
   c) Charles Babbage  
   d) None of the above

   answer: b — Ada Lovelace  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Ada Lovelace।** 1843 সালে তিনি একটি যন্ত্রের জন্য ধাপে ধাপে হিসাবের নির্দেশ লিখে প্রকাশ করেন, যাকে প্রথম প্রকাশিত computer program ধরা হয়।

   **আগে বেসিকটা বুঝি**

   **Program** মানে যন্ত্রকে দেওয়া ধাপে ধাপে নির্দেশ। আর যিনি সেই নির্দেশ লেখেন, তিনি **programmer**। তাই programmer হতে হলে নিজে যন্ত্র বানাতে হয় না।

   1830-এর দশকে গণিতবিদ Charles Babbage একটি যন্ত্রের নকশা করেন, নাম **Analytical Engine**। চাকা-gear-এর এই যন্ত্র punched card থেকে নির্দেশ পড়ে নানা রকম হিসাব করতে পারত। তবে যন্ত্রটি শেষ পর্যন্ত বানানো হয়নি।

   **মনে রাখার সহজ উপায়**

   Ada Lovelace ছিলেন ইংরেজ গণিতবিদ। তিনি Analytical Engine নিয়ে লেখা একটি প্রবন্ধ অনুবাদ করেন, সাথে নিজের লম্বা টীকা যোগ করেন। শেষ টীকাটির নাম **Note G**। সেখানে দেখান, যন্ত্রটি কোন ধাপের পর কোন ধাপ করলে **Bernoulli number** (গণিতের একটি বিশেষ সংখ্যার সারি) বের হবে।

   যন্ত্রটাই ছিল না, তাই program-টি কখনো চালানো যায়নি। তবু নির্দেশটি সম্পূর্ণ ছিল।

   কিছু ইতিহাসবিদ বলেন, Babbage নিজেও আগে এমন নির্দেশ লিখেছিলেন, তবে প্রকাশ করেননি। তাই প্রচলিত উত্তর Ada Lovelace-ই।

   সহজ করে মনে রাখুন: **Babbage যন্ত্রের নকশা করেছেন, Ada তার program লিখেছেন।**

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Alan Turing অনেক পরের মানুষ (বিশ শতক)। তাঁকে আধুনিক computer science-এর জনক বলা হয়।
   - (c) Charles Babbage computer-এর জনক, কারণ নকশা তাঁর। "প্রথম programmer" খেতাবটি তাঁর নয়।
   - (d) উত্তর (b)-তে আছে, তাই "None of the above" হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রথম programmer: Ada Lovelace (1843, Note G, Bernoulli number)।
   - Computer-এর জনক: Charles Babbage।
   - আধুনিক computer science-এর জনক: Alan Turing।
   - **Ada** নামের programming language তাঁর নামেই রাখা।

   </blockquote>
   </details>

19. **All decimal values and integers are included in set of** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) whole numbers  
   B) natural numbers  
   C) real numbers  
   D) integers

   answer: C — real numbers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) real numbers।** Real number-এর দলে পূর্ণ সংখ্যা আর দশমিক সংখ্যা দুটোই পড়ে।

   **আগে বেসিকটা বুঝি**

   **Set** মানে একই রকম জিনিসের একটি দল। সংখ্যারও এমন কয়েকটি দল আছে, আর প্রতিটি বড় দলের ভেতরে ছোট দলটি পুরোপুরি থাকে:

   - **Natural number:** গোনার সংখ্যা, 1, 2, 3, ...
   - **Whole number:** ওগুলোর সাথে 0 যোগ, মানে 0, 1, 2, 3, ...
   - **Integer:** সাথে ঋণাত্মক সংখ্যাও, ..., −2, −1, 0, 1, 2, ...
   - **Rational number:** ভগ্নাংশ হিসেবে লেখা যায় এমন সংখ্যা, যেমন 0.5 = 1/2 বা 0.333... = 1/3
   - **Real number:** সব rational আর সব **irrational**। Irrational-এর দশমিক কখনো শেষ হয় না, আবার একই অংশ ঘুরেফিরেও আসে না, যেমন $\sqrt{2}$ = 1.41421... ও $\pi$ = 3.14159...

   ![একটির ভেতরে আরেকটি বাক্স: natural, whole, integer, rational, সবচেয়ে বাইরে real](images/computer-fundamental-number-sets-nested-0142.svg)
   *সবচেয়ে বাইরের সবুজ বাক্সটি দেখুন: বাকি সব দল এর ভেতরে।*

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্ন চায় এমন দল, যাতে **সব দশমিক** এবং **সব integer** আছে। কয়েকটি সংখ্যা দিয়ে পরীক্ষা করি:

   | সংখ্যা | Natural | Whole | Integer | Real |
   |---|---|---|---|---|
   | 7 | আছে | আছে | আছে | আছে |
   | 0 | নেই | আছে | আছে | আছে |
   | −3 | নেই | নেই | আছে | আছে |
   | 2.5 | নেই | নেই | নেই | আছে |

   শুধু শেষ column-এ সব ঘরে "আছে"। তাই উত্তর real numbers।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Whole number-এ −3 নেই, 2.5-ও নেই।
   - (B) Natural number-এ 0, ঋণাত্মক বা দশমিক, কোনোটাই নেই।
   - (D) Integer-এ দশমিক নেই। প্রশ্নে দশমিকও চাওয়া হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: Natural ⊂ Whole ⊂ Integer ⊂ Rational ⊂ Real। এখানে ⊂ মানে "এর ভেতরে থাকে"।
   - $\sqrt{2}$, $\sqrt{3}$, $\pi$, $e$ irrational, কিন্তু real।
   - Programming-এ integer রাখা হয় `int`-এ, দশমিক সংখ্যা রাখা হয় `float` বা `double`-এ।

   </blockquote>
   </details>

20. **Who invented QWERTY keyboard?** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 238 (ET: N/A)]*  
   A) Steve jobs  
   B) Christopher Latham Sholes  
   C) Brain Sams  
   D) Anderson Palimar

   answer: B — Christopher Latham Sholes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Christopher Latham Sholes।** 1870-এর দশকের শুরুতে নিজের typewriter-এর জন্য তিনি QWERTY সাজটি তৈরি করেন।

   **আগে বেসিকটা বুঝি**

   আপনার keyboard-এর অক্ষরের সবচেয়ে উপরের সারিটি বাম দিক থেকে পড়ুন: **Q, W, E, R, T, Y**। এই ছয়টি অক্ষর থেকেই সাজটির নাম **QWERTY**।

   ![QWERTY keyboard-এর অক্ষরের সাজ](images/computer-fundamental-qwerty-keyboard-layout.png)
   *উপরের অক্ষরের সারির প্রথম ছয়টি key দেখুন।*

   এই সাজ computer-এর চেয়ে অনেক পুরোনো। এটি এসেছে **typewriter** থেকে, মানে যে যন্ত্রে key চাপলে একটি ধাতব হাত (typebar) কাগজে গিয়ে অক্ষর ছাপে।

   **মনে রাখার সহজ উপায়**

   প্রথমে key-গুলো অনেকটা ABC ক্রমে ছিল। মুশকিল হলো, পাশাপাশি দুটি key দ্রুত চাপলে ধাতব হাত দুটি একে অপরের সাথে আটকে যেত। প্রচলিত ব্যাখ্যা হলো, Sholes ও তাঁর সঙ্গীরা তাই বারবার পরীক্ষা করে সাজ বদলান, যাতে একসাথে বেশি আসা অক্ষরগুলো দূরে থাকে। কারণটি নিয়ে ইতিহাসবিদদের মধ্যে অবশ্য ভিন্নমতও আছে।

   - 1868: Sholes ও সঙ্গীরা typewriter-এর patent পান।
   - 1873: Remington কোম্পানি যন্ত্রটি বানানোর দায়িত্ব নেয়।
   - 1874: *Sholes and Glidden* typewriter বাজারে আসে।

   পরে computer-এর keyboard-ও একই সাজ নিয়ে নেয়, কারণ মানুষ তাতেই অভ্যস্ত ছিল।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Steve Jobs Apple-এর সহপ্রতিষ্ঠাতা। QWERTY তাঁর জন্মেরও বহু আগের।
   - (C) Brain Sams ও (D) Anderson Palimar নামে keyboard আবিষ্কারের সাথে যুক্ত কারও কথা জানা যায় না, শুধু অপশন ভরাতে দেওয়া।

   **পরীক্ষার জন্য মনে রাখুন**

   - QWERTY = Christopher Latham Sholes, typewriter, 1870-এর দশক।
   - অন্য সাজ: **Dvorak** (দ্রুত লেখার জন্য), **AZERTY** (France), **QWERTZ** (Germany)।
   - Keyboard একটি input device।

   </blockquote>
   </details>

21. **Which of the following is the smallest size in the list?** *[Combined Bank Senior Officer (IT) 2018 CMPCT 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1030]*  
   A) Zettabyte  
   B) Gigabyte  
   C) Petabyte  
   D) Terabyte

   answer: B — Gigabyte  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Gigabyte।** চারটি এককের মধ্যে gigabyte সবার আগে আসে, তাই এটিই সবচেয়ে ছোট।

   **আগে বেসিকটা বুঝি**

   Computer-এ data মাপা হয় **byte**-এ। একটি ইংরেজি অক্ষর রাখতে সাধারণত 1 byte লাগে। বড় মাপের জন্য byte-এর আগে একটি শব্দ বসে, আর প্রতিটি নতুন শব্দ মানে আগেরটির 1000 গুণ (binary হিসাবে 1024 গুণ)।

   ভাবুন টাকার মতো: হাজার, লাখ, কোটি। নামের ক্রম জানলেই ছোট-বড় বলা যায়, আলাদা করে হিসাব লাগে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: পুরো ক্রমটি লিখি: KB, MB, **GB**, **TB**, **PB**, EB, **ZB**, YB। মোটা অক্ষরের চারটি অপশনে আছে।
   - ধাপ ২: byte-এ বদলে দেখি:

   | একক | কত byte (decimal) | GB-এর কত গুণ |
   |---|---|---|
   | Gigabyte (GB) | $10^9$ | 1 |
   | Terabyte (TB) | $10^{12}$ | 1,000 |
   | Petabyte (PB) | $10^{15}$ | 1,000,000 |
   | Zettabyte (ZB) | $10^{21}$ | 1,000,000,000,000 |

   - ধাপ ৩: সবচেয়ে ছোট ঘাত 9, সেটি gigabyte-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Zettabyte এই তালিকার সবচেয়ে **বড়**।
   - (C) Petabyte = 1000 TB, তাই terabyte-এর চেয়েও বড়।
   - (D) Terabyte = 1000 GB, gigabyte-এর ঠিক পরের ধাপ।

   **পরীক্ষার জন্য মনে রাখুন**

   - ছোট থেকে বড়: bit, nibble (4 bit), byte (8 bit), KB, MB, GB, TB, PB, EB, ZB, YB।
   - ঘাত প্রতি ধাপে 3 করে বাড়ে: K = 3, M = 6, G = 9, T = 12, P = 15, E = 18, Z = 21, Y = 24।
   - 2022 সালে আরও বড় দুটি নাম যোগ হয়েছে: ronna ($10^{27}$) ও quetta ($10^{30}$)।
   - প্রশ্নে "smallest" না "largest" চেয়েছে, আগে সেটা দেখে নিন।

   </blockquote>
   </details>

22. **Microprocessor is used first in which generation computers?** *[DESCO Assistant Engineer (CSE) 2016 CMPCT 257 (ET: N/A)]*  
   a. Second generation  
   b. Third generation  
   c. Fourth generation  
   d. Fifth generation

   answer: c — Fourth generation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Fourth generation।** Microprocessor আসে 1971 সালে, আর সেখান থেকেই fourth generation computer শুরু।

   **আগে বেসিকটা বুঝি**

   **CPU** হলো computer-এর যে অংশ হিসাব করে আর নির্দেশ মেনে কাজ চালায়। আগে একটি CPU বানাতে অনেক আলাদা যন্ত্রাংশ বা অনেকগুলো chip লাগত। **Microprocessor** মানে পুরো CPU-টি **একটিমাত্র chip**-এ।

   এই পর্যন্ত আসতে যন্ত্রাংশ ধাপে ধাপে ছোট হয়েছে:

   - প্রথমে **vacuum tube**: কাচের নল, একটি নল একটি switch-এর কাজ করে।
   - তারপর **transistor**: একই কাজ, আকারে অনেক ছোট।
   - তারপর **IC** বা chip: এক টুকরায় অনেকগুলো transistor।
   - শেষে **microprocessor**: এক chip-এ পুরো CPU।

   প্রতিটি ধাপ এক একটি generation।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: উপরের তালিকায় microprocessor আছে চার নম্বরে, তাই **fourth** generation।
   - ধাপ ২: সাল দিয়ে মিলাই। প্রথম বাণিজ্যিক microprocessor **Intel 4004** বের হয় 15 November 1971-এ। Fourth generation-ও ধরা হয় 1971 থেকে।
   - ধাপ ৩: নামেও মিল আছে: **4**004 এবং **4**th generation।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Second generation-এ ছিল আলাদা আলাদা transistor।
   - (b) Third generation-এ ছিল IC, কিন্তু একটি IC-তে তখন পুরো CPU ধরত না।
   - (d) Fifth generation বলতে AI-ভিত্তিক computer বোঝানো হয়। Microprocessor তার আগেই এসে গেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Generation | সময় (প্রায়) | মূল যন্ত্রাংশ | উদাহরণ |
   |---|---|---|---|
   | First | 1940-1956 | vacuum tube | ENIAC, IBM 650 |
   | Second | 1956-1963 | transistor | IBM 1401, IBM 1620 |
   | Third | 1964-1971 | IC | IBM System/360 |
   | Fourth | 1971 থেকে | microprocessor | IBM PC, Apple II |
   | Fifth | বর্তমান ও ভবিষ্যৎ | AI | গবেষণাধীন |

   - Intel 4004 ছিল 4 bit-এর, এতে transistor ছিল প্রায় 2,300টি।
   - Fourth generation-এর সাথে জড়িত শব্দ: LSI, VLSI (এক chip-এ বহু হাজার transistor), personal computer।

   </blockquote>
   </details>

23. **On which aspect the analog computers are better than digital?** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 240 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1047], [NPU PreliAna clouditorg exam]*  
   A) Speed  
   B) Accuracy  
   C) Reliability  
   D) Automatic

   answer: A — Speed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Speed।** Analog computer ধাপে ধাপে গোনে না, পুরো হিসাব একসাথে হয়ে যায়, তাই নিজের ধরনের কাজে এটি দ্রুত।

   **আগে বেসিকটা বুঝি**

   **Analog** মানে যা একটানা বদলায়, মাঝে কোনো ফাঁক নেই। যেমন পারদের thermometer: পারদ 36 থেকে 37-এ ওঠার সময় মাঝের সব মান পার হয়। **Analog computer** এভাবে voltage-এর মতো একটানা পরিমাণ দিয়ে সংখ্যা বোঝায়।

   **Digital** মানে আলাদা আলাদা ধাপ। **Digital computer** সবকিছু 0 আর 1-এ ভেঙে একটার পর একটা ধাপে হিসাব করে।

   ![বামে analog signal-এর মসৃণ ঢেউ, ডানে digital signal-এর 0 আর 1-এর ধাপ](images/computer-fundamental-analog-vs-digital-signal-0146.svg)
   *বামের ঢেউ মসৃণ, ডানেরটি শুধু 0 আর 1-এ লাফায়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Analog computer-এ circuit-টাকেই সমীকরণের মতো করে সাজানো হয়। Input voltage দিলে output voltage-ই উত্তর।
   - ধাপ ২: সব অংশ একই সময়ে (parallel) কাজ করে, তাই ফল প্রায় সাথে সাথে পাওয়া যায়। এই কারণে differential equation বা simulation-এ পুরোনো digital computer-এর চেয়ে এটি অনেক দ্রুত ছিল।
   - ধাপ ৩: কিন্তু voltage মাপতে সামান্য ভুল থাকেই। সাধারণত 3-4টি অঙ্ক পর্যন্ত ঠিক পাওয়া যায়। তাই accuracy-তে analog এগিয়ে নেই।

   চারটি অপশনের মধ্যে শুধু speed-এই analog জিততে পারে। তবে মনে রাখবেন, সাধারণ কাজে আজকের digital computer দ্রুত, আর কিছু বইয়ের তালিকায় digital-কেই বেশি দ্রুত লেখা থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Accuracy: digital-এ মান 0 আর 1, তাই মাপার ভুল ঢোকে না। এখানে digital এগিয়ে।
   - (C) Reliability: তাপমাত্রা বা noise-এ analog-এর ফল নড়ে যায়, digital-এর সহজে নয়।
   - (D) Automatic: program বদলে নানা কাজ নিজে নিজে করানো digital-এ সহজ। Analog-এ নতুন কাজে অনেক সময় circuit নতুন করে সাজাতে হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Analog | Digital |
   |---|---|---|
   | Data | একটানা | 0 ও 1 |
   | Accuracy | কম | বেশি |
   | উদাহরণ | কাঁটাওয়ালা speedometer, slide rule | PC, calculator |

   - **Hybrid computer** দুটির মিশ্রণ: analog-এর গতি আর digital-এর accuracy।

   </blockquote>
   </details>

24. **How many numbers could ENIAC store in its internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 240 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1047]*  
   A) 100  
   B) 20  
   C) 80  
   D) 40

   answer: B — 20  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) 20।** ENIAC-এর ভেতরে সংখ্যা রাখার ঘর ছিল 20টি, প্রতি ঘরে একটি করে সংখ্যা।

   **আগে বেসিকটা বুঝি**

   **Internal memory** মানে computer-এর নিজের ভেতরের জায়গা, যেখানে হিসাবের সময় সংখ্যা রাখা হয়। আজকের computer-এ এই কাজ করে RAM, যেখানে কোটি কোটি সংখ্যা ধরে।

   ENIAC (1945) ছিল প্রথম general-purpose electronic computer। তাতে RAM-এর মতো আলাদা memory ছিল না। ছিল **accumulator**। এটি একই সাথে দুটি কাজ করত: একটি সংখ্যা **ধরে রাখত**, আবার নতুন সংখ্যা এলে তার সাথে **যোগ করত**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ENIAC-এ accumulator ছিল 20টি।
   - ধাপ ২: প্রতিটিতে থাকত 1টি সংখ্যা, 10 অঙ্কের, সাথে plus বা minus চিহ্ন।
   - ধাপ ৩: তাই একসাথে রাখা যেত 20 × 1 = **20টি** সংখ্যা।

   এত কম জায়গায় data আর program দুটো রাখা যেত না। তাই program দিতে হতো switch ঘুরিয়ে আর তার (cable) লাগিয়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 100 সংখ্যাটির একটি কারণ আছে। 1953 সালে ENIAC-এ 100 word-এর আলাদা core memory যোগ করা হয়। কিন্তু সেটি মূল internal memory নয়, আট বছর পরে লাগানো অংশ।
   - (C) 80 আর (D) 40 ENIAC-এর accumulator-এর সংখ্যা নয়, শুধু বিভ্রান্ত করতে দেওয়া।

   **পরীক্ষার জন্য মনে রাখুন**

   - ENIAC: 20 accumulator, প্রতিটিতে 10 অঙ্কের decimal সংখ্যা।
   - হিসাব করত **decimal**-এ, binary-তে নয়।
   - প্রায় 18,000 vacuum tube, ওজন প্রায় 30 টন, first generation।
   - বানিয়েছেন Mauchly ও Eckert, University of Pennsylvania।
   - Program memory-তে রাখার (stored program) ধারণা আসে পরের computer **EDVAC**-এর নকশায়।

   </blockquote>
   </details>

25. **Which of the following is a class of computers based on model?** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1048]*  
   A) Digital Computers  
   B) Hybrid Computers  
   C) Analog Computers  
   D) AT Computers

   answer: D — AT Computers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) AT Computers।** XT, AT ও PS/2 হলো IBM-এর personal computer-এর model-এর নাম, তাই model ধরে ভাগ করলে AT পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   একই জিনিসকে নানা দিক থেকে ভাগ করা যায়। যেমন গাড়িকে ভাগ করা যায় জ্বালানি দিয়ে (petrol, electric), আবার model-এর নাম দিয়েও। Computer-এর ভাগও এমন:

   | কী দেখে ভাগ | ভাগগুলো |
   |---|---|
   | কীভাবে কাজ করে | Analog, Digital, Hybrid |
   | আকার ও ক্ষমতা | Micro, Mini, Mainframe, Super |
   | Model | XT, AT, PS/2 |

   তৃতীয় সারির নামগুলো এসেছে IBM-এর personal computer থেকে:

   - **XT** (1983): Intel 8088 processor।
   - **AT** (1984): Intel 80286 processor। AT বলতে সাধারণত "Advanced Technology" ধরা হয়।
   - **PS/2** (1987): Personal System/2, IBM-এর PC-র দ্বিতীয় প্রজন্ম।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন "based on **model**", মানে কোন নামটি একটি model-এর।
   - ধাপ ২: Digital, Hybrid, Analog তিনটিই বলে computer **কীভাবে** data নিয়ে কাজ করে। তিনটি একই দলের।
   - ধাপ ৩: দলছাড়া একটিই, **AT**। সেটিই model-এর নাম।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Digital computer 0 আর 1 দিয়ে কাজ করে। এটি কাজের ধরন, model নয়।
   - (B) Hybrid computer analog ও digital দুটির মিশ্রণ। এটিও কাজের ধরন।
   - (C) Analog computer voltage-এর মতো একটানা মান দিয়ে কাজ করে। এটিও কাজের ধরন।

   **পরীক্ষার জন্য মনে রাখুন**

   - AT-র সাথে মিলিয়ে রাখুন 80286 আর 16 bit bus। XT-র সাথে 8088 আর 8 bit bus।
   - গোলাকার keyboard ও mouse port-কে এখনো "PS/2 port" বলে, নামটি এসেছে IBM PS/2 থেকেই।
   - এমন প্রশ্নে তিনটি অপশন এক দলের হলে চতুর্থটিই সাধারণত উত্তর।

   </blockquote>
   </details>

26. **Which of the following is not true?** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1048]*  
   A) Transistors are much smaller  
   B) Transistors produce low heat  
   C) Transistors were less reliable  
   D) Transistors were used in radios and other electronic devices

   answer: C — Transistors were less reliable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Transistors were less reliable।** প্রশ্নে **ভুল** কথাটি চাওয়া হয়েছে, আর এটিই ভুল: transistor আগের যন্ত্রাংশের চেয়ে বেশি নির্ভরযোগ্য ছিল।

   **আগে বেসিকটা বুঝি**

   Computer-এর ভেতরে অসংখ্য ছোট switch থাকে, যেগুলো বিদ্যুৎ চালু-বন্ধ করে 0 আর 1 বানায়।

   - প্রথম যুগে switch ছিল **vacuum tube**। এটি কাচের নল, ভেতরে গরম তার থাকে। তাই খুব তাপ হতো, বিদ্যুৎ লাগত বেশি, আর bulb-এর মতো প্রায়ই কেটে যেত।
   - পরে আসে **transistor**। এটি semiconductor (যেমন silicon) দিয়ে বানানো ছোট একটি শক্ত টুকরা। ভেতরে গরম করার তার নেই, ভাঙার মতো কাচও নেই।

   **Reliable** মানে যার উপর ভরসা করা যায়, মানে সহজে নষ্ট হয় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**not** true" আছে, তাই মিথ্যা বাক্যটি খুঁজব।
   - ধাপ ২: Vacuum tube-এর সাথে তুলনা করি:

   | বিষয় | Vacuum tube | Transistor |
   |---|---|---|
   | আকার | বড় | অনেক ছোট |
   | তাপ | বেশি | কম |
   | বিদ্যুৎ খরচ | বেশি | কম |
   | নষ্ট হওয়া | ঘন ঘন | কম |

   - ধাপ ৩: শেষ সারি বলছে transistor **more** reliable। তাই "less reliable" কথাটি মিথ্যা।

   **বাকি অপশনগুলো কেন ভুল**

   এগুলো সত্য বাক্য, তাই উত্তর হতে পারে না।

   - (A) Transistor সত্যিই অনেক ছোট।
   - (B) গরম করার তার নেই, তাই তাপ কম হয়।
   - (D) Radio-তে ব্যবহার হয়েছে। Regency TR-1 নামের প্রথম বাজারজাত pocket transistor radio আসে 1954 সালে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Transistor আবিষ্কার: Bell Labs, 1947। আবিষ্কারক John Bardeen, Walter Brattain ও William Shockley। তাঁরা 1956 সালে Nobel পান।
   - Transistor দিয়ে চেনা যায় **second generation** computer-কে।
   - প্রশ্নে "not", "false" বা "except" দেখলে দাগ দিয়ে নিন, তাড়াহুড়ায় সত্য বাক্য বেছে ফেলার ভুল সবচেয়ে বেশি হয়।

   </blockquote>
   </details>

27. **Which was the most popular first-generation computer?** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1048]*  
   A) IBM 1650  
   B) IBM 360  
   C) IBM 1130  
   D) IBM 650

   answer: D — IBM 650  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) IBM 650।** 1950-এর দশকে এটিই ছিল সবচেয়ে জনপ্রিয় computer, আর এটি first generation-এর।

   **আগে বেসিকটা বুঝি**

   **First generation computer** চেনার উপায় হলো **vacuum tube**, মানে কাচের নলের মতো electronic switch। সময়টা মোটামুটি 1940 থেকে 1956। তখন বেশির ভাগ computer এক-দুটি করে বানানো হতো, দাম ছিল আকাশছোঁয়া।

   IBM 650 ছিল আলাদা। এটি তুলনায় সস্তা, আর কারখানায় অনেকগুলো করে বানানো হতো। তাই বিশ্ববিদ্যালয় ও ব্যবসা প্রতিষ্ঠান এটি কিনতে পেরেছিল।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে দুটি শর্ত: **first generation** হতে হবে, আবার **সবচেয়ে জনপ্রিয়** হতে হবে।

   - ধাপ ১: সাল মিলিয়ে দেখি কোনটি first generation-এর:

   | Model | সাল | যন্ত্রাংশ | Generation |
   |---|---|---|---|
   | IBM 650 | ঘোষণা 1953, চালু 1954 | vacuum tube | First |
   | IBM 360 | 1964 | SLT circuit | Third |
   | IBM 1130 | 1965 | SLT circuit | Third |

   - ধাপ ২: শুধু IBM 650-ই এই যুগের। এটি 1950-এর দশকের সবচেয়ে জনপ্রিয় computer ছিল। দুটি শর্তই মিলল।

   SLT হলো IBM-এর এক ধরনের ছোট মিশ্র circuit, IC-র আগের রূপ।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) IBM 1650 নামে পরিচিত কোনো model নেই। 650-এর সামনে 1 বসিয়ে বিভ্রান্ত করা হয়েছে।
   - (B) IBM 360 খুব বিখ্যাত, তবে third generation-এর।
   - (C) IBM 1130 এসেছে 1965 সালে, first generation শেষ হওয়ার অনেক পরে।

   **পরীক্ষার জন্য মনে রাখুন**

   - IBM 650-এর memory ছিল **magnetic drum**, মানে চৌম্বক প্রলেপ দেওয়া ঘুরন্ত ঢোল। এতে 1,000 থেকে 4,000 word ধরত।
   - First generation: ENIAC, UNIVAC I, IBM 650।
   - Third generation বলতে সবার আগে IBM System/360 মনে করুন।
   - UNIVAC I (1951) প্রথম commercial, আর IBM 650 সবচেয়ে জনপ্রিয়। দুটি গুলিয়ে ফেলবেন না।

   </blockquote>
   </details>

28. **Which of the following is not a form of data?** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1049]*  
   A) Numbers and characters  
   B) images  
   C) sound  
   D) None of this

   answer: D — None of this  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) None of this।** সংখ্যা, অক্ষর, ছবি, শব্দ সবই data, তাই "data নয়" এমন কিছু অপশনে নেই।

   **আগে বেসিকটা বুঝি**

   **Data** মানে কাঁচা তথ্য, যা computer নিতে, রাখতে ও কাজে লাগাতে পারে। যেমন শুধু "85" একটি data। এটি বয়স, নম্বর না তাপমাত্রা, তা বোঝা যায় না। যখন সাজিয়ে বলি "রহিম গণিতে 85 পেয়েছে", তখন তা অর্থ পায়, নাম হয় **information**।

   Computer-এর ভেতরে সব data-ই শেষ পর্যন্ত 0 আর 1 হয়ে যায়:

   | Data-র রূপ | কীভাবে 0 ও 1 হয় | File-এর উদাহরণ |
   |---|---|---|
   | সংখ্যা ও অক্ষর | প্রতিটি অক্ষরের একটি code নম্বর থাকে | `.txt` |
   | ছবি | ছবিকে ছোট ছোট বিন্দুতে (pixel) ভেঙে প্রতিটির রং নম্বরে লেখা হয় | `.jpg`, `.png` |
   | শব্দ | প্রতি second-এ বহুবার ঢেউয়ের উচ্চতা মেপে লেখা হয় | `.mp3`, `.wav` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চায় কোনটি data-র রূপ **নয়**।
   - ধাপ ২: A, B, C তিনটিই উপরের table-এ আছে, মানে তিনটিই data।
   - ধাপ ৩: তাই "নয়" এমন কেউ নেই। উত্তর "None of this", মানে "এদের কোনোটিই নয়"।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Numbers and characters হলো data-র সবচেয়ে চেনা রূপ।
   - (B) Images-ও data। মোবাইলে তোলা ছবিও file হিসেবে জায়গা নেয়।
   - (C) Sound-ও data। গানের file তারই উদাহরণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Data → processing → information।
   - Video-ও data: পরপর অনেক ছবি, সাথে শব্দ।
   - Data-র সবচেয়ে ছোট একক bit, আর 8 bit = 1 byte।
   - "Not" আর "None of these" একসাথে থাকলে একটি একটি করে অপশন যাচাই করুন।

   </blockquote>
   </details>

29. **Which is equivalent is 1GB?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 261 (ET: N/A)]*  
   A) 1e+4B  
   B) 1e+6B  
   C) 1e+8B  
   D) 1e+9B

   answer: D — 1e+9B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 1e+9B।** 1 GB মানে একশ কোটি byte, আর 1e+9 লিখলে ঠিক সেই সংখ্যাটাই বোঝায়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে দুটি জিনিস বুঝতে হবে।

   **1e+9 কী?** বড় সংখ্যায় অনেক শূন্য থাকে, তাই calculator ও program সেগুলো ছোট করে লেখে। `e+9` মানে "গুণ 10-এর ঘাত 9", অর্থাৎ 1-এর পরে 9টি শূন্য।

   $$1e{+}9 = 1 \times 10^9 = 1{,}000{,}000{,}000$$

   শেষের `B` মানে byte, data মাপার একক।

   **GB কী?** Giga মানে $10^9$। তাই 1 GB = $10^9$ byte।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 1 KB = 1000 byte, মানে 3টি শূন্য।
   - ধাপ ২: 1 MB = 1000 KB, আরও 3টি শূন্য, মোট 6টি।
   - ধাপ ৩: 1 GB = 1000 MB, আরও 3টি শূন্য, মোট 9টি।
   - ধাপ ৪: 9টি শূন্য মানে **1e+9 B**।

   Binary হিসাব ধরলে 1 GB = $2^{30}$ = 1,073,741,824 byte, মানে প্রায় 1.07e+9। তখনও সবচেয়ে কাছের অপশন 1e+9।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 1e+4 B = 10,000 byte, মাত্র 10 KB।
   - (B) 1e+6 B = দশ লাখ byte, এটি 1 MB।
   - (C) 1e+8 B = 100 MB, 1 GB-এর দশ ভাগের এক ভাগ।

   **পরীক্ষার জন্য মনে রাখুন**

   | একক | Decimal | Binary |
   |---|---|---|
   | 1 KB | 1e+3 B | $2^{10}$ B |
   | 1 MB | 1e+6 B | $2^{20}$ B |
   | 1 GB | 1e+9 B | $2^{30}$ B |
   | 1 TB | 1e+12 B | $2^{40}$ B |

   - `e+n` মানে 1-এর পরে n টি শূন্য। আর `e-n` মানে ছোট সংখ্যা, যেমন 1e-3 = 0.001।
   - বড় `B` = byte, ছোট `b` = bit। 1 GB = 8 Gb।

   </blockquote>
   </details>

30. **CPU, ________ are the basic components of a computer system.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 261 (ET: N/A)]*  
   a. Keyboard and monitor  
   b. Main memory and I/O devices  
   c. Keyboard and I/O devices  
   d. Main memory and monitor

   answer: b — Main memory and I/O devices  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Main memory and I/O devices।** CPU, main memory আর I/O device, এই তিনটি মিলেই একটি computer সম্পূর্ণ হয়।

   **আগে বেসিকটা বুঝি**

   একটি রান্নাঘরের কথা ভাবুন। রাঁধুনি কাজ করেন, টেবিলে দরকারি জিনিস হাতের কাছে থাকে, আর দরজা দিয়ে বাজার ঢোকে ও খাবার বের হয়। Computer-ও তেমন:

   - **CPU** (Central Processing Unit) হলো রাঁধুনি। এর ভেতরে **ALU** হিসাব ও তুলনা করে, আর **Control Unit** ঠিক করে কখন কী হবে।
   - **Main memory** হলো টেবিল। যে program ও data নিয়ে এখন কাজ চলছে, তা এখানে থাকে। এটি মূলত RAM।
   - **I/O device** হলো দরজা। I মানে input, যেমন keyboard, mouse। O মানে output, যেমন monitor, printer।

   ![Computer-এর block diagram: input unit, CPU, output unit, main memory ও secondary storage](images/computer-fundamental-functional-units-block-diagram.webp)
   *মাঝের CPU-কে দেখুন: একদিকে input, অন্যদিকে output, নিচে memory।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে CPU দেওয়াই আছে। বাকি দুটি মূল অংশ বসাতে হবে।
   - ধাপ ২: বাকি থাকে memory আর I/O।
   - ধাপ ৩: দুটিই একসাথে আছে শুধু (b)-তে।

   এই তিন অংশের নকশার নাম **von Neumann architecture**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Keyboard ও monitor দুটিই I/O device-এর উদাহরণ। Memory বাদ পড়ে গেছে।
   - (c) Keyboard নিজেই একটি I/O device, তাই একই জিনিস দুবার বলা হলো। এখানেও memory নেই।
   - (d) Main memory আছে, কিন্তু monitor শুধু output-এর একটি উদাহরণ। Input দেওয়ার কিছু নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - CPU = ALU + Control Unit + register (CPU-র ভেতরের খুব ছোট ও দ্রুত জায়গা)।
   - Main memory-র RAM **volatile**, মানে বিদ্যুৎ গেলে data মুছে যায়।
   - Hard disk ও SSD হলো secondary storage, এগুলো main memory নয়।
   - অংশগুলো জোড়া থাকে **bus** দিয়ে। Bus তিন রকম: data bus, address bus, control bus।

   </blockquote>
   </details>

31. **Who among the following is associated with the invention of computer?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 269 (ET: N/A)]*  
   a. Edison  
   b. Babbage  
   c. Mac Millen  
   d. Rangabhashyam

   answer: b — Babbage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Babbage।** Charles Babbage প্রথম এমন যন্ত্রের নকশা করেন, যা আজকের computer-এর মতো নির্দেশ মেনে নানা হিসাব করতে পারে।

   **আগে বেসিকটা বুঝি**

   Calculator আর computer-এর পার্থক্য কোথায়? Calculator শুধু যে বোতাম চাপেন সেই হিসাব করে। **Computer**-কে আগে থেকে নির্দেশের তালিকা (program) দেওয়া যায়, তারপর সে নিজে নিজে ধাপে ধাপে কাজ করে।

   Babbage ছিলেন উনিশ শতকের ইংরেজ গণিতবিদ। তিনি দুটি যন্ত্রের নকশা করেন:

   - **Difference Engine** (1820-এর দশক): গণিতের table বানানোর যন্ত্র। কাজ একটাই।
   - **Analytical Engine** (1837): নানা কাজের যন্ত্র, program দিয়ে চালানো যায়।

   **মনে রাখার সহজ উপায়**

   Analytical Engine-এর অংশগুলো আজকের computer-এর সাথে প্রায় হুবহু মেলে:

   | Analytical Engine | কাজ | আজকের নাম |
   |---|---|---|
   | Mill | হিসাব করা | CPU |
   | Store | সংখ্যা রাখা | Memory |
   | Punched card (ফুটো করা কার্ড) | নির্দেশ ও data দেওয়া | Program ও input |

   এতে শর্ত দেখে পথ বদলানো আর একই কাজ বারবার করার ব্যবস্থাও ভাবা ছিল। টাকার অভাব ও নানা ঝামেলায় যন্ত্রটি তাঁর জীবনে শেষ হয়নি। কিন্তু ধারণাটা ছিল সম্পূর্ণ, তাই তাঁকে **computer-এর জনক** বলা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Edison বৈদ্যুতিক বাতি ও phonograph (শব্দ ধারণের যন্ত্র)-এর জন্য বিখ্যাত।
   - (c) Mac Millen নামে computer আবিষ্কারের সাথে যুক্ত পরিচিত কেউ নেই।
   - (d) Rangabhashyam-এর নামও computer আবিষ্কারের ইতিহাসে পাওয়া যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Computer-এর জনক: Charles Babbage।
   - প্রথম programmer: Ada Lovelace। তিনি Babbage-এর Analytical Engine-এর জন্যই program লিখেছিলেন।
   - আধুনিক computer science-এর জনক: Alan Turing।
   - Stored program-এর ধারণার সাথে জড়িত নাম: John von Neumann।
   - ENIAC বানিয়েছেন: Mauchly ও Eckert।

   </blockquote>
   </details>

32. **What are the four key functions of a computer system?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 269 (ET: N/A)]*  
   a. input, processing, output & storage  
   b. keyboard, display, memory & disk drive  
   c. bits, bytes, words & OSI  
   d. word processing, spreadsheets & database

   answer: a — input, processing, output & storage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) input, processing, output & storage।** যেকোনো computer এই চারটি কাজই করে: নেয়, কাজ করে, ফল দেয়, আর জমা রাখে।

   **আগে বেসিকটা বুঝি**

   **Function** মানে এখানে "কাজ"। প্রশ্ন জানতে চায় computer কী কী কাজ **করে**, কী কী যন্ত্র আছে তা নয়।

   - **Input**: বাইরে থেকে data ভেতরে নেওয়া।
   - **Processing**: সেই data নিয়ে হিসাব, তুলনা বা সাজানো। করে CPU।
   - **Output**: ফল আপনাকে দেখানো বা শোনানো।
   - **Storage**: data ও ফল জমা রাখা, যাতে পরে আবার কাজে লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   একটি পরীক্ষার নম্বর যোগ করার উদাহরণে চারটি কাজ দেখি:

   | ধাপ | কী হলো | কোন কাজ |
   |---|---|---|
   | ১ | Keyboard দিয়ে 40 আর 45 লিখলেন | Input |
   | ২ | CPU যোগ করল, 40 + 45 = 85 | Processing |
   | ৩ | Monitor-এ 85 দেখা গেল | Output |
   | ৪ | ফলটি hard disk-এ save করলেন | Storage |

   এই চক্রের নাম **information processing cycle**, সংক্ষেপে **IPOS**: Input, Process, Output, Storage। অপশন (a)-তে ঠিক এই চারটিই আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Keyboard, display, memory ও disk drive হলো **যন্ত্র** (hardware), কাজ নয়। এটাই সবচেয়ে বিভ্রান্ত করে, কারণ এই যন্ত্রগুলো দিয়েই ওই কাজগুলোর কিছু হয়।
   - (c) Bit, byte, word data-র মাপ। OSI হলো network বোঝার একটি model।
   - (d) Word processing, spreadsheet ও database হলো software-এর ধরন।

   **পরীক্ষার জন্য মনে রাখুন**

   - Input device: keyboard, mouse, scanner, microphone।
   - Output device: monitor, printer, speaker, projector।
   - Input ও output দুটোই: touchscreen।
   - Processing করে CPU। Storage দুই রকম: অস্থায়ী (RAM) ও স্থায়ী (hard disk, SSD)।
   - কোনো কোনো বইয়ে **control** বা নিয়ন্ত্রণকে পঞ্চম কাজ ধরা হয়।

   </blockquote>
   </details>

33. **This is the smallest unit of data in a computer ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. Bit  
   b. Byte  
   c. Nibble  
   d. Word

   answer: a — Bit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Bit।** Bit-এ থাকে মাত্র একটি 0 বা একটি 1, এর চেয়ে ছোট করে data ভাঙা যায় না।

   **আগে বেসিকটা বুঝি**

   Computer-এর ভেতরে কাজ চলে বিদ্যুতের দুটি অবস্থা দিয়ে, অনেকটা বাতির switch-এর মতো: বন্ধ অথবা চালু। বন্ধকে লেখা হয় 0, চালুকে 1। এমন একটি ঘরকে বলে **bit**, পুরো কথাটি **binary digit**।

   Bit একসাথে জুড়ে বড় একক বানানো হয়:

   | একক | কতগুলো bit | উদাহরণ |
   |---|---|---|
   | Bit | 1 | `1` |
   | Nibble | 4 | `0100` |
   | Byte | 8 | `01000001` (ASCII-তে এটি `A`) |
   | Word | CPU-র উপর নির্ভর করে: 16, 32 বা 64 | |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: চারটি অপশনকে ছোট থেকে বড় সাজাই: bit (1) < nibble (4) < byte (8) < word (সাধারণত 16 বা বেশি)।
   - ধাপ ২: সবচেয়ে ছোট 1 bit। অর্ধেক bit বলে কিছু নেই, কারণ একটি ঘরে হয় 0, নয় 1।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Byte = 8 bit। এখানে ভুল হয় বেশি, কারণ memory-তে আলাদা ঠিকানা সাধারণত byte ধরে দেওয়া হয়। তাই byte হলো **ঠিকানা আছে এমন** সবচেয়ে ছোট একক, data-র সবচেয়ে ছোট একক নয়।
   - (c) Nibble = 4 bit, মানে আধা byte।
   - (d) Word = CPU একবারে যতটুকু data নিয়ে কাজ করে। এই চারটির মধ্যে এটিই সবচেয়ে বড়।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1 byte = 8 bit = 2 nibble।
   - 1 nibble দিয়ে ঠিক 1টি hexadecimal অঙ্ক লেখা যায়, কারণ $2^4 = 16$।
   - n টি bit দিয়ে $2^n$ রকম মান হয়। 8 bit-এ 256 রকম।
   - Word-এর মাপ সব computer-এ এক নয়। 64-bit CPU-র word 64 bit।

   </blockquote>
   </details>

34. **The first computer in Bangladesh was installed at the ________.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*  
   A) Dhaka University Science Library  
   B) ICDDRB  
   C) Atomic Energy Center  
   D) BCSIR

   answer: C — Atomic Energy Center  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Atomic Energy Center।** বাংলাদেশের প্রথম computer বসানো হয় ঢাকার পরমাণু শক্তি কেন্দ্রে, 1964 সালে।

   **আগে বেসিকটা বুঝি**

   1964 সালে বাংলাদেশ ছিল পূর্ব পাকিস্তান। তখন computer মানে টেবিলে রাখার ছোট যন্ত্র নয়, বড় ও খুব দামি যন্ত্র, যা শুধু গবেষণা বা বড় প্রতিষ্ঠানে থাকত। পরমাণু গবেষণায় জটিল হিসাব লাগে, তাই সেখানেই এমন যন্ত্র সবচেয়ে দরকার ছিল।

   প্রথম computer-টির নাম **IBM 1620**। এটি transistor দিয়ে বানানো, মানে second generation-এর computer।

   **মনে রাখার সহজ উপায়**

   গল্পটা মনে রাখলে উত্তর আর ভুলবেন না। যন্ত্রটি আসলে যাওয়ার কথা ছিল লাহোরে। কিন্তু সেটি চালানোর প্রশিক্ষণ নেওয়া মানুষটি, **মো. হানিফউদ্দিন মিয়া**, ছিলেন ঢাকার। তিনি লাহোরে যেতে রাজি না হওয়ায় যন্ত্রটিই ঢাকায় আসে বলে জানা যায়। তিনি এর প্রধান programmer ছিলেন।

   - কেন্দ্রটি তখন ছিল Pakistan Atomic Energy Commission-এর অধীনে, এখন Bangladesh Atomic Energy Commission-এর।
   - 1980 সালের দিকে যন্ত্রটি অচল ঘোষণা করা হয়।
   - 2001 সালে সেটি যায় জাতীয় বিজ্ঞান ও প্রযুক্তি জাদুঘরে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Dhaka University Science Library একটি গ্রন্থাগার, প্রথম computer সেখানে বসেনি।
   - (B) ICDDRB ডায়রিয়া ও অন্য রোগ নিয়ে গবেষণার প্রতিষ্ঠান।
   - (D) BCSIR বিজ্ঞান ও শিল্প গবেষণা পরিষদ। এটিও গবেষণা প্রতিষ্ঠান বলে বিভ্রান্ত করে, কিন্তু প্রথম computer এখানে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রশ্ন | উত্তর |
   |---|---|
   | কোন computer | IBM 1620 |
   | কবে | 1964 |
   | কোথায় | Atomic Energy Centre, ঢাকা |
   | প্রধান programmer | মো. হানিফউদ্দিন মিয়া |
   | এখন কোথায় | জাতীয় বিজ্ঞান ও প্রযুক্তি জাদুঘর |

   </blockquote>
   </details>

## ICT & Emerging Technology (30)

1. **Which disaster recovery site is ready to operate with minimal delay?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Cold site  
   B) Empty site  
   C) Hot site  
   D) Storage-only site

   answer: C — Hot site  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Hot site।** Hot site-এ সব যন্ত্র চালু আর data প্রায় টাটকা থাকে, তাই বিপদে খুব কম সময়ে কাজ সেখানে সরানো যায়।

   **আগে বেসিকটা বুঝি**

   ধরুন একটি ব্যাংকের data center-এ আগুন লাগল। ব্যাংক কি বন্ধ হয়ে যাবে? তা যেন না হয়, সেজন্য আগে থেকে করা প্রস্তুতিকে বলে **disaster recovery (DR)**। এর বড় অংশ হলো অন্য জায়গায় একটি বিকল্প কেন্দ্র রাখা, যার নাম **recovery site**।

   বিকল্প কেন্দ্র কতটা প্রস্তুত, তা দিয়ে তিন ভাগ হয়:

   | Site | কী কী তৈরি থাকে | চালু হতে সময় | খরচ |
   |---|---|---|---|
   | **Cold** | শুধু জায়গা, বিদ্যুৎ, ঠান্ডা রাখার ব্যবস্থা | কয়েক দিন থেকে সপ্তাহ | সবচেয়ে কম |
   | **Warm** | কিছু যন্ত্র ও network, data কিছুটা পুরোনো | কয়েক ঘণ্টা থেকে এক দিন | মাঝারি |
   | **Hot** | সব যন্ত্র, সব software, প্রায় টাটকা data | সবচেয়ে কম | সবচেয়ে বেশি |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল কথা "ready" আর "minimal delay", মানে তৈরি এবং দেরি সবচেয়ে কম।
   - ধাপ ২: Table-এর তৃতীয় column-এ সবচেয়ে কম সময় hot site-এর।

   রান্নার চুলা দিয়ে মনে রাখুন: গরম (hot) চুলায় হাঁড়ি বসালেই রান্না শুরু হয়, ঠান্ডা (cold) চুলা আগে জ্বালাতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Cold site-এ যন্ত্র ও data আগে আনতে হয়, তাই দেরি সবচেয়ে বেশি।
   - (B) "Empty site" DR-এর প্রচলিত তিন ধরনের নাম নয়। খালি জায়গায় কিছু চালানো যায় না।
   - (D) Storage-only site-এ শুধু data-র কপি থাকে, program চালানোর server থাকে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **RTO** (Recovery Time Objective): সর্বোচ্চ কতক্ষণ কাজ বন্ধ থাকা মেনে নেওয়া যায়।
   - **RPO** (Recovery Point Objective): সর্বোচ্চ কতটুকু সময়ের data হারানো মেনে নেওয়া যায়।
   - Hot site-এ RTO সবচেয়ে কম, খরচ বেশি। Cold site-এ উল্টো।
   - **Mirrored site**-এ মূল কেন্দ্রের হুবহু কপি সব সময় চলতে থাকে। এটি hot site-এর চেয়েও দামি।

   </blockquote>
   </details>

2. **Which famous concept was proposed by Satoshi Nakamoto?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 797]*  
   (a) Bitcoin  
   (b) Lite Coin  
   (c) Doge Coin  
   (d) Polkadot

   answer: a — Bitcoin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Bitcoin।** Satoshi Nakamoto নামে কেউ একজন, বা কোনো দল, 2008 সালে Bitcoin-এর প্রস্তাব প্রকাশ করেন।

   **আগে বেসিকটা বুঝি**

   সাধারণ টাকার হিসাব রাখে ব্যাংক। **Bitcoin** হলো এমন digital টাকা, যার কোনো ব্যাংক বা মালিক নেই। হিসাবের খাতাটি থাকে হাজার হাজার computer-এ একসাথে। এই খাতার নাম **blockchain**।

   যে digital টাকা cryptography (তথ্য সুরক্ষার গাণিতিক কৌশল) দিয়ে নিরাপদ রাখা হয়, তাকে বলে **cryptocurrency**। Bitcoin-ই প্রথম বিকেন্দ্রীভূত, মানে কারও একার নিয়ন্ত্রণে নেই এমন, cryptocurrency।

   **মনে রাখার সহজ উপায়**

   - **31 October 2008**: Nakamoto একটি প্রবন্ধ (white paper) প্রকাশ করেন, নাম *Bitcoin: A Peer-to-Peer Electronic Cash System*।
   - **3 January 2009**: তিনি প্রথম block তৈরি করেন, যাকে বলে **genesis block**। Bitcoin চালু হয়।
   - Nakamoto আসলে কে, তা আজও নিশ্চিতভাবে জানা যায়নি।

   Bitcoin-এর সবচেয়ে ছোট এককের নামও তাঁর নামে: **satoshi**। তাই satoshi শুনলেই Bitcoin মনে করুন।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Litecoin বানান Charlie Lee।
   - (c) Dogecoin 2013 সালে মজা করে বানান Billy Markus ও Jackson Palmer। এর ছবিতে একটি কুকুর আছে।
   - (d) Polkadot বানান Gavin Wood, যিনি Ethereum-এরও সহপ্রতিষ্ঠাতা।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1 satoshi = 0.00000001 bitcoin, মানে 10 কোটি ভাগের এক ভাগ।
   - Bitcoin সর্বোচ্চ হতে পারে 21 million (2 কোটি 10 লাখ)।
   - নতুন block যোগ হয় গড়ে প্রতি 10 minute-এ।
   - Bitcoin **Proof of Work** ব্যবহার করে, মানে computer-কে কঠিন ধাঁধা মিলিয়ে block যোগ করার অধিকার পেতে হয়। Hash বানায় SHA-256 দিয়ে।

   </blockquote>
   </details>

3. **A bank manager wants to send a security circular via email to 50 branch managers without revealing the email addresses of the recipients to each other. Which email field should the manager use to input the email addresses?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 801]*  
   (a) To  
   (b) CC (Carbon Copy)  
   (c) BCC  
   (d) Subject

   answer: c — BCC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) BCC।** BCC-তে লেখা ঠিকানায় email যায়, কিন্তু সেই ঠিকানা অন্য প্রাপকেরা দেখতে পান না।

   **আগে বেসিকটা বুঝি**

   Email লেখার সময় ঠিকানা দেওয়ার তিনটি ঘর থাকে:

   | ঘর | কার জন্য | অন্যরা ঠিকানা দেখে? |
   |---|---|---|
   | **To** | মূল প্রাপক | হ্যাঁ |
   | **CC** (Carbon Copy) | যাকে শুধু জানিয়ে রাখা দরকার | হ্যাঁ |
   | **BCC** (Blind Carbon Copy) | গোপনে কপি পাঠানোর জন্য | **না** |

   "Carbon copy" কথাটি এসেছে পুরোনো দিনের কালো carbon কাগজ থেকে, যা নিচে রেখে লিখলে একসাথে কপি হয়ে যেত। **Blind** মানে অন্ধ, অর্থাৎ অন্যরা দেখতে পায় না।

   এটি কাজ করে কীভাবে? Email-এর উপরের অংশে (header) To আর CC-র তালিকা লেখা থাকে, সবাই তা পড়তে পারে। BCC-র ঠিকানায় server চিঠি পৌঁছে দেয়, কিন্তু header-এ ঠিকানাটি লেখা থাকে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 50 জন ম্যানেজারকে একই circular পাঠাতে হবে।
   - ধাপ ২: শর্ত হলো কেউ অন্যের ঠিকানা জানবে না ("without revealing")।
   - ধাপ ৩: Table-এ "না" আছে শুধু BCC-তে। তাই 50টি ঠিকানাই BCC-তে বসবে।

   To ঘরে অনেকে তখন নিজের ঠিকানা দিয়ে দেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) To-তে দিলে প্রত্যেক ম্যানেজার বাকি 49 জনের ঠিকানা দেখে ফেলবেন।
   - (b) CC-তেও একই সমস্যা। CC আর BCC-র পার্থক্য শুধু এই দেখা আর না-দেখায়।
   - (d) Subject-এ email-এর শিরোনাম লেখা হয়, ঠিকানা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - গোপন = BCC, প্রকাশ্য কপি = CC।
   - কেউ "Reply All" চাপলে উত্তর যায় প্রেরক, To ও CC-র সবার কাছে। BCC-র অন্যদের কাছে যায় না।
   - Email পাঠায় SMTP, নামিয়ে আনে POP3 বা IMAP।

   </blockquote>
   </details>

4. **Which component processes sensor data and controls IoT devices?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 812]*  
   (a) Microcontroller  
   (b) Scanner  
   (c) Printer  
   (d) Monitor

   answer: a — Microcontroller  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Microcontroller।** Sensor-এর খবর পড়ে কী করতে হবে তা ঠিক করে যে ছোট computer, সেটিই microcontroller।

   **আগে বেসিকটা বুঝি**

   **IoT** (Internet of Things) মানে দৈনন্দিন জিনিস, যেমন পাখা, বাতি, meter, যাতে network জোড়া থাকে এবং নিজে থেকে data নেয়-দেয়। এমন একটি যন্ত্রে সাধারণত তিনটি অংশ থাকে:

   - **Sensor**: চারপাশ মাপে, যেমন তাপমাত্রা বা আলো। এটি চোখ-কানের মতো।
   - **Microcontroller**: মাপা মান দেখে সিদ্ধান্ত নেয়। এটি মস্তিষ্কের মতো।
   - **Actuator**: সিদ্ধান্ত মেনে কাজটি করে, যেমন motor ঘোরানো। এটি হাত-পায়ের মতো।

   **Microcontroller** আসলে একটিমাত্র chip-এ পুরো একটি ছোট computer: processor, memory আর input/output-এর পা (pin) সব একসাথে।

   ![তাপমাত্রার sensor 32 ডিগ্রি পাঠায়, microcontroller 30-এর বেশি কি না দেখে, পাখা চালু হয়](images/computer-fundamental-iot-sensor-mcu-fan-0161.svg)
   *মাঝের সবুজ ঘরটি দেখুন: সিদ্ধান্ত এখানেই হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি কাজ: sensor-এর data **process** করা, আর device **control** করা।
   - ধাপ ২: ছবির উদাহরণে sensor জানাল ঘরের তাপ 32°C। Microcontroller-এ লেখা আছে "30-এর বেশি হলে পাখা চালাও"। 32 > 30 সত্য, তাই পাখা চালু।
   - ধাপ ৩: তুলনা আর নির্দেশ, দুটোই করল microcontroller।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Scanner কাগজের ছবি computer-এ নেয়। এটি input device, সিদ্ধান্ত নেয় না।
   - (c) Printer কাগজে ছাপে, শুধু output।
   - (d) Monitor পর্দায় দেখায়, এটিও শুধু output।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Microprocessor** = শুধু CPU, memory ও I/O আলাদা লাগে। **Microcontroller** = CPU + memory + I/O এক chip-এ।
   - Arduino board-এ microcontroller থাকে। Raspberry Pi তুলনায় বড়, এটি পুরো একটি single-board computer।
   - "Internet of Things" কথাটি প্রথম বলেন Kevin Ashton, 1999 সালে।
   - IoT-র হালকা protocol: MQTT, CoAP।

   </blockquote>
   </details>

5. **Which video compression standard is widely used in modern surveillance systems?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 810]*  
   (a) MPEG-1  
   (b) BMP  
   (c) TIFF  
   (d) H.265 (HEVC)

   answer: d — H.265 (HEVC)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) H.265 (HEVC)।** এটি একই মানের video অনেক কম জায়গায় রাখে, তাই আধুনিক CCTV camera-য় খুব ব্যবহার হয়।

   **আগে বেসিকটা বুঝি**

   Video মানে পরপর দেখানো অনেক ছবি, প্রতি second-এ 25-30টি। সব ছবি পুরোপুরি রাখলে file বিশাল হয়ে যায়। **Video compression** হলো মান প্রায় ঠিক রেখে file ছোট করার কৌশল।

   কৌশলটা সহজ: পরপর দুটি ছবিতে বেশির ভাগ অংশ একই থাকে। দোকানের CCTV-তে দেয়াল, তাক নড়ে না, শুধু মানুষ নড়ে। তাই পুরো ছবি বারবার না রেখে শুধু **বদলে যাওয়া অংশ** রাখলেই চলে।

   এই কৌশলের নিয়মগুলোকে বলে standard। **H.265** এমন একটি standard, এর আরেক নাম **HEVC** (High Efficiency Video Coding)। এটি অনুমোদন পায় 2013 সালে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Surveillance** মানে নজরদারি, যেমন CCTV। Camera চলে দিনে 24 ঘণ্টা, তাই জায়গা লাগে প্রচুর।
   - ধাপ ২: H.265 আগের standard H.264-এর চেয়ে 25% থেকে 50% ভালো compress করে।
   - ধাপ ৩: হিসাব করে দেখি। ধরুন H.264-এ একটি camera মাসে 1000 GB নেয়। 50% কমলে H.265-এ লাগবে প্রায় 500 GB, মানে একই disk-এ দ্বিগুণ দিনের video।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) MPEG-1 video-র standard ঠিকই, কিন্তু 1990-এর দশকের শুরুর। Video CD-তে চলত, compression আজকের তুলনায় দুর্বল।
   - (b) BMP একটি **স্থির ছবির** format, video নয়।
   - (c) TIFF-ও স্থির ছবির format, মূলত ছাপা ও scan-এর কাজে লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - H.264 = AVC, H.265 = HEVC। সংখ্যা বড় মানে নতুন ও বেশি compress করে।
   - H.265 সর্বোচ্চ 8K পর্যন্ত video সামলাতে পারে।
   - MP3-এর জন্ম MPEG-1-এর audio অংশ (Layer III) থেকে।
   - ছবির format: BMP, TIFF, JPEG, PNG, GIF। এগুলো video প্রশ্নে এলে বাদ দিন।

   </blockquote>
   </details>

6. **Blockchain is best described as:** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 809]*  
   (a) A centralized database controlled by one organization  
   (b) A distributed and tamper-resistant digital ledger  
   (c) A computer virus  
   (d) A web browser technology

   answer: b — A distributed and tamper-resistant digital ledger  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A distributed and tamper-resistant digital ledger।** Blockchain হলো অনেক computer-এ ছড়ানো এমন একটি হিসাবের খাতা, যা চুপিচুপি বদলানো যায় না।

   **আগে বেসিকটা বুঝি**

   উত্তরের তিনটি শব্দ আলাদা করে বুঝি:

   - **Ledger** মানে হিসাবের খাতা, যেখানে লেনদেন পরপর লেখা থাকে। যেমন দোকানের বাকির খাতা।
   - **Distributed** মানে ছড়ানো। খাতার একই কপি থাকে অনেক computer-এ। এই প্রতিটি computer-কে বলে **node**।
   - **Tamper-resistant** মানে কারসাজি ঠেকায় এমন।

   **এবার প্রশ্নটা সমাধান করি**

   নামটা ভাঙলেই পুরো ধারণা পাওয়া যায়: **block + chain**।

   - ধাপ ১: কয়েকটি লেনদেন একসাথে নিয়ে একটি **block** বানানো হয়, খাতার একটি পাতার মতো।
   - ধাপ ২: প্রতিটি block-এর একটি **hash** থাকে। Hash হলো data থেকে বানানো ছোট একটি চিহ্ন, আঙুলের ছাপের মতো। Data একটু বদলালেই hash পুরো বদলে যায়।
   - ধাপ ৩: প্রতিটি block আগের block-এর hash লিখে রাখে। এভাবে block-গুলো শিকলের (**chain**) মতো জুড়ে যায়।
   - ধাপ ৪: কেউ পুরোনো block বদলালে hash আর মেলে না, শিকল ছিঁড়ে যায়। বাকি node-দের কাছে ঠিক কপি থাকায় তারা ধরে ফেলে।

   ধাপ ৪-ই বলে দেয় এটি কেন distributed **এবং** tamper-resistant।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Centralized database একটি প্রতিষ্ঠানের হাতে থাকে, যেমন একটি ব্যাংকের নিজের server। Blockchain ঠিক এর উল্টো।
   - (c) Virus হলো ক্ষতিকর program, খাতা নয়।
   - (d) Web browser page দেখায়, যেমন Chrome। হিসাব রাখার সাথে সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Blockchain-এর চেনা শব্দ: decentralized, distributed, immutable, consensus।
   - **Consensus** মানে নতুন block নিয়ে node-দের একমত হওয়ার নিয়ম। যেমন Proof of Work (Bitcoin), Proof of Stake (Ethereum)।
   - ধরন চারটি: public, private, consortium, hybrid।
   - প্রথম block-এর নাম genesis block।

   </blockquote>
   </details>

7. **____ ensures that data cannot be altered in a block chain. 9.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) Consensus mechanism  
   (b) Smart contract  
   (c) Immutability  
   (d) Distributed ledger

   answer: c — Immutability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Immutability।** Immutability মানে "একবার লেখা হলে আর বদলানো যায় না", প্রশ্নের কথাও সেটিই।

   **আগে বেসিকটা বুঝি**

   **Mutable** মানে বদলানো যায়, সামনে **im** বসলে উল্টো: **immutable** = বদলানো যায় না। Pencil-এর লেখা mutable, আর পাথরে খোদাই করা লেখা immutable।

   **Blockchain** হলো অনেক computer-এ রাখা একটি খাতা। এর প্রতিটি পাতাকে বলে **block**। প্রতিটি block-এ আগের block-এর **hash** লেখা থাকে। Hash হলো data থেকে হিসাব করা ছোট একটি চিহ্ন, data-র একটি অক্ষর বদলালেও যা একদম অন্যরকম হয়ে যায়।

   ![তিনটি block: block 2-এর data বদলালে তার hash B2 থেকে X9 হয়, কিন্তু block 3-এ আগের hash B2 লেখা, তাই জোড়া ভাঙে](images/computer-fundamental-tampered-block-breaks-chain-0164.svg)
   *লাল অংশটি দেখুন: block 2-এর নতুন hash আর block 3-এ লেখা hash মেলে না।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কেউ block 2-এর "100 টাকা"-কে "900 টাকা" করল। সাথে সাথে block 2-এর hash `B2` থেকে `X9` হয়ে গেল।
   - ধাপ ২: Block 3-এ কিন্তু আগের hash হিসেবে `B2` লেখা। `B2` আর `X9` মেলে না।
   - ধাপ ৩: অন্য computer-গুলো নিজেদের ঠিক কপির সাথে মিলিয়ে বদলানো শিকলটি বাতিল করে দেয়।

   Data এভাবে অপরিবর্তিত থাকার গুণটির নামই **immutability**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Consensus mechanism হলো নতুন block নিয়ে সবার একমত হওয়ার নিয়ম। এটি immutability-কে সাহায্য করে, তবে গুণটির নাম এটি নয়।
   - (b) Smart contract হলো blockchain-এ রাখা program, যা শর্ত পূরণ হলে নিজে চলে।
   - (d) Distributed ledger বলে খাতাটি **কোথায়** থাকে (অনেক computer-এ), বদলানো যায় কি না তা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Immutability আসে তিনটি জিনিস মিলে: hash-এর শিকল, অনেক কপি, consensus।
   - Block-এ সাধারণত থাকে: লেনদেন, সময় (timestamp), আগের block-এর hash, nonce।
   - একটি দল network-এর অর্ধেকের বেশি ক্ষমতা পেলে বদলানো সম্ভব হতে পারে, একে বলে **51% attack**।
   - প্রশ্নের শেষে "9." সংখ্যাটি ছাপার ভুল, এর কোনো অর্থ নেই।

   </blockquote>
   </details>

8. **What is a distributed ledger on a peer-to-peer network called?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Block Chain

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Blockchain।** কোনো মূল server ছাড়া সবার computer-এ একসাথে রাখা হিসাবের খাতাকেই blockchain বলে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের তিনটি শব্দ আলাদা করি:

   - **Ledger**: হিসাবের খাতা, কে কাকে কত দিল তার তালিকা।
   - **Distributed**: খাতাটি এক জায়গায় নয়, অনেক computer-এ একই কপি করে রাখা।
   - **Peer-to-peer (P2P) network**: এমন network, যেখানে সব computer সমান। কোনো "প্রধান" server নেই, একজন আরেকজনের সাথে সরাসরি কথা বলে।

   ![বামে একটি server-এর সাথে জোড়া চারটি computer, ডানে P2P network-এ চারটি node একে অপরের সাথে জোড়া, প্রতিটিতে খাতার কপি](images/computer-fundamental-central-vs-p2p-ledger-0165.svg)
   *বামে খাতা একটি, ডানে প্রত্যেকের কাছে একটি করে খাতা।*

   **এবার প্রশ্নটা সমাধান করি**

   গ্রামের সমিতির কথা ভাবুন। শুধু ক্যাশিয়ারের কাছে খাতা থাকলে তিনি গোপনে বদলাতে পারেন। কিন্তু সব সদস্যের কাছে একই খাতা থাকলে একজনের কারসাজি বাকিরা ধরে ফেলবে।

   - ধাপ ১: নতুন লেনদেন হলে খবরটি সব computer (**node**)-এ যায়।
   - ধাপ ২: Node-গুলো যাচাই করে, তারপর একটি নিয়ম মেনে একমত হয়। এই নিয়মকে বলে **consensus**।
   - ধাপ ৩: লেনদেনগুলো একটি **block**-এ ভরে আগের block-এর সাথে জুড়ে দেওয়া হয়, শিকল বা **chain**-এর মতো।

   Block দিয়ে বানানো chain, তাই নাম **blockchain**।

   **পরীক্ষার জন্য মনে রাখুন**

   - বড় পরিবারের নাম **DLT** (Distributed Ledger Technology)। Blockchain তার সবচেয়ে পরিচিত সদস্য।
   - Blockchain-এর প্রথম বড় ব্যবহার Bitcoin, 2009 সালে চালু।
   - গুণগুলো: decentralized (একক মালিক নেই), transparent (সবাই দেখতে পারে), immutable (বদলানো যায় না)।
   - ধরন: public, private, consortium, hybrid।

   </blockquote>
   </details>

9. **In which way blockchain data can be modified?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Cannot Modify

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Cannot Modify, মানে বদলানো যায় না।** Blockchain-এ একবার পাকা হয়ে যাওয়া data মোছা বা সংশোধন করার কোনো উপায় রাখা হয়নি।

   **আগে বেসিকটা বুঝি**

   সাধারণ database-এ চারটি কাজ করা যায়: নতুন data যোগ, পড়া, বদলানো, মোছা। **Blockchain**-এ করা যায় শুধু দুটি:

   | কাজ | সাধারণ database | Blockchain |
   |---|---|---|
   | যোগ করা | হ্যাঁ | হ্যাঁ, শুধু শেষে |
   | পড়া | হ্যাঁ | হ্যাঁ |
   | বদলানো | হ্যাঁ | না |
   | মোছা | হ্যাঁ | না |

   শুধু শেষে যোগ করা যায়, এই ধরনকে বলে **append-only**। আর বদলানো না যাওয়ার গুণকে বলে **immutability**।

   **এবার প্রশ্নটা সমাধান করি**

   বদলাতে গেলে কী হয়, ধাপে ধাপে দেখি। মনে রাখুন, প্রতিটি **block** (লেনদেনের একটি পাতা) আগের block-এর **hash** লিখে রাখে। Hash হলো data-র আঙুলের ছাপের মতো চিহ্ন।

   - ধাপ ১: ধরুন block 5-এর একটি সংখ্যা বদলানো হলো। তার hash-ও বদলে গেল।
   - ধাপ ২: Block 6-এ লেখা আছে পুরোনো hash, তাই মিলল না।
   - ধাপ ৩: মেলাতে হলে block 6, 7, 8 সব নতুন করে বানাতে হবে।
   - ধাপ ৪: এত কিছু করলেও বাকি computer-গুলোর কাছে আসল কপি আছে। তারা বদলানোটা মানবে না।

   তাহলে ভুল লেনদেন হলে? আগেরটি থেকে যায়, পরে একটি **নতুন** লেনদেন দিয়ে শুধরে নেওয়া হয়। যেমন ভুলে 500 টাকা গেলে, 500 টাকা ফেরতের আলাদা লেনদেন লেখা হবে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Blockchain data: যোগ করা যায়, বদলানো যায় না।
   - তত্ত্বে একটি ফাঁক আছে: কেউ network-এর অর্ধেকের বেশি ক্ষমতা দখল করলে বদলাতে পারে (**51% attack**)। বড় network-এ এটি প্রায় অসম্ভব।
   - প্রথম block = genesis block, এর আগে কোনো block নেই।
   - Bitcoin hash বানায় SHA-256 দিয়ে।

   </blockquote>
   </details>

10. **In which way can blockchain data be modified?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: বদলানো যায় না (cannot be modified)।** প্রশ্নটি "কোন উপায়ে" জিজ্ঞেস করে একটু ফাঁদে ফেলে, আসলে এমন কোনো উপায় নেই।

   **আগে বেসিকটা বুঝি**

   **Blockchain** হলো এমন খাতা, যার পাতাগুলো একটির সাথে আরেকটি তালা দিয়ে জোড়া। প্রতিটি পাতা হলো একটি **block**, আর তালাটি হলো **hash**।

   Hash কী, একটি ছোট খেলা দিয়ে বুঝি। ধরুন নিয়ম হলো, সব অঙ্ক যোগ করে চিহ্ন বানাব। তাহলে 125-এর চিহ্ন 1 + 2 + 5 = 8। সংখ্যাটি 126 করলে চিহ্ন হয় 9। অর্থাৎ data বদলালে চিহ্নও বদলায়। আসল hash (যেমন SHA-256) একই ভাবনায় চলে, তবে এত জটিল যে একই চিহ্ন হয় এমন অন্য data খুঁজে বের করা কার্যত অসম্ভব।

   ![Blockchain-এ পরপর block, প্রতিটিতে আগের block-এর hash, timestamp, nonce ও Merkle root](images/computer-fundamental-blockchain-structure.webp)
   *প্রতিটি block-এ আগের block-এর hash রাখার ঘরটি দেখুন, এটিই জোড়ার কাজ করে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি পুরোনো block-এ কিছু বদলালে তার hash বদলে যায়।
   - ধাপ ২: পরের block-এ আগের hash-টি লেখা আছে। দুটি আর মেলে না, তাই জোড়া ভেঙে যায়।
   - ধাপ ৩: সব **node** (যেসব computer-এ কপি আছে) মিলিয়ে দেখে নকলটি ফেলে দেয়।

   তাই data **immutable**, মানে অপরিবর্তনীয়। ভুল ঠিক করতে হলে শেষে নতুন একটি লেনদেন যোগ করতে হয়, পুরোনোটি ইতিহাসে থেকেই যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Blockchain = decentralized + distributed + append-only (শুধু শেষে যোগ করা যায়)।
   - **Nonce**: Proof of Work-এ যে সংখ্যা বারবার বদলে ঠিক hash খোঁজা হয়।
   - **Merkle root**: একটি block-এর সব লেনদেন মিলিয়ে বানানো একটি hash।
   - **Timestamp**: block কখন তৈরি হলো, সেই সময়।
   - অপশন থাকলে "cannot be modified" বা "immutable" খুঁজুন।

   </blockquote>
   </details>

11. **What is a distributed ledger on a peer-to-peer network called?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Blockchain।** Peer-to-peer network-এ সবার কাছে একই কপি থাকা হিসাবের খাতার নাম blockchain।

   **আগে বেসিকটা বুঝি**

   আপনি bKash বা ব্যাংকে টাকা পাঠালে হিসাবটি রাখে একটি প্রতিষ্ঠান, তার নিজের server-এ। আপনাকে সেই প্রতিষ্ঠানের উপর ভরসা করতে হয়। এটি **centralized** ব্যবস্থা, মানে সব এক কেন্দ্রে।

   প্রশ্নে এর উল্টো ব্যবস্থার কথা আছে:

   - **Ledger** = লেনদেনের খাতা।
   - **Distributed ledger** = একই খাতা অনেক জায়গায় ছড়ানো, কেন্দ্র বলে কিছু নেই।
   - **Peer-to-peer network** = সমান মর্যাদার computer-দের network। Peer মানেই "সমকক্ষ"।

   **এবার প্রশ্নটা সমাধান করি**

   দুই ব্যবস্থা পাশাপাশি রাখি:

   | প্রশ্ন | ব্যাংকের খাতা | Blockchain |
   |---|---|---|
   | খাতা কোথায়? | ব্যাংকের server-এ | প্রতিটি **node** বা অংশ নেওয়া computer-এ |
   | নতুন লেনদেন কে মানে? | ব্যাংক | node-রা একমত হয়ে (**consensus**) |
   | একটি computer নষ্ট হলে? | সেবা থেমে যেতে পারে | বাকিরা চলতে থাকে |
   | একা কেউ বদলাতে পারে? | প্রতিষ্ঠান চাইলে পারে | না |

   ডান দিকের column-টি হুবহু "distributed ledger on a peer-to-peer network"। তাই উত্তর blockchain।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে "distributed ledger" ও "peer-to-peer" একসাথে দেখলেই উত্তর blockchain।
   - প্রথম blockchain আসে **Bitcoin**-এর সাথে। প্রস্তাব করেন Satoshi Nakamoto, 2008 সালে।
   - একমত হওয়ার নিয়ম: **Proof of Work** (Bitcoin) ও **Proof of Stake** (Ethereum, 2022 থেকে)।
   - একটি জায়গা নষ্ট হলে পুরো ব্যবস্থা থেমে যাওয়াকে বলে **single point of failure**। Blockchain-এ এটি থাকে না।

   </blockquote>
   </details>

12. **What is Smart Bangladesh?** *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 29 (ET: BUET)]*  
   (a) Smart Citizens>Smart Government>Smart Economy>Smart Society  
   (b) Smart Citizens>Smart Government>Smart Industry>Smart Society  
   (c) Smart Citizens>Smart People>Smart Economy>Smart Society  
   (d) Smart Citizens>Smart Government>Smart Economy>Smart Learn

   answer: a — Smart Citizens>Smart Government>Smart Economy>Smart Society  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Smart Citizens>Smart Government>Smart Economy>Smart Society।** এই চারটিই "Smart Bangladesh" পরিকল্পনার ঘোষিত চার স্তম্ভ।

   **আগে বেসিকটা বুঝি**

   **Smart Bangladesh** ছিল তৎকালীন সরকারের একটি জাতীয় পরিকল্পনা। December 2022-এ এটি ঘোষণা করা হয়, লক্ষ্য ছিল 2041 সালের মধ্যে প্রযুক্তি ও জ্ঞাননির্ভর দেশ গড়া। এটি আসে আগের **Digital Bangladesh** পরিকল্পনার পরের ধাপ হিসেবে।

   **স্তম্ভ** (pillar) মানে যে মূল অংশগুলোর উপর পরিকল্পনাটি দাঁড়ানো:

   | স্তম্ভ | সহজ কথায় |
   |---|---|
   | Smart Citizen | নাগরিক প্রযুক্তি ব্যবহারে দক্ষ |
   | Smart Government | সরকারি সেবা কাগজ ছাড়া, online-এ |
   | Smart Economy | ব্যবসা ও লেনদেন প্রযুক্তিনির্ভর |
   | Smart Society | সমাজের সবাই প্রযুক্তির সুবিধা পায় |

   **মনে রাখার সহজ উপায়**

   ছোট থেকে বড় ভাবুন: আগে **মানুষ** (Citizen), মানুষকে সেবা দেয় **সরকার** (Government), তাতে চলে **অর্থনীতি** (Economy), সব মিলে **সমাজ** (Society)। প্রথম অক্ষর: **C-G-E-S**।

   প্রশ্নটি 2023 সালের, তখন পরিকল্পনাটি চালু ছিল। 2024 সালের August-এ সরকার বদলের পর অন্তর্বর্তী সরকার "Smart Bangladesh Day" বাতিল করে। তাই নতুন পরীক্ষায় একে অতীতের পরিকল্পনা হিসেবে পড়ুন।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) "Smart Industry" কোনো স্তম্ভ নয়, ওই জায়গায় হবে Smart Economy।
   - (c) "Smart People" নেই, আর এতে Smart Government বাদ পড়েছে।
   - (d) "Smart Learn" নেই, হবে Smart Society।

   **পরীক্ষার জন্য মনে রাখুন**

   - চার স্তম্ভ: Citizen, Government, Economy, Society।
   - লক্ষ্যের বছর: Digital Bangladesh 2021, Smart Bangladesh 2041।
   - ভুল অপশনগুলোতে একটি করে শব্দ বদলানো থাকে, তাই চারটি শব্দই মিলিয়ে দেখুন।

   </blockquote>
   </details>

13. **What does a block in a Blockchain?** *[BREB Assistant Programmer 2023 CMPCT 32 (ET: N/A)]*  
   (a) A blockchain is a centralized digital ledger consisting of records called blocks  
   (b) A blockchain is a decentralized, distributed, digital ledger consisting of records called blocks  
   (c) A blockchain is a centralized digital ledger consisting of records called blocks  
   (d) None of the above

   answer: b — A blockchain is a decentralized, distributed, digital ledger consisting of records called blocks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A blockchain is a decentralized, distributed, digital ledger consisting of records called blocks।** Blockchain-এর কোনো একক মালিক নেই, আর খাতার কপি থাকে সবার কাছে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটির ভাষা অসম্পূর্ণ ছাপা হয়েছে, আসলে জানতে চাওয়া হয়েছে blockchain কী। অপশনগুলোর শব্দ ভেঙে বুঝি:

   - **Digital ledger**: computer-এ রাখা হিসাবের খাতা।
   - **Block**: খাতার একটি পাতা, এতে একসাথে কয়েকটি লেনদেন থাকে।
   - **Centralized**: সব নিয়ন্ত্রণ এক জায়গায়।
   - **Decentralized**: নিয়ন্ত্রণ কোনো একজনের হাতে নেই।
   - **Distributed**: খাতার কপি অনেক computer-এ ছড়ানো।

   ![তিন রকম network: centralized, decentralized ও distributed](images/computer-fundamental-centralized-decentralized-distributed-network.png)
   *Centralized-এ সব রেখা একটি বিন্দুতে মেলে, distributed-এ বিন্দুগুলো একে অপরের সাথে জোড়া।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: তিনটি বাক্যের শেষ অংশ একই ("digital ledger consisting of records called blocks")। পার্থক্য শুধু সামনের শব্দে।
   - ধাপ ২: (a) আর (c) বলছে **centralized**, (b) বলছে **decentralized, distributed**।
   - ধাপ ৩: Blockchain বানানোই হয়েছে কেন্দ্রের উপর ভরসা না করার জন্য। তাই (b)।

   আরেকটি সূত্র: (a) আর (c) হুবহু একই বাক্য। একটি ঠিক হলে অন্যটিও ঠিক হতো, তাই দুটিই বাদ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Centralized খাতা এক প্রতিষ্ঠানের হাতে থাকে, যেমন ব্যাংকের database।
   - (c) (a)-এর হুবহু কপি, একই কারণে ভুল।
   - (d) (b) ঠিক আছে, তাই "None of the above" হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Decentralized বলে **কে নিয়ন্ত্রণ করে**, distributed বলে **data কোথায় থাকে**।
   - প্রতিটি block আগের block-এর hash (data-র ছোট চিহ্ন) রাখে, তাই block-গুলো chain হয়।
   - Public blockchain-এ যে কেউ যোগ দিতে পারে, private-এ অনুমতি লাগে।

   </blockquote>
   </details>

14. **Which one of the following process is the main task for the computer in mapping the geographical data?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 56 (ET: N/A)]*  
   (ক) Data storage  
   (খ) Data visualization  
   (গ) Data retrieving and drawing  
   (ঘ) Data collection

   answer: গ — Data retrieving and drawing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) Data retrieving and drawing।** Map বানানোর সময় computer-এর মূল কাজ হলো জমা রাখা ভৌগোলিক data তুলে এনে সেটি এঁকে দেওয়া।

   **আগে বেসিকটা বুঝি**

   **Geographical data** মানে জায়গার তথ্য: কোনটি কোথায়, কী তার নাম। যেমন একটি কূপের অবস্থান, একটি রাস্তার পথ, একটি জেলার সীমানা। Computer-এ এগুলো থাকে সংখ্যা (coordinate) হিসেবে।

   - **Mapping** মানে এই তথ্য থেকে মানচিত্র বানানো।
   - **Retrieving** মানে জমা রাখা জায়গা থেকে দরকারি data তুলে আনা।
   - যে software দিয়ে এসব data রাখা, বিশ্লেষণ ও দেখানো হয়, তাকে বলে **GIS** (Geographic Information System)।

   ![Database-এ coordinate, computer সেগুলো তুলে এনে point, line ও polygon এঁকে map বানায়](images/computer-fundamental-map-retrieve-draw-0171.svg)
   *মাঝের দুটি সবুজ ধাপ দেখুন: তুলে আনা, তারপর আঁকা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: কাজের ক্রম সাজাই: data সংগ্রহ, জমা রাখা, তুলে আনা, আঁকা।
   - ধাপ ২: সংগ্রহ হয় মাঠের জরিপ, GPS বা satellite দিয়ে। এটি map আঁকার আগের কাজ।
   - ধাপ ৩: জমা রাখা যেকোনো কাজেই লাগে, শুধু এতে map তৈরি হয় না।
   - ধাপ ৪: সংখ্যা থেকে **map হয়ে ওঠে** তুলে আনা আর আঁকার ধাপে। তাই উত্তর (গ)।

   প্রশ্নটি একটু ঢিলেঢালা, কারণ আঁকা আর "visualization" কাছাকাছি কথা। (গ) এগিয়ে, কারণ এতে data তুলে আনার কাজটিও আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Data storage শুধু জমা রাখা, map তৈরি নয়।
   - (খ) Data visualization মানে data চোখে দেখানো। এটি ফল বোঝায়, তুলে আনার অংশটি বাদ পড়ে।
   - (ঘ) Data collection করে জরিপকারী, GPS ও satellite।

   **পরীক্ষার জন্য মনে রাখুন**

   - Map-এর তিন আকৃতি: **point** (কূপ), **line** (রাস্তা, নদী), **polygon** (জেলা, হ্রদ)।
   - GIS-এ data রাখার দুই ধরন: **vector** (point, line, polygon) ও **raster** (ছোট ছোট ঘরের grid, যেমন satellite-এর ছবি)।
   - Computer দিয়ে map বানানোকে বলে **computer cartography**।

   </blockquote>
   </details>

15. **Which of the following is not in connection with blockchain technology?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) Peer-to-Peer digital currency  
   (খ) Centralized social network  
   (গ) Peer-to-Peer social network  
   (ঘ) Distributed Ledger management

   answer: খ — Centralized social network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Centralized social network।** Blockchain-এর মূল কথাই হলো কোনো কেন্দ্র না থাকা, তাই centralized কিছু এর সাথে মেলে না।

   **আগে বেসিকটা বুঝি**

   **Centralized** মানে সব কিছু এক জায়গা থেকে চলে। যেমন Facebook: সব post থাকে এক কোম্পানির server-এ, কোনটি থাকবে আর কোনটি মুছবে সেটিও তারাই ঠিক করে।

   **Peer-to-peer (P2P)** মানে মাঝখানে কোনো মালিক ছাড়া computer-গুলো সরাসরি একে অপরের সাথে যুক্ত।

   **Blockchain** হলো P2P network-এ রাখা একটি খাতা (**ledger**), যার কপি থাকে অংশ নেওয়া সব computer-এ।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে "**not** in connection" আছে, তাই blockchain-এর সাথে যেটির সম্পর্ক নেই সেটি খুঁজি। প্রতিটি অপশনে জিজ্ঞেস করি: এতে কি কোনো কেন্দ্রীয় মালিক আছে?

   | অপশন | কেন্দ্রীয় মালিক? | Blockchain-এর সাথে সম্পর্ক |
   |---|---|---|
   | (ক) P2P digital currency | না | আছে, যেমন Bitcoin |
   | (খ) Centralized social network | **হ্যাঁ** | **নেই** |
   | (গ) P2P social network | না | আছে, যেমন Steemit |
   | (ঘ) Distributed ledger management | না | আছে, blockchain নিজেই তাই |

   একমাত্র (খ)-তে মালিক আছে। তাই এটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Bitcoin-এর white paper-এর নামেই আছে "Peer-to-Peer Electronic Cash"।
   - (গ) Steemit-এর মতো কিছু social media সত্যিই blockchain-এর উপর চলে।
   - (ঘ) Blockchain হলো distributed ledger-এর সবচেয়ে পরিচিত রূপ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Blockchain-এর সাথে যায়: decentralized, distributed, peer-to-peer, immutable, consensus।
   - সাথে যায় না: centralized, single owner, single server।
   - ব্যবহার: cryptocurrency, smart contract (শর্ত মিললে নিজে চলা program), পণ্য কোথা থেকে এলো তার হিসাব, জমির record।

   </blockquote>
   </details>

16. **Smallest unit of bit coin is called:** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 173 (ET: N/A)]*  
   a) unit coin  
   b) satoshis  
   c) etherum  
   d) litecoin

   answer: b — satoshis  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) satoshis।** Bitcoin-কে সবচেয়ে ছোট যে ভাগে ভাঙা যায়, তার নাম satoshi।

   **আগে বেসিকটা বুঝি**

   **Bitcoin** হলো internet-এ চলা digital টাকা, সংক্ষেপে BTC। একটি bitcoin-এর দাম অনেক, তাই ছোট লেনদেনের জন্য একে ভাঙতে হয়। যেমন 1 টাকা ভাঙলে 100 পয়সা। Bitcoin-এর "পয়সা"-র নাম **satoshi**।

   নামটি এসেছে Bitcoin-এর উদ্ভাবক **Satoshi Nakamoto**-র নাম থেকে।

   **এবার প্রশ্নটা সমাধান করি**

   1 টাকা 100 ভাগ হয়, কিন্তু 1 bitcoin ভাগ হয় দশ কোটি ভাগে:

   $$1 \text{ BTC} = 100{,}000{,}000 \text{ satoshi}$$

   উল্টো করে লিখলে:

   $$1 \text{ satoshi} = \frac{1}{100{,}000{,}000} = 0.00000001 \text{ BTC}$$

   দশমিকের পরে মোট 8টি ঘর। একটি উদাহরণ: 0.0005 BTC কত satoshi?

   $$0.0005 \times 100{,}000{,}000 = 50{,}000 \text{ satoshi}$$

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "Unit coin" নামে bitcoin-এর কোনো একক নেই।
   - (c) Ethereum আলাদা একটি blockchain, তার নিজের মুদ্রার নাম Ether। প্রশ্নে বানানটি "etherum" ছাপা হয়েছে।
   - (d) Litecoin আলাদা একটি cryptocurrency, bitcoin-এর অংশ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1 BTC = $10^8$ satoshi, 1 satoshi = $10^{-8}$ BTC।
   - সর্বোচ্চ bitcoin: 21 million।
   - Ethereum-এর মুদ্রা Ether, তার সবচেয়ে ছোট একক **wei**।
   - গড়ে প্রতি 10 minute-এ একটি নতুন block যোগ হয়।
   - নতুন bitcoin তৈরির কাজকে বলে **mining**।

   </blockquote>
   </details>

17. **In a block chain, a bundle of transaction is called:** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 173 (ET: N/A)]*  
   a) node  
   b) block  
   c) chain  
   d) nonce

   answer: b — block  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) block।** Blockchain-এ অনেকগুলো লেনদেন একসাথে বেঁধে যে গুচ্ছ বানানো হয়, তার নাম block।

   **আগে বেসিকটা বুঝি**

   **Transaction** মানে লেনদেন, যেমন "A দিল B-কে 50 টাকা"। **Bundle** মানে একসাথে বাঁধা গুচ্ছ।

   Blockchain-কে একটি খাতা ভাবুন। প্রতিটি লেনদেনের জন্য আলাদা পাতা লাগে না, একটি পাতায় অনেকগুলো লেখা হয়। পাতা শেষ হলে পরের পাতা। এই **পাতাটিই block**, আর সব পাতা পরপর জুড়ে যে খাতা হয়, সেটি chain।

   ![A থেকে B-তে টাকা পাঠানো: লেনদেন block-এ যায়, network-এ ছড়ায়, যাচাই হয়, chain-এ যোগ হয়](images/computer-fundamental-blockchain-transaction-flow.png)
   *শুরু থেকে শেষ পর্যন্ত একটি লেনদেনের পথ অনুসরণ করুন।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: মানুষ লেনদেন পাঠায়, সেগুলো network-এ জমা হতে থাকে।
   - ধাপ ২: জমা লেনদেনগুলো একসাথে নিয়ে একটি **block** বানানো হয়। প্রশ্নের "bundle of transaction" এটিই।
   - ধাপ ৩: অংশ নেওয়া computer-গুলো block-টি যাচাই করে।
   - ধাপ ৪: ঠিক থাকলে block-টি chain-এর শেষে জুড়ে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) **Node** হলো network-এ যুক্ত একটি computer, যা খাতার কপি রাখে।
   - (c) **Chain** হলো সব block পরপর জোড়া পুরো সারি, একটি গুচ্ছ নয়।
   - (d) **Nonce** একটি সংখ্যা। Proof of Work-এ এটি বারবার বদলে এমন hash খোঁজা হয়, যা শর্ত মেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ছোট থেকে বড়: transaction → block → chain।
   - Block-এর ভেতরে থাকে: লেনদেন, timestamp, nonce, আগের block-এর hash, Merkle root।
   - প্রথম block = **genesis block**।
   - যারা Proof of Work-এ নতুন block বানায়, তাদের বলে **miner**।

   </blockquote>
   </details>

18. **The study of the way people work with tools is called.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001]*  
   A) debugging  
   B) programming  
   C) ergonomics  
   D) kinetics

   answer: C — ergonomics  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) ergonomics।** মানুষ যন্ত্র ও হাতিয়ার নিয়ে কীভাবে কাজ করে, আর কীভাবে তা আরামদায়ক ও নিরাপদ হয়, সেই বিদ্যার নাম ergonomics।

   **আগে বেসিকটা বুঝি**

   সারাদিন নিচু টেবিলে ঝুঁকে computer চালালে ঘাড়-পিঠ ব্যথা করে। দোষ কি মানুষের? Ergonomics বলে, মানুষকে যন্ত্রের সাথে মানিয়ে নিতে হবে না, **যন্ত্রকেই মানুষের মাপে** বানাতে হবে।

   শব্দটি দুটি Greek শব্দ জুড়ে তৈরি:

   - **ergon** = কাজ
   - **nomos** = নিয়ম

   অর্থাৎ "কাজের নিয়ম"। এর আরেক নাম **human factors**।

   **মনে রাখার সহজ উপায়**

   Computer টেবিলে ergonomics কোথায় কাজে লাগে:

   | জিনিস | ভালো ব্যবস্থা |
   |---|---|
   | Monitor | পর্দার উপরের দিক চোখের সমান উচ্চতায় |
   | চেয়ার | কোমরে ঠেস, পা মেঝেতে |
   | Keyboard ও mouse | হাতের কবজি সোজা থাকে |

   এসব না মানলে একই নড়াচড়া বারবার করার ফলে হাত-কবজিতে ব্যথা হতে পারে। একে বলে **RSI** (Repetitive Strain Injury)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Debugging মানে program-এর ভুল (bug) খুঁজে ঠিক করা।
   - (B) Programming মানে computer-এর জন্য নির্দেশ লেখা।
   - (D) Kinetics পদার্থ ও রসায়নের বিষয়। গতির কারণ বা বিক্রিয়ার গতি নিয়ে কাজ করে, মানুষ ও হাতিয়ার নিয়ে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে "people", "tools", "workplace", "comfort" একসাথে থাকলে উত্তর ergonomics।
   - লক্ষ্য তিনটি: আরাম, নিরাপত্তা, কাজের গতি।
   - **Carpal tunnel syndrome**: কবজির স্নায়ুতে চাপ পড়ে হাত ঝিনঝিন বা ব্যথা করা। Ergonomic keyboard ও mouse কবজির উপর চাপ কমানোর কথা ভেবেই বানানো।

   </blockquote>
   </details>

19. **কোনটি Social media network নয়?** *[BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)]*  
   A) LinkedIn  
   B) Google+  
   C) Internet Explorer  
   D) Twitter

   answer: C — Internet Explorer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Internet Explorer।** এটি website খোলার একটি software, মানুষের সঙ্গে যোগাযোগের কোনো network নয়।

   **আগে বেসিকটা বুঝি**

   - **Social media network:** এমন online service, যেখানে আপনি নিজের profile বানান, অন্যদের সঙ্গে যুক্ত হন, আর লেখা, ছবি বা video share করেন। যেমন Facebook।
   - **Web browser:** এমন software, যা দিয়ে website খুলে দেখা হয়। যেমন Google Chrome।

   সহজ তুলনা: browser হলো গাড়ি, আর social media হলো সেই গাড়িতে চড়ে যাওয়ার একটি জায়গা। Chrome খুলে আপনি Facebook-এ যান, কিন্তু Chrome নিজে Facebook নয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি নামের জন্য একটাই প্রশ্ন করুন: "এখানে কি profile খুলে বন্ধু বানানো যায়?"
   - ধাপ ২: LinkedIn, Google+ ও Twitter-এ যায় (বা যেত)।
   - ধাপ ৩: Internet Explorer-এ যায় না। এটি Microsoft-এর web browser। তাই এটিই আলাদা।

   **বাকি অপশনগুলো কেন ভুল**

   - A) LinkedIn একটি social network, মূলত চাকরি ও পেশাগত যোগাযোগের জন্য।
   - B) Google+ ছিল Google-এর social network। সাধারণ ব্যবহারকারীদের জন্য এটি 2019 সালের 2 April বন্ধ হয়ে যায়, তবু এটি social network-ই ছিল।
   - D) Twitter ছোট ছোট post দেওয়ার social network। 2023 সালের July থেকে এর নাম **X**।

   **পরীক্ষার জন্য মনে রাখুন**

   | Web browser | Social network |
   |---|---|
   | Internet Explorer, Microsoft Edge | Facebook, Instagram |
   | Google Chrome, Mozilla Firefox | LinkedIn, X (Twitter) |
   | Safari, Opera | Google+ (এখন বন্ধ) |

   - Internet Explorer-এর support শেষ হয় 15 June 2022-এ। এর জায়গা নিয়েছে Microsoft Edge (2015)।
   - প্রথম web browser: **WorldWideWeb** (1990, Tim Berners-Lee)। প্রথম জনপ্রিয় browser: **Mosaic** (1993)।

   </blockquote>
   </details>

20. **Information, a combination of graphics, text, sound, video and animation is called-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 194 (ET: N/A)]*  
   (a) Multitask  
   (b) Multimedia  
   (c) Multiprocessor  
   (d) Multiprogramming me

   answer: b — Multimedia  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Multimedia।** লেখা, ছবি, শব্দ, video ও animation একসঙ্গে মিলিয়ে তথ্য দেখালে তাকে multimedia বলে।

   **আগে বেসিকটা বুঝি**

   শব্দটি দুই ভাগে ভাঙুন:

   - **Multi** = অনেক
   - **Media** = তথ্য পৌঁছানোর মাধ্যম। লেখা একটি মাধ্যম, ছবি আরেকটি, শব্দ আরেকটি।

   তাহলে multimedia মানে "অনেক মাধ্যম একসঙ্গে"।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে পাঁচটি জিনিসের নাম আছে: graphics, text, sound, video, animation। প্রতিটিই একেকটি media।
   - ধাপ ২: বলা হয়েছে "combination", মানে এগুলো একসঙ্গে আছে।
   - ধাপ ৩: অনেক media একসঙ্গে = **Multimedia**। যেমন একটি online class-এর video: সেখানে শিক্ষকের কথা, পর্দায় লেখা, ছবি ও animation সবই থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   চারটি নামই "Multi" দিয়ে শুরু, তাই পরের অংশটুকু দেখতে হবে।

   - (a) Multitask: একই সময়ে কয়েকটি কাজ (task) এগিয়ে নেওয়া। যেমন গান শুনতে শুনতে লেখা।
   - (c) Multiprocessor: যে computer-এ দুই বা তার বেশি processor (CPU) আছে।
   - (d) Multiprogramming: memory-তে একসঙ্গে কয়েকটি program রাখা, যাতে একটি অপেক্ষায় থাকলে CPU অন্যটি চালাতে পারে। অপশনের শেষে "me" ছাপার ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - Multimedia-র পাঁচ উপাদান: **text, graphics (image), audio, video, animation**।
   - **Linear multimedia:** শুধু দেখে যেতে হয়, নিয়ন্ত্রণ করা যায় না। যেমন cinema।
   - **Non-linear (interactive) multimedia:** ব্যবহারকারী ঠিক করেন এরপর কী হবে। যেমন video game।
   - **Hypermedia:** link দিয়ে জোড়া multimedia। সবচেয়ে বড় উদাহরণ World Wide Web।

   </blockquote>
   </details>

21. **DNA ম্যাপিং করার জন্য কোন প্রযুক্তি ব্যবহার করা হয়?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. বায়োমেট্রি  
   B. বায়োইনফরমেটিক্স  
   C. রোবটি  
   D. জেনেটিক্স

   answer: B — বায়োইনফরমেটিক্স  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) বায়োইনফরমেটিক্স (Bioinformatics)।** DNA-র বিশাল তথ্য computer দিয়ে জমা রাখা, মেলানো ও বিশ্লেষণ করার প্রযুক্তিই Bioinformatics।

   **আগে বেসিকটা বুঝি**

   - **DNA:** জীবের কোষে থাকা লম্বা শিকলের মতো অণু। এতে জীবের গঠনের নির্দেশনা লেখা থাকে মাত্র চারটি "অক্ষর" দিয়ে: A, T, G, C।
   - **Gene:** DNA-র একটি অংশ, যাতে একটি নির্দিষ্ট কাজের নির্দেশ থাকে।
   - **DNA mapping:** DNA-র কোন জায়গায় কোন gene আছে, তার মানচিত্র বানানো।
   - **Bioinformatics** = Bio (জীববিজ্ঞান) + Informatics (তথ্য নিয়ে কাজ)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: যন্ত্র একবারে পুরো DNA পড়তে পারে না। সে পড়ে হাজার হাজার ছোট টুকরা।
   - ধাপ ২: টুকরাগুলোর মাথা একটির সঙ্গে আরেকটির কিছুটা মেলে। সেই মিল ধরে সব টুকরা জোড়া দিতে হয়, অনেকটা jigsaw puzzle-এর মতো।
   - ধাপ ৩: এত টুকরা হাতে মেলানো অসম্ভব। তাই লাগে শক্তিশালী computer আর বিশেষ software। এই কাজটিই **Bioinformatics**।

   **বাকি অপশনগুলো কেন ভুল**

   - A. বায়োমেট্রি (Biometrics) মানুষের শরীরের বৈশিষ্ট্য দিয়ে পরিচয় যাচাই করে। যেমন fingerprint, মুখ, চোখের iris।
   - C. Robotics হলো robot বানানো ও চালানোর প্রযুক্তি।
   - D. জেনেটিক্স (Genetics) হলো gene ও বংশগতির **বিজ্ঞান**, অর্থাৎ পড়ার বিষয়। প্রশ্ন চেয়েছে mapping করার **প্রযুক্তি**। বেশি ভুল হয় এখানেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Biometrics = শরীর দেখে পরিচয়। Bioinformatics = জীববিজ্ঞানের তথ্য + computer।
   - **Human Genome Project** শেষ হয় April **2003**-এ। Genome মানে একটি জীবের সম্পূর্ণ DNA।
   - **পাটের genome** উন্মোচনের ঘোষণা আসে 16 June **2010**-এ। নেতৃত্বে ছিলেন বিজ্ঞানী **মাকসুদুল আলম**।

   </blockquote>
   </details>

22. **Which one is not an example of disruptive technology?** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 238 (ET: N/A)]*  
   A) 3D printing  
   B) Internet of things  
   C) Robotics  
   D) Executive dashboard

   answer: D — Executive dashboard  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Executive dashboard।** এটি শুধু প্রতিষ্ঠানের তথ্য এক পর্দায় সাজিয়ে দেখায়, কোনো শিল্প বা বাজারকে পাল্টে দেয় না।

   **আগে বেসিকটা বুঝি**

   **Disrupt** মানে চলতি নিয়ম ভেঙে দেওয়া। **Disruptive technology** হলো এমন নতুন প্রযুক্তি, যা মানুষের কাজের ধরন বা বাজার এতটাই বদলে দেয় যে পুরোনো পণ্য বা পদ্ধতি পেছনে পড়ে যায়। যেমন digital camera আসার পর film camera প্রায় হারিয়ে গেছে।

   এর উল্টোটি **sustaining technology**: আগের জিনিসই একটু ভালো করা, যেমন একই phone-এর আরও ভালো camera।

   **Executive dashboard** হলো বড় কর্মকর্তাদের জন্য একটি পর্দা, যেখানে বিক্রি, লাভ ও অন্যান্য KPI (Key Performance Indicator, অর্থাৎ কাজ কেমন চলছে তার মূল সংখ্যা) chart আকারে দেখা যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**not**" আছে, তাই যেটি disruptive নয় সেটি খুঁজছি।
   - ধাপ ২: 3D printing, Internet of things ও robotics, তিনটিই McKinsey-র 2013 সালের বিখ্যাত ১২টি disruptive technology-র তালিকায় আছে।
   - ধাপ ৩: Executive dashboard report দেখানোর একটি উপায় মাত্র। তাই উত্তর D।

   **বাকি অপশনগুলো কেন ভুল**

   - A) 3D printing স্তরের উপর স্তর বসিয়ে বস্তু বানায়। এতে কারখানার উৎপাদনের ধরন বদলে যাচ্ছে।
   - B) Internet of things (IoT) মানে নিত্য ব্যবহারের যন্ত্রকে sensor-সহ internet-এ যুক্ত করা। ঘর, শহর, কারখানা সব বদলাচ্ছে।
   - C) Robotics মানুষের হাতের কাজ robot দিয়ে করায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Disruptive technology" ধারণাটি জনপ্রিয় করেন **Clayton Christensen**, 1995 সালে Joseph Bower-এর সঙ্গে লেখা প্রবন্ধে। পরে তিনি একে "disruptive innovation" বলেন।
   - তালিকার অন্য উদাহরণ: cloud technology, mobile internet, autonomous vehicle।
   - Dashboard-এর পূর্বসূরি 1980-এর দশকের **Executive Information System (EIS)**।

   </blockquote>
   </details>

23. **Which one of the following is an example of redundancy?** *[Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1025]*  
   (a) Data center  
   (b) Aeroplane  
   (c) Motor car  
   (d) None of these

   answer: a — Data center  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Data center।** এখানে প্রায় প্রতিটি জরুরি অংশের বাড়তি কপি রাখা হয়, যাতে একটি নষ্ট হলেও সেবা বন্ধ না হয়।

   **আগে বেসিকটা বুঝি**

   **Redundancy** মানে ইচ্ছা করে বাড়তি জিনিস রাখা। গাড়িতে একটি spare চাকা রাখার কথা ভাবুন। রোজ লাগে না, কিন্তু একটি চাকা ফেটে গেলে ওটাই কাজ চালায়।

   **Data center** হলো এমন ভবন, যেখানে অনেক server, storage ও network যন্ত্র একসঙ্গে চলে। Bank, website, mobile app-এর তথ্য এখানেই থাকে। তাই এটি এক মিনিটের জন্যও বন্ধ হওয়া চলে না।

   **এবার প্রশ্নটা সমাধান করি**

   Data center-এ কোন অংশের বাড়তি কী থাকে, দেখুন:

   | কী নষ্ট হতে পারে | বাড়তি ব্যবস্থা |
   |---|---|
   | বিদ্যুৎ | UPS (battery) ও generator |
   | Hard disk | RAID, একই data একাধিক disk-এ |
   | Network line | একাধিক internet সংযোগ |
   | Cooling | অতিরিক্ত cooling unit |
   | পুরো ভবন | অন্য জায়গায় backup site |

   পুরো নকশাটাই redundancy দিয়ে গড়া। IT পরীক্ষায় তাই এটিই আদর্শ উদাহরণ।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Aeroplane-এও redundancy থাকে, যেমন অনেক বিমানে তিনটি flight control computer। তাই প্রশ্নটি পুরোপুরি পরিষ্কার নয়। তবে IT-র প্রশ্নে প্রত্যাশিত উত্তর data center।
   - (c) Motor car-এর মূল অংশ, যেমন engine, সাধারণত একটিই থাকে।
   - (d) None of these হবে না, কারণ (a) ঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Single point of failure (SPOF):** যে একটি অংশ নষ্ট হলে পুরো system থেমে যায়। Redundancy এটাই দূর করে।
   - **N+1:** যতটি দরকার (N), তার চেয়ে একটি বেশি। 3টি UPS দরকার হলে রাখা হয় 4টি।
   - **2N:** পুরো ব্যবস্থার দুটি আলাদা কপি।
   - Database-এ আবার redundancy খারাপ অর্থে আসে: একই data অকারণে বারবার রাখা। Normalization সেটা কমায়।

   </blockquote>
   </details>

24. **AR refers to which of the following environment—** *[Combined Bank Senior Officer (IT) 2018 CMPCT 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1029]*  
   A) Artificial Reality  
   B) Augmented Report  
   C) Artificial Report  
   D) Augmented Reality

   answer: D — Augmented Reality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Augmented Reality।** AR বাস্তব দৃশ্যের উপর computer-এ বানানো ছবি বা তথ্য বসিয়ে দেখায়।

   **আগে বেসিকটা বুঝি**

   - **Augment** মানে বাড়ানো বা কিছু যোগ করা।
   - **Reality** মানে বাস্তব জগৎ।

   তাই Augmented Reality = বাস্তব জগৎ + বাড়তি কিছু digital জিনিস। আপনি নিজের ঘর বা রাস্তা ঠিকই দেখছেন, শুধু তার উপর নতুন কিছু যোগ হয়েছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি চেনা উদাহরণ নিন। **Pokémon Go** game-এ phone-এর camera দিয়ে তাকালে আসল রাস্তার উপর একটি কাল্পনিক প্রাণী দাঁড়িয়ে থাকতে দেখা যায়। Camera-র face filter-ও একই জিনিস: আসল মুখের উপর digital চশমা।
   - ধাপ ২: এখানে বাস্তব মুছে যায়নি, তাতে যোগ হয়েছে। অর্থাৎ A = **Augmented**।
   - ধাপ ৩: প্রশ্নে "environment" চাওয়া হয়েছে, আর R = **Reality**। তাই D।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Artificial Reality: শুনতে কাছাকাছি, কিন্তু AR-এর পূর্ণরূপ এটি নয়। কৃত্রিম পুরো জগৎ বানানোর প্রযুক্তির নাম Virtual Reality।
   - B) Augmented Report: Report মানে প্রতিবেদন, environment-এর সঙ্গে সম্পর্ক নেই।
   - C) Artificial Report: দুটি শব্দই ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংক্ষেপ | পূর্ণরূপ | ব্যবহারকারী কী দেখেন |
   |---|---|---|
   | AR | Augmented Reality | বাস্তব জগৎ + digital জিনিস |
   | VR | Virtual Reality | পুরোটাই computer-এর বানানো 3D জগৎ |
   | MR | Mixed Reality | বাস্তব ও digital জিনিস মিশে একে অন্যের সঙ্গে সাড়া দেয় |
   | XR | Extended Reality | AR, VR ও MR-এর সম্মিলিত নাম |

   - AR চালাতে শুধু phone হলেই চলে। VR-এর জন্য সাধারণত headset লাগে।

   </blockquote>
   </details>

25. **Which one of the following is the reason for “Cyberchondria”?** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 238 (ET: N/A)]*  
   A) excessive typing  
   B) watching for long hour  
   C) excessive anxiety due to online search  
   D) radiation

   answer: C — excessive anxiety due to online search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) excessive anxiety due to online search।** Internet-এ বারবার রোগের লক্ষণ খুঁজে অকারণে ভয় পেয়ে যাওয়াই Cyberchondria।

   **আগে বেসিকটা বুঝি**

   শব্দটি দুটি শব্দ জুড়ে তৈরি:

   - **Cyber** = internet বা computer সংক্রান্ত
   - **Hypochondria** = "আমার বড় কোনো রোগ হয়েছে", এই ভয় সবসময় লেগে থাকা

   তাহলে cyberchondria = internet থেকে জন্ম নেওয়া রোগের ভয়।

   **এবার প্রশ্নটা সমাধান করি**

   ব্যাপারটা একটি চক্রের মতো চলে:

   - ধাপ ১: কারও সামান্য মাথাব্যথা হলো। তিনি online-এ search করলেন।
   - ধাপ ২: ফলাফলে সাধারণ কারণের পাশে ভয়ংকর রোগের নামও এলো।
   - ধাপ ৩: তিনি সবচেয়ে খারাপটাই ধরে নিলেন এবং ভয় বাড়ল।
   - ধাপ ৪: ভয় কমাতে আবার search করলেন, আর ভয় আরও বাড়ল।

   এই চক্রের কারণ অতিরিক্ত online search, আর ফল অতিরিক্ত দুশ্চিন্তা (anxiety)। অপশন C ঠিক এ কথাই বলে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) excessive typing থেকে হাত ও কবজিতে ব্যথা হয়, যেমন repetitive strain injury (RSI)।
   - B) watching for long hour থেকে চোখের ক্লান্তি হয়, নাম computer vision syndrome।
   - D) radiation-এর সঙ্গে সম্পর্ক নেই। Cyberchondria মনের সমস্যা, শরীরে কোনো রশ্মির প্রভাব নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | শব্দ | মানে |
   |---|---|
   | Cyberchondria | online-এ লক্ষণ খুঁজে রোগের ভয় |
   | Nomophobia (no-mobile-phone phobia) | mobile phone কাছে না থাকার ভয় |
   | Computer vision syndrome | বেশি সময় পর্দা দেখে চোখ জ্বালা, ঝাপসা দেখা, মাথাব্যথা |
   | RSI | একই নড়াচড়া বারবার করায় হাতের ব্যথা |

   </blockquote>
   </details>

26. **What is pipilika from www.pipilika.com?** *[BREB Assistant General Manager (IT) 2016 CMPCT 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1038]*  
   A) A Bangla Font  
   B) A Bangladeshi graphic Software  
   C) A Bangladeshi Browser  
   D) A Bangladeshi Game App

   answer: C — A Bangladeshi Browser  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) A Bangladeshi Browser।** এটিই পরীক্ষার key-এর উত্তর, তবে সঠিক শব্দটি হলো **search engine**। Pipilika ছিল বাংলাদেশের প্রথম Bangla search engine।

   **আগে বেসিকটা বুঝি**

   দুটি জিনিস অনেকেই গুলিয়ে ফেলেন:

   - **Web browser:** যে software দিয়ে website খোলা হয়। যেমন Chrome, Firefox।
   - **Search engine:** যে website-এ কিছু লিখলে সে মিলে যাওয়া page খুঁজে দেয়। যেমন Google, Bing।

   মানে আপনি আগে browser খোলেন, তারপর তার ভেতরে search engine-এর website-এ যান। `www.pipilika.com` একটি website-এর ঠিকানা, তাই Pipilika browser হতে পারে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Pipilika (পিপীলিকা, অর্থাৎ পিঁপড়া) দিয়ে বাংলা ও English-এ তথ্য খোঁজা যেত। তাই এটি search engine।
   - ধাপ ২: অপশনে "search engine" নেই।
   - ধাপ ৩: যা আছে, তার মধ্যে internet-এ কিছু খোঁজা বা দেখার সঙ্গে মেলে শুধু "Browser"। প্রশ্নকর্তা শব্দটি ঢিলেঢালা অর্থে লিখেছেন, তাই সবচেয়ে কাছের উত্তর C।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Bangla font হলো অক্ষরের নকশা, যেমন SutonnyMJ বা Kalpurush।
   - B) Graphic software দিয়ে ছবি আঁকা বা সম্পাদনা করা হয়, যেমন Photoshop।
   - D) Pipilika কোনো game নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Pipilika = বাংলাদেশের **প্রথম Bangla search engine**।
   - বানিয়েছে **শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (SUST)**-এর Computer Science and Engineering বিভাগের একটি দল, Grameenphone IT-র সহায়তায়।
   - চালু হয় **13 April 2013**। বন্ধ হয়ে যায় 2021 সালে।
   - অন্য প্রশ্নে অপশনে "search engine" থাকলে সেটিই বেছে নেবেন।

   </blockquote>
   </details>

27. **Which one is government base procurement website in Bangladesh?** *[BREB Assistant General Manager (IT) 2016 CMPCT 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1038]*  
   A) egp.gov.bd  
   B) eprocurement.gov.bd  
   C) procurement.gov.bd  
   D) eprocure.gov.bd

   answer: D — eprocure.gov.bd  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) eprocure.gov.bd।** বাংলাদেশ সরকারের online কেনাকাটার (e-GP) সরকারি website-এর ঠিকানা এটি।

   **আগে বেসিকটা বুঝি**

   - **Procurement** মানে প্রতিষ্ঠানের জন্য পণ্য, নির্মাণকাজ বা সেবা কেনা। যেমন একটি সরকারি অফিসের 100টি computer কেনা।
   - **Tender** মানে "আমরা এটা কিনব, কে কত দামে দেবেন জানান", এই ঘোষণা।
   - **e-GP** = electronic Government Procurement। আগে কাগজে tender জমা দিতে হতো, এখন পুরো কাজ online-এ হয়।

   **মনে রাখার সহজ উপায়**

   System-এর নাম আর website-এর নাম এক নয়, প্রশ্নের ফাঁদ এখানেই।

   - System-এর নাম: **e-GP**
   - Website: **eprocure**.gov.bd

   "Procure" মানে সংগ্রহ করা বা কেনা, একটি verb। সামনে `e` বসালে হয় `eprocure`: "online-এ কেনো"। শেষে "-ment" নেই, এটুকু মনে রাখলেই হবে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) egp.gov.bd: e-GP system-এর নাম, website-এর ঠিকানা নয়।
   - B) eprocurement.gov.bd: শেষে "ment" বাড়তি।
   - C) procurement.gov.bd: সামনে `e` নেই, শেষে "ment" বাড়তি।

   **পরীক্ষার জন্য মনে রাখুন**

   - e-GP portal উদ্বোধন হয় **2 June 2011**-এ। শুরু হয় চারটি সংস্থায়: LGED, RHD, BWDB, REB।
   - বানিয়েছিল **CPTU** (Central Procurement Technical Unit), পরিকল্পনা মন্ত্রণালয়ের অধীনে। এখন এর জায়গায় **BPPA** (Bangladesh Public Procurement Authority)।
   - আইন: Public Procurement Act **2006**। বিধিমালা: Public Procurement Rules **2025** (28 September 2025 থেকে), আগে ছিল 2008-এর বিধিমালা।
   - `.gov.bd` মানে বাংলাদেশ সরকারের website।

   </blockquote>
   </details>

28. **What kind of image is created in virtual reality?** *[BREB Assistant General Manager (IT) 2016 CMPCT 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1040]*  
   A) Three-Dimensional  
   B) Two-Dimensional  
   C) One Dimensional  
   D) Multi-Dimensional

   answer: A — Three-Dimensional  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Three-Dimensional।** Virtual reality (VR) এমন 3D দৃশ্য দেখায়, যাতে মনে হয় আপনি তার ভেতরেই আছেন।

   **আগে বেসিকটা বুঝি**

   **Dimension** মানে মাপার দিক।

   - 1D: শুধু দৈর্ঘ্য। যেমন একটি রেখা।
   - 2D: দৈর্ঘ্য ও প্রস্থ। যেমন কাগজে ছাপা ছবি।
   - 3D: দৈর্ঘ্য, প্রস্থ ও **গভীরতা** (depth)। যেমন আপনার সামনের টেবিল, যার কোনটা কাছে আর কোনটা দূরে বোঝা যায়।

   **Virtual reality** হলো computer দিয়ে বানানো কৃত্রিম জগৎ। মাথায় headset পরলে বাস্তব জগৎ ঢেকে যায়, দেখা যায় শুধু সেই জগৎ।

   **এবার প্রশ্নটা সমাধান করি**

   Headset-এর পর্দা তো সমতল। তাহলে গভীরতা আসে কোথা থেকে?

   ![VR headset-এর দুই পর্দায় একই ঘনকের সামান্য আলাদা দুটি ছবি; দুই চোখ দেখে, মস্তিষ্ক মিলিয়ে একটি 3D ঘনক বানায়](images/computer-fundamental-vr-two-eyes-0185.svg)
   *দুই চোখের ছবি দুটি একটু আলাদা, সেটাই আসল কৌশল।*

   - ধাপ ১: বাস্তবে আমাদের দুই চোখ একই জিনিস একটু ভিন্ন কোণ থেকে দেখে। এক চোখ বন্ধ করে, পরে অন্য চোখ বন্ধ করে দেখুন, জিনিসটা একটু সরে যাবে।
   - ধাপ ২: Headset-ও দুই চোখে দুটি সামান্য আলাদা ছবি দেখায়।
   - ধাপ ৩: মস্তিষ্ক ছবি দুটি মিলিয়ে গভীরতা টের পায়। তাই দৃশ্যটি **3D** লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - B) Two-Dimensional ছবিতে গভীরতা নেই, যেমন সাধারণ photo।
   - C) One Dimensional মানে শুধু রেখা, তাতে দৃশ্য হয় না।
   - D) Multi-Dimensional কথাটি অস্পষ্ট। VR-এর ছবিকে নির্দিষ্ট করে 3D-ই বলা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - VR = পুরো কৃত্রিম 3D জগৎ। AR = বাস্তব জগতের উপর digital জিনিস।
   - VR-এর যন্ত্র: **HMD** (Head-Mounted Display), data glove।
   - "ভেতরে ঢুকে যাওয়ার" অনুভূতির নাম **immersion**।
   - ব্যবহার: game, বিমান চালানোর প্রশিক্ষণ, চিকিৎসা প্রশিক্ষণ।

   </blockquote>
   </details>

29. **__________refers to information about data.** *[49th Special BCS (Computer Science) NPU PreliAna 844]*  
   (a) Hyper data  
   (b) Tera data  
   (c) Meta data  
   (d) Big data

   answer: c — Meta data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Meta data।** যে তথ্য অন্য কোনো data-র পরিচয় দেয়, তাকে metadata বলে।

   **আগে বেসিকটা বুঝি**

   একটি বইয়ের কথা ভাবুন। ভেতরের গল্পটা হলো আসল data। আর মলাটের নাম, লেখক, প্রকাশের সাল, পৃষ্ঠা সংখ্যা, এগুলো গল্প নয়। এগুলো বইটি **সম্পর্কে** তথ্য। এটাই metadata, এক কথায় "**data about data**"।

   **এবার প্রশ্নটা সমাধান করি**

   Phone-এ তোলা একটি ছবি নিয়ে দেখি:

   | আসল data | Metadata |
   |---|---|
   | ছবিটি নিজে, যা চোখে দেখেন | file-এর নাম, size, কবে তোলা |
   | | camera-র model, কোন জায়গায় তোলা |

   প্রশ্নে লেখা "information about data", যা metadata-র সংজ্ঞার হুবহু কথা। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Hyper data নামে প্রচলিত কোনো term নেই।
   - (b) Tera একটি পরিমাণ, $10^{12}$ বোঝায়, যেমন terabyte। Data-র পরিচয়ের সঙ্গে সম্পর্ক নেই।
   - (d) Big data মানে এত বিশাল ও দ্রুত বাড়তে থাকা data, যা সাধারণ software সামলাতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - DBMS তার metadata রাখে **data dictionary** বা **system catalog**-এ। সেখানে থাকে table-এর নাম, column-এর নাম, data type, constraint।
   - Metadata-র তিন প্রধান ধরন:
     - **Descriptive:** খুঁজে পেতে সাহায্য করে (title, author, keyword)।
     - **Structural:** অংশগুলো কীভাবে সাজানো (কোন page-এর পর কোন page)।
     - **Administrative:** দেখভালের তথ্য (file type, তৈরির সময়, কার অনুমতি আছে)।
   - Big data-র 3V: Volume (পরিমাণ), Velocity (গতি), Variety (বৈচিত্র্য)।

   </blockquote>
   </details>

30. **How can you send an email to multiple recipients without revealing their email addresses to each other?** *[Officer (IT) 31 Jul 2026 (ET: BIBM)]*  
   A) CC  
   B) Reply All  
   C) Forward  
   D) BCC

   answer: D — BCC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) BCC।** BCC ঘরে লেখা address অন্য কোনো প্রাপক দেখতে পান না।

   **আগে বেসিকটা বুঝি**

   Email লেখার সময় address দেওয়ার তিনটি ঘর থাকে:

   | ঘর | পূর্ণরূপ | কার জন্য | অন্যরা দেখতে পান? |
   |---|---|---|---|
   | To | - | মূল প্রাপক | হ্যাঁ |
   | CC | Carbon Copy | যাঁকে জানিয়ে রাখা দরকার | হ্যাঁ |
   | BCC | **Blind** Carbon Copy | যাঁকে গোপনে copy পাঠাবেন | **না** |

   "Blind" মানে এখানে "চোখের আড়ালে"। আর "carbon copy" নামটি এসেছে পুরোনো দিনের carbon paper থেকে, যা কাগজের নিচে রেখে একসঙ্গে দুই copy লেখা হতো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন, 50 জন চাকরিপ্রার্থীকে একই email পাঠাবেন, কিন্তু কেউ যেন অন্যের address না পান।
   - ধাপ ২: 50টি address **BCC** ঘরে দিন। To ঘরে নিজের address দিতে পারেন।
   - ধাপ ৩: সবাই email পাবেন, কিন্তু BCC-তে আর কে আছেন তা কেউ দেখবেন না। শুধু আপনি নিজের Sent Items-এ তালিকাটি দেখবেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) CC-তেও অনেককে পাঠানো যায়, কিন্তু সবাই সবার address দেখে ফেলেন। এটাই মূল ফাঁদ।
   - (B) Reply All মানে পাওয়া email-এর উত্তর প্রেরক এবং To ও CC-র সবাইকে পাঠানো। কিছু গোপন হয় না।
   - (C) Forward মানে পাওয়া email অন্য কাউকে পাঠিয়ে দেওয়া। Address লুকানোর সঙ্গে সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - To ও CC সবাই দেখেন, BCC কেউ দেখেন না।
   - To বা CC-র কেউ "Reply All" করলে সেই উত্তর BCC-র মানুষের কাছে যায় না।
   - BCC শুধু address লুকায়, email-কে encrypt করে না।
   - Email পাঠায় **SMTP**, নামিয়ে আনে **POP3** বা **IMAP**।

   </blockquote>
   </details>

## Acronyms & Abbreviations (23)

1. **What does DPI stand for in scanner or printer resolution?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Data Per Inch  
   B) Dots Per Inch  
   C) Digital Pixel Index  
   D) Density Per Image

   answer: B — Dots Per Inch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Dots Per Inch।** এক inch জায়গায় কতগুলো বিন্দু (dot) বসে, DPI সেটাই বলে।

   **আগে বেসিকটা বুঝি**

   Printer কলমের মতো টানা রেখা আঁকে না। সে কালির খুব ছোট ছোট **dot** বসায়। দূর থেকে dot-গুলো মিলে লেখা বা ছবি মনে হয়।

   **Resolution** মানে ছবি কতটা সূক্ষ্ম। একই জায়গায় dot যত বেশি, প্রতিটি dot তত ছোট, আর ছবি তত পরিষ্কার।

   ![একই এক inch জায়গায় বামে অল্প কয়েকটি বড় dot, ডানে অনেক ছোট dot; ডানের ছবি বেশি পরিষ্কার](images/computer-fundamental-dpi-low-high-0188.svg)
   *দুটি রেখাই এক inch লম্বা। ডানে dot বেশি, তাই DPI বেশি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: D = **Dots**, কারণ printer বসায় dot।
   - ধাপ ২: P = **Per**, মানে "প্রতি"।
   - ধাপ ৩: I = **Inch**, কারণ গোনা হয় এক inch-এ।

   তাহলে 600 DPI মানে এক inch দৈর্ঘ্যে 600টি dot। Scanner-এ একই সংখ্যা বলে, এক inch থেকে সে কতগুলো বিন্দু পড়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Data Per Inch: গোনা হয় dot, data নয়।
   - (C) Digital Pixel Index: বানানো নাম। Pixel পর্দার বিন্দু, তার মাপ PPI।
   - (D) Density Per Image: মাপটি প্রতি inch-এ, প্রতি image-এ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংক্ষেপ | পূর্ণরূপ | কোথায় লাগে |
   |---|---|---|
   | DPI | Dots Per Inch | printer, scanner |
   | PPI | Pixels Per Inch | monitor, digital ছবি |
   | PPM | Pages Per Minute | printer-এর গতি |

   - মোটামুটি DPI: dot matrix 60 থেকে 90, inkjet 300 থেকে 720, laser 600 থেকে 2400।
   - DPI বোঝায় **মান**, PPM বোঝায় **গতি**।

   </blockquote>
   </details>

2. **What does API stand for?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 791]*  
   (a) Application Process Interface  
   (b) Application Programming Interface  
   (c) Advanced Programming Integration  
   (d) Automated Program Integration

   answer: b — Application Programming Interface  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Application Programming Interface।** API হলো নিয়মের একটি সেট, যা মেনে একটি program আরেকটি program-এর কাছে কাজ বা তথ্য চায়।

   **আগে বেসিকটা বুঝি**

   - **Application** = software
   - **Programming** = program লেখা, অর্থাৎ এটি programmer-দের জন্য
   - **Interface** = দুই পক্ষের মাঝের সংযোগস্থল

   মানুষ software চালায় button চেপে। কিন্তু একটি software অন্য software-কে button চাপতে পারে না। তার দরকার কোড দিয়ে কথা বলার নির্দিষ্ট পথ। সেই পথই API।

   **এবার প্রশ্নটা সমাধান করি**

   Restaurant-এর সঙ্গে মিলিয়ে দেখুন:

   ![Weather app API-কে request পাঠায়, API তা server-এ নেয়, server-এর উত্তর API হয়ে app-এ ফেরে; নিচে তুলনা: ক্রেতা, waiter, রান্নাঘর](images/computer-fundamental-api-waiter-0189.svg)
   *API মাঝখানে waiter-এর মতো: অনুরোধ নিয়ে যায়, উত্তর নিয়ে আসে।*

   - ধাপ ১: Phone-এর weather app জানতে চায় "ঢাকার তাপমাত্রা কত?"। এটি **request**।
   - ধাপ ২: API-র নিয়ম মেনে request যায় আবহাওয়ার server-এ।
   - ধাপ ৩: Server উত্তর দেয় "30°C"। এটি **response**।

   App-কে জানতে হয় না server ভেতরে কীভাবে হিসাব করে, যেমন আপনি রান্নাঘরে না ঢুকেই খাবার পান।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Application **Process** Interface: P মানে Programming, Process নয়।
   - (c) Advanced Programming Integration: A ও I দুটিই ভুল।
   - (d) Automated Program Integration: তিনটি শব্দের একটিও ঠিক নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **REST:** URL ধরে HTTP method দিয়ে কাজ করে, সহজ বলে সবচেয়ে প্রচলিত।
   - **SOAP:** XML ভিত্তিক, কড়া নিয়মের protocol।
   - **GraphQL:** client ঠিক যেটুকু field চায়, সেটুকুই পায়।
   - REST-এর method: GET (পড়া), POST (নতুন তৈরি), PUT / PATCH (বদলানো), DELETE (মোছা)।
   - API দুই program-এর মাঝে, GUI মানুষ ও program-এর মাঝে।

   </blockquote>
   </details>

3. **What is the full form of QR Code?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 797]*  
   (a) Quick Response Code  
   (b) Quick Read Code  
   (c) Quality Response Code  
   (d) Quick Record Code

   answer: a — Quick Response Code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Quick Response Code।** Camera ধরলেই খুব দ্রুত পড়া যায়, নামটি সেখান থেকেই।

   **আগে বেসিকটা বুঝি**

   - **Barcode:** পণ্যের গায়ে থাকা কালো কালো দাগ। দাগের চওড়া-সরু হওয়ার মধ্যে তথ্য থাকে। তথ্য থাকে শুধু এক দিকে (বাম থেকে ডানে), তাই এটি **1D**।
   - **QR code:** কালো-সাদা ছোট ঘরের চারকোনা নকশা। তথ্য থাকে দুই দিকে (পাশাপাশি ও উপর-নিচে), তাই এটি **2D**। এ কারণে অনেক বেশি তথ্য ধরে।

   **মনে রাখার সহজ উপায়**

   1994 সালে জাপানের Denso প্রতিষ্ঠানে (পরে **Denso Wave**) গাড়ির যন্ত্রাংশের হিসাব রাখতে সাধারণ barcode দিয়ে কুলাচ্ছিল না। তাই **Masahiro Hara**-র দল এমন code বানায়, যা যেকোনো কোণ থেকে ধরলেই **দ্রুত সাড়া** দেয়। দ্রুত = Quick, সাড়া = Response। দোকানে টাকা দিতে QR scan করার সময়ও দেখবেন, ধরামাত্রই খুলে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Quick Read Code: অর্থ কাছাকাছি, তাই সবচেয়ে বড় ফাঁদ। কিন্তু R = **Response**।
   - (c) Quality Response Code: Q = Quick, Quality নয়।
   - (d) Quick Record Code: QR code তথ্য record করার যন্ত্র নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Barcode 1D, QR code **2D (matrix)**।
   - উদ্ভাবন: 1994, Denso (Wave), জাপান।
   - সর্বোচ্চ ধারণক্ষমতা: **7,089টি** সংখ্যা (version 40, error correction level L)।
   - Error correction-এর চার level: L (প্রায় 7%), M (15%), Q (25%), H (30%)। তাই code-এর কিছুটা ছিঁড়ে বা ময়লা হলেও পড়া যায়।
   - ব্যবহার: mobile payment, website link, ticket।

   </blockquote>
   </details>

4. **UX stands for:** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 807]*  
   (a) User Execution  
   (b) User Experience  
   (c) Universal Extension  
   (d) Unified Exchange

   answer: b — User Experience  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) User Experience।** একটি জিনিস ব্যবহার করতে গিয়ে মানুষের পুরো অভিজ্ঞতা কেমন হলো, সেটাই UX।

   **আগে বেসিকটা বুঝি**

   - **User** = যিনি ব্যবহার করছেন
   - **Experience** = অভিজ্ঞতা। শব্দের শুরু E দিয়ে হলেও উচ্চারণে শোনা যায় "Ex", তাই সংক্ষেপে নেওয়া হয়েছে **X**।

   UX বুঝতে একটি চায়ের কাপ ভাবুন। কাপের রং ও আকার হলো চেহারা। আর হাতে ধরতে আরাম কি না, চা গরম থাকে কি না, এসব মিলিয়ে যে অনুভূতি, সেটা experience।

   **এবার প্রশ্নটা সমাধান করি**

   একটি mobile banking app নিন:

   - Login দ্রুত হয়, টাকা পাঠাতে মাত্র তিন ধাপ, ভুল হলে পরিষ্কার বার্তা আসে: ভালো UX।
   - দেখতে সুন্দর, কিন্তু "টাকা পাঠান" button খুঁজেই পাওয়া যায় না: UI সুন্দর, UX খারাপ।

   দুটিতেই প্রশ্ন একটাই: ব্যবহারকারীর **অভিজ্ঞতা** কেমন? তাই X মানে Experience।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) User Execution: Execution মানে কোনো কাজ চালানো, অভিজ্ঞতা নয়।
   - (c) Universal Extension: U মানে User, Universal নয়।
   - (d) Unified Exchange: দুটি শব্দই ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংক্ষেপ | পূর্ণরূপ | এক কথায় |
   |---|---|---|
   | UX | User Experience | ব্যবহার করে কেমন লাগে |
   | UI | User Interface | পর্দায় কী দেখা যায় ও চাপা যায় |
   | GUI | Graphical User Interface | window, icon, menu দিয়ে চালানো |
   | CLI | Command Line Interface | command লিখে চালানো |

   - কথাটি জনপ্রিয় করেন **Don Norman**। 1993 সালে তিনি Apple-এ যোগ দেন এবং পরে পদবি নেন "User Experience Architect"।

   </blockquote>
   </details>

5. **CBS full form** *[Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 816]*  
   (a) Central Banking System  
   (b) Core Banking Solution  
   (c) Computer Banking Service  
   (d) Central Bank Software

   answer: b — Core Banking Solution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Core Banking Solution।** এই software দিয়ে একটি bank-এর সব শাখা একই কেন্দ্রীয় হিসাবে যুক্ত থাকে।

   **আগে বেসিকটা বুঝি**

   আগে প্রতিটি শাখার হিসাব থাকত সেই শাখার নিজের server-এ। দিনের শেষে তা কেন্দ্রে পাঠানো হতো। তাই মিরপুর শাখায় account থাকলে টাকা তুলতে মিরপুরেই যেতে হতো।

   **Core** মানে কেন্দ্র বা মূল অংশ। Core banking-এ সব account থাকে **একটি কেন্দ্রীয় database**-এ, আর সব শাখা সঙ্গে সঙ্গে (real time) সেটাই ব্যবহার করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনার account মিরপুরে। আপনি চট্টগ্রামের শাখায় 5,000 টাকা জমা দিলেন।
   - ধাপ ২: চট্টগ্রাম শাখা কেন্দ্রীয় database-এ balance বদলে দিল।
   - ধাপ ৩: মুহূর্তেই মিরপুর শাখা, ATM আর mobile app সবখানে নতুন balance দেখা যাবে।

   যে software এ কাজ করে, তার নাম **Core Banking Solution** (বা Core Banking System)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Central Banking System: শুনলে মনে হয় Central Bank, যেমন Bangladesh Bank। CBS থাকে সাধারণ bank-এর ভেতরেও। এখানেই ভুল বেশি হয়।
   - (c) Computer Banking Service: C মানে Core, Computer নয়।
   - (d) Central Bank Software: B মানে Banking, আর Central শব্দটিও ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - CORE-কে অনেক বইয়ে ভাঙা হয় এভাবে: **Centralized Online Real-time Exchange** (কোথাও শেষ শব্দ Environment)।
   - সুবিধা: **any branch banking**, মানে যেকোনো শাখা থেকে লেনদেন।
   - পরিচিত CBS software: **Finacle** (Infosys), **FLEXCUBE** (Oracle), **Temenos**, TCS BaNCS।

   </blockquote>
   </details>

6. **What does RTGS stand for in banking?** *[Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 815]*  
   (a) Real-Time Gross Settlement  
   (b) Ready Transaction Gross System  
   (c) Reserve Transfer Gross System  
   (d) Real-Time General Settlement

   answer: a — Real-Time Gross Settlement  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Real-Time Gross Settlement।** এক bank থেকে অন্য bank-এ প্রতিটি লেনদেন আলাদাভাবে, সঙ্গে সঙ্গে ও চূড়ান্তভাবে মিটিয়ে দেওয়ার ব্যবস্থা এটি।

   **আগে বেসিকটা বুঝি**

   নামের তিনটি অংশই system-এর কাজ বলে দেয়:

   - **Real-Time:** টাকা পাঠানোর সঙ্গে সঙ্গেই কাজ হয়। দিনের শেষ পর্যন্ত অপেক্ষা নেই।
   - **Gross:** পুরো টাকা, কোনো কাটাকাটি নয়। প্রতিটি লেনদেন একা একা মেটানো হয়।
   - **Settlement:** দেনা-পাওনা চূড়ান্তভাবে মিটিয়ে ফেলা।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন আপনি জমি কিনতে A bank থেকে বিক্রেতার B bank-এ 20 লাখ টাকা পাঠাবেন।

   - ধাপ ১: A bank আপনার account থেকে 20 লাখ কেটে RTGS-এ নির্দেশ পাঠায়।
   - ধাপ ২: Bangladesh Bank-এ সব bank-এর account আছে। সেখানে A-র হিসাব থেকে 20 লাখ কমে, B-র হিসাবে 20 লাখ বাড়ে।
   - ধাপ ৩: B bank বিক্রেতার account-এ টাকা জমা দেয়। কাজ সঙ্গে সঙ্গে শেষ।

   "সঙ্গে সঙ্গে" = Real-Time, "পুরো 20 লাখ" = Gross, "চূড়ান্ত মেটানো" = Settlement।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Ready Transaction Gross System: R ও T-র শব্দ ভুল।
   - (c) Reserve Transfer Gross System: এতেও Real-Time নেই।
   - (d) Real-Time **General** Settlement: শুধু একটি শব্দ আলাদা, তাই সবচেয়ে বড় ফাঁদ। G = **Gross**।

   **পরীক্ষার জন্য মনে রাখুন**

   | System | পূর্ণরূপ | কাজ |
   |---|---|---|
   | BD-RTGS | Real-Time Gross Settlement | বড় অঙ্কের টাকা, একটি একটি করে, সঙ্গে সঙ্গে |
   | BEFTN | Bangladesh Electronic Funds Transfer Network | অনেক লেনদেন একসঙ্গে, batch ধরে (যেমন বেতন) |
   | NPSB | National Payment Switch Bangladesh | এক bank-এর card বা app দিয়ে অন্য bank-এ লেনদেন |

   - BD-RTGS চালায় **Bangladesh Bank**, শুরু **29 October 2015**।

   </blockquote>
   </details>

7. **What is the full meaning of RTGS?** *[Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 817]*  
   (a) Real Time Gross Settlement  
   (b) Real Transfer Global System  
   (c) Rapid Transaction Guarantee Service  
   (d) Real Time Gateway System

   answer: a — Real Time Gross Settlement  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Real Time Gross Settlement।** এতে প্রতিটি লেনদেন জমিয়ে না রেখে তখনই, পুরো অঙ্কে মেটানো হয়।

   **আগে বেসিকটা বুঝি**

   Bank-গুলো একে অন্যকে সারা দিন টাকা পাঠায়। সেই দেনা-পাওনা মেটানোর নাম **settlement**। এর দুটি পদ্ধতি আছে:

   - **Gross settlement:** প্রতিটি লেনদেন আলাদা করে, পুরো টাকা।
   - **Net settlement:** সব লেনদেন জমিয়ে, যোগ-বিয়োগ করে শুধু পার্থক্যটুকু।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন আজ A bank পাঠাল 10 লাখ B-কে, আর B পাঠাল 7 লাখ A-কে।

   ![Gross: A থেকে B-তে 10 লাখ ও B থেকে A-তে 7 লাখ দুটি আলাদা লেনদেন; Net: দিনের শেষে A থেকে B-তে শুধু 3 লাখ](images/computer-fundamental-gross-vs-net-settlement-0194.svg)
   *উপরের পদ্ধতিটি RTGS-এর: দুটি লেনদেন, দুটিই সঙ্গে সঙ্গে।*

   - ধাপ ১: Gross হলে দুটি লেনদেন: 10 লাখ যাবে, 7 লাখ আসবে।
   - ধাপ ২: Net হলে 10 - 7 = 3, দিনের শেষে A শুধু 3 লাখ দেবে।
   - ধাপ ৩: RTGS প্রথমটি করে, আর করে সঙ্গে সঙ্গে। তাই নাম **Real Time** + **Gross** + **Settlement**।

   লাভ কী? দিনের শেষ পর্যন্ত টাকা বাকি থাকে না। তাই মাঝপথে কোনো bank বিপদে পড়লেও অন্যের পাওনা আটকায় না। অসুবিধা হলো, bank-কে সারা দিন হাতে বেশি নগদ রাখতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Real Transfer Global System: মূল কথা Time, Gross ও Settlement তিনটিই নেই।
   - (c) Rapid Transaction Guarantee Service: বানানো নাম।
   - (d) Real Time Gateway System: শুরুটা ঠিক, কিন্তু G = Gross আর S = Settlement।

   **পরীক্ষার জন্য মনে রাখুন**

   - RTGS = real time + gross। BEFTN = batch, তাই সঙ্গে সঙ্গে নয়।
   - RTGS সাধারণত বড় অঙ্কের জরুরি লেনদেনে লাগে।
   - সাধারণত দেশের central bank এটি চালায়। বাংলাদেশে **BD-RTGS**, চালু 29 October 2015।

   </blockquote>
   </details>

8. **What does "GUI" stand for in computing?** *[Officer (IT) 2026 NPU PreliAna 264], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 862]*  
   (a) Global User Interface  
   (b) Graphical User Interface  
   (c) General Utility Interface  
   (d) Graphical Unit Interconnection

   answer: b — Graphical User Interface  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Graphical User Interface।** ছবি, button ও menu দিয়ে computer চালানোর ব্যবস্থার নাম GUI।

   **আগে বেসিকটা বুঝি**

   - **Interface** = দুই পক্ষের মাঝের সংযোগস্থল।
   - **User interface** = মানুষ যেখান দিয়ে computer-কে নির্দেশ দেয় আর ফল দেখে।
   - **Graphical** = ছবি-ভিত্তিক।

   User interface প্রধানত দুই রকম। একই কাজ, "notes নামে folder বানানো", দুইভাবে দেখুন:

   | | কীভাবে করবেন |
   |---|---|
   | CLI (Command Line Interface) | লিখবেন `mkdir notes`, তারপর Enter |
   | GUI | right-click করে New, তারপর Folder চাপবেন |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: শেষের দুটি অক্ষর UI = **User Interface**। এটি UI, GUI সবখানে একই।
   - ধাপ ২: সামনের G বলে interface-টি কেমন: ছবি-ভিত্তিক, অর্থাৎ **Graphical**।
   - ধাপ ৩: তাই GUI = Graphical User Interface। Windows, macOS, Android সবই এর উদাহরণ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Global User Interface: UI ঠিক আছে, কিন্তু G মানে Global নয়।
   - (c) General Utility Interface: U মানে User, Utility নয়।
   - (d) Graphical Unit Interconnection: G ঠিক, বাকি দুটি ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - GUI-র চার উপাদান **WIMP**: Windows, Icons, Menus, Pointer।
   - GUI শেখা সহজ, তবে memory বেশি নেয়। CLI-তে command মুখস্থ লাগে, তবে অভিজ্ঞদের জন্য দ্রুত।
   - CLI-র উদাহরণ: MS-DOS, Linux shell।
   - GUI-র ধারণা গড়ে ওঠে **Xerox PARC**-এ (Alto, 1973)। এটি জনপ্রিয় করে **Apple Macintosh**, 1984 সালে।

   </blockquote>
   </details>

9. **What does RAM stand for? [ RAM এর পূর্ণরূপ কী? ]** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 350 (ET: ANZA)]*  
   (a) Read Access Memory  
   (b) Random Access Memory  
   (c) Rapid Access Machine  
   (d) Read Active Memory

   answer: b — Random Access Memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Random Access Memory।** এই memory-র যেকোনো ঘরে সরাসরি পৌঁছানো যায়, তাই নাম Random Access।

   **আগে বেসিকটা বুঝি**

   **RAM** হলো computer-এর কাজের টেবিল। পড়ার সময় আলমারি থেকে বই এনে টেবিলে রাখেন, কারণ টেবিল হাতের কাছে। তেমনি program চালালে তা SSD বা hard disk থেকে RAM-এ আসে, আর CPU সেখান থেকে দ্রুত নেয়।

   **এবার প্রশ্নটা সমাধান করি**

   "Random Access" কথাটার মানে দুটি জিনিস তুলনা করলেই পরিষ্কার:

   - **Tape (sequential access):** ক্যাসেটের 10 নম্বর গান শুনতে আগের 9টি পার হতে হয়।
   - **RAM (random access):** 10 নম্বর ঘর হোক বা 10 লাখ নম্বর, সরাসরি যাওয়া যায়। সময়ও লাগে প্রায় সমান।

   এখানে random মানে "এলোমেলো" নয়, "যেকোনো জায়গায় সরাসরি"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Read Access Memory: RAM-এ শুধু পড়া নয়, লেখাও যায়।
   - (c) Rapid Access Machine: RAM দ্রুত ঠিকই, কিন্তু এটি machine নয়, memory।
   - (d) Read Active Memory: বানানো নাম।

   **পরীক্ষার জন্য মনে রাখুন**

   | | RAM | ROM |
   |---|---|---|
   | পূর্ণরূপ | Random Access Memory | Read Only Memory |
   | বিদ্যুৎ গেলে | তথ্য মুছে যায় (**volatile**) | তথ্য থাকে (**non-volatile**) |
   | কী থাকে | চলমান program ও data | computer চালু করার নির্দেশনা |

   - **SRAM:** flip-flop দিয়ে তৈরি, দ্রুত, refresh লাগে না, cache-এ ব্যবহার হয়।
   - **DRAM:** capacitor দিয়ে তৈরি, বারবার refresh লাগে, main memory-তে ব্যবহার হয়।
   - গতির ক্রম (বেশি থেকে কম): register, cache, RAM, SSD, hard disk।

   </blockquote>
   </details>

10. **CMP এর পূর্ণ অভিব্যক্তি হলো-** *[BPSC Senior Instructor (MEW) 2021 CMPCT 145 (ET: N/A)]*  
   (ক) Common Project Method  
   (খ) Common Path Method a  
   (গ) Critical Project Method  
   (ঘ) Critical Path Method

   answer: ঘ — Critical Path Method  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) Critical Path Method।** প্রশ্নে "CMP" ছাপা হয়েছে, আসলে হবে **CPM**। এটি একটি project-এর সময় পরিকল্পনা করার পদ্ধতি।

   **আগে বেসিকটা বুঝি**

   - **Project** মানে অনেকগুলো কাজ মিলিয়ে একটি বড় কাজ, যেমন বাড়ি বানানো।
   - কিছু কাজ অন্যটি শেষ না হলে শুরু করা যায় না। ভিত্তি না হলে দেয়াল ওঠে না।
   - **Path** মানে শুরু থেকে শেষ পর্যন্ত এমন পরপর কাজের একটি শিকল।
   - **Critical path** হলো সবচেয়ে **লম্বা** সময়ের শিকলটি।

   **এবার প্রশ্নটা সমাধান করি**

   একটি ছোট project দেখি:

   ![A (3 দিন)-এর পর B (4 দিন) ও C (1 দিন) একসঙ্গে চলে, দুটি শেষ হলে D (2 দিন); A-B-D পথ 9 দিনের, এটিই critical path](images/computer-fundamental-critical-path-0197.svg)
   *লাল পথটি সবচেয়ে লম্বা, এটিই critical path।*

   - ধাপ ১: A-B-D পথে সময় = 3 + 4 + 2 = **9 দিন**।
   - ধাপ ২: A-C-D পথে সময় = 3 + 1 + 2 = 6 দিন।
   - ধাপ ৩: D শুরু হতে B আর C দুটিই শেষ হতে হবে। তাই project 9 দিনের আগে শেষ হবে না।
   - ধাপ ৪: B এক দিন দেরি করলে পুরো project এক দিন পেছাবে। কিন্তু C 3 দিন দেরি করলেও ক্ষতি নেই। এই ছাড়টুকুর নাম **float** বা **slack**।

   এই "critical path" খুঁজে পরিকল্পনা করা হয় বলেই নাম Critical Path Method।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Common Project Method: C মানে Critical, Common নয়।
   - (খ) Common Path Method: Path ঠিক, Common ভুল। শেষের বাড়তি "a" ছাপার ভুল।
   - (গ) Critical Project Method: Critical ঠিক, কিন্তু P মানে Path।

   **পরীক্ষার জন্য মনে রাখুন**

   - Critical path = সবচেয়ে **লম্বা** পথ = project শেষ করার **সর্বনিম্ন** সময়। এর কাজগুলোর float = 0।
   - CPM-এ প্রতিটি কাজের একটিই নির্দিষ্ট সময় ধরা হয়। **PERT**-এ ধরা হয় তিনটি: optimistic (o), most likely (m), pessimistic (p)।
   - PERT-এর expected time $= \frac{o + 4m + p}{6}$
   - PERT = Program Evaluation and Review Technique।
   - CPM তৈরি করেন Morgan Walker (DuPont) ও James Kelley (Remington Rand), 1950-এর দশকের শেষে।

   </blockquote>
   </details>

11. **What is the full name of LCD?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 219 (ET: N/A)]*  
   A) Light control diode  
   B) Light crystal display  
   C) Liquid crystal diode  
   D) Liquid crystal display

   answer: D — Liquid crystal display  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Liquid crystal display।** LCD হলো পাতলা পর্দা, যেখানে liquid crystal নামের পদার্থ আলো আটকে বা ছেড়ে দিয়ে ছবি বানায়।

   **আগে বেসিকটা বুঝি**

   - **Liquid crystal:** এমন পদার্থ, যা তরলের মতো বইতে পারে, আবার crystal-এর মতো এর অণুগুলো সাজানো থাকে।
   - **Display:** পর্দা, যেখানে ছবি দেখা যায়।

   একটি কথা খুব জরুরি: liquid crystal **নিজে আলো দেয় না**। আলো আসে পেছনের একটি বাতি থেকে, যার নাম **backlight**।

   **এবার প্রশ্নটা সমাধান করি**

   জানালার পর্দার কথা ভাবুন। সূর্যের আলো বাইরে থেকে আসে, পর্দা শুধু ঠিক করে কতটা ঢুকবে। LCD-ও তাই:

   ![Backlight-এর আলো polarizer, liquid crystal, দ্বিতীয় polarizer ও color filter পার হয়ে চোখে আসে](images/computer-fundamental-lcd-layers-0198.svg)
   *বাম থেকে ডানে আলোর পথ দেখুন। মাঝের সবুজ স্তরটি আলো নিয়ন্ত্রণ করে।*

   - ধাপ ১: Backlight সবসময় আলো দেয়।
   - ধাপ ২: প্রতিটি pixel-এ (পর্দার ছোট্ট বিন্দু) voltage দিলে liquid crystal-এর অণু ঘুরে যায়।
   - ধাপ ৩: অণু কতটা ঘুরল, তার উপর নির্ভর করে কতটা আলো পার হবে। Color filter তাতে রং দেয়।

   যে **display** কাজ করে **liquid crystal** দিয়ে, তার নাম Liquid Crystal Display।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Light control diode: LCD আলো নিয়ন্ত্রণ করে ঠিকই, কিন্তু পূর্ণরূপ এটি নয়।
   - (B) Light crystal display: L মানে Liquid, Light নয়।
   - (C) Liquid crystal diode: D মানে Display। Diode আছে LED-তে (Light Emitting Diode), তাই অনেকে গুলিয়ে ফেলেন।

   **পরীক্ষার জন্য মনে রাখুন**

   - LCD-তে backlight **লাগে**। **OLED**-এর প্রতিটি pixel নিজেই আলো দেয়, তাই backlight লাগে না ও কালো রং গাঢ় হয়।
   - বাজারের "LED TV" সাধারণত LCD-ই, শুধু backlight-টি LED।
   - LCD panel: **TN** (দ্রুত ও সস্তা), **IPS** (রং ভালো, পাশ থেকেও পরিষ্কার), **VA** (contrast বেশি)।
   - CRT = Cathode Ray Tube, পুরোনো ভারী monitor।

   </blockquote>
   </details>

12. **MIRC Means-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 193 (ET: N/A)]*  
   (a) Magnetic Ink Character Reader  
   (b) Magnetic Ink Code Reader  
   (c) Magnetic Ink Case Reader  
   (d) None

   answer: a — Magnetic Ink Character Reader  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Magnetic Ink Character Reader।** প্রশ্নের "MIRC" ছাপার ভুল, হবে **MICR**। এটি চেকের নিচের magnetic কালির সংখ্যা পড়ে।

   **আগে বেসিকটা বুঝি**

   Bank-এর একটি চেক হাতে নিলে নিচে একটু অদ্ভুত দেখতে এক সারি সংখ্যা পাবেন। সাধারণ কালি নয়, এগুলো ছাপা হয় iron oxide মেশানো কালিতে। এই কালিকে চুম্বক বানানো যায়, তাই নাম **magnetic ink**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **M, I** = Magnetic Ink, মানে চুম্বক-কালি।
   - ধাপ ২: **C** = Character, মানে একটি অক্ষর বা সংখ্যা। যন্ত্র একটি একটি সংখ্যা চেনে।
   - ধাপ ৩: **R** = Reader, মানে পাঠক যন্ত্র। বেশির ভাগ বইয়ে প্রযুক্তিটির নাম Magnetic Ink Character **Recognition** (চিনে নেওয়া)। অপশনে সেটি নেই, তাই (a)-ই ঠিক।

   এত কষ্ট কেন? চেকের উপর সিল বা কলমের দাগ পড়তে পারে। সাধারণ কালি magnetic নয়, তাই যন্ত্র তা টেরই পায় না। নিচের সংখ্যা ঠিকই পড়ে ফেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Magnetic Ink **Code** Reader: C মানে Character, Code নয়। "Code" শব্দটি আছে barcode reader-এ।
   - (c) Magnetic Ink **Case** Reader: Case-এর এখানে কোনো অর্থ নেই।
   - (d) None হবে না, কারণ (a) ঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   | যন্ত্র | কী পড়ে | কোথায় |
   |---|---|---|
   | MICR | magnetic কালির সংখ্যা | bank-এর চেক |
   | OCR | ছাপা লেখা | বই বা কাগজ scan |
   | OMR | ভরাট করা বৃত্ত | MCQ উত্তরপত্র |
   | Barcode reader | কালো দাগ | দোকানের পণ্য |

   - MICR line-এ থাকে cheque number, bank বা শাখার code (routing number) ও account number।
   - দুটি font: **E-13B** (14টি character) ও **CMC-7** (ফ্রান্স, ইতালি ইত্যাদি দেশে)।
   - চারটিই input device।

   </blockquote>
   </details>

13. **An acronym for Conference/Committee on Data Systems Languages is?** *[Combined Bank Maintenance Engineer 2018 CMPCT 227 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024]*  
   A) Collute  
   B) CCD  
   C) CODASYL  
   D) DASD

   answer: C — CODASYL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) CODASYL।** Conference/Committee on Data Systems Languages নামের প্রতিটি শব্দ থেকে একটু একটু নিয়ে এই সংক্ষেপ বানানো।

   **আগে বেসিকটা বুঝি**

   **Acronym** মানে বড় নামের অংশ জুড়ে বানানো ছোট নাম।

   1950-এর দশকে একেক computer-এর programming language ছিল একেক রকম। এক যন্ত্রের জন্য লেখা program অন্য যন্ত্রে চলত না। সমাধান খুঁজতে **1959** সালে computer কোম্পানি ও আমেরিকান সরকারের লোকজন মিলে একটি কমিটি করেন। সেটিই CODASYL।

   **মনে রাখার সহজ উপায়**

   নামটি টুকরা করে মিলিয়ে নিন:

   | শব্দ | নেওয়া অংশ |
   |---|---|
   | **Co**nference / **Co**mmittee **o**n | CO |
   | **Da**ta | DA |
   | **Sy**stems | SY |
   | **L**anguages | L |

   মাঝের S-টি Systems থেকেই আসে। মোটামুটি CO + DA + SY(S) + L, আর শুধু CODASYL নামেই এই টুকরাগুলো আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Collute কোনো acronym নয়, সম্ভবত "Collate" শব্দের ছাপার ভুল।
   - (B) CCD = Charge-Coupled Device। Camera বা scanner-এ আলোকে বৈদ্যুতিক সংকেতে বদলায়।
   - (D) DASD = Direct Access Storage Device। IBM-এর দেওয়া নাম, যেমন hard disk।

   **পরীক্ষার জন্য মনে রাখুন**

   - CODASYL-এর সবচেয়ে বড় অবদান **COBOL** (Common Business-Oriented Language), ব্যবসার হিসাবের ভাষা।
   - এর **Data Base Task Group (DBTG)** 1969 সালে **network data model**-এর নিয়ম প্রকাশ করে।
   - তাই "CODASYL model" মানে network model। Relational model দেন **E. F. Codd** (1970)। Codd আর CODASYL গুলিয়ে ফেলবেন না।
   - COBOL-এ বড় প্রভাব ছিল **Grace Hopper**-এর FLOW-MATIC ভাষার।

   </blockquote>
   </details>

14. **An acronym for Conference/Committee on Data Systems Languages is?** *[Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)]*  
   A) DASD  
   B) CCD  
   C) CODASYL  
   D) None of them

   answer: C — CODASYL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) CODASYL।** এটি Conference/Committee on Data Systems Languages-এর সংক্ষেপ। COBOL ভাষা আর network database model এসেছে এই দল থেকে।

   **আগে বেসিকটা বুঝি**

   CODASYL কোনো যন্ত্র বা software নয়, এটি মানুষের একটি **কমিটি**। গঠিত হয় 1959 সালে। লক্ষ্য ছিল এমন একটি ভাষা, যা সব কোম্পানির computer-এ চলবে। নামের ভেতরেই কাজটি লেখা: **Data Systems**-এর জন্য **Languages**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের নামে "Languages" আছে, তাই সংক্ষেপে L থাকার কথা। CODASY**L**-এ আছে; DASD আর CCD-তে নেই।
   - ধাপ ২: **Co**nference on **Da**ta **Sy**stems **L**anguages থেকেই CODASYL।

   এই দলের Data Base Task Group (DBTG) 1969 সালে **network data model** দেয়। আগের hierarchical model-এর সঙ্গে তফাত ছবিতে দেখুন:

   ![বামে hierarchical model: Supplier-এর নিচে Part, একটি parent; ডানে network model: Order record-এর দুটি owner, Customer ও Product](images/computer-fundamental-hierarchical-vs-network-0201.svg)
   *ডানে Order-এর উপরে দুটি তীর, অর্থাৎ দুটি parent। বামে প্রতিটি record-এর একটি।*

   Network model-এ উপরের record-কে বলে **owner**, নিচেরটিকে **member**, আর সম্পর্কটিকে **set**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) DASD = Direct Access Storage Device। যে storage-এ সরাসরি যেকোনো জায়গায় যাওয়া যায়, যেমন disk।
   - (B) CCD = Charge-Coupled Device, camera-র আলো ধরার sensor।
   - (D) None of them হবে না, কারণ C ঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - CODASYL: 1959। ফল: **COBOL** ও **network model**।
   - Hierarchical model: tree, এক child-এর একটিই parent। উদাহরণ IBM IMS।
   - Network model: graph, এক record-এর একাধিক parent হতে পারে।
   - Relational model: table, E. F. Codd, 1970।

   </blockquote>
   </details>

15. **An acronym for conference of Data systems languages is –** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 249 (ET: N/A)]*  
   A) Collate  
   B) CODASYL  
   C) CCD  
   D) DASD

   answer: B — CODASYL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) CODASYL।** পুরো নাম Conference on Data Systems Languages, যে দলের হাতে COBOL ভাষার জন্ম।

   **আগে বেসিকটা বুঝি**

   **Conference** মানে আলোচনার জন্য অনেকের একত্র হওয়া। 1959 সালের May মাসে আমেরিকার প্রতিরক্ষা দপ্তর Pentagon-এ এমন একটি সভা বসে। বিষয়: ব্যবসার data নিয়ে কাজ করার জন্য সবার জন্য একটি সাধারণ programming language। সেই উদ্যোগের নাম হয় CODASYL।

   **মনে রাখার সহজ উপায়**

   প্রশ্নের নামটি পড়তে পড়তে মোটা অংশগুলো জোড়া দিন: **Co**nference on **Da**ta **Sy**stems **L**anguages। যা দাঁড়ায়, তা CODASYL-এর সঙ্গেই মেলে। আর "languages" শুনলেই মনে করুন সেই দলের ভাষা **COBOL**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Collate একটি সাধারণ English শব্দ, acronym নয়। মানে page বা record ঠিক ক্রমে সাজানো। Printer-এর option-এ শব্দটি দেখা যায়।
   - (C) CCD = Charge-Coupled Device, camera ও scanner-এর sensor।
   - (D) DASD = Direct Access Storage Device, যেমন disk। শুরুতে "DA" আছে বলে ধোঁকা লাগতে পারে, কিন্তু এটি যন্ত্র, কোনো conference নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - CODASYL: 1959, ফল **COBOL** (Common Business-Oriented Language)।
   - CODASYL-এর **DBTG** (Data Base Task Group) দেয় network data model, 1969 সালে।
   - সেখান থেকেই পরিচিত হয় দুটি শব্দ:
     - **Schema:** পুরো database-এর নকশা।
     - **Subschema:** একটি program তার যে অংশটুকু দেখে।
   - একই প্রশ্ন "Committee on Data Systems Languages" লিখেও আসে, উত্তর একই।

   </blockquote>
   </details>

16. **OCR Stands for ________** *[BREB Assistant General Manager (IT) 2016 CMPCT 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1039]*  
   A) Optical CPU recognition  
   B) Optical character recognition  
   C) Optical character reading  
   D) other character reading

   answer: B — Optical character recognition  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Optical character recognition।** OCR ছবির ভেতরের লেখা চিনে তাকে এমন text বানায়, যা copy বা edit করা যায়।

   **আগে বেসিকটা বুঝি**

   বইয়ের একটি পাতার photo তুললেন। আপনি পড়তে পারছেন, কিন্তু computer-এর কাছে এটি শুধু রঙিন বিন্দু। সে জানে না কোথায় "A" আছে। তাই photo-র কোনো শব্দ search করা যায় না।

   OCR এই সমস্যার সমাধান। নামের তিন অংশ:

   - **Optical** = আলো দিয়ে দেখা। Scanner বা camera আলোর সাহায্যে ছবি নেয়।
   - **Character** = একটি অক্ষর, সংখ্যা বা চিহ্ন।
   - **Recognition** = চিনতে পারা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Scanner পাতাটির ছবি তোলে (optical)।
   - ধাপ ২: Software ছবির প্রতিটি আকৃতি (character) আলাদা করে।
   - ধাপ ৩: আকৃতি মিলিয়ে ঠিক করে কোনটি কোন অক্ষর (recognition)।
   - ধাপ ৪: পাওয়া যায় সাধারণ text, যা Word-এ edit করা যায়।

   আসল কাজ ধাপ ৩-এর **চেনা**, তাই R = Recognition।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Optical CPU recognition: CPU হলো processor, লেখা পড়ার সঙ্গে সম্পর্ক নেই।
   - (C) Optical character **reading**: কাছাকাছি শোনায়, এটাই ফাঁদ। প্রচলিত পূর্ণরূপে শব্দটি recognition।
   - (D) other character reading: O মানে Optical।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংক্ষেপ | পূর্ণরূপ | কী পড়ে |
   |---|---|---|
   | OCR | Optical Character Recognition | ছাপা লেখা |
   | ICR | Intelligent Character Recognition | হাতের লেখা |
   | OMR | Optical Mark Recognition | দাগ বা ভরাট বৃত্ত আছে কি না |
   | MICR | Magnetic Ink Character Recognition | চেকের magnetic কালির সংখ্যা |

   - OMR অক্ষর চেনে না, শুধু দেখে নির্দিষ্ট জায়গায় দাগ আছে কি না।

   </blockquote>
   </details>

17. **The computer code of the interchange of information between terminals is—** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1048]*  
   A) ASCII  
   B) BCD  
   C) EBCDIC  
   D) All of them

   answer: A — ASCII  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) ASCII।** যন্ত্রে যন্ত্রে লেখা আদান-প্রদানের জন্যই এই code বানানো, নামের ভেতরেই "Information Interchange" আছে।

   **আগে বেসিকটা বুঝি**

   Computer শুধু 0 আর 1 বোঝে, অক্ষর বোঝে না। তাই প্রতিটি অক্ষরকে একটি সংখ্যা দিতে হয়। এই অক্ষর-সংখ্যার তালিকাকে বলে **character code**।

   **Terminal** মানে keyboard ও পর্দাওয়ালা যন্ত্র, যা দিয়ে মানুষ computer-এর সঙ্গে কাজ করে।

   এখন দুটি terminal যদি আলাদা তালিকা মানে, তবে একজন "A" পাঠালে অন্যজন অন্য কিছু দেখবে। তাই দরকার সবার জন্য একই তালিকা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "code of the **interchange of information**"।
   - ধাপ ২: ASCII-র পূর্ণরূপ **American Standard Code for Information Interchange**। কথাগুলো হুবহু মিলে যায়।
   - ধাপ ৩: উদাহরণ: আপনি "A" চাপলে যায় 65, অর্থাৎ 1000001। ওপাশের যন্ত্রও জানে 65 = "A"। তাই ঠিক অক্ষরটিই দেখা যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) BCD (Binary Coded Decimal) 0 থেকে 9 প্রতিটি অঙ্ককে 4 bit-এ লেখে। মূলত সংখ্যার জন্য, লেখা আদান-প্রদানের জন্য নয়।
   - (C) EBCDIC-এর নামেও "Interchange" আছে, তাই এটিই বড় ফাঁদ। কিন্তু এটি IBM-এর নিজের code, চলে মূলত IBM mainframe-এ।
   - (D) All of them হবে না, কারণ সবার জন্য সাধারণ standard শুধু ASCII।

   **পরীক্ষার জন্য মনে রাখুন**

   | Code | Bit | Character সংখ্যা |
   |---|---|---|
   | ASCII | 7 | $2^7 = 128$ |
   | Extended ASCII | 8 | $2^8 = 256$ |
   | EBCDIC (IBM) | 8 | 256 |
   | BCD | প্রতি অঙ্কে 4 | শুধু 0 থেকে 9 |

   - "A" = 65, "a" = 97, "0" = 48। বড় ও ছোট হাতের অক্ষরের তফাত 32।
   - পৃথিবীর সব ভাষার জন্য আছে **Unicode**।

   </blockquote>
   </details>

18. **What is TEST SYNC?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 269 (ET: N/A)]*  
   a. A testing tool  
   b. A diagnostic tool  
   c. A tracking tool  
   d. A recovery tool

   answer: b — A diagnostic tool  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A diagnostic tool।** TEST SYNC-কে ধরা হয় এমন tool, যা দুটি system ঠিকমতো মিলে চলছে কি না পরীক্ষা করে।

   **আগে বেসিকটা বুঝি**

   - **Sync** (synchronization) মানে দুটি জিনিসকে তাল মিলিয়ে রাখা। যেমন phone আর laptop-এ একই contact list।
   - **Diagnose** মানে সমস্যা কোথায় তা খুঁজে বের করা। ডাক্তার রক্ত পরীক্ষা করে রোগ ধরেন, ওটাই diagnosis।
   - **Diagnostic tool** মানে যে software পরীক্ষা করে বলে দেয় system-এর কোথায় সমস্যা।

   **এবার প্রশ্নটা সমাধান করি**

   এই পরীক্ষার আশপাশের প্রশ্নগুলো Cisco নিয়ে। পরের প্রশ্নটিই Cisco **ICM** সম্পর্কে। ICM-এ নিরাপত্তার জন্য মূল server দুই কপি থাকে, side A আর side B।

   - ধাপ ১: দুই side-কে সবসময় একই অবস্থায় থাকতে হয়, অর্থাৎ sync-এ।
   - ধাপ ২: নামটি ভাঙুন: TEST + SYNC = sync ঠিক আছে কি না তার পরীক্ষা।
   - ধাপ ৩: সমস্যা আছে কি না ধরা মানেই diagnosis। তাই উত্তর (b)।

   **সতর্কতা:** Cisco-র একটি উপস্থাপনায় TESTSYNC নামটি ICM-এর একটি process হিসেবে আছে, কিন্তু কাজের ব্যাখ্যা নেই। তাই উত্তরটি পরীক্ষার key ও নামের অর্থ থেকে বোঝানো হলো, সরাসরি official সংজ্ঞা থেকে নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) A testing tool: নামে TEST থাকায় টানে। সাধারণত testing tool বলতে software-এর ভুল খোঁজার tool বোঝায়। এখানে দেখা হচ্ছে চলন্ত system-এর অবস্থা।
   - (c) A tracking tool: সময়ের সঙ্গে কোনো কিছুর খোঁজ রাখে, যেমন parcel tracking।
   - (d) A recovery tool: হারানো data ফিরিয়ে আনে। TEST SYNC কিছু ফেরায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Diagnostic tool-এর পরিচিত উদাহরণ: `ping` (অন্য যন্ত্রে পৌঁছানো যায় কি না), `traceroute` (পথে কোথায় আটকায়), POST (computer চালুর সময় hardware পরীক্ষা)।
   - Cisco ICM-এর documentation-এ থাকা দুটি tool: `rttest` (router-এর অবস্থা), `opctest` (peripheral gateway)।
   - Diagnostic **ধরে**, recovery **ফেরায়**, tracking **খোঁজ রাখে**।

   </blockquote>
   </details>

19. **What is the full form ICM?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 269 (ET: N/A)]*  
   a. Cisco Intelligent Contact Management  
   b. Cisco intellectual connection management  
   c. Cisco isolated contact management  
   d. Cisco recovery management

   answer: a — Cisco Intelligent Contact Management  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Cisco Intelligent Contact Management।** কোন গ্রাহকের call কোন agent-এর কাছে যাবে, তা বুদ্ধি খাটিয়ে ঠিক করে Cisco-র এই software।

   **আগে বেসিকটা বুঝি**

   - **Cisco** = network যন্ত্র ও software-এর বড় আমেরিকান কোম্পানি।
   - **Contact center** (call center) = যেখানে অনেক কর্মী গ্রাহকের call, chat ও email-এর উত্তর দেন।
   - **Agent** = সেই কর্মী।
   - **Contact** = গ্রাহকের প্রতিটি যোগাযোগ, শুধু phone নয়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন একটি bank-এর call center আছে ঢাকা আর চট্টগ্রামে। একজন গ্রাহক credit card নিয়ে call করলেন।

   - ধাপ ১: ICM দেখে, কোন শহরে কোন agent এখন ফাঁকা আছেন।
   - ধাপ ২: দেখে, credit card-এর কাজ কে জানেন।
   - ধাপ ৩: কোম্পানির লেখা নিয়ম (**routing script**) মেনে call-টি সেই agent-কে দেয়।

   বুদ্ধি করে বেছে দেওয়া = **Intelligent**, গ্রাহকের যোগাযোগ = **Contact**, সামলানো = **Management**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) intellectual connection management: Intellectual মানে বুদ্ধিজীবী ধরনের, আর C মানে Contact, connection নয়।
   - (c) isolated contact management: Isolated মানে আলাদা করা। ICM উল্টো একাধিক জায়গার center-কে একসঙ্গে চালায়।
   - (d) recovery management: I আর C-র কোনো শব্দই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংক্ষেপ | পূর্ণরূপ | কাজ |
   |---|---|---|
   | ICM | Intelligent Contact Management | call কোথায় যাবে ঠিক করা |
   | IVR | Interactive Voice Response | "বাংলার জন্য 1 চাপুন" |
   | CTI | Computer Telephony Integration | phone ও computer জোড়া দেওয়া |
   | ACD | Automatic Call Distributor | call ভাগ করে দেওয়া |

   - নতুন নাম: Cisco **Unified** Intelligent Contact Management Enterprise।

   </blockquote>
   </details>

20. **Cisco IOS firewall is aware of VRF. What is the full from of VRF?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 269 (ET: N/A)]*  
   a. Virtual routing and forwarding  
   b. Visual route and forward  
   c. Virtual route and field  
   d. Visual field

   answer: a — Virtual routing and forwarding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Virtual routing and forwarding।** VRF একটি router-কে এমনভাবে ভাগ করে, যেন ভেতরে কয়েকটি আলাদা router আছে।

   **আগে বেসিকটা বুঝি**

   - **Router:** যে যন্ত্র এক network থেকে অন্য network-এ packet (data-র ছোট টুকরা) পাঠায়।
   - **Routing table:** router-এর পথের তালিকা: "এই ঠিকানায় যেতে হলে ওই দিকে যাও"।
   - **Forwarding:** তালিকা দেখে packet-কে সেই দিকে পাঠিয়ে দেওয়া।
   - **Virtual:** বাস্তবে আলাদা যন্ত্র নয়, কিন্তু কাজ করে আলাদার মতো।

   সাধারণ router-এ routing table একটি। VRF থাকলে **একই router-এ একাধিক** routing table থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   ![একটি router-এর ভেতরে দুটি আলাদা routing table, VRF A ও VRF B; দুই গ্রাহকেরই network 10.0.0.0/24 কিন্তু মেশে না](images/computer-fundamental-vrf-two-tables-0207.svg)
   *দুই গ্রাহকের address একই, তবু সমস্যা নেই, কারণ table আলাদা।*

   - ধাপ ১: একটি internet কোম্পানির দুই গ্রাহক, দুজনেই ভেতরে 10.0.0.0/24 ব্যবহার করে।
   - ধাপ ২: একটি মাত্র table হলে router বুঝত না packet কার কাছে যাবে।
   - ধাপ ৩: VRF দুজনকে দুটি table দেয়। A-র packet শুধু A-র table দেখে, B-রটি B-র।

   "Firewall VRF aware" মানে firewall-ও এই ভাগগুলো চেনে এবং প্রতিটি VRF-এ আলাদা নিরাপত্তা নিয়ম চালাতে পারে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Visual route and forward: V মানে Virtual। Visual মানে চোখে দেখার বিষয়।
   - (c) Virtual route and field: শুরু ঠিক, কিন্তু F মানে **forwarding**।
   - (d) Visual field: R-এর কোনো শব্দই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - VRF কাজ করে **Layer 3**-এ। Layer 2-তে একই রকম ভাগ করে **VLAN**।
   - VRF-এ **একই বা overlapping IP address** নিরাপদে ব্যবহার করা যায়।
   - **VRF-Lite:** MPLS ছাড়া VRF।
   - VRF-এর বড় ব্যবহার MPLS VPN-এ, তাই একে VPN Routing and Forwarding-ও বলা হয়।

   </blockquote>
   </details>

21. **DIP stands for ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. Developer Induction Printer  
   b. Dual Inline Package  
   c. Durable Iclonic Plastic  
   d. Dual Independent

   answer: b — Dual Inline Package  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Dual Inline Package।** যে chip-এর দুই পাশে দুই সারি pin থাকে, তার খোলসের নাম DIP।

   **আগে বেসিকটা বুঝি**

   - **IC** (integrated circuit) বা chip: এক টুকরা silicon-এর উপর বানানো অসংখ্য ছোট circuit। টুকরাটি খুব ছোট ও নাজুক।
   - **Package:** সেই silicon-কে ঢেকে রাখা plastic বা ceramic-এর খোলস। এর গায়ে থাকে **pin**, যা দিয়ে chip-টি board-এ লাগে।

   Package না থাকলে এত ছোট জিনিসে তার লাগানোই যেত না।

   **এবার প্রশ্নটা সমাধান করি**

   ![কয়েকটি কালো DIP chip, প্রতিটির লম্বা দুই পাশে সমান্তরাল দুই সারি ধাতব pin](images/computer-fundamental-integrated-circuit.webp)
   *প্রতিটি chip-এর দুই পাশের pin-এর সারি দেখুন। ছবি: GeeksforGeeks।*

   - ধাপ ১: **Dual** = দুই। ছবিতে pin-এর সারি দুটি।
   - ধাপ ২: **Inline** = সোজা লাইনে সাজানো।
   - ধাপ ৩: **Package** = chip-এর খোলস।

   Pin-গুলো board-এর ছিদ্রে ঢুকিয়ে নিচ থেকে ঝালাই করা হয়। একে বলে **through-hole** পদ্ধতি। Socket-এ বসালে হাত দিয়ে খুলে বদলানোও যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Developer Induction Printer: বানানো নাম, printer-এর সঙ্গে DIP-এর সম্পর্ক নেই।
   - (c) Durable Iclonic Plastic: অর্থহীন। "Iclonic" কোনো শব্দই নয়।
   - (d) Dual Independent: P-এর শব্দটি নেই, তাই অসম্পূর্ণ।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংক্ষেপ | পূর্ণরূপ | কী |
   |---|---|---|
   | DIP | Dual Inline Package | দুই সারি pin-এর chip |
   | SIP | Single Inline Package | এক সারি pin |
   | SIMM | Single Inline Memory Module | পুরোনো RAM, 32-bit পথ |
   | DIMM | Dual Inline Memory Module | এখনকার RAM, 64-bit পথ |

   - DIP তৈরি হয় Fairchild-এ, 1964 সালে। পাশাপাশি দুই pin-এর দূরত্ব 0.1 inch।
   - এখন বেশির ভাগ chip **surface-mount**: ছিদ্র লাগে না, board-এর উপরেই বসে।

   </blockquote>
   </details>

22. **What is the full form of UX?** *[Officer (IT) 31 Jul 2026 (ET: BIBM)]*  
   A) User Extension  
   B) Universal Experience  
   C) User Experience  
   D) User Execution

   answer: C — User Experience  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) User Experience।** কোনো product ব্যবহারের শুরু থেকে শেষ পর্যন্ত একজন মানুষের অভিজ্ঞতাই UX।

   **আগে বেসিকটা বুঝি**

   - **U** = User, ব্যবহারকারী।
   - **X** = e**X**perience, অভিজ্ঞতা। E-এর বদলে জোরালো শোনায় এমন অক্ষর X নেওয়া হয়েছে।

   UX-এর পাশে আরেকটি শব্দ প্রায়ই আসে: **UI** (User Interface)। UI হলো পর্দায় যা দেখেন ও চাপেন: button, রং, লেখা।

   **এবার প্রশ্নটা সমাধান করি**

   ট্রেনের ticket কাটার একটি website ধরি। দুটির পার্থক্য দেখুন:

   | প্রশ্ন | কোনটির বিষয় |
   |---|---|
   | Button-এর রং কী? লেখা কত বড়? | UI |
   | Ticket কাটতে কয় ধাপ লাগল? | UX |
   | টাকা কেটে ticket না এলে সাহায্য পেলেন? | UX |
   | আবার ব্যবহার করতে ইচ্ছা হয়? | UX |

   UX পুরো যাত্রার অনুভূতি। তাই এর পূর্ণরূপ User **Experience**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) User Extension: Extension মানে বাড়তি অংশ। এতেও "Ex" আছে বলে ধোঁকা দেয়।
   - (B) Universal Experience: X ঠিক, কিন্তু U মানে User।
   - (D) User Execution: Execution মানে চালানো বা সম্পাদন।

   **পরীক্ষার জন্য মনে রাখুন**

   - UI হলো UX-এর একটি অংশ। UI সুন্দর হলেও UX খারাপ হতে পারে।
   - **Usability** (কত সহজে ব্যবহার করা যায়) UX-এর একটি দিক, পুরোটা নয়।
   - UX designer-এর কাজ: user research, **wireframe** (পর্দার খসড়া নকশা), **prototype** (নমুনা), usability test।
   - শব্দটি জনপ্রিয় করেন **Don Norman**, 1990-এর দশকে Apple-এ কাজ করার সময়।

   </blockquote>
   </details>

23. **What does NPSB stand for in Bangladesh's banking sector?** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*  
   A) National Payment System of Banks  
   B) National Payment Switch Bangladesh  
   C) National Processing Service Bureau  
   D) Network Payment and Settlement Board

   answer: B — National Payment Switch Bangladesh  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) National Payment Switch Bangladesh।** বাংলাদেশের সব bank-কে লেনদেনের জন্য এক জায়গায় জোড়া দেয় NPSB।

   **আগে বেসিকটা বুঝি**

   **Switch** মানে এখানে বাতির switch নয়। এটি এমন কেন্দ্রীয় computer system, যা এক bank-এর অনুরোধ ঠিক অন্য bank-টিতে পৌঁছে দেয়। পুরোনো telephone exchange-এর মতো: সবাই exchange-এ যুক্ত, তাই যে কেউ যে কাউকে call করতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   ![মাঝখানে NPSB, চারপাশে চারটি bank, প্রতিটি শুধু NPSB-র সঙ্গে যুক্ত](images/computer-fundamental-npsb-hub-0210.svg)
   *প্রতিটি bank শুধু একটি লাইনে যুক্ত, তবু সবাই সবার সঙ্গে লেনদেন করতে পারে।*

   আপনার card A bank-এর, কিন্তু সামনে আছে B bank-এর ATM:

   - ধাপ ১: B-র ATM আপনার অনুরোধ পাঠায় NPSB-তে।
   - ধাপ ২: NPSB সেটি পাঠায় A bank-এ। A দেখে balance আছে কি না।
   - ধাপ ৩: A "হ্যাঁ" বললে উত্তর NPSB হয়ে B-তে ফেরে, আর টাকা বের হয়।

   সারা দেশের জন্য = **National**, লেনদেন = **Payment**, পথ জুড়ে দেওয়া = **Switch**, দেশ = **Bangladesh**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) National Payment **System of Banks**: খুব কাছাকাছি, এটাই ফাঁদ। S = Switch, B = Bangladesh।
   - (C) National Processing Service Bureau: P মানে Payment।
   - (D) Network Payment and Settlement Board: N মানে National। NPSB কোনো board বা কমিটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংক্ষেপ | কাজ | শুরু |
   |---|---|---|
   | NPSB | ATM, POS, internet banking, এক bank থেকে অন্য bank-এ | 27 December 2012 |
   | BACPS | চেক clearing | October 2010 |
   | BEFTN | অনেক লেনদেন একসঙ্গে, batch-এ | February 2011 |
   | BD-RTGS | বড় অঙ্ক, সঙ্গে সঙ্গে | 29 October 2015 |

   - NPSB চালায় **Bangladesh Bank**।
   - দেশের নিজস্ব debit card **TakaPay** (1 November 2023) NPSB দিয়েই চলে।

   </blockquote>
   </details>

## Keyboard Shortcuts (7)

1. **Which shortcut key is used for creating a new folder in Windows OS?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Ctrl+N  
    খ) Ctrl+Shift+N  
    গ) Alt+N  
    ঘ) Ctrl+Alt+N

   answer: খ — Ctrl+Shift+N  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Ctrl+Shift+N।** Desktop বা File Explorer-এ এই তিনটি key একসঙ্গে চাপলেই নতুন folder তৈরি হয়।

   **আগে বেসিকটা বুঝি**

   - **Shortcut key:** mouse-এ কয়েকবার click না করে কয়েকটি key একসঙ্গে চেপে কাজ সারা।
   - **Folder:** file গুছিয়ে রাখার খাম।
   - **File Explorer:** Windows-এর যে window-তে file ও folder দেখা যায়।

   Mouse দিয়ে folder বানাতে লাগে: right-click, তারপর New, তারপর Folder। Shortcut-এ এক চাপেই হয়।

   **মনে রাখার সহজ উপায়**

   N মানে **N**ew। Windows-এ N দিয়ে দুটি "নতুন" কাজ আছে:

   - `Ctrl+N` = নতুন **window**। এটি বেশি চলে, তাই ছোট shortcut।
   - `Ctrl+Shift+N` = নতুন **folder**। একটি key বাড়তি।

   করে দেখুন: desktop-এ গিয়ে `Ctrl+Shift+N` চাপুন। "New folder" আসবে, নাম লেখার জন্য তৈরি অবস্থায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Ctrl+N File Explorer-এ নতুন window খোলে, Word-এ নতুন document। সবচেয়ে বেশি ভুল হয় এখানেই।
   - (গ) Alt+N Microsoft-এর Windows shortcut-এর তালিকায় folder বানানোর জন্য নেই।
   - (ঘ) Ctrl+Alt+N দিয়েও নতুন folder হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Shortcut | কাজ |
   |---|---|
   | Ctrl+Shift+N | নতুন folder |
   | F2 | নাম বদলানো (rename) |
   | Shift+Delete | Recycle Bin-এ না পাঠিয়ে স্থায়ীভাবে মোছা |
   | Win+E | File Explorer খোলা |
   | F5 | Refresh |
   | Alt+F4 | চলতি window বন্ধ |

   - Chrome browser-এ একই `Ctrl+Shift+N` খোলে **Incognito window**। প্রশ্নে "Windows" না "browser" লেখা, দেখে নিন।

   </blockquote>
   </details>

2. **Which Windows keyboard shortcut is used to switch between display modes (Duplicate, Extend, or Second screen only) when connecting a laptop to a projector?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 804]*  
   (a) Windows + P  
   (b) Windows + D  
   (c) Windows + L  
   (d) Windows + R

   answer: a — Windows + P  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Windows + P।** P মানে Project, অর্থাৎ projector বা দ্বিতীয় পর্দায় ছবি দেখানোর menu খোলে এটি।

   **আগে বেসিকটা বুঝি**

   Laptop-এ projector লাগালে পর্দা হয় দুটি: laptop-এর নিজের পর্দা আর projector। কোনটিতে কী দেখা যাবে, তা ঠিক করার নাম **display mode**। Windows-এ চারটি mode আছে:

   | Mode | Laptop-এর পর্দা | Projector |
   |---|---|---|
   | PC screen only | চলে | কিছু নেই |
   | Duplicate | চলে | হুবহু একই ছবি |
   | Extend | চলে | বাড়তি জায়গা, আলাদা কিছু রাখা যায় |
   | Second screen only | বন্ধ | চলে |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ছাত্রছাত্রীদের সবাইকে slide দেখাবেন। `Windows + P` চাপলে এই চারটি mode-এর তালিকা আসে।
   - ধাপ ২: সবাই আপনার পর্দাই দেখুক চাইলে **Duplicate**।
   - ধাপ ৩: সবাই slide দেখবে, আর আপনি নিজের পর্দায় note দেখবেন, তাহলে **Extend**।

   মনে রাখুন: **P** = **P**roject = **P**rojector।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Windows + D: সব window সরিয়ে **D**esktop দেখায়। আবার চাপলে ফিরে আসে। "D for Display" ভেবে ভুল করবেন না।
   - (c) Windows + L: computer **L**ock করে।
   - (d) Windows + R: **R**un box খোলে, যেখানে `notepad`-এর মতো নাম লিখে program চালানো যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Win+**P** = Project, Win+**D** = Desktop, Win+**L** = Lock, Win+**R** = Run।
   - Win+**E** = File Explorer, Win+**I** = Settings।
   - বেশির ভাগ shortcut-এ অক্ষরটি কাজের প্রথম অক্ষর। সেটাই মনে রাখার চাবি।

   </blockquote>
   </details>

3. **Which of the following keyboard shortcuts is commonly used to close a tab in most web browsers?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 8 (ET: BIBM)]*  
   a) Ctrl + T  
   b) Ctrl + W  
   c) Ctrl + N  
   d) Ctrl + Q

   answer: b — Ctrl + W  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Ctrl + W।** Chrome, Edge ও Firefox-এ এটি চাপলে যে tab দেখছেন, শুধু সেটি বন্ধ হয়।

   **আগে বেসিকটা বুঝি**

   - **Window:** browser-এর পুরো জানালাটি।
   - **Tab:** সেই জানালার ভেতরে একেকটি খোলা page। একটি window-তে অনেক tab থাকতে পারে।

   খাতার সঙ্গে মেলান: window হলো খাতা, tab হলো তার পাতা। প্রশ্নে চাওয়া হয়েছে পাতা বন্ধ করা, পুরো খাতা নয়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন Chrome-এ তিনটি tab খোলা: Gmail, YouTube, Facebook। আপনি YouTube দেখছেন।

   - ধাপ ১: `Ctrl + W` চাপলে YouTube বন্ধ হয়, বাকি দুটি থাকে।
   - ধাপ ২: ভুল করে বন্ধ করে ফেললে `Ctrl + Shift + T` চাপুন, YouTube ফিরে আসবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Ctrl + T: নতুন **T**ab খোলে, ঠিক উল্টো কাজ। প্রশ্নে "tab" দেখে T বেছে নেওয়াই সাধারণ ভুল।
   - (c) Ctrl + N: **N**ew window খোলে।
   - (d) Ctrl + Q: অনেক program-এ এটি Quit, মানে পুরো program বন্ধ। Tab বন্ধের shortcut এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Shortcut (Windows) | Browser-এ কাজ |
   |---|---|
   | Ctrl+T | নতুন tab |
   | Ctrl+W বা Ctrl+F4 | চলতি tab বন্ধ |
   | Ctrl+Shift+T | বন্ধ করা tab ফেরানো |
   | Ctrl+Tab | পরের tab-এ যাওয়া |
   | Ctrl+N | নতুন window |
   | Ctrl+Shift+N | Incognito window (Chrome) |
   | Ctrl+Shift+W বা Alt+F4 | পুরো window বন্ধ |
   | Ctrl+H / Ctrl+J | History / Downloads |

   - Mac-এ Ctrl-এর জায়গায় Cmd: `Cmd + W`।

   </blockquote>
   </details>

4. **Which operation does F1 key perform for all types of application?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 20 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999], [Combined Bank Assistant Programmer 15.02.2024 BTBX 348 (ET: ANZA)]*  
   A) Windows shut down  
   B) File open  
   C) Help  
   D) Save

   answer: C — Help  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Help।** প্রায় সব program-এই F1 চাপলে সাহায্যের পাতা খোলে।

   **আগে বেসিকটা বুঝি**

   Keyboard-এর একদম উপরে F1 থেকে F12 পর্যন্ত 12টি key আছে। এদের নাম **function key**। এগুলো অক্ষর লেখে না, একেকটি কাজ (function) করে।

   কোন key কী করবে, তা ঠিক করে প্রতিটি program। তাই F5 browser-এ page refresh করে, আবার PowerPoint-এ slide show শুরু করে। কিন্তু F1-এর বেলায় প্রায় সবাই একই নিয়ম মানে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "all types of application", মানে এমন key যার কাজ সবখানে এক।
   - ধাপ ২: Word-এ F1 চাপলে Help pane খোলে। Chrome-এ চাপলে Chrome Help Center খোলে।
   - ধাপ ৩: দুই আলাদা program, কাজ একই: **Help**।

   মনে রাখুন: বিপদে পড়লে সবার **আগে** সাহায্য চাই, তাই **1** নম্বর key-তেই Help।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Windows shut down: desktop-এ `Alt+F4` চাপলে shut down-এর box আসে, F1-এ নয়।
   - (B) File open: `Ctrl+O`।
   - (D) Save: `Ctrl+S`।

   **পরীক্ষার জন্য মনে রাখুন**

   | Key | সাধারণ কাজ |
   |---|---|
   | F1 | Help |
   | F2 | File বা folder-এর নাম বদলানো |
   | F5 | Refresh; PowerPoint-এ slide show; Word-এ Go To |
   | F7 | Word-এ বানান পরীক্ষা |
   | F11 | Browser-এ full screen |
   | F12 | Word-এ Save As |

   - `Alt+F4` = চলতি window বন্ধ।

   </blockquote>
   </details>

5. **কি-বোর্ডের Del বাটন চাপলে কি হয়?** *[BREB Assistant Programmer 2023 CMPCT 33 (ET: N/A)]*  
   **Ans:** কার্সরের পরের শব্দ মুছে যায়।

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: কার্সরের পরের শব্দ মুছে যায়।** ছাপা উত্তরের দিকটা ঠিক (cursor-এর **পরের** অংশ), তবে আসলে একবার চাপলে পুরো শব্দ নয়, মুছে যায় **একটি character**।

   **আগে বেসিকটা বুঝি**

   - **Cursor:** লেখার মাঝে মিটমিট করা খাড়া দাগ। পরের অক্ষরটি কোথায় বসবে, তা দেখায়।
   - **Character:** একটি অক্ষর, সংখ্যা, চিহ্ন বা ফাঁকা জায়গা।
   - **শব্দ (word):** কয়েকটি character মিলে তৈরি।

   মোছার key দুটি, আর দুটি দুই দিকে কাজ করে: **Backspace** পেছনে (বামে), **Delete** সামনে (ডানে)।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন লেখা আছে `COMPUTER`, আর cursor আছে P-এর ঠিক আগে: `COM|PUTER`

   | চাপলেন | ফল | কী মুছল |
   |---|---|---|
   | Del | `COM|UTER` | ডানের P |
   | Backspace | `CO|PUTER` | বামের M |
   | Ctrl+Delete | `COM|` | ডানের বাকি পুরো অংশ |

   প্রথম সারিতে দেখুন, Del চেপে শুধু একটি অক্ষর গেল, cursor নিজের জায়গায় রইল। পুরো শব্দ মুছতে লাগে `Ctrl+Delete`। তাই লিখিত উত্তরে "cursor-এর ডান পাশের একটি character মুছে যায়" লেখাই নিরাপদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Delete = ডানের একটি character। Backspace = বামের একটি character।
   - Ctrl+Delete = ডানের একটি শব্দ। Ctrl+Backspace = বামের একটি শব্দ।
   - লেখা select করা থাকলে দুটি key-ই পুরো selection মুছে দেয়।
   - File select করে Delete চাপলে তা যায় **Recycle Bin**-এ। `Shift+Delete` চাপলে স্থায়ীভাবে মোছে।

   </blockquote>
   </details>

6. **In the keyboard of a computer pressing F8 Key for three times selects?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 CMPCT 125 (ET: N/A)]*  
   a. A paragraph  
   b. A sentence  
   c. Entire document  
   d. A word

   answer: b — A sentence  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A sentence।** MS Word-এ F8 পরপর তিনবার চাপলে cursor যে বাক্যে আছে, পুরো বাক্যটি select হয়।

   **আগে বেসিকটা বুঝি**

   - **Select** মানে লেখার একটি অংশ বেছে নেওয়া, যাতে সেটি copy, মোছা বা bold করা যায়।
   - Word-এ **F8** চালু করে **Extend mode**। এর পর যতবার F8 চাপবেন, selection এক ধাপ করে বড় হবে।

   প্রশ্নে program-এর নাম নেই, কিন্তু F8-এর এই কাজ **MS Word**-এর।

   **এবার প্রশ্নটা সমাধান করি**

   ![একটির ভেতরে আরেকটি বাক্স: 2 বার চাপলে word, 3 বার sentence, 4 বার paragraph, 5 বার পুরো document](images/computer-fundamental-f8-extend-selection-0216.svg)
   *ভেতর থেকে বাইরে যান। সবুজ বাক্সটি তিনবার চাপার ফল।*

   - ধাপ ১: প্রথমবার: Extend mode চালু হয়, এখনও কিছু select হয়নি।
   - ধাপ ২: দ্বিতীয়বার: cursor-এর **word**।
   - ধাপ ৩: তৃতীয়বার: পুরো **sentence**।

   প্রথম চাপে কিছু select হয় না, এটি ভুলে গেলে গোনা এক ঘর এগিয়ে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) A paragraph: চারবার চাপতে হয়।
   - (c) Entire document: পাঁচবার চাপতে হয়। সহজ উপায় `Ctrl+A`।
   - (d) A word: দুবার চাপলেই হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: চালু, **word, sentence, paragraph, document** = 1, 2, 3, 4, 5 বার।
   - `Shift+F8` selection এক ধাপ ছোট করে।
   - `Esc` চাপলে Extend mode বন্ধ হয়।
   - Document-এ section থাকলে paragraph-এর পর section-ও একটি ধাপ হয়।
   - Mouse-এ: double-click = word, triple-click = paragraph।

   </blockquote>
   </details>

7. **In most applications F1 stands for?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) Save  
   (b) Saves  
   (c) Help  
   (d) Cut-Paste

   answer: c — Help  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Help।** বেশির ভাগ software-এ F1 হলো সাহায্য চাওয়ার key।

   **আগে বেসিকটা বুঝি**

   F1 থেকে F12 হলো **function key**। সাধারণ key চাপলে অক্ষর ওঠে, function key চাপলে একটি কাজ হয়। "F1 stands for" বলতে এখানে পূর্ণরূপ নয়, জানতে চাওয়া হয়েছে F1 **কোন কাজ করে**।

   **Help** হলো software-এর ভেতরে থাকা নির্দেশিকা। কোনো কিছু কীভাবে করবেন না বুঝলে সেখানে খুঁজে নেওয়া যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Excel-এ কাজ করছেন, একটি formula মনে পড়ছে না।
   - ধাপ ২: F1 চাপুন। পাশে Help-এর ঘর খুলবে।
   - ধাপ ৩: Word, PowerPoint বা browser-এও একই ঘটনা। তাই "most applications"-এ F1 = **Help**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Save ও (b) Saves: একই কাজ দুবার লেখা। Save-এর shortcut `Ctrl+S`। Word-এ F12 দেয় Save As।
   - (d) Cut-Paste: দুটি আলাদা কাজ, `Ctrl+X` (cut) ও `Ctrl+V` (paste)। একটি key-তে হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | কাজ | Shortcut |
   |---|---|
   | Help | F1 |
   | Save / Save As | Ctrl+S / F12 (Word) |
   | Cut, Copy, Paste | Ctrl+X, Ctrl+C, Ctrl+V |
   | Undo, Redo | Ctrl+Z, Ctrl+Y |
   | Print | Ctrl+P |
   | সব select | Ctrl+A |

   - Ctrl+X, C, V তিনটি key keyboard-এ পাশাপাশি। X-কে কাঁচির মতো ভাবলে cut মনে থাকে।

   </blockquote>
   </details>

## Number Systems & Data Representation (2)

1. **How many bits are used in the ASCII-8 code?** *[BREB Assistant General Manager (IT) 2016 NPU PreliAna 1040]*  
   (a) 2  
   (b) 4  
   (c) 8  
   (d) 16

   answer: c — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 8।** নামের শেষের "8"-ই বলে দেয়, প্রতিটি character লিখতে 8টি bit লাগে।

   **আগে বেসিকটা বুঝি**

   - **Bit:** computer-এর সবচেয়ে ছোট তথ্য, হয় 0 নয় 1।
   - **ASCII:** একটি তালিকা, যেখানে প্রতিটি অক্ষর বা চিহ্নের একটি সংখ্যা আছে। যেমন "A" = 65।

   Bit যত বেশি, তত বেশি আলাদা অক্ষর বোঝানো যায়। কেন? একটি bit যোগ করলে সম্ভাবনা দ্বিগুণ হয়:

   | Bit | কী কী হতে পারে | মোট |
   |---|---|---|
   | 1 | 0, 1 | 2 |
   | 2 | 00, 01, 10, 11 | 4 |
   | 3 | 000 থেকে 111 | 8 |

   অর্থাৎ $n$ bit-এ মোট $2^n$টি আলাদা code।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: মূল ASCII **7 bit**-এর, তাই $2^7 = 128$টি character (0 থেকে 127)।
   - ধাপ ২: Computer data রাখে byte ধরে, আর 1 byte = 8 bit। তাই বাকি 1 bit-ও কাজে লাগিয়ে বানানো হলো ASCII-8 বা **extended ASCII**।
   - ধাপ ৩: 8 bit-এ $2^8 = 256$টি character। বাড়তি 128টিতে রাখা হয় বিশেষ চিহ্ন ও অন্য ভাষার কিছু অক্ষর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2 bit-এ মাত্র 4টি code, English-এর 26টি অক্ষরও ধরবে না।
   - (b) 4 bit-এ 16টি code। BCD-তে একটি অঙ্ক (0 থেকে 9) লিখতে লাগে 4 bit।
   - (d) 16 bit-এ $2^{16} = 65{,}536$টি code। এটি Unicode-এর UTF-16-এর একক, ASCII-র নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - শুধু "ASCII" বললে **7 bit, 128**। "ASCII-8" বা "extended ASCII" বললে **8 bit, 256**।
   - EBCDIC: 8 bit, 256, IBM mainframe-এর code।
   - "0" = 48, "A" = 65, "a" = 97।

   </blockquote>
   </details>

2. **Which is equivalent to 1GB?** *[Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1052]*  
   (a) $10^4$ B  
   (b) $10^6$ B  
   (c) $10^8$ B  
   (d) $10^9$ B

   answer: d — $10^9$ B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) $10^9$ B।** Giga মানে একশ কোটি, তাই 1 GB = 1,000,000,000 byte।

   **আগে বেসিকটা বুঝি**

   - **B** (বড় হাতের) = byte। 1 byte = 8 bit।
   - **$10^9$** মানে 1-এর পরে 9টি শূন্য।
   - **Kilo, Mega, Giga** হলো পরিমাণের নাম। ঠিক যেমন 1 kilogram = 1000 gram।

   প্রতি ধাপে 1000 গুণ বাড়ে, অর্থাৎ ঘাত বাড়ে 3 করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 1 KB = 1000 B = $10^3$ B
   - ধাপ ২: 1 MB = 1000 KB = $10^3 \times 10^3 = 10^6$ B
   - ধাপ ৩: 1 GB = 1000 MB = $10^3 \times 10^6 = 10^9$ B

   **তাহলে 1024 কোথায় গেল?** Computer 2 দিয়ে গোনে, আর 1000-এর সবচেয়ে কাছের 2-এর ঘাত $2^{10} = 1024$। সেই হিসাবে 1 GB ধরা হয় $2^{30}$ = 1,073,741,824 B। গোলমাল এড়াতে এই বড়টির আলাদা নাম দেওয়া হয়েছে **gibibyte (GiB)**। অপশনে $2^{30}$ নেই, আর $10^9$ তার খুব কাছাকাছিও। তাই দুই হিসাবেই উত্তর (d)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) $10^4$ B = 10,000 byte = মাত্র 10 KB।
   - (b) $10^6$ B = 1 MB, এক ধাপ নিচে।
   - (c) $10^8$ B = 100 MB, অর্থাৎ 1 GB-র দশ ভাগের এক ভাগ।

   **পরীক্ষার জন্য মনে রাখুন**

   | একক | Decimal | Binary (নাম) |
   |---|---|---|
   | KB | $10^3$ | $2^{10}$ (KiB) |
   | MB | $10^6$ | $2^{20}$ (MiB) |
   | GB | $10^9$ | $2^{30}$ (GiB) |
   | TB | $10^{12}$ | $2^{40}$ (TiB) |

   - Disk কোম্পানি decimal ধরে, Windows দেখায় binary হিসাবে। তাই 500 GB-র disk Windows-এ প্রায় 465 GB দেখায়।
   - অপশনে $2^{30}$ আর $10^9$ দুটিই থাকলে প্রশ্নে memory (RAM) না disk, তা খেয়াল করুন।

   </blockquote>
   </details>
