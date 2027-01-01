<!-- TOC START -->
**Table of Contents** — 8 subtopics · 134 questions

- [Cyber Attacks & Threats (42)](#cyber-attacks--threats-42)
  - [Cyber Attacks & Threats (27)](#cyber-attacks--threats-27)
  - [Security Devices & Firewalls (15)](#security-devices--firewalls-15)
- [Cryptography (26)](#cryptography-26)
- [Security Principles (CIA Triad) (20)](#security-principles-cia-triad-20)
- [Security Protocols (18)](#security-protocols-18)
- [Malware & Security Threats (12)](#malware--security-threats-12)
- [Web Security Vulnerabilities (7)](#web-security-vulnerabilities-7)
- [Cyber Ethics & Cyber Law (7)](#cyber-ethics--cyber-law-7)
- [Email Security & Spam (2)](#email-security--spam-2)

<!-- TOC END -->

---

## Cyber Attacks & Threats (42)

### Cyber Attacks & Threats (27)

1. **Which mechanism protects against repeated password guessing?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Disable logging  
   B) Use shared accounts  
   C) Account lockout policy  
   D) Disable MFA

   answer: C — Account lockout policy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Account lockout policy।** কয়েকবার ভুল password দিলেই account কিছু সময়ের জন্য lock হয়ে যায়, তাই আর অনুমান করে যাওয়া যায় না।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের "repeated password guessing" মানে একই account-এ একটার পর একটা password দিয়ে চেষ্টা করা। মানুষ হাতে করলে দিনে কয়েকশ বার পারে, কিন্তু attacker program দিয়ে হাজার হাজার এমনকি লাখ লাখ বার চেষ্টা করে। সব সম্ভাব্য password একে একে চেষ্টা করার নাম **brute force attack**।

   **Account lockout policy** হলো "এতবার ভুল করলে account বন্ধ" এমন একটি নিয়ম। ATM-এ কয়েকবার ভুল PIN দিলে card আটকে যাওয়ার মতোই। Windows-এ এর তিনটি setting আছে:

   | Setting | মানে |
   |---|---|
   | Account lockout threshold | কতবার ভুল হলে lock হবে |
   | Account lockout duration | কত মিনিট lock থাকবে |
   | Reset account lockout counter after | কত মিনিট পর ভুলের গোনা আবার 0 হবে |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন threshold = 10। Attacker একটি account-এ দশবার ভুল password দিল।
   - ধাপ ২: Account lock হয়ে গেল। এখন ঠিক password দিলেও ঢোকা যাবে না।
   - ধাপ ৩: লাখ লাখ চেষ্টার বদলে সে পেল মাত্র দশটি। তাই brute force আর প্রায় কোনো কাজে আসে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Logging মানে কে কখন ঢুকতে চেষ্টা করল তার রেকর্ড রাখা। এটি বন্ধ করলে attack চোখেই পড়বে না।
   - (B) Shared account মানে অনেকে মিলে একটি account চালানো। এতে password বেশি মানুষের হাতে যায়, আর কে কী করল বোঝা যায় না।
   - (D) MFA মানে password-এর সঙ্গে আরও একটি প্রমাণ চাওয়া, যেমন phone-এর code। এটি নিজেই একটি সুরক্ষা, বন্ধ করলে ক্ষতি।

   **পরীক্ষার জন্য মনে রাখুন**

   - Threshold 0 দিলে account কখনো lock হয় না।
   - Lockout-এর একটি খারাপ দিক: attacker ইচ্ছা করে ভুল password দিয়ে সবার account lock করে দিতে পারে। সেটি একধরনের **DoS**।
   - চুরি করা hash file-এ বসে অনুমান করাকে **offline attack** বলে। Lockout policy সেটি ঠেকাতে পারে না।
   - **Password spraying** (অনেক account-এ একটি করে password) lockout এড়িয়ে যায়। এর ভালো প্রতিকার MFA।
   - CAPTCHA আর rate limiting-ও (চেষ্টার গতি কমানো) password guessing কমায়।

   </blockquote>
   </details>

2. **Which of the below-mentioned tool is used for Wi-Fi hacking?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 787], [NPU PreliAna 533]*  
   (a) Wireshark  
   (b) Nessus  
   (c) Aircrack-ng  
   (d) Snort

   answer: c — Aircrack-ng  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Aircrack-ng।** Wi-Fi network-এর নিরাপত্তা পরীক্ষা করা আর তার password (key) বের করার জন্যই এই tool বানানো।

   **আগে বেসিকটা বুঝি**

   Wi-Fi-তে data বাতাসে radio signal হিসেবে ছড়ায়, তাই কাছাকাছি যে কেউ সেটি ধরতে পারে। এজন্য data-কে একটি key দিয়ে encrypt করা (এলোমেলো করে দেওয়া) হয়। এই সুরক্ষার নিয়মগুলোর নাম **WEP** (পুরোনো ও দুর্বল), **WPA** ও **WPA2**।

   Aircrack-ng আসলে একটি নয়, কয়েকটি ছোট program-এর সেট। এগুলো এই ক্রমে কাজ করে:

   | Program | কাজ |
   |---|---|
   | `airmon-ng` | Wi-Fi card-কে **monitor mode**-এ নেয়, মানে card আশপাশের সব Wi-Fi frame শুনতে পায় |
   | `airodump-ng` | সেই frame ধরে file-এ জমা করে |
   | `aireplay-ng` | নিজে frame পাঠায়, যাতে আরও traffic তৈরি হয় |
   | `aircrack-ng` | জমা করা data থেকে key বের করার চেষ্টা করে |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে **Wi-Fi** hacking-এর tool, সাধারণ network-এর নয়।
   - ধাপ ২: WEP হলে যথেষ্ট packet জমলেই key বের করা যায়। WPA/WPA2 হলে connection-এর শুরুর **4-way handshake** ধরে একটি wordlist থেকে password মিলিয়ে দেখতে হয়।
   - ধাপ ৩: চারটি অপশনের মধ্যে এই key বের করার কাজ শুধু Aircrack-ng করে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Wireshark packet ধরে খুঁটিয়ে দেখায়। Wi-Fi-র packet-ও দেখাতে পারে, কিন্তু key ভাঙার tool নয়।
   - (b) Nessus একটি vulnerability scanner: computer বা server-এ পরিচিত দুর্বলতা আছে কি না খোঁজে।
   - (d) Snort হলো IDS/IPS: network-এ আক্রমণ হচ্ছে কি না ধরে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Tool | এক কথায় |
   |---|---|
   | Aircrack-ng | Wi-Fi key |
   | Wireshark | packet দেখা |
   | Nmap | port ও host খোঁজা |
   | Nessus, OpenVAS | দুর্বলতা খোঁজা |
   | Snort, Suricata | IDS/IPS |
   | Metasploit | দুর্বলতা কাজে লাগানো (exploit) |
   | John the Ripper, Hashcat | password hash ভাঙা |

   - অন্যের Wi-Fi-তে অনুমতি ছাড়া এই tool চালানো অপরাধ। বৈধ কাজ হলো নিজের network পরীক্ষা করা।

   </blockquote>
   </details>

3. **Which attack redirects users to a fake website?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 787]*  
   (a) Phishing  
   (b) Pharming  
   (c) Man-in-the-Middle (MitM)  
   (d) SQL Injection

   answer: b — Pharming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Pharming।** আপনি ঠিক ঠিকানা লিখলেও pharming আপনাকে চুপচাপ একটি নকল website-এ নিয়ে যায়।

   **আগে বেসিকটা বুঝি**

   Browser-এ `mybank.com` লিখলে computer আগে জানতে চায়, এই নামের **IP address** কত। IP address হলো network-এ computer-এর আসল সংখ্যার ঠিকানা। নাম থেকে IP বের করে দেয় **DNS**, অনেকটা phone book-এর মতো।

   কেউ যদি phone book-এর নম্বরটাই বদলে দেয়, আপনি ঠিক নাম খুঁজেও ভুল লোককে call করবেন। Pharming ঠিক এই কাজ করে। উপায় দুটি:

   - **DNS cache poisoning:** DNS server উত্তরগুলো কিছুক্ষণ জমিয়ে রাখে (cache)। Attacker সেখানে ভুল IP ঢুকিয়ে দেয়। ওই server যারা ব্যবহার করে, সবাই একসঙ্গে বিপদে পড়ে।
   - **Hosts file বদলানো:** hosts file হলো আপনার নিজের computer-এর ছোট একটি নাম-ও-IP তালিকা। Malware (ক্ষতিকর software) এটি বদলে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![User mybank.com লিখেছে, poisoned DNS server নকল IP 10.9.9.9 দিয়েছে, তাই browser নকল bank site-এ গেছে](images/computer-network-security-pharming-path-0003.svg)
   *লাল তীরগুলো দেখুন: DNS ভুল IP দিচ্ছে, তাই browser নকল site-এ যাচ্ছে।*

   - ধাপ ১: User ঠিক নামই লিখেছে।
   - ধাপ ২: DNS আসল 10.1.1.1-এর বদলে নকল 10.9.9.9 দিয়েছে।
   - ধাপ ৩: Browser নিজে থেকেই নকল site-এ গেছে। প্রশ্নের "**redirects** users to a fake website" কথাটি এটাই, তাই উত্তর Pharming।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Phishing-ও নকল site-এ নিতে পারে, কিন্তু সেখানে টোপ হলো email বা message, আর user-কে নিজে link-এ click করতে হয়। Pharming-এ টোপ লাগে না। এই দুটিই সবচেয়ে বেশি গুলিয়ে যায়।
   - (c) Man-in-the-Middle দুই পক্ষের মাঝখানে লুকিয়ে বসে তাদের কথাবার্তা পড়ে বা বদলায়।
   - (d) SQL Injection website-এর input box দিয়ে database-এ আক্রমণ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Pharming-কে বলা হয় "phishing without a lure", মানে টোপ ছাড়া phishing।
   - মূল সূত্র: email / link = **phishing**, DNS / hosts file = **pharming**।
   - DNS poisoning-এর প্রতিরোধ **DNSSEC**: DNS-এর উত্তরে digital signature থাকে, তাই নকল উত্তর ধরা পড়ে।
   - Hosts file রক্ষা করতে লাগে anti-malware।

   </blockquote>
   </details>

4. **Which attack tries common passwords against many different accounts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) SQL injection  
   (b) Password spraying  
   (c) XSS  
   (d) Replay attack

   answer: b — Password spraying  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Password spraying।** একটি বহুল ব্যবহৃত password অনেকগুলো account-এ চেষ্টা করাই password spraying।

   **আগে বেসিকটা বুঝি**

   বেশির ভাগ system-এ একটি নিয়ম থাকে: একই account-এ কয়েকবার ভুল password দিলে account lock হয়ে যায়। একে বলে **account lockout**। তাই একজনের account-এ হাজারটা password চেষ্টা করা যায় না।

   Attacker তখন উল্টো পথ নেয়। একজনের উপর অনেক password নয়, **অনেকের উপর একটি password**। "Spray" মানে ছিটানো: একই password সবার account-এ ছিটিয়ে দেওয়া।

   ![বামে brute force: rahim-এর account-এ তিনটি password; ডানে password spraying: চারটি account-এ একটি password 123456](images/computer-network-security-spraying-vs-brute-0004.svg)
   *বামে লাল ঘরগুলো এক row-তে, ডানে এক column-এ। পার্থক্যটা এখানেই।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি ইশারা আছে: "**common passwords**" আর "**many different accounts**"।
   - ধাপ ২: Attacker `123456` নিয়ে rahim, karim, salma, nila সবার account-এ একবার করে চেষ্টা করে।
   - ধাপ ৩: প্রত্যেকের ভুলের সংখ্যা মাত্র 1, তাই কোনো account lock হয় না। অনেক user থাকলে কারও না কারও password সহজ হয়, আর সেটিই খুলে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SQL injection input box-এ SQL code লিখে database-এ আক্রমণ করে।
   - (c) XSS (Cross-Site Scripting) web page-এ ক্ষতিকর script ঢোকায়, যা অন্য user-এর browser-এ চলে।
   - (d) Replay attack আগে ধরে রাখা একটি বৈধ message পরে আবার পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Attack | কোন password | কত account |
   |---|---|---|
   | Brute force | সম্ভাব্য সব combination | একটি |
   | Dictionary | তৈরি তালিকার শব্দ | একটি |
   | Password spraying | একটি বা অল্প কয়েকটি common password | অনেক |
   | Credential stuffing | অন্য site থেকে ফাঁস হওয়া username ও password জোড়া | অনেক |

   - Password spraying lockout এড়াতে পারে, এটাই এর মূল সুবিধা।
   - প্রতিকার: MFA, আর সহজ password নিষিদ্ধ করা।

   </blockquote>
   </details>

5. **Which attack creates a fake wireless access point?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 787]*  
   (a) MAC filtering  
   (b) Evil twin  
   (c) Port scanning  
   (d) Packet fragmentation

   answer: b — Evil twin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Evil twin।** আসল Wi-Fi-র নাম নকল করে বানানো ভুয়া access point-কেই evil twin বলে।

   **আগে বেসিকটা বুঝি**

   - **Access point (AP):** যে device Wi-Fi ছড়ায়, যেমন ক্যাফের দেয়ালে লাগানো Wi-Fi box।
   - **SSID:** Wi-Fi-র নাম, যা phone-এর তালিকায় দেখা যায়, যেমন `Cafe_WiFi`।

   Phone আগে যুক্ত হওয়া Wi-Fi-র নাম মনে রাখে, পরে সেই নাম পেলে নিজেই জুড়ে যায়। কিন্তু নাম যে কেউ নকল করতে পারে। "Evil twin" মানে দুষ্ট যমজ: দেখতে একই, কিন্তু খারাপ।

   ![Phone দুর্বল signal-এর আসল AP ছেড়ে একই SSID-এর শক্তিশালী evil twin AP-তে জুড়েছে, attacker সব traffic পড়ছে](images/computer-network-security-evil-twin-ap-0005.svg)
   *দুই AP-র SSID একই; phone বেশি শক্তিশালী signal-টির সঙ্গে জুড়েছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Attacker একই SSID দিয়ে নিজের AP চালু করে, সাধারণত বেশি শক্তিশালী signal-এ।
   - ধাপ ২: Phone সেটিকে আসল ভেবে জুড়ে যায়।
   - ধাপ ৩: এখন সব traffic attacker-এর হাত দিয়ে যায়। সে ভুয়া login page দেখিয়ে password-ও নিতে পারে।
   - প্রশ্নের "creates a **fake wireless access point**" ঠিক এটাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) MAC filtering আক্রমণ নয়, একটি সুরক্ষা। AP শুধু তালিকার MAC address-ওয়ালা device-কে ঢুকতে দেয়। MAC address হলো network card-এর hardware ঠিকানা।
   - (c) Port scanning দেখে একটি computer-এর কোন কোন port (service-এর দরজা) খোলা।
   - (d) Packet fragmentation মানে বড় packet-কে ছোট টুকরা করা।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Rogue AP:** অনুমতি ছাড়া network-এ বসানো যেকোনো AP। **Evil twin:** যে AP আসলটির নাম নকল করে।
   - **Deauthentication attack:** user-কে আসল AP থেকে জোর করে বিচ্ছিন্ন করা, যাতে সে নকলটিতে জোড়ে।
   - Evil twin একধরনের **man-in-the-middle** অবস্থা তৈরি করে।
   - বাঁচার উপায়: public Wi-Fi এড়ানো, VPN ব্যবহার, auto-connect বন্ধ রাখা।

   </blockquote>
   </details>

6. **Which attack floods a system with traffic?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 861]*  
   (a) Phishing  
   (b) DOS  
   (c) Spoofing  
   (d) Sniffing

   answer: b — DOS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DOS।** অতিরিক্ত traffic পাঠিয়ে system-কে এমন ব্যস্ত করে দেওয়া হয় যে আসল user আর সেবা পায় না।

   **আগে বেসিকটা বুঝি**

   DoS-এর পুরো নাম **Denial of Service**, মানে সেবা থেকে বঞ্চিত করা। (MS-DOS নামের operating system-এর সঙ্গে এর কোনো সম্পর্ক নেই।)

   একটি দোকানের কথা ভাবুন। একজন দুষ্ট লোক শত শত ভুয়া ক্রেতা পাঠিয়ে দোকান ভরে ফেলল। কিছু চুরি হলো না, কিন্তু আসল ক্রেতা ঢুকতেই পারল না। Server-এর ক্ষেত্রেও তাই: তার bandwidth, memory আর CPU সীমিত।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল শব্দ "**floods** a system with traffic", মানে traffic-এর বন্যা।
   - ধাপ ২: বন্যার চাপে server ভুয়া request সামলাতেই ব্যস্ত থাকে।
   - ধাপ ৩: আসল user-এর request জমে থাকে বা বাতিল হয়। সেবা বন্ধ, অর্থাৎ Denial of Service।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Phishing ভুয়া email দিয়ে মানুষকে ঠকিয়ে password নেয়।
   - (c) Spoofing মানে পরিচয় নকল করা, যেমন ভুয়া source IP address।
   - (d) Sniffing মানে network-এর traffic চুপচাপ ধরে পড়া। এতে বন্যা হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | কীভাবে করে |
   |---|---|
   | SYN flood | TCP connection শুরু করে, কিন্তু শেষ করে না; server আধখোলা connection নিয়ে বসে থাকে |
   | Smurf | victim-এর IP নকল করে broadcast ঠিকানায় ping পাঠায়, সব উত্তর victim-এর ঘাড়ে পড়ে |
   | Ping of Death | বিকৃত ping packet, যা দুর্বল system crash করায় |
   | Teardrop | এমন ভাঙা IP টুকরা যা আর জোড়া লাগে না |

   - একটি উৎস থেকে হলে **DoS**, একসঙ্গে অনেক machine থেকে হলে **DDoS** (Distributed DoS)।
   - Malware দিয়ে দখল করা অনেক computer-এর দলকে **botnet** বলে। DDoS-এ এটি ব্যবহার হয়।
   - DoS আঘাত করে CIA triad-এর **Availability**-তে, মানে দরকারের সময় সেবা পাওয়ায়।

   </blockquote>
   </details>

7. **Which of the following describes a "Phishing" attack?"** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 863]*  
   (a) Scanning ports to find open services  
   (b) Sending fraudulent emails to trick users into revealing credentials  
   (c) Overloading a server with traffic  
   (d) Intercepting Wi-Fi signals from a parking lot

   answer: b — Sending fraudulent emails to trick users into revealing credentials  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Sending fraudulent emails to trick users into revealing credentials।** বিশ্বস্ত কারও ছদ্মবেশে email পাঠিয়ে মানুষের কাছ থেকেই password বের করে নেওয়া হলো phishing।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের **credentials** মানে পরিচয় প্রমাণের তথ্য, যেমন username ও password।

   Computer-এর নিরাপত্তা ভাঙা কঠিন হলে attacker সহজ পথ নেয়: মানুষকে ঠকায়। একে বলে **social engineering**। Phishing তার সবচেয়ে পরিচিত রূপ। শব্দটি এসেছে "fishing" থেকে: email হলো টোপ, আর user হলো মাছ।

   **এবার প্রশ্নটা সমাধান করি**

   একটি phishing-এর গল্প ধাপে ধাপে:

   - ধাপ ১: Email এল, "আপনার bank account আজ বন্ধ হয়ে যাবে, এখনই verify করুন।" তাড়া আর ভয় দেখানোই এর কৌশল।
   - ধাপ ২: Link-এ click করলে হুবহু bank-এর মতো একটি নকল page খোলে।
   - ধাপ ৩: আপনি password লিখলেন, সেটি সোজা attacker-এর কাছে গেল।

   ভুয়া email, মানুষকে ঠকানো, credentials আদায়: তিনটিই আছে অপশন (b)-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) খোলা port খুঁজে বেড়ানোর নাম **port scanning**।
   - (c) Traffic দিয়ে server অচল করার নাম **DoS attack**।
   - (d) গাড়ি নিয়ে ঘুরে বা parking lot থেকে Wi-Fi network খোঁজা ও ধরার নাম **wardriving**।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | কীভাবে বা কাকে |
   |---|---|
   | Phishing | একসঙ্গে বহু মানুষকে ভুয়া email |
   | Spear phishing | নির্দিষ্ট একজন বা একটি দল, তার তথ্য জেনে নিয়ে |
   | Whaling | বড় কর্মকর্তা, যেমন CEO ("whale" মানে বড় মাছ) |
   | Vishing | **V**oice, মানে phone call |
   | Smishing | **SM**S |
   | Pharming | DNS বা hosts file বদলে নকল site-এ নেওয়া, email লাগে না |

   - প্রতিরোধ: user-কে সচেতন করা, email filter, link-এর ঠিকানা মিলিয়ে দেখা, MFA।

   </blockquote>
   </details>

8. **What describes a "Dictionary Attack"?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 865]*  
   (a) Guessing passwords by trying every word in a pre-defined list  
   (b) Trying every possible combination of characters (Brute Force)  
   (c) Stealing the physical password notebook  
   (d) Asking the user for their password

   answer: a — Guessing passwords by trying every word in a pre-defined list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Guessing passwords by trying every word in a pre-defined list।** আগে থেকে বানানো একটি শব্দের তালিকা ধরে password অনুমান করাই dictionary attack।

   **আগে বেসিকটা বুঝি**

   মানুষ মনে রাখার সুবিধার জন্য সহজ password দেয়, যেমন `password`, `iloveyou`, `123456`। Attacker এমন হাজার হাজার সম্ভাব্য password একটি file-এ জমায়। এই তালিকার নাম **wordlist** বা "dictionary"। বাংলা একাডেমির অভিধান নয়, শুধু সম্ভাব্য password-এর তালিকা।

   **এবার প্রশ্নটা সমাধান করি**

   কেন তালিকা ব্যবহার করে, একটু হিসাব করি। ধরুন password 8 অক্ষরের, আর সবই ছোট হাতের ইংরেজি অক্ষর।

   - ধাপ ১: প্রতিটি জায়গায় 26টি অক্ষর বসতে পারে। তাই মোট combination = 26⁸ ≈ 20,900 কোটি (208,827,064,576)। সবগুলো চেষ্টা করা হলো **brute force**।
   - ধাপ ২: Dictionary-তে থাকে হয়তো 10 লাখ শব্দ। অর্থাৎ চেষ্টা কমে গেল দুই লাখ গুণেরও বেশি।
   - ধাপ ৩: তবে password তালিকায় না থাকলে attack ব্যর্থ।

   প্রশ্নের "**pre-defined list**" কথাটিই dictionary-র পরিচয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) সব সম্ভাব্য combination চেষ্টা করা হলো brute force, অপশনেই সেটি লেখা আছে।
   - (c) Password লেখা খাতা চুরি করা সাধারণ চুরি।
   - (d) User-এর কাছ থেকে কৌশলে password জেনে নেওয়া হলো **social engineering**।

   **পরীক্ষার জন্য মনে রাখুন**

   | Attack | কৌশল | ফল |
   |---|---|---|
   | Brute force | সব combination | একদিন মিলবেই, কিন্তু ভীষণ ধীর |
   | Dictionary | তালিকার শব্দ | দ্রুত, তবে এলোমেলো password-এ ব্যর্থ |
   | Hybrid | শব্দ + সংখ্যা বা চিহ্ন (`rahim2024!`) | মাঝামাঝি |
   | Rainbow table | আগে থেকে হিসাব করা hash-এর তালিকা | **salt** দিলে অকেজো |

   - **Salt** হলো hash করার আগে password-এর সঙ্গে জোড়া একটি random মান।
   - প্রতিরোধ: লম্বা ও এলোমেলো password, account lockout, MFA।

   </blockquote>
   </details>

9. **Which of the following effectively mitigates "Social Engineering" attacks?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 864]*  
   (a) Installing a stronger firewall  
   (b) Regular security awareness training for employees  
   (c) Increasing the complexity of database passwords  
   (d) Upgrading the server RAM

   answer: b — Regular security awareness training for employees  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Regular security awareness training for employees।** Social engineering মানুষকে ঠকায়, তাই মানুষকেই সচেতন করতে হয়।

   **আগে বেসিকটা বুঝি**

   **Social engineering** মানে কৌশলে মানুষকে দিয়ে গোপন তথ্য বলিয়ে নেওয়া, বা এমন কাজ করানো যা করা উচিত নয়। এখানে computer hack হয় না, hack হয় মানুষের বিশ্বাস, ভয়, লোভ বা তাড়াহুড়া।

   উদাহরণ: phone এল, "আমি IT থেকে বলছি, আপনার account ঠিক করছি, password-টা বলুন।" কর্মচারী বলে দিলেন। কোনো যন্ত্র কিছুই টের পেল না।

   প্রশ্নের **mitigate** মানে ঝুঁকি বা ক্ষতি কমানো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আক্রমণটা কোথায় হচ্ছে? মানুষের উপর।
   - ধাপ ২: তাহলে সুরক্ষাও দিতে হবে মানুষকে। নিয়মিত training-এ কর্মচারী শেখেন ভুয়া email চিনতে, ফোনের লোকের পরিচয় যাচাই করতে, আর password কাউকে না দিতে।
   - ধাপ ৩: চার অপশনের মধ্যে শুধু (b) মানুষকে নিয়ে, বাকি তিনটি যন্ত্র নিয়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Firewall network-এর traffic ছাঁকে। কেউ নিজের ইচ্ছায় password বলে দিলে firewall কিছু করতে পারে না।
   - (c) Database-এর password যত জটিলই হোক, মানুষ সেটি বলে দিলে লাভ নেই।
   - (d) RAM বাড়ালে server দ্রুত হয়, নিরাপদ হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | কৌশল | মানে |
   |---|---|
   | Phishing | ভুয়া email বা link |
   | Pretexting | বানানো গল্প বা পরিচয় দিয়ে তথ্য নেওয়া |
   | Baiting | লোভ বা কৌতূহলের টোপ, যেমন ফেলে রাখা infected USB drive |
   | Tailgating / piggybacking | কর্মচারীর পেছন পেছন নিরাপদ দরজা দিয়ে ঢুকে পড়া |
   | Quid pro quo | কিছু সাহায্য বা উপহারের বিনিময়ে তথ্য চাওয়া |
   | Shoulder surfing | ঘাড়ের উপর দিয়ে PIN বা password দেখা |

   - নিরাপত্তায় মানুষকে প্রায়ই সবচেয়ে দুর্বল অংশ বলা হয়।

   </blockquote>
   </details>

10. **A student breaks the door of a professor's office to obtain a copy of the next day's examination. Define the type of security attack in this case.** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 128 (ET: N/A)]*  
   a) Snooping  
   b) Repudiation  
   c) Masquerading  
   d) Replaying

   answer: a — Snooping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Snooping।** ছাত্রটি অনুমতি ছাড়া গোপন তথ্য (প্রশ্নপত্র) হাতে নিয়েছে, আর অনুমতি ছাড়া তথ্য দেখা বা নেওয়াই snooping।

   **আগে বেসিকটা বুঝি**

   তথ্যের নিরাপত্তায় তিনটি লক্ষ্য থাকে:

   - **Confidentiality:** গোপন তথ্য শুধু অনুমোদিত মানুষ দেখবে।
   - **Integrity:** অনুমতি ছাড়া কেউ তথ্য বদলাতে পারবে না।
   - **Availability:** দরকারের সময় তথ্য পাওয়া যাবে।

   Forouzan-এর network security বইয়ে আক্রমণগুলো এই তিন লক্ষ্য অনুযায়ী ভাগ করা। এই প্রশ্নটিও সেই ধাঁচের। **Snoop** মানে চুপিচুপি অন্যের জিনিসে নাক গলানো।

   **এবার প্রশ্নটা সমাধান করি**

   নিজেকে তিনটি প্রশ্ন করুন:

   - ধাপ ১: তথ্য কি **বদলানো** হয়েছে? না, শুধু copy নেওয়া হয়েছে।
   - ধাপ ২: ছাত্রটি কি **অন্য কারও পরিচয়** দিয়েছে? না, সে দরজা ভেঙে ঢুকেছে।
   - ধাপ ৩: তাহলে কী ঘটেছে? পরীক্ষার আগে যা গোপন থাকার কথা, তা সে দেখে ফেলেছে। ভেঙেছে confidentiality, তাই **Snooping**।

   দরজা ভাঙাটা শুধু ঢোকার উপায়। প্রশ্ন জানতে চায় তথ্যের উপর কী ধরনের আক্রমণ হলো।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Repudiation মানে কিছু পাঠিয়ে বা পেয়ে পরে অস্বীকার করা। এখানে কেউ অস্বীকার করছে না।
   - (c) Masquerading মানে অন্যের ছদ্মবেশ নেওয়া, যেমন ছাত্রটি নিজেকে professor বলে পরিচয় দিলে।
   - (d) Replaying মানে আগের কোনো message ধরে রেখে পরে আবার পাঠানো।

   **পরীক্ষার জন্য মনে রাখুন**

   | কোন লক্ষ্যে আঘাত | আক্রমণ |
   |---|---|
   | Confidentiality | Snooping, Traffic analysis |
   | Integrity | Modification, Masquerading, Replaying, Repudiation |
   | Availability | Denial of Service |

   - Confidentiality-র দুটি আক্রমণ **passive** (শুধু দেখে, কিছু বদলায় না)। বাকিগুলো **active**।
   - একই ধাঁচের প্রশ্ন: cheque-এর 10 ডলারকে 100 ডলার করা = modification।

   </blockquote>
   </details>

11. **An attacker sits between the sender and receiver and captures the information and retransmits to the receiver after some time without altering the information. This attack is called as ____** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 83 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   a. Denial of service attack  
   b. Masquerade attack  
   c. Simple attack  
   d. Complex attack

   answer: b — Masquerade attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Masquerade attack।** ধরে রাখা message আবার পাঠিয়ে attacker আসল sender সেজে যায়, তাই দেওয়া অপশনগুলোর মধ্যে এটিই সবচেয়ে কাছের।

   **একটি সতর্কতা:** প্রশ্নে যা বর্ণনা করা হয়েছে তার আসল নাম **replay attack**। সেটি অপশনে নেই বলেই masquerade বেছে নিতে হয়। অন্য পরীক্ষায় অপশনে replay থাকলে replay-ই উত্তর।

   **আগে বেসিকটা বুঝি**

   - **Replay attack:** একটি বৈধ message ধরে রেখে পরে হুবহু আবার পাঠানো।
   - **Masquerade attack:** ছদ্মবেশ নেওয়া, মানে নিজেকে অন্য কেউ বলে চালানো।

   ![Sender-এর "Pay 1000 Taka" message attacker copy করে রাখল, এক ঘণ্টা পরে receiver-কে একই message আবার পাঠাল](images/computer-network-security-replay-later-0011.svg)
   *নিচের লাল তীরটি দেখুন: এটি sender পাঠায়নি, attacker পাঠিয়েছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Sender "Pay 1000 Taka" পাঠাল। Attacker মাঝখান থেকে copy রাখল।
   - ধাপ ২: কিছু সময় পরে সে একই message আবার পাঠাল, কিছুই না বদলে।
   - ধাপ ৩: Receiver ভাবল sender-ই আবার পাঠিয়েছে। অর্থাৎ attacker এখানে sender-এর ছদ্মবেশে আছে, আর ছদ্মবেশই masquerade।

   Stallings-এর বইয়ের ভাগ থেকে পড়ানো হয় যে masquerade-এর সঙ্গে সাধারণত আরেকটি active attack জড়িত থাকে। এখানে সেটি replay।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Denial of service সেবা অচল করে। এখানে message ঠিকই পৌঁছায়।
   - (c), (d) "Simple attack" আর "Complex attack" আক্রমণের কোনো স্বীকৃত নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Passive (শুধু দেখে) | Active (বদলায় বা কিছু করে) |
   |---|---|
   | Release of message contents | Masquerade |
   | Traffic analysis | Replay |
   | | Modification of messages |
   | | Denial of service |

   - Passive attack ধরা কঠিন, তাই encryption দিয়ে **ঠেকানো** হয়। Active attack পুরোপুরি ঠেকানো কঠিন, তাই **ধরা**র উপর জোর দেওয়া হয়।
   - Replay ঠেকায়: timestamp (সময়ের ছাপ), nonce (একবারই ব্যবহার হয় এমন সংখ্যা), sequence number।

   </blockquote>
   </details>

12. **How can we prevent SQL Injection Attack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)]*  
   a) Show the database error to the users  
   b) Do not remove potential malicious code  
   c) Use the user input directly  
   d) Use input validation

   answer: d — Use input validation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Use input validation।** User যা লিখল তা যাচাই না করে query-তে বসালেই SQL injection হয়, তাই input যাচাই করা একটি প্রতিরোধ।

   **আগে বেসিকটা বুঝি**

   Website-এর login form পেছনে database-কে একটি **SQL query** (database-কে দেওয়া নির্দেশ) পাঠায়। ধরুন program আপনার লেখা নামটি সরাসরি query-তে জুড়ে দেয়:

   ```sql
   SELECT * FROM users WHERE name = 'rahim';
   ```

   এখন কেউ নামের ঘরে নাম না লিখে লিখল `' OR '1'='1`। Query হয়ে গেল:

   ```sql
   SELECT * FROM users WHERE name = '' OR '1'='1';
   ```

   `'1'='1'` সব সময় সত্য, তাই সব user-এর row চলে আসে। User-এর লেখা **data** হওয়ার কথা ছিল, হয়ে গেল **code**। এটাই SQL injection।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সমস্যার মূল হলো যাচাই ছাড়া input ব্যবহার।
   - ধাপ ২: **Input validation** মানে input ঠিক ধরনের কি না দেখা। যেমন বয়সের ঘরে শুধু সংখ্যা, আর নামের ঘরে নির্দিষ্ট অক্ষর ও দৈর্ঘ্য।
   - ধাপ ৩: উপরের `' OR '1'='1` তখন query পর্যন্ত পৌঁছায় না। অপশনগুলোর মধ্যে শুধু (d) সুরক্ষা দেয়।

   বাস্তবে সবচেয়ে শক্ত প্রতিরোধ **prepared statement** বা parameterized query: নির্দেশ আর data আলাদা করে পাঠানো হয়, তাই data কখনো code হতে পারে না। OWASP input validation-কে এর সঙ্গে বাড়তি একটি স্তর হিসেবে রাখতে বলে, এর বদলে নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Database-এর error দেখালে attacker table বা column-এর নাম জেনে যেতে পারে।
   - (b) ক্ষতিকর code না সরানো মানে দরজা খোলা রাখা।
   - (c) Input সরাসরি ব্যবহার করাই তো SQL injection-এর কারণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - এক নম্বর প্রতিরোধ: **prepared statement / parameterized query**।
   - বাড়তি স্তর: input validation (allow-list), আর **least privilege**, মানে application-এর database account-কে শুধু দরকারি অনুমতি দেওয়া।
   - SQL injection আঘাত করে **database**-এ, XSS আঘাত করে user-এর **browser**-এ।

   </blockquote>
   </details>

13. **Which of the following is not a web server attack type?** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 170 (ET: N/A)]*  
   a) DOS attack  
   b) Website Defacement using SQLi  
   c) Directory Traversal  
   d) Password guessing

   answer: d — Password guessing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Password guessing।** এটি যেকোনো account-এর উপর সাধারণ আক্রমণ; বাকি তিনটি সরাসরি web server বা তার website-কে লক্ষ্য করে।

   **আগে বেসিকটা বুঝি**

   **Web server** হলো সেই computer বা software, যা browser চাইলে web page পাঠায়। যেমন Apache বা Nginx। একে আক্রমণ করার উদ্দেশ্য সাধারণত তিন রকম: website বন্ধ করা, website-এর চেহারা বদলানো, বা server-এর গোপন file পড়া।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশন ওই উদ্দেশ্যগুলোর সঙ্গে মেলাই:

   | অপশন | web server-এ কী করে | Web server attack? |
   |---|---|---|
   | DOS attack | Request-এর বন্যায় website বন্ধ | হ্যাঁ |
   | Website Defacement | অনুমতি ছাড়া page বদলে নিজের লেখা বসায় | হ্যাঁ |
   | Directory Traversal | `../` দিয়ে website-এর folder-এর বাইরের file পড়ে | হ্যাঁ |
   | Password guessing | কারও account-এর password অনুমান করে | নির্দিষ্টভাবে নয় |

   Password guessing email, PC, Wi-Fi সবখানেই হতে পারে। তাই পরীক্ষার উত্তর এটি।

   তবে সীমারেখাটা পরিষ্কার নয়। কিছু তালিকায় (যেমন GeeksforGeeks) web server attack-এর মধ্যে **SSH brute force**, মানে server-এ ঢোকার password বারবার চেষ্টা করাও রাখা হয়। অপশনে এর চেয়ে বেমানান কিছু না থাকায় (d)-ই বাছতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DoS web server-এর সবচেয়ে পরিচিত আক্রমণগুলোর একটি।
   - (b) SQL injection (SQLi) দিয়ে database-এর লেখা বদলে page-এর চেহারা পাল্টে দেওয়া যায়।
   - (c) যেমন URL-এ `../../etc/passwd` লিখে server-এর file পড়ার চেষ্টা। `..` মানে এক folder উপরে যাওয়া।

   **পরীক্ষার জন্য মনে রাখুন**

   - Web server attack-এর সাধারণ তালিকা: DoS/DDoS, web defacement, directory traversal, DNS server hijacking, man-in-the-middle, HTTP response splitting।
   - Directory traversal-এর আরেক নাম **path traversal**।
   - **Defacement** = website-এর চেহারা বিকৃত করা, এতে নষ্ট হয় integrity।

   </blockquote>
   </details>

14. **________ is the technique of hiding secret data within an ordinary, non-secret, file or message in order to avoid detection; the secret data is then extracted at its destination.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1007]*  
   a) Cryptography Proper  
   b) Steganography  
   c) Overt Writing  
   d) Coding

   answer: b — Steganography  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Steganography।** সাধারণ একটি ছবি বা file-এর ভেতরে গোপন তথ্য লুকিয়ে রাখার কৌশলকেই steganography বলে।

   **আগে বেসিকটা বুঝি**

   গোপন কথা পাঠানোর দুটি পথ আছে:

   - **Cryptography:** কথাটা এলোমেলো করে পাঠানো। কেউ পড়তে পারবে না, কিন্তু সবাই বুঝবে যে গোপন কিছু যাচ্ছে।
   - **Steganography:** কথাটা এমন জিনিসের ভেতর লুকানো, যা দেখে সন্দেহই হবে না। যেমন একটি ফুলের ছবি।

   শব্দটি গ্রিক: *steganos* = ঢাকা, *graphia* = লেখা। মানে "ঢাকা লেখা"।

   **এবার প্রশ্নটা সমাধান করি**

   ছবিতে কীভাবে লুকায়? ছবির প্রতিটি বিন্দু (**pixel**)-এর রং একটি সংখ্যা। ধরুন সংখ্যাটি 200, binary-তে `11001000`।

   - ধাপ ১: একদম ডানের bit-টির নাম **LSB** (least significant bit), এর মূল্য সবচেয়ে কম।
   - ধাপ ২: LSB বদলালে `11001001` = 201। রং 200 থেকে 201 হলে চোখে ধরা পড়ে না।
   - ধাপ ৩: এভাবে অনেক pixel-এর LSB-তে গোপন message-এর bit বসানো হয়। প্রাপক সেই bit-গুলো তুলে message ফিরে পায়।

   প্রশ্নের "**hiding** secret data within an ordinary file" আর "avoid **detection**" এই কৌশলেরই বর্ণনা।

   ![Cover image আর গোপন text embedding algorithm দিয়ে stego-image হয়; receiver extraction করে text ফিরে পায়](images/computer-network-security-image-steganography-process.png)
   *বাম দিকে ছবির ভেতর text লুকানো হচ্ছে, অন্য প্রান্তে তা বের করা হচ্ছে।*

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Cryptography অর্থ লুকায়, message-এর অস্তিত্ব লুকায় না।
   - (c) Overt মানে প্রকাশ্য। "Overt writing" লুকানোর ঠিক উল্টো।
   - (d) Coding মানে তথ্যকে অন্য রূপে লেখা; সেটি কোনো file-এর ভেতরে লুকানো নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Cryptography | Steganography |
   |---|---|---|
   | কী লুকায় | message-এর অর্থ | message যে আছে সেটাই |
   | ফল | ciphertext | stego file |

   - যে file-এর ভেতরে লুকানো হয়: **cover / carrier**। লুকানো data: **payload**।
   - **Digital watermarking** কাছাকাছি ধারণা, তবে উদ্দেশ্য মালিকানা বা উৎস প্রমাণ।
   - Steganography খুঁজে বের করার বিদ্যা: **steganalysis**।

   </blockquote>
   </details>

15. **________ a means of regaining access to a compromised system by installing software or configuring existing software to enable remote access under attacker-defined conditions.** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 151 (ET: DU)], [Combined Bank Assistant Programmer 2020 NPU PreliAna 523], [Combined Bank Assistant Programmer 2020 NPU PreliAna 525], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 967], [NPU PreliAna clouditorg exam]*  
   a) Spyware  
   b) Ransomware  
   c) Cross-site scripting  
   d) Backdoor

   answer: d — Backdoor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Backdoor।** একবার ঢোকার পর আবার সহজে ঢোকার জন্য attacker যে গোপন পথ রেখে যায়, সেটিই backdoor।

   **আগে বেসিকটা বুঝি**

   চোর একদিন জানালা ভেঙে ঘরে ঢুকল। যাওয়ার আগে পেছনের দরজার ছিটকিনি খুলে রেখে গেল, যাতে পরের বার আর ভাঙতে না হয়। Computer-এ সেই পেছনের দরজাই **backdoor**: স্বাভাবিক login এড়িয়ে ঢোকার গোপন পথ।

   প্রশ্নের কঠিন শব্দগুলো:

   - **Compromised system:** যে system-এ attacker আগেই একবার ঢুকে পড়েছে।
   - **Regaining access:** আবার ঢোকার সুযোগ পাওয়া।
   - **Remote access:** দূর থেকে network দিয়ে ঢোকা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "**re**gaining access" বলছে প্রথমবার ঢোকা হয়ে গেছে, এখন ফিরে আসার ব্যবস্থা।
   - ধাপ ২: কীভাবে? নতুন software বসিয়ে, অথবা আগের software-এর setting বদলে।
   - ধাপ ৩: "attacker-defined conditions" মানে দরজাটা কখন, কার জন্য খুলবে তা attacker ঠিক করে। এই তিনটি মিলে backdoor।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Spyware চুপচাপ user-এর উপর নজর রাখে ও তথ্য পাঠায়। উদ্দেশ্য গোয়েন্দাগিরি, আবার ঢোকা নয়।
   - (b) Ransomware file encrypt করে আটকে রেখে টাকা (ransom) চায়।
   - (c) Cross-site scripting (XSS) web page-এ script ঢুকিয়ে অন্য user-এর browser-এ চালায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Malware | মূল পরিচয় |
   |---|---|
   | Virus | অন্য file-এর গায়ে লেগে ছড়ায় |
   | Worm | নিজে নিজে network দিয়ে ছড়ায় |
   | Trojan | ভালো program-এর ছদ্মবেশ, নিজের copy বানায় না |
   | Backdoor | গোপনে আবার ঢোকার পথ |
   | Rootkit | attacker ও তার tool লুকিয়ে রাখে |
   | Logic bomb | শর্ত মিললে চালু হয় |

   - অনেক Trojan-এর আসল কাজই backdoor খুলে দেওয়া।
   - Programmer নিজেও কখনো কখনো software-এ backdoor রেখে দেয়।

   </blockquote>
   </details>

16. **Which one is the part of software vulnerability?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 159 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999]*  
   A) Lack of user knowledge  
   B) Hidden bugs  
   C) Radiation of Transmission line  
   D) Passing internal information by employees

   answer: B — Hidden bugs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Hidden bugs।** Software-এর ভেতরে লুকিয়ে থাকা ভুলই software-এর নিজের দুর্বলতা।

   **আগে বেসিকটা বুঝি**

   **Vulnerability** মানে দুর্বল জায়গা, যা কাজে লাগিয়ে attacker ঢুকতে পারে। ঘরের ভাঙা তালা একটি vulnerability; তালা ভাঙা থাকলেই চুরি হয় না, কিন্তু সুযোগ তৈরি হয়।

   দুর্বলতা নানা জায়গায় থাকতে পারে: মানুষে, যন্ত্রে, প্রতিষ্ঠানের নিয়মে, আর software-এ। প্রশ্নটি শুধু **software**-এরটি চায়।

   **Bug** মানে program লেখা বা design করার সময়কার ভুল। যেমন user-এর input যাচাই করতে ভুলে যাওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনকে জিজ্ঞেস করি, দুর্বলতাটা কোথায়?

   | অপশন | দুর্বলতা কোথায় |
   |---|---|
   | Lack of user knowledge | মানুষ |
   | **Hidden bugs** | **software** |
   | Radiation of Transmission line | তার বা যন্ত্র (physical) |
   | Passing internal information by employees | মানুষ / প্রতিষ্ঠান |

   Software-এর ঘরে আছে শুধু Hidden bugs।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) User না জানলে ভুল করবে, কিন্তু software ঠিকই থাকতে পারে। সমাধান training।
   - (C) তার থেকে বের হওয়া তরঙ্গ ধরে তথ্য চুরি হতে পারে। এটি hardware-এর সমস্যা।
   - (D) কর্মচারীর ভেতরের তথ্য ফাঁস করা হলো **insider threat**, মানে ভেতরের লোকের ঝুঁকি।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Vulnerability** = দুর্বলতা। **Threat** = যে বা যা ক্ষতি করতে পারে। **Risk** = ক্ষতি হওয়ার সম্ভাবনা ও তার পরিমাণ। **Exploit** = দুর্বলতা কাজে লাগানোর code বা কৌশল।
   - **Patch** = bug ঠিক করার update।
   - **Zero-day** = যে দুর্বলতার কথা নির্মাতা এখনো জানে না বা যার patch এখনো নেই।
   - Software vulnerability-র উদাহরণ: buffer overflow, SQL injection, XSS।

   </blockquote>
   </details>

17. **In computer systems, what is ‘Trojan Horse’?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963]*  
   A) Virus  
   B) Malware  
   C) Worm  
   D) Spyware

   answer: B — Malware  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Malware।** Trojan horse হলো ভালো program-এর ছদ্মবেশে থাকা ক্ষতিকর software, আর সব ক্ষতিকর software-এর সাধারণ নাম malware।

   **আগে বেসিকটা বুঝি**

   **Malware** = **mal**icious soft**ware**, মানে ক্ষতি করার জন্য বানানো যেকোনো software। এটি একটি বড় পরিবারের নাম। Virus, worm, Trojan, spyware, ransomware সবাই এই পরিবারের আলাদা আলাদা সদস্য।

   নামটা এসেছে গ্রিক গল্প থেকে। Troy শহরের সামনে গ্রিকরা একটি বিশাল কাঠের ঘোড়া রেখে যায়। শহরের লোক উপহার ভেবে সেটি ভেতরে নেয়, আর রাতে তার পেট থেকে সৈন্য বেরিয়ে আসে। Trojan program-ও তেমন: game বা free tool ভেবে আপনি নিজেই install করেন, ভেতরে থাকে ক্ষতিকর code।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Trojan কি virus? না। Virus নিজের copy বানায়, Trojan বানায় না।
   - ধাপ ২: Trojan কি worm? না। Worm নিজে নিজে ছড়ায়, Trojan-কে user নিজে চালায়।
   - ধাপ ৩: তাহলে যে অপশনটি পরিবারের নাম, সেটিই নিরাপদ উত্তর: **Malware**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) অনেকে মুখে "Trojan virus" বলেন, কিন্তু প্রযুক্তিগতভাবে Trojan virus নয়।
   - (C) Worm-এর ছড়াতে user-এর সাহায্য লাগে না।
   - (D) Spyware নজরদারি করে। কোনো Trojan-এর ভেতরে spyware থাকতে পারে, তবে সব Trojan spyware নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Virus | Worm | Trojan |
   |---|---|---|---|
   | নিজের copy বানায়? | হ্যাঁ | হ্যাঁ | না |
   | অন্য file-এর গায়ে লাগে? | হ্যাঁ | না | না |
   | User-কে চালাতে হয়? | হ্যাঁ | না | হ্যাঁ |
   | মূল কৌশল | file সংক্রমণ | network দিয়ে ছড়ানো | ছদ্মবেশ |

   - যে Trojan attacker-কে দূর থেকে নিয়ন্ত্রণ দেয়, তার নাম **RAT** (Remote Access Trojan)।

   </blockquote>
   </details>

18. **Viruses that take up residence in the computer’s memory and making hard to detect is called:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 162 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1001]*  
   A) Cluster Virus  
   B) Self-encrypting Virus  
   C) Stealth Virus  
   D) Macro Virus

   answer: C — Stealth Virus  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Stealth Virus।** যে virus memory-তে বসে antivirus-কে ভুল তথ্য দেখিয়ে নিজেকে লুকিয়ে রাখে, সেটি stealth virus।

   **আগে বেসিকটা বুঝি**

   **Stealth** মানে গোপনে, চোখ এড়িয়ে চলা। আর **memory** (RAM) হলো computer-এর সেই জায়গা, যেখানে চালু program থাকে।

   Antivirus কীভাবে virus খোঁজে? Operating system-কে বলে, "এই file-টা পড়ে দাও", তারপর তাতে virus-এর চিহ্ন আছে কি না দেখে। Stealth virus ঠিক এই পড়ার মাঝখানে হাত দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Virus আগে থেকেই memory-তে চালু হয়ে বসে আছে (takes up residence in memory)।
   - ধাপ ২: Antivirus infected file পড়তে চাইল। Virus সেই অনুরোধ মাঝপথে ধরে ফেলল।
   - ধাপ ৩: সে file-এর আসল, পরিষ্কার রূপটি দেখিয়ে দিল। Antivirus ভাবল সব ঠিক আছে।

   তাই প্রশ্নের "making hard to **detect**" কথাটিই stealth-এর চাবি। শুধু memory-তে থাকলে তাকে বলা হয় **resident virus**; সেটি অপশনে নেই। Stealth virus হলো এমন resident virus যে নিজেকে লুকায়ও।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Cluster virus disk-এর directory-তে file-এর ঠিকানা বদলে দেয়, যাতে program চালাতে গেলে আগে virus চলে।
   - (B) Self-encrypting virus নিজের code encrypt করে রাখে, যাতে antivirus চেনা চিহ্ন না পায়। সেও লুকায়, তবে memory-তে বসে নয়, code-এর চেহারা পাল্টে।
   - (D) Macro virus থাকে Word বা Excel-এর মতো document-এর macro-তে (ছোট program)।

   **পরীক্ষার জন্য মনে রাখুন**

   | Virus | চেনার উপায় |
   |---|---|
   | Resident | memory-তে থেকে যায় |
   | Stealth | antivirus-কে পরিষ্কার রূপ দেখায় |
   | Polymorphic | প্রতিবার ছড়ানোর সময় চেহারা বদলায় |
   | Macro | document-এ থাকে |
   | Boot sector | computer চালু হওয়ার অংশে থাকে |
   | Multipartite | file আর boot sector দুটিই ধরে |

   - Stealth virus ধরতে পরিষ্কার disk থেকে computer চালু করে scan করতে হয়। তখন virus memory-তে থাকে না, তাই ঠকাতেও পারে না।

   </blockquote>
   </details>

19. **Which of the following is a package of unauthorized programs and tools that has functions to create a back door in a server and hide the trace of entry into the server?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1004]*  
   a) RFID  
   b) Rootkit  
   c) TKIP  
   d) web beacon

   answer: b — Rootkit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Rootkit।** যে tool-এর সেট server-এ গোপন দরজা রাখে এবং attacker-এর চিহ্ন লুকিয়ে ফেলে, তার নাম rootkit।

   **আগে বেসিকটা বুঝি**

   নামটি দুই ভাগে ভাঙুন:

   - **root:** Unix/Linux-এর সবচেয়ে ক্ষমতাবান account। এর হাতে পুরো system-এর নিয়ন্ত্রণ।
   - **kit:** কয়েকটি যন্ত্রপাতির সেট, যেমন tool kit।

   অর্থাৎ root-এর ক্ষমতা ধরে রাখা আর লুকিয়ে থাকার জন্য কয়েকটি program-এর প্যাকেট।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের তিনটি ইশারা মেলান:

   - ধাপ ১: "**package** of unauthorized programs and tools" মানে kit।
   - ধাপ ২: "create a **back door**" মানে পরে আবার ঢোকার গোপন পথ রাখা।
   - ধাপ ৩: "**hide the trace** of entry" মানে ঢোকার চিহ্ন মুছে বা লুকিয়ে ফেলা। Rootkit operating system-কেই বদলে দেয়, তাই file বা চলমান process-এর তালিকায় attacker-এর program দেখা যায় না।

   Backdoor খোলে এমন malware আরও আছে। কিন্তু চিহ্ন লুকানো rootkit-এর আসল পরিচয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) RFID (Radio Frequency Identification) radio তরঙ্গে tag পড়ে, যেমন অফিসের ID card।
   - (c) TKIP (Temporal Key Integrity Protocol) হলো Wi-Fi-র WPA-তে ব্যবহৃত encryption-এর নিয়ম।
   - (d) Web beacon হলো page বা email-এ রাখা অদৃশ্য ছোট ছবি, যা দিয়ে জানা যায় আপনি সেটি খুলেছেন কি না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Rootkit-এর ধরন | কোথায় লুকায় |
   |---|---|
   | User mode | সাধারণ program-এর স্তরে |
   | Kernel mode | operating system-এর মূল অংশ **kernel**-এ |
   | Bootkit | computer চালু হওয়ার code-এ, যেমন MBR |
   | Firmware | BIOS বা hardware-এর ভেতরের software-এ |

   - আক্রান্ত OS নিজের সম্পর্কে সত্যি বলে না, তাই পরিষ্কার boot disk থেকে scan করতে হয়।
   - নিশ্চিত সমাধান অনেক সময় OS নতুন করে install করা। Firmware rootkit তাতেও থেকে যেতে পারে।

   </blockquote>
   </details>

20. **Which of the following is an attack that threatens the integrity of information?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1004]*  
   a) Falsification of web pages  
   b) Illegal copy of data stored in system  
   c) DoS attack that creates system overload  
   d) Wiretapping of communication contents

   answer: a — Falsification of web pages  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Falsification of web pages।** Integrity মানে তথ্য অবিকৃত থাকা, আর web page বদলে মিথ্যা বসালে ঠিক সেটিই নষ্ট হয়।

   **আগে বেসিকটা বুঝি**

   তথ্যের নিরাপত্তার তিনটি লক্ষ্য, একসঙ্গে **CIA triad**:

   - **C**onfidentiality: যার দেখার কথা শুধু সে-ই দেখবে।
   - **I**ntegrity: তথ্য সঠিক থাকবে, অনুমতি ছাড়া কেউ বদলাবে না।
   - **A**vailability: দরকারের সময় পাওয়া যাবে।

   Exam-এর result দিয়ে ভাবুন। আগেভাগে কেউ দেখে ফেললে confidentiality গেল। কেউ নম্বর পাল্টে দিলে integrity গেল। Result-এর দিন website না খুললে availability গেল।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে একটিই প্রশ্ন করুন: তথ্যের কী হলো?

   | অপশন | কী হলো | কোনটি ভাঙল |
   |---|---|---|
   | Falsification of web pages | লেখা **বদলে** গেল | **Integrity** |
   | Illegal copy of data | অন্যের হাতে গেল, বদলায়নি | Confidentiality |
   | DoS attack | সেবা বন্ধ হলো | Availability |
   | Wiretapping | কেউ আড়ি পেতে শুনল | Confidentiality |

   **Falsification** মানে জাল বা মিথ্যা করা, তাই উত্তর (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Copy করলে আসল data অক্ষত থাকে, শুধু গোপনীয়তা নষ্ট হয়।
   - (c) DoS অতিরিক্ত চাপে system অচল করে, তথ্য পাল্টায় না।
   - (d) Wiretapping হলো যোগাযোগে আড়ি পাতা, শুধু শোনা।

   **পরীক্ষার জন্য মনে রাখুন**

   - বদলানো = **Integrity**, দেখা বা copy = **Confidentiality**, বন্ধ করা = **Availability**।
   - Integrity রক্ষা বা যাচাই করে: hash, MAC, digital signature।
   - Confidentiality রক্ষা করে: encryption, access control।
   - Availability রক্ষা করে: backup, redundancy (বাড়তি server রাখা)।

   </blockquote>
   </details>

21. **Which is not a type of DNS attack?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1005]*  
   a) Cache Poisoning Attack  
   b) Denial of Service Attack  
   c) DNS spoofing  
   d) CSRF attack

   answer: d — CSRF attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) CSRF attack।** CSRF আক্রমণ করে website-এ login করা user-এর browser দিয়ে; DNS-এর সঙ্গে এর সম্পর্ক নেই।

   **আগে বেসিকটা বুঝি**

   **DNS** (Domain Name System) নাম থেকে IP address বের করে দেয়, যেমন `example.com` থেকে একটি সংখ্যার ঠিকানা। DNS attack মানে এই ব্যবস্থাকে ঠকানো, অচল করা বা অপব্যবহার করা।

   **CSRF** (Cross-Site Request Forgery) আলাদা জিনিস। "Forgery" মানে জাল করা, এখানে জাল হয় **request**। ধরুন:

   - প্রথমে: আপনি bank-এর site-এ login করা আছেন। Browser-এ একটি **cookie** আছে, যা bank-কে জানায় "এটা আপনি"।
   - তারপর: অন্য tab-এ একটি খারাপ page খুললেন। সেটি গোপনে bank-এ "টাকা পাঠাও" request পাঠাল।
   - শেষে: browser নিজে থেকেই cookie জুড়ে দিল। Bank ভাবল আপনিই চেয়েছেন।

   এখানে bank-এর ঠিকানা ঠিকই ছিল। DNS-এ কেউ হাত দেয়নি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে **not** আছে, তাই যেটি DNS attack নয় সেটি খুঁজছি।
   - ধাপ ২: Cache poisoning, DoS আর DNS spoofing তিনটিই DNS server বা তার উত্তরের উপর হয়।
   - ধাপ ৩: CSRF হয় web application-এর উপর। তাই এটিই আলাদা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Cache Poisoning-এ DNS server-এর জমানো উত্তরে ভুল IP ঢোকানো হয়।
   - (b) DNS server-কেও request-এর বন্যায় অচল করা যায়, তাই DoS-ও DNS attack হতে পারে।
   - (c) DNS spoofing-এ নকল DNS উত্তর দিয়ে user-কে ভুল ঠিকানায় পাঠানো হয়। Cache poisoning এরই একটি উপায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | DNS attack | মূল কথা |
   |---|---|
   | Spoofing / cache poisoning | ভুল IP উত্তর |
   | Hijacking | DNS record বা setting দখল |
   | Amplification | ছোট প্রশ্ন, বড় উত্তর, সব উত্তর victim-এর দিকে |
   | Tunneling | DNS traffic-এর ভেতরে অন্য data লুকানো |

   - Spoofing ঠেকায় **DNSSEC**, তবে amplification বা tunneling নয়।
   - CSRF ঠেকায় anti-CSRF **token** আর **SameSite** cookie।
   - CSRF, XSS, SQL injection হলো web application attack।

   </blockquote>
   </details>

22. **The Bangladesh Bank robbery, also known as the Bangladesh bank cyber heist, was a theft that took place in February 2016. The governor of the central bank engaged ________ to lead the security incident response, vulnerability assessment and remediation.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1006]*  
   a) Fortinet Cyber Security  
   b) Zacco Cybersecurity Research Lab  
   c) Palo Alto Networks  
   d) World Informatix Cyber Security

   answer: d — World Informatix Cyber Security  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) World Informatix Cyber Security।** Bangladesh Bank-এর গভর্নর তদন্ত ও সামাল দেওয়ার কাজে এই মার্কিন প্রতিষ্ঠানকেই যুক্ত করেছিলেন।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের কঠিন শব্দগুলো:

   - **Security incident response:** হামলা হওয়ার পর পরিস্থিতি সামাল দেওয়া ও তদন্ত।
   - **Vulnerability assessment:** system-এ কোথায় কোথায় দুর্বলতা আছে তা খুঁজে দেখা।
   - **Remediation:** সেই দুর্বলতা ঠিক করা।

   **SWIFT** হলো bank-গুলোর মধ্যে টাকা পাঠানোর নির্দেশ আদান-প্রদানের আন্তর্জাতিক network। Bangladesh Bank-এর ডলার জমা থাকে **Federal Reserve Bank of New York**-এ, আর নির্দেশ যায় SWIFT দিয়ে।

   **মনে রাখার সহজ উপায়**

   ঘটনাটি গল্পের মতো মনে রাখুন:

   - 4-5 ফেব্রুয়ারি 2016, সাপ্তাহিক ছুটির সময়। Hacker-রা SWIFT দিয়ে 35টি ভুয়া নির্দেশ পাঠিয়ে প্রায় 951 million ডলার সরাতে চায়।
   - 5টি নির্দেশ সফল হয়, বেরিয়ে যায় 101 million ডলার: 81 million **Philippines**-এ, 20 million **Sri Lanka**-য়।
   - Sri Lanka-র নির্দেশে "Foundation" বানান ভুল ছিল ("Fandation")। এতে Deutsche Bank-এর সন্দেহ হয় এবং লেনদেন আটকে যায়। সেই 20 million ফেরত আসে।
   - গভর্নর ডাকেন **World Informatix Cyber Security**-কে। তারা forensic তদন্তের জন্য সঙ্গে নেয় Mandiant-কে।

   নামের সূত্র: আন্তর্জাতিক ঘটনা, তাই "**World**" Informatix।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Fortinet firewall বানানোর জন্য পরিচিত; এই দায়িত্ব তাদের ছিল না।
   - (b) Zacco-র নাম এই ঘটনায় আসে না।
   - (c) Palo Alto Networks-ও firewall ও নিরাপত্তা পণ্যের প্রতিষ্ঠান, এই দায়িত্বে ছিল না।

   **পরীক্ষার জন্য মনে রাখুন**

   - চেষ্টা 951 million, বেরিয়েছে 101 million, Philippines-এ 81 million, Sri Lanka-য় 20 million ডলার।
   - তখনকার গভর্নর **আতিউর রহমান** 15 মার্চ 2016 পদত্যাগ করেন।
   - সন্দেহভাজন: উত্তর কোরিয়া-সংশ্লিষ্ট **Lazarus Group** (Symantec ও BAE Systems-এর মতে)।

   </blockquote>
   </details>

23. **________ is an assault on a service from a single source that floods it with so many requests that is becomes overwhelmed and is either stopped completely or operates at a significantly reduced rate.** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 186 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 995]*  
   a) Denial-of service(DoS) attack  
   b) Spoofing attack  
   c) Cross-site scripting (XSS) attack  
   d) Buffer overflow attack

   answer: a — Denial-of service(DoS) attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Denial-of service(DoS) attack।** একটি উৎস থেকে request-এর বন্যা পাঠিয়ে সেবা বন্ধ বা খুব ধীর করে দেওয়াই DoS attack।

   **আগে বেসিকটা বুঝি**

   **Service** মানে এখানে server যে কাজ করে দেয়, যেমন web page দেখানো। প্রতিটি server-এর একটি সীমা আছে। ধরুন একটি server সেকেন্ডে 1,000টি request সামলাতে পারে। কেউ সেকেন্ডে 50,000টি ভুয়া request পাঠালে আসল user-এর request লাইনে আটকে যায়, অথবা server-ই বসে পড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   লম্বা বাক্যটি তিন টুকরা করুন:

   - ধাপ ১: "**floods** it with so many requests" মানে request-এর বন্যা। বন্যা মানেই DoS জাতীয় attack।
   - ধাপ ২: "stopped completely or operates at a significantly **reduced rate**" মানে সেবা বন্ধ বা ধীর। এটি Denial of Service-এর ফল।
   - ধাপ ৩: "from a **single source**" মানে একটি মাত্র উৎস। তাই DoS, DDoS নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Spoofing মানে পরিচয় নকল করা, যেমন ভুয়া IP address। DoS-এ সাহায্য করতে পারে, কিন্তু নিজে বন্যা নয়।
   - (c) XSS web page-এ ক্ষতিকর script ঢোকায়।
   - (d) Buffer overflow মানে memory-র একটি ঘরে তার ধারণক্ষমতার বেশি data ঢোকানো, যাতে পাশের জায়গা নষ্ট হয়। এখানে request-এর সংখ্যা নয়, data-র আকারই অস্ত্র।

   **পরীক্ষার জন্য মনে রাখুন**

   | | DoS | DDoS |
   |---|---|---|
   | উৎস | একটি | একসঙ্গে অনেক |
   | ঠেকানো | সহজ, ওই একটি উৎস block করলেই চলে | কঠিন, একটি block করলে লাভ নেই |
   | সাধারণ অস্ত্র | একটি machine | botnet |

   - DDoS-এর প্রথম D = **Distributed**, মানে ছড়ানো।
   - দুটিই CIA triad-এর **Availability** নষ্ট করে।
   - SYN flood ঠেকাতে **SYN cookies** কাজে লাগে।

   </blockquote>
   </details>

24. **Which of the following sends data packets over unprotected system?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 232 (ET: N/A)], [Combined Bank Assistant Programmer 2018 NPU PreliAna 485], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1021]*  
   A) OSL  
   B) NAT  
   C) TCP  
   D) UDP

   answer: D — UDP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) UDP।** UDP packet পাঠিয়েই দায়িত্ব শেষ করে; পৌঁছাল কি না তার কোনো নিশ্চয়তা বা সুরক্ষা রাখে না।

   **আগে বেসিকটা বুঝি**

   Network-এ data ছোট ছোট টুকরায় যায়, প্রতিটি টুকরা একটি **packet**। এক program থেকে আরেক program-এ data নেওয়ার দুটি প্রধান নিয়ম (protocol) আছে:

   - **TCP** অনেকটা registered চিঠির মতো। আগে যোগাযোগ ঠিক করে, প্রাপ্তিস্বীকার নেয়, হারালে আবার পাঠায়।
   - **UDP** সাধারণ চিঠি ডাকবাক্সে ফেলার মতো। ফেলে দিলেন, পৌঁছাল কি না জানার উপায় নেই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের "**unprotected**" কথাটি অস্পষ্ট। এখানে মানে ধরতে হবে "পৌঁছানোর নিশ্চয়তা ছাড়া", virus বা hacker থেকে সুরক্ষা নয়।
   - ধাপ ২: UDP পাঠানোর আগে connection বানায় না (**connectionless**), প্রাপ্তিস্বীকার (ACK) নেয় না, হারানো packet আবার পাঠায় না, ক্রমও ঠিক রাখে না।
   - ধাপ ৩: অপশনের মধ্যে এমন protocol শুধু UDP।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) OSL নামে পরিচিত কোনো network protocol নেই।
   - (B) NAT (Network Address Translation) private IP address-কে public IP-তে বদলে দেয়। এটি data পাঠানোর নিয়ম নয়।
   - (C) TCP নির্ভরযোগ্য: handshake, ACK, আবার পাঠানো, ক্রম ঠিক রাখা সবই আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | TCP | UDP |
   |---|---|---|
   | Connection | আগে বানায় | বানায় না |
   | নির্ভরযোগ্য? | হ্যাঁ | না |
   | ক্রম ঠিক থাকে? | হ্যাঁ | না |
   | Header | 20-60 byte | 8 byte |
   | ব্যবহার | HTTP, FTP, SMTP, SSH | DNS, DHCP, SNMP, VoIP, online game |

   - UDP header-এ চারটি ঘর, প্রতিটি 2 byte: source port, destination port, length, checksum। মোট 4 × 2 = 8 byte।
   - দুটিই **Transport Layer**-এর protocol।

   </blockquote>
   </details>

25. **Which of the following describes an email that is sent to users with web links that direct them to malicious websites?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)]*  
   a. Viruses  
   b. Phishing  
   c. Rogue access points  
   d. Man-in-the-middle

   answer: b — Phishing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Phishing।** ভুয়া email-এর link দিয়ে user-কে ক্ষতিকর website-এ নিয়ে যাওয়াই phishing।

   **আগে বেসিকটা বুঝি**

   **Malicious website** মানে ক্ষতিকর website। সেটি দুই কাজ করতে পারে: নকল login page দেখিয়ে password নেওয়া, অথবা computer-এ malware (ক্ষতিকর software) নামিয়ে দেওয়া।

   User নিজে তো এমন site খুঁজে যাবে না। তাই attacker একটি টোপ পাঠায়: bank, courier বা অফিসের IT বিভাগের নামে একটি email, তাতে একটি link। মাছ ধরার (fishing) টোপের সঙ্গে মিল থেকেই নাম **phishing**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: মাধ্যম কী? "an **email** that is sent to users"।
   - ধাপ ২: ভেতরে কী? "**web links**"।
   - ধাপ ৩: ফল কী? "direct them to **malicious websites**"।

   Email + link + ক্ষতিকর site, তিনটি একসঙ্গে মানেই phishing।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Virus নিজে একটি program, যা অন্য file-এর গায়ে লেগে ছড়ায়। Email-এর সঙ্গে আসতে পারে, কিন্তু email-টিকে virus বলে না।
   - (c) Rogue access point হলো অনুমতি ছাড়া network-এ বসানো Wi-Fi device।
   - (d) Man-in-the-middle-এ attacker দুই পক্ষের মাঝে বসে তাদের কথাবার্তা পড়ে বা বদলায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Spam** = অনাকাঙ্ক্ষিত গণ-email, বেশির ভাগ বিজ্ঞাপন। **Phishing** = ঠকানোর উদ্দেশ্যে পাঠানো email।
   - নির্দিষ্ট মানুষকে লক্ষ্য করলে **spear phishing**, বড় কর্মকর্তাকে করলে **whaling**।
   - Phone call-এ হলে **vishing**, SMS-এ হলে **smishing**।
   - Email ছাড়া, DNS বদলে নকল site-এ নিলে **pharming**।
   - বাঁচার উপায়: link-এ click করার আগে তার উপর mouse রেখে আসল ঠিকানা দেখা, সন্দেহ হলে নিজে ঠিকানা লিখে site-এ যাওয়া, MFA চালু রাখা।

   </blockquote>
   </details>

26. **Which of the following mitigation techniques is MOST effective against a Man in the middle attack?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. Authentication  
   b. Encryption  
   c. Popup blocker  
   d. ACL

   answer: b — Encryption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Encryption।** Data encrypt করা থাকলে মাঝখানে বসা attacker শুধু অর্থহীন অক্ষর পায়, পড়তে পারে না।

   **আগে বেসিকটা বুঝি**

   **Man-in-the-middle (MITM)** attack-এ attacker দুজনের মাঝখানে গোপনে বসে পড়ে। দুজন ভাবে সরাসরি কথা বলছে, অথচ সব কথা যাচ্ছে attacker-এর হাত দিয়ে। সে পড়তে পারে, বদলাতেও পারে। ডাকপিয়ন চিঠি খুলে পড়ে আবার খাম আটকে দিলে যেমন হয়।

   **Encryption** মানে একটি key দিয়ে data এলোমেলো করে দেওয়া। সঠিক key ছাড়া কেউ আসল কথা ফিরে পায় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Attacker মাঝখানে বসে গেছে, packet তার হাতে আসছেই। প্রশ্ন হলো, পেয়ে কী করতে পারবে?
   - ধাপ ২: Encryption না থাকলে সে password, card number সব পড়ে।
   - ধাপ ৩: Encryption থাকলে সে দেখে শুধু এলোমেলো data। তাই চুরি করেও লাভ নেই।

   একটি কথা মনে রাখবেন: বাস্তবে encryption-এর সঙ্গে **authentication**-ও লাগে। নাহলে আপনি হয়তো attacker-এর সঙ্গেই encrypt করে কথা বলবেন! তাই **TLS** (HTTPS) encryption-এর সঙ্গে **certificate** দিয়ে server-এর পরিচয়ও যাচাই করে। তবে অপশন থেকে একটি বাছতে হলে, চুরি যাওয়া traffic অকেজো করে encryption-ই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Authentication পরিচয় যাচাই করে, কিন্তু একা data লুকায় না। সবচেয়ে কাছের ভুল অপশন এটিই।
   - (c) Popup blocker শুধু browser-এর বিরক্তিকর window আটকায়।
   - (d) ACL (Access Control List) ঠিকানা বা port দেখে traffic যেতে দেয় বা আটকায়। অনুমোদিত traffic কেউ মাঝপথে পড়লে ACL টের পায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | মাঝখানে বসার উপায় | প্রতিকার |
   |---|---|
   | ARP spoofing (LAN-এ ভুয়া MAC জানানো) | static ARP entry, VPN |
   | DNS spoofing | DNSSEC |
   | Evil twin (ভুয়া Wi-Fi) | VPN |
   | SSL stripping (HTTPS থেকে HTTP-তে নামানো) | HSTS |

   - Encryption দেয় এমন protocol: TLS/HTTPS, SSH, IPsec।

   </blockquote>
   </details>

27. **An attacker or insider changes data as it is entered, processed or transmitted, sometimes changing it back afterwards. What is this called?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Eavesdropping  
   B. Salami attack  
   C. Data diddling  
   D. Logic bomb

   answer: C — Data diddling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Data diddling।** Data ঢোকানোর সময় বা তার আগে-পরে গোপনে বদলে দেওয়া, আর কাজ শেষে আগের মতো করে রাখাকে data diddling বলে।

   **আগে বেসিকটা বুঝি**

   "Diddle" মানে ঠকানো। Computer-কে যে data দেওয়া হয়, সে সেটিকেই সত্যি ধরে হিসাব করে। তাই কেউ যদি ঢোকানোর সময়ই ভুল data দেয়, computer ঠিকঠাক কাজ করেও ভুল ফল দেবে।

   প্রশ্নের **insider** মানে ভেতরের লোক, যেমন data entry করা কর্মচারী। তার হাতে বৈধ access আছে, তাই সন্দেহও কম হয়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি উদাহরণ দিয়ে দেখি:

   - ধাপ ১: বেতনের তালিকা লেখার সময় এক কর্মচারী নিজের বেতন 30,000 না লিখে 50,000 লিখল।
   - ধাপ ২: Computer 50,000 ধরেই বেতন দিল।
   - ধাপ ৩: টাকা পাওয়ার পর সে আবার 30,000 করে রাখল। পরে তালিকা দেখলে সব ঠিক মনে হবে।

   প্রশ্নের "**changing it back afterwards**" কথাটি ঠিক ধাপ ৩, আর এটাই data diddling চেনার চাবি।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Eavesdropping মানে আড়ি পেতে শোনা বা পড়া। এতে data বদলায় না।
   - (B) Salami attack মানে অনেক জায়গা থেকে খুব অল্প অল্প করে নেওয়া, যেমন হাজার হাজার account থেকে এক পয়সা করে। পাতলা পাতলা টুকরা কাটার মতো।
   - (D) Logic bomb হলো program-এ লুকানো code, যা কোনো শর্ত মিললে ক্ষতি শুরু করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | চেনার শব্দ |
   |---|---|
   | Data diddling | input-এর সময় data বদল, পরে আগের মতো করা |
   | Salami attack | অনেক ছোট ছোট চুরি |
   | Logic bomb | শর্ত মিললে চালু |
   | Time bomb | নির্দিষ্ট তারিখ বা সময়ে চালু হওয়া logic bomb |

   - Data diddling আঘাত করে **Integrity**-তে।
   - প্রতিকার: input যাচাই, গুরুত্বপূর্ণ বদলে একাধিক ব্যক্তির অনুমোদন (**separation of duties**), কে কখন কী বদলাল তার রেকর্ড (**audit log**)।

   </blockquote>
   </details>

### Security Devices & Firewalls (15)

1. **Firewall examines each ______ that are entering or leaving the internal network.** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792], [NPU PreliAna 523]*  
   (a) emails users  
   (b) updates  
   (c) connections  
   (d) data packets

   answer: d — data packets  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) data packets।** Network-এ সব কিছু packet হয়ে চলে, আর firewall ঢোকা ও বের হওয়া প্রতিটি packet পরীক্ষা করে।

   **আগে বেসিকটা বুঝি**

   - **Packet:** বড় data একবারে যায় না, ছোট ছোট টুকরা হয়ে যায়। প্রতিটি টুকরা একটি packet। এর সামনে থাকে **header**, যেখানে লেখা কোথা থেকে এসেছে, কোথায় যাবে।
   - **Internal network:** অফিস বা বাড়ির নিজের network।
   - **Firewall:** নিজের network আর internet-এর মাঝখানের পাহারাদার। তার কাছে নিয়মের একটি তালিকা (**ruleset**) থাকে।

   ![Internal network (LAN) আর Internet (WAN)-এর মাঝখানে firewall](images/computer-network-security-firewall-placement.webp)
   *সব traffic-কে মাঝখানের firewall পার হতে হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   একটি packet এলে firewall কী দেখে:

   - ধাপ ১: Source IP, মানে কে পাঠিয়েছে।
   - ধাপ ২: Destination IP, মানে কার কাছে যাবে।
   - ধাপ ৩: Protocol (TCP, UDP, ICMP) আর port number, মানে কোন ধরনের সেবা।
   - ধাপ ৪: নিয়মের সঙ্গে মিলিয়ে যেতে দেয় অথবা আটকায়।

   এই তথ্যগুলো থাকে packet-এর header-এ। তাই শূন্যস্থানে বসবে **data packets**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "emails users" অর্থহীন একটি কথা। Email-ও network-এ packet হয়েই যায়।
   - (b) Updates হলো software-এর নতুন সংস্করণ; firewall আলাদা করে সেটি পরীক্ষা করে না।
   - (c) Connections একটু কাছাকাছি: stateful firewall connection-এর হিসাবও রাখে। কিন্তু পরীক্ষা হয় packet ধরে ধরে, তাই মৌলিক একক packet।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Packet filter:** প্রতিটি packet আলাদাভাবে দেখে, আগেরটির কথা মনে রাখে না (**stateless**)।
   - **Stateful inspection:** চলমান connection-এর তালিকা মনে রাখে।
   - ভেতরে আসা traffic ছাঁকা = **ingress filtering**, বাইরে যাওয়া traffic ছাঁকা = **egress filtering**।
   - সাধারণ packet filter packet-এর ভেতরের লেখা দেখে না, শুধু header দেখে।

   </blockquote>
   </details>

2. **Which network security component is designed to passively monitor traffic and alert administrators to suspicious patterns without dropping packets inline?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792]*  
   (a) Stateful Firewall  
   (b) Intrusion Prevention System (IPS)  
   (c) Proxy Server  
   (d) Intrusion Detection System (IDS)

   answer: d — Intrusion Detection System (IDS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Intrusion Detection System (IDS)।** IDS শুধু নজর রাখে আর বিপদ দেখলে জানায়, নিজে কোনো packet আটকায় না।

   **আগে বেসিকটা বুঝি**

   **Intrusion** মানে অনুমতি ছাড়া ঢুকে পড়া। এটি সামলাতে দুটি যন্ত্র আছে, নামও প্রায় একই:

   - **IDS** = Intrusion **Detection** System। CCTV camera ও alarm-এর মতো: দেখে, সতর্ক করে।
   - **IPS** = Intrusion **Prevention** System। দরজার পাহারাদারের মতো: দেখে, দরকার হলে আটকায়।

   প্রশ্নের শব্দ দুটি:

   - **Inline:** traffic যে পথে যায়, ঠিক সেই পথের মাঝখানে বসা।
   - **Passively monitor:** পথের বাইরে বসে traffic-এর একটি **copy** দেখা।

   ![উপরে IDS switch থেকে traffic-এর copy পেয়ে শুধু alert দেয়; নিচে IPS পথের মাঝখানে বসে খারাপ packet ফেলে দেয়](images/computer-network-security-ids-vs-ips-0029.svg)
   *IDS পথের পাশে, IPS পথের মাঝখানে। এখানেই মূল পার্থক্য।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "passively monitor" মানে copy দেখে। Switch-এর **SPAN port** (যে port-এ traffic-এর copy পাঠানো হয়) এই copy দেয়।
   - ধাপ ২: "alert administrators" মানে শুধু খবর দেয়।
   - ধাপ ৩: "**without dropping** packets inline" মানে আটকায় না। তাই IPS বাদ, থাকে **IDS**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Stateful Firewall পথের মাঝখানে বসে নিয়ম মেনে packet আটকায়।
   - (b) IPS inline বসে, খারাপ packet ফেলে দেয়। প্রশ্নের বর্ণনার ঠিক উল্টো।
   - (c) Proxy Server user-এর হয়ে অন্য server-এর সঙ্গে কথা বলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | IDS | IPS |
   |---|---|---|
   | অবস্থান | পথের বাইরে (out-of-band) | পথের মাঝে (inline) |
   | কাজ | ধরে ও জানায় | ধরে ও আটকায় |
   | Network-এর গতি | কমায় না | ধীর হতে পারে |

   - **Signature-based:** চেনা আক্রমণের নমুনার সঙ্গে মেলায়, তাই নতুন আক্রমণ ধরতে পারে না।
   - **Anomaly-based:** স্বাভাবিকের বাইরে কিছু হলে ধরে, তবে ভুল alarm বেশি দেয়।
   - **NIDS** পুরো network দেখে, **HIDS** একটি computer দেখে।

   </blockquote>
   </details>

3. **What is Firewall?** *[NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Senior Officer (IT) 2026 NPU PreliAna 526], [Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 817]*  
   (a) A device used for printing documents  
   (b) A network security system that filters network traffic  
   (c) A software used for creating presentations  
   (d) A device used for storing data

   answer: b — A network security system that filters network traffic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A network security system that filters network traffic।** Firewall নিয়ম মিলিয়ে network-এর traffic যেতে দেয় বা আটকে দেয়।

   **আগে বেসিকটা বুঝি**

   শব্দটি এসেছে দালান থেকে। দুই দালানের মাঝে আগুন-ঠেকানো দেয়ালকে বলে firewall, যাতে এক পাশের আগুন অন্য পাশে না ছড়ায়। Network-এও একই ধারণা: এক পাশে আপনার বিশ্বস্ত network, অন্য পাশে অচেনা internet, মাঝখানে firewall।

   - **Traffic** মানে network দিয়ে আসা-যাওয়া করা data।
   - **Filter** মানে ছাঁকা: ভালোটা যাবে, খারাপটা আটকাবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Administrator নিয়ম লিখে দেন, যেমন "port 443-এর web traffic যাবে, বাকি সব বন্ধ"।
   - ধাপ ২: কোনো packet এলে firewall নিয়মগুলো উপর থেকে নিচে মেলায়।
   - ধাপ ৩: মিললে নিয়ম অনুযায়ী ছাড়ে বা আটকায়। এটাই "filters network traffic"।

   Firewall আলাদা যন্ত্র হতে পারে, আবার computer-এর software-ও হতে পারে (যেমন Windows Defender Firewall)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Document ছাপায় printer।
   - (c) Presentation বানায় PowerPoint-এর মতো software।
   - (d) Data জমা রাখে hard disk, SSD-র মতো storage device।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Network firewall** পুরো network বাঁচায়, **host-based firewall** একটি computer বাঁচায়।
   - প্রধান ধরন: packet filter, stateful inspection, circuit-level gateway, application-level (proxy) gateway, next-generation firewall (NGFW)।
   - Firewall-এর তিনটি কাজ: **accept** (যেতে দেয়), **drop** (চুপচাপ ফেলে দেয়), **reject** (ফেলে দিয়ে sender-কে জানায়)।
   - যে আক্রমণ firewall পার হয়ে আসে না, তা সে ঠেকাতে পারে না। যেমন infected USB drive বা ভেতরের লোক।

   </blockquote>
   </details>

4. **What is the purpose of a Firewall?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 820]*  
   (a) To increase internet speed  
   (b) To protect a network from unauthorized access  
   (c) To store data permanently  
   (d) To create computer programs

   answer: b — To protect a network from unauthorized access  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) To protect a network from unauthorized access।** অনুমতি নেই এমন কেউ যেন network-এ ঢুকতে না পারে, firewall বসানোর উদ্দেশ্য সেটাই।

   **আগে বেসিকটা বুঝি**

   **Unauthorized access** মানে অনুমতি ছাড়া ঢোকা। Internet-এ যুক্ত প্রতিটি computer-এ বাইরের যে কেউ যোগাযোগের চেষ্টা করতে পারে। Computer-এর একেকটি সেবা একেকটি **port**-এ চলে; port-কে ভাবুন দালানের নম্বর দেওয়া দরজা। যত দরজা খোলা, তত ঝুঁকি।

   Firewall ঠিক করে দেয় কোন দরজা দিয়ে কে আসতে পারবে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন অফিসে একটি web server আছে। বাইরের লোক শুধু website দেখবে, আর কিছু নয়।

   | বাইরে থেকে কে কী চায় | Port | Firewall কী করে |
   |---|---|---|
   | Website দেখা (HTTPS) | 443 | যেতে দেয় |
   | দূর থেকে login (SSH) | 22 | আটকায় |
   | Windows-এর desktop নিয়ন্ত্রণ (RDP) | 3389 | আটকায় |

   দরকারি কাজ চলল, অথচ অচেনা কেউ ভেতরে ঢোকার পথ পেল না। এই সুরক্ষাই firewall-এর **purpose**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Firewall internet দ্রুত করে না। বরং প্রতিটি packet পরীক্ষা করতে সামান্য সময় লাগে।
   - (c) স্থায়ীভাবে data রাখে hard disk বা SSD।
   - (d) Program বানাতে লাগে editor, compiler ইত্যাদি।

   **পরীক্ষার জন্য মনে রাখুন**

   - Port: HTTP 80, HTTPS 443, FTP 21, SSH 22, Telnet 23, SMTP 25, DNS 53, RDP 3389।
   - **Inbound rule** = ভেতরে আসা traffic-এর নিয়ম, **outbound rule** = বাইরে যাওয়া traffic-এর নিয়ম।
   - Firewall নিয়ম মেনে আটকায়, IDS ধরে জানায়, IPS ধরে আটকায়, antivirus computer-এর file থেকে malware সরায়।

   </blockquote>
   </details>

5. **Firewall is used to:** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 861]*  
   (a) Store data  
   (b) Monitor network traffic  
   (c) Compile programs  
   (d) Create backups

   answer: b — Monitor network traffic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Monitor network traffic।** Firewall network-এর আসা-যাওয়া করা data-র উপর নজর রাখে এবং নিয়ম মেনে তা নিয়ন্ত্রণ করে।

   **আগে বেসিকটা বুঝি**

   **Network traffic** মানে network দিয়ে চলা সব data, যেমন রাস্তার গাড়ি। **Monitor** মানে নজর রাখা। Firewall হলো রাস্তার check post: প্রতিটি গাড়ির কাগজ দেখে, ঠিক থাকলে ছাড়ে, না থাকলে আটকায়, আর খাতায় লিখে রাখে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Firewall প্রতিটি packet-এর (data-র ছোট টুকরা) source IP, destination IP, protocol আর port দেখে। এটাই monitoring।
   - ধাপ ২: নিয়মের সঙ্গে মিলিয়ে ছাড়ে বা আটকায়।
   - ধাপ ৩: ঘটনাটি **log**-এ (রেকর্ডের খাতায়) লিখে রাখতে পারে, যা পরে তদন্তে কাজে লাগে।

   Firewall-এর পুরো কাজ আসলে "monitor **and control**"। অপশনে control কথাটি নেই, কিন্তু চারটির মধ্যে traffic নিয়ে কথা বলে শুধু (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Data জমা রাখে storage device বা database।
   - (c) Program compile করে (মানুষের লেখা code-কে machine code বানায়) compiler।
   - (d) Backup মানে data-র বাড়তি copy রাখা, সেটি করে backup software।

   **পরীক্ষার জন্য মনে রাখুন**

   | যন্ত্র | মূল কাজ |
   |---|---|
   | Firewall | নিয়ম মেনে traffic ছাঁকে |
   | IDS | আক্রমণ ধরে, শুধু জানায় |
   | IPS | আক্রমণ ধরে, আটকায় |
   | Router | এক network থেকে অন্য network-এ packet পাঠায় |
   | Switch | একই LAN-এর ভেতরে data পৌঁছে দেয় |

   - একই প্রশ্ন ঘুরিয়ে এলে "filter traffic", "block unauthorized access", "secure the network" সবই firewall-এর কাজ।
   - অপশনে "control / filter" আর "monitor" দুটিই থাকলে control / filter বেশি সঠিক।

   </blockquote>
   </details>

6. **What is the primary purpose of a "Demilitarized Zone" (DMZ)?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 865]*  
   (a) To store the core database  
   (b) To host public-facing services (Web, Email) separate from the Internal LAN  
   (c) To connect the CEO's computer to the internet  
   (d) To test viruses safely

   answer: b — To host public-facing services (Web, Email) separate from the Internal LAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) To host public-facing services (Web, Email) separate from the Internal LAN।** বাইরের মানুষ যেসব server ব্যবহার করবে, সেগুলোকে ভেতরের network থেকে আলাদা জায়গায় রাখার জন্যই DMZ।

   **আগে বেসিকটা বুঝি**

   - **Internal LAN:** অফিসের ভেতরের নিজস্ব network, যেখানে কর্মচারীদের computer আর database থাকে।
   - **Public-facing service:** যে সেবা internet-এর যে কেউ ব্যবহার করে, যেমন website বা mail server।
   - **DMZ** (Demilitarized Zone): নামটি এসেছে দুই দেশের মাঝের সেই এলাকা থেকে, যেখানে সামরিক কার্যক্রম নিষিদ্ধ।

   বাড়ির বসার ঘরের কথা ভাবুন। অতিথি বসার ঘর পর্যন্ত আসেন, শোবার ঘরে যান না। DMZ হলো network-এর বসার ঘর।

   **এবার প্রশ্নটা সমাধান করি**

   ![Internet থেকে front firewall পার হয়ে DMZ-তে web, mail ও DNS server; back firewall-এর ওপাশে LAN ও database](images/computer-network-security-dmz-two-firewalls-0033.svg)
   *মাঝের হলুদ অংশটি DMZ: দুই firewall-এর মাঝখানে।*

   - ধাপ ১: Website সবার জন্য খোলা রাখতেই হয়। তাই সেটির hack হওয়ার ঝুঁকিও বেশি।
   - ধাপ ২: সেটি LAN-এর ভেতরে থাকলে, hack হলেই attacker database-এর পাশে পৌঁছে যেত।
   - ধাপ ৩: DMZ-তে থাকলে attacker-কে আরও একটি firewall পার হতে হবে। ক্ষতি DMZ-তেই আটকে রাখার সুযোগ থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) মূল database সবচেয়ে গোপন জিনিস, সেটি থাকে ভেতরের LAN-এ।
   - (c) DMZ একজনের computer-কে internet দেওয়ার জন্য নয়।
   - (d) নিরাপদে virus পরীক্ষা করার আলাদা জায়গার নাম **sandbox**।

   **পরীক্ষার জন্য মনে রাখুন**

   - DMZ-এর অন্য নাম **perimeter network** বা **screened subnet**।
   - DMZ-তে থাকে: Web, Mail, FTP, VoIP, DNS server।
   - **এক firewall-এর DMZ:** অন্তত তিনটি interface লাগে (Internet, DMZ, LAN)। খরচ কম, কিন্তু সেটি ভাঙলেই সব শেষ।
   - **দুই firewall-এর DMZ:** বেশি নিরাপদ, কারণ attacker-কে দুটি যন্ত্র ভাঙতে হয়। খরচও বেশি।

   </blockquote>
   </details>

7. **The firewall works at the _____ layer of OSI model.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 848]*  
   (a) Network  
   (b) Physical  
   (c) Data link  
   (d) Presentation

   answer: a — Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Network।** সাধারণ firewall সিদ্ধান্ত নেয় IP address দেখে, আর IP address হলো Network layer-এর জিনিস।

   **আগে বেসিকটা বুঝি**

   **OSI model** network-এর কাজকে সাতটি স্তরে (layer) ভাগ করে। প্রতিটি layer আলাদা জিনিস নিয়ে কাজ করে:

   - Layer 1, Physical: তার ও signal
   - Layer 2, Data link: MAC address
   - Layer 3, **Network: IP address**
   - Layer 4, Transport: port number
   - Layer 7, Application: HTTP, FTP-র মতো আসল data

   তাই কোনো যন্ত্র কোন layer-এ কাজ করে বুঝতে একটিই প্রশ্ন করুন: **সে কী দেখে সিদ্ধান্ত নেয়?**

   **এবার প্রশ্নটা সমাধান করি**

   ![OSI-র সাত layer; packet filter firewall Network layer-এ IP address দেখে](images/computer-network-security-firewall-osi-layers-0034.svg)
   *লাল দাগ দেওয়া ঘরটি দেখুন: সাধারণ firewall, মানে packet filter, এখানে কাজ করে।*

   - ধাপ ১: প্রশ্নে শুধু "firewall" বলা আছে, কোন ধরনের তা বলা নেই। তখন ধরতে হয় সবচেয়ে মৌলিক ধরন, **packet filter**।
   - ধাপ ২: Packet filter মূলত source IP আর destination IP দেখে। সঙ্গে port-ও দেখতে পারে।
   - ধাপ ৩: IP address মানে Layer 3, অর্থাৎ **Network**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Physical layer শুধু bit বহন করে, সেখানে কোনো ঠিকানা নেই।
   - (c) Data link layer-এ থাকে MAC address। Firewall-এর নিয়ম সাধারণত এই layer নিয়ে মাথা ঘামায় না।
   - (d) Presentation layer data-র format, encryption, compression দেখে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Firewall | Layer |
   |---|---|
   | Packet filter | Network (3), সঙ্গে Transport (4)-এর port |
   | Stateful inspection | 3 ও 4 |
   | Circuit-level gateway | Session (5) |
   | Proxy / application gateway | Application (7) |
   | NGFW | 3 থেকে 7 |

   - প্রশ্নে **proxy** বা **application** শব্দ থাকলে উত্তর Application layer, শুধু firewall থাকলে Network layer।

   </blockquote>
   </details>

8. **What is the function of a firewall?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Firewall নির্দিষ্ট নিয়ম মেনে network-এ ঢোকা ও বের হওয়া traffic পরীক্ষা করে এবং যেতে দেয় বা আটকায়।** এভাবে সে নিজের network-কে অচেনা internet থেকে আলাদা করে রাখে। (এই প্রশ্নে কোনো অপশন ছাপা নেই, তাই উত্তরটি বাক্যে দেওয়া হলো।)

   **আগে বেসিকটা বুঝি**

   দালানের গেটে একজন পাহারাদার ভাবুন। তার হাতে একটি তালিকা: কে ঢুকতে পারবে, কে পারবে না। Firewall network-এর সেই পাহারাদার।

   - **Trusted network:** নিজের network (LAN), যাকে আমরা বিশ্বাস করি।
   - **Untrusted network:** বাইরের network, সাধারণত internet।
   - **Packet:** data-র ছোট টুকরা। পাহারাদার প্রতিটি packet দেখে।

   **এবার প্রশ্নটা সমাধান করি**

   Firewall-এর কাজগুলো এক এক করে:

   - ধাপ ১, **পরীক্ষা:** packet কোথা থেকে এল, কোথায় যাবে, কোন port-এ যাবে তা দেখে।
   - ধাপ ২, **সিদ্ধান্ত:** নিয়মের সঙ্গে মিলিয়ে তিনটির একটি করে।

   | সিদ্ধান্ত | মানে |
   |---|---|
   | Accept | যেতে দেয় |
   | Drop | চুপচাপ ফেলে দেয়, sender কিছু জানে না |
   | Reject | ফেলে দেয় এবং sender-কে জানায় |

   - ধাপ ৩, **রেকর্ড:** কী আটকাল তা log-এ লিখে রাখতে পারে।

   লিখিত পরীক্ষায় এক লাইনে লিখুন: "A firewall monitors and controls incoming and outgoing network traffic based on security rules."

   **পরীক্ষার জন্য মনে রাখুন**

   - Firewall **hardware** বা **software** দুই রকমই হয়।
   - **Network firewall** পুরো network-কে, **host-based firewall** একটি computer-কে রক্ষা করে।
   - ভালো নিয়ম **deny by default**: যা স্পষ্ট করে অনুমতি দেওয়া নেই, তা বন্ধ।
   - Firewall antivirus-এর বদলি নয়। অনুমোদিত email-এর ভেতরে virus থাকলে সে নিশ্চিতভাবে ধরতে পারে না।
   - ভেতরের লোকের আক্রমণও সে ঠেকাতে পারে না, কারণ সেই traffic firewall পার হয় না।

   </blockquote>
   </details>

9. **A proxy firewall filters at ________.** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 171 (ET: N/A)]*  
   a) Physical layer  
   b) Data link layer  
   c) Network layer  
   d) Application layer

   answer: d — Application layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Application layer।** Proxy firewall HTTP, FTP-র মতো আসল আবেদনটাই পড়ে দেখে, আর সেগুলো Application layer-এর জিনিস।

   **আগে বেসিকটা বুঝি**

   **Proxy** মানে প্রতিনিধি, যে আপনার হয়ে কাজ করে। সাধারণ firewall গেটে দাঁড়িয়ে খামের ঠিকানা দেখে। Proxy firewall খাম খুলে চিঠি পড়ে, তারপর নিজে নতুন খামে পাঠায়।

   ![Client-এর connection proxy firewall পর্যন্ত, তারপর proxy থেকে web server পর্যন্ত আলাদা আরেকটি connection](images/computer-network-security-proxy-two-connections-0036.svg)
   *একটির বদলে দুটি connection: client ও server কখনো সরাসরি যুক্ত হয় না।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি একটি website চাইলেন। Request গেল proxy-র কাছে।
   - ধাপ ২: Proxy পুরো request পড়ল: কোন URL (web ঠিকানা), কোন command।
   - ধাপ ৩: নিয়মে মিললে proxy নিজে server-এর সঙ্গে আলাদা connection খুলে page এনে দিল।
   - ধাপ ৪: URL, HTTP, FTP command সবই **Application layer** (Layer 7)-এর বিষয়। তাই proxy firewall সেখানেই filter করে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Physical layer-এ শুধু bit ও signal, পড়ার মতো কিছু নেই।
   - (b) Data link layer-এ MAC address থাকে।
   - (c) Network layer-এ IP address দেখে কাজ করে সাধারণ **packet filter** firewall। গুলিয়ে ফেলার অপশন এটিই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Proxy firewall-এর আরেক নাম **application-level gateway**।
   - সুবিধা: ভেতরের লেখা দেখতে পারে, আর ভেতরের IP address বাইরের কাছে গোপন থাকে।
   - অসুবিধা: প্রতিটি packet বিস্তারিত পড়ে বলে **ধীর**, আর প্রতি ধরনের protocol-এর জন্য আলাদা proxy লাগে।
   - তুলনা: packet filter = Network layer, circuit-level gateway = Session layer, proxy = Application layer।

   </blockquote>
   </details>

10. **In computers, why is Firewall used for?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000]*  
   A) Securing the computer  
   B) Data Transmission  
   C) Authentication  
   D) Monitoring

   answer: A — Securing the computer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Securing the computer।** Firewall ব্যবহারের আসল উদ্দেশ্য computer ও network-কে নিরাপদ রাখা।

   **আগে বেসিকটা বুঝি**

   Firewall হলো hardware বা software, যা নিয়ম মিলিয়ে network-এর data যেতে দেয় বা আটকায়। আপনার নিজের computer-এও একটি থাকে, যেমন Windows Defender Firewall। বাইরের কেউ অনুমতি ছাড়া আপনার computer-এ যোগাযোগ করতে চাইলে এটি আটকে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   এখানে দুটি অপশন কাছাকাছি: (A) আর (D)। তাই প্রশ্নের শব্দটি দেখুন: "**why** is Firewall used", মানে **কেন**।

   - ধাপ ১: Firewall কী **করে**? Traffic দেখে, ছাঁকে।
   - ধাপ ২: **কেন** করে? যাতে অচেনা কেউ ঢুকতে না পারে, অর্থাৎ নিরাপত্তার জন্য।
   - ধাপ ৩: নজর রাখা হলো উপায়, নিরাপত্তা হলো উদ্দেশ্য। প্রশ্ন উদ্দেশ্য চেয়েছে, তাই **Securing the computer**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Data আদান-প্রদান করে network card, তার, router ও TCP/IP-র মতো protocol। Firewall শুধু ঠিক করে কোনটি যাবে।
   - (C) Authentication মানে আপনি কে তা যাচাই করা, যেমন password বা OTP দিয়ে। এটি firewall-এর মূল কাজ নয়।
   - (D) Monitoring firewall-এর কাজের একটি অংশ মাত্র, শেষ লক্ষ্য নয়। তবে অপশনে "security" জাতীয় কিছু না থাকলে monitoring-ও সঠিক উত্তর হতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Firewall = বিশ্বস্ত network আর অবিশ্বস্ত network-এর মাঝের বাধা।
   - **Hardware firewall** সাধারণত পুরো network, **software firewall** একটি computer রক্ষা করে।
   - Firewall আর antivirus এক নয়: firewall network-এর traffic দেখে, antivirus computer-এর file-এ malware খোঁজে।
   - IDS শুধু সতর্ক করে, IPS আটকায়ও।

   </blockquote>
   </details>

11. **To prevent we use firewall-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) Data-driven attack  
   (b) Virus attack  
   (c) Unauthorized attack  
   (d) All

   answer: c — Unauthorized attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Unauthorized attack।** Firewall-এর মূল কাজ অনুমতি ছাড়া ঢোকা ঠেকানো; virus বা data-র ভেতরে লুকানো আক্রমণ সে নিশ্চিতভাবে ধরতে পারে না।

   **আগে বেসিকটা বুঝি**

   Firewall একজন গেটের পাহারাদার। সে দেখে কে আসছে আর তার ঢোকার অনুমতি আছে কি না। কিন্তু অনুমতি পাওয়া লোকের ব্যাগের ভেতরে কী লুকানো, সেটা সে সব সময় বোঝে না।

   তিনটি আক্রমণের মানে:

   - **Unauthorized attack:** অনুমতি নেই এমন কেউ বাইরে থেকে ঢুকতে চায়।
   - **Virus attack:** file-এর গায়ে লেগে থাকা ক্ষতিকর program।
   - **Data-driven attack:** নিরীহ চেহারার data, যার ভেতরে ক্ষতিকর নির্দেশ লুকানো। Data যে program খোলে, সে-ই সেই নির্দেশ চালিয়ে ফেলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অচেনা কেউ বন্ধ port-এ ঢুকতে চাইল। নিয়মে নেই, firewall আটকাল। অর্থাৎ (c) ঠেকানো যায়।
   - ধাপ ২: অনুমোদিত email-এর সঙ্গে virus-ওয়ালা file এল। Email আসার অনুমতি আছে, তাই firewall যেতে দিল। File compress বা encode করা থাকলে ভেতরের virus চেনাও কঠিন।
   - ধাপ ৩: Data-driven attack-ও একইভাবে অনুমোদিত data-র ভেতরে চলে আসে।
   - তাই (a) আর (b) firewall-এর জানা সীমাবদ্ধতা, আর সেজন্য "All"-ও হয় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) অনুমোদিত traffic-এর ভেতরে থাকে বলে সাধারণ firewall ধরতে পারে না।
   - (b) Virus ধরা antivirus-এর কাজ।
   - (d) প্রথম দুটি ভুল, তাই সবগুলো একসঙ্গে সঠিক হতে পারে না। তাড়াহুড়ায় অনেকে এটিই দাগান।

   **পরীক্ষার জন্য মনে রাখুন**

   - Firewall **পারে**: অনুমতিহীন প্রবেশ ঠেকাতে, নিয়ম চালু রাখতে, log রাখতে।
   - Firewall **পারে না**: ভেতরের লোকের (insider) আক্রমণ ঠেকাতে, নিজেকে পাশ কাটিয়ে আসা traffic ধরতে, virus-ওয়ালা file নিশ্চিতভাবে আটকাতে।
   - আধুনিক NGFW-তে malware ধরার বাড়তি ব্যবস্থা থাকে, তবে মৌলিক firewall-এর প্রশ্নে উপরের উত্তরই চলে।
   - তাই firewall-এর সঙ্গে antivirus, IDS/IPS রাখা হয়। কয়েক স্তরের এই সুরক্ষার নাম **defence in depth**।

   </blockquote>
   </details>

12. **Which of the following is the security equipment?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)]*  
   A) Router  
   B) IPS  
   C) Switch  
   D) Hub

   answer: B — IPS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) IPS।** IPS-এর একমাত্র কাজ আক্রমণ ধরে আটকানো; বাকি তিনটি network-এ যোগাযোগ করানোর যন্ত্র।

   **আগে বেসিকটা বুঝি**

   Network-এর যন্ত্রকে দুই দলে ভাগ করুন:

   - **যোগাযোগের যন্ত্র:** computer-গুলোকে জোড়ে, data পৌঁছে দেয়। যেমন রাস্তা ও মোড়।
   - **নিরাপত্তার যন্ত্র:** data খারাপ কি না দেখে। যেমন পুলিশের check post।

   **IPS** মানে Intrusion Prevention System। **Intrusion** = অনুমতি ছাড়া অনুপ্রবেশ, **prevention** = ঠেকানো। নামেই কাজ লেখা আছে।

   **এবার প্রশ্নটা সমাধান করি**

   | যন্ত্র | মূল কাজ | দল |
   |---|---|---|
   | Router | এক network থেকে অন্য network-এ packet পাঠায়, IP address দেখে | যোগাযোগ |
   | **IPS** | traffic-এর পথে বসে আক্রমণ খোঁজে, পেলে আটকায় | **নিরাপত্তা** |
   | Switch | LAN-এর ভেতরে MAC address দেখে সঠিক device-এ data দেয় | যোগাযোগ |
   | Hub | যা আসে সব port-এ ছড়িয়ে দেয় | যোগাযোগ |

   "Security equipment" দলে আছে শুধু IPS।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Router-এ ACL (কে যেতে পারবে তার তালিকা) বসিয়ে কিছু traffic আটকানো যায়, কিন্তু তার মূল কাজ পথ দেখানো।
   - (C) Switch-এ কিছু নিরাপত্তা setting থাকতে পারে, তবু মূল কাজ যোগাযোগ।
   - (D) Hub কিছুই বাছাই করে না। সবার data সবাই পায়, তাই বরং কম নিরাপদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - নিরাপত্তার যন্ত্র: Firewall, IDS, IPS, UTM।
   - **IDS** = শুধু alarm। **IPS** = alarm + পাহারাদার।
   - **UTM** (Unified Threat Management) = এক বাক্সে firewall, malware ধরা, অনুপ্রবেশ ঠেকানো ইত্যাদি।
   - Layer: Hub = 1, Switch = 2, Router = 3।

   </blockquote>
   </details>

13. **Which tool inspects network packets in real time and detects intrusions?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Nessus  
   B. Snort  
   C. Nmap  
   D. Wireshark

   answer: B — Snort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Snort।** Snort চলমান packet-গুলো নিয়মের সঙ্গে মিলিয়ে দেখে এবং আক্রমণ মনে হলে সঙ্গে সঙ্গে alert দেয়।

   **আগে বেসিকটা বুঝি**

   - **Packet:** network-এ চলা data-র ছোট টুকরা।
   - **Real time:** ঘটনা ঘটার সঙ্গে সঙ্গে, পরে নয়।
   - **Intrusion:** অনুমতি ছাড়া ঢোকা বা ঢোকার চেষ্টা। যে system এটি ধরে তার নাম **IDS** (Intrusion Detection System)।

   Snort একটি বিনামূল্যের open-source IDS। এটি IPS হিসেবেও চলে, মানে আক্রমণ আটকাতেও পারে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে শর্ত দুটি: packet দেখতে হবে, আবার অনুপ্রবেশও **ধরতে** হবে।

   | Tool | চলমান packet দেখে? | নিজে আক্রমণ চিনে জানায়? |
   |---|---|---|
   | Nessus | না, দুর্বলতা খোঁজে | না |
   | **Snort** | **হ্যাঁ** | **হ্যাঁ** |
   | Nmap | না, port খোঁজে | না |
   | Wireshark | হ্যাঁ | না, মানুষকে দেখে বুঝতে হয় |

   Snort কীভাবে চেনে? তাকে **rule** লিখে দিতে হয়, যেমন:

   ```
   alert tcp any any -> 192.168.1.0/24 23 (msg:"Telnet attempt"; sid:1000001;)
   ```

   মানে: যেকোনো জায়গা থেকে `192.168.1.0/24` network-এর port 23-এ (Telnet) TCP traffic গেলে alert দাও।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Nessus হলো vulnerability scanner: system-এ পরিচিত দুর্বলতা খুঁজে report দেয়।
   - (C) Nmap দেখে কোন computer চালু আর কোন port খোলা।
   - (D) Wireshark packet ধরে বিস্তারিত দেখায়, কিন্তু আক্রমণ চিনে alert দেওয়া তার কাজ নয়। সবচেয়ে বেশি ভুল হয় এখানে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Snort বানান **Martin Roesch**, 1998 সালে। 2013 সালে তার প্রতিষ্ঠান Sourcefire কিনে নেয় **Cisco**।
   - Snort-এর তিন mode: **sniffer** (packet দেখায়), **packet logger** (file-এ জমায়), **NIDS** (আক্রমণ ধরে)।
   - কাছাকাছি আরেকটি tool: Suricata।
   - **False positive** = আক্রমণ নেই, তবু alarm। **False negative** = আক্রমণ হলো, কিন্তু ধরা পড়ল না। দ্বিতীয়টি বেশি বিপজ্জনক।

   </blockquote>
   </details>

14. **A proxy firewall works at which OSI layer?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Data link layer (Layer 2)  
   B. Physical layer (Layer 1)  
   C. Application layer (Layer 7)  
   D. Network layer (Layer 3)

   answer: C — Application layer (Layer 7)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Application layer (Layer 7)।** Proxy firewall শুধু ঠিকানা নয়, ভেতরের আসল আবেদন পড়ে সিদ্ধান্ত নেয়, তাই সে সবচেয়ে উপরের layer-এ কাজ করে।

   **আগে বেসিকটা বুঝি**

   **OSI model** network-এর কাজকে সাত স্তরে ভাগ করে। নিচের দিকে তার ও ঠিকানা, উপরের দিকে মানুষের ব্যবহারের জিনিস: website, email, file।

   **Proxy firewall** user আর server-এর মাঝে প্রতিনিধি হয়ে বসে। ডাকঘরের এমন একজন কর্মীর মতো, যিনি parcel খুলে ভেতরটা দেখে নতুন বাক্সে ভরে পাঠান।

   ![OSI-র সাত layer; proxy firewall সবচেয়ে উপরে Application layer-এ](images/computer-network-security-proxy-osi-layer-0041.svg)
   *লাল দাগ দেওয়া সবচেয়ে উপরের layer-টি proxy firewall-এর।*

   **এবার প্রশ্নটা সমাধান করি**

   একটি request-এর কথা ধরুন: "FTP দিয়ে এই file-টা server-এ upload করো।"

   - ধাপ ১: Packet filter দেখবে শুধু IP address আর port। কী করতে চাওয়া হচ্ছে তা বুঝবে না।
   - ধাপ ২: Proxy firewall FTP বোঝে। তাই "download চলবে, upload চলবে না" এমন নিয়মও মানাতে পারে।
   - ধাপ ৩: HTTP, FTP, SMTP হলো Application layer-এর protocol। যে এদের বোঝে, সে কাজ করে **Layer 7**-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Data link layer-এ থাকে MAC address, সেখানে কাজ করে switch।
   - (B) Physical layer-এ থাকে তার, signal ও bit।
   - (D) Network layer-এ IP address দেখে কাজ করে **packet filtering** firewall।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Packet filter | Proxy firewall |
   |---|---|---|
   | Layer | 3 (সঙ্গে 4-এর port) | 7 |
   | দেখে | header | ভেতরের লেখাও |
   | গতি | দ্রুত | ধীর |
   | Connection | সরাসরি | দুটি আলাদা connection |

   - একই জিনিসের নাম: **application-level gateway (ALG)**, application-proxy gateway।
   - **WAF** (Web Application Firewall)-ও Layer 7-এ কাজ করে, তবে শুধু web traffic-এর জন্য।
   - **Deep packet inspection** = packet-এর header ছাড়িয়ে ভেতরের data-ও পড়া।

   </blockquote>
   </details>

15. **Which type of firewall policy denies all traffic by default except explicitly permitted requests?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Implicit Allow (Permissive)  
   B. Deny All (Default Deny / Whitelist)  
   C. Stateless Packet Filtering  
   D. Port Forwarding

   answer: B — Deny All (Default Deny / Whitelist)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Deny All (Default Deny / Whitelist)।** এই নীতিতে সব কিছু আগে থেকেই বন্ধ, শুধু তালিকায় যা লেখা আছে তা-ই যেতে পারে।

   **আগে বেসিকটা বুঝি**

   Firewall-এর কাছে নিয়মের একটি তালিকা থাকে। সে উপর থেকে নিচে মেলায়, প্রথম যেটি মেলে সেটিই মানে। কিন্তু **কোনো নিয়মই না মিললে** কী হবে? সেই উত্তরটির নাম **default policy**।

   - **Default deny:** "হ্যাঁ বলিনি, তাই না।" বিয়ের দাওয়াতের মতো: তালিকায় নাম থাকলে ঢুকবেন, না থাকলে নয়। এই অনুমোদিত তালিকাই **whitelist**।
   - **Default allow:** "না বলিনি, তাই হ্যাঁ।" শুধু নিষিদ্ধ তালিকার (**blacklist**) লোক আটকায়, বাকি সবাই ঢোকে।

   **এবার প্রশ্নটা সমাধান করি**

   ![একটি packet দুটি নিয়মের সঙ্গে মেলানো হচ্ছে; কোনোটিতে না মিললে default নিয়মে DENY](images/computer-network-security-default-deny-flow-0042.svg)
   *সবচেয়ে নিচের লাল ধাপটি default deny।*

   - ধাপ ১: HTTPS-এর packet এল, port 443। প্রথম নিয়মে মিলল, তাই ALLOW।
   - ধাপ ২: বাইরে থেকে Telnet-এর packet এল, port 23। কোনো নিয়মে মিলল না, তাই DENY।
   - ধাপ ৩: প্রশ্নের "denies all traffic by default **except explicitly permitted**" ঠিক এই ছবিটাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Implicit Allow উল্টো নীতি: নিষেধ না থাকলে সব যায়।
   - (C) Stateless Packet Filtering হলো firewall-এর একটি ধরন, যা প্রতিটি packet আলাদা করে দেখে। এটি policy নয়।
   - (D) Port Forwarding router-এর একটি port-এ আসা traffic ভেতরের নির্দিষ্ট computer-এ পাঠায়। এতে পথ খোলে, বন্ধ হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - NIST-এর পরামর্শ **deny by default**। ভুলে যাওয়া বা নতুন কোনো সেবা তাতে আপনা-আপনি খোলা থাকে না।
   - তালিকার শেষে না লেখা অদৃশ্য "বাকি সব বন্ধ" নিয়মের নাম **implicit deny**। Cisco ACL-এ এটি থাকে।
   - নিয়ম উপর থেকে নিচে মেলে, তাই নির্দিষ্ট নিয়ম উপরে, সাধারণ নিয়ম নিচে রাখতে হয়।
   - কাছাকাছি ধারণা **least privilege**: যতটুকু দরকার ঠিক ততটুকু অনুমতি।

   </blockquote>
   </details>

## Cryptography (26)

1. **Which technique protects password hashes against rainbow-table attacks?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Plain-text storage  
   B) Reversible encryption  
   C) Salted hashing  
   D) Base64 encoding

   answer: C — Salted hashing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Salted hashing।** Hash করার আগে password-এর সঙ্গে random কিছু মিশিয়ে দিলে আগে থেকে বানানো তালিকা আর কাজে লাগে না।

   **আগে বেসিকটা বুঝি**

   - **Hash:** password-কে একটি নির্দিষ্ট দৈর্ঘ্যের এলোমেলো লেখায় বদলে দেওয়া। এটি একমুখী: hash থেকে password ফেরত পাওয়ার সূত্র নেই। তাই website আসল password না রেখে hash রাখে।
   - **Rainbow table:** একই password-এর hash সব সময় একই হয়। এই সুযোগে attacker কোটি কোটি password-এর hash আগেই হিসাব করে রাখে। পরে চুরি করা hash মিলিয়ে password বের করে ফেলে।
   - **Salt:** প্রত্যেক user-এর জন্য আলাদা একটি random মান, যা hash করার আগে password-এর সঙ্গে জোড়া হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন দুজন user-এরই password `123456`। SHA-256 দিয়ে hash-এর প্রথম 8 অক্ষর দেখি:

   | | কী hash হলো | Hash-এর শুরু |
   |---|---|---|
   | Salt ছাড়া, rahim | `123456` | `8d969eef` |
   | Salt ছাড়া, karim | `123456` | `8d969eef` |
   | Salt `x7`, rahim | `x7123456` | `4b9350b4` |
   | Salt `k2`, karim | `k2123456` | `5cedbe0d` |

   - ধাপ ১: Salt ছাড়া দুটি hash একই। Table-এ `8d969eef...` থাকলে দুজনই ধরা।
   - ধাপ ২: Salt দিলে একই password-এর hash আলাদা।
   - ধাপ ৩: Attacker-কে এখন প্রতিটি salt-এর জন্য নতুন করে table বানাতে হবে, যা বাস্তবে অসম্ভবের কাছাকাছি।

   (বোঝার জন্য salt ছোট রাখা হয়েছে, আসল salt অনেক লম্বা হয়।)

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Plain-text মানে password যেমন আছে তেমনই রাখা। Database চুরি হলেই সব শেষ।
   - (B) Reversible encryption key দিয়ে ফেরানো যায়, তাই key চুরি হলে সব password বের হয়ে আসে।
   - (D) Base64 শুধু লেখার ধরন বদলায়, কোনো key নেই। `123456` হয় `MTIzNDU2`, যা যে কেউ ফিরিয়ে আনতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Salt গোপন রাখতে হয় না, hash-এর পাশেই রাখা থাকে। শুধু প্রত্যেকের জন্য আলাদা হতে হয়।
   - **Pepper** হলো সবার জন্য একটি গোপন মান, যা database-এর বাইরে রাখা হয়।
   - Hashing একমুখী, encryption দ্বিমুখী, encoding-এ key-ই নেই।
   - Password-এর জন্য ভালো algorithm: **Argon2id**, scrypt, bcrypt, PBKDF2।

   </blockquote>
   </details>

2. **Which technique is commonly used to protect stored passwords against offline guessing attacks?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 785]*  
   (a) Store passwords in plaintext  
   (b) Use reversible encryption alone  
   (c) Use a unique salt and a password-hashing  
   (d) None

   answer: c — Use a unique salt and a password-hashing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Use a unique salt and a password-hashing।** প্রত্যেকের আলাদা salt আর ইচ্ছা করে ধীর বানানো hash মিলে প্রতিটি অনুমানকে কঠিন ও সময়সাপেক্ষ করে তোলে। (ছাপায় শেষ শব্দটি বাদ পড়েছে; পুরো কথাটি হবে "password-hashing **algorithm**"।)

   **আগে বেসিকটা বুঝি**

   Password অনুমান দুই জায়গায় হতে পারে:

   - **Online:** login page-এ বসে। কয়েকবার ভুল হলে account lock হয়ে যায়।
   - **Offline:** attacker আগে password-এর database চুরি করেছে, এখন নিজের computer-এ বসে অনুমান করছে। সেখানে lock করার কেউ নেই।

   প্রশ্ন offline নিয়ে। তাই সুরক্ষা থাকতে হবে জমা রাখা data-র ভেতরেই। দুটি জিনিস সেটি করে:

   - **Hash:** password-কে একমুখীভাবে বদলে ফেলা। Attacker-কে তাই অনুমান করে hash বানিয়ে মিলিয়ে দেখতে হয়।
   - **Salt:** প্রত্যেকের password-এর সঙ্গে জোড়া আলাদা random মান।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Salt-এর কারণে আগে থেকে বানানো hash-এর তালিকা (**rainbow table**) অকেজো। প্রত্যেকের hash আলাদা করে ভাঙতে হয়।
   - ধাপ ২: বিশেষ password-hashing algorithm ইচ্ছা করেই ধীর। ধরুন একটি hash-এ 0.1 সেকেন্ড লাগে।
   - ধাপ ৩: একটি computer-এ 10 লাখ অনুমানে লাগবে 1,000,000 × 0.1 = 100,000 সেকেন্ড, মানে প্রায় 28 ঘণ্টা, তাও শুধু একজনের জন্য। সাধারণ দ্রুত hash-এ এটি চোখের পলকে হয়ে যেত।

   User login করেন দিনে এক-দুবার, তাই 0.1 সেকেন্ড তাঁর চোখে পড়ে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Plaintext মানে password খোলা অবস্থায় রাখা। অনুমানই করতে হয় না।
   - (b) শুধু reversible encryption দিলে key চুরি হলেই সব password ফিরে পাওয়া যায়।
   - (d) (c) সঠিক, তাই "None" হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - OWASP-এর পছন্দ: প্রথমে **Argon2id**, না থাকলে scrypt; পুরোনো system-এ bcrypt; FIPS নিয়ম মানতে হলে PBKDF2।
   - **Work factor** = hash কতটা ধীর হবে তার মাপ। Computer দ্রুত হলে এটি বাড়ানো যায়।
   - SHA-256 নিরাপদ hash, কিন্তু খুব **দ্রুত**, তাই একা password রাখার জন্য ভালো নয়।
   - Account lockout শুধু online অনুমান ঠেকায়, offline নয়।

   </blockquote>
   </details>

3. **Which algorithm is a cryptographic hash function?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 786]*  
   (a) AES  
   (b) RSA  
   (c) SHA-256  
   (d) Diffie-Hellman

   answer: c — SHA-256  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SHA-256।** SHA-256 যেকোনো data থেকে নির্দিষ্ট দৈর্ঘ্যের একটি ছাপ বানায়; বাকি তিনটি encryption বা key নিয়ে কাজ করে।

   **আগে বেসিকটা বুঝি**

   **Hash function** data-র আঙুলের ছাপ বানায়। ছোট শব্দ দিন বা পুরো বই দিন, ছাপের আকার একই থাকে। এই ছাপের নাম **digest**। **Cryptographic** hash function-এ আরও কিছু গুণ থাকতে হয়:

   - **একমুখী:** digest দেখে আসল data বের করা যায় না।
   - **সামান্য বদলে সব বদল:** একটি অক্ষর পাল্টালেই digest পুরো আলাদা।
   - **Collision কঠিন:** দুটি আলাদা data-র একই digest খুঁজে পাওয়া প্রায় অসম্ভব।

   একটি অক্ষর বদলে দেখি:

   | Input | SHA-256 digest-এর শুরু |
   |---|---|
   | `abc` | `ba7816bf8f01cfea...` |
   | `abd` | `a52d159f262b2c6d...` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: SHA = Secure **Hash** Algorithm। নামেই hash আছে।
   - ধাপ ২: 256 মানে digest 256 bit, অর্থাৎ 256 / 8 = 32 byte।
   - ধাপ ৩: একটি hexadecimal অক্ষর 4 bit বোঝায়। তাই লিখলে হয় 256 / 4 = 64 অক্ষর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) AES হলো **symmetric** encryption: একই key দিয়ে বন্ধ করা ও খোলা।
   - (b) RSA হলো **asymmetric** encryption: public key আর private key আলাদা। Digital signature-এও লাগে।
   - (d) Diffie-Hellman হলো **key exchange**: দুজনে খোলা network-এ কথা বলেই একটি গোপন key-তে একমত হওয়ার উপায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Hash | Digest | অবস্থা |
   |---|---|---|
   | MD5 | 128 bit | ভাঙা, collision পাওয়া গেছে |
   | SHA-1 | 160 bit | ভাঙা, collision পাওয়া গেছে |
   | SHA-256 | 256 bit | নিরাপদ |
   | SHA-512 | 512 bit | নিরাপদ |

   - SHA-256 হলো **SHA-2** পরিবারের সদস্য, NSA-র নকশা, 2001 সালে প্রকাশিত।
   - ব্যবহার: data বদলেছে কি না যাচাই (**integrity**), digital signature, Bitcoin।
   - Hash-এ key লাগে না, আর একে "decrypt" করা যায় না।

   </blockquote>
   </details>

4. **What of the following is a useful technique of Password security?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 526], [Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 817], [Senior Officer (IT) 2026 NPU PreliAna 518]*  
   (a) Storing passwords in a text file  
   (b) Encryption  
   (c) Salted Hash  
   (d) Plain text storage

   answer: c — Salted Hash  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Salted Hash।** এতে আসল password কোথাও জমা থাকে না, তাই database চুরি হলেও password সরাসরি ফাঁস হয় না।

   **আগে বেসিকটা বুঝি**

   "Salted Hash" কথাটিতে দুটি জিনিস আছে:

   - **Hash:** এমন একটি function-এর ফল, যা যেকোনো লেখাকে নির্দিষ্ট মাপের এলোমেলো লেখায় বদলে দেয়। এটি **one-way**: password থেকে hash বানানো সহজ, কিন্তু hash থেকে password ফেরানোর কোনো নিয়ম নেই।
   - **Salt:** প্রতিটি user-এর জন্য আলাদা একটি random লেখা। Hash করার আগে এটি password-এর সঙ্গে মেশানো হয়।

   তাহলে login কীভাবে হয়? আপনি password লিখলে system সেটিকে একই salt দিয়ে আবার hash করে, তারপর জমা থাকা hash-এর সঙ্গে মেলায়। মিললে ঢুকতে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![Rina ও Karim-এর একই password bank123, কিন্তু salt আলাদা বলে database-এ জমা hash আলাদা](images/computer-network-security-salted-hash-same-password-0046.svg)
   *ডান পাশের দুটি hash দেখুন: password একই, তবু মিল নেই।*

   - ধাপ ১: শুধু hash রাখলে `bank123` যাদের password, সবার hash একই হতো। Attacker আগে থেকে বানানো hash-এর তালিকা (**rainbow table**) মিলিয়ে অনেকের password একসঙ্গে বের করত।
   - ধাপ ২: Salt মেশালে প্রতিজনের hash আলাদা হয়, তাই ওই তৈরি তালিকা কাজে লাগে না।
   - ধাপ ৩: অপশনের মধ্যে এই সুরক্ষা দেয় শুধু **Salted Hash**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Text file যে খুলবে, সে-ই সব password পড়তে পারবে।
   - (b) Encryption **two-way**: key পেলে সব password আবার পড়া যায়। Password তো ফিরে পড়ার দরকারই নেই, তাই hash ভালো।
   - (d) Plain text মানে password যেমন আছে তেমনই রাখা। এটিই সবচেয়ে খারাপ উপায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Hashing = one-way, encryption = two-way (key লাগে), encoding = কোনো গোপনীয়তা নেই।
   - Salt গোপন রাখতে হয় না, hash-এর পাশেই থাকে। এর কাজ rainbow table ঠেকানো।
   - Password-এর জন্য ধীর hash ভালো: Argon2id, scrypt, bcrypt, PBKDF2।

   </blockquote>
   </details>

5. **What is the best method to protect passwords when storing them in a database?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 820]*  
   (a) Store passwords as plain text  
   (b) Store passwords using encryption only  
   (c) Store passwords using salted hashing  
   (d) Store passwords in a text file

   answer: c — Store passwords using salted hashing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Store passwords using salted hashing।** Database চুরি হতে পারে ধরে নিয়েই password রাখতে হয়, আর salted hash চুরি হলেও আসল password সরাসরি জানা যায় না।

   **আগে বেসিকটা বুঝি**

   ধরুন attacker পুরো `users` table নিয়ে গেছে। কোন উপায়ে রাখলে সে কী দেখবে?

   | কীভাবে রাখা | চোর যা পায় |
   |---|---|
   | Plain text | সরাসরি `bank123` |
   | Encryption | এলোমেলো লেখা, কিন্তু key পেলেই `bank123` |
   | শুধু hash | এলোমেলো লেখা, তবে একই password-এর hash একই |
   | Salt + hash | এলোমেলো লেখা, প্রতিজনের আলাদা |

   - **Hash** হলো one-way রূপান্তর। এটি থেকে password ফেরানোর কোনো key নেই।
   - **Salt** হলো প্রতি user-এর আলাদা random লেখা, যা hash করার আগে password-এ যোগ হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Login পরীক্ষা করতে আসল password জানার দরকার নেই। User যা লিখল, তার hash জমা hash-এর সঙ্গে মিললেই হয়।
   - ধাপ ২: তাই ফেরানো যায় এমন কিছু (plain text বা encryption) রাখার ঝুঁকি নেওয়া অর্থহীন।
   - ধাপ ৩: Salt থাকায় attacker-কে প্রতিটি password আলাদা করে অনুমান করতে হয়। তাই best method হলো **salted hashing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Plain text-এ database ফাঁস মানেই সব password ফাঁস।
   - (b) "encryption only" দেখতে নিরাপদ, কিন্তু একটি key চুরি হলে সব password একসঙ্গে খুলে যায়।
   - (d) Text file-ও আসলে plain text, শুধু জায়গা আলাদা।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Salt:** প্রতি user-এ আলাদা, hash-এর পাশে থাকে, গোপন নয়।
   - **Pepper:** বাড়তি একটি গোপন মান, যা database-এর বাইরে আলাদা করে রাখা হয়।
   - OWASP-এর প্রথম পছন্দ **Argon2id**, তারপর scrypt। পুরোনো system-এ bcrypt চলে।
   - MD5, SHA-1 বা সাধারণ SHA-256 খুব দ্রুত। দ্রুত hash মানে attacker-ও দ্রুত অনুমান করতে পারে, তাই password-এ এগুলো ভালো নয়।

   </blockquote>
   </details>

6. **** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 233]*  
   (b) Alice wants to send a message to Bob using asymmetric key cryptography.  
   (i) Which key is used for encryption?  
   (ii) Which key is used for decryption?

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (i) encrypt করতে Bob-এর public key, (ii) decrypt করতে Bob-এর private key।** Message শুধু Bob পড়বেন, তাই এমন key দিয়ে বন্ধ করতে হবে যা কেবল Bob খুলতে পারেন। (প্রশ্নটি অপশন ছাড়া ছাপা হয়েছে, তাই উত্তরটি সরাসরি লেখা হলো।)

   **আগে বেসিকটা বুঝি**

   **Encryption** মানে পড়ার মতো message-কে এলোমেলো লেখায় (**ciphertext**) বদলানো। **Decryption** মানে সেটিকে আগের রূপে ফেরানো।

   **Asymmetric key cryptography**-তে প্রত্যেক মানুষের এক **জোড়া** key থাকে:

   - **Public key:** সবাইকে দেওয়া হয়। যেন একটি খোলা তালা, যে কেউ টিপে বন্ধ করতে পারে।
   - **Private key:** শুধু মালিকের কাছে থাকে। যেন ওই তালার একমাত্র চাবি।

   জোড়ার একটি key দিয়ে যা বন্ধ হয়, তা খোলে অন্যটি দিয়ে।

   **এবার প্রশ্নটা সমাধান করি**

   ![Alice Bob-এর public key দিয়ে encrypt করেন, ciphertext যায়, Bob নিজের private key দিয়ে decrypt করেন](images/computer-network-security-alice-bob-public-key-0048.svg)
   *নিচের দুটি key দেখুন: দুটিই Bob-এর, Alice-এর কোনো key লাগেনি।*

   - ধাপ ১: Alice চান শুধু Bob পড়ুক। Bob-এর কাছে গোপন আছে তাঁর নিজের private key।
   - ধাপ ২: তাহলে message বন্ধ করতে হবে ওই private key-র জোড়া দিয়ে, মানে **Bob-এর public key** দিয়ে।
   - ধাপ ৩: Bob সেটি খোলেন **নিজের private key** দিয়ে। পথে কেউ ধরলেও পড়তে পারে না, এমনকি Alice-ও ciphertext আর খুলতে পারেন না।

   **বাকি অপশনগুলো কেন ভুল**

   এখানে অপশন নেই, তবে অন্য যে key-গুলো বেছে অনেকে ভুল করেন:

   - Alice-এর private key দিয়ে বন্ধ করলে সবাই Alice-এর public key দিয়ে খুলতে পারবে। এতে গোপনীয়তা হয় না, হয় **digital signature**।
   - Alice-এর public key দিয়ে বন্ধ করলে খুলতে Alice-এর private key লাগবে, যা Bob-এর কাছে নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | উদ্দেশ্য | পাঠানোর সময় | পাওয়ার পর |
   |---|---|---|
   | গোপন রাখা | receiver-এর public key | receiver-এর private key |
   | Digital signature | sender-এর private key | sender-এর public key |

   - $n$ জন user হলে asymmetric-এ মোট $2n$টি key, symmetric-এ প্রতি জোড়ার জন্য একটি করে মোট $n(n-1)/2$টি key লাগে।
   - Asymmetric: RSA, ECC, ElGamal। Symmetric: AES, DES, 3DES।

   </blockquote>
   </details>

7. **Which cryptographic algorithm is asymmetric?** *[NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [49th Special BCS NPU PreliAna 526], [49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 857]*  
   (a) DES  
   (b) AES  
   (c) Triple DES  
   (d) RSA

   answer: d — RSA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) RSA।** চারটির মধ্যে শুধু RSA-তে দুটি আলাদা key লাগে: একটি public, একটি private।

   **আগে বেসিকটা বুঝি**

   Cryptography মানে তথ্যকে এমনভাবে বদলানো, যাতে key ছাড়া কেউ পড়তে না পারে। কয়টি key লাগে, তা দিয়ে algorithm দুই রকম:

   - **Symmetric:** বন্ধ করা আর খোলা, দুই কাজে **একই** গোপন key। যেমন বাসার দরজার চাবি: যার কাছে চাবি, সে তালা দিতেও পারে, খুলতেও পারে।
   - **Asymmetric:** এক জোড়া key। **Public key** সবাই জানে, **private key** শুধু মালিকের কাছে।

   "Symmetric" মানে দুই পাশ সমান। এখানে দুই পাশের key সমান, তাই এই নাম।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: DES, AES আর Triple DES একই পরিবারের। নামের শেষের "ES" মানে Encryption Standard, আর তিনটিই একই গোপন key দিয়ে encrypt ও decrypt করে।
   - ধাপ ২: RSA নামটি এসেছে তিন আবিষ্কারকের নাম থেকে: **R**ivest, **S**hamir, **A**dleman (1977)। এতে public ও private key আলাদা।
   - ধাপ ৩: তাই asymmetric হলো **RSA**। এর নিরাপত্তার ভিত্তি: দুটি বড় prime গুণ করা সহজ, কিন্তু গুণফল থেকে prime দুটি বের করা খুব কঠিন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DES symmetric, 56-bit key। এখন আর নিরাপদ নয়।
   - (b) AES symmetric, 128, 192 বা 256-bit key। DES-এর জায়গায় এটি এসেছে।
   - (c) Triple DES একই data-তে DES তিনবার চালায়, তাই এটিও symmetric।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Symmetric | Asymmetric |
   |---|---|---|
   | Key | একটি, দুই পক্ষের জানা | জোড়া: public + private |
   | গতি | দ্রুত | ধীর |
   | কাজ | বড় data encrypt | key পৌঁছানো, digital signature |
   | উদাহরণ | DES, 3DES, AES, Blowfish, RC4 | RSA, ECC, ElGamal, DSA, Diffie-Hellman |

   - Symmetric-এর বড় সমস্যা **key distribution**: গোপন key-টি অন্যজনের কাছে নিরাপদে পৌঁছানো।

   </blockquote>
   </details>

8. **Digital Signature uses which algorithm?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xx (ET: DU)]*  
   (a) AES  
   (b) RSA  
   (c) DES  
   (d) Diffie-Hellman

   answer: b — RSA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) RSA।** Digital signature বানাতে এমন algorithm লাগে যাতে public ও private দুটি key থাকে এবং যা দিয়ে sign করা যায়। অপশনের মধ্যে সেটি RSA।

   **আগে বেসিকটা বুঝি**

   কাগজে সই করলে দুটি জিনিস বোঝা যায়: কে সই করেছেন, আর কোন কাগজে করেছেন। **Digital signature** একই কাজ করে computer-এর message-এ।

   - **Hash function:** message থেকে ছোট একটি "আঙুলের ছাপ" বানায়, যার নাম **digest**। Message-এর একটি অক্ষর বদলালেও digest বদলে যায়।
   - **Private key:** শুধু sender-এর কাছে থাকে। এটি দিয়ে সই হয়।
   - **Public key:** সবাই জানে। এটি দিয়ে সই যাচাই হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![Sender digest-কে নিজের private key দিয়ে signature বানান; receiver public key দিয়ে digest ফিরে পান ও নিজে বানানো digest-এর সঙ্গে মেলান](images/computer-network-security-sign-and-verify-0050.svg)
   *উপরের সারি sign করা, নিচের সারি verify করা। দুই সারিতে key দুটি আলাদা, কিন্তু মালিক একজনই।*

   - ধাপ ১: সই এমন হতে হবে, যা শুধু একজন করতে পারেন কিন্তু সবাই যাচাই করতে পারেন। এর জন্য key-র **জোড়া** দরকার।
   - ধাপ ২: AES ও DES-এ জোড়া নেই, একটিই key।
   - ধাপ ৩: RSA ও Diffie-Hellman দুটিই public-key পরিবারের, কিন্তু sign করতে পারে **RSA**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) AES symmetric। দুই পক্ষের key একই, তাই সই কে করেছেন তা প্রমাণ হয় না।
   - (c) DES-ও symmetric, একই সমস্যা। তার উপর এটি পুরোনো ও দুর্বল।
   - (d) Diffie-Hellman দিয়ে দুজন একটি গোপন key ঠিক করেন (key exchange)। এটি message sign করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Sign = **sender-এর private key**, verify = **sender-এর public key**।
   - Signature algorithm: RSA, DSA, ECDSA, EdDSA। NIST-এর নতুন standard FIPS 186-5-এ নতুন signature বানাতে DSA আর অনুমোদিত নয়।
   - Digital signature দেয় integrity, authentication ও non-repudiation। Message গোপন করে **না**।

   </blockquote>
   </details>

9. **Which algorithm does a digital signature use?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 886]*  
   (a) AES  
   (b) RSA  
   (c) DES  
   (d) Diffie-Hellman

   answer: b — RSA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) RSA।** Digital signature asymmetric algorithm দিয়ে তৈরি হয়, আর অপশনগুলোর মধ্যে RSA-ই sign করতে পারে।

   **আগে বেসিকটা বুঝি**

   **Digital signature** হলো message-এর সঙ্গে জুড়ে দেওয়া একটি প্রমাণ: এটি অমুক পাঠিয়েছেন এবং পথে কেউ বদলায়নি।

   এই প্রমাণ কাজ করে একটি সহজ শর্তে: **সই করার key শুধু একজনের কাছে, যাচাই করার key সবার কাছে।** তাই দেখতে হবে কোন algorithm-এ এমন দুটি আলাদা key আছে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি algorithm-কে দুটি প্রশ্ন করি:

   | Algorithm | দুটি আলাদা key? | Sign করা যায়? |
   |---|---|---|
   | AES | না, একটিই গোপন key | না |
   | **RSA** | **হ্যাঁ** | **হ্যাঁ** |
   | DES | না, একটিই গোপন key | না |
   | Diffie-Hellman | হ্যাঁ | না, শুধু key ঠিক করে |

   দুই ঘরেই "হ্যাঁ" শুধু RSA-র। RSA দিয়ে সই হয় এভাবে:

   - ধাপ ১: message hash করে ছোট **digest** বানানো হয়।
   - ধাপ ২: sender নিজের **private key** দিয়ে digest-এর উপর RSA-র হিসাব চালান। ফলটিই signature।
   - ধাপ ৩: receiver sender-এর **public key** দিয়ে digest ফিরে পান, আর নিজে message hash করে মেলান।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) AES-এ দুজনের কাছে একই key। সই যে-কেউ বানাতে পারতেন, তাই পরিচয় প্রমাণ হয় না।
   - (c) DES-এরও একই সমস্যা, আর 56-bit key এখন ভাঙা যায়।
   - (d) Diffie-Hellman দুজনকে একটি shared secret key বানাতে সাহায্য করে, সই বা যাচাই করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Signature = hash + private key-র কাজ। পুরো message নয়, ছোট digest sign হয় বলে কাজ দ্রুত হয়।
   - Signature-এর জন্য: RSA, ECDSA, EdDSA, আর পুরোনো DSA।
   - Public key-টি সত্যিই কার, তা জানায় **digital certificate**, যা দেয় CA (Certificate Authority)।
   - "Hash-এ SHA, sign-এ RSA" কথাটি একসঙ্গে মনে রাখুন।

   </blockquote>
   </details>

10. **Which algorithm is used in email security?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 888]*  
   (a) AES  
   (b) RSA  
   (c) SHA  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All of the above।** একটি email পুরো নিরাপদ করতে কয়েকটি আলাদা কাজ লাগে, আর AES, RSA ও SHA একেকটি কাজ করে।

   **আগে বেসিকটা বুঝি**

   সাধারণ email খোলা postcard-এর মতো, পথে কেউ পড়তে বা বদলাতে পারে। একে নিরাপদ করে **PGP** ও **S/MIME** নামের দুটি ব্যবস্থা। এরা নিজেরা নতুন algorithm নয়, তিন ধরনের algorithm মিলিয়ে ব্যবহার করে:

   - **AES (symmetric):** একটি key দিয়েই encrypt ও decrypt। দ্রুত, তাই বড় message-এর জন্য ভালো।
   - **RSA (asymmetric):** public ও private key-র জোড়া। ধীর, তাই ছোট জিনিসে ব্যবহার হয়।
   - **SHA (hash):** message থেকে ছোট digest বানায়। কিছু বদলালে ধরা পড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   ![একটি email-এ AES message গোপন করে, RSA session key পৌঁছে দেয়, SHA ও RSA মিলে signature বানায়](images/computer-network-security-email-aes-rsa-sha-0052.svg)
   *মাঝের তিনটি বাক্স দেখুন: তিনটি algorithm একই email-এ একসঙ্গে কাজ করছে।*

   - ধাপ ১: message-টি AES দিয়ে encrypt হয়। এর জন্য একবার ব্যবহারের একটি key বানানো হয়, নাম **session key**।
   - ধাপ ২: receiver ওই session key পাবেন কীভাবে? সেটি receiver-এর RSA public key দিয়ে encrypt করে সঙ্গে পাঠানো হয়।
   - ধাপ ৩: কে পাঠাল তা প্রমাণ করতে message-এর SHA digest sender-এর RSA private key দিয়ে sign হয়।
   - ধাপ ৪: তিনটিই লাগল, তাই উত্তর **All of the above**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শুধু AES message গোপন করে, কিন্তু key পৌঁছানো বা sender প্রমাণ করতে পারে না।
   - (b) শুধু RSA বড় message-এর জন্য খুব ধীর।
   - (c) শুধু SHA কিছু গোপন করে না, কেবল বদল ধরতে সাহায্য করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - PGP = Pretty Good Privacy, এর open standard হলো OpenPGP।
   - S/MIME = Secure/Multipurpose Internet Mail Extensions, X.509 certificate ব্যবহার করে।
   - PGP-তে **Radix-64** encrypted binary data-কে সাধারণ ASCII অক্ষরে বদলায় (3 byte থেকে 4 অক্ষর), যাতে email-এ যেতে পারে।
   - PGP ও S/MIME application layer-এর নিরাপত্তা।

   </blockquote>
   </details>

11. **Digital signature uses which algorithm for encryption?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 889]*  
   (a) Symmetric Key Algorithm  
   (b) Asymmetric Key Algorithm  
   (c) Hashing Algorithm only  
   (d) Stream Cipher

   answer: b — Asymmetric Key Algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Asymmetric Key Algorithm।** Digital signature-এ sign হয় private key দিয়ে আর যাচাই হয় public key দিয়ে। দুটি আলাদা key মানেই asymmetric।

   **আগে বেসিকটা বুঝি**

   অপশনে algorithm-এর ধরন জানতে চাওয়া হয়েছে, নাম নয়। ধরনগুলো এমন:

   - **Symmetric key:** encrypt ও decrypt, দুটিতেই একই গোপন key।
   - **Asymmetric key:** এক জোড়া key। Private key মালিকের কাছে, public key সবার কাছে।
   - **Hashing:** কোনো key নেই। Data থেকে ছোট একটি digest বানায়, যা থেকে ফেরা যায় না।
   - **Stream cipher:** symmetric-এরই একটি রূপ, যা data-কে একটু একটু করে (সাধারণত এক byte করে) encrypt করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Digital signature-এ দুটি কাজ হয়। প্রথমে message-এর **hash** নেওয়া হয়, তারপর সেই hash-কে key দিয়ে বদলানো হয়।
   - ধাপ ২: প্রশ্নে আছে "for **encryption**", মানে দ্বিতীয় কাজটি।
   - ধাপ ৩: ওই কাজে লাগে sender-এর private key, আর receiver যাচাই করেন sender-এর public key দিয়ে। এটি **Asymmetric Key Algorithm**।

   বইয়ে একে "private key দিয়ে hash encrypt করা" বলা হয়। আসলে উদ্দেশ্য গোপন করা নয়, কারণ public key দিয়ে যে কেউ যাচাই করতে পারে। উদ্দেশ্য হলো কে সই করেছেন তা প্রমাণ করা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Symmetric-এ দুজনের key একই, তাই দুজনের যে কেউ সই বানাতে পারেন। কে বানালেন, প্রমাণ থাকে না।
   - (c) "Hashing Algorithm **only**" কথার only-টাই ভুল। Hash লাগে, কিন্তু hash যে কেউ বানাতে পারে, তাই private key-ও লাগে।
   - (d) Stream cipher symmetric, তাই (a)-এর সমস্যাই এখানে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Signature: sender-এর private key দিয়ে sign, sender-এর public key দিয়ে verify।
   - গোপনীয়তা: receiver-এর public key দিয়ে encrypt, receiver-এর private key দিয়ে decrypt। উল্টো দিক।
   - Signature algorithm-এর নাম: RSA, DSA, ECDSA।

   </blockquote>
   </details>

12. **In cryptography, RSA is-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 52 (ET: N/A)]*  
   (ক) Symmetric key based  
   (খ) Block-chain based  
   (গ) Asymmetric key based  
   (ঘ) None

   answer: গ — Asymmetric key based  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) Asymmetric key based।** RSA-তে encrypt করার key আর decrypt করার key আলাদা, তাই এটি asymmetric।

   **আগে বেসিকটা বুঝি**

   - **Symmetric key:** বন্ধ করা ও খোলা, দুটিই এক key দিয়ে।
   - **Asymmetric key:** দুটি key। একটি **public** (সবাই জানে), অন্যটি **private** (শুধু মালিক জানেন)।

   RSA প্রকাশ করেন Rivest, Shamir ও Adleman, 1977 সালে। তাঁদের নামের প্রথম অক্ষরেই RSA।

   **এবার প্রশ্নটা সমাধান করি**

   ছোট সংখ্যা দিয়ে RSA-র key বানিয়ে দেখি, তাহলে "দুটি key" কথাটি চোখে দেখা যাবে:

   - ধাপ ১: দুটি prime নিই: p = 3, q = 11। তাহলে n = 3 × 11 = 33।
   - ধাপ ২: φ(n) = (p−1)(q−1) = 2 × 10 = 20।
   - ধাপ ৩: e = 3 নিই, যার সঙ্গে 20-এর কোনো সাধারণ উৎপাদক নেই। **Public key = (33, 3)**।
   - ধাপ ৪: এমন d চাই, যাতে e × d-কে 20 দিয়ে ভাগ করলে 1 থাকে। 3 × 7 = 21, তাই d = 7। **Private key = (33, 7)**।
   - ধাপ ৫: message 4 পাঠাই: 4³ = 64, 64 mod 33 = **31**। এটি ciphertext।
   - ধাপ ৬: খোলার সময় 31⁷ mod 33 = **4**। আসল message ফিরে এল।

   বন্ধ হলো 3 দিয়ে, খুলল 7 দিয়ে। Key দুটি আলাদা, তাই RSA **asymmetric key based**। আসল RSA-তে n খুব বড় (কমপক্ষে 2048 bit), তাই n থেকে p ও q বের করা প্রায় অসম্ভব।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Symmetric key based হলো DES, AES, যেগুলোতে একটিই key।
   - (খ) Blockchain হলো hash দিয়ে জোড়া লাগানো block-এর তালিকা। RSA তার অনেক আগের জিনিস, blockchain-এর উপর দাঁড়ানো নয়।
   - (ঘ) (গ) সঠিক, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - n = p × q, φ(n) = (p−1)(q−1), e × d mod φ(n) = 1।
   - Encrypt: C = Mᵉ mod n। Decrypt: M = Cᵈ mod n।
   - নিরাপত্তার ভিত্তি: বড় সংখ্যাকে prime-এ ভাঙা (factoring) কঠিন।
   - RSA দিয়ে encryption ও digital signature, দুটিই করা যায়।

   </blockquote>
   </details>

13. **Which one is an encryption function?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 57 (ET: N/A)]*  
   (ক) c=E(M,K)  
   (খ) N=D(e,K)  
   (গ) e=E(M)  
   (ঘ) None

   answer: ক — c=E(M,K)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) c=E(M,K)।** Encryption function একটি message আর একটি key নেয়, তারপর ciphertext বের করে দেয়। এই লেখাটি ঠিক সেটিই বলে।

   **আগে বেসিকটা বুঝি**

   অঙ্কের `f(x)`-এর মতো এখানেও function মানে: কিছু ঢোকে, কিছু বের হয়। অক্ষরগুলোর মানে:

   | অক্ষর | পুরো নাম | মানে |
   |---|---|---|
   | M | Message (plaintext) | আসল, পড়ার মতো লেখা |
   | K | Key | গোপন মান, যা বদলানোর ধরন ঠিক করে |
   | E | Encrypt | এলোমেলো করার function |
   | D | Decrypt | আগের রূপে ফেরানোর function |
   | C | Ciphertext | এলোমেলো, পড়া যায় না এমন লেখা |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Encryption-এর কাজ: M-কে C বানানো। তাই function-এর নাম E, আর ফল C।
   - ধাপ ২: কাজটি করতে M-এর সঙ্গে K-ও দিতে হয়। তাই bracket-এ থাকবে M ও K।
   - ধাপ ৩: লিখলে দাঁড়ায় **C = E(M, K)**, মানে "M-কে K দিয়ে encrypt করলে C পাই"।

   খুব সহজ একটি উদাহরণ: প্রতিটি অক্ষর K ঘর এগিয়ে দিন। M = `CAT`, K = 3 হলে C = `FDW`। K না জানলে কত ঘর পেছাতে হবে, জানা যায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) N=D(e,K)-তে আছে D, মানে decryption। এতে ciphertext ঢোকে, message বের হয়।
   - (গ) e=E(M)-তে কোনো key নেই। Key ছাড়া যে method জানে, সে-ই উল্টে ফেলতে পারে, তাই গোপনীয়তা থাকে না।
   - (ঘ) (ক) ঠিক, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Encryption: C = E(M, K)। Decryption: M = D(C, K)। অনেক বইয়ে key আগে লেখা হয়: E(K, M)। মানে একই।
   - Symmetric-এ দুই জায়গায় একই K। Asymmetric-এ E-তে receiver-এর public key, D-তে receiver-এর private key।
   - Hash: h = H(M)। এতে key নেই, আর উল্টো দিকে ফেরা যায় না।
   - **Kerckhoffs's principle:** algorithm সবাই জানলেও ক্ষতি নেই, গোপন রাখতে হবে শুধু key।

   </blockquote>
   </details>

14. **“Concurrent two-factor identity verification” is a biometric identification system that would requires ________.** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 CMPCT 125 (ET: N/A)]*  
   a. finger print and national identity  
   b. facial identity and finger print  
   c. eye sightedness and blood sample  
   d. facial identity and facial motion

   answer: d — facial identity and facial motion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. facial identity and facial motion.** Concurrent Two-Factor Identity Verification (C2FIV), developed at Brigham Young University (BYU), checks a person's face and a personal facial movement at the same time.

   Normal face recognition checks one factor: *who* the face belongs to. A printed photo, a video, or a face seen while the person is asleep could sometimes fool it. C2FIV adds a second factor: a secret *facial action* chosen by the user, such as a blink, a smile, raising the eyebrows, or mouthing a word. At sign-up, the user records a 1–2 second video of that action. At login, the user repeats it. A neural network studies the facial features and the motion *concurrently* (together, in the same video), so access is granted only when both the right face and the right movement appear. This makes the verification intentional and hard to spoof.

   **Why the other options are wrong:**
   - a. Fingerprint and national ID are two separate checks, not a concurrent face-based system.
   - b. Facial identity and fingerprint need two different sensors and are taken separately.
   - c. Eye sight and blood samples are medical tests, not this verification method.

   **Remember for the exam:**
   - Authentication factors: something you **know** (password, PIN), something you **have** (card, OTP token), something you **are** (biometrics).
   - Biometric types: physiological (fingerprint, face, iris, retina, palm vein) and behavioural (voice, signature, typing rhythm, gait).
   - *Liveness detection* checks that a real, live person is present, not a photo or mask.
   - Iris and retina scans are among the most accurate biometrics.

   </blockquote>
   </details>

15. **In an asymmetric key encryption process, the key used to encrypt the data is known as a-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 116 (ET: N/A)]*  
   a) Private key  
   b) Encryption key  
   c) Public key  
   d) Modulation key

   answer: c — Public key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Public key.** In asymmetric encryption the sender encrypts with the receiver's public key, and only the receiver's private key can decrypt it.

   *Asymmetric* (public-key) cryptography gives every user two linked keys. The **public key** is published freely, like a padlock that anyone can snap shut. The **private key** is kept secret, like the only key that opens that padlock. If Ali wants to send secret data to Bina, he encrypts it with Bina's public key. Now even Ali cannot decrypt it — only Bina's private key can. This solves the biggest problem of symmetric cryptography: two people no longer need to share a secret key beforehand.

   ![Public key encryption: plaintext goes into the encryption algorithm with the public key, becomes ciphertext, then the decryption algorithm with the private key gives back the plaintext](images/computer-network-security-public-key-encryption.jpg)
   *Figure: Public key encryption — many people can hold the public key, only one holds the private key. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - a) The private key decrypts data (or signs); it is never used by others to encrypt data for you.
   - b) "Encryption key" is a generic phrase, not the specific name of the key in an asymmetric system.
   - d) "Modulation key" is not a cryptography term; modulation is about carrying signals over a medium.

   **Remember for the exam:**
   - Confidentiality: encrypt with **receiver's public** key → decrypt with **receiver's private** key.
   - Digital signature: sign with **sender's private** key → verify with **sender's public** key.
   - Examples: RSA, ECC, ElGamal.
   - Public keys are bound to identities by digital certificates from a Certificate Authority (CA) — this is PKI.

   </blockquote>
   </details>

16. **Which one of the following is false with respect to cryptography?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 108 (ET: N/A)], [Senior Officer (IT) 2021 NPU PreliAna 478], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 926]*  
   (a) A symmetric key system uses only the private key  
   (b) An asymmetric key system makes use of the both the public key and the private key  
   (c) An Asymmetric key system is used as a Public Key Infrastructure, or PKI for sho  
   (d) None of the above statements is false

   answer: d — None of the above statements is false  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) None of the above statements is false।** প্রশ্নটি ভুল statement খুঁজতে বলেছে, কিন্তু (a), (b), (c) তিনটিই সত্য হিসেবে ধরা হয়।

   **আগে বেসিকটা বুঝি**

   - **Symmetric key system:** দুই পক্ষের কাছে একটিই গোপন key, তা দিয়েই encrypt ও decrypt।
   - **Asymmetric key system:** এক জোড়া key, একটি public আর একটি private।
   - **PKI (Public Key Infrastructure):** কোন public key কার, তা নিশ্চিত করার পুরো ব্যবস্থা। এতে থাকে **CA** (Certificate Authority), তাদের দেওয়া digital certificate, আর নিয়মকানুন।

   একটি শব্দে গোলমাল হয়: **private key**। অনেক বইয়ে symmetric-এর গোপন key-কেও "private key" বলা হয়, আর symmetric cryptography-কে "private-key cryptography"। এটি asymmetric জোড়ার private key নয়, শুধু "গোপন key" অর্থে বলা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: (a) symmetric শুধু private key ব্যবহার করে। "Private" মানে এখানে দুজনের গোপন key ধরলে **সত্য**।
   - ধাপ ২: (b) asymmetric public ও private দুটিই ব্যবহার করে। **সত্য**।
   - ধাপ ৩: (c) asymmetric system-এর উপর PKI দাঁড়িয়ে আছে। **সত্য**।
   - ধাপ ৪: কোনোটিই ভুল নয়, তাই উত্তর (d)।

   প্রশ্নে "both the both" আর "PKI for sho" ছাপার ভুল। দ্বিতীয়টি হবে "PKI for short"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) অনেকে "private key" দেখে asymmetric ভেবে এটিকে মিথ্যা ধরেন। ভাষাটা ঢিলেঢালা, কিন্তু বইয়ের প্রচলিত অর্থে সত্য।
   - (b) এটি asymmetric-এর সংজ্ঞাই।
   - (c) PKI asymmetric key ছাড়া চলে না, কারণ certificate-এ public key-ই থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Symmetric | Asymmetric |
   |---|---|---|
   | অন্য নাম | secret-key, private-key, shared-key | public-key |
   | Key | 1টি | 1 জোড়া |
   | উদাহরণ | DES, AES, Blowfish | RSA, ECC, DSA |

   - "Which is **false**" প্রশ্নে প্রতিটি অপশনের পাশে সত্য বা মিথ্যা লিখে এগোন।
   - PKI-র certificate-এর standard হলো **X.509**।

   </blockquote>
   </details>

17. **In the ____ protocol, the symmetric key is K= G^{xy} \pmod N, where G and N are public numbers.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 930]*  
   (a) Needham-Schroeder  
   (b) Otway-Rees  
   (c) Diffie-Hellman  
   (d) Kerberos

   answer: c — Diffie-Hellman  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Diffie-Hellman।** এই protocol-এ দুজন সবার সামনে কিছু সংখ্যা আদান-প্রদান করেও একই গোপন key $K = G^{xy} \bmod N$ বানিয়ে ফেলেন।

   **আগে বেসিকটা বুঝি**

   Symmetric encryption-এ দুজনের একই গোপন key লাগে। কিন্তু network-এ তো অন্যরা শুনছে, key পাঠাবেন কীভাবে? এই সমস্যার সমাধান দেয় **Diffie-Hellman key exchange** (1976): key পাঠানোই হয় না, দুজন নিজের জায়গায় বসে একই key হিসাব করেন।

   সূত্রের অক্ষরগুলো:

   - **N:** একটি বড় prime সংখ্যা। **G:** একটি ভিত্তি সংখ্যা। দুটিই public, সবাই জানে।
   - **x:** Alice-এর গোপন সংখ্যা। **y:** Bob-এর গোপন সংখ্যা।
   - **mod N:** N দিয়ে ভাগ করলে যা বাকি থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   ছোট সংখ্যা নিয়ে দেখি: N = 23, G = 5, x = 4, y = 3।

   ![N=23, G=5 দিয়ে Alice R1=4 ও Bob R2=10 পাঠান, দুজনই K=18 পান](images/computer-network-security-diffie-hellman-23-5-0059.svg)
   *নিচের সবুজ দুটি ঘর দেখুন: হিসাব আলাদা, কিন্তু K একই।*

   - ধাপ ১: Alice পাঠান 5⁴ mod 23 = 625 mod 23 = 4।
   - ধাপ ২: Bob পাঠান 5³ mod 23 = 125 mod 23 = 10।
   - ধাপ ৩: Alice, Bob-এর 10 নিয়ে করেন 10⁴ mod 23 = **18**।
   - ধাপ ৪: Bob, Alice-এর 4 নিয়ে করেন 4³ mod 23 = 64 mod 23 = **18**।

   কেন মিলল? Alice করেছেন $(G^y)^x$, Bob করেছেন $(G^x)^y$। দুটিই $G^{xy}$। প্রশ্নের সূত্রটি ঠিক এটাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Needham-Schroeder-এ একটি বিশ্বস্ত তৃতীয় পক্ষ (**KDC**, Key Distribution Center) key দেয়।
   - (b) Otway-Rees-ও বিশ্বস্ত server-এর কাছ থেকে session key নেয়।
   - (d) Kerberos, Needham-Schroeder-এর ধারণায় তৈরি, **ticket** দিয়ে পরিচয় যাচাই করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - সূত্রে $G^{xy} \bmod N$ দেখলেই Diffie-Hellman।
   - নিরাপত্তার ভিত্তি **discrete logarithm problem**: $G^x \bmod N$ থেকে x বের করা খুব কঠিন।
   - এটি শুধু key বানায়। Data encrypt বা sign করে না।
   - দুর্বলতা: কে কথা বলছে তা যাচাই করে না, তাই **man-in-the-middle** attack হতে পারে।

   </blockquote>
   </details>

18. **Which of the following statements is false with respect to SSL?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 101 (ET: N/A)], [Senior Officer (IT) 2021 NPU PreliAna 479], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 927]*  
   (a) Secure Sockets Layer (SSL) is a security protocol that provides privacy, authentication, and integrity to Internet communications  
   (b) SSL evolved into Transport Layer Security (TLS)  
   (c) SSL's final version was SSL 4.0  
   (d) None of the above statements is false

   answer: c — SSL's final version was SSL 4.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SSL's final version was SSL 4.0।** কথাটি মিথ্যা, আর প্রশ্নে মিথ্যাটিই চাওয়া হয়েছে। SSL-এর শেষ version ছিল 3.0; SSL 4.0 কখনো আসেনি।

   **আগে বেসিকটা বুঝি**

   **SSL (Secure Sockets Layer)** হলো browser আর server-এর মাঝে data নিরাপদে নেওয়ার protocol। বানিয়েছিল Netscape। এটি তিনটি জিনিস দেয়:

   - **Privacy:** data encrypted, তাই পথে কেউ পড়তে পারে না।
   - **Authentication:** certificate দেখে বোঝা যায় server আসল।
   - **Integrity:** পথে data বদলালে ধরা পড়ে।

   **TLS (Transport Layer Security)** হলো SSL-এরই পরের রূপ, নতুন নামে।

   **এবার প্রশ্নটা সমাধান করি**

   সময়ের ক্রমটি দেখুন:

   | Version | বছর | অবস্থা |
   |---|---|---|
   | SSL 1.0 | প্রকাশই হয়নি | গুরুতর ত্রুটি ছিল |
   | SSL 2.0 | 1995 | বাতিল |
   | **SSL 3.0** | **1996** | **শেষ SSL**, 2015-তে বাতিল |
   | TLS 1.0 | 1999 | বাতিল |
   | TLS 1.1 | 2006 | বাতিল |
   | TLS 1.2 | 2008 | চলছে |
   | TLS 1.3 | 2018 | সবচেয়ে নতুন |

   - ধাপ ১: SSL 3.0-এর পরের version-এর নাম হওয়ার কথা ছিল SSL 4.0।
   - ধাপ ২: কিন্তু তখন নাম বদলে সেটি হলো **TLS 1.0**।
   - ধাপ ৩: তাই "final version was SSL 4.0" মিথ্যা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) সত্য। Privacy, authentication ও integrity, তিনটিই SSL-এর কাজ।
   - (b) সত্য। SSL থেকেই TLS এসেছে।
   - (d) বলছে কোনোটি মিথ্যা নয়, অথচ (c) মিথ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   - SSL 3.0 শেষ, তারপর TLS 1.0।
   - আজ আমরা "SSL certificate" বলি, কিন্তু আসলে চলে TLS।
   - HTTPS = HTTP + TLS, port **443**।
   - SSL 3.0 ব্যবহার করতে নিষেধ করা হয়েছে RFC 7568-এ (2015)।

   </blockquote>
   </details>

19. **Laili digitally signs a message and sends it to Mojnu. Verification of the signature by Mojnu requires-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 82 (ET: N/A)]*  
   a. Laili's public key  
   b. Mojnu's public key  
   c. Mojnu's private key  
   d. Laili's private key

   answer: a — Laili's public key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Laili's public key.** Laili signs with her own private key, so Mojnu verifies the signature with Laili's public key.

   A *digital signature* works like this. Laili hashes her message to get a short *digest*, then encrypts that digest with **her private key**; the result is the signature. She sends the message and the signature to Mojnu. Mojnu decrypts the signature with **Laili's public key**, which gives back the digest. He then hashes the received message himself and compares the two digests. If they match, he knows two things: the message was not changed, and it really came from Laili, because only her private key could produce a signature that her public key opens.

   **Why the other options are wrong:**
   - b. Mojnu's public key is used by others to send *secret* messages to Mojnu; it has nothing to do with Laili's signature.
   - c. Mojnu's private key decrypts messages sent to him, but it cannot open a signature made with Laili's key.
   - d. Laili's private key is secret; Mojnu never has it. Laili uses it to sign, not Mojnu to verify.

   **Remember for the exam:**

   | Goal | Sender uses | Receiver uses |
   |---|---|---|
   | Signature (authentication) | sender's **private** key | sender's **public** key |
   | Confidentiality (secrecy) | receiver's **public** key | receiver's **private** key |
   | Both together | sign with sender's private, then encrypt with receiver's public | decrypt with receiver's private, verify with sender's public |

   - Digital signature gives integrity, authentication and non-repudiation.

   </blockquote>
   </details>

20. **Which of the followings is not a data encryption algorithm?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 965]*  
   a) MD5  
   b) SHA1  
   c) RSA  
   d) AES

   answer: a — MD5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) MD5.** MD5 is a hash function, not an encryption algorithm: it produces a fixed 128-bit digest and there is no key to decrypt it back.

   *Encryption* is two-way: plaintext is turned into ciphertext with a key, and the right key turns it back. A *hash function* is one-way: it squeezes any input into a fixed-size fingerprint (digest) and there is no "decrypt" step. MD5 (Message Digest 5, by Ron Rivest, 1991) is a hash function. It is used for checksums to see whether a file was changed, but it is now broken for security use because *collisions* (two different inputs with the same hash) can be found easily.

   Note: SHA1 (option b) is **also** a hash function, not an encryption algorithm, so strictly both a) and b) fit. MD5 is the expected answer because it is the classic textbook example of "hash, not encryption".

   **Why the other options are wrong:**
   - b) SHA1 — also a hash, as noted above (the option set is loose).
   - c) RSA — an asymmetric encryption algorithm (public/private keys).
   - d) AES — a symmetric encryption algorithm (one shared key).

   **Remember for the exam:**

   | Algorithm | Type | Output / key |
   |---|---|---|
   | MD5 | hash | 128-bit digest |
   | SHA-1 | hash | 160-bit digest |
   | SHA-256 | hash | 256-bit digest |
   | DES | symmetric cipher | 56-bit key |
   | AES | symmetric cipher | 128/192/256-bit key |
   | RSA | asymmetric cipher | 2048+ bit key |

   </blockquote>
   </details>

21. **In a Vigenere cipher, plaintext is *mypassword* and key is *stream*. What is the cipher text?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 966]*  
   a) d q edrdnfgf  
   b) e r g e s e o h i h  
   c) pm g pkpizoz  
   d) f s h f t f p i j i

   answer: b — e r g e s e o h i h  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) e r g e s e o h i h.** Adding each plaintext letter to the matching key letter (mod 26) gives the ciphertext *ergeseohih*.

   The *Vigenère cipher* is a polyalphabetic substitution cipher. Letters are numbered a = 0, b = 1, …, z = 25. The key is repeated until it is as long as the plaintext, and then:

   $C_i = (P_i + K_i) \bmod 26$

   Plaintext *mypassword* has 10 letters, so the key *stream* is repeated: **s t r e a m s t r e**.

   | Plain | m | y | p | a | s | s | w | o | r | d |
   |---|---|---|---|---|---|---|---|---|---|---|
   | P value | 12 | 24 | 15 | 0 | 18 | 18 | 22 | 14 | 17 | 3 |
   | Key | s | t | r | e | a | m | s | t | r | e |
   | K value | 18 | 19 | 17 | 4 | 0 | 12 | 18 | 19 | 17 | 4 |
   | P + K | 30 | 43 | 32 | 4 | 18 | 30 | 40 | 33 | 34 | 7 |
   | mod 26 | 4 | 17 | 6 | 4 | 18 | 4 | 14 | 7 | 8 | 7 |
   | Cipher | e | r | g | e | s | e | o | h | i | h |

   Ciphertext = **ergeseohih**, which matches option b).

   **Why the other options are wrong:**
   - a), c) and d) do not match the letter-by-letter sums above. For example, the first letter must be m + s = 12 + 18 = 30 → 4 = e, which only option b) starts with.

   **Remember for the exam:**
   - Decryption: $P_i = (C_i - K_i) \bmod 26$.
   - Caesar cipher = Vigenère with a one-letter key (fixed shift; Caesar used shift 3).
   - Vigenère is *polyalphabetic* (the shift changes letter by letter); Caesar is *monoalphabetic*.
   - If the key is random and as long as the message, and used once, it becomes a *one-time pad* (unbreakable).

   </blockquote>
   </details>

22. **Digital signature is a cryptographic method that ensures-** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 966]*  
   a) Data confidentiality, integrity, availability  
   b) Data integrity, authentication, non-repudiation  
   c) Data privacy, integrity, accessibility  
   d) Data privacy, integrity, approachability

   answer: b — Data integrity, authentication, non-repudiation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) Data integrity, authentication, non-repudiation.** A digital signature proves the message was not changed, proves who sent it, and stops the sender from denying it later.

   A *digital signature* is made by hashing the message and encrypting the hash with the sender's private key. The receiver checks it with the sender's public key. This gives three security services:
   - **Integrity** — if even one bit of the message changes, the hash will not match, so tampering is detected.
   - **Authentication** — only the owner of the private key could have made the signature, so the sender's identity is confirmed.
   - **Non-repudiation** — the sender cannot later say "I never sent this", because nobody else has their private key.

   A signature does **not** hide the message. The message itself is still readable unless it is also encrypted separately.

   **Why the other options are wrong:**
   - a) Confidentiality and availability are not given by a signature; confidentiality needs encryption, and availability needs backups and protection against DoS.
   - c) Privacy (secrecy) and accessibility are not signature services.
   - d) "Approachability" is not a security term at all.

   **Remember for the exam:**
   - CIA triad = Confidentiality, Integrity, Availability (the three main goals of security).
   - Confidentiality → encryption; Integrity → hash / MAC / signature; Availability → redundancy, anti-DoS.
   - A MAC (Message Authentication Code) gives integrity and authentication but **not** non-repudiation, because both sides share the key.
   - Signature algorithms: RSA, DSA, ECDSA.

   </blockquote>
   </details>

23. **Which of the following is the role of Certification Authority (CA) in electronic commerce using public key encryption?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1003]*  
   a) To manage a private key shared among the parties to the transaction.  
   b) To manage digital signatures of the parties to the transaction  
   c) To manage the passwords of the parties to the transaction  
   d) To issue a digital certificate for the public key of the parties to the transaction

   answer: d — To issue a digital certificate for the public key of the parties to the transaction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) To issue a digital certificate for the public key of the parties to the transaction.** A Certificate Authority (CA) is a trusted third party that confirms who owns a public key and signs a certificate that says so.

   In e-commerce, a buyer's browser receives the shop's public key. But how does the browser know that the key really belongs to that shop and not to an attacker? A *Certificate Authority* solves this. The CA first checks the identity of the shop. Then it issues a *digital certificate* — a document containing the shop's name, its public key, validity dates and a serial number — and signs it with the CA's own private key. Browsers already trust well-known CAs, so they can verify the CA's signature and trust the public key inside the certificate.

   **Why the other options are wrong:**
   - a) A shared private key belongs to symmetric cryptography; a CA does not manage shared secret keys.
   - b) Each party creates its own digital signature with its own private key; the CA does not manage these signatures.
   - c) Passwords are managed by each website or system, not by a CA.

   **Remember for the exam:**
   - Certificate standard: **X.509**.
   - PKI (Public Key Infrastructure) = CA + RA (Registration Authority, checks identity) + certificates + CRL/OCSP (revocation checking).
   - CRL = Certificate Revocation List; OCSP = Online Certificate Status Protocol.
   - Examples of CAs: DigiCert, Let's Encrypt, GlobalSign. In Bangladesh, the Controller of Certifying Authorities (CCA) licenses CAs.
   - HTTPS websites show their CA-signed certificate to the browser during the TLS handshake.

   </blockquote>
   </details>

24. **What is/are the main operation of SSL/TLS?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1004]*  
   a) Encrypt packet in Data Link Layer  
   b) Check error in Network Layer  
   c) Ensure data security in Transport Layer  
   d) All of above

   answer: c — Ensure data security in Transport Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Ensure data security in Transport Layer.** SSL/TLS runs on top of TCP and secures the data of each connection with encryption, authentication and integrity checks.

   *SSL* (Secure Sockets Layer) and its successor *TLS* (Transport Layer Security) sit between the application (such as HTTP or SMTP) and TCP. That is why they are usually described as "transport layer security". Before any data is sent, a *handshake* lets the client and server agree on algorithms, check the server's certificate, and create shared session keys. After that, the *record protocol* splits the application data into blocks, adds a MAC (Message Authentication Code) for integrity, and encrypts it. So SSL/TLS gives confidentiality, authentication and integrity to the data of a TCP connection.

   **Why the other options are wrong:**
   - a) Encrypting frames at the Data Link layer is done by protocols such as WPA2/WPA3 on Wi-Fi or MACsec, not SSL/TLS.
   - b) Error checking at the Network layer is done by the IP header checksum; SSL/TLS does not do network-layer error checks.
   - d) "All of above" is wrong because (a) and (b) are not SSL/TLS jobs.

   **Remember for the exam:**
   - SSL/TLS sub-protocols: Handshake, Change Cipher Spec, Alert, Record.
   - HTTPS = HTTP + TLS on port 443; SMTPS 465; IMAPS 993; POP3S 995.
   - Security protocol by layer: IPsec → Network layer; SSL/TLS → Transport layer; PGP, S/MIME → Application layer (e-mail); WPA2 → Data link layer.
   - Current version: TLS 1.3 (2018).

   </blockquote>
   </details>

25. **The transformation of a message into an encoded from is known as ________** *[Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)]*  
   A) Memories  
   B) Encoding  
   C) Decoding  
   D) None of them

   answer: B — Encoding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Encoding.** Encoding is the process of changing a message into a coded form (a special format) so that it can be stored or sent easily.

   **Why it is right:** A computer cannot send the letter "A" as a letter. It first turns it into a code, for example the ASCII number 65, and then into bits. This step is called *encoding*. The receiver does the reverse step, called *decoding*, to get the original message back. Encoding uses a public, well-known scheme (ASCII, Unicode, Base64, Morse code). It is **not** meant to hide the message; anyone who knows the scheme can decode it.

   **Why the other options are wrong:**
   - **Memories** – this is storage, not a transformation of a message.
   - **Decoding** – this is the opposite step: coded form back to the original message.
   - **None of them** – wrong, because Encoding fits exactly.

   **Remember for the exam:**

   | Term | What it does | Needs a secret key? | Reversible? |
   |---|---|---|---|
   | Encoding | Message → coded form (ASCII, Base64) | No | Yes, by anyone |
   | Decoding | Coded form → original message | No | – |
   | Encryption | Plaintext → ciphertext to hide it | Yes | Yes, only with the key |
   | Decryption | Ciphertext → plaintext | Yes | – |
   | Hashing | Data → fixed-size digest (MD5, SHA) | No | No (one-way) |

   - Encoding is for **usability**, encryption is for **secrecy**, hashing is for **integrity**.

   </blockquote>
   </details>

26. **What is the advantage of a digital signature?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Confidentiality  
   B. Availability  
   C. Anonymity  
   D. Non-repudiation

   answer: D — Non-repudiation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Non-repudiation.** A digital signature is made with the signer's private key, which only the signer has. So the signer cannot later deny ("repudiate") that they signed the message.

   A digital signature works in two steps. The sender first runs the message through a **hash function** (such as SHA-256) to get a short fixed-size "fingerprint" called a *message digest*. Then the sender encrypts that digest with their **private key**. The result is the signature. The receiver decrypts the signature with the sender's **public key** and hashes the received message again. If the two digests match, the receiver knows:
   - **Authentication** – the message really came from the owner of that private key.
   - **Integrity** – the message was not changed on the way (any change would change the hash).
   - **Non-repudiation** – the sender cannot deny it later, because nobody else could have produced that signature.

   Think of it as signing a cheque with a unique pen that only you own: anyone can check the signature, but only you could have made it.

   Important trap: a digital signature does **not** give confidentiality. The message itself is usually sent in plain form; only the hash is encrypted. To keep the message secret, you must also encrypt it with the *receiver's* public key (or a session key).

   **Why the other options are wrong:**
   - **A) Confidentiality** – keeping data secret. It comes from encryption, not from signing. A signed message can still be read by anyone.
   - **B) Availability** – keeping systems and data accessible. It comes from redundancy, backups and DDoS protection, not from signatures.
   - **C) Anonymity** – hiding who you are. A digital signature does the opposite: it proves exactly who signed.

   **Remember for the exam**

   | Goal | Encrypt with | Decrypt with |
   |---|---|---|
   | Confidentiality (secret message) | Receiver's public key | Receiver's private key |
   | Digital signature (prove sender) | Sender's private key | Sender's public key |

   | Tool | Confidentiality | Integrity | Authentication | Non-repudiation |
   |---|---|---|---|---|
   | Symmetric encryption (AES) | Yes | No | No | No |
   | Hash (SHA-256) | No | Yes | No | No |
   | MAC / HMAC (shared key) | No | Yes | Yes | **No** (both sides share the key) |
   | Digital signature | No | Yes | Yes | **Yes** |

   - Signature algorithms: **RSA**, **DSA** (Digital Signature Algorithm), **ECDSA** (elliptic curve), **EdDSA/Ed25519**. Standard: **DSS** (Digital Signature Standard, FIPS 186).
   - A **digital certificate** (X.509) binds a public key to a person or website and is signed by a **CA** (Certificate Authority). The system of CAs and keys is called **PKI** (Public Key Infrastructure).
   - In Bangladesh, digital signatures are legally valid under the **ICT Act 2006**; the **Controller of Certifying Authorities (CCA)** licenses CAs.
   - Hash functions: MD5 (128-bit, broken), SHA-1 (160-bit, broken), SHA-256 (256-bit, safe).

   </blockquote>
   </details>

## Security Principles (CIA Triad) (20)

1. **Which mechanism determines what an authenticated user is allowed to do?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Authentication  
   B) Authorization  
   C) Accounting  
   D) Auditing

   answer: B — Authorization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Authorization.** Authorization decides what an already authenticated user is allowed to do – which files, pages or actions they can use.

   **Why it is right:** Access control follows a fixed order, often called **AAA**:
   - **Authentication** – "Who are you?" The system checks your identity (password, OTP, fingerprint).
   - **Authorization** – "What may you do?" After your identity is known, the system checks your role or permissions and allows or blocks each action.
   - **Accounting** – "What did you do?" The system records your activity (login time, data used, commands run).

   Example: in a bank app, authentication lets you log in; authorization decides whether you can only view your balance or also transfer money.

   **Why the other options are wrong:**
   - **A) Authentication** – only proves identity; it does not decide permissions.
   - **C) Accounting** – tracks and logs usage after access; it does not grant or deny.
   - **D) Auditing** – reviewing logs and records later to check rules were followed.

   **Remember for the exam:**
   - Order: **Identification → Authentication → Authorization → Accounting**.
   - Authorization models: **RBAC** (role-based), **ABAC** (attribute-based), **ACL** (access control list), **DAC** (owner decides), **MAC** (system labels like Secret/Top Secret).
   - AAA protocols: **RADIUS** (UDP, encrypts only the password) and **TACACS+** (TCP 49, encrypts the whole body, separates the three A's).
   - HTTP **401** = not authenticated; **403** = authenticated but not authorized.

   </blockquote>
   </details>

2. **What does the CIA Triad stand for in cybersecurity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Control, Intelligence, Authentication  
   B) Confidentiality, Integrity, Availability  
   C) Cryptography, Inspection, Authorization  
   D) Compliance, Identity, Auditing

   answer: B — Confidentiality, Integrity, Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Confidentiality, Integrity, Availability.** The CIA Triad is the basic model of information security; every security control tries to protect one or more of these three goals.

   **Why it is right:**
   - **Confidentiality** – only authorized people can see the data. Threat: data leaks, eavesdropping. Controls: encryption (AES, RSA), access control, VPN.
   - **Integrity** – data stays accurate and is not changed without permission. Threat: tampering, malware. Controls: hashing (SHA), digital signatures, checksums.
   - **Availability** – systems and data are ready when authorized users need them. Threat: DoS/DDoS attacks, hardware failure. Controls: backups, redundancy (RAID, failover), regular patching.

   ![CIA Triad triangle with Confidentiality, Integrity and Availability](images/computer-network-security-cia-triad.webp)
   *Figure: The CIA Triad. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **A, C, D** – they mix in real security words (authentication, authorization, cryptography, auditing), but these are *tools* or *processes*, not the three core goals of the triad.

   **Remember for the exam:**

   | Attack | Goal it breaks |
   |---|---|
   | Sniffing / eavesdropping | Confidentiality |
   | Man-in-the-middle modification | Integrity |
   | DoS / DDoS | Availability |
   | Ransomware | Availability (and often Confidentiality) |

   - The opposite model is **DAD**: Disclosure, Alteration, Destruction.
   - Extra goals often added: **Authentication** and **Non-repudiation** (sender cannot deny sending – given by digital signatures).

   </blockquote>
   </details>

3. **A logged-in user with a "viewer" role receives HTTP 403 on an admin page. Which concept denied access?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 774]*  
   (a) Authentication  
   (b) Encryption  
   (c) Hashing  
   (d) Authorization

   answer: d — Authorization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Authorization।** User-এর পরিচয় ঠিক আছে, কিন্তু "viewer" role-এর admin page দেখার অনুমতি নেই। অনুমতির পরীক্ষাই authorization।

   **আগে বেসিকটা বুঝি**

   - **Logged-in:** user নাম ও password দিয়ে পরিচয় প্রমাণ করে ফেলেছেন। এই ধাপের নাম **authentication**।
   - **Role:** user-এর ভূমিকা। `viewer` শুধু দেখতে পারেন, `admin` সব কিছু সামলাতে পারেন।
   - **HTTP status code:** server উত্তরের সঙ্গে একটি সংখ্যা পাঠায়, যা বলে কাজের কী হলো। **403 Forbidden** মানে "বুঝেছি আপনি কী চান, কিন্তু দেব না।"

   **এবার প্রশ্নটা সমাধান করি**

   ![Viewer authentication পাস করেন, authorization-এ আটকে 403 পান; authentication-এ ব্যর্থ হলে 401 পেতেন](images/computer-network-security-viewer-403-flow-0071.svg)
   *User-কে বাম থেকে ডানে অনুসরণ করুন: প্রথম ধাপ পার হন, দ্বিতীয় ধাপে আটকে যান।*

   - ধাপ ১: User logged-in, তাই authentication সফল।
   - ধাপ ২: Server দেখে admin page-এর জন্য কোন role লাগে: `admin`।
   - ধাপ ৩: User-এর role `viewer`। মিলল না, তাই **403**।
   - ধাপ ৪: অনুমতি না থাকায় আটকেছে, অর্থাৎ **Authorization**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Authentication আগেই হয়ে গেছে। সেখানে সমস্যা হলে code হতো 401।
   - (b) Encryption data-কে পড়ার অযোগ্য করে, কে কোন page দেখবে তা ঠিক করে না।
   - (c) Hashing data থেকে one-way ছাপ বানায়। Page আটকানোর সঙ্গে সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - **401** = আপনি কে জানি না, login করুন। **403** = আপনাকে চিনি, কিন্তু অনুমতি নেই। **404** = জিনিসটি পাওয়া যায়নি।
   - 403 পেলে আবার login করে লাভ নেই, অনুমতি লাগবে। 401-এ ঠিকমতো login করলে কাজ হয়।
   - Role দিয়ে অনুমতি দেওয়ার নাম **RBAC** (Role-Based Access Control)।
   - 401-এর নাম "Unauthorized" হলেও সমস্যাটি আসলে authentication-এর। এটি বড় ফাঁদ।

   </blockquote>
   </details>

4. **What is the principle of least privilege?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 788]*  
   (a) Every user receives administrator access  
   (b) All services must run as root  
   (c) Users and processes receive only the permissions necessary for their tasks  
   (d) Passwords should never expire

   answer: c — Users and processes receive only the permissions necessary for their tasks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Users and processes receive only the permissions necessary for their tasks।** যার কাজের জন্য যতটুকু অনুমতি দরকার, ঠিক ততটুকুই দেওয়া হলো least privilege।

   **আগে বেসিকটা বুঝি**

   - **Privilege** মানে কোনো কাজ করার অনুমতি, যেমন file পড়া, বদলানো বা software বসানো।
   - **Least** মানে সবচেয়ে কম।
   - **Process** মানে চলতে থাকা program। Program-ও অনুমতি নিয়ে চলে, তাই নিয়মটি মানুষ ও program দুটির জন্যই।

   দুটি মিলিয়ে: কাজ চালানোর মতো সবচেয়ে কম অনুমতি। হোটেলের card-এর মতো, অতিথির card শুধু নিজের ঘর খোলে।

   **এবার প্রশ্নটা সমাধান করি**

   কেন কম অনুমতি ভালো, একটি ঘটনা দিয়ে দেখি। ধরুন bank-এর একজন cashier-এর password চুরি হলো:

   - ধাপ ১: Cashier-এর account-এ **administrator** অনুমতি থাকলে চোর পুরো system দখল করতে পারে।
   - ধাপ ২: শুধু লেনদেন লেখার অনুমতি থাকলে চোরও ওইটুকুর বাইরে যেতে পারে না।
   - ধাপ ৩: একইভাবে web server যদি সীমিত user হিসেবে চলে, তাতে ত্রুটি থাকলেও পুরো computer হাতছাড়া হয় না।
   - ধাপ ৪: ক্ষতি ছোট রাখার এই নিয়মটিই (c)-তে লেখা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) সবাইকে administrator বানানো নিয়মটির ঠিক উল্টো।
   - (b) `root` হলো Linux-এর সর্বক্ষমতার user। সব service root হিসেবে চালালে একটির ত্রুটিতেই সব শেষ।
   - (d) Password-এর মেয়াদ password policy-র বিষয়, অনুমতির পরিমাণের নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Need to know:** কাজের জন্য যে তথ্য দরকার, শুধু সেটুকু দেখানো।
   - **Separation of duties:** গুরুত্বপূর্ণ কাজ একাধিক জনে ভাগ করা, যাতে একা কেউ জালিয়াতি করতে না পারে।
   - **Privilege creep:** পদ বদলের সঙ্গে পুরোনো অনুমতি জমে যাওয়া। সমাধান নিয়মিত review।
   - Administrator-ও দৈনন্দিন কাজে সাধারণ account ব্যবহার করবেন।

   </blockquote>
   </details>

5. **Which of the following is the most secure practice for protecting a computer system?** *[NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 804], [Officer (IT) 2026 NPU PreliAna 526]*  
   (a) Share passwords with colleagues.  
   (b) Disable antivirus software.  
   (c) Regularly update the operating system.  
   (d) Use the same password for every account.

   answer: c — Regularly update the operating system.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Regularly update the operating system।** Update জানা নিরাপত্তার ফাঁকগুলো বন্ধ করে, তাই সেই ফাঁক দিয়ে আর ঢোকা যায় না।

   **আগে বেসিকটা বুঝি**

   - **Operating system (OS):** computer চালানোর মূল software, যেমন Windows বা Linux।
   - **Vulnerability:** software-এর এমন ত্রুটি, যা দিয়ে attacker ঢুকতে পারে। যেন জানালার ভাঙা ছিটকিনি।
   - **Patch বা update:** কোম্পানির পাঠানো মেরামত, যা ত্রুটিটি সারায়।

   মজার ব্যাপার হলো, patch বের হলে attacker-রাও জেনে যায় ফাঁকটি কোথায় ছিল। যারা update করেনি, তারাই তখন সহজ শিকার।

   **এবার প্রশ্নটা সমাধান করি**

   বাস্তব ঘটনা, **WannaCry** ransomware (ransomware = file আটকে টাকা চাওয়া malware):

   - ধাপ ১: 2017 সালের মার্চে Microsoft ত্রুটিটির patch (MS17-010) দেয়।
   - ধাপ ২: মে মাসে WannaCry ওই ত্রুটি দিয়েই ছড়ায়।
   - ধাপ ৩: যেসব computer-এ update বসানো ছিল, সেগুলো এই পথে আক্রান্ত হয়নি।

   তাই চারটির মধ্যে নিরাপদ অভ্যাস হলো **নিয়মিত OS update**। বাকি তিনটি নিরাপত্তা কমায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Password ভাগ করলে কে কী করল বোঝা যায় না, আর ফাঁসের ঝুঁকি বাড়ে।
   - (b) Antivirus বন্ধ করলে malware ধরার একটি স্তরই চলে যায়।
   - (d) সব জায়গায় এক password হলে একটি site থেকে ফাঁস হওয়া password দিয়ে বাকি সব account খোলা যায়। এই আক্রমণের নাম **credential stuffing**।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Patch management:** update খোঁজা, পরীক্ষা করা ও বসানোর নিয়মিত ব্যবস্থা।
   - **Zero-day:** এমন ত্রুটি, যার patch এখনো বের হয়নি।
   - ভালো অভ্যাস: update, antivirus, firewall, আলাদা শক্ত password, 2FA, নিয়মিত backup।
   - Update নিন শুধু কোম্পানির নিজের site বা OS-এর update ব্যবস্থা থেকে, email-এর link থেকে নয়।

   </blockquote>
   </details>

6. **Which of the following is the best practice before installing new software on a bank computer?** *[NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 805], [Officer (IT) 2026 NPU PreliAna 526]*  
   (a) Disable the firewall permanently.  
   (b) Verify that the software is from a trusted source.  
   (c) Turn off the antivirus permanently.  
   (d) Remove all existing software.

   answer: b — Verify that the software is from a trusted source.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Verify that the software is from a trusted source।** অচেনা জায়গার software-এর ভেতরে malware লুকানো থাকতে পারে, তাই বসানোর আগে উৎস যাচাই করতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Malware:** ক্ষতি করার জন্য বানানো software।
   - **Trojan:** এক ধরনের malware, যা দরকারি program সেজে আসে। User নিজেই বিশ্বাস করে সেটি চালান।
   - **Trusted source:** যেখান থেকে নিলে বোঝা যায় software আসল, যেমন নির্মাতার নিজের website বা bank-এর IT বিভাগের অনুমোদিত তালিকা।

   রাস্তায় পাওয়া ওষুধ যেমন খাওয়া যায় না, অচেনা site-এর software-ও তেমন বসানো যায় না।

   **এবার প্রশ্নটা সমাধান করি**

   "Trusted source" কীভাবে যাচাই করবেন:

   - ধাপ ১: নির্মাতার নিজের site বা অনুমোদিত তালিকা থেকে নিন। Crack করা copy বা অচেনা USB থেকে নয়।
   - ধাপ ২: Installer-এর **digital signature** দেখুন। এতে জানা যায় কে বানিয়েছেন এবং পরে বদলানো হয়েছে কি না।
   - ধাপ ৩: নির্মাতা file-এর **hash** (যেমন SHA-256) দিলে নিজের file-এর hash মিলিয়ে নিন। না মিললে file বদলেছে।
   - ধাপ ৪: Bank-এর computer-এ IT বিভাগের অনুমতি নিন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Firewall network-এর অবাঞ্ছিত যোগাযোগ আটকায়। স্থায়ীভাবে বন্ধ করলে computer খোলা পড়ে থাকে।
   - (c) Installer-এ malware থাকলে antivirus-ই তা ধরত। ঠিক দরকারের সময় সেটি বন্ধ করা উল্টো কাজ।
   - (d) আগের সব software মুছলে কাজ বন্ধ হবে, নিরাপত্তা বাড়বে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Virus** অন্য file-এ লেগে ছড়ায়। **Worm** network দিয়ে নিজে নিজে ছড়ায়। **Trojan** আসল software সেজে আসে, নিজে ছড়ায় না।
   - **Application allowlisting (whitelisting):** শুধু অনুমোদিত program চলতে দেওয়া।
   - **Code signing:** software-এ নির্মাতার digital signature।
   - অপশনে "permanently disable" দেখলে সাধারণত সেটি ভুল অপশন।

   </blockquote>
   </details>

7. **Which of the following best describes the CIA Triad in information security?** *[Officer (IT) 2026 NPU PreliAna 526], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 809]*  
   (a) Confidentiality, Integrity, Availability  
   (b) Confidentiality, Internet, Authentication  
   (c) Communication, Integrity, Access  
   (d) Cryptography, Identification, Authorization

   answer: a — Confidentiality, Integrity, Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Confidentiality, Integrity, Availability।** এই তিনটিই information security-র মূল লক্ষ্য, আর এদের প্রথম অক্ষর মিলে CIA।

   **আগে বেসিকটা বুঝি**

   Information security মানে তথ্য ও system-কে রক্ষা করা। কিন্তু কিসের হাত থেকে? তিন ধরনের ক্ষতি হতে পারে, আর CIA-র প্রতিটি অক্ষর একটি করে ক্ষতি ঠেকায়:

   | ক্ষতি | উদাহরণ | কোন লক্ষ্য ঠেকায় |
   |---|---|---|
   | ফাঁস হওয়া | কেউ পরীক্ষার প্রশ্ন আগেই দেখে ফেলল | **C**onfidentiality |
   | বদলে যাওয়া | কেউ আপনার নম্বর 80 থেকে 30 করে দিল | **I**ntegrity |
   | না পাওয়া | ফল প্রকাশের দিন website খুলছে না | **A**vailability |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: C-তে দরকার "গোপন রাখা", ইংরেজিতে Confidentiality। এতে (c) ও (d) বাদ, কারণ সেখানে C মানে Communication আর Cryptography।
   - ধাপ ২: I-তে দরকার "অক্ষত থাকা", মানে Integrity। এতে (b) বাদ, সেখানে আছে Internet।
   - ধাপ ৩: A-তে দরকার "পাওয়া যাওয়া", মানে Availability। তিনটিই মেলে **(a)**-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Internet একটি network, কোনো লক্ষ্য নয়। Authentication পরিচয় যাচাইয়ের উপায়।
   - (c) শুধু মাঝের Integrity ঠিক। Communication ও Access লক্ষ্য নয়।
   - (d) Cryptography, Identification, Authorization হলো হাতিয়ার ও প্রক্রিয়া। এগুলো লক্ষ্যে পৌঁছাতে সাহায্য করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Encryption রক্ষা করে confidentiality।
   - Hash ও digital signature integrity-র ভাঙন ধরে।
   - Backup, RAID, বাড়তি server রক্ষা করে availability।
   - **Non-repudiation** ও authentication প্রায়ই বাড়তি লক্ষ্য হিসেবে যোগ হয়, কিন্তু triad-এর তিনটির মধ্যে নেই।

   </blockquote>
   </details>

8. **Which of the following is an example of "something you are" in authentication?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 809]*  
   (a) Password  
   (b) Smart Card  
   (c) Fingerprint  
   (d) PIN

   answer: c — Fingerprint  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Fingerprint।** "Something you are" মানে আপনার নিজের শরীরের বৈশিষ্ট্য, আর আঙুলের ছাপ আপনার শরীরেরই অংশ।

   **আগে বেসিকটা বুঝি**

   **Authentication** মানে প্রমাণ করা যে আপনি সত্যিই আপনি। প্রমাণ তিন ধরনের হতে পারে, এগুলোকে বলে **factor**:

   - **Something you know:** যা আপনার **মনে** আছে।
   - **Something you have:** যা আপনার **হাতে বা পকেটে** আছে।
   - **Something you are:** যা আপনার **শরীর বা আচরণে** আছে। একে **biometric** বলে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশন নিয়ে নিজেকে জিজ্ঞেস করুন, এটি কোথায় থাকে?

   | অপশন | কোথায় থাকে | Factor |
   |---|---|---|
   | Password | মনে | know |
   | Smart Card | পকেটে | have |
   | **Fingerprint** | **শরীরে** | **are** |
   | PIN | মনে | know |

   - ধাপ ১: শরীরের জিনিস একটিই: fingerprint।
   - ধাপ ২: তাই উত্তর (c)। এটি ভুলে যাওয়া যায় না, কাউকে ধারও দেওয়া যায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Password মনে রাখতে হয়, তাই "know"।
   - (b) Smart card হারাতে বা চুরি হতে পারে, কারণ এটি "have"।
   - (d) PIN ছোট সংখ্যার password, এটিও "know"।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Are" factor-এর অন্য নাম **inherence**। উদাহরণ: fingerprint, face, iris, voice।
   - **2FA**-তে দুটি **আলাদা ধরনের** factor লাগে। ATM-এ card (have) + PIN (know) = 2FA। Password + PIN দুটিই know, তাই 2FA নয়।
   - **FAR** (False Acceptance Rate): ভুল মানুষকে ঢুকতে দেওয়ার হার। **FRR** (False Rejection Rate): সঠিক মানুষকে ফিরিয়ে দেওয়ার হার।
   - কোথায় আছেন (location) এখন অনেক সময় বাড়তি factor হিসেবে দেখা হয়।

   </blockquote>
   </details>

9. **What are the physical security measures in a data center to prevent data hacking?** *[Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 818]*  
   (a) Encryption and Firewall  
   (b) Data backup and RAID configuration  
   (c) Antivirus and Password policy  
   (d) Fingerprint-based access control and CCTV surveillance

   answer: d — Fingerprint-based access control and CCTV surveillance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Fingerprint-based access control and CCTV surveillance।** প্রশ্নে চাওয়া হয়েছে **physical** ব্যবস্থা, মানে যা মানুষকে ঘরে ঢোকা থেকে আটকায় বা নজরে রাখে।

   **আগে বেসিকটা বুঝি**

   **Data center** হলো সেই ভবন বা ঘর, যেখানে প্রতিষ্ঠানের server রাখা হয়। একে রক্ষার ব্যবস্থা তিন ধরনের:

   - **Physical control:** ভবন, দরজা ও যন্ত্র রক্ষা করে। চোখে দেখা ও ছোঁয়া যায়।
   - **Technical (logical) control:** software বা যন্ত্রের ভেতরের ব্যবস্থা, যেমন encryption, firewall।
   - **Administrative control:** নিয়মকানুন ও প্রশিক্ষণ।

   Hacking বলতে আমরা network দিয়ে ঢোকা ভাবি। কিন্তু কেউ হেঁটে server room-এ ঢুকে disk খুলে নিলে firewall কিছুই করতে পারবে না। তাই physical নিরাপত্তাও দরকার।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল শব্দ "physical"। তাই এমন অপশন চাই যার দুটি অংশই ভবনের নিরাপত্তা।
   - ধাপ ২: **Fingerprint access control** দরজায় বসে, শুধু অনুমোদিত কর্মী ঢুকতে পারেন।
   - ধাপ ৩: **CCTV** কে ঢুকল, কী করল তা দেখে ও record রাখে।
   - ধাপ ৪: দুটিই physical, তাই (d)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Encryption ও firewall data আর network রক্ষা করে। এগুলো technical।
   - (b) Backup ও RAID (একাধিক disk-এ data রাখা) data হারানো ঠেকায়, মানুষের ঢোকা ঠেকায় না।
   - (c) Antivirus technical, আর password policy administrative।

   **পরীক্ষার জন্য মনে রাখুন**

   - আরও physical control: গার্ড, তালা, বেড়া, badge reader, তালা দেওয়া server rack।
   - **Tailgating:** অনুমোদিত কারও পেছন পেছন দরজা দিয়ে ঢুকে পড়া। ঠেকায় **mantrap**: পরপর দুটি দরজা, একটি বন্ধ না হলে অন্যটি খোলে না।
   - কাজ অনুযায়ী ভাগ: **preventive** (আটকায়, যেমন তালা), **detective** (ধরে, যেমন CCTV), **corrective** (সারায়, যেমন backup থেকে ফেরানো)।

   </blockquote>
   </details>

10. **What is Two-Factor Authentication?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 517], [Senior Officer (IT) 2026 NPU PreliAna 526], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) A security process that requires two different methods of verification  
   (b) A method of creating two user accounts  
   (c) A technique used to store two copies of data  
   (d) A process of using two passwords only

   answer: a — A security process that requires two different methods of verification  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) A security process that requires two different methods of verification।** পরিচয় প্রমাণ করতে দুটি **আলাদা ধরনের** প্রমাণ দিতে হলে সেটি Two-Factor Authentication।

   **আগে বেসিকটা বুঝি**

   - **Authentication:** আপনি যিনি বলছেন, সত্যিই তিনি কি না, তার যাচাই।
   - **Factor:** প্রমাণের ধরন। প্রধান তিনটি: যা **জানেন** (password, PIN), যা **আছে** (phone, card), যা **আপনি নিজে** (fingerprint, face)।
   - **Two-Factor (2FA):** এই তিন ধরন থেকে দুটি আলাদা ধরন।

   **এবার প্রশ্নটা সমাধান করি**

   একটি account-এ login করার কথা ভাবুন:

   - ধাপ ১: আপনি password দিলেন। এটি "যা জানেন"।
   - ধাপ ২: Phone-এ একটি একবার-ব্যবহারের code (**OTP**, One-Time Password) এল, সেটিও দিলেন। এটি প্রমাণ করে phone-টি আপনার কাছে, মানে "যা আছে"।
   - ধাপ ৩: চোর password জানলেও phone তার হাতে নেই, তাই আটকে যায়।

   দুটি আলাদা পদ্ধতিতে যাচাই হলো, ঠিক (a)-র কথা।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) দুটি user account খোলা আর পরিচয় দুভাবে যাচাই করা এক কথা নয়।
   - (c) Data-র দুটি copy রাখা হলো backup বা mirroring (যেমন RAID 1)।
   - (d) এটিই বড় ফাঁদ। দুটি password-ই "যা জানেন", অর্থাৎ একই ধরনের factor দুবার। তাই 2FA হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | উদাহরণ | 2FA? |
   |---|---|
   | ATM card + PIN | হ্যাঁ (have + know) |
   | Password + phone-এর OTP | হ্যাঁ (know + have) |
   | Fingerprint + PIN | হ্যাঁ (are + know) |
   | Password + নিরাপত্তা প্রশ্নের উত্তর | না (know + know) |

   - **MFA** (Multi-Factor Authentication) = দুই বা তার বেশি factor। 2FA তারই একটি রূপ।
   - SMS-এর OTP তুলনায় দুর্বল, কারণ **SIM swap** করে কেউ আপনার নম্বর দখল করতে পারে।

   </blockquote>
   </details>

11. **In the CIA Triad, what does "A" stand for?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 823]*  
   (a) Authentication  
   (b) Availability  
   (c) Authorization  
   (d) Access Control

   answer: b — Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Availability।** CIA Triad-এর A মানে Availability: দরকারের সময় system ও data হাতের কাছে পাওয়া।

   **আগে বেসিকটা বুঝি**

   **CIA Triad** হলো information security-র তিন লক্ষ্য:

   - **C**onfidentiality: data গোপন থাকে।
   - **I**ntegrity: data ঠিক থাকে, কেউ বদলায় না।
   - **A**vailability: data ও service দরকারের সময় পাওয়া যায়।

   Availability কেন নিরাপত্তার অংশ? ভাবুন, টাকা এমন সিন্দুকে রাখলেন যা আর খোলে না। টাকা গোপন, টাকা অক্ষতও, কিন্তু কোনো কাজে লাগছে না।

   **এবার প্রশ্নটা সমাধান করি**

   চারটি অপশনই A দিয়ে শুরু, তাই অক্ষর দেখে চেনা যাবে না। মানে দেখতে হবে:

   - ধাপ ১: Triad-এ থাকে **লক্ষ্য**, মানে কী অর্জন করতে চাই।
   - ধাপ ২: Authentication, authorization, access control হলো **উপায়**, মানে কীভাবে অর্জন করি।
   - ধাপ ৩: "সব সময় পাওয়া যাওয়া" একটি লক্ষ্য। তাই **Availability**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Authentication: আপনি কে, তার যাচাই।
   - (c) Authorization: যাচাইয়ের পর আপনি কী কী করতে পারবেন।
   - (d) Access Control: এই দুটি মিলিয়ে ঢোকা নিয়ন্ত্রণের ব্যবস্থা। এটি মূলত confidentiality ও integrity রক্ষা করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Availability ভাঙে **DoS/DDoS** attack-এ (অনেক request পাঠিয়ে server অচল করা), বিদ্যুৎ গেলে, hardware নষ্ট হলে।
   - রক্ষার উপায়: backup, RAID, বাড়তি server, load balancer, UPS।
   - **AAA** আলাদা জিনিস: Authentication, Authorization, Accounting। CIA-র A-র সঙ্গে গুলাবেন না।
   - Availability মাপা হয় uptime দিয়ে। "Five nines" মানে 99.999% সময় চালু, বছরে বন্ধ মোটে 5 মিনিটের মতো (525600 মিনিটের 0.001% = প্রায় 5.26 মিনিট)।

   </blockquote>
   </details>

12. **Which of the following is an Administrative Control?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 526], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 864]*  
   (a) Security Guards  
   (b) User Training Program  
   (c) Smart Cards  
   (d) Encryption

   answer: b — User Training Program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) User Training Program।** প্রশিক্ষণ মানুষের আচরণ ঠিক করার ব্যবস্থাপনার কাজ, তাই এটি administrative control।

   **আগে বেসিকটা বুঝি**

   **Security control** মানে তথ্য রক্ষার জন্য নেওয়া যেকোনো ব্যবস্থা। ব্যবস্থাটি **কী দিয়ে** কাজ করে, তা দেখে তিন ভাগ:

   | ধরন | কী দিয়ে কাজ করে | উদাহরণ |
   |---|---|---|
   | **Administrative** | নিয়ম, পরিকল্পনা, প্রশিক্ষণ | security policy, background check, user training |
   | **Physical** | ভবন ও দৃশ্যমান বাধা | গার্ড, তালা, বেড়া, CCTV |
   | **Technical (logical)** | software ও hardware | encryption, firewall, antivirus |

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে জিজ্ঞেস করুন: এটি নিয়ম বা শিক্ষা, দৃশ্যমান পাহারা, নাকি প্রযুক্তি?

   - ধাপ ১: গার্ড গেটে দাঁড়ান: physical।
   - ধাপ ২: Encryption software-এর কাজ: technical।
   - ধাপ ৩: Smart card-এর ভেতরের chip পরিচয় যাচাই করে: সাধারণত technical। দরজা খোলায় ব্যবহার হলে physical-এ-ও ধরা হয়।
   - ধাপ ৪: User training-এ কর্মীরা শেখেন, যেমন সন্দেহজনক email-এ click না করা। কোনো তালা বা software নেই, আছে শিক্ষা। এটি **administrative**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Security Guards physical। তাঁরা মানুষ বলে অনেকে administrative ভাবেন, কিন্তু কাজ হলো জায়গা পাহারা।
   - (c) Smart Cards একটি প্রযুক্তি, নিয়ম বা প্রশিক্ষণ নয়।
   - (d) Encryption পুরোপুরি technical।

   **পরীক্ষার জন্য মনে রাখুন**

   - Administrative চেনার শব্দ: **policy, procedure, training, background check**।
   - Technical control-এর অন্য নাম **logical control**।
   - একই control-কে কাজ দিয়েও ভাগ করা যায়: **preventive** (firewall), **detective** (CCTV, IDS), **corrective** (backup থেকে ফেরানো)। এটি আলাদা প্রশ্ন, আলাদা উত্তর।

   </blockquote>
   </details>

13. **Which concept ensures that a sender cannot deny having sent a message?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 863]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Non-repudiation  
   (d) Availability

   answer: c — Non-repudiation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Non-repudiation।** শব্দটির মানেই "অস্বীকার করতে না পারা", আর প্রশ্নে ঠিক সেটিই বলা হয়েছে।

   **আগে বেসিকটা বুঝি**

   - **Repudiate** = অস্বীকার করা।
   - **Non** = না।
   - **Non-repudiation** = অস্বীকার করার সুযোগ না থাকা, কারণ হাতে প্রমাণ আছে।

   Courier-এর কথা ভাবুন। Parcel নেওয়ার সময় আপনি সই করেন। পরে "পাইনি" বললে courier সেই সই দেখাবে।

   **এবার প্রশ্নটা সমাধান করি**

   Message-এর বেলায় এই প্রমাণ দেয় **digital signature**:

   - ধাপ ১: Sender নিজের **private key** দিয়ে message sign করেন। এই key শুধু তাঁর কাছে।
   - ধাপ ২: যে কেউ তাঁর **public key** দিয়ে সইটি মেলাতে পারেন।
   - ধাপ ৩: মিলে গেলে প্রমাণ হয় ওই private key দিয়েই সই হয়েছে। Sender আর বলতে পারেন না "আমি পাঠাইনি"।

   এটিই **non-repudiation**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Confidentiality বলে কে পড়তে পারবে, কে পাঠিয়েছে তা নয়।
   - (b) Integrity বলে message বদলেছে কি না। Message অক্ষত থাকলেও sender অস্বীকার করতে পারেন।
   - (d) Availability বলে দরকারের সময় system চলছে কি না।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রশ্নের সূত্র | উত্তর |
   |---|---|
   | "cannot deny" | Non-repudiation |
   | "not altered / modified" | Integrity |
   | "only authorized can read" | Confidentiality |
   | "accessible when needed" | Availability |
   | "prove identity" | Authentication |

   - Non-repudiation দেয় digital signature। **MAC** দেয় না, কারণ সেখানে sender ও receiver-এর key একই, দুজনের যে কেউ সেটি বানাতে পারেন।

   </blockquote>
   </details>

14. **Which of the following statements best describes how the principle would be broken if a computer was no longer accessible?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 896], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 502 (ET: ANZA)]*  
   (a) Availability  
   (b) Access control  
   (c) Confidentiality  
   (d) All of the above

   answer: a — Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Availability।** Computer-এ আর ঢোকা যাচ্ছে না, মানে দরকারের সময় সেটি পাওয়া যাচ্ছে না। এতে availability ভাঙে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের "the principle" বলতে information security-র মূল নীতিগুলো বোঝানো হয়েছে, যাদের একসঙ্গে **CIA triad** বলে:

   - **Confidentiality:** অনুমতি ছাড়া কেউ data দেখতে পারবে না।
   - **Integrity:** অনুমতি ছাড়া কেউ data বদলাতে পারবে না।
   - **Availability:** যাঁর অনুমতি আছে, তিনি দরকারের সময় system ব্যবহার করতে পারবেন।

   "No longer accessible" মানে আর ব্যবহার করা যাচ্ছে না।

   **এবার প্রশ্নটা সমাধান করি**

   Computer-টি বন্ধ হয়ে গেছে ধরে তিনটি নীতি পরীক্ষা করি:

   - ধাপ ১: কোনো গোপন তথ্য বাইরে গেছে? না। Confidentiality ঠিক আছে।
   - ধাপ ২: কোনো data বদলেছে? না। Integrity ঠিক আছে।
   - ধাপ ৩: ব্যবহার করা যাচ্ছে? না। ভেঙেছে **Availability**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Access control ঠিক করে কে কী ব্যবহার করতে পারবে। এটি একটি ব্যবস্থা। "accessible" শব্দের সঙ্গে মিল দেখে অনেকে এটি বেছে নেন।
   - (c) Confidentiality ভাঙে তথ্য ফাঁস হলে, computer বন্ধ হলে নয়।
   - (d) শুধু একটি নীতি ভেঙেছে, তাই "All" নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ঘটনা | যা ভাঙে |
   |---|---|
   | Server বন্ধ, DoS attack, বিদ্যুৎ নেই | Availability |
   | Password বা data ফাঁস, আড়ি পাতা | Confidentiality |
   | Data বদলে দেওয়া | Integrity |
   | Ransomware file আটকে দিল | Availability (data চুরি হলে confidentiality-ও) |

   - Availability বাঁচায় backup, বাড়তি server, UPS ও DoS ঠেকানোর ব্যবস্থা।

   </blockquote>
   </details>

15. **ACL (Access Control List) এর দুটি প্রধান ধরন হল?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)]*  
   A) Standard and Extended  
   B) Standard and Specialized  
   C) Extended and Specialized  
   D) Standard and IEEE

   answer: A — Standard and Extended  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Standard and Extended.** The two main kinds of ACL on routers are *standard* ACLs and *extended* ACLs.

   An **ACL (Access Control List)** is a list of rules on a router or firewall. Each rule says *permit* or *deny* for certain packets. The router checks the rules from top to bottom and acts on the first match. At the end of every ACL there is a hidden "deny all" rule.

   - A **standard ACL** looks only at the **source IP address** of a packet. It cannot tell web traffic from email traffic coming from the same host. Because it is so coarse, it is placed **close to the destination**.
   - An **extended ACL** can look at the **source IP, destination IP, protocol (TCP, UDP, ICMP) and port numbers**. So it can, for example, block only Telnet from one network. It is placed **close to the source**.

   **Why the other options are wrong**

   - B) Standard and Specialized: "Specialized" is not an ACL type.
   - C) Extended and Specialized: again, "Specialized" does not exist as a type.
   - D) Standard and IEEE: IEEE is a standards body, not a kind of ACL.

   **Remember for the exam**

   | Feature | Standard ACL | Extended ACL |
   |---|---|---|
   | Filters on | Source IP only | Source IP, destination IP, protocol, port |
   | Cisco number range | 1–99 and 1300–1999 | 100–199 and 2000–2699 |
   | Placement | Near the destination | Near the source |

   - Both can also be **named** instead of numbered.
   - Other ACL variants: dynamic (lock-and-key), reflexive and time-based ACLs.

   </blockquote>
   </details>

16. **Cyber security Triad means-** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 151 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 966]*  
   a) Confidentiality, Reliability and Availability  
   b) Confidentiality, Reliability and Accessibility  
   c) Confidentiality, Integrity and Availability  
   d) Privacy, Integrity and Approachability

   answer: c — Confidentiality, Integrity and Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Confidentiality, Integrity and Availability.** The security triad is the **CIA triad**, the basic model every security policy is built on.

   ![CIA triad drawn as a triangle with Confidentiality, Integrity and Availability on its three sides](images/computer-network-security-cia-triad.webp)
   *Figure: The CIA triad. Source: GeeksforGeeks.*

   - **Confidentiality** means only authorised people can read the data. Encryption and access control protect it.
   - **Integrity** means the data stays correct and is not changed without permission. Hashes and digital signatures check it.
   - **Availability** means the system and data are ready whenever an authorised user needs them. Backups and redundancy protect it.

   A good security plan must balance all three. For example, locking data away very tightly helps confidentiality but can hurt availability.

   **Why the other options are wrong**

   - (a) uses *Reliability* in place of Integrity. Reliability is about a system working without failure; it is not one of the three CIA goals.
   - (b) has both *Reliability* and *Accessibility*, so two of the three words are wrong.
   - (d) Privacy, Integrity and Approachability is not a recognised security model.

   **Remember for the exam**

   | CIA goal | Broken by | Protected by |
   |---|---|---|
   | Confidentiality | Snooping, eavesdropping, data leak | Encryption, access control |
   | Integrity | Modification, tampering | Hashing (SHA), MAC, digital signature |
   | Availability | DoS / DDoS, hardware failure | Backups, redundancy, UPS |

   - The opposite of CIA is **DAD**: Disclosure, Alteration, Destruction (or Denial).
   - Extra goals often added: Authentication, Non-repudiation and Accountability.

   </blockquote>
   </details>

17. **Special set of characters that computer associates with specific user identification is classified as ____.** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) password  
   B) identity code  
   C) inquiry code  
   D) dump code

   answer: A — password  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) password.** A password is a secret string of characters that the computer links to one user ID, and the user types it to prove who they are.

   Logging in has two steps. First the user says who they are with a **user ID** (username). Then the system asks for the **password**, a secret set of characters known only to that user. The system compares it with the value stored for that user ID (usually stored as a hash). If they match, the user is **authenticated**, which means their identity is confirmed.

   **Why the other options are wrong**

   - B) identity code: not a standard computing term for this; the identifying name is called a user ID or username.
   - C) inquiry code: not a term used for login secrets.
   - D) dump code: a "dump" is a copy of memory or data taken for debugging; it has nothing to do with identifying a user.

   **Remember for the exam**

   - **Identification** = claiming who you are (user ID). **Authentication** = proving it (password, OTP, fingerprint). **Authorization** = deciding what you may do after login.
   - The three authentication factors: *something you know* (password, PIN), *something you have* (smart card, phone OTP), *something you are* (fingerprint, face).
   - Using two different factors is **two-factor authentication (2FA)**.
   - A **PIN** is a short numeric password, used with ATM cards.
   - Systems store a salted **hash** of the password, not the password itself.

   </blockquote>
   </details>

18. **A fully equipped backup facility, ready for immediate failover, is called?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Mobile site  
   B. Hot site  
   C. Cold site  
   D. Warm site

   answer: B — Hot site  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Hot site.** A hot site is a fully equipped backup data centre with hardware, software, network links and (almost) up-to-date copies of data, so the organisation can switch over within minutes to a few hours.

   A *backup site* (or *disaster recovery site*) is a second location where an organisation can keep working if its main site is hit by fire, flood, power failure or a cyber attack. The words hot, warm and cold do not refer to temperature. They describe **how ready** the site is, and so how quickly you can start work there. More readiness means faster recovery but higher cost, because you are paying for a second copy of everything that sits waiting. Think of a spare car: a hot site is a second car parked outside with fuel and the engine warm; a cold site is an empty garage where you must first buy the car.

   Two numbers decide which site a company needs:
   - **RTO (Recovery Time Objective)** – the maximum time systems may be down. Short RTO → hot site.
   - **RPO (Recovery Point Objective)** – the maximum amount of data (measured in time) you can afford to lose. Near-zero RPO needs real-time replication, which hot sites use.

   A bank such as Bangladesh Bank, which cannot stop payments for long, usually keeps a hot or near-hot DR (disaster recovery) site.

   **Why the other options are wrong:**
   - **A) Mobile site** – a trailer or truck fitted with computers that is driven to a chosen place after a disaster. It is a way of delivering a backup site, not a ready-and-waiting facility, and it takes time to arrive and set up.
   - **C) Cold site** – only the building, power, cooling and maybe network cabling. No computers or data. Bringing it online can take days to weeks. Cheapest option.
   - **D) Warm site** – has some hardware and network connections, but data must be restored from backups and systems configured. Recovery usually takes hours to a day or more. Middle cost.

   **Remember for the exam**

   | Site | Hardware | Data | Recovery time | Cost |
   |---|---|---|---|---|
   | Hot site | Full, running | Real-time or near real-time copy | Minutes to hours | Highest |
   | Warm site | Partial / some | Restore from recent backup | Hours to days | Medium |
   | Cold site | None (only space, power, cooling) | None | Days to weeks | Lowest |
   | Mobile site | In a trailer, brought to you | Must be loaded | Depends on travel and setup | Varies |
   | Mirrored site | Exact duplicate, active-active | Fully synchronised | Near zero | Very high |

   - **BCP** (Business Continuity Plan) = how the whole business keeps running. **DRP** (Disaster Recovery Plan) = how IT systems are restored. DRP is a part of BCP.
   - Backup types: **full** (everything), **incremental** (changes since the last backup of any kind; fastest backup, slowest restore), **differential** (changes since the last full backup).
   - The **3-2-1 rule**: 3 copies of data, on 2 different media, 1 copy off-site.
   - Hot sites support **Availability**, the "A" of the CIA triad.
   - Other terms: *reciprocal agreement* (two companies agree to host each other), *MTD* (Maximum Tolerable Downtime), *MTTR* (Mean Time To Repair).

   </blockquote>
   </details>

19. **Eavesdropping threatens which element of the CIA triad?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Confidentiality  
   B. Availability  
   C. Non-repudiation  
   D. Integrity

   answer: A — Confidentiality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Confidentiality.** Eavesdropping means secretly listening to or capturing data while it travels. The attacker learns information they should not see, which breaks confidentiality.

   The **CIA triad** is the basic model of information security. It has three goals:
   - **Confidentiality** – only authorised people can read the data. (Keep secrets secret.)
   - **Integrity** – data is not changed without permission. (Keep data correct.)
   - **Availability** – data and services work when authorised users need them. (Keep systems up.)

   Eavesdropping (also called *sniffing* or *snooping*) is a **passive attack**: the attacker only watches. Examples are capturing packets on open Wi-Fi with a sniffer such as Wireshark, tapping a phone line, or reading unencrypted emails or Telnet passwords as they cross the network. Nothing is changed, so integrity and availability are not directly harmed, but the secret is out. Because the attacker sends nothing, passive attacks are very hard to detect, so the main defence is to **prevent** them with **encryption** (HTTPS/TLS, VPN, SSH, WPA3). Think of it as someone overhearing a private phone call: the call still works and the words are unchanged, but privacy is lost.

   ![CIA triad drawn as a triangle with Confidentiality, Integrity and Availability on its three sides](images/computer-network-security-cia-triad.webp)
   *Notice the three goals; eavesdropping attacks the Confidentiality side.*
   *Image: GeeksforGeeks*

   **Why the other options are wrong:**
   - **B) Availability** – is hit by attacks that stop a service, such as DoS/DDoS, ransomware or cutting a cable. Listening does not stop the service.
   - **C) Non-repudiation** – means a sender cannot later deny sending a message (provided by digital signatures). It is not one of the three CIA elements; it belongs to extended models like the Parkerian hexad or the "CIA + AAA" lists.
   - **D) Integrity** – is hit when data is altered, for example in man-in-the-middle modification, data diddling or tampering. Pure eavesdropping changes nothing. (If the eavesdropper also modifies data, it becomes an active attack that hits integrity too.)

   **Remember for the exam**

   | CIA element | Attack that breaks it | Protection |
   |---|---|---|
   | Confidentiality | Eavesdropping, sniffing, shoulder surfing, data leak, traffic analysis | Encryption, access control, MFA |
   | Integrity | Modification, data diddling, MITM tampering, salami attack | Hashing (SHA-256), digital signatures, MAC/HMAC, checksums |
   | Availability | DoS/DDoS, ransomware, hardware failure, natural disaster | Redundancy, backups, hot site, load balancing, RAID |

   - **Passive attacks** (only read): eavesdropping, traffic analysis, release of message contents. Hard to detect; prevent with encryption.
   - **Active attacks** (change or disrupt): masquerade, replay, modification, DoS. Easier to detect, harder to prevent.
   - Opposite of CIA is **DAD**: Disclosure, Alteration, Destruction (or Denial).
   - Extra security goals: **authentication** (who are you?), **authorization** (what may you do?), **accountability/auditing**, **non-repudiation**.

   </blockquote>
   </details>

20. **What does CIA stand for in Cyber Security?** *[Officer (IT) 31 Jul 2026 (ET: BIBM)]*  
   A) Confidentiality, Integrity, Availability  
   B) Confidentiality, Identity, Authentication  
   C) Communication, Integrity, Authorization  
   D) Control, Identity, Access

   answer: A — Confidentiality, Integrity, Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Confidentiality, Integrity, Availability.** In cyber security, CIA is the "CIA Triad", the three basic goals that every security control tries to protect. It has nothing to do with the US intelligence agency.

   **What is the CIA Triad?**

   The CIA Triad is the most basic model of information security. Any attack or defence can be explained by which of its three goals it hurts or protects. Some books call it the **AIC triad** to avoid confusion with the agency.

   | Letter | Goal | Simple meaning | Typical threat | Typical control |
   |---|---|---|---|---|
   | C | **Confidentiality** | Only authorized people can see the data | Eavesdropping, sniffing, data leak | Encryption, access control, authentication |
   | I | **Integrity** | Data stays correct and is not changed without permission | Tampering, man-in-the-middle change | Hashing (SHA), checksums, digital signatures |
   | A | **Availability** | Systems and data are ready when authorized users need them | DoS / DDoS, hardware failure | Backups, redundancy (RAID, failover), patching |

   Example from a bank: a customer's balance must be secret (confidentiality), must not be changed by a hacker (integrity), and the ATM or app must work when the customer needs it (availability).

   **Why the other options are wrong**

   - **B) Confidentiality, Identity, Authentication**: only the first word is right. Identity and authentication are about proving *who* a user is; authentication is a tool that helps confidentiality, not a goal of the triad.
   - **C) Communication, Integrity, Authorization**: only the middle word is right. Communication is not a security goal, and authorization (deciding *what* a user may do) is a control, not a CIA letter.
   - **D) Control, Identity, Access**: none of the three words is right. These words describe access control, which is one way to protect confidentiality.

   **Remember for the exam**

   - C = Confidentiality, I = Integrity, A = Availability. Three goals, in this order.
   - Encryption mainly protects **confidentiality**; hashing and digital signatures protect **integrity**; backups and DoS protection support **availability**.
   - A DoS / DDoS attack breaks **availability**; changing a bank record breaks **integrity**; sniffing a password breaks **confidentiality**.
   - The opposite model is **DAD**: Disclosure, Alteration, Destruction.
   - Goals often added to the triad: **Authentication** and **Non-repudiation** (the sender cannot deny sending; given by digital signatures). The triad itself has only C, I and A.

   </blockquote>
   </details>

## Security Protocols (18)

1. **Which VPN protocol uses UDP-based tunneling and modern cryptography with a relatively small codebase?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) PPTP  
   B) WireGuard  
   C) Telnet  
   D) FTP

   answer: B — WireGuard  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) WireGuard.** WireGuard is a modern VPN protocol that sends its tunnel traffic over UDP, uses modern cryptography and has a very small codebase.

   **Why it is right:** A *VPN (Virtual Private Network)* builds an encrypted "tunnel" over the public Internet. WireGuard was designed to be simpler and faster than older VPN protocols such as IPsec and OpenVPN. Key points:
   - It uses **only UDP** (default port **51820**), which avoids the slowdown of running TCP inside TCP.
   - It uses fixed, modern algorithms: **Curve25519** for key exchange, **ChaCha20** for encryption, **Poly1305** for message authentication and **BLAKE2s** for hashing, built on the Noise protocol framework.
   - Its code is small (a few thousand lines), so it is easier to review and has a small *attack surface* (fewer places for bugs). It became part of the Linux kernel in version 5.6 (2020).

   **Why the other options are wrong:**
   - **PPTP** – an old VPN protocol with weak, broken encryption (MS-CHAPv2/MPPE); it uses TCP 1723 plus GRE.
   - **Telnet** – a remote-login protocol, not a VPN, and it sends everything in plain text.
   - **FTP** – a file transfer protocol, not a VPN, and also unencrypted.

   **Remember for the exam:**

   | VPN protocol | Transport | Note |
   |---|---|---|
   | PPTP | TCP 1723 + GRE | Oldest, insecure |
   | L2TP/IPsec | UDP 500/4500/1701 | L2TP gives tunnel, IPsec gives encryption |
   | IPsec (IKEv2) | UDP 500/4500 | Network layer, site-to-site VPNs |
   | OpenVPN | UDP or TCP (1194) | Uses SSL/TLS |
   | WireGuard | UDP 51820 | Small code, modern crypto |

   </blockquote>
   </details>

2. **Which protocol is commonly used for secure site-to-site VPN connectivity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DHCP  
   B) HTTP  
   C) IPsec  
   D) ARP

   answer: C — IPsec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) IPsec।** দুই অফিসের network-কে Internet-এর উপর দিয়ে নিরাপদে জুড়তে সাধারণত IPsec ব্যবহার হয়।

   **আগে বেসিকটা বুঝি**

   ধরুন, একটি company-র এক অফিস ঢাকায়, আরেকটি চট্টগ্রামে। দুই অফিসের computer নিজেদের মধ্যে file আদান-প্রদান করবে, কিন্তু মাঝের পথটা public Internet। সেই পথে অন্য কেউ data পড়ে ফেলতে পারে।

   - **VPN** (Virtual Private Network): public Internet-এর ভেতর দিয়ে বানানো একটি নিরাপদ, গোপন পথ। এই পথকে **tunnel** (সুড়ঙ্গ) বলে।
   - **Site-to-site VPN:** যে VPN একটি পুরো অফিসের network-কে আরেকটি অফিসের network-এর সঙ্গে জোড়ে।
   - **Gateway:** অফিসের network থেকে বাইরে যাওয়ার দরজা, যেমন router বা firewall।
   - **Encryption:** data-কে এমনভাবে বদলে ফেলা, যাতে key ছাড়া কেউ পড়তে না পারে।
   - **IPsec** (Internet Protocol Security): IP packet-কে encrypt করা এবং তার উৎস যাচাই করার কয়েকটি protocol-এর সমষ্টি।

   ![ঢাকা ও চট্টগ্রাম অফিসের দুই gateway-এর মাঝে Internet-এর উপর দিয়ে IPsec tunnel; শুধু tunnel অংশে packet encrypted](images/computer-network-security-ipsec-site-to-site-0090.svg)
   *মাঝের সবুজ অংশটি দেখুন: এটুকু পথেই packet encrypted থাকে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ঢাকার computer একটি সাধারণ packet পাঠায়। সেটি ঢাকার gateway-তে পৌঁছায়।
   - ধাপ ২: Gateway পুরো packet-টি encrypt করে এবং সামনে নতুন একটি IP header (ঠিকানার অংশ) বসায়। IPsec-এর এই পদ্ধতির নাম **tunnel mode**।
   - ধাপ ৩: চট্টগ্রামের gateway সেটি খুলে আসল packet বের করে ভেতরের computer-কে দেয়।

   তাই অফিসের কোনো computer-এ আলাদা VPN software লাগে না, সব কাজ দুই gateway করে। প্রশ্নের "secure" আর "site-to-site VPN" দুটিই IPsec-এর কাজ।

   **বাকি অপশনগুলো কেন ভুল**

   - A) DHCP device-কে নিজে থেকে IP address দেয়। এতে encryption বা tunnel নেই।
   - B) HTTP web page আনা-নেওয়া করে, তা-ও খোলা লেখায় (plain text)।
   - D) ARP একই LAN-এর ভেতরে IP address থেকে MAC address বের করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | IPsec-এর অংশ | কাজ | নম্বর |
   |---|---|---|
   | AH | উৎস যাচাই ও data বদলেছে কি না দেখা; **encryption নেই** | IP protocol 51 |
   | ESP | encryption, সঙ্গে যাচাইও | IP protocol 50 |
   | IKE | দুই পক্ষের মধ্যে key ঠিক করা | UDP 500 (NAT থাকলে 4500) |

   - IPsec কাজ করে **Network layer** (Layer 3)-এ।
   - **Tunnel mode:** পুরো packet সুরক্ষিত, নতুন IP header বসে; gateway থেকে gateway।
   - **Transport mode:** শুধু ভেতরের data সুরক্ষিত, আগের IP header থাকে; সাধারণত host থেকে host।

   </blockquote>
   </details>

3. **Which one is an example of strong authentication process?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) AES  
    খ) RSA  
    গ) Blockchain  
    ঘ) 2FA

   answer: ঘ — 2FA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) 2FA।** 2FA-তে পরিচয় প্রমাণ করতে দুই আলাদা ধরনের প্রমাণ লাগে, তাই এটি শক্তিশালী authentication।

   **আগে বেসিকটা বুঝি**

   **Authentication** মানে যাচাই করা যে আপনি সত্যিই সেই ব্যক্তি, যা আপনি দাবি করছেন। যেমন login করার সময় password দেওয়া। প্রমাণ তিন ধরনের হতে পারে, প্রতিটিকে বলে একটি **factor**:

   | Factor | মানে | উদাহরণ |
   |---|---|---|
   | Something you **know** | যা আপনি জানেন | password, PIN |
   | Something you **have** | যা আপনার কাছে আছে | phone-এ আসা OTP, smart card |
   | Something you **are** | আপনার শরীরের বৈশিষ্ট্য | fingerprint, face, iris |

   **2FA** (Two-Factor Authentication) মানে এই তিনটির মধ্যে **দুটি আলাদা ধরন** একসঙ্গে চাওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: শুধু password থাকলে এক জায়গায় চুরি হলেই সব শেষ। Password অনুমান করা যায়, আবার ভুয়া website-এ লিখিয়ে নেওয়াও যায়।
   - ধাপ ২: 2FA-তে password-এর পর phone-এ একটি OTP (একবার ব্যবহারের code) আসে। Mobile banking-এ এমনটা প্রায়ই দেখেন।
   - ধাপ ৩: চোর password জানলেও আপনার phone তার হাতে নেই। তাই সে সাধারণত ঢুকতে পারে না। এ কারণেই এটি "strong"।

   অপশনগুলোর মধ্যে শুধু 2FA-ই পরিচয় যাচাইয়ের পুরো একটি process।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) AES একটি symmetric encryption algorithm: একই key দিয়ে data লুকানো ও খোলা হয়। কাজ data গোপন রাখা, login যাচাই নয়।
   - (খ) RSA একটি public-key algorithm। Encryption আর digital signature-এ লাগে। Authentication-এর ভেতরে এটি ব্যবহার হতে পারে, তবে নিজে কোনো authentication process নয়।
   - (গ) Blockchain হলো অনেক computer-এ ছড়িয়ে রাখা হিসাবের খাতা, যা গোপনে বদলানো কঠিন। এটি user যাচাইয়ের পদ্ধতি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Password + PIN **2FA নয়**, কারণ দুটিই "something you know"।
   - ATM card + PIN হলো 2FA: card আপনার কাছে আছে, PIN আপনি জানেন।
   - **MFA** (Multi-Factor Authentication) মানে দুই বা তার বেশি factor। 2FA হলো ঠিক দুটি।
   - Authentication = আপনি কে; **authorization** = আপনি কী কী করতে পারবেন।

   </blockquote>
   </details>

4. **Which Wireless LAN (WLAN) security standard introduced Counter Mode CBC-MAC Protocol (CCMP) with AES encryption?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) WEP  
   (b) WPA  
   (c) WPA2  
   (d) WPS

   answer: c — WPA2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) WPA2।** AES-ভিত্তিক CCMP-কে Wi-Fi নিরাপত্তার মূল পদ্ধতি বানিয়েছে WPA2।

   **আগে বেসিকটা বুঝি**

   Wi-Fi-তে data বাতাসে ভেসে যায়, তাই কাছের যে কেউ signal ধরতে পারে। এজন্য data encrypt করে পাঠানো হয়, মানে key ছাড়া পড়া যায় না। কীভাবে encrypt হবে, সেই নিয়মের বইগুলো হলো WEP, WPA, WPA2, WPA3।

   - **AES** (Advanced Encryption Standard): খুব শক্তিশালী একটি encryption algorithm।
   - **CCMP**: AES-কে Wi-Fi-তে ব্যবহার করার protocol। নামটা লম্বা, কিন্তু ভাঙলে সহজ:
     - **Counter Mode** অংশটি data গোপন করে (encryption)।
     - **CBC-MAC** অংশটি প্রতিটি packet-এর জন্য একটি যাচাই-মান বানায়। পথে কেউ data বদলালে মান আর মেলে না, তখন ধরা পড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রথম standard WEP ভেঙে ফেলা সহজ হয়ে গেল।
   - ধাপ ২: 2003 সালে এল WPA, তাড়াহুড়োর সমাধান। পুরোনো hardware-এ চলার জন্য এটি আগের RC4 algorithm-ই রাখল, শুধু TKIP দিয়ে প্রতি packet-এর key বদলে দিল।
   - ধাপ ৩: 2004 সালে এল স্থায়ী সমাধান **WPA2** (ভিত্তি IEEE 802.11i)। এতে RC4-এর জায়গায় বসল **AES, CCMP-সহ**।

   প্রশ্নের "CCMP with AES" কথাটি তাই WPA2-র পরিচয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) WEP ব্যবহার করে RC4 আর মাত্র 24-bit-এর IV (key-র সঙ্গে মেশানো ছোট সংখ্যা)। এটি কয়েক মিনিটেই ভাঙা যায়।
   - (b) WPA-এর পরিচয় TKIP, যা RC4-এর উপর চলে। সবচেয়ে বেশি ভুল হয় WPA আর WPA2 গুলিয়ে।
   - (d) WPS কোনো encryption standard নয়। এটি button চেপে বা PIN দিয়ে সহজে Wi-Fi-তে যুক্ত হওয়ার উপায়। এর PIN সর্বোচ্চ প্রায় 11,000 বার চেষ্টাতেই বের করা যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Standard | পরিচিত হয় | Encryption | মনে রাখার শব্দ |
   |---|---|---|---|
   | WEP | 1990-এর দশকের শেষে | RC4 | 24-bit IV |
   | WPA | 2003 | RC4 | TKIP |
   | WPA2 | 2004 | **AES** | **CCMP** |
   | WPA3 | 2018 | AES | SAE |

   - WPA2-এর পরিচিত দুর্বলতা **KRACK** (2017), যা 4-way handshake-কে আক্রমণ করে।
   - WPA3-তে password যাচাই হয় **SAE** দিয়ে, আর TKIP চলে না।
   - অফিসের Enterprise mode-এ user যাচাই করে **802.1X** ও RADIUS server।

   </blockquote>
   </details>

5. **Which of the following is the most secure method for remote administration of a Linux server?** *[Officer (IT) 2026 NPU PreliAna 582], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 865]*  
   (a) Telnet using root account  
   (b) SSH using password authentication  
   (c) SSH using key-based authentication  
   (d) VNC without encryption

   answer: c — SSH using key-based authentication  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SSH using key-based authentication।** এতে পুরো যোগাযোগ encrypted থাকে, আবার চুরি বা অনুমান করার মতো কোনো login password-ও লাগে না।

   **আগে বেসিকটা বুঝি**

   **Remote administration** মানে দূরে বসে network-এর মাধ্যমে একটি server চালানো। এতে দুটি বিপদ আছে:

   - **প্রথম বিপদ:** পথে কেউ আপনার লেখা command বা password পড়ে ফেলতে পারে।
   - **দ্বিতীয় বিপদ:** কেউ আপনার password অনুমান করে নিজেই ঢুকে পড়তে পারে।

   **SSH** (Secure Shell) encryption দিয়ে প্রথম বিপদ ঠেকায়। দ্বিতীয়টি ঠেকাতে লাগে **key pair**, মানে একসঙ্গে বানানো দুটি key:

   - **Public key** থাকে server-এ, `~/.ssh/authorized_keys` file-এ। এটি গোপন নয়, একটি তালার মতো।
   - **Private key** থাকে শুধু আপনার computer-এ। এটি সেই তালার চাবি।

   ![SSH key login: client private key দিয়ে sign করে, server public key দিয়ে signature যাচাই করে login দেয়; private key client-এই থাকে](images/computer-network-security-ssh-key-login-0093.svg)
   *দেখুন, লাল private key কখনো network-এ যাচ্ছে না, যাচ্ছে শুধু signature।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Encryption নেই এমন অপশন বাদ দিন। Telnet আর encryption ছাড়া VNC বাদ, থাকে (b) আর (c)।
   - ধাপ ২: (b)-তে password encrypted হয়ে যায়, তবু আক্রমণকারী server-এ বারবার নানা password চেষ্টা করতে পারে (**brute force**)।
   - ধাপ ৩: (c)-তে client নিজের private key দিয়ে একটি digital signature বানায়, server public key দিয়ে সেটি মিলিয়ে দেখে। Private key-এর মান এত বড় যে অনুমান করা বাস্তবে সম্ভব নয়। তাই (c) সবচেয়ে নিরাপদ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Telnet সবকিছু, password-সহ, খোলা লেখায় পাঠায়। সঙ্গে `root` (সব ক্ষমতার account) ব্যবহার করলে ঝুঁকি আরও বাড়ে।
   - (b) Encrypted, তবে দুর্বল password brute force-এ ধরা পড়তে পারে। ভালো, কিন্তু সেরা নয়।
   - (d) VNC দূরের computer-এর screen দেখায়। Encryption না থাকলে screen ও keyboard-এর লেখা পথে ধরা যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Port: SSH **22**, Telnet **23**, RDP **3389**, VNC **5900**।
   - Server আরও নিরাপদ করতে `PasswordAuthentication no` ও `PermitRootLogin no` দেওয়া হয়।
   - Private key-তে আলাদা একটি **passphrase** দিলে key file চুরি হলেও সহজে ব্যবহার করা যায় না।
   - SFTP ও SCP দিয়ে file পাঠানোও SSH-এর উপর চলে।

   </blockquote>
   </details>

6. **HTTPS is more secure than HTTP because it uses:** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 861]*  
   (a) IP  
   (b) Encryption  
   (c) Cookies  
   (d) Proxy

   answer: b — Encryption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Encryption।** HTTPS data-কে encrypt করে পাঠায়, তাই পথে কেউ ধরলেও পড়তে পারে না।

   **আগে বেসিকটা বুঝি**

   - **HTTP:** browser আর web server যে নিয়মে web page আদান-প্রদান করে। এতে সব লেখা খোলা অবস্থায় (**plain text**) যায়, অনেকটা postcard-এর মতো। হাতে পেলে যে কেউ পড়তে পারে।
   - **Encryption:** লেখাকে key দিয়ে এমনভাবে বদলে ফেলা, যাতে সঠিক key ছাড়া তা অর্থহীন দেখায়। এটি বন্ধ খামের মতো।
   - **HTTPS** = HTTP + **TLS**। TLS (Transport Layer Security) হলো সেই protocol, যা encryption-এর কাজটা করে।

   ![HTTP-তে username ও password খোলা লেখায় যাচ্ছে, HTTPS-এ encrypted হয়ে যাচ্ছে](images/computer-network-security-http-vs-https-encryption.png)
   *উপরের ও নিচের পথের পার্থক্য দেখুন: একই data, কিন্তু HTTPS-এ তা আর পড়া যায় না।*

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন, আপনি দোকানের free Wi-Fi-তে বসে login করছেন।

   - ধাপ ১: site-টি HTTP হলে একই Wi-Fi-তে থাকা আক্রমণকারী আপনার username ও password সরাসরি পড়তে পারে।
   - ধাপ ২: HTTPS হলে সে শুধু এলোমেলো অক্ষর দেখে।
   - ধাপ ৩: তাই HTTPS বেশি নিরাপদ হওয়ার মূল কারণ **encryption**।

   TLS আরও দুটি কাজ করে। Server-এর **digital certificate** দেখে বোঝা যায় site-টি আসল কি না (authentication)। আর পথে কেউ data বদলালে তা ধরা পড়ে (integrity)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) IP packet-কে ঠিকানা দেখে পৌঁছে দেয়। HTTP ও HTTPS দুটিই IP ব্যবহার করে, তাই এটি পার্থক্য হতে পারে না।
   - (c) Cookie হলো browser-এ রাখা ছোট তথ্য, যেমন আপনি login করা আছেন কি না। এটি নিরাপত্তা দেয় না, বরং চুরি হতে পারে।
   - (d) Proxy আপনার হয়ে request পাঠানো মাঝের একটি server। HTTPS-এর জন্য এটি লাগে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTP port **80**, HTTPS port **443**।
   - TLS-এর আগের নাম ও সংস্করণ **SSL**, এখন বাতিল।
   - TLS শুরুতে (handshake-এ) asymmetric পদ্ধতিতে key ঠিক করে, পরে data encrypt করে দ্রুত **symmetric** key দিয়ে।
   - Site HTTPS হলেই সেটি সৎ, এমন নয়। শুধু যোগাযোগটা encrypted।

   </blockquote>
   </details>

7. **Which of the items listed below is the least strong security protocol?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 14 (ET: BIBM)], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 503 (ET: ANZA)], [Combined Bank Officer (IT) 2024 NPU PreliAna 482], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 898]*  
   (a) SFTP  
   (b) SMTP  
   (c) SSL  
   (d) HTTP

   answer: d — HTTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) HTTP।** HTTP-র নিজের কোনো নিরাপত্তা নেই, সব data খোলা অবস্থায় যায়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে "least strong security protocol" মানে তালিকার মধ্যে নিরাপত্তায় সবচেয়ে দুর্বল কোনটি। একটি protocol নিরাপদ কি না, তা তিনটি প্রশ্নে বোঝা যায়:

   - Data কি **encrypted**? অর্থাৎ পথে কেউ পড়তে পারে কি না।
   - অন্য প্রান্তটি আসল কি না, তা কি যাচাই হয় (**authentication**)?
   - পথে data বদলালে কি ধরা পড়ে (**integrity**)?

   **এবার প্রশ্নটা সমাধান করি**

   | অপশন | কাজ | নিরাপত্তা |
   |---|---|---|
   | SFTP | file পাঠানো | SSH-এর ভেতর দিয়ে যায়, পুরোটাই encrypted |
   | SMTP | email পাঠানো | শুরুতে plain text; `STARTTLS` দিয়ে encryption চালু করা যায় |
   | SSL | অন্য protocol-কে encrypt করা | পুরোনো, দুর্বলতা ধরা পড়েছে, তবু encryption আছে |
   | **HTTP** | web page আনা | encryption, যাচাই, integrity কোনোটিই নেই |

   - ধাপ ১: SFTP আর SSL-এ encryption আছে, তাই দুটিই বাদ।
   - ধাপ ২: বাকি HTTP ও SMTP। দুটিই গোড়ায় plain text, তাই প্রশ্নটি পুরো নিখুঁত নয়।
   - ধাপ ৩: SMTP একই connection-এ `STARTTLS` দিয়ে encryption-এ উঠতে পারে। HTTP-কে নিরাপদ করলে সেটি আর HTTP থাকে না, হয়ে যায় HTTPS। তাই প্রশ্নের উত্তর ধরা হয় **HTTP**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SFTP মানে SSH File Transfer Protocol। Login ও file দুটিই সুরক্ষিত।
   - (b) SMTP-তে নিরাপত্তা যোগ করার সুযোগ protocol-এই আছে, তাই পরীক্ষার উত্তর হিসেবে এটি নেওয়া হয় না।
   - (c) SSL-এর কাজই নিরাপত্তা দেওয়া। এখন এর জায়গায় TLS ব্যবহার হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Plain text | নিরাপদ রূপ | নিরাপদ port |
   |---|---|---|
   | HTTP (80) | HTTPS | 443 |
   | Telnet (23) | SSH | 22 |
   | FTP (20/21) | SFTP / FTPS | 22 / 990 |
   | SMTP (25) | STARTTLS / SMTPS | 587 / 465 |
   | POP3 (110) | POP3S | 995 |
   | IMAP (143) | IMAPS | 993 |

   </blockquote>
   </details>

8. **In which layer IPsec works?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Network Layer

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Network layer (Layer 3)।** IPsec সরাসরি IP packet-কে সুরক্ষা দেয়, আর IP থাকে Network layer-এ।

   **আগে বেসিকটা বুঝি**

   Network-এর কাজ বোঝার সুবিধায় সাতটি স্তরে ভাগ করা হয়। এই ভাগের নাম **OSI model**, আর প্রতিটি স্তর একটি **layer**। প্রতিটি layer-এর কাজ আলাদা:

   - **Transport layer** (Layer 4): TCP, UDP। কোন program-এর data, সেটা দেখে।
   - **Network layer** (Layer 3): **IP**। Packet কোন ঠিকানায় যাবে, সেটা দেখে।
   - **Data link layer** (Layer 2): একই network-এর ভেতরে পাশের device পর্যন্ত পৌঁছানো।

   **IPsec** মানে **IP** **sec**urity, অর্থাৎ IP-র নিরাপত্তা। এটি packet encrypt করে এবং কে পাঠিয়েছে তা যাচাই করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নামেই ইঙ্গিত আছে। IPsec যাকে রক্ষা করে সে হলো IP packet।
   - ধাপ ২: IP কাজ করে Network layer-এ।
   - ধাপ ৩: তাই IPsec-ও **Network layer**-এর protocol।

   এর একটি বড় সুবিধা আছে। উপরের TCP, UDP, web, email সবকিছুই IP packet-এর ভেতরে বসে যায়। তাই packet-টি সুরক্ষিত হলে ভেতরের সবই সুরক্ষিত। কোনো application বদলাতে হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | নিরাপত্তার protocol | কোথায় কাজ করে |
   |---|---|
   | WEP, WPA2, 802.1X | Data link layer (Layer 2) |
   | **IPsec** | **Network layer (Layer 3)** |
   | SSL / TLS | Transport layer-এর ঠিক উপরে |
   | HTTPS, SSH, SFTP, PGP | Application layer (Layer 7) |

   - IPsec-এর দুই অংশ: **AH** শুধু যাচাই করে, encrypt করে না। **ESP** encrypt করে, যাচাইও করতে পারে।
   - দুই mode: **tunnel** (পুরো packet, VPN-এ বেশি) ও **transport** (শুধু ভেতরের data)।
   - Key ঠিক করে **IKE**, UDP port 500-এ।

   </blockquote>
   </details>

9. **In which layer does IPsec work?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Network layer (OSI model-এর Layer 3)।** IPsec প্রতিটি IP packet-এ নিরাপত্তা যোগ করে, আর IP packet বানানো হয় এই layer-এই।

   **আগে বেসিকটা বুঝি**

   IP packet-কে একটি চিঠির মতো ভাবুন। এর দুটি অংশ:

   - **Header:** খামের উপরের লেখা, মানে কোথা থেকে কোথায় যাবে (IP address)।
   - **Payload:** ভেতরের চিঠি, মানে TCP বা UDP-সহ আসল data।

   সাধারণ IP packet-এ কোনো তালা নেই। পথে কেউ পড়তে, বদলাতে বা ভুয়া packet পাঠাতে পারে। **IPsec** (Internet Protocol Security) এই খামে তালা ও সিল লাগায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: TCP ও UDP হলো Layer 4, সেখানে port number থাকে। IPsec port নিয়ে নয়, IP packet নিয়ে কাজ করে।
   - ধাপ ২: IPsec নিজের header বসায় IP header-এর ঠিক পরে। কোথায় বসে দেখুন:

   | Mode | Packet-এর চেহারা (ESP) |
   |---|---|
   | IPsec ছাড়া | IP header, TCP, data |
   | Transport mode | IP header, **ESP**, [TCP, data] |
   | Tunnel mode | নতুন IP header, **ESP**, [পুরোনো IP header, TCP, data] |

   `[ ]`-এর ভেতরের অংশ encrypted।

   - ধাপ ৩: পুরো কাজটা IP স্তরে হচ্ছে, তাই IPsec **Network layer**-এর protocol।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPsec যা দেয়: গোপনীয়তা (**confidentiality**), data না বদলানোর নিশ্চয়তা (**integrity**), উৎস যাচাই (**authentication**) এবং পুরোনো packet আবার পাঠানো ঠেকানো (**anti-replay**)।
   - **AH** = IP protocol 51, encryption **নেই**। **ESP** = IP protocol 50, encryption আছে।
   - **IKE** key ও নিয়ম ঠিক করে, UDP 500-এ; মাঝে NAT থাকলে UDP 4500।
   - দুই পক্ষ যে নিয়মে একমত হয় (কোন algorithm, কোন key), তার নাম **SA** (Security Association)।
   - তুলনা: TLS থাকে Transport layer-এর উপরে, WPA2 থাকে Data link layer-এ।

   </blockquote>
   </details>

10. **Which protocol in data encryption of Network level?** *[BREB Assistant Programmer 2023 CMPCT 31 (ET: N/A)]*  
   (a) HTTPs  
   (b) DNS  
   (c) SMTP  
   (d) FTP

   answer: a — HTTPs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) HTTPs।** চারটি অপশনের মধ্যে শুধু HTTPS-ই network-এ data encrypt করে পাঠায়।

   **আগে বেসিকটা বুঝি**

   **Data encryption** মানে data-কে এমন রূপে বদলানো, যা key ছাড়া পড়া যায় না। Network-এ data পাঠানোর সময় কিছু protocol এটা করে, কিছু করে না।

   **HTTPS** হলো HTTP, যা **TLS** (Transport Layer Security)-এর সুরক্ষার ভেতর দিয়ে চলে। TLS-ই encryption করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের কথা "Network level" পড়লে মনে হয় OSI model-এর **Network layer** চাওয়া হয়েছে। সেই layer-এর আসল encryption protocol হলো **IPsec**। কিন্তু IPsec অপশনে নেই।
   - ধাপ ২: তাই প্রশ্নটির মানে ধরতে হয়: "network দিয়ে যাওয়ার সময় কোন protocol data encrypt করে?"
   - ধাপ ৩: DNS, SMTP, FTP তিনটিই গোড়ায় plain text। বাকি থাকে **HTTPS**।

   সতর্ক থাকুন: HTTPS আসলে Network layer-এর নয়, **Application layer**-এর protocol। প্রশ্নের ভাষা ঢিলা, কিন্তু অপশনগুলোর মধ্যে উত্তর একটাই হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) DNS নাম থেকে IP address বের করে, যেমন `example.com` থেকে। সাধারণ DNS (port 53) encrypted নয়।
   - (c) SMTP email পাঠায়। আলাদা করে `STARTTLS` চালু না করলে plain text।
   - (d) FTP file পাঠায়, আর username, password, data সবই খোলা থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Layer | Encryption দেয় |
   |---|---|
   | Application | HTTPS, SSH, SFTP, PGP, S/MIME |
   | Transport-এর ঠিক উপরে | SSL / TLS |
   | Network | **IPsec** |
   | Data link | WPA2, WPA3 |

   - অপশনে IPsec থাকলে "Network layer encryption"-এর উত্তর সবসময় **IPsec**।
   - HTTPS port **443**, HTTP port **80**।

   </blockquote>
   </details>

11. **What does https mean?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 258 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1050]*  
   A) Hypertext Transfer Protocol Secure  
   B) Hypertext Transfer Protocol System  
   C) Hypertext Transfer Protocol Service  
   D) Hypertext Transfer Protocol Sense

   answer: A — Hypertext Transfer Protocol Secure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Hypertext Transfer Protocol Secure।** শেষের `S` মানে Secure, অর্থাৎ নিরাপদ।

   **আগে বেসিকটা বুঝি**

   নামটা টুকরো করে পড়ি:

   - **Hypertext:** এমন লেখা যাতে link থাকে, click করলে অন্য page-এ যাওয়া যায়। Web page মানেই hypertext।
   - **Transfer:** এক জায়গা থেকে আরেক জায়গায় পাঠানো।
   - **Protocol:** দুই computer-এর মধ্যে কথা বলার নিয়ম।
   - **Secure:** নিরাপদ।

   প্রথম তিনটি মিলে **HTTP**: browser আর web server-এর মধ্যে web page আদান-প্রদানের নিয়ম। তার সঙ্গে নিরাপত্তা যোগ হলে **HTTPS**।

   **মনে রাখার সহজ উপায়**

   Browser-এর address bar-এ `http://` আর `https://` খেয়াল করুন। পার্থক্য শুধু একটি `s`। এই `s`-এর কাজ করে **TLS** (আগের নাম SSL)। সে তিনটি জিনিস দেয়:

   - data encrypt করে, তাই পথে কেউ পড়তে পারে না;
   - server-এর certificate যাচাই করে, তাই ভুয়া site ধরা পড়ে;
   - পথে data বদলালে তা ধরে ফেলে।

   অর্থাৎ `s` = secure, আর HTTPS = HTTP + TLS।

   **বাকি অপশনগুলো কেন ভুল**

   - B) System, C) Service, D) Sense: তিনটিই বানানো নাম। প্রথম তিনটি শব্দ এক রেখে শুধু শেষ শব্দে ফাঁদ পাতা হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTP port **80**, HTTPS port **443**।
   - HTTP **stateless**: একটি request শেষ হলে server আগেরটি নিজে মনে রাখে না। তাই login মনে রাখতে cookie লাগে।
   - Web ও HTTP-র উদ্ভাবক **Tim Berners-Lee**।
   - Certificate দেয় **CA** (Certificate Authority)।
   - কাছাকাছি নাম: **SFTP** = SSH File Transfer Protocol, **FTPS** = FTP over TLS, **SSL** = Secure Sockets Layer।

   </blockquote>
   </details>

12. **Which of the following is a secure way to transfer files from one device to another?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 262 (ET: N/A)]*  
   a. SFTP  
   b. SNMPv3  
   c. TFTP  
   d. FTP

   answer: a — SFTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) SFTP।** SFTP file পাঠায় encrypted SSH connection-এর ভেতর দিয়ে, তাই login আর file দুটিই সুরক্ষিত।

   **আগে বেসিকটা বুঝি**

   এক device থেকে আরেক device-এ file পাঠাতে গেলে network দিয়ে দুটি জিনিস যায়: আপনার **login** (username, password) আর **file-এর data**। নিরাপদ বলতে হলে দুটিই encrypted হতে হবে, মানে key ছাড়া পড়া যাবে না।

   - **SSH** (Secure Shell): দুই computer-এর মধ্যে encrypted connection বানায়।
   - **SFTP** (SSH File Transfer Protocol): সেই SSH connection-এর ভেতর দিয়ে file পাঠানোর protocol।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: File পাঠানোর protocol কোনগুলো দেখি: SFTP, TFTP, FTP। SNMPv3 এই কাজের নয়, তাই বাদ।
   - ধাপ ২: বাকি তিনটির মধ্যে কে encrypt করে?

   | Protocol | Login লাগে? | Encryption | Port |
   |---|---|---|---|
   | **SFTP** | হ্যাঁ | **আছে** (SSH) | TCP 22 |
   | FTP | হ্যাঁ, কিন্তু password খোলা যায় | নেই | TCP 20, 21 |
   | TFTP | না | নেই | UDP 69 |

   - ধাপ ৩: Encryption আছে শুধু SFTP-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) SNMPv3 নিজে নিরাপদ, এতে authentication ও encryption আছে। তবে এর কাজ router, switch-এর মতো device পর্যবেক্ষণ করা, file পাঠানো নয়। এটিই এখানে বড় ফাঁদ।
   - (c) TFTP (Trivial FTP) খুব সরল। Login নেই, encryption-ও নেই।
   - (d) FTP password পর্যন্ত খোলা লেখায় পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SFTP মানে "FTP-র উপর SSH" নয়, এটি আলাদা একটি protocol।
   - **FTPS** হলো FTP-র সঙ্গে TLS; implicit FTPS-এর port 990।
   - **SCP**-ও SSH-এর উপর চলে, port 22।
   - FTP-র port 21 = control (command), port 20 = data।
   - SNMP v1 ও v2c খোলা লেখায় চলে, নিরাপদ শুধু **SNMPv3**।

   </blockquote>
   </details>

13. **Which of the following standards provides port authentication?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. 802.1x  
   b. 802.11  
   c. 802.19  
   d. 802.2

   answer: a — 802.1x  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 802.1x।** কোনো device-কে switch-এর port দিয়ে network-এ ঢুকতে দেওয়ার আগে পরিচয় যাচাইয়ের standard এটি।

   **আগে বেসিকটা বুঝি**

   - **Port:** এখানে port মানে switch-এর গায়ের সেই socket, যেখানে cable লাগে (Wi-Fi হলে access point-এর সঙ্গে সংযোগ)। TCP-র port number নয়।
   - **Port authentication:** cable লাগালেই network পাওয়া যাবে না। আগে প্রমাণ দিতে হবে আপনি অনুমতি পাওয়া user।
   - **IEEE 802:** LAN ও wireless network-এর standard-গুলোর পরিবার। `.1`, `.3`, `.11` একেকটি আলাদা বিষয়ের নম্বর।

   অফিসের গেটের কথা ভাবুন। দর্শনার্থী দারোয়ানকে পরিচয় দেন, দারোয়ান ভেতরে phone করে জেনে নেন, তারপর গেট খোলেন। 802.1X-এ ঠিক এই তিনজন আছে:

   | 802.1X-এর নাম | গেটের গল্পে | আসলে কে |
   |---|---|---|
   | **Supplicant** | দর্শনার্থী | laptop বা phone |
   | **Authenticator** | দারোয়ান | switch বা access point |
   | **Authentication server** | ভেতরের অফিস | সাধারণত RADIUS server |

   ![802.1X: supplicant EAPOL দিয়ে authenticator-এর সঙ্গে, authenticator RADIUS দিয়ে authentication server-এর সঙ্গে কথা বলে](images/computer-network-security-ieee-802-1x-port-authentication.png)
   *বাম থেকে ডানে দেখুন: supplicant, authenticator, শেষে authentication server।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Laptop cable লাগালে switch port-টি বন্ধ রাখে। শুধু যাচাইয়ের বার্তা যেতে দেয়।
   - ধাপ ২: Laptop **EAPOL** (EAP over LAN) দিয়ে switch-কে পরিচয় দেয়, switch সেটি RADIUS server-কে পাঠায়।
   - ধাপ ৩: Server "ঠিক আছে" বললে switch port খুলে দেয়। এই পুরো নিয়মের নামই **802.1X**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 802.11 হলো Wi-Fi (wireless LAN)-এর standard।
   - (c) 802.19 দেখে নানা wireless প্রযুক্তি পাশাপাশি থেকে যেন একে অন্যকে বিরক্ত না করে (coexistence)।
   - (d) 802.2 হলো LLC (Logical Link Control), Data link layer-এর উপরের অংশ।

   **পরীক্ষার জন্য মনে রাখুন**

   - 802.1**X** = port authentication, 802.1**Q** = VLAN tagging, 802.1**D** = Spanning Tree।
   - 802.3 = Ethernet, 802.11 = Wi-Fi, 802.15 = Bluetooth-জাতীয় ছোট পরিসরের network, 802.16 = WiMAX।
   - WPA2/WPA3 **Enterprise** mode-এ user যাচাই হয় 802.1X দিয়ে।

   </blockquote>
   </details>

14. **Which of the following protocols has similar functionality to Telnet but operates more securely than Telnet?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. TFTP  
   b. SSH  
   c. SNAT  
   d. RSH

   answer: b — SSH  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SSH।** SSH-ও Telnet-এর মতো দূরের computer-এ login করতে দেয়, তবে পুরো যোগাযোগ encrypt করে।

   **আগে বেসিকটা বুঝি**

   **Telnet** হলো পুরোনো একটি protocol। এটি দিয়ে নিজের ঘরে বসে দূরের computer-এ login করে command চালানো যায়। একে বলে **remote login**।

   সমস্যা হলো, Telnet সবকিছু **plain text**-এ পাঠায়, মানে যেমন লিখেছেন তেমনই। একই network-এ কেউ packet ধরার software (**sniffer**) চালালে আপনার password-ও পড়তে পারবে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে দুটি শর্ত আছে। দুটিই মিলতে হবে:

   | অপশন | Telnet-এর মতো remote login? | Telnet-এর চেয়ে নিরাপদ? |
   |---|---|---|
   | TFTP | না, file পাঠায় | না |
   | **SSH** | **হ্যাঁ** | **হ্যাঁ** |
   | SNAT | না, address বদলায় | প্রযোজ্য নয় |
   | RSH | হ্যাঁ | না, এটিও plain text |

   দুই ঘরেই "হ্যাঁ" শুধু **SSH** (Secure Shell)-এর। SSH আগে একটি encrypted connection বানায়, তারপর password বা key দিয়ে user যাচাই করে। এরপর প্রতিটি command encrypted হয়ে যায়।

   মজার ব্যাপার, SSH-এর জন্মই Telnet-এর এই দুর্বলতা থেকে। Finland-এর গবেষক **Tatu Ylönen** তাঁর university-র network-এ password চুরি হতে দেখে 1995 সালে SSH বানান।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) TFTP ছোট file পাঠানোর সরল protocol। Login বা encryption কিছুই নেই।
   - (c) SNAT (Source NAT) packet-এর প্রেরকের IP address বদলে দেয়।
   - (d) RSH (Remote Shell) দূরে command চালায়, কিন্তু encrypt করে না। কাজের মিল আছে বলে এটিই ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - SSH port **22**, Telnet port **23**। দুটিই TCP।
   - SSH বদলি হিসেবে এসেছে Telnet, rlogin, rsh সবার জায়গায়।
   - File পাঠাতে SSH-এর উপর চলে **SFTP** ও **SCP**।
   - SSH দিয়ে অন্য program-এর data-ও encrypted পথে পাঠানো যায়, একে বলে **port forwarding** বা tunnelling।

   </blockquote>
   </details>

15. **Which of the following protocols is the MOST secure for transferring network device configurations?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. TFTP  
   b. FTP  
   c. SCP  
   d. RCP

   answer: c — SCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SCP।** SCP file copy করে encrypted SSH connection দিয়ে, বাকি তিনটি পাঠায় খোলা অবস্থায়।

   **আগে বেসিকটা বুঝি**

   - **Network device configuration:** router বা switch কীভাবে চলবে, তার সব setting লেখা একটি text file। এতে IP address, password, কোন user কী পারবে, এসব থাকে।
   - Admin এই file-এর backup নিতে বা নতুন device-এ বসাতে network দিয়ে copy করেন।
   - তাই copy করার পথটা encrypted না হলে আক্রমণকারী একটি file থেকেই পুরো network-এর নকশা পেয়ে যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: চারটি অপশনই file copy করতে পারে। তাই পার্থক্য হবে শুধু নিরাপত্তায়।
   - ধাপ ২: নামগুলো খেয়াল করুন। **RCP** = Remote Copy Protocol, **SCP** = **Secure** Copy Protocol। SCP হলো RCP-র কাজ, তবে **SSH**-এর ভেতর দিয়ে।
   - ধাপ ৩: SSH user যাচাই করে, data encrypt করে, আর পথে বদলালে ধরে ফেলে। তাই সবচেয়ে নিরাপদ **SCP**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) TFTP: router-এর config copy করতে অনেকে ব্যবহার করেন, কারণ সহজ। কিন্তু login নেই, encryption নেই।
   - (b) FTP: login আছে, কিন্তু username, password আর file সবই plain text।
   - (d) RCP: Unix-এর পুরোনো copy ব্যবস্থা, encryption নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | Port | নিরাপদ? |
   |---|---|---|
   | TFTP | UDP 69 | না |
   | FTP | TCP 20, 21 | না |
   | RCP | TCP 514 | না |
   | **SCP** | **TCP 22** | **হ্যাঁ** |
   | SFTP | TCP 22 | হ্যাঁ |

   - SCP শুধু file copy করে। SFTP দিয়ে file-এর তালিকা দেখা, নাম বদলানো, মোছাও যায়।
   - পুরোনো SCP protocol এখন সেকেলে ধরা হয়। OpenSSH 9.0 (2022) থেকে `scp` command ভেতরে SFTP protocol ব্যবহার করে।
   - অপশনে SFTP ও SCP দুটিই না থাকলে নামে "Secure" আছে এমনটি খুঁজুন।

   </blockquote>
   </details>

16. **Which of the following connections methods is considered secure?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. HTTP  
   b. RCP  
   c. HTTPS  
   d. TELNET

   answer: c — HTTPS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) HTTPS।** চারটির মধ্যে শুধু HTTPS-এর connection encrypted।

   **আগে বেসিকটা বুঝি**

   একটি connection-কে নিরাপদ বলা হয় যখন:

   - মাঝপথে কেউ data ধরলেও পড়তে পারে না (**confidentiality**);
   - কেউ data বদলে দিলে ধরা পড়ে (**integrity**);
   - যার সঙ্গে কথা হচ্ছে সে আসল কি না যাচাই হয় (**authentication**)।

   **HTTPS** মানে HTTP-র সঙ্গে **TLS** (Transport Layer Security)। এই TLS-ই তিনটি কাজ করে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   HTTPS site খুললে data পাঠানোর আগে browser ও server একটু আলাপ করে নেয়। এর নাম **TLS handshake**:

   - ধাপ ১: Server তার **digital certificate** দেখায়, যা তার পরিচয়পত্র। Browser মিলিয়ে দেখে site-টি আসল কি না।
   - ধাপ ২: দুই পক্ষ একটি গোপন **session key** ঠিক করে, যা শুধু এই আলাপের জন্য।
   - ধাপ ৩: এরপর সব data ওই key দিয়ে encrypt হয়ে যায়।

   HTTP, RCP, TELNET-এ এমন কিছু নেই। তাই উত্তর **HTTPS**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) HTTP web page পাঠায় plain text-এ।
   - (b) RCP (Remote Copy Protocol) file copy করে, encryption ছাড়া।
   - (d) TELNET দূরের computer-এ login করায়, কিন্তু password-ও খোলা লেখায় যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | খোলা (plain text) | নিরাপদ রূপ |
   |---|---|
   | HTTP (80) | HTTPS (443) |
   | TELNET (23) | SSH (22) |
   | RCP | SCP (22) |
   | FTP (20/21) | SFTP (22), FTPS (990) |
   | LDAP (389) | LDAPS (636) |
   | SNMP v1/v2c | SNMPv3 |

   - নামে "Secure"-এর S যোগ হলে সাধারণত নিরাপদ। তবে সব S নয়: SMTP-র S মানে Simple, DNS-এর S মানে System।

   </blockquote>
   </details>

17. **Which of the following protocols is used together with HTTP in HTTPS?** *[49th Special BCS (Computer Science) NPU PreliAna 844]*  
   (a) SHA  
   (b) SSH  
   (c) TLS  
   (d) VPN

   answer: c — TLS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) TLS।** HTTPS আসলে HTTP আর TLS-এর জোড়া: HTTP web page আনে, TLS তা encrypt করে।

   **আগে বেসিকটা বুঝি**

   - **HTTP** একা জানে শুধু web page চাওয়া আর পাঠানো। নিরাপত্তা তার কাজ নয়।
   - **TLS** (Transport Layer Security) জানে connection নিরাপদ করা। ভেতরে কী যাচ্ছে, তা নিয়ে তার মাথাব্যথা নেই।

   Network-এ এক protocol আরেকটির উপর বসে কাজ করে, ইটের উপর ইটের মতো। HTTP আর TCP-র মাঝে TLS-এর ইটটি বসালেই HTTPS হয়।

   ![বামে HTTP সরাসরি TCP ও IP-র উপর; ডানে HTTPS-এ HTTP ও TCP-র মাঝে সবুজ TLS স্তর](images/computer-network-security-https-tls-layers-0105.svg)
   *ডান দিকের সবুজ স্তরটি দেখুন: পার্থক্য শুধু এই TLS।*

   **এবার প্রশ্নটা সমাধান করি**

   `https://` দিয়ে site খুললে যা ঘটে:

   - ধাপ ১: Browser ও server আগে **TLS handshake** করে। Server certificate দেখিয়ে পরিচয় দেয়।
   - ধাপ ২: দুজনে মিলে একটি **session key** ঠিক করে।
   - ধাপ ৩: এরপর HTTP-র প্রতিটি message ওই key দিয়ে encrypt হয়ে যায়।

   তাই HTTP-র সঙ্গে জোড়া protocol-টি **TLS**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SHA (Secure Hash Algorithm) data থেকে ছোট একটি ছাপ (hash) বানায়। TLS নিজের ভেতরে এটি ব্যবহার করতে পারে, কিন্তু এটি algorithm, protocol নয়।
   - (b) SSH দূরের computer-এ নিরাপদ login-এর জন্য, port 22। নাম SSL-এর কাছাকাছি বলে গুলিয়ে যায়।
   - (d) VPN পুরো device বা network-এর data গোপন পথে পাঠায়। এটি HTTPS-এর অংশ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: SSL 2.0, SSL 3.0, TLS 1.0, TLS 1.1 (সব বাতিল), তারপর **TLS 1.2** ও **TLS 1.3** (এখন চলে)।
   - TLS 1.3-এ নতুন handshake লাগে মাত্র **1 round trip**, TLS 1.2-এ 2টি।
   - অপশনে SSL ও TLS দুটিই থাকলে আধুনিক উত্তর TLS।
   - TLS অন্য protocol-কেও নিরাপদ করে: FTPS, SMTPS, IMAPS, LDAPS।

   </blockquote>
   </details>

18. **Which Wi-Fi security standard is the least protected?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. WPA  
   B. WPA2  
   C. WPA3  
   D. WEP

   answer: D — WEP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) WEP।** Wi-Fi-র সবচেয়ে পুরোনো নিরাপত্তা standard এটি, আর কয়েক মিনিটেই এর key বের করে ফেলা যায়।

   **আগে বেসিকটা বুঝি**

   Wi-Fi-র signal দেয়াল পেরিয়ে বাইরেও যায়, তাই পাশের বাসার কেউও তা ধরতে পারে। এজন্য data encrypt করতে হয়, মানে key ছাড়া যেন পড়া না যায়। এই কাজের চারটি standard পরপর এসেছে, আগেরটির দোষ সারাতে পরেরটি:

   **WEP → WPA → WPA2 → WPA3**

   ক্রমটা মনে রাখলেই উত্তর পাওয়া যায়: যত পুরোনো, তত দুর্বল।

   **এবার প্রশ্নটা সমাধান করি**

   WEP (Wired Equivalent Privacy) কেন এত দুর্বল?

   - ধাপ ১: WEP প্রতি packet-এর জন্য key-র সঙ্গে একটি ছোট সংখ্যা মেশায়। এর নাম **IV** (Initialization Vector)। উদ্দেশ্য হলো প্রতিবার encryption যেন আলাদা হয়।
   - ধাপ ২: IV মাত্র 24 bit। তাই আলাদা IV হতে পারে $2^{24}$ = 16,777,216টি। ব্যস্ত network-এ packet এত বেশি যে একই IV বারবার ফিরে আসে।
   - ধাপ ৩: একই IV বারবার এলে packet-গুলো তুলনা করে আসল key হিসাব করে বের করা যায়।
   - ধাপ ৪: তার উপর সবাই একই key ব্যবহার করে, আর সেটি সাধারণত বদলানোও হয় না।

   তাই সবচেয়ে কম সুরক্ষিত **WEP**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) WPA আগের RC4 algorithm-ই রাখে, তবে **TKIP** দিয়ে প্রতি packet-এ নতুন key বানায়। WEP-এর চেয়ে ভালো, এখন বাতিল।
   - (B) WPA2 ব্যবহার করে শক্তিশালী **AES** (CCMP-সহ)।
   - (C) WPA3 সবচেয়ে নতুন ও শক্ত। এর **SAE** পদ্ধতিতে signal ধরে রেখে পরে ঘরে বসে password অনুমান করা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Standard | Encryption | চেনার শব্দ |
   |---|---|---|
   | WEP | RC4 | 24-bit IV, CRC-32 |
   | WPA (2003) | RC4 | TKIP, Michael |
   | WPA2 (2004) | AES | CCMP, 802.11i |
   | WPA3 (2018) | AES | SAE |

   - দুর্বল থেকে শক্ত: WEP < WPA < WPA2 < WPA3।
   - **KRACK** (2017) হলো WPA2-এর handshake-এর উপর একটি আক্রমণ।

   </blockquote>
   </details>

## Malware & Security Threats (12)

1. **Which malware encrypts files and demands payment?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Spyware  
   B) Adware  
   C) Ransomware  
   D) Rootkit

   answer: C — Ransomware  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Ransomware।** এটি আপনার file encrypt করে আটকে দেয়, তারপর খুলে দেওয়ার জন্য টাকা চায়।

   **আগে বেসিকটা বুঝি**

   - **Malware** = **mal**icious + soft**ware**, মানে ক্ষতি করার জন্য বানানো software। Virus, worm, ransomware সবই malware-এর একেকটি ধরন।
   - **Encrypt** করা মানে file-কে এমনভাবে বদলে দেওয়া, যাতে সঠিক key ছাড়া খোলা না যায়।
   - **Ransom** মানে মুক্তিপণ। অপহরণকারী যেমন মানুষ আটকে টাকা চায়, ransomware তেমনি file আটকে টাকা চায়।

   **এবার প্রশ্নটা সমাধান করি**

   Ransomware সাধারণত এভাবে কাজ করে:

   - ধাপ ১: ভুয়া email-এর attachment খুললে, বা update না করা computer-এর দুর্বলতা দিয়ে ভেতরে ঢোকে।
   - ধাপ ২: আপনার ছবি, document, database encrypt করে ফেলে। Key থাকে আক্রমণকারীর কাছে।
   - ধাপ ৩: Screen-এ বার্তা আসে: টাকা দিন, তাহলে key পাবেন। টাকা সাধারণত Bitcoin-এর মতো cryptocurrency-তে চাওয়া হয়।

   প্রশ্নের দুটি সূত্র, "encrypts files" আর "demands payment", দুটিই শুধু **ransomware**-এর সঙ্গে মেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Spyware চুপচাপ নজর রাখে এবং password-এর মতো তথ্য চুরি করে। টাকা চায় না।
   - (B) Adware বিরক্তিকর বিজ্ঞাপন দেখায়।
   - (D) Rootkit system-এর গভীরে লুকিয়ে আক্রমণকারীকে পুরো নিয়ন্ত্রণ (admin access) দেয়। এর লক্ষ্যই ধরা না পড়া, তাই বার্তা দেখানোর প্রশ্ন আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - বিখ্যাত উদাহরণ: **WannaCry** (May 2017), প্রায় 150টি দেশে ছড়ায়। Windows-এর SMB-র দুর্বলতা (EternalBlue) ব্যবহার করে।
   - অনেক দল এখন encrypt করার আগে data চুরিও করে, টাকা না দিলে ফাঁস করার ভয় দেখায়। একে বলে **double extortion**।
   - সেরা প্রস্তুতি: **offline backup**, মানে network থেকে আলাদা রাখা copy। যুক্ত থাকা backup ransomware নষ্ট করে দিতে পারে।
   - টাকা দিলেও file ফেরত পাওয়ার নিশ্চয়তা নেই।

   </blockquote>
   </details>

2. **Which phase of Incident Response removes malware from infected systems?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 809]*  
   (a) Preparation  
   (b) Containment  
   (c) Eradication  
   (d) Recovery

   answer: c — Eradication  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Eradication।** Eradicate মানে সমূলে তুলে ফেলা, আর এই ধাপেই আক্রান্ত system থেকে malware মোছা হয়।

   **আগে বেসিকটা বুঝি**

   - **Incident:** নিরাপত্তার কোনো দুর্ঘটনা, যেমন অফিসের computer-এ malware ঢুকে পড়া।
   - **Incident Response:** এমন ঘটনায় কে কী করবে, তার ধাপে ধাপে পরিকল্পনা।

   এটি আগুন নেভানোর মতো। আগে থেকে প্রস্তুত থাকা, আগুন দেখা, ছড়ানো আটকানো, আগুন পুরো নেভানো, ঘর ঠিক করা, শেষে শিক্ষা নেওয়া। SANS-এর পরিচিত ছয় ধাপও ঠিক এমন:

   ![Incident Response-এর ছয় ধাপ: Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned; চতুর্থ ধাপ সবুজে](images/computer-network-security-incident-response-phases-0108.svg)
   *সবুজ ঘরটি দেখুন: malware মোছা হয় ৪ নম্বর ধাপে, ছড়ানো আটকানোর পরে।*

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন, একটি PC-তে malware পাওয়া গেল।

   - ধাপ ১: PC-র network cable খুলে দেওয়া হলো, যেন অন্য PC-তে না ছড়ায়। এটি **Containment**। Malware কিন্তু এখনো ভেতরেই আছে।
   - ধাপ ২: এবার malware মুছে ফেলা হলো এবং যে ফাঁক দিয়ে ঢুকেছিল তা বন্ধ করা হলো। এটিই **Eradication**।
   - ধাপ ৩: Backup থেকে data ফিরিয়ে PC কাজে নামানো হলো। এটি **Recovery**।

   প্রশ্নে আছে "removes malware", তাই উত্তর Eradication।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Preparation ঘটনার আগের কাজ: পরিকল্পনা, training, tool ঠিক রাখা।
   - (b) Containment শুধু আলাদা করে আটকায়, মোছে না। সবচেয়ে বেশি ভুল হয় এখানেই।
   - (d) Recovery মোছার পরের কাজ: system আবার স্বাভাবিকভাবে চালু করা।

   **পরীক্ষার জন্য মনে রাখুন**

   - SANS-এর ছয় ধাপ মনে রাখার শব্দ **PICERL**: Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned।
   - NIST SP 800-61 (Revision 2)-এ চার ধাপ: Preparation; Detection and Analysis; Containment, Eradication and Recovery; Post-Incident Activity।
   - April 2025-এর Revision 3 এই চার ধাপের বদলে CSF 2.0-এর ছয় function ধরে সাজানো: Govern, Identify, Protect, Detect, Respond, Recover।

   </blockquote>
   </details>

3. **Software downloaded from internet and installed that is malicious is called-** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Malware

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Malware।** ক্ষতি করার উদ্দেশ্যে বানানো যেকোনো software-এর সাধারণ নাম malware।

   **আগে বেসিকটা বুঝি**

   শব্দটি দুটি শব্দ জুড়ে তৈরি: **Mal**icious (ক্ষতিকর) + Soft**ware** = **Malware**।

   Malware আলাদা কোনো একটি program নয়, এটি একটি বড় পরিবারের নাম। ফল বললে যেমন আম, কলা সবই বোঝায়, malware বললে virus, worm, Trojan, spyware সবই বোঝায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে তিনটি তথ্য আছে: internet থেকে নামানো, install করা, আর **malicious** (ক্ষতিকর)।
   - ধাপ ২: নামানো বা install করা দোষের নয়, সব software-ই এভাবে আসে। আসল সূত্র হলো "malicious"।
   - ধাপ ৩: ক্ষতিকর software-এর সাধারণ নাম **malware**।

   বাস্তবে এটি প্রায়ই ছদ্মবেশে আসে। যেমন "free game" বা crack করা software নামালেন, আর সঙ্গে ক্ষতিকর code-ও install হয়ে গেল। আপনি নিজেই অনুমতি দিয়েছেন বলে computer বাধা দেয়নি। কাজের software সেজে এভাবে ঢোকা malware-এর নির্দিষ্ট নাম **Trojan horse**। তবে প্রশ্নে "সেজে আসা"-র কথা নেই, তাই সাধারণ নামটিই উত্তর।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | কীভাবে ছড়ায় | চেনার কথা |
   |---|---|---|
   | Virus | অন্য file-এ লেগে | file চালালে ছড়ায় |
   | Worm | network দিয়ে নিজে নিজে | host file লাগে না |
   | Trojan horse | ভালো software সেজে | নিজের copy বানায় না |
   | Spyware | অন্য software-এর সঙ্গে | চুপচাপ তথ্য চুরি করে |
   | Ransomware | ভুয়া email, system-এর দুর্বলতা | file আটকে টাকা চায় |

   - **Bug** malware নয়। Bug হলো অনিচ্ছাকৃত ভুল, malware ইচ্ছা করে বানানো।
   - বাঁচার উপায়: বিশ্বস্ত জায়গা থেকে software নামানো, নিয়মিত update, antivirus।

   </blockquote>
   </details>

4. **Malicious software that is downloaded from the internet and installed is called –** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Malware।** পুরো নাম malicious software, অর্থাৎ যে software ক্ষতি করার জন্যই বানানো।

   **আগে বেসিকটা বুঝি**

   সাধারণ software আপনার কাজে সাহায্য করে। যেমন browser দিয়ে web page দেখেন, calculator দিয়ে হিসাব করেন। **Malicious** মানে "খারাপ উদ্দেশ্যে করা"। যে software চুপচাপ password চুরি করে, file নষ্ট করে বা আপনার উপর নজর রাখে, সেটি malicious software। ছোট করে বলা হয় **malware**।

   **মনে রাখার সহজ উপায়**

   প্রশ্নের ভেতরেই উত্তর লুকানো আছে। "**Mal**icious soft**ware**" থেকে মোটা অংশ দুটি জুড়ে দিলেই **Mal + ware = Malware**।

   একটি ঘটনা ভাবুন। আপনি বিনা পয়সায় একটি video player নামালেন। Install করার পর browser-এ বিজ্ঞাপনে ভরে গেল, আর আপনার টাইপ করা password অন্যের কাছে যেতে লাগল। প্রথম কাজটি যে করে তার নাম adware, দ্বিতীয়টি যে করে সে spyware। আর দুটিকে এক নামে ডাকলে **malware**।

   **পরীক্ষার জন্য মনে রাখুন**

   প্রশ্নের কোন শব্দে কোন উত্তর হবে:

   | প্রশ্নে যা থাকে | উত্তর |
   |---|---|
   | ক্ষতিকর software-এর সাধারণ নাম | **Malware** |
   | useful software সেজে আসে | Trojan horse |
   | অন্য file-এ লেগে ছড়ায় | Virus |
   | network-এ নিজে নিজে ছড়ায় | Worm |
   | file encrypt করে টাকা চায় | Ransomware |
   | গোপনে তথ্য জোগাড় করে | Spyware |

   - Programmer-এর অনিচ্ছাকৃত ভুলকে বলে **bug**, সেটি malware নয়।
   - Malware খুঁজে মুছে ফেলার software হলো **antivirus** বা anti-malware।

   </blockquote>
   </details>

5. **এন্টি ভাইরাস কি?** *[BPSC Instructor 31.10.2022 CMPCT 67 (ET: N/A)]*  
   (ক) সফটওয়্যার  
   (খ) ম্যালওয়্যার  
   (গ) হার্ডওয়্যার  
   (ঘ) সিস্টেম সফটওয়্যার  
   **উত্তর: ক**

   answer: ক — সফটওয়্যার  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) সফটওয়্যার।** Antivirus একটি program, যা computer-কে ক্ষতিকর program থেকে বাঁচায়।

   **আগে বেসিকটা বুঝি**

   - **Hardware:** computer-এর যে অংশ হাত দিয়ে ছোঁয়া যায়, যেমন keyboard, RAM।
   - **Software:** computer-কে দেওয়া নির্দেশের সমষ্টি, ছোঁয়া যায় না। যেমন browser, Windows।
   - **Malware:** ক্ষতি করার জন্য বানানো software।

   Software আবার নানা ভাগে ভাগ হয়। **System software** computer চালায়, যেমন operating system। **Utility software** computer-এর যত্ন নেয়, যেমন backup, file compression আর **antivirus**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Antivirus আপনি download করে install করেন, হাতে ধরতে পারেন না। তাই hardware নয়, software।
   - ধাপ ২: এটি malware খুঁজে বের করে, তারপর মুছে দেয় বা **quarantine**-এ রাখে, মানে আলাদা করে আটকে রাখে।
   - ধাপ ৩: অপশনে (ক) ও (ঘ) দুটিতেই software আছে। Antivirus আসলে utility software। অনেক বই utility-কে system software-এর ভেতরে ধরে, আবার কেউ আলাদা ধরে। কিন্তু "সফটওয়্যার" বললে সব হিসাবেই ঠিক, তাই উত্তর (ক)।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) ম্যালওয়্যার হলো ক্ষতিকর software, antivirus তার শত্রু।
   - (গ) হার্ডওয়্যার ছোঁয়া যায় এমন যন্ত্রাংশ।
   - (ঘ) সিস্টেম সফটওয়্যার বলতে মূলত operating system-জাতীয় software বোঝায়। এই ভাগ নিয়ে বইয়ে মতভেদ আছে, তাই সরাসরি উত্তর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Antivirus দুইভাবে malware ধরে: **signature-based** (চেনা malware-এর ছাপের সঙ্গে মেলানো) ও **heuristic** (সন্দেহজনক আচরণ দেখা)।
   - নতুন malware-এর ছাপ পেতে নিয়মিত **update** লাগে।
   - উদাহরণ: Norton, McAfee, Kaspersky, Avast, AVG, Avira, Bitdefender, Microsoft Defender।
   - "Antivirus কোন ধরনের software?" প্রশ্নে অপশনে **utility software** থাকলে সেটিই বেছে নিন।

   </blockquote>
   </details>

6. **নিচের কোনটি Antivirus নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)]*  
   A) Norton  
   B) MCAfee  
   C) Dr. Solomon toolkit  
   D) Security Point

   answer: D — Security Point  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Security Point।** বাকি তিনটি সত্যিকারের antivirus, কিন্তু Security Point নামে পরিচিত কোনো antivirus নেই।

   **আগে বেসিকটা বুঝি**

   **Antivirus** হলো এমন software, যা virus, worm, Trojan-এর মতো ক্ষতিকর program খুঁজে বের করে এবং সরিয়ে দেয়। এই প্রশ্নে product-এর নাম চেনা ছাড়া আর কিছু লাগে না।

   **মনে রাখার সহজ উপায়**

   তিনটি নামেরই পেছনে একজন করে মানুষ আছেন, তাই মনে রাখা সহজ:

   - **Norton:** Peter Norton-এর নামে। তাঁর company কিনে নেয় Symantec (1990)। এখন এটি Gen Digital-এর।
   - **McAfee:** প্রতিষ্ঠাতা John McAfee-র নামে। প্রশ্নে ছাপা হয়েছে "MCAfee", একই জিনিস।
   - **Dr. Solomon's Anti-Virus Toolkit:** বিলাতের Alan Solomon-এর নামে। বাজারে আসে 1991 সালে। 1998 সালে McAfee-র মালিক Network Associates এটি কিনে নেয়।

   "Security Point"-এর পেছনে এমন কোনো পরিচিত antivirus নেই। নামে "Security" থাকলেই সেটি antivirus হয় না, এটাই এখানে ফাঁদ।

   **বাকি অপশনগুলো কেন ভুল**

   প্রশ্নে চাওয়া হয়েছে কোনটি antivirus **নয়**। তাই যেগুলো antivirus, সেগুলো উত্তর হবে না:

   - (A) Norton একটি antivirus।
   - (B) McAfee একটি antivirus।
   - (C) Dr. Solomon toolkit পুরোনো দিনের antivirus। এখন আর চলে না বলে নামটি অচেনা লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Antivirus | পরিচয় |
   |---|---|
   | Norton, Avast, AVG, Avira | এখন সবই Gen Digital-এর |
   | Kaspersky | Russia |
   | Bitdefender | Romania |
   | ESET NOD32 | Slovakia |
   | Microsoft Defender | Windows-এর সঙ্গেই থাকে |

   - Antivirus **নয়**: WinZip ও WinRAR (file compression), Mozilla Firefox (browser), Adobe Reader (PDF)।
   - **Creeper** program মুছতে বানানো **Reaper**-কে অনেকে প্রথম antivirus বলেন।

   </blockquote>
   </details>

7. **Which of the following is not antivirus software?** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 240 (ET: N/A)], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 510], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 525]*  
   A) Win-pro  
   B) AVG  
   C) McAfee  
   D) Symantec

   answer: A — Win-pro  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Win-pro।** AVG, McAfee আর Symantec antivirus-এর জগতের পরিচিত নাম, Win-pro তা নয়।

   **আগে বেসিকটা বুঝি**

   **Antivirus software** computer-এর file পরীক্ষা করে ক্ষতিকর program খোঁজে, পেলে মুছে দেয় বা আলাদা করে আটকে রাখে। প্রশ্নে চাওয়া হয়েছে কোনটি এই দলের **নয়**। "not" শব্দটি খেয়াল না করলে তাড়াহুড়োয় ভুল হয়।

   **মনে রাখার সহজ উপায়**

   চারটি নাম এক এক করে দেখি:

   | নাম | আসলে কী |
   |---|---|
   | Win-pro | পরিচিত কোনো antivirus নয়; শুনতে "Windows Pro"-র মতো, যা operating system-এর একটি edition |
   | AVG | জনপ্রিয় free antivirus, শুরু Czech Republic-এ |
   | McAfee | John McAfee-র প্রতিষ্ঠিত antivirus company |
   | Symantec | যে company Norton AntiVirus বানাত |

   Symantec নিয়ে একটু দ্বিধা হতে পারে, কারণ এটি company-র নাম। তবে এর পরিচয়ই antivirus (Norton, Symantec Endpoint Protection) দিয়ে। তাই বেমানান নাম একটাই: **Win-pro**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) AVG একটি antivirus। 2016 সালে Avast এটি কিনে নেয়।
   - (C) McAfee একটি antivirus।
   - (D) Symantec antivirus প্রস্তুতকারক।

   **পরীক্ষার জন্য মনে রাখুন**

   - পরিচিত antivirus: Norton, McAfee, Kaspersky, Avast, AVG, Avira, Bitdefender, ESET NOD32, Microsoft Defender।
   - `Win` দিয়ে শুরু হলেই antivirus নয়: **WinZip** ও **WinRAR** file ছোট (compress) করে।
   - Antivirus চেনা malware ধরে **signature** মিলিয়ে, আর অচেনা malware ধরতে চেষ্টা করে **heuristic** দিয়ে, মানে সন্দেহজনক আচরণ দেখে।

   </blockquote>
   </details>

8. **Which of the following is not a malware?** *[Combined Bank Senior Officer (IT) 2018 CMPCT 222 (ET: DU)], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 509], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 525], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1029]*  
   A) Virus  
   B) Worm  
   C) Bug  
   D) Trojan horse

   answer: C — Bug  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Bug।** Bug হলো programmer-এর অনিচ্ছাকৃত ভুল, আর malware বানানো হয় ইচ্ছা করে ক্ষতি করতে।

   **আগে বেসিকটা বুঝি**

   - **Malware** = malicious software। Malicious মানে খারাপ উদ্দেশ্যে করা। অর্থাৎ malware হতে হলে দুটি জিনিস লাগে: সেটি একটি software, আর তার **উদ্দেশ্য** ক্ষতি করা।
   - **Bug** = program-এর ভুল, যার জন্য program ঠিকমতো কাজ করে না। যেমন যোগের জায়গায় ভুলে বিয়োগ লেখা হলে হিসাব ভুল আসবে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনকে একটাই প্রশ্ন করুন: কেউ কি ক্ষতি করার জন্য এটি বানিয়েছে?

   | অপশন | ইচ্ছা করে বানানো ক্ষতিকর program? | Malware? |
   |---|---|---|
   | Virus | হ্যাঁ | হ্যাঁ |
   | Worm | হ্যাঁ | হ্যাঁ |
   | **Bug** | **না, ভুলবশত হয়** | **না** |
   | Trojan horse | হ্যাঁ | হ্যাঁ |

   একটি সম্পর্ক মনে রাখুন। Bug-এর কারণে কখনো program-এ নিরাপত্তার ফাঁক তৈরি হয়, আর malware সেই ফাঁক দিয়ে ঢুকতে পারে। দরজার নষ্ট তালা আর চোর যেমন আলাদা, bug আর malware-ও তেমনি আলাদা।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Virus অন্য file বা program-এ লেগে থাকে, সেটি চালালে ছড়ায়।
   - (B) Worm কোনো file-এ না লেগেই network দিয়ে নিজে নিজে ছড়ায়।
   - (D) Trojan horse ভালো software সেজে ঢোকে, ভেতরে ক্ষতিকর code থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bug খুঁজে ঠিক করার কাজকে বলে **debugging**।
   - **Vulnerability** = এমন দুর্বলতা, যা আক্রমণকারী কাজে লাগাতে পারে। **Exploit** = যে code বা কৌশল সেই দুর্বলতা কাজে লাগায়।
   - 1947 সালে Harvard Mark II computer-এর ভেতরে একটি মথ (পোকা) আটকে থাকতে পাওয়া যায়। Logbook-এ লেখা হয় "first actual case of bug being found"। তবে ত্রুটি অর্থে bug শব্দটি তার আগেও চলত।

   </blockquote>
   </details>

9. **Trojan can be introduced through-** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024]*  
   A) Internet browsing  
   B) Database accessing  
   C) Emails  
   D) Troubleshooting

   answer: C — Emails  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Emails।** Email-এর attachment বা link-এ লুকিয়েই Trojan সবচেয়ে বেশি পরিচিত পথে ঢোকে।

   **আগে বেসিকটা বুঝি**

   গ্রিক গল্পে Troy শহরের লোকেরা একটি বিশাল কাঠের ঘোড়া উপহার ভেবে শহরে ঢোকায়। ভেতরে লুকিয়ে ছিল শত্রু সৈন্য। **Trojan horse** (সংক্ষেপে Trojan) ঠিক এমন malware, মানে ক্ষতিকর software। বাইরে থেকে দেখতে কাজের জিনিস, ভেতরে ক্ষতিকর code।

   এর একটি বড় বৈশিষ্ট্য: virus বা worm নিজের copy বানিয়ে ছড়ায়, Trojan **তা পারে না**। তাই user-কে ঠকিয়ে তার হাতেই file-টি খোলাতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Trojan-কে ঢুকতে হলে একটি file আপনার কাছে পৌঁছাতে হবে, আর আপনাকে সেটি চালাতে হবে।
   - ধাপ ২: Email-এ দুটিই সহজ। যেমন "আপনার বিল" লেখা একটি email এল, সঙ্গে `invoice.pdf.exe` নামের file। দেখতে PDF, আসলে শেষের `.exe` বলছে এটি একটি program।
   - ধাপ ৩: আপনি click করলেই Trojan install হয়ে যায়। তাই উত্তর **Emails**।

   Internet browsing থেকেও Trojan আসতে পারে, যদি ভুয়া site থেকে কিছু download করে চালান। সেই হিসাবে (A) পুরো অসম্ভব নয়। তবে বইয়ের প্রচলিত উত্তর email, কারণ সেখানে ক্ষতিকর file-টি সরাসরি আপনার হাতে তুলে দেওয়া হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Internet browsing: শুধু page দেখলে সাধারণত Trojan বসে না, কিছু নামিয়ে চালাতে হয়।
   - (B) Database accessing: database-এর data পড়া বা লেখায় নতুন program install হয় না।
   - (D) Troubleshooting: সমস্যা খুঁজে ঠিক করার কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Trojan নিজের copy বানায় **না**। Virus ও worm বানায়।
   - **Backdoor Trojan** আক্রমণকারীকে দূর থেকে ঢোকার গোপন পথ করে দেয়। **Banker Trojan** bank-এর তথ্য চুরি করে। **Downloader** আরও malware নামায়।
   - মানুষকে ঠকিয়ে কাজ করানোর কৌশলকে বলে **social engineering**, ভুয়া email দিয়ে করলে **phishing**।

   </blockquote>
   </details>

10. **Elaboration of VIRUS is ------------** *[NPU PreliAna clouditorg exam], [Sonali Bank Ltd. Senior Officer (IT/ICT) 2013 NPU PreliAna 510], [Sonali Bank Ltd. Senior Officer (IT/ICT) 2013 NPU PreliAna 525], [Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) Versatile Information Research Under Seize  
   (b) Vital Information Resources Under Seize.  
   (c) Volume of information Resource under Seize  
   (d) Video Information Resource Under Seize

   answer: b — Vital Information Resources Under Seize.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Vital Information Resources Under Seize।** পরীক্ষার বইগুলোতে VIRUS-এর এই পূর্ণরূপটিই প্রচলিত।

   **আগে বেসিকটা বুঝি**

   **Computer virus** একটি ক্ষতিকর program। এটি অন্য file বা program-এর সঙ্গে লেগে থাকে, আর সেটি চালালে নিজের copy বানিয়ে আরও file-এ ছড়ায়।

   পূর্ণরূপটির শব্দগুলোর মানে:

   | অক্ষর | শব্দ | মানে |
   |---|---|---|
   | V | Vital | অতি জরুরি |
   | I | Information | তথ্য |
   | R | Resources | সম্পদ |
   | U | Under | অধীনে |
   | S | Seize | দখল করা |

   সব মিলিয়ে দাঁড়ায় "জরুরি তথ্যসম্পদ দখলে"।

   **মনে রাখার সহজ উপায়**

   Virus কী করে, সেটা ভাবুন: আপনার **vital** (জরুরি) তথ্য দখল করে। তাই প্রথম শব্দ **Vital**। চার অপশনের প্রথম শব্দ আলাদা, কাজেই এই একটি শব্দ মনে রাখলেই উত্তর বের হয়।

   একটি সত্য কথাও জেনে রাখুন। Virus শব্দটি আসলে কোনো সংক্ষেপ নয়, এসেছে জীববিজ্ঞানের virus থেকে। 1983 সালে Fred Cohen-এর experiment দেখে তাঁর শিক্ষক **Leonard Adleman** এমন program-কে virus বলার পরামর্শ দেন। পূর্ণরূপটি পরে অক্ষর মিলিয়ে বানানো। কিছু বইয়ে শেষ শব্দ **Siege** (অবরোধ), যা ইংরেজি ব্যাকরণে বেশি মানানসই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Versatile (বহুমুখী) আর Research: দুটি শব্দই ভুল।
   - (c) Volume of: প্রথম শব্দ ভুল, বাড়তি "of"-ও আছে।
   - (d) Video: virus শুধু video নিয়ে কাজ করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - VIRUS = **Vital Information Resources Under Seize** (বা Siege)।
   - Computer virus নামের সঙ্গে জড়িত: **Fred Cohen** ও **Leonard Adleman**, 1983।
   - Virus ছড়াতে host file লাগে, **worm**-এর লাগে না।

   </blockquote>
   </details>

11. **Computer virus is a ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. Animal  
   b. Hardware  
   c. Program  
   d. Machine

   answer: c — Program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Program।** Computer virus মানুষের লেখা একটি program, যা নিজের copy বানিয়ে এক file থেকে আরেক file-এ ছড়ায়।

   **আগে বেসিকটা বুঝি**

   **Program** মানে computer-কে দেওয়া ধাপে ধাপে নির্দেশ। Calculator-ও program, game-ও program। Virus-ও তা-ই, পার্থক্য শুধু উদ্দেশ্যে: এর নির্দেশগুলো ক্ষতি করার জন্য লেখা।

   **এবার প্রশ্নটা সমাধান করি**

   Virus কীভাবে কাজ করে দেখলেই বোঝা যায় এটি program:

   - ধাপ ১: Virus-এর code একটি **host**-এর ভেতরে ঢুকে থাকে। Host মানে আশ্রয়দাতা, যেমন একটি `.exe` file বা macro-ওয়ালা document।
   - ধাপ ২: আপনি file-টি চালালে virus-এর code-ও চলে।
   - ধাপ ৩: সেই code অন্য file-এ নিজের copy বসায়। পাশাপাশি file মোছার মতো ক্ষতিও করতে পারে। এই ক্ষতিকর অংশের নাম **payload**।

   চলা, copy করা, মোছা, সবই নির্দেশ মেনে হচ্ছে। তাই virus একটি **program**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Animal: নামটি জীববিজ্ঞানের virus থেকে নেওয়া, কিন্তু computer virus জীবন্ত কিছু নয়।
   - (b) Hardware: যন্ত্রাংশ ছোঁয়া যায়, virus শুধু code।
   - (d) Machine: virus machine-এর **ভেতরে** চলে, নিজে machine নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Host file লাগে? | নিজের copy বানায়? |
   |---|---|---|
   | Virus | হ্যাঁ | হ্যাঁ |
   | Worm | না | হ্যাঁ |
   | Trojan horse | না, নিজেই ভালো software সাজে | না |

   - একই প্রশ্ন "software" অপশন দিয়েও আসে, উত্তর তখন **software**।
   - Virus খোঁজে ও সরায় **antivirus**।

   </blockquote>
   </details>

12. **What is a Computer Virus?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) Hardware  
   B) Software  
   C) Microorganism  
   D) Non-living cell

   answer: B — Software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Software।** Computer virus আসলে code দিয়ে লেখা একটি ক্ষতিকর software।

   **আগে বেসিকটা বুঝি**

   Computer-এ দুই ধরনের জিনিস থাকে:

   - **Hardware:** যা ছোঁয়া যায়, যেমন keyboard, RAM, hard disk।
   - **Software:** যা ছোঁয়া যায় না, শুধু নির্দেশ বা code। যেমন Windows, browser।

   Software ক্ষতি করার জন্য বানানো হলে তাকে বলে **malware**। Virus হলো malware-এর একটি ধরন, যা অন্য file-এ লেগে নিজের copy ছড়ায়।

   সম্পর্কটা এমন: **Software → Malware → Virus**। অর্থাৎ সব virus-ই software, কিন্তু সব software virus নয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Virus কি হাত দিয়ে ছোঁয়া যায়? না। তাই hardware নয়।
   - ধাপ ২: Virus কি জীব? না। একজন programmer এটি লেখেন। তাই (C) ও (D) দুটিই বাদ।
   - ধাপ ৩: Virus code হিসেবে disk-এ থাকে, চালালে কাজ করে। এটাই **software**-এর পরিচয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Hardware: virus hardware-এ জমা থাকতে পারে, কিন্তু নিজে hardware নয়।
   - (C) Microorganism মানে খালি চোখে দেখা যায় না এমন জীব, যেমন bacteria। নামের মিলের কারণেই এই ফাঁদ।
   - (D) Non-living cell: cell জীবদেহের অংশ, এর সঙ্গে computer-এর সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - জীবের virus আর computer virus-এর মিল: দুটিই ছড়াতে একটি **host** (আশ্রয়) লাগে, আর দুটিই নিজের copy বানায়।
   - Virus ছড়ায় আক্রান্ত file চালালে; USB drive বা email attachment দিয়ে সেই file এক computer থেকে আরেকটিতে যায়।
   - **Worm** host ছাড়াই network দিয়ে ছড়ায়।
   - "Virus কী?" প্রশ্নে অপশন ভেদে উত্তর **program** বা **software**, দুটোর অর্থ এখানে এক।

   </blockquote>
   </details>

## Web Security Vulnerabilities (7)

1. **The most effective primary defense against SQL injection is:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 772]*  
   (a) Parameterized queries  
   (b) Longer passwords  
   (c) Longer session timeouts  
   (d) Disabling cookies

   answer: a — Parameterized queries  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Parameterized queries।** এতে user যা-ই লিখুক, database তা শুধু data হিসেবে নেয়, command হিসেবে চালায় না।

   **আগে বেসিকটা বুঝি**

   - **SQL:** database-এর সঙ্গে কথা বলার ভাষা। একটি SQL command-কে বলে **query**।
   - **SQL injection:** login বা search box-এ সাধারণ লেখার বদলে SQL code লিখে দেওয়া, যেন database সেটি চালিয়ে ফেলে।

   এটা হয় কেন? অনেক program user-এর লেখা আর নিজের query একসঙ্গে জুড়ে একটি লেখা বানায়। তখন database আর বুঝতে পারে না কোনটা programmer-এর লেখা, কোনটা user-এর।

   ![একই input দুইভাবে: লেখা জোড়া দিলে শর্ত সবসময় সত্য হয়ে যায়, parameterized query-তে input শুধু একটি মান থাকে](images/computer-network-security-parameterized-query-0119.svg)
   *লাল আর সবুজ ঘরে একই input দেখুন: একটিতে সে code হয়ে গেছে, অন্যটিতে শুধু মান।*

   **এবার প্রশ্নটা সমাধান করি**

   ```java
   PreparedStatement ps = con.prepareStatement(
       "SELECT * FROM users WHERE name = ?");
   ps.setString(1, userName);
   ```

   - ধাপ ১: আগে query-র কাঠামো ঠিক করা হয়। যেখানে মান বসবে, সেখানে থাকে `?`।
   - ধাপ ২: User-এর লেখা আলাদা করে পাঠানো হয় `setString` দিয়ে।
   - ধাপ ৩: কাঠামো আগেই ঠিক হয়ে গেছে, তাই লেখার ভেতরে `OR '1'='1'` থাকলেও তা আর query বদলাতে পারে না।

   সমস্যার গোড়াতেই সমাধান হয় বলে OWASP (web নিরাপত্তার পরিচিত সংস্থা) একে এক নম্বর প্রতিরক্ষা বলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Longer passwords অনুমান করা কঠিন করে। কিন্তু injection password ছাড়াই ঢুকতে পারে।
   - (c) Session timeout মানে কতক্ষণ পরে login শেষ হবে। বাড়ালে বরং ঝুঁকি বাড়ে।
   - (d) Cookie বন্ধ করলে query বানানোর নিয়ম বদলায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Parameterized query-র আরেক নাম **prepared statement**।
   - Table বা column-এর নাম `?` দিয়ে দেওয়া যায় না। সেখানে **allow-list** লাগে, মানে আগে থেকে ঠিক করা নামের তালিকা।
   - Input validation ভালো, তবে **বাড়তি** স্তর, parameterized query-র বিকল্প নয়।
   - **Least privilege:** application-এর database account-কে শুধু দরকারি অনুমতি দিন, যেন আক্রমণ হলেও ক্ষতি কম হয়।

   </blockquote>
   </details>

2. **Which attack tricks a browser into sending an authenticated request?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 786]*  
   (a) XSS  
   (b) CSRF  
   (c) DDoS  
   (d) Brute force

   answer: b — CSRF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) CSRF।** CSRF আপনার login করা browser-কে দিয়ে আপনার অজান্তে request পাঠিয়ে নেয়।

   **আগে বেসিকটা বুঝি**

   - **Request:** browser কোনো site-কে যা করতে বলে, যেমন "এই page দাও" বা "এই টাকা পাঠাও"।
   - **Session cookie:** login করার পর site আপনার browser-এ একটি ছোট চিহ্ন রাখে, হাতে মারা সিলের মতো। পরের প্রতিটি request-এ browser **নিজে থেকেই** এটি জুড়ে দেয়। এটি দেখেই site বোঝে যে request-টি আপনার।
   - **Authenticated request:** যে request-এর সঙ্গে এই login-এর প্রমাণ আছে।

   **CSRF** = Cross-Site Request Forgery। Cross-site মানে অন্য site থেকে, request forgery মানে নকল request।

   ![CSRF-এর তিন ধাপ: bank-এ login করে cookie পাওয়া, ফাঁদের page খোলা, তারপর browser নিজেই cookie-সহ bank-এ নকল request পাঠায়](images/computer-network-security-csrf-steps-0120.svg)
   *লাল তীরটি দেখুন: request যাচ্ছে আপনার browser থেকেই, সঙ্গে আসল cookie।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি bank-এর site-এ login করলেন, cookie রয়ে গেল।
   - ধাপ ২: Logout না করে অন্য tab-এ একটি ফাঁদের page খুললেন। সেখানে লুকানো form আছে।
   - ধাপ ৩: Form-টি bank-এ "টাকা পাঠাও" request পাঠায়। Browser অভ্যাসমতো cookie জুড়ে দেয়। Bank ভাবে আপনিই পাঠিয়েছেন।

   "Tricks a browser" আর "authenticated request" দুটি কথাই CSRF-এর সংজ্ঞা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) XSS (Cross-Site Scripting) বিশ্বস্ত site-এর page-এ ক্ষতিকর **script** ঢুকিয়ে দেয়, যা অন্যদের browser-এ চলে। নাম কাছাকাছি বলে গুলিয়ে যায়।
   - (c) DDoS অনেক computer থেকে একসঙ্গে এত request পাঠায় যে site অচল হয়ে পড়ে।
   - (d) Brute force একের পর এক password চেষ্টা করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - CSRF-এ site বিশ্বাস করে **browser**-কে; XSS-এ user বিশ্বাস করে **site**-কে।
   - ঠেকানোর উপায়: **CSRF token** (প্রতিটি form-এ গোপন এলোমেলো মান, যা অন্য site জানে না) এবং cookie-তে **SameSite** setting।
   - Site-এ XSS থাকলে CSRF-এর সব প্রতিরক্ষা ভেঙে যেতে পারে।

   </blockquote>
   </details>

3. **If data is stored in a SQL database, which attack is possible to hack the data?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 526], [Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 816]*  
   (a) Phishing Attack  
   (b) SQL Injection Attack  
   (c) DDoS Attack  
   (d) Man-in-the-Middle Attack

   answer: b — SQL Injection Attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SQL Injection Attack।** SQL database-এর নিজের ভাষা SQL ব্যবহার করেই এই আক্রমণ data বের করে আনে।

   **আগে বেসিকটা বুঝি**

   - **Database:** সাজিয়ে রাখা data-র ভাণ্ডার। SQL database-এ data থাকে table-এ।
   - **SQL:** সেই table থেকে data পড়া, বদলানো, মোছার ভাষা।
   - Website সরাসরি আপনাকে database-এ ঢুকতে দেয় না। আপনি box-এ কিছু লেখেন, website তা দিয়ে SQL query বানিয়ে database-কে দেয়।

   **Injection** মানে ভেতরে ঢুকিয়ে দেওয়া। Box-এ SQL code ঢুকিয়ে দেওয়াই **SQL injection**।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন, একটি দোকানের site-এ পণ্যের নাম লিখে খোঁজা যায়।

   ![আক্রমণকারী form-এ UNION SELECT লিখে জমা দেয়, database থেকে সব username ও password বের হয়ে আসে](images/computer-network-security-sql-injection-flow.webp)
   *দেখুন, form দিয়ে যে লেখাটি ঢুকেছে তাতেই SQL command আছে।*

   - ধাপ ১: আক্রমণকারী পণ্যের নামের বদলে `UNION SELECT` দিয়ে code লেখে। `UNION` দুটি query-র ফল জোড়া দেয়।
   - ধাপ ২: Website না দেখেই তা নিজের query-র সঙ্গে জুড়ে দেয়।
   - ধাপ ৩: Database পণ্যের তালিকার সঙ্গে `users` table-এর username ও password-ও দিয়ে দেয়।

   প্রশ্নে বলা হয়েছে data আছে **SQL database**-এ এবং সেই **data** হাতানো হবে। দুটিই সরাসরি মেলে SQL injection-এর সঙ্গে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Phishing ভুয়া email বা site দিয়ে **মানুষকে** ঠকায়, database-কে নয়।
   - (c) DDoS অনেক request পাঠিয়ে site অচল করে। Data চুরি করে না।
   - (d) Man-in-the-Middle দুই পক্ষের **মাঝপথে** বসে যাওয়া-আসার data দেখে। জমা রাখা data-তে হাত দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - SQL injection দিয়ে login এড়ানো, গোপন data পড়া, data বদলানো বা মোছা যায়।
   - সেরা প্রতিরক্ষা **parameterized query** (prepared statement)।
   - দুর্বলতাটা database-এর নয়, যে application অসাবধানে query বানায় তার।

   </blockquote>
   </details>

4. **SQL ইনজেকশন Attack কি এবং এটি কিভাবে ক্ষতি করে?** *[Petrobangla Sub-Assistant Engineer 07.06.2024 CMPCT 476 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর:** SQL injection হলো input box-এ SQL code লিখে database-কে দিয়ে নিজের command চালিয়ে নেওয়া। এতে login এড়ানো, data চুরি, data বদলানো এমনকি পুরো table মুছে ফেলাও সম্ভব।

   **আগে বেসিকটা বুঝি**

   **SQL** হলো database-এর সঙ্গে কথা বলার ভাষা। Website-এর login page সাধারণত এমন একটি query চালায়:

   ```sql
   SELECT * FROM users
   WHERE username = 'INPUT1' AND password = 'INPUT2';
   ```

   এর মানে, `users` table থেকে সেই row দাও যেখানে username ও password দুটিই মেলে। `INPUT1` আর `INPUT2`-এর জায়গায় বসে আপনার লেখা। কোনো row পাওয়া গেলে site আপনাকে ঢুকতে দেয়।

   Program যদি আপনার লেখা পরীক্ষা না করে সরাসরি জুড়ে দেয়, সেখানেই বিপদ।

   **এবার প্রশ্নটা সমাধান করি**

   আক্রমণকারী username দিল `admin`, আর password-এর ঘরে লিখল `' OR '1'='1`। Query দাঁড়াল:

   ```sql
   SELECT * FROM users
   WHERE username = 'admin' AND password = '' OR '1'='1';
   ```

   - ধাপ ১: লেখার প্রথম `'` চিহ্নটি password-এর ঘর আগেই বন্ধ করে দিল। পরের অংশ তাই SQL code হয়ে গেল।
   - ধাপ ২: SQL-এ `AND` আগে হিসাব হয়, `OR` পরে। `username = 'admin' AND password = ''` মিথ্যা।
   - ধাপ ৩: কিন্তু `'1'='1'` সবসময় সত্য। মিথ্যা `OR` সত্য = **সত্য**, তাও প্রতিটি row-এর জন্য।
   - ধাপ ৪: সব user-এর row বের হলো। Password না জেনেই আক্রমণকারী ঢুকে গেল।

   **কীভাবে ক্ষতি করে**

   | ক্ষতি | উদাহরণ |
   |---|---|
   | Login এড়ানো | password ছাড়া admin হিসেবে ঢোকা |
   | তথ্য চুরি | password, email, bank-এর তথ্য পড়া |
   | তথ্য বদলানো | result বা টাকার হিসাব পাল্টে দেওয়া |
   | তথ্য মোছা | `DROP TABLE users;` চালিয়ে table মুছে ফেলা |
   | প্রতিষ্ঠানের ক্ষতি | সেবা বন্ধ, সুনাম নষ্ট, আইনি ঝামেলা |

   **পরীক্ষার জন্য মনে রাখুন**

   - ঠেকানোর প্রধান উপায় **parameterized query** বা prepared statement: query আর মান আলাদা পাঠানো হয়।
   - বাড়তি সুরক্ষা: **input validation**, database account-কে কম অনুমতি দেওয়া (least privilege), আর user-কে database-এর error না দেখানো।
   - লিখিত পরীক্ষায় সংজ্ঞা, উপরের query-র উদাহরণ, ক্ষতি ও প্রতিকার, এই চার অংশে উত্তর সাজান।

   </blockquote>
   </details>

5. **How can we prevent SQL Injection Attack?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) Show the database error to the users  
   b) Use input validation  
   c) Use the user input directly  
   d) Do not remove potential malicious code

   answer: b — Use input validation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Use input validation।** User যা লিখেছে তা ব্যবহারের আগে পরীক্ষা করলে SQL code ঢোকার সুযোগ কমে যায়।

   **আগে বেসিকটা বুঝি**

   - **SQL injection:** box-এ সাধারণ লেখার বদলে SQL code লিখে দেওয়া, যাতে database সেটি চালায়।
   - **Input validation:** input নেওয়ার আগে দেখা, যেমনটা হওয়ার কথা তেমনটাই আছে কি না।

   গেটের দারোয়ানের কথা ভাবুন। তার হাতে অতিথির তালিকা আছে, নাম না মিললে ঢুকতে দেয় না। এই "যা অনুমোদিত শুধু তা-ই নাও" পদ্ধতির নাম **allow-list**।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন, একটি box-এ student ID চাওয়া হয়েছে, যা শুধু সংখ্যা হওয়ার কথা।

   | Input | শুধু সংখ্যা? | ফল |
   |---|---|---|
   | `1052` | হ্যাঁ | নেওয়া হলো |
   | `1052 OR 1=1` | না, অক্ষর ও চিহ্ন আছে | ফিরিয়ে দেওয়া হলো |

   - ধাপ ১: দ্বিতীয় input query-তে গেলে `OR 1=1`-এর কারণে সব student-এর তথ্য বের হয়ে আসত।
   - ধাপ ২: Validation তাকে database পর্যন্ত যেতেই দেয়নি।
   - ধাপ ৩: অপশনগুলোর মধ্যে এটিই একমাত্র প্রতিরোধ, বাকি তিনটি বিপদ বাড়ায়।

   তবে জেনে রাখুন, validation একা যথেষ্ট নয়। যেমন O'Brien নামে `'` চিহ্ন থাকে, তাকে তো ফেরানো যায় না। তাই সবচেয়ে শক্ত প্রতিরক্ষা **parameterized query**, validation তার সঙ্গে বাড়তি স্তর। এটি অপশনে থাকলে সেটিই বেছে নিতেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Database error দেখালে আক্রমণকারী table ও column-এর নাম জেনে যায়।
   - (c) Input সরাসরি query-তে বসানোই SQL injection-এর মূল কারণ।
   - (d) ক্ষতিকর code না সরানো মানে দরজা খোলা রাখা।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রতিরোধের ক্রম: **parameterized query** আগে, তারপর input validation, তারপর least privilege।
   - User-কে দেখান সাধারণ বার্তা ("কিছু একটা সমস্যা হয়েছে"), আসল error রাখুন log file-এ।
   - Validation শুধু browser-এ করলে হবে না, **server**-এও করতে হবে। Browser-এর পরীক্ষা সহজেই এড়ানো যায়।

   </blockquote>
   </details>

6. **A database can be hacked by-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 CMPCT 110 (ET: N/A)]*  
   a) Exploiting weak passwords  
   b) SQL Injection  
   c) Delivering a Trojan  
   d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All of the above।** তিনটিই database-এ ঢোকার আলাদা আলাদা আসল পথ।

   **আগে বেসিকটা বুঝি**

   **Database hack** মানে অনুমতি ছাড়া database-এর data পড়া, বদলানো বা মোছা। Database-কে একটি সিন্দুকঘর ভাবুন। চোর ঢুকতে পারে তিনভাবে: চাবি জোগাড় করে, কর্মচারীকে ভুল নির্দেশ দিয়ে, বা আগে থেকে ভেতরে নিজের লোক ঢুকিয়ে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশন আলাদা করে যাচাই করি:

   | পথ | সিন্দুকঘরের গল্পে | আসলে যা হয় |
   |---|---|---|
   | Weak password | চাবি অনুমান করা | `admin123`-এর মতো password বারবার চেষ্টা করে মিলিয়ে ফেলা (**brute force**) |
   | SQL Injection | কর্মচারীকে ভুল নির্দেশ | website-এর box-এ SQL code লিখে database-কে দিয়ে চালানো |
   | Trojan | ভেতরে নিজের লোক | কাজের software সেজে admin-এর PC-তে ঢুকে password চুরি বা গোপন পথ খোলা |

   - ধাপ ১: তিনটিই বাস্তবে ঘটে।
   - ধাপ ২: তাই শুধু একটি বাছলে উত্তর অসম্পূর্ণ থাকে। উত্তর **All of the above**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a), (b), (c) প্রতিটিই সত্য, কিন্তু একা কোনোটি পুরো উত্তর নয়। "All of the above" থাকলে আর অন্তত দুটি অপশন নিশ্চিত সত্য হলে সেটিই উত্তর।

   **পরীক্ষার জন্য মনে রাখুন**

   | আক্রমণ | প্রতিরোধ |
   |---|---|
   | Weak password | লম্বা password, **2FA**, কয়েকবার ভুল হলে account lock |
   | SQL injection | **parameterized query**, input validation |
   | Trojan | অচেনা file না খোলা, antivirus, নিয়মিত update |

   - **Dictionary attack** হলো প্রচলিত password-এর তালিকা ধরে চেষ্টা করা; brute force সব সম্ভাব্য মান চেষ্টা করে।
   - যে পথেই ঢুকুক ক্ষতি কমাতে: কম অনুমতি (**least privilege**), data encrypt করে রাখা, আর নিয়মিত backup।

   </blockquote>
   </details>

7. **Which tool could be used for detecting vulnerability through SQL injection?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [NPU PreliAna clouditorg exam], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1042], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015], [NPU PreliAna 510], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)]*  
   A) nmap  
   B) metasploit  
   C) bit defender  
   D) UML

   answer: B — metasploit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) metasploit।** Metasploit দিয়ে নিজের system-এ পরীক্ষামূলক আক্রমণ চালিয়ে SQL injection-এর মতো দুর্বলতা খোঁজা যায়।

   **আগে বেসিকটা বুঝি**

   - **Vulnerability:** system-এর দুর্বল জায়গা, যা দিয়ে আক্রমণকারী ঢুকতে পারে।
   - **SQL injection:** website-এর box-এ SQL code লিখে database-কে দিয়ে চালানো।
   - **Penetration testing:** মালিকের অনুমতি নিয়ে hacker-এর মতো আক্রমণ করে দেখা, কোথায় ফাঁক আছে। নিজের বাড়ির তালা নিজেই ভাঙার চেষ্টা করে দেখার মতো।

   **Metasploit** হলো penetration testing-এর একটি জনপ্রিয় framework, দেখাশোনা করে Rapid7। এতে নানা কাজের জন্য তৈরি ছোট ছোট অংশ থাকে, যাদের বলে **module**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাই এমন tool, যা SQL injection পরীক্ষা করতে পারে।
   - ধাপ ২: Metasploit-এ এর জন্যই module আছে, যেমন `error_sql_injection` ও `blind_sql_query`। এরা website-এ পরীক্ষার input পাঠিয়ে উত্তর দেখে বোঝে ফাঁক আছে কি না।
   - ধাপ ৩: তাই অপশনগুলোর মধ্যে প্রচলিত উত্তর **metasploit**।

   সততার সঙ্গে একটি কথা: nmap-এও `http-sql-injection` নামে একটি script আছে, যা সরল ধরনের SQL injection খুঁজতে পারে। তবে nmap-এর মূল কাজ port খোঁজা, তাই পরীক্ষায় metasploit-ই ধরা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) nmap মূলত network scanner। কোন computer চালু, কোন port খোলা, তা দেখে।
   - (C) bit defender একটি antivirus। Malware ধরে, website-এর code পরীক্ষা করে না।
   - (D) UML (Unified Modeling Language) software-এর নকশা আঁকার ভাষা, নিরাপত্তার tool নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Tool | কাজ |
   |---|---|
   | **sqlmap** | SQL injection খোঁজা ও পরীক্ষার বিশেষ tool; অপশনে থাকলে এটিই সেরা উত্তর |
   | Metasploit | penetration testing framework |
   | nmap | host ও port scan |
   | Wireshark | network-এর packet ধরে দেখা |
   | Burp Suite | web application পরীক্ষা |

   </blockquote>
   </details>

## Cyber Ethics & Cyber Law (7)

1. **What are computer crimes conducted using the Internet called?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 526], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 824]*  
   (a) Cyber Crimes  
   (b) Computer Hardware Crimes  
   (c) Software Errors  
   (d) Network Maintenance

   answer: a — Cyber Crimes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Cyber Crimes।** Computer ও Internet ব্যবহার করে করা অপরাধকে cyber crime বলে।

   **আগে বেসিকটা বুঝি**

   - **Cyber** শব্দটি দিয়ে computer, network আর Internet-এর জগৎ বোঝায়।
   - **Crime** মানে অপরাধ, অর্থাৎ আইন ভাঙা।

   দুটি মিলে **cyber crime**। এতে computer বা network থাকে দুই ভূমিকার যেকোনো একটিতে:

   | ভূমিকা | মানে | উদাহরণ |
   |---|---|---|
   | হাতিয়ার (tool) | computer দিয়ে অপরাধ করা | অনলাইনে ভুয়া দোকান খুলে টাকা নেওয়া |
   | লক্ষ্য (target) | computer-এর উপরই আক্রমণ | server hack করা, malware ছড়ানো |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি সূত্র: এটি **crime**, আর হচ্ছে **Internet** দিয়ে।
   - ধাপ ২: (c) আর (d) কোনো অপরাধই নয়, তাই বাদ।
   - ধাপ ৩: (b)-তে crime শব্দ আছে, কিন্তু hardware নিয়ে। Internet-এর সঙ্গে মেলে শুধু **Cyber Crimes**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Computer Hardware Crimes প্রচলিত কোনো নাম নয়। Laptop চুরি সাধারণ চুরি, সেখানে Internet লাগে না।
   - (c) Software Errors মানে bug, programmer-এর অনিচ্ছাকৃত ভুল।
   - (d) Network Maintenance হলো network সচল রাখার বৈধ কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Hacking:** অনুমতি ছাড়া system-এ ঢোকা।
   - **Phishing:** ভুয়া email বা site দিয়ে password, card-এর তথ্য হাতানো।
   - **Identity theft:** অন্যের ব্যক্তিগত তথ্য চুরি করে তার পরিচয়ে কাজ করা।
   - **Cyberbullying:** online-এ কাউকে হয়রানি করা।
   - **Cyber crime** আইন ভাঙা; **cyber ethics** নৈতিক আচরণ; **cyber law** এসব অপরাধের আইন।

   </blockquote>
   </details>

2. **Which of the following describes investigating moral conduct concerning the digital media landscape?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 13 (ET: BIBM)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 2024 NPU PreliAna 525], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 895], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 501 (ET: ANZA)]*  
   (a) Cyber law  
   (b) Cyber safety  
   (c) Cyber ethics  
   (d) Cyber security

   answer: c — Cyber ethics  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Cyber ethics।** Digital জগতে কোন আচরণ নৈতিক আর কোনটি নয়, তা নিয়ে ভাবনা ও আলোচনাই cyber ethics।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের কঠিন ইংরেজিটা আগে ভাঙি:

   - **investigating** = খুঁটিয়ে দেখা
   - **moral conduct** = নৈতিক আচরণ, মানে কোনটা উচিত, কোনটা অনুচিত
   - **digital media landscape** = Internet, social media-সহ পুরো digital জগৎ

   অর্থাৎ প্রশ্নটি হলো: digital জগতে মানুষের উচিত-অনুচিত নিয়ে পড়াশোনাকে কী বলে?

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "moral" শব্দটির ইংরেজি প্রতিশব্দ **ethics** (নীতিশাস্ত্র)।
   - ধাপ ২: Digital জগৎ বোঝাতে বসে **cyber**।
   - ধাপ ৩: দুটি মিলে **Cyber ethics**।

   একটি উদাহরণ দিয়ে চারটির পার্থক্য দেখুন। বন্ধুর ছবি না বলে online-এ দেওয়া নিয়ে চার রকম প্রশ্ন হতে পারে:

   | বিষয় | প্রশ্নটা কী |
   |---|---|
   | **Cyber ethics** | কাজটা কি **উচিত** হলো? |
   | Cyber law | কাজটা কি **আইন** ভাঙল? শাস্তি কী? |
   | Cyber safety | আমি কীভাবে **নিজেকে** নিরাপদ রাখব? |
   | Cyber security | account ও server কীভাবে **hack** থেকে বাঁচাব? |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Cyber law সরকারের বানানো নিয়ম, ভাঙলে শাস্তি হয়। Ethics ভাঙলে সবসময় শাস্তি হয় না।
   - (b) Cyber safety হলো online-এ নিরাপদ থাকার অভ্যাস, যেমন অচেনা কাউকে ঠিকানা না দেওয়া।
   - (d) Cyber security হলো system, network ও data রক্ষার প্রযুক্তি ও ব্যবস্থা।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে **moral, right or wrong, conduct** থাকলে উত্তর ethics। **Legal, punishment** থাকলে law। **Protect systems** থাকলে security।
   - Cyber ethics-এর বিষয়: privacy, অন্যের লেখা নিজের নামে না চালানো (plagiarism), pirated software ব্যবহার না করা, online-এ সম্মান দেখানো।

   </blockquote>
   </details>

3. **What are hackers who find bugs and vulnerabilities called?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** White hat hacker.

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: White hat hacker।** এরা মালিকের অনুমতি নিয়ে system-এর দুর্বলতা খোঁজে, যাতে তা ঠিক করা যায়।

   **আগে বেসিকটা বুঝি**

   - **Bug:** program-এর ভুল।
   - **Vulnerability:** এমন দুর্বলতা, যা দিয়ে আক্রমণকারী ঢুকতে পারে।
   - **Hacker:** যে system-এর ভেতরের খুঁটিনাটি বুঝে তাতে ঢোকার পথ বের করতে পারে। সব hacker অপরাধী নয়।

   কে ভালো, কে খারাপ, তা ঠিক হয় দুটি প্রশ্নে: **অনুমতি আছে কি?** আর **উদ্দেশ্য কী?**

   | ধরন | অনুমতি | উদ্দেশ্য |
   |---|---|---|
   | **White hat** | আছে | দুর্বলতা খুঁজে ঠিক করানো |
   | Black hat | নেই | চুরি, ক্ষতি, টাকা |
   | Grey hat | নেই | সাধারণত ক্ষতি করা নয়; কখনো জানিয়ে দেয়, কখনো পারিশ্রমিক চায় |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে কাজটা হলো bug ও vulnerability **খুঁজে বের করা**, চুরি বা ক্ষতির কথা নেই।
   - ধাপ ২: Company-রা এই কাজের জন্য লোক রাখে, যারা অনুমতি নিয়ে আক্রমণ করে দেখে। এর নাম **penetration testing**।
   - ধাপ ৩: এদেরই বলে **White hat hacker** বা **ethical hacker**।

   Black hat-ও vulnerability খোঁজে, তবে নিজের লাভে কাজে লাগাতে। তাই শুধু "খোঁজা" নয়, উদ্দেশ্যটাও মাথায় রাখুন।

   **পরীক্ষার জন্য মনে রাখুন**

   - White hat = **ethical hacker**। Black hat-কে অনেক বইয়ে **cracker** বলে।
   - **Bug bounty:** bug খুঁজে জানালে company পুরস্কার দেয়, এমন কর্মসূচি।
   - **Script kiddie:** অন্যের বানানো tool চালায়, নিজের দক্ষতা কম।
   - **Hacktivist:** রাজনৈতিক বা সামাজিক দাবি জানাতে hack করে।

   </blockquote>
   </details>

4. **What are hackers called who find bugs and vulnerabilities (to fix them)?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: White hat hacker (ethical hacker)।** ঠিক করানোর উদ্দেশ্যে, অনুমতি নিয়ে যারা নিরাপত্তার ফাঁক খোঁজে, তারাই white hat।

   **আগে বেসিকটা বুঝি**

   ধরুন, আপনি নতুন বাড়ির তালা কতটা শক্ত তা জানতে একজন তালার মিস্ত্রি ডাকলেন। তিনি চোরের মতোই তালা খোলার চেষ্টা করলেন, তারপর বললেন "পেছনের দরজাটা দুর্বল"। কৌশল চোরের, উদ্দেশ্য আপনাকে বাঁচানো।

   Computer-এর জগতে এই মিস্ত্রি হলেন **white hat hacker**। তিনি যে ভুলগুলো খোঁজেন:

   - **Bug:** program-এর ভুল।
   - **Vulnerability:** যে দুর্বলতা দিয়ে আক্রমণকারী ঢুকতে পারে।

   **মনে রাখার সহজ উপায়**

   পুরোনো Western film-এ নায়ক পরত **সাদা** টুপি, খলনায়ক **কালো**। সেখান থেকেই নামগুলো এসেছে:

   - সাদা টুপি (**white hat**) = ভালো, অনুমতি নিয়ে কাজ করে।
   - কালো টুপি (**black hat**) = খারাপ, চুরি বা ক্ষতি করে।
   - ধূসর টুপি (**grey hat**) = মাঝামাঝি। অনুমতি ছাড়া ঢোকে, তবে সাধারণত ক্ষতির জন্য নয়।

   প্রশ্নে বন্ধনীর ভেতরে "to fix them" লেখা আছে। এই উদ্দেশ্যটুকুই বলে দেয় উত্তর **white hat**।

   **পরীক্ষার জন্য মনে রাখুন**

   - White hat-এর কাজের ধাপ: অনুমতি নেওয়া, পরীক্ষামূলক আক্রমণ (**penetration testing**), তারপর দুর্বলতার report দেওয়া।
   - White hat আর grey hat-এর আসল পার্থক্য **অনুমতি**।
   - **Blue hat** কথাটি Microsoft-এর ক্ষেত্রে বোঝায় product বাজারে ছাড়ার আগে দুর্বলতা খুঁজতে ডাকা বিশেষজ্ঞ। অন্য জায়গায় শব্দটি প্রতিশোধ নিতে চাওয়া hacker বোঝাতেও চলে।
   - **Green hat** মানে নতুন, এখনো শিখছে এমন hacker।
   - **CEH** (Certified Ethical Hacker) এই পেশার একটি পরিচিত certificate।

   </blockquote>
   </details>

5. **Which year declared Cybersecurity act in Bangladesh?** *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 29 (ET: BUET)]*  
   (a) 2016  
   (b) 2018  
   (c) 2012  
   (d) 2008

   answer: b — 2018  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2018।** এই বছর বাংলাদেশে Digital Security Act (ডিজিটাল নিরাপত্তা আইন) হয়, প্রশ্নে cyber security-র আইন বলতে এটিকেই বোঝানো হয়েছে।

   **আগে বেসিকটা বুঝি**

   Hacking, online-এ প্রতারণা, ক্ষতিকর তথ্য ছড়ানোর মতো digital অপরাধের বিচারের জন্য আলাদা আইন লাগে। বাংলাদেশে এই আইন কয়েকবার বদলেছে, নামও বদলেছে। তাই সাল আর নাম একসঙ্গে মনে রাখতে হয়।

   **মনে রাখার সহজ উপায়**

   গল্পটা সময় ধরে সাজানো:

   | সাল | আইন | কী হলো |
   |---|---|---|
   | 2006 | তথ্য ও যোগাযোগ প্রযুক্তি আইন (ICT Act) | digital অপরাধের প্রথম দিকের আইন; এর ৫৭ ধারা নিয়ে বিতর্ক হয় |
   | **2018** | **Digital Security Act** | 8 October 2018-এ কার্যকর |
   | 2023 | Cyber Security Act | 2018-এর আইন বাতিল করে আসে |
   | 2025 | Cyber Security Ordinance (সাইবার সুরক্ষা অধ্যাদেশ) | 2023-এর আইন বাতিল হয় |
   | 2026 | সাইবার সুরক্ষা আইন, ২০২৬ | অধ্যাদেশটি সংসদে আইন হিসেবে পাস হয় |

   খেয়াল করুন, হুবহু "Cyber Security Act" নামের আইনটি **2023** সালের। সেটি অপশনে নেই। আর এই পরীক্ষা হয়েছিল February 2023-এ, যখন চালু আইন ছিল 2018-এর Digital Security Act। তাই এখানে উত্তর **2018**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2016: এ বছর এমন কোনো আইন হয়নি।
   - (c) 2012: এটিও এ আইনের সাল নয়।
   - (d) 2008: এটিও নয়। আগের ICT Act ছিল 2006 সালের।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Digital Security Act" = **2018**, "Cyber Security Act" = **2023**।
   - নতুন পরীক্ষায় **বর্তমান** আইন জিজ্ঞেস করলে 2026-এর সাইবার সুরক্ষা আইনের কথা ভাবুন। এই ক্ষেত্রে আইন দ্রুত বদলায়, পরীক্ষার আগে একবার মিলিয়ে নিন।

   </blockquote>
   </details>

6. **Which of the following protected by copyright ACT?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 22 (ET: BIBM)]*  
   (a) Intellectual property  
   (b) Original work of authorship  
   (c) Software  
   (d) All

   answer: d — All  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All।** লেখকের মৌলিক সৃষ্টি, software আর intellectual property, তিনটিই copyright-এর আলোচনার মধ্যে পড়ে।

   **আগে বেসিকটা বুঝি**

   - **Copyright:** কিছু সৃষ্টি করলে তা copy, প্রকাশ ও বিক্রির অধিকার নির্দিষ্ট সময় পর্যন্ত স্রষ্টার হাতে থাকে। এই আইনি অধিকারই copyright।
   - **Intellectual property (IP):** মাথা খাটিয়ে বানানো সম্পদ, যেমন গান, উপন্যাস, আবিষ্কার, logo। জমি বা গাড়ির মতো ছোঁয়া যায় না, তবু এরও মালিক আছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: (b) **Original work of authorship** মানে লেখকের নিজের মৌলিক সৃষ্টি, যেমন বই, গান, film, ছবি। Copyright মূলত এগুলোকেই রক্ষা করে। তাই এটি সত্য।
   - ধাপ ২: (c) **Software**-এর code মানুষ লেখে, বই লেখার মতোই। বাংলাদেশের copyright আইনেও computer program সুরক্ষিত। তাই এটিও সত্য।
   - ধাপ ৩: (a) **Intellectual property** একটি বড় পরিবার, copyright তার একটি শাখা। তাই এটিও ধরা হয়।
   - ধাপ ৪: তিনটিই সত্য হলে উত্তর **All**।

   একটু সূক্ষ্ম কথা: copyright **সব** intellectual property রক্ষা করে না। আবিষ্কারের জন্য patent, logo-র জন্য trademark আছে। প্রশ্নটি এখানে ঢিলেঢালা, তবে পরীক্ষার উত্তর All।

   **বাকি অপশনগুলো কেন ভুল**

   - (a), (b), (c) প্রতিটি আলাদাভাবে ঠিক, কিন্তু একটি বাছলে বাকি দুটি বাদ পড়ে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | অধিকার | কী রক্ষা করে | উদাহরণ |
   |---|---|---|
   | **Copyright** | মৌলিক সৃষ্টি | বই, গান, software |
   | Patent | নতুন আবিষ্কার | নতুন যন্ত্রের কৌশল |
   | Trademark | ব্যবসার পরিচয়চিহ্ন | brand-এর নাম, logo |
   | Trade secret | গোপন ব্যবসায়িক তথ্য | গোপন recipe |

   - বাংলাদেশে চলে **Copyright Act, 2023**, যা 2000 সালের আইনের জায়গায় এসেছে।
   - বাংলাদেশে বইয়ের copyright সাধারণত লেখকের মৃত্যুর পর আরও **60 বছর** থাকে।
   - Copyright **idea** রক্ষা করে না, সেই idea যেভাবে প্রকাশ করা হয়েছে সেটি রক্ষা করে।

   </blockquote>
   </details>

7. **BGD e-GOV CIRT, Bangladesh's e-Government Computer Incident Response Team, works under which organization?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Bangladesh Hi-Tech Park Authority (BHTPA)  
   B. Aspire to Innovate (a2i)  
   C. Bangladesh Computer Council (BCC)  
   D. Bangladesh Telecommunication Regulatory Commission (BTRC)

   answer: C — Bangladesh Computer Council (BCC)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Bangladesh Computer Council (BCC)।** BGD e-GOV CIRT গড়া হয়েছে BCC-র ভেতরে, কাজও করে BCC-র অধীনে।

   **আগে বেসিকটা বুঝি**

   নামটা টুকরো করে পড়ি:

   - **BGD** = Bangladesh
   - **e-GOV** = e-Government, মানে সরকারের digital সেবা
   - **CIRT** = Computer Incident Response Team

   **Incident** মানে নিরাপত্তার দুর্ঘটনা, যেমন hacking বা data ফাঁস। CIRT হলো এমন ঘটনায় ছুটে আসা বিশেষজ্ঞ দল, digital জগতের fire service। এরা আক্রমণ চিহ্নিত করে, সামলাতে সাহায্য করে, অন্যদের সতর্ক করে।

   **মনে রাখার সহজ উপায়**

   - CIRT-এর **C** মানে **Computer**, আর BCC-র মাঝের **C**-ও **Computer**। Computer-এর দল, তাই Computer Council-এর অধীনে।
   - দলটি গড়া হয় BCC-র LICT project-এর মাধ্যমে, যাতে World Bank-এর অর্থায়ন ছিল। কাজ শুরু করে **February 2016**-এ।
   - একই মাসে ঘটে Bangladesh Bank-এর বিখ্যাত reserve চুরি। এরপর দেশে এমন দলের গুরুত্ব সবার চোখে পড়ে। June 2016-এ ICT বিভাগ দলটিকে আনুষ্ঠানিক দায়িত্ব (mandate) দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) BHTPA দেশে hi-tech park বানায় ও চালায়, যেখানে প্রযুক্তি company বসে।
   - (B) a2i সরকারি সেবাকে digital ও সহজ করার কর্মসূচি।
   - (D) BTRC telecom খাতের নিয়ন্ত্রক, যেমন mobile operator-এর licence ও spectrum দেখে। নাম কাছাকাছি কাজের মনে হয় বলে এটিই ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংস্থা | কাজ |
   |---|---|
   | **BCC** | সরকারের ICT সহায়তা, **BGD e-GOV CIRT** |
   | BTRC | telecom নিয়ন্ত্রণ |
   | BHTPA | hi-tech park |
   | a2i | নাগরিক সেবা digital করা |

   - একই ধরনের দলের অন্য নাম: **CERT** (Computer Emergency Response Team) ও **CSIRT** (Computer Security Incident Response Team)।
   - BGD e-GOV CIRT আন্তর্জাতিক সংগঠন **FIRST** ও **OIC-CERT**-এর সদস্য।
   - Website: `cirt.gov.bd`

   </blockquote>
   </details>

## Email Security & Spam (2)

1. **What kind of encryption is used for securing emails in transit?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 886]*  
   (a) Symmetric Encryption  
   (b) Asymmetric Encryption  
   (c) TLS (Transport Layer Security)  
   (d) Hashing

   answer: c — TLS (Transport Layer Security)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) TLS (Transport Layer Security)।** Email এক computer থেকে আরেকটিতে যাওয়ার পথে তাকে encrypt করে TLS।

   **আগে বেসিকটা বুঝি**

   - **In transit** মানে পথে থাকা অবস্থায়। Email যখন আপনার phone থেকে mail server-এ, বা এক server থেকে আরেক server-এ যাচ্ছে, তখন সেটি in transit। জমা অবস্থাকে বলে **at rest**।
   - **Encryption** মানে data এমনভাবে বদলানো, যাতে key ছাড়া পড়া না যায়।
   - **TLS** হলো দুই computer-এর মধ্যে encrypted connection বানানোর protocol। HTTPS-এও এটিই কাজ করে। আগের নাম SSL।

   ![প্রেরক থেকে দুই mail server হয়ে প্রাপক পর্যন্ত তিনটি ধাপ, প্রতিটি ধাপ TLS দিয়ে encrypted](images/computer-network-security-email-tls-hops-0133.svg)
   *সবুজ তীর তিনটি দেখুন: প্রতিটি ধাপে আলাদা TLS connection।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Email পাঠানোর protocol SMTP শুরুতে plain text-এ চলে।
   - ধাপ ২: তখন `STARTTLS` নামের command দিয়ে দুই পক্ষ TLS চালু করে।
   - ধাপ ৩: এরপর email যায় encrypted connection দিয়ে। তাই "emails in transit"-এর উত্তর **TLS**।

   Symmetric ও asymmetric দুটিই TLS-এর **ভেতরে** কাজে লাগে: asymmetric দিয়ে key ঠিক হয়, symmetric দিয়ে data encrypt হয়। তবু email-এর পথ সুরক্ষার নির্দিষ্ট নাম চাইলে TLS-ই সঠিক।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Symmetric Encryption-এ একই key দিয়ে encrypt ও decrypt হয়। এটি TLS-এর একটি উপাদান মাত্র।
   - (b) Asymmetric Encryption-এ লাগে public ও private দুটি key। এটিও উপাদান, পুরো ব্যবস্থা নয়।
   - (d) Hashing data থেকে নির্দিষ্ট মাপের ছাপ বানায়, যা থেকে আসল লেখা ফেরানো যায় না। তাই এটি encryption-ই নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SMTP-র port: **587** (STARTTLS), **465** (শুরু থেকেই TLS), **25** (server থেকে server)।
   - TLS রক্ষা করে শুধু **পথটুকু**। মাঝের mail server email পড়তে পারে।
   - প্রেরক থেকে প্রাপক পর্যন্ত কেউ না পড়ুক চাইলে লাগে **end-to-end encryption**: **PGP** বা **S/MIME**।

   </blockquote>
   </details>

2. **An unsolicited e-mail message sent to many recipients at once is a-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 909], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 512 (ET: ANZA)]*  
   (a) worm  
   (b) virus  
   (c) threat  
   (d) spam

   answer: d — spam  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) spam।** না চাইতেই একসঙ্গে অনেক মানুষকে পাঠানো email-কে spam বলে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের দুটি কথা বুঝলেই হয়:

   - **Unsolicited** = যা আপনি চাননি, অনুমতিও দেননি।
   - **Sent to many recipients at once** = একবারে অনেকের কাছে পাঠানো (bulk)।

   যেমন, কখনো নাম শোনেননি এমন দোকানের "50% ছাড়" email, যা একই সঙ্গে হাজার হাজার মানুষ পেয়েছে। এর আরেক নাম **junk mail**।

   **মনে রাখার সহজ উপায়**

   Spam আসলে টিনজাত মাংসের একটি brand। ব্রিটিশ comedy দল Monty Python-এর একটি নাটিকায় একদল লোক এত জোরে বারবার "Spam, Spam, Spam" গায় যে আর কারও কথা শোনা যায় না। অবাঞ্ছিত email-ও তেমনি বারবার এসে কাজের email চাপা দেয়, নামটি সেখান থেকেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) worm নিজে নিজে network দিয়ে ছড়ানো ক্ষতিকর program, email-এর ধরন নয়।
   - (b) virus অন্য file-এ লেগে ছড়ানো ক্ষতিকর program। Spam-এর সঙ্গে virus আসতে পারে, কিন্তু spam নিজে virus নয়।
   - (c) threat মানে যেকোনো সম্ভাব্য বিপদ। শব্দটি খুব সাধারণ, email-এর নির্দিষ্ট নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | মানে |
   |---|---|
   | **Spam** | না চাওয়া গণ-email |
   | Spim | instant messaging-এ spam |
   | Phishing | ভুয়া email দিয়ে password বা card-এর তথ্য হাতানো |
   | Smishing | SMS দিয়ে phishing |

   - সব spam ক্ষতিকর নয়, অনেকগুলো শুধু বিজ্ঞাপন। Phishing-এর উদ্দেশ্য সবসময় **প্রতারণা**।
   - প্রথম পরিচিত spam email পাঠান **Gary Thuerk**, 3 May 1978-এ, ARPANET-এর কয়েক শ user-কে।
   - Mail service **spam filter** দিয়ে এগুলো আলাদা folder-এ সরিয়ে রাখে।

   </blockquote>
   </details>
